import { describe, expect, it, vi } from "vitest";
import {
  DEFAULT_SETTINGS,
  classifySendError,
  daysLeft,
  dueGroups,
  expiryDecision,
  healthStep,
  outage,
  overduePick,
  relative,
  remainingGb,
  schedStatus,
  usageDecision,
  usedPercent,
  validThreshold,
  type SchedSettings,
  type SvcState,
} from "@/lib/bot/sched-pure";
import { createSender, deliverOnce, runTick, type TickDeps } from "@/lib/bot/sched-engine";
import {
  alertsView,
  intervalGroupView,
  intervalsView,
  mainView,
  reportView,
  stopConfirmView,
  thresholdInputView,
  thresholdSavedMessage,
  thresholdWarning,
  thresholdsView,
} from "@/lib/bot/sched-admin";
import { INTERVAL_OPTIONS } from "@/lib/bot/sched-config";

const GB = 1024 ** 3,
  DAY = 86_400_000,
  NOW = Date.parse("2026-11-09T12:00:00Z");
const S = (p: Partial<SchedSettings> = {}): SchedSettings => ({ ...DEFAULT_SETTINGS, ...p });
const svc = (p: Partial<SvcState> = {}): SvcState => ({
  warned_85: false,
  warned_100: false,
  warned_exp5: false,
  warned_expired: false,
  totalBytes: 100 * GB,
  expiresAt: new Date(NOW + 12 * DAY),
  isTrial: false,
  ...p,
});

describe("task groups and status", () => {
  it("a group is due only after its own interval", () => {
    const s = S({
      interval_fast_s: 60,
      interval_expiry_s: 300,
      last_run_fast: new Date(NOW - 60_000).toISOString(),
      last_run_expiry: new Date(NOW - 60_000).toISOString(),
      last_run_payments: new Date(NOW - 10_000).toISOString(),
    });
    expect(dueGroups(s, NOW)).toEqual(["fast"]);
  });
  it("manual run ignores intervals", () => {
    const s = S({
      last_run_fast: new Date(NOW).toISOString(),
      last_run_expiry: new Date(NOW).toISOString(),
      last_run_payments: new Date(NOW).toISOString(),
    });
    expect(dueGroups(s, NOW, true)).toEqual(["fast", "expiry", "payments"]);
  });
  it("the shortest interval offered is one minute (one-minute tick)", () => {
    expect(Math.min(...INTERVAL_OPTIONS)).toBe(60);
  });
  it("status: stopped when switched off, no response when the tick stopped calling", () => {
    expect(schedStatus({ enabled: false, last_tick_at: new Date(NOW).toISOString() }, NOW)).toBe(
      "stopped",
    );
    expect(
      schedStatus({ enabled: true, last_tick_at: new Date(NOW - 30_000).toISOString() }, NOW),
    ).toBe("active");
    expect(
      schedStatus({ enabled: true, last_tick_at: new Date(NOW - 10 * 60_000).toISOString() }, NOW),
    ).toBe("dead");
  });
});

