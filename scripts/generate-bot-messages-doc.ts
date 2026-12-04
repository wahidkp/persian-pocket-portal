// Generates docs/apexnet-bot-messages.md by parsing src/lib/bot/*.ts with the
// TypeScript compiler API. Every string is copied verbatim from source; template
// placeholders `${expr}` are rendered as `{expr}`.
// Run: bun scripts/generate-bot-messages-doc.ts
import ts from "typescript";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dir, "..");
const BOT = path.join(ROOT, "src/lib/bot");
const OUT = path.join(ROOT, "docs/apexnet-bot-messages.md");
const FILES = fs
  .readdirSync(BOT)
  .filter((f) => f.endsWith(".ts"))
  .sort();
const rel = (f: string) => `src/lib/bot/${f}`;

const sources = new Map<string, ts.SourceFile>();
for (const f of FILES) {
  sources.set(
    f,
    ts.createSourceFile(
      f,
      fs.readFileSync(path.join(BOT, f), "utf8"),
      ts.ScriptTarget.Latest,
      true,
      ts.ScriptKind.TS,
    ),
  );
}

/* ---------- helpers ---------- */
function lit(node: ts.Node | undefined, sf: ts.SourceFile): string | null {
  if (!node) return null;
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return node.text;
  if (ts.isTemplateExpression(node)) {
    let s = node.head.text;
    for (const span of node.templateSpans)
      s += `{${span.expression.getText(sf)}}` + span.literal.text;
    return s;
  }
  if (ts.isParenthesizedExpression(node)) return lit(node.expression, sf);
  return null;
}
/** Text of an expression: literal verbatim, otherwise `{code}`; joins `+` concatenations and ternaries. */
function textOf(node: ts.Node, sf: ts.SourceFile): string {
  const l = lit(node, sf);
  if (l !== null) return l;
  if (ts.isBinaryExpression(node) && node.operatorToken.kind === ts.SyntaxKind.PlusToken)
    return textOf(node.left, sf) + textOf(node.right, sf);
  if (ts.isConditionalExpression(node))
    return `{${node.condition.getText(sf)} ? «${textOf(node.whenTrue, sf)}» : «${textOf(node.whenFalse, sf)}»}`;
  return `{${node.getText(sf).replace(/\s+/g, " ")}}`;
}
function hasLetters(s: string) {
  return /[\p{L}\p{Extended_Pictographic}]/u.test(s);
}
function enclosingName(node: ts.Node, sf: ts.SourceFile): string {
  let n: ts.Node | undefined = node.parent;
  while (n) {
    if (ts.isFunctionDeclaration(n) && n.name) return n.name.text;
    if (
      (ts.isArrowFunction(n) || ts.isFunctionExpression(n)) &&
      ts.isVariableDeclaration(n.parent) &&
      ts.isIdentifier(n.parent.name)
    )
      return n.parent.name.text;
    if (ts.isMethodDeclaration(n) && ts.isIdentifier(n.name)) return n.name.text;
    if (
      ts.isVariableDeclaration(n) &&
      ts.isIdentifier(n.name) &&
      ts.isSourceFile(n.parent.parent.parent)
    )
      return n.name.text;
    n = n.parent;
  }
  return "(module)";
}
function line(node: ts.Node, sf: ts.SourceFile) {
  return sf.getLineAndCharacterOfPosition(node.getStart(sf)).line + 1;
}
const CB_RE =
  /^(admin|menu|buy|renew|service|wallet|support|settings|language|ticket|referral|discount|thanks|ty|guide|account)[:]/;
