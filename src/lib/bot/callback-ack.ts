import type { Context } from "grammy";

/**
 * Central callback acknowledgement.
 * Telegram accepts exactly one answer per callback query; installAnswerOnce makes every
 * later answerCallbackQuery call a no-op and swallows "query is too old" style errors.
 */
export type AckPlan =
  { mode: "silent" } | { mode: "text"; text: string; show_alert?: boolean } | { mode: "deferred" };

const ANSWERED = Symbol("apexnetCallbackAnswered");
const PLAN = Symbol("apexnetCallbackPlan");
type Marked = Context & { [ANSWERED]?: boolean; [PLAN]?: AckPlan };

export const SAVED = "ذخیره شد.";

export function installAnswerOnce(ctx: Context): void {
  const m = ctx as Marked;
  if (!ctx.callbackQuery || (m as any).__answerOnce) return;
  const original = ctx.answerCallbackQuery.bind(ctx);
  (m as any).__answerOnce = true;
  (ctx as any).answerCallbackQuery = async (
    ...args: Parameters<Context["answerCallbackQuery"]>
  ) => {
    if (m[ANSWERED]) return true;
    m[ANSWERED] = true;
    try {
      return await original(...args);
    } catch {
      return true;
    }
  };
}

export const isAnswered = (ctx: Context) => !!(ctx as Marked)[ANSWERED];

/** Decide the single answer of an admin callback from its data alone (no I/O). */
export function adminAckPlan(data: string): AckPlan {
  const [, a = ""] = data.split(":");
  switch (a) {
    case "dash":
    case "rep":
    case "repc":
    case "health":
    case "hsrv":
    case "fstat":
    case "sstat":
    case "sstsrv":
    case "dnop":
      return { mode: "deferred" };
    // Admin-management results depend on lookups (missing user, duplicate, saved, no sections).
    case "amnew":
    case "amlevel":
    case "amsection":
    case "amdraftsection":
    case "amstatus":
      return { mode: "deferred" };
    default:
      return { mode: "silent" };
  }
}

export function setAckPlan(ctx: Context, plan: AckPlan) {
  (ctx as Marked)[PLAN] = plan;
}

/** Called right after a passed permission check, before any further work. */
export async function ackAfterPermission(ctx: Context): Promise<void> {
  const m = ctx as Marked;
  if (!ctx.callbackQuery || m[ANSWERED]) return;
  const plan = m[PLAN] ?? { mode: "silent" };
  if (plan.mode === "deferred") return;
  if (plan.mode === "text")
    await ctx
      .answerCallbackQuery({ text: plan.text, ...(plan.show_alert ? { show_alert: true } : {}) })
      .catch(() => undefined);
  else await ctx.answerCallbackQuery().catch(() => undefined);
}
