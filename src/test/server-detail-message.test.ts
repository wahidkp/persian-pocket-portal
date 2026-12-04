import { expect, it } from "vitest";
import { mapServer } from "@/lib/bot/db.server";
import { serverDetailView } from "@/lib/bot/admin";

const id = "ebdac0e4-758e-427d-ab6c-0400c6419d75";
const row = (over: Record<string, unknown> = {}) =>
  mapServer({
    id,
    name: "سوئد",
    flag: "🇸🇪",
    location: "Sweden",
    panel_url: "https://panel.example.com:2053",
    username: "admin",
    encrypted_password: "cipher",
    inbound_id: "1",
    price_per_gb_day_toman: 2000,
    enabled: true,
    health_status: "healthy",
    last_health_check: "2026-11-07T18:18:00Z",
    sub_domain: "sub.example.com",
    sub_port: 2096,
    sub_path: "sub",
    sub_use_tls: true,
    sub_health_status: "healthy",
    created_at: "2026-10-01T00:00:00Z",
    updated_at: "2026-10-01T00:00:00Z",
    ...over,
  });
const full = (over: Record<string, unknown> = {}, st = { users: 1, active: 1, usedBytes: 0 }) =>
  serverDetailView(row(over), st);
const view = (over: Record<string, unknown> = {}, st = { users: 1, active: 1, usedBytes: 0 }) =>
  full(over, st)[0];
const blocks = (text: string) => text.split("\n\n");
const tipOf = (text: string) => blocks(text).at(-1);

it("renders the healthy layout in four groups plus the tip", () => {
  const b = blocks(view());
  expect(b[0]).toBe("<b>🇸🇪 سوئد</b>");
  expect(b[1]).toBe("اطلاعات و وضعیت سرور.");
  expect(b[2]).toBe(
    "📍 لوکیشن: Sweden\n🔌 اتصال 3X-UI: 🟢 سالم\n🛒 فروش: 🟢 فعال\n💵 قیمت: ۲٬۰۰۰ تومان / گیگابایت / روز",
  );
  expect(b[3]).toBe("👥 کاربران: ۱\n📦 سرویس‌های فعال: ۱\n📊 مصرف: ۰٫۰۰ گیگابایت");
  expect(b[4]).toBe("📡 اشتراک: 🟢 فعال و ثبت‌شده");
  expect(b[5]).toMatch(/^🕒 آخرین بررسی: \u200F[۰-۹]{4}\/[۰-۹]{2}\/[۰-۹]{2} - [۰-۹]{2}:[۰-۹]{2}$/);
  expect(b[6]).toBe("💡 سرور سالم است و آماده فروش.");
  expect(b).toHaveLength(7);
});

it("never shows GB, «موقعیت» or the subscription link", () => {
  const text = view({}, { users: 12, active: 3, usedBytes: 5 * 1024 ** 3 });
  expect(text).not.toContain("GB");
  expect(text).not.toContain("موقعیت");
  expect(text).not.toContain("sub.example.com");
  expect(text).not.toContain("<code>");
  expect(text).toContain("📊 مصرف: ۵٫۰۰ گیگابایت");
});

it("connection down: red status and the outage tip wins", () => {
  const text = view({
    health_status: "unavailable",
    enabled: false,
    sub_health_status: "unavailable",
  });
  expect(text).toContain("🔌 اتصال 3X-UI: 🔴 قطع");
  expect(tipOf(text)).toBe("⚠️ اتصال سرور قطع است.");
});

it("subscription states: registered+working, registered but not working, not registered, unknown", () => {
  expect(view({ sub_health_status: "unavailable" })).toContain(
    "📡 اشتراک: 🟡 ثبت‌شده، ولی غیرفعال",
  );
  expect(view({ sub_port: null })).toContain("📡 اشتراک: 🔴 ثبت نشده");
  expect(view({ sub_health_status: "unknown" })).toContain("📡 اشتراک: ⚪ بررسی نشده");
  expect(tipOf(view({ sub_port: null }))).toBe(
    "⚠️ اشتراک این سرور مشکل دارد. از «⚙️ تنظیمات سرور» بررسی کنید.",
  );
});

it("sale off with everything else healthy shows the sale-off tip", () => {
  const text = view({ enabled: false });
  expect(text).toContain("🛒 فروش: 🔴 غیرفعال");
  expect(tipOf(text)).toBe("⚪ فروش این سرور غیرفعال است.");
});

it("never-checked connection shows ⚪ بررسی نشده", () => {
  const text = view({ health_status: "unknown", last_health_check: null });
  expect(text).toContain("🔌 اتصال 3X-UI: ⚪ بررسی نشده");
  expect(text).toContain("🕒 آخرین بررسی: هرگز");
});

it("zero users and zero usage, and long names are escaped", () => {
  const text = view(
    { name: "Very-Long-Server-Name <Frankfurt> & Co" },
    { users: 0, active: 0, usedBytes: 0 },
  );
  expect(text).toContain("👥 کاربران: ۰\n📦 سرویس‌های فعال: ۰\n📊 مصرف: ۰٫۰۰ گیگابایت");
  expect(text).toContain("<b>🇸🇪 Very-Long-Server-Name &lt;Frankfurt&gt; &amp; Co</b>");
});

it("keeps the button order and callbacks, with the new labels", () => {
  const rows = (full()[1] as any).inline_keyboard
    .filter((r: any[]) => r.length)
    .map((r: any[]) => r.map((b) => [b.text, b.callback_data]));
  expect(rows).toEqual([
    [
      ["👥 کاربران", `admin:srvu:${id}`],
      ["📦 سرویس‌ها", `admin:srvsv:${id}:0`],
    ],
    [
      ["🖥 پنل 3X-UI", `admin:x:${id}`],
      ["🩺 سلامت", `admin:xtest:${id}`],
    ],
    [["⚙️ تنظیمات سرور", `admin:srva:${id}`]],
    [["↩️ بازگشت", "admin:srvl"]],
  ]);
});
