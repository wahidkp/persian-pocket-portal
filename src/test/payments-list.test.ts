import { describe, expect, it } from "vitest";
import {
  financeKb,
  paymentListLabel,
  paymentsListKb,
  paymentsListText,
  renewalNoticeKb,
  renewalNoticeText,
} from "@/lib/bot/admin";
import { layoutInlineKeyboard } from "@/lib/bot/keyboard-layout";
import type { InlineKeyboardButton } from "grammy/types";

const labels = (rows: InlineKeyboardButton[][]) =>
  layoutInlineKeyboard(rows).map((r) => r.map((b) => b.text));

describe("payments list", () => {
  it("labels each payment with its review status and public id", () => {
    expect(paymentListLabel("approved", "AX-456566")).toBe("✅ | تأییدشده | AX-456566");
    expect(paymentListLabel("pending", "AX-931205")).toBe("🟡 | در انتظار | AX-931205");
    expect(paymentListLabel("rejected", "AX-720018")).toBe("🔴 | ردشده | AX-720018");
  });
  it("keeps filters first, one payment per row, then pager and back", () => {
    const rows = [
      { id: "a", status: "approved", public_id: "AX-456566" },
      { id: "b", status: "pending", public_id: "AX-931205" },
    ];
    const k = paymentsListKb(rows, "admin:fpay", 1, 30);
    expect(labels(k.inline_keyboard)).toEqual([
      ["🟡 در انتظار", "✅ تأییدشده"],
      ["🔴 ردشده", "همه"],
      ["✅ | تأییدشده | AX-456566"],
      ["🟡 | در انتظار | AX-931205"],
      ["⬅️ قبلی", "بعدی ➡️"],
      ["↩️ بازگشت"],
    ]);
  });
  it("shows card payment counters and page", () => {
    const t = paymentsListText(0, 1, 0, 0, 1);
    expect(t).toContain("✅ تأییدشده: ۱");
    expect(t).toContain("📄 صفحه: ۱ از ۱");
  });
});

describe("finance menu", () => {
  it("routes the requested finance actions to existing handlers", () => {
    expect(
      financeKb()
        .inline_keyboard.flat()
        .map((b) => ("callback_data" in b ? b.callback_data : null)),
    ).toEqual([
      "admin:fpay:0",
      "admin:ftx:0",
      "admin:fw",
      "admin:fref:0",
      "admin:rep",
      "admin:paycfg",
      "admin:home",
    ]);
  });
});

describe("renewal notice", () => {
  it("shows the added days and new end date with details and back side by side", () => {
    const t = renewalNoticeText("AX-999805", 7, new Date("2026-12-28T08:00:00Z"));
    expect(t).toContain("➕ مدت تمدید: ۷ روز");
    expect(t).toContain("<code>AX-999805</code>");
    expect(labels(renewalNoticeKb("svc-1").inline_keyboard)).toEqual([
      ["📦 جزئیات سرویس", "🔙 بازگشت"],
    ]);
    expect(renewalNoticeKb("svc-1").inline_keyboard[0]?.[0]).toMatchObject({
      callback_data: "service:view:svc-1",
    });
  });
});
