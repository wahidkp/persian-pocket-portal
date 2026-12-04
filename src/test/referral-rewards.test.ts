import { describe, expect, it, vi, beforeEach } from "vitest";
import {
  notifyReferralJoinReward,
  validReferralRewardAmount,
  handleReferralCallback,
} from "@/lib/bot/referrals";

const state = vi.hoisted(() => ({ rpc: vi.fn(), getUser: vi.fn(), claim: vi.fn() }));
vi.mock("@/lib/bot/db.server", () => ({
  adminDb: () => ({ rpc: state.rpc }),
  unwrap: (r: any) => r.data,
}));
vi.mock("@/lib/bot/repository", () => ({
  getUserById: state.getUser,
  claimReferralReward: state.claim,
}));

describe("referral reward rules", () => {
  beforeEach(() => vi.clearAllMocks());
  it("tells the inviter a friend joined, with the credited reward and no claim button", async () => {
    state.getUser.mockResolvedValue({ telegramId: "123456", language: "fa" });
    const sendMessage = vi.fn();
    await notifyReferralJoinReward({ sendMessage } as any, {
      referrerUserId: 12,
      rewardToman: 50000,
      newBalance: 50000,
    });
    expect(state.getUser).toHaveBeenCalledExactlyOnceWith(12);
    expect(sendMessage.mock.calls[0]?.[0]).toBe("123456");
    expect(sendMessage.mock.calls[0]?.[1]).toContain("۵۰٬۰۰۰");
    const buttons = sendMessage.mock.calls[0]?.[2].reply_markup.inline_keyboard
      .flat()
      .map((b: any) => b.callback_data);
    expect(buttons.some((d: string) => d.startsWith("referral:claim:"))).toBe(false);
  });
  it("notification failures never reject the friend's /start", async () => {
    state.getUser.mockRejectedValue(new Error("unavailable"));
    await expect(
      notifyReferralJoinReward({} as any, {
        referrerUserId: 12,
        rewardToman: 50000,
        newBalance: 50000,
      }),
    ).resolves.toBeUndefined();
  });
  it("claims using the authenticated Telegram user's internal id, never a supplied amount", async () => {
    state.claim.mockResolvedValue({ ok: true, rewardToman: 25000, newBalance: 50000 });
    const ctx = { reply: vi.fn() };
    await handleReferralCallback(
      ctx as any,
      "referral:claim:11111111-1111-1111-1111-111111111111",
      { id: 12, language: "fa" } as any,
    );
    expect(state.claim).toHaveBeenCalledExactlyOnceWith("11111111-1111-1111-1111-111111111111", 12);
  });
  it("admin amounts accept zero and nonnegative whole toman, not negatives", () => {
    expect(validReferralRewardAmount(0)).toBe(true);
    expect(validReferralRewardAmount(500)).toBe(true);
    expect(validReferralRewardAmount(-1)).toBe(false);
    expect(validReferralRewardAmount(1.5)).toBe(false);
  });
});
