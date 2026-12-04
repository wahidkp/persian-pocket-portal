import { describe, expect, it } from "vitest";

import { formatUsageProgress } from "@/lib/bot/messages";

describe("formatUsageProgress", () => {
  it("formats a real 15 percent usage in Persian", () => {
    expect(formatUsageProgress(15, 100, "fa")).toBe("📈 میزان مصرف:\n۱۵٪ ██░░░░░░░░");
  });

  it("clamps usage to the zero and one hundred percent boundaries", () => {
    expect(formatUsageProgress(-1, 100, "en")).toBe("📈 Usage:\n0% ░░░░░░░░░░");
    expect(formatUsageProgress(120, 100, "en")).toBe("📈 Usage:\n100% ██████████");
  });

  it("handles an invalid zero allowance safely", () => {
    expect(formatUsageProgress(50, 0, "fa")).toBe("📈 میزان مصرف:\n۰٪ ░░░░░░░░░░");
  });
});
