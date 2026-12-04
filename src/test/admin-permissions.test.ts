import { beforeEach, describe, expect, it, vi } from "vitest";
import { Bot, type Context } from "grammy";
import {
  adminRequirement,
  canAccess,
  getAdminRecord,
  requireAdmin,
  type AdminRecord,
} from "@/lib/bot/admin-permissions";
import { handleAdminPanelCallback, handleAdminText } from "@/lib/bot/admin";
import { registerBotHandlers } from "@/lib/bot/handlers";
import { handleAdminsCallback, handleAdminsInput } from "@/lib/bot/admin-management";
const state = vi.hoisted(() => ({
  level: "limited",
  status: "active",
  sections: ["alerts"] as string[],
  owner: false,
  language: "en",
  queries: [] as string[],
  rpc: vi.fn(),
  records: [] as Record<string, unknown>[],
}));
const make = (): AdminRecord => ({
  telegram_id: "123456",
  name: "<Admin>",
  username: "test_user",
  level: state.level as AdminRecord["level"],
  status: state.status as AdminRecord["status"],
  allowed_sections: state.sections as AdminRecord["allowed_sections"],
  added_by: "8461877328",
  created_at: "2026-10-23T00:00:00Z",
  last_active_at: null,
});
vi.mock("@/lib/bot/repository", async (original) => ({
  ...(await original<typeof import("@/lib/bot/repository")>()),
  getUser: async (id: string) => ({
    id: id === "123456" ? 1 : 2,
    telegramId: id,
    firstName: "<User>",
    language: state.language,
    chatState: "admin:amaddinput",
    chatStateExpiresAt: new Date(Date.now() + 60000),
  }),
  setChatState: vi.fn(),
}));
vi.mock("@/lib/bot/db.server", async (original) => ({
  ...(await original<typeof import("@/lib/bot/db.server")>()),
  adminDb: () => ({
    rpc: state.rpc,
    from: (table: string) => {
      state.queries.push(table);
      let target = "";
      const q: any = {};
      for (const method of ["select", "order", "range", "ilike", "update"]) q[method] = () => q;
      q.eq = (field: string, id: string) => {
        if (field === "telegram_id") target = id;
        return q;
      };
      q.maybeSingle = async () => ({
        data:
          table === "apexnet_admins"
            ? target === "123456"
              ? make()
              : null
            : table === "apexnet_users"
              ? { telegram_id: "555555" }
              : null,
        error: null,
      });
      q.then = (resolve: any) =>
        resolve({ data: table === "apexnet_admins" ? state.records : [], error: null, count: 0 });
      return q;
    },
  }),
}));
const context = () =>
  ({
    from: { id: 123456 },
    chat: { id: 123456, type: "private" },
    reply: vi.fn().mockResolvedValue({ message_id: 7 }),
    answerCallbackQuery: vi.fn().mockResolvedValue(true),
    api: {
      sendMessage: vi.fn().mockResolvedValue({}),
      editMessageText: vi.fn().mockResolvedValue({}),
    },
  }) as unknown as Context;
