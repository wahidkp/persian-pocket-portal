import {
  adminDb,
  mapDiscountCode,
  mapDraft,
  mapServer,
  mapService,
  mapTicket,
  mapTransaction,
  mapUser,
  unwrap,
  type DiscountCode,
  type Draft,
  type Server,
  type Service,
  type Ticket,
  type Transaction,
  type User,
} from "./db.server";
import type { Language } from "./messages";
import { logger } from "./logger";

export type { DiscountCode, Draft, Server, Service, Ticket, Transaction, User };

function randomHex(bytes: number): string {
  const values = crypto.getRandomValues(new Uint8Array(bytes));
  return Array.from(values, (b) => b.toString(16).padStart(2, "0")).join("");
}

export async function getOrCreateUser(input: {
  telegramId: string;
  username?: string | undefined;
  firstName: string;
  lastName?: string | undefined;
  startParameter?: string | undefined;
}): Promise<{ user: User; isNew: boolean; referralReward?: ReferralJoinReward }> {
  const db = adminDb();
  const existing: any = unwrap(
    await db.from("apexnet_users").select("*").eq("telegram_id", input.telegramId).maybeSingle(),
  );

  if (existing) {
    const updated = unwrap(
      await db
        .from("apexnet_users")
        .update({
          username: input.username ?? null,
          first_name: input.firstName,
          last_name: input.lastName ?? null,
          updated_at: new Date().toISOString(),
        })
        .eq("id", existing.id)
        .select("*")
        .single(),
    );
    return { user: mapUser(updated ?? existing), isNew: false };
  }

  const referrerCode = input.startParameter?.startsWith("ref_")
    ? input.startParameter.slice(4).toUpperCase()
    : undefined;
  const referrer: any = referrerCode
    ? unwrap(
        await db.from("apexnet_users").select("id").eq("referral_code", referrerCode).maybeSingle(),
      )
    : null;

  const insert = await db
    .from("apexnet_users")
    .insert({
      telegram_id: input.telegramId,
      username: input.username ?? null,
      first_name: input.firstName,
      last_name: input.lastName ?? null,
      referral_code: randomHex(5).toUpperCase(),
      referred_by_id: referrer && String(referrer.id) !== input.telegramId ? referrer.id : null,
    })
    .select("*")
    .maybeSingle();

  if (!insert.error && insert.data) {
    const created = mapUser(insert.data);
    if (created.referredById) {
      const referralRow: any = unwrap(
        await db
          .from("apexnet_referrals")
          .insert({
            referrer_user_id: created.referredById,
            referred_user_id: created.id,
          })
          .select("id")
          .maybeSingle(),
      );
      const referralReward = referralRow?.id
        ? await rewardReferralOnJoin(String(referralRow.id))
        : null;
      if (referralReward) return { user: created, isNew: true, referralReward };
    }
    return { user: created, isNew: true };
  }

  const raced = unwrap(
    await db.from("apexnet_users").select("*").eq("telegram_id", input.telegramId).maybeSingle(),
  );
  if (!raced) throw new Error("Unable to create or load Telegram user.");
  return { user: mapUser(raced), isNew: false };
}

export async function getUser(telegramId: string): Promise<User | undefined> {
  const row = unwrap(
    await adminDb().from("apexnet_users").select("*").eq("telegram_id", telegramId).maybeSingle(),
  );
  return row ? mapUser(row) : undefined;
}

export async function getUserById(userId: number): Promise<User | undefined> {
  const row = unwrap(
    await adminDb().from("apexnet_users").select("*").eq("id", userId).maybeSingle(),
  );
  return row ? mapUser(row) : undefined;
}

export async function setLanguage(userId: number, language: Language) {
  const row = unwrap(
    await adminDb()
      .from("apexnet_users")
      .update({ language, updated_at: new Date().toISOString() })
      .eq("id", userId)
      .select("*")
      .maybeSingle(),
  );
  if (!row) throw new Error("User was not found.");
  return mapUser(row);
}

