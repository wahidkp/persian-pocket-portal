import { beforeEach, describe, expect, it, vi } from "vitest";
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

import { handleAdminPanelCallback, handleAdminText } from "@/lib/bot/admin";
import type { User } from "@/lib/bot/db.server";

const state = vi.hoisted(() => ({
  tickets: [] as Record<string, any>[],
  reads: [] as string[],
  audits: [] as Record<string, any>[],
  chatState: null as string | null,
  expires: null as Date | null,
  delivery: true,
  calls: 0,
}));
vi.mock("@/lib/bot/repository", async (original) => ({
  ...(await original<typeof import("@/lib/bot/repository")>()),
  setChatState: async (_id: number, value: string | null) => {
    state.chatState = value;
    state.expires = value ? new Date(Date.now() + 30 * 60000) : null;
  },
}));
vi.mock("@/lib/bot/db.server", async (original) => ({
  ...(await original<typeof import("@/lib/bot/db.server")>()),
  adminDb: () => ({
    from: (table: string) => {
      state.calls++;
      const filters: Array<[string, string, unknown]> = [];
      let patch: Record<string, unknown> | undefined;
      let descending = false,
        limit = Infinity,
        start = 0,
        end = Infinity,
        head = false;
      const query: Record<string, any> = {};
      query["select"] = (_columns: string, options?: { head?: boolean }) => {
        head = options?.head ?? false;
        return query;
      };
      for (const method of ["eq", "neq", "in"])
        query[method] = (field: string, value: unknown) => {
          filters.push([method, field, value]);
          return query;
        };
      query["order"] = (_field: string, options: { ascending: boolean }) => {
        descending = !options.ascending;
        return query;
      };
      query["limit"] = (n: number) => {
        limit = n;
        return query;
      };
      query["range"] = (a: number, b: number) => {
        start = a;
        end = b;
        return query;
      };
      query["update"] = (value: Record<string, unknown>) => {
        patch = value;
        return query;
      };
      query["insert"] = async (value: Record<string, unknown>) => {
        state.audits.push(value);
        return { error: null };
      };
      const result = (single = false) => {
        let rows =
          table === "apexnet_support_tickets"
            ? state.tickets
            : table === "apexnet_users"
              ? [
                  {
                    id: 42,
                    telegram_id: "42",
                    first_name: "علی",
                    last_name: "رضایی",
                    language: "fa",
                    created_at: "2026-10-20T00:00:00Z",
                    updated_at: "2026-10-20T00:00:00Z",
                  },
                ]
              : [];
        if (table === "apexnet_users")
          rows.push({ id: 1, telegram_id: "8461877328", first_name: "Owner", language: "fa" });
        rows = rows.filter((row) =>
          filters.every(([method, field, value]) =>
            method === "eq"
              ? row[field] === value
              : method === "neq"
                ? row[field] !== value
                : Array.isArray(value) && value.includes(row[field]),
          ),
        );
        const count = rows.length;
        rows = [...rows]
          .sort(
            (a, b) =>
              String(a["created_at"]).localeCompare(String(b["created_at"])) *
              (descending ? -1 : 1),
          )
          .slice(start, Math.min(end + 1, start + limit));
        if (patch) rows.forEach((row) => Object.assign(row, patch));
        if (single && table === "apexnet_support_tickets" && rows[0])
          state.reads.push(rows[0]["id"]);
        return { data: head ? null : single ? (rows[0] ?? null) : rows, count, error: null };
      };
      query["maybeSingle"] = async () => result(true);
      query["then"] = (resolve: (value: unknown) => void) => resolve(result());
      return query;
    },
  }),
}));
const first = "12345678-abcd-4000-8000-123456789012";
const second = "22345678-abcd-4000-8000-123456789012";
function context(handled?: string) {
  const output: string[] = [];
  const ctx = {
    from: { id: 8461877328 },
    callbackQuery: handled
      ? {
          message: {
            reply_markup: {
              inline_keyboard: [[{ text: "ticket", callback_data: `admin:t:${handled}` }]],
            },
          },
        }
      : undefined,
    reply: vi.fn(async (text: string) => {
      output.push(text);
      return {};
    }),
    api: {
      sendMessage: vi.fn(async () => {
        if (!state.delivery) throw new Error("blocked");
        return {};
      }),
    },
  } as unknown as Context;
  return { ctx, output };
}
const admin = () =>
  ({
    id: 1,
    telegramId: "8461877328",
    chatState: state.chatState,
    chatStateExpiresAt: state.expires,
  }) as User;
