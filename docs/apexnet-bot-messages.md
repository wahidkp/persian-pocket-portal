# ApexNet Bot — Complete Message & Menu Reference

Generated from source code on 2026-12-03 by `scripts/generate-bot-messages-doc.ts`, which parses every file under `src/lib/bot/` (`admin-management.ts`, `admin-permissions.ts`, `admin-ui.ts`, `admin.ts`, `bot-deadline.ts`, `callback-ack.ts`, `card-payments.ts`, `commands.ts`, `crypto.ts`, `dashboard.ts`, `db.server.ts`, `forced.ts`, `handlers.ts`, `index.ts`, `item-grid.ts`, `keyboard-layout.ts`, `keyboards.ts`, `logger.ts`, `messages.ts`, `public-id.ts`, `purchase.ts`, `referrals.ts`, `repository.ts`, `sched-admin.ts`, `sched-config.ts`, `sched-engine.ts`, `sched-flags.ts`, `sched-pure.ts`, `server-config.ts`, `server-settings.ts`, `subscription.ts`, `support-contact.ts`, `support.ts`, `thank-you.ts`, `three-x-ui.ts`, `usage.ts`) with the TypeScript compiler. All text is copied verbatim from source. Template placeholders are shown as `{expression}` exactly as written in the code; conditional text is shown as `{condition ? «A» : «B»}` so every variant is visible.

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
├─ 👤 حساب کاربری / 👤 Account (menu:account) — handled in handlers.ts:1443
│  ├─ ⚙️ تنظیمات / ⚙️ Settings (menu:settings) — handled in handlers.ts:1509
│  │  ├─ {fa ? «🌐 تغییر زبان» : «🌐 Change language»} (settings:language) — handled in handlers.ts:2154
│  │  │  ├─ 🇮🇷 فارسی (language:fa) — handled in handlers.ts:2023
│  │  │  ├─ 🇬🇧 English (language:en) — handled in handlers.ts:2023
│  │  │  └─ ↩️ بازگشت / ↩️ Back (menu:settings) — handled in handlers.ts:1509 ↺
│  │  ├─ {fa ? «🔔 اعلان سرویس» : «🔔 Service alerts»} (settings:toggle:service) — handled in handlers.ts:2160
│  │  │  ├─ {fa ? «🌐 تغییر زبان» : «🌐 Change language»} (settings:language) — handled in handlers.ts:2154 ↺
│  │  │  ├─ {fa ? «💳 اعلان پرداخت» : «💳 Payment alerts»} (settings:toggle:payment) — handled in handlers.ts:2160
│  │  │  │  ├─ {fa ? «🌐 تغییر زبان» : «🌐 Change language»} (settings:language) — handled in handlers.ts:2154 ↺
│  │  │  │  ├─ {fa ? «🔔 اعلان سرویس» : «🔔 Service alerts»} (settings:toggle:service) — handled in handlers.ts:2160 ↺
│  │  │  │  ├─ {fa ? «📅 اعلان انقضا» : «📅 Expiry alerts»} (settings:toggle:expiry) — handled in handlers.ts:2160
│  │  │  │  │  ├─ {fa ? «🌐 تغییر زبان» : «🌐 Change language»} (settings:language) — handled in handlers.ts:2154 ↺
│  │  │  │  │  ├─ {fa ? «🔔 اعلان سرویس» : «🔔 Service alerts»} (settings:toggle:service) — handled in handlers.ts:2160 ↺
│  │  │  │  │  ├─ {fa ? «💳 اعلان پرداخت» : «💳 Payment alerts»} (settings:toggle:payment) — handled in handlers.ts:2160 ↺
│  │  │  │  │  └─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1428
│  │  │  │  └─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1428
│  │  │  ├─ {fa ? «📅 اعلان انقضا» : «📅 Expiry alerts»} (settings:toggle:expiry) — handled in handlers.ts:2160 ↺
│  │  │  └─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1428
│  │  ├─ {fa ? «💳 اعلان پرداخت» : «💳 Payment alerts»} (settings:toggle:payment) — handled in handlers.ts:2160 ↺
│  │  ├─ {fa ? «📅 اعلان انقضا» : «📅 Expiry alerts»} (settings:toggle:expiry) — handled in handlers.ts:2160 ↺
│  │  └─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1428
│  └─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1428
├─ 💬 پشتیبانی / 💬 Support (menu:support) — handled in handlers.ts:1487
│  ├─ {KEEP_ROW}{L(language, "🏠 منوی اصلی", "🏠 Main menu")} (menu:home) — handled in handlers.ts:1428
│  ├─ {L(language, "🔙 بازگشت", "🔙 Back")} (menu:home) — handled in handlers.ts:1428
│  ├─ {fa ? «🔌 مشکل اتصال» : «🔌 Connection»} (support:subject:connection) — handled in handlers.ts:2080
│  ├─ {fa ? «📦 مشکل سرویس» : «📦 Service»} (support:subject:service) — handled in handlers.ts:2080
│  ├─ {fa ? «💳 مشکل پرداخت» : «💳 Payment»} (support:subject:payment) — handled in handlers.ts:2080
│  ├─ {fa ? «🛒 مشکل خرید» : «🛒 Purchase»} (support:subject:purchase) — handled in handlers.ts:2080
│  ├─ {fa ? «❓ سایر موارد» : «❓ Other»} (support:subject:other) — handled in handlers.ts:2080
│  ├─ {(fa ? "📋 درخواست‌های من" : "📋 My requests")}{(activeTickets > 0 ? ` (${new Intl.NumberFormat(fa ? "fa-IR" : "en-US").format(activeTickets)})` : "")} (menu:tickets) — handled in handlers.ts:1504
│  │  ├─ {supportStatus(ticket.status, language)[0]} {supportType(ticket.subject, language).slice(0, 40)} · {relativeTime(ticket.createdAt, language)} (ticket:view:<id>) — handled in handlers.ts:2085
│  │  │  ├─ {L(language, "💬 ثبت درخواست", "💬 Submit a request")} (menu:support) — handled in handlers.ts:1487 ↺
│  │  │  ├─ {L(language, "◀️ قبلی", "◀️ Previous")} (ticket:list:<1>) — handled in handlers.ts:2085
│  │  │  │  ├─ {supportStatus(ticket.status, language)[0]} {supportType(ticket.subject, language).slice(0, 40)} · {relativeTime(ticket.createdAt, language)} (ticket:view:<id>) — handled in handlers.ts:2085 ↺
│  │  │  │  ├─ {L(language, "💬 ثبت درخواست", "💬 Submit a request")} (menu:support) — handled in handlers.ts:1487 ↺
│  │  │  │  ├─ {L(language, "🏠 منوی اصلی", "🏠 Main menu")} (menu:home) — handled in handlers.ts:1428
│  │  │  │  ├─ 🏠 منوی اصلی (menu:home) — handled in handlers.ts:1428
│  │  │  │  ├─ {L(language, "✉️ ارسال پیام", "✉️ Send message")} (ticket:followup:<id>) — handled in handlers.ts:2085
│  │  │  │  │  ├─ {supportStatus(ticket.status, language)[0]} {supportType(ticket.subject, language).slice(0, 40)} · {relativeTime(ticket.createdAt, language)} (ticket:view:<id>) — handled in handlers.ts:2085 ↺
│  │  │  │  │  ├─ {L(language, "💬 ثبت درخواست", "💬 Submit a request")} (menu:support) — handled in handlers.ts:1487 ↺
│  │  │  │  │  ├─ {L(language, "◀️ قبلی", "◀️ Previous")} (ticket:list:<1>) — handled in handlers.ts:2085 ↺
│  │  │  │  │  ├─ {L(language, "بعدی ▶️", "Next ▶️")} (ticket:list:<1>) — handled in handlers.ts:2085 ↺
│  │  │  │  │  ├─ {L(language, "🏠 منوی اصلی", "🏠 Main menu")} (menu:home) — handled in handlers.ts:1428
│  │  │  │  │  ├─ 🏠 منوی اصلی (menu:home) — handled in handlers.ts:1428
│  │  │  │  │  ├─ {L(language, "✅ مشکل حل شد", "✅ Problem solved")} (ticket:resolve:<id>) — handled in handlers.ts:2085
│  │  │  │  │  ├─ {L(language, "📋 درخواست‌های من", "📋 My requests")} (menu:tickets) — handled in handlers.ts:1504 ↺
│  │  │  │  │  ├─ 🇮🇷 فارسی (language:fa) — handled in handlers.ts:2023 ↺
│  │  │  │  │  ├─ 🇬🇧 English (language:en) — handled in handlers.ts:2023 ↺
│  │  │  │  │  ├─ ✅ قوانین را می‌پذیرم (terms:accept)
│  │  │  │  │  ├─ {servers[i]!.flag} {servers[i]!.name} (buy:server:<id>) — handled in handlers.ts:871
│  │  │  │  │  ├─ {second.flag} {second.name} (buy:server:<id>) — handled in handlers.ts:871
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1428
│  │  │  │  │  ├─ ❌ لغو / ❌ Cancel (buy:cancel) — handled in handlers.ts:768
│  │  │  │  │  ├─ {first.status === "active" ? "🟢" : "🔴"} {first.isTrial ? "🆓 " : ""}{first.code} {first.flag} (service:view:<id>) — handled in handlers.ts:2217
│  │  │  │  │  ├─ {second.status === "active" ? "🟢" : "🔴"} {second.isTrial ? "🆓 " : ""}{second.code} {second.flag} (service:view:<id>) — handled in handlers.ts:2217
│  │  │  │  │  ├─ 🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1431
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1428
│  │  │  │  │  ├─ {fa ? «📦 سرویس‌های من» : «📦 My services»} (menu:services) — handled in handlers.ts:1434
│  │  │  │  │  ├─ {trialHome(fa)} (menu:home) — handled in handlers.ts:1428
│  │  │  │  │  ├─ 💬 پشتیبانی / 💬 Support (menu:support) — handled in handlers.ts:1487 ↺
│  │  │  │  │  ├─ {fa ? «✅ دریافت تست رایگان» : «✅ Claim free trial»} (trial:claim)
│  │  │  │  │  ├─ {trialBack(fa)} (menu:home) — handled in handlers.ts:1428
│  │  │  │  │  ├─ {fa ? «➕ شارژ کیف پول» : «➕ Add funds»} (wallet:add) — handled in card-payments.ts:283
│  │  │  │  │  ├─ {fa ? «📜 تراکنش‌ها» : «📜 Transactions»} (wallet:transactions) — handled in handlers.ts:2117
│  │  │  │  │  ├─ ⚙️ تنظیمات / ⚙️ Settings (menu:settings) — handled in handlers.ts:1509 ↺
│  │  │  │  │  ├─ 📋 دعوت‌های من (ref:list:0)
│  │  │  │  │  ├─ ↩️ بازگشت (menu:home) — handled in handlers.ts:1428
│  │  │  │  │  ├─ {KEEP_ROW}{L(language, "🏠 منوی اصلی", "🏠 Main menu")} (menu:home) — handled in handlers.ts:1428
│  │  │  │  │  ├─ {L(language, "🔙 بازگشت", "🔙 Back")} (menu:home) — handled in handlers.ts:1428
│  │  │  │  │  ├─ {fa ? «🔌 مشکل اتصال» : «🔌 Connection»} (support:subject:connection) — handled in handlers.ts:2080 ↺
│  │  │  │  │  ├─ {fa ? «📦 مشکل سرویس» : «📦 Service»} (support:subject:service) — handled in handlers.ts:2080 ↺
│  │  │  │  │  ├─ {fa ? «💳 مشکل پرداخت» : «💳 Payment»} (support:subject:payment) — handled in handlers.ts:2080 ↺
│  │  │  │  │  ├─ {fa ? «🛒 مشکل خرید» : «🛒 Purchase»} (support:subject:purchase) — handled in handlers.ts:2080 ↺
│  │  │  │  │  ├─ {fa ? «❓ سایر موارد» : «❓ Other»} (support:subject:other) — handled in handlers.ts:2080 ↺
│  │  │  │  │  ├─ {(fa ? "📋 درخواست‌های من" : "📋 My requests")}{(activeTickets > 0 ? ` (${new Intl.NumberFormat(fa ? "fa-IR" : "en-US").format(activeTickets)})` : "")} (menu:tickets) — handled in handlers.ts:1504 ↺
│  │  │  │  │  ├─ {fa ? «↩️ بازگشت» : «↩️ Back»} (menu:home) — handled in handlers.ts:1428
│  │  │  │  │  ├─ {fa ? «🏠 منوی اصلی» : «🏠 Main menu»} (menu:home) — handled in handlers.ts:1428
│  │  │  │  │  ├─ {fa ? «🌐 تغییر زبان» : «🌐 Change language»} (settings:language) — handled in handlers.ts:2154 ↺
│  │  │  │  │  ├─ {fa ? «🔔 اعلان سرویس» : «🔔 Service alerts»} (settings:toggle:service) — handled in handlers.ts:2160 ↺
│  │  │  │  │  ├─ {fa ? «💳 اعلان پرداخت» : «💳 Payment alerts»} (settings:toggle:payment) — handled in handlers.ts:2160 ↺
│  │  │  │  │  └─ {fa ? «📅 اعلان انقضا» : «📅 Expiry alerts»} (settings:toggle:expiry) — handled in handlers.ts:2160 ↺
│  │  │  │  ├─ {L(language, "✅ مشکل حل شد", "✅ Problem solved")} (ticket:resolve:<id>) — handled in handlers.ts:2085
│  │  │  │  │  ├─ {supportStatus(ticket.status, language)[0]} {supportType(ticket.subject, language).slice(0, 40)} · {relativeTime(ticket.createdAt, language)} (ticket:view:<id>) — handled in handlers.ts:2085 ↺
│  │  │  │  │  ├─ {L(language, "💬 ثبت درخواست", "💬 Submit a request")} (menu:support) — handled in handlers.ts:1487 ↺
│  │  │  │  │  ├─ {L(language, "◀️ قبلی", "◀️ Previous")} (ticket:list:<1>) — handled in handlers.ts:2085 ↺
│  │  │  │  │  ├─ {L(language, "بعدی ▶️", "Next ▶️")} (ticket:list:<1>) — handled in handlers.ts:2085 ↺
│  │  │  │  │  ├─ {L(language, "🏠 منوی اصلی", "🏠 Main menu")} (menu:home) — handled in handlers.ts:1428
│  │  │  │  │  ├─ 🏠 منوی اصلی (menu:home) — handled in handlers.ts:1428
│  │  │  │  │  ├─ {L(language, "✉️ ارسال پیام", "✉️ Send message")} (ticket:followup:<id>) — handled in handlers.ts:2085 ↺
│  │  │  │  │  ├─ {L(language, "📋 درخواست‌های من", "📋 My requests")} (menu:tickets) — handled in handlers.ts:1504 ↺
│  │  │  │  │  ├─ 🇮🇷 فارسی (language:fa) — handled in handlers.ts:2023 ↺
│  │  │  │  │  ├─ 🇬🇧 English (language:en) — handled in handlers.ts:2023 ↺
│  │  │  │  │  ├─ ✅ قوانین را می‌پذیرم (terms:accept)
│  │  │  │  │  ├─ {servers[i]!.flag} {servers[i]!.name} (buy:server:<id>) — handled in handlers.ts:871
│  │  │  │  │  ├─ {second.flag} {second.name} (buy:server:<id>) — handled in handlers.ts:871
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1428
│  │  │  │  │  ├─ ❌ لغو / ❌ Cancel (buy:cancel) — handled in handlers.ts:768
│  │  │  │  │  ├─ {first.status === "active" ? "🟢" : "🔴"} {first.isTrial ? "🆓 " : ""}{first.code} {first.flag} (service:view:<id>) — handled in handlers.ts:2217
│  │  │  │  │  ├─ {second.status === "active" ? "🟢" : "🔴"} {second.isTrial ? "🆓 " : ""}{second.code} {second.flag} (service:view:<id>) — handled in handlers.ts:2217
│  │  │  │  │  ├─ 🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1431
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1428
│  │  │  │  │  ├─ {fa ? «📦 سرویس‌های من» : «📦 My services»} (menu:services) — handled in handlers.ts:1434
│  │  │  │  │  ├─ {trialHome(fa)} (menu:home) — handled in handlers.ts:1428
│  │  │  │  │  ├─ 💬 پشتیبانی / 💬 Support (menu:support) — handled in handlers.ts:1487 ↺
│  │  │  │  │  ├─ {fa ? «✅ دریافت تست رایگان» : «✅ Claim free trial»} (trial:claim)
│  │  │  │  │  ├─ {trialBack(fa)} (menu:home) — handled in handlers.ts:1428
│  │  │  │  │  ├─ {fa ? «➕ شارژ کیف پول» : «➕ Add funds»} (wallet:add) — handled in card-payments.ts:283
│  │  │  │  │  ├─ {fa ? «📜 تراکنش‌ها» : «📜 Transactions»} (wallet:transactions) — handled in handlers.ts:2117
│  │  │  │  │  ├─ ⚙️ تنظیمات / ⚙️ Settings (menu:settings) — handled in handlers.ts:1509 ↺
│  │  │  │  │  ├─ 📋 دعوت‌های من (ref:list:0)
│  │  │  │  │  ├─ ↩️ بازگشت (menu:home) — handled in handlers.ts:1428
│  │  │  │  │  ├─ {KEEP_ROW}{L(language, "🏠 منوی اصلی", "🏠 Main menu")} (menu:home) — handled in handlers.ts:1428
│  │  │  │  │  ├─ {L(language, "🔙 بازگشت", "🔙 Back")} (menu:home) — handled in handlers.ts:1428
│  │  │  │  │  ├─ {fa ? «🔌 مشکل اتصال» : «🔌 Connection»} (support:subject:connection) — handled in handlers.ts:2080 ↺
│  │  │  │  │  ├─ {fa ? «📦 مشکل سرویس» : «📦 Service»} (support:subject:service) — handled in handlers.ts:2080 ↺
│  │  │  │  │  ├─ {fa ? «💳 مشکل پرداخت» : «💳 Payment»} (support:subject:payment) — handled in handlers.ts:2080 ↺
│  │  │  │  │  ├─ {fa ? «🛒 مشکل خرید» : «🛒 Purchase»} (support:subject:purchase) — handled in handlers.ts:2080 ↺
│  │  │  │  │  ├─ {fa ? «❓ سایر موارد» : «❓ Other»} (support:subject:other) — handled in handlers.ts:2080 ↺
│  │  │  │  │  ├─ {(fa ? "📋 درخواست‌های من" : "📋 My requests")}{(activeTickets > 0 ? ` (${new Intl.NumberFormat(fa ? "fa-IR" : "en-US").format(activeTickets)})` : "")} (menu:tickets) — handled in handlers.ts:1504 ↺
│  │  │  │  │  ├─ {fa ? «↩️ بازگشت» : «↩️ Back»} (menu:home) — handled in handlers.ts:1428
│  │  │  │  │  ├─ {fa ? «🏠 منوی اصلی» : «🏠 Main menu»} (menu:home) — handled in handlers.ts:1428
│  │  │  │  │  ├─ {fa ? «🌐 تغییر زبان» : «🌐 Change language»} (settings:language) — handled in handlers.ts:2154 ↺
│  │  │  │  │  ├─ {fa ? «🔔 اعلان سرویس» : «🔔 Service alerts»} (settings:toggle:service) — handled in handlers.ts:2160 ↺
│  │  │  │  │  ├─ {fa ? «💳 اعلان پرداخت» : «💳 Payment alerts»} (settings:toggle:payment) — handled in handlers.ts:2160 ↺
│  │  │  │  │  └─ {fa ? «📅 اعلان انقضا» : «📅 Expiry alerts»} (settings:toggle:expiry) — handled in handlers.ts:2160 ↺
│  │  │  │  ├─ {L(language, "📋 درخواست‌های من", "📋 My requests")} (menu:tickets) — handled in handlers.ts:1504 ↺
│  │  │  │  ├─ 🇮🇷 فارسی (language:fa) — handled in handlers.ts:2023 ↺
│  │  │  │  ├─ 🇬🇧 English (language:en) — handled in handlers.ts:2023 ↺
│  │  │  │  ├─ ✅ قوانین را می‌پذیرم (terms:accept)
│  │  │  │  ├─ {servers[i]!.flag} {servers[i]!.name} (buy:server:<id>) — handled in handlers.ts:871
│  │  │  │  │  ├─ {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(volume)} {language === "fa" ? "گیگابایت" : "GB"} (buy:volume:<volume>) — handled in handlers.ts:915
│  │  │  │  │  ├─ {language === "fa" ? «✏️ حجم دلخواه» : «✏️ Custom volume»} (buy:volume:custom) — handled in handlers.ts:896
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (buy:back) — handled in handlers.ts:783
│  │  │  │  │  └─ ❌ لغو / ❌ Cancel (buy:cancel) — handled in handlers.ts:768
│  │  │  │  ├─ {second.flag} {second.name} (buy:server:<id>) — handled in handlers.ts:871 ↺
│  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1428
│  │  │  │  ├─ ❌ لغو / ❌ Cancel (buy:cancel) — handled in handlers.ts:768
│  │  │  │  ├─ {first.status === "active" ? "🟢" : "🔴"} {first.isTrial ? "🆓 " : ""}{first.code} {first.flag} (service:view:<id>) — handled in handlers.ts:2217
│  │  │  │  │  ├─ {fa ? «🔐 دریافت کانفیگ» : «🔐 Get configuration»} (service:config:<serviceId>) — handled in handlers.ts:2217
│  │  │  │  │  ├─ {fa ? «📱 QR کد» : «📱 QR code»} (service:qr:<serviceId>) — handled in handlers.ts:2217
│  │  │  │  │  ├─ {fa ? «📊 مصرف سرویس» : «📊 Service usage»} (service:usage:<serviceId>) — handled in handlers.ts:2217
│  │  │  │  │  ├─ {canRenew ? «{(fa ? "🔄 تمدید سرویس" : "🔄 Renew service")}» : «{(fa ? "↩️ بازگشت" : "↩️ Back")}»} (<servicerenewserviceId>» : «menu:services»})
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:services) — handled in handlers.ts:1434
│  │  │  │  │  ├─ {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(duration)} {language === "fa" ? "روز" : "days"} (renew:days:<duration>) — handled in handlers.ts:1181
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (renew:back) — handled in handlers.ts:1195
│  │  │  │  │  ├─ ❌ لغو / ❌ Cancel (renew:cancel) — handled in handlers.ts:1185
│  │  │  │  │  ├─ {t.bRenew} (service:renew:<id>) — handled in handlers.ts:2217
│  │  │  │  │  ├─ {t.bBuy} (menu:buy) — handled in handlers.ts:1431
│  │  │  │  │  ├─ {t.bHome} (menu:home) — handled in handlers.ts:1428
│  │  │  │  │  ├─ {t.bConfig} (service:config:<id>) — handled in handlers.ts:2217
│  │  │  │  │  ├─ {t.bRefresh} (service:refresh:<id>) — handled in handlers.ts:2217
│  │  │  │  │  ├─ {t.bQr} (service:qr:<id>) — handled in handlers.ts:2217
│  │  │  │  │  ├─ {t.bRetry} (service:refresh:<serviceId>) — handled in handlers.ts:2217
│  │  │  │  │  ├─ {t.bSupport} (menu:support) — handled in handlers.ts:1487 ↺
│  │  │  │  │  └─ {t.bBack} (service:view:<serviceId>) — handled in handlers.ts:2217
│  │  │  │  ├─ {second.status === "active" ? "🟢" : "🔴"} {second.isTrial ? "🆓 " : ""}{second.code} {second.flag} (service:view:<id>) — handled in handlers.ts:2217 ↺
│  │  │  │  ├─ 🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1431
│  │  │  │  │  ├─ {servers[i]!.flag} {servers[i]!.name} (buy:server:<id>) — handled in handlers.ts:871 ↺
│  │  │  │  │  ├─ {second.flag} {second.name} (buy:server:<id>) — handled in handlers.ts:871 ↺
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1428
│  │  │  │  │  └─ ❌ لغو / ❌ Cancel (buy:cancel) — handled in handlers.ts:768
│  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1428
│  │  │  │  ├─ {fa ? «📦 سرویس‌های من» : «📦 My services»} (menu:services) — handled in handlers.ts:1434
│  │  │  │  │  ├─ {first.status === "active" ? "🟢" : "🔴"} {first.isTrial ? "🆓 " : ""}{first.code} {first.flag} (service:view:<id>) — handled in handlers.ts:2217 ↺
│  │  │  │  │  ├─ {second.status === "active" ? "🟢" : "🔴"} {second.isTrial ? "🆓 " : ""}{second.code} {second.flag} (service:view:<id>) — handled in handlers.ts:2217 ↺
│  │  │  │  │  ├─ 🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1431 ↺
│  │  │  │  │  └─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1428
│  │  │  │  ├─ {trialHome(fa)} (menu:home) — handled in handlers.ts:1428
│  │  │  │  ├─ 💬 پشتیبانی / 💬 Support (menu:support) — handled in handlers.ts:1487 ↺
│  │  │  │  ├─ {fa ? «✅ دریافت تست رایگان» : «✅ Claim free trial»} (trial:claim)
│  │  │  │  ├─ {trialBack(fa)} (menu:home) — handled in handlers.ts:1428
│  │  │  │  ├─ {fa ? «➕ شارژ کیف پول» : «➕ Add funds»} (wallet:add) — handled in card-payments.ts:283
│  │  │  │  │  ├─ 💳 کارت به کارت (cpay:card)
│  │  │  │  │  └─ ↩️ بازگشت (menu:wallet) — handled in handlers.ts:1440
│  │  │  │  ├─ {fa ? «📜 تراکنش‌ها» : «📜 Transactions»} (wallet:transactions) — handled in handlers.ts:2117
│  │  │  │  ├─ ⚙️ تنظیمات / ⚙️ Settings (menu:settings) — handled in handlers.ts:1509 ↺
│  │  │  │  ├─ 📋 دعوت‌های من (ref:list:0)
│  │  │  │  ├─ ↩️ بازگشت (menu:home) — handled in handlers.ts:1428
│  │  │  │  ├─ {KEEP_ROW}{L(language, "🏠 منوی اصلی", "🏠 Main menu")} (menu:home) — handled in handlers.ts:1428
│  │  │  │  ├─ {L(language, "🔙 بازگشت", "🔙 Back")} (menu:home) — handled in handlers.ts:1428
│  │  │  │  ├─ {fa ? «🔌 مشکل اتصال» : «🔌 Connection»} (support:subject:connection) — handled in handlers.ts:2080 ↺
│  │  │  │  ├─ {fa ? «📦 مشکل سرویس» : «📦 Service»} (support:subject:service) — handled in handlers.ts:2080 ↺
│  │  │  │  ├─ {fa ? «💳 مشکل پرداخت» : «💳 Payment»} (support:subject:payment) — handled in handlers.ts:2080 ↺
│  │  │  │  ├─ {fa ? «🛒 مشکل خرید» : «🛒 Purchase»} (support:subject:purchase) — handled in handlers.ts:2080 ↺
│  │  │  │  ├─ {fa ? «❓ سایر موارد» : «❓ Other»} (support:subject:other) — handled in handlers.ts:2080 ↺
│  │  │  │  ├─ {(fa ? "📋 درخواست‌های من" : "📋 My requests")}{(activeTickets > 0 ? ` (${new Intl.NumberFormat(fa ? "fa-IR" : "en-US").format(activeTickets)})` : "")} (menu:tickets) — handled in handlers.ts:1504 ↺
│  │  │  │  ├─ {fa ? «↩️ بازگشت» : «↩️ Back»} (menu:home) — handled in handlers.ts:1428
│  │  │  │  ├─ {fa ? «🏠 منوی اصلی» : «🏠 Main menu»} (menu:home) — handled in handlers.ts:1428
│  │  │  │  ├─ {fa ? «🌐 تغییر زبان» : «🌐 Change language»} (settings:language) — handled in handlers.ts:2154 ↺
│  │  │  │  ├─ {fa ? «🔔 اعلان سرویس» : «🔔 Service alerts»} (settings:toggle:service) — handled in handlers.ts:2160 ↺
│  │  │  │  ├─ {fa ? «💳 اعلان پرداخت» : «💳 Payment alerts»} (settings:toggle:payment) — handled in handlers.ts:2160 ↺
│  │  │  │  └─ {fa ? «📅 اعلان انقضا» : «📅 Expiry alerts»} (settings:toggle:expiry) — handled in handlers.ts:2160 ↺
│  │  │  ├─ {L(language, "بعدی ▶️", "Next ▶️")} (ticket:list:<1>) — handled in handlers.ts:2085 ↺
│  │  │  ├─ {L(language, "🏠 منوی اصلی", "🏠 Main menu")} (menu:home) — handled in handlers.ts:1428
│  │  │  ├─ 🏠 منوی اصلی (menu:home) — handled in handlers.ts:1428
│  │  │  ├─ {L(language, "✉️ ارسال پیام", "✉️ Send message")} (ticket:followup:<id>) — handled in handlers.ts:2085 ↺
│  │  │  ├─ {L(language, "✅ مشکل حل شد", "✅ Problem solved")} (ticket:resolve:<id>) — handled in handlers.ts:2085 ↺
│  │  │  ├─ {L(language, "📋 درخواست‌های من", "📋 My requests")} (menu:tickets) — handled in handlers.ts:1504 ↺
│  │  │  ├─ 🇮🇷 فارسی (language:fa) — handled in handlers.ts:2023 ↺
│  │  │  ├─ 🇬🇧 English (language:en) — handled in handlers.ts:2023 ↺
│  │  │  ├─ ✅ قوانین را می‌پذیرم (terms:accept)
│  │  │  ├─ {servers[i]!.flag} {servers[i]!.name} (buy:server:<id>) — handled in handlers.ts:871 ↺
│  │  │  ├─ {second.flag} {second.name} (buy:server:<id>) — handled in handlers.ts:871 ↺
│  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1428
│  │  │  ├─ ❌ لغو / ❌ Cancel (buy:cancel) — handled in handlers.ts:768
│  │  │  ├─ {first.status === "active" ? "🟢" : "🔴"} {first.isTrial ? "🆓 " : ""}{first.code} {first.flag} (service:view:<id>) — handled in handlers.ts:2217 ↺
│  │  │  ├─ {second.status === "active" ? "🟢" : "🔴"} {second.isTrial ? "🆓 " : ""}{second.code} {second.flag} (service:view:<id>) — handled in handlers.ts:2217 ↺
│  │  │  ├─ 🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1431 ↺
│  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1428
│  │  │  ├─ {fa ? «📦 سرویس‌های من» : «📦 My services»} (menu:services) — handled in handlers.ts:1434 ↺
│  │  │  ├─ {trialHome(fa)} (menu:home) — handled in handlers.ts:1428
│  │  │  ├─ 💬 پشتیبانی / 💬 Support (menu:support) — handled in handlers.ts:1487 ↺
│  │  │  ├─ {fa ? «✅ دریافت تست رایگان» : «✅ Claim free trial»} (trial:claim)
│  │  │  ├─ {trialBack(fa)} (menu:home) — handled in handlers.ts:1428
│  │  │  ├─ {fa ? «➕ شارژ کیف پول» : «➕ Add funds»} (wallet:add) — handled in card-payments.ts:283 ↺
│  │  │  ├─ {fa ? «📜 تراکنش‌ها» : «📜 Transactions»} (wallet:transactions) — handled in handlers.ts:2117 ↺
│  │  │  ├─ ⚙️ تنظیمات / ⚙️ Settings (menu:settings) — handled in handlers.ts:1509 ↺
│  │  │  ├─ 📋 دعوت‌های من (ref:list:0)
│  │  │  ├─ ↩️ بازگشت (menu:home) — handled in handlers.ts:1428
│  │  │  ├─ {KEEP_ROW}{L(language, "🏠 منوی اصلی", "🏠 Main menu")} (menu:home) — handled in handlers.ts:1428
│  │  │  ├─ {L(language, "🔙 بازگشت", "🔙 Back")} (menu:home) — handled in handlers.ts:1428
│  │  │  ├─ {fa ? «🔌 مشکل اتصال» : «🔌 Connection»} (support:subject:connection) — handled in handlers.ts:2080 ↺
│  │  │  ├─ {fa ? «📦 مشکل سرویس» : «📦 Service»} (support:subject:service) — handled in handlers.ts:2080 ↺
│  │  │  ├─ {fa ? «💳 مشکل پرداخت» : «💳 Payment»} (support:subject:payment) — handled in handlers.ts:2080 ↺
│  │  │  ├─ {fa ? «🛒 مشکل خرید» : «🛒 Purchase»} (support:subject:purchase) — handled in handlers.ts:2080 ↺
│  │  │  ├─ {fa ? «❓ سایر موارد» : «❓ Other»} (support:subject:other) — handled in handlers.ts:2080 ↺
│  │  │  ├─ {(fa ? "📋 درخواست‌های من" : "📋 My requests")}{(activeTickets > 0 ? ` (${new Intl.NumberFormat(fa ? "fa-IR" : "en-US").format(activeTickets)})` : "")} (menu:tickets) — handled in handlers.ts:1504 ↺
│  │  │  ├─ {fa ? «↩️ بازگشت» : «↩️ Back»} (menu:home) — handled in handlers.ts:1428
│  │  │  ├─ {fa ? «🏠 منوی اصلی» : «🏠 Main menu»} (menu:home) — handled in handlers.ts:1428
│  │  │  ├─ {fa ? «🌐 تغییر زبان» : «🌐 Change language»} (settings:language) — handled in handlers.ts:2154 ↺
│  │  │  ├─ {fa ? «🔔 اعلان سرویس» : «🔔 Service alerts»} (settings:toggle:service) — handled in handlers.ts:2160 ↺
│  │  │  ├─ {fa ? «💳 اعلان پرداخت» : «💳 Payment alerts»} (settings:toggle:payment) — handled in handlers.ts:2160 ↺
│  │  │  └─ {fa ? «📅 اعلان انقضا» : «📅 Expiry alerts»} (settings:toggle:expiry) — handled in handlers.ts:2160 ↺
│  │  ├─ {L(language, "💬 ثبت درخواست", "💬 Submit a request")} (menu:support) — handled in handlers.ts:1487 ↺
│  │  ├─ {L(language, "◀️ قبلی", "◀️ Previous")} (ticket:list:<1>) — handled in handlers.ts:2085 ↺
│  │  ├─ {L(language, "بعدی ▶️", "Next ▶️")} (ticket:list:<1>) — handled in handlers.ts:2085 ↺
│  │  └─ {L(language, "🏠 منوی اصلی", "🏠 Main menu")} (menu:home) — handled in handlers.ts:1428
│  ├─ {fa ? «↩️ بازگشت» : «↩️ Back»} (menu:home) — handled in handlers.ts:1428
│  └─ {fa ? «🏠 منوی اصلی» : «🏠 Main menu»} (menu:home) — handled in handlers.ts:1428
├─ 🎁 دعوت دوستان / 🎁 Invite friends (menu:referrals) — handled in handlers.ts:1466
│  ├─ 📋 دعوت‌های من (ref:list:0)
│  └─ ↩️ بازگشت (menu:home) — handled in handlers.ts:1428
├─ 📱 راهنمای اتصال / 📲 Connection guide (menu:guide) — handled in handlers.ts:1484
├─ 💳 کیف پول / 💳 Wallet (menu:wallet) — handled in handlers.ts:1440
│  ├─ {fa ? «➕ شارژ کیف پول» : «➕ Add funds»} (wallet:add) — handled in card-payments.ts:283 ↺
│  ├─ {fa ? «📜 تراکنش‌ها» : «📜 Transactions»} (wallet:transactions) — handled in handlers.ts:2117 ↺
│  └─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1428
├─ 🧪 تست رایگان / 🆓 Free trial (menu:menuTrial) — handled in handlers.ts:2092
│  ├─ 🇮🇷 فارسی (language:fa) — handled in handlers.ts:2023 ↺
│  ├─ 🇬🇧 English (language:en) — handled in handlers.ts:2023 ↺
│  ├─ ✅ قوانین را می‌پذیرم (terms:accept)
│  ├─ {servers[i]!.flag} {servers[i]!.name} (buy:server:<id>) — handled in handlers.ts:871 ↺
│  ├─ {second.flag} {second.name} (buy:server:<id>) — handled in handlers.ts:871 ↺
│  ├─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1428
│  ├─ ❌ لغو / ❌ Cancel (buy:cancel) — handled in handlers.ts:768
│  ├─ {first.status === "active" ? "🟢" : "🔴"} {first.isTrial ? "🆓 " : ""}{first.code} {first.flag} (service:view:<id>) — handled in handlers.ts:2217 ↺
│  ├─ {second.status === "active" ? "🟢" : "🔴"} {second.isTrial ? "🆓 " : ""}{second.code} {second.flag} (service:view:<id>) — handled in handlers.ts:2217 ↺
│  ├─ 🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1431 ↺
│  ├─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1428
│  ├─ {fa ? «📦 سرویس‌های من» : «📦 My services»} (menu:services) — handled in handlers.ts:1434 ↺
│  ├─ {trialHome(fa)} (menu:home) — handled in handlers.ts:1428
│  ├─ 💬 پشتیبانی / 💬 Support (menu:support) — handled in handlers.ts:1487 ↺
│  ├─ {fa ? «✅ دریافت تست رایگان» : «✅ Claim free trial»} (trial:claim)
│  ├─ {trialBack(fa)} (menu:home) — handled in handlers.ts:1428
│  ├─ {fa ? «➕ شارژ کیف پول» : «➕ Add funds»} (wallet:add) — handled in card-payments.ts:283 ↺
│  ├─ {fa ? «📜 تراکنش‌ها» : «📜 Transactions»} (wallet:transactions) — handled in handlers.ts:2117 ↺
│  ├─ ⚙️ تنظیمات / ⚙️ Settings (menu:settings) — handled in handlers.ts:1509 ↺
│  ├─ 📋 دعوت‌های من (ref:list:0)
│  ├─ ↩️ بازگشت (menu:home) — handled in handlers.ts:1428
│  ├─ {KEEP_ROW}{L(language, "🏠 منوی اصلی", "🏠 Main menu")} (menu:home) — handled in handlers.ts:1428
│  ├─ {L(language, "🔙 بازگشت", "🔙 Back")} (menu:home) — handled in handlers.ts:1428
│  ├─ {fa ? «🔌 مشکل اتصال» : «🔌 Connection»} (support:subject:connection) — handled in handlers.ts:2080 ↺
│  ├─ {fa ? «📦 مشکل سرویس» : «📦 Service»} (support:subject:service) — handled in handlers.ts:2080 ↺
│  ├─ {fa ? «💳 مشکل پرداخت» : «💳 Payment»} (support:subject:payment) — handled in handlers.ts:2080 ↺
│  ├─ {fa ? «🛒 مشکل خرید» : «🛒 Purchase»} (support:subject:purchase) — handled in handlers.ts:2080 ↺
│  ├─ {fa ? «❓ سایر موارد» : «❓ Other»} (support:subject:other) — handled in handlers.ts:2080 ↺
│  ├─ {(fa ? "📋 درخواست‌های من" : "📋 My requests")}{(activeTickets > 0 ? ` (${new Intl.NumberFormat(fa ? "fa-IR" : "en-US").format(activeTickets)})` : "")} (menu:tickets) — handled in handlers.ts:1504 ↺
│  ├─ {fa ? «↩️ بازگشت» : «↩️ Back»} (menu:home) — handled in handlers.ts:1428
│  ├─ {fa ? «🏠 منوی اصلی» : «🏠 Main menu»} (menu:home) — handled in handlers.ts:1428
│  ├─ {supportStatus(ticket.status, language)[0]} {supportType(ticket.subject, language).slice(0, 40)} · {relativeTime(ticket.createdAt, language)} (ticket:view:<id>) — handled in handlers.ts:2085 ↺
│  ├─ {L(language, "💬 ثبت درخواست", "💬 Submit a request")} (menu:support) — handled in handlers.ts:1487 ↺
│  ├─ {L(language, "◀️ قبلی", "◀️ Previous")} (ticket:list:<1>) — handled in handlers.ts:2085 ↺
│  ├─ {L(language, "بعدی ▶️", "Next ▶️")} (ticket:list:<1>) — handled in handlers.ts:2085 ↺
│  ├─ {L(language, "🏠 منوی اصلی", "🏠 Main menu")} (menu:home) — handled in handlers.ts:1428
│  ├─ {fa ? «🌐 تغییر زبان» : «🌐 Change language»} (settings:language) — handled in handlers.ts:2154 ↺
│  ├─ {fa ? «🔔 اعلان سرویس» : «🔔 Service alerts»} (settings:toggle:service) — handled in handlers.ts:2160 ↺
│  ├─ {fa ? «💳 اعلان پرداخت» : «💳 Payment alerts»} (settings:toggle:payment) — handled in handlers.ts:2160 ↺
│  └─ {fa ? «📅 اعلان انقضا» : «📅 Expiry alerts»} (settings:toggle:expiry) — handled in handlers.ts:2160 ↺
├─ 📦 سرویس‌های من / 📦 My services (menu:services) — handled in handlers.ts:1434 ↺
└─ 🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1431 ↺
```

## 2. Navigation Tree — Admin Side

Admin entry: `/admin` command or the admin button (only for IDs in `adminTelegramIds()`, including 8461877328). Root keyboard = `adminMenuKeyboard()` in admin.ts. The admin router `route()` switches on the second callback segment (`admin:<a>:<b>:<c>`), so every `admin:<a>:…` button is handled by that `case`.

```
⚙️ Admin Panel (adminMenuKeyboard)
├─ 🔍 جست‌وجو (admin:search) — handled in admin.ts:2729
│  ├─ 👥 کاربر (admin:usearch) — handled in admin.ts:2748
│  ├─ 📦 سرویس / سفارش (admin:ssearch) — handled in admin.ts:2846
│  └─ ↩️ بازگشت (admin:home) — handled in admin.ts:2728
├─ 👤 کاربران (admin:users) — handled in admin.ts:2747
│  ├─ 🔎 جستجوی کاربر (admin:usearch) — handled in admin.ts:2748 ↺
│  ├─ 🟢 کاربران فعال (admin:ul:active:0) — handled in admin.ts:2749
│  │  ├─ {userItemLabel(`${u.firstName}${u.lastName ? " " + u.lastName : ""}`)} (admin:u:<id>) — handled in admin.ts:2750
│  │  │  ├─ 📦 سرویس‌ها (admin:us:<id>:0) — handled in admin.ts:2752
│  │  │  │  ├─ {serviceItemLabel(s.publicId)} (admin:s:<id>) — handled in admin.ts:2848
│  │  │  │  └─ ↩️ بازگشت (admin:u:<id>) — handled in admin.ts:2750 ↺
│  │  │  ├─ 👛 کیف پول (admin:uw:<id>) — handled in admin.ts:2753
│  │  │  │  ├─ ➕ افزایش موجودی (admin:wadd:<id>:+) — handled in admin.ts:2808
│  │  │  │  ├─ ➖ کاهش موجودی (admin:wadd:<id>:-) — handled in admin.ts:2808
│  │  │  │  ├─ 🧾 تاریخچه (admin:ut:<id>:0) — handled in admin.ts:2754
│  │  │  │  └─ ↩️ بازگشت (admin:u:<id>) — handled in admin.ts:2750 ↺
│  │  │  ├─ 🧾 تراکنش‌ها (admin:ut:<id>:0) — handled in admin.ts:2754
│  │  │  │  ├─ 👤 پروفایل کاربر (admin:u:<profileOf>) — handled in admin.ts:2750
│  │  │  │  └─ {txRowLabel(t)} (admin:tx:<id>) — handled in admin.ts:3152
│  │  │  ├─ 🎁 دعوت‌ها (admin:ur:<id>:0) — handled in admin.ts:2760
│  │  │  │  ├─ {userItemLabel(nm.get(x.referred_user_id) ?? "#" + x.referred_user_id)} (admin:u:<referred_user_id>) — handled in admin.ts:2750
│  │  │  │  └─ ↩️ بازگشت (admin:u:<id>) — handled in admin.ts:2750 ↺
│  │  │  ├─ ⚙️ عملیات کاربر (admin:ua:<id>) — handled in admin.ts:2751
│  │  │  │  ├─ ✏️ ویرایش زبان (admin:ulang:<id>) — handled in admin.ts:2761
│  │  │  │  ├─ ✉️ ارسال پیام (admin:um:<id>) — handled in admin.ts:2770
│  │  │  │  ├─ 🔓 رفع مسدودی (admin:uub:<id>) — handled in admin.ts:2776
│  │  │  │  ├─ 🚫 مسدود کردن (admin:ub:<id>) — handled in admin.ts:2776
│  │  │  │  └─ ↩️ بازگشت (admin:u:<id>) — handled in admin.ts:2750 ↺
│  │  │  └─ ↩️ بازگشت (admin:users) — handled in admin.ts:2747 ↺
│  │  └─ ↩️ بازگشت (admin:users) — handled in admin.ts:2747 ↺
│  ├─ ⚪ کاربران مسدود (admin:ul:blocked:0) — handled in admin.ts:2749
│  │  ├─ {userItemLabel(`${u.firstName}${u.lastName ? " " + u.lastName : ""}`)} (admin:u:<id>) — handled in admin.ts:2750 ↺
│  │  └─ ↩️ بازگشت (admin:users) — handled in admin.ts:2747 ↺
│  ├─ 🆕 کاربران جدید (admin:ul:new:0) — handled in admin.ts:2749
│  │  ├─ {userItemLabel(`${u.firstName}${u.lastName ? " " + u.lastName : ""}`)} (admin:u:<id>) — handled in admin.ts:2750 ↺
│  │  └─ ↩️ بازگشت (admin:users) — handled in admin.ts:2747 ↺
│  └─ ↩️ بازگشت (admin:home) — handled in admin.ts:2728
├─ 📦 سرویس‌ها (admin:svcs) — handled in admin.ts:2845
│  ├─ 🔎 جستجوی سرویس (admin:ssearch) — handled in admin.ts:2846 ↺
│  ├─ 🟢 فعال (admin:sl:active:0) — handled in admin.ts:2847
│  │  └─ {serviceItemLabel(s.publicId)} (admin:s:<id>) — handled in admin.ts:2848
│  │     ├─ 👤 اطلاعات کاربر (admin:su:<id>) — handled in admin.ts:2849
│  │     │  ├─ 📦 سرویس‌ها (admin:us:<id>:0) — handled in admin.ts:2752 ↺
│  │     │  ├─ 👛 کیف پول (admin:uw:<id>) — handled in admin.ts:2753 ↺
│  │     │  ├─ 🧾 تراکنش‌ها (admin:ut:<id>:0) — handled in admin.ts:2754 ↺
│  │     │  ├─ 🎁 دعوت‌ها (admin:ur:<id>:0) — handled in admin.ts:2760 ↺
│  │     │  ├─ ⚙️ عملیات کاربر (admin:ua:<id>) — handled in admin.ts:2751 ↺
│  │     │  └─ ↩️ بازگشت (admin:users) — handled in admin.ts:2747 ↺
│  │     ├─ 📶 مصرف (admin:susage:<id>) — handled in admin.ts:2864
│  │     │  ├─ 🩺 سلامت سرور (admin:xtest:<serverId>) — handled in admin.ts:3035
│  │     │  ├─ 🔄 تلاش مجدد (admin:<a>:<b>) — handled in admin-permissions.ts:61
│  │     │  ├─ ↩️ بازگشت (admin:s:<b>) — handled in admin.ts:2848
│  │     │  └─ {a === "ssync" ? «🔄 بروزرسانی» : «🔄 بروزرسانی»} (admin:<a>:<b>) — handled in admin-permissions.ts:61
│  │     ├─ 🔗 وضعیت 3X-UI (admin:s3x:<id>) — handled in admin.ts:2864
│  │     │  ├─ 🩺 سلامت سرور (admin:xtest:<serverId>) — handled in admin.ts:3035
│  │     │  ├─ 🔄 تلاش مجدد (admin:<a>:<b>) — handled in admin-permissions.ts:61
│  │     │  ├─ ↩️ بازگشت (admin:s:<b>) — handled in admin.ts:2848
│  │     │  └─ {a === "ssync" ? «🔄 بروزرسانی» : «🔄 بروزرسانی»} (admin:<a>:<b>) — handled in admin-permissions.ts:61
│  │     ├─ 🔄 همگام‌سازی (admin:ssync:<id>) — handled in admin.ts:2864
│  │     │  ├─ 🩺 سلامت سرور (admin:xtest:<serverId>) — handled in admin.ts:3035
│  │     │  ├─ 🔄 تلاش مجدد (admin:<a>:<b>) — handled in admin-permissions.ts:61
│  │     │  ├─ ↩️ بازگشت (admin:s:<b>) — handled in admin.ts:2848
│  │     │  └─ {a === "ssync" ? «🔄 بروزرسانی» : «🔄 بروزرسانی»} (admin:<a>:<b>) — handled in admin-permissions.ts:61
│  │     ├─ 🔗 ارسال دوباره لینک اشتراک (admin:sresend:<id>) — handled in admin.ts:3093
│  │     │  ├─ {KEEP_ROW}↩️ بازگشت (admin:s:<id>) — handled in admin.ts:2848 ↺
│  │     │  ├─ {KEEP_ROW}⏸ توقف سرویس (admin:sstop:<id>) — handled in admin.ts:2942
│  │     │  ├─ ♻️ تمدید سرویس (admin:sren:<id>) — handled in admin.ts:2901
│  │     │  ├─ {KEEP_ROW}🗑 حذف سرویس (admin:sdel:<id>) — handled in admin.ts:2942
│  │     │  └─ ↩️ بازگشت (admin:s:<id>) — handled in admin.ts:2848 ↺
│  │     ├─ ⚙️ عملیات سرویس (admin:sact:<id>) — handled in admin.ts:2856
│  │     │  ├─ {KEEP_ROW}↩️ بازگشت (admin:s:<id>) — handled in admin.ts:2848 ↺
│  │     │  ├─ {KEEP_ROW}⏸ توقف سرویس (admin:sstop:<id>) — handled in admin.ts:2942
│  │     │  ├─ ♻️ تمدید سرویس (admin:sren:<id>) — handled in admin.ts:2901
│  │     │  ├─ {KEEP_ROW}🗑 حذف سرویس (admin:sdel:<id>) — handled in admin.ts:2942
│  │     │  └─ ↩️ بازگشت (admin:s:<id>) — handled in admin.ts:2848 ↺
│  │     └─ ↩️ بازگشت (admin:svcs) — handled in admin.ts:2845 ↺
│  ├─ ⌛ منقضی (admin:sl:expired:0) — handled in admin.ts:2847
│  │  └─ {serviceItemLabel(s.publicId)} (admin:s:<id>) — handled in admin.ts:2848 ↺
│  ├─ 🟡 در حال پردازش (admin:sl:provisioning:0) — handled in admin.ts:2847
│  │  └─ {serviceItemLabel(s.publicId)} (admin:s:<id>) — handled in admin.ts:2848 ↺
│  └─ ↩️ بازگشت (admin:home) — handled in admin.ts:2728
├─ 🛒 سفارش‌ها (admin:ord) — handled in admin.ts:3156
│  ├─ 📋 همه سفارش‌ها (admin:ol:all:0) — handled in admin.ts:3157
│  │  ├─ {orderItemLabel(s.publicId, s.status)} (admin:o:<id>) — handled in admin.ts:3158
│  │  │  ├─ 📦 جزئیات سرویس (admin:s:<id>) — handled in admin.ts:2848 ↺
│  │  │  ├─ ↩️ لغو و بازگشت وجه (admin:ocan:<id>) — handled in admin.ts:3159
│  │  │  └─ ↩️ بازگشت (admin:ord) — handled in admin.ts:3156 ↺
│  │  └─ ↩️ بازگشت (admin:ord) — handled in admin.ts:3156 ↺
│  ├─ 💵 پرداخت‌شده (admin:ol:paid:0) — handled in admin.ts:3157
│  │  ├─ {orderItemLabel(s.publicId, s.status)} (admin:o:<id>) — handled in admin.ts:3158 ↺
│  │  └─ ↩️ بازگشت (admin:ord) — handled in admin.ts:3156 ↺
│  ├─ 🟡 در حال پردازش (admin:ol:provisioning:0) — handled in admin.ts:3157
│  │  ├─ {orderItemLabel(s.publicId, s.status)} (admin:o:<id>) — handled in admin.ts:3158 ↺
│  │  └─ ↩️ بازگشت (admin:ord) — handled in admin.ts:3156 ↺
│  ├─ 🔴 ناموفق (admin:ol:failed:0) — handled in admin.ts:3157
│  │  ├─ {orderItemLabel(s.publicId, s.status)} (admin:o:<id>) — handled in admin.ts:3158 ↺
│  │  └─ ↩️ بازگشت (admin:ord) — handled in admin.ts:3156 ↺
│  └─ ↩️ بازگشت (admin:home) — handled in admin.ts:2728
├─ 💰 مالی (admin:fin) — handled in admin.ts:3138
│  ├─ {KEEP_ROW}💳 پرداخت‌ها (admin:fpend:0) — handled in admin.ts:3139
│  │  ├─ {KEEP_ROW}{p.public_id} · {fa(Number(p.amount_toman))} · {span(new Date(p.created_at))} (admin:pay:<id>) — handled in admin-permissions.ts:61
│  │  └─ ↩️ بازگشت (admin:fin) — handled in admin.ts:3138 ↺
│  ├─ 🧾 تراکنش‌ها (admin:ftxh) — handled in admin.ts:3140
│  │  ├─ {KEEP_ROW}📅 امروز (admin:ftf:today:0) — handled in admin.ts:3141
│  │  │  ├─ 🗓 ۷ روز اخیر (admin:ftf:week:0) — handled in admin.ts:3141
│  │  │  │  ├─ {KEEP_ROW}📅 امروز (admin:ftf:today:0) — handled in admin.ts:3141 ↺
│  │  │  │  ├─ {KEEP_ROW}📆 این ماه (admin:ftf:month:0) — handled in admin.ts:3141
│  │  │  │  ├─ 🎯 بازه دلخواه (admin:ftc) — handled in admin.ts:3143
│  │  │  │  ├─ {KEEP_ROW}🧮 فیلتر نوع (admin:fttypes) — handled in admin.ts:3144
│  │  │  │  ├─ 🔍 جستجو (admin:fts) — handled in admin.ts:3142
│  │  │  │  ├─ {KEEP_ROW}📤 خروجی (admin:ftexport) — handled in admin.ts:3146
│  │  │  │  ├─ {KEEP_ROW}🔙 بازگشت (admin:fin) — handled in admin.ts:3138 ↺
│  │  │  │  ├─ ↩️ بازگشت (admin:ftxh) — handled in admin.ts:3140 ↺
│  │  │  │  └─ {KEEP_ROW}{txEmoji(p.status)} {p.public_id} · {fa(Number(p.amount_toman))} (admin:pay:<id>) — handled in admin-permissions.ts:61 ↺
│  │  │  ├─ {KEEP_ROW}📆 این ماه (admin:ftf:month:0) — handled in admin.ts:3141
│  │  │  │  ├─ {KEEP_ROW}📅 امروز (admin:ftf:today:0) — handled in admin.ts:3141 ↺
│  │  │  │  ├─ 🗓 ۷ روز اخیر (admin:ftf:week:0) — handled in admin.ts:3141 ↺
│  │  │  │  ├─ 🎯 بازه دلخواه (admin:ftc) — handled in admin.ts:3143
│  │  │  │  ├─ {KEEP_ROW}🧮 فیلتر نوع (admin:fttypes) — handled in admin.ts:3144
│  │  │  │  ├─ 🔍 جستجو (admin:fts) — handled in admin.ts:3142
│  │  │  │  ├─ {KEEP_ROW}📤 خروجی (admin:ftexport) — handled in admin.ts:3146
│  │  │  │  ├─ {KEEP_ROW}🔙 بازگشت (admin:fin) — handled in admin.ts:3138 ↺
│  │  │  │  ├─ ↩️ بازگشت (admin:ftxh) — handled in admin.ts:3140 ↺
│  │  │  │  └─ {KEEP_ROW}{txEmoji(p.status)} {p.public_id} · {fa(Number(p.amount_toman))} (admin:pay:<id>) — handled in admin-permissions.ts:61 ↺
│  │  │  ├─ 🎯 بازه دلخواه (admin:ftc) — handled in admin.ts:3143
│  │  │  │  └─ ↩️ بازگشت (admin:ftxh) — handled in admin.ts:3140 ↺
│  │  │  ├─ {KEEP_ROW}🧮 فیلتر نوع (admin:fttypes) — handled in admin.ts:3144
│  │  │  │  ├─ {KEEP_ROW}✅ موفق (admin:ftf:ok:0) — handled in admin.ts:3141
│  │  │  │  ├─ ❌ ناموفق (admin:ftf:fail:0) — handled in admin.ts:3141
│  │  │  │  ├─ {KEEP_ROW}⏳ در انتظار (admin:ftf:pend:0) — handled in admin.ts:3141
│  │  │  │  └─ ↩️ بازگشت (admin:ftxh) — handled in admin.ts:3140 ↺
│  │  │  ├─ 🔍 جستجو (admin:fts) — handled in admin.ts:3142
│  │  │  ├─ {KEEP_ROW}📤 خروجی (admin:ftexport) — handled in admin.ts:3146
│  │  │  │  └─ ↩️ بازگشت (admin:ftxh) — handled in admin.ts:3140 ↺
│  │  │  ├─ {KEEP_ROW}🔙 بازگشت (admin:fin) — handled in admin.ts:3138 ↺
│  │  │  ├─ ↩️ بازگشت (admin:ftxh) — handled in admin.ts:3140 ↺
│  │  │  └─ {KEEP_ROW}{txEmoji(p.status)} {p.public_id} · {fa(Number(p.amount_toman))} (admin:pay:<id>) — handled in admin-permissions.ts:61 ↺
│  │  ├─ 🗓 ۷ روز اخیر (admin:ftf:week:0) — handled in admin.ts:3141 ↺
│  │  ├─ {KEEP_ROW}📆 این ماه (admin:ftf:month:0) — handled in admin.ts:3141 ↺
│  │  ├─ 🎯 بازه دلخواه (admin:ftc) — handled in admin.ts:3143 ↺
│  │  ├─ {KEEP_ROW}🧮 فیلتر نوع (admin:fttypes) — handled in admin.ts:3144 ↺
│  │  ├─ 🔍 جستجو (admin:fts) — handled in admin.ts:3142 ↺
│  │  ├─ {KEEP_ROW}📤 خروجی (admin:ftexport) — handled in admin.ts:3146 ↺
│  │  └─ {KEEP_ROW}🔙 بازگشت (admin:fin) — handled in admin.ts:3138 ↺
│  ├─ {KEEP_ROW}👛 کیف پول (admin:fw) — handled in admin.ts:3151
│  ├─ ↩️ بازگشت وجه (admin:fref:0) — handled in admin.ts:3149
│  ├─ {KEEP_ROW}📈 گزارش مالی (admin:frep) — handled in admin.ts:3147
│  │  ├─ {KEEP_ROW}📅 امروز (admin:frep:today) — handled in admin.ts:3147
│  │  │  ├─ 🗓 دیروز (admin:frep:yday) — handled in admin.ts:3147
│  │  │  │  ├─ {KEEP_ROW}📅 امروز (admin:frep:today) — handled in admin.ts:3147 ↺
│  │  │  │  ├─ {KEEP_ROW}📆 ۷ روز (admin:frep:week) — handled in admin.ts:3147
│  │  │  │  ├─ 🗓 این ماه (admin:frep:month) — handled in admin.ts:3147
│  │  │  │  ├─ ↩️ بازگشت (admin:fin) — handled in admin.ts:3138 ↺
│  │  │  │  ├─ {KEEP_ROW}📆 تغییر بازه (admin:frep) — handled in admin.ts:3147 ↺
│  │  │  │  ├─ 🔄 بروزرسانی (admin:frep:<key>) — handled in admin.ts:3147
│  │  │  │  ├─ 🔄 تلاش مجدد (admin:frep:<key>) — handled in admin.ts:3147
│  │  │  │  └─ ↩️ بازگشت (admin:frep) — handled in admin.ts:3147 ↺
│  │  │  ├─ {KEEP_ROW}📆 ۷ روز (admin:frep:week) — handled in admin.ts:3147
│  │  │  │  ├─ {KEEP_ROW}📅 امروز (admin:frep:today) — handled in admin.ts:3147 ↺
│  │  │  │  ├─ 🗓 دیروز (admin:frep:yday) — handled in admin.ts:3147 ↺
│  │  │  │  ├─ 🗓 این ماه (admin:frep:month) — handled in admin.ts:3147
│  │  │  │  ├─ ↩️ بازگشت (admin:fin) — handled in admin.ts:3138 ↺
│  │  │  │  ├─ {KEEP_ROW}📆 تغییر بازه (admin:frep) — handled in admin.ts:3147 ↺
│  │  │  │  ├─ 🔄 بروزرسانی (admin:frep:<key>) — handled in admin.ts:3147
│  │  │  │  ├─ 🔄 تلاش مجدد (admin:frep:<key>) — handled in admin.ts:3147
│  │  │  │  └─ ↩️ بازگشت (admin:frep) — handled in admin.ts:3147 ↺
│  │  │  ├─ 🗓 این ماه (admin:frep:month) — handled in admin.ts:3147
│  │  │  │  ├─ {KEEP_ROW}📅 امروز (admin:frep:today) — handled in admin.ts:3147 ↺
│  │  │  │  ├─ 🗓 دیروز (admin:frep:yday) — handled in admin.ts:3147 ↺
│  │  │  │  ├─ {KEEP_ROW}📆 ۷ روز (admin:frep:week) — handled in admin.ts:3147 ↺
│  │  │  │  ├─ ↩️ بازگشت (admin:fin) — handled in admin.ts:3138 ↺
│  │  │  │  ├─ {KEEP_ROW}📆 تغییر بازه (admin:frep) — handled in admin.ts:3147 ↺
│  │  │  │  ├─ 🔄 بروزرسانی (admin:frep:<key>) — handled in admin.ts:3147
│  │  │  │  ├─ 🔄 تلاش مجدد (admin:frep:<key>) — handled in admin.ts:3147
│  │  │  │  └─ ↩️ بازگشت (admin:frep) — handled in admin.ts:3147 ↺
│  │  │  ├─ ↩️ بازگشت (admin:fin) — handled in admin.ts:3138 ↺
│  │  │  ├─ {KEEP_ROW}📆 تغییر بازه (admin:frep) — handled in admin.ts:3147 ↺
│  │  │  ├─ 🔄 بروزرسانی (admin:frep:<key>) — handled in admin.ts:3147
│  │  │  │  ├─ {KEEP_ROW}📅 امروز (admin:frep:today) — handled in admin.ts:3147 ↺
│  │  │  │  ├─ 🗓 دیروز (admin:frep:yday) — handled in admin.ts:3147 ↺
│  │  │  │  ├─ {KEEP_ROW}📆 ۷ روز (admin:frep:week) — handled in admin.ts:3147 ↺
│  │  │  │  ├─ 🗓 این ماه (admin:frep:month) — handled in admin.ts:3147 ↺
│  │  │  │  ├─ ↩️ بازگشت (admin:fin) — handled in admin.ts:3138 ↺
│  │  │  │  ├─ {KEEP_ROW}📆 تغییر بازه (admin:frep) — handled in admin.ts:3147 ↺
│  │  │  │  └─ ↩️ بازگشت (admin:frep) — handled in admin.ts:3147 ↺
│  │  │  ├─ 🔄 تلاش مجدد (admin:frep:<key>) — handled in admin.ts:3147 ↺
│  │  │  └─ ↩️ بازگشت (admin:frep) — handled in admin.ts:3147 ↺
│  │  ├─ 🗓 دیروز (admin:frep:yday) — handled in admin.ts:3147 ↺
│  │  ├─ {KEEP_ROW}📆 ۷ روز (admin:frep:week) — handled in admin.ts:3147 ↺
│  │  ├─ 🗓 این ماه (admin:frep:month) — handled in admin.ts:3147 ↺
│  │  ├─ ↩️ بازگشت (admin:fin) — handled in admin.ts:3138 ↺
│  │  ├─ 🔄 بروزرسانی (admin:frep:<key>) — handled in admin.ts:3147 ↺
│  │  └─ 🔄 تلاش مجدد (admin:frep:<key>) — handled in admin.ts:3147 ↺
│  └─ ⚙️ تنظیمات کارت (admin:paycfg) — handled in admin-permissions.ts:61
├─ 🖥 سرورها (admin:srvs) — handled in admin.ts:2979
│  ├─ 🖥️ لیست سرورها (admin:srvl) — handled in admin.ts:2980
│  │  ├─ {s.enabled ? srvState(s)[0] : "⚪"} {s.flag} {s.name} (admin:srv:<id>) — handled in admin.ts:2981
│  │  │  ├─ 👥 کاربران (admin:srvu:<id>) — handled in admin.ts:3015
│  │  │  │  ├─ {userItemLabel(nm.get(id) ?? "#" + id)} (admin:u:<id>) — handled in admin.ts:2750 ↺
│  │  │  │  └─ ↩️ بازگشت (admin:srv:<b>) — handled in admin.ts:2981
│  │  │  ├─ 📦 سرویس‌ها (admin:srvsv:<id>:0) — handled in admin.ts:3025
│  │  │  │  └─ {serviceItemLabel(s.publicId)} (admin:s:<id>) — handled in admin.ts:2848 ↺
│  │  │  ├─ 🖥 پنل 3X-UI (admin:x:<id>) — handled in admin.ts:3026
│  │  │  │  ├─ 📡 Inbounds (admin:xi:<b>) — handled in admin.ts:3034
│  │  │  │  ├─ 👤 Clients (admin:xc:<b>) — handled in admin.ts:3034
│  │  │  │  ├─ 📶 Traffic (admin:xt:<b>) — handled in admin.ts:3034
│  │  │  │  ├─ 🧪 تست اتصال (admin:xtest:<b>) — handled in admin.ts:3035
│  │  │  │  └─ ↩️ بازگشت (admin:srv:<b>) — handled in admin.ts:2981
│  │  │  ├─ 🩺 سلامت (admin:xtest:<id>) — handled in admin.ts:3035
│  │  │  │  ├─ 🔄 همگام‌سازی (admin:xtest:<b>) — handled in admin.ts:3035
│  │  │  │  ├─ ↩️ بازگشت (admin:srv:<b>) — handled in admin.ts:2981
│  │  │  │  └─ 🔄 تلاش مجدد (admin:xtest:<b>) — handled in admin.ts:3035
│  │  │  ├─ ⚙️ تنظیمات سرور (admin:srva:<id>) — handled in admin.ts:3048
│  │  │  │  ├─ {s.enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} (admin:srvtg:<id>) — handled in admin.ts:3049
│  │  │  │  ├─ {KEEP_ROW}↩️ بازگشت (admin:srv:<id>) — handled in admin.ts:2981 ↺
│  │  │  │  └─ 🗑 حذف سرور (admin:srvdel:<id>) — handled in admin.ts:3117
│  │  │  └─ ↩️ بازگشت (admin:srvl) — handled in admin.ts:2980 ↺
│  │  └─ ↩️ بازگشت (admin:srvs) — handled in admin.ts:2979 ↺
│  ├─ ➕ افزودن سرور (admin:srvadd) — handled in admin-permissions.ts:61
│  ├─ 🩺 سلامت سرورها (admin:srvh) — handled in admin.ts:2982
│  │  └─ ↩️ بازگشت (admin:srvs) — handled in admin.ts:2979 ↺
│  ├─ 🔄 همگام‌سازی (admin:srvsync) — handled in admin.ts:2993
│  │  └─ ↩️ بازگشت (admin:srvs) — handled in admin.ts:2979 ↺
│  └─ ↩️ بازگشت (admin:home) — handled in admin.ts:2728
├─ 💬 پشتیبانی (admin:spc) — handled in admin-permissions.ts:61
├─ 🎯 تشویقی (admin:growth) — handled in admin.ts:3266
│  ├─ 🎟 تخفیف‌ها (admin:dc) — handled in admin-permissions.ts:61
│  ├─ 🧪 تست رایگان (admin:tr) — handled in admin.ts:3270
│  ├─ 🎁 دعوت دوستان (admin:ref) — handled in admin.ts:3395
│  │  ├─ 👤 دعوت‌کنندگان (admin:refl) — handled in admin.ts:3420
│  │  │  ├─ 👤 {esc(nm.get(id) ?? "#" + id)}: {fa(cnt)} دعوت (admin:u:<id>) — handled in admin.ts:2750 ↺
│  │  │  └─ ↩️ بازگشت (admin:ref) — handled in admin.ts:3395 ↺
│  │  ├─ 💵 پاداش‌ها (admin:refrw:0) — handled in admin.ts:3435
│  │  │  ├─ ✅ {first(r.referrer_user_id)} ← {first(r.referred_user_id)} · {fa(Number(r.reward_amount_toman ?? 0))} (admin:ref) — handled in admin.ts:3395 ↺
│  │  │  └─ ↩️ بازگشت (admin:ref) — handled in admin.ts:3395 ↺
│  │  ├─ ⚙️ تنظیمات پاداش (admin:refset) — handled in admin.ts:3396
│  │  │  ├─ ✏️ تغییر مبلغ پاداش (admin:refsetamt) — handled in admin.ts:3418
│  │  │  ├─ {st.enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} (admin:refsettgl) — handled in admin.ts:3397
│  │  │  │  ├─ ✏️ تغییر مبلغ پاداش (admin:refsetamt) — handled in admin.ts:3418 ↺
│  │  │  │  ├─ ↩️ بازگشت (admin:ref) — handled in admin.ts:3395 ↺
│  │  │  │  └─ ⚪ تأیید غیرفعال‌سازی (admin:refsettgloff) — handled in admin.ts:3412
│  │  │  └─ ↩️ بازگشت (admin:ref) — handled in admin.ts:3395 ↺
│  │  └─ ↩️ بازگشت (admin:growth) — handled in admin.ts:3266 ↺
│  └─ ↩️ بازگشت (admin:home) — handled in admin.ts:2728
├─ 📣 اطلاع‌رسانی (admin:comms) — handled in admin.ts:3267
│  ├─ 🎉 پیام تشکر (admin:ty) — handled in admin.ts:3269
│  │  ├─ 🖼️ تغییر تصویر (admin:tyimg) — handled in admin.ts:3306
│  │  │  ├─ 🗑️ حذف تصویر (admin:tyimgdel) — handled in admin.ts:3312
│  │  │  │  ├─ 🖼️ تغییر تصویر (admin:tyimg) — handled in admin.ts:3306 ↺
│  │  │  │  ├─ 📝 ویرایش متن (admin:tytxt) — handled in admin.ts:3320
│  │  │  │  ├─ 👁️ پیش‌نمایش (admin:typrev) — handled in admin.ts:3325
│  │  │  │  ├─ ⚪ غیرفعال کردن (admin:tytg) — handled in admin.ts:3332
│  │  │  │  ├─ 🟢 فعال کردن (admin:tytg) — handled in admin.ts:3332
│  │  │  │  └─ ↩️ بازگشت (admin:comms) — handled in admin.ts:3267 ↺
│  │  │  └─ ↩️ بازگشت (admin:ty) — handled in admin.ts:3269 ↺
│  │  ├─ 📝 ویرایش متن (admin:tytxt) — handled in admin.ts:3320
│  │  ├─ 👁️ پیش‌نمایش (admin:typrev) — handled in admin.ts:3325
│  │  │  ├─ ↩️ بازگشت (admin:ty) — handled in admin.ts:3269 ↺
│  │  │  ├─ 🎁 دعوت دوستان (menu:referrals) — handled in handlers.ts:1466
│  │  │  │  ├─ 📋 دعوت‌های من (ref:list:0)
│  │  │  │  └─ ↩️ بازگشت (menu:home) — handled in handlers.ts:1428
│  │  │  ├─ 💬 پشتیبانی (menu:support) — handled in handlers.ts:1487
│  │  │  │  ├─ {KEEP_ROW}{L(language, "🏠 منوی اصلی", "🏠 Main menu")} (menu:home) — handled in handlers.ts:1428
│  │  │  │  ├─ {L(language, "🔙 بازگشت", "🔙 Back")} (menu:home) — handled in handlers.ts:1428
│  │  │  │  ├─ {fa ? «🔌 مشکل اتصال» : «🔌 Connection»} (support:subject:connection) — handled in handlers.ts:2080
│  │  │  │  ├─ {fa ? «📦 مشکل سرویس» : «📦 Service»} (support:subject:service) — handled in handlers.ts:2080
│  │  │  │  ├─ {fa ? «💳 مشکل پرداخت» : «💳 Payment»} (support:subject:payment) — handled in handlers.ts:2080
│  │  │  │  ├─ {fa ? «🛒 مشکل خرید» : «🛒 Purchase»} (support:subject:purchase) — handled in handlers.ts:2080
│  │  │  │  ├─ {fa ? «❓ سایر موارد» : «❓ Other»} (support:subject:other) — handled in handlers.ts:2080
│  │  │  │  ├─ {(fa ? "📋 درخواست‌های من" : "📋 My requests")}{(activeTickets > 0 ? ` (${new Intl.NumberFormat(fa ? "fa-IR" : "en-US").format(activeTickets)})` : "")} (menu:tickets) — handled in handlers.ts:1504
│  │  │  │  ├─ {fa ? «↩️ بازگشت» : «↩️ Back»} (menu:home) — handled in handlers.ts:1428
│  │  │  │  └─ {fa ? «🏠 منوی اصلی» : «🏠 Main menu»} (menu:home) — handled in handlers.ts:1428
│  │  │  ├─ 📦 سرویس من (menu:services) — handled in handlers.ts:1434
│  │  │  │  ├─ {first.status === "active" ? "🟢" : "🔴"} {first.isTrial ? "🆓 " : ""}{first.code} {first.flag} (service:view:<id>) — handled in handlers.ts:2217
│  │  │  │  ├─ {second.status === "active" ? "🟢" : "🔴"} {second.isTrial ? "🆓 " : ""}{second.code} {second.flag} (service:view:<id>) — handled in handlers.ts:2217
│  │  │  │  ├─ 🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1431
│  │  │  │  └─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1428
│  │  │  ├─ 🖼️ تغییر تصویر (admin:tyimg) — handled in admin.ts:3306 ↺
│  │  │  ├─ 📝 ویرایش متن (admin:tytxt) — handled in admin.ts:3320 ↺
│  │  │  ├─ ⚪ غیرفعال کردن (admin:tytg) — handled in admin.ts:3332
│  │  │  │  ├─ ⚪ تأیید غیرفعال‌سازی (admin:tytgoff) — handled in admin.ts:3346
│  │  │  │  ├─ 🖼️ تغییر تصویر (admin:tyimg) — handled in admin.ts:3306 ↺
│  │  │  │  ├─ 📝 ویرایش متن (admin:tytxt) — handled in admin.ts:3320 ↺
│  │  │  │  ├─ 👁️ پیش‌نمایش (admin:typrev) — handled in admin.ts:3325 ↺
│  │  │  │  └─ ↩️ بازگشت (admin:comms) — handled in admin.ts:3267 ↺
│  │  │  ├─ 🟢 فعال کردن (admin:tytg) — handled in admin.ts:3332 ↺
│  │  │  └─ ↩️ بازگشت (admin:comms) — handled in admin.ts:3267 ↺
│  │  ├─ ⚪ غیرفعال کردن (admin:tytg) — handled in admin.ts:3332 ↺
│  │  ├─ 🟢 فعال کردن (admin:tytg) — handled in admin.ts:3332 ↺
│  │  └─ ↩️ بازگشت (admin:comms) — handled in admin.ts:3267 ↺
│  ├─ 📢 اعلان همگانی (admin:bc) — handled in admin.ts:3268
│  │  ├─ 📢 ارسال اعلان (admin:bcnew) — handled in admin.ts:3352
│  │  │  ├─ 👤 همه کاربران (admin:bca:all) — handled in admin.ts:3358
│  │  │  ├─ 📦 دارای سرویس (admin:bca:svc) — handled in admin.ts:3358
│  │  │  └─ ⚪ بدون سرویس (admin:bca:nosvc) — handled in admin.ts:3358
│  │  ├─ 📊 گزارش ارسال (admin:bcrep) — handled in admin.ts:3389
│  │  │  └─ ↩️ بازگشت (admin:bc) — handled in admin.ts:3268 ↺
│  │  └─ ↩️ بازگشت (admin:comms) — handled in admin.ts:3267 ↺
│  ├─ 📌 عضویت اجباری (admin:fc) — handled in admin-permissions.ts:61
│  └─ ↩️ بازگشت (admin:home) — handled in admin.ts:2728
└─ ⚙️ تنظیمات (admin:set) — handled in admin-permissions.ts:61
```

## 3. User-Facing Messages (messages.ts, fa + en)

Every key of the `fa` and `en` objects in `src/lib/bot/messages.ts`, in source order. Functions are shown as `(params) → text`. **Used in** lists every function that reads the key.

### 3.1 Main menu, welcome & account

#### languageTitle
**File:** `src/lib/bot/messages.ts` (fa line 110, en line 351)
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
**File:** `src/lib/bot/messages.ts` (fa line 111, en line 352)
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
**File:** `src/lib/bot/messages.ts` (fa line 112, en line 353)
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
**File:** `src/lib/bot/messages.ts` (fa line 113, en line 354)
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
**File:** `src/lib/bot/messages.ts` (fa line 114, en line 355)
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
**File:** `src/lib/bot/messages.ts` (fa line 115, en line 356)
**Used in:** `src/lib/bot/keyboards.ts → mainKeyboard()`, `src/lib/bot/keyboards.ts → menuActionFromLabel()`, `src/lib/bot/keyboards.ts → servicesKeyboard()`, `src/lib/bot/keyboards.ts → trialSuccessKeyboard()`, `src/lib/bot/keyboards.ts → trialAlreadyUsedKeyboard()`, `src/lib/bot/keyboards.ts → trialUnavailableKeyboard()`

**Persian:**
```
🛒 خرید سرویس
```

**English:**
```
🛍️ Buy service
```

#### menuServices
**File:** `src/lib/bot/messages.ts` (fa line 116, en line 357)
**Used in:** `src/lib/bot/keyboards.ts → mainKeyboard()`, `src/lib/bot/keyboards.ts → menuActionFromLabel()`

**Persian:**
```
📦 سرویس‌های من
```

**English:**
```
📦 My services
```

#### menuWallet
**File:** `src/lib/bot/messages.ts` (fa line 117, en line 358)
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
**File:** `src/lib/bot/messages.ts` (fa line 118, en line 359)
**Used in:** `src/lib/bot/keyboards.ts → mainKeyboard()`, `src/lib/bot/keyboards.ts → menuActionFromLabel()`

**Persian:**
```
🎁 دعوت دوستان
```

**English:**
```
🎁 Invite friends
```

#### menuAccount
**File:** `src/lib/bot/messages.ts` (fa line 119, en line 360)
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
**File:** `src/lib/bot/messages.ts` (fa line 120, en line 361)
**Used in:** `src/lib/bot/keyboards.ts → mainKeyboard()`, `src/lib/bot/keyboards.ts → menuActionFromLabel()`, `src/lib/bot/keyboards.ts → trialSuccessKeyboard()`

**Persian:**
```
📱 راهنمای اتصال
```

**English:**
```
📲 Connection guide
```

#### menuSupport
**File:** `src/lib/bot/messages.ts` (fa line 121, en line 362)
**Used in:** `src/lib/bot/keyboards.ts → mainKeyboard()`, `src/lib/bot/keyboards.ts → menuActionFromLabel()`, `src/lib/bot/keyboards.ts → trialUnavailableKeyboard()`, `src/lib/bot/keyboards.ts → trialFailedKeyboard()`

**Persian:**
```
💬 پشتیبانی
```

**English:**
```
💬 Support
```

#### menuSettings
**File:** `src/lib/bot/messages.ts` (fa line 122, en line 363)
**Used in:** `src/lib/bot/keyboards.ts → accountKeyboard()`, `src/lib/bot/keyboards.ts → menuActionFromLabel()`

**Persian:**
```
⚙️ تنظیمات
```

**English:**
```
⚙️ Settings
```

#### menuTrial
**File:** `src/lib/bot/messages.ts` (fa line 123, en line 364)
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
**File:** `src/lib/bot/messages.ts` (fa line 134, en line 375)
**Used in:** `src/lib/bot/admin-ui.ts → adminNav()`, `src/lib/bot/handlers.ts → handlePurchaseCallback()`, `src/lib/bot/handlers.ts → handleRenewalCallback()`, `src/lib/bot/handlers.ts → handleAdmin()`, `src/lib/bot/handlers.ts → registerBotHandlers()`, `src/lib/bot/keyboards.ts → accountKeyboard()`, `src/lib/bot/keyboards.ts → backKeyboard()`, `src/lib/bot/keyboards.ts → serverKeyboard()`, `src/lib/bot/keyboards.ts → volumeKeyboard()`, `src/lib/bot/keyboards.ts → durationKeyboard()`, `src/lib/bot/keyboards.ts → servicesKeyboard()`, `src/lib/bot/keyboards.ts → serviceKeyboard()`, `src/lib/bot/keyboards.ts → renewalDurationKeyboard()`, `src/lib/bot/keyboards.ts → renewalReviewKeyboard()`, `src/lib/bot/keyboards.ts → walletKeyboard()`, `src/lib/bot/keyboards.ts → settingsKeyboard()`, `src/lib/bot/keyboards.ts → ticketSubjectsKeyboard()`

**Persian:**
```
↩️ بازگشت
```

**English:**
```
↩️ Back
```

#### cancel
**File:** `src/lib/bot/messages.ts` (fa line 135, en line 376)
**Used in:** `src/lib/bot/admin-management.ts → draftSections()`, `src/lib/bot/admin-management.ts → handleAdminsCallback()`, `src/lib/bot/handlers.ts → handlePurchaseCallback()`, `src/lib/bot/handlers.ts → handleRenewalCallback()`, `src/lib/bot/keyboards.ts → serverKeyboard()`, `src/lib/bot/keyboards.ts → volumeKeyboard()`, `src/lib/bot/keyboards.ts → customVolumeKeyboard()`, `src/lib/bot/keyboards.ts → durationKeyboard()`, `src/lib/bot/keyboards.ts → renewalDurationKeyboard()`, `src/lib/bot/keyboards.ts → renewalReviewKeyboard()`, `src/lib/bot/keyboards.ts → discountPromptKeyboard()`

**Persian:**
```
❌ لغو
```

**English:**
```
❌ Cancel
```

#### confirm
**File:** `src/lib/bot/messages.ts` (fa line 136, en line 377)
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
**File:** `src/lib/bot/messages.ts` (fa line 137, en line 378)
**Used in:** `src/lib/bot/handlers.ts → handleMenu()`

**Persian:**
```
👤 <b>پروفایل کاربری شما</b>
```

**English:**
```
👤 Account
```

#### accountBody
**File:** `src/lib/bot/messages.ts` (fa line 138, en line 379)
**Used in:** `src/lib/bot/handlers.ts → handleMenu()`

**Persian:**
```
(id, joined, activeServices, balance, referrals, status) → 🪪 شناسه کاربری: {escapeHtml(id)}
🗓 تاریخ عضویت: {escapeHtml(joined)}
📦 سرویس‌های فعال: {formatCount(activeServices, "fa")} عدد
💳 موجودی حساب: {escapeHtml(balance)}
👥 دعوت‌شده‌ها: {formatCount(referrals, "fa")} کاربر
🟢 وضعیت اکانت: {escapeHtml(status)}

💡 برای خرید اشتراک یا افزایش اعتبار، از کلیدهای زیر استفاده نمایید.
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
**File:** `src/lib/bot/messages.ts` (fa line 228, en line 466)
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
**File:** `src/lib/bot/messages.ts` (fa line 144, en line 384)
**Used in:** `src/lib/bot/handlers.ts → showPurchaseReview()`, `src/lib/bot/handlers.ts → startPurchase()`, `src/lib/bot/handlers.ts → handlePurchaseCallback()`, `src/lib/bot/handlers.ts → handleRenewalCallback()`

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
**File:** `src/lib/bot/messages.ts` (fa line 146, en line 385)
**Used in:** `src/lib/bot/handlers.ts → startPurchase()`, `src/lib/bot/handlers.ts → handlePurchaseCallback()`

**Persian:**
```
🌍 <b>انتخاب موقعیت</b>

سرور موردنظر خود را انتخاب کنید.

🧭 مرحله : ۱ از ۴
📍 انتخاب شما : هنوز انتخاب نشده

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
**File:** `src/lib/bot/messages.ts` (fa line 148, en line 386)
**Used in:** `src/lib/bot/handlers.ts → handlePurchaseCallback()`

**Persian:**
```
(location) → 📦 <b>انتخاب حجم</b>

حجم موردنیاز سرویس خود را انتخاب کنید.

🧭 مرحله : ۲ از ۴
🌍 موقعیت : {escapeHtml(location)}
📦 حجم : هنوز انتخاب نشده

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
**File:** `src/lib/bot/messages.ts` (fa line 150, en line 388)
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
**File:** `src/lib/bot/messages.ts` (fa line 152, en line 390)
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
**File:** `src/lib/bot/messages.ts` (fa line 154, en line 392)
**Used in:** `src/lib/bot/handlers.ts → handleCustomVolumeText()`, `src/lib/bot/handlers.ts → handlePurchaseCallback()`

**Persian:**
```
(location, volume) → 📅 <b>انتخاب مدت</b>

مدت اعتبار سرویس خود را انتخاب کنید.

🧭 مرحله : ۳ از ۴
🌍 موقعیت : {escapeHtml(location)}
📦 حجم : {escapeHtml(volume)}
📅 مدت : هنوز انتخاب نشده

⏳ توجه: زمان سرویس از لحظه اتصال و اولین استفاده محاسبه خواهد شد.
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
**File:** `src/lib/bot/messages.ts` (fa line 162, en line 400)
**Used in:** `src/lib/bot/handlers.ts → showPurchaseReview()`

**Persian:**
```
(location, volume, days, amount, balance) → 🧾 <b>سفارش شما</b>

اطلاعات سفارش را بررسی کنید.

🧭 مرحله: ۴ از ۴
🌍 موقعیت سرور: {escapeHtml(location)}
📦 حجم سرویس: {escapeHtml(volume)}
📅 مدت سرویس: {escapeHtml(days)}

💵 مبلغ نهایی: {escapeHtml(amount)}
💳 موجودی کیف پول: {escapeHtml(balance)}
✅ وضعیت: آماده پرداخت

📌 نکات مهم پیش از پرداخت:
• اگر کد تخفیف دارید، ابتدا آن را ثبت و سپس تأیید کنید.
• پس از پرداخت، سرویس بلافاصله ساخته و تحویل داده می‌شود.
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
**File:** `src/lib/bot/messages.ts` (fa line 164, en line 402)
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
**File:** `src/lib/bot/messages.ts` (fa line 166, en line 404)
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
**File:** `src/lib/bot/messages.ts` (fa line 168, en line 406)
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
**File:** `src/lib/bot/messages.ts` (fa line 170, en line 408)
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
**File:** `src/lib/bot/messages.ts` (fa line 172, en line 410)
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
**File:** `src/lib/bot/messages.ts` (fa line 174, en line 412)
**Used in:** `src/lib/bot/handlers.ts → showPurchaseReview()`

**Persian:**
```
(location, volume, days, baseAmount, discountCode, discountAmount, finalAmount, balance) → 🧾 <b>سفارش شما</b>

اطلاعات سفارش را بررسی کنید.

🧭 مرحله: ۴ از ۴
🌍 موقعیت سرور: {escapeHtml(location)}
📦 حجم سرویس: {escapeHtml(volume)}
📅 مدت سرویس: {escapeHtml(days)}

💰 مبلغ اصلی: {escapeHtml(baseAmount)}
🎟 کد تخفیف: {escapeHtml(discountCode)} ✅
🔻 میزان تخفیف: {escapeHtml(discountAmount)}
💵 مبلغ نهایی: {escapeHtml(finalAmount)}

💳 موجودی کیف پول: {escapeHtml(balance)}
✅ وضعیت: آماده پرداخت

📌 نکات مهم پیش از پرداخت:
• پس از پرداخت، سرویس بلافاصله ساخته و تحویل داده می‌شود.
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
**File:** `src/lib/bot/messages.ts` (fa line 178, en line 416)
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
**File:** `src/lib/bot/messages.ts` (fa line 192, en line 430)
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
**File:** `src/lib/bot/messages.ts` (fa line 193, en line 431)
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
**File:** `src/lib/bot/messages.ts` (fa line 194, en line 432)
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

### 3.3 My services

#### usageAlerts
**File:** `src/lib/bot/messages.ts` (fa line 98, en line 339)
**Used in:** `src/lib/bot/handlers.ts → registerBotHandlers()`, `src/lib/bot/sched-pure.ts → userAlertKeyboard()`, `src/lib/bot/sched-pure.ts → userAlertMessage()`, `src/lib/bot/sched-pure.ts → mutedMessage()`, `src/lib/bot/sched-pure.ts → unmutedText()`

**Persian:**
```
{{ title: "⏰ <b>یادآوری انقضای سرویس</b>", hi: "سلام 👋", service: "📦 سرویس", expires: "📅 انقضا", timeLeft: "⏳ زمان باقی‌مانده", remaining: "📥 حجم باقی‌مانده", used: "📈 حجم مصرف‌شده", renew: "♻️ تمدید سرویس", usage: "📊 مشاهده مصرف", off: "🔕 خاموش کردن هشدار", offToast: "هشدارها خاموش شد 🔕. از تنظیمات می‌توانید دوباره روشن کنید.", notFound: "سرویس پیدا نشد.", testToast: "این پیام آزمایشی است و دکمه‌ها غیرفعال‌اند.", V1: {sentence: "حجم سرویس شما رو به پایان است.", tip: "با تمدید زودهنگام یا خرید حجم اضافه، از قطع شدن سرویس جلوگیری کنید."}, V2: {sentence: "حجم سرویس شما به پایان رسید.", tip: "برای ادامه‌ی استفاده، سرویس را تمدید کنید یا حجم اضافه بگیرید."}, D1: {sentence: "مهلت سرویس شما رو به پایان است.", tip: "با تمدید زودهنگام، از قطع شدن سرویس جلوگیری کنید."}, D2: {sentence: "مهلت سرویس شما به پایان رسید.", tip: "برای ادامه‌ی استفاده، سرویس را تمدید کنید."}, on: "🔔 روشن کردن هشدار", mutedTitle: "🔕 <b>هشدار خاموش شد</b>", mutedBody: (code: string) => `دیگر برای سرویس ${code} هشدار حجم و انقضا ارسال نمی‌شود.`, unmuted: "🔔 هشدار دوباره روشن شد.", }}
```

**English:**
```
{{ title: "⏰ <b>Service Expiry Reminder</b>", hi: "Hi 👋", service: "📦 Service", expires: "📅 Expires", timeLeft: "⏳ Time left", remaining: "📥 Remaining", used: "📈 Used", renew: "♻️ Renew Service", usage: "📊 View Usage", off: "🔕 Turn Off Alerts", offToast: "Alerts turned off 🔕. You can turn them on in Settings.", notFound: "Service not found", testToast: "This is a test message. Its buttons are disabled.", V1: {sentence: "Your data is almost used up.", tip: "Renew early or add more data to avoid interruption."}, V2: {sentence: "Your data has run out.", tip: "Renew or add more data to continue using your service."}, D1: {sentence: "Your service is about to expire.", tip: "Renew early to avoid service interruption."}, D2: {sentence: "Your service has expired.", tip: "Renew your service to continue using it."}, on: "🔔 Turn On Alerts", mutedTitle: "🔕 <b>Alerts turned off</b>", mutedBody: (code: string) => `Data and expiry alerts for service ${code} will no longer be sent.`, unmuted: "🔔 Alerts turned on again.", }}
```

#### servicesTitle
**File:** `src/lib/bot/messages.ts` (fa line 140, en line 381)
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
**File:** `src/lib/bot/messages.ts` (fa line 141, en line 382)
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
**File:** `src/lib/bot/messages.ts` (fa line 142, en line 383)
**Used in:** `src/lib/bot/handlers.ts → renderServices()`

**Persian:**
```
هنوز سرویسی برای حساب شما ثبت نشده است.

💡 برای شروع می‌توانید اولین سرویس خود را خریداری کنید.
```

**English:**
```
No services are registered to your account yet.

💡 Buy your first service to get started.
```

#### serviceDetails
**File:** `src/lib/bot/messages.ts` (fa line 229, en line 467)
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
**File:** `src/lib/bot/messages.ts` (fa line 231, en line 469)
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
**File:** `src/lib/bot/messages.ts` (fa line 233, en line 471)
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
**File:** `src/lib/bot/messages.ts` (fa line 156, en line 394)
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
**File:** `src/lib/bot/messages.ts` (fa line 158, en line 396)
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
**File:** `src/lib/bot/messages.ts` (fa line 160, en line 398)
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
**File:** `src/lib/bot/messages.ts` (fa line 176, en line 414)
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
**File:** `src/lib/bot/messages.ts` (fa line 196, en line 434)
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
**File:** `src/lib/bot/messages.ts` (fa line 204, en line 442)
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
**File:** `src/lib/bot/messages.ts` (fa line 205, en line 443)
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
**File:** `src/lib/bot/messages.ts` (fa line 206, en line 444)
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
**File:** `src/lib/bot/messages.ts` (fa line 207, en line 445)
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
**File:** `src/lib/bot/messages.ts` (fa line 208, en line 446)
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
**File:** `src/lib/bot/messages.ts` (fa line 209, en line 447)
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
**File:** `src/lib/bot/messages.ts` (fa line 210, en line 448)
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
**File:** `src/lib/bot/messages.ts` (fa line 215, en line 453)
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
**File:** `src/lib/bot/messages.ts` (fa line 216, en line 454)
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
**File:** `src/lib/bot/messages.ts` (fa line 218, en line 456)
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
**File:** `src/lib/bot/messages.ts` (fa line 219, en line 457)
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
**File:** `src/lib/bot/messages.ts` (fa line 221, en line 459)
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
**File:** `src/lib/bot/messages.ts` (fa line 198, en line 436)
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
**File:** `src/lib/bot/messages.ts` (fa line 199, en line 437)
**Used in:** `src/lib/bot/handlers.ts → renderWallet()`

**Persian:**
```
(balance, deposits, purchases, transactions) → موجودی و تراکنش‌های حساب شما.

💰 موجودی فعلی : {balance}
📥 مجموع واریزها : {deposits}
📤 مجموع پرداخت سرویس‌ها : {purchases}
🧾 تعداد تراکنش‌ها : {transactions}

💡 برای افزایش موجودی، ابتدا باید درگاه پرداخت فعال شود.
```

**English:**
```
(balance, deposits, purchases, transactions) → Manage your balance and transaction history.

💰 Current balance: {balance}
📥 Total deposits: {deposits}
📤 Total service payments: {purchases}
🧾 Transactions: {transactions}
```

#### transactionsTitle
**File:** `src/lib/bot/messages.ts` (fa line 201, en line 439)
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
**File:** `src/lib/bot/messages.ts` (fa line 202, en line 440)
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
**File:** `src/lib/bot/messages.ts` (fa line 223, en line 461)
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
**File:** `src/lib/bot/messages.ts` (fa line 224, en line 462)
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
**File:** `src/lib/bot/messages.ts` (fa line 226, en line 464)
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
**File:** `src/lib/bot/messages.ts` (fa line 227, en line 465)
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
**File:** `src/lib/bot/messages.ts` (fa line 179, en line 417)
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
**File:** `src/lib/bot/messages.ts` (fa line 180, en line 418)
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
**File:** `src/lib/bot/messages.ts` (fa line 182, en line 420)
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
**File:** `src/lib/bot/messages.ts` (fa line 183, en line 421)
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
**File:** `src/lib/bot/messages.ts` (fa line 184, en line 422)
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
**File:** `src/lib/bot/messages.ts` (fa line 185, en line 423)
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
**File:** `src/lib/bot/messages.ts` (fa line 186, en line 424)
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
**File:** `src/lib/bot/messages.ts` (fa line 187, en line 425)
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
**File:** `src/lib/bot/messages.ts` (fa line 188, en line 426)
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
**File:** `src/lib/bot/messages.ts` (fa line 189, en line 427)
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
**File:** `src/lib/bot/messages.ts` (fa line 191, en line 429)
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
**File:** `src/lib/bot/messages.ts` (fa line 212, en line 450)
**Used in:** `src/lib/bot/handlers.ts → handleMenu()`

**Persian:**
```
🌐 <b>راهنمای اتصال به سرویس</b>
```

**English:**
```
📚 Connection guide
```

#### guideBody
**File:** `src/lib/bot/messages.ts` (fa line 213, en line 451)
**Used in:** `src/lib/bot/handlers.ts → handleMenu()`

**Persian:**
```
برای راه‌اندازی و اتصال، ۳ گام زیر را دنبال کنید:

📲 ۱. نرم‌افزار سازگار با کانفیگ خود را نصب کنید.
🔑 ۲. لینک کانفیگ یا بارکد اختصاصی را وارد برنامه نمایید.
⚡️ ۳. دکمه اتصال را روشن کرده و متصل شوید.

💡 نکته: کانفیگ بلافاصله پس از فعال‌سازی نهایی در دسترس خواهد بود.
```

**English:**
```
To connect:

📱 Install a client compatible with your configuration.
🔐 Import the configuration or QR code issued by ApexNet.
🟢 Enable the connection in the client.

💡 A configuration is available only after a service has actually been provisioned.
```

### 3.11 Errors, edge cases & other messages

#### trialIntro
**File:** `src/lib/bot/messages.ts` (fa line 124, en line 365)
**Used in:** `src/lib/bot/handlers.ts → showTrialIntro()`

**Persian:**
```
(volume, duration, location) → 🧪 <b>تست رایگان</b>

پیش از خرید، سرویس ما را به‌صورت رایگان امتحان کنید.

📦 حجم تست : {escapeHtml(volume || "—")}
📅 مدت اعتبار : {escapeHtml(duration || "—")}
🌍 موقعیت سرور : {escapeHtml(location || "—")}

💡 این تست فقط یک‌بار برای هر کاربر قابل استفاده است.
```

**English:**
```
(volume, duration, location) → 🆓 ApexNet free trial

Try our service for free before you buy.

📦 Trial volume : {escapeHtml(volume)}
📅 Valid for : {escapeHtml(duration)}
🌍 Server location : {escapeHtml(location)}

💡 This trial can only be used once per user.
```

#### trialProvisioning
**File:** `src/lib/bot/messages.ts` (fa line 126, en line 367)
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

#### nextStepAfterTrial
**File:** `src/lib/bot/messages.ts` (fa line 127, en line 368)
**Used in:** `src/lib/bot/handlers.ts → claimTrial()`

**Persian:**
```
🎁 گام بعدی

امیدواریم از تست رایگان ApexNet راضی بوده باشید ❤️

⚡ اگر سرعت و کیفیت اتصال مناسب بوده، همین حالا یک سرویس کامل تهیه کنید و از اتصال پایدارتر و امکانات بیشتر لذت ببرید.

💬 برای هر سوالی پیش از خرید، ما در کنارتان هستیم 🤝
```

**English:**
```
🎁 Next step

We hope you enjoyed your ApexNet free trial ❤️

⚡ If the speed and connection quality worked for you, get a full service now and enjoy a more stable connection with more features.

💬 If you have any questions before buying, we're here to help 🤝
```

#### trialSucceeded
**File:** `src/lib/bot/messages.ts` (fa line 128, en line 369)
**Used in:** `src/lib/bot/handlers.ts → claimTrial()`

**Persian:**
```
(code, volume, duration, location, link) → 🎉 <b>تست رایگان شما فعال شد</b>

سرویس آزمایشی شما آماده‌ی استفاده است 🌹

📦 کد سرویس : <code>{escapeHtml(code || "—")}</code>
📊 حجم : {escapeHtml(volume || "—")}
📅 مدت : {escapeHtml(duration || "—")}
🌍 موقعیت : {escapeHtml(location || "—")}

🔗 <b>لینک اشتراک</b>
<code>{escapeHtml(link || "—")}</code>

💡 لینک را کپی کنید و در برنامه وارد کنید. اگر راضی بودید، سرویس اصلی بخرید.
```

**English:**
```
(code, volume, duration, location, link) → 🎉 Your free trial is active

You can experience ApexNet's speed and quality right now.

📦 Service code : <code>{escapeHtml(code || "—")}</code>
📦 Volume : {escapeHtml(volume)}
📅 Duration : {escapeHtml(duration)}
🌍 Server location : {escapeHtml(location)}

🔗 <b>Subscription link</b>
<code>{escapeHtml(link || "—")}</code>

💡 If you like it, get a full plan from «🛍️ Buy service».
```

#### trialDisabled
**File:** `src/lib/bot/messages.ts` (fa line 131, en line 372)
**Used in:** `src/lib/bot/handlers.ts → showTrialIntro()`, `src/lib/bot/handlers.ts → claimTrial()`

**Persian:**
```
⚠️ <b>تست رایگان در دسترس نیست</b>

در حال حاضر امکان دریافت تست رایگان وجود ندارد.

💡 می‌توانید مستقیم سرویس بخرید یا از پشتیبانی بپرسید.
```

**English:**
```
⚠️ The free trial is currently disabled

💡 Please buy a service directly or check back later.
```

#### noTickets
**File:** `src/lib/bot/messages.ts` (fa line 222, en line 460)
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
**File:** `src/lib/bot/messages.ts` (fa line 234, en line 472)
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
**File:** `src/lib/bot/messages.ts` (fa line 235, en line 473)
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
**File:** `src/lib/bot/messages.ts` (fa line 237, en line 475)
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
**File:** `src/lib/bot/messages.ts` (fa line 241, en line 478)
**Used in:** `src/lib/bot/handlers.ts → handlePurchaseCallback()`, `src/lib/bot/handlers.ts → handleRenewalCallback()`

**Persian:**
```
❌ سفارش لغو شد و وضعیت موقت آن پاک شد.
```

**English:**
```
❌ Order cancelled and temporary data cleared.
```

#### unsupported
**File:** `src/lib/bot/messages.ts` (fa line 242, en line 479)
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
[L107] ⚠️ لینک اشتراک این سرویس ثبت نشده است. لطفاً با پشتیبانی تماس بگیرید.
[L108] ⚠️ This service has no stored subscription link. Please contact support.
[L112] <b>{fa ? "🔗 لینک اشتراک سرویس" : "🔗 Subscription link"}</b>
[L114] <code>{escapeHtml(link)}</code>
[L116] 💡 برای کپی، روی لینک بزنید و در برنامه به‌عنوان Subscription‏ اضافه کنید.
[L116] 💡 Tap to copy and add it as a Subscription in your app.
```

#### serviceStatus()
**File:** `src/lib/bot/handlers.ts`

```
[L176] فعال
[L177] در انتظار
[L178] در حال ایجاد
[L179] ناموفق
[L180] لغوشده
[L181] منقضی
[L182] باز
[L183] در حال بررسی
[L183] In progress
[L184] در انتظار پاسخ شما
[L184] Waiting for you
[L185] رسیدگی‌شده
[L186] بسته
```

#### transactionType()
**File:** `src/lib/bot/handlers.ts`

```
[L193] افزایش موجودی
[L194] خرید سرویس
[L194] Service purchase
[L195] تمدید سرویس
[L195] Service renewal
[L196] بازگشت وجه
[L197] اصلاح موجودی
[L197] Balance adjustment
[L198] پاداش دعوت
[L198] Referral reward
```

#### TERMS_TEXT()
**File:** `src/lib/bot/handlers.ts`

```
[L205] <b>{RLM}📜 قوانین و مقررات ApexNet</b>
[L207] {RLM}سلام 👋 به ApexNet خوش آمدید.
[L209] {RLM}لطفاً پیش از شروع، موارد زیر را مطالعه کنید:
[L211] {RLM}۱. مسئولیت نحوه استفاده از سرویس بر عهده کاربر است.
[L213] {RLM}۲. استفاده هم‌زمان بیش از حد مجاز، باعث مسدود شدن خودکار سرویس می‌شود.
[L215] {RLM}۳. بازگشت وجه تا ۲۴ ساعت پس از خرید و فقط در صورت وجود مشکل فنی قابل بررسی است.
[L217] {RLM}💡 با ادامه، تأیید می‌کنید که قوانین را مطالعه کرده و پذیرفته‌اید.
```

#### sendWithoutBottomKeyboard()
**File:** `src/lib/bot/handlers.ts`

```
[L223] {RLM}⏳
```

#### sendTerms()
**File:** `src/lib/bot/handlers.ts`

```
[L236] ✅ قوانین را می‌پذیرم
```

**Buttons:**
```
[ ✅ قوانین را می‌پذیرم ] → terms:accept
```

#### home()
**File:** `src/lib/bot/handlers.ts`

```
[L277] فعال
[L277] مسدود
[L279] <b>{t.welcomeTitle}</b>

{t.welcomeBody}


[L280] 👤 {user.language === "fa" ? "شناسه کاربری" : "User ID"} : <code>{escapeHtml(user.telegramId)}</code>

[L281] 💰 {user.language === "fa" ? "موجودی حساب" : "Wallet balance"} : {formatToman(user.balanceToman, user.language)}

[L282] 📦 {user.language === "fa" ? "سرویس فعال" : "Active services"} : <code>{formatCount(activeCount, languageOf(user.language))}</code>

[L283] 🟢 {user.language === "fa" ? "وضعیت حساب" : "Account status"} : {status}


```

#### renderServices()
**File:** `src/lib/bot/handlers.ts`

```
[L308] {t.servicesTitle}

{t.servicesBody()}
[L309] {t.servicesTitle}

{t.noServices}
```

#### showServiceDetails()
**File:** `src/lib/bot/handlers.ts`

```
[L350] قابل دریافت نیست
[L351] قابل دریافت نیست
[L352] 📈 میزان مصرف:
░░░░░░░░░░ نامشخص
[L352] 📈 Usage:
░░░░░░░░░░ Unavailable
[L359] {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(daysLeft)} {language === "fa" ? "روز" : "days"}
[L367] {owned.server.location} {owned.server.flag}
```

#### renderWallet()
**File:** `src/lib/bot/handlers.ts`

```
[L391] {messages[language].walletTitle}

{messages[language].walletBody(
      formatToman(user.balanceToman, language),
      formatToman(summary.deposits, language),
      formatToman(summary.purchases, language),
      summary.transactionCount,
    )}
```

#### supportSubject()
**File:** `src/lib/bot/handlers.ts`

```
[L403] مشکل اتصال
[L403] Connection issue
[L404] مشکل سرویس
[L404] Service issue
[L405] مشکل پرداخت
[L405] Payment issue
[L406] مشکل خرید
[L406] Purchase issue
[L407] سایر موارد
```

#### discountLabel()
**File:** `src/lib/bot/handlers.ts`

```
[L440] {formatCount(v.discountCode.discountValue, language)}{language === "fa" ? "٪" : "%"}
```

#### showPurchaseReview()
**File:** `src/lib/bot/handlers.ts`

```
[L482] {language === "fa" ? server.name : server.location} {server.flag}
[L484] {formatCount(draft.durationDays, language)} {language === "fa" ? "روز" : "days"}
[L493] {formatToman(discount.discountAmountToman, language)} ({discountLabel(discount, language)})
```

#### showRenewalReview()
**File:** `src/lib/bot/handlers.ts`

```
[L524] {owned.server.location} {owned.server.flag}
[L526] {draft.durationDays} {language === "fa" ? "روز" : "days"}
```

#### handleCustomVolumeText()
**File:** `src/lib/bot/handlers.ts`

```
[L618] {server.location} {server.flag}
```

#### showTrialIntro()
**File:** `src/lib/bot/handlers.ts`

```
[L664] {formatCount(settings.durationDays, language)} {language === "fa" ? "روز" : "day(s)"}
[L665] {server.location} {server.flag}
```

#### claimTrial()
**File:** `src/lib/bot/handlers.ts`

```
[L730] {formatCount(reservation.durationDays, language)} {language === "fa" ? "روز" : "day(s)"}
[L731] {reservation.server.location} {reservation.server.flag}
```

#### handlePurchaseCallback()
**File:** `src/lib/bot/handlers.ts`

```
[L792] {server.location} {server.flag}
[L803] {server.location} {server.flag}
[L848] {server.location} {server.flag}
[L862] {server.location} {server.flag}
[L890] {server.location} {server.flag}
[L904] {server.location} {server.flag}
[L940] {server.location} {server.flag}
[L1007] ➕ افزایش موجودی
[L1007] ➕ Add funds
[L1067] {server.location} {server.flag}
[L1069] {formatCount(reservation.durationDays, language)} {language === "fa" ? "روز" : "days"}
[L1076] {server.location} {server.flag}
[L1078] {formatCount(reservation.durationDays, language)} {language === "fa" ? "روز" : "days"}
[L1091] purchase-payment:{draft.idempotencyKey}
[L1143] {error.message}{(error as { detail?: string }).detail ? ` | ${(error as { detail?: string }).detail}` : ""}
[L1147] purchase-payment:{draft.idempotencyKey}
[L1156] ⚠️ ساخت سرویس ناموفق بود و بازگشت وجه نیاز به بررسی دارد. پشتیبانی را از منوی اصلی انتخاب کنید.
[L1157] ⚠️ Service creation failed and the refund needs review. Contact support from the main menu.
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
[L1167] {renewal.server.location} {renewal.server.flag}
[L1168] {renewal.durationDays} {language === "fa" ? "روز" : "days"}
```

#### handleRenewalCallback()
**File:** `src/lib/bot/handlers.ts`

```
[L1219] {owned.server.location} {owned.server.flag}
[L1289] ⚠️ سرویس در پنل واقعی پیدا نشد؛ وجهی کسر نشد. برای بررسی با پشتیبانی تماس بگیرید.
[L1290] ⚠️ The service was not found in the live panel. No funds were charged. Contact support.
[L1312] ➕ افزایش موجودی
[L1312] ➕ Add funds
[L1392] ⚠️ تمدید در پنل انجام نشد؛ مبلغ رزروشده به کیف پول بازگشت.
[L1393] ⚠️ The panel did not renew the service. The reserved amount was refunded.
[L1411] ⚠️ نتیجه تمدید از پنل قابل‌تأیید نیست. برای جلوگیری از کسر یا بازگشت اشتباه وجه، مبلغ رزروشده تا بررسی دستی دست‌نخورده می‌ماند. شناسه سرویس را برای پشتیبانی ارسال کنید.
[L1412] ⚠️ The panel result could not be verified. The reserved amount is held for manual review to avoid an incorrect charge or refund. Contact support with the service ID.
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
[L1454] {t.accountTitle}

{t.accountBody(
          user.telegramId,
          formatDate(user.createdAt, language),
          activeCount,
          formatToman(user.balanceToman, language),
          referrals,
          serviceStatus(user.status, language),
        )}
[L1470] https://t.me/{me.username}?start=ref_{user.referralCode}
[L1479] {t.referralTitle}

{t.referralBody(count, link, (await getReferralSettings()).enabled)}
[L1485] {t.guideTitle}

{t.guideBody}
[L1514] فارسی
[L1517] {t.settingsTitle}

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
[L1552] {messages[language].adminTitle}

{messages[language].adminBody(
        stats.users,
        stats.services,
        stats.openTickets,
        stats.servers,
      )}
[L1569] فعال
[L1570] غیرفعال
[L1573] {server.flag} {server.name} · {status}
[L1580] 🔴 غیرفعال‌سازی
[L1580] 🔴 Disable
[L1581] 🟢 فعال‌سازی
[L1581] 🟢 Enable
[L1584] 🗑 حذف
[L1584] 🗑 Delete
[L1589] ➕ راهنمای افزودن سرور
[L1589] ➕ Add server instructions
[L1596] {server.flag} {server.name}
📍 {server.location}
💰 {formatToman(server.pricePerGbDayToman, language)} / {fa ? "گیگابایت در روز" : "GB per day"}
🩺 {server.healthStatus}
[L1600] هنوز سروری ثبت نشده است.
[L1601] No server has been configured yet.
[L1603] برای افزودن سرور، مقدار APEXNET_SERVERS_JSON را از بخش Secrets تنظیم کنید. رمز پنل پس از ورود به پایگاه داده به‌صورت رمزگذاری‌شده ذخیره می‌شود.
[L1604] To add servers, set APEXNET_SERVERS_JSON in Secrets. Panel passwords are encrypted before database storage.
[L1607] {messages[language].adminTitle}

🌍 سرورها

{lines}

🔐 {setupNote}
[L1615] ➕ افزودن سرور

تنظیم APEXNET_SERVERS_JSON را در Secrets وارد کنید. نمونه‌ی ساختار بدون اطلاعات واقعی در فایل .env.example آمده است.

⚠️ نشانی پنل باید HTTPS باشد و شناسه‌ی Inbound و قیمت واقعی وارد شود.
[L1616] ➕ Add a server

Set APEXNET_SERVERS_JSON in Secrets. A placeholder structure is documented in .env.example.

⚠️ Use an HTTPS panel URL and the real inbound ID and price.
[L1626] ✅ {ticket.subject} · {ticket.publicId}
[L1633] 🎫 {language === "fa" ? "درخواست‌های باز" : "Open support requests"}

{tickets
          .map(
            (ticket) =>
              `🎫 ${ticket.subject}\n🟢 ${serviceStatus(ticket.status, language)}\n📅 ${formatDate(ticket.createdAt, language)}\n🆔 ${ticket.publicId}`,
          )
          .join("\n\n")}
[L1639] 🎫 {language === "fa" ? "درخواست‌های باز" : "Open support requests"}

{language === "fa" ? "درخواست بازی وجود ندارد." : "There are no open requests."}
[L1657] ✅ {language === "fa" ? "اتصال واقعی به پنل و Inbound برقرار شد." : "The panel and inbound responded successfully."}
[L1658] ⚠️ {language === "fa" ? "Inbound تنظیم‌شده در پاسخ پنل پیدا نشد." : "The configured inbound was not found in the panel response."}
[L1669] ⚠️ {language === "fa" ? "اتصال به پنل ناموفق بود. تنظیمات و دسترسی شبکه را بررسی کنید." : "The panel connection failed. Check the URL, credentials, and network access."}
[L1684] ⚠️ برای فعال‌سازی، ابتدا اتصال واقعی سرور را با گزینه‌ی آزمون بررسی کنید.
[L1685] ⚠️ Run a successful connection test before enabling this server.
[L1693] ✅ {server.name} · {enable ? (language === "fa" ? "فعال شد" : "enabled") : (language === "fa" ? "غیرفعال شد" : "disabled")}
[L1705] ✅ {language === "fa" ? "سرور حذف شد." : "Server deleted."}
[L1706] ⚠️ {language === "fa" ? "این سرور سرویس ثبت‌شده دارد و قابل حذف نیست." : "This server has recorded services and cannot be deleted."}
[L1718] ✅ {language === "fa" ? "درخواست رسیدگی‌شده علامت خورد." : "Support request marked as resolved."}
```

**Buttons:**
```
[ {server.flag} {server.name} · {status} ] → admin:test:{server.id}
[ {fa ? «🗑 حذف» : «🗑 Delete»} ] → admin:delete:{server.id}
[ {server.enabled ? «{(fa ? "🔴 غیرفعال‌سازی" : "🔴 Disable")}» : «{(fa ? "🟢 فعال‌سازی" : "🟢 Enable")}»} ] → admin:toggle:{server.id}:{!server.enabled}
[ ↩️ بازگشت / ↩️ Back ] → admin:dashboard
[ {fa ? «➕ راهنمای افزودن سرور» : «➕ Add server instructions»} ] → admin:add
[ ✅ {ticket.subject} · {ticket.publicId} ] → admin:ticket:resolve:{ticket.id}
[ ↩️ بازگشت / ↩️ Back ] → admin:dashboard
```

#### membershipPassed()
**File:** `src/lib/bot/handlers.ts`

```
[L1730] 🏠 منوی اصلی
[L1730] 🏠 Main menu
```

#### registerBotHandlers()
**File:** `src/lib/bot/handlers.ts`

```
[L1778] ⚠️ باز کردن پنل مدیریت با خطا مواجه شد. دوباره تلاش کنید.
[L1791] برای شروع /start را بفرستید.
[L1794] ⛔ حساب شما مسدود شده است. برای پیگیری با پشتیبانی تماس بگیرید.
[L1798] ⚠️ برای استفاده از ربات، ابتدا باید قوانین را بپذیرید.
[L1807] command_{name}
[L1817] Your Telegram ID: {ctx.from.id}
[L1818] 🆔 شناسه تلگرام شما : {ctx.from.id}
[L1854] ⚠️ عملیات با خطا مواجه شد. دوباره تلاش کنید.
[L1875] ⛔ حساب شما مسدود شده است. برای پیگیری با پشتیبانی تماس بگیرید.
[L1879] ⚠️ برای استفاده از ربات، ابتدا باید قوانین را بپذیرید.
[L1902] ⚠️ عملیات با خطا مواجه شد. دوباره تلاش کنید.
[L1969] برای شروع از /start استفاده کنید.
[L1970] Use /start to open ApexNet.
[L2069] ⚠️ برای استفاده از ربات، ابتدا باید قوانین را بپذیرید.
[L2075] ⛔ حساب شما مسدود شده است. برای پیگیری با پشتیبانی تماس بگیرید.
[L2125] {sign}{formatToman(Math.abs(transaction.amountToman), language)}
[L2131] هنوز تراکنشی ثبت نشده است.
[L2132] No transactions have been recorded yet.
[L2135] {messages[language].transactionsTitle}

{body}
[L2178] {messages[language].settingsTitle}

{messages[language].settingsBody(
              language === "fa" ? "فارسی" : "English",
              refreshed.serviceNotifications ? on : off,
              refreshed.paymentNotifications ? on : off,
              refreshed.expiryNotifications ? on : off,
            )}
[L2213] service:{alertAction[1] === "rn" ? "renew" : "usage"}:{id}
[L2256] {owned.server.location} {owned.server.flag}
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
[L19] <b>📱 QR‏ اشتراک سرویس</b>
[L21] این کد شامل همان کانفیگ سرویس شماست؛ فقط کافی است آن را اسکن کنید.
[L23] 🎯 برنامه VPN‏ خود را باز کنید
[L24] ➕ گزینه «افزودن با QR‏» یا «Scan‏» را انتخاب کنید
[L25] 📸 دوربین را روی تصویر بگیرید
[L27] 💡 سرویس به‌صورت خودکار و بدون نیاز به کپی لینک اضافه می‌شود.
[L30] <b>📱 Subscription QR</b>
[L32] This code contains your service config — just scan it.
[L34] 🎯 Open your VPN app
[L35] ➕ Choose “Add via QR” or “Scan”
[L36] 📸 Point the camera at the image
[L38] 💡 The service is added automatically, no link copying needed.
```

#### money()
**File:** `src/lib/bot/admin.ts`

```
[L72] {fa(v)} تومان
```

#### gbOf()
**File:** `src/lib/bot/admin.ts`

```
[L73] {FA_DEC.format(bytes / 1024 ** 3)} GB
```

#### serviceBytes()
**File:** `src/lib/bot/admin.ts`

```
[L77] {SERVICE_VOLUME.format(bytes / 1024 ** 3)} گیگابایت
[L78] {SERVICE_VOLUME.format(bytes / 1024 ** 2)} مگابایت
```

#### serviceVolume()
**File:** `src/lib/bot/admin.ts`

```
[L79] {SERVICE_VOLUME.format(s.volumeGb)} گیگابایت
```

#### code()
**File:** `src/lib/bot/admin.ts`

```
[L81] <code>{esc(s)}</code>
```

#### ms()
**File:** `src/lib/bot/admin.ts`

```
[L82] {fa(v)}ms
```

#### when()
**File:** `src/lib/bot/admin.ts`

```
[L90] ‏{JDATE.format(d)} - {JTIME.format(d)}
```

#### shortWhen()
**File:** `src/lib/bot/admin.ts`

```
[L92] ‏{JSHORT.format(d)} - {JTIME.format(d)}
```

#### BACK()
**File:** `src/lib/bot/admin.ts`

```
[L96] ↩️ بازگشت
```

#### CANCEL()
**File:** `src/lib/bot/admin.ts`

```
[L97] ❌ انصراف
```

**Buttons:**
```
[ ❌ انصراف ] → admin:cancel
```

#### HOME()
**File:** `src/lib/bot/admin.ts`

```
[L98] 🏠 منوی اصلی
```

**Buttons:**
```
[ 🏠 منوی اصلی ] → admin:home
```

#### REFRESH()
**File:** `src/lib/bot/admin.ts`

```
[L99] 🔄 بروزرسانی
```

#### RETRY()
**File:** `src/lib/bot/admin.ts`

```
[L100] 🔄 تلاش مجدد
```

#### M()
**File:** `src/lib/bot/admin.ts`

```
[L134] <b>{markTitle(inner)}</b>
```

#### R()
**File:** `src/lib/bot/admin.ts`

```
[L143] {emoji} {label}: {typeof value === "number" ? fa(value) : value}
```

#### tip()
**File:** `src/lib/bot/admin.ts`

```
[L144] 💡 {t}
```

#### warn()
**File:** `src/lib/bot/admin.ts`

```
[L145] ⚠️ {t}
```

#### ACCESS_DENIED()
**File:** `src/lib/bot/admin.ts`

```
[L147] ❌ دسترسی مجاز نیست
[L147] شما اجازه دسترسی به این بخش را ندارید.
[L147] این بخش فقط برای مدیر سیستم در دسترس است.
```

#### pagerRow()
**File:** `src/lib/bot/admin.ts`

```
[L169] ◀️ قبلی
[L169] {base}:{page - 1}
[L170] بعدی ▶️
[L170] {base}:{page + 1}
```

#### countRows()
**File:** `src/lib/bot/admin.ts`

```
[L174] 🔢
[L174] تعداد کل
[L174] 📄
[L174] صفحه
[L174] {fa(page + 1)} از {fa(pages(total, size))}
```

#### MAIN()
**File:** `src/lib/bot/admin.ts`

```
[L181] 🔍 جست‌وجو
[L181] 👤 کاربران
[L182] 📦 سرویس‌ها
[L182] 🛒 سفارش‌ها
[L183] 💰 مالی
[L183] 🖥 سرورها
[L184] 💬 پشتیبانی
[L184] 🎯 تشویقی
[L185] 📣 اطلاع‌رسانی
[L185] ⚙️ تنظیمات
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
[L188] 🚪 خروج از پنل
```

**Buttons:**
```
[ 🚪 خروج از پنل ] → admin:logout
```

#### RELOCATED_LABELS()
**File:** `src/lib/bot/admin.ts`

```
[L207] 🎟 تخفیف‌ها
[L207] 🧪 تست رایگان
[L207] 🎁 دعوت‌ها
[L208] 🎉 پیام تشکر بعد از خرید
[L208] 📢 اعلان‌ها
[L208] 📌 عضویت اجباری
[L209] 👥 مدیران
[L210] 🔍 جستجو
[L210] 📈 بازاریابی و رشد
[L210] 💬 ارتباط با کاربران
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
[L329] {u.firstName}{u.lastName ? " " + u.lastName : ""}
```

#### names()
**File:** `src/lib/bot/admin.ts`

```
[L346] {r.first_name}{r.last_name ? " " + r.last_name : ""}
```

#### SVC()
**File:** `src/lib/bot/admin.ts`

```
[L350] 🟢
[L350] فعال
[L350] ⚪
[L350] منقضی
[L350] 🟡
[L350] در حال پردازش
[L351] 🟡
[L351] منتظر
[L351] 🔴
[L351] ناموفق
[L351] ⚪
[L351] متوقف
```

#### svcE()
**File:** `src/lib/bot/admin.ts`

```
[L353] ⚪
```

#### TK()
**File:** `src/lib/bot/admin.ts`

```
[L356] 🟢
[L356] باز
[L356] 🟡
[L356] در حال بررسی
[L356] 🟡
[L356] منتظر کاربر
[L356] 🟢
[L356] حل‌شده
[L356] ⚪
[L356] بسته
```

#### PRIO()
**File:** `src/lib/bot/admin.ts`

```
[L358] کم
[L358] عادی
[L358] زیاد
[L358] فوری
```

#### TXT()
**File:** `src/lib/bot/admin.ts`

```
[L360] واریز
[L360] خرید سرویس
[L360] تمدید سرویس
[L360] بازگشت وجه
[L360] اصلاح مدیر
[L360] پاداش دعوت
```

#### PAY()
**File:** `src/lib/bot/admin.ts`

```
[L363] 🟡
[L363] در انتظار
[L363] 🟢
[L363] پرداخت‌شده
[L363] 🔴
[L363] ناموفق
[L363] ⚪
[L363] منقضی
[L363] ⚪
[L363] بازگشتی
```

#### srvState()
**File:** `src/lib/bot/admin.ts`

```
[L366] ⚪
[L366] بررسی نشده
[L366] 🔴
[L366] قطع
[L367] 🟢
[L367] متصل
[L367] 🕐
[L367] بررسی نشده
[L367] 🔴
[L367] قطع
```

#### consoleText()
**File:** `src/lib/bot/admin.ts`

```
[L407] <b>⚙️ {RLM}کنسول مدیریت ApexNet</b>
[L409] {RLM}خلاصه‌ی وضعیت زنده‌ی سامانه.
[L411] {RLM}🌐 سرورها: {fa(s[0])} فعال از {fa(s[5])} ({fa(s[1])} خطای اتصال)
[L412] {RLM}👤 کاربران فعال: {fa(s[2])} عضو
[L413] {RLM}🧾 سفارش‌های در صف: {fa(s[3])}
[L414] {RLM}💰 فروش امروز: {fa(s[4])} تومان
[L415] {RLM}📈 روند ۷ روز اخیر: {weekTrend}
[L417] {RLM}{s[1] === 0 ? "🟢 وضعیت کلی: کاملاً پایدار" : "🟠 وضعیت کلی: نیازمند بررسی"}
[L419] {RLM}💡 برای مدیریت، از دکمه‌های پایین صفحه استفاده کنید.
[L421] <b>⚙️ {RLM}کنسول مدیریت ApexNet</b>

{RLM}خلاصه‌ی وضعیت زنده‌ی سامانه.

{RLM}📊 دریافت آمار زنده سامانه با خطا مواجه شد. چند لحظه بعد دوباره تلاش کنید.
```

#### usersHome()
**File:** `src/lib/bot/admin.ts`

```
[L453] 👤 مدیریت کاربران
[L453] جستجو، بررسی و مدیریت کاربران ربات.
[L454] 👤
[L454] کل کاربران
[L454] 🟢
[L454] فعال
[L454] ⚪
[L454] مسدود
[L454] 🆕
[L454] جدید ۷ روز اخیر
[L455] هنوز کاربری در سیستم ثبت نشده است.
[L455] {fa(blocked)} کاربر مسدود وجود دارد.
[L455] هیچ کاربر مسدودی وجود ندارد.
[L456] 🔎 جستجوی کاربر
[L456] 🟢 کاربران فعال
[L456] ⚪ کاربران مسدود
[L456] 🆕 کاربران جدید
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
[L459] 🔎 جستجوی کاربر
[L459] یکی از مشخصات زیر را ارسال کنید.
[L460] 🆔
[L460] شناسه تلگرام
[L460] 🆔
[L460] شناسه داخلی
[L460] 👤
[L460] نام کاربری
[L460] @username
[L460] 👤
[L460] نام یا نام خانوادگی
[L460] علی
[L461] ارقام فارسی هم پذیرفته می‌شوند.
```

#### WALLET_SEARCH()
**File:** `src/lib/bot/admin.ts`

```
[L462] 👛 کیف پول کاربر
[L462] کاربر مورد نظر را جستجو کنید.
[L463] 🆔
[L463] شناسه تلگرام
[L463] 👤
[L463] نام کاربری
[L463] @username
[L464] پس از جستجو وارد صفحه کیف پول کاربر می‌شوید.
```

#### usersList()
**File:** `src/lib/bot/admin.ts`

```
[L474] 🟢 کاربران فعال
[L474] ⚪ کاربران مسدود
[L474] 🆕 کاربران جدید
[L475] {u.firstName}{u.lastName ? " " + u.lastName : ""}
[L476] فهرست کاربران بر اساس فیلتر انتخابی.
[L477] برای مشاهده پروفایل روی نام کاربر بزنید.
[L477] کاربری در این بخش وجود ندارد.
```

**Buttons:**
```
[ {userItemLabel(`${u.firstName}${u.lastName ? " " + u.lastName : ""}`)} ] → admin:u:{u.id}
```

#### userDetail()
**File:** `src/lib/bot/admin.ts`

```
[L489] 👤 پروفایل کاربر
[L489] اطلاعات و وضعیت حساب کاربر.
[L490] 🆔
[L490] شناسه تلگرام
[L490] 👤
[L490] نام کاربری
[L490] ندارد
[L490] 👤
[L490] نام
[L491] 📅
[L491] عضویت
[L491] ⚪
[L491] 🟢
[L491] وضعیت
[L491] مسدود
[L491] فعال
[L492] 📦
[L492] سرویس‌ها
[L492] {fa(active)} فعال از {fa(total)}
[L492] 👛
[L492] موجودی کیف پول
[L492] 🎁
[L492] دعوت موفق
[L493] این کاربر مسدود است.
[L493] این کاربر هنوز سرویسی خریداری نکرده است.
[L493] این کاربر سرویس فعالی ندارد.
[L493] این کاربر سرویس فعال دارد.
[L494] 📦 سرویس‌ها
[L494] 👛 کیف پول
[L494] 🧾 تراکنش‌ها
[L494] 🎁 دعوت‌ها
[L495] ⚙️ عملیات کاربر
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
[L497] ℹ️ کاربر پیدا نشد
[L497] کاربر مورد نظر در سیستم وجود ندارد.
[L497] شناسه کاربر را بررسی کنید.
```

#### userActKb()
**File:** `src/lib/bot/admin.ts`

```
[L500] ✏️ ویرایش زبان
[L500] ✉️ ارسال پیام
[L501] 🔓 رفع مسدودی
[L501] 🚫 مسدود کردن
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
[L507] ⚙️ عملیات کاربر
[L507] عملیات مدیریتی برای {payUserName(u)}.
[L508] ⚪
[L508] 🟢
[L508] وضعیت
[L508] مسدود
[L508] فعال
[L508] 🌐
[L508] زبان
[L508] فارسی
[L509] مسدودسازی و رفع مسدودی نیاز به تأیید دارد.
```

#### userServices()
**File:** `src/lib/bot/admin.ts`

```
[L520] 📦 سرویس‌های کاربر
[L520] فهرست سرویس‌های {payUserName(u)}.
[L521] برای مشاهده جزئیات روی هر مورد بزنید.
[L521] این کاربر هنوز سرویسی ندارد.
```

**Buttons:**
```
[ {serviceItemLabel(s.publicId)} ] → admin:s:{s.id}
```

#### walletKb()
**File:** `src/lib/bot/admin.ts`

```
[L526] ➕ افزایش موجودی
[L526] ➖ کاهش موجودی
[L526] 🧾 تاریخچه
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
[L531] 👤 پروفایل کاربر
```

**Buttons:**
```
[ 👤 پروفایل کاربر ] → admin:u:{id}
```

#### userWallet()
**File:** `src/lib/bot/admin.ts`

```
[L543] 👛 کیف پول کاربر
[L543] وضعیت مالی {payUserName(u)}.
[L544] 👛
[L544] موجودی فعلی
[L544] 💵
[L544] مجموع واریز
[L544] 💵
[L544] مجموع برداشت
[L545] 🧾
[L545] آخرین تراکنش
[L545] {TXT[l.type] ?? l.type} · {day(l.createdAt)}
[L545] ندارد
[L546] اصلاح موجودی در تاریخچه ثبت می‌شود.
```

#### TX_SHORT()
**File:** `src/lib/bot/admin.ts`

```
[L551] 💳
[L551] شارژ
[L551] 🛒
[L551] خرید
[L551] 🔄
[L551] تمدید
[L552] ↩️
[L552] بازگشت
[L552] 🎁
[L552] دعوت
```

#### txRowLabel()
**File:** `src/lib/bot/admin.ts`

```
[L558] ➖
[L558] ➕
[L558] اصلاح
[L558] 🧾
[L559] {icon} {fa(Math.abs(t.amountToman))} | {label} | {short(t.createdAt)}
```

#### txListKb()
**File:** `src/lib/bot/admin.ts`

```
[L566] ◀️ قبلی
[L566] {opts.base}:{opts.page - 1}
[L567] {fa(opts.page + 1)} / {fa(n)}
[L568] بعدی ▶️
[L568] {opts.base}:{opts.page + 1}
[L571] 👤 پروفایل کاربر
```

**Buttons:**
```
[ 👤 پروفایل کاربر ] → admin:u:{opts.profileOf}
[ {txRowLabel(t)} ] → admin:tx:{t.id}
```

#### txList()
**File:** `src/lib/bot/admin.ts`

```
[L582] برای مشاهده جزئیات روی هر مورد بزنید.
[L582] تراکنشی ثبت نشده است.
```

#### txDetail()
**File:** `src/lib/bot/admin.ts`

```
[L588] ℹ️ تراکنش پیدا نشد
[L588] تراکنش مورد نظر در سیستم وجود ندارد.
[L594] {TXT[t.type] ?? t.type} {code(s.public_id)}
[L595] اصلاح موجودی توسط مدیر
[L596] 🧾 جزئیات تراکنش
[L596] اطلاعات کامل تراکنش.
[L597] 🆔
[L597] شناسه
[L597] 🧾
[L597] نوع
[L597] 👤
[L597] کاربر
[L597] #{t.userId}
[L597] 📅
[L597] تاریخ
[L598] 💵
[L598] مبلغ
[L598] 👛
[L598] موجودی پس از تراکنش
[L598] 📝
[L598] توضیحات
[L599] 👤 اطلاعات کاربر
```

**Buttons:**
```
[ 👤 اطلاعات کاربر ] → admin:u:{t.userId}
```

#### userReferrals()
**File:** `src/lib/bot/admin.ts`

```
[L611] 🎁 دعوت‌های کاربر
[L611] فهرست دعوت‌های {payUserName(u)}.
[L611] این کاربر هنوز کسی را دعوت نکرده است.
```

**Buttons:**
```
[ {userItemLabel(nm.get(x.referred_user_id) ?? "#" + x.referred_user_id)} ] → admin:u:{x.referred_user_id}
```

#### servicesHome()
**File:** `src/lib/bot/admin.ts`

```
[L622] 📦 مدیریت سرویس‌ها
[L622] جستجو و مدیریت سرویس‌های کاربران.
[L623] 📦
[L623] کل سرویس‌ها
[L623] 🟢
[L623] فعال
[L623] ⌛
[L623] منقضی
[L623] 🟡
[L623] در حال پردازش
[L624] هنوز سرویسی ثبت نشده است.
[L624] {fa(p)} سرویس در انتظار پردازش است.
[L624] {fa(a)} سرویس فعال در سیستم وجود دارد.
[L625] 🔎 جستجوی سرویس
[L625] 🟢 فعال
[L625] ⌛ منقضی
[L625] 🟡 در حال پردازش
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
[L639] 💳 | {r.public_id} | {PAY[r.status]?.[0] ?? "⚪"}
[L644] 🎫 | {r.public_id}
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
[L650] 🔎 جستجوی سرویس
[L650] یکی از مشخصات زیر را ارسال کنید.
[L651] 🆔
[L651] شناسه سرویس، سفارش، پرداخت یا درخواست
[L652] 🆔
[L652] UUID کامل یا ۸ کاراکتر اول
[L652] 📧
[L652] ایمیل کلاینت
[L652] user@apex
[L653] شناسه را می‌توان با حروف کوچک، بدون خط تیره یا فقط با عدد هم فرستاد (مثلاً ax456566).
```

#### servicesList()
**File:** `src/lib/bot/admin.ts`

```
[L664] 📦 سرویس‌های سرور
[L664] {svcE(status)} سرویس‌های {status === "active" ? "فعال" : status === "expired" ? "منقضی" : "در حال پردازش"}
[L665] فهرست سرویس‌های ثبت‌شده روی این سرور.
[L665] فهرست سرویس‌ها بر اساس وضعیت.
[L666] برای مشاهده جزئیات روی هر سرویس بزنید.
[L666] سرویسی در این بخش وجود ندارد.
```

**Buttons:**
```
[ {serviceItemLabel(s.publicId)} ] → admin:s:{s.id}
```

#### serviceNotFound()
**File:** `src/lib/bot/admin.ts`

```
[L670] ℹ️ سرویس پیدا نشد
[L670] سرویس مورد نظر در سیستم وجود ندارد.
[L670] شناسه سرویس را بررسی کنید.
```

#### serviceKb()
**File:** `src/lib/bot/admin.ts`

```
[L673] 👤 اطلاعات کاربر
[L673] 📶 مصرف
[L673] 🔗 وضعیت 3X-UI
[L673] 🔄 همگام‌سازی
[L674] 🔗 ارسال دوباره لینک اشتراک
[L675] ⚙️ عملیات سرویس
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
[L688] 📦 جزئیات سرویس
[L688] اطلاعات کامل و وضعیت این سرویس.
[L689] 🆔
[L689] شناسه
[L689] 👤
[L689] کاربر
[L689] #{s.userId}
[L689] 🖥
[L689] سرور
[L689] {esc(srv.flag)} {esc(srv.name)}
[L689] وضعیت
[L690] 📶
[L690] حجم کل
[L690] 📉
[L690] مصرف‌شده
[L690] 📈
[L690] باقی‌مانده
[L691] 📅
[L691] شروع
[L691] ⏳
[L691] پایان
[L691] 🕒
[L691] مانده
[L691] {fa(left)} روز
[L692] 🔄
[L692] آخرین همگام‌سازی
[L693] 🔴
[L693] خطا
```

#### serviceOperationsText()
**File:** `src/lib/bot/admin.ts`

```
[L699] ⚙️ عملیات سرویس
[L699] مدیریت سریع این سرویس.
[L700] 🆔
[L700] شناسه
[L701] وضعیت
[L702] 👤
[L702] کاربر
[L702] #{s.userId}
[L703] 📶
[L703] حجم
[L703] 📅
[L703] شروع
[L703] ⏳
[L703] انقضا
[L704] سرویس در حال پردازش است؛ از بخش سفارش‌ها می‌توانید آن را لغو کنید.
[L704] توقف و حذف نیاز به تأیید دارد.
```

#### serviceUsageText()
**File:** `src/lib/bot/admin.ts`

```
[L711] {"█".repeat(filled)}{"░".repeat(10 - filled)} {fa(percent)}٪
[L712] 📶 مصرف سرویس
[L712] مصرف زنده این سرویس از 3X-UI.
[L713] 🆔
[L713] شناسه
[L714] 📦
[L714] حجم کل
[L714] 📉
[L714] مصرف‌شده
[L715] 📈
[L715] باقی‌مانده
[L715] ⏳
[L715] پایان
[L716] اطلاعات پس از این بررسی در دیتابیس بروزرسانی شد.
```

#### connFail()
**File:** `src/lib/bot/admin.ts`

```
[L727] ❌ اتصال برقرار نشد
[L727] ارتباط با پنل 3X-UI برقرار نشد.
[L727] آدرس و وضعیت سرور را بررسی کنید.
[L728] 🩺 سلامت سرور
```

**Buttons:**
```
[ 🩺 سلامت سرور ] → admin:xtest:{serverId}
```

#### actionsKb()
**File:** `src/lib/bot/admin.ts`

```
[L732] {KEEP_ROW}↩️ بازگشت
[L733] {KEEP_ROW}⏸ توقف سرویس
[L733] ♻️ تمدید سرویس
[L734] {KEEP_ROW}🗑 حذف سرویس
[L734] ↩️ بازگشت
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
[L744] 🖥️ مدیریت سرورها
[L744] مدیریت، مانیتورینگ و همگام‌سازی سرورهای 3X-UI.
[L745] 🖥️
[L745] کل سرورها
[L745] 🟢
[L745] فعال برای فروش
[L745] 🟢
[L745] متصل
[L745] 🔴
[L745] نیازمند بررسی
[L746] هنوز سروری ثبت نشده است؛ از «➕ افزودن سرور» استفاده کنید.
[L746] {fa(bad)} سرور نیازمند بررسی است.
[L746] هیچ سروری برای فروش فعال نیست.
[L746] همه سرورها متصل هستند.
[L747] 🖥️ لیست سرورها
[L747] ➕ افزودن سرور
[L747] 🩺 سلامت سرورها
[L747] 🔄 همگام‌سازی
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
[L755] ⚪
[L755] غیرفعال
[L755] {esc(s.flag)} {esc(s.name)}
[L757] 🖥️ لیست سرورها
[L757] فهرست سرورهای 3X-UI و وضعیت اتصال آن‌ها.
[L758] هنوز سروری ثبت نشده است.
[L758] سرورهای قطع را بررسی کنید.
[L758] برای مشاهده جزئیات روی هر سرور بزنید.
[L759] {s.enabled ? srvState(s)[0] : "⚪"} {s.flag} {s.name}
```

**Buttons:**
```
[ {s.enabled ? srvState(s)[0] : "⚪"} {s.flag} {s.name} ] → admin:srv:{s.id}
```

#### serverKb()
**File:** `src/lib/bot/admin.ts`

```
[L763] 👥 کاربران
[L763] 📦 سرویس‌ها
[L763] 🖥 پنل 3X-UI
[L763] 🩺 سلامت
[L764] ⚙️ تنظیمات سرور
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
[L766] ℹ️ سرور پیدا نشد
[L766] سرور مورد نظر در سیستم وجود ندارد.
[L766] ممکن است سرور حذف شده باشد.
```

#### serverDetailView()
**File:** `src/lib/bot/admin.ts`

```
[L772] 🟢 سالم
[L772] ⚪ بررسی نشده
[L772] 🔴 قطع
[L774] 🔴 ثبت نشده
[L774] 🟢 فعال و ثبت‌شده
[L774] 🟡 ثبت‌شده، ولی غیرفعال
[L774] ⚪ بررسی نشده
[L775] ⚠️ اتصال سرور قطع است.
[L776] اتصال این سرور هنوز بررسی نشده است؛ از «🩺 سلامت» استفاده کنید.
[L777] ⚠️ اشتراک این سرور مشکل دارد. از «⚙️ تنظیمات سرور» بررسی کنید.
[L778] ⚪ فروش این سرور غیرفعال است.
[L779] سرور سالم است و آماده فروش.
[L780] <b>{esc(s.flag)} {esc(s.name)}</b>
[L780] اطلاعات و وضعیت سرور.
[L782] 📍 لوکیشن: {esc(s.location)}
[L783] 🔌 اتصال 3X-UI: {conn}
[L784] 🛒 فروش: {s.enabled ? "🟢 فعال" : "🔴 غیرفعال"}
[L785] 💵 قیمت: {fa(s.pricePerGbDayToman)} تومان / گیگابایت / روز
[L788] 👥 کاربران: {fa(st.users)}
[L789] 📦 سرویس‌های فعال: {fa(st.active)}
[L790] 📊 مصرف: {FA_DEC.format(st.usedBytes / 1024 ** 3)} گیگابایت
[L792] 📡 اشتراک: {sub}
[L793] 🕒 آخرین بررسی: {s.lastHealthCheck ? when(s.lastHealthCheck) : "هرگز"}
```

#### xOverview()
**File:** `src/lib/bot/admin.ts`

```
[L832] ⏳ در حال دریافت اطلاعات از 3X-UI
[L832] سرور {esc(s.name)}
[L835] 🔄 همگام‌سازی
[L837] 🟢
[L837] ⚪
[L837] {code("#" + x.id)} {esc(x.remark || "بدون نام")}
[L837] پورت {fa(x.port)}
[L838] 📡 Inbounds
[L838] فهرست Inboundهای سرور {esc(s.name)}.
[L839] هیچ Inboundی در پنل ثبت نشده است.
[L839] Inbound فروش {code("#" + s.inboundId)} در پنل وجود دارد.
[L839] Inbound فروش {code("#" + s.inboundId)} در پنل پیدا نشد.
[L842] 👤 Clients
[L842] کلاینت‌های سرور {esc(s.name)}.
[L843] 🔢
[L843] کل کلاینت‌ها
[L843] 🟢
[L843] فعال
[L843] ⚪
[L843] غیرفعال
[L846] 📶 Traffic
[L846] ترافیک سرور {esc(s.name)}.
[L847] ⬆️
[L847] آپلود
[L847] ⬇️
[L847] دانلود
[L847] 📶
[L847] مجموع
```

**Buttons:**
```
[ 🔄 همگام‌سازی ] → admin:x{kind}:{id}
```

#### parseSubscriptionLines()
**File:** `src/lib/bot/admin.ts`

```
[L861] دامنه اشتراک نامعتبر است.
[L863] پورت باید عددی بین ۱ تا ۶۵۵۳۵ باشد.
[L865] مسیر اشتراک نامعتبر است.
[L867] بله
[L867] خیر
[L868] TLS باید «بله» یا «خیر» باشد.
```

#### SRV_FIXED_SUB()
**File:** `src/lib/bot/admin.ts`

```
[L876] بله
```

#### SRV_STEP_DEF()
**File:** `src/lib/bot/admin.ts`

```
[L892] 🖥
[L892] نام سرور
[L892] نام سرور را برای شناسایی بفرستید.
[L892] نام سرور
[L892] مثال: {code("Germany-01")}
[L893] 📍
[L893] لوکیشن سرور
[L893] شهر یا کشور سرور را بفرستید.
[L893] لوکیشن
[L893] مثال: {code("Frankfurt")}
[L894] 🏳️
[L894] پرچم
[L894] ایموجی پرچم کشور را بفرستید.
[L894] پرچم
[L894] مثال: 🇩🇪
[L895] 🌐
[L895] آدرس پنل
[L895] آدرس کامل پنل 3X-UI را همراه با پورت بفرستید.
[L895] آدرس پنل
[L895] مثال: {code("https://panel.example.com:2053")}
[L896] 👤
[L896] نام کاربری پنل
[L896] نام کاربری ورود به پنل را بفرستید.
[L896] نام کاربری
[L896] مثال: {code("admin")}
[L897] 🔑
[L897] رمز پنل
[L897] رمز ورود به پنل را بفرستید.
[L897] رمز پنل
[L897] رمز رمزگذاری می‌شود و پیام شما بلافاصله پاک خواهد شد.
[L898] 🔗
[L898] دامنه اشتراک
[L898] دامنه لینک اشتراک را بفرستید.
[L898] دامنه اشتراک
[L898] مثال: {code("sub.example.com")}
[L899] 🔢
[L899] شماره ورودی (Inbound)
[L899] شماره Inbound مورد نظر در پنل را بفرستید.
[L899] شماره ورودی
[L899] مثال: {code("1")}
[L900] 💵
[L900] قیمت
[L900] قیمت هر گیگابایت در روز را به تومان بفرستید.
[L900] قیمت
[L900] مثال: {code("150")}
```

#### srvLoc()
**File:** `src/lib/bot/admin.ts`

```
[L902] {d.location ?? ""}{d.flag ? ` ${d.flag}` : ""}
```

#### SRV_CANCEL()
**File:** `src/lib/bot/admin.ts`

```
[L905] ❌ انصراف
```

**Buttons:**
```
[ ❌ انصراف ] → admin:srvwx
```

#### SRV_BACK_TO_LIST()
**File:** `src/lib/bot/admin.ts`

```
[L906] ↩️ بازگشت
```

**Buttons:**
```
[ ↩️ بازگشت ] → admin:srvs
```

#### srvCurrent()
**File:** `src/lib/bot/admin.ts`

```
[L912] رمز قبلی ثبت شده است؛ برای حفظ آن همان رمز را دوباره بفرستید.
[L913] مقدار فعلی: {code(def.key === "sub" && v === "-" ? "همان دامنه پنل" : String(v))} — همین را دوباره بفرستید یا مقدار جدید بدهید.
```

#### srvStepView()
**File:** `src/lib/bot/admin.ts`

```
[L917] 🧭 مرحله: {fa(step)} از {fa(SRV_STEPS)}
[L918] 🖥 نام سرور: انتخاب نشده
[L920] 🖥 نام سرور: {esc(d.name)}
[L921] 📍 لوکیشن: انتخاب نشده
[L921] 📍 لوکیشن: {step >= 4 ? srvLoc(d) : esc(d.location)}
[L922] {def.emoji} {def.label}: انتخاب نشده
[L924] <b>{def.emoji} {def.title}</b>
[L924] 💡 {srvCurrent(step, d) ?? def.hint}
[L925] ⬅️ قبلی
[L926] 🌐 همان دامنه پنل
```

**Buttons:**
```
[ ⬅️ قبلی ] → admin:srvwb
[ 🌐 همان دامنه پنل ] → admin:srvwd
```

#### srvConfirmView()
**File:** `src/lib/bot/admin.ts`

```
[L930] <b>✅ بررسی نهایی</b>
[L931] اطلاعات سرور را بررسی و تأیید کنید.
[L933] 🖥 نام سرور: {esc(d.name)}
[L933] 📍 لوکیشن: {srvLoc(d)}
[L933] 🌐 آدرس پنل: {code(d.url ?? "")}
[L934] 👤 نام کاربری: {esc(d.user)}
[L934] 🔑 رمز پنل: ••••••••
[L934] 🔗 دامنه اشتراک: {code(srvSubHost(d))}
[L934] 🔢 شماره ورودی: {esc(d.inbound)}
[L935] 💵 قیمت: {fa(d.price ?? 0)} تومان / گیگابایت / روز
[L935] 📡 لینک اشتراک: {code(`${srvSubHost(d)}:2096/sub`)}
[L935] 🔒 رمزنگاری: بله
[L937] 💡 مقدارهای ثابت (پورت، مسیر، رمزنگاری) را بعداً از «⚙️ تنظیمات سرور» می‌توانید تغییر دهید.
[L939] ✅ ثبت سرور
[L939] ✏️ ویرایش
```

**Buttons:**
```
[ ✅ ثبت سرور ] → admin:srvwok
[ ✏️ ویرایش ] → admin:srvwe
```

#### srvAccept()
**File:** `src/lib/bot/admin.ts`

```
[L950] ⚠️ مقدار خالی است.
[L954] ⚠️ ایموجی پرچم بفرستید.
[L956] ⚠️ آدرس باید با http یا https شروع شود.
[L957] ⚠️ آدرس پنل نامعتبر است.
[L958] ⚠️ آدرس پنل نباید شامل رمز یا پارامتر باشد.
[L965] ⚠️ دامنه معتبر بفرستید.
[L968] ⚠️ فقط عدد بفرستید.
[L969] ⚠️ فقط عدد بفرستید.
```

#### srvWizardText()
**File:** `src/lib/bot/admin.ts`

```
[L985] ℹ️ از دکمه‌های زیر پیام استفاده کنید.
```

#### srvQuickText()
**File:** `src/lib/bot/admin.ts`

```
[L1000] ⚠️ تعداد فیلدها نادرست است ({fa(parts.length)} از ۹ فیلد). {SRV_QUICK_FIELDS}
[L1008] {warning} ({SRV_STEP_DEF[step - 1]!.label})
```

#### srvSave()
**File:** `src/lib/bot/admin.ts`

```
[L1021] 🔁 تلاش دوباره
[L1022] ⏳ در حال تست اتصال
[L1022] ورود به پنل و بررسی Inbound…
[L1031] 🔴 اتصال به پنل ناموفق بود
[L1031] سرور ثبت نشد.
[L1031] ⚠️
[L1031] خطا
[L1031] اطلاعات را بررسی کنید و دوباره تلاش کنید.
[L1039] <b>✅ سرور ثبت شد</b>
[L1039] 🖥 نام سرور: {esc(d.name)}
📍 لوکیشن: {srvLoc(d)}
[L1039] 💡 می‌توانید از بخش «🖥 سرورها» آن را مدیریت کنید.
```

**Buttons:**
```
[ 🔁 تلاش دوباره ] → admin:srvwok
```

#### SRV_QUICK_FIELDS()
**File:** `src/lib/bot/admin.ts`

```
[L1043] نام | لوکیشن | پرچم | آدرس پنل | نام کاربری | رمز | دامنهٔ اشتراک (یا -) | شماره ورودی | قیمت
```

#### srvQuickPrompt()
**File:** `src/lib/bot/admin.ts`

```
[L1045] ⚡ افزودن سریع سرور
[L1045] یک خط با `|` جدا شده بفرستید؛ دقیقاً به همین ترتیب:
[L1047] مثال: {code("Germany-01 | Frankfurt | 🇩🇪 | https://panel.example.com:2053 | admin | Secret123 | - | 1 | 150")} — دامنهٔ اشتراک را «-» بگذارید تا همان آدرس پنل استفاده شود.
```

#### srvWizardRoute()
**File:** `src/lib/bot/admin.ts`

```
[L1051] ➕ افزودن سرور
[L1051] روش افزودن سرور جدید را انتخاب کنید.
[L1052] «مرحله به مرحله» شما را قدم‌به‌قدم راهنمایی می‌کند؛ «افزودن سریع» همهٔ اطلاعات را در یک خط می‌گیرد.
[L1053] 🧙 مرحله به مرحله
[L1053] ⚡ افزودن سریع
[L1057] ⚠️ حساب مدیر پیدا نشد
[L1057] ابتدا /start را ارسال کنید.
[L1062] ⚠️ حساب مدیر پیدا نشد
[L1062] ابتدا /start را ارسال کنید.
[L1074] ❌ عملیات لغو شد.
```

**Buttons:**
```
[ 🧙 مرحله به مرحله ] → admin:srvaddw
[ ⚡ افزودن سریع ] → admin:srvaq
```

#### FR()
**File:** `src/lib/bot/admin.ts`

```
[L1089] {emoji} {label} : {typeof value === "number" ? fa(value) : value}
```

#### userLink()
**File:** `src/lib/bot/admin.ts`

```
[L1092] <a href="tg://user?id={esc(u.telegramId)}">{payUserName(u)}</a>
```

#### span()
**File:** `src/lib/bot/admin.ts`

```
[L1098] {fa(m)} دقیقه
[L1098] {fa(Math.floor(m / 60))} ساعت
[L1098] {fa(Math.floor(m / 1440))} روز
```

#### financeSummaryText()
**File:** `src/lib/bot/admin.ts`

```
[L1110] 💰 مالی
[L1110] خلاصه‌ی امروز و وضعیت پرداخت‌ها.
[L1111] 💵
[L1111] فروش امروز
[L1112] ⏳
[L1112] پرداخت در انتظار
[L1112] {nOr(s.pending)} ({mOr(s.pendingAmount)})
[L1113] 👛
[L1113] مجموع کیف پول‌ها
[L1114] 🔁
[L1114] بازگشت وجه این ماه
[L1115] 📈
[L1115] روند ۷ روز اخیر
[L1116] بخشی از اطلاعات الان در دسترس نیست و با «—» نشان داده شده است. چند ثانیه بعد دوباره بروزرسانی کنید.
[L1117] پرداخت‌های در انتظار را زودتر بررسی کنید.
```

#### financeKb()
**File:** `src/lib/bot/admin.ts`

```
[L1140] {KEEP_ROW}💳 پرداخت‌ها
[L1140] 🧾 تراکنش‌ها
[L1141] {KEEP_ROW}👛 کیف پول
[L1141] ↩️ بازگشت وجه
[L1142] {KEEP_ROW}📈 گزارش مالی
[L1142] ⚙️ تنظیمات کارت
```

**Buttons:**
```
[ {KEEP_ROW}💳 پرداخت‌ها ] → admin:fpend:0
[ 🧾 تراکنش‌ها ] → admin:ftxh
[ {KEEP_ROW}👛 کیف پول ] → admin:fw
[ ↩️ بازگشت وجه ] → admin:fref:0
[ {KEEP_ROW}📈 گزارش مالی ] → admin:frep
[ ⚙️ تنظیمات کارت ] → admin:paycfg
```

#### finPager()
**File:** `src/lib/bot/admin.ts`

```
[L1148] ⬅️ قبلی
[L1148] {base}:{page - 1}
[L1149] بعدی ➡️
[L1149] {base}:{page + 1}
[L1150] {KEEP_ROW}{row[0][0]}
```

#### pendingListText()
**File:** `src/lib/bot/admin.ts`

```
[L1156] ⏳ رسیدهای در انتظار
[L1156] ✅ همه‌ی رسیدها بررسی شده‌اند.
[L1156] رسید جدید که برسد، فوراً برای شما اعلان می‌آید.
[L1157] ⏳ رسیدهای در انتظار
[L1157] پرداخت‌هایی که منتظر تأیید شما هستند.
[L1158] 📥
[L1158] تعداد
[L1158] ⏱
[L1158] قدیمی‌ترین
[L1159] برای بررسی، روی رسید بزنید.
```

#### pendingList()
**File:** `src/lib/bot/admin.ts`

```
[L1170] {KEEP_ROW}{p.public_id} · {fa(Number(p.amount_toman))} · {span(new Date(p.created_at))}
```

**Buttons:**
```
[ {KEEP_ROW}{p.public_id} · {fa(Number(p.amount_toman))} · {span(new Date(p.created_at))} ] → admin:pay:{p.id}
```

#### TX_FILTERS()
**File:** `src/lib/bot/admin.ts`

```
[L1176] 🧾 تراکنش‌های امروز
[L1177] 🧾 تراکنش‌های ۷ روز اخیر
[L1178] ✅ تراکنش‌های موفق
[L1179] ❌ تراکنش‌های ناموفق
[L1180] ⏳ تراکنش‌های در انتظار
[L1181] 📆 تراکنش‌های این ماه
```

#### txEmoji()
**File:** `src/lib/bot/admin.ts`

```
[L1183] ✅
[L1183] ⏳
[L1183] ❌
```

#### transactionsSummaryText()
**File:** `src/lib/bot/admin.ts`

```
[L1185] 🧾 تراکنش‌ها
[L1185] مشاهده، جستجو و خروجی گرفتن از تراکنش‌های مالی.
[L1186] 📅
[L1186] امروز
[L1186] 🗓
[L1186] ۷ روز اخیر
[L1186] 📆
[L1186] این ماه
[L1187] برای بررسی دقیق‌تر از فیلتر یا جستجو استفاده کنید.
```

#### transactionsHomeKb()
**File:** `src/lib/bot/admin.ts`

```
[L1190] {KEEP_ROW}📅 امروز
[L1190] 🗓 ۷ روز اخیر
[L1191] {KEEP_ROW}📆 این ماه
[L1191] 🎯 بازه دلخواه
[L1192] {KEEP_ROW}🧮 فیلتر نوع
[L1192] 🔍 جستجو
[L1193] {KEEP_ROW}📤 خروجی
[L1194] {KEEP_ROW}🔙 بازگشت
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
[L1215] 🧾 تراکنش‌های کاربر
[L1216] 🧾 تراکنش‌های بازه دلخواه
[L1224] 🧾 تراکنش‌ها
[L1224] موردی با این فیلتر پیدا نشد.
[L1224] فیلتر یا بازه را عوض کنید.
[L1225] 📄
[L1225] صفحه
[L1225] {fa(page + 1)} از {fa(pages(total))}
[L1225] برای دیدن جزئیات، روی تراکنش بزنید.
[L1226] {KEEP_ROW}{txEmoji(p.status)} {p.public_id} · {fa(Number(p.amount_toman))}
```

**Buttons:**
```
[ {KEEP_ROW}{txEmoji(p.status)} {p.public_id} · {fa(Number(p.amount_toman))} ] → admin:pay:{p.id}
```

#### TX_SEARCH()
**File:** `src/lib/bot/admin.ts`

```
[L1229] 🔍 جستجوی تراکنش
[L1229] شناسه (مثل AX-482917) یا آیدی عددی کاربر را بفرستید.
[L1229] حروف کوچک و بزرگ فرقی ندارد.
```

#### TX_NOT_FOUND()
**File:** `src/lib/bot/admin.ts`

```
[L1230] ⚠️ نتیجه‌ای پیدا نشد
[L1230] شناسه یا آیدی واردشده در سیستم نیست.
[L1230] فرمت درست: AX-482917
```

#### TX_CUSTOM_PROMPT()
**File:** `src/lib/bot/admin.ts`

```
[L1231] 🎯 بازه دلخواه
[L1231] تاریخ شروع و پایان شمسی را در دو خط بفرستید.
[L1231] مثال: ۱۴۰۵/۰۹/۰۱ و در خط بعد ۱۴۰۵/۰۹/۱۲
```

#### cell()
**File:** `src/lib/bot/admin.ts`

```
[L1236] '{text}
[L1237] "{safe.replace(/"/g, '""')}"
```

#### transactionsCsv()
**File:** `src/lib/bot/admin.ts`

```
[L1239] شناسه
[L1239] تاریخ
[L1239] ساعت
[L1239] مبلغ (تومان)
[L1239] وضعیت
[L1239] روش پرداخت
```

#### exportTransactions()
**File:** `src/lib/bot/admin.ts`

```
[L1255] 📤 خروجی تراکنش‌ها
[L1255] هنوز تراکنشی برای خروجی گرفتن ثبت نشده است.
[L1255] پس از ثبت تراکنش دوباره تلاش کنید.
[L1259] 📤 خروجی تراکنش‌ها
[L1259] فهرست تراکنش‌های مالی.
[L1259] 🧾
[L1259] تعداد
[L1259] فایل را برای بررسی تراکنش‌ها نگه دارید.
```

#### REPORT_RANGES()
**File:** `src/lib/bot/admin.ts`

```
[L1265] امروز
[L1266] دیروز
[L1267] ۷ روز
[L1268] این ماه
```

#### revenueReportText()
**File:** `src/lib/bot/admin.ts`

```
[L1274] 📊 گزارش درآمد
[L1274] در این بازه پرداختی ثبت نشده است.
[L1274] بازه‌ی دیگری را امتحان کنید.
[L1276] 📊 گزارش درآمد · {label}
[L1277] 📈
[L1277] درآمد خالص
[L1277] <b>{money(net)}</b>
[L1277] 🛒
[L1277] فروش خرید جدید
[L1277] 🔄
[L1277] فروش تمدید
[L1278] 🎟
[L1278] تخفیف‌های اعمال‌شده
[L1278] ↩️
[L1278] برگشت وجه
[L1278] ‎−{fa(r.refunds)} تومان
[L1279] 🧾
[L1279] تعداد پرداخت موفق
[L1279] 💳
[L1279] شارژ کیف‌پول
[L1279] 🎁
[L1279] پاداش دعوت پرداخت‌شده
[L1280] برای بازه‌ی قبل داده‌ای برای مقایسه نیست.
[L1280] مقایسه با بازه‌ی قبل: ‎{cmp >= 0 ? "+" : "−"}{fa(Math.abs(cmp))}٪
```

#### revenueReport()
**File:** `src/lib/bot/admin.ts`

```
[L1284] 📊 گزارش درآمد
[L1284] بازه‌ی گزارش را انتخاب کنید.
[L1284] درآمد خالص = فروش منهای برگشت وجه.
[L1285] {KEEP_ROW}📅 امروز
[L1285] 🗓 دیروز
[L1285] {KEEP_ROW}📆 ۷ روز
[L1285] 🗓 این ماه
[L1299] {KEEP_ROW}📆 تغییر بازه
[L1302] ⚠️ گزارش ساخته نشد
[L1302] محاسبه با خطا روبه‌رو شد.
[L1302] چند لحظه بعد دوباره تلاش کنید.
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
[L1308] ♻️ سرویس شما تمدید شد
[L1308] سرویس شما توسط مدیریت تمدید شد. ✅
[L1309] 🆔
[L1309] شناسه سرویس
[L1309] ➕
[L1309] مدت تمدید
[L1309] {fa(days)} روز
[L1309] 📅
[L1309] پایان جدید
[L1310] می‌توانید مصرف و جزئیات سرویس را از دکمه‌های زیر ببینید.
```

#### renewalNoticeKb()
**File:** `src/lib/bot/admin.ts`

```
[L1313] {KEEP_ROW}📦 جزئیات سرویس
[L1313] 🔙 بازگشت
```

**Buttons:**
```
[ {KEEP_ROW}📦 جزئیات سرویس ] → service:view:{serviceId}
[ 🔙 بازگشت ] → menu:services
```

#### PAY_LIST_STATUS()
**File:** `src/lib/bot/admin.ts`

```
[L1318] ✅
[L1318] پرداخت‌شده
[L1318] ⏳
[L1318] در انتظار
[L1318] ❌
[L1318] ردشده
[L1319] ⏳
[L1319] در انتظار رسید
[L1319] ⌛
[L1319] منقضی
```

#### paymentListLabel()
**File:** `src/lib/bot/admin.ts`

```
[L1322] ⚪
[L1323] {e} | {l} | {publicId}
```

#### paymentsListText()
**File:** `src/lib/bot/admin.ts`

```
[L1326] 💳 پرداخت‌ها
[L1326] فهرست همه‌ی پرداخت‌های کارت به کارت.
[L1327] ⏳
[L1327] در انتظار
[L1327] ✅
[L1327] تأییدشده
[L1327] ❌
[L1327] ردشده
[L1327] 📄
[L1327] صفحه
[L1327] {fa(page + 1)} از {fa(pages(total))}
[L1328] 👇 برای دیدن جزئیات، روی هر پرداخت بزنید.
[L1328] پرداختی ثبت نشده است.
```

#### paymentsListKb()
**File:** `src/lib/bot/admin.ts`

```
[L1332] ⬅️ قبلی
[L1332] {base}:{page - 1}
[L1333] بعدی ➡️
[L1333] {base}:{page + 1}
[L1334] {KEEP_ROW}{pager[0][0]}
[L1335] {KEEP_ROW}{paymentListLabel(p.status, p.public_id)}
[L1336] {KEEP_ROW}🏠 منوی اصلی
[L1336] ↩️ بازگشت
```

**Buttons:**
```
[ {KEEP_ROW}{paymentListLabel(p.status, p.public_id)} ] → admin:pay:{p.id}
[ {KEEP_ROW}🏠 منوی اصلی ] → admin:home
[ ↩️ بازگشت ] → admin:fin
```

#### REJECT_REASONS()
**File:** `src/lib/bot/admin.ts`

```
[L1355] رسید نامعتبر
[L1355] مبلغ نمی‌خواند
[L1355] پرداخت نشده
[L1355] رسید تکراری
[L1355] واریز به کارت دیگری
```

#### adminName()
**File:** `src/lib/bot/admin.ts`

```
[L1359] {r.first_name} {r.last_name ?? ""}
```

#### payUserName()
**File:** `src/lib/bot/admin.ts`

```
[L1361] {u.firstName} {u.lastName ?? ""}
```

#### alreadyHandled()
**File:** `src/lib/bot/admin.ts`

```
[L1363] تأیید شده
[L1363] رد شده
[L1364] ⚠️ این رسید قبلاً بررسی شده است
[L1364] 🆔
[L1364] شناسه
[L1364] 📌
[L1364] وضعیت
[L1364] {verb} توسط {await adminName(p.reviewedBy)}
[L1365] دوباره ثبت نمی‌شود و موجودی تکراری اضافه نشد.
[L1365] 🧾 جزئیات
```

**Buttons:**
```
[ 🧾 جزئیات ] → admin:pay:{p.id}
```

#### paymentDetail()
**File:** `src/lib/bot/admin.ts`

```
[L1375] ⚠️ پرداخت پیدا نشد
[L1375] این پرداخت وجود ندارد.
[L1378] ⚪
[L1380] 🆔
[L1380] شناسه
[L1380] 👤
[L1380] کاربر
[L1380] 🔢
[L1380] آیدی
[L1381] 💰
[L1381] مبلغ
[L1381] 💳
[L1381] روش
[L1381] کارت‌به‌کارت
[L1381] 🎯
[L1381] بابت
[L1381] شارژ کیف‌پول
[L1382] ⏱
[L1382] زمان ثبت
[L1382] 📎
[L1382] رسید
[L1382] با دکمه‌ی «🖼️ مشاهده رسید»
[L1384] 🆔
[L1384] شناسه
[L1384] 👤
[L1384] کاربر
[L1384] 🎯
[L1384] نوع
[L1384] شارژ کیف‌پول
[L1385] 💰
[L1385] مبلغ
[L1385] 💳
[L1385] روش
[L1385] کارت‌به‌کارت
[L1385] 📌
[L1385] وضعیت
[L1385] {se} {sl}
[L1386] 👮
[L1386] ردکننده
[L1386] تأییدکننده
[L1387] 📝
[L1387] دلیل
[L1388] ⏱
[L1388] زمان
[L1390] 🧾 رسید پرداخت
[L1390] 🧾 جزئیات تراکنش
[L1391] مبلغ و زمان رسید را با حساب بانکی تطبیق دهید.
[L1391] تغییرات موجودی در تاریخچه‌ی کاربر هم ثبت شده است.
[L1392] {KEEP_ROW}✅ تأیید
[L1392] ❌ رد
[L1393] {KEEP_ROW}🖼️ مشاهده رسید
[L1393] 👤 پروفایل کاربر
```

**Buttons:**
```
[ {KEEP_ROW}✅ تأیید ] → admin:payokc:{p.id}
[ ❌ رد ] → admin:payno:{p.id}
[ {KEEP_ROW}🖼️ مشاهده رسید ] → admin:payimg:{p.id}
[ 👤 پروفایل کاربر ] → admin:u:{p.userId}
```

#### approveConfirm()
**File:** `src/lib/bot/admin.ts`

```
[L1398] ⚠️ پرداخت پیدا نشد
[L1398] این پرداخت وجود ندارد.
[L1401] ✅ تأیید پرداخت
[L1401] مبلغ زیر به کیف پول کاربر اضافه می‌شود.
[L1402] 👤
[L1402] کاربر
[L1402] 💰
[L1402] مبلغ
[L1402] 👛
[L1402] موجودی بعد از شارژ
[L1403] این عملیات در لاگ ثبت می‌شود.
[L1403] ✅ بله، تأیید می‌کنم
[L1403] ❌ انصراف
```

**Buttons:**
```
[ ✅ بله، تأیید می‌کنم ] → admin:payokc:{p.id}
[ ❌ انصراف ] → admin:pay:{p.id}
```

#### approvePayment()
**File:** `src/lib/bot/admin.ts`

```
[L1415] ✅ پرداخت تأیید شد
[L1416] 🆔
[L1416] شناسه
[L1416] 👤
[L1416] کاربر
[L1416] 💰
[L1416] مبلغ
[L1417] 💳
[L1417] موجودی قبل
[L1417] 💳
[L1417] موجودی بعد
[L1417] <b>{money(after)}</b>
[L1417] ⏱
[L1417] زمان
[L1418] پیام تأیید برای کاربر ارسال شد.
[L1418] پرداخت ثبت شد ولی پیام به کاربر نرسید؛ احتمالاً ربات را بلاک کرده است. موجودی او بدون مشکل شارژ شد.
[L1421] {KEEP_ROW}👤 پروفایل کاربر
```

**Buttons:**
```
[ {KEEP_ROW}👤 پروفایل کاربر ] → admin:u:{p.userId}
```

#### rejectPayment()
**File:** `src/lib/bot/admin.ts`

```
[L1433] ❌ رسید رد شد
[L1433] 🆔
[L1433] شناسه
[L1433] 📝
[L1433] دلیل
[L1434] پیام رد برای کاربر ارسال شد.
[L1434] رسید رد شد ولی پیام به کاربر نرسید.
[L1437] {KEEP_ROW}👤 پروفایل کاربر
```

**Buttons:**
```
[ {KEEP_ROW}👤 پروفایل کاربر ] → admin:u:{p.userId}
```

#### BANKS()
**File:** `src/lib/bot/admin.ts`

```
[L1442] ملی
[L1442] ملت
[L1442] صادرات
[L1442] پاسارگاد
[L1442] سامان
[L1442] سایر
```

#### payConfig()
**File:** `src/lib/bot/admin.ts`

```
[L1445] ⚙️ روش‌های پرداخت
[L1445] تعیین کنید کاربران چطور کیف‌پول را شارژ کنند.
[L1446] 💳
[L1446] کارت‌به‌کارت
[L1446] 🟢 فعال
[L1446] 🔴 غیرفعال
[L1446] 🗂
[L1446] کارت‌های فعال
[L1447] 📉
[L1447] حداقل شارژ
[L1447] 📈
[L1447] حداکثر شارژ
[L1447] ⏱
[L1447] مهلت ارسال رسید
[L1447] {fa(s.windowMinutes)} دقیقه
[L1448] با خاموش‌کردن کارت‌به‌کارت، شارژ کیف‌پول برای کاربران بسته می‌شود.
[L1448] شارژ کیف‌پول الان برای کاربران بسته است.
[L1449] {KEEP_ROW}💳 کارت‌ها
[L1449] ➕ افزودن کارت
[L1449] {KEEP_ROW}📉 حداقل شارژ
[L1449] 📈 حداکثر شارژ
[L1450] {KEEP_ROW}⏱ مهلت رسید
[L1450] 🔴 خاموش‌کردن
[L1450] 🟢 روشن‌کردن
```

**Buttons:**
```
[ {KEEP_ROW}💳 کارت‌ها ] → admin:cards
[ ➕ افزودن کارت ] → admin:cardadd
[ {KEEP_ROW}📉 حداقل شارژ ] → admin:paymin
[ 📈 حداکثر شارژ ] → admin:paymax
[ {KEEP_ROW}⏱ مهلت رسید ] → admin:paywin
[ 🔴 خاموش‌کردن ] → admin:paytg
[ 🟢 روشن‌کردن ] → admin:paytg
```

#### cardsList()
**File:** `src/lib/bot/admin.ts`

```
[L1454] 💳 کارت‌ها
[L1454] کارت‌های دریافت پرداخت.
[L1454] 🔢
[L1454] تعداد
[L1454] یک کارت را انتخاب کنید.
[L1454] هنوز کارتی ثبت نشده است.
[L1455] {c.enabled ? "🟢" : "⚪"} {c.bank} · {last4(c.cardNumber)}
[L1455] ➕ افزودن کارت
```

**Buttons:**
```
[ {c.enabled ? "🟢" : "⚪"} {c.bank} · {last4(c.cardNumber)} ] → admin:card:{c.id}
[ ➕ افزودن کارت ] → admin:cardadd
```

#### cardDetail()
**File:** `src/lib/bot/admin.ts`

```
[L1459] 💳 {esc(c.bank)} · {last4(c.cardNumber)}
[L1460] 💳
[L1460] شماره کارت
[L1460] 👤
[L1460] صاحب کارت
[L1460] 🟢
[L1460] وضعیت
[L1460] فعال
[L1460] غیرفعال
[L1461] 💰
[L1461] دریافتی کل
[L1461] 🧾
[L1461] تعداد پرداخت
[L1462] ✏️ ویرایش
[L1462] ⚪ غیرفعال کردن
[L1462] 🟢 فعال کردن
[L1463] 🗑️ حذف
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
[L1465] ✅ کارت ذخیره شود؟
[L1465] 💳
[L1465] شماره کارت
[L1465] 👤
[L1465] صاحب کارت
[L1465] 🏦
[L1465] بانک
```

#### bankKb()
**File:** `src/lib/bot/admin.ts`

```
[L1466] ملی
[L1466] ملت
[L1466] صادرات
[L1467] پاسارگاد
[L1467] سامان
[L1467] سایر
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
[L1476] 🖼️ رسید پرداخت
[L1476] 🆔
[L1476] پرداخت
[L1476] 💰
[L1476] مبلغ
[L1486] ❌ دلیل رد رسید
[L1486] دلیل را انتخاب کنید تا برای کاربر ارسال شود.
[L1486] 🆔
[L1486] شناسه
[L1487] {KEEP_ROW}رسید نامعتبر
[L1487] مبلغ نمی‌خواند
[L1488] {KEEP_ROW}پرداخت نشده
[L1488] رسید تکراری
[L1489] ✏️ دلیل دلخواه
[L1498] ⚠️ تأیید رد پرداخت
[L1498] لطفاً جزئیات را بررسی و تأیید کنید. این دلیل برای کاربر ارسال می‌شود.
[L1499] 👤
[L1499] کاربر
[L1499] 💰
[L1499] مبلغ
[L1499] 📝
[L1499] دلیل
[L1500] ✅ بله، تأیید می‌کنم
[L1504] ✏️ دلیل دلخواه
[L1504] متن دلیل را بفرستید (حداکثر ۲۰۰ حرف).
[L1504] این متن عیناً برای کاربر ارسال می‌شود.
[L1522] ⚠️ شارژ کیف‌پول بسته می‌شود
[L1522] با خاموش‌کردن کارت‌به‌کارت، هیچ روشی برای شارژ باقی نمی‌ماند.
[L1522] مطمئن هستید؟
[L1523] {KEEP_ROW}✅ بله، خاموش شود
[L1523] ❌ انصراف
[L1529] 📉 حداقل شارژ
[L1529] حداقل مبلغ شارژ را به تومان بفرستید.
[L1529] باید کمتر از حداکثر باشد.
[L1530] 📈 حداکثر شارژ
[L1530] حداکثر مبلغ شارژ را به تومان بفرستید.
[L1530] باید بیشتر از حداقل باشد.
[L1531] ⏳ مهلت پرداخت
[L1531] مهلت پرداخت را به دقیقه بفرستید.
[L1531] بین ۵ تا ۱۸۰ دقیقه.
[L1534] ➕ افزودن کارت
[L1534] شماره‌ی ۱۶ رقمی کارت را بفرستید.
[L1534] با اعداد فارسی یا انگلیسی، بدون فاصله.
[L1535] ✏️ ویرایش کارت
[L1535] نام جدید صاحب کارت را بنویسید.
[L1535] 👤
[L1535] نام فعلی
[L1542] ⚠️ غیرفعال کردن کارت
[L1542] آیا از غیرفعال کردن کارت {esc(card.bank)} · {last4(card.cardNumber)} مطمئن هستید؟
[L1542] هر وقت می‌توانید دوباره فعالش کنید.
[L1543] ⚪ تأیید غیرفعال‌سازی
[L1543] ❌ انصراف
[L1563] ⚠️ حذف ممکن نیست
[L1563] {fa(open)} پرداخت باز روی این کارت ثبت شده است.
[L1563] ابتدا پرداخت‌ها را بررسی کنید یا کارت را غیرفعال کنید.
[L1564] ⚠️ حذف کارت
[L1564] آیا از حذف کارت {esc(card.bank)} · {last4(card.cardNumber)} مطمئن هستید؟
[L1564] سابقه‌ی پرداخت‌ها حفظ می‌شود.
[L1564] 🗑️ تأیید حذف
[L1564] ❌ انصراف
[L1567] ✅ کارت حذف شد
[L1567] کارت {esc(card.bank)} · {last4(card.cardNumber)} حذف شد.
[L1573] ⌛ زمان عملیات تمام شد
[L1573] دوباره از افزودن کارت شروع کنید.
[L1573] ➕ افزودن کارت
[L1576] ✅ ذخیره
[L1583] ⌛ زمان عملیات تمام شد
[L1583] دوباره از افزودن کارت شروع کنید.
[L1583] ➕ افزودن کارت
[L1587] ✅ کارت ذخیره شد
[L1587] کارت {esc(decodeURIComponent(m[3]!))} · {last4(m[1])} اضافه شد.
[L1587] 💳 کارت‌ها
```

**Buttons:**
```
[ {KEEP_ROW}رسید نامعتبر ] → admin:paynord:{p.id}:inv
[ مبلغ نمی‌خواند ] → admin:paynord:{p.id}:amt
[ {KEEP_ROW}پرداخت نشده ] → admin:paynord:{p.id}:unpaid
[ رسید تکراری ] → admin:paynord:{p.id}:dup
[ ✏️ دلیل دلخواه ] → admin:payrc:{p.id}
[ ✅ بله، تأیید می‌کنم ] → admin:paynord:{p.id}:{c}
[ {KEEP_ROW}✅ بله، خاموش شود ] → admin:paytgoff
[ ❌ انصراف ] → admin:paycfg
[ ⚪ تأیید غیرفعال‌سازی ] → admin:cardtgoff:{card.id}
[ ❌ انصراف ] → admin:card:{card.id}
[ 🗑️ تأیید حذف ] → admin:carddelok:{card.id}
[ ❌ انصراف ] → admin:card:{card.id}
[ ➕ افزودن کارت ] → admin:cardadd
[ ✅ ذخیره ] → admin:cardsave
[ ➕ افزودن کارت ] → admin:cardadd
[ 💳 کارت‌ها ] → admin:cards
```

#### cardText()
**File:** `src/lib/bot/admin.ts`

```
[L1600] ⚠️ متن بیش از حد طولانی است
[L1600] لطفاً دلیل را کوتاه‌تر (تا ۲۰۰ حرف) بفرستید.
[L1605] admin:paynocustom:{m[1]}:{Buffer.from(reason, "utf8").toString("base64")}
[L1606] ⚠️ تأیید رد پرداخت
[L1606] لطفاً جزئیات را بررسی و تأیید کنید. این دلیل برای کاربر ارسال می‌شود.
[L1607] 👤
[L1607] کاربر
[L1607] 💰
[L1607] مبلغ
[L1607] 📝
[L1607] دلیل
[L1608] ✅ بله، تأیید می‌کنم
[L1615] یک عدد مثبت بفرستید.
[L1616] حداقل باید کمتر از {money(s.maxAmount)} باشد.
[L1617] حداکثر باید بیشتر از {money(s.minAmount)} باشد.
[L1618] مهلت باید بین ۵ تا ۱۸۰ دقیقه باشد.
[L1623] ✅ تنظیمات ذخیره شد
[L1623] مقدار جدید اعمال شد.
[L1623] 💳 کارت‌ها و تنظیمات
[L1628] ⚠️ شماره کارت نامعتبر
[L1628] شماره‌ی کارت باید ۱۶ رقم باشد.
[L1630] 👤 نام صاحب کارت
[L1630] نام و نام خانوادگی صاحب کارت را بنویسید.
[L1637] 🏦 بانک
[L1637] نام بانک را بنویسید یا انتخاب کنید.
[L1645] ✅ ذخیره
[L1654] ✅ کارت بروزرسانی شد
[L1654] نام صاحب کارت تغییر کرد.
[L1654] 💳 مشاهده کارت
```

**Buttons:**
```
[ ✅ بله، تأیید می‌کنم ] → admin:paynocustok:{m[1]}
[ 💳 کارت‌ها و تنظیمات ] → admin:paycfg
[ ✅ ذخیره ] → admin:cardsave
[ 💳 مشاهده کارت ] → admin:card:{m[1]}
```

#### bad()
**File:** `src/lib/bot/admin.ts`

```
[L1614] ⚠️ مقدار نامعتبر
[L1614] فقط عدد بفرستید.
[L3746] ⚠️ اطلاعات نامعتبر است
[L3746] ۴ خط را دوباره ارسال کنید.
```

#### ordersHome()
**File:** `src/lib/bot/admin.ts`

```
[L1668] 🧾 مدیریت سفارش‌ها
[L1668] پیگیری و مدیریت سفارش‌های کاربران.
[L1669] 🧾
[L1669] کل سفارش‌ها
[L1669] 💵
[L1669] پرداخت‌شده
[L1669] 🟡
[L1669] در حال پردازش
[L1669] ✅
[L1669] تکمیل‌شده
[L1669] 🔴
[L1669] ناموفق
[L1670] هنوز سفارشی ثبت نشده است.
[L1670] {fa(failed)} سفارش ناموفق نیازمند بررسی است.
[L1670] {fa(proc)} سفارش در حال پردازش است.
[L1670] همه سفارش‌ها با موفقیت پردازش شده‌اند.
[L1671] 📋 همه سفارش‌ها
[L1671] 💵 پرداخت‌شده
[L1671] 🟡 در حال پردازش
[L1671] 🔴 ناموفق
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
[L1675] 📋 همه سفارش‌ها
[L1675] 💵 سفارش‌های پرداخت‌شده
[L1675] 🟡 سفارش‌های در حال پردازش
[L1675] 🔴 سفارش‌های ناموفق
```

#### ordersList()
**File:** `src/lib/bot/admin.ts`

```
[L1686] 🧾 سفارش‌ها
[L1686] فهرست سفارش‌ها، جدیدترین اول.
[L1687] برای مشاهده جزئیات روی هر سفارش بزنید.
[L1687] سفارشی در این بخش وجود ندارد.
```

**Buttons:**
```
[ {orderItemLabel(s.publicId, s.status)} ] → admin:o:{s.id}
```

#### orderDetail()
**File:** `src/lib/bot/admin.ts`

```
[L1697] ℹ️ سفارش پیدا نشد
[L1697] سفارش مورد نظر در سیستم وجود ندارد.
[L1700] 📦 جزئیات سرویس
[L1700] ↩️ لغو و بازگشت وجه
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
[L1704] 🟡
[L1704] در حال پردازش
[L1704] 🔴
[L1704] ناموفق
[L1704] ⚪
[L1704] متوقف
[L1704] ✅
[L1704] تکمیل‌شده
[L1705] ⚪
[L1705] ⚪
[L1705] ثبت نشده
[L1706] 🧾 جزئیات سفارش
[L1706] اطلاعات کامل این سفارش.
[L1707] 🆔
[L1707] شناسه
[L1707] 👤
[L1707] کاربر
[L1707] #{s.userId}
[L1707] 🖥
[L1707] سرور
[L1707] {esc(srv.flag)} {esc(srv.name)}
[L1708] 📶
[L1708] حجم
[L1708] 📅
[L1708] مدت
[L1708] {fa(s.durationDays)} روز
[L1708] 💵
[L1708] مبلغ
[L1708] ثبت نشده
[L1709] پرداخت
[L1709] راه‌اندازی
[L1709]  ({esc(s.provisioningError)})
[L1709] سفارش
[L1710] می‌توانید سفارش را لغو و مبلغ را به کیف پول کاربر برگردانید.
[L1711] این سفارش ناموفق بوده است.
[L1711] این سفارش پردازش شده است.
```

#### RS()
**File:** `src/lib/bot/admin.ts`

```
[L1716] {emoji} {label}: {typeof value === "number" ? fa(value) : value || "—"}
```

#### tkE()
**File:** `src/lib/bot/admin.ts`

```
[L1717] ⚪
```

#### PRIO_E()
**File:** `src/lib/bot/admin.ts`

```
[L1719] ⚪
[L1719] 🟡
[L1719] 🟠
[L1719] 🔴
```

#### prioE()
**File:** `src/lib/bot/admin.ts`

```
[L1720] ⚪
```

#### thisTicket()
**File:** `src/lib/bot/admin.ts`

```
[L1722] 📋 همین درخواست
```

**Buttons:**
```
[ 📋 همین درخواست ] → admin:t:{id}
```

#### TM()
**File:** `src/lib/bot/admin.ts`

```
[L1726] <b>{title.slice(0, space)} {title.slice(space + 1)}</b>
[L1727] <blockquote>{esc(quote)}</blockquote>
```

#### ticketCodeRow()
**File:** `src/lib/bot/admin.ts`

```
[L1729] 🔖
[L1729] کد درخواست
```

#### ticketSavedKb()
**File:** `src/lib/bot/admin.ts`

```
[L1731] 📋 درخواست بعدی
```

**Buttons:**
```
[ 📋 درخواست بعدی ] → admin:tnext
```

#### ticketNotFound()
**File:** `src/lib/bot/admin.ts`

```
[L1732] ⚠️ درخواست یافت نشد
[L1732] این درخواست حذف شده یا قابل دسترس نیست.
[L1732] به فهرست درخواست‌ها برگردید.
```

#### ticketNotFoundKb()
**File:** `src/lib/bot/admin.ts`

```
[L1733] 📋 درخواست‌ها
```

**Buttons:**
```
[ 📋 درخواست‌ها ] → admin:sup
```

#### ticketWaiting()
**File:** `src/lib/bot/admin.ts`

```
[L1737] {fa(minutes)} دقیقه
[L1737] {fa(Math.floor(minutes / 60))} ساعت
[L1737] {fa(Math.floor(minutes / 1440))} روز
```

#### btn()
**File:** `src/lib/bot/admin.ts`

```
[L1746] {tkE(s)} {tkL(s)}
```

**Buttons:**
```
[ {tkE(s)} {tkL(s)} ] → admin:tl:{s}:0
```

#### supportHome()
**File:** `src/lib/bot/admin.ts`

```
[L1747] <b>💬 مرکز پشتیبانی</b>

مدیریت درخواست‌های پشتیبانی کاربران.
یکی از وضعیت‌ها را انتخاب کنید.

💡 در صورت وجود درخواست جدید، اطلاع داده می‌شود.
```

#### tWhen()
**File:** `src/lib/bot/admin.ts`

```
[L1752] ‏{JTIME.format(d)} | {JDATE.format(d)}
```

#### ticketsList()
**File:** `src/lib/bot/admin.ts`

```
[L1760] <b>{tkE(status)} درخواست‌های {tkL(status)}</b>
[L1761] {title}

درخواستی در این وضعیت وجود ندارد.
[L1764] ⬅️ قبلی
[L1764] admin:tl:{status}:{page - 1}
[L1765] ➡️ بعدی
[L1765] admin:tl:{status}:{page + 1}
[L1766] {title}

تعداد: <b>{fa(total)}</b>
صفحه: {fa(page + 1)} از {fa(Math.max(1, Math.ceil(total / TPAGE)))}
[L1767] {t.publicId} | {cut15(nm.get(t.userId) ?? "—")} | {JTIME.format(t.createdAt)}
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
[L1771] ✍️ پاسخ
[L1771] ⏳ در حال بررسی
[L1771] ✅ حل‌شده
[L1771] ⚪ بستن
[L1772] 👤 پروفایل کاربر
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
[L1790] <b>🎫 درخواست {t.publicId}</b>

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
[L1797] ℹ️ درخواست پیدا نشد
[L1797] درخواست مورد نظر در سیستم وجود ندارد.
```

#### userHomeKb()
**File:** `src/lib/bot/admin.ts`

```
[L1798] 🏠 منوی اصلی
```

**Buttons:**
```
[ 🏠 منوی اصلی ] → menu:home
```

#### notifyAdminsNewTicket()
**File:** `src/lib/bot/admin.ts`

```
[L1802] 🎫 درخواست پشتیبانی جدید
[L1802] یک کاربر درخواست پشتیبانی جدید ثبت کرد.
[L1803] 👤
[L1803] کاربر
[L1803] 📌
[L1803] موضوع
[L1803] 📅
[L1803] ثبت
[L1804] <blockquote>{esc(ticket.description.slice(0, 500))}</blockquote>
[L1805] برای پاسخ، از «🎫 پشتیبانی» در پنل مدیریت اقدام کنید.
[L1806] 🎫 مشاهده درخواست
```

**Buttons:**
```
[ 🎫 مشاهده درخواست ] → admin:t:{ticket.id}
```

#### handleTicketUserCallback()
**File:** `src/lib/bot/admin.ts`

```
[L1836] (resolved,closed)
```

#### handleTicketFollowupText()
**File:** `src/lib/bot/admin.ts`

```
[L1852] 

[کاربر - {when(new Date()).replace("\u200F", "")}]: {text.slice(0, 3000)}
[L1855] ✅
[L1855] پیام شما ارسال شد
[L1855] پیام شما به تیم پشتیبانی اضافه شد.
[L1855] 📌 نوع مشکل : {supportEscape(supportType(t.subject, "fa"))}
[L1855] به‌زودی پاسخ داده می‌شود.
```

#### trVol()
**File:** `src/lib/bot/admin.ts`

```
[L1862] {fa(Math.round(gb * 1024))} مگابایت
[L1862] {fa(gb)} گیگابایت
```

#### trialHome()
**File:** `src/lib/bot/admin.ts`

```
[L1868] <b>🎁 تست رایگان</b>
[L1868] <i>تجربه‌ی رایگان برای جذب کاربران جدید</i>
[L1869] 📌 وضعیت: {st.enabled ? "🟢 فعال" : "⚪ غیرفعال"}
[L1869] 📦 حجم: {trVol(st.volumeGb)}
[L1869] ⏳ اعتبار: {fa(st.durationDays)} روز
[L1869] 🌍 سرور: {s ? esc(s.name) : "تعیین نشده"}
[L1869] 📈 تست‌های فعال‌شده: {fa(st.totalClaimed)}
[L1870] برای فعال‌سازی، ابتدا یک سرور تست انتخاب کنید.
[L1870] برای شروع، قابلیت را فعال کنید.
[L1870] برای تغییر تنظیمات، از دکمه‌های زیر استفاده کنید.
[L1871] 🌍 تغییر سرور
[L1871] ✏️ حجم و مدت
[L1871] ⚪ غیرفعال کردن
[L1871] 🟢 فعال کردن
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
[L1877] 🌍 تغییر سرور تست
[L1877] هنوز سروری ثبت نشده است.
[L1878] 🌍 تغییر سرور تست
[L1878] سروری که سرویس‌های تست روی آن ساخته می‌شوند را انتخاب کنید.
[L1879] {s.enabled ? "🟢" : "⚪"} {s.flag} {s.name}
```

**Buttons:**
```
[ {s.enabled ? "🟢" : "⚪"} {s.flag} {s.name} ] → admin:trset:{s.id}
```

#### nt()
**File:** `src/lib/bot/admin.ts`

```
[L1885] 💡 نکته: {t}
```

#### dcValue()
**File:** `src/lib/bot/admin.ts`

```
[L1889] {fa(c.discountValue)}٪
```

#### dcTypeText()
**File:** `src/lib/bot/admin.ts`

```
[L1890] درصدی {fa(v)}٪
[L1890] مبلغ ثابت {money(v)}
```

#### dcExpiry()
**File:** `src/lib/bot/admin.ts`

```
[L1892] بدون انقضا
```

#### dcCap()
**File:** `src/lib/bot/admin.ts`

```
[L1893] ندارد
[L1893] بدون سقف
```

#### dcMin()
**File:** `src/lib/bot/admin.ts`

```
[L1894] بدون حداقل
```

#### dcLimit()
**File:** `src/lib/bot/admin.ts`

```
[L1895] نامحدود
```

#### dcPerUser()
**File:** `src/lib/bot/admin.ts`

```
[L1896] {fa(v)} بار
[L1896] نامحدود
```

#### dcStatus()
**File:** `src/lib/bot/admin.ts`

```
[L1897] ⚪ منقضی
[L1897] 🟢 فعال
[L1897] ⚪ غیرفعال
```

#### DC_CANCEL()
**File:** `src/lib/bot/admin.ts`

```
[L1898] ❌ انصراف
```

**Buttons:**
```
[ ❌ انصراف ] → admin:dccx
```

#### DC_CANCELLED()
**File:** `src/lib/bot/admin.ts`

```
[L1899] ❌ عملیات لغو شد.
[L1899] ↩️ بازگشت
```

**Buttons:**
```
[ ↩️ بازگشت ] → admin:dc
```

#### DC_DASH()
**File:** `src/lib/bot/admin.ts`

```
[L1900] ↩️ داشبورد
```

**Buttons:**
```
[ ↩️ داشبورد ] → admin:dc
```

#### DC_TO_LIST()
**File:** `src/lib/bot/admin.ts`

```
[L1901] ↩️ بازگشت
```

**Buttons:**
```
[ ↩️ بازگشت ] → admin:dcl:l:0
```

#### DC_NOT_FOUND()
**File:** `src/lib/bot/admin.ts`

```
[L1903] ℹ️ کد پیدا نشد
[L1903] این کد تخفیف وجود نداره یا حذف شده.
[L1903] از لیست کدها یکی دیگه رو انتخاب کن.
```

#### DC_EXPIRED_STATE()
**File:** `src/lib/bot/admin.ts`

```
[L1904] ⌛ زمان ساخت تمام شد
[L1904] اطلاعات این مرحله دیگه در دسترس نیست و چیزی ذخیره نشد.
[L1904] از «➕ ساخت کد جدید» دوباره شروع کن.
```

#### DC_ERR()
**File:** `src/lib/bot/admin.ts`

```
[L1907] ❌ کد تکراری
[L1907] کدی با این نام قبلاً ثبت شده.
[L1907] یه متن دیگه بفرست یا «🎲 ساخت تصادفی» رو بزن.
[L1908] ❌ مقدار نامعتبر
[L1908] درصد باید عددی بین ۱ تا ۱۰۰ باشه.
[L1908] عدد رو انگلیسی یا فارسی بفرست، بدون حرف و فاصله.
[L1909] ❌ مقدار نامعتبر
[L1909] مبلغ باید یک عدد مثبت به تومان باشه.
[L1909] عدد رو انگلیسی یا فارسی بفرست، بدون حرف و فاصله.
[L1910] ❌ مقدار نامعتبر
[L1910] مقدار باید یک عدد مثبت باشه.
[L1910] عدد رو انگلیسی یا فارسی بفرست، بدون حرف و فاصله.
[L1911] ❌ تاریخ نامعتبره
[L1911] تاریخ باید در آینده و با فرمت شمسی باشه.
[L1911] مثال درست: 1405/08/15
[L1912] ❌ کد نامعتبر
[L1912] کد فقط می‌تونه حروف انگلیسی و عدد باشه (۳ تا ۲۰ کاراکتر).
[L1912] مثال درست: NEW20
[L1913] ❌ نوع نامعتبر
[L1913] نوع تخفیف باید درصدی یا مبلغ ثابت باشه.
[L1913] یکی از دکمه‌ها رو بزن یا «درصدی» / «ثابت» بفرست.
[L1914] ℹ️ از دکمه‌ها استفاده کن
[L1914] برای این مرحله یکی از دکمه‌های پیام قبلی رو بزن.
[L1914] برای خروج «❌ انصراف» رو بزن.
```

#### DC_PREV()
**File:** `src/lib/bot/admin.ts`

```
[L1991] ⬅️ قبلی
```

**Buttons:**
```
[ ⬅️ قبلی ] → admin:dcwb
```

#### DC_NONE()
**File:** `src/lib/bot/admin.ts`

```
[L1993] انتخاب نشده
```

#### dcValueText()
**File:** `src/lib/bot/admin.ts`

```
[L1994] {fa(v)}٪
[L1994] {fa(v)} تومان
```

#### dcTypeLabel()
**File:** `src/lib/bot/admin.ts`

```
[L1995] درصدی
[L1995] مبلغ ثابت
```

#### dcUsesText()
**File:** `src/lib/bot/admin.ts`

```
[L1996] {fa(v)} بار
[L1996] ♾️ نامحدود
```

#### dcDaysText()
**File:** `src/lib/bot/admin.ts`

```
[L1997] {fa(d.days)} روز
[L1997] ♾️ بدون انقضا
```

#### dcMinText()
**File:** `src/lib/bot/admin.ts`

```
[L1998] {fa(v)} تومان
[L1998] ♾️ بدون حداقل
```

#### dcStepMsg()
**File:** `src/lib/bot/admin.ts`

```
[L2001] 🧭 مرحله: {fa(n)} از {fa(6)}
[L2002] 🎟️ کد: {esc(d.code)}
[L2003] 💰 مقدار: {dcValueText(d.type, d.value)}
[L2005] {hint}
مقدار فعلی: {current}
[L2006] <b>{emoji} {title}</b>

{ask}

{lines.join("\n")}

💡 {tip}
```

#### dcStepView()
**File:** `src/lib/bot/admin.ts`

```
[L2012] 🎟️
[L2012] کد تخفیف
[L2012] کد تخفیف را بفرستید.
[L2012] 🎟️ کد: {DC_NONE}
[L2013] فقط حروف انگلیسی و عدد، مثال: <code>NEWYEAR20</code>
[L2013] <code>{esc(d.code!)}</code>
[L2014] 🎲 ساخت خودکار
[L2015] 🏷️
[L2015] نوع تخفیف
[L2015] نوع تخفیف را انتخاب کنید.
[L2015] 🏷️ نوع: {DC_NONE}
[L2016] درصدی روی کل مبلغ، ثابت یک مبلغ مشخص کم می‌کند.
[L2017] ٪ درصدی
[L2017] 💵 مبلغ ثابت
[L2020] 💰
[L2020] مقدار تخفیف
[L2020] درصد تخفیف را بفرستید.
[L2020] مبلغ تخفیف را به تومان بفرستید.
[L2021] 🏷️ نوع: {dcTypeLabel(d.type)}
[L2021] 💰 مقدار: {DC_NONE}
[L2022] عدد بین ۱ تا ۱۰۰، مثال: <code>20</code>
[L2022] مثال: <code>50000</code>
[L2024] 👥
[L2024] تعداد استفاده
[L2024] کد چند بار قابل استفاده باشد؟
[L2024] 👥 تعداد استفاده: {DC_NONE}
[L2025] مثال: <code>100</code>
[L2026] ♾️ نامحدود
[L2027] ⏳
[L2027] مدت اعتبار
[L2027] کد چند روز معتبر باشد؟
[L2027] ⏳ اعتبار: {DC_NONE}
[L2028] مثال: <code>30</code>
[L2029] ۷ روز
[L2029] ۳۰ روز
[L2029] ♾️ بدون انقضا
[L2030] 🛒
[L2030] حداقل مبلغ خرید
[L2030] حداقل مبلغ سفارش برای استفاده از کد را بفرستید.
[L2030] 🛒 حداقل خرید: {DC_NONE}
[L2031] به تومان، مثال: <code>100000</code>
[L2032] ♾️ بدون حداقل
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
[L2037] ⚠️ فقط حروف انگلیسی و عدد (۳ تا ۲۰ کاراکتر).
[L2038] ⚠️ این کد قبلاً ثبت شده است.
[L2039] ⚠️ عدد بین ۱ تا ۱۰۰ بفرستید.
[L2040] ⚠️ عدد معتبر بفرستید.
[L2041] ℹ️ از دکمه‌های زیر پیام استفاده کنید.
```

#### dcConfirmView()
**File:** `src/lib/bot/admin.ts`

```
[L2066] <b>✅ بررسی نهایی</b>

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
[L2074] ✅ ثبت کد
[L2074] ✏️ ویرایش
```

**Buttons:**
```
[ ✅ ثبت کد ] → admin:dcok
[ ✏️ ویرایش ] → admin:dccf
```

#### dcGo()
**File:** `src/lib/bot/admin.ts`

```
[L2096] admin:dcw:{step}:{ret ? 1 : 0}:{shown}:{dcPack(d)}
```

#### DC_QUICK_FIELDS()
**File:** `src/lib/bot/admin.ts`

```
[L2111] کد
[L2111] نوع
[L2111] مقدار
[L2111] حداقل سفارش
[L2111] ظرفیت
[L2111] انقضا
```

#### DC_QUICK_REASON()
**File:** `src/lib/bot/admin.ts`

```
[L2113] پیام باید ۶ بخش داشته باشه که با | از هم جدا شدن.
[L2114] فقط حروف انگلیسی و عدد، ۳ تا ۲۰ کاراکتر.
[L2115] نوع باید % یا T باشه.
[L2116] درصد باید عددی بین ۱ تا ۱۰۰ باشه.
[L2117] مبلغ باید یک عدد مثبت باشه.
[L2118] مقدار باید عدد یا - باشه.
[L2119] تاریخ باید در آینده و با فرمت شمسی باشه، یا - بفرست.
```

#### dcQuickErrorText()
**File:** `src/lib/bot/admin.ts`

```
[L2143] ❌ خطا در ثبت
[L2143] خط {fa(e.field)} ({DC_QUICK_FIELDS[e.field - 1]}): {e.reason}
[L2143] پیام رو اصلاح کن و دوباره بفرست.
```

#### DC_QUICK_PROMPT()
**File:** `src/lib/bot/admin.ts`

```
[L2144] ⚡ ساخت سریع
[L2144] اطلاعات رو با | جدا کن و در یک پیام بفرست:
<code>کد | نوع | مقدار | حداقل سفارش | ظرفیت | انقضا</code>
[L2145] مثال: <code>NEW20 | % | 20 | 50000 | 200 | 1405/08/15</code>
[L2145] نوع: % برای درصدی و T برای مبلغ ثابت. برای مواردی که نمی‌خوای، - بفرست.
```

#### discountHome()
**File:** `src/lib/bot/admin.ts`

```
[L2152] 🎟 تخفیف‌ها
[L2152] <i>کدهای هدیه برای جذب مشتری و تشویق به خرید</i>
[L2153] 📌 فعال: {fa(st.activeCount)}
[L2153] ⚪ غیرفعال: {fa(st.inactiveCount)}
[L2154] 📊 استفاده‌شده: {fa(st.totalUsages)} بار
[L2154] 💰 مجموع تخفیف: {money(st.totalDiscountedToman)}
[L2155] کدهای منقضی‌شده خودکار غیرفعال می‌شن.
[L2156] ➕ ساخت کد جدید
[L2156] 📋 لیست کدها
```

**Buttons:**
```
[ ➕ ساخت کد جدید ] → admin:dcnew
[ 📋 لیست کدها ] → admin:dcl:l:0
```

#### DC_FILTER()
**File:** `src/lib/bot/admin.ts`

```
[L2160] همه
[L2160] 🟢 فعال
[L2160] ⚪ غیرفعال
```

#### dcListRow()
**File:** `src/lib/bot/admin.ts`

```
[L2162] {dcActive(c) ? "🟢" : "⚪"} {code(c.code)} — {dcValue(c)} — {fa(c.usedCount)}/{c.usageLimit ? fa(c.usageLimit) : "∞"}{dcExpired(c) ? " — منقضی" : ""}
```

#### discountList()
**File:** `src/lib/bot/admin.ts`

```
[L2171] ◀️ قبلی
[L2171] admin:dcl:{kind}:{p - 1}
[L2172] بعدی ▶️
[L2172] admin:dcl:{kind}:{p + 1}
[L2173] 📋 لیست کدها (صفحه {fa(p + 1)} از {fa(total)})
[L2173] 🔎 فیلتر: {label}
[L2174] کدی با این فیلتر وجود نداره.
[L2175] روی هر کد بزن تا جزئیات و مدیریتش باز بشه.
[L2175] از «➕ ساخت کد جدید» در داشبورد یه کد بساز.
[L2177] همه
[L2177] 🟢 فعال
[L2177] ⚪ غیرفعال
[L2178] {dcActive(c) ? "🟢" : "⚪"} {c.code}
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
[L2183] 🎟 کد {esc(c.code)}
[L2184] 📊 نوع: {dcTypeText(c.discountType, c.discountValue)}
[L2185] 🔝 سقف تخفیف: {dcCap(c.discountType, c.maxDiscountToman)}
[L2186] 🛒 حداقل سفارش: {dcMin(c.minOrderToman)}
[L2187] 🔢 استفاده: {fa(c.usedCount)} از {dcLimit(c.usageLimit)}
[L2188] 👤 هر کاربر: {dcPerUser(c.usageLimitPerUser)}
[L2189] ⏳ انقضا: {dcExpiry(c.expiresAt)}
[L2190] 📌 وضعیت: {dcStatus(c)}
[L2191] غیرفعال‌کردن موقتیه و آمار حفظ می‌شه، ولی حذف دائمیه.
```

#### discountDetailKb()
**File:** `src/lib/bot/admin.ts`

```
[L2194] 📊 آمار
[L2194] ✏️ ویرایش
[L2195] ⚪ غیرفعال کردن
[L2195] 🟢 فعال کردن
[L2195] 🗑 حذف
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
[L2206] @{esc(r.username)}
[L2206] #{fa(r.userId)}
```

#### discountStats()
**File:** `src/lib/bot/admin.ts`

```
[L2207] 📊 آمار کد {esc(c.code)}
[L2208] 🔢 تعداد استفاده: <b>{fa(s.count)} بار</b>
[L2209] 💰 مجموع تخفیف داده‌شده: <b>{money(s.discountedToman)}</b>
[L2210] 🛒 مجموع فروش با این کد: <b>{money(s.salesToman)}</b>
[L2212] 🕒 آخرین استفاده‌ها:
[L2213] {who(r)} — {day(r.createdAt)} — {money(r.discountToman)}
[L2213] هنوز استفاده‌ای ثبت نشده.
[L2214] فقط سفارش‌های پرداخت‌شده حساب می‌شن.
[L2214] ↩️ بازگشت
```

**Buttons:**
```
[ ↩️ بازگشت ] → admin:dc1:{c.id}
```

#### DC_FIELD_LABEL()
**File:** `src/lib/bot/admin.ts`

```
[L2218] مقدار
[L2218] سقف
[L2218] حداقل سفارش
[L2218] ظرفیت
[L2218] محدودیت کاربر
[L2218] انقضا
```

#### dcEditMenu()
**File:** `src/lib/bot/admin.ts`

```
[L2220] ✏️ ویرایش کد {esc(c.code)}
[L2220] کدوم بخش رو تغییر بدم؟
[L2220] متن کد و نوع تخفیف قابل تغییر نیستن.
[L2221] 💰 مقدار
[L2221] 🔝 سقف
[L2222] 🛒 حداقل سفارش
[L2222] 🔢 ظرفیت
[L2223] 👤 محدودیت کاربر
[L2223] ⏳ انقضا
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
[L2228] درصد جدید رو بفرست (۱ تا ۱۰۰):
[L2228] مبلغ جدید رو به تومان بفرست:
[L2229] سقف جدید تخفیف رو به تومان بفرست:
[L2229] حداقل مبلغ سفارش رو به تومان بفرست:
[L2230] ظرفیت کل جدید رو بفرست:
[L2230] هر کاربر چند بار بتونه استفاده کنه؟
[L2230] مدت اعتبار جدید رو انتخاب کن یا تاریخ شمسی بفرست:
[L2231] مثال درست: 1405/08/15
[L2231] استفاده‌های قبلی تغییری نمی‌کنن.
[L2231] عدد رو انگلیسی یا فارسی بفرست، بدون حرف و فاصله.
[L2232] ❌ انصراف
[L2234] ♾ بدون سقف
[L2235] 0️⃣ بدون حداقل
[L2236] ♾ نامحدود
[L2237] 1 بار
[L2237] 2 بار
[L2237] 3 بار
[L2237] ♾ نامحدود
[L2238] ۷ روز
[L2238] ۳۰ روز
[L2238] ♾ بدون انقضا
[L2240] ✏️ ویرایش {DC_FIELD_LABEL[f]}
[L2240] 🎟 کد: {code(c.code)}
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
[L2264] ✅ ویرایش انجام شد
[L2264] {DC_FIELD_LABEL[f]} کد {code(c.code)} به {dcFieldCurrent(c, f)} تغییر کرد.
[L2264] استفاده‌های قبلی تغییری نمی‌کنن.
[L2265] ↩️ بازگشت
```

**Buttons:**
```
[ ↩️ بازگشت ] → admin:dc1:{c.id}
```

#### dcCreatedView()
**File:** `src/lib/bot/admin.ts`

```
[L2267] ✅ کد ساخته شد
[L2267] کد {code(c.code)} فعال شد و آماده‌ی استفاده‌ست.
[L2267] متن کد رو برای مشتری‌ها بفرست.
[L2268] 📋 لیست کدها
[L2268] ➕ ساخت کد دیگر
```

**Buttons:**
```
[ 📋 لیست کدها ] → admin:dcl:l:0
[ ➕ ساخت کد دیگر ] → admin:dcnew
```

#### no()
**File:** `src/lib/bot/admin.ts`

```
[L2276] ⚠️ حساب مدیر پیدا نشد
[L2276] ابتدا /start را ارسال کنید.
```

#### gone()
**File:** `src/lib/bot/admin.ts`

```
[L2281] ➕ ساخت کد جدید
```

**Buttons:**
```
[ ➕ ساخت کد جدید ] → admin:dcnew
```

#### discountRoute()
**File:** `src/lib/bot/admin.ts`

```
[L2344] ℹ️ عملیات تکراری
[L2344] این کد قبلاً ثبت شده یا پیش‌نویسش پیدا نشد.
[L2344] از داشبورد وضعیت کدها رو ببین.
[L2354] ❌ خطا در ثبت
[L2354] ذخیره‌ی کد تخفیف انجام نشد.
[L2354] دوباره تلاش کن؛ اطلاعات واردشده حفظ شده.
[L2355] 🔁 تلاش دوباره
[L2360] <b>✅ کد تخفیف ساخته شد</b>

🎟️ کد: <code>{esc(dc.code)}</code>
💰 مقدار: {dcValueText(input.discountType, input.discountValue)}

💡 کد را به کاربران بدهید تا هنگام خرید وارد کنند.
[L2361] 🎟️ ساخت کد دیگر
[L2361] ↩️ بازگشت
[L2405] ❌ کد منقضی شده
[L2405] کد {code(dc.code)} منقضی شده و فعال نمی‌شه.
[L2405] اول از «✏️ ویرایش» تاریخ انقضا رو تمدید کن.
[L2406] ⏳ ویرایش انقضا
[L2406] ↩️ بازگشت
[L2412] ⚠️ غیرفعال کردن کد
[L2412] آیا از غیرفعال کردن کد {code(dc.code)} مطمئنی؟
[L2412] کاربران دیگه نمی‌تونن این کد رو استفاده کنن؛ هر وقت خواستی دوباره فعالش کن.
[L2413] ⚪ تأیید غیرفعال‌سازی
[L2413] ❌ انصراف
[L2434] ⚠️ حذف کد {esc(dc.code)}
[L2434] مطمئنی می‌خوای این کد رو حذف کنی؟
[L2435] حذف قابل بازگشت نیست. اگه فقط می‌خوای موقتاً کار نکنه، «غیرفعال کردن» بهتره.
[L2436] ✅ بله، حذف کن
[L2436] ❌ انصراف
[L2443] ✅ کد حذف شد
[L2443] کد {code(dc?.code ?? "")} برای همیشه حذف شد.
[L2443] سوابق استفاده‌های قبلی در گزارش‌ها باقی می‌مونه.
[L2444] 📋 لیست کدها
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
[L2495] ➕ ساخت کد جدید
```

**Buttons:**
```
[ ➕ ساخت کد جدید ] → admin:dcnew
```

#### thankYouHome()
**File:** `src/lib/bot/admin.ts`

```
[L2501] 🎉 پیام تشکر بعد از خرید
[L2501] مدیریت پیامی که بعد از هر خرید موفق برای کاربر ارسال می‌شود.
[L2502] 🖼️
[L2502] تصویر
[L2502] تنظیم شده
[L2502] تنظیم نشده
[L2503] 📝
[L2503] متن
[L2503] تنظیم شده
[L2503] تنظیم نشده
[L2504] 🟢
[L2504] ⚪
[L2504] وضعیت
[L2504] فعال
[L2504] غیرفعال
[L2505] برای ویرایش، روی دکمه مربوطه بزنید.
[L2506] 🖼️ تغییر تصویر
[L2506] 📝 ویرایش متن
[L2507] 👁️ پیش‌نمایش
[L2507] ⚪ غیرفعال کردن
[L2507] 🟢 فعال کردن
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
[L2518] ⚠️ متن بیش از حد طولانی است
[L2518] وقتی تصویر فعال است، حداکثر {fa(CAPTION_LIMIT)} کاراکتر مجاز است.
[L2518] متن را کوتاه‌تر کنید یا تصویر را حذف کنید.
[L2523] ✅ تصویر بروزرسانی شد
[L2523] تصویر پیام تشکر تغییر کرد.
```

#### broadcastKb()
**File:** `src/lib/bot/admin.ts`

```
[L2528] 📢 ارسال اعلان
[L2528] 📊 گزارش ارسال
```

**Buttons:**
```
[ 📢 ارسال اعلان ] → admin:bcnew
[ 📊 گزارش ارسال ] → admin:bcrep
```

#### statusLabel()
**File:** `src/lib/bot/admin.ts`

```
[L2530] فعال
[L2530] غیرفعال
```

#### growthText()
**File:** `src/lib/bot/admin.ts`

```
[L2534] 🎯 تشویقی
[L2534] ابزارهایی برای جذب مشتری جدید و ترغیب او به خرید.
[L2535] 🎟 کدهای تخفیف فعال: {fa(v.activeCodes)} کد
[L2536] 🧪 تست رایگان: {statusLabel(v.trialEnabled)}
[L2537] 🎁 دعوت دوستان: {statusLabel(v.referralEnabled)}
[L2538] با دعوت، تخفیف و تست رایگان، مشتری بیشتری جذب کنید.
```

#### commsText()
**File:** `src/lib/bot/admin.ts`

```
[L2543] 📣 اطلاع‌رسانی
[L2543] پیام‌هایی که کاربران از ربات شما می‌بینند را از این‌جا بسازید و به‌روزرسانی کنید.
[L2544] 🎉 پیام تشکر: {statusLabel(v.thankYouEnabled)}
[L2545] 📢 آخرین اعلان: {v.lastBroadcast ? ago(v.lastBroadcast, now) : "هنوز ارسال نشده"}
[L2546] 📌 عضویت اجباری: {statusLabel(v.forcedEnabled)}
[L2547] لحن و ظاهر این پیام‌ها، تصویر ربات شما نزد مشتریان است.
```

#### growthHome()
**File:** `src/lib/bot/admin.ts`

```
[L2555] 🎟 تخفیف‌ها
[L2555] 🧪 تست رایگان
[L2555] 🎁 دعوت دوستان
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
[L2567] 🎉 پیام تشکر
[L2567] 📢 اعلان همگانی
[L2567] 📌 عضویت اجباری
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
[L2574] 📢 مرکز اعلان‌ها
[L2574] ارسال پیام همگانی به کاربران ربات.
[L2575] 📢
[L2575] اعلان‌های ارسال‌شده امروز
[L2575] 👤
[L2575] دریافت‌کنندگان
[L2575] ❌
[L2575] ناموفق
[L2576] ارسال همگانی پس از تأیید شما شروع می‌شود.
```

#### AUD()
**File:** `src/lib/bot/admin.ts`

```
[L2579] همه کاربران
[L2579] دارای سرویس
[L2579] بدون سرویس
```

#### RL()
**File:** `src/lib/bot/admin.ts`

```
[L2588] {emoji} {label}: {value}
```

#### onOff()
**File:** `src/lib/bot/admin.ts`

```
[L2589] 🟢
[L2589] ⚪
```

#### refAmountPrompt()
**File:** `src/lib/bot/admin.ts`

```
[L2590] ⚠️ مبلغ نامعتبر
[L2590] ✏️ مبلغ پاداش
[L2590] مبلغ واردشده قابل قبول نیست.
[L2590] مبلغ جدید را به تومان بفرستید.
[L2591] 🎁
[L2591] مبلغ فعلی
[L2591] مبلغ غیرمنفی به تومان؛ صفر بدون پاداش.
```

#### referralsHome()
**File:** `src/lib/bot/admin.ts`

```
[L2595] 🎁 سیستم دعوت
[L2595] آمار دعوت کاربران و پاداش‌ها.
[L2596] برنامه‌ی پاداش
[L2596] فعال
[L2596] غیرفعال
[L2597] 🎁
[L2597] پاداش هر دعوت
[L2598] 👤
[L2598] کل دعوت‌ها
[L2598] ✅
[L2598] پاداش پرداخت‌شده
[L2599] ⏳
[L2599] بدون پاداش
[L2599] 💰
[L2599] مجموع پاداش
[L2600] پاداش هنگام عضویت دوست، خودکار به کیف پول دعوت‌کننده اضافه می‌شود.
[L2601] 👤 دعوت‌کنندگان
[L2601] 💵 پاداش‌ها
[L2601] ⚙️ تنظیمات پاداش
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
[L2606] ⚙️ تنظیمات پاداش
[L2606] مبلغ و وضعیت برنامه‌ی پاداش دعوت.
[L2607] وضعیت
[L2607] فعال
[L2607] غیرفعال
[L2608] 🎁
[L2608] مبلغ پاداش
[L2609] 👤
[L2609] شرط پرداخت
[L2609] عضویت دوست
[L2610] پاداش هنگام عضویت دوست با لینک دعوت، فقط یک بار و خودکار پرداخت می‌شود.
[L2611] ✏️ تغییر مبلغ پاداش
[L2611] ⚪ غیرفعال کردن
[L2611] 🟢 فعال کردن
```

**Buttons:**
```
[ ✏️ تغییر مبلغ پاداش ] → admin:refsetamt
[ {st.enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} ] → admin:refsettgl
```

#### KEYCAP()
**File:** `src/lib/bot/admin.ts`

```
[L2614] 🔟
```

#### row()
**File:** `src/lib/bot/admin.ts`

```
[L2621] 🟢
[L2621] 🔴
[L2621] فعال
[L2621] غیرفعال
```

#### securityHome()
**File:** `src/lib/bot/admin.ts`

```
[L2622] 🔐 امنیت
[L2622] وضعیت تنظیمات امنیتی سیستم.
[L2623] احراز هویت مدیر
[L2623] بررسی Telegram ID
[L2623] ثبت فعالیت‌ها
[L2623] اطلاعات حساس
[L2624] 🟢
[L2624] 🔴
[L2624] وضعیت کلی
[L2624] ایمن
[L2624] نیازمند بررسی
[L2625] همه تنظیمات امنیتی در وضعیت مطلوب هستند.
[L2625] برخی تنظیمات امنیتی نیازمند بررسی هستند.
[L2626] 🔎 بررسی امنیت
[L2626] 📋 فعالیت مدیر
```

**Buttons:**
```
[ 🔎 بررسی امنیت ] → admin:secchk
[ 📋 فعالیت مدیر ] → admin:audit:0
```

#### securityCheck()
**File:** `src/lib/bot/admin.ts`

```
[L2633] رمز وب‌هوک
[L2634] کلید رمزگذاری
[L2637] 🔎 بررسی امنیت
[L2637] نتیجه بررسی تنظیمات حساس.
[L2637] ✅
[L2637] ❌
[L2637] تنظیم شده
[L2637] تنظیم نشده
[L2638] همه موارد به‌درستی تنظیم شده‌اند.
[L2638] موارد تنظیم‌نشده را تکمیل کنید.
```

**Buttons:**
```
[ 🔄 بروزرسانی ] → admin:secchk
```

#### target()
**File:** `src/lib/bot/admin.ts`

```
[L2647]  · کاربر {code(x.target_id)}
[L2647]  · {code(String(x.target_id).slice(0, 8))}
```

#### auditPage()
**File:** `src/lib/bot/admin.ts`

```
[L2648] 📅 {shortWhen(new Date(x.created_at))} · {esc(x.action)}{target(x)}
[L2649] 📋 فعالیت مدیر
[L2649] گزارش ثبت فعالیت‌های حساس.
[L2649] 📄
[L2649] صفحه
[L2649] {fa(page + 1)} از {fa(pages(total))}
[L2650] فعالیتی ثبت نشده است.
```

#### GENERIC_ERROR()
**File:** `src/lib/bot/admin.ts`

```
[L2672] ❌ عملیات انجام نشد
[L2672] خطایی در پردازش درخواست رخ داد.
[L2672] لطفاً دوباره تلاش کنید.
```

#### ask()
**File:** `src/lib/bot/admin.ts`

```
[L2681] ⚠️ حساب مدیر پیدا نشد
[L2681] ابتدا /start را ارسال کنید.
```

#### route()
**File:** `src/lib/bot/admin.ts`

```
[L2710] ⚠️ غیرفعال کردن پشتیبانی
[L2710] آیا مطمئنید؟ کاربران دیگر دکمهٔ «ارتباط با پشتیبانی» را نمی‌بینند.
[L2711] 👤
[L2711] آیدی فعلی
[L2711] تنظیم نشده
[L2711] هر وقت می‌توانید دوباره فعالش کنید.
[L2712] ⚪ تأیید غیرفعال‌سازی
[L2731] 🔎 جست‌وجو
[L2731] نوع جست‌وجو را انتخاب کنید.
[L2732] 👥 کاربر
[L2732] 📦 سرویس / سفارش
[L2735] ❌ عملیات لغو شد
[L2735] هیچ تغییری اعمال نشد.
[L2742] 🚪 خروج از پنل
[L2742] از پنل مدیریت خارج شدید.
[L2742] برای ورود دوباره از دستور /admin استفاده کنید.
[L2757] 🧾 تراکنش‌های کاربر
[L2757] فهرست تراکنش‌های {payUserName(u)}.
[L2767] ✅ زبان تغییر کرد
[L2767] زبان کاربر بروزرسانی شد.
[L2767] 🌐
[L2767] زبان جدید
[L2767] فارسی
[L2773] ✉️ ارسال پیام به کاربر
[L2773] متن پیام برای {payUserName(u)} را ارسال کنید.
[L2773] پیام با عنوان «پیام از مدیریت ApexNet» ارسال می‌شود.
[L2780] ⚠️ عملیات ممکن نیست
[L2780] این عملیات برای این کاربر قابل انجام نیست.
[L2780] مسدودسازی مدیر سیستم امکان‌پذیر نیست.
[L2783] ⚠️ مسدود کردن کاربر
[L2783] آیا از مسدودسازی {payUserName(u)} مطمئن هستید؟
[L2783] کاربر مسدود دیگر به ربات دسترسی نخواهد داشت.
[L2784] 🚫 تأیید مسدودسازی
[L2785] 🔓 رفع مسدودی کاربر
[L2785] آیا از رفع مسدودی {payUserName(u)} مطمئن هستید؟
[L2785] کاربر دوباره به ربات دسترسی خواهد داشت.
[L2786] 🔓 تأیید رفع مسدودی
[L2793] ⚠️ عملیات ممکن نیست
[L2793] این عملیات برای این کاربر قابل انجام نیست.
[L2793] مسدودسازی مدیر سیستم امکان‌پذیر نیست.
[L2801] ⚠️ حساب مسدود شد
[L2801] حساب ApexNet شما توسط مدیریت مسدود شد.
[L2802] ✅ حساب فعال شد
[L2802] حساب ApexNet شما دوباره فعال شد.
[L2804] ✅ عملیات انجام شد
[L2804] وضعیت کاربر بروزرسانی شد.
[L2804] ⚪
[L2804] 🟢
[L2804] وضعیت جدید
[L2804] مسدود
[L2804] فعال
[L2811] ➕ افزایش موجودی
[L2811] ➖ کاهش موجودی
[L2811] مبلغ را به تومان ارسال کنید.
[L2811] 💵
[L2811] نمونه
[L2812] فقط عدد مثبت پذیرفته می‌شود؛ ارقام فارسی و عربی هم مجازند.
[L2819] admin-adjust:{d}
[L2819] Admin wallet credit
[L2819] Admin wallet debit
[L2823] ℹ️ عملیات تکراری
[L2823] این عملیات قبلاً انجام شده است.
[L2824] ⚠️ موجودی کافی نیست
[L2824] موجودی کاربر برای این کاهش کافی نیست.
[L2824] مبلغ کمتری وارد کنید.
[L2828] 👛 موجودی کیف پول تغییر کرد
[L2828] موجودی کیف پول شما توسط مدیریت بروزرسانی شد.
[L2829] ➕
[L2829] ➖
[L2829] مبلغ افزایش
[L2829] مبلغ کاهش
[L2829] 👛
[L2829] موجودی جدید
[L2832] <b>🧾 رسید افزایش موجودی</b>
[L2832] <b>🧾 رسید کاهش موجودی</b>
[L2833] 👤
[L2833] کاربر
[L2833] <b>{payUserName(u)}</b>
[L2834] 🆔
[L2834] شناسه
[L2835] 💵
[L2835] مبلغ
[L2836] 👛
[L2836] موجودی قبل
[L2837] 💎
[L2837] موجودی بعد
[L2837] <b>{money(r.after)}</b>
[L2838] 🕒
[L2838] زمان
[L2838] ‏{JTIME.format(now)} | {JDATE.format(now)}
[L2839] ✅
[L2839] وضعیت
[L2839] موفق
[L2840] این تغییر در تاریخچه‌ی کاربر ثبت شد.
[L2869] ⏳ در حال دریافت اطلاعات از 3X-UI
[L2869] سرور {esc(x.srv.name)}
[L2873] ⚠️ کلاینت پیدا نشد
[L2873] کلاینت این سرویس در 3X-UI پیدا نشد.
[L2873] ممکن است کلاینت از پنل حذف شده باشد.
[L2881] 🔄 بروزرسانی
[L2885] ✅ همگام‌سازی انجام شد
[L2885] اطلاعات سرویس {code(x.s.publicId)} با 3X-UI همگام شد.
[L2890] 🔗 وضعیت 3X-UI
[L2890] وضعیت کلاینت سرویس {code(x.s.publicId)} در پنل.
[L2891] 🟢
[L2891] اتصال
[L2891] برقرار
[L2891] 📧
[L2891] ایمیل کلاینت
[L2891] 📡
[L2891] 🟢
[L2891] ⌛
[L2891] وضعیت کلاینت
[L2891] فعال
[L2891] منقضی
[L2905] ♻️ تمدید سرویس
[L2905] مدت تمدید سرویس {code(s.publicId)} را انتخاب کنید.
[L2905] تمدید توسط مدیر رایگان است.
[L2906] ۷ روز
[L2906] ۳۰ روز
[L2906] ۶۰ روز
[L2906] ۹۰ روز
[L2913] ♻️ تأیید تمدید
[L2913] لطفاً جزئیات را بررسی و تأیید کنید.
[L2914] 🆔
[L2914] سرویس
[L2914] 📅
[L2914] مدت تمدید
[L2914] {fa(num(c))} روز
[L2914] 💵
[L2914] هزینه
[L2914] رایگان (مدیر)
[L2915] تمدید در 3X-UI و دیتابیس اعمال می‌شود.
[L2915] ✅ تأیید تمدید
[L2924] سرور این سرویس در دسترس نیست.
[L2925] ⏳ در حال تمدید سرویس
[L2925] لطفاً چند لحظه صبر کنید.
[L2927] کلاینت در 3X-UI پیدا نشد یا اتصال برقرار نشد.
[L2931] 3X-UI تغییر تاریخ را تأیید نکرد.
[L2937] ✅ سرویس تمدید شد
[L2937] تمدید با موفقیت انجام شد.
[L2938] 🆔
[L2938] سرویس
[L2938] 📅
[L2938] مدت تمدید
[L2938] {fa(num(c))} روز
[L2938] 📅
[L2938] پایان جدید
[L2946] ⚠️ توقف سرویس
[L2946] آیا از توقف سرویس {code(s.publicId)} مطمئن هستید؟
[L2946] کلاینت از 3X-UI حذف می‌شود و کاربر دسترسی نخواهد داشت.
[L2947] 🚫 تأیید توقف
[L2948] ⚠️ حذف سرویس
[L2948] آیا از حذف سرویس {code(s.publicId)} مطمئن هستید؟
[L2948] این عملیات غیرقابل بازگشت است.
[L2949] 🗑️ تأیید حذف
[L2956] ⏳ در حال حذف کلاینت از 3X-UI
[L2956] لطفاً چند لحظه صبر کنید.
[L2967] ✅ سرویس متوقف شد
[L2967] سرویس {code(x.s.publicId)} متوقف و کلاینت آن حذف شد.
[L2973] ✅ سرویس حذف شد
[L2973] سرویس {code(x.s.publicId)} از ApexNet و 3X-UI حذف شد.
[L2984] ⏳ در حال تست اتصال سرورها
[L2984] لطفاً چند لحظه صبر کنید.
[L2988] 🩺 سلامت سرورها
[L2988] نتیجه تست اتصال زنده همه سرورها.
[L2988] 🟢
[L2988] 🔴
[L2988] قطع
[L2989] هنوز سروری ثبت نشده است.
[L2989] سرورهای قطع را بررسی کنید.
[L2989] همه سرورها متصل هستند.
[L2995] ⏳ در حال همگام‌سازی سرورها
[L2995] {fa(svcs.length)} سرویس فعال بررسی می‌شود.
[L3010] ⚠️ همگام‌سازی سرورها انجام شد
[L3010] ✅ همگام‌سازی سرورها انجام شد
[L3010] مصرف سرویس‌های فعال از 3X-UI بروزرسانی شد.
[L3011] ✅
[L3011] موفق
[L3011] ❌
[L3011] ناموفق
[L3011] برای سرویس‌های ناموفق، اتصال سرور را بررسی کنید.
[L3011] همه سرویس‌ها با موفقیت همگام شدند.
[L3020] 👤 کاربران سرور
[L3020] کاربرانی که روی این سرور سرویس دارند.
[L3020] 🔢
[L3020] تعداد کل
[L3021] برای مشاهده پروفایل روی نام کاربر بزنید.
[L3021] هنوز کاربری روی این سرور سرویس ندارد.
[L3030] 🔗 پنل 3X-UI
[L3030] داده‌های زنده پنل سرور {esc(s.name)}.
[L3030] برای بروزرسانی اطلاعات از دکمه همگام‌سازی استفاده کنید.
[L3031] 📡 Inbounds
[L3031] 👤 Clients
[L3031] 📶 Traffic
[L3031] 🧪 تست اتصال
[L3039] ⏳ در حال تست اتصال
[L3039] سرور {esc(s.name)}
[L3042] ✅ اتصال سالم است
[L3042] نتیجه تست اتصال سرور {esc(s.name)}.
[L3042] 🟢
[L3042] وضعیت
[L3042] متصل
[L3042] ⏱️
[L3042] زمان پاسخ
[L3042] سرور آماده استفاده است.
[L3043] 🔄 همگام‌سازی
[L3044] ❌ اتصال برقرار نشد
[L3044] نتیجه تست اتصال سرور {esc(s.name)}.
[L3044] 🔴
[L3044] وضعیت
[L3044] قطع
[L3044] آدرس، نام کاربری و رمز پنل را بررسی کنید.
[L3056] ⚠️ غیرفعال کردن فروش
[L3056] آیا از غیرفعال کردن فروش روی سرور {esc(s.name)} {esc(s.flag)} مطمئنید؟
[L3056] سرویس‌های فعلی این سرور تحت تأثیر قرار نمی‌گیرند؛ هر وقت می‌توانید دوباره فعالش کنید.
[L3057] ⚪ تأیید غیرفعال‌سازی
[L3057] ❌ انصراف
[L3063] ✅ فروش فعال شد.
[L3073] ✅ فروش غیرفعال شد.
[L3088] 🟢 سرویس اشتراک سالم است
[L3088] Subscription Service پنل پاسخ داد.
[L3088] 🔗
[L3088] آدرس
[L3089] 🔴 سرویس اشتراک پاسخ نمی‌دهد
[L3089] لینک‌های اشتراک کاربران کار نخواهند کرد.
[L3089] 🔗
[L3089] آدرس
[L3089] ⚠️
[L3089] خطا
[L3089] Subscription را در تنظیمات پنل فعال کنید و دامنه/پورت/مسیر را بررسی کنید.
[L3099] ⚠️ لینک اشتراک ثبت نشده
[L3099] برای این سرویس لینک اشتراک ذخیره نشده است.
[L3103] <b>🔗 لینک اشتراک سرویس {esc(s.publicId)}</b>

<code>{esc(s.subscriptionLink)}</code>

💡 برای کپی، روی لینک بزنید و در برنامه به‌عنوان Subscription‏ اضافه کنید.
[L3106] ✅ ارسال شد
[L3106] لینک و QR اشتراک برای کاربر ارسال شد.
[L3108] ❌ ارسال ناموفق بود
[L3108] پیام به کاربر نرسید.
[L3108] ممکن است کاربر ربات را مسدود کرده باشد.
[L3123] ⚠️ این سرور سرویس ثبت‌شده دارد و حذف نمی‌شود.
[L3127] <b>🗑 حذف سرور</b>
[L3127] آیا از حذف سرور {esc(s.name)} {esc(s.flag)} مطمئنید؟
این عمل قابل بازگشت نیست.
[L3127] ✅ بله، حذف شود
[L3127] ❌ خیر
[L3133] ✅ سرور حذف شد.
[L3133] ↩️ بازگشت
[L3138] 🔄 در حال بروزرسانی...
[L3144] 🧮 فیلتر نوع
[L3144] گروه تراکنش‌ها را انتخاب کنید.
[L3144] برای جستجوی دقیق‌تر، وضعیت مورد نظر را انتخاب کنید.
[L3145] {KEEP_ROW}✅ موفق
[L3145] ❌ ناموفق
[L3145] {KEEP_ROW}⏳ در انتظار
[L3148] 🧾 تراکنش‌ها
[L3148] فهرست تراکنش‌ها، جدیدترین اول.
[L3149] ↩️ بازگشت وجه
[L3149] فهرست بازگشت‌های وجه، جدیدترین اول.
[L3162] ⚠️ لغو سفارش
[L3162] آیا از لغو این سفارش مطمئن هستید؟
[L3162] 🆔
[L3162] سفارش
[L3162] 💵
[L3162] مبلغ برگشتی
[L3162] مبلغ به کیف پول کاربر برمی‌گردد.
[L3163] 🚫 تأیید لغو سفارش
[L3169] ℹ️ سفارش پیدا نشد
[L3169] سفارش مورد نظر در سیستم وجود ندارد.
[L3170] ℹ️ عملیات تکراری
[L3170] این سفارش دیگر در حال پردازش نیست.
[L3179] refund failed
[L3182] ↩️ سفارش لغو شد
[L3182] سفارش شما لغو و مبلغ آن به کیف پول شما برگردانده شد.
[L3182] 💵
[L3182] مبلغ
[L3183] ✅ سفارش لغو شد
[L3183] سفارش لغو و مبلغ به کیف پول کاربر برگردانده شد.
[L3183] 💵
[L3183] مبلغ
[L3207] <b>✍️ پاسخ به درخواست {t.publicId}</b>

متن پاسخ را ارسال کنید.
[L3207] ❌ انصراف
[L3214] 📝 یادداشت داخلی
[L3214] یادداشت را بنویسید. کاربر آن را نمی‌بیند.
[L3215] یادداشت در تاریخچه‌ی درخواست ذخیره می‌شود.
[L3215] ❌ انصراف
[L3222] {tkE(status)} {tkL(status)}
[L3223] ✏️ تغییر وضعیت
[L3223] وضعیت جدید درخواست را انتخاب کنید.
[L3224] وضعیت فعلی
[L3224] با «حل‌شده»، پیام اطلاع‌رسانی برای کاربر ارسال می‌شود.
[L3233] {prioE(priority)} {prioL(priority)}
[L3234] ⚡ اولویت درخواست
[L3234] اولویت جدید را انتخاب کنید.
[L3235] ⚡
[L3235] اولویت فعلی
[L3235] {prioE(t.priority)} {esc(prioL(t.priority))}
[L3235] اولویت فقط برای مدیریت است و کاربر آن را نمی‌بیند.
[L3247] ✅ <b>درخواست {row.public_id} حل شد</b>

اگر مشکل دیگری دارید، یک درخواست جدید ثبت کنید.
[L3247] 🆕 درخواست جدید
[L3249] 📋 وضعیت درخواست پشتیبانی
[L3249] وضعیت درخواست شما تغییر کرد.
[L3249] 📌
[L3249] نوع مشکل
[L3249] وضعیت جدید
[L3249] برای پیگیری از «💬 پشتیبانی» استفاده کنید.
[L3251] <b>✅ وضعیت تغییر کرد</b>

🎫 درخواست: <code>{row.public_id}</code>
📌 وضعیت جدید: {tkE(c ?? "")} {esc(tkL(c ?? ""))}
[L3260] ✅ تغییر ذخیره شد
[L3260] اولویت درخواست به‌روزرسانی شد.
[L3260] ⚡
[L3260] اولویت جدید
[L3260] {prioE(c ?? "")} {esc(prioL(c ?? ""))}
[L3261] می‌توانید درخواست را دوباره بررسی کنید.
[L3277] ✅ سرور تست تغییر کرد
[L3277] 🌍
[L3277] سرور جدید
[L3277] {esc(s.location)} {s.flag}
[L3286] ⚠️ غیرفعال کردن تست رایگان
[L3286] آیا مطمئنید؟ کاربران جدید دیگر تست رایگان نمی‌بینند.
[L3286] هر وقت می‌توانید دوباره فعالش کنید.
[L3287] ⚪ تأیید غیرفعال‌سازی
[L3292] ✅ وضعیت تست رایگان تغییر کرد
[L3292] 🟢 وضعیت جدید: فعال
[L3292] ⚪ وضعیت جدید: غیرفعال
[L3299] ✅ وضعیت تست رایگان تغییر کرد
[L3299] 🟢 وضعیت جدید: فعال
[L3299] ⚪ وضعیت جدید: غیرفعال
[L3304] ✏️ ویرایش حجم و مدت تست
[L3304] مقادیر جدید را در ۲ خط ارسال کنید.
[L3304] 1️⃣ حجم تست (گیگابایت، مثلاً 0.2 برای ۲۰۰ مگابایت): 0.2
[L3304] 2️⃣ مدت اعتبار (روز): 1
[L3308] 🖼️ تغییر تصویر
[L3308] تصویر جدید پیام تشکر را ارسال کنید.
[L3308] 🖼️
[L3308] تصویر فعلی
[L3308] تنظیم شده
[L3308] تنظیم نشده
[L3309] یا تصویر فعلی را حذف کنید:
[L3309] 🗑️ حذف تصویر
[L3316] ✅ تصویر حذف شد
[L3316] پیام تشکر از این پس فقط متنی ارسال می‌شود.
[L3322] 📝 ویرایش متن
[L3322] متن جدید پیام تشکر را ارسال کنید (حداکثر {fa(t.imageFileId ? CAPTION_LIMIT : TEXT_LIMIT)} کاراکتر).
[L3322] متن فعلی:
{esc(t.text.slice(0, 1500)) || "—"}
[L3322] برای پررنگ کردن از **متن** استفاده کنید.
[L3327] ℹ️ متن تنظیم نشده
[L3327] ابتدا متن پیام را وارد کنید.
[L3337] ⚠️ غیرفعال کردن پیام تشکر
[L3337] آیا مطمئنید؟ کاربران دیگر پیام تشکر بعد از خرید را نمی‌بینند.
[L3337] هر وقت می‌توانید دوباره فعالش کنید.
[L3338] ⚪ تأیید غیرفعال‌سازی
[L3354] 👤 انتخاب مخاطب
[L3354] اعلان برای چه گروهی ارسال شود؟
[L3354] 👤
[L3354] همه کاربران
[L3354] 📦
[L3354] دارای سرویس
[L3354] ⚪
[L3354] بدون سرویس
[L3355] 👤 همه کاربران
[L3355] 📦 دارای سرویس
[L3355] ⚪ بدون سرویس
[L3358] 📝 متن اعلان
[L3358] متن اعلان را ارسال کنید.
[L3358] 👤
[L3358] گروه
[L3358] حداکثر ۳٬۰۰۰ کاراکتر مجاز است.
[L3363] ℹ️ عملیات تکراری
[L3363] این اعلان قبلاً ارسال شده یا پیش‌نویس آن پیدا نشد.
[L3365] 📢 اطلاعیه ApexNet
[L3377] ✅ ارسال اعلان پایان یافت
[L3377] گزارش نهایی ارسال:
[L3377] ✅
[L3377] موفق
[L3377] ❌
[L3377] ناموفق
[L3378] ارسال ناموفق معمولاً برای کاربرانی است که ربات را مسدود کرده‌اند.
[L3378] اعلان به همه مخاطبان رسید.
[L3384] ℹ️ متن دیگر در دسترس نیست
[L3384] این پیش‌نمایش منقضی شده؛ دوباره اعلان را بسازید.
[L3386] 📝 متن کامل اعلان
[L3391] 📊 گزارش ارسال
[L3391] آخرین اعلان‌های ارسال‌شده.
[L3391] 📅
[L3391] ✅ {fa(Number(r.details?.sent ?? 0))} · ❌ {fa(Number(r.details?.failed ?? 0))}
[L3392] هنوز اعلانی ارسال نشده است.
[L3399] ابتدا مبلغ پاداش را تعیین کنید.
[L3403] ⚠️ غیرفعال کردن برنامه دعوت
[L3403] آیا مطمئنید؟ دعوت‌های جدید دیگر پاداشی نمی‌گیرند.
[L3403] هر وقت می‌توانید دوباره فعالش کنید.
[L3404] ⚪ تأیید غیرفعال‌سازی
[L3429] 👤 دعوت‌کنندگان
[L3429] فهرست دعوت‌کنندگان بر اساس تعداد دعوت.
[L3430] برای مشاهده پروفایل روی نام دعوت‌کننده بزنید.
[L3430] هنوز دعوتی ثبت نشده است.
[L3431] 👤 {esc(nm.get(id) ?? "#" + id)}: {fa(cnt)} دعوت
[L3443] 💵 پاداش‌ها
[L3443] آخرین پاداش‌های پرداخت‌شده.
[L3443] 🔢
[L3443] تعداد کل
[L3443] 💰
[L3443] مجموع
[L3443] 📄
[L3443] صفحه
[L3443] {fa(page + 1)} از {fa(pages(all.length))}
[L3444] هر ردیف دعوت‌کننده و دوست دعوت‌شده را نشان می‌دهد.
[L3444] هنوز پاداشی پرداخت نشده است.
[L3445] ✅ {first(r.referrer_user_id)} ← {first(r.referred_user_id)} · {fa(Number(r.reward_amount_toman ?? 0))}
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
[L2922] ❌ تمدید انجام نشد
[L2922] بعد از بررسی وضعیت پنل دوباره تلاش کنید.
```

**Buttons:**
```
[ 🔄 تلاش مجدد ] → admin:srenok:{b}:{c}
```

#### progress()
**File:** `src/lib/bot/admin.ts`

```
[L3367] 📢 در حال ارسال اعلان
[L3367] لطفاً تا پایان ارسال منتظر بمانید.
[L3368] 🔢
[L3368] ارسال‌شده
[L3368] {fa(ok + fail)} از {fa(ids.length)}
[L3368] ⏳
[L3368] پیشرفت
[L3368] {fa(ids.length ? Math.floor(((ok + fail) / ids.length) * 100) : 100)}٪
```

#### handleAdminText()
**File:** `src/lib/bot/admin.ts`

```
[L3469] ↩️ بازگشت
[L3476] ⌛ زمان عملیات تمام شد
[L3476] مهلت ورود اطلاعات به پایان رسید.
[L3476] دوباره از منو شروع کنید.
[L3496] c{from}-{to}
[L3498] ⚠️ بازه نامعتبر
[L3498] دو تاریخ معتبر شمسی بفرستید؛ پایان نباید قبل از شروع باشد.
[L3498] مثال: ۱۴۰۵/۰۹/۰۱ و در خط بعد ۱۴۰۵/۰۹/۱۲
[L3528] ✅ مبلغ پاداش بروزرسانی شد
[L3528] 💵
[L3528] مبلغ جدید
[L3536] {KEEP_ROW}🔎 جستجوی دوباره
[L3539] 🔎 تراکنش پیدا شد
[L3539] 🆔
[L3539] شناسه
[L3539] برای دیدن جزئیات روی دکمه بزنید.
[L3539] 🧾 جزئیات تراکنش
[L3542] 🔎 کاربر پیدا شد
[L3542] 🔢
[L3542] آیدی
[L3542] تراکنش‌های این کاربر را ببینید.
[L3542] 🧾 تراکنش‌های کاربر
[L3556] 🔎 جستجوی دوباره
[L3559] ℹ️ کاربری پیدا نشد
[L3559] کاربری با این مشخصات پیدا نشد.
[L3559] مشخصات را بررسی کنید و دوباره جستجو کنید.
[L3562] 🔎 نتایج جستجو
[L3562] کاربران مطابق با مشخصات شما:
[L3562] 🔢
[L3562] تعداد
[L3562] برای ورود به کیف پول روی نام کاربر بزنید.
[L3562] برای مشاهده پروفایل روی نام کاربر بزنید.
[L3563] {u.firstName}{u.lastName ? " " + u.lastName : ""}
[L3575] 🔎 جستجوی دوباره
[L3576] ℹ️ موردی پیدا نشد
[L3576] موردی با این شناسه پیدا نشد.
[L3576] شناسه را بررسی کنید و دوباره جستجو کنید.
[L3577] 🔎 نتایج جستجو
[L3577] موارد مطابق با شناسه‌ی شما:
[L3577] 🔢
[L3577] تعداد
[L3577] برای مشاهده جزئیات روی هر مورد بزنید.
[L3591] 🔎 جستجوی دوباره
[L3593] ℹ️ سرویسی پیدا نشد
[L3593] سرویسی با این مشخصات پیدا نشد.
[L3593] مشخصات را بررسی کنید و دوباره جستجو کنید.
[L3597] 🔎 نتایج جستجو
[L3597] سرویس‌های مطابق با مشخصات شما:
[L3597] 🔢
[L3597] تعداد
[L3597] برای مشاهده جزئیات روی هر سرویس بزنید.
[L3604] ⚠️ مبلغ نامعتبر است
[L3604] فقط عدد مثبت ارسال کنید.
[L3604] 💵
[L3604] نمونه
[L3612] ⚠️ موجودی کافی نیست
[L3612] موجودی کاربر برای این کاهش کافی نیست.
[L3612] مبلغ کمتری وارد کنید.
[L3616] 👛 تأیید اصلاح موجودی
[L3616] لطفاً جزئیات عملیات را بررسی و تأیید کنید.
[L3617] 👤
[L3617] کاربر
[L3617] ➕
[L3617] ➖
[L3617] نوع عملیات
[L3617] افزایش
[L3617] کاهش
[L3617] 💵
[L3617] مبلغ
[L3618] 👛
[L3618] موجودی فعلی
[L3618] 👛
[L3618] موجودی پس از عملیات
[L3619] پس از تأیید، عملیات قابل بازگشت نیست.
[L3619] ✅ تأیید و اعمال
[L3626] ✉️ پیام از مدیریت ApexNet
[L3629] ✅ پیام ارسال شد
[L3629] پیام شما با موفقیت به کاربر رسید.
[L3631] ❌ ارسال پیام ناموفق بود
[L3631] پیام به کاربر نرسید.
[L3631] ممکن است کاربر ربات را مسدود کرده باشد.
[L3639] ⚠️ پیام نامعتبر است.
لطفاً متن پاسخ را ارسال کنید.
[L3639] ❌ انصراف
[L3648] <b>💬 پاسخ پشتیبانی</b>

🎫 درخواست: <code>{t.publicId}</code>

{esc(body)}
[L3649] ✍️ ارسال پیام جدید
[L3649] ✅ مشکلم حل شد
[L3653] ⚠️ ارسال به کاربر ممکن نشد
[L3653] کاربر ربات را مسدود کرده است یا پیام قابل ارسال نیست.
[L3653] پاسخ ذخیره نشد؛ بعداً دوباره تلاش کنید.
[L3658] <b>✅ پاسخ ارسال شد</b>

🎫 درخواست: <code>{t.publicId}</code>
👤 کاربر: <b>{payUserName(u)}</b>
🕒 زمان: {tWhen(new Date())}
📌 وضعیت جدید: 🕐 منتظر کاربر
[L3659] 🎫 مشاهده درخواست
[L3667] ⚠️ یادداشت خالی است
[L3667] ⚠️ پاسخ خالی است
[L3667] لطفاً متن یادداشت را بنویسید.
[L3667] لطفاً متن پاسخ را بنویسید.
[L3667] فقط متن ارسال کنید.
[L3667] ❌ انصراف
[L3674] ✅ یادداشت ذخیره شد
[L3674] یادداشت فقط برای مدیران قابل مشاهده است.
[L3675] می‌توانید به درخواست برگردید.
[L3680] ⚠️ متن بیش از حد طولانی است
[L3680] حداکثر ۳٬۰۰۰ کاراکتر مجاز است.
[L3680] متن را کوتاه‌تر کنید.
[L3688] 📢 پیش‌نمایش اعلان
[L3688] لطفاً متن و مخاطبان را بررسی و تأیید کنید.
[L3689] 👤
[L3689] مخاطب
[L3689] 🔢
[L3689] تعداد دریافت‌کنندگان
[L3689] 📝
[L3689] متن اعلان
[L3690] پس از تأیید، ارسال قابل توقف نیست.
[L3690] ✅ تأیید و ارسال
[L3694] ℹ️ منتظر تأیید
[L3694] برای ادامه از دکمه «✅ تأیید و ارسال» یا «❌ انصراف» استفاده کنید.
[L3700] ⚠️ قیمت نامعتبر است
[L3700] فقط عدد مثبت ارسال کنید.
[L3700] 💵
[L3700] نمونه
[L3707] ✅ قیمت بروزرسانی شد
[L3707] قیمت جدید اعمال شد.
[L3707] 💵
[L3707] قیمت جدید
[L3716] ⚠️ مقادیر نامعتبر است
[L3716] حجم باید عددی بزرگ‌تر از صفر و مدت یک عدد صحیح مثبت باشد.
[L3722] ✅ تنظیمات تست بروزرسانی شد
[L3722] 📦
[L3722] حجم جدید
[L3722] 📅
[L3722] مدت جدید
[L3722] {fa(days)} روز
[L3727] ⚠️ تصویر ارسال نشد
[L3727] لطفاً یک تصویر ارسال کنید.
[L3734] ⚠️ متن بیش از حد طولانی است
[L3734] وقتی تصویر فعال است، حداکثر {fa(CAPTION_LIMIT)} کاراکتر مجاز است.
[L3734] حداکثر {fa(TEXT_LIMIT)} کاراکتر مجاز است.
[L3734] متن را کوتاه‌تر کنید یا تصویر را حذف کنید.
[L3734] متن را کوتاه‌تر کنید.
[L3740] ✅ متن بروزرسانی شد
[L3740] متن پیام تشکر تغییر کرد.
[L3747] تعداد خطوط باید دقیقاً ۴ باشد.
[L3758] ✅ تنظیمات اشتراک ذخیره شد
[L3758] لینک‌های جدید با تنظیمات ثبت‌شده ساخته می‌شوند.
[L3758] 🔗
[L3758] اشتراک
[L3758] ثبت شده ✅
[L3759] Subscription را در پنل فعال کنید؛ تا آن زمان لینک کاربران کار نمی‌کند.
```

**Buttons:**
```
[ ↩️ بازگشت ] → admin:rep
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

### 4.3 src/lib/bot/keyboards.ts

#### languageKeyboard()
**File:** `src/lib/bot/keyboards.ts`

```
[L9] 🇮🇷 فارسی
[L10] 🇬🇧 English
```

**Buttons:**
```
[ 🇬🇧 English ] → language:en
[ 🇮🇷 فارسی ] → language:fa
```

#### menuActionFromLabel()
**File:** `src/lib/bot/keyboards.ts`

```
[L50] 📲 راهنمای اتصال
[L51] 🎧 پشتیبانی
[L52] 🪪 حساب کاربری
[L53] 🛍️ خرید سرویس
[L54] 👥 دعوت دوستان
[L55] 🎁 دعوت دوستان
[L56] 👤 حساب کاربری
[L57] 💬 پشتیبانی
[L58] 🎫 پشتیبانی
[L59] 🆓 تست رایگان
```

#### serverKeyboard()
**File:** `src/lib/bot/keyboards.ts`

```
[L72] {servers[i]!.flag} {servers[i]!.name}
[L74] {second.flag} {second.name}
```

**Buttons:**
```
[ {servers[i]!.flag} {servers[i]!.name} ] → buy:server:{servers[i]!.id}
[ {second.flag} {second.name} ] → buy:server:{second.id}
[ ❌ لغو / ❌ Cancel ] → buy:cancel
[ ↩️ بازگشت / ↩️ Back ] → menu:home
```

#### volumeKeyboard()
**File:** `src/lib/bot/keyboards.ts`

```
[L84] {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(volume)} {language === "fa" ? "گیگابایت" : "GB"}
[L90] ✏️ حجم دلخواه
[L90] ✏️ Custom volume
```

**Buttons:**
```
[ {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(volume)} {language === "fa" ? "گیگابایت" : "GB"} ] → buy:volume:{volume}
[ {language === "fa" ? «✏️ حجم دلخواه» : «✏️ Custom volume»} ] → buy:volume:custom
[ ❌ لغو / ❌ Cancel ] → buy:cancel
[ ↩️ بازگشت / ↩️ Back ] → buy:back
```

#### durationKeyboard()
**File:** `src/lib/bot/keyboards.ts`

```
[L103] {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(days)} {language === "fa" ? "روز" : "days"}
```

**Buttons:**
```
[ {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(days)} {language === "fa" ? "روز" : "days"} ] → buy:days:{days}
[ ❌ لغو / ❌ Cancel ] → buy:cancel
[ ↩️ بازگشت / ↩️ Back ] → buy:back
```

#### discountButton()
**File:** `src/lib/bot/keyboards.ts`

```
[L114] 🗑️ حذف کد تخفیف
[L114] 🗑️ Remove discount code
[L114] 🏷️ اعمال کد تخفیف
[L114] 🏷️ Apply discount code
[L115] {prefix}:discount:remove
[L115] {prefix}:discount:apply
```

**Buttons:**
```
[ {hasDiscount ? «{(fa ? "🗑️ حذف کد تخفیف" : "🗑️ Remove discount code")}» : «{(fa ? "🏷️ اعمال کد تخفیف" : "🏷️ Apply discount code")}»} ] → {hasDiscount ? «{prefix}:discount:remove» : «{prefix}:discount:apply»}
```

#### reviewKeyboard()
**File:** `src/lib/bot/keyboards.ts`

```
[L123] {KEEP_ROW}{fa ? "✅ تأیید و پرداخت" : "✅ Confirm and pay"}
[L126] {KEEP_ROW}{fa ? "🎟 اعمال کد تخفیف" : "🎟 Apply discount code"}
[L129] {KEEP_ROW}{fa ? "❌ لغو" : "❌ Cancel"}
[L130] 🔙 بازگشت
[L130] 🔙 Back
```

**Buttons:**
```
[ {KEEP_ROW}{fa ? "✅ تأیید و پرداخت" : "✅ Confirm and pay"} ] → buy:confirm
[ {KEEP_ROW}{fa ? "🎟 اعمال کد تخفیف" : "🎟 Apply discount code"} ] → buy:discount:apply
[ {fa ? «🔙 بازگشت» : «🔙 Back»} ] → buy:back
[ {KEEP_ROW}{fa ? "❌ لغو" : "❌ Cancel"} ] → buy:cancel
```

#### servicesKeyboard()
**File:** `src/lib/bot/keyboards.ts`

```
[L142] {first.status === "active" ? "🟢" : "🔴"} {first.isTrial ? "🆓 " : ""}{first.code} {first.flag}
[L147] {second.status === "active" ? "🟢" : "🔴"} {second.isTrial ? "🆓 " : ""}{second.code} {second.flag}
```

**Buttons:**
```
[ {first.status === "active" ? "🟢" : "🔴"} {first.isTrial ? "🆓 " : ""}{first.code} {first.flag} ] → service:view:{first.id}
[ {second.status === "active" ? "🟢" : "🔴"} {second.isTrial ? "🆓 " : ""}{second.code} {second.flag} ] → service:view:{second.id}
[ ↩️ بازگشت / ↩️ Back ] → menu:home
[ 🛒 خرید سرویس / 🛍️ Buy service ] → menu:buy
```

#### serviceKeyboard()
**File:** `src/lib/bot/keyboards.ts`

```
[L163] 🔐 دریافت کانفیگ
[L163] 🔐 Get configuration
[L164] 📱 QR کد
[L164] 📱 QR code
[L166] 📊 مصرف سرویس
[L166] 📊 Service usage
[L169] 🔄 تمدید سرویس
[L169] 🔄 Renew service
[L170] ↩️ بازگشت
[L170] ↩️ Back
```

**Buttons:**
```
[ ↩️ بازگشت / ↩️ Back ] → menu:services
[ {canRenew ? «{(fa ? "🔄 تمدید سرویس" : "🔄 Renew service")}» : «{(fa ? "↩️ بازگشت" : "↩️ Back")}»} ] → {canRenew ? «service:renew:{serviceId}» : «menu:services»}
[ {fa ? «📊 مصرف سرویس» : «📊 Service usage»} ] → service:usage:{serviceId}
[ {fa ? «📱 QR کد» : «📱 QR code»} ] → service:qr:{serviceId}
[ {fa ? «🔐 دریافت کانفیگ» : «🔐 Get configuration»} ] → service:config:{serviceId}
```

#### renewalDurationKeyboard()
**File:** `src/lib/bot/keyboards.ts`

```
[L183] {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(duration)} {language === "fa" ? "روز" : "days"}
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
[L204] 🔐 دریافت کانفیگ
[L204] 🔐 Get configuration
[L205] 📱 QR کد
[L205] 📱 QR code
[L207] 📦 سرویس‌های من
[L207] 📦 My services
[L208] 🏠 منوی اصلی
[L208] 🏠 Main menu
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
[L214] ➕ شارژ کیف پول
[L214] ➕ Add funds
[L215] 📜 تراکنش‌ها
[L215] 📜 Transactions
```

**Buttons:**
```
[ ↩️ بازگشت / ↩️ Back ] → menu:home
[ {fa ? «📜 تراکنش‌ها» : «📜 Transactions»} ] → wallet:transactions
[ {fa ? «➕ شارژ کیف پول» : «➕ Add funds»} ] → wallet:add
```

#### supportKeyboard()
**File:** `src/lib/bot/keyboards.ts`

```
[L223] 🔌 مشکل اتصال
[L223] 🔌 Connection
[L224] 📦 مشکل سرویس
[L224] 📦 Service
[L226] 💳 مشکل پرداخت
[L226] 💳 Payment
[L227] 🛒 مشکل خرید
[L227] 🛒 Purchase
[L229] ❓ سایر موارد
[L229] ❓ Other
[L230] 📋 درخواست‌های من
[L230] 📋 My requests
[L230]  ({new Intl.NumberFormat(fa ? "fa-IR" : "en-US").format(activeTickets)})
[L232] ↩️ بازگشت
[L232] ↩️ Back
[L233] 🏠 منوی اصلی
[L233] 🏠 Main menu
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
[L239] 🌐 تغییر زبان
[L239] 🌐 Change language
[L241] 🔔 اعلان سرویس
[L241] 🔔 Service alerts
[L242] 💳 اعلان پرداخت
[L242] 💳 Payment alerts
[L244] 📅 اعلان انقضا
[L244] 📅 Expiry alerts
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
[L252] 🔌 مشکل اتصال
[L252] 🔌 Connection issue
[L253] 📦 مشکل سرویس
[L253] 📦 Service issue
[L255] 💳 مشکل پرداخت
[L255] 💳 Payment issue
[L256] 🛒 مشکل خرید
[L256] 🛒 Purchase issue
[L258] ❓ سایر موارد
[L258] ❓ Other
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
[L265] {prefix}:discount:cancel
```

**Buttons:**
```
[ ❌ لغو / ❌ Cancel ] → {prefix}:discount:cancel
```

#### trialHome()
**File:** `src/lib/bot/keyboards.ts`

```
[L268] 🏠 منوی اصلی
[L268] 🏠 Main menu
```

#### trialBack()
**File:** `src/lib/bot/keyboards.ts`

```
[L269] ↩️ بازگشت
[L269] ↩️ Back
```

#### trialIntroKeyboard()
**File:** `src/lib/bot/keyboards.ts`

```
[L274] ✅ دریافت تست رایگان
[L274] ✅ Claim free trial
```

**Buttons:**
```
[ {trialHome(fa)} ] → menu:home
[ {trialBack(fa)} ] → menu:home
[ {fa ? «✅ دریافت تست رایگان» : «✅ Claim free trial»} ] → trial:claim
```

#### trialSuccessKeyboard()
**File:** `src/lib/bot/keyboards.ts`

```
[L282] 📦 سرویس‌های من
[L282] 📦 My services
```

**Buttons:**
```
[ {trialHome(fa)} ] → menu:home
[ 🛒 خرید سرویس / 🛍️ Buy service ] → menu:buy
[ {fa ? «📦 سرویس‌های من» : «📦 My services»} ] → menu:services
[ 📱 راهنمای اتصال / 📲 Connection guide ] → menu:guide
```

#### trialAlreadyUsedKeyboard()
**File:** `src/lib/bot/keyboards.ts`

```
[L292] 📦 سرویس‌های من
[L292] 📦 My services
```

**Buttons:**
```
[ {trialHome(fa)} ] → menu:home
[ {fa ? «📦 سرویس‌های من» : «📦 My services»} ] → menu:services
[ 🛒 خرید سرویس / 🛍️ Buy service ] → menu:buy
```

### 4.4 src/lib/bot/purchase.ts

#### ERROR_MESSAGES()
**File:** `src/lib/bot/purchase.ts`

```
[L57] The requested record was not found.
[L58] Purchase draft expired.
[L59] Purchase details are incomplete.
[L60] The selected server is not available.
[L61] Insufficient wallet balance.
[L62] Purchase is already processing.
[L63] The discount code is no longer valid.
[L64] The free trial was already used.
[L65] The free trial is disabled.
```

#### throwIfError()
**File:** `src/lib/bot/purchase.ts`

```
[L72] The request could not be completed.
```

### 4.5 src/lib/bot/subscription.ts

#### subscriptionBase()
**File:** `src/lib/bot/subscription.ts`

```
[L14] sub-{host.slice("3x-ui-".length)}
[L20] {scheme}://{host}{std ? "" : `:${port}`}/{path ? `${path}/` : ""}
```

#### buildSubscriptionLink()
**File:** `src/lib/bot/subscription.ts`

```
[L27] {subscriptionBase(server)}{encodeURIComponent(id)}
```

#### checkSubscriptionService()
**File:** `src/lib/bot/subscription.ts`

```
[L44] HTTP {res.status}
```

### 4.6 src/lib/bot/thank-you.ts

#### thankYouKeyboard()
**File:** `src/lib/bot/thank-you.ts`

```
[L36] 🎁 دعوت دوستان
[L36] 💬 پشتیبانی
[L37] 📦 سرویس من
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
[L93] panel_url,inbound_id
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
[L52] {normalizePanelUrl(baseUrl)}/
```

#### request()
**File:** `src/lib/bot/three-x-ui.ts`

```
[L77] Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36
[L78] application/json, text/plain, */*
[L79] en-US,en;q=0.9
[L106] خطای HTTP 530: سرور ربات اجازهٔ اتصال مستقیم به آدرس IP را ندارد. برای پنل یک دامنه (مثلاً panel.example.com) تنظیم کنید و آدرس پنل را با دامنه وارد کنید.
[L107] خطای HTTP 530: دامنهٔ پنل به سرور وصل نیست (DNS دامنه یا پروکسی Cloudflare را بررسی کنید و مطمئن شوید پنل روشن است).
```

#### captureCookies()
**File:** `src/lib/bot/three-x-ui.ts`

```
[L131] {name}={value}
```

#### inbounds()
**File:** `src/lib/bot/three-x-ui.ts`

```
[L164] {this.apiBase}/list
[L168] {this.apiBase}/list
```

#### verify()
**File:** `src/lib/bot/three-x-ui.ts`

```
[L182] Inbound با شماره {this.server.inboundId} در پنل وجود ندارد (موجود: {rows.map((r) => r.id).join("، ") || "هیچ"})
[L184] پروتکل {protocol || "نامشخص"} پشتیبانی نمی‌شود
```

#### provision()
**File:** `src/lib/bot/three-x-ui.ts`

```
[L287] apex-{input.userId}-{input.serviceId.slice(0, 12)}
[L317] {this.apiBase}/addClient
[L326] : {msg}
```

#### deleteClient()
**File:** `src/lib/bot/three-x-ui.ts`

```
[L376] {this.apiBase}/{encodeURIComponent(this.server.inboundId)}/delClientByEmail/{encodeURIComponent(clientEmail)}
[L379] panel/api/clients/del/{encodeURIComponent(clientEmail)}
```

#### getUsedBytes()
**File:** `src/lib/bot/three-x-ui.ts`

```
[L401] {this.apiBase}/getClientTraffics/{encodeURIComponent(clientEmail)}
```

#### updateClientExpiryTime()
**File:** `src/lib/bot/three-x-ui.ts`

```
[L461] {this.apiBase}/updateClient/{encodeURIComponent(clientUuid)}
[L468] panel/api/clients/update/{encodeURIComponent(clientEmail)}
```

### 4.11 src/lib/bot/index.ts

#### webhookSecretToken()
**File:** `src/lib/bot/index.ts`

```
[L46] apexnet_{hash.toString(36)}_{token.split(":")[0]}
```

### 4.12 src/lib/bot/crypto.ts

#### encryptSecret()
**File:** `src/lib/bot/crypto.ts`

```
[L40] v1:{toBase64Url(iv)}:{toBase64Url(tag)}:{toBase64Url(body)}
```

### 4.0 src/lib/bot/admin-management.ts

#### icon()
**File:** `src/lib/bot/admin-management.ts`

```
[L8] ⏸
[L8] 👑
[L8] 🛡
[L8] 🎯
```

#### mutate()
**File:** `src/lib/bot/admin-management.ts`

```
[L19] notify_{action}
```

#### draftSections()
**File:** `src/lib/bot/admin-management.ts`

```
[L27] {pending.sections.includes(section)?'✅':'❌'} {t[section]}
[L28] 👤 {esc(user.firstName)}
[L28] {pending.sections.includes(section)?'✅':'❌'} {t[section]}
```

**Buttons:**
```
[ {pending.sections.includes(section)?'✅':'❌'} {t[section]} ] → admin:amdraftsection:{id}:{section}:{pending.sections.includes(section)?'off':'on'}
[ {t.save} ] → admin:amdraftsave:{id}
[ ❌ لغو / ❌ Cancel ] → admin:am
```

#### main()
**File:** `src/lib/bot/admin-management.ts`

```
[L30] 👑
[L30] 🛡
[L30] 🟢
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
[L31] {icon(x)} {x.name}
[L31] {formatCount(p*8+i+1,l)}. {icon(x)} {esc(x.name)} · {code(x.telegram_id)}
```

**Buttons:**
```
[ {icon(x)} {x.name} ] → admin:{limited?'amsections':'amdetail'}:{x.telegram_id}
[ {t.prev} ] → admin:{limited?'amlimited':'amlist'}:{p-1}
[ {t.next} ] → admin:{limited?'amlimited':'amlist'}:{p+1}
```

#### detail()
**File:** `src/lib/bot/admin-management.ts`

```
[L32] {icon(a)} <b>{esc(a.name)}</b>
[L32] 🆔
[L32] 🔗
[L32] 🔐
[L32] 📅
[L32] 🕗
[L32] 🟢
[L32] ⏸
```

**Buttons:**
```
[ {t.changeLevel} ] → admin:amlevel:{id}
[ {a.status==='active' ? «{t.disable}» : «{t.enable}»} ] → admin:amstatus:{id}:{a.status==='active'?'disable':'enable'}
[ {t.sections} ] → admin:amsections:{id}
[ {t.remove} ] → admin:amremove:{id}
```

#### sections()
**File:** `src/lib/bot/admin-management.ts`

```
[L33] {a.allowed_sections.includes(s)?'✅':'❌'} {t[s]}
[L33] 👤 {esc(a.name)}
[L33] {a.allowed_sections.includes(s)?'✅':'❌'} {t[s]}
```

**Buttons:**
```
[ {a.allowed_sections.includes(s)?'✅':'❌'} {t[s]} ] → admin:amsection:{id}:{s}:{a.allowed_sections.includes(s)?'off':'on'}
```

#### handleAdminsCallback()
**File:** `src/lib/bot/admin-management.ts`

```
[L41] 👑
[L41] 🛡
[L41] 🎯
[L42] ➕
[L42] 🗑
[L42] ⏸
[L42] ▶️
[L42] 🔐
[L42] 🎯
[L42] 🕗
[L42] {formatCount(p*10+i+1,l)}. {icons[x.action]??'🕗'} {esc(names.get(x.admin_id)??x.admin_id)} · {esc(t[`action_${x.action}` as 'action_add']??x.action)} · {adminLogTime(new Date(x.created_at),l)}
[L46] 👤
[L46] 🆔
[L46] 🔐
[L51] ⚠️ {t.disable}
[L51] 👤
```

**Buttons:**
```
[ ❌ لغو / ❌ Cancel ] → admin:am
[ {t.limitedPicker} ] → admin:amlimited:0
[ {t.prev} ] → admin:amlog:{p-1}
[ {t.next} ] → admin:amlog:{p+1}
[ {t.fullButton} ] → admin:{a==='amnew'?'amnewsave':'amsetlevel'}:{b}:full
[ {t.limitedButton} ] → admin:{a==='amnew'?'amnewsave':'amsetlevel'}:{b}:limited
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
[L11] 8461877328,{process.env['ADMIN_TELEGRAM_ID'] ?? ''},{process.env['ADMIN_TELEGRAM_IDS'] ?? ''}
```

#### groups()
**File:** `src/lib/bot/admin-permissions.ts`

```
[L51] users usearch ul u ua us ur ulang um ub uub ubok uubok
[L52] svcs ssearch sl s su sact susage ssync s3x sren srenc srenok sstop sdel sstopok sdelok sresend sstat srvs srvl srv srvadd srvaddw srvaq srvaddcopy srvw srvwb srvwx srvwok srvwe srvwd srvh srvsync srvu srvsv x xi xc xt xtest srva srvtg srvtgoff srvsub srvsubt srvprice srvdel srvdelok ssm sse ssx ssd sst ssok ssr ord ol o ocan servers add test toggle delete
[L53] sup tl t tnext treply tnote tst tpr tset tpset tickets ticket
[L54] uw ut wadd wok wamount fin fpend ftxh ftf fts ftc fttypes ftexport frep ftx fref fpay fw tx txnop fstat pay payimg payok payokc payno paynor paynord paynocustok payrc payrsn paycfg paytg paytgoff paymin paymax paywin cards card cardadd cardedit cardtg cardtgoff carddel carddelok cardbk cardsave cardnum cardowner cardbank cardconf cardown dc dcl dc1 dcnew dced dcef dcev dcok dcconfirm dctg dctgoff dcdel dcdelok dcrep dcq dcw dcwr dcwt dcwx dcwm dcwu dcwp dcwe dcwd dcwv dcwb dcwj dcwc dccf dccx ref refset refsettgl refsettgloff refsetamt refamt refl refrw
[L56] set spc spcedit spctg spctgoff spcin tr trsrv trset trtg trtgoff tred ty tyimg tyimgdel tytxt typrev tytg tytgoff sec secchk audit fc fctg fctgoff fcl fcadd fcretry fcpv fc1 fcchk fcln fcct fcctoff fcdel fcdelok bc bcnew bca bcok bcfull bcrep bctext bcconfirm
```

### 4.0 src/lib/bot/admin-ui.ts

#### adminCode()
**File:** `src/lib/bot/admin-ui.ts`

```
[L6] <code>{escapeAdmin(s)}</code>
```

#### markTitleString()
**File:** `src/lib/bot/admin-ui.ts`

```
[L26] <b>{markTitle(m[1]!)}</b>
```

#### adminPage()
**File:** `src/lib/bot/admin-ui.ts`

```
[L28] 💡 {tip}
```

#### adminRow()
**File:** `src/lib/bot/admin-ui.ts`

```
[L29] {icon} {label}: {value}
```

#### adminDate()
**File:** `src/lib/bot/admin-ui.ts`

```
[L33] {value('month')}{l==='fa'?'/':'-'}{value('day')}
[L33] {value('year')}{l==='fa'?'/':'-'}{value('month')}{l==='fa'?'/':'-'}{value('day')}
```

#### adminRelative()
**File:** `src/lib/bot/admin-ui.ts`

```
[L36] {diff===0?t.today:diff===1?t.yesterday:adminDate(d,l)} {adminTime(d,l)}
```

#### adminLogTime()
**File:** `src/lib/bot/admin-ui.ts`

```
[L37] {adminDate(d,l,true)} {adminTime(d,l)}
```

#### BACK_LABEL()
**File:** `src/lib/bot/admin-ui.ts`

```
[L70] ↩️ بازگشت
```

#### HOME_LABEL()
**File:** `src/lib/bot/admin-ui.ts`

```
[L72] 🏠 منوی اصلی
```

#### STATUS_EMOJI()
**File:** `src/lib/bot/admin-ui.ts`

```
[L80] 🟢
[L81] 🟡
[L82] 🔴
[L83] ⚪
```

#### M()
**File:** `src/lib/bot/admin-ui.ts`

```
[L90] <b>{markTitle(`${emoji} ${title}`)}</b>
```

#### row()
**File:** `src/lib/bot/admin-ui.ts`

```
[L98] {emoji} {label}: {value}
```

#### volume()
**File:** `src/lib/bot/admin-ui.ts`

```
[L107] {v} گیگابایت
[L110] {v} مگابایت
```

#### money()
**File:** `src/lib/bot/admin-ui.ts`

```
[L114] {new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 0 }).format(Math.round(v))} تومان
```

#### progressBar()
**File:** `src/lib/bot/admin-ui.ts`

```
[L126] {bar} {pctFa}٪
```

#### truncate()
**File:** `src/lib/bot/admin-ui.ts`

```
[L138] {body.slice(0, limit)}...
[L138] 🔎 نمایش کامل
```

#### confirmStep()
**File:** `src/lib/bot/admin-ui.ts`

```
[L155] 🔴
```

### 4.0 src/lib/bot/callback-ack.ts

#### SAVED()
**File:** `src/lib/bot/callback-ack.ts`

```
[L14] ذخیره شد.
```

### 4.0 src/lib/bot/card-payments.ts

#### cpMoney()
**File:** `src/lib/bot/card-payments.ts`

```
[L16] {cpFa(Number(v))} تومان
```

#### cpWhen()
**File:** `src/lib/bot/card-payments.ts`

```
[L20] ‏{JDATE.format(date)} - {JTIME.format(date)}
```

#### cpCode()
**File:** `src/lib/bot/card-payments.ts`

```
[L23] <code>{cpEsc(s)}</code>
```

#### L()
**File:** `src/lib/bot/card-payments.ts`

```
[L39] {emoji} {label} : {value}
```

#### T()
**File:** `src/lib/bot/card-payments.ts`

```
[L42] <b>{title}</b>
[L44] <b>{markTitle(boldMatch[1]!)}</b>
```

#### STATUS_FA()
**File:** `src/lib/bot/card-payments.ts`

```
[L123] 🕐
[L123] در انتظار رسید
[L123] ⏳
[L123] در انتظار تأیید
[L123] ✅
[L123] تأیید شده
[L124] ❌
[L124] رد شده
[L124] ⌛
[L124] منقضی
```

#### A()
**File:** `src/lib/bot/card-payments.ts`

```
[L131] {emoji} {label}: {value}
```

#### adminAlertCaption()
**File:** `src/lib/bot/card-payments.ts`

```
[L132] 💳 رسید جدید
[L132] یک رسید کارت‌به‌کارت برای بررسی رسیده است.
[L133] 👤
[L133] کاربر
[L133] {user.firstName} {user.lastName ?? ""}
[L134] 🆔
[L134] شناسه
[L135] 💰
[L135] مبلغ
[L136] 💳
[L136] کارت مقصد
[L136] {cpEsc(card.bank)} · {last4(card.cardNumber)}
[L137] 🧾
[L137] کد پیگیری
[L138] 🕒
[L138] زمان ارسال
[L139] 💡 رسید را با مبلغ و کارت مقصد مقایسه کنید.
```

#### adminAlertKeyboard()
**File:** `src/lib/bot/card-payments.ts`

```
[L142] ✅ تأیید
[L142] ❌ رد
[L143] 👤 پروفایل کاربر
```

**Buttons:**
```
[ 👤 پروفایل کاربر ] → admin:u:{p.userId}
[ ❌ رد ] → admin:payno:{p.id}
[ ✅ تأیید ] → admin:payok:{p.id}
```

#### userApprovedText()
**File:** `src/lib/bot/card-payments.ts`

```
[L147] ✅ پرداخت شما تأیید شد
[L148] 💰
[L148] مبلغ
[L149] 💳
[L149] موجودی فعلی
[L150] 🆔
[L150] شناسه
[L151] 💡 حالا می‌توانید سرویس بخرید یا تمدید کنید.
```

#### userApprovedKb()
**File:** `src/lib/bot/card-payments.ts`

```
[L152] 🛍️ خرید سرویس
[L152] 📦 سرویس‌های من
```

**Buttons:**
```
[ 📦 سرویس‌های من ] → menu:services
[ 🛍️ خرید سرویس ] → menu:buy
```

#### userRejectedText()
**File:** `src/lib/bot/card-payments.ts`

```
[L153] ❌ پرداخت شما تأیید نشد
[L154] 🆔
[L154] شناسه
[L154] 📝
[L154] دلیل
[L155] 💡 اگر پرداخت کرده‌اید، رسید درست را دوباره بفرستید یا به پشتیبانی پیام دهید.
```

#### userRejectedKb()
**File:** `src/lib/bot/card-payments.ts`

```
[L156] 🎫 پشتیبانی
[L156] 💳 تلاش دوباره
```

**Buttons:**
```
[ 💳 تلاش دوباره ] → menu:wallet
[ 🎫 پشتیبانی ] → menu:support
```

#### HOME_ROW()
**File:** `src/lib/bot/card-payments.ts`

```
[L160] 🏠 منوی اصلی
```

**Buttons:**
```
[ 🏠 منوی اصلی ] → menu:home
```

#### unavailable()
**File:** `src/lib/bot/card-payments.ts`

```
[L173] ⚠️ این روش پرداخت فعلاً در دسترس نیست
[L173] لطفاً بعداً دوباره تلاش کنید یا با پشتیبانی در تماس باشید.
[L174] 💬 پشتیبانی
[L174] ↩️ بازگشت
```

**Buttons:**
```
[ ↩️ بازگشت ] → menu:wallet
[ 💬 پشتیبانی ] → menu:support
```

#### methodPicker()
**File:** `src/lib/bot/card-payments.ts`

```
[L177] 💳 شارژ کیف پول
[L177] روش پرداخت موردنظر را انتخاب کنید.
[L177] 💰
[L177] موجودی فعلی
[L178] 💡 مبلغ پس از تأیید، به کیف پول شما اضافه می‌شود.
[L179] 💳 کارت به کارت
[L179] ↩️ بازگشت
```

**Buttons:**
```
[ ↩️ بازگشت ] → menu:wallet
[ 💳 کارت به کارت ] → cpay:card
```

#### amountScreen()
**File:** `src/lib/bot/card-payments.ts`

```
[L194] cpay:amt:{v}
[L196] ✏️ مبلغ دلخواه
[L196] ↩️ بازگشت
[L199] 💰 <b>مبلغ شارژ کیف پول</b>
[L200] مبلغ موردنظر را از دکمه‌های زیر انتخاب کنید
یا عدد دلخواه خود را بفرستید.
[L201] 📉
[L201] حداقل مبلغ
[L202] 📈
[L202] حداکثر مبلغ
[L203] 👛
[L203] موجودی فعلی
[L204] 💡 مبلغ را به تومان و با اعداد فارسی یا انگلیسی بنویسید.
```

**Buttons:**
```
[ {cpFa(v)} ] → cpay:amt:{v}
[ ↩️ بازگشت ] → wallet:add
[ ✏️ مبلغ دلخواه ] → cpay:custom
```

#### createPayment()
**File:** `src/lib/bot/card-payments.ts`

```
[L211] ⚠️ مبلغ نامعتبر
[L211] مبلغ باید بین {cpMoney(s.minAmount)} تا {cpMoney(s.maxAmount)} باشد.
[L211] 💡 فقط عدد بفرستید.
[L212] ↩️ بازگشت
[L219] ⚠️ درخواست باز زیاد است
[L219] شما ۳ درخواست شارژ باز دارید.
[L219] 💡 ابتدا رسید درخواست‌های قبلی را ارسال کنید یا منتظر بررسی بمانید.
[L220] 💬 پشتیبانی
```

**Buttons:**
```
[ ↩️ بازگشت ] → cpay:card
[ 💬 پشتیبانی ] → menu:support
```

#### cardInfo()
**File:** `src/lib/bot/card-payments.ts`

```
[L230] 💳 پرداخت کارت به کارت
[L230] مبلغ زیر را دقیقاً به کارت زیر واریز کنید.
[L231] 💰
[L231] مبلغ
[L232] 💳
[L232] شماره کارت
[L233] 👤
[L233] به نام
[L234] 🏦
[L234] بانک
[L235] 🧾
[L235] کد پیگیری
[L236] ⏳
[L236] مهلت پرداخت
[L236] {cpFa(minutes)} دقیقه
[L237] 💡 پس از واریز، روی «ارسال رسید» بزنید و تصویر رسید را بفرستید.
[L238] 📤 ارسال رسید
[L238] cpay:rcpt:{p.id}
[L238] ↩️ تغییر مبلغ
[L238] cpay:chg:{p.id}
[L238] ❌ انصراف
[L238] cpay:x:{p.id}
```

**Buttons:**
```
[ ❌ انصراف ] → cpay:x:{p.id}
[ ↩️ تغییر مبلغ ] → cpay:chg:{p.id}
[ 📤 ارسال رسید ] → cpay:rcpt:{p.id}
```

#### expiredView()
**File:** `src/lib/bot/card-payments.ts`

```
[L241] ⌛ مهلت پرداخت تمام شد
[L241] این درخواست منقضی شده است.
[L241] 🧾
[L241] کد پیگیری
[L242] 💡 اگر هنوز واریز نکرده‌اید، یک درخواست جدید بسازید.
[L243] ➕ شارژ جدید
```

**Buttons:**
```
[ ➕ شارژ جدید ] → cpay:card
```

#### askReceipt()
**File:** `src/lib/bot/card-payments.ts`

```
[L264] ℹ️ رسید قبلاً ارسال شده
[L264] این پرداخت در حال بررسی یا رسیدگی‌شده است.
[L264] 🧾
[L264] کد پیگیری
[L265] 👛 کیف پول
[L268] cpay:receipt:{p.id}
[L269] 📤 ارسال رسید
[L269] تصویر رسید پرداخت را بفرستید.
[L269] 🧾
[L269] کد پیگیری
[L269] 💰
[L269] مبلغ
[L270] 💡 رسید باید شماره پیگیری و مبلغ را نشان دهد.
[L270] ❌ انصراف
[L270] cpay:x:{p.id}
```

**Buttons:**
```
[ 👛 کیف پول ] → menu:wallet
[ ❌ انصراف ] → cpay:x:{p.id}
```

#### handleCardPayCallback()
**File:** `src/lib/bot/card-payments.ts`

```
[L292] ✏️ مبلغ دلخواه
[L292] مبلغ موردنظر را به تومان بفرستید.
[L292] 📉
[L292] حداقل
[L292] 📈
[L292] حداکثر
[L293] 💡 فقط عدد بفرستید.
[L293] ↩️ بازگشت
[L293] ❌ انصراف
[L301] ❌ درخواست لغو شد
[L301] درخواست شارژ لغو شد و هیچ مبلغی ثبت نشد.
[L301] 👛 کیف پول
```

**Buttons:**
```
[ ❌ انصراف ] → menu:wallet
[ ↩️ بازگشت ] → cpay:card
[ 👛 کیف پول ] → menu:wallet
```

#### handleCardPayText()
**File:** `src/lib/bot/card-payments.ts`

```
[L314] ⌛ زمان عملیات تمام شد
[L314] مهلت ورود اطلاعات به پایان رسید.
[L314] 💡 دوباره از کیف پول شروع کنید.
[L314] 👛 کیف پول
[L321] ⚠️ مبلغ نامعتبر
[L321] مبلغ باید بین {cpMoney(s.minAmount)} تا {cpMoney(s.maxAmount)} باشد.
[L321] 💡 فقط عدد بفرستید.
[L322] ↩️ بازگشت
[L322] ❌ انصراف
[L332] ⚠️ رسید نامعتبر
[L332] لطفاً تصویر رسید را به‌صورت عکس بفرستید.
[L332] ❌ انصراف
[L332] cpay:x:{p?.id ?? ""}
```

**Buttons:**
```
[ 👛 کیف پول ] → menu:wallet
[ ❌ انصراف ] → menu:wallet
[ ↩️ بازگشت ] → cpay:card
[ ❌ انصراف ] → cpay:x:{p?.id ?? ""}
```

#### handleCardPayPhoto()
**File:** `src/lib/bot/card-payments.ts`

```
[L351] ✅ رسید دریافت شد
[L351] پرداخت شما در حال بررسی است.
[L352] 🧾
[L352] کد پیگیری
[L352] 💰
[L352] مبلغ
[L352] ⏳
[L352] وضعیت
[L352] در انتظار تأیید
[L353] 💡 معمولاً بررسی کمتر از چند دقیقه طول می‌کشد. نتیجه همین‌جا اطلاع داده می‌شود.
[L353] 👛 کیف پول
```

**Buttons:**
```
[ 👛 کیف پول ] → menu:wallet
```

### 4.0 src/lib/bot/commands.ts

#### publicCommands()
**File:** `src/lib/bot/commands.ts`

```
[L18] شروع
[L19] 🏠 منوی اصلی
[L20] 🛒 خرید سرویس
[L21] 📦 سرویس‌های من
[L22] 💰 کیف پول
[L23] 🎧 پشتیبانی
[L24] 📚 آموزش اتصال
[L26] 🧪 تست رایگان
[L27] 🎁 دعوت دوستان
```

#### ADMIN_COMMAND()
**File:** `src/lib/bot/commands.ts`

```
[L31] 🛠 پنل مدیریت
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
[L32] {fa(s)} ثانیه پیش
[L33] {fa(Math.floor(s / 60))} دقیقه پیش
[L34] {fa(Math.floor(s / 3600))} ساعت پیش
[L35] {fa(Math.floor(s / 86400))} روز پیش
```

#### row()
**File:** `src/lib/bot/dashboard.ts`

```
[L51] {emoji} {label}: {value}
```

#### P()
**File:** `src/lib/bot/dashboard.ts`

```
[L55] <b>{markTitle(title)}</b>
```

#### HOME()
**File:** `src/lib/bot/dashboard.ts`

```
[L81] 🏠 منوی اصلی
```

**Buttons:**
```
[ 🏠 منوی اصلی ] → admin:console
```

#### BACK()
**File:** `src/lib/bot/dashboard.ts`

```
[L82] ↩️ بازگشت
```

#### REFRESH()
**File:** `src/lib/bot/dashboard.ts`

```
[L83] 🔄 تازه‌سازی
```

#### DENIED()
**File:** `src/lib/bot/dashboard.ts`

```
[L87] ⛔ دسترسی ندارید
[L87] این بخش برای نقش شما فعال نیست.
```

#### statsError()
**File:** `src/lib/bot/dashboard.ts`

```
[L90] ❌ آمار خوانده نشد
[L90] 🔴 خواندن اطلاعات با خطا مواجه شد.
[L90] 💡 چند لحظه بعد دوباره تلاش کنید.

🆔 کد پیگیری: <code>{code}</code>
[L91] 🔄 تلاش دوباره
```

#### traceCode()
**File:** `src/lib/bot/dashboard.ts`

```
[L94] E-{Math.floor(Math.random() * 0x10000).toString(16).toUpperCase().padStart(4, "0")}
```

#### (module)()
**File:** `src/lib/bot/dashboard.ts`

```
[L98] 🔴
[L98] 🟡
[L98] ⚪
[L98] 🟢
```

#### overallStatus()
**File:** `src/lib/bot/dashboard.ts`

```
[L111] 🔴
[L111] {fa(s.serversDown)} سرور قطع است
[L112] 🔴
[L112] خطای دیتابیس
[L113] 🔴
[L113] زمان‌بند متوقف است
[L114] 🔴
[L114] خطای وبهوک
[L115] ⚪
[L115] نامشخص
[L116] 🟡
[L116] {fa(s.overduePayments ?? 0)} پرداخت معوق
[L117] 🟡
[L117] {fa(s.queued ?? 0)} سفارش در صف
[L118] 🟡
[L118] {fa(s.failedServices ?? 0)} سرویس ناموفق
[L119] 🟢
[L119] پایدار
```

#### pct()
**File:** `src/lib/bot/dashboard.ts`

```
[L190] {p > 0 ? "+" : p < 0 ? "-" : ""}{fa(Math.abs(p))}٪
```

#### parseJalali()
**File:** `src/lib/bot/dashboard.ts`

```
[L202] {y}{String(mo).padStart(2, "0")}{String(d).padStart(2, "0")}
```

#### rangeProblem()
**File:** `src/lib/bot/dashboard.ts`

```
[L209] تاریخ را به شکل سال/ماه/روز شمسی بفرستید.
[L210] تاریخ پایان نباید قبل از شروع باشد.
[L211] بازه نباید بیشتر از {fa(MAX_RANGE_DAYS)} روز باشد.
```

#### safe()
**File:** `src/lib/bot/dashboard.ts`

```
[L248] dash_{op}
```

#### loadSnapshot()
**File:** `src/lib/bot/dashboard.ts`

```
[L289] enabled,last_tick_at,payment_overdue_min
[L294] name,flag,enabled,health_status
```

#### statusRow()
**File:** `src/lib/bot/dashboard.ts`

```
[L331] وضعیت کلی
```

#### serversValue()
**File:** `src/lib/bot/dashboard.ts`

```
[L336] {fa(h.healthy)} از {fa(h.total)} سالم
[L337] {base} · 🔴 {down.slice(0, 3).map((x) => esc(x.name)).join("، ")}
```

#### dashboardScreen()
**File:** `src/lib/bot/dashboard.ts`

```
[L341] 📊 داشبورد
[L341] وضعیت لحظه‌ای فروشگاه.
[L343] 👤
[L343] کاربران
[L343] {fa(s.users)} (امروز {fa(s.usersToday)} جدید)
[L344] 📦
[L344] سرویس فعال
[L345] 🖥
[L345] سرورها
[L346] 💳
[L346] پرداخت در انتظار
[L347] 💬
[L347] تیکت باز
[L348] 💰
[L348] فروش امروز
[L349] 💡 آخرین به‌روزرسانی: {hhmm(s.at)}
[L350] 💳 پرداخت‌ها (
[L351] 💬 تیکت‌ها (
[L353] 📈 گزارش‌ها
[L353] 🩺 سلامت سیستم
[L354] 💰 آمار مالی
[L354] 📦 آمار سرویس‌ها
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
[L366] 🔴 خاموش · آخرین اجرا {ago(sch.lastTick, now)}
[L367] 🔴 متوقف · آخرین اجرا {ago(sch.lastTick, now)}
[L368] 🟢 روشن · آخرین اجرا {ago(sch.lastTick, now)}
[L370] 🟢 فعال
[L370] 🔴 خطا{wh.lastError ? ` · آخرین خطا ${ago(wh.lastError, now)}` : " · تنظیم نشده"}
[L372] 🩺 سلامت سیستم
[L372] وضعیت لحظه‌ای اجزای اصلی ربات.
[L374] 🖥
[L374] سرورها
[L375] 🗄
[L375] دیتابیس
[L375] 🔴 خطا
[L375] 🟢 سالم
[L376] 🔗
[L376] وبهوک
[L377] ⏰
[L377] زمان‌بند
[L378] 🛒
[L378] سفارش در صف
[L379] 💳
[L379] پرداخت معوق
[L380] 💡 آخرین بررسی: {hhmm(s.at)}
[L382] 🖥 سلامت سرورها
[L383] ⏰ زمان‌بند
```

**Buttons:**
```
[ 🖥 سلامت سرورها ] → admin:hsrv
[ ⏰ زمان‌بند ] → admin:sch
```

#### REPORT_META()
**File:** `src/lib/bot/dashboard.ts`

```
[L406] 📈 گزارش امروز
[L406] دیروز
[L407] 📈 گزارش این هفته
[L407] هفتهٔ قبل
[L408] 📈 گزارش این ماه
[L408] ماه قبل
```

#### REPORTS_MENU()
**File:** `src/lib/bot/dashboard.ts`

```
[L411] 📈 گزارش‌ها
[L411] بازهٔ گزارش را انتخاب کنید.
[L412] 📅 امروز
[L412] 📅 این هفته
[L412] 📅 این ماه
[L412] ✏️ بازهٔ دلخواه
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
[L417] {fa(c)} ({pct(c, prev ? p : null)})
```

#### reportScreen()
**File:** `src/lib/bot/dashboard.ts`

```
[L419] 💡 این بازه {fa(opts.customDays ?? 0)} روز است.
[L420] 💡 تا امروز {fa(t.jd)} از {fa(monthLength(t.jy, t.jm))} روز ماه گذشته است.
[L421] 💡 تا امروز {fa(((t.dow + 1) % 7) + 1)} از ۷ روز هفته گذشته است.
[L422] 💡 آخرین به‌روزرسانی: {hhmm(new Date(opts.range.to))}
[L423] 📈 گزارش بازهٔ دلخواه
[L424] گزارش بازهٔ انتخاب‌شده.
[L424] مقایسه با {REPORT_META[opts.kind].vs} در پرانتز است.
[L425] 📅
[L425] بازه
[L426] 👤
[L426] کاربر جدید
[L427] 🛒
[L427] سفارش پرداخت‌شده
[L428] 💰
[L428] فروش
[L428] {money(cur.sales)} ({pct(cur.sales, prev ? prev.sales : null)})
[L429] 📦
[L429] سرویس جدید
[L430] 🔁
[L430] تمدید
[L431] 💬
[L431] تیکت
[L431] {fa(cur.tickets)} ({fa(cur.solved)} حل‌شده)
[L434] 📈 بازه‌ها
[L435] 💰 آمار مالی
[L435] 📦 آمار سرویس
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
[L442] ✖️ لغو
```

**Buttons:**
```
[ ✖️ لغو ] → admin:rep
```

#### customStep1()
**File:** `src/lib/bot/dashboard.ts`

```
[L444] ✏️ بازهٔ دلخواه · مرحلهٔ ۱ از ۲
[L444] تاریخ شروع را بفرستید.
[L444] 💡 مثال: <code>1405/08/01</code>
```

#### customStep2()
**File:** `src/lib/bot/dashboard.ts`

```
[L448] ✏️ بازهٔ دلخواه · مرحلهٔ ۲ از ۲
[L448] تاریخ پایان را بفرستید.
[L448] 📅
[L448] شروع
[L448] 💡 مثال: <code>1405/08/27</code>
```

#### customInvalid()
**File:** `src/lib/bot/dashboard.ts`

```
[L451] ⚠️ ورودی نامعتبر
[L451] 💡 مثال: <code>{sample}</code>
```

#### CUSTOM_EXPIRED()
**File:** `src/lib/bot/dashboard.ts`

```
[L452] ⌛ مهلت ورود تمام شد
[L452] از منو دوباره شروع کنید.
```

#### financeScreen()
**File:** `src/lib/bot/dashboard.ts`

```
[L458] 💰 آمار مالی
[L458] خلاصهٔ فروش و پرداخت‌ها.
[L459] 💰
[L459] فروش امروز
[L460] 💰
[L460] فروش این هفته
[L461] 💰
[L461] فروش این ماه
[L462] 🛒
[L462] سفارش پرداخت‌شده امروز
[L463] 💳
[L463] پرداخت در انتظار
[L463] {fa(f.pending)} ({money(f.pendingSum)})
[L463] 🟢
[L463] پرداخت در انتظار
[L463] ندارد
[L464] 👛
[L464] مجموع کیف پول‌ها
[L465] 🔁
[L465] بازگشت وجه این ماه
[L466] 💡 آخرین به‌روزرسانی: {hhmm(at)}
[L468] 💳 در انتظار تأیید
[L468] 🧾 تراکنش‌ها
[L469] 📈 گزارش مالی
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
[L498] 📦 آمار سرویس‌ها
[L498] وضعیت همهٔ سرویس‌های فروخته‌شده.
[L499] 🟢
[L499] فعال
[L500] ⌛
[L500] منقضی
[L501] 🟡
[L501] در حال پردازش
[L502] 🔴
[L502] ناموفق
[L503] 📅
[L503] نزدیک انقضا
[L503] {fa(s.nearExpiry)} (تا ۷ روز آینده)
[L504] 📈
[L504] مصرف بالای ۸۵٪
[L505] 🖥
[L505] پرفروش‌ترین سرور
[L505] {esc(s.top.name)} ({fa(s.top.count)})
[L506] 💡 آخرین همگام‌سازی مصرف: {ago(s.lastSync, now)}
[L508] 🟢 فعال
[L508] ⌛ منقضی
[L509] 🟡 در حال پردازش
[L509] 🖥 به تفکیک سرور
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
[L522] server_id,volume_gb,volume_gb_exact,used_bytes
[L523] id,name
```

#### emoji()
**File:** `src/lib/bot/dashboard.ts`

```
[L540] ⚪
[L540] 🟢
[L540] ⚪
[L540] 🔴
```

#### byServerScreen()
**File:** `src/lib/bot/dashboard.ts`

```
[L541] 🖥 سرویس‌ها به تفکیک سرور
[L542] {fa(s.active)} فعال · {fa(s.expired)} منقضی
[L542] ⚪ هنوز سروری ثبت نشده است.
[L543] 💡 صفحهٔ {fa(p + 1)} از {fa(pages)}
[L545] ◀️ قبلی
[L545] admin:sstsrv:{p - 1}
[L546] {fa(p + 1)} از {fa(pages)}
[L547] بعدی ▶️
[L547] admin:sstsrv:{p + 1}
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
[L553] id,name,enabled,health_status
[L554] server_id,status
```

#### serverProgress()
**File:** `src/lib/bot/dashboard.ts`

```
[L567] ⏳ در حال بررسی سرورها…
[L567] 🖥
[L567] بررسی‌شده
[L567] {fa(done)} از {fa(total)}
[L567] 🔴
[L567] ناموفق
[L567] لطفاً چند لحظه صبر کنید.
```

#### serverResultScreen()
**File:** `src/lib/bot/dashboard.ts`

```
[L570] 🖥 سلامت سرورها
[L570] نتیجهٔ تست اتصال همهٔ سرورها.
[L571] ⚪
[L571] 🟢
[L571] 🔴
[L571] {r.ok === null ? "غیرفعال" : r.ok ? "برقرار" : "قطع"} · {fa(r.services)} سرویس
[L571] ⚪ هنوز سروری ثبت نشده است.
[L572] 💡 سرور قطع‌شده را از «سرورها» بررسی کنید.
[L573] 🔄 بررسی دوباره
```

**Buttons:**
```
[ 🔄 بررسی دوباره ] → admin:hsrv
```

#### edit()
**File:** `src/lib/bot/dashboard.ts`

```
[L584] ℹ️ تغییری نشده
```

#### guarded()
**File:** `src/lib/bot/dashboard.ts`

```
[L593] dash_{op}
```

#### dashboardCallback()
**File:** `src/lib/bot/dashboard.ts`

```
[L607] ℹ️ تغییری نشده
[L615] {keyLabel(c)} تا {keyLabel(d)}
[L624] {jday(new Date(range.from + 12 * 3600e3))} تا {jday(new Date(now))}
[L645] admin:sstsrv:{b ?? 0}
```

#### dashboardText()
**File:** `src/lib/bot/dashboard.ts`

```
[L690] تاریخ را به شکل سال/ماه/روز شمسی بفرستید.
[L711] {keyLabel(from)} تا {keyLabel(key ?? "")}
```

### 4.0 src/lib/bot/forced.ts

#### when()
**File:** `src/lib/bot/forced.ts`

```
[L32] {RLM}{JDATE.format(d)} - {JTIME.format(d)}
```

#### FM()
**File:** `src/lib/bot/forced.ts`

```
[L38] <b>{markTitle(title)}</b>
[L40] 💡 {tip}
```

#### L()
**File:** `src/lib/bot/forced.ts`

```
[L43] {emoji} {label}: {typeof value === "number" ? fa(value) : value}
```

#### NAV()
**File:** `src/lib/bot/forced.ts`

```
[L46] ↩️ بازگشت
[L46] 🏠 منوی اصلی
```

**Buttons:**
```
[ ↩️ بازگشت ] → admin:fc
[ 🏠 منوی اصلی ] → admin:home
```

#### CANCEL()
**File:** `src/lib/bot/forced.ts`

```
[L47] ❌ انصراف
```

**Buttons:**
```
[ ❌ انصراف ] → admin:cancel
```

#### chName()
**File:** `src/lib/bot/forced.ts`

```
[L70] @{c.username}
```

#### chLink()
**File:** `src/lib/bot/forced.ts`

```
[L71] https://t.me/{c.username}
```

#### BOT_ACCESS_ERRORS()
**File:** `src/lib/bot/forced.ts`

```
[L115] chat not found
[L115] bot is not a member
[L115] not enough rights
[L115] member list is inaccessible
[L115] bot was kicked
```

#### gateMessage()
**File:** `src/lib/bot/forced.ts`

```
[L158] کانال
[L158] هر دو کانال
[L158] همهٔ کانال‌های
[L159] 🔐 <b>کاربر گرامی، خوش آمدید.</b>

برای استفاده از خدمات ربات ApexNet، لطفاً ابتدا در {channelPhrase} رسمی زیر عضو شوید و سپس دکمهٔ «✅ عضو شدم» را انتخاب نمایید.

با سپاس از همراهی شما 🌱
[L163] 📢 {c.title?.trim() || (c.username ? "@" + c.username : "کانال رسمی ApexNet")}
[L165] ✅ عضو شدم
```

**Buttons:**
```
[ 📢 {c.title?.trim() || (c.username ? "@" + c.username : "کانال رسمی ApexNet")} ] → URL: {url}
[ ✅ عضو شدم ] → fc:check
```

#### VERIFIED_MSG()
**File:** `src/lib/bot/forced.ts`

```
[L169] ✅ عضویت شما تأیید شد

حالا می‌توانید از امکانات ربات استفاده کنید.
```

#### CHECK_FAILED_MSG()
**File:** `src/lib/bot/forced.ts`

```
[L170] ⚠️ بررسی ناموفق
[L170] الان نمی‌تونیم عضویتت رو بررسی کنیم.
[L170] چند لحظه دیگه دوباره امتحان کن.
```

#### STILL_MISSING()
**File:** `src/lib/bot/forced.ts`

```
[L171] هنوز در همه‌ی کانال‌ها عضو نشدی. بعد از عضویت دوباره بزن.
```

#### forcedUsageGuard()
**File:** `src/lib/bot/forced.ts`

```
[L211] 📌 اول در کانال‌ها عضو شو.
```

#### handleCheck()
**File:** `src/lib/bot/forced.ts`

```
[L224] 🔄 تلاش دوباره
[L241] 🔄 تلاش دوباره
```

**Buttons:**
```
[ 🔄 تلاش دوباره ] → fc:check
[ 🔄 تلاش دوباره ] → fc:check
```

#### status()
**File:** `src/lib/bot/forced.ts`

```
[L265] 🟢
[L265] ⚪
[L265] وضعیت
[L265] فعال
[L265] غیرفعال
```

#### home()
**File:** `src/lib/bot/forced.ts`

```
[L270] 📌 عضویت اجباری
[L270] هنوز کانالی برای عضویت اجباری ثبت نشده است.
[L271] ⚪
[L271] وضعیت
[L271] غیرفعال
[L271] 📢
[L271] کانال‌ها
[L271] با «➕ افزودن کانال» شروع کنید.
[L272] ➕ افزودن کانال
[L272] ↩️ بازگشت
[L272] 🏠 منوی اصلی
[L276] 📌 عضویت اجباری
[L276] کاربران برای استفاده از ربات باید در کانال‌های زیر عضو باشند.
[L277] 📢
[L277] کانال‌ها
[L277] ✅
[L277] بررسی موفق امروز
[L277] 🚫
[L277] ردشده امروز
[L278] ربات باید در هر کانال ادمین باشد تا عضویت را بررسی کند.
[L279] 📢 کانال‌ها
[L279] ➕ افزودن کانال
[L280] ⚪ غیرفعال کردن
[L280] 🟢 فعال کردن
[L280] 👁 پیش‌نمایش
[L281] ↩️ بازگشت
[L281] 🏠 منوی اصلی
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
[L290] ⚪ عضویت اجباری غیرفعال شد
[L290] کاربران بدون عضویت هم می‌توانند از ربات استفاده کنند.
[L291] 📢
[L291] کانال‌های ثبت‌شده
[L291] هر وقت خواستید دوباره فعالش کنید.
[L292] 📌 عضویت اجباری
[L292] 🏠 منوی اصلی
[L297] ⚠️ فعال‌سازی ممکن نیست
[L297] هیچ کانال فعالی ثبت نشده است.
[L297] 📢
[L297] کانال‌های فعال
[L297] اول یک کانال اضافه کنید.
[L298] ➕ افزودن کانال
[L298] ↩️ بازگشت
[L303] 🟢 عضویت اجباری فعال شد
[L303] از همین حالا کاربران باید عضو کانال‌ها باشند.
[L304] 📢
[L304] کانال‌های فعال
[L304] ادمین‌ها از این بررسی معاف هستند.
[L305] 📌 عضویت اجباری
[L305] 🏠 منوی اصلی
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
[L313] ◀️ قبلی
[L313] admin:fcl:p:{page - 1}
[L314] بعدی ▶️
[L314] admin:fcl:p:{page + 1}
[L315] 📢 کانال‌ها
[L315] کانال‌های عضویت اجباری.
[L316] 🔢
[L316] تعداد کل
[L316] 🟢
[L316] فعال
[L316] ⚪
[L316] غیرفعال
[L317] یک کانال را برای مدیریت انتخاب کنید.
[L318] {!c.enabled ? "⚪" : c.botIsAdmin ? "🟢" : "⚠️"} {c.username ? "@" + c.username : c.title}
[L319] ➕ افزودن کانال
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
[L323] این کانال فعلاً بررسی نمی‌شود.
[L323] تا ادمین‌شدن ربات، این کانال بررسی نمی‌شود.
[L323] با «غیرفعال کردن»، عضویت در این کانال دیگر لازم نیست.
[L324] 📢 {chName(c)}
[L324] جزئیات کانال عضویت اجباری.
[L326] 🤖
[L326] دسترسی ربات
[L326] ادمین
[L326] ⚠️
[L326] دسترسی ربات
[L326] ادمین نیست
[L327] 🔗
[L327] لینک
[L328] 🕒
[L328] افزوده‌شده
[L330] 🩺 بررسی ربات
[L330] ✏️ ویرایش لینک
[L331] ⚪ غیرفعال کردن
[L331] 🟢 فعال کردن
[L331] 🗑 حذف
[L332] ↩️ بازگشت
[L332] 🏠 منوی اصلی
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
[L342] ➕ افزودن کانال
[L342] آیدی کانال را بفرستید یا یک پیام از کانال را به ربات فوروارد کنید.
[L342] مثال: @ApexNet. برای کانال خصوصی، پیام را فوروارد کنید.
```

#### BAD_ID()
**File:** `src/lib/bot/forced.ts`

```
[L343] ⚠️ آیدی نامعتبر
[L343] آیدی باید با @ شروع شود و ۵ تا ۳۲ حرف انگلیسی، عدد یا _ باشد.
[L343] دوباره بفرستید یا پیامی از کانال فوروارد کنید.
```

#### BAD_LINK()
**File:** `src/lib/bot/forced.ts`

```
[L344] ⚠️ لینک نامعتبر
[L344] لینک دعوت باید با https://t.me/ شروع شود.
[L344] لینک را دوباره بفرستید.
```

#### notAdminMsg()
**File:** `src/lib/bot/forced.ts`

```
[L345] ⚠️ ربات ادمین نیست
[L345] ربات باید در این کانال ادمین باشد تا عضویت را بررسی کند.
[L345] 📢
[L345] کانال
[L345] ربات را ادمین کنید و «🔄 بررسی دوباره» را بزنید.
```

#### limitMsg()
**File:** `src/lib/bot/forced.ts`

```
[L346] ⚠️ سقف کانال‌ها پر شده است
[L346] حداکثر {fa(MAX_CHANNELS)} کانال می‌توانید ثبت کنید.
[L346] 📢
[L346] کانال‌های ثبت‌شده
[L346] برای افزودن کانال جدید، یکی از قبلی‌ها را حذف کنید.
```

#### startAdd()
**File:** `src/lib/bot/forced.ts`

```
[L351] 📢 کانال‌ها
[L351] ↩️ بازگشت
```

**Buttons:**
```
[ 📢 کانال‌ها ] → admin:fcl
[ ↩️ بازگشت ] → admin:fc
```

#### resolveAndAdd()
**File:** `src/lib/bot/forced.ts`

```
[L362] ⚠️ کانال پیدا نشد
[L362] کانالی با این آیدی وجود ندارد یا ربات به آن دسترسی ندارد.
[L362] 📢
[L362] ورودی
[L362] آیدی را بررسی کنید و دوباره بفرستید.
[L370] ⚠️ کانال تکراری
[L370] این کانال قبلاً در فهرست ثبت شده است.
[L370] 📢
[L370] کانال
[L370] برای تغییر، آن را از فهرست کانال‌ها انتخاب کنید.
[L370] 📢 کانال‌ها
[L370] ↩️ بازگشت
[L375] 📢 کانال‌ها
[L375] ↩️ بازگشت
[L380] 🔄 بررسی دوباره
[L385] 🔗 لینک دعوت
[L385] این کانال خصوصی است. لینک دعوت آن را بفرستید.
[L385] 📢
[L385] کانال
[L385] کاربران با همین لینک عضو می‌شوند.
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
[L400] ✅ کانال اضافه شد
[L400] عضویت در این کانال از همین حالا اجباری است.
[L401] 📢
[L401] کانال
[L401] 🟢
[L401] وضعیت
[L401] فعال
[L401] 🤖
[L401] دسترسی ربات
[L401] ادمین
[L402] کاربران برای ادامه باید عضو شوند.
[L402] عضویت اجباری هنوز خاموش است؛ از صفحه‌ی اصلی فعالش کنید.
[L403] ➕ کانال بعدی
[L403] 📢 کانال‌ها
```

**Buttons:**
```
[ ➕ کانال بعدی ] → admin:fcadd
[ 📢 کانال‌ها ] → admin:fcl
```

#### forcedAdminText()
**File:** `src/lib/bot/forced.ts`

```
[L418] @{link[1]}
[L419] @{t.replace(/^@/, "")}
[L443] ✅ ذخیره شد
[L443] لینک دعوت به‌روزرسانی شد.
[L443] 📢
[L443] کانال
[L443] 🔗
[L443] لینک
[L443] کاربران از همین حالا با لینک جدید عضو می‌شوند.
[L444] 📢 صفحه‌ی کانال
[L444] 📌 عضویت اجباری
[L444] 🏠 منوی اصلی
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
[L459] ⚠️ غیرفعال کردن عضویت اجباری
[L459] آیا مطمئنید؟ کاربران بدون عضویت در کانال‌ها هم می‌توانند از ربات استفاده کنند.
[L460] 📢
[L460] کانال‌های ثبت‌شده
[L460] هر وقت می‌توانید دوباره فعالش کنید.
[L461] ⚪ تأیید غیرفعال‌سازی
[L479] ⚠️ پیش‌نمایش ممکن نیست
[L479] هیچ کانال فعالی برای نمایش وجود ندارد.
[L479] اول یک کانال اضافه کنید.
[L479] ↩️ بازگشت
[L482] ↩️ بازگشت
[L495] 🩺 بررسی ربات
[L495] دسترسی ربات در این کانال بررسی شد.
[L495] ربات در این کانال ادمین نیست.
[L496] 📢
[L496] کانال
[L496] 🤖
[L496] دسترسی ربات
[L496] ادمین
[L496] ادمین نیست
[L496] ✅
[L496] نتیجه
[L496] آماده
[L496] ⚠️
[L496] نتیجه
[L496] نیازمند اقدام
[L497] عضویت این کانال بدون مشکل بررسی می‌شود.
[L497] ربات را ادمین کنید و دوباره بررسی کنید.
[L498] 🩺 بررسی دوباره
[L498] 📢 صفحه‌ی کانال
[L498] 🏠 منوی اصلی
[L504] ✏️ ویرایش لینک
[L504] لینک جدید را بفرستید.
[L504] 🔗
[L504] لینک فعلی
[L504] لینک باید با https://t.me/ شروع شود.
[L512] ⚠️ غیرفعال کردن کانال
[L512] آیا مطمئنید؟ کاربران دیگر برای استفاده از ربات نیازی به عضویت در این کانال ندارند.
[L513] 📢
[L513] کانال
[L513] هر وقت می‌توانید دوباره فعالش کنید.
[L514] ⚪ تأیید غیرفعال‌سازی
[L514] ❌ انصراف
[L520] 🩺 بررسی ربات
[L520] 📢 صفحه‌ی کانال
[L520] 🏠 منوی اصلی
[L526] ✅ ذخیره شد
[L526] وضعیت کانال به‌روزرسانی شد.
[L526] 📢
[L526] کانال
[L527] کاربران از همین حالا باید عضو این کانال باشند.
[L528] 📢 صفحه‌ی کانال
[L528] 📌 عضویت اجباری
[L528] 🏠 منوی اصلی
[L536] ✅ ذخیره شد
[L536] وضعیت کانال به‌روزرسانی شد.
[L536] 📢
[L536] کانال
[L537] کاربران دیگر ملزم به عضویت در این کانال نیستند. عضویت اجباری هم خودکار غیرفعال شد.
[L537] کاربران دیگر ملزم به عضویت در این کانال نیستند.
[L538] 📢 صفحه‌ی کانال
[L538] 📌 عضویت اجباری
[L538] 🏠 منوی اصلی
[L542] 🗑 حذف کانال
[L542] این کانال از فهرست عضویت اجباری برداشته می‌شود.
[L542] 📢
[L542] کانال
[L542] اگر فقط می‌خواهید موقتاً کنار برود، «غیرفعال کردن» را بزنید.
[L543] 🗑 بله، حذف شود
[L543] ❌ انصراف
[L550] ✅ حذف شد
[L550] کانال از عضویت اجباری برداشته شد.
[L550] 📢
[L550] کانال
[L551] عضویت اجباری هم خودکار غیرفعال شد.
[L551] هر وقت خواستید دوباره اضافه‌اش کنید.
[L552] 📢 کانال‌ها
[L552] 📌 عضویت اجباری
[L552] 🏠 منوی اصلی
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
[L24] ⏳
[L24] 🔴
[L24] ⚪
[L24] ✅
```

#### orderItemLabel()
**File:** `src/lib/bot/item-grid.ts`

```
[L28] 🛒 | {publicId} | {orderStatusEmoji(status)}
```

### 4.0 src/lib/bot/public-id.ts

#### normalizePublicId()
**File:** `src/lib/bot/public-id.ts`

```
[L19] AX-{m[1]}
```

### 4.0 src/lib/bot/referrals.ts

#### navRow()
**File:** `src/lib/bot/referrals.ts`

```
[L54] ↩️ بازگشت
[L54] 🏠 منوی اصلی
```

**Buttons:**
```
[ 🏠 منوی اصلی ] → menu:home
[ ↩️ بازگشت ] → menu:home
```

#### referralScreen()
**File:** `src/lib/bot/referrals.ts`

```
[L60] 🎁 پاداش هر دعوت: {cpMoney(settings.rewardToman)}
[L61] 👤 دعوت‌شده‌ها: {n(stats.total)}
[L62] ✅ پاداش دریافت‌شده: {cpMoney(stats.sum)}
[L65] 💡 پس از عضویت دوست شما، {cpMoney(settings.rewardToman)} بلافاصله به کیف پولتان اضافه می‌شود.
[L66] 💡 لینک شما فعال است و دعوت‌ها شمارش می‌شوند.
[L67] 👥 <b>دعوت دوستان</b>

دوستانتان را دعوت کنید و پاداش بگیرید.

{lines}

🔗 لینک دعوت:
{cpEsc(link)}

{tip}
[L69] 📤 اشتراک‌گذاری لینک
[L69] https://t.me/share/url?url={encodeURIComponent(link)}
[L70] 📋 دعوت‌های من
```

**Buttons:**
```
[ 📋 دعوت‌های من ] → ref:list:0
[ 📤 اشتراک‌گذاری لینک ] → URL: https://t.me/share/url?url={encodeURIComponent(link)}
```

#### referralList()
**File:** `src/lib/bot/referrals.ts`

```
[L82] 📋 دعوت‌های من
[L82] وضعیت پاداش هر دوست دعوت‌شده.
[L83] 🔢
[L83] تعداد کل
[L84] 📄
[L84] صفحه
[L84] {n(page + 1)} از {n(pagesN)}
[L85] 💡 پاداش هر دوست پس از عضویت او به کیف پول شما اضافه می‌شود.
[L85] 💡 هنوز کسی با لینک شما وارد نشده است.
[L89] {r.reward_status === "paid" ? "✅" : r.reward_status === "available" ? "🎁" : "⏳"} {name} · {jday(r.created_at)}
[L91] ◀️ قبلی
[L91] ref:list:{page - 1}
[L92] بعدی ▶️
[L92] ref:list:{page + 1}
[L94] ↩️ بازگشت
[L94] 🏠 منوی اصلی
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
[L110] 🎁 دریافت پاداش
[L110] 🎁 Claim reward
[L111] 🏠 منوی اصلی
[L111] 🏠 Main menu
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
[L15] ↩️ بازگشت
```

#### STATUS_LABEL()
**File:** `src/lib/bot/sched-admin.ts`

```
[L16] 🟢 فعال
[L16] 🟡 متوقف
[L16] 🔴 بدون پاسخ
```

#### mainView()
**File:** `src/lib/bot/sched-admin.ts`

```
[L25] <b>⏰ زمان‌بند</b>
[L25] مدیریت هشدارها و بررسی‌های خودکار.
[L26] 📡
[L26] وضعیت
[L26] 🕒
[L26] آخرین اجرا
[L27] ⏱
[L27] فاصله‌ی بررسی
[L27] 🔔
[L27] هشدارهای فعال
[L27] {num(enabledAlertCount(s))} از {num(6)}
[L28] 💡 تنظیمات بلافاصله اعمال می‌شود.
[L31] ⏸ توقف زمان‌بند
[L31] ▶️ شروع زمان‌بند
[L32] 🔔 هشدارها
[L32] ⏱ فاصله‌ها
[L33] ⚙️ آستانه‌ها
[L33] 📜 گزارش
[L34] ▶️ اجرای دستی
```

#### stopConfirmView()
**File:** `src/lib/bot/sched-admin.ts`

```
[L39] <b>⚠️ توقف زمان‌بند</b>

با توقف، هیچ هشدار و بررسی خودکاری انجام نمی‌شود. مطمئنید؟
[L40] ✅ بله، متوقف شود
[L40] ❌ خیر
```

#### alertLabel()
**File:** `src/lib/bot/sched-admin.ts`

```
[L46] حجم {num(s.usage_percent)}٪
[L47] حجم اتمام
[L48] {num(s.expiry_days)} روز تا انقضا
[L49] مهلت اتمام شد
[L50] سلامت سرورها
[L51] پرداخت‌های معوق
```

#### ALERT_ROW()
**File:** `src/lib/bot/sched-admin.ts`

```
[L54] 📈
[L54] 📦
[L54] ⏳
[L54] ⛔
[L54] 🖥
[L54] 💳
```

#### alertRowLabel()
**File:** `src/lib/bot/sched-admin.ts`

```
[L56] حجم {num(s.usage_percent)} درصد
```

#### onOff()
**File:** `src/lib/bot/sched-admin.ts`

```
[L57] 🟢 روشن
[L57] ⚪ خاموش
```

#### alertsView()
**File:** `src/lib/bot/sched-admin.ts`

```
[L61] <b>🔔 هشدارها</b>
[L62] برای روشن یا خاموش کردن هر مورد بزنید.
[L64] 💡 هشدارهای خاموش برای کسی ارسال نمی‌شوند.
[L67] {s[k] ? '🟢' : '⚪'} {alertLabel(k, s)}
[L67] sch:alt:{start + j}
```

#### GROUP_META()
**File:** `src/lib/bot/sched-admin.ts`

```
[L73] 📊
[L73] حجم و سلامت سرورها
[L73] 📊 حجم و سلامت
[L73] فاصله‌ی حجم و سلامت
[L73] هر چند وقت یک‌بار حجم سرویس‌ها و سلامت سرورها بررسی شود؟
[L73] فاصله‌ی کوتاه‌تر یعنی هشدار سریع‌تر، ولی فشار بیشتری به سرورها می‌آورد.
[L74] ⏳
[L74] انقضا و مهلت
[L74] ⏳ انقضا و مهلت
[L74] فاصله‌ی انقضا و مهلت
[L74] هر چند وقت یک‌بار انقضای سرویس‌ها و پایان مهلت‌ها بررسی شود؟
[L74] برای انقضا معمولاً بازه‌ی طولانی‌تر هم کافی است.
[L75] 💳
[L75] پرداخت‌های معوق
[L75] 💳 پرداخت‌های معوق
[L75] فاصله‌ی پرداخت‌های معوق
[L75] هر چند وقت یک‌بار پرداخت‌های معوق بررسی شود؟
[L75] تغییر از بررسی بعدی اعمال می‌شود.
```

#### intervalsView()
**File:** `src/lib/bot/sched-admin.ts`

```
[L81] <b>⏱ فاصله‌ی بررسی</b>
[L82] هر بخش هر چند وقت یک‌بار بررسی شود؟
[L84] 💡 {GROUP_META.fast.hint}
[L86] sch:ivg:{g}
```

#### intervalGroupView()
**File:** `src/lib/bot/sched-admin.ts`

```
[L92] <b>⏱ {m.title}</b>
[L92] 🔹
[L92] مقدار فعلی
[L92] 💡 {m.hint}
[L93] {v === cur ? '✅ ' : ''}{intervalLabel(v)}
[L93] sch:ivs:{g}:{v}
```

#### TH_META()
**File:** `src/lib/bot/sched-admin.ts`

```
[L100] <b>📈 آستانه‌ی هشدار حجم</b>
[L101] وقتی مصرف هر سرویس به این درصد برسد، به مشتری هشدار داده می‌شود.
[L103] 💡 بازه‌ی مجاز ۵۰ تا ۹۹ است. عدد کمتر یعنی هشدار زودتر.
[L104] {num(v)} درصد
[L107] <b>📅 یادآوری انقضا</b>
[L108] چند روز مانده به پایان سرویس، یادآوری برای مشتری ارسال شود؟
[L110] 💡 بازه‌ی مجاز ۱ تا ۳۰ روز است. فرصت تمدید را در نظر بگیرید.
[L111] {num(v)} روز مانده
[L114] <b>🔴 آستانه‌ی قطع سرور</b>
[L115] بعد از چند بررسی ناموفق پشت‌سرهم، سرور «قطع‌شده» اعلام شود؟
[L117] 💡 بازه‌ی مجاز ۱ تا ۱۰ است. عدد بسیار کم ممکن است هشدار اشتباه بدهد.
[L118] {num(v)} بررسی ناموفق
[L121] <b>💳 آستانه‌ی پرداخت معوق</b>
[L122] بعد از چند دقیقه بدون پرداخت، سفارش «معوق» حساب شود؟
[L124] 💡 بازه‌ی مجاز ۵ تا ۱۴۴۰ دقیقه است (۱۴۴۰ دقیقه = ۲۴ ساعت).
[L125] {num(v)} دقیقه
[L128] <b>🔁 تکرار هشدار پرداخت</b>
[L129] تا زمانی که پرداخت انجام نشده، هشدار هر چند ساعت یک‌بار تکرار شود؟
[L131] 💡 بازه‌ی مجاز ۱ تا ۴۸ ساعت است. عدد کم یعنی پیام‌های بیشتر.
[L132] هر {num(v)} ساعت
```

#### thresholdsView()
**File:** `src/lib/bot/sched-admin.ts`

```
[L139] <b>⚙️ آستانه‌ها</b>
[L140] هر آستانه تعیین می‌کند هشدار چه زمانی ارسال شود.
[L141] 📈
[L141] هشدار حجم
[L141] {num(s.usage_percent)} درصد
[L142] 📅
[L142] یادآوری انقضا
[L142] {num(s.expiry_days)} روز مانده
[L143] 🔴
[L143] قطع سرور
[L143] {num(s.health_fail_count)} بررسی ناموفق
[L144] 💳
[L144] پرداخت معوق
[L144] {num(s.payment_overdue_min)} دقیقه
[L145] 🔁
[L145] تکرار هشدار پرداخت
[L145] هر {num(s.payment_repeat_hours)} ساعت
[L146] 💡 برای تغییر هر مورد، دکمه‌اش را بزنید.
[L149] 📈 حجم
[L149] 📅 انقضا
[L150] 🔴 قطع سرور
[L151] 💳 پرداخت معوق
[L151] 🔁 تکرار
```

#### thresholdInputView()
**File:** `src/lib/bot/sched-admin.ts`

```
[L160] 🔹
[L160] مقدار فعلی
[L160] <b>{m.value(s[key])}</b>
[L161] ✏️ فقط یک عدد بفرستید، مثال: <code>{m.example}</code>
[L164] ❌ انصراف
```

#### thresholdSavedMessage()
**File:** `src/lib/bot/sched-admin.ts`

```
[L169] <b>✅ ذخیره شد</b>
[L170] 🔹
[L170] مقدار قبلی
[L171] 🔹
[L171] مقدار جدید
[L171] <b>{m.value(current)}</b>
[L172] 💡 از بررسی بعدی اعمال می‌شود.
```

#### thresholdWarning()
**File:** `src/lib/bot/sched-admin.ts`

```
[L178] <b>⚠️ مقدار نامعتبر</b>
[L179] عدد باید بین <b>{num(r.min)} تا {num(r.max)}</b> باشد.
[L180] ✏️ دوباره بفرستید، مثال: <code>{m.example}</code>
[L181] 💡 فقط عدد انگلیسی یا فارسی، بدون حروف و علامت.
```

#### reportView()
**File:** `src/lib/bot/sched-admin.ts`

```
[L189] └ 🕒 {jDateTime(new Date(e.created_at))}
[L190] 🌿 همه‌چیز آرام است.
[L190] هنوز هشدار یا رویدادی ثبت نشده است.
[L192] <b>📜 گزارش زمان‌بند</b>
[L193] 🕒
[L193] آخرین اجرا
[L194] ✅
[L194] اجرای موفق ۲۴ ساعت اخیر
[L195] ⚠️
[L195] اجرای ناموفق
[L196] 📨
[L196] پیام‌های ارسال‌شده
[L197] 📌 آخرین رویدادها
[L199] 🔄 بروزرسانی
```

#### settingsScreen()
**File:** `src/lib/bot/sched-admin.ts`

```
[L205] <b>⚙️ تنظیمات</b>
[L205] یک بخش را برای مدیریت انتخاب کنید.
[L205] مدیریت بخش‌های خودکار و تنظیمات ربات.
[L205] ⏰
[L205] زمان‌بند
[L206] ⏰ زمان‌بند
[L206] 🔐 امنیت
[L206] 💬 تنظیمات پشتیبانی
[L207] 👥 مدیران
[L208] ↩️ بازگشت
[L208] 🏠 منوی اصلی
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
[L242] ⏳ در حال اجرا...
[L243] ⚠️ اجرا با خطا مواجه شد.
[L247] ✅ اجرا شد · پیام‌های ارسال‌شده: {num(r.sent)}
```

### 4.0 src/lib/bot/sched-engine.ts

#### SVC_COLUMNS()
**File:** `src/lib/bot/sched-engine.ts`

```
[L180] id,server_id,public_id,client_email,volume_gb,volume_gb_exact,expires_at,is_trial,alerts_muted,used_bytes,warned_85,warned_100,warned_exp5,warned_expired,user:apexnet_users(telegram_id,language,expiry_notifications)
```

#### applyHealth()
**File:** `src/lib/bot/sched-engine.ts`

```
[L265] {sv.flag ?? ''} {sv.name}
```

### 4.0 src/lib/bot/sched-pure.ts

#### intervalColumn()
**File:** `src/lib/bot/sched-pure.ts`

```
[L28] interval_{g}_s
```

#### lastRunColumn()
**File:** `src/lib/bot/sched-pure.ts`

```
[L29] last_run_{g}
```

#### jDateTime()
**File:** `src/lib/bot/sched-pure.ts`

```
[L131] {jDate(d)} - {hm(d)}
```

#### relative()
**File:** `src/lib/bot/sched-pure.ts`

```
[L134] {num(s)} ثانیه پیش
[L135] {num(Math.floor(s / 60))} دقیقه پیش
[L136] {num(Math.floor(s / 3600))} ساعت پیش
```

#### outage()
**File:** `src/lib/bot/sched-pure.ts`

```
[L140] ۱ ساعت
[L140] {num(m)} دقیقه
[L142] {num(h)} ساعت و {num(r)} دقیقه
[L142] {num(h)} ساعت
```

#### intervalLabel()
**File:** `src/lib/bot/sched-pure.ts`

```
[L145] {num(sec)} ثانیه
[L146] {num(sec / 3600)} ساعت
[L147] {num(Math.round(sec / 60))} دقیقه
```

#### daysLeft()
**File:** `src/lib/bot/sched-pure.ts`

```
[L152] ۰ روز
[L152] 0 days
[L153] کمتر از ۱ روز
[L153] Less than 1 day
[L155] {num(d)} روز
[L155] 1 day
[L155] {d} days
```

#### remainingGb()
**File:** `src/lib/bot/sched-pure.ts`

```
[L158] {num(Math.max(0, total - used) / GB, l, 1)} {l === 'fa' ? 'گیگابایت' : 'GB'}
```

#### usedPercent()
**File:** `src/lib/bot/sched-pure.ts`

```
[L159] {num(Math.max(0, Math.floor(used / total * 100)), l)}{l === 'fa' ? '٪' : '%'}
```

#### userAlertKeyboard()
**File:** `src/lib/bot/sched-pure.ts`

```
[L168] al:rn:{serviceId}
[L168] al:us:{serviceId}
[L168] al:off:{serviceId}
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
[L178] {t.service} : <code>{esc(i.code || '—')}</code>
[L179] {t.expires} : {i.expiresAt ? jDate(i.expiresAt, l) : '—'}
[L180] {t.timeLeft} : {daysLeft(i.expiresAt, i.now, l)}
[L181] {t.remaining} : {known ? remainingGb(i.totalBytes!, i.usedBytes!, l) : '—'}
[L182] {t.used} : {known ? usedPercent(i.totalBytes!, i.usedBytes!, l) : '—'}
[L184] 💡 {t[key].tip}
```

#### trialEndMessage()
**File:** `src/lib/bot/sched-pure.ts`

```
[L188] 🧪 <b>تست رایگان شما به پایان رسید</b>
[L188] سلام 👋
[L189] امیدواریم از سرعت و کیفیت سرویس راضی بوده باشید 🌹
[L190] 📦 سرویس : <code>{esc(code || '—')}</code>
[L191] 📌 علت پایان : {cause === 'V2' ? 'حجم تمام شد' : 'زمان تست تمام شد'}
[L192] 🕒 زمان پایان : {jDateTime(endedAt)}
[L193] 🚀 با خرید سرویس، همین سرعت و کیفیت را بدون محدودیت تجربه کنید.
[L194] 💡 خرید سرویس فقط چند لحظه زمان می‌برد.
[L195] 🛒 خرید سرویس
[L195] 🏠 منوی اصلی
```

**Buttons:**
```
[ 🏠 منوی اصلی ] → menu:home
[ 🛒 خرید سرویس ] → menu:buy
```

#### mutedMessage()
**File:** `src/lib/bot/sched-pure.ts`

```
[L199] {t.mutedTitle}

{t.mutedBody(`<code>${esc(code)}</code>`)}
[L199] al:on:{serviceId}
```

**Buttons:**
```
[ {t.on} ] → al:on:{serviceId}
```

#### serverLabel()
**File:** `src/lib/bot/sched-pure.ts`

```
[L205] {esc(flag)} {esc(name)}
```

#### serverDownMessage()
**File:** `src/lib/bot/sched-pure.ts`

```
[L207] <b>🔴 سرور قطع شد</b>
[L207] اتصال به یکی از سرورها برقرار نیست.
[L208] 🖥 سرور : {serverLabel(sv.flag, sv.name)}
[L208] 🕒 زمان : {jDateTime(downSince)}
[L208] 📦 سرویس‌های فعال روی آن : {num(active)}
[L208] 💡 وضعیت و سلامت سرور را بررسی کنید.
[L209] 🩺 بررسی سلامت
[L209] 🖥 صفحه‌ی سرور
```

**Buttons:**
```
[ 🖥 صفحه‌ی سرور ] → admin:srv:{sv.id}
[ 🩺 بررسی سلامت ] → admin:srvh
```

#### serverUpMessage()
**File:** `src/lib/bot/sched-pure.ts`

```
[L212] <b>🟢 سرور دوباره وصل شد</b>
[L212] اتصال سرور برقرار شد.
[L213] 🖥 سرور : {serverLabel(sv.flag, sv.name)}
[L213] 🕒 زمان : {jDateTime(now)}
[L213] ⏱ مدت قطعی : {outage(downMs)}
[L213] 💡 نیازی به اقدام نیست.
[L214] 🖥 صفحه‌ی سرور
```

**Buttons:**
```
[ 🖥 صفحه‌ی سرور ] → admin:srv:{sv.id}
```

#### overdueMessage()
**File:** `src/lib/bot/sched-pure.ts`

```
[L217] <b>⏰ پرداخت در انتظار قدیمی</b>
[L217] یک پرداخت مدت زیادی منتظر تأیید مانده است.
[L217] چند پرداخت مدت زیادی منتظر تأیید مانده است.
[L218] ⏳ تعداد : {num(count)}
[L218] 🕒 قدیمی‌ترین : {relative(oldestAgeMs)}
[L218] 💡 لطفاً پرداخت‌های در انتظار را بررسی کنید.
[L219] 💳 پرداخت‌های در انتظار
[L219] ↩️ بازگشت
[L219] 🏠 منوی اصلی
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
[L224] ⏰ هشدار حجم {code}
[L225] ⏰ اتمام حجم {code}
[L226] ⏰ یادآوری انقضا {code}
[L227] ⏰ پایان مهلت {code}
[L228] 🧪 پایان تست {code}
[L229] 🔴 قطع سرور {name}
[L230] 🟢 اتصال {name} برقرار شد
[L231] ⏰ پرداخت معوق ({num(count)})
[L232] ⚠️ خطا در اجرای {group}
```

### 4.0 src/lib/bot/server-settings.ts

#### SERVER_FIELDS()
**File:** `src/lib/bot/server-settings.ts`

```
[L10] 🖥
[L10] نام سرور
[L10] نام جدید سرور را بفرستید.
[L10] مثال: <code>Germany-01</code>
[L11] 📍
[L11] لوکیشن
[L11] لوکیشن جدید را بفرستید.
[L11] مثال: <code>Frankfurt</code>
[L12] 🏳️
[L12] پرچم
[L12] ایموجی پرچم جدید را بفرستید.
[L12] مثال: 🇩🇪
[L13] 💵
[L13] قیمت
[L13] قیمت جدید هر گیگابایت در روز را به تومان بفرستید.
[L13] مثال: <code>2000</code>
[L14] 🌐
[L14] آدرس پنل
[L14] آدرس جدید پنل 3X-UI را همراه با پورت بفرستید.
[L14] مثال: <code>https://panel.example.com:2053</code>
[L15] 👤
[L15] نام کاربری پنل
[L15] نام کاربری جدید ورود به پنل را بفرستید.
[L15] مثال: <code>admin</code>
[L16] 🔑
[L16] رمز پنل
[L16] رمز جدید ورود به پنل را بفرستید.
[L16] رمز رمزگذاری می‌شود و پیام شما بلافاصله پاک خواهد شد.
[L17] 🔢
[L17] شماره ورودی
[L17] شماره Inbound جدید را بفرستید.
[L17] مثال: <code>1</code>
[L18] 🔗
[L18] دامنه اشتراک
[L18] دامنه جدید لینک اشتراک را بفرستید.
[L18] مثال: <code>sub.example.com</code>
[L19] 🔌
[L19] پورت اشتراک
[L19] پورت جدید اشتراک را بفرستید.
[L19] مثال: <code>2096</code>
[L20] 📂
[L20] مسیر اشتراک
[L20] مسیر (Path) جدید اشتراک را بدون «/» بفرستید.
[L20] مثال: <code>sub</code>
[L21] 🔒
[L21] رمزنگاری (TLS)
[L21] آیا اشتراک با TLS کار می‌کند؟
[L21] باید با تنظیمات Subscription در 3X-UI یکسان باشد.
```

#### code()
**File:** `src/lib/bot/server-settings.ts`

```
[L31] <code>{escape(v)}</code>
```

#### markTitleStr()
**File:** `src/lib/bot/server-settings.ts`

```
[L46] <b>{title}</b>
[L48] <b>{markTitle(m[1]!)}</b>{m[2]}
```

#### identity()
**File:** `src/lib/bot/server-settings.ts`

```
[L53] {escape(s.name)} {escape(s.flag)}
```

#### valueView()
**File:** `src/lib/bot/server-settings.ts`

```
[L61] بله
[L61] خیر
[L62] {fa(Number(v))} تومان
[L63] ثبت نشده
```

#### editButton()
**File:** `src/lib/bot/server-settings.ts`

```
[L75] {SERVER_FIELDS[f].emoji} {f === "tls" ? "رمزنگاری" : f === "panel_username" ? "نام کاربری" : SERVER_FIELDS[f].title}
```

**Buttons:**
```
[ {SERVER_FIELDS[f].emoji} {f === "tls" ? "رمزنگاری" : f === "panel_username" ? "نام کاربری" : SERVER_FIELDS[f].title} ] → admin:sse:{s.id}:{f}
```

#### row()
**File:** `src/lib/bot/server-settings.ts`

```
[L78] {SERVER_FIELDS[f].emoji} {label ?? SERVER_FIELDS[f].title}: {valueView(s, f)}
```

#### serverSettingsView()
**File:** `src/lib/bot/server-settings.ts`

```
[L79] {row("price")} / گیگابایت / روز
[L80] 🔗 لینک اشتراک: ••••••••
[L80] رمزنگاری
[L81] 🌐 آدرس پنل: ••••••••
[L81] نام کاربری
[L85] <b>🖥 سرور</b>
[L85] {row("location")} {escape(s.flag)}
[L85] 🛒 فروش: {s.enabled ? "🟢 فعال" : "⚪ غیرفعال"}
[L85] {row("price")} / گیگابایت / روز
[L86] ⚪ غیرفعال کردن
[L86] 🟢 فعال کردن
[L86] 📝 ویرایش اطلاعات
[L86] {KEEP_ROW}↩️ بازگشت
[L88] <b>✏️ ویرایش اطلاعات</b>
[L88] کدام مورد را می‌خواهید ویرایش کنید؟
[L95] 🗑 حذف سرور
[L96] {KEEP_ROW}↩️ بازگشت
[L99] {markLine(notice)}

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
[L82] {title} | {escape(s.flag)} {escape(s.name)}
```

#### serverEditView()
**File:** `src/lib/bot/server-settings.ts`

```
[L103] <b>{def.emoji} ویرایش {def.title}</b>
[L103] 🖥 سرور: {identity(s)}
{def.emoji} مقدار فعلی: {valueView(s, f)}
[L103] 💡 {def.hint}
[L105] 🔁 تلاش دوباره
[L106] 🔁 تلاش دوباره
[L107] 🌐 همان دامنه پنل
[L108] ✅ بله
[L108] ❌ خیر
[L109] ❌ انصراف
[L110] {markLine(notice)}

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
[L124] ⚠️ ایموجی پرچم بفرستید.
[L126] ⚠️ آدرس باید با http یا https شروع شود.
[L127] ⚠️ آدرس پنل نامعتبر است.
[L127] ⚠️ آدرس پنل نامعتبر است.
[L130] ⚠️ فقط عدد بفرستید.
[L135] ⚠️ پورت باید بین ۱ تا ۶۵۵۳۵ باشد.
[L140] ⚠️ دامنه معتبر بفرستید.
[L143] ⚠️ مقدار خالی است.
```

#### save()
**File:** `src/lib/bot/server-settings.ts`

```
[L180] ⚠️ سرور پیدا نشد.
[L183] ✅ ذخیره شد و اتصال برقرار است.
[L183] ✅ ذخیره شد.
[L186] ⚠️ ذخیره نشد. دوباره تلاش کنید.
```

#### accept()
**File:** `src/lib/bot/server-settings.ts`

```
[L193] <b>⚠️ تأیید تغییر اشتراک</b>
[L193] 🖥 سرور: {identity(s)}
{def.emoji} {def.title}: {valueView(s, st.field)} ⬅️ {valueView(s, st.field, st.value)}
[L193] لینک‌های جدید با این تنظیمات ساخته می‌شوند؛ لینک‌های تحویل‌شده قبلی در ربات تغییر نمی‌کنند.
💡 مقدار جدید باید با تنظیمات Subscription در 3X-UI یکسان باشد.
[L194] ✅ بله، ذخیره شود
[L194] ❌ خیر
[L197] ⏳ در حال بررسی اتصال...
[L201] ⚠️ اتصال برقرار نشد. مقدار قبلی حفظ شد.
```

**Buttons:**
```
[ ✅ بله، ذخیره شود ] → admin:ssok:{s.id}:{st.field}
[ ❌ خیر ] → admin:ssx:{s.id}:{st.field}
```

#### serverSettingsCallback()
**File:** `src/lib/bot/server-settings.ts`

```
[L213] ⚠️ سرور پیدا نشد.
[L213] ↩️ بازگشت
[L226] ⚠️ این مرحله فعال نیست؛ دوباره از تنظیمات شروع کنید.
```

**Buttons:**
```
[ ↩️ بازگشت ] → admin:srvl
```

#### serverSettingsText()
**File:** `src/lib/bot/server-settings.ts`

```
[L244] ⚠️ سرور پیدا نشد.
[L244] ↩️ بازگشت
```

**Buttons:**
```
[ ↩️ بازگشت ] → admin:srvl
```

### 4.0 src/lib/bot/support-contact.ts

#### supportUrl()
**File:** `src/lib/bot/support-contact.ts`

```
[L27] https://t.me/{username}
```

#### supportContactText()
**File:** `src/lib/bot/support-contact.ts`

```
[L51] 💬 <b>{L(language, "پشتیبانی", "Support")}</b>
[L52] در فرآیند خرید، فعال‌سازی یا اتصال هر سؤالی داشتید، تیم پشتیبانی به‌صورت ۲۴ ساعته پاسخگوی شماست 🌹
[L52] If you have any question about purchasing, activation or connecting, our support team is available 24/7 🌹
[L53] 🕒 ساعات پاسخگویی: شبانه‌روزی
[L53] 🕒 Availability: around the clock
[L54] 👇 برای ارتباط با پشتیبانی، دکمه‌ی زیر را بزنید تا به پیام خصوصی ادمین منتقل شوید.
[L54] 👇 Tap the button below to open a private chat with our support admin.
```

#### supportContactKeyboard()
**File:** `src/lib/bot/support-contact.ts`

```
[L59] 💬 ارتباط با پشتیبانی
[L59] 💬 Contact support
[L60] 🏠 منوی اصلی
[L60] 🏠 Main menu
[L60] 🔙 بازگشت
[L60] 🔙 Back
```

**Buttons:**
```
[ {L(language, "🔙 بازگشت", "🔙 Back")} ] → menu:home
[ {KEEP_ROW}{L(language, "🏠 منوی اصلی", "🏠 Main menu")} ] → menu:home
[ {KEEP_ROW}{L(language, "💬 ارتباط با پشتیبانی", "💬 Contact support")} ] → URL: {supportUrl(username)}
```

#### supportUnavailableText()
**File:** `src/lib/bot/support-contact.ts`

```
[L65] 💬 <b>{L(language, "پشتیبانی", "Support")}</b>
[L66] پشتیبانی فعلاً در دسترس نیست.
[L66] Support is currently unavailable.
[L67] 💡 لطفاً کمی بعد دوباره تلاش کنید.
[L67] 💡 Please try again a little later.
```

#### supportUnavailableKeyboard()
**File:** `src/lib/bot/support-contact.ts`

```
[L71] 🏠 منوی اصلی
[L71] 🏠 Main menu
```

**Buttons:**
```
[ {L(language, "🏠 منوی اصلی", "🏠 Main menu")} ] → menu:home
```

#### supportSettingsText()
**File:** `src/lib/bot/support-contact.ts`

```
[L78] 👤 آیدی پشتیبانی: {c.username ? `@${esc(c.username)}` : "تنظیم نشده"}
[L79] 🔗 لینک: {c.username ? supportUrl(esc(c.username)) : "—"}
[L80] {on ? "🟢" : "🔴"} وضعیت: {on ? "فعال" : "غیرفعال"}
[L82] ⚠️ هنوز آیدی ثبت نشده؛ تا آن موقع کاربران پیام «پشتیبانی فعلاً در دسترس نیست» را می‌بینند.
[L83] 💡 در حالت غیرفعال، کاربران پیام «پشتیبانی فعلاً در دسترس نیست» را می‌بینند.
[L84] 💡 کاربران با زدن دکمه‌ی «ارتباط با پشتیبانی» به این آیدی هدایت می‌شوند.
[L85] <b>{markTitle("💬 تنظیمات پشتیبانی")}</b>
[L85] مدیریت راه ارتباطی کاربران با پشتیبانی.
```

#### supportSettingsKeyboard()
**File:** `src/lib/bot/support-contact.ts`

```
[L89] ✏️ تغییر آیدی پشتیبانی
[L90] ⚪ غیرفعال کردن
[L90] 🟢 فعال کردن
[L91] 🏠 منوی اصلی
[L91] ↩️ بازگشت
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
[L94] <b>{markTitle("✏️ تغییر آیدی پشتیبانی")}</b>
[L94] آیدی فعلی: {c.username ? `@${esc(c.username)}` : "تنظیم نشده"}
[L94] آیدی جدید را بفرستید (مثال: @apexnet_admin).
```

#### supportEditCancelKeyboard()
**File:** `src/lib/bot/support-contact.ts`

```
[L96] ❌ انصراف
```

**Buttons:**
```
[ ❌ انصراف ] → admin:spc
```

#### supportSavedText()
**File:** `src/lib/bot/support-contact.ts`

```
[L98] <b>{markTitle("✅ آیدی پشتیبانی ذخیره شد")}</b>
[L98] 👤 آیدی جدید: @{esc(username)}
[L98] 🔗 لینک: {supportUrl(esc(username))}
```

#### supportSavedKeyboard()
**File:** `src/lib/bot/support-contact.ts`

```
[L101] 💬 تست لینک
[L101] ↩️ بازگشت
```

**Buttons:**
```
[ ↩️ بازگشت ] → admin:spc
[ {KEEP_ROW}💬 تست لینک ] → URL: {supportUrl(username)}
```

#### SUPPORT_INVALID_TEXT()
**File:** `src/lib/bot/support-contact.ts`

```
[L103] <b>{markTitle("❌ آیدی نامعتبر است.")}</b>
[L103] آیدی باید ۵ تا ۳۲ کاراکتر و فقط شامل حروف انگلیسی، عدد و _ باشد.
```

### 4.0 src/lib/bot/support.ts

#### supportMessage()
**File:** `src/lib/bot/support.ts`

```
[L12] {emoji} <b>{title}</b>
[L12] <blockquote>{supportEscape(quote)}</blockquote>
[L12] 💡 {tip}
```

#### supportWhen()
**File:** `src/lib/bot/support.ts`

```
[L18] {day} - {time}
```

#### TYPES()
**File:** `src/lib/bot/support.ts`

```
[L21] اتصال
[L21] سرویس
[L21] پرداخت
[L21] خرید
[L21] سایر موارد
```

#### supportType()
**File:** `src/lib/bot/support.ts`

```
[L26] مشکل {type[0]}
[L26] {type[1]} issue
```

#### STATUS()
**File:** `src/lib/bot/support.ts`

```
[L32] 🟢
[L32] باز
[L32] ⏳
[L32] در حال بررسی
[L32] In progress
[L32] 🕐
[L32] منتظر کاربر
[L32] Waiting for you
[L32] ✅
[L32] حل‌شده
[L32] ⚪
[L32] بسته
```

#### supportStatus()
**File:** `src/lib/bot/support.ts`

```
[L36] ⚪
```

#### supportNav()
**File:** `src/lib/bot/support.ts`

```
[L40] ↩️ بازگشت
[L40] ↩️ Back
[L40] 🏠 منوی اصلی
[L40] 🏠 Main menu
```

**Buttons:**
```
[ {L(language, "🏠 منوی اصلی", "🏠 Main menu")} ] → menu:home
[ {L(language, "↩️ بازگشت", "↩️ Back")} ] → {back}
```

#### supportCancel()
**File:** `src/lib/bot/support.ts`

```
[L42] ❌ انصراف
[L42] ❌ Cancel
```

**Buttons:**
```
[ {L(language, "❌ انصراف", "❌ Cancel")} ] → menu:support
```

#### supportSavedKeyboard()
**File:** `src/lib/bot/support.ts`

```
[L43] 📋 درخواست‌های من
[L43] 📋 My requests
[L43] 🏠 منوی اصلی
[L43] 🏠 Main menu
```

**Buttons:**
```
[ {L(language, "🏠 منوی اصلی", "🏠 Main menu")} ] → menu:home
[ {L(language, "📋 درخواست‌های من", "📋 My requests")} ] → menu:tickets
```

#### supportHomeText()
**File:** `src/lib/bot/support.ts`

```
[L45] 💬
[L45] مرکز پشتیبانی
[L45] Support center
[L45] در فرآیند خرید، فعال‌سازی یا اتصال هر سؤالی داشتید،
تیم پشتیبانی به‌صورت ۲۴ ساعته پاسخگوی شماست 🌹
[L45] If you have questions about purchasing, activation or connecting,
our support team is available around the clock 🌹
[L45] 🕒 ساعات پاسخگویی : شبانه‌روزی
[L45] 🕒 Availability : Around the clock
[L45] نوع مشکل را انتخاب کنید و شرح آن را بنویسید.
[L45] Choose an issue type and describe it.
```

#### supportPrompt()
**File:** `src/lib/bot/support.ts`

```
[L49] نام برنامه و متن خطا را هم بنویسید.
[L49] Include the app name and error message.
[L49] کد پیگیری و مبلغ پرداخت را هم بنویسید.
[L49] Include the tracking code and payment amount.
[L49] کد سرویس را هم بنویسید.
[L49] Include your service code.
[L49] کد سرویس را هم بنویسید.
[L49] Include your service code.
[L49] هرچه دقیق‌تر بنویسید، سریع‌تر پاسخ می‌گیرید.
[L49] More detail helps us answer faster.
[L52] ✍️
[L52] شرح مشکل
[L52] Describe the issue
[L52] مشکل خود را کامل بنویسید و ارسال کنید.
[L52] Describe your issue in full and send it.
[L52] 📌 {L(language, "نوع مشکل", "Issue type")} : {supportEscape(supportType(subject, language))}
```

#### supportValidation()
**File:** `src/lib/bot/support.ts`

```
[L56] ⚠️
[L56] پیام کوتاه است
[L56] پیام طولانی است
[L56] Message too short
[L56] Message too long
[L56] شرح مشکل باید حداقل ۱۰ نویسه باشد.
[L56] شرح مشکل نباید از ۳٬۰۰۰ نویسه بیشتر شود.
[L56] Describe your issue in at least 10 characters.
[L56] Your description cannot exceed 3,000 characters.
[L56] کمی بیشتر توضیح دهید.
[L56] متن را کوتاه‌تر کنید و دوباره بفرستید.
[L56] Please provide more detail.
[L56] Shorten the text and resend it.
```

#### codeRow()
**File:** `src/lib/bot/support.ts`

```
[L59] 🔖 {L(language, "کد درخواست", "Request code")} : <code>{supportEscape(publicId)}</code>
```

#### typeRow()
**File:** `src/lib/bot/support.ts`

```
[L60] 📌 {L(language, "نوع مشکل", "Issue type")} : {supportEscape(supportType(subject, language))}
```

#### supportCreated()
**File:** `src/lib/bot/support.ts`

```
[L62] ✅
[L62] درخواست شما ثبت شد
[L62] Your request was submitted
[L62] پیام شما به پشتیبانی رسید 🌹
تیم ما شبانه‌روز در دسترس است و به‌زودی پاسخ می‌دهد.
[L62] Your message reached support 🌹
Our team is available around the clock and will reply soon.
[L62] 🕒 {L(language, "زمان ثبت", "Submitted")} : {supportWhen(ticket.createdAt, language)}
[L62] پاسخ پشتیبانی همین‌جا برای شما ارسال می‌شود.
[L62] Support replies will be sent here.
```

#### supportList()
**File:** `src/lib/bot/support.ts`

```
[L65] 📋
[L65] درخواست‌های من
[L65] My requests
[L65] هنوز درخواستی ثبت نکرده‌اید.
[L65] You have not submitted any requests yet.
[L65] اگر سؤالی دارید، از صفحه‌ی پشتیبانی یک درخواست ثبت کنید.
[L65] If you have a question, submit a request from support.
[L69] {emoji} {status === "waiting_user" && language === "fa" ? "منتظر شما" : label} : {num(tickets.filter(t => t.status === status).length, language)}
[L71] 📋
[L71] درخواست‌های من
[L71] My requests
[L71] وضعیت درخواست‌های پشتیبانی شما.
[L71] The status of your support requests.
[L71] یک درخواست را برای دیدن جزئیات انتخاب کنید.
[L71] Select a request to see its details.
```

#### relativeTime()
**File:** `src/lib/bot/support.ts`

```
[L80] همین حالا
[L80] Just now
[L82] {num(n, language)} {L(language, minutes < 60 ? "دقیقه" : minutes < 1440 ? "ساعت" : "روز", minutes < 60 ? "minutes" : minutes < 1440 ? "hours" : "days")} {L(language, "پیش", "ago")}
```

#### supportListKeyboard()
**File:** `src/lib/bot/support.ts`

```
[L87] {supportStatus(ticket.status, language)[0]} {supportType(ticket.subject, language).slice(0, 40)} · {relativeTime(ticket.createdAt, language)}
[L88] 💬 ثبت درخواست
[L88] 💬 Submit a request
[L89] ◀️ قبلی
[L89] ◀️ Previous
[L89] ticket:list:{page.page - 1}
[L90] بعدی ▶️
[L90] Next ▶️
[L90] ticket:list:{page.page + 1}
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
[L98] این درخواست حل شده است.
[L98] This request is closed.
[L98] پشتیبانی پاسخ داده است؛ در صورت نیاز می‌توانید ادامه دهید.
[L98] Support has replied; you may continue if needed.
[L98] پشتیبانی به‌زودی پاسخ می‌دهد؛ نیازی به ارسال دوباره نیست.
[L98] Support will reply soon; there is no need to resend.
[L99] 📋
[L99] جزئیات درخواست شما.
[L99] Your request details.
[L99] {emoji} {L(language, "وضعیت", "Status")} : {supportEscape(status)}
[L99] 🕒 {L(language, "ثبت", "Submitted")} : {supportWhen(ticket.createdAt, language)}
```

#### supportDetailKeyboard()
**File:** `src/lib/bot/support.ts`

```
[L102] ✉️ ارسال پیام
[L102] ✉️ Send message
[L103] ✅ مشکل حل شد
[L103] ✅ Problem solved
```

**Buttons:**
```
[ {L(language, "✉️ ارسال پیام", "✉️ Send message")} ] → ticket:followup:{ticket.id}
[ {L(language, "✅ مشکل حل شد", "✅ Problem solved")} ] → ticket:resolve:{ticket.id}
```

#### supportReply()
**File:** `src/lib/bot/support.ts`

```
[L107] 💬
[L107] پاسخ پشتیبانی
[L107] Support reply
[L107] تیم پشتیبانی به درخواست شما پاسخ داد.
[L107] Support has replied to your request.
[L107] برای ادامه‌ی گفتگو، روی «✉️ پاسخ» بزنید.
[L107] Tap ‘✉️ Reply’ to continue the conversation.
```

#### supportReplyKeyboard()
**File:** `src/lib/bot/support.ts`

```
[L110] ✉️ پاسخ
[L110] ✉️ Reply
[L110] ✅ مشکل حل شد
[L110] ✅ Problem solved
[L110] 🏠 منوی اصلی
[L110] 🏠 Main menu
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
[L113] ✅
[L113] درخواست شما حل شد
[L113] Your request was resolved
[L113] از صبوری شما سپاسگزاریم 🌹
[L113] Thank you for your patience 🌹
[L113] 🕒 {L(language, "زمان حل", "Resolved")} : {supportWhen(at, language)}
[L113] اگر مشکل ادامه داشت، همین‌جا پاسخ دهید تا دوباره باز شود.
[L113] If the issue persists, reply here to reopen it.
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
[L22] 💡 سرویس شما رو به اتمام است؛ برای جلوگیری از قطعی، سرویس را تمدید کنید یا حجم اضافه بگیرید.
[L23] 💡 برای ادامه‌ی استفاده، سرویس را تمدید کنید.
[L24] فعال
[L24] رو به اتمام
[L24] در آستانه‌ی اتمام
[L24] منقضی
[L25] ⚠️ <b>دریافت مصرف ممکن نشد</b>
[L26] الان نمی‌توانیم اطلاعات مصرف را از سرور بگیریم.
[L27] 💡 چند لحظه دیگر دوباره امتحان کنید.
[L28] 🔑 دریافت کانفیگ
[L28] 📲 کد QR
[L28] ♻️ تمدید سرویس
[L28] 🔄 به‌روزرسانی
[L29] ↩️ بازگشت
[L29] 🏠 منوی اصلی
[L29] 🛒 خرید سرویس جدید
[L29] 🔄 تلاش دوباره
[L29] 💬 پشتیبانی
[L30] به‌روز است ✅
[L33] 📊 <b>Service Usage</b>
[L34] Your service usage has been updated.
[L35] Your service has ended.
[L36] 📦 Service code
[L37] 📈 Usage
[L38] 📉 Used
[L39] 📥 Remaining
[L40] 📊 Total
[L41] 📅 Expires
[L42] 📅 Expired on
[L45] {d} days left
[L46] 💡 Use the buttons below to get your link or QR code.
[L47] 💡 Your service is running low. Renew it or add more data to avoid interruption.
[L48] 💡 Renew your service to continue using it.
[L49] Running low
[L49] Almost depleted
[L50] ⚠️ <b>Couldn't load usage</b>
[L51] We can't fetch usage data from the server right now.
[L52] 💡 Please try again in a moment.
[L53] 🔑 Get Config
[L53] 📲 QR Code
[L53] ♻️ Renew Service
[L53] 🔄 Refresh
[L54] ↩️ Back
[L54] 🏠 Main Menu
[L54] 🛒 Buy New Service
[L54] 🔄 Try Again
[L54] 💬 Support
[L55] Already up to date ✅
```

#### usageAmount()
**File:** `src/lib/bot/usage.ts`

```
[L66] {num(Math.round(gb * 1024), l)} {l === "fa" ? "مگابایت" : "MB"}
[L67] {num(Number(gb.toFixed(2)), l)} {l === "fa" ? "گیگابایت" : "GB"}
```

#### usageDate()
**File:** `src/lib/bot/usage.ts`

```
[L75] {g("year")}/{g("month")}/{g("day")}
```

#### usageBar()
**File:** `src/lib/bot/usage.ts`

```
[L84] {"█".repeat(filled)}{"░".repeat(10 - filled)}
```

#### EMOJI()
**File:** `src/lib/bot/usage.ts`

```
[L96] 🟢
[L96] 🟡
[L96] 🔴
[L96] ⌛
```

#### usagePage()
**File:** `src/lib/bot/usage.ts`

```
[L116] <code>{esc(input.code || "—")}</code>
[L123] {t.code} : {code}
[L124] {t.usage} : {pct(100)}
[L124] <code>{usageBar(100)}</code>
[L125] {t.used} : {usageAmount(input.usedBytes, l)}
[L126] {t.remaining} : {unlimited ? t.unlimited : usageAmount(0, l)}
[L127] {t.expiredOn} : {usageDate(input.expiresAt, l)}
[L128] ⌛ {t.status} : {t.expired}
[L141] {usageDate(input.expiresAt, l)} ({t.daysLeft(num(daysLeft ?? 0, l))})
[L145] {t.code} : {code}
[L146] {t.usage} : {pct(percent)}
[L146] <code>{usageBar(percent)}</code>
[L147] {t.used} : {usageAmount(input.usedBytes, l)}
[L148] {t.remaining} : {remaining}
[L149] {t.total} : {unlimited ? t.unlimited : usageAmount(input.totalBytes, l)}
[L150] {t.expires} : {expiry}
[L151] {EMOJI[state]} {t.status} : {t[state]}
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
[L117] {num(n, l)}{l === "fa" ? "٪" : "%"}
```

#### usageErrorPage()
**File:** `src/lib/bot/usage.ts`

```
[L168] {t.code} : <code>{esc(code || "—")}</code>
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
| admin-management.ts:27 | draftSections | {pending.sections.includes(section)?'✅':'❌'} {t[section]} | `admin:amdraftsection:{id}:{section}:{pending.sections.includes(section)?'off':'on'}` | admin-management.ts:35 |
| admin-management.ts:28 | draftSections | {t.save} | `admin:amdraftsave:{id}` | admin-management.ts:35 |
| admin-management.ts:28 | draftSections | ❌ لغو / ❌ Cancel | `admin:am` | admin-management.ts:35 |
| admin-management.ts:30 | main | {t.list} | `admin:amlist:0` | admin-management.ts:35 |
| admin-management.ts:30 | main | {t.add} | `admin:amadd` | admin-management.ts:35 |
| admin-management.ts:30 | main | {t.levels} | `admin:amlevels` | admin-management.ts:35 |
| admin-management.ts:30 | main | {t.log} | `admin:amlog:0` | admin-management.ts:35 |
| admin-management.ts:31 | list | {icon(x)} {x.name} | `admin:{limited?'amsections':'amdetail'}:{x.telegram_id}` | admin-permissions.ts:61 |
| admin-management.ts:31 | list | {t.prev} | `admin:{limited?'amlimited':'amlist'}:{p-1}` | admin-permissions.ts:61 |
| admin-management.ts:31 | list | {t.next} | `admin:{limited?'amlimited':'amlist'}:{p+1}` | admin-permissions.ts:61 |
| admin-management.ts:32 | detail | {t.changeLevel} | `admin:amlevel:{id}` | admin-management.ts:35 |
| admin-management.ts:32 | detail | {a.status==='active' ? «{t.disable}» : «{t.enable}»} | `admin:amstatus:{id}:{a.status==='active'?'disable':'enable'}` | admin-management.ts:35 |
| admin-management.ts:32 | detail | {t.sections} | `admin:amsections:{id}` | admin-management.ts:35 |
| admin-management.ts:32 | detail | {t.remove} | `admin:amremove:{id}` | admin-management.ts:35 |
| admin-management.ts:33 | sections | {a.allowed_sections.includes(s)?'✅':'❌'} {t[s]} | `admin:amsection:{id}:{s}:{a.allowed_sections.includes(s)?'off':'on'}` | admin-management.ts:35 |
| admin-management.ts:40 | handleAdminsCallback | ❌ لغو / ❌ Cancel | `admin:am` | admin-management.ts:35 |
| admin-management.ts:41 | handleAdminsCallback | {t.limitedPicker} | `admin:amlimited:0` | admin-management.ts:35 |
| admin-management.ts:42 | handleAdminsCallback | {t.prev} | `admin:amlog:{p-1}` | admin-management.ts:35 |
| admin-management.ts:42 | handleAdminsCallback | {t.next} | `admin:amlog:{p+1}` | admin-management.ts:35 |
| admin-management.ts:46 | handleAdminsCallback | {t.fullButton} | `admin:{a==='amnew'?'amnewsave':'amsetlevel'}:{b}:full` | admin-permissions.ts:61 |
| admin-management.ts:46 | handleAdminsCallback | {t.limitedButton} | `admin:{a==='amnew'?'amnewsave':'amsetlevel'}:{b}:limited` | admin-permissions.ts:61 |
| admin-management.ts:46 | handleAdminsCallback | ❌ لغو / ❌ Cancel | `admin:am` | admin-management.ts:35 |
| admin-management.ts:51 | handleAdminsCallback | {t.disable} | `admin:amstatusoff:{b}` | admin-management.ts:35 |
| admin-management.ts:51 | handleAdminsCallback | ❌ لغو / ❌ Cancel | `admin:amdetail:{b}` | admin-management.ts:35 |
| admin-management.ts:53 | handleAdminsCallback | {t.removeYes} | `admin:amremoveok:{b}` | admin-management.ts:35 |
| admin-management.ts:53 | handleAdminsCallback | ❌ لغو / ❌ Cancel | `admin:amdetail:{b}` | admin-management.ts:35 |
| admin-ui.ts:8 | adminKb | {label} | `{data}` | — |
| admin-ui.ts:9 | adminNav | {t.home} | `admin:home` | admin.ts:2728 |
| admin-ui.ts:63 | buildKeyboard | {label} | `{data}` | — |
| admin.ts:97 | CANCEL | ❌ انصراف | `admin:cancel` | admin.ts:2735 |
| admin.ts:98 | HOME | 🏠 منوی اصلی | `admin:home` | admin.ts:2728 |
| admin.ts:158 | kb | {l} | `{d}` | — |
| admin.ts:181 | MAIN | 🔍 جست‌وجو | `admin:search` | admin.ts:2729 |
| admin.ts:181 | MAIN | 👤 کاربران | `admin:users` | admin.ts:2747 |
| admin.ts:182 | MAIN | 📦 سرویس‌ها | `admin:svcs` | admin.ts:2845 |
| admin.ts:182 | MAIN | 🛒 سفارش‌ها | `admin:ord` | admin.ts:3156 |
| admin.ts:183 | MAIN | 💰 مالی | `admin:fin` | admin.ts:3138 |
| admin.ts:183 | MAIN | 🖥 سرورها | `admin:srvs` | admin.ts:2979 |
| admin.ts:184 | MAIN | 💬 پشتیبانی | `admin:spc` | admin-permissions.ts:61 |
| admin.ts:184 | MAIN | 🎯 تشویقی | `admin:growth` | admin.ts:3266 |
| admin.ts:185 | MAIN | 📣 اطلاع‌رسانی | `admin:comms` | admin.ts:3267 |
| admin.ts:185 | MAIN | ⚙️ تنظیمات | `admin:set` | admin-permissions.ts:61 |
| admin.ts:188 | LOGOUT | 🚪 خروج از پنل | `admin:logout` | admin.ts:2736 |
| admin.ts:197 | adminMainKeyboard | {label} | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| admin.ts:198 | adminMainKeyboard | {LOGOUT[0]} | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| admin.ts:207 | RELOCATED_LABELS | 🎟 تخفیف‌ها | `admin:dc` | admin-permissions.ts:61 |
| admin.ts:207 | RELOCATED_LABELS | 🧪 تست رایگان | `admin:tr` | admin.ts:3270 |
| admin.ts:207 | RELOCATED_LABELS | 🎁 دعوت‌ها | `admin:ref` | admin.ts:3395 |
| admin.ts:208 | RELOCATED_LABELS | 🎉 پیام تشکر بعد از خرید | `admin:ty` | admin.ts:3269 |
| admin.ts:208 | RELOCATED_LABELS | 📢 اعلان‌ها | `admin:bc` | admin.ts:3268 |
| admin.ts:208 | RELOCATED_LABELS | 📌 عضویت اجباری | `admin:fc` | admin-permissions.ts:61 |
| admin.ts:209 | RELOCATED_LABELS | 👥 مدیران | `admin:am` | admin-management.ts:35 |
| admin.ts:210 | RELOCATED_LABELS | 🔍 جستجو | `admin:search` | admin.ts:2729 |
| admin.ts:210 | RELOCATED_LABELS | 📈 بازاریابی و رشد | `admin:growth` | admin.ts:3266 |
| admin.ts:210 | RELOCATED_LABELS | 💬 ارتباط با کاربران | `admin:comms` | admin.ts:3267 |
| admin.ts:456 | usersHome | 🔎 جستجوی کاربر | `admin:usearch` | admin.ts:2748 |
| admin.ts:456 | usersHome | 🟢 کاربران فعال | `admin:ul:active:0` | admin.ts:2749 |
| admin.ts:456 | usersHome | ⚪ کاربران مسدود | `admin:ul:blocked:0` | admin.ts:2749 |
| admin.ts:456 | usersHome | 🆕 کاربران جدید | `admin:ul:new:0` | admin.ts:2749 |
| admin.ts:475 | usersList | {userItemLabel(`${u.firstName}${u.lastName ? " " + u.lastName : ""}`)} | `admin:u:{u.id}` | admin.ts:2750 |
| admin.ts:494 | userDetail | 📦 سرویس‌ها | `admin:us:{id}:0` | admin.ts:2752 |
| admin.ts:494 | userDetail | 👛 کیف پول | `admin:uw:{id}` | admin.ts:2753 |
| admin.ts:494 | userDetail | 🧾 تراکنش‌ها | `admin:ut:{id}:0` | admin.ts:2754 |
| admin.ts:494 | userDetail | 🎁 دعوت‌ها | `admin:ur:{id}:0` | admin.ts:2760 |
| admin.ts:495 | userDetail | ⚙️ عملیات کاربر | `admin:ua:{id}` | admin.ts:2751 |
| admin.ts:500 | userActKb | ✏️ ویرایش زبان | `admin:ulang:{u.id}` | admin.ts:2761 |
| admin.ts:500 | userActKb | ✉️ ارسال پیام | `admin:um:{u.id}` | admin.ts:2770 |
| admin.ts:501 | userActKb | 🔓 رفع مسدودی | `admin:uub:{u.id}` | admin.ts:2776 |
| admin.ts:501 | userActKb | 🚫 مسدود کردن | `admin:ub:{u.id}` | admin.ts:2776 |
| admin.ts:522 | userServices | {serviceItemLabel(s.publicId)} | `admin:s:{s.id}` | admin.ts:2848 |
| admin.ts:526 | walletKb | ➕ افزایش موجودی | `admin:wadd:{id}:+` | admin.ts:2808 |
| admin.ts:526 | walletKb | ➖ کاهش موجودی | `admin:wadd:{id}:-` | admin.ts:2808 |
| admin.ts:526 | walletKb | 🧾 تاریخچه | `admin:ut:{id}:0` | admin.ts:2754 |
| admin.ts:531 | walletReceiptKb | 👤 پروفایل کاربر | `admin:u:{id}` | admin.ts:2750 |
| admin.ts:571 | txListKb | 👤 پروفایل کاربر | `admin:u:{opts.profileOf}` | admin.ts:2750 |
| admin.ts:572 | txListKb | {txRowLabel(t)} | `admin:tx:{t.id}` | admin.ts:3152 |
| admin.ts:599 | txDetail | 👤 اطلاعات کاربر | `admin:u:{t.userId}` | admin.ts:2750 |
| admin.ts:612 | userReferrals | {userItemLabel(nm.get(x.referred_user_id) ?? "#" + x.referred_user_id)} | `admin:u:{x.referred_user_id}` | admin.ts:2750 |
| admin.ts:625 | servicesHome | 🔎 جستجوی سرویس | `admin:ssearch` | admin.ts:2846 |
| admin.ts:625 | servicesHome | 🟢 فعال | `admin:sl:active:0` | admin.ts:2847 |
| admin.ts:625 | servicesHome | ⌛ منقضی | `admin:sl:expired:0` | admin.ts:2847 |
| admin.ts:625 | servicesHome | 🟡 در حال پردازش | `admin:sl:provisioning:0` | admin.ts:2847 |
| admin.ts:634 | publicIdHits | {serviceItemLabel(sv.publicId)} | `admin:s:{sv.id}` | admin.ts:2848 |
| admin.ts:634 | publicIdHits | {orderItemLabel(sv.publicId, sv.status)} | `admin:o:{sv.id}` | admin.ts:3158 |
| admin.ts:638 | publicIdHits | {paymentListLabel(r.status, r.public_id)} | `admin:pay:{r.id}` | admin-permissions.ts:61 |
| admin.ts:639 | publicIdHits | 💳 \| {r.public_id} \| {PAY[r.status]?.[0] ?? "⚪"} | `admin:o:{r.provider_reference}` | admin.ts:3158 |
| admin.ts:644 | publicIdHits | 🎫 \| {r.public_id} | `admin:t:{r.id}` | admin.ts:3190 |
| admin.ts:667 | servicesList | {serviceItemLabel(s.publicId)} | `admin:s:{s.id}` | admin.ts:2848 |
| admin.ts:673 | serviceKb | 👤 اطلاعات کاربر | `admin:su:{id}` | admin.ts:2849 |
| admin.ts:673 | serviceKb | 📶 مصرف | `admin:susage:{id}` | admin.ts:2864 |
| admin.ts:673 | serviceKb | 🔗 وضعیت 3X-UI | `admin:s3x:{id}` | admin.ts:2864 |
| admin.ts:673 | serviceKb | 🔄 همگام‌سازی | `admin:ssync:{id}` | admin.ts:2864 |
| admin.ts:674 | serviceKb | 🔗 ارسال دوباره لینک اشتراک | `admin:sresend:{id}` | admin.ts:3093 |
| admin.ts:675 | serviceKb | ⚙️ عملیات سرویس | `admin:sact:{id}` | admin.ts:2856 |
| admin.ts:728 | connFail | 🩺 سلامت سرور | `admin:xtest:{serverId}` | admin.ts:3035 |
| admin.ts:732 | actionsKb | {KEEP_ROW}↩️ بازگشت | `admin:s:{id}` | admin.ts:2848 |
| admin.ts:733 | actionsKb | {KEEP_ROW}⏸ توقف سرویس | `admin:sstop:{id}` | admin.ts:2942 |
| admin.ts:733 | actionsKb | ♻️ تمدید سرویس | `admin:sren:{id}` | admin.ts:2901 |
| admin.ts:734 | actionsKb | {KEEP_ROW}🗑 حذف سرویس | `admin:sdel:{id}` | admin.ts:2942 |
| admin.ts:734 | actionsKb | ↩️ بازگشت | `admin:s:{id}` | admin.ts:2848 |
| admin.ts:747 | serversHome | 🖥️ لیست سرورها | `admin:srvl` | admin.ts:2980 |
| admin.ts:747 | serversHome | ➕ افزودن سرور | `admin:srvadd` | admin-permissions.ts:61 |
| admin.ts:747 | serversHome | 🩺 سلامت سرورها | `admin:srvh` | admin.ts:2982 |
| admin.ts:747 | serversHome | 🔄 همگام‌سازی | `admin:srvsync` | admin.ts:2993 |
| admin.ts:759 | serversList | {s.enabled ? srvState(s)[0] : "⚪"} {s.flag} {s.name} | `admin:srv:{s.id}` | admin.ts:2981 |
| admin.ts:763 | serverKb | 👥 کاربران | `admin:srvu:{id}` | admin.ts:3015 |
| admin.ts:763 | serverKb | 📦 سرویس‌ها | `admin:srvsv:{id}:0` | admin.ts:3025 |
| admin.ts:763 | serverKb | 🖥 پنل 3X-UI | `admin:x:{id}` | admin.ts:3026 |
| admin.ts:763 | serverKb | 🩺 سلامت | `admin:xtest:{id}` | admin.ts:3035 |
| admin.ts:764 | serverKb | ⚙️ تنظیمات سرور | `admin:srva:{id}` | admin.ts:3048 |
| admin.ts:835 | xOverview | 🔄 همگام‌سازی | `admin:x{kind}:{id}` | admin-permissions.ts:61 |
| admin.ts:905 | SRV_CANCEL | ❌ انصراف | `admin:srvwx` | admin-permissions.ts:61 |
| admin.ts:906 | SRV_BACK_TO_LIST | ↩️ بازگشت | `admin:srvs` | admin.ts:2979 |
| admin.ts:925 | srvStepView | ⬅️ قبلی | `admin:srvwb` | admin-permissions.ts:61 |
| admin.ts:926 | srvStepView | 🌐 همان دامنه پنل | `admin:srvwd` | admin-permissions.ts:61 |
| admin.ts:939 | srvConfirmView | ✅ ثبت سرور | `admin:srvwok` | admin-permissions.ts:61 |
| admin.ts:939 | srvConfirmView | ✏️ ویرایش | `admin:srvwe` | admin-permissions.ts:61 |
| admin.ts:1021 | srvSave | 🔁 تلاش دوباره | `admin:srvwok` | admin-permissions.ts:61 |
| admin.ts:1053 | srvWizardRoute | 🧙 مرحله به مرحله | `admin:srvaddw` | admin-permissions.ts:61 |
| admin.ts:1053 | srvWizardRoute | ⚡ افزودن سریع | `admin:srvaq` | admin-permissions.ts:61 |
| admin.ts:1140 | financeKb | {KEEP_ROW}💳 پرداخت‌ها | `admin:fpend:0` | admin.ts:3139 |
| admin.ts:1140 | financeKb | 🧾 تراکنش‌ها | `admin:ftxh` | admin.ts:3140 |
| admin.ts:1141 | financeKb | {KEEP_ROW}👛 کیف پول | `admin:fw` | admin.ts:3151 |
| admin.ts:1141 | financeKb | ↩️ بازگشت وجه | `admin:fref:0` | admin.ts:3149 |
| admin.ts:1142 | financeKb | {KEEP_ROW}📈 گزارش مالی | `admin:frep` | admin.ts:3147 |
| admin.ts:1142 | financeKb | ⚙️ تنظیمات کارت | `admin:paycfg` | admin-permissions.ts:61 |
| admin.ts:1170 | pendingList | {KEEP_ROW}{p.public_id} · {fa(Number(p.amount_toman))} · {span(new Date(p.created_at))} | `admin:pay:{p.id}` | admin-permissions.ts:61 |
| admin.ts:1190 | transactionsHomeKb | {KEEP_ROW}📅 امروز | `admin:ftf:today:0` | admin.ts:3141 |
| admin.ts:1190 | transactionsHomeKb | 🗓 ۷ روز اخیر | `admin:ftf:week:0` | admin.ts:3141 |
| admin.ts:1191 | transactionsHomeKb | {KEEP_ROW}📆 این ماه | `admin:ftf:month:0` | admin.ts:3141 |
| admin.ts:1191 | transactionsHomeKb | 🎯 بازه دلخواه | `admin:ftc` | admin.ts:3143 |
| admin.ts:1192 | transactionsHomeKb | {KEEP_ROW}🧮 فیلتر نوع | `admin:fttypes` | admin.ts:3144 |
| admin.ts:1192 | transactionsHomeKb | 🔍 جستجو | `admin:fts` | admin.ts:3142 |
| admin.ts:1193 | transactionsHomeKb | {KEEP_ROW}📤 خروجی | `admin:ftexport` | admin.ts:3146 |
| admin.ts:1194 | transactionsHomeKb | {KEEP_ROW}🔙 بازگشت | `admin:fin` | admin.ts:3138 |
| admin.ts:1226 | txFiltered | {KEEP_ROW}{txEmoji(p.status)} {p.public_id} · {fa(Number(p.amount_toman))} | `admin:pay:{p.id}` | admin-permissions.ts:61 |
| admin.ts:1285 | revenueReport | {KEEP_ROW}📅 امروز | `admin:frep:today` | admin.ts:3147 |
| admin.ts:1285 | revenueReport | 🗓 دیروز | `admin:frep:yday` | admin.ts:3147 |
| admin.ts:1285 | revenueReport | {KEEP_ROW}📆 ۷ روز | `admin:frep:week` | admin.ts:3147 |
| admin.ts:1285 | revenueReport | 🗓 این ماه | `admin:frep:month` | admin.ts:3147 |
| admin.ts:1299 | revenueReport | {KEEP_ROW}📆 تغییر بازه | `admin:frep` | admin.ts:3147 |
| admin.ts:1299 | revenueReport | 🔄 بروزرسانی | `admin:frep:{key}` | admin.ts:3147 |
| admin.ts:1302 | revenueReport | 🔄 تلاش مجدد | `admin:frep:{key}` | admin.ts:3147 |
| admin.ts:1313 | renewalNoticeKb | {KEEP_ROW}📦 جزئیات سرویس | `service:view:{serviceId}` | handlers.ts:2217 |
| admin.ts:1313 | renewalNoticeKb | 🔙 بازگشت | `menu:services` | handlers.ts:1434 |
| admin.ts:1335 | paymentsListKb | {KEEP_ROW}{paymentListLabel(p.status, p.public_id)} | `admin:pay:{p.id}` | admin-permissions.ts:61 |
| admin.ts:1336 | paymentsListKb | {KEEP_ROW}🏠 منوی اصلی | `admin:home` | admin.ts:2728 |
| admin.ts:1336 | paymentsListKb | ↩️ بازگشت | `admin:fin` | admin.ts:3138 |
| admin.ts:1365 | alreadyHandled | 🧾 جزئیات | `admin:pay:{p.id}` | admin-permissions.ts:61 |
| admin.ts:1392 | paymentDetail | {KEEP_ROW}✅ تأیید | `admin:payokc:{p.id}` | admin-permissions.ts:61 |
| admin.ts:1392 | paymentDetail | ❌ رد | `admin:payno:{p.id}` | admin-permissions.ts:61 |
| admin.ts:1393 | paymentDetail | {KEEP_ROW}🖼️ مشاهده رسید | `admin:payimg:{p.id}` | admin-permissions.ts:61 |
| admin.ts:1393 | paymentDetail | 👤 پروفایل کاربر | `admin:u:{p.userId}` | admin.ts:2750 |
| admin.ts:1403 | approveConfirm | ✅ بله، تأیید می‌کنم | `admin:payokc:{p.id}` | admin-permissions.ts:61 |
| admin.ts:1403 | approveConfirm | ❌ انصراف | `admin:pay:{p.id}` | admin-permissions.ts:61 |
| admin.ts:1421 | approvePayment | {KEEP_ROW}👤 پروفایل کاربر | `admin:u:{p.userId}` | admin.ts:2750 |
| admin.ts:1437 | rejectPayment | {KEEP_ROW}👤 پروفایل کاربر | `admin:u:{p.userId}` | admin.ts:2750 |
| admin.ts:1449 | payConfig | {KEEP_ROW}💳 کارت‌ها | `admin:cards` | admin-permissions.ts:61 |
| admin.ts:1449 | payConfig | ➕ افزودن کارت | `admin:cardadd` | admin-permissions.ts:61 |
| admin.ts:1449 | payConfig | {KEEP_ROW}📉 حداقل شارژ | `admin:paymin` | admin-permissions.ts:61 |
| admin.ts:1449 | payConfig | 📈 حداکثر شارژ | `admin:paymax` | admin-permissions.ts:61 |
| admin.ts:1450 | payConfig | {KEEP_ROW}⏱ مهلت رسید | `admin:paywin` | admin-permissions.ts:61 |
| admin.ts:1450 | payConfig | 🔴 خاموش‌کردن | `admin:paytg` | admin-permissions.ts:61 |
| admin.ts:1450 | payConfig | 🟢 روشن‌کردن | `admin:paytg` | admin-permissions.ts:61 |
| admin.ts:1455 | cardsList | {c.enabled ? "🟢" : "⚪"} {c.bank} · {last4(c.cardNumber)} | `admin:card:{c.id}` | admin-permissions.ts:61 |
| admin.ts:1455 | cardsList | ➕ افزودن کارت | `admin:cardadd` | admin-permissions.ts:61 |
| admin.ts:1462 | cardDetail | ✏️ ویرایش | `admin:cardedit:{c.id}` | admin-permissions.ts:61 |
| admin.ts:1462 | cardDetail | ⚪ غیرفعال کردن | `admin:cardtg:{c.id}` | admin-permissions.ts:61 |
| admin.ts:1462 | cardDetail | 🟢 فعال کردن | `admin:cardtg:{c.id}` | admin-permissions.ts:61 |
| admin.ts:1463 | cardDetail | 🗑️ حذف | `admin:carddel:{c.id}` | admin-permissions.ts:61 |
| admin.ts:1466 | bankKb | ملی | `admin:cardbk:meli` | admin-permissions.ts:61 |
| admin.ts:1466 | bankKb | ملت | `admin:cardbk:mellat` | admin-permissions.ts:61 |
| admin.ts:1466 | bankKb | صادرات | `admin:cardbk:saderat` | admin-permissions.ts:61 |
| admin.ts:1467 | bankKb | پاسارگاد | `admin:cardbk:pasargad` | admin-permissions.ts:61 |
| admin.ts:1467 | bankKb | سامان | `admin:cardbk:saman` | admin-permissions.ts:61 |
| admin.ts:1467 | bankKb | سایر | `admin:cardbk:other` | admin-permissions.ts:61 |
| admin.ts:1487 | cardRoute | {KEEP_ROW}رسید نامعتبر | `admin:paynord:{p.id}:inv` | admin-permissions.ts:61 |
| admin.ts:1487 | cardRoute | مبلغ نمی‌خواند | `admin:paynord:{p.id}:amt` | admin-permissions.ts:61 |
| admin.ts:1488 | cardRoute | {KEEP_ROW}پرداخت نشده | `admin:paynord:{p.id}:unpaid` | admin-permissions.ts:61 |
| admin.ts:1488 | cardRoute | رسید تکراری | `admin:paynord:{p.id}:dup` | admin-permissions.ts:61 |
| admin.ts:1489 | cardRoute | ✏️ دلیل دلخواه | `admin:payrc:{p.id}` | admin-permissions.ts:61 |
| admin.ts:1500 | cardRoute | ✅ بله، تأیید می‌کنم | `admin:paynord:{p.id}:{c}` | admin-permissions.ts:61 |
| admin.ts:1523 | cardRoute | {KEEP_ROW}✅ بله، خاموش شود | `admin:paytgoff` | admin-permissions.ts:61 |
| admin.ts:1523 | cardRoute | ❌ انصراف | `admin:paycfg` | admin-permissions.ts:61 |
| admin.ts:1543 | cardRoute | ⚪ تأیید غیرفعال‌سازی | `admin:cardtgoff:{card.id}` | admin-permissions.ts:61 |
| admin.ts:1543 | cardRoute | ❌ انصراف | `admin:card:{card.id}` | admin-permissions.ts:61 |
| admin.ts:1564 | cardRoute | 🗑️ تأیید حذف | `admin:carddelok:{card.id}` | admin-permissions.ts:61 |
| admin.ts:1564 | cardRoute | ❌ انصراف | `admin:card:{card.id}` | admin-permissions.ts:61 |
| admin.ts:1573 | cardRoute | ➕ افزودن کارت | `admin:cardadd` | admin-permissions.ts:61 |
| admin.ts:1576 | cardRoute | ✅ ذخیره | `admin:cardsave` | admin-permissions.ts:61 |
| admin.ts:1583 | cardRoute | ➕ افزودن کارت | `admin:cardadd` | admin-permissions.ts:61 |
| admin.ts:1587 | cardRoute | 💳 کارت‌ها | `admin:cards` | admin-permissions.ts:61 |
| admin.ts:1608 | cardText | ✅ بله، تأیید می‌کنم | `admin:paynocustok:{m[1]}` | admin-permissions.ts:61 |
| admin.ts:1623 | cardText | 💳 کارت‌ها و تنظیمات | `admin:paycfg` | admin-permissions.ts:61 |
| admin.ts:1645 | cardText | ✅ ذخیره | `admin:cardsave` | admin-permissions.ts:61 |
| admin.ts:1654 | cardText | 💳 مشاهده کارت | `admin:card:{m[1]}` | admin-permissions.ts:61 |
| admin.ts:1671 | ordersHome | 📋 همه سفارش‌ها | `admin:ol:all:0` | admin.ts:3157 |
| admin.ts:1671 | ordersHome | 💵 پرداخت‌شده | `admin:ol:paid:0` | admin.ts:3157 |
| admin.ts:1671 | ordersHome | 🟡 در حال پردازش | `admin:ol:provisioning:0` | admin.ts:3157 |
| admin.ts:1671 | ordersHome | 🔴 ناموفق | `admin:ol:failed:0` | admin.ts:3157 |
| admin.ts:1688 | ordersList | {orderItemLabel(s.publicId, s.status)} | `admin:o:{s.id}` | admin.ts:3158 |
| admin.ts:1700 | orderDetail | 📦 جزئیات سرویس | `admin:s:{id}` | admin.ts:2848 |
| admin.ts:1700 | orderDetail | 🔄 بروزرسانی | `admin:o:{id}` | admin.ts:3158 |
| admin.ts:1700 | orderDetail | ↩️ لغو و بازگشت وجه | `admin:ocan:{id}` | admin.ts:3159 |
| admin.ts:1722 | thisTicket | 📋 همین درخواست | `admin:t:{id}` | admin.ts:3190 |
| admin.ts:1731 | ticketSavedKb | 📋 درخواست بعدی | `admin:tnext` | admin.ts:3191 |
| admin.ts:1733 | ticketNotFoundKb | 📋 درخواست‌ها | `admin:sup` | admin.ts:3188 |
| admin.ts:1746 | btn | {tkE(s)} {tkL(s)} | `admin:tl:{s}:0` | admin.ts:3189 |
| admin.ts:1764 | ticketsList | ⬅️ قبلی | `admin:tl:{status}:{page - 1}` | admin.ts:3189 |
| admin.ts:1765 | ticketsList | ➡️ بعدی | `admin:tl:{status}:{page + 1}` | admin.ts:3189 |
| admin.ts:1767 | ticketsList | {t.publicId} \| {cut15(nm.get(t.userId) ?? "—")} \| {JTIME.format(t.createdAt)} | `admin:t:{t.id}` | admin.ts:3190 |
| admin.ts:1771 | ticketKb | ✍️ پاسخ | `admin:treply:{id}` | admin.ts:3203 |
| admin.ts:1771 | ticketKb | ⏳ در حال بررسی | `admin:tset:{id}:in_progress` | admin.ts:3239 |
| admin.ts:1771 | ticketKb | ✅ حل‌شده | `admin:tset:{id}:resolved` | admin.ts:3239 |
| admin.ts:1771 | ticketKb | ⚪ بستن | `admin:tset:{id}:closed` | admin.ts:3239 |
| admin.ts:1772 | ticketKb | 👤 پروفایل کاربر | `admin:u:{userId}` | admin.ts:2750 |
| admin.ts:1798 | userHomeKb | 🏠 منوی اصلی | `menu:home` | handlers.ts:1428 |
| admin.ts:1806 | notifyAdminsNewTicket | 🎫 مشاهده درخواست | `admin:t:{ticket.id}` | admin.ts:3190 |
| admin.ts:1871 | trialHome | 🌍 تغییر سرور | `admin:trsrv` | admin.ts:3271 |
| admin.ts:1871 | trialHome | ✏️ حجم و مدت | `admin:tred` | admin.ts:3303 |
| admin.ts:1871 | trialHome | ⚪ غیرفعال کردن | `admin:trtg` | admin.ts:3281 |
| admin.ts:1871 | trialHome | 🟢 فعال کردن | `admin:trtg` | admin.ts:3281 |
| admin.ts:1879 | trialServerPick | {s.enabled ? "🟢" : "⚪"} {s.flag} {s.name} | `admin:trset:{s.id}` | admin.ts:3272 |
| admin.ts:1898 | DC_CANCEL | ❌ انصراف | `admin:dccx` | admin-permissions.ts:61 |
| admin.ts:1899 | DC_CANCELLED | ↩️ بازگشت | `admin:dc` | admin-permissions.ts:61 |
| admin.ts:1900 | DC_DASH | ↩️ داشبورد | `admin:dc` | admin-permissions.ts:61 |
| admin.ts:1901 | DC_TO_LIST | ↩️ بازگشت | `admin:dcl:l:0` | admin-permissions.ts:61 |
| admin.ts:1991 | DC_PREV | ⬅️ قبلی | `admin:dcwb` | admin-permissions.ts:61 |
| admin.ts:2014 | dcStepView | 🎲 ساخت خودکار | `admin:dcwr` | admin-permissions.ts:61 |
| admin.ts:2017 | dcStepView | ٪ درصدی | `admin:dcwt:p` | admin-permissions.ts:61 |
| admin.ts:2017 | dcStepView | 💵 مبلغ ثابت | `admin:dcwt:f` | admin-permissions.ts:61 |
| admin.ts:2026 | dcStepView | ♾️ نامحدود | `admin:dcwu` | admin-permissions.ts:61 |
| admin.ts:2029 | dcStepView | ۷ روز | `admin:dcwe:7` | admin-permissions.ts:61 |
| admin.ts:2029 | dcStepView | ۳۰ روز | `admin:dcwe:30` | admin-permissions.ts:61 |
| admin.ts:2029 | dcStepView | ♾️ بدون انقضا | `admin:dcwe:0` | admin-permissions.ts:61 |
| admin.ts:2032 | dcStepView | ♾️ بدون حداقل | `admin:dcwm` | admin-permissions.ts:61 |
| admin.ts:2074 | dcConfirmView | ✅ ثبت کد | `admin:dcok` | admin-permissions.ts:61 |
| admin.ts:2074 | dcConfirmView | ✏️ ویرایش | `admin:dccf` | admin-permissions.ts:61 |
| admin.ts:2156 | discountHome | ➕ ساخت کد جدید | `admin:dcnew` | admin-permissions.ts:61 |
| admin.ts:2156 | discountHome | 📋 لیست کدها | `admin:dcl:l:0` | admin-permissions.ts:61 |
| admin.ts:2171 | discountList | ◀️ قبلی | `admin:dcl:{kind}:{p - 1}` | admin-permissions.ts:61 |
| admin.ts:2172 | discountList | بعدی ▶️ | `admin:dcl:{kind}:{p + 1}` | admin-permissions.ts:61 |
| admin.ts:2177 | discountList | همه | `admin:dcl:l:0` | admin-permissions.ts:61 |
| admin.ts:2177 | discountList | 🟢 فعال | `admin:dcl:a:0` | admin-permissions.ts:61 |
| admin.ts:2177 | discountList | ⚪ غیرفعال | `admin:dcl:i:0` | admin-permissions.ts:61 |
| admin.ts:2178 | discountList | {dcActive(c) ? "🟢" : "⚪"} {c.code} | `admin:dc1:{c.id}` | admin-permissions.ts:61 |
| admin.ts:2194 | discountDetailKb | 📊 آمار | `admin:dcrep:{c.id}` | admin-permissions.ts:61 |
| admin.ts:2194 | discountDetailKb | ✏️ ویرایش | `admin:dced:{c.id}` | admin-permissions.ts:61 |
| admin.ts:2195 | discountDetailKb | {c.enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} | `admin:dctg:{c.id}` | admin-permissions.ts:61 |
| admin.ts:2195 | discountDetailKb | 🗑 حذف | `admin:dcdel:{c.id}` | admin-permissions.ts:61 |
| admin.ts:2214 | discountStats | ↩️ بازگشت | `admin:dc1:{c.id}` | admin-permissions.ts:61 |
| admin.ts:2221 | dcEditMenu | 💰 مقدار | `admin:dcef:{c.id}:v` | admin-permissions.ts:61 |
| admin.ts:2221 | dcEditMenu | 🔝 سقف | `admin:dcef:{c.id}:x` | admin-permissions.ts:61 |
| admin.ts:2222 | dcEditMenu | 🛒 حداقل سفارش | `admin:dcef:{c.id}:m` | admin-permissions.ts:61 |
| admin.ts:2222 | dcEditMenu | 🔢 ظرفیت | `admin:dcef:{c.id}:l` | admin-permissions.ts:61 |
| admin.ts:2223 | dcEditMenu | 👤 محدودیت کاربر | `admin:dcef:{c.id}:u` | admin-permissions.ts:61 |
| admin.ts:2223 | dcEditMenu | ⏳ انقضا | `admin:dcef:{c.id}:e` | admin-permissions.ts:61 |
| admin.ts:2232 | dcFieldPrompt | ❌ انصراف | `admin:dced:{c.id}` | admin-permissions.ts:61 |
| admin.ts:2265 | dcSaved | ↩️ بازگشت | `admin:dc1:{c.id}` | admin-permissions.ts:61 |
| admin.ts:2268 | dcCreatedView | 📋 لیست کدها | `admin:dcl:l:0` | admin-permissions.ts:61 |
| admin.ts:2268 | dcCreatedView | ➕ ساخت کد دیگر | `admin:dcnew` | admin-permissions.ts:61 |
| admin.ts:2281 | gone | ➕ ساخت کد جدید | `admin:dcnew` | admin-permissions.ts:61 |
| admin.ts:2355 | discountRoute | 🔁 تلاش دوباره | `admin:dcok` | admin-permissions.ts:61 |
| admin.ts:2361 | discountRoute | 🎟️ ساخت کد دیگر | `admin:dcnew` | admin-permissions.ts:61 |
| admin.ts:2361 | discountRoute | ↩️ بازگشت | `admin:dc` | admin-permissions.ts:61 |
| admin.ts:2406 | discountRoute | ⏳ ویرایش انقضا | `admin:dcef:{dc.id}:e` | admin-permissions.ts:61 |
| admin.ts:2406 | discountRoute | ↩️ بازگشت | `admin:dc1:{dc.id}` | admin-permissions.ts:61 |
| admin.ts:2413 | discountRoute | ⚪ تأیید غیرفعال‌سازی | `admin:dctgoff:{dc.id}` | admin-permissions.ts:61 |
| admin.ts:2413 | discountRoute | ❌ انصراف | `admin:dc1:{dc.id}` | admin-permissions.ts:61 |
| admin.ts:2436 | discountRoute | ✅ بله، حذف کن | `admin:dcdelok:{dc.id}` | admin-permissions.ts:61 |
| admin.ts:2436 | discountRoute | ❌ انصراف | `admin:dc1:{dc.id}` | admin-permissions.ts:61 |
| admin.ts:2444 | discountRoute | 📋 لیست کدها | `admin:dcl:l:0` | admin-permissions.ts:61 |
| admin.ts:2495 | discountText | ➕ ساخت کد جدید | `admin:dcnew` | admin-permissions.ts:61 |
| admin.ts:2506 | thankYouHome | 🖼️ تغییر تصویر | `admin:tyimg` | admin.ts:3306 |
| admin.ts:2506 | thankYouHome | 📝 ویرایش متن | `admin:tytxt` | admin.ts:3320 |
| admin.ts:2507 | thankYouHome | 👁️ پیش‌نمایش | `admin:typrev` | admin.ts:3325 |
| admin.ts:2507 | thankYouHome | ⚪ غیرفعال کردن | `admin:tytg` | admin.ts:3332 |
| admin.ts:2507 | thankYouHome | 🟢 فعال کردن | `admin:tytg` | admin.ts:3332 |
| admin.ts:2528 | broadcastKb | 📢 ارسال اعلان | `admin:bcnew` | admin.ts:3352 |
| admin.ts:2528 | broadcastKb | 📊 گزارش ارسال | `admin:bcrep` | admin.ts:3389 |
| admin.ts:2555 | growthHome | 🎟 تخفیف‌ها | `admin:dc` | admin-permissions.ts:61 |
| admin.ts:2555 | growthHome | 🧪 تست رایگان | `admin:tr` | admin.ts:3270 |
| admin.ts:2555 | growthHome | 🎁 دعوت دوستان | `admin:ref` | admin.ts:3395 |
| admin.ts:2567 | commsHome | 🎉 پیام تشکر | `admin:ty` | admin.ts:3269 |
| admin.ts:2567 | commsHome | 📢 اعلان همگانی | `admin:bc` | admin.ts:3268 |
| admin.ts:2567 | commsHome | 📌 عضویت اجباری | `admin:fc` | admin-permissions.ts:61 |
| admin.ts:2601 | referralsHome | 👤 دعوت‌کنندگان | `admin:refl` | admin.ts:3420 |
| admin.ts:2601 | referralsHome | 💵 پاداش‌ها | `admin:refrw:0` | admin.ts:3435 |
| admin.ts:2601 | referralsHome | ⚙️ تنظیمات پاداش | `admin:refset` | admin.ts:3396 |
| admin.ts:2611 | referralConfig | ✏️ تغییر مبلغ پاداش | `admin:refsetamt` | admin.ts:3418 |
| admin.ts:2611 | referralConfig | {st.enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} | `admin:refsettgl` | admin.ts:3397 |
| admin.ts:2626 | securityHome | 🔎 بررسی امنیت | `admin:secchk` | admin.ts:3450 |
| admin.ts:2626 | securityHome | 📋 فعالیت مدیر | `admin:audit:0` | admin.ts:3451 |
| admin.ts:2639 | securityCheck | 🔄 بروزرسانی | `admin:secchk` | admin.ts:3450 |
| admin.ts:2712 | route | ⚪ تأیید غیرفعال‌سازی | `admin:spctgoff` | admin-permissions.ts:61 |
| admin.ts:2732 | route | 👥 کاربر | `admin:usearch` | admin.ts:2748 |
| admin.ts:2732 | route | 📦 سرویس / سفارش | `admin:ssearch` | admin.ts:2846 |
| admin.ts:2784 | route | 🚫 تأیید مسدودسازی | `admin:ubok:{u.id}` | admin.ts:2789 |
| admin.ts:2786 | route | 🔓 تأیید رفع مسدودی | `admin:uubok:{u.id}` | admin.ts:2789 |
| admin.ts:2874 | route | 🔄 تلاش مجدد | `admin:{a}:{b}` | admin-permissions.ts:61 |
| admin.ts:2881 | route | {a === "ssync" ? «🔄 بروزرسانی» : «🔄 بروزرسانی»} | `admin:{a}:{b}` | admin-permissions.ts:61 |
| admin.ts:2906 | route | ۷ روز | `admin:srenc:{b}:7` | admin.ts:2909 |
| admin.ts:2906 | route | ۳۰ روز | `admin:srenc:{b}:30` | admin.ts:2909 |
| admin.ts:2906 | route | ۶۰ روز | `admin:srenc:{b}:60` | admin.ts:2909 |
| admin.ts:2906 | route | ۹۰ روز | `admin:srenc:{b}:90` | admin.ts:2909 |
| admin.ts:2915 | route | ✅ تأیید تمدید | `admin:srenok:{b}:{c}` | admin.ts:2918 |
| admin.ts:2923 | fail | 🔄 تلاش مجدد | `admin:srenok:{b}:{c}` | admin.ts:2918 |
| admin.ts:2947 | route | 🚫 تأیید توقف | `admin:sstopok:{b}` | admin.ts:2952 |
| admin.ts:2949 | route | 🗑️ تأیید حذف | `admin:sdelok:{b}` | admin.ts:2952 |
| admin.ts:2990 | route | 🔄 بروزرسانی | `admin:srvh` | admin.ts:2982 |
| admin.ts:3012 | route | 🔄 بروزرسانی | `admin:srvsync` | admin.ts:2993 |
| admin.ts:3022 | route | {userItemLabel(nm.get(id) ?? "#" + id)} | `admin:u:{id}` | admin.ts:2750 |
| admin.ts:3031 | route | 📡 Inbounds | `admin:xi:{b}` | admin.ts:3034 |
| admin.ts:3031 | route | 👤 Clients | `admin:xc:{b}` | admin.ts:3034 |
| admin.ts:3031 | route | 📶 Traffic | `admin:xt:{b}` | admin.ts:3034 |
| admin.ts:3031 | route | 🧪 تست اتصال | `admin:xtest:{b}` | admin.ts:3035 |
| admin.ts:3043 | route | 🔄 همگام‌سازی | `admin:xtest:{b}` | admin.ts:3035 |
| admin.ts:3045 | route | 🔄 تلاش مجدد | `admin:xtest:{b}` | admin.ts:3035 |
| admin.ts:3057 | route | ⚪ تأیید غیرفعال‌سازی | `admin:srvtgoff:{b}` | admin.ts:3066 |
| admin.ts:3057 | route | ❌ انصراف | `admin:srva:{b}` | admin.ts:3048 |
| admin.ts:3127 | route | ✅ بله، حذف شود | `admin:srvdelok:{b}` | admin.ts:3117 |
| admin.ts:3127 | route | ❌ خیر | `admin:srva:{b}` | admin.ts:3048 |
| admin.ts:3133 | route | ↩️ بازگشت | `admin:srvl` | admin.ts:2980 |
| admin.ts:3145 | route | {KEEP_ROW}✅ موفق | `admin:ftf:ok:0` | admin.ts:3141 |
| admin.ts:3145 | route | ❌ ناموفق | `admin:ftf:fail:0` | admin.ts:3141 |
| admin.ts:3145 | route | {KEEP_ROW}⏳ در انتظار | `admin:ftf:pend:0` | admin.ts:3141 |
| admin.ts:3163 | route | 🚫 تأیید لغو سفارش | `admin:ocanok:{b}` | admin.ts:3166 |
| admin.ts:3207 | route | ❌ انصراف | `admin:t:{b}` | admin.ts:3190 |
| admin.ts:3215 | route | ❌ انصراف | `admin:t:{b}` | admin.ts:3190 |
| admin.ts:3222 | route | {tkE(status)} {tkL(status)} | `admin:tset:{b}:{status}` | admin.ts:3239 |
| admin.ts:3233 | route | {prioE(priority)} {prioL(priority)} | `admin:tpset:{b}:{priority}` | admin.ts:3254 |
| admin.ts:3247 | route | 🆕 درخواست جدید | `menu:support` | handlers.ts:1487 |
| admin.ts:3287 | route | ⚪ تأیید غیرفعال‌سازی | `admin:trtgoff` | admin.ts:3296 |
| admin.ts:3309 | route | 🗑️ حذف تصویر | `admin:tyimgdel` | admin.ts:3312 |
| admin.ts:3338 | route | ⚪ تأیید غیرفعال‌سازی | `admin:tytgoff` | admin.ts:3346 |
| admin.ts:3355 | route | 👤 همه کاربران | `admin:bca:all` | admin.ts:3358 |
| admin.ts:3355 | route | 📦 دارای سرویس | `admin:bca:svc` | admin.ts:3358 |
| admin.ts:3355 | route | ⚪ بدون سرویس | `admin:bca:nosvc` | admin.ts:3358 |
| admin.ts:3404 | route | ⚪ تأیید غیرفعال‌سازی | `admin:refsettgloff` | admin.ts:3412 |
| admin.ts:3431 | route | 👤 {esc(nm.get(id) ?? "#" + id)}: {fa(cnt)} دعوت | `admin:u:{id}` | admin.ts:2750 |
| admin.ts:3445 | route | ✅ {first(r.referrer_user_id)} ← {first(r.referred_user_id)} · {fa(Number(r.reward_amount_toman ?? 0))} | `admin:ref` | admin.ts:3395 |
| admin.ts:3469 | handleAdminText | ↩️ بازگشت | `admin:rep` | admin-permissions.ts:61 |
| admin.ts:3536 | handleAdminText | {KEEP_ROW}🔎 جستجوی دوباره | `admin:fts` | admin.ts:3142 |
| admin.ts:3539 | handleAdminText | 🧾 جزئیات تراکنش | `admin:pay:{p.id}` | admin-permissions.ts:61 |
| admin.ts:3542 | handleAdminText | 🧾 تراکنش‌های کاربر | `admin:ftf:u{u.id}:0` | admin.ts:3141 |
| admin.ts:3575 | handleAdminText | 🔎 جستجوی دوباره | `admin:ssearch` | admin.ts:2846 |
| admin.ts:3591 | handleAdminText | 🔎 جستجوی دوباره | `admin:ssearch` | admin.ts:2846 |
| admin.ts:3598 | handleAdminText | {serviceItemLabel(s.publicId)} | `admin:s:{s.id}` | admin.ts:2848 |
| admin.ts:3619 | handleAdminText | ✅ تأیید و اعمال | `admin:wok:{u.id}:{amount}:{nonce}` | admin.ts:2815 |
| admin.ts:3639 | handleAdminText | ❌ انصراف | `admin:t:{id}` | admin.ts:3190 |
| admin.ts:3649 | handleAdminText | ✍️ ارسال پیام جدید | `ticket:followup:{t.id}` | handlers.ts:2085 |
| admin.ts:3649 | handleAdminText | ✅ مشکلم حل شد | `ticket:resolve:{t.id}` | handlers.ts:2085 |
| admin.ts:3659 | handleAdminText | 🎫 مشاهده درخواست | `admin:t:{t.id}` | admin.ts:3190 |
| admin.ts:3667 | handleAdminText | ❌ انصراف | `admin:t:{id}` | admin.ts:3190 |
| admin.ts:3690 | handleAdminText | ✅ تأیید و ارسال | `admin:bcok` | admin.ts:3359 |
| card-payments.ts:142 | adminAlertKeyboard | 👤 پروفایل کاربر | `admin:u:{p.userId}` | admin.ts:2750 |
| card-payments.ts:142 | adminAlertKeyboard | ❌ رد | `admin:payno:{p.id}` | admin-permissions.ts:61 |
| card-payments.ts:142 | adminAlertKeyboard | ✅ تأیید | `admin:payok:{p.id}` | admin-permissions.ts:61 |
| card-payments.ts:152 | userApprovedKb | 📦 سرویس‌های من | `menu:services` | handlers.ts:1434 |
| card-payments.ts:152 | userApprovedKb | 🛍️ خرید سرویس | `menu:buy` | handlers.ts:1431 |
| card-payments.ts:156 | userRejectedKb | 💳 تلاش دوباره | `menu:wallet` | handlers.ts:1440 |
| card-payments.ts:156 | userRejectedKb | 🎫 پشتیبانی | `menu:support` | handlers.ts:1487 |
| card-payments.ts:160 | HOME_ROW | 🏠 منوی اصلی | `menu:home` | handlers.ts:1428 |
| card-payments.ts:174 | unavailable | ↩️ بازگشت | `menu:wallet` | handlers.ts:1440 |
| card-payments.ts:174 | unavailable | 💬 پشتیبانی | `menu:support` | handlers.ts:1487 |
| card-payments.ts:179 | methodPicker | ↩️ بازگشت | `menu:wallet` | handlers.ts:1440 |
| card-payments.ts:179 | methodPicker | 💳 کارت به کارت | `cpay:card` | — |
| card-payments.ts:194 | amountScreen | {cpFa(v)} | `cpay:amt:{v}` | — |
| card-payments.ts:196 | amountScreen | ↩️ بازگشت | `wallet:add` | card-payments.ts:283 |
| card-payments.ts:196 | amountScreen | ✏️ مبلغ دلخواه | `cpay:custom` | — |
| card-payments.ts:212 | createPayment | ↩️ بازگشت | `cpay:card` | — |
| card-payments.ts:220 | createPayment | 💬 پشتیبانی | `menu:support` | handlers.ts:1487 |
| card-payments.ts:238 | cardInfo | ❌ انصراف | `cpay:x:{p.id}` | admin.ts:3026 |
| card-payments.ts:238 | cardInfo | ↩️ تغییر مبلغ | `cpay:chg:{p.id}` | — |
| card-payments.ts:238 | cardInfo | 📤 ارسال رسید | `cpay:rcpt:{p.id}` | — |
| card-payments.ts:243 | expiredView | ➕ شارژ جدید | `cpay:card` | — |
| card-payments.ts:265 | askReceipt | 👛 کیف پول | `menu:wallet` | handlers.ts:1440 |
| card-payments.ts:270 | askReceipt | ❌ انصراف | `cpay:x:{p.id}` | admin.ts:3026 |
| card-payments.ts:293 | handleCardPayCallback | ❌ انصراف | `menu:wallet` | handlers.ts:1440 |
| card-payments.ts:293 | handleCardPayCallback | ↩️ بازگشت | `cpay:card` | — |
| card-payments.ts:301 | handleCardPayCallback | 👛 کیف پول | `menu:wallet` | handlers.ts:1440 |
| card-payments.ts:314 | handleCardPayText | 👛 کیف پول | `menu:wallet` | handlers.ts:1440 |
| card-payments.ts:322 | handleCardPayText | ❌ انصراف | `menu:wallet` | handlers.ts:1440 |
| card-payments.ts:322 | handleCardPayText | ↩️ بازگشت | `cpay:card` | — |
| card-payments.ts:332 | handleCardPayText | ❌ انصراف | `cpay:x:{p?.id ?? ""}` | admin.ts:3026 |
| card-payments.ts:353 | handleCardPayPhoto | 👛 کیف پول | `menu:wallet` | handlers.ts:1440 |
| dashboard.ts:76 | K | {i === 0 ? «{KEEP_ROW}{label}» : «{label}»} | `{data}` | — |
| dashboard.ts:81 | HOME | 🏠 منوی اصلی | `admin:console` | admin-permissions.ts:61 |
| dashboard.ts:350 | dashboardScreen | 💳 پرداخت‌ها ({fa(s.pendingPayments ?? 0)}) | `admin:fpay:pending:0:dash` | admin.ts:3150 |
| dashboard.ts:351 | dashboardScreen | 💬 تیکت‌ها ({fa(s.openTickets ?? 0)}) | `admin:tl:open:0:dash` | admin.ts:3189 |
| dashboard.ts:353 | dashboardScreen | 📈 گزارش‌ها | `admin:rep` | admin-permissions.ts:61 |
| dashboard.ts:353 | dashboardScreen | 🩺 سلامت سیستم | `admin:health` | admin-permissions.ts:61 |
| dashboard.ts:354 | dashboardScreen | 💰 آمار مالی | `admin:fstat` | admin-permissions.ts:61 |
| dashboard.ts:354 | dashboardScreen | 📦 آمار سرویس‌ها | `admin:sstat` | admin-permissions.ts:61 |
| dashboard.ts:382 | healthScreen | 🖥 سلامت سرورها | `admin:hsrv` | admin-permissions.ts:61 |
| dashboard.ts:383 | healthScreen | ⏰ زمان‌بند | `admin:sch` | admin-permissions.ts:61 |
| dashboard.ts:412 | REPORTS_MENU | 📅 امروز | `admin:rep:d` | admin-permissions.ts:61 |
| dashboard.ts:412 | REPORTS_MENU | 📅 این هفته | `admin:rep:w` | admin-permissions.ts:61 |
| dashboard.ts:412 | REPORTS_MENU | 📅 این ماه | `admin:rep:m` | admin-permissions.ts:61 |
| dashboard.ts:412 | REPORTS_MENU | ✏️ بازهٔ دلخواه | `admin:repc` | admin-permissions.ts:61 |
| dashboard.ts:434 | reportScreen | 📈 بازه‌ها | `admin:rep` | admin-permissions.ts:61 |
| dashboard.ts:435 | reportScreen | 💰 آمار مالی | `admin:fstat` | admin-permissions.ts:61 |
| dashboard.ts:435 | reportScreen | 📦 آمار سرویس | `admin:sstat` | admin-permissions.ts:61 |
| dashboard.ts:442 | CUSTOM_CANCEL | ✖️ لغو | `admin:rep` | admin-permissions.ts:61 |
| dashboard.ts:468 | financeScreen | 💳 در انتظار تأیید | `admin:fpay:pending:0:dash` | admin.ts:3150 |
| dashboard.ts:468 | financeScreen | 🧾 تراکنش‌ها | `admin:ftx:0:dash` | admin.ts:3148 |
| dashboard.ts:469 | financeScreen | 📈 گزارش مالی | `admin:rep:m` | admin-permissions.ts:61 |
| dashboard.ts:508 | servicesScreen | 🟢 فعال | `admin:sl:active:0:dash` | admin.ts:2847 |
| dashboard.ts:508 | servicesScreen | ⌛ منقضی | `admin:sl:expired:0:dash` | admin.ts:2847 |
| dashboard.ts:509 | servicesScreen | 🟡 در حال پردازش | `admin:sl:processing:0:dash` | admin.ts:2847 |
| dashboard.ts:509 | servicesScreen | 🖥 به تفکیک سرور | `admin:sstsrv:0` | admin-permissions.ts:61 |
| dashboard.ts:545 | byServerScreen | ◀️ قبلی | `admin:sstsrv:{p - 1}` | admin-permissions.ts:61 |
| dashboard.ts:546 | byServerScreen | {fa(p + 1)} از {fa(pages)} | `admin:dnop` | admin-permissions.ts:61 |
| dashboard.ts:547 | byServerScreen | بعدی ▶️ | `admin:sstsrv:{p + 1}` | admin-permissions.ts:61 |
| dashboard.ts:573 | serverResultScreen | 🔄 بررسی دوباره | `admin:hsrv` | admin-permissions.ts:61 |
| forced.ts:46 | NAV | ↩️ بازگشت | `admin:fc` | admin-permissions.ts:61 |
| forced.ts:46 | NAV | 🏠 منوی اصلی | `admin:home` | admin.ts:2728 |
| forced.ts:47 | CANCEL | ❌ انصراف | `admin:cancel` | admin.ts:2735 |
| forced.ts:53 | kb | {l} | `{d}` | — |
| forced.ts:163 | gateMessage | 📢 {c.title?.trim() \|\| (c.username ? "@" + c.username : "کانال رسمی ApexNet")} | `URL: {url}` | — |
| forced.ts:165 | gateMessage | ✅ عضو شدم | `fc:check` | — |
| forced.ts:224 | handleCheck | 🔄 تلاش دوباره | `fc:check` | — |
| forced.ts:241 | handleCheck | 🔄 تلاش دوباره | `fc:check` | — |
| forced.ts:272 | home | ➕ افزودن کانال | `admin:fcadd` | admin-permissions.ts:61 |
| forced.ts:272 | home | ↩️ بازگشت | `admin:comms` | admin.ts:3267 |
| forced.ts:272 | home | 🏠 منوی اصلی | `admin:home` | admin.ts:2728 |
| forced.ts:279 | home | 📢 کانال‌ها | `admin:fcl` | admin-permissions.ts:61 |
| forced.ts:279 | home | ➕ افزودن کانال | `admin:fcadd` | admin-permissions.ts:61 |
| forced.ts:280 | home | {enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} | `admin:fctg` | admin-permissions.ts:61 |
| forced.ts:280 | home | 👁 پیش‌نمایش | `admin:fcpv` | admin-permissions.ts:61 |
| forced.ts:281 | home | ↩️ بازگشت | `admin:comms` | admin.ts:3267 |
| forced.ts:281 | home | 🏠 منوی اصلی | `admin:home` | admin.ts:2728 |
| forced.ts:292 | toggleGlobal | 📌 عضویت اجباری | `admin:fc` | admin-permissions.ts:61 |
| forced.ts:292 | toggleGlobal | 🏠 منوی اصلی | `admin:home` | admin.ts:2728 |
| forced.ts:298 | toggleGlobal | ➕ افزودن کانال | `admin:fcadd` | admin-permissions.ts:61 |
| forced.ts:298 | toggleGlobal | ↩️ بازگشت | `admin:fc` | admin-permissions.ts:61 |
| forced.ts:305 | toggleGlobal | 📌 عضویت اجباری | `admin:fc` | admin-permissions.ts:61 |
| forced.ts:305 | toggleGlobal | 🏠 منوی اصلی | `admin:home` | admin.ts:2728 |
| forced.ts:313 | list | ◀️ قبلی | `admin:fcl:p:{page - 1}` | admin-permissions.ts:61 |
| forced.ts:314 | list | بعدی ▶️ | `admin:fcl:p:{page + 1}` | admin-permissions.ts:61 |
| forced.ts:318 | list | {!c.enabled ? "⚪" : c.botIsAdmin ? "🟢" : "⚠️"} {c.username ? "@" + c.username : c.title} | `admin:fc1:{c.id}` | admin-permissions.ts:61 |
| forced.ts:319 | list | ➕ افزودن کانال | `admin:fcadd` | admin-permissions.ts:61 |
| forced.ts:330 | channelPage | 🩺 بررسی ربات | `admin:fcchk:{c.id}` | admin-permissions.ts:61 |
| forced.ts:330 | channelPage | ✏️ ویرایش لینک | `admin:fcln:{c.id}` | admin-permissions.ts:61 |
| forced.ts:331 | channelPage | {c.enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} | `admin:fcct:{c.id}` | admin-permissions.ts:61 |
| forced.ts:331 | channelPage | 🗑 حذف | `admin:fcdel:{c.id}` | admin-permissions.ts:61 |
| forced.ts:332 | channelPage | ↩️ بازگشت | `admin:fcl` | admin-permissions.ts:61 |
| forced.ts:332 | channelPage | 🏠 منوی اصلی | `admin:home` | admin.ts:2728 |
| forced.ts:351 | startAdd | 📢 کانال‌ها | `admin:fcl` | admin-permissions.ts:61 |
| forced.ts:351 | startAdd | ↩️ بازگشت | `admin:fc` | admin-permissions.ts:61 |
| forced.ts:370 | resolveAndAdd | 📢 کانال‌ها | `admin:fcl` | admin-permissions.ts:61 |
| forced.ts:370 | resolveAndAdd | ↩️ بازگشت | `admin:fc` | admin-permissions.ts:61 |
| forced.ts:375 | resolveAndAdd | 📢 کانال‌ها | `admin:fcl` | admin-permissions.ts:61 |
| forced.ts:375 | resolveAndAdd | ↩️ بازگشت | `admin:fc` | admin-permissions.ts:61 |
| forced.ts:380 | resolveAndAdd | 🔄 بررسی دوباره | `admin:fcretry:{chat.id}` | admin-permissions.ts:61 |
| forced.ts:403 | insertChannel | ➕ کانال بعدی | `admin:fcadd` | admin-permissions.ts:61 |
| forced.ts:403 | insertChannel | 📢 کانال‌ها | `admin:fcl` | admin-permissions.ts:61 |
| forced.ts:444 | forcedAdminText | 📢 صفحه‌ی کانال | `admin:fc1:{c.id}` | admin-permissions.ts:61 |
| forced.ts:444 | forcedAdminText | 📌 عضویت اجباری | `admin:fc` | admin-permissions.ts:61 |
| forced.ts:444 | forcedAdminText | 🏠 منوی اصلی | `admin:home` | admin.ts:2728 |
| forced.ts:461 | forcedAdminRoute | ⚪ تأیید غیرفعال‌سازی | `admin:fctgoff` | admin-permissions.ts:61 |
| forced.ts:479 | forcedAdminRoute | ↩️ بازگشت | `admin:fc` | admin-permissions.ts:61 |
| forced.ts:482 | forcedAdminRoute | ↩️ بازگشت | `admin:fc` | admin-permissions.ts:61 |
| forced.ts:498 | forcedAdminRoute | 🩺 بررسی دوباره | `admin:fcchk:{ch.id}` | admin-permissions.ts:61 |
| forced.ts:498 | forcedAdminRoute | 📢 صفحه‌ی کانال | `admin:fc1:{ch.id}` | admin-permissions.ts:61 |
| forced.ts:498 | forcedAdminRoute | 🏠 منوی اصلی | `admin:home` | admin.ts:2728 |
| forced.ts:514 | forcedAdminRoute | ⚪ تأیید غیرفعال‌سازی | `admin:fcctoff:{ch.id}` | admin-permissions.ts:61 |
| forced.ts:514 | forcedAdminRoute | ❌ انصراف | `admin:fc1:{ch.id}` | admin-permissions.ts:61 |
| forced.ts:520 | forcedAdminRoute | 🩺 بررسی ربات | `admin:fcchk:{ch.id}` | admin-permissions.ts:61 |
| forced.ts:520 | forcedAdminRoute | 📢 صفحه‌ی کانال | `admin:fc1:{ch.id}` | admin-permissions.ts:61 |
| forced.ts:520 | forcedAdminRoute | 🏠 منوی اصلی | `admin:home` | admin.ts:2728 |
| forced.ts:528 | forcedAdminRoute | 📢 صفحه‌ی کانال | `admin:fc1:{ch.id}` | admin-permissions.ts:61 |
| forced.ts:528 | forcedAdminRoute | 📌 عضویت اجباری | `admin:fc` | admin-permissions.ts:61 |
| forced.ts:528 | forcedAdminRoute | 🏠 منوی اصلی | `admin:home` | admin.ts:2728 |
| forced.ts:538 | forcedAdminRoute | 📢 صفحه‌ی کانال | `admin:fc1:{ch.id}` | admin-permissions.ts:61 |
| forced.ts:538 | forcedAdminRoute | 📌 عضویت اجباری | `admin:fc` | admin-permissions.ts:61 |
| forced.ts:538 | forcedAdminRoute | 🏠 منوی اصلی | `admin:home` | admin.ts:2728 |
| forced.ts:543 | forcedAdminRoute | 🗑 بله، حذف شود | `admin:fcdelok:{ch.id}` | admin-permissions.ts:61 |
| forced.ts:543 | forcedAdminRoute | ❌ انصراف | `admin:fc1:{ch.id}` | admin-permissions.ts:61 |
| forced.ts:552 | forcedAdminRoute | 📢 کانال‌ها | `admin:fcl` | admin-permissions.ts:61 |
| forced.ts:552 | forcedAdminRoute | 📌 عضویت اجباری | `admin:fc` | admin-permissions.ts:61 |
| forced.ts:552 | forcedAdminRoute | 🏠 منوی اصلی | `admin:home` | admin.ts:2728 |
| handlers.ts:236 | sendTerms | ✅ قوانین را می‌پذیرم | `terms:accept` | — |
| handlers.ts:1006 | handlePurchaseCallback | ❌ لغو / ❌ Cancel | `buy:cancel` | handlers.ts:768 |
| handlers.ts:1006 | handlePurchaseCallback | ↩️ بازگشت / ↩️ Back | `buy:back` | handlers.ts:783 |
| handlers.ts:1006 | handlePurchaseCallback | {language === "fa" ? «➕ افزایش موجودی» : «➕ Add funds»} | `wallet:add` | card-payments.ts:283 |
| handlers.ts:1311 | handleRenewalCallback | ❌ لغو / ❌ Cancel | `renew:cancel` | handlers.ts:1185 |
| handlers.ts:1311 | handleRenewalCallback | ↩️ بازگشت / ↩️ Back | `renew:back` | handlers.ts:1195 |
| handlers.ts:1311 | handleRenewalCallback | {language === "fa" ? «➕ افزایش موجودی» : «➕ Add funds»} | `wallet:add` | card-payments.ts:283 |
| handlers.ts:1571 | handleAdmin | {server.flag} {server.name} · {status} | `admin:test:{server.id}` | handlers.ts:1644 |
| handlers.ts:1577 | handleAdmin | {fa ? «🗑 حذف» : «🗑 Delete»} | `admin:delete:{server.id}` | handlers.ts:1699 |
| handlers.ts:1577 | handleAdmin | {server.enabled ? «{(fa ? "🔴 غیرفعال‌سازی" : "🔴 Disable")}» : «{(fa ? "🟢 فعال‌سازی" : "🟢 Enable")}»} | `admin:toggle:{server.id}:{!server.enabled}` | admin-permissions.ts:61 |
| handlers.ts:1588 | handleAdmin | ↩️ بازگشت / ↩️ Back | `admin:dashboard` | admin-permissions.ts:61 |
| handlers.ts:1588 | handleAdmin | {fa ? «➕ راهنمای افزودن سرور» : «➕ Add server instructions»} | `admin:add` | handlers.ts:1612 |
| handlers.ts:1624 | handleAdmin | ✅ {ticket.subject} · {ticket.publicId} | `admin:ticket:resolve:{ticket.id}` | handlers.ts:1712 |
| handlers.ts:1631 | handleAdmin | ↩️ بازگشت / ↩️ Back | `admin:dashboard` | admin-permissions.ts:61 |
| handlers.ts:1826 | registerBotHandlers | ↩️ بازگشت / ↩️ Back | `menu:home` | handlers.ts:1428 |
| handlers.ts:2155 | registerBotHandlers | ↩️ بازگشت / ↩️ Back | `menu:settings` | handlers.ts:1509 |
| keyboards.ts:8 | languageKeyboard | 🇬🇧 English | `language:en` | handlers.ts:2023 |
| keyboards.ts:8 | languageKeyboard | 🇮🇷 فارسی | `language:fa` | handlers.ts:2023 |
| keyboards.ts:16 | mainKeyboard | 👤 حساب کاربری / 👤 Account | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| keyboards.ts:16 | mainKeyboard | 💬 پشتیبانی / 💬 Support | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| keyboards.ts:16 | mainKeyboard | 🎁 دعوت دوستان / 🎁 Invite friends | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| keyboards.ts:16 | mainKeyboard | 📱 راهنمای اتصال / 📲 Connection guide | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| keyboards.ts:16 | mainKeyboard | 💳 کیف پول / 💳 Wallet | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| keyboards.ts:16 | mainKeyboard | 🧪 تست رایگان / 🆓 Free trial | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| keyboards.ts:16 | mainKeyboard | 📦 سرویس‌های من / 📦 My services | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| keyboards.ts:16 | mainKeyboard | 🛒 خرید سرویس / 🛍️ Buy service | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| keyboards.ts:26 | accountKeyboard | ↩️ بازگشت / ↩️ Back | `menu:home` | handlers.ts:1428 |
| keyboards.ts:26 | accountKeyboard | ⚙️ تنظیمات / ⚙️ Settings | `menu:settings` | handlers.ts:1509 |
| keyboards.ts:65 | backKeyboard | ↩️ بازگشت / ↩️ Back | `{callback}` | — |
| keyboards.ts:72 | serverKeyboard | {servers[i]!.flag} {servers[i]!.name} | `buy:server:{servers[i]!.id}` | handlers.ts:871 |
| keyboards.ts:74 | serverKeyboard | {second.flag} {second.name} | `buy:server:{second.id}` | handlers.ts:871 |
| keyboards.ts:77 | serverKeyboard | ❌ لغو / ❌ Cancel | `buy:cancel` | handlers.ts:768 |
| keyboards.ts:77 | serverKeyboard | ↩️ بازگشت / ↩️ Back | `menu:home` | handlers.ts:1428 |
| keyboards.ts:83 | volumeKeyboard | {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(volume)} {language === "fa" ? "گیگابایت" : "GB"} | `buy:volume:{volume}` | handlers.ts:915 |
| keyboards.ts:90 | volumeKeyboard | {language === "fa" ? «✏️ حجم دلخواه» : «✏️ Custom volume»} | `buy:volume:custom` | handlers.ts:896 |
| keyboards.ts:91 | volumeKeyboard | ❌ لغو / ❌ Cancel | `buy:cancel` | handlers.ts:768 |
| keyboards.ts:91 | volumeKeyboard | ↩️ بازگشت / ↩️ Back | `buy:back` | handlers.ts:783 |
| keyboards.ts:96 | customVolumeKeyboard | ❌ لغو / ❌ Cancel | `buy:volume:cancel` | handlers.ts:896 |
| keyboards.ts:102 | durationKeyboard | {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(days)} {language === "fa" ? "روز" : "days"} | `buy:days:{days}` | handlers.ts:2105 |
| keyboards.ts:108 | durationKeyboard | ❌ لغو / ❌ Cancel | `buy:cancel` | handlers.ts:768 |
| keyboards.ts:108 | durationKeyboard | ↩️ بازگشت / ↩️ Back | `buy:back` | handlers.ts:783 |
| keyboards.ts:113 | discountButton | {hasDiscount ? «{(fa ? "🗑️ حذف کد تخفیف" : "🗑️ Remove discount code")}» : «{(fa ? "🏷️ اعمال کد تخفیف" : "🏷️ Apply discount code")}»} | `{hasDiscount ? «{prefix}:discount:remove» : «{prefix}:discount:apply»}` | — |
| keyboards.ts:122 | reviewKeyboard | {KEEP_ROW}{fa ? "✅ تأیید و پرداخت" : "✅ Confirm and pay"} | `buy:confirm` | handlers.ts:966 |
| keyboards.ts:126 | reviewKeyboard | {KEEP_ROW}{fa ? "🎟 اعمال کد تخفیف" : "🎟 Apply discount code"} | `buy:discount:apply` | handlers.ts:2105 |
| keyboards.ts:128 | reviewKeyboard | {fa ? «🔙 بازگشت» : «🔙 Back»} | `buy:back` | handlers.ts:783 |
| keyboards.ts:128 | reviewKeyboard | {KEEP_ROW}{fa ? "❌ لغو" : "❌ Cancel"} | `buy:cancel` | handlers.ts:768 |
| keyboards.ts:141 | servicesKeyboard | {first.status === "active" ? "🟢" : "🔴"} {first.isTrial ? "🆓 " : ""}{first.code} {first.flag} | `service:view:{first.id}` | handlers.ts:2217 |
| keyboards.ts:146 | servicesKeyboard | {second.status === "active" ? "🟢" : "🔴"} {second.isTrial ? "🆓 " : ""}{second.code} {second.flag} | `service:view:{second.id}` | handlers.ts:2217 |
| keyboards.ts:153 | servicesKeyboard | ↩️ بازگشت / ↩️ Back | `menu:home` | handlers.ts:1428 |
| keyboards.ts:153 | servicesKeyboard | 🛒 خرید سرویس / 🛍️ Buy service | `menu:buy` | handlers.ts:1431 |
| keyboards.ts:162 | serviceKeyboard | ↩️ بازگشت / ↩️ Back | `menu:services` | handlers.ts:1434 |
| keyboards.ts:162 | serviceKeyboard | {canRenew ? «{(fa ? "🔄 تمدید سرویس" : "🔄 Renew service")}» : «{(fa ? "↩️ بازگشت" : "↩️ Back")}»} | `{canRenew ? «service:renew:{serviceId}» : «menu:services»}` | — |
| keyboards.ts:162 | serviceKeyboard | {fa ? «📊 مصرف سرویس» : «📊 Service usage»} | `service:usage:{serviceId}` | handlers.ts:2217 |
| keyboards.ts:162 | serviceKeyboard | {fa ? «📱 QR کد» : «📱 QR code»} | `service:qr:{serviceId}` | handlers.ts:2217 |
| keyboards.ts:162 | serviceKeyboard | {fa ? «🔐 دریافت کانفیگ» : «🔐 Get configuration»} | `service:config:{serviceId}` | handlers.ts:2217 |
| keyboards.ts:181 | renewalDurationKeyboard | {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(duration)} {language === "fa" ? "روز" : "days"} | `renew:days:{duration}` | handlers.ts:1181 |
| keyboards.ts:188 | renewalDurationKeyboard | ❌ لغو / ❌ Cancel | `renew:cancel` | handlers.ts:1185 |
| keyboards.ts:188 | renewalDurationKeyboard | ↩️ بازگشت / ↩️ Back | `renew:back` | handlers.ts:1195 |
| keyboards.ts:195 | renewalReviewKeyboard | ✅ تأیید / ✅ Confirm | `renew:confirm` | handlers.ts:1181 |
| keyboards.ts:197 | renewalReviewKeyboard | ❌ لغو / ❌ Cancel | `renew:cancel` | handlers.ts:1185 |
| keyboards.ts:197 | renewalReviewKeyboard | ↩️ بازگشت / ↩️ Back | `renew:back` | handlers.ts:1195 |
| keyboards.ts:203 | purchaseSuccessKeyboard | {fa ? «🏠 منوی اصلی» : «🏠 Main menu»} | `menu:home` | handlers.ts:1428 |
| keyboards.ts:203 | purchaseSuccessKeyboard | {fa ? «📦 سرویس‌های من» : «📦 My services»} | `menu:services` | handlers.ts:1434 |
| keyboards.ts:203 | purchaseSuccessKeyboard | {fa ? «📱 QR کد» : «📱 QR code»} | `service:qr:{serviceId}` | handlers.ts:2217 |
| keyboards.ts:203 | purchaseSuccessKeyboard | {fa ? «🔐 دریافت کانفیگ» : «🔐 Get configuration»} | `service:config:{serviceId}` | handlers.ts:2217 |
| keyboards.ts:213 | walletKeyboard | ↩️ بازگشت / ↩️ Back | `menu:home` | handlers.ts:1428 |
| keyboards.ts:213 | walletKeyboard | {fa ? «📜 تراکنش‌ها» : «📜 Transactions»} | `wallet:transactions` | handlers.ts:2117 |
| keyboards.ts:213 | walletKeyboard | {fa ? «➕ شارژ کیف پول» : «➕ Add funds»} | `wallet:add` | card-payments.ts:283 |
| keyboards.ts:222 | supportKeyboard | {fa ? «🏠 منوی اصلی» : «🏠 Main menu»} | `menu:home` | handlers.ts:1428 |
| keyboards.ts:222 | supportKeyboard | {fa ? «↩️ بازگشت» : «↩️ Back»} | `menu:home` | handlers.ts:1428 |
| keyboards.ts:222 | supportKeyboard | {(fa ? "📋 درخواست‌های من" : "📋 My requests")}{(activeTickets > 0 ? ` (${new Intl.NumberFormat(fa ? "fa-IR" : "en-US").format(activeTickets)})` : "")} | `menu:tickets` | handlers.ts:1504 |
| keyboards.ts:222 | supportKeyboard | {fa ? «❓ سایر موارد» : «❓ Other»} | `support:subject:other` | handlers.ts:2080 |
| keyboards.ts:222 | supportKeyboard | {fa ? «🛒 مشکل خرید» : «🛒 Purchase»} | `support:subject:purchase` | handlers.ts:2080 |
| keyboards.ts:222 | supportKeyboard | {fa ? «💳 مشکل پرداخت» : «💳 Payment»} | `support:subject:payment` | handlers.ts:2080 |
| keyboards.ts:222 | supportKeyboard | {fa ? «📦 مشکل سرویس» : «📦 Service»} | `support:subject:service` | handlers.ts:2080 |
| keyboards.ts:222 | supportKeyboard | {fa ? «🔌 مشکل اتصال» : «🔌 Connection»} | `support:subject:connection` | handlers.ts:2080 |
| keyboards.ts:238 | settingsKeyboard | ↩️ بازگشت / ↩️ Back | `menu:home` | handlers.ts:1428 |
| keyboards.ts:238 | settingsKeyboard | {fa ? «📅 اعلان انقضا» : «📅 Expiry alerts»} | `settings:toggle:expiry` | handlers.ts:2160 |
| keyboards.ts:238 | settingsKeyboard | {fa ? «💳 اعلان پرداخت» : «💳 Payment alerts»} | `settings:toggle:payment` | handlers.ts:2160 |
| keyboards.ts:238 | settingsKeyboard | {fa ? «🔔 اعلان سرویس» : «🔔 Service alerts»} | `settings:toggle:service` | handlers.ts:2160 |
| keyboards.ts:238 | settingsKeyboard | {fa ? «🌐 تغییر زبان» : «🌐 Change language»} | `settings:language` | handlers.ts:2154 |
| keyboards.ts:251 | ticketSubjectsKeyboard | ↩️ بازگشت / ↩️ Back | `menu:support` | handlers.ts:1487 |
| keyboards.ts:251 | ticketSubjectsKeyboard | {fa ? «❓ سایر موارد» : «❓ Other»} | `support:subject:other` | handlers.ts:2080 |
| keyboards.ts:251 | ticketSubjectsKeyboard | {fa ? «🛒 مشکل خرید» : «🛒 Purchase issue»} | `support:subject:purchase` | handlers.ts:2080 |
| keyboards.ts:251 | ticketSubjectsKeyboard | {fa ? «💳 مشکل پرداخت» : «💳 Payment issue»} | `support:subject:payment` | handlers.ts:2080 |
| keyboards.ts:251 | ticketSubjectsKeyboard | {fa ? «📦 مشکل سرویس» : «📦 Service issue»} | `support:subject:service` | handlers.ts:2080 |
| keyboards.ts:251 | ticketSubjectsKeyboard | {fa ? «🔌 مشکل اتصال» : «🔌 Connection issue»} | `support:subject:connection` | handlers.ts:2080 |
| keyboards.ts:265 | discountPromptKeyboard | ❌ لغو / ❌ Cancel | `{prefix}:discount:cancel` | — |
| keyboards.ts:273 | trialIntroKeyboard | {trialHome(fa)} | `menu:home` | handlers.ts:1428 |
| keyboards.ts:273 | trialIntroKeyboard | {trialBack(fa)} | `menu:home` | handlers.ts:1428 |
| keyboards.ts:273 | trialIntroKeyboard | {fa ? «✅ دریافت تست رایگان» : «✅ Claim free trial»} | `trial:claim` | — |
| keyboards.ts:281 | trialSuccessKeyboard | {trialHome(fa)} | `menu:home` | handlers.ts:1428 |
| keyboards.ts:281 | trialSuccessKeyboard | 🛒 خرید سرویس / 🛍️ Buy service | `menu:buy` | handlers.ts:1431 |
| keyboards.ts:281 | trialSuccessKeyboard | {fa ? «📦 سرویس‌های من» : «📦 My services»} | `menu:services` | handlers.ts:1434 |
| keyboards.ts:281 | trialSuccessKeyboard | 📱 راهنمای اتصال / 📲 Connection guide | `menu:guide` | handlers.ts:1484 |
| keyboards.ts:291 | trialAlreadyUsedKeyboard | {trialHome(fa)} | `menu:home` | handlers.ts:1428 |
| keyboards.ts:291 | trialAlreadyUsedKeyboard | {fa ? «📦 سرویس‌های من» : «📦 My services»} | `menu:services` | handlers.ts:1434 |
| keyboards.ts:291 | trialAlreadyUsedKeyboard | 🛒 خرید سرویس / 🛍️ Buy service | `menu:buy` | handlers.ts:1431 |
| keyboards.ts:299 | trialUnavailableKeyboard | {trialHome(fa)} | `menu:home` | handlers.ts:1428 |
| keyboards.ts:299 | trialUnavailableKeyboard | 💬 پشتیبانی / 💬 Support | `menu:support` | handlers.ts:1487 |
| keyboards.ts:299 | trialUnavailableKeyboard | 🛒 خرید سرویس / 🛍️ Buy service | `menu:buy` | handlers.ts:1431 |
| keyboards.ts:308 | trialFailedKeyboard | {trialHome(fa)} | `menu:home` | handlers.ts:1428 |
| keyboards.ts:308 | trialFailedKeyboard | {trialBack(fa)} | `menu:home` | handlers.ts:1428 |
| keyboards.ts:308 | trialFailedKeyboard | 💬 پشتیبانی / 💬 Support | `menu:support` | handlers.ts:1487 |
| referrals.ts:54 | navRow | 🏠 منوی اصلی | `menu:home` | handlers.ts:1428 |
| referrals.ts:54 | navRow | ↩️ بازگشت | `menu:home` | handlers.ts:1428 |
| referrals.ts:68 | referralScreen | 📋 دعوت‌های من | `ref:list:0` | — |
| referrals.ts:68 | referralScreen | 📤 اشتراک‌گذاری لینک | `URL: https://t.me/share/url?url={encodeURIComponent(link)}` | — |
| referrals.ts:89 | referralList | {r.reward_status === "paid" ? "✅" : r.reward_status === "available" ? "🎁" : "⏳"} {name} · {jday(r.created_at)} | `{r.reward_status === "available" ? «referral:claim:{r.id}» : «ref:noop»}` | — |
| referrals.ts:91 | referralList | ◀️ قبلی | `ref:list:{page - 1}` | — |
| referrals.ts:92 | referralList | بعدی ▶️ | `ref:list:{page + 1}` | — |
| referrals.ts:94 | referralList | 🏠 منوی اصلی | `menu:home` | handlers.ts:1428 |
| referrals.ts:94 | referralList | ↩️ بازگشت | `menu:referrals` | handlers.ts:1466 |
| referrals.ts:110 | handleReferralCallback | {language === "fa" ? «🏠 منوی اصلی» : «🏠 Main menu»} | `menu:home` | handlers.ts:1428 |
| referrals.ts:110 | handleReferralCallback | {language === "fa" ? «🎁 دریافت پاداش» : «🎁 Claim reward»} | `{data}` | — |
| sched-admin.ts:206 | settingsScreen | 🔐 امنیت | `admin:sec` | admin.ts:3449 |
| sched-admin.ts:206 | settingsScreen | 💬 تنظیمات پشتیبانی | `admin:spc` | admin-permissions.ts:61 |
| sched-admin.ts:207 | settingsScreen | 👥 مدیران | `admin:am` | admin-management.ts:35 |
| sched-admin.ts:208 | settingsScreen | ↩️ بازگشت | `admin:home` | admin.ts:2728 |
| sched-admin.ts:208 | settingsScreen | 🏠 منوی اصلی | `admin:home` | admin.ts:2728 |
| sched-pure.ts:168 | userAlertKeyboard | {t.off} | `al:off:{serviceId}` | — |
| sched-pure.ts:168 | userAlertKeyboard | {t.usage} | `al:us:{serviceId}` | admin.ts:2752 |
| sched-pure.ts:168 | userAlertKeyboard | {t.renew} | `al:rn:{serviceId}` | — |
| sched-pure.ts:195 | trialEndMessage | 🏠 منوی اصلی | `menu:home` | handlers.ts:1428 |
| sched-pure.ts:195 | trialEndMessage | 🛒 خرید سرویس | `menu:buy` | handlers.ts:1431 |
| sched-pure.ts:199 | mutedMessage | {t.on} | `al:on:{serviceId}` | — |
| sched-pure.ts:209 | serverDownMessage | 🖥 صفحه‌ی سرور | `admin:srv:{sv.id}` | admin.ts:2981 |
| sched-pure.ts:209 | serverDownMessage | 🩺 بررسی سلامت | `admin:srvh` | admin.ts:2982 |
| sched-pure.ts:214 | serverUpMessage | 🖥 صفحه‌ی سرور | `admin:srv:{sv.id}` | admin.ts:2981 |
| sched-pure.ts:219 | overdueMessage | 🏠 منوی اصلی | `admin:home` | admin.ts:2728 |
| sched-pure.ts:219 | overdueMessage | ↩️ بازگشت | `admin:fin` | admin.ts:3138 |
| sched-pure.ts:219 | overdueMessage | 💳 پرداخت‌های در انتظار | `admin:fpay:pending:0` | admin.ts:3150 |
| server-settings.ts:71 | keyboard | {label} | `{data}` | — |
| server-settings.ts:75 | editButton | {SERVER_FIELDS[f].emoji} {f === "tls" ? "رمزنگاری" : f === "panel_username" ? "نام کاربری" : SERVER_FIELDS[f].title} | `admin:sse:{s.id}:{f}` | admin-permissions.ts:61 |
| server-settings.ts:86 | serverSettingsView | {s.enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} | `admin:srvtg:{s.id}` | admin.ts:3049 |
| server-settings.ts:86 | serverSettingsView | {KEEP_ROW}↩️ بازگشت | `admin:srv:{s.id}` | admin.ts:2981 |
| server-settings.ts:95 | serverSettingsView | 🗑 حذف سرور | `admin:srvdel:{s.id}` | admin.ts:3117 |
| server-settings.ts:105 | serverEditView | 🔁 تلاش دوباره | `admin:ssr:{s.id}:{f}` | admin-permissions.ts:61 |
| server-settings.ts:106 | serverEditView | 🔁 تلاش دوباره | `admin:ssok:{s.id}:{f}` | admin-permissions.ts:61 |
| server-settings.ts:107 | serverEditView | 🌐 همان دامنه پنل | `admin:ssd:{s.id}:{f}` | admin-permissions.ts:61 |
| server-settings.ts:108 | serverEditView | ❌ خیر | `admin:sst:{s.id}:{f}:0` | admin-permissions.ts:61 |
| server-settings.ts:108 | serverEditView | ✅ بله | `admin:sst:{s.id}:{f}:1` | admin-permissions.ts:61 |
| server-settings.ts:109 | serverEditView | ❌ انصراف | `admin:ssx:{s.id}:{f}` | admin-permissions.ts:61 |
| server-settings.ts:194 | accept | ✅ بله، ذخیره شود | `admin:ssok:{s.id}:{st.field}` | admin-permissions.ts:61 |
| server-settings.ts:194 | accept | ❌ خیر | `admin:ssx:{s.id}:{st.field}` | admin-permissions.ts:61 |
| server-settings.ts:213 | serverSettingsCallback | ↩️ بازگشت | `admin:srvl` | admin.ts:2980 |
| server-settings.ts:244 | serverSettingsText | ↩️ بازگشت | `admin:srvl` | admin.ts:2980 |
| support-contact.ts:58 | supportContactKeyboard | {L(language, "🔙 بازگشت", "🔙 Back")} | `menu:home` | handlers.ts:1428 |
| support-contact.ts:58 | supportContactKeyboard | {KEEP_ROW}{L(language, "🏠 منوی اصلی", "🏠 Main menu")} | `menu:home` | handlers.ts:1428 |
| support-contact.ts:58 | supportContactKeyboard | {KEEP_ROW}{L(language, "💬 ارتباط با پشتیبانی", "💬 Contact support")} | `URL: {supportUrl(username)}` | — |
| support-contact.ts:71 | supportUnavailableKeyboard | {L(language, "🏠 منوی اصلی", "🏠 Main menu")} | `menu:home` | handlers.ts:1428 |
| support-contact.ts:88 | supportSettingsKeyboard | ↩️ بازگشت | `admin:set` | admin-permissions.ts:61 |
| support-contact.ts:88 | supportSettingsKeyboard | {KEEP_ROW}🏠 منوی اصلی | `admin:home` | admin.ts:2728 |
| support-contact.ts:88 | supportSettingsKeyboard | {KEEP_ROW}{(c.enabled ? "⚪ غیرفعال کردن" : "🟢 فعال کردن")} | `admin:spctg` | admin-permissions.ts:61 |
| support-contact.ts:88 | supportSettingsKeyboard | {KEEP_ROW}✏️ تغییر آیدی پشتیبانی | `admin:spcedit` | admin-permissions.ts:61 |
| support-contact.ts:96 | supportEditCancelKeyboard | ❌ انصراف | `admin:spc` | admin-permissions.ts:61 |
| support-contact.ts:101 | supportSavedKeyboard | ↩️ بازگشت | `admin:spc` | admin-permissions.ts:61 |
| support-contact.ts:101 | supportSavedKeyboard | {KEEP_ROW}💬 تست لینک | `URL: {supportUrl(username)}` | — |
| support.ts:40 | supportNav | {L(language, "🏠 منوی اصلی", "🏠 Main menu")} | `menu:home` | handlers.ts:1428 |
| support.ts:40 | supportNav | {L(language, "↩️ بازگشت", "↩️ Back")} | `{back}` | — |
| support.ts:42 | supportCancel | {L(language, "❌ انصراف", "❌ Cancel")} | `menu:support` | handlers.ts:1487 |
| support.ts:43 | supportSavedKeyboard | {L(language, "🏠 منوی اصلی", "🏠 Main menu")} | `menu:home` | handlers.ts:1428 |
| support.ts:43 | supportSavedKeyboard | {L(language, "📋 درخواست‌های من", "📋 My requests")} | `menu:tickets` | handlers.ts:1504 |
| support.ts:87 | supportListKeyboard | {supportStatus(ticket.status, language)[0]} {supportType(ticket.subject, language).slice(0, 40)} · {relativeTime(ticket.createdAt, language)} | `ticket:view:{ticket.id}` | handlers.ts:2085 |
| support.ts:88 | supportListKeyboard | {L(language, "💬 ثبت درخواست", "💬 Submit a request")} | `menu:support` | handlers.ts:1487 |
| support.ts:89 | supportListKeyboard | {L(language, "◀️ قبلی", "◀️ Previous")} | `ticket:list:{page.page - 1}` | handlers.ts:2085 |
| support.ts:90 | supportListKeyboard | {L(language, "بعدی ▶️", "Next ▶️")} | `ticket:list:{page.page + 1}` | handlers.ts:2085 |
| support.ts:102 | supportDetailKeyboard | {L(language, "✉️ ارسال پیام", "✉️ Send message")} | `ticket:followup:{ticket.id}` | handlers.ts:2085 |
| support.ts:103 | supportDetailKeyboard | {L(language, "✅ مشکل حل شد", "✅ Problem solved")} | `ticket:resolve:{ticket.id}` | handlers.ts:2085 |
| support.ts:110 | supportReplyKeyboard | {L(language, "🏠 منوی اصلی", "🏠 Main menu")} | `menu:home` | handlers.ts:1428 |
| support.ts:110 | supportReplyKeyboard | {L(language, "✅ مشکل حل شد", "✅ Problem solved")} | `ticket:resolve:{id}` | handlers.ts:2085 |
| support.ts:110 | supportReplyKeyboard | {L(language, "✉️ پاسخ", "✉️ Reply")} | `ticket:followup:{id}` | handlers.ts:2085 |
| thank-you.ts:35 | thankYouKeyboard | 📦 سرویس من | `menu:services` | handlers.ts:1434 |
| thank-you.ts:35 | thankYouKeyboard | 💬 پشتیبانی | `menu:support` | handlers.ts:1487 |
| thank-you.ts:35 | thankYouKeyboard | 🎁 دعوت دوستان | `menu:referrals` | handlers.ts:1466 |
| usage.ts:131 | usagePage | {t.bHome} | `menu:home` | handlers.ts:1428 |
| usage.ts:131 | usagePage | {t.bBack} | `service:view:{id}` | handlers.ts:2217 |
| usage.ts:131 | usagePage | {t.bBuy} | `menu:buy` | handlers.ts:1431 |
| usage.ts:131 | usagePage | {t.bRenew} | `service:renew:{id}` | handlers.ts:2217 |
| usage.ts:155 | usagePage | {t.bHome} | `menu:home` | handlers.ts:1428 |
| usage.ts:155 | usagePage | {t.bBack} | `service:view:{id}` | handlers.ts:2217 |
| usage.ts:155 | usagePage | {t.bRefresh} | `service:refresh:{id}` | handlers.ts:2217 |
| usage.ts:155 | usagePage | {t.bConfig} | `service:config:{id}` | handlers.ts:2217 |
| usage.ts:155 | usagePage | {t.bRenew} | `service:renew:{id}` | handlers.ts:2217 |
| usage.ts:159 | usagePage | {t.bHome} | `menu:home` | handlers.ts:1428 |
| usage.ts:159 | usagePage | {t.bBack} | `service:view:{id}` | handlers.ts:2217 |
| usage.ts:159 | usagePage | {t.bRefresh} | `service:refresh:{id}` | handlers.ts:2217 |
| usage.ts:159 | usagePage | {t.bRenew} | `service:renew:{id}` | handlers.ts:2217 |
| usage.ts:159 | usagePage | {t.bQr} | `service:qr:{id}` | handlers.ts:2217 |
| usage.ts:159 | usagePage | {t.bConfig} | `service:config:{id}` | handlers.ts:2217 |
| usage.ts:169 | usageErrorPage | {t.bHome} | `menu:home` | handlers.ts:1428 |
| usage.ts:169 | usageErrorPage | {t.bBack} | `service:view:{serviceId}` | handlers.ts:2217 |
| usage.ts:169 | usageErrorPage | {t.bSupport} | `menu:support` | handlers.ts:1487 |
| usage.ts:169 | usageErrorPage | {t.bRetry} | `service:refresh:{serviceId}` | handlers.ts:2217 |

Labels shown as `{t.key}` / `{messages[language].key}` resolve to the messages.ts key of the same name (Section 3).

## 6. Shared/Common Messages

messages.ts keys used from several handlers or used for errors/cancellation. Every trigger location is listed.

#### adminManagement
**File:** `src/lib/bot/messages.ts` (fa line 6, en line 247)
**Used in:** `src/lib/bot/admin-management.ts → mutate()`, `src/lib/bot/admin-management.ts → draftSections()`, `src/lib/bot/admin-management.ts → main()`, `src/lib/bot/admin-management.ts → list()`, `src/lib/bot/admin-management.ts → detail()`, `src/lib/bot/admin-management.ts → sections()`, `src/lib/bot/admin-management.ts → handleAdminsCallback()`, `src/lib/bot/admin-management.ts → handleAdminsInput()`, `src/lib/bot/admin-permissions.ts → requireAdmin()`, `src/lib/bot/admin-ui.ts → adminNav()`, `src/lib/bot/admin-ui.ts → adminRelative()`, `src/lib/bot/admin-ui.ts → editAdmin()`, `src/lib/bot/admin.ts → adminLabelTarget()`, `src/lib/bot/admin.ts → consoleText()`

**Persian:**
```
{{ "denied": "⛔ دسترسی به این بخش مجاز نیست.", "back": "↩️ بازگشت", "home": "🏠 منوی اصلی", "cancel": "❌ لغو", "save": "✅ ذخیره", "confirm": "✅ تأیید", "today": "امروز", "yesterday": "دیروز", "upToDate": "اطلاعات به‌روز است", "saved": "ذخیره شد ✅", "notFound": "پیدا نشد.", "prev": "◀️ قبلی", "next": "بعدی ▶️", "menu": "👥 مدیران", "title": "<b>👥 مدیران</b>", "owners": "مالک", "admins": "مدیر", "active": "فعال", "mainTip": "مدیران را اضافه و مدیریت کنید.", "list": "📋 فهرست مدیران", "listTitle": "<b>📋 فهرست مدیران</b>", "listTip": "برای جزئیات، یک مدیر را انتخاب کنید.", "add": "➕ افزودن مدیر", "addTitle": "<b>➕ افزودن مدیر</b>", "addPrompt": "شناسه‌ی عددی یا نام کاربری مدیر جدید را بفرستید، یا یک پیام از او فوروارد کنید.", "addTip": "مدیر جدید باید ربات را استارت کرده باشد.", "confirmNew": "<b>➕ تأیید افزودن مدیر</b>", "choose": "انتخاب کنید", "levelTip": "سطح دسترسی بعداً قابل تغییر است.", "userMissing": "کاربر پیدا نشد. او باید ابتدا ربات را استارت کند.", "duplicate": "این کاربر از قبل مدیر است.", "notificationFailed": "مدیر ذخیره شد؛ ارسال اطلاع‌رسانی ناموفق بود.", "levels": "🔐 سطح دسترسی", "levelsTitle": "<b>🔐 سطح دسترسی</b>", "owner": "مالک", "full": "مدیر کامل", "limited": "مدیر محدود", "fullButton": "🛡 کامل", "limitedButton": "🎯 محدود", "ownerDescription": "همه‌ی بخش‌ها و مدیریت مدیران", "fullDescription": "همه‌ی بخش‌ها به‌جز مدیران", "limitedDescription": "فقط بخش‌های انتخاب‌شده", "ownerTip": "مالک قابل حذف یا تغییر نیست.", "name": "نام", "id": "شناسه", "username": "نام کاربری", "level": "سطح", "added": "تاریخ افزودن", "lastActive": "آخرین فعالیت", "status": "وضعیت", "disabled": "غیرفعال", "detailTip": "غیرفعال‌سازی موقتی و قابل بازگشت است.", "changeLevel": "🔐 تغییر سطح", "disable": "⏸ غیرفعال‌سازی", "enable": "▶️ فعال‌سازی", "remove": "🗑 حذف مدیر", "sections": "🎯 بخش‌های مجاز", "limitedPicker": "🎯 بخش‌های مجاز مدیر محدود", "sectionsTitle": "<b>🎯 بخش‌های مجاز</b>", "sectionsTip": "برای تغییر، روی هر بخش بزنید.", "noSections": "هیچ بخشی انتخاب نشده است.", "users": "کاربران", "services": "سرویس‌ها", "support": "پشتیبانی", "finance": "مالی و پرداخت", "alerts": "هشدار مصرف", "settings": "تنظیمات ربات", "removeTitle": "<b>🗑 حذف مدیر</b>", "removePrompt": "آیا از حذف «{name}» مطمئن هستید؟", "removeTip": "این کار قابل بازگشت نیست.", "removeYes": "✅ بله، حذف شود", "log": "📜 گزارش فعالیت", "logTitle": "<b>📜 گزارش فعالیت</b>", "logTip": "آخرین ۱۰ فعالیت نمایش داده می‌شود.", "empty": "هنوز فعالیتی ثبت نشده است.", "notify_add": "👋 شما به‌عنوان مدیر اضافه شدید.", "notify_remove": "دسترسی مدیریت شما حذف شد.", "notify_disable": "دسترسی مدیریت شما غیرفعال شد.", "notify_enable": "دسترسی مدیریت شما فعال شد.", "notify_level_change": "سطح دسترسی مدیریت شما تغییر کرد.", "action_add": "افزودن مدیر", "action_remove": "حذف مدیر", "action_disable": "غیرفعال‌سازی", "action_enable": "فعال‌سازی", "action_level_change": "تغییر سطح", "action_sections_change": "تغییر بخش‌ها", "action_activity": "فعالیت مدیر", "invalid": "⚠️ ورودی نامعتبر است.", "entryTitle": "<b>🛡 پنل مدیریت</b>", "entryTip": "بخش موردنظر خود را انتخاب کنید." }}
```

**English:**
```
{{ "denied": "⛔ Access to this section is denied.", "back": "↩️ Back", "home": "🏠 Main Menu", "cancel": "❌ Cancel", "save": "✅ Save", "confirm": "✅ Confirm", "today": "Today", "yesterday": "Yesterday", "upToDate": "Already up to date", "saved": "Saved ✅", "notFound": "Not found.", "prev": "◀️ Previous", "next": "Next ▶️", "menu": "👥 Admins", "title": "<b>👥 Admins</b>", "owners": "Owner", "admins": "Admins", "active": "Active", "mainTip": "Add and manage your admins.", "list": "📋 Admin List", "listTitle": "<b>📋 Admin List</b>", "listTip": "Select an admin for details.", "add": "➕ Add Admin", "addTitle": "<b>➕ Add Admin</b>", "addPrompt": "Send the new admin’s numeric ID or username, or forward a message from them.", "addTip": "The new admin must have started the bot.", "confirmNew": "<b>➕ Confirm New Admin</b>", "choose": "Choose one", "levelTip": "The level can be changed later.", "userMissing": "User not found. They must start the bot first.", "duplicate": "This user is already an admin.", "notificationFailed": "Admin saved; notification delivery failed.", "levels": "🔐 Access Levels", "levelsTitle": "<b>🔐 Access Levels</b>", "owner": "Owner", "full": "Full admin", "limited": "Limited admin", "fullButton": "🛡 Full", "limitedButton": "🎯 Limited", "ownerDescription": "All sections and admin management", "fullDescription": "All sections except Admins", "limitedDescription": "Selected sections only", "ownerTip": "The owner cannot be removed or changed.", "name": "Name", "id": "ID", "username": "Username", "level": "Level", "added": "Added", "lastActive": "Last active", "status": "Status", "disabled": "Disabled", "detailTip": "Disabling is temporary and reversible.", "changeLevel": "🔐 Change Level", "disable": "⏸ Disable", "enable": "▶️ Enable", "remove": "🗑 Remove Admin", "sections": "🎯 Allowed Sections", "limitedPicker": "🎯 Limited Admin Sections", "sectionsTitle": "<b>🎯 Allowed Sections</b>", "sectionsTip": "Tap a section to toggle it.", "noSections": "No sections selected.", "users": "Users", "services": "Services", "support": "Support", "finance": "Finance & Payments", "alerts": "Usage Alerts", "settings": "Bot Settings", "removeTitle": "<b>🗑 Remove Admin</b>", "removePrompt": "Are you sure you want to remove \"{name}\"?", "removeTip": "This cannot be undone.", "removeYes": "✅ Yes, Remove", "log": "📜 Activity Log", "logTitle": "<b>📜 Activity Log</b>", "logTip": "The last 10 activities are shown.", "empty": "No activity yet.", "notify_add": "👋 You have been added as an admin.", "notify_remove": "Your admin access has been removed.", "notify_disable": "Your admin access has been disabled.", "notify_enable": "Your admin access has been enabled.", "notify_level_change": "Your admin access level has changed.", "action_add": "Added admin", "action_remove": "Removed admin", "action_disable": "Disabled", "action_enable": "Enabled", "action_level_change": "Changed level", "action_sections_change": "Changed sections", "action_activity": "Admin activity", "invalid": "⚠️ Invalid input.", "entryTitle": "<b>🛡 Admin Panel</b>", "entryTip": "Select the section you want to open." }}
```

#### trialAlreadyUsed
**File:** `src/lib/bot/messages.ts` (fa line 130, en line 371)
**Used in:** `src/lib/bot/handlers.ts → showTrialIntro()`, `src/lib/bot/handlers.ts → claimTrial()`, `src/lib/bot/handlers.ts → registerBotHandlers()`

**Persian:**
```
⚠️ <b>تست رایگان قبلاً دریافت شده</b>

هر کاربر فقط یک‌بار می‌تواند تست رایگان بگیرد.

💡 اگر از تست راضی بودید، سرویس اصلی را بخرید.
```

**English:**
```
⚠️ You have already used the free trial

Each user can claim the free trial only once.

💡 To continue, use «🛍️ Buy service».
```

#### trialServerUnavailable
**File:** `src/lib/bot/messages.ts` (fa line 132, en line 373)
**Used in:** `src/lib/bot/handlers.ts → showTrialIntro()`, `src/lib/bot/handlers.ts → claimTrial()`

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
**File:** `src/lib/bot/messages.ts` (fa line 133, en line 374)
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
**File:** `src/lib/bot/messages.ts` (fa line 238, en line 476)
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
**File:** `src/lib/bot/messages.ts` (fa line 240, en line 477)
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
**Used in:** `src/lib/bot/admin-ui.ts → BACK_LABEL()`, `src/lib/bot/admin.ts → BACK()`, `src/lib/bot/admin.ts → actionsKb()`, `src/lib/bot/admin.ts → SRV_BACK_TO_LIST()`, `src/lib/bot/admin.ts → paymentsListKb()`, `src/lib/bot/admin.ts → DC_CANCELLED()`, `src/lib/bot/admin.ts → DC_TO_LIST()`, `src/lib/bot/admin.ts → discountStats()`, `src/lib/bot/admin.ts → dcSaved()`, `src/lib/bot/admin.ts → discountRoute()`, `src/lib/bot/admin.ts → route()`, `src/lib/bot/admin.ts → handleAdminText()`, `src/lib/bot/card-payments.ts → unavailable()`, `src/lib/bot/card-payments.ts → methodPicker()`, `src/lib/bot/card-payments.ts → amountScreen()`, `src/lib/bot/card-payments.ts → createPayment()`, `src/lib/bot/card-payments.ts → handleCardPayCallback()`, `src/lib/bot/card-payments.ts → handleCardPayText()`, `src/lib/bot/dashboard.ts → BACK()`, `src/lib/bot/forced.ts → NAV()`, `src/lib/bot/forced.ts → home()`, `src/lib/bot/forced.ts → toggleGlobal()`, `src/lib/bot/forced.ts → channelPage()`, `src/lib/bot/forced.ts → startAdd()`, `src/lib/bot/forced.ts → resolveAndAdd()`, `src/lib/bot/forced.ts → forcedAdminRoute()`, `src/lib/bot/keyboards.ts → serviceKeyboard()`, `src/lib/bot/keyboards.ts → supportKeyboard()`, `src/lib/bot/keyboards.ts → trialBack()`, `src/lib/bot/referrals.ts → navRow()`, `src/lib/bot/referrals.ts → referralList()`, `src/lib/bot/sched-admin.ts → BACK()`, `src/lib/bot/sched-admin.ts → settingsScreen()`, `src/lib/bot/sched-pure.ts → overdueMessage()`, `src/lib/bot/server-settings.ts → serverSettingsCallback()`, `src/lib/bot/server-settings.ts → serverSettingsText()`, `src/lib/bot/support-contact.ts → supportSettingsKeyboard()`, `src/lib/bot/support-contact.ts → supportSavedKeyboard()`, `src/lib/bot/support.ts → supportNav()`, `src/lib/bot/usage.ts → STR()`

```
🏠 منوی اصلی
```
**Used in:** `src/lib/bot/admin-ui.ts → HOME_LABEL()`, `src/lib/bot/admin.ts → HOME()`, `src/lib/bot/admin.ts → userHomeKb()`, `src/lib/bot/card-payments.ts → HOME_ROW()`, `src/lib/bot/commands.ts → publicCommands()`, `src/lib/bot/dashboard.ts → HOME()`, `src/lib/bot/forced.ts → NAV()`, `src/lib/bot/forced.ts → home()`, `src/lib/bot/forced.ts → toggleGlobal()`, `src/lib/bot/forced.ts → channelPage()`, `src/lib/bot/forced.ts → forcedAdminText()`, `src/lib/bot/forced.ts → forcedAdminRoute()`, `src/lib/bot/handlers.ts → membershipPassed()`, `src/lib/bot/keyboards.ts → purchaseSuccessKeyboard()`, `src/lib/bot/keyboards.ts → supportKeyboard()`, `src/lib/bot/keyboards.ts → trialHome()`, `src/lib/bot/referrals.ts → navRow()`, `src/lib/bot/referrals.ts → referralList()`, `src/lib/bot/referrals.ts → handleReferralCallback()`, `src/lib/bot/sched-admin.ts → settingsScreen()`, `src/lib/bot/sched-pure.ts → trialEndMessage()`, `src/lib/bot/sched-pure.ts → overdueMessage()`, `src/lib/bot/support-contact.ts → supportContactKeyboard()`, `src/lib/bot/support-contact.ts → supportUnavailableKeyboard()`, `src/lib/bot/support-contact.ts → supportSettingsKeyboard()`, `src/lib/bot/support.ts → supportNav()`, `src/lib/bot/support.ts → supportSavedKeyboard()`, `src/lib/bot/support.ts → supportReplyKeyboard()`, `src/lib/bot/usage.ts → STR()`

```
{emoji} {label}: {value}
```
**Used in:** `src/lib/bot/admin-ui.ts → row()`, `src/lib/bot/admin.ts → RL()`, `src/lib/bot/card-payments.ts → A()`, `src/lib/bot/dashboard.ts → row()`

```
{fa(v)} تومان
```
**Used in:** `src/lib/bot/admin.ts → money()`, `src/lib/bot/admin.ts → dcValueText()`, `src/lib/bot/admin.ts → dcMinText()`, `src/lib/bot/dashboard.ts → money()`

```
❌ انصراف
```
**Used in:** `src/lib/bot/admin.ts → CANCEL()`, `src/lib/bot/admin.ts → SRV_CANCEL()`, `src/lib/bot/admin.ts → approveConfirm()`, `src/lib/bot/admin.ts → cardRoute()`, `src/lib/bot/admin.ts → DC_CANCEL()`, `src/lib/bot/admin.ts → dcFieldPrompt()`, `src/lib/bot/admin.ts → discountRoute()`, `src/lib/bot/admin.ts → route()`, `src/lib/bot/admin.ts → handleAdminText()`, `src/lib/bot/card-payments.ts → cardInfo()`, `src/lib/bot/card-payments.ts → askReceipt()`, `src/lib/bot/card-payments.ts → handleCardPayCallback()`, `src/lib/bot/card-payments.ts → handleCardPayText()`, `src/lib/bot/forced.ts → CANCEL()`, `src/lib/bot/forced.ts → forcedAdminRoute()`, `src/lib/bot/sched-admin.ts → thresholdInputView()`, `src/lib/bot/server-settings.ts → serverEditView()`, `src/lib/bot/support-contact.ts → supportEditCancelKeyboard()`, `src/lib/bot/support.ts → supportCancel()`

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
**Used in:** `src/lib/bot/admin.ts → countRows()`, `src/lib/bot/admin.ts → txFiltered()`, `src/lib/bot/admin.ts → paymentsListText()`, `src/lib/bot/admin.ts → auditPage()`, `src/lib/bot/admin.ts → route()`, `src/lib/bot/referrals.ts → referralList()`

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
**Used in:** `src/lib/bot/admin.ts → MAIN()`, `src/lib/bot/card-payments.ts → unavailable()`, `src/lib/bot/card-payments.ts → createPayment()`, `src/lib/bot/keyboards.ts → menuActionFromLabel()`, `src/lib/bot/thank-you.ts → thankYouKeyboard()`, `src/lib/bot/usage.ts → STR()`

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
**Used in:** `src/lib/bot/admin.ts → SVC()`, `src/lib/bot/admin.ts → usersHome()`, `src/lib/bot/admin.ts → userDetail()`, `src/lib/bot/admin.ts → userActions()`, `src/lib/bot/admin.ts → servicesHome()`, `src/lib/bot/admin.ts → xOverview()`, `src/lib/bot/admin.ts → cardDetail()`, `src/lib/bot/admin.ts → thankYouHome()`, `src/lib/bot/admin.ts → statusLabel()`, `src/lib/bot/admin.ts → referralsHome()`, `src/lib/bot/admin.ts → referralConfig()`, `src/lib/bot/admin.ts → row()`, `src/lib/bot/admin.ts → route()`, `src/lib/bot/dashboard.ts → servicesScreen()`, `src/lib/bot/forced.ts → status()`, `src/lib/bot/forced.ts → list()`, `src/lib/bot/forced.ts → insertChannel()`, `src/lib/bot/handlers.ts → serviceStatus()`, `src/lib/bot/handlers.ts → home()`, `src/lib/bot/handlers.ts → handleAdmin()`, `src/lib/bot/usage.ts → STR()`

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
**Used in:** `src/lib/bot/admin.ts → PAY()`, `src/lib/bot/admin.ts → PAY_LIST_STATUS()`, `src/lib/bot/admin.ts → ordersHome()`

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
**Used in:** `src/lib/bot/admin.ts → USER_SEARCH()`, `src/lib/bot/admin.ts → WALLET_SEARCH()`, `src/lib/bot/admin.ts → userDetail()`

```
نام کاربری
```
**Used in:** `src/lib/bot/admin.ts → USER_SEARCH()`, `src/lib/bot/admin.ts → WALLET_SEARCH()`, `src/lib/bot/admin.ts → userDetail()`, `src/lib/bot/admin.ts → SRV_STEP_DEF()`, `src/lib/bot/server-settings.ts → serverSettingsView()`

```
@username
```
**Used in:** `src/lib/bot/admin.ts → USER_SEARCH()`, `src/lib/bot/admin.ts → WALLET_SEARCH()`

```
👛 کیف پول کاربر
```
**Used in:** `src/lib/bot/admin.ts → WALLET_SEARCH()`, `src/lib/bot/admin.ts → userWallet()`

```
برای مشاهده پروفایل روی نام کاربر بزنید.
```
**Used in:** `src/lib/bot/admin.ts → usersList()`, `src/lib/bot/admin.ts → route()`, `src/lib/bot/admin.ts → handleAdminText()`

```
👤 پروفایل کاربر
```
**Used in:** `src/lib/bot/admin.ts → userDetail()`, `src/lib/bot/admin.ts → walletReceiptKb()`, `src/lib/bot/admin.ts → txListKb()`, `src/lib/bot/admin.ts → paymentDetail()`, `src/lib/bot/admin.ts → ticketKb()`, `src/lib/bot/card-payments.ts → adminAlertKeyboard()`

```
ندارد
```
**Used in:** `src/lib/bot/admin.ts → userDetail()`, `src/lib/bot/admin.ts → userWallet()`, `src/lib/bot/admin.ts → dcCap()`, `src/lib/bot/dashboard.ts → financeScreen()`

```
وضعیت
```
**Used in:** `src/lib/bot/admin.ts → userDetail()`, `src/lib/bot/admin.ts → userActions()`, `src/lib/bot/admin.ts → serviceDetailText()`, `src/lib/bot/admin.ts → serviceOperationsText()`, `src/lib/bot/admin.ts → transactionsCsv()`, `src/lib/bot/admin.ts → alreadyHandled()`, `src/lib/bot/admin.ts → paymentDetail()`, `src/lib/bot/admin.ts → cardDetail()`, `src/lib/bot/admin.ts → thankYouHome()`, `src/lib/bot/admin.ts → referralConfig()`, `src/lib/bot/admin.ts → route()`, `src/lib/bot/card-payments.ts → handleCardPayPhoto()`, `src/lib/bot/forced.ts → status()`, `src/lib/bot/forced.ts → home()`, `src/lib/bot/forced.ts → insertChannel()`, `src/lib/bot/sched-admin.ts → mainView()`, `src/lib/bot/usage.ts → STR()`

```
👛 کیف پول
```
**Used in:** `src/lib/bot/admin.ts → userDetail()`, `src/lib/bot/card-payments.ts → askReceipt()`, `src/lib/bot/card-payments.ts → handleCardPayCallback()`, `src/lib/bot/card-payments.ts → handleCardPayText()`, `src/lib/bot/card-payments.ts → handleCardPayPhoto()`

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
**Used in:** `src/lib/bot/admin.ts → walletKb()`, `src/lib/bot/admin.ts → route()`, `src/lib/bot/handlers.ts → handlePurchaseCallback()`, `src/lib/bot/handlers.ts → handleRenewalCallback()`

```
➖ کاهش موجودی
```
**Used in:** `src/lib/bot/admin.ts → walletKb()`, `src/lib/bot/admin.ts → route()`

```
موجودی فعلی
```
**Used in:** `src/lib/bot/admin.ts → userWallet()`, `src/lib/bot/admin.ts → handleAdminText()`, `src/lib/bot/card-payments.ts → userApprovedText()`, `src/lib/bot/card-payments.ts → methodPicker()`, `src/lib/bot/card-payments.ts → amountScreen()`

```
خرید
```
**Used in:** `src/lib/bot/admin.ts → TX_SHORT()`, `src/lib/bot/support.ts → TYPES()`

```
تمدید
```
**Used in:** `src/lib/bot/admin.ts → TX_SHORT()`, `src/lib/bot/dashboard.ts → reportScreen()`

```
🧾 جزئیات تراکنش
```
**Used in:** `src/lib/bot/admin.ts → txDetail()`, `src/lib/bot/admin.ts → paymentDetail()`, `src/lib/bot/admin.ts → handleAdminText()`

```
شناسه
```
**Used in:** `src/lib/bot/admin.ts → txDetail()`, `src/lib/bot/admin.ts → serviceDetailText()`, `src/lib/bot/admin.ts → serviceOperationsText()`, `src/lib/bot/admin.ts → serviceUsageText()`, `src/lib/bot/admin.ts → transactionsCsv()`, `src/lib/bot/admin.ts → alreadyHandled()`, `src/lib/bot/admin.ts → paymentDetail()`, `src/lib/bot/admin.ts → approvePayment()`, `src/lib/bot/admin.ts → rejectPayment()`, `src/lib/bot/admin.ts → cardRoute()`, `src/lib/bot/admin.ts → orderDetailText()`, `src/lib/bot/admin.ts → route()`, `src/lib/bot/admin.ts → handleAdminText()`, `src/lib/bot/card-payments.ts → adminAlertCaption()`, `src/lib/bot/card-payments.ts → userApprovedText()`, `src/lib/bot/card-payments.ts → userRejectedText()`

```
کاربر
```
**Used in:** `src/lib/bot/admin.ts → txDetail()`, `src/lib/bot/admin.ts → serviceDetailText()`, `src/lib/bot/admin.ts → serviceOperationsText()`, `src/lib/bot/admin.ts → paymentDetail()`, `src/lib/bot/admin.ts → approveConfirm()`, `src/lib/bot/admin.ts → approvePayment()`, `src/lib/bot/admin.ts → cardRoute()`, `src/lib/bot/admin.ts → cardText()`, `src/lib/bot/admin.ts → orderDetailText()`, `src/lib/bot/admin.ts → notifyAdminsNewTicket()`, `src/lib/bot/admin.ts → route()`, `src/lib/bot/admin.ts → handleAdminText()`, `src/lib/bot/card-payments.ts → adminAlertCaption()`

```
تاریخ
```
**Used in:** `src/lib/bot/admin.ts → txDetail()`, `src/lib/bot/admin.ts → transactionsCsv()`

```
مبلغ
```
**Used in:** `src/lib/bot/admin.ts → txDetail()`, `src/lib/bot/admin.ts → paymentDetail()`, `src/lib/bot/admin.ts → approveConfirm()`, `src/lib/bot/admin.ts → approvePayment()`, `src/lib/bot/admin.ts → cardRoute()`, `src/lib/bot/admin.ts → cardText()`, `src/lib/bot/admin.ts → orderDetailText()`, `src/lib/bot/admin.ts → route()`, `src/lib/bot/admin.ts → handleAdminText()`, `src/lib/bot/card-payments.ts → adminAlertCaption()`, `src/lib/bot/card-payments.ts → userApprovedText()`, `src/lib/bot/card-payments.ts → cardInfo()`, `src/lib/bot/card-payments.ts → askReceipt()`, `src/lib/bot/card-payments.ts → handleCardPayPhoto()`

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
**Used in:** `src/lib/bot/admin.ts → servicesHome()`, `src/lib/bot/admin.ts → payConfig()`, `src/lib/bot/admin.ts → dcStatus()`, `src/lib/bot/admin.ts → DC_FILTER()`, `src/lib/bot/admin.ts → discountList()`, `src/lib/bot/dashboard.ts → healthScreen()`, `src/lib/bot/dashboard.ts → servicesScreen()`, `src/lib/bot/sched-admin.ts → STATUS_LABEL()`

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
**Used in:** `src/lib/bot/admin.ts → serversList()`, `src/lib/bot/admin.ts → xOverview()`, `src/lib/bot/admin.ts → cardDetail()`, `src/lib/bot/admin.ts → thankYouHome()`, `src/lib/bot/admin.ts → statusLabel()`, `src/lib/bot/admin.ts → referralsHome()`, `src/lib/bot/admin.ts → referralConfig()`, `src/lib/bot/admin.ts → row()`, `src/lib/bot/forced.ts → status()`, `src/lib/bot/forced.ts → home()`, `src/lib/bot/forced.ts → list()`, `src/lib/bot/handlers.ts → handleAdmin()`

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
↩️ بازگشت وجه
```
**Used in:** `src/lib/bot/admin.ts → financeKb()`, `src/lib/bot/admin.ts → route()`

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
شارژ کیف‌پول
```
**Used in:** `src/lib/bot/admin.ts → revenueReportText()`, `src/lib/bot/admin.ts → paymentDetail()`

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
**Used in:** `src/lib/bot/admin.ts → renewalNoticeKb()`, `src/lib/bot/keyboards.ts → reviewKeyboard()`, `src/lib/bot/support-contact.ts → supportContactKeyboard()`

```
ردشده
```
**Used in:** `src/lib/bot/admin.ts → PAY_LIST_STATUS()`, `src/lib/bot/admin.ts → paymentsListText()`

```
در انتظار رسید
```
**Used in:** `src/lib/bot/admin.ts → PAY_LIST_STATUS()`, `src/lib/bot/card-payments.ts → STATUS_FA()`

```
مبلغ نمی‌خواند
```
**Used in:** `src/lib/bot/admin.ts → REJECT_REASONS()`, `src/lib/bot/admin.ts → cardRoute()`

```
رسید تکراری
```
**Used in:** `src/lib/bot/admin.ts → REJECT_REASONS()`, `src/lib/bot/admin.ts → cardRoute()`

```
تأیید شده
```
**Used in:** `src/lib/bot/admin.ts → alreadyHandled()`, `src/lib/bot/card-payments.ts → STATUS_FA()`

```
رد شده
```
**Used in:** `src/lib/bot/admin.ts → alreadyHandled()`, `src/lib/bot/card-payments.ts → STATUS_FA()`

```
⚠️ پرداخت پیدا نشد
```
**Used in:** `src/lib/bot/admin.ts → paymentDetail()`, `src/lib/bot/admin.ts → approveConfirm()`

```
این پرداخت وجود ندارد.
```
**Used in:** `src/lib/bot/admin.ts → paymentDetail()`, `src/lib/bot/admin.ts → approveConfirm()`

```
آیدی
```
**Used in:** `src/lib/bot/admin.ts → paymentDetail()`, `src/lib/bot/admin.ts → handleAdminText()`

```
کارت‌به‌کارت
```
**Used in:** `src/lib/bot/admin.ts → paymentDetail()`, `src/lib/bot/admin.ts → payConfig()`

```
دلیل
```
**Used in:** `src/lib/bot/admin.ts → paymentDetail()`, `src/lib/bot/admin.ts → rejectPayment()`, `src/lib/bot/admin.ts → cardRoute()`, `src/lib/bot/admin.ts → cardText()`, `src/lib/bot/card-payments.ts → userRejectedText()`

```
زمان
```
**Used in:** `src/lib/bot/admin.ts → paymentDetail()`, `src/lib/bot/admin.ts → approvePayment()`, `src/lib/bot/admin.ts → route()`

```
❌ رد
```
**Used in:** `src/lib/bot/admin.ts → paymentDetail()`, `src/lib/bot/card-payments.ts → adminAlertKeyboard()`

```
✅ بله، تأیید می‌کنم
```
**Used in:** `src/lib/bot/admin.ts → approveConfirm()`, `src/lib/bot/admin.ts → cardRoute()`, `src/lib/bot/admin.ts → cardText()`

```
موجودی قبل
```
**Used in:** `src/lib/bot/admin.ts → approvePayment()`, `src/lib/bot/admin.ts → route()`

```
موجودی بعد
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
➕ افزودن کارت
```
**Used in:** `src/lib/bot/admin.ts → payConfig()`, `src/lib/bot/admin.ts → cardsList()`, `src/lib/bot/admin.ts → cardRoute()`

```
📈 حداکثر شارژ
```
**Used in:** `src/lib/bot/admin.ts → payConfig()`, `src/lib/bot/admin.ts → cardRoute()`

```
💳 کارت‌ها
```
**Used in:** `src/lib/bot/admin.ts → cardsList()`, `src/lib/bot/admin.ts → cardRoute()`

```
شماره کارت
```
**Used in:** `src/lib/bot/admin.ts → cardDetail()`, `src/lib/bot/admin.ts → cardConfirmText()`, `src/lib/bot/card-payments.ts → cardInfo()`

```
صاحب کارت
```
**Used in:** `src/lib/bot/admin.ts → cardDetail()`, `src/lib/bot/admin.ts → cardConfirmText()`

```
⚪ غیرفعال کردن
```
**Used in:** `src/lib/bot/admin.ts → cardDetail()`, `src/lib/bot/admin.ts → trialHome()`, `src/lib/bot/admin.ts → discountDetailKb()`, `src/lib/bot/admin.ts → thankYouHome()`, `src/lib/bot/admin.ts → referralConfig()`, `src/lib/bot/forced.ts → home()`, `src/lib/bot/forced.ts → channelPage()`, `src/lib/bot/server-settings.ts → serverSettingsView()`, `src/lib/bot/support-contact.ts → supportSettingsKeyboard()`

```
🟢 فعال کردن
```
**Used in:** `src/lib/bot/admin.ts → cardDetail()`, `src/lib/bot/admin.ts → trialHome()`, `src/lib/bot/admin.ts → discountDetailKb()`, `src/lib/bot/admin.ts → thankYouHome()`, `src/lib/bot/admin.ts → referralConfig()`, `src/lib/bot/forced.ts → home()`, `src/lib/bot/forced.ts → channelPage()`, `src/lib/bot/server-settings.ts → serverSettingsView()`, `src/lib/bot/support-contact.ts → supportSettingsKeyboard()`

```
بانک
```
**Used in:** `src/lib/bot/admin.ts → cardConfirmText()`, `src/lib/bot/card-payments.ts → cardInfo()`

```
پرداخت
```
**Used in:** `src/lib/bot/admin.ts → cardRoute()`, `src/lib/bot/admin.ts → orderDetailText()`, `src/lib/bot/support.ts → TYPES()`

```
⚠️ تأیید رد پرداخت
```
**Used in:** `src/lib/bot/admin.ts → cardRoute()`, `src/lib/bot/admin.ts → cardText()`

```
لطفاً جزئیات را بررسی و تأیید کنید. این دلیل برای کاربر ارسال می‌شود.
```
**Used in:** `src/lib/bot/admin.ts → cardRoute()`, `src/lib/bot/admin.ts → cardText()`

```
هر وقت می‌توانید دوباره فعالش کنید.
```
**Used in:** `src/lib/bot/admin.ts → cardRoute()`, `src/lib/bot/admin.ts → route()`, `src/lib/bot/forced.ts → forcedAdminRoute()`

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
**Used in:** `src/lib/bot/admin.ts → cardRoute()`, `src/lib/bot/admin.ts → handleAdminText()`, `src/lib/bot/card-payments.ts → handleCardPayText()`

```
✅ ذخیره
```
**Used in:** `src/lib/bot/admin.ts → cardRoute()`, `src/lib/bot/admin.ts → cardText()`

```
⚠️ متن بیش از حد طولانی است
```
**Used in:** `src/lib/bot/admin.ts → cardText()`, `src/lib/bot/admin.ts → handleAdminPhoto()`, `src/lib/bot/admin.ts → handleAdminText()`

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
حداقل سفارش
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
⚠️ مبلغ نامعتبر
```
**Used in:** `src/lib/bot/admin.ts → refAmountPrompt()`, `src/lib/bot/card-payments.ts → createPayment()`, `src/lib/bot/card-payments.ts → handleCardPayText()`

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
مهلت ورود اطلاعات به پایان رسید.
```
**Used in:** `src/lib/bot/admin.ts → handleAdminText()`, `src/lib/bot/card-payments.ts → handleCardPayText()`

```
<b>{title}</b>
```
**Used in:** `src/lib/bot/card-payments.ts → T()`, `src/lib/bot/server-settings.ts → markTitleStr()`

```
در انتظار تأیید
```
**Used in:** `src/lib/bot/card-payments.ts → STATUS_FA()`, `src/lib/bot/card-payments.ts → handleCardPayPhoto()`

```
کد پیگیری
```
**Used in:** `src/lib/bot/card-payments.ts → adminAlertCaption()`, `src/lib/bot/card-payments.ts → cardInfo()`, `src/lib/bot/card-payments.ts → expiredView()`, `src/lib/bot/card-payments.ts → askReceipt()`, `src/lib/bot/card-payments.ts → handleCardPayPhoto()`

```
🛍️ خرید سرویس
```
**Used in:** `src/lib/bot/card-payments.ts → userApprovedKb()`, `src/lib/bot/keyboards.ts → menuActionFromLabel()`

```
📦 سرویس‌های من
```
**Used in:** `src/lib/bot/card-payments.ts → userApprovedKb()`, `src/lib/bot/commands.ts → publicCommands()`, `src/lib/bot/keyboards.ts → purchaseSuccessKeyboard()`, `src/lib/bot/keyboards.ts → trialSuccessKeyboard()`, `src/lib/bot/keyboards.ts → trialAlreadyUsedKeyboard()`

```
🎫 پشتیبانی
```
**Used in:** `src/lib/bot/card-payments.ts → userRejectedKb()`, `src/lib/bot/keyboards.ts → menuActionFromLabel()`

```
✏️ مبلغ دلخواه
```
**Used in:** `src/lib/bot/card-payments.ts → amountScreen()`, `src/lib/bot/card-payments.ts → handleCardPayCallback()`

```
مبلغ باید بین {cpMoney(s.minAmount)} تا {cpMoney(s.maxAmount)} باشد.
```
**Used in:** `src/lib/bot/card-payments.ts → createPayment()`, `src/lib/bot/card-payments.ts → handleCardPayText()`

```
💡 فقط عدد بفرستید.
```
**Used in:** `src/lib/bot/card-payments.ts → createPayment()`, `src/lib/bot/card-payments.ts → handleCardPayCallback()`, `src/lib/bot/card-payments.ts → handleCardPayText()`

```
📤 ارسال رسید
```
**Used in:** `src/lib/bot/card-payments.ts → cardInfo()`, `src/lib/bot/card-payments.ts → askReceipt()`

```
cpay:x:{p.id}
```
**Used in:** `src/lib/bot/card-payments.ts → cardInfo()`, `src/lib/bot/card-payments.ts → askReceipt()`

```
🛒 خرید سرویس
```
**Used in:** `src/lib/bot/commands.ts → publicCommands()`, `src/lib/bot/sched-pure.ts → trialEndMessage()`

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
📈 گزارش‌ها
```
**Used in:** `src/lib/bot/dashboard.ts → dashboardScreen()`, `src/lib/bot/dashboard.ts → REPORTS_MENU()`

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
{server.location} {server.flag}
```
**Used in:** `src/lib/bot/handlers.ts → handleCustomVolumeText()`, `src/lib/bot/handlers.ts → showTrialIntro()`, `src/lib/bot/handlers.ts → handlePurchaseCallback()`

```
➕ Add funds
```
**Used in:** `src/lib/bot/handlers.ts → handlePurchaseCallback()`, `src/lib/bot/handlers.ts → handleRenewalCallback()`, `src/lib/bot/keyboards.ts → walletKeyboard()`

```
🏠 Main menu
```
**Used in:** `src/lib/bot/handlers.ts → membershipPassed()`, `src/lib/bot/keyboards.ts → purchaseSuccessKeyboard()`, `src/lib/bot/keyboards.ts → supportKeyboard()`, `src/lib/bot/keyboards.ts → trialHome()`, `src/lib/bot/referrals.ts → handleReferralCallback()`, `src/lib/bot/support-contact.ts → supportContactKeyboard()`, `src/lib/bot/support-contact.ts → supportUnavailableKeyboard()`, `src/lib/bot/support.ts → supportNav()`, `src/lib/bot/support.ts → supportSavedKeyboard()`, `src/lib/bot/support.ts → supportReplyKeyboard()`

```
🔙 Back
```
**Used in:** `src/lib/bot/keyboards.ts → reviewKeyboard()`, `src/lib/bot/support-contact.ts → supportContactKeyboard()`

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
**Used in:** `src/lib/bot/keyboards.ts → purchaseSuccessKeyboard()`, `src/lib/bot/keyboards.ts → trialSuccessKeyboard()`, `src/lib/bot/keyboards.ts → trialAlreadyUsedKeyboard()`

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
📋 دعوت‌های من
```
**Used in:** `src/lib/bot/referrals.ts → referralScreen()`, `src/lib/bot/referrals.ts → referralList()`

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

- `bot.command("start")` — src/lib/bot/handlers.ts:1732
- `bot.command("admin")` — src/lib/bot/handlers.ts:1760
- `bot.command(Object.keys(COMMAND_ACTIONS))` — src/lib/bot/handlers.ts:1784
- `bot.command("id")` — src/lib/bot/handlers.ts:1812
- `bot.command("language")` — src/lib/bot/handlers.ts:1822
- `bot.on("message:photo")` — src/lib/bot/handlers.ts:1830
- `bot.on(["message:document", "message:video", "message:sticker", "message:voice", "message:animation"])` — src/lib/bot/handlers.ts:1858
- `bot.on("message:text")` — src/lib/bot/handlers.ts:1868
- `bot.on("callback_query:data")` — src/lib/bot/handlers.ts:2013

Chat states (text input steps) recognised in `bot.on("message:text")` and `handleAdminText()`:

- `/^admin:srvw:(10|[1-9]):(\d+):(.*)$/`
- `/^admin:cardbank:(\d{16}):(.+)$/`
- `/^admin:cardconf:(\d{16}):([^:]+):([^:]+)$/`
- `/^admin:payrsn:([0-9a-f-]{36})$/i`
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

Second pass: 506 message-sending calls (`ctx.reply`, `editMessageText`, `sendMessage`, `sendPhoto`, `show`, `edit`, `answerCallbackQuery`, …) were found. Every literal they send is either a messages.ts key (Section 3) or a literal inside the enclosing function (Section 4). messages.ts keys: 99. Buttons: 676. Functions with inline text: 534.

<details><summary>All message-sending call sites</summary>

```
src/lib/bot/admin-management.ts:20 sendMessage() in mutate()
src/lib/bot/admin-management.ts:20 reply() in mutate()
src/lib/bot/admin-management.ts:43 answerCallbackQuery() in handleAdminsCallback()
src/lib/bot/admin-management.ts:46 answerCallbackQuery() in handleAdminsCallback()
src/lib/bot/admin-management.ts:46 answerCallbackQuery() in handleAdminsCallback()
src/lib/bot/admin-management.ts:48 answerCallbackQuery() in handleAdminsCallback()
src/lib/bot/admin-management.ts:49 sendMessage() in handleAdminsCallback()
src/lib/bot/admin-management.ts:49 reply() in handleAdminsCallback()
src/lib/bot/admin-management.ts:50 answerCallbackQuery() in handleAdminsCallback()
src/lib/bot/admin-management.ts:51 answerCallbackQuery() in handleAdminsCallback()
src/lib/bot/admin-management.ts:52 answerCallbackQuery() in handleAdminsCallback()
src/lib/bot/admin-management.ts:57 reply() in handleAdminsInput()
src/lib/bot/admin-management.ts:57 reply() in handleAdminsInput()
src/lib/bot/admin-management.ts:57 reply() in handleAdminsInput()
src/lib/bot/admin-management.ts:57 reply() in handleAdminsInput()
src/lib/bot/admin-permissions.ts:88 answerCallbackQuery() in requireAdmin()
src/lib/bot/admin-permissions.ts:89 reply() in requireAdmin()
src/lib/bot/admin-ui.ts:40 editMessageText() in editAdmin()
src/lib/bot/admin-ui.ts:40 answerCallbackQuery() in editAdmin()
src/lib/bot/admin-ui.ts:41 reply() in editAdmin()
src/lib/bot/admin.ts:222 reply() in say()
src/lib/bot/admin.ts:238 editMessageText() in edit()
src/lib/bot/admin.ts:247 sendMessage() in notify()
src/lib/bot/admin.ts:441 edit() in backToConsole()
src/lib/bot/admin.ts:453 edit() in usersHome()
src/lib/bot/admin.ts:476 edit() in usersList()
src/lib/bot/admin.ts:482 edit() in userDetail()
src/lib/bot/admin.ts:489 edit() in userDetail()
src/lib/bot/admin.ts:506 edit() in userActions()
src/lib/bot/admin.ts:507 edit() in userActions()
src/lib/bot/admin.ts:514 edit() in userServices()
src/lib/bot/admin.ts:520 edit() in userServices()
src/lib/bot/admin.ts:536 edit() in userWallet()
src/lib/bot/admin.ts:543 edit() in userWallet()
src/lib/bot/admin.ts:581 edit() in txList()
src/lib/bot/admin.ts:588 edit() in txDetail()
src/lib/bot/admin.ts:596 edit() in txDetail()
src/lib/bot/admin.ts:604 edit() in userReferrals()
src/lib/bot/admin.ts:611 edit() in userReferrals()
src/lib/bot/admin.ts:622 edit() in servicesHome()
src/lib/bot/admin.ts:665 edit() in servicesList()
src/lib/bot/admin.ts:680 edit() in serviceDetail()
src/lib/bot/admin.ts:682 edit() in serviceDetail()
src/lib/bot/admin.ts:744 edit() in serversHome()
src/lib/bot/admin.ts:757 edit() in serversList()
src/lib/bot/admin.ts:800 edit() in serverDetail()
src/lib/bot/admin.ts:807 edit() in serverDetail()
src/lib/bot/admin.ts:816 edit() in serverSettings()
src/lib/bot/admin.ts:831 edit() in xOverview()
src/lib/bot/admin.ts:832 edit() in xOverview()
src/lib/bot/admin.ts:838 edit() in xOverview()
src/lib/bot/admin.ts:842 edit() in xOverview()
src/lib/bot/admin.ts:846 edit() in xOverview()
src/lib/bot/admin.ts:852 edit() in xOverview()
src/lib/bot/admin.ts:1051 edit() in srvWizardRoute()
src/lib/bot/admin.ts:1057 edit() in srvWizardRoute()
src/lib/bot/admin.ts:1062 edit() in srvWizardRoute()
src/lib/bot/admin.ts:1074 edit() in srvWizardRoute()
src/lib/bot/admin.ts:1135 edit() in financeHome()
src/lib/bot/admin.ts:1169 edit() in pendingList()
src/lib/bot/admin.ts:1202 edit() in txHome()
src/lib/bot/admin.ts:1224 edit() in txFiltered()
src/lib/bot/admin.ts:1225 edit() in txFiltered()
src/lib/bot/admin.ts:1255 edit() in exportTransactions()
src/lib/bot/admin.ts:1284 edit() in revenueReport()
src/lib/bot/admin.ts:1298 edit() in revenueReport()
src/lib/bot/admin.ts:1302 edit() in revenueReport()
src/lib/bot/admin.ts:1350 edit() in paymentsList()
src/lib/bot/admin.ts:1364 edit() in alreadyHandled()
src/lib/bot/admin.ts:1369 editMessageCaption() in editAlerts()
src/lib/bot/admin.ts:1375 edit() in paymentDetail()
src/lib/bot/admin.ts:1390 edit() in paymentDetail()
src/lib/bot/admin.ts:1398 edit() in approveConfirm()
src/lib/bot/admin.ts:1401 edit() in approveConfirm()
src/lib/bot/admin.ts:1409 edit() in approvePayment()
src/lib/bot/admin.ts:1414 sendMessage() in approvePayment()
src/lib/bot/admin.ts:1421 edit() in approvePayment()
src/lib/bot/admin.ts:1428 edit() in rejectPayment()
src/lib/bot/admin.ts:1432 sendMessage() in rejectPayment()
src/lib/bot/admin.ts:1437 edit() in rejectPayment()
src/lib/bot/admin.ts:1445 edit() in payConfig()
src/lib/bot/admin.ts:1454 edit() in cardsList()
src/lib/bot/admin.ts:1459 edit() in cardDetail()
src/lib/bot/admin.ts:1476 replyWithPhoto() in cardRoute()
src/lib/bot/admin.ts:1484 edit() in cardRoute()
src/lib/bot/admin.ts:1486 edit() in cardRoute()
src/lib/bot/admin.ts:1495 edit() in cardRoute()
src/lib/bot/admin.ts:1498 edit() in cardRoute()
src/lib/bot/admin.ts:1522 edit() in cardRoute()
src/lib/bot/admin.ts:1542 edit() in cardRoute()
src/lib/bot/admin.ts:1563 edit() in cardRoute()
src/lib/bot/admin.ts:1564 edit() in cardRoute()
src/lib/bot/admin.ts:1567 edit() in cardRoute()
src/lib/bot/admin.ts:1573 edit() in cardRoute()
src/lib/bot/admin.ts:1576 edit() in cardRoute()
src/lib/bot/admin.ts:1583 edit() in cardRoute()
src/lib/bot/admin.ts:1587 edit() in cardRoute()
src/lib/bot/admin.ts:1668 edit() in ordersHome()
src/lib/bot/admin.ts:1686 edit() in ordersList()
src/lib/bot/admin.ts:1697 edit() in orderDetail()
src/lib/bot/admin.ts:1699 edit() in orderDetail()
src/lib/bot/admin.ts:1747 edit() in supportHome()
src/lib/bot/admin.ts:1761 edit() in ticketsList()
src/lib/bot/admin.ts:1766 edit() in ticketsList()
src/lib/bot/admin.ts:1785 edit() in ticketDetail()
src/lib/bot/admin.ts:1790 edit() in ticketDetail()
src/lib/bot/admin.ts:1809 sendMessage() in notifyAdminsNewTicket()
src/lib/bot/admin.ts:1821 edit() in handleTicketUserCallback()
src/lib/bot/admin.ts:1829 edit() in handleTicketUserCallback()
src/lib/bot/admin.ts:1831 edit() in handleTicketUserCallback()
src/lib/bot/admin.ts:1838 edit() in handleTicketUserCallback()
src/lib/bot/admin.ts:1842 edit() in handleTicketUserCallback()
src/lib/bot/admin.ts:1872 edit() in trialHome()
src/lib/bot/admin.ts:1877 edit() in trialServerPick()
src/lib/bot/admin.ts:1878 edit() in trialServerPick()
src/lib/bot/admin.ts:2084 editMessageText() in dcShow()
src/lib/bot/admin.ts:2157 edit() in discountHome()
src/lib/bot/admin.ts:2176 edit() in discountList()
src/lib/bot/admin.ts:2200 edit() in discountDetail()
src/lib/bot/admin.ts:2201 edit() in discountDetail()
src/lib/bot/admin.ts:2207 edit() in discountStats()
src/lib/bot/admin.ts:2276 edit() in no()
src/lib/bot/admin.ts:2281 edit() in gone()
src/lib/bot/admin.ts:2286 edit() in onStep()
src/lib/bot/admin.ts:2287 edit() in onStep()
src/lib/bot/admin.ts:2301 edit() in discountRoute()
src/lib/bot/admin.ts:2305 edit() in discountRoute()
src/lib/bot/admin.ts:2330 edit() in discountRoute()
src/lib/bot/admin.ts:2337 edit() in discountRoute()
src/lib/bot/admin.ts:2344 edit() in discountRoute()
src/lib/bot/admin.ts:2354 edit() in discountRoute()
src/lib/bot/admin.ts:2360 edit() in discountRoute()
src/lib/bot/admin.ts:2367 edit() in discountRoute()
src/lib/bot/admin.ts:2374 edit() in discountRoute()
src/lib/bot/admin.ts:2375 edit() in discountRoute()
src/lib/bot/admin.ts:2382 edit() in discountRoute()
src/lib/bot/admin.ts:2383 edit() in discountRoute()
src/lib/bot/admin.ts:2385 edit() in discountRoute()
src/lib/bot/admin.ts:2394 edit() in discountRoute()
src/lib/bot/admin.ts:2397 edit() in discountRoute()
src/lib/bot/admin.ts:2403 edit() in discountRoute()
src/lib/bot/admin.ts:2405 edit() in discountRoute()
src/lib/bot/admin.ts:2412 edit() in discountRoute()
src/lib/bot/admin.ts:2418 edit() in discountRoute()
src/lib/bot/admin.ts:2424 edit() in discountRoute()
src/lib/bot/admin.ts:2427 edit() in discountRoute()
src/lib/bot/admin.ts:2433 edit() in discountRoute()
src/lib/bot/admin.ts:2434 edit() in discountRoute()
src/lib/bot/admin.ts:2443 edit() in discountRoute()
src/lib/bot/admin.ts:2508 edit() in thankYouHome()
src/lib/bot/admin.ts:2554 edit() in growthHome()
src/lib/bot/admin.ts:2566 edit() in commsHome()
src/lib/bot/admin.ts:2574 edit() in broadcastHome()
src/lib/bot/admin.ts:2595 edit() in referralsHome()
src/lib/bot/admin.ts:2606 edit() in referralConfig()
src/lib/bot/admin.ts:2622 edit() in securityHome()
src/lib/bot/admin.ts:2637 edit() in securityCheck()
src/lib/bot/admin.ts:2649 edit() in auditPage()
src/lib/bot/admin.ts:2667 edit() in handleAdminPanelCallback()
src/lib/bot/admin.ts:2668 edit() in handleAdminPanelCallback()
src/lib/bot/admin.ts:2681 edit() in ask()
src/lib/bot/admin.ts:2683 edit() in ask()
src/lib/bot/admin.ts:2703 edit() in route()
src/lib/bot/admin.ts:2710 edit() in route()
src/lib/bot/admin.ts:2717 edit() in route()
src/lib/bot/admin.ts:2723 edit() in route()
src/lib/bot/admin.ts:2731 edit() in route()
src/lib/bot/admin.ts:2735 edit() in route()
src/lib/bot/admin.ts:2756 edit() in route()
src/lib/bot/admin.ts:2763 edit() in route()
src/lib/bot/admin.ts:2767 edit() in route()
src/lib/bot/admin.ts:2772 edit() in route()
src/lib/bot/admin.ts:2778 edit() in route()
src/lib/bot/admin.ts:2780 edit() in route()
src/lib/bot/admin.ts:2783 edit() in route()
src/lib/bot/admin.ts:2785 edit() in route()
src/lib/bot/admin.ts:2791 edit() in route()
src/lib/bot/admin.ts:2793 edit() in route()
src/lib/bot/admin.ts:2804 edit() in route()
src/lib/bot/admin.ts:2810 edit() in route()
src/lib/bot/admin.ts:2823 edit() in route()
src/lib/bot/admin.ts:2824 edit() in route()
src/lib/bot/admin.ts:2825 edit() in route()
src/lib/bot/admin.ts:2832 edit() in route()
src/lib/bot/admin.ts:2852 edit() in route()
src/lib/bot/admin.ts:2859 edit() in route()
src/lib/bot/admin.ts:2861 edit() in route()
src/lib/bot/admin.ts:2867 edit() in route()
src/lib/bot/admin.ts:2868 edit() in route()
src/lib/bot/admin.ts:2869 edit() in route()
src/lib/bot/admin.ts:2873 edit() in route()
src/lib/bot/admin.ts:2885 edit() in route()
src/lib/bot/admin.ts:2887 edit() in route()
src/lib/bot/admin.ts:2890 edit() in route()
src/lib/bot/admin.ts:2897 edit() in route()
src/lib/bot/admin.ts:2904 edit() in route()
src/lib/bot/admin.ts:2905 edit() in route()
src/lib/bot/admin.ts:2912 edit() in route()
src/lib/bot/admin.ts:2913 edit() in route()
src/lib/bot/admin.ts:2921 edit() in route()
src/lib/bot/admin.ts:2922 edit() in fail()
src/lib/bot/admin.ts:2925 edit() in route()
src/lib/bot/admin.ts:2937 edit() in route()
src/lib/bot/admin.ts:2945 edit() in route()
src/lib/bot/admin.ts:2946 edit() in route()
src/lib/bot/admin.ts:2948 edit() in route()
src/lib/bot/admin.ts:2955 edit() in route()
src/lib/bot/admin.ts:2956 edit() in route()
src/lib/bot/admin.ts:2961 edit() in route()
src/lib/bot/admin.ts:2967 edit() in route()
src/lib/bot/admin.ts:2973 edit() in route()
src/lib/bot/admin.ts:2984 edit() in route()
src/lib/bot/admin.ts:2988 edit() in route()
src/lib/bot/admin.ts:2995 edit() in route()
src/lib/bot/admin.ts:3010 edit() in route()
src/lib/bot/admin.ts:3020 edit() in route()
src/lib/bot/admin.ts:3029 edit() in route()
src/lib/bot/admin.ts:3030 edit() in route()
src/lib/bot/admin.ts:3038 edit() in route()
src/lib/bot/admin.ts:3039 edit() in route()
src/lib/bot/admin.ts:3042 edit() in route()
src/lib/bot/admin.ts:3044 edit() in route()
src/lib/bot/admin.ts:3052 edit() in route()
src/lib/bot/admin.ts:3056 edit() in route()
src/lib/bot/admin.ts:3069 edit() in route()
src/lib/bot/admin.ts:3084 edit() in route()
src/lib/bot/admin.ts:3087 edit() in route()
src/lib/bot/admin.ts:3096 edit() in route()
src/lib/bot/admin.ts:3099 edit() in route()
src/lib/bot/admin.ts:3103 sendMessage() in route()
src/lib/bot/admin.ts:3104 sendPhoto() in route()
src/lib/bot/admin.ts:3106 edit() in route()
src/lib/bot/admin.ts:3108 edit() in route()
src/lib/bot/admin.ts:3120 edit() in route()
src/lib/bot/admin.ts:3123 edit() in route()
src/lib/bot/admin.ts:3127 edit() in route()
src/lib/bot/admin.ts:3133 edit() in route()
src/lib/bot/admin.ts:3138 answerCallbackQuery() in route()
src/lib/bot/admin.ts:3144 edit() in route()
src/lib/bot/admin.ts:3162 edit() in route()
src/lib/bot/admin.ts:3169 edit() in route()
src/lib/bot/admin.ts:3170 edit() in route()
src/lib/bot/admin.ts:3176 edit() in route()
src/lib/bot/admin.ts:3183 edit() in route()
src/lib/bot/admin.ts:3190 edit() in route()
src/lib/bot/admin.ts:3204 edit() in route()
src/lib/bot/admin.ts:3206 edit() in route()
src/lib/bot/admin.ts:3211 edit() in route()
src/lib/bot/admin.ts:3213 edit() in route()
src/lib/bot/admin.ts:3219 edit() in route()
src/lib/bot/admin.ts:3221 edit() in route()
src/lib/bot/admin.ts:3223 edit() in route()
src/lib/bot/admin.ts:3230 edit() in route()
src/lib/bot/admin.ts:3232 edit() in route()
src/lib/bot/admin.ts:3234 edit() in route()
src/lib/bot/admin.ts:3240 edit() in route()
src/lib/bot/admin.ts:3243 edit() in route()
src/lib/bot/admin.ts:3251 edit() in route()
src/lib/bot/admin.ts:3255 edit() in route()
src/lib/bot/admin.ts:3258 edit() in route()
src/lib/bot/admin.ts:3260 edit() in route()
src/lib/bot/admin.ts:3286 edit() in route()
src/lib/bot/admin.ts:3316 edit() in route()
src/lib/bot/admin.ts:3327 edit() in route()
src/lib/bot/admin.ts:3337 edit() in route()
src/lib/bot/admin.ts:3354 edit() in route()
src/lib/bot/admin.ts:3363 edit() in route()
src/lib/bot/admin.ts:3367 edit() in progress()
src/lib/bot/admin.ts:3372 sendMessage() in route()
src/lib/bot/admin.ts:3377 edit() in route()
src/lib/bot/admin.ts:3384 edit() in route()
src/lib/bot/admin.ts:3385 answerCallbackQuery() in route()
src/lib/bot/admin.ts:3391 edit() in route()
src/lib/bot/admin.ts:3403 edit() in route()
src/lib/bot/admin.ts:3429 edit() in route()
src/lib/bot/admin.ts:3443 edit() in route()
src/lib/bot/admin.ts:3469 editMessageText() in handleAdminText()
src/lib/bot/callback-ack.ts:49 answerCallbackQuery() in ackAfterPermission()
src/lib/bot/callback-ack.ts:50 answerCallbackQuery() in ackAfterPermission()
src/lib/bot/card-payments.ts:166 editMessageText() in view()
src/lib/bot/card-payments.ts:170 reply() in view()
src/lib/bot/card-payments.ts:314 reply() in handleCardPayText()
src/lib/bot/card-payments.ts:321 reply() in handleCardPayText()
src/lib/bot/card-payments.ts:331 reply() in handleCardPayText()
src/lib/bot/card-payments.ts:332 reply() in handleCardPayText()
src/lib/bot/card-payments.ts:345 reply() in handleCardPayPhoto()
src/lib/bot/card-payments.ts:351 reply() in handleCardPayPhoto()
src/lib/bot/card-payments.ts:360 sendPhoto() in handleCardPayPhoto()
src/lib/bot/dashboard.ts:582 editMessageText() in edit()
src/lib/bot/dashboard.ts:582 answerCallbackQuery() in edit()
src/lib/bot/dashboard.ts:584 answerCallbackQuery() in edit()
src/lib/bot/dashboard.ts:588 reply() in edit()
src/lib/bot/dashboard.ts:595 edit() in guarded()
src/lib/bot/dashboard.ts:606 edit() in dashboardCallback()
src/lib/bot/dashboard.ts:607 answerCallbackQuery() in dashboardCallback()
src/lib/bot/dashboard.ts:609 edit() in dashboardCallback()
src/lib/bot/dashboard.ts:611 edit() in dashboardCallback()
src/lib/bot/dashboard.ts:616 edit() in dashboardCallback()
src/lib/bot/dashboard.ts:626 edit() in dashboardCallback()
src/lib/bot/dashboard.ts:635 edit() in dashboardCallback()
src/lib/bot/dashboard.ts:638 edit() in dashboardCallback()
src/lib/bot/dashboard.ts:641 edit() in dashboardCallback()
src/lib/bot/dashboard.ts:642 edit() in dashboardCallback()
src/lib/bot/dashboard.ts:644 edit() in dashboardCallback()
src/lib/bot/dashboard.ts:645 edit() in dashboardCallback()
src/lib/bot/dashboard.ts:651 answerCallbackQuery() in liveServers()
src/lib/bot/dashboard.ts:661 editMessageText() in show()
src/lib/bot/dashboard.ts:663 show() in liveServers()
src/lib/bot/dashboard.ts:664 show() in liveServers()
src/lib/bot/dashboard.ts:677 edit() in liveServers()
src/lib/bot/dashboard.ts:692 reply() in dashboardText()
src/lib/bot/dashboard.ts:697 editMessageText() in put()
src/lib/bot/dashboard.ts:698 reply() in put()
src/lib/bot/forced.ts:211 answerCallbackQuery() in forcedUsageGuard()
src/lib/bot/forced.ts:212 reply() in forcedUsageGuard()
src/lib/bot/forced.ts:223 answerCallbackQuery() in handleCheck()
src/lib/bot/forced.ts:228 answerCallbackQuery() in handleCheck()
src/lib/bot/forced.ts:233 answerCallbackQuery() in handleCheck()
src/lib/bot/forced.ts:240 answerCallbackQuery() in handleCheck()
src/lib/bot/forced.ts:249 editMessageText() in editOrSend()
src/lib/bot/forced.ts:256 reply() in editOrSend()
src/lib/bot/forced.ts:263 reply() in adminEdit()
src/lib/bot/forced.ts:362 reply() in resolveAndAdd()
src/lib/bot/forced.ts:370 reply() in resolveAndAdd()
src/lib/bot/forced.ts:375 reply() in resolveAndAdd()
src/lib/bot/forced.ts:380 reply() in resolveAndAdd()
src/lib/bot/forced.ts:385 reply() in resolveAndAdd()
src/lib/bot/forced.ts:400 reply() in insertChannel()
src/lib/bot/forced.ts:420 reply() in forcedAdminText()
src/lib/bot/forced.ts:427 reply() in forcedAdminText()
src/lib/bot/forced.ts:439 reply() in forcedAdminText()
src/lib/bot/forced.ts:443 reply() in forcedAdminText()
src/lib/bot/forced.ts:472 answerCallbackQuery() in forcedAdminRoute()
src/lib/bot/handlers.ts:106 reply() in deliverConfig()
src/lib/bot/handlers.ts:118 reply() in deliverConfig()
src/lib/bot/handlers.ts:119 replyWithPhoto() in deliverConfig()
src/lib/bot/handlers.ts:142 reply() in show()
src/lib/bot/handlers.ts:147 editMessageText() in show()
src/lib/bot/handlers.ts:163 reply() in show()
src/lib/bot/handlers.ts:167 show() in showHtml()
src/lib/bot/handlers.ts:223 reply() in sendWithoutBottomKeyboard()
src/lib/bot/handlers.ts:228 reply() in sendWithoutBottomKeyboard()
src/lib/bot/handlers.ts:244 editMessageText() in sendTerms()
src/lib/bot/handlers.ts:263 show() in home()
src/lib/bot/handlers.ts:364 show() in showServiceDetails()
src/lib/bot/handlers.ts:389 show() in renderWallet()
src/lib/bot/handlers.ts:416 show() in activeDraft()
src/lib/bot/handlers.ts:468 show() in showPurchaseReview()
src/lib/bot/handlers.ts:506 show() in showRenewalReview()
src/lib/bot/handlers.ts:512 show() in showRenewalReview()
src/lib/bot/handlers.ts:527 show() in showRenewalReview()
src/lib/bot/handlers.ts:554 show() in handleDiscountCallback()
src/lib/bot/handlers.ts:560 show() in handleDiscountCallback()
src/lib/bot/handlers.ts:566 reply() in handleDiscountCallback()
src/lib/bot/handlers.ts:579 reply() in handleDiscountText()
src/lib/bot/handlers.ts:586 reply() in handleDiscountText()
src/lib/bot/handlers.ts:591 reply() in handleDiscountText()
src/lib/bot/handlers.ts:601 reply() in handleCustomVolumeText()
src/lib/bot/handlers.ts:617 reply() in handleCustomVolumeText()
src/lib/bot/handlers.ts:631 show() in startPurchase()
src/lib/bot/handlers.ts:706 show() in claimTrial()
src/lib/bot/handlers.ts:726 reply() in claimTrial()
src/lib/bot/handlers.ts:737 reply() in claimTrial()
src/lib/bot/handlers.ts:771 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:779 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:878 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:900 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:926 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:953 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:969 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:974 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:983 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:992 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1011 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1023 reply() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1028 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1037 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1043 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1063 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1158 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1187 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1191 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1197 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1201 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1208 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1216 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1228 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1240 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1245 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1265 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1270 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1278 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1286 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1301 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1316 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1328 reply() in handleRenewalCallback()
src/lib/bot/handlers.ts:1333 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1336 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1340 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1355 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1374 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1389 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1408 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1477 show() in handleMenu()
src/lib/bot/handlers.ts:1539 answerCallbackQuery() in handleAdmin()
src/lib/bot/handlers.ts:1540 reply() in handleAdmin()
src/lib/bot/handlers.ts:1550 show() in handleAdmin()
src/lib/bot/handlers.ts:1605 show() in handleAdmin()
src/lib/bot/handlers.ts:1617 show() in handleAdmin()
src/lib/bot/handlers.ts:1640 show() in handleAdmin()
src/lib/bot/handlers.ts:1648 show() in handleAdmin()
src/lib/bot/handlers.ts:1654 show() in handleAdmin()
src/lib/bot/handlers.ts:1667 show() in handleAdmin()
src/lib/bot/handlers.ts:1681 show() in handleAdmin()
src/lib/bot/handlers.ts:1691 show() in handleAdmin()
src/lib/bot/handlers.ts:1702 show() in handleAdmin()
src/lib/bot/handlers.ts:1715 show() in handleAdmin()
src/lib/bot/handlers.ts:1730 reply() in membershipPassed()
src/lib/bot/handlers.ts:1756 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:1764 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:1778 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:1791 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:1794 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:1798 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:1808 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:1815 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:1827 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:1839 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:1854 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:1875 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:1879 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:1902 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:1922 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:1931 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:1941 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:1951 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:1961 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:1966 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:1981 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:1986 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2000 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2009 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2018 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2027 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2030 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2038 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2044 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2049 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2060 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2065 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2069 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2075 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2133 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2156 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2191 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2199 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2204 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2208 editMessageText() in registerBotHandlers()
src/lib/bot/handlers.ts:2209 editMessageText() in registerBotHandlers()
src/lib/bot/handlers.ts:2212 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2223 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2241 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2253 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2266 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2310 editMessageText() in registerBotHandlers()
src/lib/bot/handlers.ts:2314 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2317 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2319 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2324 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2331 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2343 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2350 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/referrals.ts:115 editMessageText() in handleReferralCallback()
src/lib/bot/referrals.ts:118 reply() in handleReferralCallback()
src/lib/bot/referrals.ts:127 editMessageText() in handleReferralCallback()
src/lib/bot/referrals.ts:130 reply() in handleReferralCallback()
src/lib/bot/referrals.ts:140 sendMessage() in notifyReferralJoinReward()
src/lib/bot/sched-admin.ts:206 edit() in settingsScreen()
src/lib/bot/sched-admin.ts:230 edit() in show()
src/lib/bot/sched-admin.ts:233 show() in schedulerCallback()
src/lib/bot/sched-admin.ts:234 show() in schedulerCallback()
src/lib/bot/sched-admin.ts:239 show() in schedulerCallback()
src/lib/bot/sched-admin.ts:242 edit() in schedulerCallback()
src/lib/bot/sched-admin.ts:250 show() in schedulerCallback()
src/lib/bot/sched-admin.ts:252 show() in schedulerCallback()
src/lib/bot/sched-admin.ts:259 show() in schedulerCallback()
src/lib/bot/sched-admin.ts:261 show() in schedulerCallback()
src/lib/bot/sched-admin.ts:262 show() in schedulerCallback()
src/lib/bot/sched-admin.ts:268 show() in schedulerCallback()
src/lib/bot/sched-admin.ts:270 show() in schedulerCallback()
src/lib/bot/sched-admin.ts:276 show() in schedulerCallback()
src/lib/bot/sched-admin.ts:278 show() in schedulerCallback()
src/lib/bot/sched-admin.ts:284 reply() in flash()
src/lib/bot/sched-admin.ts:303 edit() in schedulerText()
src/lib/bot/sched-engine.ts:59 sendMessage() in send()
src/lib/bot/sched-engine.ts:330 sendMessage() in expirePayments()
src/lib/bot/server-settings.ts:154 editMessageText() in show()
src/lib/bot/server-settings.ts:165 show() in showServerSettings()
src/lib/bot/server-settings.ts:168 show() in showEdit()
src/lib/bot/server-settings.ts:172 reply() in warning()
src/lib/bot/server-settings.ts:194 show() in accept()
src/lib/bot/server-settings.ts:197 show() in accept()
src/lib/bot/server-settings.ts:213 show() in serverSettingsCallback()
src/lib/bot/server-settings.ts:244 show() in serverSettingsText()
src/lib/bot/thank-you.ts:43 sendPhoto() in sendThankYou()
src/lib/bot/thank-you.ts:44 sendMessage() in sendThankYou()
```

</details>