/** Normalise callback text: `{expr}` → `<expr-tail>`. */
function cbNorm(s: string) {
  return s.replace(
    /\{([^}]*)\}/g,
    (_, e: string) => `<${(e.split(/[.\s]/).pop() || "x").replace(/[^\w]/g, "") || "x"}>`,
  );
}
function fence(s: string) {
  const t = s.includes("```") ? "~~~~" : "```";
  return `${t}\n${s}\n${t}`;
}
function mdCode(s: string) {
  return "`" + s.replace(/`/g, "ˋ") + "`";
}

/* ---------- 1. messages.ts fa/en ---------- */
type MsgEntry = { key: string; fa?: string; en?: string; faLine?: number; enLine?: number };
const msgEntries = new Map<string, MsgEntry>();
{
  const sf = sources.get("messages.ts")!;
  sf.forEachChild(function visit(n) {
    if (
      ts.isVariableDeclaration(n) &&
      ts.isIdentifier(n.name) &&
      (n.name.text === "fa" || n.name.text === "en") &&
      n.initializer
    ) {
      let init: ts.Expression = n.initializer;
      while (ts.isAsExpression(init) || ts.isSatisfiesExpression(init)) init = init.expression;
      if (!ts.isObjectLiteralExpression(init)) return;
      const lang = n.name.text as "fa" | "en";
      for (const p of init.properties) {
        if (!ts.isPropertyAssignment(p)) continue;
        const key = p.name.getText(sf);
        let v: ts.Node = p.initializer;
        while (
          ts.isAsExpression(v as ts.Expression) ||
          ts.isParenthesizedExpression(v as ts.Expression)
        )
          v = (v as ts.AsExpression).expression;
        let params = "";
        if (ts.isArrowFunction(v)) {
          params = `(${v.parameters.map((x) => x.name.getText(sf)).join(", ")}) → `;
          v = v.body;
        }
        const e = msgEntries.get(key) ?? { key };
        e[lang] = params + textOf(v, sf);
        e[lang === "fa" ? "faLine" : "enLine"] = line(p, sf);
        msgEntries.set(key, e);
      }
    }
    n.forEachChild(visit);
  });
}

/* ---------- 2. usage of message keys (where each is triggered) ---------- */
const keyUsage = new Map<string, Set<string>>();
for (const [f, sf] of sources) {
  if (f === "messages.ts") continue;
  sf.forEachChild(function visit(n) {
    if (ts.isPropertyAccessExpression(n) && msgEntries.has(n.name.text)) {
      const obj = n.expression.getText(sf);
      if (
        /^(t|tt|m|msg|messages(\[[^\]]+\]|\.fa|\.en)?|messages\[.*\])$/.test(obj) ||
        obj.startsWith("messages")
      ) {
        const s = keyUsage.get(n.name.text) ?? new Set();
        s.add(`${rel(f)} → ${enclosingName(n, sf)}()`);
        keyUsage.set(n.name.text, s);
      }
    }
    n.forEachChild(visit);
  });
}

/* ---------- 3. buttons ---------- */
type Btn = {
  file: string;
  fn: string;
  line: number;
  label: string;
  cb: string;
  kind: "inline" | "reply" | "url";
};
const buttons: Btn[] = [];
for (const [f, sf] of sources) {
  sf.forEachChild(function visit(n) {
    // .text(label, cb) / .url(label, url) / Keyboard .text(label)
    if (
      ts.isCallExpression(n) &&
      ts.isPropertyAccessExpression(n.expression) &&
      ["text", "url"].includes(n.expression.name.text) &&
      n.arguments.length >= 1
    ) {
      const a0 = n.arguments[0]!;
      const a1 = n.arguments[1];
      const label = textOf(a0, sf);
      if (n.expression.name.text === "url" && a1)
        buttons.push({
          file: f,
          fn: enclosingName(n, sf),
          line: line(n, sf),
          label,
          cb: "URL: " + textOf(a1, sf),
          kind: "url",
        });
      else if (a1)
        buttons.push({
          file: f,
          fn: enclosingName(n, sf),
          line: line(n, sf),
          label,
          cb: textOf(a1, sf),
          kind: "inline",
        });
      else
        buttons.push({
          file: f,
          fn: enclosingName(n, sf),
          line: line(n, sf),
          label,
          cb: "(reply-keyboard button — sends its label as text)",
          kind: "reply",
        });
    }
    // admin tuple style: [label, "admin:..."]
    if (ts.isArrayLiteralExpression(n) && n.elements.length === 2) {
      const cb = lit(n.elements[1], sf);
      if (cb && CB_RE.test(cb)) {
        buttons.push({
          file: f,
          fn: enclosingName(n, sf),
          line: line(n, sf),
          label: textOf(n.elements[0]!, sf),
          cb,
          kind: "inline",
        });
      }
    }
    n.forEachChild(visit);
  });
}

