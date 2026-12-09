# ApexNet Bot — Complete Message & Menu Reference

Generated from source code on 2026-12-09 by `scripts/generate-bot-messages-doc.ts`, which parses every file under `src/lib/bot/` (`admin-management.ts`, `admin-permissions.ts`, `admin-ui.ts`, `admin.ts`, `bot-deadline.ts`, `callback-ack.ts`, `card-payments.ts`, `commands.ts`, `crypto.ts`, `dashboard.ts`, `db.server.ts`, `forced.ts`, `handlers.ts`, `index.ts`, `item-grid.ts`, `keyboard-layout.ts`, `keyboards.ts`, `logger.ts`, `messages.ts`, `public-id.ts`, `purchase.ts`, `referrals.ts`, `repository.ts`, `sched-admin.ts`, `sched-config.ts`, `sched-engine.ts`, `sched-flags.ts`, `sched-pure.ts`, `server-config.ts`, `server-settings.ts`, `subscription.ts`, `support-contact.ts`, `support.ts`, `thank-you.ts`, `three-x-ui.ts`, `usage.ts`) with the TypeScript compiler. All text is copied verbatim from source. Template placeholders are shown as `{expression}` exactly as written in the code; conditional text is shown as `{condition ? «A» : «B»}` so every variant is visible.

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
├─ 👤 حساب کاربری / 👤 Account (menu:account) — handled in handlers.ts:1753
│  ├─ {KEEP_ROW}{(fa ? "💳 افزایش موجودی" : "💳 Add funds")} (wallet:add) — handled in card-payments.ts:554
│  │  ├─ 💳 کارت به کارت (cpay:card)
│  │  └─ ↩️ بازگشت (menu:wallet) — handled in handlers.ts:1750
│  ├─ 🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1741
│  │  ├─ {KEEP_ROW}💬 پشتیبانی / 💬 Support (menu:support) — handled in handlers.ts:1799
│  │  │  ├─ {fa ? «🔌 مشکل اتصال» : «🔌 Connection»} (support:subject:connection) — handled in handlers.ts:2452
│  │  │  ├─ {fa ? «📦 مشکل سرویس» : «📦 Service»} (support:subject:service) — handled in handlers.ts:2452
│  │  │  ├─ {fa ? «💳 مشکل پرداخت» : «💳 Payment»} (support:subject:payment) — handled in handlers.ts:2452
│  │  │  ├─ {fa ? «🛒 مشکل خرید» : «🛒 Purchase»} (support:subject:purchase) — handled in handlers.ts:2452
│  │  │  ├─ {fa ? «❓ سایر موارد» : «❓ Other»} (support:subject:other) — handled in handlers.ts:2452
│  │  │  ├─ {(fa ? "📋 درخواست‌های من" : "📋 My requests")}{(activeTickets > 0 ? ` (${new Intl.NumberFormat(fa ? "fa-IR" : "en-US").format(activeTickets)})` : "")} (menu:tickets) — handled in handlers.ts:1824
│  │  │  │  ├─ {supportStatus(ticket.status, language)[0]} {supportType(ticket.subject, language).slice(0, 40)} · {relativeTime(ticket.createdAt, language)} (ticket:view:<id>) — handled in handlers.ts:2457
│  │  │  │  │  ├─ {L(language, "💬 ثبت درخواست", "💬 Submit a request")} (menu:support) — handled in handlers.ts:1799 ↺
│  │  │  │  │  ├─ {L(language, "◀️ قبلی", "◀️ Previous")} (ticket:list:<1>) — handled in handlers.ts:2457
│  │  │  │  │  ├─ {L(language, "بعدی ▶️", "Next ▶️")} (ticket:list:<1>) — handled in handlers.ts:2457
│  │  │  │  │  ├─ {L(language, "🏠 منوی اصلی", "🏠 Main menu")} (menu:home) — handled in handlers.ts:1738
│  │  │  │  │  ├─ 🏠 منوی اصلی (menu:home) — handled in handlers.ts:1738
│  │  │  │  │  ├─ {L(language, "✉️ ارسال پیام", "✉️ Send message")} (ticket:followup:<id>) — handled in handlers.ts:2457
│  │  │  │  │  ├─ {L(language, "✅ مشکل حل شد", "✅ Problem solved")} (ticket:resolve:<id>) — handled in handlers.ts:2457
│  │  │  │  │  ├─ {L(language, "📋 درخواست‌های من", "📋 My requests")} (menu:tickets) — handled in handlers.ts:1824 ↺
│  │  │  │  │  ├─ 🇮🇷 فارسی (language:fa) — handled in handlers.ts:2392
│  │  │  │  │  ├─ 🇬🇧 English (language:en) — handled in handlers.ts:2393
│  │  │  │  │  ├─ ✅ قوانین را می‌پذیرم (terms:accept)
│  │  │  │  │  ├─ {KEEP_ROW}💬 پشتیبانی / 💬 Support (menu:support) — handled in handlers.ts:1799 ↺
│  │  │  │  │  ├─ {fa ? «🔙 منوی اصلی» : «🔙 Main menu»} (menu:home) — handled in handlers.ts:1738
│  │  │  │  │  ├─ {servers[i]!.flag} {servers[i]!.name} (buy:server:<id>) — handled in handlers.ts:1145
│  │  │  │  │  ├─ {second.flag} {second.name} (buy:server:<id>) — handled in handlers.ts:1145
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1738
│  │  │  │  │  ├─ ❌ لغو / ❌ Cancel (buy:cancel) — handled in handlers.ts:1052
│  │  │  │  │  ├─ {first.status === "active" ? "🟢" : "🔴"} {first.isTrial ? "🆓 " : ""}{first.code} {first.flag} (service:view:<id>) — handled in handlers.ts:2586
│  │  │  │  │  ├─ {second.status === "active" ? "🟢" : "🔴"} {second.isTrial ? "🆓 " : ""}{second.code} {second.flag} (service:view:<id>) — handled in handlers.ts:2586
│  │  │  │  │  ├─ {KEEP_ROW}🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1741 ↺
│  │  │  │  │  ├─ 📱 راهنمای اتصال / 📲 Connection guide (menu:guide) — handled in handlers.ts:1793
│  │  │  │  │  ├─ {KEEP_ROW}{(language === "fa" ? "🔙 منوی اصلی" : "🔙 Main menu")} (menu:home) — handled in handlers.ts:1738
│  │  │  │  │  ├─ 🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1741 ↺
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1738
│  │  │  │  │  ├─ ✅ تایید و دریافت / ✅ Confirm and claim (trial:confirm)
│  │  │  │  │  ├─ ❌ انصراف / ❌ Cancel (trial:cancel) — handled in admin.ts:6359
│  │  │  │  │  ├─ {KEEP_ROW}{(fa ? "➕ افزایش موجودی" : "➕ Add funds")} (wallet:add) — handled in card-payments.ts:554 ↺
│  │  │  │  │  ├─ {fa ? «📜 تاریخچه تراکنش‌ها» : «📜 Transaction history»} (wallet:transactions) — handled in handlers.ts:2483
│  │  │  │  │  ├─ {KEEP_ROW}{(fa ? "💳 افزایش موجودی" : "💳 Add funds")} (wallet:add) — handled in card-payments.ts:554 ↺
│  │  │  │  │  ├─ {KEEP_ROW}📦 سرویس‌های من / 📦 My services (menu:services) — handled in handlers.ts:1744
│  │  │  │  │  ├─ 🎁 دعوت دوستان / 🎁 Invite friends (menu:referrals) — handled in handlers.ts:1775
│  │  │  │  │  ├─ {KEEP_ROW}🔙 منوی اصلی (menu:home) — handled in handlers.ts:1738
│  │  │  │  │  ├─ {fa ? «📥 دانلود برنامه‌ها» : «📥 Download apps»} (menu:apps) — handled in handlers.ts:1796
│  │  │  │  │  ├─ {language === "fa" ? «🔙 بازگشت» : «↩️ بازگشت / ↩️ Back»} (menu:guide) — handled in handlers.ts:1793
│  │  │  │  │  ├─ {fa ? «🔌 مشکل اتصال» : «🔌 Connection»} (support:subject:connection) — handled in handlers.ts:2452 ↺
│  │  │  │  │  ├─ {fa ? «📦 مشکل سرویس» : «📦 Service»} (support:subject:service) — handled in handlers.ts:2452 ↺
│  │  │  │  │  ├─ {fa ? «💳 مشکل پرداخت» : «💳 Payment»} (support:subject:payment) — handled in handlers.ts:2452 ↺
│  │  │  │  │  ├─ {fa ? «🛒 مشکل خرید» : «🛒 Purchase»} (support:subject:purchase) — handled in handlers.ts:2452 ↺
│  │  │  │  │  ├─ {fa ? «❓ سایر موارد» : «❓ Other»} (support:subject:other) — handled in handlers.ts:2452 ↺
│  │  │  │  │  ├─ {(fa ? "📋 درخواست‌های من" : "📋 My requests")}{(activeTickets > 0 ? ` (${new Intl.NumberFormat(fa ? "fa-IR" : "en-US").format(activeTickets)})` : "")} (menu:tickets) — handled in handlers.ts:1824 ↺
│  │  │  │  │  ├─ {fa ? «↩️ بازگشت» : «↩️ Back»} (menu:home) — handled in handlers.ts:1738
│  │  │  │  │  ├─ {fa ? «🏠 منوی اصلی» : «🏠 Main menu»} (menu:home) — handled in handlers.ts:1738
│  │  │  │  │  ├─ {fa ? «🌐 تغییر زبان» : «🌐 Change language»} (settings:language) — handled in handlers.ts:2516
│  │  │  │  │  ├─ {fa ? «🔔 اعلان سرویس» : «🔔 Service alerts»} (settings:toggle:service) — handled in handlers.ts:2521
│  │  │  │  │  ├─ {fa ? «💳 اعلان پرداخت» : «💳 Payment alerts»} (settings:toggle:payment) — handled in handlers.ts:2521
│  │  │  │  │  └─ {fa ? «📅 اعلان انقضا» : «📅 Expiry alerts»} (settings:toggle:expiry) — handled in handlers.ts:2521
│  │  │  │  ├─ {L(language, "💬 ثبت درخواست", "💬 Submit a request")} (menu:support) — handled in handlers.ts:1799 ↺
│  │  │  │  ├─ {L(language, "◀️ قبلی", "◀️ Previous")} (ticket:list:<1>) — handled in handlers.ts:2457
│  │  │  │  │  ├─ {supportStatus(ticket.status, language)[0]} {supportType(ticket.subject, language).slice(0, 40)} · {relativeTime(ticket.createdAt, language)} (ticket:view:<id>) — handled in handlers.ts:2457 ↺
│  │  │  │  │  ├─ {L(language, "💬 ثبت درخواست", "💬 Submit a request")} (menu:support) — handled in handlers.ts:1799 ↺
│  │  │  │  │  ├─ {L(language, "🏠 منوی اصلی", "🏠 Main menu")} (menu:home) — handled in handlers.ts:1738
│  │  │  │  │  ├─ 🏠 منوی اصلی (menu:home) — handled in handlers.ts:1738
│  │  │  │  │  ├─ {L(language, "✉️ ارسال پیام", "✉️ Send message")} (ticket:followup:<id>) — handled in handlers.ts:2457
│  │  │  │  │  ├─ {L(language, "✅ مشکل حل شد", "✅ Problem solved")} (ticket:resolve:<id>) — handled in handlers.ts:2457
│  │  │  │  │  ├─ {L(language, "📋 درخواست‌های من", "📋 My requests")} (menu:tickets) — handled in handlers.ts:1824 ↺
│  │  │  │  │  ├─ 🇮🇷 فارسی (language:fa) — handled in handlers.ts:2392
│  │  │  │  │  ├─ 🇬🇧 English (language:en) — handled in handlers.ts:2393
│  │  │  │  │  ├─ ✅ قوانین را می‌پذیرم (terms:accept)
│  │  │  │  │  ├─ {KEEP_ROW}💬 پشتیبانی / 💬 Support (menu:support) — handled in handlers.ts:1799 ↺
│  │  │  │  │  ├─ {fa ? «🔙 منوی اصلی» : «🔙 Main menu»} (menu:home) — handled in handlers.ts:1738
│  │  │  │  │  ├─ {servers[i]!.flag} {servers[i]!.name} (buy:server:<id>) — handled in handlers.ts:1145
│  │  │  │  │  ├─ {second.flag} {second.name} (buy:server:<id>) — handled in handlers.ts:1145
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1738
│  │  │  │  │  ├─ ❌ لغو / ❌ Cancel (buy:cancel) — handled in handlers.ts:1052
│  │  │  │  │  ├─ {first.status === "active" ? "🟢" : "🔴"} {first.isTrial ? "🆓 " : ""}{first.code} {first.flag} (service:view:<id>) — handled in handlers.ts:2586
│  │  │  │  │  ├─ {second.status === "active" ? "🟢" : "🔴"} {second.isTrial ? "🆓 " : ""}{second.code} {second.flag} (service:view:<id>) — handled in handlers.ts:2586
│  │  │  │  │  ├─ {KEEP_ROW}🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1741 ↺
│  │  │  │  │  ├─ 📱 راهنمای اتصال / 📲 Connection guide (menu:guide) — handled in handlers.ts:1793
│  │  │  │  │  ├─ {KEEP_ROW}{(language === "fa" ? "🔙 منوی اصلی" : "🔙 Main menu")} (menu:home) — handled in handlers.ts:1738
│  │  │  │  │  ├─ 🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1741 ↺
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1738
│  │  │  │  │  ├─ ✅ تایید و دریافت / ✅ Confirm and claim (trial:confirm)
│  │  │  │  │  ├─ ❌ انصراف / ❌ Cancel (trial:cancel) — handled in admin.ts:6359
│  │  │  │  │  ├─ {KEEP_ROW}{(fa ? "➕ افزایش موجودی" : "➕ Add funds")} (wallet:add) — handled in card-payments.ts:554 ↺
│  │  │  │  │  ├─ {fa ? «📜 تاریخچه تراکنش‌ها» : «📜 Transaction history»} (wallet:transactions) — handled in handlers.ts:2483
│  │  │  │  │  ├─ {KEEP_ROW}{(fa ? "💳 افزایش موجودی" : "💳 Add funds")} (wallet:add) — handled in card-payments.ts:554 ↺
│  │  │  │  │  ├─ {KEEP_ROW}📦 سرویس‌های من / 📦 My services (menu:services) — handled in handlers.ts:1744
│  │  │  │  │  ├─ 🎁 دعوت دوستان / 🎁 Invite friends (menu:referrals) — handled in handlers.ts:1775
│  │  │  │  │  ├─ {KEEP_ROW}🔙 منوی اصلی (menu:home) — handled in handlers.ts:1738
│  │  │  │  │  ├─ {fa ? «📥 دانلود برنامه‌ها» : «📥 Download apps»} (menu:apps) — handled in handlers.ts:1796
│  │  │  │  │  ├─ {language === "fa" ? «🔙 بازگشت» : «↩️ بازگشت / ↩️ Back»} (menu:guide) — handled in handlers.ts:1793
│  │  │  │  │  ├─ {fa ? «🔌 مشکل اتصال» : «🔌 Connection»} (support:subject:connection) — handled in handlers.ts:2452 ↺
│  │  │  │  │  ├─ {fa ? «📦 مشکل سرویس» : «📦 Service»} (support:subject:service) — handled in handlers.ts:2452 ↺
│  │  │  │  │  ├─ {fa ? «💳 مشکل پرداخت» : «💳 Payment»} (support:subject:payment) — handled in handlers.ts:2452 ↺
│  │  │  │  │  ├─ {fa ? «🛒 مشکل خرید» : «🛒 Purchase»} (support:subject:purchase) — handled in handlers.ts:2452 ↺
│  │  │  │  │  ├─ {fa ? «❓ سایر موارد» : «❓ Other»} (support:subject:other) — handled in handlers.ts:2452 ↺
│  │  │  │  │  ├─ {(fa ? "📋 درخواست‌های من" : "📋 My requests")}{(activeTickets > 0 ? ` (${new Intl.NumberFormat(fa ? "fa-IR" : "en-US").format(activeTickets)})` : "")} (menu:tickets) — handled in handlers.ts:1824 ↺
│  │  │  │  │  ├─ {fa ? «↩️ بازگشت» : «↩️ Back»} (menu:home) — handled in handlers.ts:1738
│  │  │  │  │  ├─ {fa ? «🏠 منوی اصلی» : «🏠 Main menu»} (menu:home) — handled in handlers.ts:1738
│  │  │  │  │  ├─ {fa ? «🌐 تغییر زبان» : «🌐 Change language»} (settings:language) — handled in handlers.ts:2516
│  │  │  │  │  ├─ {fa ? «🔔 اعلان سرویس» : «🔔 Service alerts»} (settings:toggle:service) — handled in handlers.ts:2521
│  │  │  │  │  ├─ {fa ? «💳 اعلان پرداخت» : «💳 Payment alerts»} (settings:toggle:payment) — handled in handlers.ts:2521
│  │  │  │  │  └─ {fa ? «📅 اعلان انقضا» : «📅 Expiry alerts»} (settings:toggle:expiry) — handled in handlers.ts:2521
│  │  │  │  ├─ {L(language, "بعدی ▶️", "Next ▶️")} (ticket:list:<1>) — handled in handlers.ts:2457 ↺
│  │  │  │  └─ {L(language, "🏠 منوی اصلی", "🏠 Main menu")} (menu:home) — handled in handlers.ts:1738
│  │  │  ├─ {fa ? «↩️ بازگشت» : «↩️ Back»} (menu:home) — handled in handlers.ts:1738
│  │  │  └─ {fa ? «🏠 منوی اصلی» : «🏠 Main menu»} (menu:home) — handled in handlers.ts:1738
│  │  ├─ {fa ? «🔙 منوی اصلی» : «🔙 Main menu»} (menu:home) — handled in handlers.ts:1738
│  │  ├─ {servers[i]!.flag} {servers[i]!.name} (buy:server:<id>) — handled in handlers.ts:1145
│  │  │  ├─ {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(volume)} {language === "fa" ? "گیگابایت" : "GB"} (buy:volume:<volume>) — handled in handlers.ts:1193
│  │  │  │  ├─ {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(days)} {language === "fa" ? "روز" : "days"} (buy:days:<days>) — handled in handlers.ts:2471
│  │  │  │  │  ├─ ❌ لغو / ❌ Cancel (<prefix>:discount:cancel)
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (buy:back) — handled in handlers.ts:1063
│  │  │  │  │  ├─ ❌ لغو / ❌ Cancel (buy:cancel) — handled in handlers.ts:1052
│  │  │  │  │  ├─ {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(volume)} {language === "fa" ? "گیگابایت" : "GB"} (buy:volume:<volume>) — handled in handlers.ts:1193 ↺
│  │  │  │  │  ├─ {language === "fa" ? «✏️ حجم دلخواه» : «✏️ Custom volume»} (buy:volume:custom) — handled in handlers.ts:1170
│  │  │  │  │  ├─ {servers[i]!.flag} {servers[i]!.name} (buy:server:<id>) — handled in handlers.ts:1145 ↺
│  │  │  │  │  ├─ {second.flag} {second.name} (buy:server:<id>) — handled in handlers.ts:1145 ↺
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1738
│  │  │  │  │  ├─ ❌ لغو / ❌ Cancel (buy:cancel) — handled in handlers.ts:1052
│  │  │  │  │  ├─ {KEEP_ROW}💬 پشتیبانی / 💬 Support (menu:support) — handled in handlers.ts:1799 ↺
│  │  │  │  │  ├─ {fa ? «🔙 منوی اصلی» : «🔙 Main menu»} (menu:home) — handled in handlers.ts:1738
│  │  │  │  │  ├─ ❌ لغو / ❌ Cancel (buy:volume:cancel) — handled in handlers.ts:1170
│  │  │  │  │  ├─ 🇮🇷 فارسی (language:fa) — handled in handlers.ts:2392
│  │  │  │  │  ├─ 🇬🇧 English (language:en) — handled in handlers.ts:2393
│  │  │  │  │  ├─ ✅ قوانین را می‌پذیرم (terms:accept)
│  │  │  │  │  ├─ {language === "fa" ? «➕ افزایش موجودی» : «➕ Add funds»} (wallet:add) — handled in card-payments.ts:554 ↺
│  │  │  │  │  ├─ {fa ? «🔐 دریافت کانفیگ» : «🔐 Get configuration»} (service:config:<serviceId>) — handled in handlers.ts:2586
│  │  │  │  │  ├─ {fa ? «📱 QR کد» : «📱 QR code»} (service:qr:<serviceId>) — handled in handlers.ts:2586
│  │  │  │  │  ├─ {fa ? «📦 سرویس‌های من» : «📦 My services»} (menu:services) — handled in handlers.ts:1744
│  │  │  │  │  └─ {fa ? «🏠 منوی اصلی» : «🏠 Main menu»} (menu:home) — handled in handlers.ts:1738
│  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (buy:back) — handled in handlers.ts:1063
│  │  │  │  └─ ❌ لغو / ❌ Cancel (buy:cancel) — handled in handlers.ts:1052
│  │  │  ├─ {language === "fa" ? «✏️ حجم دلخواه» : «✏️ Custom volume»} (buy:volume:custom) — handled in handlers.ts:1170
│  │  │  │  ├─ ❌ لغو / ❌ Cancel (buy:volume:cancel) — handled in handlers.ts:1170
│  │  │  │  ├─ {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(volume)} {language === "fa" ? "گیگابایت" : "GB"} (buy:volume:<volume>) — handled in handlers.ts:1193 ↺
│  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (buy:back) — handled in handlers.ts:1063
│  │  │  │  └─ ❌ لغو / ❌ Cancel (buy:cancel) — handled in handlers.ts:1052
│  │  │  ├─ ↩️ بازگشت / ↩️ Back (buy:back) — handled in handlers.ts:1063
│  │  │  └─ ❌ لغو / ❌ Cancel (buy:cancel) — handled in handlers.ts:1052
│  │  ├─ {second.flag} {second.name} (buy:server:<id>) — handled in handlers.ts:1145 ↺
│  │  ├─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1738
│  │  └─ ❌ لغو / ❌ Cancel (buy:cancel) — handled in handlers.ts:1052
│  ├─ {KEEP_ROW}📦 سرویس‌های من / 📦 My services (menu:services) — handled in handlers.ts:1744
│  │  ├─ {first.status === "active" ? "🟢" : "🔴"} {first.isTrial ? "🆓 " : ""}{first.code} {first.flag} (service:view:<id>) — handled in handlers.ts:2586
│  │  │  ├─ {fa ? «🔐 دریافت کانفیگ» : «🔐 Get configuration»} (service:config:<serviceId>) — handled in handlers.ts:2586
│  │  │  │  ├─ {fa ? «📱 QR کد» : «📱 QR code»} (service:qr:<serviceId>) — handled in handlers.ts:2586
│  │  │  │  │  ├─ {fa ? «🔐 دریافت کانفیگ» : «🔐 Get configuration»} (service:config:<serviceId>) — handled in handlers.ts:2586 ↺
│  │  │  │  │  ├─ {fa ? «📊 مصرف سرویس» : «📊 Service usage»} (service:usage:<serviceId>) — handled in handlers.ts:2586
│  │  │  │  │  ├─ {canRenew ? «{(fa ? "🔄 تمدید سرویس" : "🔄 Renew service")}» : «{fa ? «↩️ بازگشت» : «↩️ Back»}»} (<servicerenewserviceId>» : «menu:services»})
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:services) — handled in handlers.ts:1744 ↺
│  │  │  │  │  ├─ {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(duration)} {language === "fa" ? "روز" : "days"} (renew:days:<duration>) — handled in handlers.ts:1485
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (renew:back) — handled in handlers.ts:1499
│  │  │  │  │  ├─ ❌ لغو / ❌ Cancel (renew:cancel) — handled in handlers.ts:1489
│  │  │  │  │  ├─ {t.bRenew} (service:renew:<id>) — handled in handlers.ts:2586
│  │  │  │  │  ├─ {t.bBuy} (menu:buy) — handled in handlers.ts:1741 ↺
│  │  │  │  │  ├─ {t.bBack} (service:view:<id>) — handled in handlers.ts:2586 ↺
│  │  │  │  │  ├─ {t.bHome} (menu:home) — handled in handlers.ts:1738
│  │  │  │  │  ├─ {t.bConfig} (service:config:<id>) — handled in handlers.ts:2586
│  │  │  │  │  ├─ {t.bRefresh} (service:refresh:<id>) — handled in handlers.ts:2586
│  │  │  │  │  ├─ {t.bQr} (service:qr:<id>) — handled in handlers.ts:2586
│  │  │  │  │  ├─ {t.bRetry} (service:refresh:<serviceId>) — handled in handlers.ts:2586
│  │  │  │  │  ├─ {t.bSupport} (menu:support) — handled in handlers.ts:1799 ↺
│  │  │  │  │  └─ {t.bBack} (service:view:<serviceId>) — handled in handlers.ts:2586
│  │  │  │  ├─ {fa ? «📊 مصرف سرویس» : «📊 Service usage»} (service:usage:<serviceId>) — handled in handlers.ts:2586
│  │  │  │  │  ├─ {fa ? «🔐 دریافت کانفیگ» : «🔐 Get configuration»} (service:config:<serviceId>) — handled in handlers.ts:2586 ↺
│  │  │  │  │  ├─ {fa ? «📱 QR کد» : «📱 QR code»} (service:qr:<serviceId>) — handled in handlers.ts:2586 ↺
│  │  │  │  │  ├─ {canRenew ? «{(fa ? "🔄 تمدید سرویس" : "🔄 Renew service")}» : «{fa ? «↩️ بازگشت» : «↩️ Back»}»} (<servicerenewserviceId>» : «menu:services»})
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:services) — handled in handlers.ts:1744 ↺
│  │  │  │  │  ├─ {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(duration)} {language === "fa" ? "روز" : "days"} (renew:days:<duration>) — handled in handlers.ts:1485
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (renew:back) — handled in handlers.ts:1499
│  │  │  │  │  ├─ ❌ لغو / ❌ Cancel (renew:cancel) — handled in handlers.ts:1489
│  │  │  │  │  ├─ {t.bRenew} (service:renew:<id>) — handled in handlers.ts:2586
│  │  │  │  │  ├─ {t.bBuy} (menu:buy) — handled in handlers.ts:1741 ↺
│  │  │  │  │  ├─ {t.bBack} (service:view:<id>) — handled in handlers.ts:2586 ↺
│  │  │  │  │  ├─ {t.bHome} (menu:home) — handled in handlers.ts:1738
│  │  │  │  │  ├─ {t.bConfig} (service:config:<id>) — handled in handlers.ts:2586
│  │  │  │  │  ├─ {t.bRefresh} (service:refresh:<id>) — handled in handlers.ts:2586
│  │  │  │  │  ├─ {t.bQr} (service:qr:<id>) — handled in handlers.ts:2586
│  │  │  │  │  ├─ {t.bRetry} (service:refresh:<serviceId>) — handled in handlers.ts:2586
│  │  │  │  │  ├─ {t.bSupport} (menu:support) — handled in handlers.ts:1799 ↺
│  │  │  │  │  └─ {t.bBack} (service:view:<serviceId>) — handled in handlers.ts:2586
│  │  │  │  ├─ {canRenew ? «{(fa ? "🔄 تمدید سرویس" : "🔄 Renew service")}» : «{fa ? «↩️ بازگشت» : «↩️ Back»}»} (<servicerenewserviceId>» : «menu:services»})
│  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:services) — handled in handlers.ts:1744 ↺
│  │  │  │  ├─ {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(duration)} {language === "fa" ? "روز" : "days"} (renew:days:<duration>) — handled in handlers.ts:1485
│  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (renew:back) — handled in handlers.ts:1499
│  │  │  │  ├─ ❌ لغو / ❌ Cancel (renew:cancel) — handled in handlers.ts:1489
│  │  │  │  ├─ {t.bRenew} (service:renew:<id>) — handled in handlers.ts:2586
│  │  │  │  │  ├─ {fa ? «🔐 دریافت کانفیگ» : «🔐 Get configuration»} (service:config:<serviceId>) — handled in handlers.ts:2586 ↺
│  │  │  │  │  ├─ {fa ? «📱 QR کد» : «📱 QR code»} (service:qr:<serviceId>) — handled in handlers.ts:2586 ↺
│  │  │  │  │  ├─ {fa ? «📊 مصرف سرویس» : «📊 Service usage»} (service:usage:<serviceId>) — handled in handlers.ts:2586 ↺
│  │  │  │  │  ├─ {canRenew ? «{(fa ? "🔄 تمدید سرویس" : "🔄 Renew service")}» : «{fa ? «↩️ بازگشت» : «↩️ Back»}»} (<servicerenewserviceId>» : «menu:services»})
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:services) — handled in handlers.ts:1744 ↺
│  │  │  │  │  ├─ {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(duration)} {language === "fa" ? "روز" : "days"} (renew:days:<duration>) — handled in handlers.ts:1485 ↺
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (renew:back) — handled in handlers.ts:1499
│  │  │  │  │  ├─ ❌ لغو / ❌ Cancel (renew:cancel) — handled in handlers.ts:1489
│  │  │  │  │  ├─ {t.bBuy} (menu:buy) — handled in handlers.ts:1741 ↺
│  │  │  │  │  ├─ {t.bBack} (service:view:<id>) — handled in handlers.ts:2586 ↺
│  │  │  │  │  ├─ {t.bHome} (menu:home) — handled in handlers.ts:1738
│  │  │  │  │  ├─ {t.bConfig} (service:config:<id>) — handled in handlers.ts:2586
│  │  │  │  │  ├─ {t.bRefresh} (service:refresh:<id>) — handled in handlers.ts:2586
│  │  │  │  │  ├─ {t.bQr} (service:qr:<id>) — handled in handlers.ts:2586
│  │  │  │  │  ├─ {t.bRetry} (service:refresh:<serviceId>) — handled in handlers.ts:2586
│  │  │  │  │  ├─ {t.bSupport} (menu:support) — handled in handlers.ts:1799 ↺
│  │  │  │  │  └─ {t.bBack} (service:view:<serviceId>) — handled in handlers.ts:2586
│  │  │  │  ├─ {t.bBuy} (menu:buy) — handled in handlers.ts:1741 ↺
│  │  │  │  ├─ {t.bBack} (service:view:<id>) — handled in handlers.ts:2586 ↺
│  │  │  │  ├─ {t.bHome} (menu:home) — handled in handlers.ts:1738
│  │  │  │  ├─ {t.bConfig} (service:config:<id>) — handled in handlers.ts:2586
│  │  │  │  │  ├─ {fa ? «🔐 دریافت کانفیگ» : «🔐 Get configuration»} (service:config:<serviceId>) — handled in handlers.ts:2586 ↺
│  │  │  │  │  ├─ {fa ? «📱 QR کد» : «📱 QR code»} (service:qr:<serviceId>) — handled in handlers.ts:2586 ↺
│  │  │  │  │  ├─ {fa ? «📊 مصرف سرویس» : «📊 Service usage»} (service:usage:<serviceId>) — handled in handlers.ts:2586 ↺
│  │  │  │  │  ├─ {canRenew ? «{(fa ? "🔄 تمدید سرویس" : "🔄 Renew service")}» : «{fa ? «↩️ بازگشت» : «↩️ Back»}»} (<servicerenewserviceId>» : «menu:services»})
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:services) — handled in handlers.ts:1744 ↺
│  │  │  │  │  ├─ {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(duration)} {language === "fa" ? "روز" : "days"} (renew:days:<duration>) — handled in handlers.ts:1485 ↺
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (renew:back) — handled in handlers.ts:1499
│  │  │  │  │  ├─ ❌ لغو / ❌ Cancel (renew:cancel) — handled in handlers.ts:1489
│  │  │  │  │  ├─ {t.bRenew} (service:renew:<id>) — handled in handlers.ts:2586 ↺
│  │  │  │  │  ├─ {t.bBuy} (menu:buy) — handled in handlers.ts:1741 ↺
│  │  │  │  │  ├─ {t.bBack} (service:view:<id>) — handled in handlers.ts:2586 ↺
│  │  │  │  │  ├─ {t.bHome} (menu:home) — handled in handlers.ts:1738
│  │  │  │  │  ├─ {t.bRefresh} (service:refresh:<id>) — handled in handlers.ts:2586
│  │  │  │  │  ├─ {t.bQr} (service:qr:<id>) — handled in handlers.ts:2586
│  │  │  │  │  ├─ {t.bRetry} (service:refresh:<serviceId>) — handled in handlers.ts:2586
│  │  │  │  │  ├─ {t.bSupport} (menu:support) — handled in handlers.ts:1799 ↺
│  │  │  │  │  └─ {t.bBack} (service:view:<serviceId>) — handled in handlers.ts:2586
│  │  │  │  ├─ {t.bRefresh} (service:refresh:<id>) — handled in handlers.ts:2586
│  │  │  │  │  ├─ {fa ? «🔐 دریافت کانفیگ» : «🔐 Get configuration»} (service:config:<serviceId>) — handled in handlers.ts:2586 ↺
│  │  │  │  │  ├─ {fa ? «📱 QR کد» : «📱 QR code»} (service:qr:<serviceId>) — handled in handlers.ts:2586 ↺
│  │  │  │  │  ├─ {fa ? «📊 مصرف سرویس» : «📊 Service usage»} (service:usage:<serviceId>) — handled in handlers.ts:2586 ↺
│  │  │  │  │  ├─ {canRenew ? «{(fa ? "🔄 تمدید سرویس" : "🔄 Renew service")}» : «{fa ? «↩️ بازگشت» : «↩️ Back»}»} (<servicerenewserviceId>» : «menu:services»})
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:services) — handled in handlers.ts:1744 ↺
│  │  │  │  │  ├─ {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(duration)} {language === "fa" ? "روز" : "days"} (renew:days:<duration>) — handled in handlers.ts:1485 ↺
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (renew:back) — handled in handlers.ts:1499
│  │  │  │  │  ├─ ❌ لغو / ❌ Cancel (renew:cancel) — handled in handlers.ts:1489
│  │  │  │  │  ├─ {t.bRenew} (service:renew:<id>) — handled in handlers.ts:2586 ↺
│  │  │  │  │  ├─ {t.bBuy} (menu:buy) — handled in handlers.ts:1741 ↺
│  │  │  │  │  ├─ {t.bBack} (service:view:<id>) — handled in handlers.ts:2586 ↺
│  │  │  │  │  ├─ {t.bHome} (menu:home) — handled in handlers.ts:1738
│  │  │  │  │  ├─ {t.bConfig} (service:config:<id>) — handled in handlers.ts:2586 ↺
│  │  │  │  │  ├─ {t.bQr} (service:qr:<id>) — handled in handlers.ts:2586
│  │  │  │  │  ├─ {t.bRetry} (service:refresh:<serviceId>) — handled in handlers.ts:2586
│  │  │  │  │  ├─ {t.bSupport} (menu:support) — handled in handlers.ts:1799 ↺
│  │  │  │  │  └─ {t.bBack} (service:view:<serviceId>) — handled in handlers.ts:2586
│  │  │  │  ├─ {t.bQr} (service:qr:<id>) — handled in handlers.ts:2586
│  │  │  │  │  ├─ {fa ? «🔐 دریافت کانفیگ» : «🔐 Get configuration»} (service:config:<serviceId>) — handled in handlers.ts:2586 ↺
│  │  │  │  │  ├─ {fa ? «📱 QR کد» : «📱 QR code»} (service:qr:<serviceId>) — handled in handlers.ts:2586 ↺
│  │  │  │  │  ├─ {fa ? «📊 مصرف سرویس» : «📊 Service usage»} (service:usage:<serviceId>) — handled in handlers.ts:2586 ↺
│  │  │  │  │  ├─ {canRenew ? «{(fa ? "🔄 تمدید سرویس" : "🔄 Renew service")}» : «{fa ? «↩️ بازگشت» : «↩️ Back»}»} (<servicerenewserviceId>» : «menu:services»})
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:services) — handled in handlers.ts:1744 ↺
│  │  │  │  │  ├─ {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(duration)} {language === "fa" ? "روز" : "days"} (renew:days:<duration>) — handled in handlers.ts:1485 ↺
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (renew:back) — handled in handlers.ts:1499
│  │  │  │  │  ├─ ❌ لغو / ❌ Cancel (renew:cancel) — handled in handlers.ts:1489
│  │  │  │  │  ├─ {t.bRenew} (service:renew:<id>) — handled in handlers.ts:2586 ↺
│  │  │  │  │  ├─ {t.bBuy} (menu:buy) — handled in handlers.ts:1741 ↺
│  │  │  │  │  ├─ {t.bBack} (service:view:<id>) — handled in handlers.ts:2586 ↺
│  │  │  │  │  ├─ {t.bHome} (menu:home) — handled in handlers.ts:1738
│  │  │  │  │  ├─ {t.bConfig} (service:config:<id>) — handled in handlers.ts:2586 ↺
│  │  │  │  │  ├─ {t.bRefresh} (service:refresh:<id>) — handled in handlers.ts:2586 ↺
│  │  │  │  │  ├─ {t.bRetry} (service:refresh:<serviceId>) — handled in handlers.ts:2586
│  │  │  │  │  ├─ {t.bSupport} (menu:support) — handled in handlers.ts:1799 ↺
│  │  │  │  │  └─ {t.bBack} (service:view:<serviceId>) — handled in handlers.ts:2586
│  │  │  │  ├─ {t.bRetry} (service:refresh:<serviceId>) — handled in handlers.ts:2586
│  │  │  │  │  ├─ {fa ? «🔐 دریافت کانفیگ» : «🔐 Get configuration»} (service:config:<serviceId>) — handled in handlers.ts:2586 ↺
│  │  │  │  │  ├─ {fa ? «📱 QR کد» : «📱 QR code»} (service:qr:<serviceId>) — handled in handlers.ts:2586 ↺
│  │  │  │  │  ├─ {fa ? «📊 مصرف سرویس» : «📊 Service usage»} (service:usage:<serviceId>) — handled in handlers.ts:2586 ↺
│  │  │  │  │  ├─ {canRenew ? «{(fa ? "🔄 تمدید سرویس" : "🔄 Renew service")}» : «{fa ? «↩️ بازگشت» : «↩️ Back»}»} (<servicerenewserviceId>» : «menu:services»})
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:services) — handled in handlers.ts:1744 ↺
│  │  │  │  │  ├─ {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(duration)} {language === "fa" ? "روز" : "days"} (renew:days:<duration>) — handled in handlers.ts:1485 ↺
│  │  │  │  │  ├─ ↩️ بازگشت / ↩️ Back (renew:back) — handled in handlers.ts:1499
│  │  │  │  │  ├─ ❌ لغو / ❌ Cancel (renew:cancel) — handled in handlers.ts:1489
│  │  │  │  │  ├─ {t.bRenew} (service:renew:<id>) — handled in handlers.ts:2586 ↺
│  │  │  │  │  ├─ {t.bBuy} (menu:buy) — handled in handlers.ts:1741 ↺
│  │  │  │  │  ├─ {t.bBack} (service:view:<id>) — handled in handlers.ts:2586 ↺
│  │  │  │  │  ├─ {t.bHome} (menu:home) — handled in handlers.ts:1738
│  │  │  │  │  ├─ {t.bConfig} (service:config:<id>) — handled in handlers.ts:2586 ↺
│  │  │  │  │  ├─ {t.bRefresh} (service:refresh:<id>) — handled in handlers.ts:2586 ↺
│  │  │  │  │  ├─ {t.bQr} (service:qr:<id>) — handled in handlers.ts:2586 ↺
│  │  │  │  │  ├─ {t.bSupport} (menu:support) — handled in handlers.ts:1799 ↺
│  │  │  │  │  └─ {t.bBack} (service:view:<serviceId>) — handled in handlers.ts:2586
│  │  │  │  ├─ {t.bSupport} (menu:support) — handled in handlers.ts:1799 ↺
│  │  │  │  └─ {t.bBack} (service:view:<serviceId>) — handled in handlers.ts:2586
│  │  │  ├─ {fa ? «📱 QR کد» : «📱 QR code»} (service:qr:<serviceId>) — handled in handlers.ts:2586 ↺
│  │  │  ├─ {fa ? «📊 مصرف سرویس» : «📊 Service usage»} (service:usage:<serviceId>) — handled in handlers.ts:2586 ↺
│  │  │  ├─ {canRenew ? «{(fa ? "🔄 تمدید سرویس" : "🔄 Renew service")}» : «{fa ? «↩️ بازگشت» : «↩️ Back»}»} (<servicerenewserviceId>» : «menu:services»})
│  │  │  ├─ ↩️ بازگشت / ↩️ Back (menu:services) — handled in handlers.ts:1744 ↺
│  │  │  ├─ {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(duration)} {language === "fa" ? "روز" : "days"} (renew:days:<duration>) — handled in handlers.ts:1485 ↺
│  │  │  ├─ ↩️ بازگشت / ↩️ Back (renew:back) — handled in handlers.ts:1499
│  │  │  ├─ ❌ لغو / ❌ Cancel (renew:cancel) — handled in handlers.ts:1489
│  │  │  ├─ {t.bRenew} (service:renew:<id>) — handled in handlers.ts:2586 ↺
│  │  │  ├─ {t.bBuy} (menu:buy) — handled in handlers.ts:1741 ↺
│  │  │  ├─ {t.bHome} (menu:home) — handled in handlers.ts:1738
│  │  │  ├─ {t.bConfig} (service:config:<id>) — handled in handlers.ts:2586 ↺
│  │  │  ├─ {t.bRefresh} (service:refresh:<id>) — handled in handlers.ts:2586 ↺
│  │  │  ├─ {t.bQr} (service:qr:<id>) — handled in handlers.ts:2586 ↺
│  │  │  ├─ {t.bRetry} (service:refresh:<serviceId>) — handled in handlers.ts:2586 ↺
│  │  │  ├─ {t.bSupport} (menu:support) — handled in handlers.ts:1799 ↺
│  │  │  └─ {t.bBack} (service:view:<serviceId>) — handled in handlers.ts:2586
│  │  ├─ {second.status === "active" ? "🟢" : "🔴"} {second.isTrial ? "🆓 " : ""}{second.code} {second.flag} (service:view:<id>) — handled in handlers.ts:2586 ↺
│  │  ├─ {KEEP_ROW}🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1741 ↺
│  │  ├─ 📱 راهنمای اتصال / 📲 Connection guide (menu:guide) — handled in handlers.ts:1793
│  │  │  ├─ {KEEP_ROW}📦 سرویس‌های من / 📦 My services (menu:services) — handled in handlers.ts:1744 ↺
│  │  │  ├─ {fa ? «📥 دانلود برنامه‌ها» : «📥 Download apps»} (menu:apps) — handled in handlers.ts:1796
│  │  │  │  └─ {language === "fa" ? «🔙 بازگشت» : «↩️ بازگشت / ↩️ Back»} (menu:guide) — handled in handlers.ts:1793 ↺
│  │  │  └─ {KEEP_ROW}💬 پشتیبانی / 💬 Support (menu:support) — handled in handlers.ts:1799 ↺
│  │  ├─ {KEEP_ROW}{(language === "fa" ? "🔙 منوی اصلی" : "🔙 Main menu")} (menu:home) — handled in handlers.ts:1738
│  │  ├─ 🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1741 ↺
│  │  └─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1738
│  └─ 🎁 دعوت دوستان / 🎁 Invite friends (menu:referrals) — handled in handlers.ts:1775
│     └─ {KEEP_ROW}🔙 منوی اصلی (menu:home) — handled in handlers.ts:1738
├─ 💬 پشتیبانی / 💬 Support (menu:support) — handled in handlers.ts:1799 ↺
├─ 🎁 دعوت دوستان / 🎁 Invite friends (menu:referrals) — handled in handlers.ts:1775 ↺
├─ 📱 راهنمای اتصال / 📲 Connection guide (menu:guide) — handled in handlers.ts:1793 ↺
├─ 💳 کیف پول / 💳 Wallet (menu:wallet) — handled in handlers.ts:1750
│  ├─ {KEEP_ROW}{(fa ? "➕ افزایش موجودی" : "➕ Add funds")} (wallet:add) — handled in card-payments.ts:554 ↺
│  ├─ {fa ? «📜 تاریخچه تراکنش‌ها» : «📜 Transaction history»} (wallet:transactions) — handled in handlers.ts:2483
│  ├─ {KEEP_ROW}🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1741 ↺
│  └─ {fa ? «🔙 منوی اصلی» : «🔙 Main menu»} (menu:home) — handled in handlers.ts:1738
├─ 🧪 تست رایگان / 🆓 Free trial (menu:menuTrial) — handled in handlers.ts:2464
│  ├─ 🇮🇷 فارسی (language:fa) — handled in handlers.ts:2392
│  ├─ 🇬🇧 English (language:en) — handled in handlers.ts:2393
│  ├─ ✅ قوانین را می‌پذیرم (terms:accept)
│  ├─ {KEEP_ROW}💬 پشتیبانی / 💬 Support (menu:support) — handled in handlers.ts:1799 ↺
│  ├─ {fa ? «🔙 منوی اصلی» : «🔙 Main menu»} (menu:home) — handled in handlers.ts:1738
│  ├─ {servers[i]!.flag} {servers[i]!.name} (buy:server:<id>) — handled in handlers.ts:1145 ↺
│  ├─ {second.flag} {second.name} (buy:server:<id>) — handled in handlers.ts:1145 ↺
│  ├─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1738
│  ├─ ❌ لغو / ❌ Cancel (buy:cancel) — handled in handlers.ts:1052
│  ├─ {first.status === "active" ? "🟢" : "🔴"} {first.isTrial ? "🆓 " : ""}{first.code} {first.flag} (service:view:<id>) — handled in handlers.ts:2586 ↺
│  ├─ {second.status === "active" ? "🟢" : "🔴"} {second.isTrial ? "🆓 " : ""}{second.code} {second.flag} (service:view:<id>) — handled in handlers.ts:2586 ↺
│  ├─ {KEEP_ROW}🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1741 ↺
│  ├─ 📱 راهنمای اتصال / 📲 Connection guide (menu:guide) — handled in handlers.ts:1793 ↺
│  ├─ {KEEP_ROW}{(language === "fa" ? "🔙 منوی اصلی" : "🔙 Main menu")} (menu:home) — handled in handlers.ts:1738
│  ├─ 🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1741 ↺
│  ├─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1738
│  ├─ ✅ تایید و دریافت / ✅ Confirm and claim (trial:confirm)
│  ├─ ❌ انصراف / ❌ Cancel (trial:cancel) — handled in admin.ts:6359
│  ├─ {KEEP_ROW}{(fa ? "➕ افزایش موجودی" : "➕ Add funds")} (wallet:add) — handled in card-payments.ts:554 ↺
│  ├─ {fa ? «📜 تاریخچه تراکنش‌ها» : «📜 Transaction history»} (wallet:transactions) — handled in handlers.ts:2483 ↺
│  ├─ {KEEP_ROW}{(fa ? "💳 افزایش موجودی" : "💳 Add funds")} (wallet:add) — handled in card-payments.ts:554 ↺
│  ├─ {KEEP_ROW}📦 سرویس‌های من / 📦 My services (menu:services) — handled in handlers.ts:1744 ↺
│  ├─ 🎁 دعوت دوستان / 🎁 Invite friends (menu:referrals) — handled in handlers.ts:1775 ↺
│  ├─ {KEEP_ROW}🔙 منوی اصلی (menu:home) — handled in handlers.ts:1738
│  ├─ {fa ? «📥 دانلود برنامه‌ها» : «📥 Download apps»} (menu:apps) — handled in handlers.ts:1796 ↺
│  ├─ {language === "fa" ? «🔙 بازگشت» : «↩️ بازگشت / ↩️ Back»} (menu:guide) — handled in handlers.ts:1793 ↺
│  ├─ {fa ? «🔌 مشکل اتصال» : «🔌 Connection»} (support:subject:connection) — handled in handlers.ts:2452 ↺
│  ├─ {fa ? «📦 مشکل سرویس» : «📦 Service»} (support:subject:service) — handled in handlers.ts:2452 ↺
│  ├─ {fa ? «💳 مشکل پرداخت» : «💳 Payment»} (support:subject:payment) — handled in handlers.ts:2452 ↺
│  ├─ {fa ? «🛒 مشکل خرید» : «🛒 Purchase»} (support:subject:purchase) — handled in handlers.ts:2452 ↺
│  ├─ {fa ? «❓ سایر موارد» : «❓ Other»} (support:subject:other) — handled in handlers.ts:2452 ↺
│  ├─ {(fa ? "📋 درخواست‌های من" : "📋 My requests")}{(activeTickets > 0 ? ` (${new Intl.NumberFormat(fa ? "fa-IR" : "en-US").format(activeTickets)})` : "")} (menu:tickets) — handled in handlers.ts:1824 ↺
│  ├─ {fa ? «↩️ بازگشت» : «↩️ Back»} (menu:home) — handled in handlers.ts:1738
│  ├─ {fa ? «🏠 منوی اصلی» : «🏠 Main menu»} (menu:home) — handled in handlers.ts:1738
│  ├─ {supportStatus(ticket.status, language)[0]} {supportType(ticket.subject, language).slice(0, 40)} · {relativeTime(ticket.createdAt, language)} (ticket:view:<id>) — handled in handlers.ts:2457 ↺
│  ├─ {L(language, "💬 ثبت درخواست", "💬 Submit a request")} (menu:support) — handled in handlers.ts:1799 ↺
│  ├─ {L(language, "◀️ قبلی", "◀️ Previous")} (ticket:list:<1>) — handled in handlers.ts:2457 ↺
│  ├─ {L(language, "بعدی ▶️", "Next ▶️")} (ticket:list:<1>) — handled in handlers.ts:2457 ↺
│  ├─ {L(language, "🏠 منوی اصلی", "🏠 Main menu")} (menu:home) — handled in handlers.ts:1738
│  ├─ {fa ? «🌐 تغییر زبان» : «🌐 Change language»} (settings:language) — handled in handlers.ts:2516
│  │  ├─ 🇮🇷 فارسی (language:fa) — handled in handlers.ts:2392 ↺
│  │  ├─ 🇬🇧 English (language:en) — handled in handlers.ts:2393 ↺
│  │  └─ ↩️ بازگشت / ↩️ Back (menu:settings) — handled in handlers.ts:1833
│  ├─ {fa ? «🔔 اعلان سرویس» : «🔔 Service alerts»} (settings:toggle:service) — handled in handlers.ts:2521
│  │  ├─ {fa ? «🌐 تغییر زبان» : «🌐 Change language»} (settings:language) — handled in handlers.ts:2516 ↺
│  │  ├─ {fa ? «💳 اعلان پرداخت» : «💳 Payment alerts»} (settings:toggle:payment) — handled in handlers.ts:2521
│  │  │  ├─ {fa ? «🌐 تغییر زبان» : «🌐 Change language»} (settings:language) — handled in handlers.ts:2516 ↺
│  │  │  ├─ {fa ? «🔔 اعلان سرویس» : «🔔 Service alerts»} (settings:toggle:service) — handled in handlers.ts:2521 ↺
│  │  │  ├─ {fa ? «📅 اعلان انقضا» : «📅 Expiry alerts»} (settings:toggle:expiry) — handled in handlers.ts:2521
│  │  │  │  ├─ {fa ? «🌐 تغییر زبان» : «🌐 Change language»} (settings:language) — handled in handlers.ts:2516 ↺
│  │  │  │  ├─ {fa ? «🔔 اعلان سرویس» : «🔔 Service alerts»} (settings:toggle:service) — handled in handlers.ts:2521 ↺
│  │  │  │  ├─ {fa ? «💳 اعلان پرداخت» : «💳 Payment alerts»} (settings:toggle:payment) — handled in handlers.ts:2521 ↺
│  │  │  │  └─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1738
│  │  │  └─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1738
│  │  ├─ {fa ? «📅 اعلان انقضا» : «📅 Expiry alerts»} (settings:toggle:expiry) — handled in handlers.ts:2521 ↺
│  │  └─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1738
│  ├─ {fa ? «💳 اعلان پرداخت» : «💳 Payment alerts»} (settings:toggle:payment) — handled in handlers.ts:2521 ↺
│  └─ {fa ? «📅 اعلان انقضا» : «📅 Expiry alerts»} (settings:toggle:expiry) — handled in handlers.ts:2521 ↺
├─ 📦 سرویس‌های من / 📦 My services (menu:services) — handled in handlers.ts:1744 ↺
└─ 🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1741 ↺
```

## 2. Navigation Tree — Admin Side

Admin entry: `/admin` command or the admin button (only for IDs in `adminTelegramIds()`, including 8461877328). Root keyboard = `adminMenuKeyboard()` in admin.ts. The admin router `route()` switches on the second callback segment (`admin:<a>:<b>:<c>`), so every `admin:<a>:…` button is handled by that `case`.

```
⚙️ Admin Panel (adminMenuKeyboard)
├─ 🔍 جست‌وجو (admin:search) — handled in admin.ts:6344
│  ├─ 👥 کاربر (admin:usearch) — handled in admin.ts:6386
│  ├─ 📦 سرویس / سفارش (admin:ssearch) — handled in admin.ts:6647
│  └─ ↩️ بازگشت (admin:home) — handled in admin.ts:6341
├─ 👤 کاربران (admin:users) — handled in admin.ts:6383
│  ├─ 🔎 جستجوی کاربر (admin:usearch) — handled in admin.ts:6386 ↺
│  ├─ 🟢 کاربران فعال (admin:ul:active:0) — handled in admin.ts:6389
│  │  ├─ {userItemLabel(`${u.firstName}${u.lastName ? " " + u.lastName : ""}`)} (admin:u:<id>) — handled in admin.ts:6392
│  │  │  ├─ 📦 سرویس‌ها (admin:us:<id>:0) — handled in admin.ts:6398
│  │  │  │  ├─ {serviceItemLabel(s.publicId)} (admin:s:<id>) — handled in admin.ts:6654
│  │  │  │  └─ ↩️ بازگشت (admin:u:<id>) — handled in admin.ts:6392 ↺
│  │  │  ├─ 👛 کیف پول (admin:uw:<id>) — handled in admin.ts:6401
│  │  │  │  ├─ ➕ افزایش موجودی (admin:wadd:<id>:+) — handled in admin.ts:6552
│  │  │  │  ├─ ➖ کاهش موجودی (admin:wadd:<id>:-) — handled in admin.ts:6552
│  │  │  │  ├─ 🧾 تاریخچه (admin:ut:<id>:0) — handled in admin.ts:6404
│  │  │  │  └─ ↩️ بازگشت (admin:u:<id>) — handled in admin.ts:6392 ↺
│  │  │  ├─ 🧾 تراکنش‌ها (admin:ut:<id>:0) — handled in admin.ts:6404
│  │  │  │  ├─ 👤 پروفایل کاربر (admin:u:<profileOf>) — handled in admin.ts:6392
│  │  │  │  └─ {txRowLabel(t)} (admin:tx:<id>) — handled in admin.ts:7380
│  │  │  ├─ 🎁 دعوت‌ها (admin:ur:<id>:0) — handled in admin.ts:6418
│  │  │  │  ├─ {userItemLabel(nm.get(x.referred_user_id) ?? "#" + x.referred_user_id)} (admin:u:<referred_user_id>) — handled in admin.ts:6392
│  │  │  │  └─ ↩️ بازگشت (admin:u:<id>) — handled in admin.ts:6392 ↺
│  │  │  ├─ ⚙️ عملیات کاربر (admin:ua:<id>) — handled in admin.ts:6395
│  │  │  │  ├─ ✏️ ویرایش زبان (admin:ulang:<id>) — handled in admin.ts:6421
│  │  │  │  ├─ ✉️ ارسال پیام (admin:um:<id>) — handled in admin.ts:6442
│  │  │  │  ├─ 🔓 رفع مسدودی (admin:uub:<id>) — handled in admin.ts:6457
│  │  │  │  ├─ 🚫 مسدود کردن (admin:ub:<id>) — handled in admin.ts:6456
│  │  │  │  └─ ↩️ بازگشت (admin:u:<id>) — handled in admin.ts:6392 ↺
│  │  │  └─ ↩️ بازگشت (admin:users) — handled in admin.ts:6383 ↺
│  │  └─ ↩️ بازگشت (admin:users) — handled in admin.ts:6383 ↺
│  ├─ ⚪ کاربران مسدود (admin:ul:blocked:0) — handled in admin.ts:6389
│  │  ├─ {userItemLabel(`${u.firstName}${u.lastName ? " " + u.lastName : ""}`)} (admin:u:<id>) — handled in admin.ts:6392 ↺
│  │  └─ ↩️ بازگشت (admin:users) — handled in admin.ts:6383 ↺
│  ├─ 🆕 کاربران جدید (admin:ul:new:0) — handled in admin.ts:6389
│  │  ├─ {userItemLabel(`${u.firstName}${u.lastName ? " " + u.lastName : ""}`)} (admin:u:<id>) — handled in admin.ts:6392 ↺
│  │  └─ ↩️ بازگشت (admin:users) — handled in admin.ts:6383 ↺
│  └─ ↩️ بازگشت (admin:home) — handled in admin.ts:6341
├─ 📦 سرویس‌ها (admin:svcs) — handled in admin.ts:6644
│  ├─ 🔎 جستجوی سرویس (admin:ssearch) — handled in admin.ts:6647 ↺
│  ├─ 🟢 فعال (admin:sl:active:0) — handled in admin.ts:6650
│  │  └─ {serviceItemLabel(s.publicId)} (admin:s:<id>) — handled in admin.ts:6654
│  │     ├─ 👤 اطلاعات کاربر (admin:su:<id>) — handled in admin.ts:6657
│  │     │  ├─ 📦 سرویس‌ها (admin:us:<id>:0) — handled in admin.ts:6398 ↺
│  │     │  ├─ 👛 کیف پول (admin:uw:<id>) — handled in admin.ts:6401 ↺
│  │     │  ├─ 🧾 تراکنش‌ها (admin:ut:<id>:0) — handled in admin.ts:6404 ↺
│  │     │  ├─ 🎁 دعوت‌ها (admin:ur:<id>:0) — handled in admin.ts:6418 ↺
│  │     │  ├─ ⚙️ عملیات کاربر (admin:ua:<id>) — handled in admin.ts:6395 ↺
│  │     │  └─ ↩️ بازگشت (admin:users) — handled in admin.ts:6383 ↺
│  │     ├─ 📶 مصرف (admin:susage:<id>) — handled in admin.ts:6672
│  │     │  ├─ 🩺 سلامت سرور (admin:xtest:<serverId>) — handled in admin.ts:7087
│  │     │  ├─ 🔄 تلاش مجدد (admin:<a>:<b>) — handled in admin-permissions.ts:120
│  │     │  ├─ ↩️ بازگشت (admin:s:<b>) — handled in admin.ts:6654
│  │     │  └─ {a === "ssync" ? «🔄 بروزرسانی» : «🔄 بروزرسانی»} (admin:<a>:<b>) — handled in admin-permissions.ts:120
│  │     ├─ 🔗 وضعیت 3X-UI (admin:s3x:<id>) — handled in admin.ts:6674
│  │     │  ├─ 🩺 سلامت سرور (admin:xtest:<serverId>) — handled in admin.ts:7087
│  │     │  ├─ 🔄 تلاش مجدد (admin:<a>:<b>) — handled in admin-permissions.ts:120
│  │     │  ├─ ↩️ بازگشت (admin:s:<b>) — handled in admin.ts:6654
│  │     │  └─ {a === "ssync" ? «🔄 بروزرسانی» : «🔄 بروزرسانی»} (admin:<a>:<b>) — handled in admin-permissions.ts:120
│  │     ├─ 🔄 همگام‌سازی (admin:ssync:<id>) — handled in admin.ts:6673
│  │     │  ├─ 🩺 سلامت سرور (admin:xtest:<serverId>) — handled in admin.ts:7087
│  │     │  ├─ 🔄 تلاش مجدد (admin:<a>:<b>) — handled in admin-permissions.ts:120
│  │     │  ├─ ↩️ بازگشت (admin:s:<b>) — handled in admin.ts:6654
│  │     │  └─ {a === "ssync" ? «🔄 بروزرسانی» : «🔄 بروزرسانی»} (admin:<a>:<b>) — handled in admin-permissions.ts:120
│  │     ├─ 🔗 ارسال دوباره لینک اشتراک (admin:sresend:<id>) — handled in admin.ts:7216
│  │     │  ├─ {KEEP_ROW}↩️ بازگشت (admin:s:<id>) — handled in admin.ts:6654 ↺
│  │     │  ├─ {KEEP_ROW}⏸ توقف سرویس (admin:sstop:<id>) — handled in admin.ts:6852
│  │     │  ├─ ♻️ تمدید سرویس (admin:sren:<id>) — handled in admin.ts:6741
│  │     │  ├─ {KEEP_ROW}🗑 حذف سرویس (admin:sdel:<id>) — handled in admin.ts:6853
│  │     │  └─ ↩️ بازگشت (admin:s:<id>) — handled in admin.ts:6654 ↺
│  │     ├─ ⚙️ عملیات سرویس (admin:sact:<id>) — handled in admin.ts:6664
│  │     │  ├─ {KEEP_ROW}↩️ بازگشت (admin:s:<id>) — handled in admin.ts:6654 ↺
│  │     │  ├─ {KEEP_ROW}⏸ توقف سرویس (admin:sstop:<id>) — handled in admin.ts:6852
│  │     │  ├─ ♻️ تمدید سرویس (admin:sren:<id>) — handled in admin.ts:6741
│  │     │  ├─ {KEEP_ROW}🗑 حذف سرویس (admin:sdel:<id>) — handled in admin.ts:6853
│  │     │  └─ ↩️ بازگشت (admin:s:<id>) — handled in admin.ts:6654 ↺
│  │     └─ ↩️ بازگشت (admin:svcs) — handled in admin.ts:6644 ↺
│  ├─ ⌛ منقضی (admin:sl:expired:0) — handled in admin.ts:6650
│  │  └─ {serviceItemLabel(s.publicId)} (admin:s:<id>) — handled in admin.ts:6654 ↺
│  ├─ 🟡 در حال پردازش (admin:sl:provisioning:0) — handled in admin.ts:6650
│  │  └─ {serviceItemLabel(s.publicId)} (admin:s:<id>) — handled in admin.ts:6654 ↺
│  └─ ↩️ بازگشت (admin:home) — handled in admin.ts:6341
├─ 🛒 سفارش‌ها (admin:ord) — handled in admin.ts:7387
│  ├─ 📋 همه سفارش‌ها (admin:ol:all:0) — handled in admin.ts:7390
│  │  ├─ {orderItemLabel(s.publicId, s.status)} (admin:o:<id>) — handled in admin.ts:7393
│  │  │  ├─ 📦 جزئیات سرویس (admin:s:<id>) — handled in admin.ts:6654 ↺
│  │  │  ├─ ↩️ لغو و بازگشت وجه (admin:ocan:<id>) — handled in admin.ts:7396
│  │  │  └─ ↩️ بازگشت (admin:ord) — handled in admin.ts:7387 ↺
│  │  └─ ↩️ بازگشت (admin:ord) — handled in admin.ts:7387 ↺
│  ├─ 💵 پرداخت‌شده (admin:ol:paid:0) — handled in admin.ts:7390
│  │  ├─ {orderItemLabel(s.publicId, s.status)} (admin:o:<id>) — handled in admin.ts:7393 ↺
│  │  └─ ↩️ بازگشت (admin:ord) — handled in admin.ts:7387 ↺
│  ├─ 🟡 در حال پردازش (admin:ol:provisioning:0) — handled in admin.ts:7390
│  │  ├─ {orderItemLabel(s.publicId, s.status)} (admin:o:<id>) — handled in admin.ts:7393 ↺
│  │  └─ ↩️ بازگشت (admin:ord) — handled in admin.ts:7387 ↺
│  ├─ 🔴 ناموفق (admin:ol:failed:0) — handled in admin.ts:7390
│  │  ├─ {orderItemLabel(s.publicId, s.status)} (admin:o:<id>) — handled in admin.ts:7393 ↺
│  │  └─ ↩️ بازگشت (admin:ord) — handled in admin.ts:7387 ↺
│  └─ ↩️ بازگشت (admin:home) — handled in admin.ts:6341
├─ 💰 مالی (admin:fin) — handled in admin.ts:7315
│  ├─ {KEEP_ROW}💳 پرداخت‌ها (admin:fpay:0) — handled in admin.ts:7373
│  │  ├─ {KEEP_ROW}🟡 در انتظار (admin:fpay:pending:0) — handled in admin.ts:7373
│  │  │  ├─ ✅ تأییدشده (admin:fpay:approved:0) — handled in admin.ts:7373
│  │  │  │  ├─ {KEEP_ROW}🟡 در انتظار (admin:fpay:pending:0) — handled in admin.ts:7373 ↺
│  │  │  │  ├─ {KEEP_ROW}🔴 ردشده (admin:fpay:rejected:0) — handled in admin.ts:7373
│  │  │  │  ├─ همه (admin:fpay:0) — handled in admin.ts:7373 ↺
│  │  │  │  ├─ {KEEP_ROW}{paymentListLabel(p.status, p.public_id)} (admin:pay:<id>) — handled in admin-permissions.ts:120
│  │  │  │  └─ ↩️ بازگشت (admin:fin) — handled in admin.ts:7315 ↺
│  │  │  ├─ {KEEP_ROW}🔴 ردشده (admin:fpay:rejected:0) — handled in admin.ts:7373
│  │  │  │  ├─ {KEEP_ROW}🟡 در انتظار (admin:fpay:pending:0) — handled in admin.ts:7373 ↺
│  │  │  │  ├─ ✅ تأییدشده (admin:fpay:approved:0) — handled in admin.ts:7373 ↺
│  │  │  │  ├─ همه (admin:fpay:0) — handled in admin.ts:7373 ↺
│  │  │  │  ├─ {KEEP_ROW}{paymentListLabel(p.status, p.public_id)} (admin:pay:<id>) — handled in admin-permissions.ts:120
│  │  │  │  └─ ↩️ بازگشت (admin:fin) — handled in admin.ts:7315 ↺
│  │  │  ├─ همه (admin:fpay:0) — handled in admin.ts:7373 ↺
│  │  │  ├─ {KEEP_ROW}{paymentListLabel(p.status, p.public_id)} (admin:pay:<id>) — handled in admin-permissions.ts:120
│  │  │  └─ ↩️ بازگشت (admin:fin) — handled in admin.ts:7315 ↺
│  │  ├─ ✅ تأییدشده (admin:fpay:approved:0) — handled in admin.ts:7373 ↺
│  │  ├─ {KEEP_ROW}🔴 ردشده (admin:fpay:rejected:0) — handled in admin.ts:7373 ↺
│  │  ├─ {KEEP_ROW}{paymentListLabel(p.status, p.public_id)} (admin:pay:<id>) — handled in admin-permissions.ts:120 ↺
│  │  └─ ↩️ بازگشت (admin:fin) — handled in admin.ts:7315 ↺
│  ├─ 🧾 تراکنش‌ها (admin:ftx:0) — handled in admin.ts:7360
│  │  ├─ 👤 پروفایل کاربر (admin:u:<profileOf>) — handled in admin.ts:6392
│  │  │  ├─ 📦 سرویس‌ها (admin:us:<id>:0) — handled in admin.ts:6398 ↺
│  │  │  ├─ 👛 کیف پول (admin:uw:<id>) — handled in admin.ts:6401 ↺
│  │  │  ├─ 🧾 تراکنش‌ها (admin:ut:<id>:0) — handled in admin.ts:6404 ↺
│  │  │  ├─ 🎁 دعوت‌ها (admin:ur:<id>:0) — handled in admin.ts:6418 ↺
│  │  │  ├─ ⚙️ عملیات کاربر (admin:ua:<id>) — handled in admin.ts:6395 ↺
│  │  │  └─ ↩️ بازگشت (admin:users) — handled in admin.ts:6383 ↺
│  │  └─ {txRowLabel(t)} (admin:tx:<id>) — handled in admin.ts:7380
│  │     ├─ 👤 اطلاعات کاربر (admin:u:<userId>) — handled in admin.ts:6392
│  │     │  ├─ 📦 سرویس‌ها (admin:us:<id>:0) — handled in admin.ts:6398 ↺
│  │     │  ├─ 👛 کیف پول (admin:uw:<id>) — handled in admin.ts:6401 ↺
│  │     │  ├─ 🧾 تراکنش‌ها (admin:ut:<id>:0) — handled in admin.ts:6404 ↺
│  │     │  ├─ 🎁 دعوت‌ها (admin:ur:<id>:0) — handled in admin.ts:6418 ↺
│  │     │  ├─ ⚙️ عملیات کاربر (admin:ua:<id>) — handled in admin.ts:6395 ↺
│  │     │  └─ ↩️ بازگشت (admin:users) — handled in admin.ts:6383 ↺
│  │     └─ ↩️ بازگشت (admin:ftx:0) — handled in admin.ts:7360 ↺
│  ├─ {KEEP_ROW}👛 کیف پول (admin:fw) — handled in admin.ts:7377
│  │  └─ ↩️ بازگشت (admin:fin) — handled in admin.ts:7315 ↺
│  ├─ ↩️ بازگشت وجه (admin:fref:0) — handled in admin.ts:7370
│  ├─ {KEEP_ROW}📈 گزارش مالی (admin:rep) — handled in admin-permissions.ts:120
│  └─ ⚙️ تنظیمات کارت (admin:paycfg) — handled in admin-permissions.ts:120
├─ 🖥 سرورها (admin:srvs) — handled in admin.ts:6940
│  ├─ 🖥️ لیست سرورها (admin:srvl) — handled in admin.ts:6943
│  │  ├─ {s.enabled ? srvState(s)[0] : "⚪"} {s.flag} {s.name} (admin:srv:<id>) — handled in admin.ts:6946
│  │  │  ├─ 👥 کاربران (admin:srvu:<id>) — handled in admin.ts:7024
│  │  │  │  ├─ {userItemLabel(nm.get(id) ?? "#" + id)} (admin:u:<id>) — handled in admin.ts:6392 ↺
│  │  │  │  └─ ↩️ بازگشت (admin:srv:<b>) — handled in admin.ts:6946
│  │  │  ├─ 📦 سرویس‌ها (admin:srvsv:<id>:0) — handled in admin.ts:7052
│  │  │  │  └─ {serviceItemLabel(s.publicId)} (admin:s:<id>) — handled in admin.ts:6654 ↺
│  │  │  ├─ 🖥 پنل 3X-UI (admin:x:<id>) — handled in admin.ts:7056
│  │  │  │  ├─ 📡 Inbounds (admin:xi:<b>) — handled in admin.ts:7082
│  │  │  │  ├─ 👤 Clients (admin:xc:<b>) — handled in admin.ts:7083
│  │  │  │  ├─ 📶 Traffic (admin:xt:<b>) — handled in admin.ts:7084
│  │  │  │  ├─ 🧪 تست اتصال (admin:xtest:<b>) — handled in admin.ts:7087
│  │  │  │  └─ ↩️ بازگشت (admin:srv:<b>) — handled in admin.ts:6946
│  │  │  ├─ 🩺 سلامت (admin:xtest:<id>) — handled in admin.ts:7087
│  │  │  │  ├─ 🔄 همگام‌سازی (admin:xtest:<b>) — handled in admin.ts:7087
│  │  │  │  ├─ ↩️ بازگشت (admin:srv:<b>) — handled in admin.ts:6946
│  │  │  │  └─ 🔄 تلاش مجدد (admin:xtest:<b>) — handled in admin.ts:7087
│  │  │  ├─ ⚙️ تنظیمات سرور (admin:srva:<id>) — handled in admin.ts:7118
│  │  │  │  ├─ {s.enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} (admin:srvtg:<id>) — handled in admin.ts:7121
│  │  │  │  ├─ {KEEP_ROW}↩️ بازگشت (admin:srv:<id>) — handled in admin.ts:6946 ↺
│  │  │  │  └─ 🗑 حذف سرور (admin:srvdel:<id>) — handled in admin.ts:7273
│  │  │  └─ ↩️ بازگشت (admin:srvl) — handled in admin.ts:6943 ↺
│  │  └─ ↩️ بازگشت (admin:srvs) — handled in admin.ts:6940 ↺
│  ├─ ➕ افزودن سرور (admin:srvadd) — handled in admin-permissions.ts:120
│  ├─ 🩺 سلامت سرورها (admin:srvh) — handled in admin.ts:6949
│  │  └─ ↩️ بازگشت (admin:srvs) — handled in admin.ts:6940 ↺
│  ├─ 🔄 همگام‌سازی (admin:srvsync) — handled in admin.ts:6974
│  │  └─ ↩️ بازگشت (admin:srvs) — handled in admin.ts:6940 ↺
│  └─ ↩️ بازگشت (admin:home) — handled in admin.ts:6341
├─ 💬 پشتیبانی (admin:spc) — handled in admin-permissions.ts:120
├─ 🎯 تشویقی (admin:growth) — handled in admin.ts:7687
│  ├─ 🎟 تخفیف‌ها (admin:dc) — handled in admin-permissions.ts:120
│  ├─ 🧪 تست رایگان (admin:tr) — handled in admin.ts:7700
│  ├─ 🎁 دعوت دوستان (admin:ref) — handled in admin.ts:7990
│  │  ├─ 👤 دعوت‌کنندگان (admin:refl) — handled in admin.ts:8036
│  │  │  ├─ 👤 {esc(nm.get(id) ?? "#" + id)}: {fa(cnt)} دعوت (admin:u:<id>) — handled in admin.ts:6392 ↺
│  │  │  └─ ↩️ بازگشت (admin:ref) — handled in admin.ts:7990 ↺
│  │  ├─ 💵 پاداش‌ها (admin:refrw:0) — handled in admin.ts:8067
│  │  │  ├─ ✅ {first(r.referrer_user_id)} ← {first(r.referred_user_id)} · {fa(Number(r.reward_amount_toman ?? 0))} (admin:ref) — handled in admin.ts:7990 ↺
│  │  │  └─ ↩️ بازگشت (admin:ref) — handled in admin.ts:7990 ↺
│  │  ├─ ⚙️ تنظیمات پاداش (admin:refset) — handled in admin.ts:7993
│  │  │  ├─ ✏️ تغییر مبلغ پاداش (admin:refsetamt) — handled in admin.ts:8030
│  │  │  ├─ {st.enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} (admin:refsettgl) — handled in admin.ts:7996
│  │  │  │  ├─ ✏️ تغییر مبلغ پاداش (admin:refsetamt) — handled in admin.ts:8030 ↺
│  │  │  │  ├─ ↩️ بازگشت (admin:ref) — handled in admin.ts:7990 ↺
│  │  │  │  └─ ⚪ تأیید غیرفعال‌سازی (admin:refsettgloff) — handled in admin.ts:8023
│  │  │  └─ ↩️ بازگشت (admin:ref) — handled in admin.ts:7990 ↺
│  │  └─ ↩️ بازگشت (admin:growth) — handled in admin.ts:7687 ↺
│  └─ ↩️ بازگشت (admin:home) — handled in admin.ts:6341
├─ 📣 اطلاع‌رسانی (admin:comms) — handled in admin.ts:7690
│  ├─ 🎉 پیام تشکر (admin:ty) — handled in admin.ts:7696
│  │  ├─ 🖼️ تغییر تصویر (admin:tyimg) — handled in admin.ts:7772
│  │  │  ├─ 🗑️ حذف تصویر (admin:tyimgdel) — handled in admin.ts:7788
│  │  │  │  ├─ 🖼️ تغییر تصویر (admin:tyimg) — handled in admin.ts:7772 ↺
│  │  │  │  ├─ 📝 ویرایش متن (admin:tytxt) — handled in admin.ts:7796
│  │  │  │  ├─ 👁️ پیش‌نمایش (admin:typrev) — handled in admin.ts:7809
│  │  │  │  ├─ ⚪ غیرفعال کردن (admin:tytg) — handled in admin.ts:7823
│  │  │  │  ├─ 🟢 فعال کردن (admin:tytg) — handled in admin.ts:7823
│  │  │  │  └─ ↩️ بازگشت (admin:comms) — handled in admin.ts:7690 ↺
│  │  │  └─ ↩️ بازگشت (admin:ty) — handled in admin.ts:7696 ↺
│  │  ├─ 📝 ویرایش متن (admin:tytxt) — handled in admin.ts:7796
│  │  ├─ 👁️ پیش‌نمایش (admin:typrev) — handled in admin.ts:7809
│  │  │  ├─ ↩️ بازگشت (admin:ty) — handled in admin.ts:7696 ↺
│  │  │  ├─ 🎁 دعوت دوستان (menu:referrals) — handled in handlers.ts:1775
│  │  │  │  └─ {KEEP_ROW}🔙 منوی اصلی (menu:home) — handled in handlers.ts:1738
│  │  │  ├─ 💬 پشتیبانی (menu:support) — handled in handlers.ts:1799
│  │  │  │  ├─ {fa ? «🔌 مشکل اتصال» : «🔌 Connection»} (support:subject:connection) — handled in handlers.ts:2452
│  │  │  │  ├─ {fa ? «📦 مشکل سرویس» : «📦 Service»} (support:subject:service) — handled in handlers.ts:2452
│  │  │  │  ├─ {fa ? «💳 مشکل پرداخت» : «💳 Payment»} (support:subject:payment) — handled in handlers.ts:2452
│  │  │  │  ├─ {fa ? «🛒 مشکل خرید» : «🛒 Purchase»} (support:subject:purchase) — handled in handlers.ts:2452
│  │  │  │  ├─ {fa ? «❓ سایر موارد» : «❓ Other»} (support:subject:other) — handled in handlers.ts:2452
│  │  │  │  ├─ {(fa ? "📋 درخواست‌های من" : "📋 My requests")}{(activeTickets > 0 ? ` (${new Intl.NumberFormat(fa ? "fa-IR" : "en-US").format(activeTickets)})` : "")} (menu:tickets) — handled in handlers.ts:1824
│  │  │  │  ├─ {fa ? «↩️ بازگشت» : «↩️ Back»} (menu:home) — handled in handlers.ts:1738
│  │  │  │  └─ {fa ? «🏠 منوی اصلی» : «🏠 Main menu»} (menu:home) — handled in handlers.ts:1738
│  │  │  ├─ 📦 سرویس من (menu:services) — handled in handlers.ts:1744
│  │  │  │  ├─ {first.status === "active" ? "🟢" : "🔴"} {first.isTrial ? "🆓 " : ""}{first.code} {first.flag} (service:view:<id>) — handled in handlers.ts:2586
│  │  │  │  ├─ {second.status === "active" ? "🟢" : "🔴"} {second.isTrial ? "🆓 " : ""}{second.code} {second.flag} (service:view:<id>) — handled in handlers.ts:2586
│  │  │  │  ├─ {KEEP_ROW}🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1741
│  │  │  │  ├─ 📱 راهنمای اتصال / 📲 Connection guide (menu:guide) — handled in handlers.ts:1793
│  │  │  │  ├─ {KEEP_ROW}{(language === "fa" ? "🔙 منوی اصلی" : "🔙 Main menu")} (menu:home) — handled in handlers.ts:1738
│  │  │  │  ├─ 🛒 خرید سرویس / 🛍️ Buy service (menu:buy) — handled in handlers.ts:1741
│  │  │  │  └─ ↩️ بازگشت / ↩️ Back (menu:home) — handled in handlers.ts:1738
│  │  │  ├─ 🖼️ تغییر تصویر (admin:tyimg) — handled in admin.ts:7772 ↺
│  │  │  ├─ 📝 ویرایش متن (admin:tytxt) — handled in admin.ts:7796 ↺
│  │  │  ├─ ⚪ غیرفعال کردن (admin:tytg) — handled in admin.ts:7823
│  │  │  │  ├─ ⚪ تأیید غیرفعال‌سازی (admin:tytgoff) — handled in admin.ts:7845
│  │  │  │  ├─ 🖼️ تغییر تصویر (admin:tyimg) — handled in admin.ts:7772 ↺
│  │  │  │  ├─ 📝 ویرایش متن (admin:tytxt) — handled in admin.ts:7796 ↺
│  │  │  │  ├─ 👁️ پیش‌نمایش (admin:typrev) — handled in admin.ts:7809 ↺
│  │  │  │  └─ ↩️ بازگشت (admin:comms) — handled in admin.ts:7690 ↺
│  │  │  ├─ 🟢 فعال کردن (admin:tytg) — handled in admin.ts:7823 ↺
│  │  │  └─ ↩️ بازگشت (admin:comms) — handled in admin.ts:7690 ↺
│  │  ├─ ⚪ غیرفعال کردن (admin:tytg) — handled in admin.ts:7823 ↺
│  │  ├─ 🟢 فعال کردن (admin:tytg) — handled in admin.ts:7823 ↺
│  │  └─ ↩️ بازگشت (admin:comms) — handled in admin.ts:7690 ↺
│  ├─ 📢 اعلان همگانی (admin:bc) — handled in admin.ts:7693
│  │  ├─ 📢 ارسال اعلان (admin:bcnew) — handled in admin.ts:7851
│  │  │  ├─ 👤 همه کاربران (admin:bca:all) — handled in admin.ts:7877
│  │  │  ├─ 📦 دارای سرویس (admin:bca:svc) — handled in admin.ts:7877
│  │  │  └─ ⚪ بدون سرویس (admin:bca:nosvc) — handled in admin.ts:7877
│  │  ├─ 📊 گزارش ارسال (admin:bcrep) — handled in admin.ts:7961
│  │  │  └─ ↩️ بازگشت (admin:bc) — handled in admin.ts:7693 ↺
│  │  └─ ↩️ بازگشت (admin:comms) — handled in admin.ts:7690 ↺
│  ├─ 📌 عضویت اجباری (admin:fc) — handled in admin-permissions.ts:120
│  └─ ↩️ بازگشت (admin:home) — handled in admin.ts:6341
└─ ⚙️ تنظیمات (admin:set) — handled in admin-permissions.ts:120
```

## 3. User-Facing Messages (messages.ts, fa + en)

Every key of the `fa` and `en` objects in `src/lib/bot/messages.ts`, in source order. Functions are shown as `(params) → text`. **Used in** lists every function that reads the key.

### 3.1 Main menu, welcome & account

#### languageTitle
**File:** `src/lib/bot/messages.ts` (fa line 135, en line 476)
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
**File:** `src/lib/bot/messages.ts` (fa line 136, en line 477)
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
**File:** `src/lib/bot/messages.ts` (fa line 137, en line 478)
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
**File:** `src/lib/bot/messages.ts` (fa line 139, en line 479)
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
**File:** `src/lib/bot/messages.ts` (fa line 140, en line 480)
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
**File:** `src/lib/bot/messages.ts` (fa line 141, en line 481)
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
**File:** `src/lib/bot/messages.ts` (fa line 142, en line 482)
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
**File:** `src/lib/bot/messages.ts` (fa line 143, en line 483)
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
**File:** `src/lib/bot/messages.ts` (fa line 144, en line 484)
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
**File:** `src/lib/bot/messages.ts` (fa line 145, en line 485)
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
**File:** `src/lib/bot/messages.ts` (fa line 146, en line 486)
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
**File:** `src/lib/bot/messages.ts` (fa line 147, en line 487)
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
**File:** `src/lib/bot/messages.ts` (fa line 148, en line 488)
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
**File:** `src/lib/bot/messages.ts` (fa line 149, en line 489)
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
**File:** `src/lib/bot/messages.ts` (fa line 168, en line 508)
**Used in:** `src/lib/bot/admin-ui.ts → adminNav()`, `src/lib/bot/handlers.ts → handlePurchaseCallback()`, `src/lib/bot/handlers.ts → handleRenewalCallback()`, `src/lib/bot/handlers.ts → handleAdmin()`, `src/lib/bot/handlers.ts → registerBotHandlers()`, `src/lib/bot/keyboards.ts → backKeyboard()`, `src/lib/bot/keyboards.ts → appsKeyboard()`, `src/lib/bot/keyboards.ts → serverKeyboard()`, `src/lib/bot/keyboards.ts → volumeKeyboard()`, `src/lib/bot/keyboards.ts → durationKeyboard()`, `src/lib/bot/keyboards.ts → servicesKeyboard()`, `src/lib/bot/keyboards.ts → serviceKeyboard()`, `src/lib/bot/keyboards.ts → renewalDurationKeyboard()`, `src/lib/bot/keyboards.ts → renewalReviewKeyboard()`, `src/lib/bot/keyboards.ts → settingsKeyboard()`, `src/lib/bot/keyboards.ts → ticketSubjectsKeyboard()`

**Persian:**
```
↩️ بازگشت
```

**English:**
```
↩️ Back
```

#### cancel
**File:** `src/lib/bot/messages.ts` (fa line 169, en line 509)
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
**File:** `src/lib/bot/messages.ts` (fa line 170, en line 510)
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
**File:** `src/lib/bot/messages.ts` (fa line 171, en line 511)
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
**File:** `src/lib/bot/messages.ts` (fa line 172, en line 512)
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
**File:** `src/lib/bot/messages.ts` (fa line 322, en line 662)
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
**File:** `src/lib/bot/messages.ts` (fa line 185, en line 525)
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
**File:** `src/lib/bot/messages.ts` (fa line 187, en line 527)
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
**File:** `src/lib/bot/messages.ts` (fa line 189, en line 529)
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
**File:** `src/lib/bot/messages.ts` (fa line 191, en line 531)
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
**File:** `src/lib/bot/messages.ts` (fa line 193, en line 533)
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
**File:** `src/lib/bot/messages.ts` (fa line 195, en line 535)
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
**File:** `src/lib/bot/messages.ts` (fa line 203, en line 543)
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
**File:** `src/lib/bot/messages.ts` (fa line 205, en line 545)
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
**File:** `src/lib/bot/messages.ts` (fa line 207, en line 547)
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
**File:** `src/lib/bot/messages.ts` (fa line 209, en line 549)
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
**File:** `src/lib/bot/messages.ts` (fa line 211, en line 551)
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
**File:** `src/lib/bot/messages.ts` (fa line 213, en line 553)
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
**File:** `src/lib/bot/messages.ts` (fa line 221, en line 561)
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
**File:** `src/lib/bot/messages.ts` (fa line 243, en line 583)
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
**File:** `src/lib/bot/messages.ts` (fa line 261, en line 601)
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
**File:** `src/lib/bot/messages.ts` (fa line 262, en line 602)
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
**File:** `src/lib/bot/messages.ts` (fa line 263, en line 603)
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
**File:** `src/lib/bot/messages.ts` (fa line 306, en line 646)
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
**File:** `src/lib/bot/messages.ts` (fa line 99, en line 442)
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
**File:** `src/lib/bot/messages.ts` (fa line 181, en line 521)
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
**File:** `src/lib/bot/messages.ts` (fa line 182, en line 522)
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
**File:** `src/lib/bot/messages.ts` (fa line 183, en line 523)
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
**File:** `src/lib/bot/messages.ts` (fa line 323, en line 663)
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
**File:** `src/lib/bot/messages.ts` (fa line 335, en line 675)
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
**File:** `src/lib/bot/messages.ts` (fa line 337, en line 677)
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
**File:** `src/lib/bot/messages.ts` (fa line 197, en line 537)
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
**File:** `src/lib/bot/messages.ts` (fa line 199, en line 539)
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
**File:** `src/lib/bot/messages.ts` (fa line 201, en line 541)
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
**File:** `src/lib/bot/messages.ts` (fa line 232, en line 572)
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
**File:** `src/lib/bot/messages.ts` (fa line 273, en line 613)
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
**File:** `src/lib/bot/messages.ts` (fa line 288, en line 628)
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
**File:** `src/lib/bot/messages.ts` (fa line 290, en line 630)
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
**File:** `src/lib/bot/messages.ts` (fa line 292, en line 632)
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
**File:** `src/lib/bot/messages.ts` (fa line 294, en line 634)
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
**File:** `src/lib/bot/messages.ts` (fa line 296, en line 636)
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
**File:** `src/lib/bot/messages.ts` (fa line 298, en line 638)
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
**File:** `src/lib/bot/messages.ts` (fa line 299, en line 639)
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
**File:** `src/lib/bot/messages.ts` (fa line 308, en line 648)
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
**File:** `src/lib/bot/messages.ts` (fa line 309, en line 649)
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
**File:** `src/lib/bot/messages.ts` (fa line 311, en line 651)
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
**File:** `src/lib/bot/messages.ts` (fa line 313, en line 653)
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
**File:** `src/lib/bot/messages.ts` (fa line 315, en line 655)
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
**File:** `src/lib/bot/messages.ts` (fa line 282, en line 622)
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
**File:** `src/lib/bot/messages.ts` (fa line 283, en line 623)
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
**File:** `src/lib/bot/messages.ts` (fa line 285, en line 625)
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
**File:** `src/lib/bot/messages.ts` (fa line 286, en line 626)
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
**File:** `src/lib/bot/messages.ts` (fa line 317, en line 657)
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
**File:** `src/lib/bot/messages.ts` (fa line 318, en line 658)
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
**File:** `src/lib/bot/messages.ts` (fa line 320, en line 660)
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
**File:** `src/lib/bot/messages.ts` (fa line 321, en line 661)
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
**File:** `src/lib/bot/messages.ts` (fa line 244, en line 584)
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
**File:** `src/lib/bot/messages.ts` (fa line 246, en line 586)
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
**File:** `src/lib/bot/messages.ts` (fa line 248, en line 588)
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
**File:** `src/lib/bot/messages.ts` (fa line 249, en line 589)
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
**File:** `src/lib/bot/messages.ts` (fa line 250, en line 591)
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
**File:** `src/lib/bot/messages.ts` (fa line 252, en line 592)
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
**File:** `src/lib/bot/messages.ts` (fa line 253, en line 593)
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
**File:** `src/lib/bot/messages.ts` (fa line 255, en line 595)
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
**File:** `src/lib/bot/messages.ts` (fa line 256, en line 596)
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
**File:** `src/lib/bot/messages.ts` (fa line 258, en line 598)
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
**File:** `src/lib/bot/messages.ts` (fa line 260, en line 600)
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
**File:** `src/lib/bot/messages.ts` (fa line 301, en line 641)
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
**File:** `src/lib/bot/messages.ts` (fa line 302, en line 642)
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
**File:** `src/lib/bot/messages.ts` (fa line 150, en line 490)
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
**File:** `src/lib/bot/messages.ts` (fa line 152, en line 492)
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
**File:** `src/lib/bot/messages.ts` (fa line 153, en line 493)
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
**File:** `src/lib/bot/messages.ts` (fa line 154, en line 494)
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
**File:** `src/lib/bot/messages.ts` (fa line 156, en line 496)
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
**File:** `src/lib/bot/messages.ts` (fa line 157, en line 497)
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
**File:** `src/lib/bot/messages.ts` (fa line 158, en line 498)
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
**File:** `src/lib/bot/messages.ts` (fa line 162, en line 502)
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
**File:** `src/lib/bot/messages.ts` (fa line 304, en line 644)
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
**File:** `src/lib/bot/messages.ts` (fa line 316, en line 656)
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
**File:** `src/lib/bot/messages.ts` (fa line 338, en line 678)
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
**File:** `src/lib/bot/messages.ts` (fa line 339, en line 679)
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
**File:** `src/lib/bot/messages.ts` (fa line 341, en line 681)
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
**File:** `src/lib/bot/messages.ts` (fa line 345, en line 685)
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
**File:** `src/lib/bot/messages.ts` (fa line 346, en line 686)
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

#### showPurchaseReview()
**File:** `src/lib/bot/handlers.ts`

```
[L589] {language === "fa" ? server.name : server.location} {server.flag}
[L591] {formatCount(draft.durationDays, language)} {language === "fa" ? "روز" : "days"}
[L602] {formatToman(discount.discountAmountToman, language)} ({discountLabel(discount, language)})
```

#### showRenewalReview()
**File:** `src/lib/bot/handlers.ts`

```
[L649] {owned.server.location} {owned.server.flag}
[L651] {draft.durationDays} {language === "fa" ? "روز" : "days"}
```

#### handleCustomVolumeText()
**File:** `src/lib/bot/handlers.ts`

```
[L805] {server.location} {server.flag}
```

#### showTrialIntro()
**File:** `src/lib/bot/handlers.ts`

```
[L860] {formatCount(eligible.settings.durationDays, language)} {language === "fa" ? "روز" : "day(s)"}
```

#### claimTrial()
**File:** `src/lib/bot/handlers.ts`

```
[L990] {formatCount(reservation.durationDays, language)} {language === "fa" ? "روز" : "day(s)"}
[L991] {reservation.server.location} {reservation.server.flag}
```

#### handlePurchaseCallback()
**File:** `src/lib/bot/handlers.ts`

```
[L1072] {server.location} {server.flag}
[L1082] {server.location} {server.flag}
[L1123] {server.location} {server.flag}
[L1136] {server.location} {server.flag}
[L1164] {server.location} {server.flag}
[L1178] {server.location} {server.flag}
[L1218] {server.location} {server.flag}
[L1292] ➕ افزایش موجودی
[L1292] ➕ Add funds
[L1353] {server.location} {server.flag}
[L1355] {formatCount(reservation.durationDays, language)} {language === "fa" ? "روز" : "days"}
[L1362] {server.location} {server.flag}
[L1364] {formatCount(reservation.durationDays, language)} {language === "fa" ? "روز" : "days"}
[L1377] purchase-payment:{draft.idempotencyKey}
[L1431] {error.message}{(error as { detail?: string }).detail ? ` | ${(error as { detail?: string }).detail}` : ""}
[L1436] purchase-payment:{draft.idempotencyKey}
[L1445] ⚠️ ساخت سرویس ناموفق بود و بازگشت وجه نیاز به بررسی دارد. پشتیبانی را از منوی اصلی انتخاب کنید.
[L1446] ⚠️ Service creation failed and the refund needs review. Contact support from the main menu.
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
[L1459] {renewal.server.location} {renewal.server.flag}
[L1460] {renewal.durationDays} {language === "fa" ? "روز" : "days"}
```

#### handleRenewalCallback()
**File:** `src/lib/bot/handlers.ts`

```
[L1523] {owned.server.location} {owned.server.flag}
[L1593] ⚠️ سرویس در پنل واقعی پیدا نشد؛ وجهی کسر نشد. برای بررسی با پشتیبانی تماس بگیرید.
[L1594] ⚠️ The service was not found in the live panel. No funds were charged. Contact support.
[L1622] ➕ افزایش موجودی
[L1622] ➕ Add funds
[L1695] ⚠️ تمدید در پنل انجام نشد؛ مبلغ رزروشده به کیف پول بازگشت.
[L1696] ⚠️ The panel did not renew the service. The reserved amount was refunded.
[L1721] ⚠️ نتیجه تمدید از پنل قابل‌تأیید نیست. برای جلوگیری از کسر یا بازگشت اشتباه وجه، مبلغ رزروشده تا بررسی دستی دست‌نخورده می‌ماند. شناسه سرویس را برای پشتیبانی ارسال کنید.
[L1722] ⚠️ The panel result could not be verified. The reserved amount is held for manual review to avoid an incorrect charge or refund. Contact support with the service ID.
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
[L1763] {t.accountTitle}

{t.accountBody(
          user.telegramId,
          formatDate(user.createdAt, language),
          activeCount,
          formatToman(user.balanceToman, language),
          referrals,
          serviceStatus(user.status, language),
        )}
[L1779] https://t.me/{me.username}?start=ref_{user.referralCode}
[L1788] {t.referralTitle}

{t.referralBody(count, link, (await getReferralSettings()).enabled)}
[L1794] {t.guideTitle}

{t.guideBody}
[L1838] فارسی
[L1841] {t.settingsTitle}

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
[L1872] {messages[language].adminTitle}

{messages[language].adminBody(
        stats.users,
        stats.services,
        stats.openTickets,
        stats.servers,
      )}
[L1888] فعال
[L1888] غیرفعال
[L1889] {server.flag} {server.name} · {status}
[L1894] 🔴 غیرفعال‌سازی
[L1895] 🔴 Disable
[L1897] 🟢 فعال‌سازی
[L1898] 🟢 Enable
[L1901] 🗑 حذف
[L1901] 🗑 Delete
[L1906] ➕ راهنمای افزودن سرور
[L1906] ➕ Add server instructions
[L1913] {server.flag} {server.name}
📍 {server.location}
💰 {formatToman(server.pricePerGbDayToman, language)} / {fa ? "گیگابایت در روز" : "GB per day"}
🩺 {server.healthStatus}
[L1917] هنوز سروری ثبت نشده است.
[L1918] No server has been configured yet.
[L1920] برای افزودن سرور، مقدار APEXNET_SERVERS_JSON را از بخش Secrets تنظیم کنید. رمز پنل پس از ورود به پایگاه داده به‌صورت رمزگذاری‌شده ذخیره می‌شود.
[L1921] To add servers, set APEXNET_SERVERS_JSON in Secrets. Panel passwords are encrypted before database storage.
[L1924] {messages[language].adminTitle}

🌍 سرورها

{lines}

🔐 {setupNote}
[L1932] ➕ افزودن سرور

تنظیم APEXNET_SERVERS_JSON را در Secrets وارد کنید. نمونه‌ی ساختار بدون اطلاعات واقعی در فایل .env.example آمده است.

⚠️ نشانی پنل باید HTTPS باشد و شناسه‌ی Inbound و قیمت واقعی وارد شود.
[L1933] ➕ Add a server

Set APEXNET_SERVERS_JSON in Secrets. A placeholder structure is documented in .env.example.

⚠️ Use an HTTPS panel URL and the real inbound ID and price.
[L1942] ✅ {ticket.subject} · {ticket.publicId}
[L1947] 🎫 {language === "fa" ? "درخواست‌های باز" : "Open support requests"}

{tickets
          .map(
            (ticket) =>
              `🎫 ${ticket.subject}\n🟢 ${serviceStatus(ticket.status, language)}\n📅 ${formatDate(ticket.createdAt, language)}\n🆔 ${ticket.publicId}`,
          )
          .join("\n\n")}
[L1953] 🎫 {language === "fa" ? "درخواست‌های باز" : "Open support requests"}

{language === "fa" ? "درخواست بازی وجود ندارد." : "There are no open requests."}
[L1971] ✅ {language === "fa" ? "اتصال واقعی به پنل و Inbound برقرار شد." : "The panel and inbound responded successfully."}
[L1972] ⚠️ {language === "fa" ? "Inbound تنظیم‌شده در پاسخ پنل پیدا نشد." : "The configured inbound was not found in the panel response."}
[L1983] ⚠️ {language === "fa" ? "اتصال به پنل ناموفق بود. تنظیمات و دسترسی شبکه را بررسی کنید." : "The panel connection failed. Check the URL, credentials, and network access."}
[L1998] ⚠️ برای فعال‌سازی، ابتدا اتصال واقعی سرور را با گزینه‌ی آزمون بررسی کنید.
[L1999] ⚠️ Run a successful connection test before enabling this server.
[L2007] ✅ {server.name} · {enable ? (language === "fa" ? "فعال شد" : "enabled") : language === "fa" ? "غیرفعال شد" : "disabled"}
[L2019] ✅ {language === "fa" ? "سرور حذف شد." : "Server deleted."}
[L2020] ⚠️ {language === "fa" ? "این سرور سرویس ثبت‌شده دارد و قابل حذف نیست." : "This server has recorded services and cannot be deleted."}
[L2032] ✅ {language === "fa" ? "درخواست رسیدگی‌شده علامت خورد." : "Support request marked as resolved."}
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
[L2044] 🏠 منوی اصلی
[L2044] 🏠 Main menu
```

#### registerBotHandlers()
**File:** `src/lib/bot/handlers.ts`

```
[L2096] ⚠️ باز کردن پنل مدیریت با خطا مواجه شد. دوباره تلاش کنید.
[L2110] برای شروع /start را بفرستید.
[L2115] ⛔ حساب شما مسدود شده است. برای پیگیری با پشتیبانی تماس بگیرید.
[L2119] ⚠️ برای استفاده از ربات، ابتدا باید قوانین را بپذیرید.
[L2128] command_{name}
[L2138] Your Telegram ID: {ctx.from.id}
[L2139] 🆔 شناسه تلگرام شما : {ctx.from.id}
[L2194] ⚠️ عملیات با خطا مواجه شد. دوباره تلاش کنید.
[L2223] ⛔ حساب شما مسدود شده است. برای پیگیری با پشتیبانی تماس بگیرید.
[L2227] ⚠️ برای استفاده از ربات، ابتدا باید قوانین را بپذیرید.
[L2254] ⚠️ عملیات با خطا مواجه شد. دوباره تلاش کنید.
[L2339] برای شروع از /start استفاده کنید.
[L2340] Use /start to open ApexNet.
[L2441] ⚠️ برای استفاده از ربات، ابتدا باید قوانین را بپذیرید.
[L2447] ⛔ حساب شما مسدود شده است. برای پیگیری با پشتیبانی تماس بگیرید.
[L2491] {sign}{formatToman(Math.abs(transaction.amountToman), language)}
[L2497] هنوز تراکنشی ثبت نشده است.
[L2498] No transactions have been recorded yet.
[L2501] {messages[language].transactionsTitle}

{body}
[L2536] {messages[language].settingsTitle}

{messages[language].settingsBody(
              language === "fa" ? "فارسی" : "English",
              refreshed.serviceNotifications ? on : off,
              refreshed.paymentNotifications ? on : off,
              refreshed.expiryNotifications ? on : off,
            )}
[L2582] service:{alertAction[1] === "rn" ? "renew" : "usage"}:{id}
[L2632] {owned.server.location} {owned.server.flag}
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
[L696] داده‌ای ثبت نشده
[L702] ⚙️ کنسول مدیریت ApexNet
[L703] خلاصه‌ی وضعیت زنده‌ی سامانه.
[L706] 🌐 سرورهای فعال : {fa(s[0])}
[L707] 👤 کاربران فعال : {fa(s[2])} عضو
[L708] 🧾 سفارش‌های در صف : {fa(s[3])}
[L709] 💰 فروش امروز : {fa(s[4])} تومان
[L710] 📈 روند ۷ روز اخیر : {weekTrend}
[L711] 🟢 وضعیت کلی : کاملاً پایدار
[L711] 🟠 وضعیت کلی : نیازمند بررسی
[L714] 💡 برای مدیریت، از دکمه‌های زیر استفاده کنید.
[L717] ⚙️ کنسول مدیریت ApexNet
[L718] خلاصه‌ی وضعیت زنده‌ی سامانه.
[L720] 📊 دریافت آمار زنده سامانه با خطا مواجه شد. چند لحظه بعد دوباره تلاش کنید.
```

#### usersHome()
**File:** `src/lib/bot/admin.ts`

```
[L761] 👤 مدیریت کاربران
[L762] جستجو، بررسی و مدیریت کاربران ربات.
[L765] 👤
[L765] کل کاربران
[L766] 🟢
[L766] فعال
[L767] ⚪
[L767] مسدود
[L768] 🆕
[L768] جدید ۷ روز اخیر
[L772] هنوز کاربری در سیستم ثبت نشده است.
[L774] {fa(blocked)} کاربر مسدود وجود دارد.
[L775] هیچ کاربر مسدودی وجود ندارد.
[L778] 🔎 جستجوی کاربر
[L780] 🟢 کاربران فعال
[L781] ⚪ کاربران مسدود
[L783] 🆕 کاربران جدید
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
[L790] 🔎 جستجوی کاربر
[L791] یکی از مشخصات زیر را ارسال کنید.
[L794] 🆔
[L794] شناسه تلگرام
[L795] 🆔
[L795] شناسه داخلی
[L796] 👤
[L796] نام کاربری
[L796] @username
[L797] 👤
[L797] نام یا نام خانوادگی
[L797] علی
[L800] ارقام فارسی هم پذیرفته می‌شوند.
```

#### usersList()
**File:** `src/lib/bot/admin.ts`

```
[L814] 🟢 کاربران فعال
[L816] ⚪ کاربران مسدود
[L817] 🆕 کاربران جدید
[L821] {u.firstName}{u.lastName ? " " + u.lastName : ""}
[L832] فهرست کاربران بر اساس فیلتر انتخابی.
[L835] برای مشاهده پروفایل روی نام کاربر بزنید.
[L836] کاربری در این بخش وجود ندارد.
```

**Buttons:**
```
[ {userItemLabel(`${u.firstName}${u.lastName ? " " + u.lastName : ""}`)} ] → admin:u:{u.id}
```

#### userDetail()
**File:** `src/lib/bot/admin.ts`

```
[L854] 👤 پروفایل کاربر
[L855] اطلاعات و وضعیت حساب کاربر.
[L858] 🆔
[L858] شناسه تلگرام
[L859] 👤
[L859] نام کاربری
[L859] ندارد
[L860] 👤
[L860] نام
[L861] 📅
[L861] عضویت
[L862] ⚪
[L862] 🟢
[L862] وضعیت
[L862] مسدود
[L862] فعال
[L865] 📦
[L865] سرویس‌ها
[L865] {fa(active)} فعال از {fa(total)}
[L866] 👛
[L866] موجودی کیف پول
[L867] 🎁
[L867] دعوت موفق
[L872] این کاربر مسدود است.
[L874] این کاربر هنوز سرویسی خریداری نکرده است.
[L876] این کاربر سرویس فعالی ندارد.
[L877] این کاربر سرویس فعال دارد.
[L882] 📦 سرویس‌ها
[L883] 👛 کیف پول
[L886] 🧾 تراکنش‌ها
[L887] 🎁 دعوت‌ها
[L889] ⚙️ عملیات کاربر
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
[L896] ℹ️ کاربر پیدا نشد
[L897] کاربر مورد نظر در سیستم وجود ندارد.
[L899] شناسه کاربر را بررسی کنید.
```

#### userActKb()
**File:** `src/lib/bot/admin.ts`

```
[L905] ✏️ ویرایش زبان
[L906] ✉️ ارسال پیام
[L910] 🔓 رفع مسدودی
[L911] 🚫 مسدود کردن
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
[L923] ⚙️ عملیات کاربر
[L924] عملیات مدیریتی برای {payUserName(u)}.
[L928] ⚪
[L928] 🟢
[L929] وضعیت
[L930] مسدود
[L930] فعال
[L932] 🌐
[L932] زبان
[L932] فارسی
[L935] مسدودسازی و رفع مسدودی نیاز به تأیید دارد.
```

#### userServices()
**File:** `src/lib/bot/admin.ts`

```
[L956] 📦 سرویس‌های کاربر
[L957] فهرست سرویس‌های {payUserName(u)}.
[L959] برای مشاهده جزئیات روی هر مورد بزنید.
[L959] این کاربر هنوز سرویسی ندارد.
```

**Buttons:**
```
[ {serviceItemLabel(s.publicId)} ] → admin:s:{s.id}
```

#### walletKb()
**File:** `src/lib/bot/admin.ts`

```
[L972] ➕ افزایش موجودی
[L973] ➖ کاهش موجودی
[L975] 🧾 تاریخچه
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
[L982] 👤 پروفایل کاربر
```

**Buttons:**
```
[ 👤 پروفایل کاربر ] → admin:u:{id}
```

#### userWallet()
**File:** `src/lib/bot/admin.ts`

```
[L1003] 👛 کیف پول کاربر
[L1004] وضعیت مالی {payUserName(u)}.
[L1007] 👛
[L1007] موجودی فعلی
[L1008] 💵
[L1008] مجموع واریز
[L1009] 💵
[L1009] مجموع برداشت
[L1010] 🧾
[L1010] آخرین تراکنش
[L1010] {TXT[l.type] ?? l.type} · {day(l.createdAt)}
[L1010] ندارد
[L1013] اصلاح موجودی در تاریخچه ثبت می‌شود.
```

#### TX_SHORT()
**File:** `src/lib/bot/admin.ts`

```
[L1021] 💳
[L1021] شارژ
[L1022] 🛒
[L1022] خرید
[L1023] 🔄
[L1023] تمدید
[L1024] ↩️
[L1024] بازگشت
[L1025] 🎁
[L1025] دعوت
```

#### txRowLabel()
**File:** `src/lib/bot/admin.ts`

```
[L1033] ➖
[L1033] ➕
[L1033] اصلاح
[L1034] 🧾
[L1035] {icon} {fa(Math.abs(t.amountToman))} | {label} | {short(t.createdAt)}
```

#### txListKb()
**File:** `src/lib/bot/admin.ts`

```
[L1052] ◀️ قبلی
[L1052] {opts.base}:{opts.page - 1}
[L1053] {fa(opts.page + 1)} / {fa(n)}
[L1054] بعدی ▶️
[L1054] {opts.base}:{opts.page + 1}
[L1060] 👤 پروفایل کاربر
```

**Buttons:**
```
[ 👤 پروفایل کاربر ] → admin:u:{opts.profileOf}
[ {txRowLabel(t)} ] → admin:tx:{t.id}
```

#### txList()
**File:** `src/lib/bot/admin.ts`

```
[L1090] فهرست همه‌ی تراکنش‌های مالی کاربران.
[L1091] 📄
[L1091] صفحه
[L1091] {fa(opts.page + 1)} از {fa(pages(total, TX_PAGE))}
[L1094] برای دیدن جزئیات هر تراکنش، روی آن بزنید.
[L1095] برای مشاهده جزئیات روی هر مورد بزنید.
[L1100] ℹ️ تراکنشی ثبت نشده است
[L1103] با ثبت اولین تراکنش، در همین‌جا نشان داده می‌شود.
[L1109] تراکنشی ثبت نشده است.
```

#### txDetail()
**File:** `src/lib/bot/admin.ts`

```
[L1129] ℹ️ تراکنش پیدا نشد
[L1130] تراکنش مورد نظر در سیستم وجود ندارد.
[L1132] شناسهٔ تراکنش را بررسی کنید.
[L1147] {TXT[t.type] ?? t.type} {code(s.public_id)}
[L1148] اصلاح موجودی توسط مدیر
[L1152] 🧾 جزئیات تراکنش
[L1153] اطلاعات کامل تراکنش.
[L1156] 🆔
[L1156] شناسه
[L1157] 🧾
[L1157] نوع
[L1158] 👤
[L1158] کاربر
[L1158] #{u?.telegramId ?? t.userId}
[L1159] 📅
[L1159] تاریخ
[L1160] 💵
[L1160] مبلغ
[L1161] 📝
[L1161] توضیحات
[L1164] برای بررسی سابقهٔ کامل، پروفایل کاربر را ببینید.
[L1166] 👤 اطلاعات کاربر
```

**Buttons:**
```
[ 👤 اطلاعات کاربر ] → admin:u:{t.userId}
```

#### userReferrals()
**File:** `src/lib/bot/admin.ts`

```
[L1186] 🎁 دعوت‌های کاربر
[L1187] فهرست دعوت‌های {payUserName(u)}.
[L1189] این کاربر هنوز کسی را دعوت نکرده است.
```

**Buttons:**
```
[ {userItemLabel(nm.get(x.referred_user_id) ?? "#" + x.referred_user_id)} ] → admin:u:{x.referred_user_id}
```

#### servicesHome()
**File:** `src/lib/bot/admin.ts`

```
[L1216] 📦 مدیریت سرویس‌ها
[L1217] جستجو و مدیریت سرویس‌های کاربران.
[L1220] 📦
[L1220] کل سرویس‌ها
[L1221] 🟢
[L1221] فعال
[L1222] ⌛
[L1222] منقضی
[L1223] 🟡
[L1223] در حال پردازش
[L1227] هنوز سرویسی ثبت نشده است.
[L1229] {fa(p)} سرویس در انتظار پردازش است.
[L1230] {fa(a)} سرویس فعال در سیستم وجود دارد.
[L1233] 🔎 جستجوی سرویس
[L1235] 🟢 فعال
[L1236] ⌛ منقضی
[L1238] 🟡 در حال پردازش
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
[L1269] 💳 | {r.public_id} | {PAY[r.status]?.[0] ?? "⚪"}
[L1282] 🎫 | {r.public_id}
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
[L1289] 🔎 جستجوی سرویس
[L1290] یکی از مشخصات زیر را ارسال کنید.
[L1293] 🆔
[L1293] شناسه سرویس، سفارش، پرداخت یا درخواست
[L1294] 🆔
[L1294] UUID کامل یا ۸ کاراکتر اول
[L1295] 📧
[L1295] ایمیل کلاینت
[L1295] user@apex
[L1298] شناسه را می‌توان با حروف کوچک، بدون خط تیره یا فقط با عدد هم فرستاد (مثلاً ax456566).
```

#### servicesList()
**File:** `src/lib/bot/admin.ts`

```
[L1321] 📦 سرویس‌های سرور
[L1322] {svcE(status)} سرویس‌های {status === "active" ? "فعال" : status === "expired" ? "منقضی" : "در حال پردازش"}
[L1327] فهرست سرویس‌های ثبت‌شده روی این سرور.
[L1327] فهرست سرویس‌ها بر اساس وضعیت.
[L1329] برای مشاهده جزئیات روی هر سرویس بزنید.
[L1329] سرویسی در این بخش وجود ندارد.
```

**Buttons:**
```
[ {serviceItemLabel(s.publicId)} ] → admin:s:{s.id}
```

#### serviceNotFound()
**File:** `src/lib/bot/admin.ts`

```
[L1341] ℹ️ سرویس پیدا نشد
[L1342] سرویس مورد نظر در سیستم وجود ندارد.
[L1344] شناسه سرویس را بررسی کنید.
```

#### serviceKb()
**File:** `src/lib/bot/admin.ts`

```
[L1350] 👤 اطلاعات کاربر
[L1351] 📶 مصرف
[L1354] 🔗 وضعیت 3X-UI
[L1355] 🔄 همگام‌سازی
[L1357] 🔗 ارسال دوباره لینک اشتراک
[L1358] ⚙️ عملیات سرویس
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
[L1378] 📦 جزئیات سرویس
[L1378] اطلاعات کامل و وضعیت این سرویس.
[L1380] 🆔
[L1380] شناسه
[L1381] 👤
[L1381] کاربر
[L1381] #{s.userId}
[L1382] 🖥
[L1382] سرور
[L1382] {esc(srv.flag)} {esc(srv.name)}
[L1383] وضعیت
[L1386] 📶
[L1386] حجم کل
[L1387] 📉
[L1387] مصرف‌شده
[L1388] 📈
[L1388] باقی‌مانده
[L1391] 📅
[L1391] شروع
[L1392] ⏳
[L1392] پایان
[L1393] 🕒
[L1393] مانده
[L1393] {fa(left)} روز
[L1396] 🔄
[L1396] آخرین همگام‌سازی
[L1397] 🔴
[L1397] خطا
```

#### serviceOperationsText()
**File:** `src/lib/bot/admin.ts`

```
[L1405] ⚙️ عملیات سرویس
[L1406] مدیریت سریع این سرویس.
[L1409] 🆔
[L1409] شناسه
[L1410] وضعیت
[L1411] 👤
[L1411] کاربر
[L1411] #{s.userId}
[L1412] 📶
[L1412] حجم
[L1413] 📅
[L1413] شروع
[L1414] ⏳
[L1414] انقضا
[L1419] سرویس در حال پردازش است؛ از بخش سفارش‌ها می‌توانید آن را لغو کنید.
[L1420] توقف و حذف نیاز به تأیید دارد.
```

#### serviceUsageText()
**File:** `src/lib/bot/admin.ts`

```
[L1429] {"█".repeat(filled)}{"░".repeat(10 - filled)} {fa(percent)}٪
[L1431] 📶 مصرف سرویس
[L1432] مصرف زنده این سرویس از 3X-UI.
[L1435] 🆔
[L1435] شناسه
[L1436] 📦
[L1436] حجم کل
[L1437] 📉
[L1437] مصرف‌شده
[L1438] 📈
[L1438] باقی‌مانده
[L1439] ⏳
[L1439] پایان
[L1443] اطلاعات پس از این بررسی در دیتابیس بروزرسانی شد.
```

#### connFail()
**File:** `src/lib/bot/admin.ts`

```
[L1456] ❌ اتصال برقرار نشد
[L1457] ارتباط با پنل 3X-UI برقرار نشد.
[L1459] آدرس و وضعیت سرور را بررسی کنید.
[L1462] 🩺 سلامت سرور
```

**Buttons:**
```
[ 🩺 سلامت سرور ] → admin:xtest:{serverId}
```

#### actionsKb()
**File:** `src/lib/bot/admin.ts`

```
[L1469] {KEEP_ROW}↩️ بازگشت
[L1473] {KEEP_ROW}⏸ توقف سرویس
[L1474] ♻️ تمدید سرویس
[L1478] {KEEP_ROW}🗑 حذف سرویس
[L1479] ↩️ بازگشت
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
[L1496] 🖥️ مدیریت سرورها
[L1497] مدیریت، مانیتورینگ و همگام‌سازی سرورهای 3X-UI.
[L1500] 🖥️
[L1500] کل سرورها
[L1501] 🟢
[L1501] فعال برای فروش
[L1502] 🟢
[L1502] متصل
[L1503] 🔴
[L1503] نیازمند بررسی
[L1507] هنوز سروری ثبت نشده است؛ از «➕ افزودن سرور» استفاده کنید.
[L1509] {fa(bad)} سرور نیازمند بررسی است.
[L1511] هیچ سروری برای فروش فعال نیست.
[L1512] همه سرورها متصل هستند.
[L1516] 🖥️ لیست سرورها
[L1517] ➕ افزودن سرور
[L1520] 🩺 سلامت سرورها
[L1521] 🔄 همگام‌سازی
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
[L1538] ⚪
[L1538] غیرفعال
[L1539] {esc(s.flag)} {esc(s.name)}
[L1545] 🖥️ لیست سرورها
[L1546] فهرست سرورهای 3X-UI و وضعیت اتصال آن‌ها.
[L1549] هنوز سروری ثبت نشده است.
[L1551] سرورهای قطع را بررسی کنید.
[L1552] برای مشاهده جزئیات روی هر سرور بزنید.
[L1556] {s.enabled ? srvState(s)[0] : "⚪"} {s.flag} {s.name}
```

**Buttons:**
```
[ {s.enabled ? srvState(s)[0] : "⚪"} {s.flag} {s.name} ] → admin:srv:{s.id}
```

#### serverKb()
**File:** `src/lib/bot/admin.ts`

```
[L1567] 👥 کاربران
[L1568] 📦 سرویس‌ها
[L1571] 🖥 پنل 3X-UI
[L1572] 🩺 سلامت
[L1574] ⚙️ تنظیمات سرور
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
[L1580] ℹ️ سرور پیدا نشد
[L1581] سرور مورد نظر در سیستم وجود ندارد.
[L1583] ممکن است سرور حذف شده باشد.
```

#### serverDetailView()
**File:** `src/lib/bot/admin.ts`

```
[L1591] 🟢 سالم
[L1591] ⚪ بررسی نشده
[L1591] 🔴 قطع
[L1594] 🔴 ثبت نشده
[L1596] 🟢 فعال و ثبت‌شده
[L1598] 🟡 ثبت‌شده، ولی غیرفعال
[L1599] ⚪ بررسی نشده
[L1602] ⚠️ اتصال سرور قطع است.
[L1604] اتصال این سرور هنوز بررسی نشده است؛ از «🩺 سلامت» استفاده کنید.
[L1606] ⚠️ اشتراک این سرور مشکل دارد. از «⚙️ تنظیمات سرور» بررسی کنید.
[L1608] ⚪ فروش این سرور غیرفعال است.
[L1609] سرور سالم است و آماده فروش.
[L1611] <b>{esc(s.flag)} {esc(s.name)}</b>
[L1612] اطلاعات و وضعیت سرور.
[L1615] 📍 لوکیشن: {esc(s.location)}
[L1616] 🔌 اتصال 3X-UI: {conn}
[L1617] 🛒 فروش: {s.enabled ? "🟢 فعال" : "🔴 غیرفعال"}
[L1618] 💵 قیمت: {fa(s.pricePerGbDayToman)} تومان / گیگابایت / روز
[L1621] 👥 کاربران: {fa(st.users)}
[L1622] 📦 سرویس‌های فعال: {fa(st.active)}
[L1623] 📊 مصرف: {FA_DEC.format(st.usedBytes / 1024 ** 3)} گیگابایت
[L1625] 📡 اشتراک: {sub}
[L1626] 🕒 آخرین بررسی: {s.lastHealthCheck ? when(s.lastHealthCheck) : "هرگز"}
```

#### xOverview()
**File:** `src/lib/bot/admin.ts`

```
[L1682] ⏳ در حال دریافت اطلاعات از 3X-UI
[L1682] سرور {esc(s.name)}
[L1685] 🔄 همگام‌سازی
[L1689] 🟢
[L1689] ⚪
[L1690] {code("#" + x.id)} {esc(x.remark || "بدون نام")}
[L1691] پورت {fa(x.port)}
[L1697] 📡 Inbounds
[L1698] فهرست Inboundهای سرور {esc(s.name)}.
[L1701] هیچ Inboundی در پنل ثبت نشده است.
[L1703] Inbound فروش {code("#" + s.inboundId)} در پنل وجود دارد.
[L1704] Inbound فروش {code("#" + s.inboundId)} در پنل پیدا نشد.
[L1712] 👤 Clients
[L1712] کلاینت‌های سرور {esc(s.name)}.
[L1714] 🔢
[L1714] کل کلاینت‌ها
[L1715] 🟢
[L1715] فعال
[L1716] ⚪
[L1716] غیرفعال
[L1724] 📶 Traffic
[L1724] ترافیک سرور {esc(s.name)}.
[L1726] ⬆️
[L1726] آپلود
[L1727] ⬇️
[L1727] دانلود
[L1728] 📶
[L1728] مجموع
```

**Buttons:**
```
[ 🔄 همگام‌سازی ] → admin:x{kind}:{id}
```

#### parseSubscriptionLines()
**File:** `src/lib/bot/admin.ts`

```
[L1766] دامنه اشتراک نامعتبر است.
[L1769] پورت باید عددی بین ۱ تا ۶۵۵۳۵ باشد.
[L1772] مسیر اشتراک نامعتبر است.
[L1774] بله
[L1776] خیر
[L1779] TLS باید «بله» یا «خیر» باشد.
```

#### SRV_FIXED_SUB()
**File:** `src/lib/bot/admin.ts`

```
[L1800] بله
```

#### SRV_STEP_DEF()
**File:** `src/lib/bot/admin.ts`

```
[L1837] 🖥
[L1838] نام سرور
[L1839] نام سرور را برای شناسایی بفرستید.
[L1840] نام سرور
[L1841] مثال: {code("Germany-01")}
[L1845] 📍
[L1846] لوکیشن سرور
[L1847] شهر یا کشور سرور را بفرستید.
[L1848] لوکیشن
[L1849] مثال: {code("Frankfurt")}
[L1853] 🏳️
[L1854] پرچم
[L1855] ایموجی پرچم کشور را بفرستید.
[L1856] پرچم
[L1857] مثال: 🇩🇪
[L1861] 🌐
[L1862] آدرس پنل
[L1863] آدرس کامل پنل 3X-UI را همراه با پورت بفرستید.
[L1864] آدرس پنل
[L1865] مثال: {code("https://panel.example.com:2053")}
[L1869] 👤
[L1870] نام کاربری پنل
[L1871] نام کاربری ورود به پنل را بفرستید.
[L1872] نام کاربری
[L1873] مثال: {code("admin")}
[L1877] 🔑
[L1878] رمز پنل
[L1879] رمز ورود به پنل را بفرستید.
[L1880] رمز پنل
[L1881] رمز رمزگذاری می‌شود و پیام شما بلافاصله پاک خواهد شد.
[L1885] 🔗
[L1886] دامنه اشتراک
[L1887] دامنه لینک اشتراک را بفرستید.
[L1888] دامنه اشتراک
[L1889] مثال: {code("sub.example.com")}
[L1893] 🔢
[L1894] شماره ورودی (Inbound)
[L1895] شماره Inbound مورد نظر در پنل را بفرستید.
[L1896] شماره ورودی
[L1897] مثال: {code("1")}
[L1901] 💵
[L1902] قیمت
[L1903] قیمت هر گیگابایت در روز را به تومان بفرستید.
[L1904] قیمت
[L1905] مثال: {code("150")}
```

#### srvLoc()
**File:** `src/lib/bot/admin.ts`

```
[L1908] {d.location ?? ""}{d.flag ? ` ${d.flag}` : ""}
```

#### SRV_CANCEL()
**File:** `src/lib/bot/admin.ts`

```
[L1917] ❌ انصراف
```

**Buttons:**
```
[ ❌ انصراف ] → admin:srvwx
```

#### SRV_BACK_TO_LIST()
**File:** `src/lib/bot/admin.ts`

```
[L1918] ↩️ بازگشت
```

**Buttons:**
```
[ ↩️ بازگشت ] → admin:srvs
```

#### srvCurrent()
**File:** `src/lib/bot/admin.ts`

```
[L1924] رمز قبلی ثبت شده است؛ برای حفظ آن همان رمز را دوباره بفرستید.
[L1925] مقدار فعلی: {code(def.key === "sub" && v === "-" ? "همان دامنه پنل" : String(v))} — همین را دوباره بفرستید یا مقدار جدید بدهید.
```

#### srvStepView()
**File:** `src/lib/bot/admin.ts`

```
[L1929] 🧭 مرحله: {fa(step)} از {fa(SRV_STEPS)}
[L1930] 🖥 نام سرور: انتخاب نشده
[L1932] 🖥 نام سرور: {esc(d.name)}
[L1935] 📍 لوکیشن: انتخاب نشده
[L1936] 📍 لوکیشن: {step >= 4 ? srvLoc(d) : esc(d.location)}
[L1938] {def.emoji} {def.label}: انتخاب نشده
[L1941] <b>{def.emoji} {def.title}</b>
[L1944] 💡 {srvCurrent(step, d) ?? def.hint}
[L1946] ⬅️ قبلی
[L1952] 🌐 همان دامنه پنل
```

**Buttons:**
```
[ ⬅️ قبلی ] → admin:srvwb
[ 🌐 همان دامنه پنل ] → admin:srvwd
```

#### srvConfirmView()
**File:** `src/lib/bot/admin.ts`

```
[L1958] <b>✅ بررسی نهایی</b>
[L1959] اطلاعات سرور را بررسی و تأیید کنید.
[L1961] 🖥 نام سرور: {esc(d.name)}
[L1962] 📍 لوکیشن: {srvLoc(d)}
[L1963] 🌐 آدرس پنل: {code(d.url ?? "")}
[L1964] 👤 نام کاربری: {esc(d.user)}
[L1965] 🔑 رمز پنل: ••••••••
[L1966] 🔗 دامنه اشتراک: {code(srvSubHost(d))}
[L1967] 🔢 شماره ورودی: {esc(d.inbound)}
[L1968] 💵 قیمت: {fa(d.price ?? 0)} تومان / گیگابایت / روز
[L1969] 📡 لینک اشتراک: {code(`${srvSubHost(d)}:2096/sub`)}
[L1970] 🔒 رمزنگاری: بله
[L1972] 💡 مقدارهای ثابت (پورت، مسیر، رمزنگاری) را بعداً از «⚙️ تنظیمات سرور» می‌توانید تغییر دهید.
[L1974] ✅ ثبت سرور
[L1974] ✏️ ویرایش
```

**Buttons:**
```
[ ✅ ثبت سرور ] → admin:srvwok
[ ✏️ ویرایش ] → admin:srvwe
```

#### srvAccept()
**File:** `src/lib/bot/admin.ts`

```
[L1985] ⚠️ مقدار خالی است.
[L1994] ⚠️ ایموجی پرچم بفرستید.
[L1998] ⚠️ آدرس باید با http یا https شروع شود.
[L2003] ⚠️ آدرس پنل نامعتبر است.
[L2006] ⚠️ آدرس پنل نباید شامل رمز یا پارامتر باشد.
[L2022] ⚠️ دامنه معتبر بفرستید.
[L2028] ⚠️ فقط عدد بفرستید.
[L2034] ⚠️ فقط عدد بفرستید.
```

#### srvWizardText()
**File:** `src/lib/bot/admin.ts`

```
[L2063] ℹ️ از دکمه‌های زیر پیام استفاده کنید.
```

#### srvQuickText()
**File:** `src/lib/bot/admin.ts`

```
[L2094] ⚠️ تعداد فیلدها نادرست است ({fa(parts.length)} از ۹ فیلد). {SRV_QUICK_FIELDS}
[L2103] {warning} ({SRV_STEP_DEF[step - 1]!.label})
```

#### srvSave()
**File:** `src/lib/bot/admin.ts`

```
[L2124] 🔁 تلاش دوباره
[L2128] ⏳ در حال تست اتصال
[L2128] ورود به پنل و بررسی Inbound…
[L2158] 🔴 اتصال به پنل ناموفق بود
[L2159] سرور ثبت نشد.
[L2160] ⚠️
[L2160] خطا
[L2161] اطلاعات را بررسی کنید و دوباره تلاش کنید.
[L2183] <b>✅ سرور ثبت شد</b>
[L2184] 🖥 نام سرور: {esc(d.name)}
📍 لوکیشن: {srvLoc(d)}
[L2185] 💡 می‌توانید از بخش «🖥 سرورها» آن را مدیریت کنید.
```

**Buttons:**
```
[ 🔁 تلاش دوباره ] → admin:srvwok
```

#### SRV_QUICK_FIELDS()
**File:** `src/lib/bot/admin.ts`

```
[L2193] نام | لوکیشن | پرچم | آدرس پنل | نام کاربری | رمز | دامنهٔ اشتراک (یا -) | شماره ورودی | قیمت
```

#### srvQuickPrompt()
**File:** `src/lib/bot/admin.ts`

```
[L2196] ⚡ افزودن سریع سرور
[L2197] یک خط با `|` جدا شده بفرستید؛ دقیقاً به همین ترتیب:
[L2200] مثال: {code("Germany-01 | Frankfurt | 🇩🇪 | https://panel.example.com:2053 | admin | Secret123 | - | 1 | 150")} — دامنهٔ اشتراک را «-» بگذارید تا همان آدرس پنل استفاده شود.
```

#### srvWizardRoute()
**File:** `src/lib/bot/admin.ts`

```
[L2214] ➕ افزودن سرور
[L2215] روش افزودن سرور جدید را انتخاب کنید.
[L2218] «مرحله به مرحله» شما را قدم‌به‌قدم راهنمایی می‌کند؛ «افزودن سریع» همهٔ اطلاعات را در یک خط می‌گیرد.
[L2223] 🧙 مرحله به مرحله
[L2224] ⚡ افزودن سریع
[L2233] ⚠️ حساب مدیر پیدا نشد
[L2233] ابتدا /start را ارسال کنید.
[L2241] ⚠️ حساب مدیر پیدا نشد
[L2241] ابتدا /start را ارسال کنید.
[L2255] ❌ عملیات لغو شد.
```

**Buttons:**
```
[ 🧙 مرحله به مرحله ] → admin:srvaddw
[ ⚡ افزودن سریع ] → admin:srvaq
```

#### FR()
**File:** `src/lib/bot/admin.ts`

```
[L2292] {emoji} {label} : {typeof value === "number" ? fa(value) : value}
```

#### userLink()
**File:** `src/lib/bot/admin.ts`

```
[L2296] <a href="tg://user?id={esc(u.telegramId)}">{payUserName(u)}</a>
```

#### span()
**File:** `src/lib/bot/admin.ts`

```
[L2306] {fa(m)} دقیقه
[L2308] {fa(Math.floor(m / 60))} ساعت
[L2309] {fa(Math.floor(m / 1440))} روز
```

#### financeSummaryText()
**File:** `src/lib/bot/admin.ts`

```
[L2338] 💰 مالی
[L2339] خلاصه‌ی امروز و وضعیت پرداخت‌ها.
[L2342] 💵
[L2342] فروش امروز
[L2343] 🟡
[L2343] پرداخت در انتظار
[L2343] {nOr(s.pending)} ({mOr(s.pendingAmount)})
[L2344] 👛
[L2344] مجموع کیف پول‌ها
[L2345] 🔁
[L2345] بازگشت وجه این ماه
[L2346] 📈
[L2346] روند ۷ روز اخیر
[L2351] بخشی از اطلاعات الان در دسترس نیست و با «—» نشان داده شده است. چند ثانیه بعد دوباره بروزرسانی کنید.
[L2353] پرداخت‌های در انتظار را زودتر بررسی کنید.
```

#### financeKb()
**File:** `src/lib/bot/admin.ts`

```
[L2399] {KEEP_ROW}💳 پرداخت‌ها
[L2400] 🧾 تراکنش‌ها
[L2403] {KEEP_ROW}👛 کیف پول
[L2404] ↩️ بازگشت وجه
[L2407] {KEEP_ROW}📈 گزارش مالی
[L2408] ⚙️ تنظیمات کارت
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
[L2417] 👛 کیف پول کاربران
[L2418] وضعیت کلی موجودی کیف پول‌های تمام کاربران.
[L2421] 👛
[L2421] مجموع موجودی
[L2422] 💵
[L2422] مجموع واریزی‌های امروز
[L2423] 💵
[L2423] مجموع برداشت‌های امروز
[L2426] برای شارژ یا کسر موجودی یک کاربر خاص، از پروفایل همان کاربر استفاده کنید.
```

#### refundList()
**File:** `src/lib/bot/admin.ts`

```
[L2466] ↩️ بازگشت‌های وجه
[L2467] فهرست سفارش‌هایی که لغو و مبلغشان بازگردانده شده است.
[L2470] 🔁
[L2470] بازگشت این ماه
[L2471] 📄
[L2471] صفحه
[L2471] {fa(page + 1)} از {fa(pages(total, TX_PAGE))}
[L2474] هر بازگشت وجه از طریق لغو سفارش ثبت می‌شود.
[L2477] ℹ️ هنوز بازگشت وجهی ثبت نشده است
[L2480] با لغو اولین سفارش، در همین‌جا نشان داده می‌شود.
[L2488] {KEEP_ROW}{txRowLabel(t)}
```

#### finPager()
**File:** `src/lib/bot/admin.ts`

```
[L2500] ⬅️ قبلی
[L2500] {base}:{page - 1}
[L2501] بعدی ➡️
[L2501] {base}:{page + 1}
[L2502] {KEEP_ROW}{row[0][0]}
```

#### pendingListText()
**File:** `src/lib/bot/admin.ts`

```
[L2510] ⏳ رسیدهای در انتظار
[L2511] ✅ همه‌ی رسیدها بررسی شده‌اند.
[L2513] رسید جدید که برسد، فوراً برای شما اعلان می‌آید.
[L2516] ⏳ رسیدهای در انتظار
[L2517] پرداخت‌هایی که منتظر تأیید شما هستند.
[L2518] 📥
[L2518] تعداد
[L2518] ⏱
[L2518] قدیمی‌ترین
[L2519] برای بررسی، روی رسید بزنید.
```

#### pendingList()
**File:** `src/lib/bot/admin.ts`

```
[L2558] {KEEP_ROW}{p.public_id} · {fa(Number(p.amount_toman))} · {span(new Date(p.created_at))}
```

**Buttons:**
```
[ {KEEP_ROW}{p.public_id} · {fa(Number(p.amount_toman))} · {span(new Date(p.created_at))} ] → admin:pay:{p.id}
```

#### TX_FILTERS()
**File:** `src/lib/bot/admin.ts`

```
[L2570] 🧾 تراکنش‌های امروز
[L2571] 🧾 تراکنش‌های ۷ روز اخیر
[L2572] ✅ تراکنش‌های موفق
[L2573] ❌ تراکنش‌های ناموفق
[L2575] ⏳ تراکنش‌های در انتظار
[L2578] 📆 تراکنش‌های این ماه
```

#### txEmoji()
**File:** `src/lib/bot/admin.ts`

```
[L2582] ✅
[L2584] ⏳
[L2585] ❌
```

#### transactionsSummaryText()
**File:** `src/lib/bot/admin.ts`

```
[L2588] 🧾 تراکنش‌ها
[L2589] مشاهده، جستجو و خروجی گرفتن از تراکنش‌های مالی.
[L2592] 📅
[L2592] امروز
[L2593] 🗓
[L2593] ۷ روز اخیر
[L2594] 📆
[L2594] این ماه
[L2597] برای بررسی دقیق‌تر از فیلتر یا جستجو استفاده کنید.
```

#### transactionsHomeKb()
**File:** `src/lib/bot/admin.ts`

```
[L2603] {KEEP_ROW}📅 امروز
[L2604] 🗓 ۷ روز اخیر
[L2607] {KEEP_ROW}📆 این ماه
[L2608] 🎯 بازه دلخواه
[L2611] {KEEP_ROW}🧮 فیلتر نوع
[L2612] 🔍 جستجو
[L2614] {KEEP_ROW}📤 خروجی
[L2615] {KEEP_ROW}🔙 بازگشت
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
[L2638] 🧾 تراکنش‌های کاربر
[L2641] 🧾 تراکنش‌های بازه دلخواه
[L2661] 🧾 تراکنش‌ها
[L2661] موردی با این فیلتر پیدا نشد.
[L2661] فیلتر یا بازه را عوض کنید.
[L2669] 📄
[L2669] صفحه
[L2669] {fa(page + 1)} از {fa(pages(total))}
[L2670] برای دیدن جزئیات، روی تراکنش بزنید.
[L2675] {KEEP_ROW}{txEmoji(p.status)} {p.public_id} · {fa(Number(p.amount_toman))}
```

**Buttons:**
```
[ {KEEP_ROW}{txEmoji(p.status)} {p.public_id} · {fa(Number(p.amount_toman))} ] → admin:pay:{p.id}
```

#### TX_SEARCH()
**File:** `src/lib/bot/admin.ts`

```
[L2685] 🔍 جستجوی تراکنش
[L2686] شناسه (مثل AX-482917) یا آیدی عددی کاربر را بفرستید.
[L2688] حروف کوچک و بزرگ فرقی ندارد.
```

#### TX_NOT_FOUND()
**File:** `src/lib/bot/admin.ts`

```
[L2691] ⚠️ نتیجه‌ای پیدا نشد
[L2692] شناسه یا آیدی واردشده در سیستم نیست.
[L2694] فرمت درست: AX-482917
```

#### TX_CUSTOM_PROMPT()
**File:** `src/lib/bot/admin.ts`

```
[L2697] 🎯 بازه دلخواه
[L2698] تاریخ شروع و پایان شمسی را در دو خط بفرستید.
[L2700] مثال: ۱۴۰۵/۰۹/۰۱ و در خط بعد ۱۴۰۵/۰۹/۱۲
```

#### cell()
**File:** `src/lib/bot/admin.ts`

```
[L2712] '{text}
[L2713] "{safe.replace(/"/g, '""')}"
```

#### transactionsCsv()
**File:** `src/lib/bot/admin.ts`

```
[L2718] شناسه
[L2718] تاریخ
[L2718] ساعت
[L2718] مبلغ (تومان)
[L2718] وضعیت
[L2718] روش پرداخت
```

#### exportTransactions()
**File:** `src/lib/bot/admin.ts`

```
[L2751] 📤 خروجی تراکنش‌ها
[L2752] هنوز تراکنشی برای خروجی گرفتن ثبت نشده است.
[L2754] پس از ثبت تراکنش دوباره تلاش کنید.
[L2765] 📤 خروجی تراکنش‌ها
[L2766] فهرست تراکنش‌های مالی.
[L2767] 🧾
[L2767] تعداد
[L2768] فایل را برای بررسی تراکنش‌ها نگه دارید.
```

#### REPORT_RANGES()
**File:** `src/lib/bot/admin.ts`

```
[L2777] امروز
[L2778] دیروز
[L2779] ۷ روز
[L2780] این ماه
```

#### revenueReportText()
**File:** `src/lib/bot/admin.ts`

```
[L2795] 📊 گزارش درآمد
[L2796] در این بازه پرداختی ثبت نشده است.
[L2798] بازه‌ی دیگری را امتحان کنید.
[L2802] 📊 گزارش درآمد · {label}
[L2806] 📈
[L2806] درآمد خالص
[L2806] <b>{money(net)}</b>
[L2807] 🛒
[L2807] فروش خرید جدید
[L2808] 🔄
[L2808] فروش تمدید
[L2809] 🎟
[L2809] تخفیف‌های اعمال‌شده
[L2810] ↩️
[L2810] برگشت وجه
[L2810] ‎−{fa(r.refunds)} تومان
[L2811] 🧾
[L2811] تعداد پرداخت موفق
[L2812] 💳
[L2812] شارژ کیف‌پول
[L2813] 🎁
[L2813] پاداش دعوت پرداخت‌شده
[L2818] برای بازه‌ی قبل داده‌ای برای مقایسه نیست.
[L2819] مقایسه با بازه‌ی قبل: ‎{cmp >= 0 ? "+" : "−"}{fa(Math.abs(cmp))}٪
```

#### revenueReport()
**File:** `src/lib/bot/admin.ts`

```
[L2829] 📊 گزارش درآمد
[L2830] بازه‌ی گزارش را انتخاب کنید.
[L2832] درآمد خالص = فروش منهای برگشت وجه.
[L2836] {KEEP_ROW}📅 امروز
[L2837] 🗓 دیروز
[L2840] {KEEP_ROW}📆 ۷ روز
[L2841] 🗓 این ماه
[L2884] {KEEP_ROW}📆 تغییر بازه
[L2895] ⚠️ گزارش ساخته نشد
[L2896] محاسبه با خطا روبه‌رو شد.
[L2898] چند لحظه بعد دوباره تلاش کنید.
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
[L2908] ♻️ سرویس شما تمدید شد
[L2909] سرویس شما توسط مدیریت تمدید شد. ✅
[L2912] 🆔
[L2912] شناسه سرویس
[L2913] ➕
[L2913] مدت تمدید
[L2913] {fa(days)} روز
[L2914] 📅
[L2914] پایان جدید
[L2917] می‌توانید مصرف و جزئیات سرویس را از دکمه‌های زیر ببینید.
```

#### renewalNoticeKb()
**File:** `src/lib/bot/admin.ts`

```
[L2922] {KEEP_ROW}📦 جزئیات سرویس
[L2923] 🔙 بازگشت
```

**Buttons:**
```
[ {KEEP_ROW}📦 جزئیات سرویس ] → service:view:{serviceId}
[ 🔙 بازگشت ] → menu:services
```

#### PAY_LIST_STATUS()
**File:** `src/lib/bot/admin.ts`

```
[L2929] ✅
[L2929] تأییدشده
[L2930] 🟡
[L2930] در انتظار
[L2931] 🔴
[L2931] ردشده
[L2932] 🟡
[L2932] در انتظار رسید
[L2933] ⚪
[L2933] منقضی
```

#### paymentListLabel()
**File:** `src/lib/bot/admin.ts`

```
[L2936] ⚪
[L2937] {e} | {l} | {publicId}
```

#### paymentsListText()
**File:** `src/lib/bot/admin.ts`

```
[L2948] ℹ️ پرداختی ثبت نشده است
[L2951] با ثبت اولین پرداخت کارت‌به‌کارت، در همین‌جا نشان داده می‌شود.
[L2954] 💳 پرداخت‌ها
[L2955] فهرست پرداخت‌های کارت‌به‌کارت کاربران.
[L2958] 🟡
[L2958] در انتظار
[L2959] ✅
[L2959] تأییدشده
[L2960] 🔴
[L2960] ردشده
[L2961] 📄
[L2961] صفحه
[L2961] {fa(page + 1)} از {fa(pages(total))}
[L2964] برای بررسی رسید و تأیید یا رد، روی هر پرداخت بزنید.
```

#### paymentsListKb()
**File:** `src/lib/bot/admin.ts`

```
[L2974] ⬅️ قبلی
[L2974] {base}:{page - 1}
[L2975] بعدی ➡️
[L2975] {base}:{page + 1}
[L2976] {KEEP_ROW}{pager[0][0]}
[L2979] {KEEP_ROW}🟡 در انتظار
[L2980] ✅ تأییدشده
[L2983] {KEEP_ROW}🔴 ردشده
[L2984] همه
[L2987] {KEEP_ROW}{paymentListLabel(p.status, p.public_id)}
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
[L3029] رسید نامعتبر است
[L3030] مبلغ مطابقت ندارد
[L3031] پرداخت نشده
[L3032] رسید تکراری
[L3033] واریز به کارت دیگری
```

#### adminName()
**File:** `src/lib/bot/admin.ts`

```
[L3044] {r.first_name} {r.last_name ?? ""}
```

#### payUserName()
**File:** `src/lib/bot/admin.ts`

```
[L3047] {u.firstName} {u.lastName ?? ""}
```

#### alreadyHandled()
**File:** `src/lib/bot/admin.ts`

```
[L3049] تأیید
[L3049] رد
[L3049] بررسی
[L3055] ⚠️ قبلاً رسیدگی شده
[L3056] این پرداخت را «{reviewer}» در {at} {verb} کرده است.
[L3058] برای جزئیات دوباره وارد شوید.
[L3060] 🧾 جزئیات پرداخت
```

**Buttons:**
```
[ 🧾 جزئیات پرداخت ] → admin:pay:{p.id}
```

#### paymentDetail()
**File:** `src/lib/bot/admin.ts`

```
[L3080] ℹ️ پرداخت پیدا نشد
[L3080] این پرداخت وجود ندارد.
[L3080] شناسهٔ پرداخت را بررسی کنید.
[L3085] ⚪
[L3089] 🧾 جزئیات پرداخت
[L3090] اطلاعات کامل این پرداخت کارت‌به‌کارت.
[L3093] 🆔
[L3093] پرداخت
[L3094] 👤
[L3094] کاربر
[L3095] 💰
[L3095] مبلغ
[L3096] 💳
[L3096] کارت مقصد
[L3096] {esc(card.bank)} · {last4(card.cardNumber)}
[L3097] وضعیت
[L3098] 📅
[L3098] ثبت
[L3099] 📝
[L3099] دلیل
[L3104] رسید را بررسی و تأیید یا رد کنید.
[L3105] برای بررسی سابقه، پروفایل کاربر را ببینید.
[L3111] {KEEP_ROW}✅ تأیید
[L3112] ❌ رد
[L3115] {KEEP_ROW}🖼️ مشاهده رسید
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
[L3125] ℹ️ پرداخت پیدا نشد
[L3125] این پرداخت وجود ندارد.
[L3125] شناسهٔ پرداخت را بررسی کنید.
[L3133] ⚠️ تأیید پرداخت
[L3134] لطفاً جزئیات را بررسی و تأیید کنید.
[L3137] 👤
[L3137] کاربر
[L3138] 💰
[L3138] مبلغ
[L3139] 🧾
[L3139] کد پیگیری
[L3142] با تأیید، مبلغ خودکار به کیف پول کاربر اضافه می‌شود.
[L3145] ✅ بله، تأیید می‌کنم
[L3146] ❌ انصراف
```

**Buttons:**
```
[ ✅ بله، تأیید می‌کنم ] → admin:payokc:{p.id}
[ ❌ انصراف ] → admin:pay:{p.id}
```

#### approvePayment()
**File:** `src/lib/bot/admin.ts`

```
[L3179] ✅ پرداخت تأیید شد
[L3180] مبلغ زیر به کیف پول کاربر اضافه می‌شود.
[L3183] 👤
[L3183] کاربر
[L3184] 💰
[L3184] مبلغ
[L3185] 👛
[L3185] موجودی بعد از شارژ
[L3186] 🕐
[L3186] زمان
[L3190] این عملیات در لاگ ثبت می‌شود.
[L3191] پرداخت ثبت شد ولی پیام به کاربر نرسید؛ موجودی او بدون مشکل شارژ شد.
[L3198] {KEEP_ROW}👤 پروفایل کاربر
```

**Buttons:**
```
[ {KEEP_ROW}👤 پروفایل کاربر ] → admin:u:{p.userId}
```

#### rejectPayment()
**File:** `src/lib/bot/admin.ts`

```
[L3241] ❌ پرداخت رد شد
[L3245] 👤
[L3245] کاربر
[L3246] 💰
[L3246] مبلغ
[L3247] 📝
[L3247] دلیل
[L3250] دلیل برای کاربر ارسال شد.
[L3250] پرداخت رد شد ولی پیام به کاربر نرسید.
[L3260] {KEEP_ROW}👤 پروفایل کاربر
```

**Buttons:**
```
[ {KEEP_ROW}👤 پروفایل کاربر ] → admin:u:{p.userId}
```

#### BANKS()
**File:** `src/lib/bot/admin.ts`

```
[L3267] ملی
[L3268] ملت
[L3269] صادرات
[L3270] پاسارگاد
[L3271] سامان
[L3272] سایر
```

#### maskCard()
**File:** `src/lib/bot/admin.ts`

```
[L3275] •••• {num.slice(-4).replace(/\d/g, (d) => String.fromCharCode(0x06f0 + Number(d)))}
```

#### payConfig()
**File:** `src/lib/bot/admin.ts`

```
[L3284] ⚙️ تنظیمات کارت پذیرنده
[L3285] هنوز کارتی برای دریافت پرداخت ثبت نشده است.
[L3287] با دکمهٔ زیر، کارت خود را ثبت کنید.
[L3289] ➕ ثبت کارت
[L3297] ⚙️ تنظیمات کارت پذیرنده
[L3298] اطلاعات کارت دریافت پرداخت و قوانین سفارش را مدیریت کنید.
[L3301] 💳
[L3301] شماره کارت
[L3302] 👤
[L3302] صاحب کارت
[L3303] 🟢
[L3303] ⚪
[L3303] وضعیت
[L3303] فعال
[L3303] غیرفعال
[L3304] 📉
[L3304] حداقل سفارش
[L3305] 📈
[L3305] حداکثر سفارش
[L3306] ⏳
[L3306] مهلت پرداخت
[L3306] {fa(s.windowMinutes)} دقیقه
[L3309] کاربران این کارت را برای واریز می‌بینند.
[L3313] {KEEP_ROW}✏️ ویرایش کارت
[L3315] ⚪ غیرفعال کردن
[L3316] 🟢 فعال کردن
[L3319] {KEEP_ROW}📉 حداقل
[L3320] 📈 حداکثر
[L3322] ⏳ مهلت پرداخت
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
[L3332] 💳 کارت‌ها
[L3333] کارت‌های دریافت پرداخت.
[L3334] 🔢
[L3334] تعداد
[L3335] یک کارت را انتخاب کنید.
[L3335] هنوز کارتی ثبت نشده است.
[L3339] {c.enabled ? "🟢" : "⚪"} {c.bank} · {last4(c.cardNumber)}
[L3341] ➕ افزودن کارت
```

**Buttons:**
```
[ {c.enabled ? "🟢" : "⚪"} {c.bank} · {last4(c.cardNumber)} ] → admin:card:{c.id}
[ ➕ افزودن کارت ] → admin:cardadd
```

#### cardDetail()
**File:** `src/lib/bot/admin.ts`

```
[L3350] 💳 {esc(c.bank)} · {last4(c.cardNumber)}
[L3351] 💳
[L3351] شماره کارت
[L3352] 👤
[L3352] صاحب کارت
[L3353] 🟢
[L3353] وضعیت
[L3353] فعال
[L3353] غیرفعال
[L3354] 💰
[L3354] دریافتی کل
[L3355] 🧾
[L3355] تعداد پرداخت
[L3359] ✏️ ویرایش
[L3361] ⚪ غیرفعال کردن
[L3362] 🟢 فعال کردن
[L3364] 🗑️ حذف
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
[L3371] ✅ کارت ذخیره شود؟
[L3375] 💳
[L3375] شماره کارت
[L3376] 👤
[L3376] صاحب کارت
[L3377] 🏦
[L3377] بانک
[L3380] بعد از ذخیره، این کارت برای دریافت پرداخت نمایش داده می‌شود.
```

#### bankKb()
**File:** `src/lib/bot/admin.ts`

```
[L3385] ملی
[L3386] ملت
[L3387] صادرات
[L3390] پاسارگاد
[L3391] سامان
[L3392] سایر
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
[L3415] 🖼️ رسید پرداخت
[L3416] 🆔
[L3416] پرداخت
[L3416] 💰
[L3416] مبلغ
[L3440] ❌ رد پرداخت
[L3441] دلیل رد را انتخاب کنید.
[L3443] دلیل انتخاب‌شده مستقیم برای کاربر ارسال می‌شود.
[L3447] {KEEP_ROW}💰 مبلغ مطابقت ندارد
[L3448] 🧾 رسید نامعتبر است
[L3450] {KEEP_ROW}💳 واریز به کارت دیگری
[L3451] ✏️ دلیل دلخواه
[L3469] ⚠️ تأیید رد پرداخت
[L3470] پرداخت زیر رد شود؟ دلیل برای کاربر ارسال می‌شود.
[L3473] 👤
[L3473] کاربر
[L3474] 💰
[L3474] مبلغ
[L3475] 📝
[L3475] دلیل
[L3478] پس از تأیید، این دلیل برای کاربر ارسال می‌شود.
[L3481] ❌ بله، رد کن
[L3482] ↩️ انصراف
[L3495] ✏️ دلیل رد
[L3495] دلیل را بنویسید و بفرستید.
[L3495] حداکثر ۲۰۰ کاراکتر.
[L3523] ⚠️ شارژ کیف‌پول بسته می‌شود
[L3524] با خاموش‌کردن کارت‌به‌کارت، هیچ روشی برای شارژ باقی نمی‌ماند.
[L3526] مطمئن هستید؟
[L3529] {KEEP_ROW}✅ بله، خاموش شود
[L3530] ❌ انصراف
[L3549] 📉 حداقل سفارش
[L3549] حداقل مبلغ سفارش را به تومان بفرستید.
[L3549] مثال: 50000
[L3555] 📈 حداکثر سفارش
[L3555] حداکثر مبلغ سفارش را به تومان بفرستید.
[L3555] مثال: 5000000
[L3562] ⏳ مهلت پرداخت
[L3563] مهلت پرداخت را به دقیقه بفرستید.
[L3565] بین ۵ تا ۱۸۰ دقیقه؛ مثال: 30
[L3581] 💳 شماره کارت
[L3582] شماره‌ی ۱۶ رقمی کارت را بفرستید.
[L3584] با اعداد فارسی یا انگلیسی، بدون فاصله.
[L3594] 💳 شماره کارت
[L3595] شماره‌ی ۱۶ رقمی کارت را بفرستید.
[L3597] با اعداد فارسی یا انگلیسی، بدون فاصله.
[L3611] ⚠️ غیرفعالسازی کارت
[L3612] کارت {esc(card.bank)} · {last4(card.cardNumber)} غیرفعال شود؟ کاربران دیگر نمی‌توانند با این کارت پرداخت کنند.
[L3614] می‌توانید بعداً دوباره فعالش کنید.
[L3617] ⚪ تأیید غیرفعال‌سازی
[L3618] ❌ انصراف
[L3654] ✅ کارت غیرفعال شد
[L3657] تا فعالسازی دوباره، کاربران این کارت را نمی‌بینند.
[L3674] ⚠️ حذف ممکن نیست
[L3675] {fa(open)} پرداخت باز روی این کارت ثبت شده است.
[L3676] ابتدا پرداخت‌ها را بررسی کنید یا کارت را غیرفعال کنید.
[L3686] ⚠️ حذف کارت
[L3687] آیا از حذف کارت {esc(card.bank)} · {last4(card.cardNumber)} مطمئن هستید؟
[L3688] سابقه‌ی پرداخت‌ها حفظ می‌شود.
[L3691] 🗑️ تأیید حذف
[L3692] ❌ انصراف
[L3707] ✅ کارت حذف شد
[L3707] کارت {esc(card.bank)} · {last4(card.cardNumber)} حذف شد.
[L3725] ⌛ زمان عملیات تمام شد
[L3726] دوباره از ثبت کارت شروع کنید.
[L3728] از دکمهٔ «➕ ثبت کارت» دوباره شروع کنید.
[L3730] ➕ ثبت کارت
[L3742] ✅ ذخیره
[L3760] ⌛ زمان عملیات تمام شد
[L3761] دوباره از ثبت کارت شروع کنید.
[L3763] از دکمهٔ «➕ ثبت کارت» دوباره شروع کنید.
[L3765] ➕ ثبت کارت
[L3802] ✅ کارت ذخیره شد
[L3806] 🏦
[L3806] بانک
[L3807] 💳
[L3807] شماره
[L3808] 👤
[L3808] صاحب کارت
[L3811] این کارت از الان برای پرداخت‌های جدید نمایش داده می‌شود.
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
[L3836] یک عدد مثبت بفرستید.
[L3837] حداقل باید کمتر از حداکثر باشد.
[L3838] حداکثر باید بیشتر از حداقل باشد.
[L3839] مهلت باید بین ۵ تا ۱۸۰ دقیقه باشد.
```

#### cardText()
**File:** `src/lib/bot/admin.ts`

```
[L3858] ⚠️ دلیل نامعتبر
[L3858] دلیل باید بین ۱ تا ۲۰۰ کاراکتر باشد.
[L3858] دوباره بفرستید.
[L3877] admin:paynocustom:{m[1]}:{Buffer.from(reason, "utf8").toString("base64")}
[L3882] ⚠️ تأیید رد پرداخت
[L3883] پرداخت زیر رد شود؟ دلیل برای کاربر ارسال می‌شود.
[L3886] 👤
[L3886] کاربر
[L3887] 💰
[L3887] مبلغ
[L3888] 📝
[L3888] دلیل
[L3891] پس از تأیید، این دلیل برای کاربر ارسال می‌شود.
[L3893] ❌ بله، رد کن
[L3893] ↩️ انصراف
[L3907] ⚠️ مقدار نامعتبر
[L3910] دوباره بفرستید، مثال: 30
[L3910] عدد دیگری بفرستید.
[L3928] حداقل سفارش جدید
[L3930] حداکثر سفارش جدید
[L3931] مهلت پرداخت جدید
[L3932] 📉
[L3932] 📈
[L3932] ⏳
[L3936] ✅ تنظیمات ذخیره شد
[L3938] {fa(value)} دقیقه
[L3939] از پرداخت بعدی اعمال می‌شود.
[L3939] از سفارش بعدی اعمال می‌شود.
[L3953] ⚠️ شماره کارت نامعتبر
[L3954] شماره‌ی کارت باید ۱۶ رقم باشد.
[L3956] فقط عدد، بدون فاصله یا خط فاصله.
[L3969] 👤 نام صاحب کارت
[L3970] نام و نام خانوادگی صاحب کارت را بنویسید.
[L3972] دقیقاً مطابق نام ثبت‌شده روی کارت باشد.
[L3996] 🏦 بانک
[L3997] نام بانک را بنویسید یا انتخاب کنید.
[L3999] اگر بانک در لیست نیست، نامش را تایپ کنید.
[L4024] ✅ ذخیره
[L4042] ✅ کارت ذخیره شد
[L4042] نام صاحب کارت تغییر کرد.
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
[L4059] 🧾 مدیریت سفارش‌ها
[L4060] پیگیری و مدیریت سفارش‌های کاربران.
[L4063] 🧾
[L4063] کل سفارش‌ها
[L4064] 💵
[L4064] پرداخت‌شده
[L4065] 🟡
[L4065] در حال پردازش
[L4066] ✅
[L4066] تکمیل‌شده
[L4067] 🔴
[L4067] ناموفق
[L4071] هنوز سفارشی ثبت نشده است.
[L4073] {fa(failed)} سفارش ناموفق نیازمند بررسی است.
[L4075] {fa(proc)} سفارش در حال پردازش است.
[L4076] همه سفارش‌ها با موفقیت پردازش شده‌اند.
[L4080] 📋 همه سفارش‌ها
[L4081] 💵 پرداخت‌شده
[L4084] 🟡 در حال پردازش
[L4085] 🔴 ناموفق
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
[L4093] 📋 همه سفارش‌ها
[L4094] 💵 سفارش‌های پرداخت‌شده
[L4095] 🟡 سفارش‌های در حال پردازش
[L4096] 🔴 سفارش‌های ناموفق
```

#### ordersList()
**File:** `src/lib/bot/admin.ts`

```
[L4112] 🧾 سفارش‌ها
[L4113] فهرست سفارش‌ها، جدیدترین اول.
[L4115] برای مشاهده جزئیات روی هر سفارش بزنید.
[L4115] سفارشی در این بخش وجود ندارد.
```

**Buttons:**
```
[ {orderItemLabel(s.publicId, s.status)} ] → admin:o:{s.id}
```

#### orderDetail()
**File:** `src/lib/bot/admin.ts`

```
[L4134] ℹ️ سفارش پیدا نشد
[L4134] سفارش مورد نظر در سیستم وجود ندارد.
[L4144] 📦 جزئیات سرویس
[L4146] ↩️ لغو و بازگشت وجه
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
[L4160] 🟡
[L4160] در حال پردازش
[L4162] 🔴
[L4162] ناموفق
[L4164] ⚪
[L4164] متوقف
[L4165] ✅
[L4165] تکمیل‌شده
[L4166] ⚪
[L4166] ⚪
[L4166] ثبت نشده
[L4168] 🧾 جزئیات سفارش
[L4169] اطلاعات کامل این سفارش.
[L4172] 🆔
[L4172] شناسه
[L4173] 👤
[L4173] کاربر
[L4173] #{s.userId}
[L4174] 🖥
[L4174] سرور
[L4174] {esc(srv.flag)} {esc(srv.name)}
[L4177] 📶
[L4177] حجم
[L4178] 📅
[L4178] مدت
[L4178] {fa(s.durationDays)} روز
[L4179] 💵
[L4179] مبلغ
[L4179] ثبت نشده
[L4182] پرداخت
[L4185] راه‌اندازی
[L4186]  ({esc(s.provisioningError)})
[L4188] سفارش
[L4192] می‌توانید سفارش را لغو و مبلغ را به کیف پول کاربر برگردانید.
[L4194] این سفارش ناموفق بوده است.
[L4195] این سفارش پردازش شده است.
```

#### RS()
**File:** `src/lib/bot/admin.ts`

```
[L4202] {emoji} {label}: {typeof value === "number" ? fa(value) : value || "—"}
```

#### tkE()
**File:** `src/lib/bot/admin.ts`

```
[L4203] ⚪
```

#### PRIO_E()
**File:** `src/lib/bot/admin.ts`

```
[L4205] ⚪
[L4205] 🟡
[L4205] 🟠
[L4205] 🔴
```

#### prioE()
**File:** `src/lib/bot/admin.ts`

```
[L4206] ⚪
```

#### thisTicket()
**File:** `src/lib/bot/admin.ts`

```
[L4208] 📋 همین درخواست
```

**Buttons:**
```
[ 📋 همین درخواست ] → admin:t:{id}
```

#### TM()
**File:** `src/lib/bot/admin.ts`

```
[L4219] <b>{title.slice(0, space)} {title.slice(space + 1)}</b>
[L4221] <blockquote>{esc(quote)}</blockquote>
```

#### ticketCodeRow()
**File:** `src/lib/bot/admin.ts`

```
[L4225] 🔖
[L4225] کد درخواست
```

#### ticketSavedKb()
**File:** `src/lib/bot/admin.ts`

```
[L4228] 📋 درخواست بعدی
```

**Buttons:**
```
[ 📋 درخواست بعدی ] → admin:tnext
```

#### ticketNotFound()
**File:** `src/lib/bot/admin.ts`

```
[L4231] ⚠️ درخواست یافت نشد
[L4232] این درخواست حذف شده یا قابل دسترس نیست.
[L4234] به فهرست درخواست‌ها برگردید.
```

#### ticketNotFoundKb()
**File:** `src/lib/bot/admin.ts`

```
[L4236] 📋 درخواست‌ها
```

**Buttons:**
```
[ 📋 درخواست‌ها ] → admin:sup
```

#### ticketWaiting()
**File:** `src/lib/bot/admin.ts`

```
[L4241] {fa(minutes)} دقیقه
[L4243] {fa(Math.floor(minutes / 60))} ساعت
[L4244] {fa(Math.floor(minutes / 1440))} روز
```

#### btn()
**File:** `src/lib/bot/admin.ts`

```
[L4253] {tkE(s)} {tkL(s)}
```

**Buttons:**
```
[ {tkE(s)} {tkL(s)} ] → admin:tl:{s}:0
```

#### supportHome()
**File:** `src/lib/bot/admin.ts`

```
[L4256] <b>💬 مرکز پشتیبانی</b>

مدیریت درخواست‌های پشتیبانی کاربران.
یکی از وضعیت‌ها را انتخاب کنید.

💡 در صورت وجود درخواست جدید، اطلاع داده می‌شود.
```

#### tWhen()
**File:** `src/lib/bot/admin.ts`

```
[L4268] ‏{JTIME.format(d)} | {JDATE.format(d)}
```

#### ticketsList()
**File:** `src/lib/bot/admin.ts`

```
[L4280] <b>{tkE(status)} درخواست‌های {tkL(status)}</b>
[L4282] {title}

درخواستی در این وضعیت وجود ندارد.
[L4287] ⬅️ قبلی
[L4287] admin:tl:{status}:{page - 1}
[L4288] ➡️ بعدی
[L4288] admin:tl:{status}:{page + 1}
[L4291] {title}

تعداد: <b>{fa(total)}</b>
صفحه: {fa(page + 1)} از {fa(Math.max(1, Math.ceil(total / TPAGE)))}
[L4295] {t.publicId} | {cut15(nm.get(t.userId) ?? "—")} | {JTIME.format(t.createdAt)}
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
[L4308] ✍️ پاسخ
[L4309] ⏳ در حال بررسی
[L4312] ✅ حل‌شده
[L4313] ⚪ بستن
[L4315] 👤 پروفایل کاربر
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
[L4347] <b>🎫 درخواست {t.publicId}</b>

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
[L4356] ℹ️ درخواست پیدا نشد
[L4356] درخواست مورد نظر در سیستم وجود ندارد.
```

#### userHomeKb()
**File:** `src/lib/bot/admin.ts`

```
[L4357] 🏠 منوی اصلی
```

**Buttons:**
```
[ 🏠 منوی اصلی ] → menu:home
```

#### notifyAdminsNewTicket()
**File:** `src/lib/bot/admin.ts`

```
[L4366] 🎫 درخواست پشتیبانی جدید
[L4367] یک کاربر درخواست پشتیبانی جدید ثبت کرد.
[L4370] 👤
[L4370] کاربر
[L4371] 📌
[L4371] موضوع
[L4372] 📅
[L4372] ثبت
[L4374] <blockquote>{esc(ticket.description.slice(0, 500))}</blockquote>
[L4376] برای پاسخ، از «🎫 پشتیبانی» در پنل مدیریت اقدام کنید.
[L4378] 🎫 مشاهده درخواست
```

**Buttons:**
```
[ 🎫 مشاهده درخواست ] → admin:t:{ticket.id}
```

#### handleTicketUserCallback()
**File:** `src/lib/bot/admin.ts`

```
[L4429] (resolved,closed)
```

#### handleTicketFollowupText()
**File:** `src/lib/bot/admin.ts`

```
[L4464] 

[کاربر - {when(new Date()).replace("\u200F", "")}]: {text.slice(0, 3000)}
[L4480] ✅
[L4481] پیام شما ارسال شد
[L4482] پیام شما به تیم پشتیبانی اضافه شد.
[L4483] 📌 نوع مشکل : {supportEscape(supportType(t.subject, "fa"))}
[L4484] به‌زودی پاسخ داده می‌شود.
```

#### trVol()
**File:** `src/lib/bot/admin.ts`

```
[L4495] {fa(Math.round(gb * 1024))} مگابایت
[L4495] {fa(gb)} گیگابایت
```

#### trialHome()
**File:** `src/lib/bot/admin.ts`

```
[L4506] <b>🎁 تست رایگان</b>
[L4507] <i>تجربه‌ی رایگان برای جذب کاربران جدید</i>
[L4510] 📌 وضعیت: {st.enabled ? "🟢 فعال" : "⚪ غیرفعال"}
[L4511] 📦 حجم: {trVol(st.volumeGb)}
[L4512] ⏳ اعتبار: {fa(st.durationDays)} روز
[L4513] 🌍 سرور: {s ? esc(s.name) : "تعیین نشده"}
[L4514] 📈 تست‌های فعال‌شده: {fa(st.totalClaimed)}
[L4518] برای فعال‌سازی، ابتدا یک سرور تست انتخاب کنید.
[L4520] برای شروع، قابلیت را فعال کنید.
[L4521] برای تغییر تنظیمات، از دکمه‌های زیر استفاده کنید.
[L4525] 🌍 تغییر سرور
[L4526] ✏️ حجم و مدت
[L4528] ⚪ غیرفعال کردن
[L4528] 🟢 فعال کردن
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
[L4540] 🌍 تغییر سرور تست
[L4540] هنوز سروری ثبت نشده است.
[L4543] 🌍 تغییر سرور تست
[L4543] سروری که سرویس‌های تست روی آن ساخته می‌شوند را انتخاب کنید.
[L4546] {s.enabled ? "🟢" : "⚪"} {s.flag} {s.name}
```

**Buttons:**
```
[ {s.enabled ? "🟢" : "⚪"} {s.flag} {s.name} ] → admin:trset:{s.id}
```

#### nt()
**File:** `src/lib/bot/admin.ts`

```
[L4556] 💡 نکته: {t}
```

#### dcValue()
**File:** `src/lib/bot/admin.ts`

```
[L4567] {fa(c.discountValue)}٪
```

#### dcTypeText()
**File:** `src/lib/bot/admin.ts`

```
[L4569] درصدی {fa(v)}٪
[L4569] مبلغ ثابت {money(v)}
```

#### dcExpiry()
**File:** `src/lib/bot/admin.ts`

```
[L4571] بدون انقضا
```

#### dcCap()
**File:** `src/lib/bot/admin.ts`

```
[L4573] ندارد
[L4573] بدون سقف
```

#### dcMin()
**File:** `src/lib/bot/admin.ts`

```
[L4574] بدون حداقل
```

#### dcLimit()
**File:** `src/lib/bot/admin.ts`

```
[L4575] نامحدود
```

#### dcPerUser()
**File:** `src/lib/bot/admin.ts`

```
[L4576] {fa(v)} بار
[L4576] نامحدود
```

#### dcStatus()
**File:** `src/lib/bot/admin.ts`

```
[L4578] ⚪ منقضی
[L4578] 🟢 فعال
[L4578] ⚪ غیرفعال
```

#### DC_CANCEL()
**File:** `src/lib/bot/admin.ts`

```
[L4579] ❌ انصراف
```

**Buttons:**
```
[ ❌ انصراف ] → admin:dccx
```

#### DC_CANCELLED()
**File:** `src/lib/bot/admin.ts`

```
[L4581] ❌ عملیات لغو شد.
[L4582] ↩️ بازگشت
```

**Buttons:**
```
[ ↩️ بازگشت ] → admin:dc
```

#### DC_DASH()
**File:** `src/lib/bot/admin.ts`

```
[L4584] ↩️ داشبورد
```

**Buttons:**
```
[ ↩️ داشبورد ] → admin:dc
```

#### DC_TO_LIST()
**File:** `src/lib/bot/admin.ts`

```
[L4585] ↩️ بازگشت
```

**Buttons:**
```
[ ↩️ بازگشت ] → admin:dcl:l:0
```

#### DC_NOT_FOUND()
**File:** `src/lib/bot/admin.ts`

```
[L4588] ℹ️ کد پیدا نشد
[L4589] این کد تخفیف وجود نداره یا حذف شده.
[L4591] از لیست کدها یکی دیگه رو انتخاب کن.
```

#### DC_EXPIRED_STATE()
**File:** `src/lib/bot/admin.ts`

```
[L4594] ⌛ زمان ساخت تمام شد
[L4595] اطلاعات این مرحله دیگه در دسترس نیست و چیزی ذخیره نشد.
[L4597] از «➕ ساخت کد جدید» دوباره شروع کن.
```

#### DC_ERR()
**File:** `src/lib/bot/admin.ts`

```
[L4602] ❌ کد تکراری
[L4603] کدی با این نام قبلاً ثبت شده.
[L4605] یه متن دیگه بفرست یا «🎲 ساخت تصادفی» رو بزن.
[L4608] ❌ مقدار نامعتبر
[L4609] درصد باید عددی بین ۱ تا ۱۰۰ باشه.
[L4611] عدد رو انگلیسی یا فارسی بفرست، بدون حرف و فاصله.
[L4614] ❌ مقدار نامعتبر
[L4615] مبلغ باید یک عدد مثبت به تومان باشه.
[L4617] عدد رو انگلیسی یا فارسی بفرست، بدون حرف و فاصله.
[L4620] ❌ مقدار نامعتبر
[L4621] مقدار باید یک عدد مثبت باشه.
[L4623] عدد رو انگلیسی یا فارسی بفرست، بدون حرف و فاصله.
[L4626] ❌ تاریخ نامعتبره
[L4627] تاریخ باید در آینده و با فرمت شمسی باشه.
[L4629] مثال درست: 1405/08/15
[L4632] ❌ کد نامعتبر
[L4633] کد فقط می‌تونه حروف انگلیسی و عدد باشه (۳ تا ۲۰ کاراکتر).
[L4635] مثال درست: NEW20
[L4638] ❌ نوع نامعتبر
[L4639] نوع تخفیف باید درصدی یا مبلغ ثابت باشه.
[L4641] یکی از دکمه‌ها رو بزن یا «درصدی» / «ثابت» بفرست.
[L4644] ℹ️ از دکمه‌ها استفاده کن
[L4645] برای این مرحله یکی از دکمه‌های پیام قبلی رو بزن.
[L4647] برای خروج «❌ انصراف» رو بزن.
```

#### DC_PREV()
**File:** `src/lib/bot/admin.ts`

```
[L4790] ⬅️ قبلی
```

**Buttons:**
```
[ ⬅️ قبلی ] → admin:dcwb
```

#### DC_NONE()
**File:** `src/lib/bot/admin.ts`

```
[L4792] انتخاب نشده
```

#### dcValueText()
**File:** `src/lib/bot/admin.ts`

```
[L4794] {fa(v)}٪
[L4794] {fa(v)} تومان
```

#### dcTypeLabel()
**File:** `src/lib/bot/admin.ts`

```
[L4796] درصدی
[L4796] مبلغ ثابت
```

#### dcUsesText()
**File:** `src/lib/bot/admin.ts`

```
[L4797] {fa(v)} بار
[L4797] ♾️ نامحدود
```

#### dcDaysText()
**File:** `src/lib/bot/admin.ts`

```
[L4799] {fa(d.days)} روز
[L4799] ♾️ بدون انقضا
```

#### dcMinText()
**File:** `src/lib/bot/admin.ts`

```
[L4800] {fa(v)} تومان
[L4800] ♾️ بدون حداقل
```

#### dcStepMsg()
**File:** `src/lib/bot/admin.ts`

```
[L4812] 🧭 مرحله: {fa(n)} از {fa(6)}
[L4813] 🎟️ کد: {esc(d.code)}
[L4814] 💰 مقدار: {dcValueText(d.type, d.value)}
[L4816] {hint}
مقدار فعلی: {current}
[L4817] <b>{emoji} {title}</b>

{ask}

{lines.join("\n")}

💡 {tip}
```

#### dcStepView()
**File:** `src/lib/bot/admin.ts`

```
[L4826] 🎟️
[L4827] کد تخفیف
[L4828] کد تخفیف را بفرستید.
[L4831] 🎟️ کد: {DC_NONE}
[L4832] فقط حروف انگلیسی و عدد، مثال: <code>NEWYEAR20</code>
[L4833] <code>{esc(d.code!)}</code>
[L4835] 🎲 ساخت خودکار
[L4840] 🏷️
[L4841] نوع تخفیف
[L4842] نوع تخفیف را انتخاب کنید.
[L4845] 🏷️ نوع: {DC_NONE}
[L4846] درصدی روی کل مبلغ، ثابت یک مبلغ مشخص کم می‌کند.
[L4851] ٪ درصدی
[L4852] 💵 مبلغ ثابت
[L4861] 💰
[L4862] مقدار تخفیف
[L4863] درصد تخفیف را بفرستید.
[L4863] مبلغ تخفیف را به تومان بفرستید.
[L4866] 🏷️ نوع: {dcTypeLabel(d.type)}
[L4866] 💰 مقدار: {DC_NONE}
[L4867] عدد بین ۱ تا ۱۰۰، مثال: <code>20</code>
[L4867] مثال: <code>50000</code>
[L4876] 👥
[L4877] تعداد استفاده
[L4878] کد چند بار قابل استفاده باشد؟
[L4881] 👥 تعداد استفاده: {DC_NONE}
[L4882] مثال: <code>100</code>
[L4885] ♾️ نامحدود
[L4890] ⏳
[L4891] مدت اعتبار
[L4892] کد چند روز معتبر باشد؟
[L4895] ⏳ اعتبار: {DC_NONE}
[L4896] مثال: <code>30</code>
[L4901] ۷ روز
[L4902] ۳۰ روز
[L4903] ♾️ بدون انقضا
[L4911] 🛒
[L4912] حداقل مبلغ خرید
[L4913] حداقل مبلغ سفارش برای استفاده از کد را بفرستید.
[L4916] 🛒 حداقل خرید: {DC_NONE}
[L4917] به تومان، مثال: <code>100000</code>
[L4920] ♾️ بدون حداقل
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
[L4926] ⚠️ فقط حروف انگلیسی و عدد (۳ تا ۲۰ کاراکتر).
[L4927] ⚠️ این کد قبلاً ثبت شده است.
[L4928] ⚠️ عدد بین ۱ تا ۱۰۰ بفرستید.
[L4929] ⚠️ عدد معتبر بفرستید.
[L4930] ℹ️ از دکمه‌های زیر پیام استفاده کنید.
```

#### dcConfirmView()
**File:** `src/lib/bot/admin.ts`

```
[L4965] <b>✅ بررسی نهایی</b>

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
[L4973] ✅ ثبت کد
[L4973] ✏️ ویرایش
```

**Buttons:**
```
[ ✅ ثبت کد ] → admin:dcok
[ ✏️ ویرایش ] → admin:dccf
```

#### dcGo()
**File:** `src/lib/bot/admin.ts`

```
[L5016] admin:dcw:{step}:{ret ? 1 : 0}:{shown}:{dcPack(d)}
```

#### DC_QUICK_FIELDS()
**File:** `src/lib/bot/admin.ts`

```
[L5032] کد
[L5032] نوع
[L5032] مقدار
[L5032] حداقل سفارش
[L5032] ظرفیت
[L5032] انقضا
```

#### DC_QUICK_REASON()
**File:** `src/lib/bot/admin.ts`

```
[L5034] پیام باید ۶ بخش داشته باشه که با | از هم جدا شدن.
[L5035] فقط حروف انگلیسی و عدد، ۳ تا ۲۰ کاراکتر.
[L5036] نوع باید % یا T باشه.
[L5037] درصد باید عددی بین ۱ تا ۱۰۰ باشه.
[L5038] مبلغ باید یک عدد مثبت باشه.
[L5039] مقدار باید عدد یا - باشه.
[L5040] تاریخ باید در آینده و با فرمت شمسی باشه، یا - بفرست.
```

#### dcQuickErrorText()
**File:** `src/lib/bot/admin.ts`

```
[L5091] ❌ خطا در ثبت
[L5092] خط {fa(e.field)} ({DC_QUICK_FIELDS[e.field - 1]}): {e.reason}
[L5094] پیام رو اصلاح کن و دوباره بفرست.
```

#### DC_QUICK_PROMPT()
**File:** `src/lib/bot/admin.ts`

```
[L5097] ⚡ ساخت سریع
[L5098] اطلاعات رو با | جدا کن و در یک پیام بفرست:
<code>کد | نوع | مقدار | حداقل سفارش | ظرفیت | انقضا</code>
[L5099] مثال: <code>NEW20 | % | 20 | 50000 | 200 | 1405/08/15</code>
[L5100] نوع: % برای درصدی و T برای مبلغ ثابت. برای مواردی که نمی‌خوای، - بفرست.
```

#### discountHome()
**File:** `src/lib/bot/admin.ts`

```
[L5109] 🎟 تخفیف‌ها
[L5110] <i>کدهای هدیه برای جذب مشتری و تشویق به خرید</i>
[L5112] 📌 فعال: {fa(st.activeCount)}
[L5113] ⚪ غیرفعال: {fa(st.inactiveCount)}
[L5114] 📊 استفاده‌شده: {fa(st.totalUsages)} بار
[L5115] 💰 مجموع تخفیف: {money(st.totalDiscountedToman)}
[L5117] کدهای منقضی‌شده خودکار غیرفعال می‌شن.
[L5121] ➕ ساخت کد جدید
[L5122] 📋 لیست کدها
```

**Buttons:**
```
[ ➕ ساخت کد جدید ] → admin:dcnew
[ 📋 لیست کدها ] → admin:dcl:l:0
```

#### DC_FILTER()
**File:** `src/lib/bot/admin.ts`

```
[L5130] همه
[L5131] 🟢 فعال
[L5132] ⚪ غیرفعال
```

#### dcListRow()
**File:** `src/lib/bot/admin.ts`

```
[L5135] {dcActive(c) ? "🟢" : "⚪"} {code(c.code)} — {dcValue(c)} — {fa(c.usedCount)}/{c.usageLimit ? fa(c.usageLimit) : "∞"}{dcExpired(c) ? " — منقضی" : ""}
```

#### discountList()
**File:** `src/lib/bot/admin.ts`

```
[L5144] ◀️ قبلی
[L5144] admin:dcl:{kind}:{p - 1}
[L5145] بعدی ▶️
[L5145] admin:dcl:{kind}:{p + 1}
[L5147] 📋 لیست کدها (صفحه {fa(p + 1)} از {fa(total)})
[L5148] 🔎 فیلتر: {label}
[L5149] کدی با این فیلتر وجود نداره.
[L5151] روی هر کد بزن تا جزئیات و مدیریتش باز بشه.
[L5152] از «➕ ساخت کد جدید» در داشبورد یه کد بساز.
[L5159] همه
[L5160] 🟢 فعال
[L5161] ⚪ غیرفعال
[L5163] {dcActive(c) ? "🟢" : "⚪"} {c.code}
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
[L5172] 🎟 کد {esc(c.code)}
[L5175] 📊 نوع: {dcTypeText(c.discountType, c.discountValue)}
[L5176] 🔝 سقف تخفیف: {dcCap(c.discountType, c.maxDiscountToman)}
[L5177] 🛒 حداقل سفارش: {dcMin(c.minOrderToman)}
[L5178] 🔢 استفاده: {fa(c.usedCount)} از {dcLimit(c.usageLimit)}
[L5179] 👤 هر کاربر: {dcPerUser(c.usageLimitPerUser)}
[L5180] ⏳ انقضا: {dcExpiry(c.expiresAt)}
[L5181] 📌 وضعیت: {dcStatus(c)}
[L5183] غیرفعال‌کردن موقتیه و آمار حفظ می‌شه، ولی حذف دائمیه.
```

#### discountDetailKb()
**File:** `src/lib/bot/admin.ts`

```
[L5189] 📊 آمار
[L5190] ✏️ ویرایش
[L5193] ⚪ غیرفعال کردن
[L5193] 🟢 فعال کردن
[L5194] 🗑 حذف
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
[L5213] @{esc(r.username)}
[L5213] #{fa(r.userId)}
```

#### discountStats()
**File:** `src/lib/bot/admin.ts`

```
[L5217] 📊 آمار کد {esc(c.code)}
[L5219] 🔢 تعداد استفاده: <b>{fa(s.count)} بار</b>
[L5220] 💰 مجموع تخفیف داده‌شده: <b>{money(s.discountedToman)}</b>
[L5221] 🛒 مجموع فروش با این کد: <b>{money(s.salesToman)}</b>
[L5225] 🕒 آخرین استفاده‌ها:
[L5227] {who(r)} — {day(r.createdAt)} — {money(r.discountToman)}
[L5228] هنوز استفاده‌ای ثبت نشده.
[L5231] فقط سفارش‌های پرداخت‌شده حساب می‌شن.
[L5233] ↩️ بازگشت
```

**Buttons:**
```
[ ↩️ بازگشت ] → admin:dc1:{c.id}
```

#### DC_FIELD_LABEL()
**File:** `src/lib/bot/admin.ts`

```
[L5239] مقدار
[L5240] سقف
[L5241] حداقل سفارش
[L5242] ظرفیت
[L5243] محدودیت کاربر
[L5244] انقضا
```

#### dcEditMenu()
**File:** `src/lib/bot/admin.ts`

```
[L5248] ✏️ ویرایش کد {esc(c.code)}
[L5249] کدوم بخش رو تغییر بدم؟
[L5251] متن کد و نوع تخفیف قابل تغییر نیستن.
[L5255] 💰 مقدار
[L5256] 🔝 سقف
[L5259] 🛒 حداقل سفارش
[L5260] 🔢 ظرفیت
[L5263] 👤 محدودیت کاربر
[L5264] ⏳ انقضا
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
[L5285] درصد جدید رو بفرست (۱ تا ۱۰۰):
[L5286] مبلغ جدید رو به تومان بفرست:
[L5288] سقف جدید تخفیف رو به تومان بفرست:
[L5290] حداقل مبلغ سفارش رو به تومان بفرست:
[L5292] ظرفیت کل جدید رو بفرست:
[L5294] هر کاربر چند بار بتونه استفاده کنه؟
[L5295] مدت اعتبار جدید رو انتخاب کن یا تاریخ شمسی بفرست:
[L5298] مثال درست: 1405/08/15
[L5300] استفاده‌های قبلی تغییری نمی‌کنن.
[L5301] عدد رو انگلیسی یا فارسی بفرست، بدون حرف و فاصله.
[L5302] ❌ انصراف
[L5306] ♾ بدون سقف
[L5308] 0️⃣ بدون حداقل
[L5310] ♾ نامحدود
[L5314] 1 بار
[L5315] 2 بار
[L5316] 3 بار
[L5317] ♾ نامحدود
[L5324] ۷ روز
[L5325] ۳۰ روز
[L5326] ♾ بدون انقضا
[L5333] ✏️ ویرایش {DC_FIELD_LABEL[f]}
[L5334] 🎟 کد: {code(c.code)}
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
[L5380] ✅ ویرایش انجام شد
[L5381] {DC_FIELD_LABEL[f]} کد {code(c.code)} به {dcFieldCurrent(c, f)} تغییر کرد.
[L5383] استفاده‌های قبلی تغییری نمی‌کنن.
[L5385] ↩️ بازگشت
```

**Buttons:**
```
[ ↩️ بازگشت ] → admin:dc1:{c.id}
```

#### dcCreatedView()
**File:** `src/lib/bot/admin.ts`

```
[L5389] ✅ کد ساخته شد
[L5390] کد {code(c.code)} فعال شد و آماده‌ی استفاده‌ست.
[L5392] متن کد رو برای مشتری‌ها بفرست.
[L5396] 📋 لیست کدها
[L5397] ➕ ساخت کد دیگر
```

**Buttons:**
```
[ 📋 لیست کدها ] → admin:dcl:l:0
[ ➕ ساخت کد دیگر ] → admin:dcnew
```

#### no()
**File:** `src/lib/bot/admin.ts`

```
[L5417] ⚠️ حساب مدیر پیدا نشد
[L5417] ابتدا /start را ارسال کنید.
```

#### gone()
**File:** `src/lib/bot/admin.ts`

```
[L5423] ➕ ساخت کد جدید
```

**Buttons:**
```
[ ➕ ساخت کد جدید ] → admin:dcnew
```

#### discountRoute()
**File:** `src/lib/bot/admin.ts`

```
[L5542] ℹ️ عملیات تکراری
[L5543] این کد قبلاً ثبت شده یا پیش‌نویسش پیدا نشد.
[L5545] از داشبورد وضعیت کدها رو ببین.
[L5564] ❌ خطا در ثبت
[L5565] ذخیره‌ی کد تخفیف انجام نشد.
[L5567] دوباره تلاش کن؛ اطلاعات واردشده حفظ شده.
[L5569] 🔁 تلاش دوباره
[L5577] <b>✅ کد تخفیف ساخته شد</b>

🎟️ کد: <code>{esc(dc.code)}</code>
💰 مقدار: {dcValueText(input.discountType, input.discountValue)}

💡 کد را به کاربران بدهید تا هنگام خرید وارد کنند.
[L5579] 🎟️ ساخت کد دیگر
[L5580] ↩️ بازگشت
[L5653] ❌ کد منقضی شده
[L5654] کد {code(dc.code)} منقضی شده و فعال نمی‌شه.
[L5656] اول از «✏️ ویرایش» تاریخ انقضا رو تمدید کن.
[L5658] ⏳ ویرایش انقضا
[L5658] ↩️ بازگشت
[L5668] ⚠️ غیرفعال کردن کد
[L5669] آیا از غیرفعال کردن کد {code(dc.code)} مطمئنی؟
[L5671] کاربران دیگه نمی‌تونن این کد رو استفاده کنن؛ هر وقت خواستی دوباره فعالش کن.
[L5674] ⚪ تأیید غیرفعال‌سازی
[L5675] ❌ انصراف
[L5707] ⚠️ حذف کد {esc(dc.code)}
[L5708] مطمئنی می‌خوای این کد رو حذف کنی؟
[L5710] حذف قابل بازگشت نیست. اگه فقط می‌خوای موقتاً کار نکنه، «غیرفعال کردن» بهتره.
[L5713] ✅ بله، حذف کن
[L5714] ❌ انصراف
[L5729] ✅ کد حذف شد
[L5730] کد {code(dc?.code ?? "")} برای همیشه حذف شد.
[L5732] سوابق استفاده‌های قبلی در گزارش‌ها باقی می‌مونه.
[L5734] 📋 لیست کدها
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
[L5817] ➕ ساخت کد جدید
```

**Buttons:**
```
[ ➕ ساخت کد جدید ] → admin:dcnew
```

#### thankYouHome()
**File:** `src/lib/bot/admin.ts`

```
[L5824] 🎉 پیام تشکر بعد از خرید
[L5825] مدیریت پیامی که بعد از هر خرید موفق برای کاربر ارسال می‌شود.
[L5828] 🖼️
[L5828] تصویر
[L5828] تنظیم شده
[L5828] تنظیم نشده
[L5829] 📝
[L5829] متن
[L5829] تنظیم شده
[L5829] تنظیم نشده
[L5830] 🟢
[L5830] ⚪
[L5830] وضعیت
[L5830] فعال
[L5830] غیرفعال
[L5833] برای ویرایش، روی دکمه مربوطه بزنید.
[L5837] 🖼️ تغییر تصویر
[L5838] 📝 ویرایش متن
[L5841] 👁️ پیش‌نمایش
[L5842] ⚪ غیرفعال کردن
[L5842] 🟢 فعال کردن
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
[L5870] ⚠️ متن بیش از حد طولانی است
[L5871] وقتی تصویر فعال است، حداکثر {fa(CAPTION_LIMIT)} کاراکتر مجاز است.
[L5873] متن را کوتاه‌تر کنید یا تصویر را حذف کنید.
[L5881] ✅ تصویر بروزرسانی شد
[L5881] تصویر پیام تشکر تغییر کرد.
```

#### broadcastKb()
**File:** `src/lib/bot/admin.ts`

```
[L5889] 📢 ارسال اعلان
[L5890] 📊 گزارش ارسال
```

**Buttons:**
```
[ 📢 ارسال اعلان ] → admin:bcnew
[ 📊 گزارش ارسال ] → admin:bcrep
```

#### statusLabel()
**File:** `src/lib/bot/admin.ts`

```
[L5895] فعال
[L5895] غیرفعال
```

#### growthText()
**File:** `src/lib/bot/admin.ts`

```
[L5904] 🎯 تشویقی
[L5905] ابزارهایی برای جذب مشتری جدید و ترغیب او به خرید.
[L5908] 🎟 کدهای تخفیف فعال: {fa(v.activeCodes)} کد
[L5909] 🧪 تست رایگان: {statusLabel(v.trialEnabled)}
[L5910] 🎁 دعوت دوستان: {statusLabel(v.referralEnabled)}
[L5913] با دعوت، تخفیف و تست رایگان، مشتری بیشتری جذب کنید.
```

#### commsText()
**File:** `src/lib/bot/admin.ts`

```
[L5923] 📣 اطلاع‌رسانی
[L5924] پیام‌هایی که کاربران از ربات شما می‌بینند را از این‌جا بسازید و به‌روزرسانی کنید.
[L5927] 🎉 پیام تشکر: {statusLabel(v.thankYouEnabled)}
[L5928] 📢 آخرین اعلان: {v.lastBroadcast ? ago(v.lastBroadcast, now) : "هنوز ارسال نشده"}
[L5929] 📌 عضویت اجباری: {statusLabel(v.forcedEnabled)}
[L5932] لحن و ظاهر این پیام‌ها، تصویر ربات شما نزد مشتریان است.
```

#### growthHome()
**File:** `src/lib/bot/admin.ts`

```
[L5953] 🎟 تخفیف‌ها
[L5954] 🧪 تست رایگان
[L5956] 🎁 دعوت دوستان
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
[L5984] 🎉 پیام تشکر
[L5985] 📢 اعلان همگانی
[L5987] 📌 عضویت اجباری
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
[L6007] 📢 مرکز اعلان‌ها
[L6008] ارسال پیام همگانی به کاربران ربات.
[L6011] 📢
[L6011] اعلان‌های ارسال‌شده امروز
[L6012] 👤
[L6012] دریافت‌کنندگان
[L6013] ❌
[L6013] ناموفق
[L6016] ارسال همگانی پس از تأیید شما شروع می‌شود.
```

#### AUD()
**File:** `src/lib/bot/admin.ts`

```
[L6022] همه کاربران
[L6022] دارای سرویس
[L6022] بدون سرویس
```

#### RL()
**File:** `src/lib/bot/admin.ts`

```
[L6039] {emoji} {label}: {value}
```

#### onOff()
**File:** `src/lib/bot/admin.ts`

```
[L6040] 🟢
[L6040] ⚪
```

#### refAmountPrompt()
**File:** `src/lib/bot/admin.ts`

```
[L6043] ⚠️ مبلغ نامعتبر
[L6043] ✏️ مبلغ پاداش
[L6044] مبلغ واردشده قابل قبول نیست.
[L6044] مبلغ جدید را به تومان بفرستید.
[L6045] 🎁
[L6045] مبلغ فعلی
[L6046] مبلغ غیرمنفی به تومان؛ صفر بدون پاداش.
```

#### referralsHome()
**File:** `src/lib/bot/admin.ts`

```
[L6054] 🎁 سیستم دعوت
[L6055] آمار دعوت کاربران و پاداش‌ها.
[L6058] برنامه‌ی پاداش
[L6058] فعال
[L6058] غیرفعال
[L6059] 🎁
[L6059] پاداش هر دعوت
[L6060] 👤
[L6060] کل دعوت‌ها
[L6061] ✅
[L6061] پاداش پرداخت‌شده
[L6062] ⏳
[L6062] بدون پاداش
[L6063] 💰
[L6063] مجموع پاداش
[L6066] پاداش هنگام عضویت دوست، خودکار به کیف پول دعوت‌کننده اضافه می‌شود.
[L6070] 👤 دعوت‌کنندگان
[L6071] 💵 پاداش‌ها
[L6073] ⚙️ تنظیمات پاداش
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
[L6084] ⚙️ تنظیمات پاداش
[L6085] مبلغ و وضعیت برنامه‌ی پاداش دعوت.
[L6088] وضعیت
[L6088] فعال
[L6088] غیرفعال
[L6089] 🎁
[L6089] مبلغ پاداش
[L6090] 👤
[L6090] شرط پرداخت
[L6090] عضویت دوست
[L6093] پاداش هنگام عضویت دوست با لینک دعوت، فقط یک بار و خودکار پرداخت می‌شود.
[L6097] ✏️ تغییر مبلغ پاداش
[L6098] ⚪ غیرفعال کردن
[L6098] 🟢 فعال کردن
```

**Buttons:**
```
[ ✏️ تغییر مبلغ پاداش ] → admin:refsetamt
[ {st.enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} ] → admin:refsettgl
```

#### KEYCAP()
**File:** `src/lib/bot/admin.ts`

```
[L6105] 🔟
```

#### row()
**File:** `src/lib/bot/admin.ts`

```
[L6118] 🟢
[L6118] 🔴
[L6118] فعال
[L6118] غیرفعال
```

#### securityHome()
**File:** `src/lib/bot/admin.ts`

```
[L6122] 🔐 امنیت
[L6123] وضعیت تنظیمات امنیتی سیستم.
[L6126] احراز هویت مدیر
[L6127] بررسی Telegram ID
[L6128] ثبت فعالیت‌ها
[L6129] اطلاعات حساس
[L6131] 🟢
[L6131] 🔴
[L6131] وضعیت کلی
[L6131] ایمن
[L6131] نیازمند بررسی
[L6134] همه تنظیمات امنیتی در وضعیت مطلوب هستند.
[L6135] برخی تنظیمات امنیتی نیازمند بررسی هستند.
[L6139] 🔎 بررسی امنیت
[L6140] 📋 فعالیت مدیر
```

**Buttons:**
```
[ 🔎 بررسی امنیت ] → admin:secchk
[ 📋 فعالیت مدیر ] → admin:audit:0
```

#### securityCheck()
**File:** `src/lib/bot/admin.ts`

```
[L6151] رمز وب‌هوک
[L6152] کلید رمزگذاری
[L6158] 🔎 بررسی امنیت
[L6159] نتیجه بررسی تنظیمات حساس.
[L6160] ✅
[L6160] ❌
[L6160] تنظیم شده
[L6160] تنظیم نشده
[L6161] همه موارد به‌درستی تنظیم شده‌اند.
[L6161] موارد تنظیم‌نشده را تکمیل کنید.
```

**Buttons:**
```
[ 🔄 بروزرسانی ] → admin:secchk
```

#### target()
**File:** `src/lib/bot/admin.ts`

```
[L6180]  · کاربر {code(x.target_id)}
[L6181]  · {code(String(x.target_id).slice(0, 8))}
```

#### auditPage()
**File:** `src/lib/bot/admin.ts`

```
[L6183] 📅 {shortWhen(new Date(x.created_at))} · {esc(x.action)}{target(x)}
[L6188] 📋 فعالیت مدیر
[L6189] گزارش ثبت فعالیت‌های حساس.
[L6190] 📄
[L6190] صفحه
[L6190] {fa(page + 1)} از {fa(pages(total))}
[L6191] فعالیتی ثبت نشده است.
```

#### GENERIC_ERROR()
**File:** `src/lib/bot/admin.ts`

```
[L6224] ❌ عملیات انجام نشد
[L6225] خطایی در پردازش درخواست رخ داد.
[L6227] لطفاً دوباره تلاش کنید.
```

#### ask()
**File:** `src/lib/bot/admin.ts`

```
[L6240] ⚠️ حساب مدیر پیدا نشد
[L6240] ابتدا /start را ارسال کنید.
```

#### route()
**File:** `src/lib/bot/admin.ts`

```
[L6317] ⚠️ غیرفعال کردن پشتیبانی
[L6318] آیا مطمئنید؟ کاربران دیگر دکمهٔ «ارتباط با پشتیبانی» را نمی‌بینند.
[L6319] 👤
[L6319] آیدی فعلی
[L6319] تنظیم نشده
[L6320] هر وقت می‌توانید دوباره فعالش کنید.
[L6322] ⚪ تأیید غیرفعال‌سازی
[L6348] 🔎 جست‌وجو
[L6348] نوع جست‌وجو را انتخاب کنید.
[L6351] 👥 کاربر
[L6352] 📦 سرویس / سفارش
[L6360] ❌ عملیات لغو شد
[L6360] هیچ تغییری اعمال نشد.
[L6372] 🚪 خروج از پنل
[L6373] از پنل مدیریت خارج شدید.
[L6375] برای ورود دوباره از دستور /admin استفاده کنید.
[L6410] 🧾 تراکنش‌های کاربر
[L6411] فهرست تراکنش‌های {payUserName(u)}.
[L6435] ✅ زبان تغییر کرد
[L6435] زبان کاربر بروزرسانی شد.
[L6436] 🌐
[L6436] زبان جدید
[L6436] فارسی
[L6448] ✉️ ارسال پیام به کاربر
[L6449] متن پیام برای {payUserName(u)} را ارسال کنید.
[L6451] پیام با عنوان «پیام از مدیریت ApexNet» ارسال می‌شود.
[L6464] ⚠️ عملیات ممکن نیست
[L6465] این عملیات برای این کاربر قابل انجام نیست.
[L6467] مسدودسازی مدیر سیستم امکان‌پذیر نیست.
[L6477] ⚠️ مسدود کردن کاربر
[L6478] آیا از مسدودسازی {payUserName(u)} مطمئن هستید؟
[L6480] کاربر مسدود دیگر به ربات دسترسی نخواهد داشت.
[L6482] 🚫 تأیید مسدودسازی
[L6488] 🔓 رفع مسدودی کاربر
[L6489] آیا از رفع مسدودی {payUserName(u)} مطمئن هستید؟
[L6491] کاربر دوباره به ربات دسترسی خواهد داشت.
[L6493] 🔓 تأیید رفع مسدودی
[L6505] ⚠️ عملیات ممکن نیست
[L6506] این عملیات برای این کاربر قابل انجام نیست.
[L6508] مسدودسازی مدیر سیستم امکان‌پذیر نیست.
[L6533] ⚠️ حساب مسدود شد
[L6533] حساب ApexNet شما توسط مدیریت مسدود شد.
[L6534] ✅ حساب فعال شد
[L6534] حساب ApexNet شما دوباره فعال شد.
[L6539] ✅ عملیات انجام شد
[L6539] وضعیت کاربر بروزرسانی شد.
[L6542] ⚪
[L6542] 🟢
[L6543] وضعیت جدید
[L6544] مسدود
[L6544] فعال
[L6559] ➕ افزایش موجودی
[L6559] ➖ کاهش موجودی
[L6560] مبلغ را به تومان ارسال کنید.
[L6561] 💵
[L6561] نمونه
[L6562] فقط عدد مثبت پذیرفته می‌شود؛ ارقام فارسی و عربی هم مجازند.
[L6575] admin-adjust:{d}
[L6576] Admin wallet credit
[L6576] Admin wallet debit
[L6583] ℹ️ عملیات تکراری
[L6583] این عملیات قبلاً انجام شده است.
[L6590] ⚠️ موجودی کافی نیست
[L6591] موجودی کاربر برای این کاهش کافی نیست.
[L6593] مبلغ کمتری وارد کنید.
[L6608] 👛 موجودی کیف پول تغییر کرد
[L6608] موجودی کیف پول شما توسط مدیریت بروزرسانی شد.
[L6611] ➕
[L6611] ➖
[L6612] مبلغ افزایش
[L6612] مبلغ کاهش
[L6615] 👛
[L6615] موجودی جدید
[L6623] <b>🧾 رسید افزایش موجودی</b>
[L6623] <b>🧾 رسید کاهش موجودی</b>
[L6627] 👤
[L6627] کاربر
[L6627] <b>{payUserName(u)}</b>
[L6628] 🆔
[L6628] شناسه
[L6629] 💵
[L6629] مبلغ
[L6630] 👛
[L6630] موجودی قبل
[L6631] 💎
[L6631] موجودی بعد
[L6631] <b>{money(r.after)}</b>
[L6632] 🕒
[L6632] زمان
[L6632] ‏{JTIME.format(now)} | {JDATE.format(now)}
[L6633] ✅
[L6633] وضعیت
[L6633] موفق
[L6636] این تغییر در تاریخچه‌ی کاربر ثبت شد.
[L6682] ⏳ در حال دریافت اطلاعات از 3X-UI
[L6682] سرور {esc(x.srv.name)}
[L6689] ⚠️ کلاینت پیدا نشد
[L6690] کلاینت این سرویس در 3X-UI پیدا نشد.
[L6692] ممکن است کلاینت از پنل حذف شده باشد.
[L6703] 🔄 بروزرسانی
[L6711] ✅ همگام‌سازی انجام شد
[L6711] اطلاعات سرویس {code(x.s.publicId)} با 3X-UI همگام شد.
[L6720] 🔗 وضعیت 3X-UI
[L6720] وضعیت کلاینت سرویس {code(x.s.publicId)} در پنل.
[L6722] 🟢
[L6722] اتصال
[L6722] برقرار
[L6723] 📧
[L6723] ایمیل کلاینت
[L6724] 📡
[L6725] 🟢
[L6725] ⌛
[L6725] وضعیت کلاینت
[L6725] فعال
[L6725] منقضی
[L6748] ♻️ تمدید سرویس
[L6749] مدت تمدید سرویس {code(s.publicId)} را انتخاب کنید.
[L6751] تمدید توسط مدیر رایگان است.
[L6755] ۷ روز
[L6756] ۳۰ روز
[L6759] ۶۰ روز
[L6760] ۹۰ روز
[L6774] ♻️ تأیید تمدید
[L6775] لطفاً جزئیات را بررسی و تأیید کنید.
[L6778] 🆔
[L6778] سرویس
[L6779] 📅
[L6779] مدت تمدید
[L6779] {fa(num(c))} روز
[L6780] 💵
[L6780] هزینه
[L6780] رایگان (مدیر)
[L6783] تمدید در 3X-UI و دیتابیس اعمال می‌شود.
[L6785] ✅ تأیید تمدید
[L6799] سرور این سرویس در دسترس نیست.
[L6800] ⏳ در حال تمدید سرویس
[L6800] لطفاً چند لحظه صبر کنید.
[L6804] کلاینت در 3X-UI پیدا نشد یا اتصال برقرار نشد.
[L6815] 3X-UI تغییر تاریخ را تأیید نکرد.
[L6841] ✅ سرویس تمدید شد
[L6841] تمدید با موفقیت انجام شد.
[L6843] 🆔
[L6843] سرویس
[L6844] 📅
[L6844] مدت تمدید
[L6844] {fa(num(c))} روز
[L6845] 📅
[L6845] پایان جدید
[L6861] ⚠️ توقف سرویس
[L6862] آیا از توقف سرویس {code(s.publicId)} مطمئن هستید؟
[L6864] کلاینت از 3X-UI حذف می‌شود و کاربر دسترسی نخواهد داشت.
[L6866] 🚫 تأیید توقف
[L6872] ⚠️ حذف سرویس
[L6873] آیا از حذف سرویس {code(s.publicId)} مطمئن هستید؟
[L6875] این عملیات غیرقابل بازگشت است.
[L6877] 🗑️ تأیید حذف
[L6886] ⏳ در حال حذف کلاینت از 3X-UI
[L6886] لطفاً چند لحظه صبر کنید.
[L6907] ✅ سرویس متوقف شد
[L6907] سرویس {code(x.s.publicId)} متوقف و کلاینت آن حذف شد.
[L6932] ✅ سرویس حذف شد
[L6932] سرویس {code(x.s.publicId)} از ApexNet و 3X-UI حذف شد.
[L6954] ⏳ در حال تست اتصال سرورها
[L6954] لطفاً چند لحظه صبر کنید.
[L6961] 🩺 سلامت سرورها
[L6962] نتیجه تست اتصال زنده همه سرورها.
[L6963] 🟢
[L6963] 🔴
[L6963] قطع
[L6965] هنوز سروری ثبت نشده است.
[L6967] سرورهای قطع را بررسی کنید.
[L6968] همه سرورها متصل هستند.
[L6982] ⏳ در حال همگام‌سازی سرورها
[L6982] {fa(svcs.length)} سرویس فعال بررسی می‌شود.
[L7013] ⚠️ همگام‌سازی سرورها انجام شد
[L7013] ✅ همگام‌سازی سرورها انجام شد
[L7014] مصرف سرویس‌های فعال از 3X-UI بروزرسانی شد.
[L7015] ✅
[L7015] موفق
[L7015] ❌
[L7015] ناموفق
[L7017] برای سرویس‌های ناموفق، اتصال سرور را بررسی کنید.
[L7018] همه سرویس‌ها با موفقیت همگام شدند.
[L7034] 👤 کاربران سرور
[L7035] کاربرانی که روی این سرور سرویس دارند.
[L7036] 🔢
[L7036] تعداد کل
[L7038] برای مشاهده پروفایل روی نام کاربر بزنید.
[L7039] هنوز کاربری روی این سرور سرویس ندارد.
[L7063] 🔗 پنل 3X-UI
[L7064] داده‌های زنده پنل سرور {esc(s.name)}.
[L7066] برای بروزرسانی اطلاعات از دکمه همگام‌سازی استفاده کنید.
[L7070] 📡 Inbounds
[L7071] 👤 Clients
[L7074] 📶 Traffic
[L7075] 🧪 تست اتصال
[L7091] ⏳ در حال تست اتصال
[L7091] سرور {esc(s.name)}
[L7098] ✅ اتصال سالم است
[L7099] نتیجه تست اتصال سرور {esc(s.name)}.
[L7100] 🟢
[L7100] وضعیت
[L7100] متصل
[L7100] ⏱️
[L7100] زمان پاسخ
[L7101] سرور آماده استفاده است.
[L7103] 🔄 همگام‌سازی
[L7109] ❌ اتصال برقرار نشد
[L7110] نتیجه تست اتصال سرور {esc(s.name)}.
[L7111] 🔴
[L7111] وضعیت
[L7111] قطع
[L7112] آدرس، نام کاربری و رمز پنل را بررسی کنید.
[L7131] ⚠️ غیرفعال کردن فروش
[L7132] آیا از غیرفعال کردن فروش روی سرور {esc(s.name)} {esc(s.flag)} مطمئنید؟
[L7135] سرویس‌های فعلی این سرور تحت تأثیر قرار نمی‌گیرند؛ هر وقت می‌توانید دوباره فعالش کنید.
[L7139] ⚪ تأیید غیرفعال‌سازی
[L7140] ❌ انصراف
[L7155] ✅ فروش فعال شد.
[L7172] ✅ فروش غیرفعال شد.
[L7203] 🟢 سرویس اشتراک سالم است
[L7203] Subscription Service پنل پاسخ داد.
[L7204] 🔗
[L7204] آدرس
[L7207] 🔴 سرویس اشتراک پاسخ نمی‌دهد
[L7208] لینک‌های اشتراک کاربران کار نخواهند کرد.
[L7209] 🔗
[L7209] آدرس
[L7209] ⚠️
[L7209] خطا
[L7210] Subscription را در تنظیمات پنل فعال کنید و دامنه/پورت/مسیر را بررسی کنید.
[L7224] ⚠️ لینک اشتراک ثبت نشده
[L7224] برای این سرویس لینک اشتراک ذخیره نشده است.
[L7232] <b>🔗 لینک اشتراک سرویس {esc(s.publicId)}</b>

<code>{esc(s.subscriptionLink)}</code>

💡 برای کپی، روی لینک بزنید و در برنامه به‌عنوان Subscription‏ اضافه کنید.
[L7243] ✅ ارسال شد
[L7243] لینک و QR اشتراک برای کاربر ارسال شد.
[L7250] ❌ ارسال ناموفق بود
[L7251] پیام به کاربر نرسید.
[L7253] ممکن است کاربر ربات را مسدود کرده باشد.
[L7282] ⚠️ این سرور سرویس ثبت‌شده دارد و حذف نمی‌شود.
[L7291] <b>🗑 حذف سرور</b>
[L7292] آیا از حذف سرور {esc(s.name)} {esc(s.flag)} مطمئنید؟
این عمل قابل بازگشت نیست.
[L7295] ✅ بله، حذف شود
[L7296] ❌ خیر
[L7310] ✅ سرور حذف شد.
[L7310] ↩️ بازگشت
[L7316] 🔄 در حال بروزرسانی...
[L7339] 🧮 فیلتر نوع
[L7340] گروه تراکنش‌ها را انتخاب کنید.
[L7342] برای جستجوی دقیق‌تر، وضعیت مورد نظر را انتخاب کنید.
[L7346] {KEEP_ROW}✅ موفق
[L7347] ❌ ناموفق
[L7349] {KEEP_ROW}⏳ در انتظار
[L7364] 🧾 تراکنش‌ها
[L7365] فهرست همه‌ی تراکنش‌های مالی کاربران.
[L7402] ⚠️ لغو سفارش
[L7403] آیا از لغو این سفارش مطمئن هستید؟
[L7406] 🆔
[L7406] سفارش
[L7407] 💵
[L7407] مبلغ برگشتی
[L7410] مبلغ به کیف پول کاربر برمی‌گردد.
[L7412] 🚫 تأیید لغو سفارش
[L7422] ℹ️ سفارش پیدا نشد
[L7422] سفارش مورد نظر در سیستم وجود ندارد.
[L7428] ℹ️ عملیات تکراری
[L7428] این سفارش دیگر در حال پردازش نیست.
[L7449] refund failed
[L7456] ↩️ سفارش لغو شد
[L7456] سفارش شما لغو و مبلغ آن به کیف پول شما برگردانده شد.
[L7457] 💵
[L7457] مبلغ
[L7462] ✅ سفارش لغو شد
[L7462] سفارش لغو و مبلغ به کیف پول کاربر برگردانده شد.
[L7463] 💵
[L7463] مبلغ
[L7512] <b>✍️ پاسخ به درخواست {t.publicId}</b>

متن پاسخ را ارسال کنید.
[L7513] ❌ انصراف
[L7527] 📝 یادداشت داخلی
[L7528] یادداشت را بنویسید. کاربر آن را نمی‌بیند.
[L7530] یادداشت در تاریخچه‌ی درخواست ذخیره می‌شود.
[L7532] ❌ انصراف
[L7545] {tkE(status)} {tkL(status)}
[L7549] ✏️ تغییر وضعیت
[L7550] وضعیت جدید درخواست را انتخاب کنید.
[L7551] وضعیت فعلی
[L7552] با «حل‌شده»، پیام اطلاع‌رسانی برای کاربر ارسال می‌شود.
[L7576] {prioE(priority)} {prioL(priority)}
[L7582] ⚡ اولویت درخواست
[L7583] اولویت جدید را انتخاب کنید.
[L7586] ⚡
[L7586] اولویت فعلی
[L7586] {prioE(t.priority)} {esc(prioL(t.priority))}
[L7588] اولویت فقط برای مدیریت است و کاربر آن را نمی‌بیند.
[L7617] ✅ <b>درخواست {row.public_id} حل شد</b>

اگر مشکل دیگری دارید، یک درخواست جدید ثبت کنید.
[L7618] 🆕 درخواست جدید
[L7635] 📋 وضعیت درخواست پشتیبانی
[L7636] وضعیت درخواست شما تغییر کرد.
[L7639] 📌
[L7639] نوع مشکل
[L7640] وضعیت جدید
[L7643] برای پیگیری از «💬 پشتیبانی» استفاده کنید.
[L7649] <b>✅ وضعیت تغییر کرد</b>

🎫 درخواست: <code>{row.public_id}</code>
📌 وضعیت جدید: {tkE(c ?? "")} {esc(tkL(c ?? ""))}
[L7673] ✅ تغییر ذخیره شد
[L7674] اولویت درخواست به‌روزرسانی شد.
[L7677] ⚡
[L7677] اولویت جدید
[L7677] {prioE(c ?? "")} {esc(prioL(c ?? ""))}
[L7679] می‌توانید درخواست را دوباره بررسی کنید.
[L7715] ✅ سرور تست تغییر کرد
[L7716] 🌍
[L7716] سرور جدید
[L7716] {esc(s.location)} {s.flag}
[L7730] ⚠️ غیرفعال کردن تست رایگان
[L7731] آیا مطمئنید؟ کاربران جدید دیگر تست رایگان نمی‌بینند.
[L7733] هر وقت می‌توانید دوباره فعالش کنید.
[L7735] ⚪ تأیید غیرفعال‌سازی
[L7744] ✅ وضعیت تست رایگان تغییر کرد
[L7745] 🟢 وضعیت جدید: فعال
[L7745] ⚪ وضعیت جدید: غیرفعال
[L7757] ✅ وضعیت تست رایگان تغییر کرد
[L7758] 🟢 وضعیت جدید: فعال
[L7758] ⚪ وضعیت جدید: غیرفعال
[L7767] ✏️ ویرایش حجم و مدت تست
[L7767] مقادیر جدید را در ۲ خط ارسال کنید.
[L7768] 1️⃣ حجم تست (گیگابایت، مثلاً 0.2 برای ۲۰۰ مگابایت): 0.2
[L7768] 2️⃣ مدت اعتبار (روز): 1
[L7776] 🖼️ تغییر تصویر
[L7776] تصویر جدید پیام تشکر را ارسال کنید.
[L7777] 🖼️
[L7777] تصویر فعلی
[L7777] تنظیم شده
[L7777] تنظیم نشده
[L7783] یا تصویر فعلی را حذف کنید:
[L7784] 🗑️ حذف تصویر
[L7792] ✅ تصویر حذف شد
[L7792] پیام تشکر از این پس فقط متنی ارسال می‌شود.
[L7801] 📝 ویرایش متن
[L7802] متن جدید پیام تشکر را ارسال کنید (حداکثر {fa(t.imageFileId ? CAPTION_LIMIT : TEXT_LIMIT)} کاراکتر).
[L7803] متن فعلی:
{esc(t.text.slice(0, 1500)) || "—"}
[L7804] برای پررنگ کردن از **متن** استفاده کنید.
[L7814] ℹ️ متن تنظیم نشده
[L7814] ابتدا متن پیام را وارد کنید.
[L7831] ⚠️ غیرفعال کردن پیام تشکر
[L7832] آیا مطمئنید؟ کاربران دیگر پیام تشکر بعد از خرید را نمی‌بینند.
[L7834] هر وقت می‌توانید دوباره فعالش کنید.
[L7836] ⚪ تأیید غیرفعال‌سازی
[L7859] 👤 انتخاب مخاطب
[L7859] اعلان برای چه گروهی ارسال شود؟
[L7861] 👤
[L7861] همه کاربران
[L7862] 📦
[L7862] دارای سرویس
[L7863] ⚪
[L7863] بدون سرویس
[L7867] 👤 همه کاربران
[L7869] 📦 دارای سرویس
[L7870] ⚪ بدون سرویس
[L7882] 📝 متن اعلان
[L7883] متن اعلان را ارسال کنید.
[L7884] 👤
[L7884] گروه
[L7885] حداکثر ۳٬۰۰۰ کاراکتر مجاز است.
[L7896] ℹ️ عملیات تکراری
[L7896] این اعلان قبلاً ارسال شده یا پیش‌نویس آن پیدا نشد.
[L7900] 📢 اطلاعیه ApexNet
[L7937] ✅ ارسال اعلان پایان یافت
[L7938] گزارش نهایی ارسال:
[L7939] ✅
[L7939] موفق
[L7939] ❌
[L7939] ناموفق
[L7941] ارسال ناموفق معمولاً برای کاربرانی است که ربات را مسدود کرده‌اند.
[L7942] اعلان به همه مخاطبان رسید.
[L7954] ℹ️ متن دیگر در دسترس نیست
[L7954] این پیش‌نمایش منقضی شده؛ دوباره اعلان را بسازید.
[L7958] 📝 متن کامل اعلان
[L7973] 📊 گزارش ارسال
[L7974] آخرین اعلان‌های ارسال‌شده.
[L7978] 📅
[L7980] ✅ {fa(Number(r.details?.sent ?? 0))} · ❌ {fa(Number(r.details?.failed ?? 0))}
[L7984] هنوز اعلانی ارسال نشده است.
[L7999] ابتدا مبلغ پاداش را تعیین کنید.
[L8008] ⚠️ غیرفعال کردن برنامه دعوت
[L8009] آیا مطمئنید؟ دعوت‌های جدید دیگر پاداشی نمی‌گیرند.
[L8011] هر وقت می‌توانید دوباره فعالش کنید.
[L8013] ⚪ تأیید غیرفعال‌سازی
[L8050] 👤 دعوت‌کنندگان
[L8051] فهرست دعوت‌کنندگان بر اساس تعداد دعوت.
[L8054] برای مشاهده پروفایل روی نام دعوت‌کننده بزنید.
[L8055] هنوز دعوتی ثبت نشده است.
[L8059] 👤 {esc(nm.get(id) ?? "#" + id)}: {fa(cnt)} دعوت
[L8092] 💵 پاداش‌ها
[L8093] آخرین پاداش‌های پرداخت‌شده.
[L8096] 🔢
[L8096] تعداد کل
[L8097] 💰
[L8097] مجموع
[L8098] 📄
[L8098] صفحه
[L8098] {fa(page + 1)} از {fa(pages(all.length))}
[L8102] هر ردیف دعوت‌کننده و دوست دعوت‌شده را نشان می‌دهد.
[L8103] هنوز پاداشی پرداخت نشده است.
[L8108] ✅ {first(r.referrer_user_id)} ← {first(r.referred_user_id)} · {fa(Number(r.reward_amount_toman ?? 0))}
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
[L6796] ❌ تمدید انجام نشد
[L6796] بعد از بررسی وضعیت پنل دوباره تلاش کنید.
```

**Buttons:**
```
[ 🔄 تلاش مجدد ] → admin:srenok:{b}:{c}
```

#### progress()
**File:** `src/lib/bot/admin.ts`

```
[L7906] 📢 در حال ارسال اعلان
[L7906] لطفاً تا پایان ارسال منتظر بمانید.
[L7908] 🔢
[L7908] ارسال‌شده
[L7908] {fa(ok + fail)} از {fa(ids.length)}
[L7910] ⏳
[L7911] پیشرفت
[L7912] {fa(ids.length ? Math.floor(((ok + fail) / ids.length) * 100) : 100)}٪
```

#### handleAdminText()
**File:** `src/lib/bot/admin.ts`

```
[L8150] ↩️ بازگشت
[L8169] ⌛ زمان عملیات تمام شد
[L8170] دوباره از ثبت کارت شروع کنید.
[L8172] از دکمهٔ «➕ ثبت کارت» دوباره شروع کنید.
[L8175] ⌛ زمان عملیات تمام شد
[L8176] مهلت ورود اطلاعات به پایان رسید.
[L8178] دوباره از منو شروع کنید.
[L8180] ➕ ثبت کارت
[L8206] c{from}-{to}
[L8211] ⚠️ بازه نامعتبر
[L8212] دو تاریخ معتبر شمسی بفرستید؛ پایان نباید قبل از شروع باشد.
[L8214] مثال: ۱۴۰۵/۰۹/۰۱ و در خط بعد ۱۴۰۵/۰۹/۱۲
[L8256] ✅ مبلغ پاداش بروزرسانی شد
[L8256] 💵
[L8256] مبلغ جدید
[L8264] {KEEP_ROW}🔎 جستجوی دوباره
[L8277] 🔎 تراکنش پیدا شد
[L8279] 🆔
[L8279] شناسه
[L8280] برای دیدن جزئیات روی دکمه بزنید.
[L8282] 🧾 جزئیات تراکنش
[L8294] 🔎 کاربر پیدا شد
[L8296] 🔢
[L8296] آیدی
[L8297] تراکنش‌های این کاربر را ببینید.
[L8299] 🧾 تراکنش‌های کاربر
[L8319] 🔎 جستجوی دوباره
[L8325] ℹ️ کاربری پیدا نشد
[L8326] کاربری با این مشخصات پیدا نشد.
[L8328] مشخصات را بررسی کنید و دوباره جستجو کنید.
[L8337] 🔎 نتایج جستجو
[L8338] کاربران مطابق با مشخصات شما:
[L8339] 🔢
[L8339] تعداد
[L8342] برای ورود به کیف پول روی نام کاربر بزنید.
[L8343] برای مشاهده پروفایل روی نام کاربر بزنید.
[L8349] {u.firstName}{u.lastName ? " " + u.lastName : ""}
[L8372] 🔎 جستجوی دوباره
[L8377] ℹ️ موردی پیدا نشد
[L8378] موردی با این شناسه پیدا نشد.
[L8380] شناسه را بررسی کنید و دوباره جستجو کنید.
[L8388] 🔎 نتایج جستجو
[L8389] موارد مطابق با شناسه‌ی شما:
[L8390] 🔢
[L8390] تعداد
[L8391] برای مشاهده جزئیات روی هر مورد بزنید.
[L8424] 🔎 جستجوی دوباره
[L8429] ℹ️ سرویسی پیدا نشد
[L8430] سرویسی با این مشخصات پیدا نشد.
[L8432] مشخصات را بررسی کنید و دوباره جستجو کنید.
[L8442] 🔎 نتایج جستجو
[L8443] سرویس‌های مطابق با مشخصات شما:
[L8444] 🔢
[L8444] تعداد
[L8445] برای مشاهده جزئیات روی هر سرویس بزنید.
[L8460] ⚠️ مبلغ نامعتبر است
[L8460] فقط عدد مثبت ارسال کنید.
[L8460] 💵
[L8460] نمونه
[L8476] ⚠️ موجودی کافی نیست
[L8477] موجودی کاربر برای این کاهش کافی نیست.
[L8479] مبلغ کمتری وارد کنید.
[L8491] 👛 تأیید اصلاح موجودی
[L8492] لطفاً جزئیات عملیات را بررسی و تأیید کنید.
[L8495] 👤
[L8495] کاربر
[L8496] ➕
[L8496] ➖
[L8496] نوع عملیات
[L8496] افزایش
[L8496] کاهش
[L8497] 💵
[L8497] مبلغ
[L8498] 👛
[L8498] موجودی فعلی
[L8499] 👛
[L8499] موجودی پس از عملیات
[L8502] پس از تأیید، عملیات قابل بازگشت نیست.
[L8504] ✅ تأیید و اعمال
[L8518] ✉️ پیام از مدیریت ApexNet
[L8522] ✅ پیام ارسال شد
[L8522] پیام شما با موفقیت به کاربر رسید.
[L8527] ❌ ارسال پیام ناموفق بود
[L8528] پیام به کاربر نرسید.
[L8530] ممکن است کاربر ربات را مسدود کرده باشد.
[L8543] ⚠️ پیام نامعتبر است.
لطفاً متن پاسخ را ارسال کنید.
[L8544] ❌ انصراف
[L8559] <b>💬 پاسخ پشتیبانی</b>

🎫 درخواست: <code>{t.publicId}</code>

{esc(body)}
[L8564] ✍️ ارسال پیام جدید
[L8565] ✅ مشکلم حل شد
[L8578] ⚠️ ارسال به کاربر ممکن نشد
[L8579] کاربر ربات را مسدود کرده است یا پیام قابل ارسال نیست.
[L8581] پاسخ ذخیره نشد؛ بعداً دوباره تلاش کنید.
[L8601] <b>✅ پاسخ ارسال شد</b>

🎫 درخواست: <code>{t.publicId}</code>
👤 کاربر: <b>{payUserName(u)}</b>
🕒 زمان: {tWhen(new Date())}
📌 وضعیت جدید: 🕐 منتظر کاربر
[L8602] 🎫 مشاهده درخواست
[L8614] ⚠️ یادداشت خالی است
[L8614] ⚠️ پاسخ خالی است
[L8615] لطفاً متن یادداشت را بنویسید.
[L8615] لطفاً متن پاسخ را بنویسید.
[L8617] فقط متن ارسال کنید.
[L8619] ❌ انصراف
[L8633] ✅ یادداشت ذخیره شد
[L8634] یادداشت فقط برای مدیران قابل مشاهده است.
[L8636] می‌توانید به درخواست برگردید.
[L8647] ⚠️ متن بیش از حد طولانی است
[L8648] حداکثر ۳٬۰۰۰ کاراکتر مجاز است.
[L8650] متن را کوتاه‌تر کنید.
[L8664] 📢 پیش‌نمایش اعلان
[L8665] لطفاً متن و مخاطبان را بررسی و تأیید کنید.
[L8668] 👤
[L8668] مخاطب
[L8669] 🔢
[L8669] تعداد دریافت‌کنندگان
[L8670] 📝
[L8670] متن اعلان
[L8673] پس از تأیید، ارسال قابل توقف نیست.
[L8676] ✅ تأیید و ارسال
[L8685] ℹ️ منتظر تأیید
[L8685] برای ادامه از دکمه «✅ تأیید و ارسال» یا «❌ انصراف» استفاده کنید.
[L8694] ⚠️ قیمت نامعتبر است
[L8694] فقط عدد مثبت ارسال کنید.
[L8694] 💵
[L8694] نمونه
[L8715] ✅ قیمت بروزرسانی شد
[L8715] قیمت جدید اعمال شد.
[L8716] 💵
[L8716] قیمت جدید
[L8743] ⚠️ مقادیر نامعتبر است
[L8743] حجم باید عددی بزرگ‌تر از صفر و مدت یک عدد صحیح مثبت باشد.
[L8753] ✅ تنظیمات تست بروزرسانی شد
[L8754] 📦
[L8754] حجم جدید
[L8754] 📅
[L8754] مدت جدید
[L8754] {fa(days)} روز
[L8761] ⚠️ تصویر ارسال نشد
[L8761] لطفاً یک تصویر ارسال کنید.
[L8771] ⚠️ متن بیش از حد طولانی است
[L8773] وقتی تصویر فعال است، حداکثر {fa(CAPTION_LIMIT)} کاراکتر مجاز است.
[L8774] حداکثر {fa(TEXT_LIMIT)} کاراکتر مجاز است.
[L8777] متن را کوتاه‌تر کنید یا تصویر را حذف کنید.
[L8777] متن را کوتاه‌تر کنید.
[L8787] ✅ متن بروزرسانی شد
[L8787] متن پیام تشکر تغییر کرد.
[L8810] تعداد خطوط باید دقیقاً ۴ باشد.
[L8842] ✅ تنظیمات اشتراک ذخیره شد
[L8843] لینک‌های جدید با تنظیمات ثبت‌شده ساخته می‌شوند.
[L8844] 🔗
[L8844] اشتراک
[L8844] ثبت شده ✅
[L8847] Subscription را در پنل فعال کنید؛ تا آن زمان لینک کاربران کار نمی‌کند.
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
[L8806] ⚠️ اطلاعات نامعتبر است
[L8806] ۴ خط را دوباره ارسال کنید.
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
[L33] 💳 افزایش موجودی
[L33] 💳 Add funds
```

**Buttons:**
```
[ 🎁 دعوت دوستان / 🎁 Invite friends ] → menu:referrals
[ {KEEP_ROW}📦 سرویس‌های من / 📦 My services ] → menu:services
[ 🛒 خرید سرویس / 🛍️ Buy service ] → menu:buy
[ {KEEP_ROW}{(fa ? "💳 افزایش موجودی" : "💳 Add funds")} ] → wallet:add
```

#### menuActionFromLabel()
**File:** `src/lib/bot/keyboards.ts`

```
[L58] 📲 راهنمای اتصال
[L59] 🎧 پشتیبانی
[L60] 🪪 حساب کاربری
[L61] 🛍️ خرید سرویس
[L62] 👥 دعوت دوستان
[L63] 🎁 دعوت دوستان
[L64] 👤 حساب کاربری
[L65] 💬 پشتیبانی
[L66] 🎫 پشتیبانی
[L67] 🆓 تست رایگان
```

#### buyUnavailableKeyboard()
**File:** `src/lib/bot/keyboards.ts`

```
[L81] 🔙 منوی اصلی
[L81] 🔙 Main menu
```

**Buttons:**
```
[ {fa ? «🔙 منوی اصلی» : «🔙 Main menu»} ] → menu:home
[ {KEEP_ROW}💬 پشتیبانی / 💬 Support ] → menu:support
```

#### guideKeyboard()
**File:** `src/lib/bot/keyboards.ts`

```
[L89] 📥 دانلود برنامه‌ها
[L89] 📥 Download apps
```

**Buttons:**
```
[ {KEEP_ROW}💬 پشتیبانی / 💬 Support ] → menu:support
[ {fa ? «📥 دانلود برنامه‌ها» : «📥 Download apps»} ] → menu:apps
[ {KEEP_ROW}📦 سرویس‌های من / 📦 My services ] → menu:services
```

#### CLIENT_APPS()
**File:** `src/lib/bot/keyboards.ts`

```
[L96] 🤖 Android
[L97] 🍎 iOS
[L98] 🪟 Windows
[L99] 💻 macOS
```

#### appsKeyboard()
**File:** `src/lib/bot/keyboards.ts`

```
[L108] 🔙 بازگشت
```

**Buttons:**
```
[ {(i % 2 === 0 ? KEEP_ROW : "")}{app.label} ] → URL: {app.url}
[ {language === "fa" ? «🔙 بازگشت» : «↩️ بازگشت / ↩️ Back»} ] → menu:guide
```

#### serverKeyboard()
**File:** `src/lib/bot/keyboards.ts`

```
[L115] {servers[i]!.flag} {servers[i]!.name}
[L117] {second.flag} {second.name}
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
[L127] {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(volume)} {language === "fa" ? "گیگابایت" : "GB"}
[L134] ✏️ حجم دلخواه
[L134] ✏️ Custom volume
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
[L150] {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(days)} {language === "fa" ? "روز" : "days"}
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
[L172] 🗑️ حذف کد تخفیف
[L173] 🗑️ Remove discount code
[L175] 🏷️ اعمال کد تخفیف
[L176] 🏷️ Apply discount code
[L177] {prefix}:discount:remove
[L177] {prefix}:discount:apply
```

**Buttons:**
```
[ {hasDiscount ? «{fa ? «🗑️ حذف کد تخفیف» : «🗑️ Remove discount code»}» : «{fa ? «🏷️ اعمال کد تخفیف» : «🏷️ Apply discount code»}»} ] → {hasDiscount ? «{prefix}:discount:remove» : «{prefix}:discount:apply»}
```

#### reviewKeyboard()
**File:** `src/lib/bot/keyboards.ts`

```
[L186] {KEEP_ROW}{fa ? "✅ تأیید و پرداخت" : "✅ Confirm and pay"}
[L190] {KEEP_ROW}{fa ? "🎟 اعمال کد تخفیف" : "🎟 Apply discount code"}
[L194] {KEEP_ROW}{fa ? "❌ لغو" : "❌ Cancel"}
[L195] 🔙 بازگشت
[L195] 🔙 Back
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
[L214] {first.status === "active" ? "🟢" : "🔴"} {first.isTrial ? "🆓 " : ""}{first.code} {first.flag}
[L219] {second.status === "active" ? "🟢" : "🔴"} {second.isTrial ? "🆓 " : ""}{second.code} {second.flag}
[L230] 🔙 منوی اصلی
[L230] 🔙 Main menu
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
[L241] 🔐 دریافت کانفیگ
[L241] 🔐 Get configuration
[L242] 📱 QR کد
[L242] 📱 QR code
[L244] 📊 مصرف سرویس
[L244] 📊 Service usage
[L246] 🔄 تمدید سرویس
[L246] 🔄 Renew service
[L246] ↩️ بازگشت
[L246] ↩️ Back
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
[L258] {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(duration)} {language === "fa" ? "روز" : "days"}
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
[L279] 🔐 دریافت کانفیگ
[L279] 🔐 Get configuration
[L280] 📱 QR کد
[L280] 📱 QR code
[L282] 📦 سرویس‌های من
[L282] 📦 My services
[L283] 🏠 منوی اصلی
[L283] 🏠 Main menu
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
[L289] ➕ افزایش موجودی
[L289] ➕ Add funds
[L290] 📜 تاریخچه تراکنش‌ها
[L290] 📜 Transaction history
[L293] 🔙 منوی اصلی
[L293] 🔙 Main menu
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
[L299] 🔌 مشکل اتصال
[L299] 🔌 Connection
[L300] 📦 مشکل سرویس
[L300] 📦 Service
[L302] 💳 مشکل پرداخت
[L302] 💳 Payment
[L303] 🛒 مشکل خرید
[L303] 🛒 Purchase
[L305] ❓ سایر موارد
[L305] ❓ Other
[L307] 📋 درخواست‌های من
[L307] 📋 My requests
[L309]  ({new Intl.NumberFormat(fa ? "fa-IR" : "en-US").format(activeTickets)})
[L314] ↩️ بازگشت
[L314] ↩️ Back
[L315] 🏠 منوی اصلی
[L315] 🏠 Main menu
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
[L321] 🌐 تغییر زبان
[L321] 🌐 Change language
[L323] 🔔 اعلان سرویس
[L323] 🔔 Service alerts
[L324] 💳 اعلان پرداخت
[L324] 💳 Payment alerts
[L326] 📅 اعلان انقضا
[L326] 📅 Expiry alerts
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
[L334] 🔌 مشکل اتصال
[L334] 🔌 Connection issue
[L335] 📦 مشکل سرویس
[L335] 📦 Service issue
[L337] 💳 مشکل پرداخت
[L337] 💳 Payment issue
[L338] 🛒 مشکل خرید
[L338] 🛒 Purchase issue
[L340] ❓ سایر موارد
[L340] ❓ Other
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
[L347] {prefix}:discount:cancel
```

**Buttons:**
```
[ ❌ لغو / ❌ Cancel ] → {prefix}:discount:cancel
```

#### trialHome()
**File:** `src/lib/bot/keyboards.ts`

```
[L350] 🏠 منوی اصلی
[L350] 🏠 Main menu
```

#### trialBack()
**File:** `src/lib/bot/keyboards.ts`

```
[L351] ↩️ بازگشت
[L351] ↩️ Back
```

#### trialNameKeyboard()
**File:** `src/lib/bot/keyboards.ts`

```
[L365] 👤 {name}
[L366] ⚡ ApexNet Test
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
[L375] 📦 سرویس‌های من
[L375] 📦 My services
[L377] 🛒 خرید سرویس
[L377] 🛒 Buy service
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
[L385] 🛒 خرید سرویس
[L385] 🛒 Buy service
```

**Buttons:**
```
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
[L101] 📢 کانال اطلاع‌رسانی
[L101] 📢 Announcement channel
```

**Buttons:**
```
[ {KEEP_ROW}{L(language, "👨‍💻 ارتباط با پشتیبانی", "👨‍💻 Contact support")} ] → URL: {supportUrl(username)}
[ {KEEP_ROW}{L(language, "📢 کانال اطلاع‌رسانی", "📢 Announcement channel")} ] → URL: {channelUrl}
```

#### supportUnavailableText()
**File:** `src/lib/bot/support-contact.ts`

```
[L124] 💬 <b>{L(language, "پشتیبانی", "Support")}</b>
[L125] پشتیبانی فعلاً در دسترس نیست.
[L125] Support is currently unavailable.
[L126] 💡 لطفاً کمی بعد دوباره تلاش کنید.
[L126] 💡 Please try again a little later.
```

#### supportUnavailableKeyboard()
**File:** `src/lib/bot/support-contact.ts`

```
[L130] 🏠 منوی اصلی
[L130] 🏠 Main menu
```

**Buttons:**
```
[ {L(language, "🏠 منوی اصلی", "🏠 Main menu")} ] → menu:home
```

#### supportSettingsText()
**File:** `src/lib/bot/support-contact.ts`

```
[L137] 👤 آیدی پشتیبانی: {c.username ? `@${esc(c.username)}` : "تنظیم نشده"}
[L138] 🔗 لینک: {c.username ? supportUrl(esc(c.username)) : "—"}
[L139] {on ? "🟢" : "🔴"} وضعیت: {on ? "فعال" : "غیرفعال"}
[L142] ⚠️ هنوز آیدی ثبت نشده؛ تا آن موقع کاربران پیام «پشتیبانی فعلاً در دسترس نیست» را می‌بینند.
[L144] 💡 در حالت غیرفعال، کاربران پیام «پشتیبانی فعلاً در دسترس نیست» را می‌بینند.
[L145] 💡 کاربران با زدن دکمه‌ی «ارتباط با پشتیبانی» به این آیدی هدایت می‌شوند.
[L147] <b>{markTitle("💬 تنظیمات پشتیبانی")}</b>
[L148] مدیریت راه ارتباطی کاربران با پشتیبانی.
```

#### supportSettingsKeyboard()
**File:** `src/lib/bot/support-contact.ts`

```
[L155] ✏️ تغییر آیدی پشتیبانی
[L157] ⚪ غیرفعال کردن
[L157] 🟢 فعال کردن
[L159] 🏠 منوی اصلی
[L160] ↩️ بازگشت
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
[L164] <b>{markTitle("✏️ تغییر آیدی پشتیبانی")}</b>
[L165] آیدی فعلی: {c.username ? `@${esc(c.username)}` : "تنظیم نشده"}
[L166] آیدی جدید را بفرستید (مثال: @apexnet_admin).
```

#### supportEditCancelKeyboard()
**File:** `src/lib/bot/support-contact.ts`

```
[L169] ❌ انصراف
```

**Buttons:**
```
[ ❌ انصراف ] → admin:spc
```

#### supportSavedText()
**File:** `src/lib/bot/support-contact.ts`

```
[L172] <b>{markTitle("✅ آیدی پشتیبانی ذخیره شد")}</b>
[L173] 👤 آیدی جدید: @{esc(username)}
[L173] 🔗 لینک: {supportUrl(esc(username))}
```

#### supportSavedKeyboard()
**File:** `src/lib/bot/support-contact.ts`

```
[L180] 💬 تست لینک
[L181] ↩️ بازگشت
```

**Buttons:**
```
[ ↩️ بازگشت ] → admin:spc
[ {KEEP_ROW}💬 تست لینک ] → URL: {supportUrl(username)}
```

#### SUPPORT_INVALID_TEXT()
**File:** `src/lib/bot/support-contact.ts`

```
[L184] <b>{markTitle("❌ آیدی نامعتبر است.")}</b>
[L185] آیدی باید ۵ تا ۳۲ کاراکتر و فقط شامل حروف انگلیسی، عدد و _ باشد.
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
| admin-ui.ts:25 | adminNav | {t.home} | `admin:home` | admin.ts:6341 |
| admin-ui.ts:143 | buildKeyboard | {label} | `{data}` | — |
| admin.ts:238 | CANCEL | ❌ انصراف | `admin:cancel` | admin.ts:6359 |
| admin.ts:239 | HOME | 🏠 منوی اصلی | `admin:home` | admin.ts:6341 |
| admin.ts:314 | kb | {l} | `{d}` | — |
| admin.ts:340 | MAIN | 🔍 جست‌وجو | `admin:search` | admin.ts:6344 |
| admin.ts:341 | MAIN | 👤 کاربران | `admin:users` | admin.ts:6383 |
| admin.ts:342 | MAIN | 📦 سرویس‌ها | `admin:svcs` | admin.ts:6644 |
| admin.ts:343 | MAIN | 🛒 سفارش‌ها | `admin:ord` | admin.ts:7387 |
| admin.ts:344 | MAIN | 💰 مالی | `admin:fin` | admin.ts:7315 |
| admin.ts:345 | MAIN | 🖥 سرورها | `admin:srvs` | admin.ts:6940 |
| admin.ts:346 | MAIN | 💬 پشتیبانی | `admin:spc` | admin-permissions.ts:120 |
| admin.ts:347 | MAIN | 🎯 تشویقی | `admin:growth` | admin.ts:7687 |
| admin.ts:348 | MAIN | 📣 اطلاع‌رسانی | `admin:comms` | admin.ts:7690 |
| admin.ts:349 | MAIN | ⚙️ تنظیمات | `admin:set` | admin-permissions.ts:120 |
| admin.ts:352 | LOGOUT | 🚪 خروج از پنل | `admin:logout` | admin.ts:6362 |
| admin.ts:362 | adminMainKeyboard | {label} | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| admin.ts:365 | adminMainKeyboard | {LOGOUT[0]} | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| admin.ts:374 | RELOCATED_LABELS | 🎟 تخفیف‌ها | `admin:dc` | admin-permissions.ts:120 |
| admin.ts:375 | RELOCATED_LABELS | 🧪 تست رایگان | `admin:tr` | admin.ts:7700 |
| admin.ts:376 | RELOCATED_LABELS | 🎁 دعوت‌ها | `admin:ref` | admin.ts:7990 |
| admin.ts:377 | RELOCATED_LABELS | 🎉 پیام تشکر بعد از خرید | `admin:ty` | admin.ts:7696 |
| admin.ts:378 | RELOCATED_LABELS | 📢 اعلان‌ها | `admin:bc` | admin.ts:7693 |
| admin.ts:379 | RELOCATED_LABELS | 📌 عضویت اجباری | `admin:fc` | admin-permissions.ts:120 |
| admin.ts:380 | RELOCATED_LABELS | 👥 مدیران | `admin:am` | admin-management.ts:233 |
| admin.ts:381 | RELOCATED_LABELS | 🔍 جستجو | `admin:search` | admin.ts:6344 |
| admin.ts:382 | RELOCATED_LABELS | 📈 بازاریابی و رشد | `admin:growth` | admin.ts:7687 |
| admin.ts:383 | RELOCATED_LABELS | 💬 ارتباط با کاربران | `admin:comms` | admin.ts:7690 |
| admin.ts:778 | usersHome | 🔎 جستجوی کاربر | `admin:usearch` | admin.ts:6386 |
| admin.ts:780 | usersHome | 🟢 کاربران فعال | `admin:ul:active:0` | admin.ts:6389 |
| admin.ts:781 | usersHome | ⚪ کاربران مسدود | `admin:ul:blocked:0` | admin.ts:6389 |
| admin.ts:783 | usersHome | 🆕 کاربران جدید | `admin:ul:new:0` | admin.ts:6389 |
| admin.ts:820 | usersList | {userItemLabel(`${u.firstName}${u.lastName ? " " + u.lastName : ""}`)} | `admin:u:{u.id}` | admin.ts:6392 |
| admin.ts:882 | userDetail | 📦 سرویس‌ها | `admin:us:{id}:0` | admin.ts:6398 |
| admin.ts:883 | userDetail | 👛 کیف پول | `admin:uw:{id}` | admin.ts:6401 |
| admin.ts:886 | userDetail | 🧾 تراکنش‌ها | `admin:ut:{id}:0` | admin.ts:6404 |
| admin.ts:887 | userDetail | 🎁 دعوت‌ها | `admin:ur:{id}:0` | admin.ts:6418 |
| admin.ts:889 | userDetail | ⚙️ عملیات کاربر | `admin:ua:{id}` | admin.ts:6395 |
| admin.ts:905 | userActKb | ✏️ ویرایش زبان | `admin:ulang:{u.id}` | admin.ts:6421 |
| admin.ts:906 | userActKb | ✉️ ارسال پیام | `admin:um:{u.id}` | admin.ts:6442 |
| admin.ts:910 | userActKb | 🔓 رفع مسدودی | `admin:uub:{u.id}` | admin.ts:6457 |
| admin.ts:911 | userActKb | 🚫 مسدود کردن | `admin:ub:{u.id}` | admin.ts:6456 |
| admin.ts:962 | userServices | {serviceItemLabel(s.publicId)} | `admin:s:{s.id}` | admin.ts:6654 |
| admin.ts:972 | walletKb | ➕ افزایش موجودی | `admin:wadd:{id}:+` | admin.ts:6552 |
| admin.ts:973 | walletKb | ➖ کاهش موجودی | `admin:wadd:{id}:-` | admin.ts:6552 |
| admin.ts:975 | walletKb | 🧾 تاریخچه | `admin:ut:{id}:0` | admin.ts:6404 |
| admin.ts:982 | walletReceiptKb | 👤 پروفایل کاربر | `admin:u:{id}` | admin.ts:6392 |
| admin.ts:1060 | txListKb | 👤 پروفایل کاربر | `admin:u:{opts.profileOf}` | admin.ts:6392 |
| admin.ts:1062 | txListKb | {txRowLabel(t)} | `admin:tx:{t.id}` | admin.ts:7380 |
| admin.ts:1166 | txDetail | 👤 اطلاعات کاربر | `admin:u:{t.userId}` | admin.ts:6392 |
| admin.ts:1193 | userReferrals | {userItemLabel(nm.get(x.referred_user_id) ?? "#" + x.referred_user_id)} | `admin:u:{x.referred_user_id}` | admin.ts:6392 |
| admin.ts:1233 | servicesHome | 🔎 جستجوی سرویس | `admin:ssearch` | admin.ts:6647 |
| admin.ts:1235 | servicesHome | 🟢 فعال | `admin:sl:active:0` | admin.ts:6650 |
| admin.ts:1236 | servicesHome | ⌛ منقضی | `admin:sl:expired:0` | admin.ts:6650 |
| admin.ts:1238 | servicesHome | 🟡 در حال پردازش | `admin:sl:provisioning:0` | admin.ts:6650 |
| admin.ts:1253 | publicIdHits | {serviceItemLabel(sv.publicId)} | `admin:s:{sv.id}` | admin.ts:6654 |
| admin.ts:1254 | publicIdHits | {orderItemLabel(sv.publicId, sv.status)} | `admin:o:{sv.id}` | admin.ts:7393 |
| admin.ts:1266 | publicIdHits | {paymentListLabel(r.status, r.public_id)} | `admin:pay:{r.id}` | admin-permissions.ts:120 |
| admin.ts:1268 | publicIdHits | 💳 \| {r.public_id} \| {PAY[r.status]?.[0] ?? "⚪"} | `admin:o:{r.provider_reference}` | admin.ts:7393 |
| admin.ts:1282 | publicIdHits | 🎫 \| {r.public_id} | `admin:t:{r.id}` | admin.ts:7477 |
| admin.ts:1332 | servicesList | {serviceItemLabel(s.publicId)} | `admin:s:{s.id}` | admin.ts:6654 |
| admin.ts:1350 | serviceKb | 👤 اطلاعات کاربر | `admin:su:{id}` | admin.ts:6657 |
| admin.ts:1351 | serviceKb | 📶 مصرف | `admin:susage:{id}` | admin.ts:6672 |
| admin.ts:1354 | serviceKb | 🔗 وضعیت 3X-UI | `admin:s3x:{id}` | admin.ts:6674 |
| admin.ts:1355 | serviceKb | 🔄 همگام‌سازی | `admin:ssync:{id}` | admin.ts:6673 |
| admin.ts:1357 | serviceKb | 🔗 ارسال دوباره لینک اشتراک | `admin:sresend:{id}` | admin.ts:7216 |
| admin.ts:1358 | serviceKb | ⚙️ عملیات سرویس | `admin:sact:{id}` | admin.ts:6664 |
| admin.ts:1462 | connFail | 🩺 سلامت سرور | `admin:xtest:{serverId}` | admin.ts:7087 |
| admin.ts:1469 | actionsKb | {KEEP_ROW}↩️ بازگشت | `admin:s:{id}` | admin.ts:6654 |
| admin.ts:1473 | actionsKb | {KEEP_ROW}⏸ توقف سرویس | `admin:sstop:{id}` | admin.ts:6852 |
| admin.ts:1474 | actionsKb | ♻️ تمدید سرویس | `admin:sren:{id}` | admin.ts:6741 |
| admin.ts:1478 | actionsKb | {KEEP_ROW}🗑 حذف سرویس | `admin:sdel:{id}` | admin.ts:6853 |
| admin.ts:1479 | actionsKb | ↩️ بازگشت | `admin:s:{id}` | admin.ts:6654 |
| admin.ts:1516 | serversHome | 🖥️ لیست سرورها | `admin:srvl` | admin.ts:6943 |
| admin.ts:1517 | serversHome | ➕ افزودن سرور | `admin:srvadd` | admin-permissions.ts:120 |
| admin.ts:1520 | serversHome | 🩺 سلامت سرورها | `admin:srvh` | admin.ts:6949 |
| admin.ts:1521 | serversHome | 🔄 همگام‌سازی | `admin:srvsync` | admin.ts:6974 |
| admin.ts:1556 | serversList | {s.enabled ? srvState(s)[0] : "⚪"} {s.flag} {s.name} | `admin:srv:{s.id}` | admin.ts:6946 |
| admin.ts:1567 | serverKb | 👥 کاربران | `admin:srvu:{id}` | admin.ts:7024 |
| admin.ts:1568 | serverKb | 📦 سرویس‌ها | `admin:srvsv:{id}:0` | admin.ts:7052 |
| admin.ts:1571 | serverKb | 🖥 پنل 3X-UI | `admin:x:{id}` | admin.ts:7056 |
| admin.ts:1572 | serverKb | 🩺 سلامت | `admin:xtest:{id}` | admin.ts:7087 |
| admin.ts:1574 | serverKb | ⚙️ تنظیمات سرور | `admin:srva:{id}` | admin.ts:7118 |
| admin.ts:1685 | xOverview | 🔄 همگام‌سازی | `admin:x{kind}:{id}` | admin-permissions.ts:120 |
| admin.ts:1917 | SRV_CANCEL | ❌ انصراف | `admin:srvwx` | admin-permissions.ts:120 |
| admin.ts:1918 | SRV_BACK_TO_LIST | ↩️ بازگشت | `admin:srvs` | admin.ts:6940 |
| admin.ts:1946 | srvStepView | ⬅️ قبلی | `admin:srvwb` | admin-permissions.ts:120 |
| admin.ts:1952 | srvStepView | 🌐 همان دامنه پنل | `admin:srvwd` | admin-permissions.ts:120 |
| admin.ts:1974 | srvConfirmView | ✅ ثبت سرور | `admin:srvwok` | admin-permissions.ts:120 |
| admin.ts:1974 | srvConfirmView | ✏️ ویرایش | `admin:srvwe` | admin-permissions.ts:120 |
| admin.ts:2124 | srvSave | 🔁 تلاش دوباره | `admin:srvwok` | admin-permissions.ts:120 |
| admin.ts:2223 | srvWizardRoute | 🧙 مرحله به مرحله | `admin:srvaddw` | admin-permissions.ts:120 |
| admin.ts:2224 | srvWizardRoute | ⚡ افزودن سریع | `admin:srvaq` | admin-permissions.ts:120 |
| admin.ts:2399 | financeKb | {KEEP_ROW}💳 پرداخت‌ها | `admin:fpay:0` | admin.ts:7373 |
| admin.ts:2400 | financeKb | 🧾 تراکنش‌ها | `admin:ftx:0` | admin.ts:7360 |
| admin.ts:2403 | financeKb | {KEEP_ROW}👛 کیف پول | `admin:fw` | admin.ts:7377 |
| admin.ts:2404 | financeKb | ↩️ بازگشت وجه | `admin:fref:0` | admin.ts:7370 |
| admin.ts:2407 | financeKb | {KEEP_ROW}📈 گزارش مالی | `admin:rep` | admin-permissions.ts:120 |
| admin.ts:2408 | financeKb | ⚙️ تنظیمات کارت | `admin:paycfg` | admin-permissions.ts:120 |
| admin.ts:2557 | pendingList | {KEEP_ROW}{p.public_id} · {fa(Number(p.amount_toman))} · {span(new Date(p.created_at))} | `admin:pay:{p.id}` | admin-permissions.ts:120 |
| admin.ts:2603 | transactionsHomeKb | {KEEP_ROW}📅 امروز | `admin:ftf:today:0` | admin.ts:7325 |
| admin.ts:2604 | transactionsHomeKb | 🗓 ۷ روز اخیر | `admin:ftf:week:0` | admin.ts:7325 |
| admin.ts:2607 | transactionsHomeKb | {KEEP_ROW}📆 این ماه | `admin:ftf:month:0` | admin.ts:7325 |
| admin.ts:2608 | transactionsHomeKb | 🎯 بازه دلخواه | `admin:ftc` | admin.ts:7332 |
| admin.ts:2611 | transactionsHomeKb | {KEEP_ROW}🧮 فیلتر نوع | `admin:fttypes` | admin.ts:7335 |
| admin.ts:2612 | transactionsHomeKb | 🔍 جستجو | `admin:fts` | admin.ts:7329 |
| admin.ts:2614 | transactionsHomeKb | {KEEP_ROW}📤 خروجی | `admin:ftexport` | admin.ts:7354 |
| admin.ts:2615 | transactionsHomeKb | {KEEP_ROW}🔙 بازگشت | `admin:fin` | admin.ts:7315 |
| admin.ts:2674 | txFiltered | {KEEP_ROW}{txEmoji(p.status)} {p.public_id} · {fa(Number(p.amount_toman))} | `admin:pay:{p.id}` | admin-permissions.ts:120 |
| admin.ts:2836 | revenueReport | {KEEP_ROW}📅 امروز | `admin:frep:today` | admin.ts:7357 |
| admin.ts:2837 | revenueReport | 🗓 دیروز | `admin:frep:yday` | admin.ts:7357 |
| admin.ts:2840 | revenueReport | {KEEP_ROW}📆 ۷ روز | `admin:frep:week` | admin.ts:7357 |
| admin.ts:2841 | revenueReport | 🗓 این ماه | `admin:frep:month` | admin.ts:7357 |
| admin.ts:2884 | revenueReport | {KEEP_ROW}📆 تغییر بازه | `admin:frep` | admin.ts:7357 |
| admin.ts:2885 | revenueReport | 🔄 بروزرسانی | `admin:frep:{key}` | admin.ts:7357 |
| admin.ts:2900 | revenueReport | 🔄 تلاش مجدد | `admin:frep:{key}` | admin.ts:7357 |
| admin.ts:2922 | renewalNoticeKb | {KEEP_ROW}📦 جزئیات سرویس | `service:view:{serviceId}` | handlers.ts:2586 |
| admin.ts:2923 | renewalNoticeKb | 🔙 بازگشت | `menu:services` | handlers.ts:1744 |
| admin.ts:2979 | paymentsListKb | {KEEP_ROW}🟡 در انتظار | `admin:fpay:pending:0` | admin.ts:7373 |
| admin.ts:2980 | paymentsListKb | ✅ تأییدشده | `admin:fpay:approved:0` | admin.ts:7373 |
| admin.ts:2983 | paymentsListKb | {KEEP_ROW}🔴 ردشده | `admin:fpay:rejected:0` | admin.ts:7373 |
| admin.ts:2984 | paymentsListKb | همه | `admin:fpay:0` | admin.ts:7373 |
| admin.ts:2987 | paymentsListKb | {KEEP_ROW}{paymentListLabel(p.status, p.public_id)} | `admin:pay:{p.id}` | admin-permissions.ts:120 |
| admin.ts:3060 | alreadyHandled | 🧾 جزئیات پرداخت | `admin:pay:{p.id}` | admin-permissions.ts:120 |
| admin.ts:3111 | paymentDetail | {KEEP_ROW}✅ تأیید | `admin:payok:{p.id}` | admin-permissions.ts:120 |
| admin.ts:3112 | paymentDetail | ❌ رد | `admin:payno:{p.id}` | admin-permissions.ts:120 |
| admin.ts:3115 | paymentDetail | {KEEP_ROW}🖼️ مشاهده رسید | `admin:payimg:{p.id}` | admin-permissions.ts:120 |
| admin.ts:3145 | approveConfirm | ✅ بله، تأیید می‌کنم | `admin:payokc:{p.id}` | admin-permissions.ts:120 |
| admin.ts:3146 | approveConfirm | ❌ انصراف | `admin:pay:{p.id}` | admin-permissions.ts:120 |
| admin.ts:3198 | approvePayment | {KEEP_ROW}👤 پروفایل کاربر | `admin:u:{p.userId}` | admin.ts:6392 |
| admin.ts:3260 | rejectPayment | {KEEP_ROW}👤 پروفایل کاربر | `admin:u:{p.userId}` | admin.ts:6392 |
| admin.ts:3289 | payConfig | ➕ ثبت کارت | `admin:cardadd` | admin-permissions.ts:120 |
| admin.ts:3313 | payConfig | {KEEP_ROW}✏️ ویرایش کارت | `admin:cardedit:{card.id}` | admin-permissions.ts:120 |
| admin.ts:3315 | payConfig | ⚪ غیرفعال کردن | `admin:cardtg:{card.id}` | admin-permissions.ts:120 |
| admin.ts:3316 | payConfig | 🟢 فعال کردن | `admin:cardtg:{card.id}` | admin-permissions.ts:120 |
| admin.ts:3319 | payConfig | {KEEP_ROW}📉 حداقل | `admin:paymin` | admin-permissions.ts:120 |
| admin.ts:3320 | payConfig | 📈 حداکثر | `admin:paymax` | admin-permissions.ts:120 |
| admin.ts:3322 | payConfig | ⏳ مهلت پرداخت | `admin:paywin` | admin-permissions.ts:120 |
| admin.ts:3339 | cardsList | {c.enabled ? "🟢" : "⚪"} {c.bank} · {last4(c.cardNumber)} | `admin:card:{c.id}` | admin-permissions.ts:120 |
| admin.ts:3341 | cardsList | ➕ افزودن کارت | `admin:cardadd` | admin-permissions.ts:120 |
| admin.ts:3359 | cardDetail | ✏️ ویرایش | `admin:cardedit:{c.id}` | admin-permissions.ts:120 |
| admin.ts:3361 | cardDetail | ⚪ غیرفعال کردن | `admin:cardtg:{c.id}` | admin-permissions.ts:120 |
| admin.ts:3362 | cardDetail | 🟢 فعال کردن | `admin:cardtg:{c.id}` | admin-permissions.ts:120 |
| admin.ts:3364 | cardDetail | 🗑️ حذف | `admin:carddel:{c.id}` | admin-permissions.ts:120 |
| admin.ts:3385 | bankKb | ملی | `admin:cardbk:meli` | admin-permissions.ts:120 |
| admin.ts:3386 | bankKb | ملت | `admin:cardbk:mellat` | admin-permissions.ts:120 |
| admin.ts:3387 | bankKb | صادرات | `admin:cardbk:saderat` | admin-permissions.ts:120 |
| admin.ts:3390 | bankKb | پاسارگاد | `admin:cardbk:pasargad` | admin-permissions.ts:120 |
| admin.ts:3391 | bankKb | سامان | `admin:cardbk:saman` | admin-permissions.ts:120 |
| admin.ts:3392 | bankKb | سایر | `admin:cardbk:other` | admin-permissions.ts:120 |
| admin.ts:3447 | cardRoute | {KEEP_ROW}💰 مبلغ مطابقت ندارد | `admin:paynor:{p.id}:amt` | admin-permissions.ts:120 |
| admin.ts:3448 | cardRoute | 🧾 رسید نامعتبر است | `admin:paynor:{p.id}:inv` | admin-permissions.ts:120 |
| admin.ts:3450 | cardRoute | {KEEP_ROW}💳 واریز به کارت دیگری | `admin:paynor:{p.id}:card` | admin-permissions.ts:120 |
| admin.ts:3451 | cardRoute | ✏️ دلیل دلخواه | `admin:payrc:{p.id}` | admin-permissions.ts:120 |
| admin.ts:3481 | cardRoute | ❌ بله، رد کن | `admin:paynord:{p.id}:{c}` | admin-permissions.ts:120 |
| admin.ts:3482 | cardRoute | ↩️ انصراف | `admin:payno:{p.id}` | admin-permissions.ts:120 |
| admin.ts:3529 | cardRoute | {KEEP_ROW}✅ بله، خاموش شود | `admin:paytgoff` | admin-permissions.ts:120 |
| admin.ts:3530 | cardRoute | ❌ انصراف | `admin:paycfg` | admin-permissions.ts:120 |
| admin.ts:3617 | cardRoute | ⚪ تأیید غیرفعال‌سازی | `admin:cardtgoff:{card.id}` | admin-permissions.ts:120 |
| admin.ts:3618 | cardRoute | ❌ انصراف | `admin:paycfg` | admin-permissions.ts:120 |
| admin.ts:3691 | cardRoute | 🗑️ تأیید حذف | `admin:carddelok:{card.id}` | admin-permissions.ts:120 |
| admin.ts:3692 | cardRoute | ❌ انصراف | `admin:card:{card.id}` | admin-permissions.ts:120 |
| admin.ts:3730 | cardRoute | ➕ ثبت کارت | `admin:cardadd` | admin-permissions.ts:120 |
| admin.ts:3742 | cardRoute | ✅ ذخیره | `admin:cardsave` | admin-permissions.ts:120 |
| admin.ts:3765 | cardRoute | ➕ ثبت کارت | `admin:cardadd` | admin-permissions.ts:120 |
| admin.ts:3893 | cardText | ❌ بله، رد کن | `admin:paynocustok:{m[1]}` | admin-permissions.ts:120 |
| admin.ts:3893 | cardText | ↩️ انصراف | `admin:payno:{m[1]}` | admin-permissions.ts:120 |
| admin.ts:4024 | cardText | ✅ ذخیره | `admin:cardsave` | admin-permissions.ts:120 |
| admin.ts:4080 | ordersHome | 📋 همه سفارش‌ها | `admin:ol:all:0` | admin.ts:7390 |
| admin.ts:4081 | ordersHome | 💵 پرداخت‌شده | `admin:ol:paid:0` | admin.ts:7390 |
| admin.ts:4084 | ordersHome | 🟡 در حال پردازش | `admin:ol:provisioning:0` | admin.ts:7390 |
| admin.ts:4085 | ordersHome | 🔴 ناموفق | `admin:ol:failed:0` | admin.ts:7390 |
| admin.ts:4118 | ordersList | {orderItemLabel(s.publicId, s.status)} | `admin:o:{s.id}` | admin.ts:7393 |
| admin.ts:4144 | orderDetail | 📦 جزئیات سرویس | `admin:s:{id}` | admin.ts:6654 |
| admin.ts:4145 | orderDetail | 🔄 بروزرسانی | `admin:o:{id}` | admin.ts:7393 |
| admin.ts:4146 | orderDetail | ↩️ لغو و بازگشت وجه | `admin:ocan:{id}` | admin.ts:7396 |
| admin.ts:4208 | thisTicket | 📋 همین درخواست | `admin:t:{id}` | admin.ts:7477 |
| admin.ts:4228 | ticketSavedKb | 📋 درخواست بعدی | `admin:tnext` | admin.ts:7481 |
| admin.ts:4236 | ticketNotFoundKb | 📋 درخواست‌ها | `admin:sup` | admin.ts:7471 |
| admin.ts:4253 | btn | {tkE(s)} {tkL(s)} | `admin:tl:{s}:0` | admin.ts:7474 |
| admin.ts:4287 | ticketsList | ⬅️ قبلی | `admin:tl:{status}:{page - 1}` | admin.ts:7474 |
| admin.ts:4288 | ticketsList | ➡️ بعدی | `admin:tl:{status}:{page + 1}` | admin.ts:7474 |
| admin.ts:4294 | ticketsList | {t.publicId} \| {cut15(nm.get(t.userId) ?? "—")} \| {JTIME.format(t.createdAt)} | `admin:t:{t.id}` | admin.ts:7477 |
| admin.ts:4308 | ticketKb | ✍️ پاسخ | `admin:treply:{id}` | admin.ts:7503 |
| admin.ts:4309 | ticketKb | ⏳ در حال بررسی | `admin:tset:{id}:in_progress` | admin.ts:7594 |
| admin.ts:4312 | ticketKb | ✅ حل‌شده | `admin:tset:{id}:resolved` | admin.ts:7594 |
| admin.ts:4313 | ticketKb | ⚪ بستن | `admin:tset:{id}:closed` | admin.ts:7594 |
| admin.ts:4315 | ticketKb | 👤 پروفایل کاربر | `admin:u:{userId}` | admin.ts:6392 |
| admin.ts:4357 | userHomeKb | 🏠 منوی اصلی | `menu:home` | handlers.ts:1738 |
| admin.ts:4378 | notifyAdminsNewTicket | 🎫 مشاهده درخواست | `admin:t:{ticket.id}` | admin.ts:7477 |
| admin.ts:4525 | trialHome | 🌍 تغییر سرور | `admin:trsrv` | admin.ts:7703 |
| admin.ts:4526 | trialHome | ✏️ حجم و مدت | `admin:tred` | admin.ts:7764 |
| admin.ts:4528 | trialHome | ⚪ غیرفعال کردن | `admin:trtg` | admin.ts:7722 |
| admin.ts:4528 | trialHome | 🟢 فعال کردن | `admin:trtg` | admin.ts:7722 |
| admin.ts:4546 | trialServerPick | {s.enabled ? "🟢" : "⚪"} {s.flag} {s.name} | `admin:trset:{s.id}` | admin.ts:7706 |
| admin.ts:4579 | DC_CANCEL | ❌ انصراف | `admin:dccx` | admin-permissions.ts:120 |
| admin.ts:4582 | DC_CANCELLED | ↩️ بازگشت | `admin:dc` | admin-permissions.ts:120 |
| admin.ts:4584 | DC_DASH | ↩️ داشبورد | `admin:dc` | admin-permissions.ts:120 |
| admin.ts:4585 | DC_TO_LIST | ↩️ بازگشت | `admin:dcl:l:0` | admin-permissions.ts:120 |
| admin.ts:4790 | DC_PREV | ⬅️ قبلی | `admin:dcwb` | admin-permissions.ts:120 |
| admin.ts:4835 | dcStepView | 🎲 ساخت خودکار | `admin:dcwr` | admin-permissions.ts:120 |
| admin.ts:4851 | dcStepView | ٪ درصدی | `admin:dcwt:p` | admin-permissions.ts:120 |
| admin.ts:4852 | dcStepView | 💵 مبلغ ثابت | `admin:dcwt:f` | admin-permissions.ts:120 |
| admin.ts:4885 | dcStepView | ♾️ نامحدود | `admin:dcwu` | admin-permissions.ts:120 |
| admin.ts:4901 | dcStepView | ۷ روز | `admin:dcwe:7` | admin-permissions.ts:120 |
| admin.ts:4902 | dcStepView | ۳۰ روز | `admin:dcwe:30` | admin-permissions.ts:120 |
| admin.ts:4903 | dcStepView | ♾️ بدون انقضا | `admin:dcwe:0` | admin-permissions.ts:120 |
| admin.ts:4920 | dcStepView | ♾️ بدون حداقل | `admin:dcwm` | admin-permissions.ts:120 |
| admin.ts:4973 | dcConfirmView | ✅ ثبت کد | `admin:dcok` | admin-permissions.ts:120 |
| admin.ts:4973 | dcConfirmView | ✏️ ویرایش | `admin:dccf` | admin-permissions.ts:120 |
| admin.ts:5121 | discountHome | ➕ ساخت کد جدید | `admin:dcnew` | admin-permissions.ts:120 |
| admin.ts:5122 | discountHome | 📋 لیست کدها | `admin:dcl:l:0` | admin-permissions.ts:120 |
| admin.ts:5144 | discountList | ◀️ قبلی | `admin:dcl:{kind}:{p - 1}` | admin-permissions.ts:120 |
| admin.ts:5145 | discountList | بعدی ▶️ | `admin:dcl:{kind}:{p + 1}` | admin-permissions.ts:120 |
| admin.ts:5159 | discountList | همه | `admin:dcl:l:0` | admin-permissions.ts:120 |
| admin.ts:5160 | discountList | 🟢 فعال | `admin:dcl:a:0` | admin-permissions.ts:120 |
| admin.ts:5161 | discountList | ⚪ غیرفعال | `admin:dcl:i:0` | admin-permissions.ts:120 |
| admin.ts:5163 | discountList | {dcActive(c) ? "🟢" : "⚪"} {c.code} | `admin:dc1:{c.id}` | admin-permissions.ts:120 |
| admin.ts:5189 | discountDetailKb | 📊 آمار | `admin:dcrep:{c.id}` | admin-permissions.ts:120 |
| admin.ts:5190 | discountDetailKb | ✏️ ویرایش | `admin:dced:{c.id}` | admin-permissions.ts:120 |
| admin.ts:5193 | discountDetailKb | {c.enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} | `admin:dctg:{c.id}` | admin-permissions.ts:120 |
| admin.ts:5194 | discountDetailKb | 🗑 حذف | `admin:dcdel:{c.id}` | admin-permissions.ts:120 |
| admin.ts:5233 | discountStats | ↩️ بازگشت | `admin:dc1:{c.id}` | admin-permissions.ts:120 |
| admin.ts:5255 | dcEditMenu | 💰 مقدار | `admin:dcef:{c.id}:v` | admin-permissions.ts:120 |
| admin.ts:5256 | dcEditMenu | 🔝 سقف | `admin:dcef:{c.id}:x` | admin-permissions.ts:120 |
| admin.ts:5259 | dcEditMenu | 🛒 حداقل سفارش | `admin:dcef:{c.id}:m` | admin-permissions.ts:120 |
| admin.ts:5260 | dcEditMenu | 🔢 ظرفیت | `admin:dcef:{c.id}:l` | admin-permissions.ts:120 |
| admin.ts:5263 | dcEditMenu | 👤 محدودیت کاربر | `admin:dcef:{c.id}:u` | admin-permissions.ts:120 |
| admin.ts:5264 | dcEditMenu | ⏳ انقضا | `admin:dcef:{c.id}:e` | admin-permissions.ts:120 |
| admin.ts:5302 | dcFieldPrompt | ❌ انصراف | `admin:dced:{c.id}` | admin-permissions.ts:120 |
| admin.ts:5385 | dcSaved | ↩️ بازگشت | `admin:dc1:{c.id}` | admin-permissions.ts:120 |
| admin.ts:5396 | dcCreatedView | 📋 لیست کدها | `admin:dcl:l:0` | admin-permissions.ts:120 |
| admin.ts:5397 | dcCreatedView | ➕ ساخت کد دیگر | `admin:dcnew` | admin-permissions.ts:120 |
| admin.ts:5423 | gone | ➕ ساخت کد جدید | `admin:dcnew` | admin-permissions.ts:120 |
| admin.ts:5569 | discountRoute | 🔁 تلاش دوباره | `admin:dcok` | admin-permissions.ts:120 |
| admin.ts:5579 | discountRoute | 🎟️ ساخت کد دیگر | `admin:dcnew` | admin-permissions.ts:120 |
| admin.ts:5580 | discountRoute | ↩️ بازگشت | `admin:dc` | admin-permissions.ts:120 |
| admin.ts:5658 | discountRoute | ⏳ ویرایش انقضا | `admin:dcef:{dc.id}:e` | admin-permissions.ts:120 |
| admin.ts:5658 | discountRoute | ↩️ بازگشت | `admin:dc1:{dc.id}` | admin-permissions.ts:120 |
| admin.ts:5674 | discountRoute | ⚪ تأیید غیرفعال‌سازی | `admin:dctgoff:{dc.id}` | admin-permissions.ts:120 |
| admin.ts:5675 | discountRoute | ❌ انصراف | `admin:dc1:{dc.id}` | admin-permissions.ts:120 |
| admin.ts:5713 | discountRoute | ✅ بله، حذف کن | `admin:dcdelok:{dc.id}` | admin-permissions.ts:120 |
| admin.ts:5714 | discountRoute | ❌ انصراف | `admin:dc1:{dc.id}` | admin-permissions.ts:120 |
| admin.ts:5734 | discountRoute | 📋 لیست کدها | `admin:dcl:l:0` | admin-permissions.ts:120 |
| admin.ts:5817 | discountText | ➕ ساخت کد جدید | `admin:dcnew` | admin-permissions.ts:120 |
| admin.ts:5837 | thankYouHome | 🖼️ تغییر تصویر | `admin:tyimg` | admin.ts:7772 |
| admin.ts:5838 | thankYouHome | 📝 ویرایش متن | `admin:tytxt` | admin.ts:7796 |
| admin.ts:5841 | thankYouHome | 👁️ پیش‌نمایش | `admin:typrev` | admin.ts:7809 |
| admin.ts:5842 | thankYouHome | ⚪ غیرفعال کردن | `admin:tytg` | admin.ts:7823 |
| admin.ts:5842 | thankYouHome | 🟢 فعال کردن | `admin:tytg` | admin.ts:7823 |
| admin.ts:5889 | broadcastKb | 📢 ارسال اعلان | `admin:bcnew` | admin.ts:7851 |
| admin.ts:5890 | broadcastKb | 📊 گزارش ارسال | `admin:bcrep` | admin.ts:7961 |
| admin.ts:5953 | growthHome | 🎟 تخفیف‌ها | `admin:dc` | admin-permissions.ts:120 |
| admin.ts:5954 | growthHome | 🧪 تست رایگان | `admin:tr` | admin.ts:7700 |
| admin.ts:5956 | growthHome | 🎁 دعوت دوستان | `admin:ref` | admin.ts:7990 |
| admin.ts:5984 | commsHome | 🎉 پیام تشکر | `admin:ty` | admin.ts:7696 |
| admin.ts:5985 | commsHome | 📢 اعلان همگانی | `admin:bc` | admin.ts:7693 |
| admin.ts:5987 | commsHome | 📌 عضویت اجباری | `admin:fc` | admin-permissions.ts:120 |
| admin.ts:6070 | referralsHome | 👤 دعوت‌کنندگان | `admin:refl` | admin.ts:8036 |
| admin.ts:6071 | referralsHome | 💵 پاداش‌ها | `admin:refrw:0` | admin.ts:8067 |
| admin.ts:6073 | referralsHome | ⚙️ تنظیمات پاداش | `admin:refset` | admin.ts:7993 |
| admin.ts:6097 | referralConfig | ✏️ تغییر مبلغ پاداش | `admin:refsetamt` | admin.ts:8030 |
| admin.ts:6098 | referralConfig | {st.enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} | `admin:refsettgl` | admin.ts:7996 |
| admin.ts:6139 | securityHome | 🔎 بررسی امنیت | `admin:secchk` | admin.ts:8121 |
| admin.ts:6140 | securityHome | 📋 فعالیت مدیر | `admin:audit:0` | admin.ts:8124 |
| admin.ts:6163 | securityCheck | 🔄 بروزرسانی | `admin:secchk` | admin.ts:8121 |
| admin.ts:6322 | route | ⚪ تأیید غیرفعال‌سازی | `admin:spctgoff` | admin-permissions.ts:120 |
| admin.ts:6351 | route | 👥 کاربر | `admin:usearch` | admin.ts:6386 |
| admin.ts:6352 | route | 📦 سرویس / سفارش | `admin:ssearch` | admin.ts:6647 |
| admin.ts:6482 | route | 🚫 تأیید مسدودسازی | `admin:ubok:{u.id}` | admin.ts:6497 |
| admin.ts:6493 | route | 🔓 تأیید رفع مسدودی | `admin:uubok:{u.id}` | admin.ts:6498 |
| admin.ts:6694 | route | 🔄 تلاش مجدد | `admin:{a}:{b}` | admin-permissions.ts:120 |
| admin.ts:6703 | route | {a === "ssync" ? «🔄 بروزرسانی» : «🔄 بروزرسانی»} | `admin:{a}:{b}` | admin-permissions.ts:120 |
| admin.ts:6755 | route | ۷ روز | `admin:srenc:{b}:7` | admin.ts:6767 |
| admin.ts:6756 | route | ۳۰ روز | `admin:srenc:{b}:30` | admin.ts:6767 |
| admin.ts:6759 | route | ۶۰ روز | `admin:srenc:{b}:60` | admin.ts:6767 |
| admin.ts:6760 | route | ۹۰ روز | `admin:srenc:{b}:90` | admin.ts:6767 |
| admin.ts:6785 | route | ✅ تأیید تمدید | `admin:srenok:{b}:{c}` | admin.ts:6789 |
| admin.ts:6797 | fail | 🔄 تلاش مجدد | `admin:srenok:{b}:{c}` | admin.ts:6789 |
| admin.ts:6866 | route | 🚫 تأیید توقف | `admin:sstopok:{b}` | admin.ts:6881 |
| admin.ts:6877 | route | 🗑️ تأیید حذف | `admin:sdelok:{b}` | admin.ts:6882 |
| admin.ts:6970 | route | 🔄 بروزرسانی | `admin:srvh` | admin.ts:6949 |
| admin.ts:7020 | route | 🔄 بروزرسانی | `admin:srvsync` | admin.ts:6974 |
| admin.ts:7045 | route | {userItemLabel(nm.get(id) ?? "#" + id)} | `admin:u:{id}` | admin.ts:6392 |
| admin.ts:7070 | route | 📡 Inbounds | `admin:xi:{b}` | admin.ts:7082 |
| admin.ts:7071 | route | 👤 Clients | `admin:xc:{b}` | admin.ts:7083 |
| admin.ts:7074 | route | 📶 Traffic | `admin:xt:{b}` | admin.ts:7084 |
| admin.ts:7075 | route | 🧪 تست اتصال | `admin:xtest:{b}` | admin.ts:7087 |
| admin.ts:7103 | route | 🔄 همگام‌سازی | `admin:xtest:{b}` | admin.ts:7087 |
| admin.ts:7114 | route | 🔄 تلاش مجدد | `admin:xtest:{b}` | admin.ts:7087 |
| admin.ts:7139 | route | ⚪ تأیید غیرفعال‌سازی | `admin:srvtgoff:{b}` | admin.ts:7158 |
| admin.ts:7140 | route | ❌ انصراف | `admin:srva:{b}` | admin.ts:7118 |
| admin.ts:7295 | route | ✅ بله، حذف شود | `admin:srvdelok:{b}` | admin.ts:7274 |
| admin.ts:7296 | route | ❌ خیر | `admin:srva:{b}` | admin.ts:7118 |
| admin.ts:7310 | route | ↩️ بازگشت | `admin:srvl` | admin.ts:6943 |
| admin.ts:7346 | route | {KEEP_ROW}✅ موفق | `admin:ftf:ok:0` | admin.ts:7325 |
| admin.ts:7347 | route | ❌ ناموفق | `admin:ftf:fail:0` | admin.ts:7325 |
| admin.ts:7349 | route | {KEEP_ROW}⏳ در انتظار | `admin:ftf:pend:0` | admin.ts:7325 |
| admin.ts:7412 | route | 🚫 تأیید لغو سفارش | `admin:ocanok:{b}` | admin.ts:7416 |
| admin.ts:7513 | route | ❌ انصراف | `admin:t:{b}` | admin.ts:7477 |
| admin.ts:7532 | route | ❌ انصراف | `admin:t:{b}` | admin.ts:7477 |
| admin.ts:7545 | route | {tkE(status)} {tkL(status)} | `admin:tset:{b}:{status}` | admin.ts:7594 |
| admin.ts:7575 | route | {prioE(priority)} {prioL(priority)} | `admin:tpset:{b}:{priority}` | admin.ts:7654 |
| admin.ts:7618 | route | 🆕 درخواست جدید | `menu:support` | handlers.ts:1799 |
| admin.ts:7735 | route | ⚪ تأیید غیرفعال‌سازی | `admin:trtgoff` | admin.ts:7751 |
| admin.ts:7784 | route | 🗑️ حذف تصویر | `admin:tyimgdel` | admin.ts:7788 |
| admin.ts:7836 | route | ⚪ تأیید غیرفعال‌سازی | `admin:tytgoff` | admin.ts:7845 |
| admin.ts:7867 | route | 👤 همه کاربران | `admin:bca:all` | admin.ts:7877 |
| admin.ts:7869 | route | 📦 دارای سرویس | `admin:bca:svc` | admin.ts:7877 |
| admin.ts:7870 | route | ⚪ بدون سرویس | `admin:bca:nosvc` | admin.ts:7877 |
| admin.ts:8013 | route | ⚪ تأیید غیرفعال‌سازی | `admin:refsettgloff` | admin.ts:8023 |
| admin.ts:8059 | route | 👤 {esc(nm.get(id) ?? "#" + id)}: {fa(cnt)} دعوت | `admin:u:{id}` | admin.ts:6392 |
| admin.ts:8107 | route | ✅ {first(r.referrer_user_id)} ← {first(r.referred_user_id)} · {fa(Number(r.reward_amount_toman ?? 0))} | `admin:ref` | admin.ts:7990 |
| admin.ts:8150 | handleAdminText | ↩️ بازگشت | `admin:rep` | admin-permissions.ts:120 |
| admin.ts:8180 | handleAdminText | ➕ ثبت کارت | `admin:cardadd` | admin-permissions.ts:120 |
| admin.ts:8264 | handleAdminText | {KEEP_ROW}🔎 جستجوی دوباره | `admin:fts` | admin.ts:7329 |
| admin.ts:8282 | handleAdminText | 🧾 جزئیات تراکنش | `admin:pay:{p.id}` | admin-permissions.ts:120 |
| admin.ts:8299 | handleAdminText | 🧾 تراکنش‌های کاربر | `admin:ftf:u{u.id}:0` | admin.ts:7325 |
| admin.ts:8372 | handleAdminText | 🔎 جستجوی دوباره | `admin:ssearch` | admin.ts:6647 |
| admin.ts:8424 | handleAdminText | 🔎 جستجوی دوباره | `admin:ssearch` | admin.ts:6647 |
| admin.ts:8448 | handleAdminText | {serviceItemLabel(s.publicId)} | `admin:s:{s.id}` | admin.ts:6654 |
| admin.ts:8504 | handleAdminText | ✅ تأیید و اعمال | `admin:wok:{u.id}:{amount}:{nonce}` | admin.ts:6567 |
| admin.ts:8544 | handleAdminText | ❌ انصراف | `admin:t:{id}` | admin.ts:7477 |
| admin.ts:8564 | handleAdminText | ✍️ ارسال پیام جدید | `ticket:followup:{t.id}` | handlers.ts:2457 |
| admin.ts:8565 | handleAdminText | ✅ مشکلم حل شد | `ticket:resolve:{t.id}` | handlers.ts:2457 |
| admin.ts:8602 | handleAdminText | 🎫 مشاهده درخواست | `admin:t:{t.id}` | admin.ts:7477 |
| admin.ts:8619 | handleAdminText | ❌ انصراف | `admin:t:{id}` | admin.ts:7477 |
| admin.ts:8676 | handleAdminText | ✅ تأیید و ارسال | `admin:bcok` | admin.ts:7889 |
| card-payments.ts:270 | adminAlertKeyboard | 👤 پروفایل کاربر | `admin:u:{p.userId}` | admin.ts:6392 |
| card-payments.ts:270 | adminAlertKeyboard | ❌ رد | `admin:payno:{p.id}` | admin-permissions.ts:120 |
| card-payments.ts:270 | adminAlertKeyboard | ✅ تأیید | `admin:payok:{p.id}` | admin-permissions.ts:120 |
| card-payments.ts:288 | userApprovedKb | 📦 سرویس‌های من | `menu:services` | handlers.ts:1744 |
| card-payments.ts:288 | userApprovedKb | 🛍️ خرید سرویس | `menu:buy` | handlers.ts:1741 |
| card-payments.ts:296 | userRejectedKb | 💳 تلاش دوباره | `menu:wallet` | handlers.ts:1750 |
| card-payments.ts:296 | userRejectedKb | 🎫 پشتیبانی | `menu:support` | handlers.ts:1799 |
| card-payments.ts:300 | HOME_ROW | 🏠 منوی اصلی | `menu:home` | handlers.ts:1738 |
| card-payments.ts:323 | unavailable | ↩️ بازگشت | `menu:wallet` | handlers.ts:1750 |
| card-payments.ts:323 | unavailable | 💬 پشتیبانی | `menu:support` | handlers.ts:1799 |
| card-payments.ts:337 | methodPicker | ↩️ بازگشت | `menu:wallet` | handlers.ts:1750 |
| card-payments.ts:337 | methodPicker | 💳 کارت به کارت | `cpay:card` | — |
| card-payments.ts:367 | amountScreen | {cpFa(v)} | `cpay:amt:{v}` | — |
| card-payments.ts:371 | amountScreen | ↩️ بازگشت | `wallet:add` | card-payments.ts:554 |
| card-payments.ts:371 | amountScreen | ✏️ مبلغ دلخواه | `cpay:custom` | — |
| card-payments.ts:404 | createPayment | ↩️ بازگشت | `cpay:card` | — |
| card-payments.ts:422 | createPayment | 💬 پشتیبانی | `menu:support` | handlers.ts:1799 |
| card-payments.ts:452 | cardInfo | ❌ انصراف | `cpay:x:{p.id}` | admin.ts:7056 |
| card-payments.ts:452 | cardInfo | ↩️ تغییر مبلغ | `cpay:chg:{p.id}` | — |
| card-payments.ts:452 | cardInfo | 📤 ارسال رسید | `cpay:rcpt:{p.id}` | — |
| card-payments.ts:468 | expiredView | ➕ شارژ جدید | `cpay:card` | — |
| card-payments.ts:513 | askReceipt | 👛 کیف پول | `menu:wallet` | handlers.ts:1750 |
| card-payments.ts:526 | askReceipt | ❌ انصراف | `cpay:x:{p.id}` | admin.ts:7056 |
| card-payments.ts:584 | handleCardPayCallback | ❌ انصراف | `menu:wallet` | handlers.ts:1750 |
| card-payments.ts:584 | handleCardPayCallback | ↩️ بازگشت | `cpay:card` | — |
| card-payments.ts:605 | handleCardPayCallback | 👛 کیف پول | `menu:wallet` | handlers.ts:1750 |
| card-payments.ts:625 | handleCardPayText | 👛 کیف پول | `menu:wallet` | handlers.ts:1750 |
| card-payments.ts:641 | handleCardPayText | ❌ انصراف | `menu:wallet` | handlers.ts:1750 |
| card-payments.ts:641 | handleCardPayText | ↩️ بازگشت | `cpay:card` | — |
| card-payments.ts:662 | handleCardPayText | ❌ انصراف | `cpay:x:{p?.id ?? ""}` | admin.ts:7056 |
| card-payments.ts:711 | handleCardPayPhoto | 👛 کیف پول | `menu:wallet` | handlers.ts:1750 |
| dashboard.ts:97 | K | {i === 0 ? «{KEEP_ROW}{label}» : «{label}»} | `{data}` | — |
| dashboard.ts:102 | HOME | 🏠 منوی اصلی | `admin:console` | admin-permissions.ts:120 |
| dashboard.ts:560 | dashboardScreen | 💳 پرداخت‌ها ({fa(s.pendingPayments ?? 0)}) | `admin:fpay:pending:0:dash` | admin.ts:7373 |
| dashboard.ts:564 | dashboardScreen | 💬 تیکت‌ها ({fa(s.openTickets ?? 0)}) | `admin:tl:open:0:dash` | admin.ts:7474 |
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
| dashboard.ts:760 | financeScreen | 💳 در انتظار تأیید | `admin:fpay:pending:0:dash` | admin.ts:7373 |
| dashboard.ts:761 | financeScreen | 🧾 تراکنش‌ها | `admin:ftx:0:dash` | admin.ts:7360 |
| dashboard.ts:763 | financeScreen | 📈 گزارش مالی | `admin:rep:m` | admin-permissions.ts:120 |
| dashboard.ts:827 | servicesScreen | 🟢 فعال | `admin:sl:active:0:dash` | admin.ts:6650 |
| dashboard.ts:828 | servicesScreen | ⌛ منقضی | `admin:sl:expired:0:dash` | admin.ts:6650 |
| dashboard.ts:831 | servicesScreen | 🟡 در حال پردازش | `admin:sl:processing:0:dash` | admin.ts:6650 |
| dashboard.ts:832 | servicesScreen | 🖥 به تفکیک سرور | `admin:sstsrv:0` | admin-permissions.ts:120 |
| dashboard.ts:905 | byServerScreen | ◀️ قبلی | `admin:sstsrv:{p - 1}` | admin-permissions.ts:120 |
| dashboard.ts:906 | byServerScreen | {fa(p + 1)} از {fa(pages)} | `admin:dnop` | admin-permissions.ts:120 |
| dashboard.ts:907 | byServerScreen | بعدی ▶️ | `admin:sstsrv:{p + 1}` | admin-permissions.ts:120 |
| dashboard.ts:953 | serverResultScreen | 🔄 بررسی دوباره | `admin:hsrv` | admin-permissions.ts:120 |
| forced.ts:68 | NAV | ↩️ بازگشت | `admin:fc` | admin-permissions.ts:120 |
| forced.ts:69 | NAV | 🏠 منوی اصلی | `admin:home` | admin.ts:6341 |
| forced.ts:71 | CANCEL | ❌ انصراف | `admin:cancel` | admin.ts:6359 |
| forced.ts:77 | kb | {l} | `{d}` | — |
| forced.ts:284 | gateMessage | 📢 {c.title?.trim() \|\| (c.username ? "@" + c.username : "کانال رسمی ApexNet")} | `URL: {url}` | — |
| forced.ts:289 | gateMessage | ✅ عضو شدم | `fc:check` | — |
| forced.ts:379 | handleCheck | 🔄 تلاش دوباره | `fc:check` | — |
| forced.ts:402 | handleCheck | 🔄 تلاش دوباره | `fc:check` | — |
| forced.ts:450 | home | ➕ افزودن کانال | `admin:fcadd` | admin-permissions.ts:120 |
| forced.ts:452 | home | ↩️ بازگشت | `admin:comms` | admin.ts:7690 |
| forced.ts:453 | home | 🏠 منوی اصلی | `admin:home` | admin.ts:6341 |
| forced.ts:475 | home | 📢 کانال‌ها | `admin:fcl` | admin-permissions.ts:120 |
| forced.ts:476 | home | ➕ افزودن کانال | `admin:fcadd` | admin-permissions.ts:120 |
| forced.ts:479 | home | {enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} | `admin:fctg` | admin-permissions.ts:120 |
| forced.ts:480 | home | 👁 پیش‌نمایش | `admin:fcpv` | admin-permissions.ts:120 |
| forced.ts:483 | home | ↩️ بازگشت | `admin:comms` | admin.ts:7690 |
| forced.ts:484 | home | 🏠 منوی اصلی | `admin:home` | admin.ts:6341 |
| forced.ts:505 | toggleGlobal | 📌 عضویت اجباری | `admin:fc` | admin-permissions.ts:120 |
| forced.ts:506 | toggleGlobal | 🏠 منوی اصلی | `admin:home` | admin.ts:6341 |
| forced.ts:522 | toggleGlobal | ➕ افزودن کانال | `admin:fcadd` | admin-permissions.ts:120 |
| forced.ts:523 | toggleGlobal | ↩️ بازگشت | `admin:fc` | admin-permissions.ts:120 |
| forced.ts:539 | toggleGlobal | 📌 عضویت اجباری | `admin:fc` | admin-permissions.ts:120 |
| forced.ts:540 | toggleGlobal | 🏠 منوی اصلی | `admin:home` | admin.ts:6341 |
| forced.ts:550 | list | ◀️ قبلی | `admin:fcl:p:{page - 1}` | admin-permissions.ts:120 |
| forced.ts:551 | list | بعدی ▶️ | `admin:fcl:p:{page + 1}` | admin-permissions.ts:120 |
| forced.ts:566 | list | {!c.enabled ? "⚪" : c.botIsAdmin ? "🟢" : "⚠️"} {c.username ? "@" + c.username : c.title} | `admin:fc1:{c.id}` | admin-permissions.ts:120 |
| forced.ts:571 | list | ➕ افزودن کانال | `admin:fcadd` | admin-permissions.ts:120 |
| forced.ts:599 | channelPage | 🩺 بررسی ربات | `admin:fcchk:{c.id}` | admin-permissions.ts:120 |
| forced.ts:600 | channelPage | ✏️ ویرایش لینک | `admin:fcln:{c.id}` | admin-permissions.ts:120 |
| forced.ts:603 | channelPage | {c.enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} | `admin:fcct:{c.id}` | admin-permissions.ts:120 |
| forced.ts:604 | channelPage | 🗑 حذف | `admin:fcdel:{c.id}` | admin-permissions.ts:120 |
| forced.ts:607 | channelPage | ↩️ بازگشت | `admin:fcl` | admin-permissions.ts:120 |
| forced.ts:608 | channelPage | 🏠 منوی اصلی | `admin:home` | admin.ts:6341 |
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
| forced.ts:904 | forcedAdminText | 🏠 منوی اصلی | `admin:home` | admin.ts:6341 |
| forced.ts:939 | forcedAdminRoute | ⚪ تأیید غیرفعال‌سازی | `admin:fctgoff` | admin-permissions.ts:120 |
| forced.ts:975 | forcedAdminRoute | ↩️ بازگشت | `admin:fc` | admin-permissions.ts:120 |
| forced.ts:979 | forcedAdminRoute | ↩️ بازگشت | `admin:fc` | admin-permissions.ts:120 |
| forced.ts:1013 | forcedAdminRoute | 🩺 بررسی دوباره | `admin:fcchk:{ch.id}` | admin-permissions.ts:120 |
| forced.ts:1014 | forcedAdminRoute | 📢 صفحه‌ی کانال | `admin:fc1:{ch.id}` | admin-permissions.ts:120 |
| forced.ts:1016 | forcedAdminRoute | 🏠 منوی اصلی | `admin:home` | admin.ts:6341 |
| forced.ts:1053 | forcedAdminRoute | ⚪ تأیید غیرفعال‌سازی | `admin:fcctoff:{ch.id}` | admin-permissions.ts:120 |
| forced.ts:1054 | forcedAdminRoute | ❌ انصراف | `admin:fc1:{ch.id}` | admin-permissions.ts:120 |
| forced.ts:1067 | forcedAdminRoute | 🩺 بررسی ربات | `admin:fcchk:{ch.id}` | admin-permissions.ts:120 |
| forced.ts:1068 | forcedAdminRoute | 📢 صفحه‌ی کانال | `admin:fc1:{ch.id}` | admin-permissions.ts:120 |
| forced.ts:1070 | forcedAdminRoute | 🏠 منوی اصلی | `admin:home` | admin.ts:6341 |
| forced.ts:1088 | forcedAdminRoute | 📢 صفحه‌ی کانال | `admin:fc1:{ch.id}` | admin-permissions.ts:120 |
| forced.ts:1089 | forcedAdminRoute | 📌 عضویت اجباری | `admin:fc` | admin-permissions.ts:120 |
| forced.ts:1091 | forcedAdminRoute | 🏠 منوی اصلی | `admin:home` | admin.ts:6341 |
| forced.ts:1113 | forcedAdminRoute | 📢 صفحه‌ی کانال | `admin:fc1:{ch.id}` | admin-permissions.ts:120 |
| forced.ts:1114 | forcedAdminRoute | 📌 عضویت اجباری | `admin:fc` | admin-permissions.ts:120 |
| forced.ts:1116 | forcedAdminRoute | 🏠 منوی اصلی | `admin:home` | admin.ts:6341 |
| forced.ts:1131 | forcedAdminRoute | 🗑 بله، حذف شود | `admin:fcdelok:{ch.id}` | admin-permissions.ts:120 |
| forced.ts:1132 | forcedAdminRoute | ❌ انصراف | `admin:fc1:{ch.id}` | admin-permissions.ts:120 |
| forced.ts:1154 | forcedAdminRoute | 📢 کانال‌ها | `admin:fcl` | admin-permissions.ts:120 |
| forced.ts:1155 | forcedAdminRoute | 📌 عضویت اجباری | `admin:fc` | admin-permissions.ts:120 |
| forced.ts:1157 | forcedAdminRoute | 🏠 منوی اصلی | `admin:home` | admin.ts:6341 |
| handlers.ts:307 | sendTerms | ✅ قوانین را می‌پذیرم | `terms:accept` | — |
| handlers.ts:1291 | handlePurchaseCallback | ❌ لغو / ❌ Cancel | `buy:cancel` | handlers.ts:1052 |
| handlers.ts:1291 | handlePurchaseCallback | ↩️ بازگشت / ↩️ Back | `buy:back` | handlers.ts:1063 |
| handlers.ts:1291 | handlePurchaseCallback | {language === "fa" ? «➕ افزایش موجودی» : «➕ Add funds»} | `wallet:add` | card-payments.ts:554 |
| handlers.ts:1621 | handleRenewalCallback | ❌ لغو / ❌ Cancel | `renew:cancel` | handlers.ts:1489 |
| handlers.ts:1621 | handleRenewalCallback | ↩️ بازگشت / ↩️ Back | `renew:back` | handlers.ts:1499 |
| handlers.ts:1621 | handleRenewalCallback | {language === "fa" ? «➕ افزایش موجودی» : «➕ Add funds»} | `wallet:add` | card-payments.ts:554 |
| handlers.ts:1889 | handleAdmin | {server.flag} {server.name} · {status} | `admin:test:{server.id}` | handlers.ts:1958 |
| handlers.ts:1890 | handleAdmin | {fa ? «🗑 حذف» : «🗑 Delete»} | `admin:delete:{server.id}` | handlers.ts:2013 |
| handlers.ts:1890 | handleAdmin | {server.enabled ? «{fa ? «🔴 غیرفعال‌سازی» : «🔴 Disable»}» : «{fa ? «🟢 فعال‌سازی» : «🟢 Enable»}»} | `admin:toggle:{server.id}:{!server.enabled}` | admin-permissions.ts:120 |
| handlers.ts:1905 | handleAdmin | ↩️ بازگشت / ↩️ Back | `admin:dashboard` | admin-permissions.ts:120 |
| handlers.ts:1905 | handleAdmin | {fa ? «➕ راهنمای افزودن سرور» : «➕ Add server instructions»} | `admin:add` | handlers.ts:1929 |
| handlers.ts:1941 | handleAdmin | ✅ {ticket.subject} · {ticket.publicId} | `admin:ticket:resolve:{ticket.id}` | handlers.ts:2026 |
| handlers.ts:1945 | handleAdmin | ↩️ بازگشت / ↩️ Back | `admin:dashboard` | admin-permissions.ts:120 |
| handlers.ts:2147 | registerBotHandlers | ↩️ بازگشت / ↩️ Back | `menu:home` | handlers.ts:1738 |
| handlers.ts:2517 | registerBotHandlers | ↩️ بازگشت / ↩️ Back | `menu:settings` | handlers.ts:1833 |
| keyboards.ts:8 | languageKeyboard | 🇬🇧 English | `language:en` | handlers.ts:2393 |
| keyboards.ts:8 | languageKeyboard | 🇮🇷 فارسی | `language:fa` | handlers.ts:2392 |
| keyboards.ts:14 | mainKeyboard | 👤 حساب کاربری / 👤 Account | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| keyboards.ts:14 | mainKeyboard | 💬 پشتیبانی / 💬 Support | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| keyboards.ts:14 | mainKeyboard | 🎁 دعوت دوستان / 🎁 Invite friends | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| keyboards.ts:14 | mainKeyboard | 📱 راهنمای اتصال / 📲 Connection guide | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| keyboards.ts:14 | mainKeyboard | 💳 کیف پول / 💳 Wallet | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| keyboards.ts:14 | mainKeyboard | 🧪 تست رایگان / 🆓 Free trial | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| keyboards.ts:14 | mainKeyboard | 📦 سرویس‌های من / 📦 My services | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| keyboards.ts:14 | mainKeyboard | 🛒 خرید سرویس / 🛍️ Buy service | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| keyboards.ts:32 | accountKeyboard | 🎁 دعوت دوستان / 🎁 Invite friends | `menu:referrals` | handlers.ts:1775 |
| keyboards.ts:32 | accountKeyboard | {KEEP_ROW}📦 سرویس‌های من / 📦 My services | `menu:services` | handlers.ts:1744 |
| keyboards.ts:32 | accountKeyboard | 🛒 خرید سرویس / 🛍️ Buy service | `menu:buy` | handlers.ts:1741 |
| keyboards.ts:32 | accountKeyboard | {KEEP_ROW}{(fa ? "💳 افزایش موجودی" : "💳 Add funds")} | `wallet:add` | card-payments.ts:554 |
| keyboards.ts:73 | backKeyboard | ↩️ بازگشت / ↩️ Back | `{callback}` | — |
| keyboards.ts:79 | buyUnavailableKeyboard | {fa ? «🔙 منوی اصلی» : «🔙 Main menu»} | `menu:home` | handlers.ts:1738 |
| keyboards.ts:79 | buyUnavailableKeyboard | {KEEP_ROW}💬 پشتیبانی / 💬 Support | `menu:support` | handlers.ts:1799 |
| keyboards.ts:87 | guideKeyboard | {KEEP_ROW}💬 پشتیبانی / 💬 Support | `menu:support` | handlers.ts:1799 |
| keyboards.ts:87 | guideKeyboard | {fa ? «📥 دانلود برنامه‌ها» : «📥 Download apps»} | `menu:apps` | handlers.ts:1796 |
| keyboards.ts:87 | guideKeyboard | {KEEP_ROW}📦 سرویس‌های من / 📦 My services | `menu:services` | handlers.ts:1744 |
| keyboards.ts:105 | appsKeyboard | {(i % 2 === 0 ? KEEP_ROW : "")}{app.label} | `URL: {app.url}` | — |
| keyboards.ts:108 | appsKeyboard | {language === "fa" ? «🔙 بازگشت» : «↩️ بازگشت / ↩️ Back»} | `menu:guide` | handlers.ts:1793 |
| keyboards.ts:115 | serverKeyboard | {servers[i]!.flag} {servers[i]!.name} | `buy:server:{servers[i]!.id}` | handlers.ts:1145 |
| keyboards.ts:117 | serverKeyboard | {second.flag} {second.name} | `buy:server:{second.id}` | handlers.ts:1145 |
| keyboards.ts:120 | serverKeyboard | ❌ لغو / ❌ Cancel | `buy:cancel` | handlers.ts:1052 |
| keyboards.ts:120 | serverKeyboard | ↩️ بازگشت / ↩️ Back | `menu:home` | handlers.ts:1738 |
| keyboards.ts:126 | volumeKeyboard | {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(volume)} {language === "fa" ? "گیگابایت" : "GB"} | `buy:volume:{volume}` | handlers.ts:1193 |
| keyboards.ts:133 | volumeKeyboard | {language === "fa" ? «✏️ حجم دلخواه» : «✏️ Custom volume»} | `buy:volume:custom` | handlers.ts:1170 |
| keyboards.ts:136 | volumeKeyboard | ❌ لغو / ❌ Cancel | `buy:cancel` | handlers.ts:1052 |
| keyboards.ts:136 | volumeKeyboard | ↩️ بازگشت / ↩️ Back | `buy:back` | handlers.ts:1063 |
| keyboards.ts:143 | customVolumeKeyboard | ❌ لغو / ❌ Cancel | `buy:volume:cancel` | handlers.ts:1170 |
| keyboards.ts:149 | durationKeyboard | {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(days)} {language === "fa" ? "روز" : "days"} | `buy:days:{days}` | handlers.ts:2471 |
| keyboards.ts:155 | durationKeyboard | ❌ لغو / ❌ Cancel | `buy:cancel` | handlers.ts:1052 |
| keyboards.ts:155 | durationKeyboard | ↩️ بازگشت / ↩️ Back | `buy:back` | handlers.ts:1063 |
| keyboards.ts:168 | discountButton | {hasDiscount ? «{fa ? «🗑️ حذف کد تخفیف» : «🗑️ Remove discount code»}» : «{fa ? «🏷️ اعمال کد تخفیف» : «🏷️ Apply discount code»}»} | `{hasDiscount ? «{prefix}:discount:remove» : «{prefix}:discount:apply»}` | — |
| keyboards.ts:185 | reviewKeyboard | {KEEP_ROW}{fa ? "✅ تأیید و پرداخت" : "✅ Confirm and pay"} | `buy:confirm` | handlers.ts:1251 |
| keyboards.ts:189 | reviewKeyboard | {KEEP_ROW}{fa ? "🎟 اعمال کد تخفیف" : "🎟 Apply discount code"} | `buy:discount:apply` | handlers.ts:2471 |
| keyboards.ts:193 | reviewKeyboard | {fa ? «🔙 بازگشت» : «🔙 Back»} | `buy:back` | handlers.ts:1063 |
| keyboards.ts:193 | reviewKeyboard | {KEEP_ROW}{fa ? "❌ لغو" : "❌ Cancel"} | `buy:cancel` | handlers.ts:1052 |
| keyboards.ts:213 | servicesKeyboard | {first.status === "active" ? "🟢" : "🔴"} {first.isTrial ? "🆓 " : ""}{first.code} {first.flag} | `service:view:{first.id}` | handlers.ts:2586 |
| keyboards.ts:218 | servicesKeyboard | {second.status === "active" ? "🟢" : "🔴"} {second.isTrial ? "🆓 " : ""}{second.code} {second.flag} | `service:view:{second.id}` | handlers.ts:2586 |
| keyboards.ts:226 | servicesKeyboard | {KEEP_ROW}{(language === "fa" ? "🔙 منوی اصلی" : "🔙 Main menu")} | `menu:home` | handlers.ts:1738 |
| keyboards.ts:226 | servicesKeyboard | 📱 راهنمای اتصال / 📲 Connection guide | `menu:guide` | handlers.ts:1793 |
| keyboards.ts:226 | servicesKeyboard | {KEEP_ROW}🛒 خرید سرویس / 🛍️ Buy service | `menu:buy` | handlers.ts:1741 |
| keyboards.ts:232 | servicesKeyboard | ↩️ بازگشت / ↩️ Back | `menu:home` | handlers.ts:1738 |
| keyboards.ts:232 | servicesKeyboard | 🛒 خرید سرویس / 🛍️ Buy service | `menu:buy` | handlers.ts:1741 |
| keyboards.ts:240 | serviceKeyboard | ↩️ بازگشت / ↩️ Back | `menu:services` | handlers.ts:1744 |
| keyboards.ts:240 | serviceKeyboard | {canRenew ? «{(fa ? "🔄 تمدید سرویس" : "🔄 Renew service")}» : «{fa ? «↩️ بازگشت» : «↩️ Back»}»} | `{canRenew ? «service:renew:{serviceId}» : «menu:services»}` | — |
| keyboards.ts:240 | serviceKeyboard | {fa ? «📊 مصرف سرویس» : «📊 Service usage»} | `service:usage:{serviceId}` | handlers.ts:2586 |
| keyboards.ts:240 | serviceKeyboard | {fa ? «📱 QR کد» : «📱 QR code»} | `service:qr:{serviceId}` | handlers.ts:2586 |
| keyboards.ts:240 | serviceKeyboard | {fa ? «🔐 دریافت کانفیگ» : «🔐 Get configuration»} | `service:config:{serviceId}` | handlers.ts:2586 |
| keyboards.ts:257 | renewalDurationKeyboard | {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(duration)} {language === "fa" ? "روز" : "days"} | `renew:days:{duration}` | handlers.ts:1485 |
| keyboards.ts:263 | renewalDurationKeyboard | ❌ لغو / ❌ Cancel | `renew:cancel` | handlers.ts:1489 |
| keyboards.ts:263 | renewalDurationKeyboard | ↩️ بازگشت / ↩️ Back | `renew:back` | handlers.ts:1499 |
| keyboards.ts:270 | renewalReviewKeyboard | ✅ تأیید / ✅ Confirm | `renew:confirm` | handlers.ts:1485 |
| keyboards.ts:272 | renewalReviewKeyboard | ❌ لغو / ❌ Cancel | `renew:cancel` | handlers.ts:1489 |
| keyboards.ts:272 | renewalReviewKeyboard | ↩️ بازگشت / ↩️ Back | `renew:back` | handlers.ts:1499 |
| keyboards.ts:278 | purchaseSuccessKeyboard | {fa ? «🏠 منوی اصلی» : «🏠 Main menu»} | `menu:home` | handlers.ts:1738 |
| keyboards.ts:278 | purchaseSuccessKeyboard | {fa ? «📦 سرویس‌های من» : «📦 My services»} | `menu:services` | handlers.ts:1744 |
| keyboards.ts:278 | purchaseSuccessKeyboard | {fa ? «📱 QR کد» : «📱 QR code»} | `service:qr:{serviceId}` | handlers.ts:2586 |
| keyboards.ts:278 | purchaseSuccessKeyboard | {fa ? «🔐 دریافت کانفیگ» : «🔐 Get configuration»} | `service:config:{serviceId}` | handlers.ts:2586 |
| keyboards.ts:288 | walletKeyboard | {fa ? «🔙 منوی اصلی» : «🔙 Main menu»} | `menu:home` | handlers.ts:1738 |
| keyboards.ts:288 | walletKeyboard | {KEEP_ROW}🛒 خرید سرویس / 🛍️ Buy service | `menu:buy` | handlers.ts:1741 |
| keyboards.ts:288 | walletKeyboard | {fa ? «📜 تاریخچه تراکنش‌ها» : «📜 Transaction history»} | `wallet:transactions` | handlers.ts:2483 |
| keyboards.ts:288 | walletKeyboard | {KEEP_ROW}{(fa ? "➕ افزایش موجودی" : "➕ Add funds")} | `wallet:add` | card-payments.ts:554 |
| keyboards.ts:298 | supportKeyboard | {fa ? «🏠 منوی اصلی» : «🏠 Main menu»} | `menu:home` | handlers.ts:1738 |
| keyboards.ts:298 | supportKeyboard | {fa ? «↩️ بازگشت» : «↩️ Back»} | `menu:home` | handlers.ts:1738 |
| keyboards.ts:298 | supportKeyboard | {(fa ? "📋 درخواست‌های من" : "📋 My requests")}{(activeTickets > 0 ? ` (${new Intl.NumberFormat(fa ? "fa-IR" : "en-US").format(activeTickets)})` : "")} | `menu:tickets` | handlers.ts:1824 |
| keyboards.ts:298 | supportKeyboard | {fa ? «❓ سایر موارد» : «❓ Other»} | `support:subject:other` | handlers.ts:2452 |
| keyboards.ts:298 | supportKeyboard | {fa ? «🛒 مشکل خرید» : «🛒 Purchase»} | `support:subject:purchase` | handlers.ts:2452 |
| keyboards.ts:298 | supportKeyboard | {fa ? «💳 مشکل پرداخت» : «💳 Payment»} | `support:subject:payment` | handlers.ts:2452 |
| keyboards.ts:298 | supportKeyboard | {fa ? «📦 مشکل سرویس» : «📦 Service»} | `support:subject:service` | handlers.ts:2452 |
| keyboards.ts:298 | supportKeyboard | {fa ? «🔌 مشکل اتصال» : «🔌 Connection»} | `support:subject:connection` | handlers.ts:2452 |
| keyboards.ts:320 | settingsKeyboard | ↩️ بازگشت / ↩️ Back | `menu:home` | handlers.ts:1738 |
| keyboards.ts:320 | settingsKeyboard | {fa ? «📅 اعلان انقضا» : «📅 Expiry alerts»} | `settings:toggle:expiry` | handlers.ts:2521 |
| keyboards.ts:320 | settingsKeyboard | {fa ? «💳 اعلان پرداخت» : «💳 Payment alerts»} | `settings:toggle:payment` | handlers.ts:2521 |
| keyboards.ts:320 | settingsKeyboard | {fa ? «🔔 اعلان سرویس» : «🔔 Service alerts»} | `settings:toggle:service` | handlers.ts:2521 |
| keyboards.ts:320 | settingsKeyboard | {fa ? «🌐 تغییر زبان» : «🌐 Change language»} | `settings:language` | handlers.ts:2516 |
| keyboards.ts:333 | ticketSubjectsKeyboard | ↩️ بازگشت / ↩️ Back | `menu:support` | handlers.ts:1799 |
| keyboards.ts:333 | ticketSubjectsKeyboard | {fa ? «❓ سایر موارد» : «❓ Other»} | `support:subject:other` | handlers.ts:2452 |
| keyboards.ts:333 | ticketSubjectsKeyboard | {fa ? «🛒 مشکل خرید» : «🛒 Purchase issue»} | `support:subject:purchase` | handlers.ts:2452 |
| keyboards.ts:333 | ticketSubjectsKeyboard | {fa ? «💳 مشکل پرداخت» : «💳 Payment issue»} | `support:subject:payment` | handlers.ts:2452 |
| keyboards.ts:333 | ticketSubjectsKeyboard | {fa ? «📦 مشکل سرویس» : «📦 Service issue»} | `support:subject:service` | handlers.ts:2452 |
| keyboards.ts:333 | ticketSubjectsKeyboard | {fa ? «🔌 مشکل اتصال» : «🔌 Connection issue»} | `support:subject:connection` | handlers.ts:2452 |
| keyboards.ts:347 | discountPromptKeyboard | ❌ لغو / ❌ Cancel | `{prefix}:discount:cancel` | — |
| keyboards.ts:356 | trialIntroKeyboard | ❌ انصراف / ❌ Cancel | `trial:cancel` | admin.ts:6359 |
| keyboards.ts:356 | trialIntroKeyboard | ✅ تایید و دریافت / ✅ Confirm and claim | `trial:confirm` | — |
| keyboards.ts:364 | trialNameKeyboard | 🔙 بازگشت / 🔙 Back | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| keyboards.ts:364 | trialNameKeyboard | ⚡ ApexNet Test | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| keyboards.ts:364 | trialNameKeyboard | 👤 {name} | `(reply-keyboard button — sends its label as text)` | menuActionFromLabel |
| keyboards.ts:374 | trialSuccessKeyboard | 📱 راهنمای اتصال / 📲 Connection guide | `menu:guide` | handlers.ts:1793 |
| keyboards.ts:374 | trialSuccessKeyboard | {KEEP_ROW}{(fa ? "🛒 خرید سرویس" : "🛒 Buy service")} | `menu:buy` | handlers.ts:1741 |
| keyboards.ts:374 | trialSuccessKeyboard | {KEEP_ROW}{(fa ? "📦 سرویس‌های من" : "📦 My services")} | `menu:services` | handlers.ts:1744 |
| keyboards.ts:384 | trialUnavailableKeyboard | 💬 پشتیبانی / 💬 Support | `menu:support` | handlers.ts:1799 |
| keyboards.ts:384 | trialUnavailableKeyboard | {KEEP_ROW}{(fa ? "🛒 خرید سرویس" : "🛒 Buy service")} | `menu:buy` | handlers.ts:1741 |
| keyboards.ts:394 | trialFailedKeyboard | {trialHome(fa)} | `menu:home` | handlers.ts:1738 |
| keyboards.ts:394 | trialFailedKeyboard | {trialBack(fa)} | `menu:home` | handlers.ts:1738 |
| keyboards.ts:394 | trialFailedKeyboard | 💬 پشتیبانی / 💬 Support | `menu:support` | handlers.ts:1799 |
| referrals.ts:79 | referralScreen | {KEEP_ROW}🔙 منوی اصلی | `menu:home` | handlers.ts:1738 |
| referrals.ts:79 | referralScreen | {KEEP_ROW}📤 ارسال لینک برای دوستان | `URL: https://t.me/share/url?url={encodeURIComponent(link)}` | — |
| referrals.ts:113 | referralList | {r.reward_status === "paid" ? "✅" : r.reward_status === "available" ? "🎁" : "⏳"} {name} · {jday(r.created_at)} | `{r.reward_status === "available" ? «referral:claim:{r.id}» : «ref:noop»}` | — |
| referrals.ts:118 | referralList | ◀️ قبلی | `ref:list:{page - 1}` | — |
| referrals.ts:119 | referralList | بعدی ▶️ | `ref:list:{page + 1}` | — |
| referrals.ts:121 | referralList | 🏠 منوی اصلی | `menu:home` | handlers.ts:1738 |
| referrals.ts:121 | referralList | ↩️ بازگشت | `menu:referrals` | handlers.ts:1775 |
| referrals.ts:149 | handleReferralCallback | {language === "fa" ? «🏠 منوی اصلی» : «🏠 Main menu»} | `menu:home` | handlers.ts:1738 |
| referrals.ts:149 | handleReferralCallback | {language === "fa" ? «🎁 دریافت پاداش» : «🎁 Claim reward»} | `{data}` | — |
| sched-admin.ts:387 | settingsScreen | 🔐 امنیت | `admin:sec` | admin.ts:8118 |
| sched-admin.ts:388 | settingsScreen | 💬 تنظیمات پشتیبانی | `admin:spc` | admin-permissions.ts:120 |
| sched-admin.ts:389 | settingsScreen | 👥 مدیران | `admin:am` | admin-management.ts:233 |
| sched-admin.ts:391 | settingsScreen | ↩️ بازگشت | `admin:home` | admin.ts:6341 |
| sched-admin.ts:392 | settingsScreen | 🏠 منوی اصلی | `admin:home` | admin.ts:6341 |
| sched-pure.ts:334 | userAlertKeyboard | {t.off} | `al:off:{serviceId}` | — |
| sched-pure.ts:334 | userAlertKeyboard | {t.usage} | `al:us:{serviceId}` | admin.ts:6398 |
| sched-pure.ts:334 | userAlertKeyboard | {t.renew} | `al:rn:{serviceId}` | — |
| sched-pure.ts:387 | trialEndMessage | 🏠 منوی اصلی | `menu:home` | handlers.ts:1738 |
| sched-pure.ts:387 | trialEndMessage | 🛒 خرید سرویس | `menu:buy` | handlers.ts:1741 |
| sched-pure.ts:400 | mutedMessage | {t.on} | `al:on:{serviceId}` | — |
| sched-pure.ts:426 | serverDownMessage | 🖥 صفحه‌ی سرور | `admin:srv:{sv.id}` | admin.ts:6946 |
| sched-pure.ts:426 | serverDownMessage | 🩺 بررسی سلامت | `admin:srvh` | admin.ts:6949 |
| sched-pure.ts:447 | serverUpMessage | 🖥 صفحه‌ی سرور | `admin:srv:{sv.id}` | admin.ts:6946 |
| sched-pure.ts:467 | overdueMessage | 🏠 منوی اصلی | `admin:home` | admin.ts:6341 |
| sched-pure.ts:467 | overdueMessage | ↩️ بازگشت | `admin:fin` | admin.ts:7315 |
| sched-pure.ts:467 | overdueMessage | 💳 پرداخت‌های در انتظار | `admin:fpay:pending:0` | admin.ts:7373 |
| server-settings.ts:195 | keyboard | {label} | `{data}` | — |
| server-settings.ts:202 | editButton | {SERVER_FIELDS[f].emoji} {f === "tls" ? "رمزنگاری" : f === "panel_username" ? "نام کاربری" : SERVER_FIELDS[f].title} | `admin:sse:{s.id}:{f}` | admin-permissions.ts:120 |
| server-settings.ts:239 | serverSettingsView | {s.enabled ? «⚪ غیرفعال کردن» : «🟢 فعال کردن»} | `admin:srvtg:{s.id}` | admin.ts:7121 |
| server-settings.ts:242 | serverSettingsView | {KEEP_ROW}↩️ بازگشت | `admin:srv:{s.id}` | admin.ts:6946 |
| server-settings.ts:258 | serverSettingsView | 🗑 حذف سرور | `admin:srvdel:{s.id}` | admin.ts:7273 |
| server-settings.ts:278 | serverEditView | 🔁 تلاش دوباره | `admin:ssr:{s.id}:{f}` | admin-permissions.ts:120 |
| server-settings.ts:279 | serverEditView | 🔁 تلاش دوباره | `admin:ssok:{s.id}:{f}` | admin-permissions.ts:120 |
| server-settings.ts:280 | serverEditView | 🌐 همان دامنه پنل | `admin:ssd:{s.id}:{f}` | admin-permissions.ts:120 |
| server-settings.ts:282 | serverEditView | ❌ خیر | `admin:sst:{s.id}:{f}:0` | admin-permissions.ts:120 |
| server-settings.ts:282 | serverEditView | ✅ بله | `admin:sst:{s.id}:{f}:1` | admin-permissions.ts:120 |
| server-settings.ts:283 | serverEditView | ❌ انصراف | `admin:ssx:{s.id}:{f}` | admin-permissions.ts:120 |
| server-settings.ts:467 | accept | ✅ بله، ذخیره شود | `admin:ssok:{s.id}:{st.field}` | admin-permissions.ts:120 |
| server-settings.ts:468 | accept | ❌ خیر | `admin:ssx:{s.id}:{st.field}` | admin-permissions.ts:120 |
| server-settings.ts:508 | serverSettingsCallback | ↩️ بازگشت | `admin:srvl` | admin.ts:6943 |
| server-settings.ts:594 | serverSettingsText | ↩️ بازگشت | `admin:srvl` | admin.ts:6943 |
| support-contact.ts:94 | supportContactKeyboard | {KEEP_ROW}{L(language, "👨‍💻 ارتباط با پشتیبانی", "👨‍💻 Contact support")} | `URL: {supportUrl(username)}` | — |
| support-contact.ts:99 | supportContactKeyboard | {KEEP_ROW}{L(language, "📢 کانال اطلاع‌رسانی", "📢 Announcement channel")} | `URL: {channelUrl}` | — |
| support-contact.ts:130 | supportUnavailableKeyboard | {L(language, "🏠 منوی اصلی", "🏠 Main menu")} | `menu:home` | handlers.ts:1738 |
| support-contact.ts:154 | supportSettingsKeyboard | ↩️ بازگشت | `admin:set` | admin-permissions.ts:120 |
| support-contact.ts:154 | supportSettingsKeyboard | {KEEP_ROW}🏠 منوی اصلی | `admin:home` | admin.ts:6341 |
| support-contact.ts:154 | supportSettingsKeyboard | {KEEP_ROW}{(c.enabled ? "⚪ غیرفعال کردن" : "🟢 فعال کردن")} | `admin:spctg` | admin-permissions.ts:120 |
| support-contact.ts:154 | supportSettingsKeyboard | {KEEP_ROW}✏️ تغییر آیدی پشتیبانی | `admin:spcedit` | admin-permissions.ts:120 |
| support-contact.ts:169 | supportEditCancelKeyboard | ❌ انصراف | `admin:spc` | admin-permissions.ts:120 |
| support-contact.ts:179 | supportSavedKeyboard | ↩️ بازگشت | `admin:spc` | admin-permissions.ts:120 |
| support-contact.ts:179 | supportSavedKeyboard | {KEEP_ROW}💬 تست لینک | `URL: {supportUrl(username)}` | — |
| support.ts:82 | supportNav | {L(language, "🏠 منوی اصلی", "🏠 Main menu")} | `menu:home` | handlers.ts:1738 |
| support.ts:82 | supportNav | {L(language, "↩️ بازگشت", "↩️ Back")} | `{back}` | — |
| support.ts:87 | supportCancel | {L(language, "❌ انصراف", "❌ Cancel")} | `menu:support` | handlers.ts:1799 |
| support.ts:89 | supportSavedKeyboard | {L(language, "🏠 منوی اصلی", "🏠 Main menu")} | `menu:home` | handlers.ts:1738 |
| support.ts:89 | supportSavedKeyboard | {L(language, "📋 درخواست‌های من", "📋 My requests")} | `menu:tickets` | handlers.ts:1824 |
| support.ts:249 | supportListKeyboard | {supportStatus(ticket.status, language)[0]} {supportType(ticket.subject, language).slice(0, 40)} · {relativeTime(ticket.createdAt, language)} | `ticket:view:{ticket.id}` | handlers.ts:2457 |
| support.ts:256 | supportListKeyboard | {L(language, "💬 ثبت درخواست", "💬 Submit a request")} | `menu:support` | handlers.ts:1799 |
| support.ts:258 | supportListKeyboard | {L(language, "◀️ قبلی", "◀️ Previous")} | `ticket:list:{page.page - 1}` | handlers.ts:2457 |
| support.ts:260 | supportListKeyboard | {L(language, "بعدی ▶️", "Next ▶️")} | `ticket:list:{page.page + 1}` | handlers.ts:2457 |
| support.ts:295 | supportDetailKeyboard | {L(language, "✉️ ارسال پیام", "✉️ Send message")} | `ticket:followup:{ticket.id}` | handlers.ts:2457 |
| support.ts:300 | supportDetailKeyboard | {L(language, "✅ مشکل حل شد", "✅ Problem solved")} | `ticket:resolve:{ticket.id}` | handlers.ts:2457 |
| support.ts:322 | supportReplyKeyboard | {L(language, "🏠 منوی اصلی", "🏠 Main menu")} | `menu:home` | handlers.ts:1738 |
| support.ts:322 | supportReplyKeyboard | {L(language, "✅ مشکل حل شد", "✅ Problem solved")} | `ticket:resolve:{id}` | handlers.ts:2457 |
| support.ts:322 | supportReplyKeyboard | {L(language, "✉️ پاسخ", "✉️ Reply")} | `ticket:followup:{id}` | handlers.ts:2457 |
| thank-you.ts:62 | thankYouKeyboard | 📦 سرویس من | `menu:services` | handlers.ts:1744 |
| thank-you.ts:62 | thankYouKeyboard | 💬 پشتیبانی | `menu:support` | handlers.ts:1799 |
| thank-you.ts:62 | thankYouKeyboard | 🎁 دعوت دوستان | `menu:referrals` | handlers.ts:1775 |
| usage.ts:170 | usagePage | {t.bHome} | `menu:home` | handlers.ts:1738 |
| usage.ts:170 | usagePage | {t.bBack} | `service:view:{id}` | handlers.ts:2586 |
| usage.ts:170 | usagePage | {t.bBuy} | `menu:buy` | handlers.ts:1741 |
| usage.ts:170 | usagePage | {t.bRenew} | `service:renew:{id}` | handlers.ts:2586 |
| usage.ts:205 | usagePage | {t.bHome} | `menu:home` | handlers.ts:1738 |
| usage.ts:205 | usagePage | {t.bBack} | `service:view:{id}` | handlers.ts:2586 |
| usage.ts:205 | usagePage | {t.bRefresh} | `service:refresh:{id}` | handlers.ts:2586 |
| usage.ts:205 | usagePage | {t.bConfig} | `service:config:{id}` | handlers.ts:2586 |
| usage.ts:205 | usagePage | {t.bRenew} | `service:renew:{id}` | handlers.ts:2586 |
| usage.ts:213 | usagePage | {t.bHome} | `menu:home` | handlers.ts:1738 |
| usage.ts:213 | usagePage | {t.bBack} | `service:view:{id}` | handlers.ts:2586 |
| usage.ts:213 | usagePage | {t.bRefresh} | `service:refresh:{id}` | handlers.ts:2586 |
| usage.ts:213 | usagePage | {t.bRenew} | `service:renew:{id}` | handlers.ts:2586 |
| usage.ts:213 | usagePage | {t.bQr} | `service:qr:{id}` | handlers.ts:2586 |
| usage.ts:213 | usagePage | {t.bConfig} | `service:config:{id}` | handlers.ts:2586 |
| usage.ts:240 | usageErrorPage | {t.bHome} | `menu:home` | handlers.ts:1738 |
| usage.ts:240 | usageErrorPage | {t.bBack} | `service:view:{serviceId}` | handlers.ts:2586 |
| usage.ts:240 | usageErrorPage | {t.bSupport} | `menu:support` | handlers.ts:1799 |
| usage.ts:240 | usageErrorPage | {t.bRetry} | `service:refresh:{serviceId}` | handlers.ts:2586 |

Labels shown as `{t.key}` / `{messages[language].key}` resolve to the messages.ts key of the same name (Section 3).

## 6. Shared/Common Messages

messages.ts keys used from several handlers or used for errors/cancellation. Every trigger location is listed.

#### adminManagement
**File:** `src/lib/bot/messages.ts` (fa line 7, en line 350)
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
**File:** `src/lib/bot/messages.ts` (fa line 160, en line 500)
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
**File:** `src/lib/bot/messages.ts` (fa line 164, en line 504)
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
**File:** `src/lib/bot/messages.ts` (fa line 166, en line 506)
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
**File:** `src/lib/bot/messages.ts` (fa line 342, en line 682)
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
**File:** `src/lib/bot/messages.ts` (fa line 344, en line 684)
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
**Used in:** `src/lib/bot/admin-ui.ts → BACK_LABEL()`, `src/lib/bot/admin.ts → BACK()`, `src/lib/bot/admin.ts → actionsKb()`, `src/lib/bot/admin.ts → SRV_BACK_TO_LIST()`, `src/lib/bot/admin.ts → DC_CANCELLED()`, `src/lib/bot/admin.ts → DC_TO_LIST()`, `src/lib/bot/admin.ts → discountStats()`, `src/lib/bot/admin.ts → dcSaved()`, `src/lib/bot/admin.ts → discountRoute()`, `src/lib/bot/admin.ts → route()`, `src/lib/bot/admin.ts → handleAdminText()`, `src/lib/bot/card-payments.ts → unavailable()`, `src/lib/bot/card-payments.ts → methodPicker()`, `src/lib/bot/card-payments.ts → amountScreen()`, `src/lib/bot/card-payments.ts → createPayment()`, `src/lib/bot/card-payments.ts → handleCardPayCallback()`, `src/lib/bot/card-payments.ts → handleCardPayText()`, `src/lib/bot/dashboard.ts → BACK()`, `src/lib/bot/forced.ts → NAV()`, `src/lib/bot/forced.ts → home()`, `src/lib/bot/forced.ts → toggleGlobal()`, `src/lib/bot/forced.ts → channelPage()`, `src/lib/bot/forced.ts → startAdd()`, `src/lib/bot/forced.ts → resolveAndAdd()`, `src/lib/bot/forced.ts → forcedAdminRoute()`, `src/lib/bot/keyboards.ts → serviceKeyboard()`, `src/lib/bot/keyboards.ts → supportKeyboard()`, `src/lib/bot/keyboards.ts → trialBack()`, `src/lib/bot/referrals.ts → referralList()`, `src/lib/bot/sched-admin.ts → BACK()`, `src/lib/bot/sched-admin.ts → settingsScreen()`, `src/lib/bot/sched-pure.ts → overdueMessage()`, `src/lib/bot/server-settings.ts → serverSettingsCallback()`, `src/lib/bot/server-settings.ts → serverSettingsText()`, `src/lib/bot/support-contact.ts → supportSettingsKeyboard()`, `src/lib/bot/support-contact.ts → supportSavedKeyboard()`, `src/lib/bot/support.ts → supportNav()`, `src/lib/bot/usage.ts → STR()`

```
🏠 منوی اصلی
```
**Used in:** `src/lib/bot/admin-ui.ts → HOME_LABEL()`, `src/lib/bot/admin.ts → HOME()`, `src/lib/bot/admin.ts → userHomeKb()`, `src/lib/bot/card-payments.ts → HOME_ROW()`, `src/lib/bot/commands.ts → publicCommands()`, `src/lib/bot/dashboard.ts → HOME()`, `src/lib/bot/forced.ts → NAV()`, `src/lib/bot/forced.ts → home()`, `src/lib/bot/forced.ts → toggleGlobal()`, `src/lib/bot/forced.ts → channelPage()`, `src/lib/bot/forced.ts → forcedAdminText()`, `src/lib/bot/forced.ts → forcedAdminRoute()`, `src/lib/bot/handlers.ts → membershipPassed()`, `src/lib/bot/keyboards.ts → purchaseSuccessKeyboard()`, `src/lib/bot/keyboards.ts → supportKeyboard()`, `src/lib/bot/keyboards.ts → trialHome()`, `src/lib/bot/referrals.ts → referralList()`, `src/lib/bot/referrals.ts → handleReferralCallback()`, `src/lib/bot/sched-admin.ts → settingsScreen()`, `src/lib/bot/sched-pure.ts → trialEndMessage()`, `src/lib/bot/sched-pure.ts → overdueMessage()`, `src/lib/bot/support-contact.ts → supportUnavailableKeyboard()`, `src/lib/bot/support-contact.ts → supportSettingsKeyboard()`, `src/lib/bot/support.ts → supportNav()`, `src/lib/bot/support.ts → supportSavedKeyboard()`, `src/lib/bot/support.ts → supportReplyKeyboard()`, `src/lib/bot/usage.ts → STR()`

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
**Used in:** `src/lib/bot/admin.ts → walletKb()`, `src/lib/bot/admin.ts → route()`, `src/lib/bot/handlers.ts → handlePurchaseCallback()`, `src/lib/bot/handlers.ts → handleRenewalCallback()`, `src/lib/bot/keyboards.ts → walletKeyboard()`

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
**Used in:** `src/lib/bot/admin.ts → renewalNoticeKb()`, `src/lib/bot/keyboards.ts → appsKeyboard()`, `src/lib/bot/keyboards.ts → reviewKeyboard()`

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
**Used in:** `src/lib/bot/card-payments.ts → userApprovedKb()`, `src/lib/bot/commands.ts → publicCommands()`, `src/lib/bot/keyboards.ts → purchaseSuccessKeyboard()`, `src/lib/bot/keyboards.ts → trialSuccessKeyboard()`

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
**Used in:** `src/lib/bot/commands.ts → publicCommands()`, `src/lib/bot/keyboards.ts → trialSuccessKeyboard()`, `src/lib/bot/keyboards.ts → trialUnavailableKeyboard()`, `src/lib/bot/sched-pure.ts → trialEndMessage()`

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
**Used in:** `src/lib/bot/handlers.ts → handleCustomVolumeText()`, `src/lib/bot/handlers.ts → handlePurchaseCallback()`

```
➕ Add funds
```
**Used in:** `src/lib/bot/handlers.ts → handlePurchaseCallback()`, `src/lib/bot/handlers.ts → handleRenewalCallback()`, `src/lib/bot/keyboards.ts → walletKeyboard()`

```
🏠 Main menu
```
**Used in:** `src/lib/bot/handlers.ts → membershipPassed()`, `src/lib/bot/keyboards.ts → purchaseSuccessKeyboard()`, `src/lib/bot/keyboards.ts → supportKeyboard()`, `src/lib/bot/keyboards.ts → trialHome()`, `src/lib/bot/referrals.ts → handleReferralCallback()`, `src/lib/bot/support-contact.ts → supportUnavailableKeyboard()`, `src/lib/bot/support.ts → supportNav()`, `src/lib/bot/support.ts → supportSavedKeyboard()`, `src/lib/bot/support.ts → supportReplyKeyboard()`

```
🔙 منوی اصلی
```
**Used in:** `src/lib/bot/keyboards.ts → buyUnavailableKeyboard()`, `src/lib/bot/keyboards.ts → servicesKeyboard()`, `src/lib/bot/keyboards.ts → walletKeyboard()`

```
🔙 Main menu
```
**Used in:** `src/lib/bot/keyboards.ts → buyUnavailableKeyboard()`, `src/lib/bot/keyboards.ts → servicesKeyboard()`, `src/lib/bot/keyboards.ts → walletKeyboard()`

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

- `bot.command("start")` — src/lib/bot/handlers.ts:2048
- `bot.command("admin")` — src/lib/bot/handlers.ts:2075
- `bot.command(Object.keys(COMMAND_ACTIONS))` — src/lib/bot/handlers.ts:2102
- `bot.command("id")` — src/lib/bot/handlers.ts:2133
- `bot.command("language")` — src/lib/bot/handlers.ts:2143
- `bot.on("message:photo")` — src/lib/bot/handlers.ts:2151
- `bot.on(["message:document", "message:video", "message:sticker", "message:voice", "message:animation"])` — src/lib/bot/handlers.ts:2198
- `bot.on("message:text")` — src/lib/bot/handlers.ts:2216
- `bot.on("callback_query:data")` — src/lib/bot/handlers.ts:2379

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

Second pass: 512 message-sending calls (`ctx.reply`, `editMessageText`, `sendMessage`, `sendPhoto`, `show`, `edit`, `answerCallbackQuery`, …) were found. Every literal they send is either a messages.ts key (Section 3) or a literal inside the enclosing function (Section 4). messages.ts keys: 104. Buttons: 683. Functions with inline text: 541.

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
src/lib/bot/admin.ts:741 edit() in backToConsole()
src/lib/bot/admin.ts:758 edit() in usersHome()
src/lib/bot/admin.ts:828 edit() in usersList()
src/lib/bot/admin.ts:844 edit() in userDetail()
src/lib/bot/admin.ts:851 edit() in userDetail()
src/lib/bot/admin.ts:919 edit() in userActions()
src/lib/bot/admin.ts:920 edit() in userActions()
src/lib/bot/admin.ts:943 edit() in userServices()
src/lib/bot/admin.ts:953 edit() in userServices()
src/lib/bot/admin.ts:987 edit() in userWallet()
src/lib/bot/admin.ts:1000 edit() in userWallet()
src/lib/bot/admin.ts:1085 edit() in txList()
src/lib/bot/admin.ts:1126 edit() in txDetail()
src/lib/bot/admin.ts:1149 edit() in txDetail()
src/lib/bot/admin.ts:1172 edit() in userReferrals()
src/lib/bot/admin.ts:1183 edit() in userReferrals()
src/lib/bot/admin.ts:1213 edit() in servicesHome()
src/lib/bot/admin.ts:1323 edit() in servicesList()
src/lib/bot/admin.ts:1365 edit() in serviceDetail()
src/lib/bot/admin.ts:1367 edit() in serviceDetail()
src/lib/bot/admin.ts:1493 edit() in serversHome()
src/lib/bot/admin.ts:1542 edit() in serversList()
src/lib/bot/admin.ts:1635 edit() in serverDetail()
src/lib/bot/admin.ts:1648 edit() in serverDetail()
src/lib/bot/admin.ts:1657 edit() in serverSettings()
src/lib/bot/admin.ts:1681 edit() in xOverview()
src/lib/bot/admin.ts:1682 edit() in xOverview()
src/lib/bot/admin.ts:1694 edit() in xOverview()
src/lib/bot/admin.ts:1710 edit() in xOverview()
src/lib/bot/admin.ts:1722 edit() in xOverview()
src/lib/bot/admin.ts:1739 edit() in xOverview()
src/lib/bot/admin.ts:2211 edit() in srvWizardRoute()
src/lib/bot/admin.ts:2233 edit() in srvWizardRoute()
src/lib/bot/admin.ts:2241 edit() in srvWizardRoute()
src/lib/bot/admin.ts:2255 edit() in srvWizardRoute()
src/lib/bot/admin.ts:2388 edit() in financeHome()
src/lib/bot/admin.ts:2444 edit() in walletHome()
src/lib/bot/admin.ts:2482 edit() in refundList()
src/lib/bot/admin.ts:2552 edit() in pendingList()
src/lib/bot/admin.ts:2624 edit() in txHome()
src/lib/bot/admin.ts:2659 edit() in txFiltered()
src/lib/bot/admin.ts:2664 edit() in txFiltered()
src/lib/bot/admin.ts:2748 edit() in exportTransactions()
src/lib/bot/admin.ts:2826 edit() in revenueReport()
src/lib/bot/admin.ts:2871 edit() in revenueReport()
src/lib/bot/admin.ts:2892 edit() in revenueReport()
src/lib/bot/admin.ts:3019 edit() in paymentsList()
src/lib/bot/admin.ts:3052 edit() in alreadyHandled()
src/lib/bot/admin.ts:3065 editMessageCaption() in editAlerts()
src/lib/bot/admin.ts:3078 edit() in paymentDetail()
src/lib/bot/admin.ts:3086 edit() in paymentDetail()
src/lib/bot/admin.ts:3123 edit() in approveConfirm()
src/lib/bot/admin.ts:3130 edit() in approveConfirm()
src/lib/bot/admin.ts:3157 edit() in approvePayment()
src/lib/bot/admin.ts:3168 sendMessage() in approvePayment()
src/lib/bot/admin.ts:3195 edit() in approvePayment()
src/lib/bot/admin.ts:3220 edit() in rejectPayment()
src/lib/bot/admin.ts:3230 sendMessage() in rejectPayment()
src/lib/bot/admin.ts:3257 edit() in rejectPayment()
src/lib/bot/admin.ts:3281 edit() in payConfig()
src/lib/bot/admin.ts:3294 edit() in payConfig()
src/lib/bot/admin.ts:3329 edit() in cardsList()
src/lib/bot/admin.ts:3348 edit() in cardDetail()
src/lib/bot/admin.ts:3414 replyWithPhoto() in cardRoute()
src/lib/bot/admin.ts:3432 edit() in cardRoute()
src/lib/bot/admin.ts:3437 edit() in cardRoute()
src/lib/bot/admin.ts:3460 edit() in cardRoute()
src/lib/bot/admin.ts:3466 edit() in cardRoute()
src/lib/bot/admin.ts:3520 edit() in cardRoute()
src/lib/bot/admin.ts:3608 edit() in cardRoute()
src/lib/bot/admin.ts:3651 edit() in cardRoute()
src/lib/bot/admin.ts:3671 edit() in cardRoute()
src/lib/bot/admin.ts:3683 edit() in cardRoute()
src/lib/bot/admin.ts:3705 edit() in cardRoute()
src/lib/bot/admin.ts:3722 edit() in cardRoute()
src/lib/bot/admin.ts:3739 edit() in cardRoute()
src/lib/bot/admin.ts:3757 edit() in cardRoute()
src/lib/bot/admin.ts:3799 edit() in cardRoute()
src/lib/bot/admin.ts:4056 edit() in ordersHome()
src/lib/bot/admin.ts:4109 edit() in ordersList()
src/lib/bot/admin.ts:4134 edit() in orderDetail()
src/lib/bot/admin.ts:4140 edit() in orderDetail()
src/lib/bot/admin.ts:4254 edit() in supportHome()
src/lib/bot/admin.ts:4282 edit() in ticketsList()
src/lib/bot/admin.ts:4289 edit() in ticketsList()
src/lib/bot/admin.ts:4332 edit() in ticketDetail()
src/lib/bot/admin.ts:4345 edit() in ticketDetail()
src/lib/bot/admin.ts:4381 sendMessage() in notifyAdminsNewTicket()
src/lib/bot/admin.ts:4401 edit() in handleTicketUserCallback()
src/lib/bot/admin.ts:4414 edit() in handleTicketUserCallback()
src/lib/bot/admin.ts:4418 edit() in handleTicketUserCallback()
src/lib/bot/admin.ts:4433 edit() in handleTicketUserCallback()
src/lib/bot/admin.ts:4446 edit() in handleTicketUserCallback()
src/lib/bot/admin.ts:4532 edit() in trialHome()
src/lib/bot/admin.ts:4540 edit() in trialServerPick()
src/lib/bot/admin.ts:4541 edit() in trialServerPick()
src/lib/bot/admin.ts:4992 editMessageText() in dcShow()
src/lib/bot/admin.ts:5126 edit() in discountHome()
src/lib/bot/admin.ts:5154 edit() in discountList()
src/lib/bot/admin.ts:5204 edit() in discountDetail()
src/lib/bot/admin.ts:5207 edit() in discountDetail()
src/lib/bot/admin.ts:5214 edit() in discountStats()
src/lib/bot/admin.ts:5417 edit() in no()
src/lib/bot/admin.ts:5423 edit() in gone()
src/lib/bot/admin.ts:5431 edit() in onStep()
src/lib/bot/admin.ts:5433 edit() in onStep()
src/lib/bot/admin.ts:5463 edit() in discountRoute()
src/lib/bot/admin.ts:5471 edit() in discountRoute()
src/lib/bot/admin.ts:5515 edit() in discountRoute()
src/lib/bot/admin.ts:5528 edit() in discountRoute()
src/lib/bot/admin.ts:5539 edit() in discountRoute()
src/lib/bot/admin.ts:5561 edit() in discountRoute()
src/lib/bot/admin.ts:5575 edit() in discountRoute()
src/lib/bot/admin.ts:5589 edit() in discountRoute()
src/lib/bot/admin.ts:5599 edit() in discountRoute()
src/lib/bot/admin.ts:5602 edit() in discountRoute()
src/lib/bot/admin.ts:5610 edit() in discountRoute()
src/lib/bot/admin.ts:5614 edit() in discountRoute()
src/lib/bot/admin.ts:5624 edit() in discountRoute()
src/lib/bot/admin.ts:5634 edit() in discountRoute()
src/lib/bot/admin.ts:5639 edit() in discountRoute()
src/lib/bot/admin.ts:5646 edit() in discountRoute()
src/lib/bot/admin.ts:5650 edit() in discountRoute()
src/lib/bot/admin.ts:5665 edit() in discountRoute()
src/lib/bot/admin.ts:5682 edit() in discountRoute()
src/lib/bot/admin.ts:5689 edit() in discountRoute()
src/lib/bot/admin.ts:5694 edit() in discountRoute()
src/lib/bot/admin.ts:5701 edit() in discountRoute()
src/lib/bot/admin.ts:5704 edit() in discountRoute()
src/lib/bot/admin.ts:5726 edit() in discountRoute()
src/lib/bot/admin.ts:5846 edit() in thankYouHome()
src/lib/bot/admin.ts:5944 edit() in growthHome()
src/lib/bot/admin.ts:5975 edit() in commsHome()
src/lib/bot/admin.ts:6004 edit() in broadcastHome()
src/lib/bot/admin.ts:6051 edit() in referralsHome()
src/lib/bot/admin.ts:6081 edit() in referralConfig()
src/lib/bot/admin.ts:6119 edit() in securityHome()
src/lib/bot/admin.ts:6155 edit() in securityCheck()
src/lib/bot/admin.ts:6185 edit() in auditPage()
src/lib/bot/admin.ts:6218 edit() in handleAdminPanelCallback()
src/lib/bot/admin.ts:6219 edit() in handleAdminPanelCallback()
src/lib/bot/admin.ts:6240 edit() in ask()
src/lib/bot/admin.ts:6244 edit() in ask()
src/lib/bot/admin.ts:6298 edit() in route()
src/lib/bot/admin.ts:6314 edit() in route()
src/lib/bot/admin.ts:6329 edit() in route()
src/lib/bot/admin.ts:6336 edit() in route()
src/lib/bot/admin.ts:6346 edit() in route()
src/lib/bot/admin.ts:6360 edit() in route()
src/lib/bot/admin.ts:6406 edit() in route()
src/lib/bot/admin.ts:6423 edit() in route()
src/lib/bot/admin.ts:6433 edit() in route()
src/lib/bot/admin.ts:6444 edit() in route()
src/lib/bot/admin.ts:6459 edit() in route()
src/lib/bot/admin.ts:6461 edit() in route()
src/lib/bot/admin.ts:6474 edit() in route()
src/lib/bot/admin.ts:6485 edit() in route()
src/lib/bot/admin.ts:6500 edit() in route()
src/lib/bot/admin.ts:6502 edit() in route()
src/lib/bot/admin.ts:6537 edit() in route()
src/lib/bot/admin.ts:6555 edit() in route()
src/lib/bot/admin.ts:6581 edit() in route()
src/lib/bot/admin.ts:6587 edit() in route()
src/lib/bot/admin.ts:6597 edit() in route()
src/lib/bot/admin.ts:6620 edit() in route()
src/lib/bot/admin.ts:6660 edit() in route()
src/lib/bot/admin.ts:6667 edit() in route()
src/lib/bot/admin.ts:6669 edit() in route()
src/lib/bot/admin.ts:6677 edit() in route()
src/lib/bot/admin.ts:6680 edit() in route()
src/lib/bot/admin.ts:6682 edit() in route()
src/lib/bot/admin.ts:6686 edit() in route()
src/lib/bot/admin.ts:6709 edit() in route()
src/lib/bot/admin.ts:6715 edit() in route()
src/lib/bot/admin.ts:6718 edit() in route()
src/lib/bot/admin.ts:6737 edit() in route()
src/lib/bot/admin.ts:6744 edit() in route()
src/lib/bot/admin.ts:6745 edit() in route()
src/lib/bot/admin.ts:6770 edit() in route()
src/lib/bot/admin.ts:6771 edit() in route()
src/lib/bot/admin.ts:6792 edit() in route()
src/lib/bot/admin.ts:6794 edit() in fail()
src/lib/bot/admin.ts:6800 edit() in route()
src/lib/bot/admin.ts:6839 edit() in route()
src/lib/bot/admin.ts:6856 edit() in route()
src/lib/bot/admin.ts:6858 edit() in route()
src/lib/bot/admin.ts:6869 edit() in route()
src/lib/bot/admin.ts:6885 edit() in route()
src/lib/bot/admin.ts:6886 edit() in route()
src/lib/bot/admin.ts:6893 edit() in route()
src/lib/bot/admin.ts:6905 edit() in route()
src/lib/bot/admin.ts:6930 edit() in route()
src/lib/bot/admin.ts:6954 edit() in route()
src/lib/bot/admin.ts:6958 edit() in route()
src/lib/bot/admin.ts:6980 edit() in route()
src/lib/bot/admin.ts:7010 edit() in route()
src/lib/bot/admin.ts:7031 edit() in route()
src/lib/bot/admin.ts:7059 edit() in route()
src/lib/bot/admin.ts:7060 edit() in route()
src/lib/bot/admin.ts:7090 edit() in route()
src/lib/bot/admin.ts:7091 edit() in route()
src/lib/bot/admin.ts:7095 edit() in route()
src/lib/bot/admin.ts:7106 edit() in route()
src/lib/bot/admin.ts:7124 edit() in route()
src/lib/bot/admin.ts:7128 edit() in route()
src/lib/bot/admin.ts:7161 edit() in route()
src/lib/bot/admin.ts:7191 edit() in route()
src/lib/bot/admin.ts:7200 edit() in route()
src/lib/bot/admin.ts:7219 edit() in route()
src/lib/bot/admin.ts:7222 edit() in route()
src/lib/bot/admin.ts:7230 sendMessage() in route()
src/lib/bot/admin.ts:7235 sendPhoto() in route()
src/lib/bot/admin.ts:7241 edit() in route()
src/lib/bot/admin.ts:7247 edit() in route()
src/lib/bot/admin.ts:7277 edit() in route()
src/lib/bot/admin.ts:7280 edit() in route()
src/lib/bot/admin.ts:7288 edit() in route()
src/lib/bot/admin.ts:7310 edit() in route()
src/lib/bot/admin.ts:7316 answerCallbackQuery() in route()
src/lib/bot/admin.ts:7336 edit() in route()
src/lib/bot/admin.ts:7399 edit() in route()
src/lib/bot/admin.ts:7420 edit() in route()
src/lib/bot/admin.ts:7426 edit() in route()
src/lib/bot/admin.ts:7440 edit() in route()
src/lib/bot/admin.ts:7460 edit() in route()
src/lib/bot/admin.ts:7479 edit() in route()
src/lib/bot/admin.ts:7505 edit() in route()
src/lib/bot/admin.ts:7509 edit() in route()
src/lib/bot/admin.ts:7519 edit() in route()
src/lib/bot/admin.ts:7523 edit() in route()
src/lib/bot/admin.ts:7538 edit() in route()
src/lib/bot/admin.ts:7542 edit() in route()
src/lib/bot/admin.ts:7546 edit() in route()
src/lib/bot/admin.ts:7568 edit() in route()
src/lib/bot/admin.ts:7572 edit() in route()
src/lib/bot/admin.ts:7579 edit() in route()
src/lib/bot/admin.ts:7596 edit() in route()
src/lib/bot/admin.ts:7608 edit() in route()
src/lib/bot/admin.ts:7647 edit() in route()
src/lib/bot/admin.ts:7656 edit() in route()
src/lib/bot/admin.ts:7668 edit() in route()
src/lib/bot/admin.ts:7670 edit() in route()
src/lib/bot/admin.ts:7727 edit() in route()
src/lib/bot/admin.ts:7792 edit() in route()
src/lib/bot/admin.ts:7812 edit() in route()
src/lib/bot/admin.ts:7828 edit() in route()
src/lib/bot/admin.ts:7857 edit() in route()
src/lib/bot/admin.ts:7894 edit() in route()
src/lib/bot/admin.ts:7904 edit() in progress()
src/lib/bot/admin.ts:7920 sendMessage() in route()
src/lib/bot/admin.ts:7934 edit() in route()
src/lib/bot/admin.ts:7952 edit() in route()
src/lib/bot/admin.ts:7957 answerCallbackQuery() in route()
src/lib/bot/admin.ts:7970 edit() in route()
src/lib/bot/admin.ts:8005 edit() in route()
src/lib/bot/admin.ts:8047 edit() in route()
src/lib/bot/admin.ts:8089 edit() in route()
src/lib/bot/admin.ts:8148 editMessageText() in handleAdminText()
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
src/lib/bot/handlers.ts:571 show() in showPurchaseReview()
src/lib/bot/handlers.ts:627 show() in showRenewalReview()
src/lib/bot/handlers.ts:633 show() in showRenewalReview()
src/lib/bot/handlers.ts:652 show() in showRenewalReview()
src/lib/bot/handlers.ts:691 show() in handleDiscountCallback()
src/lib/bot/handlers.ts:704 show() in handleDiscountCallback()
src/lib/bot/handlers.ts:714 reply() in handleDiscountCallback()
src/lib/bot/handlers.ts:738 reply() in handleDiscountText()
src/lib/bot/handlers.ts:748 reply() in handleDiscountText()
src/lib/bot/handlers.ts:760 reply() in handleDiscountText()
src/lib/bot/handlers.ts:782 reply() in handleCustomVolumeText()
src/lib/bot/handlers.ts:803 reply() in handleCustomVolumeText()
src/lib/bot/handlers.ts:884 show() in askTrialName()
src/lib/bot/handlers.ts:908 reply() in handleTrialNameText()
src/lib/bot/handlers.ts:923 reply() in claimTrial()
src/lib/bot/handlers.ts:949 reply() in claimTrial()
src/lib/bot/handlers.ts:986 reply() in claimTrial()
src/lib/bot/handlers.ts:1038 reply() in claimTrial()
src/lib/bot/handlers.ts:1055 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1059 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1152 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1174 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1204 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1231 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1254 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1259 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1268 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1277 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1296 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1308 reply() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1313 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1318 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1324 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1349 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1447 show() in handlePurchaseCallback()
src/lib/bot/handlers.ts:1491 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1495 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1501 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1505 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1512 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1520 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1532 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1544 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1549 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1569 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1574 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1582 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1590 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1611 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1626 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1638 reply() in handleRenewalCallback()
src/lib/bot/handlers.ts:1643 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1646 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1650 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1665 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1677 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1692 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1718 show() in handleRenewalCallback()
src/lib/bot/handlers.ts:1786 show() in handleMenu()
src/lib/bot/handlers.ts:1859 answerCallbackQuery() in handleAdmin()
src/lib/bot/handlers.ts:1860 reply() in handleAdmin()
src/lib/bot/handlers.ts:1870 show() in handleAdmin()
src/lib/bot/handlers.ts:1922 show() in handleAdmin()
src/lib/bot/handlers.ts:1934 show() in handleAdmin()
src/lib/bot/handlers.ts:1954 show() in handleAdmin()
src/lib/bot/handlers.ts:1962 show() in handleAdmin()
src/lib/bot/handlers.ts:1968 show() in handleAdmin()
src/lib/bot/handlers.ts:1981 show() in handleAdmin()
src/lib/bot/handlers.ts:1995 show() in handleAdmin()
src/lib/bot/handlers.ts:2005 show() in handleAdmin()
src/lib/bot/handlers.ts:2016 show() in handleAdmin()
src/lib/bot/handlers.ts:2029 show() in handleAdmin()
src/lib/bot/handlers.ts:2044 reply() in membershipPassed()
src/lib/bot/handlers.ts:2071 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2082 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2096 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2110 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2115 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2119 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2129 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2136 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2148 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2162 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2194 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2223 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2227 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2254 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2268 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2281 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2292 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2305 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2318 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2331 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2336 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2350 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2355 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2365 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2375 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2385 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2397 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2400 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2408 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2419 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2424 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2432 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2437 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2441 reply() in registerBotHandlers()
src/lib/bot/handlers.ts:2447 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2499 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2518 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2549 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2559 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2566 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2572 editMessageText() in registerBotHandlers()
src/lib/bot/handlers.ts:2576 editMessageText() in registerBotHandlers()
src/lib/bot/handlers.ts:2581 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2592 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2613 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2629 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2642 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2691 editMessageText() in registerBotHandlers()
src/lib/bot/handlers.ts:2695 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2701 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2705 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2710 answerCallbackQuery() in registerBotHandlers()
src/lib/bot/handlers.ts:2717 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2729 show() in registerBotHandlers()
src/lib/bot/handlers.ts:2736 answerCallbackQuery() in registerBotHandlers()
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
