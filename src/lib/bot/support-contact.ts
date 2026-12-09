import { InlineKeyboard } from "grammy";
import { adminDb, unwrap } from "./db.server";
import { KEEP_ROW } from "./keyboard-layout";
import type { Language } from "./messages";

/**
 * Direct support contact: the Telegram username customers are sent to from «💬 پشتیبانی».
 * Stored in the singleton apexnet_support_settings row; when it is switched off or no
 * username is set, customers see a short "currently unavailable" notice instead.
 */
export type SupportContact = { username: string | null; enabled: boolean };

export async function getSupportContact(): Promise<SupportContact> {
  const r = unwrap(
    await (adminDb() as any)
      .from("apexnet_support_settings")
      .select("username, enabled")
      .eq("id", true)
      .maybeSingle(),
  ) as any;
  return { username: r?.username ?? null, enabled: r ? !!r.enabled : false };
}
export async function updateSupportContact(patch: {
  username?: string;
  enabled?: boolean;
}): Promise<void> {
  unwrap(
    await (adminDb() as any)
      .from("apexnet_support_settings")
      .upsert({ id: true, ...patch, updated_at: new Date().toISOString() }, { onConflict: "id" })
      .select("id"),
  );
}

/** Accepts «@name», «name», «t.me/name» or «https://t.me/name»; returns the bare username or null. */
export function normalizeSupportUsername(input: string): string | null {
  const s = input
    .trim()
    .replace(/^https?:\/\//i, "")
    .replace(/^(?:www\.)?(?:t|telegram)\.me\//i, "")
    .replace(/^@/, "")
    .replace(/\/+$/, "");
  return /^[A-Za-z0-9_]{5,32}$/.test(s) ? s : null;
}
export const supportUrl = (username: string) => `https://t.me/${username}`;
/** Direct contact is shown to customers only when it is on and a username is set. */
export const directSupportActive = (c: SupportContact): c is { username: string; enabled: true } =>
  c.enabled && !!c.username;

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const L = (language: Language, fa: string, en: string) => (language === "fa" ? fa : en);

/** RTL mark (U+200F) — see admin.ts's markLine/markTitle for the full rationale; this
 * module builds its admin-facing text ad hoc (no shared M()/row() import), so the same
 * anchoring is applied locally here, on the admin screens only — the customer-facing
 * screens above keep their own existing style untouched. */
const RLM = "\u200F";
const EMOJI_LEAD = /^((?:\p{Emoji}\uFE0F?)+)(\s+)/u;
const markLine = (s: string): string => (s.startsWith(RLM) ? s : RLM + s);
function markTitle(inner: string): string {
  if (inner.startsWith(RLM)) return inner;
  const lead = inner.match(EMOJI_LEAD);
  return lead ? lead[0] + RLM + inner.slice(lead[0].length) : RLM + inner;
}

/* ---------- customer screen ---------- */

export function supportContactText(language: Language): string {
  return [
    `💬 <b>${L(language, "پشتیبانی", "Support")}</b>`,
    L(
      language,
      "👨‍💻 تیم پشتیبانی به‌صورت ۲۴ ساعته در خدمت شماست!",
      "👨‍💻 Our support team is at your service 24/7!",
    ),
    L(
      language,
      "در صورت نیاز به راهنمایی، پیگیری سفارش یا بروز هرگونه مشکل در اتصال، با ما در ارتباط باشید.",
      "If you need guidance, want to follow up an order or have any connection problem, get in touch with us.",
    ),
    L(
      language,
      "⚡ برای دریافت پاسخ سریع‌تر، لطفاً مشکل خود را به‌صورت کامل و در یک پیام ارسال کنید.",
      "⚡ For a faster reply, please describe your problem fully in a single message.",
    ),
  ].join("\n\n");
}
/** Row 1 opens the support chat; row 2 opens the announcement channel when one is known. */
export function supportContactKeyboard(
  language: Language,
  username: string,
  channelUrl: string | null = null,
): InlineKeyboard {
  const keyboard = new InlineKeyboard().url(
    KEEP_ROW + L(language, "👨‍💻 ارتباط با پشتیبانی", "👨‍💻 Contact support"),
    supportUrl(username),
  );
  if (channelUrl !== null) {
    keyboard
      .row()
      .url(KEEP_ROW + L(language, "📢 کانال اطلاع‌رسانی", "📢 Announcement channel"), channelUrl);
  }
  return keyboard;
}

/** Announcement channel link: the first switched-on channel registered in the bot that has a link. */
export async function getAnnouncementChannelUrl(): Promise<string | null> {
  const rows = (unwrap(
    await (adminDb() as any)
      .from("apexnet_forced_channels")
      .select("username, invite_link, enabled")
      .eq("enabled", true)
      .order("created_at"),
  ) ?? []) as any[];
  for (const r of rows) {
    if (r.username) return supportUrl(String(r.username).replace(/^@/, ""));
    if (r.invite_link) return String(r.invite_link);
  }
  return null;
}

export function supportUnavailableText(language: Language): string {
  return [
    `💬 <b>${L(language, "پشتیبانی", "Support")}</b>`,
    L(language, "پشتیبانی فعلاً در دسترس نیست.", "Support is currently unavailable."),
    L(language, "💡 لطفاً کمی بعد دوباره تلاش کنید.", "💡 Please try again a little later."),
  ].join("\n\n");
}
export const supportUnavailableKeyboard = (language: Language) =>
  new InlineKeyboard().text(L(language, "🏠 منوی اصلی", "🏠 Main menu"), "menu:home");

/* ---------- admin screens (admin message template) ---------- */

export function supportSettingsText(c: SupportContact): string {
  const on = c.enabled;
  const rows = [
    `👤 آیدی پشتیبانی: ${c.username ? `@${esc(c.username)}` : "تنظیم نشده"}`,
    `🔗 لینک: ${c.username ? supportUrl(esc(c.username)) : "—"}`,
    `${on ? "🟢" : "🔴"} وضعیت: ${on ? "فعال" : "غیرفعال"}`,
  ];
  const note = !c.username
    ? "⚠️ هنوز آیدی ثبت نشده؛ تا آن موقع کاربران پیام «پشتیبانی فعلاً در دسترس نیست» را می‌بینند."
    : !on
      ? "💡 در حالت غیرفعال، کاربران پیام «پشتیبانی فعلاً در دسترس نیست» را می‌بینند."
      : "💡 کاربران با زدن دکمه‌ی «ارتباط با پشتیبانی» به این آیدی هدایت می‌شوند.";
  return [
    `<b>${markTitle("💬 تنظیمات پشتیبانی")}</b>`,
    markLine("مدیریت راه ارتباطی کاربران با پشتیبانی."),
    rows.map(markLine).join("\n"),
    markLine(note),
  ].join("\n\n");
}
export function supportSettingsKeyboard(c: SupportContact): InlineKeyboard {
  return new InlineKeyboard()
    .text(KEEP_ROW + "✏️ تغییر آیدی پشتیبانی", "admin:spcedit")
    .row()
    .text(KEEP_ROW + (c.enabled ? "⚪ غیرفعال کردن" : "🟢 فعال کردن"), "admin:spctg")
    .row()
    .text(KEEP_ROW + "🏠 منوی اصلی", "admin:home")
    .text("↩️ بازگشت", "admin:set");
}
export function supportEditPrompt(c: SupportContact): string {
  return [
    `<b>${markTitle("✏️ تغییر آیدی پشتیبانی")}</b>`,
    markLine(`آیدی فعلی: ${c.username ? `@${esc(c.username)}` : "تنظیم نشده"}`),
    markLine("آیدی جدید را بفرستید (مثال: @apexnet_admin)."),
  ].join("\n\n");
}
export const supportEditCancelKeyboard = () => new InlineKeyboard().text("❌ انصراف", "admin:spc");
export function supportSavedText(username: string): string {
  return [
    `<b>${markTitle("✅ آیدی پشتیبانی ذخیره شد")}</b>`,
    [`👤 آیدی جدید: @${esc(username)}`, `🔗 لینک: ${supportUrl(esc(username))}`]
      .map(markLine)
      .join("\n"),
  ].join("\n\n");
}
export function supportSavedKeyboard(username: string): InlineKeyboard {
  return new InlineKeyboard()
    .url(KEEP_ROW + "💬 تست لینک", supportUrl(username))
    .text("↩️ بازگشت", "admin:spc");
}
export const SUPPORT_INVALID_TEXT = [
  `<b>${markTitle("❌ آیدی نامعتبر است.")}</b>`,
  markLine("آیدی باید ۵ تا ۳۲ کاراکتر و فقط شامل حروف انگلیسی، عدد و _ باشد."),
].join("\n\n");
