import { InlineKeyboard } from "grammy";
import { L, T, cpCode, cpEsc, cpFa, cpMoney } from "./card-payments";
import { KEEP_ROW } from "./keyboard-layout";

/** Direction of an admin balance change: "+" adds to the wallet, "-" takes from it. */
export type BalanceSign = "+" | "-";

export interface AdminUserProfile {
  telegramId: string;
  username: string | null;
  balanceToman: number;
  activeServices: number;
  referrals: number;
  /** Join date, already formatted for display. */
  joined: string;
  blocked: boolean;
}

const usernameOf = (username: string | null): string =>
  username !== null && username !== "" ? `@${cpEsc(username)}` : "ندارد";

/** «👤 پروفایل کاربر» — the admin's view of one customer. */
export function adminUserProfileText(u: AdminUserProfile): string {
  return T(
    "👤 پروفایل کاربر",
    "اطلاعات حساب و وضعیت فعلی کاربر :",
    [
      L("🆔", "شناسه عددی", cpCode(u.telegramId)),
      L("👤", "نام کاربری", usernameOf(u.username)),
      L("💳", "موجودی کیف پول", cpMoney(u.balanceToman)),
      L("📦", "سرویس‌های فعال", `${cpFa(u.activeServices)} عدد`),
      L("👥", "زیرمجموعه‌ها", `${cpFa(u.referrals)} نفر`),
      L("📅", "تاریخ عضویت", u.joined),
      u.blocked ? L("🔴", "وضعیت حساب", "مسدود") : L("🟢", "وضعیت حساب", "فعال"),
    ],
    "💡 از دکمه‌های زیر برای مدیریت موجودی، سرویس‌ها یا دسترسی کاربر استفاده کنید.",
  );
}

export function adminUserProfileKb(id: number, blocked: boolean): InlineKeyboard {
  const access = blocked
    ? { label: "✅ رفع مسدودیت", data: `admin:uub:${id}` }
    : { label: "🚫 مسدود کردن", data: `admin:ub:${id}` };
  return new InlineKeyboard()
    .text("➕ افزایش موجودی", `admin:wadd:${id}:+`)
    .text("➖ کسر موجودی", `admin:wadd:${id}:-`)
    .row()
    .text("📦 سرویس‌های کاربر", `admin:us:${id}:0`)
    .text("🧾 تراکنش‌های کاربر", `admin:ut:${id}:0`)
    .row()
    .text("✉️ ارسال پیام", `admin:um:${id}`)
    .text(access.label, access.data)
    .row()
    .text("🔙 بازگشت", "admin:users");
}

const AMOUNT_HINT = "💡 عدد را بدون علامت و به تومان بفرستید (مثال : 100000)";

/** Step A: asks the admin for the amount to add or deduct. */
export function balancePromptText(sign: BalanceSign, telegramId: string, balance: number): string {
  const add = sign === "+";
  return T(
    add ? "➕ افزایش موجودی کاربر" : "➖ کسر موجودی کاربر",
    add
      ? "مبلغ موردنظر برای شارژ کیف پول کاربر را به تومان وارد کنید :"
      : "مبلغ موردنظر برای کسر از کیف پول کاربر را به تومان وارد کنید :",
    [L("🆔", "شناسه کاربر", cpCode(telegramId)), L("💳", "موجودی فعلی", cpMoney(balance))],
    AMOUNT_HINT,
  );
}

/** «🔙 انصراف» — leaves the amount step and re-opens the profile. */
export const balancePromptKb = (id: number): InlineKeyboard =>
  new InlineKeyboard().text("🔙 انصراف", `admin:u:${id}`);

export const BALANCE_AMOUNT_INVALID =
  "\u200F⚠️ لطفاً یک عدد معتبر بیشتر از صفر به تومان وارد کنید (مثال : 100000)";

export const balanceTooHighText = (balance: number): string =>
  `\u200F⚠️ مبلغ واردشده از موجودی فعلی کاربر (${cpMoney(balance)}) بیشتر است. لطفاً مبلغ معتبر وارد کنید.`;

/** Parses a typed amount; null unless it is a whole number above zero. */
export function parseBalanceAmount(text: string): number | null {
  const digits = text
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[\s,٬،]/g, "");
  if (!/^\d{1,10}$/.test(digits)) {
    return null;
  }
  const amount = Number(digits);
  return amount > 0 ? amount : null;
}

