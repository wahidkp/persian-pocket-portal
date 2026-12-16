# ApexNet Bot — Complete Message & Menu Reference

Generated from source code on 2026-12-16 by `scripts/generate-bot-messages-doc.ts`, which parses every file under `src/lib/bot/` (`admin-management.ts`, `admin-permissions.ts`, `admin-ui.ts`, `admin.ts`, `bot-deadline.ts`, `callback-ack.ts`, `card-payments.ts`, `commands.ts`, `crypto.ts`, `dashboard.ts`, `db.server.ts`, `forced.ts`, `handlers.ts`, `index.ts`, `item-grid.ts`, `keyboard-layout.ts`, `keyboards.ts`, `logger.ts`, `messages.ts`, `public-id.ts`, `purchase.ts`, `referrals.ts`, `repository.ts`, `sched-admin.ts`, `sched-config.ts`, `sched-engine.ts`, `sched-flags.ts`, `sched-pure.ts`, `server-config.ts`, `server-settings.ts`, `subscription.ts`, `support-contact.ts`, `support.ts`, `thank-you.ts`, `three-x-ui.ts`, `usage.ts`) with the TypeScript compiler. All text is copied verbatim from source. Template placeholders are shown as `{expression}` exactly as written in the code; conditional text is shown as `{condition ? «A» : «B»}` so every variant is visible.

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
│  ├─ ❌ انصراف / ❌ Cancel (trial:cancel) — handled in admin.ts:6584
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
│  │  │  │  │  ├─ ❌ انصراف / ❌ Cancel (trial:cancel) — handled in admin.ts:6584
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
│  │  │  │  ├─ ❌ انصراف / ❌ Cancel (trial:cancel) — handled in admin.ts:6584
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
│  │  │  ├─ ❌ انصراف / ❌ Cancel (trial:cancel) — handled in admin.ts:6584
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
│  │  ├─ ❌ انصراف / ❌ Cancel (trial:cancel) — handled in admin.ts:6584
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
├─ 🔍 جست‌وجو (admin:search) — handled in admin.ts:6569
│  ├─ 👥 کاربر (admin:usearch) — handled in admin.ts:6611
│  ├─ 📦 سرویس / سفارش (admin:ssearch) — handled in admin.ts:6872
│  └─ ↩️ بازگشت (admin:home) — handled in admin.ts:6566
├─ 👤 کاربران (admin:users) — handled in admin.ts:6608
│  ├─ 🔎 جستجوی کاربر (admin:usearch) — handled in admin.ts:6611 ↺
│  ├─ 🟢 کاربران فعال (admin:ul:active:0) — handled in admin.ts:6614
│  │  ├─ {userItemLabel(`${u.firstName}${u.lastName ? " " + u.lastName : ""}`)} (admin:u:<id>) — handled in admin.ts:6617
│  │  │  ├─ 📦 سرویس‌ها (admin:us:<id>:0) — handled in admin.ts:6623
│  │  │  │  ├─ {serviceItemLabel(s.publicId)} (admin:s:<id>) — handled in admin.ts:6879
│  │  │  │  └─ ↩️ بازگشت (admin:u:<id>) — handled in admin.ts:6617 ↺
│  │  │  ├─ 👛 کیف پول (admin:uw:<id>) — handled in admin.ts:6626
│  │  │  │  ├─ ➕ افزایش موجودی (admin:wadd:<id>:+) — handled in admin.ts:6777
│  │  │  │  ├─ ➖ کاهش موجودی (admin:wadd:<id>:-) — handled in admin.ts:6777
│  │  │  │  ├─ 🧾 تاریخچه (admin:ut:<id>:0) — handled in admin.ts:6629
│  │  │  │  └─ ↩️ بازگشت (admin:u:<id>) — handled in admin.ts:6617 ↺
│  │  │  ├─ 🧾 تراکنش‌ها (admin:ut:<id>:0) — handled in admin.ts:6629
│  │  │  │  ├─ 👤 پروفایل کاربر (admin:u:<profileOf>) — handled in admin.ts:6617
│  │  │  │  └─ {txRowLabel(t)} (admin:tx:<id>) — handled in admin.ts:7605
│  │  │  ├─ 🎁 دعوت‌ها (admin:ur:<id>:0) — handled in admin.ts:6643
│  │  │  │  ├─ {userItemLabel(nm.get(x.referred_user_id) ?? "#" + x.referred_user_id)} (admin:u:<referred_user_id>) — handled in admin.ts:6617
│  │  │  │  └─ ↩️ بازگشت (admin:u:<id>) — handled in admin.ts:6617 ↺
│  │  │  ├─ ⚙️ عملیات کاربر (admin:ua:<id>) — handled in admin.ts:6620
│  │  │  │  ├─ ✏️ ویرایش زبان (admin:ulang:<id>) — handled in admin.ts:6646
│  │  │  │  ├─ ✉️ ارسال پیام (admin:um:<id>) — handled in admin.ts:6667
│  │  │  │  ├─ 🔓 رفع مسدودی (admin:uub:<id>) — handled in admin.ts:6682
│  │  │  │  ├─ 🚫 مسدود کردن (admin:ub:<id>) — handled in admin.ts:6681
│  │  │  │  └─ ↩️ بازگشت (admin:u:<id>) — handled in admin.ts:6617 ↺
│  │  │  └─ ↩️ بازگشت (admin:users) — handled in admin.ts:6608 ↺
│  │  └─ ↩️ بازگشت (admin:users) — handled in admin.ts:6608 ↺
│  ├─ ⚪ کاربران مسدود (admin:ul:blocked:0) — handled in admin.ts:6614
│  │  ├─ {userItemLabel(`${u.firstName}${u.lastName ? " " + u.lastName : ""}`)} (admin:u:<id>) — handled in admin.ts:6617 ↺
│  │  └─ ↩️ بازگشت (admin:users) — handled in admin.ts:6608 ↺
│  ├─ 🆕 کاربران جدید (admin:ul:new:0) — handled in admin.ts:6614
│  │  ├─ {userItemLabel(`${u.firstName}${u.lastName ? " " + u.lastName : ""}`)} (admin:u:<id>) — handled in admin.ts:6617 ↺
│  │  └─ ↩️ بازگشت (admin:users) — handled in admin.ts:6608 ↺
│  └─ ↩️ بازگشت (admin:home) — handled in admin.ts:6566
├─ 📦 سرویس‌ها (admin:svcs) — handled in admin.ts:6869
│  ├─ 🔎 جستجوی سرویس (admin:ssearch) — handled in admin.ts:6872 ↺
│  ├─ 🟢 فعال (admin:sl:active:0) — handled in admin.ts:6875
│  │  └─ {serviceItemLabel(s.publicId)} (admin:s:<id>) — handled in admin.ts:6879
│  │     ├─ 👤 اطلاعات کاربر (admin:su:<id>) — handled in admin.ts:6882
│  │     │  ├─ 📦 سرویس‌ها (admin:us:<id>:0) — handled in admin.ts:6623 ↺
│  │     │  ├─ 👛 کیف پول (admin:uw:<id>) — handled in admin.ts:6626 ↺
│  │     │  ├─ 🧾 تراکنش‌ها (admin:ut:<id>:0) — handled in admin.ts:6629 ↺
│  │     │  ├─ 🎁 دعوت‌ها (admin:ur:<id>:0) — handled in admin.ts:6643 ↺
│  │     │  ├─ ⚙️ عملیات کاربر (admin:ua:<id>) — handled in admin.ts:6620 ↺
│  │     │  └─ ↩️ بازگشت (admin:users) — handled in admin.ts:6608 ↺
│  │     ├─ 📶 مصرف (admin:susage:<id>) — handled in admin.ts:6897
│  │     │  ├─ 🩺 سلامت سرور (admin:xtest:<serverId>) — handled in admin.ts:7312
│  │     │  ├─ 🔄 تلاش مجدد (admin:<a>:<b>) — handled in admin-permissions.ts:120
│  │     │  ├─ ↩️ بازگشت (admin:s:<b>) — handled in admin.ts:6879
│  │     │  └─ {a === "ssync" ? «🔄 بروزرسانی» : «🔄 بروزرسانی»} (admin:<a>:<b>) — handled in admin-permissions.ts:120
│  │     ├─ 🔗 وضعیت 3X-UI (admin:s3x:<id>) — handled in admin.ts:6899
│  │     │  ├─ 🩺 سلامت سرور (admin:xtest:<serverId>) — handled in admin.ts:7312
│  │     │  ├─ 🔄 تلاش مجدد (admin:<a>:<b>) — handled in admin-permissions.ts:120
│  │     │  ├─ ↩️ بازگشت (admin:s:<b>) — handled in admin.ts:6879
│  │     │  └─ {a === "ssync" ? «🔄 بروزرسانی» : «🔄 بروزرسانی»} (admin:<a>:<b>) — handled in admin-permissions.ts:120
│  │     ├─ 🔄 همگام‌سازی (admin:ssync:<id>) — handled in admin.ts:6898
│  │     │  ├─ 🩺 سلامت سرور (admin:xtest:<serverId>) — handled in admin.ts:7312
│  │     │  ├─ 🔄 تلاش مجدد (admin:<a>:<b>) — handled in admin-permissions.ts:120
│  │     │  ├─ ↩️ بازگشت (admin:s:<b>) — handled in admin.ts:6879
│  │     │  └─ {a === "ssync" ? «🔄 بروزرسانی» : «🔄 بروزرسانی»} (admin:<a>:<b>) — handled in admin-permissions.ts:120
│  │     ├─ 🔗 ارسال دوباره لینک اشتراک (admin:sresend:<id>) — handled in admin.ts:7441
│  │     │  ├─ {KEEP_ROW}↩️ بازگشت (admin:s:<id>) — handled in admin.ts:6879 ↺
│  │     │  ├─ {KEEP_ROW}⏸ توقف سرویس (admin:sstop:<id>) — handled in admin.ts:7077
│  │     │  ├─ ♻️ تمدید سرویس (admin:sren:<id>) — handled in admin.ts:6966
│  │     │  ├─ {KEEP_ROW}🗑 حذف سرویس (admin:sdel:<id>) — handled in admin.ts:7078
│  │     │  └─ ↩️ بازگشت (admin:s:<id>) — handled in admin.ts:6879 ↺
│  │     ├─ ⚙️ عملیات سرویس (admin:sact:<id>) — handled in admin.ts:6889
│  │     │  ├─ {KEEP_ROW}↩️ بازگشت (admin:s:<id>) — handled in admin.ts:6879 ↺
│  │     │  ├─ {KEEP_ROW}⏸ توقف سرویس (admin:sstop:<id>) — handled in admin.ts:7077
│  │     │  ├─ ♻️ تمدید سرویس (admin:sren:<id>) — handled in admin.ts:6966
│  │     │  ├─ {KEEP_ROW}🗑 حذف سرویس (admin:sdel:<id>) — handled in admin.ts:7078
│  │     │  └─ ↩️ بازگشت (admin:s:<id>) — handled in admin.ts:6879 ↺
│  │     └─ ↩️ بازگشت (admin:svcs) — handled in admin.ts:6869 ↺
│  ├─ ⌛ منقضی (admin:sl:expired:0) — handled in admin.ts:6875
│  │  └─ {serviceItemLabel(s.publicId)} (admin:s:<id>) — handled in admin.ts:6879 ↺
│  ├─ 🟡 در حال پردازش (admin:sl:provisioning:0) — handled in admin.ts:6875
│  │  └─ {serviceItemLabel(s.publicId)} (admin:s:<id>) — handled in admin.ts:6879 ↺
│  └─ ↩️ بازگشت (admin:home) — handled in admin.ts:6566
├─ 🛒 سفارش‌ها (admin:ord) — handled in admin.ts:7612
│  ├─ 📋 همه سفارش‌ها (admin:ol:all:0) — handled in admin.ts:7615
│  │  ├─ {orderItemLabel(s.publicId, s.status)} (admin:o:<id>) — handled in admin.ts:7618
│  │  │  ├─ 📦 جزئیات سرویس (admin:s:<id>) — handled in admin.ts:6879 ↺
│  │  │  ├─ ↩️ لغو و بازگشت وجه (admin:ocan:<id>) — handled in admin.ts:7621
│  │  │  └─ ↩️ بازگشت (admin:ord) — handled in admin.ts:7612 ↺
│  │  └─ ↩️ بازگشت (admin:ord) — handled in admin.ts:7612 ↺
│  ├─ 💵 پرداخت‌شده (admin:ol:paid:0) — handled in admin.ts:7615
│  │  ├─ {orderItemLabel(s.publicId, s.status)} (admin:o:<id>) — handled in admin.ts:7618 ↺
│  │  └─ ↩️ بازگشت (admin:ord) — handled in admin.ts:7612 ↺
│  ├─ 🟡 در حال پردازش (admin:ol:provisioning:0) — handled in admin.ts:7615
│  │  ├─ {orderItemLabel(s.publicId, s.status)} (admin:o:<id>) — handled in admin.ts:7618 ↺
│  │  └─ ↩️ بازگشت (admin:ord) — handled in admin.ts:7612 ↺
│  ├─ 🔴 ناموفق (admin:ol:failed:0) — handled in admin.ts:7615
│  │  ├─ {orderItemLabel(s.publicId, s.status)} (admin:o:<id>) — handled in admin.ts:7618 ↺
│  │  └─ ↩️ بازگشت (admin:ord) — handled in admin.ts:7612 ↺
│  └─ ↩️ بازگشت (admin:home) — handled in admin.ts:6566
├─ 💰 مالی (admin:fin) — handled in admin.ts:7540
│  ├─ {KEEP_ROW}💳 پرداخت‌ها (admin:fpay:0) — handled in admin.ts:7598
│  │  ├─ {KEEP_ROW}🟡 در انتظار (admin:fpay:pending:0) — handled in admin.ts:7598
│  │  │  ├─ ✅ تأییدشده (admin:fpay:approved:0) — handled in admin.ts:7598
│  │  │  │  ├─ {KEEP_ROW}🟡 در انتظار (admin:fpay:pending:0) — handled in admin.ts:7598 ↺
│  │  │  │  ├─ {KEEP_ROW}🔴 ردشده (admin:fpay:rejected:0) — handled in admin.ts:7598
│  │  │  │  ├─ همه (admin:fpay:0) — handled in admin.ts:7598 ↺
│  │  │  │  ├─ {KEEP_ROW}{paymentListLabel(p.status, p.public_id)} (admin:pay:<id>) — handled in admin-permissions.ts:120
│  │  │  │  └─ ↩️ بازگشت (admin:fin) — handled in admin.ts:7540 ↺
│  │  │  ├─ {KEEP_ROW}🔴 ردشده (admin:fpay:rejected:0) — handled in admin.ts:7598
│  │  │  │  ├─ {KEEP_ROW}🟡 در انتظار (admin:fpay:pending:0) — handled in admin.ts:7598 ↺
│  │  │  │  ├─ ✅ تأییدشده (admin:fpay:approved:0) — handled in admin.ts:7598 ↺
│  │  │  │  ├─ همه (admin:fpay:0) — handled in admin.ts:7598 ↺
│  │  │  │  ├─ {KEEP_ROW}{paymentListLabel(p.status, p.public_id)} (admin:pay:<id>) — handled in admin-permissions.ts:120
│  │  │  │  └─ ↩️ بازگشت (admin:fin) — handled in admin.ts:7540 ↺
│  │  │  ├─ همه (admin:fpay:0) — handled in admin.ts:7598 ↺
│  │  │  ├─ {KEEP_ROW}{paymentListLabel(p.status, p.public_id)} (admin:pay:<id>) — handled in admin-permissions.ts:120
│  │  │  └─ ↩️ بازگشت (admin:fin) — handled in admin.ts:7540 ↺
│  │  ├─ ✅ تأییدشده (admin:fpay:approved:0) — handled in admin.ts:7598 ↺
│  │  ├─ {KEEP_ROW}🔴 ردشده (admin:fpay:rejected:0) — handled in admin.ts:7598 ↺
│  │  ├─ {KEEP_ROW}{paymentListLabel(p.status, p.public_id)} (admin:pay:<id>) — handled in admin-permissions.ts:120 ↺
│  │  └─ ↩️ بازگشت (admin:fin) — handled in admin.ts:7540 ↺
│  ├─ 🧾 تراکنش‌ها (admin:ftx:0) — handled in admin.ts:7585
│  │  ├─ 👤 پروفایل کاربر (admin:u:<profileOf>) — handled in admin.ts:6617
│  │  │  ├─ 📦 سرویس‌ها (admin:us:<id>:0) — handled in admin.ts:6623 ↺
│  │  │  ├─ 👛 کیف پول (admin:uw:<id>) — handled in admin.ts:6626 ↺
│  │  │  ├─ 🧾 تراکنش‌ها (admin:ut:<id>:0) — handled in admin.ts:6629 ↺
│  │  │  ├─ 🎁 دعوت‌ها (admin:ur:<id>:0) — handled in admin.ts:6643 ↺
│  │  │  ├─ ⚙️ عملیات کاربر (admin:ua:<id>) — handled in admin.ts:6620 ↺
│  │  │  └─ ↩️ بازگشت (admin:users) — handled in admin.ts:6608 ↺
│  │  └─ {txRowLabel(t)} (admin:tx:<id>) — handled in admin.ts:7605
│  │     ├─ 👤 اطلاعات کاربر (admin:u:<userId>) — handled in admin.ts:6617
│  │     │  ├─ 📦 سرویس‌ها (admin:us:<id>:0) — handled in admin.ts:6623 ↺
│  │     │  ├─ 👛 کیف پول (admin:uw:<id>) — handled in admin.ts:6626 ↺
│  │     │  ├─ 🧾 تراکنش‌ها (admin:ut:<id>:0) — handled in admin.ts:6629 ↺
│  │     │  ├─ 🎁 دعوت‌ها (admin:ur:<id>:0) — handled in admin.ts:6643 ↺
│  │     │  ├─ ⚙️ عملیات کاربر (admin:ua:<id>) — handled in admin.ts:6620 ↺
│  │     │  └─ ↩️ بازگشت (admin:users) — handled in admin.ts:6608 ↺
│  │     └─ ↩️ بازگشت (admin:ftx:0) — handled in admin.ts:7585 ↺
│  ├─ {KEEP_ROW}👛 کیف پول (admin:fw) — handled in admin.ts:7602
│  │  └─ ↩️ بازگشت (admin:fin) — handled in admin.ts:7540 ↺
│  ├─ ↩️ بازگشت وجه (admin:fref:0) — handled in admin.ts:7595
│  ├─ {KEEP_ROW}📈 گزارش مالی (admin:rep) — handled in admin-permissions.ts:120
│  └─ ⚙️ تنظیمات کارت (admin:paycfg) — handled in admin-permissions.ts:120
├─ 🖥 سرورها (admin:srvs) — handled in admin.ts:7165
│  ├─ 🖥️ لیست سرورها (admin:srvl) — handled in admin.ts:7168
│  │  ├─ {s.enabled ? srvState(s)[0] : "⚪"} {s.flag} {s.name} (admin:srv:<id>) — handled in admin.ts:7171
│  │  │  ├─ 👥 کاربران (admin:srvu:<id>) — handled in admin.ts:7249
│  │  │  │  ├─ {userItemLabel(nm.get(id) ?? "#" + id)} (admin:u:<id>) — handled in admin.ts:6617 ↺
│  │  │  │  └─ ↩️ بازگشت (admin:srv:<b>) — handled in admin.ts:7171
│  │  │  ├─ 📦 سرویس‌ها (admin:srvsv:<id>:0) — handled in admin.ts:7277
│  │  │  │  └─ {serviceItemLabel(s.publicId)} (admin:s:<id>) — handled in admin.ts:6879 ↺
│  │  │  ├─ 🖥 پنل 3X-UI (admin:x:<id>) — handled in admin.ts:7281
│  │  │  │  ├─ 📡 Inbounds (admin:xi:<b>) — handled in admin.ts:7307
│  │  │  │  ├─ 👤 Clients (admin:xc:<b>) — handled in admin.ts:7308
│  │  │  │  ├─ 📶 Traffic (admin:xt:<b>) — handled in admin.ts:7309
│  │  │  │  ├─ 🧪 تست اتصال (admin:xtest:<b>) — handled in admin.ts:7312
│  │  │  │  └─ ↩️ بازگشت (admin:srv:<b>) — handled in admin.ts:7171
│  │  │  ├─ 🩺 سلامت (admin:xtest:<id>) — handled in admin.ts:7312
│  │  │  │  ├─ 🔄 همگام‌سازی (admin:xtest:<b>) — handled in admin.ts:7312
│  │  │  │  ├─ ↩️ بازگشت (admin:srv:<b>) — handled in admin.ts:7171
│  │  │  │  └─ 🔄 تلاش مجدد (admin:xtest:<b>) — handled in admin.ts:7312
│  │  │  ├─ ⚙️ تنظیمات سرور (admin:srva:<id>) — handled in admin.ts:7343
│  │  │  │  ├─ {s.enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} (admin:srvtg:<id>) — handled in admin.ts:7346
│  │  │  │  ├─ {KEEP_ROW}↩️ بازگشت (admin:srv:<id>) — handled in admin.ts:7171 ↺
│  │  │  │  └─ 🗑 حذف سرور (admin:srvdel:<id>) — handled in admin.ts:7498
│  │  │  └─ ↩️ بازگشت (admin:srvl) — handled in admin.ts:7168 ↺
│  │  └─ ↩️ بازگشت (admin:srvs) — handled in admin.ts:7165 ↺
│  ├─ ➕ افزودن سرور (admin:srvadd) — handled in admin-permissions.ts:120
│  ├─ 🩺 سلامت سرورها (admin:srvh) — handled in admin.ts:7174
│  │  └─ ↩️ بازگشت (admin:srvs) — handled in admin.ts:7165 ↺
│  ├─ 🔄 همگام‌سازی (admin:srvsync) — handled in admin.ts:7199
│  │  └─ ↩️ بازگشت (admin:srvs) — handled in admin.ts:7165 ↺
│  └─ ↩️ بازگشت (admin:home) — handled in admin.ts:6566
├─ 💬 پشتیبانی (admin:spc) — handled in admin-permissions.ts:120
├─ 🎯 تشویقی (admin:growth) — handled in admin.ts:7912
│  ├─ 🎟 تخفیف‌ها (admin:dc) — handled in admin-permissions.ts:120
│  ├─ 🧪 تست رایگان (admin:tr) — handled in admin.ts:7925
│  ├─ 🎁 دعوت دوستان (admin:ref) — handled in admin.ts:8215
│  │  ├─ 👤 دعوت‌کنندگان (admin:refl) — handled in admin.ts:8261
│  │  │  ├─ 👤 {esc(nm.get(id) ?? "#" + id)}: {fa(cnt)} دعوت (admin:u:<id>) — handled in admin.ts:6617 ↺
│  │  │  └─ ↩️ بازگشت (admin:ref) — handled in admin.ts:8215 ↺
│  │  ├─ 💵 پاداش‌ها (admin:refrw:0) — handled in admin.ts:8292
│  │  │  ├─ ✅ {first(r.referrer_user_id)} ← {first(r.referred_user_id)} · {fa(Number(r.reward_amount_toman ?? 0))} (admin:ref) — handled in admin.ts:8215 ↺
│  │  │  └─ ↩️ بازگشت (admin:ref) — handled in admin.ts:8215 ↺
│  │  ├─ ⚙️ تنظیمات پاداش (admin:refset) — handled in admin.ts:8218
│  │  │  ├─ ✏️ تغییر مبلغ پاداش (admin:refsetamt) — handled in admin.ts:8255
│  │  │  ├─ {st.enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} (admin:refsettgl) — handled in admin.ts:8221
│  │  │  │  ├─ ✏️ تغییر مبلغ پاداش (admin:refsetamt) — handled in admin.ts:8255 ↺
│  │  │  │  ├─ ↩️ بازگشت (admin:ref) — handled in admin.ts:8215 ↺
│  │  │  │  └─ ⚪ تأیید غیرفعال‌سازی (admin:refsettgloff) — handled in admin.ts:8248
│  │  │  └─ ↩️ بازگشت (admin:ref) — handled in admin.ts:8215 ↺
│  │  └─ ↩️ بازگشت (admin:growth) — handled in admin.ts:7912 ↺
│  └─ ↩️ بازگشت (admin:home) — handled in admin.ts:6566
├─ 📣 اطلاع‌رسانی (admin:comms) — handled in admin.ts:7915
│  ├─ 🎉 پیام تشکر (admin:ty) — handled in admin.ts:7921
│  │  ├─ 🖼️ تغییر تصویر (admin:tyimg) — handled in admin.ts:7997
│  │  │  ├─ 🗑️ حذف تصویر (admin:tyimgdel) — handled in admin.ts:8013
│  │  │  │  ├─ 🖼️ تغییر تصویر (admin:tyimg) — handled in admin.ts:7997 ↺
│  │  │  │  ├─ 📝 ویرایش متن (admin:tytxt) — handled in admin.ts:8021
│  │  │  │  ├─ 👁️ پیش‌نمایش (admin:typrev) — handled in admin.ts:8034
│  │  │  │  ├─ ⚪ غیرفعال کردن (admin:tytg) — handled in admin.ts:8048
│  │  │  │  ├─ 🟢 فعال کردن (admin:tytg) — handled in admin.ts:8048
│  │  │  │  └─ ↩️ بازگشت (admin:comms) — handled in admin.ts:7915 ↺
│  │  │  └─ ↩️ بازگشت (admin:ty) — handled in admin.ts:7921 ↺
│  │  ├─ 📝 ویرایش متن (admin:tytxt) — handled in admin.ts:8021
│  │  ├─ 👁️ پیش‌نمایش (admin:typrev) — handled in admin.ts:8034
│  │  │  ├─ ↩️ بازگشت (admin:ty) — handled in admin.ts:7921 ↺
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
│  │  │  ├─ 🖼️ تغییر تصویر (admin:tyimg) — handled in admin.ts:7997 ↺
│  │  │  ├─ 📝 ویرایش متن (admin:tytxt) — handled in admin.ts:8021 ↺
│  │  │  ├─ ⚪ غیرفعال کردن (admin:tytg) — handled in admin.ts:8048
│  │  │  │  ├─ ⚪ تأیید غیرفعال‌سازی (admin:tytgoff) — handled in admin.ts:8070
│  │  │  │  ├─ 🖼️ تغییر تصویر (admin:tyimg) — handled in admin.ts:7997 ↺
│  │  │  │  ├─ 📝 ویرایش متن (admin:tytxt) — handled in admin.ts:8021 ↺
│  │  │  │  ├─ 👁️ پیش‌نمایش (admin:typrev) — handled in admin.ts:8034 ↺
│  │  │  │  └─ ↩️ بازگشت (admin:comms) — handled in admin.ts:7915 ↺
│  │  │  ├─ 🟢 فعال کردن (admin:tytg) — handled in admin.ts:8048 ↺
│  │  │  └─ ↩️ بازگشت (admin:comms) — handled in admin.ts:7915 ↺
│  │  ├─ ⚪ غیرفعال کردن (admin:tytg) — handled in admin.ts:8048 ↺
│  │  ├─ 🟢 فعال کردن (admin:tytg) — handled in admin.ts:8048 ↺
│  │  └─ ↩️ بازگشت (admin:comms) — handled in admin.ts:7915 ↺
│  ├─ 📢 اعلان همگانی (admin:bc) — handled in admin.ts:7918
│  │  ├─ 📢 ارسال اعلان (admin:bcnew) — handled in admin.ts:8076
│  │  │  ├─ 👤 همه کاربران (admin:bca:all) — handled in admin.ts:8102
│  │  │  ├─ 📦 دارای سرویس (admin:bca:svc) — handled in admin.ts:8102
│  │  │  └─ ⚪ بدون سرویس (admin:bca:nosvc) — handled in admin.ts:8102
│  │  ├─ 📊 گزارش ارسال (admin:bcrep) — handled in admin.ts:8186
│  │  │  └─ ↩️ بازگشت (admin:bc) — handled in admin.ts:7918 ↺
│  │  └─ ↩️ بازگشت (admin:comms) — handled in admin.ts:7915 ↺
│  ├─ 📌 عضویت اجباری (admin:fc) — handled in admin-permissions.ts:120
│  └─ ↩️ بازگشت (admin:home) — handled in admin.ts:6566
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
[L65] <b>📱 QR‏ اشتراک سرویس</b>
[L67] این کد شامل همان کانفیگ سرویس شماست؛ فقط کافی است آن را اسکن کنید.
[L69] 🎯 برنامه VPN‏ خود را باز کنید
[L70] ➕ گزینه «افزودن با QR‏» یا «Scan‏» را انتخاب کنید
[L71] 📸 دوربین را روی تصویر بگیرید
[L73] 💡 سرویس به‌صورت خودکار و بدون نیاز به کپی لینک اضافه می‌شود.
[L76] <b>📱 Subscription QR</b>
[L78] This code contains your service config — just scan it.
[L80] 🎯 Open your VPN app
[L81] ➕ Choose “Add via QR” or “Scan”
[L82] 📸 Point the camera at the image
[L84] 💡 The service is added automatically, no link copying needed.
```

#### money()
**File:** `src/lib/bot/admin.ts`

```
[L195] {fa(v)} تومان
```

#### gbOf()
**File:** `src/lib/bot/admin.ts`

```
[L196] {FA_DEC.format(bytes / 1024 ** 3)} GB
```

#### serviceBytes()
**File:** `src/lib/bot/admin.ts`

```
[L201] {SERVICE_VOLUME.format(bytes / 1024 ** 3)} گیگابایت
[L202] {SERVICE_VOLUME.format(bytes / 1024 ** 2)} مگابایت
```

#### serviceVolume()
**File:** `src/lib/bot/admin.ts`

```
[L203] {SERVICE_VOLUME.format(s.volumeGb)} گیگابایت
```

#### code()
**File:** `src/lib/bot/admin.ts`

```
[L209] <code>{esc(s)}</code>
```

#### ms()
**File:** `src/lib/bot/admin.ts`

```
[L210] {fa(v)}ms
```

#### when()
**File:** `src/lib/bot/admin.ts`

```
[L233] ‏{JDATE.format(d)} - {JTIME.format(d)}
```

#### shortWhen()
**File:** `src/lib/bot/admin.ts`

```
[L235] ‏{JSHORT.format(d)} - {JTIME.format(d)}
```

#### BACK()
**File:** `src/lib/bot/admin.ts`

```
[L245] ↩️ بازگشت
```

#### CANCEL()
**File:** `src/lib/bot/admin.ts`

```
[L246] ❌ انصراف
```

**Buttons:**
```
[ ❌ انصراف ] → admin:cancel
```

#### HOME()
**File:** `src/lib/bot/admin.ts`

```
[L247] 🏠 منوی اصلی
```

**Buttons:**
```
[ 🏠 منوی اصلی ] → admin:home
```

#### REFRESH()
**File:** `src/lib/bot/admin.ts`

```
[L248] 🔄 بروزرسانی
```

#### RETRY()
**File:** `src/lib/bot/admin.ts`

```
[L249] 🔄 تلاش مجدد
```

#### M()
**File:** `src/lib/bot/admin.ts`

```
[L292] <b>{markTitle(inner)}</b>
```

#### R()
**File:** `src/lib/bot/admin.ts`

```
[L302] {emoji} {label}: {typeof value === "number" ? fa(value) : value}
```

#### tip()
**File:** `src/lib/bot/admin.ts`

```
[L303] 💡 {t}
```

#### warn()
**File:** `src/lib/bot/admin.ts`

```
[L304] ⚠️ {t}
```

#### ACCESS_DENIED()
**File:** `src/lib/bot/admin.ts`

```
[L307] ❌ دسترسی مجاز نیست
[L308] شما اجازه دسترسی به این بخش را ندارید.
[L310] این بخش فقط برای مدیر سیستم در دسترس است.
```

#### pagerRow()
**File:** `src/lib/bot/admin.ts`

```
[L333] ◀️ قبلی
[L333] {base}:{page - 1}
[L334] بعدی ▶️
[L334] {base}:{page + 1}
```

#### countRows()
**File:** `src/lib/bot/admin.ts`

```
[L339] 🔢
[L339] تعداد کل
[L340] 📄
[L340] صفحه
[L340] {fa(page + 1)} از {fa(pages(total, size))}
```

#### MAIN()
**File:** `src/lib/bot/admin.ts`

```
[L348] 🔍 جست‌وجو
[L349] 👤 کاربران
[L350] 📦 سرویس‌ها
[L351] 🛒 سفارش‌ها
[L352] 💰 مالی
[L353] 🖥 سرورها
[L354] 💬 پشتیبانی
[L355] 🎯 تشویقی
[L356] 📣 اطلاع‌رسانی
[L357] ⚙️ تنظیمات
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
[L360] 🚪 خروج از پنل
```

**Buttons:**
```
[ 🚪 خروج از پنل ] → admin:logout
```

#### RELOCATED_LABELS()
**File:** `src/lib/bot/admin.ts`

```
[L382] 🎟 تخفیف‌ها
[L383] 🧪 تست رایگان
[L384] 🎁 دعوت‌ها
[L385] 🎉 پیام تشکر بعد از خرید
[L386] 📢 اعلان‌ها
[L387] 📌 عضویت اجباری
[L388] 👥 مدیران
[L389] 🔍 جستجو
[L390] 📈 بازاریابی و رشد
[L391] 💬 ارتباط با کاربران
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
[L584] {u.firstName}{u.lastName ? " " + u.lastName : ""}
```

#### names()
**File:** `src/lib/bot/admin.ts`

```
[L607] {r.first_name}{r.last_name ? " " + r.last_name : ""}
```

#### SVC()
**File:** `src/lib/bot/admin.ts`

```
[L611] 🟢
[L611] فعال
[L612] ⚪
[L612] منقضی
[L613] 🟡
[L613] در حال پردازش
[L614] 🟡
[L614] منتظر
[L615] 🔴
[L615] ناموفق
[L616] ⚪
[L616] متوقف
```

#### svcE()
**File:** `src/lib/bot/admin.ts`

```
[L618] ⚪
```

#### TK()
**File:** `src/lib/bot/admin.ts`

```
[L621] 🟢
[L621] باز
[L622] 🟡
[L622] در حال بررسی
[L623] 🟡
[L623] منتظر کاربر
[L624] 🟢
[L624] حل‌شده
[L625] ⚪
[L625] بسته
```

#### PRIO()
**File:** `src/lib/bot/admin.ts`

```
[L627] کم
[L627] عادی
[L627] زیاد
[L627] فوری
```

#### TXT()
**File:** `src/lib/bot/admin.ts`

```
[L629] واریز
[L630] خرید سرویس
[L631] تمدید سرویس
[L632] بازگشت وجه
[L633] اصلاح مدیر
[L634] پاداش دعوت
```

#### PAY()
**File:** `src/lib/bot/admin.ts`

```
[L637] 🟡
[L637] در انتظار
[L638] 🟢
[L638] پرداخت‌شده
[L639] 🔴
[L639] ناموفق
[L640] ⚪
[L640] منقضی
[L641] ⚪
[L641] بازگشتی
```

#### srvState()
**File:** `src/lib/bot/admin.ts`

```
[L646] ⚪
[L646] بررسی نشده
[L647] 🔴
[L647] قطع
[L649] 🟢
[L649] متصل
[L651] 🕐
[L651] بررسی نشده
[L652] 🔴
[L652] قطع
```

#### consoleText()
**File:** `src/lib/bot/admin.ts`

```
[L704] داده‌ای ثبت نشده
[L710] ⚙️ کنسول مدیریت ApexNet
[L711] خلاصه‌ی وضعیت زنده‌ی سامانه.
[L714] 🌐 سرورهای فعال : {fa(s[0])}
[L715] 👤 کاربران فعال : {fa(s[2])} عضو
[L716] 🧾 سفارش‌های در صف : {fa(s[3])}
[L717] 💰 فروش امروز : {fa(s[4])} تومان
[L718] 📈 روند ۷ روز اخیر : {weekTrend}
[L719] 🟢 وضعیت کلی : کاملاً پایدار
[L719] 🟠 وضعیت کلی : نیازمند بررسی
[L722] 💡 برای مدیریت، از دکمه‌های زیر استفاده کنید.
[L725] ⚙️ کنسول مدیریت ApexNet
[L726] خلاصه‌ی وضعیت زنده‌ی سامانه.
[L728] 📊 دریافت آمار زنده سامانه با خطا مواجه شد. چند لحظه بعد دوباره تلاش کنید.
```

#### usersHome()
**File:** `src/lib/bot/admin.ts`

```
[L769] 👤 مدیریت کاربران
[L770] جستجو، بررسی و مدیریت کاربران ربات.
[L773] 👤
[L773] کل کاربران
[L774] 🟢
[L774] فعال
[L775] ⚪
[L775] مسدود
[L776] 🆕
[L776] جدید ۷ روز اخیر
[L780] هنوز کاربری در سیستم ثبت نشده است.
[L782] {fa(blocked)} کاربر مسدود وجود دارد.
[L783] هیچ کاربر مسدودی وجود ندارد.
[L786] 🔎 جستجوی کاربر
[L788] 🟢 کاربران فعال
[L789] ⚪ کاربران مسدود
[L791] 🆕 کاربران جدید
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
[L798] 🔎 جستجوی کاربر
[L799] یکی از مشخصات زیر را ارسال کنید.
[L802] 🆔
[L802] شناسه تلگرام
[L803] 🆔
[L803] شناسه داخلی
[L804] 👤
[L804] نام کاربری
[L804] @username
[L805] 👤
[L805] نام یا نام خانوادگی
[L805] علی
[L808] ارقام فارسی هم پذیرفته می‌شوند.
```

#### usersList()
**File:** `src/lib/bot/admin.ts`

```
[L822] 🟢 کاربران فعال
[L824] ⚪ کاربران مسدود
[L825] 🆕 کاربران جدید
[L829] {u.firstName}{u.lastName ? " " + u.lastName : ""}
[L840] فهرست کاربران بر اساس فیلتر انتخابی.
[L843] برای مشاهده پروفایل روی نام کاربر بزنید.
[L844] کاربری در این بخش وجود ندارد.
```

**Buttons:**
```
[ {userItemLabel(`${u.firstName}${u.lastName ? " " + u.lastName : ""}`)} ] → admin:u:{u.id}
```

#### userDetail()
**File:** `src/lib/bot/admin.ts`

```
[L862] 👤 پروفایل کاربر
[L863] اطلاعات و وضعیت حساب کاربر.
[L866] 🆔
[L866] شناسه تلگرام
[L867] 👤
[L867] نام کاربری
[L867] ندارد
[L868] 👤
[L868] نام
[L869] 📅
[L869] عضویت
[L870] ⚪
[L870] 🟢
[L870] وضعیت
[L870] مسدود
[L870] فعال
[L873] 📦
[L873] سرویس‌ها
[L873] {fa(active)} فعال از {fa(total)}
[L874] 👛
[L874] موجودی کیف پول
[L875] 🎁
[L875] دعوت موفق
[L880] این کاربر مسدود است.
[L882] این کاربر هنوز سرویسی خریداری نکرده است.
[L884] این کاربر سرویس فعالی ندارد.
[L885] این کاربر سرویس فعال دارد.
[L890] 📦 سرویس‌ها
[L891] 👛 کیف پول
[L894] 🧾 تراکنش‌ها
[L895] 🎁 دعوت‌ها
[L897] ⚙️ عملیات کاربر
```

**Buttons:**
```
[ 📦 سرویس‌ها ] → admin:us:{id}:0
[ 👛 کیف پول ] → admin:uw:{id}
[ 🧾 تراکنش‌ها ] → admin:ut:{id}:0
[ 🎁 دعوت‌ها ] → admin:ur:{id}:0
[ ⚙️ عملیات کاربر ] → admin:ua:{id}
```

#### userNotFound()
**File:** `src/lib/bot/admin.ts`

```
[L904] ℹ️ کاربر پیدا نشد
[L905] کاربر مورد نظر در سیستم وجود ندارد.
[L907] شناسه کاربر را بررسی کنید.
```

#### userActKb()
**File:** `src/lib/bot/admin.ts`

```
[L913] ✏️ ویرایش زبان
[L914] ✉️ ارسال پیام
[L918] 🔓 رفع مسدودی
[L919] 🚫 مسدود کردن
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
[L931] ⚙️ عملیات کاربر
[L932] عملیات مدیریتی برای {payUserName(u)}.
[L936] ⚪
[L936] 🟢
[L937] وضعیت
[L938] مسدود
[L938] فعال
[L940] 🌐
[L940] زبان
[L940] فارسی
[L943] مسدودسازی و رفع مسدودی نیاز به تأیید دارد.
```

#### userServices()
**File:** `src/lib/bot/admin.ts`

```
[L964] 📦 سرویس‌های کاربر
[L965] فهرست سرویس‌های {payUserName(u)}.
[L967] برای مشاهده جزئیات روی هر مورد بزنید.
[L967] این کاربر هنوز سرویسی ندارد.
```

**Buttons:**
```
[ {serviceItemLabel(s.publicId)} ] → admin:s:{s.id}
```

#### walletKb()
**File:** `src/lib/bot/admin.ts`

```
[L980] ➕ افزایش موجودی
[L981] ➖ کاهش موجودی
[L983] 🧾 تاریخچه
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
[L990] 👤 پروفایل کاربر
```

**Buttons:**
```
[ 👤 پروفایل کاربر ] → admin:u:{id}
```

#### userWallet()
**File:** `src/lib/bot/admin.ts`

```
[L1011] 👛 کیف پول کاربر
[L1012] وضعیت مالی {payUserName(u)}.
[L1015] 👛
[L1015] موجودی فعلی
[L1016] 💵
[L1016] مجموع واریز
[L1017] 💵
[L1017] مجموع برداشت
[L1018] 🧾
[L1018] آخرین تراکنش
[L1018] {TXT[l.type] ?? l.type} · {day(l.createdAt)}
[L1018] ندارد
[L1021] اصلاح موجودی در تاریخچه ثبت می‌شود.
```

#### TX_SHORT()
**File:** `src/lib/bot/admin.ts`

```
[L1029] 💳
[L1029] شارژ
[L1030] 🛒
[L1030] خرید
[L1031] 🔄
[L1031] تمدید
[L1032] ↩️
[L1032] بازگشت
[L1033] 🎁
[L1033] دعوت
```

#### txRowLabel()
**File:** `src/lib/bot/admin.ts`

```
[L1041] ➖
[L1041] ➕
[L1041] اصلاح
[L1042] 🧾
[L1043] {icon} {fa(Math.abs(t.amountToman))} | {label} | {short(t.createdAt)}
```

#### txListKb()
**File:** `src/lib/bot/admin.ts`

```
[L1060] ◀️ قبلی
[L1060] {opts.base}:{opts.page - 1}
[L1061] {fa(opts.page + 1)} / {fa(n)}
[L1062] بعدی ▶️
[L1062] {opts.base}:{opts.page + 1}
[L1068] 👤 پروفایل کاربر
```

**Buttons:**
```
[ 👤 پروفایل کاربر ] → admin:u:{opts.profileOf}
[ {txRowLabel(t)} ] → admin:tx:{t.id}
```

#### txList()
**File:** `src/lib/bot/admin.ts`

```
[L1098] فهرست همه‌ی تراکنش‌های مالی کاربران.
[L1099] 📄
[L1099] صفحه
[L1099] {fa(opts.page + 1)} از {fa(pages(total, TX_PAGE))}
[L1102] برای دیدن جزئیات هر تراکنش، روی آن بزنید.
[L1103] برای مشاهده جزئیات روی هر مورد بزنید.
[L1108] ℹ️ تراکنشی ثبت نشده است
[L1111] با ثبت اولین تراکنش، در همین‌جا نشان داده می‌شود.
[L1117] تراکنشی ثبت نشده است.
```

#### txDetail()
**File:** `src/lib/bot/admin.ts`

```
[L1137] ℹ️ تراکنش پیدا نشد
[L1138] تراکنش مورد نظر در سیستم وجود ندارد.
[L1140] شناسهٔ تراکنش را بررسی کنید.
[L1155] {TXT[t.type] ?? t.type} {code(s.public_id)}
[L1156] اصلاح موجودی توسط مدیر
[L1160] 🧾 جزئیات تراکنش
[L1161] اطلاعات کامل تراکنش.
[L1164] 🆔
[L1164] شناسه
[L1165] 🧾
[L1165] نوع
[L1166] 👤
[L1166] کاربر
[L1166] #{u?.telegramId ?? t.userId}
[L1167] 📅
[L1167] تاریخ
[L1168] 💵
[L1168] مبلغ
[L1169] 📝
[L1169] توضیحات
[L1172] برای بررسی سابقهٔ کامل، پروفایل کاربر را ببینید.
[L1174] 👤 اطلاعات کاربر
```

**Buttons:**
```
[ 👤 اطلاعات کاربر ] → admin:u:{t.userId}
```

#### userReferrals()
**File:** `src/lib/bot/admin.ts`

```
[L1194] 🎁 دعوت‌های کاربر
[L1195] فهرست دعوت‌های {payUserName(u)}.
[L1197] این کاربر هنوز کسی را دعوت نکرده است.
```

**Buttons:**
```
[ {userItemLabel(nm.get(x.referred_user_id) ?? "#" + x.referred_user_id)} ] → admin:u:{x.referred_user_id}
```

#### servicesHome()
**File:** `src/lib/bot/admin.ts`

```
[L1224] 📦 مدیریت سرویس‌ها
[L1225] جستجو و مدیریت سرویس‌های کاربران.
[L1228] 📦
[L1228] کل سرویس‌ها
[L1229] 🟢
[L1229] فعال
[L1230] ⌛
[L1230] منقضی
[L1231] 🟡
[L1231] در حال پردازش
[L1235] هنوز سرویسی ثبت نشده است.
[L1237] {fa(p)} سرویس در انتظار پردازش است.
[L1238] {fa(a)} سرویس فعال در سیستم وجود دارد.
[L1241] 🔎 جستجوی سرویس
[L1243] 🟢 فعال
[L1244] ⌛ منقضی
[L1246] 🟡 در حال پردازش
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
[L1277] 💳 | {r.public_id} | {PAY[r.status]?.[0] ?? "⚪"}
[L1290] 🎫 | {r.public_id}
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
[L1297] 🔎 جستجوی سرویس
[L1298] یکی از مشخصات زیر را ارسال کنید.
[L1301] 🆔
[L1301] شناسه سرویس، سفارش، پرداخت یا درخواست
[L1302] 🆔
[L1302] UUID کامل یا ۸ کاراکتر اول
[L1303] 📧
[L1303] ایمیل کلاینت
[L1303] user@apex
[L1306] شناسه را می‌توان با حروف کوچک، بدون خط تیره یا فقط با عدد هم فرستاد (مثلاً ax456566).
```

#### servicesList()
**File:** `src/lib/bot/admin.ts`

```
[L1329] 📦 سرویس‌های سرور
[L1330] {svcE(status)} سرویس‌های {status === "active" ? "فعال" : status === "expired" ? "منقضی" : "در حال پردازش"}
[L1335] فهرست سرویس‌های ثبت‌شده روی این سرور.
[L1335] فهرست سرویس‌ها بر اساس وضعیت.
[L1337] برای مشاهده جزئیات روی هر سرویس بزنید.
[L1337] سرویسی در این بخش وجود ندارد.
```

**Buttons:**
```
[ {serviceItemLabel(s.publicId)} ] → admin:s:{s.id}
```

#### serviceNotFound()
**File:** `src/lib/bot/admin.ts`

```
[L1349] ℹ️ سرویس پیدا نشد
[L1350] سرویس مورد نظر در سیستم وجود ندارد.
[L1352] شناسه سرویس را بررسی کنید.
```

#### serviceKb()
**File:** `src/lib/bot/admin.ts`

```
[L1358] 👤 اطلاعات کاربر
[L1359] 📶 مصرف
[L1362] 🔗 وضعیت 3X-UI
[L1363] 🔄 همگام‌سازی
[L1365] 🔗 ارسال دوباره لینک اشتراک
[L1366] ⚙️ عملیات سرویس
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
[L1386] 📦 جزئیات سرویس
[L1386] اطلاعات کامل و وضعیت این سرویس.
[L1388] 🆔
[L1388] شناسه
[L1389] 👤
[L1389] کاربر
[L1389] #{s.userId}
[L1390] 🖥
[L1390] سرور
[L1390] {esc(srv.flag)} {esc(srv.name)}
[L1391] وضعیت
[L1394] 📶
[L1394] حجم کل
[L1395] 📉
[L1395] مصرف‌شده
[L1396] 📈
[L1396] باقی‌مانده
[L1399] 📅
[L1399] شروع
[L1400] ⏳
[L1400] پایان
[L1401] 🕒
[L1401] مانده
[L1401] {fa(left)} روز
[L1404] 🔄
[L1404] آخرین همگام‌سازی
[L1405] 🔴
[L1405] خطا
```

#### serviceOperationsText()
**File:** `src/lib/bot/admin.ts`

```
[L1413] ⚙️ عملیات سرویس
[L1414] مدیریت سریع این سرویس.
[L1417] 🆔
[L1417] شناسه
[L1418] وضعیت
[L1419] 👤
[L1419] کاربر
[L1419] #{s.userId}
[L1420] 📶
[L1420] حجم
[L1421] 📅
[L1421] شروع
[L1422] ⏳
[L1422] انقضا
[L1427] سرویس در حال پردازش است؛ از بخش سفارش‌ها می‌توانید آن را لغو کنید.
[L1428] توقف و حذف نیاز به تأیید دارد.
```

#### serviceUsageText()
**File:** `src/lib/bot/admin.ts`

```
[L1437] {"█".repeat(filled)}{"░".repeat(10 - filled)} {fa(percent)}٪
[L1439] 📶 مصرف سرویس
[L1440] مصرف زنده این سرویس از 3X-UI.
[L1443] 🆔
[L1443] شناسه
[L1444] 📦
[L1444] حجم کل
[L1445] 📉
[L1445] مصرف‌شده
[L1446] 📈
[L1446] باقی‌مانده
[L1447] ⏳
[L1447] پایان
[L1451] اطلاعات پس از این بررسی در دیتابیس بروزرسانی شد.
```

#### connFail()
**File:** `src/lib/bot/admin.ts`

```
[L1464] ❌ اتصال برقرار نشد
[L1465] ارتباط با پنل 3X-UI برقرار نشد.
[L1467] آدرس و وضعیت سرور را بررسی کنید.
[L1470] 🩺 سلامت سرور
```

**Buttons:**
```
[ 🩺 سلامت سرور ] → admin:xtest:{serverId}
```

#### actionsKb()
**File:** `src/lib/bot/admin.ts`

```
[L1477] {KEEP_ROW}↩️ بازگشت
[L1481] {KEEP_ROW}⏸ توقف سرویس
[L1482] ♻️ تمدید سرویس
[L1486] {KEEP_ROW}🗑 حذف سرویس
[L1487] ↩️ بازگشت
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
[L1504] 🖥️ مدیریت سرورها
[L1505] مدیریت، مانیتورینگ و همگام‌سازی سرورهای 3X-UI.
[L1508] 🖥️
[L1508] کل سرورها
[L1509] 🟢
[L1509] فعال برای فروش
[L1510] 🟢
[L1510] متصل
[L1511] 🔴
[L1511] نیازمند بررسی
[L1515] هنوز سروری ثبت نشده است؛ از «➕ افزودن سرور» استفاده کنید.
[L1517] {fa(bad)} سرور نیازمند بررسی است.
[L1519] هیچ سروری برای فروش فعال نیست.
[L1520] همه سرورها متصل هستند.
[L1524] 🖥️ لیست سرورها
[L1525] ➕ افزودن سرور
[L1528] 🩺 سلامت سرورها
[L1529] 🔄 همگام‌سازی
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
[L1546] ⚪
[L1546] غیرفعال
[L1547] {esc(s.flag)} {esc(s.name)}
[L1553] 🖥️ لیست سرورها
[L1554] فهرست سرورهای 3X-UI و وضعیت اتصال آن‌ها.
[L1557] هنوز سروری ثبت نشده است.
[L1559] سرورهای قطع را بررسی کنید.
[L1560] برای مشاهده جزئیات روی هر سرور بزنید.
[L1564] {s.enabled ? srvState(s)[0] : "⚪"} {s.flag} {s.name}
```

**Buttons:**
```
[ {s.enabled ? srvState(s)[0] : "⚪"} {s.flag} {s.name} ] → admin:srv:{s.id}
```

#### serverKb()
**File:** `src/lib/bot/admin.ts`

```
[L1575] 👥 کاربران
[L1576] 📦 سرویس‌ها
[L1579] 🖥 پنل 3X-UI
[L1580] 🩺 سلامت
[L1582] ⚙️ تنظیمات سرور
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
[L1588] ℹ️ سرور پیدا نشد
[L1589] سرور مورد نظر در سیستم وجود ندارد.
[L1591] ممکن است سرور حذف شده باشد.
```

#### serverDetailView()
**File:** `src/lib/bot/admin.ts`

```
[L1599] 🟢 سالم
[L1599] ⚪ بررسی نشده
[L1599] 🔴 قطع
[L1602] 🔴 ثبت نشده
[L1604] 🟢 فعال و ثبت‌شده
[L1606] 🟡 ثبت‌شده، ولی غیرفعال
[L1607] ⚪ بررسی نشده
[L1610] ⚠️ اتصال سرور قطع است.
[L1612] اتصال این سرور هنوز بررسی نشده است؛ از «🩺 سلامت» استفاده کنید.
[L1614] ⚠️ اشتراک این سرور مشکل دارد. از «⚙️ تنظیمات سرور» بررسی کنید.
[L1616] ⚪ فروش این سرور غیرفعال است.
[L1617] سرور سالم است و آماده فروش.
[L1619] <b>{esc(s.flag)} {esc(s.name)}</b>
[L1620] اطلاعات و وضعیت سرور.
[L1623] 📍 لوکیشن: {esc(s.location)}
[L1624] 🔌 اتصال 3X-UI: {conn}
[L1625] 🛒 فروش: {s.enabled ? "🟢 فعال" : "🔴 غیرفعال"}
[L1626] 💵 قیمت: {fa(s.pricePerGbDayToman)} تومان / گیگابایت / روز
[L1629] 👥 کاربران: {fa(st.users)}
[L1630] 📦 سرویس‌های فعال: {fa(st.active)}
[L1631] 📊 مصرف: {FA_DEC.format(st.usedBytes / 1024 ** 3)} گیگابایت
[L1633] 📡 اشتراک: {sub}
[L1634] 🕒 آخرین بررسی: {s.lastHealthCheck ? when(s.lastHealthCheck) : "هرگز"}
```

#### xOverview()
**File:** `src/lib/bot/admin.ts`

```
[L1690] ⏳ در حال دریافت اطلاعات از 3X-UI
[L1690] سرور {esc(s.name)}
[L1693] 🔄 همگام‌سازی
[L1697] 🟢
[L1697] ⚪
[L1698] {code("#" + x.id)} {esc(x.remark || "بدون نام")}
[L1699] پورت {fa(x.port)}
[L1705] 📡 Inbounds
[L1706] فهرست Inboundهای سرور {esc(s.name)}.
[L1709] هیچ Inboundی در پنل ثبت نشده است.
[L1711] Inbound فروش {code("#" + s.inboundId)} در پنل وجود دارد.
[L1712] Inbound فروش {code("#" + s.inboundId)} در پنل پیدا نشد.
[L1720] 👤 Clients
[L1720] کلاینت‌های سرور {esc(s.name)}.
[L1722] 🔢
[L1722] کل کلاینت‌ها
[L1723] 🟢
[L1723] فعال
[L1724] ⚪
[L1724] غیرفعال
[L1732] 📶 Traffic
[L1732] ترافیک سرور {esc(s.name)}.
[L1734] ⬆️
[L1734] آپلود
[L1735] ⬇️
[L1735] دانلود
[L1736] 📶
[L1736] مجموع
```

**Buttons:**
```
[ 🔄 همگام‌سازی ] → admin:x{kind}:{id}
```

#### parseSubscriptionLines()
**File:** `src/lib/bot/admin.ts`

```
[L1774] دامنه اشتراک نامعتبر است.
[L1777] پورت باید عددی بین ۱ تا ۶۵۵۳۵ باشد.
[L1780] مسیر اشتراک نامعتبر است.
[L1782] بله
[L1784] خیر
[L1787] TLS باید «بله» یا «خیر» باشد.
```

#### SRV_FIXED_SUB()
**File:** `src/lib/bot/admin.ts`

```
[L1808] بله
```

#### SRV_STEP_DEF()
**File:** `src/lib/bot/admin.ts`

```
[L1845] 🖥
[L1846] نام سرور
[L1847] نام سرور را برای شناسایی بفرستید.
[L1848] نام سرور
[L1849] مثال: {code("Germany-01")}
[L1853] 📍
[L1854] لوکیشن سرور
[L1855] شهر یا کشور سرور را بفرستید.
[L1856] لوکیشن
[L1857] مثال: {code("Frankfurt")}
[L1861] 🏳️
[L1862] پرچم
[L1863] ایموجی پرچم کشور را بفرستید.
[L1864] پرچم
[L1865] مثال: 🇩🇪
[L1869] 🌐
[L1870] آدرس پنل
[L1871] آدرس کامل پنل 3X-UI را همراه با پورت بفرستید.
[L1872] آدرس پنل
[L1873] مثال: {code("https://panel.example.com:2053")}
[L1877] 👤
[L1878] نام کاربری پنل
[L1879] نام کاربری ورود به پنل را بفرستید.
[L1880] نام کاربری
[L1881] مثال: {code("admin")}
[L1885] 🔑
[L1886] رمز پنل
[L1887] رمز ورود به پنل را بفرستید.
[L1888] رمز پنل
[L1889] رمز رمزگذاری می‌شود و پیام شما بلافاصله پاک خواهد شد.
[L1893] 🔗
[L1894] دامنه اشتراک
[L1895] دامنه لینک اشتراک را بفرستید.
[L1896] دامنه اشتراک
[L1897] مثال: {code("sub.example.com")}
[L1901] 🔢
[L1902] شماره ورودی (Inbound)
[L1903] شماره Inbound مورد نظر در پنل را بفرستید.
[L1904] شماره ورودی
[L1905] مثال: {code("1")}
[L1909] 💵
[L1910] قیمت
[L1911] قیمت هر گیگابایت در روز را به تومان بفرستید.
[L1912] قیمت
[L1913] مثال: {code("150")}
```

#### srvLoc()
**File:** `src/lib/bot/admin.ts`

```
[L1916] {d.location ?? ""}{d.flag ? ` ${d.flag}` : ""}
```

#### SRV_CANCEL()
**File:** `src/lib/bot/admin.ts`

```
[L1925] ❌ انصراف
```

**Buttons:**
```
[ ❌ انصراف ] → admin:srvwx
```

#### SRV_BACK_TO_LIST()
**File:** `src/lib/bot/admin.ts`

```
[L1926] ↩️ بازگشت
```

**Buttons:**
```
[ ↩️ بازگشت ] → admin:srvs
```

#### srvCurrent()
**File:** `src/lib/bot/admin.ts`

```
[L1932] رمز قبلی ثبت شده است؛ برای حفظ آن همان رمز را دوباره بفرستید.
[L1933] مقدار فعلی: {code(def.key === "sub" && v === "-" ? "همان دامنه پنل" : String(v))} — همین را دوباره بفرستید یا مقدار جدید بدهید.
```

#### srvStepView()
**File:** `src/lib/bot/admin.ts`

```
[L1937] 🧭 مرحله: {fa(step)} از {fa(SRV_STEPS)}
[L1938] 🖥 نام سرور: انتخاب نشده
[L1940] 🖥 نام سرور: {esc(d.name)}
[L1943] 📍 لوکیشن: انتخاب نشده
[L1944] 📍 لوکیشن: {step >= 4 ? srvLoc(d) : esc(d.location)}
[L1946] {def.emoji} {def.label}: انتخاب نشده
[L1949] <b>{def.emoji} {def.title}</b>
[L1952] 💡 {srvCurrent(step, d) ?? def.hint}
[L1954] ⬅️ قبلی
[L1960] 🌐 همان دامنه پنل
```

**Buttons:**
```
[ ⬅️ قبلی ] → admin:srvwb
[ 🌐 همان دامنه پنل ] → admin:srvwd
```

#### srvConfirmView()
**File:** `src/lib/bot/admin.ts`

```
[L1966] <b>✅ بررسی نهایی</b>
[L1967] اطلاعات سرور را بررسی و تأیید کنید.
[L1969] 🖥 نام سرور: {esc(d.name)}
[L1970] 📍 لوکیشن: {srvLoc(d)}
[L1971] 🌐 آدرس پنل: {code(d.url ?? "")}
[L1972] 👤 نام کاربری: {esc(d.user)}
[L1973] 🔑 رمز پنل: ••••••••
[L1974] 🔗 دامنه اشتراک: {code(srvSubHost(d))}
[L1975] 🔢 شماره ورودی: {esc(d.inbound)}
[L1976] 💵 قیمت: {fa(d.price ?? 0)} تومان / گیگابایت / روز
[L1977] 📡 لینک اشتراک: {code(`${srvSubHost(d)}:2096/sub`)}
[L1978] 🔒 رمزنگاری: بله
[L1980] 💡 مقدارهای ثابت (پورت، مسیر، رمزنگاری) را بعداً از «⚙️ تنظیمات سرور» می‌توانید تغییر دهید.
[L1982] ✅ ثبت سرور
[L1982] ✏️ ویرایش
```

**Buttons:**
```
[ ✅ ثبت سرور ] → admin:srvwok
[ ✏️ ویرایش ] → admin:srvwe
```

#### srvAccept()
**File:** `src/lib/bot/admin.ts`

```
[L1993] ⚠️ مقدار خالی است.
[L2002] ⚠️ ایموجی پرچم بفرستید.
[L2006] ⚠️ آدرس باید با http یا https شروع شود.
[L2011] ⚠️ آدرس پنل نامعتبر است.
[L2014] ⚠️ آدرس پنل نباید شامل رمز یا پارامتر باشد.
[L2030] ⚠️ دامنه معتبر بفرستید.
[L2036] ⚠️ فقط عدد بفرستید.
[L2042] ⚠️ فقط عدد بفرستید.
```

#### srvWizardText()
**File:** `src/lib/bot/admin.ts`

```
[L2071] ℹ️ از دکمه‌های زیر پیام استفاده کنید.
```

#### srvQuickText()
**File:** `src/lib/bot/admin.ts`

```
[L2102] ⚠️ تعداد فیلدها نادرست است ({fa(parts.length)} از ۹ فیلد). {SRV_QUICK_FIELDS}
[L2111] {warning} ({SRV_STEP_DEF[step - 1]!.label})
```

#### srvSave()
**File:** `src/lib/bot/admin.ts`

```
[L2132] 🔁 تلاش دوباره
[L2136] ⏳ در حال تست اتصال
[L2136] ورود به پنل و بررسی Inbound…
[L2166] 🔴 اتصال به پنل ناموفق بود
[L2167] سرور ثبت نشد.
[L2168] ⚠️
[L2168] خطا
[L2169] اطلاعات را بررسی کنید و دوباره تلاش کنید.
[L2191] <b>✅ سرور ثبت شد</b>
[L2192] 🖥 نام سرور: {esc(d.name)}
📍 لوکیشن: {srvLoc(d)}
[L2193] 💡 می‌توانید از بخش «🖥 سرورها» آن را مدیریت کنید.
```

**Buttons:**
```
[ 🔁 تلاش دوباره ] → admin:srvwok
```

#### SRV_QUICK_FIELDS()
**File:** `src/lib/bot/admin.ts`

```
[L2201] نام | لوکیشن | پرچم | آدرس پنل | نام کاربری | رمز | دامنهٔ اشتراک (یا -) | شماره ورودی | قیمت
```

#### srvQuickPrompt()
**File:** `src/lib/bot/admin.ts`

```
[L2204] ⚡ افزودن سریع سرور
[L2205] یک خط با `|` جدا شده بفرستید؛ دقیقاً به همین ترتیب:
[L2208] مثال: {code("Germany-01 | Frankfurt | 🇩🇪 | https://panel.example.com:2053 | admin | Secret123 | - | 1 | 150")} — دامنهٔ اشتراک را «-» بگذارید تا همان آدرس پنل استفاده شود.
```

#### srvWizardRoute()
**File:** `src/lib/bot/admin.ts`

```
[L2222] ➕ افزودن سرور
[L2223] روش افزودن سرور جدید را انتخاب کنید.
[L2226] «مرحله به مرحله» شما را قدم‌به‌قدم راهنمایی می‌کند؛ «افزودن سریع» همهٔ اطلاعات را در یک خط می‌گیرد.
[L2231] 🧙 مرحله به مرحله
[L2232] ⚡ افزودن سریع
[L2241] ⚠️ حساب مدیر پیدا نشد
[L2241] ابتدا /start را ارسال کنید.
[L2249] ⚠️ حساب مدیر پیدا نشد
[L2249] ابتدا /start را ارسال کنید.
[L2263] ❌ عملیات لغو شد.
```

**Buttons:**
```
[ 🧙 مرحله به مرحله ] → admin:srvaddw
[ ⚡ افزودن سریع ] → admin:srvaq
```

#### FR()
**File:** `src/lib/bot/admin.ts`

```
[L2300] {emoji} {label} : {typeof value === "number" ? fa(value) : value}
```

#### userLink()
**File:** `src/lib/bot/admin.ts`

```
[L2304] <a href="tg://user?id={esc(u.telegramId)}">{payUserName(u)}</a>
```

#### span()
**File:** `src/lib/bot/admin.ts`

```
[L2314] {fa(m)} دقیقه
[L2316] {fa(Math.floor(m / 60))} ساعت
[L2317] {fa(Math.floor(m / 1440))} روز
```

#### financeSummaryText()
**File:** `src/lib/bot/admin.ts`

```
[L2346] 💰 مالی
[L2347] خلاصه‌ی امروز و وضعیت پرداخت‌ها.
[L2350] 💵
[L2350] فروش امروز
[L2351] 🟡
[L2351] پرداخت در انتظار
[L2351] {nOr(s.pending)} ({mOr(s.pendingAmount)})
[L2352] 👛
[L2352] مجموع کیف پول‌ها
[L2353] 🔁
[L2353] بازگشت وجه این ماه
[L2354] 📈
[L2354] روند ۷ روز اخیر
[L2359] بخشی از اطلاعات الان در دسترس نیست و با «—» نشان داده شده است. چند ثانیه بعد دوباره بروزرسانی کنید.
[L2361] پرداخت‌های در انتظار را زودتر بررسی کنید.
```

#### financeKb()
**File:** `src/lib/bot/admin.ts`

```
[L2407] {KEEP_ROW}💳 پرداخت‌ها
[L2408] 🧾 تراکنش‌ها
[L2411] {KEEP_ROW}👛 کیف پول
[L2412] ↩️ بازگشت وجه
[L2415] {KEEP_ROW}📈 گزارش مالی
[L2416] ⚙️ تنظیمات کارت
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
[L2425] 👛 کیف پول کاربران
[L2426] وضعیت کلی موجودی کیف پول‌های تمام کاربران.
[L2429] 👛
[L2429] مجموع موجودی
[L2430] 💵
[L2430] مجموع واریزی‌های امروز
[L2431] 💵
[L2431] مجموع برداشت‌های امروز
[L2434] برای شارژ یا کسر موجودی یک کاربر خاص، از پروفایل همان کاربر استفاده کنید.
```

#### refundList()
**File:** `src/lib/bot/admin.ts`

```
[L2474] ↩️ بازگشت‌های وجه
[L2475] فهرست سفارش‌هایی که لغو و مبلغشان بازگردانده شده است.
[L2478] 🔁
[L2478] بازگشت این ماه
[L2479] 📄
[L2479] صفحه
[L2479] {fa(page + 1)} از {fa(pages(total, TX_PAGE))}
[L2482] هر بازگشت وجه از طریق لغو سفارش ثبت می‌شود.
[L2485] ℹ️ هنوز بازگشت وجهی ثبت نشده است
[L2488] با لغو اولین سفارش، در همین‌جا نشان داده می‌شود.
[L2496] {KEEP_ROW}{txRowLabel(t)}
```

#### finPager()
**File:** `src/lib/bot/admin.ts`

```
[L2508] ⬅️ قبلی
[L2508] {base}:{page - 1}
[L2509] بعدی ➡️
[L2509] {base}:{page + 1}
[L2510] {KEEP_ROW}{row[0][0]}
```

#### pendingListText()
**File:** `src/lib/bot/admin.ts`

```
[L2518] ⏳ رسیدهای در انتظار
[L2519] ✅ همه‌ی رسیدها بررسی شده‌اند.
[L2521] رسید جدید که برسد، فوراً برای شما اعلان می‌آید.
[L2524] ⏳ رسیدهای در انتظار
[L2525] پرداخت‌هایی که منتظر تأیید شما هستند.
[L2526] 📥
[L2526] تعداد
[L2526] ⏱
[L2526] قدیمی‌ترین
[L2527] برای بررسی، روی رسید بزنید.
```

#### pendingList()
**File:** `src/lib/bot/admin.ts`

```
[L2566] {KEEP_ROW}{p.public_id} · {fa(Number(p.amount_toman))} · {span(new Date(p.created_at))}
```

**Buttons:**
```
[ {KEEP_ROW}{p.public_id} · {fa(Number(p.amount_toman))} · {span(new Date(p.created_at))} ] → admin:pay:{p.id}
```

#### TX_FILTERS()
**File:** `src/lib/bot/admin.ts`

```
[L2578] 🧾 تراکنش‌های امروز
[L2579] 🧾 تراکنش‌های ۷ روز اخیر
[L2580] ✅ تراکنش‌های موفق
[L2581] ❌ تراکنش‌های ناموفق
[L2583] ⏳ تراکنش‌های در انتظار
[L2586] 📆 تراکنش‌های این ماه
```

#### txEmoji()
**File:** `src/lib/bot/admin.ts`

```
[L2590] ✅
[L2592] ⏳
[L2593] ❌
```

#### transactionsSummaryText()
**File:** `src/lib/bot/admin.ts`

```
[L2596] 🧾 تراکنش‌ها
[L2597] مشاهده، جستجو و خروجی گرفتن از تراکنش‌های مالی.
[L2600] 📅
[L2600] امروز
[L2601] 🗓
[L2601] ۷ روز اخیر
[L2602] 📆
[L2602] این ماه
[L2605] برای بررسی دقیق‌تر از فیلتر یا جستجو استفاده کنید.
```

#### transactionsHomeKb()
**File:** `src/lib/bot/admin.ts`

```
[L2611] {KEEP_ROW}📅 امروز
[L2612] 🗓 ۷ روز اخیر
[L2615] {KEEP_ROW}📆 این ماه
[L2616] 🎯 بازه دلخواه
[L2619] {KEEP_ROW}🧮 فیلتر نوع
[L2620] 🔍 جستجو
[L2622] {KEEP_ROW}📤 خروجی
[L2623] {KEEP_ROW}🔙 بازگشت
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
[L2646] 🧾 تراکنش‌های کاربر
[L2649] 🧾 تراکنش‌های بازه دلخواه
[L2669] 🧾 تراکنش‌ها
[L2669] موردی با این فیلتر پیدا نشد.
[L2669] فیلتر یا بازه را عوض کنید.
[L2677] 📄
[L2677] صفحه
[L2677] {fa(page + 1)} از {fa(pages(total))}
[L2678] برای دیدن جزئیات، روی تراکنش بزنید.
[L2683] {KEEP_ROW}{txEmoji(p.status)} {p.public_id} · {fa(Number(p.amount_toman))}
```

**Buttons:**
```
[ {KEEP_ROW}{txEmoji(p.status)} {p.public_id} · {fa(Number(p.amount_toman))} ] → admin:pay:{p.id}
```

#### TX_SEARCH()
**File:** `src/lib/bot/admin.ts`

```
[L2693] 🔍 جستجوی تراکنش
[L2694] شناسه (مثل AX-482917) یا آیدی عددی کاربر را بفرستید.
[L2696] حروف کوچک و بزرگ فرقی ندارد.
```

#### TX_NOT_FOUND()
**File:** `src/lib/bot/admin.ts`

```
[L2699] ⚠️ نتیجه‌ای پیدا نشد
[L2700] شناسه یا آیدی واردشده در سیستم نیست.
[L2702] فرمت درست: AX-482917
```

#### TX_CUSTOM_PROMPT()
**File:** `src/lib/bot/admin.ts`

```
[L2705] 🎯 بازه دلخواه
[L2706] تاریخ شروع و پایان شمسی را در دو خط بفرستید.
[L2708] مثال: ۱۴۰۵/۰۹/۰۱ و در خط بعد ۱۴۰۵/۰۹/۱۲
```

#### cell()
**File:** `src/lib/bot/admin.ts`

```
[L2720] '{text}
[L2721] "{safe.replace(/"/g, '""')}"
```

#### transactionsCsv()
**File:** `src/lib/bot/admin.ts`

```
[L2726] شناسه
[L2726] تاریخ
[L2726] ساعت
[L2726] مبلغ (تومان)
[L2726] وضعیت
[L2726] روش پرداخت
```

#### exportTransactions()
**File:** `src/lib/bot/admin.ts`

```
[L2759] 📤 خروجی تراکنش‌ها
[L2760] هنوز تراکنشی برای خروجی گرفتن ثبت نشده است.
[L2762] پس از ثبت تراکنش دوباره تلاش کنید.
[L2773] 📤 خروجی تراکنش‌ها
[L2774] فهرست تراکنش‌های مالی.
[L2775] 🧾
[L2775] تعداد
[L2776] فایل را برای بررسی تراکنش‌ها نگه دارید.
```

#### REPORT_RANGES()
**File:** `src/lib/bot/admin.ts`

```
[L2785] امروز
[L2786] دیروز
[L2787] ۷ روز
[L2788] این ماه
```

#### revenueReportText()
**File:** `src/lib/bot/admin.ts`

```
[L2803] 📊 گزارش درآمد
[L2804] در این بازه پرداختی ثبت نشده است.
[L2806] بازه‌ی دیگری را امتحان کنید.
[L2810] 📊 گزارش درآمد · {label}
[L2814] 📈
[L2814] درآمد خالص
[L2814] <b>{money(net)}</b>
[L2815] 🛒
[L2815] فروش خرید جدید
[L2816] 🔄
[L2816] فروش تمدید
[L2817] 🎟
[L2817] تخفیف‌های اعمال‌شده
[L2818] ↩️
[L2818] برگشت وجه
[L2818] ‎−{fa(r.refunds)} تومان
[L2819] 🧾
[L2819] تعداد پرداخت موفق
[L2820] 💳
[L2820] شارژ کیف‌پول
[L2821] 🎁
[L2821] پاداش دعوت پرداخت‌شده
[L2826] برای بازه‌ی قبل داده‌ای برای مقایسه نیست.
[L2827] مقایسه با بازه‌ی قبل: ‎{cmp >= 0 ? "+" : "−"}{fa(Math.abs(cmp))}٪
```

#### revenueReport()
**File:** `src/lib/bot/admin.ts`

```
[L2837] 📊 گزارش درآمد
[L2838] بازه‌ی گزارش را انتخاب کنید.
[L2840] درآمد خالص = فروش منهای برگشت وجه.
[L2844] {KEEP_ROW}📅 امروز
[L2845] 🗓 دیروز
[L2848] {KEEP_ROW}📆 ۷ روز
[L2849] 🗓 این ماه
[L2892] {KEEP_ROW}📆 تغییر بازه
[L2903] ⚠️ گزارش ساخته نشد
[L2904] محاسبه با خطا روبه‌رو شد.
[L2906] چند لحظه بعد دوباره تلاش کنید.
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
[L2916] ♻️ سرویس شما تمدید شد
[L2917] سرویس شما توسط مدیریت تمدید شد. ✅
[L2920] 🆔
[L2920] شناسه سرویس
[L2921] ➕
[L2921] مدت تمدید
[L2921] {fa(days)} روز
[L2922] 📅
[L2922] پایان جدید
[L2925] می‌توانید مصرف و جزئیات سرویس را از دکمه‌های زیر ببینید.
```

#### renewalNoticeKb()
**File:** `src/lib/bot/admin.ts`

```
[L2930] {KEEP_ROW}📦 جزئیات سرویس
[L2931] 🔙 بازگشت
```

**Buttons:**
```
[ {KEEP_ROW}📦 جزئیات سرویس ] → service:view:{serviceId}
[ 🔙 بازگشت ] → menu:services
```

#### PAY_LIST_STATUS()
**File:** `src/lib/bot/admin.ts`

```
[L2937] ✅
[L2937] تأییدشده
[L2938] 🟡
[L2938] در انتظار
[L2939] 🔴
[L2939] ردشده
[L2940] 🟡
[L2940] در انتظار رسید
[L2941] ⚪
[L2941] منقضی
```

#### paymentListLabel()
**File:** `src/lib/bot/admin.ts`

```
[L2944] ⚪
[L2945] {e} | {l} | {publicId}
```

#### paymentsListText()
**File:** `src/lib/bot/admin.ts`

```
[L2956] ℹ️ پرداختی ثبت نشده است
[L2959] با ثبت اولین پرداخت کارت‌به‌کارت، در همین‌جا نشان داده می‌شود.
[L2962] 💳 پرداخت‌ها
[L2963] فهرست پرداخت‌های کارت‌به‌کارت کاربران.
[L2966] 🟡
[L2966] در انتظار
[L2967] ✅
[L2967] تأییدشده
[L2968] 🔴
[L2968] ردشده
[L2969] 📄
[L2969] صفحه
[L2969] {fa(page + 1)} از {fa(pages(total))}
[L2972] برای بررسی رسید و تأیید یا رد، روی هر پرداخت بزنید.
```

#### paymentsListKb()
**File:** `src/lib/bot/admin.ts`

```
[L2982] ⬅️ قبلی
[L2982] {base}:{page - 1}
[L2983] بعدی ➡️
[L2983] {base}:{page + 1}
[L2984] {KEEP_ROW}{pager[0][0]}
[L2987] {KEEP_ROW}🟡 در انتظار
[L2988] ✅ تأییدشده
[L2991] {KEEP_ROW}🔴 ردشده
[L2992] همه
[L2995] {KEEP_ROW}{paymentListLabel(p.status, p.public_id)}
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
[L3037] رسید نامعتبر است
[L3038] مبلغ مطابقت ندارد
[L3039] پرداخت نشده
[L3040] رسید تکراری
[L3041] واریز به کارت دیگری
```

#### adminName()
**File:** `src/lib/bot/admin.ts`

```
[L3052] {r.first_name} {r.last_name ?? ""}
```

#### payUserName()
**File:** `src/lib/bot/admin.ts`

```
[L3055] {u.firstName} {u.lastName ?? ""}
```

#### alreadyHandled()
**File:** `src/lib/bot/admin.ts`

```
[L3057] تأیید
[L3057] رد
[L3057] بررسی
[L3063] ⚠️ قبلاً رسیدگی شده
[L3064] این پرداخت را «{reviewer}» در {at} {verb} کرده است.
[L3066] برای جزئیات دوباره وارد شوید.
[L3068] 🧾 جزئیات پرداخت
```

**Buttons:**
```
[ 🧾 جزئیات پرداخت ] → admin:pay:{p.id}
```

#### paymentDetail()
**File:** `src/lib/bot/admin.ts`

```
[L3166] ℹ️ پرداخت پیدا نشد
[L3166] این پرداخت وجود ندارد.
[L3166] شناسهٔ پرداخت را بررسی کنید.
[L3171] ⚪
[L3175] 🧾 جزئیات پرداخت
[L3176] اطلاعات کامل این پرداخت کارت‌به‌کارت.
[L3179] 🆔
[L3179] پرداخت
[L3180] 👤
[L3180] کاربر
[L3181] 💰
[L3181] مبلغ
[L3182] 💳
[L3182] کارت مقصد
[L3182] {esc(card.bank)} · {last4(card.cardNumber)}
[L3183] وضعیت
[L3184] 📅
[L3184] ثبت
[L3185] 📝
[L3185] دلیل
[L3190] رسید را بررسی و تأیید یا رد کنید.
[L3191] برای بررسی سابقه، پروفایل کاربر را ببینید.
[L3197] {KEEP_ROW}✅ تأیید
[L3198] ❌ رد
[L3201] {KEEP_ROW}🖼️ مشاهده رسید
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
[L3211] ℹ️ پرداخت پیدا نشد
[L3211] این پرداخت وجود ندارد.
[L3211] شناسهٔ پرداخت را بررسی کنید.
[L3219] ⚠️ تأیید پرداخت
[L3220] لطفاً جزئیات را بررسی و تأیید کنید.
[L3223] 👤
[L3223] کاربر
[L3224] 💰
[L3224] مبلغ
[L3225] 🧾
[L3225] کد پیگیری
[L3228] با تأیید، مبلغ خودکار به کیف پول کاربر اضافه می‌شود.
[L3231] ✅ بله، تأیید می‌کنم
[L3232] ❌ انصراف
```

**Buttons:**
```
[ ✅ بله، تأیید می‌کنم ] → admin:payokc:{p.id}
[ ❌ انصراف ] → admin:pay:{p.id}
```

#### approvePayment()
**File:** `src/lib/bot/admin.ts`

```
[L3265] ✅ پرداخت تأیید شد
[L3266] مبلغ زیر به کیف پول کاربر اضافه می‌شود.
[L3269] 👤
[L3269] کاربر
[L3270] 💰
[L3270] مبلغ
[L3271] 👛
[L3271] موجودی بعد از شارژ
[L3272] 🕐
[L3272] زمان
[L3276] این عملیات در لاگ ثبت می‌شود.
[L3277] پرداخت ثبت شد ولی پیام به کاربر نرسید؛ موجودی او بدون مشکل شارژ شد.
[L3287] {KEEP_ROW}👤 پروفایل کاربر
```

**Buttons:**
```
[ {KEEP_ROW}👤 پروفایل کاربر ] → admin:u:{p.userId}
```

#### rejectPayment()
**File:** `src/lib/bot/admin.ts`

```
[L3359] ❌ پرداخت رد شد
[L3363] 👤
[L3363] کاربر
[L3364] 💰
[L3364] مبلغ
[L3365] 📝
[L3365] دلیل
[L3368] دلیل برای کاربر ارسال شد.
[L3368] پرداخت رد شد ولی پیام به کاربر نرسید.
[L3378] {KEEP_ROW}👤 پروفایل کاربر
```

**Buttons:**
```
[ {KEEP_ROW}👤 پروفایل کاربر ] → admin:u:{p.userId}
```

#### BANKS()
**File:** `src/lib/bot/admin.ts`

```
[L3385] ملی
[L3386] ملت
[L3387] صادرات
[L3388] پاسارگاد
[L3389] سامان
[L3390] سایر
```

#### maskCard()
**File:** `src/lib/bot/admin.ts`

```
[L3393] •••• {num.slice(-4).replace(/\d/g, (d) => String.fromCharCode(0x06f0 + Number(d)))}
```

#### payConfig()
**File:** `src/lib/bot/admin.ts`

```
[L3402] ⚙️ تنظیمات کارت پذیرنده
[L3403] هنوز کارتی برای دریافت پرداخت ثبت نشده است.
[L3405] با دکمهٔ زیر، کارت خود را ثبت کنید.
[L3407] ➕ ثبت کارت
[L3415] ⚙️ تنظیمات کارت پذیرنده
[L3416] اطلاعات کارت دریافت پرداخت و قوانین سفارش را مدیریت کنید.
[L3419] 💳
[L3419] شماره کارت
[L3420] 👤
[L3420] صاحب کارت
[L3421] 🟢
[L3421] ⚪
[L3421] وضعیت
[L3421] فعال
[L3421] غیرفعال
[L3422] 📉
[L3422] حداقل سفارش
[L3423] 📈
[L3423] حداکثر سفارش
[L3424] ⏳
[L3424] مهلت پرداخت
[L3424] {fa(s.windowMinutes)} دقیقه
[L3427] کاربران این کارت را برای واریز می‌بینند.
[L3431] {KEEP_ROW}✏️ ویرایش کارت
[L3433] ⚪ غیرفعال کردن
[L3434] 🟢 فعال کردن
[L3437] {KEEP_ROW}📉 حداقل
[L3438] 📈 حداکثر
[L3440] ⏳ مهلت پرداخت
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
[L3450] 💳 کارت‌ها
[L3451] کارت‌های دریافت پرداخت.
[L3452] 🔢
[L3452] تعداد
[L3453] یک کارت را انتخاب کنید.
[L3453] هنوز کارتی ثبت نشده است.
[L3457] {c.enabled ? "🟢" : "⚪"} {c.bank} · {last4(c.cardNumber)}
[L3459] ➕ افزودن کارت
```

**Buttons:**
```
[ {c.enabled ? "🟢" : "⚪"} {c.bank} · {last4(c.cardNumber)} ] → admin:card:{c.id}
[ ➕ افزودن کارت ] → admin:cardadd
```

#### cardDetail()
**File:** `src/lib/bot/admin.ts`

```
[L3468] 💳 {esc(c.bank)} · {last4(c.cardNumber)}
[L3469] 💳
[L3469] شماره کارت
[L3470] 👤
[L3470] صاحب کارت
[L3471] 🟢
[L3471] وضعیت
[L3471] فعال
[L3471] غیرفعال
[L3472] 💰
[L3472] دریافتی کل
[L3473] 🧾
[L3473] تعداد پرداخت
[L3477] ✏️ ویرایش
[L3479] ⚪ غیرفعال کردن
[L3480] 🟢 فعال کردن
[L3482] 🗑️ حذف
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
[L3489] ✅ کارت ذخیره شود؟
[L3493] 💳
[L3493] شماره کارت
[L3494] 👤
[L3494] صاحب کارت
[L3495] 🏦
[L3495] بانک
[L3498] بعد از ذخیره، این کارت برای دریافت پرداخت نمایش داده می‌شود.
```

#### bankKb()
**File:** `src/lib/bot/admin.ts`

```
[L3503] ملی
[L3504] ملت
[L3505] صادرات
[L3508] پاسارگاد
[L3509] سامان
[L3510] سایر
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
[L3535] 🖼️ رسید پرداخت
[L3536] 🆔
[L3536] پرداخت
[L3536] 💰
[L3536] مبلغ
[L3584] ❌ رد پرداخت
[L3585] دلیل رد را انتخاب کنید.
[L3587] دلیل انتخاب‌شده مستقیم برای کاربر ارسال می‌شود.
[L3591] {KEEP_ROW}💰 مبلغ مطابقت ندارد
[L3592] 🧾 رسید نامعتبر است
[L3594] {KEEP_ROW}💳 واریز به کارت دیگری
[L3595] ✏️ دلیل دلخواه
[L3678] ⚠️ تأیید رد پرداخت
[L3679] پرداخت زیر رد شود؟ دلیل برای کاربر ارسال می‌شود.
[L3682] 👤
[L3682] کاربر
[L3683] 💰
[L3683] مبلغ
[L3684] 📝
[L3684] دلیل
[L3687] پس از تأیید، این دلیل برای کاربر ارسال می‌شود.
[L3690] ❌ بله، رد کن
[L3691] ↩️ انصراف
[L3704] ✏️ دلیل رد
[L3704] دلیل را بنویسید و بفرستید.
[L3704] حداکثر ۲۰۰ کاراکتر.
[L3732] ⚠️ شارژ کیف‌پول بسته می‌شود
[L3733] با خاموش‌کردن کارت‌به‌کارت، هیچ روشی برای شارژ باقی نمی‌ماند.
[L3735] مطمئن هستید؟
[L3738] {KEEP_ROW}✅ بله، خاموش شود
[L3739] ❌ انصراف
[L3758] 📉 حداقل سفارش
[L3758] حداقل مبلغ سفارش را به تومان بفرستید.
[L3758] مثال: 50000
[L3764] 📈 حداکثر سفارش
[L3764] حداکثر مبلغ سفارش را به تومان بفرستید.
[L3764] مثال: 5000000
[L3771] ⏳ مهلت پرداخت
[L3772] مهلت پرداخت را به دقیقه بفرستید.
[L3774] بین ۵ تا ۱۸۰ دقیقه؛ مثال: 30
[L3790] 💳 شماره کارت
[L3791] شماره‌ی ۱۶ رقمی کارت را بفرستید.
[L3793] با اعداد فارسی یا انگلیسی، بدون فاصله.
[L3803] 💳 شماره کارت
[L3804] شماره‌ی ۱۶ رقمی کارت را بفرستید.
[L3806] با اعداد فارسی یا انگلیسی، بدون فاصله.
[L3820] ⚠️ غیرفعالسازی کارت
[L3821] کارت {esc(card.bank)} · {last4(card.cardNumber)} غیرفعال شود؟ کاربران دیگر نمی‌توانند با این کارت پرداخت کنند.
[L3823] می‌توانید بعداً دوباره فعالش کنید.
[L3826] ⚪ تأیید غیرفعال‌سازی
[L3827] ❌ انصراف
[L3863] ✅ کارت غیرفعال شد
[L3866] تا فعالسازی دوباره، کاربران این کارت را نمی‌بینند.
[L3883] ⚠️ حذف ممکن نیست
[L3884] {fa(open)} پرداخت باز روی این کارت ثبت شده است.
[L3885] ابتدا پرداخت‌ها را بررسی کنید یا کارت را غیرفعال کنید.
[L3895] ⚠️ حذف کارت
[L3896] آیا از حذف کارت {esc(card.bank)} · {last4(card.cardNumber)} مطمئن هستید؟
[L3897] سابقه‌ی پرداخت‌ها حفظ می‌شود.
[L3900] 🗑️ تأیید حذف
[L3901] ❌ انصراف
[L3916] ✅ کارت حذف شد
[L3916] کارت {esc(card.bank)} · {last4(card.cardNumber)} حذف شد.
[L3934] ⌛ زمان عملیات تمام شد
[L3935] دوباره از ثبت کارت شروع کنید.
[L3937] از دکمهٔ «➕ ثبت کارت» دوباره شروع کنید.
[L3939] ➕ ثبت کارت
[L3951] ✅ ذخیره
[L3969] ⌛ زمان عملیات تمام شد
[L3970] دوباره از ثبت کارت شروع کنید.
[L3972] از دکمهٔ «➕ ثبت کارت» دوباره شروع کنید.
[L3974] ➕ ثبت کارت
[L4011] ✅ کارت ذخیره شد
[L4015] 🏦
[L4015] بانک
[L4016] 💳
[L4016] شماره
[L4017] 👤
[L4017] صاحب کارت
[L4020] این کارت از الان برای پرداخت‌های جدید نمایش داده می‌شود.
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
[L4045] یک عدد مثبت بفرستید.
[L4046] حداقل باید کمتر از حداکثر باشد.
[L4047] حداکثر باید بیشتر از حداقل باشد.
[L4048] مهلت باید بین ۵ تا ۱۸۰ دقیقه باشد.
```

#### cardText()
**File:** `src/lib/bot/admin.ts`

```
[L4070] ⚠️ دلیل نامعتبر
[L4070] دلیل باید بین ۱ تا ۲۰۰ کاراکتر باشد.
[L4070] دوباره بفرستید.
[L4083] ⚠️ دلیل نامعتبر
[L4083] دلیل باید بین ۱ تا ۲۰۰ کاراکتر باشد.
[L4083] دوباره بفرستید.
[L4102] admin:paynocustom:{m[1]}:{Buffer.from(reason, "utf8").toString("base64")}
[L4107] ⚠️ تأیید رد پرداخت
[L4108] پرداخت زیر رد شود؟ دلیل برای کاربر ارسال می‌شود.
[L4111] 👤
[L4111] کاربر
[L4112] 💰
[L4112] مبلغ
[L4113] 📝
[L4113] دلیل
[L4116] پس از تأیید، این دلیل برای کاربر ارسال می‌شود.
[L4118] ❌ بله، رد کن
[L4118] ↩️ انصراف
[L4132] ⚠️ مقدار نامعتبر
[L4135] دوباره بفرستید، مثال: 30
[L4135] عدد دیگری بفرستید.
[L4153] حداقل سفارش جدید
[L4155] حداکثر سفارش جدید
[L4156] مهلت پرداخت جدید
[L4157] 📉
[L4157] 📈
[L4157] ⏳
[L4161] ✅ تنظیمات ذخیره شد
[L4163] {fa(value)} دقیقه
[L4164] از پرداخت بعدی اعمال می‌شود.
[L4164] از سفارش بعدی اعمال می‌شود.
[L4178] ⚠️ شماره کارت نامعتبر
[L4179] شماره‌ی کارت باید ۱۶ رقم باشد.
[L4181] فقط عدد، بدون فاصله یا خط فاصله.
[L4194] 👤 نام صاحب کارت
[L4195] نام و نام خانوادگی صاحب کارت را بنویسید.
[L4197] دقیقاً مطابق نام ثبت‌شده روی کارت باشد.
[L4221] 🏦 بانک
[L4222] نام بانک را بنویسید یا انتخاب کنید.
[L4224] اگر بانک در لیست نیست، نامش را تایپ کنید.
[L4249] ✅ ذخیره
[L4267] ✅ کارت ذخیره شد
[L4267] نام صاحب کارت تغییر کرد.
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
[L4284] 🧾 مدیریت سفارش‌ها
[L4285] پیگیری و مدیریت سفارش‌های کاربران.
[L4288] 🧾
[L4288] کل سفارش‌ها
[L4289] 💵
[L4289] پرداخت‌شده
[L4290] 🟡
[L4290] در حال پردازش
[L4291] ✅
[L4291] تکمیل‌شده
[L4292] 🔴
[L4292] ناموفق
[L4296] هنوز سفارشی ثبت نشده است.
[L4298] {fa(failed)} سفارش ناموفق نیازمند بررسی است.
[L4300] {fa(proc)} سفارش در حال پردازش است.
[L4301] همه سفارش‌ها با موفقیت پردازش شده‌اند.
[L4305] 📋 همه سفارش‌ها
[L4306] 💵 پرداخت‌شده
[L4309] 🟡 در حال پردازش
[L4310] 🔴 ناموفق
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
[L4318] 📋 همه سفارش‌ها
[L4319] 💵 سفارش‌های پرداخت‌شده
[L4320] 🟡 سفارش‌های در حال پردازش
[L4321] 🔴 سفارش‌های ناموفق
```

#### ordersList()
**File:** `src/lib/bot/admin.ts`

```
[L4337] 🧾 سفارش‌ها
[L4338] فهرست سفارش‌ها، جدیدترین اول.
[L4340] برای مشاهده جزئیات روی هر سفارش بزنید.
[L4340] سفارشی در این بخش وجود ندارد.
```

**Buttons:**
```
[ {orderItemLabel(s.publicId, s.status)} ] → admin:o:{s.id}
```

#### orderDetail()
**File:** `src/lib/bot/admin.ts`

```
[L4359] ℹ️ سفارش پیدا نشد
[L4359] سفارش مورد نظر در سیستم وجود ندارد.
[L4369] 📦 جزئیات سرویس
[L4371] ↩️ لغو و بازگشت وجه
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
[L4385] 🟡
[L4385] در حال پردازش
[L4387] 🔴
[L4387] ناموفق
[L4389] ⚪
[L4389] متوقف
[L4390] ✅
[L4390] تکمیل‌شده
[L4391] ⚪
[L4391] ⚪
[L4391] ثبت نشده
[L4393] 🧾 جزئیات سفارش
[L4394] اطلاعات کامل این سفارش.
[L4397] 🆔
[L4397] شناسه
[L4398] 👤
[L4398] کاربر
[L4398] #{s.userId}
[L4399] 🖥
[L4399] سرور
[L4399] {esc(srv.flag)} {esc(srv.name)}
[L4402] 📶
[L4402] حجم
[L4403] 📅
[L4403] مدت
[L4403] {fa(s.durationDays)} روز
[L4404] 💵
[L4404] مبلغ
[L4404] ثبت نشده
[L4407] پرداخت
[L4410] راه‌اندازی
[L4411]  ({esc(s.provisioningError)})
[L4413] سفارش
[L4417] می‌توانید سفارش را لغو و مبلغ را به کیف پول کاربر برگردانید.
[L4419] این سفارش ناموفق بوده است.
[L4420] این سفارش پردازش شده است.
```

#### RS()
**File:** `src/lib/bot/admin.ts`

```
[L4427] {emoji} {label}: {typeof value === "number" ? fa(value) : value || "—"}
```

#### tkE()
**File:** `src/lib/bot/admin.ts`

```
[L4428] ⚪
```

#### PRIO_E()
**File:** `src/lib/bot/admin.ts`

```
[L4430] ⚪
[L4430] 🟡
[L4430] 🟠
[L4430] 🔴
```

#### prioE()
**File:** `src/lib/bot/admin.ts`

```
[L4431] ⚪
```

#### thisTicket()
**File:** `src/lib/bot/admin.ts`

```
[L4433] 📋 همین درخواست
```

**Buttons:**
```
[ 📋 همین درخواست ] → admin:t:{id}
```

#### TM()
**File:** `src/lib/bot/admin.ts`

```
[L4444] <b>{title.slice(0, space)} {title.slice(space + 1)}</b>
[L4446] <blockquote>{esc(quote)}</blockquote>
```

#### ticketCodeRow()
**File:** `src/lib/bot/admin.ts`

```
[L4450] 🔖
[L4450] کد درخواست
```

#### ticketSavedKb()
**File:** `src/lib/bot/admin.ts`

```
[L4453] 📋 درخواست بعدی
```

**Buttons:**
```
[ 📋 درخواست بعدی ] → admin:tnext
```

#### ticketNotFound()
**File:** `src/lib/bot/admin.ts`

```
[L4456] ⚠️ درخواست یافت نشد
[L4457] این درخواست حذف شده یا قابل دسترس نیست.
[L4459] به فهرست درخواست‌ها برگردید.
```

#### ticketNotFoundKb()
**File:** `src/lib/bot/admin.ts`

```
[L4461] 📋 درخواست‌ها
```

**Buttons:**
```
[ 📋 درخواست‌ها ] → admin:sup
```

#### ticketWaiting()
**File:** `src/lib/bot/admin.ts`

```
[L4466] {fa(minutes)} دقیقه
[L4468] {fa(Math.floor(minutes / 60))} ساعت
[L4469] {fa(Math.floor(minutes / 1440))} روز
```

#### btn()
**File:** `src/lib/bot/admin.ts`

```
[L4478] {tkE(s)} {tkL(s)}
```

**Buttons:**
```
[ {tkE(s)} {tkL(s)} ] → admin:tl:{s}:0
```

#### supportHome()
**File:** `src/lib/bot/admin.ts`

```
[L4481] <b>💬 مرکز پشتیبانی</b>

