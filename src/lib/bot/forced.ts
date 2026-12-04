import { GrammyError, InlineKeyboard, type Api, type Context } from "grammy";
import { adminDb, unwrap, type User } from "./db.server";
import { logger } from "./logger";
import { getUser, setChatState } from "./repository";
import { audit, isAdminId } from "./admin";

/* =====================================================================
 * Forced channel membership (عضویت اجباری): user gate + admin screens.
 * Template: <b>title</b> / description / data lines "{e} {label} : {value}" / 💡 tip
 * ===================================================================== */

export const MAX_CHANNELS = 5;
const PAGE = 8;
const VERIFY_TTL_MS = 10 * 60 * 1000;

const FA_NUM = new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 0 });
const fa = (v: number) => FA_NUM.format(Math.round(v));
const esc = (s: string | null | undefined) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
const JDATE = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
  year: "numeric",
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
/** RTL mark (U+200F) — see admin.ts's markLine/markTitle for the full rationale; this
 * module has its own local message builder (it doesn't import admin.ts's/admin-ui.ts's),
 * so it applies the same anchoring here to stay consistent with the rest of the panel. */
const RLM = "\u200F";
const EMOJI_LEAD = /^((?:\p{Emoji}\uFE0F?)+)(\s+)/u;
const markLine = (s: string): string => (s.startsWith(RLM) ? s : RLM + s);
function markTitle(inner: string): string {
  if (inner.startsWith(RLM)) return inner;
  const lead = inner.match(EMOJI_LEAD);
  return lead ? lead[0] + RLM + inner.slice(lead[0].length) : RLM + inner;
}
const when = (d: Date) => `${RLM}${JDATE.format(d)} - ${JTIME.format(d)}`;
const tehranDay = () =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Tehran",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

/** One message: title, description, consecutive data lines, tip. Every line is anchored
 * with the RTL mark automatically (see markLine/markTitle). */
export function FM(title: string, desc: string, lines: string[], tip: string): string {
  const parts = [`<b>${markTitle(title)}</b>`, markLine(desc)];
  if (lines.length) parts.push(lines.map(markLine).join("\n"));
  parts.push(markLine(`💡 ${tip}`));
  return parts.join("\n\n");
}
const L = (emoji: string, label: string, value: string | number) =>
  markLine(`${emoji} ${label}: ${typeof value === "number" ? fa(value) : value}`);

const HTML = { parse_mode: "HTML" as const, link_preview_options: { is_disabled: true } };
const NAV: [string, string][] = [
  ["↩️ بازگشت", "admin:fc"],
  ["🏠 منوی اصلی", "admin:home"],
];
const CANCEL: [string, string] = ["❌ انصراف", "admin:cancel"];
function kb(...rows: ([string, string] | null | false)[][]): InlineKeyboard {
  const k = new InlineKeyboard();
  for (const row of rows) {
    const items = row.filter((b): b is [string, string] => !!b);
    if (!items.length) continue;
    for (const [l, d] of items) k.text(l, d);
    k.row();
  }
  return k;
}

/* ============ data ============ */

export type ForcedChannel = {
  id: string;
  chatId: number;
  username: string | null;
  title: string;
  inviteLink: string | null;
  isPrivate: boolean;
  enabled: boolean;
  botIsAdmin: boolean;
  createdAt: Date;
};
const mapCh = (r: any): ForcedChannel => ({
  id: String(r.id),
  chatId: Number(r.chat_id),
  username: r.username ?? null,
  title: String(r.title),
  inviteLink: r.invite_link ?? null,
  isPrivate: !!r.is_private,
  enabled: !!r.enabled,
  botIsAdmin: !!r.bot_is_admin,
  createdAt: new Date(r.created_at),
});
const chName = (c: { username: string | null; title: string }) =>
  esc(c.username ? `@${c.username}` : c.title);
const chLink = (c: ForcedChannel) => (c.username ? `https://t.me/${c.username}` : c.inviteLink);

async function getEnabled(): Promise<boolean> {
  const row = unwrap(
    await adminDb().from("apexnet_forced_settings").select("enabled").eq("id", true).maybeSingle(),
  ) as any;
  return row?.enabled === true;
}
export const forcedMembershipEnabled = getEnabled;
async function setEnabled(enabled: boolean) {
  unwrap(
    await adminDb()
      .from("apexnet_forced_settings")
      .upsert({ id: true, enabled, updated_at: new Date().toISOString() })
      .select("id"),
  );
  if (enabled) await clearVerified();
}
async function listChannels(): Promise<ForcedChannel[]> {
  return (
    (unwrap(
      await adminDb().from("apexnet_forced_channels").select("*").order("created_at"),
    ) as any[]) ?? []
  ).map(mapCh);
}
async function getChannel(id: string): Promise<ForcedChannel | null> {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
  const r = unwrap(
    await adminDb().from("apexnet_forced_channels").select("*").eq("id", id).maybeSingle(),
  );
  return r ? mapCh(r) : null;
}
async function updateChannel(id: string, patch: Record<string, unknown>) {
  unwrap(await adminDb().from("apexnet_forced_channels").update(patch).eq("id", id).select("id"));
}
async function clearVerified() {
  unwrap(
    await adminDb()
      .from("apexnet_forced_verified")
      .delete()
      .not("telegram_id", "is", null)
      .select("telegram_id"),
  );
}
async function incStat(passed: boolean) {
  const { error } = await adminDb().rpc("apexnet_forced_stat_inc", {
    p_day: tehranDay(),
    p_passed: passed,
  });
  if (error)
    logger.warn(
      { operation: "forced_stats", detail: error.message },
      "Forced stats increment failed",
    );
}
async function todayStats() {
  const r = unwrap(
    await adminDb()
      .from("apexnet_forced_stats")
      .select("passed, rejected")
      .eq("day", tehranDay())
      .maybeSingle(),
  ) as any;
  return { passed: Number(r?.passed ?? 0), rejected: Number(r?.rejected ?? 0) };
}
/** Turns the feature off when no enabled channel with bot admin remains. Returns true if it switched off. */
async function autoOffIfEmpty(): Promise<boolean> {
  if (!(await getEnabled())) return false;
  const active = (await listChannels()).filter((c) => c.enabled && c.botIsAdmin);
  if (active.length) return false;
  await setEnabled(false);
  return true;
}

