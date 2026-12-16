import { InlineKeyboard } from "grammy";
import { L, T, cpCode, cpEsc, cpFa, cpMoney } from "./card-payments";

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
    .text("🔍 جستجوی مجدد", "admin:usearch")
    .text("🔙 مدیریت کاربران", "admin:users");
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
