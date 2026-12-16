import { describe, expect, it } from "vitest";
import type { InlineKeyboardButton } from "grammy/types";
import { layoutInlineKeyboard } from "@/lib/bot/keyboard-layout";
import {
  SUPPORT_INVALID_TEXT,
  directSupportActive,
  normalizeSupportUsername,
  supportContactKeyboard,
  supportSettingsKeyboard,
  supportUnavailableKeyboard,
} from "@/lib/bot/support-contact";
import { messages } from "@/lib/bot/messages";
import { appsKeyboard, buyUnavailableKeyboard, guideKeyboard } from "@/lib/bot/keyboards";

const labels = (rows: InlineKeyboardButton[][]) =>
  layoutInlineKeyboard(rows).map((r) => r.map((b) => b.text));

describe("support username", () => {
  it("accepts @name, bare name and t.me links", () => {
    expect(normalizeSupportUsername("@apexnet_admin")).toBe("apexnet_admin");
    expect(normalizeSupportUsername("new_admin")).toBe("new_admin");
    expect(normalizeSupportUsername("https://t.me/new_admin")).toBe("new_admin");
  });
  it("requires 5 to 32 English letters, digits or _", () => {
    expect(normalizeSupportUsername("@abcd")).toBeNull();
    expect(normalizeSupportUsername("a".repeat(33))).toBeNull();
    expect(normalizeSupportUsername("@admin-1")).toBeNull();
    expect(normalizeSupportUsername("@ادمین_پشتیبانی")).toBeNull();
    expect(SUPPORT_INVALID_TEXT).toContain("۵ تا ۳۲");
  });
});

describe("support screens", () => {
  it("customer keeps the support chat link, then returns home even when a channel exists", () => {
    const k = supportContactKeyboard("fa", "apexnet_admin", "https://t.me/apexnet_news");
    expect(k.inline_keyboard[0]?.[0]).toMatchObject({ url: "https://t.me/apexnet_admin" });
    expect(k.inline_keyboard[1]?.[0]).toMatchObject({ callback_data: "menu:home" });
    expect(labels(k.inline_keyboard)).toEqual([["👨‍💻 ارتباط با پشتیبانی"], ["🔙 منوی اصلی"]]);
  });
  it("main menu is also available when no channel is known", () => {
    expect(labels(supportContactKeyboard("fa", "apexnet_admin").inline_keyboard)).toEqual([
      ["👨‍💻 ارتباط با پشتیبانی"],
      ["🔙 منوی اصلی"],
    ]);
  });
  it("buy with nothing for sale offers check again | support, then main menu", () => {
    const k = buyUnavailableKeyboard("fa").inline_keyboard;
    expect(labels(k)).toEqual([["🔄 بررسی مجدد", "💬 پشتیبانی"], ["🔙 منوی اصلی"]]);
    expect(layoutInlineKeyboard(k).flat()).toMatchObject([
      { callback_data: "buy:recheck" },
      { callback_data: "menu:support" },
      { callback_data: "menu:home" },
    ]);
    expect(messages.fa.buyUnavailable).toBe(
      "🛒 <b>خرید سرویس</b>\n\n⚠️ در حال حاضر سرویس فعالی برای فروش موجود نیست.\n\n💡 لطفاً دقایقی دیگر مجدداً تلاش کنید یا با پشتیبانی در ارتباط باشید.",
    );
    expect(messages.fa.buyStillUnavailable).toBe("هنوز سرویس فعالی موجود نشده است ⏳");
    expect(`${messages.fa.servicesTitle}\n\n${messages.fa.noServices}`).toBe(
      "<b>📦 سرویس‌های من</b>\n\n⚠️ در حال حاضر هیچ سرویس فعالی برای حساب شما ثبت نشده است.\n\n💡 برای شروع، می‌توانید اولین اشتراک خود را خریداری کرده و بلافاصله متصل شوید.",
    );
  });
  it("connection guide offers download apps | services, support, then main menu", () => {
    expect(labels(guideKeyboard("fa").inline_keyboard)).toEqual([
      ["📥 دانلود برنامه‌ها", "📦 سرویس‌های من"],
      ["💬 پشتیبانی"],
      ["🔙 منوی اصلی"],
    ]);
  });
  it("download apps shows short platform labels with their links, then back", () => {
    const rows = layoutInlineKeyboard(appsKeyboard("fa").inline_keyboard);
    expect(rows.map((r) => r.map((b) => b.text))).toEqual([
      ["🤖 Android", "🍎 iOS"],
      ["🪟 Windows", "💻 macOS"],
      ["🔙 بازگشت"],
    ]);
    expect(rows.slice(0, 2).every((r) => r.every((b) => "url" in b))).toBe(true);
  });
  it("direct contact is used only when switched on and a username is set", () => {
    expect(directSupportActive({ username: "apexnet_admin", enabled: true })).toBe(true);
    expect(directSupportActive({ username: "apexnet_admin", enabled: false })).toBe(false);
    expect(directSupportActive({ username: null, enabled: true })).toBe(false);
  });
  it("switched off shows only the main menu button", () => {
    expect(labels(supportUnavailableKeyboard("fa").inline_keyboard)).toEqual([["🔙 منوی اصلی"]]);
  });
  it("admin settings offer change, toggle and home | back", () => {
    expect(
      labels(supportSettingsKeyboard({ username: "apexnet_admin", enabled: true }).inline_keyboard),
    ).toEqual([["✏️ تغییر آیدی پشتیبانی"], ["⚪ غیرفعال کردن"], ["🏠 منوی اصلی", "↩️ بازگشت"]]);
    expect(
      labels(
        supportSettingsKeyboard({ username: "apexnet_admin", enabled: false }).inline_keyboard,
      )[1],
    ).toEqual(["🟢 فعال کردن"]);
  });
});
