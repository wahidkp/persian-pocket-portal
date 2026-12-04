import { describe, expect, it, vi } from "vitest";
import { setPurchaseDraft } from "@/lib/bot/repository";
import { mapService } from "@/lib/bot/db.server";

const db = vi.hoisted(() => ({ saved: null as Record<string, unknown> | null, upsert: vi.fn() }));
vi.mock("@/lib/bot/db.server", async (original) => ({
  ...(await original<typeof import("@/lib/bot/db.server")>()),
  adminDb: () => ({
    from: () => ({
      select: () => ({
        eq: () => ({ maybeSingle: async () => ({ data: db.saved, error: null }) }),
      }),
      upsert: db.upsert,
    }),
  }),
}));

describe("purchase draft storage", () => {
  it("starts buying and reads the location draft back with empty discount fields", async () => {
    db.saved = null;
    db.upsert.mockImplementation((payload: Record<string, unknown>) => {
      db.saved = payload;
      return { select: async () => ({ data: { user_id: 1 }, error: null }) };
    });
    const draft = await setPurchaseDraft(1, {
      step: "location",
      serverId: null,
      volumeGb: null,
      durationDays: null,
      quotedPriceToman: null,
      discountCodeId: null,
      discountCode: null,
      discountAmountToman: null,
    });
    expect(draft?.step).toBe("location");
    expect(db.upsert).toHaveBeenCalledWith(
      expect.objectContaining({
        user_id: 1,
        discount_code_id: null,
        discount_code: null,
        discount_amount_toman: null,
      }),
      { onConflict: "user_id" },
    );
  });

  it("preserves the 0.2 GB trial rather than the rounded legacy zero", () => {
    expect(mapService({ volume_gb: 0, volume_gb_exact: "0.200" }).volumeGb).toBe(0.2);
    expect(mapService({ volume_gb: 10 }).volumeGb).toBe(10);
  });
});
