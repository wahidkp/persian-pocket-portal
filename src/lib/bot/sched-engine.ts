/**
 * The scheduler: one tick (called once per minute by the managed schedule) runs every due task group.
 * Flags are claimed before a message is sent, so a service/server/payment is never alerted twice.
 */
import { Api, type InlineKeyboard } from "grammy";
import { adminDb, mapServer, unwrap } from "./db.server";
import { ThreeXUIClient } from "./three-x-ui";
import { activeAdminIds } from "./admin-permissions";
import { markExpiredServices } from "./repository";
import { HTML, expiredView, mapPayment } from "./card-payments";
import { logger } from "./logger";
import { botDeadline } from "./bot-deadline";
import { useTwoColumnKeyboards } from "./keyboard-layout";
import {
  CLEANUP_EVERY_MS,
  EVENT_RETENTION_MS,
  PANEL_TIMEOUT_MS,
  SEND_GAP_MS,
  SEND_RESERVE_MS,
  STATS_RETENTION_MS,
  TICK_BUDGET_MS,
  TICK_LOCK_NAME,
  TICK_LOCK_SECONDS,
  type GroupKey,
  type MaintenanceKey,
} from "./sched-config";
import {
  DEFAULT_SETTINGS,
  EVENT_TEXT,
  classifySendError,
  dueGroups,
  dueMaintenance,
  expiryDecision,
  healthStep,
  lastRunColumn,
  overdueMessage,
  overduePick,
  serverDownMessage,
  serverUpMessage,
  usageDecision,
  userAlertMessage,
  type Flags,
  type PendingPay,
  type SchedSettings,
  type SendOutcome,
  type SvcState,
  type UserAlertDecision,
} from "./sched-pure";

const db = () => adminDb() as any;
const GB = 1024 ** 3;

/* ---------------- settings ---------------- */

export async function loadSettings(): Promise<SchedSettings> {
  const row = unwrap(
    await db().from("scheduler_settings").select("*").eq("id", 1).maybeSingle(),
  ) as SchedSettings | null;
  if (row) return { ...DEFAULT_SETTINGS, ...row, maintenance_runs: row.maintenance_runs ?? {} };
  unwrap(
    await db()
      .from("scheduler_settings")
      .upsert({ id: 1 }, { onConflict: "id", ignoreDuplicates: true })
      .select("id"),
  );
  return { ...DEFAULT_SETTINGS };
}
export async function patchSettings(patch: Partial<SchedSettings>): Promise<void> {
  unwrap(
    await db()
      .from("scheduler_settings")
      .update({ ...patch, updated_at: new Date().toISOString() })
      .eq("id", 1)
      .select("id"),
  );
}

/* ---------------- sending ---------------- */

type Clock = { now: () => number; wait: (ms: number) => Promise<void> };
const realClock: Clock = {
  now: () => Date.now(),
  wait: (ms) => new Promise((r) => setTimeout(r, ms)),
};
export type Sender = {
  send(chatId: string, text: string, keyboard?: InlineKeyboard): Promise<SendOutcome>;
  full(): boolean;
  readonly sent: number;
};

/** ~25 msg/s, honours 429 retry_after, never starts a send it cannot finish before the deadline. */
export function createSender(
  api: Pick<Api, "sendMessage">,
  deadline: number,
  clock: Clock = realClock,
): Sender {
  let next = 0,
    sent = 0;
  const full = () => Math.max(clock.now(), next) + SEND_RESERVE_MS > deadline;
  return {
    full,
    get sent() {
      return sent;
    },
    async send(chatId, text, keyboard) {
      const at = Math.max(clock.now(), next);
      if (at + SEND_RESERVE_MS > deadline) return "deferred";
      next = at + SEND_GAP_MS;
      const wait = at - clock.now();
      if (wait > 0) await clock.wait(wait);
      try {
        await api.sendMessage(
          chatId,
          text,
          { ...HTML, ...(keyboard ? { reply_markup: keyboard } : {}) },
          botDeadline(deadline, 4000),
        );
        sent++;
        return "sent";
      } catch (e) {
        const c = classifySendError(e);
        if (c.retryMs) next = Math.max(next, clock.now() + c.retryMs);
        return c.outcome;
      }
    },
  };
}

/** Flag first, then send; a temporary failure (or no time left) releases the flag for the next run. */
export async function deliverOnce(
  claim: () => Promise<boolean>,
  send: () => Promise<SendOutcome>,
  release: () => Promise<void>,
): Promise<SendOutcome | "skipped"> {
  if (!(await claim())) return "skipped";
  const outcome = await send();
  if (outcome === "temp" || outcome === "deferred") await release();
  return outcome;
}

