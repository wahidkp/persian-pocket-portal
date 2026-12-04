/** Owner-only scheduler menu (callback prefix "sch:", typed thresholds via chat state admin:schth:<key>:<messageId>). */
import type { Context } from "grammy";
import {
  adminKb as kb,
  adminPage,
  adminRow as row,
  editAdmin as edit,
  html,
  type AdminButton,
} from "./admin-ui";
import { adminDb, unwrap } from "./db.server";
import { setChatState } from "./repository";
import {
  INTERVAL_OPTIONS,
  REPORT_EVENTS,
  THRESHOLD_RANGE,
  type GroupKey,
  type ThresholdKey,
  type AlertToggle,
} from "./sched-config";
import {
  enabledAlertCount,
  esc,
  intervalColumn,
  intervalLabel,
  jDateTime,
  num,
  relative,
  schedStatus,
  validThreshold,
  type SchedSettings,
  type SchedStatus,
} from "./sched-pure";
import { loadSettings, patchSettings, runTick } from "./sched-engine";

export type Audit = (
  adminId: string,
  action: string,
  targetType: string,
  targetId: string,
  details?: Record<string, unknown>,
) => Promise<unknown>;

const BACK = (to: string): AdminButton[] => [["↩️ بازگشت", to]];
export const STATUS_LABEL: Record<SchedStatus, string> = {
  active: "🟢 فعال",
  stopped: "🟡 متوقف",
  dead: "🔴 بدون پاسخ",
};
export const statusLabel = (s: SchedSettings, now = Date.now()) =>
  STATUS_LABEL[schedStatus(s, now)];

/* ---------------- views (pure) ---------------- */

export function mainView(s: SchedSettings, now: number, notice?: string) {
  const last = s.last_tick_at ? relative(now - new Date(s.last_tick_at).getTime()) : "—";
  const text = [
    ...(notice ? [notice, ""] : []),
    "<b>⏰ زمان‌بند</b>",
    "",
    "مدیریت هشدارها و بررسی‌های خودکار.",
    "",
    row("📡", "وضعیت", statusLabel(s, now)),
    row("🕒", "آخرین اجرا", last),
    row("⏱", "فاصله‌ی بررسی", intervalLabel(s.interval_fast_s)),
    row("🔔", "هشدارهای فعال", `${num(enabledAlertCount(s))} از ${num(6)}`),
    "",
    "💡 تنظیمات بلافاصله اعمال می‌شود.",
  ].join("\n");
  return {
    text,
    keyboard: kb(
      [s.enabled ? ["⏸ توقف زمان‌بند", "sch:stop"] : ["▶️ شروع زمان‌بند", "sch:start"]],
      [
        ["🔔 هشدارها", "sch:al"],
        ["⏱ فاصله‌ها", "sch:iv"],
      ],
      [
        ["⚙️ آستانه‌ها", "sch:th"],
        ["📜 گزارش", "sch:rep"],
      ],
      [["▶️ اجرای دستی", "sch:run"]],
      BACK("admin:set"),
    ),
  };
}
export const stopConfirmView = () => ({
  text: "<b>⚠️ توقف زمان‌بند</b>\n\nبا توقف، هیچ هشدار و بررسی خودکاری انجام نمی‌شود. مطمئنید؟",
  keyboard: kb([
    ["✅ بله، متوقف شود", "sch:stopok"],
    ["❌ خیر", "sch:main"],
  ]),
});

export const ALERT_ORDER: AlertToggle[] = [
  "alert_usage85",
  "alert_usage100",
  "alert_exp5",
  "alert_expired",
  "alert_health",
  "alert_payments",
];
export function alertLabel(k: AlertToggle, s: SchedSettings): string {
  switch (k) {
    case "alert_usage85":
      return `حجم ${num(s.usage_percent)}٪`;
    case "alert_usage100":
      return "حجم اتمام";
    case "alert_exp5":
      return `${num(s.expiry_days)} روز تا انقضا`;
    case "alert_expired":
      return "مهلت اتمام شد";
    case "alert_health":
      return "سلامت سرورها";
    case "alert_payments":
      return "پرداخت‌های معوق";
  }
}
const ALERT_ROW: Record<AlertToggle, string> = {
  alert_usage85: "📈",
  alert_usage100: "📦",
  alert_exp5: "⏳",
  alert_expired: "⛔",
  alert_health: "🖥",
  alert_payments: "💳",
};
/** Text row label: the usage threshold reads «درصد» in the list, «٪» on the button. */
const alertRowLabel = (k: AlertToggle, s: SchedSettings) =>
  k === "alert_usage85" ? `حجم ${num(s.usage_percent)} درصد` : alertLabel(k, s);
