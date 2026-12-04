import { InlineKeyboard, type Context } from "grammy";
import { adminDb, unwrap, type User } from "./db.server";
import { setChatState } from "./repository";
import { logger } from "./logger";

/* Card-to-card wallet top-up: shared data access, templates and the user flow. */

const FA_NUM = new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 0 });
const JDATE = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  timeZone: "Asia/Tehran",
});
const JTIME = new Intl.DateTimeFormat("fa-IR", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: "Asia/Tehran",
});
export const cpFa = (v: number) => FA_NUM.format(Math.round(v));
export const cpMoney = (v: number | null | undefined) =>
  v == null || !Number.isFinite(Number(v)) ? "—" : `${cpFa(Number(v))} تومان`;
export const cpWhen = (d: Date | string | null | undefined) => {
  if (!d) return "—";
  const date = new Date(d);
  return Number.isFinite(date.getTime())
    ? `\u200F${JDATE.format(date)} - ${JTIME.format(date)}`
    : "—";
};
export const cpEsc = (s: string | null | undefined) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
export const cpCode = (s: string | null | undefined) => (s ? `<code>${cpEsc(s)}</code>` : "—");
/** RTL mark (U+200F) — see admin.ts's markLine/markTitle for the full rationale. T()/L()
 * build both this file's own customer card-top-up screens AND, via admin.ts's `CT`/`CL`
 * re-export of these same functions, most of the admin card/payment screens — finishing
 * RLM coverage for the admin surface needs marking here; the mark is an invisible
 * directional control character, so the existing customer-facing Persian text is
 * unaffected visually. */
const RLM = "\u200F";
const EMOJI_LEAD = /^((?:\p{Emoji}\uFE0F?)+)(\s+)/u;
const markLine = (s: string): string => (s.startsWith(RLM) ? s : RLM + s);
function markTitle(inner: string): string {
  if (inner.startsWith(RLM)) return inner;
  const lead = inner.match(EMOJI_LEAD);
  return lead ? lead[0] + RLM + inner.slice(lead[0].length) : RLM + inner;
}
/** "emoji label : value" line. */
export const L = (emoji: string, label: string, value: string) =>
  markLine(`${emoji} ${label} : ${value}`);
/** Bold title, blocks separated by one blank line. */
export function T(
  title: string,
  ...blocks: (string | (string | null | undefined)[] | null | undefined)[]
): string {
  const wrapped = title.includes("<b>") ? title : `<b>${title}</b>`;
  const boldMatch = wrapped.match(/^<b>([\s\S]*)<\/b>$/);
  const parts = [boldMatch ? `<b>${markTitle(boldMatch[1]!)}</b>` : markLine(wrapped)];
  for (const b of blocks) {
    if (!b) continue;
    const s = Array.isArray(b)
      ? b
          .filter((line): line is string => Boolean(line))
          .map((line) => markLine(line))
          .join("\n")
      : b
          .split("\n")
          .map((line) => (line ? markLine(line) : line))
          .join("\n");
    if (s) parts.push(s);
  }
  return parts.join("\n\n");
}
export const last4 = (n: string | null | undefined) => (n ? n.slice(-4) : "—");
export const HTML = { parse_mode: "HTML" as const, link_preview_options: { is_disabled: true } };

