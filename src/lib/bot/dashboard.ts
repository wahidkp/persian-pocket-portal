import { InlineKeyboard, type Context } from "grammy";
import { adminDb, mapServer, unwrap, type Server } from "./db.server";
import { logger } from "./logger";
import { KEEP_ROW } from "./keyboard-layout";
import { ThreeXUIClient } from "./three-x-ui";

/* =====================================================================
 * Admin dashboard (📊 داشبورد) — home, reports, system health, finance and
 * service statistics. Callbacks keep the panel's "admin:" prefix:
 *   admin:dash · admin:rep · admin:rep:d|w|m · admin:rep:c:<from>:<to> · admin:repc
 *   admin:health · admin:hsrv · admin:fstat · admin:sstat · admin:sstsrv:<page> · admin:dnop
 * Pure renderers take plain snapshots so the exact message layout is testable.
 * ===================================================================== */

export const DASH_PAGE = 8;
const LIMIT = 4096;
const FA_NUM = new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 0 });
export const fa = (v: number) => FA_NUM.format(Math.round(v));
const money = (v: number) => `${fa(v)} تومان`;
const esc = (s: string | null | undefined) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
const JDATE = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  timeZone: "Asia/Tehran",
});
const JTIME = new Intl.DateTimeFormat("fa-IR", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: "Asia/Tehran",
});
export const jday = (d: Date) => JDATE.format(d);
export const hhmm = (d: Date) => JTIME.format(d);
const DASH = "—";
const n = (v: number | null | undefined) =>
  v === null || v === undefined || Number.isNaN(v) ? DASH : fa(v);

/** Persian "x ago" for a past moment. */
export function ago(at: Date | null, now = Date.now()): string {
  if (!at) return DASH;
  const s = Math.max(0, Math.round((now - at.getTime()) / 1000));
  if (s < 60) return `${fa(s)} ثانیه پیش`;
  if (s < 3600) return `${fa(Math.floor(s / 60))} دقیقه پیش`;
  if (s < 86400) return `${fa(Math.floor(s / 3600))} ساعت پیش`;
  return `${fa(Math.floor(s / 86400))} روز پیش`;
}

/* ============ message & keyboard builders ============ */

/** RTL mark (U+200F) — see admin.ts's markLine/markTitle for the full rationale; this
 * module applies the same anchoring so dashboard screens look consistent with the rest
 * of the admin panel. */
const RLM = "\u200F";
const EMOJI_LEAD = /^((?:\p{Emoji}\uFE0F?)+)(\s+)/u;
const markLine = (s: string): string => (s.startsWith(RLM) ? s : RLM + s);
function markTitle(inner: string): string {
  if (inner.startsWith(RLM)) return inner;
  const lead = inner.match(EMOJI_LEAD);
  return lead ? lead[0] + RLM + inner.slice(lead[0].length) : RLM + inner;
}
const row = (emoji: string, label: string, value: string) =>
  markLine(`${emoji} ${label}: ${value}`);
/** Title / description / rows / 💡 note, one blank line between blocks, cut at 4096 characters.
 * Every line is anchored with the RTL mark automatically (see markLine/markTitle). */
export function P(
  title: string,
  desc?: string | null,
  rows: (string | null | undefined | false)[] = [],
  note?: string | null,
): string {
  const parts = [`<b>${markTitle(title)}</b>`];
  if (desc) parts.push(markLine(desc));
  const r = rows.filter((x): x is string => !!x).map(markLine);
  if (r.length) parts.push(r.join("\n"));
  if (note) parts.push(markLine(note));
  const text = parts.join("\n\n");
  if (text.length <= LIMIT) return text;
  // Never cut an HTML tag/entity: reduce complete row blocks first.
  while (r.length && parts.join("\n\n").length > LIMIT - 2) {
    r.pop();
    if (rows.filter(Boolean).length) parts[desc ? 2 : 1] = r.join("\n") + "\n…";
  }
  return parts.join("\n\n");
}
type Btn = [string, string];
/** Every row is kept exactly as built (KEEP_ROW), so the bot-wide 2-column re-flow leaves these screens alone. */
export function K(...rows: (Btn | null | undefined | false)[][]): InlineKeyboard {
  const k = new InlineKeyboard();
  for (const r of rows) {
    const items = r.filter((b): b is Btn => !!b);
    if (!items.length) continue;
    items.forEach(([label, data], i) => k.text(i === 0 ? KEEP_ROW + label : label, data));
    k.row();
  }
  return k;
}
export const HOME: Btn = ["🏠 منوی اصلی", "admin:console"];
const BACK = (to: string): Btn => ["↩️ بازگشت", to];
const REFRESH = (to: string): Btn => ["🔄 تازه‌سازی", to];
const nav = (to: string) => [BACK(to), HOME];
export const flatKb = (k: InlineKeyboard) =>
  k.inline_keyboard.map((r) =>
    r.map((b) => [b.text.replace(KEEP_ROW, ""), (b as any).callback_data as string]),
  );

export const DENIED = P("⛔ دسترسی ندارید", "این بخش برای نقش شما فعال نیست.");
export function statsError(code: string, retry: string, backTo: string) {
  return {
    text: P(
      "❌ آمار خوانده نشد",
      "🔴 خواندن اطلاعات با خطا مواجه شد.",
      [],
      `💡 چند لحظه بعد دوباره تلاش کنید.\n\n🆔 کد پیگیری: <code>${code}</code>`,
    ),
    keyboard: K([["🔄 تلاش دوباره", retry], BACK(backTo)]),
  };
}
const traceCode = () =>
  `E-${Math.floor(Math.random() * 0x10000)
    .toString(16)
    .toUpperCase()
    .padStart(4, "0")}`;

/* ============ overall status ============ */

