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
  it("customer gets a direct link to the admin's private chat, then home | back", () => {
    const k = supportContactKeyboard("fa", "apexnet_admin");
    expect(k.inline_keyboard[0]?.[0]).toMatchObject({ url: "https://t.me/apexnet_admin" });
    expect(labels(k.inline_keyboard)).toEqual([
      ["💬 ارتباط با پشتیبانی"],
      ["🏠 منوی اصلی", "🔙 بازگشت"],
    ]);
  });
  it("direct contact is used only when switched on and a username is set", () => {
    expect(directSupportActive({ username: "apexnet_admin", enabled: true })).toBe(true);
    expect(directSupportActive({ username: "apexnet_admin", enabled: false })).toBe(false);
    expect(directSupportActive({ username: null, enabled: true })).toBe(false);
  });
  it("switched off shows only the main menu button", () => {
    expect(labels(supportUnavailableKeyboard("fa").inline_keyboard)).toEqual([["🏠 منوی اصلی"]]);
  });
  it("admin settings offer change, toggle and home | back", () => {
    expect(
      labels(supportSettingsKeyboard({ username: "apexnet_admin", enabled: true }).inline_keyboard),
    ).toEqual([["✏️ تغییر آیدی پشتیبانی"], ["🔴 غیرفعال کردن"], ["🏠 منوی اصلی", "🔙 بازگشت"]]);
    expect(
      labels(
        supportSettingsKeyboard({ username: "apexnet_admin", enabled: false }).inline_keyboard,
      )[1],
    ).toEqual(["🟢 فعال کردن"]);
  });
});
