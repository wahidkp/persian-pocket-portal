import { InlineKeyboard, type Api } from "grammy";
import { adminDb, unwrap } from "./db.server";
import { logger } from "./logger";

export type ThankYou = { imageFileId: string | null; text: string; isEnabled: boolean };

export const CAPTION_LIMIT = 1024;
export const TEXT_LIMIT = 4096;

export async function getThankYou(): Promise<ThankYou> {
  const row: any = unwrap(
    await adminDb().from("purchase_thank_you_message").select("*").eq("id", 1).maybeSingle(),
  );
  return {
    imageFileId: row?.image_file_id ?? null,
    text: row?.text ?? "",
    isEnabled: row?.is_enabled ?? false,
  };
}

export async function updateThankYou(
  values: Partial<{ image_file_id: string | null; text: string; is_enabled: boolean }>,
) {
  unwrap(
    await adminDb()
      .from("purchase_thank_you_message")
      .upsert({
        id: 1,
        text: "",
        ...(await currentRaw()),
        ...values,
        updated_at: new Date().toISOString(),
      })
      .select("id"),
  );
}

async function currentRaw() {
  const row: any = unwrap(
    await adminDb()
      .from("purchase_thank_you_message")
      .select("image_file_id, text, is_enabled")
      .eq("id", 1)
      .maybeSingle(),
  );
  return row ?? {};
}

/** Markdown-lite (**bold**, __italic__, `code`) → Telegram HTML, everything else escaped. */
export function renderThankYouText(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\*\*(.+?)\*\*/gs, "<b>$1</b>")
    .replace(/__(.+?)__/gs, "<i>$1</i>")
    .replace(/`([^`]+)`/g, "<code>$1</code>");
}

/** Fixed action buttons; reuse the bot's existing menu callbacks. */
export function thankYouKeyboard(): InlineKeyboard {
  return new InlineKeyboard()
    .text("🎁 دعوت دوستان", "menu:referrals")
    .text("💬 پشتیبانی", "menu:support")
    .row()
    .text("📦 سرویس من", "menu:services");
}

export async function sendThankYou(
  api: Api,
  chatId: number | string,
  msg: ThankYou,
): Promise<void> {
  const text = renderThankYouText(msg.text);
  const opts = { parse_mode: "HTML" as const, reply_markup: thankYouKeyboard() };
  if (msg.imageFileId) await api.sendPhoto(chatId, msg.imageFileId, { ...opts, caption: text });
  else
    await api.sendMessage(chatId, text, { ...opts, link_preview_options: { is_disabled: true } });
}

/** Sent after a successful purchase; never breaks the purchase flow. */
export async function sendThankYouIfEnabled(api: Api, chatId: number | string): Promise<void> {
  try {
    const msg = await getThankYou();
    if (msg.isEnabled && msg.text.trim()) await sendThankYou(api, chatId, msg);
  } catch (error) {
    logger.error({ err: error, operation: "thank_you_message" }, "Thank-you message failed");
  }
}
