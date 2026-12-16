import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Context } from "grammy";
import type { User } from "@/lib/bot/db.server";
import {
  adminAlertCaption,
  ERR_RECEIPT_ONLY_PHOTO,
  amountError,
  cardKeyboard,
  cardText,
  cpWhen,
  customAmountText,
  expiredView,
  handleCardPayCallback,
  methodKeyboard,
  methodText,
  minutesLeft,
  parseAmount,
  receiptText,
  receivedKeyboard,
  receivedText,
  userApprovedText,
  userApprovedKb,
  adminApprovedCaption,
  adminRejectedCaption,
  rejectCustomKb,
  rejectCustomText,
  rejectReasonKb,
  rejectReasonText,
  userRejectedKb,
  userRejectedText,
  type Card,
  type CardPayment,
} from "@/lib/bot/card-payments";
import { layoutInlineKeyboard } from "@/lib/bot/keyboard-layout";
import { setChatState } from "@/lib/bot/repository";

const settings = vi.hoisted(() => ({
  card_enabled: true,
  min_amount_toman: 50000,
  max_amount_toman: 10000000,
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
  await handleCardPayCallback({ reply } as unknown as Context, "wallet:add", {
    balanceToman: balance,
  } as User);
  const call = reply.mock.calls[0];
  if (!call) throw new Error("Amount screen did not send a message");
  return call;
}

describe("requested card-payment messages", () => {
  beforeEach(() => {
    settings.min_amount_toman = 50000;
    settings.max_amount_toman = 10000000;
  });

  const R = "\u200F";
  const rows = (k: { inline_keyboard: any[][] }) =>
    layoutInlineKeyboard(k.inline_keyboard).map((row) =>
      row.map((b) => [
        b.text,
        "callback_data" in b ? b.callback_data : "copy_text" in b ? b.copy_text.text : undefined,
      ]),
    );
  const pay = {
    id: "11111111-1111-4111-8111-111111111111",
    amount: 200000,
    publicId: "AX-123456",
  } as CardPayment;
  const card = {
    bank: "ملی",
    ownerName: "احمدی",
    cardNumber: "6037991234567890",
  } as Card;

  it("step 1 shows balance and the four preset amounts", async () => {
    const [text, options] = await amountView();
    expect(text).toBe(
      [
        `<b>💰 ${R}شارژ کیف پول</b>`,
        `${R}مبلغ موردنظر خود را انتخاب کنید :`,
        `${R}👛 موجودی فعلی : ۷۵٬۰۰۰ تومان`,
        `${R}💡 برای وارد کردن مبلغ دیگر، روی «مبلغ دلخواه» بزنید.`,
      ].join("\n\n"),
    );
    expect(rows(options.reply_markup)).toEqual([
      [
        ["۵۰٬۰۰۰ تومان", "cpay:amt:50000"],
        ["۱۰۰٬۰۰۰ تومان", "cpay:amt:100000"],
      ],
      [
        ["۲۰۰٬۰۰۰ تومان", "cpay:amt:200000"],
        ["۵۰۰٬۰۰۰ تومان", "cpay:amt:500000"],
      ],
      [["✍️ مبلغ دلخواه", "cpay:custom"]],
      [["🔙 بازگشت", "cpay:back"]],
    ]);
  });

  it("step 1 clears previous input and back leaves to the wallet", async () => {
    await amountView();
    expect(setChatState).toHaveBeenLastCalledWith(undefined, null);
    const reply = vi.fn();
    const result = await handleCardPayCallback({ reply } as unknown as Context, "cpay:back", {
      chatState: "cpay:amount",
    } as User);
    expect(result).toBe("wallet");
    expect(setChatState).toHaveBeenLastCalledWith(undefined, null);
    expect(reply).not.toHaveBeenCalled();
  });

  it("step 1B asks only for the custom amount", () => {
    expect(customAmountText()).toBe(
      [`<b>✍️ ${R}مبلغ دلخواه</b>`, `${R}مبلغ موردنظر را به تومان بفرستید :`].join("\n\n"),
    );
  });

  it("reads Persian, Arabic and separated amounts", () => {
    expect(parseAmount("۲۰۰٬۰۰۰")).toBe(200000);
    expect(parseAmount("٢٠٠,٠٠٠")).toBe(200000);
    expect(parseAmount(" 200 000 ")).toBe(200000);
    expect(parseAmount("دویست")).toBeNull();
  });

  it("rejects amounts that are not numbers, below 50,000 or above 10,000,000", () => {
    const limits = { minAmount: 50000, maxAmount: 10000000 };
    expect(amountError(null, limits)).toBe(`${R}❌ مبلغ نامعتبر است. فقط عدد ارسال کنید.`);
    expect(amountError(49999, limits)).toBe(`${R}❌ حداقل شارژ ۵۰٬۰۰۰ تومان است.`);
    expect(amountError(10000001, limits)).toBe(`${R}❌ حداکثر شارژ ۱۰٬۰۰۰٬۰۰۰ تومان است.`);
    expect(amountError(50000, limits)).toBeNull();
    expect(amountError(10000000, limits)).toBeNull();
  });

  it("step 2 adds the amount to the current balance", () => {
    expect(methodText(200000, 75000)).toBe(
      [
        `<b>💸 ${R}روش پرداخت</b>`,
        `${R}روش پرداخت دلخواه خود را انتخاب کنید :`,
        `${R}💵 مبلغ شارژ : ۲۰۰٬۰۰۰ تومان\n${R}👛 موجودی فعلی : ۷۵٬۰۰۰ تومان\n${R}💰 موجودی پس از شارژ : ۲۷۵٬۰۰۰ تومان`,
        `${R}💡 پس از پرداخت، رسید را برای تأیید ارسال کنید.`,
      ].join("\n\n"),
    );
    expect(rows(methodKeyboard(200000))).toEqual([
      [["💳 کارت به کارت", "cpay:card:200000"]],
      [
        ["✏️ تغییر مبلغ", "cpay:edit"],
        ["❌ انصراف", "cpay:cancel"],
      ],
    ]);
  });

  it("step 3 shows the card with a copy button for the raw digits", () => {
    expect(cardText(pay, card, 30)).toBe(
      [
        `<b>💳 ${R}کارت به کارت</b>`,
        `${R}مبلغ را به کارت زیر واریز کنید :`,
        `${R}💵 مبلغ : ۲۰۰٬۰۰۰ تومان\n${R}🏦 بانک : ملی\n${R}👤 به نام : احمدی\n${R}💳 شماره کارت : <code>6037991234567890</code>\n${R}🧾 کد پیگیری : <code>AX-123456</code>`,
        `${R}⏳ مهلت پرداخت : ۳۰ دقیقه`,
        `${R}💡 پس از واریز، روی «ارسال رسید» بزنید.`,
      ].join("\n\n"),
    );
    expect(rows(cardKeyboard(pay, card))).toEqual([
      [["📋 کپی شماره کارت", "6037991234567890"]],
      [
        ["📤 ارسال رسید", `cpay:rcpt:${pay.id}`],
        ["❌ انصراف", `cpay:x:${pay.id}`],
      ],
    ]);
  });

  it("step 4 asks for the receipt photo and counts the time left", () => {
    expect(receiptText(pay, 30)).toBe(
      [
        `<b>📤 ${R}ارسال رسید</b>`,
        `${R}عکس رسید پرداخت را ارسال کنید :`,
        `${R}🧾 کد پیگیری : <code>AX-123456</code>\n${R}💵 مبلغ : ۲۰۰٬۰۰۰ تومان\n${R}⏳ مهلت ارسال : ۳۰ دقیقه`,
        `${R}💡 رسید باید مبلغ و زمان واریز را نشان دهد.`,
      ].join("\n\n"),
    );
    const now = Date.UTC(2026, 11, 10, 12, 0, 0);
    expect(minutesLeft(new Date(now + 30 * 60e3), 30, now)).toBe(30);
    expect(minutesLeft(new Date(now + 90e3), 30, now)).toBe(2);
    expect(minutesLeft(new Date(now + 1000), 30, now)).toBe(1);
  });

  it("rejects anything that is not a photo and offers a restart after the deadline", () => {
    expect(ERR_RECEIPT_ONLY_PHOTO).toBe(`${R}❌ فقط عکس رسید قابل قبول است.`);
    const [text, keyboard] = expiredView();
    expect(text).toBe(`${R}⏰ مهلت پرداخت تمام شد.`);
    expect(rows(keyboard)).toEqual([[["🔁 شروع دوباره", "wallet:add"]]]);
  });

  it("step 5 confirms the receipt as waiting for approval", () => {
    expect(receivedText(pay)).toBe(
      [
        `<b>✅ ${R}رسید پرداخت ثبت شد</b>`,
        `${R}از اعتماد شما سپاسگزاریم 💙\n${R}رسید شما با موفقیت ثبت شد و پس از بررسی، نتیجه همین‌جا اعلام می‌شود.`,
        `${R}🧾 کد پیگیری : <code>AX-123456</code>\n${R}💵 مبلغ واریزی : ۲۰۰٬۰۰۰ تومان\n${R}⏳ وضعیت : در انتظار تأیید`,
        `${R}💡 فرآیند بررسی معمولاً چند دقیقه زمان می‌برد.`,
      ].join("\n\n"),
    );
    expect(rows(receivedKeyboard())).toEqual([
      [
        ["👛 کیف پول", "menu:wallet"],
        ["🏠 منوی اصلی", "menu:home"],
      ],
    ]);
  });

  it("spaces the admin receipt alert as title, description, stats and tip", () => {
    const alertPay = { ...pay, updatedAt: new Date("2026-12-11T18:03:00Z") } as CardPayment;
    const user = { firstName: "سارا", lastName: "احمدی", telegramId: 123456789 } as unknown as User;
    expect(adminAlertCaption(alertPay, user, null)).toBe(
      [
        `<b>🧾 ${R}رسید جدید</b>`,
        `${R}رسید پرداخت جدیدی ثبت شده و در انتظار بررسی است:`,
        [
          `${R}👤 کاربر: سارا احمدی`,
          `${R}🆔 شناسه: <code>123456789</code>`,
          `${R}💰 مبلغ: ۲۰۰٬۰۰۰ تومان`,
          `${R}🧾 کد پیگیری: <code>AX-123456</code>`,
          `${R}🕒 زمان ارسال: ${cpWhen(alertPay.updatedAt)}`,
        ].join("\n"),
        `${R}💡 لطفاً پیش از تأیید، مبلغ واریزی را با تصویر رسید بررسی کنید.`,
      ].join("\n\n"),
    );
  });

  it("renders the approval notice with the owner's exact rows and buttons", () => {
    expect(userApprovedText(payment, 175000)).toBe(
      [
        "<b>✅ \u200Fپرداخت شما تأیید شد</b>",
        "\u200F💙 از اعتماد شما سپاسگزاریم",
        "\u200F💰 مبلغ واریزی: ۱۰۰٬۰۰۰ تومان\n\u200F💳 موجودی فعلی: ۱۷۵٬۰۰۰ تومان\n\u200F🧾 شناسه تراکنش: <code>AX-123</code>",
        "\u200F💡 حالا می‌توانید سرویس بخرید یا سرویس فعلی خود را تمدید کنید.",
      ].join("\n\n"),
    );
    expect(
      userApprovedKb().inline_keyboard.map((row) =>
        row.map((b) => [
          b.text.replace(/^\u2060+/u, ""),
          "callback_data" in b ? b.callback_data : "",
        ]),
      ),
    ).toEqual([
      [
        ["🛒 خرید سرویس", "menu:buy"],
        ["📦 سرویس‌های من", "menu:services"],
      ],
      [["🔙 منوی اصلی", "menu:home"]],
    ]);
  });

  const buttons = (k: { inline_keyboard: any[][] }): string[][][] =>
    k.inline_keyboard.map((row) =>
      row.map((b) => [
        b.text.replace(/^\u2060+/u, ""),
        "callback_data" in b ? b.callback_data : "",
      ]),
    );
  const rejectPay = { ...payment, id: "p1" } as CardPayment;

  it("asks for the rejection reason with five presets, custom reason and back", () => {
    expect(rejectReasonText()).toBe(
      "<b>📝 \u200Fدلیل رد رسید را انتخاب کنید:</b>\n\n\u200Fیکی از گزینه‌های زیر را انتخاب کنید یا دلیل دلخواه بنویسید.",
    );
    const kb = rejectReasonKb(rejectPay);
    const expected = [
      [
        ["🚫 رسید نامعتبر", "admin:payrj:p1:inv"],
        ["🖼️ تصویر ناخوانا", "admin:payrj:p1:img"],
      ],
      [
        ["🔁 رسید تکراری", "admin:payrj:p1:dup"],
        ["💰 مبلغ نامطابق", "admin:payrj:p1:amt"],
      ],
      [
        ["⏰ تاریخ نامعتبر", "admin:payrj:p1:date"],
        ["✍️ دلیل دلخواه", "admin:payrjc:p1"],
      ],
      [["🔙 بازگشت", "admin:payrjb:p1"]],
    ];
    expect(buttons(kb)).toEqual(expected);
    expect(buttons({ inline_keyboard: layoutInlineKeyboard(kb.inline_keyboard) })).toEqual(
      expected,
    );
  });

  it("asks for a custom rejection reason with a single back button to the reason list", () => {
    expect(rejectCustomText()).toBe(
      "<b>✍️ \u200Fدلیل دلخواه را وارد کنید:</b>\n\n\u200Fمتن دلیل را در یک پیام بنویسید.",
    );
    expect(buttons(rejectCustomKb(rejectPay))).toEqual([[["🔙 بازگشت", "admin:payno:p1"]]]);
  });

  it("rewrites the rejected alert with id, amount, tracking code, reason and review time", () => {
    const user = { telegramId: "123456789" } as User;
    const at = new Date("2026-12-15T17:40:00Z");
    expect(adminRejectedCaption(rejectPay, user, "🔁 رسید تکراری", at)).toBe(
      [
        "<b>❌ \u200Fرسید رد شد</b>",
        "\u200F🧾 این تراکنش توسط ادمین رد شد.",
        "\u200F🆔 شناسه: <code>123456789</code>\n\u200F💰 مبلغ: ۱۰۰٬۰۰۰ تومان\n\u200F🧾 کد پیگیری: <code>AX-123</code>",
        `\u200F📝 دلیل: 🔁 رسید تکراری\n\u200F🕒 زمان بررسی: ${cpWhen(at)}`,
      ].join("\n\n"),
    );
    expect(adminRejectedCaption(rejectPay, user, "<b>x</b>", at)).toContain(
      "📝 دلیل: &lt;b&gt;x&lt;/b&gt;",
    );
  });

  it("shows the approved result without the photo, with status and review time", () => {
    const user = { telegramId: "123456789" } as User;
    const at = new Date("2026-12-15T10:20:00Z");
    expect(adminApprovedCaption(rejectPay, user, at)).toBe(
      [
        "<b>✅ \u200Fرسید تأیید شد</b>",
        "\u200F🧾 این تراکنش توسط ادمین تأیید و شارژ شد.",
        "\u200F🆔 شناسه: <code>123456789</code>\n\u200F💰 مبلغ: ۱۰۰٬۰۰۰ تومان\n\u200F🧾 کد پیگیری: <code>AX-123</code>",
        `\u200F👤 وضعیت: تأیید شده\n\u200F🕒 زمان بررسی: ${cpWhen(at)}`,
      ].join("\n\n"),
    );
  });

  it("tells the customer the receipt was rejected, with the reason and three buttons", () => {
    expect(userRejectedText(rejectPay, "💰 مبلغ نامطابق")).toBe(
      [
        "<b>❌ \u200Fرسید شما تأیید نشد</b>",
        "\u200Fمتأسفانه رسید ارسالی شما پس از بررسی تأیید نشد :",
        "\u200F🧾 کد پیگیری : <code>AX-123</code>\n\u200F💰 مبلغ ثبت‌شده : ۱۰۰٬۰۰۰ تومان\n\u200F📝 دلیل رد : 💰 مبلغ نامطابق",
        "\u200F💡 لطفاً رسید صحیح را دوباره ارسال کنید یا با پشتیبانی در ارتباط باشید 💙",
      ].join("\n\n"),
    );
    expect(userRejectedText(rejectPay, "<b>x</b>")).toContain("📝 دلیل رد : &lt;b&gt;x&lt;/b&gt;");
    const expected = [
      [
        ["💳 ارسال مجدد رسید", "wallet:add"],
        ["💬 پشتیبانی", "menu:support"],
      ],
      [["🔙 منوی اصلی", "menu:home"]],
    ];
    expect(buttons(userRejectedKb())).toEqual(expected);
    expect(
      buttons({ inline_keyboard: layoutInlineKeyboard(userRejectedKb().inline_keyboard) }),
    ).toEqual(expected);
  });

  it("escapes the tracking code and displays missing values without fabricating zero", async () => {
    const text = userApprovedText(
      { ...payment, amount: NaN, publicId: "<tag>&", reviewedAt: null },
      undefined,
    );
    expect(text).toContain("🧾 شناسه تراکنش: <code>&lt;tag&gt;&amp;</code>");
    expect(text).toContain("💰 مبلغ واریزی: —");
    expect(text).toContain("💳 موجودی فعلی: —");
    expect(
      userApprovedText({ ...payment, publicId: "", reviewedAt: new Date(NaN) }, null),
    ).toContain("🧾 شناسه تراکنش: —");
    const [amountText] = await amountView(null);
    expect(amountText).toContain("👛 موجودی فعلی : —");
    expect(userApprovedText(payment, 0)).toContain("💳 موجودی فعلی: ۰ تومان");
  });

  it("formats separate Jalali date and Tehran time with an RTL prefix, including midnight", () => {
    expect(cpWhen("2026-10-13T20:35:00Z")).toBe("\u200F۱۴۰۵/۰۷/۲۲ - ۰۰:۰۵");
    expect(cpWhen("invalid")).toBe("—");
    expect(cpWhen(null)).toBe("—");
  });
});
