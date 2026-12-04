import { KEEP_ROW } from "./keyboard-layout";

/**
 * Item buttons in admin lists and search results: one short data-built label per item
 * (📦 service id, 👤 user name, 🛒 order id), laid out as a 2-column grid of 4 items per page.
 */
export const ITEM_PAGE = 4;
export const ITEM_LABEL_MAX = 14;

type Btn = [string, string];

/** Cuts a label value longer than 14 characters and marks the cut with «…». */
export function clipLabel(value: string, max = ITEM_LABEL_MAX): string {
  const chars = Array.from(value.trim());
  return chars.length > max ? `${chars.slice(0, max).join("")}…` : chars.join("");
}

export const serviceItemLabel = (code: string) => `📦 ${clipLabel(code.toUpperCase())}`;

export const userItemLabel = (fullName: string) => `👤 ${clipLabel(fullName)}`;

/** Order status emoji shown on order buttons. */
export function orderStatusEmoji(status: string): string {
  return status === "provisioning" || status === "pending"
    ? "⏳"
    : status === "failed"
      ? "🔴"
      : status === "cancelled"
        ? "⚪"
        : "✅";
}

/** Order button: «🛒 | AX-456566 | ✅». The public order id is never clipped. */
export const orderItemLabel = (publicId: string, status: string) =>
  `🛒 | ${publicId} | ${orderStatusEmoji(status)}`;

/** One item per row (for labels too long to share a row, e.g. orders with their full id). */
export function itemList(items: Btn[]): Btn[][] {
  return items.map((b): Btn[] => [[KEEP_ROW + b[0], b[1]]]);
}

/**
 * Two buttons per row; a lone last button stays full width. Each row is marked so the bot-wide
 * keyboard layout keeps it exactly as built, ahead of the action rows and the last row.
 */
export function itemGrid(items: Btn[]): Btn[][] {
  const rows: Btn[][] = [];
  for (let i = 0; i < items.length; i += 2) {
    const row = items.slice(i, i + 2);
    rows.push(row.map((b, j): Btn => (j === 0 ? [KEEP_ROW + b[0], b[1]] : b)));
  }
  return rows;
}
