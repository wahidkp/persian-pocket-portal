import { describe, expect, it } from "vitest";
import type { InlineKeyboard } from "grammy";
import {
  adminUserProfileKb,
  adminUserProfileText,
  balanceDoneKb,
  balanceDoneText,
  balanceNoticeKb,
  balanceNoticeText,
  balancePromptKb,
  balancePromptText,
  checkBalanceAmount,
} from "@/lib/bot/admin-user-screens";
import { layoutInlineKeyboard } from "@/lib/bot/keyboard-layout";

const plain = (text: string): string => text.split("\u200F").join("");
const rows = (keyboard: InlineKeyboard): [string, string | undefined][][] =>
  layoutInlineKeyboard(keyboard.inline_keyboard).map((row) =>
    row.map((b) => [b.text, "callback_data" in b ? b.callback_data : undefined]),
  );

const user = {
  telegramId: "123456789",
  username: "ali",
  balanceToman: 150000,
  activeServices: 2,
  referrals: 3,
  joined: "۱۴۰۵/۰۹/۲۵",
  blocked: false,
};

describe("admin user profile", () => {
  it("uses the supplied text for an active user", () => {
    expect(plain(adminUserProfileText(user))).toBe(
      "<b>👤 پروفایل کاربر</b>\n\nاطلاعات حساب و وضعیت فعلی کاربر :\n\n🆔 شناسه عددی : <code>123456789</code>\n👤 نام کاربری : @ali\n💳 موجودی کیف پول : ۱۵۰٬۰۰۰ تومان\n📦 سرویس‌های فعال : ۲ عدد\n👥 زیرمجموعه‌ها : ۳ نفر\n📅 تاریخ عضویت : ۱۴۰۵/۰۹/۲۵\n🟢 وضعیت حساب : فعال\n\n💡 از دکمه‌های زیر برای مدیریت موجودی، سرویس‌ها یا دسترسی کاربر استفاده کنید.",
    );
  });

  it("shows «ندارد» without a username and the blocked status line", () => {
    const text = plain(adminUserProfileText({ ...user, username: null, blocked: true }));
    expect(text).toContain("👤 نام کاربری : ندارد\n");
    expect(text).toContain("\n🔴 وضعیت حساب : مسدود\n\n");
  });

  it("lays the buttons out in four rows of two", () => {
    expect(rows(adminUserProfileKb(7, false))).toEqual([
      [
        ["➕ افزایش موجودی", "admin:wadd:7:+"],
        ["➖ کسر موجودی", "admin:wadd:7:-"],
      ],
      [
        ["📦 سرویس‌های کاربر", "admin:us:7:0"],
        ["🧾 تراکنش‌های کاربر", "admin:ut:7:0"],
      ],
      [
        ["✉️ ارسال پیام", "admin:um:7"],
        ["🚫 مسدود کردن", "admin:ub:7"],
      ],
      [
        ["🔍 جستجوی مجدد", "admin:usearch"],
        ["🔙 مدیریت کاربران", "admin:users"],
      ],
    ]);
  });

  it("offers unblocking for a blocked user", () => {
    expect(rows(adminUserProfileKb(7, true))[2]).toEqual([
      ["✉️ ارسال پیام", "admin:um:7"],
      ["✅ رفع مسدودیت", "admin:uub:7"],
    ]);
  });
});