/* ============ membership check ============ */

const BOT_ACCESS_ERRORS = [
  "chat not found",
  "bot is not a member",
  "not enough rights",
  "member list is inaccessible",
  "bot was kicked",
  "chat_admin_required",
];

type CheckResult = { missing: ForcedChannel[]; errors: number; checked: number };

async function checkMembership(
  api: Api,
  userId: number,
  channels: ForcedChannel[],
): Promise<CheckResult> {
  const missing: ForcedChannel[] = [];
  let errors = 0;
  await Promise.all(
    channels.map(async (c) => {
      try {
        const m: any = await api.getChatMember(c.chatId, userId);
        const member =
          m.status === "creator" ||
          m.status === "administrator" ||
          m.status === "member" ||
          (m.status === "restricted" && m.is_member === true);
        if (!member) missing.push(c);
      } catch (error) {
        const desc = error instanceof GrammyError ? error.description.toLowerCase() : "";
        if (
          error instanceof GrammyError &&
          (desc.includes("user not found") || desc.includes("participant_id_invalid"))
        ) {
          missing.push(c);
          return;
        }
        if (
          error instanceof GrammyError &&
          (error.error_code === 403 || BOT_ACCESS_ERRORS.some((e) => desc.includes(e)))
        ) {
          await updateChannel(c.id, { bot_is_admin: false }).catch(() => undefined);
          logger.warn(
            { operation: "forced_check", detail: desc },
            "Bot lost access to forced channel",
          );
          return;
        }
        errors++;
        logger.warn(
          {
            operation: "forced_check",
            detail: error instanceof Error ? error.message : String(error),
          },
          "Forced membership check failed open",
        );
      }
    }),
  );
  missing.sort((a, b) => channels.indexOf(a) - channels.indexOf(b));
  return { missing, errors, checked: channels.length };
}

async function activeChannels(): Promise<ForcedChannel[]> {
  if (!(await getEnabled())) return [];
  return (await listChannels()).filter((c) => c.enabled && c.botIsAdmin);
}
async function isVerified(telegramId: number): Promise<boolean> {
  const r = unwrap(
    await adminDb()
      .from("apexnet_forced_verified")
      .select("verified_at")
      .eq("telegram_id", telegramId)
      .maybeSingle(),
  ) as any;
  return !!r && Date.now() - new Date(r.verified_at).getTime() < VERIFY_TTL_MS;
}
async function markVerified(telegramId: number) {
  unwrap(
    await adminDb()
      .from("apexnet_forced_verified")
      .upsert({ telegram_id: telegramId, verified_at: new Date().toISOString() })
      .select("telegram_id"),
  );
}

/* ============ user messages ============ */

export function gateMessage(
  channels: ForcedChannel[],
  extra?: InlineKeyboard,
): { text: string; keyboard: InlineKeyboard } {
  const channelPhrase =
    channels.length === 1 ? "کانال" : channels.length === 2 ? "هر دو کانال" : "همهٔ کانال‌های";
  const text = `🔐 <b>کاربر گرامی، خوش آمدید.</b>\n\nبرای استفاده از خدمات ربات ApexNet، لطفاً ابتدا در ${channelPhrase} رسمی زیر عضو شوید و سپس دکمهٔ «✅ عضو شدم» را انتخاب نمایید.\n\nبا سپاس از همراهی شما 🌱`;
  const k = new InlineKeyboard();
  for (const c of channels) {
    const url = chLink(c);
    if (url)
      k.url(
        `📢 ${c.title?.trim() || (c.username ? "@" + c.username : "کانال رسمی ApexNet")}`,
        url,
      ).row();
  }
  k.text("✅ عضو شدم", "fc:check").row();
  if (extra)
    for (const row of extra.inline_keyboard) {
      for (const b of row) k.add(b);
      k.row();
    }
  return { text, keyboard: k };
}
const VERIFIED_MSG = "✅ عضویت شما تأیید شد\n\nحالا می‌توانید از امکانات ربات استفاده کنید.";
const CHECK_FAILED_MSG = FM(
  "⚠️ بررسی ناموفق",
  "الان نمی‌تونیم عضویتت رو بررسی کنیم.",
  [],
  "چند لحظه دیگه دوباره امتحان کن.",
);
const STILL_MISSING = "هنوز در همه‌ی کانال‌ها عضو نشدی. بعد از عضویت دوباره بزن.";

