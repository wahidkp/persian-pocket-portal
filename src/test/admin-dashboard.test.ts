import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Context } from "grammy";
import {
  DASH_PAGE,
  MAX_RANGE_DAYS,
  overallStatus,
  snapshotStatus,
  parseJalali,
  keyDays,
  rangeProblem,
  reportRange,
  jalaliMs,
  dashboardCallback,
  dashboardText,
  loadSnapshot,
  type Snapshot,
} from "@/lib/bot/dashboard";
import { adminRequirement, canAccess, type AdminRecord } from "@/lib/bot/admin-permissions";
import { handleAdminPanelCallback } from "@/lib/bot/admin";
const state = vi.hoisted(() => ({
  queries: [] as string[],
  fail: false,
  level: "owner",
  edits: vi.fn(),
  reply: vi.fn(),
  rpc: vi.fn(),
  setState: vi.fn(),
}));
vi.mock("@/lib/bot/repository", async (original) => ({
  ...(await original<typeof import("@/lib/bot/repository")>()),
  setChatState: state.setState,
}));
vi.mock("@/lib/bot/db.server", async (original) => ({
  ...(await original<typeof import("@/lib/bot/db.server")>()),
  adminDb: () => ({
    rpc: state.rpc,
    from: (table: string) => {
      state.queries.push(table);
      const q: any = {};
      for (const method of ["select", "eq", "in", "gte", "lt", "order", "range", "limit"])
        q[method] = () => q;
      q.maybeSingle = async () => ({
        data:
          table === "apexnet_admins"
            ? { telegram_id: "123456", level: state.level, status: "active", allowed_sections: [] }
            : null,
        error: null,
      });
      q.then = (resolve: any) =>
        resolve({
          error: state.fail ? { message: "test failure" } : null,
          count: 0,
          data:
            table === "scheduler_settings"
              ? [{ enabled: true, last_tick_at: new Date().toISOString() }]
              : [],
        });
      return q;
    },
  }),
}));
const now = Date.parse("2026-11-19T04:30:00Z");
const snapshot = (): Snapshot => ({
  failed: false,
  dbError: false,
  users: 10,
  usersToday: 2,
  activeServices: 5,
  servers: [],
  pendingPayments: 0,
  overduePayments: 0,
  openTickets: 0,
  salesToday: 0,
  queued: 0,
  queuedStale: 0,
  failedToday: 0,
  scheduler: { enabled: true, lastTick: new Date(now) },
  webhook: { ok: true, lastError: null },
  at: new Date(now),
});
const ctx = () =>
  ({
    from: { id: 123456 },
    chat: { id: 123456, type: "private" },
    callbackQuery: {
      id: "test",
      data: "admin:dash",
      message: { message_id: 7, chat: { id: 123456 }, reply_markup: { inline_keyboard: [] } },
    },
    answerCallbackQuery: vi.fn().mockResolvedValue(true),
    reply: state.reply,
    api: {
      editMessageText: state.edits,
      deleteMessage: vi.fn().mockResolvedValue(true),
      getWebhookInfo: vi.fn().mockResolvedValue({ url: "https://example.org/webhook" }),
    },
  }) as unknown as Context;