مدیریت درخواست‌های پشتیبانی کاربران.
یکی از وضعیت‌ها را انتخاب کنید.

💡 در صورت وجود درخواست جدید، اطلاع داده می‌شود.
```

#### tWhen()
**File:** `src/lib/bot/admin.ts`

```
[L4493] ‏{JTIME.format(d)} | {JDATE.format(d)}
```

#### ticketsList()
**File:** `src/lib/bot/admin.ts`

```
[L4505] <b>{tkE(status)} درخواست‌های {tkL(status)}</b>
[L4507] {title}

درخواستی در این وضعیت وجود ندارد.
[L4512] ⬅️ قبلی
[L4512] admin:tl:{status}:{page - 1}
[L4513] ➡️ بعدی
[L4513] admin:tl:{status}:{page + 1}
[L4516] {title}

تعداد: <b>{fa(total)}</b>
صفحه: {fa(page + 1)} از {fa(Math.max(1, Math.ceil(total / TPAGE)))}
[L4520] {t.publicId} | {cut15(nm.get(t.userId) ?? "—")} | {JTIME.format(t.createdAt)}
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
[L4533] ✍️ پاسخ
[L4534] ⏳ در حال بررسی
[L4537] ✅ حل‌شده
[L4538] ⚪ بستن
[L4540] 👤 پروفایل کاربر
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
[L4572] <b>🎫 درخواست {t.publicId}</b>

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
[L4581] ℹ️ درخواست پیدا نشد
[L4581] درخواست مورد نظر در سیستم وجود ندارد.
```

#### userHomeKb()
**File:** `src/lib/bot/admin.ts`

```
[L4582] 🏠 منوی اصلی
```

**Buttons:**
```
[ 🏠 منوی اصلی ] → menu:home
```

#### notifyAdminsNewTicket()
**File:** `src/lib/bot/admin.ts`

```
[L4591] 🎫 درخواست پشتیبانی جدید
[L4592] یک کاربر درخواست پشتیبانی جدید ثبت کرد.
[L4595] 👤
[L4595] کاربر
[L4596] 📌
[L4596] موضوع
[L4597] 📅
[L4597] ثبت
[L4599] <blockquote>{esc(ticket.description.slice(0, 500))}</blockquote>
[L4601] برای پاسخ، از «🎫 پشتیبانی» در پنل مدیریت اقدام کنید.
[L4603] 🎫 مشاهده درخواست
```

**Buttons:**
```
[ 🎫 مشاهده درخواست ] → admin:t:{ticket.id}
```

#### handleTicketUserCallback()
**File:** `src/lib/bot/admin.ts`

```
[L4654] (resolved,closed)
```

#### handleTicketFollowupText()
**File:** `src/lib/bot/admin.ts`

```
[L4689] 

