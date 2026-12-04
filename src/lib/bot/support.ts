import { InlineKeyboard } from "grammy";
import type { Ticket } from "./db.server";
import type { Language } from "./messages";

export const SUPPORT_PAGE = 8;
export const SUPPORT_MIN = 10;
export const SUPPORT_MAX = 3000;
export const supportEscape = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const num = (n: number, language: Language) =>
  new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(n);
const L = (language: Language, fa: string, en: string) => (language === "fa" ? fa : en);
export function supportMessage(
  emoji: string,
  title: string,
  description: string,
  rows: string[],
  tip: string,
  quote?: string,
) {
  return [
    `${emoji} <b>${title}</b>`,
    description,
    rows.join("\n"),
    quote === undefined ? "" : `<blockquote>${supportEscape(quote)}</blockquote>`,
    `💡 ${tip}`,
  ]
    .filter(Boolean)
    .join("\n\n");
}
export function supportWhen(date: Date, language: Language) {
  if (!Number.isFinite(date.getTime())) return "—";
  const day = new Intl.DateTimeFormat(language === "fa" ? "fa-IR-u-ca-persian" : "en-GB", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone: "Asia/Tehran",
  }).format(date);
  const time = new Intl.DateTimeFormat(language === "fa" ? "fa-IR" : "en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Tehran",
  }).format(date);
  return `${day} - ${time}`;
}
const TYPES: Record<string, [string, string]> = {
  connection: ["اتصال", "Connection"],
  service: ["سرویس", "Service"],
  payment: ["پرداخت", "Payment"],
  purchase: ["خرید", "Purchase"],
  other: ["سایر موارد", "Other"],
};
export function supportType(subject: string, language: Language) {
  const key = Object.keys(TYPES).find((key) => {
    const type = TYPES[key];
    return (
      key === subject ||
      (type && [type[0], `مشکل ${type[0]}`, type[1], `${type[1]} issue`].includes(subject))
    );
  });
  const type = key ? TYPES[key] : undefined;
  return type ? type[language === "fa" ? 0 : 1] : subject || "—";
}
const STATUS: Record<string, [string, string, string]> = {
  open: ["🟢", "باز", "Open"],
  in_progress: ["⏳", "در حال بررسی", "In progress"],
  waiting_user: ["🕐", "منتظر کاربر", "Waiting for you"],
  resolved: ["✅", "حل‌شده", "Resolved"],
  closed: ["⚪", "بسته", "Closed"],
};
export function supportStatus(status: string, language: Language): [string, string] {
  const value = STATUS[status];
  return value ? [value[0], value[language === "fa" ? 1 : 2]] : ["⚪", status || "—"];
}
export const supportTerminal = (status: string) => status === "resolved" || status === "closed";
export function supportNav(
  language: Language,
  back = "menu:support",
  keyboard = new InlineKeyboard(),
) {
  return keyboard
    .text(L(language, "↩️ بازگشت", "↩️ Back"), back)
    .text(L(language, "🏠 منوی اصلی", "🏠 Main menu"), "menu:home");
}
export const supportCancel = (language: Language) =>
  new InlineKeyboard().text(L(language, "❌ انصراف", "❌ Cancel"), "menu:support");
export const supportSavedKeyboard = (language: Language) =>
  new InlineKeyboard()
    .text(L(language, "📋 درخواست‌های من", "📋 My requests"), "menu:tickets")
    .text(L(language, "🏠 منوی اصلی", "🏠 Main menu"), "menu:home");
export function supportHomeText(language: Language) {
  return supportMessage(
    "💬",
    L(language, "مرکز پشتیبانی", "Support center"),
    L(
      language,
      "در فرآیند خرید، فعال‌سازی یا اتصال هر سؤالی داشتید،\nتیم پشتیبانی به‌صورت ۲۴ ساعته پاسخگوی شماست 🌹",
      "If you have questions about purchasing, activation or connecting,\nour support team is available around the clock 🌹",
    ),
    [L(language, "🕒 ساعات پاسخگویی : شبانه‌روزی", "🕒 Availability : Around the clock")],
    L(
      language,
      "نوع مشکل را انتخاب کنید و شرح آن را بنویسید.",
      "Choose an issue type and describe it.",
    ),
  );
}
export function supportPrompt(subject: string, language: Language) {
  const tips: Record<string, [string, string]> = {
    connection: ["نام برنامه و متن خطا را هم بنویسید.", "Include the app name and error message."],
    payment: [
      "کد پیگیری و مبلغ پرداخت را هم بنویسید.",
      "Include the tracking code and payment amount.",
    ],
    service: ["کد سرویس را هم بنویسید.", "Include your service code."],
    purchase: ["کد سرویس را هم بنویسید.", "Include your service code."],
    other: ["هرچه دقیق‌تر بنویسید، سریع‌تر پاسخ می‌گیرید.", "More detail helps us answer faster."],
  };
  const tip = tips[subject] ?? tips["other"];
  return supportMessage(
    "✍️",
    L(language, "شرح مشکل", "Describe the issue"),
    L(
      language,
      "مشکل خود را کامل بنویسید و ارسال کنید.",
      "Describe your issue in full and send it.",
    ),
    [
      `📌 ${L(language, "نوع مشکل", "Issue type")} : ${supportEscape(supportType(subject, language))}`,
    ],
    tip ? tip[language === "fa" ? 0 : 1] : "—",
  );
}
export function supportValidation(length: number, language: Language) {
  const short = length < SUPPORT_MIN;
  return supportMessage(
    "⚠️",
    L(
      language,
      short ? "پیام کوتاه است" : "پیام طولانی است",
      short ? "Message too short" : "Message too long",
    ),
    L(
      language,
      short ? "شرح مشکل باید حداقل ۱۰ نویسه باشد." : "شرح مشکل نباید از ۳٬۰۰۰ نویسه بیشتر شود.",
      short
        ? "Describe your issue in at least 10 characters."
        : "Your description cannot exceed 3,000 characters.",
    ),
    [],
    L(
      language,
      short ? "کمی بیشتر توضیح دهید." : "متن را کوتاه‌تر کنید و دوباره بفرستید.",
      short ? "Please provide more detail." : "Shorten the text and resend it.",
    ),
  );
}
export const validSupportDescription = (text: string) =>
  text.length >= SUPPORT_MIN && text.length <= SUPPORT_MAX;
