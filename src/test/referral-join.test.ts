import { describe, expect, it, vi, beforeEach } from "vitest";

const state = vi.hoisted(() => ({ rpc: vi.fn() }));
vi.mock("@/lib/bot/db.server", async (orig) => ({
  ...(await orig<any>()),
  adminDb: () => ({ rpc: state.rpc }),
}));

import { rewardReferralOnJoin } from "@/lib/bot/repository";

describe("invite reward is paid when the friend joins", () => {
  beforeEach(() => vi.clearAllMocks());
  it("credits through the atomic join function and reports the inviter's new balance", async () => {
    state.rpc.mockResolvedValue({
      data: { paid: true, referrerUserId: 12, rewardToman: 50000, newBalance: 50000 },
      error: null,
    });
    await expect(rewardReferralOnJoin("ref-1")).resolves.toEqual({
      referrerUserId: 12,
      rewardToman: 50000,
      newBalance: 50000,
    });
    expect(state.rpc).toHaveBeenCalledExactlyOnceWith("apexnet_reward_referral_on_join", {
      p_referral_id: "ref-1",
    });
  });
  it("pays nothing when the program is off or the reward was already paid", async () => {
    state.rpc.mockResolvedValue({ data: { paid: false }, error: null });
    await expect(rewardReferralOnJoin("ref-1")).resolves.toBeNull();
  });
  it("never breaks the friend's /start on a database error", async () => {
    state.rpc.mockResolvedValue({ data: null, error: { message: "down" } });
    await expect(rewardReferralOnJoin("ref-1")).resolves.toBeNull();
  });
});
