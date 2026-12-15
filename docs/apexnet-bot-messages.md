# ApexNet Bot — Complete Message & Menu Reference

Generated from source code on 2026-12-15 by `scripts/generate-bot-messages-doc.ts`, which parses every file under `src/lib/bot/` (`admin-management.ts`, `admin-permissions.ts`, `admin-ui.ts`, `admin.ts`, `bot-deadline.ts`, `callback-ack.ts`, `card-payments.ts`, `commands.ts`, `crypto.ts`, `dashboard.ts`, `db.server.ts`, `forced.ts`, `handlers.ts`, `index.ts`, `item-grid.ts`, `keyboard-layout.ts`, `keyboards.ts`, `logger.ts`, `messages.ts`, `public-id.ts`, `purchase.ts`, `referrals.ts`, `repository.ts`, `sched-admin.ts`, `sched-config.ts`, `sched-engine.ts`, `sched-flags.ts`, `sched-pure.ts`, `server-config.ts`, `server-settings.ts`, `subscription.ts`, `support-contact.ts`, `support.ts`, `thank-you.ts`, `three-x-ui.ts`, `usage.ts`) with the TypeScript compiler. All text is copied verbatim from source. Template placeholders are shown as `{expression}` exactly as written in the code; conditional text is shown as `{condition ? «A» : «B»}` so every variant is visible.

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
├─ 👤 حساب کاربری / 👤 Account (menu:account) — handled in handlers.ts:1769
│  ├─ {KEEP_ROW}🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1757
│  │  ├─ {KEEP_ROW}💬 پشتیبانی / 💬 Support (menu:support) — handled in handlers.ts:1815
│  │  │  ├─ {KEEP_ROW}{L(language, "🔙 منوی اصلی", "🔙 Main menu")} (menu:home) — handled in handlers.ts:1753
│  │  │  ├─ {fa ? «🔌 مشکل اتصال» : «🔌 Connection»} (support:subject:connection) — handled in handlers.ts:2487
│  │  │  ├─ {fa ? «📦 مشکل سرویس» : «📦 Service»} (support:subject:service) — handled in handlers.ts:2487
│  │  │  ├─ {fa ? «💳 مشکل پرداخت» : «💳 Payment»} (support:subject:payment) — handled in handlers.ts:2487
│  │  │  ├─ {fa ? «🛒 مشکل خرید» : «🛒 Purchase»} (support:subject:purchase) — handled in handlers.ts:2487
│  │  │  ├─ {fa ? «❓ سایر موارد» : «❓ Other»} (support:subject:other) — handled in handlers.ts:2487
│  │  │  ├─ {(fa ? "📋 درخواست‌های من" : "📋 My requests")}{(activeTickets > 0 ? ` (${new Intl.NumberFormat(fa ? "fa-IR" : "en-US").format(activeTickets)})` : "")} (menu:tickets) — handled in handlers.ts:1840
│  │  │  │  ├─ {supportStatus(ticket.status, language)[0]} {supportType(ticket.subject, language).slice(0, 40)} · {relativeTime(ticket.createdAt, language)} (ticket:view:<id>) — handled in handlers.ts:2492
│  │  │  │  │  ├─ {L(language, "💬 ثبت درخواست", "💬 Submit a request")} (menu:support) — handled in handlers.ts:1815 ↺
│  │  │  │  │  ├─ {L(language, "◀️ قبلی", "◀️ Previous")} (ticket:list:<1>) — handled in handlers.ts:2492
│  │  │  │  │  ├─ {L(language, "بعدی ▶️", "Next ▶️")} (ticket:list:<1>) — handled in handlers.ts:2492
│  │  │  │  │  ├─ {L(language, "🏠 منوی اصلی", "🏠 Main menu")} (menu:home) — handled in handlers.ts:1753
│  │  │  │  │  ├─ 🏠 منوی اصلی (menu:home) — handled in handlers.ts:1753
│  │  │  │  │  ├─ {L(language, "✉️ ارسال پیام", "✉️ Send message")} (ticket:followup:<id>) — handled in handlers.ts:2492
│  │  │  │  │  ├─ {L(language, "✅ مشکل حل شد", "✅ Problem solved")} (ticket:resolve:<id>) — handled in handlers.ts:2492
│  │  │  │  │  ├─ {L(language, "📋 درخواست‌های من", "📋 My requests")} (menu:tickets) — handled in handlers.ts:1840 ↺
│  │  │  │  │  ├─ 🇮🇷 فارسی (language:fa) — handled in handlers.ts:2427
│  │  │  │  │  ├─ 🇬🇧 English (language:en) — handled in handlers.ts:2428
│  │  │  │  │  ├─ ✅ قوانین را می‌پذیرم (terms:accept)
│  │  │  │  │  ├─ {KEEP_ROW}💬 پشتیبانی / 💬 Support (menu:support) — handled in handlers.ts:1815 ↺
│  │  │  │  │  ├─ {fa ? «🔙 منوی اصلی» : «🔙 Main menu»} (menu:home) — handled in handlers.ts:1753
│  │  │  │  │  ├─ {KEEP_ROW}{servers[i]!.flag} {servers[i]!.name} (buy:server:<id>) — handled in handlers.ts:1160
│  │  │  │  │  ├─ {second.flag} {second.name} (buy:server:<id>) — handled in handlers.ts:1160
│  │  │  │  │  ├─ {KEEP_ROW}{(language === "fa" ? "🔙 منوی اصلی" : "🔙 Main menu")} (menu:home) — handled in handlers.ts:1753
│  │  │  │  │  ├─ {first.status === "active" ? "🟢" : "🔴"} {first.isTrial ? "🆓 " : ""}{first.code} {first.flag} (service:view:<id>) — handled in handlers.ts:2626
│  │  │  │  │  ├─ {second.status === "active" ? "🟢" : "🔴"} {second.isTrial ? "🆓 " : ""}{second.code} {second.flag} (service:view:<id>) — handled in handlers.ts:2626
│  │  │  │  │  ├─ {KEEP_ROW}🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1757 ↺
│  │  │  │  │  ├─ 📱 راهنمای اتصال / 📲 Connection guide (menu:guide) — handled in handlers.ts:1809
│  │  │  │  │  ├─ 🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1757 ↺
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1753
│  │  │  │  │  ├─ ✅ تایید و دریافت / ✅ Confirm and claim (trial:confirm)
│  │  │  │  │  ├─ ❌ انصراف / ❌ Cancel (trial:cancel) — handled in admin.ts:6492
│  │  │  │  │  ├─ {KEEP_ROW}{(fa ? "➕ افزایش موجودی" : "➕ Add funds")} (wallet:add) — handled in card-payments.ts:691
│  │  │  │  │  ├─ {fa ? «📜 تاریخچه تراکنش‌ها» : «📜 Transaction history»} (wallet:transactions) — handled in handlers.ts:2523
│  │  │  │  │  ├─ {fa ? «💳 افزایش موجودی» : «💳 Add funds»} (wallet:add) — handled in card-payments.ts:691
│  │  │  │  │  ├─ {KEEP_ROW}🎁 دعوت دوستان / 🎁 Invite friends (menu:referrals) — handled in handlers.ts:1791
│  │  │  │  │  ├─ 📦 سرویس‌های من / 📦 My services (menu:services) — handled in handlers.ts:1760
│  │  │  │  │  ├─ {KEEP_ROW}{(fa ? "🔙 منوی اصلی" : "🔙 Main menu")} (menu:home) — handled in handlers.ts:1753
│  │  │  │  │  ├─ {KEEP_ROW}🔙 منوی اصلی (menu:home) — handled in handlers.ts:1753
│  │  │  │  │  ├─ {KEEP_ROW}{(fa ? "📥 دانلود برنامه‌ها" : "📥 Download apps")} (menu:apps) — handled in handlers.ts:1812
│  │  │  │  │  ├─ {language === "fa" ? «🔙 بازگشت» : «↩️ بازگشت / ↩️ Back»} (menu:guide) — handled in handlers.ts:1809
│  │  │  │  │  ├─ {KEEP_ROW}{L(language, "🔙 منوی اصلی", "🔙 Main menu")} (menu:home) — handled in handlers.ts:1753
│  │  │  │  │  ├─ {fa ? «🔌 مشکل اتصال» : «🔌 Connection»} (support:subject:connection) — handled in handlers.ts:2487 ↺
│  │  │  │  │  ├─ {fa ? «📦 مشکل سرویس» : «📦 Service»} (support:subject:service) — handled in handlers.ts:2487 ↺
│  │  │  │  │  ├─ {fa ? «💳 مشکل پرداخت» : «💳 Payment»} (support:subject:payment) — handled in handlers.ts:2487 ↺
│  │  │  │  │  ├─ {fa ? «🛒 مشکل خرید» : «🛒 Purchase»} (support:subject:purchase) — handled in handlers.ts:2487 ↺
│  │  │  │  │  ├─ {fa ? «❓ سایر موارد» : «❓ Other»} (support:subject:other) — handled in handlers.ts:2487 ↺
│  │  │  │  │  ├─ {(fa ? "📋 درخواست‌های من" : "📋 My requests")}{(activeTickets > 0 ? ` (${new Intl.NumberFormat(fa ? "fa-IR" : "en-US").format(activeTickets)})` : "")} (menu:tickets) — handled in handlers.ts:1840 ↺
│  │  │  │  │  ├─ {fa ? «↩️ بازگشت» : «↩️ Back»} (menu:home) — handled in handlers.ts:1753
│  │  │  │  │  ├─ {fa ? «🏠 منوی اصلی» : «🏠 Main menu»} (menu:home) — handled in handlers.ts:1753
│  │  │  │  │  ├─ {fa ? «🌐 تغییر زبان» : «🌐 Change language»} (settings:language) — handled in handlers.ts:2556
│  │  │  │  │  ├─ {fa ? «🔔 اعلان سرویس» : «🔔 Service alerts»} (settings:toggle:service) — handled in handlers.ts:2561
│  │  │  │  │  ├─ {fa ? «💳 اعلان پرداخت» : «💳 Payment alerts»} (settings:toggle:payment) — handled in handlers.ts:2561
│  │  │  │  │  └─ {fa ? «📅 اعلان انقضا» : «📅 Expiry alerts»} (settings:toggle:expiry) — handled in handlers.ts:2561
│  │  │  │  ├─ {L(language, "💬 ثبت درخواست", "💬 Submit a request")} (menu:support) — handled in handlers.ts:1815 ↺
│  │  │  │  ├─ {L(language, "◀️ قبلی", "◀️ Previous")} (ticket:list:<1>) — handled in handlers.ts:2492
│  │  │  │  │  ├─ {supportStatus(ticket.status, language)[0]} {supportType(ticket.subject, language).slice(0, 40)} · {relativeTime(ticket.createdAt, language)} (ticket:view:<id>) — handled in handlers.ts:2492 ↺
│  │  │  │  │  ├─ {L(language, "💬 ثبت درخواست", "💬 Submit a request")} (menu:support) — handled in handlers.ts:1815 ↺
│  │  │  │  │  ├─ {L(language, "🏠 منوی اصلی", "🏠 Main menu")} (menu:home) — handled in handlers.ts:1753
│  │  │  │  │  ├─ 🏠 منوی اصلی (menu:home) — handled in handlers.ts:1753
│  │  │  │  │  ├─ {L(language, "✉️ ارسال پیام", "✉️ Send message")} (ticket:followup:<id>) — handled in handlers.ts:2492
│  │  │  │  │  ├─ {L(language, "✅ مشکل حل شد", "✅ Problem solved")} (ticket:resolve:<id>) — handled in handlers.ts:2492
│  │  │  │  │  ├─ {L(language, "📋 درخواست‌های من", "📋 My requests")} (menu:tickets) — handled in handlers.ts:1840 ↺
│  │  │  │  │  ├─ 🇮🇷 فارسی (language:fa) — handled in handlers.ts:2427
│  │  │  │  │  ├─ 🇬🇧 English (language:en) — handled in handlers.ts:2428
│  │  │  │  │  ├─ ✅ قوانین را می‌پذیرم (terms:accept)
│  │  │  │  │  ├─ {KEEP_ROW}💬 پشتیبانی / 💬 Support (menu:support) — handled in handlers.ts:1815 ↺
│  │  │  │  │  ├─ {fa ? «🔙 منوی اصلی» : «🔙 Main menu»} (menu:home) — handled in handlers.ts:1753
│  │  │  │  │  ├─ {KEEP_ROW}{servers[i]!.flag} {servers[i]!.name} (buy:server:<id>) — handled in handlers.ts:1160
│  │  │  │  │  ├─ {second.flag} {second.name} (buy:server:<id>) — handled in handlers.ts:1160
│  │  │  │  │  ├─ {KEEP_ROW}{(language === "fa" ? "🔙 منوی اصلی" : "🔙 Main menu")} (menu:home) — handled in handlers.ts:1753
│  │  │  │  │  ├─ {first.status === "active" ? "🟢" : "🔴"} {first.isTrial ? "🆓 " : ""}{first.code} {first.flag} (service:view:<id>) — handled in handlers.ts:2626
│  │  │  │  │  ├─ {second.status === "active" ? "🟢" : "🔴"} {second.isTrial ? "🆓 " : ""}{second.code} {second.flag} (service:view:<id>) — handled in handlers.ts:2626
│  │  │  │  │  ├─ {KEEP_ROW}🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1757 ↺
│  │  │  │  │  ├─ 📱 راهنمای اتصال / 📲 Connection guide (menu:guide) — handled in handlers.ts:1809
│  │  │  │  │  ├─ 🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1757 ↺
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1753
│  │  │  │  │  ├─ ✅ تایید و دریافت / ✅ Confirm and claim (trial:confirm)
│  │  │  │  │  ├─ ❌ انصراف / ❌ Cancel (trial:cancel) — handled in admin.ts:6492
│  │  │  │  │  ├─ {KEEP_ROW}{(fa ? "➕ افزایش موجودی" : "➕ Add funds")} (wallet:add) — handled in card-payments.ts:691
│  │  │  │  │  ├─ {fa ? «📜 تاریخچه تراکنش‌ها» : «📜 Transaction history»} (wallet:transactions) — handled in handlers.ts:2523
│  │  │  │  │  ├─ {fa ? «💳 افزایش موجودی» : «💳 Add funds»} (wallet:add) — handled in card-payments.ts:691
│  │  │  │  │  ├─ {KEEP_ROW}🎁 دعوت دوستان / 🎁 Invite friends (menu:referrals) — handled in handlers.ts:1791
│  │  │  │  │  ├─ 📦 سرویس‌های من / 📦 My services (menu:services) — handled in handlers.ts:1760
│  │  │  │  │  ├─ {KEEP_ROW}{(fa ? "🔙 منوی اصلی" : "🔙 Main menu")} (menu:home) — handled in handlers.ts:1753
│  │  │  │  │  ├─ {KEEP_ROW}🔙 منوی اصلی (menu:home) — handled in handlers.ts:1753
│  │  │  │  │  ├─ {KEEP_ROW}{(fa ? "📥 دانلود برنامه‌ها" : "📥 Download apps")} (menu:apps) — handled in handlers.ts:1812
│  │  │  │  │  ├─ {language === "fa" ? «🔙 بازگشت» : «↩️ بازگشت / ↩️ Back»} (menu:guide) — handled in handlers.ts:1809
│  │  │  │  │  ├─ {KEEP_ROW}{L(language, "🔙 منوی اصلی", "🔙 Main menu")} (menu:home) — handled in handlers.ts:1753
│  │  │  │  │  ├─ {fa ? «🔌 مشکل اتصال» : «🔌 Connection»} (support:subject:connection) — handled in handlers.ts:2487 ↺
│  │  │  │  │  ├─ {fa ? «📦 مشکل سرویس» : «📦 Service»} (support:subject:service) — handled in handlers.ts:2487 ↺
│  │  │  │  │  ├─ {fa ? «💳 مشکل پرداخت» : «💳 Payment»} (support:subject:payment) — handled in handlers.ts:2487 ↺
│  │  │  │  │  ├─ {fa ? «🛒 مشکل خرید» : «🛒 Purchase»} (support:subject:purchase) — handled in handlers.ts:2487 ↺
│  │  │  │  │  ├─ {fa ? «❓ سایر موارد» : «❓ Other»} (support:subject:other) — handled in handlers.ts:2487 ↺
│  │  │  │  │  ├─ {(fa ? "📋 درخواست‌های من" : "📋 My requests")}{(activeTickets > 0 ? ` (${new Intl.NumberFormat(fa ? "fa-IR" : "en-US").format(activeTickets)})` : "")} (menu:tickets) — handled in handlers.ts:1840 ↺
│  │  │  │  │  ├─ {fa ? «↩️ بازگشت» : «↩️ Back»} (menu:home) — handled in handlers.ts:1753
│  │  │  │  │  ├─ {fa ? «🏠 منوی اصلی» : «🏠 Main menu»} (menu:home) — handled in handlers.ts:1753
│  │  │  │  │  ├─ {fa ? «🌐 تغییر زبان» : «🌐 Change language»} (settings:language) — handled in handlers.ts:2556
│  │  │  │  │  ├─ {fa ? «🔔 اعلان سرویس» : «🔔 Service alerts»} (settings:toggle:service) — handled in handlers.ts:2561
│  │  │  │  │  ├─ {fa ? «💳 اعلان پرداخت» : «💳 Payment alerts»} (settings:toggle:payment) — handled in handlers.ts:2561
│  │  │  │  │  └─ {fa ? «📅 اعلان انقضا» : «📅 Expiry alerts»} (settings:toggle:expiry) — handled in handlers.ts:2561
│  │  │  │  ├─ {L(language, "بعدی ▶️", "Next ▶️")} (ticket:list:<1>) — handled in handlers.ts:2492 ↺
│  │  │  │  └─ {L(language, "🏠 منوی اصلی", "🏠 Main menu")} (menu:home) — handled in handlers.ts:1753
│  │  │  ├─ {fa ? «↩️ بازگشت» : «↩️ Back»} (menu:home) — handled in handlers.ts:1753
│  │  │  └─ {fa ? «🏠 منوی اصلی» : «🏠 Main menu»} (menu:home) — handled in handlers.ts:1753
│  │  ├─ {fa ? «🔙 منوی اصلی» : «🔙 Main menu»} (menu:home) — handled in handlers.ts:1753
│  │  ├─ {KEEP_ROW}{servers[i]!.flag} {servers[i]!.name} (buy:server:<id>) — handled in handlers.ts:1160
│  │  │  ├─ {index % 2 === 0 ? KEEP_ROW : ""}{new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(volume)} {language === "fa" ? "گیگابایت" : "GB"} (buy:volume:<volume>) — handled in handlers.ts:1208
│  │  │  │  ├─ {index % 2 === 0 ? KEEP_ROW : ""}{new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(days)} {language === "fa" ? "روز" : "days"} (buy:days:<days>) — handled in handlers.ts:2506
│  │  │  │  │  ├─ ❌ لغو / ❌ Cancel (<prefix>:discount:cancel)
│  │  │  │  │  ├─ 🇮🇷 فارسی (language:fa) — handled in handlers.ts:2427
│  │  │  │  │  ├─ 🇬🇧 English (language:en) — handled in handlers.ts:2428
│  │  │  │  │  ├─ ✅ قوانین را می‌پذیرم (terms:accept)
│  │  │  │  │  ├─ {KEEP_ROW}{prevStep(language)} (buy:back) — handled in handlers.ts:1078
│  │  │  │  │  ├─ {quit(language)} (buy:cancel) — handled in handlers.ts:1065
│  │  │  │  │  ├─ {index % 2 === 0 ? KEEP_ROW : ""}{new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(volume)} {language === "fa" ? "گیگابایت" : "GB"} (buy:volume:<volume>) — handled in handlers.ts:1208 ↺
│  │  │  │  │  ├─ {KEEP_ROW}{(language === "fa" ? "✍️ حجم دلخواه" : "✍️ Custom volume")} (buy:volume:custom) — handled in handlers.ts:1185
│  │  │  │  │  ├─ {KEEP_ROW}{servers[i]!.flag} {servers[i]!.name} (buy:server:<id>) — handled in handlers.ts:1160 ↺
│  │  │  │  │  ├─ {second.flag} {second.name} (buy:server:<id>) — handled in handlers.ts:1160 ↺
│  │  │  │  │  ├─ {KEEP_ROW}{(language === "fa" ? "🔙 منوی اصلی" : "🔙 Main menu")} (menu:home) — handled in handlers.ts:1753
│  │  │  │  │  ├─ {KEEP_ROW}💬 پشتیبانی / 💬 Support (menu:support) — handled in handlers.ts:1815 ↺
│  │  │  │  │  ├─ {fa ? «🔙 منوی اصلی» : «🔙 Main menu»} (menu:home) — handled in handlers.ts:1753
│  │  │  │  │  ├─ ❌ لغو / ❌ Cancel (buy:volume:cancel) — handled in handlers.ts:1185
│  │  │  │  │  ├─ {language === "fa" ? «➕ افزایش موجودی» : «➕ Add funds»} (wallet:add) — handled in card-payments.ts:691
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (buy:back) — handled in handlers.ts:1078
│  │  │  │  │  ├─ ❌ لغو / ❌ Cancel (buy:cancel) — handled in handlers.ts:1065
│  │  │  │  │  ├─ {fa ? «🔐 دریافت کانفیگ» : «🔐 Get configuration»} (service:config:<serviceId>) — handled in handlers.ts:2626
│  │  │  │  │  ├─ {fa ? «📱 QR کد» : «📱 QR code»} (service:qr:<serviceId>) — handled in handlers.ts:2626
│  │  │  │  │  ├─ {fa ? «📦 سرویس‌های من» : «📦 My services»} (menu:services) — handled in handlers.ts:1760
│  │  │  │  │  └─ {fa ? «🏠 منوی اصلی» : «🏠 Main menu»} (menu:home) — handled in handlers.ts:1753
│  │  │  │  ├─ {KEEP_ROW}{prevStep(language)} (buy:back) — handled in handlers.ts:1078
│  │  │  │  └─ {quit(language)} (buy:cancel) — handled in handlers.ts:1065
│  │  │  ├─ {KEEP_ROW}{(language === "fa" ? "✍️ حجم دلخواه" : "✍️ Custom volume")} (buy:volume:custom) — handled in handlers.ts:1185
│  │  │  │  ├─ ❌ لغو / ❌ Cancel (buy:volume:cancel) — handled in handlers.ts:1185
│  │  │  │  ├─ {index % 2 === 0 ? KEEP_ROW : ""}{new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(volume)} {language === "fa" ? "گیگابایت" : "GB"} (buy:volume:<volume>) — handled in handlers.ts:1208 ↺
│  │  │  │  ├─ {KEEP_ROW}{prevStep(language)} (buy:back) — handled in handlers.ts:1078
│  │  │  │  └─ {quit(language)} (buy:cancel) — handled in handlers.ts:1065
│  │  │  ├─ {KEEP_ROW}{prevStep(language)} (buy:back) — handled in handlers.ts:1078
│  │  │  └─ {quit(language)} (buy:cancel) — handled in handlers.ts:1065
│  │  ├─ {second.flag} {second.name} (buy:server:<id>) — handled in handlers.ts:1160 ↺
│  │  └─ {KEEP_ROW}{(language === "fa" ? "🔙 منوی اصلی" : "🔙 Main menu")} (menu:home) — handled in handlers.ts:1753
│  ├─ {fa ? «💳 افزایش موجودی» : «💳 Add funds»} (wallet:add) — handled in card-payments.ts:691
│  │  ├─ 💬 پشتیبانی (menu:support) — handled in handlers.ts:1815 ↺
│  │  ├─ ↩️ بازگشت (menu:wallet) — handled in handlers.ts:1766
│  │  ├─ 🏠 منوی اصلی (menu:home) — handled in handlers.ts:1753
│  │  ├─ {cpMoney(v)} (cpay:amt:<v>)
│  │  ├─ {KEEP_ROW}✍️ مبلغ دلخواه (cpay:custom)
│  │  └─ {KEEP_ROW}🔙 بازگشت (cpay:back)
│  ├─ {KEEP_ROW}🎁 دعوت دوستان / 🎁 Invite friends (menu:referrals) — handled in handlers.ts:1791
│  │  └─ {KEEP_ROW}🔙 منوی اصلی (menu:home) — handled in handlers.ts:1753
│  ├─ 📦 سرویس‌های من / 📦 My services (menu:services) — handled in handlers.ts:1760
│  │  ├─ {first.status === "active" ? "🟢" : "🔴"} {first.isTrial ? "🆓 " : ""}{first.code} {first.flag} (service:view:<id>) — handled in handlers.ts:2626
│  │  │  ├─ {fa ? «🔐 دریافت کانفیگ» : «🔐 Get configuration»} (service:config:<serviceId>) — handled in handlers.ts:2626
│  │  │  │  ├─ {fa ? «📱 QR کد» : «📱 QR code»} (service:qr:<serviceId>) — handled in handlers.ts:2626
│  │  │  │  │  ├─ {fa ? «🔐 دریافت کانفیگ» : «🔐 Get configuration»} (service:config:<serviceId>) — handled in handlers.ts:2626 ↺
│  │  │  │  │  ├─ {fa ? «📊 مصرف سرویس» : «📊 Service usage»} (service:usage:<serviceId>) — handled in handlers.ts:2626
│  │  │  │  │  ├─ {canRenew ? «{(fa ? "🔄 تمدید سرویس" : "🔄 Renew service")}» : «{fa ? «↩️ بازگشت» : «↩️ Back»}»} (<servicerenewserviceId>» : «menu:services»})
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:services) — handled in handlers.ts:1760 ↺
│  │  │  │  │  ├─ {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(duration)} {language === "fa" ? "روز" : "days"} (renew:days:<duration>) — handled in handlers.ts:1500
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (renew:back) — handled in handlers.ts:1514
│  │  │  │  │  ├─ ❌ لغو / ❌ Cancel (renew:cancel) — handled in handlers.ts:1504
│  │  │  │  │  ├─ {t.bRenew} (service:renew:<id>) — handled in handlers.ts:2626
│  │  │  │  │  ├─ {t.bBuy} (menu:buy) — handled in handlers.ts:1757 ↺
│  │  │  │  │  ├─ {t.bBack} (service:view:<id>) — handled in handlers.ts:2626 ↺
│  │  │  │  │  ├─ {t.bHome} (menu:home) — handled in handlers.ts:1753
│  │  │  │  │  ├─ {t.bConfig} (service:config:<id>) — handled in handlers.ts:2626
│  │  │  │  │  ├─ {t.bRefresh} (service:refresh:<id>) — handled in handlers.ts:2626
│  │  │  │  │  ├─ {t.bQr} (service:qr:<id>) — handled in handlers.ts:2626
│  │  │  │  │  ├─ {t.bRetry} (service:refresh:<serviceId>) — handled in handlers.ts:2626
│  │  │  │  │  ├─ {t.bSupport} (menu:support) — handled in handlers.ts:1815 ↺
│  │  │  │  │  └─ {t.bBack} (service:view:<serviceId>) — handled in handlers.ts:2626
│  │  │  │  ├─ {fa ? «📊 مصرف سرویس» : «📊 Service usage»} (service:usage:<serviceId>) — handled in handlers.ts:2626
│  │  │  │  │  ├─ {fa ? «🔐 دریافت کانفیگ» : «🔐 Get configuration»} (service:config:<serviceId>) — handled in handlers.ts:2626 ↺
│  │  │  │  │  ├─ {fa ? «📱 QR کد» : «📱 QR code»} (service:qr:<serviceId>) — handled in handlers.ts:2626 ↺
│  │  │  │  │  ├─ {canRenew ? «{(fa ? "🔄 تمدید سرویس" : "🔄 Renew service")}» : «{fa ? «↩️ بازگشت» : «↩️ Back»}»} (<servicerenewserviceId>» : «menu:services»})
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:services) — handled in handlers.ts:1760 ↺
│  │  │  │  │  ├─ {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(duration)} {language === "fa" ? "روز" : "days"} (renew:days:<duration>) — handled in handlers.ts:1500
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (renew:back) — handled in handlers.ts:1514
│  │  │  │  │  ├─ ❌ لغو / ❌ Cancel (renew:cancel) — handled in handlers.ts:1504
│  │  │  │  │  ├─ {t.bRenew} (service:renew:<id>) — handled in handlers.ts:2626
│  │  │  │  │  ├─ {t.bBuy} (menu:buy) — handled in handlers.ts:1757 ↺
│  │  │  │  │  ├─ {t.bBack} (service:view:<id>) — handled in handlers.ts:2626 ↺
│  │  │  │  │  ├─ {t.bHome} (menu:home) — handled in handlers.ts:1753
│  │  │  │  │  ├─ {t.bConfig} (service:config:<id>) — handled in handlers.ts:2626
│  │  │  │  │  ├─ {t.bRefresh} (service:refresh:<id>) — handled in handlers.ts:2626
│  │  │  │  │  ├─ {t.bQr} (service:qr:<id>) — handled in handlers.ts:2626
│  │  │  │  │  ├─ {t.bRetry} (service:refresh:<serviceId>) — handled in handlers.ts:2626
│  │  │  │  │  ├─ {t.bSupport} (menu:support) — handled in handlers.ts:1815 ↺
│  │  │  │  │  └─ {t.bBack} (service:view:<serviceId>) — handled in handlers.ts:2626
│  │  │  │  ├─ {canRenew ? «{(fa ? "🔄 تمدید سرویس" : "🔄 Renew service")}» : «{fa ? «↩️ بازگشت» : «↩️ Back»}»} (<servicerenewserviceId>» : «menu:services»})
│  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:services) — handled in handlers.ts:1760 ↺
│  │  │  │  ├─ {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(duration)} {language === "fa" ? "روز" : "days"} (renew:days:<duration>) — handled in handlers.ts:1500
│  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (renew:back) — handled in handlers.ts:1514
│  │  │  │  ├─ ❌ لغو / ❌ Cancel (renew:cancel) — handled in handlers.ts:1504
│  │  │  │  ├─ {t.bRenew} (service:renew:<id>) — handled in handlers.ts:2626
│  │  │  │  │  ├─ {fa ? «🔐 دریافت کانفیگ» : «🔐 Get configuration»} (service:config:<serviceId>) — handled in handlers.ts:2626 ↺
│  │  │  │  │  ├─ {fa ? «📱 QR کد» : «📱 QR code»} (service:qr:<serviceId>) — handled in handlers.ts:2626 ↺
│  │  │  │  │  ├─ {fa ? «📊 مصرف سرویس» : «📊 Service usage»} (service:usage:<serviceId>) — handled in handlers.ts:2626 ↺
│  │  │  │  │  ├─ {canRenew ? «{(fa ? "🔄 تمدید سرویس" : "🔄 Renew service")}» : «{fa ? «↩️ بازگشت» : «↩️ Back»}»} (<servicerenewserviceId>» : «menu:services»})
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:services) — handled in handlers.ts:1760 ↺
│  │  │  │  │  ├─ {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(duration)} {language === "fa" ? "روز" : "days"} (renew:days:<duration>) — handled in handlers.ts:1500 ↺
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (renew:back) — handled in handlers.ts:1514
│  │  │  │  │  ├─ ❌ لغو / ❌ Cancel (renew:cancel) — handled in handlers.ts:1504
│  │  │  │  │  ├─ {t.bBuy} (menu:buy) — handled in handlers.ts:1757 ↺
│  │  │  │  │  ├─ {t.bBack} (service:view:<id>) — handled in handlers.ts:2626 ↺
│  │  │  │  │  ├─ {t.bHome} (menu:home) — handled in handlers.ts:1753
│  │  │  │  │  ├─ {t.bConfig} (service:config:<id>) — handled in handlers.ts:2626
│  │  │  │  │  ├─ {t.bRefresh} (service:refresh:<id>) — handled in handlers.ts:2626
│  │  │  │  │  ├─ {t.bQr} (service:qr:<id>) — handled in handlers.ts:2626
│  │  │  │  │  ├─ {t.bRetry} (service:refresh:<serviceId>) — handled in handlers.ts:2626
│  │  │  │  │  ├─ {t.bSupport} (menu:support) — handled in handlers.ts:1815 ↺
│  │  │  │  │  └─ {t.bBack} (service:view:<serviceId>) — handled in handlers.ts:2626
│  │  │  │  ├─ {t.bBuy} (menu:buy) — handled in handlers.ts:1757 ↺
│  │  │  │  ├─ {t.bBack} (service:view:<id>) — handled in handlers.ts:2626 ↺
│  │  │  │  ├─ {t.bHome} (menu:home) — handled in handlers.ts:1753
│  │  │  │  ├─ {t.bConfig} (service:config:<id>) — handled in handlers.ts:2626
│  │  │  │  │  ├─ {fa ? «🔐 دریافت کانفیگ» : «🔐 Get configuration»} (service:config:<serviceId>) — handled in handlers.ts:2626 ↺
│  │  │  │  │  ├─ {fa ? «📱 QR کد» : «📱 QR code»} (service:qr:<serviceId>) — handled in handlers.ts:2626 ↺
│  │  │  │  │  ├─ {fa ? «📊 مصرف سرویس» : «📊 Service usage»} (service:usage:<serviceId>) — handled in handlers.ts:2626 ↺
│  │  │  │  │  ├─ {canRenew ? «{(fa ? "🔄 تمدید سرویس" : "🔄 Renew service")}» : «{fa ? «↩️ بازگشت» : «↩️ Back»}»} (<servicerenewserviceId>» : «menu:services»})
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:services) — handled in handlers.ts:1760 ↺
│  │  │  │  │  ├─ {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(duration)} {language === "fa" ? "روز" : "days"} (renew:days:<duration>) — handled in handlers.ts:1500 ↺
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (renew:back) — handled in handlers.ts:1514
│  │  │  │  │  ├─ ❌ لغو / ❌ Cancel (renew:cancel) — handled in handlers.ts:1504
│  │  │  │  │  ├─ {t.bRenew} (service:renew:<id>) — handled in handlers.ts:2626 ↺
│  │  │  │  │  ├─ {t.bBuy} (menu:buy) — handled in handlers.ts:1757 ↺
│  │  │  │  │  ├─ {t.bBack} (service:view:<id>) — handled in handlers.ts:2626 ↺
│  │  │  │  │  ├─ {t.bHome} (menu:home) — handled in handlers.ts:1753
│  │  │  │  │  ├─ {t.bRefresh} (service:refresh:<id>) — handled in handlers.ts:2626
│  │  │  │  │  ├─ {t.bQr} (service:qr:<id>) — handled in handlers.ts:2626
│  │  │  │  │  ├─ {t.bRetry} (service:refresh:<serviceId>) — handled in handlers.ts:2626
│  │  │  │  │  ├─ {t.bSupport} (menu:support) — handled in handlers.ts:1815 ↺
│  │  │  │  │  └─ {t.bBack} (service:view:<serviceId>) — handled in handlers.ts:2626
│  │  │  │  ├─ {t.bRefresh} (service:refresh:<id>) — handled in handlers.ts:2626
│  │  │  │  │  ├─ {fa ? «🔐 دریافت کانفیگ» : «🔐 Get configuration»} (service:config:<serviceId>) — handled in handlers.ts:2626 ↺
│  │  │  │  │  ├─ {fa ? «📱 QR کد» : «📱 QR code»} (service:qr:<serviceId>) — handled in handlers.ts:2626 ↺
│  │  │  │  │  ├─ {fa ? «📊 مصرف سرویس» : «📊 Service usage»} (service:usage:<serviceId>) — handled in handlers.ts:2626 ↺
│  │  │  │  │  ├─ {canRenew ? «{(fa ? "🔄 تمدید سرویس" : "🔄 Renew service")}» : «{fa ? «↩️ بازگشت» : «↩️ Back»}»} (<servicerenewserviceId>» : «menu:services»})
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:services) — handled in handlers.ts:1760 ↺
│  │  │  │  │  ├─ {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(duration)} {language === "fa" ? "روز" : "days"} (renew:days:<duration>) — handled in handlers.ts:1500 ↺
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (renew:back) — handled in handlers.ts:1514
│  │  │  │  │  ├─ ❌ لغو / ❌ Cancel (renew:cancel) — handled in handlers.ts:1504
│  │  │  │  │  ├─ {t.bRenew} (service:renew:<id>) — handled in handlers.ts:2626 ↺
│  │  │  │  │  ├─ {t.bBuy} (menu:buy) — handled in handlers.ts:1757 ↺
│  │  │  │  │  ├─ {t.bBack} (service:view:<id>) — handled in handlers.ts:2626 ↺
│  │  │  │  │  ├─ {t.bHome} (menu:home) — handled in handlers.ts:1753
│  │  │  │  │  ├─ {t.bConfig} (service:config:<id>) — handled in handlers.ts:2626 ↺
│  │  │  │  │  ├─ {t.bQr} (service:qr:<id>) — handled in handlers.ts:2626
│  │  │  │  │  ├─ {t.bRetry} (service:refresh:<serviceId>) — handled in handlers.ts:2626
│  │  │  │  │  ├─ {t.bSupport} (menu:support) — handled in handlers.ts:1815 ↺
│  │  │  │  │  └─ {t.bBack} (service:view:<serviceId>) — handled in handlers.ts:2626
│  │  │  │  ├─ {t.bQr} (service:qr:<id>) — handled in handlers.ts:2626
│  │  │  │  │  ├─ {fa ? «🔐 دریافت کانفیگ» : «🔐 Get configuration»} (service:config:<serviceId>) — handled in handlers.ts:2626 ↺
│  │  │  │  │  ├─ {fa ? «📱 QR کد» : «📱 QR code»} (service:qr:<serviceId>) — handled in handlers.ts:2626 ↺
│  │  │  │  │  ├─ {fa ? «📊 مصرف سرویس» : «📊 Service usage»} (service:usage:<serviceId>) — handled in handlers.ts:2626 ↺
│  │  │  │  │  ├─ {canRenew ? «{(fa ? "🔄 تمدید سرویس" : "🔄 Renew service")}» : «{fa ? «↩️ بازگشت» : «↩️ Back»}»} (<servicerenewserviceId>» : «menu:services»})
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:services) — handled in handlers.ts:1760 ↺
│  │  │  │  │  ├─ {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(duration)} {language === "fa" ? "روز" : "days"} (renew:days:<duration>) — handled in handlers.ts:1500 ↺
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (renew:back) — handled in handlers.ts:1514
│  │  │  │  │  ├─ ❌ لغو / ❌ Cancel (renew:cancel) — handled in handlers.ts:1504
│  │  │  │  │  ├─ {t.bRenew} (service:renew:<id>) — handled in handlers.ts:2626 ↺
│  │  │  │  │  ├─ {t.bBuy} (menu:buy) — handled in handlers.ts:1757 ↺
│  │  │  │  │  ├─ {t.bBack} (service:view:<id>) — handled in handlers.ts:2626 ↺
│  │  │  │  │  ├─ {t.bHome} (menu:home) — handled in handlers.ts:1753
│  │  │  │  │  ├─ {t.bConfig} (service:config:<id>) — handled in handlers.ts:2626 ↺
│  │  │  │  │  ├─ {t.bRefresh} (service:refresh:<id>) — handled in handlers.ts:2626 ↺
│  │  │  │  │  ├─ {t.bRetry} (service:refresh:<serviceId>) — handled in handlers.ts:2626
│  │  │  │  │  ├─ {t.bSupport} (menu:support) — handled in handlers.ts:1815 ↺
│  │  │  │  │  └─ {t.bBack} (service:view:<serviceId>) — handled in handlers.ts:2626
│  │  │  │  ├─ {t.bRetry} (service:refresh:<serviceId>) — handled in handlers.ts:2626
│  │  │  │  │  ├─ {fa ? «🔐 دریافت کانفیگ» : «🔐 Get configuration»} (service:config:<serviceId>) — handled in handlers.ts:2626 ↺
│  │  │  │  │  ├─ {fa ? «📱 QR کد» : «📱 QR code»} (service:qr:<serviceId>) — handled in handlers.ts:2626 ↺
│  │  │  │  │  ├─ {fa ? «📊 مصرف سرویس» : «📊 Service usage»} (service:usage:<serviceId>) — handled in handlers.ts:2626 ↺
│  │  │  │  │  ├─ {canRenew ? «{(fa ? "🔄 تمدید سرویس" : "🔄 Renew service")}» : «{fa ? «↩️ بازگشت» : «↩️ Back»}»} (<servicerenewserviceId>» : «menu:services»})
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:services) — handled in handlers.ts:1760 ↺
│  │  │  │  │  ├─ {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(duration)} {language === "fa" ? "روز" : "days"} (renew:days:<duration>) — handled in handlers.ts:1500 ↺
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (renew:back) — handled in handlers.ts:1514
│  │  │  │  │  ├─ ❌ لغو / ❌ Cancel (renew:cancel) — handled in handlers.ts:1504
│  │  │  │  │  ├─ {t.bRenew} (service:renew:<id>) — handled in handlers.ts:2626 ↺
│  │  │  │  │  ├─ {t.bBuy} (menu:buy) — handled in handlers.ts:1757 ↺
│  │  │  │  │  ├─ {t.bBack} (service:view:<id>) — handled in handlers.ts:2626 ↺
│  │  │  │  │  ├─ {t.bHome} (menu:home) — handled in handlers.ts:1753
│  │  │  │  │  ├─ {t.bConfig} (service:config:<id>) — handled in handlers.ts:2626 ↺
│  │  │  │  │  ├─ {t.bRefresh} (service:refresh:<id>) — handled in handlers.ts:2626 ↺
│  │  │  │  │  ├─ {t.bQr} (service:qr:<id>) — handled in handlers.ts:2626 ↺
│  │  │  │  │  ├─ {t.bSupport} (menu:support) — handled in handlers.ts:1815 ↺
│  │  │  │  │  └─ {t.bBack} (service:view:<serviceId>) — handled in handlers.ts:2626
│  │  │  │  ├─ {t.bSupport} (menu:support) — handled in handlers.ts:1815 ↺
│  │  │  │  └─ {t.bBack} (service:view:<serviceId>) — handled in handlers.ts:2626
│  │  │  ├─ {fa ? «📱 QR کد» : «📱 QR code»} (service:qr:<serviceId>) — handled in handlers.ts:2626 ↺
│  │  │  ├─ {fa ? «📊 مصرف سرویس» : «📊 Service usage»} (service:usage:<serviceId>) — handled in handlers.ts:2626 ↺
│  │  │  ├─ {canRenew ? «{(fa ? "🔄 تمدید سرویس" : "🔄 Renew service")}» : «{fa ? «↩️ بازگشت» : «↩️ Back»}»} (<servicerenewserviceId>» : «menu:services»})
│  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:services) — handled in handlers.ts:1760 ↺
│  │  │  ├─ {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(duration)} {language === "fa" ? "روز" : "days"} (renew:days:<duration>) — handled in handlers.ts:1500 ↺
│  │  │  ├─ ↩️ بازگشت / ↩️ Back (renew:back) — handled in handlers.ts:1514
│  │  │  ├─ ❌ لغو / ❌ Cancel (renew:cancel) — handled in handlers.ts:1504
│  │  │  ├─ {t.bRenew} (service:renew:<id>) — handled in handlers.ts:2626 ↺
│  │  │  ├─ {t.bBuy} (menu:buy) — handled in handlers.ts:1757 ↺
│  │  │  ├─ {t.bHome} (menu:home) — handled in handlers.ts:1753
│  │  │  ├─ {t.bConfig} (service:config:<id>) — handled in handlers.ts:2626 ↺
│  │  │  ├─ {t.bRefresh} (service:refresh:<id>) — handled in handlers.ts:2626 ↺
│  │  │  ├─ {t.bQr} (service:qr:<id>) — handled in handlers.ts:2626 ↺
│  │  │  ├─ {t.bRetry} (service:refresh:<serviceId>) — handled in handlers.ts:2626 ↺
│  │  │  ├─ {t.bSupport} (menu:support) — handled in handlers.ts:1815 ↺
│  │  │  └─ {t.bBack} (service:view:<serviceId>) — handled in handlers.ts:2626
│  │  ├─ {second.status === "active" ? "🟢" : "🔴"} {second.isTrial ? "🆓 " : ""}{second.code} {second.flag} (service:view:<id>) — handled in handlers.ts:2626 ↺
│  │  ├─ {KEEP_ROW}🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1757 ↺
│  │  ├─ 📱 راهنمای اتصال / 📲 Connection guide (menu:guide) — handled in handlers.ts:1809
│  │  │  ├─ {KEEP_ROW}{(fa ? "📥 دانلود برنامه‌ها" : "📥 Download apps")} (menu:apps) — handled in handlers.ts:1812
│  │  │  │  └─ {language === "fa" ? «🔙 بازگشت» : «↩️ بازگشت / ↩️ Back»} (menu:guide) — handled in handlers.ts:1809 ↺
│  │  │  ├─ 📦 سرویس‌های من / 📦 My services (menu:services) — handled in handlers.ts:1760 ↺
│  │  │  ├─ {KEEP_ROW}💬 پشتیبانی / 💬 Support (menu:support) — handled in handlers.ts:1815 ↺
│  │  │  └─ {KEEP_ROW}{(fa ? "🔙 منوی اصلی" : "🔙 Main menu")} (menu:home) — handled in handlers.ts:1753
│  │  ├─ {KEEP_ROW}{(language === "fa" ? "🔙 منوی اصلی" : "🔙 Main menu")} (menu:home) — handled in handlers.ts:1753
│  │  ├─ 🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1757 ↺
│  │  └─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1753
│  └─ {KEEP_ROW}{(fa ? "🔙 منوی اصلی" : "🔙 Main menu")} (menu:home) — handled in handlers.ts:1753
├─ 💬 پشتیبانی / 💬 Support (menu:support) — handled in handlers.ts:1815 ↺
├─ 🎁 دعوت دوستان / 🎁 Invite friends (menu:referrals) — handled in handlers.ts:1791 ↺
├─ 📱 راهنمای اتصال / 📲 Connection guide (menu:guide) — handled in handlers.ts:1809 ↺
├─ 💳 کیف پول / 💳 Wallet (menu:wallet) — handled in handlers.ts:1766
│  ├─ {KEEP_ROW}{(fa ? "➕ افزایش موجودی" : "➕ Add funds")} (wallet:add) — handled in card-payments.ts:691 ↺
│  ├─ {fa ? «📜 تاریخچه تراکنش‌ها» : «📜 Transaction history»} (wallet:transactions) — handled in handlers.ts:2523
│  ├─ {KEEP_ROW}🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1757 ↺
│  └─ {fa ? «🔙 منوی اصلی» : «🔙 Main menu»} (menu:home) — handled in handlers.ts:1753
├─ 🧪 تست رایگان / 🆓 Free trial (menu:menuTrial) — handled in handlers.ts:2499
│  ├─ 🇮🇷 فارسی (language:fa) — handled in handlers.ts:2427
│  ├─ 🇬🇧 English (language:en) — handled in handlers.ts:2428
│  ├─ ✅ قوانین را می‌پذیرم (terms:accept)
│  ├─ {KEEP_ROW}💬 پشتیبانی / 💬 Support (menu:support) — handled in handlers.ts:1815 ↺
│  ├─ {fa ? «🔙 منوی اصلی» : «🔙 Main menu»} (menu:home) — handled in handlers.ts:1753
│  ├─ {KEEP_ROW}{servers[i]!.flag} {servers[i]!.name} (buy:server:<id>) — handled in handlers.ts:1160 ↺
│  ├─ {second.flag} {second.name} (buy:server:<id>) — handled in handlers.ts:1160 ↺
│  ├─ {KEEP_ROW}{(language === "fa" ? "🔙 منوی اصلی" : "🔙 Main menu")} (menu:home) — handled in handlers.ts:1753
│  ├─ {first.status === "active" ? "🟢" : "🔴"} {first.isTrial ? "🆓 " : ""}{first.code} {first.flag} (service:view:<id>) — handled in handlers.ts:2626 ↺
│  ├─ {second.status === "active" ? "🟢" : "🔴"} {second.isTrial ? "🆓 " : ""}{second.code} {second.flag} (service:view:<id>) — handled in handlers.ts:2626 ↺
│  ├─ {KEEP_ROW}🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1757 ↺
│  ├─ 📱 راهنمای اتصال / 📲 Connection guide (menu:guide) — handled in handlers.ts:1809 ↺
│  ├─ 🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1757 ↺
│  ├─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1753
│  ├─ ✅ تایید و دریافت / ✅ Confirm and claim (trial:confirm)
│  ├─ ❌ انصراف / ❌ Cancel (trial:cancel) — handled in admin.ts:6492
│  ├─ {KEEP_ROW}{(fa ? "➕ افزایش موجودی" : "➕ Add funds")} (wallet:add) — handled in card-payments.ts:691 ↺
│  ├─ {fa ? «📜 تاریخچه تراکنش‌ها» : «📜 Transaction history»} (wallet:transactions) — handled in handlers.ts:2523 ↺
│  ├─ {fa ? «💳 افزایش موجودی» : «💳 Add funds»} (wallet:add) — handled in card-payments.ts:691 ↺
│  ├─ {KEEP_ROW}🎁 دعوت دوستان / 🎁 Invite friends (menu:referrals) — handled in handlers.ts:1791 ↺
│  ├─ 📦 سرویس‌های من / 📦 My services (menu:services) — handled in handlers.ts:1760 ↺
│  ├─ {KEEP_ROW}{(fa ? "🔙 منوی اصلی" : "🔙 Main menu")} (menu:home) — handled in handlers.ts:1753
│  ├─ {KEEP_ROW}🔙 منوی اصلی (menu:home) — handled in handlers.ts:1753
│  ├─ {KEEP_ROW}{(fa ? "📥 دانلود برنامه‌ها" : "📥 Download apps")} (menu:apps) — handled in handlers.ts:1812 ↺
│  ├─ {language === "fa" ? «🔙 بازگشت» : «↩️ بازگشت / ↩️ Back»} (menu:guide) — handled in handlers.ts:1809 ↺
│  ├─ {KEEP_ROW}{L(language, "🔙 منوی اصلی", "🔙 Main menu")} (menu:home) — handled in handlers.ts:1753
│  ├─ {fa ? «🔌 مشکل اتصال» : «🔌 Connection»} (support:subject:connection) — handled in handlers.ts:2487 ↺
│  ├─ {fa ? «📦 مشکل سرویس» : «📦 Service»} (support:subject:service) — handled in handlers.ts:2487 ↺
│  ├─ {fa ? «💳 مشکل پرداخت» : «💳 Payment»} (support:subject:payment) — handled in handlers.ts:2487 ↺
│  ├─ {fa ? «🛒 مشکل خرید» : «🛒 Purchase»} (support:subject:purchase) — handled in handlers.ts:2487 ↺
│  ├─ {fa ? «❓ سایر موارد» : «❓ Other»} (support:subject:other) — handled in handlers.ts:2487 ↺
│  ├─ {(fa ? "📋 درخواست‌های من" : "📋 My requests")}{(activeTickets > 0 ? ` (${new Intl.NumberFormat(fa ? "fa-IR" : "en-US").format(activeTickets)})` : "")} (menu:tickets) — handled in handlers.ts:1840 ↺
│  ├─ {fa ? «↩️ بازگشت» : «↩️ Back»} (menu:home) — handled in handlers.ts:1753
│  ├─ {fa ? «🏠 منوی اصلی» : «🏠 Main menu»} (menu:home) — handled in handlers.ts:1753
│  ├─ {supportStatus(ticket.status, language)[0]} {supportType(ticket.subject, language).slice(0, 40)} · {relativeTime(ticket.createdAt, language)} (ticket:view:<id>) — handled in handlers.ts:2492 ↺
│  ├─ {L(language, "💬 ثبت درخواست", "💬 Submit a request")} (menu:support) — handled in handlers.ts:1815 ↺
│  ├─ {L(language, "◀️ قبلی", "◀️ Previous")} (ticket:list:<1>) — handled in handlers.ts:2492 ↺
│  ├─ {L(language, "بعدی ▶️", "Next ▶️")} (ticket:list:<1>) — handled in handlers.ts:2492 ↺
│  ├─ {L(language, "🏠 منوی اصلی", "🏠 Main menu")} (menu:home) — handled in handlers.ts:1753
│  ├─ {fa ? «🌐 تغییر زبان» : «🌐 Change language»} (settings:language) — handled in handlers.ts:2556
│  │  ├─ 🇮🇷 فارسی (language:fa) — handled in handlers.ts:2427 ↺
│  │  ├─ 🇬🇧 English (language:en) — handled in handlers.ts:2428 ↺
│  │  └─ ↩️ بازگشت / ↩️ Back (menu:settings) — handled in handlers.ts:1849
│  ├─ {fa ? «🔔 اعلان سرویس» : «🔔 Service alerts»} (settings:toggle:service) — handled in handlers.ts:2561
│  │  ├─ {fa ? «🌐 تغییر زبان» : «🌐 Change language»} (settings:language) — handled in handlers.ts:2556 ↺
│  │  ├─ {fa ? «💳 اعلان پرداخت» : «💳 Payment alerts»} (settings:toggle:payment) — handled in handlers.ts:2561
│  │  │  ├─ {fa ? «🌐 تغییر زبان» : «🌐 Change language»} (settings:language) — handled in handlers.ts:2556 ↺
│  │  │  ├─ {fa ? «🔔 اعلان سرویس» : «🔔 Service alerts»} (settings:toggle:service) — handled in handlers.ts:2561 ↺
│  │  │  ├─ {fa ? «📅 اعلان انقضا» : «📅 Expiry alerts»} (settings:toggle:expiry) — handled in handlers.ts:2561
│  │  │  │  ├─ {fa ? «🌐 تغییر زبان» : «🌐 Change language»} (settings:language) — handled in handlers.ts:2556 ↺
│  │  │  │  ├─ {fa ? «🔔 اعلان سرویس» : «🔔 Service alerts»} (settings:toggle:service) — handled in handlers.ts:2561 ↺
│  │  │  │  ├─ {fa ? «💳 اعلان پرداخت» : «💳 Payment alerts»} (settings:toggle:payment) — handled in handlers.ts:2561 ↺
│  │  │  │  └─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1753
│  │  │  └─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1753
│  │  ├─ {fa ? «📅 اعلان انقضا» : «📅 Expiry alerts»} (settings:toggle:expiry) — handled in handlers.ts:2561 ↺
│  │  └─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1753
│  ├─ {fa ? «💳 اعلان پرداخت» : «💳 Payment alerts»} (settings:toggle:payment) — handled in handlers.ts:2561 ↺
│  └─ {fa ? «📅 اعلان انقضا» : «📅 Expiry alerts»} (settings:toggle:expiry) — handled in handlers.ts:2561 ↺
├─ 📦 سرویس‌های من / 📦 My services (menu:services) — handled in handlers.ts:1760 ↺
└─ 🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1757 ↺
```

## 2. Navigation Tree — Admin Side

Admin entry: `/admin` command or the admin button (only for IDs in `adminTelegramIds()`, including 8461877328). Root keyboard = `adminMenuKeyboard()` in admin.ts. The admin router `route()` switches on the second callback segment (`admin:<a>:<b>:<c>`), so every `admin:<a>:…` button is handled by that `case`.

```
⚙️ Admin Panel (adminMenuKeyboard)
├─ 🔍 جست‌وجو (admin:search) — handled in admin.ts:6477
│  ├─ 👥 کاربر (admin:usearch) — handled in admin.ts:6519
│  ├─ 📦 سرویس / سفارش (admin:ssearch) — handled in admin.ts:6780
│  └─ ↩️ بازگشت (admin:home) — handled in admin.ts:6474
├─ 👤 کاربران (admin:users) — handled in admin.ts:6516
│  ├─ 🔎 جستجوی کاربر (admin:usearch) — handled in admin.ts:6519 ↺
│  ├─ 🟢 کاربران فعال (admin:ul:active:0) — handled in admin.ts:6522
│  │  ├─ {userItemLabel(`${u.firstName}${u.lastName ? " " + u.lastName : ""}`)} (admin:u:<id>) — handled in admin.ts:6525
│  │  │  ├─ 📦 سرویس‌ها (admin:us:<id>:0) — handled in admin.ts:6531
│  │  │  │  ├─ {serviceItemLabel(s.publicId)} (admin:s:<id>) — handled in admin.ts:6787
│  │  │  │  └─ ↩️ بازگشت (admin:u:<id>) — handled in admin.ts:6525 ↺
│  │  │  ├─ 👛 کیف پول (admin:uw:<id>) — handled in admin.ts:6534
│  │  │  │  ├─ ➕ افزایش موجودی (admin:wadd:<id>:+) — handled in admin.ts:6685
│  │  │  │  ├─ ➖ کاهش موجودی (admin:wadd:<id>:-) — handled in admin.ts:6685
│  │  │  │  ├─ 🧾 تاریخچه (admin:ut:<id>:0) — handled in admin.ts:6537
│  │  │  │  └─ ↩️ بازگشت (admin:u:<id>) — handled in admin.ts:6525 ↺
│  │  │  ├─ 🧾 تراکنش‌ها (admin:ut:<id>:0) — handled in admin.ts:6537
│  │  │  │  ├─ 👤 پروفایل کاربر (admin:u:<profileOf>) — handled in admin.ts:6525
│  │  │  │  └─ {txRowLabel(t)} (admin:tx:<id>) — handled in admin.ts:7513
│  │  │  ├─ 🎁 دعوت‌ها (admin:ur:<id>:0) — handled in admin.ts:6551
│  │  │  │  ├─ {userItemLabel(nm.get(x.referred_user_id) ?? "#" + x.referred_user_id)} (admin:u:<referred_user_id>) — handled in admin.ts:6525
│  │  │  │  └─ ↩️ بازگشت (admin:u:<id>) — handled in admin.ts:6525 ↺
│  │  │  ├─ ⚙️ عملیات کاربر (admin:ua:<id>) — handled in admin.ts:6528
│  │  │  │  ├─ ✏️ ویرایش زبان (admin:ulang:<id>) — handled in admin.ts:6554
│  │  │  │  ├─ ✉️ ارسال پیام (admin:um:<id>) — handled in admin.ts:6575
│  │  │  │  ├─ 🔓 رفع مسدودی (admin:uub:<id>) — handled in admin.ts:6590
│  │  │  │  ├─ 🚫 مسدود کردن (admin:ub:<id>) — handled in admin.ts:6589
│  │  │  │  └─ ↩️ بازگشت (admin:u:<id>) — handled in admin.ts:6525 ↺
│  │  │  └─ ↩️ بازگشت (admin:users) — handled in admin.ts:6516 ↺
│  │  └─ ↩️ بازگشت (admin:users) — handled in admin.ts:6516 ↺
│  ├─ ⚪ کاربران مسدود (admin:ul:blocked:0) — handled in admin.ts:6522
│  │  ├─ {userItemLabel(`${u.firstName}${u.lastName ? " " + u.lastName : ""}`)} (admin:u:<id>) — handled in admin.ts:6525 ↺
│  │  └─ ↩️ بازگشت (admin:users) — handled in admin.ts:6516 ↺
│  ├─ 🆕 کاربران جدید (admin:ul:new:0) — handled in admin.ts:6522
│  │  ├─ {userItemLabel(`${u.firstName}${u.lastName ? " " + u.lastName : ""}`)} (admin:u:<id>) — handled in admin.ts:6525 ↺
│  │  └─ ↩️ بازگشت (admin:users) — handled in admin.ts:6516 ↺
│  └─ ↩️ بازگشت (admin:home) — handled in admin.ts:6474
├─ 📦 سرویس‌ها (admin:svcs) — handled in admin.ts:6777
│  ├─ 🔎 جستجوی سرویس (admin:ssearch) — handled in admin.ts:6780 ↺
│  ├─ 🟢 فعال (admin:sl:active:0) — handled in admin.ts:6783
│  │  └─ {serviceItemLabel(s.publicId)} (admin:s:<id>) — handled in admin.ts:6787
│  │     ├─ 👤 اطلاعات کاربر (admin:su:<id>) — handled in admin.ts:6790
│  │     │  ├─ 📦 سرویس‌ها (admin:us:<id>:0) — handled in admin.ts:6531 ↺
│  │     │  ├─ 👛 کیف پول (admin:uw:<id>) — handled in admin.ts:6534 ↺
│  │     │  ├─ 🧾 تراکنش‌ها (admin:ut:<id>:0) — handled in admin.ts:6537 ↺
│  │     │  ├─ 🎁 دعوت‌ها (admin:ur:<id>:0) — handled in admin.ts:6551 ↺
│  │     │  ├─ ⚙️ عملیات کاربر (admin:ua:<id>) — handled in admin.ts:6528 ↺
│  │     │  └─ ↩️ بازگشت (admin:users) — handled in admin.ts:6516 ↺
│  │     ├─ 📶 مصرف (admin:susage:<id>) — handled in admin.ts:6805
│  │     │  ├─ 🩺 سلامت سرور (admin:xtest:<serverId>) — handled in admin.ts:7220
│  │     │  ├─ 🔄 تلاش مجدد (admin:<a>:<b>) — handled in admin-permissions.ts:120
│  │     │  ├─ ↩️ بازگشت (admin:s:<b>) — handled in admin.ts:6787
│  │     │  └─ {a === "ssync" ? «🔄 بروزرسانی» : «🔄 بروزرسانی»} (admin:<a>:<b>) — handled in admin-permissions.ts:120
│  │     ├─ 🔗 وضعیت 3X-UI (admin:s3x:<id>) — handled in admin.ts:6807
│  │     │  ├─ 🩺 سلامت سرور (admin:xtest:<serverId>) — handled in admin.ts:7220
│  │     │  ├─ 🔄 تلاش مجدد (admin:<a>:<b>) — handled in admin-permissions.ts:120
│  │     │  ├─ ↩️ بازگشت (admin:s:<b>) — handled in admin.ts:6787
│  │     │  └─ {a === "ssync" ? «🔄 بروزرسانی» : «🔄 بروزرسانی»} (admin:<a>:<b>) — handled in admin-permissions.ts:120
│  │     ├─ 🔄 همگام‌سازی (admin:ssync:<id>) — handled in admin.ts:6806
│  │     │  ├─ 🩺 سلامت سرور (admin:xtest:<serverId>) — handled in admin.ts:7220
│  │     │  ├─ 🔄 تلاش مجدد (admin:<a>:<b>) — handled in admin-permissions.ts:120
│  │     │  ├─ ↩️ بازگشت (admin:s:<b>) — handled in admin.ts:6787
│  │     │  └─ {a === "ssync" ? «🔄 بروزرسانی» : «🔄 بروزرسانی»} (admin:<a>:<b>) — handled in admin-permissions.ts:120
│  │     ├─ 🔗 ارسال دوباره لینک اشتراک (admin:sresend:<id>) — handled in admin.ts:7349
│  │     │  ├─ {KEEP_ROW}↩️ بازگشت (admin:s:<id>) — handled in admin.ts:6787 ↺
│  │     │  ├─ {KEEP_ROW}⏸ توقف سرویس (admin:sstop:<id>) — handled in admin.ts:6985
│  │     │  ├─ ♻️ تمدید سرویس (admin:sren:<id>) — handled in admin.ts:6874
│  │     │  ├─ {KEEP_ROW}🗑 حذف سرویس (admin:sdel:<id>) — handled in admin.ts:6986
│  │     │  └─ ↩️ بازگشت (admin:s:<id>) — handled in admin.ts:6787 ↺
│  │     ├─ ⚙️ عملیات سرویس (admin:sact:<id>) — handled in admin.ts:6797
│  │     │  ├─ {KEEP_ROW}↩️ بازگشت (admin:s:<id>) — handled in admin.ts:6787 ↺
│  │     │  ├─ {KEEP_ROW}⏸ توقف سرویس (admin:sstop:<id>) — handled in admin.ts:6985
│  │     │  ├─ ♻️ تمدید سرویس (admin:sren:<id>) — handled in admin.ts:6874
│  │     │  ├─ {KEEP_ROW}🗑 حذف سرویس (admin:sdel:<id>) — handled in admin.ts:6986
│  │     │  └─ ↩️ بازگشت (admin:s:<id>) — handled in admin.ts:6787 ↺
│  │     └─ ↩️ بازگشت (admin:svcs) — handled in admin.ts:6777 ↺
│  ├─ ⌛ منقضی (admin:sl:expired:0) — handled in admin.ts:6783
│  │  └─ {serviceItemLabel(s.publicId)} (admin:s:<id>) — handled in admin.ts:6787 ↺
│  ├─ 🟡 در حال پردازش (admin:sl:provisioning:0) — handled in admin.ts:6783
│  │  └─ {serviceItemLabel(s.publicId)} (admin:s:<id>) — handled in admin.ts:6787 ↺
│  └─ ↩️ بازگشت (admin:home) — handled in admin.ts:6474
├─ 🛒 سفارش‌ها (admin:ord) — handled in admin.ts:7520
│  ├─ 📋 همه سفارش‌ها (admin:ol:all:0) — handled in admin.ts:7523
│  │  ├─ {orderItemLabel(s.publicId, s.status)} (admin:o:<id>) — handled in admin.ts:7526
│  │  │  ├─ 📦 جزئیات سرویس (admin:s:<id>) — handled in admin.ts:6787 ↺
│  │  │  ├─ ↩️ لغو و بازگشت وجه (admin:ocan:<id>) — handled in admin.ts:7529
│  │  │  └─ ↩️ بازگشت (admin:ord) — handled in admin.ts:7520 ↺
│  │  └─ ↩️ بازگشت (admin:ord) — handled in admin.ts:7520 ↺
│  ├─ 💵 پرداخت‌شده (admin:ol:paid:0) — handled in admin.ts:7523
│  │  ├─ {orderItemLabel(s.publicId, s.status)} (admin:o:<id>) — handled in admin.ts:7526 ↺
│  │  └─ ↩️ بازگشت (admin:ord) — handled in admin.ts:7520 ↺
│  ├─ 🟡 در حال پردازش (admin:ol:provisioning:0) — handled in admin.ts:7523
│  │  ├─ {orderItemLabel(s.publicId, s.status)} (admin:o:<id>) — handled in admin.ts:7526 ↺
│  │  └─ ↩️ بازگشت (admin:ord) — handled in admin.ts:7520 ↺
│  ├─ 🔴 ناموفق (admin:ol:failed:0) — handled in admin.ts:7523
│  │  ├─ {orderItemLabel(s.publicId, s.status)} (admin:o:<id>) — handled in admin.ts:7526 ↺
│  │  └─ ↩️ بازگشت (admin:ord) — handled in admin.ts:7520 ↺
│  └─ ↩️ بازگشت (admin:home) — handled in admin.ts:6474
├─ 💰 مالی (admin:fin) — handled in admin.ts:7448
│  ├─ {KEEP_ROW}💳 پرداخت‌ها (admin:fpay:0) — handled in admin.ts:7506
│  │  ├─ {KEEP_ROW}🟡 در انتظار (admin:fpay:pending:0) — handled in admin.ts:7506
│  │  │  ├─ ✅ تأییدشده (admin:fpay:approved:0) — handled in admin.ts:7506
│  │  │  │  ├─ {KEEP_ROW}🟡 در انتظار (admin:fpay:pending:0) — handled in admin.ts:7506 ↺
│  │  │  │  ├─ {KEEP_ROW}🔴 ردشده (admin:fpay:rejected:0) — handled in admin.ts:7506
│  │  │  │  ├─ همه (admin:fpay:0) — handled in admin.ts:7506 ↺
│  │  │  │  ├─ {KEEP_ROW}{paymentListLabel(p.status, p.public_id)} (admin:pay:<id>) — handled in admin-permissions.ts:120
│  │  │  │  └─ ↩️ بازگشت (admin:fin) — handled in admin.ts:7448 ↺
│  │  │  ├─ {KEEP_ROW}🔴 ردشده (admin:fpay:rejected:0) — handled in admin.ts:7506
│  │  │  │  ├─ {KEEP_ROW}🟡 در انتظار (admin:fpay:pending:0) — handled in admin.ts:7506 ↺
│  │  │  │  ├─ ✅ تأییدشده (admin:fpay:approved:0) — handled in admin.ts:7506 ↺
│  │  │  │  ├─ همه (admin:fpay:0) — handled in admin.ts:7506 ↺
│  │  │  │  ├─ {KEEP_ROW}{paymentListLabel(p.status, p.public_id)} (admin:pay:<id>) — handled in admin-permissions.ts:120
│  │  │  │  └─ ↩️ بازگشت (admin:fin) — handled in admin.ts:7448 ↺
│  │  │  ├─ همه (admin:fpay:0) — handled in admin.ts:7506 ↺
│  │  │  ├─ {KEEP_ROW}{paymentListLabel(p.status, p.public_id)} (admin:pay:<id>) — handled in admin-permissions.ts:120
│  │  │  └─ ↩️ بازگشت (admin:fin) — handled in admin.ts:7448 ↺
│  │  ├─ ✅ تأییدشده (admin:fpay:approved:0) — handled in admin.ts:7506 ↺
│  │  ├─ {KEEP_ROW}🔴 ردشده (admin:fpay:rejected:0) — handled in admin.ts:7506 ↺
│  │  ├─ {KEEP_ROW}{paymentListLabel(p.status, p.public_id)} (admin:pay:<id>) — handled in admin-permissions.ts:120 ↺
│  │  └─ ↩️ بازگشت (admin:fin) — handled in admin.ts:7448 ↺
│  ├─ 🧾 تراکنش‌ها (admin:ftx:0) — handled in admin.ts:7493
│  │  ├─ 👤 پروفایل کاربر (admin:u:<profileOf>) — handled in admin.ts:6525
│  │  │  ├─ 📦 سرویس‌ها (admin:us:<id>:0) — handled in admin.ts:6531 ↺
│  │  │  ├─ 👛 کیف پول (admin:uw:<id>) — handled in admin.ts:6534 ↺
│  │  │  ├─ 🧾 تراکنش‌ها (admin:ut:<id>:0) — handled in admin.ts:6537 ↺
│  │  │  ├─ 🎁 دعوت‌ها (admin:ur:<id>:0) — handled in admin.ts:6551 ↺
│  │  │  ├─ ⚙️ عملیات کاربر (admin:ua:<id>) — handled in admin.ts:6528 ↺
│  │  │  └─ ↩️ بازگشت (admin:users) — handled in admin.ts:6516 ↺
│  │  └─ {txRowLabel(t)} (admin:tx:<id>) — handled in admin.ts:7513
│  │     ├─ 👤 اطلاعات کاربر (admin:u:<userId>) — handled in admin.ts:6525
│  │     │  ├─ 📦 سرویس‌ها (admin:us:<id>:0) — handled in admin.ts:6531 ↺
│  │     │  ├─ 👛 کیف پول (admin:uw:<id>) — handled in admin.ts:6534 ↺
│  │     │  ├─ 🧾 تراکنش‌ها (admin:ut:<id>:0) — handled in admin.ts:6537 ↺
│  │     │  ├─ 🎁 دعوت‌ها (admin:ur:<id>:0) — handled in admin.ts:6551 ↺
│  │     │  ├─ ⚙️ عملیات کاربر (admin:ua:<id>) — handled in admin.ts:6528 ↺
│  │     │  └─ ↩️ بازگشت (admin:users) — handled in admin.ts:6516 ↺
│  │     └─ ↩️ بازگشت (admin:ftx:0) — handled in admin.ts:7493 ↺
│  ├─ {KEEP_ROW}👛 کیف پول (admin:fw) — handled in admin.ts:7510
│  │  └─ ↩️ بازگشت (admin:fin) — handled in admin.ts:7448 ↺
│  ├─ ↩️ بازگشت وجه (admin:fref:0) — handled in admin.ts:7503
│  ├─ {KEEP_ROW}📈 گزارش مالی (admin:rep) — handled in admin-permissions.ts:120
│  └─ ⚙️ تنظیمات کارت (admin:paycfg) — handled in admin-permissions.ts:120
├─ 🖥 سرورها (admin:srvs) — handled in admin.ts:7073
│  ├─ 🖥️ لیست سرورها (admin:srvl) — handled in admin.ts:7076
│  │  ├─ {s.enabled ? srvState(s)[0] : "⚪"} {s.flag} {s.name} (admin:srv:<id>) — handled in admin.ts:7079
│  │  │  ├─ 👥 کاربران (admin:srvu:<id>) — handled in admin.ts:7157
│  │  │  │  ├─ {userItemLabel(nm.get(id) ?? "#" + id)} (admin:u:<id>) — handled in admin.ts:6525 ↺
│  │  │  │  └─ ↩️ بازگشت (admin:srv:<b>) — handled in admin.ts:7079
│  │  │  ├─ 📦 سرویس‌ها (admin:srvsv:<id>:0) — handled in admin.ts:7185
│  │  │  │  └─ {serviceItemLabel(s.publicId)} (admin:s:<id>) — handled in admin.ts:6787 ↺
│  │  │  ├─ 🖥 پنل 3X-UI (admin:x:<id>) — handled in admin.ts:7189
│  │  │  │  ├─ 📡 Inbounds (admin:xi:<b>) — handled in admin.ts:7215
│  │  │  │  ├─ 👤 Clients (admin:xc:<b>) — handled in admin.ts:7216
│  │  │  │  ├─ 📶 Traffic (admin:xt:<b>) — handled in admin.ts:7217
│  │  │  │  ├─ 🧪 تست اتصال (admin:xtest:<b>) — handled in admin.ts:7220
│  │  │  │  └─ ↩️ بازگشت (admin:srv:<b>) — handled in admin.ts:7079
│  │  │  ├─ 🩺 سلامت (admin:xtest:<id>) — handled in admin.ts:7220
│  │  │  │  ├─ 🔄 همگام‌سازی (admin:xtest:<b>) — handled in admin.ts:7220
│  │  │  │  ├─ ↩️ بازگشت (admin:srv:<b>) — handled in admin.ts:7079
│  │  │  │  └─ 🔄 تلاش مجدد (admin:xtest:<b>) — handled in admin.ts:7220
│  │  │  ├─ ⚙️ تنظیمات سرور (admin:srva:<id>) — handled in admin.ts:7251
│  │  │  │  ├─ {s.enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} (admin:srvtg:<id>) — handled in admin.ts:7254
│  │  │  │  ├─ {KEEP_ROW}↩️ بازگشت (admin:srv:<id>) — handled in admin.ts:7079 ↺
│  │  │  │  └─ 🗑 حذف سرور (admin:srvdel:<id>) — handled in admin.ts:7406
│  │  │  └─ ↩️ بازگشت (admin:srvl) — handled in admin.ts:7076 ↺
│  │  └─ ↩️ بازگشت (admin:srvs) — handled in admin.ts:7073 ↺
│  ├─ ➕ افزودن سرور (admin:srvadd) — handled in admin-permissions.ts:120
│  ├─ 🩺 سلامت سرورها (admin:srvh) — handled in admin.ts:7082
│  │  └─ ↩️ بازگشت (admin:srvs) — handled in admin.ts:7073 ↺
│  ├─ 🔄 همگام‌سازی (admin:srvsync) — handled in admin.ts:7107
│  │  └─ ↩️ بازگشت (admin:srvs) — handled in admin.ts:7073 ↺
│  └─ ↩️ بازگشت (admin:home) — handled in admin.ts:6474
├─ 💬 پشتیبانی (admin:spc) — handled in admin-permissions.ts:120
├─ 🎯 تشویقی (admin:growth) — handled in admin.ts:7820
│  ├─ 🎟 تخفیف‌ها (admin:dc) — handled in admin-permissions.ts:120
│  ├─ 🧪 تست رایگان (admin:tr) — handled in admin.ts:7833
│  ├─ 🎁 دعوت دوستان (admin:ref) — handled in admin.ts:8123
│  │  ├─ 👤 دعوت‌کنندگان (admin:refl) — handled in admin.ts:8169
│  │  │  ├─ 👤 {esc(nm.get(id) ?? "#" + id)}: {fa(cnt)} دعوت (admin:u:<id>) — handled in admin.ts:6525 ↺
│  │  │  └─ ↩️ بازگشت (admin:ref) — handled in admin.ts:8123 ↺
│  │  ├─ 💵 پاداش‌ها (admin:refrw:0) — handled in admin.ts:8200
│  │  │  ├─ ✅ {first(r.referrer_user_id)} ← {first(r.referred_user_id)} · {fa(Number(r.reward_amount_toman ?? 0))} (admin:ref) — handled in admin.ts:8123 ↺
│  │  │  └─ ↩️ بازگشت (admin:ref) — handled in admin.ts:8123 ↺
│  │  ├─ ⚙️ تنظیمات پاداش (admin:refset) — handled in admin.ts:8126
│  │  │  ├─ ✏️ تغییر مبلغ پاداش (admin:refsetamt) — handled in admin.ts:8163
│  │  │  ├─ {st.enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} (admin:refsettgl) — handled in admin.ts:8129
│  │  │  │  ├─ ✏️ تغییر مبلغ پاداش (admin:refsetamt) — handled in admin.ts:8163 ↺
│  │  │  │  ├─ ↩️ بازگشت (admin:ref) — handled in admin.ts:8123 ↺
│  │  │  │  └─ ⚪ تأیید غیرفعال‌سازی (admin:refsettgloff) — handled in admin.ts:8156
│  │  │  └─ ↩️ بازگشت (admin:ref) — handled in admin.ts:8123 ↺
│  │  └─ ↩️ بازگشت (admin:growth) — handled in admin.ts:7820 ↺
│  └─ ↩️ بازگشت (admin:home) — handled in admin.ts:6474
├─ 📣 اطلاع‌رسانی (admin:comms) — handled in admin.ts:7823
│  ├─ 🎉 پیام تشکر (admin:ty) — handled in admin.ts:7829
│  │  ├─ 🖼️ تغییر تصویر (admin:tyimg) — handled in admin.ts:7905
│  │  │  ├─ 🗑️ حذف تصویر (admin:tyimgdel) — handled in admin.ts:7921
│  │  │  │  ├─ 🖼️ تغییر تصویر (admin:tyimg) — handled in admin.ts:7905 ↺
│  │  │  │  ├─ 📝 ویرایش متن (admin:tytxt) — handled in admin.ts:7929
│  │  │  │  ├─ 👁️ پیش‌نمایش (admin:typrev) — handled in admin.ts:7942
│  │  │  │  ├─ ⚪ غیرفعال کردن (admin:tytg) — handled in admin.ts:7956
│  │  │  │  ├─ 🟢 فعال کردن (admin:tytg) — handled in admin.ts:7956
│  │  │  │  └─ ↩️ بازگشت (admin:comms) — handled in admin.ts:7823 ↺
│  │  │  └─ ↩️ بازگشت (admin:ty) — handled in admin.ts:7829 ↺
│  │  ├─ 📝 ویرایش متن (admin:tytxt) — handled in admin.ts:7929
│  │  ├─ 👁️ پیش‌نمایش (admin:typrev) — handled in admin.ts:7942
│  │  │  ├─ ↩️ بازگشت (admin:ty) — handled in admin.ts:7829 ↺
│  │  │  ├─ 🎁 دعوت دوستان (menu:referrals) — handled in handlers.ts:1791
│  │  │  │  └─ {KEEP_ROW}🔙 منوی اصلی (menu:home) — handled in handlers.ts:1753
│  │  │  ├─ 💬 پشتیبانی (menu:support) — handled in handlers.ts:1815
│  │  │  │  ├─ {KEEP_ROW}{L(language, "🔙 منوی اصلی", "🔙 Main menu")} (menu:home) — handled in handlers.ts:1753
│  │  │  │  ├─ {fa ? «🔌 مشکل اتصال» : «🔌 Connection»} (support:subject:connection) — handled in handlers.ts:2487
│  │  │  │  ├─ {fa ? «📦 مشکل سرویس» : «📦 Service»} (support:subject:service) — handled in handlers.ts:2487
│  │  │  │  ├─ {fa ? «💳 مشکل پرداخت» : «💳 Payment»} (support:subject:payment) — handled in handlers.ts:2487
│  │  │  │  ├─ {fa ? «🛒 مشکل خرید» : «🛒 Purchase»} (support:subject:purchase) — handled in handlers.ts:2487
│  │  │  │  ├─ {fa ? «❓ سایر موارد» : «❓ Other»} (support:subject:other) — handled in handlers.ts:2487
│  │  │  │  ├─ {(fa ? "📋 درخواست‌های من" : "📋 My requests")}{(activeTickets > 0 ? ` (${new Intl.NumberFormat(fa ? "fa-IR" : "en-US").format(activeTickets)})` : "")} (menu:tickets) — handled in handlers.ts:1840
│  │  │  │  ├─ {fa ? «↩️ بازگشت» : «↩️ Back»} (menu:home) — handled in handlers.ts:1753
│  │  │  │  └─ {fa ? «🏠 منوی اصلی» : «🏠 Main menu»} (menu:home) — handled in handlers.ts:1753
│  │  │  ├─ 📦 سرویس من (menu:services) — handled in handlers.ts:1760
│  │  │  │  ├─ {first.status === "active" ? "🟢" : "🔴"} {first.isTrial ? "🆓 " : ""}{first.code} {first.flag} (service:view:<id>) — handled in handlers.ts:2626
│  │  │  │  ├─ {second.status === "active" ? "🟢" : "🔴"} {second.isTrial ? "🆓 " : ""}{second.code} {second.flag} (service:view:<id>) — handled in handlers.ts:2626
│  │  │  │  ├─ {KEEP_ROW}🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1757
│  │  │  │  ├─ 📱 راهنمای اتصال / 📲 Connection guide (menu:guide) — handled in handlers.ts:1809
│  │  │  │  ├─ {KEEP_ROW}{(language === "fa" ? "🔙 منوی اصلی" : "🔙 Main menu")} (menu:home) — handled in handlers.ts:1753
│  │  │  │  ├─ 🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1757
│  │  │  │  └─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1753
│  │  │  ├─ 🖼️ تغییر تصویر (admin:tyimg) — handled in admin.ts:7905 ↺
│  │  │  ├─ 📝 ویرایش متن (admin:tytxt) — handled in admin.ts:7929 ↺
│  │  │  ├─ ⚪ غیرفعال کردن (admin:tytg) — handled in admin.ts:7956
│  │  │  │  ├─ ⚪ تأیید غیرفعال‌سازی (admin:tytgoff) — handled in admin.ts:7978
│  │  │  │  ├─ 🖼️ تغییر تصویر (admin:tyimg) — handled in admin.ts:7905 ↺
│  │  │  │  ├─ 📝 ویرایش متن (admin:tytxt) — handled in admin.ts:7929 ↺
│  │  │  │  ├─ 👁️ پیش‌نمایش (admin:typrev) — handled in admin.ts:7942 ↺
│  │  │  │  └─ ↩️ بازگشت (admin:comms) — handled in admin.ts:7823 ↺
│  │  │  ├─ 🟢 فعال کردن (admin:tytg) — handled in admin.ts:7956 ↺
│  │  │  └─ ↩️ بازگشت (admin:comms) — handled in admin.ts:7823 ↺
│  │  ├─ ⚪ غیرفعال کردن (admin:tytg) — handled in admin.ts:7956 ↺
│  │  ├─ 🟢 فعال کردن (admin:tytg) — handled in admin.ts:7956 ↺
│  │  └─ ↩️ بازگشت (admin:comms) — handled in admin.ts:7823 ↺
│  ├─ 📢 اعلان همگانی (admin:bc) — handled in admin.ts:7826
│  │  ├─ 📢 ارسال اعلان (admin:bcnew) — handled in admin.ts:7984
│  │  │  ├─ 👤 همه کاربران (admin:bca:all) — handled in admin.ts:8010
│  │  │  ├─ 📦 دارای سرویس (admin:bca:svc) — handled in admin.ts:8010
│  │  │  └─ ⚪ بدون سرویس (admin:bca:nosvc) — handled in admin.ts:8010
│  │  ├─ 📊 گزارش ارسال (admin:bcrep) — handled in admin.ts:8094
│  │  │  └─ ↩️ بازگشت (admin:bc) — handled in admin.ts:7826 ↺
│  │  └─ ↩️ بازگشت (admin:comms) — handled in admin.ts:7823 ↺
│  ├─ 📌 عضویت اجباری (admin:fc) — handled in admin-permissions.ts:120
│  └─ ↩️ بازگشت (admin:home) — handled in admin.ts:6474
└─ ⚙️ تنظیمات (admin:set) — handled in admin-permissions.ts:120
```

## 3. User-Facing Messages (messages.ts, fa + en)

Every key of the `fa` and `en` objects in `src/lib/bot/messages.ts`, in source order. Functions are shown as `(params) → text`. **Used in** lists every function that reads the key.

### 3.1 Main menu, welcome & account

#### languageTitle
**File:** `src/lib/bot/messages.ts` (fa line 135, en line 484)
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
**File:** `src/lib/bot/messages.ts` (fa line 136, en line 485)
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
**File:** `src/lib/bot/messages.ts` (fa line 137, en line 486)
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
**File:** `src/lib/bot/messages.ts` (fa line 139, en line 487)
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
**File:** `src/lib/bot/messages.ts` (fa line 140, en line 488)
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
**File:** `src/lib/bot/messages.ts` (fa line 141, en line 489)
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
**File:** `src/lib/bot/messages.ts` (fa line 142, en line 490)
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
**File:** `src/lib/bot/messages.ts` (fa line 143, en line 491)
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
**File:** `src/lib/bot/messages.ts` (fa line 144, en line 492)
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
**File:** `src/lib/bot/messages.ts` (fa line 145, en line 493)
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
**File:** `src/lib/bot/messages.ts` (fa line 146, en line 494)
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
**File:** `src/lib/bot/messages.ts` (fa line 147, en line 495)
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
**File:** `src/lib/bot/messages.ts` (fa line 148, en line 496)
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
**File:** `src/lib/bot/messages.ts` (fa line 149, en line 497)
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
**File:** `src/lib/bot/messages.ts` (fa line 168, en line 516)
**Used in:** `src/lib/bot/admin-ui.ts → adminNav()`, `src/lib/bot/handlers.ts → handlePurchaseCallback()`, `src/lib/bot/handlers.ts → handleRenewalCallback()`, `src/lib/bot/handlers.ts → handleAdmin()`, `src/lib/bot/handlers.ts → registerBotHandlers()`, `src/lib/bot/keyboards.ts → backKeyboard()`, `src/lib/bot/keyboards.ts → appsKeyboard()`, `src/lib/bot/keyboards.ts → servicesKeyboard()`, `src/lib/bot/keyboards.ts → serviceKeyboard()`, `src/lib/bot/keyboards.ts → renewalDurationKeyboard()`, `src/lib/bot/keyboards.ts → renewalReviewKeyboard()`, `src/lib/bot/keyboards.ts → settingsKeyboard()`, `src/lib/bot/keyboards.ts → ticketSubjectsKeyboard()`

**Persian:**
```
↩️ بازگشت
```

**English:**
```
↩️ Back
```

#### cancel
**File:** `src/lib/bot/messages.ts` (fa line 169, en line 517)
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
**File:** `src/lib/bot/messages.ts` (fa line 170, en line 518)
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
**File:** `src/lib/bot/messages.ts` (fa line 171, en line 519)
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
**File:** `src/lib/bot/messages.ts` (fa line 172, en line 520)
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
**File:** `src/lib/bot/messages.ts` (fa line 330, en line 670)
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
**File:** `src/lib/bot/messages.ts` (fa line 185, en line 533)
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
**File:** `src/lib/bot/messages.ts` (fa line 187, en line 535)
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
**File:** `src/lib/bot/messages.ts` (fa line 189, en line 537)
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
**File:** `src/lib/bot/messages.ts` (fa line 191, en line 539)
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
**File:** `src/lib/bot/messages.ts` (fa line 193, en line 541)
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
**File:** `src/lib/bot/messages.ts` (fa line 195, en line 543)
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
**File:** `src/lib/bot/messages.ts` (fa line 203, en line 551)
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
**File:** `src/lib/bot/messages.ts` (fa line 212, en line 553)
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
**File:** `src/lib/bot/messages.ts` (fa line 214, en line 555)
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
**File:** `src/lib/bot/messages.ts` (fa line 216, en line 557)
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
**File:** `src/lib/bot/messages.ts` (fa line 218, en line 559)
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
**File:** `src/lib/bot/messages.ts` (fa line 220, en line 561)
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
**File:** `src/lib/bot/messages.ts` (fa line 228, en line 569)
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
**File:** `src/lib/bot/messages.ts` (fa line 251, en line 591)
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
**File:** `src/lib/bot/messages.ts` (fa line 269, en line 609)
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
**File:** `src/lib/bot/messages.ts` (fa line 270, en line 610)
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
**File:** `src/lib/bot/messages.ts` (fa line 271, en line 611)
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
**File:** `src/lib/bot/messages.ts` (fa line 314, en line 654)
**Used in:** `src/lib/bot/handlers.ts → startPurchase()`, `src/lib/bot/handlers.ts → handlePurchaseCallback()`

**Persian:**
```
🛒 <b>خرید سرویس</b>

⚠️ در حال حاضر سرویس فعالی برای فروش موجود نیست.

⏳ لطفاً دقایقی دیگر مجدداً تلاش کنید

یا برای راهنمایی و رزرو اشتراک با پشتیبانی در ارتباط باشید.
```

**English:**
```
🛒 <b>Buy service</b>

⚠️ No service is available for sale at the moment.

💬 Please try again in a few minutes

or contact support for guidance and to reserve a subscription.
```

### 3.3 My services

#### usageAlerts
**File:** `src/lib/bot/messages.ts` (fa line 99, en line 450)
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
**File:** `src/lib/bot/messages.ts` (fa line 181, en line 529)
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
**File:** `src/lib/bot/messages.ts` (fa line 182, en line 530)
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
**File:** `src/lib/bot/messages.ts` (fa line 183, en line 531)
**Used in:** `src/lib/bot/handlers.ts → renderServices()`

**Persian:**
```
⚠️ در حال حاضر هیچ سرویس فعالی در حساب شما ثبت نشده است.

💡 برای شروع، می‌توانید اولین اشتراک خود را خریداری کرده و بلافاصله متصل شوید.
```

**English:**
```
No services are registered to your account yet.

💡 Buy your first service to get started.
```

#### serviceDetails
**File:** `src/lib/bot/messages.ts` (fa line 331, en line 671)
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
**File:** `src/lib/bot/messages.ts` (fa line 343, en line 683)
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
**File:** `src/lib/bot/messages.ts` (fa line 345, en line 685)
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
**File:** `src/lib/bot/messages.ts` (fa line 197, en line 545)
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
**File:** `src/lib/bot/messages.ts` (fa line 199, en line 547)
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
**File:** `src/lib/bot/messages.ts` (fa line 201, en line 549)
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
**File:** `src/lib/bot/messages.ts` (fa line 240, en line 580)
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
**File:** `src/lib/bot/messages.ts` (fa line 281, en line 621)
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
**File:** `src/lib/bot/messages.ts` (fa line 296, en line 636)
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
**File:** `src/lib/bot/messages.ts` (fa line 298, en line 638)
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
**File:** `src/lib/bot/messages.ts` (fa line 300, en line 640)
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
**File:** `src/lib/bot/messages.ts` (fa line 302, en line 642)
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
**File:** `src/lib/bot/messages.ts` (fa line 304, en line 644)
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
**File:** `src/lib/bot/messages.ts` (fa line 306, en line 646)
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
**File:** `src/lib/bot/messages.ts` (fa line 307, en line 647)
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
**File:** `src/lib/bot/messages.ts` (fa line 316, en line 656)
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
**File:** `src/lib/bot/messages.ts` (fa line 317, en line 657)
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
**File:** `src/lib/bot/messages.ts` (fa line 319, en line 659)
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
**File:** `src/lib/bot/messages.ts` (fa line 321, en line 661)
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
**File:** `src/lib/bot/messages.ts` (fa line 323, en line 663)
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
**File:** `src/lib/bot/messages.ts` (fa line 290, en line 630)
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
**File:** `src/lib/bot/messages.ts` (fa line 291, en line 631)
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
**File:** `src/lib/bot/messages.ts` (fa line 293, en line 633)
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
**File:** `src/lib/bot/messages.ts` (fa line 294, en line 634)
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
**File:** `src/lib/bot/messages.ts` (fa line 325, en line 665)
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
**File:** `src/lib/bot/messages.ts` (fa line 326, en line 666)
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
**File:** `src/lib/bot/messages.ts` (fa line 328, en line 668)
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
**File:** `src/lib/bot/messages.ts` (fa line 329, en line 669)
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
**File:** `src/lib/bot/messages.ts` (fa line 252, en line 592)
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
**File:** `src/lib/bot/messages.ts` (fa line 254, en line 594)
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
**File:** `src/lib/bot/messages.ts` (fa line 256, en line 596)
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
**File:** `src/lib/bot/messages.ts` (fa line 257, en line 597)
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
**File:** `src/lib/bot/messages.ts` (fa line 258, en line 599)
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
**File:** `src/lib/bot/messages.ts` (fa line 260, en line 600)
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
**File:** `src/lib/bot/messages.ts` (fa line 261, en line 601)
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
**File:** `src/lib/bot/messages.ts` (fa line 263, en line 603)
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
**File:** `src/lib/bot/messages.ts` (fa line 264, en line 604)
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
**File:** `src/lib/bot/messages.ts` (fa line 266, en line 606)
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
**File:** `src/lib/bot/messages.ts` (fa line 268, en line 608)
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
**File:** `src/lib/bot/messages.ts` (fa line 309, en line 649)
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
**File:** `src/lib/bot/messages.ts` (fa line 310, en line 650)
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
**File:** `src/lib/bot/messages.ts` (fa line 150, en line 498)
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
**File:** `src/lib/bot/messages.ts` (fa line 152, en line 500)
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
**File:** `src/lib/bot/messages.ts` (fa line 153, en line 501)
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
**File:** `src/lib/bot/messages.ts` (fa line 154, en line 502)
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
**File:** `src/lib/bot/messages.ts` (fa line 156, en line 504)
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
**File:** `src/lib/bot/messages.ts` (fa line 157, en line 505)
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
**File:** `src/lib/bot/messages.ts` (fa line 158, en line 506)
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
**File:** `src/lib/bot/messages.ts` (fa line 162, en line 510)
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
**File:** `src/lib/bot/messages.ts` (fa line 312, en line 652)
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
**File:** `src/lib/bot/messages.ts` (fa line 324, en line 664)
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
**File:** `src/lib/bot/messages.ts` (fa line 346, en line 686)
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
**File:** `src/lib/bot/messages.ts` (fa line 347, en line 687)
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
**File:** `src/lib/bot/messages.ts` (fa line 349, en line 689)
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
**File:** `src/lib/bot/messages.ts` (fa line 353, en line 693)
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
**File:** `src/lib/bot/messages.ts` (fa line 354, en line 694)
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
[L390] {t.servicesTitle}

{t.servicesBody()}
[L391] {t.servicesTitle}

{t.noServices}
```

#### showServiceDetails()
**File:** `src/lib/bot/handlers.ts`

```
[L437] قابل دریافت نیست
[L438] قابل دریافت نیست
[L440] 📈 میزان مصرف:
░░░░░░░░░░ نامشخص
[L440] 📈 Usage:
░░░░░░░░░░ Unavailable
[L447] {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(daysLeft)} {language === "fa" ? "روز" : "days"}
[L455] {owned.server.location} {owned.server.flag}
```

#### renderWallet()
**File:** `src/lib/bot/handlers.ts`

```
[L475] <b>{messages[language].walletTitle}</b>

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
[L487] مشکل اتصال
[L487] Connection issue
[L488] مشکل سرویس
[L488] Service issue
[L489] مشکل پرداخت
[L489] Payment issue
[L490] مشکل خرید
[L490] Purchase issue
[L491] سایر موارد
```

#### discountLabel()
**File:** `src/lib/bot/handlers.ts`

```
[L547] {formatCount(v.discountCode.discountValue, language)}{language === "fa" ? "٪" : "%"}
```

#### locationLabel()
**File:** `src/lib/bot/handlers.ts`

```
[L569] {language === "fa" ? server.name : server.location} {server.flag}
```

#### showPurchaseReview()
**File:** `src/lib/bot/handlers.ts`

```
[L601] {formatCount(draft.durationDays, language)} {language === "fa" ? "روز" : "days"}
[L612] {formatToman(discount.discountAmountToman, language)} ({discountLabel(discount, language)})
```

#### showRenewalReview()
**File:** `src/lib/bot/handlers.ts`

```
[L661] {owned.server.location} {owned.server.flag}
[L663] {draft.durationDays} {language === "fa" ? "روز" : "days"}
```

#### showTrialIntro()
**File:** `src/lib/bot/handlers.ts`

```
[L873] {formatCount(eligible.settings.durationDays, language)} {language === "fa" ? "روز" : "day(s)"}
```

#### claimTrial()
**File:** `src/lib/bot/handlers.ts`

```
[L1003] {formatCount(reservation.durationDays, language)} {language === "fa" ? "روز" : "day(s)"}
[L1004] {reservation.server.location} {reservation.server.flag}
```

#### handlePurchaseCallback()
**File:** `src/lib/bot/handlers.ts`

```
[L1307] ➕ افزایش موجودی
[L1307] ➕ Add funds
[L1368] {server.location} {server.flag}
[L1370] {formatCount(reservation.durationDays, language)} {language === "fa" ? "روز" : "days"}
[L1377] {server.location} {server.flag}
[L1379] {formatCount(reservation.durationDays, language)} {language === "fa" ? "روز" : "days"}
[L1392] purchase-payment:{draft.idempotencyKey}
[L1446] {error.message}{(error as { detail?: string }).detail ? ` | ${(error as { detail?: string }).detail}` : ""}
[L1451] purchase-payment:{draft.idempotencyKey}
[L1460] ⚠️ ساخت سرویس ناموفق بود و بازگشت وجه نیاز به بررسی دارد. پشتیبانی را از منوی اصلی انتخاب کنید.
[L1461] ⚠️ Service creation failed and the refund needs review. Contact support from the main menu.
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
[L1474] {renewal.server.location} {renewal.server.flag}
[L1475] {renewal.durationDays} {language === "fa" ? "روز" : "days"}
```

#### handleRenewalCallback()
**File:** `src/lib/bot/handlers.ts`

```
[L1538] {owned.server.location} {owned.server.flag}
[L1608] ⚠️ سرویس در پنل واقعی پیدا نشد؛ وجهی کسر نشد. برای بررسی با پشتیبانی تماس بگیرید.
[L1609] ⚠️ The service was not found in the live panel. No funds were charged. Contact support.
[L1637] ➕ افزایش موجودی
[L1637] ➕ Add funds
[L1710] ⚠️ تمدید در پنل انجام نشد؛ مبلغ رزروشده به کیف پول بازگشت.
[L1711] ⚠️ The panel did not renew the service. The reserved amount was refunded.
[L1736] ⚠️ نتیجه تمدید از پنل قابل‌تأیید نیست. برای جلوگیری از کسر یا بازگشت اشتباه وجه، مبلغ رزروشده تا بررسی دستی دست‌نخورده می‌ماند. شناسه سرویس را برای پشتیبانی ارسال کنید.
[L1737] ⚠️ The panel result could not be verified. The reserved amount is held for manual review to avoid an incorrect charge or refund. Contact support with the service ID.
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
[L1779] {t.accountTitle}

{t.accountBody(
          user.telegramId,
          formatDate(user.createdAt, language),
          activeCount,
          formatToman(user.balanceToman, language),
          referrals,
          serviceStatus(user.status, language),
        )}
[L1795] https://t.me/{me.username}?start=ref_{user.referralCode}
[L1804] {t.referralTitle}

{t.referralBody(count, link, (await getReferralSettings()).enabled)}
[L1810] {t.guideTitle}

{t.guideBody}
[L1854] فارسی
[L1857] {t.settingsTitle}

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
[L1888] {messages[language].adminTitle}

{messages[language].adminBody(
        stats.users,
        stats.services,
        stats.openTickets,
        stats.servers,
      )}
[L1904] فعال
[L1904] غیرفعال
[L1905] {server.flag} {server.name} · {status}
[L1910] 🔴 غیرفعال‌سازی
[L1911] 🔴 Disable
[L1913] 🟢 فعال‌سازی
[L1914] 🟢 Enable
[L1917] 🗑 حذف
[L1917] 🗑 Delete
[L1922] ➕ راهنمای افزودن سرور
[L1922] ➕ Add server instructions
[L1929] {server.flag} {server.name}
📍 {server.location}
💰 {formatToman(server.pricePerGbDayToman, language)} / {fa ? "گیگابایت در روز" : "GB per day"}
🩺 {server.healthStatus}
[L1933] هنوز سروری ثبت نشده است.
[L1934] No server has been configured yet.
[L1936] برای افزودن سرور، مقدار APEXNET_SERVERS_JSON را از بخش Secrets تنظیم کنید. رمز پنل پس از ورود به پایگاه داده به‌صورت رمزگذاری‌شده ذخیره می‌شود.
[L1937] To add servers, set APEXNET_SERVERS_JSON in Secrets. Panel passwords are encrypted before database storage.
[L1940] {messages[language].adminTitle}

🌍 سرورها

{lines}

🔐 {setupNote}
[L1948] ➕ افزودن سرور

تنظیم APEXNET_SERVERS_JSON را در Secrets وارد کنید. نمونه‌ی ساختار بدون اطلاعات واقعی در فایل .env.example آمده است.

⚠️ نشانی پنل باید HTTPS باشد و شناسه‌ی Inbound و قیمت واقعی وارد شود.
[L1949] ➕ Add a server

Set APEXNET_SERVERS_JSON in Secrets. A placeholder structure is documented in .env.example.

⚠️ Use an HTTPS panel URL and the real inbound ID and price.
[L1958] ✅ {ticket.subject} · {ticket.publicId}
[L1963] 🎫 {language === "fa" ? "درخواست‌های باز" : "Open support requests"}

{tickets
          .map(
            (ticket) =>
              `🎫 ${ticket.subject}\n🟢 ${serviceStatus(ticket.status, language)}\n📅 ${formatDate(ticket.createdAt, language)}\n🆔 ${ticket.publicId}`,
          )
          .join("\n\n")}
[L1969] 🎫 {language === "fa" ? "درخواست‌های باز" : "Open support requests"}

{language === "fa" ? "درخواست بازی وجود ندارد." : "There are no open requests."}
[L1987] ✅ {language === "fa" ? "اتصال واقعی به پنل و Inbound برقرار شد." : "The panel and inbound responded successfully."}
[L1988] ⚠️ {language === "fa" ? "Inbound تنظیم‌شده در پاسخ پنل پیدا نشد." : "The configured inbound was not found in the panel response."}
[L1999] ⚠️ {language === "fa" ? "اتصال به پنل ناموفق بود. تنظیمات و دسترسی شبکه را بررسی کنید." : "The panel connection failed. Check the URL, credentials, and network access."}
[L2014] ⚠️ برای فعال‌سازی، ابتدا اتصال واقعی سرور را با گزینه‌ی آزمون بررسی کنید.
[L2015] ⚠️ Run a successful connection test before enabling this server.
[L2023] ✅ {server.name} · {enable ? (language === "fa" ? "فعال شد" : "enabled") : language === "fa" ? "غیرفعال شد" : "disabled"}
[L2035] ✅ {language === "fa" ? "سرور حذف شد." : "Server deleted."}
[L2036] ⚠️ {language === "fa" ? "این سرور سرویس ثبت‌شده دارد و قابل حذف نیست." : "This server has recorded services and cannot be deleted."}
[L2048] ✅ {language === "fa" ? "درخواست رسیدگی‌شده علامت خورد." : "Support request marked as resolved."}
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
[L2060] 🏠 منوی اصلی
[L2060] 🏠 Main menu
```

#### registerBotHandlers()
**File:** `src/lib/bot/handlers.ts`

```
[L2112] ⚠️ باز کردن پنل مدیریت با خطا مواجه شد. دوباره تلاش کنید.
[L2126] برای شروع /start را بفرستید.
[L2131] ⛔ حساب شما مسدود شده است. برای پیگیری با پشتیبانی تماس بگیرید.
[L2135] ⚠️ برای استفاده از ربات، ابتدا باید قوانین را بپذیرید.
[L2144] command_{name}
[L2154] Your Telegram ID: {ctx.from.id}
[L2155] 🆔 شناسه تلگرام شما : {ctx.from.id}
[L2210] ⚠️ عملیات با خطا مواجه شد. دوباره تلاش کنید.
[L2245] ⛔ حساب شما مسدود شده است. برای پیگیری با پشتیبانی تماس بگیرید.
[L2249] ⚠️ برای استفاده از ربات، ابتدا باید قوانین را بپذیرید.
[L2276] ⚠️ عملیات با خطا مواجه شد. دوباره تلاش کنید.
[L2361] برای شروع از /start استفاده کنید.
[L2362] Use /start to open ApexNet.
[L2476] ⚠️ برای استفاده از ربات، ابتدا باید قوانین را بپذیرید.
[L2482] ⛔ حساب شما مسدود شده است. برای پیگیری با پشتیبانی تماس بگیرید.
[L2531] {sign}{formatToman(Math.abs(transaction.amountToman), language)}
[L2537] هنوز تراکنشی ثبت نشده است.
[L2538] No transactions have been recorded yet.
[L2541] {messages[language].transactionsTitle}

{body}
[L2576] {messages[language].settingsTitle}

{messages[language].settingsBody(
              language === "fa" ? "فارسی" : "English",
              refreshed.serviceNotifications ? on : off,
              refreshed.paymentNotifications ? on : off,
              refreshed.expiryNotifications ? on : off,
            )}
[L2622] service:{alertAction[1] === "rn" ? "renew" : "usage"}:{id}
[L2672] {owned.server.location} {owned.server.flag}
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
[L194] {fa(v)} تومان
```

#### gbOf()
**File:** `src/lib/bot/admin.ts`

```
[L195] {FA_DEC.format(bytes / 1024 ** 3)} GB
```

#### serviceBytes()
**File:** `src/lib/bot/admin.ts`

```
[L200] {SERVICE_VOLUME.format(bytes / 1024 ** 3)} گیگابایت
[L201] {SERVICE_VOLUME.format(bytes / 1024 ** 2)} مگابایت
```

#### serviceVolume()
**File:** `src/lib/bot/admin.ts`

```
[L202] {SERVICE_VOLUME.format(s.volumeGb)} گیگابایت
```

#### code()
**File:** `src/lib/bot/admin.ts`

```
[L208] <code>{esc(s)}</code>
```

#### ms()
**File:** `src/lib/bot/admin.ts`

```
[L209] {fa(v)}ms
```

#### when()
**File:** `src/lib/bot/admin.ts`

```
[L232] ‏{JDATE.format(d)} - {JTIME.format(d)}
```

#### shortWhen()
**File:** `src/lib/bot/admin.ts`

```
[L234] ‏{JSHORT.format(d)} - {JTIME.format(d)}
```

#### BACK()
**File:** `src/lib/bot/admin.ts`

```
[L244] ↩️ بازگشت
```

#### CANCEL()
**File:** `src/lib/bot/admin.ts`

```
[L245] ❌ انصراف
```

**Buttons:**
```
[ ❌ انصراف ] → admin:cancel
```

#### HOME()
**File:** `src/lib/bot/admin.ts`

```
[L246] 🏠 منوی اصلی
```

**Buttons:**
```
[ 🏠 منوی اصلی ] → admin:home
```

#### REFRESH()
**File:** `src/lib/bot/admin.ts`

```
[L247] 🔄 بروزرسانی
```

#### RETRY()
**File:** `src/lib/bot/admin.ts`

```
[L248] 🔄 تلاش مجدد
```

#### M()
**File:** `src/lib/bot/admin.ts`

```
[L291] <b>{markTitle(inner)}</b>
```

#### R()
**File:** `src/lib/bot/admin.ts`

```
[L301] {emoji} {label}: {typeof value === "number" ? fa(value) : value}
```

#### tip()
**File:** `src/lib/bot/admin.ts`

```
[L302] 💡 {t}
```

#### warn()
**File:** `src/lib/bot/admin.ts`

```
[L303] ⚠️ {t}
```

#### ACCESS_DENIED()
**File:** `src/lib/bot/admin.ts`

```
[L306] ❌ دسترسی مجاز نیست
[L307] شما اجازه دسترسی به این بخش را ندارید.
[L309] این بخش فقط برای مدیر سیستم در دسترس است.
```

#### pagerRow()
**File:** `src/lib/bot/admin.ts`

```
[L332] ◀️ قبلی
[L332] {base}:{page - 1}
[L333] بعدی ▶️
[L333] {base}:{page + 1}
```

#### countRows()
**File:** `src/lib/bot/admin.ts`

```
[L338] 🔢
[L338] تعداد کل
[L339] 📄
[L339] صفحه
[L339] {fa(page + 1)} از {fa(pages(total, size))}
```

#### MAIN()
**File:** `src/lib/bot/admin.ts`

```
[L347] 🔍 جست‌وجو
[L348] 👤 کاربران
[L349] 📦 سرویس‌ها
[L350] 🛒 سفارش‌ها
[L351] 💰 مالی
[L352] 🖥 سرورها
[L353] 💬 پشتیبانی
[L354] 🎯 تشویقی
[L355] 📣 اطلاع‌رسانی
[L356] ⚙️ تنظیمات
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
[L359] 🚪 خروج از پنل
```

**Buttons:**
```
[ 🚪 خروج از پنل ] → admin:logout
```

#### RELOCATED_LABELS()
**File:** `src/lib/bot/admin.ts`

```
[L381] 🎟 تخفیف‌ها
[L382] 🧪 تست رایگان
[L383] 🎁 دعوت‌ها
[L384] 🎉 پیام تشکر بعد از خرید
[L385] 📢 اعلان‌ها
[L386] 📌 عضویت اجباری
[L387] 👥 مدیران
[L388] 🔍 جستجو
[L389] 📈 بازاریابی و رشد
[L390] 💬 ارتباط با کاربران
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
[L583] {u.firstName}{u.lastName ? " " + u.lastName : ""}
```

#### names()
**File:** `src/lib/bot/admin.ts`

```
[L606] {r.first_name}{r.last_name ? " " + r.last_name : ""}
```

#### SVC()
**File:** `src/lib/bot/admin.ts`

```
[L610] 🟢
[L610] فعال
[L611] ⚪
[L611] منقضی
[L612] 🟡
[L612] در حال پردازش
[L613] 🟡
[L613] منتظر
[L614] 🔴
[L614] ناموفق
[L615] ⚪
[L615] متوقف
```

#### svcE()
**File:** `src/lib/bot/admin.ts`

```
[L617] ⚪
```

#### TK()
**File:** `src/lib/bot/admin.ts`

```
[L620] 🟢
[L620] باز
[L621] 🟡
[L621] در حال بررسی
[L622] 🟡
[L622] منتظر کاربر
[L623] 🟢
[L623] حل‌شده
[L624] ⚪
[L624] بسته
```

#### PRIO()
**File:** `src/lib/bot/admin.ts`

```
[L626] کم
[L626] عادی
[L626] زیاد
[L626] فوری
```

#### TXT()
**File:** `src/lib/bot/admin.ts`

```
[L628] واریز
[L629] خرید سرویس
[L630] تمدید سرویس
[L631] بازگشت وجه
[L632] اصلاح مدیر
[L633] پاداش دعوت
```

#### PAY()
**File:** `src/lib/bot/admin.ts`

```
[L636] 🟡
[L636] در انتظار
[L637] 🟢
[L637] پرداخت‌شده
[L638] 🔴
[L638] ناموفق
[L639] ⚪
[L639] منقضی
[L640] ⚪
[L640] بازگشتی
```

#### srvState()
**File:** `src/lib/bot/admin.ts`

```
[L645] ⚪
[L645] بررسی نشده
[L646] 🔴
[L646] قطع
[L648] 🟢
[L648] متصل
[L650] 🕐
[L650] بررسی نشده
[L651] 🔴
[L651] قطع
```

#### consoleText()
**File:** `src/lib/bot/admin.ts`

```
[L703] داده‌ای ثبت نشده
[L709] ⚙️ کنسول مدیریت ApexNet
[L710] خلاصه‌ی وضعیت زنده‌ی سامانه.
[L713] 🌐 سرورهای فعال : {fa(s[0])}
[L714] 👤 کاربران فعال : {fa(s[2])} عضو
[L715] 🧾 سفارش‌های در صف : {fa(s[3])}
[L716] 💰 فروش امروز : {fa(s[4])} تومان
[L717] 📈 روند ۷ روز اخیر : {weekTrend}
[L718] 🟢 وضعیت کلی : کاملاً پایدار
[L718] 🟠 وضعیت کلی : نیازمند بررسی
[L721] 💡 برای مدیریت، از دکمه‌های زیر استفاده کنید.
[L724] ⚙️ کنسول مدیریت ApexNet
[L725] خلاصه‌ی وضعیت زنده‌ی سامانه.
[L727] 📊 دریافت آمار زنده سامانه با خطا مواجه شد. چند لحظه بعد دوباره تلاش کنید.
```

#### usersHome()
**File:** `src/lib/bot/admin.ts`

```
[L768] 👤 مدیریت کاربران
[L769] جستجو، بررسی و مدیریت کاربران ربات.
[L772] 👤
[L772] کل کاربران
[L773] 🟢
[L773] فعال
[L774] ⚪
[L774] مسدود
[L775] 🆕
[L775] جدید ۷ روز اخیر
[L779] هنوز کاربری در سیستم ثبت نشده است.
[L781] {fa(blocked)} کاربر مسدود وجود دارد.
[L782] هیچ کاربر مسدودی وجود ندارد.
[L785] 🔎 جستجوی کاربر
[L787] 🟢 کاربران فعال
[L788] ⚪ کاربران مسدود
[L790] 🆕 کاربران جدید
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
[L797] 🔎 جستجوی کاربر
[L798] یکی از مشخصات زیر را ارسال کنید.
[L801] 🆔
[L801] شناسه تلگرام
[L802] 🆔
[L802] شناسه داخلی
[L803] 👤
[L803] نام کاربری
[L803] @username
[L804] 👤
[L804] نام یا نام خانوادگی
[L804] علی
[L807] ارقام فارسی هم پذیرفته می‌شوند.
```

#### usersList()
**File:** `src/lib/bot/admin.ts`

```
[L821] 🟢 کاربران فعال
[L823] ⚪ کاربران مسدود
[L824] 🆕 کاربران جدید
[L828] {u.firstName}{u.lastName ? " " + u.lastName : ""}
[L839] فهرست کاربران بر اساس فیلتر انتخابی.
[L842] برای مشاهده پروفایل روی نام کاربر بزنید.
[L843] کاربری در این بخش وجود ندارد.
```

**Buttons:**
```
[ {userItemLabel(`${u.firstName}${u.lastName ? " " + u.lastName : ""}`)} ] → admin:u:{u.id}
```

#### userDetail()
**File:** `src/lib/bot/admin.ts`

```
[L861] 👤 پروفایل کاربر
[L862] اطلاعات و وضعیت حساب کاربر.
[L865] 🆔
[L865] شناسه تلگرام
[L866] 👤
[L866] نام کاربری
[L866] ندارد
[L867] 👤
[L867] نام
[L868] 📅
[L868] عضویت
[L869] ⚪
[L869] 🟢
[L869] وضعیت
[L869] مسدود
[L869] فعال
[L872] 📦
[L872] سرویس‌ها
[L872] {fa(active)} فعال از {fa(total)}
[L873] 👛
[L873] موجودی کیف پول
[L874] 🎁
[L874] دعوت موفق
[L879] این کاربر مسدود است.
[L881] این کاربر هنوز سرویسی خریداری نکرده است.
[L883] این کاربر سرویس فعالی ندارد.
[L884] این کاربر سرویس فعال دارد.
[L889] 📦 سرویس‌ها
[L890] 👛 کیف پول
[L893] 🧾 تراکنش‌ها
[L894] 🎁 دعوت‌ها
[L896] ⚙️ عملیات کاربر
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
[L903] ℹ️ کاربر پیدا نشد
[L904] کاربر مورد نظر در سیستم وجود ندارد.
[L906] شناسه کاربر را بررسی کنید.
```

#### userActKb()
**File:** `src/lib/bot/admin.ts`

```
[L912] ✏️ ویرایش زبان
[L913] ✉️ ارسال پیام
[L917] 🔓 رفع مسدودی
[L918] 🚫 مسدود کردن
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
[L930] ⚙️ عملیات کاربر
[L931] عملیات مدیریتی برای {payUserName(u)}.
[L935] ⚪
[L935] 🟢
[L936] وضعیت
[L937] مسدود
[L937] فعال
[L939] 🌐
[L939] زبان
[L939] فارسی
[L942] مسدودسازی و رفع مسدودی نیاز به تأیید دارد.
```

#### userServices()
**File:** `src/lib/bot/admin.ts`

```
[L963] 📦 سرویس‌های کاربر
[L964] فهرست سرویس‌های {payUserName(u)}.
[L966] برای مشاهده جزئیات روی هر مورد بزنید.
[L966] این کاربر هنوز سرویسی ندارد.
```

**Buttons:**
```
[ {serviceItemLabel(s.publicId)} ] → admin:s:{s.id}
```

#### walletKb()
**File:** `src/lib/bot/admin.ts`

```
[L979] ➕ افزایش موجودی
[L980] ➖ کاهش موجودی
[L982] 🧾 تاریخچه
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
[L989] 👤 پروفایل کاربر
```

**Buttons:**
```
[ 👤 پروفایل کاربر ] → admin:u:{id}
```

#### userWallet()
**File:** `src/lib/bot/admin.ts`

```
[L1010] 👛 کیف پول کاربر
[L1011] وضعیت مالی {payUserName(u)}.
[L1014] 👛
[L1014] موجودی فعلی
[L1015] 💵
[L1015] مجموع واریز
[L1016] 💵
[L1016] مجموع برداشت
[L1017] 🧾
[L1017] آخرین تراکنش
[L1017] {TXT[l.type] ?? l.type} · {day(l.createdAt)}
[L1017] ندارد
[L1020] اصلاح موجودی در تاریخچه ثبت می‌شود.
```

#### TX_SHORT()
**File:** `src/lib/bot/admin.ts`

```
[L1028] 💳
[L1028] شارژ
[L1029] 🛒
[L1029] خرید
[L1030] 🔄
[L1030] تمدید
[L1031] ↩️
[L1031] بازگشت
[L1032] 🎁
[L1032] دعوت
```

#### txRowLabel()
**File:** `src/lib/bot/admin.ts`

```
[L1040] ➖
[L1040] ➕
[L1040] اصلاح
[L1041] 🧾
[L1042] {icon} {fa(Math.abs(t.amountToman))} | {label} | {short(t.createdAt)}
```

#### txListKb()
**File:** `src/lib/bot/admin.ts`

```
[L1059] ◀️ قبلی
[L1059] {opts.base}:{opts.page - 1}
[L1060] {fa(opts.page + 1)} / {fa(n)}
[L1061] بعدی ▶️
[L1061] {opts.base}:{opts.page + 1}
[L1067] 👤 پروفایل کاربر
```

**Buttons:**
```
[ 👤 پروفایل کاربر ] → admin:u:{opts.profileOf}
[ {txRowLabel(t)} ] → admin:tx:{t.id}
```

#### txList()
**File:** `src/lib/bot/admin.ts`

```
[L1097] فهرست همه‌ی تراکنش‌های مالی کاربران.
[L1098] 📄
[L1098] صفحه
[L1098] {fa(opts.page + 1)} از {fa(pages(total, TX_PAGE))}
[L1101] برای دیدن جزئیات هر تراکنش، روی آن بزنید.
[L1102] برای مشاهده جزئیات روی هر مورد بزنید.
[L1107] ℹ️ تراکنشی ثبت نشده است
[L1110] با ثبت اولین تراکنش، در همین‌جا نشان داده می‌شود.
[L1116] تراکنشی ثبت نشده است.
```

#### txDetail()
**File:** `src/lib/bot/admin.ts`

```
[L1136] ℹ️ تراکنش پیدا نشد
[L1137] تراکنش مورد نظر در سیستم وجود ندارد.
[L1139] شناسهٔ تراکنش را بررسی کنید.
[L1154] {TXT[t.type] ?? t.type} {code(s.public_id)}
[L1155] اصلاح موجودی توسط مدیر
[L1159] 🧾 جزئیات تراکنش
[L1160] اطلاعات کامل تراکنش.
[L1163] 🆔
[L1163] شناسه
[L1164] 🧾
[L1164] نوع
[L1165] 👤
[L1165] کاربر
[L1165] #{u?.telegramId ?? t.userId}
[L1166] 📅
[L1166] تاریخ
[L1167] 💵
[L1167] مبلغ
[L1168] 📝
[L1168] توضیحات
[L1171] برای بررسی سابقهٔ کامل، پروفایل کاربر را ببینید.
[L1173] 👤 اطلاعات کاربر
```

**Buttons:**
```
[ 👤 اطلاعات کاربر ] → admin:u:{t.userId}
```

#### userReferrals()
**File:** `src/lib/bot/admin.ts`

```
[L1193] 🎁 دعوت‌های کاربر
[L1194] فهرست دعوت‌های {payUserName(u)}.
[L1196] این کاربر هنوز کسی را دعوت نکرده است.
```

**Buttons:**
```
[ {userItemLabel(nm.get(x.referred_user_id) ?? "#" + x.referred_user_id)} ] → admin:u:{x.referred_user_id}
```

#### servicesHome()
**File:** `src/lib/bot/admin.ts`

```
[L1223] 📦 مدیریت سرویس‌ها
[L1224] جستجو و مدیریت سرویس‌های کاربران.
[L1227] 📦
[L1227] کل سرویس‌ها
[L1228] 🟢
[L1228] فعال
[L1229] ⌛
[L1229] منقضی
[L1230] 🟡
[L1230] در حال پردازش
[L1234] هنوز سرویسی ثبت نشده است.
[L1236] {fa(p)} سرویس در انتظار پردازش است.
[L1237] {fa(a)} سرویس فعال در سیستم وجود دارد.
[L1240] 🔎 جستجوی سرویس
[L1242] 🟢 فعال
[L1243] ⌛ منقضی
[L1245] 🟡 در حال پردازش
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
[L1276] 💳 | {r.public_id} | {PAY[r.status]?.[0] ?? "⚪"}
[L1289] 🎫 | {r.public_id}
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
[L1296] 🔎 جستجوی سرویس
[L1297] یکی از مشخصات زیر را ارسال کنید.
[L1300] 🆔
[L1300] شناسه سرویس، سفارش، پرداخت یا درخواست
[L1301] 🆔
[L1301] UUID کامل یا ۸ کاراکتر اول
[L1302] 📧
[L1302] ایمیل کلاینت
[L1302] user@apex
[L1305] شناسه را می‌توان با حروف کوچک، بدون خط تیره یا فقط با عدد هم فرستاد (مثلاً ax456566).
```

#### servicesList()
**File:** `src/lib/bot/admin.ts`

```
[L1328] 📦 سرویس‌های سرور
[L1329] {svcE(status)} سرویس‌های {status === "active" ? "فعال" : status === "expired" ? "منقضی" : "در حال پردازش"}
[L1334] فهرست سرویس‌های ثبت‌شده روی این سرور.
[L1334] فهرست سرویس‌ها بر اساس وضعیت.
[L1336] برای مشاهده جزئیات روی هر سرویس بزنید.
[L1336] سرویسی در این بخش وجود ندارد.
```

**Buttons:**
```
[ {serviceItemLabel(s.publicId)} ] → admin:s:{s.id}
```

#### serviceNotFound()
**File:** `src/lib/bot/admin.ts`

```
[L1348] ℹ️ سرویس پیدا نشد
[L1349] سرویس مورد نظر در سیستم وجود ندارد.
[L1351] شناسه سرویس را بررسی کنید.
```

#### serviceKb()
**File:** `src/lib/bot/admin.ts`

```
[L1357] 👤 اطلاعات کاربر
[L1358] 📶 مصرف
[L1361] 🔗 وضعیت 3X-UI
[L1362] 🔄 همگام‌سازی
[L1364] 🔗 ارسال دوباره لینک اشتراک
[L1365] ⚙️ عملیات سرویس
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
[L1385] 📦 جزئیات سرویس
[L1385] اطلاعات کامل و وضعیت این سرویس.
[L1387] 🆔
[L1387] شناسه
[L1388] 👤
[L1388] کاربر
[L1388] #{s.userId}
[L1389] 🖥
[L1389] سرور
[L1389] {esc(srv.flag)} {esc(srv.name)}
[L1390] وضعیت
[L1393] 📶
[L1393] حجم کل
[L1394] 📉
[L1394] مصرف‌شده
[L1395] 📈
[L1395] باقی‌مانده
[L1398] 📅
[L1398] شروع
[L1399] ⏳
[L1399] پایان
[L1400] 🕒
[L1400] مانده
[L1400] {fa(left)} روز
[L1403] 🔄
[L1403] آخرین همگام‌سازی
[L1404] 🔴
[L1404] خطا
```

#### serviceOperationsText()
**File:** `src/lib/bot/admin.ts`

```
[L1412] ⚙️ عملیات سرویس
[L1413] مدیریت سریع این سرویس.
[L1416] 🆔
[L1416] شناسه
[L1417] وضعیت
[L1418] 👤
[L1418] کاربر
[L1418] #{s.userId}
[L1419] 📶
[L1419] حجم
[L1420] 📅
[L1420] شروع
[L1421] ⏳
[L1421] انقضا
[L1426] سرویس در حال پردازش است؛ از بخش سفارش‌ها می‌توانید آن را لغو کنید.
[L1427] توقف و حذف نیاز به تأیید دارد.
```

#### serviceUsageText()
**File:** `src/lib/bot/admin.ts`

```
[L1436] {"█".repeat(filled)}{"░".repeat(10 - filled)} {fa(percent)}٪
[L1438] 📶 مصرف سرویس
[L1439] مصرف زنده این سرویس از 3X-UI.
[L1442] 🆔
[L1442] شناسه
[L1443] 📦
[L1443] حجم کل
[L1444] 📉
[L1444] مصرف‌شده
[L1445] 📈
[L1445] باقی‌مانده
[L1446] ⏳
[L1446] پایان
[L1450] اطلاعات پس از این بررسی در دیتابیس بروزرسانی شد.
```

#### connFail()
**File:** `src/lib/bot/admin.ts`

```
[L1463] ❌ اتصال برقرار نشد
[L1464] ارتباط با پنل 3X-UI برقرار نشد.
[L1466] آدرس و وضعیت سرور را بررسی کنید.
[L1469] 🩺 سلامت سرور
```

**Buttons:**
```
[ 🩺 سلامت سرور ] → admin:xtest:{serverId}
```

#### actionsKb()
**File:** `src/lib/bot/admin.ts`

```
[L1476] {KEEP_ROW}↩️ بازگشت
[L1480] {KEEP_ROW}⏸ توقف سرویس
[L1481] ♻️ تمدید سرویس
[L1485] {KEEP_ROW}🗑 حذف سرویس
[L1486] ↩️ بازگشت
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
[L1503] 🖥️ مدیریت سرورها
[L1504] مدیریت، مانیتورینگ و همگام‌سازی سرورهای 3X-UI.
[L1507] 🖥️
[L1507] کل سرورها
[L1508] 🟢
[L1508] فعال برای فروش
[L1509] 🟢
[L1509] متصل
[L1510] 🔴
[L1510] نیازمند بررسی
[L1514] هنوز سروری ثبت نشده است؛ از «➕ افزودن سرور» استفاده کنید.
[L1516] {fa(bad)} سرور نیازمند بررسی است.
[L1518] هیچ سروری برای فروش فعال نیست.
[L1519] همه سرورها متصل هستند.
[L1523] 🖥️ لیست سرورها
[L1524] ➕ افزودن سرور
[L1527] 🩺 سلامت سرورها
[L1528] 🔄 همگام‌سازی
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
[L1545] ⚪
[L1545] غیرفعال
[L1546] {esc(s.flag)} {esc(s.name)}
[L1552] 🖥️ لیست سرورها
[L1553] فهرست سرورهای 3X-UI و وضعیت اتصال آن‌ها.
[L1556] هنوز سروری ثبت نشده است.
[L1558] سرورهای قطع را بررسی کنید.
[L1559] برای مشاهده جزئیات روی هر سرور بزنید.
[L1563] {s.enabled ? srvState(s)[0] : "⚪"} {s.flag} {s.name}
```

**Buttons:**
```
[ {s.enabled ? srvState(s)[0] : "⚪"} {s.flag} {s.name} ] → admin:srv:{s.id}
```

#### serverKb()
**File:** `src/lib/bot/admin.ts`

```
[L1574] 👥 کاربران
[L1575] 📦 سرویس‌ها
[L1578] 🖥 پنل 3X-UI
[L1579] 🩺 سلامت
[L1581] ⚙️ تنظیمات سرور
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
[L1587] ℹ️ سرور پیدا نشد
[L1588] سرور مورد نظر در سیستم وجود ندارد.
[L1590] ممکن است سرور حذف شده باشد.
```

#### serverDetailView()
**File:** `src/lib/bot/admin.ts`

```
[L1598] 🟢 سالم
[L1598] ⚪ بررسی نشده
[L1598] 🔴 قطع
[L1601] 🔴 ثبت نشده
[L1603] 🟢 فعال و ثبت‌شده
[L1605] 🟡 ثبت‌شده، ولی غیرفعال
[L1606] ⚪ بررسی نشده
[L1609] ⚠️ اتصال سرور قطع است.
[L1611] اتصال این سرور هنوز بررسی نشده است؛ از «🩺 سلامت» استفاده کنید.
[L1613] ⚠️ اشتراک این سرور مشکل دارد. از «⚙️ تنظیمات سرور» بررسی کنید.
[L1615] ⚪ فروش این سرور غیرفعال است.
[L1616] سرور سالم است و آماده فروش.
[L1618] <b>{esc(s.flag)} {esc(s.name)}</b>
[L1619] اطلاعات و وضعیت سرور.
[L1622] 📍 لوکیشن: {esc(s.location)}
[L1623] 🔌 اتصال 3X-UI: {conn}
[L1624] 🛒 فروش: {s.enabled ? "🟢 فعال" : "🔴 غیرفعال"}
[L1625] 💵 قیمت: {fa(s.pricePerGbDayToman)} تومان / گیگابایت / روز
[L1628] 👥 کاربران: {fa(st.users)}
[L1629] 📦 سرویس‌های فعال: {fa(st.active)}
[L1630] 📊 مصرف: {FA_DEC.format(st.usedBytes / 1024 ** 3)} گیگابایت
[L1632] 📡 اشتراک: {sub}
[L1633] 🕒 آخرین بررسی: {s.lastHealthCheck ? when(s.lastHealthCheck) : "هرگز"}
```

#### xOverview()
**File:** `src/lib/bot/admin.ts`

```
[L1689] ⏳ در حال دریافت اطلاعات از 3X-UI
[L1689] سرور {esc(s.name)}
[L1692] 🔄 همگام‌سازی
[L1696] 🟢
[L1696] ⚪
[L1697] {code("#" + x.id)} {esc(x.remark || "بدون نام")}
[L1698] پورت {fa(x.port)}
[L1704] 📡 Inbounds
[L1705] فهرست Inboundهای سرور {esc(s.name)}.
[L1708] هیچ Inboundی در پنل ثبت نشده است.
[L1710] Inbound فروش {code("#" + s.inboundId)} در پنل وجود دارد.
[L1711] Inbound فروش {code("#" + s.inboundId)} در پنل پیدا نشد.
[L1719] 👤 Clients
[L1719] کلاینت‌های سرور {esc(s.name)}.
[L1721] 🔢
[L1721] کل کلاینت‌ها
[L1722] 🟢
[L1722] فعال
[L1723] ⚪
[L1723] غیرفعال
[L1731] 📶 Traffic
[L1731] ترافیک سرور {esc(s.name)}.
[L1733] ⬆️
[L1733] آپلود
[L1734] ⬇️
[L1734] دانلود
[L1735] 📶
[L1735] مجموع
```

**Buttons:**
```
[ 🔄 همگام‌سازی ] → admin:x{kind}:{id}
```

#### parseSubscriptionLines()
**File:** `src/lib/bot/admin.ts`

```
[L1773] دامنه اشتراک نامعتبر است.
[L1776] پورت باید عددی بین ۱ تا ۶۵۵۳۵ باشد.
[L1779] مسیر اشتراک نامعتبر است.
[L1781] بله
[L1783] خیر
[L1786] TLS باید «بله» یا «خیر» باشد.
```

#### SRV_FIXED_SUB()
**File:** `src/lib/bot/admin.ts`

```
[L1807] بله
```

#### SRV_STEP_DEF()
**File:** `src/lib/bot/admin.ts`

```
[L1844] 🖥
[L1845] نام سرور
[L1846] نام سرور را برای شناسایی بفرستید.
[L1847] نام سرور
[L1848] مثال: {code("Germany-01")}
[L1852] 📍
[L1853] لوکیشن سرور
[L1854] شهر یا کشور سرور را بفرستید.
[L1855] لوکیشن
[L1856] مثال: {code("Frankfurt")}
[L1860] 🏳️
[L1861] پرچم
[L1862] ایموجی پرچم کشور را بفرستید.
[L1863] پرچم
[L1864] مثال: 🇩🇪
[L1868] 🌐
[L1869] آدرس پنل
[L1870] آدرس کامل پنل 3X-UI را همراه با پورت بفرستید.
[L1871] آدرس پنل
[L1872] مثال: {code("https://panel.example.com:2053")}
[L1876] 👤
[L1877] نام کاربری پنل
[L1878] نام کاربری ورود به پنل را بفرستید.
[L1879] نام کاربری
[L1880] مثال: {code("admin")}
[L1884] 🔑
[L1885] رمز پنل
[L1886] رمز ورود به پنل را بفرستید.
[L1887] رمز پنل
[L1888] رمز رمزگذاری می‌شود و پیام شما بلافاصله پاک خواهد شد.
[L1892] 🔗
[L1893] دامنه اشتراک
[L1894] دامنه لینک اشتراک را بفرستید.
[L1895] دامنه اشتراک
[L1896] مثال: {code("sub.example.com")}
[L1900] 🔢
[L1901] شماره ورودی (Inbound)
[L1902] شماره Inbound مورد نظر در پنل را بفرستید.
[L1903] شماره ورودی
[L1904] مثال: {code("1")}
[L1908] 💵
[L1909] قیمت
[L1910] قیمت هر گیگابایت در روز را به تومان بفرستید.
[L1911] قیمت
[L1912] مثال: {code("150")}
```

#### srvLoc()
**File:** `src/lib/bot/admin.ts`

```
[L1915] {d.location ?? ""}{d.flag ? ` ${d.flag}` : ""}
```

#### SRV_CANCEL()
**File:** `src/lib/bot/admin.ts`

```
[L1924] ❌ انصراف
```

**Buttons:**
```
[ ❌ انصراف ] → admin:srvwx
```

#### SRV_BACK_TO_LIST()
**File:** `src/lib/bot/admin.ts`

```
[L1925] ↩️ بازگشت
```

**Buttons:**
```
[ ↩️ بازگشت ] → admin:srvs
```

#### srvCurrent()
**File:** `src/lib/bot/admin.ts`

```
[L1931] رمز قبلی ثبت شده است؛ برای حفظ آن همان رمز را دوباره بفرستید.
[L1932] مقدار فعلی: {code(def.key === "sub" && v === "-" ? "همان دامنه پنل" : String(v))} — همین را دوباره بفرستید یا مقدار جدید بدهید.
```

#### srvStepView()
**File:** `src/lib/bot/admin.ts`

```
[L1936] 🧭 مرحله: {fa(step)} از {fa(SRV_STEPS)}
[L1937] 🖥 نام سرور: انتخاب نشده
[L1939] 🖥 نام سرور: {esc(d.name)}
[L1942] 📍 لوکیشن: انتخاب نشده
[L1943] 📍 لوکیشن: {step >= 4 ? srvLoc(d) : esc(d.location)}
[L1945] {def.emoji} {def.label}: انتخاب نشده
[L1948] <b>{def.emoji} {def.title}</b>
[L1951] 💡 {srvCurrent(step, d) ?? def.hint}
[L1953] ⬅️ قبلی
[L1959] 🌐 همان دامنه پنل
```

**Buttons:**
```
[ ⬅️ قبلی ] → admin:srvwb
[ 🌐 همان دامنه پنل ] → admin:srvwd
```

#### srvConfirmView()
**File:** `src/lib/bot/admin.ts`

```
[L1965] <b>✅ بررسی نهایی</b>
[L1966] اطلاعات سرور را بررسی و تأیید کنید.
[L1968] 🖥 نام سرور: {esc(d.name)}
[L1969] 📍 لوکیشن: {srvLoc(d)}
[L1970] 🌐 آدرس پنل: {code(d.url ?? "")}
[L1971] 👤 نام کاربری: {esc(d.user)}
[L1972] 🔑 رمز پنل: ••••••••
[L1973] 🔗 دامنه اشتراک: {code(srvSubHost(d))}
[L1974] 🔢 شماره ورودی: {esc(d.inbound)}
[L1975] 💵 قیمت: {fa(d.price ?? 0)} تومان / گیگابایت / روز
[L1976] 📡 لینک اشتراک: {code(`${srvSubHost(d)}:2096/sub`)}
[L1977] 🔒 رمزنگاری: بله
[L1979] 💡 مقدارهای ثابت (پورت، مسیر، رمزنگاری) را بعداً از «⚙️ تنظیمات سرور» می‌توانید تغییر دهید.
[L1981] ✅ ثبت سرور
[L1981] ✏️ ویرایش
```

**Buttons:**
```
[ ✅ ثبت سرور ] → admin:srvwok
[ ✏️ ویرایش ] → admin:srvwe
```

#### srvAccept()
**File:** `src/lib/bot/admin.ts`

```
[L1992] ⚠️ مقدار خالی است.
[L2001] ⚠️ ایموجی پرچم بفرستید.
[L2005] ⚠️ آدرس باید با http یا https شروع شود.
[L2010] ⚠️ آدرس پنل نامعتبر است.
[L2013] ⚠️ آدرس پنل نباید شامل رمز یا پارامتر باشد.
[L2029] ⚠️ دامنه معتبر بفرستید.
[L2035] ⚠️ فقط عدد بفرستید.
[L2041] ⚠️ فقط عدد بفرستید.
```

#### srvWizardText()
**File:** `src/lib/bot/admin.ts`

```
[L2070] ℹ️ از دکمه‌های زیر پیام استفاده کنید.
```

#### srvQuickText()
**File:** `src/lib/bot/admin.ts`

```
[L2101] ⚠️ تعداد فیلدها نادرست است ({fa(parts.length)} از ۹ فیلد). {SRV_QUICK_FIELDS}
[L2110] {warning} ({SRV_STEP_DEF[step - 1]!.label})
```

#### srvSave()
**File:** `src/lib/bot/admin.ts`

```
[L2131] 🔁 تلاش دوباره
[L2135] ⏳ در حال تست اتصال
[L2135] ورود به پنل و بررسی Inbound…
[L2165] 🔴 اتصال به پنل ناموفق بود
[L2166] سرور ثبت نشد.
[L2167] ⚠️
[L2167] خطا
[L2168] اطلاعات را بررسی کنید و دوباره تلاش کنید.
[L2190] <b>✅ سرور ثبت شد</b>
[L2191] 🖥 نام سرور: {esc(d.name)}
📍 لوکیشن: {srvLoc(d)}
[L2192] 💡 می‌توانید از بخش «🖥 سرورها» آن را مدیریت کنید.
```

**Buttons:**
```
[ 🔁 تلاش دوباره ] → admin:srvwok
```

#### SRV_QUICK_FIELDS()
**File:** `src/lib/bot/admin.ts`

```
[L2200] نام | لوکیشن | پرچم | آدرس پنل | نام کاربری | رمز | دامنهٔ اشتراک (یا -) | شماره ورودی | قیمت
```

#### srvQuickPrompt()
**File:** `src/lib/bot/admin.ts`

```
[L2203] ⚡ افزودن سریع سرور
[L2204] یک خط با `|` جدا شده بفرستید؛ دقیقاً به همین ترتیب:
[L2207] مثال: {code("Germany-01 | Frankfurt | 🇩🇪 | https://panel.example.com:2053 | admin | Secret123 | - | 1 | 150")} — دامنهٔ اشتراک را «-» بگذارید تا همان آدرس پنل استفاده شود.
```

#### srvWizardRoute()
**File:** `src/lib/bot/admin.ts`

```
[L2221] ➕ افزودن سرور
[L2222] روش افزودن سرور جدید را انتخاب کنید.
[L2225] «مرحله به مرحله» شما را قدم‌به‌قدم راهنمایی می‌کند؛ «افزودن سریع» همهٔ اطلاعات را در یک خط می‌گیرد.
[L2230] 🧙 مرحله به مرحله
[L2231] ⚡ افزودن سریع
[L2240] ⚠️ حساب مدیر پیدا نشد
[L2240] ابتدا /start را ارسال کنید.
[L2248] ⚠️ حساب مدیر پیدا نشد
[L2248] ابتدا /start را ارسال کنید.
[L2262] ❌ عملیات لغو شد.
```

**Buttons:**
```
[ 🧙 مرحله به مرحله ] → admin:srvaddw
[ ⚡ افزودن سریع ] → admin:srvaq
```

#### FR()
**File:** `src/lib/bot/admin.ts`

```
[L2299] {emoji} {label} : {typeof value === "number" ? fa(value) : value}
```

#### userLink()
**File:** `src/lib/bot/admin.ts`

```
[L2303] <a href="tg://user?id={esc(u.telegramId)}">{payUserName(u)}</a>
```

#### span()
**File:** `src/lib/bot/admin.ts`

```
[L2313] {fa(m)} دقیقه
[L2315] {fa(Math.floor(m / 60))} ساعت
[L2316] {fa(Math.floor(m / 1440))} روز
```

#### financeSummaryText()
**File:** `src/lib/bot/admin.ts`

```
[L2345] 💰 مالی
[L2346] خلاصه‌ی امروز و وضعیت پرداخت‌ها.
[L2349] 💵
[L2349] فروش امروز
[L2350] 🟡
[L2350] پرداخت در انتظار
[L2350] {nOr(s.pending)} ({mOr(s.pendingAmount)})
[L2351] 👛
[L2351] مجموع کیف پول‌ها
[L2352] 🔁
[L2352] بازگشت وجه این ماه
[L2353] 📈
[L2353] روند ۷ روز اخیر
[L2358] بخشی از اطلاعات الان در دسترس نیست و با «—» نشان داده شده است. چند ثانیه بعد دوباره بروزرسانی کنید.
[L2360] پرداخت‌های در انتظار را زودتر بررسی کنید.
```

#### financeKb()
**File:** `src/lib/bot/admin.ts`

```
[L2406] {KEEP_ROW}💳 پرداخت‌ها
[L2407] 🧾 تراکنش‌ها
[L2410] {KEEP_ROW}👛 کیف پول
[L2411] ↩️ بازگشت وجه
[L2414] {KEEP_ROW}📈 گزارش مالی
[L2415] ⚙️ تنظیمات کارت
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
[L2424] 👛 کیف پول کاربران
[L2425] وضعیت کلی موجودی کیف پول‌های تمام کاربران.
[L2428] 👛
[L2428] مجموع موجودی
[L2429] 💵
[L2429] مجموع واریزی‌های امروز
[L2430] 💵
[L2430] مجموع برداشت‌های امروز
[L2433] برای شارژ یا کسر موجودی یک کاربر خاص، از پروفایل همان کاربر استفاده کنید.
```

#### refundList()
**File:** `src/lib/bot/admin.ts`

```
[L2473] ↩️ بازگشت‌های وجه
[L2474] فهرست سفارش‌هایی که لغو و مبلغشان بازگردانده شده است.
[L2477] 🔁
[L2477] بازگشت این ماه
[L2478] 📄
[L2478] صفحه
[L2478] {fa(page + 1)} از {fa(pages(total, TX_PAGE))}
[L2481] هر بازگشت وجه از طریق لغو سفارش ثبت می‌شود.
[L2484] ℹ️ هنوز بازگشت وجهی ثبت نشده است
[L2487] با لغو اولین سفارش، در همین‌جا نشان داده می‌شود.
[L2495] {KEEP_ROW}{txRowLabel(t)}
```

#### finPager()
**File:** `src/lib/bot/admin.ts`

```
[L2507] ⬅️ قبلی
[L2507] {base}:{page - 1}
[L2508] بعدی ➡️
[L2508] {base}:{page + 1}
[L2509] {KEEP_ROW}{row[0][0]}
```

#### pendingListText()
**File:** `src/lib/bot/admin.ts`

```
[L2517] ⏳ رسیدهای در انتظار
[L2518] ✅ همه‌ی رسیدها بررسی شده‌اند.
[L2520] رسید جدید که برسد، فوراً برای شما اعلان می‌آید.
[L2523] ⏳ رسیدهای در انتظار
[L2524] پرداخت‌هایی که منتظر تأیید شما هستند.
[L2525] 📥
[L2525] تعداد
[L2525] ⏱
[L2525] قدیمی‌ترین
[L2526] برای بررسی، روی رسید بزنید.
```

#### pendingList()
**File:** `src/lib/bot/admin.ts`

```
[L2565] {KEEP_ROW}{p.public_id} · {fa(Number(p.amount_toman))} · {span(new Date(p.created_at))}
```

**Buttons:**
```
[ {KEEP_ROW}{p.public_id} · {fa(Number(p.amount_toman))} · {span(new Date(p.created_at))} ] → admin:pay:{p.id}
```

#### TX_FILTERS()
**File:** `src/lib/bot/admin.ts`

```
[L2577] 🧾 تراکنش‌های امروز
[L2578] 🧾 تراکنش‌های ۷ روز اخیر
[L2579] ✅ تراکنش‌های موفق
[L2580] ❌ تراکنش‌های ناموفق
[L2582] ⏳ تراکنش‌های در انتظار
[L2585] 📆 تراکنش‌های این ماه
```

#### txEmoji()
**File:** `src/lib/bot/admin.ts`

```
[L2589] ✅
[L2591] ⏳
[L2592] ❌
```

#### transactionsSummaryText()
**File:** `src/lib/bot/admin.ts`

```
[L2595] 🧾 تراکنش‌ها
[L2596] مشاهده، جستجو و خروجی گرفتن از تراکنش‌های مالی.
[L2599] 📅
[L2599] امروز
[L2600] 🗓
[L2600] ۷ روز اخیر
[L2601] 📆
[L2601] این ماه
[L2604] برای بررسی دقیق‌تر از فیلتر یا جستجو استفاده کنید.
```

#### transactionsHomeKb()
**File:** `src/lib/bot/admin.ts`

```
[L2610] {KEEP_ROW}📅 امروز
[L2611] 🗓 ۷ روز اخیر
[L2614] {KEEP_ROW}📆 این ماه
[L2615] 🎯 بازه دلخواه
[L2618] {KEEP_ROW}🧮 فیلتر نوع
[L2619] 🔍 جستجو
[L2621] {KEEP_ROW}📤 خروجی
[L2622] {KEEP_ROW}🔙 بازگشت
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
[L2645] 🧾 تراکنش‌های کاربر
[L2648] 🧾 تراکنش‌های بازه دلخواه
[L2668] 🧾 تراکنش‌ها
[L2668] موردی با این فیلتر پیدا نشد.
[L2668] فیلتر یا بازه را عوض کنید.
[L2676] 📄
[L2676] صفحه
[L2676] {fa(page + 1)} از {fa(pages(total))}
[L2677] برای دیدن جزئیات، روی تراکنش بزنید.
[L2682] {KEEP_ROW}{txEmoji(p.status)} {p.public_id} · {fa(Number(p.amount_toman))}
```

**Buttons:**
```
[ {KEEP_ROW}{txEmoji(p.status)} {p.public_id} · {fa(Number(p.amount_toman))} ] → admin:pay:{p.id}
```

#### TX_SEARCH()
**File:** `src/lib/bot/admin.ts`

```
[L2692] 🔍 جستجوی تراکنش
[L2693] شناسه (مثل AX-482917) یا آیدی عددی کاربر را بفرستید.
[L2695] حروف کوچک و بزرگ فرقی ندارد.
```

#### TX_NOT_FOUND()
**File:** `src/lib/bot/admin.ts`

```
[L2698] ⚠️ نتیجه‌ای پیدا نشد
[L2699] شناسه یا آیدی واردشده در سیستم نیست.
[L2701] فرمت درست: AX-482917
```

#### TX_CUSTOM_PROMPT()
**File:** `src/lib/bot/admin.ts`

```
[L2704] 🎯 بازه دلخواه
[L2705] تاریخ شروع و پایان شمسی را در دو خط بفرستید.
[L2707] مثال: ۱۴۰۵/۰۹/۰۱ و در خط بعد ۱۴۰۵/۰۹/۱۲
```

#### cell()
**File:** `src/lib/bot/admin.ts`

```
[L2719] '{text}
[L2720] "{safe.replace(/"/g, '""')}"
```

#### transactionsCsv()
**File:** `src/lib/bot/admin.ts`

```
[L2725] شناسه
[L2725] تاریخ
[L2725] ساعت
[L2725] مبلغ (تومان)
[L2725] وضعیت
[L2725] روش پرداخت
```

#### exportTransactions()
**File:** `src/lib/bot/admin.ts`

```
[L2758] 📤 خروجی تراکنش‌ها
[L2759] هنوز تراکنشی برای خروجی گرفتن ثبت نشده است.
[L2761] پس از ثبت تراکنش دوباره تلاش کنید.
[L2772] 📤 خروجی تراکنش‌ها
[L2773] فهرست تراکنش‌های مالی.
[L2774] 🧾
[L2774] تعداد
[L2775] فایل را برای بررسی تراکنش‌ها نگه دارید.
```

#### REPORT_RANGES()
**File:** `src/lib/bot/admin.ts`

```
[L2784] امروز
[L2785] دیروز
[L2786] ۷ روز
[L2787] این ماه
```

#### revenueReportText()
**File:** `src/lib/bot/admin.ts`

```
[L2802] 📊 گزارش درآمد
[L2803] در این بازه پرداختی ثبت نشده است.
[L2805] بازه‌ی دیگری را امتحان کنید.
[L2809] 📊 گزارش درآمد · {label}
[L2813] 📈
[L2813] درآمد خالص
[L2813] <b>{money(net)}</b>
[L2814] 🛒
[L2814] فروش خرید جدید
[L2815] 🔄
[L2815] فروش تمدید
[L2816] 🎟
[L2816] تخفیف‌های اعمال‌شده
[L2817] ↩️
[L2817] برگشت وجه
[L2817] ‎−{fa(r.refunds)} تومان
[L2818] 🧾
[L2818] تعداد پرداخت موفق
[L2819] 💳
[L2819] شارژ کیف‌پول
[L2820] 🎁
[L2820] پاداش دعوت پرداخت‌شده
[L2825] برای بازه‌ی قبل داده‌ای برای مقایسه نیست.
[L2826] مقایسه با بازه‌ی قبل: ‎{cmp >= 0 ? "+" : "−"}{fa(Math.abs(cmp))}٪
```

#### revenueReport()
**File:** `src/lib/bot/admin.ts`

```
[L2836] 📊 گزارش درآمد
[L2837] بازه‌ی گزارش را انتخاب کنید.
[L2839] درآمد خالص = فروش منهای برگشت وجه.
[L2843] {KEEP_ROW}📅 امروز
[L2844] 🗓 دیروز
[L2847] {KEEP_ROW}📆 ۷ روز
[L2848] 🗓 این ماه
[L2891] {KEEP_ROW}📆 تغییر بازه
[L2902] ⚠️ گزارش ساخته نشد
[L2903] محاسبه با خطا روبه‌رو شد.
[L2905] چند لحظه بعد دوباره تلاش کنید.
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
[L2915] ♻️ سرویس شما تمدید شد
[L2916] سرویس شما توسط مدیریت تمدید شد. ✅
[L2919] 🆔
[L2919] شناسه سرویس
[L2920] ➕
[L2920] مدت تمدید
[L2920] {fa(days)} روز
[L2921] 📅
[L2921] پایان جدید
[L2924] می‌توانید مصرف و جزئیات سرویس را از دکمه‌های زیر ببینید.
```

#### renewalNoticeKb()
**File:** `src/lib/bot/admin.ts`

```
[L2929] {KEEP_ROW}📦 جزئیات سرویس
[L2930] 🔙 بازگشت
```

**Buttons:**
```
[ {KEEP_ROW}📦 جزئیات سرویس ] → service:view:{serviceId}
[ 🔙 بازگشت ] → menu:services
```

#### PAY_LIST_STATUS()
**File:** `src/lib/bot/admin.ts`

```
[L2936] ✅
[L2936] تأییدشده
[L2937] 🟡
[L2937] در انتظار
[L2938] 🔴
[L2938] ردشده
[L2939] 🟡
[L2939] در انتظار رسید
[L2940] ⚪
[L2940] منقضی
```

#### paymentListLabel()
**File:** `src/lib/bot/admin.ts`

```
[L2943] ⚪
[L2944] {e} | {l} | {publicId}
```

#### paymentsListText()
**File:** `src/lib/bot/admin.ts`

```
[L2955] ℹ️ پرداختی ثبت نشده است
[L2958] با ثبت اولین پرداخت کارت‌به‌کارت، در همین‌جا نشان داده می‌شود.
[L2961] 💳 پرداخت‌ها
[L2962] فهرست پرداخت‌های کارت‌به‌کارت کاربران.
[L2965] 🟡
[L2965] در انتظار
[L2966] ✅
[L2966] تأییدشده
[L2967] 🔴
[L2967] ردشده
[L2968] 📄
[L2968] صفحه
[L2968] {fa(page + 1)} از {fa(pages(total))}
[L2971] برای بررسی رسید و تأیید یا رد، روی هر پرداخت بزنید.
```

#### paymentsListKb()
**File:** `src/lib/bot/admin.ts`

```
[L2981] ⬅️ قبلی
[L2981] {base}:{page - 1}
[L2982] بعدی ➡️
[L2982] {base}:{page + 1}
[L2983] {KEEP_ROW}{pager[0][0]}
[L2986] {KEEP_ROW}🟡 در انتظار
[L2987] ✅ تأییدشده
[L2990] {KEEP_ROW}🔴 ردشده
[L2991] همه
[L2994] {KEEP_ROW}{paymentListLabel(p.status, p.public_id)}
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
[L3036] رسید نامعتبر است
[L3037] مبلغ مطابقت ندارد
[L3038] پرداخت نشده
[L3039] رسید تکراری
[L3040] واریز به کارت دیگری
```

#### adminName()
**File:** `src/lib/bot/admin.ts`

```
[L3051] {r.first_name} {r.last_name ?? ""}
```

#### payUserName()
**File:** `src/lib/bot/admin.ts`

```
[L3054] {u.firstName} {u.lastName ?? ""}
```

#### alreadyHandled()
**File:** `src/lib/bot/admin.ts`

```
[L3056] تأیید
[L3056] رد
[L3056] بررسی
[L3062] ⚠️ قبلاً رسیدگی شده
[L3063] این پرداخت را «{reviewer}» در {at} {verb} کرده است.
[L3065] برای جزئیات دوباره وارد شوید.
[L3067] 🧾 جزئیات پرداخت
```

**Buttons:**
```
[ 🧾 جزئیات پرداخت ] → admin:pay:{p.id}
```

#### paymentDetail()
**File:** `src/lib/bot/admin.ts`

```
[L3095] ℹ️ پرداخت پیدا نشد
[L3095] این پرداخت وجود ندارد.
[L3095] شناسهٔ پرداخت را بررسی کنید.
[L3100] ⚪
[L3104] 🧾 جزئیات پرداخت
[L3105] اطلاعات کامل این پرداخت کارت‌به‌کارت.
[L3108] 🆔
[L3108] پرداخت
[L3109] 👤
[L3109] کاربر
[L3110] 💰
[L3110] مبلغ
[L3111] 💳
[L3111] کارت مقصد
[L3111] {esc(card.bank)} · {last4(card.cardNumber)}
[L3112] وضعیت
[L3113] 📅
[L3113] ثبت
[L3114] 📝
[L3114] دلیل
[L3119] رسید را بررسی و تأیید یا رد کنید.
[L3120] برای بررسی سابقه، پروفایل کاربر را ببینید.
[L3126] {KEEP_ROW}✅ تأیید
[L3127] ❌ رد
[L3130] {KEEP_ROW}🖼️ مشاهده رسید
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
[L3140] ℹ️ پرداخت پیدا نشد
[L3140] این پرداخت وجود ندارد.
[L3140] شناسهٔ پرداخت را بررسی کنید.
[L3148] ⚠️ تأیید پرداخت
[L3149] لطفاً جزئیات را بررسی و تأیید کنید.
[L3152] 👤
[L3152] کاربر
[L3153] 💰
[L3153] مبلغ
[L3154] 🧾
[L3154] کد پیگیری
[L3157] با تأیید، مبلغ خودکار به کیف پول کاربر اضافه می‌شود.
[L3160] ✅ بله، تأیید می‌کنم
[L3161] ❌ انصراف
```

**Buttons:**
```
[ ✅ بله، تأیید می‌کنم ] → admin:payokc:{p.id}
[ ❌ انصراف ] → admin:pay:{p.id}
```

#### approvePayment()
**File:** `src/lib/bot/admin.ts`

```
[L3194] ✅ پرداخت تأیید شد
[L3195] مبلغ زیر به کیف پول کاربر اضافه می‌شود.
[L3198] 👤
[L3198] کاربر
[L3199] 💰
[L3199] مبلغ
[L3200] 👛
[L3200] موجودی بعد از شارژ
[L3201] 🕐
[L3201] زمان
[L3205] این عملیات در لاگ ثبت می‌شود.
[L3206] پرداخت ثبت شد ولی پیام به کاربر نرسید؛ موجودی او بدون مشکل شارژ شد.
[L3213] {KEEP_ROW}👤 پروفایل کاربر
```

**Buttons:**
```
[ {KEEP_ROW}👤 پروفایل کاربر ] → admin:u:{p.userId}
```

#### rejectPayment()
**File:** `src/lib/bot/admin.ts`

```
[L3285] ❌ پرداخت رد شد
[L3289] 👤
[L3289] کاربر
[L3290] 💰
[L3290] مبلغ
[L3291] 📝
[L3291] دلیل
[L3294] دلیل برای کاربر ارسال شد.
[L3294] پرداخت رد شد ولی پیام به کاربر نرسید.
[L3304] {KEEP_ROW}👤 پروفایل کاربر
```

**Buttons:**
```
[ {KEEP_ROW}👤 پروفایل کاربر ] → admin:u:{p.userId}
```

#### BANKS()
**File:** `src/lib/bot/admin.ts`

```
[L3311] ملی
[L3312] ملت
[L3313] صادرات
[L3314] پاسارگاد
[L3315] سامان
[L3316] سایر
```

#### maskCard()
**File:** `src/lib/bot/admin.ts`

```
[L3319] •••• {num.slice(-4).replace(/\d/g, (d) => String.fromCharCode(0x06f0 + Number(d)))}
```

#### payConfig()
**File:** `src/lib/bot/admin.ts`

```
[L3328] ⚙️ تنظیمات کارت پذیرنده
[L3329] هنوز کارتی برای دریافت پرداخت ثبت نشده است.
[L3331] با دکمهٔ زیر، کارت خود را ثبت کنید.
[L3333] ➕ ثبت کارت
[L3341] ⚙️ تنظیمات کارت پذیرنده
[L3342] اطلاعات کارت دریافت پرداخت و قوانین سفارش را مدیریت کنید.
[L3345] 💳
[L3345] شماره کارت
[L3346] 👤
[L3346] صاحب کارت
[L3347] 🟢
[L3347] ⚪
[L3347] وضعیت
[L3347] فعال
[L3347] غیرفعال
[L3348] 📉
[L3348] حداقل سفارش
[L3349] 📈
[L3349] حداکثر سفارش
[L3350] ⏳
[L3350] مهلت پرداخت
[L3350] {fa(s.windowMinutes)} دقیقه
[L3353] کاربران این کارت را برای واریز می‌بینند.
[L3357] {KEEP_ROW}✏️ ویرایش کارت
[L3359] ⚪ غیرفعال کردن
[L3360] 🟢 فعال کردن
[L3363] {KEEP_ROW}📉 حداقل
[L3364] 📈 حداکثر
[L3366] ⏳ مهلت پرداخت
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
[L3376] 💳 کارت‌ها
[L3377] کارت‌های دریافت پرداخت.
[L3378] 🔢
[L3378] تعداد
[L3379] یک کارت را انتخاب کنید.
[L3379] هنوز کارتی ثبت نشده است.
[L3383] {c.enabled ? "🟢" : "⚪"} {c.bank} · {last4(c.cardNumber)}
[L3385] ➕ افزودن کارت
```

**Buttons:**
```
[ {c.enabled ? "🟢" : "⚪"} {c.bank} · {last4(c.cardNumber)} ] → admin:card:{c.id}
[ ➕ افزودن کارت ] → admin:cardadd
```

#### cardDetail()
**File:** `src/lib/bot/admin.ts`

```
[L3394] 💳 {esc(c.bank)} · {last4(c.cardNumber)}
[L3395] 💳
[L3395] شماره کارت
[L3396] 👤
[L3396] صاحب کارت
[L3397] 🟢
[L3397] وضعیت
[L3397] فعال
[L3397] غیرفعال
[L3398] 💰
[L3398] دریافتی کل
[L3399] 🧾
[L3399] تعداد پرداخت
[L3403] ✏️ ویرایش
[L3405] ⚪ غیرفعال کردن
[L3406] 🟢 فعال کردن
[L3408] 🗑️ حذف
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
[L3415] ✅ کارت ذخیره شود؟
[L3419] 💳
[L3419] شماره کارت
[L3420] 👤
[L3420] صاحب کارت
[L3421] 🏦
[L3421] بانک
[L3424] بعد از ذخیره، این کارت برای دریافت پرداخت نمایش داده می‌شود.
```

#### bankKb()
**File:** `src/lib/bot/admin.ts`

```
[L3429] ملی
[L3430] ملت
[L3431] صادرات
[L3434] پاسارگاد
[L3435] سامان
[L3436] سایر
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
[L3461] 🖼️ رسید پرداخت
[L3462] 🆔
[L3462] پرداخت
[L3462] 💰
[L3462] مبلغ
[L3508] ❌ رد پرداخت
[L3509] دلیل رد را انتخاب کنید.
[L3511] دلیل انتخاب‌شده مستقیم برای کاربر ارسال می‌شود.
[L3515] {KEEP_ROW}💰 مبلغ مطابقت ندارد
[L3516] 🧾 رسید نامعتبر است
[L3518] {KEEP_ROW}💳 واریز به کارت دیگری
[L3519] ✏️ دلیل دلخواه
[L3586] ⚠️ تأیید رد پرداخت
[L3587] پرداخت زیر رد شود؟ دلیل برای کاربر ارسال می‌شود.
[L3590] 👤
[L3590] کاربر
[L3591] 💰
[L3591] مبلغ
[L3592] 📝
[L3592] دلیل
[L3595] پس از تأیید، این دلیل برای کاربر ارسال می‌شود.
[L3598] ❌ بله، رد کن
[L3599] ↩️ انصراف
[L3612] ✏️ دلیل رد
[L3612] دلیل را بنویسید و بفرستید.
[L3612] حداکثر ۲۰۰ کاراکتر.
[L3640] ⚠️ شارژ کیف‌پول بسته می‌شود
[L3641] با خاموش‌کردن کارت‌به‌کارت، هیچ روشی برای شارژ باقی نمی‌ماند.
[L3643] مطمئن هستید؟
[L3646] {KEEP_ROW}✅ بله، خاموش شود
[L3647] ❌ انصراف
[L3666] 📉 حداقل سفارش
[L3666] حداقل مبلغ سفارش را به تومان بفرستید.
[L3666] مثال: 50000
[L3672] 📈 حداکثر سفارش
[L3672] حداکثر مبلغ سفارش را به تومان بفرستید.
[L3672] مثال: 5000000
[L3679] ⏳ مهلت پرداخت
[L3680] مهلت پرداخت را به دقیقه بفرستید.
[L3682] بین ۵ تا ۱۸۰ دقیقه؛ مثال: 30
[L3698] 💳 شماره کارت
[L3699] شماره‌ی ۱۶ رقمی کارت را بفرستید.
[L3701] با اعداد فارسی یا انگلیسی، بدون فاصله.
[L3711] 💳 شماره کارت
[L3712] شماره‌ی ۱۶ رقمی کارت را بفرستید.
[L3714] با اعداد فارسی یا انگلیسی، بدون فاصله.
[L3728] ⚠️ غیرفعالسازی کارت
[L3729] کارت {esc(card.bank)} · {last4(card.cardNumber)} غیرفعال شود؟ کاربران دیگر نمی‌توانند با این کارت پرداخت کنند.
[L3731] می‌توانید بعداً دوباره فعالش کنید.
[L3734] ⚪ تأیید غیرفعال‌سازی
[L3735] ❌ انصراف
[L3771] ✅ کارت غیرفعال شد
[L3774] تا فعالسازی دوباره، کاربران این کارت را نمی‌بینند.
[L3791] ⚠️ حذف ممکن نیست
[L3792] {fa(open)} پرداخت باز روی این کارت ثبت شده است.
[L3793] ابتدا پرداخت‌ها را بررسی کنید یا کارت را غیرفعال کنید.
[L3803] ⚠️ حذف کارت
[L3804] آیا از حذف کارت {esc(card.bank)} · {last4(card.cardNumber)} مطمئن هستید؟
[L3805] سابقه‌ی پرداخت‌ها حفظ می‌شود.
[L3808] 🗑️ تأیید حذف
[L3809] ❌ انصراف
[L3824] ✅ کارت حذف شد
[L3824] کارت {esc(card.bank)} · {last4(card.cardNumber)} حذف شد.
[L3842] ⌛ زمان عملیات تمام شد
[L3843] دوباره از ثبت کارت شروع کنید.
[L3845] از دکمهٔ «➕ ثبت کارت» دوباره شروع کنید.
[L3847] ➕ ثبت کارت
[L3859] ✅ ذخیره
[L3877] ⌛ زمان عملیات تمام شد
[L3878] دوباره از ثبت کارت شروع کنید.
[L3880] از دکمهٔ «➕ ثبت کارت» دوباره شروع کنید.
[L3882] ➕ ثبت کارت
[L3919] ✅ کارت ذخیره شد
[L3923] 🏦
[L3923] بانک
[L3924] 💳
[L3924] شماره
[L3925] 👤
[L3925] صاحب کارت
[L3928] این کارت از الان برای پرداخت‌های جدید نمایش داده می‌شود.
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
[L3953] یک عدد مثبت بفرستید.
[L3954] حداقل باید کمتر از حداکثر باشد.
[L3955] حداکثر باید بیشتر از حداقل باشد.
[L3956] مهلت باید بین ۵ تا ۱۸۰ دقیقه باشد.
```

#### cardText()
**File:** `src/lib/bot/admin.ts`

```
[L3978] ⚠️ دلیل نامعتبر
[L3978] دلیل باید بین ۱ تا ۲۰۰ کاراکتر باشد.
[L3978] دوباره بفرستید.
[L3991] ⚠️ دلیل نامعتبر
[L3991] دلیل باید بین ۱ تا ۲۰۰ کاراکتر باشد.
[L3991] دوباره بفرستید.
[L4010] admin:paynocustom:{m[1]}:{Buffer.from(reason, "utf8").toString("base64")}
[L4015] ⚠️ تأیید رد پرداخت
[L4016] پرداخت زیر رد شود؟ دلیل برای کاربر ارسال می‌شود.
[L4019] 👤
[L4019] کاربر
[L4020] 💰
[L4020] مبلغ
[L4021] 📝
[L4021] دلیل
[L4024] پس از تأیید، این دلیل برای کاربر ارسال می‌شود.
[L4026] ❌ بله، رد کن
[L4026] ↩️ انصراف
[L4040] ⚠️ مقدار نامعتبر
[L4043] دوباره بفرستید، مثال: 30
[L4043] عدد دیگری بفرستید.
[L4061] حداقل سفارش جدید
[L4063] حداکثر سفارش جدید
[L4064] مهلت پرداخت جدید
[L4065] 📉
[L4065] 📈
[L4065] ⏳
[L4069] ✅ تنظیمات ذخیره شد
[L4071] {fa(value)} دقیقه
[L4072] از پرداخت بعدی اعمال می‌شود.
[L4072] از سفارش بعدی اعمال می‌شود.
[L4086] ⚠️ شماره کارت نامعتبر
[L4087] شماره‌ی کارت باید ۱۶ رقم باشد.
[L4089] فقط عدد، بدون فاصله یا خط فاصله.
[L4102] 👤 نام صاحب کارت
[L4103] نام و نام خانوادگی صاحب کارت را بنویسید.
[L4105] دقیقاً مطابق نام ثبت‌شده روی کارت باشد.
[L4129] 🏦 بانک
[L4130] نام بانک را بنویسید یا انتخاب کنید.
[L4132] اگر بانک در لیست نیست، نامش را تایپ کنید.
[L4157] ✅ ذخیره
[L4175] ✅ کارت ذخیره شد
[L4175] نام صاحب کارت تغییر کرد.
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
[L4192] 🧾 مدیریت سفارش‌ها
[L4193] پیگیری و مدیریت سفارش‌های کاربران.
[L4196] 🧾
[L4196] کل سفارش‌ها
[L4197] 💵
[L4197] پرداخت‌شده
[L4198] 🟡
[L4198] در حال پردازش
[L4199] ✅
[L4199] تکمیل‌شده
[L4200] 🔴
[L4200] ناموفق
[L4204] هنوز سفارشی ثبت نشده است.
[L4206] {fa(failed)} سفارش ناموفق نیازمند بررسی است.
[L4208] {fa(proc)} سفارش در حال پردازش است.
[L4209] همه سفارش‌ها با موفقیت پردازش شده‌اند.
[L4213] 📋 همه سفارش‌ها
[L4214] 💵 پرداخت‌شده
[L4217] 🟡 در حال پردازش
[L4218] 🔴 ناموفق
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
[L4226] 📋 همه سفارش‌ها
[L4227] 💵 سفارش‌های پرداخت‌شده
[L4228] 🟡 سفارش‌های در حال پردازش
[L4229] 🔴 سفارش‌های ناموفق
```

#### ordersList()
**File:** `src/lib/bot/admin.ts`

```
[L4245] 🧾 سفارش‌ها
[L4246] فهرست سفارش‌ها، جدیدترین اول.
[L4248] برای مشاهده جزئیات روی هر سفارش بزنید.
[L4248] سفارشی در این بخش وجود ندارد.
```

**Buttons:**
```
[ {orderItemLabel(s.publicId, s.status)} ] → admin:o:{s.id}
```

#### orderDetail()
**File:** `src/lib/bot/admin.ts`

```
[L4267] ℹ️ سفارش پیدا نشد
[L4267] سفارش مورد نظر در سیستم وجود ندارد.
[L4277] 📦 جزئیات سرویس
[L4279] ↩️ لغو و بازگشت وجه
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
[L4293] 🟡
[L4293] در حال پردازش
[L4295] 🔴
[L4295] ناموفق
[L4297] ⚪
[L4297] متوقف
[L4298] ✅
[L4298] تکمیل‌شده
[L4299] ⚪
[L4299] ⚪
[L4299] ثبت نشده
[L4301] 🧾 جزئیات سفارش
[L4302] اطلاعات کامل این سفارش.
[L4305] 🆔
[L4305] شناسه
[L4306] 👤
[L4306] کاربر
[L4306] #{s.userId}
[L4307] 🖥
[L4307] سرور
[L4307] {esc(srv.flag)} {esc(srv.name)}
[L4310] 📶
[L4310] حجم
[L4311] 📅
[L4311] مدت
[L4311] {fa(s.durationDays)} روز
[L4312] 💵
[L4312] مبلغ
[L4312] ثبت نشده
[L4315] پرداخت
[L4318] راه‌اندازی
[L4319]  ({esc(s.provisioningError)})
[L4321] سفارش
[L4325] می‌توانید سفارش را لغو و مبلغ را به کیف پول کاربر برگردانید.
[L4327] این سفارش ناموفق بوده است.
[L4328] این سفارش پردازش شده است.
```

#### RS()
**File:** `src/lib/bot/admin.ts`

```
[L4335] {emoji} {label}: {typeof value === "number" ? fa(value) : value || "—"}
```

#### tkE()
**File:** `src/lib/bot/admin.ts`

```
[L4336] ⚪
```

#### PRIO_E()
**File:** `src/lib/bot/admin.ts`

```
[L4338] ⚪
[L4338] 🟡
[L4338] 🟠
[L4338] 🔴
```

#### prioE()
**File:** `src/lib/bot/admin.ts`

```
[L4339] ⚪
```

#### thisTicket()
**File:** `src/lib/bot/admin.ts`

```
[L4341] 📋 همین درخواست
```

**Buttons:**
```
[ 📋 همین درخواست ] → admin:t:{id}
```

#### TM()
**File:** `src/lib/bot/admin.ts`

```
[L4352] <b>{title.slice(0, space)} {title.slice(space + 1)}</b>
[L4354] <blockquote>{esc(quote)}</blockquote>
```

#### ticketCodeRow()
**File:** `src/lib/bot/admin.ts`

```
[L4358] 🔖
[L4358] کد درخواست
```

#### ticketSavedKb()
**File:** `src/lib/bot/admin.ts`

```
[L4361] 📋 درخواست بعدی
```

**Buttons:**
```
[ 📋 درخواست بعدی ] → admin:tnext
```

#### ticketNotFound()
**File:** `src/lib/bot/admin.ts`

```
[L4364] ⚠️ درخواست یافت نشد
[L4365] این درخواست حذف شده یا قابل دسترس نیست.
[L4367] به فهرست درخواست‌ها برگردید.
```

#### ticketNotFoundKb()
**File:** `src/lib/bot/admin.ts`

```
[L4369] 📋 درخواست‌ها
```

**Buttons:**
```
[ 📋 درخواست‌ها ] → admin:sup
```

#### ticketWaiting()
**File:** `src/lib/bot/admin.ts`

```
[L4374] {fa(minutes)} دقیقه
[L4376] {fa(Math.floor(minutes / 60))} ساعت
[L4377] {fa(Math.floor(minutes / 1440))} روز
```

#### btn()
**File:** `src/lib/bot/admin.ts`

```
[L4386] {tkE(s)} {tkL(s)}
```

**Buttons:**
```
[ {tkE(s)} {tkL(s)} ] → admin:tl:{s}:0
```

#### supportHome()
**File:** `src/lib/bot/admin.ts`

```
[L4389] <b>💬 مرکز پشتیبانی</b>

مدیریت درخواست‌های پشتیبانی کاربران.
یکی از وضعیت‌ها را انتخاب کنید.

💡 در صورت وجود درخواست جدید، اطلاع داده می‌شود.
```

#### tWhen()
**File:** `src/lib/bot/admin.ts`

```
[L4401] ‏{JTIME.format(d)} | {JDATE.format(d)}
```

#### ticketsList()
**File:** `src/lib/bot/admin.ts`

```
[L4413] <b>{tkE(status)} درخواست‌های {tkL(status)}</b>
[L4415] {title}

درخواستی در این وضعیت وجود ندارد.
[L4420] ⬅️ قبلی
[L4420] admin:tl:{status}:{page - 1}
[L4421] ➡️ بعدی
[L4421] admin:tl:{status}:{page + 1}
[L4424] {title}

تعداد: <b>{fa(total)}</b>
صفحه: {fa(page + 1)} از {fa(Math.max(1, Math.ceil(total / TPAGE)))}
[L4428] {t.publicId} | {cut15(nm.get(t.userId) ?? "—")} | {JTIME.format(t.createdAt)}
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
[L4441] ✍️ پاسخ
[L4442] ⏳ در حال بررسی
[L4445] ✅ حل‌شده
[L4446] ⚪ بستن
[L4448] 👤 پروفایل کاربر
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
[L4480] <b>🎫 درخواست {t.publicId}</b>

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
[L4489] ℹ️ درخواست پیدا نشد
[L4489] درخواست مورد نظر در سیستم وجود ندارد.
```

#### userHomeKb()
**File:** `src/lib/bot/admin.ts`

```
[L4490] 🏠 منوی اصلی
```

**Buttons:**
```
[ 🏠 منوی اصلی ] → menu:home
```

#### notifyAdminsNewTicket()
**File:** `src/lib/bot/admin.ts`

```
[L4499] 🎫 درخواست پشتیبانی جدید
[L4500] یک کاربر درخواست پشتیبانی جدید ثبت کرد.
[L4503] 👤
[L4503] کاربر
[L4504] 📌
[L4504] موضوع
[L4505] 📅
[L4505] ثبت
[L4507] <blockquote>{esc(ticket.description.slice(0, 500))}</blockquote>
[L4509] برای پاسخ، از «🎫 پشتیبانی» در پنل مدیریت اقدام کنید.
[L4511] 🎫 مشاهده درخواست
```

**Buttons:**
```
[ 🎫 مشاهده درخواست ] → admin:t:{ticket.id}
```

#### handleTicketUserCallback()
**File:** `src/lib/bot/admin.ts`

```
[L4562] (resolved,closed)
```

#### handleTicketFollowupText()
**File:** `src/lib/bot/admin.ts`

```
[L4597] 

[کاربر - {when(new Date()).replace("\u200F", "")}]: {text.slice(0, 3000)}
[L4613] ✅
[L4614] پیام شما ارسال شد
[L4615] پیام شما به تیم پشتیبانی اضافه شد.
[L4616] 📌 نوع مشکل : {supportEscape(supportType(t.subject, "fa"))}
[L4617] به‌زودی پاسخ داده می‌شود.
```

#### trVol()
**File:** `src/lib/bot/admin.ts`

```
[L4628] {fa(Math.round(gb * 1024))} مگابایت
[L4628] {fa(gb)} گیگابایت
```

#### trialHome()
**File:** `src/lib/bot/admin.ts`

```
[L4639] <b>🎁 تست رایگان</b>
[L4640] <i>تجربه‌ی رایگان برای جذب کاربران جدید</i>
[L4643] 📌 وضعیت: {st.enabled ? "🟢 فعال" : "⚪ غیرفعال"}
[L4644] 📦 حجم: {trVol(st.volumeGb)}
[L4645] ⏳ اعتبار: {fa(st.durationDays)} روز
[L4646] 🌍 سرور: {s ? esc(s.name) : "تعیین نشده"}
[L4647] 📈 تست‌های فعال‌شده: {fa(st.totalClaimed)}
[L4651] برای فعال‌سازی، ابتدا یک سرور تست انتخاب کنید.
[L4653] برای شروع، قابلیت را فعال کنید.
[L4654] برای تغییر تنظیمات، از دکمه‌های زیر استفاده کنید.
[L4658] 🌍 تغییر سرور
[L4659] ✏️ حجم و مدت
[L4661] ⚪ غیرفعال کردن
[L4661] 🟢 فعال کردن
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
[L4673] 🌍 تغییر سرور تست
[L4673] هنوز سروری ثبت نشده است.
[L4676] 🌍 تغییر سرور تست
[L4676] سروری که سرویس‌های تست روی آن ساخته می‌شوند را انتخاب کنید.
[L4679] {s.enabled ? "🟢" : "⚪"} {s.flag} {s.name}
```

**Buttons:**
```
[ {s.enabled ? "🟢" : "⚪"} {s.flag} {s.name} ] → admin:trset:{s.id}
```

#### nt()
**File:** `src/lib/bot/admin.ts`

```
[L4689] 💡 نکته: {t}
```

#### dcValue()
**File:** `src/lib/bot/admin.ts`

```
[L4700] {fa(c.discountValue)}٪
```

#### dcTypeText()
**File:** `src/lib/bot/admin.ts`

```
[L4702] درصدی {fa(v)}٪
[L4702] مبلغ ثابت {money(v)}
```

#### dcExpiry()
**File:** `src/lib/bot/admin.ts`

```
[L4704] بدون انقضا
```

#### dcCap()
**File:** `src/lib/bot/admin.ts`

```
[L4706] ندارد
[L4706] بدون سقف
```

#### dcMin()
**File:** `src/lib/bot/admin.ts`

```
[L4707] بدون حداقل
```

#### dcLimit()
**File:** `src/lib/bot/admin.ts`

```
[L4708] نامحدود
```

#### dcPerUser()
**File:** `src/lib/bot/admin.ts`

```
[L4709] {fa(v)} بار
[L4709] نامحدود
```

#### dcStatus()
**File:** `src/lib/bot/admin.ts`

```
[L4711] ⚪ منقضی
[L4711] 🟢 فعال
[L4711] ⚪ غیرفعال
```

#### DC_CANCEL()
**File:** `src/lib/bot/admin.ts`

```
[L4712] ❌ انصراف
```

**Buttons:**
```
[ ❌ انصراف ] → admin:dccx
```

#### DC_CANCELLED()
**File:** `src/lib/bot/admin.ts`

```
[L4714] ❌ عملیات لغو شد.
[L4715] ↩️ بازگشت
```

**Buttons:**
```
[ ↩️ بازگشت ] → admin:dc
```

#### DC_DASH()
**File:** `src/lib/bot/admin.ts`

```
[L4717] ↩️ داشبورد
```

**Buttons:**
```
[ ↩️ داشبورد ] → admin:dc
```

#### DC_TO_LIST()
**File:** `src/lib/bot/admin.ts`

```
[L4718] ↩️ بازگشت
```

**Buttons:**
```
[ ↩️ بازگشت ] → admin:dcl:l:0
```

#### DC_NOT_FOUND()
**File:** `src/lib/bot/admin.ts`

```
[L4721] ℹ️ کد پیدا نشد
[L4722] این کد تخفیف وجود نداره یا حذف شده.
[L4724] از لیست کدها یکی دیگه رو انتخاب کن.
```

#### DC_EXPIRED_STATE()
**File:** `src/lib/bot/admin.ts`

```
[L4727] ⌛ زمان ساخت تمام شد
[L4728] اطلاعات این مرحله دیگه در دسترس نیست و چیزی ذخیره نشد.
[L4730] از «➕ ساخت کد جدید» دوباره شروع کن.
```

#### DC_ERR()
**File:** `src/lib/bot/admin.ts`

```
[L4735] ❌ کد تکراری
[L4736] کدی با این نام قبلاً ثبت شده.
[L4738] یه متن دیگه بفرست یا «🎲 ساخت تصادفی» رو بزن.
[L4741] ❌ مقدار نامعتبر
[L4742] درصد باید عددی بین ۱ تا ۱۰۰ باشه.
[L4744] عدد رو انگلیسی یا فارسی بفرست، بدون حرف و فاصله.
[L4747] ❌ مقدار نامعتبر
[L4748] مبلغ باید یک عدد مثبت به تومان باشه.
[L4750] عدد رو انگلیسی یا فارسی بفرست، بدون حرف و فاصله.
[L4753] ❌ مقدار نامعتبر
[L4754] مقدار باید یک عدد مثبت باشه.
[L4756] عدد رو انگلیسی یا فارسی بفرست، بدون حرف و فاصله.
[L4759] ❌ تاریخ نامعتبره
[L4760] تاریخ باید در آینده و با فرمت شمسی باشه.
[L4762] مثال درست: 1405/08/15
[L4765] ❌ کد نامعتبر
[L4766] کد فقط می‌تونه حروف انگلیسی و عدد باشه (۳ تا ۲۰ کاراکتر).
[L4768] مثال درست: NEW20
[L4771] ❌ نوع نامعتبر
[L4772] نوع تخفیف باید درصدی یا مبلغ ثابت باشه.
[L4774] یکی از دکمه‌ها رو بزن یا «درصدی» / «ثابت» بفرست.
[L4777] ℹ️ از دکمه‌ها استفاده کن
[L4778] برای این مرحله یکی از دکمه‌های پیام قبلی رو بزن.
[L4780] برای خروج «❌ انصراف» رو بزن.
```

#### DC_PREV()
**File:** `src/lib/bot/admin.ts`

```
[L4923] ⬅️ قبلی
```

**Buttons:**
```
[ ⬅️ قبلی ] → admin:dcwb
```

#### DC_NONE()
**File:** `src/lib/bot/admin.ts`

```
[L4925] انتخاب نشده
```

#### dcValueText()
**File:** `src/lib/bot/admin.ts`

```
[L4927] {fa(v)}٪
[L4927] {fa(v)} تومان
```

#### dcTypeLabel()
**File:** `src/lib/bot/admin.ts`

```
[L4929] درصدی
[L4929] مبلغ ثابت
```

#### dcUsesText()
**File:** `src/lib/bot/admin.ts`

```
[L4930] {fa(v)} بار
[L4930] ♾️ نامحدود
```

#### dcDaysText()
**File:** `src/lib/bot/admin.ts`

```
[L4932] {fa(d.days)} روز
[L4932] ♾️ بدون انقضا
```

#### dcMinText()
**File:** `src/lib/bot/admin.ts`

```
[L4933] {fa(v)} تومان
[L4933] ♾️ بدون حداقل
```

#### dcStepMsg()
**File:** `src/lib/bot/admin.ts`

```
[L4945] 🧭 مرحله: {fa(n)} از {fa(6)}
[L4946] 🎟️ کد: {esc(d.code)}
[L4947] 💰 مقدار: {dcValueText(d.type, d.value)}
[L4949] {hint}
مقدار فعلی: {current}
[L4950] <b>{emoji} {title}</b>

{ask}

{lines.join("\n")}

💡 {tip}
```

#### dcStepView()
**File:** `src/lib/bot/admin.ts`

```
[L4959] 🎟️
[L4960] کد تخفیف
[L4961] کد تخفیف را بفرستید.
[L4964] 🎟️ کد: {DC_NONE}
[L4965] فقط حروف انگلیسی و عدد، مثال: <code>NEWYEAR20</code>
[L4966] <code>{esc(d.code!)}</code>
[L4968] 🎲 ساخت خودکار
[L4973] 🏷️
[L4974] نوع تخفیف
[L4975] نوع تخفیف را انتخاب کنید.
[L4978] 🏷️ نوع: {DC_NONE}
[L4979] درصدی روی کل مبلغ، ثابت یک مبلغ مشخص کم می‌کند.
[L4984] ٪ درصدی
[L4985] 💵 مبلغ ثابت
[L4994] 💰
[L4995] مقدار تخفیف
[L4996] درصد تخفیف را بفرستید.
[L4996] مبلغ تخفیف را به تومان بفرستید.
[L4999] 🏷️ نوع: {dcTypeLabel(d.type)}
[L4999] 💰 مقدار: {DC_NONE}
[L5000] عدد بین ۱ تا ۱۰۰، مثال: <code>20</code>
[L5000] مثال: <code>50000</code>
[L5009] 👥
[L5010] تعداد استفاده
[L5011] کد چند بار قابل استفاده باشد؟
[L5014] 👥 تعداد استفاده: {DC_NONE}
[L5015] مثال: <code>100</code>
[L5018] ♾️ نامحدود
[L5023] ⏳
[L5024] مدت اعتبار
[L5025] کد چند روز معتبر باشد؟
[L5028] ⏳ اعتبار: {DC_NONE}
[L5029] مثال: <code>30</code>
[L5034] ۷ روز
[L5035] ۳۰ روز
[L5036] ♾️ بدون انقضا
[L5044] 🛒
[L5045] حداقل مبلغ خرید
[L5046] حداقل مبلغ سفارش برای استفاده از کد را بفرستید.
[L5049] 🛒 حداقل خرید: {DC_NONE}
[L5050] به تومان، مثال: <code>100000</code>
[L5053] ♾️ بدون حداقل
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
[L5059] ⚠️ فقط حروف انگلیسی و عدد (۳ تا ۲۰ کاراکتر).
[L5060] ⚠️ این کد قبلاً ثبت شده است.
[L5061] ⚠️ عدد بین ۱ تا ۱۰۰ بفرستید.
[L5062] ⚠️ عدد معتبر بفرستید.
[L5063] ℹ️ از دکمه‌های زیر پیام استفاده کنید.
```

#### dcConfirmView()
**File:** `src/lib/bot/admin.ts`

```
[L5098] <b>✅ بررسی نهایی</b>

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
[L5106] ✅ ثبت کد
[L5106] ✏️ ویرایش
```

**Buttons:**
```
[ ✅ ثبت کد ] → admin:dcok
[ ✏️ ویرایش ] → admin:dccf
```

#### dcGo()
**File:** `src/lib/bot/admin.ts`

```
[L5149] admin:dcw:{step}:{ret ? 1 : 0}:{shown}:{dcPack(d)}
```

#### DC_QUICK_FIELDS()
**File:** `src/lib/bot/admin.ts`

```
[L5165] کد
[L5165] نوع
[L5165] مقدار
[L5165] حداقل سفارش
[L5165] ظرفیت
[L5165] انقضا
```

#### DC_QUICK_REASON()
**File:** `src/lib/bot/admin.ts`

```
[L5167] پیام باید ۶ بخش داشته باشه که با | از هم جدا شدن.
[L5168] فقط حروف انگلیسی و عدد، ۳ تا ۲۰ کاراکتر.
[L5169] نوع باید % یا T باشه.
[L5170] درصد باید عددی بین ۱ تا ۱۰۰ باشه.
[L5171] مبلغ باید یک عدد مثبت باشه.
[L5172] مقدار باید عدد یا - باشه.
[L5173] تاریخ باید در آینده و با فرمت شمسی باشه، یا - بفرست.
```

#### dcQuickErrorText()
**File:** `src/lib/bot/admin.ts`

```
[L5224] ❌ خطا در ثبت
[L5225] خط {fa(e.field)} ({DC_QUICK_FIELDS[e.field - 1]}): {e.reason}
[L5227] پیام رو اصلاح کن و دوباره بفرست.
```

#### DC_QUICK_PROMPT()
**File:** `src/lib/bot/admin.ts`

```
[L5230] ⚡ ساخت سریع
[L5231] اطلاعات رو با | جدا کن و در یک پیام بفرست:
<code>کد | نوع | مقدار | حداقل سفارش | ظرفیت | انقضا</code>
[L5232] مثال: <code>NEW20 | % | 20 | 50000 | 200 | 1405/08/15</code>
[L5233] نوع: % برای درصدی و T برای مبلغ ثابت. برای مواردی که نمی‌خوای، - بفرست.
```

#### discountHome()
**File:** `src/lib/bot/admin.ts`

```
[L5242] 🎟 تخفیف‌ها
[L5243] <i>کدهای هدیه برای جذب مشتری و تشویق به خرید</i>
[L5245] 📌 فعال: {fa(st.activeCount)}
[L5246] ⚪ غیرفعال: {fa(st.inactiveCount)}
[L5247] 📊 استفاده‌شده: {fa(st.totalUsages)} بار
[L5248] 💰 مجموع تخفیف: {money(st.totalDiscountedToman)}
[L5250] کدهای منقضی‌شده خودکار غیرفعال می‌شن.
[L5254] ➕ ساخت کد جدید
[L5255] 📋 لیست کدها
```

**Buttons:**
```
[ ➕ ساخت کد جدید ] → admin:dcnew
[ 📋 لیست کدها ] → admin:dcl:l:0
```

#### DC_FILTER()
**File:** `src/lib/bot/admin.ts`

```
[L5263] همه
[L5264] 🟢 فعال
[L5265] ⚪ غیرفعال
```

#### dcListRow()
**File:** `src/lib/bot/admin.ts`

```
[L5268] {dcActive(c) ? "🟢" : "⚪"} {code(c.code)} — {dcValue(c)} — {fa(c.usedCount)}/{c.usageLimit ? fa(c.usageLimit) : "∞"}{dcExpired(c) ? " — منقضی" : ""}
```

#### discountList()
**File:** `src/lib/bot/admin.ts`

```
[L5277] ◀️ قبلی
[L5277] admin:dcl:{kind}:{p - 1}
[L5278] بعدی ▶️
[L5278] admin:dcl:{kind}:{p + 1}
[L5280] 📋 لیست کدها (صفحه {fa(p + 1)} از {fa(total)})
[L5281] 🔎 فیلتر: {label}
[L5282] کدی با این فیلتر وجود نداره.
[L5284] روی هر کد بزن تا جزئیات و مدیریتش باز بشه.
[L5285] از «➕ ساخت کد جدید» در داشبورد یه کد بساز.
[L5292] همه
[L5293] 🟢 فعال
[L5294] ⚪ غیرفعال
[L5296] {dcActive(c) ? "🟢" : "⚪"} {c.code}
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
[L5305] 🎟 کد {esc(c.code)}
[L5308] 📊 نوع: {dcTypeText(c.discountType, c.discountValue)}
[L5309] 🔝 سقف تخفیف: {dcCap(c.discountType, c.maxDiscountToman)}
[L5310] 🛒 حداقل سفارش: {dcMin(c.minOrderToman)}
[L5311] 🔢 استفاده: {fa(c.usedCount)} از {dcLimit(c.usageLimit)}
[L5312] 👤 هر کاربر: {dcPerUser(c.usageLimitPerUser)}
[L5313] ⏳ انقضا: {dcExpiry(c.expiresAt)}
[L5314] 📌 وضعیت: {dcStatus(c)}
[L5316] غیرفعال‌کردن موقتیه و آمار حفظ می‌شه، ولی حذف دائمیه.
```

#### discountDetailKb()
**File:** `src/lib/bot/admin.ts`

```
[L5322] 📊 آمار
[L5323] ✏️ ویرایش
[L5326] ⚪ غیرفعال کردن
[L5326] 🟢 فعال کردن
[L5327] 🗑 حذف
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
[L5346] @{esc(r.username)}
[L5346] #{fa(r.userId)}
```

#### discountStats()
**File:** `src/lib/bot/admin.ts`

```
[L5350] 📊 آمار کد {esc(c.code)}
[L5352] 🔢 تعداد استفاده: <b>{fa(s.count)} بار</b>
[L5353] 💰 مجموع تخفیف داده‌شده: <b>{money(s.discountedToman)}</b>
[L5354] 🛒 مجموع فروش با این کد: <b>{money(s.salesToman)}</b>
[L5358] 🕒 آخرین استفاده‌ها:
[L5360] {who(r)} — {day(r.createdAt)} — {money(r.discountToman)}
[L5361] هنوز استفاده‌ای ثبت نشده.
[L5364] فقط سفارش‌های پرداخت‌شده حساب می‌شن.
[L5366] ↩️ بازگشت
```

**Buttons:**
```
[ ↩️ بازگشت ] → admin:dc1:{c.id}
```

#### DC_FIELD_LABEL()
**File:** `src/lib/bot/admin.ts`

```
[L5372] مقدار
[L5373] سقف
[L5374] حداقل سفارش
[L5375] ظرفیت
[L5376] محدودیت کاربر
[L5377] انقضا
```

#### dcEditMenu()
**File:** `src/lib/bot/admin.ts`

```
[L5381] ✏️ ویرایش کد {esc(c.code)}
[L5382] کدوم بخش رو تغییر بدم؟
[L5384] متن کد و نوع تخفیف قابل تغییر نیستن.
[L5388] 💰 مقدار
[L5389] 🔝 سقف
[L5392] 🛒 حداقل سفارش
[L5393] 🔢 ظرفیت
[L5396] 👤 محدودیت کاربر
[L5397] ⏳ انقضا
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
[L5418] درصد جدید رو بفرست (۱ تا ۱۰۰):
[L5419] مبلغ جدید رو به تومان بفرست:
[L5421] سقف جدید تخفیف رو به تومان بفرست:
[L5423] حداقل مبلغ سفارش رو به تومان بفرست:
[L5425] ظرفیت کل جدید رو بفرست:
[L5427] هر کاربر چند بار بتونه استفاده کنه؟
[L5428] مدت اعتبار جدید رو انتخاب کن یا تاریخ شمسی بفرست:
[L5431] مثال درست: 1405/08/15
[L5433] استفاده‌های قبلی تغییری نمی‌کنن.
[L5434] عدد رو انگلیسی یا فارسی بفرست، بدون حرف و فاصله.
[L5435] ❌ انصراف
[L5439] ♾ بدون سقف
[L5441] 0️⃣ بدون حداقل
[L5443] ♾ نامحدود
[L5447] 1 بار
[L5448] 2 بار
[L5449] 3 بار
[L5450] ♾ نامحدود
[L5457] ۷ روز
[L5458] ۳۰ روز
[L5459] ♾ بدون انقضا
[L5466] ✏️ ویرایش {DC_FIELD_LABEL[f]}
[L5467] 🎟 کد: {code(c.code)}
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
[L5513] ✅ ویرایش انجام شد
[L5514] {DC_FIELD_LABEL[f]} کد {code(c.code)} به {dcFieldCurrent(c, f)} تغییر کرد.
[L5516] استفاده‌های قبلی تغییری نمی‌کنن.
[L5518] ↩️ بازگشت
```

**Buttons:**
```
[ ↩️ بازگشت ] → admin:dc1:{c.id}
```

#### dcCreatedView()
**File:** `src/lib/bot/admin.ts`

```
[L5522] ✅ کد ساخته شد
[L5523] کد {code(c.code)} فعال شد و آماده‌ی استفاده‌ست.
[L5525] متن کد رو برای مشتری‌ها بفرست.
[L5529] 📋 لیست کدها
[L5530] ➕ ساخت کد دیگر
```

**Buttons:**
```
[ 📋 لیست کدها ] → admin:dcl:l:0
[ ➕ ساخت کد دیگر ] → admin:dcnew
```

#### no()
**File:** `src/lib/bot/admin.ts`

```
[L5550] ⚠️ حساب مدیر پیدا نشد
[L5550] ابتدا /start را ارسال کنید.
```

#### gone()
**File:** `src/lib/bot/admin.ts`

```
[L5556] ➕ ساخت کد جدید
```

**Buttons:**
```
[ ➕ ساخت کد جدید ] → admin:dcnew
```

#### discountRoute()
**File:** `src/lib/bot/admin.ts`

```
[L5675] ℹ️ عملیات تکراری
[L5676] این کد قبلاً ثبت شده یا پیش‌نویسش پیدا نشد.
[L5678] از داشبورد وضعیت کدها رو ببین.
[L5697] ❌ خطا در ثبت
[L5698] ذخیره‌ی کد تخفیف انجام نشد.
[L5700] دوباره تلاش کن؛ اطلاعات واردشده حفظ شده.
[L5702] 🔁 تلاش دوباره
[L5710] <b>✅ کد تخفیف ساخته شد</b>

🎟️ کد: <code>{esc(dc.code)}</code>
💰 مقدار: {dcValueText(input.discountType, input.discountValue)}

💡 کد را به کاربران بدهید تا هنگام خرید وارد کنند.
[L5712] 🎟️ ساخت کد دیگر
[L5713] ↩️ بازگشت
[L5786] ❌ کد منقضی شده
[L5787] کد {code(dc.code)} منقضی شده و فعال نمی‌شه.
[L5789] اول از «✏️ ویرایش» تاریخ انقضا رو تمدید کن.
[L5791] ⏳ ویرایش انقضا
[L5791] ↩️ بازگشت
[L5801] ⚠️ غیرفعال کردن کد
[L5802] آیا از غیرفعال کردن کد {code(dc.code)} مطمئنی؟
[L5804] کاربران دیگه نمی‌تونن این کد رو استفاده کنن؛ هر وقت خواستی دوباره فعالش کن.
[L5807] ⚪ تأیید غیرفعال‌سازی
[L5808] ❌ انصراف
[L5840] ⚠️ حذف کد {esc(dc.code)}
[L5841] مطمئنی می‌خوای این کد رو حذف کنی؟
[L5843] حذف قابل بازگشت نیست. اگه فقط می‌خوای موقتاً کار نکنه، «غیرفعال کردن» بهتره.
[L5846] ✅ بله، حذف کن
[L5847] ❌ انصراف
[L5862] ✅ کد حذف شد
[L5863] کد {code(dc?.code ?? "")} برای همیشه حذف شد.
[L5865] سوابق استفاده‌های قبلی در گزارش‌ها باقی می‌مونه.
[L5867] 📋 لیست کدها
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
[L5950] ➕ ساخت کد جدید
```

**Buttons:**
```
[ ➕ ساخت کد جدید ] → admin:dcnew
```

#### thankYouHome()
**File:** `src/lib/bot/admin.ts`

```
[L5957] 🎉 پیام تشکر بعد از خرید
[L5958] مدیریت پیامی که بعد از هر خرید موفق برای کاربر ارسال می‌شود.
[L5961] 🖼️
[L5961] تصویر
[L5961] تنظیم شده
[L5961] تنظیم نشده
[L5962] 📝
[L5962] متن
[L5962] تنظیم شده
[L5962] تنظیم نشده
[L5963] 🟢
[L5963] ⚪
[L5963] وضعیت
[L5963] فعال
[L5963] غیرفعال
[L5966] برای ویرایش، روی دکمه مربوطه بزنید.
[L5970] 🖼️ تغییر تصویر
[L5971] 📝 ویرایش متن
[L5974] 👁️ پیش‌نمایش
[L5975] ⚪ غیرفعال کردن
[L5975] 🟢 فعال کردن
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
[L6003] ⚠️ متن بیش از حد طولانی است
[L6004] وقتی تصویر فعال است، حداکثر {fa(CAPTION_LIMIT)} کاراکتر مجاز است.
[L6006] متن را کوتاه‌تر کنید یا تصویر را حذف کنید.
[L6014] ✅ تصویر بروزرسانی شد
[L6014] تصویر پیام تشکر تغییر کرد.
```

#### broadcastKb()
**File:** `src/lib/bot/admin.ts`

```
[L6022] 📢 ارسال اعلان
[L6023] 📊 گزارش ارسال
```

**Buttons:**
```
[ 📢 ارسال اعلان ] → admin:bcnew
[ 📊 گزارش ارسال ] → admin:bcrep
```

#### statusLabel()
**File:** `src/lib/bot/admin.ts`

```
[L6028] فعال
[L6028] غیرفعال
```

#### growthText()
**File:** `src/lib/bot/admin.ts`

```
[L6037] 🎯 تشویقی
[L6038] ابزارهایی برای جذب مشتری جدید و ترغیب او به خرید.
[L6041] 🎟 کدهای تخفیف فعال: {fa(v.activeCodes)} کد
[L6042] 🧪 تست رایگان: {statusLabel(v.trialEnabled)}
[L6043] 🎁 دعوت دوستان: {statusLabel(v.referralEnabled)}
[L6046] با دعوت، تخفیف و تست رایگان، مشتری بیشتری جذب کنید.
```

#### commsText()
**File:** `src/lib/bot/admin.ts`

```
[L6056] 📣 اطلاع‌رسانی
[L6057] پیام‌هایی که کاربران از ربات شما می‌بینند را از این‌جا بسازید و به‌روزرسانی کنید.
[L6060] 🎉 پیام تشکر: {statusLabel(v.thankYouEnabled)}
[L6061] 📢 آخرین اعلان: {v.lastBroadcast ? ago(v.lastBroadcast, now) : "هنوز ارسال نشده"}
[L6062] 📌 عضویت اجباری: {statusLabel(v.forcedEnabled)}
[L6065] لحن و ظاهر این پیام‌ها، تصویر ربات شما نزد مشتریان است.
```

#### growthHome()
**File:** `src/lib/bot/admin.ts`

```
[L6086] 🎟 تخفیف‌ها
[L6087] 🧪 تست رایگان
[L6089] 🎁 دعوت دوستان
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
[L6117] 🎉 پیام تشکر
[L6118] 📢 اعلان همگانی
[L6120] 📌 عضویت اجباری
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
[L6140] 📢 مرکز اعلان‌ها
[L6141] ارسال پیام همگانی به کاربران ربات.
[L6144] 📢
[L6144] اعلان‌های ارسال‌شده امروز
[L6145] 👤
[L6145] دریافت‌کنندگان
[L6146] ❌
[L6146] ناموفق
[L6149] ارسال همگانی پس از تأیید شما شروع می‌شود.
```

#### AUD()
**File:** `src/lib/bot/admin.ts`

```
[L6155] همه کاربران
[L6155] دارای سرویس
[L6155] بدون سرویس
```

#### RL()
**File:** `src/lib/bot/admin.ts`

```
[L6172] {emoji} {label}: {value}
```

#### onOff()
**File:** `src/lib/bot/admin.ts`

```
[L6173] 🟢
[L6173] ⚪
```

#### refAmountPrompt()
**File:** `src/lib/bot/admin.ts`

```
[L6176] ⚠️ مبلغ نامعتبر
[L6176] ✏️ مبلغ پاداش
[L6177] مبلغ واردشده قابل قبول نیست.
[L6177] مبلغ جدید را به تومان بفرستید.
[L6178] 🎁
[L6178] مبلغ فعلی
[L6179] مبلغ غیرمنفی به تومان؛ صفر بدون پاداش.
```

#### referralsHome()
**File:** `src/lib/bot/admin.ts`

```
[L6187] 🎁 سیستم دعوت
[L6188] آمار دعوت کاربران و پاداش‌ها.
[L6191] برنامه‌ی پاداش
[L6191] فعال
[L6191] غیرفعال
[L6192] 🎁
[L6192] پاداش هر دعوت
[L6193] 👤
[L6193] کل دعوت‌ها
[L6194] ✅
[L6194] پاداش پرداخت‌شده
[L6195] ⏳
[L6195] بدون پاداش
[L6196] 💰
[L6196] مجموع پاداش
[L6199] پاداش هنگام عضویت دوست، خودکار به کیف پول دعوت‌کننده اضافه می‌شود.
[L6203] 👤 دعوت‌کنندگان
[L6204] 💵 پاداش‌ها
[L6206] ⚙️ تنظیمات پاداش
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
[L6217] ⚙️ تنظیمات پاداش
[L6218] مبلغ و وضعیت برنامه‌ی پاداش دعوت.
[L6221] وضعیت
[L6221] فعال
[L6221] غیرفعال
[L6222] 🎁
[L6222] مبلغ پاداش
[L6223] 👤
[L6223] شرط پرداخت
[L6223] عضویت دوست
[L6226] پاداش هنگام عضویت دوست با لینک دعوت، فقط یک بار و خودکار پرداخت می‌شود.
[L6230] ✏️ تغییر مبلغ پاداش
[L6231] ⚪ غیرفعال کردن
[L6231] 🟢 فعال کردن
```

**Buttons:**
```
[ ✏️ تغییر مبلغ پاداش ] → admin:refsetamt
[ {st.enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} ] → admin:refsettgl
```

#### KEYCAP()
**File:** `src/lib/bot/admin.ts`

```
[L6238] 🔟
```

#### row()
**File:** `src/lib/bot/admin.ts`

```
[L6251] 🟢
[L6251] 🔴
[L6251] فعال
[L6251] غیرفعال
```

#### securityHome()
**File:** `src/lib/bot/admin.ts`

```
[L6255] 🔐 امنیت
[L6256] وضعیت تنظیمات امنیتی سیستم.
[L6259] احراز هویت مدیر
[L6260] بررسی Telegram ID
[L6261] ثبت فعالیت‌ها
[L6262] اطلاعات حساس
[L6264] 🟢
[L6264] 🔴
[L6264] وضعیت کلی
[L6264] ایمن
[L6264] نیازمند بررسی
[L6267] همه تنظیمات امنیتی در وضعیت مطلوب هستند.
[L6268] برخی تنظیمات امنیتی نیازمند بررسی هستند.
[L6272] 🔎 بررسی امنیت
[L6273] 📋 فعالیت مدیر
```

**Buttons:**
```
[ 🔎 بررسی امنیت ] → admin:secchk
[ 📋 فعالیت مدیر ] → admin:audit:0
```

#### securityCheck()
**File:** `src/lib/bot/admin.ts`

```
[L6284] رمز وب‌هوک
[L6285] کلید رمزگذاری
[L6291] 🔎 بررسی امنیت
[L6292] نتیجه بررسی تنظیمات حساس.
[L6293] ✅
[L6293] ❌
[L6293] تنظیم شده
[L6293] تنظیم نشده
[L6294] همه موارد به‌درستی تنظیم شده‌اند.
[L6294] موارد تنظیم‌نشده را تکمیل کنید.
```

**Buttons:**
```
[ 🔄 بروزرسانی ] → admin:secchk
```

#### target()
**File:** `src/lib/bot/admin.ts`

```
[L6313]  · کاربر {code(x.target_id)}
[L6314]  · {code(String(x.target_id).slice(0, 8))}
```

#### auditPage()
**File:** `src/lib/bot/admin.ts`

```
[L6316] 📅 {shortWhen(new Date(x.created_at))} · {esc(x.action)}{target(x)}
[L6321] 📋 فعالیت مدیر
[L6322] گزارش ثبت فعالیت‌های حساس.
[L6323] 📄
[L6323] صفحه
[L6323] {fa(page + 1)} از {fa(pages(total))}
[L6324] فعالیتی ثبت نشده است.
```

#### GENERIC_ERROR()
**File:** `src/lib/bot/admin.ts`

```
[L6357] ❌ عملیات انجام نشد
[L6358] خطایی در پردازش درخواست رخ داد.
[L6360] لطفاً دوباره تلاش کنید.
```

#### ask()
**File:** `src/lib/bot/admin.ts`

```
[L6373] ⚠️ حساب مدیر پیدا نشد
[L6373] ابتدا /start را ارسال کنید.
```

#### route()
**File:** `src/lib/bot/admin.ts`

```
[L6450] ⚠️ غیرفعال کردن پشتیبانی
[L6451] آیا مطمئنید؟ کاربران دیگر دکمهٔ «ارتباط با پشتیبانی» را نمی‌بینند.
[L6452] 👤
[L6452] آیدی فعلی
[L6452] تنظیم نشده
[L6453] هر وقت می‌توانید دوباره فعالش کنید.
[L6455] ⚪ تأیید غیرفعال‌سازی
[L6481] 🔎 جست‌وجو
[L6481] نوع جست‌وجو را انتخاب کنید.
[L6484] 👥 کاربر
[L6485] 📦 سرویس / سفارش
[L6493] ❌ عملیات لغو شد
[L6493] هیچ تغییری اعمال نشد.
[L6505] 🚪 خروج از پنل
[L6506] از پنل مدیریت خارج شدید.
[L6508] برای ورود دوباره از دستور /admin استفاده کنید.
[L6543] 🧾 تراکنش‌های کاربر
[L6544] فهرست تراکنش‌های {payUserName(u)}.
[L6568] ✅ زبان تغییر کرد
[L6568] زبان کاربر بروزرسانی شد.
[L6569] 🌐
[L6569] زبان جدید
[L6569] فارسی
[L6581] ✉️ ارسال پیام به کاربر
[L6582] متن پیام برای {payUserName(u)} را ارسال کنید.
[L6584] پیام با عنوان «پیام از مدیریت ApexNet» ارسال می‌شود.
[L6597] ⚠️ عملیات ممکن نیست
[L6598] این عملیات برای این کاربر قابل انجام نیست.
[L6600] مسدودسازی مدیر سیستم امکان‌پذیر نیست.
[L6610] ⚠️ مسدود کردن کاربر
[L6611] آیا از مسدودسازی {payUserName(u)} مطمئن هستید؟
[L6613] کاربر مسدود دیگر به ربات دسترسی نخواهد داشت.
[L6615] 🚫 تأیید مسدودسازی
[L6621] 🔓 رفع مسدودی کاربر
[L6622] آیا از رفع مسدودی {payUserName(u)} مطمئن هستید؟
[L6624] کاربر دوباره به ربات دسترسی خواهد داشت.
[L6626] 🔓 تأیید رفع مسدودی
[L6638] ⚠️ عملیات ممکن نیست
[L6639] این عملیات برای این کاربر قابل انجام نیست.
[L6641] مسدودسازی مدیر سیستم امکان‌پذیر نیست.
[L6666] ⚠️ حساب مسدود شد
[L6666] حساب ApexNet شما توسط مدیریت مسدود شد.
[L6667] ✅ حساب فعال شد
[L6667] حساب ApexNet شما دوباره فعال شد.
[L6672] ✅ عملیات انجام شد
[L6672] وضعیت کاربر بروزرسانی شد.
[L6675] ⚪
[L6675] 🟢
[L6676] وضعیت جدید
[L6677] مسدود
[L6677] فعال
[L6692] ➕ افزایش موجودی
[L6692] ➖ کاهش موجودی
[L6693] مبلغ را به تومان ارسال کنید.
[L6694] 💵
[L6694] نمونه
[L6695] فقط عدد مثبت پذیرفته می‌شود؛ ارقام فارسی و عربی هم مجازند.
[L6708] admin-adjust:{d}
[L6709] Admin wallet credit
[L6709] Admin wallet debit
[L6716] ℹ️ عملیات تکراری
[L6716] این عملیات قبلاً انجام شده است.
[L6723] ⚠️ موجودی کافی نیست
[L6724] موجودی کاربر برای این کاهش کافی نیست.
[L6726] مبلغ کمتری وارد کنید.
[L6741] 👛 موجودی کیف پول تغییر کرد
[L6741] موجودی کیف پول شما توسط مدیریت بروزرسانی شد.
[L6744] ➕
[L6744] ➖
[L6745] مبلغ افزایش
[L6745] مبلغ کاهش
[L6748] 👛
[L6748] موجودی جدید
[L6756] <b>🧾 رسید افزایش موجودی</b>
[L6756] <b>🧾 رسید کاهش موجودی</b>
[L6760] 👤
[L6760] کاربر
[L6760] <b>{payUserName(u)}</b>
[L6761] 🆔
[L6761] شناسه
[L6762] 💵
[L6762] مبلغ
[L6763] 👛
[L6763] موجودی قبل
[L6764] 💎
[L6764] موجودی بعد
[L6764] <b>{money(r.after)}</b>
[L6765] 🕒
[L6765] زمان
[L6765] ‏{JTIME.format(now)} | {JDATE.format(now)}
[L6766] ✅
[L6766] وضعیت
[L6766] موفق
[L6769] این تغییر در تاریخچه‌ی کاربر ثبت شد.
[L6815] ⏳ در حال دریافت اطلاعات از 3X-UI
[L6815] سرور {esc(x.srv.name)}
[L6822] ⚠️ کلاینت پیدا نشد
[L6823] کلاینت این سرویس در 3X-UI پیدا نشد.
[L6825] ممکن است کلاینت از پنل حذف شده باشد.
[L6836] 🔄 بروزرسانی
[L6844] ✅ همگام‌سازی انجام شد
[L6844] اطلاعات سرویس {code(x.s.publicId)} با 3X-UI همگام شد.
[L6853] 🔗 وضعیت 3X-UI
[L6853] وضعیت کلاینت سرویس {code(x.s.publicId)} در پنل.
[L6855] 🟢
[L6855] اتصال
[L6855] برقرار
[L6856] 📧
[L6856] ایمیل کلاینت
[L6857] 📡
[L6858] 🟢
[L6858] ⌛
[L6858] وضعیت کلاینت
[L6858] فعال
[L6858] منقضی
[L6881] ♻️ تمدید سرویس
[L6882] مدت تمدید سرویس {code(s.publicId)} را انتخاب کنید.
[L6884] تمدید توسط مدیر رایگان است.
[L6888] ۷ روز
[L6889] ۳۰ روز
[L6892] ۶۰ روز
[L6893] ۹۰ روز
[L6907] ♻️ تأیید تمدید
[L6908] لطفاً جزئیات را بررسی و تأیید کنید.
[L6911] 🆔
[L6911] سرویس
[L6912] 📅
[L6912] مدت تمدید
[L6912] {fa(num(c))} روز
[L6913] 💵
[L6913] هزینه
[L6913] رایگان (مدیر)
[L6916] تمدید در 3X-UI و دیتابیس اعمال می‌شود.
[L6918] ✅ تأیید تمدید
[L6932] سرور این سرویس در دسترس نیست.
[L6933] ⏳ در حال تمدید سرویس
[L6933] لطفاً چند لحظه صبر کنید.
[L6937] کلاینت در 3X-UI پیدا نشد یا اتصال برقرار نشد.
[L6948] 3X-UI تغییر تاریخ را تأیید نکرد.
[L6974] ✅ سرویس تمدید شد
[L6974] تمدید با موفقیت انجام شد.
[L6976] 🆔
[L6976] سرویس
[L6977] 📅
[L6977] مدت تمدید
[L6977] {fa(num(c))} روز
[L6978] 📅
[L6978] پایان جدید
[L6994] ⚠️ توقف سرویس
[L6995] آیا از توقف سرویس {code(s.publicId)} مطمئن هستید؟
[L6997] کلاینت از 3X-UI حذف می‌شود و کاربر دسترسی نخواهد داشت.
[L6999] 🚫 تأیید توقف
[L7005] ⚠️ حذف سرویس
[L7006] آیا از حذف سرویس {code(s.publicId)} مطمئن هستید؟
[L7008] این عملیات غیرقابل بازگشت است.
[L7010] 🗑️ تأیید حذف
[L7019] ⏳ در حال حذف کلاینت از 3X-UI
[L7019] لطفاً چند لحظه صبر کنید.
[L7040] ✅ سرویس متوقف شد
[L7040] سرویس {code(x.s.publicId)} متوقف و کلاینت آن حذف شد.
[L7065] ✅ سرویس حذف شد
[L7065] سرویس {code(x.s.publicId)} از ApexNet و 3X-UI حذف شد.
[L7087] ⏳ در حال تست اتصال سرورها
[L7087] لطفاً چند لحظه صبر کنید.
[L7094] 🩺 سلامت سرورها
[L7095] نتیجه تست اتصال زنده همه سرورها.
[L7096] 🟢
[L7096] 🔴
[L7096] قطع
[L7098] هنوز سروری ثبت نشده است.
[L7100] سرورهای قطع را بررسی کنید.
[L7101] همه سرورها متصل هستند.
[L7115] ⏳ در حال همگام‌سازی سرورها
[L7115] {fa(svcs.length)} سرویس فعال بررسی می‌شود.
[L7146] ⚠️ همگام‌سازی سرورها انجام شد
[L7146] ✅ همگام‌سازی سرورها انجام شد
[L7147] مصرف سرویس‌های فعال از 3X-UI بروزرسانی شد.
[L7148] ✅
[L7148] موفق
[L7148] ❌
[L7148] ناموفق
[L7150] برای سرویس‌های ناموفق، اتصال سرور را بررسی کنید.
[L7151] همه سرویس‌ها با موفقیت همگام شدند.
[L7167] 👤 کاربران سرور
[L7168] کاربرانی که روی این سرور سرویس دارند.
[L7169] 🔢
[L7169] تعداد کل
[L7171] برای مشاهده پروفایل روی نام کاربر بزنید.
[L7172] هنوز کاربری روی این سرور سرویس ندارد.
[L7196] 🔗 پنل 3X-UI
[L7197] داده‌های زنده پنل سرور {esc(s.name)}.
[L7199] برای بروزرسانی اطلاعات از دکمه همگام‌سازی استفاده کنید.
[L7203] 📡 Inbounds
[L7204] 👤 Clients
[L7207] 📶 Traffic
[L7208] 🧪 تست اتصال
[L7224] ⏳ در حال تست اتصال
[L7224] سرور {esc(s.name)}
[L7231] ✅ اتصال سالم است
[L7232] نتیجه تست اتصال سرور {esc(s.name)}.
[L7233] 🟢
[L7233] وضعیت
[L7233] متصل
[L7233] ⏱️
[L7233] زمان پاسخ
[L7234] سرور آماده استفاده است.
[L7236] 🔄 همگام‌سازی
[L7242] ❌ اتصال برقرار نشد
[L7243] نتیجه تست اتصال سرور {esc(s.name)}.
[L7244] 🔴
[L7244] وضعیت
[L7244] قطع
[L7245] آدرس، نام کاربری و رمز پنل را بررسی کنید.
[L7264] ⚠️ غیرفعال کردن فروش
[L7265] آیا از غیرفعال کردن فروش روی سرور {esc(s.name)} {esc(s.flag)} مطمئنید؟
[L7268] سرویس‌های فعلی این سرور تحت تأثیر قرار نمی‌گیرند؛ هر وقت می‌توانید دوباره فعالش کنید.
[L7272] ⚪ تأیید غیرفعال‌سازی
[L7273] ❌ انصراف
[L7288] ✅ فروش فعال شد.
[L7305] ✅ فروش غیرفعال شد.
[L7336] 🟢 سرویس اشتراک سالم است
[L7336] Subscription Service پنل پاسخ داد.
[L7337] 🔗
[L7337] آدرس
[L7340] 🔴 سرویس اشتراک پاسخ نمی‌دهد
[L7341] لینک‌های اشتراک کاربران کار نخواهند کرد.
[L7342] 🔗
[L7342] آدرس
[L7342] ⚠️
[L7342] خطا
[L7343] Subscription را در تنظیمات پنل فعال کنید و دامنه/پورت/مسیر را بررسی کنید.
[L7357] ⚠️ لینک اشتراک ثبت نشده
[L7357] برای این سرویس لینک اشتراک ذخیره نشده است.
[L7365] <b>🔗 لینک اشتراک سرویس {esc(s.publicId)}</b>

<code>{esc(s.subscriptionLink)}</code>

💡 برای کپی، روی لینک بزنید و در برنامه به‌عنوان Subscription‏ اضافه کنید.
[L7376] ✅ ارسال شد
[L7376] لینک و QR اشتراک برای کاربر ارسال شد.
[L7383] ❌ ارسال ناموفق بود
[L7384] پیام به کاربر نرسید.
[L7386] ممکن است کاربر ربات را مسدود کرده باشد.
[L7415] ⚠️ این سرور سرویس ثبت‌شده دارد و حذف نمی‌شود.
[L7424] <b>🗑 حذف سرور</b>
[L7425] آیا از حذف سرور {esc(s.name)} {esc(s.flag)} مطمئنید؟
این عمل قابل بازگشت نیست.
[L7428] ✅ بله، حذف شود
[L7429] ❌ خیر
[L7443] ✅ سرور حذف شد.
[L7443] ↩️ بازگشت
[L7449] 🔄 در حال بروزرسانی...
[L7472] 🧮 فیلتر نوع
[L7473] گروه تراکنش‌ها را انتخاب کنید.
[L7475] برای جستجوی دقیق‌تر، وضعیت مورد نظر را انتخاب کنید.
[L7479] {KEEP_ROW}✅ موفق
[L7480] ❌ ناموفق
[L7482] {KEEP_ROW}⏳ در انتظار
[L7497] 🧾 تراکنش‌ها
[L7498] فهرست همه‌ی تراکنش‌های مالی کاربران.
[L7535] ⚠️ لغو سفارش
[L7536] آیا از لغو این سفارش مطمئن هستید؟
[L7539] 🆔
[L7539] سفارش
[L7540] 💵
[L7540] مبلغ برگشتی
[L7543] مبلغ به کیف پول کاربر برمی‌گردد.
[L7545] 🚫 تأیید لغو سفارش
[L7555] ℹ️ سفارش پیدا نشد
[L7555] سفارش مورد نظر در سیستم وجود ندارد.
[L7561] ℹ️ عملیات تکراری
[L7561] این سفارش دیگر در حال پردازش نیست.
[L7582] refund failed
[L7589] ↩️ سفارش لغو شد
[L7589] سفارش شما لغو و مبلغ آن به کیف پول شما برگردانده شد.
[L7590] 💵
[L7590] مبلغ
[L7595] ✅ سفارش لغو شد
[L7595] سفارش لغو و مبلغ به کیف پول کاربر برگردانده شد.
[L7596] 💵
[L7596] مبلغ
[L7645] <b>✍️ پاسخ به درخواست {t.publicId}</b>

متن پاسخ را ارسال کنید.
[L7646] ❌ انصراف
[L7660] 📝 یادداشت داخلی
[L7661] یادداشت را بنویسید. کاربر آن را نمی‌بیند.
[L7663] یادداشت در تاریخچه‌ی درخواست ذخیره می‌شود.
[L7665] ❌ انصراف
[L7678] {tkE(status)} {tkL(status)}
[L7682] ✏️ تغییر وضعیت
[L7683] وضعیت جدید درخواست را انتخاب کنید.
[L7684] وضعیت فعلی
[L7685] با «حل‌شده»، پیام اطلاع‌رسانی برای کاربر ارسال می‌شود.
[L7709] {prioE(priority)} {prioL(priority)}
[L7715] ⚡ اولویت درخواست
[L7716] اولویت جدید را انتخاب کنید.
[L7719] ⚡
[L7719] اولویت فعلی
[L7719] {prioE(t.priority)} {esc(prioL(t.priority))}
[L7721] اولویت فقط برای مدیریت است و کاربر آن را نمی‌بیند.
[L7750] ✅ <b>درخواست {row.public_id} حل شد</b>

اگر مشکل دیگری دارید، یک درخواست جدید ثبت کنید.
[L7751] 🆕 درخواست جدید
[L7768] 📋 وضعیت درخواست پشتیبانی
[L7769] وضعیت درخواست شما تغییر کرد.
[L7772] 📌
[L7772] نوع مشکل
[L7773] وضعیت جدید
[L7776] برای پیگیری از «💬 پشتیبانی» استفاده کنید.
[L7782] <b>✅ وضعیت تغییر کرد</b>

🎫 درخواست: <code>{row.public_id}</code>
📌 وضعیت جدید: {tkE(c ?? "")} {esc(tkL(c ?? ""))}
[L7806] ✅ تغییر ذخیره شد
[L7807] اولویت درخواست به‌روزرسانی شد.
[L7810] ⚡
[L7810] اولویت جدید
[L7810] {prioE(c ?? "")} {esc(prioL(c ?? ""))}
[L7812] می‌توانید درخواست را دوباره بررسی کنید.
[L7848] ✅ سرور تست تغییر کرد
[L7849] 🌍
[L7849] سرور جدید
[L7849] {esc(s.location)} {s.flag}
[L7863] ⚠️ غیرفعال کردن تست رایگان
[L7864] آیا مطمئنید؟ کاربران جدید دیگر تست رایگان نمی‌بینند.
[L7866] هر وقت می‌توانید دوباره فعالش کنید.
[L7868] ⚪ تأیید غیرفعال‌سازی
[L7877] ✅ وضعیت تست رایگان تغییر کرد
[L7878] 🟢 وضعیت جدید: فعال
[L7878] ⚪ وضعیت جدید: غیرفعال
[L7890] ✅ وضعیت تست رایگان تغییر کرد
[L7891] 🟢 وضعیت جدید: فعال
[L7891] ⚪ وضعیت جدید: غیرفعال
[L7900] ✏️ ویرایش حجم و مدت تست
[L7900] مقادیر جدید را در ۲ خط ارسال کنید.
[L7901] 1️⃣ حجم تست (گیگابایت، مثلاً 0.2 برای ۲۰۰ مگابایت): 0.2
[L7901] 2️⃣ مدت اعتبار (روز): 1
[L7909] 🖼️ تغییر تصویر
[L7909] تصویر جدید پیام تشکر را ارسال کنید.
[L7910] 🖼️
[L7910] تصویر فعلی
[L7910] تنظیم شده
[L7910] تنظیم نشده
[L7916] یا تصویر فعلی را حذف کنید:
[L7917] 🗑️ حذف تصویر
[L7925] ✅ تصویر حذف شد
[L7925] پیام تشکر از این پس فقط متنی ارسال می‌شود.
[L7934] 📝 ویرایش متن
[L7935] متن جدید پیام تشکر را ارسال کنید (حداکثر {fa(t.imageFileId ? CAPTION_LIMIT : TEXT_LIMIT)} کاراکتر).
[L7936] متن فعلی:
{esc(t.text.slice(0, 1500)) || "—"}
[L7937] برای پررنگ کردن از **متن** استفاده کنید.
[L7947] ℹ️ متن تنظیم نشده
[L7947] ابتدا متن پیام را وارد کنید.
[L7964] ⚠️ غیرفعال کردن پیام تشکر
[L7965] آیا مطمئنید؟ کاربران دیگر پیام تشکر بعد از خرید را نمی‌بینند.
[L7967] هر وقت می‌توانید دوباره فعالش کنید.
[L7969] ⚪ تأیید غیرفعال‌سازی
[L7992] 👤 انتخاب مخاطب
[L7992] اعلان برای چه گروهی ارسال شود؟
[L7994] 👤
[L7994] همه کاربران
[L7995] 📦
[L7995] دارای سرویس
[L7996] ⚪
[L7996] بدون سرویس
[L8000] 👤 همه کاربران
[L8002] 📦 دارای سرویس
[L8003] ⚪ بدون سرویس
[L8015] 📝 متن اعلان
[L8016] متن اعلان را ارسال کنید.
[L8017] 👤
[L8017] گروه
[L8018] حداکثر ۳٬۰۰۰ کاراکتر مجاز است.
[L8029] ℹ️ عملیات تکراری
[L8029] این اعلان قبلاً ارسال شده یا پیش‌نویس آن پیدا نشد.
[L8033] 📢 اطلاعیه ApexNet
[L8070] ✅ ارسال اعلان پایان یافت
[L8071] گزارش نهایی ارسال:
[L8072] ✅
[L8072] موفق
[L8072] ❌
[L8072] ناموفق
[L8074] ارسال ناموفق معمولاً برای کاربرانی است که ربات را مسدود کرده‌اند.
[L8075] اعلان به همه مخاطبان رسید.
[L8087] ℹ️ متن دیگر در دسترس نیست
[L8087] این پیش‌نمایش منقضی شده؛ دوباره اعلان را بسازید.
[L8091] 📝 متن کامل اعلان
[L8106] 📊 گزارش ارسال
[L8107] آخرین اعلان‌های ارسال‌شده.
[L8111] 📅
[L8113] ✅ {fa(Number(r.details?.sent ?? 0))} · ❌ {fa(Number(r.details?.failed ?? 0))}
[L8117] هنوز اعلانی ارسال نشده است.
[L8132] ابتدا مبلغ پاداش را تعیین کنید.
[L8141] ⚠️ غیرفعال کردن برنامه دعوت
[L8142] آیا مطمئنید؟ دعوت‌های جدید دیگر پاداشی نمی‌گیرند.
[L8144] هر وقت می‌توانید دوباره فعالش کنید.
[L8146] ⚪ تأیید غیرفعال‌سازی
[L8183] 👤 دعوت‌کنندگان
[L8184] فهرست دعوت‌کنندگان بر اساس تعداد دعوت.
[L8187] برای مشاهده پروفایل روی نام دعوت‌کننده بزنید.
[L8188] هنوز دعوتی ثبت نشده است.
[L8192] 👤 {esc(nm.get(id) ?? "#" + id)}: {fa(cnt)} دعوت
[L8225] 💵 پاداش‌ها
[L8226] آخرین پاداش‌های پرداخت‌شده.
[L8229] 🔢
[L8229] تعداد کل
[L8230] 💰
[L8230] مجموع
[L8231] 📄
[L8231] صفحه
[L8231] {fa(page + 1)} از {fa(pages(all.length))}
[L8235] هر ردیف دعوت‌کننده و دوست دعوت‌شده را نشان می‌دهد.
[L8236] هنوز پاداشی پرداخت نشده است.
[L8241] ✅ {first(r.referrer_user_id)} ← {first(r.referred_user_id)} · {fa(Number(r.reward_amount_toman ?? 0))}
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
[L6929] ❌ تمدید انجام نشد
[L6929] بعد از بررسی وضعیت پنل دوباره تلاش کنید.
```

**Buttons:**
```
[ 🔄 تلاش مجدد ] → admin:srenok:{b}:{c}
```

#### progress()
**File:** `src/lib/bot/admin.ts`

```
[L8039] 📢 در حال ارسال اعلان
[L8039] لطفاً تا پایان ارسال منتظر بمانید.
[L8041] 🔢
[L8041] ارسال‌شده
[L8041] {fa(ok + fail)} از {fa(ids.length)}
[L8043] ⏳
[L8044] پیشرفت
[L8045] {fa(ids.length ? Math.floor(((ok + fail) / ids.length) * 100) : 100)}٪
```

#### handleAdminText()
**File:** `src/lib/bot/admin.ts`

```
[L8283] ↩️ بازگشت
[L8302] ⌛ زمان عملیات تمام شد
[L8303] دوباره از ثبت کارت شروع کنید.
[L8305] از دکمهٔ «➕ ثبت کارت» دوباره شروع کنید.
[L8308] ⌛ زمان عملیات تمام شد
[L8309] مهلت ورود اطلاعات به پایان رسید.
[L8311] دوباره از منو شروع کنید.
[L8313] ➕ ثبت کارت
[L8339] c{from}-{to}
[L8344] ⚠️ بازه نامعتبر
[L8345] دو تاریخ معتبر شمسی بفرستید؛ پایان نباید قبل از شروع باشد.
[L8347] مثال: ۱۴۰۵/۰۹/۰۱ و در خط بعد ۱۴۰۵/۰۹/۱۲
[L8389] ✅ مبلغ پاداش بروزرسانی شد
[L8389] 💵
[L8389] مبلغ جدید
[L8397] {KEEP_ROW}🔎 جستجوی دوباره
[L8410] 🔎 تراکنش پیدا شد
[L8412] 🆔
[L8412] شناسه
[L8413] برای دیدن جزئیات روی دکمه بزنید.
[L8415] 🧾 جزئیات تراکنش
[L8427] 🔎 کاربر پیدا شد
[L8429] 🔢
[L8429] آیدی
[L8430] تراکنش‌های این کاربر را ببینید.
[L8432] 🧾 تراکنش‌های کاربر
[L8452] 🔎 جستجوی دوباره
[L8458] ℹ️ کاربری پیدا نشد
[L8459] کاربری با این مشخصات پیدا نشد.
[L8461] مشخصات را بررسی کنید و دوباره جستجو کنید.
[L8470] 🔎 نتایج جستجو
[L8471] کاربران مطابق با مشخصات شما:
[L8472] 🔢
[L8472] تعداد
[L8475] برای ورود به کیف پول روی نام کاربر بزنید.
[L8476] برای مشاهده پروفایل روی نام کاربر بزنید.
[L8482] {u.firstName}{u.lastName ? " " + u.lastName : ""}
[L8505] 🔎 جستجوی دوباره
[L8510] ℹ️ موردی پیدا نشد
[L8511] موردی با این شناسه پیدا نشد.
[L8513] شناسه را بررسی کنید و دوباره جستجو کنید.
[L8521] 🔎 نتایج جستجو
[L8522] موارد مطابق با شناسه‌ی شما:
[L8523] 🔢
[L8523] تعداد
[L8524] برای مشاهده جزئیات روی هر مورد بزنید.
[L8557] 🔎 جستجوی دوباره
[L8562] ℹ️ سرویسی پیدا نشد
[L8563] سرویسی با این مشخصات پیدا نشد.
[L8565] مشخصات را بررسی کنید و دوباره جستجو کنید.
[L8575] 🔎 نتایج جستجو
[L8576] سرویس‌های مطابق با مشخصات شما:
[L8577] 🔢
[L8577] تعداد
[L8578] برای مشاهده جزئیات روی هر سرویس بزنید.
[L8593] ⚠️ مبلغ نامعتبر است
[L8593] فقط عدد مثبت ارسال کنید.
[L8593] 💵
[L8593] نمونه
[L8609] ⚠️ موجودی کافی نیست
[L8610] موجودی کاربر برای این کاهش کافی نیست.
[L8612] مبلغ کمتری وارد کنید.
[L8624] 👛 تأیید اصلاح موجودی
[L8625] لطفاً جزئیات عملیات را بررسی و تأیید کنید.
[L8628] 👤
[L8628] کاربر
[L8629] ➕
[L8629] ➖
[L8629] نوع عملیات
[L8629] افزایش
[L8629] کاهش
[L8630] 💵
[L8630] مبلغ
[L8631] 👛
[L8631] موجودی فعلی
[L8632] 👛
[L8632] موجودی پس از عملیات
[L8635] پس از تأیید، عملیات قابل بازگشت نیست.
[L8637] ✅ تأیید و اعمال
[L8651] ✉️ پیام از مدیریت ApexNet
[L8655] ✅ پیام ارسال شد
[L8655] پیام شما با موفقیت به کاربر رسید.
[L8660] ❌ ارسال پیام ناموفق بود
[L8661] پیام به کاربر نرسید.
[L8663] ممکن است کاربر ربات را مسدود کرده باشد.
[L8676] ⚠️ پیام نامعتبر است.
لطفاً متن پاسخ را ارسال کنید.
[L8677] ❌ انصراف
[L8692] <b>💬 پاسخ پشتیبانی</b>

🎫 درخواست: <code>{t.publicId}</code>

{esc(body)}
[L8697] ✍️ ارسال پیام جدید
[L8698] ✅ مشکلم حل شد
[L8711] ⚠️ ارسال به کاربر ممکن نشد
[L8712] کاربر ربات را مسدود کرده است یا پیام قابل ارسال نیست.
[L8714] پاسخ ذخیره نشد؛ بعداً دوباره تلاش کنید.
[L8734] <b>✅ پاسخ ارسال شد</b>

🎫 درخواست: <code>{t.publicId}</code>
👤 کاربر: <b>{payUserName(u)}</b>
🕒 زمان: {tWhen(new Date())}
📌 وضعیت جدید: 🕐 منتظر کاربر
[L8735] 🎫 مشاهده درخواست
[L8747] ⚠️ یادداشت خالی است
[L8747] ⚠️ پاسخ خالی است
[L8748] لطفاً متن یادداشت را بنویسید.
[L8748] لطفاً متن پاسخ را بنویسید.
[L8750] فقط متن ارسال کنید.
[L8752] ❌ انصراف
[L8766] ✅ یادداشت ذخیره شد
[L8767] یادداشت فقط برای مدیران قابل مشاهده است.
[L8769] می‌توانید به درخواست برگردید.
[L8780] ⚠️ متن بیش از حد طولانی است
[L8781] حداکثر ۳٬۰۰۰ کاراکتر مجاز است.
[L8783] متن را کوتاه‌تر کنید.
[L8797] 📢 پیش‌نمایش اعلان
[L8798] لطفاً متن و مخاطبان را بررسی و تأیید کنید.
[L8801] 👤
[L8801] مخاطب
[L8802] 🔢
[L8802] تعداد دریافت‌کنندگان
[L8803] 📝
[L8803] متن اعلان
[L8806] پس از تأیید، ارسال قابل توقف نیست.
[L8809] ✅ تأیید و ارسال
[L8818] ℹ️ منتظر تأیید
[L8818] برای ادامه از دکمه «✅ تأیید و ارسال» یا «❌ انصراف» استفاده کنید.
[L8827] ⚠️ قیمت نامعتبر است
[L8827] فقط عدد مثبت ارسال کنید.
[L8827] 💵
[L8827] نمونه
[L8848] ✅ قیمت بروزرسانی شد
[L8848] قیمت جدید اعمال شد.
[L8849] 💵
[L8849] قیمت جدید
[L8876] ⚠️ مقادیر نامعتبر است
[L8876] حجم باید عددی بزرگ‌تر از صفر و مدت یک عدد صحیح مثبت باشد.
[L8886] ✅ تنظیمات تست بروزرسانی شد
[L8887] 📦
[L8887] حجم جدید
[L8887] 📅
[L8887] مدت جدید
[L8887] {fa(days)} روز
[L8894] ⚠️ تصویر ارسال نشد
[L8894] لطفاً یک تصویر ارسال کنید.
[L8904] ⚠️ متن بیش از حد طولانی است
[L8906] وقتی تصویر فعال است، حداکثر {fa(CAPTION_LIMIT)} کاراکتر مجاز است.
[L8907] حداکثر {fa(TEXT_LIMIT)} کاراکتر مجاز است.
[L8910] متن را کوتاه‌تر کنید یا تصویر را حذف کنید.
[L8910] متن را کوتاه‌تر کنید.
[L8920] ✅ متن بروزرسانی شد
[L8920] متن پیام تشکر تغییر کرد.
[L8943] تعداد خطوط باید دقیقاً ۴ باشد.
[L8975] ✅ تنظیمات اشتراک ذخیره شد
[L8976] لینک‌های جدید با تنظیمات ثبت‌شده ساخته می‌شوند.
[L8977] 🔗
[L8977] اشتراک
[L8977] ثبت شده ✅
[L8980] Subscription را در پنل فعال کنید؛ تا آن زمان لینک کاربران کار نمی‌کند.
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
[L8939] ⚠️ اطلاعات نامعتبر است
[L8939] ۴ خط را دوباره ارسال کنید.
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
[L83] 🔙 منوی اصلی
[L83] 🔙 Main menu
```

**Buttons:**
```
[ {fa ? «🔙 منوی اصلی» : «🔙 Main menu»} ] → menu:home
[ {KEEP_ROW}💬 پشتیبانی / 💬 Support ] → menu:support
```

#### guideKeyboard()
**File:** `src/lib/bot/keyboards.ts`

```
[L90] 📥 دانلود برنامه‌ها
[L90] 📥 Download apps
[L95] 🔙 منوی اصلی
[L95] 🔙 Main menu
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
[L100] 🤖 Android
[L101] 🍎 iOS
[L102] 🪟 Windows
[L103] 💻 macOS
```

#### appsKeyboard()
**File:** `src/lib/bot/keyboards.ts`

```
[L112] 🔙 بازگشت
```

**Buttons:**
```
[ {(i % 2 === 0 ? KEEP_ROW : "")}{app.label} ] → URL: {app.url}
[ {language === "fa" ? «🔙 بازگشت» : «↩️ بازگشت / ↩️ Back»} ] → menu:guide
```

#### prevStep()
**File:** `src/lib/bot/keyboards.ts`

```
[L115] 🔙 مرحله قبل
[L115] 🔙 Previous step
```

#### quit()
**File:** `src/lib/bot/keyboards.ts`

```
[L116] ❌ انصراف
[L116] ❌ Cancel
```

#### serverKeyboard()
**File:** `src/lib/bot/keyboards.ts`

```
[L130] {KEEP_ROW}{servers[i]!.flag} {servers[i]!.name}
[L134] {second.flag} {second.name}
[L138] 🔙 منوی اصلی
[L138] 🔙 Main menu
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
[L148] {index % 2 === 0 ? KEEP_ROW : ""}{new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(volume)} {language === "fa" ? "گیگابایت" : "GB"}
[L155] ✍️ حجم دلخواه
[L155] ✍️ Custom volume
```

**Buttons:**
```
[ {index % 2 === 0 ? KEEP_ROW : ""}{new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(volume)} {language === "fa" ? "گیگابایت" : "GB"} ] → buy:volume:{volume}
[ {KEEP_ROW}{(language === "fa" ? "✍️ حجم دلخواه" : "✍️ Custom volume")} ] → buy:volume:custom
```

#### durationKeyboard()
**File:** `src/lib/bot/keyboards.ts`

```
[L172] {index % 2 === 0 ? KEEP_ROW : ""}{new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(days)} {language === "fa" ? "روز" : "days"}
```

**Buttons:**
```
[ {index % 2 === 0 ? KEEP_ROW : ""}{new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(days)} {language === "fa" ? "روز" : "days"} ] → buy:days:{days}
```

#### discountButton()
**File:** `src/lib/bot/keyboards.ts`

```
[L191] 🗑️ حذف کد تخفیف
[L192] 🗑️ Remove discount code
[L194] 🏷️ اعمال کد تخفیف
[L195] 🏷️ Apply discount code
[L196] {prefix}:discount:remove
[L196] {prefix}:discount:apply
```

**Buttons:**
```
[ {hasDiscount ? «{fa ? «🗑️ حذف کد تخفیف» : «🗑️ Remove discount code»}» : «{fa ? «🏷️ اعمال کد تخفیف» : «🏷️ Apply discount code»}»} ] → {hasDiscount ? «{prefix}:discount:remove» : «{prefix}:discount:apply»}
```

#### reviewKeyboard()
**File:** `src/lib/bot/keyboards.ts`

```
[L209] {KEEP_ROW}{fa ? "✅ تأیید و پرداخت" : "✅ Confirm and pay"}
[L211] {KEEP_ROW}{fa ? "💳 افزایش موجودی" : "💳 Add funds"}
[L214] 🗑 حذف کد تخفیف
[L214] 🗑 Remove discount code
[L216] 🎟 ثبت کد تخفیف
[L216] 🎟 Enter discount code
[L220] {KEEP_ROW}{fa ? "🔙 بازگشت" : "🔙 Back"}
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
[L240] {first.status === "active" ? "🟢" : "🔴"} {first.isTrial ? "🆓 " : ""}{first.code} {first.flag}
[L245] {second.status === "active" ? "🟢" : "🔴"} {second.isTrial ? "🆓 " : ""}{second.code} {second.flag}
[L256] 🔙 منوی اصلی
[L256] 🔙 Main menu
```

**Buttons:**
```
[ {first.status === "active" ? "🟢" : "🔴"} {first.isTrial ? "🆓 " : ""}{first.code} {first.flag} ] → service:view:{first.id}
[ {second.status === "active" ? "🟢" : "🔴"} {second.isTrial ? "🆓 " : ""}{second.code} {second.flag} ] → service:view:{second.id}
[ {KEEP_ROW}{(language === "fa" ? "🔙 منوی اصلی" : "🔙 Main menu")} ] → menu:home
[ 📱 راهنمای اتصال / 📲 Connection guide ] → menu:guide
[ {KEEP_ROW}🛒 خرید سرویس / 🛍️ Buy service ] → menu:buy
[ ↩️ بازگشت / ↩️ Back ] → menu:home
[ 🛒 خرید سرویس / 🛍️ Buy service ] → menu:buy
```

#### serviceKeyboard()
**File:** `src/lib/bot/keyboards.ts`

```
[L267] 🔐 دریافت کانفیگ
[L267] 🔐 Get configuration
[L268] 📱 QR کد
[L268] 📱 QR code
[L270] 📊 مصرف سرویس
[L270] 📊 Service usage
[L272] 🔄 تمدید سرویس
[L272] 🔄 Renew service
[L272] ↩️ بازگشت
[L272] ↩️ Back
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
[L284] {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(duration)} {language === "fa" ? "روز" : "days"}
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
[L305] 🔐 دریافت کانفیگ
[L305] 🔐 Get configuration
[L306] 📱 QR کد
[L306] 📱 QR code
[L308] 📦 سرویس‌های من
[L308] 📦 My services
[L309] 🏠 منوی اصلی
[L309] 🏠 Main menu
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
[L315] ➕ افزایش موجودی
[L315] ➕ Add funds
[L316] 📜 تاریخچه تراکنش‌ها
[L316] 📜 Transaction history
[L319] 🔙 منوی اصلی
[L319] 🔙 Main menu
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
[L325] 🔌 مشکل اتصال
[L325] 🔌 Connection
[L326] 📦 مشکل سرویس
[L326] 📦 Service
[L328] 💳 مشکل پرداخت
[L328] 💳 Payment
[L329] 🛒 مشکل خرید
[L329] 🛒 Purchase
[L331] ❓ سایر موارد
[L331] ❓ Other
[L333] 📋 درخواست‌های من
[L333] 📋 My requests
[L335]  ({new Intl.NumberFormat(fa ? "fa-IR" : "en-US").format(activeTickets)})
[L340] ↩️ بازگشت
[L340] ↩️ Back
[L341] 🏠 منوی اصلی
[L341] 🏠 Main menu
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
[L347] 🌐 تغییر زبان
[L347] 🌐 Change language
[L349] 🔔 اعلان سرویس
[L349] 🔔 Service alerts
[L350] 💳 اعلان پرداخت
[L350] 💳 Payment alerts
[L352] 📅 اعلان انقضا
[L352] 📅 Expiry alerts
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
[L360] 🔌 مشکل اتصال
[L360] 🔌 Connection issue
[L361] 📦 مشکل سرویس
[L361] 📦 Service issue
[L363] 💳 مشکل پرداخت
[L363] 💳 Payment issue
[L364] 🛒 مشکل خرید
[L364] 🛒 Purchase issue
[L366] ❓ سایر موارد
[L366] ❓ Other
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
[L373] {prefix}:discount:cancel
```

**Buttons:**
```
[ ❌ لغو / ❌ Cancel ] → {prefix}:discount:cancel
```

#### trialHome()
**File:** `src/lib/bot/keyboards.ts`

```
[L376] 🏠 منوی اصلی
[L376] 🏠 Main menu
```

#### trialBack()
**File:** `src/lib/bot/keyboards.ts`

```
[L377] ↩️ بازگشت
[L377] ↩️ Back
```

#### trialNameKeyboard()
**File:** `src/lib/bot/keyboards.ts`

```
[L391] 👤 {name}
[L392] ⚡ ApexNet Test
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
[L401] 📦 سرویس‌های من
[L401] 📦 My services
[L403] 🛒 خرید سرویس
[L403] 🛒 Buy service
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
[L411] 🛒 خرید سرویس
[L411] 🛒 Buy service
[L414] 🔙 منوی اصلی
[L414] 🔙 Main menu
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

#### adminRejectedCaption()
**File:** `src/lib/bot/card-payments.ts`

```
[L339] ❌ رسید رد شد
[L340] 🧾 این تراکنش توسط ادمین رد شد.
[L342] 🆔 شناسه: {cpCode(user?.telegramId)}
[L343] 💰 مبلغ: {cpMoney(p.amount)}
[L344] 🧾 کد پیگیری: {cpCode(p.publicId)}
[L346] 📝 دلیل: {cpEsc(reason)}
[L346] 🕒 زمان بررسی: {cpWhen(reviewedAt)}
```

#### userRejectedText()
**File:** `src/lib/bot/card-payments.ts`

```
[L350] ❌ رسید شما تأیید نشد
[L351] 📝 دلیل: {cpEsc(reason)}
[L352] 📌 لطفاً رسید صحیح را مجدداً ارسال کنید یا با پشتیبانی تماس بگیرید.
[L353] 💙 از صبر و همراهی شما سپاسگزاریم
```

#### userRejectedKb()
**File:** `src/lib/bot/card-payments.ts`

```
[L357] 💳 افزایش موجودی
[L358] 💬 پشتیبانی
[L360] 🔙 منوی اصلی
```

**Buttons:**
```
[ {KEEP_ROW}🔙 منوی اصلی ] → menu:home
[ 💬 پشتیبانی ] → menu:support
[ {KEEP_ROW}💳 افزایش موجودی ] → wallet:add
```

#### ERR_AMOUNT_INVALID()
**File:** `src/lib/bot/card-payments.ts`

```
[L367] ❌ مبلغ نامعتبر است. فقط عدد ارسال کنید.
```

#### ERR_RECEIPT_ONLY_PHOTO()
**File:** `src/lib/bot/card-payments.ts`

```
[L368] ❌ فقط عکس رسید قابل قبول است.
```

#### amountError()
**File:** `src/lib/bot/card-payments.ts`

```
[L372] ❌ حداقل شارژ {cpMoney(limits.minAmount)} است.
[L374] ❌ حداکثر شارژ {cpMoney(limits.maxAmount)} است.
```

#### amountText()
**File:** `src/lib/bot/card-payments.ts`

```
[L381] 💰 شارژ کیف پول
[L382] مبلغ موردنظر خود را انتخاب کنید :
[L383] 👛
[L383] موجودی فعلی
[L384] 💡 برای وارد کردن مبلغ دیگر، روی «مبلغ دلخواه» بزنید.
```

#### customAmountText()
**File:** `src/lib/bot/card-payments.ts`

```
[L387] ✍️ مبلغ دلخواه
[L387] مبلغ موردنظر را به تومان بفرستید :
```

#### amountKeyboard()
**File:** `src/lib/bot/card-payments.ts`

```
[L392] cpay:amt:{v}
[L397] ✍️ مبلغ دلخواه
[L399] 🔙 بازگشت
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
[L405] 💸 روش پرداخت
[L406] روش پرداخت دلخواه خود را انتخاب کنید :
[L408] 💵
[L408] مبلغ شارژ
[L409] 👛
[L409] موجودی فعلی
[L410] 💰
[L410] موجودی پس از شارژ
[L412] 💡 پس از پرداخت، رسید را برای تأیید ارسال کنید.
```

#### methodKeyboard()
**File:** `src/lib/bot/card-payments.ts`

```
[L416] 💳 کارت به کارت
[L416] cpay:card:{amount}
[L418] ✏️ تغییر مبلغ
[L419] ❌ انصراف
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
[L424] 💳 کارت به کارت
[L425] مبلغ را به کارت زیر واریز کنید :
[L427] 💵
[L427] مبلغ
[L428] 🏦
[L428] بانک
[L429] 👤
[L429] به نام
[L430] 💳
[L430] شماره کارت
[L431] 🧾
[L431] کد پیگیری
[L433] ⏳
[L433] مهلت پرداخت
[L433] {cpFa(minutes)} دقیقه
[L434] 💡 پس از واریز، روی «ارسال رسید» بزنید.
```

#### cardKeyboard()
**File:** `src/lib/bot/card-payments.ts`

```
[L439] 📋 کپی شماره کارت
[L441] 📤 ارسال رسید
[L441] cpay:rcpt:{p.id}
[L442] ❌ انصراف
[L442] cpay:x:{p.id}
```

**Buttons:**
```
[ ❌ انصراف ] → cpay:x:{p.id}
[ {KEEP_ROW}📤 ارسال رسید ] → cpay:rcpt:{p.id}
```

#### receiptText()
**File:** `src/lib/bot/card-payments.ts`

```
[L448] 📤 ارسال رسید
[L449] عکس رسید پرداخت را ارسال کنید :
[L451] 🧾
[L451] کد پیگیری
[L452] 💵
[L452] مبلغ
[L453] ⏳
[L453] مهلت ارسال
[L453] {cpFa(minutes)} دقیقه
[L455] 💡 رسید باید مبلغ و زمان واریز را نشان دهد.
```

#### receivedText()
**File:** `src/lib/bot/card-payments.ts`

```
[L466] ✅ رسید پرداخت ثبت شد
[L468] از اعتماد شما سپاسگزاریم 💙
[L469] رسید شما با موفقیت ثبت شد و پس از بررسی، نتیجه همین‌جا اعلام می‌شود.
[L472] 🧾
[L472] کد پیگیری
[L473] 💵
[L473] مبلغ واریزی
[L474] ⏳
[L474] وضعیت
[L474] در انتظار تأیید
[L476] 💡 فرآیند بررسی معمولاً چند دقیقه زمان می‌برد.
```

#### receivedKeyboard()
**File:** `src/lib/bot/card-payments.ts`

```
[L479] 👛 کیف پول
[L479] 🏠 منوی اصلی
```

**Buttons:**
```
[ 🏠 منوی اصلی ] → menu:home
[ 👛 کیف پول ] → menu:wallet
```

#### expiredView()
**File:** `src/lib/bot/card-payments.ts`

```
[L484] ⏰ مهلت پرداخت تمام شد.
[L485] 🔁 شروع دوباره
```

**Buttons:**
```
[ 🔁 شروع دوباره ] → wallet:add
```

#### restartKeyboard()
**File:** `src/lib/bot/card-payments.ts`

```
[L502] 🔙 بازگشت
```

**Buttons:**
```
[ 🔙 بازگشت ] → wallet:add
```

#### unavailable()
**File:** `src/lib/bot/card-payments.ts`

```
[L507] ⚠️ این روش پرداخت فعلاً در دسترس نیست
[L508] لطفاً بعداً دوباره تلاش کنید یا با پشتیبانی در تماس باشید.
[L511] 💬 پشتیبانی
[L512] ↩️ بازگشت
[L513] 🏠 منوی اصلی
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
[L582] ⚠️ درخواست باز زیاد است
[L583] شما ۳ درخواست شارژ باز دارید.
[L584] 💡 ابتدا رسید درخواست‌های قبلی را ارسال کنید یا منتظر بررسی بمانید.
[L586] 💬 پشتیبانی
[L586] 🏠 منوی اصلی
```

**Buttons:**
```
[ 🏠 منوی اصلی ] → menu:home
[ 💬 پشتیبانی ] → menu:support
```

#### askReceipt()
**File:** `src/lib/bot/card-payments.ts`

```
[L648] ℹ️ رسید قبلاً ارسال شده
[L649] این پرداخت در حال بررسی یا رسیدگی‌شده است.
[L650] 🧾
[L650] کد پیگیری
[L656] cpay:receipt:{p.id}
[L660] ❌ انصراف
[L660] cpay:x:{p.id}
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
| admin-ui.ts:25 | adminNav | {t.home} | `admin:home` | admin.ts:6474 |
| admin-ui.ts:143 | buildKeyboard | {label} | `{data}` | — |
| admin.ts:245 | CANCEL | ❌ انصراف | `admin:cancel` | admin.ts:6492 |
| admin.ts:246 | HOME | 🏠 منوی اصلی | `admin:home` | admin.ts:6474 |
| admin.ts:321 | kb | {l} | `{d}` | — |
| admin.ts:347 | MAIN | 🔍 جست‌وجو | `admin:search` | admin.ts:6477 |
| admin.ts:348 | MAIN | 👤 کاربران | `admin:users` | admin.ts:6516 |
| admin.ts:349 | MAIN | 📦 سرویس‌ها | `admin:svcs` | admin.ts:6777 |
| admin.ts:350 | MAIN | 🛒 سفارش‌ها | `admin:ord` | admin.ts:7520 |
| admin.ts:351 | MAIN | 💰 مالی | `admin:fin` | admin.ts:7448 |
| admin.ts:352 | MAIN | 🖥 سرورها | `admin:srvs` | admin.ts:7073 |
| admin.ts:353 | MAIN | 💬 پشتیبانی | `admin:spc` | admin-permissions.ts:120 |
| admin.ts:354 | MAIN | 🎯 تشویقی | `admin:growth` | admin.ts:7820 |
| admin.ts:355 | MAIN | 📣 اطلاع‌رسانی | `admin:comms` | admin.ts:7823 |
| admin.ts:356 | MAIN | ⚙️ تنظیمات | `admin:set` | admin-permissions.ts:120 |
| admin.ts:359 | LOGOUT | 🚪 خروج از پنل | `admin:logout` | admin.ts:6495 |
| admin.ts:369 | adminMainKeyboard | {label} | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| admin.ts:372 | adminMainKeyboard | {LOGOUT[0]} | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| admin.ts:381 | RELOCATED_LABELS | 🎟 تخفیف‌ها | `admin:dc` | admin-permissions.ts:120 |
| admin.ts:382 | RELOCATED_LABELS | 🧪 تست رایگان | `admin:tr` | admin.ts:7833 |
| admin.ts:383 | RELOCATED_LABELS | 🎁 دعوت‌ها | `admin:ref` | admin.ts:8123 |
| admin.ts:384 | RELOCATED_LABELS | 🎉 پیام تشکر بعد از خرید | `admin:ty` | admin.ts:7829 |
| admin.ts:385 | RELOCATED_LABELS | 📢 اعلان‌ها | `admin:bc` | admin.ts:7826 |
| admin.ts:386 | RELOCATED_LABELS | 📌 عضویت اجباری | `admin:fc` | admin-permissions.ts:120 |
| admin.ts:387 | RELOCATED_LABELS | 👥 مدیران | `admin:am` | admin-management.ts:233 |
| admin.ts:388 | RELOCATED_LABELS | 🔍 جستجو | `admin:search` | admin.ts:6477 |
| admin.ts:389 | RELOCATED_LABELS | 📈 بازاریابی و رشد | `admin:growth` | admin.ts:7820 |
| admin.ts:390 | RELOCATED_LABELS | 💬 ارتباط با کاربران | `admin:comms` | admin.ts:7823 |
| admin.ts:785 | usersHome | 🔎 جستجوی کاربر | `admin:usearch` | admin.ts:6519 |
| admin.ts:787 | usersHome | 🟢 کاربران فعال | `admin:ul:active:0` | admin.ts:6522 |
| admin.ts:788 | usersHome | ⚪ کاربران مسدود | `admin:ul:blocked:0` | admin.ts:6522 |
| admin.ts:790 | usersHome | 🆕 کاربران جدید | `admin:ul:new:0` | admin.ts:6522 |
| admin.ts:827 | usersList | {userItemLabel(`${u.firstName}${u.lastName ? " " + u.lastName : ""}`)} | `admin:u:{u.id}` | admin.ts:6525 |
| admin.ts:889 | userDetail | 📦 سرویس‌ها | `admin:us:{id}:0` | admin.ts:6531 |
| admin.ts:890 | userDetail | 👛 کیف پول | `admin:uw:{id}` | admin.ts:6534 |
| admin.ts:893 | userDetail | 🧾 تراکنش‌ها | `admin:ut:{id}:0` | admin.ts:6537 |
| admin.ts:894 | userDetail | 🎁 دعوت‌ها | `admin:ur:{id}:0` | admin.ts:6551 |
| admin.ts:896 | userDetail | ⚙️ عملیات کاربر | `admin:ua:{id}` | admin.ts:6528 |
| admin.ts:912 | userActKb | ✏️ ویرایش زبان | `admin:ulang:{u.id}` | admin.ts:6554 |
| admin.ts:913 | userActKb | ✉️ ارسال پیام | `admin:um:{u.id}` | admin.ts:6575 |
| admin.ts:917 | userActKb | 🔓 رفع مسدودی | `admin:uub:{u.id}` | admin.ts:6590 |
| admin.ts:918 | userActKb | 🚫 مسدود کردن | `admin:ub:{u.id}` | admin.ts:6589 |
| admin.ts:969 | userServices | {serviceItemLabel(s.publicId)} | `admin:s:{s.id}` | admin.ts:6787 |
| admin.ts:979 | walletKb | ➕ افزایش موجودی | `admin:wadd:{id}:+` | admin.ts:6685 |
| admin.ts:980 | walletKb | ➖ کاهش موجودی | `admin:wadd:{id}:-` | admin.ts:6685 |
| admin.ts:982 | walletKb | 🧾 تاریخچه | `admin:ut:{id}:0` | admin.ts:6537 |
| admin.ts:989 | walletReceiptKb | 👤 پروفایل کاربر | `admin:u:{id}` | admin.ts:6525 |
| admin.ts:1067 | txListKb | 👤 پروفایل کاربر | `admin:u:{opts.profileOf}` | admin.ts:6525 |
| admin.ts:1069 | txListKb | {txRowLabel(t)} | `admin:tx:{t.id}` | admin.ts:7513 |
| admin.ts:1173 | txDetail | 👤 اطلاعات کاربر | `admin:u:{t.userId}` | admin.ts:6525 |
| admin.ts:1200 | userReferrals | {userItemLabel(nm.get(x.referred_user_id) ?? "#" + x.referred_user_id)} | `admin:u:{x.referred_user_id}` | admin.ts:6525 |
| admin.ts:1240 | servicesHome | 🔎 جستجوی سرویس | `admin:ssearch` | admin.ts:6780 |
| admin.ts:1242 | servicesHome | 🟢 فعال | `admin:sl:active:0` | admin.ts:6783 |
| admin.ts:1243 | servicesHome | ⌛ منقضی | `admin:sl:expired:0` | admin.ts:6783 |
| admin.ts:1245 | servicesHome | 🟡 در حال پردازش | `admin:sl:provisioning:0` | admin.ts:6783 |
| admin.ts:1260 | publicIdHits | {serviceItemLabel(sv.publicId)} | `admin:s:{sv.id}` | admin.ts:6787 |
| admin.ts:1261 | publicIdHits | {orderItemLabel(sv.publicId, sv.status)} | `admin:o:{sv.id}` | admin.ts:7526 |
| admin.ts:1273 | publicIdHits | {paymentListLabel(r.status, r.public_id)} | `admin:pay:{r.id}` | admin-permissions.ts:120 |
| admin.ts:1275 | publicIdHits | 💳 \| {r.public_id} \| {PAY[r.status]?.[0] ?? "⚪"} | `admin:o:{r.provider_reference}` | admin.ts:7526 |
| admin.ts:1289 | publicIdHits | 🎫 \| {r.public_id} | `admin:t:{r.id}` | admin.ts:7610 |
| admin.ts:1339 | servicesList | {serviceItemLabel(s.publicId)} | `admin:s:{s.id}` | admin.ts:6787 |
| admin.ts:1357 | serviceKb | 👤 اطلاعات کاربر | `admin:su:{id}` | admin.ts:6790 |
| admin.ts:1358 | serviceKb | 📶 مصرف | `admin:susage:{id}` | admin.ts:6805 |
| admin.ts:1361 | serviceKb | 🔗 وضعیت 3X-UI | `admin:s3x:{id}` | admin.ts:6807 |
| admin.ts:1362 | serviceKb | 🔄 همگام‌سازی | `admin:ssync:{id}` | admin.ts:6806 |
| admin.ts:1364 | serviceKb | 🔗 ارسال دوباره لینک اشتراک | `admin:sresend:{id}` | admin.ts:7349 |
| admin.ts:1365 | serviceKb | ⚙️ عملیات سرویس | `admin:sact:{id}` | admin.ts:6797 |
| admin.ts:1469 | connFail | 🩺 سلامت سرور | `admin:xtest:{serverId}` | admin.ts:7220 |
| admin.ts:1476 | actionsKb | {KEEP_ROW}↩️ بازگشت | `admin:s:{id}` | admin.ts:6787 |
| admin.ts:1480 | actionsKb | {KEEP_ROW}⏸ توقف سرویس | `admin:sstop:{id}` | admin.ts:6985 |
| admin.ts:1481 | actionsKb | ♻️ تمدید سرویس | `admin:sren:{id}` | admin.ts:6874 |
| admin.ts:1485 | actionsKb | {KEEP_ROW}🗑 حذف سرویس | `admin:sdel:{id}` | admin.ts:6986 |
| admin.ts:1486 | actionsKb | ↩️ بازگشت | `admin:s:{id}` | admin.ts:6787 |
| admin.ts:1523 | serversHome | 🖥️ لیست سرورها | `admin:srvl` | admin.ts:7076 |
| admin.ts:1524 | serversHome | ➕ افزودن سرور | `admin:srvadd` | admin-permissions.ts:120 |
| admin.ts:1527 | serversHome | 🩺 سلامت سرورها | `admin:srvh` | admin.ts:7082 |
| admin.ts:1528 | serversHome | 🔄 همگام‌سازی | `admin:srvsync` | admin.ts:7107 |
| admin.ts:1563 | serversList | {s.enabled ? srvState(s)[0] : "⚪"} {s.flag} {s.name} | `admin:srv:{s.id}` | admin.ts:7079 |
| admin.ts:1574 | serverKb | 👥 کاربران | `admin:srvu:{id}` | admin.ts:7157 |
| admin.ts:1575 | serverKb | 📦 سرویس‌ها | `admin:srvsv:{id}:0` | admin.ts:7185 |
| admin.ts:1578 | serverKb | 🖥 پنل 3X-UI | `admin:x:{id}` | admin.ts:7189 |
| admin.ts:1579 | serverKb | 🩺 سلامت | `admin:xtest:{id}` | admin.ts:7220 |
| admin.ts:1581 | serverKb | ⚙️ تنظیمات سرور | `admin:srva:{id}` | admin.ts:7251 |
| admin.ts:1692 | xOverview | 🔄 همگام‌سازی | `admin:x{kind}:{id}` | admin-permissions.ts:120 |
| admin.ts:1924 | SRV_CANCEL | ❌ انصراف | `admin:srvwx` | admin-permissions.ts:120 |
| admin.ts:1925 | SRV_BACK_TO_LIST | ↩️ بازگشت | `admin:srvs` | admin.ts:7073 |
| admin.ts:1953 | srvStepView | ⬅️ قبلی | `admin:srvwb` | admin-permissions.ts:120 |
| admin.ts:1959 | srvStepView | 🌐 همان دامنه پنل | `admin:srvwd` | admin-permissions.ts:120 |
| admin.ts:1981 | srvConfirmView | ✅ ثبت سرور | `admin:srvwok` | admin-permissions.ts:120 |
| admin.ts:1981 | srvConfirmView | ✏️ ویرایش | `admin:srvwe` | admin-permissions.ts:120 |
| admin.ts:2131 | srvSave | 🔁 تلاش دوباره | `admin:srvwok` | admin-permissions.ts:120 |
| admin.ts:2230 | srvWizardRoute | 🧙 مرحله به مرحله | `admin:srvaddw` | admin-permissions.ts:120 |
| admin.ts:2231 | srvWizardRoute | ⚡ افزودن سریع | `admin:srvaq` | admin-permissions.ts:120 |
| admin.ts:2406 | financeKb | {KEEP_ROW}💳 پرداخت‌ها | `admin:fpay:0` | admin.ts:7506 |
| admin.ts:2407 | financeKb | 🧾 تراکنش‌ها | `admin:ftx:0` | admin.ts:7493 |
| admin.ts:2410 | financeKb | {KEEP_ROW}👛 کیف پول | `admin:fw` | admin.ts:7510 |
| admin.ts:2411 | financeKb | ↩️ بازگشت وجه | `admin:fref:0` | admin.ts:7503 |
| admin.ts:2414 | financeKb | {KEEP_ROW}📈 گزارش مالی | `admin:rep` | admin-permissions.ts:120 |
| admin.ts:2415 | financeKb | ⚙️ تنظیمات کارت | `admin:paycfg` | admin-permissions.ts:120 |
| admin.ts:2564 | pendingList | {KEEP_ROW}{p.public_id} · {fa(Number(p.amount_toman))} · {span(new Date(p.created_at))} | `admin:pay:{p.id}` | admin-permissions.ts:120 |
| admin.ts:2610 | transactionsHomeKb | {KEEP_ROW}📅 امروز | `admin:ftf:today:0` | admin.ts:7458 |
| admin.ts:2611 | transactionsHomeKb | 🗓 ۷ روز اخیر | `admin:ftf:week:0` | admin.ts:7458 |
| admin.ts:2614 | transactionsHomeKb | {KEEP_ROW}📆 این ماه | `admin:ftf:month:0` | admin.ts:7458 |
| admin.ts:2615 | transactionsHomeKb | 🎯 بازه دلخواه | `admin:ftc` | admin.ts:7465 |
| admin.ts:2618 | transactionsHomeKb | {KEEP_ROW}🧮 فیلتر نوع | `admin:fttypes` | admin.ts:7468 |
| admin.ts:2619 | transactionsHomeKb | 🔍 جستجو | `admin:fts` | admin.ts:7462 |
| admin.ts:2621 | transactionsHomeKb | {KEEP_ROW}📤 خروجی | `admin:ftexport` | admin.ts:7487 |
| admin.ts:2622 | transactionsHomeKb | {KEEP_ROW}🔙 بازگشت | `admin:fin` | admin.ts:7448 |
| admin.ts:2681 | txFiltered | {KEEP_ROW}{txEmoji(p.status)} {p.public_id} · {fa(Number(p.amount_toman))} | `admin:pay:{p.id}` | admin-permissions.ts:120 |
| admin.ts:2843 | revenueReport | {KEEP_ROW}📅 امروز | `admin:frep:today` | admin.ts:7490 |
| admin.ts:2844 | revenueReport | 🗓 دیروز | `admin:frep:yday` | admin.ts:7490 |
| admin.ts:2847 | revenueReport | {KEEP_ROW}📆 ۷ روز | `admin:frep:week` | admin.ts:7490 |
| admin.ts:2848 | revenueReport | 🗓 این ماه | `admin:frep:month` | admin.ts:7490 |
| admin.ts:2891 | revenueReport | {KEEP_ROW}📆 تغییر بازه | `admin:frep` | admin.ts:7490 |
| admin.ts:2892 | revenueReport | 🔄 بروزرسانی | `admin:frep:{key}` | admin.ts:7490 |
| admin.ts:2907 | revenueReport | 🔄 تلاش مجدد | `admin:frep:{key}` | admin.ts:7490 |
| admin.ts:2929 | renewalNoticeKb | {KEEP_ROW}📦 جزئیات سرویس | `service:view:{serviceId}` | handlers.ts:2626 |
| admin.ts:2930 | renewalNoticeKb | 🔙 بازگشت | `menu:services` | handlers.ts:1760 |
| admin.ts:2986 | paymentsListKb | {KEEP_ROW}🟡 در انتظار | `admin:fpay:pending:0` | admin.ts:7506 |
| admin.ts:2987 | paymentsListKb | ✅ تأییدشده | `admin:fpay:approved:0` | admin.ts:7506 |
| admin.ts:2990 | paymentsListKb | {KEEP_ROW}🔴 ردشده | `admin:fpay:rejected:0` | admin.ts:7506 |
| admin.ts:2991 | paymentsListKb | همه | `admin:fpay:0` | admin.ts:7506 |
| admin.ts:2994 | paymentsListKb | {KEEP_ROW}{paymentListLabel(p.status, p.public_id)} | `admin:pay:{p.id}` | admin-permissions.ts:120 |
| admin.ts:3067 | alreadyHandled | 🧾 جزئیات پرداخت | `admin:pay:{p.id}` | admin-permissions.ts:120 |
| admin.ts:3126 | paymentDetail | {KEEP_ROW}✅ تأیید | `admin:payok:{p.id}` | admin-permissions.ts:120 |
| admin.ts:3127 | paymentDetail | ❌ رد | `admin:payno:{p.id}` | admin-permissions.ts:120 |
| admin.ts:3130 | paymentDetail | {KEEP_ROW}🖼️ مشاهده رسید | `admin:payimg:{p.id}` | admin-permissions.ts:120 |
| admin.ts:3160 | approveConfirm | ✅ بله، تأیید می‌کنم | `admin:payokc:{p.id}` | admin-permissions.ts:120 |
| admin.ts:3161 | approveConfirm | ❌ انصراف | `admin:pay:{p.id}` | admin-permissions.ts:120 |
| admin.ts:3213 | approvePayment | {KEEP_ROW}👤 پروفایل کاربر | `admin:u:{p.userId}` | admin.ts:6525 |
| admin.ts:3304 | rejectPayment | {KEEP_ROW}👤 پروفایل کاربر | `admin:u:{p.userId}` | admin.ts:6525 |
| admin.ts:3333 | payConfig | ➕ ثبت کارت | `admin:cardadd` | admin-permissions.ts:120 |
| admin.ts:3357 | payConfig | {KEEP_ROW}✏️ ویرایش کارت | `admin:cardedit:{card.id}` | admin-permissions.ts:120 |
| admin.ts:3359 | payConfig | ⚪ غیرفعال کردن | `admin:cardtg:{card.id}` | admin-permissions.ts:120 |
| admin.ts:3360 | payConfig | 🟢 فعال کردن | `admin:cardtg:{card.id}` | admin-permissions.ts:120 |
| admin.ts:3363 | payConfig | {KEEP_ROW}📉 حداقل | `admin:paymin` | admin-permissions.ts:120 |
| admin.ts:3364 | payConfig | 📈 حداکثر | `admin:paymax` | admin-permissions.ts:120 |
| admin.ts:3366 | payConfig | ⏳ مهلت پرداخت | `admin:paywin` | admin-permissions.ts:120 |
| admin.ts:3383 | cardsList | {c.enabled ? "🟢" : "⚪"} {c.bank} · {last4(c.cardNumber)} | `admin:card:{c.id}` | admin-permissions.ts:120 |
| admin.ts:3385 | cardsList | ➕ افزودن کارت | `admin:cardadd` | admin-permissions.ts:120 |
| admin.ts:3403 | cardDetail | ✏️ ویرایش | `admin:cardedit:{c.id}` | admin-permissions.ts:120 |
| admin.ts:3405 | cardDetail | ⚪ غیرفعال کردن | `admin:cardtg:{c.id}` | admin-permissions.ts:120 |
| admin.ts:3406 | cardDetail | 🟢 فعال کردن | `admin:cardtg:{c.id}` | admin-permissions.ts:120 |
| admin.ts:3408 | cardDetail | 🗑️ حذف | `admin:carddel:{c.id}` | admin-permissions.ts:120 |
| admin.ts:3429 | bankKb | ملی | `admin:cardbk:meli` | admin-permissions.ts:120 |
| admin.ts:3430 | bankKb | ملت | `admin:cardbk:mellat` | admin-permissions.ts:120 |
| admin.ts:3431 | bankKb | صادرات | `admin:cardbk:saderat` | admin-permissions.ts:120 |
| admin.ts:3434 | bankKb | پاسارگاد | `admin:cardbk:pasargad` | admin-permissions.ts:120 |
| admin.ts:3435 | bankKb | سامان | `admin:cardbk:saman` | admin-permissions.ts:120 |
| admin.ts:3436 | bankKb | سایر | `admin:cardbk:other` | admin-permissions.ts:120 |
| admin.ts:3515 | cardRoute | {KEEP_ROW}💰 مبلغ مطابقت ندارد | `admin:paynor:{p.id}:amt` | admin-permissions.ts:120 |
| admin.ts:3516 | cardRoute | 🧾 رسید نامعتبر است | `admin:paynor:{p.id}:inv` | admin-permissions.ts:120 |
| admin.ts:3518 | cardRoute | {KEEP_ROW}💳 واریز به کارت دیگری | `admin:paynor:{p.id}:card` | admin-permissions.ts:120 |
| admin.ts:3519 | cardRoute | ✏️ دلیل دلخواه | `admin:payrc:{p.id}` | admin-permissions.ts:120 |
| admin.ts:3598 | cardRoute | ❌ بله، رد کن | `admin:paynord:{p.id}:{c}` | admin-permissions.ts:120 |
| admin.ts:3599 | cardRoute | ↩️ انصراف | `admin:payno:{p.id}` | admin-permissions.ts:120 |
| admin.ts:3646 | cardRoute | {KEEP_ROW}✅ بله، خاموش شود | `admin:paytgoff` | admin-permissions.ts:120 |
| admin.ts:3647 | cardRoute | ❌ انصراف | `admin:paycfg` | admin-permissions.ts:120 |
| admin.ts:3734 | cardRoute | ⚪ تأیید غیرفعال‌سازی | `admin:cardtgoff:{card.id}` | admin-permissions.ts:120 |
| admin.ts:3735 | cardRoute | ❌ انصراف | `admin:paycfg` | admin-permissions.ts:120 |
| admin.ts:3808 | cardRoute | 🗑️ تأیید حذف | `admin:carddelok:{card.id}` | admin-permissions.ts:120 |
| admin.ts:3809 | cardRoute | ❌ انصراف | `admin:card:{card.id}` | admin-permissions.ts:120 |
| admin.ts:3847 | cardRoute | ➕ ثبت کارت | `admin:cardadd` | admin-permissions.ts:120 |
| admin.ts:3859 | cardRoute | ✅ ذخیره | `admin:cardsave` | admin-permissions.ts:120 |
| admin.ts:3882 | cardRoute | ➕ ثبت کارت | `admin:cardadd` | admin-permissions.ts:120 |
| admin.ts:4026 | cardText | ❌ بله، رد کن | `admin:paynocustok:{m[1]}` | admin-permissions.ts:120 |
| admin.ts:4026 | cardText | ↩️ انصراف | `admin:payno:{m[1]}` | admin-permissions.ts:120 |
| admin.ts:4157 | cardText | ✅ ذخیره | `admin:cardsave` | admin-permissions.ts:120 |
| admin.ts:4213 | ordersHome | 📋 همه سفارش‌ها | `admin:ol:all:0` | admin.ts:7523 |
| admin.ts:4214 | ordersHome | 💵 پرداخت‌شده | `admin:ol:paid:0` | admin.ts:7523 |
| admin.ts:4217 | ordersHome | 🟡 در حال پردازش | `admin:ol:provisioning:0` | admin.ts:7523 |
| admin.ts:4218 | ordersHome | 🔴 ناموفق | `admin:ol:failed:0` | admin.ts:7523 |
| admin.ts:4251 | ordersList | {orderItemLabel(s.publicId, s.status)} | `admin:o:{s.id}` | admin.ts:7526 |
| admin.ts:4277 | orderDetail | 📦 جزئیات سرویس | `admin:s:{id}` | admin.ts:6787 |
| admin.ts:4278 | orderDetail | 🔄 بروزرسانی | `admin:o:{id}` | admin.ts:7526 |
| admin.ts:4279 | orderDetail | ↩️ لغو و بازگشت وجه | `admin:ocan:{id}` | admin.ts:7529 |
| admin.ts:4341 | thisTicket | 📋 همین درخواست | `admin:t:{id}` | admin.ts:7610 |
| admin.ts:4361 | ticketSavedKb | 📋 درخواست بعدی | `admin:tnext` | admin.ts:7614 |
| admin.ts:4369 | ticketNotFoundKb | 📋 درخواست‌ها | `admin:sup` | admin.ts:7604 |
| admin.ts:4386 | btn | {tkE(s)} {tkL(s)} | `admin:tl:{s}:0` | admin.ts:7607 |
| admin.ts:4420 | ticketsList | ⬅️ قبلی | `admin:tl:{status}:{page - 1}` | admin.ts:7607 |
| admin.ts:4421 | ticketsList | ➡️ بعدی | `admin:tl:{status}:{page + 1}` | admin.ts:7607 |
| admin.ts:4427 | ticketsList | {t.publicId} \| {cut15(nm.get(t.userId) ?? "—")} \| {JTIME.format(t.createdAt)} | `admin:t:{t.id}` | admin.ts:7610 |
| admin.ts:4441 | ticketKb | ✍️ پاسخ | `admin:treply:{id}` | admin.ts:7636 |
| admin.ts:4442 | ticketKb | ⏳ در حال بررسی | `admin:tset:{id}:in_progress` | admin.ts:7727 |
| admin.ts:4445 | ticketKb | ✅ حل‌شده | `admin:tset:{id}:resolved` | admin.ts:7727 |
| admin.ts:4446 | ticketKb | ⚪ بستن | `admin:tset:{id}:closed` | admin.ts:7727 |
| admin.ts:4448 | ticketKb | 👤 پروفایل کاربر | `admin:u:{userId}` | admin.ts:6525 |
| admin.ts:4490 | userHomeKb | 🏠 منوی اصلی | `menu:home` | handlers.ts:1753 |
| admin.ts:4511 | notifyAdminsNewTicket | 🎫 مشاهده درخواست | `admin:t:{ticket.id}` | admin.ts:7610 |
| admin.ts:4658 | trialHome | 🌍 تغییر سرور | `admin:trsrv` | admin.ts:7836 |
| admin.ts:4659 | trialHome | ✏️ حجم و مدت | `admin:tred` | admin.ts:7897 |
| admin.ts:4661 | trialHome | ⚪ غیرفعال کردن | `admin:trtg` | admin.ts:7855 |
| admin.ts:4661 | trialHome | 🟢 فعال کردن | `admin:trtg` | admin.ts:7855 |
| admin.ts:4679 | trialServerPick | {s.enabled ? "🟢" : "⚪"} {s.flag} {s.name} | `admin:trset:{s.id}` | admin.ts:7839 |
| admin.ts:4712 | DC_CANCEL | ❌ انصراف | `admin:dccx` | admin-permissions.ts:120 |
| admin.ts:4715 | DC_CANCELLED | ↩️ بازگشت | `admin:dc` | admin-permissions.ts:120 |
| admin.ts:4717 | DC_DASH | ↩️ داشبورد | `admin:dc` | admin-permissions.ts:120 |
| admin.ts:4718 | DC_TO_LIST | ↩️ بازگشت | `admin:dcl:l:0` | admin-permissions.ts:120 |
| admin.ts:4923 | DC_PREV | ⬅️ قبلی | `admin:dcwb` | admin-permissions.ts:120 |
| admin.ts:4968 | dcStepView | 🎲 ساخت خودکار | `admin:dcwr` | admin-permissions.ts:120 |
| admin.ts:4984 | dcStepView | ٪ درصدی | `admin:dcwt:p` | admin-permissions.ts:120 |
| admin.ts:4985 | dcStepView | 💵 مبلغ ثابت | `admin:dcwt:f` | admin-permissions.ts:120 |
| admin.ts:5018 | dcStepView | ♾️ نامحدود | `admin:dcwu` | admin-permissions.ts:120 |
| admin.ts:5034 | dcStepView | ۷ روز | `admin:dcwe:7` | admin-permissions.ts:120 |
| admin.ts:5035 | dcStepView | ۳۰ روز | `admin:dcwe:30` | admin-permissions.ts:120 |
| admin.ts:5036 | dcStepView | ♾️ بدون انقضا | `admin:dcwe:0` | admin-permissions.ts:120 |
| admin.ts:5053 | dcStepView | ♾️ بدون حداقل | `admin:dcwm` | admin-permissions.ts:120 |
| admin.ts:5106 | dcConfirmView | ✅ ثبت کد | `admin:dcok` | admin-permissions.ts:120 |
| admin.ts:5106 | dcConfirmView | ✏️ ویرایش | `admin:dccf` | admin-permissions.ts:120 |
| admin.ts:5254 | discountHome | ➕ ساخت کد جدید | `admin:dcnew` | admin-permissions.ts:120 |
| admin.ts:5255 | discountHome | 📋 لیست کدها | `admin:dcl:l:0` | admin-permissions.ts:120 |
| admin.ts:5277 | discountList | ◀️ قبلی | `admin:dcl:{kind}:{p - 1}` | admin-permissions.ts:120 |
| admin.ts:5278 | discountList | بعدی ▶️ | `admin:dcl:{kind}:{p + 1}` | admin-permissions.ts:120 |
| admin.ts:5292 | discountList | همه | `admin:dcl:l:0` | admin-permissions.ts:120 |
| admin.ts:5293 | discountList | 🟢 فعال | `admin:dcl:a:0` | admin-permissions.ts:120 |
| admin.ts:5294 | discountList | ⚪ غیرفعال | `admin:dcl:i:0` | admin-permissions.ts:120 |
| admin.ts:5296 | discountList | {dcActive(c) ? "🟢" : "⚪"} {c.code} | `admin:dc1:{c.id}` | admin-permissions.ts:120 |
| admin.ts:5322 | discountDetailKb | 📊 آمار | `admin:dcrep:{c.id}` | admin-permissions.ts:120 |
| admin.ts:5323 | discountDetailKb | ✏️ ویرایش | `admin:dced:{c.id}` | admin-permissions.ts:120 |
| admin.ts:5326 | discountDetailKb | {c.enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} | `admin:dctg:{c.id}` | admin-permissions.ts:120 |
| admin.ts:5327 | discountDetailKb | 🗑 حذف | `admin:dcdel:{c.id}` | admin-permissions.ts:120 |
| admin.ts:5366 | discountStats | ↩️ بازگشت | `admin:dc1:{c.id}` | admin-permissions.ts:120 |
| admin.ts:5388 | dcEditMenu | 💰 مقدار | `admin:dcef:{c.id}:v` | admin-permissions.ts:120 |
| admin.ts:5389 | dcEditMenu | 🔝 سقف | `admin:dcef:{c.id}:x` | admin-permissions.ts:120 |
| admin.ts:5392 | dcEditMenu | 🛒 حداقل سفارش | `admin:dcef:{c.id}:m` | admin-permissions.ts:120 |
| admin.ts:5393 | dcEditMenu | 🔢 ظرفیت | `admin:dcef:{c.id}:l` | admin-permissions.ts:120 |
| admin.ts:5396 | dcEditMenu | 👤 محدودیت کاربر | `admin:dcef:{c.id}:u` | admin-permissions.ts:120 |
| admin.ts:5397 | dcEditMenu | ⏳ انقضا | `admin:dcef:{c.id}:e` | admin-permissions.ts:120 |
| admin.ts:5435 | dcFieldPrompt | ❌ انصراف | `admin:dced:{c.id}` | admin-permissions.ts:120 |
| admin.ts:5518 | dcSaved | ↩️ بازگشت | `admin:dc1:{c.id}` | admin-permissions.ts:120 |
| admin.ts:5529 | dcCreatedView | 📋 لیست کدها | `admin:dcl:l:0` | admin-permissions.ts:120 |
| admin.ts:5530 | dcCreatedView | ➕ ساخت کد دیگر | `admin:dcnew` | admin-permissions.ts:120 |
| admin.ts:5556 | gone | ➕ ساخت کد جدید | `admin:dcnew` | admin-permissions.ts:120 |
| admin.ts:5702 | discountRoute | 🔁 تلاش دوباره | `admin:dcok` | admin-permissions.ts:120 |
| admin.ts:5712 | discountRoute | 🎟️ ساخت کد دیگر | `admin:dcnew` | admin-permissions.ts:120 |
| admin.ts:5713 | discountRoute | ↩️ بازگشت | `admin:dc` | admin-permissions.ts:120 |
| admin.ts:5791 | discountRoute | ⏳ ویرایش انقضا | `admin:dcef:{dc.id}:e` | admin-permissions.ts:120 |
| admin.ts:5791 | discountRoute | ↩️ بازگشت | `admin:dc1:{dc.id}` | admin-permissions.ts:120 |
| admin.ts:5807 | discountRoute | ⚪ تأیید غیرفعال‌سازی | `admin:dctgoff:{dc.id}` | admin-permissions.ts:120 |
| admin.ts:5808 | discountRoute | ❌ انصراف | `admin:dc1:{dc.id}` | admin-permissions.ts:120 |
| admin.ts:5846 | discountRoute | ✅ بله، حذف کن | `admin:dcdelok:{dc.id}` | admin-permissions.ts:120 |
| admin.ts:5847 | discountRoute | ❌ انصراف | `admin:dc1:{dc.id}` | admin-permissions.ts:120 |
| admin.ts:5867 | discountRoute | 📋 لیست کدها | `admin:dcl:l:0` | admin-permissions.ts:120 |
| admin.ts:5950 | discountText | ➕ ساخت کد جدید | `admin:dcnew` | admin-permissions.ts:120 |
| admin.ts:5970 | thankYouHome | 🖼️ تغییر تصویر | `admin:tyimg` | admin.ts:7905 |
| admin.ts:5971 | thankYouHome | 📝 ویرایش متن | `admin:tytxt` | admin.ts:7929 |
| admin.ts:5974 | thankYouHome | 👁️ پیش‌نمایش | `admin:typrev` | admin.ts:7942 |
| admin.ts:5975 | thankYouHome | ⚪ غیرفعال کردن | `admin:tytg` | admin.ts:7956 |
| admin.ts:5975 | thankYouHome | 🟢 فعال کردن | `admin:tytg` | admin.ts:7956 |
| admin.ts:6022 | broadcastKb | 📢 ارسال اعلان | `admin:bcnew` | admin.ts:7984 |
| admin.ts:6023 | broadcastKb | 📊 گزارش ارسال | `admin:bcrep` | admin.ts:8094 |
| admin.ts:6086 | growthHome | 🎟 تخفیف‌ها | `admin:dc` | admin-permissions.ts:120 |
| admin.ts:6087 | growthHome | 🧪 تست رایگان | `admin:tr` | admin.ts:7833 |
| admin.ts:6089 | growthHome | 🎁 دعوت دوستان | `admin:ref` | admin.ts:8123 |
| admin.ts:6117 | commsHome | 🎉 پیام تشکر | `admin:ty` | admin.ts:7829 |
| admin.ts:6118 | commsHome | 📢 اعلان همگانی | `admin:bc` | admin.ts:7826 |
| admin.ts:6120 | commsHome | 📌 عضویت اجباری | `admin:fc` | admin-permissions.ts:120 |
| admin.ts:6203 | referralsHome | 👤 دعوت‌کنندگان | `admin:refl` | admin.ts:8169 |
| admin.ts:6204 | referralsHome | 💵 پاداش‌ها | `admin:refrw:0` | admin.ts:8200 |
| admin.ts:6206 | referralsHome | ⚙️ تنظیمات پاداش | `admin:refset` | admin.ts:8126 |
| admin.ts:6230 | referralConfig | ✏️ تغییر مبلغ پاداش | `admin:refsetamt` | admin.ts:8163 |
| admin.ts:6231 | referralConfig | {st.enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} | `admin:refsettgl` | admin.ts:8129 |
| admin.ts:6272 | securityHome | 🔎 بررسی امنیت | `admin:secchk` | admin.ts:8254 |
| admin.ts:6273 | securityHome | 📋 فعالیت مدیر | `admin:audit:0` | admin.ts:8257 |
| admin.ts:6296 | securityCheck | 🔄 بروزرسانی | `admin:secchk` | admin.ts:8254 |
| admin.ts:6455 | route | ⚪ تأیید غیرفعال‌سازی | `admin:spctgoff` | admin-permissions.ts:120 |
| admin.ts:6484 | route | 👥 کاربر | `admin:usearch` | admin.ts:6519 |
| admin.ts:6485 | route | 📦 سرویس / سفارش | `admin:ssearch` | admin.ts:6780 |
| admin.ts:6615 | route | 🚫 تأیید مسدودسازی | `admin:ubok:{u.id}` | admin.ts:6630 |
| admin.ts:6626 | route | 🔓 تأیید رفع مسدودی | `admin:uubok:{u.id}` | admin.ts:6631 |
| admin.ts:6827 | route | 🔄 تلاش مجدد | `admin:{a}:{b}` | admin-permissions.ts:120 |
| admin.ts:6836 | route | {a === "ssync" ? «🔄 بروزرسانی» : «🔄 بروزرسانی»} | `admin:{a}:{b}` | admin-permissions.ts:120 |
| admin.ts:6888 | route | ۷ روز | `admin:srenc:{b}:7` | admin.ts:6900 |
| admin.ts:6889 | route | ۳۰ روز | `admin:srenc:{b}:30` | admin.ts:6900 |
| admin.ts:6892 | route | ۶۰ روز | `admin:srenc:{b}:60` | admin.ts:6900 |
| admin.ts:6893 | route | ۹۰ روز | `admin:srenc:{b}:90` | admin.ts:6900 |
| admin.ts:6918 | route | ✅ تأیید تمدید | `admin:srenok:{b}:{c}` | admin.ts:6922 |
| admin.ts:6930 | fail | 🔄 تلاش مجدد | `admin:srenok:{b}:{c}` | admin.ts:6922 |
| admin.ts:6999 | route | 🚫 تأیید توقف | `admin:sstopok:{b}` | admin.ts:7014 |
| admin.ts:7010 | route | 🗑️ تأیید حذف | `admin:sdelok:{b}` | admin.ts:7015 |
| admin.ts:7103 | route | 🔄 بروزرسانی | `admin:srvh` | admin.ts:7082 |
| admin.ts:7153 | route | 🔄 بروزرسانی | `admin:srvsync` | admin.ts:7107 |
| admin.ts:7178 | route | {userItemLabel(nm.get(id) ?? "#" + id)} | `admin:u:{id}` | admin.ts:6525 |
| admin.ts:7203 | route | 📡 Inbounds | `admin:xi:{b}` | admin.ts:7215 |
| admin.ts:7204 | route | 👤 Clients | `admin:xc:{b}` | admin.ts:7216 |
| admin.ts:7207 | route | 📶 Traffic | `admin:xt:{b}` | admin.ts:7217 |
| admin.ts:7208 | route | 🧪 تست اتصال | `admin:xtest:{b}` | admin.ts:7220 |
| admin.ts:7236 | route | 🔄 همگام‌سازی | `admin:xtest:{b}` | admin.ts:7220 |
| admin.ts:7247 | route | 🔄 تلاش مجدد | `admin:xtest:{b}` | admin.ts:7220 |
| admin.ts:7272 | route | ⚪ تأیید غیرفعال‌سازی | `admin:srvtgoff:{b}` | admin.ts:7291 |
| admin.ts:7273 | route | ❌ انصراف | `admin:srva:{b}` | admin.ts:7251 |
| admin.ts:7428 | route | ✅ بله، حذف شود | `admin:srvdelok:{b}` | admin.ts:7407 |
| admin.ts:7429 | route | ❌ خیر | `admin:srva:{b}` | admin.ts:7251 |
| admin.ts:7443 | route | ↩️ بازگشت | `admin:srvl` | admin.ts:7076 |
| admin.ts:7479 | route | {KEEP_ROW}✅ موفق | `admin:ftf:ok:0` | admin.ts:7458 |
| admin.ts:7480 | route | ❌ ناموفق | `admin:ftf:fail:0` | admin.ts:7458 |
| admin.ts:7482 | route | {KEEP_ROW}⏳ در انتظار | `admin:ftf:pend:0` | admin.ts:7458 |
| admin.ts:7545 | route | 🚫 تأیید لغو سفارش | `admin:ocanok:{b}` | admin.ts:7549 |
| admin.ts:7646 | route | ❌ انصراف | `admin:t:{b}` | admin.ts:7610 |
| admin.ts:7665 | route | ❌ انصراف | `admin:t:{b}` | admin.ts:7610 |
| admin.ts:7678 | route | {tkE(status)} {tkL(status)} | `admin:tset:{b}:{status}` | admin.ts:7727 |
| admin.ts:7708 | route | {prioE(priority)} {prioL(priority)} | `admin:tpset:{b}:{priority}` | admin.ts:7787 |
| admin.ts:7751 | route | 🆕 درخواست جدید | `menu:support` | handlers.ts:1815 |
| admin.ts:7868 | route | ⚪ تأیید غیرفعال‌سازی | `admin:trtgoff` | admin.ts:7884 |
| admin.ts:7917 | route | 🗑️ حذف تصویر | `admin:tyimgdel` | admin.ts:7921 |
| admin.ts:7969 | route | ⚪ تأیید غیرفعال‌سازی | `admin:tytgoff` | admin.ts:7978 |
| admin.ts:8000 | route | 👤 همه کاربران | `admin:bca:all` | admin.ts:8010 |
| admin.ts:8002 | route | 📦 دارای سرویس | `admin:bca:svc` | admin.ts:8010 |
| admin.ts:8003 | route | ⚪ بدون سرویس | `admin:bca:nosvc` | admin.ts:8010 |
| admin.ts:8146 | route | ⚪ تأیید غیرفعال‌سازی | `admin:refsettgloff` | admin.ts:8156 |
| admin.ts:8192 | route | 👤 {esc(nm.get(id) ?? "#" + id)}: {fa(cnt)} دعوت | `admin:u:{id}` | admin.ts:6525 |
| admin.ts:8240 | route | ✅ {first(r.referrer_user_id)} ← {first(r.referred_user_id)} · {fa(Number(r.reward_amount_toman ?? 0))} | `admin:ref` | admin.ts:8123 |
| admin.ts:8283 | handleAdminText | ↩️ بازگشت | `admin:rep` | admin-permissions.ts:120 |
| admin.ts:8313 | handleAdminText | ➕ ثبت کارت | `admin:cardadd` | admin-permissions.ts:120 |
| admin.ts:8397 | handleAdminText | {KEEP_ROW}🔎 جستجوی دوباره | `admin:fts` | admin.ts:7462 |
| admin.ts:8415 | handleAdminText | 🧾 جزئیات تراکنش | `admin:pay:{p.id}` | admin-permissions.ts:120 |
| admin.ts:8432 | handleAdminText | 🧾 تراکنش‌های کاربر | `admin:ftf:u{u.id}:0` | admin.ts:7458 |
| admin.ts:8505 | handleAdminText | 🔎 جستجوی دوباره | `admin:ssearch` | admin.ts:6780 |
| admin.ts:8557 | handleAdminText | 🔎 جستجوی دوباره | `admin:ssearch` | admin.ts:6780 |
| admin.ts:8581 | handleAdminText | {serviceItemLabel(s.publicId)} | `admin:s:{s.id}` | admin.ts:6787 |
| admin.ts:8637 | handleAdminText | ✅ تأیید و اعمال | `admin:wok:{u.id}:{amount}:{nonce}` | admin.ts:6700 |
| admin.ts:8677 | handleAdminText | ❌ انصراف | `admin:t:{id}` | admin.ts:7610 |
| admin.ts:8697 | handleAdminText | ✍️ ارسال پیام جدید | `ticket:followup:{t.id}` | handlers.ts:2492 |
| admin.ts:8698 | handleAdminText | ✅ مشکلم حل شد | `ticket:resolve:{t.id}` | handlers.ts:2492 |
| admin.ts:8735 | handleAdminText | 🎫 مشاهده درخواست | `admin:t:{t.id}` | admin.ts:7610 |
| admin.ts:8752 | handleAdminText | ❌ انصراف | `admin:t:{id}` | admin.ts:7610 |
| admin.ts:8809 | handleAdminText | ✅ تأیید و ارسال | `admin:bcok` | admin.ts:8022 |
| card-payments.ts:268 | adminAlertKeyboard | ❌ رد | `admin:payno:{p.id}` | admin-permissions.ts:120 |
| card-payments.ts:268 | adminAlertKeyboard | {KEEP_ROW}✅ تأیید | `admin:payokc:{p.id}` | admin-permissions.ts:120 |
| card-payments.ts:285 | userApprovedKb | {KEEP_ROW}🔙 منوی اصلی | `menu:home` | handlers.ts:1753 |
| card-payments.ts:285 | userApprovedKb | 📦 سرویس‌های من | `menu:services` | handlers.ts:1760 |
| card-payments.ts:285 | userApprovedKb | 🛒 خرید سرویس | `menu:buy` | handlers.ts:1757 |
| card-payments.ts:304 | pick | {REJECT_PRESETS[code] ?? code} | `admin:payrj:{p.id}:{code}` | admin-permissions.ts:120 |
| card-payments.ts:315 | rejectReasonKb | {KEEP_ROW}🔙 بازگشت | `admin:payrjb:{p.id}` | admin-permissions.ts:120 |
| card-payments.ts:315 | rejectReasonKb | ✍️ دلیل دلخواه | `admin:payrjc:{p.id}` | admin-permissions.ts:120 |
| card-payments.ts:315 | rejectReasonKb | {KEEP_ROW}{date[0]} | `{date[1]}` | — |
| card-payments.ts:315 | rejectReasonKb | {amt[0]} | `{amt[1]}` | — |
| card-payments.ts:315 | rejectReasonKb | {KEEP_ROW}{dup[0]} | `{dup[1]}` | — |
| card-payments.ts:315 | rejectReasonKb | {img[0]} | `{img[1]}` | — |
| card-payments.ts:315 | rejectReasonKb | {KEEP_ROW}{inv[0]} | `{inv[1]}` | — |
| card-payments.ts:330 | rejectCustomKb | {KEEP_ROW}🔙 بازگشت | `admin:payno:{p.id}` | admin-permissions.ts:120 |
| card-payments.ts:356 | userRejectedKb | {KEEP_ROW}🔙 منوی اصلی | `menu:home` | handlers.ts:1753 |
| card-payments.ts:356 | userRejectedKb | 💬 پشتیبانی | `menu:support` | handlers.ts:1815 |
| card-payments.ts:356 | userRejectedKb | {KEEP_ROW}💳 افزایش موجودی | `wallet:add` | card-payments.ts:691 |
| card-payments.ts:392 | amountKeyboard | {cpMoney(v)} | `cpay:amt:{v}` | — |
| card-payments.ts:396 | amountKeyboard | {KEEP_ROW}🔙 بازگشت | `cpay:back` | — |
| card-payments.ts:396 | amountKeyboard | {KEEP_ROW}✍️ مبلغ دلخواه | `cpay:custom` | — |
| card-payments.ts:415 | methodKeyboard | ❌ انصراف | `cpay:cancel` | admin.ts:6492 |
| card-payments.ts:415 | methodKeyboard | {KEEP_ROW}✏️ تغییر مبلغ | `cpay:edit` | — |
| card-payments.ts:415 | methodKeyboard | {KEEP_ROW}💳 کارت به کارت | `cpay:card:{amount}` | — |
| card-payments.ts:440 | cardKeyboard | ❌ انصراف | `cpay:x:{p.id}` | admin.ts:7189 |
| card-payments.ts:440 | cardKeyboard | {KEEP_ROW}📤 ارسال رسید | `cpay:rcpt:{p.id}` | — |
| card-payments.ts:479 | receivedKeyboard | 🏠 منوی اصلی | `menu:home` | handlers.ts:1753 |
| card-payments.ts:479 | receivedKeyboard | 👛 کیف پول | `menu:wallet` | handlers.ts:1766 |
| card-payments.ts:485 | expiredView | 🔁 شروع دوباره | `wallet:add` | card-payments.ts:691 |
| card-payments.ts:502 | restartKeyboard | 🔙 بازگشت | `wallet:add` | card-payments.ts:691 |
| card-payments.ts:510 | unavailable | 🏠 منوی اصلی | `menu:home` | handlers.ts:1753 |
| card-payments.ts:510 | unavailable | ↩️ بازگشت | `menu:wallet` | handlers.ts:1766 |
| card-payments.ts:510 | unavailable | 💬 پشتیبانی | `menu:support` | handlers.ts:1815 |
| card-payments.ts:586 | createPayment | 🏠 منوی اصلی | `menu:home` | handlers.ts:1753 |
| card-payments.ts:586 | createPayment | 💬 پشتیبانی | `menu:support` | handlers.ts:1815 |
| card-payments.ts:660 | askReceipt | ❌ انصراف | `cpay:x:{p.id}` | admin.ts:7189 |
| dashboard.ts:97 | K | {i === 0 ? «{KEEP_ROW}{label}» : «{label}»} | `{data}` | — |
| dashboard.ts:102 | HOME | 🏠 منوی اصلی | `admin:console` | admin-permissions.ts:120 |
| dashboard.ts:560 | dashboardScreen | 💳 پرداخت‌ها ({fa(s.pendingPayments ?? 0)}) | `admin:fpay:pending:0:dash` | admin.ts:7506 |
| dashboard.ts:564 | dashboardScreen | 💬 تیکت‌ها ({fa(s.openTickets ?? 0)}) | `admin:tl:open:0:dash` | admin.ts:7607 |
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
| dashboard.ts:760 | financeScreen | 💳 در انتظار تأیید | `admin:fpay:pending:0:dash` | admin.ts:7506 |
| dashboard.ts:761 | financeScreen | 🧾 تراکنش‌ها | `admin:ftx:0:dash` | admin.ts:7493 |
| dashboard.ts:763 | financeScreen | 📈 گزارش مالی | `admin:rep:m` | admin-permissions.ts:120 |
| dashboard.ts:827 | servicesScreen | 🟢 فعال | `admin:sl:active:0:dash` | admin.ts:6783 |
| dashboard.ts:828 | servicesScreen | ⌛ منقضی | `admin:sl:expired:0:dash` | admin.ts:6783 |
| dashboard.ts:831 | servicesScreen | 🟡 در حال پردازش | `admin:sl:processing:0:dash` | admin.ts:6783 |
| dashboard.ts:832 | servicesScreen | 🖥 به تفکیک سرور | `admin:sstsrv:0` | admin-permissions.ts:120 |
| dashboard.ts:905 | byServerScreen | ◀️ قبلی | `admin:sstsrv:{p - 1}` | admin-permissions.ts:120 |
| dashboard.ts:906 | byServerScreen | {fa(p + 1)} از {fa(pages)} | `admin:dnop` | admin-permissions.ts:120 |
| dashboard.ts:907 | byServerScreen | بعدی ▶️ | `admin:sstsrv:{p + 1}` | admin-permissions.ts:120 |
| dashboard.ts:953 | serverResultScreen | 🔄 بررسی دوباره | `admin:hsrv` | admin-permissions.ts:120 |
| forced.ts:68 | NAV | ↩️ بازگشت | `admin:fc` | admin-permissions.ts:120 |
| forced.ts:69 | NAV | 🏠 منوی اصلی | `admin:home` | admin.ts:6474 |
| forced.ts:71 | CANCEL | ❌ انصراف | `admin:cancel` | admin.ts:6492 |
| forced.ts:77 | kb | {l} | `{d}` | — |
| forced.ts:284 | gateMessage | 📢 {c.title?.trim() \|\| (c.username ? "@" + c.username : "کانال رسمی ApexNet")} | `URL: {url}` | — |
| forced.ts:289 | gateMessage | ✅ عضو شدم | `fc:check` | — |
| forced.ts:379 | handleCheck | 🔄 تلاش دوباره | `fc:check` | — |
| forced.ts:402 | handleCheck | 🔄 تلاش دوباره | `fc:check` | — |
| forced.ts:450 | home | ➕ افزودن کانال | `admin:fcadd` | admin-permissions.ts:120 |
| forced.ts:452 | home | ↩️ بازگشت | `admin:comms` | admin.ts:7823 |
| forced.ts:453 | home | 🏠 منوی اصلی | `admin:home` | admin.ts:6474 |
| forced.ts:475 | home | 📢 کانال‌ها | `admin:fcl` | admin-permissions.ts:120 |
| forced.ts:476 | home | ➕ افزودن کانال | `admin:fcadd` | admin-permissions.ts:120 |
| forced.ts:479 | home | {enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} | `admin:fctg` | admin-permissions.ts:120 |
| forced.ts:480 | home | 👁 پیش‌نمایش | `admin:fcpv` | admin-permissions.ts:120 |
| forced.ts:483 | home | ↩️ بازگشت | `admin:comms` | admin.ts:7823 |
| forced.ts:484 | home | 🏠 منوی اصلی | `admin:home` | admin.ts:6474 |
| forced.ts:505 | toggleGlobal | 📌 عضویت اجباری | `admin:fc` | admin-permissions.ts:120 |
| forced.ts:506 | toggleGlobal | 🏠 منوی اصلی | `admin:home` | admin.ts:6474 |
| forced.ts:522 | toggleGlobal | ➕ افزودن کانال | `admin:fcadd` | admin-permissions.ts:120 |
| forced.ts:523 | toggleGlobal | ↩️ بازگشت | `admin:fc` | admin-permissions.ts:120 |
| forced.ts:539 | toggleGlobal | 📌 عضویت اجباری | `admin:fc` | admin-permissions.ts:120 |
| forced.ts:540 | toggleGlobal | 🏠 منوی اصلی | `admin:home` | admin.ts:6474 |
| forced.ts:550 | list | ◀️ قبلی | `admin:fcl:p:{page - 1}` | admin-permissions.ts:120 |
| forced.ts:551 | list | بعدی ▶️ | `admin:fcl:p:{page + 1}` | admin-permissions.ts:120 |
| forced.ts:566 | list | {!c.enabled ? "⚪" : c.botIsAdmin ? "🟢" : "⚠️"} {c.username ? "@" + c.username : c.title} | `admin:fc1:{c.id}` | admin-permissions.ts:120 |
| forced.ts:571 | list | ➕ افزودن کانال | `admin:fcadd` | admin-permissions.ts:120 |
| forced.ts:599 | channelPage | 🩺 بررسی ربات | `admin:fcchk:{c.id}` | admin-permissions.ts:120 |
| forced.ts:600 | channelPage | ✏️ ویرایش لینک | `admin:fcln:{c.id}` | admin-permissions.ts:120 |
| forced.ts:603 | channelPage | {c.enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} | `admin:fcct:{c.id}` | admin-permissions.ts:120 |
| forced.ts:604 | channelPage | 🗑 حذف | `admin:fcdel:{c.id}` | admin-permissions.ts:120 |
| forced.ts:607 | channelPage | ↩️ بازگشت | `admin:fcl` | admin-permissions.ts:120 |
| forced.ts:608 | channelPage | 🏠 منوی اصلی | `admin:home` | admin.ts:6474 |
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
| forced.ts:904 | forcedAdminText | 🏠 منوی اصلی | `admin:home` | admin.ts:6474 |
| forced.ts:939 | forcedAdminRoute | ⚪ تأیید غیرفعال‌سازی | `admin:fctgoff` | admin-permissions.ts:120 |
| forced.ts:975 | forcedAdminRoute | ↩️ بازگشت | `admin:fc` | admin-permissions.ts:120 |
| forced.ts:979 | forcedAdminRoute | ↩️ بازگشت | `admin:fc` | admin-permissions.ts:120 |
| forced.ts:1013 | forcedAdminRoute | 🩺 بررسی دوباره | `admin:fcchk:{ch.id}` | admin-permissions.ts:120 |
| forced.ts:1014 | forcedAdminRoute | 📢 صفحه‌ی کانال | `admin:fc1:{ch.id}` | admin-permissions.ts:120 |
| forced.ts:1016 | forcedAdminRoute | 🏠 منوی اصلی | `admin:home` | admin.ts:6474 |
| forced.ts:1053 | forcedAdminRoute | ⚪ تأیید غیرفعال‌سازی | `admin:fcctoff:{ch.id}` | admin-permissions.ts:120 |
| forced.ts:1054 | forcedAdminRoute | ❌ انصراف | `admin:fc1:{ch.id}` | admin-permissions.ts:120 |
| forced.ts:1067 | forcedAdminRoute | 🩺 بررسی ربات | `admin:fcchk:{ch.id}` | admin-permissions.ts:120 |
| forced.ts:1068 | forcedAdminRoute | 📢 صفحه‌ی کانال | `admin:fc1:{ch.id}` | admin-permissions.ts:120 |
| forced.ts:1070 | forcedAdminRoute | 🏠 منوی اصلی | `admin:home` | admin.ts:6474 |
| forced.ts:1088 | forcedAdminRoute | 📢 صفحه‌ی کانال | `admin:fc1:{ch.id}` | admin-permissions.ts:120 |
| forced.ts:1089 | forcedAdminRoute | 📌 عضویت اجباری | `admin:fc` | admin-permissions.ts:120 |
| forced.ts:1091 | forcedAdminRoute | 🏠 منوی اصلی | `admin:home` | admin.ts:6474 |
| forced.ts:1113 | forcedAdminRoute | 📢 صفحه‌ی کانال | `admin:fc1:{ch.id}` | admin-permissions.ts:120 |
| forced.ts:1114 | forcedAdminRoute | 📌 عضویت اجباری | `admin:fc` | admin-permissions.ts:120 |
| forced.ts:1116 | forcedAdminRoute | 🏠 منوی اصلی | `admin:home` | admin.ts:6474 |
| forced.ts:1131 | forcedAdminRoute | 🗑 بله، حذف شود | `admin:fcdelok:{ch.id}` | admin-permissions.ts:120 |
| forced.ts:1132 | forcedAdminRoute | ❌ انصراف | `admin:fc1:{ch.id}` | admin-permissions.ts:120 |
| forced.ts:1154 | forcedAdminRoute | 📢 کانال‌ها | `admin:fcl` | admin-permissions.ts:120 |
| forced.ts:1155 | forcedAdminRoute | 📌 عضویت اجباری | `admin:fc` | admin-permissions.ts:120 |
| forced.ts:1157 | forcedAdminRoute | 🏠 منوی اصلی | `admin:home` | admin.ts:6474 |
| handlers.ts:307 | sendTerms | ✅ قوانین را می‌پذیرم | `terms:accept` | — |
| handlers.ts:1306 | handlePurchaseCallback | ❌ لغو / ❌ Cancel | `buy:cancel` | handlers.ts:1065 |
| handlers.ts:1306 | handlePurchaseCallback | ↩️ بازگشت / ↩️ Back | `buy:back` | handlers.ts:1078 |
| handlers.ts:1306 | handlePurchaseCallback | {language === "fa" ? «➕ افزایش موجودی» : «➕ Add funds»} | `wallet:add` | card-payments.ts:691 |
| handlers.ts:1636 | handleRenewalCallback | ❌ لغو / ❌ Cancel | `renew:cancel` | handlers.ts:1504 |
| handlers.ts:1636 | handleRenewalCallback | ↩️ بازگشت / ↩️ Back | `renew:back` | handlers.ts:1514 |
| handlers.ts:1636 | handleRenewalCallback | {language === "fa" ? «➕ افزایش موجودی» : «➕ Add funds»} | `wallet:add` | card-payments.ts:691 |
| handlers.ts:1905 | handleAdmin | {server.flag} {server.name} · {status} | `admin:test:{server.id}` | handlers.ts:1974 |
| handlers.ts:1906 | handleAdmin | {fa ? «🗑 حذف» : «🗑 Delete»} | `admin:delete:{server.id}` | handlers.ts:2029 |
| handlers.ts:1906 | handleAdmin | {server.enabled ? «{fa ? «🔴 غیرفعال‌سازی» : «🔴 Disable»}» : «{fa ? «🟢 فعال‌سازی» : «🟢 Enable»}»} | `admin:toggle:{server.id}:{!server.enabled}` | admin-permissions.ts:120 |
| handlers.ts:1921 | handleAdmin | ↩️ بازگشت / ↩️ Back | `admin:dashboard` | admin-permissions.ts:120 |
| handlers.ts:1921 | handleAdmin | {fa ? «➕ راهنمای افزودن سرور» : «➕ Add server instructions»} | `admin:add` | handlers.ts:1945 |
| handlers.ts:1957 | handleAdmin | ✅ {ticket.subject} · {ticket.publicId} | `admin:ticket:resolve:{ticket.id}` | handlers.ts:2042 |
| handlers.ts:1961 | handleAdmin | ↩️ بازگشت / ↩️ Back | `admin:dashboard` | admin-permissions.ts:120 |
| handlers.ts:2163 | registerBotHandlers | ↩️ بازگشت / ↩️ Back | `menu:home` | handlers.ts:1753 |
| handlers.ts:2557 | registerBotHandlers | ↩️ بازگشت / ↩️ Back | `menu:settings` | handlers.ts:1849 |
| keyboards.ts:8 | languageKeyboard | 🇬🇧 English | `language:en` | handlers.ts:2428 |
| keyboards.ts:8 | languageKeyboard | 🇮🇷 فارسی | `language:fa` | handlers.ts:2427 |
| keyboards.ts:14 | mainKeyboard | 👤 حساب کاربری / 👤 Account | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| keyboards.ts:14 | mainKeyboard | 💬 پشتیبانی / 💬 Support | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| keyboards.ts:14 | mainKeyboard | 🎁 دعوت دوستان / 🎁 Invite friends | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| keyboards.ts:14 | mainKeyboard | 📱 راهنمای اتصال / 📲 Connection guide | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| keyboards.ts:14 | mainKeyboard | 💳 کیف پول / 💳 Wallet | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| keyboards.ts:14 | mainKeyboard | 🧪 تست رایگان / 🆓 Free trial | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| keyboards.ts:14 | mainKeyboard | 📦 سرویس‌های من / 📦 My services | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| keyboards.ts:14 | mainKeyboard | 🛒 خرید سرویس / 🛍️ Buy service | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| keyboards.ts:32 | accountKeyboard | {KEEP_ROW}{(fa ? "🔙 منوی اصلی" : "🔙 Main menu")} | `menu:home` | handlers.ts:1753 |
| keyboards.ts:32 | accountKeyboard | 📦 سرویس‌های من / 📦 My services | `menu:services` | handlers.ts:1760 |
| keyboards.ts:32 | accountKeyboard | {KEEP_ROW}🎁 دعوت دوستان / 🎁 Invite friends | `menu:referrals` | handlers.ts:1791 |
| keyboards.ts:32 | accountKeyboard | {fa ? «💳 افزایش موجودی» : «💳 Add funds»} | `wallet:add` | card-payments.ts:691 |
| keyboards.ts:32 | accountKeyboard | {KEEP_ROW}🛒 خرید سرویس / 🛍️ Buy service | `menu:buy` | handlers.ts:1757 |
| keyboards.ts:75 | backKeyboard | ↩️ بازگشت / ↩️ Back | `{callback}` | — |
| keyboards.ts:81 | buyUnavailableKeyboard | {fa ? «🔙 منوی اصلی» : «🔙 Main menu»} | `menu:home` | handlers.ts:1753 |
| keyboards.ts:81 | buyUnavailableKeyboard | {KEEP_ROW}💬 پشتیبانی / 💬 Support | `menu:support` | handlers.ts:1815 |
| keyboards.ts:89 | guideKeyboard | {KEEP_ROW}{(fa ? "🔙 منوی اصلی" : "🔙 Main menu")} | `menu:home` | handlers.ts:1753 |
| keyboards.ts:89 | guideKeyboard | {KEEP_ROW}💬 پشتیبانی / 💬 Support | `menu:support` | handlers.ts:1815 |
| keyboards.ts:89 | guideKeyboard | 📦 سرویس‌های من / 📦 My services | `menu:services` | handlers.ts:1760 |
| keyboards.ts:89 | guideKeyboard | {KEEP_ROW}{(fa ? "📥 دانلود برنامه‌ها" : "📥 Download apps")} | `menu:apps` | handlers.ts:1812 |
| keyboards.ts:109 | appsKeyboard | {(i % 2 === 0 ? KEEP_ROW : "")}{app.label} | `URL: {app.url}` | — |
| keyboards.ts:112 | appsKeyboard | {language === "fa" ? «🔙 بازگشت» : «↩️ بازگشت / ↩️ Back»} | `menu:guide` | handlers.ts:1809 |
| keyboards.ts:120 | purchaseNav | {quit(language)} | `buy:cancel` | handlers.ts:1065 |
| keyboards.ts:120 | purchaseNav | {KEEP_ROW}{prevStep(language)} | `buy:back` | handlers.ts:1078 |
| keyboards.ts:129 | serverKeyboard | {KEEP_ROW}{servers[i]!.flag} {servers[i]!.name} | `buy:server:{servers[i]!.id}` | handlers.ts:1160 |
| keyboards.ts:134 | serverKeyboard | {second.flag} {second.name} | `buy:server:{second.id}` | handlers.ts:1160 |
| keyboards.ts:137 | serverKeyboard | {KEEP_ROW}{(language === "fa" ? "🔙 منوی اصلی" : "🔙 Main menu")} | `menu:home` | handlers.ts:1753 |
| keyboards.ts:147 | volumeKeyboard | {index % 2 === 0 ? KEEP_ROW : ""}{new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(volume)} {language === "fa" ? "گیگابایت" : "GB"} | `buy:volume:{volume}` | handlers.ts:1208 |
| keyboards.ts:153 | volumeKeyboard | {KEEP_ROW}{(language === "fa" ? "✍️ حجم دلخواه" : "✍️ Custom volume")} | `buy:volume:custom` | handlers.ts:1185 |
| keyboards.ts:164 | customVolumeKeyboard | ❌ لغو / ❌ Cancel | `buy:volume:cancel` | handlers.ts:1185 |
| keyboards.ts:171 | durationKeyboard | {index % 2 === 0 ? KEEP_ROW : ""}{new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(days)} {language === "fa" ? "روز" : "days"} | `buy:days:{days}` | handlers.ts:2506 |
| keyboards.ts:187 | discountButton | {hasDiscount ? «{fa ? «🗑️ حذف کد تخفیف» : «🗑️ Remove discount code»}» : «{fa ? «🏷️ اعمال کد تخفیف» : «🏷️ Apply discount code»}»} | `{hasDiscount ? «{prefix}:discount:remove» : «{prefix}:discount:apply»}` | — |
| keyboards.ts:209 | reviewKeyboard | {KEEP_ROW}{fa ? "✅ تأیید و پرداخت" : "✅ Confirm and pay"} | `buy:confirm` | handlers.ts:1266 |
| keyboards.ts:211 | reviewKeyboard | {KEEP_ROW}{fa ? "💳 افزایش موجودی" : "💳 Add funds"} | `wallet:add` | card-payments.ts:691 |
| keyboards.ts:214 | reviewKeyboard | {fa ? «🗑 حذف کد تخفیف» : «🗑 Remove discount code»} | `buy:discount:remove` | handlers.ts:2506 |
| keyboards.ts:216 | reviewKeyboard | {fa ? «🎟 ثبت کد تخفیف» : «🎟 Enter discount code»} | `buy:discount:apply` | handlers.ts:2506 |
| keyboards.ts:218 | reviewKeyboard | {quit(language)} | `buy:cancel` | handlers.ts:1065 |
| keyboards.ts:218 | reviewKeyboard | {KEEP_ROW}{fa ? "🔙 بازگشت" : "🔙 Back"} | `buy:back` | handlers.ts:1078 |
| keyboards.ts:239 | servicesKeyboard | {first.status === "active" ? "🟢" : "🔴"} {first.isTrial ? "🆓 " : ""}{first.code} {first.flag} | `service:view:{first.id}` | handlers.ts:2626 |
| keyboards.ts:244 | servicesKeyboard | {second.status === "active" ? "🟢" : "🔴"} {second.isTrial ? "🆓 " : ""}{second.code} {second.flag} | `service:view:{second.id}` | handlers.ts:2626 |
| keyboards.ts:252 | servicesKeyboard | {KEEP_ROW}{(language === "fa" ? "🔙 منوی اصلی" : "🔙 Main menu")} | `menu:home` | handlers.ts:1753 |
| keyboards.ts:252 | servicesKeyboard | 📱 راهنمای اتصال / 📲 Connection guide | `menu:guide` | handlers.ts:1809 |
| keyboards.ts:252 | servicesKeyboard | {KEEP_ROW}🛒 خرید سرویس / 🛍️ Buy service | `menu:buy` | handlers.ts:1757 |
| keyboards.ts:258 | servicesKeyboard | ↩️ بازگشت / ↩️ Back | `menu:home` | handlers.ts:1753 |
| keyboards.ts:258 | servicesKeyboard | 🛒 خرید سرویس / 🛍️ Buy service | `menu:buy` | handlers.ts:1757 |
| keyboards.ts:266 | serviceKeyboard | ↩️ بازگشت / ↩️ Back | `menu:services` | handlers.ts:1760 |
| keyboards.ts:266 | serviceKeyboard | {canRenew ? «{(fa ? "🔄 تمدید سرویس" : "🔄 Renew service")}» : «{fa ? «↩️ بازگشت» : «↩️ Back»}»} | `{canRenew ? «service:renew:{serviceId}» : «menu:services»}` | — |
| keyboards.ts:266 | serviceKeyboard | {fa ? «📊 مصرف سرویس» : «📊 Service usage»} | `service:usage:{serviceId}` | handlers.ts:2626 |
| keyboards.ts:266 | serviceKeyboard | {fa ? «📱 QR کد» : «📱 QR code»} | `service:qr:{serviceId}` | handlers.ts:2626 |
| keyboards.ts:266 | serviceKeyboard | {fa ? «🔐 دریافت کانفیگ» : «🔐 Get configuration»} | `service:config:{serviceId}` | handlers.ts:2626 |
| keyboards.ts:283 | renewalDurationKeyboard | {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(duration)} {language === "fa" ? "روز" : "days"} | `renew:days:{duration}` | handlers.ts:1500 |
| keyboards.ts:289 | renewalDurationKeyboard | ❌ لغو / ❌ Cancel | `renew:cancel` | handlers.ts:1504 |
| keyboards.ts:289 | renewalDurationKeyboard | ↩️ بازگشت / ↩️ Back | `renew:back` | handlers.ts:1514 |
| keyboards.ts:296 | renewalReviewKeyboard | ✅ تأیید / ✅ Confirm | `renew:confirm` | handlers.ts:1500 |
| keyboards.ts:298 | renewalReviewKeyboard | ❌ لغو / ❌ Cancel | `renew:cancel` | handlers.ts:1504 |
| keyboards.ts:298 | renewalReviewKeyboard | ↩️ بازگشت / ↩️ Back | `renew:back` | handlers.ts:1514 |
| keyboards.ts:304 | purchaseSuccessKeyboard | {fa ? «🏠 منوی اصلی» : «🏠 Main menu»} | `menu:home` | handlers.ts:1753 |
| keyboards.ts:304 | purchaseSuccessKeyboard | {fa ? «📦 سرویس‌های من» : «📦 My services»} | `menu:services` | handlers.ts:1760 |
| keyboards.ts:304 | purchaseSuccessKeyboard | {fa ? «📱 QR کد» : «📱 QR code»} | `service:qr:{serviceId}` | handlers.ts:2626 |
| keyboards.ts:304 | purchaseSuccessKeyboard | {fa ? «🔐 دریافت کانفیگ» : «🔐 Get configuration»} | `service:config:{serviceId}` | handlers.ts:2626 |
| keyboards.ts:314 | walletKeyboard | {fa ? «🔙 منوی اصلی» : «🔙 Main menu»} | `menu:home` | handlers.ts:1753 |
| keyboards.ts:314 | walletKeyboard | {KEEP_ROW}🛒 خرید سرویس / 🛍️ Buy service | `menu:buy` | handlers.ts:1757 |
| keyboards.ts:314 | walletKeyboard | {fa ? «📜 تاریخچه تراکنش‌ها» : «📜 Transaction history»} | `wallet:transactions` | handlers.ts:2523 |
| keyboards.ts:314 | walletKeyboard | {KEEP_ROW}{(fa ? "➕ افزایش موجودی" : "➕ Add funds")} | `wallet:add` | card-payments.ts:691 |
| keyboards.ts:324 | supportKeyboard | {fa ? «🏠 منوی اصلی» : «🏠 Main menu»} | `menu:home` | handlers.ts:1753 |
| keyboards.ts:324 | supportKeyboard | {fa ? «↩️ بازگشت» : «↩️ Back»} | `menu:home` | handlers.ts:1753 |
| keyboards.ts:324 | supportKeyboard | {(fa ? "📋 درخواست‌های من" : "📋 My requests")}{(activeTickets > 0 ? ` (${new Intl.NumberFormat(fa ? "fa-IR" : "en-US").format(activeTickets)})` : "")} | `menu:tickets` | handlers.ts:1840 |
| keyboards.ts:324 | supportKeyboard | {fa ? «❓ سایر موارد» : «❓ Other»} | `support:subject:other` | handlers.ts:2487 |
| keyboards.ts:324 | supportKeyboard | {fa ? «🛒 مشکل خرید» : «🛒 Purchase»} | `support:subject:purchase` | handlers.ts:2487 |
| keyboards.ts:324 | supportKeyboard | {fa ? «💳 مشکل پرداخت» : «💳 Payment»} | `support:subject:payment` | handlers.ts:2487 |
| keyboards.ts:324 | supportKeyboard | {fa ? «📦 مشکل سرویس» : «📦 Service»} | `support:subject:service` | handlers.ts:2487 |
| keyboards.ts:324 | supportKeyboard | {fa ? «🔌 مشکل اتصال» : «🔌 Connection»} | `support:subject:connection` | handlers.ts:2487 |
| keyboards.ts:346 | settingsKeyboard | ↩️ بازگشت / ↩️ Back | `menu:home` | handlers.ts:1753 |
| keyboards.ts:346 | settingsKeyboard | {fa ? «📅 اعلان انقضا» : «📅 Expiry alerts»} | `settings:toggle:expiry` | handlers.ts:2561 |
| keyboards.ts:346 | settingsKeyboard | {fa ? «💳 اعلان پرداخت» : «💳 Payment alerts»} | `settings:toggle:payment` | handlers.ts:2561 |
| keyboards.ts:346 | settingsKeyboard | {fa ? «🔔 اعلان سرویس» : «🔔 Service alerts»} | `settings:toggle:service` | handlers.ts:2561 |
| keyboards.ts:346 | settingsKeyboard | {fa ? «🌐 تغییر زبان» : «🌐 Change language»} | `settings:language` | handlers.ts:2556 |
| keyboards.ts:359 | ticketSubjectsKeyboard | ↩️ بازگشت / ↩️ Back | `menu:support` | handlers.ts:1815 |
| keyboards.ts:359 | ticketSubjectsKeyboard | {fa ? «❓ سایر موارد» : «❓ Other»} | `support:subject:other` | handlers.ts:2487 |
| keyboards.ts:359 | ticketSubjectsKeyboard | {fa ? «🛒 مشکل خرید» : «🛒 Purchase issue»} | `support:subject:purchase` | handlers.ts:2487 |
| keyboards.ts:359 | ticketSubjectsKeyboard | {fa ? «💳 مشکل پرداخت» : «💳 Payment issue»} | `support:subject:payment` | handlers.ts:2487 |
| keyboards.ts:359 | ticketSubjectsKeyboard | {fa ? «📦 مشکل سرویس» : «📦 Service issue»} | `support:subject:service` | handlers.ts:2487 |
| keyboards.ts:359 | ticketSubjectsKeyboard | {fa ? «🔌 مشکل اتصال» : «🔌 Connection issue»} | `support:subject:connection` | handlers.ts:2487 |
| keyboards.ts:373 | discountPromptKeyboard | ❌ لغو / ❌ Cancel | `{prefix}:discount:cancel` | — |
| keyboards.ts:382 | trialIntroKeyboard | ❌ انصراف / ❌ Cancel | `trial:cancel` | admin.ts:6492 |
| keyboards.ts:382 | trialIntroKeyboard | ✅ تایید و دریافت / ✅ Confirm and claim | `trial:confirm` | — |
| keyboards.ts:390 | trialNameKeyboard | 🔙 بازگشت / 🔙 Back | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| keyboards.ts:390 | trialNameKeyboard | ⚡ ApexNet Test | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| keyboards.ts:390 | trialNameKeyboard | 👤 {name} | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| keyboards.ts:400 | trialSuccessKeyboard | 📱 راهنمای اتصال / 📲 Connection guide | `menu:guide` | handlers.ts:1809 |
| keyboards.ts:400 | trialSuccessKeyboard | {KEEP_ROW}{(fa ? "🛒 خرید سرویس" : "🛒 Buy service")} | `menu:buy` | handlers.ts:1757 |
| keyboards.ts:400 | trialSuccessKeyboard | {KEEP_ROW}{(fa ? "📦 سرویس‌های من" : "📦 My services")} | `menu:services` | handlers.ts:1760 |
| keyboards.ts:410 | trialUnavailableKeyboard | {KEEP_ROW}{(fa ? "🔙 منوی اصلی" : "🔙 Main menu")} | `menu:home` | handlers.ts:1753 |
| keyboards.ts:410 | trialUnavailableKeyboard | 💬 پشتیبانی / 💬 Support | `menu:support` | handlers.ts:1815 |
| keyboards.ts:410 | trialUnavailableKeyboard | {KEEP_ROW}{(fa ? "🛒 خرید سرویس" : "🛒 Buy service")} | `menu:buy` | handlers.ts:1757 |
| keyboards.ts:422 | trialFailedKeyboard | {trialHome(fa)} | `menu:home` | handlers.ts:1753 |
| keyboards.ts:422 | trialFailedKeyboard | {trialBack(fa)} | `menu:home` | handlers.ts:1753 |
| keyboards.ts:422 | trialFailedKeyboard | 💬 پشتیبانی / 💬 Support | `menu:support` | handlers.ts:1815 |
| referrals.ts:79 | referralScreen | {KEEP_ROW}🔙 منوی اصلی | `menu:home` | handlers.ts:1753 |
| referrals.ts:79 | referralScreen | {KEEP_ROW}📤 ارسال لینک برای دوستان | `URL: https://t.me/share/url?url={encodeURIComponent(link)}` | — |
| referrals.ts:113 | referralList | {r.reward_status === "paid" ? "✅" : r.reward_status === "available" ? "🎁" : "⏳"} {name} · {jday(r.created_at)} | `{r.reward_status === "available" ? «referral:claim:{r.id}» : «ref:noop»}` | — |
| referrals.ts:118 | referralList | ◀️ قبلی | `ref:list:{page - 1}` | — |
| referrals.ts:119 | referralList | بعدی ▶️ | `ref:list:{page + 1}` | — |
| referrals.ts:121 | referralList | 🏠 منوی اصلی | `menu:home` | handlers.ts:1753 |
| referrals.ts:121 | referralList | ↩️ بازگشت | `menu:referrals` | handlers.ts:1791 |
| referrals.ts:149 | handleReferralCallback | {language === "fa" ? «🏠 منوی اصلی» : «🏠 Main menu»} | `menu:home` | handlers.ts:1753 |
| referrals.ts:149 | handleReferralCallback | {language === "fa" ? «🎁 دریافت پاداش» : «🎁 Claim reward»} | `{data}` | — |
| sched-admin.ts:387 | settingsScreen | 🔐 امنیت | `admin:sec` | admin.ts:8251 |
| sched-admin.ts:388 | settingsScreen | 💬 تنظیمات پشتیبانی | `admin:spc` | admin-permissions.ts:120 |
| sched-admin.ts:389 | settingsScreen | 👥 مدیران | `admin:am` | admin-management.ts:233 |
| sched-admin.ts:391 | settingsScreen | ↩️ بازگشت | `admin:home` | admin.ts:6474 |
| sched-admin.ts:392 | settingsScreen | 🏠 منوی اصلی | `admin:home` | admin.ts:6474 |
| sched-pure.ts:334 | userAlertKeyboard | {t.off} | `al:off:{serviceId}` | — |
| sched-pure.ts:334 | userAlertKeyboard | {t.usage} | `al:us:{serviceId}` | admin.ts:6531 |
| sched-pure.ts:334 | userAlertKeyboard | {t.renew} | `al:rn:{serviceId}` | — |
| sched-pure.ts:387 | trialEndMessage | 🏠 منوی اصلی | `menu:home` | handlers.ts:1753 |
| sched-pure.ts:387 | trialEndMessage | 🛒 خرید سرویس | `menu:buy` | handlers.ts:1757 |
| sched-pure.ts:400 | mutedMessage | {t.on} | `al:on:{serviceId}` | — |
| sched-pure.ts:426 | serverDownMessage | 🖥 صفحه‌ی سرور | `admin:srv:{sv.id}` | admin.ts:7079 |
| sched-pure.ts:426 | serverDownMessage | 🩺 بررسی سلامت | `admin:srvh` | admin.ts:7082 |
| sched-pure.ts:447 | serverUpMessage | 🖥 صفحه‌ی سرور | `admin:srv:{sv.id}` | admin.ts:7079 |
| sched-pure.ts:467 | overdueMessage | 🏠 منوی اصلی | `admin:home` | admin.ts:6474 |
| sched-pure.ts:467 | overdueMessage | ↩️ بازگشت | `admin:fin` | admin.ts:7448 |
| sched-pure.ts:467 | overdueMessage | 💳 پرداخت‌های در انتظار | `admin:fpay:pending:0` | admin.ts:7506 |
| server-settings.ts:195 | keyboard | {label} | `{data}` | — |
| server-settings.ts:202 | editButton | {SERVER_FIELDS[f].emoji} {f === "tls" ? "رمزنگاری" : f === "panel_username" ? "نام کاربری" : SERVER_FIELDS[f].title} | `admin:sse:{s.id}:{f}` | admin-permissions.ts:120 |
| server-settings.ts:239 | serverSettingsView | {s.enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} | `admin:srvtg:{s.id}` | admin.ts:7254 |
| server-settings.ts:242 | serverSettingsView | {KEEP_ROW}↩️ بازگشت | `admin:srv:{s.id}` | admin.ts:7079 |
| server-settings.ts:258 | serverSettingsView | 🗑 حذف سرور | `admin:srvdel:{s.id}` | admin.ts:7406 |
| server-settings.ts:278 | serverEditView | 🔁 تلاش دوباره | `admin:ssr:{s.id}:{f}` | admin-permissions.ts:120 |
| server-settings.ts:279 | serverEditView | 🔁 تلاش دوباره | `admin:ssok:{s.id}:{f}` | admin-permissions.ts:120 |
| server-settings.ts:280 | serverEditView | 🌐 همان دامنه پنل | `admin:ssd:{s.id}:{f}` | admin-permissions.ts:120 |
| server-settings.ts:282 | serverEditView | ❌ خیر | `admin:sst:{s.id}:{f}:0` | admin-permissions.ts:120 |
| server-settings.ts:282 | serverEditView | ✅ بله | `admin:sst:{s.id}:{f}:1` | admin-permissions.ts:120 |
| server-settings.ts:283 | serverEditView | ❌ انصراف | `admin:ssx:{s.id}:{f}` | admin-permissions.ts:120 |
| server-settings.ts:467 | accept | ✅ بله، ذخیره شود | `admin:ssok:{s.id}:{st.field}` | admin-permissions.ts:120 |
| server-settings.ts:468 | accept | ❌ خیر | `admin:ssx:{s.id}:{st.field}` | admin-permissions.ts:120 |
| server-settings.ts:508 | serverSettingsCallback | ↩️ بازگشت | `admin:srvl` | admin.ts:7076 |
| server-settings.ts:594 | serverSettingsText | ↩️ بازگشت | `admin:srvl` | admin.ts:7076 |
| support-contact.ts:94 | supportContactKeyboard | {KEEP_ROW}{L(language, "👨‍💻 ارتباط با پشتیبانی", "👨‍💻 Contact support")} | `URL: {supportUrl(username)}` | — |
| support-contact.ts:98 | supportContactKeyboard | {KEEP_ROW}{L(language, "🔙 منوی اصلی", "🔙 Main menu")} | `menu:home` | handlers.ts:1753 |
| support-contact.ts:125 | supportUnavailableKeyboard | {KEEP_ROW}{L(language, "🔙 منوی اصلی", "🔙 Main menu")} | `menu:home` | handlers.ts:1753 |
| support-contact.ts:149 | supportSettingsKeyboard | ↩️ بازگشت | `admin:set` | admin-permissions.ts:120 |
| support-contact.ts:149 | supportSettingsKeyboard | {KEEP_ROW}🏠 منوی اصلی | `admin:home` | admin.ts:6474 |
| support-contact.ts:149 | supportSettingsKeyboard | {KEEP_ROW}{(c.enabled ? "⚪ غیرفعال کردن" : "🟢 فعال کردن")} | `admin:spctg` | admin-permissions.ts:120 |
| support-contact.ts:149 | supportSettingsKeyboard | {KEEP_ROW}✏️ تغییر آیدی پشتیبانی | `admin:spcedit` | admin-permissions.ts:120 |
| support-contact.ts:164 | supportEditCancelKeyboard | ❌ انصراف | `admin:spc` | admin-permissions.ts:120 |
| support-contact.ts:174 | supportSavedKeyboard | ↩️ بازگشت | `admin:spc` | admin-permissions.ts:120 |
| support-contact.ts:174 | supportSavedKeyboard | {KEEP_ROW}💬 تست لینک | `URL: {supportUrl(username)}` | — |
| support.ts:82 | supportNav | {L(language, "🏠 منوی اصلی", "🏠 Main menu")} | `menu:home` | handlers.ts:1753 |
| support.ts:82 | supportNav | {L(language, "↩️ بازگشت", "↩️ Back")} | `{back}` | — |
| support.ts:87 | supportCancel | {L(language, "❌ انصراف", "❌ Cancel")} | `menu:support` | handlers.ts:1815 |
| support.ts:89 | supportSavedKeyboard | {L(language, "🏠 منوی اصلی", "🏠 Main menu")} | `menu:home` | handlers.ts:1753 |
| support.ts:89 | supportSavedKeyboard | {L(language, "📋 درخواست‌های من", "📋 My requests")} | `menu:tickets` | handlers.ts:1840 |
| support.ts:249 | supportListKeyboard | {supportStatus(ticket.status, language)[0]} {supportType(ticket.subject, language).slice(0, 40)} · {relativeTime(ticket.createdAt, language)} | `ticket:view:{ticket.id}` | handlers.ts:2492 |
| support.ts:256 | supportListKeyboard | {L(language, "💬 ثبت درخواست", "💬 Submit a request")} | `menu:support` | handlers.ts:1815 |
| support.ts:258 | supportListKeyboard | {L(language, "◀️ قبلی", "◀️ Previous")} | `ticket:list:{page.page - 1}` | handlers.ts:2492 |
| support.ts:260 | supportListKeyboard | {L(language, "بعدی ▶️", "Next ▶️")} | `ticket:list:{page.page + 1}` | handlers.ts:2492 |
| support.ts:295 | supportDetailKeyboard | {L(language, "✉️ ارسال پیام", "✉️ Send message")} | `ticket:followup:{ticket.id}` | handlers.ts:2492 |
| support.ts:300 | supportDetailKeyboard | {L(language, "✅ مشکل حل شد", "✅ Problem solved")} | `ticket:resolve:{ticket.id}` | handlers.ts:2492 |
| support.ts:322 | supportReplyKeyboard | {L(language, "🏠 منوی اصلی", "🏠 Main menu")} | `menu:home` | handlers.ts:1753 |
| support.ts:322 | supportReplyKeyboard | {L(language, "✅ مشکل حل شد", "✅ Problem solved")} | `ticket:resolve:{id}` | handlers.ts:2492 |
| support.ts:322 | supportReplyKeyboard | {L(language, "✉️ پاسخ", "✉️ Reply")} | `ticket:followup:{id}` | handlers.ts:2492 |
| thank-you.ts:62 | thankYouKeyboard | 📦 سرویس من | `menu:services` | handlers.ts:1760 |
| thank-you.ts:62 | thankYouKeyboard | 💬 پشتیبانی | `menu:support` | handlers.ts:1815 |
| thank-you.ts:62 | thankYouKeyboard | 🎁 دعوت دوستان | `menu:referrals` | handlers.ts:1791 |
| usage.ts:170 | usagePage | {t.bHome} | `menu:home` | handlers.ts:1753 |
| usage.ts:170 | usagePage | {t.bBack} | `service:view:{id}` | handlers.ts:2626 |
| usage.ts:170 | usagePage | {t.bBuy} | `menu:buy` | handlers.ts:1757 |
| usage.ts:170 | usagePage | {t.bRenew} | `service:renew:{id}` | handlers.ts:2626 |
| usage.ts:205 | usagePage | {t.bHome} | `menu:home` | handlers.ts:1753 |
| usage.ts:205 | usagePage | {t.bBack} | `service:view:{id}` | handlers.ts:2626 |
| usage.ts:205 | usagePage | {t.bRefresh} | `service:refresh:{id}` | handlers.ts:2626 |
| usage.ts:205 | usagePage | {t.bConfig} | `service:config:{id}` | handlers.ts:2626 |
| usage.ts:205 | usagePage | {t.bRenew} | `service:renew:{id}` | handlers.ts:2626 |
| usage.ts:213 | usagePage | {t.bHome} | `menu:home` | handlers.ts:1753 |
| usage.ts:213 | usagePage | {t.bBack} | `service:view:{id}` | handlers.ts:2626 |
| usage.ts:213 | usagePage | {t.bRefresh} | `service:refresh:{id}` | handlers.ts:2626 |
| usage.ts:213 | usagePage | {t.bRenew} | `service:renew:{id}` | handlers.ts:2626 |
| usage.ts:213 | usagePage | {t.bQr} | `service:qr:{id}` | handlers.ts:2626 |
| usage.ts:213 | usagePage | {t.bConfig} | `service:config:{id}` | handlers.ts:2626 |
| usage.ts:240 | usageErrorPage | {t.bHome} | `menu:home` | handlers.ts:1753 |
| usage.ts:240 | usageErrorPage | {t.bBack} | `service:view:{serviceId}` | handlers.ts:2626 |
| usage.ts:240 | usageErrorPage | {t.bSupport} | `menu:support` | handlers.ts:1815 |
| usage.ts:240 | usageErrorPage | {t.bRetry} | `service:refresh:{serviceId}` | handlers.ts:2626 |

Labels shown as `{t.key}` / `{messages[language].key}` resolve to the messages.ts key of the same name (Section 3).

## 6. Shared/Common Messages

messages.ts keys used from several handlers or used for errors/cancellation. Every trigger location is listed.

#### adminManagement
**File:** `src/lib/bot/messages.ts` (fa line 7, en line 358)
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
**File:** `src/lib/bot/messages.ts` (fa line 160, en line 508)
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
**File:** `src/lib/bot/messages.ts` (fa line 164, en line 512)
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
**File:** `src/lib/bot/messages.ts` (fa line 166, en line 514)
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
**File:** `src/lib/bot/messages.ts` (fa line 350, en line 690)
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
**File:** `src/lib/bot/messages.ts` (fa line 352, en line 692)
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
**Used in:** `src/lib/bot/admin.ts → userDetail()`, `src/lib/bot/card-payments.ts → receivedKeyboard()`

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
**Used in:** `src/lib/bot/card-payments.ts → adminAlertCaption()`, `src/lib/bot/card-payments.ts → adminRejectedCaption()`

```
🧾 کد پیگیری: {cpCode(p.publicId)}
```
**Used in:** `src/lib/bot/card-payments.ts → adminAlertCaption()`, `src/lib/bot/card-payments.ts → adminRejectedCaption()`

```
🛒 خرید سرویس
```
**Used in:** `src/lib/bot/card-payments.ts → userApprovedKb()`, `src/lib/bot/commands.ts → publicCommands()`, `src/lib/bot/keyboards.ts → trialSuccessKeyboard()`, `src/lib/bot/keyboards.ts → trialUnavailableKeyboard()`, `src/lib/bot/sched-pure.ts → trialEndMessage()`

```
📦 سرویس‌های من
```
**Used in:** `src/lib/bot/card-payments.ts → userApprovedKb()`, `src/lib/bot/commands.ts → publicCommands()`, `src/lib/bot/keyboards.ts → purchaseSuccessKeyboard()`, `src/lib/bot/keyboards.ts → trialSuccessKeyboard()`

```
🔙 منوی اصلی
```
**Used in:** `src/lib/bot/card-payments.ts → userApprovedKb()`, `src/lib/bot/card-payments.ts → userRejectedKb()`, `src/lib/bot/keyboards.ts → accountKeyboard()`, `src/lib/bot/keyboards.ts → buyUnavailableKeyboard()`, `src/lib/bot/keyboards.ts → guideKeyboard()`, `src/lib/bot/keyboards.ts → serverKeyboard()`, `src/lib/bot/keyboards.ts → servicesKeyboard()`, `src/lib/bot/keyboards.ts → walletKeyboard()`, `src/lib/bot/keyboards.ts → trialUnavailableKeyboard()`, `src/lib/bot/support-contact.ts → supportContactKeyboard()`, `src/lib/bot/support-contact.ts → supportUnavailableKeyboard()`

```
📝 دلیل: {cpEsc(reason)}
```
**Used in:** `src/lib/bot/card-payments.ts → adminRejectedCaption()`, `src/lib/bot/card-payments.ts → userRejectedText()`

```
💳 افزایش موجودی
```
**Used in:** `src/lib/bot/card-payments.ts → userRejectedKb()`, `src/lib/bot/keyboards.ts → accountKeyboard()`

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
**Used in:** `src/lib/bot/keyboards.ts → accountKeyboard()`, `src/lib/bot/keyboards.ts → buyUnavailableKeyboard()`, `src/lib/bot/keyboards.ts → guideKeyboard()`, `src/lib/bot/keyboards.ts → serverKeyboard()`, `src/lib/bot/keyboards.ts → servicesKeyboard()`, `src/lib/bot/keyboards.ts → walletKeyboard()`, `src/lib/bot/keyboards.ts → trialUnavailableKeyboard()`, `src/lib/bot/support-contact.ts → supportContactKeyboard()`, `src/lib/bot/support-contact.ts → supportUnavailableKeyboard()`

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
**Used in:** `src/lib/bot/keyboards.ts → trialSuccessKeyboard()`, `src/lib/bot/keyboards.ts → trialUnavailableKeyboard()`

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

- `bot.command("start")` — src/lib/bot/handlers.ts:2064
- `bot.command("admin")` — src/lib/bot/handlers.ts:2091
- `bot.command(Object.keys(COMMAND_ACTIONS))` — src/lib/bot/handlers.ts:2118
- `bot.command("id")` — src/lib/bot/handlers.ts:2149
- `bot.command("language")` — src/lib/bot/handlers.ts:2159
- `bot.on("message:photo")` — src/lib/bot/handlers.ts:2167
- `bot.on(["message:document", "message:video", "message:sticker", "message:voice", "message:animation"])` — src/lib/bot/handlers.ts:2214
- `bot.on("message:text")` — src/lib/bot/handlers.ts:2238
- `bot.on("message")` — src/lib/bot/handlers.ts:2403
- `bot.on("callback_query:data")` — src/lib/bot/handlers.ts:2414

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

Second pass: 517 message-sending calls (`ctx.reply`, `editMessageText`, `sendMessage`, `sendPhoto`, `show`, `edit`, `answerCallbackQuery`, …) were found. Every literal they send is either a messages.ts key (Section 3) or a literal inside the enclosing function (Section 4). messages.ts keys: 104. Buttons: 689. Functions with inline text: 555.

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
src/lib/bot/admin.ts:405 reply() in say()
src/lib/bot/admin.ts:432 editMessageText() in edit()
src/lib/bot/admin.ts:452 sendMessage() in notify()
src/lib/bot/admin.ts:748 edit() in backToConsole()
src/lib/bot/admin.ts:765 edit() in usersHome()
src/lib/bot/admin.ts:835 edit() in usersList()
src/lib/bot/admin.ts:851 edit() in userDetail()
src/lib/bot/admin.ts:858 edit() in userDetail()
src/lib/bot/admin.ts:926 edit() in userActions()
src/lib/bot/admin.ts:927 edit() in userActions()
src/lib/bot/admin.ts:950 edit() in userServices()
src/lib/bot/admin.ts:960 edit() in userServices()
src/lib/bot/admin.ts:994 edit() in userWallet()
src/lib/bot/admin.ts:1007 edit() in userWallet()
src/lib/bot/admin.ts:1092 edit() in txList()
src/lib/bot/admin.ts:1133 edit() in txDetail()
src/lib/bot/admin.ts:1156 edit() in txDetail()
src/lib/bot/admin.ts:1179 edit() in userReferrals()
src/lib/bot/admin.ts:1190 edit() in userReferrals()
src/lib/bot/admin.ts:1220 edit() in servicesHome()
src/lib/bot/admin.ts:1330 edit() in servicesList()
src/lib/bot/admin.ts:1372 edit() in serviceDetail()
src/lib/bot/admin.ts:1374 edit() in serviceDetail()
src/lib/bot/admin.ts:1500 edit() in serversHome()
src/lib/bot/admin.ts:1549 edit() in serversList()
src/lib/bot/admin.ts:1642 edit() in serverDetail()
src/lib/bot/admin.ts:1655 edit() in serverDetail()
src/lib/bot/admin.ts:1664 edit() in serverSettings()
src/lib/bot/admin.ts:1688 edit() in xOverview()
src/lib/bot/admin.ts:1689 edit() in xOverview()
src/lib/bot/admin.ts:1701 edit() in xOverview()
src/lib/bot/admin.ts:1717 edit() in xOverview()
src/lib/bot/admin.ts:1729 edit() in xOverview()
src/lib/bot/admin.ts:1746 edit() in xOverview()
src/lib/bot/admin.ts:2218 edit() in srvWizardRoute()
src/lib/bot/admin.ts:2240 edit() in srvWizardRoute()
src/lib/bot/admin.ts:2248 edit() in srvWizardRoute()
src/lib/bot/admin.ts:2262 edit() in srvWizardRoute()
src/lib/bot/admin.ts:2395 edit() in financeHome()
src/lib/bot/admin.ts:2451 edit() in walletHome()
src/lib/bot/admin.ts:2489 edit() in refundList()
src/lib/bot/admin.ts:2559 edit() in pendingList()
src/lib/bot/admin.ts:2631 edit() in txHome()
src/lib/bot/admin.ts:2666 edit() in txFiltered()
src/lib/bot/admin.ts:2671 edit() in txFiltered()
src/lib/bot/admin.ts:2755 edit() in exportTransactions()
src/lib/bot/admin.ts:2833 edit() in revenueReport()
src/lib/bot/admin.ts:2878 edit() in revenueReport()
src/lib/bot/admin.ts:2899 edit() in revenueReport()
src/lib/bot/admin.ts:3026 edit() in paymentsList()
src/lib/bot/admin.ts:3059 edit() in alreadyHandled()
src/lib/bot/admin.ts:3073 editMessageCaption() in editAlerts()
src/lib/bot/admin.ts:3080 editMessageText() in editAlerts()
src/lib/bot/admin.ts:3093 edit() in paymentDetail()
src/lib/bot/admin.ts:3101 edit() in paymentDetail()
src/lib/bot/admin.ts:3138 edit() in approveConfirm()
src/lib/bot/admin.ts:3145 edit() in approveConfirm()
src/lib/bot/admin.ts:3172 edit() in approvePayment()
src/lib/bot/admin.ts:3183 sendMessage() in approvePayment()
src/lib/bot/admin.ts:3210 edit() in approvePayment()
src/lib/bot/admin.ts:3227 editMessageCaption() in editAlertMessage()
src/lib/bot/admin.ts:3234 editMessageText() in editAlertMessage()
src/lib/bot/admin.ts:3264 edit() in rejectPayment()
src/lib/bot/admin.ts:3274 sendMessage() in rejectPayment()
src/lib/bot/admin.ts:3301 edit() in rejectPayment()
src/lib/bot/admin.ts:3325 edit() in payConfig()
src/lib/bot/admin.ts:3338 edit() in payConfig()
src/lib/bot/admin.ts:3373 edit() in cardsList()
src/lib/bot/admin.ts:3392 edit() in cardDetail()
src/lib/bot/admin.ts:3468 replyWithPhoto() in cardRoute()
src/lib/bot/admin.ts:3483 edit() in cardRoute()
src/lib/bot/admin.ts:3505 edit() in cardRoute()
src/lib/bot/admin.ts:3537 edit() in cardRoute()
src/lib/bot/admin.ts:3543 edit() in cardRoute()
src/lib/bot/admin.ts:3559 edit() in cardRoute()
src/lib/bot/admin.ts:3577 edit() in cardRoute()
src/lib/bot/admin.ts:3583 edit() in cardRoute()
src/lib/bot/admin.ts:3637 edit() in cardRoute()
src/lib/bot/admin.ts:3725 edit() in cardRoute()
src/lib/bot/admin.ts:3768 edit() in cardRoute()
src/lib/bot/admin.ts:3788 edit() in cardRoute()
src/lib/bot/admin.ts:3800 edit() in cardRoute()
src/lib/bot/admin.ts:3822 edit() in cardRoute()
src/lib/bot/admin.ts:3839 edit() in cardRoute()
src/lib/bot/admin.ts:3856 edit() in cardRoute()
src/lib/bot/admin.ts:3874 edit() in cardRoute()
src/lib/bot/admin.ts:3916 edit() in cardRoute()
src/lib/bot/admin.ts:4189 edit() in ordersHome()
src/lib/bot/admin.ts:4242 edit() in ordersList()
src/lib/bot/admin.ts:4267 edit() in orderDetail()
src/lib/bot/admin.ts:4273 edit() in orderDetail()
src/lib/bot/admin.ts:4387 edit() in supportHome()
src/lib/bot/admin.ts:4415 edit() in ticketsList()
src/lib/bot/admin.ts:4422 edit() in ticketsList()
src/lib/bot/admin.ts:4465 edit() in ticketDetail()
src/lib/bot/admin.ts:4478 edit() in ticketDetail()
src/lib/bot/admin.ts:4514 sendMessage() in notifyAdminsNewTicket()
src/lib/bot/admin.ts:4534 edit() in handleTicketUserCallback()
src/lib/bot/admin.ts:4547 edit() in handleTicketUserCallback()
src/lib/bot/admin.ts:4551 edit() in handleTicketUserCallback()
src/lib/bot/admin.ts:4566 edit() in handleTicketUserCallback()
src/lib/bot/admin.ts:4579 edit() in handleTicketUserCallback()
src/lib/bot/admin.ts:4665 edit() in trialHome()
src/lib/bot/admin.ts:4673 edit() in trialServerPick()
src/lib/bot/admin.ts:4674 edit() in trialServerPick()
src/lib/bot/admin.ts:5125 editMessageText() in dcShow()
src/lib/bot/admin.ts:5259 edit() in discountHome()
src/lib/bot/admin.ts:5287 edit() in discountList()
src/lib/bot/admin.ts:5337 edit() in discountDetail()
src/lib/bot/admin.ts:5340 edit() in discountDetail()
src/lib/bot/admin.ts:5347 edit() in discountStats()
src/lib/bot/admin.ts:5550 edit() in no()
src/lib/bot/admin.ts:5556 edit() in gone()
src/lib/bot/admin.ts:5564 edit() in onStep()
src/lib/bot/admin.ts:5566 edit() in onStep()
src/lib/bot/admin.ts:5596 edit() in discountRoute()
src/lib/bot/admin.ts:5604 edit() in discountRoute()
src/lib/bot/admin.ts:5648 edit() in discountRoute()
src/lib/bot/admin.ts:5661 edit() in discountRoute()
src/lib/bot/admin.ts:5672 edit() in discountRoute()
src/lib/bot/admin.ts:5694 edit() in discountRoute()
src/lib/bot/admin.ts:5708 edit() in discountRoute()
src/lib/bot/admin.ts:5722 edit() in discountRoute()
src/lib/bot/admin.ts:5732 edit() in discountRoute()
src/lib/bot/admin.ts:5735 edit() in discountRoute()
src/lib/bot/admin.ts:5743 edit() in discountRoute()
src/lib/bot/admin.ts:5747 edit() in discountRoute()
src/lib/bot/admin.ts:5757 edit() in discountRoute()
src/lib/bot/admin.ts:5767 edit() in discountRoute()
src/lib/bot/admin.ts:5772 edit() in discountRoute()
src/lib/bot/admin.ts:5779 edit() in discountRoute()
src/lib/bot/admin.ts:5783 edit() in discountRoute()
src/lib/bot/admin.ts:5798 edit() in discountRoute()
src/lib/bot/admin.ts:5815 edit() in discountRoute()
src/lib/bot/admin.ts:5822 edit() in discountRoute()
src/lib/bot/admin.ts:5827 edit() in discountRoute()
src/lib/bot/admin.ts:5834 edit() in discountRoute()
src/lib/bot/admin.ts:5837 edit() in discountRoute()
src/lib/bot/admin.ts:5859 edit() in discountRoute()
src/lib/bot/admin.ts:5979 edit() in thankYouHome()
src/lib/bot/admin.ts:6077 edit() in growthHome()
src/lib/bot/admin.ts:6108 edit() in commsHome()
src/lib/bot/admin.ts:6137 edit() in broadcastHome()
src/lib/bot/admin.ts:6184 edit() in referralsHome()
src/lib/bot/admin.ts:6214 edit() in referralConfig()
src/lib/bot/admin.ts:6252 edit() in securityHome()
src/lib/bot/admin.ts:6288 edit() in securityCheck()
src/lib/bot/admin.ts:6318 edit() in auditPage()
src/lib/bot/admin.ts:6351 edit() in handleAdminPanelCallback()
src/lib/bot/admin.ts:6352 edit() in handleAdminPanelCallback()
src/lib/bot/admin.ts:6373 edit() in ask()
src/lib/bot/admin.ts:6377 edit() in ask()
src/lib/bot/admin.ts:6431 edit() in route()
src/lib/bot/admin.ts:6447 edit() in route()
src/lib/bot/admin.ts:6462 edit() in route()
src/lib/bot/admin.ts:6469 edit() in route()
src/lib/bot/admin.ts:6479 edit() in route()
src/lib/bot/admin.ts:6493 edit() in route()
src/lib/bot/admin.ts:6539 edit() in route()
src/lib/bot/admin.ts:6556 edit() in route()
src/lib/bot/admin.ts:6566 edit() in route()
src/lib/bot/admin.ts:6577 edit() in route()
src/lib/bot/admin.ts:6592 edit() in route()
src/lib/bot/admin.ts:6594 edit() in route()
src/lib/bot/admin.ts:6607 edit() in route()
src/lib/bot/admin.ts:6618 edit() in route()
src/lib/bot/admin.ts:6633 edit() in route()
src/lib/bot/admin.ts:6635 edit() in route()
src/lib/bot/admin.ts:6670 edit() in route()
src/lib/bot/admin.ts:6688 edit() in route()
src/lib/bot/admin.ts:6714 edit() in route()
src/lib/bot/admin.ts:6720 edit() in route()
src/lib/bot/admin.ts:6730 edit() in route()
src/lib/bot/admin.ts:6753 edit() in route()
src/lib/bot/admin.ts:6793 edit() in route()
src/lib/bot/admin.ts:6800 edit() in route()
src/lib/bot/admin.ts:6802 edit() in route()
src/lib/bot/admin.ts:6810 edit() in route()
src/lib/bot/admin.ts:6813 edit() in route()
src/lib/bot/admin.ts:6815 edit() in route()
src/lib/bot/admin.ts:6819 edit() in route()
src/lib/bot/admin.ts:6842 edit() in route()
src/lib/bot/admin.ts:6848 edit() in route()
src/lib/bot/admin.ts:6851 edit() in route()
src/lib/bot/admin.ts:6870 edit() in route()
src/lib/bot/admin.ts:6877 edit() in route()
src/lib/bot/admin.ts:6878 edit() in route()
src/lib/bot/admin.ts:6903 edit() in route()
src/lib/bot/admin.ts:6904 edit() in route()
src/lib/bot/admin.ts:6925 edit() in route()
src/lib/bot/admin.ts:6927 edit() in fail()
src/lib/bot/admin.ts:6933 edit() in route()
src/lib/bot/admin.ts:6972 edit() in route()
src/lib/bot/admin.ts:6989 edit() in route()
src/lib/bot/admin.ts:6991 edit() in route()
src/lib/bot/admin.ts:7002 edit() in route()
src/lib/bot/admin.ts:7018 edit() in route()
src/lib/bot/admin.ts:7019 edit() in route()
src/lib/bot/admin.ts:7026 edit() in route()
src/lib/bot/admin.ts:7038 edit() in route()
src/lib/bot/admin.ts:7063 edit() in route()
src/lib/bot/admin.ts:7087 edit() in route()
src/lib/bot/admin.ts:7091 edit() in route()
src/lib/bot/admin.ts:7113 edit() in route()
src/lib/bot/admin.ts:7143 edit() in route()
src/lib/bot/admin.ts:7164 edit() in route()
src/lib/bot/admin.ts:7192 edit() in route()
src/lib/bot/admin.ts:7193 edit() in route()
src/lib/bot/admin.ts:7223 edit() in route()
src/lib/bot/admin.ts:7224 edit() in route()
src/lib/bot/admin.ts:7228 edit() in route()
src/lib/bot/admin.ts:7239 edit() in route()
src/lib/bot/admin.ts:7257 edit() in route()
src/lib/bot/admin.ts:7261 edit() in route()
src/lib/bot/admin.ts:7294 edit() in route()
src/lib/bot/admin.ts:7324 edit() in route()
src/lib/bot/admin.ts:7333 edit() in route()
src/lib/bot/admin.ts:7352 edit() in route()
src/lib/bot/admin.ts:7355 edit() in route()
src/lib/bot/admin.ts:7363 sendMessage() in route()
src/lib/bot/admin.ts:7368 sendPhoto() in route()
src/lib/bot/admin.ts:7374 edit() in route()
src/lib/bot/admin.ts:7380 edit() in route()
src/lib/bot/admin.ts:7410 edit() in route()
src/lib/bot/admin.ts:7413 edit() in route()
src/lib/bot/admin.ts:7421 edit() in route()
src/lib/bot/admin.ts:7443 edit() in route()
src/lib/bot/admin.ts:7449 answerCallbackQuery() in route()
src/lib/bot/admin.ts:7469 edit() in route()
src/lib/bot/admin.ts:7532 edit() in route()
src/lib/bot/admin.ts:7553 edit() in route()
src/lib/bot/admin.ts:7559 edit() in route()
src/lib/bot/admin.ts:7573 edit() in route()
src/lib/bot/admin.ts:7593 edit() in route()
src/lib/bot/admin.ts:7612 edit() in route()
src/lib/bot/admin.ts:7638 edit() in route()
src/lib/bot/admin.ts:7642 edit() in route()
src/lib/bot/admin.ts:7652 edit() in route()
src/lib/bot/admin.ts:7656 edit() in route()
src/lib/bot/admin.ts:7671 edit() in route()
src/lib/bot/admin.ts:7675 edit() in route()
src/lib/bot/admin.ts:7679 edit() in route()
src/lib/bot/admin.ts:7701 edit() in route()
src/lib/bot/admin.ts:7705 edit() in route()
src/lib/bot/admin.ts:7712 edit() in route()
src/lib/bot/admin.ts:7729 edit() in route()
src/lib/bot/admin.ts:7741 edit() in route()
src/lib/bot/admin.ts:7780 edit() in route()
src/lib/bot/admin.ts:7789 edit() in route()
src/lib/bot/admin.ts:7801 edit() in route()
src/lib/bot/admin.ts:7803 edit() in route()
src/lib/bot/admin.ts:7860 edit() in route()
src/lib/bot/admin.ts:7925 edit() in route()
src/lib/bot/admin.ts:7945 edit() in route()
src/lib/bot/admin.ts:7961 edit() in route()
src/lib/bot/admin.ts:7990 edit() in route()
src/lib/bot/admin.ts:8027 edit() in route()
src/lib/bot/admin.ts:8037 edit() in progress()
src/lib/bot/admin.ts:8053 sendMessage() in route()
src/lib/bot/admin.ts:8067 edit() in route()
src/lib/bot/admin.ts:8085 edit() in route()
src/lib/bot/admin.ts:8090 answerCallbackQuery() in route()
src/lib/bot/admin.ts:8103 edit() in route()
src/lib/bot/admin.ts:8138 edit() in route()
src/lib/bot/admin.ts:8180 edit() in route()
src/lib/bot/admin.ts:8222 edit() in route()
src/lib/bot/admin.ts:8281 editMessageText() in handleAdminText()
src/lib/bot/callback-ack.ts:74 answerCallbackQuery() in ackAfterPermission()
src/lib/bot/callback-ack.ts:77 answerCallbackQuery() in ackAfterPermission()
src/lib/bot/card-payments.ts:493 editMessageText() in view()
src/lib/bot/card-payments.ts:499 reply() in view()
src/lib/bot/card-payments.ts:750 reply() in handleCardPayText()
src/lib/bot/card-payments.ts:763 reply() in handleCardPayText()
src/lib/bot/card-payments.ts:766 reply() in handleCardPayText()
src/lib/bot/card-payments.ts:787 reply() in handleCardPayPhoto()
src/lib/bot/card-payments.ts:806 reply() in handleCardPayPhoto()
src/lib/bot/card-payments.ts:811 reply() in handleCardPayPhoto()
src/lib/bot/card-payments.ts:823 sendPhoto() in sendAlert()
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
src/lib/bot/handlers.ts:452 show() in showServiceDetails()
src/lib/bot/handlers.ts:500 show() in activeDraft()
src/lib/bot/handlers.ts:579 show() in showPurchaseReview()
src/lib/bot/handlers.ts:639 show() in showRenewalReview()
src/lib/bot/handlers.ts:645 show() in showRenewalReview()
src/lib/bot/handlers.ts:664 show() in showRenewalReview()
src/lib/bot/handlers.ts:703 show() in handleDiscountCallback()
src/lib/bot/handlers.ts:716 show() in handleDiscountCallback()
src/lib/bot/handlers.ts:726 reply() in handleDiscountCallback()
src/lib/bot/handlers.ts:750 reply() in handleDiscountText()
src/lib/bot/handlers.ts:760 reply() in handleDiscountText()
src/lib/bot/handlers.ts:772 reply() in handleDiscountText()
src/lib/bot/handlers.ts:794 reply() in handleCustomVolumeText()
src/lib/bot/handlers.ts:815 reply() in handleCustomVolumeText()
src/lib/bot/handlers.ts:897 show() in askTrialName()
src/lib/bot/handlers.ts:921 reply() in handleTrialNameText()
src/lib/bot/handlers.ts:936 reply() in claimTrial()
src/lib/bot/handlers.ts:962 reply() in claimTrial()
src/lib/bot/handlers.ts:999 reply() in claimTrial()
src/lib/bot/handlers.ts:1051 reply() in claimTrial()
src/lib/bot/handlers.ts:1068 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1167 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1189 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1219 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1246 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1269 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1274 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1283 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1292 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1311 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1323 reply() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1328 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1333 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1339 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1364 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1462 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1506 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1510 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1516 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1520 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1527 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1535 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1547 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1559 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1564 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1584 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1589 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1597 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1605 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1626 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1641 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1653 reply() in handleRenewalCallback()
src/lib/bot/handlers.ts:1658 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1661 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1665 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1680 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1692 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1707 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1733 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1802 show() in handleMenu()
src/lib/bot/handlers.ts:1875 answerCallbackQuery() in handleAdmin()
src/lib/bot/handlers.ts:1876 reply() in handleAdmin()
src/lib/bot/handlers.ts:1886 show() in handleAdmin()
src/lib/bot/handlers.ts:1938 show() in handleAdmin()
src/lib/bot/handlers.ts:1950 show() in handleAdmin()
src/lib/bot/handlers.ts:1970 show() in handleAdmin()
src/lib/bot/handlers.ts:1978 show() in handleAdmin()
src/lib/bot/handlers.ts:1984 show() in handleAdmin()
src/lib/bot/handlers.ts:1997 show() in handleAdmin()
src/lib/bot/handlers.ts:2011 show() in handleAdmin()
src/lib/bot/handlers.ts:2021 show() in handleAdmin()
src/lib/bot/handlers.ts:2032 show() in handleAdmin()
src/lib/bot/handlers.ts:2045 show() in handleAdmin()
src/lib/bot/handlers.ts:2060 reply() in membershipPassed()
src/lib/bot/handlers.ts:2087 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2098 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2112 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2126 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2131 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2135 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2145 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2152 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2164 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2178 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2210 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2245 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2249 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2276 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2290 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2303 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2314 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2327 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2340 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2353 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2358 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2372 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2377 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2387 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2397 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2420 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2432 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2435 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2443 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2454 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2459 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2467 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2472 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2476 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2482 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2539 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2558 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2589 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2599 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2606 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2612 editMessageText() in registerBotHandlers()
src/lib/bot/handlers.ts:2616 editMessageText() in registerBotHandlers()
src/lib/bot/handlers.ts:2621 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2632 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2653 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2669 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2682 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2731 editMessageText() in registerBotHandlers()
src/lib/bot/handlers.ts:2735 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2741 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2745 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2750 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2757 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2769 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2776 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/referrals.ts:157 editMessageText() in handleReferralCallback()
src/lib/bot/referrals.ts:166 reply() in handleReferralCallback()
src/lib/bot/referrals.ts:176 editMessageText() in handleReferralCallback()
src/lib/bot/referrals.ts:185 reply() in handleReferralCallback()
src/lib/bot/referrals.ts:198 sendMessage() in notifyReferralJoinReward()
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
