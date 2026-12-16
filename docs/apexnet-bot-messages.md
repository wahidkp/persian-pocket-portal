# ApexNet Bot — Complete Message & Menu Reference

Generated from source code on 2026-12-16 by `scripts/generate-bot-messages-doc.ts`, which parses every file under `src/lib/bot/` (`admin-management.ts`, `admin-permissions.ts`, `admin-ui.ts`, `admin-user-screens.ts`, `admin.ts`, `bot-deadline.ts`, `callback-ack.ts`, `card-payments.ts`, `commands.ts`, `crypto.ts`, `dashboard.ts`, `db.server.ts`, `forced.ts`, `handlers.ts`, `index.ts`, `item-grid.ts`, `keyboard-layout.ts`, `keyboards.ts`, `logger.ts`, `messages.ts`, `public-id.ts`, `purchase.ts`, `referrals.ts`, `repository.ts`, `sched-admin.ts`, `sched-config.ts`, `sched-engine.ts`, `sched-flags.ts`, `sched-pure.ts`, `server-config.ts`, `server-settings.ts`, `subscription.ts`, `support-contact.ts`, `support.ts`, `thank-you.ts`, `three-x-ui.ts`, `usage.ts`) with the TypeScript compiler. All text is copied verbatim from source. Template placeholders are shown as `{expression}` exactly as written in the code; conditional text is shown as `{condition ? «A» : «B»}` so every variant is visible.

## Table of Contents
- [1. Navigation Tree — User Side](#1-navigation-tree--user-side)
- [2. Navigation Tree — Admin Side](#2-navigation-tree--admin-side)
- [3. User-Facing Messages (messages.ts, fa + en)](#3-user-facing-messages-messagests-fa--en)
- [4. Inline Messages by File and Function (admin + user)](#4-inline-messages-by-file-and-function-admin--user)
- [5. Buttons — Every Keyboard Button](#5-buttons--every-keyboard-button)
- [6. Shared/Common Messages](#6-sharedcommon-messages)
- [7. Commands and Text Triggers](#7-commands-and-text-triggers)
- [8. Coverage Check](#8-coverage-check)

## 1. Navigation Tree — User Side

Main menu = the permanent reply keyboard from `mainKeyboard()` (keyboards.ts). Pressing a label is mapped by `menuActionFromLabel()` to the same handler as the inline `menu:<action>` callback. Each node shows the button label, its callback_data (dynamic parts shown as `<id>`), and the source line that handles it. `↺` = already expanded above.

Entry: `/start` → language picker (`language:fa` / `language:en`) for new users → `welcomeTitle`/`welcomeBody` + main menu.

```
Main Menu (کیبورد اصلی — mainKeyboard)
├─ 👤 حساب کاربری / 👤 Account (menu:account) — handled in handlers.ts:1780
│  ├─ {KEEP_ROW}🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1768
│  │  ├─ {KEEP_ROW}{(fa ? "🔄 بررسی مجدد" : "🔄 Check again")} (buy:recheck) — handled in handlers.ts:1064
│  │  │  ├─ 💬 پشتیبانی / 💬 Support (menu:support) — handled in handlers.ts:1826
│  │  │  │  ├─ {KEEP_ROW}{L(language, "🔙 منوی اصلی", "🔙 Main menu")} (menu:home) — handled in handlers.ts:1764
│  │  │  │  ├─ {fa ? «🔌 مشکل اتصال» : «🔌 Connection»} (support:subject:connection) — handled in handlers.ts:2499
│  │  │  │  ├─ {fa ? «📦 مشکل سرویس» : «📦 Service»} (support:subject:service) — handled in handlers.ts:2499
│  │  │  │  ├─ {fa ? «💳 مشکل پرداخت» : «💳 Payment»} (support:subject:payment) — handled in handlers.ts:2499
│  │  │  │  ├─ {fa ? «🛒 مشکل خرید» : «🛒 Purchase»} (support:subject:purchase) — handled in handlers.ts:2499
│  │  │  │  ├─ {fa ? «❓ سایر موارد» : «❓ Other»} (support:subject:other) — handled in handlers.ts:2499
│  │  │  │  ├─ {(fa ? "📋 درخواست‌های من" : "📋 My requests")}{(activeTickets > 0 ? ` (${new Intl.NumberFormat(fa ? "fa-IR" : "en-US").format(activeTickets)})` : "")} (menu:tickets) — handled in handlers.ts:1851
│  │  │  │  │  ├─ {supportStatus(ticket.status, language)[0]} {supportType(ticket.subject, language).slice(0, 40)} · {relativeTime(ticket.createdAt, language)} (ticket:view:<id>) — handled in handlers.ts:2504
│  │  │  │  │  ├─ {L(language, "💬 ثبت درخواست", "💬 Submit a request")} (menu:support) — handled in handlers.ts:1826 ↺
│  │  │  │  │  ├─ {L(language, "◀️ قبلی", "◀️ Previous")} (ticket:list:<1>) — handled in handlers.ts:2504
│  │  │  │  │  ├─ {L(language, "بعدی ▶️", "Next ▶️")} (ticket:list:<1>) — handled in handlers.ts:2504
│  │  │  │  │  └─ {L(language, "🏠 منوی اصلی", "🏠 Main menu")} (menu:home) — handled in handlers.ts:1764
│  │  │  │  ├─ {fa ? «↩️ بازگشت» : «↩️ Back»} (menu:home) — handled in handlers.ts:1764
│  │  │  │  └─ {fa ? «🏠 منوی اصلی» : «🏠 Main menu»} (menu:home) — handled in handlers.ts:1764
│  │  │  ├─ {KEEP_ROW}{(fa ? "🔙 منوی اصلی" : "🔙 Main menu")} (menu:home) — handled in handlers.ts:1764
│  │  │  ├─ {KEEP_ROW}{servers[i]!.flag} {servers[i]!.name} (buy:server:<id>) — handled in handlers.ts:1171
│  │  │  │  ├─ {index % 2 === 0 ? KEEP_ROW : ""}{new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(volume)} {language === "fa" ? "گیگابایت" : "GB"} (buy:volume:<volume>) — handled in handlers.ts:1219
│  │  │  │  │  ├─ {index % 2 === 0 ? KEEP_ROW : ""}{new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(days)} {language === "fa" ? "روز" : "days"} (buy:days:<days>) — handled in handlers.ts:2518
│  │  │  │  │  ├─ {KEEP_ROW}{prevStep(language)} (buy:back) — handled in handlers.ts:1089
│  │  │  │  │  └─ {quit(language)} (buy:cancel) — handled in handlers.ts:1076
│  │  │  │  ├─ {KEEP_ROW}{(language === "fa" ? "✍️ حجم دلخواه" : "✍️ Custom volume")} (buy:volume:custom) — handled in handlers.ts:1196
│  │  │  │  │  ├─ ❌ لغو / ❌ Cancel (buy:volume:cancel) — handled in handlers.ts:1196
│  │  │  │  │  ├─ {index % 2 === 0 ? KEEP_ROW : ""}{new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(volume)} {language === "fa" ? "گیگابایت" : "GB"} (buy:volume:<volume>) — handled in handlers.ts:1219 ↺
│  │  │  │  │  ├─ {KEEP_ROW}{prevStep(language)} (buy:back) — handled in handlers.ts:1089
│  │  │  │  │  └─ {quit(language)} (buy:cancel) — handled in handlers.ts:1076
│  │  │  │  ├─ {KEEP_ROW}{prevStep(language)} (buy:back) — handled in handlers.ts:1089
│  │  │  │  └─ {quit(language)} (buy:cancel) — handled in handlers.ts:1076
│  │  │  ├─ {second.flag} {second.name} (buy:server:<id>) — handled in handlers.ts:1171 ↺
│  │  │  └─ {KEEP_ROW}{(language === "fa" ? "🔙 منوی اصلی" : "🔙 Main menu")} (menu:home) — handled in handlers.ts:1764
│  │  ├─ 💬 پشتیبانی / 💬 Support (menu:support) — handled in handlers.ts:1826 ↺
│  │  ├─ {KEEP_ROW}{(fa ? "🔙 منوی اصلی" : "🔙 Main menu")} (menu:home) — handled in handlers.ts:1764
│  │  ├─ {KEEP_ROW}{servers[i]!.flag} {servers[i]!.name} (buy:server:<id>) — handled in handlers.ts:1171 ↺
│  │  ├─ {second.flag} {second.name} (buy:server:<id>) — handled in handlers.ts:1171 ↺
│  │  └─ {KEEP_ROW}{(language === "fa" ? "🔙 منوی اصلی" : "🔙 Main menu")} (menu:home) — handled in handlers.ts:1764
│  ├─ {fa ? «💳 افزایش موجودی» : «💳 Add funds»} (wallet:add) — handled in card-payments.ts:711
│  │  ├─ 💬 پشتیبانی (menu:support) — handled in handlers.ts:1826 ↺
│  │  ├─ ↩️ بازگشت (menu:wallet) — handled in handlers.ts:1777
│  │  ├─ 🏠 منوی اصلی (menu:home) — handled in handlers.ts:1764
│  │  ├─ {cpMoney(v)} (cpay:amt:<v>)
│  │  ├─ {KEEP_ROW}✍️ مبلغ دلخواه (cpay:custom)
│  │  └─ {KEEP_ROW}🔙 بازگشت (cpay:back)
│  ├─ {KEEP_ROW}🎁 دعوت دوستان / 🎁 Invite friends (menu:referrals) — handled in handlers.ts:1802
│  │  └─ {KEEP_ROW}🔙 منوی اصلی (menu:home) — handled in handlers.ts:1764
│  ├─ 📦 سرویس‌های من / 📦 My services (menu:services) — handled in handlers.ts:1771
│  │  ├─ {KEEP_ROW}🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1768 ↺
│  │  ├─ 📱 راهنمای اتصال / 📲 Connection guide (menu:guide) — handled in handlers.ts:1820
│  │  │  ├─ {KEEP_ROW}{(fa ? "📥 دانلود برنامه‌ها" : "📥 Download apps")} (menu:apps) — handled in handlers.ts:1823
│  │  │  │  └─ {language === "fa" ? «🔙 بازگشت» : «↩️ بازگشت / ↩️ Back»} (menu:guide) — handled in handlers.ts:1820 ↺
│  │  │  ├─ 📦 سرویس‌های من / 📦 My services (menu:services) — handled in handlers.ts:1771 ↺
│  │  │  ├─ {KEEP_ROW}💬 پشتیبانی / 💬 Support (menu:support) — handled in handlers.ts:1826 ↺
│  │  │  └─ {KEEP_ROW}{(fa ? "🔙 منوی اصلی" : "🔙 Main menu")} (menu:home) — handled in handlers.ts:1764
│  │  ├─ {KEEP_ROW}{mainMenu} (menu:home) — handled in handlers.ts:1764
│  │  ├─ {index % 2 === 0 ? KEEP_ROW : ""}{dot} {service.code} {service.flag} (service:view:<id>) — handled in handlers.ts:2638
│  │  │  ├─ {fa ? «🔐 دریافت کانفیگ» : «🔐 Get configuration»} (service:config:<serviceId>) — handled in handlers.ts:2638
│  │  │  │  ├─ {fa ? «📱 QR کد» : «📱 QR code»} (service:qr:<serviceId>) — handled in handlers.ts:2638
│  │  │  │  │  ├─ {fa ? «🔐 دریافت کانفیگ» : «🔐 Get configuration»} (service:config:<serviceId>) — handled in handlers.ts:2638 ↺
│  │  │  │  │  ├─ {fa ? «📊 مصرف سرویس» : «📊 Service usage»} (service:usage:<serviceId>) — handled in handlers.ts:2638
│  │  │  │  │  ├─ {canRenew ? «{(fa ? "🔄 تمدید سرویس" : "🔄 Renew service")}» : «{fa ? «↩️ بازگشت» : «↩️ Back»}»} (<servicerenewserviceId>» : «menu:services»})
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:services) — handled in handlers.ts:1771 ↺
│  │  │  │  │  ├─ {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(duration)} {language === "fa" ? "روز" : "days"} (renew:days:<duration>) — handled in handlers.ts:1511
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (renew:back) — handled in handlers.ts:1525
│  │  │  │  │  ├─ ❌ لغو / ❌ Cancel (renew:cancel) — handled in handlers.ts:1515
│  │  │  │  │  ├─ {t.bRenew} (service:renew:<id>) — handled in handlers.ts:2638
│  │  │  │  │  ├─ {t.bBuy} (menu:buy) — handled in handlers.ts:1768 ↺
│  │  │  │  │  ├─ {t.bBack} (service:view:<id>) — handled in handlers.ts:2638 ↺
│  │  │  │  │  ├─ {t.bHome} (menu:home) — handled in handlers.ts:1764
│  │  │  │  │  ├─ {t.bConfig} (service:config:<id>) — handled in handlers.ts:2638
│  │  │  │  │  ├─ {t.bRefresh} (service:refresh:<id>) — handled in handlers.ts:2638
│  │  │  │  │  ├─ {t.bQr} (service:qr:<id>) — handled in handlers.ts:2638
│  │  │  │  │  ├─ {t.bRetry} (service:refresh:<serviceId>) — handled in handlers.ts:2638
│  │  │  │  │  ├─ {t.bSupport} (menu:support) — handled in handlers.ts:1826 ↺
│  │  │  │  │  └─ {t.bBack} (service:view:<serviceId>) — handled in handlers.ts:2638
│  │  │  │  ├─ {fa ? «📊 مصرف سرویس» : «📊 Service usage»} (service:usage:<serviceId>) — handled in handlers.ts:2638
│  │  │  │  │  ├─ {fa ? «🔐 دریافت کانفیگ» : «🔐 Get configuration»} (service:config:<serviceId>) — handled in handlers.ts:2638 ↺
│  │  │  │  │  ├─ {fa ? «📱 QR کد» : «📱 QR code»} (service:qr:<serviceId>) — handled in handlers.ts:2638 ↺
│  │  │  │  │  ├─ {canRenew ? «{(fa ? "🔄 تمدید سرویس" : "🔄 Renew service")}» : «{fa ? «↩️ بازگشت» : «↩️ Back»}»} (<servicerenewserviceId>» : «menu:services»})
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:services) — handled in handlers.ts:1771 ↺
│  │  │  │  │  ├─ {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(duration)} {language === "fa" ? "روز" : "days"} (renew:days:<duration>) — handled in handlers.ts:1511
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (renew:back) — handled in handlers.ts:1525
│  │  │  │  │  ├─ ❌ لغو / ❌ Cancel (renew:cancel) — handled in handlers.ts:1515
│  │  │  │  │  ├─ {t.bRenew} (service:renew:<id>) — handled in handlers.ts:2638
│  │  │  │  │  ├─ {t.bBuy} (menu:buy) — handled in handlers.ts:1768 ↺
│  │  │  │  │  ├─ {t.bBack} (service:view:<id>) — handled in handlers.ts:2638 ↺
│  │  │  │  │  ├─ {t.bHome} (menu:home) — handled in handlers.ts:1764
│  │  │  │  │  ├─ {t.bConfig} (service:config:<id>) — handled in handlers.ts:2638
│  │  │  │  │  ├─ {t.bRefresh} (service:refresh:<id>) — handled in handlers.ts:2638
│  │  │  │  │  ├─ {t.bQr} (service:qr:<id>) — handled in handlers.ts:2638
│  │  │  │  │  ├─ {t.bRetry} (service:refresh:<serviceId>) — handled in handlers.ts:2638
│  │  │  │  │  ├─ {t.bSupport} (menu:support) — handled in handlers.ts:1826 ↺
│  │  │  │  │  └─ {t.bBack} (service:view:<serviceId>) — handled in handlers.ts:2638
│  │  │  │  ├─ {canRenew ? «{(fa ? "🔄 تمدید سرویس" : "🔄 Renew service")}» : «{fa ? «↩️ بازگشت» : «↩️ Back»}»} (<servicerenewserviceId>» : «menu:services»})
│  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:services) — handled in handlers.ts:1771 ↺
│  │  │  │  ├─ {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(duration)} {language === "fa" ? "روز" : "days"} (renew:days:<duration>) — handled in handlers.ts:1511
│  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (renew:back) — handled in handlers.ts:1525
│  │  │  │  ├─ ❌ لغو / ❌ Cancel (renew:cancel) — handled in handlers.ts:1515
│  │  │  │  ├─ {t.bRenew} (service:renew:<id>) — handled in handlers.ts:2638
│  │  │  │  │  ├─ {fa ? «🔐 دریافت کانفیگ» : «🔐 Get configuration»} (service:config:<serviceId>) — handled in handlers.ts:2638 ↺
│  │  │  │  │  ├─ {fa ? «📱 QR کد» : «📱 QR code»} (service:qr:<serviceId>) — handled in handlers.ts:2638 ↺
│  │  │  │  │  ├─ {fa ? «📊 مصرف سرویس» : «📊 Service usage»} (service:usage:<serviceId>) — handled in handlers.ts:2638 ↺
│  │  │  │  │  ├─ {canRenew ? «{(fa ? "🔄 تمدید سرویس" : "🔄 Renew service")}» : «{fa ? «↩️ بازگشت» : «↩️ Back»}»} (<servicerenewserviceId>» : «menu:services»})
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:services) — handled in handlers.ts:1771 ↺
│  │  │  │  │  ├─ {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(duration)} {language === "fa" ? "روز" : "days"} (renew:days:<duration>) — handled in handlers.ts:1511 ↺
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (renew:back) — handled in handlers.ts:1525
│  │  │  │  │  ├─ ❌ لغو / ❌ Cancel (renew:cancel) — handled in handlers.ts:1515
│  │  │  │  │  ├─ {t.bBuy} (menu:buy) — handled in handlers.ts:1768 ↺
│  │  │  │  │  ├─ {t.bBack} (service:view:<id>) — handled in handlers.ts:2638 ↺
│  │  │  │  │  ├─ {t.bHome} (menu:home) — handled in handlers.ts:1764
│  │  │  │  │  ├─ {t.bConfig} (service:config:<id>) — handled in handlers.ts:2638
│  │  │  │  │  ├─ {t.bRefresh} (service:refresh:<id>) — handled in handlers.ts:2638
│  │  │  │  │  ├─ {t.bQr} (service:qr:<id>) — handled in handlers.ts:2638
│  │  │  │  │  ├─ {t.bRetry} (service:refresh:<serviceId>) — handled in handlers.ts:2638
│  │  │  │  │  ├─ {t.bSupport} (menu:support) — handled in handlers.ts:1826 ↺
│  │  │  │  │  └─ {t.bBack} (service:view:<serviceId>) — handled in handlers.ts:2638
│  │  │  │  ├─ {t.bBuy} (menu:buy) — handled in handlers.ts:1768 ↺
│  │  │  │  ├─ {t.bBack} (service:view:<id>) — handled in handlers.ts:2638 ↺
│  │  │  │  ├─ {t.bHome} (menu:home) — handled in handlers.ts:1764
│  │  │  │  ├─ {t.bConfig} (service:config:<id>) — handled in handlers.ts:2638
│  │  │  │  │  ├─ {fa ? «🔐 دریافت کانفیگ» : «🔐 Get configuration»} (service:config:<serviceId>) — handled in handlers.ts:2638 ↺
│  │  │  │  │  ├─ {fa ? «📱 QR کد» : «📱 QR code»} (service:qr:<serviceId>) — handled in handlers.ts:2638 ↺
│  │  │  │  │  ├─ {fa ? «📊 مصرف سرویس» : «📊 Service usage»} (service:usage:<serviceId>) — handled in handlers.ts:2638 ↺
│  │  │  │  │  ├─ {canRenew ? «{(fa ? "🔄 تمدید سرویس" : "🔄 Renew service")}» : «{fa ? «↩️ بازگشت» : «↩️ Back»}»} (<servicerenewserviceId>» : «menu:services»})
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:services) — handled in handlers.ts:1771 ↺
│  │  │  │  │  ├─ {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(duration)} {language === "fa" ? "روز" : "days"} (renew:days:<duration>) — handled in handlers.ts:1511 ↺
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (renew:back) — handled in handlers.ts:1525
│  │  │  │  │  ├─ ❌ لغو / ❌ Cancel (renew:cancel) — handled in handlers.ts:1515
│  │  │  │  │  ├─ {t.bRenew} (service:renew:<id>) — handled in handlers.ts:2638 ↺
│  │  │  │  │  ├─ {t.bBuy} (menu:buy) — handled in handlers.ts:1768 ↺
│  │  │  │  │  ├─ {t.bBack} (service:view:<id>) — handled in handlers.ts:2638 ↺
│  │  │  │  │  ├─ {t.bHome} (menu:home) — handled in handlers.ts:1764
│  │  │  │  │  ├─ {t.bRefresh} (service:refresh:<id>) — handled in handlers.ts:2638
│  │  │  │  │  ├─ {t.bQr} (service:qr:<id>) — handled in handlers.ts:2638
│  │  │  │  │  ├─ {t.bRetry} (service:refresh:<serviceId>) — handled in handlers.ts:2638
│  │  │  │  │  ├─ {t.bSupport} (menu:support) — handled in handlers.ts:1826 ↺
│  │  │  │  │  └─ {t.bBack} (service:view:<serviceId>) — handled in handlers.ts:2638
│  │  │  │  ├─ {t.bRefresh} (service:refresh:<id>) — handled in handlers.ts:2638
│  │  │  │  │  ├─ {fa ? «🔐 دریافت کانفیگ» : «🔐 Get configuration»} (service:config:<serviceId>) — handled in handlers.ts:2638 ↺
│  │  │  │  │  ├─ {fa ? «📱 QR کد» : «📱 QR code»} (service:qr:<serviceId>) — handled in handlers.ts:2638 ↺
│  │  │  │  │  ├─ {fa ? «📊 مصرف سرویس» : «📊 Service usage»} (service:usage:<serviceId>) — handled in handlers.ts:2638 ↺
│  │  │  │  │  ├─ {canRenew ? «{(fa ? "🔄 تمدید سرویس" : "🔄 Renew service")}» : «{fa ? «↩️ بازگشت» : «↩️ Back»}»} (<servicerenewserviceId>» : «menu:services»})
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:services) — handled in handlers.ts:1771 ↺
│  │  │  │  │  ├─ {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(duration)} {language === "fa" ? "روز" : "days"} (renew:days:<duration>) — handled in handlers.ts:1511 ↺
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (renew:back) — handled in handlers.ts:1525
│  │  │  │  │  ├─ ❌ لغو / ❌ Cancel (renew:cancel) — handled in handlers.ts:1515
│  │  │  │  │  ├─ {t.bRenew} (service:renew:<id>) — handled in handlers.ts:2638 ↺
│  │  │  │  │  ├─ {t.bBuy} (menu:buy) — handled in handlers.ts:1768 ↺
│  │  │  │  │  ├─ {t.bBack} (service:view:<id>) — handled in handlers.ts:2638 ↺
│  │  │  │  │  ├─ {t.bHome} (menu:home) — handled in handlers.ts:1764
│  │  │  │  │  ├─ {t.bConfig} (service:config:<id>) — handled in handlers.ts:2638 ↺
│  │  │  │  │  ├─ {t.bQr} (service:qr:<id>) — handled in handlers.ts:2638
│  │  │  │  │  ├─ {t.bRetry} (service:refresh:<serviceId>) — handled in handlers.ts:2638
│  │  │  │  │  ├─ {t.bSupport} (menu:support) — handled in handlers.ts:1826 ↺
│  │  │  │  │  └─ {t.bBack} (service:view:<serviceId>) — handled in handlers.ts:2638
│  │  │  │  ├─ {t.bQr} (service:qr:<id>) — handled in handlers.ts:2638
│  │  │  │  │  ├─ {fa ? «🔐 دریافت کانفیگ» : «🔐 Get configuration»} (service:config:<serviceId>) — handled in handlers.ts:2638 ↺
│  │  │  │  │  ├─ {fa ? «📱 QR کد» : «📱 QR code»} (service:qr:<serviceId>) — handled in handlers.ts:2638 ↺
│  │  │  │  │  ├─ {fa ? «📊 مصرف سرویس» : «📊 Service usage»} (service:usage:<serviceId>) — handled in handlers.ts:2638 ↺
│  │  │  │  │  ├─ {canRenew ? «{(fa ? "🔄 تمدید سرویس" : "🔄 Renew service")}» : «{fa ? «↩️ بازگشت» : «↩️ Back»}»} (<servicerenewserviceId>» : «menu:services»})
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:services) — handled in handlers.ts:1771 ↺
│  │  │  │  │  ├─ {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(duration)} {language === "fa" ? "روز" : "days"} (renew:days:<duration>) — handled in handlers.ts:1511 ↺
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (renew:back) — handled in handlers.ts:1525
│  │  │  │  │  ├─ ❌ لغو / ❌ Cancel (renew:cancel) — handled in handlers.ts:1515
│  │  │  │  │  ├─ {t.bRenew} (service:renew:<id>) — handled in handlers.ts:2638 ↺
│  │  │  │  │  ├─ {t.bBuy} (menu:buy) — handled in handlers.ts:1768 ↺
│  │  │  │  │  ├─ {t.bBack} (service:view:<id>) — handled in handlers.ts:2638 ↺
│  │  │  │  │  ├─ {t.bHome} (menu:home) — handled in handlers.ts:1764
│  │  │  │  │  ├─ {t.bConfig} (service:config:<id>) — handled in handlers.ts:2638 ↺
│  │  │  │  │  ├─ {t.bRefresh} (service:refresh:<id>) — handled in handlers.ts:2638 ↺
│  │  │  │  │  ├─ {t.bRetry} (service:refresh:<serviceId>) — handled in handlers.ts:2638
│  │  │  │  │  ├─ {t.bSupport} (menu:support) — handled in handlers.ts:1826 ↺
│  │  │  │  │  └─ {t.bBack} (service:view:<serviceId>) — handled in handlers.ts:2638
│  │  │  │  ├─ {t.bRetry} (service:refresh:<serviceId>) — handled in handlers.ts:2638
│  │  │  │  │  ├─ {fa ? «🔐 دریافت کانفیگ» : «🔐 Get configuration»} (service:config:<serviceId>) — handled in handlers.ts:2638 ↺
│  │  │  │  │  ├─ {fa ? «📱 QR کد» : «📱 QR code»} (service:qr:<serviceId>) — handled in handlers.ts:2638 ↺
│  │  │  │  │  ├─ {fa ? «📊 مصرف سرویس» : «📊 Service usage»} (service:usage:<serviceId>) — handled in handlers.ts:2638 ↺
│  │  │  │  │  ├─ {canRenew ? «{(fa ? "🔄 تمدید سرویس" : "🔄 Renew service")}» : «{fa ? «↩️ بازگشت» : «↩️ Back»}»} (<servicerenewserviceId>» : «menu:services»})
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:services) — handled in handlers.ts:1771 ↺
│  │  │  │  │  ├─ {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(duration)} {language === "fa" ? "روز" : "days"} (renew:days:<duration>) — handled in handlers.ts:1511 ↺
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (renew:back) — handled in handlers.ts:1525
│  │  │  │  │  ├─ ❌ لغو / ❌ Cancel (renew:cancel) — handled in handlers.ts:1515
│  │  │  │  │  ├─ {t.bRenew} (service:renew:<id>) — handled in handlers.ts:2638 ↺
│  │  │  │  │  ├─ {t.bBuy} (menu:buy) — handled in handlers.ts:1768 ↺
│  │  │  │  │  ├─ {t.bBack} (service:view:<id>) — handled in handlers.ts:2638 ↺
│  │  │  │  │  ├─ {t.bHome} (menu:home) — handled in handlers.ts:1764
│  │  │  │  │  ├─ {t.bConfig} (service:config:<id>) — handled in handlers.ts:2638 ↺
│  │  │  │  │  ├─ {t.bRefresh} (service:refresh:<id>) — handled in handlers.ts:2638 ↺
│  │  │  │  │  ├─ {t.bQr} (service:qr:<id>) — handled in handlers.ts:2638 ↺
│  │  │  │  │  ├─ {t.bSupport} (menu:support) — handled in handlers.ts:1826 ↺
│  │  │  │  │  └─ {t.bBack} (service:view:<serviceId>) — handled in handlers.ts:2638
│  │  │  │  ├─ {t.bSupport} (menu:support) — handled in handlers.ts:1826 ↺
│  │  │  │  └─ {t.bBack} (service:view:<serviceId>) — handled in handlers.ts:2638
│  │  │  ├─ {fa ? «📱 QR کد» : «📱 QR code»} (service:qr:<serviceId>) — handled in handlers.ts:2638 ↺
│  │  │  ├─ {fa ? «📊 مصرف سرویس» : «📊 Service usage»} (service:usage:<serviceId>) — handled in handlers.ts:2638 ↺
│  │  │  ├─ {canRenew ? «{(fa ? "🔄 تمدید سرویس" : "🔄 Renew service")}» : «{fa ? «↩️ بازگشت» : «↩️ Back»}»} (<servicerenewserviceId>» : «menu:services»})
│  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:services) — handled in handlers.ts:1771 ↺
│  │  │  ├─ {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(duration)} {language === "fa" ? "روز" : "days"} (renew:days:<duration>) — handled in handlers.ts:1511 ↺
│  │  │  ├─ ↩️ بازگشت / ↩️ Back (renew:back) — handled in handlers.ts:1525
│  │  │  ├─ ❌ لغو / ❌ Cancel (renew:cancel) — handled in handlers.ts:1515
│  │  │  ├─ {t.bRenew} (service:renew:<id>) — handled in handlers.ts:2638 ↺
│  │  │  ├─ {t.bBuy} (menu:buy) — handled in handlers.ts:1768 ↺
│  │  │  ├─ {t.bHome} (menu:home) — handled in handlers.ts:1764
│  │  │  ├─ {t.bConfig} (service:config:<id>) — handled in handlers.ts:2638 ↺
│  │  │  ├─ {t.bRefresh} (service:refresh:<id>) — handled in handlers.ts:2638 ↺
│  │  │  ├─ {t.bQr} (service:qr:<id>) — handled in handlers.ts:2638 ↺
│  │  │  ├─ {t.bRetry} (service:refresh:<serviceId>) — handled in handlers.ts:2638 ↺
│  │  │  ├─ {t.bSupport} (menu:support) — handled in handlers.ts:1826 ↺
│  │  │  └─ {t.bBack} (service:view:<serviceId>) — handled in handlers.ts:2638
│  │  └─ {mainMenu} (menu:home) — handled in handlers.ts:1764
│  └─ {KEEP_ROW}{(fa ? "🔙 منوی اصلی" : "🔙 Main menu")} (menu:home) — handled in handlers.ts:1764
├─ 💬 پشتیبانی / 💬 Support (menu:support) — handled in handlers.ts:1826 ↺
├─ 🎁 دعوت دوستان / 🎁 Invite friends (menu:referrals) — handled in handlers.ts:1802 ↺
├─ 📱 راهنمای اتصال / 📲 Connection guide (menu:guide) — handled in handlers.ts:1820 ↺
├─ 💳 کیف پول / 💳 Wallet (menu:wallet) — handled in handlers.ts:1777
│  ├─ {KEEP_ROW}{(fa ? "➕ افزایش موجودی" : "➕ Add funds")} (wallet:add) — handled in card-payments.ts:711 ↺
│  ├─ {fa ? «📜 تاریخچه تراکنش‌ها» : «📜 Transaction history»} (wallet:transactions) — handled in handlers.ts:2535
│  ├─ {KEEP_ROW}🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1768 ↺
│  └─ {fa ? «🔙 منوی اصلی» : «🔙 Main menu»} (menu:home) — handled in handlers.ts:1764
├─ 🧪 تست رایگان / 🆓 Free trial (menu:menuTrial) — handled in handlers.ts:2511
│  ├─ 🇮🇷 فارسی (language:fa) — handled in handlers.ts:2438
│  ├─ 🇬🇧 English (language:en) — handled in handlers.ts:2439
│  ├─ ✅ قوانین را می‌پذیرم (terms:accept)
│  ├─ {KEEP_ROW}{(fa ? "🔄 بررسی مجدد" : "🔄 Check again")} (buy:recheck) — handled in handlers.ts:1064 ↺
│  ├─ 💬 پشتیبانی / 💬 Support (menu:support) — handled in handlers.ts:1826 ↺
│  ├─ {KEEP_ROW}{(fa ? "🔙 منوی اصلی" : "🔙 Main menu")} (menu:home) — handled in handlers.ts:1764
│  ├─ {KEEP_ROW}{servers[i]!.flag} {servers[i]!.name} (buy:server:<id>) — handled in handlers.ts:1171 ↺
│  ├─ {second.flag} {second.name} (buy:server:<id>) — handled in handlers.ts:1171 ↺
│  ├─ {KEEP_ROW}{(language === "fa" ? "🔙 منوی اصلی" : "🔙 Main menu")} (menu:home) — handled in handlers.ts:1764
│  ├─ {KEEP_ROW}🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1768 ↺
│  ├─ 📱 راهنمای اتصال / 📲 Connection guide (menu:guide) — handled in handlers.ts:1820 ↺
│  ├─ {KEEP_ROW}{mainMenu} (menu:home) — handled in handlers.ts:1764
│  ├─ {index % 2 === 0 ? KEEP_ROW : ""}{dot} {service.code} {service.flag} (service:view:<id>) — handled in handlers.ts:2638 ↺
│  ├─ {mainMenu} (menu:home) — handled in handlers.ts:1764
│  ├─ ✅ تایید و دریافت / ✅ Confirm and claim (trial:confirm)
│  ├─ ❌ انصراف / ❌ Cancel (trial:cancel) — handled in admin.ts:6567
│  ├─ {KEEP_ROW}{(fa ? "➕ افزایش موجودی" : "➕ Add funds")} (wallet:add) — handled in card-payments.ts:711 ↺
│  ├─ {fa ? «📜 تاریخچه تراکنش‌ها» : «📜 Transaction history»} (wallet:transactions) — handled in handlers.ts:2535 ↺
│  ├─ {fa ? «🔙 منوی اصلی» : «🔙 Main menu»} (menu:home) — handled in handlers.ts:1764
│  ├─ {fa ? «💳 افزایش موجودی» : «💳 Add funds»} (wallet:add) — handled in card-payments.ts:711 ↺
│  ├─ {KEEP_ROW}🎁 دعوت دوستان / 🎁 Invite friends (menu:referrals) — handled in handlers.ts:1802 ↺
│  ├─ 📦 سرویس‌های من / 📦 My services (menu:services) — handled in handlers.ts:1771 ↺
│  ├─ {KEEP_ROW}🔙 منوی اصلی (menu:home) — handled in handlers.ts:1764
│  ├─ {KEEP_ROW}{(fa ? "📥 دانلود برنامه‌ها" : "📥 Download apps")} (menu:apps) — handled in handlers.ts:1823 ↺
│  ├─ {KEEP_ROW}💬 پشتیبانی / 💬 Support (menu:support) — handled in handlers.ts:1826 ↺
│  ├─ {language === "fa" ? «🔙 بازگشت» : «↩️ بازگشت / ↩️ Back»} (menu:guide) — handled in handlers.ts:1820 ↺
│  ├─ {KEEP_ROW}{L(language, "🔙 منوی اصلی", "🔙 Main menu")} (menu:home) — handled in handlers.ts:1764
│  ├─ {fa ? «🔌 مشکل اتصال» : «🔌 Connection»} (support:subject:connection) — handled in handlers.ts:2499 ↺
│  ├─ {fa ? «📦 مشکل سرویس» : «📦 Service»} (support:subject:service) — handled in handlers.ts:2499 ↺
│  ├─ {fa ? «💳 مشکل پرداخت» : «💳 Payment»} (support:subject:payment) — handled in handlers.ts:2499 ↺
│  ├─ {fa ? «🛒 مشکل خرید» : «🛒 Purchase»} (support:subject:purchase) — handled in handlers.ts:2499 ↺
│  ├─ {fa ? «❓ سایر موارد» : «❓ Other»} (support:subject:other) — handled in handlers.ts:2499 ↺
│  ├─ {(fa ? "📋 درخواست‌های من" : "📋 My requests")}{(activeTickets > 0 ? ` (${new Intl.NumberFormat(fa ? "fa-IR" : "en-US").format(activeTickets)})` : "")} (menu:tickets) — handled in handlers.ts:1851 ↺
│  ├─ {fa ? «↩️ بازگشت» : «↩️ Back»} (menu:home) — handled in handlers.ts:1764
│  ├─ {fa ? «🏠 منوی اصلی» : «🏠 Main menu»} (menu:home) — handled in handlers.ts:1764
│  ├─ {supportStatus(ticket.status, language)[0]} {supportType(ticket.subject, language).slice(0, 40)} · {relativeTime(ticket.createdAt, language)} (ticket:view:<id>) — handled in handlers.ts:2504
│  │  ├─ {L(language, "💬 ثبت درخواست", "💬 Submit a request")} (menu:support) — handled in handlers.ts:1826 ↺
│  │  ├─ {L(language, "◀️ قبلی", "◀️ Previous")} (ticket:list:<1>) — handled in handlers.ts:2504
│  │  │  ├─ {supportStatus(ticket.status, language)[0]} {supportType(ticket.subject, language).slice(0, 40)} · {relativeTime(ticket.createdAt, language)} (ticket:view:<id>) — handled in handlers.ts:2504 ↺
│  │  │  ├─ {L(language, "💬 ثبت درخواست", "💬 Submit a request")} (menu:support) — handled in handlers.ts:1826 ↺
│  │  │  ├─ {L(language, "🏠 منوی اصلی", "🏠 Main menu")} (menu:home) — handled in handlers.ts:1764
│  │  │  ├─ 🏠 منوی اصلی (menu:home) — handled in handlers.ts:1764
│  │  │  ├─ {L(language, "✉️ ارسال پیام", "✉️ Send message")} (ticket:followup:<id>) — handled in handlers.ts:2504
│  │  │  │  ├─ {supportStatus(ticket.status, language)[0]} {supportType(ticket.subject, language).slice(0, 40)} · {relativeTime(ticket.createdAt, language)} (ticket:view:<id>) — handled in handlers.ts:2504 ↺
│  │  │  │  ├─ {L(language, "💬 ثبت درخواست", "💬 Submit a request")} (menu:support) — handled in handlers.ts:1826 ↺
│  │  │  │  ├─ {L(language, "◀️ قبلی", "◀️ Previous")} (ticket:list:<1>) — handled in handlers.ts:2504 ↺
│  │  │  │  ├─ {L(language, "بعدی ▶️", "Next ▶️")} (ticket:list:<1>) — handled in handlers.ts:2504 ↺
│  │  │  │  ├─ {L(language, "🏠 منوی اصلی", "🏠 Main menu")} (menu:home) — handled in handlers.ts:1764
│  │  │  │  ├─ 🏠 منوی اصلی (menu:home) — handled in handlers.ts:1764
│  │  │  │  ├─ {L(language, "✅ مشکل حل شد", "✅ Problem solved")} (ticket:resolve:<id>) — handled in handlers.ts:2504
│  │  │  │  │  ├─ {supportStatus(ticket.status, language)[0]} {supportType(ticket.subject, language).slice(0, 40)} · {relativeTime(ticket.createdAt, language)} (ticket:view:<id>) — handled in handlers.ts:2504 ↺
│  │  │  │  │  ├─ {L(language, "💬 ثبت درخواست", "💬 Submit a request")} (menu:support) — handled in handlers.ts:1826 ↺
│  │  │  │  │  ├─ {L(language, "◀️ قبلی", "◀️ Previous")} (ticket:list:<1>) — handled in handlers.ts:2504 ↺
│  │  │  │  │  ├─ {L(language, "بعدی ▶️", "Next ▶️")} (ticket:list:<1>) — handled in handlers.ts:2504 ↺
│  │  │  │  │  ├─ {L(language, "🏠 منوی اصلی", "🏠 Main menu")} (menu:home) — handled in handlers.ts:1764
│  │  │  │  │  ├─ 🏠 منوی اصلی (menu:home) — handled in handlers.ts:1764
│  │  │  │  │  ├─ {L(language, "✉️ ارسال پیام", "✉️ Send message")} (ticket:followup:<id>) — handled in handlers.ts:2504 ↺
│  │  │  │  │  ├─ {L(language, "📋 درخواست‌های من", "📋 My requests")} (menu:tickets) — handled in handlers.ts:1851 ↺
│  │  │  │  │  ├─ 🇮🇷 فارسی (language:fa) — handled in handlers.ts:2438 ↺
│  │  │  │  │  ├─ 🇬🇧 English (language:en) — handled in handlers.ts:2439 ↺
│  │  │  │  │  ├─ ✅ قوانین را می‌پذیرم (terms:accept)
│  │  │  │  │  ├─ {KEEP_ROW}{(fa ? "🔄 بررسی مجدد" : "🔄 Check again")} (buy:recheck) — handled in handlers.ts:1064 ↺
│  │  │  │  │  ├─ 💬 پشتیبانی / 💬 Support (menu:support) — handled in handlers.ts:1826 ↺
│  │  │  │  │  ├─ {KEEP_ROW}{(fa ? "🔙 منوی اصلی" : "🔙 Main menu")} (menu:home) — handled in handlers.ts:1764
│  │  │  │  │  ├─ {KEEP_ROW}{servers[i]!.flag} {servers[i]!.name} (buy:server:<id>) — handled in handlers.ts:1171 ↺
│  │  │  │  │  ├─ {second.flag} {second.name} (buy:server:<id>) — handled in handlers.ts:1171 ↺
│  │  │  │  │  ├─ {KEEP_ROW}{(language === "fa" ? "🔙 منوی اصلی" : "🔙 Main menu")} (menu:home) — handled in handlers.ts:1764
│  │  │  │  │  ├─ {KEEP_ROW}🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1768 ↺
│  │  │  │  │  ├─ 📱 راهنمای اتصال / 📲 Connection guide (menu:guide) — handled in handlers.ts:1820 ↺
│  │  │  │  │  ├─ {KEEP_ROW}{mainMenu} (menu:home) — handled in handlers.ts:1764
│  │  │  │  │  ├─ {index % 2 === 0 ? KEEP_ROW : ""}{dot} {service.code} {service.flag} (service:view:<id>) — handled in handlers.ts:2638 ↺
│  │  │  │  │  ├─ {mainMenu} (menu:home) — handled in handlers.ts:1764
│  │  │  │  │  ├─ ✅ تایید و دریافت / ✅ Confirm and claim (trial:confirm)
│  │  │  │  │  ├─ ❌ انصراف / ❌ Cancel (trial:cancel) — handled in admin.ts:6567
│  │  │  │  │  ├─ {KEEP_ROW}{(fa ? "➕ افزایش موجودی" : "➕ Add funds")} (wallet:add) — handled in card-payments.ts:711 ↺
│  │  │  │  │  ├─ {fa ? «📜 تاریخچه تراکنش‌ها» : «📜 Transaction history»} (wallet:transactions) — handled in handlers.ts:2535 ↺
│  │  │  │  │  ├─ {fa ? «🔙 منوی اصلی» : «🔙 Main menu»} (menu:home) — handled in handlers.ts:1764
│  │  │  │  │  ├─ {fa ? «💳 افزایش موجودی» : «💳 Add funds»} (wallet:add) — handled in card-payments.ts:711 ↺
│  │  │  │  │  ├─ {KEEP_ROW}🎁 دعوت دوستان / 🎁 Invite friends (menu:referrals) — handled in handlers.ts:1802 ↺
│  │  │  │  │  ├─ 📦 سرویس‌های من / 📦 My services (menu:services) — handled in handlers.ts:1771 ↺
│  │  │  │  │  ├─ {KEEP_ROW}🔙 منوی اصلی (menu:home) — handled in handlers.ts:1764
│  │  │  │  │  ├─ {KEEP_ROW}{(fa ? "📥 دانلود برنامه‌ها" : "📥 Download apps")} (menu:apps) — handled in handlers.ts:1823 ↺
│  │  │  │  │  ├─ {KEEP_ROW}💬 پشتیبانی / 💬 Support (menu:support) — handled in handlers.ts:1826 ↺
│  │  │  │  │  ├─ {language === "fa" ? «🔙 بازگشت» : «↩️ بازگشت / ↩️ Back»} (menu:guide) — handled in handlers.ts:1820 ↺
│  │  │  │  │  ├─ {KEEP_ROW}{L(language, "🔙 منوی اصلی", "🔙 Main menu")} (menu:home) — handled in handlers.ts:1764
│  │  │  │  │  ├─ {fa ? «🔌 مشکل اتصال» : «🔌 Connection»} (support:subject:connection) — handled in handlers.ts:2499 ↺
│  │  │  │  │  ├─ {fa ? «📦 مشکل سرویس» : «📦 Service»} (support:subject:service) — handled in handlers.ts:2499 ↺
│  │  │  │  │  ├─ {fa ? «💳 مشکل پرداخت» : «💳 Payment»} (support:subject:payment) — handled in handlers.ts:2499 ↺
│  │  │  │  │  ├─ {fa ? «🛒 مشکل خرید» : «🛒 Purchase»} (support:subject:purchase) — handled in handlers.ts:2499 ↺
│  │  │  │  │  ├─ {fa ? «❓ سایر موارد» : «❓ Other»} (support:subject:other) — handled in handlers.ts:2499 ↺
│  │  │  │  │  ├─ {(fa ? "📋 درخواست‌های من" : "📋 My requests")}{(activeTickets > 0 ? ` (${new Intl.NumberFormat(fa ? "fa-IR" : "en-US").format(activeTickets)})` : "")} (menu:tickets) — handled in handlers.ts:1851 ↺
│  │  │  │  │  ├─ {fa ? «↩️ بازگشت» : «↩️ Back»} (menu:home) — handled in handlers.ts:1764
│  │  │  │  │  ├─ {fa ? «🏠 منوی اصلی» : «🏠 Main menu»} (menu:home) — handled in handlers.ts:1764
│  │  │  │  │  ├─ {fa ? «🌐 تغییر زبان» : «🌐 Change language»} (settings:language) — handled in handlers.ts:2568
│  │  │  │  │  ├─ {fa ? «🔔 اعلان سرویس» : «🔔 Service alerts»} (settings:toggle:service) — handled in handlers.ts:2573
│  │  │  │  │  ├─ {fa ? «💳 اعلان پرداخت» : «💳 Payment alerts»} (settings:toggle:payment) — handled in handlers.ts:2573
│  │  │  │  │  ├─ {fa ? «📅 اعلان انقضا» : «📅 Expiry alerts»} (settings:toggle:expiry) — handled in handlers.ts:2573
│  │  │  │  │  └─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1764
│  │  │  │  ├─ {L(language, "📋 درخواست‌های من", "📋 My requests")} (menu:tickets) — handled in handlers.ts:1851 ↺
│  │  │  │  ├─ 🇮🇷 فارسی (language:fa) — handled in handlers.ts:2438 ↺
│  │  │  │  ├─ 🇬🇧 English (language:en) — handled in handlers.ts:2439 ↺
│  │  │  │  ├─ ✅ قوانین را می‌پذیرم (terms:accept)
│  │  │  │  ├─ {KEEP_ROW}{(fa ? "🔄 بررسی مجدد" : "🔄 Check again")} (buy:recheck) — handled in handlers.ts:1064 ↺
│  │  │  │  ├─ 💬 پشتیبانی / 💬 Support (menu:support) — handled in handlers.ts:1826 ↺
│  │  │  │  ├─ {KEEP_ROW}{(fa ? "🔙 منوی اصلی" : "🔙 Main menu")} (menu:home) — handled in handlers.ts:1764
│  │  │  │  ├─ {KEEP_ROW}{servers[i]!.flag} {servers[i]!.name} (buy:server:<id>) — handled in handlers.ts:1171 ↺
│  │  │  │  ├─ {second.flag} {second.name} (buy:server:<id>) — handled in handlers.ts:1171 ↺
│  │  │  │  ├─ {KEEP_ROW}{(language === "fa" ? "🔙 منوی اصلی" : "🔙 Main menu")} (menu:home) — handled in handlers.ts:1764
│  │  │  │  ├─ {KEEP_ROW}🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1768 ↺
│  │  │  │  ├─ 📱 راهنمای اتصال / 📲 Connection guide (menu:guide) — handled in handlers.ts:1820 ↺
│  │  │  │  ├─ {KEEP_ROW}{mainMenu} (menu:home) — handled in handlers.ts:1764
│  │  │  │  ├─ {index % 2 === 0 ? KEEP_ROW : ""}{dot} {service.code} {service.flag} (service:view:<id>) — handled in handlers.ts:2638 ↺
│  │  │  │  ├─ {mainMenu} (menu:home) — handled in handlers.ts:1764
│  │  │  │  ├─ ✅ تایید و دریافت / ✅ Confirm and claim (trial:confirm)
│  │  │  │  ├─ ❌ انصراف / ❌ Cancel (trial:cancel) — handled in admin.ts:6567
│  │  │  │  ├─ {KEEP_ROW}{(fa ? "➕ افزایش موجودی" : "➕ Add funds")} (wallet:add) — handled in card-payments.ts:711 ↺
│  │  │  │  ├─ {fa ? «📜 تاریخچه تراکنش‌ها» : «📜 Transaction history»} (wallet:transactions) — handled in handlers.ts:2535 ↺
│  │  │  │  ├─ {fa ? «🔙 منوی اصلی» : «🔙 Main menu»} (menu:home) — handled in handlers.ts:1764
│  │  │  │  ├─ {fa ? «💳 افزایش موجودی» : «💳 Add funds»} (wallet:add) — handled in card-payments.ts:711 ↺
│  │  │  │  ├─ {KEEP_ROW}🎁 دعوت دوستان / 🎁 Invite friends (menu:referrals) — handled in handlers.ts:1802 ↺
│  │  │  │  ├─ 📦 سرویس‌های من / 📦 My services (menu:services) — handled in handlers.ts:1771 ↺
│  │  │  │  ├─ {KEEP_ROW}🔙 منوی اصلی (menu:home) — handled in handlers.ts:1764
│  │  │  │  ├─ {KEEP_ROW}{(fa ? "📥 دانلود برنامه‌ها" : "📥 Download apps")} (menu:apps) — handled in handlers.ts:1823 ↺
│  │  │  │  ├─ {KEEP_ROW}💬 پشتیبانی / 💬 Support (menu:support) — handled in handlers.ts:1826 ↺
│  │  │  │  ├─ {language === "fa" ? «🔙 بازگشت» : «↩️ بازگشت / ↩️ Back»} (menu:guide) — handled in handlers.ts:1820 ↺
│  │  │  │  ├─ {KEEP_ROW}{L(language, "🔙 منوی اصلی", "🔙 Main menu")} (menu:home) — handled in handlers.ts:1764
│  │  │  │  ├─ {fa ? «🔌 مشکل اتصال» : «🔌 Connection»} (support:subject:connection) — handled in handlers.ts:2499 ↺
│  │  │  │  ├─ {fa ? «📦 مشکل سرویس» : «📦 Service»} (support:subject:service) — handled in handlers.ts:2499 ↺
│  │  │  │  ├─ {fa ? «💳 مشکل پرداخت» : «💳 Payment»} (support:subject:payment) — handled in handlers.ts:2499 ↺
│  │  │  │  ├─ {fa ? «🛒 مشکل خرید» : «🛒 Purchase»} (support:subject:purchase) — handled in handlers.ts:2499 ↺
│  │  │  │  ├─ {fa ? «❓ سایر موارد» : «❓ Other»} (support:subject:other) — handled in handlers.ts:2499 ↺
│  │  │  │  ├─ {(fa ? "📋 درخواست‌های من" : "📋 My requests")}{(activeTickets > 0 ? ` (${new Intl.NumberFormat(fa ? "fa-IR" : "en-US").format(activeTickets)})` : "")} (menu:tickets) — handled in handlers.ts:1851 ↺
│  │  │  │  ├─ {fa ? «↩️ بازگشت» : «↩️ Back»} (menu:home) — handled in handlers.ts:1764
│  │  │  │  ├─ {fa ? «🏠 منوی اصلی» : «🏠 Main menu»} (menu:home) — handled in handlers.ts:1764
│  │  │  │  ├─ {fa ? «🌐 تغییر زبان» : «🌐 Change language»} (settings:language) — handled in handlers.ts:2568
│  │  │  │  │  ├─ 🇮🇷 فارسی (language:fa) — handled in handlers.ts:2438 ↺
│  │  │  │  │  ├─ 🇬🇧 English (language:en) — handled in handlers.ts:2439 ↺
│  │  │  │  │  └─ ↩️ بازگشت / ↩️ Back (menu:settings) — handled in handlers.ts:1860
│  │  │  │  ├─ {fa ? «🔔 اعلان سرویس» : «🔔 Service alerts»} (settings:toggle:service) — handled in handlers.ts:2573
│  │  │  │  │  ├─ {fa ? «🌐 تغییر زبان» : «🌐 Change language»} (settings:language) — handled in handlers.ts:2568 ↺
│  │  │  │  │  ├─ {fa ? «💳 اعلان پرداخت» : «💳 Payment alerts»} (settings:toggle:payment) — handled in handlers.ts:2573
│  │  │  │  │  ├─ {fa ? «📅 اعلان انقضا» : «📅 Expiry alerts»} (settings:toggle:expiry) — handled in handlers.ts:2573
│  │  │  │  │  └─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1764
│  │  │  │  ├─ {fa ? «💳 اعلان پرداخت» : «💳 Payment alerts»} (settings:toggle:payment) — handled in handlers.ts:2573
│  │  │  │  │  ├─ {fa ? «🌐 تغییر زبان» : «🌐 Change language»} (settings:language) — handled in handlers.ts:2568 ↺
│  │  │  │  │  ├─ {fa ? «🔔 اعلان سرویس» : «🔔 Service alerts»} (settings:toggle:service) — handled in handlers.ts:2573 ↺
│  │  │  │  │  ├─ {fa ? «📅 اعلان انقضا» : «📅 Expiry alerts»} (settings:toggle:expiry) — handled in handlers.ts:2573
│  │  │  │  │  └─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1764
│  │  │  │  ├─ {fa ? «📅 اعلان انقضا» : «📅 Expiry alerts»} (settings:toggle:expiry) — handled in handlers.ts:2573
│  │  │  │  │  ├─ {fa ? «🌐 تغییر زبان» : «🌐 Change language»} (settings:language) — handled in handlers.ts:2568 ↺
│  │  │  │  │  ├─ {fa ? «🔔 اعلان سرویس» : «🔔 Service alerts»} (settings:toggle:service) — handled in handlers.ts:2573 ↺
│  │  │  │  │  ├─ {fa ? «💳 اعلان پرداخت» : «💳 Payment alerts»} (settings:toggle:payment) — handled in handlers.ts:2573 ↺
│  │  │  │  │  └─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1764
│  │  │  │  └─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1764
│  │  │  ├─ {L(language, "✅ مشکل حل شد", "✅ Problem solved")} (ticket:resolve:<id>) — handled in handlers.ts:2504 ↺
│  │  │  ├─ {L(language, "📋 درخواست‌های من", "📋 My requests")} (menu:tickets) — handled in handlers.ts:1851 ↺
│  │  │  ├─ 🇮🇷 فارسی (language:fa) — handled in handlers.ts:2438 ↺
│  │  │  ├─ 🇬🇧 English (language:en) — handled in handlers.ts:2439 ↺
│  │  │  ├─ ✅ قوانین را می‌پذیرم (terms:accept)
│  │  │  ├─ {KEEP_ROW}{(fa ? "🔄 بررسی مجدد" : "🔄 Check again")} (buy:recheck) — handled in handlers.ts:1064 ↺
│  │  │  ├─ 💬 پشتیبانی / 💬 Support (menu:support) — handled in handlers.ts:1826 ↺
│  │  │  ├─ {KEEP_ROW}{(fa ? "🔙 منوی اصلی" : "🔙 Main menu")} (menu:home) — handled in handlers.ts:1764
│  │  │  ├─ {KEEP_ROW}{servers[i]!.flag} {servers[i]!.name} (buy:server:<id>) — handled in handlers.ts:1171 ↺
│  │  │  ├─ {second.flag} {second.name} (buy:server:<id>) — handled in handlers.ts:1171 ↺
│  │  │  ├─ {KEEP_ROW}{(language === "fa" ? "🔙 منوی اصلی" : "🔙 Main menu")} (menu:home) — handled in handlers.ts:1764
│  │  │  ├─ {KEEP_ROW}🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1768 ↺
│  │  │  ├─ 📱 راهنمای اتصال / 📲 Connection guide (menu:guide) — handled in handlers.ts:1820 ↺
│  │  │  ├─ {KEEP_ROW}{mainMenu} (menu:home) — handled in handlers.ts:1764
│  │  │  ├─ {index % 2 === 0 ? KEEP_ROW : ""}{dot} {service.code} {service.flag} (service:view:<id>) — handled in handlers.ts:2638 ↺
│  │  │  ├─ {mainMenu} (menu:home) — handled in handlers.ts:1764
│  │  │  ├─ ✅ تایید و دریافت / ✅ Confirm and claim (trial:confirm)
│  │  │  ├─ ❌ انصراف / ❌ Cancel (trial:cancel) — handled in admin.ts:6567
│  │  │  ├─ {KEEP_ROW}{(fa ? "➕ افزایش موجودی" : "➕ Add funds")} (wallet:add) — handled in card-payments.ts:711 ↺
│  │  │  ├─ {fa ? «📜 تاریخچه تراکنش‌ها» : «📜 Transaction history»} (wallet:transactions) — handled in handlers.ts:2535 ↺
│  │  │  ├─ {fa ? «🔙 منوی اصلی» : «🔙 Main menu»} (menu:home) — handled in handlers.ts:1764
│  │  │  ├─ {fa ? «💳 افزایش موجودی» : «💳 Add funds»} (wallet:add) — handled in card-payments.ts:711 ↺
│  │  │  ├─ {KEEP_ROW}🎁 دعوت دوستان / 🎁 Invite friends (menu:referrals) — handled in handlers.ts:1802 ↺
│  │  │  ├─ 📦 سرویس‌های من / 📦 My services (menu:services) — handled in handlers.ts:1771 ↺
│  │  │  ├─ {KEEP_ROW}🔙 منوی اصلی (menu:home) — handled in handlers.ts:1764
│  │  │  ├─ {KEEP_ROW}{(fa ? "📥 دانلود برنامه‌ها" : "📥 Download apps")} (menu:apps) — handled in handlers.ts:1823 ↺
│  │  │  ├─ {KEEP_ROW}💬 پشتیبانی / 💬 Support (menu:support) — handled in handlers.ts:1826 ↺
│  │  │  ├─ {language === "fa" ? «🔙 بازگشت» : «↩️ بازگشت / ↩️ Back»} (menu:guide) — handled in handlers.ts:1820 ↺
│  │  │  ├─ {KEEP_ROW}{L(language, "🔙 منوی اصلی", "🔙 Main menu")} (menu:home) — handled in handlers.ts:1764
│  │  │  ├─ {fa ? «🔌 مشکل اتصال» : «🔌 Connection»} (support:subject:connection) — handled in handlers.ts:2499 ↺
│  │  │  ├─ {fa ? «📦 مشکل سرویس» : «📦 Service»} (support:subject:service) — handled in handlers.ts:2499 ↺
│  │  │  ├─ {fa ? «💳 مشکل پرداخت» : «💳 Payment»} (support:subject:payment) — handled in handlers.ts:2499 ↺
│  │  │  ├─ {fa ? «🛒 مشکل خرید» : «🛒 Purchase»} (support:subject:purchase) — handled in handlers.ts:2499 ↺
│  │  │  ├─ {fa ? «❓ سایر موارد» : «❓ Other»} (support:subject:other) — handled in handlers.ts:2499 ↺
│  │  │  ├─ {(fa ? "📋 درخواست‌های من" : "📋 My requests")}{(activeTickets > 0 ? ` (${new Intl.NumberFormat(fa ? "fa-IR" : "en-US").format(activeTickets)})` : "")} (menu:tickets) — handled in handlers.ts:1851 ↺
│  │  │  ├─ {fa ? «↩️ بازگشت» : «↩️ Back»} (menu:home) — handled in handlers.ts:1764
│  │  │  ├─ {fa ? «🏠 منوی اصلی» : «🏠 Main menu»} (menu:home) — handled in handlers.ts:1764
│  │  │  ├─ {fa ? «🌐 تغییر زبان» : «🌐 Change language»} (settings:language) — handled in handlers.ts:2568 ↺
│  │  │  ├─ {fa ? «🔔 اعلان سرویس» : «🔔 Service alerts»} (settings:toggle:service) — handled in handlers.ts:2573 ↺
│  │  │  ├─ {fa ? «💳 اعلان پرداخت» : «💳 Payment alerts»} (settings:toggle:payment) — handled in handlers.ts:2573 ↺
│  │  │  ├─ {fa ? «📅 اعلان انقضا» : «📅 Expiry alerts»} (settings:toggle:expiry) — handled in handlers.ts:2573 ↺
│  │  │  └─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1764
│  │  ├─ {L(language, "بعدی ▶️", "Next ▶️")} (ticket:list:<1>) — handled in handlers.ts:2504 ↺
│  │  ├─ {L(language, "🏠 منوی اصلی", "🏠 Main menu")} (menu:home) — handled in handlers.ts:1764
│  │  ├─ 🏠 منوی اصلی (menu:home) — handled in handlers.ts:1764
│  │  ├─ {L(language, "✉️ ارسال پیام", "✉️ Send message")} (ticket:followup:<id>) — handled in handlers.ts:2504 ↺
│  │  ├─ {L(language, "✅ مشکل حل شد", "✅ Problem solved")} (ticket:resolve:<id>) — handled in handlers.ts:2504 ↺
│  │  ├─ {L(language, "📋 درخواست‌های من", "📋 My requests")} (menu:tickets) — handled in handlers.ts:1851 ↺
│  │  ├─ 🇮🇷 فارسی (language:fa) — handled in handlers.ts:2438 ↺
│  │  ├─ 🇬🇧 English (language:en) — handled in handlers.ts:2439 ↺
│  │  ├─ ✅ قوانین را می‌پذیرم (terms:accept)
│  │  ├─ {KEEP_ROW}{(fa ? "🔄 بررسی مجدد" : "🔄 Check again")} (buy:recheck) — handled in handlers.ts:1064 ↺
│  │  ├─ 💬 پشتیبانی / 💬 Support (menu:support) — handled in handlers.ts:1826 ↺
│  │  ├─ {KEEP_ROW}{(fa ? "🔙 منوی اصلی" : "🔙 Main menu")} (menu:home) — handled in handlers.ts:1764
│  │  ├─ {KEEP_ROW}{servers[i]!.flag} {servers[i]!.name} (buy:server:<id>) — handled in handlers.ts:1171 ↺
│  │  ├─ {second.flag} {second.name} (buy:server:<id>) — handled in handlers.ts:1171 ↺
│  │  ├─ {KEEP_ROW}{(language === "fa" ? "🔙 منوی اصلی" : "🔙 Main menu")} (menu:home) — handled in handlers.ts:1764
│  │  ├─ {KEEP_ROW}🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1768 ↺
│  │  ├─ 📱 راهنمای اتصال / 📲 Connection guide (menu:guide) — handled in handlers.ts:1820 ↺
│  │  ├─ {KEEP_ROW}{mainMenu} (menu:home) — handled in handlers.ts:1764
│  │  ├─ {index % 2 === 0 ? KEEP_ROW : ""}{dot} {service.code} {service.flag} (service:view:<id>) — handled in handlers.ts:2638 ↺
│  │  ├─ {mainMenu} (menu:home) — handled in handlers.ts:1764
│  │  ├─ ✅ تایید و دریافت / ✅ Confirm and claim (trial:confirm)
│  │  ├─ ❌ انصراف / ❌ Cancel (trial:cancel) — handled in admin.ts:6567
│  │  ├─ {KEEP_ROW}{(fa ? "➕ افزایش موجودی" : "➕ Add funds")} (wallet:add) — handled in card-payments.ts:711 ↺
│  │  ├─ {fa ? «📜 تاریخچه تراکنش‌ها» : «📜 Transaction history»} (wallet:transactions) — handled in handlers.ts:2535 ↺
│  │  ├─ {fa ? «🔙 منوی اصلی» : «🔙 Main menu»} (menu:home) — handled in handlers.ts:1764
│  │  ├─ {fa ? «💳 افزایش موجودی» : «💳 Add funds»} (wallet:add) — handled in card-payments.ts:711 ↺
│  │  ├─ {KEEP_ROW}🎁 دعوت دوستان / 🎁 Invite friends (menu:referrals) — handled in handlers.ts:1802 ↺
│  │  ├─ 📦 سرویس‌های من / 📦 My services (menu:services) — handled in handlers.ts:1771 ↺
│  │  ├─ {KEEP_ROW}🔙 منوی اصلی (menu:home) — handled in handlers.ts:1764
│  │  ├─ {KEEP_ROW}{(fa ? "📥 دانلود برنامه‌ها" : "📥 Download apps")} (menu:apps) — handled in handlers.ts:1823 ↺
│  │  ├─ {KEEP_ROW}💬 پشتیبانی / 💬 Support (menu:support) — handled in handlers.ts:1826 ↺
│  │  ├─ {language === "fa" ? «🔙 بازگشت» : «↩️ بازگشت / ↩️ Back»} (menu:guide) — handled in handlers.ts:1820 ↺
│  │  ├─ {KEEP_ROW}{L(language, "🔙 منوی اصلی", "🔙 Main menu")} (menu:home) — handled in handlers.ts:1764
│  │  ├─ {fa ? «🔌 مشکل اتصال» : «🔌 Connection»} (support:subject:connection) — handled in handlers.ts:2499 ↺
│  │  ├─ {fa ? «📦 مشکل سرویس» : «📦 Service»} (support:subject:service) — handled in handlers.ts:2499 ↺
│  │  ├─ {fa ? «💳 مشکل پرداخت» : «💳 Payment»} (support:subject:payment) — handled in handlers.ts:2499 ↺
│  │  ├─ {fa ? «🛒 مشکل خرید» : «🛒 Purchase»} (support:subject:purchase) — handled in handlers.ts:2499 ↺
│  │  ├─ {fa ? «❓ سایر موارد» : «❓ Other»} (support:subject:other) — handled in handlers.ts:2499 ↺
│  │  ├─ {(fa ? "📋 درخواست‌های من" : "📋 My requests")}{(activeTickets > 0 ? ` (${new Intl.NumberFormat(fa ? "fa-IR" : "en-US").format(activeTickets)})` : "")} (menu:tickets) — handled in handlers.ts:1851 ↺
│  │  ├─ {fa ? «↩️ بازگشت» : «↩️ Back»} (menu:home) — handled in handlers.ts:1764
│  │  ├─ {fa ? «🏠 منوی اصلی» : «🏠 Main menu»} (menu:home) — handled in handlers.ts:1764
│  │  ├─ {fa ? «🌐 تغییر زبان» : «🌐 Change language»} (settings:language) — handled in handlers.ts:2568 ↺
│  │  ├─ {fa ? «🔔 اعلان سرویس» : «🔔 Service alerts»} (settings:toggle:service) — handled in handlers.ts:2573 ↺
│  │  ├─ {fa ? «💳 اعلان پرداخت» : «💳 Payment alerts»} (settings:toggle:payment) — handled in handlers.ts:2573 ↺
│  │  ├─ {fa ? «📅 اعلان انقضا» : «📅 Expiry alerts»} (settings:toggle:expiry) — handled in handlers.ts:2573 ↺
│  │  └─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1764
│  ├─ {L(language, "💬 ثبت درخواست", "💬 Submit a request")} (menu:support) — handled in handlers.ts:1826 ↺
│  ├─ {L(language, "◀️ قبلی", "◀️ Previous")} (ticket:list:<1>) — handled in handlers.ts:2504 ↺
│  ├─ {L(language, "بعدی ▶️", "Next ▶️")} (ticket:list:<1>) — handled in handlers.ts:2504 ↺
│  ├─ {L(language, "🏠 منوی اصلی", "🏠 Main menu")} (menu:home) — handled in handlers.ts:1764
│  ├─ {fa ? «🌐 تغییر زبان» : «🌐 Change language»} (settings:language) — handled in handlers.ts:2568 ↺
│  ├─ {fa ? «🔔 اعلان سرویس» : «🔔 Service alerts»} (settings:toggle:service) — handled in handlers.ts:2573 ↺
│  ├─ {fa ? «💳 اعلان پرداخت» : «💳 Payment alerts»} (settings:toggle:payment) — handled in handlers.ts:2573 ↺
│  ├─ {fa ? «📅 اعلان انقضا» : «📅 Expiry alerts»} (settings:toggle:expiry) — handled in handlers.ts:2573 ↺
│  └─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1764
├─ 📦 سرویس‌های من / 📦 My services (menu:services) — handled in handlers.ts:1771 ↺
└─ 🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1768 ↺
```

## 2. Navigation Tree — Admin Side

Admin entry: `/admin` command or the admin button (only for IDs in `adminTelegramIds()`, including 8461877328). Root keyboard = `adminMenuKeyboard()` in admin.ts. The admin router `route()` switches on the second callback segment (`admin:<a>:<b>:<c>`), so every `admin:<a>:…` button is handled by that `case`.

```
⚙️ Admin Panel (adminMenuKeyboard)
├─ 🔍 جست‌وجو (admin:search) — handled in admin.ts:6552
│  ├─ 👥 کاربر (admin:usearch) — handled in admin.ts:6594
│  ├─ 📦 سرویس / سفارش (admin:ssearch) — handled in admin.ts:6851
│  └─ ↩️ بازگشت (admin:home) — handled in admin.ts:6549
├─ 👤 کاربران (admin:users) — handled in admin.ts:6591
│  ├─ 🔎 جستجوی کاربر (admin:usearch) — handled in admin.ts:6594 ↺
│  ├─ 🟢 کاربران فعال (admin:ul:active:0) — handled in admin.ts:6597
│  │  ├─ {userItemLabel(`${u.firstName}${u.lastName ? " " + u.lastName : ""}`)} (admin:u:<id>) — handled in admin.ts:6600
│  │  │  ├─ ➕ افزایش موجودی (admin:wadd:<id>:+) — handled in admin.ts:6760
│  │  │  ├─ ➖ کسر موجودی (admin:wadd:<id>:-) — handled in admin.ts:6760
│  │  │  ├─ 📦 سرویس‌های کاربر (admin:us:<id>:0) — handled in admin.ts:6606
│  │  │  │  ├─ {serviceItemLabel(s.publicId)} (admin:s:<id>) — handled in admin.ts:6858
│  │  │  │  └─ ↩️ بازگشت (admin:u:<id>) — handled in admin.ts:6600 ↺
│  │  │  ├─ 🧾 تراکنش‌های کاربر (admin:ut:<id>:0) — handled in admin.ts:6612
│  │  │  │  ├─ 👤 پروفایل کاربر (admin:u:<profileOf>) — handled in admin.ts:6600
│  │  │  │  └─ {txRowLabel(t)} (admin:tx:<id>) — handled in admin.ts:7584
│  │  │  ├─ ✉️ ارسال پیام (admin:um:<id>) — handled in admin.ts:6650
│  │  │  ├─ 🔍 جستجوی مجدد (admin:usearch) — handled in admin.ts:6594 ↺
│  │  │  └─ 🔙 مدیریت کاربران (admin:users) — handled in admin.ts:6591 ↺
│  │  └─ ↩️ بازگشت (admin:users) — handled in admin.ts:6591 ↺
│  ├─ ⚪ کاربران مسدود (admin:ul:blocked:0) — handled in admin.ts:6597
│  │  ├─ {userItemLabel(`${u.firstName}${u.lastName ? " " + u.lastName : ""}`)} (admin:u:<id>) — handled in admin.ts:6600 ↺
│  │  └─ ↩️ بازگشت (admin:users) — handled in admin.ts:6591 ↺
│  ├─ 🆕 کاربران جدید (admin:ul:new:0) — handled in admin.ts:6597
│  │  ├─ {userItemLabel(`${u.firstName}${u.lastName ? " " + u.lastName : ""}`)} (admin:u:<id>) — handled in admin.ts:6600 ↺
│  │  └─ ↩️ بازگشت (admin:users) — handled in admin.ts:6591 ↺
│  └─ ↩️ بازگشت (admin:home) — handled in admin.ts:6549
├─ 📦 سرویس‌ها (admin:svcs) — handled in admin.ts:6848
│  ├─ 🔎 جستجوی سرویس (admin:ssearch) — handled in admin.ts:6851 ↺
│  ├─ 🟢 فعال (admin:sl:active:0) — handled in admin.ts:6854
│  │  └─ {serviceItemLabel(s.publicId)} (admin:s:<id>) — handled in admin.ts:6858
│  │     ├─ 👤 اطلاعات کاربر (admin:su:<id>) — handled in admin.ts:6861
│  │     │  ├─ ➕ افزایش موجودی (admin:wadd:<id>:+) — handled in admin.ts:6760 ↺
│  │     │  ├─ ➖ کسر موجودی (admin:wadd:<id>:-) — handled in admin.ts:6760 ↺
│  │     │  ├─ 📦 سرویس‌های کاربر (admin:us:<id>:0) — handled in admin.ts:6606 ↺
│  │     │  ├─ 🧾 تراکنش‌های کاربر (admin:ut:<id>:0) — handled in admin.ts:6612 ↺
│  │     │  ├─ ✉️ ارسال پیام (admin:um:<id>) — handled in admin.ts:6650 ↺
│  │     │  ├─ 🔍 جستجوی مجدد (admin:usearch) — handled in admin.ts:6594 ↺
│  │     │  └─ 🔙 مدیریت کاربران (admin:users) — handled in admin.ts:6591 ↺
│  │     ├─ 📶 مصرف (admin:susage:<id>) — handled in admin.ts:6876
│  │     │  ├─ 🩺 سلامت سرور (admin:xtest:<serverId>) — handled in admin.ts:7291
│  │     │  ├─ 🔄 تلاش مجدد (admin:<a>:<b>) — handled in admin-permissions.ts:120
│  │     │  ├─ ↩️ بازگشت (admin:s:<b>) — handled in admin.ts:6858
│  │     │  └─ {a === "ssync" ? «🔄 بروزرسانی» : «🔄 بروزرسانی»} (admin:<a>:<b>) — handled in admin-permissions.ts:120
│  │     ├─ 🔗 وضعیت 3X-UI (admin:s3x:<id>) — handled in admin.ts:6878
│  │     │  ├─ 🩺 سلامت سرور (admin:xtest:<serverId>) — handled in admin.ts:7291
│  │     │  ├─ 🔄 تلاش مجدد (admin:<a>:<b>) — handled in admin-permissions.ts:120
│  │     │  ├─ ↩️ بازگشت (admin:s:<b>) — handled in admin.ts:6858
│  │     │  └─ {a === "ssync" ? «🔄 بروزرسانی» : «🔄 بروزرسانی»} (admin:<a>:<b>) — handled in admin-permissions.ts:120
│  │     ├─ 🔄 همگام‌سازی (admin:ssync:<id>) — handled in admin.ts:6877
│  │     │  ├─ 🩺 سلامت سرور (admin:xtest:<serverId>) — handled in admin.ts:7291
│  │     │  ├─ 🔄 تلاش مجدد (admin:<a>:<b>) — handled in admin-permissions.ts:120
│  │     │  ├─ ↩️ بازگشت (admin:s:<b>) — handled in admin.ts:6858
│  │     │  └─ {a === "ssync" ? «🔄 بروزرسانی» : «🔄 بروزرسانی»} (admin:<a>:<b>) — handled in admin-permissions.ts:120
│  │     ├─ 🔗 ارسال دوباره لینک اشتراک (admin:sresend:<id>) — handled in admin.ts:7420
│  │     │  ├─ {KEEP_ROW}↩️ بازگشت (admin:s:<id>) — handled in admin.ts:6858 ↺
│  │     │  ├─ {KEEP_ROW}⏸ توقف سرویس (admin:sstop:<id>) — handled in admin.ts:7056
│  │     │  ├─ ♻️ تمدید سرویس (admin:sren:<id>) — handled in admin.ts:6945
│  │     │  ├─ {KEEP_ROW}🗑 حذف سرویس (admin:sdel:<id>) — handled in admin.ts:7057
│  │     │  └─ ↩️ بازگشت (admin:s:<id>) — handled in admin.ts:6858 ↺
│  │     ├─ ⚙️ عملیات سرویس (admin:sact:<id>) — handled in admin.ts:6868
│  │     │  ├─ {KEEP_ROW}↩️ بازگشت (admin:s:<id>) — handled in admin.ts:6858 ↺
│  │     │  ├─ {KEEP_ROW}⏸ توقف سرویس (admin:sstop:<id>) — handled in admin.ts:7056
│  │     │  ├─ ♻️ تمدید سرویس (admin:sren:<id>) — handled in admin.ts:6945
│  │     │  ├─ {KEEP_ROW}🗑 حذف سرویس (admin:sdel:<id>) — handled in admin.ts:7057
│  │     │  └─ ↩️ بازگشت (admin:s:<id>) — handled in admin.ts:6858 ↺
│  │     └─ ↩️ بازگشت (admin:svcs) — handled in admin.ts:6848 ↺
│  ├─ ⌛ منقضی (admin:sl:expired:0) — handled in admin.ts:6854
│  │  └─ {serviceItemLabel(s.publicId)} (admin:s:<id>) — handled in admin.ts:6858 ↺
│  ├─ 🟡 در حال پردازش (admin:sl:provisioning:0) — handled in admin.ts:6854
│  │  └─ {serviceItemLabel(s.publicId)} (admin:s:<id>) — handled in admin.ts:6858 ↺
│  └─ ↩️ بازگشت (admin:home) — handled in admin.ts:6549
├─ 🛒 سفارش‌ها (admin:ord) — handled in admin.ts:7591
│  ├─ 📋 همه سفارش‌ها (admin:ol:all:0) — handled in admin.ts:7594
│  │  ├─ {orderItemLabel(s.publicId, s.status)} (admin:o:<id>) — handled in admin.ts:7597
│  │  │  ├─ 📦 جزئیات سرویس (admin:s:<id>) — handled in admin.ts:6858 ↺
│  │  │  ├─ ↩️ لغو و بازگشت وجه (admin:ocan:<id>) — handled in admin.ts:7600
│  │  │  └─ ↩️ بازگشت (admin:ord) — handled in admin.ts:7591 ↺
│  │  └─ ↩️ بازگشت (admin:ord) — handled in admin.ts:7591 ↺
│  ├─ 💵 پرداخت‌شده (admin:ol:paid:0) — handled in admin.ts:7594
│  │  ├─ {orderItemLabel(s.publicId, s.status)} (admin:o:<id>) — handled in admin.ts:7597 ↺
│  │  └─ ↩️ بازگشت (admin:ord) — handled in admin.ts:7591 ↺
│  ├─ 🟡 در حال پردازش (admin:ol:provisioning:0) — handled in admin.ts:7594
│  │  ├─ {orderItemLabel(s.publicId, s.status)} (admin:o:<id>) — handled in admin.ts:7597 ↺
│  │  └─ ↩️ بازگشت (admin:ord) — handled in admin.ts:7591 ↺
│  ├─ 🔴 ناموفق (admin:ol:failed:0) — handled in admin.ts:7594
│  │  ├─ {orderItemLabel(s.publicId, s.status)} (admin:o:<id>) — handled in admin.ts:7597 ↺
│  │  └─ ↩️ بازگشت (admin:ord) — handled in admin.ts:7591 ↺
│  └─ ↩️ بازگشت (admin:home) — handled in admin.ts:6549
├─ 💰 مالی (admin:fin) — handled in admin.ts:7519
│  ├─ {KEEP_ROW}💳 پرداخت‌ها (admin:fpay:0) — handled in admin.ts:7577
│  │  ├─ {KEEP_ROW}🟡 در انتظار (admin:fpay:pending:0) — handled in admin.ts:7577
│  │  │  ├─ ✅ تأییدشده (admin:fpay:approved:0) — handled in admin.ts:7577
│  │  │  │  ├─ {KEEP_ROW}🟡 در انتظار (admin:fpay:pending:0) — handled in admin.ts:7577 ↺
│  │  │  │  ├─ {KEEP_ROW}🔴 ردشده (admin:fpay:rejected:0) — handled in admin.ts:7577
│  │  │  │  ├─ همه (admin:fpay:0) — handled in admin.ts:7577 ↺
│  │  │  │  ├─ {KEEP_ROW}{paymentListLabel(p.status, p.public_id)} (admin:pay:<id>) — handled in admin-permissions.ts:120
│  │  │  │  └─ ↩️ بازگشت (admin:fin) — handled in admin.ts:7519 ↺
│  │  │  ├─ {KEEP_ROW}🔴 ردشده (admin:fpay:rejected:0) — handled in admin.ts:7577
│  │  │  │  ├─ {KEEP_ROW}🟡 در انتظار (admin:fpay:pending:0) — handled in admin.ts:7577 ↺
│  │  │  │  ├─ ✅ تأییدشده (admin:fpay:approved:0) — handled in admin.ts:7577 ↺
│  │  │  │  ├─ همه (admin:fpay:0) — handled in admin.ts:7577 ↺
│  │  │  │  ├─ {KEEP_ROW}{paymentListLabel(p.status, p.public_id)} (admin:pay:<id>) — handled in admin-permissions.ts:120
│  │  │  │  └─ ↩️ بازگشت (admin:fin) — handled in admin.ts:7519 ↺
│  │  │  ├─ همه (admin:fpay:0) — handled in admin.ts:7577 ↺
│  │  │  ├─ {KEEP_ROW}{paymentListLabel(p.status, p.public_id)} (admin:pay:<id>) — handled in admin-permissions.ts:120
│  │  │  └─ ↩️ بازگشت (admin:fin) — handled in admin.ts:7519 ↺
│  │  ├─ ✅ تأییدشده (admin:fpay:approved:0) — handled in admin.ts:7577 ↺
│  │  ├─ {KEEP_ROW}🔴 ردشده (admin:fpay:rejected:0) — handled in admin.ts:7577 ↺
│  │  ├─ {KEEP_ROW}{paymentListLabel(p.status, p.public_id)} (admin:pay:<id>) — handled in admin-permissions.ts:120 ↺
│  │  └─ ↩️ بازگشت (admin:fin) — handled in admin.ts:7519 ↺
│  ├─ 🧾 تراکنش‌ها (admin:ftx:0) — handled in admin.ts:7564
│  │  ├─ 👤 پروفایل کاربر (admin:u:<profileOf>) — handled in admin.ts:6600
│  │  │  ├─ ➕ افزایش موجودی (admin:wadd:<id>:+) — handled in admin.ts:6760 ↺
│  │  │  ├─ ➖ کسر موجودی (admin:wadd:<id>:-) — handled in admin.ts:6760 ↺
│  │  │  ├─ 📦 سرویس‌های کاربر (admin:us:<id>:0) — handled in admin.ts:6606 ↺
│  │  │  ├─ 🧾 تراکنش‌های کاربر (admin:ut:<id>:0) — handled in admin.ts:6612 ↺
│  │  │  ├─ ✉️ ارسال پیام (admin:um:<id>) — handled in admin.ts:6650 ↺
│  │  │  ├─ 🔍 جستجوی مجدد (admin:usearch) — handled in admin.ts:6594 ↺
│  │  │  └─ 🔙 مدیریت کاربران (admin:users) — handled in admin.ts:6591 ↺
│  │  └─ {txRowLabel(t)} (admin:tx:<id>) — handled in admin.ts:7584
│  │     ├─ 👤 اطلاعات کاربر (admin:u:<userId>) — handled in admin.ts:6600
│  │     │  ├─ ➕ افزایش موجودی (admin:wadd:<id>:+) — handled in admin.ts:6760 ↺
│  │     │  ├─ ➖ کسر موجودی (admin:wadd:<id>:-) — handled in admin.ts:6760 ↺
│  │     │  ├─ 📦 سرویس‌های کاربر (admin:us:<id>:0) — handled in admin.ts:6606 ↺
│  │     │  ├─ 🧾 تراکنش‌های کاربر (admin:ut:<id>:0) — handled in admin.ts:6612 ↺
│  │     │  ├─ ✉️ ارسال پیام (admin:um:<id>) — handled in admin.ts:6650 ↺
│  │     │  ├─ 🔍 جستجوی مجدد (admin:usearch) — handled in admin.ts:6594 ↺
│  │     │  └─ 🔙 مدیریت کاربران (admin:users) — handled in admin.ts:6591 ↺
│  │     └─ ↩️ بازگشت (admin:ftx:0) — handled in admin.ts:7564 ↺
│  ├─ {KEEP_ROW}👛 کیف پول (admin:fw) — handled in admin.ts:7581
│  │  └─ ↩️ بازگشت (admin:fin) — handled in admin.ts:7519 ↺
│  ├─ ↩️ بازگشت وجه (admin:fref:0) — handled in admin.ts:7574
│  ├─ {KEEP_ROW}📈 گزارش مالی (admin:rep) — handled in admin-permissions.ts:120
│  └─ ⚙️ تنظیمات کارت (admin:paycfg) — handled in admin-permissions.ts:120
├─ 🖥 سرورها (admin:srvs) — handled in admin.ts:7144
│  ├─ 🖥️ لیست سرورها (admin:srvl) — handled in admin.ts:7147
│  │  ├─ {s.enabled ? srvState(s)[0] : "⚪"} {s.flag} {s.name} (admin:srv:<id>) — handled in admin.ts:7150
│  │  │  ├─ 👥 کاربران (admin:srvu:<id>) — handled in admin.ts:7228
│  │  │  │  ├─ {userItemLabel(nm.get(id) ?? "#" + id)} (admin:u:<id>) — handled in admin.ts:6600 ↺
│  │  │  │  └─ ↩️ بازگشت (admin:srv:<b>) — handled in admin.ts:7150
│  │  │  ├─ 📦 سرویس‌ها (admin:srvsv:<id>:0) — handled in admin.ts:7256
│  │  │  │  └─ {serviceItemLabel(s.publicId)} (admin:s:<id>) — handled in admin.ts:6858 ↺
│  │  │  ├─ 🖥 پنل 3X-UI (admin:x:<id>) — handled in admin.ts:7260
│  │  │  │  ├─ 📡 Inbounds (admin:xi:<b>) — handled in admin.ts:7286
│  │  │  │  ├─ 👤 Clients (admin:xc:<b>) — handled in admin.ts:7287
│  │  │  │  ├─ 📶 Traffic (admin:xt:<b>) — handled in admin.ts:7288
│  │  │  │  ├─ 🧪 تست اتصال (admin:xtest:<b>) — handled in admin.ts:7291
│  │  │  │  └─ ↩️ بازگشت (admin:srv:<b>) — handled in admin.ts:7150
│  │  │  ├─ 🩺 سلامت (admin:xtest:<id>) — handled in admin.ts:7291
│  │  │  │  ├─ 🔄 همگام‌سازی (admin:xtest:<b>) — handled in admin.ts:7291
│  │  │  │  ├─ ↩️ بازگشت (admin:srv:<b>) — handled in admin.ts:7150
│  │  │  │  └─ 🔄 تلاش مجدد (admin:xtest:<b>) — handled in admin.ts:7291
│  │  │  ├─ ⚙️ تنظیمات سرور (admin:srva:<id>) — handled in admin.ts:7322
│  │  │  │  ├─ {s.enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} (admin:srvtg:<id>) — handled in admin.ts:7325
│  │  │  │  ├─ {KEEP_ROW}↩️ بازگشت (admin:srv:<id>) — handled in admin.ts:7150 ↺
│  │  │  │  └─ 🗑 حذف سرور (admin:srvdel:<id>) — handled in admin.ts:7477
│  │  │  └─ ↩️ بازگشت (admin:srvl) — handled in admin.ts:7147 ↺
│  │  └─ ↩️ بازگشت (admin:srvs) — handled in admin.ts:7144 ↺
│  ├─ ➕ افزودن سرور (admin:srvadd) — handled in admin-permissions.ts:120
│  ├─ 🩺 سلامت سرورها (admin:srvh) — handled in admin.ts:7153
│  │  └─ ↩️ بازگشت (admin:srvs) — handled in admin.ts:7144 ↺
│  ├─ 🔄 همگام‌سازی (admin:srvsync) — handled in admin.ts:7178
│  │  └─ ↩️ بازگشت (admin:srvs) — handled in admin.ts:7144 ↺
│  └─ ↩️ بازگشت (admin:home) — handled in admin.ts:6549
├─ 💬 پشتیبانی (admin:spc) — handled in admin-permissions.ts:120
├─ 🎯 تشویقی (admin:growth) — handled in admin.ts:7891
│  ├─ 🎟 تخفیف‌ها (admin:dc) — handled in admin-permissions.ts:120
│  ├─ 🧪 تست رایگان (admin:tr) — handled in admin.ts:7904
│  ├─ 🎁 دعوت دوستان (admin:ref) — handled in admin.ts:8194
│  │  ├─ 👤 دعوت‌کنندگان (admin:refl) — handled in admin.ts:8240
│  │  │  ├─ 👤 {esc(nm.get(id) ?? "#" + id)}: {fa(cnt)} دعوت (admin:u:<id>) — handled in admin.ts:6600 ↺
│  │  │  └─ ↩️ بازگشت (admin:ref) — handled in admin.ts:8194 ↺
│  │  ├─ 💵 پاداش‌ها (admin:refrw:0) — handled in admin.ts:8271
│  │  │  ├─ ✅ {first(r.referrer_user_id)} ← {first(r.referred_user_id)} · {fa(Number(r.reward_amount_toman ?? 0))} (admin:ref) — handled in admin.ts:8194 ↺
│  │  │  └─ ↩️ بازگشت (admin:ref) — handled in admin.ts:8194 ↺
│  │  ├─ ⚙️ تنظیمات پاداش (admin:refset) — handled in admin.ts:8197
│  │  │  ├─ ✏️ تغییر مبلغ پاداش (admin:refsetamt) — handled in admin.ts:8234
│  │  │  ├─ {st.enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} (admin:refsettgl) — handled in admin.ts:8200
│  │  │  │  ├─ ✏️ تغییر مبلغ پاداش (admin:refsetamt) — handled in admin.ts:8234 ↺
│  │  │  │  ├─ ↩️ بازگشت (admin:ref) — handled in admin.ts:8194 ↺
│  │  │  │  └─ ⚪ تأیید غیرفعال‌سازی (admin:refsettgloff) — handled in admin.ts:8227
│  │  │  └─ ↩️ بازگشت (admin:ref) — handled in admin.ts:8194 ↺
│  │  └─ ↩️ بازگشت (admin:growth) — handled in admin.ts:7891 ↺
│  └─ ↩️ بازگشت (admin:home) — handled in admin.ts:6549
├─ 📣 اطلاع‌رسانی (admin:comms) — handled in admin.ts:7894
│  ├─ 🎉 پیام تشکر (admin:ty) — handled in admin.ts:7900
│  │  ├─ 🖼️ تغییر تصویر (admin:tyimg) — handled in admin.ts:7976
│  │  │  ├─ 🗑️ حذف تصویر (admin:tyimgdel) — handled in admin.ts:7992
│  │  │  │  ├─ 🖼️ تغییر تصویر (admin:tyimg) — handled in admin.ts:7976 ↺
│  │  │  │  ├─ 📝 ویرایش متن (admin:tytxt) — handled in admin.ts:8000
│  │  │  │  ├─ 👁️ پیش‌نمایش (admin:typrev) — handled in admin.ts:8013
│  │  │  │  ├─ ⚪ غیرفعال کردن (admin:tytg) — handled in admin.ts:8027
│  │  │  │  ├─ 🟢 فعال کردن (admin:tytg) — handled in admin.ts:8027
│  │  │  │  └─ ↩️ بازگشت (admin:comms) — handled in admin.ts:7894 ↺
│  │  │  └─ ↩️ بازگشت (admin:ty) — handled in admin.ts:7900 ↺
│  │  ├─ 📝 ویرایش متن (admin:tytxt) — handled in admin.ts:8000
│  │  ├─ 👁️ پیش‌نمایش (admin:typrev) — handled in admin.ts:8013
│  │  │  ├─ ↩️ بازگشت (admin:ty) — handled in admin.ts:7900 ↺
│  │  │  ├─ 🎁 دعوت دوستان (menu:referrals) — handled in handlers.ts:1802
│  │  │  │  └─ {KEEP_ROW}🔙 منوی اصلی (menu:home) — handled in handlers.ts:1764
│  │  │  ├─ 💬 پشتیبانی (menu:support) — handled in handlers.ts:1826
│  │  │  │  ├─ {KEEP_ROW}{L(language, "🔙 منوی اصلی", "🔙 Main menu")} (menu:home) — handled in handlers.ts:1764
│  │  │  │  ├─ {fa ? «🔌 مشکل اتصال» : «🔌 Connection»} (support:subject:connection) — handled in handlers.ts:2499
│  │  │  │  ├─ {fa ? «📦 مشکل سرویس» : «📦 Service»} (support:subject:service) — handled in handlers.ts:2499
│  │  │  │  ├─ {fa ? «💳 مشکل پرداخت» : «💳 Payment»} (support:subject:payment) — handled in handlers.ts:2499
│  │  │  │  ├─ {fa ? «🛒 مشکل خرید» : «🛒 Purchase»} (support:subject:purchase) — handled in handlers.ts:2499
│  │  │  │  ├─ {fa ? «❓ سایر موارد» : «❓ Other»} (support:subject:other) — handled in handlers.ts:2499
│  │  │  │  ├─ {(fa ? "📋 درخواست‌های من" : "📋 My requests")}{(activeTickets > 0 ? ` (${new Intl.NumberFormat(fa ? "fa-IR" : "en-US").format(activeTickets)})` : "")} (menu:tickets) — handled in handlers.ts:1851
│  │  │  │  ├─ {fa ? «↩️ بازگشت» : «↩️ Back»} (menu:home) — handled in handlers.ts:1764
│  │  │  │  └─ {fa ? «🏠 منوی اصلی» : «🏠 Main menu»} (menu:home) — handled in handlers.ts:1764
│  │  │  ├─ 📦 سرویس من (menu:services) — handled in handlers.ts:1771
│  │  │  │  ├─ {KEEP_ROW}🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1768
│  │  │  │  ├─ 📱 راهنمای اتصال / 📲 Connection guide (menu:guide) — handled in handlers.ts:1820
│  │  │  │  ├─ {KEEP_ROW}{mainMenu} (menu:home) — handled in handlers.ts:1764
│  │  │  │  ├─ {index % 2 === 0 ? KEEP_ROW : ""}{dot} {service.code} {service.flag} (service:view:<id>) — handled in handlers.ts:2638
│  │  │  │  └─ {mainMenu} (menu:home) — handled in handlers.ts:1764
│  │  │  ├─ 🖼️ تغییر تصویر (admin:tyimg) — handled in admin.ts:7976 ↺
│  │  │  ├─ 📝 ویرایش متن (admin:tytxt) — handled in admin.ts:8000 ↺
│  │  │  ├─ ⚪ غیرفعال کردن (admin:tytg) — handled in admin.ts:8027
│  │  │  │  ├─ ⚪ تأیید غیرفعال‌سازی (admin:tytgoff) — handled in admin.ts:8049
│  │  │  │  ├─ 🖼️ تغییر تصویر (admin:tyimg) — handled in admin.ts:7976 ↺
│  │  │  │  ├─ 📝 ویرایش متن (admin:tytxt) — handled in admin.ts:8000 ↺
│  │  │  │  ├─ 👁️ پیش‌نمایش (admin:typrev) — handled in admin.ts:8013 ↺
│  │  │  │  └─ ↩️ بازگشت (admin:comms) — handled in admin.ts:7894 ↺
│  │  │  ├─ 🟢 فعال کردن (admin:tytg) — handled in admin.ts:8027 ↺
│  │  │  └─ ↩️ بازگشت (admin:comms) — handled in admin.ts:7894 ↺
│  │  ├─ ⚪ غیرفعال کردن (admin:tytg) — handled in admin.ts:8027 ↺
│  │  ├─ 🟢 فعال کردن (admin:tytg) — handled in admin.ts:8027 ↺
│  │  └─ ↩️ بازگشت (admin:comms) — handled in admin.ts:7894 ↺
│  ├─ 📢 اعلان همگانی (admin:bc) — handled in admin.ts:7897
│  │  ├─ 📢 ارسال اعلان (admin:bcnew) — handled in admin.ts:8055
│  │  │  ├─ 👤 همه کاربران (admin:bca:all) — handled in admin.ts:8081
│  │  │  ├─ 📦 دارای سرویس (admin:bca:svc) — handled in admin.ts:8081
│  │  │  └─ ⚪ بدون سرویس (admin:bca:nosvc) — handled in admin.ts:8081
│  │  ├─ 📊 گزارش ارسال (admin:bcrep) — handled in admin.ts:8165
│  │  │  └─ ↩️ بازگشت (admin:bc) — handled in admin.ts:7897 ↺
│  │  └─ ↩️ بازگشت (admin:comms) — handled in admin.ts:7894 ↺
│  ├─ 📌 عضویت اجباری (admin:fc) — handled in admin-permissions.ts:120
│  └─ ↩️ بازگشت (admin:home) — handled in admin.ts:6549
└─ ⚙️ تنظیمات (admin:set) — handled in admin-permissions.ts:120
```

## 3. User-Facing Messages (messages.ts, fa + en)

Every key of the `fa` and `en` objects in `src/lib/bot/messages.ts`, in source order. Functions are shown as `(params) → text`. **Used in** lists every function that reads the key.

### 3.1 Main menu, welcome & account

#### languageTitle
**File:** `src/lib/bot/messages.ts` (fa line 135, en line 485)
**Used in:** `src/lib/bot/handlers.ts → home()`, `src/lib/bot/handlers.ts → registerBotHandlers()`

**Persian:**
```
🌐 انتخاب زبان

زبان موردنظر خود را انتخاب کنید.
```

**English:**
```
🌐 Choose your language

Select your preferred language.
```

#### welcomeTitle
**File:** `src/lib/bot/messages.ts` (fa line 136, en line 486)
**Used in:** `src/lib/bot/handlers.ts → home()`

**Persian:**
```
👋 خوش آمدید
```

**English:**
```
👋 Welcome
```

#### welcomeBody
**File:** `src/lib/bot/messages.ts` (fa line 137, en line 487)
**Used in:** `src/lib/bot/handlers.ts → home()`

**Persian:**
```
به ApexNet خوش آمدید.
سرویس موردنظر خود را انتخاب کنید یا وضعیت حساب خود را ببینید.
```

**English:**
```
Welcome to ApexNet.
Choose a service or review your account.
```

#### welcomeNotice
**File:** `src/lib/bot/messages.ts` (fa line 139, en line 488)
**Used in:** `src/lib/bot/handlers.ts → home()`

**Persian:**
```
💡 راهنما: جهت تهیه اشتراک، روی دکمه «خرید سرویس» بزنید.
```

**English:**
```
💡 Guide: To get a subscription, tap Buy a service.
```

#### mainMenu
**File:** `src/lib/bot/messages.ts` (fa line 140, en line 489)
**Used in:** _not referenced outside messages.ts_

**Persian:**
```
🏠 منوی اصلی

از گزینه‌های زیر برای مدیریت سرویس ApexNet خود استفاده کنید.
```

**English:**
```
🏠 Main menu

Manage your ApexNet service using the options below.
```

#### menuBuy
**File:** `src/lib/bot/messages.ts` (fa line 141, en line 490)
**Used in:** `src/lib/bot/keyboards.ts → mainKeyboard()`, `src/lib/bot/keyboards.ts → accountKeyboard()`, `src/lib/bot/keyboards.ts → menuActionFromLabel()`, `src/lib/bot/keyboards.ts → servicesKeyboard()`, `src/lib/bot/keyboards.ts → walletKeyboard()`

**Persian:**
```
🛒 خرید سرویس
```

**English:**
```
🛍️ Buy service
```

#### menuServices
**File:** `src/lib/bot/messages.ts` (fa line 142, en line 491)
**Used in:** `src/lib/bot/keyboards.ts → mainKeyboard()`, `src/lib/bot/keyboards.ts → accountKeyboard()`, `src/lib/bot/keyboards.ts → menuActionFromLabel()`, `src/lib/bot/keyboards.ts → guideKeyboard()`

**Persian:**
```
📦 سرویس‌های من
```

**English:**
```
📦 My services
```

#### menuWallet
**File:** `src/lib/bot/messages.ts` (fa line 143, en line 492)
**Used in:** `src/lib/bot/keyboards.ts → mainKeyboard()`, `src/lib/bot/keyboards.ts → menuActionFromLabel()`

**Persian:**
```
💳 کیف پول
```

**English:**
```
💳 Wallet
```

#### menuReferrals
**File:** `src/lib/bot/messages.ts` (fa line 144, en line 493)
**Used in:** `src/lib/bot/keyboards.ts → mainKeyboard()`, `src/lib/bot/keyboards.ts → accountKeyboard()`, `src/lib/bot/keyboards.ts → menuActionFromLabel()`

**Persian:**
```
🎁 دعوت دوستان
```

**English:**
```
🎁 Invite friends
```

#### menuAccount
**File:** `src/lib/bot/messages.ts` (fa line 145, en line 494)
**Used in:** `src/lib/bot/keyboards.ts → mainKeyboard()`, `src/lib/bot/keyboards.ts → menuActionFromLabel()`

**Persian:**
```
👤 حساب کاربری
```

**English:**
```
👤 Account
```

#### menuGuide
**File:** `src/lib/bot/messages.ts` (fa line 146, en line 495)
**Used in:** `src/lib/bot/keyboards.ts → mainKeyboard()`, `src/lib/bot/keyboards.ts → menuActionFromLabel()`, `src/lib/bot/keyboards.ts → servicesKeyboard()`, `src/lib/bot/keyboards.ts → trialSuccessKeyboard()`

**Persian:**
```
📱 راهنمای اتصال
```

**English:**
```
📲 Connection guide
```

#### menuSupport
**File:** `src/lib/bot/messages.ts` (fa line 147, en line 496)
**Used in:** `src/lib/bot/keyboards.ts → mainKeyboard()`, `src/lib/bot/keyboards.ts → menuActionFromLabel()`, `src/lib/bot/keyboards.ts → buyUnavailableKeyboard()`, `src/lib/bot/keyboards.ts → guideKeyboard()`, `src/lib/bot/keyboards.ts → trialUnavailableKeyboard()`, `src/lib/bot/keyboards.ts → trialFailedKeyboard()`

**Persian:**
```
💬 پشتیبانی
```

**English:**
```
💬 Support
```

#### menuSettings
**File:** `src/lib/bot/messages.ts` (fa line 148, en line 497)
**Used in:** `src/lib/bot/keyboards.ts → menuActionFromLabel()`

**Persian:**
```
⚙️ تنظیمات
```

**English:**
```
⚙️ Settings
```

#### menuTrial
**File:** `src/lib/bot/messages.ts` (fa line 149, en line 498)
**Used in:** `src/lib/bot/keyboards.ts → mainKeyboard()`, `src/lib/bot/keyboards.ts → menuActionFromLabel()`

**Persian:**
```
🧪 تست رایگان
```

**English:**
```
🆓 Free trial
```

#### back
**File:** `src/lib/bot/messages.ts` (fa line 168, en line 517)
**Used in:** `src/lib/bot/admin-ui.ts → adminNav()`, `src/lib/bot/handlers.ts → handlePurchaseCallback()`, `src/lib/bot/handlers.ts → handleRenewalCallback()`, `src/lib/bot/handlers.ts → handleAdmin()`, `src/lib/bot/handlers.ts → registerBotHandlers()`, `src/lib/bot/keyboards.ts → backKeyboard()`, `src/lib/bot/keyboards.ts → appsKeyboard()`, `src/lib/bot/keyboards.ts → serviceKeyboard()`, `src/lib/bot/keyboards.ts → renewalDurationKeyboard()`, `src/lib/bot/keyboards.ts → renewalReviewKeyboard()`, `src/lib/bot/keyboards.ts → settingsKeyboard()`, `src/lib/bot/keyboards.ts → ticketSubjectsKeyboard()`

**Persian:**
```
↩️ بازگشت
```

**English:**
```
↩️ Back
```

#### cancel
**File:** `src/lib/bot/messages.ts` (fa line 169, en line 518)
**Used in:** `src/lib/bot/admin-management.ts → draftSections()`, `src/lib/bot/admin-management.ts → handleAdminsCallback()`, `src/lib/bot/handlers.ts → handlePurchaseCallback()`, `src/lib/bot/handlers.ts → handleRenewalCallback()`, `src/lib/bot/keyboards.ts → customVolumeKeyboard()`, `src/lib/bot/keyboards.ts → renewalDurationKeyboard()`, `src/lib/bot/keyboards.ts → renewalReviewKeyboard()`, `src/lib/bot/keyboards.ts → discountPromptKeyboard()`

**Persian:**
```
❌ لغو
```

**English:**
```
❌ Cancel
```

#### confirm
**File:** `src/lib/bot/messages.ts` (fa line 170, en line 519)
**Used in:** `src/lib/bot/keyboards.ts → renewalReviewKeyboard()`

**Persian:**
```
✅ تأیید
```

**English:**
```
✅ Confirm
```

#### accountTitle
**File:** `src/lib/bot/messages.ts` (fa line 171, en line 520)
**Used in:** `src/lib/bot/handlers.ts → handleMenu()`

**Persian:**
```
👤 <b>پروفایل کاربری</b>
```

**English:**
```
👤 Account
```

#### accountBody
**File:** `src/lib/bot/messages.ts` (fa line 172, en line 521)
**Used in:** `src/lib/bot/handlers.ts → handleMenu()`

**Persian:**
```
(id, joined, activeServices, balance, referrals, status) → 🪪 شناسه کاربری : <code>{escapeHtml(id)}</code>
🗓 تاریخ عضویت : {escapeHtml(joined)}
🟢 وضعیت حساب : {escapeHtml(status)}
💳 موجودی حساب : {escapeHtml(balance)}
📦 سرویس‌های فعال : {formatCount(activeServices, "fa")} عدد
👥 دعوت‌شده‌ها : {formatCount(referrals, "fa")} نفر

💡 برای افزایش موجودی یا تهیه اشتراک، از دکمه‌های زیر استفاده کنید:
```

**English:**
```
(id, joined, activeServices, balance, referrals, status) → Your ApexNet account.

🆔 User ID: {escapeHtml(id)}
📅 Member since: {escapeHtml(joined)}
📦 Active services: {formatCount(activeServices, "en")}
💰 Wallet balance: {escapeHtml(balance)}
🎁 Invited users: {formatCount(referrals, "en")}
🟢 Account status: {escapeHtml(status)}
```

#### languageUpdated
**File:** `src/lib/bot/messages.ts` (fa line 331, en line 672)
**Used in:** `src/lib/bot/handlers.ts → registerBotHandlers()`

**Persian:**
```
🌐 زبان ذخیره شد.
```

**English:**
```
🌐 Language saved.
```

### 3.2 Purchase flow

#### noServers
**File:** `src/lib/bot/messages.ts` (fa line 185, en line 534)
**Used in:** `src/lib/bot/handlers.ts → showPurchaseReview()`, `src/lib/bot/handlers.ts → handlePurchaseCallback()`, `src/lib/bot/handlers.ts → handleRenewalCallback()`

**Persian:**
```
در حال حاضر سرور قابل‌فروشی پیکربندی نشده است.

⚠️ خرید تا زمان فعال‌شدن سرور و تعیین قیمت امکان‌پذیر نیست.
```

**English:**
```
No sale-ready server is configured at the moment.

⚠️ Purchases are unavailable until a server and its pricing are configured.
```

#### chooseServer
**File:** `src/lib/bot/messages.ts` (fa line 187, en line 536)
**Used in:** `src/lib/bot/handlers.ts → startPurchase()`, `src/lib/bot/handlers.ts → handlePurchaseCallback()`

**Persian:**
```
🌍 <b>انتخاب موقعیت</b>

سرور موردنظر خود را انتخاب کنید.

🧭 مرحله: ۱ از ۴  ▰▱▱▱
📍 انتخاب شما: هنوز انتخاب نشده

⚡️ تمامی لوکیشن‌ها فعال، پرسرعت و با تضمین کیفیت ارائه می‌شوند.
```

**English:**
```
🌍 1/4  Choose a location

Select a server.

📍 Selection: not selected

💡 Only real, enabled servers with configured pricing are shown.
```

#### chooseVolume
**File:** `src/lib/bot/messages.ts` (fa line 189, en line 538)
**Used in:** `src/lib/bot/handlers.ts → handlePurchaseCallback()`

**Persian:**
```
(location) → 📦 <b>انتخاب حجم</b>

حجم موردنیاز سرویس خود را انتخاب کنید.

🧭 مرحله: ۲ از ۴  ▰▰▱▱
🌍 موقعیت: {escapeHtml(location)}
📦 حجم: هنوز انتخاب نشده

💡 حجم قابل انتخاب از ۱ تا ۲۰ گیگابایت است، یا حجم دلخواه خود را وارد کنید.
```

**English:**
```
(location) → 📦 2/4  Choose traffic

Select the amount of traffic you need.

🌍 Selected location: {escapeHtml(location)}
📦 Traffic: not selected

💡 Choose between 1 and 20 GB, or enter a custom amount.
```

#### customVolumePrompt
**File:** `src/lib/bot/messages.ts` (fa line 191, en line 540)
**Used in:** `src/lib/bot/handlers.ts → handlePurchaseCallback()`

**Persian:**
```
(location) → ✏️ حجم دلخواه

مقدار حجم موردنظر خود را به گیگابایت ارسال کنید.

🌍 موقعیت انتخاب‌شده : {escapeHtml(location)}
💡 عددی بین ۱ تا ۵۰ گیگابایت وارد کنید، مثل: ۳۵
```

**English:**
```
(location) → ✏️ Custom volume

Send the amount of traffic you need, in GB.

🌍 Selected location : {escapeHtml(location)}
💡 Enter a number between 1 and 50 GB, e.g.: 35
```

#### customVolumeInvalid
**File:** `src/lib/bot/messages.ts` (fa line 193, en line 542)
**Used in:** `src/lib/bot/handlers.ts → handleCustomVolumeText()`

**Persian:**
```
⚠️ مقدار نامعتبر است

حجم باید بین ۱ تا ۵۰ گیگابایت باشد.

💡 دوباره تلاش کنید یا از گزینه‌های آماده استفاده کنید.
```

**English:**
```
⚠️ Invalid amount

Volume must be between 1 and 50 GB.

💡 Try again, or use one of the preset options.
```

#### chooseDuration
**File:** `src/lib/bot/messages.ts` (fa line 195, en line 544)
**Used in:** `src/lib/bot/handlers.ts → handleCustomVolumeText()`, `src/lib/bot/handlers.ts → handlePurchaseCallback()`

**Persian:**
```
(location, volume) → 📅 <b>انتخاب مدت</b>

مدت اعتبار سرویس خود را انتخاب کنید.

🧭 مرحله: ۳ از ۴  ▰▰▰▱
🌍 موقعیت: {escapeHtml(location)}
📦 حجم: {escapeHtml(volume)}
📅 مدت: هنوز انتخاب نشده

⏳ زمان سرویس از لحظه اتصال و اولین استفاده محاسبه خواهد شد.
```

**English:**
```
(location, volume) → 📅 3/4  Choose duration

Select your service duration.

🌍 Location: {escapeHtml(location)}
📦 Traffic: {escapeHtml(volume)}
📅 Duration: not selected

💡 Validity starts when the service is activated.
```

#### review
**File:** `src/lib/bot/messages.ts` (fa line 203, en line 552)
**Used in:** `src/lib/bot/handlers.ts → showPurchaseReview()`

**Persian:**
```
(location, volume, days, amount, balance, ready) → 🧾 <b>سفارش شما</b>

لطفاً سفارش خود را بررسی و تأیید کنید

🧭 مرحله: ۴ از ۴  ▰▰▰▰
🌍 موقعیت سرور: {escapeHtml(location)}
📦 حجم سرویس: {escapeHtml(volume)}
📅 مدت سرویس: {escapeHtml(days)}

💰 مبلغ قابل پرداخت: {escapeHtml(amount)}
💳 موجودی کیف پول: {escapeHtml(balance)}
✅ وضعیت: {ready ? "آماده پرداخت" : "موجودی ناکافی"}

📌 نکات مهم:

• کد تخفیف را قبل از پرداخت ثبت کنید.
• سرویس بلافاصله پس از پرداخت تحویل می‌شود.
```

**English:**
```
(location, volume, days, amount, balance) → 🧾 4/4  Your order

Review the order details.

🌍 Server: {escapeHtml(location)}
📦 Traffic: {escapeHtml(volume)}
📅 Duration: {escapeHtml(days)}
💰 Total: {escapeHtml(amount)}
💳 Wallet balance: {escapeHtml(balance)}

🟢 Status: Ready for payment

💡 After confirmation, the amount is deducted and the service is created on the real server.
```

#### insufficient
**File:** `src/lib/bot/messages.ts` (fa line 212, en line 554)
**Used in:** `src/lib/bot/handlers.ts → handlePurchaseCallback()`, `src/lib/bot/handlers.ts → handleRenewalCallback()`

**Persian:**
```
(amount, balance, gap) → 💳 موجودی کافی نیست

موجودی کیف پول برای این سفارش کافی نیست.

💰 مبلغ موردنیاز : {amount}
💳 موجودی فعلی : {balance}
📉 کمبود موجودی : {gap}

⚠️ درگاه پرداخت هنوز پیکربندی نشده است.
```

**English:**
```
(amount, balance, gap) → 💳 Insufficient balance

Your wallet does not cover this order.

💰 Required: {amount}
💳 Current balance: {balance}
📉 Shortfall: {gap}

⚠️ A payment provider is not configured yet.
```

#### paymentUnavailable
**File:** `src/lib/bot/messages.ts` (fa line 214, en line 556)
**Used in:** _not referenced outside messages.ts_

**Persian:**
```
💳 افزایش موجودی

⚠️ درگاه پرداخت پیکربندی نشده است؛ در حال حاضر امکان ثبت یا تأیید واریز وجود ندارد.

برای جلوگیری از ثبت پرداخت جعلی، تا اتصال درگاه هیچ مبلغی به کیف پول افزوده نمی‌شود.
```

**English:**
```
💳 Add funds

⚠️ No payment provider is configured. Deposits cannot be created or verified yet.

No funds will be added until a real payment provider is connected.
```

#### provisioning
**File:** `src/lib/bot/messages.ts` (fa line 216, en line 558)
**Used in:** `src/lib/bot/handlers.ts → handlePurchaseCallback()`, `src/lib/bot/handlers.ts → handleRenewalCallback()`

**Persian:**
```
⚙️ در حال ایجاد سرویس

درخواست شما در حال پردازش است.

🔐 بررسی موجودی : انجام شد
💳 رزرو مبلغ : انجام شد
🌐 اتصال به سرور : در حال بررسی
⚙️ ایجاد سرویس : در حال انجام
```

**English:**
```
⚙️ Creating your service

Your request is being processed.

🔐 Balance check: complete
💳 Funds reserved: complete
🌐 Server connection: checking
⚙️ Provisioning: in progress
```

#### provisioningFailed
**File:** `src/lib/bot/messages.ts` (fa line 218, en line 560)
**Used in:** `src/lib/bot/handlers.ts → handlePurchaseCallback()`

**Persian:**
```
⚠️ ساخت سرویس انجام نشد

سرور نتوانست سرویس را ایجاد کند. مبلغ رزروشده به کیف پول شما بازگردانده شد؛ هیچ سرویس فعالی ثبت نشده است.
```

**English:**
```
⚠️ Service creation failed

The server could not create your service. The reserved amount has been returned to your wallet; no active service was recorded.
```

#### purchaseSucceeded
**File:** `src/lib/bot/messages.ts` (fa line 220, en line 562)
**Used in:** `src/lib/bot/handlers.ts → handlePurchaseCallback()`

**Persian:**
```
(location, volume, days, amount, code) → 🎉 خرید سرویس با موفقیت انجام شد

🆔 شناسه سرویس: {code}
🌍 موقعیت سرور: {location}
📦 حجم سرویس: {volume}
💰 مبلغ پرداختی: {amount}
📅 مدت اعتبار: {days}
🟢 وضعیت سرویس: فعال

🎊 سرویس شما آماده استفاده است. برای اتصال، کانفیگ سرویس خود را دریافت کنید.
```

**English:**
```
(location, volume, days, amount, code) → 🎉 Purchase complete

🆔 Service ID: {code}
🌍 Server: {location}
📦 Traffic: {volume}
💰 Paid: {amount}
📅 Duration: {days}
🟢 Status: Active

🎉 Your service is ready to use.
```

#### reviewWithDiscount
**File:** `src/lib/bot/messages.ts` (fa line 228, en line 570)
**Used in:** `src/lib/bot/handlers.ts → showPurchaseReview()`

**Persian:**
```
(location, volume, days, baseAmount, discountCode, discountAmount, finalAmount, balance, ready) → 🧾 <b>سفارش شما</b>

لطفاً سفارش خود را بررسی و تأیید کنید

🧭 مرحله: ۴ از ۴  ▰▰▰▰
🌍 موقعیت سرور: {escapeHtml(location)}
📦 حجم سرویس: {escapeHtml(volume)}
📅 مدت سرویس: {escapeHtml(days)}

🏷 مبلغ اصلی: {escapeHtml(baseAmount)}
🎟 کد تخفیف: {escapeHtml(discountCode)} ✅
🔻 میزان تخفیف: {escapeHtml(discountAmount)}

💰 مبلغ قابل پرداخت: {escapeHtml(finalAmount)}
💳 موجودی کیف پول: {escapeHtml(balance)}
✅ وضعیت: {ready ? "آماده پرداخت" : "موجودی ناکافی"}

📌 نکات مهم:

• برای حذف کد تخفیف از دکمه زیر استفاده کنید.
• سرویس بلافاصله پس از پرداخت تحویل می‌شود.
```

**English:**
```
(location, volume, days, baseAmount, discountCode, discountAmount, finalAmount, balance) → 🧾 4/4  Your order

Review the order details.

🌍 Server: {escapeHtml(location)}
📦 Traffic: {escapeHtml(volume)}
📅 Duration: {escapeHtml(days)}

💰 Base amount: {escapeHtml(baseAmount)}
🏷️ Discount code: {escapeHtml(discountCode)}
📉 Discount: {escapeHtml(discountAmount)}
✅ Final amount: {escapeHtml(finalAmount)}

💳 Wallet balance: {escapeHtml(balance)}
🟢 Status: Ready for payment

💡 To remove the code, use the button below.
```

#### reviewDiscountHint
**File:** `src/lib/bot/messages.ts` (fa line 251, en line 592)
**Used in:** `src/lib/bot/handlers.ts → showRenewalReview()`

**Persian:**
```


💡 در صورت داشتن کد تخفیف، پیش از پرداخت آن را اعمال کنید.
```

**English:**
```


💡 Have a discount code? Apply it before paying.
```

#### orderTypePurchase
**File:** `src/lib/bot/messages.ts` (fa line 269, en line 610)
**Used in:** `src/lib/bot/handlers.ts → discountErrorText()`

**Persian:**
```
خرید جدید
```

**English:**
```
new purchases
```

#### orderTypeRenewal
**File:** `src/lib/bot/messages.ts` (fa line 270, en line 611)
**Used in:** `src/lib/bot/handlers.ts → discountErrorText()`

**Persian:**
```
تمدید سرویس
```

**English:**
```
renewals
```

#### purchaseSucceededWithDiscount
**File:** `src/lib/bot/messages.ts` (fa line 271, en line 612)
**Used in:** `src/lib/bot/handlers.ts → handlePurchaseCallback()`

**Persian:**
```
(location, volume, days, baseAmount, discountCode, finalAmount, code) → 🎉 خرید سرویس با موفقیت انجام شد

🆔 شناسه سرویس: {code}
🌍 موقعیت سرور: {location}
📦 حجم سرویس: {volume}
📅 مدت اعتبار: {days}

💰 مبلغ اولیه: {baseAmount}
🏷️ کد تخفیف: {discountCode}
✅ مبلغ پرداختی: {finalAmount}

🟢 وضعیت سرویس: فعال

🎊 سرویس شما آماده استفاده است. برای اتصال، کانفیگ سرویس خود را دریافت کنید.
```

**English:**
```
(location, volume, days, baseAmount, discountCode, finalAmount, code) → 🎉 Purchase complete

🆔 Service ID: {code}
🌍 Server: {location}
📦 Traffic: {volume}
📅 Duration: {days}

💰 Base amount: {baseAmount}
🏷️ Discount code: {discountCode}
✅ Paid: {finalAmount}

🟢 Status: Active

🎉 Your service is ready to use.
```

#### buyUnavailable
**File:** `src/lib/bot/messages.ts` (fa line 314, en line 655)
**Used in:** `src/lib/bot/handlers.ts → startPurchase()`, `src/lib/bot/handlers.ts → handlePurchaseCallback()`

**Persian:**
```
🛒 <b>خرید سرویس</b>

⚠️ در حال حاضر سرویس فعالی برای فروش موجود نیست.

💡 لطفاً دقایقی دیگر مجدداً تلاش کنید یا با پشتیبانی در ارتباط باشید.
```

**English:**
```
🛒 <b>Buy service</b>

No service is available for sale at the moment

💡 Please try again in a few minutes or contact support
```

#### buyStillUnavailable
**File:** `src/lib/bot/messages.ts` (fa line 316, en line 657)
**Used in:** `src/lib/bot/handlers.ts → handlePurchaseCallback()`

**Persian:**
```
هنوز سرویس فعالی موجود نشده است ⏳
```

**English:**
```
No service is available yet ⏳
```

### 3.3 My services

#### usageAlerts
**File:** `src/lib/bot/messages.ts` (fa line 99, en line 451)
**Used in:** `src/lib/bot/handlers.ts → registerBotHandlers()`, `src/lib/bot/sched-pure.ts → userAlertKeyboard()`, `src/lib/bot/sched-pure.ts → userAlertMessage()`, `src/lib/bot/sched-pure.ts → mutedMessage()`, `src/lib/bot/sched-pure.ts → unmutedText()`

**Persian:**
```
{{ title: "⏰ <b>یادآوری انقضای سرویس</b>", hi: "سلام 👋", service: "📦 سرویس", expires: "📅 انقضا", timeLeft: "⏳ زمان باقی‌مانده", remaining: "📥 حجم باقی‌مانده", used: "📈 حجم مصرف‌شده", renew: "♻️ تمدید سرویس", usage: "📊 مشاهده مصرف", off: "🔕 خاموش کردن هشدار", offToast: "هشدارها خاموش شد 🔕. از تنظیمات می‌توانید دوباره روشن کنید.", notFound: "سرویس پیدا نشد.", testToast: "این پیام آزمایشی است و دکمه‌ها غیرفعال‌اند.", V1: { sentence: "حجم سرویس شما رو به پایان است.", tip: "با تمدید زودهنگام یا خرید حجم اضافه، از قطع شدن سرویس جلوگیری کنید.", }, V2: { sentence: "حجم سرویس شما به پایان رسید.", tip: "برای ادامه‌ی استفاده، سرویس را تمدید کنید یا حجم اضافه بگیرید.", }, D1: { sentence: "مهلت سرویس شما رو به پایان است.", tip: "با تمدید زودهنگام، از قطع شدن سرویس جلوگیری کنید.", }, D2: { sentence: "مهلت سرویس شما به پایان رسید.", tip: "برای ادامه‌ی استفاده، سرویس را تمدید کنید.", }, on: "🔔 روشن کردن هشدار", mutedTitle: "🔕 <b>هشدار خاموش شد</b>", mutedBody: (code: string) => `دیگر برای سرویس ${code} هشدار حجم و انقضا ارسال نمی‌شود.`, unmuted: "🔔 هشدار دوباره روشن شد.", }}
```

**English:**
```
{{ title: "⏰ <b>Service Expiry Reminder</b>", hi: "Hi 👋", service: "📦 Service", expires: "📅 Expires", timeLeft: "⏳ Time left", remaining: "📥 Remaining", used: "📈 Used", renew: "♻️ Renew Service", usage: "📊 View Usage", off: "🔕 Turn Off Alerts", offToast: "Alerts turned off 🔕. You can turn them on in Settings.", notFound: "Service not found", testToast: "This is a test message. Its buttons are disabled.", V1: { sentence: "Your data is almost used up.", tip: "Renew early or add more data to avoid interruption.", }, V2: { sentence: "Your data has run out.", tip: "Renew or add more data to continue using your service.", }, D1: { sentence: "Your service is about to expire.", tip: "Renew early to avoid service interruption.", }, D2: { sentence: "Your service has expired.", tip: "Renew your service to continue using it." }, on: "🔔 Turn On Alerts", mutedTitle: "🔕 <b>Alerts turned off</b>", mutedBody: (code: string) => `Data and expiry alerts for service ${code} will no longer be sent.`, unmuted: "🔔 Alerts turned on again.", }}
```

#### servicesTitle
**File:** `src/lib/bot/messages.ts` (fa line 181, en line 530)
**Used in:** `src/lib/bot/handlers.ts → renderServices()`

**Persian:**
```
<b>📦 سرویس‌های من</b>
```

**English:**
```
<b>📦 My services</b>
```

#### servicesBody
**File:** `src/lib/bot/messages.ts` (fa line 182, en line 531)
**Used in:** `src/lib/bot/handlers.ts → renderServices()`

**Persian:**
```
() → برای مشاهده جزئیات روی یکی از سرویس‌ها کلیک کنید:
```

**English:**
```
() → Tap one of your services to view its details:
```

#### noServices
**File:** `src/lib/bot/messages.ts` (fa line 183, en line 532)
**Used in:** `src/lib/bot/handlers.ts → renderServices()`

**Persian:**
```
⚠️ در حال حاضر هیچ سرویس فعالی برای حساب شما ثبت نشده است.

💡 برای شروع، می‌توانید اولین اشتراک خود را خریداری کرده و بلافاصله متصل شوید.
```

**English:**
```
No services are registered to your account yet.

💡 Buy your first service to get started.
```

#### serviceDetails
**File:** `src/lib/bot/messages.ts` (fa line 332, en line 673)
**Used in:** `src/lib/bot/handlers.ts → showServiceDetails()`

**Persian:**
```
(location, volume, used, remaining, usageProgress, expires, daysRemaining, status, code) → 🔐 جزئیات سرویس

اطلاعات سرویس ApexNet شما.

🆔 شناسه سرویس : {code}
🌍 موقعیت سرور : {location}
📦 حجم کل : {volume}
📊 حجم مصرف‌شده : {used}
📉 حجم باقی‌مانده : {remaining}
{usageProgress}

📅 تاریخ انقضا : {expires}
⏳ مدت باقی‌مانده : {daysRemaining}
🟢 وضعیت : {status}

💡 کانفیگ یا تمدید سرویس را از دکمه‌های زیر انتخاب کنید.
```

**English:**
```
(location, volume, used, remaining, usageProgress, expires, daysRemaining, status, code) → 🔐 Service details

Your ApexNet service information.

🆔 Service ID: {code}
🌍 Server: {location}
📦 Total traffic: {volume}
📊 Used: {used}
📉 Remaining: {remaining}
{usageProgress}

📅 Expires: {expires}
⏳ Time left: {daysRemaining}
🟢 Status: {status}
```

#### configUnavailable
**File:** `src/lib/bot/messages.ts` (fa line 344, en line 685)
**Used in:** `src/lib/bot/handlers.ts → registerBotHandlers()`

**Persian:**
```
⚠️ کانفیگ واقعی برای این سرویس در دسترس نیست. وضعیت سرور بررسی نشده یا کانفیگ در پایگاه داده ثبت نشده است.
```

**English:**
```
⚠️ A real configuration is not available for this service. The server has not been verified or no configuration is stored.
```

#### qrCaption
**File:** `src/lib/bot/messages.ts` (fa line 346, en line 687)
**Used in:** _not referenced outside messages.ts_

**Persian:**
```
📱 کد QR از کانفیگ واقعی سرویس ساخته شده است.
```

**English:**
```
📱 This QR code was generated from the service's real configuration.
```

### 3.4 Renewal flow

#### renewChooseDuration
**File:** `src/lib/bot/messages.ts` (fa line 197, en line 546)
**Used in:** `src/lib/bot/handlers.ts → handleRenewalCallback()`, `src/lib/bot/handlers.ts → registerBotHandlers()`

**Persian:**
```
(location, volume, expires) → 🔄 تمدید سرویس

مدت جدید سرویس خود را انتخاب کنید.

🌍 موقعیت سرور : {location}
📦 حجم سرویس : {volume}
📅 اعتبار فعلی تا : {expires}
```

**English:**
```
(location, volume, expires) → 🔄 Renew service

Choose the additional service duration.

🌍 Server: {location}
📦 Traffic: {volume}
📅 Current expiry: {expires}
```

#### renewReview
**File:** `src/lib/bot/messages.ts` (fa line 199, en line 548)
**Used in:** `src/lib/bot/handlers.ts → showRenewalReview()`

**Persian:**
```
(location, volume, days, amount, balance) → 🧾 تأیید تمدید

اطلاعات تمدید را بررسی کنید.

🌍 سرور : {location}
📦 حجم : {volume}
📅 مدت تمدید : {days}
💰 مبلغ : {amount}
💳 موجودی : {balance}

🟢 وضعیت : آماده پرداخت
```

**English:**
```
(location, volume, days, amount, balance) → 🧾 Confirm renewal

Review the renewal details.

🌍 Server: {location}
📦 Traffic: {volume}
📅 Additional duration: {days}
💰 Amount: {amount}
💳 Wallet balance: {balance}

🟢 Status: Ready for payment
```

#### renewalSucceeded
**File:** `src/lib/bot/messages.ts` (fa line 201, en line 550)
**Used in:** `src/lib/bot/handlers.ts → renewalSuccessText()`

**Persian:**
```
(location, days, expires, amount) → ✅ تمدید سرویس انجام شد

🌍 سرور : {location}
📅 مدت افزوده‌شده : {days}
📅 اعتبار جدید تا : {expires}
💰 مبلغ پرداختی : {amount}
🟢 وضعیت : فعال
```

**English:**
```
(location, days, expires, amount) → ✅ Service renewed

🌍 Server: {location}
📅 Added duration: {days}
📅 New expiry: {expires}
💰 Paid: {amount}
🟢 Status: Active
```

#### renewReviewWithDiscount
**File:** `src/lib/bot/messages.ts` (fa line 240, en line 581)
**Used in:** `src/lib/bot/handlers.ts → showRenewalReview()`

**Persian:**
```
(location, volume, days, baseAmount, discountCode, discountAmount, finalAmount, balance) → 🧾 تأیید تمدید

اطلاعات تمدید را بررسی کنید.

🌍 سرور : {location}
📦 حجم : {volume}
📅 مدت تمدید : {days}

💰 مبلغ اولیه : {baseAmount}
🏷️ کد تخفیف : {discountCode}
📉 میزان تخفیف : {discountAmount}
✅ مبلغ نهایی : {finalAmount}

💳 موجودی : {balance}
🟢 وضعیت : آماده پرداخت

💡 برای حذف کد، دوباره از دکمه زیر استفاده کنید.
```

**English:**
```
(location, volume, days, baseAmount, discountCode, discountAmount, finalAmount, balance) → 🧾 Confirm renewal

Review the renewal details.

🌍 Server: {location}
📦 Traffic: {volume}
📅 Additional duration: {days}

💰 Base amount: {baseAmount}
🏷️ Discount code: {discountCode}
📉 Discount: {discountAmount}
✅ Final amount: {finalAmount}

💳 Wallet balance: {balance}
🟢 Status: Ready for payment

💡 To remove the code, use the button below.
```

#### renewalSucceededWithDiscount
**File:** `src/lib/bot/messages.ts` (fa line 281, en line 622)
**Used in:** `src/lib/bot/handlers.ts → renewalSuccessText()`

**Persian:**
```
(location, days, expires, baseAmount, discountCode, finalAmount) → ✅ تمدید سرویس انجام شد

🌍 سرور : {location}
📅 مدت افزوده‌شده : {days}
📅 اعتبار جدید تا : {expires}

💰 مبلغ اولیه : {baseAmount}
🏷️ کد تخفیف : {discountCode}
✅ مبلغ پرداختی : {finalAmount}

🟢 وضعیت : فعال
```

**English:**
```
(location, days, expires, baseAmount, discountCode, finalAmount) → ✅ Service renewed

🌍 Server: {location}
📅 Added duration: {days}
📅 New expiry: {expires}

💰 Base amount: {baseAmount}
🏷️ Discount code: {discountCode}
✅ Paid: {finalAmount}

🟢 Status: Active
```

### 3.5 Referral / invite friends

#### referralRewardAvailable
**File:** `src/lib/bot/messages.ts` (fa line 296, en line 637)
**Used in:** _not referenced outside messages.ts_

**Persian:**
```
(amount) → 🎉 تبریک! یکی از دوستان شما خرید کرد

یکی از افرادی که با لینک شما به ApexNet پیوست، اولین خرید خود را انجام داد.

💵 پاداش شما : {escapeHtml(amount)}

💡 برای افزودن این مبلغ به کیف پول خود، روی دکمه زیر بزنید.
```

**English:**
```
(amount) → 🎉 Your friend made a purchase!

A friend who joined ApexNet through your link completed their first purchase.

💵 Your reward: {escapeHtml(amount)}

💡 Tap below to add this reward to your wallet.
```

#### referralRewardClaimed
**File:** `src/lib/bot/messages.ts` (fa line 298, en line 639)
**Used in:** `src/lib/bot/referrals.ts → handleReferralCallback()`

**Persian:**
```
(amount, balance) → ✅ پاداش شما اضافه شد

💵 مبلغ پاداش : {escapeHtml(amount)}
💳 موجودی جدید : {escapeHtml(balance)}

🎁 با دعوت از دوستان بیشتر، پاداش بیشتری دریافت کنید.
```

**English:**
```
(amount, balance) → ✅ Reward added

💵 Reward: {escapeHtml(amount)}
💳 New balance: {escapeHtml(balance)}

🎁 Invite more friends to earn more rewards.
```

#### referralJoinRewarded
**File:** `src/lib/bot/messages.ts` (fa line 300, en line 641)
**Used in:** `src/lib/bot/referrals.ts → notifyReferralJoinReward()`

**Persian:**
```
(amount, balance) → 🎉 <b>تبریک! پاداش دعوت شما رسید</b>

یکی از دوستانتان با لینک شما عضو شد. 🥳

💵 پاداش: {escapeHtml(amount)}
💳 موجودی جدید: {escapeHtml(balance)}

🚀 هر دوستی که دعوت کنید = {escapeHtml(amount)} هدیه!
🔥 هر چه دعوت بیشتر، پاداش 😎 بیشتر!

👇 همین الان لینکتان را برای دوستان بفرستید.
```

**English:**
```
(amount, balance) → 🎉 <b>Referral reward</b>

A friend joined through your link.

💵 Reward: {escapeHtml(amount)}
💳 New balance: {escapeHtml(balance)}

🎁 Invite more friends to earn more rewards.
```

#### referralRewardAlreadyClaimed
**File:** `src/lib/bot/messages.ts` (fa line 302, en line 643)
**Used in:** `src/lib/bot/referrals.ts → handleReferralCallback()`

**Persian:**
```
⚠️ این پاداش قبلاً دریافت شده است

هر پاداش فقط یک‌بار قابل دریافت است.
```

**English:**
```
⚠️ This reward has already been claimed

Each reward can only be claimed once.
```

#### referralRewardDisabled
**File:** `src/lib/bot/messages.ts` (fa line 304, en line 645)
**Used in:** `src/lib/bot/referrals.ts → handleReferralCallback()`

**Persian:**
```
⚠️ در حال حاضر برنامهٔ پاداش دعوت غیرفعال است

💡 لطفاً بعداً دوباره تلاش کنید یا با پشتیبانی تماس بگیرید.
```

**English:**
```
⚠️ Referral rewards are currently disabled

💡 Please try again later or contact support.
```

#### referralTitle
**File:** `src/lib/bot/messages.ts` (fa line 306, en line 647)
**Used in:** `src/lib/bot/handlers.ts → handleMenu()`

**Persian:**
```
🎁 دعوت دوستان
```

**English:**
```
🎁 Invite friends
```

#### referralBody
**File:** `src/lib/bot/messages.ts` (fa line 307, en line 648)
**Used in:** `src/lib/bot/handlers.ts → handleMenu()`

**Persian:**
```
(count, link, enabled) → دوستان خود را به ApexNet دعوت کنید.

🔗 لینک دعوت شما :
{link}
👥 تعداد دعوت‌شده‌ها : {count}

💡 {enabled ? "پس از عضویت دوستتان، پاداش بلافاصله به کیف پولتان اضافه می‌شود." : "لینک شما فعال است و دعوت‌ها شمارش می‌شوند؛ برنامهٔ پاداش غیرفعال است."}
```

**English:**
```
(count, link, enabled) → Invite friends to ApexNet.

🔗 Your invite link:
{link}
👥 Referred users: {count}

💡 {enabled ? "Your reward is added to your wallet as soon as your friend joins." : "Invites are tracked; the reward program is currently disabled."}
```

### 3.6 Support tickets

#### supportTitle
**File:** `src/lib/bot/messages.ts` (fa line 317, en line 658)
**Used in:** _not referenced outside messages.ts_

**Persian:**
```
🎫 <b>مرکز پشتیبانی</b>
```

**English:**
```
💬 Support
```

#### supportBody
**File:** `src/lib/bot/messages.ts` (fa line 318, en line 659)
**Used in:** _not referenced outside messages.ts_

**Persian:**
```
(openTickets) → در فرآیند خرید، فعال‌سازی یا اتصال سؤالی دارید؟ در کنارتان هستیم.

📨 درخواست‌های فعال : {formatCount(openTickets, "fa")}
🟢 وضعیت پاسخگویی : آنلاین

💡 نوع مشکل را از گزینه‌های زیر انتخاب کنید و شرح آن را بنویسید.
```

**English:**
```
(openTickets) → If you have trouble buying, connecting, or using a service, submit a request.

🎫 Open requests: {openTickets}
🟢 Status: request submission is available

💡 Describe the issue clearly for faster review.
```

#### ticketPrompt
**File:** `src/lib/bot/messages.ts` (fa line 320, en line 661)
**Used in:** _not referenced outside messages.ts_

**Persian:**
```
📝 توضیح مشکل

لطفاً مشکل خود را کامل شرح دهید. پیام بعدی شما به‌عنوان درخواست پشتیبانی ثبت می‌شود.
```

**English:**
```
📝 Describe the issue

Please explain the issue in detail. Your next message will be submitted as a support ticket.
```

#### ticketSaved
**File:** `src/lib/bot/messages.ts` (fa line 322, en line 663)
**Used in:** _not referenced outside messages.ts_

**Persian:**
```
(id) → ✅ درخواست پشتیبانی ثبت شد

🆔 شناسه درخواست : {id}
🟢 وضعیت : در انتظار بررسی
```

**English:**
```
(id) → ✅ Support request submitted

🆔 Ticket ID: {id}
🟢 Status: Open
```

#### ticketsTitle
**File:** `src/lib/bot/messages.ts` (fa line 324, en line 665)
**Used in:** _not referenced outside messages.ts_

**Persian:**
```
🎫 درخواست‌های پشتیبانی
```

**English:**
```
🎫 Support requests
```

### 3.7 Wallet / transactions

#### walletTitle
**File:** `src/lib/bot/messages.ts` (fa line 290, en line 631)
**Used in:** `src/lib/bot/handlers.ts → renderWallet()`

**Persian:**
```
💳 کیف پول
```

**English:**
```
💳 Wallet
```

#### walletBody
**File:** `src/lib/bot/messages.ts` (fa line 291, en line 632)
**Used in:** `src/lib/bot/handlers.ts → renderWallet()`

**Persian:**
```
(balance, referralRewards, transactions, purchases) → مدیریت موجودی و تراکنش‌های حساب شما :

💰 موجودی فعلی : {balance}
🎁 پاداش دعوت‌ها : {referralRewards}
🧾 تراکنش‌ها : {formatCount(transactions, "fa")} عدد
🛒 خرید سرویس : {formatCount(purchases, "fa")} عدد

💡 از موجودی کیف پول می‌توانید برای تمدید و خرید فوری اشتراک استفاده کنید.
```

**English:**
```
(balance, referralRewards, transactions, purchases) → Manage your balance and transaction history:

💰 Current balance: {balance}
🎁 Referral rewards: {referralRewards}
🧾 Transactions: {formatCount(transactions, "en")}
🛒 Services bought: {formatCount(purchases, "en")}

💡 Use your wallet balance to renew or buy a subscription instantly.
```

#### transactionsTitle
**File:** `src/lib/bot/messages.ts` (fa line 293, en line 634)
**Used in:** `src/lib/bot/handlers.ts → registerBotHandlers()`

**Persian:**
```
📜 تراکنش‌های کیف پول
```

**English:**
```
📜 Wallet transactions
```

#### transactionLine
**File:** `src/lib/bot/messages.ts` (fa line 294, en line 635)
**Used in:** `src/lib/bot/handlers.ts → registerBotHandlers()`

**Persian:**
```
(type, amount, date) → 💳 {type} : {amount}
📅 تاریخ : {date}
```

**English:**
```
(type, amount, date) → 💳 {type}: {amount}
📅 Date: {date}
```

### 3.8 Settings / language

#### settingsTitle
**File:** `src/lib/bot/messages.ts` (fa line 326, en line 667)
**Used in:** `src/lib/bot/handlers.ts → handleMenu()`, `src/lib/bot/handlers.ts → registerBotHandlers()`

**Persian:**
```
⚙️ <b>تنظیمات حساب</b>
```

**English:**
```
⚙️ <b>Account Settings</b>
```

#### settingsBody
**File:** `src/lib/bot/messages.ts` (fa line 327, en line 668)
**Used in:** `src/lib/bot/handlers.ts → handleMenu()`, `src/lib/bot/handlers.ts → registerBotHandlers()`

**Persian:**
```
(language, service, payment, expiry) → تنظیمات حساب خود را مدیریت کنید.

🌐 زبان : {language}
🔔 اعلان سرویس : {service}
💳 اعلان پرداخت : {payment}
📅 اعلان انقضا : {expiry}

💡 اعلان انقضا شامل هشدار حجم و مهلت سرویس شما می‌شود.
```

**English:**
```
(language, service, payment, expiry) → Manage your account settings.

🌐 Language: {language}
🔔 Service alerts: {service}
💳 Payment alerts: {payment}
📅 Expiry alerts: {expiry}

💡 Expiry notifications include your service’s data and time alerts.
```

#### notificationOn
**File:** `src/lib/bot/messages.ts` (fa line 329, en line 670)
**Used in:** `src/lib/bot/handlers.ts → handleMenu()`, `src/lib/bot/handlers.ts → registerBotHandlers()`

**Persian:**
```
فعال
```

**English:**
```
On
```

#### notificationOff
**File:** `src/lib/bot/messages.ts` (fa line 330, en line 671)
**Used in:** `src/lib/bot/handlers.ts → handleMenu()`, `src/lib/bot/handlers.ts → registerBotHandlers()`

**Persian:**
```
خاموش
```

**English:**
```
Off
```

### 3.9 Discount codes (user side)

#### discountPromptTitle
**File:** `src/lib/bot/messages.ts` (fa line 252, en line 593)
**Used in:** `src/lib/bot/handlers.ts → handleDiscountCallback()`

**Persian:**
```
🏷️ اعمال کد تخفیف

کد تخفیف خود را ارسال کنید.

💡 کد به‌صورت حروف بزرگ و بدون فاصله وارد می‌شود، مثل APEX20.
```

**English:**
```
🏷️ Apply discount code

Send your discount code.

💡 Codes are uppercase without spaces, e.g. APEX20.
```

#### discountApplied
**File:** `src/lib/bot/messages.ts` (fa line 254, en line 595)
**Used in:** `src/lib/bot/handlers.ts → handleDiscountText()`

**Persian:**
```
(code, percentOrAmount, finalAmount) → ✅ <b>کد تخفیف اعمال شد</b>

🏷️ کد: <code>{escapeHtml(code)}</code>
💰 تخفیف: <b>{escapeHtml(percentOrAmount)}</b>
💳 مبلغ قابل پرداخت: <b>{escapeHtml(finalAmount)}</b>
```

**English:**
```
(code, percentOrAmount, finalAmount) → 🎉 Discount applied

🏷️ Code: {escapeHtml(code)}
📉 Discount: {escapeHtml(percentOrAmount)}
✅ Final amount: {escapeHtml(finalAmount)}

Your order was updated; you can continue.
```

#### discountRemoved
**File:** `src/lib/bot/messages.ts` (fa line 256, en line 597)
**Used in:** `src/lib/bot/handlers.ts → handleDiscountCallback()`

**Persian:**
```
🗑️ کد تخفیف حذف شد

مبلغ سفارش به حالت اولیه بازگشت.
```

**English:**
```
🗑️ Discount code removed

The order amount was restored.
```

#### discountErrorNotFound
**File:** `src/lib/bot/messages.ts` (fa line 257, en line 598)
**Used in:** `src/lib/bot/handlers.ts → discountErrorText()`

**Persian:**
```
⚠️ این کد تخفیف نامعتبر، منقضی‌شده یا تمام‌شده است.
```

**English:**
```
⚠️ Invalid discount code

This code was not found or has expired.

💡 Check the code or continue without one.
```

#### discountErrorDisabled
**File:** `src/lib/bot/messages.ts` (fa line 258, en line 600)
**Used in:** `src/lib/bot/handlers.ts → discountErrorText()`

**Persian:**
```
⚠️ این کد در حال حاضر غیرفعال است

💡 لطفاً از پشتیبانی دربارهٔ اعتبار این کد بپرسید.
```

**English:**
```
⚠️ This code is currently disabled

💡 Ask support about this code.
```

#### discountErrorExpired
**File:** `src/lib/bot/messages.ts` (fa line 260, en line 601)
**Used in:** `src/lib/bot/handlers.ts → discountErrorText()`

**Persian:**
```
⚠️ این کد منقضی شده است

💡 برای کدهای فعال به کانال ما سر بزنید.
```

**English:**
```
⚠️ This code has expired

💡 Check our channel for active codes.
```

#### discountErrorNotStarted
**File:** `src/lib/bot/messages.ts` (fa line 261, en line 602)
**Used in:** `src/lib/bot/handlers.ts → discountErrorText()`

**Persian:**
```
⚠️ این کد هنوز فعال نشده است

💡 لطفاً نزدیک به تاریخ شروع دوباره تلاش کنید.
```

**English:**
```
⚠️ This code is not active yet

💡 Try again closer to its start date.
```

#### discountErrorUsageLimit
**File:** `src/lib/bot/messages.ts` (fa line 263, en line 604)
**Used in:** `src/lib/bot/handlers.ts → discountErrorText()`

**Persian:**
```
⚠️ این کد قابل استفاده نیست

🔢 سقف استفاده از این کد تکمیل شده است.
```

**English:**
```
⚠️ This code can't be used

🔢 Its usage limit has been reached.
```

#### discountErrorUserLimit
**File:** `src/lib/bot/messages.ts` (fa line 264, en line 605)
**Used in:** `src/lib/bot/handlers.ts → discountErrorText()`

**Persian:**
```
⚠️ شما قبلاً از این کد استفاده کرده‌اید

💡 هر کاربر فقط می‌تواند بار مشخصی از این کد استفاده کند.
```

**English:**
```
⚠️ You've already used this code

💡 Each user can use it a limited number of times.
```

#### discountErrorMinOrder
**File:** `src/lib/bot/messages.ts` (fa line 266, en line 607)
**Used in:** `src/lib/bot/handlers.ts → discountErrorText()`

**Persian:**
```
(minAmount, orderAmount) → ⚠️ حداقل مبلغ سفارش رعایت نشده است

این کد فقط برای سفارش‌های بالای {minAmount} معتبر است.

💰 مبلغ سفارش شما : {orderAmount}
```

**English:**
```
(minAmount, orderAmount) → ⚠️ Minimum order not met

This code is only valid for orders above {minAmount}.

💰 Your order: {orderAmount}
```

#### discountErrorWrongOrderType
**File:** `src/lib/bot/messages.ts` (fa line 268, en line 609)
**Used in:** `src/lib/bot/handlers.ts → discountErrorText()`

**Persian:**
```
(type) → ⚠️ این کد فقط برای {type} قابل استفاده است
```

**English:**
```
(type) → ⚠️ This code is only valid for {type}
```

### 3.10 Guide

#### guideTitle
**File:** `src/lib/bot/messages.ts` (fa line 309, en line 650)
**Used in:** `src/lib/bot/handlers.ts → handleMenu()`

**Persian:**
```
📱 <b>راهنمای اتصال</b>
```

**English:**
```
📱 <b>Connection guide</b>
```

#### guideBody
**File:** `src/lib/bot/messages.ts` (fa line 310, en line 651)
**Used in:** `src/lib/bot/handlers.ts → handleMenu()`

**Persian:**
```
برای اتصال سریع و آسان، ۳ مرحله زیر را انجام دهید:

📲 ۱. برنامه موردنظر خود را متناسب با سیستم‌عامل نصب کنید.

🔑 ۲. لینک یا بارکد اختصاصی را از بخش «سرویس‌های من» کپی و در برنامه وارد کنید.

⚡ ۳. دکمه اتصال را بزنید و از اینترنت آزاد لذت ببرید.

💡 نکته: در صورت بروز مشکل در اتصال، با پشتیبانی در ارتباط باشید.
```

**English:**
```
To connect quickly and easily, follow these 3 steps:

📲 1. Install the app that matches your operating system.

🔑 2. Copy your personal link or QR code from “My services” and add it to the app.

⚡ 3. Tap connect and enjoy open internet.

💡 Tip: if you have trouble connecting, contact support.
```

### 3.11 Errors, edge cases & other messages

#### trialIntro
**File:** `src/lib/bot/messages.ts` (fa line 150, en line 499)
**Used in:** `src/lib/bot/handlers.ts → showTrialIntro()`

**Persian:**
```
(volume, duration) → 🧪 <b>تست رایگان ApexNet</b>

⚡ قبل از خرید اشتراک، سرعت و کیفیت سرویس‌های ما را با خیال راحت تست کنید!

📦 حجم هدیه: {escapeHtml(volume || "—")}
⏳ مدت اعتبار: {escapeHtml(duration || "—")}

👇 برای ادامه و ساخت سرویس آزمایشی، روی دکمه تایید کلیک کنید:
```

**English:**
```
(volume, duration) → 🧪 <b>ApexNet free trial</b>

⚡ Before buying, test the speed and quality of our services with peace of mind!

📦 Gift volume: {escapeHtml(volume)}
⏳ Valid for: {escapeHtml(duration)}

👇 To continue and create your trial service, tap confirm:
```

#### trialConfirm
**File:** `src/lib/bot/messages.ts` (fa line 152, en line 501)
**Used in:** `src/lib/bot/keyboards.ts → trialIntroKeyboard()`

**Persian:**
```
✅ تایید و دریافت
```

**English:**
```
✅ Confirm and claim
```

#### trialCancel
**File:** `src/lib/bot/messages.ts` (fa line 153, en line 502)
**Used in:** `src/lib/bot/keyboards.ts → trialIntroKeyboard()`

**Persian:**
```
❌ انصراف
```

**English:**
```
❌ Cancel
```

#### trialNamePrompt
**File:** `src/lib/bot/messages.ts` (fa line 154, en line 503)
**Used in:** `src/lib/bot/handlers.ts → askTrialName()`, `src/lib/bot/handlers.ts → handleTrialNameText()`

**Persian:**
```
✏️ <b>نام سرویس آزمایشی</b>

لطفاً یک نام دلخواه برای سرویس خود بنویسید یا از دکمه‌های منوی پایین یکی را به صورت خودکار انتخاب کنید:
```

**English:**
```
✏️ <b>Trial service name</b>

Please type a name for your service, or pick one of the suggestions on the keyboard below:
```

#### trialNameBack
**File:** `src/lib/bot/messages.ts` (fa line 156, en line 505)
**Used in:** `src/lib/bot/handlers.ts → handleTrialNameText()`, `src/lib/bot/keyboards.ts → trialNameKeyboard()`

**Persian:**
```
🔙 بازگشت
```

**English:**
```
🔙 Back
```

#### trialProvisioning
**File:** `src/lib/bot/messages.ts` (fa line 157, en line 506)
**Used in:** `src/lib/bot/handlers.ts → claimTrial()`

**Persian:**
```
⏳ در حال آماده‌سازی...

سرویس تست رایگان شما در حال ساخته شدن است.
```

**English:**
```
⏳ Preparing...

Your free trial service is being created.
```

#### trialSucceeded
**File:** `src/lib/bot/messages.ts` (fa line 158, en line 507)
**Used in:** `src/lib/bot/handlers.ts → claimTrial()`

**Persian:**
```
(name, volume, duration, server) → 🎉 <b>تست رایگان ApexNet فعال شد!</b>

🏷 نام سرویس: {escapeHtml(name || "—")}
📦 حجم: {escapeHtml(volume || "—")}
⏳ مدت اعتبار: {escapeHtml(duration || "—")}
🌐 سرور: {escapeHtml(server || "—")}

📱 برای دریافت کانفیگ، وارد بخش «سرویس‌های من» شوید.

💙 در صورت رضایت از سرعت و کیفیت، می‌توانید از بخش خرید، اشتراک اصلی تهیه کنید.
```

**English:**
```
(name, volume, duration, server) → 🎉 <b>Your ApexNet free trial is active!</b>

🏷 Service name: {escapeHtml(name || "—")}
📦 Volume: {escapeHtml(volume)}
⏳ Valid for: {escapeHtml(duration)}
🌐 Server: {escapeHtml(server)}

📱 To get your config, open «My services».

💙 If you are happy with the speed and quality, you can buy a full subscription from the buy section.
```

#### trialDisabled
**File:** `src/lib/bot/messages.ts` (fa line 162, en line 511)
**Used in:** `src/lib/bot/handlers.ts → trialEligibility()`, `src/lib/bot/handlers.ts → claimTrial()`

**Persian:**
```
<b>🧪 تست رایگان</b>

❌ سرویس آزمایشی در حال حاضر غیرفعال است.

🛒 برای استفاده از خدمات، می‌توانید یکی از سرویس‌های اصلی را خریداری کنید.
```

**English:**
```
<b>🧪 Free trial</b>

❌ The trial service is currently disabled.

🛒 To use our services, you can buy one of the main plans.
```

#### appsText
**File:** `src/lib/bot/messages.ts` (fa line 312, en line 653)
**Used in:** `src/lib/bot/handlers.ts → handleMenu()`

**Persian:**
```
📥 <b>دانلود برنامه‌ها</b>

برنامه مناسب سیستم‌عامل خود را از دکمه‌های زیر دریافت و نصب کنید.

💡 پس از نصب، لینک یا بارکد سرویس را از بخش «سرویس‌های من» در برنامه وارد کنید.
```

**English:**
```
📥 <b>Download apps</b>

Get the app for your operating system from the buttons below.

💡 After installing, add your service link or QR code from “My services” to the app.
```

#### noTickets
**File:** `src/lib/bot/messages.ts` (fa line 325, en line 666)
**Used in:** _not referenced outside messages.ts_

**Persian:**
```
هنوز درخواست پشتیبانی ثبت نکرده‌اید.
```

**English:**
```
You have not submitted a support request yet.
```

#### adminTitle
**File:** `src/lib/bot/messages.ts` (fa line 347, en line 688)
**Used in:** `src/lib/bot/handlers.ts → handleAdmin()`

**Persian:**
```
🛡 پنل مدیریت
```

**English:**
```
🛡 Admin panel
```

#### adminBody
**File:** `src/lib/bot/messages.ts` (fa line 348, en line 689)
**Used in:** `src/lib/bot/handlers.ts → handleAdmin()`

**Persian:**
```
(users, services, openTickets, servers) → وضعیت واقعی ApexNet.

👥 کاربران : {users}
📦 سرویس‌ها : {services}
🎫 درخواست‌های باز : {openTickets}
🌍 سرورهای فعال : {servers}

⚠️ اطلاعات سرورها و قیمت‌ها از پایگاه داده خوانده می‌شوند.
```

**English:**
```
(users, services, openTickets, servers) → ApexNet live status.

👥 Users: {users}
📦 Services: {services}
🎫 Open tickets: {openTickets}
🌍 Enabled servers: {servers}

⚠️ Server and pricing data is read from the database.
```

#### adminDenied
**File:** `src/lib/bot/messages.ts` (fa line 350, en line 691)
**Used in:** _not referenced outside messages.ts_

**Persian:**
```
⛔ دسترسی مدیریت برای این حساب فعال نیست.
```

**English:**
```
⛔ Admin access is not enabled for this account.
```

#### operationCancelled
**File:** `src/lib/bot/messages.ts` (fa line 354, en line 695)
**Used in:** `src/lib/bot/handlers.ts → handleRenewalCallback()`

**Persian:**
```
❌ سفارش لغو شد و وضعیت موقت آن پاک شد.
```

**English:**
```
❌ Order cancelled and temporary data cleared.
```

#### unsupported
**File:** `src/lib/bot/messages.ts` (fa line 355, en line 696)
**Used in:** _not referenced outside messages.ts_

**Persian:**
```
⚠️ این عملیات در حال حاضر در دسترس نیست؛ اتصال لازم پیکربندی نشده است.
```

**English:**
```
⚠️ This action is unavailable because a required integration is not configured.
```

## 4. Inline Messages by File and Function (admin + user)

Every user-visible string literal outside messages.ts, grouped by file and the function that contains it, in source order with line numbers. This covers the whole admin panel (admin.ts builds screens with `M(title, desc, groups, note)`, `R(emoji, label, value)`, `tip()`, `warn()`), inline replies in handlers.ts, and the other files. Lines from one screen appear together, so title, body lines, notes and variants (e.g. فعال / غیرفعال, empty states, confirmations) are all listed.

### 4.1 src/lib/bot/handlers.ts

#### deliverConfig()
**File:** `src/lib/bot/handlers.ts`

```
[L167] ⚠️ لینک اشتراک این سرویس ثبت نشده است. لطفاً با پشتیبانی تماس بگیرید.
[L168] ⚠️ This service has no stored subscription link. Please contact support.
[L173] <b>{fa ? "🔗 لینک اشتراک سرویس" : "🔗 Subscription link"}</b>
[L175] <code>{escapeHtml(link)}</code>
[L178] 💡 برای کپی، روی لینک بزنید و در برنامه به‌عنوان Subscription‏ اضافه کنید.
[L179] 💡 Tap to copy and add it as a Subscription in your app.
```

#### serviceStatus()
**File:** `src/lib/bot/handlers.ts`

```
[L240] فعال
[L241] در انتظار
[L242] در حال ایجاد
[L243] ناموفق
[L244] لغوشده
[L245] منقضی
[L246] باز
[L247] در حال بررسی
[L247] In progress
[L248] در انتظار پاسخ شما
[L248] Waiting for you
[L249] رسیدگی‌شده
[L250] بسته
```

#### transactionType()
**File:** `src/lib/bot/handlers.ts`

```
[L257] افزایش موجودی
[L258] خرید سرویس
[L258] Service purchase
[L259] تمدید سرویس
[L259] Service renewal
[L260] بازگشت وجه
[L261] اصلاح موجودی
[L261] Balance adjustment
[L262] پاداش دعوت
[L262] Referral reward
```

#### TERMS_TEXT()
**File:** `src/lib/bot/handlers.ts`

```
[L269] <b>{RLM}📜 قوانین و مقررات ApexNet</b>
[L271] {RLM}سلام 👋 به ApexNet خوش آمدید.
[L273] {RLM}لطفاً پیش از شروع، موارد زیر را مطالعه کنید:
[L275] {RLM}۱. مسئولیت نحوه استفاده از سرویس بر عهده کاربر است.
[L277] {RLM}۲. استفاده هم‌زمان بیش از حد مجاز، باعث مسدود شدن خودکار سرویس می‌شود.
[L279] {RLM}۳. بازگشت وجه تا ۲۴ ساعت پس از خرید و فقط در صورت وجود مشکل فنی قابل بررسی است.
[L281] {RLM}💡 با ادامه، تأیید می‌کنید که قوانین را مطالعه کرده و پذیرفته‌اید.
```

#### sendWithoutBottomKeyboard()
**File:** `src/lib/bot/handlers.ts`

```
[L291] {RLM}⏳
```

#### sendTerms()
**File:** `src/lib/bot/handlers.ts`

```
[L307] ✅ قوانین را می‌پذیرم
```

**Buttons:**
```
[ ✅ قوانین را می‌پذیرم ] → terms:accept
```

#### home()
**File:** `src/lib/bot/handlers.ts`

```
[L354] فعال
[L357] مسدود
[L360] <b>{t.welcomeTitle}</b>

{t.welcomeBody}


[L361] 👤 {user.language === "fa" ? "شناسه کاربری" : "User ID"} : <code>{escapeHtml(user.telegramId)}</code>

[L362] 💰 {user.language === "fa" ? "موجودی حساب" : "Wallet balance"} : {formatToman(user.balanceToman, user.language)}

[L363] 📦 {user.language === "fa" ? "سرویس فعال" : "Active services"} : <code>{formatCount(activeCount, languageOf(user.language))}</code>

[L364] 🟢 {user.language === "fa" ? "وضعیت حساب" : "Account status"} : {status}


```

#### renderServices()
**File:** `src/lib/bot/handlers.ts`

```
[L389] {t.servicesTitle}

{t.servicesBody()}
[L390] {t.servicesTitle}

{t.noServices}
```

#### showServiceDetails()
**File:** `src/lib/bot/handlers.ts`

```
[L436] قابل دریافت نیست
[L437] قابل دریافت نیست
[L439] 📈 میزان مصرف:
░░░░░░░░░░ نامشخص
[L439] 📈 Usage:
░░░░░░░░░░ Unavailable
[L446] {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(daysLeft)} {language === "fa" ? "روز" : "days"}
[L454] {owned.server.location} {owned.server.flag}
```

#### renderWallet()
**File:** `src/lib/bot/handlers.ts`

```
[L474] <b>{messages[language].walletTitle}</b>

{messages[language].walletBody(
      formatToman(user.balanceToman, language),
      formatToman(summary.referralRewards, language),
      summary.transactionCount,
      summary.purchaseCount,
    )}
```

#### supportSubject()
**File:** `src/lib/bot/handlers.ts`

```
[L486] مشکل اتصال
[L486] Connection issue
[L487] مشکل سرویس
[L487] Service issue
[L488] مشکل پرداخت
[L488] Payment issue
[L489] مشکل خرید
[L489] Purchase issue
[L490] سایر موارد
```

#### discountLabel()
**File:** `src/lib/bot/handlers.ts`

```
[L546] {formatCount(v.discountCode.discountValue, language)}{language === "fa" ? "٪" : "%"}
```

#### locationLabel()
**File:** `src/lib/bot/handlers.ts`

```
[L568] {language === "fa" ? server.name : server.location} {server.flag}
```

#### showPurchaseReview()
**File:** `src/lib/bot/handlers.ts`

```
[L600] {formatCount(draft.durationDays, language)} {language === "fa" ? "روز" : "days"}
[L611] {formatToman(discount.discountAmountToman, language)} ({discountLabel(discount, language)})
```

#### showRenewalReview()
**File:** `src/lib/bot/handlers.ts`

```
[L660] {owned.server.location} {owned.server.flag}
[L662] {draft.durationDays} {language === "fa" ? "روز" : "days"}
```

#### showTrialIntro()
**File:** `src/lib/bot/handlers.ts`

```
[L872] {formatCount(eligible.settings.durationDays, language)} {language === "fa" ? "روز" : "day(s)"}
```

#### claimTrial()
**File:** `src/lib/bot/handlers.ts`

```
[L1002] {formatCount(reservation.durationDays, language)} {language === "fa" ? "روز" : "day(s)"}
[L1003] {reservation.server.location} {reservation.server.flag}
```

#### handlePurchaseCallback()
**File:** `src/lib/bot/handlers.ts`

```
[L1318] ➕ افزایش موجودی
[L1318] ➕ Add funds
[L1379] {server.location} {server.flag}
[L1381] {formatCount(reservation.durationDays, language)} {language === "fa" ? "روز" : "days"}
[L1388] {server.location} {server.flag}
[L1390] {formatCount(reservation.durationDays, language)} {language === "fa" ? "روز" : "days"}
[L1403] purchase-payment:{draft.idempotencyKey}
[L1457] {error.message}{(error as { detail?: string }).detail ? ` | ${(error as { detail?: string }).detail}` : ""}
[L1462] purchase-payment:{draft.idempotencyKey}
[L1471] ⚠️ ساخت سرویس ناموفق بود و بازگشت وجه نیاز به بررسی دارد. پشتیبانی را از منوی اصلی انتخاب کنید.
[L1472] ⚠️ Service creation failed and the refund needs review. Contact support from the main menu.
```

**Buttons:**
```
[ ❌ لغو / ❌ Cancel ] → buy:cancel
[ ↩️ بازگشت / ↩️ Back ] → buy:back
[ {language === "fa" ? «➕ افزایش موجودی» : «➕ Add funds»} ] → wallet:add
```

#### renewalSuccessText()
**File:** `src/lib/bot/handlers.ts`

```
[L1485] {renewal.server.location} {renewal.server.flag}
[L1486] {renewal.durationDays} {language === "fa" ? "روز" : "days"}
```

#### handleRenewalCallback()
**File:** `src/lib/bot/handlers.ts`

```
[L1549] {owned.server.location} {owned.server.flag}
[L1619] ⚠️ سرویس در پنل واقعی پیدا نشد؛ وجهی کسر نشد. برای بررسی با پشتیبانی تماس بگیرید.
[L1620] ⚠️ The service was not found in the live panel. No funds were charged. Contact support.
[L1648] ➕ افزایش موجودی
[L1648] ➕ Add funds
[L1721] ⚠️ تمدید در پنل انجام نشد؛ مبلغ رزروشده به کیف پول بازگشت.
[L1722] ⚠️ The panel did not renew the service. The reserved amount was refunded.
[L1747] ⚠️ نتیجه تمدید از پنل قابل‌تأیید نیست. برای جلوگیری از کسر یا بازگشت اشتباه وجه، مبلغ رزروشده تا بررسی دستی دست‌نخورده می‌ماند. شناسه سرویس را برای پشتیبانی ارسال کنید.
[L1748] ⚠️ The panel result could not be verified. The reserved amount is held for manual review to avoid an incorrect charge or refund. Contact support with the service ID.
```

**Buttons:**
```
[ ❌ لغو / ❌ Cancel ] → renew:cancel
[ ↩️ بازگشت / ↩️ Back ] → renew:back
[ {language === "fa" ? «➕ افزایش موجودی» : «➕ Add funds»} ] → wallet:add
```

#### handleMenu()
**File:** `src/lib/bot/handlers.ts`

```
[L1790] {t.accountTitle}

{t.accountBody(
          user.telegramId,
          formatDate(user.createdAt, language),
          activeCount,
          formatToman(user.balanceToman, language),
          referrals,
          serviceStatus(user.status, language),
        )}
[L1806] https://t.me/{me.username}?start=ref_{user.referralCode}
[L1815] {t.referralTitle}

{t.referralBody(count, link, (await getReferralSettings()).enabled)}
[L1821] {t.guideTitle}

{t.guideBody}
[L1865] فارسی
[L1868] {t.settingsTitle}

{t.settingsBody(
          languageName,
          user.serviceNotifications ? on : off,
          user.paymentNotifications ? on : off,
          user.expiryNotifications ? on : off,
        )}
```

#### handleAdmin()
**File:** `src/lib/bot/handlers.ts`

```
[L1899] {messages[language].adminTitle}

{messages[language].adminBody(
        stats.users,
        stats.services,
        stats.openTickets,
        stats.servers,
      )}
[L1915] فعال
[L1915] غیرفعال
[L1916] {server.flag} {server.name} · {status}
[L1921] 🔴 غیرفعال‌سازی
[L1922] 🔴 Disable
[L1924] 🟢 فعال‌سازی
[L1925] 🟢 Enable
[L1928] 🗑 حذف
[L1928] 🗑 Delete
[L1933] ➕ راهنمای افزودن سرور
[L1933] ➕ Add server instructions
[L1940] {server.flag} {server.name}
📍 {server.location}
💰 {formatToman(server.pricePerGbDayToman, language)} / {fa ? "گیگابایت در روز" : "GB per day"}
🩺 {server.healthStatus}
[L1944] هنوز سروری ثبت نشده است.
[L1945] No server has been configured yet.
[L1947] برای افزودن سرور، مقدار APEXNET_SERVERS_JSON را از بخش Secrets تنظیم کنید. رمز پنل پس از ورود به پایگاه داده به‌صورت رمزگذاری‌شده ذخیره می‌شود.
[L1948] To add servers, set APEXNET_SERVERS_JSON in Secrets. Panel passwords are encrypted before database storage.
[L1951] {messages[language].adminTitle}

🌍 سرورها

{lines}

🔐 {setupNote}
[L1959] ➕ افزودن سرور

تنظیم APEXNET_SERVERS_JSON را در Secrets وارد کنید. نمونه‌ی ساختار بدون اطلاعات واقعی در فایل .env.example آمده است.

⚠️ نشانی پنل باید HTTPS باشد و شناسه‌ی Inbound و قیمت واقعی وارد شود.
[L1960] ➕ Add a server

Set APEXNET_SERVERS_JSON in Secrets. A placeholder structure is documented in .env.example.

⚠️ Use an HTTPS panel URL and the real inbound ID and price.
[L1969] ✅ {ticket.subject} · {ticket.publicId}
[L1974] 🎫 {language === "fa" ? "درخواست‌های باز" : "Open support requests"}

{tickets
          .map(
            (ticket) =>
              `🎫 ${ticket.subject}\n🟢 ${serviceStatus(ticket.status, language)}\n📅 ${formatDate(ticket.createdAt, language)}\n🆔 ${ticket.publicId}`,
          )
          .join("\n\n")}
[L1980] 🎫 {language === "fa" ? "درخواست‌های باز" : "Open support requests"}

{language === "fa" ? "درخواست بازی وجود ندارد." : "There are no open requests."}
[L1998] ✅ {language === "fa" ? "اتصال واقعی به پنل و Inbound برقرار شد." : "The panel and inbound responded successfully."}
[L1999] ⚠️ {language === "fa" ? "Inbound تنظیم‌شده در پاسخ پنل پیدا نشد." : "The configured inbound was not found in the panel response."}
[L2010] ⚠️ {language === "fa" ? "اتصال به پنل ناموفق بود. تنظیمات و دسترسی شبکه را بررسی کنید." : "The panel connection failed. Check the URL, credentials, and network access."}
[L2025] ⚠️ برای فعال‌سازی، ابتدا اتصال واقعی سرور را با گزینه‌ی آزمون بررسی کنید.
[L2026] ⚠️ Run a successful connection test before enabling this server.
[L2034] ✅ {server.name} · {enable ? (language === "fa" ? "فعال شد" : "enabled") : language === "fa" ? "غیرفعال شد" : "disabled"}
[L2046] ✅ {language === "fa" ? "سرور حذف شد." : "Server deleted."}
[L2047] ⚠️ {language === "fa" ? "این سرور سرویس ثبت‌شده دارد و قابل حذف نیست." : "This server has recorded services and cannot be deleted."}
[L2059] ✅ {language === "fa" ? "درخواست رسیدگی‌شده علامت خورد." : "Support request marked as resolved."}
```

**Buttons:**
```
[ {server.flag} {server.name} · {status} ] → admin:test:{server.id}
[ {fa ? «🗑 حذف» : «🗑 Delete»} ] → admin:delete:{server.id}
[ {server.enabled ? «{fa ? «🔴 غیرفعال‌سازی» : «🔴 Disable»}» : «{fa ? «🟢 فعال‌سازی» : «🟢 Enable»}»} ] → admin:toggle:{server.id}:{!server.enabled}
[ ↩️ بازگشت / ↩️ Back ] → admin:dashboard
[ {fa ? «➕ راهنمای افزودن سرور» : «➕ Add server instructions»} ] → admin:add
[ ✅ {ticket.subject} · {ticket.publicId} ] → admin:ticket:resolve:{ticket.id}
[ ↩️ بازگشت / ↩️ Back ] → admin:dashboard
```

#### membershipPassed()
**File:** `src/lib/bot/handlers.ts`

```
[L2071] 🏠 منوی اصلی
[L2071] 🏠 Main menu
```

#### registerBotHandlers()
**File:** `src/lib/bot/handlers.ts`

```
[L2123] ⚠️ باز کردن پنل مدیریت با خطا مواجه شد. دوباره تلاش کنید.
[L2137] برای شروع /start را بفرستید.
[L2142] ⛔ حساب شما مسدود شده است. برای پیگیری با پشتیبانی تماس بگیرید.
[L2146] ⚠️ برای استفاده از ربات، ابتدا باید قوانین را بپذیرید.
[L2155] command_{name}
[L2165] Your Telegram ID: {ctx.from.id}
[L2166] 🆔 شناسه تلگرام شما : {ctx.from.id}
[L2221] ⚠️ عملیات با خطا مواجه شد. دوباره تلاش کنید.
[L2256] ⛔ حساب شما مسدود شده است. برای پیگیری با پشتیبانی تماس بگیرید.
[L2260] ⚠️ برای استفاده از ربات، ابتدا باید قوانین را بپذیرید.
[L2287] ⚠️ عملیات با خطا مواجه شد. دوباره تلاش کنید.
[L2372] برای شروع از /start استفاده کنید.
[L2373] Use /start to open ApexNet.
[L2488] ⚠️ برای استفاده از ربات، ابتدا باید قوانین را بپذیرید.
[L2494] ⛔ حساب شما مسدود شده است. برای پیگیری با پشتیبانی تماس بگیرید.
[L2543] {sign}{formatToman(Math.abs(transaction.amountToman), language)}
[L2549] هنوز تراکنشی ثبت نشده است.
[L2550] No transactions have been recorded yet.
[L2553] {messages[language].transactionsTitle}

{body}
[L2588] {messages[language].settingsTitle}

{messages[language].settingsBody(
              language === "fa" ? "فارسی" : "English",
              refreshed.serviceNotifications ? on : off,
              refreshed.paymentNotifications ? on : off,
              refreshed.expiryNotifications ? on : off,
            )}
[L2634] service:{alertAction[1] === "rn" ? "renew" : "usage"}:{id}
[L2684] {owned.server.location} {owned.server.flag}
```

**Buttons:**
```
[ ↩️ بازگشت / ↩️ Back ] → menu:home
[ ↩️ بازگشت / ↩️ Back ] → menu:settings
```

### 4.2 src/lib/bot/admin.ts

#### subscriptionQrCaption()
**File:** `src/lib/bot/admin.ts`

```
[L78] <b>📱 QR‏ اشتراک سرویس</b>
[L80] این کد شامل همان کانفیگ سرویس شماست؛ فقط کافی است آن را اسکن کنید.
[L82] 🎯 برنامه VPN‏ خود را باز کنید
[L83] ➕ گزینه «افزودن با QR‏» یا «Scan‏» را انتخاب کنید
[L84] 📸 دوربین را روی تصویر بگیرید
[L86] 💡 سرویس به‌صورت خودکار و بدون نیاز به کپی لینک اضافه می‌شود.
[L89] <b>📱 Subscription QR</b>
[L91] This code contains your service config — just scan it.
[L93] 🎯 Open your VPN app
[L94] ➕ Choose “Add via QR” or “Scan”
[L95] 📸 Point the camera at the image
[L97] 💡 The service is added automatically, no link copying needed.
```

#### money()
**File:** `src/lib/bot/admin.ts`

```
[L208] {fa(v)} تومان
```

#### gbOf()
**File:** `src/lib/bot/admin.ts`

```
[L209] {FA_DEC.format(bytes / 1024 ** 3)} GB
```

#### serviceBytes()
**File:** `src/lib/bot/admin.ts`

```
[L214] {SERVICE_VOLUME.format(bytes / 1024 ** 3)} گیگابایت
[L215] {SERVICE_VOLUME.format(bytes / 1024 ** 2)} مگابایت
```

#### serviceVolume()
**File:** `src/lib/bot/admin.ts`

```
[L216] {SERVICE_VOLUME.format(s.volumeGb)} گیگابایت
```

#### code()
**File:** `src/lib/bot/admin.ts`

```
[L222] <code>{esc(s)}</code>
```

#### ms()
**File:** `src/lib/bot/admin.ts`

```
[L223] {fa(v)}ms
```

#### when()
**File:** `src/lib/bot/admin.ts`

```
[L246] ‏{JDATE.format(d)} - {JTIME.format(d)}
```

#### shortWhen()
**File:** `src/lib/bot/admin.ts`

```
[L248] ‏{JSHORT.format(d)} - {JTIME.format(d)}
```

#### BACK()
**File:** `src/lib/bot/admin.ts`

```
[L258] ↩️ بازگشت
```

#### CANCEL()
**File:** `src/lib/bot/admin.ts`

```
[L259] ❌ انصراف
```

**Buttons:**
```
[ ❌ انصراف ] → admin:cancel
```

#### HOME()
**File:** `src/lib/bot/admin.ts`

```
[L260] 🏠 منوی اصلی
```

**Buttons:**
```
[ 🏠 منوی اصلی ] → admin:home
```

#### REFRESH()
**File:** `src/lib/bot/admin.ts`

```
[L261] 🔄 بروزرسانی
```

#### RETRY()
**File:** `src/lib/bot/admin.ts`

```
[L262] 🔄 تلاش مجدد
```

#### M()
**File:** `src/lib/bot/admin.ts`

```
[L305] <b>{markTitle(inner)}</b>
```

#### R()
**File:** `src/lib/bot/admin.ts`

```
[L315] {emoji} {label}: {typeof value === "number" ? fa(value) : value}
```

#### tip()
**File:** `src/lib/bot/admin.ts`

```
[L316] 💡 {t}
```

#### warn()
**File:** `src/lib/bot/admin.ts`

```
[L317] ⚠️ {t}
```

#### ACCESS_DENIED()
**File:** `src/lib/bot/admin.ts`

```
[L320] ❌ دسترسی مجاز نیست
[L321] شما اجازه دسترسی به این بخش را ندارید.
[L323] این بخش فقط برای مدیر سیستم در دسترس است.
```

#### pagerRow()
**File:** `src/lib/bot/admin.ts`

```
[L346] ◀️ قبلی
[L346] {base}:{page - 1}
[L347] بعدی ▶️
[L347] {base}:{page + 1}
```

#### countRows()
**File:** `src/lib/bot/admin.ts`

```
[L352] 🔢
[L352] تعداد کل
[L353] 📄
[L353] صفحه
[L353] {fa(page + 1)} از {fa(pages(total, size))}
```

#### MAIN()
**File:** `src/lib/bot/admin.ts`

```
[L361] 🔍 جست‌وجو
[L362] 👤 کاربران
[L363] 📦 سرویس‌ها
[L364] 🛒 سفارش‌ها
[L365] 💰 مالی
[L366] 🖥 سرورها
[L367] 💬 پشتیبانی
[L368] 🎯 تشویقی
[L369] 📣 اطلاع‌رسانی
[L370] ⚙️ تنظیمات
```

**Buttons:**
```
[ 🔍 جست‌وجو ] → admin:search
[ 👤 کاربران ] → admin:users
[ 📦 سرویس‌ها ] → admin:svcs
[ 🛒 سفارش‌ها ] → admin:ord
[ 💰 مالی ] → admin:fin
[ 🖥 سرورها ] → admin:srvs
[ 💬 پشتیبانی ] → admin:spc
[ 🎯 تشویقی ] → admin:growth
[ 📣 اطلاع‌رسانی ] → admin:comms
[ ⚙️ تنظیمات ] → admin:set
```

#### LOGOUT()
**File:** `src/lib/bot/admin.ts`

```
[L373] 🚪 خروج از پنل
```

**Buttons:**
```
[ 🚪 خروج از پنل ] → admin:logout
```

#### RELOCATED_LABELS()
**File:** `src/lib/bot/admin.ts`

```
[L395] 🎟 تخفیف‌ها
[L396] 🧪 تست رایگان
[L397] 🎁 دعوت‌ها
[L398] 🎉 پیام تشکر بعد از خرید
[L399] 📢 اعلان‌ها
[L400] 📌 عضویت اجباری
[L401] 👥 مدیران
[L402] 🔍 جستجو
[L403] 📈 بازاریابی و رشد
[L404] 💬 ارتباط با کاربران
```

**Buttons:**
```
[ 🎟 تخفیف‌ها ] → admin:dc
[ 🧪 تست رایگان ] → admin:tr
[ 🎁 دعوت‌ها ] → admin:ref
[ 🎉 پیام تشکر بعد از خرید ] → admin:ty
[ 📢 اعلان‌ها ] → admin:bc
[ 📌 عضویت اجباری ] → admin:fc
[ 👥 مدیران ] → admin:am
[ 🔍 جستجو ] → admin:search
[ 📈 بازاریابی و رشد ] → admin:growth
[ 💬 ارتباط با کاربران ] → admin:comms
```

#### fullName()
**File:** `src/lib/bot/admin.ts`

```
[L597] {u.firstName}{u.lastName ? " " + u.lastName : ""}
```

#### names()
**File:** `src/lib/bot/admin.ts`

```
[L620] {r.first_name}{r.last_name ? " " + r.last_name : ""}
```

#### SVC()
**File:** `src/lib/bot/admin.ts`

```
[L624] 🟢
[L624] فعال
[L625] ⚪
[L625] منقضی
[L626] 🟡
[L626] در حال پردازش
[L627] 🟡
[L627] منتظر
[L628] 🔴
[L628] ناموفق
[L629] ⚪
[L629] متوقف
```

#### svcE()
**File:** `src/lib/bot/admin.ts`

```
[L631] ⚪
```

#### TK()
**File:** `src/lib/bot/admin.ts`

```
[L634] 🟢
[L634] باز
[L635] 🟡
[L635] در حال بررسی
[L636] 🟡
[L636] منتظر کاربر
[L637] 🟢
[L637] حل‌شده
[L638] ⚪
[L638] بسته
```

#### PRIO()
**File:** `src/lib/bot/admin.ts`

```
[L640] کم
[L640] عادی
[L640] زیاد
[L640] فوری
```

#### TXT()
**File:** `src/lib/bot/admin.ts`

```
[L642] واریز
[L643] خرید سرویس
[L644] تمدید سرویس
[L645] بازگشت وجه
[L646] اصلاح مدیر
[L647] پاداش دعوت
```

#### PAY()
**File:** `src/lib/bot/admin.ts`

```
[L650] 🟡
[L650] در انتظار
[L651] 🟢
[L651] پرداخت‌شده
[L652] 🔴
[L652] ناموفق
[L653] ⚪
[L653] منقضی
[L654] ⚪
[L654] بازگشتی
```

#### srvState()
**File:** `src/lib/bot/admin.ts`

```
[L659] ⚪
[L659] بررسی نشده
[L660] 🔴
[L660] قطع
[L662] 🟢
[L662] متصل
[L664] 🕐
[L664] بررسی نشده
[L665] 🔴
[L665] قطع
```

#### consoleText()
**File:** `src/lib/bot/admin.ts`

```
[L717] داده‌ای ثبت نشده
[L723] ⚙️ کنسول مدیریت ApexNet
[L724] خلاصه‌ی وضعیت زنده‌ی سامانه.
[L727] 🌐 سرورهای فعال : {fa(s[0])}
[L728] 👤 کاربران فعال : {fa(s[2])} عضو
[L729] 🧾 سفارش‌های در صف : {fa(s[3])}
[L730] 💰 فروش امروز : {fa(s[4])} تومان
[L731] 📈 روند ۷ روز اخیر : {weekTrend}
[L732] 🟢 وضعیت کلی : کاملاً پایدار
[L732] 🟠 وضعیت کلی : نیازمند بررسی
[L735] 💡 برای مدیریت، از دکمه‌های زیر استفاده کنید.
[L738] ⚙️ کنسول مدیریت ApexNet
[L739] خلاصه‌ی وضعیت زنده‌ی سامانه.
[L741] 📊 دریافت آمار زنده سامانه با خطا مواجه شد. چند لحظه بعد دوباره تلاش کنید.
```

#### usersHome()
**File:** `src/lib/bot/admin.ts`

```
[L782] 👤 مدیریت کاربران
[L783] جستجو، بررسی و مدیریت کاربران ربات.
[L786] 👤
[L786] کل کاربران
[L787] 🟢
[L787] فعال
[L788] ⚪
[L788] مسدود
[L789] 🆕
[L789] جدید ۷ روز اخیر
[L793] هنوز کاربری در سیستم ثبت نشده است.
[L795] {fa(blocked)} کاربر مسدود وجود دارد.
[L796] هیچ کاربر مسدودی وجود ندارد.
[L799] 🔎 جستجوی کاربر
[L801] 🟢 کاربران فعال
[L802] ⚪ کاربران مسدود
[L804] 🆕 کاربران جدید
```

**Buttons:**
```
[ 🔎 جستجوی کاربر ] → admin:usearch
[ 🟢 کاربران فعال ] → admin:ul:active:0
[ ⚪ کاربران مسدود ] → admin:ul:blocked:0
[ 🆕 کاربران جدید ] → admin:ul:new:0
```

#### USER_SEARCH()
**File:** `src/lib/bot/admin.ts`

```
[L811] 🔎 جستجوی کاربر
[L812] یکی از مشخصات زیر را ارسال کنید.
[L815] 🆔
[L815] شناسه تلگرام
[L816] 🆔
[L816] شناسه داخلی
[L817] 👤
[L817] نام کاربری
[L817] @username
[L818] 👤
[L818] نام یا نام خانوادگی
[L818] علی
[L821] ارقام فارسی هم پذیرفته می‌شوند.
```

#### usersList()
**File:** `src/lib/bot/admin.ts`

```
[L835] 🟢 کاربران فعال
[L837] ⚪ کاربران مسدود
[L838] 🆕 کاربران جدید
[L842] {u.firstName}{u.lastName ? " " + u.lastName : ""}
[L853] فهرست کاربران بر اساس فیلتر انتخابی.
[L856] برای مشاهده پروفایل روی نام کاربر بزنید.
[L857] کاربری در این بخش وجود ندارد.
```

**Buttons:**
```
[ {userItemLabel(`${u.firstName}${u.lastName ? " " + u.lastName : ""}`)} ] → admin:u:{u.id}
```

#### userNotFound()
**File:** `src/lib/bot/admin.ts`

```
[L887] ℹ️ کاربر پیدا نشد
[L888] کاربر مورد نظر در سیستم وجود ندارد.
[L890] شناسه کاربر را بررسی کنید.
```

#### userActKb()
**File:** `src/lib/bot/admin.ts`

```
[L896] ✏️ ویرایش زبان
[L897] ✉️ ارسال پیام
[L901] 🔓 رفع مسدودی
[L902] 🚫 مسدود کردن
```

**Buttons:**
```
[ ✏️ ویرایش زبان ] → admin:ulang:{u.id}
[ ✉️ ارسال پیام ] → admin:um:{u.id}
[ 🔓 رفع مسدودی ] → admin:uub:{u.id}
[ 🚫 مسدود کردن ] → admin:ub:{u.id}
```

#### userActions()
**File:** `src/lib/bot/admin.ts`

```
[L914] ⚙️ عملیات کاربر
[L915] عملیات مدیریتی برای {payUserName(u)}.
[L919] ⚪
[L919] 🟢
[L920] وضعیت
[L921] مسدود
[L921] فعال
[L923] 🌐
[L923] زبان
[L923] فارسی
[L926] مسدودسازی و رفع مسدودی نیاز به تأیید دارد.
```

#### userServices()
**File:** `src/lib/bot/admin.ts`

```
[L947] 📦 سرویس‌های کاربر
[L948] فهرست سرویس‌های {payUserName(u)}.
[L950] برای مشاهده جزئیات روی هر مورد بزنید.
[L950] این کاربر هنوز سرویسی ندارد.
```

**Buttons:**
```
[ {serviceItemLabel(s.publicId)} ] → admin:s:{s.id}
```

#### walletKb()
**File:** `src/lib/bot/admin.ts`

```
[L963] ➕ افزایش موجودی
[L964] ➖ کاهش موجودی
[L966] 🧾 تاریخچه
```

**Buttons:**
```
[ ➕ افزایش موجودی ] → admin:wadd:{id}:+
[ ➖ کاهش موجودی ] → admin:wadd:{id}:-
[ 🧾 تاریخچه ] → admin:ut:{id}:0
```

#### walletReceiptKb()
**File:** `src/lib/bot/admin.ts`

```
[L973] 👤 پروفایل کاربر
```

**Buttons:**
```
[ 👤 پروفایل کاربر ] → admin:u:{id}
```

#### userWallet()
**File:** `src/lib/bot/admin.ts`

```
[L994] 👛 کیف پول کاربر
[L995] وضعیت مالی {payUserName(u)}.
[L998] 👛
[L998] موجودی فعلی
[L999] 💵
[L999] مجموع واریز
[L1000] 💵
[L1000] مجموع برداشت
[L1001] 🧾
[L1001] آخرین تراکنش
[L1001] {TXT[l.type] ?? l.type} · {day(l.createdAt)}
[L1001] ندارد
[L1004] اصلاح موجودی در تاریخچه ثبت می‌شود.
```

#### TX_SHORT()
**File:** `src/lib/bot/admin.ts`

```
[L1012] 💳
[L1012] شارژ
[L1013] 🛒
[L1013] خرید
[L1014] 🔄
[L1014] تمدید
[L1015] ↩️
[L1015] بازگشت
[L1016] 🎁
[L1016] دعوت
```

#### txRowLabel()
**File:** `src/lib/bot/admin.ts`

```
[L1024] ➖
[L1024] ➕
[L1024] اصلاح
[L1025] 🧾
[L1026] {icon} {fa(Math.abs(t.amountToman))} | {label} | {short(t.createdAt)}
```

#### txListKb()
**File:** `src/lib/bot/admin.ts`

```
[L1043] ◀️ قبلی
[L1043] {opts.base}:{opts.page - 1}
[L1044] {fa(opts.page + 1)} / {fa(n)}
[L1045] بعدی ▶️
[L1045] {opts.base}:{opts.page + 1}
[L1051] 👤 پروفایل کاربر
```

**Buttons:**
```
[ 👤 پروفایل کاربر ] → admin:u:{opts.profileOf}
[ {txRowLabel(t)} ] → admin:tx:{t.id}
```

#### txList()
**File:** `src/lib/bot/admin.ts`

```
[L1081] فهرست همه‌ی تراکنش‌های مالی کاربران.
[L1082] 📄
[L1082] صفحه
[L1082] {fa(opts.page + 1)} از {fa(pages(total, TX_PAGE))}
[L1085] برای دیدن جزئیات هر تراکنش، روی آن بزنید.
[L1086] برای مشاهده جزئیات روی هر مورد بزنید.
[L1091] ℹ️ تراکنشی ثبت نشده است
[L1094] با ثبت اولین تراکنش، در همین‌جا نشان داده می‌شود.
[L1100] تراکنشی ثبت نشده است.
```

#### txDetail()
**File:** `src/lib/bot/admin.ts`

```
[L1120] ℹ️ تراکنش پیدا نشد
[L1121] تراکنش مورد نظر در سیستم وجود ندارد.
[L1123] شناسهٔ تراکنش را بررسی کنید.
[L1138] {TXT[t.type] ?? t.type} {code(s.public_id)}
[L1139] اصلاح موجودی توسط مدیر
[L1143] 🧾 جزئیات تراکنش
[L1144] اطلاعات کامل تراکنش.
[L1147] 🆔
[L1147] شناسه
[L1148] 🧾
[L1148] نوع
[L1149] 👤
[L1149] کاربر
[L1149] #{u?.telegramId ?? t.userId}
[L1150] 📅
[L1150] تاریخ
[L1151] 💵
[L1151] مبلغ
[L1152] 📝
[L1152] توضیحات
[L1155] برای بررسی سابقهٔ کامل، پروفایل کاربر را ببینید.
[L1157] 👤 اطلاعات کاربر
```

**Buttons:**
```
[ 👤 اطلاعات کاربر ] → admin:u:{t.userId}
```

#### userReferrals()
**File:** `src/lib/bot/admin.ts`

```
[L1177] 🎁 دعوت‌های کاربر
[L1178] فهرست دعوت‌های {payUserName(u)}.
[L1180] این کاربر هنوز کسی را دعوت نکرده است.
```

**Buttons:**
```
[ {userItemLabel(nm.get(x.referred_user_id) ?? "#" + x.referred_user_id)} ] → admin:u:{x.referred_user_id}
```

#### servicesHome()
**File:** `src/lib/bot/admin.ts`

```
[L1207] 📦 مدیریت سرویس‌ها
[L1208] جستجو و مدیریت سرویس‌های کاربران.
[L1211] 📦
[L1211] کل سرویس‌ها
[L1212] 🟢
[L1212] فعال
[L1213] ⌛
[L1213] منقضی
[L1214] 🟡
[L1214] در حال پردازش
[L1218] هنوز سرویسی ثبت نشده است.
[L1220] {fa(p)} سرویس در انتظار پردازش است.
[L1221] {fa(a)} سرویس فعال در سیستم وجود دارد.
[L1224] 🔎 جستجوی سرویس
[L1226] 🟢 فعال
[L1227] ⌛ منقضی
[L1229] 🟡 در حال پردازش
```

**Buttons:**
```
[ 🔎 جستجوی سرویس ] → admin:ssearch
[ 🟢 فعال ] → admin:sl:active:0
[ ⌛ منقضی ] → admin:sl:expired:0
[ 🟡 در حال پردازش ] → admin:sl:provisioning:0
```

#### publicIdHits()
**File:** `src/lib/bot/admin.ts`

```
[L1260] 💳 | {r.public_id} | {PAY[r.status]?.[0] ?? "⚪"}
[L1273] 🎫 | {r.public_id}
```

**Buttons:**
```
[ {serviceItemLabel(sv.publicId)} ] → admin:s:{sv.id}
[ {orderItemLabel(sv.publicId, sv.status)} ] → admin:o:{sv.id}
[ {paymentListLabel(r.status, r.public_id)} ] → admin:pay:{r.id}
[ 💳 | {r.public_id} | {PAY[r.status]?.[0] ?? "⚪"} ] → admin:o:{r.provider_reference}
[ 🎫 | {r.public_id} ] → admin:t:{r.id}
```

#### SERVICE_SEARCH()
**File:** `src/lib/bot/admin.ts`

```
[L1280] 🔎 جستجوی سرویس
[L1281] یکی از مشخصات زیر را ارسال کنید.
[L1284] 🆔
[L1284] شناسه سرویس، سفارش، پرداخت یا درخواست
[L1285] 🆔
[L1285] UUID کامل یا ۸ کاراکتر اول
[L1286] 📧
[L1286] ایمیل کلاینت
[L1286] user@apex
[L1289] شناسه را می‌توان با حروف کوچک، بدون خط تیره یا فقط با عدد هم فرستاد (مثلاً ax456566).
```

#### servicesList()
**File:** `src/lib/bot/admin.ts`

```
[L1312] 📦 سرویس‌های سرور
[L1313] {svcE(status)} سرویس‌های {status === "active" ? "فعال" : status === "expired" ? "منقضی" : "در حال پردازش"}
[L1318] فهرست سرویس‌های ثبت‌شده روی این سرور.
[L1318] فهرست سرویس‌ها بر اساس وضعیت.
[L1320] برای مشاهده جزئیات روی هر سرویس بزنید.
[L1320] سرویسی در این بخش وجود ندارد.
```

**Buttons:**
```
[ {serviceItemLabel(s.publicId)} ] → admin:s:{s.id}
```

#### serviceNotFound()
**File:** `src/lib/bot/admin.ts`

```
[L1332] ℹ️ سرویس پیدا نشد
[L1333] سرویس مورد نظر در سیستم وجود ندارد.
[L1335] شناسه سرویس را بررسی کنید.
```

#### serviceKb()
**File:** `src/lib/bot/admin.ts`

```
[L1341] 👤 اطلاعات کاربر
[L1342] 📶 مصرف
[L1345] 🔗 وضعیت 3X-UI
[L1346] 🔄 همگام‌سازی
[L1348] 🔗 ارسال دوباره لینک اشتراک
[L1349] ⚙️ عملیات سرویس
```

**Buttons:**
```
[ 👤 اطلاعات کاربر ] → admin:su:{id}
[ 📶 مصرف ] → admin:susage:{id}
[ 🔗 وضعیت 3X-UI ] → admin:s3x:{id}
[ 🔄 همگام‌سازی ] → admin:ssync:{id}
[ 🔗 ارسال دوباره لینک اشتراک ] → admin:sresend:{id}
[ ⚙️ عملیات سرویس ] → admin:sact:{id}
```

#### serviceDetailText()
**File:** `src/lib/bot/admin.ts`

```
[L1369] 📦 جزئیات سرویس
[L1369] اطلاعات کامل و وضعیت این سرویس.
[L1371] 🆔
[L1371] شناسه
[L1372] 👤
[L1372] کاربر
[L1372] #{s.userId}
[L1373] 🖥
[L1373] سرور
[L1373] {esc(srv.flag)} {esc(srv.name)}
[L1374] وضعیت
[L1377] 📶
[L1377] حجم کل
[L1378] 📉
[L1378] مصرف‌شده
[L1379] 📈
[L1379] باقی‌مانده
[L1382] 📅
[L1382] شروع
[L1383] ⏳
[L1383] پایان
[L1384] 🕒
[L1384] مانده
[L1384] {fa(left)} روز
[L1387] 🔄
[L1387] آخرین همگام‌سازی
[L1388] 🔴
[L1388] خطا
```

#### serviceOperationsText()
**File:** `src/lib/bot/admin.ts`

```
[L1396] ⚙️ عملیات سرویس
[L1397] مدیریت سریع این سرویس.
[L1400] 🆔
[L1400] شناسه
[L1401] وضعیت
[L1402] 👤
[L1402] کاربر
[L1402] #{s.userId}
[L1403] 📶
[L1403] حجم
[L1404] 📅
[L1404] شروع
[L1405] ⏳
[L1405] انقضا
[L1410] سرویس در حال پردازش است؛ از بخش سفارش‌ها می‌توانید آن را لغو کنید.
[L1411] توقف و حذف نیاز به تأیید دارد.
```

#### serviceUsageText()
**File:** `src/lib/bot/admin.ts`

```
[L1420] {"█".repeat(filled)}{"░".repeat(10 - filled)} {fa(percent)}٪
[L1422] 📶 مصرف سرویس
[L1423] مصرف زنده این سرویس از 3X-UI.
[L1426] 🆔
[L1426] شناسه
[L1427] 📦
[L1427] حجم کل
[L1428] 📉
[L1428] مصرف‌شده
[L1429] 📈
[L1429] باقی‌مانده
[L1430] ⏳
[L1430] پایان
[L1434] اطلاعات پس از این بررسی در دیتابیس بروزرسانی شد.
```

#### connFail()
**File:** `src/lib/bot/admin.ts`

```
[L1447] ❌ اتصال برقرار نشد
[L1448] ارتباط با پنل 3X-UI برقرار نشد.
[L1450] آدرس و وضعیت سرور را بررسی کنید.
[L1453] 🩺 سلامت سرور
```

**Buttons:**
```
[ 🩺 سلامت سرور ] → admin:xtest:{serverId}
```

#### actionsKb()
**File:** `src/lib/bot/admin.ts`

```
[L1460] {KEEP_ROW}↩️ بازگشت
[L1464] {KEEP_ROW}⏸ توقف سرویس
[L1465] ♻️ تمدید سرویس
[L1469] {KEEP_ROW}🗑 حذف سرویس
[L1470] ↩️ بازگشت
```

**Buttons:**
```
[ {KEEP_ROW}↩️ بازگشت ] → admin:s:{id}
[ {KEEP_ROW}⏸ توقف سرویس ] → admin:sstop:{id}
[ ♻️ تمدید سرویس ] → admin:sren:{id}
[ {KEEP_ROW}🗑 حذف سرویس ] → admin:sdel:{id}
[ ↩️ بازگشت ] → admin:s:{id}
```

#### serversHome()
**File:** `src/lib/bot/admin.ts`

```
[L1487] 🖥️ مدیریت سرورها
[L1488] مدیریت، مانیتورینگ و همگام‌سازی سرورهای 3X-UI.
[L1491] 🖥️
[L1491] کل سرورها
[L1492] 🟢
[L1492] فعال برای فروش
[L1493] 🟢
[L1493] متصل
[L1494] 🔴
[L1494] نیازمند بررسی
[L1498] هنوز سروری ثبت نشده است؛ از «➕ افزودن سرور» استفاده کنید.
[L1500] {fa(bad)} سرور نیازمند بررسی است.
[L1502] هیچ سروری برای فروش فعال نیست.
[L1503] همه سرورها متصل هستند.
[L1507] 🖥️ لیست سرورها
[L1508] ➕ افزودن سرور
[L1511] 🩺 سلامت سرورها
[L1512] 🔄 همگام‌سازی
```

**Buttons:**
```
[ 🖥️ لیست سرورها ] → admin:srvl
[ ➕ افزودن سرور ] → admin:srvadd
[ 🩺 سلامت سرورها ] → admin:srvh
[ 🔄 همگام‌سازی ] → admin:srvsync
```

#### serversList()
**File:** `src/lib/bot/admin.ts`

```
[L1529] ⚪
[L1529] غیرفعال
[L1530] {esc(s.flag)} {esc(s.name)}
[L1536] 🖥️ لیست سرورها
[L1537] فهرست سرورهای 3X-UI و وضعیت اتصال آن‌ها.
[L1540] هنوز سروری ثبت نشده است.
[L1542] سرورهای قطع را بررسی کنید.
[L1543] برای مشاهده جزئیات روی هر سرور بزنید.
[L1547] {s.enabled ? srvState(s)[0] : "⚪"} {s.flag} {s.name}
```

**Buttons:**
```
[ {s.enabled ? srvState(s)[0] : "⚪"} {s.flag} {s.name} ] → admin:srv:{s.id}
```

#### serverKb()
**File:** `src/lib/bot/admin.ts`

```
[L1558] 👥 کاربران
[L1559] 📦 سرویس‌ها
[L1562] 🖥 پنل 3X-UI
[L1563] 🩺 سلامت
[L1565] ⚙️ تنظیمات سرور
```

**Buttons:**
```
[ 👥 کاربران ] → admin:srvu:{id}
[ 📦 سرویس‌ها ] → admin:srvsv:{id}:0
[ 🖥 پنل 3X-UI ] → admin:x:{id}
[ 🩺 سلامت ] → admin:xtest:{id}
[ ⚙️ تنظیمات سرور ] → admin:srva:{id}
```

#### serverNotFound()
**File:** `src/lib/bot/admin.ts`

```
[L1571] ℹ️ سرور پیدا نشد
[L1572] سرور مورد نظر در سیستم وجود ندارد.
[L1574] ممکن است سرور حذف شده باشد.
```

#### serverDetailView()
**File:** `src/lib/bot/admin.ts`

```
[L1582] 🟢 سالم
[L1582] ⚪ بررسی نشده
[L1582] 🔴 قطع
[L1585] 🔴 ثبت نشده
[L1587] 🟢 فعال و ثبت‌شده
[L1589] 🟡 ثبت‌شده، ولی غیرفعال
[L1590] ⚪ بررسی نشده
[L1593] ⚠️ اتصال سرور قطع است.
[L1595] اتصال این سرور هنوز بررسی نشده است؛ از «🩺 سلامت» استفاده کنید.
[L1597] ⚠️ اشتراک این سرور مشکل دارد. از «⚙️ تنظیمات سرور» بررسی کنید.
[L1599] ⚪ فروش این سرور غیرفعال است.
[L1600] سرور سالم است و آماده فروش.
[L1602] <b>{esc(s.flag)} {esc(s.name)}</b>
[L1603] اطلاعات و وضعیت سرور.
[L1606] 📍 لوکیشن: {esc(s.location)}
[L1607] 🔌 اتصال 3X-UI: {conn}
[L1608] 🛒 فروش: {s.enabled ? "🟢 فعال" : "🔴 غیرفعال"}
[L1609] 💵 قیمت: {fa(s.pricePerGbDayToman)} تومان / گیگابایت / روز
[L1612] 👥 کاربران: {fa(st.users)}
[L1613] 📦 سرویس‌های فعال: {fa(st.active)}
[L1614] 📊 مصرف: {FA_DEC.format(st.usedBytes / 1024 ** 3)} گیگابایت
[L1616] 📡 اشتراک: {sub}
[L1617] 🕒 آخرین بررسی: {s.lastHealthCheck ? when(s.lastHealthCheck) : "هرگز"}
```

#### xOverview()
**File:** `src/lib/bot/admin.ts`

```
[L1673] ⏳ در حال دریافت اطلاعات از 3X-UI
[L1673] سرور {esc(s.name)}
[L1676] 🔄 همگام‌سازی
[L1680] 🟢
[L1680] ⚪
[L1681] {code("#" + x.id)} {esc(x.remark || "بدون نام")}
[L1682] پورت {fa(x.port)}
[L1688] 📡 Inbounds
[L1689] فهرست Inboundهای سرور {esc(s.name)}.
[L1692] هیچ Inboundی در پنل ثبت نشده است.
[L1694] Inbound فروش {code("#" + s.inboundId)} در پنل وجود دارد.
[L1695] Inbound فروش {code("#" + s.inboundId)} در پنل پیدا نشد.
[L1703] 👤 Clients
[L1703] کلاینت‌های سرور {esc(s.name)}.
[L1705] 🔢
[L1705] کل کلاینت‌ها
[L1706] 🟢
[L1706] فعال
[L1707] ⚪
[L1707] غیرفعال
[L1715] 📶 Traffic
[L1715] ترافیک سرور {esc(s.name)}.
[L1717] ⬆️
[L1717] آپلود
[L1718] ⬇️
[L1718] دانلود
[L1719] 📶
[L1719] مجموع
```

**Buttons:**
```
[ 🔄 همگام‌سازی ] → admin:x{kind}:{id}
```

#### parseSubscriptionLines()
**File:** `src/lib/bot/admin.ts`

```
[L1757] دامنه اشتراک نامعتبر است.
[L1760] پورت باید عددی بین ۱ تا ۶۵۵۳۵ باشد.
[L1763] مسیر اشتراک نامعتبر است.
[L1765] بله
[L1767] خیر
[L1770] TLS باید «بله» یا «خیر» باشد.
```

#### SRV_FIXED_SUB()
**File:** `src/lib/bot/admin.ts`

```
[L1791] بله
```

#### SRV_STEP_DEF()
**File:** `src/lib/bot/admin.ts`

```
[L1828] 🖥
[L1829] نام سرور
[L1830] نام سرور را برای شناسایی بفرستید.
[L1831] نام سرور
[L1832] مثال: {code("Germany-01")}
[L1836] 📍
[L1837] لوکیشن سرور
[L1838] شهر یا کشور سرور را بفرستید.
[L1839] لوکیشن
[L1840] مثال: {code("Frankfurt")}
[L1844] 🏳️
[L1845] پرچم
[L1846] ایموجی پرچم کشور را بفرستید.
[L1847] پرچم
[L1848] مثال: 🇩🇪
[L1852] 🌐
[L1853] آدرس پنل
[L1854] آدرس کامل پنل 3X-UI را همراه با پورت بفرستید.
[L1855] آدرس پنل
[L1856] مثال: {code("https://panel.example.com:2053")}
[L1860] 👤
[L1861] نام کاربری پنل
[L1862] نام کاربری ورود به پنل را بفرستید.
[L1863] نام کاربری
[L1864] مثال: {code("admin")}
[L1868] 🔑
[L1869] رمز پنل
[L1870] رمز ورود به پنل را بفرستید.
[L1871] رمز پنل
[L1872] رمز رمزگذاری می‌شود و پیام شما بلافاصله پاک خواهد شد.
[L1876] 🔗
[L1877] دامنه اشتراک
[L1878] دامنه لینک اشتراک را بفرستید.
[L1879] دامنه اشتراک
[L1880] مثال: {code("sub.example.com")}
[L1884] 🔢
[L1885] شماره ورودی (Inbound)
[L1886] شماره Inbound مورد نظر در پنل را بفرستید.
[L1887] شماره ورودی
[L1888] مثال: {code("1")}
[L1892] 💵
[L1893] قیمت
[L1894] قیمت هر گیگابایت در روز را به تومان بفرستید.
[L1895] قیمت
[L1896] مثال: {code("150")}
```

#### srvLoc()
**File:** `src/lib/bot/admin.ts`

```
[L1899] {d.location ?? ""}{d.flag ? ` ${d.flag}` : ""}
```

#### SRV_CANCEL()
**File:** `src/lib/bot/admin.ts`

```
[L1908] ❌ انصراف
```

**Buttons:**
```
[ ❌ انصراف ] → admin:srvwx
```

#### SRV_BACK_TO_LIST()
**File:** `src/lib/bot/admin.ts`

```
[L1909] ↩️ بازگشت
```

**Buttons:**
```
[ ↩️ بازگشت ] → admin:srvs
```

#### srvCurrent()
**File:** `src/lib/bot/admin.ts`

```
[L1915] رمز قبلی ثبت شده است؛ برای حفظ آن همان رمز را دوباره بفرستید.
[L1916] مقدار فعلی: {code(def.key === "sub" && v === "-" ? "همان دامنه پنل" : String(v))} — همین را دوباره بفرستید یا مقدار جدید بدهید.
```

#### srvStepView()
**File:** `src/lib/bot/admin.ts`

```
[L1920] 🧭 مرحله: {fa(step)} از {fa(SRV_STEPS)}
[L1921] 🖥 نام سرور: انتخاب نشده
[L1923] 🖥 نام سرور: {esc(d.name)}
[L1926] 📍 لوکیشن: انتخاب نشده
[L1927] 📍 لوکیشن: {step >= 4 ? srvLoc(d) : esc(d.location)}
[L1929] {def.emoji} {def.label}: انتخاب نشده
[L1932] <b>{def.emoji} {def.title}</b>
[L1935] 💡 {srvCurrent(step, d) ?? def.hint}
[L1937] ⬅️ قبلی
[L1943] 🌐 همان دامنه پنل
```

**Buttons:**
```
[ ⬅️ قبلی ] → admin:srvwb
[ 🌐 همان دامنه پنل ] → admin:srvwd
```

#### srvConfirmView()
**File:** `src/lib/bot/admin.ts`

```
[L1949] <b>✅ بررسی نهایی</b>
[L1950] اطلاعات سرور را بررسی و تأیید کنید.
[L1952] 🖥 نام سرور: {esc(d.name)}
[L1953] 📍 لوکیشن: {srvLoc(d)}
[L1954] 🌐 آدرس پنل: {code(d.url ?? "")}
[L1955] 👤 نام کاربری: {esc(d.user)}
[L1956] 🔑 رمز پنل: ••••••••
[L1957] 🔗 دامنه اشتراک: {code(srvSubHost(d))}
[L1958] 🔢 شماره ورودی: {esc(d.inbound)}
[L1959] 💵 قیمت: {fa(d.price ?? 0)} تومان / گیگابایت / روز
[L1960] 📡 لینک اشتراک: {code(`${srvSubHost(d)}:2096/sub`)}
[L1961] 🔒 رمزنگاری: بله
[L1963] 💡 مقدارهای ثابت (پورت، مسیر، رمزنگاری) را بعداً از «⚙️ تنظیمات سرور» می‌توانید تغییر دهید.
[L1965] ✅ ثبت سرور
[L1965] ✏️ ویرایش
```

**Buttons:**
```
[ ✅ ثبت سرور ] → admin:srvwok
[ ✏️ ویرایش ] → admin:srvwe
```

#### srvAccept()
**File:** `src/lib/bot/admin.ts`

```
[L1976] ⚠️ مقدار خالی است.
[L1985] ⚠️ ایموجی پرچم بفرستید.
[L1989] ⚠️ آدرس باید با http یا https شروع شود.
[L1994] ⚠️ آدرس پنل نامعتبر است.
[L1997] ⚠️ آدرس پنل نباید شامل رمز یا پارامتر باشد.
[L2013] ⚠️ دامنه معتبر بفرستید.
[L2019] ⚠️ فقط عدد بفرستید.
[L2025] ⚠️ فقط عدد بفرستید.
```

#### srvWizardText()
**File:** `src/lib/bot/admin.ts`

```
[L2054] ℹ️ از دکمه‌های زیر پیام استفاده کنید.
```

#### srvQuickText()
**File:** `src/lib/bot/admin.ts`

```
[L2085] ⚠️ تعداد فیلدها نادرست است ({fa(parts.length)} از ۹ فیلد). {SRV_QUICK_FIELDS}
[L2094] {warning} ({SRV_STEP_DEF[step - 1]!.label})
```

#### srvSave()
**File:** `src/lib/bot/admin.ts`

```
[L2115] 🔁 تلاش دوباره
[L2119] ⏳ در حال تست اتصال
[L2119] ورود به پنل و بررسی Inbound…
[L2149] 🔴 اتصال به پنل ناموفق بود
[L2150] سرور ثبت نشد.
[L2151] ⚠️
[L2151] خطا
[L2152] اطلاعات را بررسی کنید و دوباره تلاش کنید.
[L2174] <b>✅ سرور ثبت شد</b>
[L2175] 🖥 نام سرور: {esc(d.name)}
📍 لوکیشن: {srvLoc(d)}
[L2176] 💡 می‌توانید از بخش «🖥 سرورها» آن را مدیریت کنید.
```

**Buttons:**
```
[ 🔁 تلاش دوباره ] → admin:srvwok
```

#### SRV_QUICK_FIELDS()
**File:** `src/lib/bot/admin.ts`

```
[L2184] نام | لوکیشن | پرچم | آدرس پنل | نام کاربری | رمز | دامنهٔ اشتراک (یا -) | شماره ورودی | قیمت
```

#### srvQuickPrompt()
**File:** `src/lib/bot/admin.ts`

```
[L2187] ⚡ افزودن سریع سرور
[L2188] یک خط با `|` جدا شده بفرستید؛ دقیقاً به همین ترتیب:
[L2191] مثال: {code("Germany-01 | Frankfurt | 🇩🇪 | https://panel.example.com:2053 | admin | Secret123 | - | 1 | 150")} — دامنهٔ اشتراک را «-» بگذارید تا همان آدرس پنل استفاده شود.
```

#### srvWizardRoute()
**File:** `src/lib/bot/admin.ts`

```
[L2205] ➕ افزودن سرور
[L2206] روش افزودن سرور جدید را انتخاب کنید.
[L2209] «مرحله به مرحله» شما را قدم‌به‌قدم راهنمایی می‌کند؛ «افزودن سریع» همهٔ اطلاعات را در یک خط می‌گیرد.
[L2214] 🧙 مرحله به مرحله
[L2215] ⚡ افزودن سریع
[L2224] ⚠️ حساب مدیر پیدا نشد
[L2224] ابتدا /start را ارسال کنید.
[L2232] ⚠️ حساب مدیر پیدا نشد
[L2232] ابتدا /start را ارسال کنید.
[L2246] ❌ عملیات لغو شد.
```

**Buttons:**
```
[ 🧙 مرحله به مرحله ] → admin:srvaddw
[ ⚡ افزودن سریع ] → admin:srvaq
```

#### FR()
**File:** `src/lib/bot/admin.ts`

```
[L2283] {emoji} {label} : {typeof value === "number" ? fa(value) : value}
```

#### userLink()
**File:** `src/lib/bot/admin.ts`

```
[L2287] <a href="tg://user?id={esc(u.telegramId)}">{payUserName(u)}</a>
```

#### span()
**File:** `src/lib/bot/admin.ts`

```
[L2297] {fa(m)} دقیقه
[L2299] {fa(Math.floor(m / 60))} ساعت
[L2300] {fa(Math.floor(m / 1440))} روز
```

#### financeSummaryText()
**File:** `src/lib/bot/admin.ts`

```
[L2329] 💰 مالی
[L2330] خلاصه‌ی امروز و وضعیت پرداخت‌ها.
[L2333] 💵
[L2333] فروش امروز
[L2334] 🟡
[L2334] پرداخت در انتظار
[L2334] {nOr(s.pending)} ({mOr(s.pendingAmount)})
[L2335] 👛
[L2335] مجموع کیف پول‌ها
[L2336] 🔁
[L2336] بازگشت وجه این ماه
[L2337] 📈
[L2337] روند ۷ روز اخیر
[L2342] بخشی از اطلاعات الان در دسترس نیست و با «—» نشان داده شده است. چند ثانیه بعد دوباره بروزرسانی کنید.
[L2344] پرداخت‌های در انتظار را زودتر بررسی کنید.
```

#### financeKb()
**File:** `src/lib/bot/admin.ts`

```
[L2390] {KEEP_ROW}💳 پرداخت‌ها
[L2391] 🧾 تراکنش‌ها
[L2394] {KEEP_ROW}👛 کیف پول
[L2395] ↩️ بازگشت وجه
[L2398] {KEEP_ROW}📈 گزارش مالی
[L2399] ⚙️ تنظیمات کارت
```

**Buttons:**
```
[ {KEEP_ROW}💳 پرداخت‌ها ] → admin:fpay:0
[ 🧾 تراکنش‌ها ] → admin:ftx:0
[ {KEEP_ROW}👛 کیف پول ] → admin:fw
[ ↩️ بازگشت وجه ] → admin:fref:0
[ {KEEP_ROW}📈 گزارش مالی ] → admin:rep
[ ⚙️ تنظیمات کارت ] → admin:paycfg
```

#### walletOverviewText()
**File:** `src/lib/bot/admin.ts`

```
[L2408] 👛 کیف پول کاربران
[L2409] وضعیت کلی موجودی کیف پول‌های تمام کاربران.
[L2412] 👛
[L2412] مجموع موجودی
[L2413] 💵
[L2413] مجموع واریزی‌های امروز
[L2414] 💵
[L2414] مجموع برداشت‌های امروز
[L2417] برای شارژ یا کسر موجودی یک کاربر خاص، از پروفایل همان کاربر استفاده کنید.
```

#### refundList()
**File:** `src/lib/bot/admin.ts`

```
[L2457] ↩️ بازگشت‌های وجه
[L2458] فهرست سفارش‌هایی که لغو و مبلغشان بازگردانده شده است.
[L2461] 🔁
[L2461] بازگشت این ماه
[L2462] 📄
[L2462] صفحه
[L2462] {fa(page + 1)} از {fa(pages(total, TX_PAGE))}
[L2465] هر بازگشت وجه از طریق لغو سفارش ثبت می‌شود.
[L2468] ℹ️ هنوز بازگشت وجهی ثبت نشده است
[L2471] با لغو اولین سفارش، در همین‌جا نشان داده می‌شود.
[L2479] {KEEP_ROW}{txRowLabel(t)}
```

#### finPager()
**File:** `src/lib/bot/admin.ts`

```
[L2491] ⬅️ قبلی
[L2491] {base}:{page - 1}
[L2492] بعدی ➡️
[L2492] {base}:{page + 1}
[L2493] {KEEP_ROW}{row[0][0]}
```

#### pendingListText()
**File:** `src/lib/bot/admin.ts`

```
[L2501] ⏳ رسیدهای در انتظار
[L2502] ✅ همه‌ی رسیدها بررسی شده‌اند.
[L2504] رسید جدید که برسد، فوراً برای شما اعلان می‌آید.
[L2507] ⏳ رسیدهای در انتظار
[L2508] پرداخت‌هایی که منتظر تأیید شما هستند.
[L2509] 📥
[L2509] تعداد
[L2509] ⏱
[L2509] قدیمی‌ترین
[L2510] برای بررسی، روی رسید بزنید.
```

#### pendingList()
**File:** `src/lib/bot/admin.ts`

```
[L2549] {KEEP_ROW}{p.public_id} · {fa(Number(p.amount_toman))} · {span(new Date(p.created_at))}
```

**Buttons:**
```
[ {KEEP_ROW}{p.public_id} · {fa(Number(p.amount_toman))} · {span(new Date(p.created_at))} ] → admin:pay:{p.id}
```

#### TX_FILTERS()
**File:** `src/lib/bot/admin.ts`

```
[L2561] 🧾 تراکنش‌های امروز
[L2562] 🧾 تراکنش‌های ۷ روز اخیر
[L2563] ✅ تراکنش‌های موفق
[L2564] ❌ تراکنش‌های ناموفق
[L2566] ⏳ تراکنش‌های در انتظار
[L2569] 📆 تراکنش‌های این ماه
```

#### txEmoji()
**File:** `src/lib/bot/admin.ts`

```
[L2573] ✅
[L2575] ⏳
[L2576] ❌
```

#### transactionsSummaryText()
**File:** `src/lib/bot/admin.ts`

```
[L2579] 🧾 تراکنش‌ها
[L2580] مشاهده، جستجو و خروجی گرفتن از تراکنش‌های مالی.
[L2583] 📅
[L2583] امروز
[L2584] 🗓
[L2584] ۷ روز اخیر
[L2585] 📆
[L2585] این ماه
[L2588] برای بررسی دقیق‌تر از فیلتر یا جستجو استفاده کنید.
```

#### transactionsHomeKb()
**File:** `src/lib/bot/admin.ts`

```
[L2594] {KEEP_ROW}📅 امروز
[L2595] 🗓 ۷ روز اخیر
[L2598] {KEEP_ROW}📆 این ماه
[L2599] 🎯 بازه دلخواه
[L2602] {KEEP_ROW}🧮 فیلتر نوع
[L2603] 🔍 جستجو
[L2605] {KEEP_ROW}📤 خروجی
[L2606] {KEEP_ROW}🔙 بازگشت
```

**Buttons:**
```
[ {KEEP_ROW}📅 امروز ] → admin:ftf:today:0
[ 🗓 ۷ روز اخیر ] → admin:ftf:week:0
[ {KEEP_ROW}📆 این ماه ] → admin:ftf:month:0
[ 🎯 بازه دلخواه ] → admin:ftc
[ {KEEP_ROW}🧮 فیلتر نوع ] → admin:fttypes
[ 🔍 جستجو ] → admin:fts
[ {KEEP_ROW}📤 خروجی ] → admin:ftexport
[ {KEEP_ROW}🔙 بازگشت ] → admin:fin
```

#### txFiltered()
**File:** `src/lib/bot/admin.ts`

```
[L2629] 🧾 تراکنش‌های کاربر
[L2632] 🧾 تراکنش‌های بازه دلخواه
[L2652] 🧾 تراکنش‌ها
[L2652] موردی با این فیلتر پیدا نشد.
[L2652] فیلتر یا بازه را عوض کنید.
[L2660] 📄
[L2660] صفحه
[L2660] {fa(page + 1)} از {fa(pages(total))}
[L2661] برای دیدن جزئیات، روی تراکنش بزنید.
[L2666] {KEEP_ROW}{txEmoji(p.status)} {p.public_id} · {fa(Number(p.amount_toman))}
```

**Buttons:**
```
[ {KEEP_ROW}{txEmoji(p.status)} {p.public_id} · {fa(Number(p.amount_toman))} ] → admin:pay:{p.id}
```

#### TX_SEARCH()
**File:** `src/lib/bot/admin.ts`

```
[L2676] 🔍 جستجوی تراکنش
[L2677] شناسه (مثل AX-482917) یا آیدی عددی کاربر را بفرستید.
[L2679] حروف کوچک و بزرگ فرقی ندارد.
```

#### TX_NOT_FOUND()
**File:** `src/lib/bot/admin.ts`

```
[L2682] ⚠️ نتیجه‌ای پیدا نشد
[L2683] شناسه یا آیدی واردشده در سیستم نیست.
[L2685] فرمت درست: AX-482917
```

#### TX_CUSTOM_PROMPT()
**File:** `src/lib/bot/admin.ts`

```
[L2688] 🎯 بازه دلخواه
[L2689] تاریخ شروع و پایان شمسی را در دو خط بفرستید.
[L2691] مثال: ۱۴۰۵/۰۹/۰۱ و در خط بعد ۱۴۰۵/۰۹/۱۲
```

#### cell()
**File:** `src/lib/bot/admin.ts`

```
[L2703] '{text}
[L2704] "{safe.replace(/"/g, '""')}"
```

#### transactionsCsv()
**File:** `src/lib/bot/admin.ts`

```
[L2709] شناسه
[L2709] تاریخ
[L2709] ساعت
[L2709] مبلغ (تومان)
[L2709] وضعیت
[L2709] روش پرداخت
```

#### exportTransactions()
**File:** `src/lib/bot/admin.ts`

```
[L2742] 📤 خروجی تراکنش‌ها
[L2743] هنوز تراکنشی برای خروجی گرفتن ثبت نشده است.
[L2745] پس از ثبت تراکنش دوباره تلاش کنید.
[L2756] 📤 خروجی تراکنش‌ها
[L2757] فهرست تراکنش‌های مالی.
[L2758] 🧾
[L2758] تعداد
[L2759] فایل را برای بررسی تراکنش‌ها نگه دارید.
```

#### REPORT_RANGES()
**File:** `src/lib/bot/admin.ts`

```
[L2768] امروز
[L2769] دیروز
[L2770] ۷ روز
[L2771] این ماه
```

#### revenueReportText()
**File:** `src/lib/bot/admin.ts`

```
[L2786] 📊 گزارش درآمد
[L2787] در این بازه پرداختی ثبت نشده است.
[L2789] بازه‌ی دیگری را امتحان کنید.
[L2793] 📊 گزارش درآمد · {label}
[L2797] 📈
[L2797] درآمد خالص
[L2797] <b>{money(net)}</b>
[L2798] 🛒
[L2798] فروش خرید جدید
[L2799] 🔄
[L2799] فروش تمدید
[L2800] 🎟
[L2800] تخفیف‌های اعمال‌شده
[L2801] ↩️
[L2801] برگشت وجه
[L2801] ‎−{fa(r.refunds)} تومان
[L2802] 🧾
[L2802] تعداد پرداخت موفق
[L2803] 💳
[L2803] شارژ کیف‌پول
[L2804] 🎁
[L2804] پاداش دعوت پرداخت‌شده
[L2809] برای بازه‌ی قبل داده‌ای برای مقایسه نیست.
[L2810] مقایسه با بازه‌ی قبل: ‎{cmp >= 0 ? "+" : "−"}{fa(Math.abs(cmp))}٪
```

#### revenueReport()
**File:** `src/lib/bot/admin.ts`

```
[L2820] 📊 گزارش درآمد
[L2821] بازه‌ی گزارش را انتخاب کنید.
[L2823] درآمد خالص = فروش منهای برگشت وجه.
[L2827] {KEEP_ROW}📅 امروز
[L2828] 🗓 دیروز
[L2831] {KEEP_ROW}📆 ۷ روز
[L2832] 🗓 این ماه
[L2875] {KEEP_ROW}📆 تغییر بازه
[L2886] ⚠️ گزارش ساخته نشد
[L2887] محاسبه با خطا روبه‌رو شد.
[L2889] چند لحظه بعد دوباره تلاش کنید.
```

**Buttons:**
```
[ {KEEP_ROW}📅 امروز ] → admin:frep:today
[ 🗓 دیروز ] → admin:frep:yday
[ {KEEP_ROW}📆 ۷ روز ] → admin:frep:week
[ 🗓 این ماه ] → admin:frep:month
[ {KEEP_ROW}📆 تغییر بازه ] → admin:frep
[ 🔄 بروزرسانی ] → admin:frep:{key}
[ 🔄 تلاش مجدد ] → admin:frep:{key}
```

#### renewalNoticeText()
**File:** `src/lib/bot/admin.ts`

```
[L2899] ♻️ سرویس شما تمدید شد
[L2900] سرویس شما توسط مدیریت تمدید شد. ✅
[L2903] 🆔
[L2903] شناسه سرویس
[L2904] ➕
[L2904] مدت تمدید
[L2904] {fa(days)} روز
[L2905] 📅
[L2905] پایان جدید
[L2908] می‌توانید مصرف و جزئیات سرویس را از دکمه‌های زیر ببینید.
```

#### renewalNoticeKb()
**File:** `src/lib/bot/admin.ts`

```
[L2913] {KEEP_ROW}📦 جزئیات سرویس
[L2914] 🔙 بازگشت
```

**Buttons:**
```
[ {KEEP_ROW}📦 جزئیات سرویس ] → service:view:{serviceId}
[ 🔙 بازگشت ] → menu:services
```

#### PAY_LIST_STATUS()
**File:** `src/lib/bot/admin.ts`

```
[L2920] ✅
[L2920] تأییدشده
[L2921] 🟡
[L2921] در انتظار
[L2922] 🔴
[L2922] ردشده
[L2923] 🟡
[L2923] در انتظار رسید
[L2924] ⚪
[L2924] منقضی
```

#### paymentListLabel()
**File:** `src/lib/bot/admin.ts`

```
[L2927] ⚪
[L2928] {e} | {l} | {publicId}
```

#### paymentsListText()
**File:** `src/lib/bot/admin.ts`

```
[L2939] ℹ️ پرداختی ثبت نشده است
[L2942] با ثبت اولین پرداخت کارت‌به‌کارت، در همین‌جا نشان داده می‌شود.
[L2945] 💳 پرداخت‌ها
[L2946] فهرست پرداخت‌های کارت‌به‌کارت کاربران.
[L2949] 🟡
[L2949] در انتظار
[L2950] ✅
[L2950] تأییدشده
[L2951] 🔴
[L2951] ردشده
[L2952] 📄
[L2952] صفحه
[L2952] {fa(page + 1)} از {fa(pages(total))}
[L2955] برای بررسی رسید و تأیید یا رد، روی هر پرداخت بزنید.
```

#### paymentsListKb()
**File:** `src/lib/bot/admin.ts`

```
[L2965] ⬅️ قبلی
[L2965] {base}:{page - 1}
[L2966] بعدی ➡️
[L2966] {base}:{page + 1}
[L2967] {KEEP_ROW}{pager[0][0]}
[L2970] {KEEP_ROW}🟡 در انتظار
[L2971] ✅ تأییدشده
[L2974] {KEEP_ROW}🔴 ردشده
[L2975] همه
[L2978] {KEEP_ROW}{paymentListLabel(p.status, p.public_id)}
```

**Buttons:**
```
[ {KEEP_ROW}🟡 در انتظار ] → admin:fpay:pending:0
[ ✅ تأییدشده ] → admin:fpay:approved:0
[ {KEEP_ROW}🔴 ردشده ] → admin:fpay:rejected:0
[ همه ] → admin:fpay:0
[ {KEEP_ROW}{paymentListLabel(p.status, p.public_id)} ] → admin:pay:{p.id}
```

#### REJECT_REASONS()
**File:** `src/lib/bot/admin.ts`

```
[L3020] رسید نامعتبر است
[L3021] مبلغ مطابقت ندارد
[L3022] پرداخت نشده
[L3023] رسید تکراری
[L3024] واریز به کارت دیگری
```

#### adminName()
**File:** `src/lib/bot/admin.ts`

```
[L3035] {r.first_name} {r.last_name ?? ""}
```

#### payUserName()
**File:** `src/lib/bot/admin.ts`

```
[L3038] {u.firstName} {u.lastName ?? ""}
```

#### alreadyHandled()
**File:** `src/lib/bot/admin.ts`

```
[L3040] تأیید
[L3040] رد
[L3040] بررسی
[L3046] ⚠️ قبلاً رسیدگی شده
[L3047] این پرداخت را «{reviewer}» در {at} {verb} کرده است.
[L3049] برای جزئیات دوباره وارد شوید.
[L3051] 🧾 جزئیات پرداخت
```

**Buttons:**
```
[ 🧾 جزئیات پرداخت ] → admin:pay:{p.id}
```

#### paymentDetail()
**File:** `src/lib/bot/admin.ts`

```
[L3149] ℹ️ پرداخت پیدا نشد
[L3149] این پرداخت وجود ندارد.
[L3149] شناسهٔ پرداخت را بررسی کنید.
[L3154] ⚪
[L3158] 🧾 جزئیات پرداخت
[L3159] اطلاعات کامل این پرداخت کارت‌به‌کارت.
[L3162] 🆔
[L3162] پرداخت
[L3163] 👤
[L3163] کاربر
[L3164] 💰
[L3164] مبلغ
[L3165] 💳
[L3165] کارت مقصد
[L3165] {esc(card.bank)} · {last4(card.cardNumber)}
[L3166] وضعیت
[L3167] 📅
[L3167] ثبت
[L3168] 📝
[L3168] دلیل
[L3173] رسید را بررسی و تأیید یا رد کنید.
[L3174] برای بررسی سابقه، پروفایل کاربر را ببینید.
[L3180] {KEEP_ROW}✅ تأیید
[L3181] ❌ رد
[L3184] {KEEP_ROW}🖼️ مشاهده رسید
```

**Buttons:**
```
[ {KEEP_ROW}✅ تأیید ] → admin:payok:{p.id}
[ ❌ رد ] → admin:payno:{p.id}
[ {KEEP_ROW}🖼️ مشاهده رسید ] → admin:payimg:{p.id}
```

#### approveConfirm()
**File:** `src/lib/bot/admin.ts`

```
[L3194] ℹ️ پرداخت پیدا نشد
[L3194] این پرداخت وجود ندارد.
[L3194] شناسهٔ پرداخت را بررسی کنید.
[L3202] ⚠️ تأیید پرداخت
[L3203] لطفاً جزئیات را بررسی و تأیید کنید.
[L3206] 👤
[L3206] کاربر
[L3207] 💰
[L3207] مبلغ
[L3208] 🧾
[L3208] کد پیگیری
[L3211] با تأیید، مبلغ خودکار به کیف پول کاربر اضافه می‌شود.
[L3214] ✅ بله، تأیید می‌کنم
[L3215] ❌ انصراف
```

**Buttons:**
```
[ ✅ بله، تأیید می‌کنم ] → admin:payokc:{p.id}
[ ❌ انصراف ] → admin:pay:{p.id}
```

#### approvePayment()
**File:** `src/lib/bot/admin.ts`

```
[L3248] ✅ پرداخت تأیید شد
[L3249] مبلغ زیر به کیف پول کاربر اضافه می‌شود.
[L3252] 👤
[L3252] کاربر
[L3253] 💰
[L3253] مبلغ
[L3254] 👛
[L3254] موجودی بعد از شارژ
[L3255] 🕐
[L3255] زمان
[L3259] این عملیات در لاگ ثبت می‌شود.
[L3260] پرداخت ثبت شد ولی پیام به کاربر نرسید؛ موجودی او بدون مشکل شارژ شد.
[L3270] {KEEP_ROW}👤 پروفایل کاربر
```

**Buttons:**
```
[ {KEEP_ROW}👤 پروفایل کاربر ] → admin:u:{p.userId}
```

#### rejectPayment()
**File:** `src/lib/bot/admin.ts`

```
[L3342] ❌ پرداخت رد شد
[L3346] 👤
[L3346] کاربر
[L3347] 💰
[L3347] مبلغ
[L3348] 📝
[L3348] دلیل
[L3351] دلیل برای کاربر ارسال شد.
[L3351] پرداخت رد شد ولی پیام به کاربر نرسید.
[L3361] {KEEP_ROW}👤 پروفایل کاربر
```

**Buttons:**
```
[ {KEEP_ROW}👤 پروفایل کاربر ] → admin:u:{p.userId}
```

#### BANKS()
**File:** `src/lib/bot/admin.ts`

```
[L3368] ملی
[L3369] ملت
[L3370] صادرات
[L3371] پاسارگاد
[L3372] سامان
[L3373] سایر
```

#### maskCard()
**File:** `src/lib/bot/admin.ts`

```
[L3376] •••• {num.slice(-4).replace(/\d/g, (d) => String.fromCharCode(0x06f0 + Number(d)))}
```

#### payConfig()
**File:** `src/lib/bot/admin.ts`

```
[L3385] ⚙️ تنظیمات کارت پذیرنده
[L3386] هنوز کارتی برای دریافت پرداخت ثبت نشده است.
[L3388] با دکمهٔ زیر، کارت خود را ثبت کنید.
[L3390] ➕ ثبت کارت
[L3398] ⚙️ تنظیمات کارت پذیرنده
[L3399] اطلاعات کارت دریافت پرداخت و قوانین سفارش را مدیریت کنید.
[L3402] 💳
[L3402] شماره کارت
[L3403] 👤
[L3403] صاحب کارت
[L3404] 🟢
[L3404] ⚪
[L3404] وضعیت
[L3404] فعال
[L3404] غیرفعال
[L3405] 📉
[L3405] حداقل سفارش
[L3406] 📈
[L3406] حداکثر سفارش
[L3407] ⏳
[L3407] مهلت پرداخت
[L3407] {fa(s.windowMinutes)} دقیقه
[L3410] کاربران این کارت را برای واریز می‌بینند.
[L3414] {KEEP_ROW}✏️ ویرایش کارت
[L3416] ⚪ غیرفعال کردن
[L3417] 🟢 فعال کردن
[L3420] {KEEP_ROW}📉 حداقل
[L3421] 📈 حداکثر
[L3423] ⏳ مهلت پرداخت
```

**Buttons:**
```
[ ➕ ثبت کارت ] → admin:cardadd
[ {KEEP_ROW}✏️ ویرایش کارت ] → admin:cardedit:{card.id}
[ ⚪ غیرفعال کردن ] → admin:cardtg:{card.id}
[ 🟢 فعال کردن ] → admin:cardtg:{card.id}
[ {KEEP_ROW}📉 حداقل ] → admin:paymin
[ 📈 حداکثر ] → admin:paymax
[ ⏳ مهلت پرداخت ] → admin:paywin
```

#### cardsList()
**File:** `src/lib/bot/admin.ts`

```
[L3433] 💳 کارت‌ها
[L3434] کارت‌های دریافت پرداخت.
[L3435] 🔢
[L3435] تعداد
[L3436] یک کارت را انتخاب کنید.
[L3436] هنوز کارتی ثبت نشده است.
[L3440] {c.enabled ? "🟢" : "⚪"} {c.bank} · {last4(c.cardNumber)}
[L3442] ➕ افزودن کارت
```

**Buttons:**
```
[ {c.enabled ? "🟢" : "⚪"} {c.bank} · {last4(c.cardNumber)} ] → admin:card:{c.id}
[ ➕ افزودن کارت ] → admin:cardadd
```

#### cardDetail()
**File:** `src/lib/bot/admin.ts`

```
[L3451] 💳 {esc(c.bank)} · {last4(c.cardNumber)}
[L3452] 💳
[L3452] شماره کارت
[L3453] 👤
[L3453] صاحب کارت
[L3454] 🟢
[L3454] وضعیت
[L3454] فعال
[L3454] غیرفعال
[L3455] 💰
[L3455] دریافتی کل
[L3456] 🧾
[L3456] تعداد پرداخت
[L3460] ✏️ ویرایش
[L3462] ⚪ غیرفعال کردن
[L3463] 🟢 فعال کردن
[L3465] 🗑️ حذف
```

**Buttons:**
```
[ ✏️ ویرایش ] → admin:cardedit:{c.id}
[ ⚪ غیرفعال کردن ] → admin:cardtg:{c.id}
[ 🟢 فعال کردن ] → admin:cardtg:{c.id}
[ 🗑️ حذف ] → admin:carddel:{c.id}
```

#### cardConfirmText()
**File:** `src/lib/bot/admin.ts`

```
[L3472] ✅ کارت ذخیره شود؟
[L3476] 💳
[L3476] شماره کارت
[L3477] 👤
[L3477] صاحب کارت
[L3478] 🏦
[L3478] بانک
[L3481] بعد از ذخیره، این کارت برای دریافت پرداخت نمایش داده می‌شود.
```

#### bankKb()
**File:** `src/lib/bot/admin.ts`

```
[L3486] ملی
[L3487] ملت
[L3488] صادرات
[L3491] پاسارگاد
[L3492] سامان
[L3493] سایر
```

**Buttons:**
```
[ ملی ] → admin:cardbk:meli
[ ملت ] → admin:cardbk:mellat
[ صادرات ] → admin:cardbk:saderat
[ پاسارگاد ] → admin:cardbk:pasargad
[ سامان ] → admin:cardbk:saman
[ سایر ] → admin:cardbk:other
```

#### cardRoute()
**File:** `src/lib/bot/admin.ts`

```
[L3518] 🖼️ رسید پرداخت
[L3519] 🆔
[L3519] پرداخت
[L3519] 💰
[L3519] مبلغ
[L3567] ❌ رد پرداخت
[L3568] دلیل رد را انتخاب کنید.
[L3570] دلیل انتخاب‌شده مستقیم برای کاربر ارسال می‌شود.
[L3574] {KEEP_ROW}💰 مبلغ مطابقت ندارد
[L3575] 🧾 رسید نامعتبر است
[L3577] {KEEP_ROW}💳 واریز به کارت دیگری
[L3578] ✏️ دلیل دلخواه
[L3661] ⚠️ تأیید رد پرداخت
[L3662] پرداخت زیر رد شود؟ دلیل برای کاربر ارسال می‌شود.
[L3665] 👤
[L3665] کاربر
[L3666] 💰
[L3666] مبلغ
[L3667] 📝
[L3667] دلیل
[L3670] پس از تأیید، این دلیل برای کاربر ارسال می‌شود.
[L3673] ❌ بله، رد کن
[L3674] ↩️ انصراف
[L3687] ✏️ دلیل رد
[L3687] دلیل را بنویسید و بفرستید.
[L3687] حداکثر ۲۰۰ کاراکتر.
[L3715] ⚠️ شارژ کیف‌پول بسته می‌شود
[L3716] با خاموش‌کردن کارت‌به‌کارت، هیچ روشی برای شارژ باقی نمی‌ماند.
[L3718] مطمئن هستید؟
[L3721] {KEEP_ROW}✅ بله، خاموش شود
[L3722] ❌ انصراف
[L3741] 📉 حداقل سفارش
[L3741] حداقل مبلغ سفارش را به تومان بفرستید.
[L3741] مثال: 50000
[L3747] 📈 حداکثر سفارش
[L3747] حداکثر مبلغ سفارش را به تومان بفرستید.
[L3747] مثال: 5000000
[L3754] ⏳ مهلت پرداخت
[L3755] مهلت پرداخت را به دقیقه بفرستید.
[L3757] بین ۵ تا ۱۸۰ دقیقه؛ مثال: 30
[L3773] 💳 شماره کارت
[L3774] شماره‌ی ۱۶ رقمی کارت را بفرستید.
[L3776] با اعداد فارسی یا انگلیسی، بدون فاصله.
[L3786] 💳 شماره کارت
[L3787] شماره‌ی ۱۶ رقمی کارت را بفرستید.
[L3789] با اعداد فارسی یا انگلیسی، بدون فاصله.
[L3803] ⚠️ غیرفعالسازی کارت
[L3804] کارت {esc(card.bank)} · {last4(card.cardNumber)} غیرفعال شود؟ کاربران دیگر نمی‌توانند با این کارت پرداخت کنند.
[L3806] می‌توانید بعداً دوباره فعالش کنید.
[L3809] ⚪ تأیید غیرفعال‌سازی
[L3810] ❌ انصراف
[L3846] ✅ کارت غیرفعال شد
[L3849] تا فعالسازی دوباره، کاربران این کارت را نمی‌بینند.
[L3866] ⚠️ حذف ممکن نیست
[L3867] {fa(open)} پرداخت باز روی این کارت ثبت شده است.
[L3868] ابتدا پرداخت‌ها را بررسی کنید یا کارت را غیرفعال کنید.
[L3878] ⚠️ حذف کارت
[L3879] آیا از حذف کارت {esc(card.bank)} · {last4(card.cardNumber)} مطمئن هستید؟
[L3880] سابقه‌ی پرداخت‌ها حفظ می‌شود.
[L3883] 🗑️ تأیید حذف
[L3884] ❌ انصراف
[L3899] ✅ کارت حذف شد
[L3899] کارت {esc(card.bank)} · {last4(card.cardNumber)} حذف شد.
[L3917] ⌛ زمان عملیات تمام شد
[L3918] دوباره از ثبت کارت شروع کنید.
[L3920] از دکمهٔ «➕ ثبت کارت» دوباره شروع کنید.
[L3922] ➕ ثبت کارت
[L3934] ✅ ذخیره
[L3952] ⌛ زمان عملیات تمام شد
[L3953] دوباره از ثبت کارت شروع کنید.
[L3955] از دکمهٔ «➕ ثبت کارت» دوباره شروع کنید.
[L3957] ➕ ثبت کارت
[L3994] ✅ کارت ذخیره شد
[L3998] 🏦
[L3998] بانک
[L3999] 💳
[L3999] شماره
[L4000] 👤
[L4000] صاحب کارت
[L4003] این کارت از الان برای پرداخت‌های جدید نمایش داده می‌شود.
```

**Buttons:**
```
[ {KEEP_ROW}💰 مبلغ مطابقت ندارد ] → admin:paynor:{p.id}:amt
[ 🧾 رسید نامعتبر است ] → admin:paynor:{p.id}:inv
[ {KEEP_ROW}💳 واریز به کارت دیگری ] → admin:paynor:{p.id}:card
[ ✏️ دلیل دلخواه ] → admin:payrc:{p.id}
[ ❌ بله، رد کن ] → admin:paynord:{p.id}:{c}
[ ↩️ انصراف ] → admin:payno:{p.id}
[ {KEEP_ROW}✅ بله، خاموش شود ] → admin:paytgoff
[ ❌ انصراف ] → admin:paycfg
[ ⚪ تأیید غیرفعال‌سازی ] → admin:cardtgoff:{card.id}
[ ❌ انصراف ] → admin:paycfg
[ 🗑️ تأیید حذف ] → admin:carddelok:{card.id}
[ ❌ انصراف ] → admin:card:{card.id}
[ ➕ ثبت کارت ] → admin:cardadd
[ ✅ ذخیره ] → admin:cardsave
[ ➕ ثبت کارت ] → admin:cardadd
```

#### cardSettingError()
**File:** `src/lib/bot/admin.ts`

```
[L4028] یک عدد مثبت بفرستید.
[L4029] حداقل باید کمتر از حداکثر باشد.
[L4030] حداکثر باید بیشتر از حداقل باشد.
[L4031] مهلت باید بین ۵ تا ۱۸۰ دقیقه باشد.
```

#### cardText()
**File:** `src/lib/bot/admin.ts`

```
[L4053] ⚠️ دلیل نامعتبر
[L4053] دلیل باید بین ۱ تا ۲۰۰ کاراکتر باشد.
[L4053] دوباره بفرستید.
[L4066] ⚠️ دلیل نامعتبر
[L4066] دلیل باید بین ۱ تا ۲۰۰ کاراکتر باشد.
[L4066] دوباره بفرستید.
[L4085] admin:paynocustom:{m[1]}:{Buffer.from(reason, "utf8").toString("base64")}
[L4090] ⚠️ تأیید رد پرداخت
[L4091] پرداخت زیر رد شود؟ دلیل برای کاربر ارسال می‌شود.
[L4094] 👤
[L4094] کاربر
[L4095] 💰
[L4095] مبلغ
[L4096] 📝
[L4096] دلیل
[L4099] پس از تأیید، این دلیل برای کاربر ارسال می‌شود.
[L4101] ❌ بله، رد کن
[L4101] ↩️ انصراف
[L4115] ⚠️ مقدار نامعتبر
[L4118] دوباره بفرستید، مثال: 30
[L4118] عدد دیگری بفرستید.
[L4136] حداقل سفارش جدید
[L4138] حداکثر سفارش جدید
[L4139] مهلت پرداخت جدید
[L4140] 📉
[L4140] 📈
[L4140] ⏳
[L4144] ✅ تنظیمات ذخیره شد
[L4146] {fa(value)} دقیقه
[L4147] از پرداخت بعدی اعمال می‌شود.
[L4147] از سفارش بعدی اعمال می‌شود.
[L4161] ⚠️ شماره کارت نامعتبر
[L4162] شماره‌ی کارت باید ۱۶ رقم باشد.
[L4164] فقط عدد، بدون فاصله یا خط فاصله.
[L4177] 👤 نام صاحب کارت
[L4178] نام و نام خانوادگی صاحب کارت را بنویسید.
[L4180] دقیقاً مطابق نام ثبت‌شده روی کارت باشد.
[L4204] 🏦 بانک
[L4205] نام بانک را بنویسید یا انتخاب کنید.
[L4207] اگر بانک در لیست نیست، نامش را تایپ کنید.
[L4232] ✅ ذخیره
[L4250] ✅ کارت ذخیره شد
[L4250] نام صاحب کارت تغییر کرد.
```

**Buttons:**
```
[ ❌ بله، رد کن ] → admin:paynocustok:{m[1]}
[ ↩️ انصراف ] → admin:payno:{m[1]}
[ ✅ ذخیره ] → admin:cardsave
```

#### ordersHome()
**File:** `src/lib/bot/admin.ts`

```
[L4267] 🧾 مدیریت سفارش‌ها
[L4268] پیگیری و مدیریت سفارش‌های کاربران.
[L4271] 🧾
[L4271] کل سفارش‌ها
[L4272] 💵
[L4272] پرداخت‌شده
[L4273] 🟡
[L4273] در حال پردازش
[L4274] ✅
[L4274] تکمیل‌شده
[L4275] 🔴
[L4275] ناموفق
[L4279] هنوز سفارشی ثبت نشده است.
[L4281] {fa(failed)} سفارش ناموفق نیازمند بررسی است.
[L4283] {fa(proc)} سفارش در حال پردازش است.
[L4284] همه سفارش‌ها با موفقیت پردازش شده‌اند.
[L4288] 📋 همه سفارش‌ها
[L4289] 💵 پرداخت‌شده
[L4292] 🟡 در حال پردازش
[L4293] 🔴 ناموفق
```

**Buttons:**
```
[ 📋 همه سفارش‌ها ] → admin:ol:all:0
[ 💵 پرداخت‌شده ] → admin:ol:paid:0
[ 🟡 در حال پردازش ] → admin:ol:provisioning:0
[ 🔴 ناموفق ] → admin:ol:failed:0
```

#### ORDER_TITLE()
**File:** `src/lib/bot/admin.ts`

```
[L4301] 📋 همه سفارش‌ها
[L4302] 💵 سفارش‌های پرداخت‌شده
[L4303] 🟡 سفارش‌های در حال پردازش
[L4304] 🔴 سفارش‌های ناموفق
```

#### ordersList()
**File:** `src/lib/bot/admin.ts`

```
[L4320] 🧾 سفارش‌ها
[L4321] فهرست سفارش‌ها، جدیدترین اول.
[L4323] برای مشاهده جزئیات روی هر سفارش بزنید.
[L4323] سفارشی در این بخش وجود ندارد.
```

**Buttons:**
```
[ {orderItemLabel(s.publicId, s.status)} ] → admin:o:{s.id}
```

#### orderDetail()
**File:** `src/lib/bot/admin.ts`

```
[L4342] ℹ️ سفارش پیدا نشد
[L4342] سفارش مورد نظر در سیستم وجود ندارد.
[L4352] 📦 جزئیات سرویس
[L4354] ↩️ لغو و بازگشت وجه
```

**Buttons:**
```
[ 📦 جزئیات سرویس ] → admin:s:{id}
[ 🔄 بروزرسانی ] → admin:o:{id}
[ ↩️ لغو و بازگشت وجه ] → admin:ocan:{id}
```

#### orderDetailText()
**File:** `src/lib/bot/admin.ts`

```
[L4368] 🟡
[L4368] در حال پردازش
[L4370] 🔴
[L4370] ناموفق
[L4372] ⚪
[L4372] متوقف
[L4373] ✅
[L4373] تکمیل‌شده
[L4374] ⚪
[L4374] ⚪
[L4374] ثبت نشده
[L4376] 🧾 جزئیات سفارش
[L4377] اطلاعات کامل این سفارش.
[L4380] 🆔
[L4380] شناسه
[L4381] 👤
[L4381] کاربر
[L4381] #{s.userId}
[L4382] 🖥
[L4382] سرور
[L4382] {esc(srv.flag)} {esc(srv.name)}
[L4385] 📶
[L4385] حجم
[L4386] 📅
[L4386] مدت
[L4386] {fa(s.durationDays)} روز
[L4387] 💵
[L4387] مبلغ
[L4387] ثبت نشده
[L4390] پرداخت
[L4393] راه‌اندازی
[L4394]  ({esc(s.provisioningError)})
[L4396] سفارش
[L4400] می‌توانید سفارش را لغو و مبلغ را به کیف پول کاربر برگردانید.
[L4402] این سفارش ناموفق بوده است.
[L4403] این سفارش پردازش شده است.
```

#### RS()
**File:** `src/lib/bot/admin.ts`

```
[L4410] {emoji} {label}: {typeof value === "number" ? fa(value) : value || "—"}
```

#### tkE()
**File:** `src/lib/bot/admin.ts`

```
[L4411] ⚪
```

#### PRIO_E()
**File:** `src/lib/bot/admin.ts`

```
[L4413] ⚪
[L4413] 🟡
[L4413] 🟠
[L4413] 🔴
```

#### prioE()
**File:** `src/lib/bot/admin.ts`

```
[L4414] ⚪
```

#### thisTicket()
**File:** `src/lib/bot/admin.ts`

```
[L4416] 📋 همین درخواست
```

**Buttons:**
```
[ 📋 همین درخواست ] → admin:t:{id}
```

#### TM()
**File:** `src/lib/bot/admin.ts`

```
[L4427] <b>{title.slice(0, space)} {title.slice(space + 1)}</b>
[L4429] <blockquote>{esc(quote)}</blockquote>
```

#### ticketCodeRow()
**File:** `src/lib/bot/admin.ts`

```
[L4433] 🔖
[L4433] کد درخواست
```

#### ticketSavedKb()
**File:** `src/lib/bot/admin.ts`

```
[L4436] 📋 درخواست بعدی
```

**Buttons:**
```
[ 📋 درخواست بعدی ] → admin:tnext
```

#### ticketNotFound()
**File:** `src/lib/bot/admin.ts`

```
[L4439] ⚠️ درخواست یافت نشد
[L4440] این درخواست حذف شده یا قابل دسترس نیست.
[L4442] به فهرست درخواست‌ها برگردید.
```

#### ticketNotFoundKb()
**File:** `src/lib/bot/admin.ts`

```
[L4444] 📋 درخواست‌ها
```

**Buttons:**
```
[ 📋 درخواست‌ها ] → admin:sup
```

#### ticketWaiting()
**File:** `src/lib/bot/admin.ts`

```
[L4449] {fa(minutes)} دقیقه
[L4451] {fa(Math.floor(minutes / 60))} ساعت
[L4452] {fa(Math.floor(minutes / 1440))} روز
```

#### btn()
**File:** `src/lib/bot/admin.ts`

```
[L4461] {tkE(s)} {tkL(s)}
```

**Buttons:**
```
[ {tkE(s)} {tkL(s)} ] → admin:tl:{s}:0
```

#### supportHome()
**File:** `src/lib/bot/admin.ts`

```
[L4464] <b>💬 مرکز پشتیبانی</b>

مدیریت درخواست‌های پشتیبانی کاربران.
یکی از وضعیت‌ها را انتخاب کنید.

💡 در صورت وجود درخواست جدید، اطلاع داده می‌شود.
```

#### tWhen()
**File:** `src/lib/bot/admin.ts`

```
[L4476] ‏{JTIME.format(d)} | {JDATE.format(d)}
```

#### ticketsList()
**File:** `src/lib/bot/admin.ts`

```
[L4488] <b>{tkE(status)} درخواست‌های {tkL(status)}</b>
[L4490] {title}

درخواستی در این وضعیت وجود ندارد.
[L4495] ⬅️ قبلی
[L4495] admin:tl:{status}:{page - 1}
[L4496] ➡️ بعدی
[L4496] admin:tl:{status}:{page + 1}
[L4499] {title}

تعداد: <b>{fa(total)}</b>
صفحه: {fa(page + 1)} از {fa(Math.max(1, Math.ceil(total / TPAGE)))}
[L4503] {t.publicId} | {cut15(nm.get(t.userId) ?? "—")} | {JTIME.format(t.createdAt)}
```

**Buttons:**
```
[ ⬅️ قبلی ] → admin:tl:{status}:{page - 1}
[ ➡️ بعدی ] → admin:tl:{status}:{page + 1}
[ {t.publicId} | {cut15(nm.get(t.userId) ?? "—")} | {JTIME.format(t.createdAt)} ] → admin:t:{t.id}
```

#### ticketKb()
**File:** `src/lib/bot/admin.ts`

```
[L4516] ✍️ پاسخ
[L4517] ⏳ در حال بررسی
[L4520] ✅ حل‌شده
[L4521] ⚪ بستن
[L4523] 👤 پروفایل کاربر
```

**Buttons:**
```
[ ✍️ پاسخ ] → admin:treply:{id}
[ ⏳ در حال بررسی ] → admin:tset:{id}:in_progress
[ ✅ حل‌شده ] → admin:tset:{id}:resolved
[ ⚪ بستن ] → admin:tset:{id}:closed
[ 👤 پروفایل کاربر ] → admin:u:{userId}
```

#### ticketDetail()
**File:** `src/lib/bot/admin.ts`

```
[L4555] <b>🎫 درخواست {t.publicId}</b>

👤 کاربر: <b>{payUserName(u)}</b>
🆔 شناسه: {u?.telegramId ? code(u.telegramId) : "—"}
📂 موضوع: {esc(supportType(t.subject, "fa"))}
🕒 زمان ثبت: {tWhen(t.createdAt)}
📌 وضعیت: {tkE(t.status)} {esc(tkL(t.status))}

<b>💬 پیام کاربر:</b>
{esc(latestTicketMessage(t.description))}
```

#### userTicketNotFound()
**File:** `src/lib/bot/admin.ts`

```
[L4564] ℹ️ درخواست پیدا نشد
[L4564] درخواست مورد نظر در سیستم وجود ندارد.
```

#### userHomeKb()
**File:** `src/lib/bot/admin.ts`

```
[L4565] 🏠 منوی اصلی
```

**Buttons:**
```
[ 🏠 منوی اصلی ] → menu:home
```

#### notifyAdminsNewTicket()
**File:** `src/lib/bot/admin.ts`

```
[L4574] 🎫 درخواست پشتیبانی جدید
[L4575] یک کاربر درخواست پشتیبانی جدید ثبت کرد.
[L4578] 👤
[L4578] کاربر
[L4579] 📌
[L4579] موضوع
[L4580] 📅
[L4580] ثبت
[L4582] <blockquote>{esc(ticket.description.slice(0, 500))}</blockquote>
[L4584] برای پاسخ، از «🎫 پشتیبانی» در پنل مدیریت اقدام کنید.
[L4586] 🎫 مشاهده درخواست
```

**Buttons:**
```
[ 🎫 مشاهده درخواست ] → admin:t:{ticket.id}
```

#### handleTicketUserCallback()
**File:** `src/lib/bot/admin.ts`

```
[L4637] (resolved,closed)
```

#### handleTicketFollowupText()
**File:** `src/lib/bot/admin.ts`

```
[L4672] 

[کاربر - {when(new Date()).replace("\u200F", "")}]: {text.slice(0, 3000)}
[L4688] ✅
[L4689] پیام شما ارسال شد
[L4690] پیام شما به تیم پشتیبانی اضافه شد.
[L4691] 📌 نوع مشکل : {supportEscape(supportType(t.subject, "fa"))}
[L4692] به‌زودی پاسخ داده می‌شود.
```

#### trVol()
**File:** `src/lib/bot/admin.ts`

```
[L4703] {fa(Math.round(gb * 1024))} مگابایت
[L4703] {fa(gb)} گیگابایت
```

#### trialHome()
**File:** `src/lib/bot/admin.ts`

```
[L4714] <b>🎁 تست رایگان</b>
[L4715] <i>تجربه‌ی رایگان برای جذب کاربران جدید</i>
[L4718] 📌 وضعیت: {st.enabled ? "🟢 فعال" : "⚪ غیرفعال"}
[L4719] 📦 حجم: {trVol(st.volumeGb)}
[L4720] ⏳ اعتبار: {fa(st.durationDays)} روز
[L4721] 🌍 سرور: {s ? esc(s.name) : "تعیین نشده"}
[L4722] 📈 تست‌های فعال‌شده: {fa(st.totalClaimed)}
[L4726] برای فعال‌سازی، ابتدا یک سرور تست انتخاب کنید.
[L4728] برای شروع، قابلیت را فعال کنید.
[L4729] برای تغییر تنظیمات، از دکمه‌های زیر استفاده کنید.
[L4733] 🌍 تغییر سرور
[L4734] ✏️ حجم و مدت
[L4736] ⚪ غیرفعال کردن
[L4736] 🟢 فعال کردن
```

**Buttons:**
```
[ 🌍 تغییر سرور ] → admin:trsrv
[ ✏️ حجم و مدت ] → admin:tred
[ ⚪ غیرفعال کردن ] → admin:trtg
[ 🟢 فعال کردن ] → admin:trtg
```

#### trialServerPick()
**File:** `src/lib/bot/admin.ts`

```
[L4748] 🌍 تغییر سرور تست
[L4748] هنوز سروری ثبت نشده است.
[L4751] 🌍 تغییر سرور تست
[L4751] سروری که سرویس‌های تست روی آن ساخته می‌شوند را انتخاب کنید.
[L4754] {s.enabled ? "🟢" : "⚪"} {s.flag} {s.name}
```

**Buttons:**
```
[ {s.enabled ? "🟢" : "⚪"} {s.flag} {s.name} ] → admin:trset:{s.id}
```

#### nt()
**File:** `src/lib/bot/admin.ts`

```
[L4764] 💡 نکته: {t}
```

#### dcValue()
**File:** `src/lib/bot/admin.ts`

```
[L4775] {fa(c.discountValue)}٪
```

#### dcTypeText()
**File:** `src/lib/bot/admin.ts`

```
[L4777] درصدی {fa(v)}٪
[L4777] مبلغ ثابت {money(v)}
```

#### dcExpiry()
**File:** `src/lib/bot/admin.ts`

```
[L4779] بدون انقضا
```

#### dcCap()
**File:** `src/lib/bot/admin.ts`

```
[L4781] ندارد
[L4781] بدون سقف
```

#### dcMin()
**File:** `src/lib/bot/admin.ts`

```
[L4782] بدون حداقل
```

#### dcLimit()
**File:** `src/lib/bot/admin.ts`

```
[L4783] نامحدود
```

#### dcPerUser()
**File:** `src/lib/bot/admin.ts`

```
[L4784] {fa(v)} بار
[L4784] نامحدود
```

#### dcStatus()
**File:** `src/lib/bot/admin.ts`

```
[L4786] ⚪ منقضی
[L4786] 🟢 فعال
[L4786] ⚪ غیرفعال
```

#### DC_CANCEL()
**File:** `src/lib/bot/admin.ts`

```
[L4787] ❌ انصراف
```

**Buttons:**
```
[ ❌ انصراف ] → admin:dccx
```

#### DC_CANCELLED()
**File:** `src/lib/bot/admin.ts`

```
[L4789] ❌ عملیات لغو شد.
[L4790] ↩️ بازگشت
```

**Buttons:**
```
[ ↩️ بازگشت ] → admin:dc
```

#### DC_DASH()
**File:** `src/lib/bot/admin.ts`

```
[L4792] ↩️ داشبورد
```

**Buttons:**
```
[ ↩️ داشبورد ] → admin:dc
```

#### DC_TO_LIST()
**File:** `src/lib/bot/admin.ts`

```
[L4793] ↩️ بازگشت
```

**Buttons:**
```
[ ↩️ بازگشت ] → admin:dcl:l:0
```

#### DC_NOT_FOUND()
**File:** `src/lib/bot/admin.ts`

```
[L4796] ℹ️ کد پیدا نشد
[L4797] این کد تخفیف وجود نداره یا حذف شده.
[L4799] از لیست کدها یکی دیگه رو انتخاب کن.
```

#### DC_EXPIRED_STATE()
**File:** `src/lib/bot/admin.ts`

```
[L4802] ⌛ زمان ساخت تمام شد
[L4803] اطلاعات این مرحله دیگه در دسترس نیست و چیزی ذخیره نشد.
[L4805] از «➕ ساخت کد جدید» دوباره شروع کن.
```

#### DC_ERR()
**File:** `src/lib/bot/admin.ts`

```
[L4810] ❌ کد تکراری
[L4811] کدی با این نام قبلاً ثبت شده.
[L4813] یه متن دیگه بفرست یا «🎲 ساخت تصادفی» رو بزن.
[L4816] ❌ مقدار نامعتبر
[L4817] درصد باید عددی بین ۱ تا ۱۰۰ باشه.
[L4819] عدد رو انگلیسی یا فارسی بفرست، بدون حرف و فاصله.
[L4822] ❌ مقدار نامعتبر
[L4823] مبلغ باید یک عدد مثبت به تومان باشه.
[L4825] عدد رو انگلیسی یا فارسی بفرست، بدون حرف و فاصله.
[L4828] ❌ مقدار نامعتبر
[L4829] مقدار باید یک عدد مثبت باشه.
[L4831] عدد رو انگلیسی یا فارسی بفرست، بدون حرف و فاصله.
[L4834] ❌ تاریخ نامعتبره
[L4835] تاریخ باید در آینده و با فرمت شمسی باشه.
[L4837] مثال درست: 1405/08/15
[L4840] ❌ کد نامعتبر
[L4841] کد فقط می‌تونه حروف انگلیسی و عدد باشه (۳ تا ۲۰ کاراکتر).
[L4843] مثال درست: NEW20
[L4846] ❌ نوع نامعتبر
[L4847] نوع تخفیف باید درصدی یا مبلغ ثابت باشه.
[L4849] یکی از دکمه‌ها رو بزن یا «درصدی» / «ثابت» بفرست.
[L4852] ℹ️ از دکمه‌ها استفاده کن
[L4853] برای این مرحله یکی از دکمه‌های پیام قبلی رو بزن.
[L4855] برای خروج «❌ انصراف» رو بزن.
```

#### DC_PREV()
**File:** `src/lib/bot/admin.ts`

```
[L4998] ⬅️ قبلی
```

**Buttons:**
```
[ ⬅️ قبلی ] → admin:dcwb
```

#### DC_NONE()
**File:** `src/lib/bot/admin.ts`

```
[L5000] انتخاب نشده
```

#### dcValueText()
**File:** `src/lib/bot/admin.ts`

```
[L5002] {fa(v)}٪
[L5002] {fa(v)} تومان
```

#### dcTypeLabel()
**File:** `src/lib/bot/admin.ts`

```
[L5004] درصدی
[L5004] مبلغ ثابت
```

#### dcUsesText()
**File:** `src/lib/bot/admin.ts`

```
[L5005] {fa(v)} بار
[L5005] ♾️ نامحدود
```

#### dcDaysText()
**File:** `src/lib/bot/admin.ts`

```
[L5007] {fa(d.days)} روز
[L5007] ♾️ بدون انقضا
```

#### dcMinText()
**File:** `src/lib/bot/admin.ts`

```
[L5008] {fa(v)} تومان
[L5008] ♾️ بدون حداقل
```

#### dcStepMsg()
**File:** `src/lib/bot/admin.ts`

```
[L5020] 🧭 مرحله: {fa(n)} از {fa(6)}
[L5021] 🎟️ کد: {esc(d.code)}
[L5022] 💰 مقدار: {dcValueText(d.type, d.value)}
[L5024] {hint}
مقدار فعلی: {current}
[L5025] <b>{emoji} {title}</b>

{ask}

{lines.join("\n")}

💡 {tip}
```

#### dcStepView()
**File:** `src/lib/bot/admin.ts`

```
[L5034] 🎟️
[L5035] کد تخفیف
[L5036] کد تخفیف را بفرستید.
[L5039] 🎟️ کد: {DC_NONE}
[L5040] فقط حروف انگلیسی و عدد، مثال: <code>NEWYEAR20</code>
[L5041] <code>{esc(d.code!)}</code>
[L5043] 🎲 ساخت خودکار
[L5048] 🏷️
[L5049] نوع تخفیف
[L5050] نوع تخفیف را انتخاب کنید.
[L5053] 🏷️ نوع: {DC_NONE}
[L5054] درصدی روی کل مبلغ، ثابت یک مبلغ مشخص کم می‌کند.
[L5059] ٪ درصدی
[L5060] 💵 مبلغ ثابت
[L5069] 💰
[L5070] مقدار تخفیف
[L5071] درصد تخفیف را بفرستید.
[L5071] مبلغ تخفیف را به تومان بفرستید.
[L5074] 🏷️ نوع: {dcTypeLabel(d.type)}
[L5074] 💰 مقدار: {DC_NONE}
[L5075] عدد بین ۱ تا ۱۰۰، مثال: <code>20</code>
[L5075] مثال: <code>50000</code>
[L5084] 👥
[L5085] تعداد استفاده
[L5086] کد چند بار قابل استفاده باشد؟
[L5089] 👥 تعداد استفاده: {DC_NONE}
[L5090] مثال: <code>100</code>
[L5093] ♾️ نامحدود
[L5098] ⏳
[L5099] مدت اعتبار
[L5100] کد چند روز معتبر باشد؟
[L5103] ⏳ اعتبار: {DC_NONE}
[L5104] مثال: <code>30</code>
[L5109] ۷ روز
[L5110] ۳۰ روز
[L5111] ♾️ بدون انقضا
[L5119] 🛒
[L5120] حداقل مبلغ خرید
[L5121] حداقل مبلغ سفارش برای استفاده از کد را بفرستید.
[L5124] 🛒 حداقل خرید: {DC_NONE}
[L5125] به تومان، مثال: <code>100000</code>
[L5128] ♾️ بدون حداقل
```

**Buttons:**
```
[ 🎲 ساخت خودکار ] → admin:dcwr
[ ٪ درصدی ] → admin:dcwt:p
[ 💵 مبلغ ثابت ] → admin:dcwt:f
[ ♾️ نامحدود ] → admin:dcwu
[ ۷ روز ] → admin:dcwe:7
[ ۳۰ روز ] → admin:dcwe:30
[ ♾️ بدون انقضا ] → admin:dcwe:0
[ ♾️ بدون حداقل ] → admin:dcwm
```

#### DC_WARN()
**File:** `src/lib/bot/admin.ts`

```
[L5134] ⚠️ فقط حروف انگلیسی و عدد (۳ تا ۲۰ کاراکتر).
[L5135] ⚠️ این کد قبلاً ثبت شده است.
[L5136] ⚠️ عدد بین ۱ تا ۱۰۰ بفرستید.
[L5137] ⚠️ عدد معتبر بفرستید.
[L5138] ℹ️ از دکمه‌های زیر پیام استفاده کنید.
```

#### dcConfirmView()
**File:** `src/lib/bot/admin.ts`

```
[L5173] <b>✅ بررسی نهایی</b>

اطلاعات کد تخفیف را بررسی و تأیید کنید.

{[
      `🎟️ کد: ${esc(d.code ?? "")}`,
      `🏷️ نوع: ${dcTypeLabel(d.type)}`,
      `💰 مقدار: ${dcValueText(d.type, d.value)}`,
      `👥 تعداد استفاده: ${dcUsesText(d.limit)}`,
      `⏳ اعتبار: ${dcDaysText(d)}`,
      `🛒 حداقل خرید: ${dcMinText(d.min)}`,
    ].join("\n")}

💡 با زدن «ثبت کد» کد فعال می‌شود.
[L5181] ✅ ثبت کد
[L5181] ✏️ ویرایش
```

**Buttons:**
```
[ ✅ ثبت کد ] → admin:dcok
[ ✏️ ویرایش ] → admin:dccf
```

#### dcGo()
**File:** `src/lib/bot/admin.ts`

```
[L5224] admin:dcw:{step}:{ret ? 1 : 0}:{shown}:{dcPack(d)}
```

#### DC_QUICK_FIELDS()
**File:** `src/lib/bot/admin.ts`

```
[L5240] کد
[L5240] نوع
[L5240] مقدار
[L5240] حداقل سفارش
[L5240] ظرفیت
[L5240] انقضا
```

#### DC_QUICK_REASON()
**File:** `src/lib/bot/admin.ts`

```
[L5242] پیام باید ۶ بخش داشته باشه که با | از هم جدا شدن.
[L5243] فقط حروف انگلیسی و عدد، ۳ تا ۲۰ کاراکتر.
[L5244] نوع باید % یا T باشه.
[L5245] درصد باید عددی بین ۱ تا ۱۰۰ باشه.
[L5246] مبلغ باید یک عدد مثبت باشه.
[L5247] مقدار باید عدد یا - باشه.
[L5248] تاریخ باید در آینده و با فرمت شمسی باشه، یا - بفرست.
```

#### dcQuickErrorText()
**File:** `src/lib/bot/admin.ts`

```
[L5299] ❌ خطا در ثبت
[L5300] خط {fa(e.field)} ({DC_QUICK_FIELDS[e.field - 1]}): {e.reason}
[L5302] پیام رو اصلاح کن و دوباره بفرست.
```

#### DC_QUICK_PROMPT()
**File:** `src/lib/bot/admin.ts`

```
[L5305] ⚡ ساخت سریع
[L5306] اطلاعات رو با | جدا کن و در یک پیام بفرست:
<code>کد | نوع | مقدار | حداقل سفارش | ظرفیت | انقضا</code>
[L5307] مثال: <code>NEW20 | % | 20 | 50000 | 200 | 1405/08/15</code>
[L5308] نوع: % برای درصدی و T برای مبلغ ثابت. برای مواردی که نمی‌خوای، - بفرست.
```

#### discountHome()
**File:** `src/lib/bot/admin.ts`

```
[L5317] 🎟 تخفیف‌ها
[L5318] <i>کدهای هدیه برای جذب مشتری و تشویق به خرید</i>
[L5320] 📌 فعال: {fa(st.activeCount)}
[L5321] ⚪ غیرفعال: {fa(st.inactiveCount)}
[L5322] 📊 استفاده‌شده: {fa(st.totalUsages)} بار
[L5323] 💰 مجموع تخفیف: {money(st.totalDiscountedToman)}
[L5325] کدهای منقضی‌شده خودکار غیرفعال می‌شن.
[L5329] ➕ ساخت کد جدید
[L5330] 📋 لیست کدها
```

**Buttons:**
```
[ ➕ ساخت کد جدید ] → admin:dcnew
[ 📋 لیست کدها ] → admin:dcl:l:0
```

#### DC_FILTER()
**File:** `src/lib/bot/admin.ts`

```
[L5338] همه
[L5339] 🟢 فعال
[L5340] ⚪ غیرفعال
```

#### dcListRow()
**File:** `src/lib/bot/admin.ts`

```
[L5343] {dcActive(c) ? "🟢" : "⚪"} {code(c.code)} — {dcValue(c)} — {fa(c.usedCount)}/{c.usageLimit ? fa(c.usageLimit) : "∞"}{dcExpired(c) ? " — منقضی" : ""}
```

#### discountList()
**File:** `src/lib/bot/admin.ts`

```
[L5352] ◀️ قبلی
[L5352] admin:dcl:{kind}:{p - 1}
[L5353] بعدی ▶️
[L5353] admin:dcl:{kind}:{p + 1}
[L5355] 📋 لیست کدها (صفحه {fa(p + 1)} از {fa(total)})
[L5356] 🔎 فیلتر: {label}
[L5357] کدی با این فیلتر وجود نداره.
[L5359] روی هر کد بزن تا جزئیات و مدیریتش باز بشه.
[L5360] از «➕ ساخت کد جدید» در داشبورد یه کد بساز.
[L5367] همه
[L5368] 🟢 فعال
[L5369] ⚪ غیرفعال
[L5371] {dcActive(c) ? "🟢" : "⚪"} {c.code}
```

**Buttons:**
```
[ ◀️ قبلی ] → admin:dcl:{kind}:{p - 1}
[ بعدی ▶️ ] → admin:dcl:{kind}:{p + 1}
[ همه ] → admin:dcl:l:0
[ 🟢 فعال ] → admin:dcl:a:0
[ ⚪ غیرفعال ] → admin:dcl:i:0
[ {dcActive(c) ? "🟢" : "⚪"} {c.code} ] → admin:dc1:{c.id}
```

#### discountDetailText()
**File:** `src/lib/bot/admin.ts`

```
[L5380] 🎟 کد {esc(c.code)}
[L5383] 📊 نوع: {dcTypeText(c.discountType, c.discountValue)}
[L5384] 🔝 سقف تخفیف: {dcCap(c.discountType, c.maxDiscountToman)}
[L5385] 🛒 حداقل سفارش: {dcMin(c.minOrderToman)}
[L5386] 🔢 استفاده: {fa(c.usedCount)} از {dcLimit(c.usageLimit)}
[L5387] 👤 هر کاربر: {dcPerUser(c.usageLimitPerUser)}
[L5388] ⏳ انقضا: {dcExpiry(c.expiresAt)}
[L5389] 📌 وضعیت: {dcStatus(c)}
[L5391] غیرفعال‌کردن موقتیه و آمار حفظ می‌شه، ولی حذف دائمیه.
```

#### discountDetailKb()
**File:** `src/lib/bot/admin.ts`

```
[L5397] 📊 آمار
[L5398] ✏️ ویرایش
[L5401] ⚪ غیرفعال کردن
[L5401] 🟢 فعال کردن
[L5402] 🗑 حذف
```

**Buttons:**
```
[ 📊 آمار ] → admin:dcrep:{c.id}
[ ✏️ ویرایش ] → admin:dced:{c.id}
[ {c.enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} ] → admin:dctg:{c.id}
[ 🗑 حذف ] → admin:dcdel:{c.id}
```

#### who()
**File:** `src/lib/bot/admin.ts`

```
[L5421] @{esc(r.username)}
[L5421] #{fa(r.userId)}
```

#### discountStats()
**File:** `src/lib/bot/admin.ts`

```
[L5425] 📊 آمار کد {esc(c.code)}
[L5427] 🔢 تعداد استفاده: <b>{fa(s.count)} بار</b>
[L5428] 💰 مجموع تخفیف داده‌شده: <b>{money(s.discountedToman)}</b>
[L5429] 🛒 مجموع فروش با این کد: <b>{money(s.salesToman)}</b>
[L5433] 🕒 آخرین استفاده‌ها:
[L5435] {who(r)} — {day(r.createdAt)} — {money(r.discountToman)}
[L5436] هنوز استفاده‌ای ثبت نشده.
[L5439] فقط سفارش‌های پرداخت‌شده حساب می‌شن.
[L5441] ↩️ بازگشت
```

**Buttons:**
```
[ ↩️ بازگشت ] → admin:dc1:{c.id}
```

#### DC_FIELD_LABEL()
**File:** `src/lib/bot/admin.ts`

```
[L5447] مقدار
[L5448] سقف
[L5449] حداقل سفارش
[L5450] ظرفیت
[L5451] محدودیت کاربر
[L5452] انقضا
```

#### dcEditMenu()
**File:** `src/lib/bot/admin.ts`

```
[L5456] ✏️ ویرایش کد {esc(c.code)}
[L5457] کدوم بخش رو تغییر بدم؟
[L5459] متن کد و نوع تخفیف قابل تغییر نیستن.
[L5463] 💰 مقدار
[L5464] 🔝 سقف
[L5467] 🛒 حداقل سفارش
[L5468] 🔢 ظرفیت
[L5471] 👤 محدودیت کاربر
[L5472] ⏳ انقضا
```

**Buttons:**
```
[ 💰 مقدار ] → admin:dcef:{c.id}:v
[ 🔝 سقف ] → admin:dcef:{c.id}:x
[ 🛒 حداقل سفارش ] → admin:dcef:{c.id}:m
[ 🔢 ظرفیت ] → admin:dcef:{c.id}:l
[ 👤 محدودیت کاربر ] → admin:dcef:{c.id}:u
[ ⏳ انقضا ] → admin:dcef:{c.id}:e
```

#### dcFieldPrompt()
**File:** `src/lib/bot/admin.ts`

```
[L5493] درصد جدید رو بفرست (۱ تا ۱۰۰):
[L5494] مبلغ جدید رو به تومان بفرست:
[L5496] سقف جدید تخفیف رو به تومان بفرست:
[L5498] حداقل مبلغ سفارش رو به تومان بفرست:
[L5500] ظرفیت کل جدید رو بفرست:
[L5502] هر کاربر چند بار بتونه استفاده کنه؟
[L5503] مدت اعتبار جدید رو انتخاب کن یا تاریخ شمسی بفرست:
[L5506] مثال درست: 1405/08/15
[L5508] استفاده‌های قبلی تغییری نمی‌کنن.
[L5509] عدد رو انگلیسی یا فارسی بفرست، بدون حرف و فاصله.
[L5510] ❌ انصراف
[L5514] ♾ بدون سقف
[L5516] 0️⃣ بدون حداقل
[L5518] ♾ نامحدود
[L5522] 1 بار
[L5523] 2 بار
[L5524] 3 بار
[L5525] ♾ نامحدود
[L5532] ۷ روز
[L5533] ۳۰ روز
[L5534] ♾ بدون انقضا
[L5541] ✏️ ویرایش {DC_FIELD_LABEL[f]}
[L5542] 🎟 کد: {code(c.code)}
📌 مقدار فعلی: {dcFieldCurrent(c, f)}

{ask}
```

**Buttons:**
```
[ ❌ انصراف ] → admin:dced:{c.id}
```

#### dcSaved()
**File:** `src/lib/bot/admin.ts`

```
[L5588] ✅ ویرایش انجام شد
[L5589] {DC_FIELD_LABEL[f]} کد {code(c.code)} به {dcFieldCurrent(c, f)} تغییر کرد.
[L5591] استفاده‌های قبلی تغییری نمی‌کنن.
[L5593] ↩️ بازگشت
```

**Buttons:**
```
[ ↩️ بازگشت ] → admin:dc1:{c.id}
```

#### dcCreatedView()
**File:** `src/lib/bot/admin.ts`

```
[L5597] ✅ کد ساخته شد
[L5598] کد {code(c.code)} فعال شد و آماده‌ی استفاده‌ست.
[L5600] متن کد رو برای مشتری‌ها بفرست.
[L5604] 📋 لیست کدها
[L5605] ➕ ساخت کد دیگر
```

**Buttons:**
```
[ 📋 لیست کدها ] → admin:dcl:l:0
[ ➕ ساخت کد دیگر ] → admin:dcnew
```

#### no()
**File:** `src/lib/bot/admin.ts`

```
[L5625] ⚠️ حساب مدیر پیدا نشد
[L5625] ابتدا /start را ارسال کنید.
```

#### gone()
**File:** `src/lib/bot/admin.ts`

```
[L5631] ➕ ساخت کد جدید
```

**Buttons:**
```
[ ➕ ساخت کد جدید ] → admin:dcnew
```

#### discountRoute()
**File:** `src/lib/bot/admin.ts`

```
[L5750] ℹ️ عملیات تکراری
[L5751] این کد قبلاً ثبت شده یا پیش‌نویسش پیدا نشد.
[L5753] از داشبورد وضعیت کدها رو ببین.
[L5772] ❌ خطا در ثبت
[L5773] ذخیره‌ی کد تخفیف انجام نشد.
[L5775] دوباره تلاش کن؛ اطلاعات واردشده حفظ شده.
[L5777] 🔁 تلاش دوباره
[L5785] <b>✅ کد تخفیف ساخته شد</b>

🎟️ کد: <code>{esc(dc.code)}</code>
💰 مقدار: {dcValueText(input.discountType, input.discountValue)}

💡 کد را به کاربران بدهید تا هنگام خرید وارد کنند.
[L5787] 🎟️ ساخت کد دیگر
[L5788] ↩️ بازگشت
[L5861] ❌ کد منقضی شده
[L5862] کد {code(dc.code)} منقضی شده و فعال نمی‌شه.
[L5864] اول از «✏️ ویرایش» تاریخ انقضا رو تمدید کن.
[L5866] ⏳ ویرایش انقضا
[L5866] ↩️ بازگشت
[L5876] ⚠️ غیرفعال کردن کد
[L5877] آیا از غیرفعال کردن کد {code(dc.code)} مطمئنی؟
[L5879] کاربران دیگه نمی‌تونن این کد رو استفاده کنن؛ هر وقت خواستی دوباره فعالش کن.
[L5882] ⚪ تأیید غیرفعال‌سازی
[L5883] ❌ انصراف
[L5915] ⚠️ حذف کد {esc(dc.code)}
[L5916] مطمئنی می‌خوای این کد رو حذف کنی؟
[L5918] حذف قابل بازگشت نیست. اگه فقط می‌خوای موقتاً کار نکنه، «غیرفعال کردن» بهتره.
[L5921] ✅ بله، حذف کن
[L5922] ❌ انصراف
[L5937] ✅ کد حذف شد
[L5938] کد {code(dc?.code ?? "")} برای همیشه حذف شد.
[L5940] سوابق استفاده‌های قبلی در گزارش‌ها باقی می‌مونه.
[L5942] 📋 لیست کدها
```

**Buttons:**
```
[ 🔁 تلاش دوباره ] → admin:dcok
[ 🎟️ ساخت کد دیگر ] → admin:dcnew
[ ↩️ بازگشت ] → admin:dc
[ ⏳ ویرایش انقضا ] → admin:dcef:{dc.id}:e
[ ↩️ بازگشت ] → admin:dc1:{dc.id}
[ ⚪ تأیید غیرفعال‌سازی ] → admin:dctgoff:{dc.id}
[ ❌ انصراف ] → admin:dc1:{dc.id}
[ ✅ بله، حذف کن ] → admin:dcdelok:{dc.id}
[ ❌ انصراف ] → admin:dc1:{dc.id}
[ 📋 لیست کدها ] → admin:dcl:l:0
```

#### discountText()
**File:** `src/lib/bot/admin.ts`

```
[L6025] ➕ ساخت کد جدید
```

**Buttons:**
```
[ ➕ ساخت کد جدید ] → admin:dcnew
```

#### thankYouHome()
**File:** `src/lib/bot/admin.ts`

```
[L6032] 🎉 پیام تشکر بعد از خرید
[L6033] مدیریت پیامی که بعد از هر خرید موفق برای کاربر ارسال می‌شود.
[L6036] 🖼️
[L6036] تصویر
[L6036] تنظیم شده
[L6036] تنظیم نشده
[L6037] 📝
[L6037] متن
[L6037] تنظیم شده
[L6037] تنظیم نشده
[L6038] 🟢
[L6038] ⚪
[L6038] وضعیت
[L6038] فعال
[L6038] غیرفعال
[L6041] برای ویرایش، روی دکمه مربوطه بزنید.
[L6045] 🖼️ تغییر تصویر
[L6046] 📝 ویرایش متن
[L6049] 👁️ پیش‌نمایش
[L6050] ⚪ غیرفعال کردن
[L6050] 🟢 فعال کردن
```

**Buttons:**
```
[ 🖼️ تغییر تصویر ] → admin:tyimg
[ 📝 ویرایش متن ] → admin:tytxt
[ 👁️ پیش‌نمایش ] → admin:typrev
[ ⚪ غیرفعال کردن ] → admin:tytg
[ 🟢 فعال کردن ] → admin:tytg
```

#### handleAdminPhoto()
**File:** `src/lib/bot/admin.ts`

```
[L6078] ⚠️ متن بیش از حد طولانی است
[L6079] وقتی تصویر فعال است، حداکثر {fa(CAPTION_LIMIT)} کاراکتر مجاز است.
[L6081] متن را کوتاه‌تر کنید یا تصویر را حذف کنید.
[L6089] ✅ تصویر بروزرسانی شد
[L6089] تصویر پیام تشکر تغییر کرد.
```

#### broadcastKb()
**File:** `src/lib/bot/admin.ts`

```
[L6097] 📢 ارسال اعلان
[L6098] 📊 گزارش ارسال
```

**Buttons:**
```
[ 📢 ارسال اعلان ] → admin:bcnew
[ 📊 گزارش ارسال ] → admin:bcrep
```

#### statusLabel()
**File:** `src/lib/bot/admin.ts`

```
[L6103] فعال
[L6103] غیرفعال
```

#### growthText()
**File:** `src/lib/bot/admin.ts`

```
[L6112] 🎯 تشویقی
[L6113] ابزارهایی برای جذب مشتری جدید و ترغیب او به خرید.
[L6116] 🎟 کدهای تخفیف فعال: {fa(v.activeCodes)} کد
[L6117] 🧪 تست رایگان: {statusLabel(v.trialEnabled)}
[L6118] 🎁 دعوت دوستان: {statusLabel(v.referralEnabled)}
[L6121] با دعوت، تخفیف و تست رایگان، مشتری بیشتری جذب کنید.
```

#### commsText()
**File:** `src/lib/bot/admin.ts`

```
[L6131] 📣 اطلاع‌رسانی
[L6132] پیام‌هایی که کاربران از ربات شما می‌بینند را از این‌جا بسازید و به‌روزرسانی کنید.
[L6135] 🎉 پیام تشکر: {statusLabel(v.thankYouEnabled)}
[L6136] 📢 آخرین اعلان: {v.lastBroadcast ? ago(v.lastBroadcast, now) : "هنوز ارسال نشده"}
[L6137] 📌 عضویت اجباری: {statusLabel(v.forcedEnabled)}
[L6140] لحن و ظاهر این پیام‌ها، تصویر ربات شما نزد مشتریان است.
```

#### growthHome()
**File:** `src/lib/bot/admin.ts`

```
[L6161] 🎟 تخفیف‌ها
[L6162] 🧪 تست رایگان
[L6164] 🎁 دعوت دوستان
```

**Buttons:**
```
[ 🎟 تخفیف‌ها ] → admin:dc
[ 🧪 تست رایگان ] → admin:tr
[ 🎁 دعوت دوستان ] → admin:ref
```

#### commsHome()
**File:** `src/lib/bot/admin.ts`

```
[L6192] 🎉 پیام تشکر
[L6193] 📢 اعلان همگانی
[L6195] 📌 عضویت اجباری
```

**Buttons:**
```
[ 🎉 پیام تشکر ] → admin:ty
[ 📢 اعلان همگانی ] → admin:bc
[ 📌 عضویت اجباری ] → admin:fc
```

#### broadcastHome()
**File:** `src/lib/bot/admin.ts`

```
[L6215] 📢 مرکز اعلان‌ها
[L6216] ارسال پیام همگانی به کاربران ربات.
[L6219] 📢
[L6219] اعلان‌های ارسال‌شده امروز
[L6220] 👤
[L6220] دریافت‌کنندگان
[L6221] ❌
[L6221] ناموفق
[L6224] ارسال همگانی پس از تأیید شما شروع می‌شود.
```

#### AUD()
**File:** `src/lib/bot/admin.ts`

```
[L6230] همه کاربران
[L6230] دارای سرویس
[L6230] بدون سرویس
```

#### RL()
**File:** `src/lib/bot/admin.ts`

```
[L6247] {emoji} {label}: {value}
```

#### onOff()
**File:** `src/lib/bot/admin.ts`

```
[L6248] 🟢
[L6248] ⚪
```

#### refAmountPrompt()
**File:** `src/lib/bot/admin.ts`

```
[L6251] ⚠️ مبلغ نامعتبر
[L6251] ✏️ مبلغ پاداش
[L6252] مبلغ واردشده قابل قبول نیست.
[L6252] مبلغ جدید را به تومان بفرستید.
[L6253] 🎁
[L6253] مبلغ فعلی
[L6254] مبلغ غیرمنفی به تومان؛ صفر بدون پاداش.
```

#### referralsHome()
**File:** `src/lib/bot/admin.ts`

```
[L6262] 🎁 سیستم دعوت
[L6263] آمار دعوت کاربران و پاداش‌ها.
[L6266] برنامه‌ی پاداش
[L6266] فعال
[L6266] غیرفعال
[L6267] 🎁
[L6267] پاداش هر دعوت
[L6268] 👤
[L6268] کل دعوت‌ها
[L6269] ✅
[L6269] پاداش پرداخت‌شده
[L6270] ⏳
[L6270] بدون پاداش
[L6271] 💰
[L6271] مجموع پاداش
[L6274] پاداش هنگام عضویت دوست، خودکار به کیف پول دعوت‌کننده اضافه می‌شود.
[L6278] 👤 دعوت‌کنندگان
[L6279] 💵 پاداش‌ها
[L6281] ⚙️ تنظیمات پاداش
```

**Buttons:**
```
[ 👤 دعوت‌کنندگان ] → admin:refl
[ 💵 پاداش‌ها ] → admin:refrw:0
[ ⚙️ تنظیمات پاداش ] → admin:refset
```

#### referralConfig()
**File:** `src/lib/bot/admin.ts`

```
[L6292] ⚙️ تنظیمات پاداش
[L6293] مبلغ و وضعیت برنامه‌ی پاداش دعوت.
[L6296] وضعیت
[L6296] فعال
[L6296] غیرفعال
[L6297] 🎁
[L6297] مبلغ پاداش
[L6298] 👤
[L6298] شرط پرداخت
[L6298] عضویت دوست
[L6301] پاداش هنگام عضویت دوست با لینک دعوت، فقط یک بار و خودکار پرداخت می‌شود.
[L6305] ✏️ تغییر مبلغ پاداش
[L6306] ⚪ غیرفعال کردن
[L6306] 🟢 فعال کردن
```

**Buttons:**
```
[ ✏️ تغییر مبلغ پاداش ] → admin:refsetamt
[ {st.enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} ] → admin:refsettgl
```

#### KEYCAP()
**File:** `src/lib/bot/admin.ts`

```
[L6313] 🔟
```

#### row()
**File:** `src/lib/bot/admin.ts`

```
[L6326] 🟢
[L6326] 🔴
[L6326] فعال
[L6326] غیرفعال
```

#### securityHome()
**File:** `src/lib/bot/admin.ts`

```
[L6330] 🔐 امنیت
[L6331] وضعیت تنظیمات امنیتی سیستم.
[L6334] احراز هویت مدیر
[L6335] بررسی Telegram ID
[L6336] ثبت فعالیت‌ها
[L6337] اطلاعات حساس
[L6339] 🟢
[L6339] 🔴
[L6339] وضعیت کلی
[L6339] ایمن
[L6339] نیازمند بررسی
[L6342] همه تنظیمات امنیتی در وضعیت مطلوب هستند.
[L6343] برخی تنظیمات امنیتی نیازمند بررسی هستند.
[L6347] 🔎 بررسی امنیت
[L6348] 📋 فعالیت مدیر
```

**Buttons:**
```
[ 🔎 بررسی امنیت ] → admin:secchk
[ 📋 فعالیت مدیر ] → admin:audit:0
```

#### securityCheck()
**File:** `src/lib/bot/admin.ts`

```
[L6359] رمز وب‌هوک
[L6360] کلید رمزگذاری
[L6366] 🔎 بررسی امنیت
[L6367] نتیجه بررسی تنظیمات حساس.
[L6368] ✅
[L6368] ❌
[L6368] تنظیم شده
[L6368] تنظیم نشده
[L6369] همه موارد به‌درستی تنظیم شده‌اند.
[L6369] موارد تنظیم‌نشده را تکمیل کنید.
```

**Buttons:**
```
[ 🔄 بروزرسانی ] → admin:secchk
```

#### target()
**File:** `src/lib/bot/admin.ts`

```
[L6388]  · کاربر {code(x.target_id)}
[L6389]  · {code(String(x.target_id).slice(0, 8))}
```

#### auditPage()
**File:** `src/lib/bot/admin.ts`

```
[L6391] 📅 {shortWhen(new Date(x.created_at))} · {esc(x.action)}{target(x)}
[L6396] 📋 فعالیت مدیر
[L6397] گزارش ثبت فعالیت‌های حساس.
[L6398] 📄
[L6398] صفحه
[L6398] {fa(page + 1)} از {fa(pages(total))}
[L6399] فعالیتی ثبت نشده است.
```

#### GENERIC_ERROR()
**File:** `src/lib/bot/admin.ts`

```
[L6432] ❌ عملیات انجام نشد
[L6433] خطایی در پردازش درخواست رخ داد.
[L6435] لطفاً دوباره تلاش کنید.
```

#### ask()
**File:** `src/lib/bot/admin.ts`

```
[L6448] ⚠️ حساب مدیر پیدا نشد
[L6448] ابتدا /start را ارسال کنید.
```

#### route()
**File:** `src/lib/bot/admin.ts`

```
[L6525] ⚠️ غیرفعال کردن پشتیبانی
[L6526] آیا مطمئنید؟ کاربران دیگر دکمهٔ «ارتباط با پشتیبانی» را نمی‌بینند.
[L6527] 👤
[L6527] آیدی فعلی
[L6527] تنظیم نشده
[L6528] هر وقت می‌توانید دوباره فعالش کنید.
[L6530] ⚪ تأیید غیرفعال‌سازی
[L6556] 🔎 جست‌وجو
[L6556] نوع جست‌وجو را انتخاب کنید.
[L6559] 👥 کاربر
[L6560] 📦 سرویس / سفارش
[L6568] ❌ عملیات لغو شد
[L6568] هیچ تغییری اعمال نشد.
[L6580] 🚪 خروج از پنل
[L6581] از پنل مدیریت خارج شدید.
[L6583] برای ورود دوباره از دستور /admin استفاده کنید.
[L6618] 🧾 تراکنش‌های کاربر
[L6619] فهرست تراکنش‌های {payUserName(u)}.
[L6643] ✅ زبان تغییر کرد
[L6643] زبان کاربر بروزرسانی شد.
[L6644] 🌐
[L6644] زبان جدید
[L6644] فارسی
[L6656] ✉️ ارسال پیام به کاربر
[L6657] متن پیام برای {payUserName(u)} را ارسال کنید.
[L6659] پیام با عنوان «پیام از مدیریت ApexNet» ارسال می‌شود.
[L6672] ⚠️ عملیات ممکن نیست
[L6673] این عملیات برای این کاربر قابل انجام نیست.
[L6675] مسدودسازی مدیر سیستم امکان‌پذیر نیست.
[L6685] ⚠️ مسدود کردن کاربر
[L6686] آیا از مسدودسازی {payUserName(u)} مطمئن هستید؟
[L6688] کاربر مسدود دیگر به ربات دسترسی نخواهد داشت.
[L6690] 🚫 تأیید مسدودسازی
[L6696] 🔓 رفع مسدودی کاربر
[L6697] آیا از رفع مسدودی {payUserName(u)} مطمئن هستید؟
[L6699] کاربر دوباره به ربات دسترسی خواهد داشت.
[L6701] 🔓 تأیید رفع مسدودی
[L6713] ⚠️ عملیات ممکن نیست
[L6714] این عملیات برای این کاربر قابل انجام نیست.
[L6716] مسدودسازی مدیر سیستم امکان‌پذیر نیست.
[L6741] ⚠️ حساب مسدود شد
[L6741] حساب ApexNet شما توسط مدیریت مسدود شد.
[L6742] ✅ حساب فعال شد
[L6742] حساب ApexNet شما دوباره فعال شد.
[L6747] ✅ عملیات انجام شد
[L6747] وضعیت کاربر بروزرسانی شد.
[L6750] ⚪
[L6750] 🟢
[L6751] وضعیت جدید
[L6752] مسدود
[L6752] فعال
[L6779] admin-adjust:{d}
[L6780] Admin wallet credit
[L6780] Admin wallet debit
[L6787] ℹ️ عملیات تکراری
[L6787] این عملیات قبلاً انجام شده است.
[L6794] ⚠️ موجودی کافی نیست
[L6795] موجودی کاربر برای این کاهش کافی نیست.
[L6797] مبلغ کمتری وارد کنید.
[L6812] 👛 موجودی کیف پول تغییر کرد
[L6812] موجودی کیف پول شما توسط مدیریت بروزرسانی شد.
[L6815] ➕
[L6815] ➖
[L6816] مبلغ افزایش
[L6816] مبلغ کاهش
[L6819] 👛
[L6819] موجودی جدید
[L6827] <b>🧾 رسید افزایش موجودی</b>
[L6827] <b>🧾 رسید کاهش موجودی</b>
[L6831] 👤
[L6831] کاربر
[L6831] <b>{payUserName(u)}</b>
[L6832] 🆔
[L6832] شناسه
[L6833] 💵
[L6833] مبلغ
[L6834] 👛
[L6834] موجودی قبل
[L6835] 💎
[L6835] موجودی بعد
[L6835] <b>{money(r.after)}</b>
[L6836] 🕒
[L6836] زمان
[L6836] ‏{JTIME.format(now)} | {JDATE.format(now)}
[L6837] ✅
[L6837] وضعیت
[L6837] موفق
[L6840] این تغییر در تاریخچه‌ی کاربر ثبت شد.
[L6886] ⏳ در حال دریافت اطلاعات از 3X-UI
[L6886] سرور {esc(x.srv.name)}
[L6893] ⚠️ کلاینت پیدا نشد
[L6894] کلاینت این سرویس در 3X-UI پیدا نشد.
[L6896] ممکن است کلاینت از پنل حذف شده باشد.
[L6907] 🔄 بروزرسانی
[L6915] ✅ همگام‌سازی انجام شد
[L6915] اطلاعات سرویس {code(x.s.publicId)} با 3X-UI همگام شد.
[L6924] 🔗 وضعیت 3X-UI
[L6924] وضعیت کلاینت سرویس {code(x.s.publicId)} در پنل.
[L6926] 🟢
[L6926] اتصال
[L6926] برقرار
[L6927] 📧
[L6927] ایمیل کلاینت
[L6928] 📡
[L6929] 🟢
[L6929] ⌛
[L6929] وضعیت کلاینت
[L6929] فعال
[L6929] منقضی
[L6952] ♻️ تمدید سرویس
[L6953] مدت تمدید سرویس {code(s.publicId)} را انتخاب کنید.
[L6955] تمدید توسط مدیر رایگان است.
[L6959] ۷ روز
[L6960] ۳۰ روز
[L6963] ۶۰ روز
[L6964] ۹۰ روز
[L6978] ♻️ تأیید تمدید
[L6979] لطفاً جزئیات را بررسی و تأیید کنید.
[L6982] 🆔
[L6982] سرویس
[L6983] 📅
[L6983] مدت تمدید
[L6983] {fa(num(c))} روز
[L6984] 💵
[L6984] هزینه
[L6984] رایگان (مدیر)
[L6987] تمدید در 3X-UI و دیتابیس اعمال می‌شود.
[L6989] ✅ تأیید تمدید
[L7003] سرور این سرویس در دسترس نیست.
[L7004] ⏳ در حال تمدید سرویس
[L7004] لطفاً چند لحظه صبر کنید.
[L7008] کلاینت در 3X-UI پیدا نشد یا اتصال برقرار نشد.
[L7019] 3X-UI تغییر تاریخ را تأیید نکرد.
[L7045] ✅ سرویس تمدید شد
[L7045] تمدید با موفقیت انجام شد.
[L7047] 🆔
[L7047] سرویس
[L7048] 📅
[L7048] مدت تمدید
[L7048] {fa(num(c))} روز
[L7049] 📅
[L7049] پایان جدید
[L7065] ⚠️ توقف سرویس
[L7066] آیا از توقف سرویس {code(s.publicId)} مطمئن هستید؟
[L7068] کلاینت از 3X-UI حذف می‌شود و کاربر دسترسی نخواهد داشت.
[L7070] 🚫 تأیید توقف
[L7076] ⚠️ حذف سرویس
[L7077] آیا از حذف سرویس {code(s.publicId)} مطمئن هستید؟
[L7079] این عملیات غیرقابل بازگشت است.
[L7081] 🗑️ تأیید حذف
[L7090] ⏳ در حال حذف کلاینت از 3X-UI
[L7090] لطفاً چند لحظه صبر کنید.
[L7111] ✅ سرویس متوقف شد
[L7111] سرویس {code(x.s.publicId)} متوقف و کلاینت آن حذف شد.
[L7136] ✅ سرویس حذف شد
[L7136] سرویس {code(x.s.publicId)} از ApexNet و 3X-UI حذف شد.
[L7158] ⏳ در حال تست اتصال سرورها
[L7158] لطفاً چند لحظه صبر کنید.
[L7165] 🩺 سلامت سرورها
[L7166] نتیجه تست اتصال زنده همه سرورها.
[L7167] 🟢
[L7167] 🔴
[L7167] قطع
[L7169] هنوز سروری ثبت نشده است.
[L7171] سرورهای قطع را بررسی کنید.
[L7172] همه سرورها متصل هستند.
[L7186] ⏳ در حال همگام‌سازی سرورها
[L7186] {fa(svcs.length)} سرویس فعال بررسی می‌شود.
[L7217] ⚠️ همگام‌سازی سرورها انجام شد
[L7217] ✅ همگام‌سازی سرورها انجام شد
[L7218] مصرف سرویس‌های فعال از 3X-UI بروزرسانی شد.
[L7219] ✅
[L7219] موفق
[L7219] ❌
[L7219] ناموفق
[L7221] برای سرویس‌های ناموفق، اتصال سرور را بررسی کنید.
[L7222] همه سرویس‌ها با موفقیت همگام شدند.
[L7238] 👤 کاربران سرور
[L7239] کاربرانی که روی این سرور سرویس دارند.
[L7240] 🔢
[L7240] تعداد کل
[L7242] برای مشاهده پروفایل روی نام کاربر بزنید.
[L7243] هنوز کاربری روی این سرور سرویس ندارد.
[L7267] 🔗 پنل 3X-UI
[L7268] داده‌های زنده پنل سرور {esc(s.name)}.
[L7270] برای بروزرسانی اطلاعات از دکمه همگام‌سازی استفاده کنید.
[L7274] 📡 Inbounds
[L7275] 👤 Clients
[L7278] 📶 Traffic
[L7279] 🧪 تست اتصال
[L7295] ⏳ در حال تست اتصال
[L7295] سرور {esc(s.name)}
[L7302] ✅ اتصال سالم است
[L7303] نتیجه تست اتصال سرور {esc(s.name)}.
[L7304] 🟢
[L7304] وضعیت
[L7304] متصل
[L7304] ⏱️
[L7304] زمان پاسخ
[L7305] سرور آماده استفاده است.
[L7307] 🔄 همگام‌سازی
[L7313] ❌ اتصال برقرار نشد
[L7314] نتیجه تست اتصال سرور {esc(s.name)}.
[L7315] 🔴
[L7315] وضعیت
[L7315] قطع
[L7316] آدرس، نام کاربری و رمز پنل را بررسی کنید.
[L7335] ⚠️ غیرفعال کردن فروش
[L7336] آیا از غیرفعال کردن فروش روی سرور {esc(s.name)} {esc(s.flag)} مطمئنید؟
[L7339] سرویس‌های فعلی این سرور تحت تأثیر قرار نمی‌گیرند؛ هر وقت می‌توانید دوباره فعالش کنید.
[L7343] ⚪ تأیید غیرفعال‌سازی
[L7344] ❌ انصراف
[L7359] ✅ فروش فعال شد.
[L7376] ✅ فروش غیرفعال شد.
[L7407] 🟢 سرویس اشتراک سالم است
[L7407] Subscription Service پنل پاسخ داد.
[L7408] 🔗
[L7408] آدرس
[L7411] 🔴 سرویس اشتراک پاسخ نمی‌دهد
[L7412] لینک‌های اشتراک کاربران کار نخواهند کرد.
[L7413] 🔗
[L7413] آدرس
[L7413] ⚠️
[L7413] خطا
[L7414] Subscription را در تنظیمات پنل فعال کنید و دامنه/پورت/مسیر را بررسی کنید.
[L7428] ⚠️ لینک اشتراک ثبت نشده
[L7428] برای این سرویس لینک اشتراک ذخیره نشده است.
[L7436] <b>🔗 لینک اشتراک سرویس {esc(s.publicId)}</b>

<code>{esc(s.subscriptionLink)}</code>

💡 برای کپی، روی لینک بزنید و در برنامه به‌عنوان Subscription‏ اضافه کنید.
[L7447] ✅ ارسال شد
[L7447] لینک و QR اشتراک برای کاربر ارسال شد.
[L7454] ❌ ارسال ناموفق بود
[L7455] پیام به کاربر نرسید.
[L7457] ممکن است کاربر ربات را مسدود کرده باشد.
[L7486] ⚠️ این سرور سرویس ثبت‌شده دارد و حذف نمی‌شود.
[L7495] <b>🗑 حذف سرور</b>
[L7496] آیا از حذف سرور {esc(s.name)} {esc(s.flag)} مطمئنید؟
این عمل قابل بازگشت نیست.
[L7499] ✅ بله، حذف شود
[L7500] ❌ خیر
[L7514] ✅ سرور حذف شد.
[L7514] ↩️ بازگشت
[L7520] 🔄 در حال بروزرسانی...
[L7543] 🧮 فیلتر نوع
[L7544] گروه تراکنش‌ها را انتخاب کنید.
[L7546] برای جستجوی دقیق‌تر، وضعیت مورد نظر را انتخاب کنید.
[L7550] {KEEP_ROW}✅ موفق
[L7551] ❌ ناموفق
[L7553] {KEEP_ROW}⏳ در انتظار
[L7568] 🧾 تراکنش‌ها
[L7569] فهرست همه‌ی تراکنش‌های مالی کاربران.
[L7606] ⚠️ لغو سفارش
[L7607] آیا از لغو این سفارش مطمئن هستید؟
[L7610] 🆔
[L7610] سفارش
[L7611] 💵
[L7611] مبلغ برگشتی
[L7614] مبلغ به کیف پول کاربر برمی‌گردد.
[L7616] 🚫 تأیید لغو سفارش
[L7626] ℹ️ سفارش پیدا نشد
[L7626] سفارش مورد نظر در سیستم وجود ندارد.
[L7632] ℹ️ عملیات تکراری
[L7632] این سفارش دیگر در حال پردازش نیست.
[L7653] refund failed
[L7660] ↩️ سفارش لغو شد
[L7660] سفارش شما لغو و مبلغ آن به کیف پول شما برگردانده شد.
[L7661] 💵
[L7661] مبلغ
[L7666] ✅ سفارش لغو شد
[L7666] سفارش لغو و مبلغ به کیف پول کاربر برگردانده شد.
[L7667] 💵
[L7667] مبلغ
[L7716] <b>✍️ پاسخ به درخواست {t.publicId}</b>

متن پاسخ را ارسال کنید.
[L7717] ❌ انصراف
[L7731] 📝 یادداشت داخلی
[L7732] یادداشت را بنویسید. کاربر آن را نمی‌بیند.
[L7734] یادداشت در تاریخچه‌ی درخواست ذخیره می‌شود.
[L7736] ❌ انصراف
[L7749] {tkE(status)} {tkL(status)}
[L7753] ✏️ تغییر وضعیت
[L7754] وضعیت جدید درخواست را انتخاب کنید.
[L7755] وضعیت فعلی
[L7756] با «حل‌شده»، پیام اطلاع‌رسانی برای کاربر ارسال می‌شود.
[L7780] {prioE(priority)} {prioL(priority)}
[L7786] ⚡ اولویت درخواست
[L7787] اولویت جدید را انتخاب کنید.
[L7790] ⚡
[L7790] اولویت فعلی
[L7790] {prioE(t.priority)} {esc(prioL(t.priority))}
[L7792] اولویت فقط برای مدیریت است و کاربر آن را نمی‌بیند.
[L7821] ✅ <b>درخواست {row.public_id} حل شد</b>

اگر مشکل دیگری دارید، یک درخواست جدید ثبت کنید.
[L7822] 🆕 درخواست جدید
[L7839] 📋 وضعیت درخواست پشتیبانی
[L7840] وضعیت درخواست شما تغییر کرد.
[L7843] 📌
[L7843] نوع مشکل
[L7844] وضعیت جدید
[L7847] برای پیگیری از «💬 پشتیبانی» استفاده کنید.
[L7853] <b>✅ وضعیت تغییر کرد</b>

🎫 درخواست: <code>{row.public_id}</code>
📌 وضعیت جدید: {tkE(c ?? "")} {esc(tkL(c ?? ""))}
[L7877] ✅ تغییر ذخیره شد
[L7878] اولویت درخواست به‌روزرسانی شد.
[L7881] ⚡
[L7881] اولویت جدید
[L7881] {prioE(c ?? "")} {esc(prioL(c ?? ""))}
[L7883] می‌توانید درخواست را دوباره بررسی کنید.
[L7919] ✅ سرور تست تغییر کرد
[L7920] 🌍
[L7920] سرور جدید
[L7920] {esc(s.location)} {s.flag}
[L7934] ⚠️ غیرفعال کردن تست رایگان
[L7935] آیا مطمئنید؟ کاربران جدید دیگر تست رایگان نمی‌بینند.
[L7937] هر وقت می‌توانید دوباره فعالش کنید.
[L7939] ⚪ تأیید غیرفعال‌سازی
[L7948] ✅ وضعیت تست رایگان تغییر کرد
[L7949] 🟢 وضعیت جدید: فعال
[L7949] ⚪ وضعیت جدید: غیرفعال
[L7961] ✅ وضعیت تست رایگان تغییر کرد
[L7962] 🟢 وضعیت جدید: فعال
[L7962] ⚪ وضعیت جدید: غیرفعال
[L7971] ✏️ ویرایش حجم و مدت تست
[L7971] مقادیر جدید را در ۲ خط ارسال کنید.
[L7972] 1️⃣ حجم تست (گیگابایت، مثلاً 0.2 برای ۲۰۰ مگابایت): 0.2
[L7972] 2️⃣ مدت اعتبار (روز): 1
[L7980] 🖼️ تغییر تصویر
[L7980] تصویر جدید پیام تشکر را ارسال کنید.
[L7981] 🖼️
[L7981] تصویر فعلی
[L7981] تنظیم شده
[L7981] تنظیم نشده
[L7987] یا تصویر فعلی را حذف کنید:
[L7988] 🗑️ حذف تصویر
[L7996] ✅ تصویر حذف شد
[L7996] پیام تشکر از این پس فقط متنی ارسال می‌شود.
[L8005] 📝 ویرایش متن
[L8006] متن جدید پیام تشکر را ارسال کنید (حداکثر {fa(t.imageFileId ? CAPTION_LIMIT : TEXT_LIMIT)} کاراکتر).
[L8007] متن فعلی:
{esc(t.text.slice(0, 1500)) || "—"}
[L8008] برای پررنگ کردن از **متن** استفاده کنید.
[L8018] ℹ️ متن تنظیم نشده
[L8018] ابتدا متن پیام را وارد کنید.
[L8035] ⚠️ غیرفعال کردن پیام تشکر
[L8036] آیا مطمئنید؟ کاربران دیگر پیام تشکر بعد از خرید را نمی‌بینند.
[L8038] هر وقت می‌توانید دوباره فعالش کنید.
[L8040] ⚪ تأیید غیرفعال‌سازی
[L8063] 👤 انتخاب مخاطب
[L8063] اعلان برای چه گروهی ارسال شود؟
[L8065] 👤
[L8065] همه کاربران
[L8066] 📦
[L8066] دارای سرویس
[L8067] ⚪
[L8067] بدون سرویس
[L8071] 👤 همه کاربران
[L8073] 📦 دارای سرویس
[L8074] ⚪ بدون سرویس
[L8086] 📝 متن اعلان
[L8087] متن اعلان را ارسال کنید.
[L8088] 👤
[L8088] گروه
[L8089] حداکثر ۳٬۰۰۰ کاراکتر مجاز است.
[L8100] ℹ️ عملیات تکراری
[L8100] این اعلان قبلاً ارسال شده یا پیش‌نویس آن پیدا نشد.
[L8104] 📢 اطلاعیه ApexNet
[L8141] ✅ ارسال اعلان پایان یافت
[L8142] گزارش نهایی ارسال:
[L8143] ✅
[L8143] موفق
[L8143] ❌
[L8143] ناموفق
[L8145] ارسال ناموفق معمولاً برای کاربرانی است که ربات را مسدود کرده‌اند.
[L8146] اعلان به همه مخاطبان رسید.
[L8158] ℹ️ متن دیگر در دسترس نیست
[L8158] این پیش‌نمایش منقضی شده؛ دوباره اعلان را بسازید.
[L8162] 📝 متن کامل اعلان
[L8177] 📊 گزارش ارسال
[L8178] آخرین اعلان‌های ارسال‌شده.
[L8182] 📅
[L8184] ✅ {fa(Number(r.details?.sent ?? 0))} · ❌ {fa(Number(r.details?.failed ?? 0))}
[L8188] هنوز اعلانی ارسال نشده است.
[L8203] ابتدا مبلغ پاداش را تعیین کنید.
[L8212] ⚠️ غیرفعال کردن برنامه دعوت
[L8213] آیا مطمئنید؟ دعوت‌های جدید دیگر پاداشی نمی‌گیرند.
[L8215] هر وقت می‌توانید دوباره فعالش کنید.
[L8217] ⚪ تأیید غیرفعال‌سازی
[L8254] 👤 دعوت‌کنندگان
[L8255] فهرست دعوت‌کنندگان بر اساس تعداد دعوت.
[L8258] برای مشاهده پروفایل روی نام دعوت‌کننده بزنید.
[L8259] هنوز دعوتی ثبت نشده است.
[L8263] 👤 {esc(nm.get(id) ?? "#" + id)}: {fa(cnt)} دعوت
[L8296] 💵 پاداش‌ها
[L8297] آخرین پاداش‌های پرداخت‌شده.
[L8300] 🔢
[L8300] تعداد کل
[L8301] 💰
[L8301] مجموع
[L8302] 📄
[L8302] صفحه
[L8302] {fa(page + 1)} از {fa(pages(all.length))}
[L8306] هر ردیف دعوت‌کننده و دوست دعوت‌شده را نشان می‌دهد.
[L8307] هنوز پاداشی پرداخت نشده است.
[L8312] ✅ {first(r.referrer_user_id)} ← {first(r.referred_user_id)} · {fa(Number(r.reward_amount_toman ?? 0))}
```

**Buttons:**
```
[ ⚪ تأیید غیرفعال‌سازی ] → admin:spctgoff
[ 👥 کاربر ] → admin:usearch
[ 📦 سرویس / سفارش ] → admin:ssearch
[ 🚫 تأیید مسدودسازی ] → admin:ubok:{u.id}
[ 🔓 تأیید رفع مسدودی ] → admin:uubok:{u.id}
[ 🔄 تلاش مجدد ] → admin:{a}:{b}
[ {a === "ssync" ? «🔄 بروزرسانی» : «🔄 بروزرسانی»} ] → admin:{a}:{b}
[ ۷ روز ] → admin:srenc:{b}:7
[ ۳۰ روز ] → admin:srenc:{b}:30
[ ۶۰ روز ] → admin:srenc:{b}:60
[ ۹۰ روز ] → admin:srenc:{b}:90
[ ✅ تأیید تمدید ] → admin:srenok:{b}:{c}
[ 🚫 تأیید توقف ] → admin:sstopok:{b}
[ 🗑️ تأیید حذف ] → admin:sdelok:{b}
[ 🔄 بروزرسانی ] → admin:srvh
[ 🔄 بروزرسانی ] → admin:srvsync
[ {userItemLabel(nm.get(id) ?? "#" + id)} ] → admin:u:{id}
[ 📡 Inbounds ] → admin:xi:{b}
[ 👤 Clients ] → admin:xc:{b}
[ 📶 Traffic ] → admin:xt:{b}
[ 🧪 تست اتصال ] → admin:xtest:{b}
[ 🔄 همگام‌سازی ] → admin:xtest:{b}
[ 🔄 تلاش مجدد ] → admin:xtest:{b}
[ ⚪ تأیید غیرفعال‌سازی ] → admin:srvtgoff:{b}
[ ❌ انصراف ] → admin:srva:{b}
[ ✅ بله، حذف شود ] → admin:srvdelok:{b}
[ ❌ خیر ] → admin:srva:{b}
[ ↩️ بازگشت ] → admin:srvl
[ {KEEP_ROW}✅ موفق ] → admin:ftf:ok:0
[ ❌ ناموفق ] → admin:ftf:fail:0
[ {KEEP_ROW}⏳ در انتظار ] → admin:ftf:pend:0
[ 🚫 تأیید لغو سفارش ] → admin:ocanok:{b}
[ ❌ انصراف ] → admin:t:{b}
[ ❌ انصراف ] → admin:t:{b}
[ {tkE(status)} {tkL(status)} ] → admin:tset:{b}:{status}
[ {prioE(priority)} {prioL(priority)} ] → admin:tpset:{b}:{priority}
[ 🆕 درخواست جدید ] → menu:support
[ ⚪ تأیید غیرفعال‌سازی ] → admin:trtgoff
[ 🗑️ حذف تصویر ] → admin:tyimgdel
[ ⚪ تأیید غیرفعال‌سازی ] → admin:tytgoff
[ 👤 همه کاربران ] → admin:bca:all
[ 📦 دارای سرویس ] → admin:bca:svc
[ ⚪ بدون سرویس ] → admin:bca:nosvc
[ ⚪ تأیید غیرفعال‌سازی ] → admin:refsettgloff
[ 👤 {esc(nm.get(id) ?? "#" + id)}: {fa(cnt)} دعوت ] → admin:u:{id}
[ ✅ {first(r.referrer_user_id)} ← {first(r.referred_user_id)} · {fa(Number(r.reward_amount_toman ?? 0))} ] → admin:ref
```

#### fail()
**File:** `src/lib/bot/admin.ts`

```
[L7000] ❌ تمدید انجام نشد
[L7000] بعد از بررسی وضعیت پنل دوباره تلاش کنید.
```

**Buttons:**
```
[ 🔄 تلاش مجدد ] → admin:srenok:{b}:{c}
```

#### progress()
**File:** `src/lib/bot/admin.ts`

```
[L8110] 📢 در حال ارسال اعلان
[L8110] لطفاً تا پایان ارسال منتظر بمانید.
[L8112] 🔢
[L8112] ارسال‌شده
[L8112] {fa(ok + fail)} از {fa(ids.length)}
[L8114] ⏳
[L8115] پیشرفت
[L8116] {fa(ids.length ? Math.floor(((ok + fail) / ids.length) * 100) : 100)}٪
```

#### handleAdminText()
**File:** `src/lib/bot/admin.ts`

```
[L8354] ↩️ بازگشت
[L8373] ⌛ زمان عملیات تمام شد
[L8374] دوباره از ثبت کارت شروع کنید.
[L8376] از دکمهٔ «➕ ثبت کارت» دوباره شروع کنید.
[L8379] ⌛ زمان عملیات تمام شد
[L8380] مهلت ورود اطلاعات به پایان رسید.
[L8382] دوباره از منو شروع کنید.
[L8384] ➕ ثبت کارت
[L8410] c{from}-{to}
[L8415] ⚠️ بازه نامعتبر
[L8416] دو تاریخ معتبر شمسی بفرستید؛ پایان نباید قبل از شروع باشد.
[L8418] مثال: ۱۴۰۵/۰۹/۰۱ و در خط بعد ۱۴۰۵/۰۹/۱۲
[L8460] ✅ مبلغ پاداش بروزرسانی شد
[L8460] 💵
[L8460] مبلغ جدید
[L8468] {KEEP_ROW}🔎 جستجوی دوباره
[L8481] 🔎 تراکنش پیدا شد
[L8483] 🆔
[L8483] شناسه
[L8484] برای دیدن جزئیات روی دکمه بزنید.
[L8486] 🧾 جزئیات تراکنش
[L8498] 🔎 کاربر پیدا شد
[L8500] 🔢
[L8500] آیدی
[L8501] تراکنش‌های این کاربر را ببینید.
[L8503] 🧾 تراکنش‌های کاربر
[L8523] 🔎 جستجوی دوباره
[L8529] ℹ️ کاربری پیدا نشد
[L8530] کاربری با این مشخصات پیدا نشد.
[L8532] مشخصات را بررسی کنید و دوباره جستجو کنید.
[L8541] 🔎 نتایج جستجو
[L8542] کاربران مطابق با مشخصات شما:
[L8543] 🔢
[L8543] تعداد
[L8546] برای ورود به کیف پول روی نام کاربر بزنید.
[L8547] برای مشاهده پروفایل روی نام کاربر بزنید.
[L8553] {u.firstName}{u.lastName ? " " + u.lastName : ""}
[L8576] 🔎 جستجوی دوباره
[L8581] ℹ️ موردی پیدا نشد
[L8582] موردی با این شناسه پیدا نشد.
[L8584] شناسه را بررسی کنید و دوباره جستجو کنید.
[L8592] 🔎 نتایج جستجو
[L8593] موارد مطابق با شناسه‌ی شما:
[L8594] 🔢
[L8594] تعداد
[L8595] برای مشاهده جزئیات روی هر مورد بزنید.
[L8628] 🔎 جستجوی دوباره
[L8633] ℹ️ سرویسی پیدا نشد
[L8634] سرویسی با این مشخصات پیدا نشد.
[L8636] مشخصات را بررسی کنید و دوباره جستجو کنید.
[L8646] 🔎 نتایج جستجو
[L8647] سرویس‌های مطابق با مشخصات شما:
[L8648] 🔢
[L8648] تعداد
[L8649] برای مشاهده جزئیات روی هر سرویس بزنید.
[L8680] admin-adjust:{ctx.chat?.id ?? adminId}:{ctx.msg?.message_id ?? Date.now()}
[L8681] Admin wallet credit
[L8681] Admin wallet debit
[L8728] ✉️ پیام از مدیریت ApexNet
[L8732] ✅ پیام ارسال شد
[L8732] پیام شما با موفقیت به کاربر رسید.
[L8737] ❌ ارسال پیام ناموفق بود
[L8738] پیام به کاربر نرسید.
[L8740] ممکن است کاربر ربات را مسدود کرده باشد.
[L8753] ⚠️ پیام نامعتبر است.
لطفاً متن پاسخ را ارسال کنید.
[L8754] ❌ انصراف
[L8769] <b>💬 پاسخ پشتیبانی</b>

🎫 درخواست: <code>{t.publicId}</code>

{esc(body)}
[L8774] ✍️ ارسال پیام جدید
[L8775] ✅ مشکلم حل شد
[L8788] ⚠️ ارسال به کاربر ممکن نشد
[L8789] کاربر ربات را مسدود کرده است یا پیام قابل ارسال نیست.
[L8791] پاسخ ذخیره نشد؛ بعداً دوباره تلاش کنید.
[L8811] <b>✅ پاسخ ارسال شد</b>

🎫 درخواست: <code>{t.publicId}</code>
👤 کاربر: <b>{payUserName(u)}</b>
🕒 زمان: {tWhen(new Date())}
📌 وضعیت جدید: 🕐 منتظر کاربر
[L8812] 🎫 مشاهده درخواست
[L8824] ⚠️ یادداشت خالی است
[L8824] ⚠️ پاسخ خالی است
[L8825] لطفاً متن یادداشت را بنویسید.
[L8825] لطفاً متن پاسخ را بنویسید.
[L8827] فقط متن ارسال کنید.
[L8829] ❌ انصراف
[L8843] ✅ یادداشت ذخیره شد
[L8844] یادداشت فقط برای مدیران قابل مشاهده است.
[L8846] می‌توانید به درخواست برگردید.
[L8857] ⚠️ متن بیش از حد طولانی است
[L8858] حداکثر ۳٬۰۰۰ کاراکتر مجاز است.
[L8860] متن را کوتاه‌تر کنید.
[L8874] 📢 پیش‌نمایش اعلان
[L8875] لطفاً متن و مخاطبان را بررسی و تأیید کنید.
[L8878] 👤
[L8878] مخاطب
[L8879] 🔢
[L8879] تعداد دریافت‌کنندگان
[L8880] 📝
[L8880] متن اعلان
[L8883] پس از تأیید، ارسال قابل توقف نیست.
[L8886] ✅ تأیید و ارسال
[L8895] ℹ️ منتظر تأیید
[L8895] برای ادامه از دکمه «✅ تأیید و ارسال» یا «❌ انصراف» استفاده کنید.
[L8904] ⚠️ قیمت نامعتبر است
[L8904] فقط عدد مثبت ارسال کنید.
[L8904] 💵
[L8904] نمونه
[L8925] ✅ قیمت بروزرسانی شد
[L8925] قیمت جدید اعمال شد.
[L8926] 💵
[L8926] قیمت جدید
[L8953] ⚠️ مقادیر نامعتبر است
[L8953] حجم باید عددی بزرگ‌تر از صفر و مدت یک عدد صحیح مثبت باشد.
[L8963] ✅ تنظیمات تست بروزرسانی شد
[L8964] 📦
[L8964] حجم جدید
[L8964] 📅
[L8964] مدت جدید
[L8964] {fa(days)} روز
[L8971] ⚠️ تصویر ارسال نشد
[L8971] لطفاً یک تصویر ارسال کنید.
[L8981] ⚠️ متن بیش از حد طولانی است
[L8983] وقتی تصویر فعال است، حداکثر {fa(CAPTION_LIMIT)} کاراکتر مجاز است.
[L8984] حداکثر {fa(TEXT_LIMIT)} کاراکتر مجاز است.
[L8987] متن را کوتاه‌تر کنید یا تصویر را حذف کنید.
[L8987] متن را کوتاه‌تر کنید.
[L8997] ✅ متن بروزرسانی شد
[L8997] متن پیام تشکر تغییر کرد.
[L9020] تعداد خطوط باید دقیقاً ۴ باشد.
[L9052] ✅ تنظیمات اشتراک ذخیره شد
[L9053] لینک‌های جدید با تنظیمات ثبت‌شده ساخته می‌شوند.
[L9054] 🔗
[L9054] اشتراک
[L9054] ثبت شده ✅
[L9057] Subscription را در پنل فعال کنید؛ تا آن زمان لینک کاربران کار نمی‌کند.
```

**Buttons:**
```
[ ↩️ بازگشت ] → admin:rep
[ ➕ ثبت کارت ] → admin:cardadd
[ {KEEP_ROW}🔎 جستجوی دوباره ] → admin:fts
[ 🧾 جزئیات تراکنش ] → admin:pay:{p.id}
[ 🧾 تراکنش‌های کاربر ] → admin:ftf:u{u.id}:0
[ 🔎 جستجوی دوباره ] → admin:ssearch
[ 🔎 جستجوی دوباره ] → admin:ssearch
[ {serviceItemLabel(s.publicId)} ] → admin:s:{s.id}
[ ❌ انصراف ] → admin:t:{id}
[ ✍️ ارسال پیام جدید ] → ticket:followup:{t.id}
[ ✅ مشکلم حل شد ] → ticket:resolve:{t.id}
[ 🎫 مشاهده درخواست ] → admin:t:{t.id}
[ ❌ انصراف ] → admin:t:{id}
[ ✅ تأیید و ارسال ] → admin:bcok
```

#### bad()
**File:** `src/lib/bot/admin.ts`

```
[L9016] ⚠️ اطلاعات نامعتبر است
[L9016] ۴ خط را دوباره ارسال کنید.
```

### 4.3 src/lib/bot/keyboards.ts

#### languageKeyboard()
**File:** `src/lib/bot/keyboards.ts`

```
[L8] 🇮🇷 فارسی
[L8] 🇬🇧 English
```

**Buttons:**
```
[ 🇬🇧 English ] → language:en
[ 🇮🇷 فارسی ] → language:fa
```

#### accountKeyboard()
**File:** `src/lib/bot/keyboards.ts`

```
[L34] 💳 افزایش موجودی
[L34] 💳 Add funds
[L39] 🔙 منوی اصلی
[L39] 🔙 Main menu
```

**Buttons:**
```
[ {KEEP_ROW}{(fa ? "🔙 منوی اصلی" : "🔙 Main menu")} ] → menu:home
[ 📦 سرویس‌های من / 📦 My services ] → menu:services
[ {KEEP_ROW}🎁 دعوت دوستان / 🎁 Invite friends ] → menu:referrals
[ {fa ? «💳 افزایش موجودی» : «💳 Add funds»} ] → wallet:add
[ {KEEP_ROW}🛒 خرید سرویس / 🛍️ Buy service ] → menu:buy
```

#### menuActionFromLabel()
**File:** `src/lib/bot/keyboards.ts`

```
[L60] 📲 راهنمای اتصال
[L61] 🎧 پشتیبانی
[L62] 🪪 حساب کاربری
[L63] 🛍️ خرید سرویس
[L64] 👥 دعوت دوستان
[L65] 🎁 دعوت دوستان
[L66] 👤 حساب کاربری
[L67] 💬 پشتیبانی
[L68] 🎫 پشتیبانی
[L69] 🆓 تست رایگان
```

#### buyUnavailableKeyboard()
**File:** `src/lib/bot/keyboards.ts`

```
[L82] 🔄 بررسی مجدد
[L82] 🔄 Check again
[L85] 🔙 منوی اصلی
[L85] 🔙 Main menu
```

**Buttons:**
```
[ {KEEP_ROW}{(fa ? "🔙 منوی اصلی" : "🔙 Main menu")} ] → menu:home
[ 💬 پشتیبانی / 💬 Support ] → menu:support
[ {KEEP_ROW}{(fa ? "🔄 بررسی مجدد" : "🔄 Check again")} ] → buy:recheck
```

#### guideKeyboard()
**File:** `src/lib/bot/keyboards.ts`

```
[L92] 📥 دانلود برنامه‌ها
[L92] 📥 Download apps
[L97] 🔙 منوی اصلی
[L97] 🔙 Main menu
```

**Buttons:**
```
[ {KEEP_ROW}{(fa ? "🔙 منوی اصلی" : "🔙 Main menu")} ] → menu:home
[ {KEEP_ROW}💬 پشتیبانی / 💬 Support ] → menu:support
[ 📦 سرویس‌های من / 📦 My services ] → menu:services
[ {KEEP_ROW}{(fa ? "📥 دانلود برنامه‌ها" : "📥 Download apps")} ] → menu:apps
```

#### CLIENT_APPS()
**File:** `src/lib/bot/keyboards.ts`

```
[L102] 🤖 Android
[L103] 🍎 iOS
[L104] 🪟 Windows
[L105] 💻 macOS
```

#### appsKeyboard()
**File:** `src/lib/bot/keyboards.ts`

```
[L114] 🔙 بازگشت
```

**Buttons:**
```
[ {(i % 2 === 0 ? KEEP_ROW : "")}{app.label} ] → URL: {app.url}
[ {language === "fa" ? «🔙 بازگشت» : «↩️ بازگشت / ↩️ Back»} ] → menu:guide
```

#### prevStep()
**File:** `src/lib/bot/keyboards.ts`

```
[L117] 🔙 مرحله قبل
[L117] 🔙 Previous step
```

#### quit()
**File:** `src/lib/bot/keyboards.ts`

```
[L118] ❌ انصراف
[L118] ❌ Cancel
```

#### serverKeyboard()
**File:** `src/lib/bot/keyboards.ts`

```
[L132] {KEEP_ROW}{servers[i]!.flag} {servers[i]!.name}
[L136] {second.flag} {second.name}
[L140] 🔙 منوی اصلی
[L140] 🔙 Main menu
```

**Buttons:**
```
[ {KEEP_ROW}{servers[i]!.flag} {servers[i]!.name} ] → buy:server:{servers[i]!.id}
[ {second.flag} {second.name} ] → buy:server:{second.id}
[ {KEEP_ROW}{(language === "fa" ? "🔙 منوی اصلی" : "🔙 Main menu")} ] → menu:home
```

#### volumeKeyboard()
**File:** `src/lib/bot/keyboards.ts`

```
[L150] {index % 2 === 0 ? KEEP_ROW : ""}{new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(volume)} {language === "fa" ? "گیگابایت" : "GB"}
[L157] ✍️ حجم دلخواه
[L157] ✍️ Custom volume
```

**Buttons:**
```
[ {index % 2 === 0 ? KEEP_ROW : ""}{new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(volume)} {language === "fa" ? "گیگابایت" : "GB"} ] → buy:volume:{volume}
[ {KEEP_ROW}{(language === "fa" ? "✍️ حجم دلخواه" : "✍️ Custom volume")} ] → buy:volume:custom
```

#### durationKeyboard()
**File:** `src/lib/bot/keyboards.ts`

```
[L174] {index % 2 === 0 ? KEEP_ROW : ""}{new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(days)} {language === "fa" ? "روز" : "days"}
```

**Buttons:**
```
[ {index % 2 === 0 ? KEEP_ROW : ""}{new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(days)} {language === "fa" ? "روز" : "days"} ] → buy:days:{days}
```

#### discountButton()
**File:** `src/lib/bot/keyboards.ts`

```
[L193] 🗑️ حذف کد تخفیف
[L194] 🗑️ Remove discount code
[L196] 🏷️ اعمال کد تخفیف
[L197] 🏷️ Apply discount code
[L198] {prefix}:discount:remove
[L198] {prefix}:discount:apply
```

**Buttons:**
```
[ {hasDiscount ? «{fa ? «🗑️ حذف کد تخفیف» : «🗑️ Remove discount code»}» : «{fa ? «🏷️ اعمال کد تخفیف» : «🏷️ Apply discount code»}»} ] → {hasDiscount ? «{prefix}:discount:remove» : «{prefix}:discount:apply»}
```

#### reviewKeyboard()
**File:** `src/lib/bot/keyboards.ts`

```
[L211] {KEEP_ROW}{fa ? "✅ تأیید و پرداخت" : "✅ Confirm and pay"}
[L213] {KEEP_ROW}{fa ? "💳 افزایش موجودی" : "💳 Add funds"}
[L216] 🗑 حذف کد تخفیف
[L216] 🗑 Remove discount code
[L218] 🎟 ثبت کد تخفیف
[L218] 🎟 Enter discount code
[L222] {KEEP_ROW}{fa ? "🔙 بازگشت" : "🔙 Back"}
```

**Buttons:**
```
[ {KEEP_ROW}{fa ? "✅ تأیید و پرداخت" : "✅ Confirm and pay"} ] → buy:confirm
[ {KEEP_ROW}{fa ? "💳 افزایش موجودی" : "💳 Add funds"} ] → wallet:add
[ {fa ? «🗑 حذف کد تخفیف» : «🗑 Remove discount code»} ] → buy:discount:remove
[ {fa ? «🎟 ثبت کد تخفیف» : «🎟 Enter discount code»} ] → buy:discount:apply
[ {quit(language)} ] → buy:cancel
[ {KEEP_ROW}{fa ? "🔙 بازگشت" : "🔙 Back"} ] → buy:back
```

#### servicesKeyboard()
**File:** `src/lib/bot/keyboards.ts`

```
[L240] 🔙 منوی اصلی
[L240] 🔙 Main menu
[L250] 🟢
[L250] 🔴
[L253] {index % 2 === 0 ? KEEP_ROW : ""}{dot} {service.code} {service.flag}
```

**Buttons:**
```
[ {KEEP_ROW}{mainMenu} ] → menu:home
[ 📱 راهنمای اتصال / 📲 Connection guide ] → menu:guide
[ {KEEP_ROW}🛒 خرید سرویس / 🛍️ Buy service ] → menu:buy
[ {index % 2 === 0 ? KEEP_ROW : ""}{dot} {service.code} {service.flag} ] → service:view:{service.id}
[ {mainMenu} ] → menu:home
[ {KEEP_ROW}🛒 خرید سرویس / 🛍️ Buy service ] → menu:buy
```

#### serviceKeyboard()
**File:** `src/lib/bot/keyboards.ts`

```
[L271] 🔐 دریافت کانفیگ
[L271] 🔐 Get configuration
[L272] 📱 QR کد
[L272] 📱 QR code
[L274] 📊 مصرف سرویس
[L274] 📊 Service usage
[L276] 🔄 تمدید سرویس
[L276] 🔄 Renew service
[L276] ↩️ بازگشت
[L276] ↩️ Back
```

**Buttons:**
```
[ ↩️ بازگشت / ↩️ Back ] → menu:services
[ {canRenew ? «{(fa ? "🔄 تمدید سرویس" : "🔄 Renew service")}» : «{fa ? «↩️ بازگشت» : «↩️ Back»}»} ] → {canRenew ? «service:renew:{serviceId}» : «menu:services»}
[ {fa ? «📊 مصرف سرویس» : «📊 Service usage»} ] → service:usage:{serviceId}
[ {fa ? «📱 QR کد» : «📱 QR code»} ] → service:qr:{serviceId}
[ {fa ? «🔐 دریافت کانفیگ» : «🔐 Get configuration»} ] → service:config:{serviceId}
```

#### renewalDurationKeyboard()
**File:** `src/lib/bot/keyboards.ts`

```
[L288] {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(duration)} {language === "fa" ? "روز" : "days"}
```

**Buttons:**
```
[ {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(duration)} {language === "fa" ? "روز" : "days"} ] → renew:days:{duration}
[ ❌ لغو / ❌ Cancel ] → renew:cancel
[ ↩️ بازگشت / ↩️ Back ] → renew:back
```

#### purchaseSuccessKeyboard()
**File:** `src/lib/bot/keyboards.ts`

```
[L309] 🔐 دریافت کانفیگ
[L309] 🔐 Get configuration
[L310] 📱 QR کد
[L310] 📱 QR code
[L312] 📦 سرویس‌های من
[L312] 📦 My services
[L313] 🏠 منوی اصلی
[L313] 🏠 Main menu
```

**Buttons:**
```
[ {fa ? «🏠 منوی اصلی» : «🏠 Main menu»} ] → menu:home
[ {fa ? «📦 سرویس‌های من» : «📦 My services»} ] → menu:services
[ {fa ? «📱 QR کد» : «📱 QR code»} ] → service:qr:{serviceId}
[ {fa ? «🔐 دریافت کانفیگ» : «🔐 Get configuration»} ] → service:config:{serviceId}
```

#### walletKeyboard()
**File:** `src/lib/bot/keyboards.ts`

```
[L319] ➕ افزایش موجودی
[L319] ➕ Add funds
[L320] 📜 تاریخچه تراکنش‌ها
[L320] 📜 Transaction history
[L323] 🔙 منوی اصلی
[L323] 🔙 Main menu
```

**Buttons:**
```
[ {fa ? «🔙 منوی اصلی» : «🔙 Main menu»} ] → menu:home
[ {KEEP_ROW}🛒 خرید سرویس / 🛍️ Buy service ] → menu:buy
[ {fa ? «📜 تاریخچه تراکنش‌ها» : «📜 Transaction history»} ] → wallet:transactions
[ {KEEP_ROW}{(fa ? "➕ افزایش موجودی" : "➕ Add funds")} ] → wallet:add
```

#### supportKeyboard()
**File:** `src/lib/bot/keyboards.ts`

```
[L329] 🔌 مشکل اتصال
[L329] 🔌 Connection
[L330] 📦 مشکل سرویس
[L330] 📦 Service
[L332] 💳 مشکل پرداخت
[L332] 💳 Payment
[L333] 🛒 مشکل خرید
[L333] 🛒 Purchase
[L335] ❓ سایر موارد
[L335] ❓ Other
[L337] 📋 درخواست‌های من
[L337] 📋 My requests
[L339]  ({new Intl.NumberFormat(fa ? "fa-IR" : "en-US").format(activeTickets)})
[L344] ↩️ بازگشت
[L344] ↩️ Back
[L345] 🏠 منوی اصلی
[L345] 🏠 Main menu
```

**Buttons:**
```
[ {fa ? «🏠 منوی اصلی» : «🏠 Main menu»} ] → menu:home
[ {fa ? «↩️ بازگشت» : «↩️ Back»} ] → menu:home
[ {(fa ? "📋 درخواست‌های من" : "📋 My requests")}{(activeTickets > 0 ? ` (${new Intl.NumberFormat(fa ? "fa-IR" : "en-US").format(activeTickets)})` : "")} ] → menu:tickets
[ {fa ? «❓ سایر موارد» : «❓ Other»} ] → support:subject:other
[ {fa ? «🛒 مشکل خرید» : «🛒 Purchase»} ] → support:subject:purchase
[ {fa ? «💳 مشکل پرداخت» : «💳 Payment»} ] → support:subject:payment
[ {fa ? «📦 مشکل سرویس» : «📦 Service»} ] → support:subject:service
[ {fa ? «🔌 مشکل اتصال» : «🔌 Connection»} ] → support:subject:connection
```

#### settingsKeyboard()
**File:** `src/lib/bot/keyboards.ts`

```
[L351] 🌐 تغییر زبان
[L351] 🌐 Change language
[L353] 🔔 اعلان سرویس
[L353] 🔔 Service alerts
[L354] 💳 اعلان پرداخت
[L354] 💳 Payment alerts
[L356] 📅 اعلان انقضا
[L356] 📅 Expiry alerts
```

**Buttons:**
```
[ ↩️ بازگشت / ↩️ Back ] → menu:home
[ {fa ? «📅 اعلان انقضا» : «📅 Expiry alerts»} ] → settings:toggle:expiry
[ {fa ? «💳 اعلان پرداخت» : «💳 Payment alerts»} ] → settings:toggle:payment
[ {fa ? «🔔 اعلان سرویس» : «🔔 Service alerts»} ] → settings:toggle:service
[ {fa ? «🌐 تغییر زبان» : «🌐 Change language»} ] → settings:language
```

#### ticketSubjectsKeyboard()
**File:** `src/lib/bot/keyboards.ts`

```
[L364] 🔌 مشکل اتصال
[L364] 🔌 Connection issue
[L365] 📦 مشکل سرویس
[L365] 📦 Service issue
[L367] 💳 مشکل پرداخت
[L367] 💳 Payment issue
[L368] 🛒 مشکل خرید
[L368] 🛒 Purchase issue
[L370] ❓ سایر موارد
[L370] ❓ Other
```

**Buttons:**
```
[ ↩️ بازگشت / ↩️ Back ] → menu:support
[ {fa ? «❓ سایر موارد» : «❓ Other»} ] → support:subject:other
[ {fa ? «🛒 مشکل خرید» : «🛒 Purchase issue»} ] → support:subject:purchase
[ {fa ? «💳 مشکل پرداخت» : «💳 Payment issue»} ] → support:subject:payment
[ {fa ? «📦 مشکل سرویس» : «📦 Service issue»} ] → support:subject:service
[ {fa ? «🔌 مشکل اتصال» : «🔌 Connection issue»} ] → support:subject:connection
```

#### discountPromptKeyboard()
**File:** `src/lib/bot/keyboards.ts`

```
[L377] {prefix}:discount:cancel
```

**Buttons:**
```
[ ❌ لغو / ❌ Cancel ] → {prefix}:discount:cancel
```

#### trialHome()
**File:** `src/lib/bot/keyboards.ts`

```
[L380] 🏠 منوی اصلی
[L380] 🏠 Main menu
```

#### trialBack()
**File:** `src/lib/bot/keyboards.ts`

```
[L381] ↩️ بازگشت
[L381] ↩️ Back
```

#### trialNameKeyboard()
**File:** `src/lib/bot/keyboards.ts`

```
[L395] 👤 {name}
[L396] ⚡ ApexNet Test
```

**Buttons:**
```
[ 🔙 بازگشت / 🔙 Back ] → (reply-keyboard button — sends its label as text)
[ ⚡ ApexNet Test ] → (reply-keyboard button — sends its label as text)
[ 👤 {name} ] → (reply-keyboard button — sends its label as text)
```

#### trialSuccessKeyboard()
**File:** `src/lib/bot/keyboards.ts`

```
[L405] 📦 سرویس‌های من
[L405] 📦 My services
[L407] 🛒 خرید سرویس
[L407] 🛒 Buy service
```

**Buttons:**
```
[ 📱 راهنمای اتصال / 📲 Connection guide ] → menu:guide
[ {KEEP_ROW}{(fa ? "🛒 خرید سرویس" : "🛒 Buy service")} ] → menu:buy
[ {KEEP_ROW}{(fa ? "📦 سرویس‌های من" : "📦 My services")} ] → menu:services
```

#### trialUnavailableKeyboard()
**File:** `src/lib/bot/keyboards.ts`

```
[L415] 🛒 خرید سرویس
[L415] 🛒 Buy service
[L418] 🔙 منوی اصلی
[L418] 🔙 Main menu
```

**Buttons:**
```
[ {KEEP_ROW}{(fa ? "🔙 منوی اصلی" : "🔙 Main menu")} ] → menu:home
[ 💬 پشتیبانی / 💬 Support ] → menu:support
[ {KEEP_ROW}{(fa ? "🛒 خرید سرویس" : "🛒 Buy service")} ] → menu:buy
```

### 4.4 src/lib/bot/purchase.ts

#### ERROR_MESSAGES()
**File:** `src/lib/bot/purchase.ts`

```
[L61] The requested record was not found.
[L62] Purchase draft expired.
[L63] Purchase details are incomplete.
[L64] The selected server is not available.
[L65] Insufficient wallet balance.
[L66] Purchase is already processing.
[L67] The discount code is no longer valid.
[L68] The free trial was already used.
[L69] The free trial is disabled.
```

#### throwIfError()
**File:** `src/lib/bot/purchase.ts`

```
[L76] The request could not be completed.
```

### 4.5 src/lib/bot/subscription.ts

#### subscriptionBase()
**File:** `src/lib/bot/subscription.ts`

```
[L17] sub-{host.slice("3x-ui-".length)}
[L23] {scheme}://{host}{std ? "" : `:${port}`}/{path ? `${path}/` : ""}
```

#### buildSubscriptionLink()
**File:** `src/lib/bot/subscription.ts`

```
[L30] {subscriptionBase(server)}{encodeURIComponent(id)}
```

#### checkSubscriptionService()
**File:** `src/lib/bot/subscription.ts`

```
[L53] HTTP {res.status}
```

### 4.6 src/lib/bot/thank-you.ts

#### thankYouKeyboard()
**File:** `src/lib/bot/thank-you.ts`

```
[L63] 🎁 دعوت دوستان
[L64] 💬 پشتیبانی
[L66] 📦 سرویس من
```

**Buttons:**
```
[ 📦 سرویس من ] → menu:services
[ 💬 پشتیبانی ] → menu:support
[ 🎁 دعوت دوستان ] → menu:referrals
```

### 4.8 src/lib/bot/db.server.ts

#### adminDb()
**File:** `src/lib/bot/db.server.ts`

```
[L19] Bearer {key}
```

### 4.9 src/lib/bot/server-config.ts

#### syncConfiguredServers()
**File:** `src/lib/bot/server-config.ts`

```
[L87] panel_url,inbound_id
```

### 4.10 src/lib/bot/three-x-ui.ts

#### normalizePanelUrl()
**File:** `src/lib/bot/three-x-ui.ts`

```
[L45] https://{v}
```

#### checkedUrl()
**File:** `src/lib/bot/three-x-ui.ts`

```
[L53] {normalizePanelUrl(baseUrl)}/
```

#### request()
**File:** `src/lib/bot/three-x-ui.ts`

```
[L88] Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36
[L90] application/json, text/plain, */*
[L91] en-US,en;q=0.9
[L131] خطای HTTP 530: سرور ربات اجازهٔ اتصال مستقیم به آدرس IP را ندارد. برای پنل یک دامنه (مثلاً panel.example.com) تنظیم کنید و آدرس پنل را با دامنه وارد کنید.
[L132] خطای HTTP 530: دامنهٔ پنل به سرور وصل نیست (DNS دامنه یا پروکسی Cloudflare را بررسی کنید و مطمئن شوید پنل روشن است).
```

#### captureCookies()
**File:** `src/lib/bot/three-x-ui.ts`

```
[L166] {name}={value}
```

#### inbounds()
**File:** `src/lib/bot/three-x-ui.ts`

```
[L245] {this.apiBase}/list
[L249] {this.apiBase}/list
```

#### verify()
**File:** `src/lib/bot/three-x-ui.ts`

```
[L268] Inbound با شماره {this.server.inboundId} در پنل وجود ندارد (موجود: {rows.map((r) => r.id).join("، ") || "هیچ"})
[L272] پروتکل {protocol || "نامشخص"} پشتیبانی نمی‌شود
```

#### provision()
**File:** `src/lib/bot/three-x-ui.ts`

```
[L400] apex-{input.userId}-{input.serviceId.slice(0, 12)}
[L438] {this.apiBase}/addClient
[L451] : {msg}
```

#### deleteClient()
**File:** `src/lib/bot/three-x-ui.ts`

```
[L491] {this.apiBase}/{encodeURIComponent(this.server.inboundId)}/delClientByEmail/{encodeURIComponent(clientEmail)}
[L495] panel/api/clients/del/{encodeURIComponent(clientEmail)}
```

#### getUsedBytes()
**File:** `src/lib/bot/three-x-ui.ts`

```
[L528] {this.apiBase}/getClientTraffics/{encodeURIComponent(clientEmail)}
```

#### updateClientExpiryTime()
**File:** `src/lib/bot/three-x-ui.ts`

```
[L583] {this.apiBase}/updateClient/{encodeURIComponent(clientUuid)}
[L589] panel/api/clients/update/{encodeURIComponent(clientEmail)}
```

### 4.11 src/lib/bot/index.ts

#### webhookSecretToken()
**File:** `src/lib/bot/index.ts`

```
[L44] apexnet_{hash.toString(36)}_{token.split(":")[0]}
```

### 4.12 src/lib/bot/crypto.ts

#### encryptSecret()
**File:** `src/lib/bot/crypto.ts`

```
[L42] v1:{toBase64Url(iv)}:{toBase64Url(tag)}:{toBase64Url(body)}
```

### 4.0 src/lib/bot/admin-management.ts

#### icon()
**File:** `src/lib/bot/admin-management.ts`

```
[L30] ⏸
[L30] 👑
[L30] 🛡
[L30] 🎯
```

#### mutate()
**File:** `src/lib/bot/admin-management.ts`

```
[L62] notify_{action}
```

#### draftSections()
**File:** `src/lib/bot/admin-management.ts`

```
[L86] {pending.sections.includes(section) ? "✅" : "❌"} {t[section]}
[L87] admin:amdraftsection:{id}:{section}:{pending.sections.includes(section) ? "off" : "on"}
[L93] 👤 {esc(user.firstName)}
[L95] {pending.sections.includes(section) ? "✅" : "❌"} {t[section]}
```

**Buttons:**
```
[ {pending.sections.includes(section) ? "✅" : "❌"} {t[section]} ] → admin:amdraftsection:{id}:{section}:{pending.sections.includes(section) ? "off" : "on"}
[ {t.save} ] → admin:amdraftsave:{id}
[ ❌ لغو / ❌ Cancel ] → admin:am
```

#### main()
**File:** `src/lib/bot/admin-management.ts`

```
[L111] 👑
[L112] 🛡
[L113] 🟢
```

**Buttons:**
```
[ {t.list} ] → admin:amlist:0
[ {t.add} ] → admin:amadd
[ {t.levels} ] → admin:amlevels
[ {t.log} ] → admin:amlog:0
```

#### list()
**File:** `src/lib/bot/admin-management.ts`

```
[L139] {icon(x)} {x.name}
[L140] admin:{limited ? "amsections" : "amdetail"}:{x.telegram_id}
[L144] admin:{limited ? "amlimited" : "amlist"}:{p - 1}
[L146] admin:{limited ? "amlimited" : "amlist"}:{p + 1}
[L155] {formatCount(p * 8 + i + 1, l)}. {icon(x)} {esc(x.name)} · {code(x.telegram_id)}
```

**Buttons:**
```
[ {icon(x)} {x.name} ] → admin:{limited ? "amsections" : "amdetail"}:{x.telegram_id}
[ {t.prev} ] → admin:{limited ? "amlimited" : "amlist"}:{p - 1}
[ {t.next} ] → admin:{limited ? "amlimited" : "amlist"}:{p + 1}
```

#### detail()
**File:** `src/lib/bot/admin-management.ts`

```
[L176] admin:amstatus:{id}:{a.status === "active" ? "disable" : "enable"}
[L184] {icon(a)} <b>{esc(a.name)}</b>
[L185] 🆔
[L186] 🔗
[L187] 🔐
[L188] 📅
[L190] 🕗
[L195] 🟢
[L195] ⏸
```

**Buttons:**
```
[ {t.changeLevel} ] → admin:amlevel:{id}
[ {a.status === "active" ? «{t.disable}» : «{t.enable}»} ] → admin:amstatus:{id}:{a.status === "active" ? "disable" : "enable"}
[ {t.sections} ] → admin:amsections:{id}
[ {t.remove} ] → admin:amremove:{id}
```

#### sections()
**File:** `src/lib/bot/admin-management.ts`

```
[L215] {a.allowed_sections.includes(s) ? "✅" : "❌"} {t[s]}
[L216] admin:amsection:{id}:{s}:{a.allowed_sections.includes(s) ? "off" : "on"}
[L222] 👤 {esc(a.name)}
[L223] {a.allowed_sections.includes(s) ? "✅" : "❌"} {t[s]}
```

**Buttons:**
```
[ {a.allowed_sections.includes(s) ? "✅" : "❌"} {t[s]} ] → admin:amsection:{id}:{s}:{a.allowed_sections.includes(s) ? "off" : "on"}
```

#### handleAdminsCallback()
**File:** `src/lib/bot/admin-management.ts`

```
[L259] 👑
[L260] 🛡
[L261] 🎯
[L277] ➕
[L278] 🗑
[L279] ⏸
[L280] ▶️
[L281] 🔐
[L282] 🎯
[L283] 🕗
[L286] admin:amlog:{p - 1}
[L287] admin:amlog:{p + 1}
[L296] {formatCount(p * 10 + i + 1, l)}. {icons[x.action] ?? "🕗"} {esc(names.get(x.admin_id) ?? x.admin_id)} · {esc(t[`action_${x.action}` as "action_add"] ?? x.action)} · {adminLogTime(new Date(x.created_at), l)}
[L330] 👤
[L331] 🆔
[L332] 🔐
[L336] admin:{a === "amnew" ? "amnewsave" : "amsetlevel"}:{b}:full
[L337] admin:{a === "amnew" ? "amnewsave" : "amsetlevel"}:{b}:limited
[L428] ⚠️ {t.disable}
[L428] 👤
```

**Buttons:**
```
[ ❌ لغو / ❌ Cancel ] → admin:am
[ {t.limitedPicker} ] → admin:amlimited:0
[ {t.prev} ] → admin:amlog:{p - 1}
[ {t.next} ] → admin:amlog:{p + 1}
[ {t.fullButton} ] → admin:{a === "amnew" ? "amnewsave" : "amsetlevel"}:{b}:full
[ {t.limitedButton} ] → admin:{a === "amnew" ? "amnewsave" : "amsetlevel"}:{b}:limited
[ ❌ لغو / ❌ Cancel ] → admin:am
[ {t.disable} ] → admin:amstatusoff:{b}
[ ❌ لغو / ❌ Cancel ] → admin:amdetail:{b}
[ {t.removeYes} ] → admin:amremoveok:{b}
[ ❌ لغو / ❌ Cancel ] → admin:amdetail:{b}
```

### 4.0 src/lib/bot/admin-permissions.ts

#### configuredAdminIds()
**File:** `src/lib/bot/admin-permissions.ts`

```
[L31] 8461877328,{process.env["ADMIN_TELEGRAM_ID"] ?? ""},{process.env["ADMIN_TELEGRAM_IDS"] ?? ""}
```

#### groups()
**File:** `src/lib/bot/admin-permissions.ts`

```
[L101] users usearch ul u ua us ur ulang um ub uub ubok uubok
[L103] svcs ssearch sl s su sact susage ssync s3x sren srenc srenok sstop sdel sstopok sdelok sresend sstat srvs srvl srv srvadd srvaddw srvaq srvaddcopy srvw srvwb srvwx srvwok srvwe srvwd srvh srvsync srvu srvsv x xi xc xt xtest srva srvtg srvtgoff srvsub srvsubt srvprice srvdel srvdelok ssm sse ssx ssd sst ssok ssr ord ol o ocan servers add test toggle delete
[L106] sup tl t tnext treply tnote tst tpr tset tpset tickets ticket
[L108] uw ut wadd wok wamount fin fpend ftxh ftf fts ftc fttypes ftexport frep ftx fref fpay fw tx txnop fstat pay payimg payok payokc payno paynor paynord paynocustok payrc payrsn payrj payrjb payrjc paycfg paytg paytgoff paymin paymax paywin cards card cardadd cardedit cardtg cardtgoff carddel carddelok cardbk cardsave cardnum cardowner cardbank cardconf cardown dc dcl dc1 dcnew dced dcef dcev dcok dcconfirm dctg dctgoff dcdel dcdelok dcrep dcq dcw dcwr dcwt dcwx dcwm dcwu dcwp dcwe dcwd dcwv dcwb dcwj dcwc dccf dccx ref refset refsettgl refsettgloff refsetamt refamt refl refrw
[L113] set spc spcedit spctg spctgoff spcin tr trsrv trset trtg trtgoff tred ty tyimg tyimgdel tytxt typrev tytg tytgoff sec secchk audit fc fctg fctgoff fcl fcadd fcretry fcpv fc1 fcchk fcln fcct fcctoff fcdel fcdelok bc bcnew bca bcok bcfull bcrep bctext bcconfirm
```

### 4.0 src/lib/bot/admin-ui.ts

#### adminCode()
**File:** `src/lib/bot/admin-ui.ts`

```
[L10] <code>{escapeAdmin(s)}</code>
```

#### markTitleString()
**File:** `src/lib/bot/admin-ui.ts`

```
[L44] <b>{markTitle(m[1]!)}</b>
```

#### adminPage()
**File:** `src/lib/bot/admin-ui.ts`

```
[L50] 💡 {tip}
```

#### adminRow()
**File:** `src/lib/bot/admin-ui.ts`

```
[L54] {icon} {label}: {value}
```

#### adminDate()
**File:** `src/lib/bot/admin-ui.ts`

```
[L64] {value("month")}{l === "fa" ? "/" : "-"}{value("day")}
[L65] {value("year")}{l === "fa" ? "/" : "-"}{value("month")}{l === "fa" ? "/" : "-"}{value("day")}
```

#### adminRelative()
**File:** `src/lib/bot/admin-ui.ts`

```
[L81] {diff === 0 ? t.today : diff === 1 ? t.yesterday : adminDate(d, l)} {adminTime(d, l)}
```

#### adminLogTime()
**File:** `src/lib/bot/admin-ui.ts`

```
[L86] {adminDate(d, l, true)} {adminTime(d, l)}
```

#### BACK_LABEL()
**File:** `src/lib/bot/admin-ui.ts`

```
[L150] ↩️ بازگشت
```

#### HOME_LABEL()
**File:** `src/lib/bot/admin-ui.ts`

```
[L152] 🏠 منوی اصلی
```

#### STATUS_EMOJI()
**File:** `src/lib/bot/admin-ui.ts`

```
[L160] 🟢
[L161] 🟡
[L162] 🔴
[L163] ⚪
```

#### M()
**File:** `src/lib/bot/admin-ui.ts`

```
[L176] <b>{markTitle(`${emoji} ${title}`)}</b>
```

#### row()
**File:** `src/lib/bot/admin-ui.ts`

```
[L185] {emoji} {label}: {value}
```

#### volume()
**File:** `src/lib/bot/admin-ui.ts`

```
[L194] {v} گیگابایت
[L199] {v} مگابایت
```

#### money()
**File:** `src/lib/bot/admin-ui.ts`

```
[L203] {new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 0 }).format(Math.round(v))} تومان
```

#### progressBar()
**File:** `src/lib/bot/admin-ui.ts`

```
[L222] {bar} {pctFa}٪
```

#### truncate()
**File:** `src/lib/bot/admin-ui.ts`

```
[L239] {body.slice(0, limit)}...
[L241] 🔎 نمایش کامل
```

#### confirmStep()
**File:** `src/lib/bot/admin-ui.ts`

```
[L259] 🔴
```

### 4.0 src/lib/bot/admin-user-screens.ts

#### usernameOf()
**File:** `src/lib/bot/admin-user-screens.ts`

```
[L19] @{cpEsc(username)}
[L19] ندارد
```

#### adminUserProfileText()
**File:** `src/lib/bot/admin-user-screens.ts`

```
[L24] 👤 پروفایل کاربر
[L25] اطلاعات حساب و وضعیت فعلی کاربر :
[L27] 🆔
[L27] شناسه عددی
[L28] 👤
[L28] نام کاربری
[L29] 💳
[L29] موجودی کیف پول
[L30] 📦
[L30] سرویس‌های فعال
[L30] {cpFa(u.activeServices)} عدد
[L31] 👥
[L31] زیرمجموعه‌ها
[L31] {cpFa(u.referrals)} نفر
[L32] 📅
[L32] تاریخ عضویت
[L33] 🔴
[L33] وضعیت حساب
[L33] مسدود
[L33] 🟢
[L33] وضعیت حساب
[L33] فعال
[L35] 💡 از دکمه‌های زیر برای مدیریت موجودی، سرویس‌ها یا دسترسی کاربر استفاده کنید.
```

#### adminUserProfileKb()
**File:** `src/lib/bot/admin-user-screens.ts`

```
[L41] ✅ رفع مسدودیت
[L42] 🚫 مسدود کردن
[L44] ➕ افزایش موجودی
[L45] ➖ کسر موجودی
[L47] 📦 سرویس‌های کاربر
[L48] 🧾 تراکنش‌های کاربر
[L50] ✉️ ارسال پیام
[L53] 🔍 جستجوی مجدد
[L54] 🔙 مدیریت کاربران
```

**Buttons:**
```
[ 🔙 مدیریت کاربران ] → admin:users
[ 🔍 جستجوی مجدد ] → admin:usearch
[ {access.label} ] → {access.data}
[ ✉️ ارسال پیام ] → admin:um:{id}
[ 🧾 تراکنش‌های کاربر ] → admin:ut:{id}:0
[ 📦 سرویس‌های کاربر ] → admin:us:{id}:0
[ ➖ کسر موجودی ] → admin:wadd:{id}:-
[ ➕ افزایش موجودی ] → admin:wadd:{id}:+
```

#### AMOUNT_HINT()
**File:** `src/lib/bot/admin-user-screens.ts`

```
[L57] 💡 عدد را بدون علامت و به تومان بفرستید (مثال : 100000)
```

#### balancePromptText()
**File:** `src/lib/bot/admin-user-screens.ts`

```
[L63] ➕ افزایش موجودی کاربر
[L63] ➖ کسر موجودی کاربر
[L65] مبلغ موردنظر برای شارژ کیف پول کاربر را به تومان وارد کنید :
[L66] مبلغ موردنظر برای کسر از کیف پول کاربر را به تومان وارد کنید :
[L67] 🆔
[L67] شناسه کاربر
[L67] 💳
[L67] موجودی فعلی
```

#### balancePromptKb()
**File:** `src/lib/bot/admin-user-screens.ts`

```
[L74] 🔙 انصراف
```

**Buttons:**
```
[ 🔙 انصراف ] → admin:u:{id}
```

#### BALANCE_AMOUNT_INVALID()
**File:** `src/lib/bot/admin-user-screens.ts`

```
[L77] ‏⚠️ لطفاً یک عدد معتبر بیشتر از صفر به تومان وارد کنید (مثال : 100000)
```

#### balanceTooHighText()
**File:** `src/lib/bot/admin-user-screens.ts`

```
[L80] ‏⚠️ مبلغ واردشده از موجودی فعلی کاربر ({cpMoney(balance)}) بیشتر است. لطفاً مبلغ معتبر وارد کنید.
```

#### balanceDoneText()
**File:** `src/lib/bot/admin-user-screens.ts`

```
[L123] ✅ موجودی کاربر افزایش یافت
[L123] ✅ موجودی کاربر کسر شد
[L124] تراکنش با موفقیت در کیف پول کاربر ثبت شد :
[L126] 🆔
[L126] شناسه کاربر
[L127] ➕
[L127] مبلغ اضافه‌شده
[L127] ➖
[L127] مبلغ کسرشده
[L128] 💳
[L128] موجودی جدید
[L131] 💡 اعلان تغییر موجودی برای کاربر ارسال شد.
[L132] ⚠️ اعلان تغییر موجودی برای کاربر ارسال نشد.
```

#### balanceDoneKb()
**File:** `src/lib/bot/admin-user-screens.ts`

```
[L138] 👤 بازگشت به پروفایل
[L139] 🔙 مدیریت کاربران
```

**Buttons:**
```
[ 🔙 مدیریت کاربران ] → admin:users
[ 👤 بازگشت به پروفایل ] → admin:u:{id}
```

#### balanceNoticeText()
**File:** `src/lib/bot/admin-user-screens.ts`

```
[L145] 💳 کیف پول شما شارژ شد
[L145] 💳 کاهش موجودی کیف پول
[L147] مبلغ زیر توسط مدیریت به حساب شما اضافه شد :
[L148] مبلغ زیر توسط مدیریت از حساب شما کسر شد :
[L150] 💰
[L150] مبلغ واریزی
[L150] مبلغ کسرشده
[L151] 💳
[L151] موجودی فعلی
[L154] 💡 اکنون می‌توانید از بخش خرید سرویس اشتراک جدید تهیه کنید 💙
[L155] 💡 در صورت نیاز به راهنمایی می‌توانید با پشتیبانی در ارتباط باشید 💙
```

#### balanceNoticeKb()
**File:** `src/lib/bot/admin-user-screens.ts`

```
[L161] 🛒 خرید سرویس
[L161] 👛 کیف پول
[L162] 👛 کیف پول
[L162] 💬 پشتیبانی
```

**Buttons:**
```
[ 👛 کیف پول ] → menu:wallet
[ 🛒 خرید سرویس ] → menu:buy
[ 💬 پشتیبانی ] → menu:support
[ 👛 کیف پول ] → menu:wallet
```

### 4.0 src/lib/bot/callback-ack.ts

#### SAVED()
**File:** `src/lib/bot/callback-ack.ts`

```
[L15] ذخیره شد.
```

### 4.0 src/lib/bot/card-payments.ts

#### cpMoney()
**File:** `src/lib/bot/card-payments.ts`

```
[L24] {cpFa(Number(v))} تومان
```

#### cpWhen()
**File:** `src/lib/bot/card-payments.ts`

```
[L29] ‏{JDATE.format(date)} - {JTIME.format(date)}
```

#### cpCode()
**File:** `src/lib/bot/card-payments.ts`

```
[L37] <code>{cpEsc(s)}</code>
```

#### L()
**File:** `src/lib/bot/card-payments.ts`

```
[L54] {emoji} {label} : {value}
```

#### T()
**File:** `src/lib/bot/card-payments.ts`

```
[L60] <b>{title}</b>
[L62] <b>{markTitle(boldMatch[1]!)}</b>
```

#### STATUS_FA()
**File:** `src/lib/bot/card-payments.ts`

```
[L244] 🕐
[L244] در انتظار رسید
[L245] ⏳
[L245] در انتظار تأیید
[L246] ✅
[L246] تأیید شده
[L247] ❌
[L247] رد شده
[L248] ⌛
[L248] منقضی
```

#### adminAlertCaption()
**File:** `src/lib/bot/card-payments.ts`

```
[L255] 🧾 رسید جدید
[L256] رسید پرداخت جدیدی ثبت شده و در انتظار بررسی است:
[L258] 👤 کاربر: {cpEsc(`${user.firstName} ${user.lastName ?? ""}`.trim())}
[L259] 🆔 شناسه: {cpCode(user.telegramId)}
[L260] 💰 مبلغ: {cpMoney(p.amount)}
[L261] 🧾 کد پیگیری: {cpCode(p.publicId)}
[L262] 🕒 زمان ارسال: {cpWhen(p.updatedAt)}
[L264] 💡 لطفاً پیش از تأیید، مبلغ واریزی را با تصویر رسید بررسی کنید.
```

#### adminAlertKeyboard()
**File:** `src/lib/bot/card-payments.ts`

```
[L269] ✅ تأیید
[L270] ❌ رد
```

**Buttons:**
```
[ ❌ رد ] → admin:payno:{p.id}
[ {KEEP_ROW}✅ تأیید ] → admin:payokc:{p.id}
```

#### userApprovedText()
**File:** `src/lib/bot/card-payments.ts`

```
[L275] ✅ پرداخت شما تأیید شد
[L276] 💙 از اعتماد شما سپاسگزاریم
[L278] 💰 مبلغ واریزی: {cpMoney(p.amount)}
[L279] 💳 موجودی فعلی: {cpMoney(balance)}
[L280] 🧾 شناسه تراکنش: {cpCode(p.publicId)}
[L282] 💡 حالا می‌توانید سرویس بخرید یا سرویس فعلی خود را تمدید کنید.
```

#### userApprovedKb()
**File:** `src/lib/bot/card-payments.ts`

```
[L286] 🛒 خرید سرویس
[L287] 📦 سرویس‌های من
[L289] 🔙 منوی اصلی
```

**Buttons:**
```
[ {KEEP_ROW}🔙 منوی اصلی ] → menu:home
[ 📦 سرویس‌های من ] → menu:services
[ 🛒 خرید سرویس ] → menu:buy
```

#### REJECT_PRESETS()
**File:** `src/lib/bot/card-payments.ts`

```
[L292] 🚫 رسید نامعتبر
[L293] 🖼️ تصویر ناخوانا
[L294] 🔁 رسید تکراری
[L295] 💰 مبلغ نامطابق
[L296] ⏰ تاریخ نامعتبر
```

#### rejectReasonText()
**File:** `src/lib/bot/card-payments.ts`

```
[L300] 📝 دلیل رد رسید را انتخاب کنید:
[L301] یکی از گزینه‌های زیر را انتخاب کنید یا دلیل دلخواه بنویسید.
```

#### rejectReasonKb()
**File:** `src/lib/bot/card-payments.ts`

```
[L323] ✍️ دلیل دلخواه
[L325] 🔙 بازگشت
```

**Buttons:**
```
[ {KEEP_ROW}🔙 بازگشت ] → admin:payrjb:{p.id}
[ ✍️ دلیل دلخواه ] → admin:payrjc:{p.id}
[ {KEEP_ROW}{date[0]} ] → {date[1]}
[ {amt[0]} ] → {amt[1]}
[ {KEEP_ROW}{dup[0]} ] → {dup[1]}
[ {img[0]} ] → {img[1]}
[ {KEEP_ROW}{inv[0]} ] → {inv[1]}
```

#### rejectCustomText()
**File:** `src/lib/bot/card-payments.ts`

```
[L328] ✍️ دلیل دلخواه را وارد کنید:
[L328] متن دلیل را در یک پیام بنویسید.
```

#### rejectCustomKb()
**File:** `src/lib/bot/card-payments.ts`

```
[L330] 🔙 بازگشت
```

**Buttons:**
```
[ {KEEP_ROW}🔙 بازگشت ] → admin:payno:{p.id}
```

#### adminApprovedCaption()
**File:** `src/lib/bot/card-payments.ts`

```
[L338] ✅ رسید تأیید شد
[L339] 🧾 این تراکنش توسط ادمین تأیید و شارژ شد.
[L341] 🆔 شناسه: {cpCode(user?.telegramId)}
[L342] 💰 مبلغ: {cpMoney(p.amount)}
[L343] 🧾 کد پیگیری: {cpCode(p.publicId)}
[L345] 👤 وضعیت: تأیید شده
[L345] 🕒 زمان بررسی: {cpWhen(reviewedAt)}
```

#### adminRejectedCaption()
**File:** `src/lib/bot/card-payments.ts`

```
[L355] ❌ رسید رد شد
[L356] 🧾 این تراکنش توسط ادمین رد شد.
[L358] 🆔 شناسه: {cpCode(user?.telegramId)}
[L359] 💰 مبلغ: {cpMoney(p.amount)}
[L360] 🧾 کد پیگیری: {cpCode(p.publicId)}
[L362] 📝 دلیل: {cpEsc(reason)}
[L362] 🕒 زمان بررسی: {cpWhen(reviewedAt)}
```

#### userRejectedText()
**File:** `src/lib/bot/card-payments.ts`

```
[L366] ❌ رسید شما تأیید نشد
[L367] متأسفانه رسید ارسالی شما پس از بررسی تأیید نشد :
[L369] 🧾 کد پیگیری : {cpCode(p.publicId)}
[L370] 💰 مبلغ ثبت‌شده : {cpMoney(p.amount)}
[L371] 📝 دلیل رد : {cpEsc(reason)}
[L373] 💡 لطفاً رسید صحیح را دوباره ارسال کنید یا با پشتیبانی در ارتباط باشید 💙
```

#### userRejectedKb()
**File:** `src/lib/bot/card-payments.ts`

```
[L377] 💳 ارسال مجدد رسید
[L378] 💬 پشتیبانی
[L380] 🔙 منوی اصلی
```

**Buttons:**
```
[ {KEEP_ROW}🔙 منوی اصلی ] → menu:home
[ 💬 پشتیبانی ] → menu:support
[ {KEEP_ROW}💳 ارسال مجدد رسید ] → wallet:add
```

#### ERR_AMOUNT_INVALID()
**File:** `src/lib/bot/card-payments.ts`

```
[L387] ❌ مبلغ نامعتبر است. فقط عدد ارسال کنید.
```

#### ERR_RECEIPT_ONLY_PHOTO()
**File:** `src/lib/bot/card-payments.ts`

```
[L388] ❌ فقط عکس رسید قابل قبول است.
```

#### amountError()
**File:** `src/lib/bot/card-payments.ts`

```
[L392] ❌ حداقل شارژ {cpMoney(limits.minAmount)} است.
[L394] ❌ حداکثر شارژ {cpMoney(limits.maxAmount)} است.
```

#### amountText()
**File:** `src/lib/bot/card-payments.ts`

```
[L401] 💰 شارژ کیف پول
[L402] مبلغ موردنظر خود را انتخاب کنید :
[L403] 👛
[L403] موجودی فعلی
[L404] 💡 برای وارد کردن مبلغ دیگر، روی «مبلغ دلخواه» بزنید.
```

#### customAmountText()
**File:** `src/lib/bot/card-payments.ts`

```
[L407] ✍️ مبلغ دلخواه
[L407] مبلغ موردنظر را به تومان بفرستید :
```

#### amountKeyboard()
**File:** `src/lib/bot/card-payments.ts`

```
[L412] cpay:amt:{v}
[L417] ✍️ مبلغ دلخواه
[L419] 🔙 بازگشت
```

**Buttons:**
```
[ {cpMoney(v)} ] → cpay:amt:{v}
[ {KEEP_ROW}🔙 بازگشت ] → cpay:back
[ {KEEP_ROW}✍️ مبلغ دلخواه ] → cpay:custom
```

#### methodText()
**File:** `src/lib/bot/card-payments.ts`

```
[L425] 💸 روش پرداخت
[L426] روش پرداخت دلخواه خود را انتخاب کنید :
[L428] 💵
[L428] مبلغ شارژ
[L429] 👛
[L429] موجودی فعلی
[L430] 💰
[L430] موجودی پس از شارژ
[L432] 💡 پس از پرداخت، رسید را برای تأیید ارسال کنید.
```

#### methodKeyboard()
**File:** `src/lib/bot/card-payments.ts`

```
[L436] 💳 کارت به کارت
[L436] cpay:card:{amount}
[L438] ✏️ تغییر مبلغ
[L439] ❌ انصراف
```

**Buttons:**
```
[ ❌ انصراف ] → cpay:cancel
[ {KEEP_ROW}✏️ تغییر مبلغ ] → cpay:edit
[ {KEEP_ROW}💳 کارت به کارت ] → cpay:card:{amount}
```

#### cardText()
**File:** `src/lib/bot/card-payments.ts`

```
[L444] 💳 کارت به کارت
[L445] مبلغ را به کارت زیر واریز کنید :
[L447] 💵
[L447] مبلغ
[L448] 🏦
[L448] بانک
[L449] 👤
[L449] به نام
[L450] 💳
[L450] شماره کارت
[L451] 🧾
[L451] کد پیگیری
[L453] ⏳
[L453] مهلت پرداخت
[L453] {cpFa(minutes)} دقیقه
[L454] 💡 پس از واریز، روی «ارسال رسید» بزنید.
```

#### cardKeyboard()
**File:** `src/lib/bot/card-payments.ts`

```
[L459] 📋 کپی شماره کارت
[L461] 📤 ارسال رسید
[L461] cpay:rcpt:{p.id}
[L462] ❌ انصراف
[L462] cpay:x:{p.id}
```

**Buttons:**
```
[ ❌ انصراف ] → cpay:x:{p.id}
[ {KEEP_ROW}📤 ارسال رسید ] → cpay:rcpt:{p.id}
```

#### receiptText()
**File:** `src/lib/bot/card-payments.ts`

```
[L468] 📤 ارسال رسید
[L469] عکس رسید پرداخت را ارسال کنید :
[L471] 🧾
[L471] کد پیگیری
[L472] 💵
[L472] مبلغ
[L473] ⏳
[L473] مهلت ارسال
[L473] {cpFa(minutes)} دقیقه
[L475] 💡 رسید باید مبلغ و زمان واریز را نشان دهد.
```

#### receivedText()
**File:** `src/lib/bot/card-payments.ts`

```
[L486] ✅ رسید پرداخت ثبت شد
[L488] از اعتماد شما سپاسگزاریم 💙
[L489] رسید شما با موفقیت ثبت شد و پس از بررسی، نتیجه همین‌جا اعلام می‌شود.
[L492] 🧾
[L492] کد پیگیری
[L493] 💵
[L493] مبلغ واریزی
[L494] ⏳
[L494] وضعیت
[L494] در انتظار تأیید
[L496] 💡 فرآیند بررسی معمولاً چند دقیقه زمان می‌برد.
```

#### receivedKeyboard()
**File:** `src/lib/bot/card-payments.ts`

```
[L499] 👛 کیف پول
[L499] 🏠 منوی اصلی
```

**Buttons:**
```
[ 🏠 منوی اصلی ] → menu:home
[ 👛 کیف پول ] → menu:wallet
```

#### expiredView()
**File:** `src/lib/bot/card-payments.ts`

```
[L504] ⏰ مهلت پرداخت تمام شد.
[L505] 🔁 شروع دوباره
```

**Buttons:**
```
[ 🔁 شروع دوباره ] → wallet:add
```

#### restartKeyboard()
**File:** `src/lib/bot/card-payments.ts`

```
[L522] 🔙 بازگشت
```

**Buttons:**
```
[ 🔙 بازگشت ] → wallet:add
```

#### unavailable()
**File:** `src/lib/bot/card-payments.ts`

```
[L527] ⚠️ این روش پرداخت فعلاً در دسترس نیست
[L528] لطفاً بعداً دوباره تلاش کنید یا با پشتیبانی در تماس باشید.
[L531] 💬 پشتیبانی
[L532] ↩️ بازگشت
[L533] 🏠 منوی اصلی
```

**Buttons:**
```
[ 🏠 منوی اصلی ] → menu:home
[ ↩️ بازگشت ] → menu:wallet
[ 💬 پشتیبانی ] → menu:support
```

#### createPayment()
**File:** `src/lib/bot/card-payments.ts`

```
[L602] ⚠️ درخواست باز زیاد است
[L603] شما ۳ درخواست شارژ باز دارید.
[L604] 💡 ابتدا رسید درخواست‌های قبلی را ارسال کنید یا منتظر بررسی بمانید.
[L606] 💬 پشتیبانی
[L606] 🏠 منوی اصلی
```

**Buttons:**
```
[ 🏠 منوی اصلی ] → menu:home
[ 💬 پشتیبانی ] → menu:support
```

#### askReceipt()
**File:** `src/lib/bot/card-payments.ts`

```
[L668] ℹ️ رسید قبلاً ارسال شده
[L669] این پرداخت در حال بررسی یا رسیدگی‌شده است.
[L670] 🧾
[L670] کد پیگیری
[L676] cpay:receipt:{p.id}
[L680] ❌ انصراف
[L680] cpay:x:{p.id}
```

**Buttons:**
```
[ ❌ انصراف ] → cpay:x:{p.id}
```

### 4.0 src/lib/bot/commands.ts

#### publicCommands()
**File:** `src/lib/bot/commands.ts`

```
[L24] شروع
[L25] 🏠 منوی اصلی
[L26] 🛒 خرید سرویس
[L27] 📦 سرویس‌های من
[L28] 💰 کیف پول
[L29] 🎧 پشتیبانی
[L30] 📚 آموزش اتصال
[L32] 🧪 تست رایگان
[L33] 🎁 دعوت دوستان
```

#### ADMIN_COMMAND()
**File:** `src/lib/bot/commands.ts`

```
[L37] 🛠 پنل مدیریت
```

### 4.0 src/lib/bot/dashboard.ts

#### money()
**File:** `src/lib/bot/dashboard.ts`

```
[L19] {fa(v)} تومان
```

#### ago()
**File:** `src/lib/bot/dashboard.ts`

```
[L47] {fa(s)} ثانیه پیش
[L48] {fa(Math.floor(s / 60))} دقیقه پیش
[L49] {fa(Math.floor(s / 3600))} ساعت پیش
[L50] {fa(Math.floor(s / 86400))} روز پیش
```

#### row()
**File:** `src/lib/bot/dashboard.ts`

```
[L67] {emoji} {label}: {value}
```

#### P()
**File:** `src/lib/bot/dashboard.ts`

```
[L76] <b>{markTitle(title)}</b>
```

#### HOME()
**File:** `src/lib/bot/dashboard.ts`

```
[L102] 🏠 منوی اصلی
```

**Buttons:**
```
[ 🏠 منوی اصلی ] → admin:console
```

#### BACK()
**File:** `src/lib/bot/dashboard.ts`

```
[L103] ↩️ بازگشت
```

#### REFRESH()
**File:** `src/lib/bot/dashboard.ts`

```
[L104] 🔄 تازه‌سازی
```

#### DENIED()
**File:** `src/lib/bot/dashboard.ts`

```
[L111] ⛔ دسترسی ندارید
[L111] این بخش برای نقش شما فعال نیست.
```

#### statsError()
**File:** `src/lib/bot/dashboard.ts`

```
[L115] ❌ آمار خوانده نشد
[L116] 🔴 خواندن اطلاعات با خطا مواجه شد.
[L118] 💡 چند لحظه بعد دوباره تلاش کنید.

🆔 کد پیگیری: <code>{code}</code>
[L120] 🔄 تلاش دوباره
```

#### traceCode()
**File:** `src/lib/bot/dashboard.ts`

```
[L124] E-{Math.floor(Math.random() * 0x10000)
    .toString(16)
    .toUpperCase()
    .padStart(4, "0")}
```

#### (module)()
**File:** `src/lib/bot/dashboard.ts`

```
[L131] 🔴
[L131] 🟡
[L131] ⚪
[L131] 🟢
```

#### overallStatus()
**File:** `src/lib/bot/dashboard.ts`

```
[L144] 🔴
[L144] {fa(s.serversDown)} سرور قطع است
[L145] 🔴
[L145] خطای دیتابیس
[L146] 🔴
[L146] زمان‌بند متوقف است
[L147] 🔴
[L147] خطای وبهوک
[L148] ⚪
[L148] نامشخص
[L150] 🟡
[L150] {fa(s.overduePayments ?? 0)} پرداخت معوق
[L151] 🟡
[L151] {fa(s.queued ?? 0)} سفارش در صف
[L153] 🟡
[L153] {fa(s.failedServices ?? 0)} سرویس ناموفق
[L154] 🟢
[L154] پایدار
```

#### pct()
**File:** `src/lib/bot/dashboard.ts`

```
[L250] {p > 0 ? "+" : p < 0 ? "−" : ""}{fa(Math.abs(p))}٪
```

#### parseJalali()
**File:** `src/lib/bot/dashboard.ts`

```
[L263] {y}{String(mo).padStart(2, "0")}{String(d).padStart(2, "0")}
```

#### rangeProblem()
**File:** `src/lib/bot/dashboard.ts`

```
[L275] تاریخ را به شکل سال/ماه/روز شمسی بفرستید.
[L276] تاریخ پایان نباید قبل از شروع باشد.
[L278] بازه نباید بیشتر از {fa(MAX_RANGE_DAYS)} روز باشد.
```

#### safe()
**File:** `src/lib/bot/dashboard.ts`

```
[L327] dash_{op}
```

#### loadSnapshot()
**File:** `src/lib/bot/dashboard.ts`

```
[L383] enabled,last_tick_at,payment_overdue_min
[L413] name,flag,enabled,health_status
```

#### statusRow()
**File:** `src/lib/bot/dashboard.ts`

```
[L521] وضعیت کلی
```

#### serversValue()
**File:** `src/lib/bot/dashboard.ts`

```
[L526] {fa(h.healthy)} از {fa(h.total)} سالم
[L528] {base} · 🔴 {down
        .slice(0, 3)
        .map((x) => esc(x.name))
        .join("، ")}
```

#### dashboardScreen()
**File:** `src/lib/bot/dashboard.ts`

```
[L537] 📊 داشبورد
[L538] وضعیت لحظه‌ای فروشگاه.
[L542] 👤
[L543] کاربران
[L548] {fa(s.users)} (امروز {fa(s.usersToday)} جدید)
[L550] 📦
[L550] سرویس فعال
[L551] 🖥
[L551] سرورها
[L552] 💳
[L552] پرداخت در انتظار
[L553] 💬
[L553] تیکت باز
[L554] 💰
[L554] فروش امروز
[L556] 💡 آخرین به‌روزرسانی: {hhmm(s.at)}
[L560] 💳 پرداخت‌ها (
[L564] 💬 تیکت‌ها (
[L568] 📈 گزارش‌ها
[L569] 🩺 سلامت سیستم
[L571] 💰 آمار مالی
[L571] 📦 آمار سرویس‌ها
```

**Buttons:**
```
[ 💳 پرداخت‌ها ({fa(s.pendingPayments ?? 0)}) ] → admin:fpay:pending:0:dash
[ 💬 تیکت‌ها ({fa(s.openTickets ?? 0)}) ] → admin:tl:open:0:dash
[ 📈 گزارش‌ها ] → admin:rep
[ 🩺 سلامت سیستم ] → admin:health
[ 💰 آمار مالی ] → admin:fstat
[ 📦 آمار سرویس‌ها ] → admin:sstat
```

#### healthScreen()
**File:** `src/lib/bot/dashboard.ts`

```
[L585] 🔴 خاموش · آخرین اجرا {ago(sch.lastTick, now)}
[L587] 🔴 متوقف · آخرین اجرا {ago(sch.lastTick, now)}
[L588] 🟢 روشن · آخرین اجرا {ago(sch.lastTick, now)}
[L593] 🟢 فعال
[L594] 🔴 خطا{wh.lastError ? ` · آخرین خطا ${ago(wh.lastError, now)}` : " · تنظیم نشده"}
[L597] 🩺 سلامت سیستم
[L598] وضعیت لحظه‌ای اجزای اصلی ربات.
[L601] 🖥
[L601] سرورها
[L602] 🗄
[L602] دیتابیس
[L602] 🔴 خطا
[L602] 🟢 سالم
[L603] 🔗
[L603] وبهوک
[L604] ⏰
[L604] زمان‌بند
[L605] 🛒
[L605] سفارش در صف
[L606] 💳
[L606] پرداخت معوق
[L608] 💡 آخرین بررسی: {hhmm(s.at)}
[L611] 🖥 سلامت سرورها
[L612] ⏰ زمان‌بند
```

**Buttons:**
```
[ 🖥 سلامت سرورها ] → admin:hsrv
[ ⏰ زمان‌بند ] → admin:sch
```

#### REPORT_META()
**File:** `src/lib/bot/dashboard.ts`

```
[L643] 📈 گزارش امروز
[L643] دیروز
[L644] 📈 گزارش این هفته
[L644] هفتهٔ قبل
[L645] 📈 گزارش این ماه
[L645] ماه قبل
```

#### REPORTS_MENU()
**File:** `src/lib/bot/dashboard.ts`

```
[L649] 📈 گزارش مالی
[L650] بازه‌ی گزارش را انتخاب کنید.
[L652] 💡 هر بازه را می‌توان با بازهٔ قبل از خودش مقایسه کرد.
[L656] 📅 امروز
[L657] 📅 این هفته
[L660] 📅 این ماه
[L661] ✏️ بازهٔ دلخواه
```

**Buttons:**
```
[ 📅 امروز ] → admin:rep:d
[ 📅 این هفته ] → admin:rep:w
[ 📅 این ماه ] → admin:rep:m
[ ✏️ بازهٔ دلخواه ] → admin:repc
```

#### cmp()
**File:** `src/lib/bot/dashboard.ts`

```
[L678] {fa(c)} ({pct(c, prev ? p : null)})
```

#### reportScreen()
**File:** `src/lib/bot/dashboard.ts`

```
[L679] بازهٔ قبل
[L681] 📈 گزارش بازهٔ دلخواه
[L682] گزارش بازه‌ی انتخاب‌شده، مقایسه با {comparison} در پرانتز.
[L684] 👤
[L684] کاربر جدید
[L685] 🛒
[L685] سفارش پرداخت‌شده
[L686] 💰
[L686] فروش
[L686] {money(cur.sales)} ({pct(cur.sales, prev?.sales)})
[L687] 📦
[L687] سرویس جدید
[L688] 🔁
[L688] تمدید
[L690] 💡 آخرین به‌روزرسانی: {hhmm(new Date(opts.range.to))}
[L693] 📈 بازه‌ها
[L694] 💰 آمار مالی
[L694] 📦 آمار سرویس
```

**Buttons:**
```
[ 📈 بازه‌ها ] → admin:rep
[ 💰 آمار مالی ] → admin:fstat
[ 📦 آمار سرویس ] → admin:sstat
```

#### CUSTOM_CANCEL()
**File:** `src/lib/bot/dashboard.ts`

```
[L701] ✖️ لغو
```

**Buttons:**
```
[ ✖️ لغو ] → admin:rep
```

#### customStep1()
**File:** `src/lib/bot/dashboard.ts`

```
[L704] ✏️ بازهٔ دلخواه · مرحلهٔ ۱ از ۲
[L705] تاریخ شروع را بفرستید.
[L707] 💡 مثال: <code>1405/08/01</code>
```

#### customStep2()
**File:** `src/lib/bot/dashboard.ts`

```
[L713] ✏️ بازهٔ دلخواه · مرحلهٔ ۲ از ۲
[L714] تاریخ پایان را بفرستید.
[L715] 📅
[L715] شروع
[L716] 💡 مثال: <code>1405/08/27</code>
```

#### customInvalid()
**File:** `src/lib/bot/dashboard.ts`

```
[L721] ⚠️ ورودی نامعتبر
[L721] 💡 مثال: <code>{sample}</code>
```

#### CUSTOM_EXPIRED()
**File:** `src/lib/bot/dashboard.ts`

```
[L723] ⌛ مهلت ورود تمام شد
[L724] از منو دوباره شروع کنید.
[L726] 💡 بازه‌ها از منوی «📈 گزارش مالی» دوباره قابل انتخاب هستند.
```

#### financeScreen()
**File:** `src/lib/bot/dashboard.ts`

```
[L743] 💰 آمار مالی
[L744] خلاصهٔ فروش و پرداخت‌ها.
[L746] 💰
[L746] فروش امروز
[L747] 💰
[L747] فروش این هفته
[L748] 💰
[L748] فروش این ماه
[L749] 🛒
[L749] سفارش پرداخت‌شده امروز
[L751] 💳
[L751] پرداخت در انتظار
[L751] {fa(f.pending)} ({money(f.pendingSum)})
[L752] 🟢
[L752] پرداخت در انتظار
[L752] ندارد
[L753] 👛
[L753] مجموع کیف پول‌ها
[L754] 🔁
[L754] بازگشت وجه این ماه
[L756] 💡 آخرین به‌روزرسانی: {hhmm(at)}
[L760] 💳 در انتظار تأیید
[L761] 🧾 تراکنش‌ها
[L763] 📈 گزارش مالی
```

**Buttons:**
```
[ 💳 در انتظار تأیید ] → admin:fpay:pending:0:dash
[ 🧾 تراکنش‌ها ] → admin:ftx:0:dash
[ 📈 گزارش مالی ] → admin:rep:m
```

#### servicesScreen()
**File:** `src/lib/bot/dashboard.ts`

```
[L812] 📦 آمار سرویس‌ها
[L813] وضعیت همهٔ سرویس‌های فروخته‌شده.
[L815] 🟢
[L815] فعال
[L816] ⌛
[L816] منقضی
[L817] 🟡
[L817] در حال پردازش
[L818] 🔴
[L818] ناموفق
[L819] 📅
[L819] نزدیک انقضا
[L819] {fa(s.nearExpiry)} (تا ۷ روز آینده)
[L820] 📈
[L820] مصرف بالای ۸۵٪
[L821] 🖥
[L821] پرفروش‌ترین سرور
[L821] {esc(s.top.name)} ({fa(s.top.count)})
[L823] 💡 آخرین همگام‌سازی مصرف: {ago(s.lastSync, now)}
[L827] 🟢 فعال
[L828] ⌛ منقضی
[L831] 🟡 در حال پردازش
[L832] 🖥 به تفکیک سرور
```

**Buttons:**
```
[ 🟢 فعال ] → admin:sl:active:0:dash
[ ⌛ منقضی ] → admin:sl:expired:0:dash
[ 🟡 در حال پردازش ] → admin:sl:processing:0:dash
[ 🖥 به تفکیک سرور ] → admin:sstsrv:0
```

#### loadServices()
**File:** `src/lib/bot/dashboard.ts`

```
[L851] server_id,volume_gb,volume_gb_exact,used_bytes
[L854] id,name
```

#### emoji()
**File:** `src/lib/bot/dashboard.ts`

```
[L891] ⚪
[L891] 🟢
[L891] ⚪
[L891] 🔴
```

#### byServerScreen()
**File:** `src/lib/bot/dashboard.ts`

```
[L893] 🖥 سرویس‌ها به تفکیک سرور
[L897] {fa(s.active)} فعال · {fa(s.expired)} منقضی
[L899] ⚪ هنوز سروری ثبت نشده است.
[L900] 💡 صفحهٔ {fa(p + 1)} از {fa(pages)}
[L905] ◀️ قبلی
[L905] admin:sstsrv:{p - 1}
[L906] {fa(p + 1)} از {fa(pages)}
[L907] بعدی ▶️
[L907] admin:sstsrv:{p + 1}
```

**Buttons:**
```
[ ◀️ قبلی ] → admin:sstsrv:{p - 1}
[ {fa(p + 1)} از {fa(pages)} ] → admin:dnop
[ بعدی ▶️ ] → admin:sstsrv:{p + 1}
```

#### loadByServer()
**File:** `src/lib/bot/dashboard.ts`

```
[L914] id,name,enabled,health_status
[L915] server_id,status
```

#### serverProgress()
**File:** `src/lib/bot/dashboard.ts`

```
[L932] ⏳ در حال بررسی سرورها…
[L934] 🖥
[L934] بررسی‌شده
[L934] {fa(done)} از {fa(total)}
[L934] 🔴
[L934] ناموفق
[L935] لطفاً چند لحظه صبر کنید.
```

#### serverResultScreen()
**File:** `src/lib/bot/dashboard.ts`

```
[L940] 🖥 سلامت سرورها
[L941] نتیجهٔ تست اتصال همهٔ سرورها.
[L945] ⚪
[L945] 🟢
[L945] 🔴
[L947] {r.ok === null ? "غیرفعال" : r.ok ? "برقرار" : "قطع"} · {fa(r.services)} سرویس
[L950] ⚪ هنوز سروری ثبت نشده است.
[L951] 💡 سرور قطع‌شده را از «سرورها» بررسی کنید.
[L953] 🔄 بررسی دوباره
```

**Buttons:**
```
[ 🔄 بررسی دوباره ] → admin:hsrv
```

#### edit()
**File:** `src/lib/bot/dashboard.ts`

```
[L971] ℹ️ تغییری نشده
```

#### guarded()
**File:** `src/lib/bot/dashboard.ts`

```
[L990] dash_{op}
```

#### dashboardCallback()
**File:** `src/lib/bot/dashboard.ts`

```
[L1017] ℹ️ تغییری نشده
[L1044] {keyLabel(c)} تا {keyLabel(d)}
[L1060] {jday(new Date(range.from + 12 * 3600e3))} تا {jday(new Date(now))}
[L1111] admin:sstsrv:{b ?? 0}
```

#### dashboardText()
**File:** `src/lib/bot/dashboard.ts`

```
[L1192] تاریخ را به شکل سال/ماه/روز شمسی بفرستید.
[L1235] {keyLabel(from)} تا {keyLabel(key ?? "")}
```

### 4.0 src/lib/bot/forced.ts

#### when()
**File:** `src/lib/bot/forced.ts`

```
[L46] {RLM}{JDATE.format(d)} - {JTIME.format(d)}
```

#### FM()
**File:** `src/lib/bot/forced.ts`

```
[L58] <b>{markTitle(title)}</b>
[L60] 💡 {tip}
```

#### L()
**File:** `src/lib/bot/forced.ts`

```
[L64] {emoji} {label}: {typeof value === "number" ? fa(value) : value}
```

#### NAV()
**File:** `src/lib/bot/forced.ts`

```
[L68] ↩️ بازگشت
[L69] 🏠 منوی اصلی
```

**Buttons:**
```
[ ↩️ بازگشت ] → admin:fc
[ 🏠 منوی اصلی ] → admin:home
```

#### CANCEL()
**File:** `src/lib/bot/forced.ts`

```
[L71] ❌ انصراف
```

**Buttons:**
```
[ ❌ انصراف ] → admin:cancel
```

#### chName()
**File:** `src/lib/bot/forced.ts`

```
[L108] @{c.username}
```

#### chLink()
**File:** `src/lib/bot/forced.ts`

```
[L109] https://t.me/{c.username}
```

#### BOT_ACCESS_ERRORS()
**File:** `src/lib/bot/forced.ts`

```
[L186] chat not found
[L187] bot is not a member
[L188] not enough rights
[L189] member list is inaccessible
[L190] bot was kicked
```

#### gateMessage()
**File:** `src/lib/bot/forced.ts`

```
[L278] کانال
[L278] هر دو کانال
[L278] همهٔ کانال‌های
[L279] 🔐 <b>کاربر گرامی، خوش آمدید.</b>

برای استفاده از خدمات ربات ApexNet، لطفاً ابتدا در {channelPhrase} رسمی زیر عضو شوید و سپس دکمهٔ «✅ عضو شدم» را انتخاب نمایید.

با سپاس از همراهی شما 🌱
[L285] 📢 {c.title?.trim() || (c.username ? "@" + c.username : "کانال رسمی ApexNet")}
[L289] ✅ عضو شدم
```

**Buttons:**
```
[ 📢 {c.title?.trim() || (c.username ? "@" + c.username : "کانال رسمی ApexNet")} ] → URL: {url}
[ ✅ عضو شدم ] → fc:check
```

#### VERIFIED_MSG()
**File:** `src/lib/bot/forced.ts`

```
[L297] ✅ عضویت شما تأیید شد

حالا می‌توانید از امکانات ربات استفاده کنید.
```

#### CHECK_FAILED_MSG()
**File:** `src/lib/bot/forced.ts`

```
[L299] ⚠️ بررسی ناموفق
[L300] الان نمی‌تونیم عضویتت رو بررسی کنیم.
[L302] چند لحظه دیگه دوباره امتحان کن.
```

#### STILL_MISSING()
**File:** `src/lib/bot/forced.ts`

```
[L304] هنوز در همه‌ی کانال‌ها عضو نشدی. بعد از عضویت دوباره بزن.
```

#### forcedUsageGuard()
**File:** `src/lib/bot/forced.ts`

```
[L357] 📌 اول در کانال‌ها عضو شو.
```

#### handleCheck()
**File:** `src/lib/bot/forced.ts`

```
[L379] 🔄 تلاش دوباره
[L402] 🔄 تلاش دوباره
```

**Buttons:**
```
[ 🔄 تلاش دوباره ] → fc:check
[ 🔄 تلاش دوباره ] → fc:check
```

#### status()
**File:** `src/lib/bot/forced.ts`

```
[L432] 🟢
[L432] ⚪
[L432] وضعیت
[L432] فعال
[L432] غیرفعال
```

#### home()
**File:** `src/lib/bot/forced.ts`

```
[L444] 📌 عضویت اجباری
[L445] هنوز کانالی برای عضویت اجباری ثبت نشده است.
[L446] ⚪
[L446] وضعیت
[L446] غیرفعال
[L446] 📢
[L446] کانال‌ها
[L447] با «➕ افزودن کانال» شروع کنید.
[L450] ➕ افزودن کانال
[L452] ↩️ بازگشت
[L453] 🏠 منوی اصلی
[L463] 📌 عضویت اجباری
[L464] کاربران برای استفاده از ربات باید در کانال‌های زیر عضو باشند.
[L467] 📢
[L467] کانال‌ها
[L468] ✅
[L468] بررسی موفق امروز
[L469] 🚫
[L469] ردشده امروز
[L471] ربات باید در هر کانال ادمین باشد تا عضویت را بررسی کند.
[L475] 📢 کانال‌ها
[L476] ➕ افزودن کانال
[L479] ⚪ غیرفعال کردن
[L479] 🟢 فعال کردن
[L480] 👁 پیش‌نمایش
[L483] ↩️ بازگشت
[L484] 🏠 منوی اصلی
```

**Buttons:**
```
[ ➕ افزودن کانال ] → admin:fcadd
[ ↩️ بازگشت ] → admin:comms
[ 🏠 منوی اصلی ] → admin:home
[ 📢 کانال‌ها ] → admin:fcl
[ ➕ افزودن کانال ] → admin:fcadd
[ {enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} ] → admin:fctg
[ 👁 پیش‌نمایش ] → admin:fcpv
[ ↩️ بازگشت ] → admin:comms
[ 🏠 منوی اصلی ] → admin:home
```

#### toggleGlobal()
**File:** `src/lib/bot/forced.ts`

```
[L499] ⚪ عضویت اجباری غیرفعال شد
[L500] کاربران بدون عضویت هم می‌توانند از ربات استفاده کنند.
[L501] 📢
[L501] کانال‌های ثبت‌شده
[L502] هر وقت خواستید دوباره فعالش کنید.
[L505] 📌 عضویت اجباری
[L506] 🏠 منوی اصلی
[L516] ⚠️ فعال‌سازی ممکن نیست
[L517] هیچ کانال فعالی ثبت نشده است.
[L518] 📢
[L518] کانال‌های فعال
[L519] اول یک کانال اضافه کنید.
[L522] ➕ افزودن کانال
[L523] ↩️ بازگشت
[L533] 🟢 عضویت اجباری فعال شد
[L534] از همین حالا کاربران باید عضو کانال‌ها باشند.
[L535] 📢
[L535] کانال‌های فعال
[L536] ادمین‌ها از این بررسی معاف هستند.
[L539] 📌 عضویت اجباری
[L540] 🏠 منوی اصلی
```

**Buttons:**
```
[ 📌 عضویت اجباری ] → admin:fc
[ 🏠 منوی اصلی ] → admin:home
[ ➕ افزودن کانال ] → admin:fcadd
[ ↩️ بازگشت ] → admin:fc
[ 📌 عضویت اجباری ] → admin:fc
[ 🏠 منوی اصلی ] → admin:home
```

#### list()
**File:** `src/lib/bot/forced.ts`

```
[L550] ◀️ قبلی
[L550] admin:fcl:p:{page - 1}
[L551] بعدی ▶️
[L551] admin:fcl:p:{page + 1}
[L555] 📢 کانال‌ها
[L556] کانال‌های عضویت اجباری.
[L558] 🔢
[L558] تعداد کل
[L559] 🟢
[L559] فعال
[L560] ⚪
[L560] غیرفعال
[L562] یک کانال را برای مدیریت انتخاب کنید.
[L567] {!c.enabled ? "⚪" : c.botIsAdmin ? "🟢" : "⚠️"} {c.username ? "@" + c.username : c.title}
[L571] ➕ افزودن کانال
```

**Buttons:**
```
[ ◀️ قبلی ] → admin:fcl:p:{page - 1}
[ بعدی ▶️ ] → admin:fcl:p:{page + 1}
[ {!c.enabled ? "⚪" : c.botIsAdmin ? "🟢" : "⚠️"} {c.username ? "@" + c.username : c.title} ] → admin:fc1:{c.id}
[ ➕ افزودن کانال ] → admin:fcadd
```

#### channelPage()
**File:** `src/lib/bot/forced.ts`

```
[L580] این کانال فعلاً بررسی نمی‌شود.
[L582] تا ادمین‌شدن ربات، این کانال بررسی نمی‌شود.
[L583] با «غیرفعال کردن»، عضویت در این کانال دیگر لازم نیست.
[L587] 📢 {chName(c)}
[L588] جزئیات کانال عضویت اجباری.
[L591] 🤖
[L591] دسترسی ربات
[L591] ادمین
[L591] ⚠️
[L591] دسترسی ربات
[L591] ادمین نیست
[L592] 🔗
[L592] لینک
[L593] 🕒
[L593] افزوده‌شده
[L599] 🩺 بررسی ربات
[L600] ✏️ ویرایش لینک
[L603] ⚪ غیرفعال کردن
[L603] 🟢 فعال کردن
[L604] 🗑 حذف
[L607] ↩️ بازگشت
[L608] 🏠 منوی اصلی
```

**Buttons:**
```
[ 🩺 بررسی ربات ] → admin:fcchk:{c.id}
[ ✏️ ویرایش لینک ] → admin:fcln:{c.id}
[ {c.enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} ] → admin:fcct:{c.id}
[ 🗑 حذف ] → admin:fcdel:{c.id}
[ ↩️ بازگشت ] → admin:fcl
[ 🏠 منوی اصلی ] → admin:home
```

#### ADD_PROMPT()
**File:** `src/lib/bot/forced.ts`

```
[L624] ➕ افزودن کانال
[L625] آیدی کانال را بفرستید یا یک پیام از کانال را به ربات فوروارد کنید.
[L627] مثال: @ApexNet. برای کانال خصوصی، پیام را فوروارد کنید.
```

#### BAD_ID()
**File:** `src/lib/bot/forced.ts`

```
[L630] ⚠️ آیدی نامعتبر
[L631] آیدی باید با @ شروع شود و ۵ تا ۳۲ حرف انگلیسی، عدد یا _ باشد.
[L633] دوباره بفرستید یا پیامی از کانال فوروارد کنید.
```

#### BAD_LINK()
**File:** `src/lib/bot/forced.ts`

```
[L636] ⚠️ لینک نامعتبر
[L637] لینک دعوت باید با https://t.me/ شروع شود.
[L639] لینک را دوباره بفرستید.
```

#### notAdminMsg()
**File:** `src/lib/bot/forced.ts`

```
[L643] ⚠️ ربات ادمین نیست
[L644] ربات باید در این کانال ادمین باشد تا عضویت را بررسی کند.
[L645] 📢
[L645] کانال
[L646] ربات را ادمین کنید و «🔄 بررسی دوباره» را بزنید.
```

#### limitMsg()
**File:** `src/lib/bot/forced.ts`

```
[L650] ⚠️ سقف کانال‌ها پر شده است
[L651] حداکثر {fa(MAX_CHANNELS)} کانال می‌توانید ثبت کنید.
[L652] 📢
[L652] کانال‌های ثبت‌شده
[L653] برای افزودن کانال جدید، یکی از قبلی‌ها را حذف کنید.
```

#### startAdd()
**File:** `src/lib/bot/forced.ts`

```
[L664] 📢 کانال‌ها
[L665] ↩️ بازگشت
```

**Buttons:**
```
[ 📢 کانال‌ها ] → admin:fcl
[ ↩️ بازگشت ] → admin:fc
```

#### resolveAndAdd()
**File:** `src/lib/bot/forced.ts`

```
[L692] ⚠️ کانال پیدا نشد
[L693] کانالی با این آیدی وجود ندارد یا ربات به آن دسترسی ندارد.
[L694] 📢
[L694] ورودی
[L695] آیدی را بررسی کنید و دوباره بفرستید.
[L711] ⚠️ کانال تکراری
[L712] این کانال قبلاً در فهرست ثبت شده است.
[L713] 📢
[L713] کانال
[L714] برای تغییر، آن را از فهرست کانال‌ها انتخاب کنید.
[L719] 📢 کانال‌ها
[L720] ↩️ بازگشت
[L731] 📢 کانال‌ها
[L732] ↩️ بازگشت
[L741] 🔄 بررسی دوباره
[L749] 🔗 لینک دعوت
[L750] این کانال خصوصی است. لینک دعوت آن را بفرستید.
[L751] 📢
[L751] کانال
[L752] کاربران با همین لینک عضو می‌شوند.
```

**Buttons:**
```
[ 📢 کانال‌ها ] → admin:fcl
[ ↩️ بازگشت ] → admin:fc
[ 📢 کانال‌ها ] → admin:fcl
[ ↩️ بازگشت ] → admin:fc
[ 🔄 بررسی دوباره ] → admin:fcretry:{chat.id}
```

#### insertChannel()
**File:** `src/lib/bot/forced.ts`

```
[L797] ✅ کانال اضافه شد
[L798] عضویت در این کانال از همین حالا اجباری است.
[L799] 📢
[L799] کانال
[L799] 🟢
[L799] وضعیت
[L799] فعال
[L799] 🤖
[L799] دسترسی ربات
[L799] ادمین
[L801] کاربران برای ادامه باید عضو شوند.
[L802] عضویت اجباری هنوز خاموش است؛ از صفحه‌ی اصلی فعالش کنید.
[L807] ➕ کانال بعدی
[L807] 📢 کانال‌ها
```

**Buttons:**
```
[ ➕ کانال بعدی ] → admin:fcadd
[ 📢 کانال‌ها ] → admin:fcl
```

#### forcedAdminText()
**File:** `src/lib/bot/forced.ts`

```
[L838] @{link[1]}
[L839] @{t.replace(/^@/, "")}
[L892] ✅ ذخیره شد
[L893] لینک دعوت به‌روزرسانی شد.
[L894] 📢
[L894] کانال
[L894] 🔗
[L894] لینک
[L895] کاربران از همین حالا با لینک جدید عضو می‌شوند.
[L901] 📢 صفحه‌ی کانال
[L902] 📌 عضویت اجباری
[L904] 🏠 منوی اصلی
```

**Buttons:**
```
[ 📢 صفحه‌ی کانال ] → admin:fc1:{c.id}
[ 📌 عضویت اجباری ] → admin:fc
[ 🏠 منوی اصلی ] → admin:home
```

#### forcedAdminRoute()
**File:** `src/lib/bot/forced.ts`

```
[L934] ⚠️ غیرفعال کردن عضویت اجباری
[L935] آیا مطمئنید؟ کاربران بدون عضویت در کانال‌ها هم می‌توانند از ربات استفاده کنند.
[L936] 📢
[L936] کانال‌های ثبت‌شده
[L937] هر وقت می‌توانید دوباره فعالش کنید.
[L939] ⚪ تأیید غیرفعال‌سازی
[L970] ⚠️ پیش‌نمایش ممکن نیست
[L971] هیچ کانال فعالی برای نمایش وجود ندارد.
[L973] اول یک کانال اضافه کنید.
[L975] ↩️ بازگشت
[L979] ↩️ بازگشت
[L1000] 🩺 بررسی ربات
[L1001] دسترسی ربات در این کانال بررسی شد.
[L1001] ربات در این کانال ادمین نیست.
[L1003] 📢
[L1003] کانال
[L1004] 🤖
[L1004] دسترسی ربات
[L1004] ادمین
[L1004] ادمین نیست
[L1005] ✅
[L1005] نتیجه
[L1005] آماده
[L1005] ⚠️
[L1005] نتیجه
[L1005] نیازمند اقدام
[L1008] عضویت این کانال بدون مشکل بررسی می‌شود.
[L1009] ربات را ادمین کنید و دوباره بررسی کنید.
[L1013] 🩺 بررسی دوباره
[L1014] 📢 صفحه‌ی کانال
[L1016] 🏠 منوی اصلی
[L1030] ✏️ ویرایش لینک
[L1031] لینک جدید را بفرستید.
[L1032] 🔗
[L1032] لینک فعلی
[L1033] لینک باید با https://t.me/ شروع شود.
[L1047] ⚠️ غیرفعال کردن کانال
[L1048] آیا مطمئنید؟ کاربران دیگر برای استفاده از ربات نیازی به عضویت در این کانال ندارند.
[L1049] 📢
[L1049] کانال
[L1050] هر وقت می‌توانید دوباره فعالش کنید.
[L1053] ⚪ تأیید غیرفعال‌سازی
[L1054] ❌ انصراف
[L1067] 🩺 بررسی ربات
[L1068] 📢 صفحه‌ی کانال
[L1070] 🏠 منوی اصلی
[L1081] ✅ ذخیره شد
[L1082] وضعیت کانال به‌روزرسانی شد.
[L1083] 📢
[L1083] کانال
[L1084] کاربران از همین حالا باید عضو این کانال باشند.
[L1088] 📢 صفحه‌ی کانال
[L1089] 📌 عضویت اجباری
[L1091] 🏠 منوی اصلی
[L1104] ✅ ذخیره شد
[L1105] وضعیت کانال به‌روزرسانی شد.
[L1106] 📢
[L1106] کانال
[L1108] کاربران دیگر ملزم به عضویت در این کانال نیستند. عضویت اجباری هم خودکار غیرفعال شد.
[L1109] کاربران دیگر ملزم به عضویت در این کانال نیستند.
[L1113] 📢 صفحه‌ی کانال
[L1114] 📌 عضویت اجباری
[L1116] 🏠 منوی اصلی
[L1125] 🗑 حذف کانال
[L1126] این کانال از فهرست عضویت اجباری برداشته می‌شود.
[L1127] 📢
[L1127] کانال
[L1128] اگر فقط می‌خواهید موقتاً کنار برود، «غیرفعال کردن» را بزنید.
[L1131] 🗑 بله، حذف شود
[L1132] ❌ انصراف
[L1147] ✅ حذف شد
[L1148] کانال از عضویت اجباری برداشته شد.
[L1149] 📢
[L1149] کانال
[L1150] عضویت اجباری هم خودکار غیرفعال شد.
[L1150] هر وقت خواستید دوباره اضافه‌اش کنید.
[L1154] 📢 کانال‌ها
[L1155] 📌 عضویت اجباری
[L1157] 🏠 منوی اصلی
```

**Buttons:**
```
[ ⚪ تأیید غیرفعال‌سازی ] → admin:fctgoff
[ ↩️ بازگشت ] → admin:fc
[ ↩️ بازگشت ] → admin:fc
[ 🩺 بررسی دوباره ] → admin:fcchk:{ch.id}
[ 📢 صفحه‌ی کانال ] → admin:fc1:{ch.id}
[ 🏠 منوی اصلی ] → admin:home
[ ⚪ تأیید غیرفعال‌سازی ] → admin:fcctoff:{ch.id}
[ ❌ انصراف ] → admin:fc1:{ch.id}
[ 🩺 بررسی ربات ] → admin:fcchk:{ch.id}
[ 📢 صفحه‌ی کانال ] → admin:fc1:{ch.id}
[ 🏠 منوی اصلی ] → admin:home
[ 📢 صفحه‌ی کانال ] → admin:fc1:{ch.id}
[ 📌 عضویت اجباری ] → admin:fc
[ 🏠 منوی اصلی ] → admin:home
[ 📢 صفحه‌ی کانال ] → admin:fc1:{ch.id}
[ 📌 عضویت اجباری ] → admin:fc
[ 🏠 منوی اصلی ] → admin:home
[ 🗑 بله، حذف شود ] → admin:fcdelok:{ch.id}
[ ❌ انصراف ] → admin:fc1:{ch.id}
[ 📢 کانال‌ها ] → admin:fcl
[ 📌 عضویت اجباری ] → admin:fc
[ 🏠 منوی اصلی ] → admin:home
```

### 4.0 src/lib/bot/item-grid.ts

#### clipLabel()
**File:** `src/lib/bot/item-grid.ts`

```
[L15] {chars.slice(0, max).join("")}…
```

#### serviceItemLabel()
**File:** `src/lib/bot/item-grid.ts`

```
[L18] 📦 {clipLabel(code.toUpperCase())}
```

#### userItemLabel()
**File:** `src/lib/bot/item-grid.ts`

```
[L20] 👤 {clipLabel(fullName)}
```

#### orderStatusEmoji()
**File:** `src/lib/bot/item-grid.ts`

```
[L25] ⏳
[L27] 🔴
[L29] ⚪
[L30] ✅
```

#### orderItemLabel()
**File:** `src/lib/bot/item-grid.ts`

```
[L35] 🛒 | {publicId} | {orderStatusEmoji(status)}
```

### 4.0 src/lib/bot/public-id.ts

#### normalizePublicId()
**File:** `src/lib/bot/public-id.ts`

```
[L43] AX-{m[1]}
```

### 4.0 src/lib/bot/referrals.ts

#### referralScreen()
**File:** `src/lib/bot/referrals.ts`

```
[L78] 🎁 <b>دعوت دوستان</b>

با دعوت دوستان خود به ربات، به ازای هر عضو جدید پاداش بگیرید!

👥 دعوت‌شده‌ها : {n(stats.total)} نفر
💰 پاداش دریافت‌شده : {cpMoney(stats.sum)}

🔗 لینک دعوت اختصاصی شما :
<code>{cpEsc(link)}</code>

💡 با ورود هر دوست از طریق لینک شما، پاداش به‌صورت خودکار ثبت می‌شود.
[L81] {KEEP_ROW}📤 ارسال لینک برای دوستان
[L82] https://t.me/share/url?url={encodeURIComponent(link)}
[L85] {KEEP_ROW}🔙 منوی اصلی
```

**Buttons:**
```
[ {KEEP_ROW}🔙 منوی اصلی ] → menu:home
[ {KEEP_ROW}📤 ارسال لینک برای دوستان ] → URL: https://t.me/share/url?url={encodeURIComponent(link)}
```

#### referralList()
**File:** `src/lib/bot/referrals.ts`

```
[L103] 📋 دعوت‌های من
[L104] وضعیت پاداش هر دوست دعوت‌شده.
[L105] 🔢
[L105] تعداد کل
[L105] 📄
[L105] صفحه
[L105] {n(page + 1)} از {n(pagesN)}
[L107] 💡 پاداش هر دوست پس از عضویت او به کیف پول شما اضافه می‌شود.
[L108] 💡 هنوز کسی با لینک شما وارد نشده است.
[L114] {r.reward_status === "paid" ? "✅" : r.reward_status === "available" ? "🎁" : "⏳"} {name} · {jday(r.created_at)}
[L118] ◀️ قبلی
[L118] ref:list:{page - 1}
[L119] بعدی ▶️
[L119] ref:list:{page + 1}
[L121] ↩️ بازگشت
[L121] 🏠 منوی اصلی
```

**Buttons:**
```
[ {r.reward_status === "paid" ? "✅" : r.reward_status === "available" ? "🎁" : "⏳"} {name} · {jday(r.created_at)} ] → {r.reward_status === "available" ? «referral:claim:{r.id}» : «ref:noop»}
[ ◀️ قبلی ] → ref:list:{page - 1}
[ بعدی ▶️ ] → ref:list:{page + 1}
[ 🏠 منوی اصلی ] → menu:home
[ ↩️ بازگشت ] → menu:referrals
```

#### handleReferralCallback()
**File:** `src/lib/bot/referrals.ts`

```
[L150] 🎁 دریافت پاداش
[L150] 🎁 Claim reward
[L152] 🏠 منوی اصلی
[L152] 🏠 Main menu
```

**Buttons:**
```
[ {language === "fa" ? «🏠 منوی اصلی» : «🏠 Main menu»} ] → menu:home
[ {language === "fa" ? «🎁 دریافت پاداش» : «🎁 Claim reward»} ] → {data}
```

#### referralRewardText()
**File:** `src/lib/bot/referrals.ts`

```
[L192] 🎉 پاداش دعوت شما واریز شد
[L193] یک کاربر جدید با لینک دعوت شما عضو شد :
[L195] 💵 مبلغ پاداش : {cpMoney(rewardToman)}
[L196] 💳 موجودی فعلی : {cpMoney(balance)}
[L197] 👥 کل دعوت‌ها : {cpFa(total)} نفر
[L199] 💡 با دعوت دوستان بیشتر، موجودی کیف پول خود را رایگان افزایش دهید 💙
```

#### referralRewardKeyboard()
**File:** `src/lib/bot/referrals.ts`

```
[L203] 🎁 لینک دعوت من
[L203] 🎁 My invite link
[L204] 🛒 خرید سرویس
[L204] 🛒 Buy service
[L206] 👛 کیف پول
[L206] 👛 Wallet
[L207] 🔙 منوی اصلی
[L207] 🔙 Main menu
```

**Buttons:**
```
[ {fa ? «🔙 منوی اصلی» : «🔙 Main menu»} ] → menu:home
[ {KEEP_ROW}{(fa ? "👛 کیف پول" : "👛 Wallet")} ] → menu:wallet
[ {fa ? «🛒 خرید سرویس» : «🛒 Buy service»} ] → menu:buy
[ {KEEP_ROW}{(fa ? "🎁 لینک دعوت من" : "🎁 My invite link")} ] → menu:referrals
```

### 4.0 src/lib/bot/sched-admin.ts

#### BACK()
**File:** `src/lib/bot/sched-admin.ts`

```
[L44] ↩️ بازگشت
```

#### STATUS_LABEL()
**File:** `src/lib/bot/sched-admin.ts`

```
[L46] 🟢 فعال
[L47] 🟡 متوقف
[L48] 🔴 بدون پاسخ
```

#### mainView()
**File:** `src/lib/bot/sched-admin.ts`

```
[L59] <b>⏰ زمان‌بند</b>
[L61] مدیریت هشدارها و بررسی‌های خودکار.
[L63] 📡
[L63] وضعیت
[L64] 🕒
[L64] آخرین اجرا
[L65] ⏱
[L65] فاصله‌ی بررسی
[L66] 🔔
[L66] هشدارهای فعال
[L66] {num(enabledAlertCount(s))} از {num(6)}
[L68] 💡 تنظیمات بلافاصله اعمال می‌شود.
[L73] ⏸ توقف زمان‌بند
[L73] ▶️ شروع زمان‌بند
[L75] 🔔 هشدارها
[L76] ⏱ فاصله‌ها
[L79] ⚙️ آستانه‌ها
[L80] 📜 گزارش
[L82] ▶️ اجرای دستی
```

#### stopConfirmView()
**File:** `src/lib/bot/sched-admin.ts`

```
[L88] <b>⚠️ توقف زمان‌بند</b>

با توقف، هیچ هشدار و بررسی خودکاری انجام نمی‌شود. مطمئنید؟
[L90] ✅ بله، متوقف شود
[L91] ❌ خیر
```

#### alertLabel()
**File:** `src/lib/bot/sched-admin.ts`

```
[L106] حجم {num(s.usage_percent)}٪
[L108] حجم اتمام
[L110] {num(s.expiry_days)} روز تا انقضا
[L112] مهلت اتمام شد
[L114] سلامت سرورها
[L116] پرداخت‌های معوق
```

#### ALERT_ROW()
**File:** `src/lib/bot/sched-admin.ts`

```
[L120] 📈
[L121] 📦
[L122] ⏳
[L123] ⛔
[L124] 🖥
[L125] 💳
```

#### alertRowLabel()
**File:** `src/lib/bot/sched-admin.ts`

```
[L129] حجم {num(s.usage_percent)} درصد
```

#### onOff()
**File:** `src/lib/bot/sched-admin.ts`

```
[L130] 🟢 روشن
[L130] ⚪ خاموش
```

#### alertsView()
**File:** `src/lib/bot/sched-admin.ts`

```
[L134] <b>🔔 هشدارها</b>
[L136] برای روشن یا خاموش کردن هر مورد بزنید.
[L140] 💡 هشدارهای خاموش برای کسی ارسال نمی‌شوند.
[L147] {s[k] ? "🟢" : "⚪"} {alertLabel(k, s)}
[L148] sch:alt:{start + j}
```

#### GROUP_META()
**File:** `src/lib/bot/sched-admin.ts`

```
[L161] 📊
[L161] حجم و سلامت سرورها
[L162] 📊 حجم و سلامت
[L163] فاصله‌ی حجم و سلامت
[L164] هر چند وقت یک‌بار حجم سرویس‌ها و سلامت سرورها بررسی شود؟
[L165] فاصله‌ی کوتاه‌تر یعنی هشدار سریع‌تر، ولی فشار بیشتری به سرورها می‌آورد.
[L168] ⏳
[L168] انقضا و مهلت
[L169] ⏳ انقضا و مهلت
[L170] فاصله‌ی انقضا و مهلت
[L171] هر چند وقت یک‌بار انقضای سرویس‌ها و پایان مهلت‌ها بررسی شود؟
[L172] برای انقضا معمولاً بازه‌ی طولانی‌تر هم کافی است.
[L175] 💳
[L175] پرداخت‌های معوق
[L176] 💳 پرداخت‌های معوق
[L177] فاصله‌ی پرداخت‌های معوق
[L178] هر چند وقت یک‌بار پرداخت‌های معوق بررسی شود؟
[L179] تغییر از بررسی بعدی اعمال می‌شود.
```

#### intervalsView()
**File:** `src/lib/bot/sched-admin.ts`

```
[L186] <b>⏱ فاصله‌ی بررسی</b>
[L188] هر بخش هر چند وقت یک‌بار بررسی شود؟
[L194] 💡 {GROUP_META.fast.hint}
[L196] sch:ivg:{g}
```

#### intervalGroupView()
**File:** `src/lib/bot/sched-admin.ts`

```
[L204] <b>⏱ {m.title}</b>
[L208] 🔹
[L208] مقدار فعلی
[L210] 💡 {m.hint}
[L213] {v === cur ? "✅ " : ""}{intervalLabel(v)}
[L214] sch:ivs:{g}:{v}
```

#### TH_META()
**File:** `src/lib/bot/sched-admin.ts`

```
[L231] <b>📈 آستانه‌ی هشدار حجم</b>
[L232] وقتی مصرف هر سرویس به این درصد برسد، به مشتری هشدار داده می‌شود.
[L234] 💡 بازه‌ی مجاز ۵۰ تا ۹۹ است. عدد کمتر یعنی هشدار زودتر.
[L235] {num(v)} درصد
[L238] <b>📅 یادآوری انقضا</b>
[L239] چند روز مانده به پایان سرویس، یادآوری برای مشتری ارسال شود؟
[L241] 💡 بازه‌ی مجاز ۱ تا ۳۰ روز است. فرصت تمدید را در نظر بگیرید.
[L242] {num(v)} روز مانده
[L245] <b>🔴 آستانه‌ی قطع سرور</b>
[L246] بعد از چند بررسی ناموفق پشت‌سرهم، سرور «قطع‌شده» اعلام شود؟
[L248] 💡 بازه‌ی مجاز ۱ تا ۱۰ است. عدد بسیار کم ممکن است هشدار اشتباه بدهد.
[L249] {num(v)} بررسی ناموفق
[L252] <b>💳 آستانه‌ی پرداخت معوق</b>
[L253] بعد از چند دقیقه بدون پرداخت، سفارش «معوق» حساب شود؟
[L255] 💡 بازه‌ی مجاز ۵ تا ۱۴۴۰ دقیقه است (۱۴۴۰ دقیقه = ۲۴ ساعت).
[L256] {num(v)} دقیقه
[L259] <b>🔁 تکرار هشدار پرداخت</b>
[L260] تا زمانی که پرداخت انجام نشده، هشدار هر چند ساعت یک‌بار تکرار شود؟
[L262] 💡 بازه‌ی مجاز ۱ تا ۴۸ ساعت است. عدد کم یعنی پیام‌های بیشتر.
[L263] هر {num(v)} ساعت
```

#### thresholdsView()
**File:** `src/lib/bot/sched-admin.ts`

```
[L270] <b>⚙️ آستانه‌ها</b>
[L272] هر آستانه تعیین می‌کند هشدار چه زمانی ارسال شود.
[L274] 📈
[L274] هشدار حجم
[L274] {num(s.usage_percent)} درصد
[L275] 📅
[L275] یادآوری انقضا
[L275] {num(s.expiry_days)} روز مانده
[L276] 🔴
[L276] قطع سرور
[L276] {num(s.health_fail_count)} بررسی ناموفق
[L277] 💳
[L277] پرداخت معوق
[L277] {num(s.payment_overdue_min)} دقیقه
[L278] 🔁
[L278] تکرار هشدار پرداخت
[L278] هر {num(s.payment_repeat_hours)} ساعت
[L280] 💡 برای تغییر هر مورد، دکمه‌اش را بزنید.
[L286] 📈 حجم
[L287] 📅 انقضا
[L289] 🔴 قطع سرور
[L291] 💳 پرداخت معوق
[L292] 🔁 تکرار
```

#### thresholdInputView()
**File:** `src/lib/bot/sched-admin.ts`

```
[L305] 🔹
[L305] مقدار فعلی
[L305] <b>{m.value(s[key])}</b>
[L307] ✏️ فقط یک عدد بفرستید، مثال: <code>{m.example}</code>
[L311] ❌ انصراف
```

#### thresholdSavedMessage()
**File:** `src/lib/bot/sched-admin.ts`

```
[L316] <b>✅ ذخیره شد</b>
[L318] 🔹
[L318] مقدار قبلی
[L319] 🔹
[L319] مقدار جدید
[L319] <b>{m.value(current)}</b>
[L321] 💡 از بررسی بعدی اعمال می‌شود.
```

#### thresholdWarning()
**File:** `src/lib/bot/sched-admin.ts`

```
[L328] <b>⚠️ مقدار نامعتبر</b>
[L330] عدد باید بین <b>{num(r.min)} تا {num(r.max)}</b> باشد.
[L332] ✏️ دوباره بفرستید، مثال: <code>{m.example}</code>
[L334] 💡 فقط عدد انگلیسی یا فارسی، بدون حروف و علامت.
```

#### reportView()
**File:** `src/lib/bot/sched-admin.ts`

```
[L351] └ 🕒 {jDateTime(new Date(e.created_at))}
[L353] 🌿 همه‌چیز آرام است.
[L353] هنوز هشدار یا رویدادی ثبت نشده است.
[L355] <b>📜 گزارش زمان‌بند</b>
[L358] 🕒
[L359] آخرین اجرا
[L362] ✅
[L362] اجرای موفق ۲۴ ساعت اخیر
[L363] ⚠️
[L363] اجرای ناموفق
[L364] 📨
[L364] پیام‌های ارسال‌شده
[L366] 📌 آخرین رویدادها
[L370] 🔄 بروزرسانی
```

#### settingsScreen()
**File:** `src/lib/bot/sched-admin.ts`

```
[L377] <b>⚙️ تنظیمات</b>
[L378] یک بخش را برای مدیریت انتخاب کنید.
[L379] مدیریت بخش‌های خودکار و تنظیمات ربات.
[L380] ⏰
[L380] زمان‌بند
[L386] ⏰ زمان‌بند
[L387] 🔐 امنیت
[L388] 💬 تنظیمات پشتیبانی
[L389] 👥 مدیران
[L391] ↩️ بازگشت
[L392] 🏠 منوی اصلی
```

**Buttons:**
```
[ 🔐 امنیت ] → admin:sec
[ 💬 تنظیمات پشتیبانی ] → admin:spc
[ 👥 مدیران ] → admin:am
[ ↩️ بازگشت ] → admin:home
[ 🏠 منوی اصلی ] → admin:home
```

#### schedulerCallback()
**File:** `src/lib/bot/sched-admin.ts`

```
[L455] ⏳ در حال اجرا...
[L456] ⚠️ اجرا با خطا مواجه شد.
[L461] ✅ اجرا شد · پیام‌های ارسال‌شده: {num(r.sent)}
```

### 4.0 src/lib/bot/sched-engine.ts

#### SVC_COLUMNS()
**File:** `src/lib/bot/sched-engine.ts`

```
[L321] id,server_id,public_id,client_email,volume_gb,volume_gb_exact,expires_at,is_trial,alerts_muted,used_bytes,warned_85,warned_100,warned_exp5,warned_expired,user:apexnet_users(telegram_id,language,expiry_notifications)
```

#### applyHealth()
**File:** `src/lib/bot/sched-engine.ts`

```
[L498] {sv.flag ?? ""} {sv.name}
```

### 4.0 src/lib/bot/sched-pure.ts

#### intervalColumn()
**File:** `src/lib/bot/sched-pure.ts`

```
[L68] interval_{g}_s
```

#### lastRunColumn()
**File:** `src/lib/bot/sched-pure.ts`

```
[L69] last_run_{g}
```

#### jDateTime()
**File:** `src/lib/bot/sched-pure.ts`

```
[L280] {jDate(d)} - {hm(d)}
```

#### relative()
**File:** `src/lib/bot/sched-pure.ts`

```
[L283] {num(s)} ثانیه پیش
[L284] {num(Math.floor(s / 60))} دقیقه پیش
[L285] {num(Math.floor(s / 3600))} ساعت پیش
```

#### outage()
**File:** `src/lib/bot/sched-pure.ts`

```
[L289] ۱ ساعت
[L289] {num(m)} دقیقه
[L292] {num(h)} ساعت و {num(r)} دقیقه
[L292] {num(h)} ساعت
```

#### intervalLabel()
**File:** `src/lib/bot/sched-pure.ts`

```
[L295] {num(sec)} ثانیه
[L296] {num(sec / 3600)} ساعت
[L297] {num(Math.round(sec / 60))} دقیقه
```

#### daysLeft()
**File:** `src/lib/bot/sched-pure.ts`

```
[L302] ۰ روز
[L302] 0 days
[L303] کمتر از ۱ روز
[L303] Less than 1 day
[L305] {num(d)} روز
[L305] 1 day
[L305] {d} days
```

#### remainingGb()
**File:** `src/lib/bot/sched-pure.ts`

```
[L309] {num(Math.max(0, total - used) / GB, l, 1)} {l === "fa" ? "گیگابایت" : "GB"}
```

#### usedPercent()
**File:** `src/lib/bot/sched-pure.ts`

```
[L311] {num(Math.max(0, Math.floor((used / total) * 100)), l)}{l === "fa" ? "٪" : "%"}
```

#### userAlertKeyboard()
**File:** `src/lib/bot/sched-pure.ts`

```
[L335] al:rn:{serviceId}
[L336] al:us:{serviceId}
[L338] al:off:{serviceId}
```

**Buttons:**
```
[ {t.off} ] → al:off:{serviceId}
[ {t.usage} ] → al:us:{serviceId}
[ {t.renew} ] → al:rn:{serviceId}
```

#### userAlertMessage()
**File:** `src/lib/bot/sched-pure.ts`

```
[L354] {t.service} : <code>{esc(i.code || "—")}</code>
[L355] {t.expires} : {i.expiresAt ? jDate(i.expiresAt, l) : "—"}
[L356] {t.timeLeft} : {daysLeft(i.expiresAt, i.now, l)}
[L357] {t.remaining} : {known ? remainingGb(i.totalBytes!, i.usedBytes!, l) : "—"}
[L358] {t.used} : {known ? usedPercent(i.totalBytes!, i.usedBytes!, l) : "—"}
[L361] 💡 {t[key].tip}
```

#### trialEndMessage()
**File:** `src/lib/bot/sched-pure.ts`

```
[L372] 🧪 <b>تست رایگان شما به پایان رسید</b>
[L374] سلام 👋
[L375] امیدواریم از سرعت و کیفیت سرویس راضی بوده باشید 🌹
[L377] 📦 سرویس : <code>{esc(code || "—")}</code>
[L378] 📌 علت پایان : {cause === "V2" ? "حجم تمام شد" : "زمان تست تمام شد"}
[L379] 🕒 زمان پایان : {jDateTime(endedAt)}
[L381] 🚀 با خرید سرویس، همین سرعت و کیفیت را بدون محدودیت تجربه کنید.
[L383] 💡 خرید سرویس فقط چند لحظه زمان می‌برد.
[L388] 🛒 خرید سرویس
[L389] 🏠 منوی اصلی
```

**Buttons:**
```
[ 🏠 منوی اصلی ] → menu:home
[ 🛒 خرید سرویس ] → menu:buy
```

#### mutedMessage()
**File:** `src/lib/bot/sched-pure.ts`

```
[L399] {t.mutedTitle}

{t.mutedBody(`<code>${esc(code)}</code>`)}
[L400] al:on:{serviceId}
```

**Buttons:**
```
[ {t.on} ] → al:on:{serviceId}
```

#### serverLabel()
**File:** `src/lib/bot/sched-pure.ts`

```
[L407] {esc(flag)} {esc(name)}
```

#### serverDownMessage()
**File:** `src/lib/bot/sched-pure.ts`

```
[L414] <b>🔴 سرور قطع شد</b>
[L416] اتصال به یکی از سرورها برقرار نیست.
[L418] 🖥 سرور : {serverLabel(sv.flag, sv.name)}
[L419] 🕒 زمان : {jDateTime(downSince)}
[L420] 📦 سرویس‌های فعال روی آن : {num(active)}
[L422] 💡 وضعیت و سلامت سرور را بررسی کنید.
[L427] 🩺 بررسی سلامت
[L428] 🖥 صفحه‌ی سرور
```

**Buttons:**
```
[ 🖥 صفحه‌ی سرور ] → admin:srv:{sv.id}
[ 🩺 بررسی سلامت ] → admin:srvh
```

#### serverUpMessage()
**File:** `src/lib/bot/sched-pure.ts`

```
[L437] <b>🟢 سرور دوباره وصل شد</b>
[L439] اتصال سرور برقرار شد.
[L441] 🖥 سرور : {serverLabel(sv.flag, sv.name)}
[L442] 🕒 زمان : {jDateTime(now)}
[L443] ⏱ مدت قطعی : {outage(downMs)}
[L445] 💡 نیازی به اقدام نیست.
[L447] 🖥 صفحه‌ی سرور
```

**Buttons:**
```
[ 🖥 صفحه‌ی سرور ] → admin:srv:{sv.id}
```

#### overdueMessage()
**File:** `src/lib/bot/sched-pure.ts`

```
[L454] <b>⏰ پرداخت در انتظار قدیمی</b>
[L457] یک پرداخت مدت زیادی منتظر تأیید مانده است.
[L458] چند پرداخت مدت زیادی منتظر تأیید مانده است.
[L460] ⏳ تعداد : {num(count)}
[L461] 🕒 قدیمی‌ترین : {relative(oldestAgeMs)}
[L463] 💡 لطفاً پرداخت‌های در انتظار را بررسی کنید.
[L468] 💳 پرداخت‌های در انتظار
[L470] ↩️ بازگشت
[L471] 🏠 منوی اصلی
```

**Buttons:**
```
[ 🏠 منوی اصلی ] → admin:home
[ ↩️ بازگشت ] → admin:fin
[ 💳 پرداخت‌های در انتظار ] → admin:fpay:pending:0
```

#### EVENT_TEXT()
**File:** `src/lib/bot/sched-pure.ts`

```
[L477] ⏰ هشدار حجم {code}
[L478] ⏰ اتمام حجم {code}
[L479] ⏰ یادآوری انقضا {code}
[L480] ⏰ پایان مهلت {code}
[L481] 🧪 پایان تست {code}
[L482] 🔴 قطع سرور {name}
[L483] 🟢 اتصال {name} برقرار شد
[L484] ⏰ پرداخت معوق ({num(count)})
[L485] ⚠️ خطا در اجرای {group}
```

### 4.0 src/lib/bot/server-settings.ts

#### SERVER_FIELDS()
**File:** `src/lib/bot/server-settings.ts`

```
[L14] 🖥
[L15] نام سرور
[L16] نام جدید سرور را بفرستید.
[L17] مثال: <code>Germany-01</code>
[L23] 📍
[L24] لوکیشن
[L25] لوکیشن جدید را بفرستید.
[L26] مثال: <code>Frankfurt</code>
[L32] 🏳️
[L33] پرچم
[L34] ایموجی پرچم جدید را بفرستید.
[L35] مثال: 🇩🇪
[L41] 💵
[L42] قیمت
[L43] قیمت جدید هر گیگابایت در روز را به تومان بفرستید.
[L44] مثال: <code>2000</code>
[L50] 🌐
[L51] آدرس پنل
[L52] آدرس جدید پنل 3X-UI را همراه با پورت بفرستید.
[L53] مثال: <code>https://panel.example.com:2053</code>
[L59] 👤
[L60] نام کاربری پنل
[L61] نام کاربری جدید ورود به پنل را بفرستید.
[L62] مثال: <code>admin</code>
[L68] 🔑
[L69] رمز پنل
[L70] رمز جدید ورود به پنل را بفرستید.
[L71] رمز رمزگذاری می‌شود و پیام شما بلافاصله پاک خواهد شد.
[L77] 🔢
[L78] شماره ورودی
[L79] شماره Inbound جدید را بفرستید.
[L80] مثال: <code>1</code>
[L86] 🔗
[L87] دامنه اشتراک
[L88] دامنه جدید لینک اشتراک را بفرستید.
[L89] مثال: <code>sub.example.com</code>
[L95] 🔌
[L96] پورت اشتراک
[L97] پورت جدید اشتراک را بفرستید.
[L98] مثال: <code>2096</code>
[L104] 📂
[L105] مسیر اشتراک
[L106] مسیر (Path) جدید اشتراک را بدون «/» بفرستید.
[L107] مثال: <code>sub</code>
[L113] 🔒
[L114] رمزنگاری (TLS)
[L115] آیا اشتراک با TLS کار می‌کند؟
[L116] باید با تنظیمات Subscription در 3X-UI یکسان باشد.
```

#### code()
**File:** `src/lib/bot/server-settings.ts`

```
[L140] <code>{escape(v)}</code>
```

#### markTitleStr()
**File:** `src/lib/bot/server-settings.ts`

```
[L159] <b>{title}</b>
[L161] <b>{markTitle(m[1]!)}</b>{m[2]}
```

#### identity()
**File:** `src/lib/bot/server-settings.ts`

```
[L171] {escape(s.name)} {escape(s.flag)}
```

#### valueView()
**File:** `src/lib/bot/server-settings.ts`

```
[L183] بله
[L183] خیر
[L184] {fa(Number(v))} تومان
[L185] ثبت نشده
```

#### editButton()
**File:** `src/lib/bot/server-settings.ts`

```
[L203] {SERVER_FIELDS[f].emoji} {f === "tls" ? "رمزنگاری" : f === "panel_username" ? "نام کاربری" : SERVER_FIELDS[f].title}
```

**Buttons:**
```
[ {SERVER_FIELDS[f].emoji} {f === "tls" ? "رمزنگاری" : f === "panel_username" ? "نام کاربری" : SERVER_FIELDS[f].title} ] → admin:sse:{s.id}:{f}
```

#### row()
**File:** `src/lib/bot/server-settings.ts`

```
[L214] {SERVER_FIELDS[f].emoji} {label ?? SERVER_FIELDS[f].title}: {valueView(s, f)}
```

#### serverSettingsView()
**File:** `src/lib/bot/server-settings.ts`

```
[L215] {row("price")} / گیگابایت / روز
[L217] 🔗 لینک اشتراک: ••••••••
[L220] رمزنگاری
[L223] 🌐 آدرس پنل: ••••••••
[L224] نام کاربری
[L232] <b>🖥 سرور</b>
[L233] {row("location")} {escape(s.flag)}
[L234] 🛒 فروش: {s.enabled ? "🟢 فعال" : "⚪ غیرفعال"}
[L235] {row("price")} / گیگابایت / روز
[L239] ⚪ غیرفعال کردن
[L239] 🟢 فعال کردن
[L240] 📝 ویرایش اطلاعات
[L242] {KEEP_ROW}↩️ بازگشت
[L246] <b>✏️ ویرایش اطلاعات</b>
[L247] کدام مورد را می‌خواهید ویرایش کنید؟
[L258] 🗑 حذف سرور
[L259] {KEEP_ROW}↩️ بازگشت
[L262] {markLine(notice)}

{text}
```

**Buttons:**
```
[ {s.enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} ] → admin:srvtg:{s.id}
[ {KEEP_ROW}↩️ بازگشت ] → admin:srv:{s.id}
[ 🗑 حذف سرور ] → admin:srvdel:{s.id}
```

#### heading()
**File:** `src/lib/bot/server-settings.ts`

```
[L228] {title} | {escape(s.flag)} {escape(s.name)}
```

#### serverEditView()
**File:** `src/lib/bot/server-settings.ts`

```
[L272] <b>{def.emoji} ویرایش {def.title}</b>
[L274] 🖥 سرور: {identity(s)}
{def.emoji} مقدار فعلی: {valueView(s, f)}
[L275] 💡 {def.hint}
[L278] 🔁 تلاش دوباره
[L279] 🔁 تلاش دوباره
[L280] 🌐 همان دامنه پنل
[L282] ✅ بله
[L282] ❌ خیر
[L283] ❌ انصراف
[L284] {markLine(notice)}

{text}
```

**Buttons:**
```
[ 🔁 تلاش دوباره ] → admin:ssr:{s.id}:{f}
[ 🔁 تلاش دوباره ] → admin:ssok:{s.id}:{f}
[ 🌐 همان دامنه پنل ] → admin:ssd:{s.id}:{f}
[ ❌ خیر ] → admin:sst:{s.id}:{f}:0
[ ✅ بله ] → admin:sst:{s.id}:{f}:1
[ ❌ انصراف ] → admin:ssx:{s.id}:{f}
```

#### validateServerEdit()
**File:** `src/lib/bot/server-settings.ts`

```
[L313] ⚠️ ایموجی پرچم بفرستید.
[L315] ⚠️ آدرس باید با http یا https شروع شود.
[L319] ⚠️ آدرس پنل نامعتبر است.
[L322] ⚠️ آدرس پنل نامعتبر است.
[L331] ⚠️ فقط عدد بفرستید.
[L338] ⚠️ پورت باید بین ۱ تا ۶۵۵۳۵ باشد.
[L348] ⚠️ دامنه معتبر بفرستید.
[L351] ⚠️ مقدار خالی است.
```

#### save()
**File:** `src/lib/bot/server-settings.ts`

```
[L427] ⚠️ سرور پیدا نشد.
[L439] ✅ ذخیره شد و اتصال برقرار است.
[L439] ✅ ذخیره شد.
[L443] ⚠️ ذخیره نشد. دوباره تلاش کنید.
```

#### accept()
**File:** `src/lib/bot/server-settings.ts`

```
[L458] <b>⚠️ تأیید تغییر اشتراک</b>
[L459] 🖥 سرور: {identity(s)}
{def.emoji} {def.title}: {valueView(s, st.field)} ⬅️ {valueView(s, st.field, st.value)}
[L460] لینک‌های جدید با این تنظیمات ساخته می‌شوند؛ لینک‌های تحویل‌شده قبلی در ربات تغییر نمی‌کنند.
💡 مقدار جدید باید با تنظیمات Subscription در 3X-UI یکسان باشد.
[L467] ✅ بله، ذخیره شود
[L468] ❌ خیر
[L474] ⏳ در حال بررسی اتصال...
[L483] ⚠️ اتصال برقرار نشد. مقدار قبلی حفظ شد.
```

**Buttons:**
```
[ ✅ بله، ذخیره شود ] → admin:ssok:{s.id}:{st.field}
[ ❌ خیر ] → admin:ssx:{s.id}:{st.field}
```

#### serverSettingsCallback()
**File:** `src/lib/bot/server-settings.ts`

```
[L508] ⚠️ سرور پیدا نشد.
[L508] ↩️ بازگشت
[L536] ⚠️ این مرحله فعال نیست؛ دوباره از تنظیمات شروع کنید.
```

**Buttons:**
```
[ ↩️ بازگشت ] → admin:srvl
```

#### serverSettingsText()
**File:** `src/lib/bot/server-settings.ts`

```
[L593] ⚠️ سرور پیدا نشد.
[L594] ↩️ بازگشت
```

**Buttons:**
```
[ ↩️ بازگشت ] → admin:srvl
```

### 4.0 src/lib/bot/support-contact.ts

#### supportUrl()
**File:** `src/lib/bot/support-contact.ts`

```
[L45] https://t.me/{username}
```

#### supportContactText()
**File:** `src/lib/bot/support-contact.ts`

```
[L70] 💬 <b>{L(language, "پشتیبانی", "Support")}</b>
[L73] 👨‍💻 تیم پشتیبانی به‌صورت ۲۴ ساعته در خدمت شماست!
[L74] 👨‍💻 Our support team is at your service 24/7!
[L78] در صورت نیاز به راهنمایی، پیگیری سفارش یا بروز هرگونه مشکل در اتصال، با ما در ارتباط باشید.
[L79] If you need guidance, want to follow up an order or have any connection problem, get in touch with us.
[L83] ⚡ برای دریافت پاسخ سریع‌تر، لطفاً مشکل خود را به‌صورت کامل و در یک پیام ارسال کنید.
[L84] ⚡ For a faster reply, please describe your problem fully in a single message.
```

#### supportContactKeyboard()
**File:** `src/lib/bot/support-contact.ts`

```
[L95] 👨‍💻 ارتباط با پشتیبانی
[L95] 👨‍💻 Contact support
[L98] 🔙 منوی اصلی
[L98] 🔙 Main menu
```

**Buttons:**
```
[ {KEEP_ROW}{L(language, "👨‍💻 ارتباط با پشتیبانی", "👨‍💻 Contact support")} ] → URL: {supportUrl(username)}
[ {KEEP_ROW}{L(language, "🔙 منوی اصلی", "🔙 Main menu")} ] → menu:home
```

#### supportUnavailableText()
**File:** `src/lib/bot/support-contact.ts`

```
[L119] 💬 <b>{L(language, "پشتیبانی", "Support")}</b>
[L120] پشتیبانی فعلاً در دسترس نیست.
[L120] Support is currently unavailable.
[L121] 💡 لطفاً کمی بعد دوباره تلاش کنید.
[L121] 💡 Please try again a little later.
```

#### supportUnavailableKeyboard()
**File:** `src/lib/bot/support-contact.ts`

```
[L125] 🔙 منوی اصلی
[L125] 🔙 Main menu
```

**Buttons:**
```
[ {KEEP_ROW}{L(language, "🔙 منوی اصلی", "🔙 Main menu")} ] → menu:home
```

#### supportSettingsText()
**File:** `src/lib/bot/support-contact.ts`

```
[L132] 👤 آیدی پشتیبانی: {c.username ? `@${esc(c.username)}` : "تنظیم نشده"}
[L133] 🔗 لینک: {c.username ? supportUrl(esc(c.username)) : "—"}
[L134] {on ? "🟢" : "🔴"} وضعیت: {on ? "فعال" : "غیرفعال"}
[L137] ⚠️ هنوز آیدی ثبت نشده؛ تا آن موقع کاربران پیام «پشتیبانی فعلاً در دسترس نیست» را می‌بینند.
[L139] 💡 در حالت غیرفعال، کاربران پیام «پشتیبانی فعلاً در دسترس نیست» را می‌بینند.
[L140] 💡 کاربران با زدن دکمه‌ی «ارتباط با پشتیبانی» به این آیدی هدایت می‌شوند.
[L142] <b>{markTitle("💬 تنظیمات پشتیبانی")}</b>
[L143] مدیریت راه ارتباطی کاربران با پشتیبانی.
```

#### supportSettingsKeyboard()
**File:** `src/lib/bot/support-contact.ts`

```
[L150] ✏️ تغییر آیدی پشتیبانی
[L152] ⚪ غیرفعال کردن
[L152] 🟢 فعال کردن
[L154] 🏠 منوی اصلی
[L155] ↩️ بازگشت
```

**Buttons:**
```
[ ↩️ بازگشت ] → admin:set
[ {KEEP_ROW}🏠 منوی اصلی ] → admin:home
[ {KEEP_ROW}{(c.enabled ? "⚪ غیرفعال کردن" : "🟢 فعال کردن")} ] → admin:spctg
[ {KEEP_ROW}✏️ تغییر آیدی پشتیبانی ] → admin:spcedit
```

#### supportEditPrompt()
**File:** `src/lib/bot/support-contact.ts`

```
[L159] <b>{markTitle("✏️ تغییر آیدی پشتیبانی")}</b>
[L160] آیدی فعلی: {c.username ? `@${esc(c.username)}` : "تنظیم نشده"}
[L161] آیدی جدید را بفرستید (مثال: @apexnet_admin).
```

#### supportEditCancelKeyboard()
**File:** `src/lib/bot/support-contact.ts`

```
[L164] ❌ انصراف
```

**Buttons:**
```
[ ❌ انصراف ] → admin:spc
```

#### supportSavedText()
**File:** `src/lib/bot/support-contact.ts`

```
[L167] <b>{markTitle("✅ آیدی پشتیبانی ذخیره شد")}</b>
[L168] 👤 آیدی جدید: @{esc(username)}
[L168] 🔗 لینک: {supportUrl(esc(username))}
```

#### supportSavedKeyboard()
**File:** `src/lib/bot/support-contact.ts`

```
[L175] 💬 تست لینک
[L176] ↩️ بازگشت
```

**Buttons:**
```
[ ↩️ بازگشت ] → admin:spc
[ {KEEP_ROW}💬 تست لینک ] → URL: {supportUrl(username)}
```

#### SUPPORT_INVALID_TEXT()
**File:** `src/lib/bot/support-contact.ts`

```
[L179] <b>{markTitle("❌ آیدی نامعتبر است.")}</b>
[L180] آیدی باید ۵ تا ۳۲ کاراکتر و فقط شامل حروف انگلیسی، عدد و _ باشد.
```

### 4.0 src/lib/bot/support.ts

#### supportMessage()
**File:** `src/lib/bot/support.ts`

```
[L22] {emoji} <b>{title}</b>
[L25] <blockquote>{supportEscape(quote)}</blockquote>
[L26] 💡 {tip}
```

#### supportWhen()
**File:** `src/lib/bot/support.ts`

```
[L45] {day} - {time}
```

#### TYPES()
**File:** `src/lib/bot/support.ts`

```
[L48] اتصال
[L49] سرویس
[L50] پرداخت
[L51] خرید
[L52] سایر موارد
```

#### supportType()
**File:** `src/lib/bot/support.ts`

```
[L59] مشکل {type[0]}
[L59] {type[1]} issue
```

#### STATUS()
**File:** `src/lib/bot/support.ts`

```
[L66] 🟢
[L66] باز
[L67] ⏳
[L67] در حال بررسی
[L67] In progress
[L68] 🕐
[L68] منتظر کاربر
[L68] Waiting for you
[L69] ✅
[L69] حل‌شده
[L70] ⚪
[L70] بسته
```

#### supportStatus()
**File:** `src/lib/bot/support.ts`

```
[L74] ⚪
```

#### supportNav()
**File:** `src/lib/bot/support.ts`

```
[L83] ↩️ بازگشت
[L83] ↩️ Back
[L84] 🏠 منوی اصلی
[L84] 🏠 Main menu
```

**Buttons:**
```
[ {L(language, "🏠 منوی اصلی", "🏠 Main menu")} ] → menu:home
[ {L(language, "↩️ بازگشت", "↩️ Back")} ] → {back}
```

#### supportCancel()
**File:** `src/lib/bot/support.ts`

```
[L87] ❌ انصراف
[L87] ❌ Cancel
```

**Buttons:**
```
[ {L(language, "❌ انصراف", "❌ Cancel")} ] → menu:support
```

#### supportSavedKeyboard()
**File:** `src/lib/bot/support.ts`

```
[L90] 📋 درخواست‌های من
[L90] 📋 My requests
[L91] 🏠 منوی اصلی
[L91] 🏠 Main menu
```

**Buttons:**
```
[ {L(language, "🏠 منوی اصلی", "🏠 Main menu")} ] → menu:home
[ {L(language, "📋 درخواست‌های من", "📋 My requests")} ] → menu:tickets
```

#### supportHomeText()
**File:** `src/lib/bot/support.ts`

```
[L94] 💬
[L95] مرکز پشتیبانی
[L95] Support center
[L98] در فرآیند خرید، فعال‌سازی یا اتصال هر سؤالی داشتید،
تیم پشتیبانی به‌صورت ۲۴ ساعته پاسخگوی شماست 🌹
[L99] If you have questions about purchasing, activation or connecting,
our support team is available around the clock 🌹
[L101] 🕒 ساعات پاسخگویی : شبانه‌روزی
[L101] 🕒 Availability : Around the clock
[L104] نوع مشکل را انتخاب کنید و شرح آن را بنویسید.
[L105] Choose an issue type and describe it.
```

#### supportPrompt()
**File:** `src/lib/bot/support.ts`

```
[L111] نام برنامه و متن خطا را هم بنویسید.
[L111] Include the app name and error message.
[L113] کد پیگیری و مبلغ پرداخت را هم بنویسید.
[L114] Include the tracking code and payment amount.
[L116] کد سرویس را هم بنویسید.
[L116] Include your service code.
[L117] کد سرویس را هم بنویسید.
[L117] Include your service code.
[L118] هرچه دقیق‌تر بنویسید، سریع‌تر پاسخ می‌گیرید.
[L118] More detail helps us answer faster.
[L122] ✍️
[L123] شرح مشکل
[L123] Describe the issue
[L126] مشکل خود را کامل بنویسید و ارسال کنید.
[L127] Describe your issue in full and send it.
[L130] 📌 {L(language, "نوع مشکل", "Issue type")} : {supportEscape(supportType(subject, language))}
```

#### supportValidation()
**File:** `src/lib/bot/support.ts`

```
[L138] ⚠️
[L141] پیام کوتاه است
[L141] پیام طولانی است
[L142] Message too short
[L142] Message too long
[L146] شرح مشکل باید حداقل ۱۰ نویسه باشد.
[L146] شرح مشکل نباید از ۳٬۰۰۰ نویسه بیشتر شود.
[L148] Describe your issue in at least 10 characters.
[L149] Your description cannot exceed 3,000 characters.
[L154] کمی بیشتر توضیح دهید.
[L154] متن را کوتاه‌تر کنید و دوباره بفرستید.
[L155] Please provide more detail.
[L155] Shorten the text and resend it.
```

#### codeRow()
**File:** `src/lib/bot/support.ts`

```
[L162] 🔖 {L(language, "کد درخواست", "Request code")} : <code>{supportEscape(publicId)}</code>
```

#### typeRow()
**File:** `src/lib/bot/support.ts`

```
[L164] 📌 {L(language, "نوع مشکل", "Issue type")} : {supportEscape(supportType(subject, language))}
```

#### supportCreated()
**File:** `src/lib/bot/support.ts`

```
[L167] ✅
[L168] درخواست شما ثبت شد
[L168] Your request was submitted
[L171] پیام شما به پشتیبانی رسید 🌹
تیم ما شبانه‌روز در دسترس است و به‌زودی پاسخ می‌دهد.
[L172] Your message reached support 🌹
Our team is available around the clock and will reply soon.
[L177] 🕒 {L(language, "زمان ثبت", "Submitted")} : {supportWhen(ticket.createdAt, language)}
[L181] پاسخ پشتیبانی همین‌جا برای شما ارسال می‌شود.
[L182] Support replies will be sent here.
```

#### supportList()
**File:** `src/lib/bot/support.ts`

```
[L189] 📋
[L190] درخواست‌های من
[L190] My requests
[L191] هنوز درخواستی ثبت نکرده‌اید.
[L191] You have not submitted any requests yet.
[L195] اگر سؤالی دارید، از صفحه‌ی پشتیبانی یک درخواست ثبت کنید.
[L196] If you have a question, submit a request from support.
[L208] {emoji} {status === "waiting_user" && language === "fa" ? "منتظر شما" : label} : {num(tickets.filter((t) => t.status === status).length, language)}
[L211] 📋
[L212] درخواست‌های من
[L212] My requests
[L213] وضعیت درخواست‌های پشتیبانی شما.
[L213] The status of your support requests.
[L217] یک درخواست را برای دیدن جزئیات انتخاب کنید.
[L218] Select a request to see its details.
```

#### relativeTime()
**File:** `src/lib/bot/support.ts`

```
[L240] همین حالا
[L240] Just now
[L243] {num(n, language)} {L(language, minutes < 60 ? "دقیقه" : minutes < 1440 ? "ساعت" : "روز", minutes < 60 ? "minutes" : minutes < 1440 ? "hours" : "days")} {L(language, "پیش", "ago")}
```

#### supportListKeyboard()
**File:** `src/lib/bot/support.ts`

```
[L251] {supportStatus(ticket.status, language)[0]} {supportType(ticket.subject, language).slice(0, 40)} · {relativeTime(ticket.createdAt, language)}
[L256] 💬 ثبت درخواست
[L256] 💬 Submit a request
[L258] ◀️ قبلی
[L258] ◀️ Previous
[L258] ticket:list:{page.page - 1}
[L260] بعدی ▶️
[L260] Next ▶️
[L260] ticket:list:{page.page + 1}
```

**Buttons:**
```
[ {supportStatus(ticket.status, language)[0]} {supportType(ticket.subject, language).slice(0, 40)} · {relativeTime(ticket.createdAt, language)} ] → ticket:view:{ticket.id}
[ {L(language, "💬 ثبت درخواست", "💬 Submit a request")} ] → menu:support
[ {L(language, "◀️ قبلی", "◀️ Previous")} ] → ticket:list:{page.page - 1}
[ {L(language, "بعدی ▶️", "Next ▶️")} ] → ticket:list:{page.page + 1}
```

#### supportDetail()
**File:** `src/lib/bot/support.ts`

```
[L269] این درخواست حل شده است.
[L269] This request is closed.
[L273] پشتیبانی پاسخ داده است؛ در صورت نیاز می‌توانید ادامه دهید.
[L274] Support has replied; you may continue if needed.
[L278] پشتیبانی به‌زودی پاسخ می‌دهد؛ نیازی به ارسال دوباره نیست.
[L279] Support will reply soon; there is no need to resend.
[L282] 📋
[L284] جزئیات درخواست شما.
[L284] Your request details.
[L287] {emoji} {L(language, "وضعیت", "Status")} : {supportEscape(status)}
[L288] 🕒 {L(language, "ثبت", "Submitted")} : {supportWhen(ticket.createdAt, language)}
```

#### supportDetailKeyboard()
**File:** `src/lib/bot/support.ts`

```
[L296] ✉️ ارسال پیام
[L296] ✉️ Send message
[L300] ✅ مشکل حل شد
[L300] ✅ Problem solved
```

**Buttons:**
```
[ {L(language, "✉️ ارسال پیام", "✉️ Send message")} ] → ticket:followup:{ticket.id}
[ {L(language, "✅ مشکل حل شد", "✅ Problem solved")} ] → ticket:resolve:{ticket.id}
```

#### supportReply()
**File:** `src/lib/bot/support.ts`

```
[L309] 💬
[L310] پاسخ پشتیبانی
[L310] Support reply
[L311] تیم پشتیبانی به درخواست شما پاسخ داد.
[L311] Support has replied to your request.
[L315] برای ادامه‌ی گفتگو، روی «✉️ پاسخ» بزنید.
[L316] Tap ‘✉️ Reply’ to continue the conversation.
```

#### supportReplyKeyboard()
**File:** `src/lib/bot/support.ts`

```
[L323] ✉️ پاسخ
[L323] ✉️ Reply
[L324] ✅ مشکل حل شد
[L324] ✅ Problem solved
[L326] 🏠 منوی اصلی
[L326] 🏠 Main menu
```

**Buttons:**
```
[ {L(language, "🏠 منوی اصلی", "🏠 Main menu")} ] → menu:home
[ {L(language, "✅ مشکل حل شد", "✅ Problem solved")} ] → ticket:resolve:{id}
[ {L(language, "✉️ پاسخ", "✉️ Reply")} ] → ticket:followup:{id}
```

#### supportResolved()
**File:** `src/lib/bot/support.ts`

```
[L334] ✅
[L335] درخواست شما حل شد
[L335] Your request was resolved
[L336] از صبوری شما سپاسگزاریم 🌹
[L336] Thank you for your patience 🌹
[L340] 🕒 {L(language, "زمان حل", "Resolved")} : {supportWhen(at, language)}
[L344] اگر مشکل ادامه داشت، همین‌جا پاسخ دهید تا دوباره باز شود.
[L345] If the issue persists, reply here to reopen it.
```

### 4.0 src/lib/bot/usage.ts

#### STR()
**File:** `src/lib/bot/usage.ts`

```
[L8] 📊 <b>مصرف سرویس</b>
[L9] وضعیت مصرف سرویس شما به‌روز شد.
[L10] سرویس شما به پایان رسیده است.
[L11] 📦 کد سرویس
[L12] 📈 میزان مصرف
[L13] 📉 مصرف‌شده
[L14] 📥 باقی‌مانده
[L15] 📊 حجم کل
[L16] 📅 انقضا
[L17] 📅 انقضا
[L18] وضعیت
[L19] نامحدود
[L20] {d} روز دیگر
[L21] 💡 برای دریافت لینک یا QR، از دکمه‌های زیر استفاده کنید.
[L23] 💡 سرویس شما رو به اتمام است؛ برای جلوگیری از قطعی، سرویس را تمدید کنید یا حجم اضافه بگیرید.
[L24] 💡 برای ادامه‌ی استفاده، سرویس را تمدید کنید.
[L25] فعال
[L26] رو به اتمام
[L27] در آستانه‌ی اتمام
[L28] منقضی
[L29] ⚠️ <b>دریافت مصرف ممکن نشد</b>
[L30] الان نمی‌توانیم اطلاعات مصرف را از سرور بگیریم.
[L31] 💡 چند لحظه دیگر دوباره امتحان کنید.
[L32] 🔑 دریافت کانفیگ
[L33] 📲 کد QR
[L34] ♻️ تمدید سرویس
[L35] 🔄 به‌روزرسانی
[L36] ↩️ بازگشت
[L37] 🏠 منوی اصلی
[L38] 🛒 خرید سرویس جدید
[L39] 🔄 تلاش دوباره
[L40] 💬 پشتیبانی
[L41] به‌روز است ✅
[L44] 📊 <b>Service Usage</b>
[L45] Your service usage has been updated.
[L46] Your service has ended.
[L47] 📦 Service code
[L48] 📈 Usage
[L49] 📉 Used
[L50] 📥 Remaining
[L51] 📊 Total
[L52] 📅 Expires
[L53] 📅 Expired on
[L56] {d} days left
[L57] 💡 Use the buttons below to get your link or QR code.
[L58] 💡 Your service is running low. Renew it or add more data to avoid interruption.
[L59] 💡 Renew your service to continue using it.
[L61] Running low
[L62] Almost depleted
[L64] ⚠️ <b>Couldn't load usage</b>
[L65] We can't fetch usage data from the server right now.
[L66] 💡 Please try again in a moment.
[L67] 🔑 Get Config
[L68] 📲 QR Code
[L69] ♻️ Renew Service
[L70] 🔄 Refresh
[L71] ↩️ Back
[L72] 🏠 Main Menu
[L73] 🛒 Buy New Service
[L74] 🔄 Try Again
[L75] 💬 Support
[L76] Already up to date ✅
```

#### usageAmount()
**File:** `src/lib/bot/usage.ts`

```
[L88] {num(Math.round(gb * 1024), l)} {l === "fa" ? "مگابایت" : "MB"}
[L89] {num(Number(gb.toFixed(2)), l)} {l === "fa" ? "گیگابایت" : "GB"}
```

#### usageDate()
**File:** `src/lib/bot/usage.ts`

```
[L102] {g("year")}/{g("month")}/{g("day")}
```

#### usageBar()
**File:** `src/lib/bot/usage.ts`

```
[L116] {"█".repeat(filled)}{"░".repeat(10 - filled)}
```

#### EMOJI()
**File:** `src/lib/bot/usage.ts`

```
[L128] 🟢
[L128] 🟡
[L128] 🔴
[L128] ⌛
```

#### usagePage()
**File:** `src/lib/bot/usage.ts`

```
[L151] <code>{esc(input.code || "—")}</code>
[L161] {t.code} : {code}
[L162] {t.usage} : {pct(100)}
[L162] <code>{usageBar(100)}</code>
[L163] {t.used} : {usageAmount(input.usedBytes, l)}
[L164] {t.remaining} : {unlimited ? t.unlimited : usageAmount(0, l)}
[L165] {t.expiredOn} : {usageDate(input.expiresAt, l)}
[L166] ⌛ {t.status} : {t.expired}
[L184] {usageDate(input.expiresAt, l)} ({t.daysLeft(num(daysLeft ?? 0, l))})
[L194] {t.code} : {code}
[L195] {t.usage} : {pct(percent)}
[L195] <code>{usageBar(percent)}</code>
[L196] {t.used} : {usageAmount(input.usedBytes, l)}
[L197] {t.remaining} : {remaining}
[L198] {t.total} : {unlimited ? t.unlimited : usageAmount(input.totalBytes, l)}
[L199] {t.expires} : {expiry}
[L200] {EMOJI[state]} {t.status} : {t[state]}
```

**Buttons:**
```
[ {t.bHome} ] → menu:home
[ {t.bBack} ] → service:view:{id}
[ {t.bBuy} ] → menu:buy
[ {t.bRenew} ] → service:renew:{id}
[ {t.bHome} ] → menu:home
[ {t.bBack} ] → service:view:{id}
[ {t.bRefresh} ] → service:refresh:{id}
[ {t.bConfig} ] → service:config:{id}
[ {t.bRenew} ] → service:renew:{id}
[ {t.bHome} ] → menu:home
[ {t.bBack} ] → service:view:{id}
[ {t.bRefresh} ] → service:refresh:{id}
[ {t.bRenew} ] → service:renew:{id}
[ {t.bQr} ] → service:qr:{id}
[ {t.bConfig} ] → service:config:{id}
```

#### pct()
**File:** `src/lib/bot/usage.ts`

```
[L152] {num(n, l)}{l === "fa" ? "٪" : "%"}
```

#### usageErrorPage()
**File:** `src/lib/bot/usage.ts`

```
[L236] {t.code} : <code>{esc(code || "—")}</code>
```

**Buttons:**
```
[ {t.bHome} ] → menu:home
[ {t.bBack} ] → service:view:{serviceId}
[ {t.bSupport} ] → menu:support
[ {t.bRetry} ] → service:refresh:{serviceId}
```

## 5. Buttons — Every Keyboard Button

| File:line | Function (screen) | Label | callback_data | Handled at |
|---|---|---|---|---|
| admin-management.ts:85 | draftSections | {pending.sections.includes(section) ? "✅" : "❌"} {t[section]} | `admin:amdraftsection:{id}:{section}:{pending.sections.includes(section) ? "off" : "on"}` | admin-management.ts:233 |
| admin-management.ts:99 | draftSections | {t.save} | `admin:amdraftsave:{id}` | admin-management.ts:233 |
| admin-management.ts:100 | draftSections | ❌ لغو / ❌ Cancel | `admin:am` | admin-management.ts:233 |
| admin-management.ts:117 | main | {t.list} | `admin:amlist:0` | admin-management.ts:233 |
| admin-management.ts:118 | main | {t.add} | `admin:amadd` | admin-management.ts:233 |
| admin-management.ts:121 | main | {t.levels} | `admin:amlevels` | admin-management.ts:233 |
| admin-management.ts:122 | main | {t.log} | `admin:amlog:0` | admin-management.ts:233 |
| admin-management.ts:138 | list | {icon(x)} {x.name} | `admin:{limited ? "amsections" : "amdetail"}:{x.telegram_id}` | admin-permissions.ts:120 |
| admin-management.ts:144 | list | {t.prev} | `admin:{limited ? "amlimited" : "amlist"}:{p - 1}` | admin-permissions.ts:120 |
| admin-management.ts:146 | list | {t.next} | `admin:{limited ? "amlimited" : "amlist"}:{p + 1}` | admin-permissions.ts:120 |
| admin-management.ts:173 | detail | {t.changeLevel} | `admin:amlevel:{id}` | admin-management.ts:233 |
| admin-management.ts:174 | detail | {a.status === "active" ? «{t.disable}» : «{t.enable}»} | `admin:amstatus:{id}:{a.status === "active" ? "disable" : "enable"}` | admin-management.ts:233 |
| admin-management.ts:179 | detail | {t.sections} | `admin:amsections:{id}` | admin-management.ts:233 |
| admin-management.ts:180 | detail | {t.remove} | `admin:amremove:{id}` | admin-management.ts:233 |
| admin-management.ts:214 | sections | {a.allowed_sections.includes(s) ? "✅" : "❌"} {t[s]} | `admin:amsection:{id}:{s}:{a.allowed_sections.includes(s) ? "off" : "on"}` | admin-management.ts:233 |
| admin-management.ts:252 | handleAdminsCallback | ❌ لغو / ❌ Cancel | `admin:am` | admin-management.ts:233 |
| admin-management.ts:263 | handleAdminsCallback | {t.limitedPicker} | `admin:amlimited:0` | admin-management.ts:233 |
| admin-management.ts:286 | handleAdminsCallback | {t.prev} | `admin:amlog:{p - 1}` | admin-management.ts:233 |
| admin-management.ts:287 | handleAdminsCallback | {t.next} | `admin:amlog:{p + 1}` | admin-management.ts:233 |
| admin-management.ts:336 | handleAdminsCallback | {t.fullButton} | `admin:{a === "amnew" ? "amnewsave" : "amsetlevel"}:{b}:full` | admin-permissions.ts:120 |
| admin-management.ts:337 | handleAdminsCallback | {t.limitedButton} | `admin:{a === "amnew" ? "amnewsave" : "amsetlevel"}:{b}:limited` | admin-permissions.ts:120 |
| admin-management.ts:339 | handleAdminsCallback | ❌ لغو / ❌ Cancel | `admin:am` | admin-management.ts:233 |
| admin-management.ts:430 | handleAdminsCallback | {t.disable} | `admin:amstatusoff:{b}` | admin-management.ts:233 |
| admin-management.ts:431 | handleAdminsCallback | ❌ لغو / ❌ Cancel | `admin:amdetail:{b}` | admin-management.ts:233 |
| admin-management.ts:454 | handleAdminsCallback | {t.removeYes} | `admin:amremoveok:{b}` | admin-management.ts:233 |
| admin-management.ts:455 | handleAdminsCallback | ❌ لغو / ❌ Cancel | `admin:amdetail:{b}` | admin-management.ts:233 |
| admin-ui.ts:16 | adminKb | {label} | `{data}` | — |
| admin-ui.ts:25 | adminNav | {t.home} | `admin:home` | admin.ts:6549 |
| admin-ui.ts:143 | buildKeyboard | {label} | `{data}` | — |
| admin-user-screens.ts:43 | adminUserProfileKb | 🔙 مدیریت کاربران | `admin:users` | admin.ts:6591 |
| admin-user-screens.ts:43 | adminUserProfileKb | 🔍 جستجوی مجدد | `admin:usearch` | admin.ts:6594 |
| admin-user-screens.ts:43 | adminUserProfileKb | {access.label} | `{access.data}` | — |
| admin-user-screens.ts:43 | adminUserProfileKb | ✉️ ارسال پیام | `admin:um:{id}` | admin.ts:6650 |
| admin-user-screens.ts:43 | adminUserProfileKb | 🧾 تراکنش‌های کاربر | `admin:ut:{id}:0` | admin.ts:6612 |
| admin-user-screens.ts:43 | adminUserProfileKb | 📦 سرویس‌های کاربر | `admin:us:{id}:0` | admin.ts:6606 |
| admin-user-screens.ts:43 | adminUserProfileKb | ➖ کسر موجودی | `admin:wadd:{id}:-` | admin.ts:6760 |
| admin-user-screens.ts:43 | adminUserProfileKb | ➕ افزایش موجودی | `admin:wadd:{id}:+` | admin.ts:6760 |
| admin-user-screens.ts:74 | balancePromptKb | 🔙 انصراف | `admin:u:{id}` | admin.ts:6600 |
| admin-user-screens.ts:137 | balanceDoneKb | 🔙 مدیریت کاربران | `admin:users` | admin.ts:6591 |
| admin-user-screens.ts:137 | balanceDoneKb | 👤 بازگشت به پروفایل | `admin:u:{id}` | admin.ts:6600 |
| admin-user-screens.ts:161 | balanceNoticeKb | 👛 کیف پول | `menu:wallet` | handlers.ts:1777 |
| admin-user-screens.ts:161 | balanceNoticeKb | 🛒 خرید سرویس | `menu:buy` | handlers.ts:1768 |
| admin-user-screens.ts:162 | balanceNoticeKb | 💬 پشتیبانی | `menu:support` | handlers.ts:1826 |
| admin-user-screens.ts:162 | balanceNoticeKb | 👛 کیف پول | `menu:wallet` | handlers.ts:1777 |
| admin.ts:259 | CANCEL | ❌ انصراف | `admin:cancel` | admin.ts:6567 |
| admin.ts:260 | HOME | 🏠 منوی اصلی | `admin:home` | admin.ts:6549 |
| admin.ts:335 | kb | {l} | `{d}` | — |
| admin.ts:361 | MAIN | 🔍 جست‌وجو | `admin:search` | admin.ts:6552 |
| admin.ts:362 | MAIN | 👤 کاربران | `admin:users` | admin.ts:6591 |
| admin.ts:363 | MAIN | 📦 سرویس‌ها | `admin:svcs` | admin.ts:6848 |
| admin.ts:364 | MAIN | 🛒 سفارش‌ها | `admin:ord` | admin.ts:7591 |
| admin.ts:365 | MAIN | 💰 مالی | `admin:fin` | admin.ts:7519 |
| admin.ts:366 | MAIN | 🖥 سرورها | `admin:srvs` | admin.ts:7144 |
| admin.ts:367 | MAIN | 💬 پشتیبانی | `admin:spc` | admin-permissions.ts:120 |
| admin.ts:368 | MAIN | 🎯 تشویقی | `admin:growth` | admin.ts:7891 |
| admin.ts:369 | MAIN | 📣 اطلاع‌رسانی | `admin:comms` | admin.ts:7894 |
| admin.ts:370 | MAIN | ⚙️ تنظیمات | `admin:set` | admin-permissions.ts:120 |
| admin.ts:373 | LOGOUT | 🚪 خروج از پنل | `admin:logout` | admin.ts:6570 |
| admin.ts:383 | adminMainKeyboard | {label} | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| admin.ts:386 | adminMainKeyboard | {LOGOUT[0]} | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| admin.ts:395 | RELOCATED_LABELS | 🎟 تخفیف‌ها | `admin:dc` | admin-permissions.ts:120 |
| admin.ts:396 | RELOCATED_LABELS | 🧪 تست رایگان | `admin:tr` | admin.ts:7904 |
| admin.ts:397 | RELOCATED_LABELS | 🎁 دعوت‌ها | `admin:ref` | admin.ts:8194 |
| admin.ts:398 | RELOCATED_LABELS | 🎉 پیام تشکر بعد از خرید | `admin:ty` | admin.ts:7900 |
| admin.ts:399 | RELOCATED_LABELS | 📢 اعلان‌ها | `admin:bc` | admin.ts:7897 |
| admin.ts:400 | RELOCATED_LABELS | 📌 عضویت اجباری | `admin:fc` | admin-permissions.ts:120 |
| admin.ts:401 | RELOCATED_LABELS | 👥 مدیران | `admin:am` | admin-management.ts:233 |
| admin.ts:402 | RELOCATED_LABELS | 🔍 جستجو | `admin:search` | admin.ts:6552 |
| admin.ts:403 | RELOCATED_LABELS | 📈 بازاریابی و رشد | `admin:growth` | admin.ts:7891 |
| admin.ts:404 | RELOCATED_LABELS | 💬 ارتباط با کاربران | `admin:comms` | admin.ts:7894 |
| admin.ts:799 | usersHome | 🔎 جستجوی کاربر | `admin:usearch` | admin.ts:6594 |
| admin.ts:801 | usersHome | 🟢 کاربران فعال | `admin:ul:active:0` | admin.ts:6597 |
| admin.ts:802 | usersHome | ⚪ کاربران مسدود | `admin:ul:blocked:0` | admin.ts:6597 |
| admin.ts:804 | usersHome | 🆕 کاربران جدید | `admin:ul:new:0` | admin.ts:6597 |
| admin.ts:841 | usersList | {userItemLabel(`${u.firstName}${u.lastName ? " " + u.lastName : ""}`)} | `admin:u:{u.id}` | admin.ts:6600 |
| admin.ts:896 | userActKb | ✏️ ویرایش زبان | `admin:ulang:{u.id}` | admin.ts:6629 |
| admin.ts:897 | userActKb | ✉️ ارسال پیام | `admin:um:{u.id}` | admin.ts:6650 |
| admin.ts:901 | userActKb | 🔓 رفع مسدودی | `admin:uub:{u.id}` | admin.ts:6665 |
| admin.ts:902 | userActKb | 🚫 مسدود کردن | `admin:ub:{u.id}` | admin.ts:6664 |
| admin.ts:953 | userServices | {serviceItemLabel(s.publicId)} | `admin:s:{s.id}` | admin.ts:6858 |
| admin.ts:963 | walletKb | ➕ افزایش موجودی | `admin:wadd:{id}:+` | admin.ts:6760 |
| admin.ts:964 | walletKb | ➖ کاهش موجودی | `admin:wadd:{id}:-` | admin.ts:6760 |
| admin.ts:966 | walletKb | 🧾 تاریخچه | `admin:ut:{id}:0` | admin.ts:6612 |
| admin.ts:973 | walletReceiptKb | 👤 پروفایل کاربر | `admin:u:{id}` | admin.ts:6600 |
| admin.ts:1051 | txListKb | 👤 پروفایل کاربر | `admin:u:{opts.profileOf}` | admin.ts:6600 |
| admin.ts:1053 | txListKb | {txRowLabel(t)} | `admin:tx:{t.id}` | admin.ts:7584 |
| admin.ts:1157 | txDetail | 👤 اطلاعات کاربر | `admin:u:{t.userId}` | admin.ts:6600 |
| admin.ts:1184 | userReferrals | {userItemLabel(nm.get(x.referred_user_id) ?? "#" + x.referred_user_id)} | `admin:u:{x.referred_user_id}` | admin.ts:6600 |
| admin.ts:1224 | servicesHome | 🔎 جستجوی سرویس | `admin:ssearch` | admin.ts:6851 |
| admin.ts:1226 | servicesHome | 🟢 فعال | `admin:sl:active:0` | admin.ts:6854 |
| admin.ts:1227 | servicesHome | ⌛ منقضی | `admin:sl:expired:0` | admin.ts:6854 |
| admin.ts:1229 | servicesHome | 🟡 در حال پردازش | `admin:sl:provisioning:0` | admin.ts:6854 |
| admin.ts:1244 | publicIdHits | {serviceItemLabel(sv.publicId)} | `admin:s:{sv.id}` | admin.ts:6858 |
| admin.ts:1245 | publicIdHits | {orderItemLabel(sv.publicId, sv.status)} | `admin:o:{sv.id}` | admin.ts:7597 |
| admin.ts:1257 | publicIdHits | {paymentListLabel(r.status, r.public_id)} | `admin:pay:{r.id}` | admin-permissions.ts:120 |
| admin.ts:1259 | publicIdHits | 💳 \| {r.public_id} \| {PAY[r.status]?.[0] ?? "⚪"} | `admin:o:{r.provider_reference}` | admin.ts:7597 |
| admin.ts:1273 | publicIdHits | 🎫 \| {r.public_id} | `admin:t:{r.id}` | admin.ts:7681 |
| admin.ts:1323 | servicesList | {serviceItemLabel(s.publicId)} | `admin:s:{s.id}` | admin.ts:6858 |
| admin.ts:1341 | serviceKb | 👤 اطلاعات کاربر | `admin:su:{id}` | admin.ts:6861 |
| admin.ts:1342 | serviceKb | 📶 مصرف | `admin:susage:{id}` | admin.ts:6876 |
| admin.ts:1345 | serviceKb | 🔗 وضعیت 3X-UI | `admin:s3x:{id}` | admin.ts:6878 |
| admin.ts:1346 | serviceKb | 🔄 همگام‌سازی | `admin:ssync:{id}` | admin.ts:6877 |
| admin.ts:1348 | serviceKb | 🔗 ارسال دوباره لینک اشتراک | `admin:sresend:{id}` | admin.ts:7420 |
| admin.ts:1349 | serviceKb | ⚙️ عملیات سرویس | `admin:sact:{id}` | admin.ts:6868 |
| admin.ts:1453 | connFail | 🩺 سلامت سرور | `admin:xtest:{serverId}` | admin.ts:7291 |
| admin.ts:1460 | actionsKb | {KEEP_ROW}↩️ بازگشت | `admin:s:{id}` | admin.ts:6858 |
| admin.ts:1464 | actionsKb | {KEEP_ROW}⏸ توقف سرویس | `admin:sstop:{id}` | admin.ts:7056 |
| admin.ts:1465 | actionsKb | ♻️ تمدید سرویس | `admin:sren:{id}` | admin.ts:6945 |
| admin.ts:1469 | actionsKb | {KEEP_ROW}🗑 حذف سرویس | `admin:sdel:{id}` | admin.ts:7057 |
| admin.ts:1470 | actionsKb | ↩️ بازگشت | `admin:s:{id}` | admin.ts:6858 |
| admin.ts:1507 | serversHome | 🖥️ لیست سرورها | `admin:srvl` | admin.ts:7147 |
| admin.ts:1508 | serversHome | ➕ افزودن سرور | `admin:srvadd` | admin-permissions.ts:120 |
| admin.ts:1511 | serversHome | 🩺 سلامت سرورها | `admin:srvh` | admin.ts:7153 |
| admin.ts:1512 | serversHome | 🔄 همگام‌سازی | `admin:srvsync` | admin.ts:7178 |
| admin.ts:1547 | serversList | {s.enabled ? srvState(s)[0] : "⚪"} {s.flag} {s.name} | `admin:srv:{s.id}` | admin.ts:7150 |
| admin.ts:1558 | serverKb | 👥 کاربران | `admin:srvu:{id}` | admin.ts:7228 |
| admin.ts:1559 | serverKb | 📦 سرویس‌ها | `admin:srvsv:{id}:0` | admin.ts:7256 |
| admin.ts:1562 | serverKb | 🖥 پنل 3X-UI | `admin:x:{id}` | admin.ts:7260 |
| admin.ts:1563 | serverKb | 🩺 سلامت | `admin:xtest:{id}` | admin.ts:7291 |
| admin.ts:1565 | serverKb | ⚙️ تنظیمات سرور | `admin:srva:{id}` | admin.ts:7322 |
| admin.ts:1676 | xOverview | 🔄 همگام‌سازی | `admin:x{kind}:{id}` | admin-permissions.ts:120 |
| admin.ts:1908 | SRV_CANCEL | ❌ انصراف | `admin:srvwx` | admin-permissions.ts:120 |
| admin.ts:1909 | SRV_BACK_TO_LIST | ↩️ بازگشت | `admin:srvs` | admin.ts:7144 |
| admin.ts:1937 | srvStepView | ⬅️ قبلی | `admin:srvwb` | admin-permissions.ts:120 |
| admin.ts:1943 | srvStepView | 🌐 همان دامنه پنل | `admin:srvwd` | admin-permissions.ts:120 |
| admin.ts:1965 | srvConfirmView | ✅ ثبت سرور | `admin:srvwok` | admin-permissions.ts:120 |
| admin.ts:1965 | srvConfirmView | ✏️ ویرایش | `admin:srvwe` | admin-permissions.ts:120 |
| admin.ts:2115 | srvSave | 🔁 تلاش دوباره | `admin:srvwok` | admin-permissions.ts:120 |
| admin.ts:2214 | srvWizardRoute | 🧙 مرحله به مرحله | `admin:srvaddw` | admin-permissions.ts:120 |
| admin.ts:2215 | srvWizardRoute | ⚡ افزودن سریع | `admin:srvaq` | admin-permissions.ts:120 |
| admin.ts:2390 | financeKb | {KEEP_ROW}💳 پرداخت‌ها | `admin:fpay:0` | admin.ts:7577 |
| admin.ts:2391 | financeKb | 🧾 تراکنش‌ها | `admin:ftx:0` | admin.ts:7564 |
| admin.ts:2394 | financeKb | {KEEP_ROW}👛 کیف پول | `admin:fw` | admin.ts:7581 |
| admin.ts:2395 | financeKb | ↩️ بازگشت وجه | `admin:fref:0` | admin.ts:7574 |
| admin.ts:2398 | financeKb | {KEEP_ROW}📈 گزارش مالی | `admin:rep` | admin-permissions.ts:120 |
| admin.ts:2399 | financeKb | ⚙️ تنظیمات کارت | `admin:paycfg` | admin-permissions.ts:120 |
| admin.ts:2548 | pendingList | {KEEP_ROW}{p.public_id} · {fa(Number(p.amount_toman))} · {span(new Date(p.created_at))} | `admin:pay:{p.id}` | admin-permissions.ts:120 |
| admin.ts:2594 | transactionsHomeKb | {KEEP_ROW}📅 امروز | `admin:ftf:today:0` | admin.ts:7529 |
| admin.ts:2595 | transactionsHomeKb | 🗓 ۷ روز اخیر | `admin:ftf:week:0` | admin.ts:7529 |
| admin.ts:2598 | transactionsHomeKb | {KEEP_ROW}📆 این ماه | `admin:ftf:month:0` | admin.ts:7529 |
| admin.ts:2599 | transactionsHomeKb | 🎯 بازه دلخواه | `admin:ftc` | admin.ts:7536 |
| admin.ts:2602 | transactionsHomeKb | {KEEP_ROW}🧮 فیلتر نوع | `admin:fttypes` | admin.ts:7539 |
| admin.ts:2603 | transactionsHomeKb | 🔍 جستجو | `admin:fts` | admin.ts:7533 |
| admin.ts:2605 | transactionsHomeKb | {KEEP_ROW}📤 خروجی | `admin:ftexport` | admin.ts:7558 |
| admin.ts:2606 | transactionsHomeKb | {KEEP_ROW}🔙 بازگشت | `admin:fin` | admin.ts:7519 |
| admin.ts:2665 | txFiltered | {KEEP_ROW}{txEmoji(p.status)} {p.public_id} · {fa(Number(p.amount_toman))} | `admin:pay:{p.id}` | admin-permissions.ts:120 |
| admin.ts:2827 | revenueReport | {KEEP_ROW}📅 امروز | `admin:frep:today` | admin.ts:7561 |
| admin.ts:2828 | revenueReport | 🗓 دیروز | `admin:frep:yday` | admin.ts:7561 |
| admin.ts:2831 | revenueReport | {KEEP_ROW}📆 ۷ روز | `admin:frep:week` | admin.ts:7561 |
| admin.ts:2832 | revenueReport | 🗓 این ماه | `admin:frep:month` | admin.ts:7561 |
| admin.ts:2875 | revenueReport | {KEEP_ROW}📆 تغییر بازه | `admin:frep` | admin.ts:7561 |
| admin.ts:2876 | revenueReport | 🔄 بروزرسانی | `admin:frep:{key}` | admin.ts:7561 |
| admin.ts:2891 | revenueReport | 🔄 تلاش مجدد | `admin:frep:{key}` | admin.ts:7561 |
| admin.ts:2913 | renewalNoticeKb | {KEEP_ROW}📦 جزئیات سرویس | `service:view:{serviceId}` | handlers.ts:2638 |
| admin.ts:2914 | renewalNoticeKb | 🔙 بازگشت | `menu:services` | handlers.ts:1771 |
| admin.ts:2970 | paymentsListKb | {KEEP_ROW}🟡 در انتظار | `admin:fpay:pending:0` | admin.ts:7577 |
| admin.ts:2971 | paymentsListKb | ✅ تأییدشده | `admin:fpay:approved:0` | admin.ts:7577 |
| admin.ts:2974 | paymentsListKb | {KEEP_ROW}🔴 ردشده | `admin:fpay:rejected:0` | admin.ts:7577 |
| admin.ts:2975 | paymentsListKb | همه | `admin:fpay:0` | admin.ts:7577 |
| admin.ts:2978 | paymentsListKb | {KEEP_ROW}{paymentListLabel(p.status, p.public_id)} | `admin:pay:{p.id}` | admin-permissions.ts:120 |
| admin.ts:3051 | alreadyHandled | 🧾 جزئیات پرداخت | `admin:pay:{p.id}` | admin-permissions.ts:120 |
| admin.ts:3180 | paymentDetail | {KEEP_ROW}✅ تأیید | `admin:payok:{p.id}` | admin-permissions.ts:120 |
| admin.ts:3181 | paymentDetail | ❌ رد | `admin:payno:{p.id}` | admin-permissions.ts:120 |
| admin.ts:3184 | paymentDetail | {KEEP_ROW}🖼️ مشاهده رسید | `admin:payimg:{p.id}` | admin-permissions.ts:120 |
| admin.ts:3214 | approveConfirm | ✅ بله، تأیید می‌کنم | `admin:payokc:{p.id}` | admin-permissions.ts:120 |
| admin.ts:3215 | approveConfirm | ❌ انصراف | `admin:pay:{p.id}` | admin-permissions.ts:120 |
| admin.ts:3270 | approvePayment | {KEEP_ROW}👤 پروفایل کاربر | `admin:u:{p.userId}` | admin.ts:6600 |
| admin.ts:3361 | rejectPayment | {KEEP_ROW}👤 پروفایل کاربر | `admin:u:{p.userId}` | admin.ts:6600 |
| admin.ts:3390 | payConfig | ➕ ثبت کارت | `admin:cardadd` | admin-permissions.ts:120 |
| admin.ts:3414 | payConfig | {KEEP_ROW}✏️ ویرایش کارت | `admin:cardedit:{card.id}` | admin-permissions.ts:120 |
| admin.ts:3416 | payConfig | ⚪ غیرفعال کردن | `admin:cardtg:{card.id}` | admin-permissions.ts:120 |
| admin.ts:3417 | payConfig | 🟢 فعال کردن | `admin:cardtg:{card.id}` | admin-permissions.ts:120 |
| admin.ts:3420 | payConfig | {KEEP_ROW}📉 حداقل | `admin:paymin` | admin-permissions.ts:120 |
| admin.ts:3421 | payConfig | 📈 حداکثر | `admin:paymax` | admin-permissions.ts:120 |
| admin.ts:3423 | payConfig | ⏳ مهلت پرداخت | `admin:paywin` | admin-permissions.ts:120 |
| admin.ts:3440 | cardsList | {c.enabled ? "🟢" : "⚪"} {c.bank} · {last4(c.cardNumber)} | `admin:card:{c.id}` | admin-permissions.ts:120 |
| admin.ts:3442 | cardsList | ➕ افزودن کارت | `admin:cardadd` | admin-permissions.ts:120 |
| admin.ts:3460 | cardDetail | ✏️ ویرایش | `admin:cardedit:{c.id}` | admin-permissions.ts:120 |
| admin.ts:3462 | cardDetail | ⚪ غیرفعال کردن | `admin:cardtg:{c.id}` | admin-permissions.ts:120 |
| admin.ts:3463 | cardDetail | 🟢 فعال کردن | `admin:cardtg:{c.id}` | admin-permissions.ts:120 |
| admin.ts:3465 | cardDetail | 🗑️ حذف | `admin:carddel:{c.id}` | admin-permissions.ts:120 |
| admin.ts:3486 | bankKb | ملی | `admin:cardbk:meli` | admin-permissions.ts:120 |
| admin.ts:3487 | bankKb | ملت | `admin:cardbk:mellat` | admin-permissions.ts:120 |
| admin.ts:3488 | bankKb | صادرات | `admin:cardbk:saderat` | admin-permissions.ts:120 |
| admin.ts:3491 | bankKb | پاسارگاد | `admin:cardbk:pasargad` | admin-permissions.ts:120 |
| admin.ts:3492 | bankKb | سامان | `admin:cardbk:saman` | admin-permissions.ts:120 |
| admin.ts:3493 | bankKb | سایر | `admin:cardbk:other` | admin-permissions.ts:120 |
| admin.ts:3574 | cardRoute | {KEEP_ROW}💰 مبلغ مطابقت ندارد | `admin:paynor:{p.id}:amt` | admin-permissions.ts:120 |
| admin.ts:3575 | cardRoute | 🧾 رسید نامعتبر است | `admin:paynor:{p.id}:inv` | admin-permissions.ts:120 |
| admin.ts:3577 | cardRoute | {KEEP_ROW}💳 واریز به کارت دیگری | `admin:paynor:{p.id}:card` | admin-permissions.ts:120 |
| admin.ts:3578 | cardRoute | ✏️ دلیل دلخواه | `admin:payrc:{p.id}` | admin-permissions.ts:120 |
| admin.ts:3673 | cardRoute | ❌ بله، رد کن | `admin:paynord:{p.id}:{c}` | admin-permissions.ts:120 |
| admin.ts:3674 | cardRoute | ↩️ انصراف | `admin:payno:{p.id}` | admin-permissions.ts:120 |
| admin.ts:3721 | cardRoute | {KEEP_ROW}✅ بله، خاموش شود | `admin:paytgoff` | admin-permissions.ts:120 |
| admin.ts:3722 | cardRoute | ❌ انصراف | `admin:paycfg` | admin-permissions.ts:120 |
| admin.ts:3809 | cardRoute | ⚪ تأیید غیرفعال‌سازی | `admin:cardtgoff:{card.id}` | admin-permissions.ts:120 |
| admin.ts:3810 | cardRoute | ❌ انصراف | `admin:paycfg` | admin-permissions.ts:120 |
| admin.ts:3883 | cardRoute | 🗑️ تأیید حذف | `admin:carddelok:{card.id}` | admin-permissions.ts:120 |
| admin.ts:3884 | cardRoute | ❌ انصراف | `admin:card:{card.id}` | admin-permissions.ts:120 |
| admin.ts:3922 | cardRoute | ➕ ثبت کارت | `admin:cardadd` | admin-permissions.ts:120 |
| admin.ts:3934 | cardRoute | ✅ ذخیره | `admin:cardsave` | admin-permissions.ts:120 |
| admin.ts:3957 | cardRoute | ➕ ثبت کارت | `admin:cardadd` | admin-permissions.ts:120 |
| admin.ts:4101 | cardText | ❌ بله، رد کن | `admin:paynocustok:{m[1]}` | admin-permissions.ts:120 |
| admin.ts:4101 | cardText | ↩️ انصراف | `admin:payno:{m[1]}` | admin-permissions.ts:120 |
| admin.ts:4232 | cardText | ✅ ذخیره | `admin:cardsave` | admin-permissions.ts:120 |
| admin.ts:4288 | ordersHome | 📋 همه سفارش‌ها | `admin:ol:all:0` | admin.ts:7594 |
| admin.ts:4289 | ordersHome | 💵 پرداخت‌شده | `admin:ol:paid:0` | admin.ts:7594 |
| admin.ts:4292 | ordersHome | 🟡 در حال پردازش | `admin:ol:provisioning:0` | admin.ts:7594 |
| admin.ts:4293 | ordersHome | 🔴 ناموفق | `admin:ol:failed:0` | admin.ts:7594 |
| admin.ts:4326 | ordersList | {orderItemLabel(s.publicId, s.status)} | `admin:o:{s.id}` | admin.ts:7597 |
| admin.ts:4352 | orderDetail | 📦 جزئیات سرویس | `admin:s:{id}` | admin.ts:6858 |
| admin.ts:4353 | orderDetail | 🔄 بروزرسانی | `admin:o:{id}` | admin.ts:7597 |
| admin.ts:4354 | orderDetail | ↩️ لغو و بازگشت وجه | `admin:ocan:{id}` | admin.ts:7600 |
| admin.ts:4416 | thisTicket | 📋 همین درخواست | `admin:t:{id}` | admin.ts:7681 |
| admin.ts:4436 | ticketSavedKb | 📋 درخواست بعدی | `admin:tnext` | admin.ts:7685 |
| admin.ts:4444 | ticketNotFoundKb | 📋 درخواست‌ها | `admin:sup` | admin.ts:7675 |
| admin.ts:4461 | btn | {tkE(s)} {tkL(s)} | `admin:tl:{s}:0` | admin.ts:7678 |
| admin.ts:4495 | ticketsList | ⬅️ قبلی | `admin:tl:{status}:{page - 1}` | admin.ts:7678 |
| admin.ts:4496 | ticketsList | ➡️ بعدی | `admin:tl:{status}:{page + 1}` | admin.ts:7678 |
| admin.ts:4502 | ticketsList | {t.publicId} \| {cut15(nm.get(t.userId) ?? "—")} \| {JTIME.format(t.createdAt)} | `admin:t:{t.id}` | admin.ts:7681 |
| admin.ts:4516 | ticketKb | ✍️ پاسخ | `admin:treply:{id}` | admin.ts:7707 |
| admin.ts:4517 | ticketKb | ⏳ در حال بررسی | `admin:tset:{id}:in_progress` | admin.ts:7798 |
| admin.ts:4520 | ticketKb | ✅ حل‌شده | `admin:tset:{id}:resolved` | admin.ts:7798 |
| admin.ts:4521 | ticketKb | ⚪ بستن | `admin:tset:{id}:closed` | admin.ts:7798 |
| admin.ts:4523 | ticketKb | 👤 پروفایل کاربر | `admin:u:{userId}` | admin.ts:6600 |
| admin.ts:4565 | userHomeKb | 🏠 منوی اصلی | `menu:home` | handlers.ts:1764 |
| admin.ts:4586 | notifyAdminsNewTicket | 🎫 مشاهده درخواست | `admin:t:{ticket.id}` | admin.ts:7681 |
| admin.ts:4733 | trialHome | 🌍 تغییر سرور | `admin:trsrv` | admin.ts:7907 |
| admin.ts:4734 | trialHome | ✏️ حجم و مدت | `admin:tred` | admin.ts:7968 |
| admin.ts:4736 | trialHome | ⚪ غیرفعال کردن | `admin:trtg` | admin.ts:7926 |
| admin.ts:4736 | trialHome | 🟢 فعال کردن | `admin:trtg` | admin.ts:7926 |
| admin.ts:4754 | trialServerPick | {s.enabled ? "🟢" : "⚪"} {s.flag} {s.name} | `admin:trset:{s.id}` | admin.ts:7910 |
| admin.ts:4787 | DC_CANCEL | ❌ انصراف | `admin:dccx` | admin-permissions.ts:120 |
| admin.ts:4790 | DC_CANCELLED | ↩️ بازگشت | `admin:dc` | admin-permissions.ts:120 |
| admin.ts:4792 | DC_DASH | ↩️ داشبورد | `admin:dc` | admin-permissions.ts:120 |
| admin.ts:4793 | DC_TO_LIST | ↩️ بازگشت | `admin:dcl:l:0` | admin-permissions.ts:120 |
| admin.ts:4998 | DC_PREV | ⬅️ قبلی | `admin:dcwb` | admin-permissions.ts:120 |
| admin.ts:5043 | dcStepView | 🎲 ساخت خودکار | `admin:dcwr` | admin-permissions.ts:120 |
| admin.ts:5059 | dcStepView | ٪ درصدی | `admin:dcwt:p` | admin-permissions.ts:120 |
| admin.ts:5060 | dcStepView | 💵 مبلغ ثابت | `admin:dcwt:f` | admin-permissions.ts:120 |
| admin.ts:5093 | dcStepView | ♾️ نامحدود | `admin:dcwu` | admin-permissions.ts:120 |
| admin.ts:5109 | dcStepView | ۷ روز | `admin:dcwe:7` | admin-permissions.ts:120 |
| admin.ts:5110 | dcStepView | ۳۰ روز | `admin:dcwe:30` | admin-permissions.ts:120 |
| admin.ts:5111 | dcStepView | ♾️ بدون انقضا | `admin:dcwe:0` | admin-permissions.ts:120 |
| admin.ts:5128 | dcStepView | ♾️ بدون حداقل | `admin:dcwm` | admin-permissions.ts:120 |
| admin.ts:5181 | dcConfirmView | ✅ ثبت کد | `admin:dcok` | admin-permissions.ts:120 |
| admin.ts:5181 | dcConfirmView | ✏️ ویرایش | `admin:dccf` | admin-permissions.ts:120 |
| admin.ts:5329 | discountHome | ➕ ساخت کد جدید | `admin:dcnew` | admin-permissions.ts:120 |
| admin.ts:5330 | discountHome | 📋 لیست کدها | `admin:dcl:l:0` | admin-permissions.ts:120 |
| admin.ts:5352 | discountList | ◀️ قبلی | `admin:dcl:{kind}:{p - 1}` | admin-permissions.ts:120 |
| admin.ts:5353 | discountList | بعدی ▶️ | `admin:dcl:{kind}:{p + 1}` | admin-permissions.ts:120 |
| admin.ts:5367 | discountList | همه | `admin:dcl:l:0` | admin-permissions.ts:120 |
| admin.ts:5368 | discountList | 🟢 فعال | `admin:dcl:a:0` | admin-permissions.ts:120 |
| admin.ts:5369 | discountList | ⚪ غیرفعال | `admin:dcl:i:0` | admin-permissions.ts:120 |
| admin.ts:5371 | discountList | {dcActive(c) ? "🟢" : "⚪"} {c.code} | `admin:dc1:{c.id}` | admin-permissions.ts:120 |
| admin.ts:5397 | discountDetailKb | 📊 آمار | `admin:dcrep:{c.id}` | admin-permissions.ts:120 |
| admin.ts:5398 | discountDetailKb | ✏️ ویرایش | `admin:dced:{c.id}` | admin-permissions.ts:120 |
| admin.ts:5401 | discountDetailKb | {c.enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} | `admin:dctg:{c.id}` | admin-permissions.ts:120 |
| admin.ts:5402 | discountDetailKb | 🗑 حذف | `admin:dcdel:{c.id}` | admin-permissions.ts:120 |
| admin.ts:5441 | discountStats | ↩️ بازگشت | `admin:dc1:{c.id}` | admin-permissions.ts:120 |
| admin.ts:5463 | dcEditMenu | 💰 مقدار | `admin:dcef:{c.id}:v` | admin-permissions.ts:120 |
| admin.ts:5464 | dcEditMenu | 🔝 سقف | `admin:dcef:{c.id}:x` | admin-permissions.ts:120 |
| admin.ts:5467 | dcEditMenu | 🛒 حداقل سفارش | `admin:dcef:{c.id}:m` | admin-permissions.ts:120 |
| admin.ts:5468 | dcEditMenu | 🔢 ظرفیت | `admin:dcef:{c.id}:l` | admin-permissions.ts:120 |
| admin.ts:5471 | dcEditMenu | 👤 محدودیت کاربر | `admin:dcef:{c.id}:u` | admin-permissions.ts:120 |
| admin.ts:5472 | dcEditMenu | ⏳ انقضا | `admin:dcef:{c.id}:e` | admin-permissions.ts:120 |
| admin.ts:5510 | dcFieldPrompt | ❌ انصراف | `admin:dced:{c.id}` | admin-permissions.ts:120 |
| admin.ts:5593 | dcSaved | ↩️ بازگشت | `admin:dc1:{c.id}` | admin-permissions.ts:120 |
| admin.ts:5604 | dcCreatedView | 📋 لیست کدها | `admin:dcl:l:0` | admin-permissions.ts:120 |
| admin.ts:5605 | dcCreatedView | ➕ ساخت کد دیگر | `admin:dcnew` | admin-permissions.ts:120 |
| admin.ts:5631 | gone | ➕ ساخت کد جدید | `admin:dcnew` | admin-permissions.ts:120 |
| admin.ts:5777 | discountRoute | 🔁 تلاش دوباره | `admin:dcok` | admin-permissions.ts:120 |
| admin.ts:5787 | discountRoute | 🎟️ ساخت کد دیگر | `admin:dcnew` | admin-permissions.ts:120 |
| admin.ts:5788 | discountRoute | ↩️ بازگشت | `admin:dc` | admin-permissions.ts:120 |
| admin.ts:5866 | discountRoute | ⏳ ویرایش انقضا | `admin:dcef:{dc.id}:e` | admin-permissions.ts:120 |
| admin.ts:5866 | discountRoute | ↩️ بازگشت | `admin:dc1:{dc.id}` | admin-permissions.ts:120 |
| admin.ts:5882 | discountRoute | ⚪ تأیید غیرفعال‌سازی | `admin:dctgoff:{dc.id}` | admin-permissions.ts:120 |
| admin.ts:5883 | discountRoute | ❌ انصراف | `admin:dc1:{dc.id}` | admin-permissions.ts:120 |
| admin.ts:5921 | discountRoute | ✅ بله، حذف کن | `admin:dcdelok:{dc.id}` | admin-permissions.ts:120 |
| admin.ts:5922 | discountRoute | ❌ انصراف | `admin:dc1:{dc.id}` | admin-permissions.ts:120 |
| admin.ts:5942 | discountRoute | 📋 لیست کدها | `admin:dcl:l:0` | admin-permissions.ts:120 |
| admin.ts:6025 | discountText | ➕ ساخت کد جدید | `admin:dcnew` | admin-permissions.ts:120 |
| admin.ts:6045 | thankYouHome | 🖼️ تغییر تصویر | `admin:tyimg` | admin.ts:7976 |
| admin.ts:6046 | thankYouHome | 📝 ویرایش متن | `admin:tytxt` | admin.ts:8000 |
| admin.ts:6049 | thankYouHome | 👁️ پیش‌نمایش | `admin:typrev` | admin.ts:8013 |
| admin.ts:6050 | thankYouHome | ⚪ غیرفعال کردن | `admin:tytg` | admin.ts:8027 |
| admin.ts:6050 | thankYouHome | 🟢 فعال کردن | `admin:tytg` | admin.ts:8027 |
| admin.ts:6097 | broadcastKb | 📢 ارسال اعلان | `admin:bcnew` | admin.ts:8055 |
| admin.ts:6098 | broadcastKb | 📊 گزارش ارسال | `admin:bcrep` | admin.ts:8165 |
| admin.ts:6161 | growthHome | 🎟 تخفیف‌ها | `admin:dc` | admin-permissions.ts:120 |
| admin.ts:6162 | growthHome | 🧪 تست رایگان | `admin:tr` | admin.ts:7904 |
| admin.ts:6164 | growthHome | 🎁 دعوت دوستان | `admin:ref` | admin.ts:8194 |
| admin.ts:6192 | commsHome | 🎉 پیام تشکر | `admin:ty` | admin.ts:7900 |
| admin.ts:6193 | commsHome | 📢 اعلان همگانی | `admin:bc` | admin.ts:7897 |
| admin.ts:6195 | commsHome | 📌 عضویت اجباری | `admin:fc` | admin-permissions.ts:120 |
| admin.ts:6278 | referralsHome | 👤 دعوت‌کنندگان | `admin:refl` | admin.ts:8240 |
| admin.ts:6279 | referralsHome | 💵 پاداش‌ها | `admin:refrw:0` | admin.ts:8271 |
| admin.ts:6281 | referralsHome | ⚙️ تنظیمات پاداش | `admin:refset` | admin.ts:8197 |
| admin.ts:6305 | referralConfig | ✏️ تغییر مبلغ پاداش | `admin:refsetamt` | admin.ts:8234 |
| admin.ts:6306 | referralConfig | {st.enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} | `admin:refsettgl` | admin.ts:8200 |
| admin.ts:6347 | securityHome | 🔎 بررسی امنیت | `admin:secchk` | admin.ts:8325 |
| admin.ts:6348 | securityHome | 📋 فعالیت مدیر | `admin:audit:0` | admin.ts:8328 |
| admin.ts:6371 | securityCheck | 🔄 بروزرسانی | `admin:secchk` | admin.ts:8325 |
| admin.ts:6530 | route | ⚪ تأیید غیرفعال‌سازی | `admin:spctgoff` | admin-permissions.ts:120 |
| admin.ts:6559 | route | 👥 کاربر | `admin:usearch` | admin.ts:6594 |
| admin.ts:6560 | route | 📦 سرویس / سفارش | `admin:ssearch` | admin.ts:6851 |
| admin.ts:6690 | route | 🚫 تأیید مسدودسازی | `admin:ubok:{u.id}` | admin.ts:6705 |
| admin.ts:6701 | route | 🔓 تأیید رفع مسدودی | `admin:uubok:{u.id}` | admin.ts:6706 |
| admin.ts:6898 | route | 🔄 تلاش مجدد | `admin:{a}:{b}` | admin-permissions.ts:120 |
| admin.ts:6907 | route | {a === "ssync" ? «🔄 بروزرسانی» : «🔄 بروزرسانی»} | `admin:{a}:{b}` | admin-permissions.ts:120 |
| admin.ts:6959 | route | ۷ روز | `admin:srenc:{b}:7` | admin.ts:6971 |
| admin.ts:6960 | route | ۳۰ روز | `admin:srenc:{b}:30` | admin.ts:6971 |
| admin.ts:6963 | route | ۶۰ روز | `admin:srenc:{b}:60` | admin.ts:6971 |
| admin.ts:6964 | route | ۹۰ روز | `admin:srenc:{b}:90` | admin.ts:6971 |
| admin.ts:6989 | route | ✅ تأیید تمدید | `admin:srenok:{b}:{c}` | admin.ts:6993 |
| admin.ts:7001 | fail | 🔄 تلاش مجدد | `admin:srenok:{b}:{c}` | admin.ts:6993 |
| admin.ts:7070 | route | 🚫 تأیید توقف | `admin:sstopok:{b}` | admin.ts:7085 |
| admin.ts:7081 | route | 🗑️ تأیید حذف | `admin:sdelok:{b}` | admin.ts:7086 |
| admin.ts:7174 | route | 🔄 بروزرسانی | `admin:srvh` | admin.ts:7153 |
| admin.ts:7224 | route | 🔄 بروزرسانی | `admin:srvsync` | admin.ts:7178 |
| admin.ts:7249 | route | {userItemLabel(nm.get(id) ?? "#" + id)} | `admin:u:{id}` | admin.ts:6600 |
| admin.ts:7274 | route | 📡 Inbounds | `admin:xi:{b}` | admin.ts:7286 |
| admin.ts:7275 | route | 👤 Clients | `admin:xc:{b}` | admin.ts:7287 |
| admin.ts:7278 | route | 📶 Traffic | `admin:xt:{b}` | admin.ts:7288 |
| admin.ts:7279 | route | 🧪 تست اتصال | `admin:xtest:{b}` | admin.ts:7291 |
| admin.ts:7307 | route | 🔄 همگام‌سازی | `admin:xtest:{b}` | admin.ts:7291 |
| admin.ts:7318 | route | 🔄 تلاش مجدد | `admin:xtest:{b}` | admin.ts:7291 |
| admin.ts:7343 | route | ⚪ تأیید غیرفعال‌سازی | `admin:srvtgoff:{b}` | admin.ts:7362 |
| admin.ts:7344 | route | ❌ انصراف | `admin:srva:{b}` | admin.ts:7322 |
| admin.ts:7499 | route | ✅ بله، حذف شود | `admin:srvdelok:{b}` | admin.ts:7478 |
| admin.ts:7500 | route | ❌ خیر | `admin:srva:{b}` | admin.ts:7322 |
| admin.ts:7514 | route | ↩️ بازگشت | `admin:srvl` | admin.ts:7147 |
| admin.ts:7550 | route | {KEEP_ROW}✅ موفق | `admin:ftf:ok:0` | admin.ts:7529 |
| admin.ts:7551 | route | ❌ ناموفق | `admin:ftf:fail:0` | admin.ts:7529 |
| admin.ts:7553 | route | {KEEP_ROW}⏳ در انتظار | `admin:ftf:pend:0` | admin.ts:7529 |
| admin.ts:7616 | route | 🚫 تأیید لغو سفارش | `admin:ocanok:{b}` | admin.ts:7620 |
| admin.ts:7717 | route | ❌ انصراف | `admin:t:{b}` | admin.ts:7681 |
| admin.ts:7736 | route | ❌ انصراف | `admin:t:{b}` | admin.ts:7681 |
| admin.ts:7749 | route | {tkE(status)} {tkL(status)} | `admin:tset:{b}:{status}` | admin.ts:7798 |
| admin.ts:7779 | route | {prioE(priority)} {prioL(priority)} | `admin:tpset:{b}:{priority}` | admin.ts:7858 |
| admin.ts:7822 | route | 🆕 درخواست جدید | `menu:support` | handlers.ts:1826 |
| admin.ts:7939 | route | ⚪ تأیید غیرفعال‌سازی | `admin:trtgoff` | admin.ts:7955 |
| admin.ts:7988 | route | 🗑️ حذف تصویر | `admin:tyimgdel` | admin.ts:7992 |
| admin.ts:8040 | route | ⚪ تأیید غیرفعال‌سازی | `admin:tytgoff` | admin.ts:8049 |
| admin.ts:8071 | route | 👤 همه کاربران | `admin:bca:all` | admin.ts:8081 |
| admin.ts:8073 | route | 📦 دارای سرویس | `admin:bca:svc` | admin.ts:8081 |
| admin.ts:8074 | route | ⚪ بدون سرویس | `admin:bca:nosvc` | admin.ts:8081 |
| admin.ts:8217 | route | ⚪ تأیید غیرفعال‌سازی | `admin:refsettgloff` | admin.ts:8227 |
| admin.ts:8263 | route | 👤 {esc(nm.get(id) ?? "#" + id)}: {fa(cnt)} دعوت | `admin:u:{id}` | admin.ts:6600 |
| admin.ts:8311 | route | ✅ {first(r.referrer_user_id)} ← {first(r.referred_user_id)} · {fa(Number(r.reward_amount_toman ?? 0))} | `admin:ref` | admin.ts:8194 |
| admin.ts:8354 | handleAdminText | ↩️ بازگشت | `admin:rep` | admin-permissions.ts:120 |
| admin.ts:8384 | handleAdminText | ➕ ثبت کارت | `admin:cardadd` | admin-permissions.ts:120 |
| admin.ts:8468 | handleAdminText | {KEEP_ROW}🔎 جستجوی دوباره | `admin:fts` | admin.ts:7533 |
| admin.ts:8486 | handleAdminText | 🧾 جزئیات تراکنش | `admin:pay:{p.id}` | admin-permissions.ts:120 |
| admin.ts:8503 | handleAdminText | 🧾 تراکنش‌های کاربر | `admin:ftf:u{u.id}:0` | admin.ts:7529 |
| admin.ts:8576 | handleAdminText | 🔎 جستجوی دوباره | `admin:ssearch` | admin.ts:6851 |
| admin.ts:8628 | handleAdminText | 🔎 جستجوی دوباره | `admin:ssearch` | admin.ts:6851 |
| admin.ts:8652 | handleAdminText | {serviceItemLabel(s.publicId)} | `admin:s:{s.id}` | admin.ts:6858 |
| admin.ts:8754 | handleAdminText | ❌ انصراف | `admin:t:{id}` | admin.ts:7681 |
| admin.ts:8774 | handleAdminText | ✍️ ارسال پیام جدید | `ticket:followup:{t.id}` | handlers.ts:2504 |
| admin.ts:8775 | handleAdminText | ✅ مشکلم حل شد | `ticket:resolve:{t.id}` | handlers.ts:2504 |
| admin.ts:8812 | handleAdminText | 🎫 مشاهده درخواست | `admin:t:{t.id}` | admin.ts:7681 |
| admin.ts:8829 | handleAdminText | ❌ انصراف | `admin:t:{id}` | admin.ts:7681 |
| admin.ts:8886 | handleAdminText | ✅ تأیید و ارسال | `admin:bcok` | admin.ts:8093 |
| card-payments.ts:268 | adminAlertKeyboard | ❌ رد | `admin:payno:{p.id}` | admin-permissions.ts:120 |
| card-payments.ts:268 | adminAlertKeyboard | {KEEP_ROW}✅ تأیید | `admin:payokc:{p.id}` | admin-permissions.ts:120 |
| card-payments.ts:285 | userApprovedKb | {KEEP_ROW}🔙 منوی اصلی | `menu:home` | handlers.ts:1764 |
| card-payments.ts:285 | userApprovedKb | 📦 سرویس‌های من | `menu:services` | handlers.ts:1771 |
| card-payments.ts:285 | userApprovedKb | 🛒 خرید سرویس | `menu:buy` | handlers.ts:1768 |
| card-payments.ts:304 | pick | {REJECT_PRESETS[code] ?? code} | `admin:payrj:{p.id}:{code}` | admin-permissions.ts:120 |
| card-payments.ts:315 | rejectReasonKb | {KEEP_ROW}🔙 بازگشت | `admin:payrjb:{p.id}` | admin-permissions.ts:120 |
| card-payments.ts:315 | rejectReasonKb | ✍️ دلیل دلخواه | `admin:payrjc:{p.id}` | admin-permissions.ts:120 |
| card-payments.ts:315 | rejectReasonKb | {KEEP_ROW}{date[0]} | `{date[1]}` | — |
| card-payments.ts:315 | rejectReasonKb | {amt[0]} | `{amt[1]}` | — |
| card-payments.ts:315 | rejectReasonKb | {KEEP_ROW}{dup[0]} | `{dup[1]}` | — |
| card-payments.ts:315 | rejectReasonKb | {img[0]} | `{img[1]}` | — |
| card-payments.ts:315 | rejectReasonKb | {KEEP_ROW}{inv[0]} | `{inv[1]}` | — |
| card-payments.ts:330 | rejectCustomKb | {KEEP_ROW}🔙 بازگشت | `admin:payno:{p.id}` | admin-permissions.ts:120 |
| card-payments.ts:376 | userRejectedKb | {KEEP_ROW}🔙 منوی اصلی | `menu:home` | handlers.ts:1764 |
| card-payments.ts:376 | userRejectedKb | 💬 پشتیبانی | `menu:support` | handlers.ts:1826 |
| card-payments.ts:376 | userRejectedKb | {KEEP_ROW}💳 ارسال مجدد رسید | `wallet:add` | card-payments.ts:711 |
| card-payments.ts:412 | amountKeyboard | {cpMoney(v)} | `cpay:amt:{v}` | — |
| card-payments.ts:416 | amountKeyboard | {KEEP_ROW}🔙 بازگشت | `cpay:back` | — |
| card-payments.ts:416 | amountKeyboard | {KEEP_ROW}✍️ مبلغ دلخواه | `cpay:custom` | — |
| card-payments.ts:435 | methodKeyboard | ❌ انصراف | `cpay:cancel` | admin.ts:6567 |
| card-payments.ts:435 | methodKeyboard | {KEEP_ROW}✏️ تغییر مبلغ | `cpay:edit` | — |
| card-payments.ts:435 | methodKeyboard | {KEEP_ROW}💳 کارت به کارت | `cpay:card:{amount}` | — |
| card-payments.ts:460 | cardKeyboard | ❌ انصراف | `cpay:x:{p.id}` | admin.ts:7260 |
| card-payments.ts:460 | cardKeyboard | {KEEP_ROW}📤 ارسال رسید | `cpay:rcpt:{p.id}` | — |
| card-payments.ts:499 | receivedKeyboard | 🏠 منوی اصلی | `menu:home` | handlers.ts:1764 |
| card-payments.ts:499 | receivedKeyboard | 👛 کیف پول | `menu:wallet` | handlers.ts:1777 |
| card-payments.ts:505 | expiredView | 🔁 شروع دوباره | `wallet:add` | card-payments.ts:711 |
| card-payments.ts:522 | restartKeyboard | 🔙 بازگشت | `wallet:add` | card-payments.ts:711 |
| card-payments.ts:530 | unavailable | 🏠 منوی اصلی | `menu:home` | handlers.ts:1764 |
| card-payments.ts:530 | unavailable | ↩️ بازگشت | `menu:wallet` | handlers.ts:1777 |
| card-payments.ts:530 | unavailable | 💬 پشتیبانی | `menu:support` | handlers.ts:1826 |
| card-payments.ts:606 | createPayment | 🏠 منوی اصلی | `menu:home` | handlers.ts:1764 |
| card-payments.ts:606 | createPayment | 💬 پشتیبانی | `menu:support` | handlers.ts:1826 |
| card-payments.ts:680 | askReceipt | ❌ انصراف | `cpay:x:{p.id}` | admin.ts:7260 |
| dashboard.ts:97 | K | {i === 0 ? «{KEEP_ROW}{label}» : «{label}»} | `{data}` | — |
| dashboard.ts:102 | HOME | 🏠 منوی اصلی | `admin:console` | admin-permissions.ts:120 |
| dashboard.ts:560 | dashboardScreen | 💳 پرداخت‌ها ({fa(s.pendingPayments ?? 0)}) | `admin:fpay:pending:0:dash` | admin.ts:7577 |
| dashboard.ts:564 | dashboardScreen | 💬 تیکت‌ها ({fa(s.openTickets ?? 0)}) | `admin:tl:open:0:dash` | admin.ts:7678 |
| dashboard.ts:568 | dashboardScreen | 📈 گزارش‌ها | `admin:rep` | admin-permissions.ts:120 |
| dashboard.ts:569 | dashboardScreen | 🩺 سلامت سیستم | `admin:health` | admin-permissions.ts:120 |
| dashboard.ts:571 | dashboardScreen | 💰 آمار مالی | `admin:fstat` | admin-permissions.ts:120 |
| dashboard.ts:571 | dashboardScreen | 📦 آمار سرویس‌ها | `admin:sstat` | admin-permissions.ts:120 |
| dashboard.ts:611 | healthScreen | 🖥 سلامت سرورها | `admin:hsrv` | admin-permissions.ts:120 |
| dashboard.ts:612 | healthScreen | ⏰ زمان‌بند | `admin:sch` | admin-permissions.ts:120 |
| dashboard.ts:656 | REPORTS_MENU | 📅 امروز | `admin:rep:d` | admin-permissions.ts:120 |
| dashboard.ts:657 | REPORTS_MENU | 📅 این هفته | `admin:rep:w` | admin-permissions.ts:120 |
| dashboard.ts:660 | REPORTS_MENU | 📅 این ماه | `admin:rep:m` | admin-permissions.ts:120 |
| dashboard.ts:661 | REPORTS_MENU | ✏️ بازهٔ دلخواه | `admin:repc` | admin-permissions.ts:120 |
| dashboard.ts:693 | reportScreen | 📈 بازه‌ها | `admin:rep` | admin-permissions.ts:120 |
| dashboard.ts:694 | reportScreen | 💰 آمار مالی | `admin:fstat` | admin-permissions.ts:120 |
| dashboard.ts:694 | reportScreen | 📦 آمار سرویس | `admin:sstat` | admin-permissions.ts:120 |
| dashboard.ts:701 | CUSTOM_CANCEL | ✖️ لغو | `admin:rep` | admin-permissions.ts:120 |
| dashboard.ts:760 | financeScreen | 💳 در انتظار تأیید | `admin:fpay:pending:0:dash` | admin.ts:7577 |
| dashboard.ts:761 | financeScreen | 🧾 تراکنش‌ها | `admin:ftx:0:dash` | admin.ts:7564 |
| dashboard.ts:763 | financeScreen | 📈 گزارش مالی | `admin:rep:m` | admin-permissions.ts:120 |
| dashboard.ts:827 | servicesScreen | 🟢 فعال | `admin:sl:active:0:dash` | admin.ts:6854 |
| dashboard.ts:828 | servicesScreen | ⌛ منقضی | `admin:sl:expired:0:dash` | admin.ts:6854 |
| dashboard.ts:831 | servicesScreen | 🟡 در حال پردازش | `admin:sl:processing:0:dash` | admin.ts:6854 |
| dashboard.ts:832 | servicesScreen | 🖥 به تفکیک سرور | `admin:sstsrv:0` | admin-permissions.ts:120 |
| dashboard.ts:905 | byServerScreen | ◀️ قبلی | `admin:sstsrv:{p - 1}` | admin-permissions.ts:120 |
| dashboard.ts:906 | byServerScreen | {fa(p + 1)} از {fa(pages)} | `admin:dnop` | admin-permissions.ts:120 |
| dashboard.ts:907 | byServerScreen | بعدی ▶️ | `admin:sstsrv:{p + 1}` | admin-permissions.ts:120 |
| dashboard.ts:953 | serverResultScreen | 🔄 بررسی دوباره | `admin:hsrv` | admin-permissions.ts:120 |
| forced.ts:68 | NAV | ↩️ بازگشت | `admin:fc` | admin-permissions.ts:120 |
| forced.ts:69 | NAV | 🏠 منوی اصلی | `admin:home` | admin.ts:6549 |
| forced.ts:71 | CANCEL | ❌ انصراف | `admin:cancel` | admin.ts:6567 |
| forced.ts:77 | kb | {l} | `{d}` | — |
| forced.ts:284 | gateMessage | 📢 {c.title?.trim() \|\| (c.username ? "@" + c.username : "کانال رسمی ApexNet")} | `URL: {url}` | — |
| forced.ts:289 | gateMessage | ✅ عضو شدم | `fc:check` | — |
| forced.ts:379 | handleCheck | 🔄 تلاش دوباره | `fc:check` | — |
| forced.ts:402 | handleCheck | 🔄 تلاش دوباره | `fc:check` | — |
| forced.ts:450 | home | ➕ افزودن کانال | `admin:fcadd` | admin-permissions.ts:120 |
| forced.ts:452 | home | ↩️ بازگشت | `admin:comms` | admin.ts:7894 |
| forced.ts:453 | home | 🏠 منوی اصلی | `admin:home` | admin.ts:6549 |
| forced.ts:475 | home | 📢 کانال‌ها | `admin:fcl` | admin-permissions.ts:120 |
| forced.ts:476 | home | ➕ افزودن کانال | `admin:fcadd` | admin-permissions.ts:120 |
| forced.ts:479 | home | {enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} | `admin:fctg` | admin-permissions.ts:120 |
| forced.ts:480 | home | 👁 پیش‌نمایش | `admin:fcpv` | admin-permissions.ts:120 |
| forced.ts:483 | home | ↩️ بازگشت | `admin:comms` | admin.ts:7894 |
| forced.ts:484 | home | 🏠 منوی اصلی | `admin:home` | admin.ts:6549 |
| forced.ts:505 | toggleGlobal | 📌 عضویت اجباری | `admin:fc` | admin-permissions.ts:120 |
| forced.ts:506 | toggleGlobal | 🏠 منوی اصلی | `admin:home` | admin.ts:6549 |
| forced.ts:522 | toggleGlobal | ➕ افزودن کانال | `admin:fcadd` | admin-permissions.ts:120 |
| forced.ts:523 | toggleGlobal | ↩️ بازگشت | `admin:fc` | admin-permissions.ts:120 |
| forced.ts:539 | toggleGlobal | 📌 عضویت اجباری | `admin:fc` | admin-permissions.ts:120 |
| forced.ts:540 | toggleGlobal | 🏠 منوی اصلی | `admin:home` | admin.ts:6549 |
| forced.ts:550 | list | ◀️ قبلی | `admin:fcl:p:{page - 1}` | admin-permissions.ts:120 |
| forced.ts:551 | list | بعدی ▶️ | `admin:fcl:p:{page + 1}` | admin-permissions.ts:120 |
| forced.ts:566 | list | {!c.enabled ? "⚪" : c.botIsAdmin ? "🟢" : "⚠️"} {c.username ? "@" + c.username : c.title} | `admin:fc1:{c.id}` | admin-permissions.ts:120 |
| forced.ts:571 | list | ➕ افزودن کانال | `admin:fcadd` | admin-permissions.ts:120 |
| forced.ts:599 | channelPage | 🩺 بررسی ربات | `admin:fcchk:{c.id}` | admin-permissions.ts:120 |
| forced.ts:600 | channelPage | ✏️ ویرایش لینک | `admin:fcln:{c.id}` | admin-permissions.ts:120 |
| forced.ts:603 | channelPage | {c.enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} | `admin:fcct:{c.id}` | admin-permissions.ts:120 |
| forced.ts:604 | channelPage | 🗑 حذف | `admin:fcdel:{c.id}` | admin-permissions.ts:120 |
| forced.ts:607 | channelPage | ↩️ بازگشت | `admin:fcl` | admin-permissions.ts:120 |
| forced.ts:608 | channelPage | 🏠 منوی اصلی | `admin:home` | admin.ts:6549 |
| forced.ts:664 | startAdd | 📢 کانال‌ها | `admin:fcl` | admin-permissions.ts:120 |
| forced.ts:665 | startAdd | ↩️ بازگشت | `admin:fc` | admin-permissions.ts:120 |
| forced.ts:719 | resolveAndAdd | 📢 کانال‌ها | `admin:fcl` | admin-permissions.ts:120 |
| forced.ts:720 | resolveAndAdd | ↩️ بازگشت | `admin:fc` | admin-permissions.ts:120 |
| forced.ts:731 | resolveAndAdd | 📢 کانال‌ها | `admin:fcl` | admin-permissions.ts:120 |
| forced.ts:732 | resolveAndAdd | ↩️ بازگشت | `admin:fc` | admin-permissions.ts:120 |
| forced.ts:741 | resolveAndAdd | 🔄 بررسی دوباره | `admin:fcretry:{chat.id}` | admin-permissions.ts:120 |
| forced.ts:807 | insertChannel | ➕ کانال بعدی | `admin:fcadd` | admin-permissions.ts:120 |
| forced.ts:807 | insertChannel | 📢 کانال‌ها | `admin:fcl` | admin-permissions.ts:120 |
| forced.ts:901 | forcedAdminText | 📢 صفحه‌ی کانال | `admin:fc1:{c.id}` | admin-permissions.ts:120 |
| forced.ts:902 | forcedAdminText | 📌 عضویت اجباری | `admin:fc` | admin-permissions.ts:120 |
| forced.ts:904 | forcedAdminText | 🏠 منوی اصلی | `admin:home` | admin.ts:6549 |
| forced.ts:939 | forcedAdminRoute | ⚪ تأیید غیرفعال‌سازی | `admin:fctgoff` | admin-permissions.ts:120 |
| forced.ts:975 | forcedAdminRoute | ↩️ بازگشت | `admin:fc` | admin-permissions.ts:120 |
| forced.ts:979 | forcedAdminRoute | ↩️ بازگشت | `admin:fc` | admin-permissions.ts:120 |
| forced.ts:1013 | forcedAdminRoute | 🩺 بررسی دوباره | `admin:fcchk:{ch.id}` | admin-permissions.ts:120 |
| forced.ts:1014 | forcedAdminRoute | 📢 صفحه‌ی کانال | `admin:fc1:{ch.id}` | admin-permissions.ts:120 |
| forced.ts:1016 | forcedAdminRoute | 🏠 منوی اصلی | `admin:home` | admin.ts:6549 |
| forced.ts:1053 | forcedAdminRoute | ⚪ تأیید غیرفعال‌سازی | `admin:fcctoff:{ch.id}` | admin-permissions.ts:120 |
| forced.ts:1054 | forcedAdminRoute | ❌ انصراف | `admin:fc1:{ch.id}` | admin-permissions.ts:120 |
| forced.ts:1067 | forcedAdminRoute | 🩺 بررسی ربات | `admin:fcchk:{ch.id}` | admin-permissions.ts:120 |
| forced.ts:1068 | forcedAdminRoute | 📢 صفحه‌ی کانال | `admin:fc1:{ch.id}` | admin-permissions.ts:120 |
| forced.ts:1070 | forcedAdminRoute | 🏠 منوی اصلی | `admin:home` | admin.ts:6549 |
| forced.ts:1088 | forcedAdminRoute | 📢 صفحه‌ی کانال | `admin:fc1:{ch.id}` | admin-permissions.ts:120 |
| forced.ts:1089 | forcedAdminRoute | 📌 عضویت اجباری | `admin:fc` | admin-permissions.ts:120 |
| forced.ts:1091 | forcedAdminRoute | 🏠 منوی اصلی | `admin:home` | admin.ts:6549 |
| forced.ts:1113 | forcedAdminRoute | 📢 صفحه‌ی کانال | `admin:fc1:{ch.id}` | admin-permissions.ts:120 |
| forced.ts:1114 | forcedAdminRoute | 📌 عضویت اجباری | `admin:fc` | admin-permissions.ts:120 |
| forced.ts:1116 | forcedAdminRoute | 🏠 منوی اصلی | `admin:home` | admin.ts:6549 |
| forced.ts:1131 | forcedAdminRoute | 🗑 بله، حذف شود | `admin:fcdelok:{ch.id}` | admin-permissions.ts:120 |
| forced.ts:1132 | forcedAdminRoute | ❌ انصراف | `admin:fc1:{ch.id}` | admin-permissions.ts:120 |
| forced.ts:1154 | forcedAdminRoute | 📢 کانال‌ها | `admin:fcl` | admin-permissions.ts:120 |
| forced.ts:1155 | forcedAdminRoute | 📌 عضویت اجباری | `admin:fc` | admin-permissions.ts:120 |
| forced.ts:1157 | forcedAdminRoute | 🏠 منوی اصلی | `admin:home` | admin.ts:6549 |
| handlers.ts:307 | sendTerms | ✅ قوانین را می‌پذیرم | `terms:accept` | — |
| handlers.ts:1317 | handlePurchaseCallback | ❌ لغو / ❌ Cancel | `buy:cancel` | handlers.ts:1076 |
| handlers.ts:1317 | handlePurchaseCallback | ↩️ بازگشت / ↩️ Back | `buy:back` | handlers.ts:1089 |
| handlers.ts:1317 | handlePurchaseCallback | {language === "fa" ? «➕ افزایش موجودی» : «➕ Add funds»} | `wallet:add` | card-payments.ts:711 |
| handlers.ts:1647 | handleRenewalCallback | ❌ لغو / ❌ Cancel | `renew:cancel` | handlers.ts:1515 |
| handlers.ts:1647 | handleRenewalCallback | ↩️ بازگشت / ↩️ Back | `renew:back` | handlers.ts:1525 |
| handlers.ts:1647 | handleRenewalCallback | {language === "fa" ? «➕ افزایش موجودی» : «➕ Add funds»} | `wallet:add` | card-payments.ts:711 |
| handlers.ts:1916 | handleAdmin | {server.flag} {server.name} · {status} | `admin:test:{server.id}` | handlers.ts:1985 |
| handlers.ts:1917 | handleAdmin | {fa ? «🗑 حذف» : «🗑 Delete»} | `admin:delete:{server.id}` | handlers.ts:2040 |
| handlers.ts:1917 | handleAdmin | {server.enabled ? «{fa ? «🔴 غیرفعال‌سازی» : «🔴 Disable»}» : «{fa ? «🟢 فعال‌سازی» : «🟢 Enable»}»} | `admin:toggle:{server.id}:{!server.enabled}` | admin-permissions.ts:120 |
| handlers.ts:1932 | handleAdmin | ↩️ بازگشت / ↩️ Back | `admin:dashboard` | admin-permissions.ts:120 |
| handlers.ts:1932 | handleAdmin | {fa ? «➕ راهنمای افزودن سرور» : «➕ Add server instructions»} | `admin:add` | handlers.ts:1956 |
| handlers.ts:1968 | handleAdmin | ✅ {ticket.subject} · {ticket.publicId} | `admin:ticket:resolve:{ticket.id}` | handlers.ts:2053 |
| handlers.ts:1972 | handleAdmin | ↩️ بازگشت / ↩️ Back | `admin:dashboard` | admin-permissions.ts:120 |
| handlers.ts:2174 | registerBotHandlers | ↩️ بازگشت / ↩️ Back | `menu:home` | handlers.ts:1764 |
| handlers.ts:2569 | registerBotHandlers | ↩️ بازگشت / ↩️ Back | `menu:settings` | handlers.ts:1860 |
| keyboards.ts:8 | languageKeyboard | 🇬🇧 English | `language:en` | handlers.ts:2439 |
| keyboards.ts:8 | languageKeyboard | 🇮🇷 فارسی | `language:fa` | handlers.ts:2438 |
| keyboards.ts:14 | mainKeyboard | 👤 حساب کاربری / 👤 Account | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| keyboards.ts:14 | mainKeyboard | 💬 پشتیبانی / 💬 Support | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| keyboards.ts:14 | mainKeyboard | 🎁 دعوت دوستان / 🎁 Invite friends | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| keyboards.ts:14 | mainKeyboard | 📱 راهنمای اتصال / 📲 Connection guide | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| keyboards.ts:14 | mainKeyboard | 💳 کیف پول / 💳 Wallet | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| keyboards.ts:14 | mainKeyboard | 🧪 تست رایگان / 🆓 Free trial | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| keyboards.ts:14 | mainKeyboard | 📦 سرویس‌های من / 📦 My services | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| keyboards.ts:14 | mainKeyboard | 🛒 خرید سرویس / 🛍️ Buy service | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| keyboards.ts:32 | accountKeyboard | {KEEP_ROW}{(fa ? "🔙 منوی اصلی" : "🔙 Main menu")} | `menu:home` | handlers.ts:1764 |
| keyboards.ts:32 | accountKeyboard | 📦 سرویس‌های من / 📦 My services | `menu:services` | handlers.ts:1771 |
| keyboards.ts:32 | accountKeyboard | {KEEP_ROW}🎁 دعوت دوستان / 🎁 Invite friends | `menu:referrals` | handlers.ts:1802 |
| keyboards.ts:32 | accountKeyboard | {fa ? «💳 افزایش موجودی» : «💳 Add funds»} | `wallet:add` | card-payments.ts:711 |
| keyboards.ts:32 | accountKeyboard | {KEEP_ROW}🛒 خرید سرویس / 🛍️ Buy service | `menu:buy` | handlers.ts:1768 |
| keyboards.ts:75 | backKeyboard | ↩️ بازگشت / ↩️ Back | `{callback}` | — |
| keyboards.ts:81 | buyUnavailableKeyboard | {KEEP_ROW}{(fa ? "🔙 منوی اصلی" : "🔙 Main menu")} | `menu:home` | handlers.ts:1764 |
| keyboards.ts:81 | buyUnavailableKeyboard | 💬 پشتیبانی / 💬 Support | `menu:support` | handlers.ts:1826 |
| keyboards.ts:81 | buyUnavailableKeyboard | {KEEP_ROW}{(fa ? "🔄 بررسی مجدد" : "🔄 Check again")} | `buy:recheck` | handlers.ts:1064 |
| keyboards.ts:91 | guideKeyboard | {KEEP_ROW}{(fa ? "🔙 منوی اصلی" : "🔙 Main menu")} | `menu:home` | handlers.ts:1764 |
| keyboards.ts:91 | guideKeyboard | {KEEP_ROW}💬 پشتیبانی / 💬 Support | `menu:support` | handlers.ts:1826 |
| keyboards.ts:91 | guideKeyboard | 📦 سرویس‌های من / 📦 My services | `menu:services` | handlers.ts:1771 |
| keyboards.ts:91 | guideKeyboard | {KEEP_ROW}{(fa ? "📥 دانلود برنامه‌ها" : "📥 Download apps")} | `menu:apps` | handlers.ts:1823 |
| keyboards.ts:111 | appsKeyboard | {(i % 2 === 0 ? KEEP_ROW : "")}{app.label} | `URL: {app.url}` | — |
| keyboards.ts:114 | appsKeyboard | {language === "fa" ? «🔙 بازگشت» : «↩️ بازگشت / ↩️ Back»} | `menu:guide` | handlers.ts:1820 |
| keyboards.ts:122 | purchaseNav | {quit(language)} | `buy:cancel` | handlers.ts:1076 |
| keyboards.ts:122 | purchaseNav | {KEEP_ROW}{prevStep(language)} | `buy:back` | handlers.ts:1089 |
| keyboards.ts:131 | serverKeyboard | {KEEP_ROW}{servers[i]!.flag} {servers[i]!.name} | `buy:server:{servers[i]!.id}` | handlers.ts:1171 |
| keyboards.ts:136 | serverKeyboard | {second.flag} {second.name} | `buy:server:{second.id}` | handlers.ts:1171 |
| keyboards.ts:139 | serverKeyboard | {KEEP_ROW}{(language === "fa" ? "🔙 منوی اصلی" : "🔙 Main menu")} | `menu:home` | handlers.ts:1764 |
| keyboards.ts:149 | volumeKeyboard | {index % 2 === 0 ? KEEP_ROW : ""}{new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(volume)} {language === "fa" ? "گیگابایت" : "GB"} | `buy:volume:{volume}` | handlers.ts:1219 |
| keyboards.ts:155 | volumeKeyboard | {KEEP_ROW}{(language === "fa" ? "✍️ حجم دلخواه" : "✍️ Custom volume")} | `buy:volume:custom` | handlers.ts:1196 |
| keyboards.ts:166 | customVolumeKeyboard | ❌ لغو / ❌ Cancel | `buy:volume:cancel` | handlers.ts:1196 |
| keyboards.ts:173 | durationKeyboard | {index % 2 === 0 ? KEEP_ROW : ""}{new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(days)} {language === "fa" ? "روز" : "days"} | `buy:days:{days}` | handlers.ts:2518 |
| keyboards.ts:189 | discountButton | {hasDiscount ? «{fa ? «🗑️ حذف کد تخفیف» : «🗑️ Remove discount code»}» : «{fa ? «🏷️ اعمال کد تخفیف» : «🏷️ Apply discount code»}»} | `{hasDiscount ? «{prefix}:discount:remove» : «{prefix}:discount:apply»}` | — |
| keyboards.ts:211 | reviewKeyboard | {KEEP_ROW}{fa ? "✅ تأیید و پرداخت" : "✅ Confirm and pay"} | `buy:confirm` | handlers.ts:1277 |
| keyboards.ts:213 | reviewKeyboard | {KEEP_ROW}{fa ? "💳 افزایش موجودی" : "💳 Add funds"} | `wallet:add` | card-payments.ts:711 |
| keyboards.ts:216 | reviewKeyboard | {fa ? «🗑 حذف کد تخفیف» : «🗑 Remove discount code»} | `buy:discount:remove` | handlers.ts:2518 |
| keyboards.ts:218 | reviewKeyboard | {fa ? «🎟 ثبت کد تخفیف» : «🎟 Enter discount code»} | `buy:discount:apply` | handlers.ts:2518 |
| keyboards.ts:220 | reviewKeyboard | {quit(language)} | `buy:cancel` | handlers.ts:1076 |
| keyboards.ts:220 | reviewKeyboard | {KEEP_ROW}{fa ? "🔙 بازگشت" : "🔙 Back"} | `buy:back` | handlers.ts:1089 |
| keyboards.ts:242 | servicesKeyboard | {KEEP_ROW}{mainMenu} | `menu:home` | handlers.ts:1764 |
| keyboards.ts:242 | servicesKeyboard | 📱 راهنمای اتصال / 📲 Connection guide | `menu:guide` | handlers.ts:1820 |
| keyboards.ts:242 | servicesKeyboard | {KEEP_ROW}🛒 خرید سرویس / 🛍️ Buy service | `menu:buy` | handlers.ts:1768 |
| keyboards.ts:252 | servicesKeyboard | {index % 2 === 0 ? KEEP_ROW : ""}{dot} {service.code} {service.flag} | `service:view:{service.id}` | handlers.ts:2638 |
| keyboards.ts:263 | servicesKeyboard | {mainMenu} | `menu:home` | handlers.ts:1764 |
| keyboards.ts:263 | servicesKeyboard | {KEEP_ROW}🛒 خرید سرویس / 🛍️ Buy service | `menu:buy` | handlers.ts:1768 |
| keyboards.ts:270 | serviceKeyboard | ↩️ بازگشت / ↩️ Back | `menu:services` | handlers.ts:1771 |
| keyboards.ts:270 | serviceKeyboard | {canRenew ? «{(fa ? "🔄 تمدید سرویس" : "🔄 Renew service")}» : «{fa ? «↩️ بازگشت» : «↩️ Back»}»} | `{canRenew ? «service:renew:{serviceId}» : «menu:services»}` | — |
| keyboards.ts:270 | serviceKeyboard | {fa ? «📊 مصرف سرویس» : «📊 Service usage»} | `service:usage:{serviceId}` | handlers.ts:2638 |
| keyboards.ts:270 | serviceKeyboard | {fa ? «📱 QR کد» : «📱 QR code»} | `service:qr:{serviceId}` | handlers.ts:2638 |
| keyboards.ts:270 | serviceKeyboard | {fa ? «🔐 دریافت کانفیگ» : «🔐 Get configuration»} | `service:config:{serviceId}` | handlers.ts:2638 |
| keyboards.ts:287 | renewalDurationKeyboard | {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(duration)} {language === "fa" ? "روز" : "days"} | `renew:days:{duration}` | handlers.ts:1511 |
| keyboards.ts:293 | renewalDurationKeyboard | ❌ لغو / ❌ Cancel | `renew:cancel` | handlers.ts:1515 |
| keyboards.ts:293 | renewalDurationKeyboard | ↩️ بازگشت / ↩️ Back | `renew:back` | handlers.ts:1525 |
| keyboards.ts:300 | renewalReviewKeyboard | ✅ تأیید / ✅ Confirm | `renew:confirm` | handlers.ts:1511 |
| keyboards.ts:302 | renewalReviewKeyboard | ❌ لغو / ❌ Cancel | `renew:cancel` | handlers.ts:1515 |
| keyboards.ts:302 | renewalReviewKeyboard | ↩️ بازگشت / ↩️ Back | `renew:back` | handlers.ts:1525 |
| keyboards.ts:308 | purchaseSuccessKeyboard | {fa ? «🏠 منوی اصلی» : «🏠 Main menu»} | `menu:home` | handlers.ts:1764 |
| keyboards.ts:308 | purchaseSuccessKeyboard | {fa ? «📦 سرویس‌های من» : «📦 My services»} | `menu:services` | handlers.ts:1771 |
| keyboards.ts:308 | purchaseSuccessKeyboard | {fa ? «📱 QR کد» : «📱 QR code»} | `service:qr:{serviceId}` | handlers.ts:2638 |
| keyboards.ts:308 | purchaseSuccessKeyboard | {fa ? «🔐 دریافت کانفیگ» : «🔐 Get configuration»} | `service:config:{serviceId}` | handlers.ts:2638 |
| keyboards.ts:318 | walletKeyboard | {fa ? «🔙 منوی اصلی» : «🔙 Main menu»} | `menu:home` | handlers.ts:1764 |
| keyboards.ts:318 | walletKeyboard | {KEEP_ROW}🛒 خرید سرویس / 🛍️ Buy service | `menu:buy` | handlers.ts:1768 |
| keyboards.ts:318 | walletKeyboard | {fa ? «📜 تاریخچه تراکنش‌ها» : «📜 Transaction history»} | `wallet:transactions` | handlers.ts:2535 |
| keyboards.ts:318 | walletKeyboard | {KEEP_ROW}{(fa ? "➕ افزایش موجودی" : "➕ Add funds")} | `wallet:add` | card-payments.ts:711 |
| keyboards.ts:328 | supportKeyboard | {fa ? «🏠 منوی اصلی» : «🏠 Main menu»} | `menu:home` | handlers.ts:1764 |
| keyboards.ts:328 | supportKeyboard | {fa ? «↩️ بازگشت» : «↩️ Back»} | `menu:home` | handlers.ts:1764 |
| keyboards.ts:328 | supportKeyboard | {(fa ? "📋 درخواست‌های من" : "📋 My requests")}{(activeTickets > 0 ? ` (${new Intl.NumberFormat(fa ? "fa-IR" : "en-US").format(activeTickets)})` : "")} | `menu:tickets` | handlers.ts:1851 |
| keyboards.ts:328 | supportKeyboard | {fa ? «❓ سایر موارد» : «❓ Other»} | `support:subject:other` | handlers.ts:2499 |
| keyboards.ts:328 | supportKeyboard | {fa ? «🛒 مشکل خرید» : «🛒 Purchase»} | `support:subject:purchase` | handlers.ts:2499 |
| keyboards.ts:328 | supportKeyboard | {fa ? «💳 مشکل پرداخت» : «💳 Payment»} | `support:subject:payment` | handlers.ts:2499 |
| keyboards.ts:328 | supportKeyboard | {fa ? «📦 مشکل سرویس» : «📦 Service»} | `support:subject:service` | handlers.ts:2499 |
| keyboards.ts:328 | supportKeyboard | {fa ? «🔌 مشکل اتصال» : «🔌 Connection»} | `support:subject:connection` | handlers.ts:2499 |
| keyboards.ts:350 | settingsKeyboard | ↩️ بازگشت / ↩️ Back | `menu:home` | handlers.ts:1764 |
| keyboards.ts:350 | settingsKeyboard | {fa ? «📅 اعلان انقضا» : «📅 Expiry alerts»} | `settings:toggle:expiry` | handlers.ts:2573 |
| keyboards.ts:350 | settingsKeyboard | {fa ? «💳 اعلان پرداخت» : «💳 Payment alerts»} | `settings:toggle:payment` | handlers.ts:2573 |
| keyboards.ts:350 | settingsKeyboard | {fa ? «🔔 اعلان سرویس» : «🔔 Service alerts»} | `settings:toggle:service` | handlers.ts:2573 |
| keyboards.ts:350 | settingsKeyboard | {fa ? «🌐 تغییر زبان» : «🌐 Change language»} | `settings:language` | handlers.ts:2568 |
| keyboards.ts:363 | ticketSubjectsKeyboard | ↩️ بازگشت / ↩️ Back | `menu:support` | handlers.ts:1826 |
| keyboards.ts:363 | ticketSubjectsKeyboard | {fa ? «❓ سایر موارد» : «❓ Other»} | `support:subject:other` | handlers.ts:2499 |
| keyboards.ts:363 | ticketSubjectsKeyboard | {fa ? «🛒 مشکل خرید» : «🛒 Purchase issue»} | `support:subject:purchase` | handlers.ts:2499 |
| keyboards.ts:363 | ticketSubjectsKeyboard | {fa ? «💳 مشکل پرداخت» : «💳 Payment issue»} | `support:subject:payment` | handlers.ts:2499 |
| keyboards.ts:363 | ticketSubjectsKeyboard | {fa ? «📦 مشکل سرویس» : «📦 Service issue»} | `support:subject:service` | handlers.ts:2499 |
| keyboards.ts:363 | ticketSubjectsKeyboard | {fa ? «🔌 مشکل اتصال» : «🔌 Connection issue»} | `support:subject:connection` | handlers.ts:2499 |
| keyboards.ts:377 | discountPromptKeyboard | ❌ لغو / ❌ Cancel | `{prefix}:discount:cancel` | — |
| keyboards.ts:386 | trialIntroKeyboard | ❌ انصراف / ❌ Cancel | `trial:cancel` | admin.ts:6567 |
| keyboards.ts:386 | trialIntroKeyboard | ✅ تایید و دریافت / ✅ Confirm and claim | `trial:confirm` | — |
| keyboards.ts:394 | trialNameKeyboard | 🔙 بازگشت / 🔙 Back | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| keyboards.ts:394 | trialNameKeyboard | ⚡ ApexNet Test | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| keyboards.ts:394 | trialNameKeyboard | 👤 {name} | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| keyboards.ts:404 | trialSuccessKeyboard | 📱 راهنمای اتصال / 📲 Connection guide | `menu:guide` | handlers.ts:1820 |
| keyboards.ts:404 | trialSuccessKeyboard | {KEEP_ROW}{(fa ? "🛒 خرید سرویس" : "🛒 Buy service")} | `menu:buy` | handlers.ts:1768 |
| keyboards.ts:404 | trialSuccessKeyboard | {KEEP_ROW}{(fa ? "📦 سرویس‌های من" : "📦 My services")} | `menu:services` | handlers.ts:1771 |
| keyboards.ts:414 | trialUnavailableKeyboard | {KEEP_ROW}{(fa ? "🔙 منوی اصلی" : "🔙 Main menu")} | `menu:home` | handlers.ts:1764 |
| keyboards.ts:414 | trialUnavailableKeyboard | 💬 پشتیبانی / 💬 Support | `menu:support` | handlers.ts:1826 |
| keyboards.ts:414 | trialUnavailableKeyboard | {KEEP_ROW}{(fa ? "🛒 خرید سرویس" : "🛒 Buy service")} | `menu:buy` | handlers.ts:1768 |
| keyboards.ts:426 | trialFailedKeyboard | {trialHome(fa)} | `menu:home` | handlers.ts:1764 |
| keyboards.ts:426 | trialFailedKeyboard | {trialBack(fa)} | `menu:home` | handlers.ts:1764 |
| keyboards.ts:426 | trialFailedKeyboard | 💬 پشتیبانی / 💬 Support | `menu:support` | handlers.ts:1826 |
| referrals.ts:79 | referralScreen | {KEEP_ROW}🔙 منوی اصلی | `menu:home` | handlers.ts:1764 |
| referrals.ts:79 | referralScreen | {KEEP_ROW}📤 ارسال لینک برای دوستان | `URL: https://t.me/share/url?url={encodeURIComponent(link)}` | — |
| referrals.ts:113 | referralList | {r.reward_status === "paid" ? "✅" : r.reward_status === "available" ? "🎁" : "⏳"} {name} · {jday(r.created_at)} | `{r.reward_status === "available" ? «referral:claim:{r.id}» : «ref:noop»}` | — |
| referrals.ts:118 | referralList | ◀️ قبلی | `ref:list:{page - 1}` | — |
| referrals.ts:119 | referralList | بعدی ▶️ | `ref:list:{page + 1}` | — |
| referrals.ts:121 | referralList | 🏠 منوی اصلی | `menu:home` | handlers.ts:1764 |
| referrals.ts:121 | referralList | ↩️ بازگشت | `menu:referrals` | handlers.ts:1802 |
| referrals.ts:149 | handleReferralCallback | {language === "fa" ? «🏠 منوی اصلی» : «🏠 Main menu»} | `menu:home` | handlers.ts:1764 |
| referrals.ts:149 | handleReferralCallback | {language === "fa" ? «🎁 دریافت پاداش» : «🎁 Claim reward»} | `{data}` | — |
| referrals.ts:202 | referralRewardKeyboard | {fa ? «🔙 منوی اصلی» : «🔙 Main menu»} | `menu:home` | handlers.ts:1764 |
| referrals.ts:202 | referralRewardKeyboard | {KEEP_ROW}{(fa ? "👛 کیف پول" : "👛 Wallet")} | `menu:wallet` | handlers.ts:1777 |
| referrals.ts:202 | referralRewardKeyboard | {fa ? «🛒 خرید سرویس» : «🛒 Buy service»} | `menu:buy` | handlers.ts:1768 |
| referrals.ts:202 | referralRewardKeyboard | {KEEP_ROW}{(fa ? "🎁 لینک دعوت من" : "🎁 My invite link")} | `menu:referrals` | handlers.ts:1802 |
| sched-admin.ts:387 | settingsScreen | 🔐 امنیت | `admin:sec` | admin.ts:8322 |
| sched-admin.ts:388 | settingsScreen | 💬 تنظیمات پشتیبانی | `admin:spc` | admin-permissions.ts:120 |
| sched-admin.ts:389 | settingsScreen | 👥 مدیران | `admin:am` | admin-management.ts:233 |
| sched-admin.ts:391 | settingsScreen | ↩️ بازگشت | `admin:home` | admin.ts:6549 |
| sched-admin.ts:392 | settingsScreen | 🏠 منوی اصلی | `admin:home` | admin.ts:6549 |
| sched-pure.ts:334 | userAlertKeyboard | {t.off} | `al:off:{serviceId}` | — |
| sched-pure.ts:334 | userAlertKeyboard | {t.usage} | `al:us:{serviceId}` | admin.ts:6606 |
| sched-pure.ts:334 | userAlertKeyboard | {t.renew} | `al:rn:{serviceId}` | — |
| sched-pure.ts:387 | trialEndMessage | 🏠 منوی اصلی | `menu:home` | handlers.ts:1764 |
| sched-pure.ts:387 | trialEndMessage | 🛒 خرید سرویس | `menu:buy` | handlers.ts:1768 |
| sched-pure.ts:400 | mutedMessage | {t.on} | `al:on:{serviceId}` | — |
| sched-pure.ts:426 | serverDownMessage | 🖥 صفحه‌ی سرور | `admin:srv:{sv.id}` | admin.ts:7150 |
| sched-pure.ts:426 | serverDownMessage | 🩺 بررسی سلامت | `admin:srvh` | admin.ts:7153 |
| sched-pure.ts:447 | serverUpMessage | 🖥 صفحه‌ی سرور | `admin:srv:{sv.id}` | admin.ts:7150 |
| sched-pure.ts:467 | overdueMessage | 🏠 منوی اصلی | `admin:home` | admin.ts:6549 |
| sched-pure.ts:467 | overdueMessage | ↩️ بازگشت | `admin:fin` | admin.ts:7519 |
| sched-pure.ts:467 | overdueMessage | 💳 پرداخت‌های در انتظار | `admin:fpay:pending:0` | admin.ts:7577 |
| server-settings.ts:195 | keyboard | {label} | `{data}` | — |
| server-settings.ts:202 | editButton | {SERVER_FIELDS[f].emoji} {f === "tls" ? "رمزنگاری" : f === "panel_username" ? "نام کاربری" : SERVER_FIELDS[f].title} | `admin:sse:{s.id}:{f}` | admin-permissions.ts:120 |
| server-settings.ts:239 | serverSettingsView | {s.enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} | `admin:srvtg:{s.id}` | admin.ts:7325 |
| server-settings.ts:242 | serverSettingsView | {KEEP_ROW}↩️ بازگشت | `admin:srv:{s.id}` | admin.ts:7150 |
| server-settings.ts:258 | serverSettingsView | 🗑 حذف سرور | `admin:srvdel:{s.id}` | admin.ts:7477 |
| server-settings.ts:278 | serverEditView | 🔁 تلاش دوباره | `admin:ssr:{s.id}:{f}` | admin-permissions.ts:120 |
| server-settings.ts:279 | serverEditView | 🔁 تلاش دوباره | `admin:ssok:{s.id}:{f}` | admin-permissions.ts:120 |
| server-settings.ts:280 | serverEditView | 🌐 همان دامنه پنل | `admin:ssd:{s.id}:{f}` | admin-permissions.ts:120 |
| server-settings.ts:282 | serverEditView | ❌ خیر | `admin:sst:{s.id}:{f}:0` | admin-permissions.ts:120 |
| server-settings.ts:282 | serverEditView | ✅ بله | `admin:sst:{s.id}:{f}:1` | admin-permissions.ts:120 |
| server-settings.ts:283 | serverEditView | ❌ انصراف | `admin:ssx:{s.id}:{f}` | admin-permissions.ts:120 |
| server-settings.ts:467 | accept | ✅ بله، ذخیره شود | `admin:ssok:{s.id}:{st.field}` | admin-permissions.ts:120 |
| server-settings.ts:468 | accept | ❌ خیر | `admin:ssx:{s.id}:{st.field}` | admin-permissions.ts:120 |
| server-settings.ts:508 | serverSettingsCallback | ↩️ بازگشت | `admin:srvl` | admin.ts:7147 |
| server-settings.ts:594 | serverSettingsText | ↩️ بازگشت | `admin:srvl` | admin.ts:7147 |
| support-contact.ts:94 | supportContactKeyboard | {KEEP_ROW}{L(language, "👨‍💻 ارتباط با پشتیبانی", "👨‍💻 Contact support")} | `URL: {supportUrl(username)}` | — |
| support-contact.ts:98 | supportContactKeyboard | {KEEP_ROW}{L(language, "🔙 منوی اصلی", "🔙 Main menu")} | `menu:home` | handlers.ts:1764 |
| support-contact.ts:125 | supportUnavailableKeyboard | {KEEP_ROW}{L(language, "🔙 منوی اصلی", "🔙 Main menu")} | `menu:home` | handlers.ts:1764 |
| support-contact.ts:149 | supportSettingsKeyboard | ↩️ بازگشت | `admin:set` | admin-permissions.ts:120 |
| support-contact.ts:149 | supportSettingsKeyboard | {KEEP_ROW}🏠 منوی اصلی | `admin:home` | admin.ts:6549 |
| support-contact.ts:149 | supportSettingsKeyboard | {KEEP_ROW}{(c.enabled ? "⚪ غیرفعال کردن" : "🟢 فعال کردن")} | `admin:spctg` | admin-permissions.ts:120 |
| support-contact.ts:149 | supportSettingsKeyboard | {KEEP_ROW}✏️ تغییر آیدی پشتیبانی | `admin:spcedit` | admin-permissions.ts:120 |
| support-contact.ts:164 | supportEditCancelKeyboard | ❌ انصراف | `admin:spc` | admin-permissions.ts:120 |
| support-contact.ts:174 | supportSavedKeyboard | ↩️ بازگشت | `admin:spc` | admin-permissions.ts:120 |
| support-contact.ts:174 | supportSavedKeyboard | {KEEP_ROW}💬 تست لینک | `URL: {supportUrl(username)}` | — |
| support.ts:82 | supportNav | {L(language, "🏠 منوی اصلی", "🏠 Main menu")} | `menu:home` | handlers.ts:1764 |
| support.ts:82 | supportNav | {L(language, "↩️ بازگشت", "↩️ Back")} | `{back}` | — |
| support.ts:87 | supportCancel | {L(language, "❌ انصراف", "❌ Cancel")} | `menu:support` | handlers.ts:1826 |
| support.ts:89 | supportSavedKeyboard | {L(language, "🏠 منوی اصلی", "🏠 Main menu")} | `menu:home` | handlers.ts:1764 |
| support.ts:89 | supportSavedKeyboard | {L(language, "📋 درخواست‌های من", "📋 My requests")} | `menu:tickets` | handlers.ts:1851 |
| support.ts:249 | supportListKeyboard | {supportStatus(ticket.status, language)[0]} {supportType(ticket.subject, language).slice(0, 40)} · {relativeTime(ticket.createdAt, language)} | `ticket:view:{ticket.id}` | handlers.ts:2504 |
| support.ts:256 | supportListKeyboard | {L(language, "💬 ثبت درخواست", "💬 Submit a request")} | `menu:support` | handlers.ts:1826 |
| support.ts:258 | supportListKeyboard | {L(language, "◀️ قبلی", "◀️ Previous")} | `ticket:list:{page.page - 1}` | handlers.ts:2504 |
| support.ts:260 | supportListKeyboard | {L(language, "بعدی ▶️", "Next ▶️")} | `ticket:list:{page.page + 1}` | handlers.ts:2504 |
| support.ts:295 | supportDetailKeyboard | {L(language, "✉️ ارسال پیام", "✉️ Send message")} | `ticket:followup:{ticket.id}` | handlers.ts:2504 |
| support.ts:300 | supportDetailKeyboard | {L(language, "✅ مشکل حل شد", "✅ Problem solved")} | `ticket:resolve:{ticket.id}` | handlers.ts:2504 |
| support.ts:322 | supportReplyKeyboard | {L(language, "🏠 منوی اصلی", "🏠 Main menu")} | `menu:home` | handlers.ts:1764 |
| support.ts:322 | supportReplyKeyboard | {L(language, "✅ مشکل حل شد", "✅ Problem solved")} | `ticket:resolve:{id}` | handlers.ts:2504 |
| support.ts:322 | supportReplyKeyboard | {L(language, "✉️ پاسخ", "✉️ Reply")} | `ticket:followup:{id}` | handlers.ts:2504 |
| thank-you.ts:62 | thankYouKeyboard | 📦 سرویس من | `menu:services` | handlers.ts:1771 |
| thank-you.ts:62 | thankYouKeyboard | 💬 پشتیبانی | `menu:support` | handlers.ts:1826 |
| thank-you.ts:62 | thankYouKeyboard | 🎁 دعوت دوستان | `menu:referrals` | handlers.ts:1802 |
| usage.ts:170 | usagePage | {t.bHome} | `menu:home` | handlers.ts:1764 |
| usage.ts:170 | usagePage | {t.bBack} | `service:view:{id}` | handlers.ts:2638 |
| usage.ts:170 | usagePage | {t.bBuy} | `menu:buy` | handlers.ts:1768 |
| usage.ts:170 | usagePage | {t.bRenew} | `service:renew:{id}` | handlers.ts:2638 |
| usage.ts:205 | usagePage | {t.bHome} | `menu:home` | handlers.ts:1764 |
| usage.ts:205 | usagePage | {t.bBack} | `service:view:{id}` | handlers.ts:2638 |
| usage.ts:205 | usagePage | {t.bRefresh} | `service:refresh:{id}` | handlers.ts:2638 |
| usage.ts:205 | usagePage | {t.bConfig} | `service:config:{id}` | handlers.ts:2638 |
| usage.ts:205 | usagePage | {t.bRenew} | `service:renew:{id}` | handlers.ts:2638 |
| usage.ts:213 | usagePage | {t.bHome} | `menu:home` | handlers.ts:1764 |
| usage.ts:213 | usagePage | {t.bBack} | `service:view:{id}` | handlers.ts:2638 |
| usage.ts:213 | usagePage | {t.bRefresh} | `service:refresh:{id}` | handlers.ts:2638 |
| usage.ts:213 | usagePage | {t.bRenew} | `service:renew:{id}` | handlers.ts:2638 |
| usage.ts:213 | usagePage | {t.bQr} | `service:qr:{id}` | handlers.ts:2638 |
| usage.ts:213 | usagePage | {t.bConfig} | `service:config:{id}` | handlers.ts:2638 |
| usage.ts:240 | usageErrorPage | {t.bHome} | `menu:home` | handlers.ts:1764 |
| usage.ts:240 | usageErrorPage | {t.bBack} | `service:view:{serviceId}` | handlers.ts:2638 |
| usage.ts:240 | usageErrorPage | {t.bSupport} | `menu:support` | handlers.ts:1826 |
| usage.ts:240 | usageErrorPage | {t.bRetry} | `service:refresh:{serviceId}` | handlers.ts:2638 |

Labels shown as `{t.key}` / `{messages[language].key}` resolve to the messages.ts key of the same name (Section 3).

## 6. Shared/Common Messages

messages.ts keys used from several handlers or used for errors/cancellation. Every trigger location is listed.

#### adminManagement
**File:** `src/lib/bot/messages.ts` (fa line 7, en line 359)
**Used in:** `src/lib/bot/admin-management.ts → mutate()`, `src/lib/bot/admin-management.ts → draftSections()`, `src/lib/bot/admin-management.ts → main()`, `src/lib/bot/admin-management.ts → list()`, `src/lib/bot/admin-management.ts → detail()`, `src/lib/bot/admin-management.ts → sections()`, `src/lib/bot/admin-management.ts → handleAdminsCallback()`, `src/lib/bot/admin-management.ts → handleAdminsInput()`, `src/lib/bot/admin-permissions.ts → requireAdmin()`, `src/lib/bot/admin-ui.ts → adminNav()`, `src/lib/bot/admin-ui.ts → adminRelative()`, `src/lib/bot/admin-ui.ts → editAdmin()`, `src/lib/bot/admin.ts → adminLabelTarget()`, `src/lib/bot/admin.ts → consoleText()`

**Persian:**
```
{{ denied: "⛔ دسترسی به این بخش مجاز نیست.", back: "↩️ بازگشت", home: "🏠 منوی اصلی", cancel: "❌ لغو", save: "✅ ذخیره", confirm: "✅ تأیید", today: "امروز", yesterday: "دیروز", upToDate: "اطلاعات به‌روز است", saved: "ذخیره شد ✅", notFound: "پیدا نشد.", prev: "◀️ قبلی", next: "بعدی ▶️", menu: "👥 مدیران", title: "<b>👥 مدیران</b>", owners: "مالک", admins: "مدیر", active: "فعال", mainTip: "مدیران را اضافه و مدیریت کنید.", list: "📋 فهرست مدیران", listTitle: "<b>📋 فهرست مدیران</b>", listTip: "برای جزئیات، یک مدیر را انتخاب کنید.", add: "➕ افزودن مدیر", addTitle: "<b>➕ افزودن مدیر</b>", addPrompt: "شناسه‌ی عددی یا نام کاربری مدیر جدید را بفرستید، یا یک پیام از او فوروارد کنید.", addTip: "مدیر جدید باید ربات را استارت کرده باشد.", confirmNew: "<b>➕ تأیید افزودن مدیر</b>", choose: "انتخاب کنید", levelTip: "سطح دسترسی بعداً قابل تغییر است.", userMissing: "کاربر پیدا نشد. او باید ابتدا ربات را استارت کند.", duplicate: "این کاربر از قبل مدیر است.", notificationFailed: "مدیر ذخیره شد؛ ارسال اطلاع‌رسانی ناموفق بود.", levels: "🔐 سطح دسترسی", levelsTitle: "<b>🔐 سطح دسترسی</b>", owner: "مالک", full: "مدیر کامل", limited: "مدیر محدود", fullButton: "🛡 کامل", limitedButton: "🎯 محدود", ownerDescription: "همه‌ی بخش‌ها و مدیریت مدیران", fullDescription: "همه‌ی بخش‌ها به‌جز مدیران", limitedDescription: "فقط بخش‌های انتخاب‌شده", ownerTip: "مالک قابل حذف یا تغییر نیست.", name: "نام", id: "شناسه", username: "نام کاربری", level: "سطح", added: "تاریخ افزودن", lastActive: "آخرین فعالیت", status: "وضعیت", disabled: "غیرفعال", detailTip: "غیرفعال‌سازی موقتی و قابل بازگشت است.", changeLevel: "🔐 تغییر سطح", disable: "⏸ غیرفعال‌سازی", enable: "▶️ فعال‌سازی", remove: "🗑 حذف مدیر", sections: "🎯 بخش‌های مجاز", limitedPicker: "🎯 بخش‌های مجاز مدیر محدود", sectionsTitle: "<b>🎯 بخش‌های مجاز</b>", sectionsTip: "برای تغییر، روی هر بخش بزنید.", noSections: "هیچ بخشی انتخاب نشده است.", users: "کاربران", services: "سرویس‌ها", support: "پشتیبانی", finance: "مالی و پرداخت", alerts: "هشدار مصرف", settings: "تنظیمات ربات", removeTitle: "<b>🗑 حذف مدیر</b>", removePrompt: "آیا از حذف «{name}» مطمئن هستید؟", removeTip: "این کار قابل بازگشت نیست.", removeYes: "✅ بله، حذف شود", log: "📜 گزارش فعالیت", logTitle: "<b>📜 گزارش فعالیت</b>", logTip: "آخرین ۱۰ فعالیت نمایش داده می‌شود.", empty: "هنوز فعالیتی ثبت نشده است.", notify_add: "👋 شما به‌عنوان مدیر اضافه شدید.", notify_remove: "دسترسی مدیریت شما حذف شد.", notify_disable: "دسترسی مدیریت شما غیرفعال شد.", notify_enable: "دسترسی مدیریت شما فعال شد.", notify_level_change: "سطح دسترسی مدیریت شما تغییر کرد.", action_add: "افزودن مدیر", action_remove: "حذف مدیر", action_disable: "غیرفعال‌سازی", action_enable: "فعال‌سازی", action_level_change: "تغییر سطح", action_sections_change: "تغییر بخش‌ها", action_activity: "فعالیت مدیر", invalid: "⚠️ ورودی نامعتبر است.", entryTitle: "<b>🛡 پنل مدیریت</b>", entryTip: "بخش موردنظر خود را انتخاب کنید.", }}
```

**English:**
```
{{ denied: "⛔ Access to this section is denied.", back: "↩️ Back", home: "🏠 Main Menu", cancel: "❌ Cancel", save: "✅ Save", confirm: "✅ Confirm", today: "Today", yesterday: "Yesterday", upToDate: "Already up to date", saved: "Saved ✅", notFound: "Not found.", prev: "◀️ Previous", next: "Next ▶️", menu: "👥 Admins", title: "<b>👥 Admins</b>", owners: "Owner", admins: "Admins", active: "Active", mainTip: "Add and manage your admins.", list: "📋 Admin List", listTitle: "<b>📋 Admin List</b>", listTip: "Select an admin for details.", add: "➕ Add Admin", addTitle: "<b>➕ Add Admin</b>", addPrompt: "Send the new admin’s numeric ID or username, or forward a message from them.", addTip: "The new admin must have started the bot.", confirmNew: "<b>➕ Confirm New Admin</b>", choose: "Choose one", levelTip: "The level can be changed later.", userMissing: "User not found. They must start the bot first.", duplicate: "This user is already an admin.", notificationFailed: "Admin saved; notification delivery failed.", levels: "🔐 Access Levels", levelsTitle: "<b>🔐 Access Levels</b>", owner: "Owner", full: "Full admin", limited: "Limited admin", fullButton: "🛡 Full", limitedButton: "🎯 Limited", ownerDescription: "All sections and admin management", fullDescription: "All sections except Admins", limitedDescription: "Selected sections only", ownerTip: "The owner cannot be removed or changed.", name: "Name", id: "ID", username: "Username", level: "Level", added: "Added", lastActive: "Last active", status: "Status", disabled: "Disabled", detailTip: "Disabling is temporary and reversible.", changeLevel: "🔐 Change Level", disable: "⏸ Disable", enable: "▶️ Enable", remove: "🗑 Remove Admin", sections: "🎯 Allowed Sections", limitedPicker: "🎯 Limited Admin Sections", sectionsTitle: "<b>🎯 Allowed Sections</b>", sectionsTip: "Tap a section to toggle it.", noSections: "No sections selected.", users: "Users", services: "Services", support: "Support", finance: "Finance & Payments", alerts: "Usage Alerts", settings: "Bot Settings", removeTitle: "<b>🗑 Remove Admin</b>", removePrompt: 'Are you sure you want to remove "{name}"?', removeTip: "This cannot be undone.", removeYes: "✅ Yes, Remove", log: "📜 Activity Log", logTitle: "<b>📜 Activity Log</b>", logTip: "The last 10 activities are shown.", empty: "No activity yet.", notify_add: "👋 You have been added as an admin.", notify_remove: "Your admin access has been removed.", notify_disable: "Your admin access has been disabled.", notify_enable: "Your admin access has been enabled.", notify_level_change: "Your admin access level has changed.", action_add: "Added admin", action_remove: "Removed admin", action_disable: "Disabled", action_enable: "Enabled", action_level_change: "Changed level", action_sections_change: "Changed sections", action_activity: "Admin activity", invalid: "⚠️ Invalid input.", entryTitle: "<b>🛡 Admin Panel</b>", entryTip: "Select the section you want to open.", }}
```

#### trialAlreadyUsed
**File:** `src/lib/bot/messages.ts` (fa line 160, en line 509)
**Used in:** `src/lib/bot/handlers.ts → trialEligibility()`, `src/lib/bot/handlers.ts → claimTrial()`, `src/lib/bot/handlers.ts → registerBotHandlers()`

**Persian:**
```
⚠️ شما قبلاً از تست رایگان استفاده کرده‌اید.

🛒 برای استفاده از خدمات، می‌توانید یکی از سرویس‌های اصلی را خریداری کنید.
```

**English:**
```
⚠️ You have already used the free trial.

🛒 To use our services, you can buy one of the main plans.
```

#### trialServerUnavailable
**File:** `src/lib/bot/messages.ts` (fa line 164, en line 513)
**Used in:** `src/lib/bot/handlers.ts → trialEligibility()`, `src/lib/bot/handlers.ts → claimTrial()`

**Persian:**
```
⚠️ <b>تست رایگان در دسترس نیست</b>

در حال حاضر امکان دریافت تست رایگان وجود ندارد.

💡 می‌توانید مستقیم سرویس بخرید یا از پشتیبانی بپرسید.
```

**English:**
```
⚠️ The trial server is unavailable

💡 Please try again shortly or contact support.
```

#### trialCreateFailed
**File:** `src/lib/bot/messages.ts` (fa line 166, en line 515)
**Used in:** `src/lib/bot/handlers.ts → claimTrial()`

**Persian:**
```
⚠️ <b>ساخت تست انجام نشد</b>

الان نمی‌توانیم سرویس آزمایشی را بسازیم.

💡 لطفاً با پشتیبانی تماس بگیرید.
```

**English:**
```
⚠️ <b>Trial could not be created</b>

We cannot create the trial service right now.

💡 Please contact support.
```

#### genericError
**File:** `src/lib/bot/messages.ts` (fa line 351, en line 692)
**Used in:** `src/lib/bot/handlers.ts → showRenewalReview()`, `src/lib/bot/handlers.ts → handlePurchaseCallback()`, `src/lib/bot/handlers.ts → handleRenewalCallback()`, `src/lib/bot/handlers.ts → handleAdmin()`, `src/lib/bot/handlers.ts → registerBotHandlers()`, `src/lib/bot/referrals.ts → handleReferralCallback()`

**Persian:**
```
⚠️ انجام عملیات ناموفق بود.

لطفاً دوباره تلاش کنید. اگر مشکل ادامه داشت، با پشتیبانی تماس بگیرید.
```

**English:**
```
⚠️ The operation failed.

Please try again. Contact support if the issue continues.
```

#### expiredDraft
**File:** `src/lib/bot/messages.ts` (fa line 353, en line 694)
**Used in:** `src/lib/bot/handlers.ts → activeDraft()`, `src/lib/bot/handlers.ts → showRenewalReview()`, `src/lib/bot/handlers.ts → handleDiscountCallback()`, `src/lib/bot/handlers.ts → handleDiscountText()`, `src/lib/bot/handlers.ts → handleCustomVolumeText()`, `src/lib/bot/handlers.ts → handleRenewalCallback()`, `src/lib/bot/handlers.ts → registerBotHandlers()`

**Persian:**
```
⏳ این سفارش منقضی شده است. لطفاً از ابتدا شروع کنید.
```

**English:**
```
⏳ This order has expired. Please start again.
```

### Inline strings reused in several functions

```
💡 {tip}
```
**Used in:** `src/lib/bot/admin-ui.ts → adminPage()`, `src/lib/bot/forced.ts → FM()`, `src/lib/bot/support.ts → supportMessage()`

```
↩️ بازگشت
```
**Used in:** `src/lib/bot/admin-ui.ts → BACK_LABEL()`, `src/lib/bot/admin.ts → BACK()`, `src/lib/bot/admin.ts → actionsKb()`, `src/lib/bot/admin.ts → SRV_BACK_TO_LIST()`, `src/lib/bot/admin.ts → DC_CANCELLED()`, `src/lib/bot/admin.ts → DC_TO_LIST()`, `src/lib/bot/admin.ts → discountStats()`, `src/lib/bot/admin.ts → dcSaved()`, `src/lib/bot/admin.ts → discountRoute()`, `src/lib/bot/admin.ts → route()`, `src/lib/bot/admin.ts → handleAdminText()`, `src/lib/bot/card-payments.ts → unavailable()`, `src/lib/bot/dashboard.ts → BACK()`, `src/lib/bot/forced.ts → NAV()`, `src/lib/bot/forced.ts → home()`, `src/lib/bot/forced.ts → toggleGlobal()`, `src/lib/bot/forced.ts → channelPage()`, `src/lib/bot/forced.ts → startAdd()`, `src/lib/bot/forced.ts → resolveAndAdd()`, `src/lib/bot/forced.ts → forcedAdminRoute()`, `src/lib/bot/keyboards.ts → serviceKeyboard()`, `src/lib/bot/keyboards.ts → supportKeyboard()`, `src/lib/bot/keyboards.ts → trialBack()`, `src/lib/bot/referrals.ts → referralList()`, `src/lib/bot/sched-admin.ts → BACK()`, `src/lib/bot/sched-admin.ts → settingsScreen()`, `src/lib/bot/sched-pure.ts → overdueMessage()`, `src/lib/bot/server-settings.ts → serverSettingsCallback()`, `src/lib/bot/server-settings.ts → serverSettingsText()`, `src/lib/bot/support-contact.ts → supportSettingsKeyboard()`, `src/lib/bot/support-contact.ts → supportSavedKeyboard()`, `src/lib/bot/support.ts → supportNav()`, `src/lib/bot/usage.ts → STR()`

```
🏠 منوی اصلی
```
**Used in:** `src/lib/bot/admin-ui.ts → HOME_LABEL()`, `src/lib/bot/admin.ts → HOME()`, `src/lib/bot/admin.ts → userHomeKb()`, `src/lib/bot/card-payments.ts → receivedKeyboard()`, `src/lib/bot/card-payments.ts → unavailable()`, `src/lib/bot/card-payments.ts → createPayment()`, `src/lib/bot/commands.ts → publicCommands()`, `src/lib/bot/dashboard.ts → HOME()`, `src/lib/bot/forced.ts → NAV()`, `src/lib/bot/forced.ts → home()`, `src/lib/bot/forced.ts → toggleGlobal()`, `src/lib/bot/forced.ts → channelPage()`, `src/lib/bot/forced.ts → forcedAdminText()`, `src/lib/bot/forced.ts → forcedAdminRoute()`, `src/lib/bot/handlers.ts → membershipPassed()`, `src/lib/bot/keyboards.ts → purchaseSuccessKeyboard()`, `src/lib/bot/keyboards.ts → supportKeyboard()`, `src/lib/bot/keyboards.ts → trialHome()`, `src/lib/bot/referrals.ts → referralList()`, `src/lib/bot/referrals.ts → handleReferralCallback()`, `src/lib/bot/sched-admin.ts → settingsScreen()`, `src/lib/bot/sched-pure.ts → trialEndMessage()`, `src/lib/bot/sched-pure.ts → overdueMessage()`, `src/lib/bot/support-contact.ts → supportSettingsKeyboard()`, `src/lib/bot/support.ts → supportNav()`, `src/lib/bot/support.ts → supportSavedKeyboard()`, `src/lib/bot/support.ts → supportReplyKeyboard()`, `src/lib/bot/usage.ts → STR()`

```
{emoji} {label}: {value}
```
**Used in:** `src/lib/bot/admin-ui.ts → row()`, `src/lib/bot/admin.ts → RL()`, `src/lib/bot/dashboard.ts → row()`

```
ندارد
```
**Used in:** `src/lib/bot/admin-user-screens.ts → usernameOf()`, `src/lib/bot/admin.ts → userWallet()`, `src/lib/bot/admin.ts → dcCap()`, `src/lib/bot/dashboard.ts → financeScreen()`

```
👤 پروفایل کاربر
```
**Used in:** `src/lib/bot/admin-user-screens.ts → adminUserProfileText()`, `src/lib/bot/admin.ts → walletReceiptKb()`, `src/lib/bot/admin.ts → txListKb()`, `src/lib/bot/admin.ts → ticketKb()`

```
نام کاربری
```
**Used in:** `src/lib/bot/admin-user-screens.ts → adminUserProfileText()`, `src/lib/bot/admin.ts → USER_SEARCH()`, `src/lib/bot/admin.ts → SRV_STEP_DEF()`, `src/lib/bot/server-settings.ts → serverSettingsView()`

```
مسدود
```
**Used in:** `src/lib/bot/admin-user-screens.ts → adminUserProfileText()`, `src/lib/bot/admin.ts → usersHome()`, `src/lib/bot/admin.ts → userActions()`, `src/lib/bot/admin.ts → route()`, `src/lib/bot/handlers.ts → home()`

```
فعال
```
**Used in:** `src/lib/bot/admin-user-screens.ts → adminUserProfileText()`, `src/lib/bot/admin.ts → SVC()`, `src/lib/bot/admin.ts → usersHome()`, `src/lib/bot/admin.ts → userActions()`, `src/lib/bot/admin.ts → servicesHome()`, `src/lib/bot/admin.ts → xOverview()`, `src/lib/bot/admin.ts → payConfig()`, `src/lib/bot/admin.ts → cardDetail()`, `src/lib/bot/admin.ts → thankYouHome()`, `src/lib/bot/admin.ts → statusLabel()`, `src/lib/bot/admin.ts → referralsHome()`, `src/lib/bot/admin.ts → referralConfig()`, `src/lib/bot/admin.ts → row()`, `src/lib/bot/admin.ts → route()`, `src/lib/bot/dashboard.ts → servicesScreen()`, `src/lib/bot/forced.ts → status()`, `src/lib/bot/forced.ts → list()`, `src/lib/bot/forced.ts → insertChannel()`, `src/lib/bot/handlers.ts → serviceStatus()`, `src/lib/bot/handlers.ts → home()`, `src/lib/bot/handlers.ts → handleAdmin()`, `src/lib/bot/usage.ts → STR()`

```
🚫 مسدود کردن
```
**Used in:** `src/lib/bot/admin-user-screens.ts → adminUserProfileKb()`, `src/lib/bot/admin.ts → userActKb()`

```
➕ افزایش موجودی
```
**Used in:** `src/lib/bot/admin-user-screens.ts → adminUserProfileKb()`, `src/lib/bot/admin.ts → walletKb()`, `src/lib/bot/handlers.ts → handlePurchaseCallback()`, `src/lib/bot/handlers.ts → handleRenewalCallback()`, `src/lib/bot/keyboards.ts → walletKeyboard()`

```
📦 سرویس‌های کاربر
```
**Used in:** `src/lib/bot/admin-user-screens.ts → adminUserProfileKb()`, `src/lib/bot/admin.ts → userServices()`

```
🧾 تراکنش‌های کاربر
```
**Used in:** `src/lib/bot/admin-user-screens.ts → adminUserProfileKb()`, `src/lib/bot/admin.ts → txFiltered()`, `src/lib/bot/admin.ts → route()`, `src/lib/bot/admin.ts → handleAdminText()`

```
✉️ ارسال پیام
```
**Used in:** `src/lib/bot/admin-user-screens.ts → adminUserProfileKb()`, `src/lib/bot/admin.ts → userActKb()`, `src/lib/bot/support.ts → supportDetailKeyboard()`

```
🔙 مدیریت کاربران
```
**Used in:** `src/lib/bot/admin-user-screens.ts → adminUserProfileKb()`, `src/lib/bot/admin-user-screens.ts → balanceDoneKb()`

```
شناسه کاربر
```
**Used in:** `src/lib/bot/admin-user-screens.ts → balancePromptText()`, `src/lib/bot/admin-user-screens.ts → balanceDoneText()`

```
موجودی فعلی
```
**Used in:** `src/lib/bot/admin-user-screens.ts → balancePromptText()`, `src/lib/bot/admin-user-screens.ts → balanceNoticeText()`, `src/lib/bot/admin.ts → userWallet()`, `src/lib/bot/card-payments.ts → amountText()`, `src/lib/bot/card-payments.ts → methodText()`

```
مبلغ کسرشده
```
**Used in:** `src/lib/bot/admin-user-screens.ts → balanceDoneText()`, `src/lib/bot/admin-user-screens.ts → balanceNoticeText()`

```
موجودی جدید
```
**Used in:** `src/lib/bot/admin-user-screens.ts → balanceDoneText()`, `src/lib/bot/admin.ts → route()`

```
مبلغ واریزی
```
**Used in:** `src/lib/bot/admin-user-screens.ts → balanceNoticeText()`, `src/lib/bot/card-payments.ts → receivedText()`

```
🛒 خرید سرویس
```
**Used in:** `src/lib/bot/admin-user-screens.ts → balanceNoticeKb()`, `src/lib/bot/card-payments.ts → userApprovedKb()`, `src/lib/bot/commands.ts → publicCommands()`, `src/lib/bot/keyboards.ts → trialSuccessKeyboard()`, `src/lib/bot/keyboards.ts → trialUnavailableKeyboard()`, `src/lib/bot/referrals.ts → referralRewardKeyboard()`, `src/lib/bot/sched-pure.ts → trialEndMessage()`

```
👛 کیف پول
```
**Used in:** `src/lib/bot/admin-user-screens.ts → balanceNoticeKb()`, `src/lib/bot/card-payments.ts → receivedKeyboard()`, `src/lib/bot/referrals.ts → referralRewardKeyboard()`

```
💬 پشتیبانی
```
**Used in:** `src/lib/bot/admin-user-screens.ts → balanceNoticeKb()`, `src/lib/bot/admin.ts → MAIN()`, `src/lib/bot/card-payments.ts → userRejectedKb()`, `src/lib/bot/card-payments.ts → unavailable()`, `src/lib/bot/card-payments.ts → createPayment()`, `src/lib/bot/keyboards.ts → menuActionFromLabel()`, `src/lib/bot/thank-you.ts → thankYouKeyboard()`, `src/lib/bot/usage.ts → STR()`

```
{fa(v)} تومان
```
**Used in:** `src/lib/bot/admin.ts → money()`, `src/lib/bot/admin.ts → dcValueText()`, `src/lib/bot/admin.ts → dcMinText()`, `src/lib/bot/dashboard.ts → money()`

```
❌ انصراف
```
**Used in:** `src/lib/bot/admin.ts → CANCEL()`, `src/lib/bot/admin.ts → SRV_CANCEL()`, `src/lib/bot/admin.ts → approveConfirm()`, `src/lib/bot/admin.ts → cardRoute()`, `src/lib/bot/admin.ts → DC_CANCEL()`, `src/lib/bot/admin.ts → dcFieldPrompt()`, `src/lib/bot/admin.ts → discountRoute()`, `src/lib/bot/admin.ts → route()`, `src/lib/bot/admin.ts → handleAdminText()`, `src/lib/bot/card-payments.ts → methodKeyboard()`, `src/lib/bot/card-payments.ts → cardKeyboard()`, `src/lib/bot/card-payments.ts → askReceipt()`, `src/lib/bot/forced.ts → CANCEL()`, `src/lib/bot/forced.ts → forcedAdminRoute()`, `src/lib/bot/keyboards.ts → quit()`, `src/lib/bot/sched-admin.ts → thresholdInputView()`, `src/lib/bot/server-settings.ts → serverEditView()`, `src/lib/bot/support-contact.ts → supportEditCancelKeyboard()`, `src/lib/bot/support.ts → supportCancel()`

```
🔄 بروزرسانی
```
**Used in:** `src/lib/bot/admin.ts → REFRESH()`, `src/lib/bot/admin.ts → route()`, `src/lib/bot/sched-admin.ts → reportView()`

```
{emoji} {label}: {typeof value === "number" ? fa(value) : value}
```
**Used in:** `src/lib/bot/admin.ts → R()`, `src/lib/bot/forced.ts → L()`

```
◀️ قبلی
```
**Used in:** `src/lib/bot/admin.ts → pagerRow()`, `src/lib/bot/admin.ts → txListKb()`, `src/lib/bot/admin.ts → discountList()`, `src/lib/bot/dashboard.ts → byServerScreen()`, `src/lib/bot/forced.ts → list()`, `src/lib/bot/referrals.ts → referralList()`, `src/lib/bot/support.ts → supportListKeyboard()`

```
{base}:{page - 1}
```
**Used in:** `src/lib/bot/admin.ts → pagerRow()`, `src/lib/bot/admin.ts → finPager()`, `src/lib/bot/admin.ts → paymentsListKb()`

```
بعدی ▶️
```
**Used in:** `src/lib/bot/admin.ts → pagerRow()`, `src/lib/bot/admin.ts → txListKb()`, `src/lib/bot/admin.ts → discountList()`, `src/lib/bot/dashboard.ts → byServerScreen()`, `src/lib/bot/forced.ts → list()`, `src/lib/bot/referrals.ts → referralList()`, `src/lib/bot/support.ts → supportListKeyboard()`

```
{base}:{page + 1}
```
**Used in:** `src/lib/bot/admin.ts → pagerRow()`, `src/lib/bot/admin.ts → finPager()`, `src/lib/bot/admin.ts → paymentsListKb()`

```
تعداد کل
```
**Used in:** `src/lib/bot/admin.ts → countRows()`, `src/lib/bot/admin.ts → route()`, `src/lib/bot/forced.ts → list()`, `src/lib/bot/referrals.ts → referralList()`

```
صفحه
```
**Used in:** `src/lib/bot/admin.ts → countRows()`, `src/lib/bot/admin.ts → txList()`, `src/lib/bot/admin.ts → refundList()`, `src/lib/bot/admin.ts → txFiltered()`, `src/lib/bot/admin.ts → paymentsListText()`, `src/lib/bot/admin.ts → auditPage()`, `src/lib/bot/admin.ts → route()`, `src/lib/bot/referrals.ts → referralList()`

```
📦 سرویس‌ها
```
**Used in:** `src/lib/bot/admin.ts → MAIN()`, `src/lib/bot/admin.ts → serverKb()`

```
💰 مالی
```
**Used in:** `src/lib/bot/admin.ts → MAIN()`, `src/lib/bot/admin.ts → financeSummaryText()`

```
🎯 تشویقی
```
**Used in:** `src/lib/bot/admin.ts → MAIN()`, `src/lib/bot/admin.ts → growthText()`

```
📣 اطلاع‌رسانی
```
**Used in:** `src/lib/bot/admin.ts → MAIN()`, `src/lib/bot/admin.ts → commsText()`

```
🚪 خروج از پنل
```
**Used in:** `src/lib/bot/admin.ts → LOGOUT()`, `src/lib/bot/admin.ts → route()`

```
🎟 تخفیف‌ها
```
**Used in:** `src/lib/bot/admin.ts → RELOCATED_LABELS()`, `src/lib/bot/admin.ts → discountHome()`, `src/lib/bot/admin.ts → growthHome()`

```
🧪 تست رایگان
```
**Used in:** `src/lib/bot/admin.ts → RELOCATED_LABELS()`, `src/lib/bot/admin.ts → growthHome()`, `src/lib/bot/commands.ts → publicCommands()`

```
🎉 پیام تشکر بعد از خرید
```
**Used in:** `src/lib/bot/admin.ts → RELOCATED_LABELS()`, `src/lib/bot/admin.ts → thankYouHome()`

```
📌 عضویت اجباری
```
**Used in:** `src/lib/bot/admin.ts → RELOCATED_LABELS()`, `src/lib/bot/admin.ts → commsHome()`, `src/lib/bot/forced.ts → home()`, `src/lib/bot/forced.ts → toggleGlobal()`, `src/lib/bot/forced.ts → forcedAdminText()`, `src/lib/bot/forced.ts → forcedAdminRoute()`

```
👥 مدیران
```
**Used in:** `src/lib/bot/admin.ts → RELOCATED_LABELS()`, `src/lib/bot/sched-admin.ts → settingsScreen()`

```
🔍 جستجو
```
**Used in:** `src/lib/bot/admin.ts → RELOCATED_LABELS()`, `src/lib/bot/admin.ts → transactionsHomeKb()`

```
{u.firstName}{u.lastName ? " " + u.lastName : ""}
```
**Used in:** `src/lib/bot/admin.ts → fullName()`, `src/lib/bot/admin.ts → usersList()`, `src/lib/bot/admin.ts → handleAdminText()`

```
منقضی
```
**Used in:** `src/lib/bot/admin.ts → SVC()`, `src/lib/bot/admin.ts → PAY()`, `src/lib/bot/admin.ts → servicesHome()`, `src/lib/bot/admin.ts → PAY_LIST_STATUS()`, `src/lib/bot/admin.ts → route()`, `src/lib/bot/card-payments.ts → STATUS_FA()`, `src/lib/bot/dashboard.ts → servicesScreen()`, `src/lib/bot/handlers.ts → serviceStatus()`, `src/lib/bot/usage.ts → STR()`

```
در حال پردازش
```
**Used in:** `src/lib/bot/admin.ts → SVC()`, `src/lib/bot/admin.ts → servicesHome()`, `src/lib/bot/admin.ts → ordersHome()`, `src/lib/bot/admin.ts → orderDetailText()`, `src/lib/bot/dashboard.ts → servicesScreen()`

```
ناموفق
```
**Used in:** `src/lib/bot/admin.ts → SVC()`, `src/lib/bot/admin.ts → PAY()`, `src/lib/bot/admin.ts → ordersHome()`, `src/lib/bot/admin.ts → orderDetailText()`, `src/lib/bot/admin.ts → broadcastHome()`, `src/lib/bot/admin.ts → route()`, `src/lib/bot/dashboard.ts → servicesScreen()`, `src/lib/bot/dashboard.ts → serverProgress()`, `src/lib/bot/handlers.ts → serviceStatus()`

```
متوقف
```
**Used in:** `src/lib/bot/admin.ts → SVC()`, `src/lib/bot/admin.ts → orderDetailText()`

```
در حال بررسی
```
**Used in:** `src/lib/bot/admin.ts → TK()`, `src/lib/bot/handlers.ts → serviceStatus()`, `src/lib/bot/support.ts → STATUS()`

```
منتظر کاربر
```
**Used in:** `src/lib/bot/admin.ts → TK()`, `src/lib/bot/support.ts → STATUS()`

```
حل‌شده
```
**Used in:** `src/lib/bot/admin.ts → TK()`, `src/lib/bot/support.ts → STATUS()`

```
بسته
```
**Used in:** `src/lib/bot/admin.ts → TK()`, `src/lib/bot/handlers.ts → serviceStatus()`, `src/lib/bot/support.ts → STATUS()`

```
خرید سرویس
```
**Used in:** `src/lib/bot/admin.ts → TXT()`, `src/lib/bot/handlers.ts → transactionType()`

```
تمدید سرویس
```
**Used in:** `src/lib/bot/admin.ts → TXT()`, `src/lib/bot/handlers.ts → transactionType()`

```
بازگشت وجه
```
**Used in:** `src/lib/bot/admin.ts → TXT()`, `src/lib/bot/handlers.ts → transactionType()`

```
پاداش دعوت
```
**Used in:** `src/lib/bot/admin.ts → TXT()`, `src/lib/bot/handlers.ts → transactionType()`

```
در انتظار
```
**Used in:** `src/lib/bot/admin.ts → PAY()`, `src/lib/bot/admin.ts → PAY_LIST_STATUS()`, `src/lib/bot/admin.ts → paymentsListText()`, `src/lib/bot/handlers.ts → serviceStatus()`

```
پرداخت‌شده
```
**Used in:** `src/lib/bot/admin.ts → PAY()`, `src/lib/bot/admin.ts → ordersHome()`

```
متصل
```
**Used in:** `src/lib/bot/admin.ts → srvState()`, `src/lib/bot/admin.ts → serversHome()`, `src/lib/bot/admin.ts → route()`

```
🔎 جستجوی کاربر
```
**Used in:** `src/lib/bot/admin.ts → usersHome()`, `src/lib/bot/admin.ts → USER_SEARCH()`

```
🟢 کاربران فعال
```
**Used in:** `src/lib/bot/admin.ts → usersHome()`, `src/lib/bot/admin.ts → usersList()`

```
⚪ کاربران مسدود
```
**Used in:** `src/lib/bot/admin.ts → usersHome()`, `src/lib/bot/admin.ts → usersList()`

```
🆕 کاربران جدید
```
**Used in:** `src/lib/bot/admin.ts → usersHome()`, `src/lib/bot/admin.ts → usersList()`

```
یکی از مشخصات زیر را ارسال کنید.
```
**Used in:** `src/lib/bot/admin.ts → USER_SEARCH()`, `src/lib/bot/admin.ts → SERVICE_SEARCH()`

```
برای مشاهده پروفایل روی نام کاربر بزنید.
```
**Used in:** `src/lib/bot/admin.ts → usersList()`, `src/lib/bot/admin.ts → route()`, `src/lib/bot/admin.ts → handleAdminText()`

```
وضعیت
```
**Used in:** `src/lib/bot/admin.ts → userActions()`, `src/lib/bot/admin.ts → serviceDetailText()`, `src/lib/bot/admin.ts → serviceOperationsText()`, `src/lib/bot/admin.ts → transactionsCsv()`, `src/lib/bot/admin.ts → paymentDetail()`, `src/lib/bot/admin.ts → payConfig()`, `src/lib/bot/admin.ts → cardDetail()`, `src/lib/bot/admin.ts → thankYouHome()`, `src/lib/bot/admin.ts → referralConfig()`, `src/lib/bot/admin.ts → route()`, `src/lib/bot/card-payments.ts → receivedText()`, `src/lib/bot/forced.ts → status()`, `src/lib/bot/forced.ts → home()`, `src/lib/bot/forced.ts → insertChannel()`, `src/lib/bot/sched-admin.ts → mainView()`, `src/lib/bot/usage.ts → STR()`

```
فارسی
```
**Used in:** `src/lib/bot/admin.ts → userActions()`, `src/lib/bot/admin.ts → route()`, `src/lib/bot/handlers.ts → handleMenu()`

```
برای مشاهده جزئیات روی هر مورد بزنید.
```
**Used in:** `src/lib/bot/admin.ts → userServices()`, `src/lib/bot/admin.ts → txList()`, `src/lib/bot/admin.ts → handleAdminText()`

```
خرید
```
**Used in:** `src/lib/bot/admin.ts → TX_SHORT()`, `src/lib/bot/support.ts → TYPES()`

```
تمدید
```
**Used in:** `src/lib/bot/admin.ts → TX_SHORT()`, `src/lib/bot/dashboard.ts → reportScreen()`

```
فهرست همه‌ی تراکنش‌های مالی کاربران.
```
**Used in:** `src/lib/bot/admin.ts → txList()`, `src/lib/bot/admin.ts → route()`

```
🧾 جزئیات تراکنش
```
**Used in:** `src/lib/bot/admin.ts → txDetail()`, `src/lib/bot/admin.ts → handleAdminText()`

```
شناسه
```
**Used in:** `src/lib/bot/admin.ts → txDetail()`, `src/lib/bot/admin.ts → serviceDetailText()`, `src/lib/bot/admin.ts → serviceOperationsText()`, `src/lib/bot/admin.ts → serviceUsageText()`, `src/lib/bot/admin.ts → transactionsCsv()`, `src/lib/bot/admin.ts → orderDetailText()`, `src/lib/bot/admin.ts → route()`, `src/lib/bot/admin.ts → handleAdminText()`

```
کاربر
```
**Used in:** `src/lib/bot/admin.ts → txDetail()`, `src/lib/bot/admin.ts → serviceDetailText()`, `src/lib/bot/admin.ts → serviceOperationsText()`, `src/lib/bot/admin.ts → paymentDetail()`, `src/lib/bot/admin.ts → approveConfirm()`, `src/lib/bot/admin.ts → approvePayment()`, `src/lib/bot/admin.ts → rejectPayment()`, `src/lib/bot/admin.ts → cardRoute()`, `src/lib/bot/admin.ts → cardText()`, `src/lib/bot/admin.ts → orderDetailText()`, `src/lib/bot/admin.ts → notifyAdminsNewTicket()`, `src/lib/bot/admin.ts → route()`

```
تاریخ
```
**Used in:** `src/lib/bot/admin.ts → txDetail()`, `src/lib/bot/admin.ts → transactionsCsv()`

```
مبلغ
```
**Used in:** `src/lib/bot/admin.ts → txDetail()`, `src/lib/bot/admin.ts → paymentDetail()`, `src/lib/bot/admin.ts → approveConfirm()`, `src/lib/bot/admin.ts → approvePayment()`, `src/lib/bot/admin.ts → rejectPayment()`, `src/lib/bot/admin.ts → cardRoute()`, `src/lib/bot/admin.ts → cardText()`, `src/lib/bot/admin.ts → orderDetailText()`, `src/lib/bot/admin.ts → route()`, `src/lib/bot/card-payments.ts → cardText()`, `src/lib/bot/card-payments.ts → receiptText()`

```
👤 اطلاعات کاربر
```
**Used in:** `src/lib/bot/admin.ts → txDetail()`, `src/lib/bot/admin.ts → serviceKb()`

```
🔎 جستجوی سرویس
```
**Used in:** `src/lib/bot/admin.ts → servicesHome()`, `src/lib/bot/admin.ts → SERVICE_SEARCH()`

```
🟢 فعال
```
**Used in:** `src/lib/bot/admin.ts → servicesHome()`, `src/lib/bot/admin.ts → dcStatus()`, `src/lib/bot/admin.ts → DC_FILTER()`, `src/lib/bot/admin.ts → discountList()`, `src/lib/bot/dashboard.ts → healthScreen()`, `src/lib/bot/dashboard.ts → servicesScreen()`, `src/lib/bot/sched-admin.ts → STATUS_LABEL()`

```
⌛ منقضی
```
**Used in:** `src/lib/bot/admin.ts → servicesHome()`, `src/lib/bot/dashboard.ts → servicesScreen()`

```
🟡 در حال پردازش
```
**Used in:** `src/lib/bot/admin.ts → servicesHome()`, `src/lib/bot/admin.ts → ordersHome()`, `src/lib/bot/dashboard.ts → servicesScreen()`

```
ایمیل کلاینت
```
**Used in:** `src/lib/bot/admin.ts → SERVICE_SEARCH()`, `src/lib/bot/admin.ts → route()`

```
برای مشاهده جزئیات روی هر سرویس بزنید.
```
**Used in:** `src/lib/bot/admin.ts → servicesList()`, `src/lib/bot/admin.ts → handleAdminText()`

```
🔗 وضعیت 3X-UI
```
**Used in:** `src/lib/bot/admin.ts → serviceKb()`, `src/lib/bot/admin.ts → route()`

```
🔄 همگام‌سازی
```
**Used in:** `src/lib/bot/admin.ts → serviceKb()`, `src/lib/bot/admin.ts → serversHome()`, `src/lib/bot/admin.ts → xOverview()`, `src/lib/bot/admin.ts → route()`

```
⚙️ عملیات سرویس
```
**Used in:** `src/lib/bot/admin.ts → serviceKb()`, `src/lib/bot/admin.ts → serviceOperationsText()`

```
📦 جزئیات سرویس
```
**Used in:** `src/lib/bot/admin.ts → serviceDetailText()`, `src/lib/bot/admin.ts → orderDetail()`

```
#{s.userId}
```
**Used in:** `src/lib/bot/admin.ts → serviceDetailText()`, `src/lib/bot/admin.ts → serviceOperationsText()`, `src/lib/bot/admin.ts → orderDetailText()`

```
سرور
```
**Used in:** `src/lib/bot/admin.ts → serviceDetailText()`, `src/lib/bot/admin.ts → orderDetailText()`

```
{esc(srv.flag)} {esc(srv.name)}
```
**Used in:** `src/lib/bot/admin.ts → serviceDetailText()`, `src/lib/bot/admin.ts → orderDetailText()`

```
حجم کل
```
**Used in:** `src/lib/bot/admin.ts → serviceDetailText()`, `src/lib/bot/admin.ts → serviceUsageText()`

```
مصرف‌شده
```
**Used in:** `src/lib/bot/admin.ts → serviceDetailText()`, `src/lib/bot/admin.ts → serviceUsageText()`

```
باقی‌مانده
```
**Used in:** `src/lib/bot/admin.ts → serviceDetailText()`, `src/lib/bot/admin.ts → serviceUsageText()`

```
شروع
```
**Used in:** `src/lib/bot/admin.ts → serviceDetailText()`, `src/lib/bot/admin.ts → serviceOperationsText()`, `src/lib/bot/commands.ts → publicCommands()`, `src/lib/bot/dashboard.ts → customStep2()`

```
پایان
```
**Used in:** `src/lib/bot/admin.ts → serviceDetailText()`, `src/lib/bot/admin.ts → serviceUsageText()`

```
انقضا
```
**Used in:** `src/lib/bot/admin.ts → serviceOperationsText()`, `src/lib/bot/admin.ts → DC_QUICK_FIELDS()`, `src/lib/bot/admin.ts → DC_FIELD_LABEL()`

```
❌ اتصال برقرار نشد
```
**Used in:** `src/lib/bot/admin.ts → connFail()`, `src/lib/bot/admin.ts → route()`

```
{KEEP_ROW}↩️ بازگشت
```
**Used in:** `src/lib/bot/admin.ts → actionsKb()`, `src/lib/bot/server-settings.ts → serverSettingsView()`

```
♻️ تمدید سرویس
```
**Used in:** `src/lib/bot/admin.ts → actionsKb()`, `src/lib/bot/admin.ts → route()`, `src/lib/bot/usage.ts → STR()`

```
نیازمند بررسی
```
**Used in:** `src/lib/bot/admin.ts → serversHome()`, `src/lib/bot/admin.ts → securityHome()`

```
همه سرورها متصل هستند.
```
**Used in:** `src/lib/bot/admin.ts → serversHome()`, `src/lib/bot/admin.ts → route()`

```
🖥️ لیست سرورها
```
**Used in:** `src/lib/bot/admin.ts → serversHome()`, `src/lib/bot/admin.ts → serversList()`

```
➕ افزودن سرور
```
**Used in:** `src/lib/bot/admin.ts → serversHome()`, `src/lib/bot/admin.ts → srvWizardRoute()`

```
🩺 سلامت سرورها
```
**Used in:** `src/lib/bot/admin.ts → serversHome()`, `src/lib/bot/admin.ts → route()`

```
غیرفعال
```
**Used in:** `src/lib/bot/admin.ts → serversList()`, `src/lib/bot/admin.ts → xOverview()`, `src/lib/bot/admin.ts → payConfig()`, `src/lib/bot/admin.ts → cardDetail()`, `src/lib/bot/admin.ts → thankYouHome()`, `src/lib/bot/admin.ts → statusLabel()`, `src/lib/bot/admin.ts → referralsHome()`, `src/lib/bot/admin.ts → referralConfig()`, `src/lib/bot/admin.ts → row()`, `src/lib/bot/forced.ts → status()`, `src/lib/bot/forced.ts → home()`, `src/lib/bot/forced.ts → list()`, `src/lib/bot/handlers.ts → handleAdmin()`

```
هنوز سروری ثبت نشده است.
```
**Used in:** `src/lib/bot/admin.ts → serversList()`, `src/lib/bot/admin.ts → trialServerPick()`, `src/lib/bot/admin.ts → route()`, `src/lib/bot/handlers.ts → handleAdmin()`

```
سرورهای قطع را بررسی کنید.
```
**Used in:** `src/lib/bot/admin.ts → serversList()`, `src/lib/bot/admin.ts → route()`

```
🟢 سالم
```
**Used in:** `src/lib/bot/admin.ts → serverDetailView()`, `src/lib/bot/dashboard.ts → healthScreen()`

```
⏳ در حال دریافت اطلاعات از 3X-UI
```
**Used in:** `src/lib/bot/admin.ts → xOverview()`, `src/lib/bot/admin.ts → route()`

```
سرور {esc(s.name)}
```
**Used in:** `src/lib/bot/admin.ts → xOverview()`, `src/lib/bot/admin.ts → route()`

```
📡 Inbounds
```
**Used in:** `src/lib/bot/admin.ts → xOverview()`, `src/lib/bot/admin.ts → route()`

```
👤 Clients
```
**Used in:** `src/lib/bot/admin.ts → xOverview()`, `src/lib/bot/admin.ts → route()`

```
📶 Traffic
```
**Used in:** `src/lib/bot/admin.ts → xOverview()`, `src/lib/bot/admin.ts → route()`

```
مجموع
```
**Used in:** `src/lib/bot/admin.ts → xOverview()`, `src/lib/bot/admin.ts → route()`

```
نام سرور
```
**Used in:** `src/lib/bot/admin.ts → SRV_STEP_DEF()`, `src/lib/bot/server-settings.ts → SERVER_FIELDS()`

```
لوکیشن
```
**Used in:** `src/lib/bot/admin.ts → SRV_STEP_DEF()`, `src/lib/bot/server-settings.ts → SERVER_FIELDS()`

```
پرچم
```
**Used in:** `src/lib/bot/admin.ts → SRV_STEP_DEF()`, `src/lib/bot/server-settings.ts → SERVER_FIELDS()`

```
مثال: 🇩🇪
```
**Used in:** `src/lib/bot/admin.ts → SRV_STEP_DEF()`, `src/lib/bot/server-settings.ts → SERVER_FIELDS()`

```
آدرس پنل
```
**Used in:** `src/lib/bot/admin.ts → SRV_STEP_DEF()`, `src/lib/bot/server-settings.ts → SERVER_FIELDS()`

```
نام کاربری پنل
```
**Used in:** `src/lib/bot/admin.ts → SRV_STEP_DEF()`, `src/lib/bot/server-settings.ts → SERVER_FIELDS()`

```
رمز پنل
```
**Used in:** `src/lib/bot/admin.ts → SRV_STEP_DEF()`, `src/lib/bot/server-settings.ts → SERVER_FIELDS()`

```
رمز رمزگذاری می‌شود و پیام شما بلافاصله پاک خواهد شد.
```
**Used in:** `src/lib/bot/admin.ts → SRV_STEP_DEF()`, `src/lib/bot/server-settings.ts → SERVER_FIELDS()`

```
دامنه اشتراک
```
**Used in:** `src/lib/bot/admin.ts → SRV_STEP_DEF()`, `src/lib/bot/server-settings.ts → SERVER_FIELDS()`

```
شماره ورودی
```
**Used in:** `src/lib/bot/admin.ts → SRV_STEP_DEF()`, `src/lib/bot/server-settings.ts → SERVER_FIELDS()`

```
قیمت
```
**Used in:** `src/lib/bot/admin.ts → SRV_STEP_DEF()`, `src/lib/bot/server-settings.ts → SERVER_FIELDS()`

```
🖥 نام سرور: {esc(d.name)}
```
**Used in:** `src/lib/bot/admin.ts → srvStepView()`, `src/lib/bot/admin.ts → srvConfirmView()`

```
⬅️ قبلی
```
**Used in:** `src/lib/bot/admin.ts → srvStepView()`, `src/lib/bot/admin.ts → finPager()`, `src/lib/bot/admin.ts → paymentsListKb()`, `src/lib/bot/admin.ts → ticketsList()`, `src/lib/bot/admin.ts → DC_PREV()`

```
🌐 همان دامنه پنل
```
**Used in:** `src/lib/bot/admin.ts → srvStepView()`, `src/lib/bot/server-settings.ts → serverEditView()`

```
✏️ ویرایش
```
**Used in:** `src/lib/bot/admin.ts → srvConfirmView()`, `src/lib/bot/admin.ts → cardDetail()`, `src/lib/bot/admin.ts → dcConfirmView()`, `src/lib/bot/admin.ts → discountDetailKb()`

```
⚠️ مقدار خالی است.
```
**Used in:** `src/lib/bot/admin.ts → srvAccept()`, `src/lib/bot/server-settings.ts → validateServerEdit()`

```
⚠️ ایموجی پرچم بفرستید.
```
**Used in:** `src/lib/bot/admin.ts → srvAccept()`, `src/lib/bot/server-settings.ts → validateServerEdit()`

```
⚠️ آدرس باید با http یا https شروع شود.
```
**Used in:** `src/lib/bot/admin.ts → srvAccept()`, `src/lib/bot/server-settings.ts → validateServerEdit()`

```
⚠️ آدرس پنل نامعتبر است.
```
**Used in:** `src/lib/bot/admin.ts → srvAccept()`, `src/lib/bot/server-settings.ts → validateServerEdit()`

```
⚠️ دامنه معتبر بفرستید.
```
**Used in:** `src/lib/bot/admin.ts → srvAccept()`, `src/lib/bot/server-settings.ts → validateServerEdit()`

```
⚠️ فقط عدد بفرستید.
```
**Used in:** `src/lib/bot/admin.ts → srvAccept()`, `src/lib/bot/server-settings.ts → validateServerEdit()`

```
ℹ️ از دکمه‌های زیر پیام استفاده کنید.
```
**Used in:** `src/lib/bot/admin.ts → srvWizardText()`, `src/lib/bot/admin.ts → DC_WARN()`

```
🔁 تلاش دوباره
```
**Used in:** `src/lib/bot/admin.ts → srvSave()`, `src/lib/bot/admin.ts → discountRoute()`, `src/lib/bot/server-settings.ts → serverEditView()`

```
⏳ در حال تست اتصال
```
**Used in:** `src/lib/bot/admin.ts → srvSave()`, `src/lib/bot/admin.ts → route()`

```
⚠️ حساب مدیر پیدا نشد
```
**Used in:** `src/lib/bot/admin.ts → srvWizardRoute()`, `src/lib/bot/admin.ts → no()`, `src/lib/bot/admin.ts → ask()`

```
ابتدا /start را ارسال کنید.
```
**Used in:** `src/lib/bot/admin.ts → srvWizardRoute()`, `src/lib/bot/admin.ts → no()`, `src/lib/bot/admin.ts → ask()`

```
❌ عملیات لغو شد.
```
**Used in:** `src/lib/bot/admin.ts → srvWizardRoute()`, `src/lib/bot/admin.ts → DC_CANCELLED()`

```
فروش امروز
```
**Used in:** `src/lib/bot/admin.ts → financeSummaryText()`, `src/lib/bot/dashboard.ts → dashboardScreen()`, `src/lib/bot/dashboard.ts → financeScreen()`

```
پرداخت در انتظار
```
**Used in:** `src/lib/bot/admin.ts → financeSummaryText()`, `src/lib/bot/dashboard.ts → dashboardScreen()`, `src/lib/bot/dashboard.ts → financeScreen()`

```
مجموع کیف پول‌ها
```
**Used in:** `src/lib/bot/admin.ts → financeSummaryText()`, `src/lib/bot/dashboard.ts → financeScreen()`

```
بازگشت وجه این ماه
```
**Used in:** `src/lib/bot/admin.ts → financeSummaryText()`, `src/lib/bot/dashboard.ts → financeScreen()`

```
🧾 تراکنش‌ها
```
**Used in:** `src/lib/bot/admin.ts → financeKb()`, `src/lib/bot/admin.ts → transactionsSummaryText()`, `src/lib/bot/admin.ts → txFiltered()`, `src/lib/bot/admin.ts → route()`, `src/lib/bot/dashboard.ts → financeScreen()`

```
بعدی ➡️
```
**Used in:** `src/lib/bot/admin.ts → finPager()`, `src/lib/bot/admin.ts → paymentsListKb()`

```
تعداد
```
**Used in:** `src/lib/bot/admin.ts → pendingListText()`, `src/lib/bot/admin.ts → exportTransactions()`, `src/lib/bot/admin.ts → cardsList()`, `src/lib/bot/admin.ts → handleAdminText()`

```
امروز
```
**Used in:** `src/lib/bot/admin.ts → transactionsSummaryText()`, `src/lib/bot/admin.ts → REPORT_RANGES()`

```
این ماه
```
**Used in:** `src/lib/bot/admin.ts → transactionsSummaryText()`, `src/lib/bot/admin.ts → REPORT_RANGES()`

```
{KEEP_ROW}📅 امروز
```
**Used in:** `src/lib/bot/admin.ts → transactionsHomeKb()`, `src/lib/bot/admin.ts → revenueReport()`

```
🎯 بازه دلخواه
```
**Used in:** `src/lib/bot/admin.ts → transactionsHomeKb()`, `src/lib/bot/admin.ts → TX_CUSTOM_PROMPT()`

```
{fa(page + 1)} از {fa(pages(total))}
```
**Used in:** `src/lib/bot/admin.ts → txFiltered()`, `src/lib/bot/admin.ts → paymentsListText()`, `src/lib/bot/admin.ts → auditPage()`

```
مثال: ۱۴۰۵/۰۹/۰۱ و در خط بعد ۱۴۰۵/۰۹/۱۲
```
**Used in:** `src/lib/bot/admin.ts → TX_CUSTOM_PROMPT()`, `src/lib/bot/admin.ts → handleAdminText()`

```
دیروز
```
**Used in:** `src/lib/bot/admin.ts → REPORT_RANGES()`, `src/lib/bot/dashboard.ts → REPORT_META()`

```
۷ روز
```
**Used in:** `src/lib/bot/admin.ts → REPORT_RANGES()`, `src/lib/bot/admin.ts → dcStepView()`, `src/lib/bot/admin.ts → dcFieldPrompt()`, `src/lib/bot/admin.ts → route()`

```
📊 گزارش درآمد
```
**Used in:** `src/lib/bot/admin.ts → revenueReportText()`, `src/lib/bot/admin.ts → revenueReport()`

```
بازه‌ی گزارش را انتخاب کنید.
```
**Used in:** `src/lib/bot/admin.ts → revenueReport()`, `src/lib/bot/dashboard.ts → REPORTS_MENU()`

```
مدت تمدید
```
**Used in:** `src/lib/bot/admin.ts → renewalNoticeText()`, `src/lib/bot/admin.ts → route()`

```
{fa(days)} روز
```
**Used in:** `src/lib/bot/admin.ts → renewalNoticeText()`, `src/lib/bot/admin.ts → handleAdminText()`

```
پایان جدید
```
**Used in:** `src/lib/bot/admin.ts → renewalNoticeText()`, `src/lib/bot/admin.ts → route()`

```
🔙 بازگشت
```
**Used in:** `src/lib/bot/admin.ts → renewalNoticeKb()`, `src/lib/bot/card-payments.ts → rejectReasonKb()`, `src/lib/bot/card-payments.ts → rejectCustomKb()`, `src/lib/bot/card-payments.ts → amountKeyboard()`, `src/lib/bot/card-payments.ts → restartKeyboard()`, `src/lib/bot/keyboards.ts → appsKeyboard()`

```
تأییدشده
```
**Used in:** `src/lib/bot/admin.ts → PAY_LIST_STATUS()`, `src/lib/bot/admin.ts → paymentsListText()`

```
ردشده
```
**Used in:** `src/lib/bot/admin.ts → PAY_LIST_STATUS()`, `src/lib/bot/admin.ts → paymentsListText()`

```
در انتظار رسید
```
**Used in:** `src/lib/bot/admin.ts → PAY_LIST_STATUS()`, `src/lib/bot/card-payments.ts → STATUS_FA()`

```
🧾 جزئیات پرداخت
```
**Used in:** `src/lib/bot/admin.ts → alreadyHandled()`, `src/lib/bot/admin.ts → paymentDetail()`

```
ℹ️ پرداخت پیدا نشد
```
**Used in:** `src/lib/bot/admin.ts → paymentDetail()`, `src/lib/bot/admin.ts → approveConfirm()`

```
این پرداخت وجود ندارد.
```
**Used in:** `src/lib/bot/admin.ts → paymentDetail()`, `src/lib/bot/admin.ts → approveConfirm()`

```
شناسهٔ پرداخت را بررسی کنید.
```
**Used in:** `src/lib/bot/admin.ts → paymentDetail()`, `src/lib/bot/admin.ts → approveConfirm()`

```
پرداخت
```
**Used in:** `src/lib/bot/admin.ts → paymentDetail()`, `src/lib/bot/admin.ts → cardRoute()`, `src/lib/bot/admin.ts → orderDetailText()`, `src/lib/bot/support.ts → TYPES()`

```
دلیل
```
**Used in:** `src/lib/bot/admin.ts → paymentDetail()`, `src/lib/bot/admin.ts → rejectPayment()`, `src/lib/bot/admin.ts → cardRoute()`, `src/lib/bot/admin.ts → cardText()`

```
❌ رد
```
**Used in:** `src/lib/bot/admin.ts → paymentDetail()`, `src/lib/bot/card-payments.ts → adminAlertKeyboard()`

```
لطفاً جزئیات را بررسی و تأیید کنید.
```
**Used in:** `src/lib/bot/admin.ts → approveConfirm()`, `src/lib/bot/admin.ts → route()`

```
کد پیگیری
```
**Used in:** `src/lib/bot/admin.ts → approveConfirm()`, `src/lib/bot/card-payments.ts → cardText()`, `src/lib/bot/card-payments.ts → receiptText()`, `src/lib/bot/card-payments.ts → receivedText()`, `src/lib/bot/card-payments.ts → askReceipt()`

```
زمان
```
**Used in:** `src/lib/bot/admin.ts → approvePayment()`, `src/lib/bot/admin.ts → route()`

```
{KEEP_ROW}👤 پروفایل کاربر
```
**Used in:** `src/lib/bot/admin.ts → approvePayment()`, `src/lib/bot/admin.ts → rejectPayment()`

```
صادرات
```
**Used in:** `src/lib/bot/admin.ts → BANKS()`, `src/lib/bot/admin.ts → bankKb()`

```
پاسارگاد
```
**Used in:** `src/lib/bot/admin.ts → BANKS()`, `src/lib/bot/admin.ts → bankKb()`

```
سامان
```
**Used in:** `src/lib/bot/admin.ts → BANKS()`, `src/lib/bot/admin.ts → bankKb()`

```
سایر
```
**Used in:** `src/lib/bot/admin.ts → BANKS()`, `src/lib/bot/admin.ts → bankKb()`

```
➕ ثبت کارت
```
**Used in:** `src/lib/bot/admin.ts → payConfig()`, `src/lib/bot/admin.ts → cardRoute()`, `src/lib/bot/admin.ts → handleAdminText()`

```
شماره کارت
```
**Used in:** `src/lib/bot/admin.ts → payConfig()`, `src/lib/bot/admin.ts → cardDetail()`, `src/lib/bot/admin.ts → cardConfirmText()`, `src/lib/bot/card-payments.ts → cardText()`

```
صاحب کارت
```
**Used in:** `src/lib/bot/admin.ts → payConfig()`, `src/lib/bot/admin.ts → cardDetail()`, `src/lib/bot/admin.ts → cardConfirmText()`, `src/lib/bot/admin.ts → cardRoute()`

```
حداقل سفارش
```
**Used in:** `src/lib/bot/admin.ts → payConfig()`, `src/lib/bot/admin.ts → DC_QUICK_FIELDS()`, `src/lib/bot/admin.ts → DC_FIELD_LABEL()`

```
مهلت پرداخت
```
**Used in:** `src/lib/bot/admin.ts → payConfig()`, `src/lib/bot/card-payments.ts → cardText()`

```
⚪ غیرفعال کردن
```
**Used in:** `src/lib/bot/admin.ts → payConfig()`, `src/lib/bot/admin.ts → cardDetail()`, `src/lib/bot/admin.ts → trialHome()`, `src/lib/bot/admin.ts → discountDetailKb()`, `src/lib/bot/admin.ts → thankYouHome()`, `src/lib/bot/admin.ts → referralConfig()`, `src/lib/bot/forced.ts → home()`, `src/lib/bot/forced.ts → channelPage()`, `src/lib/bot/server-settings.ts → serverSettingsView()`, `src/lib/bot/support-contact.ts → supportSettingsKeyboard()`

```
🟢 فعال کردن
```
**Used in:** `src/lib/bot/admin.ts → payConfig()`, `src/lib/bot/admin.ts → cardDetail()`, `src/lib/bot/admin.ts → trialHome()`, `src/lib/bot/admin.ts → discountDetailKb()`, `src/lib/bot/admin.ts → thankYouHome()`, `src/lib/bot/admin.ts → referralConfig()`, `src/lib/bot/forced.ts → home()`, `src/lib/bot/forced.ts → channelPage()`, `src/lib/bot/server-settings.ts → serverSettingsView()`, `src/lib/bot/support-contact.ts → supportSettingsKeyboard()`

```
⏳ مهلت پرداخت
```
**Used in:** `src/lib/bot/admin.ts → payConfig()`, `src/lib/bot/admin.ts → cardRoute()`

```
بانک
```
**Used in:** `src/lib/bot/admin.ts → cardConfirmText()`, `src/lib/bot/admin.ts → cardRoute()`, `src/lib/bot/card-payments.ts → cardText()`

```
⚠️ تأیید رد پرداخت
```
**Used in:** `src/lib/bot/admin.ts → cardRoute()`, `src/lib/bot/admin.ts → cardText()`

```
پرداخت زیر رد شود؟ دلیل برای کاربر ارسال می‌شود.
```
**Used in:** `src/lib/bot/admin.ts → cardRoute()`, `src/lib/bot/admin.ts → cardText()`

```
پس از تأیید، این دلیل برای کاربر ارسال می‌شود.
```
**Used in:** `src/lib/bot/admin.ts → cardRoute()`, `src/lib/bot/admin.ts → cardText()`

```
❌ بله، رد کن
```
**Used in:** `src/lib/bot/admin.ts → cardRoute()`, `src/lib/bot/admin.ts → cardText()`

```
↩️ انصراف
```
**Used in:** `src/lib/bot/admin.ts → cardRoute()`, `src/lib/bot/admin.ts → cardText()`

```
⚪ تأیید غیرفعال‌سازی
```
**Used in:** `src/lib/bot/admin.ts → cardRoute()`, `src/lib/bot/admin.ts → discountRoute()`, `src/lib/bot/admin.ts → route()`, `src/lib/bot/forced.ts → forcedAdminRoute()`

```
🗑️ تأیید حذف
```
**Used in:** `src/lib/bot/admin.ts → cardRoute()`, `src/lib/bot/admin.ts → route()`

```
⌛ زمان عملیات تمام شد
```
**Used in:** `src/lib/bot/admin.ts → cardRoute()`, `src/lib/bot/admin.ts → handleAdminText()`

```
دوباره از ثبت کارت شروع کنید.
```
**Used in:** `src/lib/bot/admin.ts → cardRoute()`, `src/lib/bot/admin.ts → handleAdminText()`

```
از دکمهٔ «➕ ثبت کارت» دوباره شروع کنید.
```
**Used in:** `src/lib/bot/admin.ts → cardRoute()`, `src/lib/bot/admin.ts → handleAdminText()`

```
✅ ذخیره
```
**Used in:** `src/lib/bot/admin.ts → cardRoute()`, `src/lib/bot/admin.ts → cardText()`

```
✅ کارت ذخیره شد
```
**Used in:** `src/lib/bot/admin.ts → cardRoute()`, `src/lib/bot/admin.ts → cardText()`

```
تکمیل‌شده
```
**Used in:** `src/lib/bot/admin.ts → ordersHome()`, `src/lib/bot/admin.ts → orderDetailText()`

```
📋 همه سفارش‌ها
```
**Used in:** `src/lib/bot/admin.ts → ordersHome()`, `src/lib/bot/admin.ts → ORDER_TITLE()`

```
ℹ️ سفارش پیدا نشد
```
**Used in:** `src/lib/bot/admin.ts → orderDetail()`, `src/lib/bot/admin.ts → route()`

```
سفارش مورد نظر در سیستم وجود ندارد.
```
**Used in:** `src/lib/bot/admin.ts → orderDetail()`, `src/lib/bot/admin.ts → route()`

```
ثبت نشده
```
**Used in:** `src/lib/bot/admin.ts → orderDetailText()`, `src/lib/bot/server-settings.ts → valueView()`

```
سفارش
```
**Used in:** `src/lib/bot/admin.ts → orderDetailText()`, `src/lib/bot/admin.ts → route()`

```
🎫 مشاهده درخواست
```
**Used in:** `src/lib/bot/admin.ts → notifyAdminsNewTicket()`, `src/lib/bot/admin.ts → handleAdminText()`

```
نامحدود
```
**Used in:** `src/lib/bot/admin.ts → dcLimit()`, `src/lib/bot/admin.ts → dcPerUser()`, `src/lib/bot/usage.ts → STR()`

```
{fa(v)} بار
```
**Used in:** `src/lib/bot/admin.ts → dcPerUser()`, `src/lib/bot/admin.ts → dcUsesText()`

```
⚪ غیرفعال
```
**Used in:** `src/lib/bot/admin.ts → dcStatus()`, `src/lib/bot/admin.ts → DC_FILTER()`, `src/lib/bot/admin.ts → discountList()`

```
درصد باید عددی بین ۱ تا ۱۰۰ باشه.
```
**Used in:** `src/lib/bot/admin.ts → DC_ERR()`, `src/lib/bot/admin.ts → DC_QUICK_REASON()`

```
عدد رو انگلیسی یا فارسی بفرست، بدون حرف و فاصله.
```
**Used in:** `src/lib/bot/admin.ts → DC_ERR()`, `src/lib/bot/admin.ts → dcFieldPrompt()`

```
مثال درست: 1405/08/15
```
**Used in:** `src/lib/bot/admin.ts → DC_ERR()`, `src/lib/bot/admin.ts → dcFieldPrompt()`

```
♾️ نامحدود
```
**Used in:** `src/lib/bot/admin.ts → dcUsesText()`, `src/lib/bot/admin.ts → dcStepView()`

```
♾️ بدون انقضا
```
**Used in:** `src/lib/bot/admin.ts → dcDaysText()`, `src/lib/bot/admin.ts → dcStepView()`

```
♾️ بدون حداقل
```
**Used in:** `src/lib/bot/admin.ts → dcMinText()`, `src/lib/bot/admin.ts → dcStepView()`

```
۳۰ روز
```
**Used in:** `src/lib/bot/admin.ts → dcStepView()`, `src/lib/bot/admin.ts → dcFieldPrompt()`, `src/lib/bot/admin.ts → route()`

```
مقدار
```
**Used in:** `src/lib/bot/admin.ts → DC_QUICK_FIELDS()`, `src/lib/bot/admin.ts → DC_FIELD_LABEL()`

```
ظرفیت
```
**Used in:** `src/lib/bot/admin.ts → DC_QUICK_FIELDS()`, `src/lib/bot/admin.ts → DC_FIELD_LABEL()`

```
❌ خطا در ثبت
```
**Used in:** `src/lib/bot/admin.ts → dcQuickErrorText()`, `src/lib/bot/admin.ts → discountRoute()`

```
➕ ساخت کد جدید
```
**Used in:** `src/lib/bot/admin.ts → discountHome()`, `src/lib/bot/admin.ts → gone()`, `src/lib/bot/admin.ts → discountText()`

```
📋 لیست کدها
```
**Used in:** `src/lib/bot/admin.ts → discountHome()`, `src/lib/bot/admin.ts → dcCreatedView()`, `src/lib/bot/admin.ts → discountRoute()`

```
🗑 حذف
```
**Used in:** `src/lib/bot/admin.ts → discountDetailKb()`, `src/lib/bot/forced.ts → channelPage()`, `src/lib/bot/handlers.ts → handleAdmin()`

```
استفاده‌های قبلی تغییری نمی‌کنن.
```
**Used in:** `src/lib/bot/admin.ts → dcFieldPrompt()`, `src/lib/bot/admin.ts → dcSaved()`

```
ℹ️ عملیات تکراری
```
**Used in:** `src/lib/bot/admin.ts → discountRoute()`, `src/lib/bot/admin.ts → route()`

```
تنظیم شده
```
**Used in:** `src/lib/bot/admin.ts → thankYouHome()`, `src/lib/bot/admin.ts → securityCheck()`, `src/lib/bot/admin.ts → route()`

```
تنظیم نشده
```
**Used in:** `src/lib/bot/admin.ts → thankYouHome()`, `src/lib/bot/admin.ts → securityCheck()`, `src/lib/bot/admin.ts → route()`

```
🖼️ تغییر تصویر
```
**Used in:** `src/lib/bot/admin.ts → thankYouHome()`, `src/lib/bot/admin.ts → route()`

```
📝 ویرایش متن
```
**Used in:** `src/lib/bot/admin.ts → thankYouHome()`, `src/lib/bot/admin.ts → route()`

```
⚠️ متن بیش از حد طولانی است
```
**Used in:** `src/lib/bot/admin.ts → handleAdminPhoto()`, `src/lib/bot/admin.ts → handleAdminText()`

```
وقتی تصویر فعال است، حداکثر {fa(CAPTION_LIMIT)} کاراکتر مجاز است.
```
**Used in:** `src/lib/bot/admin.ts → handleAdminPhoto()`, `src/lib/bot/admin.ts → handleAdminText()`

```
متن را کوتاه‌تر کنید یا تصویر را حذف کنید.
```
**Used in:** `src/lib/bot/admin.ts → handleAdminPhoto()`, `src/lib/bot/admin.ts → handleAdminText()`

```
📊 گزارش ارسال
```
**Used in:** `src/lib/bot/admin.ts → broadcastKb()`, `src/lib/bot/admin.ts → route()`

```
🎁 دعوت دوستان
```
**Used in:** `src/lib/bot/admin.ts → growthHome()`, `src/lib/bot/commands.ts → publicCommands()`, `src/lib/bot/keyboards.ts → menuActionFromLabel()`, `src/lib/bot/thank-you.ts → thankYouKeyboard()`

```
همه کاربران
```
**Used in:** `src/lib/bot/admin.ts → AUD()`, `src/lib/bot/admin.ts → route()`

```
دارای سرویس
```
**Used in:** `src/lib/bot/admin.ts → AUD()`, `src/lib/bot/admin.ts → route()`

```
بدون سرویس
```
**Used in:** `src/lib/bot/admin.ts → AUD()`, `src/lib/bot/admin.ts → route()`

```
👤 دعوت‌کنندگان
```
**Used in:** `src/lib/bot/admin.ts → referralsHome()`, `src/lib/bot/admin.ts → route()`

```
💵 پاداش‌ها
```
**Used in:** `src/lib/bot/admin.ts → referralsHome()`, `src/lib/bot/admin.ts → route()`

```
⚙️ تنظیمات پاداش
```
**Used in:** `src/lib/bot/admin.ts → referralsHome()`, `src/lib/bot/admin.ts → referralConfig()`

```
🔐 امنیت
```
**Used in:** `src/lib/bot/admin.ts → securityHome()`, `src/lib/bot/sched-admin.ts → settingsScreen()`

```
وضعیت کلی
```
**Used in:** `src/lib/bot/admin.ts → securityHome()`, `src/lib/bot/dashboard.ts → statusRow()`

```
🔎 بررسی امنیت
```
**Used in:** `src/lib/bot/admin.ts → securityHome()`, `src/lib/bot/admin.ts → securityCheck()`

```
📋 فعالیت مدیر
```
**Used in:** `src/lib/bot/admin.ts → securityHome()`, `src/lib/bot/admin.ts → auditPage()`

```
هر وقت می‌توانید دوباره فعالش کنید.
```
**Used in:** `src/lib/bot/admin.ts → route()`, `src/lib/bot/forced.ts → forcedAdminRoute()`

```
Admin wallet credit
```
**Used in:** `src/lib/bot/admin.ts → route()`, `src/lib/bot/admin.ts → handleAdminText()`

```
Admin wallet debit
```
**Used in:** `src/lib/bot/admin.ts → route()`, `src/lib/bot/admin.ts → handleAdminText()`

```
اتصال
```
**Used in:** `src/lib/bot/admin.ts → route()`, `src/lib/bot/support.ts → TYPES()`

```
سرویس
```
**Used in:** `src/lib/bot/admin.ts → route()`, `src/lib/bot/support.ts → TYPES()`

```
لطفاً چند لحظه صبر کنید.
```
**Used in:** `src/lib/bot/admin.ts → route()`, `src/lib/bot/dashboard.ts → serverProgress()`

```
پیام به کاربر نرسید.
```
**Used in:** `src/lib/bot/admin.ts → route()`, `src/lib/bot/admin.ts → handleAdminText()`

```
ممکن است کاربر ربات را مسدود کرده باشد.
```
**Used in:** `src/lib/bot/admin.ts → route()`, `src/lib/bot/admin.ts → handleAdminText()`

```
❌ خیر
```
**Used in:** `src/lib/bot/admin.ts → route()`, `src/lib/bot/sched-admin.ts → stopConfirmView()`, `src/lib/bot/server-settings.ts → serverEditView()`, `src/lib/bot/server-settings.ts → accept()`

```
حداکثر ۳٬۰۰۰ کاراکتر مجاز است.
```
**Used in:** `src/lib/bot/admin.ts → route()`, `src/lib/bot/admin.ts → handleAdminText()`

```
<b>{title}</b>
```
**Used in:** `src/lib/bot/card-payments.ts → T()`, `src/lib/bot/server-settings.ts → markTitleStr()`

```
در انتظار تأیید
```
**Used in:** `src/lib/bot/card-payments.ts → STATUS_FA()`, `src/lib/bot/card-payments.ts → receivedText()`

```
💰 مبلغ: {cpMoney(p.amount)}
```
**Used in:** `src/lib/bot/card-payments.ts → adminAlertCaption()`, `src/lib/bot/card-payments.ts → adminApprovedCaption()`, `src/lib/bot/card-payments.ts → adminRejectedCaption()`

```
🧾 کد پیگیری: {cpCode(p.publicId)}
```
**Used in:** `src/lib/bot/card-payments.ts → adminAlertCaption()`, `src/lib/bot/card-payments.ts → adminApprovedCaption()`, `src/lib/bot/card-payments.ts → adminRejectedCaption()`

```
📦 سرویس‌های من
```
**Used in:** `src/lib/bot/card-payments.ts → userApprovedKb()`, `src/lib/bot/commands.ts → publicCommands()`, `src/lib/bot/keyboards.ts → purchaseSuccessKeyboard()`, `src/lib/bot/keyboards.ts → trialSuccessKeyboard()`

```
🔙 منوی اصلی
```
**Used in:** `src/lib/bot/card-payments.ts → userApprovedKb()`, `src/lib/bot/card-payments.ts → userRejectedKb()`, `src/lib/bot/keyboards.ts → accountKeyboard()`, `src/lib/bot/keyboards.ts → buyUnavailableKeyboard()`, `src/lib/bot/keyboards.ts → guideKeyboard()`, `src/lib/bot/keyboards.ts → serverKeyboard()`, `src/lib/bot/keyboards.ts → servicesKeyboard()`, `src/lib/bot/keyboards.ts → walletKeyboard()`, `src/lib/bot/keyboards.ts → trialUnavailableKeyboard()`, `src/lib/bot/referrals.ts → referralRewardKeyboard()`, `src/lib/bot/support-contact.ts → supportContactKeyboard()`, `src/lib/bot/support-contact.ts → supportUnavailableKeyboard()`

```
🆔 شناسه: {cpCode(user?.telegramId)}
```
**Used in:** `src/lib/bot/card-payments.ts → adminApprovedCaption()`, `src/lib/bot/card-payments.ts → adminRejectedCaption()`

```
🕒 زمان بررسی: {cpWhen(reviewedAt)}
```
**Used in:** `src/lib/bot/card-payments.ts → adminApprovedCaption()`, `src/lib/bot/card-payments.ts → adminRejectedCaption()`

```
✍️ مبلغ دلخواه
```
**Used in:** `src/lib/bot/card-payments.ts → customAmountText()`, `src/lib/bot/card-payments.ts → amountKeyboard()`

```
💳 کارت به کارت
```
**Used in:** `src/lib/bot/card-payments.ts → methodKeyboard()`, `src/lib/bot/card-payments.ts → cardText()`

```
{cpFa(minutes)} دقیقه
```
**Used in:** `src/lib/bot/card-payments.ts → cardText()`, `src/lib/bot/card-payments.ts → receiptText()`

```
📤 ارسال رسید
```
**Used in:** `src/lib/bot/card-payments.ts → cardKeyboard()`, `src/lib/bot/card-payments.ts → receiptText()`

```
cpay:x:{p.id}
```
**Used in:** `src/lib/bot/card-payments.ts → cardKeyboard()`, `src/lib/bot/card-payments.ts → askReceipt()`

```
🎧 پشتیبانی
```
**Used in:** `src/lib/bot/commands.ts → publicCommands()`, `src/lib/bot/keyboards.ts → menuActionFromLabel()`

```
<b>{markTitle(title)}</b>
```
**Used in:** `src/lib/bot/dashboard.ts → P()`, `src/lib/bot/forced.ts → FM()`

```
🔄 تلاش دوباره
```
**Used in:** `src/lib/bot/dashboard.ts → statsError()`, `src/lib/bot/forced.ts → handleCheck()`, `src/lib/bot/usage.ts → STR()`

```
تاریخ را به شکل سال/ماه/روز شمسی بفرستید.
```
**Used in:** `src/lib/bot/dashboard.ts → rangeProblem()`, `src/lib/bot/dashboard.ts → dashboardText()`

```
dash_{op}
```
**Used in:** `src/lib/bot/dashboard.ts → safe()`, `src/lib/bot/dashboard.ts → guarded()`

```
سرورها
```
**Used in:** `src/lib/bot/dashboard.ts → dashboardScreen()`, `src/lib/bot/dashboard.ts → healthScreen()`

```
🩺 سلامت سیستم
```
**Used in:** `src/lib/bot/dashboard.ts → dashboardScreen()`, `src/lib/bot/dashboard.ts → healthScreen()`

```
💰 آمار مالی
```
**Used in:** `src/lib/bot/dashboard.ts → dashboardScreen()`, `src/lib/bot/dashboard.ts → reportScreen()`, `src/lib/bot/dashboard.ts → financeScreen()`

```
📦 آمار سرویس‌ها
```
**Used in:** `src/lib/bot/dashboard.ts → dashboardScreen()`, `src/lib/bot/dashboard.ts → servicesScreen()`

```
زمان‌بند
```
**Used in:** `src/lib/bot/dashboard.ts → healthScreen()`, `src/lib/bot/sched-admin.ts → settingsScreen()`

```
پرداخت معوق
```
**Used in:** `src/lib/bot/dashboard.ts → healthScreen()`, `src/lib/bot/sched-admin.ts → thresholdsView()`

```
🖥 سلامت سرورها
```
**Used in:** `src/lib/bot/dashboard.ts → healthScreen()`, `src/lib/bot/dashboard.ts → serverResultScreen()`

```
⏰ زمان‌بند
```
**Used in:** `src/lib/bot/dashboard.ts → healthScreen()`, `src/lib/bot/sched-admin.ts → settingsScreen()`

```
📈 گزارش مالی
```
**Used in:** `src/lib/bot/dashboard.ts → REPORTS_MENU()`, `src/lib/bot/dashboard.ts → financeScreen()`

```
⚪ هنوز سروری ثبت نشده است.
```
**Used in:** `src/lib/bot/dashboard.ts → byServerScreen()`, `src/lib/bot/dashboard.ts → serverResultScreen()`

```
🔄 بررسی دوباره
```
**Used in:** `src/lib/bot/dashboard.ts → serverResultScreen()`, `src/lib/bot/forced.ts → resolveAndAdd()`

```
ℹ️ تغییری نشده
```
**Used in:** `src/lib/bot/dashboard.ts → edit()`, `src/lib/bot/dashboard.ts → dashboardCallback()`

```
کانال
```
**Used in:** `src/lib/bot/forced.ts → gateMessage()`, `src/lib/bot/forced.ts → notAdminMsg()`, `src/lib/bot/forced.ts → resolveAndAdd()`, `src/lib/bot/forced.ts → insertChannel()`, `src/lib/bot/forced.ts → forcedAdminText()`, `src/lib/bot/forced.ts → forcedAdminRoute()`

```
➕ افزودن کانال
```
**Used in:** `src/lib/bot/forced.ts → home()`, `src/lib/bot/forced.ts → toggleGlobal()`, `src/lib/bot/forced.ts → list()`, `src/lib/bot/forced.ts → ADD_PROMPT()`

```
📢 کانال‌ها
```
**Used in:** `src/lib/bot/forced.ts → home()`, `src/lib/bot/forced.ts → list()`, `src/lib/bot/forced.ts → startAdd()`, `src/lib/bot/forced.ts → resolveAndAdd()`, `src/lib/bot/forced.ts → insertChannel()`, `src/lib/bot/forced.ts → forcedAdminRoute()`

```
کانال‌های ثبت‌شده
```
**Used in:** `src/lib/bot/forced.ts → toggleGlobal()`, `src/lib/bot/forced.ts → limitMsg()`, `src/lib/bot/forced.ts → forcedAdminRoute()`

```
اول یک کانال اضافه کنید.
```
**Used in:** `src/lib/bot/forced.ts → toggleGlobal()`, `src/lib/bot/forced.ts → forcedAdminRoute()`

```
دسترسی ربات
```
**Used in:** `src/lib/bot/forced.ts → channelPage()`, `src/lib/bot/forced.ts → insertChannel()`, `src/lib/bot/forced.ts → forcedAdminRoute()`

```
ادمین
```
**Used in:** `src/lib/bot/forced.ts → channelPage()`, `src/lib/bot/forced.ts → insertChannel()`, `src/lib/bot/forced.ts → forcedAdminRoute()`

```
ادمین نیست
```
**Used in:** `src/lib/bot/forced.ts → channelPage()`, `src/lib/bot/forced.ts → forcedAdminRoute()`

```
لینک
```
**Used in:** `src/lib/bot/forced.ts → channelPage()`, `src/lib/bot/forced.ts → forcedAdminText()`

```
🩺 بررسی ربات
```
**Used in:** `src/lib/bot/forced.ts → channelPage()`, `src/lib/bot/forced.ts → forcedAdminRoute()`

```
✏️ ویرایش لینک
```
**Used in:** `src/lib/bot/forced.ts → channelPage()`, `src/lib/bot/forced.ts → forcedAdminRoute()`

```
✅ ذخیره شد
```
**Used in:** `src/lib/bot/forced.ts → forcedAdminText()`, `src/lib/bot/forced.ts → forcedAdminRoute()`

```
📢 صفحه‌ی کانال
```
**Used in:** `src/lib/bot/forced.ts → forcedAdminText()`, `src/lib/bot/forced.ts → forcedAdminRoute()`

```
In progress
```
**Used in:** `src/lib/bot/handlers.ts → serviceStatus()`, `src/lib/bot/support.ts → STATUS()`

```
Waiting for you
```
**Used in:** `src/lib/bot/handlers.ts → serviceStatus()`, `src/lib/bot/support.ts → STATUS()`

```
{owned.server.location} {owned.server.flag}
```
**Used in:** `src/lib/bot/handlers.ts → showServiceDetails()`, `src/lib/bot/handlers.ts → showRenewalReview()`, `src/lib/bot/handlers.ts → handleRenewalCallback()`, `src/lib/bot/handlers.ts → registerBotHandlers()`

```
سایر موارد
```
**Used in:** `src/lib/bot/handlers.ts → supportSubject()`, `src/lib/bot/support.ts → TYPES()`

```
➕ Add funds
```
**Used in:** `src/lib/bot/handlers.ts → handlePurchaseCallback()`, `src/lib/bot/handlers.ts → handleRenewalCallback()`, `src/lib/bot/keyboards.ts → walletKeyboard()`

```
🏠 Main menu
```
**Used in:** `src/lib/bot/handlers.ts → membershipPassed()`, `src/lib/bot/keyboards.ts → purchaseSuccessKeyboard()`, `src/lib/bot/keyboards.ts → supportKeyboard()`, `src/lib/bot/keyboards.ts → trialHome()`, `src/lib/bot/referrals.ts → handleReferralCallback()`, `src/lib/bot/support.ts → supportNav()`, `src/lib/bot/support.ts → supportSavedKeyboard()`, `src/lib/bot/support.ts → supportReplyKeyboard()`

```
🔙 Main menu
```
**Used in:** `src/lib/bot/keyboards.ts → accountKeyboard()`, `src/lib/bot/keyboards.ts → buyUnavailableKeyboard()`, `src/lib/bot/keyboards.ts → guideKeyboard()`, `src/lib/bot/keyboards.ts → serverKeyboard()`, `src/lib/bot/keyboards.ts → servicesKeyboard()`, `src/lib/bot/keyboards.ts → walletKeyboard()`, `src/lib/bot/keyboards.ts → trialUnavailableKeyboard()`, `src/lib/bot/referrals.ts → referralRewardKeyboard()`, `src/lib/bot/support-contact.ts → supportContactKeyboard()`, `src/lib/bot/support-contact.ts → supportUnavailableKeyboard()`

```
❌ Cancel
```
**Used in:** `src/lib/bot/keyboards.ts → quit()`, `src/lib/bot/support.ts → supportCancel()`

```
🔐 دریافت کانفیگ
```
**Used in:** `src/lib/bot/keyboards.ts → serviceKeyboard()`, `src/lib/bot/keyboards.ts → purchaseSuccessKeyboard()`

```
🔐 Get configuration
```
**Used in:** `src/lib/bot/keyboards.ts → serviceKeyboard()`, `src/lib/bot/keyboards.ts → purchaseSuccessKeyboard()`

```
📱 QR کد
```
**Used in:** `src/lib/bot/keyboards.ts → serviceKeyboard()`, `src/lib/bot/keyboards.ts → purchaseSuccessKeyboard()`

```
📱 QR code
```
**Used in:** `src/lib/bot/keyboards.ts → serviceKeyboard()`, `src/lib/bot/keyboards.ts → purchaseSuccessKeyboard()`

```
↩️ Back
```
**Used in:** `src/lib/bot/keyboards.ts → serviceKeyboard()`, `src/lib/bot/keyboards.ts → supportKeyboard()`, `src/lib/bot/keyboards.ts → trialBack()`, `src/lib/bot/support.ts → supportNav()`, `src/lib/bot/usage.ts → STR()`

```
📦 My services
```
**Used in:** `src/lib/bot/keyboards.ts → purchaseSuccessKeyboard()`, `src/lib/bot/keyboards.ts → trialSuccessKeyboard()`

```
🔌 مشکل اتصال
```
**Used in:** `src/lib/bot/keyboards.ts → supportKeyboard()`, `src/lib/bot/keyboards.ts → ticketSubjectsKeyboard()`

```
📦 مشکل سرویس
```
**Used in:** `src/lib/bot/keyboards.ts → supportKeyboard()`, `src/lib/bot/keyboards.ts → ticketSubjectsKeyboard()`

```
💳 مشکل پرداخت
```
**Used in:** `src/lib/bot/keyboards.ts → supportKeyboard()`, `src/lib/bot/keyboards.ts → ticketSubjectsKeyboard()`

```
🛒 مشکل خرید
```
**Used in:** `src/lib/bot/keyboards.ts → supportKeyboard()`, `src/lib/bot/keyboards.ts → ticketSubjectsKeyboard()`

```
❓ سایر موارد
```
**Used in:** `src/lib/bot/keyboards.ts → supportKeyboard()`, `src/lib/bot/keyboards.ts → ticketSubjectsKeyboard()`

```
❓ Other
```
**Used in:** `src/lib/bot/keyboards.ts → supportKeyboard()`, `src/lib/bot/keyboards.ts → ticketSubjectsKeyboard()`

```
📋 درخواست‌های من
```
**Used in:** `src/lib/bot/keyboards.ts → supportKeyboard()`, `src/lib/bot/support.ts → supportSavedKeyboard()`

```
📋 My requests
```
**Used in:** `src/lib/bot/keyboards.ts → supportKeyboard()`, `src/lib/bot/support.ts → supportSavedKeyboard()`

```
🛒 Buy service
```
**Used in:** `src/lib/bot/keyboards.ts → trialSuccessKeyboard()`, `src/lib/bot/keyboards.ts → trialUnavailableKeyboard()`, `src/lib/bot/referrals.ts → referralRewardKeyboard()`

```
آخرین اجرا
```
**Used in:** `src/lib/bot/sched-admin.ts → mainView()`, `src/lib/bot/sched-admin.ts → reportView()`

```
پرداخت‌های معوق
```
**Used in:** `src/lib/bot/sched-admin.ts → alertLabel()`, `src/lib/bot/sched-admin.ts → GROUP_META()`

```
مقدار فعلی
```
**Used in:** `src/lib/bot/sched-admin.ts → intervalGroupView()`, `src/lib/bot/sched-admin.ts → thresholdInputView()`

```
📅 انقضا
```
**Used in:** `src/lib/bot/sched-admin.ts → thresholdsView()`, `src/lib/bot/usage.ts → STR()`

```
🖥 سرور : {serverLabel(sv.flag, sv.name)}
```
**Used in:** `src/lib/bot/sched-pure.ts → serverDownMessage()`, `src/lib/bot/sched-pure.ts → serverUpMessage()`

```
🖥 صفحه‌ی سرور
```
**Used in:** `src/lib/bot/sched-pure.ts → serverDownMessage()`, `src/lib/bot/sched-pure.ts → serverUpMessage()`

```
{markLine(notice)}

{text}
```
**Used in:** `src/lib/bot/server-settings.ts → serverSettingsView()`, `src/lib/bot/server-settings.ts → serverEditView()`

```
⚠️ سرور پیدا نشد.
```
**Used in:** `src/lib/bot/server-settings.ts → save()`, `src/lib/bot/server-settings.ts → serverSettingsCallback()`, `src/lib/bot/server-settings.ts → serverSettingsText()`

```
💬 <b>{L(language, "پشتیبانی", "Support")}</b>
```
**Used in:** `src/lib/bot/support-contact.ts → supportContactText()`, `src/lib/bot/support-contact.ts → supportUnavailableText()`

```
📌 {L(language, "نوع مشکل", "Issue type")} : {supportEscape(supportType(subject, language))}
```
**Used in:** `src/lib/bot/support.ts → supportPrompt()`, `src/lib/bot/support.ts → typeRow()`

```
✅ مشکل حل شد
```
**Used in:** `src/lib/bot/support.ts → supportDetailKeyboard()`, `src/lib/bot/support.ts → supportReplyKeyboard()`

```
✅ Problem solved
```
**Used in:** `src/lib/bot/support.ts → supportDetailKeyboard()`, `src/lib/bot/support.ts → supportReplyKeyboard()`

## 7. Commands and Text Triggers

- `bot.command("start")` — src/lib/bot/handlers.ts:2075
- `bot.command("admin")` — src/lib/bot/handlers.ts:2102
- `bot.command(Object.keys(COMMAND_ACTIONS))` — src/lib/bot/handlers.ts:2129
- `bot.command("id")` — src/lib/bot/handlers.ts:2160
- `bot.command("language")` — src/lib/bot/handlers.ts:2170
- `bot.on("message:photo")` — src/lib/bot/handlers.ts:2178
- `bot.on(["message:document", "message:video", "message:sticker", "message:voice", "message:animation"])` — src/lib/bot/handlers.ts:2225
- `bot.on("message:text")` — src/lib/bot/handlers.ts:2249
- `bot.on("message")` — src/lib/bot/handlers.ts:2414
- `bot.on("callback_query:data")` — src/lib/bot/handlers.ts:2425

Chat states (text input steps) recognised in `bot.on("message:text")` and `handleAdminText()`:

- `/^admin:srvw:(10|[1-9]):(\d+):(.*)$/`
- `/^admin:cardbank:(\d{16}):(.+)$/`
- `/^admin:cardbank:([0-9a-f-]{36}):(\d{16}):(.+)$/i`
- `/^admin:cardconf:(\d{16}):([^:]+):([^:]+)$/`
- `/^admin:cardconf:([0-9a-f-]{36}):(\d{16}):([^:]+):([^:]+)$/i`
- `/^admin:payrjc:([0-9a-f-]{36}):(\d+)$/i`
- `/^admin:payrsn:([0-9a-f-]{36})$/i`
- `/^admin:cardnum:([0-9a-f-]{36})$/i`
- `/^admin:cardowner:([0-9a-f-]{36}):(\d{16})$/i`
- `/^admin:cardowner:(\d{16})$/`
- `/^admin:cardown:([0-9a-f-]{36})$/i`
- `/^admin:dcw:([1-6]):([01]):(?:(\d+):)?(.+)$/`
- `/^admin:dcconfirm:(?:(\d+):)?(.+)$/`
- `/^admin:dcef:([a-f\d-]{36}):([vxmle])$/i`
- `/^admin:bcconfirm:(all|svc|nosvc):([\s\S]+)$/`
- `/^admin:wamount:(\d+):([+-])$/`
- `/^admin:um:(\d+)$/`
- `/^admin:treply:([a-f\d-]{36})$/i`
- `/^admin:tnote:([a-f\d-]{36})$/i`
- `/^admin:bctext:(all|svc|nosvc)$/`
- `/^admin:srvprice:([a-f\d-]{36})$/i`
- `/^admin:srvsub:([a-f\d-]{36})$/i`
- `/^admin:repc:([12]):(\d+)(?::(\d{8}))?$/`
- `/^admin:fcadd:link:(-?\d+)$/`
- `/^admin:fcln:([0-9a-f-]{36})$/i`
- `/^admin:schth:([uehpr]):(\d+)$/`

## 8. Coverage Check

Second pass: 521 message-sending calls (`ctx.reply`, `editMessageText`, `sendMessage`, `sendPhoto`, `show`, `edit`, `answerCallbackQuery`, …) were found. Every literal they send is either a messages.ts key (Section 3) or a literal inside the enclosing function (Section 4). messages.ts keys: 105. Buttons: 702. Functions with inline text: 569.

<details><summary>All message-sending call sites</summary>

```
src/lib/bot/admin-management.ts:64 sendMessage() in mutate()
src/lib/bot/admin-management.ts:67 reply() in mutate()
src/lib/bot/admin-management.ts:305 answerCallbackQuery() in handleAdminsCallback()
src/lib/bot/admin-management.ts:319 answerCallbackQuery() in handleAdminsCallback()
src/lib/bot/admin-management.ts:323 answerCallbackQuery() in handleAdminsCallback()
src/lib/bot/admin-management.ts:375 answerCallbackQuery() in handleAdminsCallback()
src/lib/bot/admin-management.ts:400 sendMessage() in handleAdminsCallback()
src/lib/bot/admin-management.ts:402 reply() in handleAdminsCallback()
src/lib/bot/admin-management.ts:414 answerCallbackQuery() in handleAdminsCallback()
src/lib/bot/admin-management.ts:437 answerCallbackQuery() in handleAdminsCallback()
src/lib/bot/admin-management.ts:443 answerCallbackQuery() in handleAdminsCallback()
src/lib/bot/admin-management.ts:484 reply() in handleAdminsInput()
src/lib/bot/admin-management.ts:498 reply() in handleAdminsInput()
src/lib/bot/admin-management.ts:503 reply() in handleAdminsInput()
src/lib/bot/admin-management.ts:507 reply() in handleAdminsInput()
src/lib/bot/admin-permissions.ts:187 answerCallbackQuery() in requireAdmin()
src/lib/bot/admin-permissions.ts:188 reply() in requireAdmin()
src/lib/bot/admin-ui.ts:102 editMessageText() in editAdmin()
src/lib/bot/admin-ui.ts:112 answerCallbackQuery() in editAdmin()
src/lib/bot/admin-ui.ts:120 reply() in editAdmin()
src/lib/bot/admin.ts:419 reply() in say()
src/lib/bot/admin.ts:446 editMessageText() in edit()
src/lib/bot/admin.ts:466 sendMessage() in notify()
src/lib/bot/admin.ts:762 edit() in backToConsole()
src/lib/bot/admin.ts:779 edit() in usersHome()
src/lib/bot/admin.ts:849 edit() in usersList()
src/lib/bot/admin.ts:865 edit() in userDetail()
src/lib/bot/admin.ts:871 edit() in userDetail()
src/lib/bot/admin.ts:910 edit() in userActions()
src/lib/bot/admin.ts:911 edit() in userActions()
src/lib/bot/admin.ts:934 edit() in userServices()
src/lib/bot/admin.ts:944 edit() in userServices()
src/lib/bot/admin.ts:978 edit() in userWallet()
src/lib/bot/admin.ts:991 edit() in userWallet()
src/lib/bot/admin.ts:1076 edit() in txList()
src/lib/bot/admin.ts:1117 edit() in txDetail()
src/lib/bot/admin.ts:1140 edit() in txDetail()
src/lib/bot/admin.ts:1163 edit() in userReferrals()
src/lib/bot/admin.ts:1174 edit() in userReferrals()
src/lib/bot/admin.ts:1204 edit() in servicesHome()
src/lib/bot/admin.ts:1314 edit() in servicesList()
src/lib/bot/admin.ts:1356 edit() in serviceDetail()
src/lib/bot/admin.ts:1358 edit() in serviceDetail()
src/lib/bot/admin.ts:1484 edit() in serversHome()
src/lib/bot/admin.ts:1533 edit() in serversList()
src/lib/bot/admin.ts:1626 edit() in serverDetail()
src/lib/bot/admin.ts:1639 edit() in serverDetail()
src/lib/bot/admin.ts:1648 edit() in serverSettings()
src/lib/bot/admin.ts:1672 edit() in xOverview()
src/lib/bot/admin.ts:1673 edit() in xOverview()
src/lib/bot/admin.ts:1685 edit() in xOverview()
src/lib/bot/admin.ts:1701 edit() in xOverview()
src/lib/bot/admin.ts:1713 edit() in xOverview()
src/lib/bot/admin.ts:1730 edit() in xOverview()
src/lib/bot/admin.ts:2202 edit() in srvWizardRoute()
src/lib/bot/admin.ts:2224 edit() in srvWizardRoute()
src/lib/bot/admin.ts:2232 edit() in srvWizardRoute()
src/lib/bot/admin.ts:2246 edit() in srvWizardRoute()
src/lib/bot/admin.ts:2379 edit() in financeHome()
src/lib/bot/admin.ts:2435 edit() in walletHome()
src/lib/bot/admin.ts:2473 edit() in refundList()
src/lib/bot/admin.ts:2543 edit() in pendingList()
src/lib/bot/admin.ts:2615 edit() in txHome()
src/lib/bot/admin.ts:2650 edit() in txFiltered()
src/lib/bot/admin.ts:2655 edit() in txFiltered()
src/lib/bot/admin.ts:2739 edit() in exportTransactions()
src/lib/bot/admin.ts:2817 edit() in revenueReport()
src/lib/bot/admin.ts:2862 edit() in revenueReport()
src/lib/bot/admin.ts:2883 edit() in revenueReport()
src/lib/bot/admin.ts:3010 edit() in paymentsList()
src/lib/bot/admin.ts:3043 edit() in alreadyHandled()
src/lib/bot/admin.ts:3068 editMessageText() in alertAsText()
src/lib/bot/admin.ts:3084 editMessageCaption() in alertAsText()
src/lib/bot/admin.ts:3093 sendMessage() in alertAsText()
src/lib/bot/admin.ts:3147 edit() in paymentDetail()
src/lib/bot/admin.ts:3155 edit() in paymentDetail()
src/lib/bot/admin.ts:3192 edit() in approveConfirm()
src/lib/bot/admin.ts:3199 edit() in approveConfirm()
src/lib/bot/admin.ts:3226 edit() in approvePayment()
src/lib/bot/admin.ts:3237 sendMessage() in approvePayment()
src/lib/bot/admin.ts:3267 edit() in approvePayment()
src/lib/bot/admin.ts:3284 editMessageCaption() in editAlertMessage()
src/lib/bot/admin.ts:3291 editMessageText() in editAlertMessage()
src/lib/bot/admin.ts:3321 edit() in rejectPayment()
src/lib/bot/admin.ts:3331 sendMessage() in rejectPayment()
src/lib/bot/admin.ts:3358 edit() in rejectPayment()
src/lib/bot/admin.ts:3382 edit() in payConfig()
src/lib/bot/admin.ts:3395 edit() in payConfig()
src/lib/bot/admin.ts:3430 edit() in cardsList()
src/lib/bot/admin.ts:3449 edit() in cardDetail()
src/lib/bot/admin.ts:3525 replyWithPhoto() in cardRoute()
src/lib/bot/admin.ts:3540 edit() in cardRoute()
src/lib/bot/admin.ts:3564 edit() in cardRoute()
src/lib/bot/admin.ts:3596 edit() in cardRoute()
src/lib/bot/admin.ts:3602 edit() in cardRoute()
src/lib/bot/admin.ts:3621 sendPhoto() in cardRoute()
src/lib/bot/admin.ts:3633 edit() in cardRoute()
src/lib/bot/admin.ts:3652 edit() in cardRoute()
src/lib/bot/admin.ts:3658 edit() in cardRoute()
src/lib/bot/admin.ts:3712 edit() in cardRoute()
src/lib/bot/admin.ts:3800 edit() in cardRoute()
src/lib/bot/admin.ts:3843 edit() in cardRoute()
src/lib/bot/admin.ts:3863 edit() in cardRoute()
src/lib/bot/admin.ts:3875 edit() in cardRoute()
src/lib/bot/admin.ts:3897 edit() in cardRoute()
src/lib/bot/admin.ts:3914 edit() in cardRoute()
src/lib/bot/admin.ts:3931 edit() in cardRoute()
src/lib/bot/admin.ts:3949 edit() in cardRoute()
src/lib/bot/admin.ts:3991 edit() in cardRoute()
src/lib/bot/admin.ts:4264 edit() in ordersHome()
src/lib/bot/admin.ts:4317 edit() in ordersList()
src/lib/bot/admin.ts:4342 edit() in orderDetail()
src/lib/bot/admin.ts:4348 edit() in orderDetail()
src/lib/bot/admin.ts:4462 edit() in supportHome()
src/lib/bot/admin.ts:4490 edit() in ticketsList()
src/lib/bot/admin.ts:4497 edit() in ticketsList()
src/lib/bot/admin.ts:4540 edit() in ticketDetail()
src/lib/bot/admin.ts:4553 edit() in ticketDetail()
src/lib/bot/admin.ts:4589 sendMessage() in notifyAdminsNewTicket()
src/lib/bot/admin.ts:4609 edit() in handleTicketUserCallback()
src/lib/bot/admin.ts:4622 edit() in handleTicketUserCallback()
src/lib/bot/admin.ts:4626 edit() in handleTicketUserCallback()
src/lib/bot/admin.ts:4641 edit() in handleTicketUserCallback()
src/lib/bot/admin.ts:4654 edit() in handleTicketUserCallback()
src/lib/bot/admin.ts:4740 edit() in trialHome()
src/lib/bot/admin.ts:4748 edit() in trialServerPick()
src/lib/bot/admin.ts:4749 edit() in trialServerPick()
src/lib/bot/admin.ts:5200 editMessageText() in dcShow()
src/lib/bot/admin.ts:5334 edit() in discountHome()
src/lib/bot/admin.ts:5362 edit() in discountList()
src/lib/bot/admin.ts:5412 edit() in discountDetail()
src/lib/bot/admin.ts:5415 edit() in discountDetail()
src/lib/bot/admin.ts:5422 edit() in discountStats()
src/lib/bot/admin.ts:5625 edit() in no()
src/lib/bot/admin.ts:5631 edit() in gone()
src/lib/bot/admin.ts:5639 edit() in onStep()
src/lib/bot/admin.ts:5641 edit() in onStep()
src/lib/bot/admin.ts:5671 edit() in discountRoute()
src/lib/bot/admin.ts:5679 edit() in discountRoute()
src/lib/bot/admin.ts:5723 edit() in discountRoute()
src/lib/bot/admin.ts:5736 edit() in discountRoute()
src/lib/bot/admin.ts:5747 edit() in discountRoute()
src/lib/bot/admin.ts:5769 edit() in discountRoute()
src/lib/bot/admin.ts:5783 edit() in discountRoute()
src/lib/bot/admin.ts:5797 edit() in discountRoute()
src/lib/bot/admin.ts:5807 edit() in discountRoute()
src/lib/bot/admin.ts:5810 edit() in discountRoute()
src/lib/bot/admin.ts:5818 edit() in discountRoute()
src/lib/bot/admin.ts:5822 edit() in discountRoute()
src/lib/bot/admin.ts:5832 edit() in discountRoute()
src/lib/bot/admin.ts:5842 edit() in discountRoute()
src/lib/bot/admin.ts:5847 edit() in discountRoute()
src/lib/bot/admin.ts:5854 edit() in discountRoute()
src/lib/bot/admin.ts:5858 edit() in discountRoute()
src/lib/bot/admin.ts:5873 edit() in discountRoute()
src/lib/bot/admin.ts:5890 edit() in discountRoute()
src/lib/bot/admin.ts:5897 edit() in discountRoute()
src/lib/bot/admin.ts:5902 edit() in discountRoute()
src/lib/bot/admin.ts:5909 edit() in discountRoute()
src/lib/bot/admin.ts:5912 edit() in discountRoute()
src/lib/bot/admin.ts:5934 edit() in discountRoute()
src/lib/bot/admin.ts:6054 edit() in thankYouHome()
src/lib/bot/admin.ts:6152 edit() in growthHome()
src/lib/bot/admin.ts:6183 edit() in commsHome()
src/lib/bot/admin.ts:6212 edit() in broadcastHome()
src/lib/bot/admin.ts:6259 edit() in referralsHome()
src/lib/bot/admin.ts:6289 edit() in referralConfig()
src/lib/bot/admin.ts:6327 edit() in securityHome()
src/lib/bot/admin.ts:6363 edit() in securityCheck()
src/lib/bot/admin.ts:6393 edit() in auditPage()
src/lib/bot/admin.ts:6426 edit() in handleAdminPanelCallback()
src/lib/bot/admin.ts:6427 edit() in handleAdminPanelCallback()
src/lib/bot/admin.ts:6448 edit() in ask()
src/lib/bot/admin.ts:6452 edit() in ask()
src/lib/bot/admin.ts:6506 edit() in route()
src/lib/bot/admin.ts:6522 edit() in route()
src/lib/bot/admin.ts:6537 edit() in route()
src/lib/bot/admin.ts:6544 edit() in route()
src/lib/bot/admin.ts:6554 edit() in route()
src/lib/bot/admin.ts:6568 edit() in route()
src/lib/bot/admin.ts:6614 edit() in route()
src/lib/bot/admin.ts:6631 edit() in route()
src/lib/bot/admin.ts:6641 edit() in route()
src/lib/bot/admin.ts:6652 edit() in route()
src/lib/bot/admin.ts:6667 edit() in route()
src/lib/bot/admin.ts:6669 edit() in route()
src/lib/bot/admin.ts:6682 edit() in route()
src/lib/bot/admin.ts:6693 edit() in route()
src/lib/bot/admin.ts:6708 edit() in route()
src/lib/bot/admin.ts:6710 edit() in route()
src/lib/bot/admin.ts:6745 edit() in route()
src/lib/bot/admin.ts:6763 edit() in route()
src/lib/bot/admin.ts:6785 edit() in route()
src/lib/bot/admin.ts:6791 edit() in route()
src/lib/bot/admin.ts:6801 edit() in route()
src/lib/bot/admin.ts:6824 edit() in route()
src/lib/bot/admin.ts:6864 edit() in route()
src/lib/bot/admin.ts:6871 edit() in route()
src/lib/bot/admin.ts:6873 edit() in route()
src/lib/bot/admin.ts:6881 edit() in route()
src/lib/bot/admin.ts:6884 edit() in route()
src/lib/bot/admin.ts:6886 edit() in route()
src/lib/bot/admin.ts:6890 edit() in route()
src/lib/bot/admin.ts:6913 edit() in route()
src/lib/bot/admin.ts:6919 edit() in route()
src/lib/bot/admin.ts:6922 edit() in route()
src/lib/bot/admin.ts:6941 edit() in route()
src/lib/bot/admin.ts:6948 edit() in route()
src/lib/bot/admin.ts:6949 edit() in route()
src/lib/bot/admin.ts:6974 edit() in route()
src/lib/bot/admin.ts:6975 edit() in route()
src/lib/bot/admin.ts:6996 edit() in route()
src/lib/bot/admin.ts:6998 edit() in fail()
src/lib/bot/admin.ts:7004 edit() in route()
src/lib/bot/admin.ts:7043 edit() in route()
src/lib/bot/admin.ts:7060 edit() in route()
src/lib/bot/admin.ts:7062 edit() in route()
src/lib/bot/admin.ts:7073 edit() in route()
src/lib/bot/admin.ts:7089 edit() in route()
src/lib/bot/admin.ts:7090 edit() in route()
src/lib/bot/admin.ts:7097 edit() in route()
src/lib/bot/admin.ts:7109 edit() in route()
src/lib/bot/admin.ts:7134 edit() in route()
src/lib/bot/admin.ts:7158 edit() in route()
src/lib/bot/admin.ts:7162 edit() in route()
src/lib/bot/admin.ts:7184 edit() in route()
src/lib/bot/admin.ts:7214 edit() in route()
src/lib/bot/admin.ts:7235 edit() in route()
src/lib/bot/admin.ts:7263 edit() in route()
src/lib/bot/admin.ts:7264 edit() in route()
src/lib/bot/admin.ts:7294 edit() in route()
src/lib/bot/admin.ts:7295 edit() in route()
src/lib/bot/admin.ts:7299 edit() in route()
src/lib/bot/admin.ts:7310 edit() in route()
src/lib/bot/admin.ts:7328 edit() in route()
src/lib/bot/admin.ts:7332 edit() in route()
src/lib/bot/admin.ts:7365 edit() in route()
src/lib/bot/admin.ts:7395 edit() in route()
src/lib/bot/admin.ts:7404 edit() in route()
src/lib/bot/admin.ts:7423 edit() in route()
src/lib/bot/admin.ts:7426 edit() in route()
src/lib/bot/admin.ts:7434 sendMessage() in route()
src/lib/bot/admin.ts:7439 sendPhoto() in route()
src/lib/bot/admin.ts:7445 edit() in route()
src/lib/bot/admin.ts:7451 edit() in route()
src/lib/bot/admin.ts:7481 edit() in route()
src/lib/bot/admin.ts:7484 edit() in route()
src/lib/bot/admin.ts:7492 edit() in route()
src/lib/bot/admin.ts:7514 edit() in route()
src/lib/bot/admin.ts:7520 answerCallbackQuery() in route()
src/lib/bot/admin.ts:7540 edit() in route()
src/lib/bot/admin.ts:7603 edit() in route()
src/lib/bot/admin.ts:7624 edit() in route()
src/lib/bot/admin.ts:7630 edit() in route()
src/lib/bot/admin.ts:7644 edit() in route()
src/lib/bot/admin.ts:7664 edit() in route()
src/lib/bot/admin.ts:7683 edit() in route()
src/lib/bot/admin.ts:7709 edit() in route()
src/lib/bot/admin.ts:7713 edit() in route()
src/lib/bot/admin.ts:7723 edit() in route()
src/lib/bot/admin.ts:7727 edit() in route()
src/lib/bot/admin.ts:7742 edit() in route()
src/lib/bot/admin.ts:7746 edit() in route()
src/lib/bot/admin.ts:7750 edit() in route()
src/lib/bot/admin.ts:7772 edit() in route()
src/lib/bot/admin.ts:7776 edit() in route()
src/lib/bot/admin.ts:7783 edit() in route()
src/lib/bot/admin.ts:7800 edit() in route()
src/lib/bot/admin.ts:7812 edit() in route()
src/lib/bot/admin.ts:7851 edit() in route()
src/lib/bot/admin.ts:7860 edit() in route()
src/lib/bot/admin.ts:7872 edit() in route()
src/lib/bot/admin.ts:7874 edit() in route()
src/lib/bot/admin.ts:7931 edit() in route()
src/lib/bot/admin.ts:7996 edit() in route()
src/lib/bot/admin.ts:8016 edit() in route()
src/lib/bot/admin.ts:8032 edit() in route()
src/lib/bot/admin.ts:8061 edit() in route()
src/lib/bot/admin.ts:8098 edit() in route()
src/lib/bot/admin.ts:8108 edit() in progress()
src/lib/bot/admin.ts:8124 sendMessage() in route()
src/lib/bot/admin.ts:8138 edit() in route()
src/lib/bot/admin.ts:8156 edit() in route()
src/lib/bot/admin.ts:8161 answerCallbackQuery() in route()
src/lib/bot/admin.ts:8174 edit() in route()
src/lib/bot/admin.ts:8209 edit() in route()
src/lib/bot/admin.ts:8251 edit() in route()
src/lib/bot/admin.ts:8293 edit() in route()
src/lib/bot/admin.ts:8352 editMessageText() in handleAdminText()
src/lib/bot/callback-ack.ts:74 answerCallbackQuery() in ackAfterPermission()
src/lib/bot/callback-ack.ts:77 answerCallbackQuery() in ackAfterPermission()
src/lib/bot/card-payments.ts:513 editMessageText() in view()
src/lib/bot/card-payments.ts:519 reply() in view()
src/lib/bot/card-payments.ts:770 reply() in handleCardPayText()
src/lib/bot/card-payments.ts:783 reply() in handleCardPayText()
src/lib/bot/card-payments.ts:786 reply() in handleCardPayText()
src/lib/bot/card-payments.ts:807 reply() in handleCardPayPhoto()
src/lib/bot/card-payments.ts:826 reply() in handleCardPayPhoto()
src/lib/bot/card-payments.ts:831 reply() in handleCardPayPhoto()
src/lib/bot/card-payments.ts:843 sendPhoto() in sendAlert()
src/lib/bot/dashboard.ts:963 editMessageText() in edit()
src/lib/bot/dashboard.ts:967 answerCallbackQuery() in edit()
src/lib/bot/dashboard.ts:971 answerCallbackQuery() in edit()
src/lib/bot/dashboard.ts:977 reply() in edit()
src/lib/bot/dashboard.ts:992 edit() in guarded()
src/lib/bot/dashboard.ts:1013 edit() in dashboardCallback()
src/lib/bot/dashboard.ts:1017 answerCallbackQuery() in dashboardCallback()
src/lib/bot/dashboard.ts:1021 edit() in dashboardCallback()
src/lib/bot/dashboard.ts:1026 edit() in dashboardCallback()
src/lib/bot/dashboard.ts:1046 edit() in dashboardCallback()
src/lib/bot/dashboard.ts:1070 edit() in dashboardCallback()
src/lib/bot/dashboard.ts:1079 edit() in dashboardCallback()
src/lib/bot/dashboard.ts:1088 edit() in dashboardCallback()
src/lib/bot/dashboard.ts:1096 edit() in dashboardCallback()
src/lib/bot/dashboard.ts:1101 edit() in dashboardCallback()
src/lib/bot/dashboard.ts:1107 edit() in dashboardCallback()
src/lib/bot/dashboard.ts:1113 edit() in dashboardCallback()
src/lib/bot/dashboard.ts:1121 answerCallbackQuery() in liveServers()
src/lib/bot/dashboard.ts:1135 editMessageText() in show()
src/lib/bot/dashboard.ts:1142 show() in liveServers()
src/lib/bot/dashboard.ts:1144 show() in liveServers()
src/lib/bot/dashboard.ts:1172 edit() in liveServers()
src/lib/bot/dashboard.ts:1197 reply() in dashboardText()
src/lib/bot/dashboard.ts:1206 editMessageText() in put()
src/lib/bot/dashboard.ts:1209 reply() in put()
src/lib/bot/forced.ts:356 answerCallbackQuery() in forcedUsageGuard()
src/lib/bot/forced.ts:359 reply() in forcedUsageGuard()
src/lib/bot/forced.ts:375 answerCallbackQuery() in handleCheck()
src/lib/bot/forced.ts:384 answerCallbackQuery() in handleCheck()
src/lib/bot/forced.ts:391 answerCallbackQuery() in handleCheck()
src/lib/bot/forced.ts:398 answerCallbackQuery() in handleCheck()
src/lib/bot/forced.ts:411 editMessageText() in editOrSend()
src/lib/bot/forced.ts:423 reply() in editOrSend()
src/lib/bot/forced.ts:430 reply() in adminEdit()
src/lib/bot/forced.ts:690 reply() in resolveAndAdd()
src/lib/bot/forced.ts:709 reply() in resolveAndAdd()
src/lib/bot/forced.ts:728 reply() in resolveAndAdd()
src/lib/bot/forced.ts:739 reply() in resolveAndAdd()
src/lib/bot/forced.ts:747 reply() in resolveAndAdd()
src/lib/bot/forced.ts:795 reply() in insertChannel()
src/lib/bot/forced.ts:841 reply() in forcedAdminText()
src/lib/bot/forced.ts:851 reply() in forcedAdminText()
src/lib/bot/forced.ts:884 reply() in forcedAdminText()
src/lib/bot/forced.ts:890 reply() in forcedAdminText()
src/lib/bot/forced.ts:960 answerCallbackQuery() in forcedAdminRoute()
src/lib/bot/handlers.ts:165 reply() in deliverConfig()
src/lib/bot/handlers.ts:181 reply() in deliverConfig()
src/lib/bot/handlers.ts:185 replyWithPhoto() in deliverConfig()
src/lib/bot/handlers.ts:208 reply() in show()
src/lib/bot/handlers.ts:213 editMessageText() in show()
src/lib/bot/handlers.ts:227 reply() in show()
src/lib/bot/handlers.ts:231 show() in showHtml()
src/lib/bot/handlers.ts:291 reply() in sendWithoutBottomKeyboard()
src/lib/bot/handlers.ts:299 reply() in sendWithoutBottomKeyboard()
src/lib/bot/handlers.ts:319 editMessageText() in sendTerms()
src/lib/bot/handlers.ts:338 show() in home()
src/lib/bot/handlers.ts:451 show() in showServiceDetails()
src/lib/bot/handlers.ts:499 show() in activeDraft()
src/lib/bot/handlers.ts:578 show() in showPurchaseReview()
src/lib/bot/handlers.ts:638 show() in showRenewalReview()
src/lib/bot/handlers.ts:644 show() in showRenewalReview()
src/lib/bot/handlers.ts:663 show() in showRenewalReview()
src/lib/bot/handlers.ts:702 show() in handleDiscountCallback()
src/lib/bot/handlers.ts:715 show() in handleDiscountCallback()
src/lib/bot/handlers.ts:725 reply() in handleDiscountCallback()
src/lib/bot/handlers.ts:749 reply() in handleDiscountText()
src/lib/bot/handlers.ts:759 reply() in handleDiscountText()
src/lib/bot/handlers.ts:771 reply() in handleDiscountText()
src/lib/bot/handlers.ts:793 reply() in handleCustomVolumeText()
src/lib/bot/handlers.ts:814 reply() in handleCustomVolumeText()
src/lib/bot/handlers.ts:896 show() in askTrialName()
src/lib/bot/handlers.ts:920 reply() in handleTrialNameText()
src/lib/bot/handlers.ts:935 reply() in claimTrial()
src/lib/bot/handlers.ts:961 reply() in claimTrial()
src/lib/bot/handlers.ts:998 reply() in claimTrial()
src/lib/bot/handlers.ts:1050 reply() in claimTrial()
src/lib/bot/handlers.ts:1067 answerCallbackQuery() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1072 answerCallbackQuery() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1079 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1178 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1200 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1230 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1257 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1280 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1285 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1294 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1303 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1322 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1334 reply() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1339 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1344 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1350 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1375 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1473 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1517 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1521 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1527 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1531 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1538 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1546 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1558 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1570 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1575 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1595 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1600 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1608 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1616 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1637 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1652 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1664 reply() in handleRenewalCallback()
src/lib/bot/handlers.ts:1669 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1672 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1676 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1691 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1703 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1718 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1744 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1813 show() in handleMenu()
src/lib/bot/handlers.ts:1886 answerCallbackQuery() in handleAdmin()
src/lib/bot/handlers.ts:1887 reply() in handleAdmin()
src/lib/bot/handlers.ts:1897 show() in handleAdmin()
src/lib/bot/handlers.ts:1949 show() in handleAdmin()
src/lib/bot/handlers.ts:1961 show() in handleAdmin()
src/lib/bot/handlers.ts:1981 show() in handleAdmin()
src/lib/bot/handlers.ts:1989 show() in handleAdmin()
src/lib/bot/handlers.ts:1995 show() in handleAdmin()
src/lib/bot/handlers.ts:2008 show() in handleAdmin()
src/lib/bot/handlers.ts:2022 show() in handleAdmin()
src/lib/bot/handlers.ts:2032 show() in handleAdmin()
src/lib/bot/handlers.ts:2043 show() in handleAdmin()
src/lib/bot/handlers.ts:2056 show() in handleAdmin()
src/lib/bot/handlers.ts:2071 reply() in membershipPassed()
src/lib/bot/handlers.ts:2098 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2109 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2123 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2137 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2142 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2146 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2156 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2163 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2175 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2189 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2221 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2256 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2260 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2287 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2301 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2314 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2325 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2338 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2351 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2364 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2369 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2383 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2388 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2398 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2408 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2431 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2443 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2446 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2454 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2466 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2471 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2479 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2484 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2488 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2494 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2551 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2570 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2601 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2611 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2618 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2624 editMessageText() in registerBotHandlers()
src/lib/bot/handlers.ts:2628 editMessageText() in registerBotHandlers()
src/lib/bot/handlers.ts:2633 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2644 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2665 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2681 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2694 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2743 editMessageText() in registerBotHandlers()
src/lib/bot/handlers.ts:2747 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2753 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2757 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2762 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2769 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2781 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2788 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/referrals.ts:157 editMessageText() in handleReferralCallback()
src/lib/bot/referrals.ts:166 reply() in handleReferralCallback()
src/lib/bot/referrals.ts:176 editMessageText() in handleReferralCallback()
src/lib/bot/referrals.ts:185 reply() in handleReferralCallback()
src/lib/bot/referrals.ts:229 sendMessage() in notifyReferralJoinReward()
src/lib/bot/sched-admin.ts:382 edit() in settingsScreen()
src/lib/bot/sched-admin.ts:437 edit() in show()
src/lib/bot/sched-admin.ts:441 show() in schedulerCallback()
src/lib/bot/sched-admin.ts:444 show() in schedulerCallback()
src/lib/bot/sched-admin.ts:451 show() in schedulerCallback()
src/lib/bot/sched-admin.ts:455 edit() in schedulerCallback()
src/lib/bot/sched-admin.ts:466 show() in schedulerCallback()
src/lib/bot/sched-admin.ts:470 show() in schedulerCallback()
src/lib/bot/sched-admin.ts:478 show() in schedulerCallback()
src/lib/bot/sched-admin.ts:482 show() in schedulerCallback()
src/lib/bot/sched-admin.ts:486 show() in schedulerCallback()
src/lib/bot/sched-admin.ts:497 show() in schedulerCallback()
src/lib/bot/sched-admin.ts:501 show() in schedulerCallback()
src/lib/bot/sched-admin.ts:508 show() in schedulerCallback()
src/lib/bot/sched-admin.ts:512 show() in schedulerCallback()
src/lib/bot/sched-admin.ts:520 reply() in flash()
src/lib/bot/sched-admin.ts:550 edit() in schedulerText()
src/lib/bot/sched-engine.ts:112 sendMessage() in send()
src/lib/bot/sched-engine.ts:604 sendMessage() in expirePayments()
src/lib/bot/server-settings.ts:369 editMessageText() in show()
src/lib/bot/server-settings.ts:403 show() in showServerSettings()
src/lib/bot/server-settings.ts:407 show() in showEdit()
src/lib/bot/server-settings.ts:411 reply() in warning()
src/lib/bot/server-settings.ts:462 show() in accept()
src/lib/bot/server-settings.ts:474 show() in accept()
src/lib/bot/server-settings.ts:508 show() in serverSettingsCallback()
src/lib/bot/server-settings.ts:590 show() in serverSettingsText()
src/lib/bot/thank-you.ts:76 sendPhoto() in sendThankYou()
src/lib/bot/thank-you.ts:78 sendMessage() in sendThankYou()
```

</details>