/* ============ usage guard ============ */

/**
 * Runs inside the text/callback dispatchers only. Admins, blocked users
 * (existing logic handles them) and non-private chats pass through untouched.
 * Fails open on any unexpected error.
 */
export async function forcedUsageGuard(
  ctx: Context,
  onPassed: (ctx: Context, user: User | undefined) => Promise<void>,
): Promise<boolean> {
  if (
    ctx.chat?.type !== "private" ||
    !ctx.from ||
    ctx.from.is_bot ||
    (await isAdminId(ctx.from.id))
  )
    return false;
  if (/^\/start(?:@\w+)?(?:\s|$)/i.test(ctx.message?.text ?? "")) return false;
  if (!ctx.message && !ctx.callbackQuery) return false;
  if (ctx.callbackQuery?.data === "fc:check") {
    const user = await getUser(String(ctx.from.id));
    if (user?.status === "blocked") return false;
    await handleCheck(ctx, onPassed);
    return true;
  }

  let block: ForcedChannel[] | null = null;
  try {
    const channels = await activeChannels();
    if (channels.length) {
      const user = await getUser(String(ctx.from.id));
      if (user?.status !== "blocked" && !(await isVerified(ctx.from.id))) {
        const res = await checkMembership(ctx.api, ctx.from.id, channels);
        if (!res.missing.length) {
          await markVerified(ctx.from.id);
          await incStat(true);
        } else {
          block = channels;
          await incStat(false);
        }
      }
    }
  } catch (error) {
    logger.error({ err: error, operation: "forced_gate" }, "Forced gate failed open");
    block = null;
  }
  if (!block) return false;
  const { text, keyboard } = gateMessage(block);
  if (ctx.callbackQuery)
    await ctx
      .answerCallbackQuery({ text: "📌 اول در کانال‌ها عضو شو.", show_alert: true })
      .catch(() => undefined);
  await ctx.reply(text, { ...HTML, reply_markup: keyboard });
  return true;
}

async function handleCheck(
  ctx: Context,
  onPassed: (ctx: Context, user: User | undefined) => Promise<void>,
) {
  const from = ctx.from;
  if (!from) return;
  try {
    const channels = await activeChannels();
    const res = channels.length
      ? await checkMembership(ctx.api, from.id, channels)
      : { missing: [], errors: 0, checked: 0 };
    if (res.checked > 0 && res.errors === res.checked) {
      await ctx.answerCallbackQuery().catch(() => undefined);
      await editOrSend(
        ctx,
        CHECK_FAILED_MSG,
        new InlineKeyboard().text("🔄 تلاش دوباره", "fc:check"),
      );
      return;
    }
    if (res.missing.length) {
      await ctx
        .answerCallbackQuery({ text: STILL_MISSING, show_alert: true })
        .catch(() => undefined);
      const { text, keyboard } = gateMessage(channels);
      await editOrSend(ctx, text, keyboard, true);
      return;
    }
    await ctx.answerCallbackQuery().catch(() => undefined);
    await markVerified(from.id);
    await incStat(true);
    await editOrSend(ctx, VERIFIED_MSG);
    await onPassed(ctx, await getUser(String(from.id)));
  } catch (error) {
    logger.error({ err: error, operation: "forced_check_button" }, "Forced check failed");
    await ctx.answerCallbackQuery().catch(() => undefined);
    await editOrSend(
      ctx,
      CHECK_FAILED_MSG,
      new InlineKeyboard().text("🔄 تلاش دوباره", "fc:check"),
    );
  }
}

async function editOrSend(ctx: Context, text: string, keyboard?: InlineKeyboard, editOnly = false) {
  const msg = ctx.callbackQuery?.message;
  if (msg && "message_id" in msg) {
    try {
      await ctx.api.editMessageText(
        msg.chat.id,
        msg.message_id,
        text,
        keyboard ? { ...HTML, reply_markup: keyboard } : HTML,
      );
      return;
    } catch (error) {
      if (error instanceof Error && error.message.includes("message is not modified")) return;
    }
  }
  if (editOnly) return;
  await ctx.reply(text, keyboard ? { ...HTML, reply_markup: keyboard } : HTML);
}

/* ============ admin side ============ */

async function adminEdit(ctx: Context, text: string, keyboard?: InlineKeyboard) {
  if (ctx.callbackQuery) return editOrSend(ctx, text, keyboard);
  await ctx.reply(text, keyboard ? { ...HTML, reply_markup: keyboard } : HTML);
}
const status = (on: boolean) => L(on ? "🟢" : "⚪", "وضعیت", on ? "فعال" : "غیرفعال");

