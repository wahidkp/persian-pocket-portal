import type { Context } from "grammy";
import { adminDb, unwrap } from "./db.server";
import { getUser, setChatState } from "./repository";
import { messages } from "./messages";
import {
  ADMIN_SECTIONS,
  adminLanguage,
  getAdminRecord,
  requireAdmin,
  type AdminRecord,
  type AdminSection,
} from "./admin-permissions";
import {
  adminCode as code,
  adminDate,
  adminKb as kb,
  adminLogTime,
  adminNav as nav,
  adminPage as page,
  adminRelative,
  adminRow as row,
  editAdmin,
  escapeAdmin as esc,
  formatCount,
  html,
  type AdminButton,
} from "./admin-ui";

const icon = (a: AdminRecord) =>
  a.status === "disabled" ? "⏸" : a.level === "owner" ? "👑" : a.level === "full" ? "🛡" : "🎯";
const idValid = (s: string) => /^[1-9]\d{4,19}$/.test(s);
const inputTargets = new Map<string, { chatId: number; messageId: number }>();
const drafts = new Map<string, { target: string; sections: AdminSection[]; expires: number }>();
const index = (s?: string) => (s && /^\d{1,5}$/.test(s) ? Number(s) : 0);
async function admins(): Promise<AdminRecord[]> {
  return (unwrap(
    await adminDb().from("apexnet_admins").select("*").order("created_at", { ascending: true }),
  ) ?? []) as AdminRecord[];
}
async function mutate(
  ctx: Context,
  target: string,
  action: string,
  level?: string,
  section?: string,
): Promise<{ changed: boolean; admin?: AdminRecord }> {
  const actor = await requireAdmin(ctx, "admins");
  if (!actor) return { changed: false };
  const result = unwrap(
    await adminDb().rpc("apexnet_manage_admin", {
      p_actor: actor.telegram_id,
      p_target: target,
      p_action: action,
      p_level: level ?? null,
      p_section: section ?? null,
    }),
  ) as { changed: boolean; admin?: AdminRecord };
  if (result.changed && ["add", "remove", "disable", "enable", "level_change"].includes(action)) {
    const user = await getUser(target);
    const l = user?.language === "en" ? "en" : "fa";
    const t = messages[l].adminManagement;
    const notifyText = t[`notify_${action}` as "notify_add"];
    try {
      await ctx.api.sendMessage(target, notifyText, html);
    } catch {
      const own = messages[await adminLanguage(ctx)].adminManagement;
      await ctx.reply(own.notificationFailed);
    }
  }
  return result;
}
async function draftSections(ctx: Context, id: string) {
  const key = String(ctx.from?.id),
    l = await adminLanguage(ctx),
    t = messages[l].adminManagement,
    pending = drafts.get(key),
    user = await getUser(id);
  if (!pending || pending.target !== id || pending.expires < Date.now() || !user) {
    await main(ctx);
    return;
  }
  const buttons: AdminButton[][] = [];
  for (let i = 0; i < ADMIN_SECTIONS.length; i += 2)
    buttons.push(
      ADMIN_SECTIONS.slice(i, i + 2).map((section) => [
        `${pending.sections.includes(section) ? "✅" : "❌"} ${t[section]}`,
        `admin:amdraftsection:${id}:${section}:${pending.sections.includes(section) ? "off" : "on"}`,
      ]),
    );
  await editAdmin(
    ctx,
    page(t.sectionsTitle, t.sectionsTip, [
      `👤 ${esc(user.firstName)}`,
      ...ADMIN_SECTIONS.map(
        (section) => `${pending.sections.includes(section) ? "✅" : "❌"} ${t[section]}`,
      ),
    ]),
    kb(...buttons, [
      [t.save, `admin:amdraftsave:${id}`],
      [t.cancel, "admin:am"],
    ]),
  );
}
async function main(ctx: Context) {
  const l = await adminLanguage(ctx),
    t = messages[l].adminManagement,
    a = await admins();
  await editAdmin(
    ctx,
    page(t.title, t.mainTip, [
      row("👑", t.owners, formatCount(a.filter((x) => x.level === "owner").length, l)),
      row("🛡", t.admins, formatCount(a.filter((x) => x.level !== "owner").length, l)),
      row("🟢", t.active, formatCount(a.filter((x) => x.status === "active").length, l)),
    ]),
    kb(
      [
        [t.list, "admin:amlist:0"],
        [t.add, "admin:amadd"],
      ],
      [
        [t.levels, "admin:amlevels"],
        [t.log, "admin:amlog:0"],
      ],
      nav(l, "admin:set"),
    ),
  );
}
async function list(ctx: Context, p = 0, limited = false) {
  const l = await adminLanguage(ctx),
    t = messages[l].adminManagement;
  const a = (await admins()).filter((x) => !limited || x.level === "limited"),
    items = a.slice(p * 8, p * 8 + 8);
  const buttons: AdminButton[][] = [];
  for (let i = 0; i < items.length; i += 2)
    buttons.push(
      items
        .slice(i, i + 2)
        .map((x) => [
          `${icon(x)} ${x.name}`,
          `admin:${limited ? "amsections" : "amdetail"}:${x.telegram_id}`,
        ]),
    );
  const pager: AdminButton[] = [];
  if (p > 0) pager.push([t.prev, `admin:${limited ? "amlimited" : "amlist"}:${p - 1}`]);
  if ((p + 1) * 8 < a.length)
    pager.push([t.next, `admin:${limited ? "amlimited" : "amlist"}:${p + 1}`]);
  await editAdmin(
    ctx,
    page(
      limited ? t.sectionsTitle : t.listTitle,
      t.listTip,
      items.length
        ? items.map(
            (x, i) =>
              `${formatCount(p * 8 + i + 1, l)}. ${icon(x)} ${esc(x.name)} · ${code(x.telegram_id)}`,
          )
        : [t.notFound],
    ),
    kb(...buttons, pager, nav(l, "admin:am")),
  );
}
async function detail(ctx: Context, id: string) {
  const a = await getAdminRecord(id),
    l = await adminLanguage(ctx),
    t = messages[l].adminManagement;
  if (!a) {
    await main(ctx);
    return;
  }
  const actions: AdminButton[][] = [];
  if (a.level !== "owner") {
    actions.push([
      [t.changeLevel, `admin:amlevel:${id}`],
      [
        a.status === "active" ? t.disable : t.enable,
        `admin:amstatus:${id}:${a.status === "active" ? "disable" : "enable"}`,
      ],
    ]);
    if (a.level === "limited") actions.push([[t.sections, `admin:amsections:${id}`]]);
    actions.push([[t.remove, `admin:amremove:${id}`]]);
  }
  await editAdmin(
    ctx,
    page(`${icon(a)} <b>${esc(a.name)}</b>`, a.level === "owner" ? t.ownerTip : t.detailTip, [
      row("🆔", t.id, code(id)),
      row("🔗", t.username, a.username ? "@" + esc(a.username) : "—"),
      row("🔐", t.level, t[a.level]),
      row("📅", t.added, adminDate(new Date(a.created_at), l)),
      row(
        "🕗",
        t.lastActive,
        adminRelative(a.last_active_at ? new Date(a.last_active_at) : null, l),
      ),
      row(
        a.status === "active" ? "🟢" : "⏸",
        t.status,
        a.status === "active" ? t.active : t.disabled,
      ),
    ]),
    kb(...actions, nav(l, "admin:amlist:0")),
  );
}
async function sections(ctx: Context, id: string) {
  const a = await getAdminRecord(id),
    l = await adminLanguage(ctx),
    t = messages[l].adminManagement;
  if (!a || a.level !== "limited") {
    await detail(ctx, id);
    return;
  }
  const buttons: AdminButton[][] = [];
  for (let i = 0; i < ADMIN_SECTIONS.length; i += 2)
    buttons.push(
      ADMIN_SECTIONS.slice(i, i + 2).map((s) => [
        `${a.allowed_sections.includes(s) ? "✅" : "❌"} ${t[s]}`,
        `admin:amsection:${id}:${s}:${a.allowed_sections.includes(s) ? "off" : "on"}`,
      ]),
    );
  await editAdmin(
    ctx,
    page(t.sectionsTitle, t.sectionsTip, [
      `👤 ${esc(a.name)}`,
      ...ADMIN_SECTIONS.map((s) => `${a.allowed_sections.includes(s) ? "✅" : "❌"} ${t[s]}`),
    ]),
    kb(...buttons, nav(l, `admin:amdetail:${id}`)),
  );
}
export async function handleAdminsCallback(
  ctx: Context,
  data: string,
  inputTarget?: { chatId: number; messageId: number },
): Promise<boolean> {
  if (!data.startsWith("admin:am")) return false;
  if (!(await requireAdmin(ctx, "admins"))) return true;
  const [, a, b, c, d] = data.split(":"),
    l = await adminLanguage(ctx),
    t = messages[l].adminManagement;
  if (a === "am") {
    await main(ctx);
    return true;
  }
  if (a === "amlist" || a === "amlimited") {
    await list(ctx, index(b), a === "amlimited");
    return true;
  }
  if (a === "amadd") {
    const m = ctx.callbackQuery?.message;
    if (m && ctx.from && "message_id" in m)
      inputTargets.set(String(ctx.from.id), { chatId: m.chat.id, messageId: m.message_id });
    const u = ctx.from ? await getUser(String(ctx.from.id)) : null;
    if (u) await setChatState(u.id, "admin:amaddinput");
    await editAdmin(ctx, page(t.addTitle, t.addTip, [t.addPrompt]), kb([[t.cancel, "admin:am"]]));
    return true;
  }
  if (a === "amlevels") {
    await editAdmin(
      ctx,
      page(t.levelsTitle, t.ownerTip, [
        row("👑", t.owner, t.ownerDescription),
        row("🛡", t.full, t.fullDescription),
        row("🎯", t.limited, t.limitedDescription),
      ]),
      kb([[t.limitedPicker, "admin:amlimited:0"]], nav(l, "admin:am")),
    );
    return true;
  }
  if (a === "amlog") {
    const p = index(b);
    const r = await adminDb()
      .from("apexnet_admin_log")
      .select("*", { count: "exact" })
      .order("created_at", { ascending: false })
      .range(p * 10, p * 10 + 9);
    unwrap(r);
    const names = new Map((await admins()).map((x) => [x.telegram_id, x.name]));
    const icons: Record<string, string> = {
      add: "➕",
      remove: "🗑",
      disable: "⏸",
      enable: "▶️",
      level_change: "🔐",
      sections_change: "🎯",
      activity: "🕗",
    };
    const pager: AdminButton[] = [];
    if (p > 0) pager.push([t.prev, `admin:amlog:${p - 1}`]);
    if ((p + 1) * 10 < (r.count ?? 0)) pager.push([t.next, `admin:amlog:${p + 1}`]);
    await editAdmin(
      ctx,
      page(
        t.logTitle,
        t.logTip,
        (r.data ?? []).length
          ? (r.data ?? []).map(
              (x: any, i: number) =>
                `${formatCount(p * 10 + i + 1, l)}. ${icons[x.action] ?? "🕗"} ${esc(names.get(x.admin_id) ?? x.admin_id)} · ${esc(t[`action_${x.action}` as "action_add"] ?? x.action)} · ${adminLogTime(new Date(x.created_at), l)}`,
            )
          : [t.empty],
      ),
      kb(pager, nav(l, "admin:am")),
    );
    return true;
  }
  if (!b || !idValid(b)) {
    await ctx.answerCallbackQuery({ text: t.invalid }).catch(() => undefined);
    return true;
  }
  if (a === "amdetail") {
    await detail(ctx, b);
    return true;
  }
  if (a === "amsections") {
    await sections(ctx, b);
    return true;
  }
  if (a === "amnew" || a === "amlevel") {
    const target = a === "amnew" ? await getUser(b) : await getAdminRecord(b);
    if (!target) {
      await ctx.answerCallbackQuery({ text: t.userMissing }).catch(() => undefined);
      return true;
    }
    if (a === "amnew" && (await getAdminRecord(b))) {
      await ctx.answerCallbackQuery({ text: t.duplicate }).catch(() => undefined);
      return true;
    }
    const name = "name" in target ? target.name : target.firstName;
    await editAdmin(
      ctx,
      page(t.confirmNew, t.levelTip, [
        row("👤", t.name, esc(name)),
        row("🆔", t.id, code(b)),
        row("🔐", t.level, t.choose),
      ]),
      kb(
        [
          [t.fullButton, `admin:${a === "amnew" ? "amnewsave" : "amsetlevel"}:${b}:full`],
          [t.limitedButton, `admin:${a === "amnew" ? "amnewsave" : "amsetlevel"}:${b}:limited`],
        ],
        [[t.cancel, "admin:am"]],
      ),
      inputTarget,
    );
    return true;
  }
  if (a === "amnewsave" || a === "amsetlevel") {
    if (c !== "full" && c !== "limited") return true;
    if (a === "amnewsave" && c === "limited") {
      if (await getAdminRecord(b)) {
        await detail(ctx, b);
        return true;
      }
      drafts.set(String(ctx.from?.id), { target: b, sections: [], expires: Date.now() + 1800000 });
      await draftSections(ctx, b);
      return true;
    }
    await mutate(ctx, b, a === "amnewsave" ? "add" : "level_change", c);
    if (c === "limited") await sections(ctx, b);
    else await detail(ctx, b);
    return true;
  }
  if (a === "amdraftsection") {
    const pending = drafts.get(String(ctx.from?.id));
    if (
      !pending ||
      pending.target !== b ||
      pending.expires < Date.now() ||
      !c ||
      !ADMIN_SECTIONS.includes(c as AdminSection) ||
      !["on", "off"].includes(d ?? "")
    )
      return true;
    pending.sections = pending.sections.filter((x) => x !== c);
    if (d === "on") pending.sections.push(c as AdminSection);
    if (!pending.sections.length)
      await ctx.answerCallbackQuery({ text: t.noSections }).catch(() => undefined);
    await draftSections(ctx, b);
    return true;
  }
  if (a === "amdraftsave") {
    const key = String(ctx.from?.id),
      pending = drafts.get(key);
    if (!pending || pending.target !== b || pending.expires < Date.now()) {
      if (await getAdminRecord(b)) await detail(ctx, b);
      else await main(ctx);
      return true;
    }
    const actor = await requireAdmin(ctx, "admins");
    if (!actor) return true;
    const result = unwrap(
      await adminDb().rpc("apexnet_add_limited_admin", {
        p_actor: actor.telegram_id,
        p_target: b,
        p_sections: pending.sections,
      }),
    ) as { changed: boolean };
    if (result.changed) {
      const user = await getUser(b),
        notify = messages[user?.language === "en" ? "en" : "fa"].adminManagement.notify_add;
      try {
        await ctx.api.sendMessage(b, notify, html);
      } catch {
        await ctx.reply(t.notificationFailed);
      }
    }
    drafts.delete(key);
    await detail(ctx, b);
    return true;
  }
  if (a === "amsection") {
    if (!c || !ADMIN_SECTIONS.includes(c as AdminSection) || !["on", "off"].includes(d ?? ""))
      return true;
    const result = await mutate(ctx, b, d === "on" ? "section_on" : "section_off", undefined, c);
    if (result.admin?.allowed_sections.length === 0)
      await ctx.answerCallbackQuery({ text: t.noSections }).catch(() => undefined);
    await sections(ctx, b);
    return true;
  }
  if (a === "amstatus") {
    if (c !== "disable" && c !== "enable") return true;
    if (c === "disable") {
      const target = await getAdminRecord(b);
      if (!target) {
        await main(ctx);
        return true;
      }
      await editAdmin(
        ctx,
        page(`⚠️ ${t.disable}`, t.detailTip, [row("👤", t.name, esc(target.name))]),
        kb([
          [t.disable, `admin:amstatusoff:${b}`],
          [t.cancel, `admin:amdetail:${b}`],
        ]),
      );
      return true;
    }
    await mutate(ctx, b, c);
    await ctx.answerCallbackQuery({ text: t.saved }).catch(() => undefined);
    await detail(ctx, b);
    return true;
  }
  if (a === "amstatusoff") {
    await mutate(ctx, b, "disable");
    await ctx.answerCallbackQuery({ text: t.saved }).catch(() => undefined);
    await detail(ctx, b);
    return true;
  }
  if (a === "amremove") {
    const target = await getAdminRecord(b);
    if (!target || target.level === "owner") return true;
    await editAdmin(
      ctx,
      page(t.removeTitle, t.removeTip, [t.removePrompt.replace("{name}", esc(target.name))]),
      kb([
        [t.removeYes, `admin:amremoveok:${b}`],
        [t.cancel, `admin:amdetail:${b}`],
      ]),
    );
    return true;
  }
  if (a === "amremoveok") {
    await mutate(ctx, b, "remove");
    await list(ctx);
    return true;
  }
  return true;
}
export async function handleAdminsInput(
  ctx: Context,
  userId: number,
  text: string,
): Promise<boolean> {
  if (!(await requireAdmin(ctx, "admins"))) return true;
  const l = await adminLanguage(ctx),
    t = messages[l].adminManagement;
  const actorUser = ctx.from ? await getUser(String(ctx.from.id)) : null;
  if (
    !actorUser ||
    actorUser.id !== userId ||
    actorUser.chatState !== "admin:amaddinput" ||
    !actorUser.chatStateExpiresAt ||
    actorUser.chatStateExpiresAt.getTime() <= Date.now()
  ) {
    if (actorUser) await setChatState(actorUser.id, null);
    await ctx.reply(t.invalid);
    return true;
  }
  const forward = ctx.message?.forward_origin;
  let query = adminDb().from("apexnet_users").select("telegram_id");
  const raw = text
    .trim()
    .replace(/[۰-۹]/g, (ch) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(ch)))
    .replace(/[٠-٩]/g, (ch) => String("٠١٢٣٤٥٦٧٨٩".indexOf(ch)));
  if (forward?.type === "user") query = query.eq("telegram_id", String(forward.sender_user.id));
  else if (idValid(raw)) query = query.eq("telegram_id", raw);
  else if (/^@?[a-zA-Z][a-zA-Z0-9_]{4,31}$/.test(raw))
    query = query.ilike("username", raw.replace(/^@/, ""));
  else {
    await ctx.reply(t.invalid);
    return true;
  }
  const target = unwrap(await query.maybeSingle()) as { telegram_id: string } | null;
  if (!target) {
    await ctx.reply(t.userMissing);
    return true;
  }
  if (await getAdminRecord(target.telegram_id)) {
    await ctx.reply(t.duplicate);
    return true;
  }
  await setChatState(userId, null);
  const key = String(ctx.from?.id);
  const original = inputTargets.get(key);
  await handleAdminsCallback(ctx, `admin:amnew:${target.telegram_id}`, original);
  inputTargets.delete(key);
  return true;
}
