import { beforeEach, describe, expect, it, vi } from "vitest";
import { Bot } from "grammy";
import { cleanTrialServiceName, registerBotHandlers } from "@/lib/bot/handlers";
import { useTwoColumnKeyboards } from "@/lib/bot/keyboard-layout";
import { accountKeyboard, guideKeyboard, trialUnavailableKeyboard } from "@/lib/bot/keyboards";
import { supportContactKeyboard } from "@/lib/bot/support-contact";
import { messages } from "@/lib/bot/messages";

const LINK = "https://sub.example.com/sub/verified-id";
const state = vi.hoisted(() => ({
  completed: vi.fn(),
  saved: [] as Record<string, unknown>[],
  chatState: null as string | null,
  enabled: true,
  used: false,
  server: {
    id: "trial-server",
    location: "هند",
    flag: "🇮🇳",
    enabled: true,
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
vi.mock("@/lib/bot/forced", async (original) => ({
  ...(await original<typeof import("@/lib/bot/forced")>()),
  forcedUsageGuard: async () => false,
}));
vi.mock("@/lib/bot/admin-permissions", async (original) => ({
  ...(await original<typeof import("@/lib/bot/admin-permissions")>()),
  isAdminId: async () => false,
}));
vi.mock("@/lib/bot/repository", async (original) => ({
  ...(await original<typeof import("@/lib/bot/repository")>()),
  getUser: async () => ({
    id: 2,
    telegramId: "2",
    firstName: "Ali",
    lastName: null,
    balanceToman: 100_000,
    language: "fa",
    status: "active",
    chatState: state.chatState,
    chatStateExpiresAt: new Date(Date.now() + 60_000),
  }),
  userAcceptedTerms: async () => true,
  listUserServices: async () => [],
  setChatState: async (_id: number, value: string | null) => {
    state.chatState = value;
  },
  getTrialSettings: async () => ({
    serverId: "trial-server",
    enabled: state.enabled,
    volumeGb: 0.2,
    durationDays: 1,
  }),
  getServer: async () => state.server,
  setServerHealth: async () => {},
  userHasUsedTrial: async () => state.used,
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
      return { subscriptionLink: LINK, subId: "verified-id" };
    }
  },
}));
vi.mock("@/lib/bot/db.server", async (original) => ({
  ...(await original<typeof import("@/lib/bot/db.server")>()),
  adminDb: () => ({
    from: () => ({
      update: (values: Record<string, unknown>) => {
        state.saved.push(values);
        return { eq: async () => ({ error: null }) };
      },
    }),
  }),
}));

type Button = { text: string; callback_data?: string };
type Sent = {
  method: string;
  text: string;
  inline: Button[][] | undefined;
  keyboard: Button[][] | undefined;
};

function makeBot() {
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
  const sent: Sent[] = [];
  bot.api.config.use(async (_previous, method, payload) => {
    const p = payload as {
      text?: string;
      reply_markup?: { inline_keyboard?: Button[][]; keyboard?: Button[][] };
    };
    sent.push({
      method,
      text: p.text ?? "",
      inline: p.reply_markup?.inline_keyboard,
      keyboard: p.reply_markup?.keyboard,
    });
    return {
      ok: true,
      result: { message_id: 1, chat: { id: 2, type: "private" }, date: 1 },
    } as never;
  });
  // Same button layout the live bot applies before sending.
  useTwoColumnKeyboards(bot.api);
  registerBotHandlers(bot);
  const from = { id: 2, is_bot: false, first_name: "Ali" };
  const chat = { id: 2, type: "private" as const, first_name: "Ali" };
  let n = 0;
  return {
    sent,
    tap: (data: string) =>
      bot.handleUpdate({
        update_id: ++n,
        callback_query: {
          id: String(n),
          data,
          from,
          chat_instance: "c",
          message: { message_id: 1, date: 1, chat, text: "x" },
        },
      }),
    say: (text: string) =>
      bot.handleUpdate({
        update_id: ++n,
        message: { message_id: 10 + n, date: 1, chat, from, text },
      }),
  };
}

const labels = (rows: Button[][] | undefined) => rows?.map((r) => r.map((b) => b.text));
const shown = (sent: Sent[]) =>
  sent.filter((s) => s.method === "sendMessage" || s.method === "editMessageText");

describe("free test flow", () => {
  beforeEach(() => {
    state.completed.mockClear();
    state.saved.length = 0;
    state.chatState = null;
    state.enabled = true;
    state.used = false;
  });

  it("strips the suggestion emoji from the chosen name", () => {
    expect(cleanTrialServiceName("👤 Ali")).toBe("Ali");
    expect(cleanTrialServiceName("⚡ ApexNet Test")).toBe("ApexNet Test");
    expect(cleanTrialServiceName("  سرویس من ")).toBe("سرویس من");
  });

  it.each([
    ["trial", trialUnavailableKeyboard("fa"), "trial:name"],
    ["guide", guideKeyboard("fa"), "buy:volume"],
    ["support", supportContactKeyboard("fa", "apexnet_admin"), "support:followup:1"],
    ["account", accountKeyboard("fa"), "cpay:amount"],
  ])(
    "%s main menu button clears active state and renders the welcome menu",
    async (_screen, keyboard, activeState) => {
      state.chatState = activeState;
      const button = keyboard.inline_keyboard.at(-1)?.[0];
      if (button === undefined || !("callback_data" in button)) {
        throw new Error("Missing main menu callback");
      }
      expect(button.callback_data).toBe("menu:home");
      const bot = makeBot();
      await bot.tap(button.callback_data);
      expect(state.chatState).toBeNull();
      const last = shown(bot.sent).at(-1);
      expect(last?.text).toContain(messages.fa.welcomeTitle);
      expect(labels(last?.keyboard)).toEqual([
        ["🛒 خرید سرویس", "📦 سرویس‌های من"],
        ["🧪 تست رایگان", "💳 کیف پول"],
        ["📱 راهنمای اتصال", "🎁 دعوت دوستان"],
        ["💬 پشتیبانی", "👤 حساب کاربری"],
      ]);
    },
  );

  it("shows the disabled notice with buy and support side by side", async () => {
    state.enabled = false;
    const bot = makeBot();
    await bot.say("🧪 تست رایگان");
    const last = shown(bot.sent).at(-1);
    expect(last?.text).toContain("❌ سرویس آزمایشی در حال حاضر غیرفعال است.");
    expect(labels(last?.inline)).toEqual([["🛒 خرید سرویس", "💬 پشتیبانی"], ["🔙 منوی اصلی"]]);
  });

  it("tells a user who already claimed that the test was used", async () => {
    state.used = true;
    const bot = makeBot();
    await bot.say("🧪 تست رایگان");
    const last = shown(bot.sent).at(-1);
    expect(last?.text).toContain("⚠️ شما قبلاً از تست رایگان استفاده کرده‌اید.");
    expect(labels(last?.inline)).toEqual([["🛒 خرید سرویس", "💬 پشتیبانی"], ["🔙 منوی اصلی"]]);
  });

  it("asks for confirmation without any server choice", async () => {
    const bot = makeBot();
    await bot.say("🧪 تست رایگان");
    const last = shown(bot.sent).at(-1);
    expect(last?.text).toContain("📦 حجم هدیه:");
    expect(last?.text).toContain("⏳ مدت اعتبار:");
    expect(last?.text).not.toContain("هند");
    expect(labels(last?.inline)).toEqual([["✅ تایید و دریافت", "❌ انصراف"]]);
  });

  it("asks for a name after confirm and goes back to the main menu on «بازگشت»", async () => {
    const bot = makeBot();
    await bot.tap("trial:confirm");
    expect(state.chatState).toBe("trial:name");
    expect(labels(shown(bot.sent).at(-1)?.keyboard)).toEqual([
      ["👤 Ali", "⚡ ApexNet Test"],
      ["🔙 بازگشت"],
    ]);
    await bot.say("🔙 بازگشت");
    expect(state.chatState).toBeNull();
    expect(state.completed).not.toHaveBeenCalled();
  });

  it("creates the service with the chosen name and never sends the config link", async () => {
    const bot = makeBot();
    await bot.tap("trial:confirm");
    const before = bot.sent.length;
    await bot.say("⚡ ApexNet Test");
    expect(state.completed).toHaveBeenCalledOnce();
    expect(state.chatState).toBeNull();
    expect(state.saved.at(-1)?.["display_name"]).toBe("ApexNet Test");
    const after = bot.sent.slice(before);
    expect(after.some((s) => s.method === "sendPhoto")).toBe(false);
    expect(after.some((s) => s.text.includes(LINK))).toBe(false);
    const delivery = shown(after);
    expect(delivery[0]?.keyboard?.length).toBe(4);
    const final = delivery.at(-1);
    expect(final?.text).toContain("🏷 نام سرویس: ApexNet Test");
    expect(final?.text).toContain("🌐 سرور: هند 🇮🇳");
    expect(labels(final?.inline)).toEqual([
      ["📦 سرویس‌های من"],
      ["🛒 خرید سرویس", "📱 راهنمای اتصال"],
    ]);
  });
});