describe("interval screens", () => {
  const S60 = S({ interval_fast_s: 60, interval_expiry_s: 60, interval_payments_s: 60 });
  it("the list screen shows all three groups and the shared tip", () => {
    expect(intervalsView(S60).text).toBe(
      [
        "<b>⏱ فاصله‌ی بررسی</b>",
        "",
        "هر بخش هر چند وقت یک‌بار بررسی شود؟",
        "",
        "📊 حجم و سلامت سرورها: ۱ دقیقه",
        "⏳ انقضا و مهلت: ۱ دقیقه",
        "💳 پرداخت‌های معوق: ۱ دقیقه",
        "",
        "💡 فاصله‌ی کوتاه‌تر یعنی هشدار سریع‌تر، ولی فشار بیشتری به سرورها می‌آورد.",
      ].join("\n"),
    );
  });
  it("the volume/health screen asks its own question and shows the pressure tip", () => {
    expect(intervalGroupView(S60, "fast").text).toBe(
      [
        "<b>⏱ فاصله‌ی حجم و سلامت</b>",
        "",
        "هر چند وقت یک‌بار حجم سرویس‌ها و سلامت سرورها بررسی شود؟",
        "",
        "🔹 مقدار فعلی: ۱ دقیقه",
        "",
        "💡 فاصله‌ی کوتاه‌تر یعنی هشدار سریع‌تر، ولی فشار بیشتری به سرورها می‌آورد.",
      ].join("\n"),
    );
  });
  it("the expiry screen says a longer range is usually enough", () => {
    expect(intervalGroupView(S60, "expiry").text).toBe(
      [
        "<b>⏱ فاصله‌ی انقضا و مهلت</b>",
        "",
        "هر چند وقت یک‌بار انقضای سرویس‌ها و پایان مهلت‌ها بررسی شود؟",
        "",
        "🔹 مقدار فعلی: ۱ دقیقه",
        "",
        "💡 برای انقضا معمولاً بازه‌ی طولانی‌تر هم کافی است.",
      ].join("\n"),
    );
  });
  it("the overdue-payments screen says the change applies from the next check", () => {
    expect(intervalGroupView(S60, "payments").text).toBe(
      [
        "<b>⏱ فاصله‌ی پرداخت‌های معوق</b>",
        "",
        "هر چند وقت یک‌بار پرداخت‌های معوق بررسی شود؟",
        "",
        "🔹 مقدار فعلی: ۱ دقیقه",
        "",
        "💡 تغییر از بررسی بعدی اعمال می‌شود.",
      ].join("\n"),
    );
  });
  it("the group screen shows the value that was just picked", () => {
    expect(intervalGroupView(S({ interval_expiry_s: 900 }), "expiry").text).toContain(
      "🔹 مقدار فعلی: ۱۵ دقیقه",
    );
  });
});

describe("scheduler admin layout", () => {
  const S60 = S({ interval_fast_s: 60, interval_expiry_s: 60, interval_payments_s: 60 });
  const labels = (v: { keyboard: { inline_keyboard: { text: string }[][] } }) =>
    v.keyboard.inline_keyboard.map((r) => r.map((b) => b.text));
  it("no scheduler admin screen has more than one blank line in a row", () => {
    const now = Date.now();
    const screens = [
      mainView(S60, now),
      mainView(S60, now, "✅ اجرا شد"),
      stopConfirmView(),
      alertsView(S60),
      intervalsView(S60),
      intervalGroupView(S60, "fast"),
      intervalGroupView(S60, "expiry"),
      intervalGroupView(S60, "payments"),
      thresholdsView(S60),
      thresholdsView(S60, "✅ ذخیره شد."),
      thresholdInputView(S60, "usage_percent"),
      reportView(
        {
          last_tick_at: null,
          ok: 1,
          failed: 0,
          sent: 2,
          events: [{ created_at: new Date(now).toISOString(), text: "x" }],
        },
        now,
      ),
    ];
    for (const v of screens) expect(v.text).not.toContain("\n\n\n");
  });
  it("the interval choice screen is a 2×2 grid with a full-width back and ✅ only on the current value", () => {
    expect(labels(intervalGroupView(S({ interval_fast_s: 300 }), "fast"))).toEqual([
      ["۱ دقیقه", "✅ ۵ دقیقه"],
      ["۱۵ دقیقه", "۳۰ دقیقه"],
      ["↩️ بازگشت"],
    ]);
  });
  it("the alerts screen has three rows of two plus a full-width back", () => {
    const rows = labels(alertsView(S60));
    expect(rows.map((r) => r.length)).toEqual([2, 2, 2, 1]);
    expect(rows[3]).toEqual(["↩️ بازگشت"]);
  });
  it("the interval list keeps one button per row", () => {
    expect(labels(intervalsView(S60))).toEqual([
      ["📊 حجم و سلامت", "⏳ انقضا و مهلت"],
      ["💳 پرداخت‌های معوق"],
      ["↩️ بازگشت"],
    ]);
  });
});

