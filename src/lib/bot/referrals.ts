import { InlineKeyboard, type Api, type Context } from "grammy";
import { adminDb, unwrap, type User } from "./db.server";
import { logger } from "./logger";
import { claimReferralReward, getUserById } from "./repository";
import { messages, formatToman } from "./messages";
import { backKeyboard } from "./keyboards";
import { KEEP_ROW } from "./keyboard-layout";
import { HTML, L, T, cpEsc, cpFa, cpMoney } from "./card-payments";

/* Referral reward program: settings, stats, user screens and the one-time payout. */

export const REF_PAGE = 8;
const JDATE = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  timeZone: "Asia/Tehran",
});
const jday = (d: string | Date) => JDATE.format(new Date(d));
const n = (v: number) => cpFa(v);

export const validReferralRewardAmount = (value: number) =>
  Number.isSafeInteger(value) && value >= 0 && value <= 2_147_483_647;

export type ReferralSettings = { enabled: boolean; rewardToman: number };

export async function getReferralSettings(): Promise<ReferralSettings> {
  const row = unwrap(
    await (adminDb() as any)
      .from("apexnet_referral_settings")
      .select("*")
      .eq("id", true)
      .maybeSingle(),
  ) as any;
  if (!row) {
    await (adminDb() as any).from("apexnet_referral_settings").insert({ id: true });
    return { enabled: false, rewardToman: 0 };
  }
  return { enabled: row.enabled === true, rewardToman: Number(row.reward_toman ?? 0) };
}

export async function updateReferralSettings(
  patch: Partial<ReferralSettings>,
): Promise<ReferralSettings> {
  if (patch.rewardToman !== undefined && !validReferralRewardAmount(patch.rewardToman))
    throw new Error("Invalid reward amount");
  await getReferralSettings();
  const update: Record<string, unknown> = { updated_at: new Date().toISOString() };
  if (patch.enabled !== undefined) update["enabled"] = patch.enabled;
  if (patch.rewardToman !== undefined) update["reward_toman"] = patch.rewardToman;
  unwrap(
    await (adminDb() as any)
      .from("apexnet_referral_settings")
      .update(update)
      .eq("id", true)
      .select("id"),
  );
  return getReferralSettings();
}

export type ReferralStats = { total: number; paid: number; pending: number; sum: number };

export async function referralStats(referrerId?: number): Promise<ReferralStats> {
  let q = (adminDb() as any).from("apexnet_referrals").select("reward_status, reward_amount_toman");
  if (referrerId !== undefined) q = q.eq("referrer_user_id", referrerId);
  const rows = (unwrap(await q.limit(100000)) as any[]) ?? [];
  const paidRows = rows.filter((r) => r.reward_status === "paid");
  return {
    total: rows.length,
    paid: paidRows.length,
    pending: rows.length - paidRows.length,
    sum: paidRows.reduce((s, r) => s + Number(r.reward_amount_toman ?? 0), 0),
  };
}

export async function referralScreen(user: User, link: string): Promise<[string, InlineKeyboard]> {
  const stats = await referralStats(user.id);
  const text = `🎁 <b>دعوت دوستان</b>\n\nبا دعوت دوستان خود به ربات، به ازای هر عضو جدید پاداش بگیرید!\n\n👥 دعوت‌شده‌ها : ${n(stats.total)} نفر\n💰 پاداش دریافت‌شده : ${cpMoney(stats.sum)}\n\n🔗 لینک دعوت اختصاصی شما :\n<code>${cpEsc(link)}</code>\n\n💡 با ورود هر دوست از طریق لینک شما، پاداش به‌صورت خودکار ثبت می‌شود.`;
  const k = new InlineKeyboard()
    .url(
      `${KEEP_ROW}📤 ارسال لینک برای دوستان`,
      `https://t.me/share/url?url=${encodeURIComponent(link)}`,
    )
    .row()
    .text(`${KEEP_ROW}🔙 منوی اصلی`, "menu:home");
  return [text, k];
}

async function referralList(user: User, page: number): Promise<[string, InlineKeyboard]> {
  const res = await (adminDb() as any)
    .from("apexnet_referrals")
    .select(
      "id, reward_status, created_at, referred:apexnet_users!apexnet_referrals_referred_user_id_fkey(first_name)",
      { count: "exact" },
    )
    .eq("referrer_user_id", user.id)
    .order("created_at", { ascending: false })
    .range(page * REF_PAGE, page * REF_PAGE + REF_PAGE - 1);
  if (res.error) throw new Error(res.error.message);
  const total = res.count ?? 0;
  const pagesN = Math.max(1, Math.ceil(total / REF_PAGE));
  const text = T(
    "📋 دعوت‌های من",
    "وضعیت پاداش هر دوست دعوت‌شده.",
    [L("🔢", "تعداد کل", n(total)), L("📄", "صفحه", `${n(page + 1)} از ${n(pagesN)}`)],
    total
      ? "💡 پاداش هر دوست پس از عضویت او به کیف پول شما اضافه می‌شود."
      : "💡 هنوز کسی با لینک شما وارد نشده است.",
  );
  const k = new InlineKeyboard();
  for (const r of (res.data ?? []) as any[]) {
    const name = String(r.referred?.first_name ?? "—").slice(0, 24);
    k.text(
      `${r.reward_status === "paid" ? "✅" : r.reward_status === "available" ? "🎁" : "⏳"} ${name} · ${jday(r.created_at)}`,
      r.reward_status === "available" ? `referral:claim:${r.id}` : "ref:noop",
    ).row();
  }
  if (page > 0) k.text("◀️ قبلی", `ref:list:${page - 1}`);
  if ((page + 1) * REF_PAGE < total) k.text("بعدی ▶️", `ref:list:${page + 1}`);
  k.row();
  k.text("↩️ بازگشت", "menu:referrals").text("🏠 منوی اصلی", "menu:home");
  return [text, k];
}

