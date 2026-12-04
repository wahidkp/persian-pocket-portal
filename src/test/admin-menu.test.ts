import { describe, expect, it, vi } from "vitest";
import type { Context } from "grammy";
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
  return {
    ...actual,
    getAdminRecord: async () => owner,
    adminLanguage: async () => "fa",
    requireAdmin: async (ctx: Context, req: Parameters<typeof actual.canAccess>[1]) => {
      if (ctx.from?.id === 8461877328 && actual.canAccess(owner, req)) return owner;
      return null;
    },
  };
});

import { adminLabelTarget, handleAdminPanelCallback } from "@/lib/bot/admin";

describe("admin main menu navigation", () => {
  it.each([
    // current reply keyboard
    ["🔍 جست‌وجو", "admin:search"],
    ["👤 کاربران", "admin:users"],
    ["📦 سرویس‌ها", "admin:svcs"],
    ["🛒 سفارش‌ها", "admin:ord"],
    ["💰 مالی", "admin:fin"],
    ["🖥 سرورها", "admin:srvs"],
    ["💬 پشتیبانی", "admin:spc"],
    ["🎯 تشویقی", "admin:growth"],
    ["📣 اطلاع‌رسانی", "admin:comms"],
    ["⚙️ تنظیمات", "admin:set"],
    ["🚪 خروج از پنل", "admin:logout"],
    // labels from keyboards that may still be open in an admin's Telegram
    ["🔍 جستجو", "admin:search"],
    ["📈 بازاریابی و رشد", "admin:growth"],
    ["💬 ارتباط با کاربران", "admin:comms"],
    ["🎟 تخفیف‌ها", "admin:dc"],
    ["🧪 تست رایگان", "admin:tr"],
    ["🎁 دعوت‌ها", "admin:ref"],
    ["📢 اعلان‌ها", "admin:bc"],
    ["📌 عضویت اجباری", "admin:fc"],
    ["👥 مدیران", "admin:am"],
  ])("routes %s to its existing section", (label, target) => {
    expect(adminLabelTarget(` ${label} `)).toBe(target);
  });

  it.each([["admin:search", "🔎 جست‌وجو", [["admin:usearch", "admin:ssearch"], ["admin:home"]]]])(
    "opens %s with working section callbacks",
    async (target, title, callbacks) => {
      const reply = vi.fn().mockResolvedValue({});
      const ctx = { from: { id: 8461877328 }, reply } as unknown as Context;
      expect(await handleAdminPanelCallback(ctx, target, null)).toBe(true);
      expect(reply).toHaveBeenCalledOnce();
      const [text, options] = reply.mock.calls[0] ?? [];
      expect(text).toContain(`<b>${title}</b>`);
      expect(
        options.reply_markup.inline_keyboard
          .filter((row: unknown[]) => row.length > 0)
          .map((row: Array<{ callback_data: string }>) =>
            row.map((button) => button.callback_data),
          ),
      ).toEqual(callbacks);
      expect(options.parse_mode).toBe("HTML");
    },
  );

  it("ignores unrelated user menu labels", () => {
    expect(adminLabelTarget("👤 حساب کاربری")).toBeNull();
  });
});