[کاربر - {when(new Date()).replace("\u200F", "")}]: {text.slice(0, 3000)}
[L4705] ✅
[L4706] پیام شما ارسال شد
[L4707] پیام شما به تیم پشتیبانی اضافه شد.
[L4708] 📌 نوع مشکل : {supportEscape(supportType(t.subject, "fa"))}
[L4709] به‌زودی پاسخ داده می‌شود.
```

#### trVol()
**File:** `src/lib/bot/admin.ts`

```
[L4720] {fa(Math.round(gb * 1024))} مگابایت
[L4720] {fa(gb)} گیگابایت
```

#### trialHome()
**File:** `src/lib/bot/admin.ts`

```
[L4731] <b>🎁 تست رایگان</b>
[L4732] <i>تجربه‌ی رایگان برای جذب کاربران جدید</i>
[L4735] 📌 وضعیت: {st.enabled ? "🟢 فعال" : "⚪ غیرفعال"}
[L4736] 📦 حجم: {trVol(st.volumeGb)}
[L4737] ⏳ اعتبار: {fa(st.durationDays)} روز
[L4738] 🌍 سرور: {s ? esc(s.name) : "تعیین نشده"}
[L4739] 📈 تست‌های فعال‌شده: {fa(st.totalClaimed)}
[L4743] برای فعال‌سازی، ابتدا یک سرور تست انتخاب کنید.
[L4745] برای شروع، قابلیت را فعال کنید.
[L4746] برای تغییر تنظیمات، از دکمه‌های زیر استفاده کنید.
[L4750] 🌍 تغییر سرور
[L4751] ✏️ حجم و مدت
[L4753] ⚪ غیرفعال کردن
[L4753] 🟢 فعال کردن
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
[L4765] 🌍 تغییر سرور تست
[L4765] هنوز سروری ثبت نشده است.
[L4768] 🌍 تغییر سرور تست
[L4768] سروری که سرویس‌های تست روی آن ساخته می‌شوند را انتخاب کنید.
[L4771] {s.enabled ? "🟢" : "⚪"} {s.flag} {s.name}
```

**Buttons:**
```
[ {s.enabled ? "🟢" : "⚪"} {s.flag} {s.name} ] → admin:trset:{s.id}
```

#### nt()
**File:** `src/lib/bot/admin.ts`

```
[L4781] 💡 نکته: {t}
```

#### dcValue()
**File:** `src/lib/bot/admin.ts`

```
[L4792] {fa(c.discountValue)}٪
```

#### dcTypeText()
**File:** `src/lib/bot/admin.ts`

```
[L4794] درصدی {fa(v)}٪
[L4794] مبلغ ثابت {money(v)}
```

#### dcExpiry()
**File:** `src/lib/bot/admin.ts`

```
[L4796] بدون انقضا
```

#### dcCap()
**File:** `src/lib/bot/admin.ts`

```
[L4798] ندارد
[L4798] بدون سقف
```

#### dcMin()
**File:** `src/lib/bot/admin.ts`

```
[L4799] بدون حداقل
```

#### dcLimit()
**File:** `src/lib/bot/admin.ts`

```
[L4800] نامحدود
```

#### dcPerUser()
**File:** `src/lib/bot/admin.ts`

```
[L4801] {fa(v)} بار
[L4801] نامحدود
```

#### dcStatus()
**File:** `src/lib/bot/admin.ts`

```
[L4803] ⚪ منقضی
[L4803] 🟢 فعال
[L4803] ⚪ غیرفعال
```

#### DC_CANCEL()
**File:** `src/lib/bot/admin.ts`

```
[L4804] ❌ انصراف
```

**Buttons:**
```
[ ❌ انصراف ] → admin:dccx
```

#### DC_CANCELLED()
**File:** `src/lib/bot/admin.ts`

```
[L4806] ❌ عملیات لغو شد.
[L4807] ↩️ بازگشت
```

**Buttons:**
```
[ ↩️ بازگشت ] → admin:dc
```

#### DC_DASH()
**File:** `src/lib/bot/admin.ts`

```
[L4809] ↩️ داشبورد
```

**Buttons:**
```
[ ↩️ داشبورد ] → admin:dc
```

#### DC_TO_LIST()
**File:** `src/lib/bot/admin.ts`

```
[L4810] ↩️ بازگشت
```

**Buttons:**
```
[ ↩️ بازگشت ] → admin:dcl:l:0
```

#### DC_NOT_FOUND()
**File:** `src/lib/bot/admin.ts`

```
[L4813] ℹ️ کد پیدا نشد
[L4814] این کد تخفیف وجود نداره یا حذف شده.
[L4816] از لیست کدها یکی دیگه رو انتخاب کن.
```

#### DC_EXPIRED_STATE()
**File:** `src/lib/bot/admin.ts`

```
[L4819] ⌛ زمان ساخت تمام شد
[L4820] اطلاعات این مرحله دیگه در دسترس نیست و چیزی ذخیره نشد.
[L4822] از «➕ ساخت کد جدید» دوباره شروع کن.
```

#### DC_ERR()
**File:** `src/lib/bot/admin.ts`

```
[L4827] ❌ کد تکراری
[L4828] کدی با این نام قبلاً ثبت شده.
[L4830] یه متن دیگه بفرست یا «🎲 ساخت تصادفی» رو بزن.
[L4833] ❌ مقدار نامعتبر
[L4834] درصد باید عددی بین ۱ تا ۱۰۰ باشه.
[L4836] عدد رو انگلیسی یا فارسی بفرست، بدون حرف و فاصله.
[L4839] ❌ مقدار نامعتبر
[L4840] مبلغ باید یک عدد مثبت به تومان باشه.
[L4842] عدد رو انگلیسی یا فارسی بفرست، بدون حرف و فاصله.
[L4845] ❌ مقدار نامعتبر
[L4846] مقدار باید یک عدد مثبت باشه.
[L4848] عدد رو انگلیسی یا فارسی بفرست، بدون حرف و فاصله.
[L4851] ❌ تاریخ نامعتبره
[L4852] تاریخ باید در آینده و با فرمت شمسی باشه.
[L4854] مثال درست: 1405/08/15
[L4857] ❌ کد نامعتبر
[L4858] کد فقط می‌تونه حروف انگلیسی و عدد باشه (۳ تا ۲۰ کاراکتر).
[L4860] مثال درست: NEW20
[L4863] ❌ نوع نامعتبر
[L4864] نوع تخفیف باید درصدی یا مبلغ ثابت باشه.
[L4866] یکی از دکمه‌ها رو بزن یا «درصدی» / «ثابت» بفرست.
[L4869] ℹ️ از دکمه‌ها استفاده کن
[L4870] برای این مرحله یکی از دکمه‌های پیام قبلی رو بزن.
[L4872] برای خروج «❌ انصراف» رو بزن.
```

#### DC_PREV()
**File:** `src/lib/bot/admin.ts`

```
[L5015] ⬅️ قبلی
```

**Buttons:**
```
[ ⬅️ قبلی ] → admin:dcwb
```

#### DC_NONE()
**File:** `src/lib/bot/admin.ts`

```
[L5017] انتخاب نشده
```

#### dcValueText()
**File:** `src/lib/bot/admin.ts`

```
[L5019] {fa(v)}٪
[L5019] {fa(v)} تومان
```

#### dcTypeLabel()
**File:** `src/lib/bot/admin.ts`

```
[L5021] درصدی
[L5021] مبلغ ثابت
```

#### dcUsesText()
**File:** `src/lib/bot/admin.ts`

```
[L5022] {fa(v)} بار
[L5022] ♾️ نامحدود
```

#### dcDaysText()
**File:** `src/lib/bot/admin.ts`

```
[L5024] {fa(d.days)} روز
[L5024] ♾️ بدون انقضا
```

#### dcMinText()
**File:** `src/lib/bot/admin.ts`

```
[L5025] {fa(v)} تومان
[L5025] ♾️ بدون حداقل
```

#### dcStepMsg()
**File:** `src/lib/bot/admin.ts`

```
[L5037] 🧭 مرحله: {fa(n)} از {fa(6)}
[L5038] 🎟️ کد: {esc(d.code)}
[L5039] 💰 مقدار: {dcValueText(d.type, d.value)}
[L5041] {hint}
مقدار فعلی: {current}
[L5042] <b>{emoji} {title}</b>

