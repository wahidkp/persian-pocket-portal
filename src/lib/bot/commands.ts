// Telegram command menu (setMyCommands). Synced at bot startup and after trial/referral toggles.
import type { Api } from "grammy";
import { logger } from "./logger";
import { getTrialSettings } from "./repository";
import { getReferralSettings } from "./referrals";
import { activeAdminIds } from "./admin-permissions";

export type CommandItem = { command: string; description: string };

/** Command name → existing main-menu action (handleMenu) it opens. */
export const COMMAND_ACTIONS: Record<string, string> = {
  menu: "home",
  buy: "buy",
  services: "services",
  wallet: "wallet",
  support: "support",
  help: "guide",
  test: "trial",
  invite: "referrals",
};

export function publicCommands(trialEnabled: boolean, referralEnabled: boolean): CommandItem[] {
  const list: CommandItem[] = [
    { command: "start", description: "شروع" },
    { command: "menu", description: "🏠 منوی اصلی" },
    { command: "buy", description: "🛒 خرید سرویس" },
    { command: "services", description: "📦 سرویس‌های من" },
    { command: "wallet", description: "💰 کیف پول" },
    { command: "support", description: "🎧 پشتیبانی" },
    { command: "help", description: "📚 آموزش اتصال" },
  ];
  if (trialEnabled) list.push({ command: "test", description: "🧪 تست رایگان" });
  if (referralEnabled) list.push({ command: "invite", description: "🎁 دعوت دوستان" });
  return list;
}

export const ADMIN_COMMAND: CommandItem = { command: "admin", description: "🛠 پنل مدیریت" };

/** Public list for everyone; admin chats get the same list plus /admin. */
export async function syncBotCommands(api: Api): Promise<void> {
  try {
    const [trial, referral] = await Promise.all([getTrialSettings(), getReferralSettings()]);
    const pub = publicCommands(trial.enabled, referral.enabled);
    await api.setMyCommands(pub, { scope: { type: "default" } });
    for (const id of await activeAdminIds()) {
      await api
        .setMyCommands([...pub, ADMIN_COMMAND], { scope: { type: "chat", chat_id: Number(id) } })
        .catch((err) =>
          logger.warn({ err, operation: "admin_commands", id }, "Admin command scope failed"),
        );
    }
  } catch (err) {
    logger.error({ err, operation: "sync_commands" }, "Bot command sync failed");
  }
}
