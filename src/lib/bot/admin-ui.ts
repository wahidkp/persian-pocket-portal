import { InlineKeyboard, type Context } from "grammy";
import type { Language } from "./messages";
import { messages, formatCount } from "./messages";
export const html = { parse_mode: "HTML" as const, link_preview_options: { is_disabled: true } };
export const escapeAdmin = (s: unknown) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
export const adminCode = (s: unknown) => `<code>${escapeAdmin(s)}</code>`;
export type AdminButton = [string, string];
export function adminKb(...rows: AdminButton[][]): InlineKeyboard {
  const k = new InlineKeyboard();
  const visible = rows.filter((row) => row.length);
  for (const [i, row] of visible.entries()) {
    for (const [label, data] of row) k.text(label, data);
    if (i < visible.length - 1) k.row();
  }
  return k;
}
export function adminNav(l: Language, to: string): AdminButton[] {
  const t = messages[l].adminManagement;
  return [
    [t.back, to],
    [t.home, "admin:home"],
  ];
}
/** RTL mark (U+200F) — see admin.ts's markLine/markTitle for the full rationale; this
 * module applies the same anchoring so every admin screen looks consistent. */
const RLM = "\u200F";
const EMOJI_LEAD = /^((?:\p{Emoji}\uFE0F?)+)(\s+)/u;
const markLine = (s: string): string => (s.startsWith(RLM) ? s : RLM + s);
function markTitle(inner: string): string {
  if (inner.startsWith(RLM)) return inner;
  const lead = inner.match(EMOJI_LEAD);
  return lead ? lead[0] + RLM + inner.slice(lead[0].length) : RLM + inner;
}
const BOLD_TITLE = /^<b>([\s\S]*)<\/b>$/;
/** Marks a title string once — right after its leading emoji when it is `<b>...</b>`
 * wrapped (the common case here; every adminManagement.*Title string is), otherwise at
 * the very start. */
function markTitleString(title: string): string {
  const m = title.match(BOLD_TITLE);
  return m ? `<b>${markTitle(m[1]!)}</b>` : markLine(title);
}
export function adminPage(title: string, tip: string, ...groups: string[][]): string {
  return [
    markTitleString(title),
    ...groups.filter((g) => g.length).map((g) => g.map(markLine).join("\n")),
    markLine(`💡 ${tip}`),
  ].join("\n\n");
}
export const adminRow = (icon: string, label: string, value: unknown) =>
  markLine(`${icon} ${label}: ${value}`);
export function adminDate(d: Date, l: Language, short = false): string {
  const parts = new Intl.DateTimeFormat(l === "fa" ? "fa-IR-u-ca-persian" : "en-US", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone: "Asia/Tehran",
  }).formatToParts(d);
  const value = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return short
    ? `${value("month")}${l === "fa" ? "/" : "-"}${value("day")}`
    : `${value("year")}${l === "fa" ? "/" : "-"}${value("month")}${l === "fa" ? "/" : "-"}${value("day")}`;
}
export function adminTime(d: Date, l: Language): string {
  return new Intl.DateTimeFormat(l === "fa" ? "fa-IR" : "en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Tehran",
  }).format(d);
}
export function adminRelative(d: Date | null, l: Language, now = new Date()): string {
  if (!d) return "—";
  const diff =
    Math.floor((now.getTime() + 12600000) / 86400000) -
    Math.floor((d.getTime() + 12600000) / 86400000);
  const t = messages[l].adminManagement;
  return `${diff === 0 ? t.today : diff === 1 ? t.yesterday : adminDate(d, l)} ${adminTime(d, l)}`;
}
export function adminLogTime(d: Date, l: Language, now = new Date()): string {
  return adminDate(d, l) === adminDate(now, l)
    ? adminTime(d, l)
    : `${adminDate(d, l, true)} ${adminTime(d, l)}`;
}
export async function editAdmin(
  ctx: Context,
  text: string,
  keyboard?: InlineKeyboard,
  target?: { chatId: number; messageId: number },
): Promise<boolean> {
  const message = ctx.callbackQuery?.message;
  const id =
    target ??
    (message && "message_id" in message
      ? { chatId: message.chat.id, messageId: message.message_id }
      : undefined);
  if (id) {
    try {
      await ctx.api.editMessageText(id.chatId, id.messageId, text, {
        ...html,
        ...(keyboard ? { reply_markup: keyboard } : {}),
      });
      return true;
    } catch (e) {
      if (e instanceof Error && e.message.includes("message is not modified")) {
        const l = ctx.from
          ? (await import("./admin-permissions")).adminLanguage(ctx)
          : Promise.resolve("fa" as const);
        await ctx
          .answerCallbackQuery({ text: messages[await l].adminManagement.upToDate })
          .catch(() => undefined);
        return false;
      }
      throw e;
    }
  }
  await ctx.reply(text, { ...html, ...(keyboard ? { reply_markup: keyboard } : {}) });
  return true;
}
export { formatCount };

