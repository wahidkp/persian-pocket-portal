import { beforeEach, describe, expect, it, vi } from "vitest";
import { Api, Context } from "grammy";

const state = vi.hoisted(() => ({
  chatState: "admin:amaddinput",
  clear: vi.fn(),
  request: vi.fn(),
}));
vi.mock("@/lib/bot/repository", () => ({
  getUser: async (id: string) =>
    id === "8461877328"
      ? {
          id: 1,
          telegramId: id,
          language: "fa",
          chatState: state.chatState,
          chatStateExpiresAt: new Date(Date.now() + 60000),
        }
      : { id: 2, telegramId: id, firstName: "Wahid", language: "fa" },
  setChatState: state.clear,
}));
vi.mock("@/lib/bot/admin-permissions", () => ({
  ADMIN_SECTIONS: [],
  adminLanguage: async () => "fa",
  getAdminRecord: async () => null,
  requireAdmin: async (ctx: Context) =>
    ctx.from?.id === 8461877328 && ctx.chat?.type === "private"
      ? { telegram_id: "8461877328" }
      : null,
}));
vi.mock("@/lib/bot/db.server", () => ({
  unwrap: (result: { data: unknown }) => result.data,
  adminDb: () => ({
    from: () => ({
      select: () => ({
        eq: () => ({
          maybeSingle: async () => ({ data: { telegram_id: "7359249456" }, error: null }),
        }),
      }),
    }),
  }),
}));
import { handleAdminsCallback, handleAdminsInput } from "@/lib/bot/admin-management";

function context(callback = false) {
  const api = new Api("123:test");
  api.config.use(async (_prev, method, payload) => {
    state.request(method, payload);
    return {
      ok: true,
      result: { message_id: 20, chat: { id: 8461877328, type: "private" }, date: 0 },
    } as never;
  });
  const from = { id: 8461877328, is_bot: false, first_name: "Owner" };
  const message = {
    message_id: 10,
    date: 0,
    chat: { id: from.id, type: "private" as const, first_name: "Owner" },
    from,
    text: "7359249456",
  };
  return new Context(
    callback
      ? {
          update_id: 1,
          callback_query: {
            id: "query",
            from,
            chat_instance: "chat",
            message,
            data: "admin:amadd",
          },
        }
      : { update_id: 2, message },
    api,
    {
      id: 123,
      is_bot: true,
      first_name: "Bot",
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
  );
}
beforeEach(() => {
  state.request.mockClear();
  state.clear.mockClear();
  state.chatState = "admin:amaddinput";
});
describe("admin add numeric input", () => {
  it("responds after the add prompt without losing the real sender identity", async () => {
    await handleAdminsCallback(context(true), "admin:amadd");
    state.request.mockClear();
    await handleAdminsInput(context(), 1, "7359249456");
    expect(
      state.request.mock.calls.some(
        ([method, payload]) =>
          ["editMessageText", "sendMessage"].includes(method) &&
          payload.reply_markup?.inline_keyboard
            ?.flat()
            .some(
              (b: { callback_data: string }) =>
                b.callback_data === "admin:amnewsave:7359249456:full",
            ),
      ),
    ).toBe(true);
  });
});