async function home(ctx: Context) {
  const [enabled, channels, stats] = await Promise.all([
    getEnabled(),
    listChannels(),
    todayStats(),
  ]);
  if (!channels.length) {
    await adminEdit(
      ctx,
      FM(
        "📌 عضویت اجباری",
        "هنوز کانالی برای عضویت اجباری ثبت نشده است.",
        [L("⚪", "وضعیت", "غیرفعال"), L("📢", "کانال‌ها", "—")],
        "با «➕ افزودن کانال» شروع کنید.",
      ),
      kb(
        [["➕ افزودن کانال", "admin:fcadd"]],
        [
          ["↩️ بازگشت", "admin:comms"],
          ["🏠 منوی اصلی", "admin:home"],
        ],
      ),
    );
    return;
  }
  const active = channels.filter((c) => c.enabled).length;
  await adminEdit(
    ctx,
    FM(
      "📌 عضویت اجباری",
      "کاربران برای استفاده از ربات باید در کانال‌های زیر عضو باشند.",
      [
        status(enabled),
        L("📢", "کانال‌ها", active),
        L("✅", "بررسی موفق امروز", stats.passed),
        L("🚫", "ردشده امروز", stats.rejected),
      ],
      "ربات باید در هر کانال ادمین باشد تا عضویت را بررسی کند.",
    ),
    kb(
      [
        ["📢 کانال‌ها", "admin:fcl"],
        channels.length < MAX_CHANNELS && ["➕ افزودن کانال", "admin:fcadd"],
      ],
      [
        [enabled ? "⚪ غیرفعال کردن" : "🟢 فعال کردن", "admin:fctg"],
        ["👁 پیش‌نمایش", "admin:fcpv"],
      ],
      [
        ["↩️ بازگشت", "admin:comms"],
        ["🏠 منوی اصلی", "admin:home"],
      ],
    ),
  );
}

async function toggleGlobal(ctx: Context, adminId: string) {
  const enabled = await getEnabled();
  const channels = await listChannels();
  if (enabled) {
    await setEnabled(false);
    await audit(adminId, "forced_off", "forced_settings", null);
    await adminEdit(
      ctx,
      FM(
        "⚪ عضویت اجباری غیرفعال شد",
        "کاربران بدون عضویت هم می‌توانند از ربات استفاده کنند.",
        [L("📢", "کانال‌های ثبت‌شده", channels.length)],
        "هر وقت خواستید دوباره فعالش کنید.",
      ),
      kb([
        ["📌 عضویت اجباری", "admin:fc"],
        ["🏠 منوی اصلی", "admin:home"],
      ]),
    );
    return;
  }
  const active = channels.filter((c) => c.enabled && c.botIsAdmin);
  if (!active.length) {
    await adminEdit(
      ctx,
      FM(
        "⚠️ فعال‌سازی ممکن نیست",
        "هیچ کانال فعالی ثبت نشده است.",
        [L("📢", "کانال‌های فعال", "—")],
        "اول یک کانال اضافه کنید.",
      ),
      kb([
        ["➕ افزودن کانال", "admin:fcadd"],
        ["↩️ بازگشت", "admin:fc"],
      ]),
    );
    return;
  }
  await setEnabled(true);
  await audit(adminId, "forced_on", "forced_settings", null, { channels: active.length });
  await adminEdit(
    ctx,
    FM(
      "🟢 عضویت اجباری فعال شد",
      "از همین حالا کاربران باید عضو کانال‌ها باشند.",
      [L("📢", "کانال‌های فعال", active.length)],
      "ادمین‌ها از این بررسی معاف هستند.",
    ),
    kb([
      ["📌 عضویت اجباری", "admin:fc"],
      ["🏠 منوی اصلی", "admin:home"],
    ]),
  );
}

async function list(ctx: Context, page: number) {
  const channels = await listChannels();
  const enabled = channels.filter((c) => c.enabled).length;
  const slice = channels.slice(page * PAGE, page * PAGE + PAGE);
  const pager: [string, string][] = [];
  if (page > 0) pager.push(["◀️ قبلی", `admin:fcl:p:${page - 1}`]);
  if ((page + 1) * PAGE < channels.length) pager.push(["بعدی ▶️", `admin:fcl:p:${page + 1}`]);
  await adminEdit(
    ctx,
    FM(
      "📢 کانال‌ها",
      "کانال‌های عضویت اجباری.",
      [
        L("🔢", "تعداد کل", channels.length),
        L("🟢", "فعال", enabled),
        L("⚪", "غیرفعال", channels.length - enabled),
      ],
      "یک کانال را برای مدیریت انتخاب کنید.",
    ),
    kb(
      ...slice.map((c): [string, string][] => [
        [
          `${!c.enabled ? "⚪" : c.botIsAdmin ? "🟢" : "⚠️"} ${c.username ? "@" + c.username : c.title}`,
          `admin:fc1:${c.id}`,
        ],
      ]),
      [channels.length < MAX_CHANNELS && ["➕ افزودن کانال", "admin:fcadd"]],
      pager,
      NAV,
    ),
  );
}

