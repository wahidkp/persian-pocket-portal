import { describe, expect, it } from "vitest";
import { cardSettingError, parseCardNumberInput, validRejectionReason } from "@/lib/bot/admin";
import { adminRequirement, canAccess, type AdminRecord } from "@/lib/bot/admin-permissions";
import { reportScreen, type ReportStats } from "@/lib/bot/dashboard";

describe("finance input rules", () => {
  it("accepts exactly sixteen digits, including Persian digits, but not spaces", () => {
    expect(parseCardNumberInput("1234567890123456")).toBe("1234567890123456");
    expect(parseCardNumberInput("۱۲۳۴۵۶۷۸۹۰۱۲۳۴۵۶")).toBe("1234567890123456");
    expect(parseCardNumberInput("1234 567890123456")).toBeNull();
    expect(parseCardNumberInput("123456789012345")).toBeNull();
  });

  it("accepts rejection reasons from one through two hundred characters", () => {
    expect(validRejectionReason(" ")).toBe(false);
    expect(validRejectionReason("رسید نامعتبر است")).toBe(true);
    expect(validRejectionReason("ا".repeat(200))).toBe(true);
    expect(validRejectionReason("ا".repeat(201))).toBe(false);
  });

  it("requires minimum order to stay below maximum", () => {
    expect(cardSettingError("min", 50000, 0, 50000)).toBe("حداقل باید کمتر از حداکثر باشد.");
    expect(cardSettingError("min", 49999, 0, 50000)).toBeNull();
  });

  it("requires maximum order to stay above minimum", () => {
    expect(cardSettingError("max", 50000, 50000, 0)).toBe("حداکثر باید بیشتر از حداقل باشد.");
    expect(cardSettingError("max", 50001, 50000, 0)).toBeNull();
  });

  it("accepts payment windows from five through one hundred eighty minutes", () => {
    expect(cardSettingError("window", 4, 0, 0)).not.toBeNull();
    expect(cardSettingError("window", 5, 0, 0)).toBeNull();
    expect(cardSettingError("window", 180, 0, 0)).toBeNull();
    expect(cardSettingError("window", 181, 0, 0)).not.toBeNull();
    expect(cardSettingError("window", null, 0, 0)).not.toBeNull();
  });
});

describe("finance report comparisons", () => {
  it("compares a custom range with the immediately preceding period", () => {
    const stats = (users: number, sales: number): ReportStats => ({
      users,
      paid: 0,
      sales,
      newServices: 0,
      renewals: 0,
      tickets: 0,
      solved: 0,
    });
    const screen = reportScreen({
      kind: "c",
      range: { from: 0, to: 86400000 },
      cur: stats(24, 110000),
      prev: stats(20, 100000),
      finance: true,
      refresh: "admin:rep:c:14050801:14050827",
      customDays: 27,
      rangeLabel: "1405/08/01 تا 1405/08/27",
    });
    expect(screen.text).toContain("(+۲۰٪)");
    expect(screen.text).toContain("(+۱۰٪)");
    expect(screen.text).toContain("۱۱۰٬۰۰۰ تومان");
  });
});

describe("finance report permissions", () => {
  it("lets a finance admin open fixed and custom financial reports", () => {
    const limited = {
      level: "limited",
      status: "active",
      allowed_sections: ["finance"],
    } as AdminRecord;
    for (const action of ["rep", "repc", "fstat"]) {
      expect(adminRequirement(`admin:${action}`)).toBe("finance");
      expect(canAccess(limited, adminRequirement(`admin:${action}`))).toBe(true);
    }
  });
});
