import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { menus, type MenuButton } from "@/lib/telegram-preview/menu-config";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ApexNet — Telegram VPN Bot" },
      {
        name: "description",
        content:
          "ApexNet runs a Telegram bot that sells and provisions VPN services with wallet payments and 3X-UI automation.",
      },
      { property: "og:title", content: "ApexNet — Telegram VPN Bot" },
      {
        property: "og:description",
        content:
          "ApexNet runs a Telegram bot that sells and provisions VPN services with wallet payments and 3X-UI automation.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const TABS = [
  { id: "user", label: "منوی کاربر" },
  { id: "admin", label: "منوی ادمین" },
] as const;

function Index() {
  const [tab, setTab] = useState<"user" | "admin">("user");
  const [toast, setToast] = useState<string | null>(null);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const showToast = (button: MenuButton) => {
    setToast(`${button.emoji} ${button.label}`);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(null), 1800);
  };

  const menu = menus[tab];

  return (
    <main
      dir="rtl"
      lang="fa"
      className="flex min-h-screen justify-center bg-tg-bg px-3 py-5"
    >
      <div className="flex w-full max-w-[420px] flex-col gap-4">
        {/* Tab switcher */}
        <div className="grid grid-cols-2 gap-1.5 rounded-2xl bg-tg-surface p-1.5">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={
                "h-10 rounded-xl text-sm font-semibold transition-all duration-150 active:scale-[0.97] " +
                (tab === t.id
                  ? "bg-tg-accent text-tg-on-accent"
                  : "bg-tg-button text-tg-button-text")
              }
            >
              {t.label}
            </button>
          ))}
        </div>

        <Link
          to="/preview"
          className="rounded-xl bg-tg-surface px-3 py-2 text-center text-sm text-tg-button-text transition-colors hover:bg-tg-button"
        >
          👁 پیش‌نمایش پیام افزودن سرور
        </Link>

        {/* Keyboard */}
        <div className="flex flex-col gap-2">
          {menu.rows.map((row, rowIndex) => (
            <div key={rowIndex} className="grid grid-cols-2 gap-2">
              {row.map((button) => (
                <KeyButton key={button.label} button={button} onTap={showToast} />
              ))}
            </div>
          ))}
          {menu.fullWidth ? (
            <KeyButton
              button={menu.fullWidth}
              onTap={showToast}
              danger
              className="col-span-2"
            />
          ) : null}
        </div>
      </div>

      {toast ? <Toast text={toast} /> : null}
    </main>
  );
}

function KeyButton({
  button,
  onTap,
  danger = false,
  className = "",
}: {
  button: MenuButton;
  onTap: (button: MenuButton) => void;
  danger?: boolean;
  className?: string;
}) {
  return (
    <button
      onClick={() => onTap(button)}
      className={
        "flex h-14 items-center justify-center gap-2 rounded-xl px-3 text-sm font-medium text-tg-button-text transition-all duration-150 active:scale-[0.97] " +
        (danger
          ? "bg-tg-danger hover:bg-tg-danger-hover "
          : "bg-tg-button hover:bg-tg-button-hover ") +
        className
      }
    >
      <span className="shrink-0 text-base leading-none">{button.emoji}</span>
      <span className="leading-none">{button.label}</span>
    </button>
  );
}

function Toast({ text }: { text: string }) {
  return (
    <div
      dir="rtl"
      className="fixed inset-x-0 bottom-6 z-50 flex justify-center px-4"
    >
      <div className="animate-in fade-in slide-in-from-bottom-2 rounded-full bg-tg-surface px-4 py-2 text-sm text-tg-button-text shadow-lg">
        {text}
      </div>
    </div>
  );
}
