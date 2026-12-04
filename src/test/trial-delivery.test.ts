import { describe, expect, it, vi } from "vitest";
import { Bot } from "grammy";
import { registerBotHandlers } from "@/lib/bot/handlers";

const state = vi.hoisted(() => ({
  completed: vi.fn(),
  server: {
    id: "trial-server",
    location: "هند",
    flag: "🇮🇳",
    panelUrl: "https://panel.example.com",
  },
  reservation: {
    serviceId: "trial-service",
    volumeGb: 0.2,
    durationDays: 1,
    clientUuid: "trial-client",
    clientEmail: "AX-123456",
    publicId: "AX-123456",
  },
}));
vi.mock("@/lib/bot/repository", async (original) => ({
  ...(await original<typeof import("@/lib/bot/repository")>()),
  getUser: async () => ({ id: 2, language: "fa", status: "active" }),
  userAcceptedTerms: async () => true,
  getTrialSettings: async () => ({ serverId: "trial-server" }),
  getServer: async () => state.server,
  setServerHealth: async () => {},
  userHasUsedTrial: async () => true,
}));
vi.mock("@/lib/bot/purchase", async (original) => ({
  ...(await original<typeof import("@/lib/bot/purchase")>()),
  reserveTrial: async () => ({ ...state.reservation, server: state.server }),
  completeTrial: state.completed,
}));
vi.mock("@/lib/bot/three-x-ui", async (original) => ({
  ...(await original<typeof import("@/lib/bot/three-x-ui")>()),
  ThreeXUIClient: class {
    async testConnection() {
      return true;
    }
    async provision() {
      return { subscriptionLink: "https://sub.example.com/sub/verified-id", subId: "verified-id" };
    }
  },
}));
vi.mock("@/lib/bot/db.server", async (original) => ({
  ...(await original<typeof import("@/lib/bot/db.server")>()),
  adminDb: () => ({ from: () => ({ update: () => ({ eq: async () => ({ error: null }) }) }) }),
}));

describe("trial delivery sequence", () => {
  it("delivers the QR before the only inline purchase actions", async () => {
    const bot = new Bot("123456:test", {
      botInfo: {
        id: 123456,
        is_bot: true,
        first_name: "Test",
        username: "test_bot",
        can_join_groups: false,
        can_read_all_group_messages: false,
        supports_inline_queries: false,
        can_connect_to_business: false,
        has_main_web_app: false,
        has_topics_enabled: false,
        allows_users_to_create_topics: false,
        can_manage_bots: false,
        supports_guest_queries: false,
        needs_inline_query_location: false,
        has_topic_sidebar: false,
        supports_join_request_queries: false,
      },
    });
    const sent: { method: string; inline: boolean; hasLink: boolean }[] = [];
    bot.api.config.use(async (_previous, method, payload) => {
      const p = payload as { reply_markup?: { inline_keyboard?: unknown }; text?: string };
      sent.push({
        method,
        inline: Boolean(p.reply_markup?.inline_keyboard),
        hasLink: Boolean(p.text?.includes("https://sub.example.com/sub/verified-id")),
      });
      return {
        ok: true,
        result: { message_id: 1, chat: { id: 2, type: "private" }, date: 1 },
      } as never;
    });
    registerBotHandlers(bot);
    await bot.handleUpdate({
      update_id: 1,
      callback_query: {
        id: "trial",
        data: "trial:claim",
        from: { id: 2, is_bot: false, first_name: "Trial" },
        chat_instance: "trial",
        message: {
          message_id: 1,
          date: 1,
          chat: { id: 2, type: "private", first_name: "Trial" },
          text: "trial",
        },
      },
    });
    expect(state.completed).toHaveBeenCalledOnce();
    const delivery = sent
      .filter((s) => s.method === "sendMessage" || s.method === "sendPhoto")
      .slice(-4);
    expect(delivery.map((s) => s.method)).toEqual([
      "sendMessage",
      "sendMessage",
      "sendPhoto",
      "sendMessage",
    ]);
    expect(delivery.map((s) => s.inline)).toEqual([false, false, false, true]);
    expect(delivery[1]?.hasLink).toBe(true);
  });
});