describe("thresholds screen", () => {
  it("shows the question, five plain values and the tip with single blank lines", () => {
    expect(thresholdsView(S()).text).toBe(
      [
        "<b>⚙️ آستانه‌ها</b>",
        "",
        "هر آستانه تعیین می‌کند هشدار چه زمانی ارسال شود.",
        "",
        "📈 هشدار حجم: ۸۵ درصد",
        "📅 یادآوری انقضا: ۵ روز مانده",
        "🔴 قطع سرور: ۳ بررسی ناموفق",
        "💳 پرداخت معوق: ۳۰ دقیقه",
        "🔁 تکرار هشدار پرداخت: هر ۶ ساعت",
        "",
        "💡 برای تغییر هر مورد، دکمه‌اش را بزنید.",
      ].join("\n"),
    );
  });
  it("keeps the notice above the title with one blank line", () => {
    expect(thresholdsView(S(), "✅ ذخیره شد.").text).toBe(
      "✅ ذخیره شد.\n\n" + thresholdsView(S()).text,
    );
  });
  it("shows a changed threshold in its own row without extra formatting", () => {
    expect(thresholdsView(S({ payment_repeat_hours: 12 })).text).toContain(
      "🔁 تکرار هشدار پرداخت: هر ۱۲ ساعت",
    );
  });
});

describe("threshold input and result messages", () => {
  const cases = [
    {
      key: "usage_percent",
      expected: [
        "<b>📈 آستانه‌ی هشدار حجم</b>",
        "",
        "وقتی مصرف هر سرویس به این درصد برسد، به مشتری هشدار داده می‌شود.",
        "",
        "🔹 مقدار فعلی: <b>۸۵ درصد</b>",
        "",
        "✏️ فقط یک عدد بفرستید، مثال: <code>85</code>",
        "",
        "💡 بازه‌ی مجاز ۵۰ تا ۹۹ است. عدد کمتر یعنی هشدار زودتر.",
      ],
    },
    {
      key: "expiry_days",
      expected: [
        "<b>📅 یادآوری انقضا</b>",
        "",
        "چند روز مانده به پایان سرویس، یادآوری برای مشتری ارسال شود؟",
        "",
        "🔹 مقدار فعلی: <b>۵ روز مانده</b>",
        "",
        "✏️ فقط یک عدد بفرستید، مثال: <code>5</code>",
        "",
        "💡 بازه‌ی مجاز ۱ تا ۳۰ روز است. فرصت تمدید را در نظر بگیرید.",
      ],
    },
    {
      key: "health_fail_count",
      expected: [
        "<b>🔴 آستانه‌ی قطع سرور</b>",
        "",
        "بعد از چند بررسی ناموفق پشت‌سرهم، سرور «قطع‌شده» اعلام شود؟",
        "",
        "🔹 مقدار فعلی: <b>۳ بررسی ناموفق</b>",
        "",
        "✏️ فقط یک عدد بفرستید، مثال: <code>3</code>",
        "",
        "💡 بازه‌ی مجاز ۱ تا ۱۰ است. عدد بسیار کم ممکن است هشدار اشتباه بدهد.",
      ],
    },
    {
      key: "payment_overdue_min",
      expected: [
        "<b>💳 آستانه‌ی پرداخت معوق</b>",
        "",
        "بعد از چند دقیقه بدون پرداخت، سفارش «معوق» حساب شود؟",
        "",
        "🔹 مقدار فعلی: <b>۳۰ دقیقه</b>",
        "",
        "✏️ فقط یک عدد بفرستید، مثال: <code>30</code>",
        "",
        "💡 بازه‌ی مجاز ۵ تا ۱۴۴۰ دقیقه است (۱۴۴۰ دقیقه = ۲۴ ساعت).",
      ],
    },
    {
      key: "payment_repeat_hours",
      expected: [
        "<b>🔁 تکرار هشدار پرداخت</b>",
        "",
        "تا زمانی که پرداخت انجام نشده، هشدار هر چند ساعت یک‌بار تکرار شود؟",
        "",
        "🔹 مقدار فعلی: <b>هر ۶ ساعت</b>",
        "",
        "✏️ فقط یک عدد بفرستید، مثال: <code>6</code>",
        "",
        "💡 بازه‌ی مجاز ۱ تا ۴۸ ساعت است. عدد کم یعنی پیام‌های بیشتر.",
      ],
    },
  ] as const;

  it.each(cases)("$key has the requested text and regular spacing", ({ key, expected }) => {
    expect(thresholdInputView(S(), key).text).toBe(expected.join("\n"));
  });

  it("shows previous and new values after saving", () => {
    expect(thresholdSavedMessage("expiry_days", 5, 7)).toBe(
      [
        "<b>✅ ذخیره شد</b>",
        "",
        "🔹 مقدار قبلی: ۵ روز مانده",
        "🔹 مقدار جدید: <b>۷ روز مانده</b>",
        "",
        "💡 از بررسی بعدی اعمال می‌شود.",
      ].join("\n"),
    );
  });

  it("shows the range, example and digit-only hint for invalid input", () => {
    expect(thresholdWarning("usage_percent")).toBe(
      [
        "<b>⚠️ مقدار نامعتبر</b>",
        "",
        "عدد باید بین <b>۵۰ تا ۹۹</b> باشد.",
        "",
        "✏️ دوباره بفرستید، مثال: <code>85</code>",
        "",
        "💡 فقط عدد انگلیسی یا فارسی، بدون حروف و علامت.",
      ].join("\n"),
    );
    expect(thresholdWarning("payment_repeat_hours")).toContain("عدد باید بین <b>۱ تا ۴۸</b> باشد.");
  });
});

