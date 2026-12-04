import { describe, expect, it } from "vitest";
import { layoutInlineKeyboard } from "@/lib/bot/keyboard-layout";
import {
  ITEM_PAGE,
  clipLabel,
  itemGrid,
  orderItemLabel,
  serviceItemLabel,
  userItemLabel,
} from "@/lib/bot/item-grid";

const btns = (rows: [string, string][][]) =>
  rows.map((r) => r.map(([text, callback_data]) => ({ text, callback_data })));

describe("admin item buttons", () => {
  it("labels a service with its upper-case code", () => {
    expect(serviceItemLabel("ax-456566")).toBe("📦 AX-456566");
  });
  it("labels a user with the full name", () => {
    expect(userItemLabel("Wahid Parsa")).toBe("👤 Wahid Parsa");
  });
  it("labels an order with its public id and status", () => {
    expect(orderItemLabel("AX-456566", "active")).toBe("🛒 | AX-456566 | ✅");
    expect(orderItemLabel("AX-456566", "provisioning")).toBe("🛒 | AX-456566 | ⏳");
    expect(orderItemLabel("AX-456566", "failed")).toBe("🛒 | AX-456566 | 🔴");
  });
  it("cuts values longer than 14 characters with an ellipsis", () => {
    expect(clipLabel("Abcdefghijklmnop")).toBe("Abcdefghijklmn…");
    expect(clipLabel("Abcdefghijklmn")).toBe("Abcdefghijklmn");
  });
  it("shows 4 items per page", () => {
    expect(ITEM_PAGE).toBe(4);
  });
  it("lays 4 items out as 2 rows of 2, before the action and last rows", () => {
    const items = itemGrid([
      ["a", "1"],
      ["b", "2"],
      ["c", "3"],
      ["d", "4"],
    ]);
    const out = layoutInlineKeyboard(
      btns([
        ...items,
        [
          ["◀️ قبلی", "p"],
          ["بعدی ▶️", "n"],
        ],
        [["↩️ بازگشت", "back"]],
      ]),
    );
    expect(out.map((r) => r.map((b) => b.text))).toEqual([
      ["a", "b"],
      ["c", "d"],
      ["◀️ قبلی", "بعدی ▶️"],
      ["↩️ بازگشت"],
    ]);
  });
  it("keeps a lone last item full width", () => {
    const out = layoutInlineKeyboard(
      btns([
        ...itemGrid([
          ["a", "1"],
          ["b", "2"],
          ["c", "3"],
        ]),
        [["🔎 جستجوی دوباره", "again"]],
        [["↩️ بازگشت", "back"]],
      ]),
    );
    expect(out.map((r) => r.map((b) => b.text))).toEqual([
      ["a", "b"],
      ["c"],
      ["🔎 جستجوی دوباره"],
      ["↩️ بازگشت"],
    ]);
  });
});