/* ---------------- tick ---------------- */

type Event = { kind: string; text: string };
type TickCtx = {
  s: SchedSettings;
  now: Date;
  deadline: number;
  sender: Sender;
  events: Event[];
  api: Api;
  admins: () => Promise<string[]>;
};
export type TickResult = {
  skipped?: "locked" | "disabled";
  groups: GroupKey[];
  maintenance: MaintenanceKey[];
  sent: number;
  failed: string[];
};

export type TickDeps = {
  acquire: (owner: string) => Promise<boolean>;
  release: (owner: string) => Promise<void>;
  groups: Record<GroupKey, (c: TickCtx) => Promise<void>>;
  maintenance: Record<MaintenanceKey, (c: TickCtx) => Promise<void>>;
  load: () => Promise<SchedSettings>;
  save: (patch: Partial<SchedSettings>) => Promise<void>;
  record: (ok: boolean, sent: number, events: Event[], cleanup: boolean) => Promise<void>;
  api: () => Api;
  now: () => number;
};

const realDeps = (token: string): TickDeps => ({
  acquire: async (owner) =>
    unwrap(
      await db().rpc("apexnet_acquire_job_lock", {
        p_name: TICK_LOCK_NAME,
        p_owner: owner,
        p_seconds: TICK_LOCK_SECONDS,
      }),
    ) === true,
  release: async (owner) => {
    await db().rpc("apexnet_release_job_lock", { p_name: TICK_LOCK_NAME, p_owner: owner });
  },
  groups: { fast: fastGroup, expiry: expiryGroup, payments: paymentsGroup },
  maintenance: {
    pex: expirePayments,
    sex: async () => {
      await markExpiredServices();
    },
    cln: async () => {
      unwrap(await db().rpc("apexnet_alert_cleanup"));
    },
  },
  load: loadSettings,
  save: patchSettings,
  record: recordRun,
  api: () => useTwoColumnKeyboards(new Api(token)),
  now: () => Date.now(),
});

/**
 * One scheduler run. Scheduled calls (force=false) skip when the scheduler is stopped or a previous run
 * still holds the lock; the manual «اجرای دستی» run (force=true) ignores intervals and the on/off switch.
 */
export async function runTick(
  token: string,
  opts: { force?: boolean; deps?: Partial<TickDeps> } = {},
): Promise<TickResult> {
  const d = { ...realDeps(token), ...opts.deps };
  const start = d.now(),
    deadline = start + TICK_BUDGET_MS,
    owner = crypto.randomUUID();
  const empty: TickResult = { groups: [], maintenance: [], sent: 0, failed: [] };
  if (!(await d.acquire(owner))) return { ...empty, skipped: "locked" };
  try {
    const s = await d.load();
    const startIso = new Date(start).toISOString();
    if (!opts.force) await d.save({ last_tick_at: startIso });
    if (!s.enabled && !opts.force) return { ...empty, skipped: "disabled" };
    const groups = dueGroups(s, start, opts.force),
      maintenance = dueMaintenance(s.maintenance_runs, start, opts.force);
    const api = d.api();
    let adminList: Promise<string[]> | null = null;
    const ctx: TickCtx = {
      s,
      now: new Date(start),
      deadline,
      api,
      events: [],
      sender: createSender(api, deadline),
      admins: () =>
        (adminList ??= activeAdminIds()
          .then((set) => [...set])
          .catch(() => [])),
    };
    const failed: string[] = [];
    const run = async (key: string, fn: () => Promise<void>) => {
      try {
        await fn();
        return true;
      } catch (error) {
        failed.push(key);
        logger.error(
          { err: error, operation: "scheduler_group", detail: key },
          "Scheduler group failed",
        );
        ctx.events.push({ kind: "error", text: EVENT_TEXT.error(key) });
        return false;
      }
    };
    // Each group and maintenance task is isolated: one failing never stops the others.
    const results = await Promise.all([
      ...groups.map(async (g) => [g, await run(g, () => d.groups[g](ctx))] as const),
      ...maintenance.map(async (m) => [m, await run(m, () => d.maintenance[m](ctx))] as const),
    ]);
    const patch: Partial<SchedSettings> = {};
    const runs = { ...s.maintenance_runs };
    for (const [key, ok] of results) {
      if (!ok) continue;
      if ((groups as string[]).includes(key))
        (patch as any)[lastRunColumn(key as GroupKey)] = startIso;
      else runs[key as MaintenanceKey] = startIso;
    }
    if (maintenance.length) patch.maintenance_runs = runs;
    const cleanup =
      !s.last_cleanup_at || start - new Date(s.last_cleanup_at).getTime() >= CLEANUP_EVERY_MS;
    if (cleanup) patch.last_cleanup_at = startIso;
    if (Object.keys(patch).length) await d.save(patch);
    await d
      .record(failed.length === 0, ctx.sender.sent, ctx.events, cleanup)
      .catch((error) =>
        logger.error({ err: error, operation: "scheduler_record" }, "Scheduler stats failed"),
      );
    return { groups, maintenance, sent: ctx.sender.sent, failed };
  } finally {
    await d.release(owner).catch(() => undefined);
  }
}