describe("alerts and report screens", () => {
  const labels = (v: { keyboard: { inline_keyboard: { text: string }[][] } }) =>
    v.keyboard.inline_keyboard.map((r) => r.map((b) => b.text));
  const ALL_ON = S({
    alert_usage85: true,
    alert_usage100: true,
    alert_exp5: true,
    alert_expired: true,
    alert_health: true,
    alert_payments: false,
    usage_percent: 85,
    expiry_days: 5,
  });
  it("the alerts screen lists every alert with 🟢 روشن / ⚪ خاموش back-to-back", () => {
    expect(alertsView(ALL_ON).text).toBe(
      [
        "<b>🔔 هشدارها</b>",
        "",
        "برای روشن یا خاموش کردن هر مورد بزنید.",
        "",
        "📈 حجم ۸۵ درصد: 🟢 روشن",
        "📦 حجم اتمام: 🟢 روشن",
        "⏳ ۵ روز تا انقضا: 🟢 روشن",
        "⛔ مهلت اتمام شد: 🟢 روشن",
        "🖥 سلامت سرورها: 🟢 روشن",
        "💳 پرداخت‌های معوق: ⚪ خاموش",
        "",
        "💡 هشدارهای خاموش برای کسی ارسال نمی‌شوند.",
      ].join("\n"),
    );
  });
  it("alert buttons show 🟢 for on and ⚪ for off", () => {
    expect(labels(alertsView(ALL_ON))).toEqual([
      ["🟢 حجم ۸۵٪", "🟢 حجم اتمام"],
      ["🟢 ۵ روز تا انقضا", "🟢 مهلت اتمام شد"],
      ["🟢 سلامت سرورها", "⚪ پرداخت‌های معوق"],
      ["↩️ بازگشت"],
    ]);
  });
  const now = Date.parse("2026-11-11T15:00:00Z");
  const base = { last_tick_at: new Date(now - 1000).toISOString(), ok: 1427, failed: 0 };
  it("the report lists each event with its date-time under it, one blank line between events", () => {
    const at = "2026-11-06T13:59:00Z"; // ۱۴۰۵/۰۸/۱۵ - ۱۷:۲۹ Tehran
    const text = reportView(
      {
        ...base,
        sent: 5,
        events: [
          { created_at: at, text: "🧪 پایان تست AX-456566" },
          { created_at: at, text: "🔴 قطع سرور 🇸🇪 سوئد" },
        ],
      },
      now,
    ).text;
    expect(text).toContain(
      [
        "🕒 آخرین اجرا: ۱ ثانیه پیش",
        "✅ اجرای موفق ۲۴ ساعت اخیر: ۱٬۴۲۷",
        "⚠️ اجرای ناموفق: ۰",
        "📨 پیام‌های ارسال‌شده: ۵",
        "",
        "📌 آخرین رویدادها",
        "",
        "🧪 پایان تست AX-456566",
        "└ 🕒 ۱۴۰۵/۰۸/۱۵ - ۱۷:۲۹",
        "",
        "🔴 قطع سرور 🇸🇪 سوئد",
        "└ 🕒 ۱۴۰۵/۰۸/۱۵ - ۱۷:۲۹",
      ].join("\n"),
    );
    expect(text.endsWith("└ 🕒 ۱۴۰۵/۰۸/۱۵ - ۱۷:۲۹")).toBe(true);
  });
  it("the report without events says everything is calm", () => {
    expect(
      reportView({ ...base, sent: 0, events: [] }, now).text.endsWith(
        [
          "📌 آخرین رویدادها",
          "",
          "🌿 همه‌چیز آرام است.",
          "هنوز هشدار یا رویدادی ثبت نشده است.",
        ].join("\n"),
      ),
    ).toBe(true);
  });
  it("the report keeps refresh and back on their own rows", () => {
    expect(labels(reportView({ ...base, sent: 0, events: [] }, now))).toEqual([
      ["🔄 بروزرسانی"],
      ["↩️ بازگشت"],
    ]);
  });
});

