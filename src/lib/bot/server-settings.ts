import { InlineKeyboard, type Context } from "grammy";
import type { Server, User } from "./db.server";
import { adminDb } from "./db.server";
import { encryptSecret } from "./crypto";
import { normalizePanelUrl, ThreeXUIClient } from "./three-x-ui";
import { setChatState } from "./repository";
import { KEEP_ROW } from "./keyboard-layout";

export const SERVER_FIELDS = {
  name: {
    property: "name",
    column: "name",
    section: "info",
    emoji: "🖥",
    title: "نام سرور",
    instruction: "نام جدید سرور را بفرستید.",
    hint: "مثال: <code>Germany-01</code>",
  },
  location: {
    property: "location",
    column: "location",
    section: "info",
    emoji: "📍",
    title: "لوکیشن",
    instruction: "لوکیشن جدید را بفرستید.",
    hint: "مثال: <code>Frankfurt</code>",
  },
  flag: {
    property: "flag",
    column: "flag",
    section: "info",
    emoji: "🏳️",
    title: "پرچم",
    instruction: "ایموجی پرچم جدید را بفرستید.",
    hint: "مثال: 🇩🇪",
  },
  price: {
    property: "pricePerGbDayToman",
    column: "price_per_gb_day_toman",
    section: "main",
    emoji: "💵",
    title: "قیمت",
    instruction: "قیمت جدید هر گیگابایت در روز را به تومان بفرستید.",
    hint: "مثال: <code>2000</code>",
  },
  panel_url: {
    property: "panelUrl",
    column: "panel_url",
    section: "panel",
    emoji: "🌐",
    title: "آدرس پنل",
    instruction: "آدرس جدید پنل 3X-UI را همراه با پورت بفرستید.",
    hint: "مثال: <code>https://panel.example.com:2053</code>",
  },
  panel_username: {
    property: "username",
    column: "username",
    section: "panel",
    emoji: "👤",
    title: "نام کاربری پنل",
    instruction: "نام کاربری جدید ورود به پنل را بفرستید.",
    hint: "مثال: <code>admin</code>",
  },
  panel_password: {
    property: "encryptedPassword",
    column: "encrypted_password",
    section: "panel",
    emoji: "🔑",
    title: "رمز پنل",
    instruction: "رمز جدید ورود به پنل را بفرستید.",
    hint: "رمز رمزگذاری می‌شود و پیام شما بلافاصله پاک خواهد شد.",
  },
  inbound_id: {
    property: "inboundId",
    column: "inbound_id",
    section: "panel",
    emoji: "🔢",
    title: "شماره ورودی",
    instruction: "شماره Inbound جدید را بفرستید.",
    hint: "مثال: <code>1</code>",
  },
  sub_domain: {
    property: "subDomain",
    column: "sub_domain",
    section: "sub",
    emoji: "🔗",
    title: "دامنه اشتراک",
    instruction: "دامنه جدید لینک اشتراک را بفرستید.",
    hint: "مثال: <code>sub.example.com</code>",
  },
  sub_port: {
    property: "subPort",
    column: "sub_port",
    section: "sub",
    emoji: "🔌",
    title: "پورت اشتراک",
    instruction: "پورت جدید اشتراک را بفرستید.",
    hint: "مثال: <code>2096</code>",
  },
  sub_path: {
    property: "subPath",
    column: "sub_path",
    section: "sub",
    emoji: "📂",
    title: "مسیر اشتراک",
    instruction: "مسیر (Path) جدید اشتراک را بدون «/» بفرستید.",
    hint: "مثال: <code>sub</code>",
  },
  tls: {
    property: "subUseTls",
    column: "sub_use_tls",
    section: "sub",
    emoji: "🔒",
    title: "رمزنگاری (TLS)",
    instruction: "آیا اشتراک با TLS کار می‌کند؟",
    hint: "باید با تنظیمات Subscription در 3X-UI یکسان باشد.",
  },
} as const;
export type ServerField = keyof typeof SERVER_FIELDS;
type Section = "main" | "info" | "panel" | "sub";
type Value = string | number | boolean;
export type ServerEditState = {
  flow: "edit_server";
  server_id: string;
  field: ServerField;
  message_id: number;
  value?: Value;
  stage?: "input" | "confirm" | "retry";
};
export const SERVER_EDIT_ACTIONS = new Set(["ssm", "sse", "ssx", "ssd", "sst", "ssok", "ssr"]);
const fieldKey = (v: string | undefined): v is ServerField =>
  !!v && Object.hasOwn(SERVER_FIELDS, v);