const onOff = (on: boolean) => (on ? "🟢 روشن" : "⚪ خاموش");
/** Alerts screen: title / hint / six status rows back-to-back / tip; buttons 3 rows of two + full-width back. */
export function alertsView(s: SchedSettings) {
  const text = [
    "<b>🔔 هشدارها</b>",
    "",
    "برای روشن یا خاموش کردن هر مورد بزنید.",
    "",
    ...ALERT_ORDER.map((k) => row(ALERT_ROW[k], alertRowLabel(k, s), onOff(Boolean(s[k])))),
    "",
    "💡 هشدارهای خاموش برای کسی ارسال نمی‌شوند.",
  ].join("\n");
  return {
    text,
    keyboard: kb(
      ...[0, 2, 4].map((start): AdminButton[] =>
        ALERT_ORDER.slice(start, start + 2).map((k, j): AdminButton => [
          `${s[k] ? "🟢" : "⚪"} ${alertLabel(k, s)}`,
          `sch:alt:${start + j}`,
        ]),
      ),
      BACK("sch:main"),
    ),
  };
}

const GROUP_META: Record<
  GroupKey,
  { row: [string, string]; button: string; title: string; question: string; hint: string }
> = {
  fast: {
    row: ["📊", "حجم و سلامت سرورها"],
    button: "📊 حجم و سلامت",
    title: "فاصله‌ی حجم و سلامت",
    question: "هر چند وقت یک‌بار حجم سرویس‌ها و سلامت سرورها بررسی شود؟",
    hint: "فاصله‌ی کوتاه‌تر یعنی هشدار سریع‌تر، ولی فشار بیشتری به سرورها می‌آورد.",
  },
  expiry: {
    row: ["⏳", "انقضا و مهلت"],
    button: "⏳ انقضا و مهلت",
    title: "فاصله‌ی انقضا و مهلت",
    question: "هر چند وقت یک‌بار انقضای سرویس‌ها و پایان مهلت‌ها بررسی شود؟",
    hint: "برای انقضا معمولاً بازه‌ی طولانی‌تر هم کافی است.",
  },
  payments: {
    row: ["💳", "پرداخت‌های معوق"],
    button: "💳 پرداخت‌های معوق",
    title: "فاصله‌ی پرداخت‌های معوق",
    question: "هر چند وقت یک‌بار پرداخت‌های معوق بررسی شود؟",
    hint: "تغییر از بررسی بعدی اعمال می‌شود.",
  },
};
const GROUP_KEYS: GroupKey[] = ["fast", "expiry", "payments"];
/** Interval list screen: title / question / the three group lines back-to-back / tip, blocks separated by exactly one blank line. */
export function intervalsView(s: SchedSettings) {
  const text = [
    "<b>⏱ فاصله‌ی بررسی</b>",
    "",
    "هر بخش هر چند وقت یک‌بار بررسی شود؟",
    "",
    ...GROUP_KEYS.map((g) =>
      row(GROUP_META[g].row[0], GROUP_META[g].row[1], intervalLabel(s[intervalColumn(g)])),
    ),
    "",
    `💡 ${GROUP_META.fast.hint}`,
  ].join("\n");
  const b = GROUP_KEYS.map((g): [string, string] => [GROUP_META[g].button, `sch:ivg:${g}`]);
  return { text, keyboard: kb([b[0]!, b[1]!], [b[2]!], BACK("sch:main")) };
}
/** One group's interval screen: title / question / current value / tip, blocks separated by exactly one blank line; options in a 2×2 grid. */
export function intervalGroupView(s: SchedSettings, g: GroupKey) {
  const m = GROUP_META[g],
    cur = s[intervalColumn(g)];
  const text = [
    `<b>⏱ ${m.title}</b>`,
    "",
    m.question,
    "",
    row("🔹", "مقدار فعلی", intervalLabel(cur)),
    "",
    `💡 ${m.hint}`,
  ].join("\n");
  const opts = INTERVAL_OPTIONS.map((v): AdminButton => [
    `${v === cur ? "✅ " : ""}${intervalLabel(v)}`,
    `sch:ivs:${g}:${v}`,
  ]);
  return { text, keyboard: kb(opts.slice(0, 2), opts.slice(2, 4), BACK("sch:iv")) };
}

const TH_KEYS: Record<string, ThresholdKey> = {
  u: "usage_percent",
  e: "expiry_days",
  h: "health_fail_count",
  p: "payment_overdue_min",
  r: "payment_repeat_hours",
};
const TH_META: Record<
  ThresholdKey,
  { title: string; question: string; example: number; hint: string; value: (v: number) => string }
