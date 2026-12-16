import { KEEP_ROW } from "./keyboard-layout";
import { InlineKeyboard, Keyboard } from "grammy";
import type { Language } from "./messages";
import { messages } from "./messages";
import type { Server } from "./db.server";

export function languageKeyboard() {
  return new InlineKeyboard().text("🇮🇷 فارسی", "language:fa").text("🇬🇧 English", "language:en");
}

/** Permanent bottom reply keyboard — global navigation. */
export function mainKeyboard(language: Language) {
  const t = messages[language];
  return new Keyboard()
    .text(t.menuBuy)
    .text(t.menuServices)
    .row()
    .text(t.menuTrial)
    .text(t.menuWallet)
    .row()
    .text(t.menuGuide)
    .text(t.menuReferrals)
    .row()
    .text(t.menuSupport)
    .text(t.menuAccount)
    .resized();
}

/** Profile screen: buy | add funds, invite | services, then main menu. */
export function accountKeyboard(language: Language) {
  const fa = language === "fa";
  return new InlineKeyboard()
    .text(KEEP_ROW + messages[language].menuBuy, "menu:buy")
    .text(fa ? "💳 افزایش موجودی" : "💳 Add funds", "wallet:add")
    .row()
    .text(KEEP_ROW + messages[language].menuReferrals, "menu:referrals")
    .text(messages[language].menuServices, "menu:services")
    .row()
    .text(KEEP_ROW + (fa ? "🔙 منوی اصلی" : "🔙 Main menu"), "menu:home");
}

/** Maps a bottom-menu label (any language) to its existing menu action. */
export function menuActionFromLabel(label: string): string | null {
  for (const t of Object.values(messages)) {
    const map: Record<string, string> = {
      [t.menuBuy]: "buy",
      [t.menuServices]: "services",
      [t.menuWallet]: "wallet",
      [t.menuReferrals]: "referrals",
      [t.menuAccount]: "account",
      [t.menuGuide]: "guide",
      [t.menuSupport]: "support",
      [t.menuSettings]: "settings",
      [t.menuTrial]: "trial",
    };
    const action = map[label];
    if (action) return action;
  }
  const legacy: Record<string, string> = {
    "📲 راهنمای اتصال": "guide",
    "🎧 پشتیبانی": "support",
    "🪪 حساب کاربری": "account",
    "🛍️ خرید سرویس": "buy",
    "👥 دعوت دوستان": "referrals",
    "🎁 دعوت دوستان": "referrals",
    "👤 حساب کاربری": "account",
    "💬 پشتیبانی": "support",
    "🎫 پشتیبانی": "support",
    "🆓 تست رایگان": "trial",
  };
  return legacy[label] ?? null;
}

export function backKeyboard(language: Language, callback = "menu:home") {
  return new InlineKeyboard().text(messages[language].back, callback);
}

/** Buy service with nothing for sale: check again | support, then main menu. */
export function buyUnavailableKeyboard(language: Language) {
  const fa = language === "fa";
  return new InlineKeyboard()
    .text(KEEP_ROW + (fa ? "🔄 بررسی مجدد" : "🔄 Check again"), "buy:recheck")
    .text(messages[language].menuSupport, "menu:support")
    .row()
    .text(KEEP_ROW + (fa ? "🔙 منوی اصلی" : "🔙 Main menu"), "menu:home");
}

/** Connection guide: download apps | services, support, then main menu. */
export function guideKeyboard(language: Language) {
  const fa = language === "fa";
  return new InlineKeyboard()
    .text(KEEP_ROW + (fa ? "📥 دانلود برنامه‌ها" : "📥 Download apps"), "menu:apps")
    .text(messages[language].menuServices, "menu:services")
    .row()
    .text(KEEP_ROW + messages[language].menuSupport, "menu:support")
    .row()
    .text(KEEP_ROW + (fa ? "🔙 منوی اصلی" : "🔙 Main menu"), "menu:home");
}

/** Client apps per operating system, opened from the connection guide. */
export const CLIENT_APPS = [
  { label: "🤖 Android", url: "https://github.com/2dust/v2rayNG/releases/latest" },
  { label: "🍎 iOS", url: "https://apps.apple.com/app/streisand/id6450534064" },
  { label: "🪟 Windows", url: "https://github.com/2dust/v2rayN/releases/latest" },
  { label: "💻 macOS", url: "https://apps.apple.com/app/v2box-v2ray-client/id6446814690" },
] as const;

export function appsKeyboard(language: Language) {
  const keyboard = new InlineKeyboard();
  CLIENT_APPS.forEach((app, i) => {
    keyboard.url((i % 2 === 0 ? KEEP_ROW : "") + app.label, app.url);
    if (i % 2 === 1) keyboard.row();
  });
  return keyboard.text(language === "fa" ? "🔙 بازگشت" : messages[language].back, "menu:guide");
}

