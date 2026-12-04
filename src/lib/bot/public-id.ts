/**
 * Public ids shown to admins and users: one format for every record, AX-NNNNNN
 * (a random six-digit number, 100000..999999), stored in each table's public_id column and
 * unique across the whole system through apexnet_public_ids.
 * Ids are generated only by the database function generate_public_id(kind);
 * this module only normalizes what a person types into search.
 */
export const PUBLIC_ID_PATTERN = /^AX-[1-9]\d{5}$/;

const TO_LATIN: Record<string, string> = {
  "۰": "0",
  "۱": "1",
  "۲": "2",
  "۳": "3",
  "۴": "4",
  "۵": "5",
  "۶": "6",
  "۷": "7",
  "۸": "8",
  "۹": "9",
  "٠": "0",
  "١": "1",
  "٢": "2",
  "٣": "3",
  "٤": "4",
  "٥": "5",
  "٦": "6",
  "٧": "7",
  "٨": "8",
  "٩": "9",
};

/**
 * Reads «AX-456566», «ax456566», «ax 456566» or a bare «456566» (Persian digits too) and returns
 * the canonical «AX-456566»; null for anything that is not a public id.
 */
export function normalizePublicId(input: string): string | null {
  const s = Array.from(input, (ch) => TO_LATIN[ch] ?? ch)
    .join("")
    .replace(/[\s\u200c\u200e\u200f]+/g, "")
    .toUpperCase();
  const m = s.match(/^(?:AX-?)?([1-9]\d{5})$/);
  return m ? `AX-${m[1]}` : null;
}