const uuid = (v: string | undefined): v is string =>
  !!v && /^[a-f\d]{8}(-[a-f\d]{4}){3}-[a-f\d]{12}$/i.test(v);
const escape = (v: unknown) =>
  String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
const code = (v: unknown) => `<code>${escape(v)}</code>`;
const fa = (v: string | number) =>
  new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 0 }).format(Number(v));
const latin = (v: string) =>
  v
    .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
/** RTL mark (U+200F) — see admin.ts's markLine/markTitle for the full rationale; this
 * module is entirely admin-facing (server settings screens), so every line/title built
 * here gets the same anchoring, finishing the RLM pass that earlier skipped this file. */
const RLM = "\u200F";
const EMOJI_LEAD = /^((?:\p{Emoji}\uFE0F?)+)(\s+)/u;
const markLine = (s: string): string => (s.startsWith(RLM) ? s : RLM + s);
function markTitle(inner: string): string {
  if (inner.startsWith(RLM)) return inner;
  const lead = inner.match(EMOJI_LEAD);
  return lead ? lead[0] + RLM + inner.slice(lead[0].length) : RLM + inner;
}
function markTitleStr(title: string): string {
  const wrapped = title.includes("<b>") ? title : `<b>${title}</b>`;
  const m = wrapped.match(/^<b>([\s\S]*?)<\/b>(.*)$/s);
  return m ? `<b>${markTitle(m[1]!)}</b>${m[2]}` : markLine(wrapped);
}
const markBlock = (block: string) =>
  block
    .split("\n")
    .map((line) => (line ? markLine(line) : line))
    .join("\n");
// Same block shape as the admin M builder.
const M = (title: string, ...blocks: string[]) =>
  [markTitleStr(title), ...blocks.filter(Boolean).map(markBlock)].join("\n\n");
const identity = (s: Server) => `${escape(s.name)} ${escape(s.flag)}`;
export function serverSubscriptionHost(s: Server): string {
  if (s.subDomain && s.subDomain !== "-") return s.subDomain;
  try {
    return new URL(s.panelUrl).hostname;
  } catch {
    return "";
  }
}
const valueView = (s: Server, field: ServerField, proposed?: Value): string => {
  const v = proposed ?? s[SERVER_FIELDS[field].property];
  if (field === "panel_password") return "••••••••";
  if (field === "tls") return v ? "بله" : "خیر";
  if (field === "price") return `${fa(Number(v))} تومان`;
  if (field === "sub_port" || field === "inbound_id") return v == null ? "ثبت نشده" : fa(String(v));
  if (field === "sub_domain")
    return code(v && v !== "-" ? v : serverSubscriptionHost({ ...s, subDomain: "-" }));
  if (field === "panel_url") return code(v);
  return escape(v);
};
type Button = [string, string];
const keyboard = (...rows: Button[][]) => {
  const k = new InlineKeyboard();
  for (const row of rows) {
    for (const [label, data] of row) k.text(label, data);
    k.row();
  }
  return k;
};
const target = (s: Server, section: Section) =>
  section === "main" ? `admin:srva:${s.id}` : `admin:ssm:${s.id}:${section}`;