async function channelPage(ctx: Context, c: ForcedChannel) {
  const tipText = !c.enabled
    ? "این کانال فعلاً بررسی نمی‌شود."
    : !c.botIsAdmin
      ? "تا ادمین‌شدن ربات، این کانال بررسی نمی‌شود."
      : "با «غیرفعال کردن»، عضویت در این کانال دیگر لازم نیست.";
  await adminEdit(
    ctx,
    FM(
      `📢 ${chName(c)}`,
      "جزئیات کانال عضویت اجباری.",
      [
        status(c.enabled),
        c.botIsAdmin ? L("🤖", "دسترسی ربات", "ادمین") : L("⚠️", "دسترسی ربات", "ادمین نیست"),
        L("🔗", "لینک", esc(chLink(c)) || "—"),
        L("🕒", "افزوده‌شده", when(c.createdAt)),
      ],
      tipText,
    ),
    kb(
      [
        ["🩺 بررسی ربات", `admin:fcchk:${c.id}`],
        c.isPrivate && ["✏️ ویرایش لینک", `admin:fcln:${c.id}`],
      ],
      [
        [c.enabled ? "⚪ غیرفعال کردن" : "🟢 فعال کردن", `admin:fcct:${c.id}`],
        ["🗑 حذف", `admin:fcdel:${c.id}`],
      ],
      [
        ["↩️ بازگشت", "admin:fcl"],
        ["🏠 منوی اصلی", "admin:home"],
      ],
    ),
  );
}

async function botIsAdminIn(ctx: Context, chatId: number): Promise<boolean> {
  try {
    const m: any = await ctx.api.getChatMember(chatId, ctx.me.id);
    return m.status === "administrator" || m.status === "creator";
  } catch {
    return false;
  }
}

const ADD_PROMPT = FM(
  "➕ افزودن کانال",
  "آیدی کانال را بفرستید یا یک پیام از کانال را به ربات فوروارد کنید.",
  [],
  "مثال: @ApexNet. برای کانال خصوصی، پیام را فوروارد کنید.",
);
const BAD_ID = FM(
  "⚠️ آیدی نامعتبر",
  "آیدی باید با @ شروع شود و ۵ تا ۳۲ حرف انگلیسی، عدد یا _ باشد.",
  [],
  "دوباره بفرستید یا پیامی از کانال فوروارد کنید.",
);
const BAD_LINK = FM(
  "⚠️ لینک نامعتبر",
  "لینک دعوت باید با https://t.me/ شروع شود.",
  [],
  "لینک را دوباره بفرستید.",
);
const notAdminMsg = (name: string) =>
  FM(
    "⚠️ ربات ادمین نیست",
    "ربات باید در این کانال ادمین باشد تا عضویت را بررسی کند.",
    [L("📢", "کانال", name)],
    "ربات را ادمین کنید و «🔄 بررسی دوباره» را بزنید.",
  );
const limitMsg = (n: number) =>
  FM(
    "⚠️ سقف کانال‌ها پر شده است",
    `حداکثر ${fa(MAX_CHANNELS)} کانال می‌توانید ثبت کنید.`,
    [L("📢", "کانال‌های ثبت‌شده", n)],
    "برای افزودن کانال جدید، یکی از قبلی‌ها را حذف کنید.",
  );
const validInvite = (s: string) => /^https:\/\/t\.me\/(\+|joinchat\/)[\w-]+$/i.test(s);

async function startAdd(ctx: Context, adminUserId: number | null) {
  const channels = await listChannels();
  if (channels.length >= MAX_CHANNELS) {
    await adminEdit(
      ctx,
      limitMsg(channels.length),
      kb([
        ["📢 کانال‌ها", "admin:fcl"],
        ["↩️ بازگشت", "admin:fc"],
      ]),
    );
    return;
  }
  if (adminUserId) await setChatState(adminUserId, "admin:fcadd");
  await adminEdit(ctx, ADD_PROMPT, kb([CANCEL]));
}

