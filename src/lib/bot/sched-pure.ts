/** Pure rules, formatting and message texts of the scheduler (no I/O; covered by src/test/scheduler-v2.test.ts). */
import { InlineKeyboard } from "grammy";
import {
  DUE_TOLERANCE_MS,
  EXPIRED_LOOKBACK_MS,
  GROUPS,
  MAINTENANCE,
  STATUS_ALIVE_MS,
  THRESHOLD_RANGE,
  ALERT_TOGGLES,
  type GroupKey,
  type MaintenanceKey,
  type ThresholdKey,
} from "./sched-config";
import { messages, type Language } from "./messages";

export type SchedSettings = {
  id: number;
  enabled: boolean;
  last_tick_at: string | null;
  alert_usage85: boolean;
  alert_usage100: boolean;
  alert_exp5: boolean;
  alert_expired: boolean;
  alert_health: boolean;
  alert_payments: boolean;
  interval_fast_s: number;
  interval_expiry_s: number;
  interval_payments_s: number;
  last_run_fast: string | null;
  last_run_expiry: string | null;
  last_run_payments: string | null;
  usage_percent: number;
  expiry_days: number;
  health_fail_count: number;
  payment_overdue_min: number;
  payment_repeat_hours: number;
  maintenance_runs: Partial<Record<MaintenanceKey, string>>;
  last_cleanup_at: string | null;
};
export const DEFAULT_SETTINGS: SchedSettings = {
  id: 1,
  enabled: true,
  last_tick_at: null,
  alert_usage85: true,
  alert_usage100: true,
  alert_exp5: true,
  alert_expired: true,
  alert_health: true,
  alert_payments: true,
  interval_fast_s: 60,
  interval_expiry_s: 60,
  interval_payments_s: 60,
  last_run_fast: null,
  last_run_expiry: null,
  last_run_payments: null,
  usage_percent: 85,
  expiry_days: 5,
  health_fail_count: 3,
  payment_overdue_min: 30,
  payment_repeat_hours: 6,
  maintenance_runs: {},
  last_cleanup_at: null,
};

/* ---------------- timing ---------------- */

export const intervalColumn = (g: GroupKey) => `interval_${g}_s` as const;
export const lastRunColumn = (g: GroupKey) => `last_run_${g}` as const;
const isDue = (last: string | null | undefined, seconds: number, now: number) =>
  !last || now - new Date(last).getTime() >= seconds * 1000 - DUE_TOLERANCE_MS;

/** Groups to run this tick. force (manual run) ignores intervals. */
export function dueGroups(s: SchedSettings, now: number, force = false): GroupKey[] {
  return GROUPS.filter((g) => force || isDue(s[lastRunColumn(g)], s[intervalColumn(g)], now));
}
export function dueMaintenance(
  runs: SchedSettings["maintenance_runs"],
  now: number,
  force = false,
): MaintenanceKey[] {
  return MAINTENANCE.filter((m) => force || isDue(runs?.[m.key], m.seconds, now)).map((m) => m.key);
}
export type SchedStatus = "active" | "stopped" | "dead";
export function schedStatus(
  s: Pick<SchedSettings, "enabled" | "last_tick_at">,
  now: number,
): SchedStatus {
  if (!s.enabled) return "stopped";
  return s.last_tick_at && now - new Date(s.last_tick_at).getTime() <= STATUS_ALIVE_MS
    ? "active"
    : "dead";
}
export const enabledAlertCount = (s: SchedSettings) => ALERT_TOGGLES.filter((k) => s[k]).length;

export function validThreshold(key: ThresholdKey, raw: string): number | null {
  const t = toLatin(raw.trim());
  if (!/^\d{1,5}$/.test(t)) return null;
  const v = Number(t),
    r = THRESHOLD_RANGE[key];
  return v >= r.min && v <= r.max ? v : null;
}
export const toLatin = (s: string) =>
  s
    .replace(/[۰-۹]/g, (c) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(c)))
    .replace(/[٠-٩]/g, (c) => String("٠١٢٣٤٥٦٧٨٩".indexOf(c)));

