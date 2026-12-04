import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/bot/admin-permissions", async (original) => {
  const actual = await original<typeof import("@/lib/bot/admin-permissions")>();
  const owner = {
    telegram_id: "8461877328",
    name: "Owner",
    username: null,
    level: "owner" as const,
    allowed_sections: [],
    status: "active" as const,
    added_by: "8461877328",
    created_at: "2026-10-23T00:00:00Z",
    last_active_at: null,
  };
  return { ...actual, getAdminRecord: async () => owner, adminLanguage: async () => "fa" };
});

import { walletReceiptKb } from "@/lib/bot/admin";
import { layoutInlineKeyboard } from "@/lib/bot/keyboard-layout";

const laidOut = (id: number) => layoutInlineKeyboard(walletReceiptKb(id).inline_keyboard ?? []);

describe("wallet adjustment receipt menu", () => {
  it("shows the user profile and back side by side, and nothing else", () => {
    expect(laidOut(7).map((r) => r.map((b) => b.text))).toEqual([
      ["👤 پروفایل کاربر", "↩️ بازگشت"],
    ]);
  });

  it("opens the user profile and returns to the wallet screen", () => {
    expect(
      laidOut(7).map((r) => r.map((b) => (b as { callback_data?: string }).callback_data)),
    ).toEqual([["admin:u:7", "admin:uw:7"]]);
  });
});
