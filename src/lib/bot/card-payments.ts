import { InlineKeyboard, type Context } from "grammy";
import { adminDb, unwrap, type User } from "./db.server";
import { setChatState } from "./repository";
import { logger } from "./logger";
import { KEEP_ROW } from "./keyboard-layout";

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
  const digits = toLatinDigits(text).replace(/[\s,٬،]/g, "");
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

export function adminAlertCaption(p: CardPayment, user: User, _card: Card | null): string {
  return T(
    "🧾 رسید جدید",
    "رسید پرداخت جدیدی ثبت شده و در انتظار بررسی است:",
    [
      `👤 کاربر: ${cpEsc(`${user.firstName} ${user.lastName ?? ""}`.trim())}`,
      `🆔 شناسه: ${cpCode(user.telegramId)}`,
      `💰 مبلغ: ${cpMoney(p.amount)}`,
      `🧾 کد پیگیری: ${cpCode(p.publicId)}`,
      `🕒 زمان ارسال: ${cpWhen(p.updatedAt)}`,
    ],
    "💡 لطفاً پیش از تأیید، مبلغ واریزی را با تصویر رسید بررسی کنید.",
  );
}
export function adminAlertKeyboard(p: CardPayment) {
  return new InlineKeyboard()
    .text(KEEP_ROW + "✅ تأیید", `admin:payokc:${p.id}`)
    .text("❌ رد", `admin:payno:${p.id}`);
}

export const userApprovedText = (p: CardPayment, balance: number | null | undefined) =>
  T(
    "✅ پرداخت شما تأیید شد",
    "💙 از اعتماد شما سپاسگزاریم",
    [
      `💰 مبلغ واریزی: ${cpMoney(p.amount)}`,
      `💳 موجودی فعلی: ${cpMoney(balance)}`,
      `🧾 شناسه تراکنش: ${cpCode(p.publicId)}`,
    ],
    "💡 حالا می‌توانید سرویس بخرید یا سرویس فعلی خود را تمدید کنید.",
  );
export const userApprovedKb = () =>
  new InlineKeyboard()
    .text("🛒 خرید سرویس", "menu:buy")
    .text("📦 سرویس‌های من", "menu:services")
    .row()
    .text(KEEP_ROW + "🔙 منوی اصلی", "menu:home");
/** Preset rejection reasons offered on the receipt alert; the label itself is the stored reason. */
export const REJECT_PRESETS: Record<string, string> = {
  inv: "🚫 رسید نامعتبر",
  img: "🖼️ تصویر ناخوانا",
  dup: "🔁 رسید تکراری",
  amt: "💰 مبلغ نامطابق",
  date: "⏰ تاریخ نامعتبر",
};
export const rejectReasonText = (): string =>
  T(
    "📝 دلیل رد رسید را انتخاب کنید:",
    "یکی از گزینه‌های زیر را انتخاب کنید یا دلیل دلخواه بنویسید.",
  );
export function rejectReasonKb(p: CardPayment): InlineKeyboard {
  const pick = (code: string): [string, string] => [
    REJECT_PRESETS[code] ?? code,
    `admin:payrj:${p.id}:${code}`,
  ];
  const [inv, img, dup, amt, date] = [
    pick("inv"),
    pick("img"),
    pick("dup"),
    pick("amt"),
    pick("date"),
  ];
  return new InlineKeyboard()
    .text(KEEP_ROW + inv[0], inv[1])
    .text(img[0], img[1])
    .row()
    .text(KEEP_ROW + dup[0], dup[1])
    .text(amt[0], amt[1])
    .row()
    .text(KEEP_ROW + date[0], date[1])
    .text("✍️ دلیل دلخواه", `admin:payrjc:${p.id}`)
    .row()
    .text(KEEP_ROW + "🔙 بازگشت", `admin:payrjb:${p.id}`);
}
export const rejectCustomText = (): string =>
  T("✍️ دلیل دلخواه را وارد کنید:", "متن دلیل را در یک پیام بنویسید.");
export const rejectCustomKb = (p: CardPayment): InlineKeyboard =>
  new InlineKeyboard().text(KEEP_ROW + "🔙 بازگشت", `admin:payno:${p.id}`);