/* ---------------- alert rules ---------------- */

export type Flags = {
  warned_85: boolean;
  warned_100: boolean;
  warned_exp5: boolean;
  warned_expired: boolean;
};
export type UserAlertKind = "usage85" | "usage100" | "exp5" | "expired" | "trial_end";
export type SvcState = Flags & {
  totalBytes: number | null;
  expiresAt: Date | null;
  isTrial: boolean;
};
export type UserAlertDecision = { kind: UserAlertKind; claim: keyof Flags; set: Partial<Flags> };

const ALL_FLAGS: Flags = {
  warned_85: true,
  warned_100: true,
  warned_exp5: true,
  warned_expired: true,
};

/** Volume alerts (1 and 2) from the live panel reading; trials get the single trial-end message instead. */
export function usageDecision(
  svc: SvcState,
  usedBytes: number,
  s: SchedSettings,
): UserAlertDecision | null {
  if (svc.totalBytes === null || !(svc.totalBytes > 0) || !Number.isFinite(usedBytes)) return null;
  const finished = usedBytes >= svc.totalBytes;
  if (svc.isTrial) {
    if (!finished || !s.alert_usage100 || svc.warned_100 || svc.warned_expired) return null;
    return { kind: "trial_end", claim: "warned_100", set: ALL_FLAGS };
  }
  if (finished)
    return s.alert_usage100 && !svc.warned_100
      ? { kind: "usage100", claim: "warned_100", set: { warned_100: true, warned_85: true } }
      : null;
  const pct = Math.floor((usedBytes / svc.totalBytes) * 100);
  return s.alert_usage85 && pct >= s.usage_percent && !svc.warned_85
    ? { kind: "usage85", claim: "warned_85", set: { warned_85: true } }
    : null;
}

/** Time alerts (3 and 4). */
export function expiryDecision(
  svc: SvcState,
  s: SchedSettings,
  now: number,
): UserAlertDecision | null {
  if (!svc.expiresAt) return null;
  const left = svc.expiresAt.getTime() - now;
  if (left <= 0) {
    if (!s.alert_expired || svc.warned_expired || -left > EXPIRED_LOOKBACK_MS) return null;
    if (svc.isTrial)
      return svc.warned_100 ? null : { kind: "trial_end", claim: "warned_expired", set: ALL_FLAGS };
    return {
      kind: "expired",
      claim: "warned_expired",
      set: { warned_expired: true, warned_exp5: true },
    };
  }
  if (svc.isTrial || !s.alert_exp5 || svc.warned_exp5 || left > s.expiry_days * 86_400_000)
    return null;
  return { kind: "exp5", claim: "warned_exp5", set: { warned_exp5: true } };
}

export type HealthRow = { fail_count: number; down_notified: boolean; down_since: string | null };
/** Server health transition; `send` is decided before sending (flag first). */
export function healthStep(
  row: HealthRow,
  ok: boolean,
  threshold: number,
  now: Date,
  alertsOn: boolean,
): { patch: HealthRow; send: "down" | "up" | null } {
  if (ok)
    return {
      patch: { fail_count: 0, down_notified: false, down_since: null },
      send: row.down_notified && alertsOn ? "up" : null,
    };
  const fails = (row.fail_count ?? 0) + 1;
  const down = alertsOn && fails >= threshold && !row.down_notified;
  return {
    patch: {
      fail_count: fails,
      down_since: row.down_since ?? now.toISOString(),
      down_notified: row.down_notified || down,
    },
    send: down ? "down" : null,
  };
}

