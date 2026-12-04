import { describe, expect, it } from "vitest";
import { usageBar, usagePage, usageState } from "@/lib/bot/usage";

const GB = 1024 ** 3;
const now = new Date("2026-10-21T12:00:00Z");
const later = new Date("2026-11-20T12:00:00Z");
const base = {
  serviceId: "00000000-0000-0000-0000-000000000000",
  code: "AX-456566",
  expiresAt: later,
  now,
};

describe("service usage page", () => {
  it("fills cells by floor(percent/10), full only at 100%", () => {
    expect(usageBar(95)).toBe("█████████░");
    expect(usageBar(0)).toBe("░░░░░░░░░░");
    expect(usageBar(100)).toBe("██████████");
  });

  it("maps usage thresholds to statuses", () => {
    expect(usageState(69, false)).toBe("active");
    expect(usageState(70, false)).toBe("low");
    expect(usageState(90, false)).toBe("almost");
    expect(usageState(100, false)).toBe("expired");
    expect(usageState(10, true)).toBe("expired");
  });

  it("shows low-volume warning with refresh and no usage button", () => {
    const { text, keyboard } = usagePage({ ...base, usedBytes: 8 * GB, totalBytes: 10 * GB }, "en");
    expect(text).toContain("🟡 Status : Running low");
    expect(text).not.toContain("3X-UI");
    const data = keyboard.inline_keyboard
      .flat()
      .map((b) => ("callback_data" in b ? b.callback_data : ""));
    expect(data.some((d) => d.startsWith("service:refresh:"))).toBe(true);
    expect(data.some((d) => d.startsWith("service:usage:"))).toBe(false);
  });

  it("shows unlimited without bar and MB for small volumes in Persian", () => {
    const { text } = usagePage({ ...base, usedBytes: 200 * 1024 ** 2, totalBytes: 0 }, "fa");
    expect(text).toContain("حجم کل : نامحدود");
    expect(text).toContain("۲۰۰ مگابایت");
    expect(text).not.toContain("░");
  });
});