async function recordRun(
  ok: boolean,
  sent: number,
  events: Event[],
  cleanup: boolean,
): Promise<void> {
  unwrap(
    await db().rpc("scheduler_stats_add", { p_ok: ok ? 1 : 0, p_failed: ok ? 0 : 1, p_sent: sent }),
  );
  if (events.length)
    unwrap(await db().from("scheduler_events").insert(events.slice(0, 200)).select("id"));
  if (cleanup) {
    const now = Date.now();
    await db()
      .from("scheduler_events")
      .delete()
      .lt("created_at", new Date(now - EVENT_RETENTION_MS).toISOString());
    await db()
      .from("scheduler_stats")
      .delete()
      .lt("hour_bucket", new Date(now - STATS_RETENTION_MS).toISOString());
  }
}

/* ---------------- user alerts ---------------- */

type SvcRow = {
  id: string;
  server_id: string;
  public_id: string;
  client_email: string;
  volume_gb: number | null;
  volume_gb_exact: number | string | null;
  expires_at: string | null;
  is_trial: boolean;
  alerts_muted: boolean;
  used_bytes: number | string | null;
  user: { telegram_id: string; language: string; expiry_notifications: boolean } | null;
} & Flags;
const SVC_COLUMNS =
  "id,server_id,public_id,client_email,volume_gb,volume_gb_exact,expires_at,is_trial,alerts_muted,used_bytes,warned_85,warned_100,warned_exp5,warned_expired,user:apexnet_users(telegram_id,language,expiry_notifications)";
const totalBytes = (r: SvcRow) => {
  const g = Number(r.volume_gb_exact ?? r.volume_gb);
  return Number.isFinite(g) && g > 0 ? g * GB : null;
};
const svcState = (r: SvcRow): SvcState => ({
  warned_85: r.warned_85,
  warned_100: r.warned_100,
  warned_exp5: r.warned_exp5,
  warned_expired: r.warned_expired,
  totalBytes: totalBytes(r),
  expiresAt: r.expires_at ? new Date(r.expires_at) : null,
  isTrial: r.is_trial,
});
const reachable = (r: SvcRow) =>
  !r.alerts_muted && !!r.user?.telegram_id && r.user.expiry_notifications !== false;

async function userAlert(
  ctx: TickCtx,
  r: SvcRow,
  dec: UserAlertDecision,
  usedBytes: number | null,
): Promise<void> {
  if (ctx.sender.full()) return;
  const prev = Object.fromEntries(Object.keys(dec.set).map((k) => [k, r[k as keyof Flags]]));
  const msg = userAlertMessage({
    kind: dec.kind,
    language: r.user?.language === "en" ? "en" : "fa",
    serviceId: r.id,
    code: r.public_id,
    expiresAt: r.expires_at ? new Date(r.expires_at) : null,
    totalBytes: totalBytes(r),
    usedBytes,
    now: ctx.now.getTime(),
  });
  const outcome = await deliverOnce(
    async () =>
      (
        (unwrap(
          await db()
            .from("apexnet_services")
            .update(dec.set)
            .eq("id", r.id)
            .eq(dec.claim, false)
            .eq("alerts_muted", false)
            .select("id"),
        ) as unknown[]) ?? []
      ).length > 0,
    () => ctx.sender.send(r.user!.telegram_id, msg.text, msg.keyboard),
    async () => {
      await db().from("apexnet_services").update(prev).eq("id", r.id);
    },
  );
  if (outcome === "sent")
    ctx.events.push({ kind: dec.kind, text: EVENT_TEXT[dec.kind](r.public_id) });
}