export async function listSellableServers(): Promise<Server[]> {
  const rows = unwrap(
    await adminDb()
      .from("apexnet_servers")
      .select("*")
      .eq("enabled", true)
      .eq("health_status", "healthy")
      .gte("price_per_gb_day_toman", 1)
      .order("location")
      .order("name"),
  );
  return (rows ?? []).map(mapServer);
}

export async function getServer(serverId: string): Promise<Server | undefined> {
  const row = unwrap(
    await adminDb().from("apexnet_servers").select("*").eq("id", serverId).maybeSingle(),
  );
  return row ? mapServer(row) : undefined;
}

export async function setPurchaseDraft(
  userId: number,
  values: Partial<
    Pick<
      Draft,
      | "step"
      | "serverId"
      | "serviceId"
      | "volumeGb"
      | "durationDays"
      | "quotedPriceToman"
      | "discountCodeId"
      | "discountCode"
      | "discountAmountToman"
    >
  > & { step: string },
): Promise<Draft | undefined> {
  const existing = await getPurchaseDraft(userId);
  const now = new Date();
  const payload = {
    user_id: userId,
    step: values.step,
    server_id: values.serverId !== undefined ? values.serverId : (existing?.serverId ?? null),
    service_id: values.serviceId !== undefined ? values.serviceId : (existing?.serviceId ?? null),
    volume_gb: values.volumeGb !== undefined ? values.volumeGb : (existing?.volumeGb ?? null),
    duration_days:
      values.durationDays !== undefined ? values.durationDays : (existing?.durationDays ?? null),
    quoted_price_toman:
      values.quotedPriceToman !== undefined
        ? values.quotedPriceToman
        : (existing?.quotedPriceToman ?? null),
    discount_code_id:
      values.discountCodeId !== undefined
        ? values.discountCodeId
        : (existing?.discountCodeId ?? null),
    discount_code:
      values.discountCode !== undefined ? values.discountCode : (existing?.discountCode ?? null),
    discount_amount_toman:
      values.discountAmountToman !== undefined
        ? values.discountAmountToman
        : (existing?.discountAmountToman ?? null),
    idempotency_key: existing?.idempotencyKey ?? randomHex(24),
    expires_at: new Date(now.getTime() + 60 * 60 * 1000).toISOString(),
    updated_at: now.toISOString(),
  };
  unwrap(
    await adminDb()
      .from("apexnet_purchase_drafts")
      .upsert(payload, { onConflict: "user_id" })
      .select("user_id"),
  );
  return getPurchaseDraft(userId);
}

export async function getPurchaseDraft(userId: number): Promise<Draft | undefined> {
  const row = unwrap(
    await adminDb().from("apexnet_purchase_drafts").select("*").eq("user_id", userId).maybeSingle(),
  );
  return row ? mapDraft(row) : undefined;
}

export async function deletePurchaseDraft(userId: number): Promise<void> {
  unwrap(
    await adminDb()
      .from("apexnet_purchase_drafts")
      .delete()
      .eq("user_id", userId)
      .select("user_id"),
  );
}

export async function listUserServices(
  userId: number,
): Promise<{ service: Service; server: Server }[]> {
  const rows = unwrap(
    await adminDb()
      .from("apexnet_services")
      .select("*, server:apexnet_servers(*)")
      .eq("user_id", userId)
      .order("created_at", { ascending: false }),
  );
  return (rows ?? [])
    .filter((row: any) => row.server)
    .map((row: any) => ({ service: mapService(row), server: mapServer(row.server) }));
}

export async function getOwnedService(userId: number, serviceId: string) {
  const row = unwrap(
    await adminDb()
      .from("apexnet_services")
      .select("*, server:apexnet_servers(*)")
      .eq("id", serviceId)
      .eq("user_id", userId)
      .maybeSingle(),
  );
  if (!row || !(row as any).server) return undefined;
  return { service: mapService(row), server: mapServer((row as any).server) };
}

export async function getUserTransactions(userId: number): Promise<Transaction[]> {
  const rows = unwrap(
    await adminDb()
      .from("apexnet_wallet_transactions")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(10),
  );
  return (rows ?? []).map(mapTransaction);
}

