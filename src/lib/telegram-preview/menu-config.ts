/**
 * Single source of truth for the Telegram-style keyboard preview.
 * Edit labels/emojis here — the UI renders them exactly as written.
 */

export type MenuButton = { emoji: string; label: string };

export type MenuRow = [MenuButton, MenuButton];

export type MenuId = "user" | "admin";

export type MenuDefinition = {
  id: MenuId;
  rows: MenuRow[];
  /** Optional extra button rendered as a single full-width row. */
  fullWidth?: MenuButton;
};

export const menus: Record<MenuId, MenuDefinition> = {
  user: {
    id: "user",
    rows: [
      [
        { emoji: "🛒", label: "خرید سرویس" },
        { emoji: "📦", label: "سرویس‌های من" },
      ],
      [
        { emoji: "🧪", label: "تست رایگان" },
        { emoji: "💳", label: "کیف پول" },
      ],
      [
        { emoji: "📱", label: "راهنمای اتصال" },
        { emoji: "🎁", label: "دعوت دوستان" },
      ],
      [
        { emoji: "💬", label: "پشتیبانی" },
        { emoji: "👤", label: "حساب کاربری" },
      ],
    ],
  },
  admin: {
    id: "admin",
    rows: [
      [
        { emoji: "🔍", label: "جست‌وجو" },
        { emoji: "👤", label: "کاربران" },
      ],
      [
        { emoji: "📦", label: "سرویس‌ها" },
        { emoji: "🛒", label: "سفارش‌ها" },
      ],
      [
        { emoji: "💰", label: "مالی" },
        { emoji: "🖥", label: "سرورها" },
      ],
      [
        { emoji: "💬", label: "پشتیبانی" },
        { emoji: "🎯", label: "تشویقی" },
      ],
      [
        { emoji: "📣", label: "اطلاع‌رسانی" },
        { emoji: "⚙️", label: "تنظیمات" },
      ],
    ],
    fullWidth: { emoji: "🚪", label: "خروج از پنل" },
  },
};
