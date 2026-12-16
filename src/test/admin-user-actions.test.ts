import { describe, expect, it } from "vitest";
import type { InlineKeyboard } from "grammy";
import {
  accessChangedKb,
  accessChangedText,
  blockedNoticeKb,
  blockedNoticeText,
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
  userTxLabel,
  userTxListKb,
  userTxListText,
  type UserTxDetail,
  type UserTxItem,
} from "@/lib/bot/admin-user-screens";
import { layoutInlineKeyboard } from "@/lib/bot/keyboard-layout";

const plain = (text: string): string => text.split("\u200F").join("");
const rows = (keyboard: InlineKeyboard): [string, string | undefined][][] =>
  layoutInlineKeyboard(keyboard.inline_keyboard).map((row) =>
    row.map((b) => [b.text, "callback_data" in b ? b.callback_data : undefined]),
  );
const labels = (keyboard: InlineKeyboard): string[][] =>
  rows(keyboard).map((row) => row.map(([label]) => label));

const item = (n: number): UserTxItem => ({
  ref: `p:${n}`,
  kind: "topup_approved",
  code: `AX-10000${n}`,
  amountToman: 500000,
});
const NAV = ["👤 بازگشت به پروفایل", "🔙 بازگشت"];

describe("admin user transactions", () => {
  it.each([
    ["topup_approved", 500000, "✅ AX-997453 | ۵۰۰٬۰۰۰"],
    ["topup_rejected", 500000, "❌ AX-997453 | ۵۰۰٬۰۰۰"],
    ["admin_credit", 20000, "➕ AX-997453 | ۲۰٬۰۰۰"],
    ["admin_debit", -20000, "➖ AX-997453 | ۲۰٬۰۰۰"],
    ["purchase", -120000, "🛒 AX-997453 | ۱۲۰٬۰۰۰"],
  ] as const)("labels a %s transaction", (kind, amountToman, expected) => {
    expect(userTxLabel({ ref: "p:1", kind, code: "AX-997453", amountToman })).toBe(expected);
  });

  it("uses the supplied list text", () => {
    expect(plain(userTxListText("123456789", 3))).toBe(
      "<b>🧾 تراکنش‌های کاربر</b>\n\nآخرین تراکنش‌های مالی کاربر <code>123456789</code> :\n\n💡 برای مشاهده جزئیات کامل، زمان ثبت و تصویر رسید، روی تراکنش موردنظر کلیک کنید.",
    );
  });

  it("uses the supplied text and buttons without transactions", () => {
    expect(plain(userTxListText("123456789", 0))).toBe(
      "<b>🧾 تراکنش‌های کاربر</b>\n\nهیچ تراکنش مالی برای کاربر <code>123456789</code> ثبت نشده است :\n\n📊 تعداد تراکنش‌ها : ۰ مورد\n\n💡 پس از اولین شارژ کیف پول یا خرید سرویس، سوابق در این بخش ثبت می‌شود.",
    );
    expect(rows(userTxListKb(7, [], 0, 0))).toEqual([
      [
        ["👤 بازگشت به پروفایل", "admin:u:7"],
        ["🔙 بازگشت", "admin:users"],
      ],
    ]);
  });

  it("keeps an odd last transaction alone, above the navigation row", () => {
    const keyboard = userTxListKb(7, [item(1), item(2), item(3)], 0, 3);
    expect(labels(keyboard)).toEqual([
      ["✅ AX-100001 | ۵۰۰٬۰۰۰", "✅ AX-100002 | ۵۰۰٬۰۰۰"],
      ["✅ AX-100003 | ۵۰۰٬۰۰۰"],
      NAV,
    ]);
    expect(rows(keyboard)[0]?.[0]?.[1]).toBe("admin:utd:p:1");
  });

  it("adds the page buttons only when there are more than ten transactions", () => {
    const ten = Array.from({ length: 10 }, (_, n) => item(n));
    expect(labels(userTxListKb(7, ten, 0, 10))).toHaveLength(6);
    expect(rows(userTxListKb(7, ten, 0, 25)).slice(5)).toEqual([
      [["➡️ صفحه بعد", "admin:ut:7:1"]],
      [
        ["👤 بازگشت به پروفایل", "admin:u:7"],
        ["🔙 بازگشت", "admin:users"],
      ],
    ]);
    expect(rows(userTxListKb(7, ten, 1, 25))[5]).toEqual([
      ["⬅️ صفحه قبل", "admin:ut:7:0"],
      ["➡️ صفحه بعد", "admin:ut:7:2"],
    ]);
    expect(labels(userTxListKb(7, [item(1)], 2, 25))).toEqual([
      ["✅ AX-100001 | ۵۰۰٬۰۰۰"],
      ["⬅️ صفحه قبل"],
      NAV,
    ]);
  });

  const detail: UserTxDetail = {
    code: "AX-997453",
    telegramId: "123456789",
    typeLabel: "شارژ کیف پول (کارت به کارت)",
    amountToman: 500000,
    createdAt: "۱۴۰۵/۰۹/۲۵ - ۲۱:۱۵",
    status: "approved",
    rejectReason: null,
    hasReceipt: true,
  };

  it("uses the supplied detail text for a top-up with a receipt", () => {
    expect(plain(userTxDetailText(detail))).toBe(
      "<b>🧾 جزئیات تراکنش</b>\n\nاطلاعات کامل تراکنش ثبت‌شده در سیستم :\n\n🔖 کد پیگیری : <code>AX-997453</code>\n🆔 شناسه کاربر : <code>123456789</code>\n📂 نوع تراکنش : شارژ کیف پول (کارت به کارت)\n💰 مبلغ تراکنش : ۵۰۰٬۰۰۰ تومان\n📅 زمان ثبت : ۱۴۰۵/۰۹/۲۵ - ۲۱:۱۵\n🟢 وضعیت : تأیید شده\n\n💡 در صورت ثبت تصویر رسید توسط کاربر، از دکمه زیر قابل مشاهده است.",
    );
    expect(rows(userTxDetailKb(7, "pay-1"))).toEqual([
      [
        ["🖼 مشاهده تصویر رسید", "admin:utimg:pay-1"],
        ["👤 پروفایل کاربر", "admin:u:7"],
      ],
      [["🔙 بازگشت به تراکنش‌ها", "admin:ut:7:0"]],
    ]);
  });

  it("adds the reason line only for a rejected transaction with a reason", () => {
    const rejected = plain(
      userTxDetailText({ ...detail, status: "rejected", rejectReason: "مبلغ اشتباه" }),
    );
    expect(rejected).toContain("\n🔴 وضعیت : رد شده\n📝 دلیل رد : مبلغ اشتباه\n\n💡");
    expect(plain(userTxDetailText({ ...detail, status: "rejected" }))).toContain(
      "\n🔴 وضعیت : رد شده\n\n💡",
    );
    expect(plain(userTxDetailText({ ...detail, rejectReason: "x" }))).not.toContain("دلیل رد");
  });

  it("uses the other footer and one button row without a receipt", () => {
    const text = plain(
      userTxDetailText({ ...detail, status: "success", hasReceipt: false, amountToman: -120000 }),
    );
    expect(text).toContain("💰 مبلغ تراکنش : ۱۲۰٬۰۰۰ تومان\n");
    expect(text).toContain(
      "\n🟢 وضعیت : موفق\n\n💡 جزئیات این تراکنش به صورت خودکار در سوابق مالی کاربر ثبت شده است.",
    );
    expect(plain(userTxDetailText({ ...detail, status: "pending" }))).toContain(
      "\n🟡 وضعیت : در انتظار بررسی\n",
    );
    expect(rows(userTxDetailKb(7, null))).toEqual([
      [
        ["👤 پروفایل کاربر", "admin:u:7"],
        ["🔙 بازگشت به تراکنش‌ها", "admin:ut:7:0"],
      ],
    ]);
  });

  it("captions the receipt image and offers to close it", () => {
    expect(plain(receiptImageCaption("AX-997453"))).toBe(
      "🧾 تصویر رسید تراکنش <code>AX-997453</code>",
    );
    expect(rows(receiptImageKb())).toEqual([[["❌ بستن رسید", "admin:utcl"]]]);
  });
});