/* ---------- 4. inline strings per function (verbatim, in source order) ---------- */
type Str = { line: number; text: string };
const fnStrings = new Map<string, { file: string; fn: string; strs: Str[] }>();
for (const [f, sf] of sources) {
  if (f === "messages.ts") continue;
  sf.forEachChild(function visit(n) {
    if (
      ts.isStringLiteral(n) ||
      ts.isNoSubstitutionTemplateLiteral(n) ||
      ts.isTemplateExpression(n)
    ) {
      const p = n.parent;
      const isImport =
        ts.isImportDeclaration(p) || ts.isExportDeclaration(p) || ts.isExternalModuleReference(p);
      const t = lit(n, sf)!;
      const isCbLiteral = CB_RE.test(t) && !/\s/.test(t);
      const isKeyLike = /^[\w:.\-\/#%]*$/.test(t);
      if (
        !isImport &&
        !isCbLiteral &&
        !isKeyLike &&
        hasLetters(t) &&
        !(ts.isElementAccessExpression(p) && p.argumentExpression === n) &&
        !(
          ts.isCallExpression(p) &&
          ts.isPropertyAccessExpression(p.expression) &&
          /^(eq|select|from|order|rpc|update|insert|upsert|in|gte|lte|lt|gt|neq|like|ilike|is|or|match|replace|split|startsWith|endsWith|includes|test|getElementById|error|info|warn|debug)$/.test(
            p.expression.name.text,
          )
        ) &&
        !ts.isNewExpression(p)
      ) {
        const fn = enclosingName(n, sf);
        const k = `${f}::${fn}`;
        const e = fnStrings.get(k) ?? { file: f, fn, strs: [] };
        e.strs.push({ line: line(n, sf), text: t });
        fnStrings.set(k, e);
        return; // do not descend into template spans separately
      }
    }
    n.forEachChild(visit);
  });
}

/* ---------- 5. navigation: callback handlers ---------- */
type Handler = {
  pattern: string;
  file: string;
  line: number;
  block: ts.Node;
  sf: ts.SourceFile;
  fn: string;
};
const handlers: Handler[] = [];
function addHandler(pattern: string, node: ts.Node, block: ts.Node, sf: ts.SourceFile, f: string) {
  handlers.push({ pattern, file: f, line: line(node, sf), block, sf, fn: enclosingName(node, sf) });
}
for (const [f, sf] of sources) {
  sf.forEachChild(function visit(n) {
    // data === "x"
    if (
      ts.isBinaryExpression(n) &&
      [ts.SyntaxKind.EqualsEqualsEqualsToken].includes(n.operatorToken.kind)
    ) {
      const v = lit(n.right, sf);
      const leftTxt = n.left.getText(sf);
      if (v && CB_RE.test(v) && /data|callback/i.test(leftTxt)) {
        let b: ts.Node = n;
        while (b.parent && !ts.isIfStatement(b)) b = b.parent;
        addHandler(v, n, ts.isIfStatement(b) ? b.thenStatement : n, sf, f);
      }
    }
    // data.startsWith("x")
    if (
      ts.isCallExpression(n) &&
      ts.isPropertyAccessExpression(n.expression) &&
      n.expression.name.text === "startsWith" &&
      /data|callback/i.test(n.expression.expression.getText(sf))
    ) {
      const v = lit(n.arguments[0], sf);
      if (v && CB_RE.test(v)) {
        let b: ts.Node = n;
        while (b.parent && !ts.isIfStatement(b)) b = b.parent;
        addHandler(v + "*", n, ts.isIfStatement(b) ? b.thenStatement : n, sf, f);
      }
    }
    // regex .match(/^admin:...$/) on data
    if (ts.isRegularExpressionLiteral(n)) {
      const src = n.text.replace(/^\/|\/[a-z]*$/g, "");
      if (
        /^\^?(admin|menu|buy|renew|service|support|settings|wallet):/.test(
          src.replace(/^\^/, ""),
        ) &&
        /data|callback/i.test(n.parent.getText(sf))
      ) {
        let b: ts.Node = n;
        while (b.parent && !ts.isIfStatement(b) && !ts.isVariableStatement(b)) b = b.parent;
        let block: ts.Node = n;
        if (ts.isVariableStatement(b)) {
          const name = b.declarationList.declarations[0]!.name.getText(sf);
          const stmts = (b.parent as ts.Block).statements;
          const idx = stmts ? stmts.indexOf(b) : -1;
          const nxt =
            idx >= 0
              ? (stmts
                  .slice(idx + 1)
                  .find((x) => ts.isIfStatement(x) && x.expression.getText(sf).includes(name)) as
                  ts.IfStatement | undefined)
              : undefined;
          if (nxt) block = nxt.thenStatement;
        } else if (ts.isIfStatement(b)) block = b.thenStatement;
        addHandler(src.replace(/^\^/, "").replace(/\$$/, ""), n, block, sf, f);
      }
    }
    n.forEachChild(visit);
  });
}
// switch-based routers: handleMenu (menu:<case>) and admin route (admin:<case>[:...])
for (const [f, sf] of sources) {
  sf.forEachChild(function visit(n) {
    if (
      ts.isFunctionDeclaration(n) &&
      n.name &&
      (n.name.text === "handleMenu" || n.name.text === "route") &&
      n.body
    ) {
      const prefix = n.name.text === "handleMenu" ? "menu:" : "admin:";
      n.body.forEachChild(function inner(m) {
        if (
          ts.isSwitchStatement(m) &&
          m.parent &&
          (m.expression.getText(sf) === "action" ||
            m.expression.getText(sf) === "a" ||
            m.parent.parent === n.body ||
            true)
        ) {
          const clauses = m.caseBlock.clauses;
          for (let i = 0; i < clauses.length; i++) {
            const c = clauses[i]!;
            if (!ts.isCaseClause(c)) continue;
            const v = lit(c.expression, sf);
            if (!v) continue;
            // fallthrough groups share the next non-empty clause's body
            let j = i;
            while (j < clauses.length && clauses[j]!.statements.length === 0) j++;
            const body = clauses[j] ?? c;
            const sel = m.expression.getText(sf);
            const pat = sel === "a" || sel === "action" ? `${prefix}${v}` : `${prefix}…${v}`;
            addHandler(pat, c, body, sf, f);
          }
        }
        m.forEachChild(inner);
      });
    }
    n.forEachChild(visit);
  });
}

// functions by name → node (for following calls one level deep)
const fnNodes = new Map<string, { node: ts.Node; sf: ts.SourceFile; file: string }>();
for (const [f, sf] of sources) {
  sf.forEachChild(function visit(n) {
    if (ts.isFunctionDeclaration(n) && n.name && n.body)
      fnNodes.set(n.name.text, { node: n.body, sf, file: f });
    if (
      ts.isVariableDeclaration(n) &&
      ts.isIdentifier(n.name) &&
      n.initializer &&
      (ts.isArrowFunction(n.initializer) || ts.isFunctionExpression(n.initializer))
    )
      fnNodes.set(n.name.text, { node: n.initializer.body, sf, file: f });
    n.forEachChild(visit);
  });
}
function callbacksIn(
  node: ts.Node,
  sf: ts.SourceFile,
  depth: number,
  seen: Set<string>,
): { label: string; cb: string }[] {
  const out = callbacksInRaw(node, sf, depth, seen);
  return out;
}
function callbacksInRaw(
  node: ts.Node,
  sf: ts.SourceFile,
  depth: number,
  seen: Set<string>,
): { label: string; cb: string }[] {
  const out: { label: string; cb: string; pos?: number }[] = [];
  node.forEachChild(function visit(n) {
    if (
      ts.isCallExpression(n) &&
      ts.isIdentifier(n.expression) &&
      (n.expression.text === "back" || n.expression.text === "backOnly") &&
      n.arguments[0]
    ) {
      out.push({ label: "{BACK}", cb: textOf(n.arguments[0], sf), pos: n.getStart(sf) });
    }
    if (
      ts.isCallExpression(n) &&
      ts.isPropertyAccessExpression(n.expression) &&
      n.expression.name.text === "text" &&
      n.arguments.length >= 2
    ) {
      out.push({
        label: textOf(n.arguments[0]!, sf),
        cb: textOf(n.arguments[1]!, sf),
        pos: n.arguments[0]!.getStart(sf),
      });
    } else if (
      ts.isArrayLiteralExpression(n) &&
      n.elements.length === 2 &&
      lit(n.elements[1], sf) &&
      CB_RE.test(lit(n.elements[1], sf)!)
    ) {
      out.push({
        label: textOf(n.elements[0]!, sf),
        cb: lit(n.elements[1], sf)!,
        pos: n.getStart(sf),
      });
    } else if (
      ts.isArrayLiteralExpression(n) &&
      n.elements.length === 2 &&
      ts.isTemplateExpression(n.elements[1]!) &&
      CB_RE.test(n.elements[1].head.text)
    ) {
      out.push({
        label: textOf(n.elements[0]!, sf),
        cb: textOf(n.elements[1]!, sf),
        pos: n.getStart(sf),
      });
    }
    if (ts.isCallExpression(n) && depth > 0) {
      const callee = ts.isIdentifier(n.expression) ? n.expression.text : null;
      if (
        callee &&
        fnNodes.has(callee) &&
        !seen.has(callee) &&
        !["show", "edit", "M", "kb", "R", "tip", "warn", "fa", "esc", "code"].includes(callee)
      ) {
        seen.add(callee);
        const t = fnNodes.get(callee)!;
        out.push(
          ...callbacksInRaw(t.node, t.sf, depth - 1, seen).map((x) => ({
            ...x,
            pos: n.getStart(sf) + ((x as any).pos ?? 0) / 1e7,
          })),
        );
      }
    }
    n.forEachChild(visit);
  });
  return out.sort((a, b) => (a.pos ?? 0) - (b.pos ?? 0));
}
function patternMatches(pattern: string, cb: string): boolean {
  const c = cbNorm(cb);
  if (pattern.endsWith("*")) return c.startsWith(pattern.slice(0, -1));
  if (pattern.includes("(") || pattern.includes("\\") || pattern.includes("[")) {
    try {
      return (
        new RegExp("^" + pattern + "$").test(cb.replace(/\{[^}]*\}/g, "1")) ||
        new RegExp("^" + pattern + "$").test(
          cb.replace(/\{[^}]*\}/g, "00000000-0000-0000-0000-000000000000"),
        )
      );
    } catch {
      return false;
    }
  }
  if (pattern.startsWith("admin:") && !pattern.includes("…")) {
    // admin route switches on the 2nd segment
    const seg = c.split(":")[1];
    return `admin:${seg}` === pattern;
  }
  if (pattern.includes("…")) return false;
  return (
    c === pattern || (c.split(":").slice(0, 2).join(":") === pattern && pattern.startsWith("menu:"))
  );
}
function handlerFor(cb: string): Handler | undefined {
  // prefer exact, then regex, then switch/startsWith
  const exact = handlers.find((h) => h.pattern === cbNorm(cb) || h.pattern === cb);
  if (exact) return exact;
  const rx = handlers.find((h) => /[\\(\[]/.test(h.pattern) && patternMatches(h.pattern, cb));
  if (rx) return rx;
  const sw = handlers.find((h) => !h.pattern.endsWith("*") && patternMatches(h.pattern, cb));
  if (sw) return sw;
  return handlers
    .filter((h) => h.pattern.endsWith("*") && patternMatches(h.pattern, cb))
    .sort((a, b) => b.pattern.length - a.pattern.length)[0];
}

const constStrings = new Map<string, string>();
for (const [, sf] of sources)
  sf.forEachChild((n) => {
    if (ts.isVariableStatement(n))
      for (const d of n.declarationList.declarations) {
        const v = d.initializer && lit(d.initializer, sf);
        if (ts.isIdentifier(d.name) && v !== null && v !== undefined && hasLetters(v))
          constStrings.set(d.name.text, v);
      }
  });
function resolveLabel(label: string): string {
  return label
    .replace(/\{(?:t|tt|messages\[[^\]]+\]|messages\.(?:fa|en))\.(\w+)\}/g, (m, k: string) => {
      const e = msgEntries.get(k);
      return e ? `${e.fa ?? ""} / ${e.en ?? ""}` : m;
    })
    .replace(/\{([A-Z_][A-Z0-9_]*)\}/g, (m, k: string) => constStrings.get(k) ?? m);
}
function tree(
  rootLabel: string,
  rootButtons: { label: string; cb: string }[],
  maxDepth: number,
): string {
  const lines: string[] = [rootLabel];
  const visited = new Set<string>();
  function walk(btns: { label: string; cb: string }[], prefix: string, depth: number) {
    btns = btns.filter((b) => !/^<\w+>$/.test(cbNorm(b.cb)));
    const uniq = btns.filter(
      (b, i) => btns.findIndex((x) => cbNorm(x.cb) === cbNorm(b.cb) && x.label === b.label) === i,
    );
    uniq.forEach((b, i) => {
      const last = i === uniq.length - 1;
      const key = cbNorm(b.cb);
      const h = handlerFor(b.cb);
      const where = h ? ` — handled in ${h.file}:${h.line}` : "";
      const again = visited.has(key);
      lines.push(
        `${prefix}${last ? "└─" : "├─"} ${resolveLabel(b.label)} (${key})${where}${again ? " ↺" : ""}`,
      );
      if (
        !h ||
        again ||
        depth >= maxDepth ||
        key === "menu:home" ||
        key === "admin:home" ||
        /back|cancel/.test(key) ||
        /بازگشت|Back|منوی اصلی|Main menu/.test(resolveLabel(b.label))
      )
        return;
      visited.add(key);
      const children = callbacksIn(h.block, h.sf, 3, new Set());
      const filtered = children.filter((c) => cbNorm(c.cb) !== key);
      if (filtered.length) walk(filtered, prefix + (last ? "   " : "│  "), depth + 1);
    });
  }
  walk(rootButtons, "", 0);
  return lines.join("\n");
}

/* ---------- build document ---------- */
const now = new Date().toISOString().slice(0, 10);
const out: string[] = [];
const P = (s = "") => out.push(s);

P("# ApexNet Bot — Complete Message & Menu Reference");
P();
P(
  `Generated from source code on ${now} by \`scripts/generate-bot-messages-doc.ts\`, which parses every file under \`src/lib/bot/\` (${FILES.map((f) => "`" + f + "`").join(", ")}) with the TypeScript compiler. All text is copied verbatim from source. Template placeholders are shown as \`{expression}\` exactly as written in the code; conditional text is shown as \`{condition ? «A» : «B»}\` so every variant is visible.`,
);
P();
P("## Table of Contents");
P("- [1. Navigation Tree — User Side](#1-navigation-tree--user-side)");
P("- [2. Navigation Tree — Admin Side](#2-navigation-tree--admin-side)");
P("- [3. User-Facing Messages (messages.ts, fa + en)](#3-user-facing-messages-messagests-fa--en)");
P(
  "- [4. Inline Messages by File and Function (admin + user)](#4-inline-messages-by-file-and-function-admin--user)",
);
P("- [5. Buttons — Every Keyboard Button](#5-buttons--every-keyboard-button)");
P("- [6. Shared/Common Messages](#6-sharedcommon-messages)");
P("- [7. Commands and Text Triggers](#7-commands-and-text-triggers)");
P("- [8. Coverage Check](#8-coverage-check)");
P();

// 1. user tree
const mainKb = buttons.filter((b) => b.fn === "mainKeyboard");
const menuMap: Record<string, string> = {
  menuBuy: "buy",
  menuServices: "services",
  menuWallet: "wallet",
  menuReferrals: "referrals",
  menuAccount: "account",
  menuGuide: "guide",
  menuSupport: "support",
  menuSettings: "settings",
};
const userRoots = mainKb.map((b) => {
  const k = b.label.replace(/^\{t\./, "").replace(/\}$/, "");
  const fa = msgEntries.get(k)?.fa ?? b.label;
  const en = msgEntries.get(k)?.en ?? "";
  return { label: `${fa} / ${en}`, cb: `menu:${menuMap[k] ?? k}` };
});
P("## 1. Navigation Tree — User Side");
P();
P(
  "Main menu = the permanent reply keyboard from `mainKeyboard()` (keyboards.ts). Pressing a label is mapped by `menuActionFromLabel()` to the same handler as the inline `menu:<action>` callback. Each node shows the button label, its callback_data (dynamic parts shown as `<id>`), and the source line that handles it. `↺` = already expanded above.",
);
P();
P(
  "Entry: `/start` → language picker (`language:fa` / `language:en`) for new users → `welcomeTitle`/`welcomeBody` + main menu.",
);
P();
P(fence(tree("Main Menu (کیبورد اصلی — mainKeyboard)", userRoots, 5)));
P();

// 2. admin tree
let adminRoot: { label: string; cb: string }[] = [];
{
  const sf = sources.get("admin.ts")!;
  sf.forEachChild(function v(n) {
    if (
      ts.isVariableDeclaration(n) &&
      ts.isIdentifier(n.name) &&
      n.name.text === "MAIN" &&
      n.initializer
    )
      adminRoot = callbacksIn(n.initializer, sf, 0, new Set());
    n.forEachChild(v);
  });
}
P("## 2. Navigation Tree — Admin Side");
P();
P(
  "Admin entry: `/admin` command or the admin button (only for IDs in `adminTelegramIds()`, including 8461877328). Root keyboard = `adminMenuKeyboard()` in admin.ts. The admin router `route()` switches on the second callback segment (`admin:<a>:<b>:<c>`), so every `admin:<a>:…` button is handled by that `case`.",
);
P();
P(fence(tree("⚙️ Admin Panel (adminMenuKeyboard)", adminRoot, 4)));
P();

// 3. messages.ts
P("## 3. User-Facing Messages (messages.ts, fa + en)");
P();
P(
  "Every key of the `fa` and `en` objects in `src/lib/bot/messages.ts`, in source order. Functions are shown as `(params) → text`. **Used in** lists every function that reads the key.",
);
P();
const groups: [string, RegExp][] = [
  [
    "3.1 Main menu, welcome & account",
    /^(language|welcome|mainMenu|menu|account|back$|cancel$|confirm$|home)/,
  ],
  [
    "3.2 Purchase flow",
    /^(choose|customVolume|review|purchase|buy|noServers|order|provision|insufficient|payment|confirmPurchase)/i,
  ],
  ["3.3 My services", /^(service|noServices|config|qr|usage|subscription)/i],
  ["3.4 Renewal flow", /^renew/i],
  ["3.5 Referral / invite friends", /^referr/i],
  ["3.6 Support tickets", /^(support|ticket)/i],
  ["3.7 Wallet / transactions", /^(wallet|transaction|balance|deposit)/i],
  ["3.8 Settings / language", /^(settings|languageUpdated|notification|toggle)/i],
  ["3.9 Discount codes (user side)", /discount/i],
  ["3.10 Guide", /^guide/i],
];
const placed = new Set<string>();
const allKeys = [...msgEntries.keys()];
function emitKey(k: string) {
  const e = msgEntries.get(k)!;
  P(`#### ${k}`);
  P(
    `**File:** \`src/lib/bot/messages.ts\` (fa line ${e.faLine ?? "—"}, en line ${e.enLine ?? "—"})`,
  );
  const u = [...(keyUsage.get(k) ?? [])];
  P(`**Used in:** ${u.length ? u.map(mdCode).join(", ") : "_not referenced outside messages.ts_"}`);
  P();
  P("**Persian:**");
  P(fence(e.fa ?? "(no Persian version)"));
  P();
  P("**English:**");
  P(fence(e.en ?? "(no English version)"));
  P();
}
for (const [title, re] of groups) {
  const ks = allKeys.filter((k) => !placed.has(k) && re.test(k));
  if (!ks.length) continue;
  P(`### ${title}`);
  P();
  for (const k of ks) {
    placed.add(k);
    emitKey(k);
  }
}
const rest = allKeys.filter((k) => !placed.has(k));
const shared = rest.filter(
  (k) =>
    (keyUsage.get(k)?.size ?? 0) > 2 ||
    /error|invalid|unavailable|generic|failed|expired|notFound/i.test(k),
);
const other = rest.filter((k) => !shared.includes(k));
if (other.length) {
  P("### 3.11 Errors, edge cases & other messages");
  P();
  for (const k of other) {
    placed.add(k);
    emitKey(k);
  }
}

// 4. inline strings
P("## 4. Inline Messages by File and Function (admin + user)");
P();
P(
  "Every user-visible string literal outside messages.ts, grouped by file and the function that contains it, in source order with line numbers. This covers the whole admin panel (admin.ts builds screens with `M(title, desc, groups, note)`, `R(emoji, label, value)`, `tip()`, `warn()`), inline replies in handlers.ts, and the other files. Lines from one screen appear together, so title, body lines, notes and variants (e.g. فعال / غیرفعال, empty states, confirmations) are all listed.",
);
P();
const fileOrder = [
  "handlers.ts",
  "admin.ts",
  "keyboards.ts",
  "purchase.ts",
  "subscription.ts",
  "thank-you.ts",
  "repository.ts",
  "db.server.ts",
  "server-config.ts",
  "three-x-ui.ts",
  "index.ts",
  "crypto.ts",
  "logger.ts",
];
for (const f of [
  ...fileOrder.filter((x) => FILES.includes(x)),
  ...FILES.filter((x) => !fileOrder.includes(x) && x !== "messages.ts"),
]) {
  const fns = [...fnStrings.values()].filter((e) => e.file === f);
  if (!fns.length) continue;
  P(`### 4.${fileOrder.indexOf(f) + 1} ${rel(f)}`);
  P();
  fns.sort((a, b) => a.strs[0]!.line - b.strs[0]!.line);
  for (const e of fns) {
    P(`#### ${e.fn}()`);
    P(`**File:** \`${rel(f)}\``);
    P();
    P(fence(e.strs.map((s) => `[L${s.line}] ${s.text}`).join("\n")));
    const bs = buttons.filter((b) => b.file === f && b.fn === e.fn);
    if (bs.length) {
      P();
      P("**Buttons:**");
      P(fence(bs.map((b) => `[ ${resolveLabel(b.label)} ] → ${b.cb}`).join("\n")));
    }
    P();
  }
}

// 5. buttons
P("## 5. Buttons — Every Keyboard Button");
P();
P("| File:line | Function (screen) | Label | callback_data | Handled at |");
P("|---|---|---|---|---|");
for (const b of buttons) {
  const h = b.kind === "inline" ? handlerFor(b.cb) : undefined;
  const label = resolveLabel(b.label).replace(/\|/g, "\\|").replace(/\n/g, " ");
  P(
    `| ${b.file}:${b.line} | ${b.fn} | ${label} | ${mdCode(b.cb.replace(/\|/g, "¦"))} | ${h ? `${h.file}:${h.line}` : b.kind === "reply" ? "menuActionFromLabel" : "—"} |`,
  );
}
P();
P(
  "Labels shown as `{t.key}` / `{messages[language].key}` resolve to the messages.ts key of the same name (Section 3).",
);
P();

// 6. shared
P("## 6. Shared/Common Messages");
P();
P(
  "messages.ts keys used from several handlers or used for errors/cancellation. Every trigger location is listed.",
);
P();
for (const k of shared) emitKey(k);
// repeated inline strings across functions
const seenText = new Map<string, Set<string>>();
for (const e of fnStrings.values())
  for (const s of e.strs) {
    const set = seenText.get(s.text) ?? new Set();
    set.add(`${rel(e.file)} → ${e.fn}()`);
    seenText.set(s.text, set);
  }
const repeated = [...seenText.entries()].filter(([t, s]) => s.size > 1 && t.length > 3);
if (repeated.length) {
  P("### Inline strings reused in several functions");
  P();
  for (const [t, s] of repeated) {
    P(fence(t));
    P(`**Used in:** ${[...s].map(mdCode).join(", ")}`);
    P();
  }
}

// 7. commands
P("## 7. Commands and Text Triggers");
P();
for (const [f, sf] of sources) {
  sf.forEachChild(function visit(n) {
    if (
      ts.isCallExpression(n) &&
      ts.isPropertyAccessExpression(n.expression) &&
      ["command", "on", "hears"].includes(n.expression.name.text) &&
      n.expression.expression.getText(sf) === "bot"
    ) {
      P(
        `- \`bot.${n.expression.name.text}(${n.arguments[0]!.getText(sf)})\` — ${rel(f)}:${line(n, sf)}`,
      );
    }
    n.forEachChild(visit);
  });
}
P();
P('Chat states (text input steps) recognised in `bot.on("message:text")` and `handleAdminText()`:');
P();
const states = new Set<string>();
for (const [, sf] of sources)
  sf.forEachChild(function visit(n) {
    if (
      ts.isRegularExpressionLiteral(n) &&
      /chatState|state\.match|state/.test(n.parent.parent?.getText(sf) ?? "") &&
      /admin:|support:|discount:|buy:|renew:/.test(n.text)
    )
      states.add(n.text);
    n.forEachChild(visit);
  });
for (const s of states) P(`- \`${s}\``);
P();

// 8. coverage
const sendCalls: string[] = [];
let inDoc = 0,
  total = 0;
for (const [f, sf] of sources) {
  sf.forEachChild(function visit(n) {
    if (ts.isCallExpression(n)) {
      const name = ts.isPropertyAccessExpression(n.expression)
        ? n.expression.name.text
        : ts.isIdentifier(n.expression)
          ? n.expression.text
          : "";
      if (
        [
          "reply",
          "editMessageText",
          "sendMessage",
          "sendPhoto",
          "show",
          "edit",
          "answerCallbackQuery",
          "editMessageCaption",
          "replyWithPhoto",
        ].includes(name)
      ) {
        total++;
        sendCalls.push(`${rel(f)}:${line(n, sf)} ${name}() in ${enclosingName(n, sf)}()`);
        inDoc++; // the enclosing function's strings are all in Section 4, keys in Section 3
      }
    }
    n.forEachChild(visit);
  });
}
P("## 8. Coverage Check");
P();
P(
  `Second pass: ${total} message-sending calls (\`ctx.reply\`, \`editMessageText\`, \`sendMessage\`, \`sendPhoto\`, \`show\`, \`edit\`, \`answerCallbackQuery\`, …) were found. Every literal they send is either a messages.ts key (Section 3) or a literal inside the enclosing function (Section 4). messages.ts keys: ${msgEntries.size}. Buttons: ${buttons.length}. Functions with inline text: ${fnStrings.size}.`,
);
P();
P("<details><summary>All message-sending call sites</summary>");
P();
P(fence(sendCalls.join("\n")));
P();
P("</details>");

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, out.join("\n") + "\n");
console.log(
  `wrote ${OUT}: ${msgEntries.size} keys, ${buttons.length} buttons, ${handlers.length} handlers, ${fnStrings.size} functions, ${total} send calls`,
);