{ask}

{lines.join("\n")}

💡 {tip}
```

#### dcStepView()
**File:** `src/lib/bot/admin.ts`

```
[L5051] 🎟️
[L5052] کد تخفیف
[L5053] کد تخفیف را بفرستید.
[L5056] 🎟️ کد: {DC_NONE}
[L5057] فقط حروف انگلیسی و عدد، مثال: <code>NEWYEAR20</code>
[L5058] <code>{esc(d.code!)}</code>
[L5060] 🎲 ساخت خودکار
[L5065] 🏷️
[L5066] نوع تخفیف
[L5067] نوع تخفیف را انتخاب کنید.
[L5070] 🏷️ نوع: {DC_NONE}
[L5071] درصدی روی کل مبلغ، ثابت یک مبلغ مشخص کم می‌کند.
[L5076] ٪ درصدی
[L5077] 💵 مبلغ ثابت
[L5086] 💰
[L5087] مقدار تخفیف
[L5088] درصد تخفیف را بفرستید.
[L5088] مبلغ تخفیف را به تومان بفرستید.
[L5091] 🏷️ نوع: {dcTypeLabel(d.type)}
[L5091] 💰 مقدار: {DC_NONE}
[L5092] عدد بین ۱ تا ۱۰۰، مثال: <code>20</code>
[L5092] مثال: <code>50000</code>
[L5101] 👥
[L5102] تعداد استفاده
[L5103] کد چند بار قابل استفاده باشد؟
[L5106] 👥 تعداد استفاده: {DC_NONE}
[L5107] مثال: <code>100</code>
[L5110] ♾️ نامحدود
[L5115] ⏳
[L5116] مدت اعتبار
[L5117] کد چند روز معتبر باشد؟
[L5120] ⏳ اعتبار: {DC_NONE}
[L5121] مثال: <code>30</code>
[L5126] ۷ روز
[L5127] ۳۰ روز
[L5128] ♾️ بدون انقضا
[L5136] 🛒
[L5137] حداقل مبلغ خرید
[L5138] حداقل مبلغ سفارش برای استفاده از کد را بفرستید.
[L5141] 🛒 حداقل خرید: {DC_NONE}
[L5142] به تومان، مثال: <code>100000</code>
[L5145] ♾️ بدون حداقل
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
[L5151] ⚠️ فقط حروف انگلیسی و عدد (۳ تا ۲۰ کاراکتر).
[L5152] ⚠️ این کد قبلاً ثبت شده است.
[L5153] ⚠️ عدد بین ۱ تا ۱۰۰ بفرستید.
[L5154] ⚠️ عدد معتبر بفرستید.
[L5155] ℹ️ از دکمه‌های زیر پیام استفاده کنید.
```

#### dcConfirmView()
**File:** `src/lib/bot/admin.ts`

```
[L5190] <b>✅ بررسی نهایی</b>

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
[L5198] ✅ ثبت کد
[L5198] ✏️ ویرایش
```

**Buttons:**
```
[ ✅ ثبت کد ] → admin:dcok
[ ✏️ ویرایش ] → admin:dccf
```

#### dcGo()
**File:** `src/lib/bot/admin.ts`

```
[L5241] admin:dcw:{step}:{ret ? 1 : 0}:{shown}:{dcPack(d)}
```

#### DC_QUICK_FIELDS()
**File:** `src/lib/bot/admin.ts`

```
[L5257] کد
[L5257] نوع
[L5257] مقدار
[L5257] حداقل سفارش
[L5257] ظرفیت
[L5257] انقضا
```

#### DC_QUICK_REASON()
**File:** `src/lib/bot/admin.ts`

```
[L5259] پیام باید ۶ بخش داشته باشه که با | از هم جدا شدن.
[L5260] فقط حروف انگلیسی و عدد، ۳ تا ۲۰ کاراکتر.
[L5261] نوع باید % یا T باشه.
[L5262] درصد باید عددی بین ۱ تا ۱۰۰ باشه.
[L5263] مبلغ باید یک عدد مثبت باشه.
[L5264] مقدار باید عدد یا - باشه.
[L5265] تاریخ باید در آینده و با فرمت شمسی باشه، یا - بفرست.
```

#### dcQuickErrorText()
**File:** `src/lib/bot/admin.ts`

```
[L5316] ❌ خطا در ثبت
[L5317] خط {fa(e.field)} ({DC_QUICK_FIELDS[e.field - 1]}): {e.reason}
[L5319] پیام رو اصلاح کن و دوباره بفرست.
```

#### DC_QUICK_PROMPT()
**File:** `src/lib/bot/admin.ts`

```
[L5322] ⚡ ساخت سریع
[L5323] اطلاعات رو با | جدا کن و در یک پیام بفرست:
<code>کد | نوع | مقدار | حداقل سفارش | ظرفیت | انقضا</code>
[L5324] مثال: <code>NEW20 | % | 20 | 50000 | 200 | 1405/08/15</code>
[L5325] نوع: % برای درصدی و T برای مبلغ ثابت. برای مواردی که نمی‌خوای، - بفرست.
```

#### discountHome()
**File:** `src/lib/bot/admin.ts`

```
[L5334] 🎟 تخفیف‌ها
[L5335] <i>کدهای هدیه برای جذب مشتری و تشویق به خرید</i>
[L5337] 📌 فعال: {fa(st.activeCount)}
[L5338] ⚪ غیرفعال: {fa(st.inactiveCount)}
[L5339] 📊 استفاده‌شده: {fa(st.totalUsages)} بار
[L5340] 💰 مجموع تخفیف: {money(st.totalDiscountedToman)}
[L5342] کدهای منقضی‌شده خودکار غیرفعال می‌شن.
[L5346] ➕ ساخت کد جدید
[L5347] 📋 لیست کدها
```

**Buttons:**
```
[ ➕ ساخت کد جدید ] → admin:dcnew
[ 📋 لیست کدها ] → admin:dcl:l:0
```

#### DC_FILTER()
**File:** `src/lib/bot/admin.ts`

```
[L5355] همه
[L5356] 🟢 فعال
[L5357] ⚪ غیرفعال
```

#### dcListRow()
**File:** `src/lib/bot/admin.ts`

```
[L5360] {dcActive(c) ? "🟢" : "⚪"} {code(c.code)} — {dcValue(c)} — {fa(c.usedCount)}/{c.usageLimit ? fa(c.usageLimit) : "∞"}{dcExpired(c) ? " — منقضی" : ""}
```

#### discountList()
**File:** `src/lib/bot/admin.ts`

```
[L5369] ◀️ قبلی
[L5369] admin:dcl:{kind}:{p - 1}
[L5370] بعدی ▶️
[L5370] admin:dcl:{kind}:{p + 1}
[L5372] 📋 لیست کدها (صفحه {fa(p + 1)} از {fa(total)})
[L5373] 🔎 فیلتر: {label}
[L5374] کدی با این فیلتر وجود نداره.
[L5376] روی هر کد بزن تا جزئیات و مدیریتش باز بشه.
[L5377] از «➕ ساخت کد جدید» در داشبورد یه کد بساز.
[L5384] همه
[L5385] 🟢 فعال
[L5386] ⚪ غیرفعال
[L5388] {dcActive(c) ? "🟢" : "⚪"} {c.code}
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
[L5397] 🎟 کد {esc(c.code)}
[L5400] 📊 نوع: {dcTypeText(c.discountType, c.discountValue)}
[L5401] 🔝 سقف تخفیف: {dcCap(c.discountType, c.maxDiscountToman)}
[L5402] 🛒 حداقل سفارش: {dcMin(c.minOrderToman)}
[L5403] 🔢 استفاده: {fa(c.usedCount)} از {dcLimit(c.usageLimit)}
[L5404] 👤 هر کاربر: {dcPerUser(c.usageLimitPerUser)}
[L5405] ⏳ انقضا: {dcExpiry(c.expiresAt)}
[L5406] 📌 وضعیت: {dcStatus(c)}
[L5408] غیرفعال‌کردن موقتیه و آمار حفظ می‌شه، ولی حذف دائمیه.
```

#### discountDetailKb()
**File:** `src/lib/bot/admin.ts`

```
[L5414] 📊 آمار
[L5415] ✏️ ویرایش
[L5418] ⚪ غیرفعال کردن
[L5418] 🟢 فعال کردن
[L5419] 🗑 حذف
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
[L5438] @{esc(r.username)}
[L5438] #{fa(r.userId)}
```

#### discountStats()
**File:** `src/lib/bot/admin.ts`

```
[L5442] 📊 آمار کد {esc(c.code)}
[L5444] 🔢 تعداد استفاده: <b>{fa(s.count)} بار</b>
[L5445] 💰 مجموع تخفیف داده‌شده: <b>{money(s.discountedToman)}</b>
[L5446] 🛒 مجموع فروش با این کد: <b>{money(s.salesToman)}</b>
[L5450] 🕒 آخرین استفاده‌ها:
[L5452] {who(r)} — {day(r.createdAt)} — {money(r.discountToman)}
[L5453] هنوز استفاده‌ای ثبت نشده.
[L5456] فقط سفارش‌های پرداخت‌شده حساب می‌شن.
[L5458] ↩️ بازگشت
```

**Buttons:**
```
[ ↩️ بازگشت ] → admin:dc1:{c.id}
```

#### DC_FIELD_LABEL()
**File:** `src/lib/bot/admin.ts`

```
[L5464] مقدار
[L5465] سقف
[L5466] حداقل سفارش
[L5467] ظرفیت
[L5468] محدودیت کاربر
[L5469] انقضا
```

#### dcEditMenu()
**File:** `src/lib/bot/admin.ts`

```
[L5473] ✏️ ویرایش کد {esc(c.code)}
[L5474] کدوم بخش رو تغییر بدم؟
[L5476] متن کد و نوع تخفیف قابل تغییر نیستن.
[L5480] 💰 مقدار
[L5481] 🔝 سقف
[L5484] 🛒 حداقل سفارش
[L5485] 🔢 ظرفیت
[L5488] 👤 محدودیت کاربر
[L5489] ⏳ انقضا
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
[L5510] درصد جدید رو بفرست (۱ تا ۱۰۰):
[L5511] مبلغ جدید رو به تومان بفرست:
[L5513] سقف جدید تخفیف رو به تومان بفرست:
[L5515] حداقل مبلغ سفارش رو به تومان بفرست:
[L5517] ظرفیت کل جدید رو بفرست:
[L5519] هر کاربر چند بار بتونه استفاده کنه؟
[L5520] مدت اعتبار جدید رو انتخاب کن یا تاریخ شمسی بفرست:
[L5523] مثال درست: 1405/08/15
[L5525] استفاده‌های قبلی تغییری نمی‌کنن.
[L5526] عدد رو انگلیسی یا فارسی بفرست، بدون حرف و فاصله.
[L5527] ❌ انصراف
[L5531] ♾ بدون سقف
[L5533] 0️⃣ بدون حداقل
[L5535] ♾ نامحدود
[L5539] 1 بار
[L5540] 2 بار
[L5541] 3 بار
[L5542] ♾ نامحدود
[L5549] ۷ روز
[L5550] ۳۰ روز
[L5551] ♾ بدون انقضا
[L5558] ✏️ ویرایش {DC_FIELD_LABEL[f]}
[L5559] 🎟 کد: {code(c.code)}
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
[L5605] ✅ ویرایش انجام شد
[L5606] {DC_FIELD_LABEL[f]} کد {code(c.code)} به {dcFieldCurrent(c, f)} تغییر کرد.
[L5608] استفاده‌های قبلی تغییری نمی‌کنن.
[L5610] ↩️ بازگشت
```

**Buttons:**
```
[ ↩️ بازگشت ] → admin:dc1:{c.id}
```

#### dcCreatedView()
**File:** `src/lib/bot/admin.ts`

```
[L5614] ✅ کد ساخته شد
[L5615] کد {code(c.code)} فعال شد و آماده‌ی استفاده‌ست.
[L5617] متن کد رو برای مشتری‌ها بفرست.
[L5621] 📋 لیست کدها
[L5622] ➕ ساخت کد دیگر
```

**Buttons:**
```
[ 📋 لیست کدها ] → admin:dcl:l:0
[ ➕ ساخت کد دیگر ] → admin:dcnew
```

#### no()
**File:** `src/lib/bot/admin.ts`

```
[L5642] ⚠️ حساب مدیر پیدا نشد
[L5642] ابتدا /start را ارسال کنید.
```

#### gone()
**File:** `src/lib/bot/admin.ts`

```
[L5648] ➕ ساخت کد جدید
```

**Buttons:**
```
[ ➕ ساخت کد جدید ] → admin:dcnew
```

#### discountRoute()
**File:** `src/lib/bot/admin.ts`

```
[L5767] ℹ️ عملیات تکراری
[L5768] این کد قبلاً ثبت شده یا پیش‌نویسش پیدا نشد.
[L5770] از داشبورد وضعیت کدها رو ببین.
[L5789] ❌ خطا در ثبت
[L5790] ذخیره‌ی کد تخفیف انجام نشد.
[L5792] دوباره تلاش کن؛ اطلاعات واردشده حفظ شده.
[L5794] 🔁 تلاش دوباره
[L5802] <b>✅ کد تخفیف ساخته شد</b>

🎟️ کد: <code>{esc(dc.code)}</code>
💰 مقدار: {dcValueText(input.discountType, input.discountValue)}