describe("volume alerts", () => {
  it("alert 1 fires at the configured percent, once", () => {
    expect(usageDecision(svc(), 84 * GB, S())).toBeNull();
    expect(usageDecision(svc(), 85 * GB, S())?.kind).toBe("usage85");
    expect(usageDecision(svc({ warned_85: true }), 90 * GB, S())).toBeNull();
  });
  it("the threshold comes from settings", () => {
    expect(usageDecision(svc(), 80 * GB, S({ usage_percent: 80 }))?.kind).toBe("usage85");
  });
  it("alert 2 at 100% also marks alert 1", () => {
    const d = usageDecision(svc(), 100 * GB, S());
    expect(d?.kind).toBe("usage100");
    expect(d?.set).toEqual({ warned_100: true, warned_85: true });
    expect(usageDecision(svc({ warned_100: true }), 120 * GB, S())).toBeNull();
  });
  it("a switched-off alert is not sent", () => {
    expect(usageDecision(svc(), 90 * GB, S({ alert_usage85: false }))).toBeNull();
    expect(usageDecision(svc(), 100 * GB, S({ alert_usage100: false }))).toBeNull();
  });
  it("free trials only get the single trial-end message", () => {
    expect(usageDecision(svc({ isTrial: true }), 90 * GB, S())).toBeNull();
    expect(usageDecision(svc({ isTrial: true }), 100 * GB, S())?.kind).toBe("trial_end");
  });
});

describe("time alerts", () => {
  it("alert 3 fires within the configured days, once", () => {
    expect(expiryDecision(svc({ expiresAt: new Date(NOW + 6 * DAY) }), S(), NOW)).toBeNull();
    expect(expiryDecision(svc({ expiresAt: new Date(NOW + 5 * DAY) }), S(), NOW)?.kind).toBe(
      "exp5",
    );
    expect(
      expiryDecision(svc({ expiresAt: new Date(NOW + 6 * DAY) }), S({ expiry_days: 7 }), NOW)?.kind,
    ).toBe("exp5");
    expect(
      expiryDecision(svc({ expiresAt: new Date(NOW + DAY), warned_exp5: true }), S(), NOW),
    ).toBeNull();
  });
  it("alert 4 fires when the expiry time is reached, once", () => {
    expect(expiryDecision(svc({ expiresAt: new Date(NOW - 1000) }), S(), NOW)?.kind).toBe(
      "expired",
    );
    expect(
      expiryDecision(svc({ expiresAt: new Date(NOW - 1000), warned_expired: true }), S(), NOW),
    ).toBeNull();
  });
});