export async function handleReferralCallback(
  ctx: Context,
  data: string,
  user: User,
): Promise<boolean> {
  if (data.startsWith("referral:claim:")) {
    const id = data.slice("referral:claim:".length);
    const language = user.language;
    const t = messages[language];
    const result = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)
      ? await claimReferralReward(id, user.id)
      : { ok: false as const, reason: "not_found" as const };
    const text = result.ok
      ? t.referralRewardClaimed(
          formatToman(result.rewardToman, language),
          formatToman(result.newBalance, language),
        )
      : result.reason === "already_claimed"
        ? t.referralRewardAlreadyClaimed
        : result.reason === "disabled"
          ? t.referralRewardDisabled
          : t.genericError;
    const keyboard =
      !result.ok && result.reason === "disabled"
        ? new InlineKeyboard()
            .text(language === "fa" ? "🎁 دریافت پاداش" : "🎁 Claim reward", data)
            .row()
            .text(language === "fa" ? "🏠 منوی اصلی" : "🏠 Main menu", "menu:home")
        : backKeyboard(language);
    const msg = ctx.callbackQuery?.message;
    if (msg && "message_id" in msg) {
      try {
        await ctx.api.editMessageText(msg.chat.id, msg.message_id, text, {
          ...HTML,
          reply_markup: keyboard,
        });
        return true;
      } catch (e) {
        if (e instanceof Error && e.message.includes("message is not modified")) return true;
      }
    }
    await ctx.reply(text, { ...HTML, reply_markup: keyboard });
    return true;
  }
  if (data === "ref:noop") return true;
  const m = data.match(/^ref:list:(\d{1,4})$/);
  if (!m) return false;
  const [text, k] = await referralList(user, Number(m[1]));
  const msg = ctx.callbackQuery?.message;
  if (msg && "message_id" in msg) {
    try {
      await ctx.api.editMessageText(msg.chat.id, msg.message_id, text, {
        ...HTML,
        reply_markup: k,
      });
      return true;
    } catch (e) {
      if (e instanceof Error && e.message.includes("message is not modified")) return true;
    }
  }
  await ctx.reply(text, { ...HTML, reply_markup: k });
  return true;
}

/** The inviter's notice once a friend joined and the reward was credited. */
export const referralRewardText = (rewardToman: number, balance: number, total: number): string =>
  T(
    "🎉 پاداش دعوت شما واریز شد",
    "یک کاربر جدید با لینک دعوت شما عضو شد :",
    [
      `💵 مبلغ پاداش : ${cpMoney(rewardToman)}`,
      `💳 موجودی فعلی : ${cpMoney(balance)}`,
      `👥 کل دعوت‌ها : ${cpFa(total)} نفر`,
    ],
    "💡 با دعوت دوستان بیشتر، موجودی کیف پول خود را رایگان افزایش دهید 💙",
  );
export const referralRewardKeyboard = (fa = true): InlineKeyboard =>
  new InlineKeyboard()
    .text(KEEP_ROW + (fa ? "🎁 لینک دعوت من" : "🎁 My invite link"), "menu:referrals")
    .text(fa ? "🛒 خرید سرویس" : "🛒 Buy service", "menu:buy")
    .row()
    .text(KEEP_ROW + (fa ? "👛 کیف پول" : "👛 Wallet"), "menu:wallet")
    .text(fa ? "🔙 منوی اصلی" : "🔙 Main menu", "menu:home");

/** Tells the inviter that a friend joined and the reward was already credited; best-effort only. */
export async function notifyReferralJoinReward(
  api: Api,
  reward: { referrerUserId: number; rewardToman: number; newBalance: number },
): Promise<void> {
  try {
    const referrer = await getUserById(reward.referrerUserId);
    if (!referrer) return;
    const language = referrer.language;
    const text =
      language === "fa"
        ? referralRewardText(
            reward.rewardToman,
            reward.newBalance,
            (await referralStats(referrer.id)).total,
          )
        : messages[language].referralJoinRewarded(
            formatToman(reward.rewardToman, language),
            formatToman(reward.newBalance, language),
          );
    await api.sendMessage(referrer.telegramId, text, {
      ...HTML,
      reply_markup: referralRewardKeyboard(language === "fa"),
    });
  } catch (error) {
    logger.error(
      {
        operation: "referral_notify",
        detail: error instanceof Error ? error.message : String(error),
      },
      "Referral notification failed",
    );
  }
}
