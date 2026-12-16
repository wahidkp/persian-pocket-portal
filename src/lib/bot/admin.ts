import { InlineKeyboard, Keyboard, type Context } from "grammy";
import {
  adminDb,
  mapServer,
  mapService,
  mapTicket,
  mapTransaction,
  mapUser,
  unwrap,
  type Server,
  type Service,
  type User,
} from "./db.server";
import { logger } from "./logger";
import { KEEP_ROW } from "./keyboard-layout";
import {
  ITEM_PAGE,
  itemGrid,
  itemList,
  orderItemLabel,
  serviceItemLabel,
  userItemLabel,
} from "./item-grid";
import {
  SUPPORT_INVALID_TEXT,
  getSupportContact,
  normalizeSupportUsername,
  supportEditCancelKeyboard,
  supportEditPrompt,
  supportSavedKeyboard as supportContactSavedKb,
  supportSavedText,
  supportSettingsKeyboard,
  supportSettingsText,
  updateSupportContact,
} from "./support-contact";
import { normalizePublicId } from "./public-id";
import {
  activeAdminIds,
  adminLanguage,
  adminRequirement,
  canAccess,
  configuredAdminIds,
  getAdminRecord,
  isActiveAdmin,
  requireAdmin,
  setAdminPanelOpen,
  type AdminRecord,
} from "./admin-permissions";
import { handleAdminsCallback, handleAdminsInput } from "./admin-management";
import { messages } from "./messages";
import { adminKb, adminPage, editAdmin, truncate as truncateText, sparkline } from "./admin-ui";
import { setChatState } from "./repository";
import {
  adminUserProfileKb,
  adminUserProfileText,
  balanceDoneKb,
  balanceDoneText,
  balanceNoticeKb,
  balanceNoticeText,
  balancePromptKb,
  balancePromptText,
  balanceTooHighText,
  checkBalanceAmount,
  type BalanceSign,
  USER_TX_PAGE,
  accessChangedKb,
  accessChangedText,
  messagePromptKb,
  messagePromptText,
  messageSentKb,
  messageSentText,
  receiptImageCaption,
  receiptImageKb,
  userMessageKb,
  userMessageText,
  userTxDetailKb,
  userTxDetailText,
  userTxListKb,
  userTxListText,
  walletTxCode,
  type UserTxDetail,
  type UserTxItem,
  type UserTxKind,
} from "./admin-user-screens";
import {
  SERVER_EDIT_ACTIONS,
  serverSettingsCallback,
  serverSettingsText,
  serverSettingsView,
  showServerSettings,
} from "./server-settings";
import { InputFile } from "grammy";

export function subscriptionQrCaption(fa: boolean): string {
  return fa
    ? [
        "<b>📱 QR\u200F اشتراک سرویس</b>",
        "",
        "این کد شامل همان کانفیگ سرویس شماست؛ فقط کافی است آن را اسکن کنید.",
        "",
        "🎯 برنامه VPN\u200F خود را باز کنید",
        "➕ گزینه «افزودن با QR\u200F» یا «Scan\u200F» را انتخاب کنید",
        "📸 دوربین را روی تصویر بگیرید",
        "",
        "💡 سرویس به‌صورت خودکار و بدون نیاز به کپی لینک اضافه می‌شود.",
      ].join("\n")
    : [
        "<b>📱 Subscription QR</b>",
        "",
        "This code contains your service config — just scan it.",
        "",
        "🎯 Open your VPN app",
        "➕ Choose “Add via QR” or “Scan”",
        "📸 Point the camera at the image",
        "",
        "💡 The service is added automatically, no link copying needed.",
      ].join("\n");
}

import { ThreeXUIClient, clientDisplayName, normalizePanelUrl } from "./three-x-ui";
import { checkSubscriptionService } from "./subscription";
import { encryptSecret } from "./crypto";
import { mainKeyboard } from "./keyboards";
import {
  createDiscountCode,
  deactivateExpiredDiscountCodes,
  deleteDiscountCode,
  findDiscountCodeByCode,
  getDiscountCode,
  getDiscountCodeStats,
  getDiscountCodeUsageSummary,
  listDiscountCodes,
  toggleDiscountCodeEnabled,
  updateDiscountCode,
  type DiscountCode,
  type DiscountInput,
} from "./repository";
import { getTrialStats, updateTrialSettings } from "./repository";
import { syncBotCommands } from "./commands";
import {
  getReferralSettings,
  referralStats,
  updateReferralSettings,
  validReferralRewardAmount,
} from "./referrals";
import {
  L as CL,
  STATUS_FA,
  T as CT,
  adminAlertCaption,
  adminAlertKeyboard,
  adminApprovedCaption,
  cpCode,
  cpWhen,
  expireStaleCardPayments,
  getCard,
  getCardPayment,
  getPaySettings,
  last4,
  listCards,
  mapPayment,
  parseAmount,
  toLatinDigits,
  updatePaySettings,
  userApprovedKb,
  userApprovedText,
  userRejectedKb,
  userRejectedText,
  REJECT_PRESETS,
  adminRejectedCaption,
  rejectCustomKb,
  rejectCustomText,
  rejectReasonKb,
  rejectReasonText,
  type Card,
  type CardPayment,
} from "./card-payments";
import { forcedAdminRoute, forcedAdminText, forcedMembershipEnabled } from "./forced";
import { schedulerCallback, schedulerText, settingsScreen } from "./sched-admin";
import {
  ago,
  dashboardCallback,
  dashboardText,
  dashboardScreen,
  loadSnapshot,
  CUSTOM_EXPIRED,
  K as dashKeyboard,
  parseJalali,
  keyMs,
} from "./dashboard";
import { resetRenewalFlags } from "./sched-flags";
import { CAPTION_LIMIT, TEXT_LIMIT, getThankYou, sendThankYou, updateThankYou } from "./thank-you";
import type { Language } from "./messages";
import { listUserTickets } from "./repository";
import {
  supportResolved,
  supportReply,
  supportReplyKeyboard,
  supportSavedKeyboard,
  supportPrompt,
  supportCancel,
  supportList,
  supportListKeyboard,
  supportDetail,
  supportDetailKeyboard,
  supportMessage,
  supportEscape,
  supportType,
  supportWhen,
} from "./support";

/* =====================================================================
 * ApexNet admin panel — follows the "admin walkthrough" design document.
 * Message shape:  <b>{emoji} {title}</b> / description / rows / 💡 or ⚠️ note
 * Persian digits, "٬" thousands, "٫" decimals, Jalali dates, HTML parse mode.
 * ===================================================================== */

const PAGE = 8;
/** تراکنش‌های هر صفحه در فهرست‌های تراکنش. */
const TX_PAGE = 7;
const FA_NUM = new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 0 });
const FA_DEC = new Intl.NumberFormat("fa-IR", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
const fa = (v: number) => FA_NUM.format(Math.round(v));
const money = (v: number) => `${fa(v)} تومان`;
const gbOf = (bytes: number) => `${FA_DEC.format(bytes / 1024 ** 3)} GB`;
// One decimal at/above 1GB per the design-doc unit law (section 1.4); whole MB below it.
const SERVICE_VOLUME = new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 1 });
const serviceBytes = (bytes: number) =>
  bytes >= 1024 ** 3
    ? `${SERVICE_VOLUME.format(bytes / 1024 ** 3)} گیگابایت`
    : `${SERVICE_VOLUME.format(bytes / 1024 ** 2)} مگابایت`;
const serviceVolume = (s: Service) => `${SERVICE_VOLUME.format(s.volumeGb)} گیگابایت`;
const esc = (s: string | null | undefined) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
const code = (s: string) => `<code>${esc(s)}</code>`;
const ms = (v: number) => `${fa(v)}ms`;
const isUuid = (v: string | undefined) =>
  !!v && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v);
const OPEN_T = ["open", "in_progress", "waiting_user"];

const JDATE = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  timeZone: "Asia/Tehran",
});
const JSHORT = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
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
const day = (d: Date) => JDATE.format(d);
const when = (d: Date) => `\u200F${JDATE.format(d)} - ${JTIME.format(d)}`;
const short = (d: Date) => JSHORT.format(d);
const shortWhen = (d: Date) => `\u200F${JSHORT.format(d)} - ${JTIME.format(d)}`;
const JTIME_S = new Intl.DateTimeFormat("fa-IR", {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
  timeZone: "Asia/Tehran",
});
const nowTehranTime = () => JTIME_S.format(new Date());

const BACK = "↩️ بازگشت";
const CANCEL: Btn = ["❌ انصراف", "admin:cancel"];
const HOME: Btn = ["🏠 منوی اصلی", "admin:home"];
const REFRESH = "🔄 بروزرسانی";
const RETRY = "🔄 تلاش مجدد";

export function adminTelegramIds(): Set<string> {
  return new Set(configuredAdminIds());
}
export async function isAdminId(telegramId: number | string): Promise<boolean> {
  return isActiveAdmin(telegramId);
}

/* ============ message builder ============ */

/** The RTL mark (U+200F): anchors Telegram's bidi algorithm so Persian text mixed with
 * Latin/emoji/HTML tokens never renders flipped. Confirmed placement (from the former
 * hand-written openAdminPanel welcome message): right after a leading emoji in a bold
 * title, otherwise at the very start of the line. */
const RLM = "\u200F";
/** A leading run of emoji (handles 2-codepoint flag sequences and a trailing variation
 * selector) followed by whitespace, if the string starts with one. */
const EMOJI_LEAD = /^((?:\p{Emoji}\uFE0F?)+)(\s+)/u;
/** Marks a plain line (description / row / note) once, at its very start. Idempotent so
 * callers that already prepend RLM themselves (R, RS, tip, warn) are never double-marked. */
function markLine(s: string): string {
  return s.startsWith(RLM) ? s : RLM + s;
}
/** Marks a bold title's inner text once, right after its leading emoji (or at the very
 * start when there is none) — matches the confirmed title placement. */
function markTitle(inner: string): string {
  if (inner.startsWith(RLM)) return inner;
  const lead = inner.match(EMOJI_LEAD);
  return lead ? lead[0] + RLM + inner.slice(lead[0].length) : RLM + inner;
}
const BOLD_TITLE = /^<b>([\s\S]*)<\/b>$/;
/** Build one message: bold title, description, row groups, closing note. Every line is
 * anchored with the RTL mark automatically (see markLine/markTitle) so call sites never
 * need to prepend \u200F by hand. */
function M(
  title: string,
  desc?: string,
  groups: (string | null | undefined)[][] = [],
  note?: string,
): string {
  const boldMatch = title.match(BOLD_TITLE);
  const inner = boldMatch ? boldMatch[1]! : title;
  const parts = [`<b>${markTitle(inner)}</b>`];
  if (desc) parts.push(markLine(desc));
  for (const g of groups) {
    const rows = g.filter((r): r is string => !!r).map(markLine);
    if (rows.length) parts.push(rows.join("\n"));
  }
  if (note) parts.push(markLine(note));
  return parts.join("\n\n");
}
const R = (emoji: string, label: string, value: string | number) =>
  markLine(`${emoji} ${label}: ${typeof value === "number" ? fa(value) : value}`);
const tip = (t: string) => markLine(`💡 ${t}`);
const warn = (t: string) => markLine(`⚠️ ${t}`);

export const ACCESS_DENIED = M(
  "❌ دسترسی مجاز نیست",
  "شما اجازه دسترسی به این بخش را ندارید.",
  [],
  tip("این بخش فقط برای مدیر سیستم در دسترس است."),
);

/* ============ keyboards ============ */

type Btn = [string, string];
/** Rows of buttons; each inner array is one keyboard row. */
function kb(...rows: (Btn | null | undefined)[][]): InlineKeyboard {
  const k = new InlineKeyboard();
  for (const row of rows) {
    const items = row.filter((b): b is Btn => !!b);
    if (!items.length) continue;
    for (const [l, d] of items) k.text(l, d);
    k.row();
  }
  return k;
}
const back = (to: string): Btn => [BACK, to];
const backOnly = (to: string) => kb([back(to)]);
const homeOnly = () => kb([HOME]);
const cancelOnly = () => kb([CANCEL]);
function pagerRow(base: string, page: number, total: number, size = PAGE): Btn[] {
  const row: Btn[] = [];
  if (page > 0) row.push(["◀️ قبلی", `${base}:${page - 1}`]);
  if ((page + 1) * size < total) row.push(["بعدی ▶️", `${base}:${page + 1}`]);
  return row;
}
const pages = (total: number, size = PAGE) => Math.max(1, Math.ceil(total / size));
const countRows = (total: number, page: number, size = PAGE) => [
  R("🔢", "تعداد کل", total),
  R("📄", "صفحه", `${fa(page + 1)} از ${fa(pages(total, size))}`),
];

/* ============ main reply keyboard ============ */

/** Single source for the admin reply keyboard and its text routing: label → existing
 * section callback. Order is the on-screen order, two buttons per row. */
const MAIN: [string, string][] = [
  ["🔍 جست‌وجو", "admin:search"],
  ["👤 کاربران", "admin:users"],
  ["📦 سرویس‌ها", "admin:svcs"],
  ["🛒 سفارش‌ها", "admin:ord"],
  ["💰 مالی", "admin:fin"],
  ["🖥 سرورها", "admin:srvs"],
  ["💬 پشتیبانی", "admin:spc"],
  ["🎯 تشویقی", "admin:growth"],
  ["📣 اطلاع‌رسانی", "admin:comms"],
  ["⚙️ تنظیمات", "admin:set"],
];
/** Last keyboard row, always alone and always shown: leaves the panel for the customer menu. */
const LOGOUT: [string, string] = ["🚪 خروج از پنل", "admin:logout"];
// LEGACY compatibility map removed (design-doc law 1.7): dead callbacks must not linger.

/** The admin main menu as a Telegram reply keyboard (same style as the customer menu):
 * two buttons per row, filtered by the admin's permissions.
 * Taps arrive as text and are routed through adminLabelTarget. */
export function adminMainKeyboard(admin?: AdminRecord | null): Keyboard {
  const items = MAIN.filter(([, target]) => canAccess(admin ?? null, adminRequirement(target)));
  const keyboard = new Keyboard();
  items.forEach(([label], index) => {
    keyboard.text(label);
    if (index % 2 === 1 || index === items.length - 1) keyboard.row();
  });
  return keyboard.text(LOGOUT[0]).resized();
}
/** Maps an old reply-keyboard button label to its admin callback target — kept only so an
 * admin whose Telegram client still shows a stale bubble keyboard (from before this panel
 * became fully inline) can still tap it; nothing in the panel plants that keyboard anymore. */
/** Labels that used to be top-level MAIN buttons before the growth/comms submenu reorg —
 * kept so a stale bubble keyboard from before that reorg still routes correctly. New
 * sessions never see these labels; they only ever reach the submenus. */
const RELOCATED_LABELS: [string, string][] = [
  ["🎟 تخفیف‌ها", "admin:dc"],
  ["🧪 تست رایگان", "admin:tr"],
  ["🎁 دعوت‌ها", "admin:ref"],
  ["🎉 پیام تشکر بعد از خرید", "admin:ty"],
  ["📢 اعلان‌ها", "admin:bc"],
  ["📌 عضویت اجباری", "admin:fc"],
  ["👥 مدیران", "admin:am"],
  ["🔍 جستجو", "admin:search"],
  ["📈 بازاریابی و رشد", "admin:growth"],
  ["💬 ارتباط با کاربران", "admin:comms"],
];
export function adminLabelTarget(text: string): string | null {
  const t = text.trim();
  return t === messages.en.adminManagement.menu
    ? "admin:am"
    : (([...MAIN, LOGOUT].find(([label]) => label === t) ??
        RELOCATED_LABELS.find(([label]) => label === t))?.[1] ?? null);
}

/* ============ io ============ */

const HTML = { parse_mode: "HTML" as const, link_preview_options: { is_disabled: true } };

async function say(ctx: Context, text: string, keyboard?: InlineKeyboard | Keyboard) {
  return ctx.reply(text, keyboard ? { ...HTML, reply_markup: keyboard } : HTML);
}
async function edit(ctx: Context, text: string, keyboard?: InlineKeyboard) {
  const message = ctx.callbackQuery?.message;
  if (keyboard && message && "reply_markup" in message) {
    // When the admin reached this screen from the dashboard-rooted shortcuts (admin:dash's
    // own "مالی"/"پشتیبانی"/"سرویس‌ها" quick links), rewrite that screen's own "بازگشت"
    // button to return to the dashboard instead of its normal section home — only these
    // three destinations have a dashboard shortcut pointing straight into them.
    const from =
      ctx.callbackQuery?.data?.endsWith(":dash") ||
      message.reply_markup?.inline_keyboard.some((r) =>
        r.some((b) => "callback_data" in b && b.callback_data === "admin:dash"),
      );
    if (from)
      for (const r of keyboard.inline_keyboard)
        for (const button of r) {
          if (
            "callback_data" in button &&
            ["admin:fin", "admin:sup", "admin:svcs"].includes(button.callback_data) &&
            button.text.includes("بازگشت")
          )
            button.callback_data = "admin:dash";
        }
  }
  if (message && "message_id" in message) {
    try {
      await ctx.api.editMessageText(
        message.chat.id,
        message.message_id,
        text,
        keyboard ? { ...HTML, reply_markup: keyboard } : HTML,
      );
      return;
    } catch (error) {
      if (error instanceof Error && error.message.includes("message is not modified")) return;
    }
  }
  await say(ctx, text, keyboard);
}
async function notify(
  ctx: Context,
  telegramId: string,
  text: string,
  keyboard?: InlineKeyboard,
): Promise<boolean> {
  try {
    await ctx.api.sendMessage(
      telegramId,
      text,
      keyboard ? { ...HTML, reply_markup: keyboard } : HTML,
    );
    return true;
  } catch {
    return false;
  }
}

export async function audit(
  adminId: string,
  action: string,
  targetType: string | null,
  targetId: string | null,
  details: object = {},
) {
  const { error } = await adminDb().from("apexnet_admin_audit_log").insert({
    admin_telegram_id: adminId,
    action,
    target_type: targetType,
    target_id: targetId,
    details,
  });
  if (error) logger.warn({ detail: error.message, operation: "admin_audit" }, "Audit write failed");
}

/* ============ data helpers ============ */

async function count(table: string, apply?: (q: any) => any): Promise<number> {
  let q = adminDb().from(table).select("*", { count: "exact", head: true });
  if (apply) q = apply(q);
  const r = await q;
  if (r.error) throw new Error(r.error.message);
  return r.count ?? 0;
}
async function sumTx(
  types: string[],
  since?: string,
  until?: string,
  userId?: number,
): Promise<number> {
  let q = adminDb().from("apexnet_wallet_transactions").select("amount_toman").in("type", types);
  if (since) q = q.gte("created_at", since);
  if (until) q = q.lt("created_at", until);
  if (userId) q = q.eq("user_id", userId);
  const rows = unwrap(await q.limit(100000)) as any[];
  return rows.reduce((s, r) => s + Number(r.amount_toman), 0);
}

const TEHRAN = 3.5 * 3600e3;
/** UTC ISO of Tehran midnight `offsetDays` days ago. */
function tehranMidnight(offsetDays = 0): string {
  const now = new Date(Date.now() + TEHRAN);
  now.setUTCHours(0, 0, 0, 0);
  return new Date(now.getTime() - TEHRAN - offsetDays * 864e5).toISOString();
}

/* Jalali <-> Gregorian (standard arithmetic algorithm). */
function g2j(gy: number, gm: number, gd: number): [number, number, number] {
  const gdm = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
  const gy2 = gm > 2 ? gy + 1 : gy;
  let days =
    355666 +
    365 * gy +
    Math.floor((gy2 + 3) / 4) -
    Math.floor((gy2 + 99) / 100) +
    Math.floor((gy2 + 399) / 400) +
    gd +
    gdm[gm - 1]!;
  let jy = -1595 + 33 * Math.floor(days / 12053);
  days %= 12053;
  jy += 4 * Math.floor(days / 1461);
  days %= 1461;
  if (days > 365) {
    jy += Math.floor((days - 1) / 365);
    days = (days - 1) % 365;
  }
  const jm = days < 186 ? 1 + Math.floor(days / 31) : 7 + Math.floor((days - 186) / 30);
  const jd = 1 + (days < 186 ? days % 31 : (days - 186) % 30);
  return [jy, jm, jd];
}
function j2g(jy: number, jm: number, jd: number): [number, number, number] {
  jy += 1595;
  let days =
    -355668 +
    365 * jy +
    Math.floor(jy / 33) * 8 +
    Math.floor(((jy % 33) + 3) / 4) +
    jd +
    (jm < 7 ? (jm - 1) * 31 : (jm - 7) * 30 + 186);
  let gy = 400 * Math.floor(days / 146097);
  days %= 146097;
  if (days > 36524) {
    gy += 100 * Math.floor(--days / 36524);
    days %= 36524;
    if (days >= 365) days++;
  }
  gy += 4 * Math.floor(days / 1461);
  days %= 1461;
  if (days > 365) {
    gy += Math.floor((days - 1) / 365);
    days = (days - 1) % 365;
  }
  let gd = days + 1;
  const leap = (gy % 4 === 0 && gy % 100 !== 0) || gy % 400 === 0;
  const sal = [0, 31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  let gm = 0;
  for (gm = 0; gm < 13 && gd > sal[gm]!; gm++) gd -= sal[gm]!;
  return [gy, gm, gd];
}
/** Tehran-midnight UTC ISO for a Jalali date, or null when the date does not exist. */
function jalaliStart(jy: number, jm: number, jd: number): string | null {
  if (jm < 1 || jm > 12 || jd < 1 || jd > 31) return null;
  const [gy, gm, gd] = j2g(jy, jm, jd);
  const back = g2j(gy, gm, gd);
  if (back[0] !== jy || back[1] !== jm || back[2] !== jd) return null;
  return new Date(Date.UTC(gy, gm - 1, gd) - TEHRAN).toISOString();
}
function tehranToday(): { jy: number; jm: number; jd: number; dow: number } {
  const t = new Date(Date.now() + TEHRAN);
  const [jy, jm, jd] = g2j(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate());
  return { jy, jm, jd, dow: t.getUTCDay() };
}

const toLatin = (t: string) =>
  t
    .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));

const fullName = (u: User) => esc(`${u.firstName}${u.lastName ? " " + u.lastName : ""}`);
async function findUser(id: number): Promise<User | null> {
  const row = unwrap(await adminDb().from("apexnet_users").select("*").eq("id", id).maybeSingle());
  return row ? mapUser(row) : null;
}
async function findService(id: string): Promise<Service | null> {
  const row = unwrap(
    await adminDb().from("apexnet_services").select("*").eq("id", id).maybeSingle(),
  );
  return row ? mapService(row) : null;
}
async function findServer(id: string): Promise<Server | null> {
  const row = unwrap(
    await adminDb().from("apexnet_servers").select("*").eq("id", id).maybeSingle(),
  );
  return row ? mapServer(row) : null;
}
async function names(ids: number[]): Promise<Map<number, string>> {
  const uniq = [...new Set(ids)];
  if (!uniq.length) return new Map();
  const rows = unwrap(
    await adminDb().from("apexnet_users").select("id, first_name, last_name").in("id", uniq),
  ) as any[];
  return new Map(rows.map((r) => [r.id, `${r.first_name}${r.last_name ? " " + r.last_name : ""}`]));
}

const SVC: Record<string, [string, string]> = {
  active: ["🟢", "فعال"],
  expired: ["⚪", "منقضی"],
  provisioning: ["🟡", "در حال پردازش"],
  pending: ["🟡", "منتظر"],
  failed: ["🔴", "ناموفق"],
  cancelled: ["⚪", "متوقف"],
};
const svcE = (s: string) => SVC[s]?.[0] ?? "⚪";
const svcL = (s: string) => SVC[s]?.[1] ?? s;
const TK: Record<string, [string, string]> = {
  open: ["🟢", "باز"],
  in_progress: ["🟡", "در حال بررسی"],
  waiting_user: ["🟡", "منتظر کاربر"],
  resolved: ["🟢", "حل‌شده"],
  closed: ["⚪", "بسته"],
};
const PRIO: Record<string, string> = { low: "کم", normal: "عادی", high: "زیاد", urgent: "فوری" };
const TXT: Record<string, string> = {
  deposit: "واریز",
  service_purchase: "خرید سرویس",
  service_renewal: "تمدید سرویس",
  refund: "بازگشت وجه",
  adjustment: "اصلاح مدیر",
  referral_reward: "پاداش دعوت",
};
const PAY: Record<string, [string, string]> = {
  pending: ["🟡", "در انتظار"],
  paid: ["🟢", "پرداخت‌شده"],
  failed: ["🔴", "ناموفق"],
  expired: ["⚪", "منقضی"],
  refunded: ["⚪", "بازگشتی"],
};
const srvState = (s: Server): [string, string] =>
  !s.enabled && s.healthStatus !== "healthy"
    ? s.healthStatus === "unknown"
      ? ["⚪", "بررسی نشده"]
      : ["🔴", "قطع"]
    : s.healthStatus === "healthy"
      ? ["🟢", "متصل"]
      : s.healthStatus === "unknown"
        ? ["🕐", "بررسی نشده"]
        : ["🔴", "قطع"];

async function liveTest(server: Server): Promise<{ ok: boolean; ms: number }> {
  const t0 = Date.now();
  let ok = false;
  try {
    ok = await new ThreeXUIClient(server).testConnection();
  } catch {
    ok = false;
  }
  const took = Date.now() - t0;
  const now = new Date().toISOString();
  await adminDb()
    .from("apexnet_servers")
    .update({
      health_status: ok ? "healthy" : "unavailable",
      last_health_check: now,
      updated_at: now,
    })
    .eq("id", server.id);
  return { ok, ms: took };
}

/* ============ 0. entry & dashboard ============ */

/** The console message text: the short entry page for limited admins, live status for the rest. */
async function consoleText(ctx: Context, actor: AdminRecord): Promise<string> {
  if (actor.level === "limited") {
    const t = messages[await adminLanguage(ctx)].adminManagement;
    return adminPage(t.entryTitle, t.entryTip);
  }
  const today = tehranMidnight();
  let s: [number, number, number, number, number] | null = null;
  let weekTrend = "";
  try {
    s = (await Promise.all([
      count("apexnet_servers", (q) => q.eq("health_status", "healthy")),
      count("apexnet_servers", (q) => q.eq("enabled", true).neq("health_status", "healthy")),
      count("apexnet_users", (q) => q.eq("status", "active")),
      count("apexnet_services", (q) => q.in("status", ["pending", "provisioning"])),
      sumTx(["service_purchase", "service_renewal"], today).then(Math.abs),
    ])) as [number, number, number, number, number];
    // Weekly trend sparkline (design doc 1.10): daily revenue, oldest → newest.
    const days = await Promise.all(
      [6, 5, 4, 3, 2, 1, 0].map((n) =>
        sumTx(
          ["service_purchase", "service_renewal"],
          tehranMidnight(n + 1),
          tehranMidnight(n),
        ).then(Math.abs),
      ),
    );
    weekTrend = days.some((d) => d > 0) ? sparkline(days) : "داده‌ای ثبت نشده";
  } catch (error) {
    logger.warn({ err: error, operation: "admin_home" }, "Admin console stats failed");
  }
  return s
    ? M(
        "⚙️ کنسول مدیریت ApexNet",
        "خلاصه‌ی وضعیت زنده‌ی سامانه.",
        [
          [
            `🌐 سرورهای فعال : ${fa(s[0])}`,
            `👤 کاربران فعال : ${fa(s[2])} عضو`,
            `🧾 سفارش‌های در صف : ${fa(s[3])}`,
            `💰 فروش امروز : ${fa(s[4])} تومان`,
            `📈 روند ۷ روز اخیر : ${weekTrend}`,
            s[1] === 0 ? "🟢 وضعیت کلی : کاملاً پایدار" : "🟠 وضعیت کلی : نیازمند بررسی",
          ],
        ],
        "💡 برای مدیریت، از دکمه‌های زیر استفاده کنید.",
      )
    : M(
        "⚙️ کنسول مدیریت ApexNet",
        "خلاصه‌ی وضعیت زنده‌ی سامانه.",
        [],
        "📊 دریافت آمار زنده سامانه با خطا مواجه شد. چند لحظه بعد دوباره تلاش کنید.",
      );
}

/** /admin entry: sends the console message and plants the admin reply keyboard
 * (see adminMainKeyboard), which replaces the customer keyboard until /start or logout. */
export async function openAdminPanel(ctx: Context): Promise<void> {
  const actor = await requireAdmin(ctx, "entry");
  if (!actor) return;
  await setAdminPanelOpen(actor.telegram_id, true).catch(() => undefined);
  await say(ctx, await consoleText(ctx, actor), adminMainKeyboard(actor));
}

/** Inline «بازگشت» / «منوی اصلی»: turns the inline screen back into the console message.
 * The reply keyboard is untouched by an edit; when it is not open (e.g. after /start) the
 * console is sent again so the keyboard comes back with it. */
async function backToConsole(ctx: Context): Promise<void> {
  const actor = await requireAdmin(ctx, "entry");
  if (!actor) return;
  const message = ctx.callbackQuery?.message;
  if (message && actor.panel_open) {
    await edit(ctx, await consoleText(ctx, actor));
    return;
  }
  if (message && "message_id" in message)
    await ctx.api.deleteMessage(message.chat.id, message.message_id).catch(() => undefined);
  await openAdminPanel(ctx);
}

/* ============ 2. users ============ */

async function usersHome(ctx: Context) {
  const [all, active, blocked, fresh] = await Promise.all([
    count("apexnet_users"),
    count("apexnet_users", (q) => q.eq("status", "active")),
    count("apexnet_users", (q) => q.eq("status", "blocked")),
    count("apexnet_users", (q) => q.gte("created_at", tehranMidnight(6))),
  ]);
  await edit(
    ctx,
    M(
      "👤 مدیریت کاربران",
      "جستجو، بررسی و مدیریت کاربران ربات.",
      [
        [
          R("👤", "کل کاربران", all),
          R("🟢", "فعال", active),
          R("⚪", "مسدود", blocked),
          R("🆕", "جدید ۷ روز اخیر", fresh),
        ],
      ],
      all === 0
        ? tip("هنوز کاربری در سیستم ثبت نشده است.")
        : blocked > 0
          ? tip(`${fa(blocked)} کاربر مسدود وجود دارد.`)
          : tip("هیچ کاربر مسدودی وجود ندارد."),
    ),
    kb(
      [["🔎 جستجوی کاربر", "admin:usearch"]],
      [
        ["🟢 کاربران فعال", "admin:ul:active:0"],
        ["⚪ کاربران مسدود", "admin:ul:blocked:0"],
      ],
      [["🆕 کاربران جدید", "admin:ul:new:0"]],
      [back("admin:home"), HOME],
    ),
  );
}

const USER_SEARCH = M(
  "🔎 جستجوی کاربر",
  "یکی از مشخصات زیر را ارسال کنید.",
  [
    [
      R("🆔", "شناسه تلگرام", code("123456789")),
      R("🆔", "شناسه داخلی", code("#25")),
      R("👤", "نام کاربری", "@username"),
      R("👤", "نام یا نام خانوادگی", "علی"),
    ],
  ],
  tip("ارقام فارسی هم پذیرفته می‌شوند."),
);
async function usersList(ctx: Context, filter: string, page: number) {
  let q = adminDb().from("apexnet_users").select("*", { count: "exact" });
  if (filter === "active" || filter === "blocked") q = q.eq("status", filter);
  if (filter === "new") q = q.gte("created_at", tehranMidnight(6));
  const r = await q
    .order("created_at", { ascending: false })
    .range(page * ITEM_PAGE, page * ITEM_PAGE + ITEM_PAGE - 1);
  if (r.error) throw new Error(r.error.message);
  const users = (r.data ?? []).map(mapUser);
  const total = r.count ?? 0;
  const title =
    filter === "active"
      ? "🟢 کاربران فعال"
      : filter === "blocked"
        ? "⚪ کاربران مسدود"
        : "🆕 کاربران جدید";
  const k = kb(
    ...itemGrid(
      users.map((u): Btn => [
        userItemLabel(`${u.firstName}${u.lastName ? " " + u.lastName : ""}`),
        `admin:u:${u.id}`,
      ]),
    ),
    pagerRow(`admin:ul:${filter}`, page, total, ITEM_PAGE),
    [back("admin:users")],
  );
  await edit(
    ctx,
    M(
      title,
      "فهرست کاربران بر اساس فیلتر انتخابی.",
      [countRows(total, page, ITEM_PAGE)],
      total
        ? tip("برای مشاهده پروفایل روی نام کاربر بزنید.")
        : tip("کاربری در این بخش وجود ندارد."),
    ),
    k,
  );
}

async function userDetail(ctx: Context, id: number) {
  const u = await findUser(id);
  if (!u) return edit(ctx, userNotFound(), homeOnly());
  const [active, refs] = await Promise.all([
    count("apexnet_services", (q) => q.eq("user_id", id).eq("status", "active")),
    count("apexnet_referrals", (q) => q.eq("referrer_user_id", id)),
  ]);
  const blocked = u.status === "blocked";
  await edit(
    ctx,
    adminUserProfileText({
      telegramId: u.telegramId,
      username: u.username ?? null,
      balanceToman: u.balanceToman,
      activeServices: active,
      referrals: refs,
      joined: day(u.createdAt),
      blocked,
    }),
    adminUserProfileKb(id, blocked),
  );
}
const userNotFound = () =>
  M(
    "ℹ️ کاربر پیدا نشد",
    "کاربر مورد نظر در سیستم وجود ندارد.",
    [],
    tip("شناسه کاربر را بررسی کنید."),
  );

function userActKb(u: User) {
  return kb(
    [
      ["✏️ ویرایش زبان", `admin:ulang:${u.id}`],
      ["✉️ ارسال پیام", `admin:um:${u.id}`],
    ],
    [
      u.status === "blocked"
        ? ["🔓 رفع مسدودی", `admin:uub:${u.id}`]
        : ["🚫 مسدود کردن", `admin:ub:${u.id}`],
    ],
    [back(`admin:u:${u.id}`)],
  );
}

async function userActions(ctx: Context, id: number) {
  const u = await findUser(id);
  if (!u) return edit(ctx, userNotFound(), homeOnly());
  await edit(
    ctx,
    M(
      "⚙️ عملیات کاربر",
      `عملیات مدیریتی برای ${payUserName(u)}.`,
      [
        [
          R(
            u.status === "blocked" ? "⚪" : "🟢",
            "وضعیت",
            u.status === "blocked" ? "مسدود" : "فعال",
          ),
          R("🌐", "زبان", u.language === "fa" ? "فارسی" : "English"),
        ],
      ],
      tip("مسدودسازی و رفع مسدودی نیاز به تأیید دارد."),
    ),
    userActKb(u),
  );
}

async function userServices(ctx: Context, id: number, page: number) {
  const u = await findUser(id);
  if (!u) return edit(ctx, userNotFound(), homeOnly());
  const r = await adminDb()
    .from("apexnet_services")
    .select("*", { count: "exact" })
    .eq("user_id", id)
    .order("created_at", { ascending: false })
    .range(page * ITEM_PAGE, page * ITEM_PAGE + ITEM_PAGE - 1);
  if (r.error) throw new Error(r.error.message);
  const rows = (r.data ?? []).map(mapService);
  const total = r.count ?? 0;
  await edit(
    ctx,
    M(
      "📦 سرویس‌های کاربر",
      `فهرست سرویس‌های ${payUserName(u)}.`,
      [countRows(total, page, ITEM_PAGE)],
      total ? tip("برای مشاهده جزئیات روی هر مورد بزنید.") : tip("این کاربر هنوز سرویسی ندارد."),
    ),
    kb(
      ...itemGrid(rows.map((s): Btn => [serviceItemLabel(s.publicId), `admin:s:${s.id}`])),
      pagerRow(`admin:us:${id}`, page, total, ITEM_PAGE),
      [back(`admin:u:${id}`)],
    ),
  );
}

function walletKb(id: number) {
  return kb(
    [
      ["➕ افزایش موجودی", `admin:wadd:${id}:+`],
      ["➖ کاهش موجودی", `admin:wadd:${id}:-`],
    ],
    [["🧾 تاریخچه", `admin:ut:${id}:0`]],
    [back(`admin:u:${id}`)],
  );
}

/** Menu under the wallet-adjustment receipt: open the user's profile, or return to the wallet screen. */
export function walletReceiptKb(id: number) {
  return kb([["👤 پروفایل کاربر", `admin:u:${id}`], back(`admin:uw:${id}`)]);
}

async function userWallet(ctx: Context, id: number) {
  const u = await findUser(id);
  if (!u) return edit(ctx, userNotFound(), homeOnly());
  const [dep, wd, last] = await Promise.all([
    sumTx(["deposit", "refund", "referral_reward"], undefined, undefined, id),
    sumTx(["service_purchase", "service_renewal"], undefined, undefined, id),
    adminDb()
      .from("apexnet_wallet_transactions")
      .select("*")
      .eq("user_id", id)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle(),
  ]);
  const l = (last as any).data ? mapTransaction((last as any).data) : null;
  await edit(
    ctx,
    M(
      "👛 کیف پول کاربر",
      `وضعیت مالی ${payUserName(u)}.`,
      [
        [
          R("👛", "موجودی فعلی", money(u.balanceToman)),
          R("💵", "مجموع واریز", money(dep)),
          R("💵", "مجموع برداشت", money(Math.abs(wd))),
          R("🧾", "آخرین تراکنش", l ? `${TXT[l.type] ?? l.type} · ${day(l.createdAt)}` : "ندارد"),
        ],
      ],
      tip("اصلاح موجودی در تاریخچه ثبت می‌شود."),
    ),
    walletKb(id),
  );
}

/** Short ledger label and icon per transaction type, for the one-line transaction list rows. */
const TX_SHORT: Record<string, [string, string]> = {
  deposit: ["💳", "شارژ"],
  service_purchase: ["🛒", "خرید"],
  service_renewal: ["🔄", "تمدید"],
  refund: ["↩️", "بازگشت"],
  referral_reward: ["🎁", "دعوت"],
};
const keep = (b: Btn): Btn => [KEEP_ROW + b[0], b[1]];
export const TX_NOOP = "admin:txnop";
/** «➕ ۵۰٬۰۰۰ | اصلاح | ۰۸/۲۲» — one transaction per full-width row. */
export function txRowLabel(t: { type: string; amountToman: number; createdAt: Date }): string {
  const [icon, label] =
    t.type === "adjustment"
      ? [t.amountToman < 0 ? "➖" : "➕", "اصلاح"]
      : (TX_SHORT[t.type] ?? ["🧾", TXT[t.type] ?? t.type]);
  return `${icon} ${fa(Math.abs(t.amountToman))} | ${label} | ${short(t.createdAt)}`;
}
/** Transaction list keyboard: full-width rows, «◀️ قبلی | ۱ / ۲ | بعدی ▶️», then profile (user lists) beside back. */
export function txListKb(
  rows: { id: string; type: string; amountToman: number; createdAt: Date }[],
  opts: {
    base: string;
    backTo: string;
    page: number;
    total: number;
    profileOf?: number | undefined;
  },
): InlineKeyboard {
  const n = pages(opts.total, TX_PAGE);
  const pager: Btn[] =
    n > 1
      ? [
          ["◀️ قبلی", opts.page > 0 ? `${opts.base}:${opts.page - 1}` : TX_NOOP],
          [`${fa(opts.page + 1)} / ${fa(n)}`, TX_NOOP],
          ["بعدی ▶️", opts.page + 1 < n ? `${opts.base}:${opts.page + 1}` : TX_NOOP],
        ]
      : [];
  if (pager[0]) pager[0] = keep(pager[0]);
  const bottom: Btn[] =
    opts.profileOf !== undefined
      ? [keep(["👤 پروفایل کاربر", `admin:u:${opts.profileOf}`]), back(opts.backTo)]
      : [back(opts.backTo)];
  return kb(...rows.map((t): Btn[] => [keep([txRowLabel(t), `admin:tx:${t.id}`])]), pager, bottom);
}

async function txList(
  ctx: Context,
  opts: {
    base: string;
    backTo: string;
    title: string;
    desc: string;
    page: number;
    profileOf?: number | undefined;
    apply: (q: any) => any;
  },
) {
  const r = await opts
    .apply(adminDb().from("apexnet_wallet_transactions").select("*", { count: "exact" }))
    .order("created_at", { ascending: false })
    .range(opts.page * TX_PAGE, opts.page * TX_PAGE + TX_PAGE - 1);
  if (r.error) throw new Error(r.error.message);
  const rows = (r.data ?? []).map(mapTransaction);
  const total = r.count ?? 0;
  const isGlobalLedger = opts.base === "admin:ftx";
  await edit(
    ctx,
    total
      ? M(
          opts.title,
          isGlobalLedger ? "فهرست همه‌ی تراکنش‌های مالی کاربران." : opts.desc,
          [[R("📄", "صفحه", `${fa(opts.page + 1)} از ${fa(pages(total, TX_PAGE))}`)]],
          tip(
            isGlobalLedger
              ? "برای دیدن جزئیات هر تراکنش، روی آن بزنید."
              : "برای مشاهده جزئیات روی هر مورد بزنید.",
          ),
        )
      : isGlobalLedger
        ? M(
            "ℹ️ تراکنشی ثبت نشده است",
            undefined,
            [],
            tip("با ثبت اولین تراکنش، در همین‌جا نشان داده می‌شود."),
          )
        : M(
            opts.title,
            opts.desc,
            [countRows(total, opts.page, TX_PAGE)],
            tip("تراکنشی ثبت نشده است."),
          ),
    txListKb(rows, {
      base: opts.base,
      backTo: opts.backTo,
      page: opts.page,
      total,
      profileOf: opts.profileOf,
    }),
  );
}

async function txDetail(ctx: Context, id: string) {
  const row = unwrap(
    await adminDb().from("apexnet_wallet_transactions").select("*").eq("id", id).maybeSingle(),
  );
  if (!row)
    return edit(
      ctx,
      M(
        "ℹ️ تراکنش پیدا نشد",
        "تراکنش مورد نظر در سیستم وجود ندارد.",
        [],
        tip("شناسهٔ تراکنش را بررسی کنید."),
      ),
      homeOnly(),
    );
  const t = mapTransaction(row);
  const u = await findUser(t.userId);
  let description = esc(t.description);
  if (t.referenceId && isUuid(t.referenceId)) {
    const s: any = unwrap(
      await adminDb()
        .from("apexnet_services")
        .select("public_id")
        .eq("id", t.referenceId)
        .maybeSingle(),
    );
    if (s?.public_id) description = `${TXT[t.type] ?? t.type} ${code(s.public_id)}`;
  } else if (t.referenceId === "admin") description = "اصلاح موجودی توسط مدیر";
  await edit(
    ctx,
    M(
      "🧾 جزئیات تراکنش",
      "اطلاعات کامل تراکنش.",
      [
        [
          R("🆔", "شناسه", code(t.id.slice(0, 8))),
          R("🧾", "نوع", TXT[t.type] ?? t.type),
          R("👤", "کاربر", code(`#${u?.telegramId ?? t.userId}`)),
          R("📅", "تاریخ", day(t.createdAt)),
          R("💵", "مبلغ", money(t.amountToman)),
          R("📝", "توضیحات", description || "—"),
        ],
      ],
      tip("برای بررسی سابقهٔ کامل، پروفایل کاربر را ببینید."),
    ),
    kb([["👤 اطلاعات کاربر", `admin:u:${t.userId}`]], [back("admin:ftx:0")]),
  );
}

/* ---- 🧾 تراکنش‌های کاربر: card top-ups (their own rows, so rejected ones show too) merged
 * with wallet records; the wallet deposit of an approved top-up is skipped as a duplicate. ---- */
const USER_TX_PAYMENT_STATUSES = ["pending", "approved", "rejected"];
const USER_TX_MAX_PAGE = 90;

function walletTxKind(t: { type: string; amountToman: number }): UserTxKind {
  if (t.type === "adjustment") return t.amountToman < 0 ? "admin_debit" : "admin_credit";
  if (t.type === "service_purchase") return "purchase";
  if (t.type === "service_renewal") return "renewal";
  if (t.type === "refund") return "refund";
  if (t.type === "referral_reward") return "referral";
  return "deposit";
}
function paymentTxKind(status: string): UserTxKind {
  if (status === "approved") return "topup_approved";
  if (status === "rejected") return "topup_rejected";
  return "topup_pending";
}
type TxService = {
  id: string;
  public_id: string;
  volume_gb: number;
  volume_gb_exact: number | string | null;
  duration_days: number;
};
async function txServices(ids: string[]): Promise<Map<string, TxService>> {
  const wanted = [...new Set(ids.filter((id) => isUuid(id)))];
  if (wanted.length === 0) return new Map();
  const rows: TxService[] =
    unwrap(
      await adminDb()
        .from("apexnet_services")
        .select("id, public_id, volume_gb, volume_gb_exact, duration_days")
        .in("id", wanted),
    ) ?? [];
  return new Map(rows.map((row) => [row.id, row]));
}

async function userTransactions(ctx: Context, id: number, requested: number) {
  const u = await findUser(id);
  if (!u) return edit(ctx, userNotFound(), homeOnly());
  const load = async (page: number) => {
    const upto = (page + 1) * USER_TX_PAGE - 1;
    const [pay, wal] = await Promise.all([
      adminDb()
        .from("apexnet_payments")
        .select("*", { count: "exact" })
        .eq("user_id", id)
        .eq("method", "card")
        .in("status", USER_TX_PAYMENT_STATUSES)
        .order("created_at", { ascending: false })
        .order("id")
        .range(0, upto),
      adminDb()
        .from("apexnet_wallet_transactions")
        .select("*", { count: "exact" })
        .eq("user_id", id)
        .not("idempotency_key", "like", "card:%")
        .order("created_at", { ascending: false })
        .order("id")
        .range(0, upto),
    ]);
    if (pay.error) throw new Error(pay.error.message);
    if (wal.error) throw new Error(wal.error.message);
    return { pay, wal, total: (pay.count ?? 0) + (wal.count ?? 0) };
  };
  let page = Math.min(Math.max(requested, 0), USER_TX_MAX_PAGE);
  let data = await load(page);
  const lastPage = Math.max(0, Math.ceil(data.total / USER_TX_PAGE) - 1);
  if (page > lastPage) {
    page = lastPage;
    data = await load(page);
  }
  const wallet = (data.wal.data ?? []).map(mapTransaction);
  const services = await txServices(wallet.map((t) => t.referenceId ?? ""));
  const merged: { at: number; item: UserTxItem }[] = [
    ...(data.pay.data ?? []).map(mapPayment).map((p) => ({
      at: p.createdAt.getTime(),
      item: {
        ref: `p:${p.id}`,
        kind: paymentTxKind(p.status),
        code: p.publicId,
        amountToman: p.amount,
      },
    })),
    ...wallet.map((t) => ({
      at: t.createdAt.getTime(),
      item: {
        ref: `w:${t.id}`,
        kind: walletTxKind(t),
        code: services.get(t.referenceId ?? "")?.public_id ?? walletTxCode(t.id),
        amountToman: t.amountToman,
      },
    })),
  ];
  merged.sort((x, y) => y.at - x.at);
  const items = merged
    .slice(page * USER_TX_PAGE, (page + 1) * USER_TX_PAGE)
    .map((entry) => entry.item);
  await edit(
    ctx,
    userTxListText(u.telegramId, data.total),
    userTxListKb(id, items, page, data.total),
  );
}

const userTxNotFound = () =>
  M(
    "ℹ️ تراکنش پیدا نشد",
    "تراکنش مورد نظر در سیستم وجود ندارد.",
    [],
    tip("شناسهٔ تراکنش را بررسی کنید."),
  );

async function userTransactionDetail(ctx: Context, source: string, recordId: string) {
  let userId: number;
  let detail: Omit<UserTxDetail, "telegramId">;
  let receiptPaymentId: string | null = null;
  if (source === "p") {
    const p = await getCardPayment(recordId);
    if (!p) return edit(ctx, userTxNotFound(), homeOnly());
    userId = p.userId;
    const hasReceipt = p.receiptFileId !== null && p.receiptFileId !== "";
    if (hasReceipt) receiptPaymentId = p.id;
    detail = {
      code: p.publicId,
      typeLabel: "شارژ کیف پول (کارت به کارت)",
      amountToman: p.amount,
      createdAt: cpWhen(p.createdAt),
      status:
        p.status === "approved" ? "approved" : p.status === "rejected" ? "rejected" : "pending",
      rejectReason: p.rejectReason,
      hasReceipt,
    };
  } else {
    const row = unwrap(
      await adminDb()
        .from("apexnet_wallet_transactions")
        .select("*")
        .eq("id", recordId)
        .maybeSingle(),
    );
    if (!row) return edit(ctx, userTxNotFound(), homeOnly());
    const t = mapTransaction(row);
    userId = t.userId;
    const service = (await txServices([t.referenceId ?? ""])).get(t.referenceId ?? "");
    const plan = service
      ? ` (${fa(Number(service.volume_gb_exact ?? service.volume_gb))} گیگابایت، ${fa(service.duration_days)} روز)`
      : "";
    const kind = walletTxKind(t);
    const labels: Record<UserTxKind, string> = {
      topup_approved: "شارژ کیف پول",
      topup_rejected: "شارژ کیف پول",
      topup_pending: "شارژ کیف پول",
      deposit: "شارژ کیف پول",
      admin_credit: "شارژ دستی ادمین",
      admin_debit: "کسر دستی ادمین",
      purchase: `خرید سرویس${plan}`,
      renewal: `تمدید سرویس${plan}`,
      refund: "بازگشت وجه",
      referral: "پاداش دعوت دوستان",
    };
    detail = {
      code: service?.public_id ?? walletTxCode(t.id),
      typeLabel: labels[kind],
      amountToman: t.amountToman,
      createdAt: cpWhen(t.createdAt),
      status: "success",
      rejectReason: null,
      hasReceipt: false,
    };
  }
  const u = await findUser(userId);
  await edit(
    ctx,
    userTxDetailText({ ...detail, telegramId: u?.telegramId ?? String(userId) }),
    userTxDetailKb(userId, receiptPaymentId),
  );
}

async function userReferrals(ctx: Context, id: number, page: number) {
  const u = await findUser(id);
  if (!u) return edit(ctx, userNotFound(), homeOnly());
  const r = await adminDb()
    .from("apexnet_referrals")
    .select("referred_user_id", { count: "exact" })
    .eq("referrer_user_id", id)
    .order("created_at", { ascending: false })
    .range(page * ITEM_PAGE, page * ITEM_PAGE + ITEM_PAGE - 1);
  if (r.error) throw new Error(r.error.message);
  const rows = (r.data ?? []) as any[];
  const total = r.count ?? 0;
  const nm = await names(rows.map((x) => x.referred_user_id));
  await edit(
    ctx,
    M(
      "🎁 دعوت‌های کاربر",
      `فهرست دعوت‌های ${payUserName(u)}.`,
      [countRows(total, page, ITEM_PAGE)],
      total ? undefined : tip("این کاربر هنوز کسی را دعوت نکرده است."),
    ),
    kb(
      ...itemGrid(
        rows.map((x): Btn => [
          userItemLabel(nm.get(x.referred_user_id) ?? "#" + x.referred_user_id),
          `admin:u:${x.referred_user_id}`,
        ]),
      ),
      pagerRow(`admin:ur:${id}`, page, total, ITEM_PAGE),
      [back(`admin:u:${id}`)],
    ),
  );
}

/* ============ 4. services ============ */

async function servicesHome(ctx: Context) {
  const [all, a, e, p] = await Promise.all([
    count("apexnet_services"),
    count("apexnet_services", (q) => q.eq("status", "active")),
    count("apexnet_services", (q) => q.eq("status", "expired")),
    count("apexnet_services", (q) => q.eq("status", "provisioning")),
  ]);
  await edit(
    ctx,
    M(
      "📦 مدیریت سرویس‌ها",
      "جستجو و مدیریت سرویس‌های کاربران.",
      [
        [
          R("📦", "کل سرویس‌ها", all),
          R("🟢", "فعال", a),
          R("⌛", "منقضی", e),
          R("🟡", "در حال پردازش", p),
        ],
      ],
      all === 0
        ? tip("هنوز سرویسی ثبت نشده است.")
        : p > 0
          ? tip(`${fa(p)} سرویس در انتظار پردازش است.`)
          : tip(`${fa(a)} سرویس فعال در سیستم وجود دارد.`),
    ),
    kb(
      [["🔎 جستجوی سرویس", "admin:ssearch"]],
      [
        ["🟢 فعال", "admin:sl:active:0"],
        ["⌛ منقضی", "admin:sl:expired:0"],
      ],
      [["🟡 در حال پردازش", "admin:sl:provisioning:0"]],
      [back("admin:home"), HOME],
    ),
  );
}

/** Search by public id (AX-NNNNNN): the service/order, and with access the payment or support request. */
async function publicIdHits(publicId: string, finance: boolean, support: boolean): Promise<Btn[]> {
  const out: Btn[] = [];
  const db = adminDb() as any;
  for (const r of unwrap(
    await db.from("apexnet_services").select("*").eq("public_id", publicId).limit(1),
  ) as any[]) {
    const sv = mapService(r);
    out.push(
      [serviceItemLabel(sv.publicId), `admin:s:${sv.id}`],
      [orderItemLabel(sv.publicId, sv.status), `admin:o:${sv.id}`],
    );
  }
  if (finance) {
    for (const r of unwrap(
      await db
        .from("apexnet_payments")
        .select("id, status, method, provider_reference, public_id")
        .eq("public_id", publicId)
        .limit(1),
    ) as any[]) {
      if (r.method === "card")
        out.push([paymentListLabel(r.status, r.public_id), `admin:pay:${r.id}`]);
      else if (isUuid(r.provider_reference ?? undefined))
        out.push([
          `💳 | ${r.public_id} | ${PAY[r.status]?.[0] ?? "⚪"}`,
          `admin:o:${r.provider_reference}`,
        ]);
    }
  }
  if (support) {
    for (const r of unwrap(
      await db
        .from("apexnet_support_tickets")
        .select("id, public_id")
        .eq("public_id", publicId)
        .limit(1),
    ) as any[]) {
      out.push([`🎫 | ${r.public_id}`, `admin:t:${r.id}`]);
    }
  }
  return out;
}

const SERVICE_SEARCH = M(
  "🔎 جستجوی سرویس",
  "یکی از مشخصات زیر را ارسال کنید.",
  [
    [
      R("🆔", "شناسه سرویس، سفارش، پرداخت یا درخواست", code("AX-456566")),
      R("🆔", "UUID کامل یا ۸ کاراکتر اول", code("3f2a9c1e")),
      R("📧", "ایمیل کلاینت", code("user@apex")),
    ],
  ],
  tip("شناسه را می‌توان با حروف کوچک، بدون خط تیره یا فقط با عدد هم فرستاد (مثلاً ax456566)."),
);

async function servicesList(
  ctx: Context,
  status: string,
  page: number,
  base = `admin:sl:${status}`,
  backTo = "admin:svcs",
  serverId?: string,
) {
  let q = adminDb().from("apexnet_services").select("*", { count: "exact" });
  if (status === "processing") q = q.in("status", ["pending", "provisioning"]);
  else if (status !== "all") q = q.eq("status", status);
  if (serverId) q = q.eq("server_id", serverId);
  const r = await q
    .order("created_at", { ascending: false })
    .range(page * ITEM_PAGE, page * ITEM_PAGE + ITEM_PAGE - 1);
  if (r.error) throw new Error(r.error.message);
  const rows = (r.data ?? []).map(mapService);
  const total = r.count ?? 0;
  const title =
    status === "all"
      ? "📦 سرویس‌های سرور"
      : `${svcE(status)} سرویس‌های ${status === "active" ? "فعال" : status === "expired" ? "منقضی" : "در حال پردازش"}`;
  await edit(
    ctx,
    M(
      title,
      serverId ? "فهرست سرویس‌های ثبت‌شده روی این سرور." : "فهرست سرویس‌ها بر اساس وضعیت.",
      [countRows(total, page, ITEM_PAGE)],
      total ? tip("برای مشاهده جزئیات روی هر سرویس بزنید.") : tip("سرویسی در این بخش وجود ندارد."),
    ),
    kb(
      ...itemGrid(rows.map((s): Btn => [serviceItemLabel(s.publicId), `admin:s:${s.id}`])),
      pagerRow(base, page, total, ITEM_PAGE),
      [back(backTo)],
    ),
  );
}

const serviceNotFound = () =>
  M(
    "ℹ️ سرویس پیدا نشد",
    "سرویس مورد نظر در سیستم وجود ندارد.",
    [],
    tip("شناسه سرویس را بررسی کنید."),
  );

function serviceKb(id: string) {
  return kb(
    [
      ["👤 اطلاعات کاربر", `admin:su:${id}`],
      ["📶 مصرف", `admin:susage:${id}`],
    ],
    [
      ["🔗 وضعیت 3X-UI", `admin:s3x:${id}`],
      ["🔄 همگام‌سازی", `admin:ssync:${id}`],
    ],
    [["🔗 ارسال دوباره لینک اشتراک", `admin:sresend:${id}`]],
    [["⚙️ عملیات سرویس", `admin:sact:${id}`]],
    [back("admin:svcs")],
  );
}

async function serviceDetail(ctx: Context, id: string) {
  const s = await findService(id);
  if (!s) return edit(ctx, serviceNotFound(), homeOnly());
  const [u, srv] = await Promise.all([findUser(s.userId), findServer(s.serverId)]);
  await edit(ctx, serviceDetailText(s, u, srv), serviceKb(id));
}

export function serviceDetailText(
  s: Service,
  u: User | null,
  srv: Server | null,
  now = Date.now(),
): string {
  const total = s.volumeGb * 1024 ** 3;
  const left = Math.max(0, Math.ceil((s.expiresAt.getTime() - now) / 864e5));
  return M("📦 جزئیات سرویس", "اطلاعات کامل و وضعیت این سرویس.", [
    [
      R("🆔", "شناسه", code(s.publicId)),
      R("👤", "کاربر", u ? payUserName(u) : `#${s.userId}`),
      R("🖥", "سرور", srv ? `${esc(srv.flag)} ${esc(srv.name)}` : "—"),
      R(svcE(s.status), "وضعیت", svcL(s.status)),
    ],
    [
      R("📶", "حجم کل", serviceVolume(s)),
      R("📉", "مصرف‌شده", serviceBytes(s.usedBytes)),
      R("📈", "باقی‌مانده", serviceBytes(Math.max(0, total - s.usedBytes))),
    ],
    [
      R("📅", "شروع", day(s.createdAt)),
      R("⏳", "پایان", day(s.expiresAt)),
      R("🕒", "مانده", `${fa(left)} روز`),
    ],
    [
      R("🔄", "آخرین همگام‌سازی", when(s.updatedAt)),
      s.provisioningError ? R("🔴", "خطا", esc(s.provisioningError)) : null,
    ],
  ]);
}

export function serviceOperationsText(s: Service, u: User | null): string {
  const busy = s.status === "provisioning" || s.status === "pending";
  return M(
    "⚙️ عملیات سرویس",
    "مدیریت سریع این سرویس.",
    [
      [
        R("🆔", "شناسه", code(s.publicId)),
        R(svcE(s.status), "وضعیت", svcL(s.status)),
        R("👤", "کاربر", u ? payUserName(u) : `#${s.userId}`),
        R("📶", "حجم", serviceVolume(s)),
        R("📅", "شروع", day(s.createdAt)),
        R("⏳", "انقضا", day(s.expiresAt)),
      ],
    ],
    tip(
      busy
        ? "سرویس در حال پردازش است؛ از بخش سفارش‌ها می‌توانید آن را لغو کنید."
        : "توقف و حذف نیاز به تأیید دارد.",
    ),
  );
}

export function serviceUsageText(s: Service, used: number, expiresAt: Date): string {
  const total = s.volumeGb * 1024 ** 3;
  const percent = total > 0 ? Math.min(100, Math.max(0, Math.round((used / total) * 100))) : 0;
  const filled = Math.round(percent / 10);
  const bar = `${"█".repeat(filled)}${"░".repeat(10 - filled)} ${fa(percent)}٪`;
  return M(
    "📶 مصرف سرویس",
    "مصرف زنده این سرویس از 3X-UI.",
    [
      [
        R("🆔", "شناسه", code(s.publicId)),
        R("📦", "حجم کل", serviceVolume(s)),
        R("📉", "مصرف‌شده", serviceBytes(used)),
        R("📈", "باقی‌مانده", serviceBytes(Math.max(0, total - used))),
        R("⏳", "پایان", day(expiresAt)),
      ],
      [bar],
    ],
    tip("اطلاعات پس از این بررسی در دیتابیس بروزرسانی شد."),
  );
}

async function serviceClient(id: string) {
  const s = await findService(id);
  if (!s) return null;
  const srv = await findServer(s.serverId);
  return { s, srv, client: srv ? new ThreeXUIClient(srv) : null };
}

const connFail = (retry: string, serverId: string | null, backTo: string) => ({
  text: M(
    "❌ اتصال برقرار نشد",
    "ارتباط با پنل 3X-UI برقرار نشد.",
    [],
    tip("آدرس و وضعیت سرور را بررسی کنید."),
  ),
  keyboard: kb(
    [[RETRY, retry], serverId ? ["🩺 سلامت سرور", `admin:xtest:${serverId}`] : null],
    [back(backTo)],
  ),
});

export function actionsKb(id: string, status: string) {
  if (status === "provisioning" || status === "pending")
    return kb([[`${KEEP_ROW}↩️ بازگشت`, `admin:s:${id}`]]);
  return kb(
    ["active", "expired"].includes(status)
      ? [
          [`${KEEP_ROW}⏸ توقف سرویس`, `admin:sstop:${id}`],
          ["♻️ تمدید سرویس", `admin:sren:${id}`],
        ]
      : [],
    [
      [`${KEEP_ROW}🗑 حذف سرویس`, `admin:sdel:${id}`],
      ["↩️ بازگشت", `admin:s:${id}`],
    ],
  );
}

/* ============ 5. servers ============ */

async function serversHome(ctx: Context) {
  const [all, on, healthy] = await Promise.all([
    count("apexnet_servers"),
    count("apexnet_servers", (q) => q.eq("enabled", true)),
    count("apexnet_servers", (q) => q.eq("health_status", "healthy")),
  ]);
  const bad = Math.max(0, all - healthy);
  await edit(
    ctx,
    M(
      "🖥️ مدیریت سرورها",
      "مدیریت، مانیتورینگ و همگام‌سازی سرورهای 3X-UI.",
      [
        [
          R("🖥️", "کل سرورها", all),
          R("🟢", "فعال برای فروش", on),
          R("🟢", "متصل", healthy),
          R("🔴", "نیازمند بررسی", bad),
        ],
      ],
      all === 0
        ? tip("هنوز سروری ثبت نشده است؛ از «➕ افزودن سرور» استفاده کنید.")
        : bad > 0
          ? warn(`${fa(bad)} سرور نیازمند بررسی است.`)
          : on === 0
            ? tip("هیچ سروری برای فروش فعال نیست.")
            : tip("همه سرورها متصل هستند."),
    ),
    kb(
      [
        ["🖥️ لیست سرورها", "admin:srvl"],
        ["➕ افزودن سرور", "admin:srvadd"],
      ],
      [
        ["🩺 سلامت سرورها", "admin:srvh"],
        ["🔄 همگام‌سازی", "admin:srvsync"],
      ],
      [back("admin:home"), HOME],
    ),
  );
}

async function serversList(ctx: Context, page = 0) {
  const r = await adminDb()
    .from("apexnet_servers")
    .select("*", { count: "exact" })
    .order("name")
    .range(page * PAGE, page * PAGE + PAGE - 1);
  if (r.error) throw new Error(r.error.message);
  const rows = (r.data ?? []).map(mapServer);
  const total = r.count ?? 0;
  const lines = rows.map((s) => {
    const [e, l] = s.enabled ? srvState(s) : ["⚪", "غیرفعال"];
    return R(e, `${esc(s.flag)} ${esc(s.name)}`, l);
  });
  const anyDown = rows.some((s) => s.healthStatus !== "healthy" && s.healthStatus !== "unknown");
  await edit(
    ctx,
    M(
      "🖥️ لیست سرورها",
      "فهرست سرورهای 3X-UI و وضعیت اتصال آن‌ها.",
      [lines, countRows(total, page)],
      !rows.length
        ? tip("هنوز سروری ثبت نشده است.")
        : anyDown
          ? warn("سرورهای قطع را بررسی کنید.")
          : tip("برای مشاهده جزئیات روی هر سرور بزنید."),
    ),
    kb(
      ...rows.map((s): Btn[] => [
        [`${s.enabled ? srvState(s)[0] : "⚪"} ${s.flag} ${s.name}`, `admin:srv:${s.id}`],
      ]),
      pagerRow("admin:srvl", page, total),
      [back("admin:srvs")],
    ),
  );
}

function serverKb(id: string) {
  return kb(
    [
      ["👥 کاربران", `admin:srvu:${id}`],
      ["📦 سرویس‌ها", `admin:srvsv:${id}:0`],
    ],
    [
      ["🖥 پنل 3X-UI", `admin:x:${id}`],
      ["🩺 سلامت", `admin:xtest:${id}`],
    ],
    [["⚙️ تنظیمات سرور", `admin:srva:${id}`]],
    [back("admin:srvl")],
  );
}
const serverNotFound = () =>
  M(
    "ℹ️ سرور پیدا نشد",
    "سرور مورد نظر در سیستم وجود ندارد.",
    [],
    tip("ممکن است سرور حذف شده باشد."),
  );

/** Server-info screen: grouped blocks (status+price / stats / subscription / last check), «لوکیشن» wording, گیگابایت units, no subscription link. */
export type ServerDetailStats = { users: number; active: number; usedBytes: number };
export function serverDetailView(s: Server, st: ServerDetailStats): [string, InlineKeyboard] {
  const connOk = s.healthStatus === "healthy",
    connUnknown = s.healthStatus === "unknown";
  const conn = connOk ? "🟢 سالم" : connUnknown ? "⚪ بررسی نشده" : "🔴 قطع";
  const subOk = !!s.subPort && s.subHealthStatus === "healthy";
  const sub = !s.subPort
    ? "🔴 ثبت نشده"
    : subOk
      ? "🟢 فعال و ثبت‌شده"
      : s.subHealthStatus === "unavailable"
        ? "🟡 ثبت‌شده، ولی غیرفعال"
        : "⚪ بررسی نشده";
  const note =
    !connOk && !connUnknown
      ? "⚠️ اتصال سرور قطع است."
      : connUnknown
        ? tip("اتصال این سرور هنوز بررسی نشده است؛ از «🩺 سلامت» استفاده کنید.")
        : !subOk
          ? "⚠️ اشتراک این سرور مشکل دارد. از «⚙️ تنظیمات سرور» بررسی کنید."
          : !s.enabled
            ? "⚪ فروش این سرور غیرفعال است."
            : tip("سرور سالم است و آماده فروش.");
  const text = M(
    `<b>${esc(s.flag)} ${esc(s.name)}</b>`,
    "اطلاعات و وضعیت سرور.",
    [
      [
        `📍 لوکیشن: ${esc(s.location)}`,
        `🔌 اتصال 3X-UI: ${conn}`,
        `🛒 فروش: ${s.enabled ? "🟢 فعال" : "🔴 غیرفعال"}`,
        `💵 قیمت: ${fa(s.pricePerGbDayToman)} تومان / گیگابایت / روز`,
      ],
      [
        `👥 کاربران: ${fa(st.users)}`,
        `📦 سرویس‌های فعال: ${fa(st.active)}`,
        `📊 مصرف: ${FA_DEC.format(st.usedBytes / 1024 ** 3)} گیگابایت`,
      ],
      [`📡 اشتراک: ${sub}`],
      [`🕒 آخرین بررسی: ${s.lastHealthCheck ? when(s.lastHealthCheck) : "هرگز"}`],
    ],
    note,
  );
  return [text, serverKb(s.id)];
}

async function serverDetail(ctx: Context, id: string) {
  const s = await findServer(id);
  if (!s) return edit(ctx, serverNotFound(), homeOnly());
  const svc = unwrap(
    await adminDb()
      .from("apexnet_services")
      .select("user_id, status, used_bytes")
      .eq("server_id", id)
      .limit(100000),
  ) as any[];
  const [text, keyboard] = serverDetailView(s, {
    users: new Set(svc.map((r) => r.user_id)).size,
    active: svc.filter((r) => r.status === "active").length,
    usedBytes: svc.reduce((a, r) => a + Number(r.used_bytes), 0),
  });
  await edit(ctx, text, keyboard);
}

function settingsKb(s: Server) {
  return serverSettingsView(s)[1];
}

async function serverSettings(ctx: Context, id: string) {
  const s = await findServer(id);
  if (!s) return edit(ctx, serverNotFound(), homeOnly());
  const mid = ctx.callbackQuery?.message?.message_id;
  if (mid) await showServerSettings(ctx, s, mid);
}

const serverSettingsDependencies = {
  findServer,
  findUser,
  audit,
  update: async (id: string, patch: Record<string, string | number | boolean>) => {
    const row = unwrap(
      await adminDb()
        .from("apexnet_servers")
        .update({ ...patch, updated_at: new Date().toISOString() })
        .eq("id", id)
        .select("*")
        .maybeSingle(),
    );
    return row ? mapServer(row) : null;
  },
};

async function xOverview(ctx: Context, id: string, kind: "i" | "c" | "t") {
  const s = await findServer(id);
  if (!s) return edit(ctx, serverNotFound(), homeOnly());
  await edit(ctx, M("⏳ در حال دریافت اطلاعات از 3X-UI", `سرور ${esc(s.name)}`));
  try {
    const o = await new ThreeXUIClient(s).overview();
    const k = kb([["🔄 همگام‌سازی", `admin:x${kind}:${id}`]], [back(`admin:x:${id}`)]);
    if (kind === "i") {
      const lines = o.inboundList.map((x) =>
        R(
          x.enabled ? "🟢" : "⚪",
          `${code("#" + x.id)} ${esc(x.remark || "بدون نام")}`,
          `پورت ${fa(x.port)}`,
        ),
      );
      return edit(
        ctx,
        M(
          "📡 Inbounds",
          `فهرست Inboundهای سرور ${esc(s.name)}.`,
          [lines],
          !lines.length
            ? tip("هیچ Inboundی در پنل ثبت نشده است.")
            : o.configuredFound
              ? tip(`Inbound فروش ${code("#" + s.inboundId)} در پنل وجود دارد.`)
              : warn(`Inbound فروش ${code("#" + s.inboundId)} در پنل پیدا نشد.`),
        ),
        k,
      );
    }
    if (kind === "c") {
      return edit(
        ctx,
        M("👤 Clients", `کلاینت‌های سرور ${esc(s.name)}.`, [
          [
            R("🔢", "کل کلاینت‌ها", o.clientsTotal),
            R("🟢", "فعال", o.clientsActive),
            R("⚪", "غیرفعال", o.clientsTotal - o.clientsActive),
          ],
        ]),
        k,
      );
    }
    return edit(
      ctx,
      M("📶 Traffic", `ترافیک سرور ${esc(s.name)}.`, [
        [
          R("⬆️", "آپلود", gbOf(o.upBytes)),
          R("⬇️", "دانلود", gbOf(o.downBytes)),
          R("📶", "مجموع", gbOf(o.upBytes + o.downBytes)),
        ],
      ]),
      k,
    );
  } catch (error) {
    logger.warn(
      { err: error, serverId: id, operation: "admin_x_overview" },
      "3X-UI overview failed",
    );
    const f = connFail(`admin:x${kind}:${id}`, id, `admin:x:${id}`);
    await edit(ctx, f.text, f.keyboard);
  }
}

type SubInput = {
  sub_domain: string | null;
  sub_port: number;
  sub_path: string;
  sub_use_tls: boolean;
};
/** Validates the four subscription lines (domain, port, path, TLS); shared by the add-server form and the legacy settings input. */
export function parseSubscriptionLines(
  lines: readonly string[],
): { ok: true; value: SubInput } | { ok: false; error: string } {
  const [domRaw, portRaw, pathRaw, tlsRaw] = lines.map((l) => toLatin(l.trim())) as [
    string,
    string,
    string,
    string,
  ];
  const dom =
    domRaw === "-"
      ? ""
      : domRaw
          .replace(/^https?:\/\//i, "")
          .replace(/\/.*$/, "")
          .toLowerCase();
  if (dom && !/^[a-z0-9.-]+$/.test(dom)) return { ok: false, error: "دامنه اشتراک نامعتبر است." };
  const port = Number(portRaw);
  if (!Number.isInteger(port) || port < 1 || port > 65535)
    return { ok: false, error: "پورت باید عددی بین ۱ تا ۶۵۵۳۵ باشد." };
  const path = pathRaw.replace(/^\/+|\/+$/g, "");
  if (!/^[A-Za-z0-9._~\/-]{1,100}$/.test(path))
    return { ok: false, error: "مسیر اشتراک نامعتبر است." };
  const t = tlsRaw.toLowerCase();
  const tls = ["بله", "yes", "true", "1", "https", "on"].includes(t)
    ? true
    : ["خیر", "no", "false", "0", "http", "off"].includes(t)
      ? false
      : null;
  if (tls === null) return { ok: false, error: "TLS باید «بله» یا «خیر» باشد." };
  return {
    ok: true,
    value: { sub_domain: dom || null, sub_port: port, sub_path: path, sub_use_tls: tls },
  };
}

/* ---------- add-server wizard (9 steps, one edited message) ---------- */
/** Draft kept in chat state; the password is stored only encrypted (pw). */
export type SrvDraft = {
  name?: string;
  location?: string;
  flag?: string;
  url?: string;
  user?: string;
  pw?: string;
  sub?: string;
  inbound?: string;
  price?: number;
};
/** Fixed subscription port/path/TLS; the domain comes from step 7 ("-" = panel domain), all run through the old parser. */
export const SRV_FIXED_SUB = ["-", "2096", "sub", "بله"] as const;
export const srvSubLines = (d: SrvDraft) => [
  d.sub || "-",
  SRV_FIXED_SUB[1],
  SRV_FIXED_SUB[2],
  SRV_FIXED_SUB[3],
];
const SRV_STEPS = 9;
const SRV_REVIEW = 10;
const srvPack = (d: SrvDraft) => encodeURIComponent(JSON.stringify(d));
function srvUnpack(raw: string): SrvDraft | null {
  try {
    const r = JSON.parse(decodeURIComponent(raw));
    return r && typeof r === "object" ? (r as SrvDraft) : null;
  } catch {
    return null;
  }
}
/** Parses `admin:srvw:<step 1-10>:<messageId>:<draft>` (step 10 = final review). */
export function srvWizardState(
  state: string | null | undefined,
): { step: number; mid: number; draft: SrvDraft } | null {
  const m = state?.match(/^admin:srvw:(10|[1-9]):(\d+):(.*)$/);
  if (!m) return null;
  const draft = srvUnpack(m[3]!);
  return draft ? { step: Number(m[1]), mid: Number(m[2]), draft } : null;
}
const SRV_STEP_DEF: {
  key: keyof SrvDraft;
  emoji: string;
  title: string;
  text: string;
  label: string;
  hint: string;
}[] = [
  {
    key: "name",
    emoji: "🖥",
    title: "نام سرور",
    text: "نام سرور را برای شناسایی بفرستید.",
    label: "نام سرور",
    hint: `مثال: ${code("Germany-01")}`,
  },
  {
    key: "location",
    emoji: "📍",
    title: "لوکیشن سرور",
    text: "شهر یا کشور سرور را بفرستید.",
    label: "لوکیشن",
    hint: `مثال: ${code("Frankfurt")}`,
  },
  {
    key: "flag",
    emoji: "🏳️",
    title: "پرچم",
    text: "ایموجی پرچم کشور را بفرستید.",
    label: "پرچم",
    hint: "مثال: 🇩🇪",
  },
  {
    key: "url",
    emoji: "🌐",
    title: "آدرس پنل",
    text: "آدرس کامل پنل 3X-UI را همراه با پورت بفرستید.",
    label: "آدرس پنل",
    hint: `مثال: ${code("https://panel.example.com:2053")}`,
  },
  {
    key: "user",
    emoji: "👤",
    title: "نام کاربری پنل",
    text: "نام کاربری ورود به پنل را بفرستید.",
    label: "نام کاربری",
    hint: `مثال: ${code("admin")}`,
  },
  {
    key: "pw",
    emoji: "🔑",
    title: "رمز پنل",
    text: "رمز ورود به پنل را بفرستید.",
    label: "رمز پنل",
    hint: "رمز رمزگذاری می‌شود و پیام شما بلافاصله پاک خواهد شد.",
  },
  {
    key: "sub",
    emoji: "🔗",
    title: "دامنه اشتراک",
    text: "دامنه لینک اشتراک را بفرستید.",
    label: "دامنه اشتراک",
    hint: `مثال: ${code("sub.example.com")}`,
  },
  {
    key: "inbound",
    emoji: "🔢",
    title: "شماره ورودی (Inbound)",
    text: "شماره Inbound مورد نظر در پنل را بفرستید.",
    label: "شماره ورودی",
    hint: `مثال: ${code("1")}`,
  },
  {
    key: "price",
    emoji: "💵",
    title: "قیمت",
    text: "قیمت هر گیگابایت در روز را به تومان بفرستید.",
    label: "قیمت",
    hint: `مثال: ${code("150")}`,
  },
];
const srvLoc = (d: SrvDraft) => esc(`${d.location ?? ""}${d.flag ? ` ${d.flag}` : ""}`);
const srvHost = (url?: string) => {
  try {
    return new URL(normalizePanelUrl(url ?? "")).hostname;
  } catch {
    return "";
  }
};
const srvSubHost = (d: SrvDraft) => (!d.sub || d.sub === "-" ? srvHost(d.url) : d.sub);
const SRV_CANCEL: Btn = ["❌ انصراف", "admin:srvwx"];
const SRV_BACK_TO_LIST: Btn = ["↩️ بازگشت", "admin:srvs"];
/** Current value shown in the hint when the admin returned via «ویرایش» (password never shown). */
function srvCurrent(step: number, d: SrvDraft): string | null {
  const def = SRV_STEP_DEF[step - 1]!;
  const v = d[def.key];
  if (v === undefined || v === "") return null;
  if (def.key === "pw") return "رمز قبلی ثبت شده است؛ برای حفظ آن همان رمز را دوباره بفرستید.";
  return `مقدار فعلی: ${code(def.key === "sub" && v === "-" ? "همان دامنه پنل" : String(v))} — همین را دوباره بفرستید یا مقدار جدید بدهید.`;
}
export function srvStepView(step: number, d: SrvDraft): [string, InlineKeyboard] {
  const def = SRV_STEP_DEF[step - 1]!;
  const rows = [`🧭 مرحله: ${fa(step)} از ${fa(SRV_STEPS)}`];
  if (step === 1) rows.push("🖥 نام سرور: انتخاب نشده");
  else {
    rows.push(`🖥 نام سرور: ${esc(d.name)}`);
    rows.push(
      step === 2
        ? "📍 لوکیشن: انتخاب نشده"
        : `📍 لوکیشن: ${step >= 4 ? srvLoc(d) : esc(d.location)}`,
    );
    if (step >= 3) rows.push(`${def.emoji} ${def.label}: انتخاب نشده`);
  }
  const text = [
    `<b>${def.emoji} ${def.title}</b>`,
    def.text,
    rows.join("\n"),
    `💡 ${srvCurrent(step, d) ?? def.hint}`,
  ].join("\n\n");
  const nav: Btn[] = [["⬅️ قبلی", "admin:srvwb"], SRV_CANCEL];
  return [
    text,
    step === 1
      ? kb([SRV_CANCEL])
      : step === 7
        ? kb([["🌐 همان دامنه پنل", "admin:srvwd"]], nav)
        : kb(nav),
  ];
}
export function srvConfirmView(d: SrvDraft): [string, InlineKeyboard] {
  const text = [
    "<b>✅ بررسی نهایی</b>",
    "اطلاعات سرور را بررسی و تأیید کنید.",
    [
      `🖥 نام سرور: ${esc(d.name)}`,
      `📍 لوکیشن: ${srvLoc(d)}`,
      `🌐 آدرس پنل: ${code(d.url ?? "")}`,
      `👤 نام کاربری: ${esc(d.user)}`,
      "🔑 رمز پنل: ••••••••",
      `🔗 دامنه اشتراک: ${code(srvSubHost(d))}`,
      `🔢 شماره ورودی: ${esc(d.inbound)}`,
      `💵 قیمت: ${fa(d.price ?? 0)} تومان / گیگابایت / روز`,
      `📡 لینک اشتراک: ${code(`${srvSubHost(d)}:2096/sub`)}`,
      "🔒 رمزنگاری: بله",
    ].join("\n"),
    "💡 مقدارهای ثابت (پورت، مسیر، رمزنگاری) را بعداً از «⚙️ تنظیمات سرور» می‌توانید تغییر دهید.",
  ].join("\n\n");
  return [text, kb([["✅ ثبت سرور", "admin:srvwok"]], [["✏️ ویرایش", "admin:srvwe"], SRV_CANCEL])];
}
/** Edits the wizard message (or sends one) and stores the position. */
async function srvGo(ctx: Context, userId: number, step: number, d: SrvDraft, mid: number) {
  const [text, keyboard] = step === SRV_REVIEW ? srvConfirmView(d) : srvStepView(step, d);
  const shown = await dcShow(ctx, mid, text, keyboard);
  await setChatState(userId, `admin:srvw:${step}:${shown}:${srvPack(d)}`);
}
/** Validates one typed answer; returns the warning text when invalid. */
export async function srvAccept(step: number, raw: string, d: SrvDraft): Promise<string | null> {
  const t = raw.trim();
  if (!t) return "⚠️ مقدار خالی است.";
  switch (step) {
    case 1:
      d.name = t.slice(0, 80);
      return null;
    case 2:
      d.location = t.slice(0, 80);
      return null;
    case 3:
      if (!/[\u{1F1E6}-\u{1F1FF}]{2}/u.test(t)) return "⚠️ ایموجی پرچم بفرستید.";
      d.flag = t.slice(0, 12);
      return null;
    case 4: {
      if (!/^https?:\/\//i.test(t)) return "⚠️ آدرس باید با http یا https شروع شود.";
      let p: URL;
      try {
        p = new URL(normalizePanelUrl(t));
      } catch {
        return "⚠️ آدرس پنل نامعتبر است.";
      }
      if (p.username || p.password || p.search || p.hash)
        return "⚠️ آدرس پنل نباید شامل رمز یا پارامتر باشد.";
      d.url = p.toString().replace(/\/$/, "");
      return null;
    }
    case 5:
      d.user = t.slice(0, 160);
      return null;
    case 6:
      d.pw = await encryptSecret(raw.trim());
      return null;
    case 7: {
      const v = toLatin(t)
        .replace(/^https?:\/\//i, "")
        .replace(/\/+$/, "")
        .toLowerCase();
      if (!/^(?=.{1,253}$)([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(v))
        return "⚠️ دامنه معتبر بفرستید.";
      d.sub = v;
      return null;
    }
    case 8: {
      const v = toLatin(t);
      if (!/^\d{1,10}$/.test(v)) return "⚠️ فقط عدد بفرستید.";
      d.inbound = v;
      return null;
    }
    case 9: {
      const v = toLatin(t).replace(/[,،٬\s]/g, "");
      if (!/^\d{1,9}$/.test(v) || Number(v) < 1) return "⚠️ فقط عدد بفرستید.";
      d.price = Number(v);
      return null;
    }
  }
  return null;
}
async function srvWarn(ctx: Context, text: string) {
  const m = await say(ctx, text).catch(() => null);
  if (!m || !ctx.chat) return;
  // Awaited (not a detached timer) so the worker stays alive until the warning is removed.
  await new Promise((r) => setTimeout(r, 4000));
  await ctx.api.deleteMessage(ctx.chat.id, m.message_id).catch(() => undefined);
}
async function srvWizardText(
  ctx: Context,
  admin: User,
  state: string,
  text: string,
): Promise<boolean> {
  const s = srvWizardState(state);
  if (!s) return false;
  const del = () =>
    ctx.message
      ? ctx.api.deleteMessage(ctx.chat!.id, ctx.message.message_id).catch(() => undefined)
      : undefined;
  if (s.step === 6) await del();
  if (s.step === SRV_REVIEW) {
    await del();
    await srvWarn(ctx, "ℹ️ از دکمه‌های زیر پیام استفاده کنید.");
    return true;
  }
  const warning = await srvAccept(s.step, text, s.draft);
  if (warning) {
    if (s.step !== 6) await del();
    await srvWarn(ctx, warning);
    return true;
  }
  if (s.step !== 6) await del();
  await srvGo(ctx, admin.id, s.step + 1, s.draft, s.mid);
  return true;
}
/** Quick one-line add: `name | location | flag | url | user | pw | sub | inbound | price`,
 * validated field-by-field with the exact same rules as the step wizard (srvAccept),
 * then handed to the same review/confirm/save screen (srvConfirmView / srvSave). */
async function srvQuickText(
  ctx: Context,
  admin: User,
  mid: number,
  text: string,
): Promise<boolean> {
  const del = () =>
    ctx.message
      ? ctx.api.deleteMessage(ctx.chat!.id, ctx.message.message_id).catch(() => undefined)
      : undefined;
  const parts = text.split("|").map((p) => p.trim());
  if (parts.length !== 9) {
    await del();
    await srvWarn(
      ctx,
      `⚠️ تعداد فیلدها نادرست است (${fa(parts.length)} از ۹ فیلد). ${SRV_QUICK_FIELDS}`,
    );
    return true;
  }
  const draft: SrvDraft = {};
  for (let step = 1; step <= SRV_STEPS; step++) {
    const warning = await srvAccept(step, parts[step - 1]!, draft);
    if (warning) {
      await del();
      await srvWarn(ctx, `${warning} (${SRV_STEP_DEF[step - 1]!.label})`);
      return true;
    }
  }
  await del();
  await srvGo(ctx, admin.id, SRV_REVIEW, draft, mid);
  return true;
}
/** Saves the server exactly like the old form did (insert, verify panel, delete on failure). */
async function srvSave(
  ctx: Context,
  userId: number,
  adminId: string,
  s: { mid: number; draft: SrvDraft },
) {
  const d = s.draft;
  const sub = parseSubscriptionLines(srvSubLines(d));
  if (!sub.ok || !d.name || !d.location || !d.url || !d.user || !d.pw || !d.inbound || !d.price) {
    await srvGo(ctx, userId, 1, d, s.mid);
    return;
  }
  const failKb = kb([["🔁 تلاش دوباره", "admin:srvwok"]], [SRV_CANCEL]);
  await dcShow(
    ctx,
    s.mid,
    M("⏳ در حال تست اتصال", "ورود به پنل و بررسی Inbound…"),
    new InlineKeyboard(),
  );
  const row = unwrap(
    await adminDb()
      .from("apexnet_servers")
      .insert({
        name: d.name,
        location: d.location,
        flag: d.flag ?? "",
        panel_url: d.url,
        username: d.user,
        encrypted_password: d.pw,
        inbound_id: d.inbound,
        price_per_gb_day_toman: d.price,
        enabled: false,
        health_status: "unknown",
        ...sub.value,
      })
      .select("*")
      .single(),
  );
  const srv = mapServer(row);
  const check = await new ThreeXUIClient(srv).verify();
  if (!check.ok) {
    await adminDb().from("apexnet_servers").delete().eq("id", srv.id);
    await dcShow(
      ctx,
      s.mid,
      M(
        "🔴 اتصال به پنل ناموفق بود",
        "سرور ثبت نشد.",
        [[R("⚠️", "خطا", esc(check.error))]],
        tip("اطلاعات را بررسی کنید و دوباره تلاش کنید."),
      ),
      failKb,
    );
    await setChatState(userId, `admin:srvw:${SRV_REVIEW}:${s.mid}:${srvPack(d)}`);
    return;
  }
  const subCheck = await checkSubscriptionService(srv);
  await adminDb()
    .from("apexnet_servers")
    .update({
      health_status: "healthy",
      enabled: true,
      sub_health_status: subCheck.ok ? "healthy" : "unavailable",
    })
    .eq("id", srv.id);
  await audit(adminId, "server_add", "server", srv.id, { name: srv.name, ...sub.value });
  await setChatState(userId, null);
  await dcShow(
    ctx,
    s.mid,
    [
      "<b>✅ سرور ثبت شد</b>",
      `🖥 نام سرور: ${esc(d.name)}\n📍 لوکیشن: ${srvLoc(d)}`,
      "💡 می‌توانید از بخش «🖥 سرورها» آن را مدیریت کنید.",
    ].join("\n\n"),
    kb([SRV_BACK_TO_LIST]),
  );
}
/** Wizard buttons; null when the action is not part of it. */
/** Pipe-separated quick-add line, in the exact order of the 9 wizard steps. */
const SRV_QUICK_FIELDS =
  "نام | لوکیشن | پرچم | آدرس پنل | نام کاربری | رمز | دامنهٔ اشتراک (یا -) | شماره ورودی | قیمت";
function srvQuickPrompt(): string {
  return M(
    "⚡ افزودن سریع سرور",
    "یک خط با `|` جدا شده بفرستید؛ دقیقاً به همین ترتیب:",
    [[code(SRV_QUICK_FIELDS)]],
    tip(
      `مثال: ${code("Germany-01 | Frankfurt | 🇩🇪 | https://panel.example.com:2053 | admin | Secret123 | - | 1 | 150")} — دامنهٔ اشتراک را «-» بگذارید تا همان آدرس پنل استفاده شود.`,
    ),
  );
}
async function srvWizardRoute(
  ctx: Context,
  a: string,
  adminId: string,
  adminUserId: number | null,
): Promise<boolean | null> {
  if (a === "srvadd") {
    await edit(
      ctx,
      M(
        "➕ افزودن سرور",
        "روش افزودن سرور جدید را انتخاب کنید.",
        [],
        tip(
          "«مرحله به مرحله» شما را قدم‌به‌قدم راهنمایی می‌کند؛ «افزودن سریع» همهٔ اطلاعات را در یک خط می‌گیرد.",
        ),
      ),
      kb(
        [
          ["🧙 مرحله به مرحله", "admin:srvaddw"],
          ["⚡ افزودن سریع", "admin:srvaq"],
        ],
        [back("admin:srvs")],
      ),
    );
    return true;
  }
  if (a === "srvaddw") {
    if (!adminUserId) {
      await edit(ctx, M("⚠️ حساب مدیر پیدا نشد", "ابتدا /start را ارسال کنید."), homeOnly());
      return true;
    }
    await srvGo(ctx, adminUserId, 1, {}, dcMid(ctx));
    return true;
  }
  if (a === "srvaq") {
    if (!adminUserId) {
      await edit(ctx, M("⚠️ حساب مدیر پیدا نشد", "ابتدا /start را ارسال کنید."), homeOnly());
      return true;
    }
    const mid = dcMid(ctx);
    await setChatState(adminUserId, `admin:srvaq:${mid}`);
    await dcShow(ctx, mid, srvQuickPrompt(), kb([SRV_CANCEL]));
    return true;
  }
  if (!SRV_KEEP_STATE.has(a)) return null;
  const me = adminUserId ? await findUser(adminUserId) : null;
  const live = me?.chatStateExpiresAt && me.chatStateExpiresAt.getTime() > Date.now();
  const s = live ? srvWizardState(me?.chatState) : null;
  if (a === "srvwx" || !s || !adminUserId) {
    if (adminUserId) await setChatState(adminUserId, null);
    await edit(ctx, "❌ عملیات لغو شد.", kb([SRV_BACK_TO_LIST]));
    return true;
  }
  const mid = dcMid(ctx) || s.mid;
  if (a === "srvwb") {
    await srvGo(ctx, adminUserId, Math.max(1, s.step - 1), s.draft, mid);
    return true;
  }
  if (a === "srvwd") {
    if (s.step !== 7) {
      await srvGo(ctx, adminUserId, s.step, s.draft, mid);
      return true;
    }
    s.draft.sub = "-";
    await srvGo(ctx, adminUserId, 8, s.draft, mid);
    return true;
  }
  if (a === "srvwe") {
    await srvGo(ctx, adminUserId, 1, s.draft, mid);
    return true;
  }
  if (a === "srvwok") {
    if (s.step !== SRV_REVIEW) {
      await srvGo(ctx, adminUserId, s.step, s.draft, mid);
      return true;
    }
    await srvSave(ctx, adminUserId, adminId, { mid, draft: s.draft });
    return true;
  }
  return null;
}
const SRV_KEEP_STATE = new Set(["srvwb", "srvwx", "srvwok", "srvwe", "srvwd"]);

/* ============ 6. finance / 7. orders ============ */

/* Finance section follows the owner's finance design document: rows «emoji label : value». */
const FR = (emoji: string, label: string, value: string | number) =>
  markLine(`${emoji} ${label} : ${typeof value === "number" ? fa(value) : value}`);
const nOr = (v: number) => (Number.isFinite(v) ? fa(v) : "—");
const mOr = (v: number) => (Number.isFinite(v) ? money(v) : "—");
const userLink = (u: User | null) =>
  u ? `<a href="tg://user?id=${esc(u.telegramId)}">${payUserName(u)}</a>` : "—";
const JDAY = new Intl.DateTimeFormat("en-u-ca-persian", {
  day: "numeric",
  timeZone: "Asia/Tehran",
});
/** Tehran midnight that opened the current Jalali month. */
const monthStart = () => tehranMidnight(Number(JDAY.format(new Date()).replace(/\D/g, "")) - 1);
const span = (d: Date, now = Date.now()) => {
  const m = Math.max(0, Math.floor((now - d.getTime()) / 60000));
  return m < 60
    ? `${fa(m)} دقیقه`
    : m < 1440
      ? `${fa(Math.floor(m / 60))} ساعت`
      : `${fa(Math.floor(m / 1440))} روز`;
};
async function sumCol(table: string, col: string, apply: (q: any) => any): Promise<number> {
  const rows = unwrap(
    await apply(
      adminDb()
        .from(table as any)
        .select(col),
    ).limit(100000),
  ) as any[];
  return rows.reduce((t, r) => t + Number(r[col] ?? 0), 0);
}
const nan = () => NaN;

export type FinanceStats = {
  salesToday: number;
  pending: number;
  pendingAmount: number;
  balances: number;
  refundsMonth: number;
  weekSales: number[];
};
export function financeSummaryText(s: FinanceStats): string {
  const trendAvailable = s.weekSales.length === 7 && s.weekSales.every(Number.isFinite);
  const failed =
    [s.salesToday, s.pending, s.pendingAmount, s.balances, s.refundsMonth].some(
      (v) => !Number.isFinite(v),
    ) || !trendAvailable;
  return M(
    "💰 مالی",
    "خلاصه‌ی امروز و وضعیت پرداخت‌ها.",
    [
      [
        R("💵", "فروش امروز", mOr(s.salesToday)),
        R("🟡", "پرداخت در انتظار", `${nOr(s.pending)} (${mOr(s.pendingAmount)})`),
        R("👛", "مجموع کیف پول‌ها", mOr(s.balances)),
        R("🔁", "بازگشت وجه این ماه", mOr(s.refundsMonth)),
        R("📈", "روند ۷ روز اخیر", trendAvailable ? sparkline(s.weekSales) : "—"),
      ],
    ],
    failed
      ? warn(
          "بخشی از اطلاعات الان در دسترس نیست و با «—» نشان داده شده است. چند ثانیه بعد دوباره بروزرسانی کنید.",
        )
      : tip("پرداخت‌های در انتظار را زودتر بررسی کنید."),
  );
}
const netSince = async (since: string, until?: string) => {
  const [sales, ref] = await Promise.all([
    sumTx(["service_purchase", "service_renewal"], since, until),
    sumTx(["refund"], since, until),
  ]);
  return Math.abs(sales) - ref;
};
async function financeHome(ctx: Context) {
  const t = tehranMidnight();
  await expireStaleCardPayments();
  const [salesToday, pending, pendingAmount, balances, refundsMonth, weekSales] = await Promise.all(
    [
      sumTx(["service_purchase", "service_renewal"], t).then(Math.abs).catch(nan),
      count("apexnet_payments", (q) => q.eq("method", "card").eq("status", "pending")).catch(nan),
      sumCol("apexnet_payments", "amount_toman", (q) =>
        q.eq("method", "card").eq("status", "pending"),
      ).catch(nan),
      sumCol("apexnet_users", "balance_toman", (q) => q).catch(nan),
      sumTx(["refund"], monthStart()).then(Math.abs).catch(nan),
      Promise.all(
        [6, 5, 4, 3, 2, 1, 0].map((n) =>
          sumTx(
            ["service_purchase", "service_renewal"],
            tehranMidnight(n),
            n > 0 ? tehranMidnight(n - 1) : undefined,
          )
            .then(Math.abs)
            .catch(nan),
        ),
      ),
    ],
  );
  await edit(
    ctx,
    financeSummaryText({ salesToday, pending, pendingAmount, balances, refundsMonth, weekSales }),
    financeKb(),
  );
}

/** Finance menu, exactly as the owner's design lays it out. */
export function financeKb(): InlineKeyboard {
  return kb(
    [
      [`${KEEP_ROW}💳 پرداخت‌ها`, "admin:fpay:0"],
      ["🧾 تراکنش‌ها", "admin:ftx:0"],
    ],
    [
      [`${KEEP_ROW}👛 کیف پول`, "admin:fw"],
      ["↩️ بازگشت وجه", "admin:fref:0"],
    ],
    [
      [`${KEEP_ROW}📈 گزارش مالی`, "admin:rep"],
      ["⚙️ تنظیمات کارت", "admin:paycfg"],
    ],
    [HOME],
  );
}

export type WalletOverview = { balances: number; depositsToday: number; withdrawalsToday: number };
export function walletOverviewText(s: WalletOverview): string {
  return M(
    "👛 کیف پول کاربران",
    "وضعیت کلی موجودی کیف پول‌های تمام کاربران.",
    [
      [
        R("👛", "مجموع موجودی", money(s.balances)),
        R("💵", "مجموع واریزی‌های امروز", money(s.depositsToday)),
        R("💵", "مجموع برداشت‌های امروز", money(s.withdrawalsToday)),
      ],
    ],
    tip("برای شارژ یا کسر موجودی یک کاربر خاص، از پروفایل همان کاربر استفاده کنید."),
  );
}
async function walletHome(ctx: Context) {
  const [balances, todayRows] = await Promise.all([
    sumCol("apexnet_users", "balance_toman", (q) => q),
    adminDb()
      .from("apexnet_wallet_transactions")
      .select("amount_toman")
      .gte("created_at", tehranMidnight())
      .limit(100000),
  ]);
  const rows = unwrap(todayRows) as { amount_toman: number }[];
  const depositsToday = rows.reduce((sum, row) => sum + Math.max(0, Number(row.amount_toman)), 0);
  const withdrawalsToday = rows.reduce(
    (sum, row) => sum + Math.abs(Math.min(0, Number(row.amount_toman))),
    0,
  );
  await edit(
    ctx,
    walletOverviewText({ balances, depositsToday, withdrawalsToday }),
    backOnly("admin:fin"),
  );
}

async function refundList(ctx: Context, page: number) {
  const [result, refundsMonth] = await Promise.all([
    adminDb()
      .from("apexnet_wallet_transactions")
      .select("*", { count: "exact" })
      .eq("type", "refund")
      .order("created_at", { ascending: false })
      .range(page * TX_PAGE, page * TX_PAGE + TX_PAGE - 1),
    sumTx(["refund"], monthStart()).then(Math.abs),
  ]);
  if (result.error) throw new Error(result.error.message);
  const rows = (result.data ?? []).map(mapTransaction);
  const total = result.count ?? 0;
  const text = total
    ? M(
        "↩️ بازگشت‌های وجه",
        "فهرست سفارش‌هایی که لغو و مبلغشان بازگردانده شده است.",
        [
          [
            R("🔁", "بازگشت این ماه", money(refundsMonth)),
            R("📄", "صفحه", `${fa(page + 1)} از ${fa(pages(total, TX_PAGE))}`),
          ],
        ],
        tip("هر بازگشت وجه از طریق لغو سفارش ثبت می‌شود."),
      )
    : M(
        "ℹ️ هنوز بازگشت وجهی ثبت نشده است",
        undefined,
        [],
        tip("با لغو اولین سفارش، در همین‌جا نشان داده می‌شود."),
      );
  await edit(
    ctx,
    text,
    kb(
      ...rows.map((t): Btn[] => [
        [
          `${KEEP_ROW}${txRowLabel(t)}`,
          t.referenceId && isUuid(t.referenceId) ? `admin:o:${t.referenceId}` : `admin:tx:${t.id}`,
        ],
      ]),
      finPager("admin:fref", page, total, TX_PAGE),
      [back("admin:fin")],
    ),
  );
}

const finPager = (base: string, page: number, total: number, size = PAGE): Btn[] => {
  const row: Btn[] = [];
  if (page > 0) row.push(["⬅️ قبلی", `${base}:${page - 1}`]);
  if ((page + 1) * size < total) row.push(["بعدی ➡️", `${base}:${page + 1}`]);
  if (row[0]) row[0] = [`${KEEP_ROW}${row[0][0]}`, row[0][1]];
  return row;
};

/** ⏳ رسیدهای در انتظار */
export function pendingListText(total: number, oldest: Date | null, now = Date.now()): string {
  if (!total)
    return M(
      "⏳ رسیدهای در انتظار",
      "✅ همه‌ی رسیدها بررسی شده‌اند.",
      [],
      tip("رسید جدید که برسد، فوراً برای شما اعلان می‌آید."),
    );
  return M(
    "⏳ رسیدهای در انتظار",
    "پرداخت‌هایی که منتظر تأیید شما هستند.",
    [[FR("📥", "تعداد", fa(total)), FR("⏱", "قدیمی‌ترین", oldest ? ago(oldest, now) : "—")]],
    tip("برای بررسی، روی رسید بزنید."),
  );
}
async function pendingList(ctx: Context, page: number) {
  await expireStaleCardPayments();
  const r = await adminDb()
    .from("apexnet_payments")
    .select("id, public_id, amount_toman, created_at", { count: "exact" })
    .eq("method", "card")
    .eq("status", "pending")
    .order("created_at", { ascending: true })
    .range(page * PAGE, page * PAGE + PAGE - 1);
  if (r.error) throw new Error(r.error.message);
  const rows = (r.data ?? []) as any[];
  const total = r.count ?? 0;
  const oldest =
    page === 0 && rows[0]
      ? new Date(rows[0].created_at)
      : total
        ? new Date(
            (
              unwrap(
                await adminDb()
                  .from("apexnet_payments")
                  .select("created_at")
                  .eq("method", "card")
                  .eq("status", "pending")
                  .order("created_at", { ascending: true })
                  .limit(1),
              ) as any[]
            )[0]?.created_at,
          )
        : null;
  await edit(
    ctx,
    pendingListText(total, oldest),
    kb(
      ...rows.map((p): Btn[] => [
        [
          `${KEEP_ROW}${p.public_id} · ${fa(Number(p.amount_toman))} · ${span(new Date(p.created_at))}`,
          `admin:pay:${p.id}`,
        ],
      ]),
      finPager("admin:fpend", page, total),
      [back("admin:fin")],
    ),
  );
}

/** 🧾 تراکنش‌ها (card payments) */
const TX_FILTERS: Record<string, { title: string; apply: (q: any) => any }> = {
  today: { title: "🧾 تراکنش‌های امروز", apply: (q) => q.gte("created_at", tehranMidnight()) },
  week: { title: "🧾 تراکنش‌های ۷ روز اخیر", apply: (q) => q.gte("created_at", tehranMidnight(6)) },
  ok: { title: "✅ تراکنش‌های موفق", apply: (q) => q.in("status", ["approved", "paid"]) },
  fail: { title: "❌ تراکنش‌های ناموفق", apply: (q) => q.in("status", ["rejected", "expired"]) },
  pend: {
    title: "⏳ تراکنش‌های در انتظار",
    apply: (q) => q.in("status", ["pending", "pending_receipt"]),
  },
  month: { title: "📆 تراکنش‌های این ماه", apply: (q) => q.gte("created_at", monthStart()) },
};
const txEmoji = (status: string) =>
  ["approved", "paid"].includes(status)
    ? "✅"
    : ["pending", "pending_receipt"].includes(status)
      ? "⏳"
      : "❌";
export function transactionsSummaryText(s: { today: number; week: number; month: number }): string {
  return M(
    "🧾 تراکنش‌ها",
    "مشاهده، جستجو و خروجی گرفتن از تراکنش‌های مالی.",
    [
      [
        R("📅", "امروز", nOr(s.today)),
        R("🗓", "۷ روز اخیر", nOr(s.week)),
        R("📆", "این ماه", nOr(s.month)),
      ],
    ],
    tip("برای بررسی دقیق‌تر از فیلتر یا جستجو استفاده کنید."),
  );
}
export function transactionsHomeKb(): InlineKeyboard {
  return kb(
    [
      [`${KEEP_ROW}📅 امروز`, "admin:ftf:today:0"],
      ["🗓 ۷ روز اخیر", "admin:ftf:week:0"],
    ],
    [
      [`${KEEP_ROW}📆 این ماه`, "admin:ftf:month:0"],
      ["🎯 بازه دلخواه", "admin:ftc"],
    ],
    [
      [`${KEEP_ROW}🧮 فیلتر نوع`, "admin:fttypes"],
      ["🔍 جستجو", "admin:fts"],
    ],
    [[`${KEEP_ROW}📤 خروجی`, "admin:ftexport"]],
    [[`${KEEP_ROW}🔙 بازگشت`, "admin:fin"], HOME],
  );
}
async function txHome(ctx: Context) {
  const [today, week, month] = await Promise.all([
    count("apexnet_payments", TX_FILTERS["today"]?.apply).catch(nan),
    count("apexnet_payments", TX_FILTERS["week"]?.apply).catch(nan),
    count("apexnet_payments", TX_FILTERS["month"]?.apply).catch(nan),
  ]);
  await edit(ctx, transactionsSummaryText({ today, week, month }), transactionsHomeKb());
}
export function transactionCustomRange(filter: string): { since: string; until: string } | null {
  const match = filter.match(/^c(\d{8})-(\d{8})$/);
  if (!match?.[1] || !match[2]) return null;
  const start = keyMs(match[1]);
  const end = keyMs(match[2]);
  if (start === null || end === null || end < start) return null;
  return { since: new Date(start).toISOString(), until: new Date(end + 864e5).toISOString() };
}
async function txFiltered(ctx: Context, filter: string, page: number) {
  const userId = /^u\d+$/.test(filter) ? Number(filter.slice(1)) : null;
  const custom = transactionCustomRange(filter);
  const f = userId
    ? { title: "🧾 تراکنش‌های کاربر", apply: (q: any) => q.eq("user_id", userId) }
    : custom
      ? {
          title: "🧾 تراکنش‌های بازه دلخواه",
          apply: (q: any) => q.gte("created_at", custom.since).lt("created_at", custom.until),
        }
      : TX_FILTERS[filter];
  if (!f) return txHome(ctx);
  await expireStaleCardPayments();
  const r = await f
    .apply(
      adminDb()
        .from("apexnet_payments")
        .select("id, public_id, amount_toman, status", { count: "exact" }),
    )
    .order("created_at", { ascending: false })
    .range(page * PAGE, page * PAGE + PAGE - 1);
  if (r.error) throw new Error(r.error.message);
  const rows = (r.data ?? []) as any[];
  const total = r.count ?? 0;
  if (!total)
    return edit(
      ctx,
      M("🧾 تراکنش‌ها", "موردی با این فیلتر پیدا نشد.", [], tip("فیلتر یا بازه را عوض کنید.")),
      kb([back("admin:ftxh")]),
    );
  await edit(
    ctx,
    M(
      f.title,
      undefined,
      [[FR("📄", "صفحه", `${fa(page + 1)} از ${fa(pages(total))}`)]],
      tip("برای دیدن جزئیات، روی تراکنش بزنید."),
    ),
    kb(
      ...rows.map((p): Btn[] => [
        [
          `${KEEP_ROW}${txEmoji(p.status)} ${p.public_id} · ${fa(Number(p.amount_toman))}`,
          `admin:pay:${p.id}`,
        ],
      ]),
      finPager(`admin:ftf:${filter}`, page, total),
      [back("admin:ftxh")],
    ),
  );
}
export const TX_SEARCH = M(
  "🔍 جستجوی تراکنش",
  "شناسه (مثل AX-482917) یا آیدی عددی کاربر را بفرستید.",
  [],
  tip("حروف کوچک و بزرگ فرقی ندارد."),
);
export const TX_NOT_FOUND = M(
  "⚠️ نتیجه‌ای پیدا نشد",
  "شناسه یا آیدی واردشده در سیستم نیست.",
  [],
  tip("فرمت درست: AX-482917"),
);
const TX_CUSTOM_PROMPT = M(
  "🎯 بازه دلخواه",
  "تاریخ شروع و پایان شمسی را در دو خط بفرستید.",
  [],
  tip("مثال: ۱۴۰۵/۰۹/۰۱ و در خط بعد ۱۴۰۵/۰۹/۱۲"),
);
type TransactionExportRow = {
  public_id: string | null;
  created_at: string;
  amount_toman: number;
  status: string;
  method: string | null;
};
export function transactionsCsv(rows: TransactionExportRow[]): string {
  const cell = (value: string | number | null) => {
    const text = String(value ?? "");
    const safe = /^[\s]*[=+\-@]/.test(text) ? `'${text}` : text;
    return `"${safe.replace(/"/g, '""')}"`;
  };
  return (
    "\uFEFF" +
    [
      ["شناسه", "تاریخ", "ساعت", "مبلغ (تومان)", "وضعیت", "روش پرداخت"],
      ...rows.map((r) => [
        r.public_id,
        day(new Date(r.created_at)),
        JTIME.format(new Date(r.created_at)),
        r.amount_toman,
        STATUS_FA[r.status]?.[1] ?? r.status,
        r.method,
      ]),
    ]
      .map((row) => row.map(cell).join(","))
      .join("\r\n")
  );
}
async function exportTransactions(ctx: Context) {
  const rows: TransactionExportRow[] = [];
  const batchSize = 500;
  for (let offset = 0; ; offset += batchSize) {
    const result = await adminDb()
      .from("apexnet_payments")
      .select("public_id, created_at, amount_toman, status, method")
      .order("created_at", { ascending: false })
      .order("id", { ascending: false })
      .range(offset, offset + batchSize - 1);
    if (result.error) throw new Error(result.error.message);
    const batch = result.data ?? [];
    rows.push(...batch);
    if (batch.length < batchSize) break;
  }
  if (!rows.length) {
    await edit(
      ctx,
      M(
        "📤 خروجی تراکنش‌ها",
        "هنوز تراکنشی برای خروجی گرفتن ثبت نشده است.",
        [],
        tip("پس از ثبت تراکنش دوباره تلاش کنید."),
      ),
      backOnly("admin:ftxh"),
    );
    return;
  }
  await ctx.replyWithDocument(
    new InputFile(new TextEncoder().encode(transactionsCsv(rows)), "apexnet-transactions.csv"),
    {
      ...HTML,
      caption: M(
        "📤 خروجی تراکنش‌ها",
        "فهرست تراکنش‌های مالی.",
        [[R("🧾", "تعداد", rows.length)]],
        tip("فایل را برای بررسی تراکنش‌ها نگه دارید."),
      ),
    },
  );
}

/** 📊 گزارش درآمد */
const REPORT_RANGES: Record<string, { label: string; range: () => [string, string | undefined] }> =
  {
    today: { label: "امروز", range: () => [tehranMidnight(), undefined] },
    yday: { label: "دیروز", range: () => [tehranMidnight(1), tehranMidnight()] },
    week: { label: "۷ روز", range: () => [tehranMidnight(6), undefined] },
    month: { label: "این ماه", range: () => [monthStart(), undefined] },
  };
export type RevenueReport = {
  purchases: number;
  renewals: number;
  refunds: number;
  okCount: number;
  topups: number;
  rewardsPaid: number;
  prevNet: number | null;
};
export function revenueReportText(label: string, r: RevenueReport): string {
  const net = r.purchases + r.renewals - r.refunds;
  if (!r.purchases && !r.renewals && !r.refunds && !r.okCount && !r.topups)
    return M(
      "📊 گزارش درآمد",
      "در این بازه پرداختی ثبت نشده است.",
      [],
      tip("بازه‌ی دیگری را امتحان کنید."),
    );
  const cmp = r.prevNet ? Math.round(((net - r.prevNet) / Math.abs(r.prevNet)) * 100) : null;
  return M(
    `📊 گزارش درآمد · ${label}`,
    undefined,
    [
      [
        FR("📈", "درآمد خالص", `<b>${money(net)}</b>`),
        FR("🛒", "فروش خرید جدید", money(r.purchases)),
        FR("🔄", "فروش تمدید", money(r.renewals)),
        FR("🎟", "تخفیف‌های اعمال‌شده", "—"),
        FR("↩️", "برگشت وجه", r.refunds ? `\u200E−${fa(r.refunds)} تومان` : money(0)),
        FR("🧾", "تعداد پرداخت موفق", fa(r.okCount)),
        FR("💳", "شارژ کیف‌پول", money(r.topups)),
        FR("🎁", "پاداش دعوت پرداخت‌شده", money(r.rewardsPaid)),
      ],
    ],
    tip(
      cmp === null
        ? "برای بازه‌ی قبل داده‌ای برای مقایسه نیست."
        : `مقایسه با بازه‌ی قبل: \u200E${cmp >= 0 ? "+" : "−"}${fa(Math.abs(cmp))}٪`,
    ),
  );
}
async function revenueReport(ctx: Context, key?: string) {
  const def = key ? REPORT_RANGES[key] : undefined;
  if (!def)
    return edit(
      ctx,
      M(
        "📊 گزارش درآمد",
        "بازه‌ی گزارش را انتخاب کنید.",
        [],
        tip("درآمد خالص = فروش منهای برگشت وجه."),
      ),
      kb(
        [
          [`${KEEP_ROW}📅 امروز`, "admin:frep:today"],
          ["🗓 دیروز", "admin:frep:yday"],
        ],
        [
          [`${KEEP_ROW}📆 ۷ روز`, "admin:frep:week"],
          ["🗓 این ماه", "admin:frep:month"],
        ],
        [back("admin:fin")],
      ),
    );
  try {
    const [since, until] = def.range();
    const end = until ? new Date(until).getTime() : Date.now();
    const prevSince = new Date(
      new Date(since).getTime() - (end - new Date(since).getTime()),
    ).toISOString();
    const inRange = (q: any, col = "created_at") => {
      q = q.gte(col, since);
      return until ? q.lt(col, until) : q;
    };
    const [purchases, renewals, refunds, okCount, topups, rewardsPaid, prevNet] = await Promise.all(
      [
        sumTx(["service_purchase"], since, until).then(Math.abs),
        sumTx(["service_renewal"], since, until).then(Math.abs),
        sumTx(["refund"], since, until),
        count("apexnet_payments", (q) => inRange(q.in("status", ["approved", "paid"]))),
        sumCol("apexnet_payments", "amount_toman", (q) =>
          inRange(q.in("status", ["approved", "paid"])),
        ),
        sumCol("apexnet_referrals", "reward_toman", (q) =>
          inRange(q.eq("reward_status", "paid"), "rewarded_at"),
        ),
        netSince(prevSince, since),
      ],
    );
    await edit(
      ctx,
      revenueReportText(def.label, {
        purchases,
        renewals,
        refunds,
        okCount,
        topups,
        rewardsPaid,
        prevNet,
      }),
      kb(
        [
          [`${KEEP_ROW}📆 تغییر بازه`, "admin:frep"],
          [REFRESH, `admin:frep:${key}`],
        ],
        [back("admin:fin")],
      ),
    );
  } catch (e) {
    logger.warn({ detail: String(e), operation: "revenue_report" }, "Revenue report failed");
    await edit(
      ctx,
      M(
        "⚠️ گزارش ساخته نشد",
        "محاسبه با خطا روبه‌رو شد.",
        [],
        tip("چند لحظه بعد دوباره تلاش کنید."),
      ),
      kb([[RETRY, `admin:frep:${key}`]], [back("admin:frep")]),
    );
  }
}

/** Customer notice after an admin renews a service. */
export function renewalNoticeText(publicId: string, days: number, end: Date): string {
  return M(
    "♻️ سرویس شما تمدید شد",
    "سرویس شما توسط مدیریت تمدید شد. ✅",
    [
      [
        R("🆔", "شناسه سرویس", code(publicId)),
        R("➕", "مدت تمدید", `${fa(days)} روز`),
        R("📅", "پایان جدید", day(end)),
      ],
    ],
    tip("می‌توانید مصرف و جزئیات سرویس را از دکمه‌های زیر ببینید."),
  );
}
export function renewalNoticeKb(serviceId: string): InlineKeyboard {
  return kb([
    [`${KEEP_ROW}📦 جزئیات سرویس`, `service:view:${serviceId}`],
    ["🔙 بازگشت", "menu:services"],
  ]);
}

/** Card payment status as shown in the payments list: [emoji, label]. */
export const PAY_LIST_STATUS: Record<string, [string, string]> = {
  approved: ["✅", "تأییدشده"],
  pending: ["🟡", "در انتظار"],
  rejected: ["🔴", "ردشده"],
  pending_receipt: ["🟡", "در انتظار رسید"],
  expired: ["⚪", "منقضی"],
};
export const paymentListLabel = (status: string, publicId: string) => {
  const [e, l] = PAY_LIST_STATUS[status] ?? ["⚪", status];
  return `${e} | ${l} | ${publicId}`;
};
export function paymentsListText(
  pending: number,
  approved: number,
  rejected: number,
  page: number,
  total: number,
): string {
  if (!total)
    return M(
      "ℹ️ پرداختی ثبت نشده است",
      undefined,
      [],
      tip("با ثبت اولین پرداخت کارت‌به‌کارت، در همین‌جا نشان داده می‌شود."),
    );
  return M(
    "💳 پرداخت‌ها",
    "فهرست پرداخت‌های کارت‌به‌کارت کاربران.",
    [
      [
        R("🟡", "در انتظار", pending),
        R("✅", "تأییدشده", approved),
        R("🔴", "ردشده", rejected),
        R("📄", "صفحه", `${fa(page + 1)} از ${fa(pages(total))}`),
      ],
    ],
    tip("برای بررسی رسید و تأیید یا رد، روی هر پرداخت بزنید."),
  );
}
export function paymentsListKb(
  rows: { id: string; status: string; public_id: string }[],
  base: string,
  page: number,
  total: number,
): InlineKeyboard {
  const pager: Btn[] = [];
  if (page > 0) pager.push(["⬅️ قبلی", `${base}:${page - 1}`]);
  if ((page + 1) * PAGE < total) pager.push(["بعدی ➡️", `${base}:${page + 1}`]);
  if (pager[0]) pager[0] = [`${KEEP_ROW}${pager[0][0]}`, pager[0][1]];
  return kb(
    [
      [`${KEEP_ROW}🟡 در انتظار`, "admin:fpay:pending:0"],
      ["✅ تأییدشده", "admin:fpay:approved:0"],
    ],
    [
      [`${KEEP_ROW}🔴 ردشده`, "admin:fpay:rejected:0"],
      ["همه", "admin:fpay:0"],
    ],
    ...rows.map((p): Btn[] => [
      [`${KEEP_ROW}${paymentListLabel(p.status, p.public_id)}`, `admin:pay:${p.id}`],
    ]),
    pager,
    [back("admin:fin")],
  );
}

const PAY_FILTERS: Record<string, string> = {
  pending: "pending",
  approved: "approved",
  rejected: "rejected",
  expired: "expired",
};
async function paymentsList(ctx: Context, page: number, filter?: string) {
  await expireStaleCardPayments();
  let q = adminDb()
    .from("apexnet_payments")
    .select("id, status, public_id", { count: "exact" })
    .eq("method", "card");
  if (filter) q = q.eq("status", filter as any);
  const r = await q
    .order("created_at", { ascending: false })
    .range(page * PAGE, page * PAGE + PAGE - 1);
  if (r.error) throw new Error(r.error.message);
  const rows = (r.data ?? []) as { id: string; status: string; public_id: string }[];
  const total = r.count ?? 0;
  const [pend = 0, appr = 0, rej = 0] = await Promise.all(
    ["pending", "approved", "rejected"].map((st) =>
      count("apexnet_payments", (x) => x.eq("method", "card").eq("status", st)),
    ),
  );
  const base = filter ? `admin:fpay:${filter}` : "admin:fpay";
  await edit(
    ctx,
    paymentsListText(pend, appr, rej, page, total),
    paymentsListKb(rows, base, page, total),
  );
}

/* ============ card-to-card review ============ */

const REJECT_REASONS: Record<string, string> = {
  inv: "رسید نامعتبر است",
  amt: "مبلغ مطابقت ندارد",
  unpaid: "پرداخت نشده",
  dup: "رسید تکراری",
  card: "واریز به کارت دیگری",
};
async function adminName(telegramId: string | null): Promise<string> {
  if (!telegramId) return "—";
  const r = unwrap(
    await adminDb()
      .from("apexnet_users")
      .select("first_name, last_name")
      .eq("telegram_id", telegramId)
      .maybeSingle(),
  ) as any;
  return esc(r ? `${r.first_name} ${r.last_name ?? ""}`.trim() : telegramId);
}
const payUserName = (u: User | null) =>
  u ? esc(`${u.firstName} ${u.lastName ?? ""}`.trim()) : "—";
async function alreadyHandled(ctx: Context, p: CardPayment) {
  const verb = p.status === "approved" ? "تأیید" : p.status === "rejected" ? "رد" : "بررسی";
  const reviewer = await adminName(p.reviewedBy);
  const at = p.reviewedAt ? JTIME.format(p.reviewedAt) : "—";
  await edit(
    ctx,
    M(
      "⚠️ قبلاً رسیدگی شده",
      `این پرداخت را «${reviewer}» در ${at} ${verb} کرده است.`,
      [],
      tip("برای جزئیات دوباره وارد شوید."),
    ),
    kb([["🧾 جزئیات پرداخت", `admin:pay:${p.id}`]], [back("admin:fpay:0")]),
  );
}
type AlertRef = { chat_id: string; message_id: number };
/**
 * Shows a receipt alert as a text-only message and returns the id of the message now holding it.
 * Telegram cannot turn a photo into text, so a photo alert is deleted and a new message is sent.
 */
async function alertAsText(
  ctx: Context,
  chatId: number | string,
  messageId: number,
  text: string,
  keyboard?: InlineKeyboard,
): Promise<number> {
  const markup = keyboard ?? { inline_keyboard: [] };
  try {
    await ctx.api.editMessageText(chatId, messageId, text, {
      parse_mode: "HTML",
      reply_markup: markup,
    });
    return messageId;
  } catch (error) {
    if (error instanceof Error && error.message.includes("message is not modified")) {
      return messageId;
    }
  }
  const deleted = await ctx.api.deleteMessage(chatId, messageId).then(
    () => true,
    () => false,
  );
  if (!deleted) {
    // Too old to delete: keep the alert usable by rewriting its caption in place.
    await ctx.api
      .editMessageCaption(chatId, messageId, {
        caption: text,
        parse_mode: "HTML",
        reply_markup: markup,
      })
      .catch(() => undefined);
    return messageId;
  }
  const sent = await ctx.api
    .sendMessage(chatId, text, {
      parse_mode: "HTML",
      ...(keyboard === undefined ? {} : { reply_markup: keyboard }),
    })
    .catch(() => undefined);
  return sent?.message_id ?? messageId;
}
async function saveAlerts(paymentId: string, alerts: AlertRef[]): Promise<void> {
  await adminDb()
    .from("apexnet_payments")
    .update({ admin_alerts: alerts } as any)
    .eq("id", paymentId);
}
/** Points the stored alert of one chat at the message that replaced it. */
async function moveAlert(
  paymentId: string,
  chatId: string,
  from: number,
  to: number,
): Promise<void> {
  if (from === to) {
    return;
  }
  const fresh = await getCardPayment(paymentId);
  if (fresh === null) {
    return;
  }
  await saveAlerts(
    paymentId,
    fresh.adminAlerts.map((alert) =>
      alert.chat_id === chatId && alert.message_id === from
        ? { chat_id: chatId, message_id: to }
        : alert,
    ),
  );
}
/** Closes every admin's receipt alert as a text-only result without buttons or photo. */
async function editAlerts(ctx: Context, p: CardPayment, text: string) {
  const alerts: AlertRef[] = [];
  let moved = false;
  for (const a of p.adminAlerts) {
    const id = await alertAsText(ctx, a.chat_id, a.message_id, text);
    moved = moved || id !== a.message_id;
    alerts.push({ chat_id: a.chat_id, message_id: id });
  }
  if (moved) {
    await saveAlerts(p.id, alerts);
  }
}
async function paymentDetail(ctx: Context, id: string) {
  await expireStaleCardPayments();
  const p = await getCardPayment(id);
  if (!p)
    return edit(
      ctx,
      M("ℹ️ پرداخت پیدا نشد", "این پرداخت وجود ندارد.", [], tip("شناسهٔ پرداخت را بررسی کنید.")),
      homeOnly(),
    );
  const [u, card] = await Promise.all([findUser(p.userId), p.cardId ? getCard(p.cardId) : null]);
  const pending = p.status === "pending";
  const [se, sl] = PAY_LIST_STATUS[p.status] ?? ["⚪", esc(p.status)];
  await edit(
    ctx,
    M(
      "🧾 جزئیات پرداخت",
      "اطلاعات کامل این پرداخت کارت‌به‌کارت.",
      [
        [
          FR("🆔", "پرداخت", code(p.publicId)),
          FR("👤", "کاربر", userLink(u)),
          FR("💰", "مبلغ", money(p.amount)),
          FR("💳", "کارت مقصد", card ? `${esc(card.bank)} · ${last4(card.cardNumber)}` : "—"),
          FR(se, "وضعیت", sl),
          FR("📅", "ثبت", when(p.createdAt)),
          p.rejectReason && p.status === "rejected" ? FR("📝", "دلیل", esc(p.rejectReason)) : null,
        ],
      ],
      tip(
        pending
          ? "رسید را بررسی و تأیید یا رد کنید."
          : "برای بررسی سابقه، پروفایل کاربر را ببینید.",
      ),
    ),
    kb(
      pending
        ? [
            [`${KEEP_ROW}✅ تأیید`, `admin:payok:${p.id}`],
            ["❌ رد", `admin:payno:${p.id}`],
          ]
        : [],
      p.receiptFileId ? [[`${KEEP_ROW}🖼️ مشاهده رسید`, `admin:payimg:${p.id}`]] : [],
      [back("admin:fpay:0")],
    ),
  );
}
async function approveConfirm(ctx: Context, id: string) {
  const p = await getCardPayment(id);
  if (!p)
    return edit(
      ctx,
      M("ℹ️ پرداخت پیدا نشد", "این پرداخت وجود ندارد.", [], tip("شناسهٔ پرداخت را بررسی کنید.")),
      homeOnly(),
    );
  if (p.status !== "pending") return alreadyHandled(ctx, p);
  const u = await findUser(p.userId);
  await edit(
    ctx,
    M(
      "⚠️ تأیید پرداخت",
      "لطفاً جزئیات را بررسی و تأیید کنید.",
      [
        [
          FR("👤", "کاربر", payUserName(u)),
          FR("💰", "مبلغ", money(p.amount)),
          FR("🧾", "کد پیگیری", p.trackingCode ? code(p.trackingCode) : code(p.publicId)),
        ],
      ],
      tip("با تأیید، مبلغ خودکار به کیف پول کاربر اضافه می‌شود."),
    ),
    kb([
      ["✅ بله، تأیید می‌کنم", `admin:payokc:${p.id}`],
      ["❌ انصراف", `admin:pay:${p.id}`],
    ]),
  );
}
async function approvePayment(ctx: Context, id: string, adminId: string) {
  const { data, error } = await adminDb().rpc("apexnet_approve_card_payment" as any, {
    p_payment_id: id,
    p_admin: adminId,
  });
  if (error) throw new Error(error.message);
  const p = await getCardPayment(id);
  if (!p) return edit(ctx, GENERIC_ERROR, homeOnly());
  if ((data as any)?.error) return alreadyHandled(ctx, p);
  const after = Number((data as any).after);
  const u = await findUser(p.userId);
  await audit(adminId, "card_payment_approve", "payment", p.id, {
    amount: p.amount,
    publicId: p.publicId,
    before: after - p.amount,
    after,
  });
  const delivered = u
    ? await ctx.api
        .sendMessage(u.telegramId, userApprovedText(p, after), {
          ...HTML,
          reply_markup: userApprovedKb(),
        })
        .then(
          () => true,
          () => false,
        )
    : false;
  const text = M(
    "✅ پرداخت تأیید شد",
    "مبلغ زیر به کیف پول کاربر اضافه می‌شود.",
    [
      [
        FR("👤", "کاربر", userLink(u)),
        FR("💰", "مبلغ", money(p.amount)),
        FR("👛", "موجودی بعد از شارژ", money(after)),
        FR("🕐", "زمان", when(new Date())),
      ],
    ],
    delivered
      ? tip("این عملیات در لاگ ثبت می‌شود.")
      : warn("پرداخت ثبت شد ولی پیام به کاربر نرسید؛ موجودی او بدون مشکل شارژ شد."),
  );
  const fromAlert = p.adminAlerts.some(
    (a) => a.message_id === (ctx.callbackQuery?.message as any)?.message_id,
  );
  await editAlerts(ctx, p, adminApprovedCaption(p, u, p.reviewedAt ?? new Date()));
  if (!fromAlert)
    await edit(
      ctx,
      text,
      kb([[`${KEEP_ROW}👤 پروفایل کاربر`, `admin:u:${p.userId}`], back("admin:fpay:0")]),
    );
}
/** Rewrites one receipt alert in place: photo caption first, plain text for legacy alerts. */
async function editAlertMessage(
  ctx: Context,
  chatId: number | string,
  messageId: number,
  caption: string,
  keyboard: InlineKeyboard,
): Promise<void> {
  const unchanged = (error: unknown): boolean =>
    error instanceof Error && error.message.includes("message is not modified");
  try {
    await ctx.api.editMessageCaption(chatId, messageId, {
      caption,
      parse_mode: "HTML",
      reply_markup: keyboard,
    });
  } catch (error) {
    if (unchanged(error)) return;
    await ctx.api
      .editMessageText(chatId, messageId, caption, { parse_mode: "HTML", reply_markup: keyboard })
      .catch(() => undefined);
  }
}
async function rejectPayment(
  ctx: Context,
  id: string,
  adminId: string,
  reason: string,
  onAlert = false,
) {
  const now = new Date().toISOString();
  const r = await (adminDb() as any)
    .from("apexnet_payments")
    .update({
      status: "rejected",
      reject_reason: reason,
      reviewed_by: adminId,
      reviewed_at: now,
      updated_at: now,
    } as any)
    .eq("id", id)
    .eq("method" as any, "card")
    .eq("status", "pending")
    .select("*")
    .maybeSingle();
  if (r.error) throw new Error(r.error.message);
  if (!r.data) {
    const p = await getCardPayment(id);
    return p ? alreadyHandled(ctx, p) : edit(ctx, GENERIC_ERROR, homeOnly());
  }
  const p = mapPayment(r.data);
  const u = await findUser(p.userId);
  await audit(adminId, "card_payment_reject", "payment", p.id, {
    amount: p.amount,
    publicId: p.publicId,
    reason,
  });
  const delivered = u
    ? await ctx.api
        .sendMessage(u.telegramId, userRejectedText(p, reason), {
          ...HTML,
          reply_markup: userRejectedKb(),
        })
        .then(
          () => true,
          () => false,
        )
    : false;
  const text = M(
    "❌ پرداخت رد شد",
    undefined,
    [
      [
        FR("👤", "کاربر", userLink(u)),
        FR("💰", "مبلغ", money(p.amount)),
        FR("📝", "دلیل", esc(reason)),
      ],
    ],
    delivered ? tip("دلیل برای کاربر ارسال شد.") : warn("پرداخت رد شد ولی پیام به کاربر نرسید."),
  );
  const fromAlert =
    onAlert ||
    p.adminAlerts.some((a) => a.message_id === (ctx.callbackQuery?.message as any)?.message_id);
  await editAlerts(ctx, p, adminRejectedCaption(p, u, reason, p.reviewedAt ?? now));
  if (!fromAlert)
    await edit(
      ctx,
      text,
      kb([[`${KEEP_ROW}👤 پروفایل کاربر`, `admin:u:${p.userId}`], back("admin:fpay:0")]),
    );
}

/* ============ cards & settings ============ */

const BANKS: Record<string, string> = {
  meli: "ملی",
  mellat: "ملت",
  saderat: "صادرات",
  pasargad: "پاسارگاد",
  saman: "سامان",
  other: "سایر",
};
const maskCard = (num: string) =>
  `•••• ${num.slice(-4).replace(/\d/g, (d) => String.fromCharCode(0x06f0 + Number(d)))}`;

async function payConfig(ctx: Context) {
  const [s, cards] = await Promise.all([getPaySettings(), listCards()]);
  const card = cards[0] ?? null;
  if (!card) {
    await edit(
      ctx,
      M(
        "⚙️ تنظیمات کارت پذیرنده",
        "هنوز کارتی برای دریافت پرداخت ثبت نشده است.",
        [],
        tip("با دکمهٔ زیر، کارت خود را ثبت کنید."),
      ),
      kb([["➕ ثبت کارت", "admin:cardadd"]], [back("admin:fin")]),
    );
    return;
  }
  const active = s.cardEnabled && card.enabled;
  await edit(
    ctx,
    M(
      "⚙️ تنظیمات کارت پذیرنده",
      "اطلاعات کارت دریافت پرداخت و قوانین سفارش را مدیریت کنید.",
      [
        [
          FR("💳", "شماره کارت", maskCard(card.cardNumber)),
          FR("👤", "صاحب کارت", esc(card.ownerName)),
          FR(active ? "🟢" : "⚪", "وضعیت", active ? "فعال" : "غیرفعال"),
          FR("📉", "حداقل سفارش", money(s.minAmount)),
          FR("📈", "حداکثر سفارش", money(s.maxAmount)),
          FR("⏳", "مهلت پرداخت", `${fa(s.windowMinutes)} دقیقه`),
        ],
      ],
      tip("کاربران این کارت را برای واریز می‌بینند."),
    ),
    kb(
      [
        [`${KEEP_ROW}✏️ ویرایش کارت`, `admin:cardedit:${card.id}`],
        card.enabled
          ? ["⚪ غیرفعال کردن", `admin:cardtg:${card.id}`]
          : ["🟢 فعال کردن", `admin:cardtg:${card.id}`],
      ],
      [
        [`${KEEP_ROW}📉 حداقل`, "admin:paymin"],
        ["📈 حداکثر", "admin:paymax"],
      ],
      [["⏳ مهلت پرداخت", "admin:paywin"]],
      [back("admin:fin")],
    ),
  );
}
async function cardsList(ctx: Context) {
  const cards = await listCards();
  await edit(
    ctx,
    CT(
      "💳 کارت‌ها",
      "کارت‌های دریافت پرداخت.",
      CL("🔢", "تعداد", fa(cards.length)),
      cards.length ? tip("یک کارت را انتخاب کنید.") : tip("هنوز کارتی ثبت نشده است."),
    ),
    kb(
      ...cards.map((c): Btn[] => [
        [`${c.enabled ? "🟢" : "⚪"} ${c.bank} · ${last4(c.cardNumber)}`, `admin:card:${c.id}`],
      ]),
      [["➕ افزودن کارت", "admin:cardadd"]],
      [back("admin:paycfg"), HOME],
    ),
  );
}
async function cardDetail(ctx: Context, c: Card) {
  const n = await count("apexnet_payments", (q) => q.eq("card_id", c.id).eq("status", "approved"));
  await edit(
    ctx,
    CT(`💳 ${esc(c.bank)} · ${last4(c.cardNumber)}`, [
      CL("💳", "شماره کارت", cpCode(c.cardNumber)),
      CL("👤", "صاحب کارت", esc(c.ownerName)),
      CL("🟢", "وضعیت", c.enabled ? "فعال" : "غیرفعال"),
      CL("💰", "دریافتی کل", money(c.totalReceived)),
      CL("🧾", "تعداد پرداخت", fa(n)),
    ]),
    kb(
      [
        ["✏️ ویرایش", `admin:cardedit:${c.id}`],
        c.enabled
          ? ["⚪ غیرفعال کردن", `admin:cardtg:${c.id}`]
          : ["🟢 فعال کردن", `admin:cardtg:${c.id}`],
      ],
      [["🗑️ حذف", `admin:carddel:${c.id}`]],
      [back("admin:cards"), HOME],
    ),
  );
}
const cardConfirmText = (num: string, owner: string, bank: string) =>
  M(
    "✅ کارت ذخیره شود؟",
    undefined,
    [
      [
        FR("💳", "شماره کارت", maskCard(num)),
        FR("👤", "صاحب کارت", esc(owner)),
        FR("🏦", "بانک", esc(bank)),
      ],
    ],
    tip("بعد از ذخیره، این کارت برای دریافت پرداخت نمایش داده می‌شود."),
  );
const bankKb = () =>
  kb(
    [
      ["ملی", "admin:cardbk:meli"],
      ["ملت", "admin:cardbk:mellat"],
      ["صادرات", "admin:cardbk:saderat"],
    ],
    [
      ["پاسارگاد", "admin:cardbk:pasargad"],
      ["سامان", "admin:cardbk:saman"],
      ["سایر", "admin:cardbk:other"],
    ],
    [CANCEL],
  );

async function cardRoute(
  ctx: Context,
  a: string,
  b: string | undefined,
  c: string | undefined,
  adminId: string,
  adminUserId: number | null,
  ask: (state: string, prompt: string) => Promise<void>,
): Promise<boolean | null> {
  switch (a) {
    case "pay":
      if (isUuid(b)) await paymentDetail(ctx, b!);
      return true;
    case "payimg": {
      if (b === undefined || !isUuid(b)) return false;
      const p = await getCardPayment(b);
      const fileId = p?.receiptFileId;
      if (p !== null && fileId !== null && fileId !== undefined) {
        const messageId = ctx.callbackQuery?.message?.message_id;
        const options = {
          caption: M("🖼️ رسید پرداخت", undefined, [
            [R("🆔", "پرداخت", cpCode(p.publicId)), R("💰", "مبلغ", money(p.amount))],
          ]),
          parse_mode: "HTML" as const,
          ...(messageId === undefined ? {} : { reply_parameters: { message_id: messageId } }),
        };
        // A receipt sent as an image file cannot be shown as a photo; send it as a file instead.
        await ctx
          .replyWithPhoto(fileId, options)
          .catch(() => ctx.replyWithDocument(fileId, options));
      }
      return true;
    }
    case "payok":
      if (isUuid(b)) await approveConfirm(ctx, b!);
      return true;
    case "payokc":
      if (isUuid(b)) await approvePayment(ctx, b!, adminId);
      return true;
    case "payno": {
      if (!isUuid(b)) return false;
      const p = await getCardPayment(b!);
      if (!p) return edit(ctx, GENERIC_ERROR, homeOnly()).then(() => true);
      if (p.status !== "pending") {
        await alreadyHandled(ctx, p);
        return true;
      }
      const message = ctx.callbackQuery?.message;
      if (
        message !== undefined &&
        p.adminAlerts.some(
          (alert) =>
            alert.message_id === message.message_id && alert.chat_id === String(message.chat.id),
        )
      ) {
        // The receipt photo is removed: the reason list is a text-only message.
        const shown = await alertAsText(
          ctx,
          message.chat.id,
          message.message_id,
          rejectReasonText(),
          rejectReasonKb(p),
        );
        await moveAlert(p.id, String(message.chat.id), message.message_id, shown);
        return true;
      }
      await edit(
        ctx,
        M(
          "❌ رد پرداخت",
          "دلیل رد را انتخاب کنید.",
          [],
          tip("دلیل انتخاب‌شده مستقیم برای کاربر ارسال می‌شود."),
        ),
        kb(
          [
            [`${KEEP_ROW}💰 مبلغ مطابقت ندارد`, `admin:paynor:${p.id}:amt`],
            ["🧾 رسید نامعتبر است", `admin:paynor:${p.id}:inv`],
          ],
          [[`${KEEP_ROW}💳 واریز به کارت دیگری`, `admin:paynor:${p.id}:card`]],
          [["✏️ دلیل دلخواه", `admin:payrc:${p.id}`]],
          [back(`admin:pay:${p.id}`)],
        ),
      );
      return true;
    }
    case "payrj": {
      // A preset reason tapped on the receipt alert rejects at once with that label.
      const reason = c === undefined ? undefined : REJECT_PRESETS[c];
      if (!isUuid(b) || reason === undefined) return false;
      await rejectPayment(ctx, b!, adminId, reason);
      return true;
    }
    case "payrjb": {
      // Back from the reason list: restore the original receipt alert.
      if (!isUuid(b)) return false;
      const p = await getCardPayment(b!);
      const message = ctx.callbackQuery?.message;
      if (!p || message === undefined) return edit(ctx, GENERIC_ERROR, homeOnly()).then(() => true);
      if (p.status !== "pending") {
        await alreadyHandled(ctx, p);
        return true;
      }
      const u = await findUser(p.userId);
      if (!u) return edit(ctx, GENERIC_ERROR, homeOnly()).then(() => true);
      const fileId = p.receiptFileId;
      if (fileId === null) {
        await editAlertMessage(
          ctx,
          message.chat.id,
          message.message_id,
          adminAlertCaption(p, u, null),
          adminAlertKeyboard(p),
        );
        return true;
      }
      // Text cannot become a photo again: drop the reason list and send the receipt anew.
      await ctx.api.deleteMessage(message.chat.id, message.message_id).catch(() => undefined);
      const options = {
        caption: adminAlertCaption(p, u, null),
        parse_mode: "HTML" as const,
        reply_markup: adminAlertKeyboard(p),
      };
      const sent = await ctx.api
        .sendPhoto(message.chat.id, fileId, options)
        .catch(() => ctx.api.sendDocument(message.chat.id, fileId, options));
      await moveAlert(p.id, String(message.chat.id), message.message_id, sent.message_id);
      return true;
    }
    case "payrjc": {
      // Custom reason: the next text from this admin rejects the receipt on this alert.
      if (!isUuid(b)) return false;
      const p = await getCardPayment(b!);
      const message = ctx.callbackQuery?.message;
      if (!p || message === undefined || !adminUserId)
        return edit(ctx, GENERIC_ERROR, homeOnly()).then(() => true);
      if (p.status !== "pending") {
        await alreadyHandled(ctx, p);
        return true;
      }
      const shown = await alertAsText(
        ctx,
        message.chat.id,
        message.message_id,
        rejectCustomText(),
        rejectCustomKb(p),
      );
      await moveAlert(p.id, String(message.chat.id), message.message_id, shown);
      await setChatState(adminUserId, `admin:payrjc:${p.id}:${shown}`);
      return true;
    }
    case "paynor": {
      if (!isUuid(b) || !c || !REJECT_REASONS[c]) return false;
      const p = await getCardPayment(b!);
      if (!p) return edit(ctx, GENERIC_ERROR, homeOnly()).then(() => true);
      if (p.status !== "pending") {
        await alreadyHandled(ctx, p);
        return true;
      }
      const u = await findUser(p.userId);
      await edit(
        ctx,
        M(
          "⚠️ تأیید رد پرداخت",
          "پرداخت زیر رد شود؟ دلیل برای کاربر ارسال می‌شود.",
          [
            [
              FR("👤", "کاربر", payUserName(u)),
              FR("💰", "مبلغ", money(p.amount)),
              FR("📝", "دلیل", esc(REJECT_REASONS[c]!)),
            ],
          ],
          tip("پس از تأیید، این دلیل برای کاربر ارسال می‌شود."),
        ),
        kb(
          [["❌ بله، رد کن", `admin:paynord:${p.id}:${c}`]],
          [["↩️ انصراف", `admin:payno:${p.id}`]],
        ),
      );
      return true;
    }
    case "paynord":
      if (isUuid(b) && c && REJECT_REASONS[c])
        await rejectPayment(ctx, b!, adminId, REJECT_REASONS[c]!);
      return true;
    case "payrc":
      if (isUuid(b))
        await ask(
          `admin:payrsn:${b}`,
          M("✏️ دلیل رد", "دلیل را بنویسید و بفرستید.", [], tip("حداکثر ۲۰۰ کاراکتر.")),
        );
      return true;
    case "paynocustok": {
      if (!isUuid(b) || !adminUserId) return false;
      const requester = await findUser(adminUserId);
      const stateLive =
        requester?.chatStateExpiresAt && requester.chatStateExpiresAt.getTime() > Date.now();
      const stMatch = stateLive
        ? requester?.chatState?.match(new RegExp(`^admin:paynocustom:${b}:(.+)$`))
        : null;
      if (!stMatch) return false;
      const decodedReason = Buffer.from(stMatch[1]!, "base64").toString("utf8");
      await setChatState(adminUserId, null);
      await rejectPayment(ctx, b!, adminId, decodedReason);
      return true;
    }
    case "paycfg":
      await payConfig(ctx);
      return true;
    case "paytg": {
      const s = await getPaySettings();
      // Disabling removes card-to-card from checkout for every buyer at once, so it
      // needs the standard two-step confirmation; re-enabling does not.
      if (s.cardEnabled) {
        await edit(
          ctx,
          M(
            "⚠️ شارژ کیف‌پول بسته می‌شود",
            "با خاموش‌کردن کارت‌به‌کارت، هیچ روشی برای شارژ باقی نمی‌ماند.",
            [],
            tip("مطمئن هستید؟"),
          ),
          kb([
            [`${KEEP_ROW}✅ بله، خاموش شود`, "admin:paytgoff"],
            ["❌ انصراف", "admin:paycfg"],
          ]),
        );
        return true;
      }
      await updatePaySettings({ card_enabled: true });
      await audit(adminId, "card_method_toggle", "settings", "payment", { enabled: true });
      await payConfig(ctx);
      return true;
    }
    case "paytgoff": {
      await updatePaySettings({ card_enabled: false });
      await audit(adminId, "card_method_toggle", "settings", "payment", { enabled: false });
      await payConfig(ctx);
      return true;
    }
    case "paymin":
      await ask(
        "admin:paymin",
        M("📉 حداقل سفارش", "حداقل مبلغ سفارش را به تومان بفرستید.", [], tip("مثال: 50000")),
      );
      return true;
    case "paymax":
      await ask(
        "admin:paymax",
        M("📈 حداکثر سفارش", "حداکثر مبلغ سفارش را به تومان بفرستید.", [], tip("مثال: 5000000")),
      );
      return true;
    case "paywin":
      await ask(
        "admin:paywin",
        M(
          "⏳ مهلت پرداخت",
          "مهلت پرداخت را به دقیقه بفرستید.",
          [],
          tip("بین ۵ تا ۱۸۰ دقیقه؛ مثال: 30"),
        ),
      );
      return true;
    case "cards":
      await cardsList(ctx);
      return true;
    case "card": {
      const card = isUuid(b) ? await getCard(b!) : null;
      if (card) await cardDetail(ctx, card);
      return true;
    }
    case "cardadd":
      await ask(
        "admin:cardnum",
        M(
          "💳 شماره کارت",
          "شماره‌ی ۱۶ رقمی کارت را بفرستید.",
          [],
          tip("با اعداد فارسی یا انگلیسی، بدون فاصله."),
        ),
      );
      return true;
    case "cardedit": {
      const card = isUuid(b) ? await getCard(b!) : null;
      if (card)
        await ask(
          `admin:cardnum:${card.id}`,
          M(
            "💳 شماره کارت",
            "شماره‌ی ۱۶ رقمی کارت را بفرستید.",
            [],
            tip("با اعداد فارسی یا انگلیسی، بدون فاصله."),
          ),
        );
      return true;
    }
    case "cardtg": {
      const card = isUuid(b) ? await getCard(b!) : null;
      if (!card) return true;
      // Disabling a card hides it from checkout for every buyer at once, so it needs
      // the standard two-step confirmation; re-enabling does not.
      if (card.enabled) {
        await edit(
          ctx,
          M(
            "⚠️ غیرفعالسازی کارت",
            `کارت ${esc(card.bank)} · ${last4(card.cardNumber)} غیرفعال شود؟ کاربران دیگر نمی‌توانند با این کارت پرداخت کنند.`,
            [],
            tip("می‌توانید بعداً دوباره فعالش کنید."),
          ),
          kb([
            ["⚪ تأیید غیرفعال‌سازی", `admin:cardtgoff:${card.id}`],
            ["❌ انصراف", "admin:paycfg"],
          ]),
        );
        return true;
      }
      unwrap(
        await adminDb()
          .from("apexnet_payment_cards" as any)
          .update({ enabled: !card.enabled })
          .eq("id", card.id)
          .select("id"),
      );
      await audit(adminId, "card_toggle", "card", card.id, {
        enabled: !card.enabled,
        last4: last4(card.cardNumber),
      });
      await payConfig(ctx);
      return true;
    }
    case "cardtgoff": {
      const card = isUuid(b) ? await getCard(b!) : null;
      if (!card) return true;
      unwrap(
        await adminDb()
          .from("apexnet_payment_cards" as any)
          .update({ enabled: false })
          .eq("id", card.id)
          .select("id"),
      );
      await audit(adminId, "card_toggle", "card", card.id, {
        enabled: false,
        last4: last4(card.cardNumber),
      });
      await edit(
        ctx,
        M(
          "✅ کارت غیرفعال شد",
          undefined,
          [],
          tip("تا فعالسازی دوباره، کاربران این کارت را نمی‌بینند."),
        ),
        kb([back("admin:paycfg")]),
      );
      return true;
    }
    case "carddel":
    case "carddelok": {
      const card = isUuid(b) ? await getCard(b!) : null;
      if (!card) return true;
      const open = await count("apexnet_payments", (q) =>
        q.eq("card_id", card.id).in("status", ["pending", "pending_receipt"]),
      );
      if (open > 0) {
        await edit(
          ctx,
          CT(
            "⚠️ حذف ممکن نیست",
            `${fa(open)} پرداخت باز روی این کارت ثبت شده است.`,
            tip("ابتدا پرداخت‌ها را بررسی کنید یا کارت را غیرفعال کنید."),
          ),
          kb([back(`admin:card:${card.id}`)]),
        );
        return true;
      }
      if (a === "carddel") {
        await edit(
          ctx,
          CT(
            "⚠️ حذف کارت",
            `آیا از حذف کارت ${esc(card.bank)} · ${last4(card.cardNumber)} مطمئن هستید؟`,
            warn("سابقه‌ی پرداخت‌ها حفظ می‌شود."),
          ),
          kb([
            ["🗑️ تأیید حذف", `admin:carddelok:${card.id}`],
            ["❌ انصراف", `admin:card:${card.id}`],
          ]),
        );
        return true;
      }
      unwrap(
        await adminDb()
          .from("apexnet_payment_cards" as any)
          .delete()
          .eq("id", card.id)
          .select("id"),
      );
      await audit(adminId, "card_delete", "card", card.id, { last4: last4(card.cardNumber) });
      await edit(
        ctx,
        CT("✅ کارت حذف شد", `کارت ${esc(card.bank)} · ${last4(card.cardNumber)} حذف شد.`),
        kb([back("admin:cards"), HOME]),
      );
      return true;
    }
    case "cardbk": {
      const me = adminUserId ? await findUser(adminUserId) : null;
      const live = me?.chatStateExpiresAt && me.chatStateExpiresAt.getTime() > Date.now();
      const add = live ? me?.chatState?.match(/^admin:cardbank:(\d{16}):(.+)$/) : null;
      const editDraft = live
        ? me?.chatState?.match(/^admin:cardbank:([0-9a-f-]{36}):(\d{16}):(.+)$/i)
        : null;
      const num = add?.[1] ?? editDraft?.[2];
      const encodedOwner = add?.[2] ?? editDraft?.[3];
      if (!num || !encodedOwner || !BANKS[b ?? ""]) {
        await edit(
          ctx,
          M(
            "⌛ زمان عملیات تمام شد",
            "دوباره از ثبت کارت شروع کنید.",
            [],
            tip("از دکمهٔ «➕ ثبت کارت» دوباره شروع کنید."),
          ),
          kb([["➕ ثبت کارت", "admin:cardadd"]]),
        );
        return true;
      }
      const owner = decodeURIComponent(encodedOwner);
      const state = editDraft?.[1]
        ? `admin:cardconf:${editDraft[1]}:${num}:${encodedOwner}:${encodeURIComponent(BANKS[b!]!)}`
        : `admin:cardconf:${num}:${encodedOwner}:${encodeURIComponent(BANKS[b!]!)}`;
      await setChatState(adminUserId!, state);
      await edit(
        ctx,
        cardConfirmText(num, owner, BANKS[b!]!),
        kb([["✅ ذخیره", "admin:cardsave"], CANCEL]),
      );
      return true;
    }
    case "cardsave": {
      const me = adminUserId ? await findUser(adminUserId) : null;
      const live = me?.chatStateExpiresAt && me.chatStateExpiresAt.getTime() > Date.now();
      const add = live ? me?.chatState?.match(/^admin:cardconf:(\d{16}):([^:]+):([^:]+)$/) : null;
      const editDraft = live
        ? me?.chatState?.match(/^admin:cardconf:([0-9a-f-]{36}):(\d{16}):([^:]+):([^:]+)$/i)
        : null;
      const num = add?.[1] ?? editDraft?.[2];
      const encodedOwner = add?.[2] ?? editDraft?.[3];
      const encodedBank = add?.[3] ?? editDraft?.[4];
      if (!num || !encodedOwner || !encodedBank) {
        await edit(
          ctx,
          M(
            "⌛ زمان عملیات تمام شد",
            "دوباره از ثبت کارت شروع کنید.",
            [],
            tip("از دکمهٔ «➕ ثبت کارت» دوباره شروع کنید."),
          ),
          kb([["➕ ثبت کارت", "admin:cardadd"]]),
        );
        return true;
      }
      const values = {
        card_number: num,
        owner_name: decodeURIComponent(encodedOwner),
        bank: decodeURIComponent(encodedBank),
      };
      let row: any;
      if (editDraft?.[1]) {
        row = unwrap(
          await adminDb()
            .from("apexnet_payment_cards" as any)
            .update(values)
            .eq("id", editDraft[1])
            .select("*")
            .single(),
        );
      } else {
        const cards = await listCards();
        row = unwrap(
          await adminDb()
            .from("apexnet_payment_cards" as any)
            .insert({ ...values, sort_order: cards.length })
            .select("*")
            .single(),
        );
      }
      await updatePaySettings({ card_enabled: true });
      await setChatState(adminUserId!, null);
      await audit(adminId, editDraft?.[1] ? "card_edit" : "card_add", "card", row.id, {
        last4: last4(num),
      });
      await edit(
        ctx,
        M(
          "✅ کارت ذخیره شد",
          undefined,
          [
            [
              FR("🏦", "بانک", esc(values.bank)),
              FR("💳", "شماره", maskCard(num)),
              FR("👤", "صاحب کارت", esc(values.owner_name)),
            ],
          ],
          tip("این کارت از الان برای پرداخت‌های جدید نمایش داده می‌شود."),
        ),
        kb([back("admin:paycfg")]),
      );
      return true;
    }
  }
  return null;
}

export type CardSettingKind = "min" | "max" | "window";
export function validRejectionReason(reason: string): boolean {
  const length = reason.trim().length;
  return length >= 1 && length <= 200;
}
export function parseCardNumberInput(input: string): string | null {
  const digits = toLatinDigits(input.trim());
  return /^\d{16}$/.test(digits) ? digits : null;
}
export function cardSettingError(
  kind: CardSettingKind,
  value: number | null,
  min: number,
  max: number,
): string | null {
  if (value === null || value <= 0) return "یک عدد مثبت بفرستید.";
  if (kind === "min" && value >= max) return "حداقل باید کمتر از حداکثر باشد.";
  if (kind === "max" && value <= min) return "حداکثر باید بیشتر از حداقل باشد.";
  if (kind === "window" && (value < 5 || value > 180)) return "مهلت باید بین ۵ تا ۱۸۰ دقیقه باشد.";
  return null;
}

/** Card-to-card admin text states. Returns true when handled. */
async function cardText(
  ctx: Context,
  admin: User,
  state: string,
  text: string,
  adminId: string,
): Promise<boolean> {
  const done = () => setChatState(admin.id, null);
  let m: RegExpMatchArray | null;
  if ((m = state.match(/^admin:payrjc:([0-9a-f-]{36}):(\d+)$/i))) {
    // Custom reason typed for a receipt alert: remove the typed message and finish on the alert.
    const reason = text.trim();
    if (ctx.chat && ctx.message)
      await ctx.api.deleteMessage(ctx.chat.id, ctx.message.message_id).catch(() => undefined);
    if (!validRejectionReason(reason)) {
      await say(
        ctx,
        M("⚠️ دلیل نامعتبر", "دلیل باید بین ۱ تا ۲۰۰ کاراکتر باشد.", [], tip("دوباره بفرستید.")),
      );
      return true;
    }
    await done();
    await rejectPayment(ctx, m[1]!, adminId, reason, true);
    return true;
  }
  if ((m = state.match(/^admin:payrsn:([0-9a-f-]{36})$/i))) {
    const reason = text.trim();
    if (!validRejectionReason(reason)) {
      await say(
        ctx,
        M("⚠️ دلیل نامعتبر", "دلیل باید بین ۱ تا ۲۰۰ کاراکتر باشد.", [], tip("دوباره بفرستید.")),
        cancelOnly(),
      );
      return true;
    }
    const pendingPayment = await getCardPayment(m[1]!);
    if (!pendingPayment) {
      await done();
      await say(ctx, GENERIC_ERROR, homeOnly());
      return true;
    }
    if (pendingPayment.status !== "pending") {
      await done();
      await alreadyHandled(ctx, pendingPayment);
      return true;
    }
    const payUser = await findUser(pendingPayment.userId);
    await setChatState(
      admin.id,
      `admin:paynocustom:${m[1]}:${Buffer.from(reason, "utf8").toString("base64")}`,
    );
    await say(
      ctx,
      M(
        "⚠️ تأیید رد پرداخت",
        "پرداخت زیر رد شود؟ دلیل برای کاربر ارسال می‌شود.",
        [
          [
            FR("👤", "کاربر", payUserName(payUser)),
            FR("💰", "مبلغ", money(pendingPayment.amount)),
            FR("📝", "دلیل", esc(reason)),
          ],
        ],
        tip("پس از تأیید، این دلیل برای کاربر ارسال می‌شود."),
      ),
      kb([["❌ بله، رد کن", `admin:paynocustok:${m[1]}`]], [["↩️ انصراف", `admin:payno:${m[1]}`]]),
    );
    return true;
  }
  if (state === "admin:paymin" || state === "admin:paymax" || state === "admin:paywin") {
    const n = parseAmount(text);
    const settings = await getPaySettings();
    const kind: CardSettingKind =
      state === "admin:paymin" ? "min" : state === "admin:paymax" ? "max" : "window";
    const error = cardSettingError(kind, n, settings.minAmount, settings.maxAmount);
    if (error) {
      await say(
        ctx,
        M(
          "⚠️ مقدار نامعتبر",
          error,
          [],
          tip(kind === "window" ? "دوباره بفرستید، مثال: 30" : "عدد دیگری بفرستید."),
        ),
        cancelOnly(),
      );
      return true;
    }
    const value = n!;
    const col =
      kind === "min"
        ? "min_amount_toman"
        : kind === "max"
          ? "max_amount_toman"
          : "pay_window_minutes";
    await updatePaySettings({ [col]: value });
    await done();
    await audit(adminId, "card_settings", "settings", "payment", { [col]: value });
    const label =
      kind === "min"
        ? "حداقل سفارش جدید"
        : kind === "max"
          ? "حداکثر سفارش جدید"
          : "مهلت پرداخت جدید";
    const emoji = kind === "min" ? "📉" : kind === "max" ? "📈" : "⏳";
    await say(
      ctx,
      M(
        "✅ تنظیمات ذخیره شد",
        undefined,
        [[FR(emoji, label, kind === "window" ? `${fa(value)} دقیقه` : money(value))]],
        tip(kind === "window" ? "از پرداخت بعدی اعمال می‌شود." : "از سفارش بعدی اعمال می‌شود."),
      ),
      kb([back("admin:paycfg")]),
    );
    return true;
  }

  const editNum = state.match(/^admin:cardnum:([0-9a-f-]{36})$/i);
  if (state === "admin:cardnum" || editNum) {
    const num = parseCardNumberInput(text);
    if (!num) {
      await say(
        ctx,
        M(
          "⚠️ شماره کارت نامعتبر",
          "شماره‌ی کارت باید ۱۶ رقم باشد.",
          [],
          tip("فقط عدد، بدون فاصله یا خط فاصله."),
        ),
        cancelOnly(),
      );
      return true;
    }
    await setChatState(
      admin.id,
      editNum?.[1] ? `admin:cardowner:${editNum[1]}:${num}` : `admin:cardowner:${num}`,
    );
    await say(
      ctx,
      M(
        "👤 نام صاحب کارت",
        "نام و نام خانوادگی صاحب کارت را بنویسید.",
        [],
        tip("دقیقاً مطابق نام ثبت‌شده روی کارت باشد."),
      ),
      cancelOnly(),
    );
    return true;
  }

  const editOwner = state.match(/^admin:cardowner:([0-9a-f-]{36}):(\d{16})$/i);
  const addOwner = state.match(/^admin:cardowner:(\d{16})$/);
  if (editOwner || addOwner) {
    const owner = text.trim().slice(0, 80);
    if (!owner) return true;
    const editId = editOwner?.[1];
    const num = editOwner?.[2] ?? addOwner?.[1] ?? "";
    if (!num) return true;
    await setChatState(
      admin.id,
      editId
        ? `admin:cardbank:${editId}:${num}:${encodeURIComponent(owner)}`
        : `admin:cardbank:${num}:${encodeURIComponent(owner)}`,
    );
    await say(
      ctx,
      M(
        "🏦 بانک",
        "نام بانک را بنویسید یا انتخاب کنید.",
        [],
        tip("اگر بانک در لیست نیست، نامش را تایپ کنید."),
      ),
      bankKb(),
    );
    return true;
  }

  const editBank = state.match(/^admin:cardbank:([0-9a-f-]{36}):(\d{16}):(.+)$/i);
  const addBank = state.match(/^admin:cardbank:(\d{16}):(.+)$/);
  if (editBank || addBank) {
    const bank = text.trim().slice(0, 40);
    if (!bank) return true;
    const editId = editBank?.[1];
    const num = editBank?.[2] ?? addBank?.[1] ?? "";
    const encodedOwner = editBank?.[3] ?? addBank?.[2] ?? "";
    if (!num || !encodedOwner) return true;
    await setChatState(
      admin.id,
      editId
        ? `admin:cardconf:${editId}:${num}:${encodedOwner}:${encodeURIComponent(bank)}`
        : `admin:cardconf:${num}:${encodedOwner}:${encodeURIComponent(bank)}`,
    );
    await say(
      ctx,
      cardConfirmText(num, decodeURIComponent(encodedOwner), bank),
      kb([["✅ ذخیره", "admin:cardsave"], CANCEL]),
    );
    return true;
  }

  // Compatibility for edit prompts sent before the full three-step card wizard.
  if ((m = state.match(/^admin:cardown:([0-9a-f-]{36})$/i))) {
    const owner = text.trim().slice(0, 80);
    if (!owner) return true;
    unwrap(
      await adminDb()
        .from("apexnet_payment_cards" as any)
        .update({ owner_name: owner })
        .eq("id", m[1])
        .select("id"),
    );
    await done();
    await audit(adminId, "card_edit", "card", m[1]!, {});
    await say(ctx, M("✅ کارت ذخیره شد", "نام صاحب کارت تغییر کرد."), kb([back("admin:paycfg")]));
    return true;
  }
  return false;
}

async function ordersHome(ctx: Context) {
  const [all, paid, proc, done, failed] = await Promise.all([
    count("apexnet_services"),
    count("apexnet_payments", (q) => q.eq("status", "paid")),
    count("apexnet_services", (q) => q.eq("status", "provisioning")),
    count("apexnet_services", (q) => q.in("status", ["active", "expired"])),
    count("apexnet_services", (q) => q.eq("status", "failed")),
  ]);
  await edit(
    ctx,
    M(
      "🧾 مدیریت سفارش‌ها",
      "پیگیری و مدیریت سفارش‌های کاربران.",
      [
        [
          R("🧾", "کل سفارش‌ها", all),
          R("💵", "پرداخت‌شده", paid),
          R("🟡", "در حال پردازش", proc),
          R("✅", "تکمیل‌شده", done),
          R("🔴", "ناموفق", failed),
        ],
      ],
      all === 0
        ? tip("هنوز سفارشی ثبت نشده است.")
        : failed > 0
          ? warn(`${fa(failed)} سفارش ناموفق نیازمند بررسی است.`)
          : proc > 0
            ? tip(`${fa(proc)} سفارش در حال پردازش است.`)
            : tip("همه سفارش‌ها با موفقیت پردازش شده‌اند."),
    ),
    kb(
      [
        ["📋 همه سفارش‌ها", "admin:ol:all:0"],
        ["💵 پرداخت‌شده", "admin:ol:paid:0"],
      ],
      [
        ["🟡 در حال پردازش", "admin:ol:provisioning:0"],
        ["🔴 ناموفق", "admin:ol:failed:0"],
      ],
      [back("admin:home"), HOME],
    ),
  );
}

const ORDER_TITLE: Record<string, string> = {
  all: "📋 همه سفارش‌ها",
  paid: "💵 سفارش‌های پرداخت‌شده",
  provisioning: "🟡 سفارش‌های در حال پردازش",
  failed: "🔴 سفارش‌های ناموفق",
};

async function ordersList(ctx: Context, filter: string, page: number) {
  let q = adminDb().from("apexnet_services").select("*", { count: "exact" });
  if (filter === "paid") q = q.in("status", ["active", "expired", "cancelled"]);
  else if (filter !== "all") q = q.eq("status", filter);
  const r = await q
    .order("created_at", { ascending: false })
    .range(page * ITEM_PAGE, page * ITEM_PAGE + ITEM_PAGE - 1);
  if (r.error) throw new Error(r.error.message);
  const rows = (r.data ?? []).map(mapService);
  const total = r.count ?? 0;
  await edit(
    ctx,
    M(
      ORDER_TITLE[filter] ?? "🧾 سفارش‌ها",
      "فهرست سفارش‌ها، جدیدترین اول.",
      [countRows(total, page, ITEM_PAGE)],
      total ? tip("برای مشاهده جزئیات روی هر سفارش بزنید.") : tip("سفارشی در این بخش وجود ندارد."),
    ),
    kb(
      ...itemList(rows.map((s): Btn => [orderItemLabel(s.publicId, s.status), `admin:o:${s.id}`])),
      pagerRow(`admin:ol:${filter}`, page, total, ITEM_PAGE),
      [back("admin:ord")],
    ),
  );
}

async function orderPayment(id: string): Promise<any> {
  return unwrap(
    await adminDb().from("apexnet_payments").select("*").eq("provider_reference", id).maybeSingle(),
  );
}

async function orderDetail(ctx: Context, id: string) {
  const s = await findService(id);
  if (!s)
    return edit(ctx, M("ℹ️ سفارش پیدا نشد", "سفارش مورد نظر در سیستم وجود ندارد."), homeOnly());
  const [u, srv, p] = await Promise.all([
    findUser(s.userId),
    findServer(s.serverId),
    orderPayment(id),
  ]);
  await edit(
    ctx,
    orderDetailText(s, u, srv, p),
    kb(
      [["📦 جزئیات سرویس", `admin:s:${id}`]],
      [[REFRESH, `admin:o:${id}`]],
      s.status === "provisioning" ? [["↩️ لغو و بازگشت وجه", `admin:ocan:${id}`]] : [],
      [back("admin:ord")],
    ),
  );
}

export function orderDetailText(
  s: Service,
  u: User | null,
  srv: Server | null,
  p: { status: string; amount_toman: number | string } | null,
): string {
  const order: [string, string] =
    s.status === "provisioning"
      ? ["🟡", "در حال پردازش"]
      : s.status === "failed"
        ? ["🔴", "ناموفق"]
        : s.status === "cancelled"
          ? ["⚪", "متوقف"]
          : ["✅", "تکمیل‌شده"];
  const pay: [string, string] = p ? (PAY[p.status] ?? ["⚪", p.status]) : ["⚪", "ثبت نشده"];
  return M(
    "🧾 جزئیات سفارش",
    "اطلاعات کامل این سفارش.",
    [
      [
        R("🆔", "شناسه", code(s.publicId)),
        R("👤", "کاربر", u ? payUserName(u) : `#${s.userId}`),
        R("🖥", "سرور", srv ? `${esc(srv.flag)} ${esc(srv.name)}` : "—"),
      ],
      [
        R("📶", "حجم", serviceVolume(s)),
        R("📅", "مدت", `${fa(s.durationDays)} روز`),
        R("💵", "مبلغ", p ? money(Number(p.amount_toman)) : "ثبت نشده"),
      ],
      [
        R(pay[0], "پرداخت", pay[1]),
        R(
          svcE(s.status),
          "راه‌اندازی",
          svcL(s.status) + (s.provisioningError ? ` (${esc(s.provisioningError)})` : ""),
        ),
        R(order[0], "سفارش", order[1]),
      ],
    ],
    s.status === "provisioning"
      ? tip("می‌توانید سفارش را لغو و مبلغ را به کیف پول کاربر برگردانید.")
      : s.status === "failed"
        ? warn("این سفارش ناموفق بوده است.")
        : tip("این سفارش پردازش شده است."),
  );
}

/* ============ 8. support ============ */

const RS = (emoji: string, label: string, value: string | number) =>
  markLine(`${emoji} ${label}: ${typeof value === "number" ? fa(value) : value || "—"}`);
const tkE = (s: string) => TK[s]?.[0] ?? "⚪";
const tkL = (s: string) => TK[s]?.[1] ?? s;
const PRIO_E: Record<string, string> = { low: "⚪", normal: "🟡", high: "🟠", urgent: "🔴" };
const prioE = (p: string) => PRIO_E[p] ?? "⚪";
const prioL = (p: string) => PRIO[p] ?? p;
const thisTicket = (id: string): Btn => ["📋 همین درخواست", `admin:t:${id}`];
// Keep this presentation builder local: unrelated admin and user messages remain unchanged.
const TM = (
  title: string,
  description: string,
  rows: string[] = [],
  next: string,
  quote?: string,
) => {
  const space = title.indexOf(" ");
  return M(
    `<b>${title.slice(0, space)} ${title.slice(space + 1)}</b>`,
    description,
    [rows, quote === undefined ? [] : [`<blockquote>${esc(quote)}</blockquote>`]],
    tip(next),
  );
};
const ticketCodeRow = (publicId: string) => RS("🔖", "کد درخواست", code(publicId));
const ticketNav = () => [back("admin:sup"), HOME];
const ticketSavedKb = (id: string) =>
  kb([thisTicket(id), ["📋 درخواست بعدی", "admin:tnext"]], ticketNav());
const ticketNotFound = () =>
  TM(
    "⚠️ درخواست یافت نشد",
    "این درخواست حذف شده یا قابل دسترس نیست.",
    [],
    "به فهرست درخواست‌ها برگردید.",
  );
const ticketNotFoundKb = () => kb([["📋 درخواست‌ها", "admin:sup"], HOME]);
function ticketWaiting(date: Date) {
  if (!Number.isFinite(date.getTime())) return "—";
  const minutes = Math.max(0, Math.floor((Date.now() - date.getTime()) / 60000));
  return minutes < 60
    ? `${fa(minutes)} دقیقه`
    : minutes < 1440
      ? `${fa(Math.floor(minutes / 60))} ساعت`
      : `${fa(Math.floor(minutes / 1440))} روز`;
}
function latestTicketMessage(description: string) {
  const parts = description.split(/\n\n\[کاربر - [^\n]*?\]: /);
  const latest = parts[parts.length - 1] || "—";
  return latest.length > 300 ? latest.slice(0, 300) + "…" : latest;
}

async function supportHome(ctx: Context) {
  const btn = (s: string): Btn => [`${tkE(s)} ${tkL(s)}`, `admin:tl:${s}:0`];
  await edit(
    ctx,
    "<b>💬 مرکز پشتیبانی</b>\n\nمدیریت درخواست‌های پشتیبانی کاربران.\nیکی از وضعیت‌ها را انتخاب کنید.\n\n💡 در صورت وجود درخواست جدید، اطلاع داده می‌شود.",
    kb(
      [btn("open"), btn("in_progress")],
      [btn("waiting_user"), btn("resolved")],
      [btn("closed")],
      [back("admin:home"), HOME],
    ),
  );
}

const TPAGE = 5;
const tWhen = (d: Date) =>
  Number.isFinite(d.getTime()) ? `\u200F${JTIME.format(d)} | ${JDATE.format(d)}` : "—";
const cut15 = (v: string) => (v.length > 15 ? v.slice(0, 15) + "…" : v);
async function ticketsList(ctx: Context, status: string, page: number) {
  const r = await adminDb()
    .from("apexnet_support_tickets")
    .select("*", { count: "exact" })
    .eq("status", status)
    .order("created_at", { ascending: false })
    .range(page * TPAGE, page * TPAGE + TPAGE - 1);
  if (r.error) throw new Error(r.error.message);
  const rows = (r.data ?? []).map(mapTicket);
  const total = r.count ?? 0;
  const title = `<b>${tkE(status)} درخواست‌های ${tkL(status)}</b>`;
  if (!total) {
    await edit(ctx, `${title}\n\nدرخواستی در این وضعیت وجود ندارد.`, kb([back("admin:sup")]));
    return;
  }
  const nm = await names(rows.map((t) => t.userId));
  const nav: Btn[] = [];
  if (page > 0) nav.push(["⬅️ قبلی", `admin:tl:${status}:${page - 1}`]);
  if ((page + 1) * TPAGE < total) nav.push(["➡️ بعدی", `admin:tl:${status}:${page + 1}`]);
  await edit(
    ctx,
    `${title}\n\nتعداد: <b>${fa(total)}</b>\nصفحه: ${fa(page + 1)} از ${fa(Math.max(1, Math.ceil(total / TPAGE)))}`,
    kb(
      ...rows.map((t): Btn[] => [
        [
          `${t.publicId} | ${cut15(nm.get(t.userId) ?? "—")} | ${JTIME.format(t.createdAt)}`,
          `admin:t:${t.id}`,
        ],
      ]),
      nav,
      [back("admin:sup")],
    ),
  );
}

function ticketKb(id: string, userId: number, status: string) {
  return kb(
    [
      ["✍️ پاسخ", `admin:treply:${id}`],
      ["⏳ در حال بررسی", `admin:tset:${id}:in_progress`],
    ],
    [
      ["✅ حل‌شده", `admin:tset:${id}:resolved`],
      ["⚪ بستن", `admin:tset:${id}:closed`],
    ],
    [["👤 پروفایل کاربر", `admin:u:${userId}`]],
    [back(`admin:tl:${status}:0`)],
  );
}
async function ticketRow(id: string) {
  const row = unwrap(
    await adminDb().from("apexnet_support_tickets").select("*").eq("id", id).maybeSingle(),
  );
  return row ? mapTicket(row) : null;
}
async function ticketUserName(userId: number) {
  const u = await findUser(userId);
  return payUserName(u);
}

async function ticketDetail(ctx: Context, id: string) {
  const t = await ticketRow(id);
  if (!t) return edit(ctx, ticketNotFound(), ticketNotFoundKb());
  // Preserve the existing reads even though the requested detail no longer displays these fields.
  const notes = unwrap(
    await adminDb()
      .from("apexnet_admin_audit_log")
      .select("details")
      .eq("action", "ticket_note")
      .eq("target_id", id)
      .order("created_at", { ascending: false })
      .limit(3),
  ) as any[];
  void notes;
  const u = await findUser(t.userId);
  await edit(
    ctx,
    `<b>🎫 درخواست ${t.publicId}</b>\n\n👤 کاربر: <b>${payUserName(u)}</b>\n🆔 شناسه: ${u?.telegramId ? code(u.telegramId) : "—"}\n📂 موضوع: ${esc(supportType(t.subject, "fa"))}\n🕒 زمان ثبت: ${tWhen(t.createdAt)}\n📌 وضعیت: ${tkE(t.status)} ${esc(tkL(t.status))}\n\n<b>💬 پیام کاربر:</b>\n${esc(latestTicketMessage(t.description))}`,
    ticketKb(id, t.userId, t.status),
  );
}

/* ---- user-facing ticket pieces (called from handlers.ts) ---- */

const userResolvedMsg = (publicId: string, subject: string, at: Date, language: Language = "fa") =>
  supportResolved({ publicId, subject }, at, language);
const userTicketNotFound = () => M("ℹ️ درخواست پیدا نشد", "درخواست مورد نظر در سیستم وجود ندارد.");
const userHomeKb = () => kb([["🏠 منوی اصلی", "menu:home"]]);

/** Push a new-ticket alert to every admin; failures are logged, never thrown. */
export async function notifyAdminsNewTicket(
  ctx: Context,
  ticket: { id: string; subject: string; description: string; createdAt: Date },
  user: User,
) {
  const text = M(
    "🎫 درخواست پشتیبانی جدید",
    "یک کاربر درخواست پشتیبانی جدید ثبت کرد.",
    [
      [
        RS("👤", "کاربر", payUserName(user)),
        RS("📌", "موضوع", esc(ticket.subject)),
        RS("📅", "ثبت", when(ticket.createdAt)),
      ],
      [`<blockquote>${esc(ticket.description.slice(0, 500))}</blockquote>`],
    ],
    tip("برای پاسخ، از «🎫 پشتیبانی» در پنل مدیریت اقدام کنید."),
  );
  const keyboard = kb([["🎫 مشاهده درخواست", `admin:t:${ticket.id}`]]);
  for (const adminTelegramId of await activeAdminIds("support")) {
    try {
      await ctx.api.sendMessage(adminTelegramId, text, { ...HTML, reply_markup: keyboard });
    } catch (error) {
      logger.error(
        { err: error, adminTelegramId, ticketId: ticket.id, operation: "ticket_admin_notify" },
        "Could not notify admin about new ticket",
      );
    }
  }
}

/** User buttons under an admin reply: ticket:resolve:<id> / ticket:followup:<id>. Ownership is checked here. */
export async function handleTicketUserCallback(
  ctx: Context,
  data: string,
  userId: number,
  language: Language = "fa",
): Promise<boolean> {
  const pageMatch = data.match(/^ticket:list:(\d+)$/);
  if (pageMatch) {
    const tickets = await listUserTickets(userId);
    await edit(
      ctx,
      supportList(tickets, language),
      supportListKeyboard(tickets, Number(pageMatch[1]), language),
    );
    return true;
  }
  const m = data.match(/^ticket:(resolve|followup|view):([a-f\d-]{36})$/i);
  if (!m) return false;
  const id = m[2];
  if (!id) return false;
  const t = await ticketRow(id);
  if (!t || t.userId !== userId) {
    await edit(ctx, userTicketNotFound(), userHomeKb());
    return true;
  }
  if (m[1] === "view") {
    await edit(ctx, supportDetail(t, language), supportDetailKeyboard(t, language));
    return true;
  }
  if (m[1] === "resolve") {
    if (t.status !== "resolved" && t.status !== "closed") {
      unwrap(
        await adminDb()
          .from("apexnet_support_tickets")
          .update({ status: "resolved", updated_at: new Date().toISOString() })
          .eq("id", t.id)
          .eq("user_id", userId)
          .not("status", "in", "(resolved,closed)")
          .select("id"),
      );
    }
    await edit(
      ctx,
      userResolvedMsg(
        t.publicId,
        t.subject,
        t.status === "resolved" || t.status === "closed" ? t.updatedAt : new Date(),
        language,
      ),
      supportSavedKeyboard(language),
    );
    return true;
  }
  await setChatState(userId, `support:followup:${t.id}`);
  await edit(ctx, supportPrompt(t.subject, language), supportCancel(language));
  return true;
}

/** Text sent while in support:followup:<id>: appended to the ticket description and reopened. */
export async function handleTicketFollowupText(
  ctx: Context,
  userId: number,
  state: string,
  text: string,
): Promise<void> {
  const id = state.slice("support:followup:".length);
  await setChatState(userId, null);
  const t = isUuid(id) ? await ticketRow(id) : null;
  if (!t || t.userId !== userId) {
    await say(ctx, userTicketNotFound(), userHomeKb());
    return;
  }
  const entry = `\n\n[کاربر - ${when(new Date()).replace("\u200F", "")}]: ${text.slice(0, 3000)}`;
  unwrap(
    await adminDb()
      .from("apexnet_support_tickets")
      .update({
        description: t.description + entry,
        status: "open",
        updated_at: new Date().toISOString(),
      })
      .eq("id", t.id)
      .eq("user_id", userId)
      .select("id"),
  );
  await say(
    ctx,
    supportMessage(
      "✅",
      "پیام شما ارسال شد",
      "پیام شما به تیم پشتیبانی اضافه شد.",
      [`📌 نوع مشکل : ${supportEscape(supportType(t.subject, "fa"))}`],
      "به‌زودی پاسخ داده می‌شود.",
    ),
    supportSavedKeyboard("fa"),
  );
}

/* ============ 9. management ============ */

/* ============ free trial ============ */

const trVol = (gb: number) =>
  gb < 1 ? `${fa(Math.round(gb * 1024))} مگابایت` : `${fa(gb)} گیگابایت`;

async function trialHome(ctx: Context, send = false) {
  const st = await getTrialStats();
  const srv = st.serverId
    ? unwrap(
        await adminDb().from("apexnet_servers").select("*").eq("id", st.serverId).maybeSingle(),
      )
    : null;
  const s = srv ? mapServer(srv) : null;
  const text = M(
    "<b>🎁 تست رایگان</b>",
    "<i>تجربه‌ی رایگان برای جذب کاربران جدید</i>",
    [
      [
        `📌 وضعیت: ${st.enabled ? "🟢 فعال" : "⚪ غیرفعال"}`,
        `📦 حجم: ${trVol(st.volumeGb)}`,
        `⏳ اعتبار: ${fa(st.durationDays)} روز`,
        `🌍 سرور: ${s ? esc(s.name) : "تعیین نشده"}`,
        `📈 تست‌های فعال‌شده: ${fa(st.totalClaimed)}`,
      ],
    ],
    !st.serverId
      ? warn("برای فعال‌سازی، ابتدا یک سرور تست انتخاب کنید.")
      : !st.enabled
        ? tip("برای شروع، قابلیت را فعال کنید.")
        : tip("برای تغییر تنظیمات، از دکمه‌های زیر استفاده کنید."),
  );
  const k = kb(
    [
      ["🌍 تغییر سرور", "admin:trsrv"],
      ["✏️ حجم و مدت", "admin:tred"],
    ],
    [st.enabled ? ["⚪ غیرفعال کردن", "admin:trtg"] : ["🟢 فعال کردن", "admin:trtg"]],
    [back("admin:growth")],
  );
  if (send) await say(ctx, text, k);
  else await edit(ctx, text, k);
}

async function trialServerPick(ctx: Context) {
  const rows = (
    unwrap(await adminDb().from("apexnet_servers").select("*").order("created_at")) as any[]
  ).map(mapServer);
  if (!rows.length)
    return edit(ctx, M("🌍 تغییر سرور تست", "هنوز سروری ثبت نشده است."), kb([back("admin:tr")]));
  await edit(
    ctx,
    M("🌍 تغییر سرور تست", "سروری که سرویس‌های تست روی آن ساخته می‌شوند را انتخاب کنید."),
    kb(
      ...rows.map((s): Btn[] => [
        [`${s.enabled ? "🟢" : "⚪"} ${s.flag} ${s.name}`, `admin:trset:${s.id}`],
      ]),
      [back("admin:tr")],
    ),
  );
}

/* ============ discount codes ============ */

const DC_PAGE = 5;
const nt = (t: string) => `💡 نکته: ${t}`;
const DM = (
  title: string,
  desc: string | undefined,
  rows: (string | null | undefined)[],
  note: string,
) => M(title, desc, [rows], nt(note));
const dcExpired = (c: { expiresAt: Date | null }) =>
  !!c.expiresAt && c.expiresAt.getTime() <= Date.now();
const dcActive = (c: DiscountCode) => c.enabled && !dcExpired(c);
const dcValue = (c: Pick<DiscountInput, "discountType" | "discountValue">) =>
  c.discountType === "percent" ? `${fa(c.discountValue)}٪` : money(c.discountValue);
const dcTypeText = (t: "percent" | "fixed", v: number) =>
  t === "percent" ? `درصدی ${fa(v)}٪` : `مبلغ ثابت ${money(v)}`;
/** Expiry is stored as the start of the day after the chosen Jalali date. */
const dcExpiry = (d: Date | null) => (d ? day(new Date(d.getTime() - 864e5)) : "بدون انقضا");
const dcCap = (t: "percent" | "fixed" | null, v: number | null) =>
  t === "fixed" ? "ندارد" : v ? money(v) : "بدون سقف";
const dcMin = (v: number | null) => (v ? money(v) : "بدون حداقل");
const dcLimit = (v: number | null) => (v ? fa(v) : "نامحدود");
const dcPerUser = (v: number) => (v > 0 ? `${fa(v)} بار` : "نامحدود");
const dcStatus = (c: DiscountCode) =>
  dcExpired(c) ? "⚪ منقضی" : c.enabled ? "🟢 فعال" : "⚪ غیرفعال";
const DC_CANCEL: Btn = ["❌ انصراف", "admin:dccx"];
const DC_CANCELLED: [string, InlineKeyboard] = [
  "❌ عملیات لغو شد.",
  kb([["↩️ بازگشت", "admin:dc"]]),
];
const DC_DASH: Btn = ["↩️ داشبورد", "admin:dc"];
const DC_TO_LIST: Btn = ["↩️ بازگشت", "admin:dcl:l:0"];
const DC_CODE_RE = /^[A-Z0-9_-]{3,20}$/;
const DC_NOT_FOUND = DM(
  "ℹ️ کد پیدا نشد",
  "این کد تخفیف وجود نداره یا حذف شده.",
  [],
  "از لیست کدها یکی دیگه رو انتخاب کن.",
);
const DC_EXPIRED_STATE = DM(
  "⌛ زمان ساخت تمام شد",
  "اطلاعات این مرحله دیگه در دسترس نیست و چیزی ذخیره نشد.",
  [],
  "از «➕ ساخت کد جدید» دوباره شروع کن.",
);

export const DC_ERR = {
  dup: DM(
    "❌ کد تکراری",
    "کدی با این نام قبلاً ثبت شده.",
    [],
    "یه متن دیگه بفرست یا «🎲 ساخت تصادفی» رو بزن.",
  ),
  pct: DM(
    "❌ مقدار نامعتبر",
    "درصد باید عددی بین ۱ تا ۱۰۰ باشه.",
    [],
    "عدد رو انگلیسی یا فارسی بفرست، بدون حرف و فاصله.",
  ),
  amount: DM(
    "❌ مقدار نامعتبر",
    "مبلغ باید یک عدد مثبت به تومان باشه.",
    [],
    "عدد رو انگلیسی یا فارسی بفرست، بدون حرف و فاصله.",
  ),
  number: DM(
    "❌ مقدار نامعتبر",
    "مقدار باید یک عدد مثبت باشه.",
    [],
    "عدد رو انگلیسی یا فارسی بفرست، بدون حرف و فاصله.",
  ),
  date: DM(
    "❌ تاریخ نامعتبره",
    "تاریخ باید در آینده و با فرمت شمسی باشه.",
    [],
    "مثال درست: 1405/08/15",
  ),
  code: DM(
    "❌ کد نامعتبر",
    "کد فقط می‌تونه حروف انگلیسی و عدد باشه (۳ تا ۲۰ کاراکتر).",
    [],
    "مثال درست: NEW20",
  ),
  type: DM(
    "❌ نوع نامعتبر",
    "نوع تخفیف باید درصدی یا مبلغ ثابت باشه.",
    [],
    "یکی از دکمه‌ها رو بزن یا «درصدی» / «ثابت» بفرست.",
  ),
  buttons: DM(
    "ℹ️ از دکمه‌ها استفاده کن",
    "برای این مرحله یکی از دکمه‌های پیام قبلی رو بزن.",
    [],
    "برای خروج «❌ انصراف» رو بزن.",
  ),
} as const;

/** Positive integer from Persian/Arabic/English digits (thousands separators allowed), else null. */
function dcInt(raw: string): number | null {
  const s = toLatin(raw).replace(/[,٬،\s]/g, "");
  return /^\d{1,12}$/.test(s) && Number(s) > 0 ? Number(s) : null;
}
const dcDash = (raw: string) => /^[-–—−]$/.test(raw.trim());
const dcZero = (raw: string) => /^0+$/.test(toLatin(raw).trim());
/** Future Jalali date (YYYY/MM/DD) → expiry instant; null when invalid or not in the future. */
function dcDate(raw: string): Date | null {
  const m = toLatin(raw)
    .trim()
    .match(/^(\d{4})\/(\d{1,2})\/(\d{1,2})$/);
  const start = m ? jalaliStart(Number(m[1]), Number(m[2]), Number(m[3])) : null;
  if (!start) return null;
  const expiresAt = new Date(new Date(start).getTime() + 864e5);
  return expiresAt.getTime() <= Date.now() ? null : expiresAt;
}
/** Expiry for "N days from today" (valid through the end of that Tehran day). */
const dcDaysAhead = (n: number) => new Date(tehranMidnight(-(n + 1)));

/* ---- draft (kept only in the admin's chat state until confirmed) ---- */

export type DcDraft = {
  code: string | null;
  type: "percent" | "fixed" | null;
  value: number | null;
  cap: number | null;
  min: number | null;
  limit: number | null;
  perUser: number;
  exp: string | null;
  /** Wizard validity in days (null = no expiry); expiry is recomputed from it on save. */
  days?: number | null;
};
const DC_EMPTY: DcDraft = {
  code: null,
  type: null,
  value: null,
  cap: null,
  min: null,
  limit: null,
  perUser: 1,
  exp: null,
  days: null,
};
const dcPack = (d: DcDraft) => encodeURIComponent(JSON.stringify(d));
function dcUnpack(raw: string): DcDraft | null {
  try {
    const r = JSON.parse(decodeURIComponent(raw));
    const pos = (v: unknown) =>
      v === null || (typeof v === "number" && Number.isInteger(v) && v > 0);
    if (!(r.code === null || (typeof r.code === "string" && DC_CODE_RE.test(r.code)))) return null;
    if (!(r.type === null || r.type === "percent" || r.type === "fixed")) return null;
    if (!pos(r.value) || !pos(r.cap) || !pos(r.min) || !pos(r.limit)) return null;
    if (!(
      typeof r.perUser === "number" &&
      Number.isInteger(r.perUser) &&
      r.perUser >= 0 &&
      r.perUser <= 1_000_000
    ))
      return null;
    if (!(
      r.exp === null ||
      (typeof r.exp === "string" && Number.isFinite(new Date(r.exp).getTime()))
    ))
      return null;
    const days =
      r.days === undefined || r.days === null
        ? null
        : typeof r.days === "number" && Number.isInteger(r.days) && r.days > 0 && r.days <= 36500
          ? r.days
          : undefined;
    if (days === undefined) return null;
    return {
      code: r.code,
      type: r.type,
      value: r.value,
      cap: r.cap,
      min: r.min,
      limit: r.limit,
      perUser: r.perUser,
      exp: r.exp,
      days,
    };
  } catch {
    return null;
  }
}
/** Full re-check before insert: every required field present and valid. */
export function dcDraftInput(d: DcDraft | null): DiscountInput | null {
  if (!d || !d.code || !DC_CODE_RE.test(d.code) || !d.type || !d.value) return null;
  if (d.type === "percent" && d.value > 100) return null;
  const expiresAt = d.days ? dcDaysAhead(d.days) : d.exp ? new Date(d.exp) : null;
  if (expiresAt && expiresAt.getTime() <= Date.now()) return null;
  return {
    code: d.code,
    discountType: d.type,
    discountValue: d.value,
    minOrderToman: d.min,
    usageLimit: d.limit,
    expiresAt,
    maxDiscountToman: d.type === "percent" ? d.cap : null,
    usageLimitPerUser: d.perUser,
  };
}

type DcStep = "1" | "2" | "3" | "4" | "5" | "6";
/** `mid` is the wizard message edited in place (0 for older states without one). */
type DcState =
  | { kind: "step"; step: DcStep; ret: boolean; mid: number; draft: DcDraft }
  | { kind: "confirm"; mid: number; draft: DcDraft };
function dcState(
  state: string | null | undefined,
  expiresAt: Date | null | undefined,
): DcState | null {
  if (!state || !expiresAt || expiresAt.getTime() <= Date.now()) return null;
  let m = state.match(/^admin:dcw:([1-6]):([01]):(?:(\d+):)?(.+)$/);
  if (m) {
    const draft = dcUnpack(m[4]!);
    return draft
      ? { kind: "step", step: m[1] as DcStep, ret: m[2] === "1", mid: Number(m[3] ?? 0), draft }
      : null;
  }
  m = state.match(/^admin:dcconfirm:(?:(\d+):)?(.+)$/);
  if (m) {
    const draft = dcUnpack(m[2]!);
    return draft ? { kind: "confirm", mid: Number(m[1] ?? 0), draft } : null;
  }
  return null;
}
/** Six steps in order: code, type, value, uses, validity days, minimum purchase; then the review screen. */
export function dcNext(step: DcStep, _d?: DcDraft, _ret?: boolean): DcStep | "c" {
  return step === "6" ? "c" : (String(Number(step) + 1) as DcStep);
}
/** Step one back, keeping answers. Step 1 has no previous step. */
export function dcPrev(step: DcStep, _d?: DcDraft): DcStep | null {
  return step === "1" ? null : (String(Number(step) - 1) as DcStep);
}

const DC_PREV: Btn = ["⬅️ قبلی", "admin:dcwb"];
const DC_NAV: Btn[] = [DC_PREV, DC_CANCEL];
const DC_NONE = "انتخاب نشده";
export const dcValueText = (t: "percent" | "fixed" | null, v: number | null) =>
  !t || !v ? DC_NONE : t === "percent" ? `${fa(v)}٪` : `${fa(v)} تومان`;
const dcTypeLabel = (t: "percent" | "fixed" | null) =>
  t === "percent" ? "درصدی" : t === "fixed" ? "مبلغ ثابت" : DC_NONE;
const dcUsesText = (v: number | null) => (v ? `${fa(v)} بار` : "♾️ نامحدود");
const dcDaysText = (d: DcDraft) =>
  d.days ? `${fa(d.days)} روز` : d.exp ? dcExpiry(new Date(d.exp)) : "♾️ بدون انقضا";
const dcMinText = (v: number | null) => (v ? `${fa(v)} تومان` : "♾️ بدون حداقل");
/** Step template: title, instruction, progress + code (+ value from step 4) + the current field, one tip. */
function dcStepMsg(
  emoji: string,
  title: string,
  ask: string,
  n: number,
  d: DcDraft,
  rows: string[],
  hint: string,
  current: string | null,
) {
  const lines = [`🧭 مرحله: ${fa(n)} از ${fa(6)}`];
  if (d.code && n > 1) lines.push(`🎟️ کد: ${esc(d.code)}`);
  if (n >= 4) lines.push(`💰 مقدار: ${dcValueText(d.type, d.value)}`);
  lines.push(...rows);
  const tip = current ? `${hint}\nمقدار فعلی: ${current}` : hint;
  return `<b>${emoji} ${title}</b>\n\n${ask}\n\n${lines.join("\n")}\n\n💡 ${tip}`;
}

export function dcStepView(step: DcStep, d: DcDraft): [string, InlineKeyboard] {
  const edited = d.code !== null; // values already entered (edit from the review screen)
  switch (step) {
    case "1":
      return [
        dcStepMsg(
          "🎟️",
          "کد تخفیف",
          "کد تخفیف را بفرستید.",
          1,
          d,
          [`🎟️ کد: ${DC_NONE}`],
          "فقط حروف انگلیسی و عدد، مثال: <code>NEWYEAR20</code>",
          edited ? `<code>${esc(d.code!)}</code>` : null,
        ),
        kb([["🎲 ساخت خودکار", "admin:dcwr"]], [DC_CANCEL]),
      ];
    case "2":
      return [
        dcStepMsg(
          "🏷️",
          "نوع تخفیف",
          "نوع تخفیف را انتخاب کنید.",
          2,
          d,
          [`🏷️ نوع: ${DC_NONE}`],
          "درصدی روی کل مبلغ، ثابت یک مبلغ مشخص کم می‌کند.",
          d.type ? dcTypeLabel(d.type) : null,
        ),
        kb(
          [
            ["٪ درصدی", "admin:dcwt:p"],
            ["💵 مبلغ ثابت", "admin:dcwt:f"],
          ],
          DC_NAV,
        ),
      ];
    case "3": {
      const pct = d.type === "percent";
      return [
        dcStepMsg(
          "💰",
          "مقدار تخفیف",
          pct ? "درصد تخفیف را بفرستید." : "مبلغ تخفیف را به تومان بفرستید.",
          3,
          d,
          [`🏷️ نوع: ${dcTypeLabel(d.type)}`, `💰 مقدار: ${DC_NONE}`],
          pct ? "عدد بین ۱ تا ۱۰۰، مثال: <code>20</code>" : "مثال: <code>50000</code>",
          d.value ? dcValueText(d.type, d.value) : null,
        ),
        kb(DC_NAV),
      ];
    }
    case "4":
      return [
        dcStepMsg(
          "👥",
          "تعداد استفاده",
          "کد چند بار قابل استفاده باشد؟",
          4,
          d,
          [`👥 تعداد استفاده: ${DC_NONE}`],
          "مثال: <code>100</code>",
          edited && d.value ? dcUsesText(d.limit) : null,
        ),
        kb([["♾️ نامحدود", "admin:dcwu"]], DC_NAV),
      ];
    case "5":
      return [
        dcStepMsg(
          "⏳",
          "مدت اعتبار",
          "کد چند روز معتبر باشد؟",
          5,
          d,
          [`⏳ اعتبار: ${DC_NONE}`],
          "مثال: <code>30</code>",
          edited && d.value ? dcDaysText(d) : null,
        ),
        kb(
          [
            ["۷ روز", "admin:dcwe:7"],
            ["۳۰ روز", "admin:dcwe:30"],
            ["♾️ بدون انقضا", "admin:dcwe:0"],
          ],
          DC_NAV,
        ),
      ];
    case "6":
      return [
        dcStepMsg(
          "🛒",
          "حداقل مبلغ خرید",
          "حداقل مبلغ سفارش برای استفاده از کد را بفرستید.",
          6,
          d,
          [`🛒 حداقل خرید: ${DC_NONE}`],
          "به تومان، مثال: <code>100000</code>",
          edited && d.value ? dcMinText(d.min) : null,
        ),
        kb([["♾️ بدون حداقل", "admin:dcwm"]], DC_NAV),
      ];
  }
}

export const DC_WARN = {
  code: "⚠️ فقط حروف انگلیسی و عدد (۳ تا ۲۰ کاراکتر).",
  dup: "⚠️ این کد قبلاً ثبت شده است.",
  pct: "⚠️ عدد بین ۱ تا ۱۰۰ بفرستید.",
  number: "⚠️ عدد معتبر بفرستید.",
  buttons: "ℹ️ از دکمه‌های زیر پیام استفاده کنید.",
} as const;
/** Normalized code for step 1 (uppercase, no spaces), or null when not allowed. */
export const dcNormalizeCode = (raw: string) => {
  const c = toLatin(raw).replace(/\s+/g, "").toUpperCase();
  return DC_CODE_RE.test(c) ? c : null;
};
export type DcTyped = { ok: true; draft: DcDraft } | { ok: false; error: string };
/** Applies a typed answer for steps 2–6 (step 1 also needs the duplicate check); invalid input keeps the step. */
export function dcApplyTyped(step: DcStep, d: DcDraft, raw: string): DcTyped {
  const t = toLatin(raw).trim();
  const bad = (error: string): DcTyped => ({ ok: false, error });
  const ok = (draft: DcDraft): DcTyped => ({ ok: true, draft });
  const digits = t.replace(/[,٬،\s]/g, "");
  const v = /^\d{1,12}$/.test(digits) && Number(digits) > 0 ? Number(digits) : null;
  switch (step) {
    case "2":
      return bad(DC_WARN.buttons);
    case "3":
      if (d.type === "percent")
        return v === null || v > 100 ? bad(DC_WARN.pct) : ok({ ...d, value: v });
      return v === null ? bad(DC_WARN.number) : ok({ ...d, value: v });
    case "4":
      return v === null ? bad(DC_WARN.number) : ok({ ...d, limit: v });
    case "5":
      return v === null || v > 36500 ? bad(DC_WARN.number) : ok({ ...d, days: v, exp: null });
    case "6":
      return v === null ? bad(DC_WARN.number) : ok({ ...d, min: v });
    default:
      return bad(DC_WARN.code);
  }
}

export function dcConfirmView(d: DcDraft): [string, InlineKeyboard] {
  return [
    `<b>✅ بررسی نهایی</b>\n\nاطلاعات کد تخفیف را بررسی و تأیید کنید.\n\n${[
      `🎟️ کد: ${esc(d.code ?? "")}`,
      `🏷️ نوع: ${dcTypeLabel(d.type)}`,
      `💰 مقدار: ${dcValueText(d.type, d.value)}`,
      `👥 تعداد استفاده: ${dcUsesText(d.limit)}`,
      `⏳ اعتبار: ${dcDaysText(d)}`,
      `🛒 حداقل خرید: ${dcMinText(d.min)}`,
    ].join("\n")}\n\n💡 با زدن «ثبت کد» کد فعال می‌شود.`,
    kb([["✅ ثبت کد", "admin:dcok"]], [["✏️ ویرایش", "admin:dccf"], DC_CANCEL]),
  ];
}

/** Message id of the pressed button's message (0 for typed input). */
const dcMid = (ctx: Context) => {
  const m = ctx.callbackQuery?.message;
  return m && "message_id" in m ? m.message_id : 0;
};
/** Edits the wizard message in place; sends a new one only when there is none or it can no longer be edited. */
async function dcShow(
  ctx: Context,
  mid: number,
  text: string,
  keyboard: InlineKeyboard,
): Promise<number> {
  const chatId = ctx.chat?.id;
  if (mid && chatId) {
    try {
      await ctx.api.editMessageText(chatId, mid, text, { ...HTML, reply_markup: keyboard });
      return mid;
    } catch (error) {
      if (error instanceof Error && error.message.includes("message is not modified")) return mid;
    }
  }
  return (await say(ctx, text, keyboard)).message_id;
}
/** Shows that step (or the confirmation, or `override` with the step's buttons) and saves the draft position in chat state. */
async function dcGo(
  ctx: Context,
  userId: number,
  step: DcStep | "c",
  d: DcDraft,
  ret: boolean,
  mid = dcMid(ctx),
  override?: string,
) {
  const [text, keyboard] = step === "c" ? dcConfirmView(d) : dcStepView(step, d);
  const shown = await dcShow(ctx, mid, override ?? text, keyboard);
  await setChatState(
    userId,
    step === "c"
      ? `admin:dcconfirm:${shown}:${dcPack(d)}`
      : `admin:dcw:${step}:${ret ? 1 : 0}:${shown}:${dcPack(d)}`,
  );
}

async function dcRandomCode(): Promise<string> {
  const abc = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  for (let i = 0; i < 8; i++) {
    const bytes = crypto.getRandomValues(new Uint8Array(8));
    const c = Array.from(bytes, (b) => abc[b % abc.length]).join("");
    if (!(await findDiscountCodeByCode(c))) return c;
  }
  throw new Error("Could not generate a unique discount code.");
}

/* ---- quick create: one line separated by | ---- */

const DC_QUICK_FIELDS = ["کد", "نوع", "مقدار", "حداقل سفارش", "ظرفیت", "انقضا"] as const;
export const DC_QUICK_REASON = {
  count: "پیام باید ۶ بخش داشته باشه که با | از هم جدا شدن.",
  code: "فقط حروف انگلیسی و عدد، ۳ تا ۲۰ کاراکتر.",
  type: "نوع باید % یا T باشه.",
  pct: "درصد باید عددی بین ۱ تا ۱۰۰ باشه.",
  amount: "مبلغ باید یک عدد مثبت باشه.",
  number: "مقدار باید عدد یا - باشه.",
  date: "تاریخ باید در آینده و با فرمت شمسی باشه، یا - بفرست.",
} as const;
export type DcQuickResult =
  { ok: true; value: DcDraft } | { ok: false; field: number; reason: string };
/** Parses `کد | نوع | مقدار | حداقل سفارش | ظرفیت | انقضا`; field 0 means the part count is wrong. */
export function parseDiscountQuick(text: string): DcQuickResult {
  const parts = toLatin(text)
    .replace(/\n/g, " ")
    .split(/[|｜¦]/)
    .map((p) => p.trim());
  if (parts.length !== 6) return { ok: false, field: 0, reason: DC_QUICK_REASON.count };
  const [codeRaw, typeRaw, valueRaw, minRaw, limitRaw, dateRaw] = parts as [
    string,
    string,
    string,
    string,
    string,
    string,
  ];
  const c = codeRaw.toUpperCase();
  if (!DC_CODE_RE.test(c)) return { ok: false, field: 1, reason: DC_QUICK_REASON.code };
  const t = typeRaw.replace(/\s/g, "");
  const type = t === "%" || t === "٪" ? "percent" : /^(t|ت)$/i.test(t) ? "fixed" : null;
  if (!type) return { ok: false, field: 2, reason: DC_QUICK_REASON.type };
  const value = dcInt(valueRaw);
  if (value === null || (type === "percent" && value > 100))
    return {
      ok: false,
      field: 3,
      reason: type === "percent" ? DC_QUICK_REASON.pct : DC_QUICK_REASON.amount,
    };
  let min: number | null = null;
  if (!dcDash(minRaw) && !dcZero(minRaw)) {
    min = dcInt(minRaw);
    if (min === null) return { ok: false, field: 4, reason: DC_QUICK_REASON.number };
  }
  let limit: number | null = null;
  if (!dcDash(limitRaw)) {
    limit = dcInt(limitRaw);
    if (limit === null) return { ok: false, field: 5, reason: DC_QUICK_REASON.number };
  }
  let exp: string | null = null;
  if (!dcDash(dateRaw)) {
    const d = dcDate(dateRaw);
    if (!d) return { ok: false, field: 6, reason: DC_QUICK_REASON.date };
    exp = d.toISOString();
  }
  return { ok: true, value: { code: c, type, value, cap: null, min, limit, perUser: 1, exp } };
}
export const dcQuickErrorText = (e: { field: number; reason: string }) =>
  DM(
    "❌ خطا در ثبت",
    e.field ? `خط ${fa(e.field)} (${DC_QUICK_FIELDS[e.field - 1]}): ${e.reason}` : e.reason,
    [],
    "پیام رو اصلاح کن و دوباره بفرست.",
  );
const DC_QUICK_PROMPT = DM(
  "⚡ ساخت سریع",
  "اطلاعات رو با | جدا کن و در یک پیام بفرست:\n<code>کد | نوع | مقدار | حداقل سفارش | ظرفیت | انقضا</code>",
  ["مثال: <code>NEW20 | % | 20 | 50000 | 200 | 1405/08/15</code>"],
  "نوع: % برای درصدی و T برای مبلغ ثابت. برای مواردی که نمی‌خوای، - بفرست.",
);

/* ---- screens ---- */

async function discountHome(ctx: Context, fresh = false) {
  await deactivateExpiredDiscountCodes();
  const st = await getDiscountCodeStats();
  const text = DM(
    "🎟 تخفیف‌ها",
    "<i>کدهای هدیه برای جذب مشتری و تشویق به خرید</i>",
    [
      `📌 فعال: ${fa(st.activeCount)}`,
      `⚪ غیرفعال: ${fa(st.inactiveCount)}`,
      `📊 استفاده‌شده: ${fa(st.totalUsages)} بار`,
      `💰 مجموع تخفیف: ${money(st.totalDiscountedToman)}`,
    ],
    "کدهای منقضی‌شده خودکار غیرفعال می‌شن.",
  );
  const k = kb(
    [
      ["➕ ساخت کد جدید", "admin:dcnew"],
      ["📋 لیست کدها", "admin:dcl:l:0"],
    ],
    [back("admin:growth")],
  );
  return fresh ? say(ctx, text, k) : edit(ctx, text, k);
}

const DC_FILTER = {
  l: ["همه", "all"],
  a: ["🟢 فعال", "active"],
  i: ["⚪ غیرفعال", "inactive"],
} as const;
export const dcListRow = (c: DiscountCode) =>
  `${dcActive(c) ? "🟢" : "⚪"} ${code(c.code)} — ${dcValue(c)} — ${fa(c.usedCount)}/${c.usageLimit ? fa(c.usageLimit) : "∞"}${dcExpired(c) ? " — منقضی" : ""}`;
async function discountList(ctx: Context, kind: "a" | "i" | "l", page: number) {
  await deactivateExpiredDiscountCodes();
  const [label, filter] = DC_FILTER[kind];
  const all = await listDiscountCodes(filter);
  const total = Math.max(1, Math.ceil(all.length / DC_PAGE));
  const p = Math.min(Math.max(page, 0), total - 1);
  const items = all.slice(p * DC_PAGE, (p + 1) * DC_PAGE);
  const nav: Btn[] = [];
  if (p > 0) nav.push(["◀️ قبلی", `admin:dcl:${kind}:${p - 1}`]);
  if (p < total - 1) nav.push(["بعدی ▶️", `admin:dcl:${kind}:${p + 1}`]);
  const text = DM(
    `📋 لیست کدها (صفحه ${fa(p + 1)} از ${fa(total)})`,
    `🔎 فیلتر: ${label}`,
    items.length ? items.map(dcListRow) : ["کدی با این فیلتر وجود نداره."],
    items.length
      ? "روی هر کد بزن تا جزئیات و مدیریتش باز بشه."
      : "از «➕ ساخت کد جدید» در داشبورد یه کد بساز.",
  );
  await edit(
    ctx,
    text,
    kb(
      [
        ["همه", "admin:dcl:l:0"],
        ["🟢 فعال", "admin:dcl:a:0"],
        ["⚪ غیرفعال", "admin:dcl:i:0"],
      ],
      ...items.map((c): Btn[] => [[`${dcActive(c) ? "🟢" : "⚪"} ${c.code}`, `admin:dc1:${c.id}`]]),
      nav,
      [DC_DASH],
    ),
  );
}

export function discountDetailText(c: DiscountCode) {
  return DM(
    `🎟 کد ${esc(c.code)}`,
    undefined,
    [
      `📊 نوع: ${dcTypeText(c.discountType, c.discountValue)}`,
      `🔝 سقف تخفیف: ${dcCap(c.discountType, c.maxDiscountToman)}`,
      `🛒 حداقل سفارش: ${dcMin(c.minOrderToman)}`,
      `🔢 استفاده: ${fa(c.usedCount)} از ${dcLimit(c.usageLimit)}`,
      `👤 هر کاربر: ${dcPerUser(c.usageLimitPerUser)}`,
      `⏳ انقضا: ${dcExpiry(c.expiresAt)}`,
      `📌 وضعیت: ${dcStatus(c)}`,
    ],
    "غیرفعال‌کردن موقتیه و آمار حفظ می‌شه، ولی حذف دائمیه.",
  );
}
const discountDetailKb = (c: DiscountCode) =>
  kb(
    [
      ["📊 آمار", `admin:dcrep:${c.id}`],
      ["✏️ ویرایش", `admin:dced:${c.id}`],
    ],
    [
      [c.enabled ? "⚪ غیرفعال کردن" : "🟢 فعال کردن", `admin:dctg:${c.id}`],
      ["🗑 حذف", `admin:dcdel:${c.id}`],
    ],
    [DC_TO_LIST],
  );
async function discountDetail(ctx: Context, id: string, fresh = false) {
  await deactivateExpiredDiscountCodes();
  const c = await getDiscountCode(id);
  if (!c)
    return fresh
      ? say(ctx, DC_NOT_FOUND, kb([DC_TO_LIST]))
      : edit(ctx, DC_NOT_FOUND, kb([DC_TO_LIST]));
  return fresh
    ? say(ctx, discountDetailText(c), discountDetailKb(c))
    : edit(ctx, discountDetailText(c), discountDetailKb(c));
}

async function discountStats(ctx: Context, c: DiscountCode) {
  const s = await getDiscountCodeUsageSummary(c.id, 5);
  const who = (r: (typeof s.recent)[number]) =>
    r.username ? `@${esc(r.username)}` : r.firstName ? esc(r.firstName) : `#${fa(r.userId)}`;
  await edit(
    ctx,
    M(
      `📊 آمار کد ${esc(c.code)}`,
      [
        `🔢 تعداد استفاده: <b>${fa(s.count)} بار</b>`,
        `💰 مجموع تخفیف داده‌شده: <b>${money(s.discountedToman)}</b>`,
        `🛒 مجموع فروش با این کد: <b>${money(s.salesToman)}</b>`,
      ].join("\n"),
      [
        [
          "🕒 آخرین استفاده‌ها:",
          ...(s.recent.length
            ? s.recent.map((r) => `${who(r)} — ${day(r.createdAt)} — ${money(r.discountToman)}`)
            : ["هنوز استفاده‌ای ثبت نشده."]),
        ],
      ],
      nt("فقط سفارش‌های پرداخت‌شده حساب می‌شن."),
    ),
    kb([["↩️ بازگشت", `admin:dc1:${c.id}`]]),
  );
}

type DcField = "v" | "x" | "m" | "l" | "u" | "e";
const DC_FIELD_LABEL: Record<DcField, string> = {
  v: "مقدار",
  x: "سقف",
  m: "حداقل سفارش",
  l: "ظرفیت",
  u: "محدودیت کاربر",
  e: "انقضا",
};
const dcEditMenu = (c: DiscountCode): [string, InlineKeyboard] => [
  DM(
    `✏️ ویرایش کد ${esc(c.code)}`,
    "کدوم بخش رو تغییر بدم؟",
    [],
    "متن کد و نوع تخفیف قابل تغییر نیستن.",
  ),
  kb(
    [
      ["💰 مقدار", `admin:dcef:${c.id}:v`],
      c.discountType === "percent" ? ["🔝 سقف", `admin:dcef:${c.id}:x`] : null,
    ],
    [
      ["🛒 حداقل سفارش", `admin:dcef:${c.id}:m`],
      ["🔢 ظرفیت", `admin:dcef:${c.id}:l`],
    ],
    [
      ["👤 محدودیت کاربر", `admin:dcef:${c.id}:u`],
      ["⏳ انقضا", `admin:dcef:${c.id}:e`],
    ],
    [back(`admin:dc1:${c.id}`)],
  ),
];
const dcFieldCurrent = (c: DiscountCode, f: DcField) =>
  f === "v"
    ? dcTypeText(c.discountType, c.discountValue)
    : f === "x"
      ? dcCap(c.discountType, c.maxDiscountToman)
      : f === "m"
        ? dcMin(c.minOrderToman)
        : f === "l"
          ? dcLimit(c.usageLimit)
          : f === "u"
            ? dcPerUser(c.usageLimitPerUser)
            : dcExpiry(c.expiresAt);
function dcFieldPrompt(c: DiscountCode, f: DcField): [string, InlineKeyboard] {
  const ask =
    f === "v"
      ? c.discountType === "percent"
        ? "درصد جدید رو بفرست (۱ تا ۱۰۰):"
        : "مبلغ جدید رو به تومان بفرست:"
      : f === "x"
        ? "سقف جدید تخفیف رو به تومان بفرست:"
        : f === "m"
          ? "حداقل مبلغ سفارش رو به تومان بفرست:"
          : f === "l"
            ? "ظرفیت کل جدید رو بفرست:"
            : f === "u"
              ? "هر کاربر چند بار بتونه استفاده کنه؟"
              : "مدت اعتبار جدید رو انتخاب کن یا تاریخ شمسی بفرست:";
  const note =
    f === "e"
      ? "مثال درست: 1405/08/15"
      : f === "u"
        ? "استفاده‌های قبلی تغییری نمی‌کنن."
        : "عدد رو انگلیسی یا فارسی بفرست، بدون حرف و فاصله.";
  const cancel: Btn = ["❌ انصراف", `admin:dced:${c.id}`];
  const ev = (v: string) => `admin:dcev:${c.id}:${f}:${v}`;
  const k =
    f === "x"
      ? kb([["♾ بدون سقف", ev("0")], cancel])
      : f === "m"
        ? kb([["0️⃣ بدون حداقل", ev("0")], cancel])
        : f === "l"
          ? kb([["♾ نامحدود", ev("0")], cancel])
          : f === "u"
            ? kb(
                [
                  ["1 بار", ev("1")],
                  ["2 بار", ev("2")],
                  ["3 بار", ev("3")],
                  ["♾ نامحدود", ev("0")],
                ],
                [cancel],
              )
            : f === "e"
              ? kb(
                  [
                    ["۷ روز", ev("7")],
                    ["۳۰ روز", ev("30")],
                    ["♾ بدون انقضا", ev("0")],
                  ],
                  [cancel],
                )
              : kb([cancel]);
  return [
    DM(
      `✏️ ویرایش ${DC_FIELD_LABEL[f]}`,
      `🎟 کد: ${code(c.code)}\n📌 مقدار فعلی: ${dcFieldCurrent(c, f)}\n\n${ask}`,
      [],
      note,
    ),
    k,
  ];
}
/** Typed edit value; an error message when the input is invalid for that field. */
export function dcFieldPatch(
  c: Pick<DiscountCode, "discountType">,
  f: DcField,
  text: string,
): { ok: true; patch: Partial<DiscountInput> } | { ok: false; error: string } {
  if (f === "e") {
    const d = dcDate(text);
    return d ? { ok: true, patch: { expiresAt: d } } : { ok: false, error: DC_ERR.date };
  }
  if (f === "m" && dcZero(text)) return { ok: true, patch: { minOrderToman: null } };
  const n = dcInt(text);
  if (f === "v") {
    if (c.discountType === "percent")
      return n === null || n > 100
        ? { ok: false, error: DC_ERR.pct }
        : { ok: true, patch: { discountValue: n } };
    return n === null
      ? { ok: false, error: DC_ERR.amount }
      : { ok: true, patch: { discountValue: n } };
  }
  if (n === null) return { ok: false, error: DC_ERR.number };
  return {
    ok: true,
    patch:
      f === "x" ? { maxDiscountToman: n } : f === "m" ? { minOrderToman: n } : { usageLimit: n },
  };
}
/** Button edit value (0 = none/unlimited, days for expiry). */
function dcButtonPatch(f: DcField, v: number): Partial<DiscountInput> | null {
  if (f === "x" && v === 0) return { maxDiscountToman: null };
  if (f === "m" && v === 0) return { minOrderToman: null };
  if (f === "l" && v === 0) return { usageLimit: null };
  if (f === "u" && [0, 1, 2, 3].includes(v)) return { usageLimitPerUser: v };
  if (f === "e" && [0, 7, 30].includes(v)) return { expiresAt: v ? dcDaysAhead(v) : null };
  return null;
}
const dcSaved = (c: DiscountCode, f: DcField): [string, InlineKeyboard] => [
  DM(
    "✅ ویرایش انجام شد",
    `${DC_FIELD_LABEL[f]} کد ${code(c.code)} به ${dcFieldCurrent(c, f)} تغییر کرد.`,
    [],
    "استفاده‌های قبلی تغییری نمی‌کنن.",
  ),
  kb([["↩️ بازگشت", `admin:dc1:${c.id}`], DC_TO_LIST]),
];
const dcCreatedView = (c: DiscountCode): [string, InlineKeyboard] => [
  DM(
    "✅ کد ساخته شد",
    `کد ${code(c.code)} فعال شد و آماده‌ی استفاده‌ست.`,
    [],
    "متن کد رو برای مشتری‌ها بفرست.",
  ),
  kb(
    [
      ["📋 لیست کدها", "admin:dcl:l:0"],
      ["➕ ساخت کد دیگر", "admin:dcnew"],
    ],
    [DC_DASH],
  ),
];

/** Callback actions that read the pending draft, so the router must not clear chat state first. */
const DC_KEEP_STATE = new Set(["dcok", "dcwr", "dcwt", "dcwm", "dcwu", "dcwe", "dcwb", "dccf"]);

/** Discount-code callbacks; null when the action is not part of this section. */
async function discountRoute(
  ctx: Context,
  a: string,
  b: string | undefined,
  c: string | undefined,
  d: string | undefined,
  adminId: string,
  adminUserId: number | null,
): Promise<boolean | null> {
  if (!/^dc/.test(a)) return null;
  const no = () => edit(ctx, M("⚠️ حساب مدیر پیدا نشد", "ابتدا /start را ارسال کنید."), homeOnly());
  const pending = async () => {
    const me = adminUserId ? await findUser(adminUserId) : null;
    return dcState(me?.chatState, me?.chatStateExpiresAt);
  };
  const gone = () =>
    edit(ctx, DC_EXPIRED_STATE, kb([["➕ ساخت کد جدید", "admin:dcnew"]], [DC_DASH]));
  /** Runs a wizard button only on its own step; otherwise re-shows the current step. */
  const onStep = async (
    step: DcStep | DcStep[],
    fn: (s: { step: DcStep; draft: DcDraft; ret: boolean }) => Promise<unknown>,
  ) => {
    const s = await pending();
    if (!s || !adminUserId) return gone();
    if (s.kind !== "step") return edit(ctx, ...dcConfirmView(s.draft));
    if (!(Array.isArray(step) ? step : [step]).includes(s.step))
      return edit(ctx, ...dcStepView(s.step, s.draft));
    return fn(s);
  };
  const next = (step: DcStep, draft: DcDraft, ret: boolean) =>
    dcGo(ctx, adminUserId!, dcNext(step, draft, ret), draft, ret);
  const n = (v?: string) => (v && /^\d+$/.test(v) ? Number(v) : NaN);

  switch (a) {
    case "dc":
      await discountHome(ctx);
      return true;
    case "dcl":
      await discountList(
        ctx,
        b === "a" ? "a" : b === "i" ? "i" : "l",
        Number.isNaN(n(c)) ? 0 : n(c),
      );
      return true;
    case "dc1":
      if (!isUuid(b)) return false;
      await discountDetail(ctx, b!);
      return true;
    case "dcnew":
      if (!adminUserId) {
        await no();
        return true;
      }
      await dcGo(ctx, adminUserId, "1", DC_EMPTY, false);
      return true;
    case "dccx":
      await edit(ctx, ...DC_CANCELLED);
      return true;
    case "dcq":
      if (!adminUserId) {
        await no();
        return true;
      }
      await setChatState(adminUserId, "admin:dcq");
      await edit(ctx, DC_QUICK_PROMPT, kb([DC_CANCEL]));
      return true;
    case "dcw":
      if (!adminUserId) {
        await no();
        return true;
      }
      await dcGo(ctx, adminUserId, "1", DC_EMPTY, false);
      return true;
    case "dcwr":
      await onStep("1", async ({ draft }) =>
        next("1", { ...draft, code: await dcRandomCode() }, false),
      );
      return true;
    case "dcwt":
      if (b !== "p" && b !== "f") return false;
      await onStep("2", ({ draft }) => {
        const type = b === "p" ? "percent" : "fixed";
        return next(
          "2",
          type === draft.type ? draft : { ...draft, type, value: null, cap: null },
          false,
        );
      });
      return true;
    case "dcwu":
      await onStep("4", ({ draft }) => next("4", { ...draft, limit: null }, false));
      return true;
    case "dcwm":
      await onStep("6", ({ draft }) => next("6", { ...draft, min: null }, false));
      return true;
    case "dcwe": {
      const v = n(b);
      if (![0, 7, 30].includes(v)) return false;
      await onStep("5", ({ draft }) => next("5", { ...draft, days: v || null, exp: null }, false));
      return true;
    }
    case "dcwb": {
      const s = await pending();
      if (!s || !adminUserId) {
        await gone();
        return true;
      }
      if (s.kind !== "step") {
        await edit(ctx, ...dcConfirmView(s.draft));
        return true;
      }
      await dcGo(ctx, adminUserId, dcPrev(s.step) ?? s.step, s.draft, false);
      return true;
    }
    case "dccf": {
      const s = await pending();
      if (!s || !adminUserId) {
        await gone();
        return true;
      }
      if (s.kind !== "confirm") {
        await edit(ctx, ...dcStepView(s.step, s.draft));
        return true;
      }
      await dcGo(ctx, adminUserId, "1", s.draft, false);
      return true;
    }
    case "dcok": {
      const s = await pending();
      const input = s?.kind === "confirm" ? dcDraftInput(s.draft) : null;
      if (!s || !input || !adminUserId) {
        if (adminUserId) await setChatState(adminUserId, null);
        await edit(
          ctx,
          DM(
            "ℹ️ عملیات تکراری",
            "این کد قبلاً ثبت شده یا پیش‌نویسش پیدا نشد.",
            [],
            "از داشبورد وضعیت کدها رو ببین.",
          ),
          kb([DC_DASH]),
        );
        return true;
      }
      if (await findDiscountCodeByCode(input.code)) {
        await dcGo(ctx, adminUserId, "1", s.draft, false);
        await srvWarn(ctx, DC_WARN.dup);
        return true;
      }
      let dc: DiscountCode;
      try {
        dc = await createDiscountCode(input);
      } catch (error) {
        console.error("discount create failed", error);
        await edit(
          ctx,
          DM(
            "❌ خطا در ثبت",
            "ذخیره‌ی کد تخفیف انجام نشد.",
            [],
            "دوباره تلاش کن؛ اطلاعات واردشده حفظ شده.",
          ),
          kb([["🔁 تلاش دوباره", "admin:dcok"], DC_CANCEL]),
        );
        return true;
      }
      await setChatState(adminUserId, null);
      await audit(adminId, "discount_create", "discount_code", dc.id, { code: dc.code });
      await edit(
        ctx,
        `<b>✅ کد تخفیف ساخته شد</b>\n\n🎟️ کد: <code>${esc(dc.code)}</code>\n💰 مقدار: ${dcValueText(input.discountType, input.discountValue)}\n\n💡 کد را به کاربران بدهید تا هنگام خرید وارد کنند.`,
        kb([
          ["🎟️ ساخت کد دیگر", "admin:dcnew"],
          ["↩️ بازگشت", "admin:dc"],
        ]),
      );
      return true;
    }
    case "dcrep": {
      if (!isUuid(b)) return false;
      const dc = await getDiscountCode(b!);
      if (!dc) {
        await edit(ctx, DC_NOT_FOUND, kb([DC_TO_LIST]));
        return true;
      }
      await discountStats(ctx, dc);
      return true;
    }
    case "dced": {
      if (!isUuid(b)) return false;
      const dc = await getDiscountCode(b!);
      if (!dc) {
        await edit(ctx, DC_NOT_FOUND, kb([DC_TO_LIST]));
        return true;
      }
      await edit(ctx, ...dcEditMenu(dc));
      return true;
    }
    case "dcef": {
      const f = c as DcField;
      if (!isUuid(b) || !(f in DC_FIELD_LABEL)) return false;
      const dc = await getDiscountCode(b!);
      if (!dc) {
        await edit(ctx, DC_NOT_FOUND, kb([DC_TO_LIST]));
        return true;
      }
      if (f === "x" && dc.discountType !== "percent") {
        await edit(ctx, ...dcEditMenu(dc));
        return true;
      }
      if (f !== "u") {
        if (!adminUserId) {
          await no();
          return true;
        }
        await setChatState(adminUserId, `admin:dcef:${dc.id}:${f}`);
      }
      await edit(ctx, ...dcFieldPrompt(dc, f));
      return true;
    }
    case "dcev": {
      const f = c as DcField;
      if (!isUuid(b) || !(f in DC_FIELD_LABEL)) return false;
      const patch = dcButtonPatch(f, n(d));
      if (!patch) return false;
      const dc = await getDiscountCode(b!);
      if (!dc) {
        await edit(ctx, DC_NOT_FOUND, kb([DC_TO_LIST]));
        return true;
      }
      const updated = await updateDiscountCode(dc.id, patch);
      await audit(adminId, "discount_update", "discount_code", dc.id, { code: dc.code, field: f });
      await edit(ctx, ...dcSaved(updated, f));
      return true;
    }
    case "dctg": {
      if (!isUuid(b)) return false;
      const dc = await getDiscountCode(b!);
      if (!dc) {
        await edit(ctx, DC_NOT_FOUND, kb([DC_TO_LIST]));
        return true;
      }
      if (!dc.enabled && dcExpired(dc)) {
        await edit(
          ctx,
          DM(
            "❌ کد منقضی شده",
            `کد ${code(dc.code)} منقضی شده و فعال نمی‌شه.`,
            [],
            "اول از «✏️ ویرایش» تاریخ انقضا رو تمدید کن.",
          ),
          kb([["⏳ ویرایش انقضا", `admin:dcef:${dc.id}:e`]], [["↩️ بازگشت", `admin:dc1:${dc.id}`]]),
        );
        return true;
      }
      // Disabling blocks the code for every customer at once, so it needs the standard
      // two-step confirmation; re-enabling does not.
      if (dc.enabled) {
        await edit(
          ctx,
          DM(
            "⚠️ غیرفعال کردن کد",
            `آیا از غیرفعال کردن کد ${code(dc.code)} مطمئنی؟`,
            [],
            "کاربران دیگه نمی‌تونن این کد رو استفاده کنن؛ هر وقت خواستی دوباره فعالش کن.",
          ),
          kb([
            ["⚪ تأیید غیرفعال‌سازی", `admin:dctgoff:${dc.id}`],
            ["❌ انصراف", `admin:dc1:${dc.id}`],
          ]),
        );
        return true;
      }
      const updated = await toggleDiscountCodeEnabled(dc.id);
      await audit(adminId, "discount_toggle", "discount_code", dc.id, { enabled: updated.enabled });
      await edit(ctx, discountDetailText(updated), discountDetailKb(updated));
      return true;
    }
    case "dctgoff": {
      if (!isUuid(b)) return false;
      const dc = await getDiscountCode(b!);
      if (!dc) {
        await edit(ctx, DC_NOT_FOUND, kb([DC_TO_LIST]));
        return true;
      }
      const updated = await toggleDiscountCodeEnabled(dc.id);
      await audit(adminId, "discount_toggle", "discount_code", dc.id, { enabled: updated.enabled });
      await edit(ctx, discountDetailText(updated), discountDetailKb(updated));
      return true;
    }
    case "dcdel": {
      if (!isUuid(b)) return false;
      const dc = await getDiscountCode(b!);
      if (!dc) {
        await edit(ctx, DC_NOT_FOUND, kb([DC_TO_LIST]));
        return true;
      }
      await edit(
        ctx,
        DM(
          `⚠️ حذف کد ${esc(dc.code)}`,
          "مطمئنی می‌خوای این کد رو حذف کنی؟",
          [],
          "حذف قابل بازگشت نیست. اگه فقط می‌خوای موقتاً کار نکنه، «غیرفعال کردن» بهتره.",
        ),
        kb([
          ["✅ بله، حذف کن", `admin:dcdelok:${dc.id}`],
          ["❌ انصراف", `admin:dc1:${dc.id}`],
        ]),
      );
      return true;
    }
    case "dcdelok": {
      if (!isUuid(b)) return false;
      const dc = await getDiscountCode(b!);
      if (dc) {
        await deleteDiscountCode(dc.id);
        await audit(adminId, "discount_delete", "discount_code", dc.id, { code: dc.code });
      }
      await edit(
        ctx,
        DM(
          "✅ کد حذف شد",
          `کد ${code(dc?.code ?? "")} برای همیشه حذف شد.`,
          [],
          "سوابق استفاده‌های قبلی در گزارش‌ها باقی می‌مونه.",
        ),
        kb([["📋 لیست کدها", "admin:dcl:l:0"], DC_DASH]),
      );
      return true;
    }
    default:
      return null;
  }
}

/** Typed input for discount-code states; false when the state is not part of this section. */
async function discountText(
  ctx: Context,
  admin: User,
  state: string,
  text: string,
  adminId: string,
): Promise<boolean> {
  if (!state.startsWith("admin:dc")) return false;
  if (state === "admin:dcq") {
    const parsed = parseDiscountQuick(text);
    if (!parsed.ok) {
      await say(ctx, dcQuickErrorText(parsed), kb([DC_CANCEL]));
      return true;
    }
    if (await findDiscountCodeByCode(parsed.value.code!)) {
      await say(ctx, DC_ERR.dup, kb([DC_CANCEL]));
      return true;
    }
    await dcGo(ctx, admin.id, "c", parsed.value, false, 0);
    return true;
  }
  const s = dcState(state, admin.chatStateExpiresAt);
  if (s) {
    // Keep the chat clean: the wizard message is edited in place instead.
    if (ctx.message)
      await ctx.api.deleteMessage(ctx.chat!.id, ctx.message.message_id).catch(() => undefined);
    if (s.kind === "confirm") {
      await srvWarn(ctx, DC_WARN.buttons);
      return true;
    }
    const { step, draft, mid } = s;
    const go = (d: DcDraft) => dcGo(ctx, admin.id, dcNext(step), d, false, mid);
    if (step === "1") {
      const c = dcNormalizeCode(text);
      if (!c) {
        await srvWarn(ctx, DC_WARN.code);
        return true;
      }
      if (await findDiscountCodeByCode(c)) {
        await srvWarn(ctx, DC_WARN.dup);
        return true;
      }
      await go({ ...draft, code: c });
      return true;
    }
    if (step === "2") return true; // buttons only
    const r = dcApplyTyped(step, draft, text);
    await (r.ok ? go(r.draft) : srvWarn(ctx, r.error));
    return true;
  }
  let m: RegExpMatchArray | null;
  if ((m = state.match(/^admin:dcef:([a-f\d-]{36}):([vxmle])$/i))) {
    const id = m[1]!,
      f = m[2]! as DcField;
    const dc = await getDiscountCode(id);
    if (!dc) {
      await setChatState(admin.id, null);
      await say(ctx, DC_NOT_FOUND, kb([DC_TO_LIST]));
      return true;
    }
    const r = dcFieldPatch(dc, f, text);
    if (!r.ok) {
      await say(ctx, r.error, dcFieldPrompt(dc, f)[1]);
      return true;
    }
    await setChatState(admin.id, null);
    const updated = await updateDiscountCode(id, r.patch);
    await audit(adminId, "discount_update", "discount_code", id, { code: updated.code, field: f });
    await say(ctx, ...dcSaved(updated, f));
    return true;
  }
  // Older create/edit forms (6-line input) or a broken draft: nothing was saved.
  await setChatState(admin.id, null);
  await say(ctx, DC_EXPIRED_STATE, kb([["➕ ساخت کد جدید", "admin:dcnew"]], [DC_DASH]));
  return true;
}

async function thankYouHome(ctx: Context, fresh = false) {
  const t = await getThankYou();
  const text = M(
    "🎉 پیام تشکر بعد از خرید",
    "مدیریت پیامی که بعد از هر خرید موفق برای کاربر ارسال می‌شود.",
    [
      [
        R("🖼️", "تصویر", t.imageFileId ? "تنظیم شده" : "تنظیم نشده"),
        R("📝", "متن", t.text.trim() ? "تنظیم شده" : "تنظیم نشده"),
        R(t.isEnabled ? "🟢" : "⚪", "وضعیت", t.isEnabled ? "فعال" : "غیرفعال"),
      ],
    ],
    tip("برای ویرایش، روی دکمه مربوطه بزنید."),
  );
  const k = kb(
    [
      ["🖼️ تغییر تصویر", "admin:tyimg"],
      ["📝 ویرایش متن", "admin:tytxt"],
    ],
    [
      ["👁️ پیش‌نمایش", "admin:typrev"],
      t.isEnabled ? ["⚪ غیرفعال کردن", "admin:tytg"] : ["🟢 فعال کردن", "admin:tytg"],
    ],
    [back("admin:comms")],
  );
  return fresh ? say(ctx, text, k) : edit(ctx, text, k);
}

/** Admin photo upload for the thank-you image (state admin:tyimg). */
export async function handleAdminPhoto(
  ctx: Context,
  admin: User,
  fileId: string,
): Promise<boolean> {
  if (
    admin.chatState !== "admin:tyimg" ||
    !ctx.from ||
    String(ctx.from.id) !== admin.telegramId ||
    !admin.chatStateExpiresAt ||
    admin.chatStateExpiresAt.getTime() <= Date.now()
  )
    return false;
  if (!(await requireAdmin(ctx, "settings"))) return true;
  await setChatState(admin.id, null);
  const t = await getThankYou();
  if (t.text.length > CAPTION_LIMIT) {
    await say(
      ctx,
      M(
        "⚠️ متن بیش از حد طولانی است",
        `وقتی تصویر فعال است، حداکثر ${fa(CAPTION_LIMIT)} کاراکتر مجاز است.`,
        [],
        tip("متن را کوتاه‌تر کنید یا تصویر را حذف کنید."),
      ),
      kb([back("admin:ty")]),
    );
    return true;
  }
  await updateThankYou({ image_file_id: fileId });
  await audit(String(ctx.from.id), "thank_you_image", "settings", "thank_you", {});
  await say(ctx, M("✅ تصویر بروزرسانی شد", "تصویر پیام تشکر تغییر کرد."));
  await thankYouHome(ctx, true);
  return true;
}

const broadcastKb = () =>
  kb(
    [
      ["📢 ارسال اعلان", "admin:bcnew"],
      ["📊 گزارش ارسال", "admin:bcrep"],
    ],
    [back("admin:comms")],
  );

const statusLabel = (on: boolean) => (on ? "فعال" : "غیرفعال");

/** 🎯 تشویقی (admin:growth) — message text; pure so the wording stays testable. */
export function growthText(v: {
  activeCodes: number;
  trialEnabled: boolean;
  referralEnabled: boolean;
}): string {
  return M(
    "🎯 تشویقی",
    "ابزارهایی برای جذب مشتری جدید و ترغیب او به خرید.",
    [
      [
        `🎟 کدهای تخفیف فعال: ${fa(v.activeCodes)} کد`,
        `🧪 تست رایگان: ${statusLabel(v.trialEnabled)}`,
        `🎁 دعوت دوستان: ${statusLabel(v.referralEnabled)}`,
      ],
    ],
    tip("با دعوت، تخفیف و تست رایگان، مشتری بیشتری جذب کنید."),
  );
}

/** 📣 اطلاع‌رسانی (admin:comms) — message text; pure so the wording stays testable. */
export function commsText(
  v: { thankYouEnabled: boolean; lastBroadcast: Date | null; forcedEnabled: boolean },
  now = Date.now(),
): string {
  return M(
    "📣 اطلاع‌رسانی",
    "پیام‌هایی که کاربران از ربات شما می‌بینند را از این‌جا بسازید و به‌روزرسانی کنید.",
    [
      [
        `🎉 پیام تشکر: ${statusLabel(v.thankYouEnabled)}`,
        `📢 آخرین اعلان: ${v.lastBroadcast ? ago(v.lastBroadcast, now) : "هنوز ارسال نشده"}`,
        `📌 عضویت اجباری: ${statusLabel(v.forcedEnabled)}`,
      ],
    ],
    tip("لحن و ظاهر این پیام‌ها، تصویر ربات شما نزد مشتریان است."),
  );
}

/** Submenu gathering تخفیف‌ها/تست رایگان/دعوت‌ها with a live status summary. */
async function growthHome(ctx: Context) {
  await deactivateExpiredDiscountCodes();
  const [dc, tr, ref] = await Promise.all([
    getDiscountCodeStats(),
    getTrialStats(),
    getReferralSettings(),
  ]);
  await edit(
    ctx,
    growthText({
      activeCodes: dc.activeCount,
      trialEnabled: tr.enabled,
      referralEnabled: ref.enabled,
    }),
    kb(
      [
        ["🎟 تخفیف‌ها", "admin:dc"],
        ["🧪 تست رایگان", "admin:tr"],
      ],
      [keep(["🎁 دعوت دوستان", "admin:ref"]), back("admin:home")],
    ),
  );
}

/** Submenu gathering پیام تشکر بعد از خرید/اعلان‌ها/عضویت اجباری with a live status summary. */
async function commsHome(ctx: Context) {
  const [ty, last, forced] = await Promise.all([
    getThankYou(),
    adminDb()
      .from("apexnet_admin_audit_log")
      .select("created_at")
      .eq("action", "broadcast")
      .order("created_at", { ascending: false })
      .limit(1)
      .then((r) => unwrap(r) as any[]),
    forcedMembershipEnabled(),
  ]);
  const at = last[0]?.created_at;
  await edit(
    ctx,
    commsText({
      thankYouEnabled: ty.isEnabled,
      lastBroadcast: at ? new Date(at) : null,
      forcedEnabled: forced,
    }),
    kb(
      [
        ["🎉 پیام تشکر", "admin:ty"],
        ["📢 اعلان همگانی", "admin:bc"],
      ],
      [["📌 عضویت اجباری", "admin:fc"]],
      [back("admin:home")],
    ),
  );
}

async function broadcastHome(ctx: Context) {
  const rows = unwrap(
    await adminDb()
      .from("apexnet_admin_audit_log")
      .select("details")
      .eq("action", "broadcast")
      .gte("created_at", tehranMidnight())
      .limit(1000),
  ) as any[];
  const sent = rows.reduce((s, r) => s + Number(r.details?.sent ?? 0), 0);
  const failed = rows.reduce((s, r) => s + Number(r.details?.failed ?? 0), 0);
  await edit(
    ctx,
    M(
      "📢 مرکز اعلان‌ها",
      "ارسال پیام همگانی به کاربران ربات.",
      [
        [
          R("📢", "اعلان‌های ارسال‌شده امروز", rows.length),
          R("👤", "دریافت‌کنندگان", sent),
          R("❌", "ناموفق", failed),
        ],
      ],
      tip("ارسال همگانی پس از تأیید شما شروع می‌شود."),
    ),
    broadcastKb(),
  );
}

const AUD: Record<string, string> = { all: "همه کاربران", svc: "دارای سرویس", nosvc: "بدون سرویس" };
async function audienceIds(aud: string): Promise<string[]> {
  const users = unwrap(
    await adminDb()
      .from("apexnet_users")
      .select("id, telegram_id")
      .eq("status", "active")
      .limit(100000),
  ) as any[];
  if (aud === "all") return users.map((u) => u.telegram_id);
  const svc = unwrap(
    await adminDb().from("apexnet_services").select("user_id").eq("status", "active").limit(100000),
  ) as any[];
  const withSvc = new Set(svc.map((s) => s.user_id));
  return users.filter((u) => (aud === "svc") === withSvc.has(u.id)).map((u) => u.telegram_id);
}

const RL = (emoji: string, label: string, value: string) => `${emoji} ${label}: ${value}`;
const onOff = (on: boolean) => (on ? "🟢" : "⚪");
const refAmountPrompt = (cur: number, invalid = false) =>
  M(
    invalid ? "⚠️ مبلغ نامعتبر" : "✏️ مبلغ پاداش",
    invalid ? "مبلغ واردشده قابل قبول نیست." : "مبلغ جدید را به تومان بفرستید.",
    [[RL("🎁", "مبلغ فعلی", cur > 0 ? money(cur) : "—")]],
    tip("مبلغ غیرمنفی به تومان؛ صفر بدون پاداش."),
  );

async function referralsHome(ctx: Context) {
  const [st, s] = await Promise.all([getReferralSettings(), referralStats()]);
  await edit(
    ctx,
    M(
      "🎁 سیستم دعوت",
      "آمار دعوت کاربران و پاداش‌ها.",
      [
        [
          RL(onOff(st.enabled), "برنامه‌ی پاداش", st.enabled ? "فعال" : "غیرفعال"),
          RL("🎁", "پاداش هر دعوت", st.rewardToman > 0 ? money(st.rewardToman) : "—"),
          RL("👤", "کل دعوت‌ها", fa(s.total)),
          RL("✅", "پاداش پرداخت‌شده", fa(s.paid)),
          RL("⏳", "بدون پاداش", fa(s.pending)),
          RL("💰", "مجموع پاداش", money(s.sum)),
        ],
      ],
      tip("پاداش هنگام عضویت دوست، خودکار به کیف پول دعوت‌کننده اضافه می‌شود."),
    ),
    kb(
      [
        ["👤 دعوت‌کنندگان", "admin:refl"],
        ["💵 پاداش‌ها", "admin:refrw:0"],
      ],
      [["⚙️ تنظیمات پاداش", "admin:refset"]],
      [back("admin:growth"), HOME],
    ),
  );
}

async function referralConfig(ctx: Context, note?: string) {
  const st = await getReferralSettings();
  await edit(
    ctx,
    M(
      "⚙️ تنظیمات پاداش",
      "مبلغ و وضعیت برنامه‌ی پاداش دعوت.",
      [
        [
          RL(onOff(st.enabled), "وضعیت", st.enabled ? "فعال" : "غیرفعال"),
          RL("🎁", "مبلغ پاداش", st.rewardToman > 0 ? money(st.rewardToman) : "—"),
          RL("👤", "شرط پرداخت", "عضویت دوست"),
        ],
      ],
      note ?? tip("پاداش هنگام عضویت دوست با لینک دعوت، فقط یک بار و خودکار پرداخت می‌شود."),
    ),
    kb(
      [
        ["✏️ تغییر مبلغ پاداش", "admin:refsetamt"],
        [st.enabled ? "⚪ غیرفعال کردن" : "🟢 فعال کردن", "admin:refsettgl"],
      ],
      [back("admin:ref"), HOME],
    ),
  );
}

const KEYCAP = ["1️⃣", "2️⃣", "3️⃣", "4️⃣", "5️⃣", "6️⃣", "7️⃣", "8️⃣", "9️⃣", "🔟"];

async function securityHome(ctx: Context) {
  const logOk = await count("apexnet_admin_audit_log")
    .then(() => true)
    .catch(() => false);
  const idsOk = adminTelegramIds().size > 0;
  const keyOk = Boolean(
    process.env["SESSION_SECRET"] ||
    process.env["SUPABASE_SERVICE_ROLE_KEY"] ||
    process.env["APEXNET_ENCRYPTION_KEY"],
  );
  const all = logOk && idsOk && keyOk;
  const row = (ok: boolean, l: string) => R(ok ? "🟢" : "🔴", l, ok ? "فعال" : "غیرفعال");
  await edit(
    ctx,
    M(
      "🔐 امنیت",
      "وضعیت تنظیمات امنیتی سیستم.",
      [
        [
          row(idsOk, "احراز هویت مدیر"),
          row(idsOk, "بررسی Telegram ID"),
          row(logOk, "ثبت فعالیت‌ها"),
          row(keyOk, "اطلاعات حساس"),
        ],
        [R(all ? "🟢" : "🔴", "وضعیت کلی", all ? "ایمن" : "نیازمند بررسی")],
      ],
      all
        ? tip("همه تنظیمات امنیتی در وضعیت مطلوب هستند.")
        : warn("برخی تنظیمات امنیتی نیازمند بررسی هستند."),
    ),
    kb(
      [
        ["🔎 بررسی امنیت", "admin:secchk"],
        ["📋 فعالیت مدیر", "admin:audit:0"],
      ],
      [back("admin:set")],
    ),
  );
}

async function securityCheck(ctx: Context) {
  const has = (...k: string[]) => k.some((x) => Boolean(process.env[x]));
  const checks: [string, boolean][] = [
    ["ADMIN_TELEGRAM_ID", adminTelegramIds().size > 0],
    ["رمز وب‌هوک", has("TELEGRAM_BOT_TOKEN", "BOT_TOKEN")],
    ["کلید رمزگذاری", has("SESSION_SECRET", "SUPABASE_SERVICE_ROLE_KEY", "APEXNET_ENCRYPTION_KEY")],
  ];
  const ok = checks.every(([, v]) => v);
  await edit(
    ctx,
    M(
      "🔎 بررسی امنیت",
      "نتیجه بررسی تنظیمات حساس.",
      [checks.map(([l, v]) => R(v ? "✅" : "❌", l, v ? "تنظیم شده" : "تنظیم نشده"))],
      ok ? tip("همه موارد به‌درستی تنظیم شده‌اند.") : warn("موارد تنظیم‌نشده را تکمیل کنید."),
    ),
    kb([[REFRESH, "admin:secchk"]], [back("admin:sec")]),
  );
}

async function auditPage(ctx: Context, page: number) {
  const r = await adminDb()
    .from("apexnet_admin_audit_log")
    .select("*", { count: "exact" })
    .order("created_at", { ascending: false })
    .range(page * PAGE, page * PAGE + PAGE - 1);
  if (r.error) throw new Error(r.error.message);
  const rows = (r.data ?? []) as any[];
  const total = r.count ?? 0;
  const target = (x: any) =>
    !x.target_id
      ? ""
      : x.target_type === "user"
        ? ` · کاربر ${code(x.target_id)}`
        : ` · ${code(String(x.target_id).slice(0, 8))}`;
  const lines = rows.map(
    (x) => `📅 ${shortWhen(new Date(x.created_at))} · ${esc(x.action)}${target(x)}`,
  );
  await edit(
    ctx,
    M(
      "📋 فعالیت مدیر",
      "گزارش ثبت فعالیت‌های حساس.",
      [lines, [R("📄", "صفحه", `${fa(page + 1)} از ${fa(pages(total))}`)]],
      total ? undefined : tip("فعالیتی ثبت نشده است."),
    ),
    kb(pagerRow("admin:audit", page, total), [back("admin:sec")]),
  );
}

/* ============ callback router ============ */

export async function handleAdminPanelCallback(
  ctx: Context,
  data: string,
  adminUserId: number | null,
): Promise<boolean> {
  if (!(await requireAdmin(ctx, adminRequirement(data)))) return true;
  if (adminUserId !== null && ctx.from) {
    const actorUser = await findUser(adminUserId);
    if (!actorUser || actorUser.telegramId !== String(ctx.from.id)) return true;
  }
  try {
    if (data.startsWith("sch:")) return await schedulerCallback(ctx, data, adminUserId, audit);
    return await route(ctx, data, adminUserId);
  } catch (error) {
    logger.error(
      { err: error, operation: "admin_callback", detail: data.split(":")[1] },
      "Admin action failed",
    );
    if (/^admin:(t|treply|tnote|tst|tpr|tnext)(:|$)/.test(data))
      await edit(ctx, ticketNotFound(), ticketNotFoundKb());
    else await edit(ctx, GENERIC_ERROR, homeOnly());
    return true;
  }
}
const GENERIC_ERROR = M(
  "❌ عملیات انجام نشد",
  "خطایی در پردازش درخواست رخ داد.",
  [],
  tip("لطفاً دوباره تلاش کنید."),
);

async function route(ctx: Context, data: string, adminUserId: number | null): Promise<boolean> {
  if (!ctx.from) return false;
  const adminId = String(ctx.from.id);
  const [a, b, c, d] = data.split(":").slice(1);
  const num = (v?: string) => (v && /^\d+$/.test(v) ? Number(v) : NaN);
  const clear = async () => {
    if (adminUserId) await setChatState(adminUserId, null);
  };
  const ask = async (state: string, prompt: string, keyboard?: InlineKeyboard) => {
    if (!adminUserId) {
      await edit(ctx, M("⚠️ حساب مدیر پیدا نشد", "ابتدا /start را ارسال کنید."), homeOnly());
      return;
    }
    await setChatState(adminUserId, state);
    await edit(ctx, prompt, keyboard ?? cancelOnly());
  };

  if (
    !["bcok", "cardbk", "cardsave"].includes(a ?? "") &&
    !DC_KEEP_STATE.has(a ?? "") &&
    !SRV_KEEP_STATE.has(a ?? "") &&
    !SERVER_EDIT_ACTIONS.has(a ?? "")
  )
    await clear();
  const serverEdit = await serverSettingsCallback(
    ctx,
    a ?? "",
    b,
    c,
    d,
    adminUserId,
    serverSettingsDependencies,
  );
  if (serverEdit !== null) return serverEdit;
  const srvW = await srvWizardRoute(ctx, a ?? "", adminId, adminUserId);
  if (srvW !== null) return srvW;
  if (a?.startsWith("am")) return handleAdminsCallback(ctx, data);
  const actor = await getAdminRecord(adminId);
  const dashHandled = await dashboardCallback(
    ctx,
    a ?? "",
    b,
    c,
    d,
    { finance: canAccess(actor, "finance"), owner: actor?.level === "owner" },
    {
      setState: async (state) => {
        if (adminUserId) await setChatState(adminUserId, state);
      },
    },
  );
  if (dashHandled !== null) return dashHandled;
  if (a === "console") {
    await backToConsole(ctx);
    return true;
  }
  const cardHandled = await cardRoute(ctx, a ?? "", b, c, adminId, adminUserId, ask);
  if (cardHandled !== null) return cardHandled;
  const dcHandled = await discountRoute(ctx, a ?? "", b, c, d, adminId, adminUserId);
  if (dcHandled !== null) return dcHandled;
  if (a?.startsWith("fc")) return forcedAdminRoute(ctx, a, b, c, adminId, adminUserId);
  if (a === "set") {
    await settingsScreen(ctx, canAccess(actor, "admins"));
    return true;
  }
  if (a === "sch") return schedulerCallback(ctx, "sch:main", adminUserId, audit);
  if (a === "spc") {
    const c = await getSupportContact();
    await edit(ctx, supportSettingsText(c), supportSettingsKeyboard(c));
    return true;
  }
  if (a === "spcedit") {
    await ask(
      "admin:spcin",
      supportEditPrompt(await getSupportContact()),
      supportEditCancelKeyboard(),
    );
    return true;
  }
  if (a === "spctg") {
    const before = await getSupportContact();
    // Disabling removes the customers' contact path at once, so it needs the standard
    // two-step confirmation; re-enabling does not.
    if (before.enabled) {
      await edit(
        ctx,
        M(
          "⚠️ غیرفعال کردن پشتیبانی",
          "آیا مطمئنید؟ کاربران دیگر دکمهٔ «ارتباط با پشتیبانی» را نمی‌بینند.",
          [[R("👤", "آیدی فعلی", before.username ? "@" + esc(before.username) : "تنظیم نشده")]],
          tip("هر وقت می‌توانید دوباره فعالش کنید."),
        ),
        kb([["⚪ تأیید غیرفعال‌سازی", "admin:spctgoff"], CANCEL]),
      );
      return true;
    }
    await updateSupportContact({ enabled: true });
    await audit(adminId, "support_contact_toggle", "settings", "support", { enabled: true });
    const c = await getSupportContact();
    await edit(ctx, supportSettingsText(c), supportSettingsKeyboard(c));
    return true;
  }
  if (a === "spctgoff") {
    await updateSupportContact({ enabled: false });
    await audit(adminId, "support_contact_toggle", "settings", "support", { enabled: false });
    const c = await getSupportContact();
    await edit(ctx, supportSettingsText(c), supportSettingsKeyboard(c));
    return true;
  }

  switch (a) {
    case "home":
      await backToConsole(ctx);
      return true;
    case "search": {
      const actor = await getAdminRecord(adminId);
      await edit(
        ctx,
        M("🔎 جست‌وجو", "نوع جست‌وجو را انتخاب کنید."),
        kb(
          [
            canAccess(actor, "users") ? ["👥 کاربر", "admin:usearch"] : null,
            canAccess(actor, "services") ? ["📦 سرویس / سفارش", "admin:ssearch"] : null,
          ],
          [back("admin:home")],
        ),
      );
      return true;
    }
    case "cancel":
      await edit(ctx, M("❌ عملیات لغو شد", "هیچ تغییری اعمال نشد."), homeOnly());
      return true;
    case "logout": {
      await audit(adminId, "logout", null, null);
      await setAdminPanelOpen(adminId, false).catch(() => undefined);
      const me = adminUserId ? await findUser(adminUserId) : null;
      const message = ctx.callbackQuery?.message;
      if (message && "message_id" in message)
        await ctx.api.deleteMessage(message.chat.id, message.message_id).catch(() => undefined);
      await say(
        ctx,
        M(
          "🚪 خروج از پنل",
          "از پنل مدیریت خارج شدید.",
          [],
          tip("برای ورود دوباره از دستور /admin استفاده کنید."),
        ),
        mainKeyboard(me?.language ?? "fa"),
      );
      return true;
    }

    /* 2. users */
    case "users":
      await usersHome(ctx);
      return true;
    case "usearch":
      await ask("admin:usearch", USER_SEARCH);
      return true;
    case "ul":
      if (["active", "blocked", "new"].includes(b ?? "")) await usersList(ctx, b!, num(c) || 0);
      return true;
    case "u":
      if (!isNaN(num(b))) await userDetail(ctx, num(b));
      return true;
    case "ua":
      if (!isNaN(num(b))) await userActions(ctx, num(b));
      return true;
    case "us":
      if (!isNaN(num(b))) await userServices(ctx, num(b), num(c) || 0);
      return true;
    case "uw":
      if (!isNaN(num(b))) await userWallet(ctx, num(b));
      return true;
    case "ut":
      if (!isNaN(num(b))) await userTransactions(ctx, num(b), num(c) || 0);
      return true;
    case "utd":
      if ((b === "p" || b === "w") && isUuid(c)) await userTransactionDetail(ctx, b, c!);
      return true;
    case "utimg": {
      if (!isUuid(b)) return true;
      const p = await getCardPayment(b!);
      const fileId = p?.receiptFileId;
      if (p && fileId) {
        const options = {
          caption: receiptImageCaption(p.publicId),
          parse_mode: "HTML" as const,
          reply_markup: receiptImageKb(),
        };
        // A receipt sent as an image file cannot be shown as a photo; send it as a file instead.
        await ctx
          .replyWithPhoto(fileId, options)
          .catch(() => ctx.replyWithDocument(fileId, options));
      }
      return true;
    }
    case "utcl":
      await ctx.deleteMessage().catch(() => undefined);
      return true;
    case "ur":
      if (!isNaN(num(b))) await userReferrals(ctx, num(b), num(c) || 0);
      return true;
    case "ulang": {
      const u = await findUser(num(b));
      if (!u) return edit(ctx, userNotFound(), homeOnly()).then(() => true);
      const next = u.language === "fa" ? "en" : "fa";
      unwrap(
        await adminDb()
          .from("apexnet_users")
          .update({ language: next, updated_at: new Date().toISOString() })
          .eq("id", u.id)
          .select("id"),
      );
      await audit(adminId, "user_language", "user", String(u.id), { language: next });
      await edit(
        ctx,
        M("✅ زبان تغییر کرد", "زبان کاربر بروزرسانی شد.", [
          [R("🌐", "زبان جدید", next === "fa" ? "فارسی" : "English")],
        ]),
        userActKb({ ...u, language: next }),
      );
      return true;
    }
    case "um": {
      const u = await findUser(num(b));
      if (!u) return edit(ctx, userNotFound(), homeOnly()).then(() => true);
      await ask(`admin:um:${u.id}`, messagePromptText(u.telegramId), messagePromptKb(u.id));
      return true;
    }
    // Blocking and unblocking apply at once; the *ok actions remain for confirm buttons on
    // already-sent messages.
    case "ub":
    case "uub":
    case "ubok":
    case "uubok": {
      const u = await findUser(num(b));
      if (!u) return edit(ctx, userNotFound(), homeOnly()).then(() => true);
      if (await isAdminId(u.telegramId)) {
        await edit(
          ctx,
          M(
            "⚠️ عملیات ممکن نیست",
            "این عملیات برای این کاربر قابل انجام نیست.",
            [],
            tip("مسدودسازی مدیر سیستم امکان‌پذیر نیست."),
          ),
          backOnly(`admin:u:${u.id}`),
        );
        return true;
      }
      const block = a === "ub" || a === "ubok";
      const next = block ? "blocked" : "active";
      if (u.status !== next) {
        unwrap(
          await adminDb()
            .from("apexnet_users")
            .update({ status: next, updated_at: new Date().toISOString() })
            .eq("id", u.id)
            .select("id"),
        );
        await audit(adminId, block ? "user_block" : "user_unblock", "user", String(u.id));
        await notify(
          ctx,
          u.telegramId,
          block
            ? M("⚠️ حساب مسدود شد", "حساب ApexNet شما توسط مدیریت مسدود شد.")
            : M("✅ حساب فعال شد", "حساب ApexNet شما دوباره فعال شد."),
        );
      }
      await edit(ctx, accessChangedText(block, u.telegramId), accessChangedKb(u.id, block));
      return true;
    }
    case "wadd": {
      const u = await findUser(num(b));
      if (!u || (c !== "+" && c !== "-"))
        return edit(ctx, userNotFound(), homeOnly()).then(() => true);
      await ask(
        `admin:wamount:${u.id}:${c}`,
        balancePromptText(c, u.telegramId, u.balanceToman),
        balancePromptKb(u.id),
      );
      return true;
    }
    case "wok": {
      const userId = num(b),
        amount = Number(c);
      if (isNaN(userId) || !Number.isSafeInteger(amount) || !d || !/^[a-f\d]{16}$/.test(d))
        return false;
      const { data: res, error } = await adminDb().rpc("apexnet_admin_adjust_wallet", {
        p_user_id: userId,
        p_amount: amount,
        p_idempotency_key: `admin-adjust:${d}`,
        p_description: amount > 0 ? "Admin wallet credit" : "Admin wallet debit",
      });
      if (error) throw new Error(error.message);
      const r = res as any;
      if (r?.error === "duplicate")
        return edit(
          ctx,
          M("ℹ️ عملیات تکراری", "این عملیات قبلاً انجام شده است."),
          walletKb(userId),
        ).then(() => true);
      if (r?.error === "insufficient_balance")
        return edit(
          ctx,
          M(
            "⚠️ موجودی کافی نیست",
            "موجودی کاربر برای این کاهش کافی نیست.",
            [],
            tip("مبلغ کمتری وارد کنید."),
          ),
          walletKb(userId),
        ).then(() => true);
      if (r?.error) return edit(ctx, GENERIC_ERROR, homeOnly()).then(() => true);
      await audit(adminId, "wallet_adjust", "user", String(userId), {
        amount,
        before: r.before,
        after: r.after,
      });
      const u = await findUser(userId);
      if (u)
        await notify(
          ctx,
          u.telegramId,
          M("👛 موجودی کیف پول تغییر کرد", "موجودی کیف پول شما توسط مدیریت بروزرسانی شد.", [
            [
              R(
                amount > 0 ? "➕" : "➖",
                amount > 0 ? "مبلغ افزایش" : "مبلغ کاهش",
                money(Math.abs(amount)),
              ),
              R("👛", "موجودی جدید", money(r.after)),
            ],
          ]),
        );
      const now = new Date();
      await edit(
        ctx,
        M(
          amount > 0 ? "<b>🧾 رسید افزایش موجودی</b>" : "<b>🧾 رسید کاهش موجودی</b>",
          undefined,
          [
            [
              R("👤", "کاربر", `<b>${payUserName(u)}</b>`),
              R("🆔", "شناسه", code(String(u?.telegramId ?? "—"))),
              R("💵", "مبلغ", code(money(Math.abs(amount)))),
              R("👛", "موجودی قبل", code(money(r.before))),
              R("💎", "موجودی بعد", `<b>${money(r.after)}</b>`),
              R("🕒", "زمان", `\u200F${JTIME.format(now)} | ${JDATE.format(now)}`),
              R("✅", "وضعیت", "موفق"),
            ],
          ],
          tip("این تغییر در تاریخچه‌ی کاربر ثبت شد."),
        ),
        walletReceiptKb(userId),
      );
      return true;
    }

    /* 4. services */
    case "svcs":
      await servicesHome(ctx);
      return true;
    case "ssearch":
      await ask("admin:ssearch", SERVICE_SEARCH);
      return true;
    case "sl":
      if (["active", "expired", "provisioning", "processing"].includes(b ?? ""))
        await servicesList(ctx, b!, num(c) || 0);
      return true;
    case "s":
      if (isUuid(b)) await serviceDetail(ctx, b!);
      return true;
    case "su": {
      if (!isUuid(b)) return false;
      const s = await findService(b!);
      if (!s) return edit(ctx, serviceNotFound(), homeOnly()).then(() => true);
      await userDetail(ctx, s.userId);
      return true;
    }
    case "sact": {
      if (!isUuid(b)) return false;
      const s = await findService(b!);
      if (!s) return edit(ctx, serviceNotFound(), homeOnly()).then(() => true);
      const u = await findUser(s.userId);
      await edit(ctx, serviceOperationsText(s, u), actionsKb(s.id, s.status));
      return true;
    }
    case "susage":
    case "ssync":
    case "s3x": {
      if (!isUuid(b)) return false;
      const x = await serviceClient(b!);
      if (!x) return edit(ctx, serviceNotFound(), homeOnly()).then(() => true);
      if (!x.client || !x.srv) {
        const f = connFail(`admin:${a}:${b}`, null, `admin:s:${b}`);
        return edit(ctx, f.text, f.keyboard).then(() => true);
      }
      await edit(ctx, M("⏳ در حال دریافت اطلاعات از 3X-UI", `سرور ${esc(x.srv.name)}`));
      try {
        const expiry = await x.client.getClientExpiryTime(x.s.clientEmail, x.s.clientUuid);
        if (expiry === undefined) {
          await edit(
            ctx,
            M(
              "⚠️ کلاینت پیدا نشد",
              "کلاینت این سرویس در 3X-UI پیدا نشد.",
              [],
              tip("ممکن است کلاینت از پنل حذف شده باشد."),
            ),
            kb([[RETRY, `admin:${a}:${b}`]], [back(`admin:s:${b}`)]),
          );
          return true;
        }
        const used = await x.client.getUsedBytes(x.s.clientEmail);
        const patch: any = { used_bytes: used, updated_at: new Date().toISOString() };
        if (expiry > 0) patch.expires_at = new Date(expiry).toISOString();
        unwrap(await adminDb().from("apexnet_services").update(patch).eq("id", b).select("id"));
        const k = kb(
          [[a === "ssync" ? "🔄 بروزرسانی" : REFRESH, `admin:${a}:${b}`]],
          [back(`admin:s:${b}`)],
        );
        const exp = expiry > 0 ? new Date(expiry) : x.s.expiresAt;
        if (a === "ssync") {
          await audit(adminId, "service_sync", "service", b!);
          await edit(
            ctx,
            M("✅ همگام‌سازی انجام شد", `اطلاعات سرویس ${code(x.s.publicId)} با 3X-UI همگام شد.`),
            k,
          );
        } else if (a === "susage") {
          await edit(ctx, serviceUsageText(x.s, used, exp), k);
        } else {
          const live = expiry === 0 || expiry > Date.now();
          await edit(
            ctx,
            M("🔗 وضعیت 3X-UI", `وضعیت کلاینت سرویس ${code(x.s.publicId)} در پنل.`, [
              [
                R("🟢", "اتصال", "برقرار"),
                R("📧", "ایمیل کلاینت", code(x.s.clientEmail)),
                R("📡", "Inbound", esc(x.srv.inboundId)),
                R(live ? "🟢" : "⌛", "وضعیت کلاینت", live ? "فعال" : "منقضی"),
              ],
            ]),
            k,
          );
        }
      } catch (error) {
        logger.warn(
          { err: error, serviceId: b, operation: "admin_service_sync" },
          "Service sync failed",
        );
        const f = connFail(`admin:${a}:${b}`, x.srv.id, `admin:s:${b}`);
        await edit(ctx, f.text, f.keyboard);
      }
      return true;
    }
    case "sren": {
      if (!isUuid(b)) return false;
      const s = await findService(b!);
      if (!s) return edit(ctx, serviceNotFound(), homeOnly()).then(() => true);
      await edit(
        ctx,
        M(
          "♻️ تمدید سرویس",
          `مدت تمدید سرویس ${code(s.publicId)} را انتخاب کنید.`,
          [],
          tip("تمدید توسط مدیر رایگان است."),
        ),
        kb(
          [
            ["۷ روز", `admin:srenc:${b}:7`],
            ["۳۰ روز", `admin:srenc:${b}:30`],
          ],
          [
            ["۶۰ روز", `admin:srenc:${b}:60`],
            ["۹۰ روز", `admin:srenc:${b}:90`],
          ],
          [CANCEL],
        ),
      );
      return true;
    }
    case "srenc": {
      if (!isUuid(b) || ![7, 30, 60, 90].includes(num(c))) return false;
      const s = await findService(b!);
      if (!s) return edit(ctx, serviceNotFound(), homeOnly()).then(() => true);
      await edit(
        ctx,
        M(
          "♻️ تأیید تمدید",
          "لطفاً جزئیات را بررسی و تأیید کنید.",
          [
            [
              R("🆔", "سرویس", code(s.publicId)),
              R("📅", "مدت تمدید", `${fa(num(c))} روز`),
              R("💵", "هزینه", "رایگان (مدیر)"),
            ],
          ],
          tip("تمدید در 3X-UI و دیتابیس اعمال می‌شود."),
        ),
        kb([["✅ تأیید تمدید", `admin:srenok:${b}:${c}`], CANCEL]),
      );
      return true;
    }
    case "srenok": {
      if (!isUuid(b) || ![7, 30, 60, 90].includes(num(c))) return false;
      const x = await serviceClient(b!);
      if (!x) return edit(ctx, serviceNotFound(), homeOnly()).then(() => true);
      const fail = (why: string) =>
        edit(
          ctx,
          M("❌ تمدید انجام نشد", why, [], tip("بعد از بررسی وضعیت پنل دوباره تلاش کنید.")),
          kb([[RETRY, `admin:srenok:${b}:${c}`]], [back(`admin:s:${b}`)]),
        ).then(() => true);
      if (!x.client) return fail("سرور این سرویس در دسترس نیست.");
      await edit(ctx, M("⏳ در حال تمدید سرویس", "لطفاً چند لحظه صبر کنید."));
      const panel = await x.client
        .getClientExpiryTime(x.s.clientEmail, x.s.clientUuid)
        .catch(() => undefined);
      if (panel === undefined) return fail("کلاینت در 3X-UI پیدا نشد یا اتصال برقرار نشد.");
      const next = Math.max(Date.now(), x.s.expiresAt.getTime(), panel) + num(c) * 864e5;
      const owner = await findUser(x.s.userId).catch(() => null);
      try {
        await x.client.updateClientExpiryTime(
          x.s.clientEmail,
          x.s.clientUuid,
          next,
          owner ? clientDisplayName(x.s.publicId, x.s.volumeGb, next, owner.telegramId) : undefined,
        );
      } catch {
        return fail("3X-UI تغییر تاریخ را تأیید نکرد.");
      }
      unwrap(
        await adminDb()
          .from("apexnet_services")
          .update({
            status: "active",
            expires_at: new Date(next).toISOString(),
            duration_days: x.s.durationDays + num(c),
            updated_at: new Date().toISOString(),
          })
          .eq("id", b)
          .select("id"),
      );
      await resetRenewalFlags(b!);
      await audit(adminId, "service_renew", "service", b!, { days: num(c) });
      const u = await findUser(x.s.userId);
      if (u)
        await notify(
          ctx,
          u.telegramId,
          renewalNoticeText(x.s.publicId, num(c), new Date(next)),
          renewalNoticeKb(b!),
        );
      await edit(
        ctx,
        M("✅ سرویس تمدید شد", "تمدید با موفقیت انجام شد.", [
          [
            R("🆔", "سرویس", code(x.s.publicId)),
            R("📅", "مدت تمدید", `${fa(num(c))} روز`),
            R("📅", "پایان جدید", day(new Date(next))),
          ],
        ]),
        serviceKb(b!),
      );
      return true;
    }
    case "sstop":
    case "sdel": {
      if (!isUuid(b)) return false;
      const s = await findService(b!);
      if (!s) return edit(ctx, serviceNotFound(), homeOnly()).then(() => true);
      if (a === "sstop")
        await edit(
          ctx,
          M(
            "⚠️ توقف سرویس",
            `آیا از توقف سرویس ${code(s.publicId)} مطمئن هستید؟`,
            [],
            warn("کلاینت از 3X-UI حذف می‌شود و کاربر دسترسی نخواهد داشت."),
          ),
          kb([["🚫 تأیید توقف", `admin:sstopok:${b}`], CANCEL]),
        );
      else
        await edit(
          ctx,
          M(
            "⚠️ حذف سرویس",
            `آیا از حذف سرویس ${code(s.publicId)} مطمئن هستید؟`,
            [],
            warn("این عملیات غیرقابل بازگشت است."),
          ),
          kb([["🗑️ تأیید حذف", `admin:sdelok:${b}`], CANCEL]),
        );
      return true;
    }
    case "sstopok":
    case "sdelok": {
      if (!isUuid(b)) return false;
      const x = await serviceClient(b!);
      if (!x) return edit(ctx, serviceNotFound(), homeOnly()).then(() => true);
      await edit(ctx, M("⏳ در حال حذف کلاینت از 3X-UI", "لطفاً چند لحظه صبر کنید."));
      if (x.client) {
        const removed = await x.client
          .deleteClientIfPresent(x.s.clientEmail, x.s.clientUuid)
          .catch(() => false);
        if (!removed) {
          const f = connFail(`admin:${a}:${b}`, x.srv?.id ?? null, `admin:s:${b}`);
          return edit(ctx, f.text, f.keyboard).then(() => true);
        }
      }
      if (a === "sstopok") {
        unwrap(
          await adminDb()
            .from("apexnet_services")
            .update({ status: "cancelled", updated_at: new Date().toISOString() })
            .eq("id", b)
            .select("id"),
        );
        await audit(adminId, "service_stop", "service", b!);
        await edit(
          ctx,
          M("✅ سرویس متوقف شد", `سرویس ${code(x.s.publicId)} متوقف و کلاینت آن حذف شد.`),
          backOnly(`admin:s:${b}`),
        );
      } else {
        unwrap(
          await adminDb()
            .from("apexnet_support_tickets")
            .update({ service_id: null })
            .eq("service_id", b)
            .select("id"),
        );
        unwrap(
          await adminDb()
            .from("apexnet_purchase_drafts")
            .delete()
            .eq("service_id", b)
            .select("user_id"),
        );
        unwrap(await adminDb().from("apexnet_services").delete().eq("id", b).select("id"));
        await audit(adminId, "service_delete", "service", b!, {
          userId: x.s.userId,
          code: x.s.publicId,
        });
        await edit(
          ctx,
          M("✅ سرویس حذف شد", `سرویس ${code(x.s.publicId)} از ApexNet و 3X-UI حذف شد.`),
          backOnly("admin:svcs"),
        );
      }
      return true;
    }

    /* 5. servers */
    case "srvs":
      await serversHome(ctx);
      return true;
    case "srvl":
      await serversList(ctx, num(b) || 0);
      return true;
    case "srv":
      if (isUuid(b)) await serverDetail(ctx, b!);
      return true;
    case "srvh": {
      const servers = (
        unwrap(await adminDb().from("apexnet_servers").select("*").order("name")) as any[]
      ).map(mapServer);
      if (servers.length)
        await edit(ctx, M("⏳ در حال تست اتصال سرورها", "لطفاً چند لحظه صبر کنید."));
      const res = await Promise.all(servers.map(async (s) => ({ s, r: await liveTest(s) })));
      await audit(adminId, "server_test", "server", "all");
      const anyBad = res.some(({ r }) => !r.ok);
      await edit(
        ctx,
        M(
          "🩺 سلامت سرورها",
          "نتیجه تست اتصال زنده همه سرورها.",
          [res.map(({ s, r }) => R(r.ok ? "🟢" : "🔴", esc(s.name), r.ok ? ms(r.ms) : "قطع"))],
          !servers.length
            ? tip("هنوز سروری ثبت نشده است.")
            : anyBad
              ? warn("سرورهای قطع را بررسی کنید.")
              : tip("همه سرورها متصل هستند."),
        ),
        kb([[REFRESH, "admin:srvh"]], [back("admin:srvs")]),
      );
      return true;
    }
    case "srvsync": {
      const svcs = (
        unwrap(
          await adminDb().from("apexnet_services").select("*").eq("status", "active").limit(300),
        ) as any[]
      ).map(mapService);
      await edit(
        ctx,
        M("⏳ در حال همگام‌سازی سرورها", `${fa(svcs.length)} سرویس فعال بررسی می‌شود.`),
      );
      const clients = new Map<string, ThreeXUIClient | null>();
      let ok = 0,
        fail = 0;
      for (const s of svcs) {
        if (!clients.has(s.serverId)) {
          const srv = await findServer(s.serverId);
          clients.set(s.serverId, srv ? new ThreeXUIClient(srv) : null);
        }
        const cl = clients.get(s.serverId);
        if (!cl) {
          fail++;
          continue;
        }
        try {
          const used = await cl.getUsedBytes(s.clientEmail);
          await adminDb()
            .from("apexnet_services")
            .update({ used_bytes: used, updated_at: new Date().toISOString() })
            .eq("id", s.id);
          ok++;
        } catch {
          fail++;
        }
      }
      await adminDb().rpc("apexnet_mark_expired_services");
      await audit(adminId, "servers_sync", null, null, { ok, fail });
      await edit(
        ctx,
        M(
          fail > 0 ? "⚠️ همگام‌سازی سرورها انجام شد" : "✅ همگام‌سازی سرورها انجام شد",
          "مصرف سرویس‌های فعال از 3X-UI بروزرسانی شد.",
          [[R("✅", "موفق", ok), R("❌", "ناموفق", fail)]],
          fail > 0
            ? tip("برای سرویس‌های ناموفق، اتصال سرور را بررسی کنید.")
            : tip("همه سرویس‌ها با موفقیت همگام شدند."),
        ),
        kb([[REFRESH, "admin:srvsync"]], [back("admin:srvs")]),
      );
      return true;
    }
    case "srvu": {
      if (!isUuid(b)) return false;
      const rows = unwrap(
        await adminDb().from("apexnet_services").select("user_id").eq("server_id", b).limit(100000),
      ) as any[];
      const all = [...new Set(rows.map((r) => r.user_id as number))];
      const nm = await names(all.slice(0, 20));
      await edit(
        ctx,
        M(
          "👤 کاربران سرور",
          "کاربرانی که روی این سرور سرویس دارند.",
          [[R("🔢", "تعداد کل", all.length)]],
          all.length
            ? tip("برای مشاهده پروفایل روی نام کاربر بزنید.")
            : tip("هنوز کاربری روی این سرور سرویس ندارد."),
        ),
        kb(
          ...itemGrid(
            all
              .slice(0, 20)
              .map((id): Btn => [userItemLabel(nm.get(id) ?? "#" + id), `admin:u:${id}`]),
          ),
          [back(`admin:srv:${b}`)],
        ),
      );
      return true;
    }
    case "srvsv":
      if (isUuid(b))
        await servicesList(ctx, "all", num(c) || 0, `admin:srvsv:${b}`, `admin:srv:${b}`, b);
      return true;
    case "x": {
      if (!isUuid(b)) return false;
      const s = await findServer(b!);
      if (!s) return edit(ctx, serverNotFound(), homeOnly()).then(() => true);
      await edit(
        ctx,
        M(
          "🔗 پنل 3X-UI",
          `داده‌های زنده پنل سرور ${esc(s.name)}.`,
          [],
          tip("برای بروزرسانی اطلاعات از دکمه همگام‌سازی استفاده کنید."),
        ),
        kb(
          [
            ["📡 Inbounds", `admin:xi:${b}`],
            ["👤 Clients", `admin:xc:${b}`],
          ],
          [
            ["📶 Traffic", `admin:xt:${b}`],
            ["🧪 تست اتصال", `admin:xtest:${b}`],
          ],
          [back(`admin:srv:${b}`)],
        ),
      );
      return true;
    }
    case "xi":
    case "xc":
    case "xt":
      if (isUuid(b)) await xOverview(ctx, b!, a[1] as "i" | "c" | "t");
      return true;
    case "xtest": {
      if (!isUuid(b)) return false;
      const s = await findServer(b!);
      if (!s) return edit(ctx, serverNotFound(), homeOnly()).then(() => true);
      await edit(ctx, M("⏳ در حال تست اتصال", `سرور ${esc(s.name)}`));
      const r = await liveTest(s);
      await audit(adminId, "server_test", "server", s.id, { ok: r.ok });
      if (r.ok)
        await edit(
          ctx,
          M(
            "✅ اتصال سالم است",
            `نتیجه تست اتصال سرور ${esc(s.name)}.`,
            [[R("🟢", "وضعیت", "متصل"), R("⏱️", "زمان پاسخ", ms(r.ms))]],
            tip("سرور آماده استفاده است."),
          ),
          kb([["🔄 همگام‌سازی", `admin:xtest:${b}`]], [back(`admin:srv:${b}`)]),
        );
      else
        await edit(
          ctx,
          M(
            "❌ اتصال برقرار نشد",
            `نتیجه تست اتصال سرور ${esc(s.name)}.`,
            [[R("🔴", "وضعیت", "قطع")]],
            tip("آدرس، نام کاربری و رمز پنل را بررسی کنید."),
          ),
          kb([[RETRY, `admin:xtest:${b}`]], [back(`admin:srv:${b}`)]),
        );
      return true;
    }
    case "srva":
      if (isUuid(b)) await serverSettings(ctx, b!);
      return true;
    case "srvtg": {
      if (!isUuid(b)) return false;
      const s = await findServer(b!);
      if (!s) return edit(ctx, serverNotFound(), homeOnly()).then(() => true);
      // Disabling stops new sales on this server for everyone at once, so it needs
      // the standard two-step confirmation; re-enabling does not.
      if (s.enabled) {
        await edit(
          ctx,
          M(
            "⚠️ غیرفعال کردن فروش",
            `آیا از غیرفعال کردن فروش روی سرور ${esc(s.name)} ${esc(s.flag)} مطمئنید؟`,
            [],
            tip(
              "سرویس‌های فعلی این سرور تحت تأثیر قرار نمی‌گیرند؛ هر وقت می‌توانید دوباره فعالش کنید.",
            ),
          ),
          kb([
            ["⚪ تأیید غیرفعال‌سازی", `admin:srvtgoff:${b}`],
            ["❌ انصراف", `admin:srva:${b}`],
          ]),
        );
        return true;
      }
      unwrap(
        await adminDb()
          .from("apexnet_servers")
          .update({ enabled: true, updated_at: new Date().toISOString() })
          .eq("id", b)
          .select("id"),
      );
      await audit(adminId, "server_toggle", "server", b!, { enabled: true });
      const mid = ctx.callbackQuery?.message?.message_id;
      if (mid)
        await showServerSettings(ctx, { ...s, enabled: true }, mid, "main", "✅ فروش فعال شد.");
      return true;
    }
    case "srvtgoff": {
      if (!isUuid(b)) return false;
      const s = await findServer(b!);
      if (!s) return edit(ctx, serverNotFound(), homeOnly()).then(() => true);
      unwrap(
        await adminDb()
          .from("apexnet_servers")
          .update({ enabled: false, updated_at: new Date().toISOString() })
          .eq("id", b)
          .select("id"),
      );
      await audit(adminId, "server_toggle", "server", b!, { enabled: false });
      const mid = ctx.callbackQuery?.message?.message_id;
      if (mid)
        await showServerSettings(ctx, { ...s, enabled: false }, mid, "main", "✅ فروش غیرفعال شد.");
      return true;
    }
    case "srvsub": {
      if (!isUuid(b)) return false;
      await serverSettingsCallback(
        ctx,
        "ssm",
        b,
        "sub",
        undefined,
        adminUserId,
        serverSettingsDependencies,
      );
      return true;
    }
    case "srvsubt": {
      if (!isUuid(b)) return false;
      const s = await findServer(b!);
      if (!s) return edit(ctx, serverNotFound(), homeOnly()).then(() => true);
      const r = await checkSubscriptionService(s);
      await adminDb()
        .from("apexnet_servers")
        .update({
          sub_health_status: r.ok ? "healthy" : "unavailable",
          updated_at: new Date().toISOString(),
        })
        .eq("id", s.id);
      await edit(
        ctx,
        r.ok
          ? M("🟢 سرویس اشتراک سالم است", "Subscription Service پنل پاسخ داد.", [
              [R("🔗", "آدرس", code(r.url))],
            ])
          : M(
              "🔴 سرویس اشتراک پاسخ نمی‌دهد",
              "لینک‌های اشتراک کاربران کار نخواهند کرد.",
              [[R("🔗", "آدرس", code(r.url)), R("⚠️", "خطا", esc(r.error ?? ""))]],
              warn("Subscription را در تنظیمات پنل فعال کنید و دامنه/پورت/مسیر را بررسی کنید."),
            ),
        settingsKb(s),
      );
      return true;
    }
    case "sresend": {
      if (!isUuid(b)) return false;
      const s = await findService(b!);
      if (!s) return edit(ctx, serviceNotFound(), homeOnly()).then(() => true);
      const u = await findUser(s.userId);
      if (!s.subscriptionLink || !s.subscriptionQr || !u) {
        await edit(
          ctx,
          M("⚠️ لینک اشتراک ثبت نشده", "برای این سرویس لینک اشتراک ذخیره نشده است."),
          actionsKb(b!, s.status),
        );
        return true;
      }
      try {
        await ctx.api.sendMessage(
          u.telegramId,
          `<b>🔗 لینک اشتراک سرویس ${esc(s.publicId)}</b>\n\n<code>${esc(s.subscriptionLink)}</code>\n\n💡 برای کپی، روی لینک بزنید و در برنامه به‌عنوان Subscription\u200F اضافه کنید.`,
          { ...HTML, link_preview_options: { is_disabled: true } },
        );
        await ctx.api.sendPhoto(
          u.telegramId,
          new InputFile(Buffer.from(s.subscriptionQr, "base64"), "apexnet-sub-qr.gif"),
          { caption: subscriptionQrCaption(true), ...HTML },
        );
        await audit(String(ctx.from?.id ?? ""), "service_resend_sub", "service", s.id);
        await edit(
          ctx,
          M("✅ ارسال شد", "لینک و QR اشتراک برای کاربر ارسال شد."),
          actionsKb(b!, s.status),
        );
      } catch {
        await edit(
          ctx,
          M(
            "❌ ارسال ناموفق بود",
            "پیام به کاربر نرسید.",
            [],
            tip("ممکن است کاربر ربات را مسدود کرده باشد."),
          ),
          actionsKb(b!, s.status),
        );
      }
      return true;
    }
    case "srvprice": {
      if (!isUuid(b)) return false;
      await serverSettingsCallback(
        ctx,
        "sse",
        b,
        "price",
        undefined,
        adminUserId,
        serverSettingsDependencies,
      );
      return true;
    }
    case "srvdel":
    case "srvdelok": {
      if (!isUuid(b)) return false;
      const s = await findServer(b!);
      if (!s) return edit(ctx, serverNotFound(), homeOnly()).then(() => true);
      const used = await count("apexnet_services", (q) => q.eq("server_id", b));
      if (used > 0) {
        await edit(
          ctx,
          "⚠️ این سرور سرویس ثبت‌شده دارد و حذف نمی‌شود.",
          backOnly(`admin:srva:${s.id}`),
        );
        return true;
      }
      if (a === "srvdel") {
        await edit(
          ctx,
          M(
            "<b>🗑 حذف سرور</b>",
            `آیا از حذف سرور ${esc(s.name)} ${esc(s.flag)} مطمئنید؟\nاین عمل قابل بازگشت نیست.`,
          ),
          kb([
            ["✅ بله، حذف شود", `admin:srvdelok:${b}`],
            ["❌ خیر", `admin:srva:${b}`],
          ]),
        );
        return true;
      }
      unwrap(
        await adminDb()
          .from("apexnet_purchase_drafts")
          .delete()
          .eq("server_id", b)
          .select("user_id"),
      );
      unwrap(await adminDb().from("apexnet_servers").delete().eq("id", b).select("id"));
      await audit(adminId, "server_delete", "server", b!, { name: s.name });
      await edit(ctx, "✅ سرور حذف شد.", kb([["↩️ بازگشت", "admin:srvl"]]));
      return true;
    }

    /* 6. finance */
    case "fin":
      if (b === "r") await ctx.answerCallbackQuery("🔄 در حال بروزرسانی...").catch(() => undefined);
      await financeHome(ctx);
      return true;
    case "fpend":
      await pendingList(ctx, num(b) || 0);
      return true;
    case "ftxh":
      await txHome(ctx);
      return true;
    case "ftf":
      if (b) await txFiltered(ctx, b, num(c) || 0);
      else await txHome(ctx);
      return true;
    case "fts":
      await ask("admin:fts", TX_SEARCH);
      return true;
    case "ftc":
      await ask("admin:ftc", TX_CUSTOM_PROMPT, backOnly("admin:ftxh"));
      return true;
    case "fttypes":
      await edit(
        ctx,
        M(
          "🧮 فیلتر نوع",
          "گروه تراکنش‌ها را انتخاب کنید.",
          [],
          tip("برای جستجوی دقیق‌تر، وضعیت مورد نظر را انتخاب کنید."),
        ),
        kb(
          [
            [`${KEEP_ROW}✅ موفق`, "admin:ftf:ok:0"],
            ["❌ ناموفق", "admin:ftf:fail:0"],
          ],
          [[`${KEEP_ROW}⏳ در انتظار`, "admin:ftf:pend:0"]],
          [back("admin:ftxh"), HOME],
        ),
      );
      return true;
    case "ftexport":
      await exportTransactions(ctx);
      return true;
    case "frep":
      await revenueReport(ctx, b);
      return true;
    case "ftx":
      await txList(ctx, {
        base: "admin:ftx",
        backTo: "admin:fin",
        title: "🧾 تراکنش‌ها",
        desc: "فهرست همه‌ی تراکنش‌های مالی کاربران.",
        page: num(b) || 0,
        apply: (q) => q,
      });
      return true;
    case "fref":
      await refundList(ctx, num(b) || 0);
      return true;
    case "fpay":
      if (b && PAY_FILTERS[b]) await paymentsList(ctx, num(c) || 0, PAY_FILTERS[b]);
      else await paymentsList(ctx, num(b) || 0);
      return true;
    case "fw":
      await walletHome(ctx);
      return true;
    case "tx":
      if (isUuid(b)) await txDetail(ctx, b!);
      return true;
    case "txnop":
      return true;

    /* 7. orders */
    case "ord":
      await ordersHome(ctx);
      return true;
    case "ol":
      if (ORDER_TITLE[b ?? ""]) await ordersList(ctx, b!, num(c) || 0);
      return true;
    case "o":
      if (isUuid(b)) await orderDetail(ctx, b!);
      return true;
    case "ocan": {
      if (!isUuid(b)) return false;
      const [p, os] = await Promise.all([orderPayment(b!), findService(b!)]);
      await edit(
        ctx,
        M(
          "⚠️ لغو سفارش",
          "آیا از لغو این سفارش مطمئن هستید؟",
          [
            [
              R("🆔", "سفارش", os ? code(os.publicId) : "—"),
              R("💵", "مبلغ برگشتی", money(Number(p?.amount_toman ?? 0))),
            ],
          ],
          tip("مبلغ به کیف پول کاربر برمی‌گردد."),
        ),
        kb([["🚫 تأیید لغو سفارش", `admin:ocanok:${b}`], CANCEL]),
      );
      return true;
    }
    case "ocanok": {
      if (!isUuid(b)) return false;
      const s = await findService(b!);
      if (!s)
        return edit(
          ctx,
          M("ℹ️ سفارش پیدا نشد", "سفارش مورد نظر در سیستم وجود ندارد."),
          homeOnly(),
        ).then(() => true);
      if (s.status !== "provisioning")
        return edit(
          ctx,
          M("ℹ️ عملیات تکراری", "این سفارش دیگر در حال پردازش نیست."),
          backOnly(`admin:o:${b}`),
        ).then(() => true);
      const p = await orderPayment(b!);
      const amount = Number(p?.amount_toman ?? 0);
      const srv = await findServer(s.serverId);
      if (srv) {
        const removed = await new ThreeXUIClient(srv)
          .deleteClientIfPresent(s.clientEmail, s.clientUuid)
          .catch(() => false);
        if (!removed) {
          const f = connFail(`admin:ocanok:${b}`, srv.id, `admin:o:${b}`);
          return edit(ctx, f.text, f.keyboard).then(() => true);
        }
      }
      const { data: res, error } = await adminDb().rpc("apexnet_refund_purchase", {
        p_service_id: b,
        p_user_id: s.userId,
        p_amount: amount,
        p_reason: "cancelled_by_admin",
      });
      if (error || (res as any)?.error) throw new Error(error?.message ?? "refund failed");
      await audit(adminId, "order_cancel", "service", b!, { amount });
      const u = await findUser(s.userId);
      if (u)
        await notify(
          ctx,
          u.telegramId,
          M("↩️ سفارش لغو شد", "سفارش شما لغو و مبلغ آن به کیف پول شما برگردانده شد.", [
            [R("💵", "مبلغ", money(amount))],
          ]),
        );
      await edit(
        ctx,
        M("✅ سفارش لغو شد", "سفارش لغو و مبلغ به کیف پول کاربر برگردانده شد.", [
          [R("💵", "مبلغ", money(amount))],
        ]),
        backOnly("admin:ord"),
      );
      return true;
    }

    /* 8. support */
    case "sup":
      await supportHome(ctx);
      return true;
    case "tl":
      if (TK[b ?? ""]) await ticketsList(ctx, b ?? "", num(c) || 0);
      return true;
    case "t":
      if (b && isUuid(b)) await ticketDetail(ctx, b);
      else await edit(ctx, ticketNotFound(), ticketNotFoundKb());
      return true;
    case "tnext": {
      // The originating message carries the handled ticket's existing detail button.
      // Reading it avoids mutable session state and keeps old admin:tnext buttons usable.
      const message = ctx.callbackQuery?.message;
      const handled = message?.reply_markup?.inline_keyboard
        .flat()
        .find(
          (button) => "callback_data" in button && button.callback_data?.startsWith("admin:t:"),
        );
      const exclude =
        handled && "callback_data" in handled
          ? handled.callback_data?.slice("admin:t:".length)
          : undefined;
      let query = adminDb().from("apexnet_support_tickets").select("id").eq("status", "open");
      if (exclude && isUuid(exclude)) query = query.neq("id", exclude);
      const row = unwrap(
        await query.order("created_at", { ascending: true }).limit(1).maybeSingle(),
      ) as any;
      if (row) await ticketDetail(ctx, row.id);
      else await supportHome(ctx);
      return true;
    }
    case "treply": {
      if (!b || !isUuid(b)) {
        await edit(ctx, ticketNotFound(), ticketNotFoundKb());
        return true;
      }
      const t = await ticketRow(b ?? "");
      if (!t) return edit(ctx, ticketNotFound(), ticketNotFoundKb()).then(() => true);
      await ask(
        `admin:treply:${b}`,
        `<b>✍️ پاسخ به درخواست ${t.publicId}</b>\n\nمتن پاسخ را ارسال کنید.`,
        kb([["❌ انصراف", `admin:t:${b}`]]),
      );
      return true;
    }
    case "tnote": {
      if (!b || !isUuid(b)) {
        await edit(ctx, ticketNotFound(), ticketNotFoundKb());
        return true;
      }
      const t = await ticketRow(b ?? "");
      if (!t) return edit(ctx, ticketNotFound(), ticketNotFoundKb()).then(() => true);
      await ask(
        `admin:tnote:${b}`,
        TM(
          "📝 یادداشت داخلی",
          "یادداشت را بنویسید. کاربر آن را نمی‌بیند.",
          [ticketCodeRow(t.publicId)],
          "یادداشت در تاریخچه‌ی درخواست ذخیره می‌شود.",
        ),
        kb([["❌ انصراف", `admin:t:${b}`]]),
      );
      return true;
    }
    case "tst": {
      if (!b || !isUuid(b)) {
        await edit(ctx, ticketNotFound(), ticketNotFoundKb());
        return true;
      }
      const t = await ticketRow(b ?? "");
      if (!t) return edit(ctx, ticketNotFound(), ticketNotFoundKb()).then(() => true);
      const choices: Btn[] = ["in_progress", "waiting_user", "resolved", "closed"]
        .filter((status) => status !== t.status)
        .map((status) => [`${tkE(status)} ${tkL(status)}`, `admin:tset:${b}:${status}`]);
      await edit(
        ctx,
        TM(
          "✏️ تغییر وضعیت",
          "وضعیت جدید درخواست را انتخاب کنید.",
          [ticketCodeRow(t.publicId), RS(tkE(t.status), "وضعیت فعلی", esc(tkL(t.status)))],
          "با «حل‌شده»، پیام اطلاع‌رسانی برای کاربر ارسال می‌شود.",
        ),
        kb(
          choices.filter(
            (button) => !button[1].endsWith(":resolved") && !button[1].endsWith(":closed"),
          ),
          ...choices
            .filter((button) => button[1].endsWith(":resolved") || button[1].endsWith(":closed"))
            .map((button) => [button]),
          [back(`admin:t:${b}`)],
        ),
      );
      return true;
    }
    case "tpr": {
      if (!b || !isUuid(b)) {
        await edit(ctx, ticketNotFound(), ticketNotFoundKb());
        return true;
      }
      const t = await ticketRow(b ?? "");
      if (!t) return edit(ctx, ticketNotFound(), ticketNotFoundKb()).then(() => true);
      const choices: Btn[] = Object.keys(PRIO)
        .filter((priority) => priority !== t.priority)
        .map((priority) => [
          `${prioE(priority)} ${prioL(priority)}`,
          `admin:tpset:${b}:${priority}`,
        ]);
      await edit(
        ctx,
        TM(
          "⚡ اولویت درخواست",
          "اولویت جدید را انتخاب کنید.",
          [
            ticketCodeRow(t.publicId),
            RS("⚡", "اولویت فعلی", `${prioE(t.priority)} ${esc(prioL(t.priority))}`),
          ],
          "اولویت فقط برای مدیریت است و کاربر آن را نمی‌بیند.",
        ),
        kb(choices.slice(0, 2), choices.slice(2), [back(`admin:t:${b}`)]),
      );
      return true;
    }
    case "tset": {
      if (!b || !isUuid(b)) {
        await edit(ctx, ticketNotFound(), ticketNotFoundKb());
        return true;
      }
      if (!["in_progress", "waiting_user", "resolved", "closed"].includes(c ?? "")) return false;
      const row = unwrap(
        await adminDb()
          .from("apexnet_support_tickets")
          .update({ status: c, assigned_admin: adminId, updated_at: new Date().toISOString() })
          .eq("id", b)
          .select("*")
          .maybeSingle(),
      ) as any;
      if (!row) return edit(ctx, ticketNotFound(), ticketNotFoundKb()).then(() => true);
      await audit(adminId, "ticket_status", "ticket", b ?? "", { status: c });
      const u = await findUser(row.user_id);
      const solvedFa = (c === "resolved" || c === "closed") && u?.language !== "en";
      if (u && solvedFa) {
        try {
          await notify(
            ctx,
            u.telegramId,
            `✅ <b>درخواست ${row.public_id} حل شد</b>\n\nاگر مشکل دیگری دارید، یک درخواست جدید ثبت کنید.`,
            kb([["🆕 درخواست جدید", "menu:support"]]),
          );
        } catch {
          /* blocked user must not break admin flow */
        }
      } else if (u)
        await notify(
          ctx,
          u.telegramId,
          c === "resolved"
            ? userResolvedMsg(
                row.public_id,
                row.subject,
                new Date(),
                u.language === "en" ? "en" : "fa",
              )
            : M(
                "📋 وضعیت درخواست پشتیبانی",
                "وضعیت درخواست شما تغییر کرد.",
                [
                  [
                    RS("📌", "نوع مشکل", esc(row.subject)),
                    RS(tkE(c ?? ""), "وضعیت جدید", tkL(c ?? "")),
                  ],
                ],
                tip("برای پیگیری از «💬 پشتیبانی» استفاده کنید."),
              ),
          c === "resolved" ? supportSavedKeyboard(u.language === "en" ? "en" : "fa") : undefined,
        );
      await edit(
        ctx,
        `<b>✅ وضعیت تغییر کرد</b>\n\n🎫 درخواست: <code>${row.public_id}</code>\n📌 وضعیت جدید: ${tkE(c ?? "")} ${esc(tkL(c ?? ""))}`,
        kb([back(`admin:t:${b}`)]),
      );
      return true;
    }
    case "tpset": {
      if (!b || !isUuid(b)) {
        await edit(ctx, ticketNotFound(), ticketNotFoundKb());
        return true;
      }
      if (!PRIO[c ?? ""]) return false;
      const row = unwrap(
        await adminDb()
          .from("apexnet_support_tickets")
          .update({ priority: c, updated_at: new Date().toISOString() })
          .eq("id", b)
          .select("user_id, subject, public_id")
          .maybeSingle(),
      ) as any;
      if (!row) return edit(ctx, ticketNotFound(), ticketNotFoundKb()).then(() => true);
      await audit(adminId, "ticket_priority", "ticket", b ?? "", { priority: c });
      await edit(
        ctx,
        TM(
          "✅ تغییر ذخیره شد",
          "اولویت درخواست به‌روزرسانی شد.",
          [
            ticketCodeRow(row.public_id),
            RS("⚡", "اولویت جدید", `${prioE(c ?? "")} ${esc(prioL(c ?? ""))}`),
          ],
          "می‌توانید درخواست را دوباره بررسی کنید.",
        ),
        ticketSavedKb(b ?? ""),
      );
      return true;
    }

    /* 9. management */
    case "growth":
      await growthHome(ctx);
      return true;
    case "comms":
      await commsHome(ctx);
      return true;
    case "bc":
      await broadcastHome(ctx);
      return true;
    case "ty":
      await clear();
      await thankYouHome(ctx);
      return true;
    case "tr":
      await trialHome(ctx);
      return true;
    case "trsrv":
      await trialServerPick(ctx);
      return true;
    case "trset": {
      if (!b || !/^[a-f\d-]{36}$/i.test(b)) return true;
      await updateTrialSettings({ serverId: b });
      const s = mapServer(
        unwrap(await adminDb().from("apexnet_servers").select("*").eq("id", b).single()),
      );
      await audit(adminId, "trial_server", "server", b);
      await say(
        ctx,
        M("✅ سرور تست تغییر کرد", undefined, [
          [R("🌍", "سرور جدید", `${esc(s.location)} ${s.flag}`)],
        ]),
      );
      await trialHome(ctx, true);
      return true;
    }
    case "trtg": {
      const before = await getTrialStats();
      // Disabling drops the free-trial offer for every new user at once, so it needs
      // the standard two-step confirmation; re-enabling does not.
      if (before.enabled) {
        await edit(
          ctx,
          M(
            "⚠️ غیرفعال کردن تست رایگان",
            "آیا مطمئنید؟ کاربران جدید دیگر تست رایگان نمی‌بینند.",
            [],
            tip("هر وقت می‌توانید دوباره فعالش کنید."),
          ),
          kb([["⚪ تأیید غیرفعال‌سازی", "admin:trtgoff"], CANCEL]),
        );
        return true;
      }
      const st = await updateTrialSettings({ enabled: true });
      await syncBotCommands(ctx.api);
      await audit(adminId, "trial_toggle", null, null, { enabled: true });
      await say(
        ctx,
        M("✅ وضعیت تست رایگان تغییر کرد", undefined, [
          [st.enabled ? "🟢 وضعیت جدید: فعال" : "⚪ وضعیت جدید: غیرفعال"],
        ]),
      );
      await trialHome(ctx, true);
      return true;
    }
    case "trtgoff": {
      const st = await updateTrialSettings({ enabled: false });
      await syncBotCommands(ctx.api);
      await audit(adminId, "trial_toggle", null, null, { enabled: false });
      await say(
        ctx,
        M("✅ وضعیت تست رایگان تغییر کرد", undefined, [
          [st.enabled ? "🟢 وضعیت جدید: فعال" : "⚪ وضعیت جدید: غیرفعال"],
        ]),
      );
      await trialHome(ctx, true);
      return true;
    }
    case "tred":
      await ask(
        "admin:tred",
        M("✏️ ویرایش حجم و مدت تست", "مقادیر جدید را در ۲ خط ارسال کنید.", [
          ["1️⃣ حجم تست (گیگابایت، مثلاً 0.2 برای ۲۰۰ مگابایت): 0.2", "2️⃣ مدت اعتبار (روز): 1"],
        ]),
      );
      return true;
    case "tyimg": {
      const t = await getThankYou();
      await ask(
        "admin:tyimg",
        M("🖼️ تغییر تصویر", "تصویر جدید پیام تشکر را ارسال کنید.", [
          [R("🖼️", "تصویر فعلی", t.imageFileId ? "تنظیم شده" : "تنظیم نشده")],
        ]),
      );
      if (t.imageFileId)
        await say(
          ctx,
          "یا تصویر فعلی را حذف کنید:",
          kb([["🗑️ حذف تصویر", "admin:tyimgdel"]], [back("admin:ty")]),
        );
      return true;
    }
    case "tyimgdel": {
      await clear();
      await updateThankYou({ image_file_id: null });
      await audit(adminId, "thank_you_image_removed", "settings", "thank_you", {});
      await edit(ctx, M("✅ تصویر حذف شد", "پیام تشکر از این پس فقط متنی ارسال می‌شود."));
      await thankYouHome(ctx, true);
      return true;
    }
    case "tytxt": {
      const t = await getThankYou();
      await ask(
        "admin:tytxt",
        M(
          "📝 ویرایش متن",
          `متن جدید پیام تشکر را ارسال کنید (حداکثر ${fa(t.imageFileId ? CAPTION_LIMIT : TEXT_LIMIT)} کاراکتر).`,
          [[`متن فعلی:\n${esc(t.text.slice(0, 1500)) || "—"}`]],
          tip("برای پررنگ کردن از **متن** استفاده کنید."),
        ),
      );
      return true;
    }
    case "typrev": {
      const t = await getThankYou();
      if (!t.text.trim()) {
        await edit(
          ctx,
          M("ℹ️ متن تنظیم نشده", "ابتدا متن پیام را وارد کنید."),
          kb([back("admin:ty")]),
        );
        return true;
      }
      await sendThankYou(ctx.api, ctx.chat!.id, t);
      await thankYouHome(ctx, true);
      return true;
    }
    case "tytg": {
      const t = await getThankYou();
      // Disabling stops the post-purchase thank-you message for every future buyer at
      // once, so it needs the standard two-step confirmation; re-enabling does not.
      if (t.isEnabled) {
        await edit(
          ctx,
          M(
            "⚠️ غیرفعال کردن پیام تشکر",
            "آیا مطمئنید؟ کاربران دیگر پیام تشکر بعد از خرید را نمی‌بینند.",
            [],
            tip("هر وقت می‌توانید دوباره فعالش کنید."),
          ),
          kb([["⚪ تأیید غیرفعال‌سازی", "admin:tytgoff"], CANCEL]),
        );
        return true;
      }
      await updateThankYou({ is_enabled: true });
      await audit(adminId, "thank_you_toggle", "settings", "thank_you", { enabled: true });
      await thankYouHome(ctx);
      return true;
    }
    case "tytgoff": {
      await updateThankYou({ is_enabled: false });
      await audit(adminId, "thank_you_toggle", "settings", "thank_you", { enabled: false });
      await thankYouHome(ctx);
      return true;
    }
    case "bcnew": {
      const [all, svc, nosvc] = await Promise.all([
        audienceIds("all"),
        audienceIds("svc"),
        audienceIds("nosvc"),
      ]);
      await edit(
        ctx,
        M("👤 انتخاب مخاطب", "اعلان برای چه گروهی ارسال شود؟", [
          [
            R("👤", "همه کاربران", all.length),
            R("📦", "دارای سرویس", svc.length),
            R("⚪", "بدون سرویس", nosvc.length),
          ],
        ]),
        kb(
          [["👤 همه کاربران", "admin:bca:all"]],
          [
            ["📦 دارای سرویس", "admin:bca:svc"],
            ["⚪ بدون سرویس", "admin:bca:nosvc"],
          ],
          [CANCEL],
        ),
      );
      return true;
    }
    case "bca":
      if (AUD[b ?? ""])
        await ask(
          `admin:bctext:${b}`,
          M(
            "📝 متن اعلان",
            "متن اعلان را ارسال کنید.",
            [[R("👤", "گروه", AUD[b!]!)]],
            tip("حداکثر ۳٬۰۰۰ کاراکتر مجاز است."),
          ),
        );
      return true;
    case "bcok": {
      const me = adminUserId ? await findUser(adminUserId) : null;
      const m = me?.chatState?.match(/^admin:bcconfirm:(all|svc|nosvc):([\s\S]+)$/);
      await clear();
      if (!m)
        return edit(
          ctx,
          M("ℹ️ عملیات تکراری", "این اعلان قبلاً ارسال شده یا پیش‌نویس آن پیدا نشد."),
          broadcastKb(),
        ).then(() => true);
      const ids = await audienceIds(m[1]!);
      const body = M("📢 اطلاعیه ApexNet", esc(m[2]!));
      let ok = 0,
        fail = 0;
      const progress = () =>
        edit(
          ctx,
          M("📢 در حال ارسال اعلان", "لطفاً تا پایان ارسال منتظر بمانید.", [
            [
              R("🔢", "ارسال‌شده", `${fa(ok + fail)} از ${fa(ids.length)}`),
              R(
                "⏳",
                "پیشرفت",
                `${fa(ids.length ? Math.floor(((ok + fail) / ids.length) * 100) : 100)}٪`,
              ),
            ],
          ]),
        );
      await progress();
      for (let i = 0; i < ids.length; i += 25) {
        const res = await Promise.allSettled(
          ids.slice(i, i + 25).map((id) => ctx.api.sendMessage(id, body, HTML)),
        );
        for (const r of res) r.status === "fulfilled" ? ok++ : fail++;
        if (i + 25 < ids.length) {
          await progress();
          await new Promise((r) => setTimeout(r, 1100));
        }
      }
      await audit(adminId, "broadcast", "audience", m[1]!, {
        sent: ok,
        failed: fail,
        total: ids.length,
        preview: m[2]!.slice(0, 80),
      });
      await edit(
        ctx,
        M(
          "✅ ارسال اعلان پایان یافت",
          "گزارش نهایی ارسال:",
          [[R("✅", "موفق", ok), R("❌", "ناموفق", fail)]],
          fail > 0
            ? tip("ارسال ناموفق معمولاً برای کاربرانی است که ربات را مسدود کرده‌اند.")
            : tip("اعلان به همه مخاطبان رسید."),
        ),
        broadcastKb(),
      );
      return true;
    }
    case "bcfull": {
      const me = adminUserId ? await findUser(adminUserId) : null;
      const m = me?.chatState?.match(/^admin:bcconfirm:(all|svc|nosvc):([\s\S]+)$/);
      if (!m)
        return edit(
          ctx,
          M("ℹ️ متن دیگر در دسترس نیست", "این پیش‌نمایش منقضی شده؛ دوباره اعلان را بسازید."),
          broadcastKb(),
        ).then(() => true);
      await ctx.answerCallbackQuery().catch(() => undefined);
      await say(ctx, M("📝 متن کامل اعلان", esc(m[2]!)));
      return true;
    }
    case "bcrep": {
      const rows = unwrap(
        await adminDb()
          .from("apexnet_admin_audit_log")
          .select("*")
          .eq("action", "broadcast")
          .order("created_at", { ascending: false })
          .limit(10),
      ) as any[];
      await edit(
        ctx,
        M(
          "📊 گزارش ارسال",
          "آخرین اعلان‌های ارسال‌شده.",
          [
            rows.map((r) =>
              R(
                "📅",
                day(new Date(r.created_at)),
                `✅ ${fa(Number(r.details?.sent ?? 0))} · ❌ ${fa(Number(r.details?.failed ?? 0))}`,
              ),
            ),
          ],
          rows.length ? undefined : tip("هنوز اعلانی ارسال نشده است."),
        ),
        backOnly("admin:bc"),
      );
      return true;
    }
    case "ref":
      await referralsHome(ctx);
      return true;
    case "refset":
      await referralConfig(ctx);
      return true;
    case "refsettgl": {
      const st = await getReferralSettings();
      if (!st.enabled && st.rewardToman <= 0) {
        await referralConfig(ctx, warn("ابتدا مبلغ پاداش را تعیین کنید."));
        return true;
      }
      // Disabling stops rewarding every future referral at once, so it needs the
      // standard two-step confirmation; re-enabling does not.
      if (st.enabled) {
        await edit(
          ctx,
          M(
            "⚠️ غیرفعال کردن برنامه دعوت",
            "آیا مطمئنید؟ دعوت‌های جدید دیگر پاداشی نمی‌گیرند.",
            [],
            tip("هر وقت می‌توانید دوباره فعالش کنید."),
          ),
          kb([["⚪ تأیید غیرفعال‌سازی", "admin:refsettgloff"], CANCEL]),
        );
        return true;
      }
      await updateReferralSettings({ enabled: true });
      await syncBotCommands(ctx.api);
      await audit(adminId, "referral_enable", "referral_settings", null);
      await referralConfig(ctx);
      return true;
    }
    case "refsettgloff": {
      await updateReferralSettings({ enabled: false });
      await syncBotCommands(ctx.api);
      await audit(adminId, "referral_disable", "referral_settings", null);
      await referralConfig(ctx);
      return true;
    }
    case "refsetamt":
    case "refamt": {
      const st = await getReferralSettings();
      await ask("admin:refamt", refAmountPrompt(st.rewardToman));
      return true;
    }
    case "refl": {
      const page = num(b) || 0;
      const rows = unwrap(
        await adminDb().from("apexnet_referrals").select("referrer_user_id").limit(100000),
      ) as any[];
      const by = new Map<number, number>();
      for (const r of rows) by.set(r.referrer_user_id, (by.get(r.referrer_user_id) ?? 0) + 1);
      const all = [...by.entries()].sort((x, y) => y[1] - x[1]);
      const total = all.length;
      const slice = all.slice(page * PAGE, page * PAGE + PAGE);
      const nm = await names(slice.map(([id]) => id));
      await edit(
        ctx,
        M(
          "👤 دعوت‌کنندگان",
          "فهرست دعوت‌کنندگان بر اساس تعداد دعوت.",
          [countRows(total, page)],
          total
            ? tip("برای مشاهده پروفایل روی نام دعوت‌کننده بزنید.")
            : tip("هنوز دعوتی ثبت نشده است."),
        ),
        kb(
          ...slice.map(([id, cnt]): Btn[] => [
            [`👤 ${esc(nm.get(id) ?? "#" + id)}: ${fa(cnt)} دعوت`, `admin:u:${id}`],
          ]),
          pagerRow("admin:refl", page, total),
          [back("admin:ref"), HOME],
        ),
      );
      return true;
    }
    case "refrw": {
      const page = num(b) || 0;
      const all =
        (unwrap(
          await (adminDb() as any)
            .from("apexnet_referrals")
            .select("reward_amount_toman")
            .eq("reward_status", "paid")
            .limit(100000),
        ) as any[]) ?? [];
      const sum = all.reduce((t, r) => t + Number(r.reward_amount_toman ?? 0), 0);
      const rows =
        (unwrap(
          await (adminDb() as any)
            .from("apexnet_referrals")
            .select("referrer_user_id, referred_user_id, reward_amount_toman")
            .eq("reward_status", "paid")
            .order("rewarded_at", { ascending: false })
            .range(page * PAGE, page * PAGE + PAGE - 1),
        ) as any[]) ?? [];
      const nm = await names(rows.flatMap((r) => [r.referrer_user_id, r.referred_user_id]));
      const first = (id: number) => (nm.get(id) ?? "#" + id).split(" ")[0];
      await edit(
        ctx,
        M(
          "💵 پاداش‌ها",
          "آخرین پاداش‌های پرداخت‌شده.",
          [
            [
              RL("🔢", "تعداد کل", fa(all.length)),
              RL("💰", "مجموع", money(sum)),
              RL("📄", "صفحه", `${fa(page + 1)} از ${fa(pages(all.length))}`),
            ],
          ],
          all.length
            ? tip("هر ردیف دعوت‌کننده و دوست دعوت‌شده را نشان می‌دهد.")
            : tip("هنوز پاداشی پرداخت نشده است."),
        ),
        kb(
          ...rows.map((r): Btn[] => [
            [
              `✅ ${first(r.referrer_user_id)} ← ${first(r.referred_user_id)} · ${fa(Number(r.reward_amount_toman ?? 0))}`,
              "admin:ref",
            ],
          ]),
          pagerRow("admin:refrw", page, all.length),
          [back("admin:ref"), HOME],
        ),
      );
      return true;
    }
    case "sec":
      await securityHome(ctx);
      return true;
    case "secchk":
      await securityCheck(ctx);
      return true;
    case "audit":
      await auditPage(ctx, num(b) || 0);
      return true;
  }
  return false;
}

/* ============ text input ============ */

export async function handleAdminText(ctx: Context, admin: User, text: string): Promise<boolean> {
  const state = admin.chatState;
  if (!state?.startsWith("admin:")) return false;
  if (!ctx.from || String(ctx.from.id) !== admin.telegramId) return true;
  if (!(await requireAdmin(ctx, adminRequirement(state)))) {
    await setChatState(admin.id, null);
    return true;
  }
  const adminId = String(ctx.from.id);
  if (state.startsWith("admin:repc:")) {
    const deps = { setState: (next: string | null) => setChatState(admin.id, next) };
    if (!admin.chatStateExpiresAt || admin.chatStateExpiresAt.getTime() <= Date.now()) {
      await deps.setState(null);
      const mid = Number(state.split(":")[3]);
      if (ctx.chat && mid)
        await ctx.api.editMessageText(ctx.chat.id, mid, CUSTOM_EXPIRED, {
          ...HTML,
          reply_markup: dashKeyboard([["↩️ بازگشت", "admin:rep"]]),
        });
      return true;
    }
    return dashboardText(
      ctx,
      state,
      text,
      canAccess(await getAdminRecord(adminId), "finance"),
      deps,
    );
  }
  if (!admin.chatStateExpiresAt || admin.chatStateExpiresAt.getTime() <= Date.now()) {
    await setChatState(admin.id, null);
    const cardInput = state.startsWith("admin:card");
    await say(
      ctx,
      cardInput
        ? M(
            "⌛ زمان عملیات تمام شد",
            "دوباره از ثبت کارت شروع کنید.",
            [],
            tip("از دکمهٔ «➕ ثبت کارت» دوباره شروع کنید."),
          )
        : M(
            "⌛ زمان عملیات تمام شد",
            "مهلت ورود اطلاعات به پایان رسید.",
            [],
            tip("دوباره از منو شروع کنید."),
          ),
      cardInput ? kb([["➕ ثبت کارت", "admin:cardadd"]]) : homeOnly(),
    );
    return true;
  }
  if (state === "admin:amaddinput") return handleAdminsInput(ctx, admin.id, text);
  if (state.startsWith("admin:sse:"))
    return serverSettingsText(ctx, admin, text, serverSettingsDependencies);
  if (state.startsWith("admin:srvw:")) return srvWizardText(ctx, admin, state, text);
  if (state.startsWith("admin:srvaq:")) {
    const mid = Number(state.slice("admin:srvaq:".length));
    return srvQuickText(ctx, admin, mid, text);
  }
  if (await cardText(ctx, admin, state, text, adminId)) return true;
  if (await discountText(ctx, admin, state, text, adminId)) return true;
  if (state.startsWith("admin:fc") && (await forcedAdminText(ctx, admin, state, text, adminId)))
    return true;
  if (state.startsWith("admin:schth:")) return schedulerText(ctx, admin.id, state, text, audit);
  const done = () => setChatState(admin.id, null);
  let m: RegExpMatchArray | null;
  if (state === "admin:ftc") {
    const dates = text
      .trim()
      .split(/\r?\n/)
      .map((value) => parseJalali(value));
    const from = dates[0];
    const to = dates[1];
    const filter = from && to && dates.length === 2 ? `c${from}-${to}` : "";
    if (!transactionCustomRange(filter)) {
      await say(
        ctx,
        M(
          "⚠️ بازه نامعتبر",
          "دو تاریخ معتبر شمسی بفرستید؛ پایان نباید قبل از شروع باشد.",
          [],
          tip("مثال: ۱۴۰۵/۰۹/۰۱ و در خط بعد ۱۴۰۵/۰۹/۱۲"),
        ),
        backOnly("admin:ftxh"),
      );
      return true;
    }
    await done();
    await txFiltered(ctx, filter, 0);
    return true;
  }
  if (state === "admin:spcin") {
    const username = normalizeSupportUsername(toLatin(text));
    if (!username) {
      await say(ctx, SUPPORT_INVALID_TEXT, supportEditCancelKeyboard());
      return true;
    }
    const before = await getSupportContact();
    await updateSupportContact({ username });
    await done();
    await audit(adminId, "support_contact_username", "settings", "support", {
      before: before.username,
      after: username,
    });
    await say(ctx, supportSavedText(username), supportContactSavedKb(username));
    return true;
  }

  if (state === "admin:refamt") {
    const digits = toLatin(text).replace(/[,،٬\s]/g, "");
    const v = /^\d{1,10}$/.test(digits) ? Number(digits) : NaN;
    if (!validReferralRewardAmount(v)) {
      const st = await getReferralSettings();
      await say(ctx, refAmountPrompt(st.rewardToman, true), cancelOnly());
      return true;
    }
    const before = await getReferralSettings();
    await updateReferralSettings({ rewardToman: v });
    await audit(adminId, "referral_amount", "referral_settings", null, {
      before: before.rewardToman,
      after: v,
    });
    await done();
    await say(ctx, M("✅ مبلغ پاداش بروزرسانی شد", "", [[RL("💵", "مبلغ جدید", money(v))]]));
    await referralConfig(ctx);
    return true;
  }
  if (state === "admin:fts") {
    const q = toLatin(text.trim()).slice(0, 64);
    const publicId = normalizePublicId(q);
    await done();
    const again: Btn[] = [[`${KEEP_ROW}🔎 جستجوی دوباره`, "admin:fts"], back("admin:ftxh")];
    if (publicId) {
      const p: any = unwrap(
        await adminDb()
          .from("apexnet_payments")
          .select("id")
          .eq("public_id", publicId)
          .maybeSingle(),
      );
      if (p) {
        await say(
          ctx,
          M(
            "🔎 تراکنش پیدا شد",
            undefined,
            [[FR("🆔", "شناسه", code(publicId))]],
            tip("برای دیدن جزئیات روی دکمه بزنید."),
          ),
          kb([["🧾 جزئیات تراکنش", `admin:pay:${p.id}`]], again),
        );
        return true;
      }
    } else if (/^\d{5,15}$/.test(q)) {
      const u: any = unwrap(
        await adminDb().from("apexnet_users").select("id").eq("telegram_id", q).maybeSingle(),
      );
      if (u) {
        await say(
          ctx,
          M(
            "🔎 کاربر پیدا شد",
            undefined,
            [[FR("🔢", "آیدی", code(q))]],
            tip("تراکنش‌های این کاربر را ببینید."),
          ),
          kb([["🧾 تراکنش‌های کاربر", `admin:ftf:u${u.id}:0`]], again),
        );
        return true;
      }
    }
    await say(ctx, TX_NOT_FOUND, kb(again));
    return true;
  }
  if (state === "admin:usearch" || state === "admin:fw") {
    const q = toLatin(text.trim()).slice(0, 64);
    let query = adminDb().from("apexnet_users").select("*").limit(PAGE);
    if (/^#\d+$/.test(q)) query = query.eq("id", Number(q.slice(1)));
    else if (/^\d+$/.test(q)) query = query.eq("telegram_id", q);
    else if (q.startsWith("@")) query = query.ilike("username", q.slice(1).replace(/[%_,()]/g, ""));
    else {
      const s = q.replace(/[%_,()]/g, "");
      query = query.or(`username.ilike.%${s}%,first_name.ilike.%${s}%,last_name.ilike.%${s}%`);
    }
    const users = (unwrap(await query) as any[]).map(mapUser);
    await done();
    const again: Btn = ["🔎 جستجوی دوباره", state === "admin:fw" ? "admin:fw" : "admin:usearch"];
    const backTo = state === "admin:fw" ? "admin:fin" : "admin:users";
    if (!users.length) {
      await say(
        ctx,
        M(
          "ℹ️ کاربری پیدا نشد",
          "کاربری با این مشخصات پیدا نشد.",
          [],
          tip("مشخصات را بررسی کنید و دوباره جستجو کنید."),
        ),
        kb([again], [back(backTo)]),
      );
      return true;
    }
    await say(
      ctx,
      M(
        "🔎 نتایج جستجو",
        "کاربران مطابق با مشخصات شما:",
        [[R("🔢", "تعداد", users.length)]],
        tip(
          state === "admin:fw"
            ? "برای ورود به کیف پول روی نام کاربر بزنید."
            : "برای مشاهده پروفایل روی نام کاربر بزنید.",
        ),
      ),
      kb(
        ...itemGrid(
          users.map((u): Btn => [
            userItemLabel(`${u.firstName}${u.lastName ? " " + u.lastName : ""}`),
            state === "admin:fw" ? `admin:uw:${u.id}` : `admin:u:${u.id}`,
          ]),
        ),
        [again],
        [back(backTo)],
      ),
    );
    return true;
  }
  if (state === "admin:ssearch") {
    const q = toLatin(text.trim()).toLowerCase().slice(0, 64);
    let rows: any[] = [];
    const publicId = normalizePublicId(q);
    if (publicId) {
      const rec = await getAdminRecord(adminId);
      const hits = await publicIdHits(
        publicId,
        canAccess(rec, "finance"),
        canAccess(rec, "support"),
      );
      {
        await done();
        const again: Btn = ["🔎 جستجوی دوباره", "admin:ssearch"];
        if (!hits.length)
          await say(
            ctx,
            M(
              "ℹ️ موردی پیدا نشد",
              "موردی با این شناسه پیدا نشد.",
              [],
              tip("شناسه را بررسی کنید و دوباره جستجو کنید."),
            ),
            kb([again], [back("admin:svcs")]),
          );
        else
          await say(
            ctx,
            M(
              "🔎 نتایج جستجو",
              "موارد مطابق با شناسه‌ی شما:",
              [[R("🔢", "تعداد", hits.length)]],
              tip("برای مشاهده جزئیات روی هر مورد بزنید."),
            ),
            kb(...itemList(hits), [again], [back("admin:svcs")]),
          );
        return true;
      }
    }
    if (isUuid(q))
      rows = unwrap(
        await adminDb().from("apexnet_services").select("*").eq("id", q).limit(1),
      ) as any[];
    else {
      const s = q.replace(/[%_,()]/g, "");
      if (s)
        rows = unwrap(
          await adminDb()
            .from("apexnet_services")
            .select("*")
            .ilike("client_email", `%${s}%`)
            .limit(PAGE),
        ) as any[];
      if (!rows.length && /^[0-9a-f]{8}$/.test(s)) {
        const all = unwrap(
          await adminDb()
            .from("apexnet_services")
            .select("*")
            .order("created_at", { ascending: false })
            .limit(5000),
        ) as any[];
        rows = all.filter((r) => String(r.id).startsWith(s)).slice(0, PAGE);
      }
    }
    await done();
    const again: Btn = ["🔎 جستجوی دوباره", "admin:ssearch"];
    if (!rows.length) {
      await say(
        ctx,
        M(
          "ℹ️ سرویسی پیدا نشد",
          "سرویسی با این مشخصات پیدا نشد.",
          [],
          tip("مشخصات را بررسی کنید و دوباره جستجو کنید."),
        ),
        kb([again], [back("admin:svcs")]),
      );
      return true;
    }
    const list = rows.map(mapService);
    await say(
      ctx,
      M(
        "🔎 نتایج جستجو",
        "سرویس‌های مطابق با مشخصات شما:",
        [[R("🔢", "تعداد", list.length)]],
        tip("برای مشاهده جزئیات روی هر سرویس بزنید."),
      ),
      kb(
        ...itemGrid(list.map((s): Btn => [serviceItemLabel(s.publicId), `admin:s:${s.id}`])),
        [again],
        [back("admin:svcs")],
      ),
    );
    return true;
  }
  if ((m = state.match(/^admin:wamount:(\d+):([+-])$/))) {
    const userId = Number(m[1]);
    const sign: BalanceSign = m[2] === "-" ? "-" : "+";
    const u = await findUser(userId);
    if (!u) {
      await done();
      await say(ctx, userNotFound(), homeOnly());
      return true;
    }
    // Invalid answers keep the step open so the admin can simply send the amount again.
    const checked = checkBalanceAmount(sign, text, u.balanceToman);
    if (!checked.ok) {
      await say(ctx, checked.message, balancePromptKb(u.id));
      return true;
    }
    const typed = checked.amount;
    const amount = sign === "-" ? -typed : typed;
    // Keyed by the admin's own message, so a redelivered update cannot apply the change twice.
    const { data: res, error } = await adminDb().rpc("apexnet_admin_adjust_wallet", {
      p_user_id: u.id,
      p_amount: amount,
      p_idempotency_key: `admin-adjust:${ctx.chat?.id ?? adminId}:${ctx.msg?.message_id ?? Date.now()}`,
      p_description: amount > 0 ? "Admin wallet credit" : "Admin wallet debit",
    });
    if (error) throw new Error(error.message);
    const r = res as any;
    if (r?.error === "insufficient_balance") {
      const fresh = await findUser(u.id);
      await say(
        ctx,
        balanceTooHighText(fresh?.balanceToman ?? u.balanceToman),
        balancePromptKb(u.id),
      );
      return true;
    }
    await done();
    if (r?.error === "duplicate") return true;
    if (r?.error) {
      await say(ctx, GENERIC_ERROR, balanceDoneKb(u.id));
      return true;
    }
    await audit(adminId, "wallet_adjust", "user", String(u.id), {
      amount,
      before: r.before,
      after: r.after,
    });
    const notified = await notify(
      ctx,
      u.telegramId,
      balanceNoticeText(sign, typed, Number(r.after)),
      balanceNoticeKb(sign),
    );
    await say(
      ctx,
      balanceDoneText(sign, u.telegramId, typed, Number(r.after), notified),
      balanceDoneKb(u.id),
    );
    return true;
  }
  if ((m = state.match(/^admin:um:(\d+)$/))) {
    const u = await findUser(Number(m[1]));
    await done();
    if (!u) {
      await say(ctx, userNotFound(), homeOnly());
      return true;
    }
    const sent = await notify(
      ctx,
      u.telegramId,
      userMessageText(text.slice(0, 3500)),
      userMessageKb(),
    );
    if (sent) {
      await audit(adminId, "user_message", "user", String(u.id));
      await say(ctx, messageSentText(u.telegramId), messageSentKb(u.id));
    } else {
      await say(
        ctx,
        M(
          "❌ ارسال پیام ناموفق بود",
          "پیام به کاربر نرسید.",
          [],
          tip("ممکن است کاربر ربات را مسدود کرده باشد."),
        ),
        messageSentKb(u.id),
      );
    }
    return true;
  }
  if ((m = state.match(/^admin:treply:([a-f\d-]{36})$/i))) {
    const id = m[1];
    if (!id) return true;
    if (!text.trim()) {
      await say(
        ctx,
        "⚠️ پیام نامعتبر است.\nلطفاً متن پاسخ را ارسال کنید.",
        kb([["❌ انصراف", `admin:t:${id}`]]),
      );
      return true;
    }
    await done();
    const t = await ticketRow(id);
    if (!t) {
      await say(ctx, ticketNotFound(), ticketNotFoundKb());
      return true;
    }
    const u = await findUser(t.userId);
    const language = u?.language === "en" ? "en" : "fa";
    const body = text.slice(0, 3500);
    const userMsg =
      language === "fa"
        ? `<b>💬 پاسخ پشتیبانی</b>\n\n🎫 درخواست: <code>${t.publicId}</code>\n\n${esc(body)}`
        : supportReply(t, body, language);
    const userKb =
      language === "fa"
        ? kb([
            ["✍️ ارسال پیام جدید", `ticket:followup:${t.id}`],
            ["✅ مشکلم حل شد", `ticket:resolve:${t.id}`],
          ])
        : supportReplyKeyboard(t.id, language);
    let sent = false;
    try {
      sent = u ? await notify(ctx, u.telegramId, userMsg, userKb) : false;
    } catch {
      sent = false;
    }
    if (!sent) {
      await say(
        ctx,
        TM(
          "⚠️ ارسال به کاربر ممکن نشد",
          "کاربر ربات را مسدود کرده است یا پیام قابل ارسال نیست.",
          [ticketCodeRow(t.publicId)],
          "پاسخ ذخیره نشد؛ بعداً دوباره تلاش کنید.",
        ),
        kb([thisTicket(t.id), HOME]),
      );
      return true;
    }
    unwrap(
      await adminDb()
        .from("apexnet_support_tickets")
        .update({
          status: "waiting_user",
          assigned_admin: adminId,
          updated_at: new Date().toISOString(),
        })
        .eq("id", t.id)
        .select("id"),
    );
    await audit(adminId, "ticket_reply", "ticket", t.id);
    await say(
      ctx,
      `<b>✅ پاسخ ارسال شد</b>\n\n🎫 درخواست: <code>${t.publicId}</code>\n👤 کاربر: <b>${payUserName(u)}</b>\n🕒 زمان: ${tWhen(new Date())}\n📌 وضعیت جدید: 🕐 منتظر کاربر`,
      kb([["🎫 مشاهده درخواست", `admin:t:${t.id}`], back("admin:sup")]),
    );
    return true;
  }
  if ((m = state.match(/^admin:tnote:([a-f\d-]{36})$/i))) {
    const id = m[1];
    if (!id) return true;
    if (!text.trim()) {
      const note = state.startsWith("admin:tnote:");
      await say(
        ctx,
        TM(
          note ? "⚠️ یادداشت خالی است" : "⚠️ پاسخ خالی است",
          note ? "لطفاً متن یادداشت را بنویسید." : "لطفاً متن پاسخ را بنویسید.",
          [],
          "فقط متن ارسال کنید.",
        ),
        kb([["❌ انصراف", `admin:t:${id}`]]),
      );
      return true;
    }
    await done();
    const t = await ticketRow(id);
    if (!t) {
      await say(ctx, ticketNotFound(), ticketNotFoundKb());
      return true;
    }
    await audit(adminId, "ticket_note", "ticket", t.id, { note: text.slice(0, 1000) });
    await say(
      ctx,
      TM(
        "✅ یادداشت ذخیره شد",
        "یادداشت فقط برای مدیران قابل مشاهده است.",
        [ticketCodeRow(t.publicId)],
        "می‌توانید به درخواست برگردید.",
      ),
      kb([thisTicket(t.id), HOME]),
    );
    return true;
  }
  if ((m = state.match(/^admin:bctext:(all|svc|nosvc)$/))) {
    if (text.length > 3000) {
      await say(
        ctx,
        M(
          "⚠️ متن بیش از حد طولانی است",
          "حداکثر ۳٬۰۰۰ کاراکتر مجاز است.",
          [],
          tip("متن را کوتاه‌تر کنید."),
        ),
        cancelOnly(),
      );
      return true;
    }
    const ids = await audienceIds(m[1]!);
    await setChatState(admin.id, `admin:bcconfirm:${m[1]}:${text}`);
    // Long-message rule: previews over ~600 chars are cut with a "🔎 نمایش کامل" button
    // instead of dumping the whole broadcast body into the confirmation screen.
    const preview = truncateText(esc(text), "admin:bcfull");
    await say(
      ctx,
      M(
        "📢 پیش‌نمایش اعلان",
        "لطفاً متن و مخاطبان را بررسی و تأیید کنید.",
        [
          [
            R("👤", "مخاطب", AUD[m[1]!]!),
            R("🔢", "تعداد دریافت‌کنندگان", ids.length),
            R("📝", "متن اعلان", preview.text),
          ],
        ],
        warn("پس از تأیید، ارسال قابل توقف نیست."),
      ),
      kb(
        [["✅ تأیید و ارسال", "admin:bcok"], CANCEL],
        preview.isTruncated ? [preview.button!] : [],
      ),
    );
    return true;
  }
  if (state.startsWith("admin:bcconfirm:")) {
    await say(
      ctx,
      M("ℹ️ منتظر تأیید", "برای ادامه از دکمه «✅ تأیید و ارسال» یا «❌ انصراف» استفاده کنید."),
    );
    return true;
  }
  if ((m = state.match(/^admin:srvprice:([a-f\d-]{36})$/i))) {
    const digits = toLatin(text).replace(/[,،٬\s]/g, "");
    if (!/^\d{1,7}$/.test(digits) || Number(digits) < 1) {
      await say(
        ctx,
        M("⚠️ قیمت نامعتبر است", "فقط عدد مثبت ارسال کنید.", [[R("💵", "نمونه", code("150"))]]),
        cancelOnly(),
      );
      return true;
    }
    await done();
    const row = unwrap(
      await adminDb()
        .from("apexnet_servers")
        .update({ price_per_gb_day_toman: Number(digits), updated_at: new Date().toISOString() })
        .eq("id", m[1])
        .select("*")
        .maybeSingle(),
    );
    if (!row) {
      await say(ctx, serverNotFound(), homeOnly());
      return true;
    }
    await audit(adminId, "server_price", "server", m[1]!, { price: Number(digits) });
    await say(
      ctx,
      M("✅ قیمت بروزرسانی شد", "قیمت جدید اعمال شد.", [
        [R("💵", "قیمت جدید", money(Number(digits)))],
      ]),
      settingsKb(mapServer(row)),
    );
    return true;
  }
  if (state === "admin:tred") {
    const norm = (v: string) =>
      v
        .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
        .replace(/[٫,]/g, ".")
        .replace(/^.*:/, "")
        .trim();
    const lines = text.split("\n").map(norm).filter(Boolean);
    const vol = Number(lines[0]);
    const days = Number(lines[1]);
    if (
      lines.length < 2 ||
      !Number.isFinite(vol) ||
      vol <= 0 ||
      vol > 100 ||
      !Number.isInteger(days) ||
      days <= 0 ||
      days > 365
    ) {
      await say(
        ctx,
        M("⚠️ مقادیر نامعتبر است", "حجم باید عددی بزرگ‌تر از صفر و مدت یک عدد صحیح مثبت باشد."),
        cancelOnly(),
      );
      return true;
    }
    await updateTrialSettings({ volumeGb: Math.round(vol * 1000) / 1000, durationDays: days });
    await done();
    await audit(adminId, "trial_edit", null, null);
    await say(
      ctx,
      M("✅ تنظیمات تست بروزرسانی شد", undefined, [
        [R("📦", "حجم جدید", trVol(vol)), R("📅", "مدت جدید", `${fa(days)} روز`)],
      ]),
    );
    await trialHome(ctx, true);
    return true;
  }
  if (state === "admin:tyimg") {
    await say(ctx, M("⚠️ تصویر ارسال نشد", "لطفاً یک تصویر ارسال کنید."), cancelOnly());
    return true;
  }
  if (state === "admin:tytxt") {
    const t = await getThankYou();
    const limit = t.imageFileId ? CAPTION_LIMIT : TEXT_LIMIT;
    if (text.length > limit) {
      await say(
        ctx,
        M(
          "⚠️ متن بیش از حد طولانی است",
          t.imageFileId
            ? `وقتی تصویر فعال است، حداکثر ${fa(CAPTION_LIMIT)} کاراکتر مجاز است.`
            : `حداکثر ${fa(TEXT_LIMIT)} کاراکتر مجاز است.`,
          [],
          tip(
            t.imageFileId ? "متن را کوتاه‌تر کنید یا تصویر را حذف کنید." : "متن را کوتاه‌تر کنید.",
          ),
        ),
        cancelOnly(),
      );
      return true;
    }
    await done();
    await updateThankYou({ text });
    await audit(adminId, "thank_you_text", "settings", "thank_you", { length: text.length });
    await say(ctx, M("✅ متن بروزرسانی شد", "متن پیام تشکر تغییر کرد."));
    await thankYouHome(ctx, true);
    return true;
  }
  if ((m = state.match(/^admin:srvsub:([a-f\d-]{36})$/i))) {
    const lines = text
      .split("\n")
      .map((l) =>
        toLatin(
          l
            .trim()
            .replace(/^[1-4]\uFE0F?\u20E3\s*/, "")
            .trim(),
        ),
      )
      .filter(Boolean);
    const bad = (why: string) =>
      say(
        ctx,
        M("⚠️ اطلاعات نامعتبر است", why, [], tip("۴ خط را دوباره ارسال کنید.")),
        cancelOnly(),
      );
    if (lines.length !== 4) {
      await bad("تعداد خطوط باید دقیقاً ۴ باشد.");
      return true;
    }
    const parsed = parseSubscriptionLines(lines);
    if (!parsed.ok) {
      await bad(parsed.error);
      return true;
    }
    const sub = parsed.value;
    const row = unwrap(
      await adminDb()
        .from("apexnet_servers")
        .update({ ...sub, updated_at: new Date().toISOString() })
        .eq("id", m[1])
        .select("*")
        .maybeSingle(),
    );
    if (!row) {
      await say(ctx, serverNotFound(), homeOnly());
      return true;
    }
    await done();
    const srv = mapServer(row);
    const r = await checkSubscriptionService(srv);
    await adminDb()
      .from("apexnet_servers")
      .update({ sub_health_status: r.ok ? "healthy" : "unavailable" })
      .eq("id", srv.id);
    await audit(adminId, "server_sub_settings", "server", srv.id, sub);
    await say(
      ctx,
      M(
        "✅ تنظیمات اشتراک ذخیره شد",
        "لینک‌های جدید با تنظیمات ثبت‌شده ساخته می‌شوند.",
        [[R("🔗", "اشتراک", "ثبت شده ✅")]],
        r.ok
          ? undefined
          : warn("Subscription را در پنل فعال کنید؛ تا آن زمان لینک کاربران کار نمی‌کند."),
      ),
      settingsKb(srv),
    );
    return true;
  }
  await done();
  return false;
}