/** The receipt alert's text once the receipt has been approved and credited. */
export const adminApprovedCaption = (
  p: CardPayment,
  user: User | null,
  reviewedAt: Date | string,
): string =>
  T(
    "✅ رسید تأیید شد",
    "🧾 این تراکنش توسط ادمین تأیید و شارژ شد.",
    [
      `🆔 شناسه: ${cpCode(user?.telegramId)}`,
      `💰 مبلغ: ${cpMoney(p.amount)}`,
      `🧾 کد پیگیری: ${cpCode(p.publicId)}`,
    ],
    ["👤 وضعیت: تأیید شده", `🕒 زمان بررسی: ${cpWhen(reviewedAt)}`],
  );
/** The receipt alert's caption once the receipt has been rejected. */
export const adminRejectedCaption = (
  p: CardPayment,
  user: User | null,
  reason: string,
  reviewedAt: Date | string,
): string =>
  T(
    "❌ رسید رد شد",
    "🧾 این تراکنش توسط ادمین رد شد.",
    [
      `🆔 شناسه: ${cpCode(user?.telegramId)}`,
      `💰 مبلغ: ${cpMoney(p.amount)}`,
      `🧾 کد پیگیری: ${cpCode(p.publicId)}`,
    ],
    [`📝 دلیل: ${cpEsc(reason)}`, `🕒 زمان بررسی: ${cpWhen(reviewedAt)}`],
  );
export const userRejectedText = (p: CardPayment, reason: string): string =>
  T(
    "❌ رسید شما تأیید نشد",
    "متأسفانه رسید ارسالی شما پس از بررسی تأیید نشد :",
    [
      `🧾 کد پیگیری : ${cpCode(p.publicId)}`,
      `💰 مبلغ ثبت‌شده : ${cpMoney(p.amount)}`,
      `📝 دلیل رد : ${cpEsc(reason)}`,
    ],
    "💡 لطفاً رسید صحیح را دوباره ارسال کنید یا با پشتیبانی در ارتباط باشید 💙",
  );
export const userRejectedKb = (): InlineKeyboard =>
  new InlineKeyboard()
    .text(KEEP_ROW + "💳 ارسال مجدد رسید", "wallet:add")
    .text("💬 پشتیبانی", "menu:support")
    .row()
    .text(KEEP_ROW + "🔙 منوی اصلی", "menu:home");

/* ============ user flow ============ */

type Limits = Pick<PaySettings, "minAmount" | "maxAmount">;
const TOPUP_PRESETS = [50000, 100000, 200000, 500000];

export const ERR_AMOUNT_INVALID = markLine("❌ مبلغ نامعتبر است. فقط عدد ارسال کنید.");
export const ERR_RECEIPT_ONLY_PHOTO = markLine("❌ فقط عکس رسید قابل قبول است.");
/** The rejection shown for a typed amount, or null when the amount is acceptable. */
export function amountError(amount: number | null, limits: Limits): string | null {
  if (amount === null) return ERR_AMOUNT_INVALID;
  if (amount < limits.minAmount) return markLine(`❌ حداقل شارژ ${cpMoney(limits.minAmount)} است.`);
  if (amount > limits.maxAmount)
    return markLine(`❌ حداکثر شارژ ${cpMoney(limits.maxAmount)} است.`);
  return null;
}

/* Step 1: amount */
export const amountText = (balance: number | null | undefined, _limits: Limits) =>
  T(
    "💰 شارژ کیف پول",
    "مبلغ موردنظر خود را انتخاب کنید :",
    L("👛", "موجودی فعلی", cpMoney(balance)),
    "💡 برای وارد کردن مبلغ دیگر، روی «مبلغ دلخواه» بزنید.",
  );
export const customAmountText = (): string =>
  T("✍️ مبلغ دلخواه", "مبلغ موردنظر را به تومان بفرستید :");
export function amountKeyboard(limits: Limits): InlineKeyboard {
  const k = new InlineKeyboard();
  const presets = TOPUP_PRESETS.filter((v) => v >= limits.minAmount && v <= limits.maxAmount);
  presets.forEach((v, i) => {
    k.text(cpMoney(v), `cpay:amt:${v}`);
    if (i % 2 === 1) k.row();
  });
  if (presets.length % 2 === 1) k.row();
  return k
    .text(KEEP_ROW + "✍️ مبلغ دلخواه", "cpay:custom")
    .row()
    .text(KEEP_ROW + "🔙 بازگشت", "cpay:back");
}