beforeEach(() => {
  state.tickets = [first, second].map((id, i) => ({
    id,
    user_id: 42,
    subject: "connection",
    description: "First message\n\n[کاربر - ۱۴۰۵/۰۷/۲۸ - ۱۱:۰۰]: Latest user message",
    status: "open",
    priority: "normal",
    created_at: `2026-10-0${i + 1}T00:00:00Z`,
    updated_at: "2026-10-20T00:00:00Z",
  }));
  state.reads = [];
  state.audits = [];
  state.chatState = null;
  state.expires = null;
  state.delivery = true;
  state.calls = 0;
});
describe("admin support behavior", () => {
  it("denies non-admin callbacks before any ticket reads", async () => {
    const { ctx } = context();
    Object.assign(ctx, { from: { id: 42 } });
    await handleAdminPanelCallback(ctx, "admin:tnext", 42);
    expect(state.calls).toBe(0);
  });
  it("opens the oldest open ticket and excludes the just-handled ticket", async () => {
    await handleAdminPanelCallback(context().ctx, "admin:tnext", 1);
    expect(state.reads.at(-1)).toBe(first);
    state.reads = [];
    await handleAdminPanelCallback(context(first).ctx, "admin:tnext", 1);
    expect(state.reads).toEqual([second, second]);
  });
  it("returns home without opening the excluded ticket when no other open ticket exists", async () => {
    state.tickets = state.tickets.slice(0, 1);
    await handleAdminPanelCallback(context(first).ctx, "admin:tnext", 1);
    expect(state.reads).toEqual([]);
  });
  it("preserves the 30-minute reply expiry and keeps empty replies retryable", async () => {
    const { ctx } = context();
    const now = Date.now();
    await handleAdminPanelCallback(ctx, `admin:treply:${first}`, 1);
    expect(state.chatState).toBe(`admin:treply:${first}`);
    expect((state.expires?.getTime() ?? 0) - now).toBeGreaterThanOrEqual(30 * 60000);
    expect((state.expires?.getTime() ?? 0) - now).toBeLessThan(30 * 60000 + 1000);
    const expiry = state.expires;
    await handleAdminText(ctx, admin(), "   ");
    expect(state.chatState).toBe(`admin:treply:${first}`);
    expect(state.expires).toBe(expiry);
    expect(state.tickets[0]?.["status"]).toBe("open");
  });
  it("runs reply then next through the real admin handlers", async () => {
    const { ctx, output } = context();
    await handleAdminPanelCallback(ctx, `admin:treply:${first}`, 1);
    await handleAdminText(ctx, admin(), "Reply <text>");
    expect(state.tickets[0]?.["status"]).toBe("waiting_user");
    expect(state.audits.map((row) => row["action"])).toEqual(["ticket_reply"]);
    expect(state.chatState).toBeNull();
    await handleAdminPanelCallback(context(first).ctx, "admin:tnext", 1);
    expect(state.reads.at(-1)).toBe(second);
    console.log(output.join("\n\n"));
  });
  it("does not update or audit a reply when delivery fails", async () => {
    const { ctx } = context();
    state.delivery = false;
    await handleAdminPanelCallback(ctx, `admin:treply:${first}`, 1);
    await handleAdminText(ctx, admin(), "Reply");
    expect(state.tickets[0]?.["status"]).toBe("open");
    expect(state.audits).toEqual([]);
  });
  it("keeps empty notes active and saves valid notes only in the existing audit", async () => {
    const { ctx } = context();
    await handleAdminPanelCallback(ctx, `admin:tnote:${first}`, 1);
    await handleAdminText(ctx, admin(), "");
    expect(state.chatState).toBe(`admin:tnote:${first}`);
    await handleAdminText(ctx, admin(), "Internal <note>");
    expect(state.audits[0]?.["details"]).toEqual({ note: "Internal <note>" });
    expect(state.tickets[0]?.["description"]).not.toContain("Internal");
    expect(ctx.api.sendMessage).not.toHaveBeenCalled();
  });
  it("retains legacy closed status and urgent priority operations and their audits", async () => {
    const { ctx } = context();
    await handleAdminPanelCallback(ctx, `admin:tset:${first}:closed`, 1);
    await handleAdminPanelCallback(ctx, `admin:tpset:${first}:urgent`, 1);
    expect(state.tickets[0]?.["status"]).toBe("closed");
    expect(state.tickets[0]?.["priority"]).toBe("urgent");
    expect(state.audits.map((row) => row["action"])).toEqual(["ticket_status", "ticket_priority"]);
  });
});