describe("blocking a user", () => {
  it("confirms a block to the admin", () => {
    expect(plain(accessChangedText(true, "123456789"))).toBe(
      "<b>🚫 کاربر مسدود شد</b>\n\nدسترسی کاربر به ربات و ثبت سفارش مسدود شد :\n\n🆔 شناسه کاربر : <code>123456789</code>\n🔴 وضعیت جدید : مسدود\n\n💡 در صورت نیاز می‌توانید از دکمه زیر دسترسی را مجدداً فعال کنید.",
    );
    expect(rows(accessChangedKb(7, true))).toEqual([
      [
        ["✅ رفع مسدودیت", "admin:uub:7"],
        ["👤 بازگشت به پروفایل", "admin:u:7"],
      ],
    ]);
  });

  it("confirms an unblock to the admin", () => {
    expect(plain(accessChangedText(false, "123456789"))).toBe(
      "<b>✅ مسدودیت کاربر رفع شد</b>\n\nدسترسی کاربر به ربات مجدداً فعال شد :\n\n🆔 شناسه کاربر : <code>123456789</code>\n🟢 وضعیت جدید : فعال\n\n💡 کاربر اکنون می‌تواند از تمام امکانات ربات استفاده کند.",
    );
    expect(rows(accessChangedKb(7, false))).toEqual([
      [
        ["🚫 مسدود کردن", "admin:ub:7"],
        ["👤 بازگشت به پروفایل", "admin:u:7"],
      ],
    ]);
  });

  it("tells a blocked customer, with only the support button", () => {
    expect(plain(blockedNoticeText("123456789"))).toBe(
      "<b>🚫 دسترسی شما محدود شده است</b>\n\nحساب کاربری شما توسط مدیریت ربات مسدود شده است :\n\n🆔 شناسه شما : <code>123456789</code>\n\n💡 در صورت نیاز به پیگیری با پشتیبانی در ارتباط باشید.",
    );
    expect(rows(blockedNoticeKb())).toEqual([[["💬 پشتیبانی", "menu:support"]]]);
  });
});