export type PendingPay = { id: string; updated_at: string; overdue_notified_at: string | null };
/** Payments to include in this run's single grouped message. */
export function overduePick(
  rows: PendingPay[],
  s: SchedSettings,
  now: number,
): { ids: string[]; oldest: number } | null {
  const late = now - s.payment_overdue_min * 60_000,
    repeat = s.payment_repeat_hours * 3_600_000;
  const due = rows.filter(
    (r) =>
      new Date(r.updated_at).getTime() < late &&
      (!r.overdue_notified_at || now - new Date(r.overdue_notified_at).getTime() >= repeat),
  );
  if (!due.length) return null;
  return {
    ids: due.map((r) => r.id),
    oldest: Math.min(...due.map((r) => new Date(r.updated_at).getTime())),
  };
}

/** Telegram failure classes: temporary failures release the flag, blocked/permanent keep it. */
export type SendOutcome = "sent" | "blocked" | "temp" | "permanent" | "deferred";
export function classifySendError(e: unknown): {
  outcome: Exclude<SendOutcome, "sent" | "deferred">;
  retryMs: number;
} {
  const err = e as {
    error_code?: number;
    description?: string;
    parameters?: { retry_after?: number };
  } | null;
  const code = err?.error_code,
    desc = String(err?.description ?? "");
  if (code === 403) return { outcome: "blocked", retryMs: 0 };
  if (
    code === 400 &&
    /chat not found|user is deactivated|bot was blocked|PEER_ID_INVALID/i.test(desc)
  )
    return { outcome: "blocked", retryMs: 0 };
  if (code === 429)
    return {
      outcome: "temp",
      retryMs: Math.max(1, Number(err?.parameters?.retry_after ?? 1)) * 1000,
    };
  if (code === undefined || code >= 500) return { outcome: "temp", retryMs: 0 };
  return { outcome: "permanent", retryMs: 0 };
}

/* ---------------- formatting ---------------- */

export const esc = (v: unknown) =>
  String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
export const num = (n: number, l: Language = "fa", decimals = 0) =>
  new Intl.NumberFormat(l === "fa" ? "fa-IR" : "en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(n);
export function jDate(d: Date, l: Language = "fa"): string {
  const p = new Intl.DateTimeFormat(l === "fa" ? "fa-IR-u-ca-persian" : "en-US", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone: "Asia/Tehran",
  }).formatToParts(d);
  const g = (k: string) => p.find((x) => x.type === k)?.value ?? "";
  return [g("year"), g("month"), g("day")].join(l === "fa" ? "/" : "-");
}
export const hm = (d: Date) =>
  new Intl.DateTimeFormat("fa-IR", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Tehran",
  }).format(d);
export const jDateTime = (d: Date) => `${jDate(d)} - ${hm(d)}`;
export function relative(ms: number): string {
  const s = Math.max(0, Math.floor(ms / 1000));
  if (s < 60) return `${num(s)} ثانیه پیش`;
  if (s < 3600) return `${num(Math.floor(s / 60))} دقیقه پیش`;
  return `${num(Math.floor(s / 3600))} ساعت پیش`;
}
export function outage(ms: number): string {
  const m = Math.max(1, Math.round(ms / 60_000));
  if (m <= 60) return m === 60 ? "۱ ساعت" : `${num(m)} دقیقه`;
  const h = Math.floor(m / 60),
    r = m % 60;
  return r ? `${num(h)} ساعت و ${num(r)} دقیقه` : `${num(h)} ساعت`;
}
export function intervalLabel(sec: number): string {
  if (sec < 60) return `${num(sec)} ثانیه`;
  if (sec % 3600 === 0) return `${num(sec / 3600)} ساعت`;
  return `${num(Math.round(sec / 60))} دقیقه`;
}
export function daysLeft(expires: Date | null, now: number, l: Language = "fa"): string {
  if (!expires) return "—";
  const ms = expires.getTime() - now;
  if (ms <= 0) return l === "fa" ? "۰ روز" : "0 days";
  if (ms < 86_400_000) return l === "fa" ? "کمتر از ۱ روز" : "Less than 1 day";
  const d = Math.floor(ms / 86_400_000);
  return l === "fa" ? `${num(d)} روز` : d === 1 ? "1 day" : `${d} days`;
}
const GB = 1024 ** 3;
export const remainingGb = (total: number, used: number, l: Language = "fa") =>
  `${num(Math.max(0, total - used) / GB, l, 1)} ${l === "fa" ? "گیگابایت" : "GB"}`;