> = {
  usage_percent: {
    title: "<b>📈 آستانه‌ی هشدار حجم</b>",
    question: "وقتی مصرف هر سرویس به این درصد برسد، به مشتری هشدار داده می‌شود.",
    example: 85,
    hint: "💡 بازه‌ی مجاز ۵۰ تا ۹۹ است. عدد کمتر یعنی هشدار زودتر.",
    value: (v) => `${num(v)} درصد`,
  },
  expiry_days: {
    title: "<b>📅 یادآوری انقضا</b>",
    question: "چند روز مانده به پایان سرویس، یادآوری برای مشتری ارسال شود؟",
    example: 5,
    hint: "💡 بازه‌ی مجاز ۱ تا ۳۰ روز است. فرصت تمدید را در نظر بگیرید.",
    value: (v) => `${num(v)} روز مانده`,
  },
  health_fail_count: {
    title: "<b>🔴 آستانه‌ی قطع سرور</b>",
    question: "بعد از چند بررسی ناموفق پشت‌سرهم، سرور «قطع‌شده» اعلام شود؟",
    example: 3,
    hint: "💡 بازه‌ی مجاز ۱ تا ۱۰ است. عدد بسیار کم ممکن است هشدار اشتباه بدهد.",
    value: (v) => `${num(v)} بررسی ناموفق`,
  },
  payment_overdue_min: {
    title: "<b>💳 آستانه‌ی پرداخت معوق</b>",
    question: "بعد از چند دقیقه بدون پرداخت، سفارش «معوق» حساب شود؟",
    example: 30,
    hint: "💡 بازه‌ی مجاز ۵ تا ۱۴۴۰ دقیقه است (۱۴۴۰ دقیقه = ۲۴ ساعت).",
    value: (v) => `${num(v)} دقیقه`,
  },
  payment_repeat_hours: {
    title: "<b>🔁 تکرار هشدار پرداخت</b>",
    question: "تا زمانی که پرداخت انجام نشده، هشدار هر چند ساعت یک‌بار تکرار شود؟",
    example: 6,
    hint: "💡 بازه‌ی مجاز ۱ تا ۴۸ ساعت است. عدد کم یعنی پیام‌های بیشتر.",
    value: (v) => `هر ${num(v)} ساعت`,
  },
};
/** Thresholds screen: title / question / five value rows back-to-back / tip; blocks separated by exactly one blank line. */
export function thresholdsView(s: SchedSettings, notice?: string) {
  const text = [
    ...(notice ? [notice, ""] : []),
    "<b>⚙️ آستانه‌ها</b>",
    "",
    "هر آستانه تعیین می‌کند هشدار چه زمانی ارسال شود.",
    "",
    row("📈", "هشدار حجم", `${num(s.usage_percent)} درصد`),
    row("📅", "یادآوری انقضا", `${num(s.expiry_days)} روز مانده`),
    row("🔴", "قطع سرور", `${num(s.health_fail_count)} بررسی ناموفق`),
    row("💳", "پرداخت معوق", `${num(s.payment_overdue_min)} دقیقه`),
    row("🔁", "تکرار هشدار پرداخت", `هر ${num(s.payment_repeat_hours)} ساعت`),
    "",
    "💡 برای تغییر هر مورد، دکمه‌اش را بزنید.",
  ].join("\n");
  return {
    text,
    keyboard: kb(
      [
        ["📈 حجم", "sch:thi:u"],
        ["📅 انقضا", "sch:thi:e"],
      ],
      [["🔴 قطع سرور", "sch:thi:h"]],
      [
        ["💳 پرداخت معوق", "sch:thi:p"],
        ["🔁 تکرار", "sch:thi:r"],
      ],
      BACK("sch:main"),
    ),
  };
}
export function thresholdInputView(s: SchedSettings, key: ThresholdKey) {
  const m = TH_META[key];
  const text = [
    m.title,
    "",
    m.question,
    "",
    row("🔹", "مقدار فعلی", `<b>${m.value(s[key])}</b>`),
    "",
    `✏️ فقط یک عدد بفرستید، مثال: <code>${m.example}</code>`,
    "",
    m.hint,
  ].join("\n");
  return { text, keyboard: kb([["❌ انصراف", "sch:th"]]) };
}
export function thresholdSavedMessage(key: ThresholdKey, previous: number, current: number) {
  const m = TH_META[key];
  return [
    "<b>✅ ذخیره شد</b>",
    "",
    row("🔹", "مقدار قبلی", m.value(previous)),
    row("🔹", "مقدار جدید", `<b>${m.value(current)}</b>`),
    "",
    "💡 از بررسی بعدی اعمال می‌شود.",
  ].join("\n");
}
export function thresholdWarning(key: ThresholdKey) {
  const m = TH_META[key],
    r = THRESHOLD_RANGE[key];
  return [
    "<b>⚠️ مقدار نامعتبر</b>",
    "",
    `عدد باید بین <b>${num(r.min)} تا ${num(r.max)}</b> باشد.`,
    "",
    `✏️ دوباره بفرستید، مثال: <code>${m.example}</code>`,
    "",
    "💡 فقط عدد انگلیسی یا فارسی، بدون حروف و علامت.",
  ].join("\n");
}