export type Overall = { emoji: "🔴" | "🟡" | "⚪" | "🟢"; text: string };
export type StatusInput = {
  failed: boolean;
  serversDown: number;
  schedulerStopped: boolean;
  dbError: boolean;
  webhookError: boolean;
  overduePayments: number | null;
  queued: number | null;
  failedServices: number | null;
};
/** Most severe first: 🔴 critical → ⚪ unknown (never green on a read error) → 🟡 attention → 🟢 stable. */
export function overallStatus(s: StatusInput): Overall {
  if (s.serversDown > 0) return { emoji: "🔴", text: `${fa(s.serversDown)} سرور قطع است` };
  if (s.dbError) return { emoji: "🔴", text: "خطای دیتابیس" };
  if (s.schedulerStopped) return { emoji: "🔴", text: "زمان‌بند متوقف است" };
  if (s.webhookError) return { emoji: "🔴", text: "خطای وبهوک" };
  if (s.failed) return { emoji: "⚪", text: "نامشخص" };
  if ((s.overduePayments ?? 0) > 0)
    return { emoji: "🟡", text: `${fa(s.overduePayments ?? 0)} پرداخت معوق` };
  if ((s.queued ?? 0) > 0) return { emoji: "🟡", text: `${fa(s.queued ?? 0)} سفارش در صف` };
  if ((s.failedServices ?? 0) > 0)
    return { emoji: "🟡", text: `${fa(s.failedServices ?? 0)} سرویس ناموفق` };
  return { emoji: "🟢", text: "پایدار" };
}

/* ============ time ranges (Tehran, Jalali) ============ */