const prevStep = (language: Language) => (language === "fa" ? "🔙 مرحله قبل" : "🔙 Previous step");
const quit = (language: Language) => (language === "fa" ? "❌ انصراف" : "❌ Cancel");

/** Previous step | cancel, kept side by side under every purchase step after the first. */
function purchaseNav(keyboard: InlineKeyboard, language: Language) {
  return keyboard
    .text(KEEP_ROW + prevStep(language), "buy:back")
    .text(quit(language), "buy:cancel");
}

/** Step 1: active locations two per row, then a full-width main menu button. */
export function serverKeyboard(servers: Server[], language: Language) {
  const keyboard = new InlineKeyboard();
  for (let i = 0; i < servers.length; i += 2) {
    keyboard.text(
      `${KEEP_ROW}${servers[i]!.flag} ${servers[i]!.name}`,
      `buy:server:${servers[i]!.id}`,
    );
    const second = servers[i + 1];
    if (second) keyboard.text(`${second.flag} ${second.name}`, `buy:server:${second.id}`);
    keyboard.row();
  }
  return keyboard.text(
    KEEP_ROW + (language === "fa" ? "🔙 منوی اصلی" : "🔙 Main menu"),
    "menu:home",
  );
}

/** Step 2: four preset volumes two per row, custom volume, then previous step | cancel. */
export function volumeKeyboard(language: Language) {
  const keyboard = new InlineKeyboard();
  for (const [index, volume] of [1, 5, 10, 20].entries()) {
    keyboard.text(
      `${index % 2 === 0 ? KEEP_ROW : ""}${new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(volume)} ${language === "fa" ? "گیگابایت" : "GB"}`,
      `buy:volume:${volume}`,
    );
    if (index % 2 === 1) keyboard.row();
  }
  keyboard
    .text(
      KEEP_ROW + (language === "fa" ? "✍️ حجم دلخواه" : "✍️ Custom volume"),
      "buy:volume:custom",
    )
    .row();
  return purchaseNav(keyboard, language);
}

/** Cancel-only keyboard for the custom volume prompt; returns to the volume grid. */
export function customVolumeKeyboard(language: Language) {
  return new InlineKeyboard().text(messages[language].cancel, "buy:volume:cancel");
}

/** Step 3: durations two per row, then previous step | cancel. */
export function durationKeyboard(language: Language) {
  const keyboard = new InlineKeyboard();
  for (const [index, days] of [30, 60, 90, 180].entries()) {
    keyboard.text(
      `${index % 2 === 0 ? KEEP_ROW : ""}${new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(days)} ${language === "fa" ? "روز" : "days"}`,
      `buy:days:${days}`,
    );
    if (index % 2 === 1) keyboard.row();
  }
  return purchaseNav(keyboard, language);
}

function discountButton(
  kb: InlineKeyboard,
  language: Language,
  hasDiscount: boolean,
  prefix: "buy" | "renew",
) {
  const fa = language === "fa";
  return kb
    .text(
      hasDiscount
        ? fa
          ? "🗑️ حذف کد تخفیف"
          : "🗑️ Remove discount code"
        : fa
          ? "🏷️ اعمال کد تخفیف"
          : "🏷️ Apply discount code",
      hasDiscount ? `${prefix}:discount:remove` : `${prefix}:discount:apply`,
    )
    .row();
}

/**
 * Step 4, a 2x2 grid: pay (or add funds when the wallet is short) | register a discount code
 * (remove it once one is applied), then back | cancel.
 */
export function reviewKeyboard(language: Language, hasDiscount = false, canPay = true) {
  const fa = language === "fa";
  const keyboard = new InlineKeyboard();
  if (canPay) {
    keyboard.text(`${KEEP_ROW}${fa ? "✅ تأیید و پرداخت" : "✅ Confirm and pay"}`, "buy:confirm");
  } else {
    keyboard.text(`${KEEP_ROW}${fa ? "💳 افزایش موجودی" : "💳 Add funds"}`, "wallet:add");
  }
  if (hasDiscount) {
    keyboard.text(fa ? "🗑 حذف کد تخفیف" : "🗑 Remove discount code", "buy:discount:remove");
  } else {
    keyboard.text(fa ? "🎟 ثبت کد تخفیف" : "🎟 Enter discount code", "buy:discount:apply");
  }
  return keyboard
    .row()
    .text(`${KEEP_ROW}${fa ? "🔙 بازگشت" : "🔙 Back"}`, "buy:back")
    .text(quit(language), "buy:cancel");
}