describe("direct message to a user", () => {
  it("asks the admin for the text", () => {
    expect(plain(messagePromptText("123456789"))).toBe(
      "<b>✉️ ارسال پیام به کاربر</b>\n\nمتن پیام خود را برای ارسال به کاربر <code>123456789</code> بنویسید :\n\n💡 پیام شما از طرف پشتیبانی ربات مستقیماً برای کاربر ارسال می‌شود.",
    );
    expect(rows(messagePromptKb(7))).toEqual([[["🔙 انصراف", "admin:u:7"]]]);
  });

  it("delivers the text between quotes, escaped", () => {
    expect(plain(userMessageText("سلام <b>"))).toBe(
      "<b>📩 پیام جدید از پشتیبانی</b>\n\nپیام زیر از طرف مدیریت برای شما ارسال شده است :\n\n«سلام &lt;b&gt;»\n\n💡 در صورت نیاز می‌توانید از دکمه زیر پاسخ دهید 💙",
    );
    expect(rows(userMessageKb())).toEqual([
      [
        ["💬 پاسخ به پشتیبانی", "menu:support"],
        ["🔙 منوی اصلی", "menu:home"],
      ],
    ]);
  });

  it("confirms delivery to the admin", () => {
    expect(plain(messageSentText("123456789"))).toBe(
      "<b>✅ پیام با موفقیت ارسال شد</b>\n\nپیام شما به کاربر تحویل داده شد :\n\n🆔 شناسه گیرنده : <code>123456789</code>\n\n💡 می‌توانید پیام دیگری ارسال کنید یا به پروفایل برگردید.",
    );
    expect(rows(messageSentKb(7))).toEqual([
      [
        ["✉️ ارسال پیام دیگر", "admin:um:7"],
        ["👤 بازگشت به پروفایل", "admin:u:7"],
      ],
    ]);
  });
});
