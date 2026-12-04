import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Context } from "grammy";
import type { User } from "@/lib/bot/db.server";
import {
  cpWhen,
  handleCardPayCallback,
  userApprovedText,
  userApprovedKb,
  type CardPayment,
} from "@/lib/bot/card-payments";

const settings = vi.hoisted(() => ({
  card_enabled: true,
  min_amount_toman: 50000,
  max_amount_toman: 2000000,
  pay_window_minutes: 30,
}));
vi.mock("@/lib/bot/db.server", () => ({
  unwrap: (r: { data: unknown }) => r.data,
  adminDb: () => ({
    from: (table: string) => {
      const q: any = {
        select: () => q,
        eq: () => q,
        maybeSingle: async () => ({ data: settings }),
        then: (resolve: (r: unknown) => void) =>
          resolve({ count: table === "apexnet_payment_cards" ? 1 : 0 }),
      };
      return q;
    },
  }),
}));
vi.mock("@/lib/bot/repository", () => ({ setChatState: vi.fn() }));

const payment = {
  amount: 100000,
  publicId: "AX-123",
  reviewedAt: new Date("2026-10-13T08:46:00Z"),
} as CardPayment;

async function amountView(balance: number | null = 75000) {
  const reply = vi.fn<(text: string, options: any) => Promise<void>>(async () => {});
  await handleCardPayCallback({ reply } as unknown as Context, "cpay:card", {
    balanceToman: balance,
  } as User);
  const call = reply.mock.calls[0];
  if (!call) throw new Error("Amount screen did not send a message");
  return call;
}

describe("requested card-payment messages", () => {
  beforeEach(() => {
    settings.min_amount_toman = 50000;
    settings.max_amount_toman = 2000000;
  });

  it("renders the amount screen with real values and exact two-column callbacks", async () => {
    const [text, options] = await amountView();
    expect(text).toBe(
      [
        "💰 <b>مبلغ شارژ کیف پول</b>",
        "مبلغ موردنظر را از دکمه‌های زیر انتخاب کنید\nیا عدد دلخواه خود را بفرستید.",
        "📉 حداقل مبلغ : ۵۰٬۰۰۰ تومان\n📈 حداکثر مبلغ : ۲٬۰۰۰٬۰۰۰ تومان\n👛 موجودی فعلی : ۷۵٬۰۰۰ تومان",
        "💡 مبلغ را به تومان و با اعداد فارسی یا انگلیسی بنویسید.",
      ].join("\n\n"),
    );
    expect(options.parse_mode).toBe("HTML");
    expect(
      options.reply_markup.inline_keyboard.map((row: any[]) =>
        row.map((b) => [b.text, b.callback_data]),
      ),
    ).toEqual([
      [
        ["۵۰٬۰۰۰", "cpay:amt:50000"],
        ["۱۰۰٬۰۰۰", "cpay:amt:100000"],
      ],
      [
        ["۲۰۰٬۰۰۰", "cpay:amt:200000"],
        ["۵۰۰٬۰۰۰", "cpay:amt:500000"],
      ],
      [["✏️ مبلغ دلخواه", "cpay:custom"]],
      [
        ["↩️ بازگشت", "wallet:add"],
        ["🏠 منوی اصلی", "menu:home"],
      ],
    ]);
  });

  it("uses a changed configured minimum without duplicates or out-of-range presets", async () => {
    settings.min_amount_toman = 200000;
    settings.max_amount_toman = 500000;
    const [, options] = await amountView();
    const rows = options.reply_markup.inline_keyboard;
    expect(rows[0].map((b: any) => b.callback_data)).toEqual([
      "cpay:amt:200000",
      "cpay:amt:500000",
    ]);
    expect(rows.every((row: any[]) => row.length <= 2)).toBe(true);
    expect(rows[1].map((b: any) => b.callback_data)).toEqual(["cpay:custom"]);
  });

  it("keeps the custom-amount button on its own full-width row after an odd preset count", async () => {
    settings.min_amount_toman = 100000;
    settings.max_amount_toman = 500000;
    const [, options] = await amountView();
    expect(
      options.reply_markup.inline_keyboard.map((row: any[]) =>
        row.map((b: any) => b.callback_data),
      ),
    ).toEqual([
      ["cpay:amt:100000", "cpay:amt:200000"],
      ["cpay:amt:500000"],
      ["cpay:custom"],
      ["wallet:add", "menu:home"],
    ]);
  });

  it("renders approval with stored Jalali Tehran time and plain tracking text", () => {
    expect(userApprovedText(payment, 175000)).toBe(
      [
        "<b>✅ \u200Fپرداخت شما تأیید شد</b>",
        "\u200F💰 مبلغ : ۱۰۰٬۰۰۰ تومان\n\u200F💳 موجودی فعلی : ۱۷۵٬۰۰۰ تومان\n\u200F🆔 شناسه : AX-123",
        "\u200F💡 حالا می‌توانید سرویس بخرید یا تمدید کنید.",
      ].join("\n\n"),
    );
    expect(userApprovedKb().inline_keyboard.map((row) => row.map((b) => b.text))).toEqual([
      ["🛍️ خرید سرویس", "📦 سرویس‌های من"],
    ]);
  });

  it("escapes tracking text and displays missing values without fabricating zero", async () => {
    const text = userApprovedText(
      { ...payment, amount: NaN, publicId: "<tag>&", reviewedAt: null },
      undefined,
    );
    expect(text).toContain("🆔 شناسه : &lt;tag&gt;&amp;");
    expect(text).not.toContain("<code>");
    expect(text).toContain("💰 مبلغ : —");
    expect(text).toContain("💳 موجودی فعلی : —");
    expect(
      userApprovedText({ ...payment, publicId: "", reviewedAt: new Date(NaN) }, null),
    ).toContain("🆔 شناسه : —");
    const [amountText] = await amountView(null);
    expect(amountText).toContain("👛 موجودی فعلی : —");
    expect(userApprovedText(payment, 0)).toContain("💳 موجودی فعلی : ۰ تومان");
  });

  it("formats separate Jalali date and Tehran time with an RTL prefix, including midnight", () => {
    expect(cpWhen("2026-10-13T20:35:00Z")).toBe("\u200F۱۴۰۵/۰۷/۲۲ - ۰۰:۰۵");
    expect(cpWhen("invalid")).toBe("—");
    expect(cpWhen(null)).toBe("—");
  });
});
