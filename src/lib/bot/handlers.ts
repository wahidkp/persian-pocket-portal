import { installAnswerOnce, setAckPlan, adminAckPlan } from "./callback-ack";
import { GrammyError, InlineKeyboard, InputFile, Keyboard, type Bot, type Context } from "grammy";
import { logger } from "./logger";
import type { Language } from "./messages";
import {
  formatCount,
  formatDate,
  formatGigabytes,
  formatToman,
  formatUsageProgress,
  messages,
} from "./messages";
import { usageErrorPage, usagePage, usageUpToDateToast } from "./usage";
import {
  backKeyboard,
  durationKeyboard,
  languageKeyboard,
  mainKeyboard,
  accountKeyboard,
  menuActionFromLabel,
  trialIntroKeyboard,
  trialNameKeyboard,
  trialSuccessKeyboard,
  trialAlreadyUsedKeyboard,
  trialUnavailableKeyboard,
  trialFailedKeyboard,
  purchaseSuccessKeyboard,
  reviewKeyboard,
  discountPromptKeyboard,
  renewalDurationKeyboard,
  renewalReviewKeyboard,
  serverKeyboard,
  serviceKeyboard,
  servicesKeyboard,
  settingsKeyboard,
  supportKeyboard,
  ticketSubjectsKeyboard,
  volumeKeyboard,
  customVolumeKeyboard,
  walletKeyboard,
  appsKeyboard,
  buyUnavailableKeyboard,
  guideKeyboard,
} from "./keyboards";
import {
  countReferrals,
  countUserOpenTickets,
  createSupportTicket,
  deletePurchaseDraft,
  deleteServer,
  getAdminDashboard,
  getOrCreateUser,
  userAcceptedTerms,
  acceptTerms,
  getOwnedService,
  getPurchaseDraft,
  validateDiscountCode,
  type DiscountValidation,
  getServer,
  getUser,
  getUserById,
  getUserTransactions,
  getWalletSummary,
  latestOpenTickets,
  listAdminServers,
  listSellableServers,
  listUserServices,
  listUserTickets,
  markExpiredServices,
  resolveSupportTicket,
  setChatState,
  setLanguage,
  setPurchaseDraft,
  setServerHealth,
  setServiceUsage,
  toggleNotification,
  updateServerAvailability,
  getTrialSettings,
  userHasUsedTrial,
} from "./repository";
import {
  PurchaseError,
  completePurchase,
  completeRenewal,
  failAndRefundPurchase,
  failAndRefundRenewal,
  quotePrice,
  reservePurchase,
  reserveRenewal,
  reserveTrial,
  completeTrial,
  failAndRevertTrial,
} from "./purchase";
import { ThreeXUIClient, clientDisplayName, sanitizeTelegramId } from "./three-x-ui";
import { adminDb } from "./db.server";
import { createSubscriptionQr } from "./subscription";
import { handleCardPayCallback, handleCardPayPhoto, handleCardPayText } from "./card-payments";
import { forcedUsageGuard, forcedAdminText } from "./forced";
import {
  ACCESS_DENIED,
  adminTelegramIds,
  adminLabelTarget,
  openAdminPanel,
  handleAdminPanelCallback,
  handleAdminText,
  handleAdminPhoto,
  isAdminId,
  subscriptionQrCaption,
  notifyAdminsNewTicket,
  handleTicketUserCallback,
  handleTicketFollowupText,
} from "./admin";
import { sendThankYouIfEnabled } from "./thank-you";
import {
  getReferralSettings,
  handleReferralCallback,
  notifyReferralJoinReward,
  referralScreen,
} from "./referrals";
import {
  directSupportActive,
  getAnnouncementChannelUrl,
  getSupportContact,
  supportContactKeyboard,
  supportContactText,
  supportUnavailableKeyboard,
  supportUnavailableText,
} from "./support-contact";
import {
  supportHomeText,
  supportList,
  supportListKeyboard,
  supportCreated,
  supportSavedKeyboard,
  supportPrompt,
  supportCancel,
  supportValidation,
  validSupportDescription,
} from "./support";
import { resetRenewalFlags, setServiceAlertsMuted } from "./sched-flags";
import { mutedMessage, unmutedText } from "./sched-pure";
import {
  activeAdminIds,
  adminLanguage,
  adminPanelOpen,
  adminRequirement,
  requireAdmin,
  setAdminPanelOpen,
} from "./admin-permissions";
import { handleAdminsInput } from "./admin-management";
import { COMMAND_ACTIONS } from "./commands";
import { blockedNoticeKb, blockedNoticeText } from "./admin-user-screens";

/** A blocked customer gets this for every message and button except Support. */
async function replyBlocked(ctx: Context): Promise<void> {
  await ctx.reply(blockedNoticeText(String(ctx.from?.id ?? "")), {
    parse_mode: "HTML",
    reply_markup: blockedNoticeKb(),
  });
}

const escapeHtml = (v: string) =>
  v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Sends exactly the stored subscription_link and subscription_qr — nothing rebuilt. */
async function deliverConfig(
  ctx: Context,
  link: string | null,
  qrBase64: string | null,
  language: string,
): Promise<void> {
  const fa = language === "fa";
  if (!link || !qrBase64) {
    await ctx.reply(
      fa
        ? "⚠️ لینک اشتراک این سرویس ثبت نشده است. لطفاً با پشتیبانی تماس بگیرید."
        : "⚠️ This service has no stored subscription link. Please contact support.",
    );
    return;
  }
  const lines = [
    `<b>${fa ? "🔗 لینک اشتراک سرویس" : "🔗 Subscription link"}</b>`,
    "",
    `<code>${escapeHtml(link)}</code>`,
    "",
    fa
      ? "💡 برای کپی، روی لینک بزنید و در برنامه به‌عنوان Subscription\u200F اضافه کنید."
      : "💡 Tap to copy and add it as a Subscription in your app.",
  ];
  await ctx.reply(lines.join("\n"), {
    parse_mode: "HTML",
    link_preview_options: { is_disabled: true },
  });
  await ctx.replyWithPhoto(new InputFile(Buffer.from(qrBase64, "base64"), "apexnet-sub-qr.gif"), {
    caption: subscriptionQrCaption(fa),
    parse_mode: "HTML",
  });
}

async function isAdmin(telegramId: number): Promise<boolean> {
  return isAdminId(telegramId);
}

async function show(
  ctx: Context,
  text: string,
  keyboard?: InlineKeyboard | Keyboard,
  html = false,
): Promise<void> {
  const options = html ? { parse_mode: "HTML" as const } : {};
  const message = ctx.callbackQuery?.message;
  if (keyboard instanceof Keyboard) {
    // Reply keyboards cannot be attached by editing; replace the inline page.
    if (message && "message_id" in message) {
      await ctx.api.deleteMessage(message.chat.id, message.message_id).catch(() => undefined);
    }
    await ctx.reply(text, { ...options, reply_markup: keyboard });
    return;
  }
  if (message && "message_id" in message) {
    try {
      await ctx.api.editMessageText(message.chat.id, message.message_id, text, {
        ...options,
        ...(keyboard ? { reply_markup: keyboard } : {}),
      });
      return;
    } catch (error) {
      if (
        error instanceof Error &&
        error.message.toLowerCase().includes("message is not modified")
      ) {
        return;
      }
    }
  }
  await ctx.reply(text, { ...options, ...(keyboard ? { reply_markup: keyboard } : {}) });
}

function showHtml(ctx: Context, text: string, keyboard?: InlineKeyboard | Keyboard): Promise<void> {
  return show(ctx, text, keyboard, true);
}

function languageOf(value: string | undefined): Language {
  return value === "en" ? "en" : "fa";
}

function serviceStatus(status: string, language: Language): string {
  const values: Record<string, Record<Language, string>> = {
    active: { fa: "فعال", en: "Active" },
    pending: { fa: "در انتظار", en: "Pending" },
    provisioning: { fa: "در حال ایجاد", en: "Provisioning" },
    failed: { fa: "ناموفق", en: "Failed" },
    cancelled: { fa: "لغوشده", en: "Cancelled" },
    expired: { fa: "منقضی", en: "Expired" },
    open: { fa: "باز", en: "Open" },
    in_progress: { fa: "در حال بررسی", en: "In progress" },
    waiting_user: { fa: "در انتظار پاسخ شما", en: "Waiting for you" },
    resolved: { fa: "رسیدگی‌شده", en: "Resolved" },
    closed: { fa: "بسته", en: "Closed" },
  };
  return values[status]?.[language] ?? status;
}

function transactionType(type: string, language: Language): string {
  const values: Record<string, Record<Language, string>> = {
    deposit: { fa: "افزایش موجودی", en: "Deposit" },
    service_purchase: { fa: "خرید سرویس", en: "Service purchase" },
    service_renewal: { fa: "تمدید سرویس", en: "Service renewal" },
    refund: { fa: "بازگشت وجه", en: "Refund" },
    adjustment: { fa: "اصلاح موجودی", en: "Balance adjustment" },
    referral_reward: { fa: "پاداش دعوت", en: "Referral reward" },
  };
  return values[type]?.[language] ?? type;
}

const RLM = "\u200F";
const TERMS_TEXT = [
  `<b>${RLM}📜 قوانین و مقررات ApexNet</b>`,
  "",
  `${RLM}سلام 👋 به ApexNet خوش آمدید.`,
  "",
  `${RLM}لطفاً پیش از شروع، موارد زیر را مطالعه کنید:`,
  "",
  `${RLM}۱. مسئولیت نحوه استفاده از سرویس بر عهده کاربر است.`,
  "",
  `${RLM}۲. استفاده هم‌زمان بیش از حد مجاز، باعث مسدود شدن خودکار سرویس می‌شود.`,
  "",
  `${RLM}۳. بازگشت وجه تا ۲۴ ساعت پس از خرید و فقط در صورت وجود مشکل فنی قابل بررسی است.`,
  "",
  `${RLM}💡 با ادامه، تأیید می‌کنید که قوانین را مطالعه کرده و پذیرفته‌اید.`,
].join("\n");

/** Telegram cannot combine keyboard removal and inline buttons in one request. */
async function sendWithoutBottomKeyboard(
  ctx: Context,
  text: string,
  markup: InlineKeyboard,
): Promise<void> {
  try {
    const cleanup = await ctx.reply(`${RLM}⏳`, { reply_markup: { remove_keyboard: true } });
    await ctx.api.deleteMessage(cleanup.chat.id, cleanup.message_id).catch(() => undefined);
  } catch (error) {
    logger.warn(
      { err: error, operation: "onboarding_keyboard_cleanup" },
      "Could not remove old reply keyboard",
    );
  }
  await ctx.reply(text, {
    parse_mode: "HTML",
    link_preview_options: { is_disabled: true },
    reply_markup: markup,
  });
}

