/**
 * Tiny parser for Telegram's HTML parse mode subset used by the bot
 * (<b>, <strong>, <i>, <em>, <u>, <s>, <code>, <pre>, <a>). Unknown tags are
 * kept as plain text, so the preview never injects raw HTML.
 */
export type TgNode =
  | { type: "text"; text: string }
  | { type: "b" | "i" | "u" | "s" | "code" | "a"; children: TgNode[]; href?: string | undefined }
  | { type: "pre"; text: string };

const ALIASES: Record<string, Exclude<TgNode["type"], "text">> = {
  b: "b",
  strong: "b",
  i: "i",
  em: "i",
  u: "u",
  ins: "u",
  s: "s",
  strike: "s",
  del: "s",
  code: "code",
  pre: "pre",
  a: "a",
};

export function decodeEntities(s: string): string {
  return s
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&");
}

const TAG = /<(\/?)([a-zA-Z]+)([^>]*)>/g;

export function parseTgHtml(input: string): TgNode[] {
  const root: TgNode[] = [];
  type Frame = {
    type: Exclude<TgNode["type"], "text" | "pre">;
    children: TgNode[];
    href?: string | undefined;
  };
  const stack: Frame[] = [];
  const current = () => (stack.length ? stack[stack.length - 1]!.children : root);
  const pushText = (raw: string) => {
    if (raw) current().push({ type: "text", text: decodeEntities(raw) });
  };

  let last = 0;
  let m: RegExpExecArray | null;
  TAG.lastIndex = 0;
  while ((m = TAG.exec(input))) {
    const [full, closing, rawName, attrs] = m;
    const kind = ALIASES[rawName!.toLowerCase()];
    if (!kind) continue; // unknown tag → stays as text
    pushText(input.slice(last, m.index));
    last = m.index + full.length;

    if (kind === "pre" && !closing) {
      const end = input.toLowerCase().indexOf("</pre>", last);
      const body = end === -1 ? input.slice(last) : input.slice(last, end);
      // Telegram allows <pre><code class="language-x">…</code></pre>
      const inner = body.replace(/^<code[^>]*>/i, "").replace(/<\/code>$/i, "");
      current().push({ type: "pre", text: decodeEntities(inner) });
      last = end === -1 ? input.length : end + "</pre>".length;
      TAG.lastIndex = last;
      continue;
    }
    if (kind === "pre") continue; // stray </pre>

    if (!closing) {
      const href = kind === "a" ? /href\s*=\s*"([^"]*)"/i.exec(attrs ?? "")?.[1] : undefined;
      stack.push({ type: kind, children: [], href });
    } else {
      const idx = stack.map((f) => f.type).lastIndexOf(kind);
      if (idx === -1) continue;
      while (stack.length > idx) {
        const frame = stack.pop()!;
        current().push({ type: frame.type, children: frame.children, href: frame.href });
      }
    }
  }
  pushText(input.slice(last));
  while (stack.length) {
    const frame = stack.pop()!;
    current().push({ type: frame.type, children: frame.children, href: frame.href });
  }
  return trimAroundPre(root);
}

/** Telegram shows <pre> as its own block, so newlines right before/after it add no extra gap. */
function trimAroundPre(nodes: TgNode[]): TgNode[] {
  return nodes.map((node, i) => {
    if (node.type !== "text") return node;
    let text = node.text;
    if (nodes[i + 1]?.type === "pre") text = text.replace(/\n+$/, "");
    if (nodes[i - 1]?.type === "pre") text = text.replace(/^\n+/, "");
    return { ...node, text };
  });
}