export type BalanceAmountCheck = { ok: true; amount: number } | { ok: false; message: string };

/** Decides whether a typed amount may be applied: above zero, and never more than the balance when deducting. */
export function checkBalanceAmount(
  sign: BalanceSign,
  text: string,
  balance: number,
): BalanceAmountCheck {
  const amount = parseBalanceAmount(text);
  if (amount === null) {
    return { ok: false, message: BALANCE_AMOUNT_INVALID };
  }
  if (sign === "-" && amount > balance) {
    return { ok: false, message: balanceTooHighText(balance) };
  }
  return { ok: true, amount };
}

/** Step B: the admin's confirmation once the wallet was changed. */
export function balanceDoneText(
  sign: BalanceSign,
  telegramId: string,
  amount: number,
  newBalance: number,
  notified: boolean,
): string {
  const add = sign === "+";
  return T(
    add ? "✅ موجودی کاربر افزایش یافت" : "✅ موجودی کاربر کسر شد",
    "تراکنش با موفقیت در کیف پول کاربر ثبت شد :",
    [
      L("🆔", "شناسه کاربر", cpCode(telegramId)),
      add ? L("➕", "مبلغ اضافه‌شده", cpMoney(amount)) : L("➖", "مبلغ کسرشده", cpMoney(amount)),
      L("💳", "موجودی جدید", cpMoney(newBalance)),
    ],
    notified
      ? "💡 اعلان تغییر موجودی برای کاربر ارسال شد."
      : "⚠️ اعلان تغییر موجودی برای کاربر ارسال نشد.",
  );
}

export const balanceDoneKb = (id: number): InlineKeyboard =>
  new InlineKeyboard()
    .text("👤 بازگشت به پروفایل", `admin:u:${id}`)
    .text("🔙 مدیریت کاربران", "admin:users");

/** Step C: the notice the customer receives. */
export function balanceNoticeText(sign: BalanceSign, amount: number, newBalance: number): string {
  const add = sign === "+";
  return T(
    add ? "💳 کیف پول شما شارژ شد" : "💳 کاهش موجودی کیف پول",
    add
      ? "مبلغ زیر توسط مدیریت به حساب شما اضافه شد :"
      : "مبلغ زیر توسط مدیریت از حساب شما کسر شد :",
    [
      L("💰", add ? "مبلغ واریزی" : "مبلغ کسرشده", cpMoney(amount)),
      L("💳", "موجودی فعلی", cpMoney(newBalance)),
    ],
    add
      ? "💡 اکنون می‌توانید از بخش خرید سرویس اشتراک جدید تهیه کنید 💙"
      : "💡 در صورت نیاز به راهنمایی می‌توانید با پشتیبانی در ارتباط باشید 💙",
  );
}

export const balanceNoticeKb = (sign: BalanceSign): InlineKeyboard =>
  sign === "+"
    ? new InlineKeyboard().text("🛒 خرید سرویس", "menu:buy").text("👛 کیف پول", "menu:wallet")
    : new InlineKeyboard().text("👛 کیف پول", "menu:wallet").text("💬 پشتیبانی", "menu:support");

/* ---------- 🧾 تراکنش‌های کاربر ---------- */

export const USER_TX_PAGE = 10;

export type UserTxKind =
  | "topup_approved"
  | "topup_rejected"
  | "topup_pending"
  | "admin_credit"
  | "admin_debit"
  | "purchase"
  | "renewal"
  | "refund"
  | "referral"
  | "deposit";

const TX_ICON: Record<UserTxKind, string> = {
  topup_approved: "✅",
  topup_rejected: "❌",
  topup_pending: "🟡",
  admin_credit: "➕",
  admin_debit: "➖",
  purchase: "🛒",
  renewal: "🔄",
  refund: "↩️",
  referral: "🎁",
  deposit: "💳",
};

export interface UserTxItem {
  /** Callback suffix naming the record: "p:<payment id>" or "w:<wallet transaction id>". */
  ref: string;
  kind: UserTxKind;
  code: string;
  amountToman: number;
}

/** Code shown for a wallet record that has no public id of its own. */
export const walletTxCode = (id: string): string => `TX-${id.slice(0, 6).toUpperCase()}`;

/** «✅ AX-997453 | ۵۰۰٬۰۰۰» */
export const userTxLabel = (t: UserTxItem): string =>
  `${TX_ICON[t.kind]} ${t.code} | ${cpFa(Math.abs(t.amountToman))}`;