beforeEach(() => {
  state.queries = [];
  state.fail = false;
  state.level = "owner";
  state.edits.mockReset().mockResolvedValue(true);
  state.reply.mockReset();
  state.rpc.mockReset().mockResolvedValue({ data: null, error: null });
  state.setState.mockReset().mockResolvedValue(undefined);
});
describe("dashboard rules", () => {
  it("critical status takes precedence over attention", () => {
    const s = snapshot();
    s.servers = [{ name: "test", flag: "", health: "unavailable", enabled: true }];
    s.overduePayments = 3;
    expect(snapshotStatus(s, true)).toEqual({ emoji: "🔴", text: "۱ سرور قطع است" });
  });
  it("failed or unknown reads never show green", () => {
    const s = snapshot();
    s.failed = true;
    expect(snapshotStatus(s, true).emoji).toBe("⚪");
    s.failed = false;
    s.servers = [{ name: "test", flag: "", health: "unknown", enabled: true }];
    expect(snapshotStatus(s, true).emoji).toBe("⚪");
  });
  it("disabled scheduler is critical", () => {
    const s = snapshot();
    if (s.scheduler) s.scheduler.enabled = false;
    expect(snapshotStatus(s, true).emoji).toBe("🔴");
  });
  it("financial attention is excluded without finance access", () => {
    const s = snapshot();
    s.overduePayments = 3;
    expect(snapshotStatus(s, false).emoji).toBe("🟢");
    expect(snapshotStatus(s, true).emoji).toBe("🟡");
  });
  it("all dashboard callbacks require full or owner", () => {
    const limited = {
      level: "limited",
      status: "active",
      allowed_sections: ["services", "finance"],
    } as AdminRecord;
    for (const action of [
      "dash",
      "rep",
      "repc",
      "health",
      "hsrv",
      "fstat",
      "sstat",
      "sstsrv",
      "dnop",
    ]) {
      expect(adminRequirement(`admin:${action}`)).toBe("full");
      expect(canAccess(limited, adminRequirement(`admin:${action}`))).toBe(false);
    }
  });
  it("removed legacy callbacks fail closed", () => {
    expect(adminRequirement("admin:dashboard__legacy")).toBeNull();
    expect(adminRequirement("admin:dashboard")).toBeNull();
  });
  it("custom dates accept Persian Arabic and Latin digits", () => {
    for (const date of ["1405/08/01", "۱۴۰۵/۰۸/۰۱", "١٤٠٥/٠٨/٠١"])
      expect(parseJalali(date)).toBe("14050801");
  });
  it("rejects impossible dates", () => {
    expect(parseJalali("1405/07/31")).toBeNull();
    expect(parseJalali("1405/13/01")).toBeNull();
  });
  it("custom reports cannot exceed 366 inclusive days", () => {
    expect(MAX_RANGE_DAYS).toBe(366);
    expect(keyDays("14040101", "14050101")).toBe(366);
    expect(rangeProblem("14040101", "14050101")).toBeNull();
    expect(rangeProblem("14040101", "14050102")).not.toBeNull();
  });
  it("end cannot precede start", () => {
    expect(rangeProblem("14050802", "14050801")).not.toBeNull();
  });
  it("week starts Saturday in Tehran", () => {
    const r = reportRange("w", now);
    expect(new Date(r.from + 3.5 * 3600e3).getUTCDay()).toBe(6);
    expect(r.prevFrom).toBe(r.from - 7 * 864e5);
  });
  it("Jalali midnight is Tehran midnight", () => {
    const ms = jalaliMs(1405, 8, 28);
    expect(ms).toBe(Date.parse("2026-11-18T20:30:00Z"));
  });
  it("server pages contain eight items", () => {
    expect(DASH_PAGE).toBe(8);
  });
  it("dispatches the real main entry to new dashboard and edits existing message", async () => {
    const c = ctx();
    await handleAdminPanelCallback(c, "admin:dash", null);
    expect(state.queries).toContain("scheduler_settings");
    expect(state.edits).toHaveBeenCalledWith(
      123456,
      7,
      expect.any(String),
      expect.objectContaining({ parse_mode: "HTML" }),
    );
    expect(state.reply).not.toHaveBeenCalled();
    expect(c.answerCallbackQuery).toHaveBeenCalled();
  });
  it("read failures produce unavailable values, not invented zero", async () => {
    state.fail = true;
    const s = await loadSnapshot(ctx(), true, now);
    expect(s.users).toBeNull();
    expect(s.pendingPayments).toBeNull();
    expect(s.dbError).toBe(true);
    expect(snapshotStatus(s, true).emoji).toBe("🔴");
  });
  it("wizard stores step one with original message target", async () => {
    await dashboardCallback(
      ctx(),
      "repc",
      undefined,
      undefined,
      undefined,
      { finance: true, owner: true },
      { setState: state.setState },
    );
    expect(state.setState).toHaveBeenCalledWith("admin:repc:1:7");
  });
  it("wizard accepts start and end, edits original then clears state", async () => {
    const c = ctx();
    await dashboardText(c, "admin:repc:1:7", "۱۴۰۵/۰۸/۰۱", true, { setState: state.setState });
    expect(state.setState).toHaveBeenCalledWith("admin:repc:2:7:14050801");
    await dashboardText(c, "admin:repc:2:7:14050801", "۱۴۰۵/۰۸/۲۷", true, {
      setState: state.setState,
    });
    expect(state.setState).toHaveBeenLastCalledWith(null);
    expect(state.edits).toHaveBeenLastCalledWith(
      123456,
      7,
      expect.any(String),
      expect.objectContaining({ parse_mode: "HTML" }),
    );
    expect(state.reply).not.toHaveBeenCalled();
  });
  it("finance reads are skipped without permission", async () => {
    await loadSnapshot(ctx(), false, now);
    expect(state.queries).not.toContain("apexnet_payments");
    expect(state.queries).not.toContain("apexnet_wallet_transactions");
  });
});
