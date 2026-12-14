import { describe, expect, it } from "vitest";
import type { InlineKeyboard } from "grammy";
import { layoutInlineKeyboard } from "@/lib/bot/keyboard-layout";
import {
  durationKeyboard,
  reviewKeyboard,
  serverKeyboard,
  volumeKeyboard,
} from "@/lib/bot/keyboards";
import { formatToman, messages } from "@/lib/bot/messages";

const rows = (k: InlineKeyboard) =>
  layoutInlineKeyboard(k.inline_keyboard).map((r) => r.map((b) => b.text));
const actions = (k: InlineKeyboard) =>
  layoutInlineKeyboard(k.inline_keyboard).map((r) =>
    r.map((b) => ("callback_data" in b ? b.callback_data : "")),
  );
const plain = (html: string) => html.replace(/<\/?b>/g, "");
const server = (id: string, name: string, flag: string) =>
  ({ id, name, flag }) as Parameters<typeof serverKeyboard>[0][number];

describe("buy service: four-step texts", () => {
  it("step 1 asks for a location with the ▰▱▱▱ bar", () => {
    expect(plain(messages.fa.chooseServer)).toBe(
      "🌍 انتخاب موقعیت\n\nسرور موردنظر خود را انتخاب کنید.\n\n🧭 مرحله: ۱ از ۴  ▰▱▱▱\n📍 انتخاب شما: هنوز انتخاب نشده\n\n⚡️ تمامی لوکیشن‌ها فعال، پرسرعت و با تضمین کیفیت ارائه می‌شوند.",
    );
  });

  it("step 2 shows the chosen location with the ▰▰▱▱ bar", () => {
    expect(plain(messages.fa.chooseVolume("سوئد 🇸🇪"))).toBe(
      "📦 انتخاب حجم\n\nحجم موردنیاز سرویس خود را انتخاب کنید.\n\n🧭 مرحله: ۲ از ۴  ▰▰▱▱\n🌍 موقعیت: سوئد 🇸🇪\n📦 حجم: هنوز انتخاب نشده\n\n💡 حجم قابل انتخاب از ۱ تا ۲۰ گیگابایت است، یا حجم دلخواه خود را وارد کنید.",
    );
  });

  it("step 3 shows location and volume with the ▰▰▰▱ bar", () => {
    expect(plain(messages.fa.chooseDuration("سوئد 🇸🇪", "۱ گیگابایت"))).toBe(
      "📅 انتخاب مدت\n\nمدت اعتبار سرویس خود را انتخاب کنید.\n\n🧭 مرحله: ۳ از ۴  ▰▰▰▱\n🌍 موقعیت: سوئد 🇸🇪\n📦 حجم: ۱ گیگابایت\n📅 مدت: هنوز انتخاب نشده\n\n⏳ زمان سرویس از لحظه اتصال و اولین استفاده محاسبه خواهد شد.",
    );
  });

  const summary = (status: string) =>
    `🧾 سفارش شما\n\nلطفاً سفارش خود را بررسی و تأیید کنید\n\n🧭 مرحله: ۴ از ۴  ▰▰▰▰\n🌍 موقعیت سرور: سوئد 🇸🇪\n📦 حجم سرویس: ۱ گیگابایت\n📅 مدت سرویس: ۳۰ روز\n\n💰 مبلغ قابل پرداخت: ۴۵٬۰۰۰ تومان\n💳 موجودی کیف پول: ۵۰٬۰۰۰ تومان\n✅ وضعیت: ${status}\n\n📌 نکات مهم:\n\n• کد تخفیف را قبل از پرداخت ثبت کنید.\n• سرویس بلافاصله پس از پرداخت تحویل می‌شود.`;
  const review = (ready: boolean) =>
    plain(
      messages.fa.review(
        "سوئد 🇸🇪",
        "۱ گیگابایت",
        "۳۰ روز",
        formatToman(45000, "fa"),
        formatToman(50000, "fa"),
        ready,
      ),
    );

  it("step 4 says «آماده پرداخت» when the wallet covers the price", () => {
    expect(review(true)).toBe(summary("آماده پرداخت"));
  });

  it("step 4 says «موجودی ناکافی» when the wallet is short", () => {
    expect(review(false)).toBe(summary("موجودی ناکافی"));
  });
});

describe("buy service: four-step keyboards", () => {
  it("step 1 lists locations two per row, then a full-width main menu", () => {
    const keyboard = serverKeyboard(
      [server("a", "سوئد", "🇸🇪"), server("b", "آلمان", "🇩🇪"), server("c", "هلند", "🇳🇱")],
      "fa",
    );
    expect(rows(keyboard)).toEqual([["🇸🇪 سوئد", "🇩🇪 آلمان"], ["🇳🇱 هلند"], ["🔙 منوی اصلی"]]);
    expect(actions(keyboard).at(-1)).toEqual(["menu:home"]);
  });

  it("step 2 shows presets, custom volume, then previous step | cancel", () => {
    expect(rows(volumeKeyboard("fa"))).toEqual([
      ["۱ گیگابایت", "۵ گیگابایت"],
      ["۱۰ گیگابایت", "۲۰ گیگابایت"],
      ["✍️ حجم دلخواه"],
      ["🔙 مرحله قبل", "❌ انصراف"],
    ]);
    expect(actions(volumeKeyboard("fa")).at(-1)).toEqual(["buy:back", "buy:cancel"]);
  });

  it("step 3 shows durations, then previous step | cancel", () => {
    const all = rows(durationKeyboard("fa"));
    expect(all[0]).toEqual(["۳۰ روز", "۶۰ روز"]);
    expect(all.at(-1)).toEqual(["🔙 مرحله قبل", "❌ انصراف"]);
  });

  it("step 4 is a 2x2 grid that pays with enough balance", () => {
    const keyboard = reviewKeyboard("fa", false, true);
    expect(rows(keyboard)).toEqual([
      ["✅ تأیید و پرداخت", "🎟 ثبت کد تخفیف"],
      ["🔙 بازگشت", "❌ انصراف"],
    ]);
    expect(actions(keyboard)).toEqual([
      ["buy:confirm", "buy:discount:apply"],
      ["buy:back", "buy:cancel"],
    ]);
  });

  it("step 4 offers the wallet top-up when the balance is short", () => {
    const keyboard = reviewKeyboard("fa", false, false);
    expect(rows(keyboard)).toEqual([
      ["💳 افزایش موجودی", "🎟 ثبت کد تخفیف"],
      ["🔙 بازگشت", "❌ انصراف"],
    ]);
    expect(actions(keyboard)[0]).toEqual(["wallet:add", "buy:discount:apply"]);
  });

  it("step 4 swaps the discount button for «🗑 حذف کد تخفیف» once a code is applied", () => {
    const keyboard = reviewKeyboard("fa", true, true);
    expect(rows(keyboard)[0]).toEqual(["✅ تأیید و پرداخت", "🗑 حذف کد تخفیف"]);
    expect(actions(keyboard)[0]).toEqual(["buy:confirm", "buy:discount:remove"]);
  });
});
