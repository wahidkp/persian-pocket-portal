import { describe, expect, it } from "vitest";
import postgres from "postgres";

// Real database checks for generate_public_id; run only with RUN_DB_TESTS=1 and roll back everything.
const url = process.env["REFERRAL_TEST_DATABASE_URL"];
const run = process.env["RUN_DB_TESTS"] === "1" ? describe : describe.skip;
const rollback = new Error("rollback");

async function tx(fn: (sql: any) => Promise<void>) {
  if (!url) throw new Error("Database test connection unavailable");
  const db = postgres(url, { max: 1, prepare: false });
  try {
    await db.begin(async (sql: any) => {
      await fn(sql);
      throw rollback;
    });
  } catch (e) {
    if (e !== rollback) throw e;
  } finally {
    await db.end();
  }
}

run("generate_public_id", () => {
  it("creates AX-NNNNNN ids between 100000 and 999999, never twice", () =>
    tx(async (sql) => {
      const rows =
        await sql`select public.generate_public_id('service') s, public.generate_public_id('payment') p, public.generate_public_id('ticket') t from generate_series(1,200)`;
      const all = rows.flatMap((r: any) => [r.s, r.p, r.t]);
      for (const id of all) expect(id).toMatch(/^AX-[1-9][0-9]{5}$/);
      expect(new Set(all).size).toBe(all.length);
    }));
  it("keeps one id from being used by two record types", () =>
    tx(async (sql) => {
      const [{ id }] = await sql`select public.generate_public_id('service') id`;
      await expect(
        sql`insert into public.apexnet_public_ids(public_id, kind) values (${id}, 'payment')`,
      ).rejects.toThrow(/duplicate|unique/i);
    }));
  it("rejects a duplicate public id", () =>
    tx(async (sql) => {
      const [p] = await sql`select public_id, user_id from public.apexnet_payments limit 1`;
      if (!p) return;
      await expect(
        sql`insert into public.apexnet_payments(user_id, amount_toman, public_id) values (${p.user_id}, 1, ${p.public_id})`,
      ).rejects.toThrow(/duplicate|unique/i);
    }));
  it("gives every existing order, payment and support request a new-format id", () =>
    tx(async (sql) => {
      const [r] =
        await sql`select (select count(*) from public.apexnet_services where public_id !~ '^AX-[1-9][0-9]{5}$')::int s, (select count(*) from public.apexnet_payments where public_id !~ '^AX-[1-9][0-9]{5}$')::int p, (select count(*) from public.apexnet_support_tickets where public_id !~ '^AX-[1-9][0-9]{5}$')::int t`;
      expect(r).toEqual({ s: 0, p: 0, t: 0 });
    }));
});
