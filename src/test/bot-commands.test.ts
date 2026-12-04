import { describe, expect, it } from "vitest";
import { COMMAND_ACTIONS, publicCommands } from "@/lib/bot/commands";

describe("bot command menu", () => {
  it("lists the core commands in order, without admin", () => {
    expect(publicCommands(false, false).map((c) => c.command)).toEqual([
      "start",
      "menu",
      "buy",
      "services",
      "wallet",
      "support",
      "help",
    ]);
  });
  it("adds test and invite only when enabled", () => {
    expect(
      publicCommands(true, true)
        .map((c) => c.command)
        .slice(-2),
    ).toEqual(["test", "invite"]);
    expect(publicCommands(false, true).map((c) => c.command)).not.toContain("test");
    expect(publicCommands(true, false).map((c) => c.command)).not.toContain("invite");
  });
  it("names are lowercase latin and each maps to a menu screen", () => {
    for (const c of publicCommands(true, true)) {
      expect(c.command).toMatch(/^[a-z]+$/);
      if (c.command !== "start") expect(COMMAND_ACTIONS[c.command]).toBeTruthy();
    }
  });
});