/* Step 2: payment method */
export const methodText = (amount: number, balance: number | null | undefined) =>
  T(
    "💸 روش پرداخت",
    "روش پرداخت دلخواه خود را انتخاب کنید :",
    [
      L("💵", "مبلغ شارژ", cpMoney(amount)),
      L("👛", "موجودی فعلی", cpMoney(balance)),
      L("💰", "موجودی پس از شارژ", cpMoney(Number(balance ?? 0) + amount)),
    ],
    "💡 پس از پرداخت، رسید را برای تأیید ارسال کنید.",
  );
export const methodKeyboard = (amount: number) =>
  new InlineKeyboard()
    .text(KEEP_ROW + "💳 کارت به کارت", `cpay:card:${amount}`)
    .row()
    .text(KEEP_ROW + "✏️ تغییر مبلغ", "cpay:edit")
    .text("❌ انصراف", "cpay:cancel");

/* Step 3: card details */
export const cardText = (p: CardPayment, card: Card | null, minutes: number) =>
  T(
    "💳 کارت به کارت",
    "مبلغ را به کارت زیر واریز کنید :",
    [
      L("💵", "مبلغ", cpMoney(p.amount)),
      L("🏦", "بانک", cpEsc(card?.bank) || "—"),
      L("👤", "به نام", cpEsc(card?.ownerName) || "—"),
      L("💳", "شماره کارت", cpCode(card?.cardNumber)),
      L("🧾", "کد پیگیری", cpCode(p.publicId)),
    ],
    L("⏳", "مهلت پرداخت", `${cpFa(minutes)} دقیقه`),
    "💡 پس از واریز، روی «ارسال رسید» بزنید.",
  );
export function cardKeyboard(p: CardPayment, card: Card | null): InlineKeyboard {
  const k = new InlineKeyboard();
  const digits = toLatinDigits(card?.cardNumber ?? "").replace(/\D/g, "");
  if (digits) k.copyText(KEEP_ROW + "📋 کپی شماره کارت", digits).row();
  return k
    .text(KEEP_ROW + "📤 ارسال رسید", `cpay:rcpt:${p.id}`)
    .text("❌ انصراف", `cpay:x:${p.id}`);
}

/* Step 4: receipt upload */
export const receiptText = (p: CardPayment, minutes: number) =>
  T(
    "📤 ارسال رسید",
    "عکس رسید پرداخت را ارسال کنید :",
    [
      L("🧾", "کد پیگیری", cpCode(p.publicId)),
      L("💵", "مبلغ", cpMoney(p.amount)),
      L("⏳", "مهلت ارسال", `${cpFa(minutes)} دقیقه`),
    ],
    "💡 رسید باید مبلغ و زمان واریز را نشان دهد.",
  );
/** Whole minutes left before the payment window closes (never below one). */
export function minutesLeft(expiresAt: Date | null, fallback: number, now = Date.now()): number {
  if (!expiresAt) return fallback;
  return Math.max(1, Math.ceil((expiresAt.getTime() - now) / 60e3));
}

/* Step 5: receipt received */
export const receivedText = (p: CardPayment) =>
  T(
    "✅ رسید پرداخت ثبت شد",
    [
      "از اعتماد شما سپاسگزاریم 💙",
      "رسید شما با موفقیت ثبت شد و پس از بررسی، نتیجه همین‌جا اعلام می‌شود.",
    ],
    [
      L("🧾", "کد پیگیری", cpCode(p.publicId)),
      L("💵", "مبلغ واریزی", cpMoney(p.amount)),
      L("⏳", "وضعیت", "در انتظار تأیید"),
    ],
    "💡 فرآیند بررسی معمولاً چند دقیقه زمان می‌برد.",
  );
export const receivedKeyboard = () =>
  new InlineKeyboard().text("👛 کیف پول", "menu:wallet").text("🏠 منوی اصلی", "menu:home");

/** Shown whenever the payment window has passed; the button restarts at the amount step. */
export const expiredView = () =>
  [
    markLine("⏰ مهلت پرداخت تمام شد."),
    new InlineKeyboard().text("🔁 شروع دوباره", "wallet:add"),
  ] as const;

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

const restartKeyboard = () => new InlineKeyboard().text("🔙 بازگشت", "wallet:add");

const unavailable = () =>
  [
    T(
      "⚠️ این روش پرداخت فعلاً در دسترس نیست",
      "لطفاً بعداً دوباره تلاش کنید یا با پشتیبانی در تماس باشید.",
    ),
    new InlineKeyboard()
      .text("💬 پشتیبانی", "menu:support")
      .text("↩️ بازگشت", "menu:wallet")
      .text("🏠 منوی اصلی", "menu:home"),
  ] as const;