export type ReportData = {
  last_tick_at: string | null;
  ok: number;
  failed: number;
  sent: number;
  events: { created_at: string; text: string }[];
};
/** Report: title / stats rows / «📌 آخرین رویدادها» / newest-first events (text + └ date-time), one blank line between blocks. */
export function reportView(r: ReportData, now: number) {
  const events = r.events.length
    ? r.events.flatMap((e, i) => [
        ...(i ? [""] : []),
        esc(e.text),
        `└ 🕒 ${jDateTime(new Date(e.created_at))}`,
      ])
    : ["🌿 همه‌چیز آرام است.", "هنوز هشدار یا رویدادی ثبت نشده است."];
  const text = [
    "<b>📜 گزارش زمان‌بند</b>",
    "",
    row(
      "🕒",
      "آخرین اجرا",
      r.last_tick_at ? relative(now - new Date(r.last_tick_at).getTime()) : "—",
    ),
    row("✅", "اجرای موفق ۲۴ ساعت اخیر", num(r.ok)),
    row("⚠️", "اجرای ناموفق", num(r.failed)),
    row("📨", "پیام‌های ارسال‌شده", num(r.sent)),
    "",
    "📌 آخرین رویدادها",
    "",
    ...events,
  ].join("\n");
  return { text, keyboard: kb([["🔄 بروزرسانی", "sch:rep"]], BACK("sch:main")) };
}

/** ⚙️ تنظیمات: the scheduler button is shown to the owner only. */
export async function settingsScreen(ctx: Context, isOwner: boolean): Promise<void> {
  const s = isOwner ? await loadSettings() : null;
  const text = adminPage(
    "<b>⚙️ تنظیمات</b>",
    "یک بخش را برای مدیریت انتخاب کنید.",
    ["مدیریت بخش‌های خودکار و تنظیمات ربات."],
    s ? [row("⏰", "زمان‌بند", statusLabel(s))] : [],
  );
  await edit(
    ctx,
    text,
    kb(
      s ? [["⏰ زمان‌بند", "sch:main"]] : [],
      [["🔐 امنیت", "admin:sec"]],
      [["💬 تنظیمات پشتیبانی", "admin:spc"]],
      isOwner ? [["👥 مدیران", "admin:am"]] : [],
      [
        ["↩️ بازگشت", "admin:home"],
        ["🏠 منوی اصلی", "admin:home"],
      ],
    ),
  );
}

/* ---------------- router ---------------- */

async function report(): Promise<ReportData> {
  const since = new Date(Date.now() - 86_400_000).toISOString();
  const [s, stats, events] = await Promise.all([
    loadSettings(),
    (adminDb() as any)
      .from("scheduler_stats")
      .select("ok_runs,failed_runs,messages_sent")
      .gte("hour_bucket", since),
    (adminDb() as any)
      .from("scheduler_events")
      .select("created_at,text")
      .gte("created_at", since)
      .order("created_at", { ascending: false })
      .limit(REPORT_EVENTS),
  ]);
  const rows = (unwrap(stats) as any[]) ?? [];
  const sum = (k: string) => rows.reduce((a, r) => a + Number(r[k] ?? 0), 0);
  return {
    last_tick_at: s.last_tick_at,
    ok: sum("ok_runs"),
    failed: sum("failed_runs"),
    sent: sum("messages_sent"),
    events: (unwrap(events) as any[]) ?? [],
  };
}

