import { InlineKeyboard } from "grammy";
import type { Language } from "./messages";

/** Service Usage page: templates, buttons and status rules (HTML parse mode). */

const STR = {
  fa: {
    title: "📊 <b>مصرف سرویس</b>",
    updated: "وضعیت مصرف سرویس شما به‌روز شد.",
    ended: "سرویس شما به پایان رسیده است.",
    code: "📦 کد سرویس",
    usage: "📈 میزان مصرف",
    used: "📉 مصرف‌شده",
    remaining: "📥 باقی‌مانده",
    total: "📊 حجم کل",
    expires: "📅 انقضا",
    expiredOn: "📅 انقضا",
    status: "وضعیت",
    unlimited: "نامحدود",
    daysLeft: (d: string) => `${d} روز دیگر`,
    tip: "💡 برای دریافت لینک یا QR، از دکمه‌های زیر استفاده کنید.",
    lowTip:
      "💡 سرویس شما رو به اتمام است؛ برای جلوگیری از قطعی، سرویس را تمدید کنید یا حجم اضافه بگیرید.",
    endTip: "💡 برای ادامه‌ی استفاده، سرویس را تمدید کنید.",
    active: "فعال",
    low: "رو به اتمام",
    almost: "در آستانه‌ی اتمام",
    expired: "منقضی",
    errTitle: "⚠️ <b>دریافت مصرف ممکن نشد</b>",
    errBody: "الان نمی‌توانیم اطلاعات مصرف را از سرور بگیریم.",
    errTip: "💡 چند لحظه دیگر دوباره امتحان کنید.",
    bConfig: "🔑 دریافت کانفیگ",
    bQr: "📲 کد QR",
    bRenew: "♻️ تمدید سرویس",
    bRefresh: "🔄 به‌روزرسانی",
    bBack: "↩️ بازگشت",
    bHome: "🏠 منوی اصلی",
    bBuy: "🛒 خرید سرویس جدید",
    bRetry: "🔄 تلاش دوباره",
    bSupport: "💬 پشتیبانی",
    upToDate: "به‌روز است ✅",
  },
  en: {
    title: "📊 <b>Service Usage</b>",
    updated: "Your service usage has been updated.",
    ended: "Your service has ended.",
    code: "📦 Service code",
    usage: "📈 Usage",
    used: "📉 Used",
    remaining: "📥 Remaining",
    total: "📊 Total",
    expires: "📅 Expires",
    expiredOn: "📅 Expired on",
    status: "Status",
    unlimited: "Unlimited",
    daysLeft: (d: string) => `${d} days left`,
    tip: "💡 Use the buttons below to get your link or QR code.",
    lowTip: "💡 Your service is running low. Renew it or add more data to avoid interruption.",
    endTip: "💡 Renew your service to continue using it.",
    active: "Active",
    low: "Running low",
    almost: "Almost depleted",
    expired: "Expired",
    errTitle: "⚠️ <b>Couldn't load usage</b>",
    errBody: "We can't fetch usage data from the server right now.",
    errTip: "💡 Please try again in a moment.",
    bConfig: "🔑 Get Config",
    bQr: "📲 QR Code",
    bRenew: "♻️ Renew Service",
    bRefresh: "🔄 Refresh",
    bBack: "↩️ Back",
    bHome: "🏠 Main Menu",
    bBuy: "🛒 Buy New Service",
    bRetry: "🔄 Try Again",
    bSupport: "💬 Support",
    upToDate: "Already up to date ✅",
  },
} as const;

export const usageUpToDateToast = (l: Language) => STR[l].upToDate;

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const num = (n: number, l: Language) =>
  new Intl.NumberFormat(l === "fa" ? "fa-IR" : "en-US", { maximumFractionDigits: 2 }).format(n);

export function usageAmount(bytes: number, l: Language): string {
  const gb = Math.max(0, bytes) / 1024 ** 3;
  if (gb > 0 && gb < 1) return `${num(Math.round(gb * 1024), l)} ${l === "fa" ? "مگابایت" : "MB"}`;
  return `${num(Number(gb.toFixed(2)), l)} ${l === "fa" ? "گیگابایت" : "GB"}`;
}

export function usageDate(d: Date | null | undefined, l: Language): string {
  if (!d || Number.isNaN(d.getTime())) return "—";
  if (l === "fa") {
    const p = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      timeZone: "Asia/Tehran",
    }).formatToParts(d);
    const g = (t: string) => p.find((x) => x.type === t)?.value ?? "";
    return `${g("year")}/${g("month")}/${g("day")}`;
  }
  const p = new Intl.DateTimeFormat("en-CA", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone: "Asia/Tehran",
  }).format(d);
  return p;
}

/** Filled cells = floor(percent/10); full only at 100%. */
export function usageBar(percent: number): string {
  const filled = Math.min(10, Math.max(0, Math.floor(percent / 10)));
  return `${"█".repeat(filled)}${"░".repeat(10 - filled)}`;
}

export type UsageState = "active" | "low" | "almost" | "expired";

