import type { Api, RawApi, Transformer } from "grammy";
import type { InlineKeyboardButton } from "grammy/types";

/**
 * Bot-wide two-column layout for inline menus.
 *
 * Every outgoing inline keyboard is re-flowed so that ordinary buttons sit two per row,
 * an odd last button stays alone, back / cancel / main-menu buttons stay at the bottom
 * of their block (paired two per row, duplicates dropped), and page-turning rows
 * («◀️ قبلی» / «بعدی ▶️») are kept exactly as built. A menu of exactly two buttons,
 * one action plus its own back button, is also kept exactly as built, so both sit side by side.
 */

const NAV = /^(?:↩️ (?:بازگشت(?! وجه)|Back)|❌ (?:انصراف|لغو|Cancel)$|🏠 |⬅️ قبلی)/u;
const PAGER = /^◀️ | ▶️$/u;
/**
 * Invisible marker a builder puts at the start of a row's first button to keep that row exactly
 * as built (e.g. one full-width ledger row, or «👤 پروفایل کاربر | ↩️ بازگشت» side by side).
 * The marker is removed before the keyboard reaches Telegram.
 */
export const KEEP_ROW = "\u2060";
const isKeptRow = (row: InlineKeyboardButton[]) => !!row[0]?.text.startsWith(KEEP_ROW);
const unmark = (b: InlineKeyboardButton): InlineKeyboardButton =>
  b.text.includes(KEEP_ROW) ? { ...b, text: b.text.split(KEEP_ROW).join("") } : b;

export const isNavButton = (b: InlineKeyboardButton) => NAV.test(b.text.trim());
const isPagerButton = (b: InlineKeyboardButton) => PAGER.test(b.text.trim());
const key = (b: InlineKeyboardButton) => JSON.stringify(b);

function pairs(buttons: InlineKeyboardButton[]): InlineKeyboardButton[][] {
  const out: InlineKeyboardButton[][] = [];
  for (let i = 0; i < buttons.length; i += 2) out.push(buttons.slice(i, i + 2));
  return out;
}

export function layoutInlineKeyboard(rows: InlineKeyboardButton[][]): InlineKeyboardButton[][] {
  // A two-button menu built as «one action + its own back button» (e.g. «👤 پروفایل کاربر | ↩️ بازگشت»)
  // is kept side by side instead of being split into two single-button rows.
  const flat = rows.flat();
  const nonEmpty = rows.filter((r) => r.length > 0);
  const pair = nonEmpty.length === 1 && flat.length === 2 ? nonEmpty[0] : null;
  if (pair && !pair.some(isPagerButton)) {
    const [a, b] = pair;
    if (a && b && isNavButton(a) !== isNavButton(b)) return [pair];
  }
  const out: InlineKeyboardButton[][] = [];
  let content: InlineKeyboardButton[] = [];
  let nav: InlineKeyboardButton[] = [];
  const seenNav = new Set<string>();
  const flush = () => {
    out.push(...pairs(content), ...pairs(nav));
    content = [];
    nav = [];
  };
  for (const row of rows) {
    if (row.length === 0) continue;
    if (isKeptRow(row)) {
      flush();
      out.push(row.map(unmark));
      continue;
    }
    if (row.some(isPagerButton)) {
      flush();
      out.push(row);
      continue;
    }
    for (const b of row) {
      if (isNavButton(b)) {
        if (seenNav.has(key(b))) continue;
        seenNav.add(key(b));
        nav.push(b);
      } else {
        // Content after a nav block starts a new block, so nav stays at the bottom of its block.
        if (nav.length) flush();
        content.push(b);
      }
    }
  }
  flush();
  return out.map((r) => r.map(unmark));
}

type Markup = { inline_keyboard?: InlineKeyboardButton[][] };

/** grammY API transformer: applies {@link layoutInlineKeyboard} to every call that carries an inline keyboard. */
export const twoColumnKeyboards: Transformer<RawApi> = (prev, method, payload, signal) => {
  const markup = (payload as { reply_markup?: Markup } | undefined)?.reply_markup;
  if (markup && Array.isArray(markup.inline_keyboard)) {
    const inline_keyboard = layoutInlineKeyboard(markup.inline_keyboard);
    payload = { ...payload, reply_markup: { ...markup, inline_keyboard } } as typeof payload;
  }
  return prev(method, payload, signal);
};

export function useTwoColumnKeyboards<A extends Api>(api: A): A {
  api.config.use(twoColumnKeyboards);
  return api;
}
