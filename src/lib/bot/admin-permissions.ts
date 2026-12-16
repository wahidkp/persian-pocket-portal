import { ackAfterPermission } from "./callback-ack";
import type { Context } from "grammy";
import { adminDb, unwrap } from "./db.server";
import { getUser } from "./repository";
import { messages } from "./messages";

export const ADMIN_SECTIONS = [
  "users",
  "services",
  "support",
  "finance",
  "alerts",
  "settings",
] as const;
export type AdminSection = (typeof ADMIN_SECTIONS)[number];
export type AdminRecord = {
  telegram_id: string;
  name: string;
  username: string | null;
  level: "owner" | "full" | "limited";
  allowed_sections: AdminSection[];
  status: "active" | "disabled";
  added_by: string;
  created_at: string;
  last_active_at: string | null;
  panel_open?: boolean;
};
export function configuredAdminIds(): string[] {
  return [
    ...new Set(
      `8461877328,${process.env["ADMIN_TELEGRAM_ID"] ?? ""},${process.env["ADMIN_TELEGRAM_IDS"] ?? ""}`
        .split(",")
        .map((x) => x.trim())
        .filter((x) => /^[1-9]\d{4,19}$/.test(x)),
    ),
  ];
}
let imported: Promise<void> | null = null;
export async function ensureAdminImport(): Promise<void> {
  if (!imported)
    imported = (async () => {
      unwrap(await adminDb().rpc("apexnet_bootstrap_admins", { p_ids: configuredAdminIds() }));
    })().catch((error) => {
      imported = null;
      throw error;
    });
  await imported;
}
export async function getAdminRecord(id: string | number): Promise<AdminRecord | null> {
  await ensureAdminImport();
  return unwrap(
    await adminDb().from("apexnet_admins").select("*").eq("telegram_id", String(id)).maybeSingle(),
  ) as AdminRecord | null;
}
/** Whether this admin currently has the admin reply keyboard open (set by /admin, cleared by /start and logout). */
export async function adminPanelOpen(id: string | number): Promise<boolean> {
  try {
    const a = await getAdminRecord(id);
    return a?.status === "active" && a.panel_open === true;
  } catch {
    return false;
  }
}
export async function setAdminPanelOpen(id: string | number, open: boolean): Promise<void> {
  unwrap(
    await adminDb()
      .from("apexnet_admins")
      .update({ panel_open: open })
      .eq("telegram_id", String(id)),
  );
}
export async function activeAdminIds(section?: AdminSection): Promise<Set<string>> {
  await ensureAdminImport();
  const rows = (unwrap(await adminDb().from("apexnet_admins").select("*").eq("status", "active")) ??
    []) as AdminRecord[];
  return new Set(rows.filter((a) => !section || canAccess(a, section)).map((a) => a.telegram_id));
}
export async function isActiveAdmin(id: string | number): Promise<boolean> {
  try {
    return (await getAdminRecord(id))?.status === "active";
  } catch {
    return false;
  }
}
/** `{ any: [...] }` is an OR group (used for the growth/comms submenus, which gather items
 * gated on different sections) — distinct from a plain array, which is an AND group
 * (e.g. 'ocanok' needing both 'services' and 'finance'). */
export type Requirement =
  AdminSection | "admins" | "full" | "entry" | AdminSection[] | { any: AdminSection[] } | null;
