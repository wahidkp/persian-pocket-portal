import { describe, expect, it } from "vitest";
import type { InlineKeyboard } from "grammy";
import {
  accountKeyboard,
  mainKeyboard,
  menuActionFromLabel,
  servicesKeyboard,
  walletKeyboard,
} from "@/lib/bot/keyboards";
import { layoutInlineKeyboard } from "@/lib/bot/keyboard-layout";
import { messages } from "@/lib/bot/messages";

describe("user reply menu", () => {
  const rows = [
    ["🛒 خرید سرویس", "📦 سرویس‌های من"],
    ["🧪 تست رایگان", "💳 کیف پول"],
    ["📱 راهنمای اتصال", "🎁 دعوت دوستان"],
    ["💬 پشتیبانی", "👤 حساب کاربری"],
  ];
  it("builds the exact four two-button Persian rows", () => {
    expect(
      mainKeyboard("fa")
        .build()
        .map((row) => row.map((button) => (typeof button === "string" ? button : button.text))),
    ).toEqual(rows);
  });
  it.each([
    ["📱 راهنمای اتصال", "guide"],
    ["🛒 خرید سرویس", "buy"],
    ["📦 سرویس‌های من", "services"],
    ["🧪 تست رایگان", "trial"],
    ["💳 کیف پول", "wallet"],
    ["📲 راهنمای اتصال", "guide"],
    ["🎁 دعوت دوستان", "referrals"],
    ["🎧 پشتیبانی", "support"],
    ["🪪 حساب کاربری", "account"],
    ["🛍️ خرید سرویس", "buy"],
    ["🆓 تست رایگان", "trial"],
    ["👥 دعوت دوستان", "referrals"],
    ["👤 حساب کاربری", "account"],
    ["💬 پشتیبانی", "support"],
    ["🎫 پشتیبانی", "support"],
  ])("routes current and previous label %s", (label, action) => {
    expect(menuActionFromLabel(label)).toBe(action);
  });
  it("shows the profile, wallet and empty-services button rows from the owner's spec", () => {
    const labels = (kb: InlineKeyboard) =>
      layoutInlineKeyboard(kb.inline_keyboard).map((row) => row.map((b) => b.text));
    expect(labels(accountKeyboard("fa"))).toEqual([
      ["🛒 خرید سرویس", "💳 افزایش موجودی"],
      ["🎁 دعوت دوستان", "📦 سرویس‌های من"],
      ["🔙 منوی اصلی"],
    ]);
    expect(labels(walletKeyboard("fa"))).toEqual([
      ["➕ افزایش موجودی", "📜 تاریخچه تراکنش‌ها"],
      ["🛒 خرید سرویس", "🔙 منوی اصلی"],
    ]);
    expect(labels(servicesKeyboard([], "fa"))).toEqual([
      ["🛒 خرید سرویس", "📱 راهنمای اتصال"],
      ["🔙 منوی اصلی"],
    ]);
  });
  it("writes profile and wallet rows with Persian digits and a spaced colon", () => {
    const profile = messages.fa.accountBody("123", "۱ دی", 2, "۱۲٬۰۰۰ تومان", 1500, "فعال");
    expect(profile).toContain("🪪 شناسه کاربری : <code>123</code>");
    expect(profile).toContain("📦 سرویس‌های فعال : ۲ عدد");
    expect(profile).toContain("👥 دعوت‌شده‌ها : ۱٬۵۰۰ نفر");
    const wallet = messages.fa.walletBody("۵۰٬۰۰۰ تومان", "۳٬۰۰۰ تومان", 1200, 4);
    expect(wallet).toContain("🧾 تراکنش‌ها : ۱٬۲۰۰ عدد");
    expect(wallet).toContain("🛒 خرید سرویس : ۴ عدد");
  });
});
