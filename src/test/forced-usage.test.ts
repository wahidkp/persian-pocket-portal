import { beforeEach, describe, expect, it, vi } from "vitest";
import { Bot } from "grammy";
import { registerBotHandlers } from "@/lib/bot/handlers";
import { mainKeyboard } from "@/lib/bot/keyboards";

const state = vi.hoisted(() => ({
  enabled: true,
  member: false,
  channels: 2,
  admin: false,
  verified: false,
  actions: 0,
  reads: 0,
  user: {
    id: 42,
    telegramId: "42",
    language: "fa",
    status: "active",
    balanceToman: 0,
    firstName: "Test",
  },
}));
vi.mock("@/lib/bot/repository", async (original) => ({
  ...(await original<typeof import("@/lib/bot/repository")>()),
  getUser: async () => state.user,
  getOrCreateUser: async () => ({ user: state.user, isNew: false }),
  userAcceptedTerms: async () => true,
  listUserServices: async () => {
    state.actions++;
    return [];
  },
}));
vi.mock("@/lib/bot/db.server", async (original) => ({
  ...(await original<typeof import("@/lib/bot/db.server")>()),
  adminDb: () => ({
    rpc: async () => ({ data: null, error: null }),
    from: (table: string) => {
      state.reads++;
      const data =
        table === "apexnet_forced_settings"
          ? { enabled: state.enabled }
          : table === "apexnet_forced_channels"
            ? Array.from({ length: state.channels }, (_, i) => ({
                id: `channel-${i}`,
                chat_id: -100 - i,
                username: `ApexNet${i}`,
                title: `Channel ${i}`,
                enabled: true,
                bot_is_admin: true,
                created_at: "2026-10-20T00:00:00Z",
              }))
            : state.verified
              ? { verified_at: new Date().toISOString() }
              : null;
      const query: Record<string, unknown> = {};
      for (const method of ["select", "eq", "order", "upsert"]) query[method] = () => query;
      query["maybeSingle"] = async () => ({ data, error: null });
      query["then"] = (resolve: (v: unknown) => void) => resolve({ data, error: null });
      return query;
    },
  }),
}));

vi.mock("@/lib/bot/admin-permissions", async (original) => ({
  ...(await original<typeof import("@/lib/bot/admin-permissions")>()),
  isActiveAdmin: async () => state.admin,
  // Keyboard bookkeeping for admins is not a membership read, so it stays out of state.reads.
  setAdminPanelOpen: async () => undefined,
}));

function setup() {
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
  const calls: { method: string; payload: Record<string, any> }[] = [];
  bot.api.config.use(async (_previous, method, payload) => {
    calls.push({ method, payload });
    return {
      ok: true,
      result:
        method === "getChatMember"
          ? { status: state.member ? "member" : "left" }
          : { message_id: 10, date: 1, chat: { id: 42, type: "private" } },
    } as never;
  });
  registerBotHandlers(bot);
  return { bot, calls };
}
const from = { id: 42, is_bot: false, first_name: "Test" };
const chat = { id: 42, type: "private" as const, first_name: "Test" };
const callback = (data: string) => ({
  update_id: 1,
  callback_query: {
    id: "tap",
    data,
    chat_instance: "42",
    from,
    message: { message_id: 10, date: 1, chat, text: "Previous" },
  },
});
const text = (value: string) => ({
  update_id: 2,
  message: {
    message_id: 1,
    date: 1,
    chat,
    from,
    text: value,
    ...(value === "/start"
      ? { entities: [{ type: "bot_command" as const, offset: 0, length: 6 }] }
      : {}),
  },
});

describe("mandatory membership usage dispatch", () => {
  beforeEach(() => {
    state.enabled = true;
    state.member = false;
    state.channels = 2;
    state.admin = false;
    state.verified = false;
    state.actions = 0;
    state.reads = 0;
    vi.stubEnv("ADMIN_TELEGRAM_ID", "");
    vi.stubEnv("ADMIN_TELEGRAM_IDS", "");
  });
  it("keeps /start welcome accessible without reading membership settings", async () => {
    const { bot, calls } = setup();
    await bot.handleUpdate(text("/start"));
    expect(state.reads).toBe(0);
    expect(state.actions).toBe(1);
    expect(calls.some((c) => c.method === "getChatMember")).toBe(false);
  });
  it("blocks bottom menu actions before their handler executes", async () => {
    const { bot, calls } = setup();
    await bot.handleUpdate(text("📦 سرویس‌های من"));
    expect(calls.filter((c) => c.method === "getChatMember")).toHaveLength(2);
    expect(state.actions).toBe(0);
  });
  it("blocks inline actions when only one of two required memberships is missing", async () => {
    const { bot, calls } = setup();
    bot.api.config.use(async (previous, method, payload, signal) =>
      method === "getChatMember" && "chat_id" in payload && payload.chat_id === -100
        ? ({ ok: true, result: { status: "member", user: from } } as never)
        : previous(method, payload, signal),
    );
    await bot.handleUpdate(callback("menu:home"));
    expect(state.actions).toBe(0);
    expect(calls.filter((c) => c.method === "answerCallbackQuery")).toHaveLength(1);
  });
  it("exempts admins from membership reads and checks", async () => {
    state.admin = true;
    vi.stubEnv("ADMIN_TELEGRAM_ID", "42");
    const { bot, calls } = setup();
    await bot.handleUpdate(callback("menu:home"));
    expect(state.reads).toBe(0);
    expect(calls.some((c) => c.method === "getChatMember")).toBe(false);
    expect(state.actions).toBe(1);
  });
  it("skips membership checks when disabled", async () => {
    state.enabled = false;
    const { bot, calls } = setup();
    await bot.handleUpdate(callback("menu:home"));
    expect(calls.some((c) => c.method === "getChatMember")).toBe(false);
    expect(state.actions).toBe(1);
  });
  it("skips membership checks when no required channels exist", async () => {
    state.channels = 0;
    const { bot, calls } = setup();
    await bot.handleUpdate(callback("menu:home"));
    expect(calls.some((c) => c.method === "getChatMember")).toBe(false);
    expect(state.actions).toBe(1);
  });
  it("allows members to execute their requested action", async () => {
    state.member = true;
    const { bot } = setup();
    await bot.handleUpdate(callback("menu:home"));
    expect(state.actions).toBe(1);
  });
  it("rechecks missing membership without executing the original action", async () => {
    const { bot, calls } = setup();
    await bot.handleUpdate(callback("fc:check"));
    expect(calls.filter((c) => c.method === "getChatMember")).toHaveLength(2);
    expect(calls.filter((c) => c.method === "answerCallbackQuery")).toHaveLength(1);
    expect(state.actions).toBe(0);
  });
  it("returns successful rechecks to the main keyboard without replaying any action", async () => {
    state.member = true;
    const { bot, calls } = setup();
    await bot.handleUpdate(callback("fc:check"));
    expect(calls.find((c) => c.method === "sendMessage")?.payload["reply_markup"]).toEqual(
      mainKeyboard("fa"),
    );
    expect(state.actions).toBe(0);
    expect(calls.filter((c) => c.method === "answerCallbackQuery")).toHaveLength(1);
  });
});
