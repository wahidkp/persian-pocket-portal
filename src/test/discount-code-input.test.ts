import { describe, expect, it } from "vitest";
import {
  DC_ERR,
  DC_QUICK_REASON,
  DC_WARN,
  dcApplyTyped,
  dcNormalizeCode,
  dcDraftInput,
  dcFieldPatch,
  dcNext,
  dcPrev,
  dcStepView,
  parseDiscountQuick,
  type DcDraft,
} from "@/lib/bot/admin";
import { adminRequirement } from "@/lib/bot/admin-permissions";

const q = (...p: string[]) => p.join(" | ");
const valid = ["NEW20", "%", "20", "50000", "200", "1499/01/01"];
const withPart = (n: number, v: string) => q(...valid.map((x, i) => (i === n - 1 ? v : x)));
const draft = (o: Partial<DcDraft> = {}): DcDraft => ({
  code: "NEW20",
  type: "percent",
  value: 20,
  cap: 30000,
  min: null,
  limit: null,
  perUser: 1,
  exp: null,
  ...o,
});

describe("discount quick create (one message separated by |)", () => {
  it("accepts Persian digits, uppercases the code and maps - to none", () => {
    expect(parseDiscountQuick(q("new20", "T", "۵۰٬۰۰۰", "-", "-", "-"))).toEqual({
      ok: true,
      value: {
        code: "NEW20",
        type: "fixed",
        value: 50000,
        cap: null,
        min: null,
        limit: null,
        perUser: 1,
        exp: null,
      },
    });
  });
  it("reads % as percent and 0 minimum as no minimum", () => {
    const r = parseDiscountQuick(withPart(4, "0"));
    expect(r.ok && r.value.type).toBe("percent");
    expect(r.ok && r.value.min).toBe(null);
  });
  it("requires exactly 6 parts", () => {
    expect(parseDiscountQuick(q(...valid.slice(0, 5)))).toMatchObject({
      ok: false,
      field: 0,
      reason: DC_QUICK_REASON.count,
    });
  });
  it("allows only letters and digits in the code", () => {
    expect(parseDiscountQuick(withPart(1, "AB"))).toMatchObject({ field: 1 });
  });
  it("only accepts % or T as type", () => {
    expect(parseDiscountQuick(withPart(2, "درصدی"))).toMatchObject({
      field: 2,
      reason: DC_QUICK_REASON.type,
    });
  });
  it("keeps percent between 1 and 100", () => {
    expect(parseDiscountQuick(withPart(3, "101"))).toMatchObject({
      field: 3,
      reason: DC_QUICK_REASON.pct,
    });
    expect(parseDiscountQuick(withPart(3, "0"))).toMatchObject({ field: 3 });
    expect(parseDiscountQuick(withPart(3, "100")).ok).toBe(true);
  });
  it("reports capacity as field 5 and a past date as field 6", () => {
    expect(parseDiscountQuick(withPart(5, "abc"))).toMatchObject({
      field: 5,
      reason: DC_QUICK_REASON.number,
    });
    expect(parseDiscountQuick(withPart(6, "1400/01/01"))).toMatchObject({
      field: 6,
      reason: DC_QUICK_REASON.date,
    });
  });
});

describe("discount 6-step wizard", () => {
  it("goes code → type → value → uses → days → minimum → review", () => {
    expect(["1", "2", "3", "4", "5", "6"].map((st) => dcNext(st as "1"))).toEqual([
      "2",
      "3",
      "4",
      "5",
      "6",
      "c",
    ]);
  });
  it("back goes one step and step 1 has none", () => {
    expect(dcPrev("1")).toBeNull();
    expect(dcPrev("2")).toBe("1");
    expect(dcPrev("4")).toBe("3");
    expect(dcPrev("6")).toBe("5");
  });
  it("numbers steps out of 6 and shows the value from step 4", () => {
    expect(dcStepView("4", draft())[0]).toContain("🧭 مرحله: ۴ از ۶");
    expect(dcStepView("4", draft())[0]).toContain("💰 مقدار: ۲۰٪");
    expect(dcStepView("3", draft())[0]).not.toContain("💰 مقدار: ۲۰٪");
  });
  it("normalizes codes and allows - and _", () => {
    expect(dcNormalizeCode("new year_20")).toBe("NEWYEAR_20");
    expect(dcNormalizeCode("AB")).toBeNull();
    expect(dcNormalizeCode("کد")).toBeNull();
  });
  it("percent must be 1..100, fixed any positive number", () => {
    expect(dcApplyTyped("3", draft({ value: null }), "۲۵")).toEqual({
      ok: true,
      draft: draft({ value: 25 }),
    });
    expect(dcApplyTyped("3", draft(), "150")).toEqual({ ok: false, error: DC_WARN.pct });
    expect(dcApplyTyped("3", draft({ type: "fixed" }), "abc")).toEqual({
      ok: false,
      error: DC_WARN.number,
    });
    expect(dcApplyTyped("3", draft({ type: "fixed" }), "200000")).toMatchObject({ ok: true });
  });
  it("stores uses, validity days and minimum", () => {
    expect(dcApplyTyped("4", draft(), "۱۰۰")).toEqual({ ok: true, draft: draft({ limit: 100 }) });
    expect(dcApplyTyped("5", draft(), "30")).toEqual({
      ok: true,
      draft: draft({ days: 30, exp: null }),
    });
    expect(dcApplyTyped("6", draft(), "0")).toEqual({ ok: false, error: DC_WARN.number });
  });
  it("converts validity days to an expiry when saving; no days means no expiry", () => {
    expect(dcDraftInput(draft({ days: 30 }))?.expiresAt).toBeInstanceOf(Date);
    expect(dcDraftInput(draft({ days: null }))?.expiresAt).toBeNull();
  });
});

describe("discount draft before saving", () => {
  it("drops the cap for fixed codes and keeps the per-user limit", () => {
    expect(dcDraftInput(draft({ type: "fixed", value: 50000, perUser: 0 }))).toMatchObject({
      maxDiscountToman: null,
      usageLimitPerUser: 0,
      discountType: "fixed",
    });
  });
  it("rejects incomplete drafts and percent above 100", () => {
    expect(dcDraftInput(draft({ value: null }))).toBeNull();
    expect(dcDraftInput(draft({ value: 150 }))).toBeNull();
  });
});

describe("discount single-field edit", () => {
  it("rejects percent above 100 with the specific error", () => {
    expect(dcFieldPatch({ discountType: "percent" }, "v", "120")).toEqual({
      ok: false,
      error: DC_ERR.pct,
    });
  });
  it("treats 0 minimum order as no minimum", () => {
    expect(dcFieldPatch({ discountType: "fixed" }, "m", "۰")).toEqual({
      ok: true,
      patch: { minOrderToman: null },
    });
  });
});

describe("discount permissions", () => {
  it("keeps every discount button in the finance section and fails closed for unknown ones", () => {
    for (const a of [
      "admin:dcok",
      "admin:dcq",
      "admin:dcw",
      "admin:dcwt:p",
      "admin:dcwu",
      "admin:dcwm",
      "admin:dcwe:7",
      "admin:dcwr",
      "admin:dcwb",
      "admin:dccf",
      "admin:dccx",
      "admin:dcev:x:u:1",
      "admin:dcef:x:v",
      "admin:dcconfirm:x",
      "admin:dcw:1:0:x",
    ]) {
      expect(adminRequirement(a)).toBe("finance");
    }
    expect(adminRequirement("admin:dczz")).toBeNull();
  });
});
