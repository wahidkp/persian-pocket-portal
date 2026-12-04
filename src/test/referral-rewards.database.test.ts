import { describe, expect, it } from "vitest";
import postgres from "postgres";

const url = process.env["REFERRAL_TEST_DATABASE_URL"];
const rollback = new Error("rollback test fixtures");

// Each real database test rolls back its fixtures and the singleton settings.
async function fixture(
  run: (
    sql: any,
    data: {
      inviter: number;
      buyer: number;
      other: number;
      service: string;
      referral: string;
      server: string;
    },
  ) => Promise<void>,
) {
  if (!url) throw new Error("Database test connection unavailable");
  const db = postgres(url, { max: 1, prepare: false });
  try {
    await db.begin(async (sql: any) => {
      const key = crypto.randomUUID();
      const users =
        await sql`INSERT INTO public.apexnet_users(telegram_id,first_name,referral_code) VALUES
        (${"test-inviter-" + key},'Test','I' || ${key}),
        (${"test-buyer-" + key},'Test','B' || ${key}),
        (${"test-other-" + key},'Test','O' || ${key}) RETURNING id`;
      const [server] =
        await sql`INSERT INTO public.apexnet_servers(name,location,flag,panel_url,username,encrypted_password,inbound_id,price_per_gb_day_toman)
        VALUES ('Test','Test','','https://example.invalid','test','test','1',1) RETURNING id`;
      const [service] =
        await sql`INSERT INTO public.apexnet_services(user_id,server_id,client_uuid,client_email,volume_gb,duration_days,expires_at,status)
        VALUES (${users[1].id},${server.id},${key},${key},1,30,now()+interval '30 days','active') RETURNING id`;
      const [referral] =
        await sql`INSERT INTO public.apexnet_referrals(referrer_user_id,referred_user_id) VALUES(${users[0].id},${users[1].id}) RETURNING id`;
      await sql`INSERT INTO public.apexnet_referral_settings(id,enabled,reward_toman) VALUES(true,true,25000)
        ON CONFLICT(id) DO UPDATE SET enabled=true,reward_toman=25000`;
      await run(sql, {
        inviter: users[0].id,
        buyer: users[1].id,
        other: users[2].id,
        service: service.id,
        referral: referral.id,
        server: server.id,
      });
      throw rollback;
    });
  } catch (error) {
    if (error !== rollback) throw error;
  } finally {
    await db.end();
  }
}

describe.skipIf(!url)("atomic referral rewards in the real database", () => {
  it("pays the inviter on join exactly once", async () => {
    await fixture(async (sql, d) => {
      const [first] = await sql`SELECT public.apexnet_reward_referral_on_join(${d.referral}) AS r`;
      expect(first.r).toEqual({
        paid: true,
        referrerUserId: d.inviter,
        rewardToman: 25000,
        newBalance: 25000,
      });
      const [second] = await sql`SELECT public.apexnet_reward_referral_on_join(${d.referral}) AS r`;
      expect(second.r).toEqual({ paid: false });
      const [after] =
        await sql`SELECT balance_toman FROM public.apexnet_users WHERE id=${d.inviter}`;
      expect(Number(after.balance_toman)).toBe(25000);
    });
  });
  it("does not auto-credit and credits a claimed reward exactly once", async () => {
    await fixture(async (sql, d) => {
      const [offer] =
        await sql`SELECT public.apexnet_prepare_referral_reward(${d.buyer},${d.service}) AS r`;
      expect(offer.r.available).toBe(true);
      const [before] =
        await sql`SELECT balance_toman FROM public.apexnet_users WHERE id=${d.inviter}`;
      expect(before.balance_toman).toBe(0);
      const [claim] =
        await sql`SELECT public.apexnet_claim_referral_reward(${d.referral},${d.inviter}) AS r`;
      expect(claim.r).toEqual({ ok: true, rewardToman: 25000, newBalance: 25000 });
      const [again] =
        await sql`SELECT public.apexnet_claim_referral_reward(${d.referral},${d.inviter}) AS r`;
      expect(again.r.error).toBe("already_claimed");
      const [transactions] =
        await sql`SELECT count(*)::int AS n,sum(amount_toman)::int AS amount FROM public.apexnet_wallet_transactions WHERE user_id=${d.inviter} AND type='referral_reward'`;
      expect(transactions).toEqual({ n: 1, amount: 25000 });
    });
  });
  it("rejects claims from anyone except the inviter", async () => {
    await fixture(async (sql, d) => {
      await sql`SELECT public.apexnet_prepare_referral_reward(${d.buyer},${d.service})`;
      const [claim] =
        await sql`SELECT public.apexnet_claim_referral_reward(${d.referral},${d.other}) AS r`;
      expect(claim.r.error).toBe("not_found");
    });
  });
  it("rechecks disabled settings at claim time", async () => {
    await fixture(async (sql, d) => {
      await sql`SELECT public.apexnet_prepare_referral_reward(${d.buyer},${d.service})`;
      await sql`UPDATE public.apexnet_referral_settings SET enabled=false WHERE id=true`;
      const [claim] =
        await sql`SELECT public.apexnet_claim_referral_reward(${d.referral},${d.inviter}) AS r`;
      expect(claim.r.error).toBe("disabled");
    });
  });
  it("excludes free trials", async () => {
    await fixture(async (sql, d) => {
      await sql`UPDATE public.apexnet_services SET is_trial=true WHERE id=${d.service}`;
      const [offer] =
        await sql`SELECT public.apexnet_prepare_referral_reward(${d.buyer},${d.service}) AS r`;
      expect(offer.r.available).toBe(false);
    });
  });
  it("excludes a buyer's second completed purchase", async () => {
    await fixture(async (sql, d) => {
      const key = crypto.randomUUID();
      await sql`INSERT INTO public.apexnet_services(user_id,server_id,client_uuid,client_email,volume_gb,duration_days,expires_at,status)
        VALUES (${d.buyer},${d.server},${key},${key},1,30,now(),'expired')`;
      const [offer] =
        await sql`SELECT public.apexnet_prepare_referral_reward(${d.buyer},${d.service}) AS r`;
      expect(offer.r.available).toBe(false);
    });
  });
  it("does not accept a claim before a qualifying purchase", async () => {
    await fixture(async (sql, d) => {
      const [claim] =
        await sql`SELECT public.apexnet_claim_referral_reward(${d.referral},${d.inviter}) AS r`;
      expect(claim.r.error).toBe("not_found");
    });
  });
});