/* ---------------- group: usage + server health ---------------- */

const panels = new Map<string, { key: string; client: ThreeXUIClient }>();
function bounded<T>(p: Promise<T>, ms: number): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const t = setTimeout(() => reject(new Error("timeout")), Math.max(1, ms));
    p.then(
      (v) => {
        clearTimeout(t);
        resolve(v);
      },
      (e) => {
        clearTimeout(t);
        reject(e);
      },
    );
  });
}
/** One inbound-list request per server; the logged-in client is reused across ticks while the isolate lives. */
async function readTraffic(row: any, deadline: number): Promise<Map<string, number>> {
  const key = [row.panel_url, row.username, row.encrypted_password, row.inbound_id].join("|");
  const cached = panels.get(row.id);
  const budget = () => Math.min(PANEL_TIMEOUT_MS, deadline - Date.now() - SEND_RESERVE_MS);
  if (cached && cached.key === key) {
    try {
      return await bounded(cached.client.getAllClientTraffics(), budget());
    } catch {
      panels.delete(row.id);
    }
  }
  if (budget() <= 0) throw new Error("no time");
  const client = new ThreeXUIClient(mapServer(row));
  const traffic = await bounded(client.getAllClientTraffics(), budget());
  panels.set(row.id, { key, client });
  return traffic;
}

async function fastGroup(ctx: TickCtx): Promise<void> {
  const servers = (unwrap(await db().from("apexnet_servers").select("*")) as any[]) ?? [];
  const services =
    (unwrap(
      await db().from("apexnet_services").select(SVC_COLUMNS).eq("status", "active"),
    ) as SvcRow[]) ?? [];
  const byServer = new Map<string, SvcRow[]>();
  for (const s of services) byServer.set(s.server_id, [...(byServer.get(s.server_id) ?? []), s]);
  await Promise.all(
    servers
      .filter((sv) => sv.enabled || byServer.has(sv.id))
      .map((sv) => serverRound(ctx, sv, byServer.get(sv.id) ?? [])),
  );
}

async function serverRound(ctx: TickCtx, sv: any, svcs: SvcRow[]): Promise<void> {
  let traffic: Map<string, number> | null = null;
  try {
    traffic = await readTraffic(sv, ctx.deadline);
  } catch {
    traffic = null;
  }
  await applyHealth(ctx, sv, traffic !== null, svcs.length);
  if (!traffic) return;
  const rows = svcs.flatMap((x) => {
    const b = traffic!.get(x.client_email);
    return b === undefined ? [] : [{ id: x.id, b }];
  });
  if (rows.length) unwrap(await db().rpc("scheduler_sync_usage", { p_rows: rows }));
  if (!ctx.s.alert_usage85 && !ctx.s.alert_usage100) return;
  for (const r of svcs) {
    const used = traffic.get(r.client_email);
    if (used === undefined || !reachable(r)) continue;
    const dec = usageDecision(svcState(r), used, ctx.s);
    if (dec) await userAlert(ctx, r, dec, used);
  }
}

async function applyHealth(ctx: TickCtx, sv: any, ok: boolean, active: number): Promise<void> {
  const prev = {
    fail_count: Number(sv.fail_count ?? 0),
    down_notified: !!sv.down_notified,
    down_since: sv.down_since ?? null,
  };
  const step = healthStep(prev, ok, ctx.s.health_fail_count, ctx.now, ctx.s.alert_health);
  const nowIso = ctx.now.toISOString();
  const won =
    (
      (unwrap(
        await db()
          .from("apexnet_servers")
          .update({
            ...step.patch,
            health_status: ok ? "healthy" : "unavailable",
            last_health_check: nowIso,
          })
          .eq("id", sv.id)
          .eq("down_notified", prev.down_notified)
          .select("id"),
      ) as unknown[]) ?? []
    ).length > 0;
  if (!won || !step.send) return;
  const label = { id: sv.id, name: sv.name, flag: sv.flag };
  const msg =
    step.send === "down"
      ? serverDownMessage(label, new Date(step.patch.down_since ?? nowIso), active)
      : serverUpMessage(
          label,
          ctx.now,
          prev.down_since ? ctx.now.getTime() - new Date(prev.down_since).getTime() : 60_000,
        );
  const delivered = await broadcast(ctx, msg.text, msg.keyboard);
  if (delivered === "retry")
    await db()
      .from("apexnet_servers")
      .update({
        down_notified: prev.down_notified,
        ...(step.send === "up" ? { down_since: prev.down_since } : {}),
      })
      .eq("id", sv.id);
  else if (delivered === "sent")
    ctx.events.push({
      kind: step.send,
      text: EVENT_TEXT[step.send](`${sv.flag ?? ""} ${sv.name}`.trim()),
    });
}