export async function getWalletSummary(userId: number) {
  const rows = unwrap(
    await adminDb()
      .from("apexnet_wallet_transactions")
      .select("type, amount_toman")
      .eq("user_id", userId),
  );
  let deposits = 0;
  let purchases = 0;
  let referralRewards = 0;
  let purchaseCount = 0;
  for (const row of rows ?? []) {
    const amount = Number((row as any).amount_toman);
    const type = (row as any).type;
    if (type === "deposit") deposits += amount;
    if (type === "service_purchase" || type === "service_renewal") purchases += -amount;
    if (type === "referral_reward") referralRewards += amount;
    if (type === "service_purchase") purchaseCount += 1;
  }
  return {
    deposits,
    purchases,
    referralRewards,
    purchaseCount,
    transactionCount: (rows ?? []).length,
  };
}

const OPEN_TICKET_STATUSES = ["open", "in_progress", "waiting_user"];

export async function countUserOpenTickets(userId: number): Promise<number> {
  const result = await adminDb()
    .from("apexnet_support_tickets")
    .select("id", { count: "exact", head: true })
    .eq("user_id", userId)
    .in("status", OPEN_TICKET_STATUSES);
  if (result.error) throw new Error(result.error.message);
  return result.count ?? 0;
}

export async function countReferrals(userId: number): Promise<number> {
  const result = await adminDb()
    .from("apexnet_referrals")
    .select("id", { count: "exact", head: true })
    .eq("referrer_user_id", userId);
  if (result.error) throw new Error(result.error.message);
  return result.count ?? 0;
}

export async function listUserTickets(userId: number): Promise<Ticket[]> {
  const rows = unwrap(
    await adminDb()
      .from("apexnet_support_tickets")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(10),
  );
  return (rows ?? []).map(mapTicket);
}

export async function createSupportTicket(
  userId: number,
  subject: string,
  description: string,
): Promise<Ticket> {
  const row = unwrap(
    await adminDb()
      .from("apexnet_support_tickets")
      .insert({ user_id: userId, subject, description })
      .select("*")
      .maybeSingle(),
  );
  if (!row) throw new Error("Support request was not saved.");
  return mapTicket(row);
}

export async function setChatState(userId: number, chatState: string | null): Promise<void> {
  unwrap(
    await adminDb()
      .from("apexnet_users")
      .update({
        chat_state: chatState,
        chat_state_expires_at: chatState
          ? new Date(Date.now() + 30 * 60 * 1000).toISOString()
          : null,
        updated_at: new Date().toISOString(),
      })
      .eq("id", userId)
      .select("id"),
  );
}

const NOTIFICATION_COLUMNS = {
  serviceNotifications: "service_notifications",
  paymentNotifications: "payment_notifications",
  expiryNotifications: "expiry_notifications",
} as const;

export async function toggleNotification(
  userId: number,
  field: "serviceNotifications" | "paymentNotifications" | "expiryNotifications",
): Promise<User> {
  const column = NOTIFICATION_COLUMNS[field];
  const current = unwrap(
    await adminDb().from("apexnet_users").select(column).eq("id", userId).maybeSingle(),
  );
  if (!current) throw new Error("User was not found.");
  const row = unwrap(
    await adminDb()
      .from("apexnet_users")
      .update({ [column]: !(current as any)[column], updated_at: new Date().toISOString() })
      .eq("id", userId)
      .select("*")
      .single(),
  );
  return mapUser(row);
}

async function countRows(table: string, apply?: (query: any) => any): Promise<number> {
  let query = adminDb().from(table).select("*", { count: "exact", head: true });
  if (apply) query = apply(query);
  const result = await query;
  if (result.error) throw new Error(result.error.message);
  return result.count ?? 0;
}

export async function getAdminDashboard() {
  const [users, services, openTickets, servers] = await Promise.all([
    countRows("apexnet_users"),
    countRows("apexnet_services"),
    countRows("apexnet_support_tickets", (q) => q.in("status", OPEN_TICKET_STATUSES)),
    countRows("apexnet_servers", (q) => q.eq("enabled", true)),
  ]);
  return { users, services, openTickets, servers };
}

