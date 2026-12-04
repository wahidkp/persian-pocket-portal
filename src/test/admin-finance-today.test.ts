import { afterEach, expect, it, vi } from "vitest";
import type { Context } from "grammy";

type Query = { table: string; filters: [string, string, unknown][] };
const state = vi.hoisted(() => ({ queries: [] as Query[] }));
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
      const query: Query = { table, filters: [] };
      state.queries.push(query);
      const q = {
        select: () => q,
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
        in: (column: string, value: unknown) => {
          query.filters.push(["in", column, value]);
          return q;
        },
        limit: () => q,
        then: (resolve: (result: { data: never[]; error: null; count: number }) => unknown) =>
          resolve({ data: [], error: null, count: 1 }),
      };
      return q;
    },
  }),
}));
import { handleAdminPanelCallback } from "@/lib/bot/admin";

afterEach(() => vi.restoreAllMocks());
it("uses all pending card payments for both the count and amount", async () => {
  state.queries = [];
  vi.spyOn(Date, "now").mockReturnValue(Date.parse("2026-11-21T08:53:00Z"));
  const ctx = {
    from: { id: 8461877328 },
    chat: { id: 8461877328, type: "private" },
    callbackQuery: { message: { message_id: 77, chat: { id: 8461877328 } } },
    api: { editMessageText: vi.fn().mockResolvedValue(true) },
  } as unknown as Context;
  await handleAdminPanelCallback(ctx, "admin:fin", null);
  expect(ctx.api.editMessageText).toHaveBeenCalledOnce();
  const payments = state.queries.filter((q) => q.table === "apexnet_payments");
  expect(payments.map((q) => q.filters)).toEqual([
    [
      ["eq", "method", "card"],
      ["eq", "status", "pending"],
    ],
    [
      ["eq", "method", "card"],
      ["eq", "status", "pending"],
    ],
  ]);
  const sales = state.queries.filter(
    (q) =>
      q.table === "apexnet_wallet_transactions" &&
      q.filters.some(
        (f) => f[0] === "in" && Array.isArray(f[2]) && f[2].includes("service_purchase"),
      ),
  );
  expect(sales[0]?.filters).toEqual([
    ["in", "type", ["service_purchase", "service_renewal"]],
    ["gte", "created_at", "2026-11-20T20:30:00.000Z"],
  ]);
  expect(sales.slice(1).map((q) => q.filters)).toEqual(
    Array.from({ length: 7 }, (_, i) => {
      const start = new Date(Date.parse("2026-11-14T20:30:00.000Z") + i * 86400000).toISOString();
      const filters: Query["filters"] = [
        ["in", "type", ["service_purchase", "service_renewal"]],
        ["gte", "created_at", start],
      ];
      if (i < 6)
        filters.push(["lt", "created_at", new Date(Date.parse(start) + 86400000).toISOString()]);
      return filters;
    }),
  );
});