/**
 * «سرویس‌های من»: service buttons in their own two-column grid (an odd last one stays alone),
 * then a separate bottom row that only holds buy | main menu.
 */
export function servicesKeyboard(
  rows: Array<{
    id: string;
    code: string;
    location: string;
    flag: string;
    status: string;
  }>,
  language: Language,
) {
  const mainMenu = language === "fa" ? "🔙 منوی اصلی" : "🔙 Main menu";
  if (rows.length === 0) {
    return new InlineKeyboard()
      .text(KEEP_ROW + messages[language].menuBuy, "menu:buy")
      .text(messages[language].menuGuide, "menu:guide")
      .row()
      .text(KEEP_ROW + mainMenu, "menu:home");
  }
  const keyboard = new InlineKeyboard();
  rows.forEach((service, index) => {
    const dot = service.status === "active" ? "🟢" : "🔴";
    // Each service row is marked so the bot-wide re-flow never pulls another button into it.
    keyboard.text(
      `${index % 2 === 0 ? KEEP_ROW : ""}${dot} ${service.code} ${service.flag}`,
      `service:view:${service.id}`,
    );
    if (index % 2 === 1) {
      keyboard.row();
    }
  });
  if (rows.length % 2 === 1) {
    keyboard.row();
  }
  return keyboard
    .text(KEEP_ROW + messages[language].menuBuy, "menu:buy")
    .text(mainMenu, "menu:home");
}

export function serviceKeyboard(language: Language, serviceId: string, canRenew = true) {
  const fa = language === "fa";
  return new InlineKeyboard()
    .text(fa ? "🔐 دریافت کانفیگ" : "🔐 Get configuration", `service:config:${serviceId}`)
    .text(fa ? "📱 QR کد" : "📱 QR code", `service:qr:${serviceId}`)
    .row()
    .text(fa ? "📊 مصرف سرویس" : "📊 Service usage", `service:usage:${serviceId}`)
    .text(
      canRenew ? (fa ? "🔄 تمدید سرویس" : "🔄 Renew service") : fa ? "↩️ بازگشت" : "↩️ Back",
      canRenew ? `service:renew:${serviceId}` : "menu:services",
    )
    .row()
    .text(messages[language].back, "menu:services");
}

export function renewalDurationKeyboard(language: Language) {
  const days = [30, 60, 90, 180];
  const keyboard = new InlineKeyboard();
  for (const [index, duration] of days.entries()) {
    keyboard.text(
      `${new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(duration)} ${language === "fa" ? "روز" : "days"}`,
      `renew:days:${duration}`,
    );
    if (index % 2 === 1) keyboard.row();
  }
  return keyboard
    .row()
    .text(messages[language].back, "renew:back")
    .text(messages[language].cancel, "renew:cancel");
}

export function renewalReviewKeyboard(language: Language, hasDiscount = false) {
  const keyboard = new InlineKeyboard().text(messages[language].confirm, "renew:confirm").row();
  discountButton(keyboard, language, hasDiscount, "renew");
  return keyboard
    .text(messages[language].back, "renew:back")
    .text(messages[language].cancel, "renew:cancel");
}
export function purchaseSuccessKeyboard(language: Language, serviceId: string) {
  const fa = language === "fa";
  return new InlineKeyboard()
    .text(fa ? "🔐 دریافت کانفیگ" : "🔐 Get configuration", `service:config:${serviceId}`)
    .text(fa ? "📱 QR کد" : "📱 QR code", `service:qr:${serviceId}`)
    .row()
    .text(fa ? "📦 سرویس‌های من" : "📦 My services", "menu:services")
    .text(fa ? "🏠 منوی اصلی" : "🏠 Main menu", "menu:home");
}

export function walletKeyboard(language: Language) {
  const fa = language === "fa";
  return new InlineKeyboard()
    .text(KEEP_ROW + (fa ? "➕ افزایش موجودی" : "➕ Add funds"), "wallet:add")
    .text(fa ? "📜 تاریخچه تراکنش‌ها" : "📜 Transaction history", "wallet:transactions")
    .row()
    .text(KEEP_ROW + messages[language].menuBuy, "menu:buy")
    .text(fa ? "🔙 منوی اصلی" : "🔙 Main menu", "menu:home");
}

