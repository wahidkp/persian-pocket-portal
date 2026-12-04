import { describe, expect, it } from "vitest";
import { adminLabelTarget, adminMainKeyboard } from "@/lib/bot/admin";
import { mainKeyboard, menuActionFromLabel } from "@/lib/bot/keyboards";
import { menus, type MenuButton } from "@/lib/telegram-preview/menu-config";

const owner = {
  telegram_id: "1",
  name: "Owner",
  username: null,
  level: "owner" as const,
  allowed_sections: [],
  status: "active" as const,
  added_by: "env",
  created_at: "2026-11-30T00:00:00Z",
  last_active_at: null,
};
const label = (button: MenuButton) => `${button.emoji} ${button.label}`;

describe("actual bot menus match the selected preview", () => {
  it("uses the exact user keyboard and routes every button", () => {
    const rows = menus.user.rows.map((row) => row.map(label));
    expect(
      mainKeyboard("fa")
        .build()
        .map((row) => row.map((button) => (typeof button === "string" ? button : button.text))),
    ).toEqual(rows);
    for (const text of rows.flat()) expect(menuActionFromLabel(text)).not.toBeNull();
  });

  it("uses the exact admin reply keyboard and routes every button", () => {
    const rows = menus.admin.rows.map((row) => row.map(label));
    if (menus.admin.fullWidth) rows.push([label(menus.admin.fullWidth)]);
    expect(
      adminMainKeyboard(owner)
        .build()
        .map((row) => row.map((button) => (typeof button === "string" ? button : button.text))),
    ).toEqual(rows);
    for (const text of rows.flat()) expect(adminLabelTarget(text)).not.toBeNull();
  });
});