export function toLatinDigits(s: string): string {
  return s
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660));
}
/** Parses an amount in Persian/English digits with any separators. */
export function parseAmount(text: string): number | null {
  const digits = toLatinDigits(text).replace(/[\s,٬،._'-]/g, "");
  if (!/^\d{1,12}$/.test(digits)) return null;
  return Number(digits);
}
export function luhnValid(num: string): boolean {
  let sum = 0;
  for (let i = 0; i < num.length; i++) {
    let d = Number(num[num.length - 1 - i]);
    if (i % 2 === 1) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
  }
  return sum % 10 === 0;
}

/* ============ data ============ */

export type PaySettings = {
  cardEnabled: boolean;
  minAmount: number;
  maxAmount: number;
  windowMinutes: number;
};
export async function getPaySettings(): Promise<PaySettings> {
  let row: any = unwrap(
    await adminDb()
      .from("apexnet_payment_settings" as any)
      .select("*")
      .eq("id", true)
      .maybeSingle(),
  );
  if (!row)
    row = unwrap(
      await adminDb()
        .from("apexnet_payment_settings" as any)
        .insert({ id: true })
        .select("*")
        .single(),
    );
  return {
    cardEnabled: row.card_enabled,
    minAmount: Number(row.min_amount_toman),
    maxAmount: Number(row.max_amount_toman),
    windowMinutes: Number(row.pay_window_minutes),
  };
}
export async function updatePaySettings(patch: Record<string, unknown>) {
  await getPaySettings();
  unwrap(
    await adminDb()
      .from("apexnet_payment_settings" as any)
      .update({ ...patch, updated_at: new Date().toISOString() })
      .eq("id", true)
      .select("id"),
  );
}

export type Card = {
  id: string;
  bank: string;
  cardNumber: string;
  ownerName: string;
  enabled: boolean;
  totalReceived: number;
};
export const mapCard = (r: any): Card => ({
  id: r.id,
  bank: r.bank,
  cardNumber: r.card_number,
  ownerName: r.owner_name,
  enabled: r.enabled,
  totalReceived: Number(r.total_received_toman),
});
export async function listCards(): Promise<Card[]> {
  return (
    (unwrap(
      await adminDb()
        .from("apexnet_payment_cards" as any)
        .select("*")
        .order("sort_order")
        .order("created_at"),
    ) as any[]) ?? []
  ).map(mapCard);
}
export async function getCard(id: string): Promise<Card | null> {
  const r = unwrap(
    await adminDb()
      .from("apexnet_payment_cards" as any)
      .select("*")
      .eq("id", id)
      .maybeSingle(),
  );
  return r ? mapCard(r) : null;
}

export type CardPayment = {
  id: string;
  userId: number;
  amount: number;
  status: string;
  publicId: string;
  cardId: string | null;
  receiptFileId: string | null;
  rejectReason: string | null;
  reviewedBy: string | null;
  reviewedAt: Date | null;
  trackingCode: string | null;
  expiresAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  adminAlerts: { chat_id: string; message_id: number }[];
};
export const mapPayment = (r: any): CardPayment => ({
  id: r.id,
  userId: Number(r.user_id),
  amount: Number(r.amount_toman),
  status: r.status,
  publicId: r.public_id,
  cardId: r.card_id ?? null,
  receiptFileId: r.receipt_file_id ?? null,
  rejectReason: r.reject_reason ?? null,
  reviewedBy: r.reviewed_by ?? null,
  reviewedAt: r.reviewed_at ? new Date(r.reviewed_at) : null,
  trackingCode: r.tracking_code ?? r.provider_reference ?? null,
  expiresAt: r.expires_at ? new Date(r.expires_at) : null,
  createdAt: new Date(r.created_at),
  updatedAt: new Date(r.updated_at),
  adminAlerts: Array.isArray(r.admin_alerts) ? r.admin_alerts : [],
});

/** Lazily expires card payments still waiting for a receipt past their window. */
export async function expireStaleCardPayments(): Promise<void> {
  const { error } = await (adminDb() as any)
    .from("apexnet_payments")
    .update({ status: "expired", updated_at: new Date().toISOString() } as any)
    .eq("method" as any, "card")
    .eq("status", "pending_receipt" as any)
    .lt("expires_at" as any, new Date().toISOString());
  if (error)
    logger.warn({ detail: error.message, operation: "card_expire" }, "Card payment expiry failed");
}
export async function getCardPayment(id: string): Promise<CardPayment | null> {
  const r = unwrap(
    await (adminDb() as any)
      .from("apexnet_payments")
      .select("*")
      .eq("id", id)
      .eq("method" as any, "card")
      .maybeSingle(),
  );
  return r ? mapPayment(r) : null;
}

export const STATUS_FA: Record<string, [string, string]> = {
  pending_receipt: ["🕐", "در انتظار رسید"],
  pending: ["⏳", "در انتظار تأیید"],
  approved: ["✅", "تأیید شده"],
  rejected: ["❌", "رد شده"],
  expired: ["⌛", "منقضی"],
};

/* ============ shared templates ============ */

export function adminAlertCaption(p: CardPayment, user: User, card: Card | null): string {
  // Admin-only alert: rows use the admin "label: value" style; user templates keep L.
  const A = (emoji: string, label: string, value: string) => `${emoji} ${label}: ${value}`;
  return T(
    "💳 رسید جدید",
    "یک رسید کارت‌به‌کارت برای بررسی رسیده است.",
    [
      A("👤", "کاربر", cpEsc(`${user.firstName} ${user.lastName ?? ""}`.trim())),
      A("🆔", "شناسه", cpCode(user.telegramId)),
      A("💰", "مبلغ", cpMoney(p.amount)),
      A("💳", "کارت مقصد", card ? `${cpEsc(card.bank)} · ${last4(card.cardNumber)}` : "—"),
      A("🧾", "کد پیگیری", cpCode(p.publicId)),
      A("🕒", "زمان ارسال", cpWhen(new Date())),
    ],
    "💡 رسید را با مبلغ و کارت مقصد مقایسه کنید.",
  );
}
export function adminAlertKeyboard(p: CardPayment) {
  return new InlineKeyboard()
    .text("✅ تأیید", `admin:payok:${p.id}`)
    .text("❌ رد", `admin:payno:${p.id}`)
    .row()
    .text("👤 پروفایل کاربر", `admin:u:${p.userId}`);
}

export const userApprovedText = (p: CardPayment, balance: number | null | undefined) =>
  T(
    "✅ پرداخت شما تأیید شد",
    [
      L("💰", "مبلغ", cpMoney(p.amount)),
      L("💳", "موجودی فعلی", cpMoney(balance)),
      L("🆔", "شناسه", p.publicId ? cpEsc(p.publicId) : "—"),
    ],
    "💡 حالا می‌توانید سرویس بخرید یا تمدید کنید.",
  );
export const userApprovedKb = () =>
  new InlineKeyboard().text("🛍️ خرید سرویس", "menu:buy").text("📦 سرویس‌های من", "menu:services");
export const userRejectedText = (p: CardPayment, reason: string) =>
  T(
    "❌ پرداخت شما تأیید نشد",
    [L("🆔", "شناسه", cpCode(p.publicId)), L("📝", "دلیل", cpEsc(reason))],
    "💡 اگر پرداخت کرده‌اید، رسید درست را دوباره بفرستید یا به پشتیبانی پیام دهید.",
  );
export const userRejectedKb = (_p: CardPayment) =>
  new InlineKeyboard().text("🎫 پشتیبانی", "menu:support").text("💳 تلاش دوباره", "menu:wallet");

/* ============ user flow ============ */

const HOME_ROW = (k: InlineKeyboard) => k.text("🏠 منوی اصلی", "menu:home");

async function view(ctx: Context, text: string, keyboard?: InlineKeyboard) {
  const m = ctx.callbackQuery?.message;
  const opts = keyboard ? { ...HTML, reply_markup: keyboard } : HTML;
  if (m && "message_id" in m && !("photo" in m && m.photo)) {
    try {
      await ctx.api.editMessageText(m.chat.id, m.message_id, text, opts);
      return;
    } catch (e) {
      if (e instanceof Error && e.message.includes("message is not modified")) return;
    }
  }
  await ctx.reply(text, opts);
}

const unavailable = () =>
  [
    T(
      "⚠️ این روش پرداخت فعلاً در دسترس نیست",
      "لطفاً بعداً دوباره تلاش کنید یا با پشتیبانی در تماس باشید.",
    ),
    HOME_ROW(
      new InlineKeyboard().text("💬 پشتیبانی", "menu:support").text("↩️ بازگشت", "menu:wallet"),
    ),
  ] as const;

async function methodPicker(ctx: Context, user: User) {
  await view(
    ctx,
    T(
      "💳 شارژ کیف پول",
      "روش پرداخت موردنظر را انتخاب کنید.",
      L("💰", "موجودی فعلی", cpMoney(user.balanceToman)),
      "💡 مبلغ پس از تأیید، به کیف پول شما اضافه می‌شود.",
    ),
    HOME_ROW(
      new InlineKeyboard()
        .text("💳 کارت به کارت", "cpay:card")
        .row()
        .text("↩️ بازگشت", "menu:wallet"),
    ),
  );
}

async function cardAvailable(): Promise<PaySettings | null> {
  const s = await getPaySettings();
  if (!s.cardEnabled) return null;
  const n = await adminDb()
    .from("apexnet_payment_cards" as any)
    .select("id", { count: "exact", head: true })
    .eq("enabled", true);
  return (n.count ?? 0) > 0 ? s : null;
}

async function amountScreen(ctx: Context, user: User) {
  const s = await cardAvailable();
  if (!s) {
    const [t, k] = unavailable();
    await view(ctx, t, k);
    return;
  }
  const k = new InlineKeyboard();
  const presets = [...new Set([s.minAmount, 100000, 200000, 500000])].filter(
    (v) => v >= s.minAmount && v <= s.maxAmount,
  );
  presets.forEach((v, i) => {
    k.text(cpFa(v), `cpay:amt:${v}`);
    if (i % 2 === 1) k.row();
  });
  if (presets.length % 2 === 1) k.row();
  k.text("✏️ مبلغ دلخواه", "cpay:custom").row().text("↩️ بازگشت", "wallet:add");
  HOME_ROW(k);
  await view(
    ctx,
    T(
      "💰 <b>مبلغ شارژ کیف پول</b>",
      "مبلغ موردنظر را از دکمه‌های زیر انتخاب کنید\nیا عدد دلخواه خود را بفرستید.",
      [
        L("📉", "حداقل مبلغ", cpMoney(s.minAmount)),
        L("📈", "حداکثر مبلغ", cpMoney(s.maxAmount)),
        L("👛", "موجودی فعلی", cpMoney(user.balanceToman)),
      ],
      "💡 مبلغ را به تومان و با اعداد فارسی یا انگلیسی بنویسید.",
    ),
    k,
  );
}

async function createPayment(ctx: Context, user: User, amount: number) {
  const s = await cardAvailable();
  if (!s) {
    const [t, k] = unavailable();
    await view(ctx, t, k);
    return;
  }
  if (amount < s.minAmount || amount > s.maxAmount) {
    await view(
      ctx,
      T(
        "⚠️ مبلغ نامعتبر",
        `مبلغ باید بین ${cpMoney(s.minAmount)} تا ${cpMoney(s.maxAmount)} باشد.`,
        "💡 فقط عدد بفرستید.",
      ),
      HOME_ROW(new InlineKeyboard().text("↩️ بازگشت", "cpay:card")),
    );
    return;
  }
  const { data, error } = await adminDb().rpc("apexnet_create_card_payment" as any, {
    p_user_id: user.id,
    p_amount: amount,
  });
  if (error) throw new Error(error.message);
  const r = data as any;
  if (r?.error === "limit") {
    await view(
      ctx,
      T(
        "⚠️ درخواست باز زیاد است",
        "شما ۳ درخواست شارژ باز دارید.",
        "💡 ابتدا رسید درخواست‌های قبلی را ارسال کنید یا منتظر بررسی بمانید.",
      ),
      HOME_ROW(new InlineKeyboard().text("💬 پشتیبانی", "menu:support")),
    );
    return;
  }
  if (r?.error) {
    const [t, k] = unavailable();
    await view(ctx, t, k);
    return;
  }
  const p = await getCardPayment(r.id);
  if (p) await cardInfo(ctx, p, s.windowMinutes);
}

async function cardInfo(ctx: Context, p: CardPayment, minutes: number) {
  const card = p.cardId ? await getCard(p.cardId) : null;
  await view(
    ctx,
    T(
      "💳 پرداخت کارت به کارت",
      "مبلغ زیر را دقیقاً به کارت زیر واریز کنید.",
      [
        L("💰", "مبلغ", cpMoney(p.amount)),
        L("💳", "شماره کارت", cpCode(card?.cardNumber)),
        L("👤", "به نام", cpEsc(card?.ownerName) || "—"),
        L("🏦", "بانک", cpEsc(card?.bank) || "—"),
        L("🧾", "کد پیگیری", cpCode(p.publicId)),
        L("⏳", "مهلت پرداخت", `${cpFa(minutes)} دقیقه`),
      ],
      "💡 پس از واریز، روی «ارسال رسید» بزنید و تصویر رسید را بفرستید.",
    ),
    new InlineKeyboard()
      .text("📤 ارسال رسید", `cpay:rcpt:${p.id}`)
      .row()
      .text("↩️ تغییر مبلغ", `cpay:chg:${p.id}`)
      .text("❌ انصراف", `cpay:x:${p.id}`),
  );
}

export const expiredView = (p: CardPayment) =>
  [
    T(
      "⌛ مهلت پرداخت تمام شد",
      "این درخواست منقضی شده است.",
      L("🧾", "کد پیگیری", cpCode(p.publicId)),
      "💡 اگر هنوز واریز نکرده‌اید، یک درخواست جدید بسازید.",
    ),
    HOME_ROW(new InlineKeyboard().text("➕ شارژ جدید", "cpay:card")),
  ] as const;

async function ownedOpen(user: User, id: string | undefined): Promise<CardPayment | null> {
  if (!id || !/^[0-9a-f-]{36}$/i.test(id)) return null;
  await expireStaleCardPayments();
  const p = await getCardPayment(id);
  return p && p.userId === user.id ? p : null;
}

async function askReceipt(ctx: Context, user: User, p: CardPayment) {
  if (p.status === "expired") {
    const [t, k] = expiredView(p);
    await view(ctx, t, k);
    return;
  }
  if (p.status === "rejected") {
    // A rejected receipt can be replaced: reopen the same payment for a new receipt.
    const s = await getPaySettings();
    unwrap(
      await adminDb()
        .from("apexnet_payments")
        .update({
          status: "pending_receipt",
          reject_reason: null,
          reviewed_by: null,
          reviewed_at: null,
          admin_alerts: [],
          expires_at: new Date(Date.now() + s.windowMinutes * 60e3).toISOString(),
          updated_at: new Date().toISOString(),
        } as any)
        .eq("id", p.id)
        .eq("status", "rejected" as any)
        .select("id"),
    );
    p = { ...p, status: "pending_receipt" };
  }
  if (p.status !== "pending_receipt") {
    await view(
      ctx,
      T(
        "ℹ️ رسید قبلاً ارسال شده",
        "این پرداخت در حال بررسی یا رسیدگی‌شده است.",
        L("🧾", "کد پیگیری", cpCode(p.publicId)),
      ),
      HOME_ROW(new InlineKeyboard().text("👛 کیف پول", "menu:wallet")),
    );
    return;
  }
  await setChatState(user.id, `cpay:receipt:${p.id}`);
  await view(
    ctx,
    T(
      "📤 ارسال رسید",
      "تصویر رسید پرداخت را بفرستید.",
      [L("🧾", "کد پیگیری", cpCode(p.publicId)), L("💰", "مبلغ", cpMoney(p.amount))],
      "💡 رسید باید شماره پیگیری و مبلغ را نشان دهد.",
    ),
    new InlineKeyboard().text("❌ انصراف", `cpay:x:${p.id}`),
  );
}

async function cancelPayment(p: CardPayment) {
  if (p.status !== "pending_receipt") return;
  unwrap(
    await adminDb()
      .from("apexnet_payments")
      .update({
        status: "expired",
        reject_reason: "cancelled_by_user",
        updated_at: new Date().toISOString(),
      } as any)
      .eq("id", p.id)
      .eq("status", "pending_receipt" as any)
      .select("id"),
  );
}

/** Handles cpay:* callbacks and wallet:add. Returns true when handled. */
export async function handleCardPayCallback(
  ctx: Context,
  data: string,
  user: User,
): Promise<boolean> {
  if (data !== "wallet:add" && !data.startsWith("cpay:")) return false;
  if (user.chatState?.startsWith("cpay:")) await setChatState(user.id, null);
  if (data === "wallet:add") {
    await methodPicker(ctx, user);
    return true;
  }
  const [, a, b] = data.split(":");
  switch (a) {
    case "card":
      await amountScreen(ctx, user);
      return true;
    case "amt": {
      const n = Number(b);
      if (Number.isSafeInteger(n)) await createPayment(ctx, user, n);
      return true;
    }
    case "custom": {
      const s = await cardAvailable();
      if (!s) {
        const [t, k] = unavailable();
        await view(ctx, t, k);
        return true;
      }
      await setChatState(user.id, "cpay:amount");
      await view(
        ctx,
        T(
          "✏️ مبلغ دلخواه",
          "مبلغ موردنظر را به تومان بفرستید.",
          [L("📉", "حداقل", cpMoney(s.minAmount)), L("📈", "حداکثر", cpMoney(s.maxAmount))],
          "💡 فقط عدد بفرستید.",
        ),
        new InlineKeyboard().text("↩️ بازگشت", "cpay:card").text("❌ انصراف", "menu:wallet"),
      );
      return true;
    }
    case "rcpt": {
      const p = await ownedOpen(user, b);
      if (p) await askReceipt(ctx, user, p);
      return true;
    }
    case "chg": {
      const p = await ownedOpen(user, b);
      if (p) await cancelPayment(p);
      await amountScreen(ctx, user);
      return true;
    }
    case "x": {
      const p = await ownedOpen(user, b);
      if (p) await cancelPayment(p);
      await view(
        ctx,
        T("❌ درخواست لغو شد", "درخواست شارژ لغو شد و هیچ مبلغی ثبت نشد."),
        HOME_ROW(new InlineKeyboard().text("👛 کیف پول", "menu:wallet")),
      );
      return true;
    }
  }
  return false;
}

/** Text while in a cpay:* chat state. Returns true when handled. */
export async function handleCardPayText(ctx: Context, user: User, text: string): Promise<boolean> {
  const state = user.chatState;
  if (!state?.startsWith("cpay:")) return false;
  if (!user.chatStateExpiresAt || user.chatStateExpiresAt.getTime() <= Date.now()) {
    await setChatState(user.id, null);
    await ctx.reply(
      T(
        "⌛ زمان عملیات تمام شد",
        "مهلت ورود اطلاعات به پایان رسید.",
        "💡 دوباره از کیف پول شروع کنید.",
      ),
      { ...HTML, reply_markup: HOME_ROW(new InlineKeyboard().text("👛 کیف پول", "menu:wallet")) },
    );
    return true;
  }
  if (state === "cpay:amount") {
    const s = await getPaySettings();
    const n = parseAmount(text);
    if (n == null || n < s.minAmount || n > s.maxAmount) {
      await ctx.reply(
        T(
          "⚠️ مبلغ نامعتبر",
          `مبلغ باید بین ${cpMoney(s.minAmount)} تا ${cpMoney(s.maxAmount)} باشد.`,
          "💡 فقط عدد بفرستید.",
        ),
        {
          ...HTML,
          reply_markup: new InlineKeyboard()
            .text("↩️ بازگشت", "cpay:card")
            .text("❌ انصراف", "menu:wallet"),
        },
      );
      return true;
    }
    await setChatState(user.id, null);
    await createPayment(ctx, user, n);
    return true;
  }
  if (state.startsWith("cpay:receipt:")) {
    const p = await ownedOpen(user, state.split(":")[2]);
    if (p && p.status === "expired") {
      await setChatState(user.id, null);
      const [t, k] = expiredView(p);
      await ctx.reply(t, { ...HTML, reply_markup: k });
      return true;
    }
    await ctx.reply(T("⚠️ رسید نامعتبر", "لطفاً تصویر رسید را به‌صورت عکس بفرستید."), {
      ...HTML,
      reply_markup: new InlineKeyboard().text("❌ انصراف", `cpay:x:${p?.id ?? ""}`),
    });
    return true;
  }
  return false;
}

/** Photo while waiting for a receipt. Returns true when handled. */
export async function handleCardPayPhoto(
  ctx: Context,
  user: User,
  fileId: string,
  adminIds: Iterable<string>,
): Promise<boolean> {
  const state = user.chatState;
  if (!state?.startsWith("cpay:receipt:")) return false;
  const p = await ownedOpen(user, state.split(":")[2]);
  await setChatState(user.id, null);
  if (!p) return true;
  if (p.status === "expired") {
    const [t, k] = expiredView(p);
    await ctx.reply(t, { ...HTML, reply_markup: k });
    return true;
  }
  const r = await (adminDb() as any)
    .from("apexnet_payments")
    .update({
      status: "pending",
      receipt_file_id: fileId,
      updated_at: new Date().toISOString(),
    } as any)
    .eq("id", p.id)
    .eq("status", "pending_receipt" as any)
    .select("*")
    .maybeSingle();
  if (r.error) throw new Error(r.error.message);
  if (!r.data) return true;
  const updated = mapPayment(r.data);
  await ctx.reply(
    T(
      "✅ رسید دریافت شد",
      "پرداخت شما در حال بررسی است.",
      [
        L("🧾", "کد پیگیری", cpCode(updated.publicId)),
        L("💰", "مبلغ", cpMoney(updated.amount)),
        L("⏳", "وضعیت", "در انتظار تأیید"),
      ],
      "💡 معمولاً بررسی کمتر از چند دقیقه طول می‌کشد. نتیجه همین‌جا اطلاع داده می‌شود.",
    ),
    { ...HTML, reply_markup: HOME_ROW(new InlineKeyboard().text("👛 کیف پول", "menu:wallet")) },
  );

  const card = updated.cardId ? await getCard(updated.cardId) : null;
  const caption = adminAlertCaption(updated, user, card);
  const alerts: { chat_id: string; message_id: number }[] = [];
  for (const id of adminIds) {
    try {
      const m = await ctx.api.sendPhoto(id, fileId, {
        caption,
        parse_mode: "HTML",
        reply_markup: adminAlertKeyboard(updated),
      });
      alerts.push({ chat_id: id, message_id: m.message_id });
    } catch (error) {
      logger.warn({ err: error, operation: "card_alert" }, "Admin receipt alert failed");
    }
  }
  await adminDb()
    .from("apexnet_payments")
    .update({ admin_alerts: alerts } as any)
    .eq("id", updated.id);
  return true;
}