export const usedPercent = (total: number, used: number, l: Language = "fa") =>
  `${num(Math.max(0, Math.floor((used / total) * 100)), l)}${l === "fa" ? "٪" : "%"}`;

/* ---------------- user alert messages (1–4) ---------------- */

export type UserAlertInput = {
  kind: UserAlertKind;
  language: Language;
  serviceId: string;
  code: string;
  expiresAt: Date | null;
  totalBytes: number | null;
  usedBytes: number | null;
  now: number;
};
const SENTENCE: Record<"usage85" | "usage100" | "exp5" | "expired", "V1" | "V2" | "D1" | "D2"> = {
  usage85: "V1",
  usage100: "V2",
  exp5: "D1",
  expired: "D2",
};

export function userAlertKeyboard(serviceId: string, l: Language): InlineKeyboard {
  const t = messages[l].usageAlerts;
  return new InlineKeyboard()
    .text(t.renew, `al:rn:${serviceId}`)
    .text(t.usage, `al:us:${serviceId}`)
    .row()
    .text(t.off, `al:off:${serviceId}`);
}
export function userAlertMessage(i: UserAlertInput): { text: string; keyboard: InlineKeyboard } {
  if (i.kind === "trial_end") {
    const timeEnded = i.expiresAt !== null && i.expiresAt.getTime() <= i.now;
    return trialEndMessage(
      i.code,
      timeEnded ? "D2" : "V2",
      timeEnded && i.expiresAt ? i.expiresAt : new Date(i.now),
    );
  }
  const l = i.language,
    t = messages[l].usageAlerts,
    key = SENTENCE[i.kind];
  const known = i.totalBytes !== null && i.totalBytes > 0 && i.usedBytes !== null;
  const lines = [
    `${t.service} : <code>${esc(i.code || "—")}</code>`,
    `${t.expires} : ${i.expiresAt ? jDate(i.expiresAt, l) : "—"}`,
    `${t.timeLeft} : ${daysLeft(i.expiresAt, i.now, l)}`,
    `${t.remaining} : ${known ? remainingGb(i.totalBytes!, i.usedBytes!, l) : "—"}`,
    `${t.used} : ${known ? usedPercent(i.totalBytes!, i.usedBytes!, l) : "—"}`,
  ];
  return {
    text: [t.title, "", t.hi, t[key].sentence, "", ...lines, "", `💡 ${t[key].tip}`].join("\n"),
    keyboard: userAlertKeyboard(i.serviceId, l),
  };
}
/** Free-trial ended (one per trial; replaces alerts 2/4 for trials, which cannot be renewed). */
export function trialEndMessage(
  code: string | null,
  cause: "V2" | "D2",
  endedAt: Date,
): { text: string; keyboard: InlineKeyboard } {
  const text = [
    "🧪 <b>تست رایگان شما به پایان رسید</b>",
    "",
    "سلام 👋",
    "امیدواریم از سرعت و کیفیت سرویس راضی بوده باشید 🌹",
    "",
    `📦 سرویس : <code>${esc(code || "—")}</code>`,
    `📌 علت پایان : ${cause === "V2" ? "حجم تمام شد" : "زمان تست تمام شد"}`,
    `🕒 زمان پایان : ${jDateTime(endedAt)}`,
    "",
    "🚀 با خرید سرویس، همین سرعت و کیفیت را بدون محدودیت تجربه کنید.",
    "",
    "💡 خرید سرویس فقط چند لحظه زمان می‌برد.",
  ].join("\n");
  return {
    text,
    keyboard: new InlineKeyboard()
      .text("🛒 خرید سرویس", "menu:buy")
      .text("🏠 منوی اصلی", "menu:home"),
  };
}
export function mutedMessage(
  code: string,
  serviceId: string,
  l: Language,
): { text: string; keyboard: InlineKeyboard } {
  const t = messages[l].usageAlerts;
  return {
    text: `${t.mutedTitle}\n\n${t.mutedBody(`<code>${esc(code)}</code>`)}`,
    keyboard: new InlineKeyboard().text(t.on, `al:on:${serviceId}`),
  };
}
export const unmutedText = (l: Language) => messages[l].usageAlerts.unmuted;

