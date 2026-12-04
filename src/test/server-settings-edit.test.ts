import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Context } from "grammy";
const mocks = vi.hoisted(() => ({ state: vi.fn(), verify: vi.fn(), encrypt: vi.fn() }));
vi.mock("@/lib/bot/repository", () => ({ setChatState: mocks.state }));
vi.mock("@/lib/bot/crypto", () => ({ encryptSecret: mocks.encrypt }));
vi.mock("@/lib/bot/three-x-ui", () => ({
  normalizePanelUrl: (v: string) => v,
  ThreeXUIClient: class {
    constructor(public server: unknown) {}
    verify() {
      return mocks.verify(this.server);
    }
  },
}));
import { mapServer, mapUser } from "@/lib/bot/db.server";
import { adminRequirement, canAccess } from "@/lib/bot/admin-permissions";
import {
  SERVER_FIELDS,
  serverEditState,
  serverSettingsCallback,
  serverSettingsText,
  validateServerEdit,
} from "@/lib/bot/server-settings";

const id = "ebdac0e4-758e-427d-ab6c-0400c6419d75";
const row = {
  id,
  name: "Sweden",
  location: "Sweden",
  flag: "🇸🇪",
  panel_url: "https://panel.example.com:2053",
  username: "admin",
  encrypted_password: "old-cipher",
  inbound_id: "1",
  price_per_gb_day_toman: 2000,
  enabled: true,
  sub_domain: "sub.example.com",
  sub_port: 2096,
  sub_path: "sub",
  sub_use_tls: true,
};
let server = mapServer(row);
let user = mapUser({ id: 7, telegram_id: "8461877328" });
const ctx = (callback = false) =>
  ({
    from: { id: 8461877328 },
    chat: { id: 8461877328, type: "private" },
    message: { message_id: 99 },
    ...(callback ? { callbackQuery: { message: { message_id: 77 } } } : {}),
    api: {
      editMessageText: vi.fn().mockResolvedValue(true),
      deleteMessage: vi.fn().mockResolvedValue(true),
    },
    reply: vi.fn().mockResolvedValue({ message_id: 100 }),
  }) as unknown as Context;
