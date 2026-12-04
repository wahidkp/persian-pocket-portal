import { describe, expect, it, vi } from "vitest";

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
  return { ...actual, getAdminRecord: async () => owner, adminLanguage: async () => "fa" };
});

import { TX_NOOP, txListKb, txRowLabel } from "@/lib/bot/admin";
import { layoutInlineKeyboard } from "@/lib/bot/keyboard-layout";
import { adminRequirement } from "@/lib/bot/admin-permissions";

// 1405/08/22 Tehran
const d = new Date("2026-11-13T10:00:00Z");
const tx = (id: string, type: string, amountToman: number) => ({
  id,
  type,
  amountToman,
  createdAt: d,
});
const texts = (k: ReturnType<typeof txListKb>) =>
  layoutInlineKeyboard(k.inline_keyboard ?? []).map((r) => r.map((b) => b.text));
const datas = (k: ReturnType<typeof txListKb>) =>
  layoutInlineKeyboard(k.inline_keyboard ?? []).map((r) =>
    r.map((b) => (b as { callback_data?: string }).callback_data),
  );

describe("user transactions menu", () => {
  it("labels each transaction as icon amount | kind | date", () => {
    expect(txRowLabel(tx("a", "adjustment", 50000))).toBe("➕ ۵۰٬۰۰۰ | اصلاح | ۰۸/۲۲");
    expect(txRowLabel(tx("a", "adjustment", -20000))).toBe("➖ ۲۰٬۰۰۰ | اصلاح | ۰۸/۲۲");
    expect(txRowLabel(tx("a", "service_purchase", -60000))).toBe("🛒 ۶۰٬۰۰۰ | خرید | ۰۸/۲۲");
    expect(txRowLabel(tx("a", "deposit", 100000))).toBe("💳 ۱۰۰٬۰۰۰ | شارژ | ۰۸/۲۲");
    expect(txRowLabel(tx("a", "referral_reward", 15000))).toBe("🎁 ۱۵٬۰۰۰ | دعوت | ۰۸/۲۲");
  });

  it("puts one transaction per row, then the pager, then profile beside back", () => {
    const k = txListKb([tx("a", "adjustment", 50000), tx("b", "deposit", 100000)], {
      base: "admin:ut:7",
      backTo: "admin:uw:7",
      page: 0,
      total: 10,
      profileOf: 7,
    });
    expect(texts(k)).toEqual([
      ["➕ ۵۰٬۰۰۰ | اصلاح | ۰۸/۲۲"],
      ["💳 ۱۰۰٬۰۰۰ | شارژ | ۰۸/۲۲"],
      ["◀️ قبلی", "۱ / ۲", "بعدی ▶️"],
      ["👤 پروفایل کاربر", "↩️ بازگشت"],
    ]);
    expect(datas(k)).toEqual([
      ["admin:tx:a"],
      ["admin:tx:b"],
      [TX_NOOP, TX_NOOP, "admin:ut:7:1"],
      ["admin:u:7", "admin:uw:7"],
    ]);
  });

  it("disables next on the last page and hides the pager with a single page", () => {
    const last = txListKb([tx("a", "deposit", 1)], {
      base: "admin:ut:7",
      backTo: "admin:uw:7",
      page: 1,
      total: 10,
      profileOf: 7,
    });
    expect(datas(last)[1]).toEqual(["admin:ut:7:0", TX_NOOP, TX_NOOP]);
    const one = txListKb([tx("a", "deposit", 1)], {
      base: "admin:ut:7",
      backTo: "admin:uw:7",
      page: 0,
      total: 1,
      profileOf: 7,
    });
    expect(texts(one)).toEqual([["💳 ۱ | شارژ | ۰۸/۲۲"], ["👤 پروفایل کاربر", "↩️ بازگشت"]]);
  });

  it("the page-number button needs the same access as the list", () => {
    expect(adminRequirement(TX_NOOP)).toEqual(adminRequirement("admin:ut:7:0"));
  });

  it("fits seven transactions on one page", () => {
    const seven = txListKb([tx("a", "deposit", 1)], {
      base: "admin:ut:7",
      backTo: "admin:uw:7",
      page: 0,
      total: 7,
      profileOf: 7,
    });
    expect(texts(seven)).toEqual([["💳 ۱ | شارژ | ۰۸/۲۲"], ["👤 پروفایل کاربر", "↩️ بازگشت"]]);
    const eight = txListKb([tx("a", "deposit", 1)], {
      base: "admin:ut:7",
      backTo: "admin:uw:7",
      page: 0,
      total: 8,
      profileOf: 7,
    });
    expect(texts(eight)).toContainEqual(["◀️ قبلی", "۱ / ۲", "بعدی ▶️"]);
  });
});
