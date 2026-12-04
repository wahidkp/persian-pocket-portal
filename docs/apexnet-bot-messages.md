# ApexNet Bot — Complete Message & Menu Reference

Generated from source code on 2026-12-04 by `scripts/generate-bot-messages-doc.ts`, which parses every file under `src/lib/bot/` (`admin-management.ts`, `admin-permissions.ts`, `admin-ui.ts`, `admin.ts`, `bot-deadline.ts`, `callback-ack.ts`, `card-payments.ts`, `commands.ts`, `crypto.ts`, `dashboard.ts`, `db.server.ts`, `forced.ts`, `handlers.ts`, `index.ts`, `item-grid.ts`, `keyboard-layout.ts`, `keyboards.ts`, `logger.ts`, `messages.ts`, `public-id.ts`, `purchase.ts`, `referrals.ts`, `repository.ts`, `sched-admin.ts`, `sched-config.ts`, `sched-engine.ts`, `sched-flags.ts`, `sched-pure.ts`, `server-config.ts`, `server-settings.ts`, `subscription.ts`, `support-contact.ts`, `support.ts`, `thank-you.ts`, `three-x-ui.ts`, `usage.ts`) with the TypeScript compiler. All text is copied verbatim from source. Template placeholders are shown as `{expression}` exactly as written in the code; conditional text is shown as `{condition ? «A» : «B»}` so every variant is visible.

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
├─ 👤 حساب کاربری / 👤 Account (menu:account) — handled in handlers.ts:1681
│  ├─ ⚙️ تنظیمات / ⚙️ Settings (menu:settings) — handled in handlers.ts:1754
│  │  ├─ {fa ? «🌐 تغییر زبان» : «🌐 Change language»} (settings:language) — handled in handlers.ts:2422
│  │  │  ├─ 🇮🇷 فارسی (language:fa) — handled in handlers.ts:2298
│  │  │  ├─ 🇬🇧 English (language:en) — handled in handlers.ts:2299
│  │  │  └─ ↩️ بازگشت / ↩️ Back (menu:settings) — handled in handlers.ts:1754 ↺
│  │  ├─ {fa ? «🔔 اعلان سرویس» : «🔔 Service alerts»} (settings:toggle:service) — handled in handlers.ts:2427
│  │  │  ├─ {fa ? «🌐 تغییر زبان» : «🌐 Change language»} (settings:language) — handled in handlers.ts:2422 ↺
│  │  │  ├─ {fa ? «💳 اعلان پرداخت» : «💳 Payment alerts»} (settings:toggle:payment) — handled in handlers.ts:2427
│  │  │  │  ├─ {fa ? «🌐 تغییر زبان» : «🌐 Change language»} (settings:language) — handled in handlers.ts:2422 ↺
│  │  │  │  ├─ {fa ? «🔔 اعلان سرویس» : «🔔 Service alerts»} (settings:toggle:service) — handled in handlers.ts:2427 ↺
│  │  │  │  ├─ {fa ? «📅 اعلان انقضا» : «📅 Expiry alerts»} (settings:toggle:expiry) — handled in handlers.ts:2427
│  │  │  │  │  ├─ {fa ? «🌐 تغییر زبان» : «🌐 Change language»} (settings:language) — handled in handlers.ts:2422 ↺
│  │  │  │  │  ├─ {fa ? «🔔 اعلان سرویس» : «🔔 Service alerts»} (settings:toggle:service) — handled in handlers.ts:2427 ↺
│  │  │  │  │  ├─ {fa ? «💳 اعلان پرداخت» : «💳 Payment alerts»} (settings:toggle:payment) — handled in handlers.ts:2427 ↺
│  │  │  │  │  └─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1666
│  │  │  │  └─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1666
│  │  │  ├─ {fa ? «📅 اعلان انقضا» : «📅 Expiry alerts»} (settings:toggle:expiry) — handled in handlers.ts:2427 ↺
│  │  │  └─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1666
│  │  ├─ {fa ? «💳 اعلان پرداخت» : «💳 Payment alerts»} (settings:toggle:payment) — handled in handlers.ts:2427 ↺
│  │  ├─ {fa ? «📅 اعلان انقضا» : «📅 Expiry alerts»} (settings:toggle:expiry) — handled in handlers.ts:2427 ↺
│  │  └─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1666
│  └─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1666
├─ 💬 پشتیبانی / 💬 Support (menu:support) — handled in handlers.ts:1724
│  ├─ {KEEP_ROW}{L(language, "🏠 منوی اصلی", "🏠 Main menu")} (menu:home) — handled in handlers.ts:1666
│  ├─ {L(language, "🔙 بازگشت", "🔙 Back")} (menu:home) — handled in handlers.ts:1666
│  ├─ {fa ? «🔌 مشکل اتصال» : «🔌 Connection»} (support:subject:connection) — handled in handlers.ts:2358
│  ├─ {fa ? «📦 مشکل سرویس» : «📦 Service»} (support:subject:service) — handled in handlers.ts:2358
│  ├─ {fa ? «💳 مشکل پرداخت» : «💳 Payment»} (support:subject:payment) — handled in handlers.ts:2358
│  ├─ {fa ? «🛒 مشکل خرید» : «🛒 Purchase»} (support:subject:purchase) — handled in handlers.ts:2358
│  ├─ {fa ? «❓ سایر موارد» : «❓ Other»} (support:subject:other) — handled in handlers.ts:2358
│  ├─ {(fa ? "📋 درخواست‌های من" : "📋 My requests")}{(activeTickets > 0 ? ` (${new Intl.NumberFormat(fa ? "fa-IR" : "en-US").format(activeTickets)})` : "")} (menu:tickets) — handled in handlers.ts:1745
│  │  ├─ {supportStatus(ticket.status, language)[0]} {supportType(ticket.subject, language).slice(0, 40)} · {relativeTime(ticket.createdAt, language)} (ticket:view:<id>) — handled in handlers.ts:2363
│  │  │  ├─ {L(language, "💬 ثبت درخواست", "💬 Submit a request")} (menu:support) — handled in handlers.ts:1724 ↺
│  │  │  ├─ {L(language, "◀️ قبلی", "◀️ Previous")} (ticket:list:<1>) — handled in handlers.ts:2363
│  │  │  │  ├─ {supportStatus(ticket.status, language)[0]} {supportType(ticket.subject, language).slice(0, 40)} · {relativeTime(ticket.createdAt, language)} (ticket:view:<id>) — handled in handlers.ts:2363 ↺
│  │  │  │  ├─ {L(language, "💬 ثبت درخواست", "💬 Submit a request")} (menu:support) — handled in handlers.ts:1724 ↺
│  │  │  │  ├─ {L(language, "🏠 منوی اصلی", "🏠 Main menu")} (menu:home) — handled in handlers.ts:1666
│  │  │  │  ├─ 🏠 منوی اصلی (menu:home) — handled in handlers.ts:1666
│  │  │  │  ├─ {L(language, "✉️ ارسال پیام", "✉️ Send message")} (ticket:followup:<id>) — handled in handlers.ts:2363
│  │  │  │  │  ├─ {supportStatus(ticket.status, language)[0]} {supportType(ticket.subject, language).slice(0, 40)} · {relativeTime(ticket.createdAt, language)} (ticket:view:<id>) — handled in handlers.ts:2363 ↺
│  │  │  │  │  ├─ {L(language, "💬 ثبت درخواست", "💬 Submit a request")} (menu:support) — handled in handlers.ts:1724 ↺
│  │  │  │  │  ├─ {L(language, "◀️ قبلی", "◀️ Previous")} (ticket:list:<1>) — handled in handlers.ts:2363 ↺
│  │  │  │  │  ├─ {L(language, "بعدی ▶️", "Next ▶️")} (ticket:list:<1>) — handled in handlers.ts:2363 ↺
│  │  │  │  │  ├─ {L(language, "🏠 منوی اصلی", "🏠 Main menu")} (menu:home) — handled in handlers.ts:1666
│  │  │  │  │  ├─ 🏠 منوی اصلی (menu:home) — handled in handlers.ts:1666
│  │  │  │  │  ├─ {L(language, "✅ مشکل حل شد", "✅ Problem solved")} (ticket:resolve:<id>) — handled in handlers.ts:2363
│  │  │  │  │  ├─ {L(language, "📋 درخواست‌های من", "📋 My requests")} (menu:tickets) — handled in handlers.ts:1745 ↺
│  │  │  │  │  ├─ 🇮🇷 فارسی (language:fa) — handled in handlers.ts:2298 ↺
│  │  │  │  │  ├─ 🇬🇧 English (language:en) — handled in handlers.ts:2299 ↺
│  │  │  │  │  ├─ ✅ قوانین را می‌پذیرم (terms:accept)
│  │  │  │  │  ├─ {servers[i]!.flag} {servers[i]!.name} (buy:server:<id>) — handled in handlers.ts:1080
│  │  │  │  │  ├─ {second.flag} {second.name} (buy:server:<id>) — handled in handlers.ts:1080
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1666
│  │  │  │  │  ├─ ❌ لغو / ❌ Cancel (buy:cancel) — handled in handlers.ts:987
│  │  │  │  │  ├─ {first.status === "active" ? "🟢" : "🔴"} {first.isTrial ? "🆓 " : ""}{first.code} {first.flag} (service:view:<id>) — handled in handlers.ts:2492
│  │  │  │  │  ├─ {second.status === "active" ? "🟢" : "🔴"} {second.isTrial ? "🆓 " : ""}{second.code} {second.flag} (service:view:<id>) — handled in handlers.ts:2492
│  │  │  │  │  ├─ 🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1669
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1666
│  │  │  │  │  ├─ {fa ? «📦 سرویس‌های من» : «📦 My services»} (menu:services) — handled in handlers.ts:1672
│  │  │  │  │  ├─ {trialHome(fa)} (menu:home) — handled in handlers.ts:1666
│  │  │  │  │  ├─ 💬 پشتیبانی / 💬 Support (menu:support) — handled in handlers.ts:1724 ↺
│  │  │  │  │  ├─ {fa ? «✅ دریافت تست رایگان» : «✅ Claim free trial»} (trial:claim)
│  │  │  │  │  ├─ {trialBack(fa)} (menu:home) — handled in handlers.ts:1666
│  │  │  │  │  ├─ {fa ? «➕ شارژ کیف پول» : «➕ Add funds»} (wallet:add) — handled in card-payments.ts:554
│  │  │  │  │  ├─ {fa ? «📜 تراکنش‌ها» : «📜 Transactions»} (wallet:transactions) — handled in handlers.ts:2389
│  │  │  │  │  ├─ ⚙️ تنظیمات / ⚙️ Settings (menu:settings) — handled in handlers.ts:1754 ↺
│  │  │  │  │  ├─ 📋 دعوت‌های من (ref:list:0)
│  │  │  │  │  ├─ ↩️ بازگشت (menu:home) — handled in handlers.ts:1666
│  │  │  │  │  ├─ {KEEP_ROW}{L(language, "🏠 منوی اصلی", "🏠 Main menu")} (menu:home) — handled in handlers.ts:1666
│  │  │  │  │  ├─ {L(language, "🔙 بازگشت", "🔙 Back")} (menu:home) — handled in handlers.ts:1666
│  │  │  │  │  ├─ {fa ? «🔌 مشکل اتصال» : «🔌 Connection»} (support:subject:connection) — handled in handlers.ts:2358 ↺
│  │  │  │  │  ├─ {fa ? «📦 مشکل سرویس» : «📦 Service»} (support:subject:service) — handled in handlers.ts:2358 ↺
│  │  │  │  │  ├─ {fa ? «💳 مشکل پرداخت» : «💳 Payment»} (support:subject:payment) — handled in handlers.ts:2358 ↺
│  │  │  │  │  ├─ {fa ? «🛒 مشکل خرید» : «🛒 Purchase»} (support:subject:purchase) — handled in handlers.ts:2358 ↺
│  │  │  │  │  ├─ {fa ? «❓ سایر موارد» : «❓ Other»} (support:subject:other) — handled in handlers.ts:2358 ↺
│  │  │  │  │  ├─ {(fa ? "📋 درخواست‌های من" : "📋 My requests")}{(activeTickets > 0 ? ` (${new Intl.NumberFormat(fa ? "fa-IR" : "en-US").format(activeTickets)})` : "")} (menu:tickets) — handled in handlers.ts:1745 ↺
│  │  │  │  │  ├─ {fa ? «↩️ بازگشت» : «↩️ Back»} (menu:home) — handled in handlers.ts:1666
│  │  │  │  │  ├─ {fa ? «🏠 منوی اصلی» : «🏠 Main menu»} (menu:home) — handled in handlers.ts:1666
│  │  │  │  │  ├─ {fa ? «🌐 تغییر زبان» : «🌐 Change language»} (settings:language) — handled in handlers.ts:2422 ↺
│  │  │  │  │  ├─ {fa ? «🔔 اعلان سرویس» : «🔔 Service alerts»} (settings:toggle:service) — handled in handlers.ts:2427 ↺
│  │  │  │  │  ├─ {fa ? «💳 اعلان پرداخت» : «💳 Payment alerts»} (settings:toggle:payment) — handled in handlers.ts:2427 ↺
│  │  │  │  │  └─ {fa ? «📅 اعلان انقضا» : «📅 Expiry alerts»} (settings:toggle:expiry) — handled in handlers.ts:2427 ↺
│  │  │  │  ├─ {L(language, "✅ مشکل حل شد", "✅ Problem solved")} (ticket:resolve:<id>) — handled in handlers.ts:2363
│  │  │  │  │  ├─ {supportStatus(ticket.status, language)[0]} {supportType(ticket.subject, language).slice(0, 40)} · {relativeTime(ticket.createdAt, language)} (ticket:view:<id>) — handled in handlers.ts:2363 ↺
│  │  │  │  │  ├─ {L(language, "💬 ثبت درخواست", "💬 Submit a request")} (menu:support) — handled in handlers.ts:1724 ↺
│  │  │  │  │  ├─ {L(language, "◀️ قبلی", "◀️ Previous")} (ticket:list:<1>) — handled in handlers.ts:2363 ↺
│  │  │  │  │  ├─ {L(language, "بعدی ▶️", "Next ▶️")} (ticket:list:<1>) — handled in handlers.ts:2363 ↺
│  │  │  │  │  ├─ {L(language, "🏠 منوی اصلی", "🏠 Main menu")} (menu:home) — handled in handlers.ts:1666
│  │  │  │  │  ├─ 🏠 منوی اصلی (menu:home) — handled in handlers.ts:1666
│  │  │  │  │  ├─ {L(language, "✉️ ارسال پیام", "✉️ Send message")} (ticket:followup:<id>) — handled in handlers.ts:2363 ↺
│  │  │  │  │  ├─ {L(language, "📋 درخواست‌های من", "📋 My requests")} (menu:tickets) — handled in handlers.ts:1745 ↺
│  │  │  │  │  ├─ 🇮🇷 فارسی (language:fa) — handled in handlers.ts:2298 ↺
│  │  │  │  │  ├─ 🇬🇧 English (language:en) — handled in handlers.ts:2299 ↺
│  │  │  │  │  ├─ ✅ قوانین را می‌پذیرم (terms:accept)
│  │  │  │  │  ├─ {servers[i]!.flag} {servers[i]!.name} (buy:server:<id>) — handled in handlers.ts:1080
│  │  │  │  │  ├─ {second.flag} {second.name} (buy:server:<id>) — handled in handlers.ts:1080
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1666
│  │  │  │  │  ├─ ❌ لغو / ❌ Cancel (buy:cancel) — handled in handlers.ts:987
│  │  │  │  │  ├─ {first.status === "active" ? "🟢" : "🔴"} {first.isTrial ? "🆓 " : ""}{first.code} {first.flag} (service:view:<id>) — handled in handlers.ts:2492
│  │  │  │  │  ├─ {second.status === "active" ? "🟢" : "🔴"} {second.isTrial ? "🆓 " : ""}{second.code} {second.flag} (service:view:<id>) — handled in handlers.ts:2492
│  │  │  │  │  ├─ 🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1669
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1666
│  │  │  │  │  ├─ {fa ? «📦 سرویس‌های من» : «📦 My services»} (menu:services) — handled in handlers.ts:1672
│  │  │  │  │  ├─ {trialHome(fa)} (menu:home) — handled in handlers.ts:1666
│  │  │  │  │  ├─ 💬 پشتیبانی / 💬 Support (menu:support) — handled in handlers.ts:1724 ↺
│  │  │  │  │  ├─ {fa ? «✅ دریافت تست رایگان» : «✅ Claim free trial»} (trial:claim)
│  │  │  │  │  ├─ {trialBack(fa)} (menu:home) — handled in handlers.ts:1666
│  │  │  │  │  ├─ {fa ? «➕ شارژ کیف پول» : «➕ Add funds»} (wallet:add) — handled in card-payments.ts:554
│  │  │  │  │  ├─ {fa ? «📜 تراکنش‌ها» : «📜 Transactions»} (wallet:transactions) — handled in handlers.ts:2389
│  │  │  │  │  ├─ ⚙️ تنظیمات / ⚙️ Settings (menu:settings) — handled in handlers.ts:1754 ↺
│  │  │  │  │  ├─ 📋 دعوت‌های من (ref:list:0)
│  │  │  │  │  ├─ ↩️ بازگشت (menu:home) — handled in handlers.ts:1666
│  │  │  │  │  ├─ {KEEP_ROW}{L(language, "🏠 منوی اصلی", "🏠 Main menu")} (menu:home) — handled in handlers.ts:1666
│  │  │  │  │  ├─ {L(language, "🔙 بازگشت", "🔙 Back")} (menu:home) — handled in handlers.ts:1666
│  │  │  │  │  ├─ {fa ? «🔌 مشکل اتصال» : «🔌 Connection»} (support:subject:connection) — handled in handlers.ts:2358 ↺
│  │  │  │  │  ├─ {fa ? «📦 مشکل سرویس» : «📦 Service»} (support:subject:service) — handled in handlers.ts:2358 ↺
│  │  │  │  │  ├─ {fa ? «💳 مشکل پرداخت» : «💳 Payment»} (support:subject:payment) — handled in handlers.ts:2358 ↺
│  │  │  │  │  ├─ {fa ? «🛒 مشکل خرید» : «🛒 Purchase»} (support:subject:purchase) — handled in handlers.ts:2358 ↺
│  │  │  │  │  ├─ {fa ? «❓ سایر موارد» : «❓ Other»} (support:subject:other) — handled in handlers.ts:2358 ↺
│  │  │  │  │  ├─ {(fa ? "📋 درخواست‌های من" : "📋 My requests")}{(activeTickets > 0 ? ` (${new Intl.NumberFormat(fa ? "fa-IR" : "en-US").format(activeTickets)})` : "")} (menu:tickets) — handled in handlers.ts:1745 ↺
│  │  │  │  │  ├─ {fa ? «↩️ بازگشت» : «↩️ Back»} (menu:home) — handled in handlers.ts:1666
│  │  │  │  │  ├─ {fa ? «🏠 منوی اصلی» : «🏠 Main menu»} (menu:home) — handled in handlers.ts:1666
│  │  │  │  │  ├─ {fa ? «🌐 تغییر زبان» : «🌐 Change language»} (settings:language) — handled in handlers.ts:2422 ↺
│  │  │  │  │  ├─ {fa ? «🔔 اعلان سرویس» : «🔔 Service alerts»} (settings:toggle:service) — handled in handlers.ts:2427 ↺
│  │  │  │  │  ├─ {fa ? «💳 اعلان پرداخت» : «💳 Payment alerts»} (settings:toggle:payment) — handled in handlers.ts:2427 ↺
│  │  │  │  │  └─ {fa ? «📅 اعلان انقضا» : «📅 Expiry alerts»} (settings:toggle:expiry) — handled in handlers.ts:2427 ↺
│  │  │  │  ├─ {L(language, "📋 درخواست‌های من", "📋 My requests")} (menu:tickets) — handled in handlers.ts:1745 ↺
│  │  │  │  ├─ 🇮🇷 فارسی (language:fa) — handled in handlers.ts:2298 ↺
│  │  │  │  ├─ 🇬🇧 English (language:en) — handled in handlers.ts:2299 ↺
│  │  │  │  ├─ ✅ قوانین را می‌پذیرم (terms:accept)
│  │  │  │  ├─ {servers[i]!.flag} {servers[i]!.name} (buy:server:<id>) — handled in handlers.ts:1080
│  │  │  │  │  ├─ {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(volume)} {language === "fa" ? "گیگابایت" : "GB"} (buy:volume:<volume>) — handled in handlers.ts:1128
│  │  │  │  │  ├─ {language === "fa" ? «✏️ حجم دلخواه» : «✏️ Custom volume»} (buy:volume:custom) — handled in handlers.ts:1105
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (buy:back) — handled in handlers.ts:998
│  │  │  │  │  └─ ❌ لغو / ❌ Cancel (buy:cancel) — handled in handlers.ts:987
│  │  │  │  ├─ {second.flag} {second.name} (buy:server:<id>) — handled in handlers.ts:1080 ↺
│  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1666
│  │  │  │  ├─ ❌ لغو / ❌ Cancel (buy:cancel) — handled in handlers.ts:987
│  │  │  │  ├─ {first.status === "active" ? "🟢" : "🔴"} {first.isTrial ? "🆓 " : ""}{first.code} {first.flag} (service:view:<id>) — handled in handlers.ts:2492
│  │  │  │  │  ├─ {fa ? «🔐 دریافت کانفیگ» : «🔐 Get configuration»} (service:config:<serviceId>) — handled in handlers.ts:2492
│  │  │  │  │  ├─ {fa ? «📱 QR کد» : «📱 QR code»} (service:qr:<serviceId>) — handled in handlers.ts:2492
│  │  │  │  │  ├─ {fa ? «📊 مصرف سرویس» : «📊 Service usage»} (service:usage:<serviceId>) — handled in handlers.ts:2492
│  │  │  │  │  ├─ {canRenew ? «{(fa ? "🔄 تمدید سرویس" : "🔄 Renew service")}» : «{fa ? «↩️ بازگشت» : «↩️ Back»}»} (<servicerenewserviceId>» : «menu:services»})
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:services) — handled in handlers.ts:1672
│  │  │  │  │  ├─ {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(duration)} {language === "fa" ? "روز" : "days"} (renew:days:<duration>) — handled in handlers.ts:1413
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (renew:back) — handled in handlers.ts:1427
│  │  │  │  │  ├─ ❌ لغو / ❌ Cancel (renew:cancel) — handled in handlers.ts:1417
│  │  │  │  │  ├─ {t.bRenew} (service:renew:<id>) — handled in handlers.ts:2492
│  │  │  │  │  ├─ {t.bBuy} (menu:buy) — handled in handlers.ts:1669
│  │  │  │  │  ├─ {t.bHome} (menu:home) — handled in handlers.ts:1666
│  │  │  │  │  ├─ {t.bConfig} (service:config:<id>) — handled in handlers.ts:2492
│  │  │  │  │  ├─ {t.bRefresh} (service:refresh:<id>) — handled in handlers.ts:2492
│  │  │  │  │  ├─ {t.bQr} (service:qr:<id>) — handled in handlers.ts:2492
│  │  │  │  │  ├─ {t.bRetry} (service:refresh:<serviceId>) — handled in handlers.ts:2492
│  │  │  │  │  ├─ {t.bSupport} (menu:support) — handled in handlers.ts:1724 ↺
│  │  │  │  │  └─ {t.bBack} (service:view:<serviceId>) — handled in handlers.ts:2492
│  │  │  │  ├─ {second.status === "active" ? "🟢" : "🔴"} {second.isTrial ? "🆓 " : ""}{second.code} {second.flag} (service:view:<id>) — handled in handlers.ts:2492 ↺
│  │  │  │  ├─ 🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1669
│  │  │  │  │  ├─ {servers[i]!.flag} {servers[i]!.name} (buy:server:<id>) — handled in handlers.ts:1080 ↺
│  │  │  │  │  ├─ {second.flag} {second.name} (buy:server:<id>) — handled in handlers.ts:1080 ↺
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1666
│  │  │  │  │  └─ ❌ لغو / ❌ Cancel (buy:cancel) — handled in handlers.ts:987
│  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1666
│  │  │  │  ├─ {fa ? «📦 سرویس‌های من» : «📦 My services»} (menu:services) — handled in handlers.ts:1672
│  │  │  │  │  ├─ {first.status === "active" ? "🟢" : "🔴"} {first.isTrial ? "🆓 " : ""}{first.code} {first.flag} (service:view:<id>) — handled in handlers.ts:2492 ↺
│  │  │  │  │  ├─ {second.status === "active" ? "🟢" : "🔴"} {second.isTrial ? "🆓 " : ""}{second.code} {second.flag} (service:view:<id>) — handled in handlers.ts:2492 ↺
│  │  │  │  │  ├─ 🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1669 ↺
│  │  │  │  │  └─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1666
│  │  │  │  ├─ {trialHome(fa)} (menu:home) — handled in handlers.ts:1666
│  │  │  │  ├─ 💬 پشتیبانی / 💬 Support (menu:support) — handled in handlers.ts:1724 ↺
│  │  │  │  ├─ {fa ? «✅ دریافت تست رایگان» : «✅ Claim free trial»} (trial:claim)
│  │  │  │  ├─ {trialBack(fa)} (menu:home) — handled in handlers.ts:1666
│  │  │  │  ├─ {fa ? «➕ شارژ کیف پول» : «➕ Add funds»} (wallet:add) — handled in card-payments.ts:554
│  │  │  │  │  ├─ 💳 کارت به کارت (cpay:card)
│  │  │  │  │  └─ ↩️ بازگشت (menu:wallet) — handled in handlers.ts:1678
│  │  │  │  ├─ {fa ? «📜 تراکنش‌ها» : «📜 Transactions»} (wallet:transactions) — handled in handlers.ts:2389
│  │  │  │  ├─ ⚙️ تنظیمات / ⚙️ Settings (menu:settings) — handled in handlers.ts:1754 ↺
│  │  │  │  ├─ 📋 دعوت‌های من (ref:list:0)
│  │  │  │  ├─ ↩️ بازگشت (menu:home) — handled in handlers.ts:1666
│  │  │  │  ├─ {KEEP_ROW}{L(language, "🏠 منوی اصلی", "🏠 Main menu")} (menu:home) — handled in handlers.ts:1666
│  │  │  │  ├─ {L(language, "🔙 بازگشت", "🔙 Back")} (menu:home) — handled in handlers.ts:1666
│  │  │  │  ├─ {fa ? «🔌 مشکل اتصال» : «🔌 Connection»} (support:subject:connection) — handled in handlers.ts:2358 ↺
│  │  │  │  ├─ {fa ? «📦 مشکل سرویس» : «📦 Service»} (support:subject:service) — handled in handlers.ts:2358 ↺
│  │  │  │  ├─ {fa ? «💳 مشکل پرداخت» : «💳 Payment»} (support:subject:payment) — handled in handlers.ts:2358 ↺
│  │  │  │  ├─ {fa ? «🛒 مشکل خرید» : «🛒 Purchase»} (support:subject:purchase) — handled in handlers.ts:2358 ↺
│  │  │  │  ├─ {fa ? «❓ سایر موارد» : «❓ Other»} (support:subject:other) — handled in handlers.ts:2358 ↺
│  │  │  │  ├─ {(fa ? "📋 درخواست‌های من" : "📋 My requests")}{(activeTickets > 0 ? ` (${new Intl.NumberFormat(fa ? "fa-IR" : "en-US").format(activeTickets)})` : "")} (menu:tickets) — handled in handlers.ts:1745 ↺
│  │  │  │  ├─ {fa ? «↩️ بازگشت» : «↩️ Back»} (menu:home) — handled in handlers.ts:1666
│  │  │  │  ├─ {fa ? «🏠 منوی اصلی» : «🏠 Main menu»} (menu:home) — handled in handlers.ts:1666
│  │  │  │  ├─ {fa ? «🌐 تغییر زبان» : «🌐 Change language»} (settings:language) — handled in handlers.ts:2422 ↺
│  │  │  │  ├─ {fa ? «🔔 اعلان سرویس» : «🔔 Service alerts»} (settings:toggle:service) — handled in handlers.ts:2427 ↺
│  │  │  │  ├─ {fa ? «💳 اعلان پرداخت» : «💳 Payment alerts»} (settings:toggle:payment) — handled in handlers.ts:2427 ↺
│  │  │  │  └─ {fa ? «📅 اعلان انقضا» : «📅 Expiry alerts»} (settings:toggle:expiry) — handled in handlers.ts:2427 ↺
│  │  │  ├─ {L(language, "بعدی ▶️", "Next ▶️")} (ticket:list:<1>) — handled in handlers.ts:2363 ↺
│  │  │  ├─ {L(language, "🏠 منوی اصلی", "🏠 Main menu")} (menu:home) — handled in handlers.ts:1666
│  │  │  ├─ 🏠 منوی اصلی (menu:home) — handled in handlers.ts:1666
│  │  │  ├─ {L(language, "✉️ ارسال پیام", "✉️ Send message")} (ticket:followup:<id>) — handled in handlers.ts:2363 ↺
│  │  │  ├─ {L(language, "✅ مشکل حل شد", "✅ Problem solved")} (ticket:resolve:<id>) — handled in handlers.ts:2363 ↺
│  │  │  ├─ {L(language, "📋 درخواست‌های من", "📋 My requests")} (menu:tickets) — handled in handlers.ts:1745 ↺
│  │  │  ├─ 🇮🇷 فارسی (language:fa) — handled in handlers.ts:2298 ↺
│  │  │  ├─ 🇬🇧 English (language:en) — handled in handlers.ts:2299 ↺
│  │  │  ├─ ✅ قوانین را می‌پذیرم (terms:accept)
│  │  │  ├─ {servers[i]!.flag} {servers[i]!.name} (buy:server:<id>) — handled in handlers.ts:1080 ↺
│  │  │  ├─ {second.flag} {second.name} (buy:server:<id>) — handled in handlers.ts:1080 ↺
│  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1666
│  │  │  ├─ ❌ لغو / ❌ Cancel (buy:cancel) — handled in handlers.ts:987
│  │  │  ├─ {first.status === "active" ? "🟢" : "🔴"} {first.isTrial ? "🆓 " : ""}{first.code} {first.flag} (service:view:<id>) — handled in handlers.ts:2492 ↺
│  │  │  ├─ {second.status === "active" ? "🟢" : "🔴"} {second.isTrial ? "🆓 " : ""}{second.code} {second.flag} (service:view:<id>) — handled in handlers.ts:2492 ↺
│  │  │  ├─ 🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1669 ↺
│  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1666
│  │  │  ├─ {fa ? «📦 سرویس‌های من» : «📦 My services»} (menu:services) — handled in handlers.ts:1672 ↺
│  │  │  ├─ {trialHome(fa)} (menu:home) — handled in handlers.ts:1666
│  │  │  ├─ 💬 پشتیبانی / 💬 Support (menu:support) — handled in handlers.ts:1724 ↺
│  │  │  ├─ {fa ? «✅ دریافت تست رایگان» : «✅ Claim free trial»} (trial:claim)
│  │  │  ├─ {trialBack(fa)} (menu:home) — handled in handlers.ts:1666
│  │  │  ├─ {fa ? «➕ شارژ کیف پول» : «➕ Add funds»} (wallet:add) — handled in card-payments.ts:554 ↺
│  │  │  ├─ {fa ? «📜 تراکنش‌ها» : «📜 Transactions»} (wallet:transactions) — handled in handlers.ts:2389 ↺
│  │  │  ├─ ⚙️ تنظیمات / ⚙️ Settings (menu:settings) — handled in handlers.ts:1754 ↺
│  │  │  ├─ 📋 دعوت‌های من (ref:list:0)
│  │  │  ├─ ↩️ بازگشت (menu:home) — handled in handlers.ts:1666
│  │  │  ├─ {KEEP_ROW}{L(language, "🏠 منوی اصلی", "🏠 Main menu")} (menu:home) — handled in handlers.ts:1666
│  │  │  ├─ {L(language, "🔙 بازگشت", "🔙 Back")} (menu:home) — handled in handlers.ts:1666
│  │  │  ├─ {fa ? «🔌 مشکل اتصال» : «🔌 Connection»} (support:subject:connection) — handled in handlers.ts:2358 ↺
│  │  │  ├─ {fa ? «📦 مشکل سرویس» : «📦 Service»} (support:subject:service) — handled in handlers.ts:2358 ↺
│  │  │  ├─ {fa ? «💳 مشکل پرداخت» : «💳 Payment»} (support:subject:payment) — handled in handlers.ts:2358 ↺
│  │  │  ├─ {fa ? «🛒 مشکل خرید» : «🛒 Purchase»} (support:subject:purchase) — handled in handlers.ts:2358 ↺
│  │  │  ├─ {fa ? «❓ سایر موارد» : «❓ Other»} (support:subject:other) — handled in handlers.ts:2358 ↺
│  │  │  ├─ {(fa ? "📋 درخواست‌های من" : "📋 My requests")}{(activeTickets > 0 ? ` (${new Intl.NumberFormat(fa ? "fa-IR" : "en-US").format(activeTickets)})` : "")} (menu:tickets) — handled in handlers.ts:1745 ↺
│  │  │  ├─ {fa ? «↩️ بازگشت» : «↩️ Back»} (menu:home) — handled in handlers.ts:1666
│  │  │  ├─ {fa ? «🏠 منوی اصلی» : «🏠 Main menu»} (menu:home) — handled in handlers.ts:1666
│  │  │  ├─ {fa ? «🌐 تغییر زبان» : «🌐 Change language»} (settings:language) — handled in handlers.ts:2422 ↺
│  │  │  ├─ {fa ? «🔔 اعلان سرویس» : «🔔 Service alerts»} (settings:toggle:service) — handled in handlers.ts:2427 ↺
│  │  │  ├─ {fa ? «💳 اعلان پرداخت» : «💳 Payment alerts»} (settings:toggle:payment) — handled in handlers.ts:2427 ↺
│  │  │  └─ {fa ? «📅 اعلان انقضا» : «📅 Expiry alerts»} (settings:toggle:expiry) — handled in handlers.ts:2427 ↺
│  │  ├─ {L(language, "💬 ثبت درخواست", "💬 Submit a request")} (menu:support) — handled in handlers.ts:1724 ↺
│  │  ├─ {L(language, "◀️ قبلی", "◀️ Previous")} (ticket:list:<1>) — handled in handlers.ts:2363 ↺
│  │  ├─ {L(language, "بعدی ▶️", "Next ▶️")} (ticket:list:<1>) — handled in handlers.ts:2363 ↺
│  │  └─ {L(language, "🏠 منوی اصلی", "🏠 Main menu")} (menu:home) — handled in handlers.ts:1666
│  ├─ {fa ? «↩️ بازگشت» : «↩️ Back»} (menu:home) — handled in handlers.ts:1666
│  └─ {fa ? «🏠 منوی اصلی» : «🏠 Main menu»} (menu:home) — handled in handlers.ts:1666
├─ 🎁 دعوت دوستان / 🎁 Invite friends (menu:referrals) — handled in handlers.ts:1703
│  ├─ 📋 دعوت‌های من (ref:list:0)
│  └─ ↩️ بازگشت (menu:home) — handled in handlers.ts:1666
├─ 📱 راهنمای اتصال / 📲 Connection guide (menu:guide) — handled in handlers.ts:1721
├─ 💳 کیف پول / 💳 Wallet (menu:wallet) — handled in handlers.ts:1678
│  ├─ {fa ? «➕ شارژ کیف پول» : «➕ Add funds»} (wallet:add) — handled in card-payments.ts:554 ↺
│  ├─ {fa ? «📜 تراکنش‌ها» : «📜 Transactions»} (wallet:transactions) — handled in handlers.ts:2389 ↺
│  └─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1666
├─ 🧪 تست رایگان / 🆓 Free trial (menu:menuTrial) — handled in handlers.ts:2370
│  ├─ 🇮🇷 فارسی (language:fa) — handled in handlers.ts:2298 ↺
│  ├─ 🇬🇧 English (language:en) — handled in handlers.ts:2299 ↺
│  ├─ ✅ قوانین را می‌پذیرم (terms:accept)
│  ├─ {servers[i]!.flag} {servers[i]!.name} (buy:server:<id>) — handled in handlers.ts:1080 ↺
│  ├─ {second.flag} {second.name} (buy:server:<id>) — handled in handlers.ts:1080 ↺
│  ├─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1666
│  ├─ ❌ لغو / ❌ Cancel (buy:cancel) — handled in handlers.ts:987
│  ├─ {first.status === "active" ? "🟢" : "🔴"} {first.isTrial ? "🆓 " : ""}{first.code} {first.flag} (service:view:<id>) — handled in handlers.ts:2492 ↺
│  ├─ {second.status === "active" ? "🟢" : "🔴"} {second.isTrial ? "🆓 " : ""}{second.code} {second.flag} (service:view:<id>) — handled in handlers.ts:2492 ↺
│  ├─ 🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1669 ↺
│  ├─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1666
│  ├─ {fa ? «📦 سرویس‌های من» : «📦 My services»} (menu:services) — handled in handlers.ts:1672 ↺
│  ├─ {trialHome(fa)} (menu:home) — handled in handlers.ts:1666
│  ├─ 💬 پشتیبانی / 💬 Support (menu:support) — handled in handlers.ts:1724 ↺
│  ├─ {fa ? «✅ دریافت تست رایگان» : «✅ Claim free trial»} (trial:claim)
│  ├─ {trialBack(fa)} (menu:home) — handled in handlers.ts:1666
│  ├─ {fa ? «➕ شارژ کیف پول» : «➕ Add funds»} (wallet:add) — handled in card-payments.ts:554 ↺
│  ├─ {fa ? «📜 تراکنش‌ها» : «📜 Transactions»} (wallet:transactions) — handled in handlers.ts:2389 ↺
│  ├─ ⚙️ تنظیمات / ⚙️ Settings (menu:settings) — handled in handlers.ts:1754 ↺
│  ├─ 📋 دعوت‌های من (ref:list:0)
│  ├─ ↩️ بازگشت (menu:home) — handled in handlers.ts:1666
│  ├─ {KEEP_ROW}{L(language, "🏠 منوی اصلی", "🏠 Main menu")} (menu:home) — handled in handlers.ts:1666
│  ├─ {L(language, "🔙 بازگشت", "🔙 Back")} (menu:home) — handled in handlers.ts:1666
│  ├─ {fa ? «🔌 مشکل اتصال» : «🔌 Connection»} (support:subject:connection) — handled in handlers.ts:2358 ↺
│  ├─ {fa ? «📦 مشکل سرویس» : «📦 Service»} (support:subject:service) — handled in handlers.ts:2358 ↺
│  ├─ {fa ? «💳 مشکل پرداخت» : «💳 Payment»} (support:subject:payment) — handled in handlers.ts:2358 ↺
│  ├─ {fa ? «🛒 مشکل خرید» : «🛒 Purchase»} (support:subject:purchase) — handled in handlers.ts:2358 ↺
│  ├─ {fa ? «❓ سایر موارد» : «❓ Other»} (support:subject:other) — handled in handlers.ts:2358 ↺
│  ├─ {(fa ? "📋 درخواست‌های من" : "📋 My requests")}{(activeTickets > 0 ? ` (${new Intl.NumberFormat(fa ? "fa-IR" : "en-US").format(activeTickets)})` : "")} (menu:tickets) — handled in handlers.ts:1745 ↺
│  ├─ {fa ? «↩️ بازگشت» : «↩️ Back»} (menu:home) — handled in handlers.ts:1666
│  ├─ {fa ? «🏠 منوی اصلی» : «🏠 Main menu»} (menu:home) — handled in handlers.ts:1666
│  ├─ {supportStatus(ticket.status, language)[0]} {supportType(ticket.subject, language).slice(0, 40)} · {relativeTime(ticket.createdAt, language)} (ticket:view:<id>) — handled in handlers.ts:2363 ↺
│  ├─ {L(language, "💬 ثبت درخواست", "💬 Submit a request")} (menu:support) — handled in handlers.ts:1724 ↺
│  ├─ {L(language, "◀️ قبلی", "◀️ Previous")} (ticket:list:<1>) — handled in handlers.ts:2363 ↺
│  ├─ {L(language, "بعدی ▶️", "Next ▶️")} (ticket:list:<1>) — handled in handlers.ts:2363 ↺
│  ├─ {L(language, "🏠 منوی اصلی", "🏠 Main menu")} (menu:home) — handled in handlers.ts:1666
│  ├─ {fa ? «🌐 تغییر زبان» : «🌐 Change language»} (settings:language) — handled in handlers.ts:2422 ↺
│  ├─ {fa ? «🔔 اعلان سرویس» : «🔔 Service alerts»} (settings:toggle:service) — handled in handlers.ts:2427 ↺
│  ├─ {fa ? «💳 اعلان پرداخت» : «💳 Payment alerts»} (settings:toggle:payment) — handled in handlers.ts:2427 ↺
│  └─ {fa ? «📅 اعلان انقضا» : «📅 Expiry alerts»} (settings:toggle:expiry) — handled in handlers.ts:2427 ↺
├─ 📦 سرویس‌های من / 📦 My services (menu:services) — handled in handlers.ts:1672 ↺
└─ 🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1669 ↺
```

## 2. Navigation Tree — Admin Side

Admin entry: `/admin` command or the admin button (only for IDs in `adminTelegramIds()`, including 8461877328). Root keyboard = `adminMenuKeyboard()` in admin.ts. The admin router `route()` switches on the second callback segment (`admin:<a>:<b>:<c>`), so every `admin:<a>:…` button is handled by that `case`.

```
⚙️ Admin Panel (adminMenuKeyboard)
├─ 🔍 جست‌وجو (admin:search) — handled in admin.ts:6341
│  ├─ 👥 کاربر (admin:usearch) — handled in admin.ts:6383
│  ├─ 📦 سرویس / سفارش (admin:ssearch) — handled in admin.ts:6644
│  └─ ↩️ بازگشت (admin:home) — handled in admin.ts:6338
├─ 👤 کاربران (admin:users) — handled in admin.ts:6380
│  ├─ 🔎 جستجوی کاربر (admin:usearch) — handled in admin.ts:6383 ↺
│  ├─ 🟢 کاربران فعال (admin:ul:active:0) — handled in admin.ts:6386
│  │  ├─ {userItemLabel(`${u.firstName}${u.lastName ? " " + u.lastName : ""}`)} (admin:u:<id>) — handled in admin.ts:6389
│  │  │  ├─ 📦 سرویس‌ها (admin:us:<id>:0) — handled in admin.ts:6395
│  │  │  │  ├─ {serviceItemLabel(s.publicId)} (admin:s:<id>) — handled in admin.ts:6651
│  │  │  │  └─ ↩️ بازگشت (admin:u:<id>) — handled in admin.ts:6389 ↺
│  │  │  ├─ 👛 کیف پول (admin:uw:<id>) — handled in admin.ts:6398
│  │  │  │  ├─ ➕ افزایش موجودی (admin:wadd:<id>:+) — handled in admin.ts:6549
│  │  │  │  ├─ ➖ کاهش موجودی (admin:wadd:<id>:-) — handled in admin.ts:6549
│  │  │  │  ├─ 🧾 تاریخچه (admin:ut:<id>:0) — handled in admin.ts:6401
│  │  │  │  └─ ↩️ بازگشت (admin:u:<id>) — handled in admin.ts:6389 ↺
│  │  │  ├─ 🧾 تراکنش‌ها (admin:ut:<id>:0) — handled in admin.ts:6401
│  │  │  │  ├─ 👤 پروفایل کاربر (admin:u:<profileOf>) — handled in admin.ts:6389
│  │  │  │  └─ {txRowLabel(t)} (admin:tx:<id>) — handled in admin.ts:7377
│  │  │  ├─ 🎁 دعوت‌ها (admin:ur:<id>:0) — handled in admin.ts:6415
│  │  │  │  ├─ {userItemLabel(nm.get(x.referred_user_id) ?? "#" + x.referred_user_id)} (admin:u:<referred_user_id>) — handled in admin.ts:6389
│  │  │  │  └─ ↩️ بازگشت (admin:u:<id>) — handled in admin.ts:6389 ↺
│  │  │  ├─ ⚙️ عملیات کاربر (admin:ua:<id>) — handled in admin.ts:6392
│  │  │  │  ├─ ✏️ ویرایش زبان (admin:ulang:<id>) — handled in admin.ts:6418
│  │  │  │  ├─ ✉️ ارسال پیام (admin:um:<id>) — handled in admin.ts:6439
│  │  │  │  ├─ 🔓 رفع مسدودی (admin:uub:<id>) — handled in admin.ts:6454
│  │  │  │  ├─ 🚫 مسدود کردن (admin:ub:<id>) — handled in admin.ts:6453
│  │  │  │  └─ ↩️ بازگشت (admin:u:<id>) — handled in admin.ts:6389 ↺
│  │  │  └─ ↩️ بازگشت (admin:users) — handled in admin.ts:6380 ↺
│  │  └─ ↩️ بازگشت (admin:users) — handled in admin.ts:6380 ↺
│  ├─ ⚪ کاربران مسدود (admin:ul:blocked:0) — handled in admin.ts:6386
│  │  ├─ {userItemLabel(`${u.firstName}${u.lastName ? " " + u.lastName : ""}`)} (admin:u:<id>) — handled in admin.ts:6389 ↺
│  │  └─ ↩️ بازگشت (admin:users) — handled in admin.ts:6380 ↺
│  ├─ 🆕 کاربران جدید (admin:ul:new:0) — handled in admin.ts:6386
│  │  ├─ {userItemLabel(`${u.firstName}${u.lastName ? " " + u.lastName : ""}`)} (admin:u:<id>) — handled in admin.ts:6389 ↺
│  │  └─ ↩️ بازگشت (admin:users) — handled in admin.ts:6380 ↺
│  └─ ↩️ بازگشت (admin:home) — handled in admin.ts:6338
├─ 📦 سرویس‌ها (admin:svcs) — handled in admin.ts:6641
│  ├─ 🔎 جستجوی سرویس (admin:ssearch) — handled in admin.ts:6644 ↺
│  ├─ 🟢 فعال (admin:sl:active:0) — handled in admin.ts:6647
│  │  └─ {serviceItemLabel(s.publicId)} (admin:s:<id>) — handled in admin.ts:6651
│  │     ├─ 👤 اطلاعات کاربر (admin:su:<id>) — handled in admin.ts:6654
│  │     │  ├─ 📦 سرویس‌ها (admin:us:<id>:0) — handled in admin.ts:6395 ↺
│  │     │  ├─ 👛 کیف پول (admin:uw:<id>) — handled in admin.ts:6398 ↺
│  │     │  ├─ 🧾 تراکنش‌ها (admin:ut:<id>:0) — handled in admin.ts:6401 ↺
│  │     │  ├─ 🎁 دعوت‌ها (admin:ur:<id>:0) — handled in admin.ts:6415 ↺
│  │     │  ├─ ⚙️ عملیات کاربر (admin:ua:<id>) — handled in admin.ts:6392 ↺
│  │     │  └─ ↩️ بازگشت (admin:users) — handled in admin.ts:6380 ↺
│  │     ├─ 📶 مصرف (admin:susage:<id>) — handled in admin.ts:6669
│  │     │  ├─ 🩺 سلامت سرور (admin:xtest:<serverId>) — handled in admin.ts:7084
│  │     │  ├─ 🔄 تلاش مجدد (admin:<a>:<b>) — handled in admin-permissions.ts:120
│  │     │  ├─ ↩️ بازگشت (admin:s:<b>) — handled in admin.ts:6651
│  │     │  └─ {a === "ssync" ? «🔄 بروزرسانی» : «🔄 بروزرسانی»} (admin:<a>:<b>) — handled in admin-permissions.ts:120
│  │     ├─ 🔗 وضعیت 3X-UI (admin:s3x:<id>) — handled in admin.ts:6671
│  │     │  ├─ 🩺 سلامت سرور (admin:xtest:<serverId>) — handled in admin.ts:7084
│  │     │  ├─ 🔄 تلاش مجدد (admin:<a>:<b>) — handled in admin-permissions.ts:120
│  │     │  ├─ ↩️ بازگشت (admin:s:<b>) — handled in admin.ts:6651
│  │     │  └─ {a === "ssync" ? «🔄 بروزرسانی» : «🔄 بروزرسانی»} (admin:<a>:<b>) — handled in admin-permissions.ts:120
│  │     ├─ 🔄 همگام‌سازی (admin:ssync:<id>) — handled in admin.ts:6670
│  │     │  ├─ 🩺 سلامت سرور (admin:xtest:<serverId>) — handled in admin.ts:7084
│  │     │  ├─ 🔄 تلاش مجدد (admin:<a>:<b>) — handled in admin-permissions.ts:120
│  │     │  ├─ ↩️ بازگشت (admin:s:<b>) — handled in admin.ts:6651
│  │     │  └─ {a === "ssync" ? «🔄 بروزرسانی» : «🔄 بروزرسانی»} (admin:<a>:<b>) — handled in admin-permissions.ts:120
│  │     ├─ 🔗 ارسال دوباره لینک اشتراک (admin:sresend:<id>) — handled in admin.ts:7213
│  │     │  ├─ {KEEP_ROW}↩️ بازگشت (admin:s:<id>) — handled in admin.ts:6651 ↺
│  │     │  ├─ {KEEP_ROW}⏸ توقف سرویس (admin:sstop:<id>) — handled in admin.ts:6849
│  │     │  ├─ ♻️ تمدید سرویس (admin:sren:<id>) — handled in admin.ts:6738
│  │     │  ├─ {KEEP_ROW}🗑 حذف سرویس (admin:sdel:<id>) — handled in admin.ts:6850
│  │     │  └─ ↩️ بازگشت (admin:s:<id>) — handled in admin.ts:6651 ↺
│  │     ├─ ⚙️ عملیات سرویس (admin:sact:<id>) — handled in admin.ts:6661
│  │     │  ├─ {KEEP_ROW}↩️ بازگشت (admin:s:<id>) — handled in admin.ts:6651 ↺
│  │     │  ├─ {KEEP_ROW}⏸ توقف سرویس (admin:sstop:<id>) — handled in admin.ts:6849
│  │     │  ├─ ♻️ تمدید سرویس (admin:sren:<id>) — handled in admin.ts:6738
│  │     │  ├─ {KEEP_ROW}🗑 حذف سرویس (admin:sdel:<id>) — handled in admin.ts:6850
│  │     │  └─ ↩️ بازگشت (admin:s:<id>) — handled in admin.ts:6651 ↺
│  │     └─ ↩️ بازگشت (admin:svcs) — handled in admin.ts:6641 ↺
│  ├─ ⌛ منقضی (admin:sl:expired:0) — handled in admin.ts:6647
│  │  └─ {serviceItemLabel(s.publicId)} (admin:s:<id>) — handled in admin.ts:6651 ↺
│  ├─ 🟡 در حال پردازش (admin:sl:provisioning:0) — handled in admin.ts:6647
│  │  └─ {serviceItemLabel(s.publicId)} (admin:s:<id>) — handled in admin.ts:6651 ↺
│  └─ ↩️ بازگشت (admin:home) — handled in admin.ts:6338
├─ 🛒 سفارش‌ها (admin:ord) — handled in admin.ts:7384
│  ├─ 📋 همه سفارش‌ها (admin:ol:all:0) — handled in admin.ts:7387
│  │  ├─ {orderItemLabel(s.publicId, s.status)} (admin:o:<id>) — handled in admin.ts:7390
│  │  │  ├─ 📦 جزئیات سرویس (admin:s:<id>) — handled in admin.ts:6651 ↺
│  │  │  ├─ ↩️ لغو و بازگشت وجه (admin:ocan:<id>) — handled in admin.ts:7393
│  │  │  └─ ↩️ بازگشت (admin:ord) — handled in admin.ts:7384 ↺
│  │  └─ ↩️ بازگشت (admin:ord) — handled in admin.ts:7384 ↺
│  ├─ 💵 پرداخت‌شده (admin:ol:paid:0) — handled in admin.ts:7387
│  │  ├─ {orderItemLabel(s.publicId, s.status)} (admin:o:<id>) — handled in admin.ts:7390 ↺
│  │  └─ ↩️ بازگشت (admin:ord) — handled in admin.ts:7384 ↺
│  ├─ 🟡 در حال پردازش (admin:ol:provisioning:0) — handled in admin.ts:7387
│  │  ├─ {orderItemLabel(s.publicId, s.status)} (admin:o:<id>) — handled in admin.ts:7390 ↺
│  │  └─ ↩️ بازگشت (admin:ord) — handled in admin.ts:7384 ↺
│  ├─ 🔴 ناموفق (admin:ol:failed:0) — handled in admin.ts:7387
│  │  ├─ {orderItemLabel(s.publicId, s.status)} (admin:o:<id>) — handled in admin.ts:7390 ↺
│  │  └─ ↩️ بازگشت (admin:ord) — handled in admin.ts:7384 ↺
│  └─ ↩️ بازگشت (admin:home) — handled in admin.ts:6338
├─ 💰 مالی (admin:fin) — handled in admin.ts:7312
│  ├─ {KEEP_ROW}💳 پرداخت‌ها (admin:fpay:0) — handled in admin.ts:7370
│  │  ├─ {KEEP_ROW}🟡 در انتظار (admin:fpay:pending:0) — handled in admin.ts:7370
│  │  │  ├─ ✅ تأییدشده (admin:fpay:approved:0) — handled in admin.ts:7370
│  │  │  │  ├─ {KEEP_ROW}🟡 در انتظار (admin:fpay:pending:0) — handled in admin.ts:7370 ↺
│  │  │  │  ├─ {KEEP_ROW}🔴 ردشده (admin:fpay:rejected:0) — handled in admin.ts:7370
│  │  │  │  ├─ همه (admin:fpay:0) — handled in admin.ts:7370 ↺
│  │  │  │  ├─ {KEEP_ROW}{paymentListLabel(p.status, p.public_id)} (admin:pay:<id>) — handled in admin-permissions.ts:120
│  │  │  │  └─ ↩️ بازگشت (admin:fin) — handled in admin.ts:7312 ↺
│  │  │  ├─ {KEEP_ROW}🔴 ردشده (admin:fpay:rejected:0) — handled in admin.ts:7370
│  │  │  │  ├─ {KEEP_ROW}🟡 در انتظار (admin:fpay:pending:0) — handled in admin.ts:7370 ↺
│  │  │  │  ├─ ✅ تأییدشده (admin:fpay:approved:0) — handled in admin.ts:7370 ↺
│  │  │  │  ├─ همه (admin:fpay:0) — handled in admin.ts:7370 ↺
│  │  │  │  ├─ {KEEP_ROW}{paymentListLabel(p.status, p.public_id)} (admin:pay:<id>) — handled in admin-permissions.ts:120
│  │  │  │  └─ ↩️ بازگشت (admin:fin) — handled in admin.ts:7312 ↺
│  │  │  ├─ همه (admin:fpay:0) — handled in admin.ts:7370 ↺
│  │  │  ├─ {KEEP_ROW}{paymentListLabel(p.status, p.public_id)} (admin:pay:<id>) — handled in admin-permissions.ts:120
│  │  │  └─ ↩️ بازگشت (admin:fin) — handled in admin.ts:7312 ↺
│  │  ├─ ✅ تأییدشده (admin:fpay:approved:0) — handled in admin.ts:7370 ↺
│  │  ├─ {KEEP_ROW}🔴 ردشده (admin:fpay:rejected:0) — handled in admin.ts:7370 ↺
│  │  ├─ {KEEP_ROW}{paymentListLabel(p.status, p.public_id)} (admin:pay:<id>) — handled in admin-permissions.ts:120 ↺
│  │  └─ ↩️ بازگشت (admin:fin) — handled in admin.ts:7312 ↺
│  ├─ 🧾 تراکنش‌ها (admin:ftx:0) — handled in admin.ts:7357
│  │  ├─ 👤 پروفایل کاربر (admin:u:<profileOf>) — handled in admin.ts:6389
│  │  │  ├─ 📦 سرویس‌ها (admin:us:<id>:0) — handled in admin.ts:6395 ↺
│  │  │  ├─ 👛 کیف پول (admin:uw:<id>) — handled in admin.ts:6398 ↺
│  │  │  ├─ 🧾 تراکنش‌ها (admin:ut:<id>:0) — handled in admin.ts:6401 ↺
│  │  │  ├─ 🎁 دعوت‌ها (admin:ur:<id>:0) — handled in admin.ts:6415 ↺
│  │  │  ├─ ⚙️ عملیات کاربر (admin:ua:<id>) — handled in admin.ts:6392 ↺
│  │  │  └─ ↩️ بازگشت (admin:users) — handled in admin.ts:6380 ↺
│  │  └─ {txRowLabel(t)} (admin:tx:<id>) — handled in admin.ts:7377
│  │     ├─ 👤 اطلاعات کاربر (admin:u:<userId>) — handled in admin.ts:6389
│  │     │  ├─ 📦 سرویس‌ها (admin:us:<id>:0) — handled in admin.ts:6395 ↺
│  │     │  ├─ 👛 کیف پول (admin:uw:<id>) — handled in admin.ts:6398 ↺
│  │     │  ├─ 🧾 تراکنش‌ها (admin:ut:<id>:0) — handled in admin.ts:6401 ↺
│  │     │  ├─ 🎁 دعوت‌ها (admin:ur:<id>:0) — handled in admin.ts:6415 ↺
│  │     │  ├─ ⚙️ عملیات کاربر (admin:ua:<id>) — handled in admin.ts:6392 ↺
│  │     │  └─ ↩️ بازگشت (admin:users) — handled in admin.ts:6380 ↺
│  │     └─ ↩️ بازگشت (admin:ftx:0) — handled in admin.ts:7357 ↺
│  ├─ {KEEP_ROW}👛 کیف پول (admin:fw) — handled in admin.ts:7374
│  │  └─ ↩️ بازگشت (admin:fin) — handled in admin.ts:7312 ↺
│  ├─ ↩️ بازگشت وجه (admin:fref:0) — handled in admin.ts:7367
│  ├─ {KEEP_ROW}📈 گزارش مالی (admin:rep) — handled in admin-permissions.ts:120
│  └─ ⚙️ تنظیمات کارت (admin:paycfg) — handled in admin-permissions.ts:120
├─ 🖥 سرورها (admin:srvs) — handled in admin.ts:6937
│  ├─ 🖥️ لیست سرورها (admin:srvl) — handled in admin.ts:6940
│  │  ├─ {s.enabled ? srvState(s)[0] : "⚪"} {s.flag} {s.name} (admin:srv:<id>) — handled in admin.ts:6943
│  │  │  ├─ 👥 کاربران (admin:srvu:<id>) — handled in admin.ts:7021
│  │  │  │  ├─ {userItemLabel(nm.get(id) ?? "#" + id)} (admin:u:<id>) — handled in admin.ts:6389 ↺
│  │  │  │  └─ ↩️ بازگشت (admin:srv:<b>) — handled in admin.ts:6943
│  │  │  ├─ 📦 سرویس‌ها (admin:srvsv:<id>:0) — handled in admin.ts:7049
│  │  │  │  └─ {serviceItemLabel(s.publicId)} (admin:s:<id>) — handled in admin.ts:6651 ↺
│  │  │  ├─ 🖥 پنل 3X-UI (admin:x:<id>) — handled in admin.ts:7053
│  │  │  │  ├─ 📡 Inbounds (admin:xi:<b>) — handled in admin.ts:7079
│  │  │  │  ├─ 👤 Clients (admin:xc:<b>) — handled in admin.ts:7080
│  │  │  │  ├─ 📶 Traffic (admin:xt:<b>) — handled in admin.ts:7081
│  │  │  │  ├─ 🧪 تست اتصال (admin:xtest:<b>) — handled in admin.ts:7084
│  │  │  │  └─ ↩️ بازگشت (admin:srv:<b>) — handled in admin.ts:6943
│  │  │  ├─ 🩺 سلامت (admin:xtest:<id>) — handled in admin.ts:7084
│  │  │  │  ├─ 🔄 همگام‌سازی (admin:xtest:<b>) — handled in admin.ts:7084
│  │  │  │  ├─ ↩️ بازگشت (admin:srv:<b>) — handled in admin.ts:6943
│  │  │  │  └─ 🔄 تلاش مجدد (admin:xtest:<b>) — handled in admin.ts:7084
│  │  │  ├─ ⚙️ تنظیمات سرور (admin:srva:<id>) — handled in admin.ts:7115
│  │  │  │  ├─ {s.enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} (admin:srvtg:<id>) — handled in admin.ts:7118
│  │  │  │  ├─ {KEEP_ROW}↩️ بازگشت (admin:srv:<id>) — handled in admin.ts:6943 ↺
│  │  │  │  └─ 🗑 حذف سرور (admin:srvdel:<id>) — handled in admin.ts:7270
│  │  │  └─ ↩️ بازگشت (admin:srvl) — handled in admin.ts:6940 ↺
│  │  └─ ↩️ بازگشت (admin:srvs) — handled in admin.ts:6937 ↺
│  ├─ ➕ افزودن سرور (admin:srvadd) — handled in admin-permissions.ts:120
│  ├─ 🩺 سلامت سرورها (admin:srvh) — handled in admin.ts:6946
│  │  └─ ↩️ بازگشت (admin:srvs) — handled in admin.ts:6937 ↺
│  ├─ 🔄 همگام‌سازی (admin:srvsync) — handled in admin.ts:6971
│  │  └─ ↩️ بازگشت (admin:srvs) — handled in admin.ts:6937 ↺
│  └─ ↩️ بازگشت (admin:home) — handled in admin.ts:6338
├─ 💬 پشتیبانی (admin:spc) — handled in admin-permissions.ts:120
├─ 🎯 تشویقی (admin:growth) — handled in admin.ts:7684
│  ├─ 🎟 تخفیف‌ها (admin:dc) — handled in admin-permissions.ts:120
│  ├─ 🧪 تست رایگان (admin:tr) — handled in admin.ts:7697
│  ├─ 🎁 دعوت دوستان (admin:ref) — handled in admin.ts:7987
│  │  ├─ 👤 دعوت‌کنندگان (admin:refl) — handled in admin.ts:8033
│  │  │  ├─ 👤 {esc(nm.get(id) ?? "#" + id)}: {fa(cnt)} دعوت (admin:u:<id>) — handled in admin.ts:6389 ↺
│  │  │  └─ ↩️ بازگشت (admin:ref) — handled in admin.ts:7987 ↺
│  │  ├─ 💵 پاداش‌ها (admin:refrw:0) — handled in admin.ts:8064
│  │  │  ├─ ✅ {first(r.referrer_user_id)} ← {first(r.referred_user_id)} · {fa(Number(r.reward_amount_toman ?? 0))} (admin:ref) — handled in admin.ts:7987 ↺
│  │  │  └─ ↩️ بازگشت (admin:ref) — handled in admin.ts:7987 ↺
│  │  ├─ ⚙️ تنظیمات پاداش (admin:refset) — handled in admin.ts:7990
│  │  │  ├─ ✏️ تغییر مبلغ پاداش (admin:refsetamt) — handled in admin.ts:8027
│  │  │  ├─ {st.enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} (admin:refsettgl) — handled in admin.ts:7993
│  │  │  │  ├─ ✏️ تغییر مبلغ پاداش (admin:refsetamt) — handled in admin.ts:8027 ↺
│  │  │  │  ├─ ↩️ بازگشت (admin:ref) — handled in admin.ts:7987 ↺
│  │  │  │  └─ ⚪ تأیید غیرفعال‌سازی (admin:refsettgloff) — handled in admin.ts:8020
│  │  │  └─ ↩️ بازگشت (admin:ref) — handled in admin.ts:7987 ↺
│  │  └─ ↩️ بازگشت (admin:growth) — handled in admin.ts:7684 ↺
│  └─ ↩️ بازگشت (admin:home) — handled in admin.ts:6338
├─ 📣 اطلاع‌رسانی (admin:comms) — handled in admin.ts:7687
│  ├─ 🎉 پیام تشکر (admin:ty) — handled in admin.ts:7693
│  │  ├─ 🖼️ تغییر تصویر (admin:tyimg) — handled in admin.ts:7769
│  │  │  ├─ 🗑️ حذف تصویر (admin:tyimgdel) — handled in admin.ts:7785
│  │  │  │  ├─ 🖼️ تغییر تصویر (admin:tyimg) — handled in admin.ts:7769 ↺
│  │  │  │  ├─ 📝 ویرایش متن (admin:tytxt) — handled in admin.ts:7793
│  │  │  │  ├─ 👁️ پیش‌نمایش (admin:typrev) — handled in admin.ts:7806
│  │  │  │  ├─ ⚪ غیرفعال کردن (admin:tytg) — handled in admin.ts:7820
│  │  │  │  ├─ 🟢 فعال کردن (admin:tytg) — handled in admin.ts:7820
│  │  │  │  └─ ↩️ بازگشت (admin:comms) — handled in admin.ts:7687 ↺
│  │  │  └─ ↩️ بازگشت (admin:ty) — handled in admin.ts:7693 ↺
│  │  ├─ 📝 ویرایش متن (admin:tytxt) — handled in admin.ts:7793
│  │  ├─ 👁️ پیش‌نمایش (admin:typrev) — handled in admin.ts:7806
│  │  │  ├─ ↩️ بازگشت (admin:ty) — handled in admin.ts:7693 ↺
│  │  │  ├─ 🎁 دعوت دوستان (menu:referrals) — handled in handlers.ts:1703
│  │  │  │  ├─ 📋 دعوت‌های من (ref:list:0)
│  │  │  │  └─ ↩️ بازگشت (menu:home) — handled in handlers.ts:1666
│  │  │  ├─ 💬 پشتیبانی (menu:support) — handled in handlers.ts:1724
│  │  │  │  ├─ {KEEP_ROW}{L(language, "🏠 منوی اصلی", "🏠 Main menu")} (menu:home) — handled in handlers.ts:1666
│  │  │  │  ├─ {L(language, "🔙 بازگشت", "🔙 Back")} (menu:home) — handled in handlers.ts:1666
│  │  │  │  ├─ {fa ? «🔌 مشکل اتصال» : «🔌 Connection»} (support:subject:connection) — handled in handlers.ts:2358
│  │  │  │  ├─ {fa ? «📦 مشکل سرویس» : «📦 Service»} (support:subject:service) — handled in handlers.ts:2358
│  │  │  │  ├─ {fa ? «💳 مشکل پرداخت» : «💳 Payment»} (support:subject:payment) — handled in handlers.ts:2358
│  │  │  │  ├─ {fa ? «🛒 مشکل خرید» : «🛒 Purchase»} (support:subject:purchase) — handled in handlers.ts:2358
│  │  │  │  ├─ {fa ? «❓ سایر موارد» : «❓ Other»} (support:subject:other) — handled in handlers.ts:2358
│  │  │  │  ├─ {(fa ? "📋 درخواست‌های من" : "📋 My requests")}{(activeTickets > 0 ? ` (${new Intl.NumberFormat(fa ? "fa-IR" : "en-US").format(activeTickets)})` : "")} (menu:tickets) — handled in handlers.ts:1745
│  │  │  │  ├─ {fa ? «↩️ بازگشت» : «↩️ Back»} (menu:home) — handled in handlers.ts:1666
│  │  │  │  └─ {fa ? «🏠 منوی اصلی» : «🏠 Main menu»} (menu:home) — handled in handlers.ts:1666
│  │  │  ├─ 📦 سرویس من (menu:services) — handled in handlers.ts:1672
│  │  │  │  ├─ {first.status === "active" ? "🟢" : "🔴"} {first.isTrial ? "🆓 " : ""}{first.code} {first.flag} (service:view:<id>) — handled in handlers.ts:2492
│  │  │  │  ├─ {second.status === "active" ? "🟢" : "🔴"} {second.isTrial ? "🆓 " : ""}{second.code} {second.flag} (service:view:<id>) — handled in handlers.ts:2492
│  │  │  │  ├─ 🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1669
│  │  │  │  └─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1666
│  │  │  ├─ 🖼️ تغییر تصویر (admin:tyimg) — handled in admin.ts:7769 ↺
│  │  │  ├─ 📝 ویرایش متن (admin:tytxt) — handled in admin.ts:7793 ↺
│  │  │  ├─ ⚪ غیرفعال کردن (admin:tytg) — handled in admin.ts:7820
│  │  │  │  ├─ ⚪ تأیید غیرفعال‌سازی (admin:tytgoff) — handled in admin.ts:7842
│  │  │  │  ├─ 🖼️ تغییر تصویر (admin:tyimg) — handled in admin.ts:7769 ↺
│  │  │  │  ├─ 📝 ویرایش متن (admin:tytxt) — handled in admin.ts:7793 ↺
│  │  │  │  ├─ 👁️ پیش‌نمایش (admin:typrev) — handled in admin.ts:7806 ↺
│  │  │  │  └─ ↩️ بازگشت (admin:comms) — handled in admin.ts:7687 ↺
│  │  │  ├─ 🟢 فعال کردن (admin:tytg) — handled in admin.ts:7820 ↺
│  │  │  └─ ↩️ بازگشت (admin:comms) — handled in admin.ts:7687 ↺
│  │  ├─ ⚪ غیرفعال کردن (admin:tytg) — handled in admin.ts:7820 ↺
│  │  ├─ 🟢 فعال کردن (admin:tytg) — handled in admin.ts:7820 ↺
│  │  └─ ↩️ بازگشت (admin:comms) — handled in admin.ts:7687 ↺
│  ├─ 📢 اعلان همگانی (admin:bc) — handled in admin.ts:7690
│  │  ├─ 📢 ارسال اعلان (admin:bcnew) — handled in admin.ts:7848
│  │  │  ├─ 👤 همه کاربران (admin:bca:all) — handled in admin.ts:7874
│  │  │  ├─ 📦 دارای سرویس (admin:bca:svc) — handled in admin.ts:7874
│  │  │  └─ ⚪ بدون سرویس (admin:bca:nosvc) — handled in admin.ts:7874
│  │  ├─ 📊 گزارش ارسال (admin:bcrep) — handled in admin.ts:7958
│  │  │  └─ ↩️ بازگشت (admin:bc) — handled in admin.ts:7690 ↺
│  │  └─ ↩️ بازگشت (admin:comms) — handled in admin.ts:7687 ↺
│  ├─ 📌 عضویت اجباری (admin:fc) — handled in admin-permissions.ts:120
│  └─ ↩️ بازگشت (admin:home) — handled in admin.ts:6338
└─ ⚙️ تنظیمات (admin:set) — handled in admin-permissions.ts:120
```

## 3. User-Facing Messages (messages.ts, fa + en)

Every key of the `fa` and `en` objects in `src/lib/bot/messages.ts`, in source order. Functions are shown as `(params) → text`. **Used in** lists every function that reads the key.

### 3.1 Main menu, welcome & account

#### languageTitle
**File:** `src/lib/bot/messages.ts` (fa line 135, en line 475)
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
**File:** `src/lib/bot/messages.ts` (fa line 136, en line 476)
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
**File:** `src/lib/bot/messages.ts` (fa line 137, en line 477)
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
**File:** `src/lib/bot/messages.ts` (fa line 139, en line 478)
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
**File:** `src/lib/bot/messages.ts` (fa line 140, en line 479)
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
**File:** `src/lib/bot/messages.ts` (fa line 141, en line 480)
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
**File:** `src/lib/bot/messages.ts` (fa line 142, en line 481)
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
**File:** `src/lib/bot/messages.ts` (fa line 143, en line 482)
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
**File:** `src/lib/bot/messages.ts` (fa line 144, en line 483)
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
**File:** `src/lib/bot/messages.ts` (fa line 145, en line 484)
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
**File:** `src/lib/bot/messages.ts` (fa line 146, en line 485)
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
**File:** `src/lib/bot/messages.ts` (fa line 147, en line 486)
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
**File:** `src/lib/bot/messages.ts` (fa line 148, en line 487)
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
**File:** `src/lib/bot/messages.ts` (fa line 149, en line 488)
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
**File:** `src/lib/bot/messages.ts` (fa line 171, en line 510)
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
**File:** `src/lib/bot/messages.ts` (fa line 172, en line 511)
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
**File:** `src/lib/bot/messages.ts` (fa line 173, en line 512)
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
**File:** `src/lib/bot/messages.ts` (fa line 174, en line 513)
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
**File:** `src/lib/bot/messages.ts` (fa line 175, en line 514)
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
**File:** `src/lib/bot/messages.ts` (fa line 321, en line 660)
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
**File:** `src/lib/bot/messages.ts` (fa line 188, en line 527)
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
**File:** `src/lib/bot/messages.ts` (fa line 190, en line 529)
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
**File:** `src/lib/bot/messages.ts` (fa line 192, en line 531)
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
**File:** `src/lib/bot/messages.ts` (fa line 194, en line 533)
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
**File:** `src/lib/bot/messages.ts` (fa line 196, en line 535)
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
**File:** `src/lib/bot/messages.ts` (fa line 198, en line 537)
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
**File:** `src/lib/bot/messages.ts` (fa line 206, en line 545)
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
**File:** `src/lib/bot/messages.ts` (fa line 208, en line 547)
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
**File:** `src/lib/bot/messages.ts` (fa line 210, en line 549)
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
**File:** `src/lib/bot/messages.ts` (fa line 212, en line 551)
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
**File:** `src/lib/bot/messages.ts` (fa line 214, en line 553)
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
**File:** `src/lib/bot/messages.ts` (fa line 216, en line 555)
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
**File:** `src/lib/bot/messages.ts` (fa line 224, en line 563)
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
**File:** `src/lib/bot/messages.ts` (fa line 246, en line 585)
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
**File:** `src/lib/bot/messages.ts` (fa line 264, en line 603)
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
**File:** `src/lib/bot/messages.ts` (fa line 265, en line 604)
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
**File:** `src/lib/bot/messages.ts` (fa line 266, en line 605)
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
**File:** `src/lib/bot/messages.ts` (fa line 99, en line 441)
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
**File:** `src/lib/bot/messages.ts` (fa line 184, en line 523)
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
**File:** `src/lib/bot/messages.ts` (fa line 185, en line 524)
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
**File:** `src/lib/bot/messages.ts` (fa line 186, en line 525)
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
**File:** `src/lib/bot/messages.ts` (fa line 322, en line 661)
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
**File:** `src/lib/bot/messages.ts` (fa line 334, en line 673)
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
**File:** `src/lib/bot/messages.ts` (fa line 336, en line 675)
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
**File:** `src/lib/bot/messages.ts` (fa line 200, en line 539)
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
**File:** `src/lib/bot/messages.ts` (fa line 202, en line 541)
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
**File:** `src/lib/bot/messages.ts` (fa line 204, en line 543)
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
**File:** `src/lib/bot/messages.ts` (fa line 235, en line 574)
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
**File:** `src/lib/bot/messages.ts` (fa line 276, en line 615)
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
**File:** `src/lib/bot/messages.ts` (fa line 291, en line 630)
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
**File:** `src/lib/bot/messages.ts` (fa line 293, en line 632)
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
**File:** `src/lib/bot/messages.ts` (fa line 295, en line 634)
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
**File:** `src/lib/bot/messages.ts` (fa line 297, en line 636)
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
**File:** `src/lib/bot/messages.ts` (fa line 299, en line 638)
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
**File:** `src/lib/bot/messages.ts` (fa line 301, en line 640)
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
**File:** `src/lib/bot/messages.ts` (fa line 302, en line 641)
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
**File:** `src/lib/bot/messages.ts` (fa line 307, en line 646)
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
**File:** `src/lib/bot/messages.ts` (fa line 308, en line 647)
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
**File:** `src/lib/bot/messages.ts` (fa line 310, en line 649)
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
**File:** `src/lib/bot/messages.ts` (fa line 312, en line 651)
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
**File:** `src/lib/bot/messages.ts` (fa line 314, en line 653)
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
**File:** `src/lib/bot/messages.ts` (fa line 285, en line 624)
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
**File:** `src/lib/bot/messages.ts` (fa line 286, en line 625)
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
**File:** `src/lib/bot/messages.ts` (fa line 288, en line 627)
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
**File:** `src/lib/bot/messages.ts` (fa line 289, en line 628)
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
**File:** `src/lib/bot/messages.ts` (fa line 316, en line 655)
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
**File:** `src/lib/bot/messages.ts` (fa line 317, en line 656)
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
**File:** `src/lib/bot/messages.ts` (fa line 319, en line 658)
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
**File:** `src/lib/bot/messages.ts` (fa line 320, en line 659)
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
**File:** `src/lib/bot/messages.ts` (fa line 247, en line 586)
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
**File:** `src/lib/bot/messages.ts` (fa line 249, en line 588)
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
**File:** `src/lib/bot/messages.ts` (fa line 251, en line 590)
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
**File:** `src/lib/bot/messages.ts` (fa line 252, en line 591)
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
**File:** `src/lib/bot/messages.ts` (fa line 253, en line 593)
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
**File:** `src/lib/bot/messages.ts` (fa line 255, en line 594)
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
**File:** `src/lib/bot/messages.ts` (fa line 256, en line 595)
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
**File:** `src/lib/bot/messages.ts` (fa line 258, en line 597)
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
**File:** `src/lib/bot/messages.ts` (fa line 259, en line 598)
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
**File:** `src/lib/bot/messages.ts` (fa line 261, en line 600)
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
**File:** `src/lib/bot/messages.ts` (fa line 263, en line 602)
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
**File:** `src/lib/bot/messages.ts` (fa line 304, en line 643)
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
**File:** `src/lib/bot/messages.ts` (fa line 305, en line 644)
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
**File:** `src/lib/bot/messages.ts` (fa line 150, en line 489)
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
**File:** `src/lib/bot/messages.ts` (fa line 152, en line 491)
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
**File:** `src/lib/bot/messages.ts` (fa line 153, en line 492)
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
**File:** `src/lib/bot/messages.ts` (fa line 155, en line 494)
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
**File:** `src/lib/bot/messages.ts` (fa line 165, en line 504)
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
**File:** `src/lib/bot/messages.ts` (fa line 315, en line 654)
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
**File:** `src/lib/bot/messages.ts` (fa line 337, en line 676)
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
**File:** `src/lib/bot/messages.ts` (fa line 338, en line 677)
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
**File:** `src/lib/bot/messages.ts` (fa line 340, en line 679)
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
**File:** `src/lib/bot/messages.ts` (fa line 344, en line 683)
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
**File:** `src/lib/bot/messages.ts` (fa line 345, en line 684)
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
[L162] ⚠️ لینک اشتراک این سرویس ثبت نشده است. لطفاً با پشتیبانی تماس بگیرید.
[L163] ⚠️ This service has no stored subscription link. Please contact support.
[L168] <b>{fa ? "🔗 لینک اشتراک سرویس" : "🔗 Subscription link"}</b>
[L170] <code>{escapeHtml(link)}</code>
[L173] 💡 برای کپی، روی لینک بزنید و در برنامه به‌عنوان Subscription‏ اضافه کنید.
[L174] 💡 Tap to copy and add it as a Subscription in your app.
```

#### serviceStatus()
**File:** `src/lib/bot/handlers.ts`

```
[L235] فعال
[L236] در انتظار
[L237] در حال ایجاد
[L238] ناموفق
[L239] لغوشده
[L240] منقضی
[L241] باز
[L242] در حال بررسی
[L242] In progress
[L243] در انتظار پاسخ شما
[L243] Waiting for you
[L244] رسیدگی‌شده
[L245] بسته
```

#### transactionType()
**File:** `src/lib/bot/handlers.ts`

```
[L252] افزایش موجودی
[L253] خرید سرویس
[L253] Service purchase
[L254] تمدید سرویس
[L254] Service renewal
[L255] بازگشت وجه
[L256] اصلاح موجودی
[L256] Balance adjustment
[L257] پاداش دعوت
[L257] Referral reward
```

#### TERMS_TEXT()
**File:** `src/lib/bot/handlers.ts`

```
[L264] <b>{RLM}📜 قوانین و مقررات ApexNet</b>
[L266] {RLM}سلام 👋 به ApexNet خوش آمدید.
[L268] {RLM}لطفاً پیش از شروع، موارد زیر را مطالعه کنید:
[L270] {RLM}۱. مسئولیت نحوه استفاده از سرویس بر عهده کاربر است.
[L272] {RLM}۲. استفاده هم‌زمان بیش از حد مجاز، باعث مسدود شدن خودکار سرویس می‌شود.
[L274] {RLM}۳. بازگشت وجه تا ۲۴ ساعت پس از خرید و فقط در صورت وجود مشکل فنی قابل بررسی است.
[L276] {RLM}💡 با ادامه، تأیید می‌کنید که قوانین را مطالعه کرده و پذیرفته‌اید.
```

#### sendWithoutBottomKeyboard()
**File:** `src/lib/bot/handlers.ts`

```
[L286] {RLM}⏳
```

#### sendTerms()
**File:** `src/lib/bot/handlers.ts`

```
[L302] ✅ قوانین را می‌پذیرم
```

**Buttons:**
```
[ ✅ قوانین را می‌پذیرم ] → terms:accept
```

#### home()
**File:** `src/lib/bot/handlers.ts`

```
[L349] فعال
[L352] مسدود
[L355] <b>{t.welcomeTitle}</b>

{t.welcomeBody}


[L356] 👤 {user.language === "fa" ? "شناسه کاربری" : "User ID"} : <code>{escapeHtml(user.telegramId)}</code>

[L357] 💰 {user.language === "fa" ? "موجودی حساب" : "Wallet balance"} : {formatToman(user.balanceToman, user.language)}

[L358] 📦 {user.language === "fa" ? "سرویس فعال" : "Active services"} : <code>{formatCount(activeCount, languageOf(user.language))}</code>

[L359] 🟢 {user.language === "fa" ? "وضعیت حساب" : "Account status"} : {status}


```

#### renderServices()
**File:** `src/lib/bot/handlers.ts`

```
[L385] {t.servicesTitle}

{t.servicesBody()}
[L386] {t.servicesTitle}

{t.noServices}
```

#### showServiceDetails()
**File:** `src/lib/bot/handlers.ts`

```
[L432] قابل دریافت نیست
[L433] قابل دریافت نیست
[L435] 📈 میزان مصرف:
░░░░░░░░░░ نامشخص
[L435] 📈 Usage:
░░░░░░░░░░ Unavailable
[L442] {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(daysLeft)} {language === "fa" ? "روز" : "days"}
[L450] {owned.server.location} {owned.server.flag}
```

#### renderWallet()
**File:** `src/lib/bot/handlers.ts`

```
[L470] {messages[language].walletTitle}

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
[L482] مشکل اتصال
[L482] Connection issue
[L483] مشکل سرویس
[L483] Service issue
[L484] مشکل پرداخت
[L484] Payment issue
[L485] مشکل خرید
[L485] Purchase issue
[L486] سایر موارد
```

#### discountLabel()
**File:** `src/lib/bot/handlers.ts`

```
[L542] {formatCount(v.discountCode.discountValue, language)}{language === "fa" ? "٪" : "%"}
```

#### showPurchaseReview()
**File:** `src/lib/bot/handlers.ts`

```
[L584] {language === "fa" ? server.name : server.location} {server.flag}
[L586] {formatCount(draft.durationDays, language)} {language === "fa" ? "روز" : "days"}
[L597] {formatToman(discount.discountAmountToman, language)} ({discountLabel(discount, language)})
```

#### showRenewalReview()
**File:** `src/lib/bot/handlers.ts`

```
[L644] {owned.server.location} {owned.server.flag}
[L646] {draft.durationDays} {language === "fa" ? "روز" : "days"}
```

#### handleCustomVolumeText()
**File:** `src/lib/bot/handlers.ts`

```
[L800] {server.location} {server.flag}
```

#### showTrialIntro()
**File:** `src/lib/bot/handlers.ts`

```
[L848] {formatCount(settings.durationDays, language)} {language === "fa" ? "روز" : "day(s)"}
[L849] {server.location} {server.flag}
```

#### claimTrial()
**File:** `src/lib/bot/handlers.ts`

```
[L925] {formatCount(reservation.durationDays, language)} {language === "fa" ? "روز" : "day(s)"}
[L926] {reservation.server.location} {reservation.server.flag}
```

#### handlePurchaseCallback()
**File:** `src/lib/bot/handlers.ts`

```
[L1007] {server.location} {server.flag}
[L1017] {server.location} {server.flag}
[L1058] {server.location} {server.flag}
[L1071] {server.location} {server.flag}
[L1099] {server.location} {server.flag}
[L1113] {server.location} {server.flag}
[L1153] {server.location} {server.flag}
[L1220] ➕ افزایش موجودی
[L1220] ➕ Add funds
[L1281] {server.location} {server.flag}
[L1283] {formatCount(reservation.durationDays, language)} {language === "fa" ? "روز" : "days"}
[L1290] {server.location} {server.flag}
[L1292] {formatCount(reservation.durationDays, language)} {language === "fa" ? "روز" : "days"}
[L1305] purchase-payment:{draft.idempotencyKey}
[L1359] {error.message}{(error as { detail?: string }).detail ? ` | ${(error as { detail?: string }).detail}` : ""}
[L1364] purchase-payment:{draft.idempotencyKey}
[L1373] ⚠️ ساخت سرویس ناموفق بود و بازگشت وجه نیاز به بررسی دارد. پشتیبانی را از منوی اصلی انتخاب کنید.
[L1374] ⚠️ Service creation failed and the refund needs review. Contact support from the main menu.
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
[L1387] {renewal.server.location} {renewal.server.flag}
[L1388] {renewal.durationDays} {language === "fa" ? "روز" : "days"}
```

#### handleRenewalCallback()
**File:** `src/lib/bot/handlers.ts`

```
[L1451] {owned.server.location} {owned.server.flag}
[L1521] ⚠️ سرویس در پنل واقعی پیدا نشد؛ وجهی کسر نشد. برای بررسی با پشتیبانی تماس بگیرید.
[L1522] ⚠️ The service was not found in the live panel. No funds were charged. Contact support.
[L1550] ➕ افزایش موجودی
[L1550] ➕ Add funds
[L1623] ⚠️ تمدید در پنل انجام نشد؛ مبلغ رزروشده به کیف پول بازگشت.
[L1624] ⚠️ The panel did not renew the service. The reserved amount was refunded.
[L1649] ⚠️ نتیجه تمدید از پنل قابل‌تأیید نیست. برای جلوگیری از کسر یا بازگشت اشتباه وجه، مبلغ رزروشده تا بررسی دستی دست‌نخورده می‌ماند. شناسه سرویس را برای پشتیبانی ارسال کنید.
[L1650] ⚠️ The panel result could not be verified. The reserved amount is held for manual review to avoid an incorrect charge or refund. Contact support with the service ID.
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
[L1691] {t.accountTitle}

{t.accountBody(
          user.telegramId,
          formatDate(user.createdAt, language),
          activeCount,
          formatToman(user.balanceToman, language),
          referrals,
          serviceStatus(user.status, language),
        )}
[L1707] https://t.me/{me.username}?start=ref_{user.referralCode}
[L1716] {t.referralTitle}

{t.referralBody(count, link, (await getReferralSettings()).enabled)}
[L1722] {t.guideTitle}

{t.guideBody}
[L1759] فارسی
[L1762] {t.settingsTitle}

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
[L1793] {messages[language].adminTitle}

{messages[language].adminBody(
        stats.users,
        stats.services,
        stats.openTickets,
        stats.servers,
      )}
[L1809] فعال
[L1809] غیرفعال
[L1810] {server.flag} {server.name} · {status}
[L1815] 🔴 غیرفعال‌سازی
[L1816] 🔴 Disable
[L1818] 🟢 فعال‌سازی
[L1819] 🟢 Enable
[L1822] 🗑 حذف
[L1822] 🗑 Delete
[L1827] ➕ راهنمای افزودن سرور
[L1827] ➕ Add server instructions
[L1834] {server.flag} {server.name}
📍 {server.location}
💰 {formatToman(server.pricePerGbDayToman, language)} / {fa ? "گیگابایت در روز" : "GB per day"}
🩺 {server.healthStatus}
[L1838] هنوز سروری ثبت نشده است.
[L1839] No server has been configured yet.
[L1841] برای افزودن سرور، مقدار APEXNET_SERVERS_JSON را از بخش Secrets تنظیم کنید. رمز پنل پس از ورود به پایگاه داده به‌صورت رمزگذاری‌شده ذخیره می‌شود.
[L1842] To add servers, set APEXNET_SERVERS_JSON in Secrets. Panel passwords are encrypted before database storage.
[L1845] {messages[language].adminTitle}

🌍 سرورها

{lines}

🔐 {setupNote}
[L1853] ➕ افزودن سرور

تنظیم APEXNET_SERVERS_JSON را در Secrets وارد کنید. نمونه‌ی ساختار بدون اطلاعات واقعی در فایل .env.example آمده است.

⚠️ نشانی پنل باید HTTPS باشد و شناسه‌ی Inbound و قیمت واقعی وارد شود.
[L1854] ➕ Add a server

Set APEXNET_SERVERS_JSON in Secrets. A placeholder structure is documented in .env.example.

⚠️ Use an HTTPS panel URL and the real inbound ID and price.
[L1863] ✅ {ticket.subject} · {ticket.publicId}
[L1868] 🎫 {language === "fa" ? "درخواست‌های باز" : "Open support requests"}

{tickets
          .map(
            (ticket) =>
              `🎫 ${ticket.subject}\n🟢 ${serviceStatus(ticket.status, language)}\n📅 ${formatDate(ticket.createdAt, language)}\n🆔 ${ticket.publicId}`,
          )
          .join("\n\n")}
[L1874] 🎫 {language === "fa" ? "درخواست‌های باز" : "Open support requests"}

{language === "fa" ? "درخواست بازی وجود ندارد." : "There are no open requests."}
[L1892] ✅ {language === "fa" ? "اتصال واقعی به پنل و Inbound برقرار شد." : "The panel and inbound responded successfully."}
[L1893] ⚠️ {language === "fa" ? "Inbound تنظیم‌شده در پاسخ پنل پیدا نشد." : "The configured inbound was not found in the panel response."}
[L1904] ⚠️ {language === "fa" ? "اتصال به پنل ناموفق بود. تنظیمات و دسترسی شبکه را بررسی کنید." : "The panel connection failed. Check the URL, credentials, and network access."}
[L1919] ⚠️ برای فعال‌سازی، ابتدا اتصال واقعی سرور را با گزینه‌ی آزمون بررسی کنید.
[L1920] ⚠️ Run a successful connection test before enabling this server.
[L1928] ✅ {server.name} · {enable ? (language === "fa" ? "فعال شد" : "enabled") : language === "fa" ? "غیرفعال شد" : "disabled"}
[L1940] ✅ {language === "fa" ? "سرور حذف شد." : "Server deleted."}
[L1941] ⚠️ {language === "fa" ? "این سرور سرویس ثبت‌شده دارد و قابل حذف نیست." : "This server has recorded services and cannot be deleted."}
[L1953] ✅ {language === "fa" ? "درخواست رسیدگی‌شده علامت خورد." : "Support request marked as resolved."}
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
[L1965] 🏠 منوی اصلی
[L1965] 🏠 Main menu
```

#### registerBotHandlers()
**File:** `src/lib/bot/handlers.ts`

```
[L2017] ⚠️ باز کردن پنل مدیریت با خطا مواجه شد. دوباره تلاش کنید.
[L2031] برای شروع /start را بفرستید.
[L2036] ⛔ حساب شما مسدود شده است. برای پیگیری با پشتیبانی تماس بگیرید.
[L2040] ⚠️ برای استفاده از ربات، ابتدا باید قوانین را بپذیرید.
[L2049] command_{name}
[L2059] Your Telegram ID: {ctx.from.id}
[L2060] 🆔 شناسه تلگرام شما : {ctx.from.id}
[L2115] ⚠️ عملیات با خطا مواجه شد. دوباره تلاش کنید.
[L2144] ⛔ حساب شما مسدود شده است. برای پیگیری با پشتیبانی تماس بگیرید.
[L2148] ⚠️ برای استفاده از ربات، ابتدا باید قوانین را بپذیرید.
[L2175] ⚠️ عملیات با خطا مواجه شد. دوباره تلاش کنید.
[L2245] برای شروع از /start استفاده کنید.
[L2246] Use /start to open ApexNet.
[L2347] ⚠️ برای استفاده از ربات، ابتدا باید قوانین را بپذیرید.
[L2353] ⛔ حساب شما مسدود شده است. برای پیگیری با پشتیبانی تماس بگیرید.
[L2397] {sign}{formatToman(Math.abs(transaction.amountToman), language)}
[L2403] هنوز تراکنشی ثبت نشده است.
[L2404] No transactions have been recorded yet.
[L2407] {messages[language].transactionsTitle}

{body}
[L2442] {messages[language].settingsTitle}

{messages[language].settingsBody(
              language === "fa" ? "فارسی" : "English",
              refreshed.serviceNotifications ? on : off,
              refreshed.paymentNotifications ? on : off,
              refreshed.expiryNotifications ? on : off,
            )}
[L2488] service:{alertAction[1] === "rn" ? "renew" : "usage"}:{id}
[L2538] {owned.server.location} {owned.server.flag}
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
[L187] {fa(v)} تومان
```

#### gbOf()
**File:** `src/lib/bot/admin.ts`

```
[L188] {FA_DEC.format(bytes / 1024 ** 3)} GB
```

#### serviceBytes()
**File:** `src/lib/bot/admin.ts`

```
[L193] {SERVICE_VOLUME.format(bytes / 1024 ** 3)} گیگابایت
[L194] {SERVICE_VOLUME.format(bytes / 1024 ** 2)} مگابایت
```

#### serviceVolume()
**File:** `src/lib/bot/admin.ts`

```
[L195] {SERVICE_VOLUME.format(s.volumeGb)} گیگابایت
```

#### code()
**File:** `src/lib/bot/admin.ts`

```
[L201] <code>{esc(s)}</code>
```

#### ms()
**File:** `src/lib/bot/admin.ts`

```
[L202] {fa(v)}ms
```

#### when()
**File:** `src/lib/bot/admin.ts`

```
[L225] ‏{JDATE.format(d)} - {JTIME.format(d)}
```

#### shortWhen()
**File:** `src/lib/bot/admin.ts`

```
[L227] ‏{JSHORT.format(d)} - {JTIME.format(d)}
```

#### BACK()
**File:** `src/lib/bot/admin.ts`

```
[L237] ↩️ بازگشت
```

#### CANCEL()
**File:** `src/lib/bot/admin.ts`

```
[L238] ❌ انصراف
```

**Buttons:**
```
[ ❌ انصراف ] → admin:cancel
```

#### HOME()
**File:** `src/lib/bot/admin.ts`

```
[L239] 🏠 منوی اصلی
```

**Buttons:**
```
[ 🏠 منوی اصلی ] → admin:home
```

#### REFRESH()
**File:** `src/lib/bot/admin.ts`

```
[L240] 🔄 بروزرسانی
```

#### RETRY()
**File:** `src/lib/bot/admin.ts`

```
[L241] 🔄 تلاش مجدد
```

#### M()
**File:** `src/lib/bot/admin.ts`

```
[L284] <b>{markTitle(inner)}</b>
```

#### R()
**File:** `src/lib/bot/admin.ts`

```
[L294] {emoji} {label}: {typeof value === "number" ? fa(value) : value}
```

#### tip()
**File:** `src/lib/bot/admin.ts`

```
[L295] 💡 {t}
```

#### warn()
**File:** `src/lib/bot/admin.ts`

```
[L296] ⚠️ {t}
```

#### ACCESS_DENIED()
**File:** `src/lib/bot/admin.ts`

```
[L299] ❌ دسترسی مجاز نیست
[L300] شما اجازه دسترسی به این بخش را ندارید.
[L302] این بخش فقط برای مدیر سیستم در دسترس است.
```

#### pagerRow()
**File:** `src/lib/bot/admin.ts`

```
[L325] ◀️ قبلی
[L325] {base}:{page - 1}
[L326] بعدی ▶️
[L326] {base}:{page + 1}
```

#### countRows()
**File:** `src/lib/bot/admin.ts`

```
[L331] 🔢
[L331] تعداد کل
[L332] 📄
[L332] صفحه
[L332] {fa(page + 1)} از {fa(pages(total, size))}
```

#### MAIN()
**File:** `src/lib/bot/admin.ts`

```
[L340] 🔍 جست‌وجو
[L341] 👤 کاربران
[L342] 📦 سرویس‌ها
[L343] 🛒 سفارش‌ها
[L344] 💰 مالی
[L345] 🖥 سرورها
[L346] 💬 پشتیبانی
[L347] 🎯 تشویقی
[L348] 📣 اطلاع‌رسانی
[L349] ⚙️ تنظیمات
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
[L352] 🚪 خروج از پنل
```

**Buttons:**
```
[ 🚪 خروج از پنل ] → admin:logout
```

#### RELOCATED_LABELS()
**File:** `src/lib/bot/admin.ts`

```
[L374] 🎟 تخفیف‌ها
[L375] 🧪 تست رایگان
[L376] 🎁 دعوت‌ها
[L377] 🎉 پیام تشکر بعد از خرید
[L378] 📢 اعلان‌ها
[L379] 📌 عضویت اجباری
[L380] 👥 مدیران
[L381] 🔍 جستجو
[L382] 📈 بازاریابی و رشد
[L383] 💬 ارتباط با کاربران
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
[L576] {u.firstName}{u.lastName ? " " + u.lastName : ""}
```

#### names()
**File:** `src/lib/bot/admin.ts`

```
[L599] {r.first_name}{r.last_name ? " " + r.last_name : ""}
```

#### SVC()
**File:** `src/lib/bot/admin.ts`

```
[L603] 🟢
[L603] فعال
[L604] ⚪
[L604] منقضی
[L605] 🟡
[L605] در حال پردازش
[L606] 🟡
[L606] منتظر
[L607] 🔴
[L607] ناموفق
[L608] ⚪
[L608] متوقف
```

#### svcE()
**File:** `src/lib/bot/admin.ts`

```
[L610] ⚪
```

#### TK()
**File:** `src/lib/bot/admin.ts`

```
[L613] 🟢
[L613] باز
[L614] 🟡
[L614] در حال بررسی
[L615] 🟡
[L615] منتظر کاربر
[L616] 🟢
[L616] حل‌شده
[L617] ⚪
[L617] بسته
```

#### PRIO()
**File:** `src/lib/bot/admin.ts`

```
[L619] کم
[L619] عادی
[L619] زیاد
[L619] فوری
```

#### TXT()
**File:** `src/lib/bot/admin.ts`

```
[L621] واریز
[L622] خرید سرویس
[L623] تمدید سرویس
[L624] بازگشت وجه
[L625] اصلاح مدیر
[L626] پاداش دعوت
```

#### PAY()
**File:** `src/lib/bot/admin.ts`

```
[L629] 🟡
[L629] در انتظار
[L630] 🟢
[L630] پرداخت‌شده
[L631] 🔴
[L631] ناموفق
[L632] ⚪
[L632] منقضی
[L633] ⚪
[L633] بازگشتی
```

#### srvState()
**File:** `src/lib/bot/admin.ts`

```
[L638] ⚪
[L638] بررسی نشده
[L639] 🔴
[L639] قطع
[L641] 🟢
[L641] متصل
[L643] 🕐
[L643] بررسی نشده
[L644] 🔴
[L644] قطع
```

#### consoleText()
**File:** `src/lib/bot/admin.ts`

```
[L703] <b>⚙️ {RLM}کنسول مدیریت ApexNet</b>
[L705] {RLM}خلاصه‌ی وضعیت زنده‌ی سامانه.
[L707] {RLM}🌐 سرورها: {fa(s[0])} فعال از {fa(s[5])} ({fa(s[1])} خطای اتصال)
[L708] {RLM}👤 کاربران فعال: {fa(s[2])} عضو
[L709] {RLM}🧾 سفارش‌های در صف: {fa(s[3])}
[L710] {RLM}💰 فروش امروز: {fa(s[4])} تومان
[L711] {RLM}📈 روند ۷ روز اخیر: {weekTrend}
[L713] {RLM}{s[1] === 0 ? "🟢 وضعیت کلی: کاملاً پایدار" : "🟠 وضعیت کلی: نیازمند بررسی"}
[L715] {RLM}💡 برای مدیریت، از دکمه‌های پایین صفحه استفاده کنید.
[L717] <b>⚙️ {RLM}کنسول مدیریت ApexNet</b>

{RLM}خلاصه‌ی وضعیت زنده‌ی سامانه.

{RLM}📊 دریافت آمار زنده سامانه با خطا مواجه شد. چند لحظه بعد دوباره تلاش کنید.
```

#### usersHome()
**File:** `src/lib/bot/admin.ts`

```
[L758] 👤 مدیریت کاربران
[L759] جستجو، بررسی و مدیریت کاربران ربات.
[L762] 👤
[L762] کل کاربران
[L763] 🟢
[L763] فعال
[L764] ⚪
[L764] مسدود
[L765] 🆕
[L765] جدید ۷ روز اخیر
[L769] هنوز کاربری در سیستم ثبت نشده است.
[L771] {fa(blocked)} کاربر مسدود وجود دارد.
[L772] هیچ کاربر مسدودی وجود ندارد.
[L775] 🔎 جستجوی کاربر
[L777] 🟢 کاربران فعال
[L778] ⚪ کاربران مسدود
[L780] 🆕 کاربران جدید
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
[L787] 🔎 جستجوی کاربر
[L788] یکی از مشخصات زیر را ارسال کنید.
[L791] 🆔
[L791] شناسه تلگرام
[L792] 🆔
[L792] شناسه داخلی
[L793] 👤
[L793] نام کاربری
[L793] @username
[L794] 👤
[L794] نام یا نام خانوادگی
[L794] علی
[L797] ارقام فارسی هم پذیرفته می‌شوند.
```

#### usersList()
**File:** `src/lib/bot/admin.ts`

```
[L811] 🟢 کاربران فعال
[L813] ⚪ کاربران مسدود
[L814] 🆕 کاربران جدید
[L818] {u.firstName}{u.lastName ? " " + u.lastName : ""}
[L829] فهرست کاربران بر اساس فیلتر انتخابی.
[L832] برای مشاهده پروفایل روی نام کاربر بزنید.
[L833] کاربری در این بخش وجود ندارد.
```

**Buttons:**
```
[ {userItemLabel(`${u.firstName}${u.lastName ? " " + u.lastName : ""}`)} ] → admin:u:{u.id}
```

#### userDetail()
**File:** `src/lib/bot/admin.ts`

```
[L851] 👤 پروفایل کاربر
[L852] اطلاعات و وضعیت حساب کاربر.
[L855] 🆔
[L855] شناسه تلگرام
[L856] 👤
[L856] نام کاربری
[L856] ندارد
[L857] 👤
[L857] نام
[L858] 📅
[L858] عضویت
[L859] ⚪
[L859] 🟢
[L859] وضعیت
[L859] مسدود
[L859] فعال
[L862] 📦
[L862] سرویس‌ها
[L862] {fa(active)} فعال از {fa(total)}
[L863] 👛
[L863] موجودی کیف پول
[L864] 🎁
[L864] دعوت موفق
[L869] این کاربر مسدود است.
[L871] این کاربر هنوز سرویسی خریداری نکرده است.
[L873] این کاربر سرویس فعالی ندارد.
[L874] این کاربر سرویس فعال دارد.
[L879] 📦 سرویس‌ها
[L880] 👛 کیف پول
[L883] 🧾 تراکنش‌ها
[L884] 🎁 دعوت‌ها
[L886] ⚙️ عملیات کاربر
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
[L893] ℹ️ کاربر پیدا نشد
[L894] کاربر مورد نظر در سیستم وجود ندارد.
[L896] شناسه کاربر را بررسی کنید.
```

#### userActKb()
**File:** `src/lib/bot/admin.ts`

```
[L902] ✏️ ویرایش زبان
[L903] ✉️ ارسال پیام
[L907] 🔓 رفع مسدودی
[L908] 🚫 مسدود کردن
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
[L920] ⚙️ عملیات کاربر
[L921] عملیات مدیریتی برای {payUserName(u)}.
[L925] ⚪
[L925] 🟢
[L926] وضعیت
[L927] مسدود
[L927] فعال
[L929] 🌐
[L929] زبان
[L929] فارسی
[L932] مسدودسازی و رفع مسدودی نیاز به تأیید دارد.
```

#### userServices()
**File:** `src/lib/bot/admin.ts`

```
[L953] 📦 سرویس‌های کاربر
[L954] فهرست سرویس‌های {payUserName(u)}.
[L956] برای مشاهده جزئیات روی هر مورد بزنید.
[L956] این کاربر هنوز سرویسی ندارد.
```

**Buttons:**
```
[ {serviceItemLabel(s.publicId)} ] → admin:s:{s.id}
```

#### walletKb()
**File:** `src/lib/bot/admin.ts`

```
[L969] ➕ افزایش موجودی
[L970] ➖ کاهش موجودی
[L972] 🧾 تاریخچه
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
[L979] 👤 پروفایل کاربر
```

**Buttons:**
```
[ 👤 پروفایل کاربر ] → admin:u:{id}
```

#### userWallet()
**File:** `src/lib/bot/admin.ts`

```
[L1000] 👛 کیف پول کاربر
[L1001] وضعیت مالی {payUserName(u)}.
[L1004] 👛
[L1004] موجودی فعلی
[L1005] 💵
[L1005] مجموع واریز
[L1006] 💵
[L1006] مجموع برداشت
[L1007] 🧾
[L1007] آخرین تراکنش
[L1007] {TXT[l.type] ?? l.type} · {day(l.createdAt)}
[L1007] ندارد
[L1010] اصلاح موجودی در تاریخچه ثبت می‌شود.
```

#### TX_SHORT()
**File:** `src/lib/bot/admin.ts`

```
[L1018] 💳
[L1018] شارژ
[L1019] 🛒
[L1019] خرید
[L1020] 🔄
[L1020] تمدید
[L1021] ↩️
[L1021] بازگشت
[L1022] 🎁
[L1022] دعوت
```

#### txRowLabel()
**File:** `src/lib/bot/admin.ts`

```
[L1030] ➖
[L1030] ➕
[L1030] اصلاح
[L1031] 🧾
[L1032] {icon} {fa(Math.abs(t.amountToman))} | {label} | {short(t.createdAt)}
```

#### txListKb()
**File:** `src/lib/bot/admin.ts`

```
[L1049] ◀️ قبلی
[L1049] {opts.base}:{opts.page - 1}
[L1050] {fa(opts.page + 1)} / {fa(n)}
[L1051] بعدی ▶️
[L1051] {opts.base}:{opts.page + 1}
[L1057] 👤 پروفایل کاربر
```

**Buttons:**
```
[ 👤 پروفایل کاربر ] → admin:u:{opts.profileOf}
[ {txRowLabel(t)} ] → admin:tx:{t.id}
```

#### txList()
**File:** `src/lib/bot/admin.ts`

```
[L1087] فهرست همه‌ی تراکنش‌های مالی کاربران.
[L1088] 📄
[L1088] صفحه
[L1088] {fa(opts.page + 1)} از {fa(pages(total, TX_PAGE))}
[L1091] برای دیدن جزئیات هر تراکنش، روی آن بزنید.
[L1092] برای مشاهده جزئیات روی هر مورد بزنید.
[L1097] ℹ️ تراکنشی ثبت نشده است
[L1100] با ثبت اولین تراکنش، در همین‌جا نشان داده می‌شود.
[L1106] تراکنشی ثبت نشده است.
```

#### txDetail()
**File:** `src/lib/bot/admin.ts`

```
[L1126] ℹ️ تراکنش پیدا نشد
[L1127] تراکنش مورد نظر در سیستم وجود ندارد.
[L1129] شناسهٔ تراکنش را بررسی کنید.
[L1144] {TXT[t.type] ?? t.type} {code(s.public_id)}
[L1145] اصلاح موجودی توسط مدیر
[L1149] 🧾 جزئیات تراکنش
[L1150] اطلاعات کامل تراکنش.
[L1153] 🆔
[L1153] شناسه
[L1154] 🧾
[L1154] نوع
[L1155] 👤
[L1155] کاربر
[L1155] #{u?.telegramId ?? t.userId}
[L1156] 📅
[L1156] تاریخ
[L1157] 💵
[L1157] مبلغ
[L1158] 📝
[L1158] توضیحات
[L1161] برای بررسی سابقهٔ کامل، پروفایل کاربر را ببینید.
[L1163] 👤 اطلاعات کاربر
```

**Buttons:**
```
[ 👤 اطلاعات کاربر ] → admin:u:{t.userId}
```

#### userReferrals()
**File:** `src/lib/bot/admin.ts`

```
[L1183] 🎁 دعوت‌های کاربر
[L1184] فهرست دعوت‌های {payUserName(u)}.
[L1186] این کاربر هنوز کسی را دعوت نکرده است.
```

**Buttons:**
```
[ {userItemLabel(nm.get(x.referred_user_id) ?? "#" + x.referred_user_id)} ] → admin:u:{x.referred_user_id}
```

#### servicesHome()
**File:** `src/lib/bot/admin.ts`

```
[L1213] 📦 مدیریت سرویس‌ها
[L1214] جستجو و مدیریت سرویس‌های کاربران.
[L1217] 📦
[L1217] کل سرویس‌ها
[L1218] 🟢
[L1218] فعال
[L1219] ⌛
[L1219] منقضی
[L1220] 🟡
[L1220] در حال پردازش
[L1224] هنوز سرویسی ثبت نشده است.
[L1226] {fa(p)} سرویس در انتظار پردازش است.
[L1227] {fa(a)} سرویس فعال در سیستم وجود دارد.
[L1230] 🔎 جستجوی سرویس
[L1232] 🟢 فعال
[L1233] ⌛ منقضی
[L1235] 🟡 در حال پردازش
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
[L1266] 💳 | {r.public_id} | {PAY[r.status]?.[0] ?? "⚪"}
[L1279] 🎫 | {r.public_id}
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
[L1286] 🔎 جستجوی سرویس
[L1287] یکی از مشخصات زیر را ارسال کنید.
[L1290] 🆔
[L1290] شناسه سرویس، سفارش، پرداخت یا درخواست
[L1291] 🆔
[L1291] UUID کامل یا ۸ کاراکتر اول
[L1292] 📧
[L1292] ایمیل کلاینت
[L1292] user@apex
[L1295] شناسه را می‌توان با حروف کوچک، بدون خط تیره یا فقط با عدد هم فرستاد (مثلاً ax456566).
```

#### servicesList()
**File:** `src/lib/bot/admin.ts`

```
[L1318] 📦 سرویس‌های سرور
[L1319] {svcE(status)} سرویس‌های {status === "active" ? "فعال" : status === "expired" ? "منقضی" : "در حال پردازش"}
[L1324] فهرست سرویس‌های ثبت‌شده روی این سرور.
[L1324] فهرست سرویس‌ها بر اساس وضعیت.
[L1326] برای مشاهده جزئیات روی هر سرویس بزنید.
[L1326] سرویسی در این بخش وجود ندارد.
```

**Buttons:**
```
[ {serviceItemLabel(s.publicId)} ] → admin:s:{s.id}
```

#### serviceNotFound()
**File:** `src/lib/bot/admin.ts`

```
[L1338] ℹ️ سرویس پیدا نشد
[L1339] سرویس مورد نظر در سیستم وجود ندارد.
[L1341] شناسه سرویس را بررسی کنید.
```

#### serviceKb()
**File:** `src/lib/bot/admin.ts`

```
[L1347] 👤 اطلاعات کاربر
[L1348] 📶 مصرف
[L1351] 🔗 وضعیت 3X-UI
[L1352] 🔄 همگام‌سازی
[L1354] 🔗 ارسال دوباره لینک اشتراک
[L1355] ⚙️ عملیات سرویس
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
[L1375] 📦 جزئیات سرویس
[L1375] اطلاعات کامل و وضعیت این سرویس.
[L1377] 🆔
[L1377] شناسه
[L1378] 👤
[L1378] کاربر
[L1378] #{s.userId}
[L1379] 🖥
[L1379] سرور
[L1379] {esc(srv.flag)} {esc(srv.name)}
[L1380] وضعیت
[L1383] 📶
[L1383] حجم کل
[L1384] 📉
[L1384] مصرف‌شده
[L1385] 📈
[L1385] باقی‌مانده
[L1388] 📅
[L1388] شروع
[L1389] ⏳
[L1389] پایان
[L1390] 🕒
[L1390] مانده
[L1390] {fa(left)} روز
[L1393] 🔄
[L1393] آخرین همگام‌سازی
[L1394] 🔴
[L1394] خطا
```

#### serviceOperationsText()
**File:** `src/lib/bot/admin.ts`

```
[L1402] ⚙️ عملیات سرویس
[L1403] مدیریت سریع این سرویس.
[L1406] 🆔
[L1406] شناسه
[L1407] وضعیت
[L1408] 👤
[L1408] کاربر
[L1408] #{s.userId}
[L1409] 📶
[L1409] حجم
[L1410] 📅
[L1410] شروع
[L1411] ⏳
[L1411] انقضا
[L1416] سرویس در حال پردازش است؛ از بخش سفارش‌ها می‌توانید آن را لغو کنید.
[L1417] توقف و حذف نیاز به تأیید دارد.
```

#### serviceUsageText()
**File:** `src/lib/bot/admin.ts`

```
[L1426] {"█".repeat(filled)}{"░".repeat(10 - filled)} {fa(percent)}٪
[L1428] 📶 مصرف سرویس
[L1429] مصرف زنده این سرویس از 3X-UI.
[L1432] 🆔
[L1432] شناسه
[L1433] 📦
[L1433] حجم کل
[L1434] 📉
[L1434] مصرف‌شده
[L1435] 📈
[L1435] باقی‌مانده
[L1436] ⏳
[L1436] پایان
[L1440] اطلاعات پس از این بررسی در دیتابیس بروزرسانی شد.
```

#### connFail()
**File:** `src/lib/bot/admin.ts`

```
[L1453] ❌ اتصال برقرار نشد
[L1454] ارتباط با پنل 3X-UI برقرار نشد.
[L1456] آدرس و وضعیت سرور را بررسی کنید.
[L1459] 🩺 سلامت سرور
```

**Buttons:**
```
[ 🩺 سلامت سرور ] → admin:xtest:{serverId}
```

#### actionsKb()
**File:** `src/lib/bot/admin.ts`

```
[L1466] {KEEP_ROW}↩️ بازگشت
[L1470] {KEEP_ROW}⏸ توقف سرویس
[L1471] ♻️ تمدید سرویس
[L1475] {KEEP_ROW}🗑 حذف سرویس
[L1476] ↩️ بازگشت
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
[L1493] 🖥️ مدیریت سرورها
[L1494] مدیریت، مانیتورینگ و همگام‌سازی سرورهای 3X-UI.
[L1497] 🖥️
[L1497] کل سرورها
[L1498] 🟢
[L1498] فعال برای فروش
[L1499] 🟢
[L1499] متصل
[L1500] 🔴
[L1500] نیازمند بررسی
[L1504] هنوز سروری ثبت نشده است؛ از «➕ افزودن سرور» استفاده کنید.
[L1506] {fa(bad)} سرور نیازمند بررسی است.
[L1508] هیچ سروری برای فروش فعال نیست.
[L1509] همه سرورها متصل هستند.
[L1513] 🖥️ لیست سرورها
[L1514] ➕ افزودن سرور
[L1517] 🩺 سلامت سرورها
[L1518] 🔄 همگام‌سازی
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
[L1535] ⚪
[L1535] غیرفعال
[L1536] {esc(s.flag)} {esc(s.name)}
[L1542] 🖥️ لیست سرورها
[L1543] فهرست سرورهای 3X-UI و وضعیت اتصال آن‌ها.
[L1546] هنوز سروری ثبت نشده است.
[L1548] سرورهای قطع را بررسی کنید.
[L1549] برای مشاهده جزئیات روی هر سرور بزنید.
[L1553] {s.enabled ? srvState(s)[0] : "⚪"} {s.flag} {s.name}
```

**Buttons:**
```
[ {s.enabled ? srvState(s)[0] : "⚪"} {s.flag} {s.name} ] → admin:srv:{s.id}
```

#### serverKb()
**File:** `src/lib/bot/admin.ts`

```
[L1564] 👥 کاربران
[L1565] 📦 سرویس‌ها
[L1568] 🖥 پنل 3X-UI
[L1569] 🩺 سلامت
[L1571] ⚙️ تنظیمات سرور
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
[L1577] ℹ️ سرور پیدا نشد
[L1578] سرور مورد نظر در سیستم وجود ندارد.
[L1580] ممکن است سرور حذف شده باشد.
```

#### serverDetailView()
**File:** `src/lib/bot/admin.ts`

```
[L1588] 🟢 سالم
[L1588] ⚪ بررسی نشده
[L1588] 🔴 قطع
[L1591] 🔴 ثبت نشده
[L1593] 🟢 فعال و ثبت‌شده
[L1595] 🟡 ثبت‌شده، ولی غیرفعال
[L1596] ⚪ بررسی نشده
[L1599] ⚠️ اتصال سرور قطع است.
[L1601] اتصال این سرور هنوز بررسی نشده است؛ از «🩺 سلامت» استفاده کنید.
[L1603] ⚠️ اشتراک این سرور مشکل دارد. از «⚙️ تنظیمات سرور» بررسی کنید.
[L1605] ⚪ فروش این سرور غیرفعال است.
[L1606] سرور سالم است و آماده فروش.
[L1608] <b>{esc(s.flag)} {esc(s.name)}</b>
[L1609] اطلاعات و وضعیت سرور.
[L1612] 📍 لوکیشن: {esc(s.location)}
[L1613] 🔌 اتصال 3X-UI: {conn}
[L1614] 🛒 فروش: {s.enabled ? "🟢 فعال" : "🔴 غیرفعال"}
[L1615] 💵 قیمت: {fa(s.pricePerGbDayToman)} تومان / گیگابایت / روز
[L1618] 👥 کاربران: {fa(st.users)}
[L1619] 📦 سرویس‌های فعال: {fa(st.active)}
[L1620] 📊 مصرف: {FA_DEC.format(st.usedBytes / 1024 ** 3)} گیگابایت
[L1622] 📡 اشتراک: {sub}
[L1623] 🕒 آخرین بررسی: {s.lastHealthCheck ? when(s.lastHealthCheck) : "هرگز"}
```

#### xOverview()
**File:** `src/lib/bot/admin.ts`

```
[L1679] ⏳ در حال دریافت اطلاعات از 3X-UI
[L1679] سرور {esc(s.name)}
[L1682] 🔄 همگام‌سازی
[L1686] 🟢
[L1686] ⚪
[L1687] {code("#" + x.id)} {esc(x.remark || "بدون نام")}
[L1688] پورت {fa(x.port)}
[L1694] 📡 Inbounds
[L1695] فهرست Inboundهای سرور {esc(s.name)}.
[L1698] هیچ Inboundی در پنل ثبت نشده است.
[L1700] Inbound فروش {code("#" + s.inboundId)} در پنل وجود دارد.
[L1701] Inbound فروش {code("#" + s.inboundId)} در پنل پیدا نشد.
[L1709] 👤 Clients
[L1709] کلاینت‌های سرور {esc(s.name)}.
[L1711] 🔢
[L1711] کل کلاینت‌ها
[L1712] 🟢
[L1712] فعال
[L1713] ⚪
[L1713] غیرفعال
[L1721] 📶 Traffic
[L1721] ترافیک سرور {esc(s.name)}.
[L1723] ⬆️
[L1723] آپلود
[L1724] ⬇️
[L1724] دانلود
[L1725] 📶
[L1725] مجموع
```

**Buttons:**
```
[ 🔄 همگام‌سازی ] → admin:x{kind}:{id}
```

#### parseSubscriptionLines()
**File:** `src/lib/bot/admin.ts`

```
[L1763] دامنه اشتراک نامعتبر است.
[L1766] پورت باید عددی بین ۱ تا ۶۵۵۳۵ باشد.
[L1769] مسیر اشتراک نامعتبر است.
[L1771] بله
[L1773] خیر
[L1776] TLS باید «بله» یا «خیر» باشد.
```

#### SRV_FIXED_SUB()
**File:** `src/lib/bot/admin.ts`

```
[L1797] بله
```

#### SRV_STEP_DEF()
**File:** `src/lib/bot/admin.ts`

```
[L1834] 🖥
[L1835] نام سرور
[L1836] نام سرور را برای شناسایی بفرستید.
[L1837] نام سرور
[L1838] مثال: {code("Germany-01")}
[L1842] 📍
[L1843] لوکیشن سرور
[L1844] شهر یا کشور سرور را بفرستید.
[L1845] لوکیشن
[L1846] مثال: {code("Frankfurt")}
[L1850] 🏳️
[L1851] پرچم
[L1852] ایموجی پرچم کشور را بفرستید.
[L1853] پرچم
[L1854] مثال: 🇩🇪
[L1858] 🌐
[L1859] آدرس پنل
[L1860] آدرس کامل پنل 3X-UI را همراه با پورت بفرستید.
[L1861] آدرس پنل
[L1862] مثال: {code("https://panel.example.com:2053")}
[L1866] 👤
[L1867] نام کاربری پنل
[L1868] نام کاربری ورود به پنل را بفرستید.
[L1869] نام کاربری
[L1870] مثال: {code("admin")}
[L1874] 🔑
[L1875] رمز پنل
[L1876] رمز ورود به پنل را بفرستید.
[L1877] رمز پنل
[L1878] رمز رمزگذاری می‌شود و پیام شما بلافاصله پاک خواهد شد.
[L1882] 🔗
[L1883] دامنه اشتراک
[L1884] دامنه لینک اشتراک را بفرستید.
[L1885] دامنه اشتراک
[L1886] مثال: {code("sub.example.com")}
[L1890] 🔢
[L1891] شماره ورودی (Inbound)
[L1892] شماره Inbound مورد نظر در پنل را بفرستید.
[L1893] شماره ورودی
[L1894] مثال: {code("1")}
[L1898] 💵
[L1899] قیمت
[L1900] قیمت هر گیگابایت در روز را به تومان بفرستید.
[L1901] قیمت
[L1902] مثال: {code("150")}
```

#### srvLoc()
**File:** `src/lib/bot/admin.ts`

```
[L1905] {d.location ?? ""}{d.flag ? ` ${d.flag}` : ""}
```

#### SRV_CANCEL()
**File:** `src/lib/bot/admin.ts`

```
[L1914] ❌ انصراف
```

**Buttons:**
```
[ ❌ انصراف ] → admin:srvwx
```

#### SRV_BACK_TO_LIST()
**File:** `src/lib/bot/admin.ts`

```
[L1915] ↩️ بازگشت
```

**Buttons:**
```
[ ↩️ بازگشت ] → admin:srvs
```

#### srvCurrent()
**File:** `src/lib/bot/admin.ts`

```
[L1921] رمز قبلی ثبت شده است؛ برای حفظ آن همان رمز را دوباره بفرستید.
[L1922] مقدار فعلی: {code(def.key === "sub" && v === "-" ? "همان دامنه پنل" : String(v))} — همین را دوباره بفرستید یا مقدار جدید بدهید.
```

#### srvStepView()
**File:** `src/lib/bot/admin.ts`

```
[L1926] 🧭 مرحله: {fa(step)} از {fa(SRV_STEPS)}
[L1927] 🖥 نام سرور: انتخاب نشده
[L1929] 🖥 نام سرور: {esc(d.name)}
[L1932] 📍 لوکیشن: انتخاب نشده
[L1933] 📍 لوکیشن: {step >= 4 ? srvLoc(d) : esc(d.location)}
[L1935] {def.emoji} {def.label}: انتخاب نشده
[L1938] <b>{def.emoji} {def.title}</b>
[L1941] 💡 {srvCurrent(step, d) ?? def.hint}
[L1943] ⬅️ قبلی
[L1949] 🌐 همان دامنه پنل
```

**Buttons:**
```
[ ⬅️ قبلی ] → admin:srvwb
[ 🌐 همان دامنه پنل ] → admin:srvwd
```

#### srvConfirmView()
**File:** `src/lib/bot/admin.ts`

```
[L1955] <b>✅ بررسی نهایی</b>
[L1956] اطلاعات سرور را بررسی و تأیید کنید.
[L1958] 🖥 نام سرور: {esc(d.name)}
[L1959] 📍 لوکیشن: {srvLoc(d)}
[L1960] 🌐 آدرس پنل: {code(d.url ?? "")}
[L1961] 👤 نام کاربری: {esc(d.user)}
[L1962] 🔑 رمز پنل: ••••••••
[L1963] 🔗 دامنه اشتراک: {code(srvSubHost(d))}
[L1964] 🔢 شماره ورودی: {esc(d.inbound)}
[L1965] 💵 قیمت: {fa(d.price ?? 0)} تومان / گیگابایت / روز
[L1966] 📡 لینک اشتراک: {code(`${srvSubHost(d)}:2096/sub`)}
[L1967] 🔒 رمزنگاری: بله
[L1969] 💡 مقدارهای ثابت (پورت، مسیر، رمزنگاری) را بعداً از «⚙️ تنظیمات سرور» می‌توانید تغییر دهید.
[L1971] ✅ ثبت سرور
[L1971] ✏️ ویرایش
```

**Buttons:**
```
[ ✅ ثبت سرور ] → admin:srvwok
[ ✏️ ویرایش ] → admin:srvwe
```

#### srvAccept()
**File:** `src/lib/bot/admin.ts`

```
[L1982] ⚠️ مقدار خالی است.
[L1991] ⚠️ ایموجی پرچم بفرستید.
[L1995] ⚠️ آدرس باید با http یا https شروع شود.
[L2000] ⚠️ آدرس پنل نامعتبر است.
[L2003] ⚠️ آدرس پنل نباید شامل رمز یا پارامتر باشد.
[L2019] ⚠️ دامنه معتبر بفرستید.
[L2025] ⚠️ فقط عدد بفرستید.
[L2031] ⚠️ فقط عدد بفرستید.
```

#### srvWizardText()
**File:** `src/lib/bot/admin.ts`

```
[L2060] ℹ️ از دکمه‌های زیر پیام استفاده کنید.
```

#### srvQuickText()
**File:** `src/lib/bot/admin.ts`

```
[L2091] ⚠️ تعداد فیلدها نادرست است ({fa(parts.length)} از ۹ فیلد). {SRV_QUICK_FIELDS}
[L2100] {warning} ({SRV_STEP_DEF[step - 1]!.label})
```

#### srvSave()
**File:** `src/lib/bot/admin.ts`

```
[L2121] 🔁 تلاش دوباره
[L2125] ⏳ در حال تست اتصال
[L2125] ورود به پنل و بررسی Inbound…
[L2155] 🔴 اتصال به پنل ناموفق بود
[L2156] سرور ثبت نشد.
[L2157] ⚠️
[L2157] خطا
[L2158] اطلاعات را بررسی کنید و دوباره تلاش کنید.
[L2180] <b>✅ سرور ثبت شد</b>
[L2181] 🖥 نام سرور: {esc(d.name)}
📍 لوکیشن: {srvLoc(d)}
[L2182] 💡 می‌توانید از بخش «🖥 سرورها» آن را مدیریت کنید.
```

**Buttons:**
```
[ 🔁 تلاش دوباره ] → admin:srvwok
```

#### SRV_QUICK_FIELDS()
**File:** `src/lib/bot/admin.ts`

```
[L2190] نام | لوکیشن | پرچم | آدرس پنل | نام کاربری | رمز | دامنهٔ اشتراک (یا -) | شماره ورودی | قیمت
```

#### srvQuickPrompt()
**File:** `src/lib/bot/admin.ts`

```
[L2193] ⚡ افزودن سریع سرور
[L2194] یک خط با `|` جدا شده بفرستید؛ دقیقاً به همین ترتیب:
[L2197] مثال: {code("Germany-01 | Frankfurt | 🇩🇪 | https://panel.example.com:2053 | admin | Secret123 | - | 1 | 150")} — دامنهٔ اشتراک را «-» بگذارید تا همان آدرس پنل استفاده شود.
```

#### srvWizardRoute()
**File:** `src/lib/bot/admin.ts`

```
[L2211] ➕ افزودن سرور
[L2212] روش افزودن سرور جدید را انتخاب کنید.
[L2215] «مرحله به مرحله» شما را قدم‌به‌قدم راهنمایی می‌کند؛ «افزودن سریع» همهٔ اطلاعات را در یک خط می‌گیرد.
[L2220] 🧙 مرحله به مرحله
[L2221] ⚡ افزودن سریع
[L2230] ⚠️ حساب مدیر پیدا نشد
[L2230] ابتدا /start را ارسال کنید.
[L2238] ⚠️ حساب مدیر پیدا نشد
[L2238] ابتدا /start را ارسال کنید.
[L2252] ❌ عملیات لغو شد.
```

**Buttons:**
```
[ 🧙 مرحله به مرحله ] → admin:srvaddw
[ ⚡ افزودن سریع ] → admin:srvaq
```

#### FR()
**File:** `src/lib/bot/admin.ts`

```
[L2289] {emoji} {label} : {typeof value === "number" ? fa(value) : value}
```

#### userLink()
**File:** `src/lib/bot/admin.ts`

```
[L2293] <a href="tg://user?id={esc(u.telegramId)}">{payUserName(u)}</a>
```

#### span()
**File:** `src/lib/bot/admin.ts`

```
[L2303] {fa(m)} دقیقه
[L2305] {fa(Math.floor(m / 60))} ساعت
[L2306] {fa(Math.floor(m / 1440))} روز
```

#### financeSummaryText()
**File:** `src/lib/bot/admin.ts`

```
[L2335] 💰 مالی
[L2336] خلاصه‌ی امروز و وضعیت پرداخت‌ها.
[L2339] 💵
[L2339] فروش امروز
[L2340] 🟡
[L2340] پرداخت در انتظار
[L2340] {nOr(s.pending)} ({mOr(s.pendingAmount)})
[L2341] 👛
[L2341] مجموع کیف پول‌ها
[L2342] 🔁
[L2342] بازگشت وجه این ماه
[L2343] 📈
[L2343] روند ۷ روز اخیر
[L2348] بخشی از اطلاعات الان در دسترس نیست و با «—» نشان داده شده است. چند ثانیه بعد دوباره بروزرسانی کنید.
[L2350] پرداخت‌های در انتظار را زودتر بررسی کنید.
```

#### financeKb()
**File:** `src/lib/bot/admin.ts`

```
[L2396] {KEEP_ROW}💳 پرداخت‌ها
[L2397] 🧾 تراکنش‌ها
[L2400] {KEEP_ROW}👛 کیف پول
[L2401] ↩️ بازگشت وجه
[L2404] {KEEP_ROW}📈 گزارش مالی
[L2405] ⚙️ تنظیمات کارت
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
[L2414] 👛 کیف پول کاربران
[L2415] وضعیت کلی موجودی کیف پول‌های تمام کاربران.
[L2418] 👛
[L2418] مجموع موجودی
[L2419] 💵
[L2419] مجموع واریزی‌های امروز
[L2420] 💵
[L2420] مجموع برداشت‌های امروز
[L2423] برای شارژ یا کسر موجودی یک کاربر خاص، از پروفایل همان کاربر استفاده کنید.
```

#### refundList()
**File:** `src/lib/bot/admin.ts`

```
[L2463] ↩️ بازگشت‌های وجه
[L2464] فهرست سفارش‌هایی که لغو و مبلغشان بازگردانده شده است.
[L2467] 🔁
[L2467] بازگشت این ماه
[L2468] 📄
[L2468] صفحه
[L2468] {fa(page + 1)} از {fa(pages(total, TX_PAGE))}
[L2471] هر بازگشت وجه از طریق لغو سفارش ثبت می‌شود.
[L2474] ℹ️ هنوز بازگشت وجهی ثبت نشده است
[L2477] با لغو اولین سفارش، در همین‌جا نشان داده می‌شود.
[L2485] {KEEP_ROW}{txRowLabel(t)}
```

#### finPager()
**File:** `src/lib/bot/admin.ts`

```
[L2497] ⬅️ قبلی
[L2497] {base}:{page - 1}
[L2498] بعدی ➡️
[L2498] {base}:{page + 1}
[L2499] {KEEP_ROW}{row[0][0]}
```

#### pendingListText()
**File:** `src/lib/bot/admin.ts`

```
[L2507] ⏳ رسیدهای در انتظار
[L2508] ✅ همه‌ی رسیدها بررسی شده‌اند.
[L2510] رسید جدید که برسد، فوراً برای شما اعلان می‌آید.
[L2513] ⏳ رسیدهای در انتظار
[L2514] پرداخت‌هایی که منتظر تأیید شما هستند.
[L2515] 📥
[L2515] تعداد
[L2515] ⏱
[L2515] قدیمی‌ترین
[L2516] برای بررسی، روی رسید بزنید.
```

#### pendingList()
**File:** `src/lib/bot/admin.ts`

```
[L2555] {KEEP_ROW}{p.public_id} · {fa(Number(p.amount_toman))} · {span(new Date(p.created_at))}
```

**Buttons:**
```
[ {KEEP_ROW}{p.public_id} · {fa(Number(p.amount_toman))} · {span(new Date(p.created_at))} ] → admin:pay:{p.id}
```

#### TX_FILTERS()
**File:** `src/lib/bot/admin.ts`

```
[L2567] 🧾 تراکنش‌های امروز
[L2568] 🧾 تراکنش‌های ۷ روز اخیر
[L2569] ✅ تراکنش‌های موفق
[L2570] ❌ تراکنش‌های ناموفق
[L2572] ⏳ تراکنش‌های در انتظار
[L2575] 📆 تراکنش‌های این ماه
```

#### txEmoji()
**File:** `src/lib/bot/admin.ts`

```
[L2579] ✅
[L2581] ⏳
[L2582] ❌
```

#### transactionsSummaryText()
**File:** `src/lib/bot/admin.ts`

```
[L2585] 🧾 تراکنش‌ها
[L2586] مشاهده، جستجو و خروجی گرفتن از تراکنش‌های مالی.
[L2589] 📅
[L2589] امروز
[L2590] 🗓
[L2590] ۷ روز اخیر
[L2591] 📆
[L2591] این ماه
[L2594] برای بررسی دقیق‌تر از فیلتر یا جستجو استفاده کنید.
```

#### transactionsHomeKb()
**File:** `src/lib/bot/admin.ts`

```
[L2600] {KEEP_ROW}📅 امروز
[L2601] 🗓 ۷ روز اخیر
[L2604] {KEEP_ROW}📆 این ماه
[L2605] 🎯 بازه دلخواه
[L2608] {KEEP_ROW}🧮 فیلتر نوع
[L2609] 🔍 جستجو
[L2611] {KEEP_ROW}📤 خروجی
[L2612] {KEEP_ROW}🔙 بازگشت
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
[L2635] 🧾 تراکنش‌های کاربر
[L2638] 🧾 تراکنش‌های بازه دلخواه
[L2658] 🧾 تراکنش‌ها
[L2658] موردی با این فیلتر پیدا نشد.
[L2658] فیلتر یا بازه را عوض کنید.
[L2666] 📄
[L2666] صفحه
[L2666] {fa(page + 1)} از {fa(pages(total))}
[L2667] برای دیدن جزئیات، روی تراکنش بزنید.
[L2672] {KEEP_ROW}{txEmoji(p.status)} {p.public_id} · {fa(Number(p.amount_toman))}
```

**Buttons:**
```
[ {KEEP_ROW}{txEmoji(p.status)} {p.public_id} · {fa(Number(p.amount_toman))} ] → admin:pay:{p.id}
```

#### TX_SEARCH()
**File:** `src/lib/bot/admin.ts`

```
[L2682] 🔍 جستجوی تراکنش
[L2683] شناسه (مثل AX-482917) یا آیدی عددی کاربر را بفرستید.
[L2685] حروف کوچک و بزرگ فرقی ندارد.
```

#### TX_NOT_FOUND()
**File:** `src/lib/bot/admin.ts`

```
[L2688] ⚠️ نتیجه‌ای پیدا نشد
[L2689] شناسه یا آیدی واردشده در سیستم نیست.
[L2691] فرمت درست: AX-482917
```

#### TX_CUSTOM_PROMPT()
**File:** `src/lib/bot/admin.ts`

```
[L2694] 🎯 بازه دلخواه
[L2695] تاریخ شروع و پایان شمسی را در دو خط بفرستید.
[L2697] مثال: ۱۴۰۵/۰۹/۰۱ و در خط بعد ۱۴۰۵/۰۹/۱۲
```

#### cell()
**File:** `src/lib/bot/admin.ts`

```
[L2709] '{text}
[L2710] "{safe.replace(/"/g, '""')}"
```

#### transactionsCsv()
**File:** `src/lib/bot/admin.ts`

```
[L2715] شناسه
[L2715] تاریخ
[L2715] ساعت
[L2715] مبلغ (تومان)
[L2715] وضعیت
[L2715] روش پرداخت
```

#### exportTransactions()
**File:** `src/lib/bot/admin.ts`

```
[L2748] 📤 خروجی تراکنش‌ها
[L2749] هنوز تراکنشی برای خروجی گرفتن ثبت نشده است.
[L2751] پس از ثبت تراکنش دوباره تلاش کنید.
[L2762] 📤 خروجی تراکنش‌ها
[L2763] فهرست تراکنش‌های مالی.
[L2764] 🧾
[L2764] تعداد
[L2765] فایل را برای بررسی تراکنش‌ها نگه دارید.
```

#### REPORT_RANGES()
**File:** `src/lib/bot/admin.ts`

```
[L2774] امروز
[L2775] دیروز
[L2776] ۷ روز
[L2777] این ماه
```

#### revenueReportText()
**File:** `src/lib/bot/admin.ts`

```
[L2792] 📊 گزارش درآمد
[L2793] در این بازه پرداختی ثبت نشده است.
[L2795] بازه‌ی دیگری را امتحان کنید.
[L2799] 📊 گزارش درآمد · {label}
[L2803] 📈
[L2803] درآمد خالص
[L2803] <b>{money(net)}</b>
[L2804] 🛒
[L2804] فروش خرید جدید
[L2805] 🔄
[L2805] فروش تمدید
[L2806] 🎟
[L2806] تخفیف‌های اعمال‌شده
[L2807] ↩️
[L2807] برگشت وجه
[L2807] ‎−{fa(r.refunds)} تومان
[L2808] 🧾
[L2808] تعداد پرداخت موفق
[L2809] 💳
[L2809] شارژ کیف‌پول
[L2810] 🎁
[L2810] پاداش دعوت پرداخت‌شده
[L2815] برای بازه‌ی قبل داده‌ای برای مقایسه نیست.
[L2816] مقایسه با بازه‌ی قبل: ‎{cmp >= 0 ? "+" : "−"}{fa(Math.abs(cmp))}٪
```

#### revenueReport()
**File:** `src/lib/bot/admin.ts`

```
[L2826] 📊 گزارش درآمد
[L2827] بازه‌ی گزارش را انتخاب کنید.
[L2829] درآمد خالص = فروش منهای برگشت وجه.
[L2833] {KEEP_ROW}📅 امروز
[L2834] 🗓 دیروز
[L2837] {KEEP_ROW}📆 ۷ روز
[L2838] 🗓 این ماه
[L2881] {KEEP_ROW}📆 تغییر بازه
[L2892] ⚠️ گزارش ساخته نشد
[L2893] محاسبه با خطا روبه‌رو شد.
[L2895] چند لحظه بعد دوباره تلاش کنید.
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
[L2905] ♻️ سرویس شما تمدید شد
[L2906] سرویس شما توسط مدیریت تمدید شد. ✅
[L2909] 🆔
[L2909] شناسه سرویس
[L2910] ➕
[L2910] مدت تمدید
[L2910] {fa(days)} روز
[L2911] 📅
[L2911] پایان جدید
[L2914] می‌توانید مصرف و جزئیات سرویس را از دکمه‌های زیر ببینید.
```

#### renewalNoticeKb()
**File:** `src/lib/bot/admin.ts`

```
[L2919] {KEEP_ROW}📦 جزئیات سرویس
[L2920] 🔙 بازگشت
```

**Buttons:**
```
[ {KEEP_ROW}📦 جزئیات سرویس ] → service:view:{serviceId}
[ 🔙 بازگشت ] → menu:services
```

#### PAY_LIST_STATUS()
**File:** `src/lib/bot/admin.ts`

```
[L2926] ✅
[L2926] تأییدشده
[L2927] 🟡
[L2927] در انتظار
[L2928] 🔴
[L2928] ردشده
[L2929] 🟡
[L2929] در انتظار رسید
[L2930] ⚪
[L2930] منقضی
```

#### paymentListLabel()
**File:** `src/lib/bot/admin.ts`

```
[L2933] ⚪
[L2934] {e} | {l} | {publicId}
```

#### paymentsListText()
**File:** `src/lib/bot/admin.ts`

```
[L2945] ℹ️ پرداختی ثبت نشده است
[L2948] با ثبت اولین پرداخت کارت‌به‌کارت، در همین‌جا نشان داده می‌شود.
[L2951] 💳 پرداخت‌ها
[L2952] فهرست پرداخت‌های کارت‌به‌کارت کاربران.
[L2955] 🟡
[L2955] در انتظار
[L2956] ✅
[L2956] تأییدشده
[L2957] 🔴
[L2957] ردشده
[L2958] 📄
[L2958] صفحه
[L2958] {fa(page + 1)} از {fa(pages(total))}
[L2961] برای بررسی رسید و تأیید یا رد، روی هر پرداخت بزنید.
```

#### paymentsListKb()
**File:** `src/lib/bot/admin.ts`

```
[L2971] ⬅️ قبلی
[L2971] {base}:{page - 1}
[L2972] بعدی ➡️
[L2972] {base}:{page + 1}
[L2973] {KEEP_ROW}{pager[0][0]}
[L2976] {KEEP_ROW}🟡 در انتظار
[L2977] ✅ تأییدشده
[L2980] {KEEP_ROW}🔴 ردشده
[L2981] همه
[L2984] {KEEP_ROW}{paymentListLabel(p.status, p.public_id)}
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
[L3026] رسید نامعتبر است
[L3027] مبلغ مطابقت ندارد
[L3028] پرداخت نشده
[L3029] رسید تکراری
[L3030] واریز به کارت دیگری
```

#### adminName()
**File:** `src/lib/bot/admin.ts`

```
[L3041] {r.first_name} {r.last_name ?? ""}
```

#### payUserName()
**File:** `src/lib/bot/admin.ts`

```
[L3044] {u.firstName} {u.lastName ?? ""}
```

#### alreadyHandled()
**File:** `src/lib/bot/admin.ts`

```
[L3046] تأیید
[L3046] رد
[L3046] بررسی
[L3052] ⚠️ قبلاً رسیدگی شده
[L3053] این پرداخت را «{reviewer}» در {at} {verb} کرده است.
[L3055] برای جزئیات دوباره وارد شوید.
[L3057] 🧾 جزئیات پرداخت
```

**Buttons:**
```
[ 🧾 جزئیات پرداخت ] → admin:pay:{p.id}
```

#### paymentDetail()
**File:** `src/lib/bot/admin.ts`

```
[L3077] ℹ️ پرداخت پیدا نشد
[L3077] این پرداخت وجود ندارد.
[L3077] شناسهٔ پرداخت را بررسی کنید.
[L3082] ⚪
[L3086] 🧾 جزئیات پرداخت
[L3087] اطلاعات کامل این پرداخت کارت‌به‌کارت.
[L3090] 🆔
[L3090] پرداخت
[L3091] 👤
[L3091] کاربر
[L3092] 💰
[L3092] مبلغ
[L3093] 💳
[L3093] کارت مقصد
[L3093] {esc(card.bank)} · {last4(card.cardNumber)}
[L3094] وضعیت
[L3095] 📅
[L3095] ثبت
[L3096] 📝
[L3096] دلیل
[L3101] رسید را بررسی و تأیید یا رد کنید.
[L3102] برای بررسی سابقه، پروفایل کاربر را ببینید.
[L3108] {KEEP_ROW}✅ تأیید
[L3109] ❌ رد
[L3112] {KEEP_ROW}🖼️ مشاهده رسید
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
[L3122] ℹ️ پرداخت پیدا نشد
[L3122] این پرداخت وجود ندارد.
[L3122] شناسهٔ پرداخت را بررسی کنید.
[L3130] ⚠️ تأیید پرداخت
[L3131] لطفاً جزئیات را بررسی و تأیید کنید.
[L3134] 👤
[L3134] کاربر
[L3135] 💰
[L3135] مبلغ
[L3136] 🧾
[L3136] کد پیگیری
[L3139] با تأیید، مبلغ خودکار به کیف پول کاربر اضافه می‌شود.
[L3142] ✅ بله، تأیید می‌کنم
[L3143] ❌ انصراف
```

**Buttons:**
```
[ ✅ بله، تأیید می‌کنم ] → admin:payokc:{p.id}
[ ❌ انصراف ] → admin:pay:{p.id}
```

#### approvePayment()
**File:** `src/lib/bot/admin.ts`

```
[L3176] ✅ پرداخت تأیید شد
[L3177] مبلغ زیر به کیف پول کاربر اضافه می‌شود.
[L3180] 👤
[L3180] کاربر
[L3181] 💰
[L3181] مبلغ
[L3182] 👛
[L3182] موجودی بعد از شارژ
[L3183] 🕐
[L3183] زمان
[L3187] این عملیات در لاگ ثبت می‌شود.
[L3188] پرداخت ثبت شد ولی پیام به کاربر نرسید؛ موجودی او بدون مشکل شارژ شد.
[L3195] {KEEP_ROW}👤 پروفایل کاربر
```

**Buttons:**
```
[ {KEEP_ROW}👤 پروفایل کاربر ] → admin:u:{p.userId}
```

#### rejectPayment()
**File:** `src/lib/bot/admin.ts`

```
[L3238] ❌ پرداخت رد شد
[L3242] 👤
[L3242] کاربر
[L3243] 💰
[L3243] مبلغ
[L3244] 📝
[L3244] دلیل
[L3247] دلیل برای کاربر ارسال شد.
[L3247] پرداخت رد شد ولی پیام به کاربر نرسید.
[L3257] {KEEP_ROW}👤 پروفایل کاربر
```

**Buttons:**
```
[ {KEEP_ROW}👤 پروفایل کاربر ] → admin:u:{p.userId}
```

#### BANKS()
**File:** `src/lib/bot/admin.ts`

```
[L3264] ملی
[L3265] ملت
[L3266] صادرات
[L3267] پاسارگاد
[L3268] سامان
[L3269] سایر
```

#### maskCard()
**File:** `src/lib/bot/admin.ts`

```
[L3272] •••• {num.slice(-4).replace(/\d/g, (d) => String.fromCharCode(0x06f0 + Number(d)))}
```

#### payConfig()
**File:** `src/lib/bot/admin.ts`

```
[L3281] ⚙️ تنظیمات کارت پذیرنده
[L3282] هنوز کارتی برای دریافت پرداخت ثبت نشده است.
[L3284] با دکمهٔ زیر، کارت خود را ثبت کنید.
[L3286] ➕ ثبت کارت
[L3294] ⚙️ تنظیمات کارت پذیرنده
[L3295] اطلاعات کارت دریافت پرداخت و قوانین سفارش را مدیریت کنید.
[L3298] 💳
[L3298] شماره کارت
[L3299] 👤
[L3299] صاحب کارت
[L3300] 🟢
[L3300] ⚪
[L3300] وضعیت
[L3300] فعال
[L3300] غیرفعال
[L3301] 📉
[L3301] حداقل سفارش
[L3302] 📈
[L3302] حداکثر سفارش
[L3303] ⏳
[L3303] مهلت پرداخت
[L3303] {fa(s.windowMinutes)} دقیقه
[L3306] کاربران این کارت را برای واریز می‌بینند.
[L3310] {KEEP_ROW}✏️ ویرایش کارت
[L3312] ⚪ غیرفعال کردن
[L3313] 🟢 فعال کردن
[L3316] {KEEP_ROW}📉 حداقل
[L3317] 📈 حداکثر
[L3319] ⏳ مهلت پرداخت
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
[L3329] 💳 کارت‌ها
[L3330] کارت‌های دریافت پرداخت.
[L3331] 🔢
[L3331] تعداد
[L3332] یک کارت را انتخاب کنید.
[L3332] هنوز کارتی ثبت نشده است.
[L3336] {c.enabled ? "🟢" : "⚪"} {c.bank} · {last4(c.cardNumber)}
[L3338] ➕ افزودن کارت
```

**Buttons:**
```
[ {c.enabled ? "🟢" : "⚪"} {c.bank} · {last4(c.cardNumber)} ] → admin:card:{c.id}
[ ➕ افزودن کارت ] → admin:cardadd
```

#### cardDetail()
**File:** `src/lib/bot/admin.ts`

```
[L3347] 💳 {esc(c.bank)} · {last4(c.cardNumber)}
[L3348] 💳
[L3348] شماره کارت
[L3349] 👤
[L3349] صاحب کارت
[L3350] 🟢
[L3350] وضعیت
[L3350] فعال
[L3350] غیرفعال
[L3351] 💰
[L3351] دریافتی کل
[L3352] 🧾
[L3352] تعداد پرداخت
[L3356] ✏️ ویرایش
[L3358] ⚪ غیرفعال کردن
[L3359] 🟢 فعال کردن
[L3361] 🗑️ حذف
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
[L3368] ✅ کارت ذخیره شود؟
[L3372] 💳
[L3372] شماره کارت
[L3373] 👤
[L3373] صاحب کارت
[L3374] 🏦
[L3374] بانک
[L3377] بعد از ذخیره، این کارت برای دریافت پرداخت نمایش داده می‌شود.
```

#### bankKb()
**File:** `src/lib/bot/admin.ts`

```
[L3382] ملی
[L3383] ملت
[L3384] صادرات
[L3387] پاسارگاد
[L3388] سامان
[L3389] سایر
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
[L3412] 🖼️ رسید پرداخت
[L3413] 🆔
[L3413] پرداخت
[L3413] 💰
[L3413] مبلغ
[L3437] ❌ رد پرداخت
[L3438] دلیل رد را انتخاب کنید.
[L3440] دلیل انتخاب‌شده مستقیم برای کاربر ارسال می‌شود.
[L3444] {KEEP_ROW}💰 مبلغ مطابقت ندارد
[L3445] 🧾 رسید نامعتبر است
[L3447] {KEEP_ROW}💳 واریز به کارت دیگری
[L3448] ✏️ دلیل دلخواه
[L3466] ⚠️ تأیید رد پرداخت
[L3467] پرداخت زیر رد شود؟ دلیل برای کاربر ارسال می‌شود.
[L3470] 👤
[L3470] کاربر
[L3471] 💰
[L3471] مبلغ
[L3472] 📝
[L3472] دلیل
[L3475] پس از تأیید، این دلیل برای کاربر ارسال می‌شود.
[L3478] ❌ بله، رد کن
[L3479] ↩️ انصراف
[L3492] ✏️ دلیل رد
[L3492] دلیل را بنویسید و بفرستید.
[L3492] حداکثر ۲۰۰ کاراکتر.
[L3520] ⚠️ شارژ کیف‌پول بسته می‌شود
[L3521] با خاموش‌کردن کارت‌به‌کارت، هیچ روشی برای شارژ باقی نمی‌ماند.
[L3523] مطمئن هستید؟
[L3526] {KEEP_ROW}✅ بله، خاموش شود
[L3527] ❌ انصراف
[L3546] 📉 حداقل سفارش
[L3546] حداقل مبلغ سفارش را به تومان بفرستید.
[L3546] مثال: 50000
[L3552] 📈 حداکثر سفارش
[L3552] حداکثر مبلغ سفارش را به تومان بفرستید.
[L3552] مثال: 5000000
[L3559] ⏳ مهلت پرداخت
[L3560] مهلت پرداخت را به دقیقه بفرستید.
[L3562] بین ۵ تا ۱۸۰ دقیقه؛ مثال: 30
[L3578] 💳 شماره کارت
[L3579] شماره‌ی ۱۶ رقمی کارت را بفرستید.
[L3581] با اعداد فارسی یا انگلیسی، بدون فاصله.
[L3591] 💳 شماره کارت
[L3592] شماره‌ی ۱۶ رقمی کارت را بفرستید.
[L3594] با اعداد فارسی یا انگلیسی، بدون فاصله.
[L3608] ⚠️ غیرفعالسازی کارت
[L3609] کارت {esc(card.bank)} · {last4(card.cardNumber)} غیرفعال شود؟ کاربران دیگر نمی‌توانند با این کارت پرداخت کنند.
[L3611] می‌توانید بعداً دوباره فعالش کنید.
[L3614] ⚪ تأیید غیرفعال‌سازی
[L3615] ❌ انصراف
[L3651] ✅ کارت غیرفعال شد
[L3654] تا فعالسازی دوباره، کاربران این کارت را نمی‌بینند.
[L3671] ⚠️ حذف ممکن نیست
[L3672] {fa(open)} پرداخت باز روی این کارت ثبت شده است.
[L3673] ابتدا پرداخت‌ها را بررسی کنید یا کارت را غیرفعال کنید.
[L3683] ⚠️ حذف کارت
[L3684] آیا از حذف کارت {esc(card.bank)} · {last4(card.cardNumber)} مطمئن هستید؟
[L3685] سابقه‌ی پرداخت‌ها حفظ می‌شود.
[L3688] 🗑️ تأیید حذف
[L3689] ❌ انصراف
[L3704] ✅ کارت حذف شد
[L3704] کارت {esc(card.bank)} · {last4(card.cardNumber)} حذف شد.
[L3722] ⌛ زمان عملیات تمام شد
[L3723] دوباره از ثبت کارت شروع کنید.
[L3725] از دکمهٔ «➕ ثبت کارت» دوباره شروع کنید.
[L3727] ➕ ثبت کارت
[L3739] ✅ ذخیره
[L3757] ⌛ زمان عملیات تمام شد
[L3758] دوباره از ثبت کارت شروع کنید.
[L3760] از دکمهٔ «➕ ثبت کارت» دوباره شروع کنید.
[L3762] ➕ ثبت کارت
[L3799] ✅ کارت ذخیره شد
[L3803] 🏦
[L3803] بانک
[L3804] 💳
[L3804] شماره
[L3805] 👤
[L3805] صاحب کارت
[L3808] این کارت از الان برای پرداخت‌های جدید نمایش داده می‌شود.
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
[L3833] یک عدد مثبت بفرستید.
[L3834] حداقل باید کمتر از حداکثر باشد.
[L3835] حداکثر باید بیشتر از حداقل باشد.
[L3836] مهلت باید بین ۵ تا ۱۸۰ دقیقه باشد.
```

#### cardText()
**File:** `src/lib/bot/admin.ts`

```
[L3855] ⚠️ دلیل نامعتبر
[L3855] دلیل باید بین ۱ تا ۲۰۰ کاراکتر باشد.
[L3855] دوباره بفرستید.
[L3874] admin:paynocustom:{m[1]}:{Buffer.from(reason, "utf8").toString("base64")}
[L3879] ⚠️ تأیید رد پرداخت
[L3880] پرداخت زیر رد شود؟ دلیل برای کاربر ارسال می‌شود.
[L3883] 👤
[L3883] کاربر
[L3884] 💰
[L3884] مبلغ
[L3885] 📝
[L3885] دلیل
[L3888] پس از تأیید، این دلیل برای کاربر ارسال می‌شود.
[L3890] ❌ بله، رد کن
[L3890] ↩️ انصراف
[L3904] ⚠️ مقدار نامعتبر
[L3907] دوباره بفرستید، مثال: 30
[L3907] عدد دیگری بفرستید.
[L3925] حداقل سفارش جدید
[L3927] حداکثر سفارش جدید
[L3928] مهلت پرداخت جدید
[L3929] 📉
[L3929] 📈
[L3929] ⏳
[L3933] ✅ تنظیمات ذخیره شد
[L3935] {fa(value)} دقیقه
[L3936] از پرداخت بعدی اعمال می‌شود.
[L3936] از سفارش بعدی اعمال می‌شود.
[L3950] ⚠️ شماره کارت نامعتبر
[L3951] شماره‌ی کارت باید ۱۶ رقم باشد.
[L3953] فقط عدد، بدون فاصله یا خط فاصله.
[L3966] 👤 نام صاحب کارت
[L3967] نام و نام خانوادگی صاحب کارت را بنویسید.
[L3969] دقیقاً مطابق نام ثبت‌شده روی کارت باشد.
[L3993] 🏦 بانک
[L3994] نام بانک را بنویسید یا انتخاب کنید.
[L3996] اگر بانک در لیست نیست، نامش را تایپ کنید.
[L4021] ✅ ذخیره
[L4039] ✅ کارت ذخیره شد
[L4039] نام صاحب کارت تغییر کرد.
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
[L4056] 🧾 مدیریت سفارش‌ها
[L4057] پیگیری و مدیریت سفارش‌های کاربران.
[L4060] 🧾
[L4060] کل سفارش‌ها
[L4061] 💵
[L4061] پرداخت‌شده
[L4062] 🟡
[L4062] در حال پردازش
[L4063] ✅
[L4063] تکمیل‌شده
[L4064] 🔴
[L4064] ناموفق
[L4068] هنوز سفارشی ثبت نشده است.
[L4070] {fa(failed)} سفارش ناموفق نیازمند بررسی است.
[L4072] {fa(proc)} سفارش در حال پردازش است.
[L4073] همه سفارش‌ها با موفقیت پردازش شده‌اند.
[L4077] 📋 همه سفارش‌ها
[L4078] 💵 پرداخت‌شده
[L4081] 🟡 در حال پردازش
[L4082] 🔴 ناموفق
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
[L4090] 📋 همه سفارش‌ها
[L4091] 💵 سفارش‌های پرداخت‌شده
[L4092] 🟡 سفارش‌های در حال پردازش
[L4093] 🔴 سفارش‌های ناموفق
```

#### ordersList()
**File:** `src/lib/bot/admin.ts`

```
[L4109] 🧾 سفارش‌ها
[L4110] فهرست سفارش‌ها، جدیدترین اول.
[L4112] برای مشاهده جزئیات روی هر سفارش بزنید.
[L4112] سفارشی در این بخش وجود ندارد.
```

**Buttons:**
```
[ {orderItemLabel(s.publicId, s.status)} ] → admin:o:{s.id}
```

#### orderDetail()
**File:** `src/lib/bot/admin.ts`

```
[L4131] ℹ️ سفارش پیدا نشد
[L4131] سفارش مورد نظر در سیستم وجود ندارد.
[L4141] 📦 جزئیات سرویس
[L4143] ↩️ لغو و بازگشت وجه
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
[L4157] 🟡
[L4157] در حال پردازش
[L4159] 🔴
[L4159] ناموفق
[L4161] ⚪
[L4161] متوقف
[L4162] ✅
[L4162] تکمیل‌شده
[L4163] ⚪
[L4163] ⚪
[L4163] ثبت نشده
[L4165] 🧾 جزئیات سفارش
[L4166] اطلاعات کامل این سفارش.
[L4169] 🆔
[L4169] شناسه
[L4170] 👤
[L4170] کاربر
[L4170] #{s.userId}
[L4171] 🖥
[L4171] سرور
[L4171] {esc(srv.flag)} {esc(srv.name)}
[L4174] 📶
[L4174] حجم
[L4175] 📅
[L4175] مدت
[L4175] {fa(s.durationDays)} روز
[L4176] 💵
[L4176] مبلغ
[L4176] ثبت نشده
[L4179] پرداخت
[L4182] راه‌اندازی
[L4183]  ({esc(s.provisioningError)})
[L4185] سفارش
[L4189] می‌توانید سفارش را لغو و مبلغ را به کیف پول کاربر برگردانید.
[L4191] این سفارش ناموفق بوده است.
[L4192] این سفارش پردازش شده است.
```

#### RS()
**File:** `src/lib/bot/admin.ts`

```
[L4199] {emoji} {label}: {typeof value === "number" ? fa(value) : value || "—"}
```

#### tkE()
**File:** `src/lib/bot/admin.ts`

```
[L4200] ⚪
```

#### PRIO_E()
**File:** `src/lib/bot/admin.ts`

```
[L4202] ⚪
[L4202] 🟡
[L4202] 🟠
[L4202] 🔴
```

#### prioE()
**File:** `src/lib/bot/admin.ts`

```
[L4203] ⚪
```

#### thisTicket()
**File:** `src/lib/bot/admin.ts`

```
[L4205] 📋 همین درخواست
```

**Buttons:**
```
[ 📋 همین درخواست ] → admin:t:{id}
```

#### TM()
**File:** `src/lib/bot/admin.ts`

```
[L4216] <b>{title.slice(0, space)} {title.slice(space + 1)}</b>
[L4218] <blockquote>{esc(quote)}</blockquote>
```

#### ticketCodeRow()
**File:** `src/lib/bot/admin.ts`

```
[L4222] 🔖
[L4222] کد درخواست
```

#### ticketSavedKb()
**File:** `src/lib/bot/admin.ts`

```
[L4225] 📋 درخواست بعدی
```

**Buttons:**
```
[ 📋 درخواست بعدی ] → admin:tnext
```

#### ticketNotFound()
**File:** `src/lib/bot/admin.ts`

```
[L4228] ⚠️ درخواست یافت نشد
[L4229] این درخواست حذف شده یا قابل دسترس نیست.
[L4231] به فهرست درخواست‌ها برگردید.
```

#### ticketNotFoundKb()
**File:** `src/lib/bot/admin.ts`

```
[L4233] 📋 درخواست‌ها
```

**Buttons:**
```
[ 📋 درخواست‌ها ] → admin:sup
```

#### ticketWaiting()
**File:** `src/lib/bot/admin.ts`

```
[L4238] {fa(minutes)} دقیقه
[L4240] {fa(Math.floor(minutes / 60))} ساعت
[L4241] {fa(Math.floor(minutes / 1440))} روز
```

#### btn()
**File:** `src/lib/bot/admin.ts`

```
[L4250] {tkE(s)} {tkL(s)}
```

**Buttons:**
```
[ {tkE(s)} {tkL(s)} ] → admin:tl:{s}:0
```

#### supportHome()
**File:** `src/lib/bot/admin.ts`

```
[L4253] <b>💬 مرکز پشتیبانی</b>

مدیریت درخواست‌های پشتیبانی کاربران.
یکی از وضعیت‌ها را انتخاب کنید.

💡 در صورت وجود درخواست جدید، اطلاع داده می‌شود.
```

#### tWhen()
**File:** `src/lib/bot/admin.ts`

```
[L4265] ‏{JTIME.format(d)} | {JDATE.format(d)}
```

#### ticketsList()
**File:** `src/lib/bot/admin.ts`

```
[L4277] <b>{tkE(status)} درخواست‌های {tkL(status)}</b>
[L4279] {title}

درخواستی در این وضعیت وجود ندارد.
[L4284] ⬅️ قبلی
[L4284] admin:tl:{status}:{page - 1}
[L4285] ➡️ بعدی
[L4285] admin:tl:{status}:{page + 1}
[L4288] {title}

تعداد: <b>{fa(total)}</b>
صفحه: {fa(page + 1)} از {fa(Math.max(1, Math.ceil(total / TPAGE)))}
[L4292] {t.publicId} | {cut15(nm.get(t.userId) ?? "—")} | {JTIME.format(t.createdAt)}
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
[L4305] ✍️ پاسخ
[L4306] ⏳ در حال بررسی
[L4309] ✅ حل‌شده
[L4310] ⚪ بستن
[L4312] 👤 پروفایل کاربر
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
[L4344] <b>🎫 درخواست {t.publicId}</b>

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
[L4353] ℹ️ درخواست پیدا نشد
[L4353] درخواست مورد نظر در سیستم وجود ندارد.
```

#### userHomeKb()
**File:** `src/lib/bot/admin.ts`

```
[L4354] 🏠 منوی اصلی
```

**Buttons:**
```
[ 🏠 منوی اصلی ] → menu:home
```

#### notifyAdminsNewTicket()
**File:** `src/lib/bot/admin.ts`

```
[L4363] 🎫 درخواست پشتیبانی جدید
[L4364] یک کاربر درخواست پشتیبانی جدید ثبت کرد.
[L4367] 👤
[L4367] کاربر
[L4368] 📌
[L4368] موضوع
[L4369] 📅
[L4369] ثبت
[L4371] <blockquote>{esc(ticket.description.slice(0, 500))}</blockquote>
[L4373] برای پاسخ، از «🎫 پشتیبانی» در پنل مدیریت اقدام کنید.
[L4375] 🎫 مشاهده درخواست
```

**Buttons:**
```
[ 🎫 مشاهده درخواست ] → admin:t:{ticket.id}
```

#### handleTicketUserCallback()
**File:** `src/lib/bot/admin.ts`

```
[L4426] (resolved,closed)
```

#### handleTicketFollowupText()
**File:** `src/lib/bot/admin.ts`

```
[L4461]

[کاربر - {when(new Date()).replace("\u200F", "")}]: {text.slice(0, 3000)}
[L4477] ✅
[L4478] پیام شما ارسال شد
[L4479] پیام شما به تیم پشتیبانی اضافه شد.
[L4480] 📌 نوع مشکل : {supportEscape(supportType(t.subject, "fa"))}
[L4481] به‌زودی پاسخ داده می‌شود.
```

#### trVol()
**File:** `src/lib/bot/admin.ts`

```
[L4492] {fa(Math.round(gb * 1024))} مگابایت
[L4492] {fa(gb)} گیگابایت
```

#### trialHome()
**File:** `src/lib/bot/admin.ts`

```
[L4503] <b>🎁 تست رایگان</b>
[L4504] <i>تجربه‌ی رایگان برای جذب کاربران جدید</i>
[L4507] 📌 وضعیت: {st.enabled ? "🟢 فعال" : "⚪ غیرفعال"}
[L4508] 📦 حجم: {trVol(st.volumeGb)}
[L4509] ⏳ اعتبار: {fa(st.durationDays)} روز
[L4510] 🌍 سرور: {s ? esc(s.name) : "تعیین نشده"}
[L4511] 📈 تست‌های فعال‌شده: {fa(st.totalClaimed)}
[L4515] برای فعال‌سازی، ابتدا یک سرور تست انتخاب کنید.
[L4517] برای شروع، قابلیت را فعال کنید.
[L4518] برای تغییر تنظیمات، از دکمه‌های زیر استفاده کنید.
[L4522] 🌍 تغییر سرور
[L4523] ✏️ حجم و مدت
[L4525] ⚪ غیرفعال کردن
[L4525] 🟢 فعال کردن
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
[L4537] 🌍 تغییر سرور تست
[L4537] هنوز سروری ثبت نشده است.
[L4540] 🌍 تغییر سرور تست
[L4540] سروری که سرویس‌های تست روی آن ساخته می‌شوند را انتخاب کنید.
[L4543] {s.enabled ? "🟢" : "⚪"} {s.flag} {s.name}
```

**Buttons:**
```
[ {s.enabled ? "🟢" : "⚪"} {s.flag} {s.name} ] → admin:trset:{s.id}
```

#### nt()
**File:** `src/lib/bot/admin.ts`

```
[L4553] 💡 نکته: {t}
```

#### dcValue()
**File:** `src/lib/bot/admin.ts`

```
[L4564] {fa(c.discountValue)}٪
```

#### dcTypeText()
**File:** `src/lib/bot/admin.ts`

```
[L4566] درصدی {fa(v)}٪
[L4566] مبلغ ثابت {money(v)}
```

#### dcExpiry()
**File:** `src/lib/bot/admin.ts`

```
[L4568] بدون انقضا
```

#### dcCap()
**File:** `src/lib/bot/admin.ts`

```
[L4570] ندارد
[L4570] بدون سقف
```

#### dcMin()
**File:** `src/lib/bot/admin.ts`

```
[L4571] بدون حداقل
```

#### dcLimit()
**File:** `src/lib/bot/admin.ts`

```
[L4572] نامحدود
```

#### dcPerUser()
**File:** `src/lib/bot/admin.ts`

```
[L4573] {fa(v)} بار
[L4573] نامحدود
```

#### dcStatus()
**File:** `src/lib/bot/admin.ts`

```
[L4575] ⚪ منقضی
[L4575] 🟢 فعال
[L4575] ⚪ غیرفعال
```

#### DC_CANCEL()
**File:** `src/lib/bot/admin.ts`

```
[L4576] ❌ انصراف
```

**Buttons:**
```
[ ❌ انصراف ] → admin:dccx
```

#### DC_CANCELLED()
**File:** `src/lib/bot/admin.ts`

```
[L4578] ❌ عملیات لغو شد.
[L4579] ↩️ بازگشت
```

**Buttons:**
```
[ ↩️ بازگشت ] → admin:dc
```

#### DC_DASH()
**File:** `src/lib/bot/admin.ts`

```
[L4581] ↩️ داشبورد
```

**Buttons:**
```
[ ↩️ داشبورد ] → admin:dc
```

#### DC_TO_LIST()
**File:** `src/lib/bot/admin.ts`

```
[L4582] ↩️ بازگشت
```

**Buttons:**
```
[ ↩️ بازگشت ] → admin:dcl:l:0
```

#### DC_NOT_FOUND()
**File:** `src/lib/bot/admin.ts`

```
[L4585] ℹ️ کد پیدا نشد
[L4586] این کد تخفیف وجود نداره یا حذف شده.
[L4588] از لیست کدها یکی دیگه رو انتخاب کن.
```

#### DC_EXPIRED_STATE()
**File:** `src/lib/bot/admin.ts`

```
[L4591] ⌛ زمان ساخت تمام شد
[L4592] اطلاعات این مرحله دیگه در دسترس نیست و چیزی ذخیره نشد.
[L4594] از «➕ ساخت کد جدید» دوباره شروع کن.
```

#### DC_ERR()
**File:** `src/lib/bot/admin.ts`

```
[L4599] ❌ کد تکراری
[L4600] کدی با این نام قبلاً ثبت شده.
[L4602] یه متن دیگه بفرست یا «🎲 ساخت تصادفی» رو بزن.
[L4605] ❌ مقدار نامعتبر
[L4606] درصد باید عددی بین ۱ تا ۱۰۰ باشه.
[L4608] عدد رو انگلیسی یا فارسی بفرست، بدون حرف و فاصله.
[L4611] ❌ مقدار نامعتبر
[L4612] مبلغ باید یک عدد مثبت به تومان باشه.
[L4614] عدد رو انگلیسی یا فارسی بفرست، بدون حرف و فاصله.
[L4617] ❌ مقدار نامعتبر
[L4618] مقدار باید یک عدد مثبت باشه.
[L4620] عدد رو انگلیسی یا فارسی بفرست، بدون حرف و فاصله.
[L4623] ❌ تاریخ نامعتبره
[L4624] تاریخ باید در آینده و با فرمت شمسی باشه.
[L4626] مثال درست: 1405/08/15
[L4629] ❌ کد نامعتبر
[L4630] کد فقط می‌تونه حروف انگلیسی و عدد باشه (۳ تا ۲۰ کاراکتر).
[L4632] مثال درست: NEW20
[L4635] ❌ نوع نامعتبر
[L4636] نوع تخفیف باید درصدی یا مبلغ ثابت باشه.
[L4638] یکی از دکمه‌ها رو بزن یا «درصدی» / «ثابت» بفرست.
[L4641] ℹ️ از دکمه‌ها استفاده کن
[L4642] برای این مرحله یکی از دکمه‌های پیام قبلی رو بزن.
[L4644] برای خروج «❌ انصراف» رو بزن.
```

#### DC_PREV()
**File:** `src/lib/bot/admin.ts`

```
[L4787] ⬅️ قبلی
```

**Buttons:**
```
[ ⬅️ قبلی ] → admin:dcwb
```

#### DC_NONE()
**File:** `src/lib/bot/admin.ts`

```
[L4789] انتخاب نشده
```

#### dcValueText()
**File:** `src/lib/bot/admin.ts`

```
[L4791] {fa(v)}٪
[L4791] {fa(v)} تومان
```

#### dcTypeLabel()
**File:** `src/lib/bot/admin.ts`

```
[L4793] درصدی
[L4793] مبلغ ثابت
```

#### dcUsesText()
**File:** `src/lib/bot/admin.ts`

```
[L4794] {fa(v)} بار
[L4794] ♾️ نامحدود
```

#### dcDaysText()
**File:** `src/lib/bot/admin.ts`

```
[L4796] {fa(d.days)} روز
[L4796] ♾️ بدون انقضا
```

#### dcMinText()
**File:** `src/lib/bot/admin.ts`

```
[L4797] {fa(v)} تومان
[L4797] ♾️ بدون حداقل
```

#### dcStepMsg()
**File:** `src/lib/bot/admin.ts`

```
[L4809] 🧭 مرحله: {fa(n)} از {fa(6)}
[L4810] 🎟️ کد: {esc(d.code)}
[L4811] 💰 مقدار: {dcValueText(d.type, d.value)}
[L4813] {hint}
مقدار فعلی: {current}
[L4814] <b>{emoji} {title}</b>

{ask}

{lines.join("\n")}

💡 {tip}
```

#### dcStepView()
**File:** `src/lib/bot/admin.ts`

```
[L4823] 🎟️
[L4824] کد تخفیف
[L4825] کد تخفیف را بفرستید.
[L4828] 🎟️ کد: {DC_NONE}
[L4829] فقط حروف انگلیسی و عدد، مثال: <code>NEWYEAR20</code>
[L4830] <code>{esc(d.code!)}</code>
[L4832] 🎲 ساخت خودکار
[L4837] 🏷️
[L4838] نوع تخفیف
[L4839] نوع تخفیف را انتخاب کنید.
[L4842] 🏷️ نوع: {DC_NONE}
[L4843] درصدی روی کل مبلغ، ثابت یک مبلغ مشخص کم می‌کند.
[L4848] ٪ درصدی
[L4849] 💵 مبلغ ثابت
[L4858] 💰
[L4859] مقدار تخفیف
[L4860] درصد تخفیف را بفرستید.
[L4860] مبلغ تخفیف را به تومان بفرستید.
[L4863] 🏷️ نوع: {dcTypeLabel(d.type)}
[L4863] 💰 مقدار: {DC_NONE}
[L4864] عدد بین ۱ تا ۱۰۰، مثال: <code>20</code>
[L4864] مثال: <code>50000</code>
[L4873] 👥
[L4874] تعداد استفاده
[L4875] کد چند بار قابل استفاده باشد؟
[L4878] 👥 تعداد استفاده: {DC_NONE}
[L4879] مثال: <code>100</code>
[L4882] ♾️ نامحدود
[L4887] ⏳
[L4888] مدت اعتبار
[L4889] کد چند روز معتبر باشد؟
[L4892] ⏳ اعتبار: {DC_NONE}
[L4893] مثال: <code>30</code>
[L4898] ۷ روز
[L4899] ۳۰ روز
[L4900] ♾️ بدون انقضا
[L4908] 🛒
[L4909] حداقل مبلغ خرید
[L4910] حداقل مبلغ سفارش برای استفاده از کد را بفرستید.
[L4913] 🛒 حداقل خرید: {DC_NONE}
[L4914] به تومان، مثال: <code>100000</code>
[L4917] ♾️ بدون حداقل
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
[L4923] ⚠️ فقط حروف انگلیسی و عدد (۳ تا ۲۰ کاراکتر).
[L4924] ⚠️ این کد قبلاً ثبت شده است.
[L4925] ⚠️ عدد بین ۱ تا ۱۰۰ بفرستید.
[L4926] ⚠️ عدد معتبر بفرستید.
[L4927] ℹ️ از دکمه‌های زیر پیام استفاده کنید.
```

#### dcConfirmView()
**File:** `src/lib/bot/admin.ts`

```
[L4962] <b>✅ بررسی نهایی</b>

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
[L4970] ✅ ثبت کد
[L4970] ✏️ ویرایش
```

**Buttons:**
```
[ ✅ ثبت کد ] → admin:dcok
[ ✏️ ویرایش ] → admin:dccf
```

#### dcGo()
**File:** `src/lib/bot/admin.ts`

```
[L5013] admin:dcw:{step}:{ret ? 1 : 0}:{shown}:{dcPack(d)}
```

#### DC_QUICK_FIELDS()
**File:** `src/lib/bot/admin.ts`

```
[L5029] کد
[L5029] نوع
[L5029] مقدار
[L5029] حداقل سفارش
[L5029] ظرفیت
[L5029] انقضا
```

#### DC_QUICK_REASON()
**File:** `src/lib/bot/admin.ts`

```
[L5031] پیام باید ۶ بخش داشته باشه که با | از هم جدا شدن.
[L5032] فقط حروف انگلیسی و عدد، ۳ تا ۲۰ کاراکتر.
[L5033] نوع باید % یا T باشه.
[L5034] درصد باید عددی بین ۱ تا ۱۰۰ باشه.
[L5035] مبلغ باید یک عدد مثبت باشه.
[L5036] مقدار باید عدد یا - باشه.
[L5037] تاریخ باید در آینده و با فرمت شمسی باشه، یا - بفرست.
```

#### dcQuickErrorText()
**File:** `src/lib/bot/admin.ts`

```
[L5088] ❌ خطا در ثبت
[L5089] خط {fa(e.field)} ({DC_QUICK_FIELDS[e.field - 1]}): {e.reason}
[L5091] پیام رو اصلاح کن و دوباره بفرست.
```

#### DC_QUICK_PROMPT()
**File:** `src/lib/bot/admin.ts`

```
[L5094] ⚡ ساخت سریع
[L5095] اطلاعات رو با | جدا کن و در یک پیام بفرست:
<code>کد | نوع | مقدار | حداقل سفارش | ظرفیت | انقضا</code>
[L5096] مثال: <code>NEW20 | % | 20 | 50000 | 200 | 1405/08/15</code>
[L5097] نوع: % برای درصدی و T برای مبلغ ثابت. برای مواردی که نمی‌خوای، - بفرست.
```

#### discountHome()
**File:** `src/lib/bot/admin.ts`

```
[L5106] 🎟 تخفیف‌ها
[L5107] <i>کدهای هدیه برای جذب مشتری و تشویق به خرید</i>
[L5109] 📌 فعال: {fa(st.activeCount)}
[L5110] ⚪ غیرفعال: {fa(st.inactiveCount)}
[L5111] 📊 استفاده‌شده: {fa(st.totalUsages)} بار
[L5112] 💰 مجموع تخفیف: {money(st.totalDiscountedToman)}
[L5114] کدهای منقضی‌شده خودکار غیرفعال می‌شن.
[L5118] ➕ ساخت کد جدید
[L5119] 📋 لیست کدها
```

**Buttons:**
```
[ ➕ ساخت کد جدید ] → admin:dcnew
[ 📋 لیست کدها ] → admin:dcl:l:0
```

#### DC_FILTER()
**File:** `src/lib/bot/admin.ts`

```
[L5127] همه
[L5128] 🟢 فعال
[L5129] ⚪ غیرفعال
```

#### dcListRow()
**File:** `src/lib/bot/admin.ts`

```
[L5132] {dcActive(c) ? "🟢" : "⚪"} {code(c.code)} — {dcValue(c)} — {fa(c.usedCount)}/{c.usageLimit ? fa(c.usageLimit) : "∞"}{dcExpired(c) ? " — منقضی" : ""}
```

#### discountList()
**File:** `src/lib/bot/admin.ts`

```
[L5141] ◀️ قبلی
[L5141] admin:dcl:{kind}:{p - 1}
[L5142] بعدی ▶️
[L5142] admin:dcl:{kind}:{p + 1}
[L5144] 📋 لیست کدها (صفحه {fa(p + 1)} از {fa(total)})
[L5145] 🔎 فیلتر: {label}
[L5146] کدی با این فیلتر وجود نداره.
[L5148] روی هر کد بزن تا جزئیات و مدیریتش باز بشه.
[L5149] از «➕ ساخت کد جدید» در داشبورد یه کد بساز.
[L5156] همه
[L5157] 🟢 فعال
[L5158] ⚪ غیرفعال
[L5160] {dcActive(c) ? "🟢" : "⚪"} {c.code}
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
[L5169] 🎟 کد {esc(c.code)}
[L5172] 📊 نوع: {dcTypeText(c.discountType, c.discountValue)}
[L5173] 🔝 سقف تخفیف: {dcCap(c.discountType, c.maxDiscountToman)}
[L5174] 🛒 حداقل سفارش: {dcMin(c.minOrderToman)}
[L5175] 🔢 استفاده: {fa(c.usedCount)} از {dcLimit(c.usageLimit)}
[L5176] 👤 هر کاربر: {dcPerUser(c.usageLimitPerUser)}
[L5177] ⏳ انقضا: {dcExpiry(c.expiresAt)}
[L5178] 📌 وضعیت: {dcStatus(c)}
[L5180] غیرفعال‌کردن موقتیه و آمار حفظ می‌شه، ولی حذف دائمیه.
```

#### discountDetailKb()
**File:** `src/lib/bot/admin.ts`

```
[L5186] 📊 آمار
[L5187] ✏️ ویرایش
[L5190] ⚪ غیرفعال کردن
[L5190] 🟢 فعال کردن
[L5191] 🗑 حذف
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
[L5210] @{esc(r.username)}
[L5210] #{fa(r.userId)}
```

#### discountStats()
**File:** `src/lib/bot/admin.ts`

```
[L5214] 📊 آمار کد {esc(c.code)}
[L5216] 🔢 تعداد استفاده: <b>{fa(s.count)} بار</b>
[L5217] 💰 مجموع تخفیف داده‌شده: <b>{money(s.discountedToman)}</b>
[L5218] 🛒 مجموع فروش با این کد: <b>{money(s.salesToman)}</b>
[L5222] 🕒 آخرین استفاده‌ها:
[L5224] {who(r)} — {day(r.createdAt)} — {money(r.discountToman)}
[L5225] هنوز استفاده‌ای ثبت نشده.
[L5228] فقط سفارش‌های پرداخت‌شده حساب می‌شن.
[L5230] ↩️ بازگشت
```

**Buttons:**
```
[ ↩️ بازگشت ] → admin:dc1:{c.id}
```

#### DC_FIELD_LABEL()
**File:** `src/lib/bot/admin.ts`

```
[L5236] مقدار
[L5237] سقف
[L5238] حداقل سفارش
[L5239] ظرفیت
[L5240] محدودیت کاربر
[L5241] انقضا
```

#### dcEditMenu()
**File:** `src/lib/bot/admin.ts`

```
[L5245] ✏️ ویرایش کد {esc(c.code)}
[L5246] کدوم بخش رو تغییر بدم؟
[L5248] متن کد و نوع تخفیف قابل تغییر نیستن.
[L5252] 💰 مقدار
[L5253] 🔝 سقف
[L5256] 🛒 حداقل سفارش
[L5257] 🔢 ظرفیت
[L5260] 👤 محدودیت کاربر
[L5261] ⏳ انقضا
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
[L5282] درصد جدید رو بفرست (۱ تا ۱۰۰):
[L5283] مبلغ جدید رو به تومان بفرست:
[L5285] سقف جدید تخفیف رو به تومان بفرست:
[L5287] حداقل مبلغ سفارش رو به تومان بفرست:
[L5289] ظرفیت کل جدید رو بفرست:
[L5291] هر کاربر چند بار بتونه استفاده کنه؟
[L5292] مدت اعتبار جدید رو انتخاب کن یا تاریخ شمسی بفرست:
[L5295] مثال درست: 1405/08/15
[L5297] استفاده‌های قبلی تغییری نمی‌کنن.
[L5298] عدد رو انگلیسی یا فارسی بفرست، بدون حرف و فاصله.
[L5299] ❌ انصراف
[L5303] ♾ بدون سقف
[L5305] 0️⃣ بدون حداقل
[L5307] ♾ نامحدود
[L5311] 1 بار
[L5312] 2 بار
[L5313] 3 بار
[L5314] ♾ نامحدود
[L5321] ۷ روز
[L5322] ۳۰ روز
[L5323] ♾ بدون انقضا
[L5330] ✏️ ویرایش {DC_FIELD_LABEL[f]}
[L5331] 🎟 کد: {code(c.code)}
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
[L5377] ✅ ویرایش انجام شد
[L5378] {DC_FIELD_LABEL[f]} کد {code(c.code)} به {dcFieldCurrent(c, f)} تغییر کرد.
[L5380] استفاده‌های قبلی تغییری نمی‌کنن.
[L5382] ↩️ بازگشت
```

**Buttons:**
```
[ ↩️ بازگشت ] → admin:dc1:{c.id}
```

#### dcCreatedView()
**File:** `src/lib/bot/admin.ts`

```
[L5386] ✅ کد ساخته شد
[L5387] کد {code(c.code)} فعال شد و آماده‌ی استفاده‌ست.
[L5389] متن کد رو برای مشتری‌ها بفرست.
[L5393] 📋 لیست کدها
[L5394] ➕ ساخت کد دیگر
```

**Buttons:**
```
[ 📋 لیست کدها ] → admin:dcl:l:0
[ ➕ ساخت کد دیگر ] → admin:dcnew
```

#### no()
**File:** `src/lib/bot/admin.ts`

```
[L5414] ⚠️ حساب مدیر پیدا نشد
[L5414] ابتدا /start را ارسال کنید.
```

#### gone()
**File:** `src/lib/bot/admin.ts`

```
[L5420] ➕ ساخت کد جدید
```

**Buttons:**
```
[ ➕ ساخت کد جدید ] → admin:dcnew
```

#### discountRoute()
**File:** `src/lib/bot/admin.ts`

```
[L5539] ℹ️ عملیات تکراری
[L5540] این کد قبلاً ثبت شده یا پیش‌نویسش پیدا نشد.
[L5542] از داشبورد وضعیت کدها رو ببین.
[L5561] ❌ خطا در ثبت
[L5562] ذخیره‌ی کد تخفیف انجام نشد.
[L5564] دوباره تلاش کن؛ اطلاعات واردشده حفظ شده.
[L5566] 🔁 تلاش دوباره
[L5574] <b>✅ کد تخفیف ساخته شد</b>

🎟️ کد: <code>{esc(dc.code)}</code>
💰 مقدار: {dcValueText(input.discountType, input.discountValue)}

💡 کد را به کاربران بدهید تا هنگام خرید وارد کنند.
[L5576] 🎟️ ساخت کد دیگر
[L5577] ↩️ بازگشت
[L5650] ❌ کد منقضی شده
[L5651] کد {code(dc.code)} منقضی شده و فعال نمی‌شه.
[L5653] اول از «✏️ ویرایش» تاریخ انقضا رو تمدید کن.
[L5655] ⏳ ویرایش انقضا
[L5655] ↩️ بازگشت
[L5665] ⚠️ غیرفعال کردن کد
[L5666] آیا از غیرفعال کردن کد {code(dc.code)} مطمئنی؟
[L5668] کاربران دیگه نمی‌تونن این کد رو استفاده کنن؛ هر وقت خواستی دوباره فعالش کن.
[L5671] ⚪ تأیید غیرفعال‌سازی
[L5672] ❌ انصراف
[L5704] ⚠️ حذف کد {esc(dc.code)}
[L5705] مطمئنی می‌خوای این کد رو حذف کنی؟
[L5707] حذف قابل بازگشت نیست. اگه فقط می‌خوای موقتاً کار نکنه، «غیرفعال کردن» بهتره.
[L5710] ✅ بله، حذف کن
[L5711] ❌ انصراف
[L5726] ✅ کد حذف شد
[L5727] کد {code(dc?.code ?? "")} برای همیشه حذف شد.
[L5729] سوابق استفاده‌های قبلی در گزارش‌ها باقی می‌مونه.
[L5731] 📋 لیست کدها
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
[L5814] ➕ ساخت کد جدید
```

**Buttons:**
```
[ ➕ ساخت کد جدید ] → admin:dcnew
```

#### thankYouHome()
**File:** `src/lib/bot/admin.ts`

```
[L5821] 🎉 پیام تشکر بعد از خرید
[L5822] مدیریت پیامی که بعد از هر خرید موفق برای کاربر ارسال می‌شود.
[L5825] 🖼️
[L5825] تصویر
[L5825] تنظیم شده
[L5825] تنظیم نشده
[L5826] 📝
[L5826] متن
[L5826] تنظیم شده
[L5826] تنظیم نشده
[L5827] 🟢
[L5827] ⚪
[L5827] وضعیت
[L5827] فعال
[L5827] غیرفعال
[L5830] برای ویرایش، روی دکمه مربوطه بزنید.
[L5834] 🖼️ تغییر تصویر
[L5835] 📝 ویرایش متن
[L5838] 👁️ پیش‌نمایش
[L5839] ⚪ غیرفعال کردن
[L5839] 🟢 فعال کردن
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
[L5867] ⚠️ متن بیش از حد طولانی است
[L5868] وقتی تصویر فعال است، حداکثر {fa(CAPTION_LIMIT)} کاراکتر مجاز است.
[L5870] متن را کوتاه‌تر کنید یا تصویر را حذف کنید.
[L5878] ✅ تصویر بروزرسانی شد
[L5878] تصویر پیام تشکر تغییر کرد.
```

#### broadcastKb()
**File:** `src/lib/bot/admin.ts`

```
[L5886] 📢 ارسال اعلان
[L5887] 📊 گزارش ارسال
```

**Buttons:**
```
[ 📢 ارسال اعلان ] → admin:bcnew
[ 📊 گزارش ارسال ] → admin:bcrep
```

#### statusLabel()
**File:** `src/lib/bot/admin.ts`

```
[L5892] فعال
[L5892] غیرفعال
```

#### growthText()
**File:** `src/lib/bot/admin.ts`

```
[L5901] 🎯 تشویقی
[L5902] ابزارهایی برای جذب مشتری جدید و ترغیب او به خرید.
[L5905] 🎟 کدهای تخفیف فعال: {fa(v.activeCodes)} کد
[L5906] 🧪 تست رایگان: {statusLabel(v.trialEnabled)}
[L5907] 🎁 دعوت دوستان: {statusLabel(v.referralEnabled)}
[L5910] با دعوت، تخفیف و تست رایگان، مشتری بیشتری جذب کنید.
```

#### commsText()
**File:** `src/lib/bot/admin.ts`

```
[L5920] 📣 اطلاع‌رسانی
[L5921] پیام‌هایی که کاربران از ربات شما می‌بینند را از این‌جا بسازید و به‌روزرسانی کنید.
[L5924] 🎉 پیام تشکر: {statusLabel(v.thankYouEnabled)}
[L5925] 📢 آخرین اعلان: {v.lastBroadcast ? ago(v.lastBroadcast, now) : "هنوز ارسال نشده"}
[L5926] 📌 عضویت اجباری: {statusLabel(v.forcedEnabled)}
[L5929] لحن و ظاهر این پیام‌ها، تصویر ربات شما نزد مشتریان است.
```

#### growthHome()
**File:** `src/lib/bot/admin.ts`

```
[L5950] 🎟 تخفیف‌ها
[L5951] 🧪 تست رایگان
[L5953] 🎁 دعوت دوستان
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
[L5981] 🎉 پیام تشکر
[L5982] 📢 اعلان همگانی
[L5984] 📌 عضویت اجباری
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
[L6004] 📢 مرکز اعلان‌ها
[L6005] ارسال پیام همگانی به کاربران ربات.
[L6008] 📢
[L6008] اعلان‌های ارسال‌شده امروز
[L6009] 👤
[L6009] دریافت‌کنندگان
[L6010] ❌
[L6010] ناموفق
[L6013] ارسال همگانی پس از تأیید شما شروع می‌شود.
```

#### AUD()
**File:** `src/lib/bot/admin.ts`

```
[L6019] همه کاربران
[L6019] دارای سرویس
[L6019] بدون سرویس
```

#### RL()
**File:** `src/lib/bot/admin.ts`

```
[L6036] {emoji} {label}: {value}
```

#### onOff()
**File:** `src/lib/bot/admin.ts`

```
[L6037] 🟢
[L6037] ⚪
```

#### refAmountPrompt()
**File:** `src/lib/bot/admin.ts`

```
[L6040] ⚠️ مبلغ نامعتبر
[L6040] ✏️ مبلغ پاداش
[L6041] مبلغ واردشده قابل قبول نیست.
[L6041] مبلغ جدید را به تومان بفرستید.
[L6042] 🎁
[L6042] مبلغ فعلی
[L6043] مبلغ غیرمنفی به تومان؛ صفر بدون پاداش.
```

#### referralsHome()
**File:** `src/lib/bot/admin.ts`

```
[L6051] 🎁 سیستم دعوت
[L6052] آمار دعوت کاربران و پاداش‌ها.
[L6055] برنامه‌ی پاداش
[L6055] فعال
[L6055] غیرفعال
[L6056] 🎁
[L6056] پاداش هر دعوت
[L6057] 👤
[L6057] کل دعوت‌ها
[L6058] ✅
[L6058] پاداش پرداخت‌شده
[L6059] ⏳
[L6059] بدون پاداش
[L6060] 💰
[L6060] مجموع پاداش
[L6063] پاداش هنگام عضویت دوست، خودکار به کیف پول دعوت‌کننده اضافه می‌شود.
[L6067] 👤 دعوت‌کنندگان
[L6068] 💵 پاداش‌ها
[L6070] ⚙️ تنظیمات پاداش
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
[L6081] ⚙️ تنظیمات پاداش
[L6082] مبلغ و وضعیت برنامه‌ی پاداش دعوت.
[L6085] وضعیت
[L6085] فعال
[L6085] غیرفعال
[L6086] 🎁
[L6086] مبلغ پاداش
[L6087] 👤
[L6087] شرط پرداخت
[L6087] عضویت دوست
[L6090] پاداش هنگام عضویت دوست با لینک دعوت، فقط یک بار و خودکار پرداخت می‌شود.
[L6094] ✏️ تغییر مبلغ پاداش
[L6095] ⚪ غیرفعال کردن
[L6095] 🟢 فعال کردن
```

**Buttons:**
```
[ ✏️ تغییر مبلغ پاداش ] → admin:refsetamt
[ {st.enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} ] → admin:refsettgl
```

#### KEYCAP()
**File:** `src/lib/bot/admin.ts`

```
[L6102] 🔟
```

#### row()
**File:** `src/lib/bot/admin.ts`

```
[L6115] 🟢
[L6115] 🔴
[L6115] فعال
[L6115] غیرفعال
```

#### securityHome()
**File:** `src/lib/bot/admin.ts`

```
[L6119] 🔐 امنیت
[L6120] وضعیت تنظیمات امنیتی سیستم.
[L6123] احراز هویت مدیر
[L6124] بررسی Telegram ID
[L6125] ثبت فعالیت‌ها
[L6126] اطلاعات حساس
[L6128] 🟢
[L6128] 🔴
[L6128] وضعیت کلی
[L6128] ایمن
[L6128] نیازمند بررسی
[L6131] همه تنظیمات امنیتی در وضعیت مطلوب هستند.
[L6132] برخی تنظیمات امنیتی نیازمند بررسی هستند.
[L6136] 🔎 بررسی امنیت
[L6137] 📋 فعالیت مدیر
```

**Buttons:**
```
[ 🔎 بررسی امنیت ] → admin:secchk
[ 📋 فعالیت مدیر ] → admin:audit:0
```

#### securityCheck()
**File:** `src/lib/bot/admin.ts`

```
[L6148] رمز وب‌هوک
[L6149] کلید رمزگذاری
[L6155] 🔎 بررسی امنیت
[L6156] نتیجه بررسی تنظیمات حساس.
[L6157] ✅
[L6157] ❌
[L6157] تنظیم شده
[L6157] تنظیم نشده
[L6158] همه موارد به‌درستی تنظیم شده‌اند.
[L6158] موارد تنظیم‌نشده را تکمیل کنید.
```

**Buttons:**
```
[ 🔄 بروزرسانی ] → admin:secchk
```

#### target()
**File:** `src/lib/bot/admin.ts`

```
[L6177]  · کاربر {code(x.target_id)}
[L6178]  · {code(String(x.target_id).slice(0, 8))}
```

#### auditPage()
**File:** `src/lib/bot/admin.ts`

```
[L6180] 📅 {shortWhen(new Date(x.created_at))} · {esc(x.action)}{target(x)}
[L6185] 📋 فعالیت مدیر
[L6186] گزارش ثبت فعالیت‌های حساس.
[L6187] 📄
[L6187] صفحه
[L6187] {fa(page + 1)} از {fa(pages(total))}
[L6188] فعالیتی ثبت نشده است.
```

#### GENERIC_ERROR()
**File:** `src/lib/bot/admin.ts`

```
[L6221] ❌ عملیات انجام نشد
[L6222] خطایی در پردازش درخواست رخ داد.
[L6224] لطفاً دوباره تلاش کنید.
```

#### ask()
**File:** `src/lib/bot/admin.ts`

```
[L6237] ⚠️ حساب مدیر پیدا نشد
[L6237] ابتدا /start را ارسال کنید.
```

#### route()
**File:** `src/lib/bot/admin.ts`

```
[L6314] ⚠️ غیرفعال کردن پشتیبانی
[L6315] آیا مطمئنید؟ کاربران دیگر دکمهٔ «ارتباط با پشتیبانی» را نمی‌بینند.
[L6316] 👤
[L6316] آیدی فعلی
[L6316] تنظیم نشده
[L6317] هر وقت می‌توانید دوباره فعالش کنید.
[L6319] ⚪ تأیید غیرفعال‌سازی
[L6345] 🔎 جست‌وجو
[L6345] نوع جست‌وجو را انتخاب کنید.
[L6348] 👥 کاربر
[L6349] 📦 سرویس / سفارش
[L6357] ❌ عملیات لغو شد
[L6357] هیچ تغییری اعمال نشد.
[L6369] 🚪 خروج از پنل
[L6370] از پنل مدیریت خارج شدید.
[L6372] برای ورود دوباره از دستور /admin استفاده کنید.
[L6407] 🧾 تراکنش‌های کاربر
[L6408] فهرست تراکنش‌های {payUserName(u)}.
[L6432] ✅ زبان تغییر کرد
[L6432] زبان کاربر بروزرسانی شد.
[L6433] 🌐
[L6433] زبان جدید
[L6433] فارسی
[L6445] ✉️ ارسال پیام به کاربر
[L6446] متن پیام برای {payUserName(u)} را ارسال کنید.
[L6448] پیام با عنوان «پیام از مدیریت ApexNet» ارسال می‌شود.
[L6461] ⚠️ عملیات ممکن نیست
[L6462] این عملیات برای این کاربر قابل انجام نیست.
[L6464] مسدودسازی مدیر سیستم امکان‌پذیر نیست.
[L6474] ⚠️ مسدود کردن کاربر
[L6475] آیا از مسدودسازی {payUserName(u)} مطمئن هستید؟
[L6477] کاربر مسدود دیگر به ربات دسترسی نخواهد داشت.
[L6479] 🚫 تأیید مسدودسازی
[L6485] 🔓 رفع مسدودی کاربر
[L6486] آیا از رفع مسدودی {payUserName(u)} مطمئن هستید؟
[L6488] کاربر دوباره به ربات دسترسی خواهد داشت.
[L6490] 🔓 تأیید رفع مسدودی
[L6502] ⚠️ عملیات ممکن نیست
[L6503] این عملیات برای این کاربر قابل انجام نیست.
[L6505] مسدودسازی مدیر سیستم امکان‌پذیر نیست.
[L6530] ⚠️ حساب مسدود شد
[L6530] حساب ApexNet شما توسط مدیریت مسدود شد.
[L6531] ✅ حساب فعال شد
[L6531] حساب ApexNet شما دوباره فعال شد.
[L6536] ✅ عملیات انجام شد
[L6536] وضعیت کاربر بروزرسانی شد.
[L6539] ⚪
[L6539] 🟢
[L6540] وضعیت جدید
[L6541] مسدود
[L6541] فعال
[L6556] ➕ افزایش موجودی
[L6556] ➖ کاهش موجودی
[L6557] مبلغ را به تومان ارسال کنید.
[L6558] 💵
[L6558] نمونه
[L6559] فقط عدد مثبت پذیرفته می‌شود؛ ارقام فارسی و عربی هم مجازند.
[L6572] admin-adjust:{d}
[L6573] Admin wallet credit
[L6573] Admin wallet debit
[L6580] ℹ️ عملیات تکراری
[L6580] این عملیات قبلاً انجام شده است.
[L6587] ⚠️ موجودی کافی نیست
[L6588] موجودی کاربر برای این کاهش کافی نیست.
[L6590] مبلغ کمتری وارد کنید.
[L6605] 👛 موجودی کیف پول تغییر کرد
[L6605] موجودی کیف پول شما توسط مدیریت بروزرسانی شد.
[L6608] ➕
[L6608] ➖
[L6609] مبلغ افزایش
[L6609] مبلغ کاهش
[L6612] 👛
[L6612] موجودی جدید
[L6620] <b>🧾 رسید افزایش موجودی</b>
[L6620] <b>🧾 رسید کاهش موجودی</b>
[L6624] 👤
[L6624] کاربر
[L6624] <b>{payUserName(u)}</b>
[L6625] 🆔
[L6625] شناسه
[L6626] 💵
[L6626] مبلغ
[L6627] 👛
[L6627] موجودی قبل
[L6628] 💎
[L6628] موجودی بعد
[L6628] <b>{money(r.after)}</b>
[L6629] 🕒
[L6629] زمان
[L6629] ‏{JTIME.format(now)} | {JDATE.format(now)}
[L6630] ✅
[L6630] وضعیت
[L6630] موفق
[L6633] این تغییر در تاریخچه‌ی کاربر ثبت شد.
[L6679] ⏳ در حال دریافت اطلاعات از 3X-UI
[L6679] سرور {esc(x.srv.name)}
[L6686] ⚠️ کلاینت پیدا نشد
[L6687] کلاینت این سرویس در 3X-UI پیدا نشد.
[L6689] ممکن است کلاینت از پنل حذف شده باشد.
[L6700] 🔄 بروزرسانی
[L6708] ✅ همگام‌سازی انجام شد
[L6708] اطلاعات سرویس {code(x.s.publicId)} با 3X-UI همگام شد.
[L6717] 🔗 وضعیت 3X-UI
[L6717] وضعیت کلاینت سرویس {code(x.s.publicId)} در پنل.
[L6719] 🟢
[L6719] اتصال
[L6719] برقرار
[L6720] 📧
[L6720] ایمیل کلاینت
[L6721] 📡
[L6722] 🟢
[L6722] ⌛
[L6722] وضعیت کلاینت
[L6722] فعال
[L6722] منقضی
[L6745] ♻️ تمدید سرویس
[L6746] مدت تمدید سرویس {code(s.publicId)} را انتخاب کنید.
[L6748] تمدید توسط مدیر رایگان است.
[L6752] ۷ روز
[L6753] ۳۰ روز
[L6756] ۶۰ روز
[L6757] ۹۰ روز
[L6771] ♻️ تأیید تمدید
[L6772] لطفاً جزئیات را بررسی و تأیید کنید.
[L6775] 🆔
[L6775] سرویس
[L6776] 📅
[L6776] مدت تمدید
[L6776] {fa(num(c))} روز
[L6777] 💵
[L6777] هزینه
[L6777] رایگان (مدیر)
[L6780] تمدید در 3X-UI و دیتابیس اعمال می‌شود.
[L6782] ✅ تأیید تمدید
[L6796] سرور این سرویس در دسترس نیست.
[L6797] ⏳ در حال تمدید سرویس
[L6797] لطفاً چند لحظه صبر کنید.
[L6801] کلاینت در 3X-UI پیدا نشد یا اتصال برقرار نشد.
[L6812] 3X-UI تغییر تاریخ را تأیید نکرد.
[L6838] ✅ سرویس تمدید شد
[L6838] تمدید با موفقیت انجام شد.
[L6840] 🆔
[L6840] سرویس
[L6841] 📅
[L6841] مدت تمدید
[L6841] {fa(num(c))} روز
[L6842] 📅
[L6842] پایان جدید
[L6858] ⚠️ توقف سرویس
[L6859] آیا از توقف سرویس {code(s.publicId)} مطمئن هستید؟
[L6861] کلاینت از 3X-UI حذف می‌شود و کاربر دسترسی نخواهد داشت.
[L6863] 🚫 تأیید توقف
[L6869] ⚠️ حذف سرویس
[L6870] آیا از حذف سرویس {code(s.publicId)} مطمئن هستید؟
[L6872] این عملیات غیرقابل بازگشت است.
[L6874] 🗑️ تأیید حذف
[L6883] ⏳ در حال حذف کلاینت از 3X-UI
[L6883] لطفاً چند لحظه صبر کنید.
[L6904] ✅ سرویس متوقف شد
[L6904] سرویس {code(x.s.publicId)} متوقف و کلاینت آن حذف شد.
[L6929] ✅ سرویس حذف شد
[L6929] سرویس {code(x.s.publicId)} از ApexNet و 3X-UI حذف شد.
[L6951] ⏳ در حال تست اتصال سرورها
[L6951] لطفاً چند لحظه صبر کنید.
[L6958] 🩺 سلامت سرورها
[L6959] نتیجه تست اتصال زنده همه سرورها.
[L6960] 🟢
[L6960] 🔴
[L6960] قطع
[L6962] هنوز سروری ثبت نشده است.
[L6964] سرورهای قطع را بررسی کنید.
[L6965] همه سرورها متصل هستند.
[L6979] ⏳ در حال همگام‌سازی سرورها
[L6979] {fa(svcs.length)} سرویس فعال بررسی می‌شود.
[L7010] ⚠️ همگام‌سازی سرورها انجام شد
[L7010] ✅ همگام‌سازی سرورها انجام شد
[L7011] مصرف سرویس‌های فعال از 3X-UI بروزرسانی شد.
[L7012] ✅
[L7012] موفق
[L7012] ❌
[L7012] ناموفق
[L7014] برای سرویس‌های ناموفق، اتصال سرور را بررسی کنید.
[L7015] همه سرویس‌ها با موفقیت همگام شدند.
[L7031] 👤 کاربران سرور
[L7032] کاربرانی که روی این سرور سرویس دارند.
[L7033] 🔢
[L7033] تعداد کل
[L7035] برای مشاهده پروفایل روی نام کاربر بزنید.
[L7036] هنوز کاربری روی این سرور سرویس ندارد.
[L7060] 🔗 پنل 3X-UI
[L7061] داده‌های زنده پنل سرور {esc(s.name)}.
[L7063] برای بروزرسانی اطلاعات از دکمه همگام‌سازی استفاده کنید.
[L7067] 📡 Inbounds
[L7068] 👤 Clients
[L7071] 📶 Traffic
[L7072] 🧪 تست اتصال
[L7088] ⏳ در حال تست اتصال
[L7088] سرور {esc(s.name)}
[L7095] ✅ اتصال سالم است
[L7096] نتیجه تست اتصال سرور {esc(s.name)}.
[L7097] 🟢
[L7097] وضعیت
[L7097] متصل
[L7097] ⏱️
[L7097] زمان پاسخ
[L7098] سرور آماده استفاده است.
[L7100] 🔄 همگام‌سازی
[L7106] ❌ اتصال برقرار نشد
[L7107] نتیجه تست اتصال سرور {esc(s.name)}.
[L7108] 🔴
[L7108] وضعیت
[L7108] قطع
[L7109] آدرس، نام کاربری و رمز پنل را بررسی کنید.
[L7128] ⚠️ غیرفعال کردن فروش
[L7129] آیا از غیرفعال کردن فروش روی سرور {esc(s.name)} {esc(s.flag)} مطمئنید؟
[L7132] سرویس‌های فعلی این سرور تحت تأثیر قرار نمی‌گیرند؛ هر وقت می‌توانید دوباره فعالش کنید.
[L7136] ⚪ تأیید غیرفعال‌سازی
[L7137] ❌ انصراف
[L7152] ✅ فروش فعال شد.
[L7169] ✅ فروش غیرفعال شد.
[L7200] 🟢 سرویس اشتراک سالم است
[L7200] Subscription Service پنل پاسخ داد.
[L7201] 🔗
[L7201] آدرس
[L7204] 🔴 سرویس اشتراک پاسخ نمی‌دهد
[L7205] لینک‌های اشتراک کاربران کار نخواهند کرد.
[L7206] 🔗
[L7206] آدرس
[L7206] ⚠️
[L7206] خطا
[L7207] Subscription را در تنظیمات پنل فعال کنید و دامنه/پورت/مسیر را بررسی کنید.
[L7221] ⚠️ لینک اشتراک ثبت نشده
[L7221] برای این سرویس لینک اشتراک ذخیره نشده است.
[L7229] <b>🔗 لینک اشتراک سرویس {esc(s.publicId)}</b>

<code>{esc(s.subscriptionLink)}</code>

💡 برای کپی، روی لینک بزنید و در برنامه به‌عنوان Subscription‏ اضافه کنید.
[L7240] ✅ ارسال شد
[L7240] لینک و QR اشتراک برای کاربر ارسال شد.
[L7247] ❌ ارسال ناموفق بود
[L7248] پیام به کاربر نرسید.
[L7250] ممکن است کاربر ربات را مسدود کرده باشد.
[L7279] ⚠️ این سرور سرویس ثبت‌شده دارد و حذف نمی‌شود.
[L7288] <b>🗑 حذف سرور</b>
[L7289] آیا از حذف سرور {esc(s.name)} {esc(s.flag)} مطمئنید؟
این عمل قابل بازگشت نیست.
[L7292] ✅ بله، حذف شود
[L7293] ❌ خیر
[L7307] ✅ سرور حذف شد.
[L7307] ↩️ بازگشت
[L7313] 🔄 در حال بروزرسانی...
[L7336] 🧮 فیلتر نوع
[L7337] گروه تراکنش‌ها را انتخاب کنید.
[L7339] برای جستجوی دقیق‌تر، وضعیت مورد نظر را انتخاب کنید.
[L7343] {KEEP_ROW}✅ موفق
[L7344] ❌ ناموفق
[L7346] {KEEP_ROW}⏳ در انتظار
[L7361] 🧾 تراکنش‌ها
[L7362] فهرست همه‌ی تراکنش‌های مالی کاربران.
[L7399] ⚠️ لغو سفارش
[L7400] آیا از لغو این سفارش مطمئن هستید؟
[L7403] 🆔
[L7403] سفارش
[L7404] 💵
[L7404] مبلغ برگشتی
[L7407] مبلغ به کیف پول کاربر برمی‌گردد.
[L7409] 🚫 تأیید لغو سفارش
[L7419] ℹ️ سفارش پیدا نشد
[L7419] سفارش مورد نظر در سیستم وجود ندارد.
[L7425] ℹ️ عملیات تکراری
[L7425] این سفارش دیگر در حال پردازش نیست.
[L7446] refund failed
[L7453] ↩️ سفارش لغو شد
[L7453] سفارش شما لغو و مبلغ آن به کیف پول شما برگردانده شد.
[L7454] 💵
[L7454] مبلغ
[L7459] ✅ سفارش لغو شد
[L7459] سفارش لغو و مبلغ به کیف پول کاربر برگردانده شد.
[L7460] 💵
[L7460] مبلغ
[L7509] <b>✍️ پاسخ به درخواست {t.publicId}</b>

متن پاسخ را ارسال کنید.
[L7510] ❌ انصراف
[L7524] 📝 یادداشت داخلی
[L7525] یادداشت را بنویسید. کاربر آن را نمی‌بیند.
[L7527] یادداشت در تاریخچه‌ی درخواست ذخیره می‌شود.
[L7529] ❌ انصراف
[L7542] {tkE(status)} {tkL(status)}
[L7546] ✏️ تغییر وضعیت
[L7547] وضعیت جدید درخواست را انتخاب کنید.
[L7548] وضعیت فعلی
[L7549] با «حل‌شده»، پیام اطلاع‌رسانی برای کاربر ارسال می‌شود.
[L7573] {prioE(priority)} {prioL(priority)}
[L7579] ⚡ اولویت درخواست
[L7580] اولویت جدید را انتخاب کنید.
[L7583] ⚡
[L7583] اولویت فعلی
[L7583] {prioE(t.priority)} {esc(prioL(t.priority))}
[L7585] اولویت فقط برای مدیریت است و کاربر آن را نمی‌بیند.
[L7614] ✅ <b>درخواست {row.public_id} حل شد</b>

اگر مشکل دیگری دارید، یک درخواست جدید ثبت کنید.
[L7615] 🆕 درخواست جدید
[L7632] 📋 وضعیت درخواست پشتیبانی
[L7633] وضعیت درخواست شما تغییر کرد.
[L7636] 📌
[L7636] نوع مشکل
[L7637] وضعیت جدید
[L7640] برای پیگیری از «💬 پشتیبانی» استفاده کنید.
[L7646] <b>✅ وضعیت تغییر کرد</b>

🎫 درخواست: <code>{row.public_id}</code>
📌 وضعیت جدید: {tkE(c ?? "")} {esc(tkL(c ?? ""))}
[L7670] ✅ تغییر ذخیره شد
[L7671] اولویت درخواست به‌روزرسانی شد.
[L7674] ⚡
[L7674] اولویت جدید
[L7674] {prioE(c ?? "")} {esc(prioL(c ?? ""))}
[L7676] می‌توانید درخواست را دوباره بررسی کنید.
[L7712] ✅ سرور تست تغییر کرد
[L7713] 🌍
[L7713] سرور جدید
[L7713] {esc(s.location)} {s.flag}
[L7727] ⚠️ غیرفعال کردن تست رایگان
[L7728] آیا مطمئنید؟ کاربران جدید دیگر تست رایگان نمی‌بینند.
[L7730] هر وقت می‌توانید دوباره فعالش کنید.
[L7732] ⚪ تأیید غیرفعال‌سازی
[L7741] ✅ وضعیت تست رایگان تغییر کرد
[L7742] 🟢 وضعیت جدید: فعال
[L7742] ⚪ وضعیت جدید: غیرفعال
[L7754] ✅ وضعیت تست رایگان تغییر کرد
[L7755] 🟢 وضعیت جدید: فعال
[L7755] ⚪ وضعیت جدید: غیرفعال
[L7764] ✏️ ویرایش حجم و مدت تست
[L7764] مقادیر جدید را در ۲ خط ارسال کنید.
[L7765] 1️⃣ حجم تست (گیگابایت، مثلاً 0.2 برای ۲۰۰ مگابایت): 0.2
[L7765] 2️⃣ مدت اعتبار (روز): 1
[L7773] 🖼️ تغییر تصویر
[L7773] تصویر جدید پیام تشکر را ارسال کنید.
[L7774] 🖼️
[L7774] تصویر فعلی
[L7774] تنظیم شده
[L7774] تنظیم نشده
[L7780] یا تصویر فعلی را حذف کنید:
[L7781] 🗑️ حذف تصویر
[L7789] ✅ تصویر حذف شد
[L7789] پیام تشکر از این پس فقط متنی ارسال می‌شود.
[L7798] 📝 ویرایش متن
[L7799] متن جدید پیام تشکر را ارسال کنید (حداکثر {fa(t.imageFileId ? CAPTION_LIMIT : TEXT_LIMIT)} کاراکتر).
[L7800] متن فعلی:
{esc(t.text.slice(0, 1500)) || "—"}
[L7801] برای پررنگ کردن از **متن** استفاده کنید.
[L7811] ℹ️ متن تنظیم نشده
[L7811] ابتدا متن پیام را وارد کنید.
[L7828] ⚠️ غیرفعال کردن پیام تشکر
[L7829] آیا مطمئنید؟ کاربران دیگر پیام تشکر بعد از خرید را نمی‌بینند.
[L7831] هر وقت می‌توانید دوباره فعالش کنید.
[L7833] ⚪ تأیید غیرفعال‌سازی
[L7856] 👤 انتخاب مخاطب
[L7856] اعلان برای چه گروهی ارسال شود؟
[L7858] 👤
[L7858] همه کاربران
[L7859] 📦
[L7859] دارای سرویس
[L7860] ⚪
[L7860] بدون سرویس
[L7864] 👤 همه کاربران
[L7866] 📦 دارای سرویس
[L7867] ⚪ بدون سرویس
[L7879] 📝 متن اعلان
[L7880] متن اعلان را ارسال کنید.
[L7881] 👤
[L7881] گروه
[L7882] حداکثر ۳٬۰۰۰ کاراکتر مجاز است.
[L7893] ℹ️ عملیات تکراری
[L7893] این اعلان قبلاً ارسال شده یا پیش‌نویس آن پیدا نشد.
[L7897] 📢 اطلاعیه ApexNet
[L7934] ✅ ارسال اعلان پایان یافت
[L7935] گزارش نهایی ارسال:
[L7936] ✅
[L7936] موفق
[L7936] ❌
[L7936] ناموفق
[L7938] ارسال ناموفق معمولاً برای کاربرانی است که ربات را مسدود کرده‌اند.
[L7939] اعلان به همه مخاطبان رسید.
[L7951] ℹ️ متن دیگر در دسترس نیست
[L7951] این پیش‌نمایش منقضی شده؛ دوباره اعلان را بسازید.
[L7955] 📝 متن کامل اعلان
[L7970] 📊 گزارش ارسال
[L7971] آخرین اعلان‌های ارسال‌شده.
[L7975] 📅
[L7977] ✅ {fa(Number(r.details?.sent ?? 0))} · ❌ {fa(Number(r.details?.failed ?? 0))}
[L7981] هنوز اعلانی ارسال نشده است.
[L7996] ابتدا مبلغ پاداش را تعیین کنید.
[L8005] ⚠️ غیرفعال کردن برنامه دعوت
[L8006] آیا مطمئنید؟ دعوت‌های جدید دیگر پاداشی نمی‌گیرند.
[L8008] هر وقت می‌توانید دوباره فعالش کنید.
[L8010] ⚪ تأیید غیرفعال‌سازی
[L8047] 👤 دعوت‌کنندگان
[L8048] فهرست دعوت‌کنندگان بر اساس تعداد دعوت.
[L8051] برای مشاهده پروفایل روی نام دعوت‌کننده بزنید.
[L8052] هنوز دعوتی ثبت نشده است.
[L8056] 👤 {esc(nm.get(id) ?? "#" + id)}: {fa(cnt)} دعوت
[L8089] 💵 پاداش‌ها
[L8090] آخرین پاداش‌های پرداخت‌شده.
[L8093] 🔢
[L8093] تعداد کل
[L8094] 💰
[L8094] مجموع
[L8095] 📄
[L8095] صفحه
[L8095] {fa(page + 1)} از {fa(pages(all.length))}
[L8099] هر ردیف دعوت‌کننده و دوست دعوت‌شده را نشان می‌دهد.
[L8100] هنوز پاداشی پرداخت نشده است.
[L8105] ✅ {first(r.referrer_user_id)} ← {first(r.referred_user_id)} · {fa(Number(r.reward_amount_toman ?? 0))}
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
[L6793] ❌ تمدید انجام نشد
[L6793] بعد از بررسی وضعیت پنل دوباره تلاش کنید.
```

**Buttons:**
```
[ 🔄 تلاش مجدد ] → admin:srenok:{b}:{c}
```

#### progress()
**File:** `src/lib/bot/admin.ts`

```
[L7903] 📢 در حال ارسال اعلان
[L7903] لطفاً تا پایان ارسال منتظر بمانید.
[L7905] 🔢
[L7905] ارسال‌شده
[L7905] {fa(ok + fail)} از {fa(ids.length)}
[L7907] ⏳
[L7908] پیشرفت
[L7909] {fa(ids.length ? Math.floor(((ok + fail) / ids.length) * 100) : 100)}٪
```

#### handleAdminText()
**File:** `src/lib/bot/admin.ts`

```
[L8147] ↩️ بازگشت
[L8166] ⌛ زمان عملیات تمام شد
[L8167] دوباره از ثبت کارت شروع کنید.
[L8169] از دکمهٔ «➕ ثبت کارت» دوباره شروع کنید.
[L8172] ⌛ زمان عملیات تمام شد
[L8173] مهلت ورود اطلاعات به پایان رسید.
[L8175] دوباره از منو شروع کنید.
[L8177] ➕ ثبت کارت
[L8203] c{from}-{to}
[L8208] ⚠️ بازه نامعتبر
[L8209] دو تاریخ معتبر شمسی بفرستید؛ پایان نباید قبل از شروع باشد.
[L8211] مثال: ۱۴۰۵/۰۹/۰۱ و در خط بعد ۱۴۰۵/۰۹/۱۲
[L8253] ✅ مبلغ پاداش بروزرسانی شد
[L8253] 💵
[L8253] مبلغ جدید
[L8261] {KEEP_ROW}🔎 جستجوی دوباره
[L8274] 🔎 تراکنش پیدا شد
[L8276] 🆔
[L8276] شناسه
[L8277] برای دیدن جزئیات روی دکمه بزنید.
[L8279] 🧾 جزئیات تراکنش
[L8291] 🔎 کاربر پیدا شد
[L8293] 🔢
[L8293] آیدی
[L8294] تراکنش‌های این کاربر را ببینید.
[L8296] 🧾 تراکنش‌های کاربر
[L8316] 🔎 جستجوی دوباره
[L8322] ℹ️ کاربری پیدا نشد
[L8323] کاربری با این مشخصات پیدا نشد.
[L8325] مشخصات را بررسی کنید و دوباره جستجو کنید.
[L8334] 🔎 نتایج جستجو
[L8335] کاربران مطابق با مشخصات شما:
[L8336] 🔢
[L8336] تعداد
[L8339] برای ورود به کیف پول روی نام کاربر بزنید.
[L8340] برای مشاهده پروفایل روی نام کاربر بزنید.
[L8346] {u.firstName}{u.lastName ? " " + u.lastName : ""}
[L8369] 🔎 جستجوی دوباره
[L8374] ℹ️ موردی پیدا نشد
[L8375] موردی با این شناسه پیدا نشد.
[L8377] شناسه را بررسی کنید و دوباره جستجو کنید.
[L8385] 🔎 نتایج جستجو
[L8386] موارد مطابق با شناسه‌ی شما:
[L8387] 🔢
[L8387] تعداد
[L8388] برای مشاهده جزئیات روی هر مورد بزنید.
[L8421] 🔎 جستجوی دوباره
[L8426] ℹ️ سرویسی پیدا نشد
[L8427] سرویسی با این مشخصات پیدا نشد.
[L8429] مشخصات را بررسی کنید و دوباره جستجو کنید.
[L8439] 🔎 نتایج جستجو
[L8440] سرویس‌های مطابق با مشخصات شما:
[L8441] 🔢
[L8441] تعداد
[L8442] برای مشاهده جزئیات روی هر سرویس بزنید.
[L8457] ⚠️ مبلغ نامعتبر است
[L8457] فقط عدد مثبت ارسال کنید.
[L8457] 💵
[L8457] نمونه
[L8473] ⚠️ موجودی کافی نیست
[L8474] موجودی کاربر برای این کاهش کافی نیست.
[L8476] مبلغ کمتری وارد کنید.
[L8488] 👛 تأیید اصلاح موجودی
[L8489] لطفاً جزئیات عملیات را بررسی و تأیید کنید.
[L8492] 👤
[L8492] کاربر
[L8493] ➕
[L8493] ➖
[L8493] نوع عملیات
[L8493] افزایش
[L8493] کاهش
[L8494] 💵
[L8494] مبلغ
[L8495] 👛
[L8495] موجودی فعلی
[L8496] 👛
[L8496] موجودی پس از عملیات
[L8499] پس از تأیید، عملیات قابل بازگشت نیست.
[L8501] ✅ تأیید و اعمال
[L8515] ✉️ پیام از مدیریت ApexNet
[L8519] ✅ پیام ارسال شد
[L8519] پیام شما با موفقیت به کاربر رسید.
[L8524] ❌ ارسال پیام ناموفق بود
[L8525] پیام به کاربر نرسید.
[L8527] ممکن است کاربر ربات را مسدود کرده باشد.
[L8540] ⚠️ پیام نامعتبر است.
لطفاً متن پاسخ را ارسال کنید.
[L8541] ❌ انصراف
[L8556] <b>💬 پاسخ پشتیبانی</b>

🎫 درخواست: <code>{t.publicId}</code>

{esc(body)}
[L8561] ✍️ ارسال پیام جدید
[L8562] ✅ مشکلم حل شد
[L8575] ⚠️ ارسال به کاربر ممکن نشد
[L8576] کاربر ربات را مسدود کرده است یا پیام قابل ارسال نیست.
[L8578] پاسخ ذخیره نشد؛ بعداً دوباره تلاش کنید.
[L8598] <b>✅ پاسخ ارسال شد</b>

🎫 درخواست: <code>{t.publicId}</code>
👤 کاربر: <b>{payUserName(u)}</b>
🕒 زمان: {tWhen(new Date())}
📌 وضعیت جدید: 🕐 منتظر کاربر
[L8599] 🎫 مشاهده درخواست
[L8611] ⚠️ یادداشت خالی است
[L8611] ⚠️ پاسخ خالی است
[L8612] لطفاً متن یادداشت را بنویسید.
[L8612] لطفاً متن پاسخ را بنویسید.
[L8614] فقط متن ارسال کنید.
[L8616] ❌ انصراف
[L8630] ✅ یادداشت ذخیره شد
[L8631] یادداشت فقط برای مدیران قابل مشاهده است.
[L8633] می‌توانید به درخواست برگردید.
[L8644] ⚠️ متن بیش از حد طولانی است
[L8645] حداکثر ۳٬۰۰۰ کاراکتر مجاز است.
[L8647] متن را کوتاه‌تر کنید.
[L8661] 📢 پیش‌نمایش اعلان
[L8662] لطفاً متن و مخاطبان را بررسی و تأیید کنید.
[L8665] 👤
[L8665] مخاطب
[L8666] 🔢
[L8666] تعداد دریافت‌کنندگان
[L8667] 📝
[L8667] متن اعلان
[L8670] پس از تأیید، ارسال قابل توقف نیست.
[L8673] ✅ تأیید و ارسال
[L8682] ℹ️ منتظر تأیید
[L8682] برای ادامه از دکمه «✅ تأیید و ارسال» یا «❌ انصراف» استفاده کنید.
[L8691] ⚠️ قیمت نامعتبر است
[L8691] فقط عدد مثبت ارسال کنید.
[L8691] 💵
[L8691] نمونه
[L8712] ✅ قیمت بروزرسانی شد
[L8712] قیمت جدید اعمال شد.
[L8713] 💵
[L8713] قیمت جدید
[L8740] ⚠️ مقادیر نامعتبر است
[L8740] حجم باید عددی بزرگ‌تر از صفر و مدت یک عدد صحیح مثبت باشد.
[L8750] ✅ تنظیمات تست بروزرسانی شد
[L8751] 📦
[L8751] حجم جدید
[L8751] 📅
[L8751] مدت جدید
[L8751] {fa(days)} روز
[L8758] ⚠️ تصویر ارسال نشد
[L8758] لطفاً یک تصویر ارسال کنید.
[L8768] ⚠️ متن بیش از حد طولانی است
[L8770] وقتی تصویر فعال است، حداکثر {fa(CAPTION_LIMIT)} کاراکتر مجاز است.
[L8771] حداکثر {fa(TEXT_LIMIT)} کاراکتر مجاز است.
[L8774] متن را کوتاه‌تر کنید یا تصویر را حذف کنید.
[L8774] متن را کوتاه‌تر کنید.
[L8784] ✅ متن بروزرسانی شد
[L8784] متن پیام تشکر تغییر کرد.
[L8807] تعداد خطوط باید دقیقاً ۴ باشد.
[L8839] ✅ تنظیمات اشتراک ذخیره شد
[L8840] لینک‌های جدید با تنظیمات ثبت‌شده ساخته می‌شوند.
[L8841] 🔗
[L8841] اشتراک
[L8841] ثبت شده ✅
[L8844] Subscription را در پنل فعال کنید؛ تا آن زمان لینک کاربران کار نمی‌کند.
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
[L8803] ⚠️ اطلاعات نامعتبر است
[L8803] ۴ خط را دوباره ارسال کنید.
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

#### menuActionFromLabel()
**File:** `src/lib/bot/keyboards.ts`

```
[L55] 📲 راهنمای اتصال
[L56] 🎧 پشتیبانی
[L57] 🪪 حساب کاربری
[L58] 🛍️ خرید سرویس
[L59] 👥 دعوت دوستان
[L60] 🎁 دعوت دوستان
[L61] 👤 حساب کاربری
[L62] 💬 پشتیبانی
[L63] 🎫 پشتیبانی
[L64] 🆓 تست رایگان
```

#### serverKeyboard()
**File:** `src/lib/bot/keyboards.ts`

```
[L77] {servers[i]!.flag} {servers[i]!.name}
[L79] {second.flag} {second.name}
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
[L89] {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(volume)} {language === "fa" ? "گیگابایت" : "GB"}
[L96] ✏️ حجم دلخواه
[L96] ✏️ Custom volume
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
[L112] {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(days)} {language === "fa" ? "روز" : "days"}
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
[L134] 🗑️ حذف کد تخفیف
[L135] 🗑️ Remove discount code
[L137] 🏷️ اعمال کد تخفیف
[L138] 🏷️ Apply discount code
[L139] {prefix}:discount:remove
[L139] {prefix}:discount:apply
```

**Buttons:**
```
[ {hasDiscount ? «{fa ? «🗑️ حذف کد تخفیف» : «🗑️ Remove discount code»}» : «{fa ? «🏷️ اعمال کد تخفیف» : «🏷️ Apply discount code»}»} ] → {hasDiscount ? «{prefix}:discount:remove» : «{prefix}:discount:apply»}
```

#### reviewKeyboard()
**File:** `src/lib/bot/keyboards.ts`

```
[L148] {KEEP_ROW}{fa ? "✅ تأیید و پرداخت" : "✅ Confirm and pay"}
[L152] {KEEP_ROW}{fa ? "🎟 اعمال کد تخفیف" : "🎟 Apply discount code"}
[L156] {KEEP_ROW}{fa ? "❌ لغو" : "❌ Cancel"}
[L157] 🔙 بازگشت
[L157] 🔙 Back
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
[L176] {first.status === "active" ? "🟢" : "🔴"} {first.isTrial ? "🆓 " : ""}{first.code} {first.flag}
[L181] {second.status === "active" ? "🟢" : "🔴"} {second.isTrial ? "🆓 " : ""}{second.code} {second.flag}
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
[L196] 🔐 دریافت کانفیگ
[L196] 🔐 Get configuration
[L197] 📱 QR کد
[L197] 📱 QR code
[L199] 📊 مصرف سرویس
[L199] 📊 Service usage
[L201] 🔄 تمدید سرویس
[L201] 🔄 Renew service
[L201] ↩️ بازگشت
[L201] ↩️ Back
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
[L213] {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(duration)} {language === "fa" ? "روز" : "days"}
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
[L234] 🔐 دریافت کانفیگ
[L234] 🔐 Get configuration
[L235] 📱 QR کد
[L235] 📱 QR code
[L237] 📦 سرویس‌های من
[L237] 📦 My services
[L238] 🏠 منوی اصلی
[L238] 🏠 Main menu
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
[L244] ➕ شارژ کیف پول
[L244] ➕ Add funds
[L245] 📜 تراکنش‌ها
[L245] 📜 Transactions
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
[L253] 🔌 مشکل اتصال
[L253] 🔌 Connection
[L254] 📦 مشکل سرویس
[L254] 📦 Service
[L256] 💳 مشکل پرداخت
[L256] 💳 Payment
[L257] 🛒 مشکل خرید
[L257] 🛒 Purchase
[L259] ❓ سایر موارد
[L259] ❓ Other
[L261] 📋 درخواست‌های من
[L261] 📋 My requests
[L263]  ({new Intl.NumberFormat(fa ? "fa-IR" : "en-US").format(activeTickets)})
[L268] ↩️ بازگشت
[L268] ↩️ Back
[L269] 🏠 منوی اصلی
[L269] 🏠 Main menu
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
[L275] 🌐 تغییر زبان
[L275] 🌐 Change language
[L277] 🔔 اعلان سرویس
[L277] 🔔 Service alerts
[L278] 💳 اعلان پرداخت
[L278] 💳 Payment alerts
[L280] 📅 اعلان انقضا
[L280] 📅 Expiry alerts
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
[L288] 🔌 مشکل اتصال
[L288] 🔌 Connection issue
[L289] 📦 مشکل سرویس
[L289] 📦 Service issue
[L291] 💳 مشکل پرداخت
[L291] 💳 Payment issue
[L292] 🛒 مشکل خرید
[L292] 🛒 Purchase issue
[L294] ❓ سایر موارد
[L294] ❓ Other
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
[L301] {prefix}:discount:cancel
```

**Buttons:**
```
[ ❌ لغو / ❌ Cancel ] → {prefix}:discount:cancel
```

#### trialHome()
**File:** `src/lib/bot/keyboards.ts`

```
[L304] 🏠 منوی اصلی
[L304] 🏠 Main menu
```

#### trialBack()
**File:** `src/lib/bot/keyboards.ts`

```
[L305] ↩️ بازگشت
[L305] ↩️ Back
```

#### trialIntroKeyboard()
**File:** `src/lib/bot/keyboards.ts`

```
[L310] ✅ دریافت تست رایگان
[L310] ✅ Claim free trial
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
[L320] 📦 سرویس‌های من
[L320] 📦 My services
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
[L331] 📦 سرویس‌های من
[L331] 📦 My services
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
[L86] Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36
[L88] application/json, text/plain, */*
[L89] en-US,en;q=0.9
[L129] خطای HTTP 530: سرور ربات اجازهٔ اتصال مستقیم به آدرس IP را ندارد. برای پنل یک دامنه (مثلاً panel.example.com) تنظیم کنید و آدرس پنل را با دامنه وارد کنید.
[L130] خطای HTTP 530: دامنهٔ پنل به سرور وصل نیست (DNS دامنه یا پروکسی Cloudflare را بررسی کنید و مطمئن شوید پنل روشن است).
```

#### captureCookies()
**File:** `src/lib/bot/three-x-ui.ts`

```
[L164] {name}={value}
```

#### inbounds()
**File:** `src/lib/bot/three-x-ui.ts`

```
[L215] {this.apiBase}/list
[L219] {this.apiBase}/list
```

#### verify()
**File:** `src/lib/bot/three-x-ui.ts`

```
[L238] Inbound با شماره {this.server.inboundId} در پنل وجود ندارد (موجود: {rows.map((r) => r.id).join("، ") || "هیچ"})
[L242] پروتکل {protocol || "نامشخص"} پشتیبانی نمی‌شود
```

#### provision()
**File:** `src/lib/bot/three-x-ui.ts`

```
[L370] apex-{input.userId}-{input.serviceId.slice(0, 12)}
[L408] {this.apiBase}/addClient
[L421] : {msg}
```

#### deleteClient()
**File:** `src/lib/bot/three-x-ui.ts`

```
[L461] {this.apiBase}/{encodeURIComponent(this.server.inboundId)}/delClientByEmail/{encodeURIComponent(clientEmail)}
[L465] panel/api/clients/del/{encodeURIComponent(clientEmail)}
```

#### getUsedBytes()
**File:** `src/lib/bot/three-x-ui.ts`

```
[L498] {this.apiBase}/getClientTraffics/{encodeURIComponent(clientEmail)}
```

#### updateClientExpiryTime()
**File:** `src/lib/bot/three-x-ui.ts`

```
[L553] {this.apiBase}/updateClient/{encodeURIComponent(clientUuid)}
[L559] panel/api/clients/update/{encodeURIComponent(clientEmail)}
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
[L108] uw ut wadd wok wamount fin fpend ftxh ftf fts ftc fttypes ftexport frep ftx fref fpay fw tx txnop fstat pay payimg payok payokc payno paynor paynord paynocustok payrc payrsn paycfg paytg paytgoff paymin paymax paywin cards card cardadd cardedit cardtg cardtgoff carddel carddelok cardbk cardsave cardnum cardowner cardbank cardconf cardown dc dcl dc1 dcnew dced dcef dcev dcok dcconfirm dctg dctgoff dcdel dcdelok dcrep dcq dcw dcwr dcwt dcwx dcwm dcwu dcwp dcwe dcwd dcwv dcwb dcwj dcwc dccf dccx ref refset refsettgl refsettgloff refsetamt refamt refl refrw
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
[L23] {cpFa(Number(v))} تومان
```

#### cpWhen()
**File:** `src/lib/bot/card-payments.ts`

```
[L28] ‏{JDATE.format(date)} - {JTIME.format(date)}
```

#### cpCode()
**File:** `src/lib/bot/card-payments.ts`

```
[L36] <code>{cpEsc(s)}</code>
```

#### L()
**File:** `src/lib/bot/card-payments.ts`

```
[L53] {emoji} {label} : {value}
```

#### T()
**File:** `src/lib/bot/card-payments.ts`

```
[L59] <b>{title}</b>
[L61] <b>{markTitle(boldMatch[1]!)}</b>
```

#### STATUS_FA()
**File:** `src/lib/bot/card-payments.ts`

```
[L243] 🕐
[L243] در انتظار رسید
[L244] ⏳
[L244] در انتظار تأیید
[L245] ✅
[L245] تأیید شده
[L246] ❌
[L246] رد شده
[L247] ⌛
[L247] منقضی
```

#### A()
**File:** `src/lib/bot/card-payments.ts`

```
[L254] {emoji} {label}: {value}
```

#### adminAlertCaption()
**File:** `src/lib/bot/card-payments.ts`

```
[L256] 💳 رسید جدید
[L257] یک رسید کارت‌به‌کارت برای بررسی رسیده است.
[L259] 👤
[L259] کاربر
[L259] {user.firstName} {user.lastName ?? ""}
[L260] 🆔
[L260] شناسه
[L261] 💰
[L261] مبلغ
[L262] 💳
[L262] کارت مقصد
[L262] {cpEsc(card.bank)} · {last4(card.cardNumber)}
[L263] 🧾
[L263] کد پیگیری
[L264] 🕒
[L264] زمان ارسال
[L266] 💡 رسید را با مبلغ و کارت مقصد مقایسه کنید.
```

#### adminAlertKeyboard()
**File:** `src/lib/bot/card-payments.ts`

```
[L271] ✅ تأیید
[L272] ❌ رد
[L274] 👤 پروفایل کاربر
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
[L279] ✅ پرداخت شما تأیید شد
[L281] 💰
[L281] مبلغ
[L282] 💳
[L282] موجودی فعلی
[L283] 🆔
[L283] شناسه
[L285] 💡 حالا می‌توانید سرویس بخرید یا تمدید کنید.
```

#### userApprovedKb()
**File:** `src/lib/bot/card-payments.ts`

```
[L288] 🛍️ خرید سرویس
[L288] 📦 سرویس‌های من
```

**Buttons:**
```
[ 📦 سرویس‌های من ] → menu:services
[ 🛍️ خرید سرویس ] → menu:buy
```

#### userRejectedText()
**File:** `src/lib/bot/card-payments.ts`

```
[L291] ❌ پرداخت شما تأیید نشد
[L292] 🆔
[L292] شناسه
[L292] 📝
[L292] دلیل
[L293] 💡 اگر پرداخت کرده‌اید، رسید درست را دوباره بفرستید یا به پشتیبانی پیام دهید.
```

#### userRejectedKb()
**File:** `src/lib/bot/card-payments.ts`

```
[L296] 🎫 پشتیبانی
[L296] 💳 تلاش دوباره
```

**Buttons:**
```
[ 💳 تلاش دوباره ] → menu:wallet
[ 🎫 پشتیبانی ] → menu:support
```

#### HOME_ROW()
**File:** `src/lib/bot/card-payments.ts`

```
[L300] 🏠 منوی اصلی
```

**Buttons:**
```
[ 🏠 منوی اصلی ] → menu:home
```

#### unavailable()
**File:** `src/lib/bot/card-payments.ts`

```
[L319] ⚠️ این روش پرداخت فعلاً در دسترس نیست
[L320] لطفاً بعداً دوباره تلاش کنید یا با پشتیبانی در تماس باشید.
[L323] 💬 پشتیبانی
[L323] ↩️ بازگشت
```

**Buttons:**
```
[ ↩️ بازگشت ] → menu:wallet
[ 💬 پشتیبانی ] → menu:support
```

#### methodPicker()
**File:** `src/lib/bot/card-payments.ts`

```
[L331] 💳 شارژ کیف پول
[L332] روش پرداخت موردنظر را انتخاب کنید.
[L333] 💰
[L333] موجودی فعلی
[L334] 💡 مبلغ پس از تأیید، به کیف پول شما اضافه می‌شود.
[L338] 💳 کارت به کارت
[L340] ↩️ بازگشت
```

**Buttons:**
```
[ ↩️ بازگشت ] → menu:wallet
[ 💳 کارت به کارت ] → cpay:card
```

#### amountScreen()
**File:** `src/lib/bot/card-payments.ts`

```
[L367] cpay:amt:{v}
[L371] ✏️ مبلغ دلخواه
[L371] ↩️ بازگشت
[L376] 💰 <b>مبلغ شارژ کیف پول</b>
[L377] مبلغ موردنظر را از دکمه‌های زیر انتخاب کنید
یا عدد دلخواه خود را بفرستید.
[L379] 📉
[L379] حداقل مبلغ
[L380] 📈
[L380] حداکثر مبلغ
[L381] 👛
[L381] موجودی فعلی
[L383] 💡 مبلغ را به تومان و با اعداد فارسی یا انگلیسی بنویسید.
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
[L400] ⚠️ مبلغ نامعتبر
[L401] مبلغ باید بین {cpMoney(s.minAmount)} تا {cpMoney(s.maxAmount)} باشد.
[L402] 💡 فقط عدد بفرستید.
[L404] ↩️ بازگشت
[L418] ⚠️ درخواست باز زیاد است
[L419] شما ۳ درخواست شارژ باز دارید.
[L420] 💡 ابتدا رسید درخواست‌های قبلی را ارسال کنید یا منتظر بررسی بمانید.
[L422] 💬 پشتیبانی
```

**Buttons:**
```
[ ↩️ بازگشت ] → cpay:card
[ 💬 پشتیبانی ] → menu:support
```

#### cardInfo()
**File:** `src/lib/bot/card-payments.ts`

```
[L440] 💳 پرداخت کارت به کارت
[L441] مبلغ زیر را دقیقاً به کارت زیر واریز کنید.
[L443] 💰
[L443] مبلغ
[L444] 💳
[L444] شماره کارت
[L445] 👤
[L445] به نام
[L446] 🏦
[L446] بانک
[L447] 🧾
[L447] کد پیگیری
[L448] ⏳
[L448] مهلت پرداخت
[L448] {cpFa(minutes)} دقیقه
[L450] 💡 پس از واریز، روی «ارسال رسید» بزنید و تصویر رسید را بفرستید.
[L453] 📤 ارسال رسید
[L453] cpay:rcpt:{p.id}
[L455] ↩️ تغییر مبلغ
[L455] cpay:chg:{p.id}
[L456] ❌ انصراف
[L456] cpay:x:{p.id}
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
[L463] ⌛ مهلت پرداخت تمام شد
[L464] این درخواست منقضی شده است.
[L465] 🧾
[L465] کد پیگیری
[L466] 💡 اگر هنوز واریز نکرده‌اید، یک درخواست جدید بسازید.
[L468] ➕ شارژ جدید
```

**Buttons:**
```
[ ➕ شارژ جدید ] → cpay:card
```

#### askReceipt()
**File:** `src/lib/bot/card-payments.ts`

```
[L509] ℹ️ رسید قبلاً ارسال شده
[L510] این پرداخت در حال بررسی یا رسیدگی‌شده است.
[L511] 🧾
[L511] کد پیگیری
[L513] 👛 کیف پول
[L517] cpay:receipt:{p.id}
[L521] 📤 ارسال رسید
[L522] تصویر رسید پرداخت را بفرستید.
[L523] 🧾
[L523] کد پیگیری
[L523] 💰
[L523] مبلغ
[L524] 💡 رسید باید شماره پیگیری و مبلغ را نشان دهد.
[L526] ❌ انصراف
[L526] cpay:x:{p.id}
```

**Buttons:**
```
[ 👛 کیف پول ] → menu:wallet
[ ❌ انصراف ] → cpay:x:{p.id}
```

#### handleCardPayCallback()
**File:** `src/lib/bot/card-payments.ts`

```
[L579] ✏️ مبلغ دلخواه
[L580] مبلغ موردنظر را به تومان بفرستید.
[L581] 📉
[L581] حداقل
[L581] 📈
[L581] حداکثر
[L582] 💡 فقط عدد بفرستید.
[L584] ↩️ بازگشت
[L584] ❌ انصراف
[L604] ❌ درخواست لغو شد
[L604] درخواست شارژ لغو شد و هیچ مبلغی ثبت نشد.
[L605] 👛 کیف پول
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
[L621] ⌛ زمان عملیات تمام شد
[L622] مهلت ورود اطلاعات به پایان رسید.
[L623] 💡 دوباره از کیف پول شروع کنید.
[L625] 👛 کیف پول
[L635] ⚠️ مبلغ نامعتبر
[L636] مبلغ باید بین {cpMoney(s.minAmount)} تا {cpMoney(s.maxAmount)} باشد.
[L637] 💡 فقط عدد بفرستید.
[L642] ↩️ بازگشت
[L643] ❌ انصراف
[L660] ⚠️ رسید نامعتبر
[L660] لطفاً تصویر رسید را به‌صورت عکس بفرستید.
[L662] ❌ انصراف
[L662] cpay:x:{p?.id ?? ""}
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
[L702] ✅ رسید دریافت شد
[L703] پرداخت شما در حال بررسی است.
[L705] 🧾
[L705] کد پیگیری
[L706] 💰
[L706] مبلغ
[L707] ⏳
[L707] وضعیت
[L707] در انتظار تأیید
[L709] 💡 معمولاً بررسی کمتر از چند دقیقه طول می‌کشد. نتیجه همین‌جا اطلاع داده می‌شود.
[L711] 👛 کیف پول
```

**Buttons:**
```
[ 👛 کیف پول ] → menu:wallet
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

#### navRow()
**File:** `src/lib/bot/referrals.ts`

```
[L76] ↩️ بازگشت
[L76] 🏠 منوی اصلی
```

**Buttons:**
```
[ 🏠 منوی اصلی ] → menu:home
[ ↩️ بازگشت ] → menu:home
```

#### referralScreen()
**File:** `src/lib/bot/referrals.ts`

```
[L82] 🎁 پاداش هر دعوت: {cpMoney(settings.rewardToman)}
[L83] 👤 دعوت‌شده‌ها: {n(stats.total)}
[L84] ✅ پاداش دریافت‌شده: {cpMoney(stats.sum)}
[L89] 💡 پس از عضویت دوست شما، {cpMoney(settings.rewardToman)} بلافاصله به کیف پولتان اضافه می‌شود.
[L90] 💡 لینک شما فعال است و دعوت‌ها شمارش می‌شوند.
[L91] 👥 <b>دعوت دوستان</b>

دوستانتان را دعوت کنید و پاداش بگیرید.

{lines}

🔗 لینک دعوت:
{cpEsc(link)}

{tip}
[L93] 📤 اشتراک‌گذاری لینک
[L93] https://t.me/share/url?url={encodeURIComponent(link)}
[L94] 📋 دعوت‌های من
```

**Buttons:**
```
[ 📋 دعوت‌های من ] → ref:list:0
[ 📤 اشتراک‌گذاری لینک ] → URL: https://t.me/share/url?url={encodeURIComponent(link)}
```

#### referralList()
**File:** `src/lib/bot/referrals.ts`

```
[L113] 📋 دعوت‌های من
[L114] وضعیت پاداش هر دوست دعوت‌شده.
[L115] 🔢
[L115] تعداد کل
[L115] 📄
[L115] صفحه
[L115] {n(page + 1)} از {n(pagesN)}
[L117] 💡 پاداش هر دوست پس از عضویت او به کیف پول شما اضافه می‌شود.
[L118] 💡 هنوز کسی با لینک شما وارد نشده است.
[L124] {r.reward_status === "paid" ? "✅" : r.reward_status === "available" ? "🎁" : "⏳"} {name} · {jday(r.created_at)}
[L128] ◀️ قبلی
[L128] ref:list:{page - 1}
[L129] بعدی ▶️
[L129] ref:list:{page + 1}
[L131] ↩️ بازگشت
[L131] 🏠 منوی اصلی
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
[L160] 🎁 دریافت پاداش
[L160] 🎁 Claim reward
[L162] 🏠 منوی اصلی
[L162] 🏠 Main menu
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
[L73] در فرآیند خرید، فعال‌سازی یا اتصال هر سؤالی داشتید، تیم پشتیبانی به‌صورت ۲۴ ساعته پاسخگوی شماست 🌹
[L74] If you have any question about purchasing, activation or connecting, our support team is available 24/7 🌹
[L76] 🕒 ساعات پاسخگویی: شبانه‌روزی
[L76] 🕒 Availability: around the clock
[L79] 👇 برای ارتباط با پشتیبانی، دکمه‌ی زیر را بزنید تا به پیام خصوصی ادمین منتقل شوید.
[L80] 👇 Tap the button below to open a private chat with our support admin.
```

#### supportContactKeyboard()
**File:** `src/lib/bot/support-contact.ts`

```
[L87] 💬 ارتباط با پشتیبانی
[L87] 💬 Contact support
[L91] 🏠 منوی اصلی
[L91] 🏠 Main menu
[L92] 🔙 بازگشت
[L92] 🔙 Back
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
[L97] 💬 <b>{L(language, "پشتیبانی", "Support")}</b>
[L98] پشتیبانی فعلاً در دسترس نیست.
[L98] Support is currently unavailable.
[L99] 💡 لطفاً کمی بعد دوباره تلاش کنید.
[L99] 💡 Please try again a little later.
```

#### supportUnavailableKeyboard()
**File:** `src/lib/bot/support-contact.ts`

```
[L103] 🏠 منوی اصلی
[L103] 🏠 Main menu
```

**Buttons:**
```
[ {L(language, "🏠 منوی اصلی", "🏠 Main menu")} ] → menu:home
```

#### supportSettingsText()
**File:** `src/lib/bot/support-contact.ts`

```
[L110] 👤 آیدی پشتیبانی: {c.username ? `@${esc(c.username)}` : "تنظیم نشده"}
[L111] 🔗 لینک: {c.username ? supportUrl(esc(c.username)) : "—"}
[L112] {on ? "🟢" : "🔴"} وضعیت: {on ? "فعال" : "غیرفعال"}
[L115] ⚠️ هنوز آیدی ثبت نشده؛ تا آن موقع کاربران پیام «پشتیبانی فعلاً در دسترس نیست» را می‌بینند.
[L117] 💡 در حالت غیرفعال، کاربران پیام «پشتیبانی فعلاً در دسترس نیست» را می‌بینند.
[L118] 💡 کاربران با زدن دکمه‌ی «ارتباط با پشتیبانی» به این آیدی هدایت می‌شوند.
[L120] <b>{markTitle("💬 تنظیمات پشتیبانی")}</b>
[L121] مدیریت راه ارتباطی کاربران با پشتیبانی.
```

#### supportSettingsKeyboard()
**File:** `src/lib/bot/support-contact.ts`

```
[L128] ✏️ تغییر آیدی پشتیبانی
[L130] ⚪ غیرفعال کردن
[L130] 🟢 فعال کردن
[L132] 🏠 منوی اصلی
[L133] ↩️ بازگشت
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
[L137] <b>{markTitle("✏️ تغییر آیدی پشتیبانی")}</b>
[L138] آیدی فعلی: {c.username ? `@${esc(c.username)}` : "تنظیم نشده"}
[L139] آیدی جدید را بفرستید (مثال: @apexnet_admin).
```

#### supportEditCancelKeyboard()
**File:** `src/lib/bot/support-contact.ts`

```
[L142] ❌ انصراف
```

**Buttons:**
```
[ ❌ انصراف ] → admin:spc
```

#### supportSavedText()
**File:** `src/lib/bot/support-contact.ts`

```
[L145] <b>{markTitle("✅ آیدی پشتیبانی ذخیره شد")}</b>
[L146] 👤 آیدی جدید: @{esc(username)}
[L146] 🔗 لینک: {supportUrl(esc(username))}
```

#### supportSavedKeyboard()
**File:** `src/lib/bot/support-contact.ts`

```
[L153] 💬 تست لینک
[L154] ↩️ بازگشت
```

**Buttons:**
```
[ ↩️ بازگشت ] → admin:spc
[ {KEEP_ROW}💬 تست لینک ] → URL: {supportUrl(username)}
```

#### SUPPORT_INVALID_TEXT()
**File:** `src/lib/bot/support-contact.ts`

```
[L157] <b>{markTitle("❌ آیدی نامعتبر است.")}</b>
[L158] آیدی باید ۵ تا ۳۲ کاراکتر و فقط شامل حروف انگلیسی، عدد و _ باشد.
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
| admin-ui.ts:25 | adminNav | {t.home} | `admin:home` | admin.ts:6338 |
| admin-ui.ts:143 | buildKeyboard | {label} | `{data}` | — |
| admin.ts:238 | CANCEL | ❌ انصراف | `admin:cancel` | admin.ts:6356 |
| admin.ts:239 | HOME | 🏠 منوی اصلی | `admin:home` | admin.ts:6338 |
| admin.ts:314 | kb | {l} | `{d}` | — |
| admin.ts:340 | MAIN | 🔍 جست‌وجو | `admin:search` | admin.ts:6341 |
| admin.ts:341 | MAIN | 👤 کاربران | `admin:users` | admin.ts:6380 |
| admin.ts:342 | MAIN | 📦 سرویس‌ها | `admin:svcs` | admin.ts:6641 |
| admin.ts:343 | MAIN | 🛒 سفارش‌ها | `admin:ord` | admin.ts:7384 |
| admin.ts:344 | MAIN | 💰 مالی | `admin:fin` | admin.ts:7312 |
| admin.ts:345 | MAIN | 🖥 سرورها | `admin:srvs` | admin.ts:6937 |
| admin.ts:346 | MAIN | 💬 پشتیبانی | `admin:spc` | admin-permissions.ts:120 |
| admin.ts:347 | MAIN | 🎯 تشویقی | `admin:growth` | admin.ts:7684 |
| admin.ts:348 | MAIN | 📣 اطلاع‌رسانی | `admin:comms` | admin.ts:7687 |
| admin.ts:349 | MAIN | ⚙️ تنظیمات | `admin:set` | admin-permissions.ts:120 |
| admin.ts:352 | LOGOUT | 🚪 خروج از پنل | `admin:logout` | admin.ts:6359 |
| admin.ts:362 | adminMainKeyboard | {label} | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| admin.ts:365 | adminMainKeyboard | {LOGOUT[0]} | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| admin.ts:374 | RELOCATED_LABELS | 🎟 تخفیف‌ها | `admin:dc` | admin-permissions.ts:120 |
| admin.ts:375 | RELOCATED_LABELS | 🧪 تست رایگان | `admin:tr` | admin.ts:7697 |
| admin.ts:376 | RELOCATED_LABELS | 🎁 دعوت‌ها | `admin:ref` | admin.ts:7987 |
| admin.ts:377 | RELOCATED_LABELS | 🎉 پیام تشکر بعد از خرید | `admin:ty` | admin.ts:7693 |
| admin.ts:378 | RELOCATED_LABELS | 📢 اعلان‌ها | `admin:bc` | admin.ts:7690 |
| admin.ts:379 | RELOCATED_LABELS | 📌 عضویت اجباری | `admin:fc` | admin-permissions.ts:120 |
| admin.ts:380 | RELOCATED_LABELS | 👥 مدیران | `admin:am` | admin-management.ts:233 |
| admin.ts:381 | RELOCATED_LABELS | 🔍 جستجو | `admin:search` | admin.ts:6341 |
| admin.ts:382 | RELOCATED_LABELS | 📈 بازاریابی و رشد | `admin:growth` | admin.ts:7684 |
| admin.ts:383 | RELOCATED_LABELS | 💬 ارتباط با کاربران | `admin:comms` | admin.ts:7687 |
| admin.ts:775 | usersHome | 🔎 جستجوی کاربر | `admin:usearch` | admin.ts:6383 |
| admin.ts:777 | usersHome | 🟢 کاربران فعال | `admin:ul:active:0` | admin.ts:6386 |
| admin.ts:778 | usersHome | ⚪ کاربران مسدود | `admin:ul:blocked:0` | admin.ts:6386 |
| admin.ts:780 | usersHome | 🆕 کاربران جدید | `admin:ul:new:0` | admin.ts:6386 |
| admin.ts:817 | usersList | {userItemLabel(`${u.firstName}${u.lastName ? " " + u.lastName : ""}`)} | `admin:u:{u.id}` | admin.ts:6389 |
| admin.ts:879 | userDetail | 📦 سرویس‌ها | `admin:us:{id}:0` | admin.ts:6395 |
| admin.ts:880 | userDetail | 👛 کیف پول | `admin:uw:{id}` | admin.ts:6398 |
| admin.ts:883 | userDetail | 🧾 تراکنش‌ها | `admin:ut:{id}:0` | admin.ts:6401 |
| admin.ts:884 | userDetail | 🎁 دعوت‌ها | `admin:ur:{id}:0` | admin.ts:6415 |
| admin.ts:886 | userDetail | ⚙️ عملیات کاربر | `admin:ua:{id}` | admin.ts:6392 |
| admin.ts:902 | userActKb | ✏️ ویرایش زبان | `admin:ulang:{u.id}` | admin.ts:6418 |
| admin.ts:903 | userActKb | ✉️ ارسال پیام | `admin:um:{u.id}` | admin.ts:6439 |
| admin.ts:907 | userActKb | 🔓 رفع مسدودی | `admin:uub:{u.id}` | admin.ts:6454 |
| admin.ts:908 | userActKb | 🚫 مسدود کردن | `admin:ub:{u.id}` | admin.ts:6453 |
| admin.ts:959 | userServices | {serviceItemLabel(s.publicId)} | `admin:s:{s.id}` | admin.ts:6651 |
| admin.ts:969 | walletKb | ➕ افزایش موجودی | `admin:wadd:{id}:+` | admin.ts:6549 |
| admin.ts:970 | walletKb | ➖ کاهش موجودی | `admin:wadd:{id}:-` | admin.ts:6549 |
| admin.ts:972 | walletKb | 🧾 تاریخچه | `admin:ut:{id}:0` | admin.ts:6401 |
| admin.ts:979 | walletReceiptKb | 👤 پروفایل کاربر | `admin:u:{id}` | admin.ts:6389 |
| admin.ts:1057 | txListKb | 👤 پروفایل کاربر | `admin:u:{opts.profileOf}` | admin.ts:6389 |
| admin.ts:1059 | txListKb | {txRowLabel(t)} | `admin:tx:{t.id}` | admin.ts:7377 |
| admin.ts:1163 | txDetail | 👤 اطلاعات کاربر | `admin:u:{t.userId}` | admin.ts:6389 |
| admin.ts:1190 | userReferrals | {userItemLabel(nm.get(x.referred_user_id) ?? "#" + x.referred_user_id)} | `admin:u:{x.referred_user_id}` | admin.ts:6389 |
| admin.ts:1230 | servicesHome | 🔎 جستجوی سرویس | `admin:ssearch` | admin.ts:6644 |
| admin.ts:1232 | servicesHome | 🟢 فعال | `admin:sl:active:0` | admin.ts:6647 |
| admin.ts:1233 | servicesHome | ⌛ منقضی | `admin:sl:expired:0` | admin.ts:6647 |
| admin.ts:1235 | servicesHome | 🟡 در حال پردازش | `admin:sl:provisioning:0` | admin.ts:6647 |
| admin.ts:1250 | publicIdHits | {serviceItemLabel(sv.publicId)} | `admin:s:{sv.id}` | admin.ts:6651 |
| admin.ts:1251 | publicIdHits | {orderItemLabel(sv.publicId, sv.status)} | `admin:o:{sv.id}` | admin.ts:7390 |
| admin.ts:1263 | publicIdHits | {paymentListLabel(r.status, r.public_id)} | `admin:pay:{r.id}` | admin-permissions.ts:120 |
| admin.ts:1265 | publicIdHits | 💳 \| {r.public_id} \| {PAY[r.status]?.[0] ?? "⚪"} | `admin:o:{r.provider_reference}` | admin.ts:7390 |
| admin.ts:1279 | publicIdHits | 🎫 \| {r.public_id} | `admin:t:{r.id}` | admin.ts:7474 |
| admin.ts:1329 | servicesList | {serviceItemLabel(s.publicId)} | `admin:s:{s.id}` | admin.ts:6651 |
| admin.ts:1347 | serviceKb | 👤 اطلاعات کاربر | `admin:su:{id}` | admin.ts:6654 |
| admin.ts:1348 | serviceKb | 📶 مصرف | `admin:susage:{id}` | admin.ts:6669 |
| admin.ts:1351 | serviceKb | 🔗 وضعیت 3X-UI | `admin:s3x:{id}` | admin.ts:6671 |
| admin.ts:1352 | serviceKb | 🔄 همگام‌سازی | `admin:ssync:{id}` | admin.ts:6670 |
| admin.ts:1354 | serviceKb | 🔗 ارسال دوباره لینک اشتراک | `admin:sresend:{id}` | admin.ts:7213 |
| admin.ts:1355 | serviceKb | ⚙️ عملیات سرویس | `admin:sact:{id}` | admin.ts:6661 |
| admin.ts:1459 | connFail | 🩺 سلامت سرور | `admin:xtest:{serverId}` | admin.ts:7084 |
| admin.ts:1466 | actionsKb | {KEEP_ROW}↩️ بازگشت | `admin:s:{id}` | admin.ts:6651 |
| admin.ts:1470 | actionsKb | {KEEP_ROW}⏸ توقف سرویس | `admin:sstop:{id}` | admin.ts:6849 |
| admin.ts:1471 | actionsKb | ♻️ تمدید سرویس | `admin:sren:{id}` | admin.ts:6738 |
| admin.ts:1475 | actionsKb | {KEEP_ROW}🗑 حذف سرویس | `admin:sdel:{id}` | admin.ts:6850 |
| admin.ts:1476 | actionsKb | ↩️ بازگشت | `admin:s:{id}` | admin.ts:6651 |
| admin.ts:1513 | serversHome | 🖥️ لیست سرورها | `admin:srvl` | admin.ts:6940 |
| admin.ts:1514 | serversHome | ➕ افزودن سرور | `admin:srvadd` | admin-permissions.ts:120 |
| admin.ts:1517 | serversHome | 🩺 سلامت سرورها | `admin:srvh` | admin.ts:6946 |
| admin.ts:1518 | serversHome | 🔄 همگام‌سازی | `admin:srvsync` | admin.ts:6971 |
| admin.ts:1553 | serversList | {s.enabled ? srvState(s)[0] : "⚪"} {s.flag} {s.name} | `admin:srv:{s.id}` | admin.ts:6943 |
| admin.ts:1564 | serverKb | 👥 کاربران | `admin:srvu:{id}` | admin.ts:7021 |
| admin.ts:1565 | serverKb | 📦 سرویس‌ها | `admin:srvsv:{id}:0` | admin.ts:7049 |
| admin.ts:1568 | serverKb | 🖥 پنل 3X-UI | `admin:x:{id}` | admin.ts:7053 |
| admin.ts:1569 | serverKb | 🩺 سلامت | `admin:xtest:{id}` | admin.ts:7084 |
| admin.ts:1571 | serverKb | ⚙️ تنظیمات سرور | `admin:srva:{id}` | admin.ts:7115 |
| admin.ts:1682 | xOverview | 🔄 همگام‌سازی | `admin:x{kind}:{id}` | admin-permissions.ts:120 |
| admin.ts:1914 | SRV_CANCEL | ❌ انصراف | `admin:srvwx` | admin-permissions.ts:120 |
| admin.ts:1915 | SRV_BACK_TO_LIST | ↩️ بازگشت | `admin:srvs` | admin.ts:6937 |
| admin.ts:1943 | srvStepView | ⬅️ قبلی | `admin:srvwb` | admin-permissions.ts:120 |
| admin.ts:1949 | srvStepView | 🌐 همان دامنه پنل | `admin:srvwd` | admin-permissions.ts:120 |
| admin.ts:1971 | srvConfirmView | ✅ ثبت سرور | `admin:srvwok` | admin-permissions.ts:120 |
| admin.ts:1971 | srvConfirmView | ✏️ ویرایش | `admin:srvwe` | admin-permissions.ts:120 |
| admin.ts:2121 | srvSave | 🔁 تلاش دوباره | `admin:srvwok` | admin-permissions.ts:120 |
| admin.ts:2220 | srvWizardRoute | 🧙 مرحله به مرحله | `admin:srvaddw` | admin-permissions.ts:120 |
| admin.ts:2221 | srvWizardRoute | ⚡ افزودن سریع | `admin:srvaq` | admin-permissions.ts:120 |
| admin.ts:2396 | financeKb | {KEEP_ROW}💳 پرداخت‌ها | `admin:fpay:0` | admin.ts:7370 |
| admin.ts:2397 | financeKb | 🧾 تراکنش‌ها | `admin:ftx:0` | admin.ts:7357 |
| admin.ts:2400 | financeKb | {KEEP_ROW}👛 کیف پول | `admin:fw` | admin.ts:7374 |
| admin.ts:2401 | financeKb | ↩️ بازگشت وجه | `admin:fref:0` | admin.ts:7367 |
| admin.ts:2404 | financeKb | {KEEP_ROW}📈 گزارش مالی | `admin:rep` | admin-permissions.ts:120 |
| admin.ts:2405 | financeKb | ⚙️ تنظیمات کارت | `admin:paycfg` | admin-permissions.ts:120 |
| admin.ts:2554 | pendingList | {KEEP_ROW}{p.public_id} · {fa(Number(p.amount_toman))} · {span(new Date(p.created_at))} | `admin:pay:{p.id}` | admin-permissions.ts:120 |
| admin.ts:2600 | transactionsHomeKb | {KEEP_ROW}📅 امروز | `admin:ftf:today:0` | admin.ts:7322 |
| admin.ts:2601 | transactionsHomeKb | 🗓 ۷ روز اخیر | `admin:ftf:week:0` | admin.ts:7322 |
| admin.ts:2604 | transactionsHomeKb | {KEEP_ROW}📆 این ماه | `admin:ftf:month:0` | admin.ts:7322 |
| admin.ts:2605 | transactionsHomeKb | 🎯 بازه دلخواه | `admin:ftc` | admin.ts:7329 |
| admin.ts:2608 | transactionsHomeKb | {KEEP_ROW}🧮 فیلتر نوع | `admin:fttypes` | admin.ts:7332 |
| admin.ts:2609 | transactionsHomeKb | 🔍 جستجو | `admin:fts` | admin.ts:7326 |
| admin.ts:2611 | transactionsHomeKb | {KEEP_ROW}📤 خروجی | `admin:ftexport` | admin.ts:7351 |
| admin.ts:2612 | transactionsHomeKb | {KEEP_ROW}🔙 بازگشت | `admin:fin` | admin.ts:7312 |
| admin.ts:2671 | txFiltered | {KEEP_ROW}{txEmoji(p.status)} {p.public_id} · {fa(Number(p.amount_toman))} | `admin:pay:{p.id}` | admin-permissions.ts:120 |
| admin.ts:2833 | revenueReport | {KEEP_ROW}📅 امروز | `admin:frep:today` | admin.ts:7354 |
| admin.ts:2834 | revenueReport | 🗓 دیروز | `admin:frep:yday` | admin.ts:7354 |
| admin.ts:2837 | revenueReport | {KEEP_ROW}📆 ۷ روز | `admin:frep:week` | admin.ts:7354 |
| admin.ts:2838 | revenueReport | 🗓 این ماه | `admin:frep:month` | admin.ts:7354 |
| admin.ts:2881 | revenueReport | {KEEP_ROW}📆 تغییر بازه | `admin:frep` | admin.ts:7354 |
| admin.ts:2882 | revenueReport | 🔄 بروزرسانی | `admin:frep:{key}` | admin.ts:7354 |
| admin.ts:2897 | revenueReport | 🔄 تلاش مجدد | `admin:frep:{key}` | admin.ts:7354 |
| admin.ts:2919 | renewalNoticeKb | {KEEP_ROW}📦 جزئیات سرویس | `service:view:{serviceId}` | handlers.ts:2492 |
| admin.ts:2920 | renewalNoticeKb | 🔙 بازگشت | `menu:services` | handlers.ts:1672 |
| admin.ts:2976 | paymentsListKb | {KEEP_ROW}🟡 در انتظار | `admin:fpay:pending:0` | admin.ts:7370 |
| admin.ts:2977 | paymentsListKb | ✅ تأییدشده | `admin:fpay:approved:0` | admin.ts:7370 |
| admin.ts:2980 | paymentsListKb | {KEEP_ROW}🔴 ردشده | `admin:fpay:rejected:0` | admin.ts:7370 |
| admin.ts:2981 | paymentsListKb | همه | `admin:fpay:0` | admin.ts:7370 |
| admin.ts:2984 | paymentsListKb | {KEEP_ROW}{paymentListLabel(p.status, p.public_id)} | `admin:pay:{p.id}` | admin-permissions.ts:120 |
| admin.ts:3057 | alreadyHandled | 🧾 جزئیات پرداخت | `admin:pay:{p.id}` | admin-permissions.ts:120 |
| admin.ts:3108 | paymentDetail | {KEEP_ROW}✅ تأیید | `admin:payok:{p.id}` | admin-permissions.ts:120 |
| admin.ts:3109 | paymentDetail | ❌ رد | `admin:payno:{p.id}` | admin-permissions.ts:120 |
| admin.ts:3112 | paymentDetail | {KEEP_ROW}🖼️ مشاهده رسید | `admin:payimg:{p.id}` | admin-permissions.ts:120 |
| admin.ts:3142 | approveConfirm | ✅ بله، تأیید می‌کنم | `admin:payokc:{p.id}` | admin-permissions.ts:120 |
| admin.ts:3143 | approveConfirm | ❌ انصراف | `admin:pay:{p.id}` | admin-permissions.ts:120 |
| admin.ts:3195 | approvePayment | {KEEP_ROW}👤 پروفایل کاربر | `admin:u:{p.userId}` | admin.ts:6389 |
| admin.ts:3257 | rejectPayment | {KEEP_ROW}👤 پروفایل کاربر | `admin:u:{p.userId}` | admin.ts:6389 |
| admin.ts:3286 | payConfig | ➕ ثبت کارت | `admin:cardadd` | admin-permissions.ts:120 |
| admin.ts:3310 | payConfig | {KEEP_ROW}✏️ ویرایش کارت | `admin:cardedit:{card.id}` | admin-permissions.ts:120 |
| admin.ts:3312 | payConfig | ⚪ غیرفعال کردن | `admin:cardtg:{card.id}` | admin-permissions.ts:120 |
| admin.ts:3313 | payConfig | 🟢 فعال کردن | `admin:cardtg:{card.id}` | admin-permissions.ts:120 |
| admin.ts:3316 | payConfig | {KEEP_ROW}📉 حداقل | `admin:paymin` | admin-permissions.ts:120 |
| admin.ts:3317 | payConfig | 📈 حداکثر | `admin:paymax` | admin-permissions.ts:120 |
| admin.ts:3319 | payConfig | ⏳ مهلت پرداخت | `admin:paywin` | admin-permissions.ts:120 |
| admin.ts:3336 | cardsList | {c.enabled ? "🟢" : "⚪"} {c.bank} · {last4(c.cardNumber)} | `admin:card:{c.id}` | admin-permissions.ts:120 |
| admin.ts:3338 | cardsList | ➕ افزودن کارت | `admin:cardadd` | admin-permissions.ts:120 |
| admin.ts:3356 | cardDetail | ✏️ ویرایش | `admin:cardedit:{c.id}` | admin-permissions.ts:120 |
| admin.ts:3358 | cardDetail | ⚪ غیرفعال کردن | `admin:cardtg:{c.id}` | admin-permissions.ts:120 |
| admin.ts:3359 | cardDetail | 🟢 فعال کردن | `admin:cardtg:{c.id}` | admin-permissions.ts:120 |
| admin.ts:3361 | cardDetail | 🗑️ حذف | `admin:carddel:{c.id}` | admin-permissions.ts:120 |
| admin.ts:3382 | bankKb | ملی | `admin:cardbk:meli` | admin-permissions.ts:120 |
| admin.ts:3383 | bankKb | ملت | `admin:cardbk:mellat` | admin-permissions.ts:120 |
| admin.ts:3384 | bankKb | صادرات | `admin:cardbk:saderat` | admin-permissions.ts:120 |
| admin.ts:3387 | bankKb | پاسارگاد | `admin:cardbk:pasargad` | admin-permissions.ts:120 |
| admin.ts:3388 | bankKb | سامان | `admin:cardbk:saman` | admin-permissions.ts:120 |
| admin.ts:3389 | bankKb | سایر | `admin:cardbk:other` | admin-permissions.ts:120 |
| admin.ts:3444 | cardRoute | {KEEP_ROW}💰 مبلغ مطابقت ندارد | `admin:paynor:{p.id}:amt` | admin-permissions.ts:120 |
| admin.ts:3445 | cardRoute | 🧾 رسید نامعتبر است | `admin:paynor:{p.id}:inv` | admin-permissions.ts:120 |
| admin.ts:3447 | cardRoute | {KEEP_ROW}💳 واریز به کارت دیگری | `admin:paynor:{p.id}:card` | admin-permissions.ts:120 |
| admin.ts:3448 | cardRoute | ✏️ دلیل دلخواه | `admin:payrc:{p.id}` | admin-permissions.ts:120 |
| admin.ts:3478 | cardRoute | ❌ بله، رد کن | `admin:paynord:{p.id}:{c}` | admin-permissions.ts:120 |
| admin.ts:3479 | cardRoute | ↩️ انصراف | `admin:payno:{p.id}` | admin-permissions.ts:120 |
| admin.ts:3526 | cardRoute | {KEEP_ROW}✅ بله، خاموش شود | `admin:paytgoff` | admin-permissions.ts:120 |
| admin.ts:3527 | cardRoute | ❌ انصراف | `admin:paycfg` | admin-permissions.ts:120 |
| admin.ts:3614 | cardRoute | ⚪ تأیید غیرفعال‌سازی | `admin:cardtgoff:{card.id}` | admin-permissions.ts:120 |
| admin.ts:3615 | cardRoute | ❌ انصراف | `admin:paycfg` | admin-permissions.ts:120 |
| admin.ts:3688 | cardRoute | 🗑️ تأیید حذف | `admin:carddelok:{card.id}` | admin-permissions.ts:120 |
| admin.ts:3689 | cardRoute | ❌ انصراف | `admin:card:{card.id}` | admin-permissions.ts:120 |
| admin.ts:3727 | cardRoute | ➕ ثبت کارت | `admin:cardadd` | admin-permissions.ts:120 |
| admin.ts:3739 | cardRoute | ✅ ذخیره | `admin:cardsave` | admin-permissions.ts:120 |
| admin.ts:3762 | cardRoute | ➕ ثبت کارت | `admin:cardadd` | admin-permissions.ts:120 |
| admin.ts:3890 | cardText | ❌ بله، رد کن | `admin:paynocustok:{m[1]}` | admin-permissions.ts:120 |
| admin.ts:3890 | cardText | ↩️ انصراف | `admin:payno:{m[1]}` | admin-permissions.ts:120 |
| admin.ts:4021 | cardText | ✅ ذخیره | `admin:cardsave` | admin-permissions.ts:120 |
| admin.ts:4077 | ordersHome | 📋 همه سفارش‌ها | `admin:ol:all:0` | admin.ts:7387 |
| admin.ts:4078 | ordersHome | 💵 پرداخت‌شده | `admin:ol:paid:0` | admin.ts:7387 |
| admin.ts:4081 | ordersHome | 🟡 در حال پردازش | `admin:ol:provisioning:0` | admin.ts:7387 |
| admin.ts:4082 | ordersHome | 🔴 ناموفق | `admin:ol:failed:0` | admin.ts:7387 |
| admin.ts:4115 | ordersList | {orderItemLabel(s.publicId, s.status)} | `admin:o:{s.id}` | admin.ts:7390 |
| admin.ts:4141 | orderDetail | 📦 جزئیات سرویس | `admin:s:{id}` | admin.ts:6651 |
| admin.ts:4142 | orderDetail | 🔄 بروزرسانی | `admin:o:{id}` | admin.ts:7390 |
| admin.ts:4143 | orderDetail | ↩️ لغو و بازگشت وجه | `admin:ocan:{id}` | admin.ts:7393 |
| admin.ts:4205 | thisTicket | 📋 همین درخواست | `admin:t:{id}` | admin.ts:7474 |
| admin.ts:4225 | ticketSavedKb | 📋 درخواست بعدی | `admin:tnext` | admin.ts:7478 |
| admin.ts:4233 | ticketNotFoundKb | 📋 درخواست‌ها | `admin:sup` | admin.ts:7468 |
| admin.ts:4250 | btn | {tkE(s)} {tkL(s)} | `admin:tl:{s}:0` | admin.ts:7471 |
| admin.ts:4284 | ticketsList | ⬅️ قبلی | `admin:tl:{status}:{page - 1}` | admin.ts:7471 |
| admin.ts:4285 | ticketsList | ➡️ بعدی | `admin:tl:{status}:{page + 1}` | admin.ts:7471 |
| admin.ts:4291 | ticketsList | {t.publicId} \| {cut15(nm.get(t.userId) ?? "—")} \| {JTIME.format(t.createdAt)} | `admin:t:{t.id}` | admin.ts:7474 |
| admin.ts:4305 | ticketKb | ✍️ پاسخ | `admin:treply:{id}` | admin.ts:7500 |
| admin.ts:4306 | ticketKb | ⏳ در حال بررسی | `admin:tset:{id}:in_progress` | admin.ts:7591 |
| admin.ts:4309 | ticketKb | ✅ حل‌شده | `admin:tset:{id}:resolved` | admin.ts:7591 |
| admin.ts:4310 | ticketKb | ⚪ بستن | `admin:tset:{id}:closed` | admin.ts:7591 |
| admin.ts:4312 | ticketKb | 👤 پروفایل کاربر | `admin:u:{userId}` | admin.ts:6389 |
| admin.ts:4354 | userHomeKb | 🏠 منوی اصلی | `menu:home` | handlers.ts:1666 |
| admin.ts:4375 | notifyAdminsNewTicket | 🎫 مشاهده درخواست | `admin:t:{ticket.id}` | admin.ts:7474 |
| admin.ts:4522 | trialHome | 🌍 تغییر سرور | `admin:trsrv` | admin.ts:7700 |
| admin.ts:4523 | trialHome | ✏️ حجم و مدت | `admin:tred` | admin.ts:7761 |
| admin.ts:4525 | trialHome | ⚪ غیرفعال کردن | `admin:trtg` | admin.ts:7719 |
| admin.ts:4525 | trialHome | 🟢 فعال کردن | `admin:trtg` | admin.ts:7719 |
| admin.ts:4543 | trialServerPick | {s.enabled ? "🟢" : "⚪"} {s.flag} {s.name} | `admin:trset:{s.id}` | admin.ts:7703 |
| admin.ts:4576 | DC_CANCEL | ❌ انصراف | `admin:dccx` | admin-permissions.ts:120 |
| admin.ts:4579 | DC_CANCELLED | ↩️ بازگشت | `admin:dc` | admin-permissions.ts:120 |
| admin.ts:4581 | DC_DASH | ↩️ داشبورد | `admin:dc` | admin-permissions.ts:120 |
| admin.ts:4582 | DC_TO_LIST | ↩️ بازگشت | `admin:dcl:l:0` | admin-permissions.ts:120 |
| admin.ts:4787 | DC_PREV | ⬅️ قبلی | `admin:dcwb` | admin-permissions.ts:120 |
| admin.ts:4832 | dcStepView | 🎲 ساخت خودکار | `admin:dcwr` | admin-permissions.ts:120 |
| admin.ts:4848 | dcStepView | ٪ درصدی | `admin:dcwt:p` | admin-permissions.ts:120 |
| admin.ts:4849 | dcStepView | 💵 مبلغ ثابت | `admin:dcwt:f` | admin-permissions.ts:120 |
| admin.ts:4882 | dcStepView | ♾️ نامحدود | `admin:dcwu` | admin-permissions.ts:120 |
| admin.ts:4898 | dcStepView | ۷ روز | `admin:dcwe:7` | admin-permissions.ts:120 |
| admin.ts:4899 | dcStepView | ۳۰ روز | `admin:dcwe:30` | admin-permissions.ts:120 |
| admin.ts:4900 | dcStepView | ♾️ بدون انقضا | `admin:dcwe:0` | admin-permissions.ts:120 |
| admin.ts:4917 | dcStepView | ♾️ بدون حداقل | `admin:dcwm` | admin-permissions.ts:120 |
| admin.ts:4970 | dcConfirmView | ✅ ثبت کد | `admin:dcok` | admin-permissions.ts:120 |
| admin.ts:4970 | dcConfirmView | ✏️ ویرایش | `admin:dccf` | admin-permissions.ts:120 |
| admin.ts:5118 | discountHome | ➕ ساخت کد جدید | `admin:dcnew` | admin-permissions.ts:120 |
| admin.ts:5119 | discountHome | 📋 لیست کدها | `admin:dcl:l:0` | admin-permissions.ts:120 |
| admin.ts:5141 | discountList | ◀️ قبلی | `admin:dcl:{kind}:{p - 1}` | admin-permissions.ts:120 |
| admin.ts:5142 | discountList | بعدی ▶️ | `admin:dcl:{kind}:{p + 1}` | admin-permissions.ts:120 |
| admin.ts:5156 | discountList | همه | `admin:dcl:l:0` | admin-permissions.ts:120 |
| admin.ts:5157 | discountList | 🟢 فعال | `admin:dcl:a:0` | admin-permissions.ts:120 |
| admin.ts:5158 | discountList | ⚪ غیرفعال | `admin:dcl:i:0` | admin-permissions.ts:120 |
| admin.ts:5160 | discountList | {dcActive(c) ? "🟢" : "⚪"} {c.code} | `admin:dc1:{c.id}` | admin-permissions.ts:120 |
| admin.ts:5186 | discountDetailKb | 📊 آمار | `admin:dcrep:{c.id}` | admin-permissions.ts:120 |
| admin.ts:5187 | discountDetailKb | ✏️ ویرایش | `admin:dced:{c.id}` | admin-permissions.ts:120 |
| admin.ts:5190 | discountDetailKb | {c.enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} | `admin:dctg:{c.id}` | admin-permissions.ts:120 |
| admin.ts:5191 | discountDetailKb | 🗑 حذف | `admin:dcdel:{c.id}` | admin-permissions.ts:120 |
| admin.ts:5230 | discountStats | ↩️ بازگشت | `admin:dc1:{c.id}` | admin-permissions.ts:120 |
| admin.ts:5252 | dcEditMenu | 💰 مقدار | `admin:dcef:{c.id}:v` | admin-permissions.ts:120 |
| admin.ts:5253 | dcEditMenu | 🔝 سقف | `admin:dcef:{c.id}:x` | admin-permissions.ts:120 |
| admin.ts:5256 | dcEditMenu | 🛒 حداقل سفارش | `admin:dcef:{c.id}:m` | admin-permissions.ts:120 |
| admin.ts:5257 | dcEditMenu | 🔢 ظرفیت | `admin:dcef:{c.id}:l` | admin-permissions.ts:120 |
| admin.ts:5260 | dcEditMenu | 👤 محدودیت کاربر | `admin:dcef:{c.id}:u` | admin-permissions.ts:120 |
| admin.ts:5261 | dcEditMenu | ⏳ انقضا | `admin:dcef:{c.id}:e` | admin-permissions.ts:120 |
| admin.ts:5299 | dcFieldPrompt | ❌ انصراف | `admin:dced:{c.id}` | admin-permissions.ts:120 |
| admin.ts:5382 | dcSaved | ↩️ بازگشت | `admin:dc1:{c.id}` | admin-permissions.ts:120 |
| admin.ts:5393 | dcCreatedView | 📋 لیست کدها | `admin:dcl:l:0` | admin-permissions.ts:120 |
| admin.ts:5394 | dcCreatedView | ➕ ساخت کد دیگر | `admin:dcnew` | admin-permissions.ts:120 |
| admin.ts:5420 | gone | ➕ ساخت کد جدید | `admin:dcnew` | admin-permissions.ts:120 |
| admin.ts:5566 | discountRoute | 🔁 تلاش دوباره | `admin:dcok` | admin-permissions.ts:120 |
| admin.ts:5576 | discountRoute | 🎟️ ساخت کد دیگر | `admin:dcnew` | admin-permissions.ts:120 |
| admin.ts:5577 | discountRoute | ↩️ بازگشت | `admin:dc` | admin-permissions.ts:120 |
| admin.ts:5655 | discountRoute | ⏳ ویرایش انقضا | `admin:dcef:{dc.id}:e` | admin-permissions.ts:120 |
| admin.ts:5655 | discountRoute | ↩️ بازگشت | `admin:dc1:{dc.id}` | admin-permissions.ts:120 |
| admin.ts:5671 | discountRoute | ⚪ تأیید غیرفعال‌سازی | `admin:dctgoff:{dc.id}` | admin-permissions.ts:120 |
| admin.ts:5672 | discountRoute | ❌ انصراف | `admin:dc1:{dc.id}` | admin-permissions.ts:120 |
| admin.ts:5710 | discountRoute | ✅ بله، حذف کن | `admin:dcdelok:{dc.id}` | admin-permissions.ts:120 |
| admin.ts:5711 | discountRoute | ❌ انصراف | `admin:dc1:{dc.id}` | admin-permissions.ts:120 |
| admin.ts:5731 | discountRoute | 📋 لیست کدها | `admin:dcl:l:0` | admin-permissions.ts:120 |
| admin.ts:5814 | discountText | ➕ ساخت کد جدید | `admin:dcnew` | admin-permissions.ts:120 |
| admin.ts:5834 | thankYouHome | 🖼️ تغییر تصویر | `admin:tyimg` | admin.ts:7769 |
| admin.ts:5835 | thankYouHome | 📝 ویرایش متن | `admin:tytxt` | admin.ts:7793 |
| admin.ts:5838 | thankYouHome | 👁️ پیش‌نمایش | `admin:typrev` | admin.ts:7806 |
| admin.ts:5839 | thankYouHome | ⚪ غیرفعال کردن | `admin:tytg` | admin.ts:7820 |
| admin.ts:5839 | thankYouHome | 🟢 فعال کردن | `admin:tytg` | admin.ts:7820 |
| admin.ts:5886 | broadcastKb | 📢 ارسال اعلان | `admin:bcnew` | admin.ts:7848 |
| admin.ts:5887 | broadcastKb | 📊 گزارش ارسال | `admin:bcrep` | admin.ts:7958 |
| admin.ts:5950 | growthHome | 🎟 تخفیف‌ها | `admin:dc` | admin-permissions.ts:120 |
| admin.ts:5951 | growthHome | 🧪 تست رایگان | `admin:tr` | admin.ts:7697 |
| admin.ts:5953 | growthHome | 🎁 دعوت دوستان | `admin:ref` | admin.ts:7987 |
| admin.ts:5981 | commsHome | 🎉 پیام تشکر | `admin:ty` | admin.ts:7693 |
| admin.ts:5982 | commsHome | 📢 اعلان همگانی | `admin:bc` | admin.ts:7690 |
| admin.ts:5984 | commsHome | 📌 عضویت اجباری | `admin:fc` | admin-permissions.ts:120 |
| admin.ts:6067 | referralsHome | 👤 دعوت‌کنندگان | `admin:refl` | admin.ts:8033 |
| admin.ts:6068 | referralsHome | 💵 پاداش‌ها | `admin:refrw:0` | admin.ts:8064 |
| admin.ts:6070 | referralsHome | ⚙️ تنظیمات پاداش | `admin:refset` | admin.ts:7990 |
| admin.ts:6094 | referralConfig | ✏️ تغییر مبلغ پاداش | `admin:refsetamt` | admin.ts:8027 |
| admin.ts:6095 | referralConfig | {st.enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} | `admin:refsettgl` | admin.ts:7993 |
| admin.ts:6136 | securityHome | 🔎 بررسی امنیت | `admin:secchk` | admin.ts:8118 |
| admin.ts:6137 | securityHome | 📋 فعالیت مدیر | `admin:audit:0` | admin.ts:8121 |
| admin.ts:6160 | securityCheck | 🔄 بروزرسانی | `admin:secchk` | admin.ts:8118 |
| admin.ts:6319 | route | ⚪ تأیید غیرفعال‌سازی | `admin:spctgoff` | admin-permissions.ts:120 |
| admin.ts:6348 | route | 👥 کاربر | `admin:usearch` | admin.ts:6383 |
| admin.ts:6349 | route | 📦 سرویس / سفارش | `admin:ssearch` | admin.ts:6644 |
| admin.ts:6479 | route | 🚫 تأیید مسدودسازی | `admin:ubok:{u.id}` | admin.ts:6494 |
| admin.ts:6490 | route | 🔓 تأیید رفع مسدودی | `admin:uubok:{u.id}` | admin.ts:6495 |
| admin.ts:6691 | route | 🔄 تلاش مجدد | `admin:{a}:{b}` | admin-permissions.ts:120 |
| admin.ts:6700 | route | {a === "ssync" ? «🔄 بروزرسانی» : «🔄 بروزرسانی»} | `admin:{a}:{b}` | admin-permissions.ts:120 |
| admin.ts:6752 | route | ۷ روز | `admin:srenc:{b}:7` | admin.ts:6764 |
| admin.ts:6753 | route | ۳۰ روز | `admin:srenc:{b}:30` | admin.ts:6764 |
| admin.ts:6756 | route | ۶۰ روز | `admin:srenc:{b}:60` | admin.ts:6764 |
| admin.ts:6757 | route | ۹۰ روز | `admin:srenc:{b}:90` | admin.ts:6764 |
| admin.ts:6782 | route | ✅ تأیید تمدید | `admin:srenok:{b}:{c}` | admin.ts:6786 |
| admin.ts:6794 | fail | 🔄 تلاش مجدد | `admin:srenok:{b}:{c}` | admin.ts:6786 |
| admin.ts:6863 | route | 🚫 تأیید توقف | `admin:sstopok:{b}` | admin.ts:6878 |
| admin.ts:6874 | route | 🗑️ تأیید حذف | `admin:sdelok:{b}` | admin.ts:6879 |
| admin.ts:6967 | route | 🔄 بروزرسانی | `admin:srvh` | admin.ts:6946 |
| admin.ts:7017 | route | 🔄 بروزرسانی | `admin:srvsync` | admin.ts:6971 |
| admin.ts:7042 | route | {userItemLabel(nm.get(id) ?? "#" + id)} | `admin:u:{id}` | admin.ts:6389 |
| admin.ts:7067 | route | 📡 Inbounds | `admin:xi:{b}` | admin.ts:7079 |
| admin.ts:7068 | route | 👤 Clients | `admin:xc:{b}` | admin.ts:7080 |
| admin.ts:7071 | route | 📶 Traffic | `admin:xt:{b}` | admin.ts:7081 |
| admin.ts:7072 | route | 🧪 تست اتصال | `admin:xtest:{b}` | admin.ts:7084 |
| admin.ts:7100 | route | 🔄 همگام‌سازی | `admin:xtest:{b}` | admin.ts:7084 |
| admin.ts:7111 | route | 🔄 تلاش مجدد | `admin:xtest:{b}` | admin.ts:7084 |
| admin.ts:7136 | route | ⚪ تأیید غیرفعال‌سازی | `admin:srvtgoff:{b}` | admin.ts:7155 |
| admin.ts:7137 | route | ❌ انصراف | `admin:srva:{b}` | admin.ts:7115 |
| admin.ts:7292 | route | ✅ بله، حذف شود | `admin:srvdelok:{b}` | admin.ts:7271 |
| admin.ts:7293 | route | ❌ خیر | `admin:srva:{b}` | admin.ts:7115 |
| admin.ts:7307 | route | ↩️ بازگشت | `admin:srvl` | admin.ts:6940 |
| admin.ts:7343 | route | {KEEP_ROW}✅ موفق | `admin:ftf:ok:0` | admin.ts:7322 |
| admin.ts:7344 | route | ❌ ناموفق | `admin:ftf:fail:0` | admin.ts:7322 |
| admin.ts:7346 | route | {KEEP_ROW}⏳ در انتظار | `admin:ftf:pend:0` | admin.ts:7322 |
| admin.ts:7409 | route | 🚫 تأیید لغو سفارش | `admin:ocanok:{b}` | admin.ts:7413 |
| admin.ts:7510 | route | ❌ انصراف | `admin:t:{b}` | admin.ts:7474 |
| admin.ts:7529 | route | ❌ انصراف | `admin:t:{b}` | admin.ts:7474 |
| admin.ts:7542 | route | {tkE(status)} {tkL(status)} | `admin:tset:{b}:{status}` | admin.ts:7591 |
| admin.ts:7572 | route | {prioE(priority)} {prioL(priority)} | `admin:tpset:{b}:{priority}` | admin.ts:7651 |
| admin.ts:7615 | route | 🆕 درخواست جدید | `menu:support` | handlers.ts:1724 |
| admin.ts:7732 | route | ⚪ تأیید غیرفعال‌سازی | `admin:trtgoff` | admin.ts:7748 |
| admin.ts:7781 | route | 🗑️ حذف تصویر | `admin:tyimgdel` | admin.ts:7785 |
| admin.ts:7833 | route | ⚪ تأیید غیرفعال‌سازی | `admin:tytgoff` | admin.ts:7842 |
| admin.ts:7864 | route | 👤 همه کاربران | `admin:bca:all` | admin.ts:7874 |
| admin.ts:7866 | route | 📦 دارای سرویس | `admin:bca:svc` | admin.ts:7874 |
| admin.ts:7867 | route | ⚪ بدون سرویس | `admin:bca:nosvc` | admin.ts:7874 |
| admin.ts:8010 | route | ⚪ تأیید غیرفعال‌سازی | `admin:refsettgloff` | admin.ts:8020 |
| admin.ts:8056 | route | 👤 {esc(nm.get(id) ?? "#" + id)}: {fa(cnt)} دعوت | `admin:u:{id}` | admin.ts:6389 |
| admin.ts:8104 | route | ✅ {first(r.referrer_user_id)} ← {first(r.referred_user_id)} · {fa(Number(r.reward_amount_toman ?? 0))} | `admin:ref` | admin.ts:7987 |
| admin.ts:8147 | handleAdminText | ↩️ بازگشت | `admin:rep` | admin-permissions.ts:120 |
| admin.ts:8177 | handleAdminText | ➕ ثبت کارت | `admin:cardadd` | admin-permissions.ts:120 |
| admin.ts:8261 | handleAdminText | {KEEP_ROW}🔎 جستجوی دوباره | `admin:fts` | admin.ts:7326 |
| admin.ts:8279 | handleAdminText | 🧾 جزئیات تراکنش | `admin:pay:{p.id}` | admin-permissions.ts:120 |
| admin.ts:8296 | handleAdminText | 🧾 تراکنش‌های کاربر | `admin:ftf:u{u.id}:0` | admin.ts:7322 |
| admin.ts:8369 | handleAdminText | 🔎 جستجوی دوباره | `admin:ssearch` | admin.ts:6644 |
| admin.ts:8421 | handleAdminText | 🔎 جستجوی دوباره | `admin:ssearch` | admin.ts:6644 |
| admin.ts:8445 | handleAdminText | {serviceItemLabel(s.publicId)} | `admin:s:{s.id}` | admin.ts:6651 |
| admin.ts:8501 | handleAdminText | ✅ تأیید و اعمال | `admin:wok:{u.id}:{amount}:{nonce}` | admin.ts:6564 |
| admin.ts:8541 | handleAdminText | ❌ انصراف | `admin:t:{id}` | admin.ts:7474 |
| admin.ts:8561 | handleAdminText | ✍️ ارسال پیام جدید | `ticket:followup:{t.id}` | handlers.ts:2363 |
| admin.ts:8562 | handleAdminText | ✅ مشکلم حل شد | `ticket:resolve:{t.id}` | handlers.ts:2363 |
| admin.ts:8599 | handleAdminText | 🎫 مشاهده درخواست | `admin:t:{t.id}` | admin.ts:7474 |
| admin.ts:8616 | handleAdminText | ❌ انصراف | `admin:t:{id}` | admin.ts:7474 |
| admin.ts:8673 | handleAdminText | ✅ تأیید و ارسال | `admin:bcok` | admin.ts:7886 |
| card-payments.ts:270 | adminAlertKeyboard | 👤 پروفایل کاربر | `admin:u:{p.userId}` | admin.ts:6389 |
| card-payments.ts:270 | adminAlertKeyboard | ❌ رد | `admin:payno:{p.id}` | admin-permissions.ts:120 |
| card-payments.ts:270 | adminAlertKeyboard | ✅ تأیید | `admin:payok:{p.id}` | admin-permissions.ts:120 |
| card-payments.ts:288 | userApprovedKb | 📦 سرویس‌های من | `menu:services` | handlers.ts:1672 |
| card-payments.ts:288 | userApprovedKb | 🛍️ خرید سرویس | `menu:buy` | handlers.ts:1669 |
| card-payments.ts:296 | userRejectedKb | 💳 تلاش دوباره | `menu:wallet` | handlers.ts:1678 |
| card-payments.ts:296 | userRejectedKb | 🎫 پشتیبانی | `menu:support` | handlers.ts:1724 |
| card-payments.ts:300 | HOME_ROW | 🏠 منوی اصلی | `menu:home` | handlers.ts:1666 |
| card-payments.ts:323 | unavailable | ↩️ بازگشت | `menu:wallet` | handlers.ts:1678 |
| card-payments.ts:323 | unavailable | 💬 پشتیبانی | `menu:support` | handlers.ts:1724 |
| card-payments.ts:337 | methodPicker | ↩️ بازگشت | `menu:wallet` | handlers.ts:1678 |
| card-payments.ts:337 | methodPicker | 💳 کارت به کارت | `cpay:card` | — |
| card-payments.ts:367 | amountScreen | {cpFa(v)} | `cpay:amt:{v}` | — |
| card-payments.ts:371 | amountScreen | ↩️ بازگشت | `wallet:add` | card-payments.ts:554 |
| card-payments.ts:371 | amountScreen | ✏️ مبلغ دلخواه | `cpay:custom` | — |
| card-payments.ts:404 | createPayment | ↩️ بازگشت | `cpay:card` | — |
| card-payments.ts:422 | createPayment | 💬 پشتیبانی | `menu:support` | handlers.ts:1724 |
| card-payments.ts:452 | cardInfo | ❌ انصراف | `cpay:x:{p.id}` | admin.ts:7053 |
| card-payments.ts:452 | cardInfo | ↩️ تغییر مبلغ | `cpay:chg:{p.id}` | — |
| card-payments.ts:452 | cardInfo | 📤 ارسال رسید | `cpay:rcpt:{p.id}` | — |
| card-payments.ts:468 | expiredView | ➕ شارژ جدید | `cpay:card` | — |
| card-payments.ts:513 | askReceipt | 👛 کیف پول | `menu:wallet` | handlers.ts:1678 |
| card-payments.ts:526 | askReceipt | ❌ انصراف | `cpay:x:{p.id}` | admin.ts:7053 |
| card-payments.ts:584 | handleCardPayCallback | ❌ انصراف | `menu:wallet` | handlers.ts:1678 |
| card-payments.ts:584 | handleCardPayCallback | ↩️ بازگشت | `cpay:card` | — |
| card-payments.ts:605 | handleCardPayCallback | 👛 کیف پول | `menu:wallet` | handlers.ts:1678 |
| card-payments.ts:625 | handleCardPayText | 👛 کیف پول | `menu:wallet` | handlers.ts:1678 |
| card-payments.ts:641 | handleCardPayText | ❌ انصراف | `menu:wallet` | handlers.ts:1678 |
| card-payments.ts:641 | handleCardPayText | ↩️ بازگشت | `cpay:card` | — |
| card-payments.ts:662 | handleCardPayText | ❌ انصراف | `cpay:x:{p?.id ?? ""}` | admin.ts:7053 |
| card-payments.ts:711 | handleCardPayPhoto | 👛 کیف پول | `menu:wallet` | handlers.ts:1678 |
| dashboard.ts:97 | K | {i === 0 ? «{KEEP_ROW}{label}» : «{label}»} | `{data}` | — |
| dashboard.ts:102 | HOME | 🏠 منوی اصلی | `admin:console` | admin-permissions.ts:120 |
| dashboard.ts:560 | dashboardScreen | 💳 پرداخت‌ها ({fa(s.pendingPayments ?? 0)}) | `admin:fpay:pending:0:dash` | admin.ts:7370 |
| dashboard.ts:564 | dashboardScreen | 💬 تیکت‌ها ({fa(s.openTickets ?? 0)}) | `admin:tl:open:0:dash` | admin.ts:7471 |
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
| dashboard.ts:760 | financeScreen | 💳 در انتظار تأیید | `admin:fpay:pending:0:dash` | admin.ts:7370 |
| dashboard.ts:761 | financeScreen | 🧾 تراکنش‌ها | `admin:ftx:0:dash` | admin.ts:7357 |
| dashboard.ts:763 | financeScreen | 📈 گزارش مالی | `admin:rep:m` | admin-permissions.ts:120 |
| dashboard.ts:827 | servicesScreen | 🟢 فعال | `admin:sl:active:0:dash` | admin.ts:6647 |
| dashboard.ts:828 | servicesScreen | ⌛ منقضی | `admin:sl:expired:0:dash` | admin.ts:6647 |
| dashboard.ts:831 | servicesScreen | 🟡 در حال پردازش | `admin:sl:processing:0:dash` | admin.ts:6647 |
| dashboard.ts:832 | servicesScreen | 🖥 به تفکیک سرور | `admin:sstsrv:0` | admin-permissions.ts:120 |
| dashboard.ts:905 | byServerScreen | ◀️ قبلی | `admin:sstsrv:{p - 1}` | admin-permissions.ts:120 |
| dashboard.ts:906 | byServerScreen | {fa(p + 1)} از {fa(pages)} | `admin:dnop` | admin-permissions.ts:120 |
| dashboard.ts:907 | byServerScreen | بعدی ▶️ | `admin:sstsrv:{p + 1}` | admin-permissions.ts:120 |
| dashboard.ts:953 | serverResultScreen | 🔄 بررسی دوباره | `admin:hsrv` | admin-permissions.ts:120 |
| forced.ts:68 | NAV | ↩️ بازگشت | `admin:fc` | admin-permissions.ts:120 |
| forced.ts:69 | NAV | 🏠 منوی اصلی | `admin:home` | admin.ts:6338 |
| forced.ts:71 | CANCEL | ❌ انصراف | `admin:cancel` | admin.ts:6356 |
| forced.ts:77 | kb | {l} | `{d}` | — |
| forced.ts:284 | gateMessage | 📢 {c.title?.trim() \|\| (c.username ? "@" + c.username : "کانال رسمی ApexNet")} | `URL: {url}` | — |
| forced.ts:289 | gateMessage | ✅ عضو شدم | `fc:check` | — |
| forced.ts:379 | handleCheck | 🔄 تلاش دوباره | `fc:check` | — |
| forced.ts:402 | handleCheck | 🔄 تلاش دوباره | `fc:check` | — |
| forced.ts:450 | home | ➕ افزودن کانال | `admin:fcadd` | admin-permissions.ts:120 |
| forced.ts:452 | home | ↩️ بازگشت | `admin:comms` | admin.ts:7687 |
| forced.ts:453 | home | 🏠 منوی اصلی | `admin:home` | admin.ts:6338 |
| forced.ts:475 | home | 📢 کانال‌ها | `admin:fcl` | admin-permissions.ts:120 |
| forced.ts:476 | home | ➕ افزودن کانال | `admin:fcadd` | admin-permissions.ts:120 |
| forced.ts:479 | home | {enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} | `admin:fctg` | admin-permissions.ts:120 |
| forced.ts:480 | home | 👁 پیش‌نمایش | `admin:fcpv` | admin-permissions.ts:120 |
| forced.ts:483 | home | ↩️ بازگشت | `admin:comms` | admin.ts:7687 |
| forced.ts:484 | home | 🏠 منوی اصلی | `admin:home` | admin.ts:6338 |
| forced.ts:505 | toggleGlobal | 📌 عضویت اجباری | `admin:fc` | admin-permissions.ts:120 |
| forced.ts:506 | toggleGlobal | 🏠 منوی اصلی | `admin:home` | admin.ts:6338 |
| forced.ts:522 | toggleGlobal | ➕ افزودن کانال | `admin:fcadd` | admin-permissions.ts:120 |
| forced.ts:523 | toggleGlobal | ↩️ بازگشت | `admin:fc` | admin-permissions.ts:120 |
| forced.ts:539 | toggleGlobal | 📌 عضویت اجباری | `admin:fc` | admin-permissions.ts:120 |
| forced.ts:540 | toggleGlobal | 🏠 منوی اصلی | `admin:home` | admin.ts:6338 |
| forced.ts:550 | list | ◀️ قبلی | `admin:fcl:p:{page - 1}` | admin-permissions.ts:120 |
| forced.ts:551 | list | بعدی ▶️ | `admin:fcl:p:{page + 1}` | admin-permissions.ts:120 |
| forced.ts:566 | list | {!c.enabled ? "⚪" : c.botIsAdmin ? "🟢" : "⚠️"} {c.username ? "@" + c.username : c.title} | `admin:fc1:{c.id}` | admin-permissions.ts:120 |
| forced.ts:571 | list | ➕ افزودن کانال | `admin:fcadd` | admin-permissions.ts:120 |
| forced.ts:599 | channelPage | 🩺 بررسی ربات | `admin:fcchk:{c.id}` | admin-permissions.ts:120 |
| forced.ts:600 | channelPage | ✏️ ویرایش لینک | `admin:fcln:{c.id}` | admin-permissions.ts:120 |
| forced.ts:603 | channelPage | {c.enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} | `admin:fcct:{c.id}` | admin-permissions.ts:120 |
| forced.ts:604 | channelPage | 🗑 حذف | `admin:fcdel:{c.id}` | admin-permissions.ts:120 |
| forced.ts:607 | channelPage | ↩️ بازگشت | `admin:fcl` | admin-permissions.ts:120 |
| forced.ts:608 | channelPage | 🏠 منوی اصلی | `admin:home` | admin.ts:6338 |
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
| forced.ts:904 | forcedAdminText | 🏠 منوی اصلی | `admin:home` | admin.ts:6338 |
| forced.ts:939 | forcedAdminRoute | ⚪ تأیید غیرفعال‌سازی | `admin:fctgoff` | admin-permissions.ts:120 |
| forced.ts:975 | forcedAdminRoute | ↩️ بازگشت | `admin:fc` | admin-permissions.ts:120 |
| forced.ts:979 | forcedAdminRoute | ↩️ بازگشت | `admin:fc` | admin-permissions.ts:120 |
| forced.ts:1013 | forcedAdminRoute | 🩺 بررسی دوباره | `admin:fcchk:{ch.id}` | admin-permissions.ts:120 |
| forced.ts:1014 | forcedAdminRoute | 📢 صفحه‌ی کانال | `admin:fc1:{ch.id}` | admin-permissions.ts:120 |
| forced.ts:1016 | forcedAdminRoute | 🏠 منوی اصلی | `admin:home` | admin.ts:6338 |
| forced.ts:1053 | forcedAdminRoute | ⚪ تأیید غیرفعال‌سازی | `admin:fcctoff:{ch.id}` | admin-permissions.ts:120 |
| forced.ts:1054 | forcedAdminRoute | ❌ انصراف | `admin:fc1:{ch.id}` | admin-permissions.ts:120 |
| forced.ts:1067 | forcedAdminRoute | 🩺 بررسی ربات | `admin:fcchk:{ch.id}` | admin-permissions.ts:120 |
| forced.ts:1068 | forcedAdminRoute | 📢 صفحه‌ی کانال | `admin:fc1:{ch.id}` | admin-permissions.ts:120 |
| forced.ts:1070 | forcedAdminRoute | 🏠 منوی اصلی | `admin:home` | admin.ts:6338 |
| forced.ts:1088 | forcedAdminRoute | 📢 صفحه‌ی کانال | `admin:fc1:{ch.id}` | admin-permissions.ts:120 |
| forced.ts:1089 | forcedAdminRoute | 📌 عضویت اجباری | `admin:fc` | admin-permissions.ts:120 |
| forced.ts:1091 | forcedAdminRoute | 🏠 منوی اصلی | `admin:home` | admin.ts:6338 |
| forced.ts:1113 | forcedAdminRoute | 📢 صفحه‌ی کانال | `admin:fc1:{ch.id}` | admin-permissions.ts:120 |
| forced.ts:1114 | forcedAdminRoute | 📌 عضویت اجباری | `admin:fc` | admin-permissions.ts:120 |
| forced.ts:1116 | forcedAdminRoute | 🏠 منوی اصلی | `admin:home` | admin.ts:6338 |
| forced.ts:1131 | forcedAdminRoute | 🗑 بله، حذف شود | `admin:fcdelok:{ch.id}` | admin-permissions.ts:120 |
| forced.ts:1132 | forcedAdminRoute | ❌ انصراف | `admin:fc1:{ch.id}` | admin-permissions.ts:120 |
| forced.ts:1154 | forcedAdminRoute | 📢 کانال‌ها | `admin:fcl` | admin-permissions.ts:120 |
| forced.ts:1155 | forcedAdminRoute | 📌 عضویت اجباری | `admin:fc` | admin-permissions.ts:120 |
| forced.ts:1157 | forcedAdminRoute | 🏠 منوی اصلی | `admin:home` | admin.ts:6338 |
| handlers.ts:302 | sendTerms | ✅ قوانین را می‌پذیرم | `terms:accept` | — |
| handlers.ts:1219 | handlePurchaseCallback | ❌ لغو / ❌ Cancel | `buy:cancel` | handlers.ts:987 |
| handlers.ts:1219 | handlePurchaseCallback | ↩️ بازگشت / ↩️ Back | `buy:back` | handlers.ts:998 |
| handlers.ts:1219 | handlePurchaseCallback | {language === "fa" ? «➕ افزایش موجودی» : «➕ Add funds»} | `wallet:add` | card-payments.ts:554 |
| handlers.ts:1549 | handleRenewalCallback | ❌ لغو / ❌ Cancel | `renew:cancel` | handlers.ts:1417 |
| handlers.ts:1549 | handleRenewalCallback | ↩️ بازگشت / ↩️ Back | `renew:back` | handlers.ts:1427 |
| handlers.ts:1549 | handleRenewalCallback | {language === "fa" ? «➕ افزایش موجودی» : «➕ Add funds»} | `wallet:add` | card-payments.ts:554 |
| handlers.ts:1810 | handleAdmin | {server.flag} {server.name} · {status} | `admin:test:{server.id}` | handlers.ts:1879 |
| handlers.ts:1811 | handleAdmin | {fa ? «🗑 حذف» : «🗑 Delete»} | `admin:delete:{server.id}` | handlers.ts:1934 |
| handlers.ts:1811 | handleAdmin | {server.enabled ? «{fa ? «🔴 غیرفعال‌سازی» : «🔴 Disable»}» : «{fa ? «🟢 فعال‌سازی» : «🟢 Enable»}»} | `admin:toggle:{server.id}:{!server.enabled}` | admin-permissions.ts:120 |
| handlers.ts:1826 | handleAdmin | ↩️ بازگشت / ↩️ Back | `admin:dashboard` | admin-permissions.ts:120 |
| handlers.ts:1826 | handleAdmin | {fa ? «➕ راهنمای افزودن سرور» : «➕ Add server instructions»} | `admin:add` | handlers.ts:1850 |
| handlers.ts:1862 | handleAdmin | ✅ {ticket.subject} · {ticket.publicId} | `admin:ticket:resolve:{ticket.id}` | handlers.ts:1947 |
| handlers.ts:1866 | handleAdmin | ↩️ بازگشت / ↩️ Back | `admin:dashboard` | admin-permissions.ts:120 |
| handlers.ts:2068 | registerBotHandlers | ↩️ بازگشت / ↩️ Back | `menu:home` | handlers.ts:1666 |
| handlers.ts:2423 | registerBotHandlers | ↩️ بازگشت / ↩️ Back | `menu:settings` | handlers.ts:1754 |
| keyboards.ts:8 | languageKeyboard | 🇬🇧 English | `language:en` | handlers.ts:2299 |
| keyboards.ts:8 | languageKeyboard | 🇮🇷 فارسی | `language:fa` | handlers.ts:2298 |
| keyboards.ts:14 | mainKeyboard | 👤 حساب کاربری / 👤 Account | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| keyboards.ts:14 | mainKeyboard | 💬 پشتیبانی / 💬 Support | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| keyboards.ts:14 | mainKeyboard | 🎁 دعوت دوستان / 🎁 Invite friends | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| keyboards.ts:14 | mainKeyboard | 📱 راهنمای اتصال / 📲 Connection guide | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| keyboards.ts:14 | mainKeyboard | 💳 کیف پول / 💳 Wallet | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| keyboards.ts:14 | mainKeyboard | 🧪 تست رایگان / 🆓 Free trial | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| keyboards.ts:14 | mainKeyboard | 📦 سرویس‌های من / 📦 My services | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| keyboards.ts:14 | mainKeyboard | 🛒 خرید سرویس / 🛍️ Buy service | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| keyboards.ts:31 | accountKeyboard | ↩️ بازگشت / ↩️ Back | `menu:home` | handlers.ts:1666 |
| keyboards.ts:31 | accountKeyboard | ⚙️ تنظیمات / ⚙️ Settings | `menu:settings` | handlers.ts:1754 |
| keyboards.ts:70 | backKeyboard | ↩️ بازگشت / ↩️ Back | `{callback}` | — |
| keyboards.ts:77 | serverKeyboard | {servers[i]!.flag} {servers[i]!.name} | `buy:server:{servers[i]!.id}` | handlers.ts:1080 |
| keyboards.ts:79 | serverKeyboard | {second.flag} {second.name} | `buy:server:{second.id}` | handlers.ts:1080 |
| keyboards.ts:82 | serverKeyboard | ❌ لغو / ❌ Cancel | `buy:cancel` | handlers.ts:987 |
| keyboards.ts:82 | serverKeyboard | ↩️ بازگشت / ↩️ Back | `menu:home` | handlers.ts:1666 |
| keyboards.ts:88 | volumeKeyboard | {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(volume)} {language === "fa" ? "گیگابایت" : "GB"} | `buy:volume:{volume}` | handlers.ts:1128 |
| keyboards.ts:95 | volumeKeyboard | {language === "fa" ? «✏️ حجم دلخواه» : «✏️ Custom volume»} | `buy:volume:custom` | handlers.ts:1105 |
| keyboards.ts:98 | volumeKeyboard | ❌ لغو / ❌ Cancel | `buy:cancel` | handlers.ts:987 |
| keyboards.ts:98 | volumeKeyboard | ↩️ بازگشت / ↩️ Back | `buy:back` | handlers.ts:998 |
| keyboards.ts:105 | customVolumeKeyboard | ❌ لغو / ❌ Cancel | `buy:volume:cancel` | handlers.ts:1105 |
| keyboards.ts:111 | durationKeyboard | {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(days)} {language === "fa" ? "روز" : "days"} | `buy:days:{days}` | handlers.ts:2377 |
| keyboards.ts:117 | durationKeyboard | ❌ لغو / ❌ Cancel | `buy:cancel` | handlers.ts:987 |
| keyboards.ts:117 | durationKeyboard | ↩️ بازگشت / ↩️ Back | `buy:back` | handlers.ts:998 |
| keyboards.ts:130 | discountButton | {hasDiscount ? «{fa ? «🗑️ حذف کد تخفیف» : «🗑️ Remove discount code»}» : «{fa ? «🏷️ اعمال کد تخفیف» : «🏷️ Apply discount code»}»} | `{hasDiscount ? «{prefix}:discount:remove» : «{prefix}:discount:apply»}` | — |
| keyboards.ts:147 | reviewKeyboard | {KEEP_ROW}{fa ? "✅ تأیید و پرداخت" : "✅ Confirm and pay"} | `buy:confirm` | handlers.ts:1179 |
| keyboards.ts:151 | reviewKeyboard | {KEEP_ROW}{fa ? "🎟 اعمال کد تخفیف" : "🎟 Apply discount code"} | `buy:discount:apply` | handlers.ts:2377 |
| keyboards.ts:155 | reviewKeyboard | {fa ? «🔙 بازگشت» : «🔙 Back»} | `buy:back` | handlers.ts:998 |
| keyboards.ts:155 | reviewKeyboard | {KEEP_ROW}{fa ? "❌ لغو" : "❌ Cancel"} | `buy:cancel` | handlers.ts:987 |
| keyboards.ts:175 | servicesKeyboard | {first.status === "active" ? "🟢" : "🔴"} {first.isTrial ? "🆓 " : ""}{first.code} {first.flag} | `service:view:{first.id}` | handlers.ts:2492 |
| keyboards.ts:180 | servicesKeyboard | {second.status === "active" ? "🟢" : "🔴"} {second.isTrial ? "🆓 " : ""}{second.code} {second.flag} | `service:view:{second.id}` | handlers.ts:2492 |
| keyboards.ts:187 | servicesKeyboard | ↩️ بازگشت / ↩️ Back | `menu:home` | handlers.ts:1666 |
| keyboards.ts:187 | servicesKeyboard | 🛒 خرید سرویس / 🛍️ Buy service | `menu:buy` | handlers.ts:1669 |
| keyboards.ts:195 | serviceKeyboard | ↩️ بازگشت / ↩️ Back | `menu:services` | handlers.ts:1672 |
| keyboards.ts:195 | serviceKeyboard | {canRenew ? «{(fa ? "🔄 تمدید سرویس" : "🔄 Renew service")}» : «{fa ? «↩️ بازگشت» : «↩️ Back»}»} | `{canRenew ? «service:renew:{serviceId}» : «menu:services»}` | — |
| keyboards.ts:195 | serviceKeyboard | {fa ? «📊 مصرف سرویس» : «📊 Service usage»} | `service:usage:{serviceId}` | handlers.ts:2492 |
| keyboards.ts:195 | serviceKeyboard | {fa ? «📱 QR کد» : «📱 QR code»} | `service:qr:{serviceId}` | handlers.ts:2492 |
| keyboards.ts:195 | serviceKeyboard | {fa ? «🔐 دریافت کانفیگ» : «🔐 Get configuration»} | `service:config:{serviceId}` | handlers.ts:2492 |
| keyboards.ts:212 | renewalDurationKeyboard | {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(duration)} {language === "fa" ? "روز" : "days"} | `renew:days:{duration}` | handlers.ts:1413 |
| keyboards.ts:218 | renewalDurationKeyboard | ❌ لغو / ❌ Cancel | `renew:cancel` | handlers.ts:1417 |
| keyboards.ts:218 | renewalDurationKeyboard | ↩️ بازگشت / ↩️ Back | `renew:back` | handlers.ts:1427 |
| keyboards.ts:225 | renewalReviewKeyboard | ✅ تأیید / ✅ Confirm | `renew:confirm` | handlers.ts:1413 |
| keyboards.ts:227 | renewalReviewKeyboard | ❌ لغو / ❌ Cancel | `renew:cancel` | handlers.ts:1417 |
| keyboards.ts:227 | renewalReviewKeyboard | ↩️ بازگشت / ↩️ Back | `renew:back` | handlers.ts:1427 |
| keyboards.ts:233 | purchaseSuccessKeyboard | {fa ? «🏠 منوی اصلی» : «🏠 Main menu»} | `menu:home` | handlers.ts:1666 |
| keyboards.ts:233 | purchaseSuccessKeyboard | {fa ? «📦 سرویس‌های من» : «📦 My services»} | `menu:services` | handlers.ts:1672 |
| keyboards.ts:233 | purchaseSuccessKeyboard | {fa ? «📱 QR کد» : «📱 QR code»} | `service:qr:{serviceId}` | handlers.ts:2492 |
| keyboards.ts:233 | purchaseSuccessKeyboard | {fa ? «🔐 دریافت کانفیگ» : «🔐 Get configuration»} | `service:config:{serviceId}` | handlers.ts:2492 |
| keyboards.ts:243 | walletKeyboard | ↩️ بازگشت / ↩️ Back | `menu:home` | handlers.ts:1666 |
| keyboards.ts:243 | walletKeyboard | {fa ? «📜 تراکنش‌ها» : «📜 Transactions»} | `wallet:transactions` | handlers.ts:2389 |
| keyboards.ts:243 | walletKeyboard | {fa ? «➕ شارژ کیف پول» : «➕ Add funds»} | `wallet:add` | card-payments.ts:554 |
| keyboards.ts:252 | supportKeyboard | {fa ? «🏠 منوی اصلی» : «🏠 Main menu»} | `menu:home` | handlers.ts:1666 |
| keyboards.ts:252 | supportKeyboard | {fa ? «↩️ بازگشت» : «↩️ Back»} | `menu:home` | handlers.ts:1666 |
| keyboards.ts:252 | supportKeyboard | {(fa ? "📋 درخواست‌های من" : "📋 My requests")}{(activeTickets > 0 ? ` (${new Intl.NumberFormat(fa ? "fa-IR" : "en-US").format(activeTickets)})` : "")} | `menu:tickets` | handlers.ts:1745 |
| keyboards.ts:252 | supportKeyboard | {fa ? «❓ سایر موارد» : «❓ Other»} | `support:subject:other` | handlers.ts:2358 |
| keyboards.ts:252 | supportKeyboard | {fa ? «🛒 مشکل خرید» : «🛒 Purchase»} | `support:subject:purchase` | handlers.ts:2358 |
| keyboards.ts:252 | supportKeyboard | {fa ? «💳 مشکل پرداخت» : «💳 Payment»} | `support:subject:payment` | handlers.ts:2358 |
| keyboards.ts:252 | supportKeyboard | {fa ? «📦 مشکل سرویس» : «📦 Service»} | `support:subject:service` | handlers.ts:2358 |
| keyboards.ts:252 | supportKeyboard | {fa ? «🔌 مشکل اتصال» : «🔌 Connection»} | `support:subject:connection` | handlers.ts:2358 |
| keyboards.ts:274 | settingsKeyboard | ↩️ بازگشت / ↩️ Back | `menu:home` | handlers.ts:1666 |
| keyboards.ts:274 | settingsKeyboard | {fa ? «📅 اعلان انقضا» : «📅 Expiry alerts»} | `settings:toggle:expiry` | handlers.ts:2427 |
| keyboards.ts:274 | settingsKeyboard | {fa ? «💳 اعلان پرداخت» : «💳 Payment alerts»} | `settings:toggle:payment` | handlers.ts:2427 |
| keyboards.ts:274 | settingsKeyboard | {fa ? «🔔 اعلان سرویس» : «🔔 Service alerts»} | `settings:toggle:service` | handlers.ts:2427 |
| keyboards.ts:274 | settingsKeyboard | {fa ? «🌐 تغییر زبان» : «🌐 Change language»} | `settings:language` | handlers.ts:2422 |
| keyboards.ts:287 | ticketSubjectsKeyboard | ↩️ بازگشت / ↩️ Back | `menu:support` | handlers.ts:1724 |
| keyboards.ts:287 | ticketSubjectsKeyboard | {fa ? «❓ سایر موارد» : «❓ Other»} | `support:subject:other` | handlers.ts:2358 |
| keyboards.ts:287 | ticketSubjectsKeyboard | {fa ? «🛒 مشکل خرید» : «🛒 Purchase issue»} | `support:subject:purchase` | handlers.ts:2358 |
| keyboards.ts:287 | ticketSubjectsKeyboard | {fa ? «💳 مشکل پرداخت» : «💳 Payment issue»} | `support:subject:payment` | handlers.ts:2358 |
| keyboards.ts:287 | ticketSubjectsKeyboard | {fa ? «📦 مشکل سرویس» : «📦 Service issue»} | `support:subject:service` | handlers.ts:2358 |
| keyboards.ts:287 | ticketSubjectsKeyboard | {fa ? «🔌 مشکل اتصال» : «🔌 Connection issue»} | `support:subject:connection` | handlers.ts:2358 |
| keyboards.ts:301 | discountPromptKeyboard | ❌ لغو / ❌ Cancel | `{prefix}:discount:cancel` | — |
| keyboards.ts:309 | trialIntroKeyboard | {trialHome(fa)} | `menu:home` | handlers.ts:1666 |
| keyboards.ts:309 | trialIntroKeyboard | {trialBack(fa)} | `menu:home` | handlers.ts:1666 |
| keyboards.ts:309 | trialIntroKeyboard | {fa ? «✅ دریافت تست رایگان» : «✅ Claim free trial»} | `trial:claim` | — |
| keyboards.ts:318 | trialSuccessKeyboard | {trialHome(fa)} | `menu:home` | handlers.ts:1666 |
| keyboards.ts:318 | trialSuccessKeyboard | 🛒 خرید سرویس / 🛍️ Buy service | `menu:buy` | handlers.ts:1669 |
| keyboards.ts:318 | trialSuccessKeyboard | {fa ? «📦 سرویس‌های من» : «📦 My services»} | `menu:services` | handlers.ts:1672 |
| keyboards.ts:318 | trialSuccessKeyboard | 📱 راهنمای اتصال / 📲 Connection guide | `menu:guide` | handlers.ts:1721 |
| keyboards.ts:329 | trialAlreadyUsedKeyboard | {trialHome(fa)} | `menu:home` | handlers.ts:1666 |
| keyboards.ts:329 | trialAlreadyUsedKeyboard | {fa ? «📦 سرویس‌های من» : «📦 My services»} | `menu:services` | handlers.ts:1672 |
| keyboards.ts:329 | trialAlreadyUsedKeyboard | 🛒 خرید سرویس / 🛍️ Buy service | `menu:buy` | handlers.ts:1669 |
| keyboards.ts:338 | trialUnavailableKeyboard | {trialHome(fa)} | `menu:home` | handlers.ts:1666 |
| keyboards.ts:338 | trialUnavailableKeyboard | 💬 پشتیبانی / 💬 Support | `menu:support` | handlers.ts:1724 |
| keyboards.ts:338 | trialUnavailableKeyboard | 🛒 خرید سرویس / 🛍️ Buy service | `menu:buy` | handlers.ts:1669 |
| keyboards.ts:348 | trialFailedKeyboard | {trialHome(fa)} | `menu:home` | handlers.ts:1666 |
| keyboards.ts:348 | trialFailedKeyboard | {trialBack(fa)} | `menu:home` | handlers.ts:1666 |
| keyboards.ts:348 | trialFailedKeyboard | 💬 پشتیبانی / 💬 Support | `menu:support` | handlers.ts:1724 |
| referrals.ts:76 | navRow | 🏠 منوی اصلی | `menu:home` | handlers.ts:1666 |
| referrals.ts:76 | navRow | ↩️ بازگشت | `menu:home` | handlers.ts:1666 |
| referrals.ts:92 | referralScreen | 📋 دعوت‌های من | `ref:list:0` | — |
| referrals.ts:92 | referralScreen | 📤 اشتراک‌گذاری لینک | `URL: https://t.me/share/url?url={encodeURIComponent(link)}` | — |
| referrals.ts:123 | referralList | {r.reward_status === "paid" ? "✅" : r.reward_status === "available" ? "🎁" : "⏳"} {name} · {jday(r.created_at)} | `{r.reward_status === "available" ? «referral:claim:{r.id}» : «ref:noop»}` | — |
| referrals.ts:128 | referralList | ◀️ قبلی | `ref:list:{page - 1}` | — |
| referrals.ts:129 | referralList | بعدی ▶️ | `ref:list:{page + 1}` | — |
| referrals.ts:131 | referralList | 🏠 منوی اصلی | `menu:home` | handlers.ts:1666 |
| referrals.ts:131 | referralList | ↩️ بازگشت | `menu:referrals` | handlers.ts:1703 |
| referrals.ts:159 | handleReferralCallback | {language === "fa" ? «🏠 منوی اصلی» : «🏠 Main menu»} | `menu:home` | handlers.ts:1666 |
| referrals.ts:159 | handleReferralCallback | {language === "fa" ? «🎁 دریافت پاداش» : «🎁 Claim reward»} | `{data}` | — |
| sched-admin.ts:387 | settingsScreen | 🔐 امنیت | `admin:sec` | admin.ts:8115 |
| sched-admin.ts:388 | settingsScreen | 💬 تنظیمات پشتیبانی | `admin:spc` | admin-permissions.ts:120 |
| sched-admin.ts:389 | settingsScreen | 👥 مدیران | `admin:am` | admin-management.ts:233 |
| sched-admin.ts:391 | settingsScreen | ↩️ بازگشت | `admin:home` | admin.ts:6338 |
| sched-admin.ts:392 | settingsScreen | 🏠 منوی اصلی | `admin:home` | admin.ts:6338 |
| sched-pure.ts:334 | userAlertKeyboard | {t.off} | `al:off:{serviceId}` | — |
| sched-pure.ts:334 | userAlertKeyboard | {t.usage} | `al:us:{serviceId}` | admin.ts:6395 |
| sched-pure.ts:334 | userAlertKeyboard | {t.renew} | `al:rn:{serviceId}` | — |
| sched-pure.ts:387 | trialEndMessage | 🏠 منوی اصلی | `menu:home` | handlers.ts:1666 |
| sched-pure.ts:387 | trialEndMessage | 🛒 خرید سرویس | `menu:buy` | handlers.ts:1669 |
| sched-pure.ts:400 | mutedMessage | {t.on} | `al:on:{serviceId}` | — |
| sched-pure.ts:426 | serverDownMessage | 🖥 صفحه‌ی سرور | `admin:srv:{sv.id}` | admin.ts:6943 |
| sched-pure.ts:426 | serverDownMessage | 🩺 بررسی سلامت | `admin:srvh` | admin.ts:6946 |
| sched-pure.ts:447 | serverUpMessage | 🖥 صفحه‌ی سرور | `admin:srv:{sv.id}` | admin.ts:6943 |
| sched-pure.ts:467 | overdueMessage | 🏠 منوی اصلی | `admin:home` | admin.ts:6338 |
| sched-pure.ts:467 | overdueMessage | ↩️ بازگشت | `admin:fin` | admin.ts:7312 |
| sched-pure.ts:467 | overdueMessage | 💳 پرداخت‌های در انتظار | `admin:fpay:pending:0` | admin.ts:7370 |
| server-settings.ts:195 | keyboard | {label} | `{data}` | — |
| server-settings.ts:202 | editButton | {SERVER_FIELDS[f].emoji} {f === "tls" ? "رمزنگاری" : f === "panel_username" ? "نام کاربری" : SERVER_FIELDS[f].title} | `admin:sse:{s.id}:{f}` | admin-permissions.ts:120 |
| server-settings.ts:239 | serverSettingsView | {s.enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} | `admin:srvtg:{s.id}` | admin.ts:7118 |
| server-settings.ts:242 | serverSettingsView | {KEEP_ROW}↩️ بازگشت | `admin:srv:{s.id}` | admin.ts:6943 |
| server-settings.ts:258 | serverSettingsView | 🗑 حذف سرور | `admin:srvdel:{s.id}` | admin.ts:7270 |
| server-settings.ts:278 | serverEditView | 🔁 تلاش دوباره | `admin:ssr:{s.id}:{f}` | admin-permissions.ts:120 |
| server-settings.ts:279 | serverEditView | 🔁 تلاش دوباره | `admin:ssok:{s.id}:{f}` | admin-permissions.ts:120 |
| server-settings.ts:280 | serverEditView | 🌐 همان دامنه پنل | `admin:ssd:{s.id}:{f}` | admin-permissions.ts:120 |
| server-settings.ts:282 | serverEditView | ❌ خیر | `admin:sst:{s.id}:{f}:0` | admin-permissions.ts:120 |
| server-settings.ts:282 | serverEditView | ✅ بله | `admin:sst:{s.id}:{f}:1` | admin-permissions.ts:120 |
| server-settings.ts:283 | serverEditView | ❌ انصراف | `admin:ssx:{s.id}:{f}` | admin-permissions.ts:120 |
| server-settings.ts:467 | accept | ✅ بله، ذخیره شود | `admin:ssok:{s.id}:{st.field}` | admin-permissions.ts:120 |
| server-settings.ts:468 | accept | ❌ خیر | `admin:ssx:{s.id}:{st.field}` | admin-permissions.ts:120 |
| server-settings.ts:508 | serverSettingsCallback | ↩️ بازگشت | `admin:srvl` | admin.ts:6940 |
| server-settings.ts:594 | serverSettingsText | ↩️ بازگشت | `admin:srvl` | admin.ts:6940 |
| support-contact.ts:85 | supportContactKeyboard | {L(language, "🔙 بازگشت", "🔙 Back")} | `menu:home` | handlers.ts:1666 |
| support-contact.ts:85 | supportContactKeyboard | {KEEP_ROW}{L(language, "🏠 منوی اصلی", "🏠 Main menu")} | `menu:home` | handlers.ts:1666 |
| support-contact.ts:85 | supportContactKeyboard | {KEEP_ROW}{L(language, "💬 ارتباط با پشتیبانی", "💬 Contact support")} | `URL: {supportUrl(username)}` | — |
| support-contact.ts:103 | supportUnavailableKeyboard | {L(language, "🏠 منوی اصلی", "🏠 Main menu")} | `menu:home` | handlers.ts:1666 |
| support-contact.ts:127 | supportSettingsKeyboard | ↩️ بازگشت | `admin:set` | admin-permissions.ts:120 |
| support-contact.ts:127 | supportSettingsKeyboard | {KEEP_ROW}🏠 منوی اصلی | `admin:home` | admin.ts:6338 |
| support-contact.ts:127 | supportSettingsKeyboard | {KEEP_ROW}{(c.enabled ? "⚪ غیرفعال کردن" : "🟢 فعال کردن")} | `admin:spctg` | admin-permissions.ts:120 |
| support-contact.ts:127 | supportSettingsKeyboard | {KEEP_ROW}✏️ تغییر آیدی پشتیبانی | `admin:spcedit` | admin-permissions.ts:120 |
| support-contact.ts:142 | supportEditCancelKeyboard | ❌ انصراف | `admin:spc` | admin-permissions.ts:120 |
| support-contact.ts:152 | supportSavedKeyboard | ↩️ بازگشت | `admin:spc` | admin-permissions.ts:120 |
| support-contact.ts:152 | supportSavedKeyboard | {KEEP_ROW}💬 تست لینک | `URL: {supportUrl(username)}` | — |
| support.ts:82 | supportNav | {L(language, "🏠 منوی اصلی", "🏠 Main menu")} | `menu:home` | handlers.ts:1666 |
| support.ts:82 | supportNav | {L(language, "↩️ بازگشت", "↩️ Back")} | `{back}` | — |
| support.ts:87 | supportCancel | {L(language, "❌ انصراف", "❌ Cancel")} | `menu:support` | handlers.ts:1724 |
| support.ts:89 | supportSavedKeyboard | {L(language, "🏠 منوی اصلی", "🏠 Main menu")} | `menu:home` | handlers.ts:1666 |
| support.ts:89 | supportSavedKeyboard | {L(language, "📋 درخواست‌های من", "📋 My requests")} | `menu:tickets` | handlers.ts:1745 |
| support.ts:249 | supportListKeyboard | {supportStatus(ticket.status, language)[0]} {supportType(ticket.subject, language).slice(0, 40)} · {relativeTime(ticket.createdAt, language)} | `ticket:view:{ticket.id}` | handlers.ts:2363 |
| support.ts:256 | supportListKeyboard | {L(language, "💬 ثبت درخواست", "💬 Submit a request")} | `menu:support` | handlers.ts:1724 |
| support.ts:258 | supportListKeyboard | {L(language, "◀️ قبلی", "◀️ Previous")} | `ticket:list:{page.page - 1}` | handlers.ts:2363 |
| support.ts:260 | supportListKeyboard | {L(language, "بعدی ▶️", "Next ▶️")} | `ticket:list:{page.page + 1}` | handlers.ts:2363 |
| support.ts:295 | supportDetailKeyboard | {L(language, "✉️ ارسال پیام", "✉️ Send message")} | `ticket:followup:{ticket.id}` | handlers.ts:2363 |
| support.ts:300 | supportDetailKeyboard | {L(language, "✅ مشکل حل شد", "✅ Problem solved")} | `ticket:resolve:{ticket.id}` | handlers.ts:2363 |
| support.ts:322 | supportReplyKeyboard | {L(language, "🏠 منوی اصلی", "🏠 Main menu")} | `menu:home` | handlers.ts:1666 |
| support.ts:322 | supportReplyKeyboard | {L(language, "✅ مشکل حل شد", "✅ Problem solved")} | `ticket:resolve:{id}` | handlers.ts:2363 |
| support.ts:322 | supportReplyKeyboard | {L(language, "✉️ پاسخ", "✉️ Reply")} | `ticket:followup:{id}` | handlers.ts:2363 |
| thank-you.ts:62 | thankYouKeyboard | 📦 سرویس من | `menu:services` | handlers.ts:1672 |
| thank-you.ts:62 | thankYouKeyboard | 💬 پشتیبانی | `menu:support` | handlers.ts:1724 |
| thank-you.ts:62 | thankYouKeyboard | 🎁 دعوت دوستان | `menu:referrals` | handlers.ts:1703 |
| usage.ts:170 | usagePage | {t.bHome} | `menu:home` | handlers.ts:1666 |
| usage.ts:170 | usagePage | {t.bBack} | `service:view:{id}` | handlers.ts:2492 |
| usage.ts:170 | usagePage | {t.bBuy} | `menu:buy` | handlers.ts:1669 |
| usage.ts:170 | usagePage | {t.bRenew} | `service:renew:{id}` | handlers.ts:2492 |
| usage.ts:205 | usagePage | {t.bHome} | `menu:home` | handlers.ts:1666 |
| usage.ts:205 | usagePage | {t.bBack} | `service:view:{id}` | handlers.ts:2492 |
| usage.ts:205 | usagePage | {t.bRefresh} | `service:refresh:{id}` | handlers.ts:2492 |
| usage.ts:205 | usagePage | {t.bConfig} | `service:config:{id}` | handlers.ts:2492 |
| usage.ts:205 | usagePage | {t.bRenew} | `service:renew:{id}` | handlers.ts:2492 |
| usage.ts:213 | usagePage | {t.bHome} | `menu:home` | handlers.ts:1666 |
| usage.ts:213 | usagePage | {t.bBack} | `service:view:{id}` | handlers.ts:2492 |
| usage.ts:213 | usagePage | {t.bRefresh} | `service:refresh:{id}` | handlers.ts:2492 |
| usage.ts:213 | usagePage | {t.bRenew} | `service:renew:{id}` | handlers.ts:2492 |
| usage.ts:213 | usagePage | {t.bQr} | `service:qr:{id}` | handlers.ts:2492 |
| usage.ts:213 | usagePage | {t.bConfig} | `service:config:{id}` | handlers.ts:2492 |
| usage.ts:240 | usageErrorPage | {t.bHome} | `menu:home` | handlers.ts:1666 |
| usage.ts:240 | usageErrorPage | {t.bBack} | `service:view:{serviceId}` | handlers.ts:2492 |
| usage.ts:240 | usageErrorPage | {t.bSupport} | `menu:support` | handlers.ts:1724 |
| usage.ts:240 | usageErrorPage | {t.bRetry} | `service:refresh:{serviceId}` | handlers.ts:2492 |

Labels shown as `{t.key}` / `{messages[language].key}` resolve to the messages.ts key of the same name (Section 3).

## 6. Shared/Common Messages

messages.ts keys used from several handlers or used for errors/cancellation. Every trigger location is listed.

#### adminManagement
**File:** `src/lib/bot/messages.ts` (fa line 7, en line 349)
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
**File:** `src/lib/bot/messages.ts` (fa line 163, en line 502)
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
**File:** `src/lib/bot/messages.ts` (fa line 167, en line 506)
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
**File:** `src/lib/bot/messages.ts` (fa line 169, en line 508)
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
**File:** `src/lib/bot/messages.ts` (fa line 341, en line 680)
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
**File:** `src/lib/bot/messages.ts` (fa line 343, en line 682)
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
**Used in:** `src/lib/bot/admin-ui.ts → BACK_LABEL()`, `src/lib/bot/admin.ts → BACK()`, `src/lib/bot/admin.ts → actionsKb()`, `src/lib/bot/admin.ts → SRV_BACK_TO_LIST()`, `src/lib/bot/admin.ts → DC_CANCELLED()`, `src/lib/bot/admin.ts → DC_TO_LIST()`, `src/lib/bot/admin.ts → discountStats()`, `src/lib/bot/admin.ts → dcSaved()`, `src/lib/bot/admin.ts → discountRoute()`, `src/lib/bot/admin.ts → route()`, `src/lib/bot/admin.ts → handleAdminText()`, `src/lib/bot/card-payments.ts → unavailable()`, `src/lib/bot/card-payments.ts → methodPicker()`, `src/lib/bot/card-payments.ts → amountScreen()`, `src/lib/bot/card-payments.ts → createPayment()`, `src/lib/bot/card-payments.ts → handleCardPayCallback()`, `src/lib/bot/card-payments.ts → handleCardPayText()`, `src/lib/bot/dashboard.ts → BACK()`, `src/lib/bot/forced.ts → NAV()`, `src/lib/bot/forced.ts → home()`, `src/lib/bot/forced.ts → toggleGlobal()`, `src/lib/bot/forced.ts → channelPage()`, `src/lib/bot/forced.ts → startAdd()`, `src/lib/bot/forced.ts → resolveAndAdd()`, `src/lib/bot/forced.ts → forcedAdminRoute()`, `src/lib/bot/keyboards.ts → serviceKeyboard()`, `src/lib/bot/keyboards.ts → supportKeyboard()`, `src/lib/bot/keyboards.ts → trialBack()`, `src/lib/bot/referrals.ts → navRow()`, `src/lib/bot/referrals.ts → referralList()`, `src/lib/bot/sched-admin.ts → BACK()`, `src/lib/bot/sched-admin.ts → settingsScreen()`, `src/lib/bot/sched-pure.ts → overdueMessage()`, `src/lib/bot/server-settings.ts → serverSettingsCallback()`, `src/lib/bot/server-settings.ts → serverSettingsText()`, `src/lib/bot/support-contact.ts → supportSettingsKeyboard()`, `src/lib/bot/support-contact.ts → supportSavedKeyboard()`, `src/lib/bot/support.ts → supportNav()`, `src/lib/bot/usage.ts → STR()`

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
**Used in:** `src/lib/bot/admin.ts → userDetail()`, `src/lib/bot/admin.ts → walletReceiptKb()`, `src/lib/bot/admin.ts → txListKb()`, `src/lib/bot/admin.ts → ticketKb()`, `src/lib/bot/card-payments.ts → adminAlertKeyboard()`

```
ندارد
```
**Used in:** `src/lib/bot/admin.ts → userDetail()`, `src/lib/bot/admin.ts → userWallet()`, `src/lib/bot/admin.ts → dcCap()`, `src/lib/bot/dashboard.ts → financeScreen()`

```
وضعیت
```
**Used in:** `src/lib/bot/admin.ts → userDetail()`, `src/lib/bot/admin.ts → userActions()`, `src/lib/bot/admin.ts → serviceDetailText()`, `src/lib/bot/admin.ts → serviceOperationsText()`, `src/lib/bot/admin.ts → transactionsCsv()`, `src/lib/bot/admin.ts → paymentDetail()`, `src/lib/bot/admin.ts → payConfig()`, `src/lib/bot/admin.ts → cardDetail()`, `src/lib/bot/admin.ts → thankYouHome()`, `src/lib/bot/admin.ts → referralConfig()`, `src/lib/bot/admin.ts → route()`, `src/lib/bot/card-payments.ts → handleCardPayPhoto()`, `src/lib/bot/forced.ts → status()`, `src/lib/bot/forced.ts → home()`, `src/lib/bot/forced.ts → insertChannel()`, `src/lib/bot/sched-admin.ts → mainView()`, `src/lib/bot/usage.ts → STR()`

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
**Used in:** `src/lib/bot/admin.ts → txDetail()`, `src/lib/bot/admin.ts → serviceDetailText()`, `src/lib/bot/admin.ts → serviceOperationsText()`, `src/lib/bot/admin.ts → serviceUsageText()`, `src/lib/bot/admin.ts → transactionsCsv()`, `src/lib/bot/admin.ts → orderDetailText()`, `src/lib/bot/admin.ts → route()`, `src/lib/bot/admin.ts → handleAdminText()`, `src/lib/bot/card-payments.ts → adminAlertCaption()`, `src/lib/bot/card-payments.ts → userApprovedText()`, `src/lib/bot/card-payments.ts → userRejectedText()`

```
کاربر
```
**Used in:** `src/lib/bot/admin.ts → txDetail()`, `src/lib/bot/admin.ts → serviceDetailText()`, `src/lib/bot/admin.ts → serviceOperationsText()`, `src/lib/bot/admin.ts → paymentDetail()`, `src/lib/bot/admin.ts → approveConfirm()`, `src/lib/bot/admin.ts → approvePayment()`, `src/lib/bot/admin.ts → rejectPayment()`, `src/lib/bot/admin.ts → cardRoute()`, `src/lib/bot/admin.ts → cardText()`, `src/lib/bot/admin.ts → orderDetailText()`, `src/lib/bot/admin.ts → notifyAdminsNewTicket()`, `src/lib/bot/admin.ts → route()`, `src/lib/bot/admin.ts → handleAdminText()`, `src/lib/bot/card-payments.ts → adminAlertCaption()`

```
تاریخ
```
**Used in:** `src/lib/bot/admin.ts → txDetail()`, `src/lib/bot/admin.ts → transactionsCsv()`

```
مبلغ
```
**Used in:** `src/lib/bot/admin.ts → txDetail()`, `src/lib/bot/admin.ts → paymentDetail()`, `src/lib/bot/admin.ts → approveConfirm()`, `src/lib/bot/admin.ts → approvePayment()`, `src/lib/bot/admin.ts → rejectPayment()`, `src/lib/bot/admin.ts → cardRoute()`, `src/lib/bot/admin.ts → cardText()`, `src/lib/bot/admin.ts → orderDetailText()`, `src/lib/bot/admin.ts → route()`, `src/lib/bot/admin.ts → handleAdminText()`, `src/lib/bot/card-payments.ts → adminAlertCaption()`, `src/lib/bot/card-payments.ts → userApprovedText()`, `src/lib/bot/card-payments.ts → cardInfo()`, `src/lib/bot/card-payments.ts → askReceipt()`, `src/lib/bot/card-payments.ts → handleCardPayPhoto()`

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
**Used in:** `src/lib/bot/admin.ts → renewalNoticeKb()`, `src/lib/bot/keyboards.ts → reviewKeyboard()`, `src/lib/bot/support-contact.ts → supportContactKeyboard()`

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
کارت مقصد
```
**Used in:** `src/lib/bot/admin.ts → paymentDetail()`, `src/lib/bot/card-payments.ts → adminAlertCaption()`

```
دلیل
```
**Used in:** `src/lib/bot/admin.ts → paymentDetail()`, `src/lib/bot/admin.ts → rejectPayment()`, `src/lib/bot/admin.ts → cardRoute()`, `src/lib/bot/admin.ts → cardText()`, `src/lib/bot/card-payments.ts → userRejectedText()`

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
**Used in:** `src/lib/bot/admin.ts → approveConfirm()`, `src/lib/bot/card-payments.ts → adminAlertCaption()`, `src/lib/bot/card-payments.ts → cardInfo()`, `src/lib/bot/card-payments.ts → expiredView()`, `src/lib/bot/card-payments.ts → askReceipt()`, `src/lib/bot/card-payments.ts → handleCardPayPhoto()`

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
**Used in:** `src/lib/bot/admin.ts → payConfig()`, `src/lib/bot/admin.ts → cardDetail()`, `src/lib/bot/admin.ts → cardConfirmText()`, `src/lib/bot/card-payments.ts → cardInfo()`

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
**Used in:** `src/lib/bot/admin.ts → payConfig()`, `src/lib/bot/card-payments.ts → cardInfo()`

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
**Used in:** `src/lib/bot/admin.ts → cardConfirmText()`, `src/lib/bot/admin.ts → cardRoute()`, `src/lib/bot/card-payments.ts → cardInfo()`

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
**Used in:** `src/lib/bot/admin.ts → cardRoute()`, `src/lib/bot/admin.ts → handleAdminText()`, `src/lib/bot/card-payments.ts → handleCardPayText()`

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

- `bot.command("start")` — src/lib/bot/handlers.ts:1969
- `bot.command("admin")` — src/lib/bot/handlers.ts:1996
- `bot.command(Object.keys(COMMAND_ACTIONS))` — src/lib/bot/handlers.ts:2023
- `bot.command("id")` — src/lib/bot/handlers.ts:2054
- `bot.command("language")` — src/lib/bot/handlers.ts:2064
- `bot.on("message:photo")` — src/lib/bot/handlers.ts:2072
- `bot.on(["message:document", "message:video", "message:sticker", "message:voice", "message:animation"])` — src/lib/bot/handlers.ts:2119
- `bot.on("message:text")` — src/lib/bot/handlers.ts:2137
- `bot.on("callback_query:data")` — src/lib/bot/handlers.ts:2285

Chat states (text input steps) recognised in `bot.on("message:text")` and `handleAdminText()`:

- `/^admin:srvw:(10|[1-9]):(\d+):(.*)$/`
- `/^admin:cardbank:(\d{16}):(.+)$/`
- `/^admin:cardbank:([0-9a-f-]{36}):(\d{16}):(.+)$/i`
- `/^admin:cardconf:(\d{16}):([^:]+):([^:]+)$/`
- `/^admin:cardconf:([0-9a-f-]{36}):(\d{16}):([^:]+):([^:]+)$/i`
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

Second pass: 510 message-sending calls (`ctx.reply`, `editMessageText`, `sendMessage`, `sendPhoto`, `show`, `edit`, `answerCallbackQuery`, …) were found. Every literal they send is either a messages.ts key (Section 3) or a literal inside the enclosing function (Section 4). messages.ts keys: 99. Buttons: 676. Functions with inline text: 537.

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
src/lib/bot/admin.ts:398 reply() in say()
src/lib/bot/admin.ts:425 editMessageText() in edit()
src/lib/bot/admin.ts:445 sendMessage() in notify()
src/lib/bot/admin.ts:738 edit() in backToConsole()
src/lib/bot/admin.ts:755 edit() in usersHome()
src/lib/bot/admin.ts:825 edit() in usersList()
src/lib/bot/admin.ts:841 edit() in userDetail()
src/lib/bot/admin.ts:848 edit() in userDetail()
src/lib/bot/admin.ts:916 edit() in userActions()
src/lib/bot/admin.ts:917 edit() in userActions()
src/lib/bot/admin.ts:940 edit() in userServices()
src/lib/bot/admin.ts:950 edit() in userServices()
src/lib/bot/admin.ts:984 edit() in userWallet()
src/lib/bot/admin.ts:997 edit() in userWallet()
src/lib/bot/admin.ts:1082 edit() in txList()
src/lib/bot/admin.ts:1123 edit() in txDetail()
src/lib/bot/admin.ts:1146 edit() in txDetail()
src/lib/bot/admin.ts:1169 edit() in userReferrals()
src/lib/bot/admin.ts:1180 edit() in userReferrals()
src/lib/bot/admin.ts:1210 edit() in servicesHome()
src/lib/bot/admin.ts:1320 edit() in servicesList()
src/lib/bot/admin.ts:1362 edit() in serviceDetail()
src/lib/bot/admin.ts:1364 edit() in serviceDetail()
src/lib/bot/admin.ts:1490 edit() in serversHome()
src/lib/bot/admin.ts:1539 edit() in serversList()
src/lib/bot/admin.ts:1632 edit() in serverDetail()
src/lib/bot/admin.ts:1645 edit() in serverDetail()
src/lib/bot/admin.ts:1654 edit() in serverSettings()
src/lib/bot/admin.ts:1678 edit() in xOverview()
src/lib/bot/admin.ts:1679 edit() in xOverview()
src/lib/bot/admin.ts:1691 edit() in xOverview()
src/lib/bot/admin.ts:1707 edit() in xOverview()
src/lib/bot/admin.ts:1719 edit() in xOverview()
src/lib/bot/admin.ts:1736 edit() in xOverview()
src/lib/bot/admin.ts:2208 edit() in srvWizardRoute()
src/lib/bot/admin.ts:2230 edit() in srvWizardRoute()
src/lib/bot/admin.ts:2238 edit() in srvWizardRoute()
src/lib/bot/admin.ts:2252 edit() in srvWizardRoute()
src/lib/bot/admin.ts:2385 edit() in financeHome()
src/lib/bot/admin.ts:2441 edit() in walletHome()
src/lib/bot/admin.ts:2479 edit() in refundList()
src/lib/bot/admin.ts:2549 edit() in pendingList()
src/lib/bot/admin.ts:2621 edit() in txHome()
src/lib/bot/admin.ts:2656 edit() in txFiltered()
src/lib/bot/admin.ts:2661 edit() in txFiltered()
src/lib/bot/admin.ts:2745 edit() in exportTransactions()
src/lib/bot/admin.ts:2823 edit() in revenueReport()
src/lib/bot/admin.ts:2868 edit() in revenueReport()
src/lib/bot/admin.ts:2889 edit() in revenueReport()
src/lib/bot/admin.ts:3016 edit() in paymentsList()
src/lib/bot/admin.ts:3049 edit() in alreadyHandled()
src/lib/bot/admin.ts:3062 editMessageCaption() in editAlerts()
src/lib/bot/admin.ts:3075 edit() in paymentDetail()
src/lib/bot/admin.ts:3083 edit() in paymentDetail()
src/lib/bot/admin.ts:3120 edit() in approveConfirm()
src/lib/bot/admin.ts:3127 edit() in approveConfirm()
src/lib/bot/admin.ts:3154 edit() in approvePayment()
src/lib/bot/admin.ts:3165 sendMessage() in approvePayment()
src/lib/bot/admin.ts:3192 edit() in approvePayment()
src/lib/bot/admin.ts:3217 edit() in rejectPayment()
src/lib/bot/admin.ts:3227 sendMessage() in rejectPayment()
src/lib/bot/admin.ts:3254 edit() in rejectPayment()
src/lib/bot/admin.ts:3278 edit() in payConfig()
src/lib/bot/admin.ts:3291 edit() in payConfig()
src/lib/bot/admin.ts:3326 edit() in cardsList()
src/lib/bot/admin.ts:3345 edit() in cardDetail()
src/lib/bot/admin.ts:3411 replyWithPhoto() in cardRoute()
src/lib/bot/admin.ts:3429 edit() in cardRoute()
src/lib/bot/admin.ts:3434 edit() in cardRoute()
src/lib/bot/admin.ts:3457 edit() in cardRoute()
src/lib/bot/admin.ts:3463 edit() in cardRoute()
src/lib/bot/admin.ts:3517 edit() in cardRoute()
src/lib/bot/admin.ts:3605 edit() in cardRoute()
src/lib/bot/admin.ts:3648 edit() in cardRoute()
src/lib/bot/admin.ts:3668 edit() in cardRoute()
src/lib/bot/admin.ts:3680 edit() in cardRoute()
src/lib/bot/admin.ts:3702 edit() in cardRoute()
src/lib/bot/admin.ts:3719 edit() in cardRoute()
src/lib/bot/admin.ts:3736 edit() in cardRoute()
src/lib/bot/admin.ts:3754 edit() in cardRoute()
src/lib/bot/admin.ts:3796 edit() in cardRoute()
src/lib/bot/admin.ts:4053 edit() in ordersHome()
src/lib/bot/admin.ts:4106 edit() in ordersList()
src/lib/bot/admin.ts:4131 edit() in orderDetail()
src/lib/bot/admin.ts:4137 edit() in orderDetail()
src/lib/bot/admin.ts:4251 edit() in supportHome()
src/lib/bot/admin.ts:4279 edit() in ticketsList()
src/lib/bot/admin.ts:4286 edit() in ticketsList()
src/lib/bot/admin.ts:4329 edit() in ticketDetail()
src/lib/bot/admin.ts:4342 edit() in ticketDetail()
src/lib/bot/admin.ts:4378 sendMessage() in notifyAdminsNewTicket()
src/lib/bot/admin.ts:4398 edit() in handleTicketUserCallback()
src/lib/bot/admin.ts:4411 edit() in handleTicketUserCallback()
src/lib/bot/admin.ts:4415 edit() in handleTicketUserCallback()
src/lib/bot/admin.ts:4430 edit() in handleTicketUserCallback()
src/lib/bot/admin.ts:4443 edit() in handleTicketUserCallback()
src/lib/bot/admin.ts:4529 edit() in trialHome()
src/lib/bot/admin.ts:4537 edit() in trialServerPick()
src/lib/bot/admin.ts:4538 edit() in trialServerPick()
src/lib/bot/admin.ts:4989 editMessageText() in dcShow()
src/lib/bot/admin.ts:5123 edit() in discountHome()
src/lib/bot/admin.ts:5151 edit() in discountList()
src/lib/bot/admin.ts:5201 edit() in discountDetail()
src/lib/bot/admin.ts:5204 edit() in discountDetail()
src/lib/bot/admin.ts:5211 edit() in discountStats()
src/lib/bot/admin.ts:5414 edit() in no()
src/lib/bot/admin.ts:5420 edit() in gone()
src/lib/bot/admin.ts:5428 edit() in onStep()
src/lib/bot/admin.ts:5430 edit() in onStep()
src/lib/bot/admin.ts:5460 edit() in discountRoute()
src/lib/bot/admin.ts:5468 edit() in discountRoute()
src/lib/bot/admin.ts:5512 edit() in discountRoute()
src/lib/bot/admin.ts:5525 edit() in discountRoute()
src/lib/bot/admin.ts:5536 edit() in discountRoute()
src/lib/bot/admin.ts:5558 edit() in discountRoute()
src/lib/bot/admin.ts:5572 edit() in discountRoute()
src/lib/bot/admin.ts:5586 edit() in discountRoute()
src/lib/bot/admin.ts:5596 edit() in discountRoute()
src/lib/bot/admin.ts:5599 edit() in discountRoute()
src/lib/bot/admin.ts:5607 edit() in discountRoute()
src/lib/bot/admin.ts:5611 edit() in discountRoute()
src/lib/bot/admin.ts:5621 edit() in discountRoute()
src/lib/bot/admin.ts:5631 edit() in discountRoute()
src/lib/bot/admin.ts:5636 edit() in discountRoute()
src/lib/bot/admin.ts:5643 edit() in discountRoute()
src/lib/bot/admin.ts:5647 edit() in discountRoute()
src/lib/bot/admin.ts:5662 edit() in discountRoute()
src/lib/bot/admin.ts:5679 edit() in discountRoute()
src/lib/bot/admin.ts:5686 edit() in discountRoute()
src/lib/bot/admin.ts:5691 edit() in discountRoute()
src/lib/bot/admin.ts:5698 edit() in discountRoute()
src/lib/bot/admin.ts:5701 edit() in discountRoute()
src/lib/bot/admin.ts:5723 edit() in discountRoute()
src/lib/bot/admin.ts:5843 edit() in thankYouHome()
src/lib/bot/admin.ts:5941 edit() in growthHome()
src/lib/bot/admin.ts:5972 edit() in commsHome()
src/lib/bot/admin.ts:6001 edit() in broadcastHome()
src/lib/bot/admin.ts:6048 edit() in referralsHome()
src/lib/bot/admin.ts:6078 edit() in referralConfig()
src/lib/bot/admin.ts:6116 edit() in securityHome()
src/lib/bot/admin.ts:6152 edit() in securityCheck()
src/lib/bot/admin.ts:6182 edit() in auditPage()
src/lib/bot/admin.ts:6215 edit() in handleAdminPanelCallback()
src/lib/bot/admin.ts:6216 edit() in handleAdminPanelCallback()
src/lib/bot/admin.ts:6237 edit() in ask()
src/lib/bot/admin.ts:6241 edit() in ask()
src/lib/bot/admin.ts:6295 edit() in route()
src/lib/bot/admin.ts:6311 edit() in route()
src/lib/bot/admin.ts:6326 edit() in route()
src/lib/bot/admin.ts:6333 edit() in route()
src/lib/bot/admin.ts:6343 edit() in route()
src/lib/bot/admin.ts:6357 edit() in route()
src/lib/bot/admin.ts:6403 edit() in route()
src/lib/bot/admin.ts:6420 edit() in route()
src/lib/bot/admin.ts:6430 edit() in route()
src/lib/bot/admin.ts:6441 edit() in route()
src/lib/bot/admin.ts:6456 edit() in route()
src/lib/bot/admin.ts:6458 edit() in route()
src/lib/bot/admin.ts:6471 edit() in route()
src/lib/bot/admin.ts:6482 edit() in route()
src/lib/bot/admin.ts:6497 edit() in route()
src/lib/bot/admin.ts:6499 edit() in route()
src/lib/bot/admin.ts:6534 edit() in route()
src/lib/bot/admin.ts:6552 edit() in route()
src/lib/bot/admin.ts:6578 edit() in route()
src/lib/bot/admin.ts:6584 edit() in route()
src/lib/bot/admin.ts:6594 edit() in route()
src/lib/bot/admin.ts:6617 edit() in route()
src/lib/bot/admin.ts:6657 edit() in route()
src/lib/bot/admin.ts:6664 edit() in route()
src/lib/bot/admin.ts:6666 edit() in route()
src/lib/bot/admin.ts:6674 edit() in route()
src/lib/bot/admin.ts:6677 edit() in route()
src/lib/bot/admin.ts:6679 edit() in route()
src/lib/bot/admin.ts:6683 edit() in route()
src/lib/bot/admin.ts:6706 edit() in route()
src/lib/bot/admin.ts:6712 edit() in route()
src/lib/bot/admin.ts:6715 edit() in route()
src/lib/bot/admin.ts:6734 edit() in route()
src/lib/bot/admin.ts:6741 edit() in route()
src/lib/bot/admin.ts:6742 edit() in route()
src/lib/bot/admin.ts:6767 edit() in route()
src/lib/bot/admin.ts:6768 edit() in route()
src/lib/bot/admin.ts:6789 edit() in route()
src/lib/bot/admin.ts:6791 edit() in fail()
src/lib/bot/admin.ts:6797 edit() in route()
src/lib/bot/admin.ts:6836 edit() in route()
src/lib/bot/admin.ts:6853 edit() in route()
src/lib/bot/admin.ts:6855 edit() in route()
src/lib/bot/admin.ts:6866 edit() in route()
src/lib/bot/admin.ts:6882 edit() in route()
src/lib/bot/admin.ts:6883 edit() in route()
src/lib/bot/admin.ts:6890 edit() in route()
src/lib/bot/admin.ts:6902 edit() in route()
src/lib/bot/admin.ts:6927 edit() in route()
src/lib/bot/admin.ts:6951 edit() in route()
src/lib/bot/admin.ts:6955 edit() in route()
src/lib/bot/admin.ts:6977 edit() in route()
src/lib/bot/admin.ts:7007 edit() in route()
src/lib/bot/admin.ts:7028 edit() in route()
src/lib/bot/admin.ts:7056 edit() in route()
src/lib/bot/admin.ts:7057 edit() in route()
src/lib/bot/admin.ts:7087 edit() in route()
src/lib/bot/admin.ts:7088 edit() in route()
src/lib/bot/admin.ts:7092 edit() in route()
src/lib/bot/admin.ts:7103 edit() in route()
src/lib/bot/admin.ts:7121 edit() in route()
src/lib/bot/admin.ts:7125 edit() in route()
src/lib/bot/admin.ts:7158 edit() in route()
src/lib/bot/admin.ts:7188 edit() in route()
src/lib/bot/admin.ts:7197 edit() in route()
src/lib/bot/admin.ts:7216 edit() in route()
src/lib/bot/admin.ts:7219 edit() in route()
src/lib/bot/admin.ts:7227 sendMessage() in route()
src/lib/bot/admin.ts:7232 sendPhoto() in route()
src/lib/bot/admin.ts:7238 edit() in route()
src/lib/bot/admin.ts:7244 edit() in route()
src/lib/bot/admin.ts:7274 edit() in route()
src/lib/bot/admin.ts:7277 edit() in route()
src/lib/bot/admin.ts:7285 edit() in route()
src/lib/bot/admin.ts:7307 edit() in route()
src/lib/bot/admin.ts:7313 answerCallbackQuery() in route()
src/lib/bot/admin.ts:7333 edit() in route()
src/lib/bot/admin.ts:7396 edit() in route()
src/lib/bot/admin.ts:7417 edit() in route()
src/lib/bot/admin.ts:7423 edit() in route()
src/lib/bot/admin.ts:7437 edit() in route()
src/lib/bot/admin.ts:7457 edit() in route()
src/lib/bot/admin.ts:7476 edit() in route()
src/lib/bot/admin.ts:7502 edit() in route()
src/lib/bot/admin.ts:7506 edit() in route()
src/lib/bot/admin.ts:7516 edit() in route()
src/lib/bot/admin.ts:7520 edit() in route()
src/lib/bot/admin.ts:7535 edit() in route()
src/lib/bot/admin.ts:7539 edit() in route()
src/lib/bot/admin.ts:7543 edit() in route()
src/lib/bot/admin.ts:7565 edit() in route()
src/lib/bot/admin.ts:7569 edit() in route()
src/lib/bot/admin.ts:7576 edit() in route()
src/lib/bot/admin.ts:7593 edit() in route()
src/lib/bot/admin.ts:7605 edit() in route()
src/lib/bot/admin.ts:7644 edit() in route()
src/lib/bot/admin.ts:7653 edit() in route()
src/lib/bot/admin.ts:7665 edit() in route()
src/lib/bot/admin.ts:7667 edit() in route()
src/lib/bot/admin.ts:7724 edit() in route()
src/lib/bot/admin.ts:7789 edit() in route()
src/lib/bot/admin.ts:7809 edit() in route()
src/lib/bot/admin.ts:7825 edit() in route()
src/lib/bot/admin.ts:7854 edit() in route()
src/lib/bot/admin.ts:7891 edit() in route()
src/lib/bot/admin.ts:7901 edit() in progress()
src/lib/bot/admin.ts:7917 sendMessage() in route()
src/lib/bot/admin.ts:7931 edit() in route()
src/lib/bot/admin.ts:7949 edit() in route()
src/lib/bot/admin.ts:7954 answerCallbackQuery() in route()
src/lib/bot/admin.ts:7967 edit() in route()
src/lib/bot/admin.ts:8002 edit() in route()
src/lib/bot/admin.ts:8044 edit() in route()
src/lib/bot/admin.ts:8086 edit() in route()
src/lib/bot/admin.ts:8145 editMessageText() in handleAdminText()
src/lib/bot/callback-ack.ts:74 answerCallbackQuery() in ackAfterPermission()
src/lib/bot/callback-ack.ts:77 answerCallbackQuery() in ackAfterPermission()
src/lib/bot/card-payments.ts:307 editMessageText() in view()
src/lib/bot/card-payments.ts:313 reply() in view()
src/lib/bot/card-payments.ts:619 reply() in handleCardPayText()
src/lib/bot/card-payments.ts:633 reply() in handleCardPayText()
src/lib/bot/card-payments.ts:657 reply() in handleCardPayText()
src/lib/bot/card-payments.ts:660 reply() in handleCardPayText()
src/lib/bot/card-payments.ts:683 reply() in handleCardPayPhoto()
src/lib/bot/card-payments.ts:700 reply() in handleCardPayPhoto()
src/lib/bot/card-payments.ts:719 sendPhoto() in handleCardPayPhoto()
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
src/lib/bot/handlers.ts:160 reply() in deliverConfig()
src/lib/bot/handlers.ts:176 reply() in deliverConfig()
src/lib/bot/handlers.ts:180 replyWithPhoto() in deliverConfig()
src/lib/bot/handlers.ts:203 reply() in show()
src/lib/bot/handlers.ts:208 editMessageText() in show()
src/lib/bot/handlers.ts:222 reply() in show()
src/lib/bot/handlers.ts:226 show() in showHtml()
src/lib/bot/handlers.ts:286 reply() in sendWithoutBottomKeyboard()
src/lib/bot/handlers.ts:294 reply() in sendWithoutBottomKeyboard()
src/lib/bot/handlers.ts:314 editMessageText() in sendTerms()
src/lib/bot/handlers.ts:333 show() in home()
src/lib/bot/handlers.ts:447 show() in showServiceDetails()
src/lib/bot/handlers.ts:468 show() in renderWallet()
src/lib/bot/handlers.ts:495 show() in activeDraft()
src/lib/bot/handlers.ts:566 show() in showPurchaseReview()
src/lib/bot/handlers.ts:622 show() in showRenewalReview()
src/lib/bot/handlers.ts:628 show() in showRenewalReview()
src/lib/bot/handlers.ts:647 show() in showRenewalReview()
src/lib/bot/handlers.ts:686 show() in handleDiscountCallback()
src/lib/bot/handlers.ts:699 show() in handleDiscountCallback()
src/lib/bot/handlers.ts:709 reply() in handleDiscountCallback()
src/lib/bot/handlers.ts:733 reply() in handleDiscountText()
src/lib/bot/handlers.ts:743 reply() in handleDiscountText()
src/lib/bot/handlers.ts:755 reply() in handleDiscountText()
src/lib/bot/handlers.ts:777 reply() in handleCustomVolumeText()
src/lib/bot/handlers.ts:798 reply() in handleCustomVolumeText()
src/lib/bot/handlers.ts:811 show() in startPurchase()
src/lib/bot/handlers.ts:896 show() in claimTrial()
src/lib/bot/handlers.ts:921 reply() in claimTrial()
src/lib/bot/handlers.ts:932 reply() in claimTrial()
src/lib/bot/handlers.ts:990 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:994 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1087 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1109 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1139 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1166 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1182 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1187 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1196 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1205 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1224 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1236 reply() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1241 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1246 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1252 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1277 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1375 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1419 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1423 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1429 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1433 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1440 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1448 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1460 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1472 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1477 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1497 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1502 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1510 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1518 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1539 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1554 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1566 reply() in handleRenewalCallback()
src/lib/bot/handlers.ts:1571 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1574 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1578 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1593 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1605 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1620 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1646 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1714 show() in handleMenu()
src/lib/bot/handlers.ts:1780 answerCallbackQuery() in handleAdmin()
src/lib/bot/handlers.ts:1781 reply() in handleAdmin()
src/lib/bot/handlers.ts:1791 show() in handleAdmin()
src/lib/bot/handlers.ts:1843 show() in handleAdmin()
src/lib/bot/handlers.ts:1855 show() in handleAdmin()
src/lib/bot/handlers.ts:1875 show() in handleAdmin()
src/lib/bot/handlers.ts:1883 show() in handleAdmin()
src/lib/bot/handlers.ts:1889 show() in handleAdmin()
src/lib/bot/handlers.ts:1902 show() in handleAdmin()
src/lib/bot/handlers.ts:1916 show() in handleAdmin()
src/lib/bot/handlers.ts:1926 show() in handleAdmin()
src/lib/bot/handlers.ts:1937 show() in handleAdmin()
src/lib/bot/handlers.ts:1950 show() in handleAdmin()
src/lib/bot/handlers.ts:1965 reply() in membershipPassed()
src/lib/bot/handlers.ts:1992 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2003 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2017 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2031 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2036 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2040 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2050 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2057 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2069 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2083 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2115 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2144 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2148 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2175 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2189 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2198 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2211 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2224 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2237 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2242 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2256 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2261 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2271 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2281 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2291 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2303 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2306 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2314 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2325 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2330 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2338 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2343 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2347 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2353 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2405 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2424 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2455 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2465 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2472 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2478 editMessageText() in registerBotHandlers()
src/lib/bot/handlers.ts:2482 editMessageText() in registerBotHandlers()
src/lib/bot/handlers.ts:2487 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2498 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2519 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2535 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2548 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2597 editMessageText() in registerBotHandlers()
src/lib/bot/handlers.ts:2601 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2607 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2611 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2616 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2623 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2635 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2642 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/referrals.ts:167 editMessageText() in handleReferralCallback()
src/lib/bot/referrals.ts:176 reply() in handleReferralCallback()
src/lib/bot/referrals.ts:186 editMessageText() in handleReferralCallback()
src/lib/bot/referrals.ts:195 reply() in handleReferralCallback()
src/lib/bot/referrals.ts:208 sendMessage() in notifyReferralJoinReward()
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