export async function latestOpenTickets() {
  const rows = unwrap(
    await adminDb()
      .from("apexnet_support_tickets")
      .select("id, public_id, subject, created_at, status, user_id")
      .in("status", OPEN_TICKET_STATUSES)
      .order("created_at", { ascending: false })
      .limit(10),
  );
  return (rows ?? []).map((row: any) => ({
    id: row.id,
    publicId: row.public_id,
    subject: row.subject,
    createdAt: new Date(row.created_at),
    status: row.status,
    userId: row.user_id,
  }));
}

export async function resolveSupportTicket(
  ticketId: string,
  status: "resolved" | "closed",
): Promise<Ticket | undefined> {
  const row = unwrap(
    await adminDb()
      .from("apexnet_support_tickets")
      .update({ status, updated_at: new Date().toISOString() })
      .eq("id", ticketId)
      .select("*")
      .maybeSingle(),
  );
  return row ? mapTicket(row) : undefined;
}

export async function listAdminServers(): Promise<Server[]> {
  const rows = unwrap(await adminDb().from("apexnet_servers").select("*").order("name"));
  return (rows ?? []).map(mapServer);
}

export async function updateServerAvailability(
  serverId: string,
  enabled: boolean,
): Promise<Server | undefined> {
  const row = unwrap(
    await adminDb()
      .from("apexnet_servers")
      .update({ enabled, updated_at: new Date().toISOString() })
      .eq("id", serverId)
      .select("*")
      .maybeSingle(),
  );
  return row ? mapServer(row) : undefined;
}

export async function deleteServer(serverId: string): Promise<boolean> {
  const used = await countRows("apexnet_services", (q) => q.eq("server_id", serverId));
  if (used > 0) return false;
  unwrap(await adminDb().from("apexnet_servers").delete().eq("id", serverId).select("id"));
  return true;
}

export async function setServerHealth(
  serverId: string,
  healthStatus: "healthy" | "unavailable",
): Promise<void> {
  const now = new Date().toISOString();
  unwrap(
    await adminDb()
      .from("apexnet_servers")
      .update({ health_status: healthStatus, last_health_check: now, updated_at: now })
      .eq("id", serverId)
      .select("id"),
  );
}

export async function setServiceUsage(serviceId: string, usedBytes: number): Promise<void> {
  unwrap(
    await adminDb()
      .from("apexnet_services")
      .update({ used_bytes: usedBytes, updated_at: new Date().toISOString() })
      .eq("id", serviceId)
      .select("id"),
  );
}

export async function markExpiredServices(): Promise<void> {
  const { error } = await adminDb().rpc("apexnet_mark_expired_services");
  if (error) throw new Error(error.message);
}

/* ============ discount codes ============ */

export type DiscountFailure =
  | "not_found"
  | "disabled"
  | "expired"
  | "not_started"
  | "usage_limit_reached"
  | "user_limit_reached"
  | "min_order_not_met"
  | "wrong_order_type";

export type DiscountValidation =
  | { ok: true; discountCode: DiscountCode; discountAmountToman: number; finalAmountToman: number }
  | {
      ok: false;
      reason: DiscountFailure;
      minOrderToman?: number | undefined;
      appliesTo?: string | undefined;
    };

export async function findDiscountCodeByCode(code: string): Promise<DiscountCode | null> {
  const row = unwrap(
    await adminDb()
      .from("discount_codes")
      .select("*")
      .eq("code", code.trim().toUpperCase())
      .maybeSingle(),
  );
  return row ? mapDiscountCode(row) : null;
}

export async function getDiscountCode(id: string): Promise<DiscountCode | null> {
  const row = unwrap(await adminDb().from("discount_codes").select("*").eq("id", id).maybeSingle());
  return row ? mapDiscountCode(row) : null;
}