const editButton = (s: Server, f: ServerField): Button => [
  `${SERVER_FIELDS[f].emoji} ${f === "tls" ? "رمزنگاری" : f === "panel_username" ? "نام کاربری" : SERVER_FIELDS[f].title}`,
  `admin:sse:${s.id}:${f}`,
];
type ServerSettingsStats = { users: number; services: number };
export function serverSettingsView(
  s: Server,
  section: Section = "main",
  notice = "",
  stats?: ServerSettingsStats,
): [string, InlineKeyboard] {
  const row = (f: ServerField, label?: string) =>
    `${SERVER_FIELDS[f].emoji} ${label ?? SERVER_FIELDS[f].title}: ${valueView(s, f)}`;
  const infoRows = [row("name"), row("location"), row("flag"), `${row("price")} / گیگابایت / روز`];
  const subRows = [
    "🔗 لینک اشتراک: ••••••••",
    row("sub_port"),
    row("sub_path"),
    row("tls", "رمزنگاری"),
  ];
  const panelRows = [
    "🌐 آدرس پنل: ••••••••",
    row("panel_username", "نام کاربری"),
    row("panel_password"),
    row("inbound_id"),
  ];
  const heading = (title: string) => `${title} | ${escape(s.flag)} ${escape(s.name)}`;
  let text: string, k: InlineKeyboard;
  if (section === "main") {
    text = [
      heading("<b>🖥 سرور</b>"),
      `${row("location")} ${escape(s.flag)}`,
      `🛒 فروش: ${s.enabled ? "🟢 فعال" : "⚪ غیرفعال"}`,
      `${row("price")} / گیگابایت / روز`,
    ].join("\n");
    k = keyboard(
      [
        [s.enabled ? "⚪ غیرفعال کردن" : "🟢 فعال کردن", `admin:srvtg:${s.id}`],
        ["📝 ویرایش اطلاعات", target(s, "info")],
      ],
      [[`${KEEP_ROW}↩️ بازگشت`, `admin:srv:${s.id}`]],
    );
  } else {
    text = M(
      heading("<b>✏️ ویرایش اطلاعات</b>"),
      "کدام مورد را می‌خواهید ویرایش کنید؟",
      infoRows.join("\n"),
      panelRows.join("\n"),
      subRows.join("\n"),
    );
    k = keyboard(
      [editButton(s, "name"), editButton(s, "location")],
      [editButton(s, "panel_url"), editButton(s, "panel_username")],
      [editButton(s, "panel_password"), editButton(s, "inbound_id")],
      [editButton(s, "sub_domain"), editButton(s, "sub_port")],
      [editButton(s, "sub_path"), editButton(s, "tls")],
      [editButton(s, "price"), ["🗑 حذف سرور", `admin:srvdel:${s.id}`]],
      [[`${KEEP_ROW}↩️ بازگشت`, target(s, "main")]],
    );
  }
  return [notice ? `${markLine(notice)}\n\n${text}` : text, k];
}
export function serverEditView(
  s: Server,
  state: ServerEditState,
  notice = "",
): [string, InlineKeyboard] {
  const f = state.field,
    def = SERVER_FIELDS[f];
  const text = M(
    `<b>${def.emoji} ویرایش ${def.title}</b>`,
    def.instruction,
    `🖥 سرور: ${identity(s)}\n${def.emoji} مقدار فعلی: ${valueView(s, f)}`,
    `💡 ${def.hint}`,
  );
  const k = new InlineKeyboard();
  if (state.stage === "retry") k.text("🔁 تلاش دوباره", `admin:ssr:${s.id}:${f}`).row();
  if (state.stage === "confirm") k.text("🔁 تلاش دوباره", `admin:ssok:${s.id}:${f}`).row();
  if (f === "sub_domain") k.text("🌐 همان دامنه پنل", `admin:ssd:${s.id}:${f}`).row();
  if (f === "tls")
    k.text("✅ بله", `admin:sst:${s.id}:${f}:1`).text("❌ خیر", `admin:sst:${s.id}:${f}:0`).row();
  k.text("❌ انصراف", `admin:ssx:${s.id}:${f}`);
  return [notice ? `${markLine(notice)}\n\n${text}` : text, k];
}
export function serverEditState(raw: string | null | undefined): ServerEditState | null {
  if (!raw?.startsWith("admin:sse:")) return null;
  try {
    const s = JSON.parse(raw.slice(10));
    if (
      s.flow !== "edit_server" ||
      !uuid(s.server_id) ||
      !fieldKey(s.field) ||
      !Number.isSafeInteger(s.message_id) ||
      s.message_id < 1
    )
      return null;
    return s;
  } catch {
    return null;
  }
}
const store = (uid: number, state: ServerEditState) =>
  setChatState(uid, `admin:sse:${JSON.stringify(state)}`);