async function cardAvailable(): Promise<PaySettings | null> {
  const s = await getPaySettings();
  if (!s.cardEnabled) return null;
  const n = await adminDb()
    .from("apexnet_payment_cards" as any)
    .select("id", { count: "exact", head: true })
    .eq("enabled", true);
  return (n.count ?? 0) > 0 ? s : null;
}

/** Card settings when the amount is acceptable; otherwise shows why and returns null. */
async function checkedSettings(ctx: Context, amount: number): Promise<PaySettings | null> {
  const s = await cardAvailable();
  if (!s) {
    const [t, k] = unavailable();
    await view(ctx, t, k);
    return null;
  }
  const error = amountError(amount, s);
  if (error !== null) {
    await view(ctx, error, restartKeyboard());
    return null;
  }
  return s;
}

async function amountScreen(ctx: Context, user: User) {
  const s = await cardAvailable();
  if (!s) {
    const [t, k] = unavailable();
    await view(ctx, t, k);
    return;
  }
  await setChatState(user.id, null);
  await view(ctx, amountText(user.balanceToman, s), amountKeyboard(s));
}

async function customAmountScreen(ctx: Context, user: User): Promise<void> {
  const s = await cardAvailable();
  if (s === null) {
    const [t, k] = unavailable();
    await view(ctx, t, k);
    return;
  }
  await setChatState(user.id, "cpay:amount");
  await view(ctx, customAmountText(), restartKeyboard());
}

async function methodScreen(ctx: Context, user: User, amount: number) {
  if (!(await checkedSettings(ctx, amount))) return;
  await view(ctx, methodText(amount, user.balanceToman), methodKeyboard(amount));
}

async function createPayment(ctx: Context, user: User, amount: number) {
  const s = await checkedSettings(ctx, amount);
  if (!s) return;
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
      new InlineKeyboard().text("💬 پشتیبانی", "menu:support").text("🏠 منوی اصلی", "menu:home"),
    );
    return;
  }
  if (r?.error) {
    const [t, k] = unavailable();
    await view(ctx, t, k);
    return;
  }
  const p = await getCardPayment(r.id);
  if (!p) return;
  const card = p.cardId ? await getCard(p.cardId) : null;
  await view(ctx, cardText(p, card, s.windowMinutes), cardKeyboard(p, card));
}

async function ownedOpen(user: User, id: string | undefined): Promise<CardPayment | null> {
  if (!id || !/^[0-9a-f-]{36}$/i.test(id)) return null;
  await expireStaleCardPayments();
  const p = await getCardPayment(id);
  if (p === null || p.userId !== user.id) return null;
  if (
    p.status === "pending_receipt" &&
    p.expiresAt !== null &&
    p.expiresAt.getTime() <= Date.now()
  ) {
    return { ...p, status: "expired" };
  }
  return p;
}