💡 کد را به کاربران بدهید تا هنگام خرید وارد کنند.
[L5804] 🎟️ ساخت کد دیگر
[L5805] ↩️ بازگشت
[L5878] ❌ کد منقضی شده
[L5879] کد {code(dc.code)} منقضی شده و فعال نمی‌شه.
[L5881] اول از «✏️ ویرایش» تاریخ انقضا رو تمدید کن.
[L5883] ⏳ ویرایش انقضا
[L5883] ↩️ بازگشت
[L5893] ⚠️ غیرفعال کردن کد
[L5894] آیا از غیرفعال کردن کد {code(dc.code)} مطمئنی؟
[L5896] کاربران دیگه نمی‌تونن این کد رو استفاده کنن؛ هر وقت خواستی دوباره فعالش کن.
[L5899] ⚪ تأیید غیرفعال‌سازی
[L5900] ❌ انصراف
[L5932] ⚠️ حذف کد {esc(dc.code)}
[L5933] مطمئنی می‌خوای این کد رو حذف کنی؟
[L5935] حذف قابل بازگشت نیست. اگه فقط می‌خوای موقتاً کار نکنه، «غیرفعال کردن» بهتره.
[L5938] ✅ بله، حذف کن
[L5939] ❌ انصراف
[L5954] ✅ کد حذف شد
[L5955] کد {code(dc?.code ?? "")} برای همیشه حذف شد.
[L5957] سوابق استفاده‌های قبلی در گزارش‌ها باقی می‌مونه.
[L5959] 📋 لیست کدها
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
[L6042] ➕ ساخت کد جدید
```

**Buttons:**
```
[ ➕ ساخت کد جدید ] → admin:dcnew
```

#### thankYouHome()
**File:** `src/lib/bot/admin.ts`

```
[L6049] 🎉 پیام تشکر بعد از خرید
[L6050] مدیریت پیامی که بعد از هر خرید موفق برای کاربر ارسال می‌شود.
[L6053] 🖼️
[L6053] تصویر
[L6053] تنظیم شده
[L6053] تنظیم نشده
[L6054] 📝
[L6054] متن
[L6054] تنظیم شده
[L6054] تنظیم نشده
[L6055] 🟢
[L6055] ⚪
[L6055] وضعیت
[L6055] فعال
[L6055] غیرفعال
[L6058] برای ویرایش، روی دکمه مربوطه بزنید.
[L6062] 🖼️ تغییر تصویر
[L6063] 📝 ویرایش متن
[L6066] 👁️ پیش‌نمایش
[L6067] ⚪ غیرفعال کردن
[L6067] 🟢 فعال کردن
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
[L6095] ⚠️ متن بیش از حد طولانی است
[L6096] وقتی تصویر فعال است، حداکثر {fa(CAPTION_LIMIT)} کاراکتر مجاز است.
[L6098] متن را کوتاه‌تر کنید یا تصویر را حذف کنید.
[L6106] ✅ تصویر بروزرسانی شد
[L6106] تصویر پیام تشکر تغییر کرد.
```

#### broadcastKb()
**File:** `src/lib/bot/admin.ts`

```
[L6114] 📢 ارسال اعلان
[L6115] 📊 گزارش ارسال
```

**Buttons:**
```
[ 📢 ارسال اعلان ] → admin:bcnew
[ 📊 گزارش ارسال ] → admin:bcrep
```

#### statusLabel()
**File:** `src/lib/bot/admin.ts`

```
[L6120] فعال
[L6120] غیرفعال
```

#### growthText()
**File:** `src/lib/bot/admin.ts`

```
[L6129] 🎯 تشویقی
[L6130] ابزارهایی برای جذب مشتری جدید و ترغیب او به خرید.
[L6133] 🎟 کدهای تخفیف فعال: {fa(v.activeCodes)} کد
[L6134] 🧪 تست رایگان: {statusLabel(v.trialEnabled)}
[L6135] 🎁 دعوت دوستان: {statusLabel(v.referralEnabled)}
[L6138] با دعوت، تخفیف و تست رایگان، مشتری بیشتری جذب کنید.
```

#### commsText()
**File:** `src/lib/bot/admin.ts`

```
[L6148] 📣 اطلاع‌رسانی
[L6149] پیام‌هایی که کاربران از ربات شما می‌بینند را از این‌جا بسازید و به‌روزرسانی کنید.
[L6152] 🎉 پیام تشکر: {statusLabel(v.thankYouEnabled)}
[L6153] 📢 آخرین اعلان: {v.lastBroadcast ? ago(v.lastBroadcast, now) : "هنوز ارسال نشده"}
[L6154] 📌 عضویت اجباری: {statusLabel(v.forcedEnabled)}
[L6157] لحن و ظاهر این پیام‌ها، تصویر ربات شما نزد مشتریان است.
```

#### growthHome()
**File:** `src/lib/bot/admin.ts`

```
[L6178] 🎟 تخفیف‌ها
[L6179] 🧪 تست رایگان
[L6181] 🎁 دعوت دوستان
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
[L6209] 🎉 پیام تشکر
[L6210] 📢 اعلان همگانی
[L6212] 📌 عضویت اجباری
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
[L6232] 📢 مرکز اعلان‌ها
[L6233] ارسال پیام همگانی به کاربران ربات.
[L6236] 📢
[L6236] اعلان‌های ارسال‌شده امروز
[L6237] 👤
[L6237] دریافت‌کنندگان
[L6238] ❌
[L6238] ناموفق
[L6241] ارسال همگانی پس از تأیید شما شروع می‌شود.
```

#### AUD()
**File:** `src/lib/bot/admin.ts`

```
[L6247] همه کاربران
[L6247] دارای سرویس
[L6247] بدون سرویس
```

#### RL()
**File:** `src/lib/bot/admin.ts`

```
[L6264] {emoji} {label}: {value}
```

#### onOff()
**File:** `src/lib/bot/admin.ts`

```
[L6265] 🟢
[L6265] ⚪
```

#### refAmountPrompt()
**File:** `src/lib/bot/admin.ts`

```
[L6268] ⚠️ مبلغ نامعتبر
[L6268] ✏️ مبلغ پاداش
[L6269] مبلغ واردشده قابل قبول نیست.
[L6269] مبلغ جدید را به تومان بفرستید.
[L6270] 🎁
[L6270] مبلغ فعلی
[L6271] مبلغ غیرمنفی به تومان؛ صفر بدون پاداش.
```

#### referralsHome()
**File:** `src/lib/bot/admin.ts`

```
[L6279] 🎁 سیستم دعوت
[L6280] آمار دعوت کاربران و پاداش‌ها.
[L6283] برنامه‌ی پاداش
[L6283] فعال
[L6283] غیرفعال
[L6284] 🎁
[L6284] پاداش هر دعوت
[L6285] 👤
[L6285] کل دعوت‌ها
[L6286] ✅
[L6286] پاداش پرداخت‌شده
[L6287] ⏳
[L6287] بدون پاداش
[L6288] 💰
[L6288] مجموع پاداش
[L6291] پاداش هنگام عضویت دوست، خودکار به کیف پول دعوت‌کننده اضافه می‌شود.
[L6295] 👤 دعوت‌کنندگان
[L6296] 💵 پاداش‌ها
[L6298] ⚙️ تنظیمات پاداش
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
[L6309] ⚙️ تنظیمات پاداش
[L6310] مبلغ و وضعیت برنامه‌ی پاداش دعوت.
[L6313] وضعیت
[L6313] فعال
[L6313] غیرفعال
[L6314] 🎁
[L6314] مبلغ پاداش
[L6315] 👤
[L6315] شرط پرداخت
[L6315] عضویت دوست
[L6318] پاداش هنگام عضویت دوست با لینک دعوت، فقط یک بار و خودکار پرداخت می‌شود.
[L6322] ✏️ تغییر مبلغ پاداش
[L6323] ⚪ غیرفعال کردن
[L6323] 🟢 فعال کردن
```

**Buttons:**
```
[ ✏️ تغییر مبلغ پاداش ] → admin:refsetamt
[ {st.enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} ] → admin:refsettgl
```

#### KEYCAP()
**File:** `src/lib/bot/admin.ts`

```
[L6330] 🔟
```

#### row()
**File:** `src/lib/bot/admin.ts`

```
[L6343] 🟢
[L6343] 🔴
[L6343] فعال
[L6343] غیرفعال
```

#### securityHome()
**File:** `src/lib/bot/admin.ts`

```
[L6347] 🔐 امنیت
[L6348] وضعیت تنظیمات امنیتی سیستم.
[L6351] احراز هویت مدیر
[L6352] بررسی Telegram ID
[L6353] ثبت فعالیت‌ها
[L6354] اطلاعات حساس
[L6356] 🟢
[L6356] 🔴
[L6356] وضعیت کلی
[L6356] ایمن
[L6356] نیازمند بررسی
[L6359] همه تنظیمات امنیتی در وضعیت مطلوب هستند.
[L6360] برخی تنظیمات امنیتی نیازمند بررسی هستند.
[L6364] 🔎 بررسی امنیت
[L6365] 📋 فعالیت مدیر
```

**Buttons:**
```
[ 🔎 بررسی امنیت ] → admin:secchk
[ 📋 فعالیت مدیر ] → admin:audit:0
```

#### securityCheck()
**File:** `src/lib/bot/admin.ts`

```
[L6376] رمز وب‌هوک
[L6377] کلید رمزگذاری
[L6383] 🔎 بررسی امنیت
[L6384] نتیجه بررسی تنظیمات حساس.
[L6385] ✅
[L6385] ❌
[L6385] تنظیم شده
[L6385] تنظیم نشده
[L6386] همه موارد به‌درستی تنظیم شده‌اند.
[L6386] موارد تنظیم‌نشده را تکمیل کنید.
```

**Buttons:**
```
[ 🔄 بروزرسانی ] → admin:secchk
```

#### target()
**File:** `src/lib/bot/admin.ts`

```
[L6405]  · کاربر {code(x.target_id)}
[L6406]  · {code(String(x.target_id).slice(0, 8))}
```

#### auditPage()
**File:** `src/lib/bot/admin.ts`

```
[L6408] 📅 {shortWhen(new Date(x.created_at))} · {esc(x.action)}{target(x)}
[L6413] 📋 فعالیت مدیر
[L6414] گزارش ثبت فعالیت‌های حساس.
[L6415] 📄
[L6415] صفحه
[L6415] {fa(page + 1)} از {fa(pages(total))}
[L6416] فعالیتی ثبت نشده است.
```

#### GENERIC_ERROR()
**File:** `src/lib/bot/admin.ts`

```
[L6449] ❌ عملیات انجام نشد
[L6450] خطایی در پردازش درخواست رخ داد.
[L6452] لطفاً دوباره تلاش کنید.
```

#### ask()
**File:** `src/lib/bot/admin.ts`

```
[L6465] ⚠️ حساب مدیر پیدا نشد
[L6465] ابتدا /start را ارسال کنید.
```

#### route()
**File:** `src/lib/bot/admin.ts`

```
[L6542] ⚠️ غیرفعال کردن پشتیبانی
[L6543] آیا مطمئنید؟ کاربران دیگر دکمهٔ «ارتباط با پشتیبانی» را نمی‌بینند.
[L6544] 👤
[L6544] آیدی فعلی
[L6544] تنظیم نشده
[L6545] هر وقت می‌توانید دوباره فعالش کنید.
[L6547] ⚪ تأیید غیرفعال‌سازی
[L6573] 🔎 جست‌وجو
[L6573] نوع جست‌وجو را انتخاب کنید.
[L6576] 👥 کاربر
[L6577] 📦 سرویس / سفارش
[L6585] ❌ عملیات لغو شد
[L6585] هیچ تغییری اعمال نشد.
[L6597] 🚪 خروج از پنل
[L6598] از پنل مدیریت خارج شدید.
[L6600] برای ورود دوباره از دستور /admin استفاده کنید.
[L6635] 🧾 تراکنش‌های کاربر
[L6636] فهرست تراکنش‌های {payUserName(u)}.
[L6660] ✅ زبان تغییر کرد
[L6660] زبان کاربر بروزرسانی شد.
[L6661] 🌐
[L6661] زبان جدید
[L6661] فارسی
[L6673] ✉️ ارسال پیام به کاربر
[L6674] متن پیام برای {payUserName(u)} را ارسال کنید.
[L6676] پیام با عنوان «پیام از مدیریت ApexNet» ارسال می‌شود.
[L6689] ⚠️ عملیات ممکن نیست
[L6690] این عملیات برای این کاربر قابل انجام نیست.
[L6692] مسدودسازی مدیر سیستم امکان‌پذیر نیست.
[L6702] ⚠️ مسدود کردن کاربر
[L6703] آیا از مسدودسازی {payUserName(u)} مطمئن هستید؟
[L6705] کاربر مسدود دیگر به ربات دسترسی نخواهد داشت.
[L6707] 🚫 تأیید مسدودسازی
[L6713] 🔓 رفع مسدودی کاربر
[L6714] آیا از رفع مسدودی {payUserName(u)} مطمئن هستید؟
[L6716] کاربر دوباره به ربات دسترسی خواهد داشت.
[L6718] 🔓 تأیید رفع مسدودی
[L6730] ⚠️ عملیات ممکن نیست
[L6731] این عملیات برای این کاربر قابل انجام نیست.
[L6733] مسدودسازی مدیر سیستم امکان‌پذیر نیست.
[L6758] ⚠️ حساب مسدود شد
[L6758] حساب ApexNet شما توسط مدیریت مسدود شد.
[L6759] ✅ حساب فعال شد
[L6759] حساب ApexNet شما دوباره فعال شد.
[L6764] ✅ عملیات انجام شد
[L6764] وضعیت کاربر بروزرسانی شد.
[L6767] ⚪
[L6767] 🟢
[L6768] وضعیت جدید
[L6769] مسدود
[L6769] فعال
[L6784] ➕ افزایش موجودی
[L6784] ➖ کاهش موجودی
[L6785] مبلغ را به تومان ارسال کنید.
[L6786] 💵
[L6786] نمونه
[L6787] فقط عدد مثبت پذیرفته می‌شود؛ ارقام فارسی و عربی هم مجازند.
[L6800] admin-adjust:{d}
[L6801] Admin wallet credit
[L6801] Admin wallet debit
[L6808] ℹ️ عملیات تکراری
[L6808] این عملیات قبلاً انجام شده است.
[L6815] ⚠️ موجودی کافی نیست
[L6816] موجودی کاربر برای این کاهش کافی نیست.
[L6818] مبلغ کمتری وارد کنید.
[L6833] 👛 موجودی کیف پول تغییر کرد
[L6833] موجودی کیف پول شما توسط مدیریت بروزرسانی شد.
[L6836] ➕
[L6836] ➖
[L6837] مبلغ افزایش
[L6837] مبلغ کاهش
[L6840] 👛
[L6840] موجودی جدید
[L6848] <b>🧾 رسید افزایش موجودی</b>
[L6848] <b>🧾 رسید کاهش موجودی</b>
[L6852] 👤
[L6852] کاربر
[L6852] <b>{payUserName(u)}</b>
[L6853] 🆔
[L6853] شناسه
[L6854] 💵
[L6854] مبلغ
[L6855] 👛
[L6855] موجودی قبل
[L6856] 💎
[L6856] موجودی بعد
[L6856] <b>{money(r.after)}</b>
[L6857] 🕒
[L6857] زمان
[L6857] ‏{JTIME.format(now)} | {JDATE.format(now)}
[L6858] ✅
[L6858] وضعیت
[L6858] موفق
[L6861] این تغییر در تاریخچه‌ی کاربر ثبت شد.
[L6907] ⏳ در حال دریافت اطلاعات از 3X-UI
[L6907] سرور {esc(x.srv.name)}
[L6914] ⚠️ کلاینت پیدا نشد
[L6915] کلاینت این سرویس در 3X-UI پیدا نشد.
[L6917] ممکن است کلاینت از پنل حذف شده باشد.
[L6928] 🔄 بروزرسانی
[L6936] ✅ همگام‌سازی انجام شد
[L6936] اطلاعات سرویس {code(x.s.publicId)} با 3X-UI همگام شد.
[L6945] 🔗 وضعیت 3X-UI
[L6945] وضعیت کلاینت سرویس {code(x.s.publicId)} در پنل.
[L6947] 🟢
[L6947] اتصال
[L6947] برقرار
[L6948] 📧
[L6948] ایمیل کلاینت
[L6949] 📡
[L6950] 🟢
[L6950] ⌛
[L6950] وضعیت کلاینت
[L6950] فعال
[L6950] منقضی
[L6973] ♻️ تمدید سرویس
[L6974] مدت تمدید سرویس {code(s.publicId)} را انتخاب کنید.
[L6976] تمدید توسط مدیر رایگان است.
[L6980] ۷ روز
[L6981] ۳۰ روز
[L6984] ۶۰ روز
[L6985] ۹۰ روز
[L6999] ♻️ تأیید تمدید
[L7000] لطفاً جزئیات را بررسی و تأیید کنید.
[L7003] 🆔
[L7003] سرویس
[L7004] 📅
[L7004] مدت تمدید
[L7004] {fa(num(c))} روز
[L7005] 💵
[L7005] هزینه
[L7005] رایگان (مدیر)
[L7008] تمدید در 3X-UI و دیتابیس اعمال می‌شود.
[L7010] ✅ تأیید تمدید
[L7024] سرور این سرویس در دسترس نیست.
[L7025] ⏳ در حال تمدید سرویس
[L7025] لطفاً چند لحظه صبر کنید.
[L7029] کلاینت در 3X-UI پیدا نشد یا اتصال برقرار نشد.
[L7040] 3X-UI تغییر تاریخ را تأیید نکرد.
[L7066] ✅ سرویس تمدید شد
[L7066] تمدید با موفقیت انجام شد.
[L7068] 🆔
[L7068] سرویس
[L7069] 📅
[L7069] مدت تمدید
[L7069] {fa(num(c))} روز
[L7070] 📅
[L7070] پایان جدید
[L7086] ⚠️ توقف سرویس
[L7087] آیا از توقف سرویس {code(s.publicId)} مطمئن هستید؟
[L7089] کلاینت از 3X-UI حذف می‌شود و کاربر دسترسی نخواهد داشت.
[L7091] 🚫 تأیید توقف
[L7097] ⚠️ حذف سرویس
[L7098] آیا از حذف سرویس {code(s.publicId)} مطمئن هستید؟
[L7100] این عملیات غیرقابل بازگشت است.
[L7102] 🗑️ تأیید حذف
[L7111] ⏳ در حال حذف کلاینت از 3X-UI
[L7111] لطفاً چند لحظه صبر کنید.
[L7132] ✅ سرویس متوقف شد
[L7132] سرویس {code(x.s.publicId)} متوقف و کلاینت آن حذف شد.
[L7157] ✅ سرویس حذف شد
[L7157] سرویس {code(x.s.publicId)} از ApexNet و 3X-UI حذف شد.
[L7179] ⏳ در حال تست اتصال سرورها
[L7179] لطفاً چند لحظه صبر کنید.
[L7186] 🩺 سلامت سرورها
[L7187] نتیجه تست اتصال زنده همه سرورها.
[L7188] 🟢
[L7188] 🔴
[L7188] قطع
[L7190] هنوز سروری ثبت نشده است.
[L7192] سرورهای قطع را بررسی کنید.
[L7193] همه سرورها متصل هستند.
[L7207] ⏳ در حال همگام‌سازی سرورها
[L7207] {fa(svcs.length)} سرویس فعال بررسی می‌شود.
[L7238] ⚠️ همگام‌سازی سرورها انجام شد
[L7238] ✅ همگام‌سازی سرورها انجام شد
[L7239] مصرف سرویس‌های فعال از 3X-UI بروزرسانی شد.
[L7240] ✅
[L7240] موفق
[L7240] ❌
[L7240] ناموفق
[L7242] برای سرویس‌های ناموفق، اتصال سرور را بررسی کنید.
[L7243] همه سرویس‌ها با موفقیت همگام شدند.
[L7259] 👤 کاربران سرور
[L7260] کاربرانی که روی این سرور سرویس دارند.
[L7261] 🔢
[L7261] تعداد کل
[L7263] برای مشاهده پروفایل روی نام کاربر بزنید.
[L7264] هنوز کاربری روی این سرور سرویس ندارد.
[L7288] 🔗 پنل 3X-UI
[L7289] داده‌های زنده پنل سرور {esc(s.name)}.
[L7291] برای بروزرسانی اطلاعات از دکمه همگام‌سازی استفاده کنید.
[L7295] 📡 Inbounds
[L7296] 👤 Clients
[L7299] 📶 Traffic
[L7300] 🧪 تست اتصال
[L7316] ⏳ در حال تست اتصال
[L7316] سرور {esc(s.name)}
[L7323] ✅ اتصال سالم است
[L7324] نتیجه تست اتصال سرور {esc(s.name)}.
[L7325] 🟢
[L7325] وضعیت
[L7325] متصل
[L7325] ⏱️
[L7325] زمان پاسخ
[L7326] سرور آماده استفاده است.
[L7328] 🔄 همگام‌سازی
[L7334] ❌ اتصال برقرار نشد
[L7335] نتیجه تست اتصال سرور {esc(s.name)}.
[L7336] 🔴
[L7336] وضعیت
[L7336] قطع
[L7337] آدرس، نام کاربری و رمز پنل را بررسی کنید.
[L7356] ⚠️ غیرفعال کردن فروش
[L7357] آیا از غیرفعال کردن فروش روی سرور {esc(s.name)} {esc(s.flag)} مطمئنید؟
[L7360] سرویس‌های فعلی این سرور تحت تأثیر قرار نمی‌گیرند؛ هر وقت می‌توانید دوباره فعالش کنید.
[L7364] ⚪ تأیید غیرفعال‌سازی
[L7365] ❌ انصراف
[L7380] ✅ فروش فعال شد.
[L7397] ✅ فروش غیرفعال شد.
[L7428] 🟢 سرویس اشتراک سالم است
[L7428] Subscription Service پنل پاسخ داد.
[L7429] 🔗
[L7429] آدرس
[L7432] 🔴 سرویس اشتراک پاسخ نمی‌دهد
[L7433] لینک‌های اشتراک کاربران کار نخواهند کرد.
[L7434] 🔗
[L7434] آدرس
[L7434] ⚠️
[L7434] خطا
[L7435] Subscription را در تنظیمات پنل فعال کنید و دامنه/پورت/مسیر را بررسی کنید.
[L7449] ⚠️ لینک اشتراک ثبت نشده
[L7449] برای این سرویس لینک اشتراک ذخیره نشده است.
[L7457] <b>🔗 لینک اشتراک سرویس {esc(s.publicId)}</b>

<code>{esc(s.subscriptionLink)}</code>

💡 برای کپی، روی لینک بزنید و در برنامه به‌عنوان Subscription‏ اضافه کنید.
[L7468] ✅ ارسال شد
[L7468] لینک و QR اشتراک برای کاربر ارسال شد.
[L7475] ❌ ارسال ناموفق بود
[L7476] پیام به کاربر نرسید.
[L7478] ممکن است کاربر ربات را مسدود کرده باشد.
[L7507] ⚠️ این سرور سرویس ثبت‌شده دارد و حذف نمی‌شود.
[L7516] <b>🗑 حذف سرور</b>
[L7517] آیا از حذف سرور {esc(s.name)} {esc(s.flag)} مطمئنید؟
این عمل قابل بازگشت نیست.
[L7520] ✅ بله، حذف شود
[L7521] ❌ خیر
[L7535] ✅ سرور حذف شد.
[L7535] ↩️ بازگشت
[L7541] 🔄 در حال بروزرسانی...
[L7564] 🧮 فیلتر نوع
[L7565] گروه تراکنش‌ها را انتخاب کنید.
[L7567] برای جستجوی دقیق‌تر، وضعیت مورد نظر را انتخاب کنید.
[L7571] {KEEP_ROW}✅ موفق
[L7572] ❌ ناموفق
[L7574] {KEEP_ROW}⏳ در انتظار
[L7589] 🧾 تراکنش‌ها
[L7590] فهرست همه‌ی تراکنش‌های مالی کاربران.
[L7627] ⚠️ لغو سفارش
[L7628] آیا از لغو این سفارش مطمئن هستید؟
[L7631] 🆔
[L7631] سفارش
[L7632] 💵
[L7632] مبلغ برگشتی
[L7635] مبلغ به کیف پول کاربر برمی‌گردد.
[L7637] 🚫 تأیید لغو سفارش
[L7647] ℹ️ سفارش پیدا نشد
[L7647] سفارش مورد نظر در سیستم وجود ندارد.
[L7653] ℹ️ عملیات تکراری
[L7653] این سفارش دیگر در حال پردازش نیست.
[L7674] refund failed
[L7681] ↩️ سفارش لغو شد
[L7681] سفارش شما لغو و مبلغ آن به کیف پول شما برگردانده شد.
[L7682] 💵
[L7682] مبلغ
[L7687] ✅ سفارش لغو شد
[L7687] سفارش لغو و مبلغ به کیف پول کاربر برگردانده شد.
[L7688] 💵
[L7688] مبلغ
[L7737] <b>✍️ پاسخ به درخواست {t.publicId}</b>

متن پاسخ را ارسال کنید.
[L7738] ❌ انصراف
[L7752] 📝 یادداشت داخلی
[L7753] یادداشت را بنویسید. کاربر آن را نمی‌بیند.
[L7755] یادداشت در تاریخچه‌ی درخواست ذخیره می‌شود.
[L7757] ❌ انصراف
[L7770] {tkE(status)} {tkL(status)}
[L7774] ✏️ تغییر وضعیت
[L7775] وضعیت جدید درخواست را انتخاب کنید.
[L7776] وضعیت فعلی
[L7777] با «حل‌شده»، پیام اطلاع‌رسانی برای کاربر ارسال می‌شود.
[L7801] {prioE(priority)} {prioL(priority)}
[L7807] ⚡ اولویت درخواست
[L7808] اولویت جدید را انتخاب کنید.
[L7811] ⚡
[L7811] اولویت فعلی
[L7811] {prioE(t.priority)} {esc(prioL(t.priority))}
[L7813] اولویت فقط برای مدیریت است و کاربر آن را نمی‌بیند.
[L7842] ✅ <b>درخواست {row.public_id} حل شد</b>

اگر مشکل دیگری دارید، یک درخواست جدید ثبت کنید.
[L7843] 🆕 درخواست جدید
[L7860] 📋 وضعیت درخواست پشتیبانی
[L7861] وضعیت درخواست شما تغییر کرد.
[L7864] 📌
[L7864] نوع مشکل
[L7865] وضعیت جدید
[L7868] برای پیگیری از «💬 پشتیبانی» استفاده کنید.
[L7874] <b>✅ وضعیت تغییر کرد</b>

🎫 درخواست: <code>{row.public_id}</code>
📌 وضعیت جدید: {tkE(c ?? "")} {esc(tkL(c ?? ""))}
[L7898] ✅ تغییر ذخیره شد
[L7899] اولویت درخواست به‌روزرسانی شد.
[L7902] ⚡
[L7902] اولویت جدید
[L7902] {prioE(c ?? "")} {esc(prioL(c ?? ""))}
[L7904] می‌توانید درخواست را دوباره بررسی کنید.
[L7940] ✅ سرور تست تغییر کرد
[L7941] 🌍
[L7941] سرور جدید
[L7941] {esc(s.location)} {s.flag}
[L7955] ⚠️ غیرفعال کردن تست رایگان
[L7956] آیا مطمئنید؟ کاربران جدید دیگر تست رایگان نمی‌بینند.
[L7958] هر وقت می‌توانید دوباره فعالش کنید.
[L7960] ⚪ تأیید غیرفعال‌سازی
[L7969] ✅ وضعیت تست رایگان تغییر کرد
[L7970] 🟢 وضعیت جدید: فعال
[L7970] ⚪ وضعیت جدید: غیرفعال
[L7982] ✅ وضعیت تست رایگان تغییر کرد
[L7983] 🟢 وضعیت جدید: فعال
[L7983] ⚪ وضعیت جدید: غیرفعال
[L7992] ✏️ ویرایش حجم و مدت تست
[L7992] مقادیر جدید را در ۲ خط ارسال کنید.
[L7993] 1️⃣ حجم تست (گیگابایت، مثلاً 0.2 برای ۲۰۰ مگابایت): 0.2
[L7993] 2️⃣ مدت اعتبار (روز): 1
[L8001] 🖼️ تغییر تصویر
[L8001] تصویر جدید پیام تشکر را ارسال کنید.
[L8002] 🖼️
[L8002] تصویر فعلی
[L8002] تنظیم شده
[L8002] تنظیم نشده
[L8008] یا تصویر فعلی را حذف کنید:
[L8009] 🗑️ حذف تصویر
[L8017] ✅ تصویر حذف شد
[L8017] پیام تشکر از این پس فقط متنی ارسال می‌شود.
[L8026] 📝 ویرایش متن
[L8027] متن جدید پیام تشکر را ارسال کنید (حداکثر {fa(t.imageFileId ? CAPTION_LIMIT : TEXT_LIMIT)} کاراکتر).
[L8028] متن فعلی:
{esc(t.text.slice(0, 1500)) || "—"}
[L8029] برای پررنگ کردن از **متن** استفاده کنید.
[L8039] ℹ️ متن تنظیم نشده
[L8039] ابتدا متن پیام را وارد کنید.
[L8056] ⚠️ غیرفعال کردن پیام تشکر
[L8057] آیا مطمئنید؟ کاربران دیگر پیام تشکر بعد از خرید را نمی‌بینند.
[L8059] هر وقت می‌توانید دوباره فعالش کنید.
[L8061] ⚪ تأیید غیرفعال‌سازی
[L8084] 👤 انتخاب مخاطب
[L8084] اعلان برای چه گروهی ارسال شود؟
[L8086] 👤
[L8086] همه کاربران
[L8087] 📦
[L8087] دارای سرویس
[L8088] ⚪
[L8088] بدون سرویس
[L8092] 👤 همه کاربران
[L8094] 📦 دارای سرویس
[L8095] ⚪ بدون سرویس
[L8107] 📝 متن اعلان
[L8108] متن اعلان را ارسال کنید.
[L8109] 👤
[L8109] گروه
[L8110] حداکثر ۳٬۰۰۰ کاراکتر مجاز است.
[L8121] ℹ️ عملیات تکراری
[L8121] این اعلان قبلاً ارسال شده یا پیش‌نویس آن پیدا نشد.
[L8125] 📢 اطلاعیه ApexNet
[L8162] ✅ ارسال اعلان پایان یافت
[L8163] گزارش نهایی ارسال:
[L8164] ✅
[L8164] موفق
[L8164] ❌
[L8164] ناموفق
[L8166] ارسال ناموفق معمولاً برای کاربرانی است که ربات را مسدود کرده‌اند.
[L8167] اعلان به همه مخاطبان رسید.
[L8179] ℹ️ متن دیگر در دسترس نیست
[L8179] این پیش‌نمایش منقضی شده؛ دوباره اعلان را بسازید.
[L8183] 📝 متن کامل اعلان
[L8198] 📊 گزارش ارسال
[L8199] آخرین اعلان‌های ارسال‌شده.
[L8203] 📅
[L8205] ✅ {fa(Number(r.details?.sent ?? 0))} · ❌ {fa(Number(r.details?.failed ?? 0))}
[L8209] هنوز اعلانی ارسال نشده است.
[L8224] ابتدا مبلغ پاداش را تعیین کنید.
[L8233] ⚠️ غیرفعال کردن برنامه دعوت
[L8234] آیا مطمئنید؟ دعوت‌های جدید دیگر پاداشی نمی‌گیرند.
[L8236] هر وقت می‌توانید دوباره فعالش کنید.
[L8238] ⚪ تأیید غیرفعال‌سازی
[L8275] 👤 دعوت‌کنندگان
[L8276] فهرست دعوت‌کنندگان بر اساس تعداد دعوت.
[L8279] برای مشاهده پروفایل روی نام دعوت‌کننده بزنید.
[L8280] هنوز دعوتی ثبت نشده است.
[L8284] 👤 {esc(nm.get(id) ?? "#" + id)}: {fa(cnt)} دعوت
[L8317] 💵 پاداش‌ها
[L8318] آخرین پاداش‌های پرداخت‌شده.
[L8321] 🔢
[L8321] تعداد کل
[L8322] 💰
[L8322] مجموع
[L8323] 📄
[L8323] صفحه
[L8323] {fa(page + 1)} از {fa(pages(all.length))}
[L8327] هر ردیف دعوت‌کننده و دوست دعوت‌شده را نشان می‌دهد.
[L8328] هنوز پاداشی پرداخت نشده است.
[L8333] ✅ {first(r.referrer_user_id)} ← {first(r.referred_user_id)} · {fa(Number(r.reward_amount_toman ?? 0))}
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
[L7021] ❌ تمدید انجام نشد
[L7021] بعد از بررسی وضعیت پنل دوباره تلاش کنید.
```

**Buttons:**
```
[ 🔄 تلاش مجدد ] → admin:srenok:{b}:{c}
```

#### progress()
**File:** `src/lib/bot/admin.ts`

```
[L8131] 📢 در حال ارسال اعلان
[L8131] لطفاً تا پایان ارسال منتظر بمانید.
[L8133] 🔢
[L8133] ارسال‌شده
[L8133] {fa(ok + fail)} از {fa(ids.length)}
[L8135] ⏳
[L8136] پیشرفت
[L8137] {fa(ids.length ? Math.floor(((ok + fail) / ids.length) * 100) : 100)}٪
```

#### handleAdminText()
**File:** `src/lib/bot/admin.ts`

```
[L8375] ↩️ بازگشت
[L8394] ⌛ زمان عملیات تمام شد
[L8395] دوباره از ثبت کارت شروع کنید.
[L8397] از دکمهٔ «➕ ثبت کارت» دوباره شروع کنید.
[L8400] ⌛ زمان عملیات تمام شد
[L8401] مهلت ورود اطلاعات به پایان رسید.
[L8403] دوباره از منو شروع کنید.
[L8405] ➕ ثبت کارت
[L8431] c{from}-{to}
[L8436] ⚠️ بازه نامعتبر
[L8437] دو تاریخ معتبر شمسی بفرستید؛ پایان نباید قبل از شروع باشد.
[L8439] مثال: ۱۴۰۵/۰۹/۰۱ و در خط بعد ۱۴۰۵/۰۹/۱۲
[L8481] ✅ مبلغ پاداش بروزرسانی شد
[L8481] 💵
[L8481] مبلغ جدید
[L8489] {KEEP_ROW}🔎 جستجوی دوباره
[L8502] 🔎 تراکنش پیدا شد
[L8504] 🆔
[L8504] شناسه
[L8505] برای دیدن جزئیات روی دکمه بزنید.
[L8507] 🧾 جزئیات تراکنش
[L8519] 🔎 کاربر پیدا شد
[L8521] 🔢
[L8521] آیدی
[L8522] تراکنش‌های این کاربر را ببینید.
[L8524] 🧾 تراکنش‌های کاربر
[L8544] 🔎 جستجوی دوباره
[L8550] ℹ️ کاربری پیدا نشد
[L8551] کاربری با این مشخصات پیدا نشد.
[L8553] مشخصات را بررسی کنید و دوباره جستجو کنید.
[L8562] 🔎 نتایج جستجو
[L8563] کاربران مطابق با مشخصات شما:
[L8564] 🔢
[L8564] تعداد
[L8567] برای ورود به کیف پول روی نام کاربر بزنید.
[L8568] برای مشاهده پروفایل روی نام کاربر بزنید.
[L8574] {u.firstName}{u.lastName ? " " + u.lastName : ""}
[L8597] 🔎 جستجوی دوباره
[L8602] ℹ️ موردی پیدا نشد
[L8603] موردی با این شناسه پیدا نشد.
[L8605] شناسه را بررسی کنید و دوباره جستجو کنید.
[L8613] 🔎 نتایج جستجو
[L8614] موارد مطابق با شناسه‌ی شما:
[L8615] 🔢
[L8615] تعداد
[L8616] برای مشاهده جزئیات روی هر مورد بزنید.
[L8649] 🔎 جستجوی دوباره
[L8654] ℹ️ سرویسی پیدا نشد
[L8655] سرویسی با این مشخصات پیدا نشد.
[L8657] مشخصات را بررسی کنید و دوباره جستجو کنید.
[L8667] 🔎 نتایج جستجو
[L8668] سرویس‌های مطابق با مشخصات شما:
[L8669] 🔢
[L8669] تعداد
[L8670] برای مشاهده جزئیات روی هر سرویس بزنید.
[L8685] ⚠️ مبلغ نامعتبر است
[L8685] فقط عدد مثبت ارسال کنید.
[L8685] 💵
[L8685] نمونه
[L8701] ⚠️ موجودی کافی نیست
[L8702] موجودی کاربر برای این کاهش کافی نیست.
[L8704] مبلغ کمتری وارد کنید.
[L8716] 👛 تأیید اصلاح موجودی
[L8717] لطفاً جزئیات عملیات را بررسی و تأیید کنید.
[L8720] 👤
[L8720] کاربر
[L8721] ➕
[L8721] ➖
[L8721] نوع عملیات
[L8721] افزایش
[L8721] کاهش
[L8722] 💵
[L8722] مبلغ
[L8723] 👛
[L8723] موجودی فعلی
[L8724] 👛
[L8724] موجودی پس از عملیات
[L8727] پس از تأیید، عملیات قابل بازگشت نیست.
[L8729] ✅ تأیید و اعمال
[L8743] ✉️ پیام از مدیریت ApexNet
[L8747] ✅ پیام ارسال شد
[L8747] پیام شما با موفقیت به کاربر رسید.
[L8752] ❌ ارسال پیام ناموفق بود
[L8753] پیام به کاربر نرسید.
[L8755] ممکن است کاربر ربات را مسدود کرده باشد.
[L8768] ⚠️ پیام نامعتبر است.
لطفاً متن پاسخ را ارسال کنید.
[L8769] ❌ انصراف
[L8784] <b>💬 پاسخ پشتیبانی</b>

