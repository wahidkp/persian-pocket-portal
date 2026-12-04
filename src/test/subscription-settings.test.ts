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

import { handleAdminText } from "@/lib/bot/admin";
import { mapUser } from "@/lib/bot/db.server";

const mocks = vi.hoisted(() => ({
  update: vi.fn(),
  clear: vi.fn(),
  row: {
    id: "ebdac0e4-758e-427d-ab6c-0400c6419d75",
    name: "هند",
    location: "هند",
    flag: "🇮🇳",
    panel_url: "https://panel.example.com",
    sub_domain: "subme-3x-ui.panel1.bond",
    sub_port: 2096,
    sub_path: "sub",
    sub_use_tls: true,
  },
}));
vi.mock("@/lib/bot/db.server", async (original) => ({
  ...(await original<typeof import("@/lib/bot/db.server")>()),
  adminDb: () => ({
    from: () => ({
      update: mocks.update,
      insert: () => Promise.resolve({ error: null }),
    }),
  }),
}));
vi.mock("@/lib/bot/repository", async (original) => ({
  ...(await original<typeof import("@/lib/bot/repository")>()),
  setChatState: mocks.clear,
}));
vi.mock("@/lib/bot/subscription", async (original) => ({
  ...(await original<typeof import("@/lib/bot/subscription")>()),
  checkSubscriptionService: async () => ({ ok: true }),
}));

describe("server subscription settings", () => {
  it("saves the exact screenshot input to the server fields", async () => {
    mocks.update.mockReturnValue({
      eq: () => ({
        select: () => ({ maybeSingle: async () => ({ data: mocks.row, error: null }) }),
      }),
    });
    const admin = mapUser({
      id: 1,
      telegram_id: "8461877328",
      chat_state: `admin:srvsub:${mocks.row.id}`,
      chat_state_expires_at: new Date(Date.now() + 60000).toISOString(),
    });
    const ctx = {
      from: { id: 8461877328 },
      reply: vi.fn().mockResolvedValue({}),
    } as unknown as Context;
    expect(await handleAdminText(ctx, admin, "subme-3x-ui.panel1.bond\n2096\n/sub/\nبله")).toBe(
      true,
    );
    expect(mocks.update).toHaveBeenCalledWith(
      expect.objectContaining({
        sub_domain: "subme-3x-ui.panel1.bond",
        sub_port: 2096,
        sub_path: "sub",
        sub_use_tls: true,
      }),
    );
    expect(mocks.clear).toHaveBeenCalledWith(1, null);
  });

  it("retains the input state if saving fails so the owner can retry", async () => {
    mocks.clear.mockClear();
    mocks.update.mockReturnValue({
      eq: () => ({
        select: () => ({
          maybeSingle: async () => ({ data: null, error: { message: "save failed" } }),
        }),
      }),
    });
    const admin = mapUser({
      id: 1,
      telegram_id: "8461877328",
      chat_state: `admin:srvsub:${mocks.row.id}`,
      chat_state_expires_at: new Date(Date.now() + 60000).toISOString(),
    });
    const ctx = { from: { id: 8461877328 }, reply: vi.fn() } as unknown as Context;
    await expect(
      handleAdminText(ctx, admin, "subme-3x-ui.panel1.bond\n2096\n/sub/\nبله"),
    ).rejects.toThrow("save failed");
    expect(mocks.clear).not.toHaveBeenCalled();
  });
});