/** Uses the same database check that the checkout charge runs atomically. */
export async function validateDiscountCode(
  code: string,
  userId: number,
  orderType: "purchase" | "renewal",
  amountToman: number,
): Promise<DiscountValidation> {
  const { data, error } = await adminDb().rpc("apexnet_check_discount", {
    p_code: code,
    p_user_id: userId,
    p_order_type: orderType,
    p_amount: amountToman,
    p_lock: false,
  });
  if (error) throw new Error(error.message);
  const r = data as any;
  if (!r?.ok) {
    return {
      ok: false,
      reason: r?.reason ?? "not_found",
      minOrderToman: r?.minOrder == null ? undefined : Number(r.minOrder),
      appliesTo: r?.appliesTo ?? undefined,
    };
  }
  const discountCode = await getDiscountCode(r.id);
  if (!discountCode) return { ok: false, reason: "not_found" };
  return {
    ok: true,
    discountCode,
    discountAmountToman: Number(r.discountAmount),
    finalAmountToman: Number(r.finalAmount),
  };
}

export async function listDiscountCodes(
  filter: "active" | "inactive" | "all",
): Promise<DiscountCode[]> {
  const rows = (
    unwrap(
      await adminDb().from("discount_codes").select("*").order("created_at", { ascending: false }),
    ) as any[]
  ).map(mapDiscountCode);
  const now = Date.now();
  const active = (c: DiscountCode) => c.enabled && (!c.expiresAt || c.expiresAt.getTime() > now);
  return filter === "all"
    ? rows
    : rows.filter((c) => (filter === "active" ? active(c) : !active(c)));
}

export type DiscountInput = {
  code: string;
  discountType: "percent" | "fixed";
  discountValue: number;
  minOrderToman: number | null;
  usageLimit: number | null;
  expiresAt: Date | null;
  maxDiscountToman?: number | null;
  usageLimitPerUser?: number;
  appliesTo?: "purchase" | "renewal" | "both";
  startsAt?: Date | null;
};

function discountRow(input: Partial<DiscountInput>) {
  const row: any = {};
  if (input.code !== undefined) row.code = input.code.trim().toUpperCase();
  if (input.discountType !== undefined) row.discount_type = input.discountType;
  if (input.discountValue !== undefined) row.discount_value = input.discountValue;
  if (input.minOrderToman !== undefined) row.min_order_toman = input.minOrderToman;
  if (input.usageLimit !== undefined) row.usage_limit = input.usageLimit;
  if (input.expiresAt !== undefined) row.expires_at = input.expiresAt?.toISOString() ?? null;
  if (input.maxDiscountToman !== undefined) row.max_discount_toman = input.maxDiscountToman;
  if (input.usageLimitPerUser !== undefined) row.usage_limit_per_user = input.usageLimitPerUser;
  if (input.appliesTo !== undefined) row.applies_to = input.appliesTo;
  if (input.startsAt !== undefined) row.starts_at = input.startsAt?.toISOString() ?? null;
  return row;
}

export async function createDiscountCode(input: DiscountInput): Promise<DiscountCode> {
  return mapDiscountCode(
    unwrap(await adminDb().from("discount_codes").insert(discountRow(input)).select("*").single()),
  );
}

export async function updateDiscountCode(
  id: string,
  patch: Partial<DiscountInput>,
): Promise<DiscountCode> {
  return mapDiscountCode(
    unwrap(
      await adminDb()
        .from("discount_codes")
        .update({ ...discountRow(patch), updated_at: new Date().toISOString() })
        .eq("id", id)
        .select("*")
        .single(),
    ),
  );
}

export async function toggleDiscountCodeEnabled(id: string): Promise<DiscountCode> {
  const current = await getDiscountCode(id);
  if (!current) throw new Error("Discount code not found.");
  return mapDiscountCode(
    unwrap(
      await adminDb()
        .from("discount_codes")
        .update({ enabled: !current.enabled, updated_at: new Date().toISOString() })
        .eq("id", id)
        .select("*")
        .single(),
    ),
  );
}

/** Usage history is kept (its link is set to null; the code text stays). */
export async function deleteDiscountCode(id: string): Promise<void> {
  unwrap(await adminDb().from("discount_codes").delete().eq("id", id).select("id"));
}

export async function getDiscountCodeStats() {
  const codes = await listDiscountCodes("all");
  const now = Date.now();
  const activeCount = codes.filter(
    (c) => c.enabled && (!c.expiresAt || c.expiresAt.getTime() > now),
  ).length;
  const usages =
    (unwrap(
      await adminDb().from("discount_code_usages").select("amount_discounted_toman"),
    ) as any[]) ?? [];
  return {
    activeCount,
    inactiveCount: codes.length - activeCount,
    totalUsages: usages.length,
    totalDiscountedToman: usages.reduce((s, r) => s + Number(r.amount_discounted_toman), 0),
  };
}