🎫 درخواست: <code>{t.publicId}</code>

{esc(body)}
[L8789] ✍️ ارسال پیام جدید
[L8790] ✅ مشکلم حل شد
[L8803] ⚠️ ارسال به کاربر ممکن نشد
[L8804] کاربر ربات را مسدود کرده است یا پیام قابل ارسال نیست.
[L8806] پاسخ ذخیره نشد؛ بعداً دوباره تلاش کنید.
[L8826] <b>✅ پاسخ ارسال شد</b>

🎫 درخواست: <code>{t.publicId}</code>
👤 کاربر: <b>{payUserName(u)}</b>
🕒 زمان: {tWhen(new Date())}
📌 وضعیت جدید: 🕐 منتظر کاربر
[L8827] 🎫 مشاهده درخواست
[L8839] ⚠️ یادداشت خالی است
[L8839] ⚠️ پاسخ خالی است
[L8840] لطفاً متن یادداشت را بنویسید.
[L8840] لطفاً متن پاسخ را بنویسید.
[L8842] فقط متن ارسال کنید.
[L8844] ❌ انصراف
[L8858] ✅ یادداشت ذخیره شد
[L8859] یادداشت فقط برای مدیران قابل مشاهده است.
[L8861] می‌توانید به درخواست برگردید.
[L8872] ⚠️ متن بیش از حد طولانی است
[L8873] حداکثر ۳٬۰۰۰ کاراکتر مجاز است.
[L8875] متن را کوتاه‌تر کنید.
[L8889] 📢 پیش‌نمایش اعلان
[L8890] لطفاً متن و مخاطبان را بررسی و تأیید کنید.
[L8893] 👤
[L8893] مخاطب
[L8894] 🔢
[L8894] تعداد دریافت‌کنندگان
[L8895] 📝
[L8895] متن اعلان
[L8898] پس از تأیید، ارسال قابل توقف نیست.
[L8901] ✅ تأیید و ارسال
[L8910] ℹ️ منتظر تأیید
[L8910] برای ادامه از دکمه «✅ تأیید و ارسال» یا «❌ انصراف» استفاده کنید.
[L8919] ⚠️ قیمت نامعتبر است
[L8919] فقط عدد مثبت ارسال کنید.
[L8919] 💵
[L8919] نمونه
[L8940] ✅ قیمت بروزرسانی شد
[L8940] قیمت جدید اعمال شد.
[L8941] 💵
[L8941] قیمت جدید
[L8968] ⚠️ مقادیر نامعتبر است
[L8968] حجم باید عددی بزرگ‌تر از صفر و مدت یک عدد صحیح مثبت باشد.
[L8978] ✅ تنظیمات تست بروزرسانی شد
[L8979] 📦
[L8979] حجم جدید
[L8979] 📅
[L8979] مدت جدید
[L8979] {fa(days)} روز
[L8986] ⚠️ تصویر ارسال نشد
[L8986] لطفاً یک تصویر ارسال کنید.
[L8996] ⚠️ متن بیش از حد طولانی است
[L8998] وقتی تصویر فعال است، حداکثر {fa(CAPTION_LIMIT)} کاراکتر مجاز است.
[L8999] حداکثر {fa(TEXT_LIMIT)} کاراکتر مجاز است.
[L9002] متن را کوتاه‌تر کنید یا تصویر را حذف کنید.
[L9002] متن را کوتاه‌تر کنید.
[L9012] ✅ متن بروزرسانی شد
[L9012] متن پیام تشکر تغییر کرد.
[L9035] تعداد خطوط باید دقیقاً ۴ باشد.
[L9067] ✅ تنظیمات اشتراک ذخیره شد
[L9068] لینک‌های جدید با تنظیمات ثبت‌شده ساخته می‌شوند.
[L9069] 🔗
[L9069] اشتراک
[L9069] ثبت شده ✅
[L9072] Subscription را در پنل فعال کنید؛ تا آن زمان لینک کاربران کار نمی‌کند.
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
[ ✅ تأیید و اعمال ] → admin:wok:{u.id}:{amount}:{nonce}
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
[L9031] ⚠️ اطلاعات نامعتبر است
[L9031] ۴ خط را دوباره ارسال کنید.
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
| admin-ui.ts:25 | adminNav | {t.home} | `admin:home` | admin.ts:6566 |
| admin-ui.ts:143 | buildKeyboard | {label} | `{data}` | — |
| admin.ts:246 | CANCEL | ❌ انصراف | `admin:cancel` | admin.ts:6584 |
| admin.ts:247 | HOME | 🏠 منوی اصلی | `admin:home` | admin.ts:6566 |
| admin.ts:322 | kb | {l} | `{d}` | — |
| admin.ts:348 | MAIN | 🔍 جست‌وجو | `admin:search` | admin.ts:6569 |
| admin.ts:349 | MAIN | 👤 کاربران | `admin:users` | admin.ts:6608 |
| admin.ts:350 | MAIN | 📦 سرویس‌ها | `admin:svcs` | admin.ts:6869 |
| admin.ts:351 | MAIN | 🛒 سفارش‌ها | `admin:ord` | admin.ts:7612 |
| admin.ts:352 | MAIN | 💰 مالی | `admin:fin` | admin.ts:7540 |
| admin.ts:353 | MAIN | 🖥 سرورها | `admin:srvs` | admin.ts:7165 |
| admin.ts:354 | MAIN | 💬 پشتیبانی | `admin:spc` | admin-permissions.ts:120 |
| admin.ts:355 | MAIN | 🎯 تشویقی | `admin:growth` | admin.ts:7912 |
| admin.ts:356 | MAIN | 📣 اطلاع‌رسانی | `admin:comms` | admin.ts:7915 |
| admin.ts:357 | MAIN | ⚙️ تنظیمات | `admin:set` | admin-permissions.ts:120 |
| admin.ts:360 | LOGOUT | 🚪 خروج از پنل | `admin:logout` | admin.ts:6587 |
| admin.ts:370 | adminMainKeyboard | {label} | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| admin.ts:373 | adminMainKeyboard | {LOGOUT[0]} | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| admin.ts:382 | RELOCATED_LABELS | 🎟 تخفیف‌ها | `admin:dc` | admin-permissions.ts:120 |
| admin.ts:383 | RELOCATED_LABELS | 🧪 تست رایگان | `admin:tr` | admin.ts:7925 |
| admin.ts:384 | RELOCATED_LABELS | 🎁 دعوت‌ها | `admin:ref` | admin.ts:8215 |
| admin.ts:385 | RELOCATED_LABELS | 🎉 پیام تشکر بعد از خرید | `admin:ty` | admin.ts:7921 |
| admin.ts:386 | RELOCATED_LABELS | 📢 اعلان‌ها | `admin:bc` | admin.ts:7918 |
| admin.ts:387 | RELOCATED_LABELS | 📌 عضویت اجباری | `admin:fc` | admin-permissions.ts:120 |
| admin.ts:388 | RELOCATED_LABELS | 👥 مدیران | `admin:am` | admin-management.ts:233 |
| admin.ts:389 | RELOCATED_LABELS | 🔍 جستجو | `admin:search` | admin.ts:6569 |
| admin.ts:390 | RELOCATED_LABELS | 📈 بازاریابی و رشد | `admin:growth` | admin.ts:7912 |
| admin.ts:391 | RELOCATED_LABELS | 💬 ارتباط با کاربران | `admin:comms` | admin.ts:7915 |
| admin.ts:786 | usersHome | 🔎 جستجوی کاربر | `admin:usearch` | admin.ts:6611 |
| admin.ts:788 | usersHome | 🟢 کاربران فعال | `admin:ul:active:0` | admin.ts:6614 |
| admin.ts:789 | usersHome | ⚪ کاربران مسدود | `admin:ul:blocked:0` | admin.ts:6614 |
| admin.ts:791 | usersHome | 🆕 کاربران جدید | `admin:ul:new:0` | admin.ts:6614 |
| admin.ts:828 | usersList | {userItemLabel(`${u.firstName}${u.lastName ? " " + u.lastName : ""}`)} | `admin:u:{u.id}` | admin.ts:6617 |
| admin.ts:890 | userDetail | 📦 سرویس‌ها | `admin:us:{id}:0` | admin.ts:6623 |
| admin.ts:891 | userDetail | 👛 کیف پول | `admin:uw:{id}` | admin.ts:6626 |
| admin.ts:894 | userDetail | 🧾 تراکنش‌ها | `admin:ut:{id}:0` | admin.ts:6629 |
| admin.ts:895 | userDetail | 🎁 دعوت‌ها | `admin:ur:{id}:0` | admin.ts:6643 |
| admin.ts:897 | userDetail | ⚙️ عملیات کاربر | `admin:ua:{id}` | admin.ts:6620 |
| admin.ts:913 | userActKb | ✏️ ویرایش زبان | `admin:ulang:{u.id}` | admin.ts:6646 |
| admin.ts:914 | userActKb | ✉️ ارسال پیام | `admin:um:{u.id}` | admin.ts:6667 |
| admin.ts:918 | userActKb | 🔓 رفع مسدودی | `admin:uub:{u.id}` | admin.ts:6682 |
| admin.ts:919 | userActKb | 🚫 مسدود کردن | `admin:ub:{u.id}` | admin.ts:6681 |
| admin.ts:970 | userServices | {serviceItemLabel(s.publicId)} | `admin:s:{s.id}` | admin.ts:6879 |
| admin.ts:980 | walletKb | ➕ افزایش موجودی | `admin:wadd:{id}:+` | admin.ts:6777 |
| admin.ts:981 | walletKb | ➖ کاهش موجودی | `admin:wadd:{id}:-` | admin.ts:6777 |
| admin.ts:983 | walletKb | 🧾 تاریخچه | `admin:ut:{id}:0` | admin.ts:6629 |
| admin.ts:990 | walletReceiptKb | 👤 پروفایل کاربر | `admin:u:{id}` | admin.ts:6617 |
| admin.ts:1068 | txListKb | 👤 پروفایل کاربر | `admin:u:{opts.profileOf}` | admin.ts:6617 |
| admin.ts:1070 | txListKb | {txRowLabel(t)} | `admin:tx:{t.id}` | admin.ts:7605 |
| admin.ts:1174 | txDetail | 👤 اطلاعات کاربر | `admin:u:{t.userId}` | admin.ts:6617 |
| admin.ts:1201 | userReferrals | {userItemLabel(nm.get(x.referred_user_id) ?? "#" + x.referred_user_id)} | `admin:u:{x.referred_user_id}` | admin.ts:6617 |
| admin.ts:1241 | servicesHome | 🔎 جستجوی سرویس | `admin:ssearch` | admin.ts:6872 |
| admin.ts:1243 | servicesHome | 🟢 فعال | `admin:sl:active:0` | admin.ts:6875 |
| admin.ts:1244 | servicesHome | ⌛ منقضی | `admin:sl:expired:0` | admin.ts:6875 |
| admin.ts:1246 | servicesHome | 🟡 در حال پردازش | `admin:sl:provisioning:0` | admin.ts:6875 |
| admin.ts:1261 | publicIdHits | {serviceItemLabel(sv.publicId)} | `admin:s:{sv.id}` | admin.ts:6879 |
| admin.ts:1262 | publicIdHits | {orderItemLabel(sv.publicId, sv.status)} | `admin:o:{sv.id}` | admin.ts:7618 |
| admin.ts:1274 | publicIdHits | {paymentListLabel(r.status, r.public_id)} | `admin:pay:{r.id}` | admin-permissions.ts:120 |
| admin.ts:1276 | publicIdHits | 💳 \| {r.public_id} \| {PAY[r.status]?.[0] ?? "⚪"} | `admin:o:{r.provider_reference}` | admin.ts:7618 |
| admin.ts:1290 | publicIdHits | 🎫 \| {r.public_id} | `admin:t:{r.id}` | admin.ts:7702 |
| admin.ts:1340 | servicesList | {serviceItemLabel(s.publicId)} | `admin:s:{s.id}` | admin.ts:6879 |
| admin.ts:1358 | serviceKb | 👤 اطلاعات کاربر | `admin:su:{id}` | admin.ts:6882 |
| admin.ts:1359 | serviceKb | 📶 مصرف | `admin:susage:{id}` | admin.ts:6897 |
| admin.ts:1362 | serviceKb | 🔗 وضعیت 3X-UI | `admin:s3x:{id}` | admin.ts:6899 |
| admin.ts:1363 | serviceKb | 🔄 همگام‌سازی | `admin:ssync:{id}` | admin.ts:6898 |
| admin.ts:1365 | serviceKb | 🔗 ارسال دوباره لینک اشتراک | `admin:sresend:{id}` | admin.ts:7441 |
| admin.ts:1366 | serviceKb | ⚙️ عملیات سرویس | `admin:sact:{id}` | admin.ts:6889 |
| admin.ts:1470 | connFail | 🩺 سلامت سرور | `admin:xtest:{serverId}` | admin.ts:7312 |
| admin.ts:1477 | actionsKb | {KEEP_ROW}↩️ بازگشت | `admin:s:{id}` | admin.ts:6879 |
| admin.ts:1481 | actionsKb | {KEEP_ROW}⏸ توقف سرویس | `admin:sstop:{id}` | admin.ts:7077 |
| admin.ts:1482 | actionsKb | ♻️ تمدید سرویس | `admin:sren:{id}` | admin.ts:6966 |
| admin.ts:1486 | actionsKb | {KEEP_ROW}🗑 حذف سرویس | `admin:sdel:{id}` | admin.ts:7078 |
| admin.ts:1487 | actionsKb | ↩️ بازگشت | `admin:s:{id}` | admin.ts:6879 |
| admin.ts:1524 | serversHome | 🖥️ لیست سرورها | `admin:srvl` | admin.ts:7168 |
| admin.ts:1525 | serversHome | ➕ افزودن سرور | `admin:srvadd` | admin-permissions.ts:120 |
| admin.ts:1528 | serversHome | 🩺 سلامت سرورها | `admin:srvh` | admin.ts:7174 |
| admin.ts:1529 | serversHome | 🔄 همگام‌سازی | `admin:srvsync` | admin.ts:7199 |
| admin.ts:1564 | serversList | {s.enabled ? srvState(s)[0] : "⚪"} {s.flag} {s.name} | `admin:srv:{s.id}` | admin.ts:7171 |
| admin.ts:1575 | serverKb | 👥 کاربران | `admin:srvu:{id}` | admin.ts:7249 |
| admin.ts:1576 | serverKb | 📦 سرویس‌ها | `admin:srvsv:{id}:0` | admin.ts:7277 |
| admin.ts:1579 | serverKb | 🖥 پنل 3X-UI | `admin:x:{id}` | admin.ts:7281 |
| admin.ts:1580 | serverKb | 🩺 سلامت | `admin:xtest:{id}` | admin.ts:7312 |
| admin.ts:1582 | serverKb | ⚙️ تنظیمات سرور | `admin:srva:{id}` | admin.ts:7343 |
| admin.ts:1693 | xOverview | 🔄 همگام‌سازی | `admin:x{kind}:{id}` | admin-permissions.ts:120 |
| admin.ts:1925 | SRV_CANCEL | ❌ انصراف | `admin:srvwx` | admin-permissions.ts:120 |
| admin.ts:1926 | SRV_BACK_TO_LIST | ↩️ بازگشت | `admin:srvs` | admin.ts:7165 |
| admin.ts:1954 | srvStepView | ⬅️ قبلی | `admin:srvwb` | admin-permissions.ts:120 |
| admin.ts:1960 | srvStepView | 🌐 همان دامنه پنل | `admin:srvwd` | admin-permissions.ts:120 |
| admin.ts:1982 | srvConfirmView | ✅ ثبت سرور | `admin:srvwok` | admin-permissions.ts:120 |
| admin.ts:1982 | srvConfirmView | ✏️ ویرایش | `admin:srvwe` | admin-permissions.ts:120 |
| admin.ts:2132 | srvSave | 🔁 تلاش دوباره | `admin:srvwok` | admin-permissions.ts:120 |
| admin.ts:2231 | srvWizardRoute | 🧙 مرحله به مرحله | `admin:srvaddw` | admin-permissions.ts:120 |
| admin.ts:2232 | srvWizardRoute | ⚡ افزودن سریع | `admin:srvaq` | admin-permissions.ts:120 |
| admin.ts:2407 | financeKb | {KEEP_ROW}💳 پرداخت‌ها | `admin:fpay:0` | admin.ts:7598 |
| admin.ts:2408 | financeKb | 🧾 تراکنش‌ها | `admin:ftx:0` | admin.ts:7585 |
| admin.ts:2411 | financeKb | {KEEP_ROW}👛 کیف پول | `admin:fw` | admin.ts:7602 |
| admin.ts:2412 | financeKb | ↩️ بازگشت وجه | `admin:fref:0` | admin.ts:7595 |
| admin.ts:2415 | financeKb | {KEEP_ROW}📈 گزارش مالی | `admin:rep` | admin-permissions.ts:120 |
| admin.ts:2416 | financeKb | ⚙️ تنظیمات کارت | `admin:paycfg` | admin-permissions.ts:120 |
| admin.ts:2565 | pendingList | {KEEP_ROW}{p.public_id} · {fa(Number(p.amount_toman))} · {span(new Date(p.created_at))} | `admin:pay:{p.id}` | admin-permissions.ts:120 |
| admin.ts:2611 | transactionsHomeKb | {KEEP_ROW}📅 امروز | `admin:ftf:today:0` | admin.ts:7550 |
| admin.ts:2612 | transactionsHomeKb | 🗓 ۷ روز اخیر | `admin:ftf:week:0` | admin.ts:7550 |
| admin.ts:2615 | transactionsHomeKb | {KEEP_ROW}📆 این ماه | `admin:ftf:month:0` | admin.ts:7550 |
| admin.ts:2616 | transactionsHomeKb | 🎯 بازه دلخواه | `admin:ftc` | admin.ts:7557 |
| admin.ts:2619 | transactionsHomeKb | {KEEP_ROW}🧮 فیلتر نوع | `admin:fttypes` | admin.ts:7560 |
| admin.ts:2620 | transactionsHomeKb | 🔍 جستجو | `admin:fts` | admin.ts:7554 |
| admin.ts:2622 | transactionsHomeKb | {KEEP_ROW}📤 خروجی | `admin:ftexport` | admin.ts:7579 |
| admin.ts:2623 | transactionsHomeKb | {KEEP_ROW}🔙 بازگشت | `admin:fin` | admin.ts:7540 |
| admin.ts:2682 | txFiltered | {KEEP_ROW}{txEmoji(p.status)} {p.public_id} · {fa(Number(p.amount_toman))} | `admin:pay:{p.id}` | admin-permissions.ts:120 |
| admin.ts:2844 | revenueReport | {KEEP_ROW}📅 امروز | `admin:frep:today` | admin.ts:7582 |
| admin.ts:2845 | revenueReport | 🗓 دیروز | `admin:frep:yday` | admin.ts:7582 |
| admin.ts:2848 | revenueReport | {KEEP_ROW}📆 ۷ روز | `admin:frep:week` | admin.ts:7582 |
| admin.ts:2849 | revenueReport | 🗓 این ماه | `admin:frep:month` | admin.ts:7582 |
| admin.ts:2892 | revenueReport | {KEEP_ROW}📆 تغییر بازه | `admin:frep` | admin.ts:7582 |
| admin.ts:2893 | revenueReport | 🔄 بروزرسانی | `admin:frep:{key}` | admin.ts:7582 |
| admin.ts:2908 | revenueReport | 🔄 تلاش مجدد | `admin:frep:{key}` | admin.ts:7582 |
| admin.ts:2930 | renewalNoticeKb | {KEEP_ROW}📦 جزئیات سرویس | `service:view:{serviceId}` | handlers.ts:2638 |
| admin.ts:2931 | renewalNoticeKb | 🔙 بازگشت | `menu:services` | handlers.ts:1771 |
| admin.ts:2987 | paymentsListKb | {KEEP_ROW}🟡 در انتظار | `admin:fpay:pending:0` | admin.ts:7598 |
| admin.ts:2988 | paymentsListKb | ✅ تأییدشده | `admin:fpay:approved:0` | admin.ts:7598 |
| admin.ts:2991 | paymentsListKb | {KEEP_ROW}🔴 ردشده | `admin:fpay:rejected:0` | admin.ts:7598 |
| admin.ts:2992 | paymentsListKb | همه | `admin:fpay:0` | admin.ts:7598 |
| admin.ts:2995 | paymentsListKb | {KEEP_ROW}{paymentListLabel(p.status, p.public_id)} | `admin:pay:{p.id}` | admin-permissions.ts:120 |
| admin.ts:3068 | alreadyHandled | 🧾 جزئیات پرداخت | `admin:pay:{p.id}` | admin-permissions.ts:120 |
| admin.ts:3197 | paymentDetail | {KEEP_ROW}✅ تأیید | `admin:payok:{p.id}` | admin-permissions.ts:120 |
| admin.ts:3198 | paymentDetail | ❌ رد | `admin:payno:{p.id}` | admin-permissions.ts:120 |
| admin.ts:3201 | paymentDetail | {KEEP_ROW}🖼️ مشاهده رسید | `admin:payimg:{p.id}` | admin-permissions.ts:120 |
| admin.ts:3231 | approveConfirm | ✅ بله، تأیید می‌کنم | `admin:payokc:{p.id}` | admin-permissions.ts:120 |
| admin.ts:3232 | approveConfirm | ❌ انصراف | `admin:pay:{p.id}` | admin-permissions.ts:120 |
| admin.ts:3287 | approvePayment | {KEEP_ROW}👤 پروفایل کاربر | `admin:u:{p.userId}` | admin.ts:6617 |
| admin.ts:3378 | rejectPayment | {KEEP_ROW}👤 پروفایل کاربر | `admin:u:{p.userId}` | admin.ts:6617 |
| admin.ts:3407 | payConfig | ➕ ثبت کارت | `admin:cardadd` | admin-permissions.ts:120 |
| admin.ts:3431 | payConfig | {KEEP_ROW}✏️ ویرایش کارت | `admin:cardedit:{card.id}` | admin-permissions.ts:120 |
| admin.ts:3433 | payConfig | ⚪ غیرفعال کردن | `admin:cardtg:{card.id}` | admin-permissions.ts:120 |
| admin.ts:3434 | payConfig | 🟢 فعال کردن | `admin:cardtg:{card.id}` | admin-permissions.ts:120 |
| admin.ts:3437 | payConfig | {KEEP_ROW}📉 حداقل | `admin:paymin` | admin-permissions.ts:120 |
| admin.ts:3438 | payConfig | 📈 حداکثر | `admin:paymax` | admin-permissions.ts:120 |
| admin.ts:3440 | payConfig | ⏳ مهلت پرداخت | `admin:paywin` | admin-permissions.ts:120 |
| admin.ts:3457 | cardsList | {c.enabled ? "🟢" : "⚪"} {c.bank} · {last4(c.cardNumber)} | `admin:card:{c.id}` | admin-permissions.ts:120 |
| admin.ts:3459 | cardsList | ➕ افزودن کارت | `admin:cardadd` | admin-permissions.ts:120 |
| admin.ts:3477 | cardDetail | ✏️ ویرایش | `admin:cardedit:{c.id}` | admin-permissions.ts:120 |
| admin.ts:3479 | cardDetail | ⚪ غیرفعال کردن | `admin:cardtg:{c.id}` | admin-permissions.ts:120 |
| admin.ts:3480 | cardDetail | 🟢 فعال کردن | `admin:cardtg:{c.id}` | admin-permissions.ts:120 |
| admin.ts:3482 | cardDetail | 🗑️ حذف | `admin:carddel:{c.id}` | admin-permissions.ts:120 |
| admin.ts:3503 | bankKb | ملی | `admin:cardbk:meli` | admin-permissions.ts:120 |
| admin.ts:3504 | bankKb | ملت | `admin:cardbk:mellat` | admin-permissions.ts:120 |
| admin.ts:3505 | bankKb | صادرات | `admin:cardbk:saderat` | admin-permissions.ts:120 |
| admin.ts:3508 | bankKb | پاسارگاد | `admin:cardbk:pasargad` | admin-permissions.ts:120 |
| admin.ts:3509 | bankKb | سامان | `admin:cardbk:saman` | admin-permissions.ts:120 |
| admin.ts:3510 | bankKb | سایر | `admin:cardbk:other` | admin-permissions.ts:120 |
| admin.ts:3591 | cardRoute | {KEEP_ROW}💰 مبلغ مطابقت ندارد | `admin:paynor:{p.id}:amt` | admin-permissions.ts:120 |
| admin.ts:3592 | cardRoute | 🧾 رسید نامعتبر است | `admin:paynor:{p.id}:inv` | admin-permissions.ts:120 |
| admin.ts:3594 | cardRoute | {KEEP_ROW}💳 واریز به کارت دیگری | `admin:paynor:{p.id}:card` | admin-permissions.ts:120 |
| admin.ts:3595 | cardRoute | ✏️ دلیل دلخواه | `admin:payrc:{p.id}` | admin-permissions.ts:120 |
| admin.ts:3690 | cardRoute | ❌ بله، رد کن | `admin:paynord:{p.id}:{c}` | admin-permissions.ts:120 |
| admin.ts:3691 | cardRoute | ↩️ انصراف | `admin:payno:{p.id}` | admin-permissions.ts:120 |
| admin.ts:3738 | cardRoute | {KEEP_ROW}✅ بله، خاموش شود | `admin:paytgoff` | admin-permissions.ts:120 |
| admin.ts:3739 | cardRoute | ❌ انصراف | `admin:paycfg` | admin-permissions.ts:120 |
| admin.ts:3826 | cardRoute | ⚪ تأیید غیرفعال‌سازی | `admin:cardtgoff:{card.id}` | admin-permissions.ts:120 |
| admin.ts:3827 | cardRoute | ❌ انصراف | `admin:paycfg` | admin-permissions.ts:120 |
| admin.ts:3900 | cardRoute | 🗑️ تأیید حذف | `admin:carddelok:{card.id}` | admin-permissions.ts:120 |
| admin.ts:3901 | cardRoute | ❌ انصراف | `admin:card:{card.id}` | admin-permissions.ts:120 |
| admin.ts:3939 | cardRoute | ➕ ثبت کارت | `admin:cardadd` | admin-permissions.ts:120 |
| admin.ts:3951 | cardRoute | ✅ ذخیره | `admin:cardsave` | admin-permissions.ts:120 |
| admin.ts:3974 | cardRoute | ➕ ثبت کارت | `admin:cardadd` | admin-permissions.ts:120 |
| admin.ts:4118 | cardText | ❌ بله، رد کن | `admin:paynocustok:{m[1]}` | admin-permissions.ts:120 |
| admin.ts:4118 | cardText | ↩️ انصراف | `admin:payno:{m[1]}` | admin-permissions.ts:120 |
| admin.ts:4249 | cardText | ✅ ذخیره | `admin:cardsave` | admin-permissions.ts:120 |
| admin.ts:4305 | ordersHome | 📋 همه سفارش‌ها | `admin:ol:all:0` | admin.ts:7615 |
| admin.ts:4306 | ordersHome | 💵 پرداخت‌شده | `admin:ol:paid:0` | admin.ts:7615 |
| admin.ts:4309 | ordersHome | 🟡 در حال پردازش | `admin:ol:provisioning:0` | admin.ts:7615 |
| admin.ts:4310 | ordersHome | 🔴 ناموفق | `admin:ol:failed:0` | admin.ts:7615 |
| admin.ts:4343 | ordersList | {orderItemLabel(s.publicId, s.status)} | `admin:o:{s.id}` | admin.ts:7618 |
| admin.ts:4369 | orderDetail | 📦 جزئیات سرویس | `admin:s:{id}` | admin.ts:6879 |
| admin.ts:4370 | orderDetail | 🔄 بروزرسانی | `admin:o:{id}` | admin.ts:7618 |
| admin.ts:4371 | orderDetail | ↩️ لغو و بازگشت وجه | `admin:ocan:{id}` | admin.ts:7621 |
| admin.ts:4433 | thisTicket | 📋 همین درخواست | `admin:t:{id}` | admin.ts:7702 |
| admin.ts:4453 | ticketSavedKb | 📋 درخواست بعدی | `admin:tnext` | admin.ts:7706 |
| admin.ts:4461 | ticketNotFoundKb | 📋 درخواست‌ها | `admin:sup` | admin.ts:7696 |
| admin.ts:4478 | btn | {tkE(s)} {tkL(s)} | `admin:tl:{s}:0` | admin.ts:7699 |
| admin.ts:4512 | ticketsList | ⬅️ قبلی | `admin:tl:{status}:{page - 1}` | admin.ts:7699 |
| admin.ts:4513 | ticketsList | ➡️ بعدی | `admin:tl:{status}:{page + 1}` | admin.ts:7699 |
| admin.ts:4519 | ticketsList | {t.publicId} \| {cut15(nm.get(t.userId) ?? "—")} \| {JTIME.format(t.createdAt)} | `admin:t:{t.id}` | admin.ts:7702 |
| admin.ts:4533 | ticketKb | ✍️ پاسخ | `admin:treply:{id}` | admin.ts:7728 |
| admin.ts:4534 | ticketKb | ⏳ در حال بررسی | `admin:tset:{id}:in_progress` | admin.ts:7819 |
| admin.ts:4537 | ticketKb | ✅ حل‌شده | `admin:tset:{id}:resolved` | admin.ts:7819 |
| admin.ts:4538 | ticketKb | ⚪ بستن | `admin:tset:{id}:closed` | admin.ts:7819 |
| admin.ts:4540 | ticketKb | 👤 پروفایل کاربر | `admin:u:{userId}` | admin.ts:6617 |
| admin.ts:4582 | userHomeKb | 🏠 منوی اصلی | `menu:home` | handlers.ts:1764 |
| admin.ts:4603 | notifyAdminsNewTicket | 🎫 مشاهده درخواست | `admin:t:{ticket.id}` | admin.ts:7702 |
| admin.ts:4750 | trialHome | 🌍 تغییر سرور | `admin:trsrv` | admin.ts:7928 |
| admin.ts:4751 | trialHome | ✏️ حجم و مدت | `admin:tred` | admin.ts:7989 |
| admin.ts:4753 | trialHome | ⚪ غیرفعال کردن | `admin:trtg` | admin.ts:7947 |
| admin.ts:4753 | trialHome | 🟢 فعال کردن | `admin:trtg` | admin.ts:7947 |
| admin.ts:4771 | trialServerPick | {s.enabled ? "🟢" : "⚪"} {s.flag} {s.name} | `admin:trset:{s.id}` | admin.ts:7931 |
| admin.ts:4804 | DC_CANCEL | ❌ انصراف | `admin:dccx` | admin-permissions.ts:120 |
| admin.ts:4807 | DC_CANCELLED | ↩️ بازگشت | `admin:dc` | admin-permissions.ts:120 |
| admin.ts:4809 | DC_DASH | ↩️ داشبورد | `admin:dc` | admin-permissions.ts:120 |
| admin.ts:4810 | DC_TO_LIST | ↩️ بازگشت | `admin:dcl:l:0` | admin-permissions.ts:120 |
| admin.ts:5015 | DC_PREV | ⬅️ قبلی | `admin:dcwb` | admin-permissions.ts:120 |
| admin.ts:5060 | dcStepView | 🎲 ساخت خودکار | `admin:dcwr` | admin-permissions.ts:120 |
| admin.ts:5076 | dcStepView | ٪ درصدی | `admin:dcwt:p` | admin-permissions.ts:120 |
| admin.ts:5077 | dcStepView | 💵 مبلغ ثابت | `admin:dcwt:f` | admin-permissions.ts:120 |
| admin.ts:5110 | dcStepView | ♾️ نامحدود | `admin:dcwu` | admin-permissions.ts:120 |
| admin.ts:5126 | dcStepView | ۷ روز | `admin:dcwe:7` | admin-permissions.ts:120 |
| admin.ts:5127 | dcStepView | ۳۰ روز | `admin:dcwe:30` | admin-permissions.ts:120 |
| admin.ts:5128 | dcStepView | ♾️ بدون انقضا | `admin:dcwe:0` | admin-permissions.ts:120 |
| admin.ts:5145 | dcStepView | ♾️ بدون حداقل | `admin:dcwm` | admin-permissions.ts:120 |
| admin.ts:5198 | dcConfirmView | ✅ ثبت کد | `admin:dcok` | admin-permissions.ts:120 |
| admin.ts:5198 | dcConfirmView | ✏️ ویرایش | `admin:dccf` | admin-permissions.ts:120 |
| admin.ts:5346 | discountHome | ➕ ساخت کد جدید | `admin:dcnew` | admin-permissions.ts:120 |
| admin.ts:5347 | discountHome | 📋 لیست کدها | `admin:dcl:l:0` | admin-permissions.ts:120 |
| admin.ts:5369 | discountList | ◀️ قبلی | `admin:dcl:{kind}:{p - 1}` | admin-permissions.ts:120 |
| admin.ts:5370 | discountList | بعدی ▶️ | `admin:dcl:{kind}:{p + 1}` | admin-permissions.ts:120 |
| admin.ts:5384 | discountList | همه | `admin:dcl:l:0` | admin-permissions.ts:120 |
| admin.ts:5385 | discountList | 🟢 فعال | `admin:dcl:a:0` | admin-permissions.ts:120 |
| admin.ts:5386 | discountList | ⚪ غیرفعال | `admin:dcl:i:0` | admin-permissions.ts:120 |
| admin.ts:5388 | discountList | {dcActive(c) ? "🟢" : "⚪"} {c.code} | `admin:dc1:{c.id}` | admin-permissions.ts:120 |
| admin.ts:5414 | discountDetailKb | 📊 آمار | `admin:dcrep:{c.id}` | admin-permissions.ts:120 |
| admin.ts:5415 | discountDetailKb | ✏️ ویرایش | `admin:dced:{c.id}` | admin-permissions.ts:120 |
| admin.ts:5418 | discountDetailKb | {c.enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} | `admin:dctg:{c.id}` | admin-permissions.ts:120 |
| admin.ts:5419 | discountDetailKb | 🗑 حذف | `admin:dcdel:{c.id}` | admin-permissions.ts:120 |
| admin.ts:5458 | discountStats | ↩️ بازگشت | `admin:dc1:{c.id}` | admin-permissions.ts:120 |
| admin.ts:5480 | dcEditMenu | 💰 مقدار | `admin:dcef:{c.id}:v` | admin-permissions.ts:120 |
| admin.ts:5481 | dcEditMenu | 🔝 سقف | `admin:dcef:{c.id}:x` | admin-permissions.ts:120 |
| admin.ts:5484 | dcEditMenu | 🛒 حداقل سفارش | `admin:dcef:{c.id}:m` | admin-permissions.ts:120 |
| admin.ts:5485 | dcEditMenu | 🔢 ظرفیت | `admin:dcef:{c.id}:l` | admin-permissions.ts:120 |
| admin.ts:5488 | dcEditMenu | 👤 محدودیت کاربر | `admin:dcef:{c.id}:u` | admin-permissions.ts:120 |
| admin.ts:5489 | dcEditMenu | ⏳ انقضا | `admin:dcef:{c.id}:e` | admin-permissions.ts:120 |
| admin.ts:5527 | dcFieldPrompt | ❌ انصراف | `admin:dced:{c.id}` | admin-permissions.ts:120 |
| admin.ts:5610 | dcSaved | ↩️ بازگشت | `admin:dc1:{c.id}` | admin-permissions.ts:120 |
| admin.ts:5621 | dcCreatedView | 📋 لیست کدها | `admin:dcl:l:0` | admin-permissions.ts:120 |
| admin.ts:5622 | dcCreatedView | ➕ ساخت کد دیگر | `admin:dcnew` | admin-permissions.ts:120 |
| admin.ts:5648 | gone | ➕ ساخت کد جدید | `admin:dcnew` | admin-permissions.ts:120 |
| admin.ts:5794 | discountRoute | 🔁 تلاش دوباره | `admin:dcok` | admin-permissions.ts:120 |
| admin.ts:5804 | discountRoute | 🎟️ ساخت کد دیگر | `admin:dcnew` | admin-permissions.ts:120 |
| admin.ts:5805 | discountRoute | ↩️ بازگشت | `admin:dc` | admin-permissions.ts:120 |
| admin.ts:5883 | discountRoute | ⏳ ویرایش انقضا | `admin:dcef:{dc.id}:e` | admin-permissions.ts:120 |
| admin.ts:5883 | discountRoute | ↩️ بازگشت | `admin:dc1:{dc.id}` | admin-permissions.ts:120 |
| admin.ts:5899 | discountRoute | ⚪ تأیید غیرفعال‌سازی | `admin:dctgoff:{dc.id}` | admin-permissions.ts:120 |
| admin.ts:5900 | discountRoute | ❌ انصراف | `admin:dc1:{dc.id}` | admin-permissions.ts:120 |
| admin.ts:5938 | discountRoute | ✅ بله، حذف کن | `admin:dcdelok:{dc.id}` | admin-permissions.ts:120 |
| admin.ts:5939 | discountRoute | ❌ انصراف | `admin:dc1:{dc.id}` | admin-permissions.ts:120 |
| admin.ts:5959 | discountRoute | 📋 لیست کدها | `admin:dcl:l:0` | admin-permissions.ts:120 |
| admin.ts:6042 | discountText | ➕ ساخت کد جدید | `admin:dcnew` | admin-permissions.ts:120 |
| admin.ts:6062 | thankYouHome | 🖼️ تغییر تصویر | `admin:tyimg` | admin.ts:7997 |
| admin.ts:6063 | thankYouHome | 📝 ویرایش متن | `admin:tytxt` | admin.ts:8021 |
| admin.ts:6066 | thankYouHome | 👁️ پیش‌نمایش | `admin:typrev` | admin.ts:8034 |
| admin.ts:6067 | thankYouHome | ⚪ غیرفعال کردن | `admin:tytg` | admin.ts:8048 |
| admin.ts:6067 | thankYouHome | 🟢 فعال کردن | `admin:tytg` | admin.ts:8048 |
| admin.ts:6114 | broadcastKb | 📢 ارسال اعلان | `admin:bcnew` | admin.ts:8076 |
| admin.ts:6115 | broadcastKb | 📊 گزارش ارسال | `admin:bcrep` | admin.ts:8186 |
| admin.ts:6178 | growthHome | 🎟 تخفیف‌ها | `admin:dc` | admin-permissions.ts:120 |
| admin.ts:6179 | growthHome | 🧪 تست رایگان | `admin:tr` | admin.ts:7925 |
| admin.ts:6181 | growthHome | 🎁 دعوت دوستان | `admin:ref` | admin.ts:8215 |
| admin.ts:6209 | commsHome | 🎉 پیام تشکر | `admin:ty` | admin.ts:7921 |
| admin.ts:6210 | commsHome | 📢 اعلان همگانی | `admin:bc` | admin.ts:7918 |
| admin.ts:6212 | commsHome | 📌 عضویت اجباری | `admin:fc` | admin-permissions.ts:120 |
| admin.ts:6295 | referralsHome | 👤 دعوت‌کنندگان | `admin:refl` | admin.ts:8261 |
| admin.ts:6296 | referralsHome | 💵 پاداش‌ها | `admin:refrw:0` | admin.ts:8292 |
| admin.ts:6298 | referralsHome | ⚙️ تنظیمات پاداش | `admin:refset` | admin.ts:8218 |
| admin.ts:6322 | referralConfig | ✏️ تغییر مبلغ پاداش | `admin:refsetamt` | admin.ts:8255 |
| admin.ts:6323 | referralConfig | {st.enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} | `admin:refsettgl` | admin.ts:8221 |
| admin.ts:6364 | securityHome | 🔎 بررسی امنیت | `admin:secchk` | admin.ts:8346 |
| admin.ts:6365 | securityHome | 📋 فعالیت مدیر | `admin:audit:0` | admin.ts:8349 |
| admin.ts:6388 | securityCheck | 🔄 بروزرسانی | `admin:secchk` | admin.ts:8346 |
| admin.ts:6547 | route | ⚪ تأیید غیرفعال‌سازی | `admin:spctgoff` | admin-permissions.ts:120 |
| admin.ts:6576 | route | 👥 کاربر | `admin:usearch` | admin.ts:6611 |
| admin.ts:6577 | route | 📦 سرویس / سفارش | `admin:ssearch` | admin.ts:6872 |
| admin.ts:6707 | route | 🚫 تأیید مسدودسازی | `admin:ubok:{u.id}` | admin.ts:6722 |
| admin.ts:6718 | route | 🔓 تأیید رفع مسدودی | `admin:uubok:{u.id}` | admin.ts:6723 |
| admin.ts:6919 | route | 🔄 تلاش مجدد | `admin:{a}:{b}` | admin-permissions.ts:120 |
| admin.ts:6928 | route | {a === "ssync" ? «🔄 بروزرسانی» : «🔄 بروزرسانی»} | `admin:{a}:{b}` | admin-permissions.ts:120 |
| admin.ts:6980 | route | ۷ روز | `admin:srenc:{b}:7` | admin.ts:6992 |
| admin.ts:6981 | route | ۳۰ روز | `admin:srenc:{b}:30` | admin.ts:6992 |
| admin.ts:6984 | route | ۶۰ روز | `admin:srenc:{b}:60` | admin.ts:6992 |
| admin.ts:6985 | route | ۹۰ روز | `admin:srenc:{b}:90` | admin.ts:6992 |
| admin.ts:7010 | route | ✅ تأیید تمدید | `admin:srenok:{b}:{c}` | admin.ts:7014 |
| admin.ts:7022 | fail | 🔄 تلاش مجدد | `admin:srenok:{b}:{c}` | admin.ts:7014 |
| admin.ts:7091 | route | 🚫 تأیید توقف | `admin:sstopok:{b}` | admin.ts:7106 |
| admin.ts:7102 | route | 🗑️ تأیید حذف | `admin:sdelok:{b}` | admin.ts:7107 |
| admin.ts:7195 | route | 🔄 بروزرسانی | `admin:srvh` | admin.ts:7174 |
| admin.ts:7245 | route | 🔄 بروزرسانی | `admin:srvsync` | admin.ts:7199 |
| admin.ts:7270 | route | {userItemLabel(nm.get(id) ?? "#" + id)} | `admin:u:{id}` | admin.ts:6617 |
| admin.ts:7295 | route | 📡 Inbounds | `admin:xi:{b}` | admin.ts:7307 |
| admin.ts:7296 | route | 👤 Clients | `admin:xc:{b}` | admin.ts:7308 |
| admin.ts:7299 | route | 📶 Traffic | `admin:xt:{b}` | admin.ts:7309 |
| admin.ts:7300 | route | 🧪 تست اتصال | `admin:xtest:{b}` | admin.ts:7312 |
| admin.ts:7328 | route | 🔄 همگام‌سازی | `admin:xtest:{b}` | admin.ts:7312 |
| admin.ts:7339 | route | 🔄 تلاش مجدد | `admin:xtest:{b}` | admin.ts:7312 |
| admin.ts:7364 | route | ⚪ تأیید غیرفعال‌سازی | `admin:srvtgoff:{b}` | admin.ts:7383 |
| admin.ts:7365 | route | ❌ انصراف | `admin:srva:{b}` | admin.ts:7343 |
| admin.ts:7520 | route | ✅ بله، حذف شود | `admin:srvdelok:{b}` | admin.ts:7499 |
| admin.ts:7521 | route | ❌ خیر | `admin:srva:{b}` | admin.ts:7343 |
| admin.ts:7535 | route | ↩️ بازگشت | `admin:srvl` | admin.ts:7168 |
| admin.ts:7571 | route | {KEEP_ROW}✅ موفق | `admin:ftf:ok:0` | admin.ts:7550 |
| admin.ts:7572 | route | ❌ ناموفق | `admin:ftf:fail:0` | admin.ts:7550 |
| admin.ts:7574 | route | {KEEP_ROW}⏳ در انتظار | `admin:ftf:pend:0` | admin.ts:7550 |
| admin.ts:7637 | route | 🚫 تأیید لغو سفارش | `admin:ocanok:{b}` | admin.ts:7641 |
| admin.ts:7738 | route | ❌ انصراف | `admin:t:{b}` | admin.ts:7702 |
| admin.ts:7757 | route | ❌ انصراف | `admin:t:{b}` | admin.ts:7702 |
| admin.ts:7770 | route | {tkE(status)} {tkL(status)} | `admin:tset:{b}:{status}` | admin.ts:7819 |
| admin.ts:7800 | route | {prioE(priority)} {prioL(priority)} | `admin:tpset:{b}:{priority}` | admin.ts:7879 |
| admin.ts:7843 | route | 🆕 درخواست جدید | `menu:support` | handlers.ts:1826 |
| admin.ts:7960 | route | ⚪ تأیید غیرفعال‌سازی | `admin:trtgoff` | admin.ts:7976 |
| admin.ts:8009 | route | 🗑️ حذف تصویر | `admin:tyimgdel` | admin.ts:8013 |
| admin.ts:8061 | route | ⚪ تأیید غیرفعال‌سازی | `admin:tytgoff` | admin.ts:8070 |
| admin.ts:8092 | route | 👤 همه کاربران | `admin:bca:all` | admin.ts:8102 |
| admin.ts:8094 | route | 📦 دارای سرویس | `admin:bca:svc` | admin.ts:8102 |
| admin.ts:8095 | route | ⚪ بدون سرویس | `admin:bca:nosvc` | admin.ts:8102 |
| admin.ts:8238 | route | ⚪ تأیید غیرفعال‌سازی | `admin:refsettgloff` | admin.ts:8248 |
| admin.ts:8284 | route | 👤 {esc(nm.get(id) ?? "#" + id)}: {fa(cnt)} دعوت | `admin:u:{id}` | admin.ts:6617 |
| admin.ts:8332 | route | ✅ {first(r.referrer_user_id)} ← {first(r.referred_user_id)} · {fa(Number(r.reward_amount_toman ?? 0))} | `admin:ref` | admin.ts:8215 |
| admin.ts:8375 | handleAdminText | ↩️ بازگشت | `admin:rep` | admin-permissions.ts:120 |
| admin.ts:8405 | handleAdminText | ➕ ثبت کارت | `admin:cardadd` | admin-permissions.ts:120 |
| admin.ts:8489 | handleAdminText | {KEEP_ROW}🔎 جستجوی دوباره | `admin:fts` | admin.ts:7554 |
| admin.ts:8507 | handleAdminText | 🧾 جزئیات تراکنش | `admin:pay:{p.id}` | admin-permissions.ts:120 |
| admin.ts:8524 | handleAdminText | 🧾 تراکنش‌های کاربر | `admin:ftf:u{u.id}:0` | admin.ts:7550 |
| admin.ts:8597 | handleAdminText | 🔎 جستجوی دوباره | `admin:ssearch` | admin.ts:6872 |
| admin.ts:8649 | handleAdminText | 🔎 جستجوی دوباره | `admin:ssearch` | admin.ts:6872 |
| admin.ts:8673 | handleAdminText | {serviceItemLabel(s.publicId)} | `admin:s:{s.id}` | admin.ts:6879 |
| admin.ts:8729 | handleAdminText | ✅ تأیید و اعمال | `admin:wok:{u.id}:{amount}:{nonce}` | admin.ts:6792 |
| admin.ts:8769 | handleAdminText | ❌ انصراف | `admin:t:{id}` | admin.ts:7702 |
| admin.ts:8789 | handleAdminText | ✍️ ارسال پیام جدید | `ticket:followup:{t.id}` | handlers.ts:2504 |
| admin.ts:8790 | handleAdminText | ✅ مشکلم حل شد | `ticket:resolve:{t.id}` | handlers.ts:2504 |
| admin.ts:8827 | handleAdminText | 🎫 مشاهده درخواست | `admin:t:{t.id}` | admin.ts:7702 |
| admin.ts:8844 | handleAdminText | ❌ انصراف | `admin:t:{id}` | admin.ts:7702 |
| admin.ts:8901 | handleAdminText | ✅ تأیید و ارسال | `admin:bcok` | admin.ts:8114 |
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
| card-payments.ts:435 | methodKeyboard | ❌ انصراف | `cpay:cancel` | admin.ts:6584 |
| card-payments.ts:435 | methodKeyboard | {KEEP_ROW}✏️ تغییر مبلغ | `cpay:edit` | — |
| card-payments.ts:435 | methodKeyboard | {KEEP_ROW}💳 کارت به کارت | `cpay:card:{amount}` | — |
| card-payments.ts:460 | cardKeyboard | ❌ انصراف | `cpay:x:{p.id}` | admin.ts:7281 |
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
| card-payments.ts:680 | askReceipt | ❌ انصراف | `cpay:x:{p.id}` | admin.ts:7281 |
| dashboard.ts:97 | K | {i === 0 ? «{KEEP_ROW}{label}» : «{label}»} | `{data}` | — |
| dashboard.ts:102 | HOME | 🏠 منوی اصلی | `admin:console` | admin-permissions.ts:120 |
| dashboard.ts:560 | dashboardScreen | 💳 پرداخت‌ها ({fa(s.pendingPayments ?? 0)}) | `admin:fpay:pending:0:dash` | admin.ts:7598 |
| dashboard.ts:564 | dashboardScreen | 💬 تیکت‌ها ({fa(s.openTickets ?? 0)}) | `admin:tl:open:0:dash` | admin.ts:7699 |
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
| dashboard.ts:760 | financeScreen | 💳 در انتظار تأیید | `admin:fpay:pending:0:dash` | admin.ts:7598 |
| dashboard.ts:761 | financeScreen | 🧾 تراکنش‌ها | `admin:ftx:0:dash` | admin.ts:7585 |
| dashboard.ts:763 | financeScreen | 📈 گزارش مالی | `admin:rep:m` | admin-permissions.ts:120 |
| dashboard.ts:827 | servicesScreen | 🟢 فعال | `admin:sl:active:0:dash` | admin.ts:6875 |
| dashboard.ts:828 | servicesScreen | ⌛ منقضی | `admin:sl:expired:0:dash` | admin.ts:6875 |
| dashboard.ts:831 | servicesScreen | 🟡 در حال پردازش | `admin:sl:processing:0:dash` | admin.ts:6875 |
| dashboard.ts:832 | servicesScreen | 🖥 به تفکیک سرور | `admin:sstsrv:0` | admin-permissions.ts:120 |
| dashboard.ts:905 | byServerScreen | ◀️ قبلی | `admin:sstsrv:{p - 1}` | admin-permissions.ts:120 |
| dashboard.ts:906 | byServerScreen | {fa(p + 1)} از {fa(pages)} | `admin:dnop` | admin-permissions.ts:120 |
| dashboard.ts:907 | byServerScreen | بعدی ▶️ | `admin:sstsrv:{p + 1}` | admin-permissions.ts:120 |
| dashboard.ts:953 | serverResultScreen | 🔄 بررسی دوباره | `admin:hsrv` | admin-permissions.ts:120 |
| forced.ts:68 | NAV | ↩️ بازگشت | `admin:fc` | admin-permissions.ts:120 |
| forced.ts:69 | NAV | 🏠 منوی اصلی | `admin:home` | admin.ts:6566 |
| forced.ts:71 | CANCEL | ❌ انصراف | `admin:cancel` | admin.ts:6584 |
| forced.ts:77 | kb | {l} | `{d}` | — |
| forced.ts:284 | gateMessage | 📢 {c.title?.trim() \|\| (c.username ? "@" + c.username : "کانال رسمی ApexNet")} | `URL: {url}` | — |
| forced.ts:289 | gateMessage | ✅ عضو شدم | `fc:check` | — |
| forced.ts:379 | handleCheck | 🔄 تلاش دوباره | `fc:check` | — |
| forced.ts:402 | handleCheck | 🔄 تلاش دوباره | `fc:check` | — |
| forced.ts:450 | home | ➕ افزودن کانال | `admin:fcadd` | admin-permissions.ts:120 |
| forced.ts:452 | home | ↩️ بازگشت | `admin:comms` | admin.ts:7915 |
| forced.ts:453 | home | 🏠 منوی اصلی | `admin:home` | admin.ts:6566 |
| forced.ts:475 | home | 📢 کانال‌ها | `admin:fcl` | admin-permissions.ts:120 |
| forced.ts:476 | home | ➕ افزودن کانال | `admin:fcadd` | admin-permissions.ts:120 |
| forced.ts:479 | home | {enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} | `admin:fctg` | admin-permissions.ts:120 |
| forced.ts:480 | home | 👁 پیش‌نمایش | `admin:fcpv` | admin-permissions.ts:120 |
| forced.ts:483 | home | ↩️ بازگشت | `admin:comms` | admin.ts:7915 |
| forced.ts:484 | home | 🏠 منوی اصلی | `admin:home` | admin.ts:6566 |
| forced.ts:505 | toggleGlobal | 📌 عضویت اجباری | `admin:fc` | admin-permissions.ts:120 |
| forced.ts:506 | toggleGlobal | 🏠 منوی اصلی | `admin:home` | admin.ts:6566 |
| forced.ts:522 | toggleGlobal | ➕ افزودن کانال | `admin:fcadd` | admin-permissions.ts:120 |
| forced.ts:523 | toggleGlobal | ↩️ بازگشت | `admin:fc` | admin-permissions.ts:120 |
| forced.ts:539 | toggleGlobal | 📌 عضویت اجباری | `admin:fc` | admin-permissions.ts:120 |
| forced.ts:540 | toggleGlobal | 🏠 منوی اصلی | `admin:home` | admin.ts:6566 |
| forced.ts:550 | list | ◀️ قبلی | `admin:fcl:p:{page - 1}` | admin-permissions.ts:120 |
| forced.ts:551 | list | بعدی ▶️ | `admin:fcl:p:{page + 1}` | admin-permissions.ts:120 |
| forced.ts:566 | list | {!c.enabled ? "⚪" : c.botIsAdmin ? "🟢" : "⚠️"} {c.username ? "@" + c.username : c.title} | `admin:fc1:{c.id}` | admin-permissions.ts:120 |
| forced.ts:571 | list | ➕ افزودن کانال | `admin:fcadd` | admin-permissions.ts:120 |
| forced.ts:599 | channelPage | 🩺 بررسی ربات | `admin:fcchk:{c.id}` | admin-permissions.ts:120 |
| forced.ts:600 | channelPage | ✏️ ویرایش لینک | `admin:fcln:{c.id}` | admin-permissions.ts:120 |
| forced.ts:603 | channelPage | {c.enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} | `admin:fcct:{c.id}` | admin-permissions.ts:120 |
| forced.ts:604 | channelPage | 🗑 حذف | `admin:fcdel:{c.id}` | admin-permissions.ts:120 |
| forced.ts:607 | channelPage | ↩️ بازگشت | `admin:fcl` | admin-permissions.ts:120 |
| forced.ts:608 | channelPage | 🏠 منوی اصلی | `admin:home` | admin.ts:6566 |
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
| forced.ts:904 | forcedAdminText | 🏠 منوی اصلی | `admin:home` | admin.ts:6566 |
| forced.ts:939 | forcedAdminRoute | ⚪ تأیید غیرفعال‌سازی | `admin:fctgoff` | admin-permissions.ts:120 |
| forced.ts:975 | forcedAdminRoute | ↩️ بازگشت | `admin:fc` | admin-permissions.ts:120 |
| forced.ts:979 | forcedAdminRoute | ↩️ بازگشت | `admin:fc` | admin-permissions.ts:120 |
| forced.ts:1013 | forcedAdminRoute | 🩺 بررسی دوباره | `admin:fcchk:{ch.id}` | admin-permissions.ts:120 |
| forced.ts:1014 | forcedAdminRoute | 📢 صفحه‌ی کانال | `admin:fc1:{ch.id}` | admin-permissions.ts:120 |
| forced.ts:1016 | forcedAdminRoute | 🏠 منوی اصلی | `admin:home` | admin.ts:6566 |
| forced.ts:1053 | forcedAdminRoute | ⚪ تأیید غیرفعال‌سازی | `admin:fcctoff:{ch.id}` | admin-permissions.ts:120 |
| forced.ts:1054 | forcedAdminRoute | ❌ انصراف | `admin:fc1:{ch.id}` | admin-permissions.ts:120 |
| forced.ts:1067 | forcedAdminRoute | 🩺 بررسی ربات | `admin:fcchk:{ch.id}` | admin-permissions.ts:120 |
| forced.ts:1068 | forcedAdminRoute | 📢 صفحه‌ی کانال | `admin:fc1:{ch.id}` | admin-permissions.ts:120 |
| forced.ts:1070 | forcedAdminRoute | 🏠 منوی اصلی | `admin:home` | admin.ts:6566 |
| forced.ts:1088 | forcedAdminRoute | 📢 صفحه‌ی کانال | `admin:fc1:{ch.id}` | admin-permissions.ts:120 |
| forced.ts:1089 | forcedAdminRoute | 📌 عضویت اجباری | `admin:fc` | admin-permissions.ts:120 |
| forced.ts:1091 | forcedAdminRoute | 🏠 منوی اصلی | `admin:home` | admin.ts:6566 |
| forced.ts:1113 | forcedAdminRoute | 📢 صفحه‌ی کانال | `admin:fc1:{ch.id}` | admin-permissions.ts:120 |
| forced.ts:1114 | forcedAdminRoute | 📌 عضویت اجباری | `admin:fc` | admin-permissions.ts:120 |
| forced.ts:1116 | forcedAdminRoute | 🏠 منوی اصلی | `admin:home` | admin.ts:6566 |
| forced.ts:1131 | forcedAdminRoute | 🗑 بله، حذف شود | `admin:fcdelok:{ch.id}` | admin-permissions.ts:120 |
| forced.ts:1132 | forcedAdminRoute | ❌ انصراف | `admin:fc1:{ch.id}` | admin-permissions.ts:120 |
| forced.ts:1154 | forcedAdminRoute | 📢 کانال‌ها | `admin:fcl` | admin-permissions.ts:120 |
| forced.ts:1155 | forcedAdminRoute | 📌 عضویت اجباری | `admin:fc` | admin-permissions.ts:120 |
| forced.ts:1157 | forcedAdminRoute | 🏠 منوی اصلی | `admin:home` | admin.ts:6566 |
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
| keyboards.ts:386 | trialIntroKeyboard | ❌ انصراف / ❌ Cancel | `trial:cancel` | admin.ts:6584 |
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
| sched-admin.ts:387 | settingsScreen | 🔐 امنیت | `admin:sec` | admin.ts:8343 |
| sched-admin.ts:388 | settingsScreen | 💬 تنظیمات پشتیبانی | `admin:spc` | admin-permissions.ts:120 |
| sched-admin.ts:389 | settingsScreen | 👥 مدیران | `admin:am` | admin-management.ts:233 |
| sched-admin.ts:391 | settingsScreen | ↩️ بازگشت | `admin:home` | admin.ts:6566 |
| sched-admin.ts:392 | settingsScreen | 🏠 منوی اصلی | `admin:home` | admin.ts:6566 |
| sched-pure.ts:334 | userAlertKeyboard | {t.off} | `al:off:{serviceId}` | — |
| sched-pure.ts:334 | userAlertKeyboard | {t.usage} | `al:us:{serviceId}` | admin.ts:6623 |
| sched-pure.ts:334 | userAlertKeyboard | {t.renew} | `al:rn:{serviceId}` | — |
| sched-pure.ts:387 | trialEndMessage | 🏠 منوی اصلی | `menu:home` | handlers.ts:1764 |
| sched-pure.ts:387 | trialEndMessage | 🛒 خرید سرویس | `menu:buy` | handlers.ts:1768 |
| sched-pure.ts:400 | mutedMessage | {t.on} | `al:on:{serviceId}` | — |
| sched-pure.ts:426 | serverDownMessage | 🖥 صفحه‌ی سرور | `admin:srv:{sv.id}` | admin.ts:7171 |
| sched-pure.ts:426 | serverDownMessage | 🩺 بررسی سلامت | `admin:srvh` | admin.ts:7174 |
| sched-pure.ts:447 | serverUpMessage | 🖥 صفحه‌ی سرور | `admin:srv:{sv.id}` | admin.ts:7171 |
| sched-pure.ts:467 | overdueMessage | 🏠 منوی اصلی | `admin:home` | admin.ts:6566 |
| sched-pure.ts:467 | overdueMessage | ↩️ بازگشت | `admin:fin` | admin.ts:7540 |
| sched-pure.ts:467 | overdueMessage | 💳 پرداخت‌های در انتظار | `admin:fpay:pending:0` | admin.ts:7598 |
| server-settings.ts:195 | keyboard | {label} | `{data}` | — |
| server-settings.ts:202 | editButton | {SERVER_FIELDS[f].emoji} {f === "tls" ? "رمزنگاری" : f === "panel_username" ? "نام کاربری" : SERVER_FIELDS[f].title} | `admin:sse:{s.id}:{f}` | admin-permissions.ts:120 |
| server-settings.ts:239 | serverSettingsView | {s.enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} | `admin:srvtg:{s.id}` | admin.ts:7346 |
| server-settings.ts:242 | serverSettingsView | {KEEP_ROW}↩️ بازگشت | `admin:srv:{s.id}` | admin.ts:7171 |
| server-settings.ts:258 | serverSettingsView | 🗑 حذف سرور | `admin:srvdel:{s.id}` | admin.ts:7498 |
| server-settings.ts:278 | serverEditView | 🔁 تلاش دوباره | `admin:ssr:{s.id}:{f}` | admin-permissions.ts:120 |
| server-settings.ts:279 | serverEditView | 🔁 تلاش دوباره | `admin:ssok:{s.id}:{f}` | admin-permissions.ts:120 |
| server-settings.ts:280 | serverEditView | 🌐 همان دامنه پنل | `admin:ssd:{s.id}:{f}` | admin-permissions.ts:120 |
| server-settings.ts:282 | serverEditView | ❌ خیر | `admin:sst:{s.id}:{f}:0` | admin-permissions.ts:120 |
| server-settings.ts:282 | serverEditView | ✅ بله | `admin:sst:{s.id}:{f}:1` | admin-permissions.ts:120 |
| server-settings.ts:283 | serverEditView | ❌ انصراف | `admin:ssx:{s.id}:{f}` | admin-permissions.ts:120 |
| server-settings.ts:467 | accept | ✅ بله، ذخیره شود | `admin:ssok:{s.id}:{st.field}` | admin-permissions.ts:120 |
| server-settings.ts:468 | accept | ❌ خیر | `admin:ssx:{s.id}:{st.field}` | admin-permissions.ts:120 |
| server-settings.ts:508 | serverSettingsCallback | ↩️ بازگشت | `admin:srvl` | admin.ts:7168 |
| server-settings.ts:594 | serverSettingsText | ↩️ بازگشت | `admin:srvl` | admin.ts:7168 |
| support-contact.ts:94 | supportContactKeyboard | {KEEP_ROW}{L(language, "👨‍💻 ارتباط با پشتیبانی", "👨‍💻 Contact support")} | `URL: {supportUrl(username)}` | — |
| support-contact.ts:98 | supportContactKeyboard | {KEEP_ROW}{L(language, "🔙 منوی اصلی", "🔙 Main menu")} | `menu:home` | handlers.ts:1764 |
| support-contact.ts:125 | supportUnavailableKeyboard | {KEEP_ROW}{L(language, "🔙 منوی اصلی", "🔙 Main menu")} | `menu:home` | handlers.ts:1764 |
| support-contact.ts:149 | supportSettingsKeyboard | ↩️ بازگشت | `admin:set` | admin-permissions.ts:120 |
| support-contact.ts:149 | supportSettingsKeyboard | {KEEP_ROW}🏠 منوی اصلی | `admin:home` | admin.ts:6566 |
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
**Used in:** `src/lib/bot/admin.ts → MAIN()`, `src/lib/bot/admin.ts → userDetail()`, `src/lib/bot/admin.ts → serverKb()`