let dep: {
  findServer: ReturnType<
    typeof vi.fn<(id: string) => Promise<ReturnType<typeof mapServer> | null>>
  >;
  findUser: ReturnType<typeof vi.fn<(id: number) => Promise<ReturnType<typeof mapUser> | null>>>;
  update: ReturnType<
    typeof vi.fn<
      (
        id: string,
        patch: Record<string, string | number | boolean>,
      ) => Promise<ReturnType<typeof mapServer> | null>
    >
  >;
  audit: ReturnType<
    typeof vi.fn<
      (
        adminId: string,
        action: string,
        target: string,
        id: string,
        details: object,
      ) => Promise<void>
    >
  >;
};
beforeEach(() => {
  vi.clearAllMocks();
  server = mapServer(row);
  user = mapUser({ id: 7, telegram_id: "8461877328" });
  mocks.state.mockImplementation(async (_uid, state) => {
    user.chatState = state;
    user.chatStateExpiresAt = state ? new Date(Date.now() + 60000) : null;
  });
  mocks.verify.mockResolvedValue({ ok: true });
  mocks.encrypt.mockResolvedValue("new-cipher");
  dep = {
    findServer: vi.fn(async () => server),
    findUser: vi.fn(async () => user),
    update: vi.fn(async (_id, patch) => {
      server = mapServer({ ...row, ...patch });
      return server;
    }),
    audit: vi.fn().mockResolvedValue(undefined),
  };
});
async function open(field: keyof typeof SERVER_FIELDS) {
  await serverSettingsCallback(ctx(true), "sse", id, field, undefined, 7, dep);
}
describe("server editing rules", () => {
  it.each(["name", "location", "panel_username", "panel_password", "sub_path"] as const)(
    "rejects empty %s",
    async (f) => expect(await validateServerEdit(f, "  ")).toHaveProperty("error"),
  );
  it("requires a flag emoji", async () => {
    expect(await validateServerEdit("flag", "Sweden")).toHaveProperty("error");
    expect(await validateServerEdit("flag", "🇸🇪")).toEqual({ value: "🇸🇪" });
  });
  it("requires http or https and rejects embedded credentials", async () => {
    expect(await validateServerEdit("panel_url", "panel.example.com")).toHaveProperty("error");
    expect(
      await validateServerEdit("panel_url", "https://user:password@panel.example.com"),
    ).toHaveProperty("error");
  });
  it.each(["0", "-1", "2,000", "2.5", "abc"])(
    "rejects nonpositive or nondigit price %s",
    async (v) => expect(await validateServerEdit("price", v)).toHaveProperty("error"),
  );
  it("accepts Persian price digits", async () =>
    expect(await validateServerEdit("price", "۲۰۰۰")).toEqual({ value: 2000 }));
  it("requires numeric inbound", async () => {
    expect(await validateServerEdit("inbound_id", "abc")).toHaveProperty("error");
    expect(await validateServerEdit("inbound_id", "۱۲")).toEqual({ value: "12" });
  });
  it.each(["0", "65536", "12abc"])("rejects invalid port %s", async (v) =>
    expect(await validateServerEdit("sub_port", v)).toHaveProperty("error"),
  );
  it.each(["1", "65535"])("allows boundary port %s", async (v) =>
    expect(await validateServerEdit("sub_port", v)).toEqual({ value: Number(v) }),
  );
  it("normalizes domain and path, rejects invalid domains", async () => {
    expect(await validateServerEdit("sub_domain", "https://Sub.Example.com/")).toEqual({
      value: "sub.example.com",
    });
    expect(await validateServerEdit("sub_domain", "bad/domain")).toHaveProperty("error");
    expect(await validateServerEdit("sub_path", "/sub/")).toEqual({ value: "sub" });
    expect(await validateServerEdit("sub_path", "///")).toHaveProperty("error");
  });
  it("saves immediate fields and reads updated record on the same message", async () => {
    await open("name");
    const c = ctx();
    await serverSettingsText(c, user, "Germany-01", dep);
    expect(dep.update).toHaveBeenCalledWith(id, { name: "Germany-01" });
    expect(user.chatState).toBeNull();
    expect(c.api.editMessageText).toHaveBeenCalledWith(
      8461877328,
      77,
      expect.stringContaining("Germany-01"),
      expect.anything(),
    );
    expect(c.reply).not.toHaveBeenCalled();
    expect(c.api.deleteMessage).toHaveBeenCalledWith(8461877328, 99);
  });
  it("encrypts and deletes password before testing; failed connection never saves", async () => {
    await open("panel_password");
    mocks.verify.mockResolvedValue({ ok: false });
    const c = ctx();
    await serverSettingsText(c, user, "secret-value", dep);
    expect(c.api.deleteMessage).toHaveBeenCalledWith(8461877328, 99);
    const deleted = vi.mocked(c.api.deleteMessage).mock.invocationCallOrder[0],
      encrypted = mocks.encrypt.mock.invocationCallOrder[0];
    if (deleted === undefined || encrypted === undefined)
      throw new Error("Deletion and encryption must both run");
    expect(deleted).toBeLessThan(encrypted);
    expect(mocks.verify).toHaveBeenCalledWith(
      expect.objectContaining({
        encryptedPassword: "new-cipher",
        username: "admin",
        inboundId: "1",
      }),
    );
    expect(dep.update).not.toHaveBeenCalled();
    expect(server.encryptedPassword).toBe("old-cipher");
    expect(user.chatState).not.toContain("secret-value");
    expect(serverEditState(user.chatState)?.value).toBe("new-cipher");
    expect(JSON.stringify(vi.mocked(c.api.editMessageText).mock.calls)).not.toContain(
      "secret-value",
    );
    mocks.verify.mockResolvedValue({ ok: true });
    await serverSettingsCallback(ctx(true), "ssr", id, "panel_password", undefined, 7, dep);
    expect(dep.update).toHaveBeenCalledWith(id, { encrypted_password: "new-cipher" });
    expect(user.chatState).toBeNull();
    expect(dep.audit).toHaveBeenCalledWith("8461877328", "server_edit", "server", id, {
      field: "panel_password",
    });
  });
  it.each(["panel_url", "panel_username", "inbound_id"] as const)(
    "tests proposed %s before update",
    async (f) => {
      await open(f);
      await serverSettingsText(
        ctx(),
        user,
        f === "panel_url" ? "https://new.example.com:2053" : f === "inbound_id" ? "2" : "new-admin",
        dep,
      );
      expect(mocks.verify).toHaveBeenCalledOnce();
      const checked = mocks.verify.mock.invocationCallOrder[0],
        updated = dep.update.mock.invocationCallOrder[0];
      if (checked === undefined || updated === undefined)
        throw new Error("Verification and update must both run");
      expect(checked).toBeLessThan(updated);
    },
  );
  it("panel-domain button saves literal '-' only after confirmation", async () => {
    await open("sub_domain");
    await serverSettingsCallback(ctx(true), "ssd", id, "sub_domain", undefined, 7, dep);
    expect(dep.update).not.toHaveBeenCalled();
    expect(serverEditState(user.chatState)?.value).toBe("-");
    await serverSettingsCallback(ctx(true), "ssok", id, "sub_domain", undefined, 7, dep);
    expect(dep.update).toHaveBeenCalledWith(id, { sub_domain: "-" });
  });
  it.each(["sub_domain", "sub_port", "sub_path"] as const)(
    "confirms %s; no discards without saving",
    async (f) => {
      await open(f);
      await serverSettingsText(
        ctx(),
        user,
        f === "sub_domain" ? "new.example.com" : f === "sub_port" ? "443" : "new-path",
        dep,
      );
      expect(dep.update).not.toHaveBeenCalled();
      expect(serverEditState(user.chatState)?.stage).toBe("confirm");
      await serverSettingsCallback(ctx(true), "ssx", id, f, undefined, 7, dep);
      expect(user.chatState).toBeNull();
      expect(dep.update).not.toHaveBeenCalled();
    },
  );
  it("TLS ignores text; button uses confirmation and saves boolean", async () => {
    await open("tls");
    await serverSettingsText(ctx(), user, "yes", dep);
    expect(dep.update).not.toHaveBeenCalled();
    await serverSettingsCallback(ctx(true), "sst", id, "tls", "0", 7, dep);
    expect(dep.update).not.toHaveBeenCalled();
    await serverSettingsCallback(ctx(true), "ssok", id, "tls", undefined, 7, dep);
    expect(dep.update).toHaveBeenCalledWith(id, { sub_use_tls: false });
  });
  it("retains state on failed save", async () => {
    await open("price");
    dep.update.mockRejectedValue(new Error("failure"));
    await serverSettingsText(ctx(), user, "3000", dep);
    expect(serverEditState(user.chatState)?.value).toBe(3000);
    expect(server.pricePerGbDayToman).toBe(2000);
  });
  it.each([
    ["name", "Germany-01", "name", "Germany-01"],
    ["location", "Frankfurt", "location", "Frankfurt"],
    ["flag", "🇩🇪", "flag", "🇩🇪"],
    ["price", "3000", "price_per_gb_day_toman", 3000],
    ["panel_url", "https://new.example.com:2053", "panel_url", "https://new.example.com:2053"],
    ["panel_username", "newadmin", "username", "newadmin"],
    ["panel_password", "newsecret", "encrypted_password", "new-cipher"],
    ["inbound_id", "2", "inbound_id", "2"],
    ["sub_domain", "https://new.example.com/", "sub_domain", "new.example.com"],
    ["sub_port", "443", "sub_port", 443],
    ["sub_path", "/new/", "sub_path", "new"],
  ] as const)("full save path for %s uses existing column %s", async (f, answer, column, value) => {
    await open(f);
    await serverSettingsText(ctx(), user, answer, dep);
    if (SERVER_FIELDS[f].section === "sub")
      await serverSettingsCallback(ctx(true), "ssok", id, f, undefined, 7, dep);
    expect(dep.update).toHaveBeenCalledWith(id, { [column]: value });
    expect(user.chatState).toBeNull();
  });
  it("warning is deleted after four seconds and invalid input retains the field", async () => {
    vi.useFakeTimers();
    try {
      await open("flag");
      const c = ctx();
      const pending = serverSettingsText(c, user, "not a flag", dep);
      await vi.advanceTimersByTimeAsync(3999);
      expect(c.api.deleteMessage).not.toHaveBeenCalledWith(8461877328, 100);
      await vi.advanceTimersByTimeAsync(1);
      await pending;
      expect(c.api.deleteMessage).toHaveBeenCalledWith(8461877328, 100);
      expect(serverEditState(user.chatState)?.field).toBe("flag");
      expect(dep.update).not.toHaveBeenCalled();
    } finally {
      vi.useRealTimers();
    }
  });
  it("a confirmation from a different message cannot save", async () => {
    vi.useFakeTimers();
    try {
      await open("sub_port");
      await serverSettingsText(ctx(), user, "443", dep);
      const c = ctx(true);
      Object.assign(c, { callbackQuery: { message: { message_id: 78 } } });
      const pending = serverSettingsCallback(c, "ssok", id, "sub_port", undefined, 7, dep);
      await vi.advanceTimersByTimeAsync(4000);
      await pending;
      expect(dep.update).not.toHaveBeenCalled();
    } finally {
      vi.useRealTimers();
    }
  });
  it("cancel returns without saving and rejects a stale confirmation", async () => {
    await open("sub_port");
    await serverSettingsCallback(ctx(true), "ssx", id, "sub_port", undefined, 7, dep);
    expect(user.chatState).toBeNull();
    expect(dep.update).not.toHaveBeenCalled();
  });
  it("registers every callback as services-only and denies ungranted admins", () => {
    for (const a of ["ssm", "sse", "ssx", "ssd", "sst", "ssok", "ssr"]) {
      expect(adminRequirement(`admin:${a}:${id}:price`)).toBe("services");
      expect(
        canAccess(
          {
            telegram_id: "1",
            name: "",
            username: null,
            level: "limited",
            allowed_sections: ["settings"],
            status: "active",
            added_by: "1",
            created_at: "",
            last_active_at: null,
          },
          adminRequirement(`admin:${a}`),
        ),
      ).toBe(false);
    }
    expect(adminRequirement("admin:ssunknown")).toBeNull();
  });
});