describe("admin balance change", () => {
  it("asks for the amount to add", () => {
    expect(plain(balancePromptText("+", "123456789", 150000))).toBe(
      "<b>➕ افزایش موجودی کاربر</b>\n\nمبلغ موردنظر برای شارژ کیف پول کاربر را به تومان وارد کنید :\n\n🆔 شناسه کاربر : <code>123456789</code>\n💳 موجودی فعلی : ۱۵۰٬۰۰۰ تومان\n\n💡 عدد را بدون علامت و به تومان بفرستید (مثال : 100000)",
    );
    expect(rows(balancePromptKb(7))).toEqual([[["🔙 انصراف", "admin:u:7"]]]);
  });

  it("asks for the amount to deduct", () => {
    expect(plain(balancePromptText("-", "123456789", 150000))).toBe(
      "<b>➖ کسر موجودی کاربر</b>\n\nمبلغ موردنظر برای کسر از کیف پول کاربر را به تومان وارد کنید :\n\n🆔 شناسه کاربر : <code>123456789</code>\n💳 موجودی فعلی : ۱۵۰٬۰۰۰ تومان\n\n💡 عدد را بدون علامت و به تومان بفرستید (مثال : 100000)",
    );
  });

  it.each(["abc", "0", "-500", "", "12.5"])("refuses %j as an amount", (typed) => {
    const result = checkBalanceAmount("+", typed, 150000);
    expect(result.ok).toBe(false);
    expect(plain(result.ok ? "" : result.message)).toBe(
      "⚠️ لطفاً یک عدد معتبر بیشتر از صفر به تومان وارد کنید (مثال : 100000)",
    );
  });

  it("accepts Persian digits and separators", () => {
    expect(checkBalanceAmount("+", "۱۰۰٬۰۰۰", 0)).toEqual({ ok: true, amount: 100000 });
  });

  it("refuses deducting more than the balance", () => {
    const result = checkBalanceAmount("-", "150001", 150000);
    expect(plain(result.ok ? "" : result.message)).toBe(
      "⚠️ مبلغ واردشده از موجودی فعلی کاربر (۱۵۰٬۰۰۰ تومان) بیشتر است. لطفاً مبلغ معتبر وارد کنید.",
    );
  });

  it("allows deducting the whole balance, and adding any amount", () => {
    expect(checkBalanceAmount("-", "150000", 150000)).toEqual({ ok: true, amount: 150000 });
    expect(checkBalanceAmount("+", "900000", 150000)).toEqual({ ok: true, amount: 900000 });
  });

  it("confirms an added amount to the admin", () => {
    expect(plain(balanceDoneText("+", "123456789", 100000, 250000, true))).toBe(
      "<b>✅ موجودی کاربر افزایش یافت</b>\n\nتراکنش با موفقیت در کیف پول کاربر ثبت شد :\n\n🆔 شناسه کاربر : <code>123456789</code>\n➕ مبلغ اضافه‌شده : ۱۰۰٬۰۰۰ تومان\n💳 موجودی جدید : ۲۵۰٬۰۰۰ تومان\n\n💡 اعلان تغییر موجودی برای کاربر ارسال شد.",
    );
    expect(rows(balanceDoneKb(7))).toEqual([
      [
        ["👤 بازگشت به پروفایل", "admin:u:7"],
        ["🔙 مدیریت کاربران", "admin:users"],
      ],
    ]);
  });

  it("confirms a deducted amount to the admin", () => {
    expect(plain(balanceDoneText("-", "123456789", 50000, 100000, true))).toBe(
      "<b>✅ موجودی کاربر کسر شد</b>\n\nتراکنش با موفقیت در کیف پول کاربر ثبت شد :\n\n🆔 شناسه کاربر : <code>123456789</code>\n➖ مبلغ کسرشده : ۵۰٬۰۰۰ تومان\n💳 موجودی جدید : ۱۰۰٬۰۰۰ تومان\n\n💡 اعلان تغییر موجودی برای کاربر ارسال شد.",
    );
  });

  it("notifies the customer about an added amount", () => {
    expect(plain(balanceNoticeText("+", 100000, 250000))).toBe(
      "<b>💳 کیف پول شما شارژ شد</b>\n\nمبلغ زیر توسط مدیریت به حساب شما اضافه شد :\n\n💰 مبلغ واریزی : ۱۰۰٬۰۰۰ تومان\n💳 موجودی فعلی : ۲۵۰٬۰۰۰ تومان\n\n💡 اکنون می‌توانید از بخش خرید سرویس اشتراک جدید تهیه کنید 💙",
    );
    expect(rows(balanceNoticeKb("+"))).toEqual([
      [
        ["🛒 خرید سرویس", "menu:buy"],
        ["👛 کیف پول", "menu:wallet"],
      ],
    ]);
  });

  it("notifies the customer about a deducted amount", () => {
    expect(plain(balanceNoticeText("-", 50000, 100000))).toBe(
      "<b>💳 کاهش موجودی کیف پول</b>\n\nمبلغ زیر توسط مدیریت از حساب شما کسر شد :\n\n💰 مبلغ کسرشده : ۵۰٬۰۰۰ تومان\n💳 موجودی فعلی : ۱۰۰٬۰۰۰ تومان\n\n💡 در صورت نیاز به راهنمایی می‌توانید با پشتیبانی در ارتباط باشید 💙",
    );
    expect(rows(balanceNoticeKb("-"))).toEqual([
      [
        ["👛 کیف پول", "menu:wallet"],
        ["💬 پشتیبانی", "menu:support"],
      ],
    ]);
  });
});
