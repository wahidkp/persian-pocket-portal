import { describe, expect, it, vi } from "vitest";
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
const mocks = vi.hoisted(() => ({ insert: vi.fn(), state: vi.fn() }));
vi.mock("@/lib/bot/db.server", async (original) => ({
  ...(await original<typeof import("@/lib/bot/db.server")>()),
  adminDb: () => ({
    from: () => ({
      insert: mocks.insert,
      update: () => ({ eq: async () => ({ error: null }) }),
      delete: () => ({ eq: async () => ({ error: null }) }),
    }),
  }),
}));
vi.mock("@/lib/bot/repository", async (original) => ({
  ...(await original<typeof import("@/lib/bot/repository")>()),
  setChatState: mocks.state,
}));
vi.mock("@/lib/bot/crypto", async (original) => ({
  ...(await original<typeof import("@/lib/bot/crypto")>()),
  encryptSecret: async () => "enc",
}));

import {
  handleAdminText,
  parseSubscriptionLines,
  SRV_FIXED_SUB,
  srvAccept,
  srvConfirmView,
  srvStepView,
  srvSubLines,
  srvWizardState,
} from "@/lib/bot/admin";
import { mapUser } from "@/lib/bot/db.server";

const draft = {
  name: "Germany-01",
  location: "Frankfurt",
  flag: "🇩🇪",
  url: "https://panel.example.com:2053",
  user: "admin",
  pw: "enc",
  inbound: "1",
  price: 150,
};
const admin = (state: string) =>
  mapUser({
    id: 1,
    telegram_id: "8461877328",
    chat_state: state,
    chat_state_expires_at: new Date(Date.now() + 60000).toISOString(),
  });
const ctx = () =>
  ({
    from: { id: 8461877328 },
    chat: { id: 8461877328 },
    message: { message_id: 55 },
    api: {
      deleteMessage: vi.fn().mockResolvedValue(true),
      editMessageText: vi.fn().mockResolvedValue(true),
    },
    reply: vi.fn().mockResolvedValue({ message_id: 9 }),
  }) as unknown as Context;

describe("add server wizard", () => {
  it("saves fixed subscription values: panel domain, port 2096, path sub, TLS on", () => {
    expect(parseSubscriptionLines(SRV_FIXED_SUB)).toEqual({
      ok: true,
      value: { sub_domain: null, sub_port: 2096, sub_path: "sub", sub_use_tls: true },
    });
  });

  it("rejects invalid flag, url, inbound and price", async () => {
    expect(await srvAccept(3, "Germany", {})).toBe("⚠️ ایموجی پرچم بفرستید.");
    expect(await srvAccept(4, "panel.example.com", {})).toBe(
      "⚠️ آدرس باید با http یا https شروع شود.",
    );
    expect(await srvAccept(7, "not a domain", {})).toBe("⚠️ دامنه معتبر بفرستید.");
    expect(await srvAccept(8, "abc", {})).toBe("⚠️ فقط عدد بفرستید.");
    expect(await srvAccept(9, "۱۵۰ت", {})).toBe("⚠️ فقط عدد بفرستید.");
    const d: { price?: number } = {};
    expect(await srvAccept(9, "۱۵۰", d)).toBeNull();
    expect(d.price).toBe(150);
  });

  it("deletes the password message and stores only the encrypted password", async () => {
    const c = ctx();
    const st = `admin:srvw:6:77:${encodeURIComponent(JSON.stringify({ name: "Germany-01", location: "Frankfurt", flag: "🇩🇪" }))}`;
    expect(await handleAdminText(c, admin(st), "s3cret")).toBe(true);
    expect(c.api.deleteMessage as any).toHaveBeenCalledWith(8461877328, 55);
    const saved = mocks.state.mock.calls.at(-1)![1] as string;
    expect(saved).not.toContain("s3cret");
    expect(srvWizardState(saved)).toEqual(expect.objectContaining({ step: 7, mid: 77 }));
    expect(srvWizardState(saved)!.draft.pw).toBe("enc");
  });

  it("never shows the password in the review screen", () => {
    const [text] = srvConfirmView({ ...draft, pw: "s3cret" });
    expect(text).not.toContain("s3cret");
    expect(text).toContain("panel.example.com:2096/sub");
  });

  it("strips http(s) and trailing slash from the sub domain; '-' means panel domain", async () => {
    const d: { sub?: string } = {};
    expect(await srvAccept(7, "https://Sub.Example.com/", d)).toBeNull();
    expect(d.sub).toBe("sub.example.com");
    expect(parseSubscriptionLines(srvSubLines({ sub: "-" }))).toEqual({
      ok: true,
      value: { sub_domain: null, sub_port: 2096, sub_path: "sub", sub_use_tls: true },
    });
    expect(parseSubscriptionLines(srvSubLines({ sub: "sub.example.com" }))).toMatchObject({
      ok: true,
      value: { sub_domain: "sub.example.com", sub_port: 2096, sub_path: "sub", sub_use_tls: true },
    });
    expect(srvConfirmView({ ...draft, sub: "sub.example.com" })[0]).toContain(
      "sub.example.com:2096/sub",
    );
    expect(JSON.stringify(srvStepView(7, draft)[1])).toContain("admin:srvwd");
    expect(srvStepView(9, draft)[0]).toContain("🧭 مرحله: ۹ از ۹");
  });

  it("step 1 has no back button; later steps do", () => {
    expect(JSON.stringify(srvStepView(1, {})[1])).not.toContain("admin:srvwb");
    expect(JSON.stringify(srvStepView(2, { name: "x" })[1])).toContain("admin:srvwb");
  });
});
