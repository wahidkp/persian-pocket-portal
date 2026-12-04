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

import { handleAdminPanelCallback } from "@/lib/bot/admin";

const state = vi.hoisted(() => ({
  discount: { activeCount: 0, inactiveCount: 0, totalUsages: 1234, totalDiscountedToman: 250000 },
  trial: {
    enabled: false,
    serverId: null as string | null,
    volumeGb: 0.5,
    durationDays: 3,
    totalClaimed: 1234,
    conversionRate: 0.25,
  },
}));
vi.mock("@/lib/bot/repository", async (original) => ({
  ...(await original<typeof import("@/lib/bot/repository")>()),
  getDiscountCodeStats: async () => state.discount,
  deactivateExpiredDiscountCodes: async () => 0,
  getTrialStats: async () => state.trial,
}));
vi.mock("@/lib/bot/db.server", async (original) => ({
  ...(await original<typeof import("@/lib/bot/db.server")>()),
  adminDb: () => ({
    from: () => ({
      select: () => ({
        eq: () => ({
          maybeSingle: async () => ({
            data: { id: "test-server", name: "سرور آزمایشی", location: "آلمان", flag: "🇩🇪" },
            error: null,
          }),
        }),
      }),
    }),
  }),
}));

describe("admin management home navigation", () => {
  it.each([0, 2])("preserves discount actions with %i existing codes", async (count) => {
    state.discount.activeCount = count;
    const reply = vi.fn().mockResolvedValue({});
    const ctx = { from: { id: 8461877328 }, reply } as unknown as Context;
    expect(await handleAdminPanelCallback(ctx, "admin:dc", null)).toBe(true);
    const [text, options] = reply.mock.calls[0] ?? [];
    console.log(`Discount home (${count} codes):\n${text}`);
    expect(
      options.reply_markup.inline_keyboard
        .filter((row: unknown[]) => row.length)
        .map((row: Array<{ callback_data: string }>) => row.map((b) => b.callback_data)),
    ).toEqual([["admin:dcnew", "admin:dcl:l:0"], ["admin:home"]]);
    expect(text).toContain("💡 نکته: کدهای منقضی‌شده خودکار غیرفعال می‌شن.");
    for (const line of ["📌 فعال:", "⚪ غیرفعال:", "📊 استفاده‌شده:", "💰 مجموع تخفیف:"]) {
      const row = String(text)
        .split("\n")
        .find((l) => l.startsWith(line));
      expect(row).toBeDefined();
      expect(row).not.toContain("<b>");
    }
  });

  it.each([
    { enabled: false, serverId: null },
    { enabled: false, serverId: "test-server" },
    { enabled: true, serverId: "test-server" },
  ])("preserves trial actions for $serverId / enabled=$enabled", async (settings) => {
    Object.assign(state.trial, settings);
    const reply = vi.fn().mockResolvedValue({});
    const ctx = { from: { id: 8461877328 }, reply } as unknown as Context;
    expect(await handleAdminPanelCallback(ctx, "admin:tr", null)).toBe(true);
    const [text, options] = reply.mock.calls[0] ?? [];
    console.log(`Trial home (${JSON.stringify(settings)}):\n${text}`);
    expect(
      options.reply_markup.inline_keyboard
        .filter((row: unknown[]) => row.length)
        .map((row: Array<{ callback_data: string }>) => row.map((b) => b.callback_data)),
    ).toEqual([["admin:trsrv", "admin:tred"], ["admin:trtg"], ["admin:home"]]);
    const blocks = String(text).split("\n\n");
    const stats = blocks.find((b) => b.includes("📈 تست‌های فعال‌شده"));
    expect(stats).toBeDefined();
    expect(stats).toContain("📌 وضعیت:");
    expect(stats).toContain("📦 حجم:");
    expect(stats).toContain("⏳ اعتبار:");
    expect(stats).toContain("🌍 سرور:");
    expect(stats!.split("\n")).toHaveLength(5);
    expect(stats).not.toContain("<b>");
  });
});