/** Resolve + verify a chat for adding; replies itself on any failure. */
async function resolveAndAdd(
  ctx: Context,
  adminId: string,
  adminUserId: number,
  ref: string | number,
  inputLabel: string,
) {
  let chat: any;
  try {
    chat = await ctx.api.getChat(ref);
  } catch {
    chat = null;
  }
  if (!chat || (chat.type !== "channel" && chat.type !== "supergroup")) {
    await setChatState(adminUserId, "admin:fcadd");
    await ctx.reply(
      FM(
        "⚠️ کانال پیدا نشد",
        "کانالی با این آیدی وجود ندارد یا ربات به آن دسترسی ندارد.",
        [L("📢", "ورودی", esc(inputLabel))],
        "آیدی را بررسی کنید و دوباره بفرستید.",
      ),
      { ...HTML, reply_markup: kb([CANCEL]) },
    );
    return;
  }
  const info = {
    username: chat.username ?? null,
    title: String(chat.title ?? chat.username ?? chat.id),
  };
  const channels = await listChannels();
  const dup = channels.find((c) => c.chatId === Number(chat.id));
  if (dup) {
    await setChatState(adminUserId, null);
    await ctx.reply(
      FM(
        "⚠️ کانال تکراری",
        "این کانال قبلاً در فهرست ثبت شده است.",
        [L("📢", "کانال", chName(dup)), status(dup.enabled)],
        "برای تغییر، آن را از فهرست کانال‌ها انتخاب کنید.",
      ),
      {
        ...HTML,
        reply_markup: kb([
          ["📢 کانال‌ها", "admin:fcl"],
          ["↩️ بازگشت", "admin:fc"],
        ]),
      },
    );
    return;
  }
  if (channels.length >= MAX_CHANNELS) {
    await setChatState(adminUserId, null);
    await ctx.reply(limitMsg(channels.length), {
      ...HTML,
      reply_markup: kb([
        ["📢 کانال‌ها", "admin:fcl"],
        ["↩️ بازگشت", "admin:fc"],
      ]),
    });
    return;
  }
  if (!(await botIsAdminIn(ctx, Number(chat.id)))) {
    await setChatState(adminUserId, "admin:fcadd");
    await ctx.reply(notAdminMsg(chName(info)), {
      ...HTML,
      reply_markup: kb([["🔄 بررسی دوباره", `admin:fcretry:${chat.id}`], CANCEL]),
    });
    return;
  }
  if (!info.username) {
    await setChatState(adminUserId, `admin:fcadd:link:${chat.id}`);
    await ctx.reply(
      FM(
        "🔗 لینک دعوت",
        "این کانال خصوصی است. لینک دعوت آن را بفرستید.",
        [L("📢", "کانال", esc(info.title))],
        "کاربران با همین لینک عضو می‌شوند.",
      ),
      { ...HTML, reply_markup: kb([CANCEL]) },
    );
    return;
  }
  await insertChannel(ctx, adminId, adminUserId, {
    chatId: Number(chat.id),
    username: info.username,
    title: info.title,
    inviteLink: null,
  });
}

async function insertChannel(
  ctx: Context,
  adminId: string,
  adminUserId: number,
  c: { chatId: number; username: string | null; title: string; inviteLink: string | null },
) {
  const row = unwrap(
    await adminDb()
      .from("apexnet_forced_channels")
      .insert({
        chat_id: c.chatId,
        username: c.username,
        title: c.title,
        invite_link: c.inviteLink,
        is_private: !c.username,
        enabled: true,
        bot_is_admin: true,
      })
      .select("*")
      .single(),
  );
  await setChatState(adminUserId, null);
  await clearVerified();
  await audit(adminId, "forced_channel_add", "forced_channel", String((row as any).id), {
    chatId: c.chatId,
    username: c.username,
  });
  const count = (await listChannels()).length;
  const on = await getEnabled();
  await ctx.reply(
    FM(
      "✅ کانال اضافه شد",
      "عضویت در این کانال از همین حالا اجباری است.",
      [L("📢", "کانال", chName(c)), L("🟢", "وضعیت", "فعال"), L("🤖", "دسترسی ربات", "ادمین")],
      on
        ? "کاربران برای ادامه باید عضو شوند."
        : "عضویت اجباری هنوز خاموش است؛ از صفحه‌ی اصلی فعالش کنید.",
    ),
    {
      ...HTML,
      reply_markup: kb(
        [count < MAX_CHANNELS && ["➕ کانال بعدی", "admin:fcadd"], ["📢 کانال‌ها", "admin:fcl"]],
        NAV,
      ),
    },
  );
}

/** Admin text input for forced-membership chat states. Returns true when handled. */
export async function forcedAdminText(
  ctx: Context,
  admin: User,
  state: string,
  text: string,
  adminId: string,
): Promise<boolean> {
  if (state === "admin:fcadd") {
    const fwd: any = (ctx.message as any)?.forward_origin;
    if (fwd?.type === "channel" && fwd.chat?.id) {
      await resolveAndAdd(
        ctx,
        adminId,
        admin.id,
        Number(fwd.chat.id),
        String(fwd.chat.title ?? fwd.chat.id),
      );
      return true;
    }
    const t = text.trim();
    let ref: string | number | null = null;
    const link = t.match(/^(?:https?:\/\/)?(?:t\.me|telegram\.me)\/([A-Za-z0-9_]{5,32})\/?$/i);
    if (/^-?\d{5,20}$/.test(t)) ref = Number(t);
    else if (link) ref = `@${link[1]}`;
    else if (/^@?[A-Za-z][A-Za-z0-9_]{4,31}$/.test(t)) ref = `@${t.replace(/^@/, "")}`;
    if (ref === null) {
      await ctx.reply(BAD_ID, { ...HTML, reply_markup: kb([CANCEL]) });
      return true;
    }
    await resolveAndAdd(ctx, adminId, admin.id, ref, t);
    return true;
  }
  let m = state.match(/^admin:fcadd:link:(-?\d+)$/);
  if (m) {
    const t = text.trim();
    if (!validInvite(t)) {
      await ctx.reply(BAD_LINK, { ...HTML, reply_markup: kb([CANCEL]) });
      return true;
    }
    let title = m[1]!;
    try {
      const chat: any = await ctx.api.getChat(Number(m[1]));
      title = String(chat.title ?? title);
    } catch {
      /* keep id */
    }
    if ((await listChannels()).some((c) => c.chatId === Number(m![1]))) {
      await setChatState(admin.id, null);
      await home(ctx);
      return true;
    }
    await insertChannel(ctx, adminId, admin.id, {
      chatId: Number(m[1]),
      username: null,
      title,
      inviteLink: t,
    });
    return true;
  }
  m = state.match(/^admin:fcln:([0-9a-f-]{36})$/i);
  if (m) {
    const c = await getChannel(m[1]!);
    if (!c) {
      await setChatState(admin.id, null);
      await home(ctx);
      return true;
    }
    const t = text.trim();
    if (!validInvite(t)) {
      await ctx.reply(BAD_LINK, { ...HTML, reply_markup: kb([CANCEL]) });
      return true;
    }
    await updateChannel(c.id, { invite_link: t });
    await setChatState(admin.id, null);
    await audit(adminId, "forced_channel_link", "forced_channel", c.id);
    await ctx.reply(
      FM(
        "✅ ذخیره شد",
        "لینک دعوت به‌روزرسانی شد.",
        [L("📢", "کانال", chName(c)), L("🔗", "لینک", esc(t))],
        "کاربران از همین حالا با لینک جدید عضو می‌شوند.",
      ),
      {
        ...HTML,
        reply_markup: kb(
          [
            ["📢 صفحه‌ی کانال", `admin:fc1:${c.id}`],
            ["📌 عضویت اجباری", "admin:fc"],
          ],
          [["🏠 منوی اصلی", "admin:home"]],
        ),
      },
    );
    return true;
  }
  return false;
}