export function supportKeyboard(language: Language, activeTickets = 0) {
  const fa = language === "fa";
  return new InlineKeyboard()
    .text(fa ? "🔌 مشکل اتصال" : "🔌 Connection", "support:subject:connection")
    .text(fa ? "📦 مشکل سرویس" : "📦 Service", "support:subject:service")
    .row()
    .text(fa ? "💳 مشکل پرداخت" : "💳 Payment", "support:subject:payment")
    .text(fa ? "🛒 مشکل خرید" : "🛒 Purchase", "support:subject:purchase")
    .row()
    .text(fa ? "❓ سایر موارد" : "❓ Other", "support:subject:other")
    .text(
      (fa ? "📋 درخواست‌های من" : "📋 My requests") +
        (activeTickets > 0
          ? ` (${new Intl.NumberFormat(fa ? "fa-IR" : "en-US").format(activeTickets)})`
          : ""),
      "menu:tickets",
    )
    .row()
    .text(fa ? "↩️ بازگشت" : "↩️ Back", "menu:home")
    .text(fa ? "🏠 منوی اصلی" : "🏠 Main menu", "menu:home");
}

export function settingsKeyboard(language: Language) {
  const fa = language === "fa";
  return new InlineKeyboard()
    .text(fa ? "🌐 تغییر زبان" : "🌐 Change language", "settings:language")
    .row()
    .text(fa ? "🔔 اعلان سرویس" : "🔔 Service alerts", "settings:toggle:service")
    .text(fa ? "💳 اعلان پرداخت" : "💳 Payment alerts", "settings:toggle:payment")
    .row()
    .text(fa ? "📅 اعلان انقضا" : "📅 Expiry alerts", "settings:toggle:expiry")
    .row()
    .text(messages[language].back, "menu:home");
}

export function ticketSubjectsKeyboard(language: Language) {
  const fa = language === "fa";
  return new InlineKeyboard()
    .text(fa ? "🔌 مشکل اتصال" : "🔌 Connection issue", "support:subject:connection")
    .text(fa ? "📦 مشکل سرویس" : "📦 Service issue", "support:subject:service")
    .row()
    .text(fa ? "💳 مشکل پرداخت" : "💳 Payment issue", "support:subject:payment")
    .text(fa ? "🛒 مشکل خرید" : "🛒 Purchase issue", "support:subject:purchase")
    .row()
    .text(fa ? "❓ سایر موارد" : "❓ Other", "support:subject:other")
    .row()
    .text(messages[language].back, "menu:support");
}

/** Cancel-only keyboard for the discount code prompt; returns to the review screen. */
export function discountPromptKeyboard(language: Language, prefix: "buy" | "renew") {
  return new InlineKeyboard().text(messages[language].cancel, `${prefix}:discount:cancel`);
}

const trialHome = (fa: boolean) => (fa ? "🏠 منوی اصلی" : "🏠 Main menu");
const trialBack = (fa: boolean) => (fa ? "↩️ بازگشت" : "↩️ Back");

/** Step 1 of the free test: confirm or cancel, side by side. */
export function trialIntroKeyboard(language: Language) {
  const t = messages[language];
  return new InlineKeyboard()
    .text(t.trialConfirm, "trial:confirm")
    .text(t.trialCancel, "trial:cancel");
}

/** Step 2 of the free test: suggested names on the bottom keyboard. */
export function trialNameKeyboard(language: Language, firstName: string) {
  const name = firstName.trim().slice(0, 32) || "ApexNet";
  return new Keyboard()
    .text(`👤 ${name}`)
    .text("⚡ ApexNet Test")
    .row()
    .text(messages[language].trialNameBack)
    .resized();
}

export function trialSuccessKeyboard(language: Language) {
  const fa = language === "fa";
  return new InlineKeyboard()
    .text(KEEP_ROW + (fa ? "📦 سرویس‌های من" : "📦 My services"), "menu:services")
    .row()
    .text(KEEP_ROW + (fa ? "🛒 خرید سرویس" : "🛒 Buy service"), "menu:buy")
    .text(messages[language].menuGuide, "menu:guide");
}

/** Free test disabled or already used: buy | support, then main menu. */
export function trialUnavailableKeyboard(language: Language) {
  const fa = language === "fa";
  return new InlineKeyboard()
    .text(KEEP_ROW + (fa ? "🛒 خرید سرویس" : "🛒 Buy service"), "menu:buy")
    .text(messages[language].menuSupport, "menu:support")
    .row()
    .text(KEEP_ROW + (fa ? "🔙 منوی اصلی" : "🔙 Main menu"), "menu:home");
}

export const trialAlreadyUsedKeyboard = trialUnavailableKeyboard;

/** Trial may already be consumed on failure, so no retry button. */
export function trialFailedKeyboard(language: Language) {
  const fa = language === "fa";
  return new InlineKeyboard()
    .text(messages[language].menuSupport, "menu:support")
    .row()
    .text(trialBack(fa), "menu:home")
    .text(trialHome(fa), "menu:home");
}