const codeRow = (publicId: string, language: Language) =>
  `🔖 ${L(language, "کد درخواست", "Request code")} : <code>${supportEscape(publicId)}</code>`;
const typeRow = (subject: string, language: Language) =>
  `📌 ${L(language, "نوع مشکل", "Issue type")} : ${supportEscape(supportType(subject, language))}`;
export function supportCreated(ticket: Ticket, language: Language) {
  return supportMessage(
    "✅",
    L(language, "درخواست شما ثبت شد", "Your request was submitted"),
    L(
      language,
      "پیام شما به پشتیبانی رسید 🌹\nتیم ما شبانه‌روز در دسترس است و به‌زودی پاسخ می‌دهد.",
      "Your message reached support 🌹\nOur team is available around the clock and will reply soon.",
    ),
    [
      codeRow(ticket.publicId, language),
      typeRow(ticket.subject, language),
      `🕒 ${L(language, "زمان ثبت", "Submitted")} : ${supportWhen(ticket.createdAt, language)}`,
    ],
    L(
      language,
      "پاسخ پشتیبانی همین‌جا برای شما ارسال می‌شود.",
      "Support replies will be sent here.",
    ),
  );
}
export function supportList(tickets: Ticket[], language: Language) {
  if (!tickets.length)
    return supportMessage(
      "📋",
      L(language, "درخواست‌های من", "My requests"),
      L(language, "هنوز درخواستی ثبت نکرده‌اید.", "You have not submitted any requests yet."),
      [],
      L(
        language,
        "اگر سؤالی دارید، از صفحه‌ی پشتیبانی یک درخواست ثبت کنید.",
        "If you have a question, submit a request from support.",
      ),
    );
  const statuses = [
    "open",
    "in_progress",
    "waiting_user",
    "resolved",
    ...(tickets.some((t) => t.status === "closed") ? ["closed"] : []),
  ];
  const rows = statuses.map((status) => {
    const [emoji, label] = supportStatus(status, language);
    return `${emoji} ${status === "waiting_user" && language === "fa" ? "منتظر شما" : label} : ${num(tickets.filter((t) => t.status === status).length, language)}`;
  });
  return supportMessage(
    "📋",
    L(language, "درخواست‌های من", "My requests"),
    L(language, "وضعیت درخواست‌های پشتیبانی شما.", "The status of your support requests."),
    rows,
    L(
      language,
      "یک درخواست را برای دیدن جزئیات انتخاب کنید.",
      "Select a request to see its details.",
    ),
  );
}
export function supportPageRows<T>(rows: T[], requestedPage: number) {
  const page = Math.max(
    0,
    Math.min(
      Math.floor(requestedPage) || 0,
      Math.max(0, Math.ceil(rows.length / SUPPORT_PAGE) - 1),
    ),
  );
  return {
    page,
    rows: rows.slice(page * SUPPORT_PAGE, (page + 1) * SUPPORT_PAGE),
    hasPrevious: page > 0,
    hasNext: (page + 1) * SUPPORT_PAGE < rows.length,
  };
}
function relativeTime(date: Date, language: Language) {
  if (!Number.isFinite(date.getTime())) return "—";
  const minutes = Math.max(0, Math.floor((Date.now() - date.getTime()) / 60000));
  if (minutes < 1) return L(language, "همین حالا", "Just now");
  const n =
    minutes < 60 ? minutes : minutes < 1440 ? Math.floor(minutes / 60) : Math.floor(minutes / 1440);
  return `${num(n, language)} ${L(language, minutes < 60 ? "دقیقه" : minutes < 1440 ? "ساعت" : "روز", minutes < 60 ? "minutes" : minutes < 1440 ? "hours" : "days")} ${L(language, "پیش", "ago")}`;
}
export function supportListKeyboard(tickets: Ticket[], requestedPage: number, language: Language) {
  const keyboard = new InlineKeyboard();
  const page = supportPageRows(tickets, requestedPage);
  for (const ticket of page.rows)
    keyboard
      .text(
        `${supportStatus(ticket.status, language)[0]} ${supportType(ticket.subject, language).slice(0, 40)} · ${relativeTime(ticket.createdAt, language)}`,
        `ticket:view:${ticket.id}`,
      )
      .row();
  if (!tickets.length)
    keyboard.text(L(language, "💬 ثبت درخواست", "💬 Submit a request"), "menu:support").row();
  if (page.hasPrevious)
    keyboard.text(L(language, "◀️ قبلی", "◀️ Previous"), `ticket:list:${page.page - 1}`);
  if (page.hasNext)
    keyboard.text(L(language, "بعدی ▶️", "Next ▶️"), `ticket:list:${page.page + 1}`);
  if (page.hasPrevious || page.hasNext) keyboard.row();
  return supportNav(language, "menu:support", keyboard);
}
export function supportDetail(ticket: Ticket, language: Language) {
  const [emoji, status] = supportStatus(ticket.status, language);
  const first = ticket.description.split(/\n\n\[کاربر - /)[0] ?? "";
  const quote = first.length > 300 ? first.slice(0, 300) + "…" : first || "—";
  const tip = supportTerminal(ticket.status)
    ? L(language, "این درخواست حل شده است.", "This request is closed.")
    : ticket.status === "waiting_user"
      ? L(
          language,
          "پشتیبانی پاسخ داده است؛ در صورت نیاز می‌توانید ادامه دهید.",
          "Support has replied; you may continue if needed.",
        )
      : L(
          language,
          "پشتیبانی به‌زودی پاسخ می‌دهد؛ نیازی به ارسال دوباره نیست.",
          "Support will reply soon; there is no need to resend.",
        );
  return supportMessage(
    "📋",
    supportEscape(supportType(ticket.subject, language)),
    L(language, "جزئیات درخواست شما.", "Your request details."),
    [
      codeRow(ticket.publicId, language),
      `${emoji} ${L(language, "وضعیت", "Status")} : ${supportEscape(status)}`,
      `🕒 ${L(language, "ثبت", "Submitted")} : ${supportWhen(ticket.createdAt, language)}`,
    ],
    tip,
    quote,
  );
}
export function supportDetailKeyboard(ticket: Ticket, language: Language) {
  const keyboard = new InlineKeyboard().text(
    L(language, "✉️ ارسال پیام", "✉️ Send message"),
    `ticket:followup:${ticket.id}`,
  );
  if (!supportTerminal(ticket.status))
    keyboard.text(L(language, "✅ مشکل حل شد", "✅ Problem solved"), `ticket:resolve:${ticket.id}`);
  return supportNav(language, "menu:tickets", keyboard.row());
}
export function supportReply(
  ticket: Pick<Ticket, "publicId" | "subject">,
  text: string,
  language: Language,
) {
  return supportMessage(
    "💬",
    L(language, "پاسخ پشتیبانی", "Support reply"),
    L(language, "تیم پشتیبانی به درخواست شما پاسخ داد.", "Support has replied to your request."),
    [codeRow(ticket.publicId, language), typeRow(ticket.subject, language)],
    L(
      language,
      "برای ادامه‌ی گفتگو، روی «✉️ پاسخ» بزنید.",
      "Tap ‘✉️ Reply’ to continue the conversation.",
    ),
    text,
  );
}
export function supportReplyKeyboard(id: string, language: Language) {
  return new InlineKeyboard()
    .text(L(language, "✉️ پاسخ", "✉️ Reply"), `ticket:followup:${id}`)
    .text(L(language, "✅ مشکل حل شد", "✅ Problem solved"), `ticket:resolve:${id}`)
    .row()
    .text(L(language, "🏠 منوی اصلی", "🏠 Main menu"), "menu:home");
}
export function supportResolved(
  ticket: Pick<Ticket, "publicId" | "subject">,
  at: Date,
  language: Language,
) {
  return supportMessage(
    "✅",
    L(language, "درخواست شما حل شد", "Your request was resolved"),
    L(language, "از صبوری شما سپاسگزاریم 🌹", "Thank you for your patience 🌹"),
    [
      codeRow(ticket.publicId, language),
      typeRow(ticket.subject, language),
      `🕒 ${L(language, "زمان حل", "Resolved")} : ${supportWhen(at, language)}`,
    ],
    L(
      language,
      "اگر مشکل ادامه داشت، همین‌جا پاسخ دهید تا دوباره باز شود.",
      "If the issue persists, reply here to reopen it.",
    ),
  );
}
