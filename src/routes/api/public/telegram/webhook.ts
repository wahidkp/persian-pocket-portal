// ApexNet Telegram webhook endpoint. Requests are verified via X-Telegram-Bot-Api-Secret-Token.
// Secret token is derived from TELEGRAM_BOT_TOKEN at request time (see src/lib/bot/index.ts).
// The webhook is registered on the stable project--<id>-dev URL (re-register after each remix).
import { createFileRoute } from "@tanstack/react-router";
import { webhookCallback } from "grammy";
import { getBot, webhookSecretToken } from "@/lib/bot";
import { logger } from "@/lib/bot/logger";
import { syncConfiguredServers } from "@/lib/bot/server-config";
import { markExpiredServices } from "@/lib/bot/repository";
import { syncBotCommands } from "@/lib/bot/commands";

let bootstrapped: Promise<void> | null = null;

async function bootstrap(): Promise<void> {
  if (!bootstrapped) {
    bootstrapped = (async () => {
      try {
        const servers = await syncConfiguredServers();
        await markExpiredServices();
        await syncBotCommands((await getBot()).api);
        logger.info({ operation: "telegram_bootstrap", servers }, "ApexNet bot ready");
      } catch (error) {
        bootstrapped = null;
        logger.error(
          {
            operation: "telegram_bootstrap",
            detail: error instanceof Error ? error.message : String(error),
          },
          "ApexNet bootstrap failed",
        );
      }
    })();
  }
  return bootstrapped;
}

export const Route = createFileRoute("/api/public/telegram/webhook")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const provided = request.headers.get("x-telegram-bot-api-secret-token") ?? "";
        if (provided !== webhookSecretToken()) {
          return new Response("Unauthorized", { status: 401 });
        }

        await bootstrap();

        try {
          const bot = await getBot();
          // Purchases talk to the 3x-ui panel several times; grammy's default 10s
          // timeout aborted them mid-way and left services stuck in "provisioning".
          const handle = webhookCallback(bot, "std/http", {
            secretToken: webhookSecretToken(),
            timeoutMilliseconds: 55_000,
            onTimeout: "return",
          });
          return await handle(request);
        } catch (error) {
          logger.error(
            {
              operation: "telegram_webhook",
              detail: error instanceof Error ? error.message : String(error),
            },
            "Telegram webhook failed",
          );
          // Always 200 so Telegram does not retry the same broken update forever.
          return new Response("ok");
        }
      },
      GET: async () => new Response("ok"),
    },
  },
});
