import { describe, expect, it } from "vitest";
import { MAX_CHANNELS, gateMessage } from "@/lib/bot/forced";
import { adminLabelTarget } from "@/lib/bot/admin";

const ch = (o: Partial<Parameters<typeof gateMessage>[0][number]>) => ({
  id: "x",
  chatId: -100,
  username: null,
  title: "T",
  inviteLink: null,
  isPrivate: false,
  enabled: true,
  botIsAdmin: true,
  createdAt: new Date(),
  ...o,
});

describe("forced channel membership", () => {
  it("allows at most 5 channels", () => expect(MAX_CHANNELS).toBe(5));

  it("routes the new admin button", () =>
    expect(adminLabelTarget("📌 عضویت اجباری")).toBe("admin:fc"));

  it("gives each missing channel a join button and ends with the check button", () => {
    const { keyboard } = gateMessage([
      ch({ username: "ApexNet" }),
      ch({ title: "Private", isPrivate: true, inviteLink: "https://t.me/+abc" }),
    ]);
    const rows = keyboard.inline_keyboard as any[][];
    expect(rows[0]![0].url).toBe("https://t.me/ApexNet");
    expect(rows[1]![0].url).toBe("https://t.me/+abc");
    expect(rows[2]![0].callback_data).toBe("fc:check");
  });
});