export function canAccess(a: AdminRecord | null, r: Requirement): boolean {
  if (!a || a.status !== "active" || !r) return false;
  if (r === "entry") return true;
  if (r === "admins") return a.level === "owner";
  if (a.level === "owner" || a.level === "full") return true;
  if (r === "full") return false;
  if (typeof r === "object" && !Array.isArray(r) && "any" in r)
    return r.any.some((s) => a.allowed_sections.includes(s));
  return (Array.isArray(r) ? r : [r]).every((s) => a.allowed_sections.includes(s));
}
const groups: Record<AdminSection, string[]> = {
  users: "users usearch ul u ua us ur ulang um ub uub ubok uubok".split(" "),
  services:
    "svcs ssearch sl s su sact susage ssync s3x sren srenc srenok sstop sdel sstopok sdelok sresend sstat srvs srvl srv srvadd srvaddw srvaq srvaddcopy srvw srvwb srvwx srvwok srvwe srvwd srvh srvsync srvu srvsv x xi xc xt xtest srva srvtg srvtgoff srvsub srvsubt srvprice srvdel srvdelok ssm sse ssx ssd sst ssok ssr ord ol o ocan servers add test toggle delete".split(
      " ",
    ),
  support: "sup tl t tnext treply tnote tst tpr tset tpset tickets ticket".split(" "),
  finance:
    "uw ut utd utimg utcl wadd wok wamount fin fpend ftxh ftf fts ftc fttypes ftexport frep ftx fref fpay fw tx txnop fstat pay payimg payok payokc payno paynor paynord paynocustok payrc payrsn payrj payrjb payrjc paycfg paytg paytgoff paymin paymax paywin cards card cardadd cardedit cardtg cardtgoff carddel carddelok cardbk cardsave cardnum cardowner cardbank cardconf cardown dc dcl dc1 dcnew dced dcef dcev dcok dcconfirm dctg dctgoff dcdel dcdelok dcrep dcq dcw dcwr dcwt dcwx dcwm dcwu dcwp dcwe dcwd dcwv dcwb dcwj dcwc dccf dccx ref refset refsettgl refsettgloff refsetamt refamt refl refrw".split(
      " ",
    ),
  alerts: [],
  settings:
    "set spc spcedit spctg spctgoff spcin tr trsrv trset trtg trtgoff tred ty tyimg tyimgdel tytxt typrev tytg tytgoff sec secchk audit fc fctg fctgoff fcl fcadd fcretry fcpv fc1 fcchk fcln fcct fcctoff fcdel fcdelok bc bcnew bca bcok bcfull bcrep bctext bcconfirm".split(
      " ",
    ),
};
export function adminRequirement(data: string): Requirement {
  // Scheduler menu and its typed thresholds: bot owner only.
  if (data.startsWith("sch:")) return "admins";
  if (!data.startsWith("admin:")) return null;
  const action = data.split(":")[1];
  if (!action) return null;
  if (
    [
      "am",
      "amlist",
      "amdetail",
      "amadd",
      "amlevels",
      "amlimited",
      "amsections",
      "amsection",
      "amremove",
      "amremoveok",
      "amstatus",
      "amstatusoff",
      "amlevel",
      "amsetlevel",
      "amnew",
      "amnewsave",
      "amlog",
      "amaddinput",
      "amdraft",
      "amdraftsection",
      "amdraftsave",
      "sch",
      "schth",
    ].includes(action)
  )
    return "admins";
  if (["home", "console", "cancel", "logout", "search"].includes(action)) return "entry";
  if (["rep", "repc", "fstat"].includes(action)) return "finance";
  if (["dash", "health", "hsrv", "sstat", "sstsrv", "dnop"].includes(action)) return "full";
  if (action === "ocanok") return ["services", "finance"];
  if (action === "su") return ["services", "users"];
  // New submenus (design-doc main-menu reorg): reachable by anyone who can reach ANY
  // item inside them — dc/ref are 'finance', tr is 'settings'; ty/bc/fc are all 'settings'.
  if (action === "growth") return { any: ["finance", "settings"] };
  if (action === "comms") return "settings";
  for (const section of ADMIN_SECTIONS) if (groups[section].includes(action)) return section;
  return null;
}
export async function adminLanguage(ctx: Context): Promise<"fa" | "en"> {
  if (!ctx.from) return "fa";
  try {
    return (await getUser(String(ctx.from.id)))?.language === "en" ? "en" : "fa";
  } catch {
    return "fa";
  }
}
export async function requireAdmin(
  ctx: Context,
  requirement: Requirement,
): Promise<AdminRecord | null> {
  let a: AdminRecord | null = null;
  if (ctx.from && ctx.chat?.type === "private") {
    try {
      a = await getAdminRecord(ctx.from.id);
    } catch {
      /* deny on lookup failure */
    }
  }
  if (!canAccess(a, requirement)) {
    const language = await adminLanguage(ctx).catch(() => "fa" as const);
    const text = messages[language].adminManagement.denied;
    if (ctx.callbackQuery)
      await ctx.answerCallbackQuery({ text, show_alert: true }).catch(() => undefined);
    else await ctx.reply(text);
    return null;
  }
  await ackAfterPermission(ctx);
  if (a) unwrap(await adminDb().rpc("apexnet_touch_admin", { p_id: a.telegram_id }));
  return a;
}
