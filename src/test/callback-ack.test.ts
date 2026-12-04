import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Context } from "grammy";
import { schedulerCallback } from "@/lib/bot/sched-admin";
import {
  adminAckPlan,
  ackAfterPermission,
  installAnswerOnce,
  setAckPlan,
} from "@/lib/bot/callback-ack";
import { requireAdmin } from "@/lib/bot/admin-permissions";

const s = vi.hoisted(() => ({ order: [] as string[], allowed: true }));
vi.mock("@/lib/bot/admin-permissions", async (original) => ({
  ...(await original<typeof import("@/lib/bot/admin-permissions")>()),
  requireAdmin: async (ctx: Context) => {
    s.order.push("permission");
    if (!s.allowed) {
      await ctx.answerCallbackQuery({ text: "denied", show_alert: true });
      return null;
    }
    const { ackAfterPermission: ack } = await import("@/lib/bot/callback-ack");
    await ack(ctx);
    return { telegram_id: "42", level: "owner" };
  },
}));
vi.mock("@/lib/bot/repository", async (original) => ({
  ...(await original<typeof import("@/lib/bot/repository")>()),
  setChatState: async () => undefined,
}));
vi.mock("@/lib/bot/db.server", async (original) => ({
  ...(await original<typeof import("@/lib/bot/db.server")>()),
  adminDb: () => ({
    rpc: async () => ({ data: null, error: null }),
    from: () => {
      const q: any = {};
      for (const m of ["select", "eq", "gte", "order", "limit", "update", "upsert"]) q[m] = () => q;
      q.maybeSingle = async () => {
        s.order.push("db");
        return {
          data: { id: 1, enabled: true, last_tick_at: new Date().toISOString() },
          error: null,
        };
      };
      q.then = (resolve: any) => {
        s.order.push("db");
        return resolve({ data: [], error: null });
      };
      return q;
    },
  }),
}));

type Ctx = Context & { answers: unknown[][] };
function ctx(data: string, answerImpl?: () => Promise<boolean>): Ctx {
  const answers: unknown[][] = [];
  const c: any = {
    from: { id: 42 },
    chat: { id: 42, type: "private" },
    callbackQuery: { id: "q", data, message: { chat: { id: 42 }, message_id: 7 } },
    reply: vi.fn(),
    answers,
    answerCallbackQuery: async (...a: unknown[]) => {
      s.order.push("answer");
      answers.push(a);
      return answerImpl ? answerImpl() : true;
    },
    api: {
      editMessageText: async () => {
        s.order.push("edit");
        return {};
      },
      sendMessage: async () => ({}),
    },
  };
  installAnswerOnce(c);
  setAckPlan(c, adminAckPlan(data));
  return c;
}
async function run(data: string, answerImpl?: () => Promise<boolean>) {
  const c = ctx(data, answerImpl);
  let error: unknown = null;
  try {
    if (await requireAdmin(c, "admins")) await schedulerCallback(c, data, 1, async () => undefined);
  } catch (e) {
    error = e;
  }
  return { c, error };
}
const afterPermission = () => s.order.slice(s.order.indexOf("permission") + 1);
beforeEach(() => {
  s.order = [];
  s.allowed = true;
});

describe("central callback acknowledgement", () => {
  it.each(["sch:main", "sch:al", "sch:iv", "sch:th"])(
    "navigation %s is answered silently first and once",
    async (d) => {
      const { c } = await run(d);
      expect(afterPermission()[0]).toBe("answer");
      expect(c.answers).toEqual([[]]);
    },
  );
  it("permission denial stays a show_alert popup and is the only answer", async () => {
    s.allowed = false;
    const { c } = await run("sch:main");
    expect(c.answers).toEqual([[{ text: "denied", show_alert: true }]]);
    expect(s.order).toEqual(["permission", "answer"]);
  });
  it('"query is too old" from Telegram is swallowed and work continues', async () => {
    const { error } = await run("sch:main", async () => {
      throw new Error("Bad Request: query is too old and response timeout expired");
    });
    expect(error).toBeNull();
    expect(s.order).toContain("edit");
  });
  it("a second answer is never sent", async () => {
    const c = ctx("sch:main");
    await ackAfterPermission(c);
    await c.answerCallbackQuery({ text: "x" });
    await c.answerCallbackQuery();
    expect(c.answers).toEqual([[]]);
  });
  it("admin-management results keep a deferred answer", () => {
    expect(adminAckPlan("admin:amnew:5")).toEqual({ mode: "deferred" });
  });
});
