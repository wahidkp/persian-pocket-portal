import { beforeEach, describe, expect, it, vi } from "vitest";
import { Bot } from "grammy";
import { registerBotHandlers } from "@/lib/bot/handlers";
import { messages } from "@/lib/bot/messages";

const state = vi.hoisted(() => ({
  draft: {
    step: "days",
    serverId: "server-1",
    volumeGb: 10,
    durationDays: 30,
    discountCode: null as string | null,
    expiresAt: new Date(Date.now() + 3600000),
  },
  user: {
    id: 42,
    telegramId: "42",
    language: "fa",
    status: "active",
    chatState: null,
    balanceToman: 50000,
  },
}));
vi.mock("@/lib/bot/forced", async (original) => ({
  ...(await original<typeof import("@/lib/bot/forced")>()),
  forcedUsageGuard: async () => false,
}));
vi.mock("@/lib/bot/admin", async (original) => ({
  ...(await original<typeof import("@/lib/bot/admin")>()),
  isAdminId: async () => false,
}));
vi.mock("@/lib/bot/repository", async (original) => ({
  ...(await original<typeof import("@/lib/bot/repository")>()),
  getUser: async () => state.user,
  getUserById: async () => state.user,
  userAcceptedTerms: async () => true,
  getPurchaseDraft: async () => state.draft,
  setPurchaseDraft: async (_id: number, patch: object) => Object.assign(state.draft, patch),
  getServer: async () => ({
    id: "server-1",
    name: "Apex & One",
    location: "Germany",
    flag: "🇩🇪",
    enabled: true,
    healthStatus: "healthy",
    pricePerGbDayToman: 10,
  }),
  validateDiscountCode: async () => ({
    ok: true,
    discountCode: { id: "discount-1", code: "APEX20", discountType: "percent", discountValue: 20 },
    discountAmountToman: 600,
    finalAmountToman: 2400,
  }),
}));

async function selectDuration() {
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
  bot.api.config.use(
    async () =>
      ({
        ok: true,
        result: { message_id: 10, date: 1, chat: { id: 42, type: "private" } },
      }) as never,
  );
  registerBotHandlers(bot);
  await bot.handleUpdate({
    update_id: 1,
    callback_query: {
      id: "tap",
      data: "buy:days:30",
      chat_instance: "42",
      from: { id: 42, is_bot: false, first_name: "Test" },
      message: {
        message_id: 10,
        date: 1,
        chat: { id: 42, type: "private", first_name: "Test" },
        text: "Previous",
      },
    },
  });
}

describe("purchase review duration formatting", () => {
  beforeEach(() => {
    state.draft.step = "days";
    state.draft.discountCode = null;
    vi.restoreAllMocks();
  });
  it("passes ۳۰ روز for a real 30-day selection without a discount", async () => {
    const review = vi.spyOn(messages.fa, "review");
    await selectDuration();
    expect(review.mock.calls[0]?.[2]).toBe("۳۰ روز");
    expect(state.draft.durationDays).toBe(30);
  });
  it("passes the same Persian 30-day duration when a discount is present", async () => {
    state.draft.discountCode = "APEX20";
    const review = vi.spyOn(messages.fa, "reviewWithDiscount");
    await selectDuration();
    expect(review.mock.calls[0]?.[2]).toBe("۳۰ روز");
    expect(state.draft.durationDays).toBe(30);
  });
  it("marks the order as short of funds when the wallet is below the final price", async () => {
    state.user.balanceToman = 2999;
    const review = vi.spyOn(messages.fa, "review");
    await selectDuration();
    expect(review.mock.calls[0]?.[3]).toBe("۳٬۰۰۰ تومان");
    expect(review.mock.calls[0]?.[5]).toBe(false);
    state.user.balanceToman = 3000;
    state.draft.step = "days";
    await selectDuration();
    expect(review.mock.calls[1]?.[5]).toBe(true);
    state.user.balanceToman = 50000;
  });
});