export function userTxListText(telegramId: string, total: number): string {
  if (total === 0) {
    return T(
      "🧾 تراکنش‌های کاربر",
      "اطلاعات سوابق مالی کاربر :",
      [L("🆔", "شناسه کاربر", cpCode(telegramId)), L("⚠️", "وضعیت سوابق", "بدون تراکنش")],
      "💡 پس از اولین شارژ کیف پول یا خرید سرویس، سوابق در این بخش نمایش داده می‌شود.",
    );
  }
  return T(
    "🧾 تراکنش‌های کاربر",
    `آخرین تراکنش‌های مالی کاربر ${cpCode(telegramId)} :`,
    "💡 برای مشاهده جزئیات کامل، زمان ثبت و تصویر رسید، روی تراکنش موردنظر کلیک کنید.",
  );
}

/** Transactions two per row in their own grid, then the pager (when needed), then navigation. */
export function userTxListKb(
  id: number,
  items: UserTxItem[],
  page: number,
  total: number,
): InlineKeyboard {
  if (total === 0) {
    return new InlineKeyboard().text("🔙 بازگشت", `admin:u:${id}`);
  }
  const keyboard = new InlineKeyboard();
  items.forEach((item, index) => {
    const label = userTxLabel(item);
    keyboard.text(index % 2 === 0 ? KEEP_ROW + label : label, `admin:utd:${item.ref}`);
    if (index % 2 === 1 || index === items.length - 1) {
      keyboard.row();
    }
  });
  if (total > USER_TX_PAGE) {
    const pager: [string, string][] = [];
    if (page > 0) {
      pager.push(["⬅️ صفحه قبل", `admin:ut:${id}:${page - 1}`]);
    }
    if ((page + 1) * USER_TX_PAGE < total) {
      pager.push(["➡️ صفحه بعد", `admin:ut:${id}:${page + 1}`]);
    }
    pager.forEach(([label, data], index) => {
      keyboard.text(index === 0 ? KEEP_ROW + label : label, data);
    });
    keyboard.row();
  }
  return keyboard
    .text(`${KEEP_ROW}👤 بازگشت به پروفایل`, `admin:u:${id}`)
    .text("🔙 بازگشت", "admin:users");
}

export interface UserTxDetail {
  code: string;
  telegramId: string;
  typeLabel: string;
  amountToman: number;
  /** Time of record, already formatted for display. */
  createdAt: string;
  status: "approved" | "success" | "rejected" | "pending";
  rejectReason: string | null;
  hasReceipt: boolean;
}

const TX_STATUS: Record<UserTxDetail["status"], string> = {
  approved: L("🟢", "وضعیت", "تأیید شده"),
  success: L("🟢", "وضعیت", "موفق"),
  rejected: L("🔴", "وضعیت", "رد شده"),
  pending: L("🟡", "وضعیت", "در انتظار بررسی"),
};

export function userTxDetailText(d: UserTxDetail): string {
  const reason =
    d.status === "rejected" && d.rejectReason !== null && d.rejectReason !== ""
      ? L("📝", "دلیل رد", cpEsc(d.rejectReason))
      : null;
  return T(
    "🧾 جزئیات تراکنش",
    "اطلاعات کامل تراکنش ثبت‌شده در سیستم :",
    [
      L("🔖", "کد پیگیری", cpCode(d.code)),
      L("🆔", "شناسه کاربر", cpCode(d.telegramId)),
      L("📂", "نوع تراکنش", d.typeLabel),
      L("💰", "مبلغ تراکنش", cpMoney(Math.abs(d.amountToman))),
      L("📅", "زمان ثبت", d.createdAt),
      TX_STATUS[d.status],
      reason,
    ],
    d.hasReceipt
      ? "💡 در صورت ثبت تصویر رسید توسط کاربر، از دکمه زیر قابل مشاهده است."
      : "💡 جزئیات این تراکنش به صورت خودکار در سوابق مالی کاربر ثبت شده است.",
  );
}