/* =====================================================================
 * Shared admin message/keyboard helpers (design doc "apexnet_admin_master_document").
 * Centralizes: the base message template (1.1), the 4-symbol status palette (section
 * on status icons), unit formatters (volume/money/date/progress bar, 1.4), the
 * confirmStep() two-step confirmation builder (1.3 — destructive actions must always
 * show a 🔴 confirm screen), and the long-message truncate() rule (new section 1.9).
 * admin.ts and the other admin-facing modules should import from here rather than
 * redefining their own copies.
 * ===================================================================== */

export type AdminBtn = [string, string];

/** Inline keyboard builder identical in shape to admin.ts's local `kb()`. */
export function buildKeyboard(...rows: (AdminBtn | null | undefined | false)[][]): InlineKeyboard {
  const k = new InlineKeyboard();
  for (const row of rows) {
    const items = row.filter((b): b is AdminBtn => !!b);
    if (!items.length) continue;
    for (const [label, data] of items) k.text(label, data);
    k.row();
  }
  return k;
}

/** The one back-button label used everywhere in the admin panel (law 1.5) — never mix with 🔙. */
export const BACK_LABEL = "\u21a9\ufe0f \u0628\u0627\u0632\u06af\u0634\u062a";
/** The one home-button label used everywhere in the admin panel. */
export const HOME_LABEL = "\ud83c\udfe0 \u0645\u0646\u0648\u06cc \u0627\u0635\u0644\u06cc";

/**
 * The 4-symbol status palette (design doc, section 1 "law of status icons"): every
 * persistent status field ("وضعیت: ...") must use exactly one of these four — never
 * ⚫ or ❌ as a status dot (❌ is reserved for error message *titles* only).
 */
export const STATUS_EMOJI = {
  active: "\ud83d\udfe2", // active / success / confirmed
  pending: "\ud83d\udfe1", // pending / in-progress state
  error: "\ud83d\udd34", // error / blocked / failed
  inactive: "\u26aa", // inactive / unidentified / empty
} as const;
export type StatusKey = keyof typeof STATUS_EMOJI;

/** Build one admin message in the standard template (design doc 1.1):
 *  <b>{emoji} {title}</b> / description / "{emoji} {label}: {value}" rows / closing note. */
export function M(
  emoji: string,
  title: string,
  desc?: string,
  rows: (string | null | undefined | false)[] = [],
  note?: string,
): string {
  const parts = [`<b>${markTitle(`${emoji} ${title}`)}</b>`];
  if (desc) parts.push(markLine(desc));
  const filtered = rows.filter((r): r is string => !!r).map(markLine);
  if (filtered.length) parts.push(filtered.join("\n"));
  if (note) parts.push(markLine(note));
  return parts.join("\n\n");
}
/** One "{emoji} {label}: {value}" row, as used inside M()'s `rows`. RTL-marked once (see RLM above). */
export const row = (emoji: string, label: string, value: string | number) =>
  markLine(`${emoji} ${label}: ${value}`);

