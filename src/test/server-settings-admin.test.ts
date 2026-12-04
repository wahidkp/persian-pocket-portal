import { beforeEach, expect, it, vi } from "vitest";
import type { Context } from "grammy";
const m = vi.hoisted(() => ({
  state: vi.fn(),
  update: vi.fn(),
  remove: vi.fn(),
  events: [] as string[],
  services: 0,
  enabled: true,
}));
const id = "ebdac0e4-758e-427d-ab6c-0400c6419d75";
const row = () => ({
  id,
  name: "Sweden",
  flag: "🇸🇪",
  location: "Sweden",
  panel_url: "https://panel.example.com:2053",
  username: "admin",
  encrypted_password: "cipher",
  inbound_id: "1",
  price_per_gb_day_toman: 2000,
  enabled: m.enabled,
  sub_domain: "sub.example.com",
  sub_port: 2096,
  sub_path: "sub",
  sub_use_tls: true,
});
vi.mock("@/lib/bot/admin-permissions", async (original) => {
  const actual = await original<typeof import("@/lib/bot/admin-permissions")>();
  return {
    ...actual,
    requireAdmin: async (ctx: Context, req: unknown) => {
      if (ctx.from?.id !== 8461877328 || req !== "services") return null;
      await ctx.answerCallbackQuery();
      return { level: "owner" };
    },
  };
});
vi.mock("@/lib/bot/repository", async (original) => ({
  ...(await original<typeof import("@/lib/bot/repository")>()),
  setChatState: m.state,
}));
vi.mock("@/lib/bot/db.server", async (original) => ({
  ...(await original<typeof import("@/lib/bot/db.server")>()),
  adminDb: () => ({
    from: (table: string) => ({
      select: (_columns: string, options?: unknown) => ({
        eq: () =>
          options
            ? Promise.resolve({ count: m.services, error: null })
            : {
                maybeSingle: async () => ({
                  data: table === "apexnet_users" ? { id: 7, telegram_id: "8461877328" } : row(),
                  error: null,
                }),
              },
      }),
      update: (patch: { enabled?: boolean }) => {
        m.update(patch);
        m.events.push("update");
        if (patch.enabled !== undefined) m.enabled = patch.enabled;
        return { eq: () => ({ select: async () => ({ data: [{ id }], error: null }) }) };
      },
      delete: () => ({
        eq: () => ({
          select: async () => {
            m.remove(table);
            return { data: [{ id }], error: null };
          },
        }),
      }),
      insert: async () => ({ error: null }),
    }),
  }),
}));
import { handleAdminPanelCallback } from "@/lib/bot/admin";
const ctx = () =>
  ({
    from: { id: 8461877328 },
    chat: { id: 8461877328, type: "private" },
    callbackQuery: { message: { message_id: 77, chat: { id: 8461877328 } } },
    answerCallbackQuery: vi.fn(async () => {
      m.events.push("ack");
    }),
    api: {
      editMessageText: vi.fn(async () => {
        m.events.push("edit");
        return true;
      }),
    },
    reply: vi.fn(),
  }) as unknown as Context;
beforeEach(() => {
  vi.clearAllMocks();
  m.events.length = 0;
  m.services = 0;
  m.enabled = true;
});
it("acknowledges before sale mutation, toggles on/off, edits the same message", async () => {
  const c = ctx();
  await handleAdminPanelCallback(c, `admin:srvtg:${id}`, 7);
  expect(m.enabled).toBe(false);
  expect(m.events.indexOf("ack")).toBeLessThan(m.events.indexOf("update"));
  await handleAdminPanelCallback(c, `admin:srvtg:${id}`, 7);
  expect(m.enabled).toBe(true);
  expect(c.reply).not.toHaveBeenCalled();
});
it("blocks deletion of any server with registered services even at confirmation", async () => {
  m.services = 1;
  await handleAdminPanelCallback(ctx(), `admin:srvdelok:${id}`, 7);
  expect(m.remove).not.toHaveBeenCalled();
});
it("delete prompt saves nothing; confirmation deletes drafts then server", async () => {
  await handleAdminPanelCallback(ctx(), `admin:srvdel:${id}`, 7);
  expect(m.remove).not.toHaveBeenCalled();
  await handleAdminPanelCallback(ctx(), `admin:srvdelok:${id}`, 7);
  expect(m.remove.mock.calls.map((c) => c[0])).toEqual([
    "apexnet_purchase_drafts",
    "apexnet_servers",
  ]);
});
it("denies server writes to unauthorized Telegram senders", async () => {
  const c = ctx();
  Object.assign(c, { from: { id: 999 } });
  await handleAdminPanelCallback(c, `admin:srvtg:${id}`, 7);
  expect(m.update).not.toHaveBeenCalled();
});
