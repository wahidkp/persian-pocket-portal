import { describe, expect, it } from "vitest";
import { adminDb, unwrap } from "@/lib/bot/db.server";
// Runs against a real database: opt in with RUN_DB_TESTS=1 so normal test runs never touch live bot data.
const available =
  process.env["RUN_DB_TESTS"] === "1" &&
  Boolean(process.env["SUPABASE_URL"] && process.env["SUPABASE_SERVICE_ROLE_KEY"]);
const owner = "8461877328";
describe.skipIf(!available)("stored immutable Telegram owner", () => {
  it.each(["remove", "disable", "level_change"])(
    "rejects direct %s against owner",
    async (action) => {
      const r = unwrap(
        await adminDb().rpc("apexnet_manage_admin", {
          p_actor: owner,
          p_target: owner,
          p_action: action,
          p_level: "limited",
          p_section: null,
        }),
      ) as { changed: boolean; admin?: { level: string; status: string } };
      expect(r.changed).toBe(false);
      const current = unwrap(
        await adminDb()
          .from("apexnet_admins")
          .select("level,status")
          .eq("telegram_id", owner)
          .maybeSingle(),
      ) as { level: string; status: string } | null;
      expect(current).toEqual({ level: "owner", status: "active" });
    },
  );
  it("rejects a non-owner management operation", async () => {
    const r = await adminDb().rpc("apexnet_manage_admin", {
      p_actor: "9999999999999999",
      p_target: owner,
      p_action: "disable",
      p_level: null,
      p_section: null,
    });
    expect(r.error).not.toBeNull();
  });
  it("does not reimport configured admins after first bootstrap", async () => {
    const before = unwrap(
      await adminDb().from("apexnet_admins").select("telegram_id").order("telegram_id"),
    );
    unwrap(await adminDb().rpc("apexnet_bootstrap_admins", { p_ids: [owner, "9999999999999999"] }));
    const after = unwrap(
      await adminDb().from("apexnet_admins").select("telegram_id").order("telegram_id"),
    );
    expect(after).toEqual(before);
  });
  it("throttles activity timestamp updates within one minute", async () => {
    unwrap(await adminDb().rpc("apexnet_touch_admin", { p_id: owner }));
    const first = unwrap(
      await adminDb()
        .from("apexnet_admins")
        .select("last_active_at")
        .eq("telegram_id", owner)
        .maybeSingle(),
    );
    unwrap(await adminDb().rpc("apexnet_touch_admin", { p_id: owner }));
    const second = unwrap(
      await adminDb()
        .from("apexnet_admins")
        .select("last_active_at")
        .eq("telegram_id", owner)
        .maybeSingle(),
    );
    expect(first).not.toBeNull();
    expect(second).toEqual(first);
  });
});