/** Fixed unit formatters (design doc 1.4). */
export const UNITS = {
  /** MB under 1GB, GB with exactly one decimal at/above 1GB — Persian digits. */
  volume(bytes: number, faDigits: (s: string) => string = (s) => s): string {
    const GB = 1024 ** 3;
    if (bytes >= GB) {
      const v = new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 1 }).format(bytes / GB);
      return faDigits(`${v} \u06af\u06cc\u06af\u0627\u0628\u0627\u06cc\u062a`);
    }
    const v = new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 0 }).format(
      bytes / 1024 ** 2,
    );
    return faDigits(`${v} \u0645\u06af\u0627\u0628\u0627\u06cc\u062a`);
  },
  /** Thousands-separated Persian digits + "تومان". */
  money(v: number): string {
    return `${new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 0 }).format(Math.round(v))} \u062a\u0648\u0645\u0627\u0646`;
  },
  /** Full Jalali date (YYYY/MM/DD), Persian digits. */
  date(d: Date): string {
    return new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      timeZone: "Asia/Tehran",
    }).format(d);
  },
  /** █/░ progress bar with a trailing ٪ percentage, Persian digits. */
  progressBar(pct: number, width = 10): string {
    const clamped = Math.max(0, Math.min(100, pct));
    const filled = Math.round((clamped / 100) * width);
    const bar = "\u2588".repeat(filled) + "\u2591".repeat(width - filled);
    const pctFa = new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 0 }).format(
      Math.round(clamped),
    );
    return `${bar} ${pctFa}\u066a`;
  },
};

/**
 * Long-message truncation (new law): message bodies over ~600 characters get cut and
 * offered a "🔎 نمایش کامل" button that reopens the full text. `fullTextData` is the
 * callback_data (or a pre-built button) that shows the untruncated text.
 */
const TRUNCATE_LIMIT = 600;
export function truncate(
  body: string,
  fullTextData: string,
  limit = TRUNCATE_LIMIT,
): { text: string; isTruncated: boolean; button: AdminBtn | null } {
  if (body.length <= limit) return { text: body, isTruncated: false, button: null };
  return {
    text: `${body.slice(0, limit)}...`,
    isTruncated: true,
    button: ["\ud83d\udd0e \u0646\u0645\u0627\u06cc\u0634 \u06a9\u0627\u0645\u0644", fullTextData],
  };
}

/**
 * Standard 🔴 two-step confirmation screen + keyboard pair (design doc 1.3 — every
 * destructive action must show this before acting). `rows` are the usual
 * "{emoji} {label}: {value}" context lines (e.g. which record is affected).
 */
export function confirmStep(
  title: string,
  question: string,
  confirmBtn: AdminBtn,
  cancelBtn: AdminBtn,
  rows: (string | null | undefined | false)[] = [],
  note?: string,
): { text: string; keyboard: InlineKeyboard } {
  return {
    text: M("\ud83d\udd34", title, question, rows, note),
    keyboard: buildKeyboard([confirmBtn, cancelBtn]),
  };
}

/**
 * Weekly trend sparkline (▂▃▅▇▆▄▇) for dashboard/finance stat rows. `values` should be
 * oldest→newest (e.g. the last 7 days). All-zero/flat input renders the lowest bar
 * throughout rather than dividing by zero.
 */
export function sparkline(values: number[]): string {
  const BARS = ["\u2581", "\u2582", "\u2583", "\u2584", "\u2585", "\u2586", "\u2587", "\u2588"];
  if (!values.length) return "";
  const max = Math.max(...values, 0);
  if (max <= 0) return BARS[0]!.repeat(values.length);
  return values
    .map(
      (v) =>
        BARS[Math.min(BARS.length - 1, Math.floor((Math.max(0, v) / max) * (BARS.length - 1)))],
    )
    .join("");
}