async function askReceipt(ctx: Context, user: User, p: CardPayment) {
  if (p.status === "expired") {
    const [t, k] = expiredView();
    await view(ctx, t, k);
    return;
  }
  const s = await getPaySettings();
  if (p.status === "rejected") {
    // A rejected receipt can be replaced: reopen the same payment for a new receipt.
    const expiresAt = new Date(Date.now() + s.windowMinutes * 60e3);
    unwrap(
      await adminDb()
        .from("apexnet_payments")
        .update({
          status: "pending_receipt",
          reject_reason: null,
          reviewed_by: null,
          reviewed_at: null,
          admin_alerts: [],
          expires_at: expiresAt.toISOString(),
          updated_at: new Date().toISOString(),
        } as any)
        .eq("id", p.id)
        .eq("status", "rejected" as any)
        .select("id"),
    );
    p = { ...p, status: "pending_receipt", expiresAt };
  }
  if (p.status !== "pending_receipt") {
    await view(
      ctx,
      T(
        "ℹ️ رسید قبلاً ارسال شده",
        "این پرداخت در حال بررسی یا رسیدگی‌شده است.",
        L("🧾", "کد پیگیری", cpCode(p.publicId)),
      ),
      receivedKeyboard(),
    );
    return;
  }
  await setChatState(user.id, `cpay:receipt:${p.id}`);
  await view(
    ctx,
    receiptText(p, minutesLeft(p.expiresAt, s.windowMinutes)),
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

/**
 * Handles cpay:* callbacks and wallet:add. Returns true when handled, and "wallet" when the
 * flow was left (back / cancel) and the caller should show the wallet screen.
 */
export async function handleCardPayCallback(
  ctx: Context,
  data: string,
  user: User,
): Promise<boolean | "wallet"> {
  if (data !== "wallet:add" && !data.startsWith("cpay:")) return false;
  if (user.chatState?.startsWith("cpay:")) await setChatState(user.id, null);
  if (data === "wallet:add") {
    await amountScreen(ctx, user);
    return true;
  }
  const [, a, b] = data.split(":");
  switch (a) {
    case "card": {
      // "cpay:card" without an amount comes from buttons on older messages.
      const n = Number(b);
      if (b !== undefined && Number.isSafeInteger(n)) await createPayment(ctx, user, n);
      else await amountScreen(ctx, user);
      return true;
    }
    case "custom":
      await customAmountScreen(ctx, user);
      return true;
    case "edit":
      await amountScreen(ctx, user);
      return true;
    case "amt": {
      const n = Number(b);
      if (Number.isSafeInteger(n)) await methodScreen(ctx, user, n);
      return true;
    }
    case "back":
    case "cancel":
      return "wallet";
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
      return "wallet";
    }
  }
  return false;
}

/** Text (or any non-photo message) while in a cpay:* chat state. Returns true when handled. */
export async function handleCardPayText(ctx: Context, user: User, text: string): Promise<boolean> {
  const state = user.chatState;
  if (!state?.startsWith("cpay:")) return false;
  if (state === "cpay:amount") {
    if (!user.chatStateExpiresAt || user.chatStateExpiresAt.getTime() <= Date.now()) {
      await setChatState(user.id, null);
      return false;
    }
    const n = parseAmount(text);
    const error = amountError(n, await getPaySettings());
    if (n === null || error !== null) {
      await ctx.reply(error ?? ERR_AMOUNT_INVALID, HTML);
      return true;
    }
    await setChatState(user.id, null);
    await methodScreen(ctx, user, n);
    return true;
  }
  if (state.startsWith("cpay:receipt:")) {
    // The payment's own window decides the timeout, not the chat-state timer.
    const p = await ownedOpen(user, state.split(":")[2]);
    if (!p || p.status !== "pending_receipt") {
      await setChatState(user.id, null);
      const [t, k] = expiredView();
      await ctx.reply(t, { ...HTML, reply_markup: k });
      return true;
    }
    await ctx.reply(ERR_RECEIPT_ONLY_PHOTO, HTML);
    return true;
  }
  return false;
}

/** Receipt image (photo, or an image sent as a file) while waiting for one. Returns true when handled. */
export async function handleCardPayPhoto(
  ctx: Context,
  user: User,
  fileId: string,
  adminIds: Iterable<string>,
  asDocument = false,
): Promise<boolean> {
  const state = user.chatState;
  if (!state?.startsWith("cpay:receipt:")) return false;
  const p = await ownedOpen(user, state.split(":")[2]);
  if (!p) return true;
  if (p.status === "expired") {
    await setChatState(user.id, null);
    const [t, k] = expiredView();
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
    .gt("expires_at", new Date().toISOString())
    .select("*")
    .maybeSingle();
  if (r.error) throw new Error(r.error.message);
  if (!r.data) {
    await setChatState(user.id, null);
    const [t, k] = expiredView();
    await ctx.reply(t, { ...HTML, reply_markup: k });
    return true;
  }
  await setChatState(user.id, null);
  const updated = mapPayment(r.data);
  await ctx.reply(receivedText(updated), { ...HTML, reply_markup: receivedKeyboard() });

  // The receipt itself is the alert: the image sits right above the caption and buttons.
  const options = {
    ...HTML,
    caption: adminAlertCaption(updated, user, null),
    reply_markup: adminAlertKeyboard(updated),
  };
  // A receipt sent as an image file cannot be shown as a photo; attach it as a file instead.
  const sendAlert = (chatId: string) =>
    asDocument
      ? ctx.api.sendDocument(chatId, fileId, options)
      : ctx.api
          .sendPhoto(chatId, fileId, options)
          .catch(() => ctx.api.sendDocument(chatId, fileId, options));
  const alerts: { chat_id: string; message_id: number }[] = [];
  for (const id of adminIds) {
    try {
      const m = await sendAlert(id);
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
