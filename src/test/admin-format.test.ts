import { describe, expect, it } from "vitest";
import { adminRow } from "@/lib/bot/admin-ui";
import { adminAlertCaption } from "@/lib/bot/card-payments";

// Owner's admin template: "<b>{emoji} {title}</b>", one-sentence description, "{emoji} {label}: {value}" rows, closing note.
describe("admin message template", () => {
  it("rows use 'emoji label: value' with no space before the colon", () => {
    expect(adminRow("🆔", "شناسه", "123")).toBe("🆔 شناسه: 123");
  });
  it("the card receipt alert follows title / description / rows / note", () => {
    const text = adminAlertCaption(
      { id: "p1", userId: 1, amount: 150000, publicId: "12345678" } as never,
      { firstName: "Ali", lastName: null, telegramId: "42" } as never,
      null,
    );
    const blocks = text.split("\n\n");
    expect(blocks[0]).toBe("<b>💳 رسید جدید</b>");
    expect(blocks[1]).toBe("یک رسید کارت‌به‌کارت برای بررسی رسیده است.");
    expect(blocks[2]?.split("\n")[0]).toBe("👤 کاربر: Ali");
    expect(blocks[3]).toBe("💡 رسید را با مبلغ و کارت مقصد مقایسه کنید.");
  });
});