/** Caller has already passed the owner check (adminRequirement('sch:…') = 'admins'). */
export async function schedulerCallback(
  ctx: Context,
  data: string,
  adminUserId: number | null,
  audit: Audit,
): Promise<boolean> {
  if (!ctx.from) return false;
  const adminId = String(ctx.from.id);
  const [, a = "main", b, c] = data.split(":");
  const show = (v: { text: string; keyboard: ReturnType<typeof kb> }) =>
    edit(ctx, v.text, v.keyboard);
  if (a !== "thi" && adminUserId) await setChatState(adminUserId, null);
  switch (a) {
    case "main":
      await show(mainView(await loadSettings(), Date.now()));
      return true;
    case "stop":
      await show(stopConfirmView());
      return true;
    case "stopok":
    case "start": {
      const enabled = a === "start";
      await patchSettings({ enabled });
      await audit(adminId, enabled ? "scheduler_start" : "scheduler_stop", "scheduler", "main");
      await show(mainView(await loadSettings(), Date.now()));
      return true;
    }
    case "run": {
      await edit(ctx, "⏳ در حال اجرا...");
      let notice = "⚠️ اجرا با خطا مواجه شد.";
      try {
        const { botToken } = await import("./index");
        const r = await runTick(botToken(), { force: true });
        if (!r.skipped && !r.failed.length)
          notice = `✅ اجرا شد · پیام‌های ارسال‌شده: ${num(r.sent)}`;
      } catch {
        /* notice stays as error */
      }
      await audit(adminId, "scheduler_run", "scheduler", "main");
      await show(mainView(await loadSettings(), Date.now(), notice));
      return true;
    }
    case "al":
      await show(alertsView(await loadSettings()));
      return true;
    case "alt": {
      const k = ALERT_ORDER[Number(b)];
      if (!k || !/^\d$/.test(b ?? "")) return false;
      const s = await loadSettings();
      await patchSettings({ [k]: !s[k] } as Partial<SchedSettings>);
      await audit(adminId, "scheduler_alert_toggle", "scheduler", k, { enabled: !s[k] });
      await show(alertsView(await loadSettings()));
      return true;
    }
    case "iv":
      await show(intervalsView(await loadSettings()));
      return true;
    case "ivg":
      if (!GROUP_KEYS.includes(b as GroupKey)) return false;
      await show(intervalGroupView(await loadSettings(), b as GroupKey));
      return true;
    case "ivs": {
      const v = Number(c);
      if (
        !GROUP_KEYS.includes(b as GroupKey) ||
        !(INTERVAL_OPTIONS as readonly number[]).includes(v)
      )
        return false;
      await patchSettings({ [intervalColumn(b as GroupKey)]: v } as Partial<SchedSettings>);
      await audit(adminId, "scheduler_interval", "scheduler", b!, { seconds: v });
      await show(intervalsView(await loadSettings()));
      return true;
    }
    case "th":
      await show(thresholdsView(await loadSettings()));
      return true;
    case "thi": {
      const key = TH_KEYS[b ?? ""];
      const msg = ctx.callbackQuery?.message;
      if (!key || !adminUserId || !msg) return false;
      await setChatState(adminUserId, `admin:schth:${b}:${msg.message_id}`);
      await show(thresholdInputView(await loadSettings(), key));
      return true;
    }
    case "rep":
      await show(reportView(await report(), Date.now()));
      return true;
    default:
      return false;
  }
}

async function flash(ctx: Context, text: string): Promise<void> {
  const m = await ctx.reply(text, html).catch(() => null);
  if (!m || !ctx.chat) return;
  await new Promise((r) => setTimeout(r, 4000));
  await ctx.api.deleteMessage(ctx.chat.id, m.message_id).catch(() => undefined);
}

/** Typed threshold value (state admin:schth:<key>:<messageId>). */
export async function schedulerText(
  ctx: Context,
  adminUserId: number,
  state: string,
  text: string,
  audit: Audit,
): Promise<boolean> {
  const m = /^admin:schth:([uehpr]):(\d+)$/.exec(state);
  if (!m || !ctx.chat || !ctx.from) return false;
  const key = TH_KEYS[m[1]!]!,
    messageId = Number(m[2]);
  const value = validThreshold(key, text);
  if (ctx.message)
    await ctx.api.deleteMessage(ctx.chat.id, ctx.message.message_id).catch(() => undefined);
  if (value === null) {
    await flash(ctx, thresholdWarning(key));
    return true;
  }
  const previous = (await loadSettings())[key];
  await patchSettings({ [key]: value } as Partial<SchedSettings>);
  await setChatState(adminUserId, null);
  await audit(String(ctx.from.id), "scheduler_threshold", "scheduler", key, { value });
  const v = thresholdsView(await loadSettings());
  await edit(ctx, thresholdSavedMessage(key, previous, value), v.keyboard, {
    chatId: ctx.chat.id,
    messageId,
  });
  return true;
}
