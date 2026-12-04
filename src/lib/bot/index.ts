import { Bot } from "grammy";
import { logger } from "./logger";
import { registerBotHandlers } from "./handlers";
import { useTwoColumnKeyboards } from "./keyboard-layout";

let cached: Bot | null = null;

export function botToken(): string {
  const token =
    process.env["TELEGRAM_BOT_TOKEN"] ?? process.env["BOT_TOKEN"] ?? "";
  if (!token) {
    throw new Error("TELEGRAM_BOT_TOKEN is not configured.");
  }
  return token;
}

export async function getBot(): Promise<Bot> {
  if (cached) return cached;
  const bot = new Bot(botToken());
  useTwoColumnKeyboards(bot.api);
  registerBotHandlers(bot);
  bot.catch((error) => {
    logger.error(
      {
        updateId: error.ctx?.update?.update_id,
        errorType:
          error.error instanceof Error ? error.error.constructor.name : "UnknownError",
        detail: error.error instanceof Error ? error.error.message : String(error.error),
        operation: "telegram_update",
      },
      "Unhandled Telegram update failed",
    );
  });
  await bot.init();
  cached = bot;
  return bot;
}

export function webhookSecretToken(): string {
  // Telegram only allows A-Z, a-z, 0-9, _ and - in the secret token header.
  const token = botToken();
  let hash = 5381;
  for (let i = 0; i < token.length; i += 1) {
    hash = ((hash << 5) + hash + token.charCodeAt(i)) >>> 0;
  }
  return `apexnet_${hash.toString(36)}_${token.split(":")[0]}`;
}