describe("server health", () => {
  const t = new Date(NOW);
  it("the down message is sent once, when the failure count reaches the threshold", () => {
    let row = { fail_count: 0, down_notified: false, down_since: null as string | null };
    const sends: (string | null)[] = [];
    for (let i = 0; i < 5; i++) {
      const st = healthStep(row, false, 3, t, true);
      sends.push(st.send);
      row = st.patch;
    }
    expect(sends).toEqual([null, null, "down", null, null]);
  });
  it("recovery is sent only after a down message", () => {
    expect(
      healthStep(
        { fail_count: 2, down_notified: false, down_since: t.toISOString() },
        true,
        3,
        t,
        true,
      ).send,
    ).toBeNull();
    expect(
      healthStep(
        { fail_count: 4, down_notified: true, down_since: t.toISOString() },
        true,
        3,
        t,
        true,
      ).send,
    ).toBe("up");
  });
  it("outage duration", () => {
    expect(outage(12 * 60_000)).toBe("۱۲ دقیقه");
    expect(outage(65 * 60_000)).toBe("۱ ساعت و ۵ دقیقه");
  });
});

describe("overdue payments", () => {
  const pay = (ageMin: number, notifiedHoursAgo: number | null) => ({
    id: `p${ageMin}`,
    updated_at: new Date(NOW - ageMin * 60_000).toISOString(),
    overdue_notified_at:
      notifiedHoursAgo === null ? null : new Date(NOW - notifiedHoursAgo * 3_600_000).toISOString(),
  });
  it("only payments older than the threshold, grouped", () => {
    expect(overduePick([pay(10, null), pay(31, null), pay(47, null)], S(), NOW)).toEqual({
      ids: ["p31", "p47"],
      oldest: NOW - 47 * 60_000,
    });
  });
  it("repeats only after the configured hours", () => {
    expect(overduePick([pay(60, 5)], S(), NOW)).toBeNull();
    expect(overduePick([pay(60, 6)], S(), NOW)?.ids).toEqual(["p60"]);
  });
});

describe("threshold input ranges", () => {
  it("accepts the documented ranges (Persian digits too) and rejects others", () => {
    expect(validThreshold("usage_percent", "۸۰")).toBe(80);
    expect(validThreshold("usage_percent", "49")).toBeNull();
    expect(validThreshold("usage_percent", "100")).toBeNull();
    expect(validThreshold("expiry_days", "30")).toBe(30);
    expect(validThreshold("health_fail_count", "11")).toBeNull();
    expect(validThreshold("payment_overdue_min", "1440")).toBe(1440);
    expect(validThreshold("payment_repeat_hours", "0")).toBeNull();
    expect(validThreshold("payment_repeat_hours", "48")).toBe(48);
    expect(validThreshold("payment_repeat_hours", "49")).toBeNull();
  });
});

describe("message values", () => {
  it("remaining volume has one decimal, usage percent rounds down", () => {
    expect(remainingGb(100 * GB, 87 * GB)).toBe("۱۳٫۰ گیگابایت");
    expect(usedPercent(100 * GB, 87.9 * GB)).toBe("۸۷٪");
  });
  it("days left and relative times", () => {
    expect(daysLeft(new Date(NOW + 12 * DAY + 5000), NOW)).toBe("۱۲ روز");
    expect(daysLeft(new Date(NOW + 3_600_000), NOW)).toBe("کمتر از ۱ روز");
    expect(relative(8000)).toBe("۸ ثانیه پیش");
    expect(relative(47 * 60_000)).toBe("۴۷ دقیقه پیش");
  });
});