export async function validateServerEdit(
  field: ServerField,
  raw: string,
): Promise<{ value: Value } | { error: string }> {
  const t = raw.trim(),
    digits = latin(t);
  if (field === "tls") return { error: "" };
  if (field === "flag" && !/[\u{1F1E6}-\u{1F1FF}]{2}/u.test(t))
    return { error: "⚠️ ایموجی پرچم بفرستید." };
  if (field === "panel_url") {
    if (!/^https?:\/\//i.test(t)) return { error: "⚠️ آدرس باید با http یا https شروع شود." };
    try {
      const u = new URL(normalizePanelUrl(t));
      if (u.username || u.password || u.search || u.hash)
        return { error: "⚠️ آدرس پنل نامعتبر است." };
      return { value: u.toString().replace(/\/$/, "") };
    } catch {
      return { error: "⚠️ آدرس پنل نامعتبر است." };
    }
  }
  if (field === "price" || field === "inbound_id") {
    if (
      !/^\d+$/.test(digits) ||
      !Number.isSafeInteger(Number(digits)) ||
      (field === "price" && Number(digits) <= 0)
    )
      return { error: "⚠️ فقط عدد بفرستید." };
    return { value: field === "price" ? Number(digits) : String(Number(digits)) };
  }
  if (field === "sub_port") {
    const n = Number(digits);
    return /^\d+$/.test(digits) && n >= 1 && n <= 65535
      ? { value: n }
      : { error: "⚠️ پورت باید بین ۱ تا ۶۵۵۳۵ باشد." };
  }
  if (field === "sub_domain") {
    if (t === "-") return { value: "-" };
    const domain = digits
      .replace(/^https?:\/\//i, "")
      .replace(/\/+$/, "")
      .toLowerCase();
    return /^(?=.{1,253}$)([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(domain)
      ? { value: domain }
      : { error: "⚠️ دامنه معتبر بفرستید." };
  }
  const value = field === "sub_path" ? t.replace(/^\/+|\/+$/g, "") : t;
  if (!value) return { error: "⚠️ مقدار خالی است." };
  return { value: field === "panel_password" ? await encryptSecret(value) : value };
}
type Dependencies = {
  findServer: (id: string) => Promise<Server | null>;
  findUser: (id: number) => Promise<User | null>;
  update: (id: string, patch: Record<string, Value>) => Promise<Server | null>;
  audit: (
    adminId: string,
    action: string,
    target: string,
    id: string,
    details: object,
  ) => Promise<void>;
};
async function show(ctx: Context, mid: number, text: string, k: InlineKeyboard) {
  if (!ctx.chat || !mid) return;
  try {
    await ctx.api.editMessageText(ctx.chat.id, mid, text, {
      parse_mode: "HTML",
      link_preview_options: { is_disabled: true },
      reply_markup: k,
    });
  } catch (e) {
    if (!(e instanceof Error && e.message.includes("message is not modified"))) throw e;
  }
}
export async function showServerSettings(
  ctx: Context,
  s: Server,
  mid: number,
  section: Section = "main",
  notice = "",
) {
  let stats: ServerSettingsStats | undefined;
  if (section === "main") {
    try {
      const { data, error } = await adminDb()
        .from("apexnet_services")
        .select("user_id")
        .eq("server_id", s.id)
        .limit(100000);
      if (!error && data)
        stats = {
          users: new Set(data.map((service: { user_id: number }) => service.user_id)).size,
          services: data.length,
        };
    } catch {
      /* Unavailable statistics must not prevent displaying server settings. */
    }
  }
  const [text, k] = serverSettingsView(s, section, notice, stats);
  await show(ctx, mid, text, k);
}
async function showEdit(ctx: Context, s: Server, st: ServerEditState, notice = "") {
  const [text, k] = serverEditView(s, st, notice);
  await show(ctx, st.message_id, text, k);
}
async function warning(ctx: Context, text: string) {
  if (!ctx.chat) return;
  const m = await ctx.reply(markLine(text), { parse_mode: "HTML" });
  await new Promise((r) => setTimeout(r, 4000));
  await ctx.api.deleteMessage(ctx.chat.id, m.message_id).catch(() => undefined);
}
async function save(
  ctx: Context,
  uid: number,
  s: Server,
  st: ServerEditState,
  dep: Dependencies,
  tested = false,
) {
  if (st.value === undefined) return;
  try {
    const updated = await dep.update(s.id, { [SERVER_FIELDS[st.field].column]: st.value });
    if (!updated) {
      await showEdit(ctx, s, st, "⚠️ سرور پیدا نشد.");
      return;
    }
    await dep
      .audit(String(ctx.from?.id ?? ""), "server_edit", "server", s.id, { field: st.field })
      .catch(() => undefined);
    await setChatState(uid, null);
    await showServerSettings(
      ctx,
      updated,
      st.message_id,
      SERVER_FIELDS[st.field].section,
      tested ? "✅ ذخیره شد و اتصال برقرار است." : "✅ ذخیره شد.",
    );
  } catch {
    await store(uid, st);
    await showEdit(ctx, s, st, "⚠️ ذخیره نشد. دوباره تلاش کنید.");
  }
}
async function accept(
  ctx: Context,
  uid: number,
  s: Server,
  st: ServerEditState,
  dep: Dependencies,
) {
  const def = SERVER_FIELDS[st.field];
  if (def.section === "sub") {
    st.stage = "confirm";
    await store(uid, st);
    const text = M(
      "<b>⚠️ تأیید تغییر اشتراک</b>",
      `🖥 سرور: ${identity(s)}\n${def.emoji} ${def.title}: ${valueView(s, st.field)} ⬅️ ${valueView(s, st.field, st.value)}`,
      "لینک‌های جدید با این تنظیمات ساخته می‌شوند؛ لینک‌های تحویل‌شده قبلی در ربات تغییر نمی‌کنند.\n💡 مقدار جدید باید با تنظیمات Subscription در 3X-UI یکسان باشد.",
    );
    await show(
      ctx,
      st.message_id,
      text,
      keyboard([
        ["✅ بله، ذخیره شود", `admin:ssok:${s.id}:${st.field}`],
        ["❌ خیر", `admin:ssx:${s.id}:${st.field}`],
      ]),
    );
  } else if (def.section === "panel") {
    st.stage = "retry";
    await store(uid, st);
    await show(ctx, st.message_id, markLine("⏳ در حال بررسی اتصال..."), new InlineKeyboard());
    const candidate = { ...s, [def.property]: st.value };
    let ok = false;
    try {
      ok = (await new ThreeXUIClient(candidate).verify()).ok;
    } catch {
      /* old value remains */
    }
    if (!ok) {
      await showEdit(ctx, s, st, "⚠️ اتصال برقرار نشد. مقدار قبلی حفظ شد.");
      return;
    }
    await save(ctx, uid, s, st, dep, true);
  } else {
    await store(uid, st);
    await save(ctx, uid, s, st, dep);
  }
}
export async function serverSettingsCallback(
  ctx: Context,
  action: string,
  id: string | undefined,
  field: string | undefined,
  arg: string | undefined,
  uid: number | null,
  dep: Dependencies,
): Promise<boolean | null> {
  if (!SERVER_EDIT_ACTIONS.has(action)) return null;
  if (!uuid(id) || !uid) return true;
  const mid = ctx.callbackQuery?.message?.message_id;
  if (!mid) return true;
  const s = await dep.findServer(id);
  if (!s) {
    await setChatState(uid, null);
    await show(ctx, mid, markLine("⚠️ سرور پیدا نشد."), keyboard([["↩️ بازگشت", "admin:srvl"]]));
    return true;
  }
  if (action === "ssm") {
    if (field !== "info" && field !== "panel" && field !== "sub") return true;
    await setChatState(uid, null);
    await showServerSettings(ctx, s, mid, field);
    return true;
  }
  if (!fieldKey(field)) return true;
  if (action === "sse") {
    const st: ServerEditState = {
      flow: "edit_server",
      server_id: id,
      field,
      message_id: mid,
      stage: "input",
    };
    await store(uid, st);
    await showEdit(ctx, s, st);
    return true;
  }
  const me = await dep.findUser(uid);
  const st =
    me?.chatStateExpiresAt && me.chatStateExpiresAt.getTime() > Date.now()
      ? serverEditState(me.chatState)
      : null;
  if (!st || st.server_id !== id || st.field !== field || st.message_id !== mid) {
    await warning(ctx, "⚠️ این مرحله فعال نیست؛ دوباره از تنظیمات شروع کنید.");
    return true;
  }
  if (action === "ssx") {
    await setChatState(uid, null);
    await showServerSettings(ctx, s, mid, SERVER_FIELDS[field].section);
  } else if (action === "ssd" && field === "sub_domain" && st.stage !== "confirm") {
    st.value = "-";
    await accept(ctx, uid, s, st, dep);
  } else if (
    action === "sst" &&
    field === "tls" &&
    (arg === "0" || arg === "1") &&
    st.stage !== "confirm"
  ) {
    st.value = arg === "1";
    await accept(ctx, uid, s, st, dep);
  } else if (
    action === "ssok" &&
    st.stage === "confirm" &&
    st.value !== undefined &&
    SERVER_FIELDS[field].section === "sub"
  )
    await save(ctx, uid, s, st, dep);
  else if (
    action === "ssr" &&
    st.stage === "retry" &&
    st.value !== undefined &&
    SERVER_FIELDS[field].section === "panel"
  )
    await accept(ctx, uid, s, st, dep);
  return true;
}
export async function serverSettingsText(
  ctx: Context,
  admin: User,
  raw: string,
  dep: Dependencies,
): Promise<boolean> {
  const st = serverEditState(admin.chatState);
  if (!st) return false;
  if (st.field === "tls" || st.stage === "confirm") return true;
  if (ctx.chat && ctx.message && st.field === "panel_password")
    await ctx.api.deleteMessage(ctx.chat.id, ctx.message.message_id).catch(() => undefined);
  const parsed = await validateServerEdit(st.field, raw);
  if ("error" in parsed) {
    await warning(ctx, parsed.error);
    return true;
  }
  if (ctx.chat && ctx.message && st.field !== "panel_password")
    await ctx.api.deleteMessage(ctx.chat.id, ctx.message.message_id).catch(() => undefined);
  const s = await dep.findServer(st.server_id);
  if (!s) {
    await setChatState(admin.id, null);
    await show(
      ctx,
      st.message_id,
      markLine("⚠️ سرور پیدا نشد."),
      keyboard([["↩️ بازگشت", "admin:srvl"]]),
    );
    return true;
  }
  st.value = parsed.value;
  await accept(ctx, admin.id, s, st, dep);
  return true;
}