/** Callback router for admin:fc* (admin-only check is done by the caller). */
export async function forcedAdminRoute(
  ctx: Context,
  a: string,
  b: string | undefined,
  c: string | undefined,
  adminId: string,
  adminUserId: number | null,
): Promise<boolean> {
  switch (a) {
    case "fc":
      await home(ctx);
      return true;
    case "fctg": {
      // Disabling drops the membership gate for everyone at once, so it needs the
      // standard two-step confirmation; re-enabling does not.
      if (await getEnabled()) {
        const channels = await listChannels();
        await adminEdit(
          ctx,
          FM(
            "⚠️ غیرفعال کردن عضویت اجباری",
            "آیا مطمئنید؟ کاربران بدون عضویت در کانال‌ها هم می‌توانند از ربات استفاده کنند.",
            [L("📢", "کانال‌های ثبت‌شده", channels.length)],
            "هر وقت می‌توانید دوباره فعالش کنید.",
          ),
          kb([["⚪ تأیید غیرفعال‌سازی", "admin:fctgoff"], CANCEL]),
        );
        return true;
      }
      await toggleGlobal(ctx, adminId);
      return true;
    }
    case "fctgoff":
      await toggleGlobal(ctx, adminId);
      return true;
    case "fcl":
      await list(ctx, b === "p" && c && /^\d+$/.test(c) ? Number(c) : 0);
      return true;
    case "fcadd":
      await startAdd(ctx, adminUserId);
      return true;
    case "fcretry": {
      if (!adminUserId || !b || !/^-?\d+$/.test(b)) {
        await home(ctx);
        return true;
      }
      await ctx.answerCallbackQuery().catch(() => undefined);
      await resolveAndAdd(ctx, adminId, adminUserId, Number(b), b);
      return true;
    }
    case "fcpv": {
      const active = (await listChannels()).filter((x) => x.enabled && x.botIsAdmin);
      if (!active.length) {
        await adminEdit(
          ctx,
          FM(
            "⚠️ پیش‌نمایش ممکن نیست",
            "هیچ کانال فعالی برای نمایش وجود ندارد.",
            [],
            "اول یک کانال اضافه کنید.",
          ),
          kb([["↩️ بازگشت", "admin:fc"]]),
        );
        return true;
      }
      const { text, keyboard } = gateMessage(active, kb([["↩️ بازگشت", "admin:fc"]]));
      await adminEdit(ctx, text, keyboard);
      return true;
    }
  }
  const ch = b ? await getChannel(b) : null;
  if (!ch) {
    await home(ctx);
    return true;
  }
  switch (a) {
    case "fc1":
      await channelPage(ctx, ch);
      return true;
    case "fcchk": {
      const ok = await botIsAdminIn(ctx, ch.chatId);
      await updateChannel(ch.id, { bot_is_admin: ok });
      if (ok && ch.enabled) await clearVerified();
      await adminEdit(
        ctx,
        FM(
          "🩺 بررسی ربات",
          ok ? "دسترسی ربات در این کانال بررسی شد." : "ربات در این کانال ادمین نیست.",
          [
            L("📢", "کانال", chName(ch)),
            L("🤖", "دسترسی ربات", ok ? "ادمین" : "ادمین نیست"),
            ok ? L("✅", "نتیجه", "آماده") : L("⚠️", "نتیجه", "نیازمند اقدام"),
          ],
          ok
            ? "عضویت این کانال بدون مشکل بررسی می‌شود."
            : "ربات را ادمین کنید و دوباره بررسی کنید.",
        ),
        kb(
          [
            ["🩺 بررسی دوباره", `admin:fcchk:${ch.id}`],
            ["📢 صفحه‌ی کانال", `admin:fc1:${ch.id}`],
          ],
          [["🏠 منوی اصلی", "admin:home"]],
        ),
      );
      return true;
    }
    case "fcln": {
      if (!ch.isPrivate) {
        await channelPage(ctx, ch);
        return true;
      }
      if (adminUserId) await setChatState(adminUserId, `admin:fcln:${ch.id}`);
      await adminEdit(
        ctx,
        FM(
          "✏️ ویرایش لینک",
          "لینک جدید را بفرستید.",
          [L("🔗", "لینک فعلی", esc(ch.inviteLink) || "—")],
          "لینک باید با https://t.me/ شروع شود.",
        ),
        kb([CANCEL]),
      );
      return true;
    }
    case "fcct": {
      const next = !ch.enabled;
      if (!next) {
        // Disabling a single channel also needs confirmation: the membership gate
        // drops for this channel immediately for everyone, same as the global toggle.
        await adminEdit(
          ctx,
          FM(
            "⚠️ غیرفعال کردن کانال",
            "آیا مطمئنید؟ کاربران دیگر برای استفاده از ربات نیازی به عضویت در این کانال ندارند.",
            [L("📢", "کانال", chName(ch))],
            "هر وقت می‌توانید دوباره فعالش کنید.",
          ),
          kb([
            ["⚪ تأیید غیرفعال‌سازی", `admin:fcctoff:${ch.id}`],
            ["❌ انصراف", `admin:fc1:${ch.id}`],
          ]),
        );
        return true;
      }
      const ok = await botIsAdminIn(ctx, ch.chatId);
      if (!ok) {
        await updateChannel(ch.id, { bot_is_admin: false });
        await adminEdit(
          ctx,
          notAdminMsg(chName(ch)),
          kb(
            [
              ["🩺 بررسی ربات", `admin:fcchk:${ch.id}`],
              ["📢 صفحه‌ی کانال", `admin:fc1:${ch.id}`],
            ],
            [["🏠 منوی اصلی", "admin:home"]],
          ),
        );
        return true;
      }
      await updateChannel(ch.id, { enabled: true, bot_is_admin: true });
      await clearVerified();
      await audit(adminId, "forced_channel_enable", "forced_channel", ch.id, { autoOff: false });
      await adminEdit(
        ctx,
        FM(
          "✅ ذخیره شد",
          "وضعیت کانال به‌روزرسانی شد.",
          [L("📢", "کانال", chName(ch)), status(true)],
          "کاربران از همین حالا باید عضو این کانال باشند.",
        ),
        kb(
          [
            ["📢 صفحه‌ی کانال", `admin:fc1:${ch.id}`],
            ["📌 عضویت اجباری", "admin:fc"],
          ],
          [["🏠 منوی اصلی", "admin:home"]],
        ),
      );
      return true;
    }
    case "fcctoff": {
      await updateChannel(ch.id, { enabled: false });
      await clearVerified();
      const off = await autoOffIfEmpty();
      await audit(adminId, "forced_channel_disable", "forced_channel", ch.id, { autoOff: off });
      await adminEdit(
        ctx,
        FM(
          "✅ ذخیره شد",
          "وضعیت کانال به‌روزرسانی شد.",
          [L("📢", "کانال", chName(ch)), status(false)],
          off
            ? "کاربران دیگر ملزم به عضویت در این کانال نیستند. عضویت اجباری هم خودکار غیرفعال شد."
            : "کاربران دیگر ملزم به عضویت در این کانال نیستند.",
        ),
        kb(
          [
            ["📢 صفحه‌ی کانال", `admin:fc1:${ch.id}`],
            ["📌 عضویت اجباری", "admin:fc"],
          ],
          [["🏠 منوی اصلی", "admin:home"]],
        ),
      );
      return true;
    }
    case "fcdel":
      await adminEdit(
        ctx,
        FM(
          "🗑 حذف کانال",
          "این کانال از فهرست عضویت اجباری برداشته می‌شود.",
          [L("📢", "کانال", chName(ch))],
          "اگر فقط می‌خواهید موقتاً کنار برود، «غیرفعال کردن» را بزنید.",
        ),
        kb([
          ["🗑 بله، حذف شود", `admin:fcdelok:${ch.id}`],
          ["❌ انصراف", `admin:fc1:${ch.id}`],
        ]),
      );
      return true;
    case "fcdelok": {
      unwrap(await adminDb().from("apexnet_forced_channels").delete().eq("id", ch.id).select("id"));
      await clearVerified();
      const off = await autoOffIfEmpty();
      await audit(adminId, "forced_channel_delete", "forced_channel", ch.id, {
        chatId: ch.chatId,
        autoOff: off,
      });
      await adminEdit(
        ctx,
        FM(
          "✅ حذف شد",
          "کانال از عضویت اجباری برداشته شد.",
          [L("📢", "کانال", chName(ch))],
          off ? "عضویت اجباری هم خودکار غیرفعال شد." : "هر وقت خواستید دوباره اضافه‌اش کنید.",
        ),
        kb(
          [
            ["📢 کانال‌ها", "admin:fcl"],
            ["📌 عضویت اجباری", "admin:fc"],
          ],
          [["🏠 منوی اصلی", "admin:home"]],
        ),
      );
      return true;
    }
  }
  return false;
}
