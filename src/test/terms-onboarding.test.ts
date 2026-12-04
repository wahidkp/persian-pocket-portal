import { beforeEach, describe, expect, it, vi } from "vitest";
import { Bot } from "grammy";
import { registerBotHandlers } from "@/lib/bot/handlers";

const state = vi.hoisted(() => ({
  accepted: false,
  isNew: true,
  events: [] as string[],
  user: { id: 42, telegramId: "42", language: "fa", status: "active" },
}));
vi.mock("@/lib/bot/repository", async (original) => ({
  ...(await original<typeof import("@/lib/bot/repository")>()),
  getUser: async () => {
    state.events.push("getUser");
    return state.user;
  },
  getOrCreateUser: async () => ({ user: state.user, isNew: state.isNew }),
  setLanguage: async () => state.user,
  userAcceptedTerms: async () => state.accepted,
  acceptTerms: async () => {
    state.events.push("acceptTerms");
    state.accepted = true;
  },
  listUserServices: async () => [],
  userHasUsedTrial: async () => false,
}));

function setup(editFailure?: string) {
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
  const calls: { method: string; payload: Record<string, unknown> }[] = [];
  bot.api.config.use(async (_previous, method, payload) => {
    state.events.push(method);
    calls.push({ method, payload: payload as Record<string, unknown> });
    if (method === "editMessageReplyMarkup") {
      return { ok: false, error_code: 400, description: "Bad Request: message can't be edited" };
    }
    if (editFailure && method === "editMessageText") {
      return { ok: false, error_code: 400, description: editFailure };
    }
    return {
      ok: true,
      result: { message_id: 10, date: 1, chat: { id: 42, type: "private" } },
    } as never;
  });
  registerBotHandlers(bot);
  return { bot, calls };
}

const languageUpdate = {
  update_id: 1,
  callback_query: {
    id: "lang",
    data: "language:fa",
    chat_instance: "42",
    from: { id: 42, is_bot: false, first_name: "Test" },
    message: {
      message_id: 10,
      date: 1,
      chat: { id: 42, type: "private" as const, first_name: "Test" },
      text: "language",
    },
  },
};

describe("mandatory terms delivery", () => {
  beforeEach(() => {
    state.accepted = false;
    state.isNew = true;
    state.events = [];
  });

  it("replaces language selection exactly once without sending another prompt", async () => {
    const { bot, calls } = setup();
    await bot.handleUpdate(languageUpdate);
    expect(calls.filter((call) => call.method === "editMessageText")).toHaveLength(1);
    expect(calls.filter((call) => call.method === "sendMessage")).toHaveLength(0);
  });

  it("does not resend terms when a repeated language callback edits unchanged content", async () => {
    const { bot, calls } = setup("Bad Request: message is not modified");
    await bot.handleUpdate(languageUpdate);
    expect(calls.filter((call) => call.method === "sendMessage")).toHaveLength(0);
  });

  it("sends only one replacement when the language message cannot be edited", async () => {
    const { bot, calls } = setup("Bad Request: message can't be edited");
    await bot.handleUpdate(languageUpdate);
    expect(calls.filter((call) => call.method === "sendMessage")).toHaveLength(2);
    expect(calls.filter((call) => call.method === "editMessageReplyMarkup")).toHaveLength(0);
  });

  it("removes old bottom buttons on start before language selection", async () => {
    const { bot, calls } = setup();
    await bot.handleUpdate({
      update_id: 2,
      message: {
        message_id: 1,
        date: 1,
        chat: { id: 42, type: "private", first_name: "Test" },
        from: { id: 42, is_bot: false, first_name: "Test" },
        text: "/start",
        entities: [{ type: "bot_command", offset: 0, length: 6 }],
      },
    });
    const sent = calls.filter((call) => call.method === "sendMessage");
    expect(sent).toHaveLength(2);
    expect(sent[0]?.payload["reply_markup"]).toEqual({ remove_keyboard: true });
  });

  it("delivers terms on start without attempting to edit a reply-keyboard message", async () => {
    state.isNew = false;
    const { bot, calls } = setup();
    await bot.handleUpdate({
      update_id: 3,
      message: {
        message_id: 1,
        date: 1,
        chat: { id: 42, type: "private", first_name: "Test" },
        from: { id: 42, is_bot: false, first_name: "Test" },
        text: "/start",
        entities: [{ type: "bot_command", offset: 0, length: 6 }],
      },
    });
    expect(calls.map((call) => call.method)).toEqual([
      "sendMessage",
      "deleteMessage",
      "sendMessage",
    ]);
  });

  it("skips the API edit entirely when terms and actions are already identical", async () => {
    const { bot, calls } = setup();
    await bot.handleUpdate(languageUpdate);
    const edit = calls.find((call) => call.method === "editMessageText");
    const text = edit?.payload["text"];
    if (typeof text !== "string") throw new Error("Missing terms edit");
    calls.length = 0;
    await bot.handleUpdate({
      ...languageUpdate,
      update_id: 4,
      callback_query: {
        ...languageUpdate.callback_query,
        message: {
          ...languageUpdate.callback_query.message,
          text: text.replace(/<\/?b>/g, ""),
          reply_markup: {
            inline_keyboard: [[{ text: "✅ قوانین را می‌پذیرم", callback_data: "terms:accept" }]],
          },
        },
      },
    });
    expect(calls.map((call) => call.method)).toEqual(["answerCallbackQuery"]);
  });

  it("acknowledges acceptance before reading or saving and delivers welcome after saving", async () => {
    const { bot, calls } = setup();
    await bot.handleUpdate({
      ...languageUpdate,
      callback_query: {
        ...languageUpdate.callback_query,
        data: "terms:accept",
      },
    });
    expect(state.events.slice(0, 4)).toEqual([
      "answerCallbackQuery",
      "getUser",
      "acceptTerms",
      "deleteMessage",
    ]);
    expect(state.accepted).toBe(true);
    expect(calls.filter((call) => call.method === "answerCallbackQuery")).toHaveLength(1);
    expect(calls.filter((call) => call.method === "sendMessage")).toHaveLength(1);
    expect(state.events.indexOf("sendMessage")).toBeGreaterThan(
      state.events.indexOf("acceptTerms"),
    );
  });
});
