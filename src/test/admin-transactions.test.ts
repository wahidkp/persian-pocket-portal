import { afterEach, expect, it, vi } from "vitest";
import type { Context } from "grammy";
import type { User } from "@/lib/bot/db.server";

type Query = { table: string; filters: [string, string, unknown][]; range: number[] };
const state = vi.hoisted(() => ({ queries: [] as Query[], rows: [] as Record<string, unknown>[] }));
vi.mock("@/lib/bot/repository", async (original) => ({
  ...(await original<typeof import("@/lib/bot/repository")>()),
  setChatState: vi.fn().mockResolvedValue(undefined),
}));
vi.mock("@/lib/bot/admin-permissions", async (original) => ({
  ...(await original<typeof import("@/lib/bot/admin-permissions")>()),
  requireAdmin: vi.fn().mockResolvedValue({ level: "owner" }),
  getAdminRecord: vi
    .fn()
    .mockResolvedValue({ level: "owner", status: "active", allowed_sections: [] }),
}));
vi.mock("@/lib/bot/card-payments", async (original) => ({
  ...(await original<typeof import("@/lib/bot/card-payments")>()),
  expireStaleCardPayments: vi.fn().mockResolvedValue(undefined),
}));
vi.mock("@/lib/bot/db.server", async (original) => ({
  ...(await original<typeof import("@/lib/bot/db.server")>()),
  adminDb: () => ({
    from: (table: string) => {
      const query: Query = { table, filters: [], range: [] };
      state.queries.push(query);
      const q = {
        select: () => q,
        order: () => q,
        eq: (column: string, value: unknown) => {
          query.filters.push(["eq", column, value]);
          return q;
        },
        gte: (column: string, value: unknown) => {
          query.filters.push(["gte", column, value]);
          return q;
        },
        lt: (column: string, value: unknown) => {
          query.filters.push(["lt", column, value]);
          return q;
        },
        range: (start: number, end: number) => {
          query.range = [start, end];
          return q;
        },
        then: (
          resolve: (result: {
            data: Record<string, unknown>[];
            error: null;
            count: number;
          }) => unknown,
        ) =>
          resolve({
            data: state.rows.slice(query.range[0] ?? 0, (query.range[1] ?? 499) + 1),
            error: null,
            count: state.rows.length,
          }),
      };
      return q;
    },
  }),
}));
import {
  handleAdminPanelCallback,
  handleAdminText,
  transactionCustomRange,
  transactionsCsv,
} from "@/lib/bot/admin";
import { setChatState } from "@/lib/bot/repository";

const context = () =>
  ({
    from: { id: 8461877328 },
    chat: { id: 8461877328, type: "private" },
    callbackQuery: { message: { message_id: 77, chat: { id: 8461877328 } } },
    replyWithDocument: vi.fn().mockResolvedValue(true),
    reply: vi.fn().mockResolvedValue({ message_id: 78 }),
    api: { editMessageText: vi.fn().mockResolvedValue(true) },
  }) as unknown as Context;
afterEach(() => {
  vi.useRealTimers();
  vi.clearAllMocks();
  state.queries = [];
  state.rows = [];
});

it("counts today, seven inclusive Tehran calendar days and the current Jalali month without status restrictions", async () => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026-12-03T17:48:00Z"));
  await handleAdminPanelCallback(context(), "admin:ftxh", null);
  expect(state.queries.map((q) => [q.table, q.filters])).toEqual([
    ["apexnet_payments", [["gte", "created_at", "2026-12-02T20:30:00.000Z"]]],
    ["apexnet_payments", [["gte", "created_at", "2026-11-26T20:30:00.000Z"]]],
    ["apexnet_payments", [["gte", "created_at", "2026-11-21T20:30:00.000Z"]]],
  ]);
});

it("seven-day navigation uses the same date boundary as the home count", async () => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026-12-03T17:48:00Z"));
  await handleAdminPanelCallback(context(), "admin:ftf:week:0", null);
  expect(state.queries[0]?.filters).toEqual([["gte", "created_at", "2026-11-26T20:30:00.000Z"]]);
});

it("includes the entire custom end date with an exclusive next-midnight bound", () => {
  expect(transactionCustomRange("c14050901-14050912")).toEqual({
    since: "2026-11-21T20:30:00.000Z",
    until: "2026-12-03T20:30:00.000Z",
  });
  expect(transactionCustomRange("c14050912-14050901")).toBeNull();
  expect(transactionCustomRange("c14051301-14051302")).toBeNull();
});

const admin = () =>
  ({
    id: 1,
    telegramId: "8461877328",
    chatState: "admin:ftc",
    chatStateExpiresAt: new Date(Date.now() + 60000),
  }) as User;
it("typed Persian dates open the filtered list and clear the pending input", async () => {
  await handleAdminText(context(), admin(), "۱۴۰۵/۰۹/۰۱\n۱۴۰۵/۰۹/۱۲");
  expect(state.queries[0]?.filters).toEqual([
    ["gte", "created_at", "2026-11-21T20:30:00.000Z"],
    ["lt", "created_at", "2026-12-03T20:30:00.000Z"],
  ]);
  expect(setChatState).toHaveBeenCalledWith(1, null);
});
it("invalid custom input remains retryable without querying payments", async () => {
  await handleAdminText(context(), admin(), "۱۴۰۵/۰۹/۱۲\n۱۴۰۵/۰۹/۰۱");
  expect(state.queries).toEqual([]);
  expect(setChatState).not.toHaveBeenCalled();
});

it("exports all batches instead of silently truncating after the first page", async () => {
  state.rows = Array.from({ length: 501 }, (_, index) => ({
    public_id: `AX-${100000 + index}`,
    created_at: "2026-12-03T12:00:00Z",
    amount_toman: 1000,
    status: "approved",
    method: "card",
  }));
  const ctx = context();
  await handleAdminPanelCallback(ctx, "admin:ftexport", null);
  expect(state.queries.map((q) => q.range)).toEqual([
    [0, 499],
    [500, 999],
  ]);
  expect(ctx.replyWithDocument).toHaveBeenCalledOnce();
});

it("CSV exports only display IDs and neutralizes spreadsheet formulas", () => {
  const csv = transactionsCsv([
    {
      public_id: "AX-456566",
      created_at: "2026-12-03T12:00:00Z",
      amount_toman: 5000,
      status: "approved",
      method: "=1+1",
    },
  ]);
  expect(csv).toContain('"AX-456566"');
  expect(csv).toContain('"\'=1+1"');
  expect(csv.split("\r\n")[1]?.split(",")).toHaveLength(6);
});
