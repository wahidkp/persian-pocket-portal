import { describe, expect, it } from "vitest";
import { accountKeyboard, mainKeyboard, menuActionFromLabel } from "@/lib/bot/keyboards";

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
  it("keeps settings inside the account screen", () => {
    expect(accountKeyboard("fa").inline_keyboard[0]?.[0]).toMatchObject({
      callback_data: "menu:settings",
    });
    expect(rows.flat()).not.toContain("⚙️ تنظیمات");
  });
});