export function usageState(percent: number, expired: boolean): UsageState {
  if (expired || percent >= 100) return "expired";
  if (percent >= 90) return "almost";
  if (percent >= 70) return "low";
  return "active";
}

const EMOJI: Record<UsageState, string> = { active: "🟢", low: "🟡", almost: "🔴", expired: "⌛" };

export type UsageInput = {
  serviceId: string;
  code: string | null;
  usedBytes: number;
  /** 0 or less = unlimited. */
  totalBytes: number;
  expiresAt: Date | null;
  now?: Date;
};

export function usagePage(
  input: UsageInput,
  l: Language,
): { text: string; keyboard: InlineKeyboard } {
  const t = STR[l];
  const now = input.now ?? new Date();
  const unlimited = !(input.totalBytes > 0);
  const percentRaw = unlimited ? 0 : (input.usedBytes / input.totalBytes) * 100;
  const percent = Math.min(100, Math.max(0, Math.floor(percentRaw)));
  const expired = input.expiresAt ? input.expiresAt.getTime() <= now.getTime() : false;
  const state = usageState(unlimited ? 0 : percentRaw, expired);
  const code = `<code>${esc(input.code || "—")}</code>`;
  const pct = (n: number) => `${num(n, l)}${l === "fa" ? "٪" : "%"}`;
  const id = input.serviceId;

  if (state === "expired") {
    const text = [
      t.title,
      "",
      t.ended,
      "",
      `${t.code} : ${code}`,
      ...(unlimited ? [] : [`${t.usage} : ${pct(100)}`, `<code>${usageBar(100)}</code>`]),
      `${t.used} : ${usageAmount(input.usedBytes, l)}`,
      `${t.remaining} : ${unlimited ? t.unlimited : usageAmount(0, l)}`,
      `${t.expiredOn} : ${usageDate(input.expiresAt, l)}`,
      `⌛ ${t.status} : ${t.expired}`,
      "",
      t.endTip,
    ].join("\n");
    const keyboard = new InlineKeyboard()
      .text(t.bRenew, `service:renew:${id}`)
      .row()
      .text(t.bBuy, "menu:buy")
      .row()
      .text(t.bBack, `service:view:${id}`)
      .text(t.bHome, "menu:home");
    return { text, keyboard };
  }

  const msLeft = input.expiresAt ? input.expiresAt.getTime() - now.getTime() : null;
  const daysLeft = msLeft == null ? null : Math.max(0, Math.ceil(msLeft / 86_400_000));
  const warn = state === "low" || state === "almost" || (daysLeft != null && daysLeft < 5);
  const expiry = input.expiresAt
    ? `${usageDate(input.expiresAt, l)} (${t.daysLeft(num(daysLeft ?? 0, l))})`
    : "—";
  const remaining = unlimited
    ? t.unlimited
    : usageAmount(Math.max(0, input.totalBytes - input.usedBytes), l);
  const text = [
    t.title,
    "",
    t.updated,
    "",
    `${t.code} : ${code}`,
    ...(unlimited ? [] : [`${t.usage} : ${pct(percent)}`, `<code>${usageBar(percent)}</code>`]),
    `${t.used} : ${usageAmount(input.usedBytes, l)}`,
    `${t.remaining} : ${remaining}`,
    `${t.total} : ${unlimited ? t.unlimited : usageAmount(input.totalBytes, l)}`,
    `${t.expires} : ${expiry}`,
    `${EMOJI[state]} ${t.status} : ${t[state]}`,
    "",
    warn ? t.lowTip : t.tip,
  ].join("\n");
  const keyboard = warn
    ? new InlineKeyboard()
        .text(t.bRenew, `service:renew:${id}`)
        .row()
        .text(t.bConfig, `service:config:${id}`)
        .text(t.bRefresh, `service:refresh:${id}`)
        .row()
        .text(t.bBack, `service:view:${id}`)
        .text(t.bHome, "menu:home")
    : new InlineKeyboard()
        .text(t.bConfig, `service:config:${id}`)
        .text(t.bQr, `service:qr:${id}`)
        .row()
        .text(t.bRenew, `service:renew:${id}`)
        .text(t.bRefresh, `service:refresh:${id}`)
        .row()
        .text(t.bBack, `service:view:${id}`)
        .text(t.bHome, "menu:home");
  return { text, keyboard };
}

export function usageErrorPage(
  serviceId: string,
  code: string | null,
  l: Language,
): { text: string; keyboard: InlineKeyboard } {
  const t = STR[l];
  const text = [
    t.errTitle,
    "",
    t.errBody,
    "",
    `${t.code} : <code>${esc(code || "—")}</code>`,
    "",
    t.errTip,
  ].join("\n");
  const keyboard = new InlineKeyboard()
    .text(t.bRetry, `service:refresh:${serviceId}`)
    .text(t.bSupport, "menu:support")
    .row()
    .text(t.bBack, `service:view:${serviceId}`)
    .text(t.bHome, "menu:home");
  return { text, keyboard };
}
