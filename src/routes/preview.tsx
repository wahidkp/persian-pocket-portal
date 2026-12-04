import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  ArrowRight,
  CheckCheck,
  ChevronDown,
  EllipsisVertical,
  Menu,
  Paperclip,
  RotateCcw,
  Smile,
} from "lucide-react";
import { parseTgHtml, type TgNode } from "@/lib/telegram-preview/tg-html";

export const Route = createFileRoute("/preview")({
  head: () => ({
    meta: [
      { title: "پیش‌نمایش پیام ربات — ApexNet" },
      {
        name: "description",
        content:
          "پیش‌نمایش دقیق پیام «افزودن سرور جدید» ربات ApexNet در محیط تاریک تلگرام، با ویرایش زنده متن.",
      },
      { property: "og:title", content: "پیش‌نمایش پیام ربات — ApexNet" },
      {
        property: "og:description",
        content:
          "پیام‌های ربات تلگرام ApexNet را قبل از ارسال ببینید و متن HTML آن‌ها را زنده ویرایش کنید.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PreviewPage,
});

const DEFAULT_MESSAGE = `➕ <b>افزودن سرور جدید</b>

اطلاعات را در <b>۱۲ خط</b> و به همین ترتیب بفرستید.

💡 کل قالب را لمس کنید تا کپی شود، سپس مقادیر را کنار هر خط بنویسید:

<pre>نام سرور: 
موقعیت: 
پرچم: 
آدرس پنل: 
نام کاربری: 
رمز: 
شماره ورودی: 
قیمت هر GB در روز (تومان): 
دامنه اشتراک: 
پورت اشتراک: 
مسیر اشتراک: 
رمزنگاری (بله/خیر): </pre>

🔒 <i>رمز رمزگذاری می‌شود و پیام شما فوراً پاک خواهد شد.</i>

⚠️ <b>نکته مهم:</b> مقادیر اشتراک باید با تنظیمات <b>Subscription</b> در پنل 3X-UI یکسان باشد.`;

const TIME = "20:48";

function PreviewPage() {
  const [raw, setRaw] = useState(DEFAULT_MESSAGE);
  const [cancelled, setCancelled] = useState(false);
  const [editorOpen, setEditorOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const timer = useRef<number | null>(null);
  const chatEnd = useRef<HTMLDivElement | null>(null);

  const nodes = useMemo(() => parseTgHtml(raw), [raw]);

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current);
    },
    [],
  );

  useEffect(() => {
    if (cancelled) chatEnd.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [cancelled]);

  const showToast = (text: string) => {
    setToast(text);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(null), 1600);
  };

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    showToast("کپی شد ✅");
  };

  return (
    <main dir="rtl" lang="fa" className="min-h-screen bg-tgc-chat px-0 py-0 sm:px-4 sm:py-6">
      <div className="mx-auto flex w-full max-w-[420px] flex-col gap-4 lg:max-w-[880px] lg:flex-row lg:items-start lg:justify-center">
        {/* Phone */}
        <section className="flex h-[100dvh] w-full max-w-[420px] flex-col overflow-hidden bg-tgc-chat shadow-2xl sm:h-[780px] sm:rounded-[28px] sm:border sm:border-tgc-bar">
          <TopBar />

          <div className="tgc-pattern flex-1 overflow-y-auto px-2.5 py-3">
            <div className="mb-3 flex justify-center">
              <span className="rounded-full bg-tgc-bar/80 px-3 py-0.5 text-xs text-tgc-text/80">
                امروز
              </span>
            </div>

            {/* User message */}
            <div className="mb-2 flex justify-start">
              <div className="relative max-w-[80%] rounded-2xl rounded-br-[4px] bg-tgc-user px-3 pb-1.5 pt-2 text-[15px] text-tgc-text">
                <span>🖥 سرورها</span>
                <span className="ms-3 inline-flex translate-y-1 items-center gap-0.5 align-bottom text-[11px] text-tgc-text/75">
                  {TIME}
                  <CheckCheck className="size-3.5" strokeWidth={2.4} />
                </span>
              </div>
            </div>

            {/* Bot message + inline keyboard */}
            <div className="flex flex-col items-end gap-1">
              <BotBubble>
                <TgContent nodes={nodes} onCopy={copy} />
              </BotBubble>
              <div className="w-full max-w-[88%]">
                <button
                  type="button"
                  onClick={() => setCancelled(true)}
                  className="w-full rounded-xl bg-tgc-key px-3 py-2.5 text-sm font-medium text-tgc-text backdrop-blur-sm transition-all hover:brightness-125 active:scale-[0.98]"
                >
                  ❌ انصراف
                </button>
              </div>
            </div>

            {cancelled ? (
              <div className="mt-2 flex flex-col items-end">
                <BotBubble>عملیات لغو شد.</BotBubble>
              </div>
            ) : null}
            <div ref={chatEnd} />
          </div>

          <BottomBar />
        </section>

        {/* Editor */}
        <aside className="mx-3 mb-6 rounded-2xl border border-tgc-bar bg-tgc-bar text-tgc-text sm:mx-0 lg:w-[400px]">
          <button
            type="button"
            onClick={() => setEditorOpen((v) => !v)}
            className="flex w-full items-center justify-between gap-2 px-4 py-3 text-sm font-semibold"
            aria-expanded={editorOpen}
          >
            <span>✏️ ویرایش متن</span>
            <ChevronDown
              className={"size-4 transition-transform " + (editorOpen ? "rotate-180" : "")}
            />
          </button>
          {editorOpen ? (
            <div className="flex flex-col gap-2 px-4 pb-4">
              <p className="text-xs text-tgc-muted">
                متن به قالب HTML تلگرام است؛ تگ‌های &lt;b&gt;، &lt;i&gt;، &lt;code&gt; و &lt;pre&gt;
                پشتیبانی می‌شوند.
              </p>
              <textarea
                dir="auto"
                value={raw}
                onChange={(e) => setRaw(e.target.value)}
                spellCheck={false}
                className="min-h-[360px] w-full resize-y rounded-xl border border-tgc-chat bg-tgc-pre p-3 font-mono text-[13px] leading-6 text-tgc-text outline-none focus:border-tgc-blue"
              />
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setRaw(DEFAULT_MESSAGE);
                    setCancelled(false);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-tgc-bubble px-3 py-1.5 text-xs text-tgc-text hover:brightness-125"
                >
                  <RotateCcw className="size-3.5" /> بازگردانی متن اصلی
                </button>
                <Link
                  to="/"
                  className="inline-flex items-center rounded-lg bg-tgc-bubble px-3 py-1.5 text-xs text-tgc-blue hover:brightness-125"
                >
                  منوهای ربات
                </Link>
              </div>
            </div>
          ) : null}
        </aside>
      </div>

      {toast ? (
        <div className="pointer-events-none fixed inset-x-0 bottom-24 z-50 flex justify-center px-4">
          <div className="animate-in fade-in slide-in-from-bottom-2 rounded-full bg-tgc-bar px-4 py-2 text-sm text-tgc-text shadow-lg">
            {toast}
          </div>
        </div>
      ) : null}
    </main>
  );
}

function TopBar() {
  return (
    <header className="flex h-14 shrink-0 items-center gap-3 bg-tgc-bar px-3 text-tgc-text">
      <button type="button" aria-label="بازگشت" className="rounded-full p-1.5 hover:bg-tgc-bubble">
        <ArrowRight className="size-5" />
      </button>
      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-tgc-blue to-tgc-user text-base font-bold text-tgc-text">
        A
      </div>
      <div className="flex min-w-0 flex-1 flex-col leading-tight">
        <span className="truncate text-[15px] font-semibold">apexnet</span>
        <span className="text-xs text-tgc-muted">ربات</span>
      </div>
      <button type="button" aria-label="منو" className="rounded-full p-1.5 hover:bg-tgc-bubble">
        <EllipsisVertical className="size-5" />
      </button>
    </header>
  );
}

function BottomBar() {
  return (
    <footer className="flex shrink-0 items-center gap-2 bg-tgc-bar px-2 py-2 text-tgc-muted">
      <button
        type="button"
        aria-label="منوی ربات"
        className="flex h-9 shrink-0 items-center gap-1 rounded-full bg-tgc-blue px-3 text-sm font-semibold text-tgc-chat"
      >
        <Menu className="size-4" />
        منو
      </button>
      <Smile className="size-6 shrink-0" />
      <div className="flex-1 text-[15px] text-tgc-muted/80">پیام</div>
      <Paperclip className="size-6 shrink-0 -rotate-45" />
    </footer>
  );
}

function BotBubble({ children }: { children: ReactNode }) {
  return (
    <div className="relative max-w-[88%] rounded-2xl rounded-bl-[4px] bg-tgc-bubble px-3 pb-1.5 pt-2 text-[15px] leading-[1.65] text-tgc-text">
      {/* tail */}
      <svg
        aria-hidden
        viewBox="0 0 11 20"
        className="absolute -left-[7px] bottom-0 h-5 w-[11px] fill-tgc-bubble"
      >
        <path d="M11 0v20H0C5 18 10 14 11 0z" />
      </svg>
      <div className="whitespace-pre-wrap break-words">{children}</div>
      <div className="mt-0.5 text-left text-[11px] text-tgc-muted">{TIME}</div>
    </div>
  );
}

function TgContent({ nodes, onCopy }: { nodes: TgNode[]; onCopy: (text: string) => void }) {
  return (
    <>
      {nodes.map((node, i) => (
        <TgNodeView key={i} node={node} onCopy={onCopy} />
      ))}
    </>
  );
}

function TgNodeView({ node, onCopy }: { node: TgNode; onCopy: (text: string) => void }) {
  switch (node.type) {
    case "text":
      return <>{node.text}</>;
    case "pre":
      return (
        <button
          type="button"
          onClick={() => onCopy(node.text)}
          dir="ltr"
          title="لمس برای کپی"
          className="my-2 block w-full cursor-pointer overflow-x-auto rounded-lg border-s-[3px] border-tgc-blue bg-tgc-pre px-3 py-2 text-left font-mono text-[13px] leading-6 text-tgc-text transition-colors hover:brightness-110 active:brightness-125"
        >
          <pre className="whitespace-pre-wrap break-words font-mono">{node.text}</pre>
        </button>
      );
    case "code":
      return (
        <code
          dir="ltr"
          onClick={() => onCopy(textOf(node.children))}
          className="cursor-pointer rounded bg-tgc-pre px-1 font-mono text-[13px] text-tgc-blue"
        >
          <TgContent nodes={node.children} onCopy={onCopy} />
        </code>
      );
    case "b":
      return (
        <b className="font-bold">
          <TgContent nodes={node.children} onCopy={onCopy} />
        </b>
      );
    case "i":
      return (
        <i className="italic">
          <TgContent nodes={node.children} onCopy={onCopy} />
        </i>
      );
    case "u":
      return (
        <u>
          <TgContent nodes={node.children} onCopy={onCopy} />
        </u>
      );
    case "s":
      return (
        <s>
          <TgContent nodes={node.children} onCopy={onCopy} />
        </s>
      );
    case "a":
      return (
        <a
          href={node.href}
          target="_blank"
          rel="noreferrer"
          className="text-tgc-blue underline-offset-2 hover:underline"
        >
          <TgContent nodes={node.children} onCopy={onCopy} />
        </a>
      );
  }
}

function textOf(nodes: TgNode[]): string {
  return nodes
    .map((n) => (n.type === "text" || n.type === "pre" ? n.text : textOf(n.children)))
    .join("");
}