async function sendTerms(ctx: Context): Promise<void> {
  const markup = new InlineKeyboard().text("✅ قوانین را می‌پذیرم", "terms:accept");
  if (ctx.callbackQuery?.message) {
    const message = ctx.callbackQuery.message;
    if (
      "text" in message &&
      message.text === TERMS_TEXT.replace(/<\/?b>/g, "") &&
      JSON.stringify(message.reply_markup?.inline_keyboard) ===
        JSON.stringify(markup.inline_keyboard)
    ) {
      return;
    }
    try {
      await ctx.editMessageText(TERMS_TEXT, {
        parse_mode: "HTML",
        link_preview_options: { is_disabled: true },
        reply_markup: markup,
      });
      return;
    } catch (error) {
      if (!(error instanceof GrammyError) || error.error_code !== 400) throw error;
      if (error.description.includes("message is not modified")) return;
      // Only a definite uneditable/missing message permits a single new prompt.
      if (!/message (?:can't be edited|to edit not found)/i.test(error.description)) throw error;
    }
  }
  await sendWithoutBottomKeyboard(ctx, TERMS_TEXT, markup);
}

async function home(ctx: Context, telegramId: string): Promise<void> {
  const user = await getUser(telegramId);
  if (!user) {
    await show(ctx, messages.fa.languageTitle, languageKeyboard());
    return;
  }
  if (!(await userAcceptedTerms(user.id))) {
    await sendTerms(ctx);
    return;
  }
  const t = messages[languageOf(user.language)];
  const allServices = await listUserServices(user.id);
  const activeCount = allServices.filter(
    ({ service }) => service.status === "active" && service.expiresAt.getTime() > Date.now(),
  ).length;
  const name = [user.firstName, user.lastName].filter(Boolean).join(" ");
  const status =
    user.status === "active"
      ? user.language === "fa"
        ? "فعال"
        : "Active"
      : user.language === "fa"
        ? "مسدود"
        : "Blocked";
  const text =
    `<b>${t.welcomeTitle}</b>\n\n${t.welcomeBody}\n\n` +
    `👤 ${user.language === "fa" ? "شناسه کاربری" : "User ID"} : <code>${escapeHtml(user.telegramId)}</code>\n` +
    `💰 ${user.language === "fa" ? "موجودی حساب" : "Wallet balance"} : ${formatToman(user.balanceToman, user.language)}\n` +
    `📦 ${user.language === "fa" ? "سرویس فعال" : "Active services"} : <code>${formatCount(activeCount, languageOf(user.language))}</code>\n` +
    `🟢 ${user.language === "fa" ? "وضعیت حساب" : "Account status"} : ${status}\n\n` +
    t.welcomeNotice;
  await showHtml(ctx, text, mainKeyboard(languageOf(user.language)));
  // The customer keyboard just replaced the admin one: admin labels stop routing until /admin.
  if (await isAdminId(telegramId))
    await setAdminPanelOpen(telegramId, false).catch(() => undefined);
}

async function renderServices(ctx: Context, userId: number, language: Language) {
  await markExpiredServices();
  const rows = await listUserServices(userId);
  const t = messages[language];
  const keyboardRows = rows.map(({ service, server }) => ({
    id: service.id,
    code: service.publicId,
    location: server.location,
    flag: server.flag,
    status:
      service.status === "active" && service.expiresAt.getTime() <= Date.now()
        ? "expired"
        : service.status,
  }));
  await showHtml(
    ctx,
    rows.length
      ? `${t.servicesTitle}\n\n${t.servicesBody()}`
      : `${t.servicesTitle}\n\n${t.noServices}`,
    servicesKeyboard(keyboardRows, language),
  );
}

async function showServiceDetails(
  ctx: Context,
  owned: Awaited<ReturnType<typeof getOwnedService>> & {},
  language: Language,
): Promise<void> {
  if (!owned) return;
  const totalBytes = owned.service.volumeGb * 1024 ** 3;
  let used: string;
  let remaining: string;
  let usageProgress: string;
  try {
    const usedBytes = await new ThreeXUIClient(owned.server).getUsedBytes(
      owned.service.clientEmail,
    );
    await setServiceUsage(owned.service.id, usedBytes);
    void new ThreeXUIClient(owned.server).syncClientName(
      owned.service.clientEmail,
      owned.service.clientUuid,
      clientDisplayName(
        owned.service.publicId,
        owned.service.volumeGb,
        owned.service.expiresAt.getTime(),
        ctx.from?.id ?? "",
      ),
    );
    used = formatGigabytes(Number((usedBytes / 1024 ** 3).toFixed(2)), language);
    remaining = formatGigabytes(
      Number((Math.max(0, totalBytes - usedBytes) / 1024 ** 3).toFixed(2)),
      language,
    );
    usageProgress = formatUsageProgress(usedBytes, totalBytes, language);
  } catch (error) {
    logger.warn(
      {
        err: error,
        serviceId: owned.service.id,
        serverId: owned.server.id,
        operation: "service_details_usage",
      },
      "Live service usage was unavailable while opening service details",
    );
    used = language === "fa" ? "قابل دریافت نیست" : "Unavailable";
    remaining = language === "fa" ? "قابل دریافت نیست" : "Unavailable";
    usageProgress =
      language === "fa" ? "📈 میزان مصرف:\n░░░░░░░░░░ نامشخص" : "📈 Usage:\n░░░░░░░░░░ Unavailable";
  }
  const expiresAt = owned.service.expiresAt;
  const daysLeft = Math.max(
    0,
    Math.ceil((expiresAt.getTime() - Date.now()) / (24 * 60 * 60 * 1000)),
  );
  const daysText = `${new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(daysLeft)} ${language === "fa" ? "روز" : "days"}`;
  const status =
    owned.service.status === "active" && expiresAt.getTime() <= Date.now()
      ? "expired"
      : owned.service.status;
  await show(
    ctx,
    messages[language].serviceDetails(
      `${owned.server.location} ${owned.server.flag}`,
      formatGigabytes(owned.service.volumeGb, language),
      used,
      remaining,
      usageProgress,
      formatDate(expiresAt, language),
      daysText,
      serviceStatus(status, language),
      owned.service.publicId,
    ),
    serviceKeyboard(language, owned.service.id, ["active", "expired"].includes(status)),
  );
}

async function renderWallet(ctx: Context, userId: number, language: Language) {
  const user = await getUserById(userId);
  if (!user) return;
  const summary = await getWalletSummary(userId);
  await showHtml(
    ctx,
    `<b>${messages[language].walletTitle}</b>\n\n${messages[language].walletBody(
      formatToman(user.balanceToman, language),
      formatToman(summary.referralRewards, language),
      summary.transactionCount,
      summary.purchaseCount,
    )}`,
    walletKeyboard(language),
  );
}

function supportSubject(subject: string, language: Language): string {
  const values: Record<string, Record<Language, string>> = {
    connection: { fa: "مشکل اتصال", en: "Connection issue" },
    service: { fa: "مشکل سرویس", en: "Service issue" },
    payment: { fa: "مشکل پرداخت", en: "Payment issue" },
    purchase: { fa: "مشکل خرید", en: "Purchase issue" },
    other: { fa: "سایر موارد", en: "Other" },
  };
  return values[subject]?.[language] ?? values["other"]![language];
}

async function activeDraft(ctx: Context, userId: number, language: Language) {
  const draft = await getPurchaseDraft(userId);
  if (!draft || draft.expiresAt.getTime() <= Date.now()) {
    if (draft) await deletePurchaseDraft(userId);
    await show(ctx, messages[language].expiredDraft, backKeyboard(language));
    return undefined;
  }
  return draft;
}

const NO_DISCOUNT = {
  discountCodeId: null,
  discountCode: null,
  discountAmountToman: null,
} as const;

function discountErrorText(
  language: Language,
  v:
    | Extract<DiscountValidation, { ok: false }>
    | { reason: string; minOrderToman?: number | undefined; appliesTo?: string | undefined },
  amount: number,
): string {
  const t = messages[language];
  switch (v.reason) {
    case "disabled":
      return t.discountErrorDisabled;
    case "expired":
      return t.discountErrorExpired;
    case "not_started":
      return t.discountErrorNotStarted;
    case "usage_limit_reached":
      return t.discountErrorUsageLimit;
    case "user_limit_reached":
      return t.discountErrorUserLimit;
    case "min_order_not_met":
      return t.discountErrorMinOrder(
        formatToman(v.minOrderToman ?? 0, language),
        formatToman(amount, language),
      );
    case "wrong_order_type":
      return t.discountErrorWrongOrderType(
        v.appliesTo === "renewal" ? t.orderTypeRenewal : t.orderTypePurchase,
      );
    default:
      return t.discountErrorNotFound;
  }
}

function discountLabel(v: Extract<DiscountValidation, { ok: true }>, language: Language): string {
  return v.discountCode.discountType === "percent"
    ? `${formatCount(v.discountCode.discountValue, language)}${language === "fa" ? "٪" : "%"}`
    : formatToman(v.discountAmountToman, language);
}

/** Re-checks a draft's discount against the current amount; drops it silently when no longer valid. */
async function revalidateDraftDiscount(
  userId: number,
  draft: { discountCode: string | null },
  orderType: "purchase" | "renewal",
  amount: number,
) {
  if (!draft.discountCode) return null;
  const v = await validateDiscountCode(draft.discountCode, userId, orderType, amount);
  if (!v.ok) return null;
  return v;
}

/** Location as shown in every purchase step: name then flag, e.g. «سوئد 🇸🇪». */
function locationLabel(
  server: { name: string; location: string; flag: string },
  language: Language,
): string {
  return `${language === "fa" ? server.name : server.location} ${server.flag}`;
}

async function showPurchaseReview(ctx: Context, userId: number, language: Language): Promise<void> {
  const draft = await activeDraft(ctx, userId, language);
  if (!draft || !draft.serverId || !draft.volumeGb || !draft.durationDays) {
    return;
  }
  const server = await getServer(draft.serverId);
  if (!server || !server.enabled || server.healthStatus !== "healthy") {
    await show(ctx, messages[language].noServers, backKeyboard(language));
    return;
  }
  const amount = quotePrice(server, draft.volumeGb, draft.durationDays);
  const discount = await revalidateDraftDiscount(userId, draft, "purchase", amount);
  await setPurchaseDraft(userId, {
    step: "review",
    quotedPriceToman: amount,
    ...(discount
      ? {
          discountCodeId: discount.discountCode.id,
          discountCode: discount.discountCode.code,
          discountAmountToman: discount.discountAmountToman,
        }
      : NO_DISCOUNT),
  });
  const user = await getUserById(userId);
  if (!user) return;
  const location = locationLabel(server, language);
  const payable = discount ? discount.finalAmountToman : amount;
  const ready = user.balanceToman >= payable;
  const volume = formatGigabytes(draft.volumeGb, language);
  const days = `${formatCount(draft.durationDays, language)} ${language === "fa" ? "روز" : "days"}`;
  await showHtml(
    ctx,
    discount
      ? messages[language].reviewWithDiscount(
          location,
          volume,
          days,
          formatToman(amount, language),
          discount.discountCode.code,
          discount.discountCode.discountType === "percent"
            ? `${formatToman(discount.discountAmountToman, language)} (${discountLabel(discount, language)})`
            : formatToman(discount.discountAmountToman, language),
          formatToman(discount.finalAmountToman, language),
          formatToman(user.balanceToman, language),
          ready,
        )
      : messages[language].review(
          location,
          volume,
          days,
          formatToman(amount, language),
          formatToman(user.balanceToman, language),
          ready,
        ),
    reviewKeyboard(language, !!discount, ready),
  );
}

async function showRenewalReview(ctx: Context, userId: number, language: Language): Promise<void> {
  const draft = await getPurchaseDraft(userId);
  if (
    !draft ||
    draft.expiresAt.getTime() <= Date.now() ||
    draft.step !== "renew:review" ||
    !draft.serviceId ||
    !draft.durationDays
  ) {
    await show(ctx, messages[language].expiredDraft, backKeyboard(language, "menu:services"));
    return;
  }
  const owned = await getOwnedService(userId, draft.serviceId);
  const user = await getUserById(userId);
  if (!owned || !user) {
    await show(ctx, messages[language].genericError, backKeyboard(language, "menu:services"));
    return;
  }
  const amount = quotePrice(owned.server, owned.service.volumeGb, draft.durationDays);
  const discount = await revalidateDraftDiscount(userId, draft, "renewal", amount);
  await setPurchaseDraft(userId, {
    step: "renew:review",
    quotedPriceToman: amount,
    ...(discount
      ? {
          discountCodeId: discount.discountCode.id,
          discountCode: discount.discountCode.code,
          discountAmountToman: discount.discountAmountToman,
        }
      : NO_DISCOUNT),
  });
  const location = `${owned.server.location} ${owned.server.flag}`;
  const volume = formatGigabytes(owned.service.volumeGb, language);
  const days = `${draft.durationDays} ${language === "fa" ? "روز" : "days"}`;
  await show(
    ctx,
    discount
      ? messages[language].renewReviewWithDiscount(
          location,
          volume,
          days,
          formatToman(amount, language),
          discount.discountCode.code,
          discountLabel(discount, language),
          formatToman(discount.finalAmountToman, language),
          formatToman(user.balanceToman, language),
        )
      : messages[language].renewReview(
          location,
          volume,
          days,
          formatToman(amount, language),
          formatToman(user.balanceToman, language),
        ) + messages[language].reviewDiscountHint,
    renewalReviewKeyboard(language, !!discount),
  );
}

/** Shared discount callbacks for purchase ("buy") and renewal ("renew") reviews. */
async function handleDiscountCallback(
  ctx: Context,
  data: string,
  userId: number,
  language: Language,
): Promise<boolean> {
  const m = data.match(/^(buy|renew):discount:(apply|remove|cancel)$/);
  if (!m) return false;
  const prefix = m[1] as "buy" | "renew";
  const action = m[2];
  const reviewStep = prefix === "buy" ? "review" : "renew:review";
  const draft = await getPurchaseDraft(userId);
  if (!draft || draft.expiresAt.getTime() <= Date.now() || draft.step !== reviewStep) {
    await setChatState(userId, null);
    await show(
      ctx,
      messages[language].expiredDraft,
      backKeyboard(language, prefix === "buy" ? "menu:home" : "menu:services"),
    );
    return true;
  }
  const review = () =>
    prefix === "buy"
      ? showPurchaseReview(ctx, userId, language)
      : showRenewalReview(ctx, userId, language);
  if (action === "apply") {
    await setChatState(userId, `discount:${prefix}`);
    await show(
      ctx,
      messages[language].discountPromptTitle,
      discountPromptKeyboard(language, prefix),
    );
    return true;
  }
  await setChatState(userId, null);
  if (action === "remove") {
    await setPurchaseDraft(userId, { step: reviewStep, ...NO_DISCOUNT });
    await ctx.reply(messages[language].discountRemoved);
  }
  await review();
  return true;
}

/** Free-text discount code entry (chat state "discount:buy" / "discount:renew"). */
async function handleDiscountText(
  ctx: Context,
  userId: number,
  language: Language,
  chatState: string,
  text: string,
): Promise<void> {
  const prefix = chatState === "discount:renew" ? "renew" : "buy";
  const reviewStep = prefix === "buy" ? "review" : "renew:review";
  const draft = await getPurchaseDraft(userId);
  if (
    !draft ||
    draft.expiresAt.getTime() <= Date.now() ||
    draft.step !== reviewStep ||
    !draft.quotedPriceToman
  ) {
    await setChatState(userId, null);
    await ctx.reply(messages[language].expiredDraft);
    return;
  }
  const code = text.trim().toUpperCase().replace(/\s+/g, "");
  const amount = draft.quotedPriceToman;
  const v =
    code.length > 0 && code.length <= 32
      ? await validateDiscountCode(code, userId, prefix === "buy" ? "purchase" : "renewal", amount)
      : ({ ok: false, reason: "not_found" } as const);
  if (!v.ok) {
    await ctx.reply(discountErrorText(language, v, amount), {
      reply_markup: discountPromptKeyboard(language, prefix),
    });
    return;
  }
  await setChatState(userId, null);
  await setPurchaseDraft(userId, {
    step: reviewStep,
    discountCodeId: v.discountCode.id,
    discountCode: v.discountCode.code,
    discountAmountToman: v.discountAmountToman,
  });
  await ctx.reply(
    messages[language].discountApplied(
      v.discountCode.code,
      discountLabel(v, language),
      formatToman(v.finalAmountToman, language),
    ),
    { parse_mode: "HTML" },
  );
  if (prefix === "buy") await showPurchaseReview(ctx, userId, language);
  else await showRenewalReview(ctx, userId, language);
}

/** Free-text custom volume entry (chat state "buy:volume:custom"); accepts Persian/Arabic digits. */
async function handleCustomVolumeText(
  ctx: Context,
  userId: number,
  language: Language,
  text: string,
): Promise<void> {
  const draft = await getPurchaseDraft(userId);
  if (!draft || draft.expiresAt.getTime() <= Date.now() || draft.step !== "volume") {
    await setChatState(userId, null);
    await ctx.reply(messages[language].expiredDraft);
    return;
  }
  const latin = text
    .trim()
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/\s*(gb|گیگابایت|گیگ)\s*$/i, "");
  const volume = /^\d{1,2}$/.test(latin) ? Number(latin) : NaN;
  if (!Number.isInteger(volume) || volume < 1 || volume > 50) {
    await showHtml(ctx, messages[language].customVolumeInvalid, customVolumeKeyboard(language));
    return;
  }
  await setChatState(userId, null);
  await setPurchaseDraft(userId, {
    step: "days",
    volumeGb: volume,
    durationDays: null,
    quotedPriceToman: null,
  });
  const server = draft.serverId ? await getServer(draft.serverId) : undefined;
  await ctx.reply(
    messages[language].chooseDuration(
      server ? locationLabel(server, language) : "—",
      formatGigabytes(volume, language),
    ),
    { parse_mode: "HTML", reply_markup: durationKeyboard(language) },
  );
}

async function startPurchase(ctx: Context, userId: number, language: Language): Promise<void> {
  const servers = await listSellableServers();
  if (servers.length === 0) {
    await deletePurchaseDraft(userId);
    await showHtml(ctx, messages[language].buyUnavailable, buyUnavailableKeyboard(language));
    return;
  }
  await setChatState(userId, null);
  await setPurchaseDraft(userId, {
    step: "location",
    serverId: null,
    volumeGb: null,
    durationDays: null,
    quotedPriceToman: null,
    ...NO_DISCOUNT,
  });
  await showHtml(ctx, messages[language].chooseServer, serverKeyboard(servers, language));
}

/** Entry checks shared by every free-test step; shows the matching notice and returns null when not eligible. */
async function trialEligibility(ctx: Context, userId: number, language: Language) {
  const settings = await getTrialSettings();
  if (!settings.enabled) {
    await showHtml(ctx, messages[language].trialDisabled, trialUnavailableKeyboard(language));
    return null;
  }
  if (await userHasUsedTrial(userId)) {
    await showHtml(ctx, messages[language].trialAlreadyUsed, trialAlreadyUsedKeyboard(language));
    return null;
  }
  const server = settings.serverId ? await getServer(settings.serverId) : undefined;
  if (!server || !server.enabled) {
    await showHtml(
      ctx,
      messages[language].trialServerUnavailable,
      trialUnavailableKeyboard(language),
    );
    return null;
  }
  return { settings, server };
}

async function showTrialIntro(ctx: Context, userId: number, language: Language): Promise<void> {
  const eligible = await trialEligibility(ctx, userId, language);
  if (!eligible) return;
  await showHtml(
    ctx,
    messages[language].trialIntro(
      formatGigabytes(eligible.settings.volumeGb, language),
      `${formatCount(eligible.settings.durationDays, language)} ${language === "fa" ? "روز" : "day(s)"}`,
    ),
    trialIntroKeyboard(language),
  );
}

export const TRIAL_NAME_STATE = "trial:name";
const TRIAL_NAME_MAX = 32;

/** Strips the suggestion-button emoji and trims the chosen free-test service name. */
export function cleanTrialServiceName(text: string): string {
  return text
    .replace(/^(?:👤|⚡)\uFE0F?\s*/u, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, TRIAL_NAME_MAX)
    .trim();
}

/** Step 2: ask for the service name with the suggestion keyboard. */
async function askTrialName(ctx: Context, userId: number, language: Language): Promise<void> {
  const eligible = await trialEligibility(ctx, userId, language);
  if (!eligible) return;
  await setChatState(userId, TRIAL_NAME_STATE);
  await show(
    ctx,
    messages[language].trialNamePrompt,
    trialNameKeyboard(language, ctx.from?.first_name ?? ""),
    true,
  );
}

/** Step 3: a typed or suggested name arrived. */
async function handleTrialNameText(
  ctx: Context,
  userId: number,
  telegramId: string,
  language: Language,
  text: string,
): Promise<void> {
  const t = messages[language];
  if (text === messages.fa.trialNameBack || text === messages.en.trialNameBack) {
    await setChatState(userId, null);
    await home(ctx, telegramId);
    return;
  }
  const name = cleanTrialServiceName(text);
  if (!name) {
    await ctx.reply(t.trialNamePrompt, { parse_mode: "HTML" });
    return;
  }
  await setChatState(userId, null);
  await claimTrial(ctx, userId, language, name);
}

async function claimTrial(
  ctx: Context,
  userId: number,
  language: Language,
  serviceName: string,
): Promise<void> {
  const t = messages[language];
  // Restores the main menu keyboard before anything can fail.
  await ctx.reply(t.trialProvisioning, { reply_markup: mainKeyboard(language) });
  const settings = await getTrialSettings();
  const server = settings.serverId ? await getServer(settings.serverId) : undefined;
  if (server) {
    const probe = new ThreeXUIClient(server);
    let healthy = false;
    try {
      healthy = await probe.testConnection();
    } catch {
      healthy = false;
    }
    await setServerHealth(server.id, healthy ? "healthy" : "unavailable");
  }

  let reservation;
  try {
    reservation = await reserveTrial(userId);
  } catch (error) {
    if (error instanceof PurchaseError) {
      const map: Record<string, string> = {
        trial_already_used: t.trialAlreadyUsed,
        trial_disabled: t.trialDisabled,
        server_unavailable: t.trialServerUnavailable,
      };
      const text = map[error.code];
      if (text) {
        await ctx.reply(text, {
          parse_mode: "HTML",
          reply_markup: trialUnavailableKeyboard(language),
        });
        return;
      }
    }
    throw error;
  }

  const xui = new ThreeXUIClient(reservation.server);
  try {
    const telegramUserId = sanitizeTelegramId(ctx.from?.id);
    const provisioned = await xui.provision({
      userId,
      serviceId: reservation.serviceId,
      clientUuid: reservation.clientUuid,
      volumeGb: reservation.volumeGb,
      durationDays: reservation.durationDays,
      clientEmail: reservation.clientEmail,
      telegramUserId,
    });
    const subscriptionQr = createSubscriptionQr(provisioned.subscriptionLink);
    const { error: subSaveError } = await adminDb()
      .from("apexnet_services")
      .update({
        telegram_user_id: telegramUserId,
        sub_id: provisioned.subId,
        subscription_link: provisioned.subscriptionLink,
        subscription_qr: subscriptionQr,
        display_name: serviceName,
      })
      .eq("id", reservation.serviceId);
    if (subSaveError) throw new Error(`Saving subscription failed: ${subSaveError.message}`);
    await completeTrial(reservation, provisioned.subscriptionLink);

    // The config link is never sent here; the customer reads it from «سرویس‌های من».
    await ctx.reply(
      t.trialSucceeded(
        serviceName,
        formatGigabytes(reservation.volumeGb, language),
        `${formatCount(reservation.durationDays, language)} ${language === "fa" ? "روز" : "day(s)"}`,
        `${reservation.server.location} ${reservation.server.flag}`,
      ),
      { reply_markup: trialSuccessKeyboard(language), parse_mode: "HTML" },
    );
    logger.info(
      {
        userId,
        serviceId: reservation.serviceId,
        operation: "trial_provisioning",
        status: "active",
      },
      "Trial provisioned",
    );
  } catch (error) {
    let clientRemoved = false;
    try {
      clientRemoved = await xui.deleteClientIfPresent(
        reservation.clientEmail,
        reservation.clientUuid,
      );
    } catch {
      clientRemoved = false;
    }
    if (clientRemoved) {
      try {
        await failAndRevertTrial(
          reservation,
          error instanceof PurchaseError ? error.code : "provisioning_failed",
        );
      } catch (revertError) {
        logger.error(
          { err: revertError, userId, serviceId: reservation.serviceId, operation: "trial_revert" },
          "Trial revert failed",
        );
      }
    }
    logger.error(
      {
        err: error,
        errorMessage: error instanceof Error ? error.message : String(error),
        userId,
        serviceId: reservation.serviceId,
        operation: "trial_provisioning",
        status: "failed",
      },
      "Trial provisioning failed",
    );
    await ctx.reply(t.trialCreateFailed, {
      parse_mode: "HTML",
      reply_markup: trialFailedKeyboard(language),
    });
  }
}

async function handlePurchaseCallback(
  ctx: Context,
  callbackData: string,
  userId: number,
  language: Language,
): Promise<boolean> {
  if (await handleDiscountCallback(ctx, callbackData, userId, language)) return true;
  if (callbackData === "buy:recheck") {
    // Answers its own callback: a toast while nothing is for sale, otherwise step 1.
    if ((await listSellableServers()).length === 0) {
      await ctx
        .answerCallbackQuery({ text: messages[language].buyStillUnavailable })
        .catch(() => undefined);
      return true;
    }
    await ctx.answerCallbackQuery().catch(() => undefined);
    await startPurchase(ctx, userId, language);
    return true;
  }
  if (callbackData === "buy:cancel") {
    const draft = await getPurchaseDraft(userId);
    if (draft?.step === "processing") {
      await show(ctx, messages[language].provisioning, backKeyboard(language, "menu:services"));
      return true;
    }
    await deletePurchaseDraft(userId);
    await setChatState(userId, null);
    // home() removes the step message and sends the main menu with its keyboard.
    await home(ctx, String(ctx.from?.id ?? ""));
    return true;
  }

  if (callbackData === "buy:back") {
    const draft = await activeDraft(ctx, userId, language);
    if (!draft) return true;
    if (draft.step === "review") {
      await setPurchaseDraft(userId, { step: "days" });
      const server = draft.serverId ? await getServer(draft.serverId) : undefined;
      await showHtml(
        ctx,
        messages[language].chooseDuration(
          server ? locationLabel(server, language) : "—",
          formatGigabytes(draft.volumeGb ?? 0, language),
        ),
        durationKeyboard(language),
      );
    } else if (draft.step === "days") {
      await setPurchaseDraft(userId, { step: "volume", durationDays: null });
      const server = draft.serverId ? await getServer(draft.serverId) : undefined;
      await showHtml(
        ctx,
        messages[language].chooseVolume(server ? locationLabel(server, language) : "—"),
        volumeKeyboard(language),
      );
    } else if (draft.step === "volume") {
      await setPurchaseDraft(userId, {
        step: "location",
        serverId: null,
        volumeGb: null,
        durationDays: null,
      });
      const servers = await listSellableServers();
      await showHtml(
        ctx,
        servers.length ? messages[language].chooseServer : messages[language].buyUnavailable,
        servers.length ? serverKeyboard(servers, language) : buyUnavailableKeyboard(language),
      );
    } else {
      await showHtml(ctx, messages[language].chooseServer, backKeyboard(language));
    }
    return true;
  }

  const edit = callbackData.match(/^buy:edit:(server|volume|days)$/);
  if (edit) {
    const field = edit[1];
    if (field === "server") {
      await startPurchase(ctx, userId, language);
      return true;
    }
    const draft = await activeDraft(ctx, userId, language);
    if (!draft) return true;
    if (field === "volume") {
      await setPurchaseDraft(userId, {
        step: "volume",
        volumeGb: null,
        durationDays: null,
        quotedPriceToman: null,
      });
      const server = draft.serverId ? await getServer(draft.serverId) : undefined;
      await showHtml(
        ctx,
        messages[language].chooseVolume(server ? locationLabel(server, language) : "—"),
        volumeKeyboard(language),
      );
    } else {
      await setPurchaseDraft(userId, {
        step: "days",
        durationDays: null,
        quotedPriceToman: null,
      });
      const server = draft.serverId ? await getServer(draft.serverId) : undefined;
      await showHtml(
        ctx,
        messages[language].chooseDuration(
          server ? locationLabel(server, language) : "—",
          formatGigabytes(draft.volumeGb ?? 0, language),
        ),
        durationKeyboard(language),
      );
    }
    return true;
  }

  const serverMatch = callbackData.match(/^buy:server:([a-f\d-]{36})$/i);
  if (serverMatch) {
    const draft = await activeDraft(ctx, userId, language);
    if (!draft || draft.step !== "location") return true;
    const servers = await listSellableServers();
    const server = servers.find((item) => item.id === serverMatch[1]);
    if (!server) {
      await show(ctx, messages[language].noServers, backKeyboard(language));
      return true;
    }
    await setPurchaseDraft(userId, {
      step: "volume",
      serverId: server.id,
      volumeGb: null,
      durationDays: null,
      quotedPriceToman: null,
    });
    await showHtml(
      ctx,
      messages[language].chooseVolume(locationLabel(server, language)),
      volumeKeyboard(language),
    );
    return true;
  }

  if (callbackData === "buy:volume:custom" || callbackData === "buy:volume:cancel") {
    const draft = await activeDraft(ctx, userId, language);
    if (!draft || draft.step !== "volume") {
      await setChatState(userId, null);
      await show(ctx, messages[language].genericError, backKeyboard(language));
      return true;
    }
    const server = draft.serverId ? await getServer(draft.serverId) : undefined;
    const location = server ? locationLabel(server, language) : "—";
    if (callbackData === "buy:volume:custom") {
      await setChatState(userId, "buy:volume:custom");
      await showHtml(
        ctx,
        messages[language].customVolumePrompt(location),
        customVolumeKeyboard(language),
      );
    } else {
      await setChatState(userId, null);
      await showHtml(ctx, messages[language].chooseVolume(location), volumeKeyboard(language));
    }
    return true;
  }

  const volumeMatch = callbackData.match(/^buy:volume:(\d{1,2})$/);
  if (volumeMatch) {
    const draft = await activeDraft(ctx, userId, language);
    const volume = Number(volumeMatch[1]);
    if (
      !draft ||
      draft.step !== "volume" ||
      ![1, 5, 10, 20, 50].includes(volume) ||
      volume < 1 ||
      volume > 50
    ) {
      await show(ctx, messages[language].genericError, backKeyboard(language));
      return true;
    }
    await setChatState(userId, null);
    await setPurchaseDraft(userId, {
      step: "days",
      volumeGb: volume,
      durationDays: null,
      quotedPriceToman: null,
    });
    const server = draft.serverId ? await getServer(draft.serverId) : undefined;
    await showHtml(
      ctx,
      messages[language].chooseDuration(
        server ? locationLabel(server, language) : "—",
        formatGigabytes(volume, language),
      ),
      durationKeyboard(language),
    );
    return true;
  }

  const daysMatch = callbackData.match(/^buy:days:(30|60|90|180)$/);
  if (daysMatch) {
    const draft = await activeDraft(ctx, userId, language);
    const days = Number(daysMatch[1]);
    if (!draft || draft.step !== "days") {
      await show(ctx, messages[language].genericError, backKeyboard(language));
      return true;
    }
    await setPurchaseDraft(userId, { step: "review", durationDays: days });
    await showPurchaseReview(ctx, userId, language);
    return true;
  }

  // «trial:claim» is the button on confirmation messages sent before the name step existed.
  if (callbackData === "trial:confirm" || callbackData === "trial:claim") {
    await askTrialName(ctx, userId, language);
    return true;
  }
  if (callbackData === "trial:cancel") {
    await setChatState(userId, null);
    // home() removes the prompt and sends the main menu with its keyboard.
    await home(ctx, String(ctx.from?.id ?? ""));
    return true;
  }

  if (callbackData === "buy:confirm") {
    const draft = await activeDraft(ctx, userId, language);
    if (!draft || draft.step !== "review" || !draft.serverId) {
      await show(ctx, messages[language].genericError, backKeyboard(language));
      return true;
    }
    const server = await getServer(draft.serverId);
    if (!server || !server.enabled) {
      await show(ctx, messages[language].noServers, backKeyboard(language));
      return true;
    }

    const xui = new ThreeXUIClient(server);
    try {
      const healthy = await xui.testConnection();
      await setServerHealth(server.id, healthy ? "healthy" : "unavailable");
      if (!healthy) {
        await show(ctx, messages[language].noServers, backKeyboard(language));
        return true;
      }
    } catch (error) {
      await setServerHealth(server.id, "unavailable");
      logger.warn(
        { err: error, userId, serverId: server.id, operation: "purchase_server_check" },
        "Purchase blocked because the VPN server check failed",
      );
      await show(ctx, messages[language].noServers, backKeyboard(language));
      return true;
    }

    let reservation;
    try {
      reservation = await reservePurchase(userId, draft);
    } catch (error) {
      if (
        error instanceof PurchaseError &&
        error.code === "insufficient_balance" &&
        error.details
      ) {
        const gap = error.details.required - error.details.balance;
        const keyboard = new InlineKeyboard()
          .text(language === "fa" ? "➕ افزایش موجودی" : "➕ Add funds", "wallet:add")
          .row()
          .text(messages[language].back, "buy:back")
          .text(messages[language].cancel, "buy:cancel");
        await show(
          ctx,
          messages[language].insufficient(
            formatToman(error.details.required, language),
            formatToman(error.details.balance, language),
            formatToman(gap, language),
          ),
          keyboard,
        );
        return true;
      }
      if (error instanceof PurchaseError && error.code === "discount_invalid" && error.discount) {
        await ctx.reply(discountErrorText(language, error.discount, draft.quotedPriceToman ?? 0));
        await showPurchaseReview(ctx, userId, language);
        return true;
      }
      if (error instanceof PurchaseError && error.code === "already_processing") {
        await show(ctx, messages[language].provisioning, backKeyboard(language, "menu:services"));
        return true;
      }
      if (error instanceof PurchaseError && error.code === "server_unavailable") {
        await setServerHealth(server.id, "unavailable");
        await show(ctx, messages[language].noServers, backKeyboard(language));
        return true;
      }
      throw error;
    }

    await show(ctx, messages[language].provisioning);
    try {
      // Pure numeric Telegram id straight from the callback/message sender.
      const telegramUserId = sanitizeTelegramId(ctx.callbackQuery?.from.id ?? ctx.from?.id);
      const provisioned = await xui.provision({
        userId,
        serviceId: reservation.serviceId,
        clientUuid: reservation.clientUuid,
        volumeGb: reservation.volumeGb,
        durationDays: reservation.durationDays,
        clientEmail: reservation.clientEmail,
        telegramUserId,
      });
      const subscriptionQr = createSubscriptionQr(provisioned.subscriptionLink);
      const { error: subSaveError } = await adminDb()
        .from("apexnet_services")
        .update({
          telegram_user_id: telegramUserId,
          sub_id: provisioned.subId,
          subscription_link: provisioned.subscriptionLink,
          subscription_qr: subscriptionQr,
        })
        .eq("id", reservation.serviceId);
      if (subSaveError) throw new Error(`Saving subscription failed: ${subSaveError.message}`);
      await completePurchase(reservation, provisioned.subscriptionLink);
      await show(
        ctx,
        reservation.discountCode
          ? messages[language].purchaseSucceededWithDiscount(
              `${server.location} ${server.flag}`,
              formatGigabytes(reservation.volumeGb, language),
              `${formatCount(reservation.durationDays, language)} ${language === "fa" ? "روز" : "days"}`,
              formatToman(reservation.baseAmountToman, language),
              reservation.discountCode,
              formatToman(reservation.amountToman, language),
              reservation.publicId,
            )
          : messages[language].purchaseSucceeded(
              `${server.location} ${server.flag}`,
              formatGigabytes(reservation.volumeGb, language),
              `${formatCount(reservation.durationDays, language)} ${language === "fa" ? "روز" : "days"}`,
              formatToman(reservation.amountToman, language),
              reservation.publicId,
            ),
        purchaseSuccessKeyboard(language, reservation.serviceId),
      );
      await deliverConfig(ctx, provisioned.subscriptionLink, subscriptionQr, language);
      if (ctx.chat) await sendThankYouIfEnabled(ctx.api, ctx.chat.id);
      logger.info(
        {
          userId,
          serviceId: reservation.serviceId,
          serverId: server.id,
          paymentId: `purchase-payment:${draft.idempotencyKey}`,
          operation: "service_provisioning",
          status: "active",
        },
        "VPN service provisioned",
      );
    } catch (error) {
      let clientRemoved = false;
      try {
        clientRemoved = await xui.deleteClientIfPresent(
          reservation.clientEmail,
          reservation.clientUuid,
        );
      } catch {
        clientRemoved = false;
      }
      let refundSucceeded = false;
      if (clientRemoved) {
        try {
          await failAndRefundPurchase(
            reservation,
            error instanceof PurchaseError ? error.code : "provisioning_failed",
          );
          refundSucceeded = true;
        } catch (refundError) {
          logger.error(
            {
              err: refundError,
              userId,
              serviceId: reservation.serviceId,
              serverId: server.id,
              operation: "purchase_refund",
              status: "failed",
            },
            "Refund failed after VPN provisioning error",
          );
        }
      } else {
        logger.error(
          {
            userId,
            serviceId: reservation.serviceId,
            serverId: server.id,
            operation: "provisioning_reconciliation",
            status: "manual_review_required",
          },
          "Could not verify VPN client removal; refund was held for reconciliation",
        );
      }
      logger.error(
        {
          err: error,
          errorMessage:
            error instanceof Error
              ? `${error.message}${(error as { detail?: string }).detail ? ` | ${(error as { detail?: string }).detail}` : ""}`
              : String(error),
          userId,
          serviceId: reservation.serviceId,
          serverId: server.id,
          paymentId: `purchase-payment:${draft.idempotencyKey}`,
          operation: "service_provisioning",
          status: "failed",
        },
        "VPN service provisioning failed",
      );
      const failureText = refundSucceeded
        ? messages[language].provisioningFailed
        : language === "fa"
          ? "⚠️ ساخت سرویس ناموفق بود و بازگشت وجه نیاز به بررسی دارد. پشتیبانی را از منوی اصلی انتخاب کنید."
          : "⚠️ Service creation failed and the refund needs review. Contact support from the main menu.";
      await show(ctx, failureText, mainKeyboard(language));
    }
    return true;
  }

  return false;
}

function renewalSuccessText(
  renewal: Awaited<ReturnType<typeof reserveRenewal>>,
  language: Language,
): string {
  const location = `${renewal.server.location} ${renewal.server.flag}`;
  const days = `${renewal.durationDays} ${language === "fa" ? "روز" : "days"}`;
  const expires = formatDate(renewal.nextExpiresAt, language);
  return renewal.discountCode
    ? messages[language].renewalSucceededWithDiscount(
        location,
        days,
        expires,
        formatToman(renewal.baseAmountToman, language),
        renewal.discountCode,
        formatToman(renewal.amountToman, language),
      )
    : messages[language].renewalSucceeded(
        location,
        days,
        expires,
        formatToman(renewal.amountToman, language),
      );
}

async function handleRenewalCallback(
  ctx: Context,
  data: string,
  userId: number,
  language: Language,
): Promise<boolean> {
  if (!data.startsWith("renew:")) return false;
  if (await handleDiscountCallback(ctx, data, userId, language)) return true;
  const draft = await getPurchaseDraft(userId);

  if (data === "renew:cancel") {
    if (draft?.step === "processing") {
      await show(ctx, messages[language].provisioning, backKeyboard(language, "menu:services"));
      return true;
    }
    await deletePurchaseDraft(userId);
    await show(ctx, messages[language].operationCancelled, backKeyboard(language, "menu:services"));
    return true;
  }

  if (data === "renew:back") {
    if (!draft || draft.expiresAt.getTime() <= Date.now()) {
      await show(ctx, messages[language].expiredDraft, backKeyboard(language, "menu:services"));
      return true;
    }
    if (draft.step === "processing") {
      await show(ctx, messages[language].provisioning, backKeyboard(language, "menu:services"));
      return true;
    }
    if (draft.step === "renew:review" && draft.serviceId) {
      const owned = await getOwnedService(userId, draft.serviceId);
      if (!owned) {
        await deletePurchaseDraft(userId);
        await show(ctx, messages[language].genericError, backKeyboard(language, "menu:services"));
        return true;
      }
      await setPurchaseDraft(userId, {
        step: "renew:duration",
        durationDays: null,
        quotedPriceToman: null,
      });
      await show(
        ctx,
        messages[language].renewChooseDuration(
          `${owned.server.location} ${owned.server.flag}`,
          formatGigabytes(owned.service.volumeGb, language),
          formatDate(owned.service.expiresAt, language),
        ),
        renewalDurationKeyboard(language),
      );
      return true;
    }
    await deletePurchaseDraft(userId);
    await show(ctx, messages[language].operationCancelled, backKeyboard(language, "menu:services"));
    return true;
  }

  const daysMatch = data.match(/^renew:days:(30|60|90|180)$/);
  if (daysMatch) {
    if (
      !draft ||
      draft.expiresAt.getTime() <= Date.now() ||
      draft.step !== "renew:duration" ||
      !draft.serviceId
    ) {
      await show(ctx, messages[language].expiredDraft, backKeyboard(language, "menu:services"));
      return true;
    }
    const owned = await getOwnedService(userId, draft.serviceId);
    if (!owned || !["active", "expired"].includes(owned.service.status)) {
      await show(ctx, messages[language].genericError, backKeyboard(language, "menu:services"));
      return true;
    }
    const durationDays = Number(daysMatch[1]);
    await setPurchaseDraft(userId, {
      step: "renew:review",
      durationDays,
      quotedPriceToman: quotePrice(owned.server, owned.service.volumeGb, durationDays),
    });
    await showRenewalReview(ctx, userId, language);
    return true;
  }

  if (data !== "renew:confirm") return false;
  if (
    !draft ||
    draft.expiresAt.getTime() <= Date.now() ||
    draft.step !== "renew:review" ||
    !draft.serviceId
  ) {
    await show(ctx, messages[language].expiredDraft, backKeyboard(language, "menu:services"));
    return true;
  }
  const owned = await getOwnedService(userId, draft.serviceId);
  if (!owned) {
    await show(ctx, messages[language].genericError, backKeyboard(language, "menu:services"));
    return true;
  }
  const xui = new ThreeXUIClient(owned.server);
  let panelExpiry: number | undefined;
  try {
    if (!(await xui.testConnection())) {
      await setServerHealth(owned.server.id, "unavailable");
      await show(ctx, messages[language].noServers, backKeyboard(language, "menu:services"));
      return true;
    }
    panelExpiry = await xui.getClientExpiryTime(
      owned.service.clientEmail,
      owned.service.clientUuid,
    );
    if (panelExpiry === undefined) {
      await show(
        ctx,
        language === "fa"
          ? "⚠️ سرویس در پنل واقعی پیدا نشد؛ وجهی کسر نشد. برای بررسی با پشتیبانی تماس بگیرید."
          : "⚠️ The service was not found in the live panel. No funds were charged. Contact support.",
        backKeyboard(language, "menu:support"),
      );
      return true;
    }
  } catch (error) {
    await setServerHealth(owned.server.id, "unavailable");
    logger.warn(
      {
        err: error,
        userId,
        serviceId: owned.service.id,
        serverId: owned.server.id,
        operation: "renewal_panel_check",
      },
      "Could not verify the existing 3X-UI client before renewal",
    );
    await show(ctx, messages[language].noServers, backKeyboard(language, "menu:services"));
    return true;
  }

  let renewal;
  try {
    renewal = await reserveRenewal(userId, draft, panelExpiry);
  } catch (error) {
    if (error instanceof PurchaseError && error.code === "insufficient_balance" && error.details) {
      const gap = error.details.required - error.details.balance;
      const keyboard = new InlineKeyboard()
        .text(language === "fa" ? "➕ افزایش موجودی" : "➕ Add funds", "wallet:add")
        .row()
        .text(messages[language].back, "renew:back")
        .text(messages[language].cancel, "renew:cancel");
      await show(
        ctx,
        messages[language].insufficient(
          formatToman(error.details.required, language),
          formatToman(error.details.balance, language),
          formatToman(gap, language),
        ),
        keyboard,
      );
      return true;
    }
    if (error instanceof PurchaseError && error.code === "discount_invalid" && error.discount) {
      await ctx.reply(discountErrorText(language, error.discount, draft.quotedPriceToman ?? 0));
      await showRenewalReview(ctx, userId, language);
      return true;
    }
    if (error instanceof PurchaseError && error.code === "already_processing") {
      await show(ctx, messages[language].provisioning, backKeyboard(language, "menu:services"));
      return true;
    }
    await show(ctx, messages[language].genericError, backKeyboard(language, "menu:services"));
    return true;
  }

  await show(ctx, messages[language].provisioning);
  try {
    await xui.updateClientExpiryTime(
      renewal.clientEmail,
      renewal.clientUuid,
      renewal.nextExpiresAt.getTime(),
      clientDisplayName(
        owned.service.publicId,
        renewal.volumeGb,
        renewal.nextExpiresAt.getTime(),
        ctx.from?.id ?? "",
      ),
    );
    await completeRenewal(renewal);
    await resetRenewalFlags(renewal.serviceId);
    await show(ctx, renewalSuccessText(renewal, language), backKeyboard(language, "menu:services"));
  } catch (error) {
    let actualExpiry: number | undefined;
    try {
      actualExpiry = await xui.getClientExpiryTime(renewal.clientEmail, renewal.clientUuid);
    } catch {
      actualExpiry = undefined;
    }
    if (actualExpiry === renewal.nextExpiresAt.getTime()) {
      try {
        await completeRenewal(renewal);
        await resetRenewalFlags(renewal.serviceId);
        await show(
          ctx,
          renewalSuccessText(renewal, language),
          backKeyboard(language, "menu:services"),
        );
        return true;
      } catch (dbError) {
        logger.error(
          { err: dbError, userId, serviceId: renewal.serviceId, operation: "renewal_finalize" },
          "The panel renewal succeeded but database finalization needs reconciliation",
        );
      }
    } else if (actualExpiry === renewal.previousExpiresAt.getTime()) {
      try {
        await failAndRefundRenewal(renewal, "panel_update_failed");
        await show(
          ctx,
          language === "fa"
            ? "⚠️ تمدید در پنل انجام نشد؛ مبلغ رزروشده به کیف پول بازگشت."
            : "⚠️ The panel did not renew the service. The reserved amount was refunded.",
          backKeyboard(language, "menu:services"),
        );
        return true;
      } catch (refundError) {
        logger.error(
          { err: refundError, userId, serviceId: renewal.serviceId, operation: "renewal_refund" },
          "Renewal refund failed",
        );
      }
    }
    logger.error(
      {
        err: error,
        userId,
        serviceId: renewal.serviceId,
        serverId: renewal.server.id,
        operation: "renewal_reconciliation",
        status: "manual_review_required",
      },
      "Panel renewal outcome could not be safely reconciled; funds were not refunded automatically",
    );
    await show(
      ctx,
      language === "fa"
        ? "⚠️ نتیجه تمدید از پنل قابل‌تأیید نیست. برای جلوگیری از کسر یا بازگشت اشتباه وجه، مبلغ رزروشده تا بررسی دستی دست‌نخورده می‌ماند. شناسه سرویس را برای پشتیبانی ارسال کنید."
        : "⚠️ The panel result could not be verified. The reserved amount is held for manual review to avoid an incorrect charge or refund. Contact support with the service ID.",
      backKeyboard(language, "menu:support"),
    );
  }
  return true;
}

async function handleMenu(
  ctx: Context,
  action: string,
  userId: number,
  telegramId: string,
  language: Language,
): Promise<boolean> {
  const t = messages[language];
  switch (action) {
    case "home":
      await setChatState(userId, null);
      await home(ctx, telegramId);
      return true;
    case "buy":
      await startPurchase(ctx, userId, language);
      return true;
    case "services":
      await renderServices(ctx, userId, language);
      return true;
    case "trial":
      await showTrialIntro(ctx, userId, language);
      return true;
    case "wallet":
      await renderWallet(ctx, userId, language);
      return true;
    case "account": {
      const user = await getUser(telegramId);
      if (!user) return true;
      const services = await listUserServices(user.id);
      const activeCount = services.filter(
        ({ service }) => service.status === "active" && service.expiresAt.getTime() > Date.now(),
      ).length;
      const referrals = await countReferrals(user.id);
      await showHtml(
        ctx,
        `${t.accountTitle}\n\n${t.accountBody(
          user.telegramId,
          formatDate(user.createdAt, language),
          activeCount,
          formatToman(user.balanceToman, language),
          referrals,
          serviceStatus(user.status, language),
        )}`,
        accountKeyboard(language),
      );
      return true;
    }
    case "referrals": {
      const user = await getUser(telegramId);
      if (!user) return true;
      const me = await ctx.api.getMe();
      const link = `https://t.me/${me.username}?start=ref_${user.referralCode}`;
      if (language === "fa") {
        const [text, keyboard] = await referralScreen(user, link);
        await showHtml(ctx, text, keyboard);
        return true;
      }
      const count = await countReferrals(user.id);
      await show(
        ctx,
        `${t.referralTitle}\n\n${t.referralBody(count, link, (await getReferralSettings()).enabled)}`,
        backKeyboard(language),
      );
      return true;
    }
    case "guide":
      await showHtml(ctx, `${t.guideTitle}\n\n${t.guideBody}`, guideKeyboard(language));
      return true;
    case "apps":
      await showHtml(ctx, t.appsText, appsKeyboard(language));
      return true;
    case "support": {
      const contact = await getSupportContact().catch(() => null);
      if (contact && directSupportActive(contact)) {
        await showHtml(
          ctx,
          supportContactText(language),
          supportContactKeyboard(
            language,
            contact.username,
            await getAnnouncementChannelUrl().catch(() => null),
          ),
        );
        return true;
      }
      if (contact) {
        await showHtml(ctx, supportUnavailableText(language), supportUnavailableKeyboard(language));
        return true;
      }
      await showHtml(
        ctx,
        supportHomeText(language),
        supportKeyboard(language, await countUserOpenTickets(userId)),
      );
      return true;
    }
    case "tickets": {
      const tickets = await listUserTickets(userId);
      await showHtml(
        ctx,
        supportList(tickets, language),
        supportListKeyboard(tickets, 0, language),
      );
      return true;
    }
    case "settings": {
      const user = await getUser(telegramId);
      if (!user) return true;
      const on = t.notificationOn;
      const off = t.notificationOff;
      const languageName = language === "fa" ? "فارسی" : "English";
      await showHtml(
        ctx,
        `${t.settingsTitle}\n\n${t.settingsBody(
          languageName,
          user.serviceNotifications ? on : off,
          user.paymentNotifications ? on : off,
          user.expiryNotifications ? on : off,
        )}`,
        settingsKeyboard(language),
      );
      return true;
    }
    default:
      return false;
  }
}

async function handleAdmin(ctx: Context, data: string, language: Language): Promise<boolean> {
  if (!data.startsWith("admin:") && !data.startsWith("sch:")) return false;
  if (!ctx.from || !(await isAdmin(ctx.from.id)) || ctx.chat?.type !== "private") {
    await ctx.answerCallbackQuery().catch(() => undefined);
    await ctx.reply(ACCESS_DENIED, { parse_mode: "HTML" });
    return true;
  }
  const adminUser = await getUser(String(ctx.from.id));
  if (await handleAdminPanelCallback(ctx, data, adminUser?.id ?? null)) return true;
  if (data === "admin:dashboard__legacy") {
    // Dead callback (admin-permissions fails it closed; nothing produces this
    // callback_data anymore) — kept inline-only, never a reply keyboard, just in case a
    // stale message from an old bot version still has this button attached.
    const stats = await getAdminDashboard();
    await show(
      ctx,
      `${messages[language].adminTitle}\n\n${messages[language].adminBody(
        stats.users,
        stats.services,
        stats.openTickets,
        stats.servers,
      )}`,
      backKeyboard(language, "admin:dash"),
    );
    return true;
  }
  if (data === "admin:servers") {
    const servers = await listAdminServers();
    const keyboard = new InlineKeyboard();
    const fa = language === "fa";
    if (servers.length) {
      for (const server of servers) {
        const status = server.enabled ? (fa ? "فعال" : "Enabled") : fa ? "غیرفعال" : "Disabled";
        keyboard.text(`${server.flag} ${server.name} · ${status}`, `admin:test:${server.id}`).row();
        keyboard
          .text(
            server.enabled
              ? fa
                ? "🔴 غیرفعال‌سازی"
                : "🔴 Disable"
              : fa
                ? "🟢 فعال‌سازی"
                : "🟢 Enable",
            `admin:toggle:${server.id}:${!server.enabled}`,
          )
          .text(fa ? "🗑 حذف" : "🗑 Delete", `admin:delete:${server.id}`)
          .row();
      }
    }
    keyboard
      .text(fa ? "➕ راهنمای افزودن سرور" : "➕ Add server instructions", "admin:add")
      .row()
      .text(messages[language].back, "admin:dashboard");
    const lines = servers.length
      ? servers
          .map(
            (server) =>
              `${server.flag} ${server.name}\n📍 ${server.location}\n💰 ${formatToman(server.pricePerGbDayToman, language)} / ${fa ? "گیگابایت در روز" : "GB per day"}\n🩺 ${server.healthStatus}`,
          )
          .join("\n\n")
      : fa
        ? "هنوز سروری ثبت نشده است."
        : "No server has been configured yet.";
    const setupNote = fa
      ? "برای افزودن سرور، مقدار APEXNET_SERVERS_JSON را از بخش Secrets تنظیم کنید. رمز پنل پس از ورود به پایگاه داده به‌صورت رمزگذاری‌شده ذخیره می‌شود."
      : "To add servers, set APEXNET_SERVERS_JSON in Secrets. Panel passwords are encrypted before database storage.";
    await show(
      ctx,
      `${messages[language].adminTitle}\n\n🌍 سرورها\n\n${lines}\n\n🔐 ${setupNote}`,
      keyboard,
    );
    return true;
  }
  if (data === "admin:add") {
    const fa = language === "fa";
    const text = fa
      ? "➕ افزودن سرور\n\nتنظیم APEXNET_SERVERS_JSON را در Secrets وارد کنید. نمونه‌ی ساختار بدون اطلاعات واقعی در فایل .env.example آمده است.\n\n⚠️ نشانی پنل باید HTTPS باشد و شناسه‌ی Inbound و قیمت واقعی وارد شود."
      : "➕ Add a server\n\nSet APEXNET_SERVERS_JSON in Secrets. A placeholder structure is documented in .env.example.\n\n⚠️ Use an HTTPS panel URL and the real inbound ID and price.";
    await show(ctx, text, backKeyboard(language, "admin:servers"));
    return true;
  }
  if (data === "admin:tickets") {
    const tickets = await latestOpenTickets();
    const keyboard = new InlineKeyboard();
    for (const ticket of tickets) {
      keyboard
        .text(`✅ ${ticket.subject} · ${ticket.publicId}`, `admin:ticket:resolve:${ticket.id}`)
        .row();
    }
    keyboard.text(messages[language].back, "admin:dashboard");
    const text = tickets.length
      ? `🎫 ${language === "fa" ? "درخواست‌های باز" : "Open support requests"}\n\n${tickets
          .map(
            (ticket) =>
              `🎫 ${ticket.subject}\n🟢 ${serviceStatus(ticket.status, language)}\n📅 ${formatDate(ticket.createdAt, language)}\n🆔 ${ticket.publicId}`,
          )
          .join("\n\n")}`
      : `🎫 ${language === "fa" ? "درخواست‌های باز" : "Open support requests"}\n\n${language === "fa" ? "درخواست بازی وجود ندارد." : "There are no open requests."}`;
    await show(ctx, text, keyboard);
    return true;
  }

  const testMatch = data.match(/^admin:test:([a-f\d-]{36})$/i);
  if (testMatch) {
    const server = await getServer(testMatch[1]!);
    if (!server) {
      await show(ctx, messages[language].genericError, backKeyboard(language, "admin:servers"));
      return true;
    }
    try {
      const healthy = await new ThreeXUIClient(server).testConnection();
      await setServerHealth(server.id, healthy ? "healthy" : "unavailable");
      await show(
        ctx,
        healthy
          ? `✅ ${language === "fa" ? "اتصال واقعی به پنل و Inbound برقرار شد." : "The panel and inbound responded successfully."}`
          : `⚠️ ${language === "fa" ? "Inbound تنظیم‌شده در پاسخ پنل پیدا نشد." : "The configured inbound was not found in the panel response."}`,
        backKeyboard(language, "admin:servers"),
      );
    } catch (error) {
      await setServerHealth(server.id, "unavailable");
      logger.warn(
        { err: error, serverId: server.id, operation: "admin_server_healthcheck" },
        "3X-UI server health check failed",
      );
      await show(
        ctx,
        `⚠️ ${language === "fa" ? "اتصال به پنل ناموفق بود. تنظیمات و دسترسی شبکه را بررسی کنید." : "The panel connection failed. Check the URL, credentials, and network access."}`,
        backKeyboard(language, "admin:servers"),
      );
    }
    return true;
  }

  const toggleMatch = data.match(/^admin:toggle:([a-f\d-]{36}):(true|false)$/i);
  if (toggleMatch) {
    const server = await getServer(toggleMatch[1]!);
    const enable = toggleMatch[2] === "true";
    if (!server || (enable && server.healthStatus !== "healthy")) {
      await show(
        ctx,
        language === "fa"
          ? "⚠️ برای فعال‌سازی، ابتدا اتصال واقعی سرور را با گزینه‌ی آزمون بررسی کنید."
          : "⚠️ Run a successful connection test before enabling this server.",
        backKeyboard(language, "admin:servers"),
      );
      return true;
    }
    await updateServerAvailability(server.id, enable);
    await show(
      ctx,
      `✅ ${server.name} · ${enable ? (language === "fa" ? "فعال شد" : "enabled") : language === "fa" ? "غیرفعال شد" : "disabled"}`,
      backKeyboard(language, "admin:servers"),
    );
    return true;
  }

  const deleteMatch = data.match(/^admin:delete:([a-f\d-]{36})$/i);
  if (deleteMatch) {
    const removed = await deleteServer(deleteMatch[1]!);
    await show(
      ctx,
      removed
        ? `✅ ${language === "fa" ? "سرور حذف شد." : "Server deleted."}`
        : `⚠️ ${language === "fa" ? "این سرور سرویس ثبت‌شده دارد و قابل حذف نیست." : "This server has recorded services and cannot be deleted."}`,
      backKeyboard(language, "admin:servers"),
    );
    return true;
  }

  const resolveMatch = data.match(/^admin:ticket:resolve:([a-f\d-]{36})$/i);
  if (resolveMatch) {
    const ticket = await resolveSupportTicket(resolveMatch[1]!, "resolved");
    await show(
      ctx,
      ticket
        ? `✅ ${language === "fa" ? "درخواست رسیدگی‌شده علامت خورد." : "Support request marked as resolved."}`
        : messages[language].genericError,
      backKeyboard(language, "admin:tickets"),
    );
    return true;
  }
  return false;
}

export function registerBotHandlers(bot: Bot): void {
  const membershipPassed = async (ctx: Context, user: Awaited<ReturnType<typeof getUser>>) => {
    const language = languageOf(user?.language);
    await ctx.reply(language === "fa" ? "🏠 منوی اصلی" : "🏠 Main menu", {
      reply_markup: mainKeyboard(language),
    });
  };
  bot.command("start", async (ctx) => {
    if (ctx.chat.type !== "private" || !ctx.from) return;
    try {
      const startParameter = typeof ctx.match === "string" ? ctx.match.trim().slice(0, 64) : "";
      const { user, isNew, referralReward } = await getOrCreateUser({
        telegramId: String(ctx.from.id),
        username: ctx.from.username,
        firstName: ctx.from.first_name,
        lastName: ctx.from.last_name,
        startParameter,
      });
      if (referralReward) await notifyReferralJoinReward(ctx.api, referralReward);
      if (isNew) {
        await sendWithoutBottomKeyboard(ctx, messages.fa.languageTitle, languageKeyboard());
        return;
      }
      if (user.status === "blocked" && !(await isAdmin(ctx.from.id))) {
        await replyBlocked(ctx);
        return;
      }
      await home(ctx, String(ctx.from.id));
    } catch (error) {
      logger.error(
        { err: error, telegramUserId: String(ctx.from.id), operation: "start" },
        "Unable to start ApexNet user session",
      );
      await ctx.reply(messages.fa.genericError);
    }
  });

  bot.command("admin", async (ctx) => {
    if (ctx.chat.type !== "private" || !ctx.from) return;
    if (!(await isAdmin(ctx.from.id))) {
      logger.warn(
        { telegramUserId: String(ctx.from.id), operation: "admin_denied" },
        "Unauthorized admin access attempt",
      );
      await ctx.reply(ACCESS_DENIED, { parse_mode: "HTML" });
      return;
    }
    try {
      const { user } = await getOrCreateUser({
        telegramId: String(ctx.from.id),
        username: ctx.from.username,
        firstName: ctx.from.first_name,
        lastName: ctx.from.last_name,
      });
      if (user.chatState) await setChatState(user.id, null);
      await openAdminPanel(ctx);
    } catch (error) {
      logger.error({ err: error, operation: "admin_open" }, "Admin panel failed to open");
      await ctx.reply("⚠️ باز کردن پنل مدیریت با خطا مواجه شد. دوباره تلاش کنید.");
    }
  });

  // Menu commands open exactly the screen of their main-menu button (handleMenu); any
  // flow in progress is cancelled first.
  bot.command(Object.keys(COMMAND_ACTIONS), async (ctx) => {
    if (ctx.chat.type !== "private" || !ctx.from) return;
    const name = (ctx.message?.text ?? "").slice(1).split(/[@\s]/)[0]!.toLowerCase();
    const action = COMMAND_ACTIONS[name];
    if (!action) return;
    if (await forcedUsageGuard(ctx, membershipPassed)) return;
    const user = await getUser(String(ctx.from.id));
    if (!user) {
      await ctx.reply("برای شروع /start را بفرستید.");
      return;
    }
    const admin = await isAdmin(ctx.from.id);
    if (user.status === "blocked" && !admin) {
      if (action === "support") {
        await handleMenu(ctx, "support", user.id, String(ctx.from.id), languageOf(user.language));
      } else {
        await replyBlocked(ctx);
      }
      return;
    }
    if (!admin && !(await userAcceptedTerms(user.id))) {
      await ctx.reply("⚠️ برای استفاده از ربات، ابتدا باید قوانین را بپذیرید.");
      await sendTerms(ctx);
      return;
    }
    if (user.chatState) await setChatState(user.id, null);
    if (admin) await setAdminPanelOpen(ctx.from.id, false).catch(() => undefined);
    try {
      await handleMenu(ctx, action, user.id, String(ctx.from.id), languageOf(user.language));
    } catch (error) {
      logger.error({ err: error, userId: user.id, operation: `command_${name}` }, "Command failed");
      await ctx.reply(messages[languageOf(user.language)].genericError);
    }
  });

  bot.command("id", async (ctx) => {
    if (ctx.chat.type !== "private" || !ctx.from) return;
    const user = await getUser(String(ctx.from.id));
    await ctx.reply(
      user?.language === "en"
        ? `Your Telegram ID: ${ctx.from.id}`
        : `🆔 شناسه تلگرام شما : ${ctx.from.id}`,
    );
  });

  bot.command("language", async (ctx) => {
    if (ctx.chat.type !== "private") return;
    const user = ctx.from ? await getUser(String(ctx.from.id)) : undefined;
    const language = languageOf(user?.language);
    const keyboard = languageKeyboard().row().text(messages[language].back, "menu:home");
    await ctx.reply(messages[language].languageTitle, { reply_markup: keyboard });
  });

  bot.on("message:photo", async (ctx) => {
    if (ctx.chat.type !== "private" || !ctx.from) return;
    const user = await getUser(String(ctx.from.id));
    const photo = ctx.message.photo.at(-1);
    if (!user || !photo) return;
    if (user.chatState?.startsWith("cpay:receipt:")) {
      if (user.status === "blocked" && !(await isAdmin(ctx.from.id))) return;
      try {
        await handleCardPayPhoto(ctx, user, photo.file_id, await activeAdminIds("finance"));
      } catch (error) {
        logger.error({ err: error, operation: "card_receipt" }, "Card receipt failed");
        await ctx.reply(messages[languageOf(user.language)].genericError);
      }
      return;
    }
    if (!(await isAdmin(ctx.from.id))) return;
    if (user.chatState === "admin:amaddinput") {
      await handleAdminsInput(ctx, user.id, ctx.message.caption ?? "");
      return;
    }
    if (
      user.chatState === "admin:fcadd" &&
      user.chatStateExpiresAt &&
      user.chatStateExpiresAt.getTime() > Date.now()
    ) {
      if (!(await requireAdmin(ctx, "settings"))) return;
      try {
        await forcedAdminText(
          ctx,
          user,
          user.chatState,
          ctx.message.caption ?? "",
          String(ctx.from.id),
        );
      } catch (error) {
        logger.error({ err: error, operation: "forced_add_photo" }, "Forced channel add failed");
      }
      return;
    }
    try {
      await handleAdminPhoto(ctx, user, photo.file_id);
    } catch (error) {
      logger.error({ err: error, operation: "admin_photo" }, "Admin photo failed");
      await ctx.reply("⚠️ عملیات با خطا مواجه شد. دوباره تلاش کنید.");
    }
  });

  bot.on(
    ["message:document", "message:video", "message:sticker", "message:voice", "message:animation"],
    async (ctx) => {
      if (ctx.chat.type !== "private" || !ctx.from) return;
      const user = await getUser(String(ctx.from.id));
      if (user?.chatState === "admin:amaddinput") {
        await handleAdminsInput(ctx, user.id, "");
        return;
      }
      if (!user?.chatState?.startsWith("cpay:receipt:")) return;
      try {
        // An image sent as a file counts as a receipt; everything else is rejected.
        const file = ctx.message.animation ? undefined : ctx.message.document;
        if (file?.mime_type?.startsWith("image/")) {
          await handleCardPayPhoto(ctx, user, file.file_id, await activeAdminIds("finance"), true);
          return;
        }
        await handleCardPayText(ctx, user, "");
      } catch (error) {
        logger.error({ err: error, operation: "card_receipt_other" }, "Card receipt input failed");
      }
    },
  );

  bot.on("message:text", async (ctx) => {
    if (ctx.chat.type !== "private" || !ctx.from) return;
    const text = ctx.message.text.trim();
    if (text.startsWith("/")) return;
    if (await forcedUsageGuard(ctx, membershipPassed)) return;
    const user = await getUser(String(ctx.from.id));
    if (user && user.status === "blocked" && !(await isAdmin(ctx.from.id))) {
      if (menuActionFromLabel(text) === "support") {
        await handleMenu(ctx, "support", user.id, String(ctx.from.id), languageOf(user.language));
      } else {
        await replyBlocked(ctx);
      }
      return;
    }
    if (user && !(await isAdmin(ctx.from.id)) && !(await userAcceptedTerms(user.id))) {
      await ctx.reply("⚠️ برای استفاده از ربات، ابتدا باید قوانین را بپذیرید.");
      await sendTerms(ctx);
      return;
    }
    let adminTarget = (await isAdmin(ctx.from.id)) ? adminLabelTarget(text) : null;
    // A label shared with the customer menu (e.g. «💬 پشتیبانی») belongs to whichever
    // keyboard is open: admin only after /admin, customer after /start.
    if (adminTarget && menuActionFromLabel(text) && !(await adminPanelOpen(ctx.from.id)))
      adminTarget = null;
    if (user && adminTarget) {
      if (user.chatState) await setChatState(user.id, null);
      await handleAdminPanelCallback(ctx, adminTarget, user.id);
      return;
    }
    if (user && (await isAdmin(ctx.from.id)) && user.chatState?.startsWith("admin:")) {
      try {
        if (await handleAdminText(ctx, user, text)) return;
      } catch (error) {
        logger.error({ err: error, operation: "admin_text" }, "Admin input failed");
        if (
          !user.chatState?.startsWith("admin:srvsub:") &&
          !user.chatState?.startsWith("admin:sse:")
        ) {
          await setChatState(user.id, null).catch(() => undefined);
        }
        // No reply (bubble) keyboard here — the admin panel is fully inline-driven; the
        // admin's existing inline console message, if any, is untouched and still usable.
        await ctx.reply("⚠️ عملیات با خطا مواجه شد. دوباره تلاش کنید.");
        return;
      }
    }
    const menuAction = menuActionFromLabel(text);
    if (user && menuAction) {
      if (user.chatState) await setChatState(user.id, null);
      try {
        await handleMenu(ctx, menuAction, user.id, String(ctx.from.id), languageOf(user.language));
      } catch (error) {
        logger.error(
          { err: error, userId: user.id, operation: "main_menu" },
          "Main menu action failed",
        );
        await ctx.reply(messages[languageOf(user.language)].genericError);
      }
      return;
    }
    if (user?.chatState === TRIAL_NAME_STATE) {
      const language = languageOf(user.language);
      try {
        await handleTrialNameText(ctx, user.id, String(ctx.from.id), language, text);
      } catch (error) {
        logger.error(
          { err: error, userId: user.id, operation: "trial_name" },
          "Trial name input failed",
        );
        await ctx.reply(messages[language].genericError, {
          reply_markup: mainKeyboard(language),
        });
      }
      return;
    }
    if (user?.chatState?.startsWith("cpay:")) {
      try {
        if (await handleCardPayText(ctx, user, text)) return;
      } catch (error) {
        logger.error({ err: error, operation: "card_text" }, "Card payment input failed");
        await ctx.reply(messages[languageOf(user.language)].genericError);
        return;
      }
    }
    if (user?.chatState === "buy:volume:custom") {
      const language = languageOf(user.language);
      try {
        await handleCustomVolumeText(ctx, user.id, language, text);
      } catch (error) {
        logger.error(
          { err: error, userId: user.id, operation: "custom_volume" },
          "Custom volume input failed",
        );
        await ctx.reply(messages[language].genericError);
      }
      return;
    }
    if (user?.chatState?.startsWith("discount:")) {
      const language = languageOf(user.language);
      try {
        await handleDiscountText(ctx, user.id, language, user.chatState, text);
      } catch (error) {
        logger.error(
          { err: error, userId: user.id, operation: "discount_apply" },
          "Discount code input failed",
        );
        await ctx.reply(messages[language].genericError);
      }
      return;
    }
    if (user?.chatState?.startsWith("support:followup:")) {
      const language = languageOf(user.language);
      try {
        await handleTicketFollowupText(ctx, user.id, user.chatState, text);
      } catch (error) {
        logger.error(
          { err: error, userId: user.id, operation: "support_followup" },
          "Could not append ticket follow-up",
        );
        await ctx.reply(messages[language].genericError);
      }
      return;
    }
    if (!user?.chatState?.startsWith("support:description:")) {
      await ctx.reply(
        user
          ? user.language === "fa"
            ? "برای شروع از /start استفاده کنید."
            : "Use /start to open ApexNet."
          : messages.fa.languageTitle,
        user
          ? { reply_markup: mainKeyboard(languageOf(user.language)) }
          : { reply_markup: languageKeyboard() },
      );
      return;
    }
    if (!user.chatStateExpiresAt || user.chatStateExpiresAt.getTime() <= Date.now()) {
      await setChatState(user.id, null);
      await ctx.reply(messages[languageOf(user.language)].expiredDraft);
      return;
    }
    const language = languageOf(user.language);
    if (!validSupportDescription(text)) {
      await ctx.reply(supportValidation(text.length, language), {
        parse_mode: "HTML",
        reply_markup: supportCancel(language),
      });
      return;
    }
    const subject = user.chatState.split(":")[2] ?? "other";
    try {
      const ticket = await createSupportTicket(user.id, supportSubject(subject, language), text);
      await setChatState(user.id, null);
      await ctx.reply(supportCreated(ticket, language), {
        parse_mode: "HTML",
        reply_markup: supportSavedKeyboard(language),
      });
      await notifyAdminsNewTicket(ctx, ticket, user);
    } catch (error) {
      logger.error(
        { err: error, userId: user.id, operation: "support_ticket_create" },
        "Could not persist support request",
      );
      await ctx.reply(messages[language].genericError);
    }
  });

  // Other message types (audio, contacts, locations, video notes, etc.) must
  // receive the same photo-only rejection while a receipt is expected.
  bot.on("message", async (ctx) => {
    if (ctx.chat.type !== "private" || ctx.from === undefined) return;
    const user = await getUser(String(ctx.from.id));
    if (user?.chatState?.startsWith("cpay:receipt:") !== true) return;
    try {
      await handleCardPayText(ctx, user, "");
    } catch (error) {
      logger.error({ err: error, operation: "card_receipt_other" }, "Card receipt input failed");
    }
  });

  bot.on("callback_query:data", async (ctx) => {
    // Central acknowledgement: one answer per callback; later answers are no-ops.
    installAnswerOnce(ctx);
    if (ctx.callbackQuery.data.startsWith("admin:"))
      setAckPlan(ctx, adminAckPlan(ctx.callbackQuery.data));
    if (!ctx.from || ctx.chat?.type !== "private") {
      await ctx.answerCallbackQuery();
      return;
    }
    let callbackData = ctx.callbackQuery.data;
    const telegramId = String(ctx.from.id);
    const isOnboarding =
      callbackData === "terms:accept" ||
      callbackData === "language:fa" ||
      callbackData === "language:en";
    if (!isOnboarding && (await forcedUsageGuard(ctx, membershipPassed))) return;
    if (callbackData === "terms:accept") {
      try {
        await ctx.answerCallbackQuery();
        const u = await getUser(telegramId);
        if (!u) {
          await show(ctx, messages.fa.languageTitle, languageKeyboard());
          return;
        }
        await acceptTerms(u.id);
        await ctx.deleteMessage().catch(() => undefined);
        await home(ctx, telegramId);
      } catch (error) {
        logger.error({ err: error, operation: "terms_accept" }, "Terms accept failed");
        await ctx.reply(messages.fa.genericError);
      }
      return;
    }
    // Usage refresh and alert opt-out answer their own callback so they can show a toast.
    const deferAnswer =
      /^service:refresh:[a-f\d-]{36}$/i.test(callbackData) ||
      /^al:(rn|us|off|on):[a-f\d-]{36}$/i.test(callbackData) ||
      callbackData === "al:test" ||
      callbackData === "buy:recheck" ||
      /^admin:am/.test(callbackData) ||
      /^sch:/.test(callbackData);
    if (!deferAnswer) await ctx.answerCallbackQuery();
    try {
      const user = await getUser(telegramId);
      if (callbackData === "language:fa" || callbackData === "language:en") {
        if (!user) {
          await show(ctx, messages.fa.languageTitle, languageKeyboard());
          return;
        }
        const updated = await setLanguage(user.id, callbackData === "language:en" ? "en" : "fa");
        if (!(await userAcceptedTerms(updated.id))) {
          await sendTerms(ctx);
          return;
        }
        await show(ctx, messages[updated.language].languageUpdated);
        await home(ctx, updated.telegramId);
        return;
      }
      if (!user) {
        await show(ctx, messages.fa.languageTitle, languageKeyboard());
        return;
      }
      if (!(await isAdmin(ctx.from.id)) && !(await userAcceptedTerms(user.id))) {
        await ctx.reply("⚠️ برای استفاده از ربات، ابتدا باید قوانین را بپذیرید.");
        await sendTerms(ctx);
        return;
      }
      const language = languageOf(user.language);
      if (user.status === "blocked" && !(await isAdmin(ctx.from.id))) {
        if (callbackData === "menu:support") {
          await handleMenu(ctx, "support", user.id, telegramId, language);
        } else {
          await replyBlocked(ctx);
        }
        return;
      }
      if (
        (user.chatState?.startsWith("support:description:") &&
          !callbackData.startsWith("support:subject:")) ||
        user.chatState?.startsWith("support:followup:")
      ) {
        await setChatState(user.id, null);
      }
      if (callbackData.startsWith("ticket:")) {
        if (await handleTicketUserCallback(ctx, callbackData, user.id, language)) return;
        await handleMenu(ctx, "support", user.id, telegramId, language);
        return;
      }

      if (await handleAdmin(ctx, callbackData, language)) return;
      if (callbackData.startsWith("menu:")) {
        if (
          await handleMenu(ctx, callbackData.slice("menu:".length), user.id, telegramId, language)
        ) {
          return;
        }
      }
      if (callbackData.startsWith("buy:") || callbackData.startsWith("trial:")) {
        if (await handlePurchaseCallback(ctx, callbackData, user.id, language)) {
          return;
        }
      }
      if (callbackData.startsWith("renew:")) {
        if (await handleRenewalCallback(ctx, callbackData, user.id, language)) {
          return;
        }
      }
      if (await handleReferralCallback(ctx, callbackData, user)) return;
      const cardPay = await handleCardPayCallback(ctx, callbackData, user);
      if (cardPay === "wallet") {
        await handleMenu(ctx, "wallet", user.id, telegramId, language);
        return;
      }
      if (cardPay) return;
      if (callbackData === "wallet:transactions") {
        const transactions = await getUserTransactions(user.id);
        const body = transactions.length
          ? transactions
              .map((transaction) => {
                const sign = transaction.amountToman < 0 ? "−" : "+";
                return messages[language].transactionLine(
                  transactionType(transaction.type, language),
                  `${sign}${formatToman(Math.abs(transaction.amountToman), language)}`,
                  formatDate(transaction.createdAt, language),
                );
              })
              .join("\n\n")
          : language === "fa"
            ? "هنوز تراکنشی ثبت نشده است."
            : "No transactions have been recorded yet.";
        await show(
          ctx,
          `${messages[language].transactionsTitle}\n\n${body}`,
          backKeyboard(language, "menu:wallet"),
        );
        return;
      }
      if (callbackData.startsWith("support:subject:")) {
        const subject = callbackData.slice("support:subject:".length);
        if (!["connection", "service", "payment", "purchase", "other"].includes(subject)) {
          await handleMenu(ctx, "support", user.id, telegramId, language);
          return;
        }
        await setChatState(user.id, `support:description:${subject}`);
        await showHtml(ctx, supportPrompt(subject, language), supportCancel(language));
        return;
      }
      if (callbackData === "settings:language") {
        const keyboard = languageKeyboard().row().text(messages[language].back, "menu:settings");
        await show(ctx, messages[language].languageTitle, keyboard);
        return;
      }
      const notificationMatch = callbackData.match(/^settings:toggle:(service|payment|expiry)$/);
      if (notificationMatch) {
        const field = {
          service: "serviceNotifications",
          payment: "paymentNotifications",
          expiry: "expiryNotifications",
        }[notificationMatch[1]!] as
          "serviceNotifications" | "paymentNotifications" | "expiryNotifications";
        await toggleNotification(user.id, field);
        const refreshed = await getUser(telegramId);
        if (refreshed) {
          const on = messages[language].notificationOn;
          const off = messages[language].notificationOff;
          await showHtml(
            ctx,
            `${messages[language].settingsTitle}\n\n${messages[language].settingsBody(
              language === "fa" ? "فارسی" : "English",
              refreshed.serviceNotifications ? on : off,
              refreshed.paymentNotifications ? on : off,
              refreshed.expiryNotifications ? on : off,
            )}`,
            settingsKeyboard(language),
          );
        }
        return;
      }

      if (callbackData === "al:test") {
        await ctx
          .answerCallbackQuery({ text: messages[language].usageAlerts.testToast })
          .catch(() => undefined);
        return;
      }
      const alertAction = callbackData.match(/^al:(rn|us|off|on):([a-f\d-]{36})$/i);
      if (alertAction) {
        const id = alertAction[2];
        const owned = id ? await getOwnedService(user.id, id) : null;
        if (!owned) {
          await ctx
            .answerCallbackQuery({ text: messages[language].usageAlerts.notFound })
            .catch(() => undefined);
          return;
        }
        if (alertAction[1] === "off" || alertAction[1] === "on") {
          // Per-service mute of alerts 1–4; the alert message itself is edited.
          await ctx.answerCallbackQuery().catch(() => undefined);
          const muted = alertAction[1] === "off";
          await setServiceAlertsMuted(owned.service.id, muted);
          const code = owned.service.publicId;
          if (muted) {
            const m = mutedMessage(code, owned.service.id, language);
            await ctx
              .editMessageText(m.text, { parse_mode: "HTML", reply_markup: m.keyboard })
              .catch(() => undefined);
          } else
            await ctx
              .editMessageText(unmutedText(language), { parse_mode: "HTML" })
              .catch(() => undefined);
          return;
        }
        await ctx.answerCallbackQuery().catch(() => undefined);
        callbackData = `service:${alertAction[1] === "rn" ? "renew" : "usage"}:${id}`;
      }

      const serviceMatch = callbackData.match(
        /^service:(view|config|qr|usage|refresh|renew):([a-f\d-]{36})$/i,
      );
      if (serviceMatch) {
        const [, action, serviceId] = serviceMatch;
        const owned = await getOwnedService(user.id, serviceId!);
        if (!owned) {
          await show(ctx, messages[language].genericError, backKeyboard(language, "menu:services"));
          return;
        }
        if (action === "view") {
          await showServiceDetails(ctx, owned, language);
          return;
        }
        if (action === "renew" && owned.service.isTrial) {
          await showHtml(
            ctx,
            messages[language].trialAlreadyUsed,
            backKeyboard(language, "menu:services"),
          );
          return;
        }
        if (action === "renew") {
          const status =
            owned.service.status === "active" && owned.service.expiresAt.getTime() <= Date.now()
              ? "expired"
              : owned.service.status;
          if (!["active", "expired"].includes(status)) {
            await show(
              ctx,
              messages[language].genericError,
              serviceKeyboard(language, owned.service.id, false),
            );
            return;
          }
          await setPurchaseDraft(user.id, {
            step: "renew:duration",
            serverId: owned.server.id,
            serviceId: owned.service.id,
            volumeGb: owned.service.volumeGb,
            durationDays: null,
            quotedPriceToman: null,
            ...NO_DISCOUNT,
          });
          await show(
            ctx,
            messages[language].renewChooseDuration(
              `${owned.server.location} ${owned.server.flag}`,
              formatGigabytes(owned.service.volumeGb, language),
              formatDate(owned.service.expiresAt, language),
            ),
            renewalDurationKeyboard(language),
          );
          return;
        }
        if (action === "config" || action === "qr") {
          if (!owned.service.subscriptionLink || owned.service.status !== "active") {
            await show(
              ctx,
              messages[language].configUnavailable,
              serviceKeyboard(language, owned.service.id),
            );
            return;
          }
          await deliverConfig(
            ctx,
            owned.service.subscriptionLink,
            owned.service.subscriptionQr,
            language,
          );
          return;
        }
        if (action === "usage" || action === "refresh") {
          const isRefresh = action === "refresh";
          let page: { text: string; keyboard: InlineKeyboard };
          try {
            const usedBytes = await new ThreeXUIClient(owned.server).getUsedBytes(
              owned.service.clientEmail,
            );
            await setServiceUsage(owned.service.id, usedBytes);
            page = usagePage(
              {
                serviceId: owned.service.id,
                code: owned.service.publicId,
                usedBytes,
                totalBytes: owned.service.volumeGb * 1024 ** 3,
                expiresAt: owned.service.expiresAt,
              },
              language,
            );
          } catch (error) {
            logger.warn(
              {
                err: error,
                userId: user.id,
                serviceId: owned.service.id,
                serverId: owned.server.id,
                operation: "service_usage_refresh",
              },
              "Unable to refresh service usage from 3X-UI",
            );
            page = usageErrorPage(owned.service.id, owned.service.publicId, language);
          }
          const message = ctx.callbackQuery.message;
          if (isRefresh && message && "message_id" in message) {
            try {
              await ctx.api.editMessageText(message.chat.id, message.message_id, page.text, {
                parse_mode: "HTML",
                reply_markup: page.keyboard,
              });
              await ctx.answerCallbackQuery().catch(() => undefined);
            } catch (error) {
              if (
                error instanceof Error &&
                error.message.toLowerCase().includes("message is not modified")
              ) {
                await ctx
                  .answerCallbackQuery({ text: usageUpToDateToast(language) })
                  .catch(() => undefined);
              } else {
                await ctx.answerCallbackQuery().catch(() => undefined);
                await showHtml(ctx, page.text, page.keyboard);
              }
            }
          } else {
            if (isRefresh) await ctx.answerCallbackQuery().catch(() => undefined);
            await showHtml(ctx, page.text, page.keyboard);
          }
          return;
        }
      }

      await show(ctx, messages[language].genericError, backKeyboard(language));
    } catch (error) {
      logger.error(
        {
          err: error,
          telegramUserId: String(ctx.from.id),
          operation: "callback",
          callbackType: callbackData.split(":")[0],
        },
        "Telegram callback failed",
      );
      const user = await getUser(String(ctx.from.id));
      await show(
        ctx,
        messages[languageOf(user?.language)].genericError,
        backKeyboard(languageOf(user?.language)),
      );
    } finally {
      // Fallback so no callback ever keeps the spinner; ignored if already answered.
      await ctx.answerCallbackQuery().catch(() => undefined);
    }
  });
}