/** `receiptPaymentId` is the payment whose receipt image can be shown, or null without one. */
export function userTxDetailKb(id: number, receiptPaymentId: string | null): InlineKeyboard {
  const list = `admin:ut:${id}:0`;
  if (receiptPaymentId === null) {
    return new InlineKeyboard()
      .text("👤 پروفایل کاربر", `admin:u:${id}`)
      .text("🔙 بازگشت به تراکنش‌ها", list);
  }
  return new InlineKeyboard()
    .text("🖼 مشاهده تصویر رسید", `admin:utimg:${receiptPaymentId}`)
    .text("👤 پروفایل کاربر", `admin:u:${id}`)
    .row()
    .text("🔙 بازگشت به تراکنش‌ها", list);
}

export const receiptImageCaption = (code: string): string =>
  `\u200F🧾 تصویر رسید تراکنش ${cpCode(code)}`;

export const receiptImageKb = (): InlineKeyboard =>
  new InlineKeyboard().text("❌ بستن رسید", "admin:utcl");

/* ---------- 🚫 مسدود کردن / ✅ رفع مسدودیت ---------- */

export function accessChangedText(blocked: boolean, telegramId: string): string {
  return blocked
    ? T(
        "🚫 کاربر مسدود شد",
        "دسترسی کاربر به ربات و ثبت سفارش مسدود شد :",
        [L("🆔", "شناسه کاربر", cpCode(telegramId)), L("🔴", "وضعیت جدید", "مسدود")],
        "💡 در صورت نیاز می‌توانید از دکمه زیر دسترسی را مجدداً فعال کنید.",
      )
    : T(
        "✅ مسدودیت کاربر رفع شد",
        "دسترسی کاربر به ربات مجدداً فعال شد :",
        [L("🆔", "شناسه کاربر", cpCode(telegramId)), L("🟢", "وضعیت جدید", "فعال")],
        "💡 کاربر اکنون می‌تواند از تمام امکانات ربات استفاده کند.",
      );
}

export const accessChangedKb = (id: number, blocked: boolean): InlineKeyboard =>
  new InlineKeyboard()
    .text(
      blocked ? "✅ رفع مسدودیت" : "🚫 مسدود کردن",
      blocked ? `admin:uub:${id}` : `admin:ub:${id}`,
    )
    .text("👤 بازگشت به پروفایل", `admin:u:${id}`);

/** What a blocked customer sees for every message or button except Support. */
export const blockedNoticeText = (telegramId: string): string =>
  T(
    "🚫 دسترسی شما محدود شده است",
    "حساب کاربری شما توسط مدیریت ربات مسدود شده است :",
    [L("🆔", "شناسه شما", cpCode(telegramId))],
    "💡 در صورت نیاز به پیگیری با پشتیبانی در ارتباط باشید.",
  );

export const blockedNoticeKb = (): InlineKeyboard =>
  new InlineKeyboard().text("💬 پشتیبانی", "menu:support");

/* ---------- ✉️ ارسال پیام ---------- */

export const messagePromptText = (telegramId: string): string =>
  T(
    "✉️ ارسال پیام به کاربر",
    `متن پیام خود را برای ارسال به کاربر ${cpCode(telegramId)} بنویسید :`,
    "💡 پیام شما از طرف پشتیبانی ربات مستقیماً برای کاربر ارسال می‌شود.",
  );

export const messagePromptKb = (id: number): InlineKeyboard =>
  new InlineKeyboard().text("🔙 انصراف", `admin:u:${id}`);

/** The message the customer receives; the admin's words are shown between «». */
export const userMessageText = (body: string): string =>
  T(
    "📩 پیام جدید از پشتیبانی",
    "پیام زیر از طرف مدیریت برای شما ارسال شده است :",
    `«${cpEsc(body)}»`,
    "💡 در صورت نیاز می‌توانید از دکمه زیر پاسخ دهید 💙",
  );

export const userMessageKb = (): InlineKeyboard =>
  new InlineKeyboard()
    .text("💬 پاسخ به پشتیبانی", "menu:support")
    .text("🔙 منوی اصلی", "menu:home");

export const messageSentText = (telegramId: string): string =>
  T(
    "✅ پیام با موفقیت ارسال شد",
    "پیام شما به کاربر تحویل داده شد :",
    [L("🆔", "شناسه گیرنده", cpCode(telegramId))],
    "💡 می‌توانید پیام دیگری ارسال کنید یا به پروفایل برگردید.",
  );

export const messageSentKb = (id: number): InlineKeyboard =>
  new InlineKeyboard()
    .text("✉️ ارسال پیام دیگر", `admin:um:${id}`)
    .text("👤 بازگشت به پروفایل", `admin:u:${id}`);