beforeEach(() => {
  state.level = "limited";
  state.status = "active";
  state.sections = ["alerts"];
  state.language = "en";
  state.queries = [];
  state.records = [];
  state.rpc.mockReset().mockResolvedValue({ data: null, error: null });
});
describe("stored Telegram admin permissions", () => {
  it("only the owner manages admins, including direct callbacks", async () => {
    expect(canAccess(make(), "admins")).toBe(false);
    const ctx = context();
    await handleAdminsCallback(ctx, "admin:am");
    expect(state.rpc).not.toHaveBeenCalledWith("apexnet_manage_admin", expect.anything());
    expect(ctx.reply).toHaveBeenCalled();
  });
  it("full admins cannot manage admins", () => {
    state.level = "full";
    expect(canAccess(make(), "admins")).toBe(false);
    expect(canAccess(make(), "finance")).toBe(true);
  });
  it("owner can manage admins", () => {
    state.level = "owner";
    expect(canAccess(make(), "admins")).toBe(true);
  });
  it("no selected sections grants no section access", () => {
    state.sections = [];
    expect(canAccess(make(), "alerts")).toBe(false);
    expect(canAccess(make(), "entry")).toBe(true);
  });
  it("disabled admins lose all permissions immediately", async () => {
    expect(await requireAdmin(context(), "alerts")).not.toBeNull();
    state.status = "disabled";
    expect(await requireAdmin(context(), "alerts")).toBeNull();
  });
  it("changed sections are read on the next click", async () => {
    expect(await requireAdmin(context(), "alerts")).not.toBeNull();
    state.sections = ["support"];
    expect(await requireAdmin(context(), "alerts")).toBeNull();
  });
  it("blocked callbacks never read their feature data", async () => {
    await handleAdminPanelCallback(context(), "admin:payok:abc", null);
    expect(state.queries).not.toContain("apexnet_payments");
  });
  it.each(["ftc", "fttypes", "ftexport"])(
    "transaction action %s requires finance access",
    async (action) => {
      expect(adminRequirement(`admin:${action}`)).toBe("finance");
      await handleAdminPanelCallback(context(), `admin:${action}`, null);
      expect(state.queries).not.toContain("apexnet_payments");
    },
  );
  it("unknown callbacks fail closed even for owner", async () => {
    state.level = "owner";
    expect(adminRequirement("admin:notregistered")).toBeNull();
    expect(await requireAdmin(context(), adminRequirement("admin:notregistered"))).toBeNull();
  });
  it("order cancellation requires both services and finance", () => {
    state.sections = ["services"];
    expect(canAccess(make(), adminRequirement("admin:ocanok:abc"))).toBe(false);
    state.sections = ["services", "finance"];
    expect(canAccess(make(), adminRequirement("admin:ocanok:abc"))).toBe(true);
  });
  it("cross-user service navigation requires both services and users", () => {
    state.sections = ["services"];
    expect(canAccess(make(), adminRequirement("admin:su:4"))).toBe(false);
  });
  it("typed financial steps cannot bypass alert-only access", async () => {
    const ctx = context();
    await handleAdminText(
      ctx,
      {
        id: 1,
        telegramId: "123456",
        chatState: "admin:wamount:2",
        chatStateExpiresAt: new Date(Date.now() + 60000),
      } as never,
      "5000",
    );
    expect(state.queries).not.toContain("apexnet_wallet_transactions");
  });
  it("owner management callback families are classified", () => {
    for (const action of [
      "am",
      "amstatus",
      "amsetlevel",
      "amsections",
      "amdraftsection",
      "amdraftsave",
    ])
      expect(adminRequirement(`admin:${action}:555555`)).toBe("admins");
  });
  it("admin-management input requires an owner", async () => {
    await handleAdminsInput(context(), 1, "555555");
    expect(state.queries).not.toContain("apexnet_users");
  });
  it("limited selection is not saved until confirmation", async () => {
    state.level = "owner";
    const ctx = context();
    await handleAdminsCallback(ctx, "admin:amnewsave:555555:limited");
    expect(state.rpc.mock.calls.some(([name]) => name === "apexnet_manage_admin")).toBe(false);
  });
  it("rejects admin commands in group chats", async () => {
    const ctx = context();
    Object.defineProperty(ctx, "chat", { value: { id: -1, type: "group" } });
    expect(await requireAdmin(ctx, "entry")).toBeNull();
  });
});
describe("scheduler menu authorization", () => {
  it.each([
    "sch:main",
    "sch:stop",
    "sch:stopok",
    "sch:start",
    "sch:run",
    "sch:al",
    "sch:alt:0",
    "sch:iv",
    "sch:ivs:fast:300",
    "sch:th",
    "sch:thi:u",
    "sch:rep",
    "admin:sch",
    "admin:schth:u:7",
  ])("%s is owner-only", (callback) => {
    expect(adminRequirement(callback)).toBe("admins");
    state.level = "full";
    state.sections = ["settings", "alerts"];
    expect(canAccess(make(), adminRequirement(callback))).toBe(false);
    state.level = "owner";
    expect(canAccess(make(), adminRequirement(callback))).toBe(true);
  });
  it("a full admin pressing a scheduler button gets no scheduler data", async () => {
    state.level = "full";
    await handleAdminPanelCallback(context(), "sch:alt:0", null);
    expect(state.queries).not.toContain("scheduler_settings");
  });
  it("settings screen stays a settings section", () => {
    expect(adminRequirement("admin:set")).toBe("settings");
  });
  it("removed alert and job screens fail closed", () => {
    for (const a of ["al", "altg", "schj", "schjp", "ob", "obclr", "alth"])
      expect(adminRequirement(`admin:${a}`)).toBeNull();
  });
});
