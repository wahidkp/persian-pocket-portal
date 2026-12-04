import { describe, expect, it } from "vitest";
import { PUBLIC_ID_PATTERN, normalizePublicId } from "@/lib/bot/public-id";

describe("public id search input", () => {
  it("treats ax456566 and AX-456566 as the same id", () => {
    expect(normalizePublicId("ax456566")).toBe("AX-456566");
    expect(normalizePublicId("AX-456566")).toBe("AX-456566");
  });
  it("upper-cases and removes spaces", () => {
    expect(normalizePublicId("  ax 456 566 ")).toBe("AX-456566");
    expect(normalizePublicId("Ax-456566")).toBe("AX-456566");
  });
  it("accepts the bare number, Persian digits included", () => {
    expect(normalizePublicId("456566")).toBe("AX-456566");
    expect(normalizePublicId("۴۵۶۵۶۶")).toBe("AX-456566");
  });
  it("rejects anything outside AX-100000..AX-999999 and the old formats", () => {
    for (const bad of [
      "AX-099999",
      "AX-45656",
      "AX-4565667",
      "AX-#456566",
      "#456566",
      "OR-7K3M9X",
      "PY-4K7M2X",
      "3f2a9c1e",
      "user@apex",
      "",
    ]) {
      expect(normalizePublicId(bad)).toBeNull();
    }
  });
  it("shows ids without #", () => {
    expect(PUBLIC_ID_PATTERN.test("AX-456566")).toBe(true);
    expect(PUBLIC_ID_PATTERN.test("AX-#456566")).toBe(false);
  });
});