/* ---------------- admin alert messages (5a, 5b, 6) ---------------- */

const serverLabel = (flag: string, name: string) => `${esc(flag)} ${esc(name)}`.trim();
export function serverDownMessage(
  sv: { id: string; name: string; flag: string },
  downSince: Date,
  active: number,
): { text: string; keyboard: InlineKeyboard } {
  const text = [
    "<b>🔴 سرور قطع شد</b>",
    "",
    "اتصال به یکی از سرورها برقرار نیست.",
    "",
    `🖥 سرور : ${serverLabel(sv.flag, sv.name)}`,
    `🕒 زمان : ${jDateTime(downSince)}`,
    `📦 سرویس‌های فعال روی آن : ${num(active)}`,
    "",
    "💡 وضعیت و سلامت سرور را بررسی کنید.",
  ].join("\n");
  return {
    text,
    keyboard: new InlineKeyboard()
      .text("🩺 بررسی سلامت", "admin:srvh")
      .text("🖥 صفحه‌ی سرور", `admin:srv:${sv.id}`),
  };
}
export function serverUpMessage(
  sv: { id: string; name: string; flag: string },
  now: Date,
  downMs: number,
): { text: string; keyboard: InlineKeyboard } {
  const text = [
    "<b>🟢 سرور دوباره وصل شد</b>",
    "",
    "اتصال سرور برقرار شد.",
    "",
    `🖥 سرور : ${serverLabel(sv.flag, sv.name)}`,
    `🕒 زمان : ${jDateTime(now)}`,
    `⏱ مدت قطعی : ${outage(downMs)}`,
    "",
    "💡 نیازی به اقدام نیست.",
  ].join("\n");
  return { text, keyboard: new InlineKeyboard().text("🖥 صفحه‌ی سرور", `admin:srv:${sv.id}`) };
}
export function overdueMessage(
  count: number,
  oldestAgeMs: number,
): { text: string; keyboard: InlineKeyboard } {
  const text = [
    "<b>⏰ پرداخت در انتظار قدیمی</b>",
    "",
    count === 1
      ? "یک پرداخت مدت زیادی منتظر تأیید مانده است."
      : "چند پرداخت مدت زیادی منتظر تأیید مانده است.",
    "",
    `⏳ تعداد : ${num(count)}`,
    `🕒 قدیمی‌ترین : ${relative(oldestAgeMs)}`,
    "",
    "💡 لطفاً پرداخت‌های در انتظار را بررسی کنید.",
  ].join("\n");
  return {
    text,
    keyboard: new InlineKeyboard()
      .text("💳 پرداخت‌های در انتظار", "admin:fpay:pending:0")
      .row()
      .text("↩️ بازگشت", "admin:fin")
      .text("🏠 منوی اصلی", "admin:home"),
  };
}

/** Event lines shown on the report screen. */
export const EVENT_TEXT = {
  usage85: (code: string) => `⏰ هشدار حجم ${code}`,
  usage100: (code: string) => `⏰ اتمام حجم ${code}`,
  exp5: (code: string) => `⏰ یادآوری انقضا ${code}`,
  expired: (code: string) => `⏰ پایان مهلت ${code}`,
  trial_end: (code: string) => `🧪 پایان تست ${code}`,
  down: (name: string) => `🔴 قطع سرور ${name}`,
  up: (name: string) => `🟢 اتصال ${name} برقرار شد`,
  overdue: (count: number) => `⏰ پرداخت معوق (${num(count)})`,
  error: (group: string) => `⚠️ خطا در اجرای ${group}`,
} as const;
