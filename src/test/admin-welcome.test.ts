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

import { openAdminPanel } from "@/lib/bot/admin";

const mocks = vi.hoisted(() => ({ fail: false, noSales: false }));

const SERVERS = { healthy: 3, broken: 1, total: 4 };
const USERS = 12;
const QUEUE = 2;
const SALES = 1250000;

function builder(table: string) {
  const filters: string[] = [];
  const q: any = {
    select: () => q,
    eq: (c: string, v: unknown) => (filters.push(`eq:${c}=${String(v)}`), q),
    neq: (c: string, v: unknown) => (filters.push(`neq:${c}=${String(v)}`), q),
    in: (c: string, v: unknown) => (filters.push(`in:${c}=${(v as string[]).join("|")}`), q),
    gte: () => q,
    lt: () => q,
    limit: () => q,
    then: (res: (value: unknown) => void) => res(resolve(table, filters)),
  };
  return q;
}

function resolve(table: string, filters: string[]) {
  if (mocks.fail) throw new Error("db down");
  if (table === "apexnet_wallet_transactions") {
    if (mocks.noSales) return { data: [], error: null };
    return { data: [{ amount_toman: -1000000 }, { amount_toman: -250000 }], error: null };
  }
  if (table === "apexnet_servers") {
    if (filters.includes("neq:health_status=healthy")) return { count: SERVERS.broken };
    if (filters.includes("eq:health_status=healthy")) return { count: SERVERS.healthy };
    return { count: SERVERS.total };
  }
  if (table === "apexnet_users") return { count: USERS };
  if (table === "apexnet_services") return { count: QUEUE };
  return { count: 0 };
}

vi.mock("@/lib/bot/db.server", async (original) => ({
  ...(await original<typeof import("@/lib/bot/db.server")>()),
  adminDb: () => ({ from: (table: string) => builder(table) }),
}));

const num = new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 0 });
const n = (v: number) => num.format(v);
const RLM = "\u200F";

const EXPECTED = [
  `<b>⚙️ ${RLM}کنسول مدیریت ApexNet</b>`,
  "",
  `${RLM}خلاصه‌ی وضعیت زنده‌ی سامانه.`,
  "",
  `${RLM}🌐 سرورهای فعال : ${n(SERVERS.healthy)}`,
  `${RLM}👤 کاربران فعال : ${n(USERS)} عضو`,
  `${RLM}🧾 سفارش‌های در صف : ${n(QUEUE)}`,
  `${RLM}💰 فروش امروز : ${n(SALES)} تومان`,
  // The mock returns the same sales for every day, so all seven bars are full height.
  `${RLM}📈 روند ۷ روز اخیر : ███████`,
  // One server has a connection error, so the overall status asks for a check.
  `${RLM}🟠 وضعیت کلی : نیازمند بررسی`,
  "",
  `${RLM}💡 برای مدیریت، از دکمه‌های زیر استفاده کنید.`,
].join("\n");

function sentMessage() {
  const reply = vi.fn().mockResolvedValue({});
  const ctx = { from: { id: 8461877328 }, reply } as unknown as Context;
  return {
    ctx,
    text: () => String(reply.mock.calls[0]?.[0]),
    options: () => reply.mock.calls[0]?.[1] as any,
  };
}

describe("admin console entry message", () => {
  it("sends the exact single-spaced RLM-aligned layout with live stats", async () => {
    const m = sentMessage();
    await openAdminPanel(m.ctx);
    expect(m.text()).toBe(EXPECTED);
  });

  it("keeps bold on the header only and never uses a blockquote", async () => {
    const m = sentMessage();
    await openAdminPanel(m.ctx);
    const text = m.text();
    expect((text.match(/<b>/g) ?? []).length).toBe(1);
    expect((text.match(/<\/b>/g) ?? []).length).toBe(1);
    expect(text.split("\n")[0]).toBe(`<b>⚙️ ${RLM}کنسول مدیریت ApexNet</b>`);
    expect(text).not.toContain("<blockquote>");
    expect(text).not.toContain("<i>");
  });

  it("leaves no blank line inside the metrics block", async () => {
    const m = sentMessage();
    await openAdminPanel(m.ctx);
    const lines = m.text().split("\n");
    const first = lines.findIndex((l) => l.includes("🌐"));
    expect(lines[first + 1]).toContain("👤");
    expect(lines[first + 2]).toContain("🧾");
    expect(lines[first + 3]).toContain("💰");
    expect(lines[first + 4]).toContain("📈");
    expect(lines[first + 5]).toContain("🟠");
    expect(lines[first + 6]).toBe("");
  });

  it("opens the admin main menu as a closable reply keyboard, five rows of two and a logout row", async () => {
    const m = sentMessage();
    await openAdminPanel(m.ctx);
    const markup = m.options().reply_markup;
    expect(markup.inline_keyboard).toBeUndefined();
    expect(markup.resize_keyboard).toBe(true);
    expect(markup.is_persistent).toBeUndefined();
    const rows = markup.build() as Array<Array<string | { text: string }>>;
    expect(
      rows.map((r) => r.map((button) => (typeof button === "string" ? button : button.text))),
    ).toEqual([
      ["🔍 جست‌وجو", "👤 کاربران"],
      ["📦 سرویس‌ها", "🛒 سفارش‌ها"],
      ["💰 مالی", "🖥 سرورها"],
      ["💬 پشتیبانی", "🎯 تشویقی"],
      ["📣 اطلاع‌رسانی", "⚙️ تنظیمات"],
      ["🚪 خروج از پنل"],
    ]);
  });

  it("marks the overall status stable only when no server has a connection error", async () => {
    const m = sentMessage();
    await openAdminPanel(m.ctx);
    expect(m.text()).toContain("🟠 وضعیت کلی : نیازمند بررسی");
    SERVERS.broken = 0;
    const ok = sentMessage();
    await openAdminPanel(ok.ctx);
    expect(ok.text()).toContain("🟢 وضعیت کلی : کاملاً پایدار");
    SERVERS.broken = 1;
  });

  it("reports no recorded data when the week has no sales", async () => {
    mocks.noSales = true;
    const m = sentMessage();
    await openAdminPanel(m.ctx);
    expect(m.text()).toContain("📈 روند ۷ روز اخیر : داده‌ای ثبت نشده");
    expect(m.text()).toContain("💰 فروش امروز : ۰ تومان");
    mocks.noSales = false;
  });

  it("still sends the bold console header when live stats fail", async () => {
    mocks.fail = true;
    const m = sentMessage();
    await openAdminPanel(m.ctx);
    const text = m.text();
    expect(text.split("\n")[0]).toBe(`<b>⚙️ ${RLM}کنسول مدیریت ApexNet</b>`);
    expect(text).toContain("دریافت آمار");
    expect(text).not.toContain("🌐 سرورهای فعال");
    mocks.fail = false;
  });
});