const TEHRAN = 3.5 * 3600e3;
function g2j(gy: number, gm: number, gd: number): [number, number, number] {
  const gdm = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
  const gy2 = gm > 2 ? gy + 1 : gy;
  let days =
    355666 +
    365 * gy +
    Math.floor((gy2 + 3) / 4) -
    Math.floor((gy2 + 99) / 100) +
    Math.floor((gy2 + 399) / 400) +
    gd +
    (gdm[gm - 1] ?? 0);
  let jy = -1595 + 33 * Math.floor(days / 12053);
  days %= 12053;
  jy += 4 * Math.floor(days / 1461);
  days %= 1461;
  if (days > 365) {
    jy += Math.floor((days - 1) / 365);
    days = (days - 1) % 365;
  }
  const jm = days < 186 ? 1 + Math.floor(days / 31) : 7 + Math.floor((days - 186) / 30);
  const jd = 1 + (days < 186 ? days % 31 : (days - 186) % 30);
  return [jy, jm, jd];
}
function j2g(jy: number, jm: number, jd: number): [number, number, number] {
  jy += 1595;
  let days =
    -355668 +
    365 * jy +
    Math.floor(jy / 33) * 8 +
    Math.floor(((jy % 33) + 3) / 4) +
    jd +
    (jm < 7 ? (jm - 1) * 31 : (jm - 7) * 30 + 186);
  let gy = 400 * Math.floor(days / 146097);
  days %= 146097;
  if (days > 36524) {
    gy += 100 * Math.floor(--days / 36524);
    days %= 36524;
    if (days >= 365) days++;
  }
  gy += 4 * Math.floor(days / 1461);
  days %= 1461;
  if (days > 365) {
    gy += Math.floor((days - 1) / 365);
    days = (days - 1) % 365;
  }
  let gd = days + 1;
  const leap = (gy % 4 === 0 && gy % 100 !== 0) || gy % 400 === 0;
  const sal = [0, 31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  let gm = 0;
  for (gm = 0; gm < 13 && gd > (sal[gm] ?? 0); gm++) gd -= sal[gm] ?? 0;
  return [gy, gm, gd];
}
/** Tehran midnight (ms) of a Jalali date, or null when that date does not exist. */
export function jalaliMs(jy: number, jm: number, jd: number): number | null {
  if (jm < 1 || jm > 12 || jd < 1 || jd > 31) return null;
  const [gy, gm, gd] = j2g(jy, jm, jd);
  const b = g2j(gy, gm, gd);
  if (b[0] !== jy || b[1] !== jm || b[2] !== jd) return null;
  return Date.UTC(gy, gm - 1, gd) - TEHRAN;
}
function tehranParts(now: number) {
  const t = new Date(now + TEHRAN);
  const [jy, jm, jd] = g2j(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate());
  return { jy, jm, jd, dow: t.getUTCDay(), midnight: jalaliMs(jy, jm, jd) ?? 0 };
}
const monthLength = (jy: number, jm: number) =>
  jm <= 6 ? 31 : jm <= 11 ? 30 : jalaliMs(jy, 12, 30) ? 30 : 29;

export type RangeKind = "d" | "w" | "m";
export type Range = { from: number; to: number; prevFrom?: number; prevTo?: number };
export function reportRange(kind: RangeKind, now = Date.now()): Range {
  const t = tehranParts(now);
  if (kind === "d")
    return { from: t.midnight, to: now, prevFrom: t.midnight - 864e5, prevTo: now - 864e5 };
  if (kind === "w") {
    const from = t.midnight - ((t.dow + 1) % 7) * 864e5; // week starts on Saturday
    return { from, to: now, prevFrom: from - 7 * 864e5, prevTo: now - 7 * 864e5 };
  }
  const from = jalaliMs(t.jy, t.jm, 1) ?? 0;
  const [py, pm] = t.jm === 1 ? [t.jy - 1, 12] : [t.jy, t.jm - 1];
  const prevFrom = jalaliMs(py, pm, 1) ?? 0;
  const prevTo = Math.min(prevFrom + (now - from), from);
  return { from, to: now, prevFrom, prevTo };
}
export const startOfToday = (now = Date.now()) => tehranParts(now).midnight;

/** "+۱۲٪" / "-۸٪" / "—" when there is nothing to compare with. */
export function pct(cur: number, prev: number | null | undefined): string {
  if (prev === null || prev === undefined || prev <= 0) return DASH;
  const p = Math.round(((cur - prev) / prev) * 100);
  return `${p > 0 ? "+" : p < 0 ? "-" : ""}${fa(Math.abs(p))}٪`;
}

/** Normalised Jalali date input (Persian/Arabic/Latin digits, / - . separators) → YYYYMMDD key or null. */
export function parseJalali(input: string): string | null {
  const latin = input
    .trim()
    .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
  const m = latin.match(/^(\d{4})[/\-.](\d{1,2})[/\-.](\d{1,2})$/);
  if (!m) return null;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  if (jalaliMs(y, mo, d) === null) return null;
  return `${y}${String(mo).padStart(2, "0")}${String(d).padStart(2, "0")}`;
}
export const keyMs = (k: string) =>
  /^\d{8}$/.test(k)
    ? jalaliMs(Number(k.slice(0, 4)), Number(k.slice(4, 6)), Number(k.slice(6, 8)))
    : null;
export const keyDays = (a: string, b: string) =>
  Math.round(((keyMs(b) ?? 0) - (keyMs(a) ?? 0)) / 864e5) + 1;
export const MAX_RANGE_DAYS = 366;
/** Validation message for a custom range end, or null when the range is fine. */
export function rangeProblem(fromKey: string, toKey: string): string | null {
  if (keyMs(fromKey) === null || keyMs(toKey) === null)
    return "تاریخ را به شکل سال/ماه/روز شمسی بفرستید.";
  if ((keyMs(toKey) ?? 0) < (keyMs(fromKey) ?? 0)) return "تاریخ پایان نباید قبل از شروع باشد.";
  if (keyDays(fromKey, toKey) > MAX_RANGE_DAYS)
    return `بازه نباید بیشتر از ${fa(MAX_RANGE_DAYS)} روز باشد.`;
  return null;
}
const keyLabel = (k: string) => jday(new Date((keyMs(k) ?? 0) + 12 * 3600e3));

/* ============ data helpers ============ */

const iso = (ms: number) => new Date(ms).toISOString();
async function count(table: string, apply?: (q: any) => any): Promise<number> {
  let q = (adminDb() as any).from(table).select("*", { count: "exact", head: true });
  if (apply) q = apply(q);
  const r = await q;
  if (r.error) throw new Error(r.error.message ?? String(r.error));
  return r.count ?? 0;
}
async function rows<T = any>(
  table: string,
  columns: string,
  apply?: (q: any) => any,
): Promise<T[]> {
  let q = (adminDb() as any).from(table).select(columns);
  if (apply) q = apply(q);
  const result: T[] = [];
  for (let offset = 0; ; offset += 1000) {
    let page = (adminDb() as any).from(table).select(columns);
    if (apply) page = apply(page);
    const batch = (unwrap(await page.range(offset, offset + 999)) ?? []) as T[];
    result.push(...batch);
    if (batch.length < 1000) return result;
  }
}
const SALES = ["service_purchase", "service_renewal"];
async function salesBetween(from: number, to?: number): Promise<number> {
  const r = await rows<{ amount_toman: number }>(
    "apexnet_wallet_transactions",
    "amount_toman",
    (q) => {
      q = q.in("type", SALES).gte("created_at", iso(from));
      return to ? q.lt("created_at", iso(to)) : q;
    },
  );
  return Math.abs(r.reduce((s, x) => s + Number(x.amount_toman), 0));
}
/** Settle a read: value, or null + mark the snapshot as failed. */
async function safe<T>(p: Promise<T>, fail: () => void, op: string): Promise<T | null> {
  try {
    return await p;
  } catch (error) {
    fail();
    logger.warn({ err: error, operation: `dash_${op}` }, "Dashboard read failed");
    return null;
  }
}

/* ============ snapshot (home + health) ============ */

export type SrvLite = { name: string; flag: string; enabled: boolean; health: string };
export type Snapshot = {
  failed: boolean;
  dbError: boolean;
  users: number | null;
  usersToday: number | null;
  activeServices: number | null;
  servers: SrvLite[] | null;
  pendingPayments: number | null;
  overduePayments: number | null;
  openTickets: number | null;
  salesToday: number | null;
  queued: number | null;
  queuedStale: number | null;
  failedToday: number | null;
  scheduler: { enabled: boolean; lastTick: Date | null } | null;
  webhook: { ok: boolean; lastError: Date | null } | null;
  at: Date;
};
const QUEUE_STALE_MS = 10 * 60e3;
const SCHEDULER_STALE_MS = 5 * 60e3;

export const serversDown = (s: SrvLite[] | null) =>
  (s ?? []).filter((x) => x.enabled && x.health !== "healthy" && x.health !== "unknown");
export const serverHealth = (s: SrvLite[] | null) => {
  const on = (s ?? []).filter((x) => x.enabled);
  return { total: on.length, healthy: on.filter((x) => x.health === "healthy").length };
};
export const schedulerStopped = (s: Snapshot["scheduler"], now: number) =>
  !!s && (!s.enabled || !s.lastTick || now - s.lastTick.getTime() > SCHEDULER_STALE_MS);

export async function loadSnapshot(
  ctx: Context | null,
  finance: boolean,
  now = Date.now(),
): Promise<Snapshot> {
  let failed = false;
  const fail = () => {
    failed = true;
  };
  const today = startOfToday(now);
  let dbError = false;
  const users = await count("apexnet_users").catch((error) => {
    dbError = true;
    failed = true;
    logger.warn({ err: error, operation: "dash_db" }, "Dashboard DB check failed");
    return null;
  });
  const settings = await safe(
    rows<any>("scheduler_settings", "enabled,last_tick_at,payment_overdue_min", (q) =>
      q.eq("id", 1),
    ),
    fail,
    "sched",
  );
  const overdueMin = Number(settings?.[0]?.payment_overdue_min ?? 30);
  const [
    usersToday,
    activeServices,
    servers,
    pendingPayments,
    overduePayments,
    openTickets,
    salesToday,
    queued,
    queuedStale,
    failedToday,
  ] = await Promise.all([
    safe(
      count("apexnet_users", (q) => q.gte("created_at", iso(today))),
      fail,
      "users_today",
    ),
    safe(
      count("apexnet_services", (q) => q.eq("status", "active")),
      fail,
      "active",
    ),
    safe(
      rows<any>("apexnet_servers", "name,flag,enabled,health_status", (q) => q.order("name")).then(
        (r) =>
          r.map((x) => ({
            name: x.name,
            flag: x.flag ?? "",
            enabled: !!x.enabled,
            health: x.health_status ?? "unknown",
          })),
      ),
      fail,
      "servers",
    ),
    finance
      ? safe(
          count("apexnet_payments", (q) => q.eq("method", "card").eq("status", "pending")),
          fail,
          "pending",
        )
      : Promise.resolve(null),
    finance
      ? safe(
          count("apexnet_payments", (q) =>
            q
              .eq("method", "card")
              .eq("status", "pending")
              .lt("updated_at", iso(now - overdueMin * 60e3)),
          ),
          fail,
          "overdue",
        )
      : Promise.resolve(null),
    safe(
      count("apexnet_support_tickets", (q) =>
        q.in("status", ["open", "in_progress", "waiting_user"]),
      ),
      fail,
      "tickets",
    ),
    finance ? safe(salesBetween(today), fail, "sales") : Promise.resolve(null),
    safe(
      count("apexnet_services", (q) => q.in("status", ["pending", "provisioning"])),
      fail,
      "queued",
    ),
    safe(
      count("apexnet_services", (q) =>
        q.in("status", ["pending", "provisioning"]).lt("created_at", iso(now - QUEUE_STALE_MS)),
      ),
      fail,
      "queued_stale",
    ),
    safe(
      count("apexnet_services", (q) => q.eq("status", "failed").gte("created_at", iso(today))),
      fail,
      "failed",
    ),
  ]);
  let webhook: Snapshot["webhook"] = null;
  if (ctx) {
    try {
      const info = await ctx.api.getWebhookInfo();
      const lastError = info.last_error_date ? new Date(info.last_error_date * 1000) : null;
      webhook = { ok: !!info.url && !(lastError && now - lastError.getTime() < 600e3), lastError };
    } catch (error) {
      failed = true;
      logger.warn({ err: error, operation: "dash_webhook" }, "Webhook info failed");
    }
  }
  const s0 = settings?.[0];
  return {
    failed,
    dbError,
    users,
    usersToday,
    activeServices,
    servers,
    pendingPayments,
    overduePayments,
    openTickets,
    salesToday,
    queued,
    queuedStale,
    failedToday,
    scheduler: s0
      ? { enabled: !!s0.enabled, lastTick: s0.last_tick_at ? new Date(s0.last_tick_at) : null }
      : null,
    webhook,
    at: new Date(now),
  };
}

export function snapshotStatus(s: Snapshot, finance: boolean): Overall {
  return overallStatus({
    failed:
      s.failed ||
      !s.scheduler ||
      !s.webhook ||
      s.servers === null ||
      s.servers.some((x) => x.enabled && x.health === "unknown"),
    serversDown: serversDown(s.servers).length,
    schedulerStopped: schedulerStopped(s.scheduler, s.at.getTime()),
    dbError: s.dbError,
    webhookError: !!s.webhook && !s.webhook.ok,
    overduePayments: finance ? s.overduePayments : 0,
    queued: s.queuedStale,
    failedServices: s.failedToday,
  });
}
const statusRow = (o: Overall) => row(o.emoji, "وضعیت کلی", o.text);
function serversValue(s: SrvLite[] | null, withDown: boolean): string {
  if (!s) return DASH;
  const h = serverHealth(s);
  const down = serversDown(s);
  const base = `${fa(h.healthy)} از ${fa(h.total)} سالم`;
  return withDown && down.length
    ? `${base} · 🔴 ${down
        .slice(0, 3)
        .map((x) => esc(x.name))
        .join("، ")}`
    : base;
}

export function dashboardScreen(s: Snapshot, finance: boolean) {
  const text = P(
    "📊 داشبورد",
    "وضعیت لحظه‌ای فروشگاه.",
    [
      statusRow(snapshotStatus(s, finance)),
      row(
        "👤",
        "کاربران",
        s.users === null
          ? DASH
          : s.usersToday === null
            ? fa(s.users)
            : `${fa(s.users)} (امروز ${fa(s.usersToday)} جدید)`,
      ),
      row("📦", "سرویس فعال", n(s.activeServices)),
      row("🖥", "سرورها", serversValue(s.servers, false)),
      finance && row("💳", "پرداخت در انتظار", n(s.pendingPayments)),
      row("💬", "تیکت باز", n(s.openTickets)),
      finance && row("💰", "فروش امروز", s.salesToday === null ? DASH : money(s.salesToday)),
    ],
    `💡 آخرین به‌روزرسانی: ${hhmm(s.at)}`,
  );
  const pay =
    finance && (s.pendingPayments ?? 0) > 0
      ? (["💳 پرداخت‌ها (" + fa(s.pendingPayments ?? 0) + ")", "admin:fpay:pending:0:dash"] as Btn)
      : null;
  const tk =
    (s.openTickets ?? 0) > 0
      ? (["💬 تیکت‌ها (" + fa(s.openTickets ?? 0) + ")", "admin:tl:open:0:dash"] as Btn)
      : null;
  const keyboard = K(
    [
      ["📈 گزارش‌ها", "admin:rep"],
      ["🩺 سلامت سیستم", "admin:health"],
    ],
    [finance && ["💰 آمار مالی", "admin:fstat"], ["📦 آمار سرویس‌ها", "admin:sstat"]],
    [pay, tk],
    [REFRESH("admin:dash")],
    [HOME],
  );
  return { text, keyboard };
}

export function healthScreen(s: Snapshot, finance: boolean, owner: boolean) {
  const now = s.at.getTime();
  const sch = s.scheduler;
  const schValue = !sch
    ? DASH
    : !sch.enabled
      ? `🔴 خاموش · آخرین اجرا ${ago(sch.lastTick, now)}`
      : schedulerStopped(sch, now)
        ? `🔴 متوقف · آخرین اجرا ${ago(sch.lastTick, now)}`
        : `🟢 روشن · آخرین اجرا ${ago(sch.lastTick, now)}`;
  const wh = s.webhook;
  const whValue = !wh
    ? DASH
    : wh.ok
      ? "🟢 فعال"
      : `🔴 خطا${wh.lastError ? ` · آخرین خطا ${ago(wh.lastError, now)}` : " · تنظیم نشده"}`;
  const down = serversDown(s.servers).length;
  const text = P(
    "🩺 سلامت سیستم",
    "وضعیت لحظه‌ای اجزای اصلی ربات.",
    [
      statusRow(snapshotStatus(s, finance)),
      row("🖥", "سرورها", serversValue(s.servers, down > 0)),
      row("🗄", "دیتابیس", s.dbError ? "🔴 خطا" : "🟢 سالم"),
      row("🔗", "وبهوک", whValue),
      row("⏰", "زمان‌بند", schValue),
      row("🛒", "سفارش در صف", n(s.queued)),
      finance && row("💳", "پرداخت معوق", n(s.overduePayments)),
    ],
    `💡 آخرین بررسی: ${hhmm(s.at)}`,
  );
  const keyboard = K(
    [REFRESH("admin:health"), ["🖥 سلامت سرورها", "admin:hsrv"]],
    [owner && ["⏰ زمان‌بند", "admin:sch"]],
    nav("admin:dash"),
  );
  return { text, keyboard };
}

/* ============ reports ============ */

export type ReportStats = {
  users: number;
  paid: number;
  sales: number;
  newServices: number;
  renewals: number;
  tickets: number;
  solved: number;
};
async function reportStats(from: number, to: number): Promise<ReportStats> {
  const range = (q: any) => q.gte("created_at", iso(from)).lt("created_at", iso(to));
  const [users, paid, sales, newServices, renewals, tickets, solved] = await Promise.all([
    count("apexnet_users", range),
    count("apexnet_wallet_transactions", (q) => range(q).in("type", SALES)),
    salesBetween(from, to),
    count("apexnet_services", (q) => range(q).eq("is_trial", false)),
    count("apexnet_wallet_transactions", (q) => range(q).eq("type", "service_renewal")),
    count("apexnet_support_tickets", range),
    count("apexnet_support_tickets", (q) => range(q).in("status", ["resolved", "closed"])),
  ]);
  return { users, paid, sales, newServices, renewals, tickets, solved };
}
const REPORT_META: Record<RangeKind, { title: string; vs: string }> = {
  d: { title: "📈 گزارش امروز", vs: "دیروز" },
  w: { title: "📈 گزارش این هفته", vs: "هفتهٔ قبل" },
  m: { title: "📈 گزارش این ماه", vs: "ماه قبل" },
};
export const REPORTS_MENU = {
  text: P("📈 گزارش‌ها", "بازهٔ گزارش را انتخاب کنید."),
  keyboard: K(
    [
      ["📅 امروز", "admin:rep:d"],
      ["📅 این هفته", "admin:rep:w"],
    ],
    [
      ["📅 این ماه", "admin:rep:m"],
      ["✏️ بازهٔ دلخواه", "admin:repc"],
    ],
    nav("admin:dash"),
  ),
};

export function reportScreen(opts: {
  kind: RangeKind | "c";
  range: Range;
  cur: ReportStats;
  prev: ReportStats | null;
  finance: boolean;
  refresh: string;
  customDays?: number;
  rangeLabel: string;
}) {
  const { cur, prev, finance } = opts;
  const cmp = (c: number, p: number | undefined) =>
    opts.kind === "c" ? fa(c) : `${fa(c)} (${pct(c, prev ? p : null)})`;
  const t = tehranParts(opts.range.to);
  const note =
    opts.kind === "c"
      ? `💡 این بازه ${fa(opts.customDays ?? 0)} روز است.`
      : opts.kind === "m"
        ? `💡 تا امروز ${fa(t.jd)} از ${fa(monthLength(t.jy, t.jm))} روز ماه گذشته است.`
        : opts.kind === "w"
          ? `💡 تا امروز ${fa(((t.dow + 1) % 7) + 1)} از ۷ روز هفته گذشته است.`
          : `💡 آخرین به‌روزرسانی: ${hhmm(new Date(opts.range.to))}`;
  const text = P(
    opts.kind === "c" ? "📈 گزارش بازهٔ دلخواه" : REPORT_META[opts.kind].title,
    opts.kind === "c"
      ? "گزارش بازهٔ انتخاب‌شده."
      : `مقایسه با ${REPORT_META[opts.kind].vs} در پرانتز است.`,
    [
      row("📅", "بازه", opts.rangeLabel),
      row("👤", "کاربر جدید", cmp(cur.users, prev?.users)),
      row("🛒", "سفارش پرداخت‌شده", cmp(cur.paid, prev?.paid)),
      finance &&
        row(
          "💰",
          "فروش",
          opts.kind === "c"
            ? money(cur.sales)
            : `${money(cur.sales)} (${pct(cur.sales, prev ? prev.sales : null)})`,
        ),
      row("📦", "سرویس جدید", fa(cur.newServices)),
      row("🔁", "تمدید", fa(cur.renewals)),
      row("💬", "تیکت", `${fa(cur.tickets)} (${fa(cur.solved)} حل‌شده)`),
    ],
    note,
  );
  const keyboard = K(
    [REFRESH(opts.refresh), ["📈 بازه‌ها", "admin:rep"]],
    [finance && ["💰 آمار مالی", "admin:fstat"], ["📦 آمار سرویس", "admin:sstat"]],
    nav("admin:rep"),
  );
  return { text, keyboard };
}

/* custom range wizard */
export const CUSTOM_CANCEL: Btn = ["✖️ لغو", "admin:rep"];
export const customStep1 = () => ({
  text: P(
    "✏️ بازهٔ دلخواه · مرحلهٔ ۱ از ۲",
    "تاریخ شروع را بفرستید.",
    [],
    "💡 مثال: <code>1405/08/01</code>",
  ),
  keyboard: K([CUSTOM_CANCEL]),
});
export const customStep2 = (fromKey: string) => ({
  text: P(
    "✏️ بازهٔ دلخواه · مرحلهٔ ۲ از ۲",
    "تاریخ پایان را بفرستید.",
    [row("📅", "شروع", keyLabel(fromKey))],
    "💡 مثال: <code>1405/08/27</code>",
  ),
  keyboard: K([CUSTOM_CANCEL]),
});
export const customInvalid = (problem: string, sample: string) =>
  P("⚠️ ورودی نامعتبر", problem, [], `💡 مثال: <code>${sample}</code>`);
export const CUSTOM_EXPIRED = P("⌛ مهلت ورود تمام شد", "از منو دوباره شروع کنید.");

/* ============ finance stats ============ */

export type FinanceStats = {
  today: number;
  week: number;
  month: number;
  paidToday: number;
  pending: number;
  pendingSum: number;
  wallets: number;
  refundsMonth: number;
};
export function financeScreen(f: FinanceStats, at: Date) {
  const text = P(
    "💰 آمار مالی",
    "خلاصهٔ فروش و پرداخت‌ها.",
    [
      row("💰", "فروش امروز", money(f.today)),
      row("💰", "فروش این هفته", money(f.week)),
      row("💰", "فروش این ماه", money(f.month)),
      row("🛒", "سفارش پرداخت‌شده امروز", fa(f.paidToday)),
      f.pending > 0
        ? row("💳", "پرداخت در انتظار", `${fa(f.pending)} (${money(f.pendingSum)})`)
        : row("🟢", "پرداخت در انتظار", "ندارد"),
      row("👛", "مجموع کیف پول‌ها", money(f.wallets)),
      row("🔁", "بازگشت وجه این ماه", money(f.refundsMonth)),
    ],
    `💡 آخرین به‌روزرسانی: ${hhmm(at)}`,
  );
  const keyboard = K(
    [
      f.pending > 0 && ["💳 در انتظار تأیید", "admin:fpay:pending:0:dash"],
      ["🧾 تراکنش‌ها", "admin:ftx:0:dash"],
    ],
    [["📈 گزارش مالی", "admin:rep:m"]],
    [REFRESH("admin:fstat")],
    nav("admin:dash"),
  );
  return { text, keyboard };
}
async function loadFinance(now: number): Promise<FinanceStats> {
  const today = startOfToday(now);
  const week = reportRange("w", now).from;
  const month = reportRange("m", now).from;
  const [t, w, m, paidToday, pend, wallets, refunds] = await Promise.all([
    salesBetween(today),
    salesBetween(week),
    salesBetween(month),
    count("apexnet_wallet_transactions", (q) => q.in("type", SALES).gte("created_at", iso(today))),
    rows<{ amount_toman: number }>("apexnet_payments", "amount_toman", (q) =>
      q.eq("method", "card").eq("status", "pending"),
    ),
    rows<{ balance_toman: number }>("apexnet_users", "balance_toman"),
    rows<{ amount_toman: number }>("apexnet_wallet_transactions", "amount_toman", (q) =>
      q.eq("type", "refund").gte("created_at", iso(month)),
    ),
  ]);
  return {
    today: t,
    week: w,
    month: m,
    paidToday,
    pending: pend.length,
    pendingSum: pend.reduce((s, x) => s + Number(x.amount_toman), 0),
    wallets: wallets.reduce((s, x) => s + Number(x.balance_toman), 0),
    refundsMonth: Math.abs(refunds.reduce((s, x) => s + Number(x.amount_toman), 0)),
  };
}

/* ============ service stats ============ */

export type ServiceStats = {
  active: number;
  expired: number;
  processing: number;
  failed: number;
  nearExpiry: number;
  highUsage: number;
  top: { name: string; count: number } | null;
  lastSync: Date | null;
};
export function servicesScreen(s: ServiceStats, now: number) {
  const text = P(
    "📦 آمار سرویس‌ها",
    "وضعیت همهٔ سرویس‌های فروخته‌شده.",
    [
      row("🟢", "فعال", fa(s.active)),
      row("⌛", "منقضی", fa(s.expired)),
      row("🟡", "در حال پردازش", fa(s.processing)),
      s.failed > 0 && row("🔴", "ناموفق", fa(s.failed)),
      row("📅", "نزدیک انقضا", `${fa(s.nearExpiry)} (تا ۷ روز آینده)`),
      row("📈", "مصرف بالای ۸۵٪", fa(s.highUsage)),
      row("🖥", "پرفروش‌ترین سرور", s.top ? `${esc(s.top.name)} (${fa(s.top.count)})` : DASH),
    ],
    `💡 آخرین همگام‌سازی مصرف: ${ago(s.lastSync, now)}`,
  );
  const keyboard = K(
    [
      s.active > 0 && ["🟢 فعال", "admin:sl:active:0:dash"],
      s.expired > 0 && ["⌛ منقضی", "admin:sl:expired:0:dash"],
    ],
    [
      s.processing > 0 && ["🟡 در حال پردازش", "admin:sl:processing:0:dash"],
      ["🖥 به تفکیک سرور", "admin:sstsrv:0"],
    ],
    [REFRESH("admin:sstat")],
    nav("admin:dash"),
  );
  return { text, keyboard };
}
async function loadServices(now: number): Promise<ServiceStats> {
  const [active, expired, processing, failed, nearExpiry, act, servers, sched] = await Promise.all([
    count("apexnet_services", (q) => q.eq("status", "active")),
    count("apexnet_services", (q) => q.eq("status", "expired")),
    count("apexnet_services", (q) => q.in("status", ["pending", "provisioning"])),
    count("apexnet_services", (q) => q.eq("status", "failed")),
    count("apexnet_services", (q) =>
      q
        .eq("status", "active")
        .gte("expires_at", iso(now))
        .lt("expires_at", iso(now + 7 * 864e5)),
    ),
    rows<any>("apexnet_services", "server_id,volume_gb,volume_gb_exact,used_bytes", (q) =>
      q.eq("status", "active"),
    ),
    rows<any>("apexnet_servers", "id,name"),
    rows<any>("scheduler_settings", "last_run_fast", (q) => q.eq("id", 1)),
  ]);
  const highUsage = act.filter((r) => {
    const gb = Number(r.volume_gb_exact ?? r.volume_gb);
    return gb > 0 && Number(r.used_bytes) >= gb * 1024 ** 3 * 0.85;
  }).length;
  const by = new Map<string, number>();
  for (const r of act) by.set(r.server_id, (by.get(r.server_id) ?? 0) + 1);
  const best = [...by.entries()].sort((a, b) => b[1] - a[1])[0];
  const name = best ? servers.find((x) => x.id === best[0])?.name : null;
  const lr = sched[0]?.last_run_fast;
  return {
    active,
    expired,
    processing,
    failed,
    nearExpiry,
    highUsage,
    top: best && name ? { name, count: best[1] } : null,
    lastSync: lr ? new Date(lr) : null,
  };
}

export type ServerCounts = {
  name: string;
  healthy: boolean;
  enabled: boolean;
  health: string;
  active: number;
  expired: number;
};
export function byServerScreen(list: ServerCounts[], page: number) {
  const pages = Math.max(1, Math.ceil(list.length / DASH_PAGE));
  const p = Math.min(Math.max(0, page), pages - 1);
  const slice = list.slice(p * DASH_PAGE, p * DASH_PAGE + DASH_PAGE);
  const emoji = (s: ServerCounts) =>
    !s.enabled ? "⚪" : s.health === "healthy" ? "🟢" : s.health === "unknown" ? "⚪" : "🔴";
  const text = P(
    "🖥 سرویس‌ها به تفکیک سرور",
    null,
    slice.length
      ? slice.map((s) =>
          row(emoji(s), esc(s.name), `${fa(s.active)} فعال · ${fa(s.expired)} منقضی`),
        )
      : ["⚪ هنوز سروری ثبت نشده است."],
    `💡 صفحهٔ ${fa(p + 1)} از ${fa(pages)}`,
  );
  const pager: Btn[] =
    pages > 1
      ? [
          ...(p > 0 ? [["◀️ قبلی", `admin:sstsrv:${p - 1}`] as Btn] : []),
          [`${fa(p + 1)} از ${fa(pages)}`, "admin:dnop"],
          ...(p < pages - 1 ? [["بعدی ▶️", `admin:sstsrv:${p + 1}`] as Btn] : []),
        ]
      : [];
  return { text, keyboard: K(pager, nav("admin:sstat")) };
}
async function loadByServer(): Promise<ServerCounts[]> {
  const [servers, svc] = await Promise.all([
    rows<any>("apexnet_servers", "id,name,enabled,health_status", (q) => q.order("name")),
    rows<any>("apexnet_services", "server_id,status", (q) => q.in("status", ["active", "expired"])),
  ]);
  return servers.map((s) => ({
    name: s.name,
    enabled: !!s.enabled,
    health: s.health_status ?? "unknown",
    healthy: s.health_status === "healthy",
    active: svc.filter((x) => x.server_id === s.id && x.status === "active").length,
    expired: svc.filter((x) => x.server_id === s.id && x.status === "expired").length,
  }));
}

/* ============ live server test ============ */

export type ServerResult = { name: string; ok: boolean | null; services: number };
export const serverProgress = (done: number, total: number, failed: number) =>
  P(
    "⏳ در حال بررسی سرورها…",
    null,
    [row("🖥", "بررسی‌شده", `${fa(done)} از ${fa(total)}`), row("🔴", "ناموفق", fa(failed))],
    "لطفاً چند لحظه صبر کنید.",
  ).replace(/^<b>(.*?)<\/b>/, "$1");
export function serverResultScreen(results: ServerResult[]) {
  const bad = results.some((r) => r.ok === false);
  const text = P(
    "🖥 سلامت سرورها",
    "نتیجهٔ تست اتصال همهٔ سرورها.",
    results.length
      ? results.map((r) =>
          row(
            r.ok === null ? "⚪" : r.ok ? "🟢" : "🔴",
            esc(r.name),
            `${r.ok === null ? "غیرفعال" : r.ok ? "برقرار" : "قطع"} · ${fa(r.services)} سرویس`,
          ),
        )
      : ["⚪ هنوز سروری ثبت نشده است."],
    bad ? "💡 سرور قطع‌شده را از «سرورها» بررسی کنید." : null,
  );
  return { text, keyboard: K([["🔄 بررسی دوباره", "admin:hsrv"]], nav("admin:health")) };
}

/* ============ io ============ */

const HTML = { parse_mode: "HTML" as const, link_preview_options: { is_disabled: true } };
async function edit(ctx: Context, text: string, keyboard?: InlineKeyboard) {
  const m = ctx.callbackQuery?.message;
  if (m && "message_id" in m) {
    try {
      await ctx.api.editMessageText(m.chat.id, m.message_id, text, {
        ...HTML,
        reply_markup: keyboard ?? new InlineKeyboard(),
      });
      await ctx.answerCallbackQuery().catch(() => undefined);
      return;
    } catch (error) {
      if (error instanceof Error && error.message.includes("message is not modified")) {
        await ctx.answerCallbackQuery({ text: "ℹ️ تغییری نشده" });
        return;
      }
      throw error;
    }
  }
  await ctx.reply(text, keyboard ? { ...HTML, reply_markup: keyboard } : HTML);
}
async function guarded(
  ctx: Context,
  op: string,
  retry: string,
  backTo: string,
  run: () => Promise<void>,
) {
  try {
    await run();
  } catch (error) {
    const code = traceCode();
    logger.error({ err: error, operation: `dash_${op}`, detail: code }, "Dashboard stats failed");
    const e = statsError(code, retry, backTo);
    await edit(ctx, e.text, e.keyboard);
  }
}

export type DashActor = { finance: boolean; owner: boolean };
export type DashDeps = { setState: (state: string | null) => Promise<void> };

/** Routes dashboard callbacks; returns null when the action is not a dashboard action. */
export async function dashboardCallback(
  ctx: Context,
  a: string,
  b: string | undefined,
  c: string | undefined,
  d: string | undefined,
  actor: DashActor,
  deps: DashDeps,
): Promise<boolean | null> {
  const now = Date.now();
  switch (a) {
    case "dash": {
      const s = dashboardScreen(await loadSnapshot(ctx, actor.finance, now), actor.finance);
      await edit(ctx, s.text, s.keyboard);
      return true;
    }
    case "dnop":
      await ctx.answerCallbackQuery({ text: "ℹ️ تغییری نشده" });
      return true;
    case "rep": {
      if (!b) {
        await edit(ctx, REPORTS_MENU.text, REPORTS_MENU.keyboard);
        return true;
      }
      if (b === "c") {
        if (!c || !d || !keyMs(c) || !keyMs(d) || rangeProblem(c, d)) {
          await edit(ctx, REPORTS_MENU.text, REPORTS_MENU.keyboard);
          return true;
        }
        await guarded(ctx, "report", `admin:rep:c:${c}:${d}`, "admin:rep", async () => {
          const range = { from: keyMs(c) ?? 0, to: (keyMs(d) ?? 0) + 864e5 };
          const s = reportScreen({
            kind: "c",
            range: { ...range, to: Math.min(range.to, now) },
            cur: await reportStats(range.from, range.to),
            prev: null,
            finance: actor.finance,
            refresh: `admin:rep:c:${c}:${d}`,
            customDays: keyDays(c, d),
            rangeLabel: `${keyLabel(c)} تا ${keyLabel(d)}`,
          });
          await edit(ctx, s.text, s.keyboard);
        });
        return true;
      }
      if (b !== "d" && b !== "w" && b !== "m") return false;
      await guarded(ctx, "report", `admin:rep:${b}`, "admin:rep", async () => {
        const range = reportRange(b, now);
        const [cur, prev] = await Promise.all([
          reportStats(range.from, range.to),
          reportStats(range.prevFrom ?? range.from, range.prevTo ?? range.to).catch(() => null),
        ]);
        const label =
          b === "d"
            ? jday(new Date(now))
            : `${jday(new Date(range.from + 12 * 3600e3))} تا ${jday(new Date(now))}`;
        const s = reportScreen({
          kind: b,
          range,
          cur,
          prev,
          finance: actor.finance,
          refresh: `admin:rep:${b}`,
          rangeLabel: label,
        });
        await edit(ctx, s.text, s.keyboard);
      });
      return true;
    }
    case "repc": {
      const m = ctx.callbackQuery?.message;
      const mid = m && "message_id" in m ? m.message_id : 0;
      await deps.setState(`admin:repc:1:${mid}`);
      const s = customStep1();
      await edit(ctx, s.text, s.keyboard);
      return true;
    }
    case "health": {
      const s = healthScreen(
        await loadSnapshot(ctx, actor.finance, now),
        actor.finance,
        actor.owner,
      );
      await edit(ctx, s.text, s.keyboard);
      return true;
    }
    case "hsrv":
      await guarded(ctx, "servers", "admin:hsrv", "admin:health", () => liveServers(ctx));
      return true;
    case "fstat":
      if (!actor.finance) {
        await edit(ctx, DENIED, K(nav("admin:dash")));
        return true;
      }
      await guarded(ctx, "finance", "admin:fstat", "admin:dash", async () => {
        const s = financeScreen(await loadFinance(now), new Date(now));
        await edit(ctx, s.text, s.keyboard);
      });
      return true;
    case "sstat":
      await guarded(ctx, "services", "admin:sstat", "admin:dash", async () => {
        const s = servicesScreen(await loadServices(now), now);
        await edit(ctx, s.text, s.keyboard);
      });
      return true;
    case "sstsrv":
      await guarded(ctx, "by_server", `admin:sstsrv:${b ?? 0}`, "admin:sstat", async () => {
        const s = byServerScreen(await loadByServer(), Number(b) || 0);
        await edit(ctx, s.text, s.keyboard);
      });
      return true;
  }
  return null;
}

async function liveServers(ctx: Context) {
  await ctx.answerCallbackQuery().catch(() => undefined);
  const m = ctx.callbackQuery?.message;
  const servers = (
    unwrap(await adminDb().from("apexnet_servers").select("*").order("name")) as any[]
  ).map(mapServer);
  const svc = await rows<any>("apexnet_services", "server_id", (q) => q.eq("status", "active"));
  const tested = servers.filter((s) => s.enabled);
  let done = 0,
    bad = 0,
    shown = "";
  const show = async () => {
    const text = serverProgress(done, tested.length, bad);
    if (text === shown || !m || !("message_id" in m)) return;
    shown = text;
    await ctx.api
      .editMessageText(m.chat.id, m.message_id, text, {
        ...HTML,
        reply_markup: new InlineKeyboard(),
      })
      .catch(() => undefined);
  };
  await show();
  const timer = setInterval(() => {
    void show();
  }, 3000);
  const results = await Promise.all(
    servers.map(async (s: Server): Promise<ServerResult> => {
      const services = svc.filter((x) => x.server_id === s.id).length;
      if (!s.enabled) return { name: s.name, ok: null, services };
      let ok = false;
      try {
        ok = await new ThreeXUIClient(s).testConnection();
      } catch {
        ok = false;
      }
      const at = new Date().toISOString();
      await adminDb()
        .from("apexnet_servers")
        .update({
          health_status: ok ? "healthy" : "unavailable",
          last_health_check: at,
          updated_at: at,
        })
        .eq("id", s.id);
      done++;
      if (!ok) bad++;
      return { name: s.name, ok, services };
    }),
  );
  clearInterval(timer);
  const r = serverResultScreen(results);
  await edit(ctx, r.text, r.keyboard);
}

/** Typed answers of the custom-range wizard (state admin:repc:<step>:<messageId>[:<fromKey>]). */
export async function dashboardText(
  ctx: Context,
  state: string,
  text: string,
  finance: boolean,
  deps: DashDeps,
): Promise<boolean> {
  const m = state.match(/^admin:repc:([12]):(\d+)(?::(\d{8}))?$/);
  if (!m || !ctx.chat) return false;
  const chat = ctx.chat.id;
  const mid = Number(m[2]);
  if (ctx.message) await ctx.api.deleteMessage(chat, ctx.message.message_id).catch(() => undefined);
  const step = m[1];
  const sample = step === "1" ? "1405/08/01" : "1405/08/27";
  const key = parseJalali(text);
  const problem = !key
    ? "تاریخ را به شکل سال/ماه/روز شمسی بفرستید."
    : step === "2"
      ? rangeProblem(m[3] ?? "", key)
      : null;
  if (problem) {
    const w = await ctx.reply(customInvalid(problem, sample), HTML).catch(() => null);
    if (w) {
      await new Promise((r) => setTimeout(r, 4000));
      await ctx.api.deleteMessage(chat, w.message_id).catch(() => undefined);
    }
    return true;
  }
  const put = async (s: { text: string; keyboard: InlineKeyboard }) => {
    if (mid) {
      await ctx.api.editMessageText(chat, mid, s.text, { ...HTML, reply_markup: s.keyboard });
      return;
    }
    await ctx.reply(s.text, { ...HTML, reply_markup: s.keyboard });
  };
  if (!key) return true;
  if (step === "1") {
    await deps.setState(`admin:repc:2:${mid}:${key}`);
    await put(customStep2(key ?? ""));
    return true;
  }
  await deps.setState(null);
  const from = m[3] ?? "";
  try {
    const range = { from: keyMs(from) ?? 0, to: (keyMs(key ?? "") ?? 0) + 864e5 };
    await put(
      reportScreen({
        kind: "c",
        range: { ...range, to: Math.min(range.to, Date.now()) },
        cur: await reportStats(range.from, range.to),
        prev: null,
        finance,
        refresh: `admin:rep:c:${from}:${key}`,
        customDays: keyDays(from, key ?? ""),
        rangeLabel: `${keyLabel(from)} تا ${keyLabel(key ?? "")}`,
      }),
    );
  } catch (error) {
    const code = traceCode();
    logger.error(
      { err: error, operation: "dash_custom_report", detail: code },
      "Dashboard stats failed",
    );
    await put(statsError(code, `admin:rep:c:${from}:${key}`, "admin:rep"));
  }
  return true;
}