/** Send to every active admin; 'retry' = nobody received it because of temporary errors (release the flag). */
async function broadcast(
  ctx: TickCtx,
  text: string,
  keyboard: InlineKeyboard,
): Promise<"sent" | "retry" | "none"> {
  let sent = 0,
    temp = 0;
  for (const id of await ctx.admins()) {
    const o = await ctx.sender.send(id, text, keyboard);
    if (o === "sent") sent++;
    else if (o === "temp" || o === "deferred") temp++;
  }
  return sent ? "sent" : temp ? "retry" : "none";
}

/* ---------------- group: expiry ---------------- */

async function expiryGroup(ctx: TickCtx): Promise<void> {
  const s = ctx.s;
  if (!s.alert_exp5 && !s.alert_expired) return;
  const now = ctx.now.getTime();
  const rows =
    (unwrap(
      await db()
        .from("apexnet_services")
        .select(SVC_COLUMNS)
        .in("status", ["active", "expired"])
        .eq("alerts_muted", false)
        .lte("expires_at", new Date(now + s.expiry_days * 86_400_000).toISOString())
        .gte("expires_at", new Date(now - 7 * 86_400_000).toISOString())
        .or("warned_exp5.eq.false,warned_expired.eq.false")
        .order("expires_at")
        .limit(500),
    ) as SvcRow[]) ?? [];
  for (const r of rows) {
    if (ctx.sender.full()) break;
    if (!reachable(r)) continue;
    const dec = expiryDecision(svcState(r), s, now);
    if (dec) await userAlert(ctx, r, dec, r.used_bytes === null ? null : Number(r.used_bytes));
  }
}

/* ---------------- group: payments ---------------- */

async function paymentsGroup(ctx: TickCtx): Promise<void> {
  const s = ctx.s;
  if (!s.alert_payments) return;
  const now = ctx.now.getTime();
  const rows =
    (unwrap(
      await db()
        .from("apexnet_payments")
        .select("id,updated_at,overdue_notified_at")
        .eq("method", "card")
        .eq("status", "pending")
        .lt("updated_at", new Date(now - s.payment_overdue_min * 60_000).toISOString())
        .limit(1000),
    ) as PendingPay[]) ?? [];
  const pick = overduePick(rows, s, now);
  if (!pick) return;
  const prev = new Map(rows.map((r) => [r.id, r.overdue_notified_at]));
  const claimed = (
    (unwrap(
      await db()
        .from("apexnet_payments")
        .update({ overdue_notified_at: ctx.now.toISOString() })
        .in("id", pick.ids)
        .eq("status", "pending")
        .select("id"),
    ) as { id: string }[]) ?? []
  ).map((r) => r.id);
  if (!claimed.length) return;
  const msg = overdueMessage(claimed.length, now - pick.oldest);
  const delivered = await broadcast(ctx, msg.text, msg.keyboard);
  if (delivered === "retry") {
    for (const id of claimed)
      await db()
        .from("apexnet_payments")
        .update({ overdue_notified_at: prev.get(id) ?? null })
        .eq("id", id);
  } else if (delivered === "sent")
    ctx.events.push({ kind: "overdue", text: EVENT_TEXT.overdue(claimed.length) });
}

/* ---------------- maintenance (unchanged behaviour of the old jobs) ---------------- */

async function expirePayments(ctx: TickCtx): Promise<void> {
  const rows =
    (unwrap(
      await db()
        .from("apexnet_payments")
        .update({ status: "expired", updated_at: new Date().toISOString() })
        .eq("method", "card")
        .eq("status", "pending_receipt")
        .lt("expires_at", new Date().toISOString())
        .select("*, user:apexnet_users(telegram_id)"),
    ) as any[]) ?? [];
  for (const r of rows) {
    if (Date.now() >= ctx.deadline) break;
    const [text, k] = expiredView(mapPayment(r));
    if (r.user?.telegram_id)
      await ctx.api
        .sendMessage(
          String(r.user.telegram_id),
          text,
          { ...HTML, reply_markup: k },
          botDeadline(ctx.deadline),
        )
        .catch(() => undefined);
  }
}