```
💰 مالی
```
**Used in:** `src/lib/bot/admin.ts → MAIN()`, `src/lib/bot/admin.ts → financeSummaryText()`

```
💬 پشتیبانی
```
**Used in:** `src/lib/bot/admin.ts → MAIN()`, `src/lib/bot/card-payments.ts → userRejectedKb()`, `src/lib/bot/card-payments.ts → unavailable()`, `src/lib/bot/card-payments.ts → createPayment()`, `src/lib/bot/keyboards.ts → menuActionFromLabel()`, `src/lib/bot/thank-you.ts → thankYouKeyboard()`, `src/lib/bot/usage.ts → STR()`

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
🎁 دعوت‌ها
```
**Used in:** `src/lib/bot/admin.ts → RELOCATED_LABELS()`, `src/lib/bot/admin.ts → userDetail()`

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
فعال
```
**Used in:** `src/lib/bot/admin.ts → SVC()`, `src/lib/bot/admin.ts → usersHome()`, `src/lib/bot/admin.ts → userDetail()`, `src/lib/bot/admin.ts → userActions()`, `src/lib/bot/admin.ts → servicesHome()`, `src/lib/bot/admin.ts → xOverview()`, `src/lib/bot/admin.ts → payConfig()`, `src/lib/bot/admin.ts → cardDetail()`, `src/lib/bot/admin.ts → thankYouHome()`, `src/lib/bot/admin.ts → statusLabel()`, `src/lib/bot/admin.ts → referralsHome()`, `src/lib/bot/admin.ts → referralConfig()`, `src/lib/bot/admin.ts → row()`, `src/lib/bot/admin.ts → route()`, `src/lib/bot/dashboard.ts → servicesScreen()`, `src/lib/bot/forced.ts → status()`, `src/lib/bot/forced.ts → list()`, `src/lib/bot/forced.ts → insertChannel()`, `src/lib/bot/handlers.ts → serviceStatus()`, `src/lib/bot/handlers.ts → home()`, `src/lib/bot/handlers.ts → handleAdmin()`, `src/lib/bot/usage.ts → STR()`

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
مسدود
```
**Used in:** `src/lib/bot/admin.ts → usersHome()`, `src/lib/bot/admin.ts → userDetail()`, `src/lib/bot/admin.ts → userActions()`, `src/lib/bot/admin.ts → route()`, `src/lib/bot/handlers.ts → home()`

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
شناسه تلگرام
```
**Used in:** `src/lib/bot/admin.ts → USER_SEARCH()`, `src/lib/bot/admin.ts → userDetail()`

