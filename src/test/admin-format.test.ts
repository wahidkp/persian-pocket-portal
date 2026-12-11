import { describe, expect, it } from "vitest";
import { adminRow } from "@/lib/bot/admin-ui";

// Owner's admin template: "<b>{emoji} {title}</b>", one-sentence description, "{emoji} {label}: {value}" rows, closing note.
describe("admin message template", () => {
  it("rows use 'emoji label: value' with no space before the colon", () => {
    expect(adminRow("🆔", "شناسه", "123")).toBe("\u200F🆔 شناسه: 123");
  });
});
