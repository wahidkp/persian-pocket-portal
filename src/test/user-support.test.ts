import { beforeEach, describe, expect, it, vi } from "vitest";
import { Bot } from "grammy";
import { registerBotHandlers } from "@/lib/bot/handlers";
import { handleTicketUserCallback, handleTicketFollowupText } from "@/lib/bot/admin";
import {
  supportPageRows,
  supportTerminal,
  validSupportDescription,
  supportEscape,
  supportType,
  supportWhen,
} from "@/lib/bot/support";

const state = vi.hoisted(() => ({
  user: {
    id: 42,
    telegramId: "42",
    language: "fa",
    status: "active",
    chatState: null as string | null,
    chatStateExpiresAt: null as Date | null,
  },
  ticket: {
    id: "12345678-abcd-4000-8000-123456789012",
    user_id: 42,
    subject: "مشکل اتصال",
    description: "The connection fails on my phone",
    status: "open",
    created_at: "2026-10-20T07:00:00Z",
    updated_at: "2026-10-20T07:00:00Z",
  },
  writes: [] as { patch: Record<string, unknown>; filters: unknown[][] }[],
  creates: 0,
  replyAudit: false,
}));
vi.mock("@/lib/bot/forced", async (original) => ({
  ...(await original<typeof import("@/lib/bot/forced")>()),
  forcedUsageGuard: async () => false,
}));
vi.mock("@/lib/bot/repository", async (original) => ({
  ...(await original<typeof import("@/lib/bot/repository")>()),
  getUser: async () => state.user,
  userAcceptedTerms: async () => true,
  countUserOpenTickets: async () => 1,
  listUserTickets: async () => [
    {
      id: state.ticket.id,
      userId: state.ticket.user_id,
      subject: state.ticket.subject,
      description: state.ticket.description,
      status: state.ticket.status,
      createdAt: new Date(state.ticket.created_at),
      updatedAt: new Date(state.ticket.updated_at),
    },
  ],
  setChatState: async (_id: number, value: string | null) => {
    state.user.chatState = value;
    state.user.chatStateExpiresAt = value ? new Date(Date.now() + 30 * 60000) : null;
  },
  createSupportTicket: async (id: number, subject: string, description: string) => {
    state.creates++;
    state.ticket.user_id = id;
    state.ticket.subject = subject;
    state.ticket.description = description;
    return {
      id: state.ticket.id,
      userId: id,
      subject,
      description,
      createdAt: new Date(state.ticket.created_at),
    };
  },
}));
vi.mock("@/lib/bot/db.server", async (original) => ({
  ...(await original<typeof import("@/lib/bot/db.server")>()),
  adminDb: () => ({
    from: () => {
      const filters: unknown[][] = [];
      let patch: Record<string, unknown> | undefined;
      const query: Record<string, unknown> = {};
      for (const method of ["select", "eq", "not", "order", "limit"])
        query[method] = (...args: unknown[]) => {
          filters.push([method, ...args]);
          return query;
        };
      query["update"] = (value: Record<string, unknown>) => {
        patch = value;
        return query;
      };
      const result = () => {
        if (patch) {
          state.writes.push({ patch, filters });
          Object.assign(state.ticket, patch);
        }
        return { data: state.ticket, error: null };
      };
      query["maybeSingle"] = async () => result();
      query["then"] = (resolve: (value: unknown) => void) => resolve(result());
      return query;
    },
  }),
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
      result: { message_id: 10, date: 1, chat: { id: 42, type: "private" } },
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
  message: { message_id: 1, date: 1, chat, from, text: value },
});

describe("support rules and actual bot dispatch", () => {
  beforeEach(() => {
    state.user.chatState = null;
    state.user.chatStateExpiresAt = null;
    state.ticket.user_id = 42;
    state.ticket.status = "open";
    state.ticket.description = "The connection fails on my phone";
    state.writes = [];
    state.creates = 0;
  });
  it("accepts the existing inclusive 10–3000 character limits", () => {
    expect(validSupportDescription("a".repeat(9))).toBe(false);
    expect(validSupportDescription("a".repeat(10))).toBe(true);
    expect(validSupportDescription("a".repeat(3000))).toBe(true);
    expect(validSupportDescription("a".repeat(3001))).toBe(false);
  });
  it("shows eight requests per page without changing order", () => {
    const rows = Array.from({ length: 10 }, (_, i) => i);
    expect(supportPageRows(rows, 0)).toEqual({
      page: 0,
      rows: [0, 1, 2, 3, 4, 5, 6, 7],
      hasPrevious: false,
      hasNext: true,
    });
    expect(supportPageRows(rows, 1)).toEqual({
      page: 1,
      rows: [8, 9],
      hasPrevious: true,
      hasNext: false,
    });
  });
  it("escapes supplied text before HTML delivery", () => {
    expect(supportEscape("<a>&hello</a>")).toBe("&lt;a&gt;&amp;hello&lt;/a&gt;");
  });
  it("keeps closed and resolved distinct from active statuses", () => {
    expect(supportTerminal("closed")).toBe(true);
    expect(supportTerminal("resolved")).toBe(true);
    expect(supportTerminal("waiting_user")).toBe(false);
  });
  it("uses a real Jalali date and Tehran time", () => {
    expect(supportWhen(new Date("2026-10-20T07:55:00Z"), "fa")).toBe("۱۴۰۵/۰۷/۲۸ - ۱۱:۲۵");
  });
  it("normalizes stored problem types without altering stored subjects", () => {
    expect(supportType("مشکل اتصال", "fa")).toBe("اتصال");
    expect(supportType("Payment issue", "fa")).toBe("پرداخت");
  });
  it("runs support → type → validation retry → creation → own detail → resolution", async () => {
    const { bot, calls } = setup();
    await bot.handleUpdate(callback("menu:support"));
    await bot.handleUpdate(callback("support:subject:connection"));
    expect(state.user.chatState).toBe("support:description:connection");
    const expiry = state.user.chatStateExpiresAt?.getTime();
    await bot.handleUpdate(text("short"));
    expect(state.creates).toBe(0);
    expect(state.user.chatStateExpiresAt?.getTime()).toBe(expiry);
    await bot.handleUpdate(text("My phone cannot connect to the service"));
    expect(state.creates).toBe(1);
    expect(state.user.chatState).toBeNull();
    await bot.handleUpdate(callback("menu:tickets"));
    await bot.handleUpdate(callback(`ticket:view:${state.ticket.id}`));
    expect(state.writes).toHaveLength(0);
    await bot.handleUpdate(callback(`ticket:resolve:${state.ticket.id}`));
    expect(state.ticket.status).toBe("resolved");
    expect(state.writes[0]?.filters).toContainEqual(["eq", "user_id", 42]);
    expect(state.writes[0]?.filters).toContainEqual(["not", "status", "in", "(resolved,closed)"]);
    expect(calls.some((call) => call.method === "editMessageText")).toBe(true);
  });
  it("rejects viewing, replying to and resolving another user's ticket", async () => {
    state.ticket.user_id = 99;
    const { bot } = setup();
    for (const action of ["view", "followup", "resolve"])
      await bot.handleUpdate(callback(`ticket:${action}:${state.ticket.id}`));
    expect(state.writes).toHaveLength(0);
    expect(state.user.chatState).toBeNull();
  });
  it("does not resolve an already resolved or closed ticket again", async () => {
    const { bot } = setup();
    for (const status of ["resolved", "closed"]) {
      state.ticket.status = status;
      await bot.handleUpdate(callback(`ticket:resolve:${state.ticket.id}`));
    }
    expect(state.writes).toHaveLength(0);
  });
  it("preserves the old follow-up callback and reopens resolved tickets", async () => {
    state.ticket.status = "resolved";
    const { bot } = setup();
    await bot.handleUpdate(callback(`ticket:followup:${state.ticket.id}`));
    expect(state.user.chatState).toBe(`support:followup:${state.ticket.id}`);
    await bot.handleUpdate(text("The issue still persists"));
    expect(state.ticket.status).toBe("open");
    expect(state.writes[0]?.filters).toContainEqual(["eq", "user_id", 42]);
    expect(state.ticket.description).toContain("The issue still persists");
  });
});