/** Sum of every discount granted through one code. */
export async function getDiscountCodeTotalDiscounted(id: string): Promise<number> {
  const rows =
    (unwrap(
      await adminDb()
        .from("discount_code_usages")
        .select("amount_discounted_toman")
        .eq("discount_code_id", id),
    ) as any[]) ?? [];
  return rows.reduce((s, r) => s + Number(r.amount_discounted_toman), 0);
}

/** Turns off every enabled code whose expiry has passed; returns how many changed. */
export async function deactivateExpiredDiscountCodes(): Promise<number> {
  const rows =
    (unwrap(
      await adminDb()
        .from("discount_codes")
        .update({ enabled: false, updated_at: new Date().toISOString() })
        .eq("enabled", true)
        .lte("expires_at", new Date().toISOString())
        .select("id"),
    ) as any[]) ?? [];
  return rows.length;
}

/** Usage count, totals and the latest paid usages (refunded orders are removed from usages). */
export async function getDiscountCodeUsageSummary(id: string, recentLimit = 5) {
  const rows =
    (unwrap(
      await adminDb()
        .from("discount_code_usages")
        .select("user_id, amount_discounted_toman, amount_after_toman, created_at")
        .eq("discount_code_id", id)
        .order("created_at", { ascending: false })
        .limit(100000),
    ) as any[]) ?? [];
  const recentRows = rows.slice(0, recentLimit);
  const ids = [...new Set(recentRows.map((r) => Number(r.user_id)))];
  const users = ids.length
    ? ((unwrap(
        await adminDb().from("apexnet_users").select("id, username, first_name").in("id", ids),
      ) as any[]) ?? [])
    : [];
  const byId = new Map(users.map((u) => [Number(u.id), u]));
  return {
    count: rows.length,
    discountedToman: rows.reduce((s, r) => s + Number(r.amount_discounted_toman), 0),
    salesToman: rows.reduce((s, r) => s + Number(r.amount_after_toman), 0),
    recent: recentRows.map((r) => {
      const u = byId.get(Number(r.user_id));
      return {
        userId: Number(r.user_id),
        username: (u?.username as string | null) ?? null,
        firstName: (u?.first_name as string | null) ?? null,
        discountToman: Number(r.amount_discounted_toman),
        createdAt: new Date(r.created_at),
      };
    }),
  };
}

export async function getDiscountCodeUsageReport(id: string, limit = 10) {
  const rows =
    (unwrap(
      await adminDb()
        .from("discount_code_usages")
        .select("user_id, order_type, amount_discounted_toman, created_at")
        .eq("discount_code_id", id)
        .order("created_at", { ascending: false })
        .limit(limit),
    ) as any[]) ?? [];
  return rows.map((r) => ({
    userId: Number(r.user_id),
    orderType: String(r.order_type),
    discountAmountToman: Number(r.amount_discounted_toman),
    createdAt: new Date(r.created_at),
  }));
}

export type TrialSettings = {
  enabled: boolean;
  volumeGb: number;
  durationDays: number;
  serverId: string | null;
  totalClaimed: number;
  totalConverted: number;
};

function mapTrial(row: any): TrialSettings {
  return {
    enabled: row.enabled,
    volumeGb: Number(row.volume_gb),
    durationDays: Number(row.duration_days),
    serverId: row.server_id ?? null,
    totalClaimed: Number(row.total_claimed),
    totalConverted: Number(row.total_converted_to_purchase),
  };
}

export async function getTrialSettings(): Promise<TrialSettings> {
  const row = unwrap(
    await adminDb().from("apexnet_trial_settings").select("*").eq("id", true).maybeSingle(),
  );
  if (row) return mapTrial(row);
  return mapTrial(
    unwrap(
      await adminDb().from("apexnet_trial_settings").insert({ id: true }).select("*").single(),
    ),
  );
}