```
نام کاربری
```
**Used in:** `src/lib/bot/admin.ts → USER_SEARCH()`, `src/lib/bot/admin.ts → userDetail()`, `src/lib/bot/admin.ts → SRV_STEP_DEF()`, `src/lib/bot/server-settings.ts → serverSettingsView()`

```
برای مشاهده پروفایل روی نام کاربر بزنید.
```
**Used in:** `src/lib/bot/admin.ts → usersList()`, `src/lib/bot/admin.ts → route()`, `src/lib/bot/admin.ts → handleAdminText()`

```
👤 پروفایل کاربر
```
**Used in:** `src/lib/bot/admin.ts → userDetail()`, `src/lib/bot/admin.ts → walletReceiptKb()`, `src/lib/bot/admin.ts → txListKb()`, `src/lib/bot/admin.ts → ticketKb()`

```
ندارد
```
**Used in:** `src/lib/bot/admin.ts → userDetail()`, `src/lib/bot/admin.ts → userWallet()`, `src/lib/bot/admin.ts → dcCap()`, `src/lib/bot/dashboard.ts → financeScreen()`

```
وضعیت
```
**Used in:** `src/lib/bot/admin.ts → userDetail()`, `src/lib/bot/admin.ts → userActions()`, `src/lib/bot/admin.ts → serviceDetailText()`, `src/lib/bot/admin.ts → serviceOperationsText()`, `src/lib/bot/admin.ts → transactionsCsv()`, `src/lib/bot/admin.ts → paymentDetail()`, `src/lib/bot/admin.ts → payConfig()`, `src/lib/bot/admin.ts → cardDetail()`, `src/lib/bot/admin.ts → thankYouHome()`, `src/lib/bot/admin.ts → referralConfig()`, `src/lib/bot/admin.ts → route()`, `src/lib/bot/card-payments.ts → receivedText()`, `src/lib/bot/forced.ts → status()`, `src/lib/bot/forced.ts → home()`, `src/lib/bot/forced.ts → insertChannel()`, `src/lib/bot/sched-admin.ts → mainView()`, `src/lib/bot/usage.ts → STR()`

```
👛 کیف پول
```
**Used in:** `src/lib/bot/admin.ts → userDetail()`, `src/lib/bot/card-payments.ts → receivedKeyboard()`, `src/lib/bot/referrals.ts → referralRewardKeyboard()`

```
🧾 تراکنش‌ها
```
**Used in:** `src/lib/bot/admin.ts → userDetail()`, `src/lib/bot/admin.ts → financeKb()`, `src/lib/bot/admin.ts → transactionsSummaryText()`, `src/lib/bot/admin.ts → txFiltered()`, `src/lib/bot/admin.ts → route()`, `src/lib/bot/dashboard.ts → financeScreen()`

```
⚙️ عملیات کاربر
```
**Used in:** `src/lib/bot/admin.ts → userDetail()`, `src/lib/bot/admin.ts → userActions()`

```
✉️ ارسال پیام
```
**Used in:** `src/lib/bot/admin.ts → userActKb()`, `src/lib/bot/support.ts → supportDetailKeyboard()`

```
فارسی
```
**Used in:** `src/lib/bot/admin.ts → userActions()`, `src/lib/bot/admin.ts → route()`, `src/lib/bot/handlers.ts → handleMenu()`

```
برای مشاهده جزئیات روی هر مورد بزنید.
```
**Used in:** `src/lib/bot/admin.ts → userServices()`, `src/lib/bot/admin.ts → txList()`, `src/lib/bot/admin.ts → handleAdminText()`

```
➕ افزایش موجودی
```
**Used in:** `src/lib/bot/admin.ts → walletKb()`, `src/lib/bot/admin.ts → route()`, `src/lib/bot/handlers.ts → handlePurchaseCallback()`, `src/lib/bot/handlers.ts → handleRenewalCallback()`, `src/lib/bot/keyboards.ts → walletKeyboard()`

```
➖ کاهش موجودی
```
**Used in:** `src/lib/bot/admin.ts → walletKb()`, `src/lib/bot/admin.ts → route()`

```
موجودی فعلی
```
**Used in:** `src/lib/bot/admin.ts → userWallet()`, `src/lib/bot/admin.ts → handleAdminText()`, `src/lib/bot/card-payments.ts → amountText()`, `src/lib/bot/card-payments.ts → methodText()`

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
**Used in:** `src/lib/bot/admin.ts → txDetail()`, `src/lib/bot/admin.ts → serviceDetailText()`, `src/lib/bot/admin.ts → serviceOperationsText()`, `src/lib/bot/admin.ts → paymentDetail()`, `src/lib/bot/admin.ts → approveConfirm()`, `src/lib/bot/admin.ts → approvePayment()`, `src/lib/bot/admin.ts → rejectPayment()`, `src/lib/bot/admin.ts → cardRoute()`, `src/lib/bot/admin.ts → cardText()`, `src/lib/bot/admin.ts → orderDetailText()`, `src/lib/bot/admin.ts → notifyAdminsNewTicket()`, `src/lib/bot/admin.ts → route()`, `src/lib/bot/admin.ts → handleAdminText()`

```
تاریخ
```
**Used in:** `src/lib/bot/admin.ts → txDetail()`, `src/lib/bot/admin.ts → transactionsCsv()`

```
مبلغ
```
**Used in:** `src/lib/bot/admin.ts → txDetail()`, `src/lib/bot/admin.ts → paymentDetail()`, `src/lib/bot/admin.ts → approveConfirm()`, `src/lib/bot/admin.ts → approvePayment()`, `src/lib/bot/admin.ts → rejectPayment()`, `src/lib/bot/admin.ts → cardRoute()`, `src/lib/bot/admin.ts → cardText()`, `src/lib/bot/admin.ts → orderDetailText()`, `src/lib/bot/admin.ts → route()`, `src/lib/bot/admin.ts → handleAdminText()`, `src/lib/bot/card-payments.ts → cardText()`, `src/lib/bot/card-payments.ts → receiptText()`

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
🧾 تراکنش‌های کاربر
```
**Used in:** `src/lib/bot/admin.ts → txFiltered()`, `src/lib/bot/admin.ts → route()`, `src/lib/bot/admin.ts → handleAdminText()`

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
نمونه
```
**Used in:** `src/lib/bot/admin.ts → route()`, `src/lib/bot/admin.ts → handleAdminText()`

```
⚠️ موجودی کافی نیست
```
**Used in:** `src/lib/bot/admin.ts → route()`, `src/lib/bot/admin.ts → handleAdminText()`

```
موجودی کاربر برای این کاهش کافی نیست.
```
**Used in:** `src/lib/bot/admin.ts → route()`, `src/lib/bot/admin.ts → handleAdminText()`

```
مبلغ کمتری وارد کنید.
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
🛒 خرید سرویس
```
**Used in:** `src/lib/bot/card-payments.ts → userApprovedKb()`, `src/lib/bot/commands.ts → publicCommands()`, `src/lib/bot/keyboards.ts → trialSuccessKeyboard()`, `src/lib/bot/keyboards.ts → trialUnavailableKeyboard()`, `src/lib/bot/referrals.ts → referralRewardKeyboard()`, `src/lib/bot/sched-pure.ts → trialEndMessage()`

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

Second pass: 521 message-sending calls (`ctx.reply`, `editMessageText`, `sendMessage`, `sendPhoto`, `show`, `edit`, `answerCallbackQuery`, …) were found. Every literal they send is either a messages.ts key (Section 3) or a literal inside the enclosing function (Section 4). messages.ts keys: 105. Buttons: 693. Functions with inline text: 558.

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
src/lib/bot/admin.ts:406 reply() in say()
src/lib/bot/admin.ts:433 editMessageText() in edit()
src/lib/bot/admin.ts:453 sendMessage() in notify()
src/lib/bot/admin.ts:749 edit() in backToConsole()
src/lib/bot/admin.ts:766 edit() in usersHome()
src/lib/bot/admin.ts:836 edit() in usersList()
src/lib/bot/admin.ts:852 edit() in userDetail()
src/lib/bot/admin.ts:859 edit() in userDetail()
src/lib/bot/admin.ts:927 edit() in userActions()
src/lib/bot/admin.ts:928 edit() in userActions()
src/lib/bot/admin.ts:951 edit() in userServices()
src/lib/bot/admin.ts:961 edit() in userServices()
src/lib/bot/admin.ts:995 edit() in userWallet()
src/lib/bot/admin.ts:1008 edit() in userWallet()
src/lib/bot/admin.ts:1093 edit() in txList()
src/lib/bot/admin.ts:1134 edit() in txDetail()
src/lib/bot/admin.ts:1157 edit() in txDetail()
src/lib/bot/admin.ts:1180 edit() in userReferrals()
src/lib/bot/admin.ts:1191 edit() in userReferrals()
src/lib/bot/admin.ts:1221 edit() in servicesHome()
src/lib/bot/admin.ts:1331 edit() in servicesList()
src/lib/bot/admin.ts:1373 edit() in serviceDetail()
src/lib/bot/admin.ts:1375 edit() in serviceDetail()
src/lib/bot/admin.ts:1501 edit() in serversHome()
src/lib/bot/admin.ts:1550 edit() in serversList()
src/lib/bot/admin.ts:1643 edit() in serverDetail()
src/lib/bot/admin.ts:1656 edit() in serverDetail()
src/lib/bot/admin.ts:1665 edit() in serverSettings()
src/lib/bot/admin.ts:1689 edit() in xOverview()
src/lib/bot/admin.ts:1690 edit() in xOverview()
src/lib/bot/admin.ts:1702 edit() in xOverview()
src/lib/bot/admin.ts:1718 edit() in xOverview()
src/lib/bot/admin.ts:1730 edit() in xOverview()
src/lib/bot/admin.ts:1747 edit() in xOverview()
src/lib/bot/admin.ts:2219 edit() in srvWizardRoute()
src/lib/bot/admin.ts:2241 edit() in srvWizardRoute()
src/lib/bot/admin.ts:2249 edit() in srvWizardRoute()
src/lib/bot/admin.ts:2263 edit() in srvWizardRoute()
src/lib/bot/admin.ts:2396 edit() in financeHome()
src/lib/bot/admin.ts:2452 edit() in walletHome()
src/lib/bot/admin.ts:2490 edit() in refundList()
src/lib/bot/admin.ts:2560 edit() in pendingList()
src/lib/bot/admin.ts:2632 edit() in txHome()
src/lib/bot/admin.ts:2667 edit() in txFiltered()
src/lib/bot/admin.ts:2672 edit() in txFiltered()
src/lib/bot/admin.ts:2756 edit() in exportTransactions()
src/lib/bot/admin.ts:2834 edit() in revenueReport()
src/lib/bot/admin.ts:2879 edit() in revenueReport()
src/lib/bot/admin.ts:2900 edit() in revenueReport()
src/lib/bot/admin.ts:3027 edit() in paymentsList()
src/lib/bot/admin.ts:3060 edit() in alreadyHandled()
src/lib/bot/admin.ts:3085 editMessageText() in alertAsText()
src/lib/bot/admin.ts:3101 editMessageCaption() in alertAsText()
src/lib/bot/admin.ts:3110 sendMessage() in alertAsText()
src/lib/bot/admin.ts:3164 edit() in paymentDetail()
src/lib/bot/admin.ts:3172 edit() in paymentDetail()
src/lib/bot/admin.ts:3209 edit() in approveConfirm()
src/lib/bot/admin.ts:3216 edit() in approveConfirm()
src/lib/bot/admin.ts:3243 edit() in approvePayment()
src/lib/bot/admin.ts:3254 sendMessage() in approvePayment()
src/lib/bot/admin.ts:3284 edit() in approvePayment()
src/lib/bot/admin.ts:3301 editMessageCaption() in editAlertMessage()
src/lib/bot/admin.ts:3308 editMessageText() in editAlertMessage()
src/lib/bot/admin.ts:3338 edit() in rejectPayment()
src/lib/bot/admin.ts:3348 sendMessage() in rejectPayment()
src/lib/bot/admin.ts:3375 edit() in rejectPayment()
src/lib/bot/admin.ts:3399 edit() in payConfig()
src/lib/bot/admin.ts:3412 edit() in payConfig()
src/lib/bot/admin.ts:3447 edit() in cardsList()
src/lib/bot/admin.ts:3466 edit() in cardDetail()
src/lib/bot/admin.ts:3542 replyWithPhoto() in cardRoute()
src/lib/bot/admin.ts:3557 edit() in cardRoute()
src/lib/bot/admin.ts:3581 edit() in cardRoute()
src/lib/bot/admin.ts:3613 edit() in cardRoute()
src/lib/bot/admin.ts:3619 edit() in cardRoute()
src/lib/bot/admin.ts:3638 sendPhoto() in cardRoute()
src/lib/bot/admin.ts:3650 edit() in cardRoute()
src/lib/bot/admin.ts:3669 edit() in cardRoute()
src/lib/bot/admin.ts:3675 edit() in cardRoute()
src/lib/bot/admin.ts:3729 edit() in cardRoute()
src/lib/bot/admin.ts:3817 edit() in cardRoute()
src/lib/bot/admin.ts:3860 edit() in cardRoute()
src/lib/bot/admin.ts:3880 edit() in cardRoute()
src/lib/bot/admin.ts:3892 edit() in cardRoute()
src/lib/bot/admin.ts:3914 edit() in cardRoute()
src/lib/bot/admin.ts:3931 edit() in cardRoute()
src/lib/bot/admin.ts:3948 edit() in cardRoute()
src/lib/bot/admin.ts:3966 edit() in cardRoute()
src/lib/bot/admin.ts:4008 edit() in cardRoute()
src/lib/bot/admin.ts:4281 edit() in ordersHome()
src/lib/bot/admin.ts:4334 edit() in ordersList()
src/lib/bot/admin.ts:4359 edit() in orderDetail()
src/lib/bot/admin.ts:4365 edit() in orderDetail()
src/lib/bot/admin.ts:4479 edit() in supportHome()
src/lib/bot/admin.ts:4507 edit() in ticketsList()
src/lib/bot/admin.ts:4514 edit() in ticketsList()
src/lib/bot/admin.ts:4557 edit() in ticketDetail()
src/lib/bot/admin.ts:4570 edit() in ticketDetail()
src/lib/bot/admin.ts:4606 sendMessage() in notifyAdminsNewTicket()
src/lib/bot/admin.ts:4626 edit() in handleTicketUserCallback()
src/lib/bot/admin.ts:4639 edit() in handleTicketUserCallback()
src/lib/bot/admin.ts:4643 edit() in handleTicketUserCallback()
src/lib/bot/admin.ts:4658 edit() in handleTicketUserCallback()
src/lib/bot/admin.ts:4671 edit() in handleTicketUserCallback()
src/lib/bot/admin.ts:4757 edit() in trialHome()
src/lib/bot/admin.ts:4765 edit() in trialServerPick()
src/lib/bot/admin.ts:4766 edit() in trialServerPick()
src/lib/bot/admin.ts:5217 editMessageText() in dcShow()
src/lib/bot/admin.ts:5351 edit() in discountHome()
src/lib/bot/admin.ts:5379 edit() in discountList()
src/lib/bot/admin.ts:5429 edit() in discountDetail()
src/lib/bot/admin.ts:5432 edit() in discountDetail()
src/lib/bot/admin.ts:5439 edit() in discountStats()
src/lib/bot/admin.ts:5642 edit() in no()
src/lib/bot/admin.ts:5648 edit() in gone()
src/lib/bot/admin.ts:5656 edit() in onStep()
src/lib/bot/admin.ts:5658 edit() in onStep()
src/lib/bot/admin.ts:5688 edit() in discountRoute()
src/lib/bot/admin.ts:5696 edit() in discountRoute()
src/lib/bot/admin.ts:5740 edit() in discountRoute()
src/lib/bot/admin.ts:5753 edit() in discountRoute()
src/lib/bot/admin.ts:5764 edit() in discountRoute()
src/lib/bot/admin.ts:5786 edit() in discountRoute()
src/lib/bot/admin.ts:5800 edit() in discountRoute()
src/lib/bot/admin.ts:5814 edit() in discountRoute()
src/lib/bot/admin.ts:5824 edit() in discountRoute()
src/lib/bot/admin.ts:5827 edit() in discountRoute()
src/lib/bot/admin.ts:5835 edit() in discountRoute()
src/lib/bot/admin.ts:5839 edit() in discountRoute()
src/lib/bot/admin.ts:5849 edit() in discountRoute()
src/lib/bot/admin.ts:5859 edit() in discountRoute()
src/lib/bot/admin.ts:5864 edit() in discountRoute()
src/lib/bot/admin.ts:5871 edit() in discountRoute()
src/lib/bot/admin.ts:5875 edit() in discountRoute()
src/lib/bot/admin.ts:5890 edit() in discountRoute()
src/lib/bot/admin.ts:5907 edit() in discountRoute()
src/lib/bot/admin.ts:5914 edit() in discountRoute()
src/lib/bot/admin.ts:5919 edit() in discountRoute()
src/lib/bot/admin.ts:5926 edit() in discountRoute()
src/lib/bot/admin.ts:5929 edit() in discountRoute()
src/lib/bot/admin.ts:5951 edit() in discountRoute()
src/lib/bot/admin.ts:6071 edit() in thankYouHome()
src/lib/bot/admin.ts:6169 edit() in growthHome()
src/lib/bot/admin.ts:6200 edit() in commsHome()
src/lib/bot/admin.ts:6229 edit() in broadcastHome()
src/lib/bot/admin.ts:6276 edit() in referralsHome()
src/lib/bot/admin.ts:6306 edit() in referralConfig()
src/lib/bot/admin.ts:6344 edit() in securityHome()
src/lib/bot/admin.ts:6380 edit() in securityCheck()
src/lib/bot/admin.ts:6410 edit() in auditPage()
src/lib/bot/admin.ts:6443 edit() in handleAdminPanelCallback()
src/lib/bot/admin.ts:6444 edit() in handleAdminPanelCallback()
src/lib/bot/admin.ts:6465 edit() in ask()
src/lib/bot/admin.ts:6469 edit() in ask()
src/lib/bot/admin.ts:6523 edit() in route()
src/lib/bot/admin.ts:6539 edit() in route()
src/lib/bot/admin.ts:6554 edit() in route()
src/lib/bot/admin.ts:6561 edit() in route()
src/lib/bot/admin.ts:6571 edit() in route()
src/lib/bot/admin.ts:6585 edit() in route()
src/lib/bot/admin.ts:6631 edit() in route()
src/lib/bot/admin.ts:6648 edit() in route()
src/lib/bot/admin.ts:6658 edit() in route()
src/lib/bot/admin.ts:6669 edit() in route()
src/lib/bot/admin.ts:6684 edit() in route()
src/lib/bot/admin.ts:6686 edit() in route()
src/lib/bot/admin.ts:6699 edit() in route()
src/lib/bot/admin.ts:6710 edit() in route()
src/lib/bot/admin.ts:6725 edit() in route()
src/lib/bot/admin.ts:6727 edit() in route()
src/lib/bot/admin.ts:6762 edit() in route()
src/lib/bot/admin.ts:6780 edit() in route()
src/lib/bot/admin.ts:6806 edit() in route()
src/lib/bot/admin.ts:6812 edit() in route()
src/lib/bot/admin.ts:6822 edit() in route()
src/lib/bot/admin.ts:6845 edit() in route()
src/lib/bot/admin.ts:6885 edit() in route()
src/lib/bot/admin.ts:6892 edit() in route()
src/lib/bot/admin.ts:6894 edit() in route()
src/lib/bot/admin.ts:6902 edit() in route()
src/lib/bot/admin.ts:6905 edit() in route()
src/lib/bot/admin.ts:6907 edit() in route()
src/lib/bot/admin.ts:6911 edit() in route()
src/lib/bot/admin.ts:6934 edit() in route()
src/lib/bot/admin.ts:6940 edit() in route()
src/lib/bot/admin.ts:6943 edit() in route()
src/lib/bot/admin.ts:6962 edit() in route()
src/lib/bot/admin.ts:6969 edit() in route()
src/lib/bot/admin.ts:6970 edit() in route()
src/lib/bot/admin.ts:6995 edit() in route()
src/lib/bot/admin.ts:6996 edit() in route()
src/lib/bot/admin.ts:7017 edit() in route()
src/lib/bot/admin.ts:7019 edit() in fail()
src/lib/bot/admin.ts:7025 edit() in route()
src/lib/bot/admin.ts:7064 edit() in route()
src/lib/bot/admin.ts:7081 edit() in route()
src/lib/bot/admin.ts:7083 edit() in route()
src/lib/bot/admin.ts:7094 edit() in route()
src/lib/bot/admin.ts:7110 edit() in route()
src/lib/bot/admin.ts:7111 edit() in route()
src/lib/bot/admin.ts:7118 edit() in route()
src/lib/bot/admin.ts:7130 edit() in route()
src/lib/bot/admin.ts:7155 edit() in route()
src/lib/bot/admin.ts:7179 edit() in route()
src/lib/bot/admin.ts:7183 edit() in route()
src/lib/bot/admin.ts:7205 edit() in route()
src/lib/bot/admin.ts:7235 edit() in route()
src/lib/bot/admin.ts:7256 edit() in route()
src/lib/bot/admin.ts:7284 edit() in route()
src/lib/bot/admin.ts:7285 edit() in route()
src/lib/bot/admin.ts:7315 edit() in route()
src/lib/bot/admin.ts:7316 edit() in route()
src/lib/bot/admin.ts:7320 edit() in route()
src/lib/bot/admin.ts:7331 edit() in route()
src/lib/bot/admin.ts:7349 edit() in route()
src/lib/bot/admin.ts:7353 edit() in route()
src/lib/bot/admin.ts:7386 edit() in route()
src/lib/bot/admin.ts:7416 edit() in route()
src/lib/bot/admin.ts:7425 edit() in route()
src/lib/bot/admin.ts:7444 edit() in route()
src/lib/bot/admin.ts:7447 edit() in route()
src/lib/bot/admin.ts:7455 sendMessage() in route()
src/lib/bot/admin.ts:7460 sendPhoto() in route()
src/lib/bot/admin.ts:7466 edit() in route()
src/lib/bot/admin.ts:7472 edit() in route()
src/lib/bot/admin.ts:7502 edit() in route()
src/lib/bot/admin.ts:7505 edit() in route()
src/lib/bot/admin.ts:7513 edit() in route()
src/lib/bot/admin.ts:7535 edit() in route()
src/lib/bot/admin.ts:7541 answerCallbackQuery() in route()
src/lib/bot/admin.ts:7561 edit() in route()
src/lib/bot/admin.ts:7624 edit() in route()
src/lib/bot/admin.ts:7645 edit() in route()
src/lib/bot/admin.ts:7651 edit() in route()
src/lib/bot/admin.ts:7665 edit() in route()
src/lib/bot/admin.ts:7685 edit() in route()
src/lib/bot/admin.ts:7704 edit() in route()
src/lib/bot/admin.ts:7730 edit() in route()
src/lib/bot/admin.ts:7734 edit() in route()
src/lib/bot/admin.ts:7744 edit() in route()
src/lib/bot/admin.ts:7748 edit() in route()
src/lib/bot/admin.ts:7763 edit() in route()
src/lib/bot/admin.ts:7767 edit() in route()
src/lib/bot/admin.ts:7771 edit() in route()
src/lib/bot/admin.ts:7793 edit() in route()
src/lib/bot/admin.ts:7797 edit() in route()
src/lib/bot/admin.ts:7804 edit() in route()
src/lib/bot/admin.ts:7821 edit() in route()
src/lib/bot/admin.ts:7833 edit() in route()
src/lib/bot/admin.ts:7872 edit() in route()
src/lib/bot/admin.ts:7881 edit() in route()
src/lib/bot/admin.ts:7893 edit() in route()
src/lib/bot/admin.ts:7895 edit() in route()
src/lib/bot/admin.ts:7952 edit() in route()
src/lib/bot/admin.ts:8017 edit() in route()
src/lib/bot/admin.ts:8037 edit() in route()
src/lib/bot/admin.ts:8053 edit() in route()
src/lib/bot/admin.ts:8082 edit() in route()
src/lib/bot/admin.ts:8119 edit() in route()
src/lib/bot/admin.ts:8129 edit() in progress()
src/lib/bot/admin.ts:8145 sendMessage() in route()
src/lib/bot/admin.ts:8159 edit() in route()
src/lib/bot/admin.ts:8177 edit() in route()
src/lib/bot/admin.ts:8182 answerCallbackQuery() in route()
src/lib/bot/admin.ts:8195 edit() in route()
src/lib/bot/admin.ts:8230 edit() in route()
src/lib/bot/admin.ts:8272 edit() in route()
src/lib/bot/admin.ts:8314 edit() in route()
src/lib/bot/admin.ts:8373 editMessageText() in handleAdminText()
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