describe("sending", () => {
  it("blocked users keep the flag, temporary errors release it", () => {
    expect(classifySendError({ error_code: 403 }).outcome).toBe("blocked");
    expect(
      classifySendError({ error_code: 400, description: "Bad Request: chat not found" }).outcome,
    ).toBe("blocked");
    expect(classifySendError({ error_code: 429, parameters: { retry_after: 3 } })).toEqual({
      outcome: "temp",
      retryMs: 3000,
    });
    expect(classifySendError({ error_code: 502 }).outcome).toBe("temp");
  });
  it("flag first: an already-flagged item is never sent", async () => {
    const send = vi.fn(async () => "sent" as const);
    expect(
      await deliverOnce(
        async () => false,
        send,
        async () => undefined,
      ),
    ).toBe("skipped");
    expect(send).not.toHaveBeenCalled();
  });
  it("temporary failure releases the flag, blocked does not", async () => {
    const release = vi.fn(async () => undefined);
    await deliverOnce(
      async () => true,
      async () => "temp",
      release,
    );
    expect(release).toHaveBeenCalledTimes(1);
    await deliverOnce(
      async () => true,
      async () => "blocked",
      release,
    );
    expect(release).toHaveBeenCalledTimes(1);
  });
  it("honours retry_after before the next message", async () => {
    let now = 0;
    const waits: number[] = [];
    const api = {
      sendMessage: vi
        .fn()
        .mockRejectedValueOnce({ error_code: 429, parameters: { retry_after: 2 } })
        .mockResolvedValue({}),
    };
    const sender = createSender(api as never, 10_000, {
      now: () => now,
      wait: async (ms) => {
        waits.push(ms);
        now += ms;
      },
    });
    expect(await sender.send("1", "a")).toBe("temp");
    expect(await sender.send("2", "b")).toBe("sent");
    expect(waits[0]).toBe(2000);
  });
});

describe("tick", () => {
  const deps = (p: Partial<TickDeps> = {}) => {
    const calls: string[] = [],
      saved: Record<string, unknown>[] = [];
    const d: Partial<TickDeps> = {
      acquire: async () => true,
      release: async () => undefined,
      now: () => NOW,
      api: () => ({}) as never,
      load: async () => S(),
      save: async (patch) => {
        saved.push(patch as never);
      },
      record: async () => undefined,
      groups: {
        fast: async () => {
          calls.push("fast");
        },
        expiry: async () => {
          calls.push("expiry");
        },
        payments: async () => {
          calls.push("payments");
        },
      },
      maintenance: {
        pex: async () => {
          calls.push("pex");
        },
        sex: async () => {
          calls.push("sex");
        },
        cln: async () => {
          calls.push("cln");
        },
      },
      ...p,
    };
    return { d, calls, saved };
  };
  it("an overlapping tick (lock held) does nothing", async () => {
    const { d, calls } = deps({ acquire: async () => false });
    expect((await runTick("t", { deps: d })).skipped).toBe("locked");
    expect(calls).toEqual([]);
  });
  it("when stopped, only the heartbeat is written", async () => {
    const { d, calls, saved } = deps({ load: async () => S({ enabled: false }) });
    expect((await runTick("t", { deps: d })).skipped).toBe("disabled");
    expect(calls).toEqual([]);
    expect(saved).toEqual([{ last_tick_at: new Date(NOW).toISOString() }]);
  });
  it("manual run works even when stopped", async () => {
    const { d, calls } = deps({ load: async () => S({ enabled: false }) });
    await runTick("t", { force: true, deps: d });
    expect(calls).toEqual(expect.arrayContaining(["fast", "expiry", "payments"]));
  });
  it("a failing group does not stop the others and is retried next tick", async () => {
    const { d, calls, saved } = deps();
    d.groups = {
      ...d.groups!,
      fast: async () => {
        throw new Error("panel");
      },
    };
    const r = await runTick("t", { deps: d });
    expect(r.failed).toEqual(["fast"]);
    expect(calls).toEqual(expect.arrayContaining(["expiry", "payments"]));
    const last = saved.at(-1)!;
    expect(last["last_run_fast"]).toBeUndefined();
    expect(last["last_run_expiry"]).toBe(new Date(NOW).toISOString());
  });
});