export async function updateTrialSettings(
  patch: Partial<{
    enabled: boolean;
    volumeGb: number;
    durationDays: number;
    serverId: string | null;
  }>,
): Promise<TrialSettings> {
  const update: Record<string, unknown> = { updated_at: new Date().toISOString() };
  if (patch.enabled !== undefined) update["enabled"] = patch.enabled;
  if (patch.volumeGb !== undefined) update["volume_gb"] = patch.volumeGb;
  if (patch.durationDays !== undefined) update["duration_days"] = patch.durationDays;
  if (patch.serverId !== undefined) update["server_id"] = patch.serverId;
  await getTrialSettings();
  return mapTrial(
    unwrap(
      await adminDb()
        .from("apexnet_trial_settings")
        .update(update)
        .eq("id", true)
        .select("*")
        .single(),
    ),
  );
}

export async function getTrialStats() {
  const s = await getTrialSettings();
  return { ...s, conversionRate: s.totalClaimed === 0 ? 0 : s.totalConverted / s.totalClaimed };
}

export async function userHasUsedTrial(userId: number): Promise<boolean> {
  const row = unwrap(
    await adminDb().from("apexnet_users").select("has_used_trial").eq("id", userId).maybeSingle(),
  ) as any;
  return row ? row.has_used_trial === true : true;
}

export async function userAcceptedTerms(userId: number): Promise<boolean> {
  const row = unwrap(
    await adminDb().from("apexnet_users").select("terms_accepted").eq("id", userId).maybeSingle(),
  ) as any;
  return row ? row.terms_accepted === true : false;
}

export async function acceptTerms(userId: number): Promise<void> {
  unwrap(
    await adminDb()
      .from("apexnet_users")
      .update({ terms_accepted: true, terms_accepted_at: new Date().toISOString() } as any)
      .eq("id", userId)
      .select("id"),
  );
}

/* Referral settings stay shared with the existing admin screens. */
export { getReferralSettings, updateReferralSettings } from "./referrals";

export type ReferralClaimResult =
  | { ok: true; rewardToman: number; newBalance: number }
  | { ok: false; reason: "already_claimed" | "disabled" | "not_found" | "balance_limit" };

export async function claimReferralReward(
  referralRowId: string,
  referrerUserId: number,
): Promise<ReferralClaimResult> {
  const { data, error } = await adminDb().rpc("apexnet_claim_referral_reward", {
    p_referral_id: referralRowId,
    p_referrer_user_id: referrerUserId,
  });
  if (error) throw new Error(error.message);
  const r = data as any;
  if (r?.ok)
    return { ok: true, rewardToman: Number(r.rewardToman), newBalance: Number(r.newBalance) };
  return { ok: false, reason: r?.error ?? "not_found" };
}

export type ReferralJoinReward = {
  referrerUserId: number;
  rewardToman: number;
  newBalance: number;
};

/** Credits the inviter once, atomically, when an invited friend joins; never throws into /start. */
export async function rewardReferralOnJoin(
  referralRowId: string,
): Promise<ReferralJoinReward | null> {
  try {
    const { data, error } = await adminDb().rpc("apexnet_reward_referral_on_join", {
      p_referral_id: referralRowId,
    });
    if (error) throw new Error(error.message);
    const r = data as any;
    if (!r?.paid) return null;
    return {
      referrerUserId: Number(r.referrerUserId),
      rewardToman: Number(r.rewardToman),
      newBalance: Number(r.newBalance),
    };
  } catch (error) {
    logger.error(
      {
        operation: "referral_join_reward",
        detail: error instanceof Error ? error.message : String(error),
      },
      "Referral join reward failed",
    );
    return null;
  }
}

export async function findPendingReferralReward(referredUserId: number) {
  const row = unwrap(
    await adminDb()
      .from("apexnet_referrals")
      .select("id, referrer_user_id, reward_amount_toman")
      .eq("referred_user_id", referredUserId)
      .eq("reward_status", "available")
      .is("rewarded_at", null)
      .maybeSingle(),
  ) as any;
  return row
    ? {
        id: String(row.id),
        referrerUserId: Number(row.referrer_user_id),
        rewardToman: Number(row.reward_amount_toman),
      }
    : null;
}
