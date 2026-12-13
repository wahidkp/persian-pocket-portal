import { describe, expect, it, vi } from "vitest";
import { InlineKeyboard } from "grammy";
import { layoutInlineKeyboard, twoColumnKeyboards } from "@/lib/bot/keyboard-layout";
import { reviewKeyboard, settingsKeyboard, serviceKeyboard } from "@/lib/bot/keyboards";

const rows = (k: InlineKeyboard) =>
  layoutInlineKeyboard(k.inline_keyboard).map((r) => r.map((b) => b.text));

describe("bot-wide two-column inline menus", () => {
  it("pairs a single-column server list and keeps back full width", () => {
    const k = new InlineKeyboard()
      .text("🟢 🇸🇪 سوئد", "s:1")
      .row()
      .text("🟢 🇮🇳 هند", "s:2")
      .row()
      .text("↩️ بازگشت", "back");
    expect(rows(k)).toEqual([["🟢 🇸🇪 سوئد", "🟢 🇮🇳 هند"], ["↩️ بازگشت"]]);
  });

  it("leaves an odd last button alone", () => {
    const k = new InlineKeyboard()
      .text("a", "1")
      .row()
      .text("b", "2")
      .row()
      .text("c", "3")
      .row()
      .text("↩️ بازگشت", "back");
    expect(rows(k)).toEqual([["a", "b"], ["c"], ["↩️ بازگشت"]]);
  });

  it("flattens three-button rows into pairs", () => {
    const k = new InlineKeyboard()
      .text("a", "1")
      .text("b", "2")
      .text("c", "3")
      .row()
      .text("d", "4");
    expect(rows(k)).toEqual([
      ["a", "b"],
      ["c", "d"],
    ]);
  });

  it("moves back / cancel to the bottom, paired, without duplicates", () => {
    expect(rows(serviceKeyboard("fa", "x", false)).at(-1)).toEqual(["↩️ بازگشت"]);
  });

  it("purchase review shows confirm, discount code, then previous step | cancel", () => {
    expect(rows(reviewKeyboard("fa"))).toEqual([
      ["✅ تأیید و پرداخت"],
      ["🎟 ثبت کد تخفیف"],
      ["🔙 مرحله قبل", "❌ انصراف"],
    ]);
  });

  it("purchase review offers add funds instead of pay when the wallet is short", () => {
    const keyboard = reviewKeyboard("fa", false, false);
    expect(rows(keyboard)).toEqual([
      ["💳 افزایش موجودی"],
      ["🎟 ثبت کد تخفیف"],
      ["🔙 مرحله قبل", "❌ انصراف"],
    ]);
    expect(keyboard.inline_keyboard[0]?.[0]).toMatchObject({ callback_data: "wallet:add" });
  });

  it("purchase review hides the discount button once a code is applied", () => {
    expect(rows(reviewKeyboard("fa", true))).toEqual([
      ["✅ تأیید و پرداخت"],
      ["🔙 مرحله قبل", "❌ انصراف"],
    ]);
  });

  it("pairs the user settings menu", () => {
    expect(rows(settingsKeyboard("fa"))).toEqual([
      ["🌐 تغییر زبان", "🔔 اعلان سرویس"],
      ["💳 اعلان پرداخت", "📅 اعلان انقضا"],
      ["↩️ بازگشت"],
    ]);
  });

  it("treats «↩️ بازگشت وجه» (refund) and «❌ رد» as normal buttons", () => {
    const k = new InlineKeyboard()
      .text("✅ تأیید", "ok")
      .row()
      .text("❌ رد", "no")
      .row()
      .text("↩️ بازگشت وجه", "refund")
      .row()
      .text("↩️ بازگشت", "back");
    expect(rows(k)).toEqual([["✅ تأیید", "❌ رد"], ["↩️ بازگشت وجه"], ["↩️ بازگشت"]]);
  });

  it("keeps a row built as one action plus its own back button side by side", () => {
    const k = new InlineKeyboard()
      .text("👤 پروفایل کاربر", "admin:u:7")
      .text("↩️ بازگشت", "admin:uw:7");
    expect(rows(k)).toEqual([["👤 پروفایل کاربر", "↩️ بازگشت"]]);
  });

  it("keeps page-turning rows exactly as built", () => {
    const k = new InlineKeyboard()
      .text("a", "1")
      .row()
      .text("b", "2")
      .row()
      .text("◀️ قبلی", "p0")
      .text("۲/۳", "noop")
      .text("بعدی ▶️", "p2")
      .row()
      .text("↩️ بازگشت", "back");
    expect(rows(k)).toEqual([["a", "b"], ["◀️ قبلی", "۲/۳", "بعدی ▶️"], ["↩️ بازگشت"]]);
  });

  it("rewrites the keyboard of every outgoing Telegram call", async () => {
    const prev = vi.fn(async () => ({ ok: true as const, result: true }));
    const k = new InlineKeyboard().text("a", "1").row().text("b", "2");
    await twoColumnKeyboards(prev as never, "editMessageText", {
      chat_id: 1,
      message_id: 2,
      text: "t",
      reply_markup: k,
    } as never);
    const payload = (
      prev.mock.calls[0] as unknown as [
        string,
        { reply_markup: { inline_keyboard: { text: string }[][] } },
      ]
    )[1];
    expect(payload.reply_markup.inline_keyboard.map((r) => r.map((b) => b.text))).toEqual([
      ["a", "b"],
    ]);
  });
});
