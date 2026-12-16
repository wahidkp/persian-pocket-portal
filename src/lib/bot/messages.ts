const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export type Language = "fa" | "en";

const fa = {
  adminManagement: {
    denied: "⛔ دسترسی به این بخش مجاز نیست.",
    back: "↩️ بازگشت",
    home: "🏠 منوی اصلی",
    cancel: "❌ لغو",
    save: "✅ ذخیره",
    confirm: "✅ تأیید",
    today: "امروز",
    yesterday: "دیروز",
    upToDate: "اطلاعات به‌روز است",
    saved: "ذخیره شد ✅",
    notFound: "پیدا نشد.",
    prev: "◀️ قبلی",
    next: "بعدی ▶️",
    menu: "👥 مدیران",
    title: "<b>👥 مدیران</b>",
    owners: "مالک",
    admins: "مدیر",
    active: "فعال",
    mainTip: "مدیران را اضافه و مدیریت کنید.",
    list: "📋 فهرست مدیران",
    listTitle: "<b>📋 فهرست مدیران</b>",
    listTip: "برای جزئیات، یک مدیر را انتخاب کنید.",
    add: "➕ افزودن مدیر",
    addTitle: "<b>➕ افزودن مدیر</b>",
    addPrompt: "شناسه‌ی عددی یا نام کاربری مدیر جدید را بفرستید، یا یک پیام از او فوروارد کنید.",
    addTip: "مدیر جدید باید ربات را استارت کرده باشد.",
    confirmNew: "<b>➕ تأیید افزودن مدیر</b>",
    choose: "انتخاب کنید",
    levelTip: "سطح دسترسی بعداً قابل تغییر است.",
    userMissing: "کاربر پیدا نشد. او باید ابتدا ربات را استارت کند.",
    duplicate: "این کاربر از قبل مدیر است.",
    notificationFailed: "مدیر ذخیره شد؛ ارسال اطلاع‌رسانی ناموفق بود.",
    levels: "🔐 سطح دسترسی",
    levelsTitle: "<b>🔐 سطح دسترسی</b>",
    owner: "مالک",
    full: "مدیر کامل",
    limited: "مدیر محدود",
    fullButton: "🛡 کامل",
    limitedButton: "🎯 محدود",
    ownerDescription: "همه‌ی بخش‌ها و مدیریت مدیران",
    fullDescription: "همه‌ی بخش‌ها به‌جز مدیران",
    limitedDescription: "فقط بخش‌های انتخاب‌شده",
    ownerTip: "مالک قابل حذف یا تغییر نیست.",
    name: "نام",
    id: "شناسه",
    username: "نام کاربری",
    level: "سطح",
    added: "تاریخ افزودن",
    lastActive: "آخرین فعالیت",
    status: "وضعیت",
    disabled: "غیرفعال",
    detailTip: "غیرفعال‌سازی موقتی و قابل بازگشت است.",
    changeLevel: "🔐 تغییر سطح",
    disable: "⏸ غیرفعال‌سازی",
    enable: "▶️ فعال‌سازی",
    remove: "🗑 حذف مدیر",
    sections: "🎯 بخش‌های مجاز",
    limitedPicker: "🎯 بخش‌های مجاز مدیر محدود",
    sectionsTitle: "<b>🎯 بخش‌های مجاز</b>",
    sectionsTip: "برای تغییر، روی هر بخش بزنید.",
    noSections: "هیچ بخشی انتخاب نشده است.",
    users: "کاربران",
    services: "سرویس‌ها",
    support: "پشتیبانی",
    finance: "مالی و پرداخت",
    alerts: "هشدار مصرف",
    settings: "تنظیمات ربات",
    removeTitle: "<b>🗑 حذف مدیر</b>",
    removePrompt: "آیا از حذف «{name}» مطمئن هستید؟",
    removeTip: "این کار قابل بازگشت نیست.",
    removeYes: "✅ بله، حذف شود",
    log: "📜 گزارش فعالیت",
    logTitle: "<b>📜 گزارش فعالیت</b>",
    logTip: "آخرین ۱۰ فعالیت نمایش داده می‌شود.",
    empty: "هنوز فعالیتی ثبت نشده است.",
    notify_add: "👋 شما به‌عنوان مدیر اضافه شدید.",
    notify_remove: "دسترسی مدیریت شما حذف شد.",
    notify_disable: "دسترسی مدیریت شما غیرفعال شد.",
    notify_enable: "دسترسی مدیریت شما فعال شد.",
    notify_level_change: "سطح دسترسی مدیریت شما تغییر کرد.",
    action_add: "افزودن مدیر",
    action_remove: "حذف مدیر",
    action_disable: "غیرفعال‌سازی",
    action_enable: "فعال‌سازی",
    action_level_change: "تغییر سطح",
    action_sections_change: "تغییر بخش‌ها",
    action_activity: "فعالیت مدیر",
    invalid: "⚠️ ورودی نامعتبر است.",
    entryTitle: "<b>🛡 پنل مدیریت</b>",
    entryTip: "بخش موردنظر خود را انتخاب کنید.",
  },
  usageAlerts: {
    title: "⏰ <b>یادآوری انقضای سرویس</b>",
    hi: "سلام 👋",
    service: "📦 سرویس",
    expires: "📅 انقضا",
    timeLeft: "⏳ زمان باقی‌مانده",
    remaining: "📥 حجم باقی‌مانده",
    used: "📈 حجم مصرف‌شده",
    renew: "♻️ تمدید سرویس",
    usage: "📊 مشاهده مصرف",
    off: "🔕 خاموش کردن هشدار",
    offToast: "هشدارها خاموش شد 🔕. از تنظیمات می‌توانید دوباره روشن کنید.",
    notFound: "سرویس پیدا نشد.",
    testToast: "این پیام آزمایشی است و دکمه‌ها غیرفعال‌اند.",
    V1: {
      sentence: "حجم سرویس شما رو به پایان است.",
      tip: "با تمدید زودهنگام یا خرید حجم اضافه، از قطع شدن سرویس جلوگیری کنید.",
    },
    V2: {
      sentence: "حجم سرویس شما به پایان رسید.",
      tip: "برای ادامه‌ی استفاده، سرویس را تمدید کنید یا حجم اضافه بگیرید.",
    },
    D1: {
      sentence: "مهلت سرویس شما رو به پایان است.",
      tip: "با تمدید زودهنگام، از قطع شدن سرویس جلوگیری کنید.",
    },
    D2: {
      sentence: "مهلت سرویس شما به پایان رسید.",
      tip: "برای ادامه‌ی استفاده، سرویس را تمدید کنید.",
    },
    on: "🔔 روشن کردن هشدار",
    mutedTitle: "🔕 <b>هشدار خاموش شد</b>",
    mutedBody: (code: string) => `دیگر برای سرویس ${code} هشدار حجم و انقضا ارسال نمی‌شود.`,
    unmuted: "🔔 هشدار دوباره روشن شد.",
  },

  languageTitle: "🌐 انتخاب زبان\n\nزبان موردنظر خود را انتخاب کنید.",
  welcomeTitle: "👋 خوش آمدید",
  welcomeBody:
    "به ApexNet خوش آمدید.\nسرویس موردنظر خود را انتخاب کنید یا وضعیت حساب خود را ببینید.",
  welcomeNotice: "💡 راهنما: جهت تهیه اشتراک، روی دکمه «خرید سرویس» بزنید.",
  mainMenu: "🏠 منوی اصلی\n\nاز گزینه‌های زیر برای مدیریت سرویس ApexNet خود استفاده کنید.",
  menuBuy: "🛒 خرید سرویس",
  menuServices: "📦 سرویس‌های من",
  menuWallet: "💳 کیف پول",
  menuReferrals: "🎁 دعوت دوستان",
  menuAccount: "👤 حساب کاربری",
  menuGuide: "📱 راهنمای اتصال",
  menuSupport: "💬 پشتیبانی",
  menuSettings: "⚙️ تنظیمات",
  menuTrial: "🧪 تست رایگان",
  trialIntro: (volume: string, duration: string) =>
    `🧪 <b>تست رایگان ApexNet</b>\n\n⚡ قبل از خرید اشتراک، سرعت و کیفیت سرویس‌های ما را با خیال راحت تست کنید!\n\n📦 حجم هدیه: ${escapeHtml(volume || "—")}\n⏳ مدت اعتبار: ${escapeHtml(duration || "—")}\n\n👇 برای ادامه و ساخت سرویس آزمایشی، روی دکمه تایید کلیک کنید:`,
  trialConfirm: "✅ تایید و دریافت",
  trialCancel: "❌ انصراف",
  trialNamePrompt:
    "✏️ <b>نام سرویس آزمایشی</b>\n\nلطفاً یک نام دلخواه برای سرویس خود بنویسید یا از دکمه‌های منوی پایین یکی را به صورت خودکار انتخاب کنید:",
  trialNameBack: "🔙 بازگشت",
  trialProvisioning: "⏳ در حال آماده‌سازی...\n\nسرویس تست رایگان شما در حال ساخته شدن است.",
  trialSucceeded: (name: string, volume: string, duration: string, server: string) =>
    `🎉 <b>تست رایگان ApexNet فعال شد!</b>\n\n🏷 نام سرویس: ${escapeHtml(name || "—")}\n📦 حجم: ${escapeHtml(volume || "—")}\n⏳ مدت اعتبار: ${escapeHtml(duration || "—")}\n🌐 سرور: ${escapeHtml(server || "—")}\n\n📱 برای دریافت کانفیگ، وارد بخش «سرویس‌های من» شوید.\n\n💙 در صورت رضایت از سرعت و کیفیت، می‌توانید از بخش خرید، اشتراک اصلی تهیه کنید.`,
  trialAlreadyUsed:
    "⚠️ شما قبلاً از تست رایگان استفاده کرده‌اید.\n\n🛒 برای استفاده از خدمات، می‌توانید یکی از سرویس‌های اصلی را خریداری کنید.",
  trialDisabled:
    "<b>🧪 تست رایگان</b>\n\n❌ سرویس آزمایشی در حال حاضر غیرفعال است.\n\n🛒 برای استفاده از خدمات، می‌توانید یکی از سرویس‌های اصلی را خریداری کنید.",
  trialServerUnavailable:
    "⚠️ <b>تست رایگان در دسترس نیست</b>\n\nدر حال حاضر امکان دریافت تست رایگان وجود ندارد.\n\n💡 می‌توانید مستقیم سرویس بخرید یا از پشتیبانی بپرسید.",
  trialCreateFailed:
    "⚠️ <b>ساخت تست انجام نشد</b>\n\nالان نمی‌توانیم سرویس آزمایشی را بسازیم.\n\n💡 لطفاً با پشتیبانی تماس بگیرید.",
  back: "↩️ بازگشت",
  cancel: "❌ لغو",
  confirm: "✅ تأیید",
  accountTitle: "👤 <b>پروفایل کاربری</b>",
  accountBody: (
    id: string,
    joined: string,
    activeServices: number,
    balance: string,
    referrals: number,
    status: string,
  ) =>
    `🪪 شناسه کاربری : <code>${escapeHtml(id)}</code>\n🗓 تاریخ عضویت : ${escapeHtml(joined)}\n🟢 وضعیت حساب : ${escapeHtml(status)}\n💳 موجودی حساب : ${escapeHtml(balance)}\n📦 سرویس‌های فعال : ${formatCount(activeServices, "fa")} عدد\n👥 دعوت‌شده‌ها : ${formatCount(referrals, "fa")} نفر\n\n💡 برای افزایش موجودی یا تهیه اشتراک، از دکمه‌های زیر استفاده کنید:`,
  servicesTitle: "<b>📦 سرویس‌های من</b>",
  servicesBody: () => `برای مشاهده جزئیات روی یکی از سرویس‌ها کلیک کنید:`,
  noServices:
    "⚠️ در حال حاضر هیچ سرویس فعالی برای حساب شما ثبت نشده است.\n\n💡 برای شروع، می‌توانید اولین اشتراک خود را خریداری کرده و بلافاصله متصل شوید.",
  noServers:
    "در حال حاضر سرور قابل‌فروشی پیکربندی نشده است.\n\n⚠️ خرید تا زمان فعال‌شدن سرور و تعیین قیمت امکان‌پذیر نیست.",
  chooseServer:
    "🌍 <b>انتخاب موقعیت</b>\n\nسرور موردنظر خود را انتخاب کنید.\n\n🧭 مرحله: ۱ از ۴  ▰▱▱▱\n📍 انتخاب شما: هنوز انتخاب نشده\n\n⚡️ تمامی لوکیشن‌ها فعال، پرسرعت و با تضمین کیفیت ارائه می‌شوند.",
  chooseVolume: (location: string) =>
    `📦 <b>انتخاب حجم</b>\n\nحجم موردنیاز سرویس خود را انتخاب کنید.\n\n🧭 مرحله: ۲ از ۴  ▰▰▱▱\n🌍 موقعیت: ${escapeHtml(location)}\n📦 حجم: هنوز انتخاب نشده\n\n💡 حجم قابل انتخاب از ۱ تا ۲۰ گیگابایت است، یا حجم دلخواه خود را وارد کنید.`,
  customVolumePrompt: (location: string) =>
    `✏️ حجم دلخواه\n\nمقدار حجم موردنظر خود را به گیگابایت ارسال کنید.\n\n🌍 موقعیت انتخاب‌شده : ${escapeHtml(location)}\n💡 عددی بین ۱ تا ۵۰ گیگابایت وارد کنید، مثل: ۳۵`,
  customVolumeInvalid:
    "⚠️ مقدار نامعتبر است\n\nحجم باید بین ۱ تا ۵۰ گیگابایت باشد.\n\n💡 دوباره تلاش کنید یا از گزینه‌های آماده استفاده کنید.",
  chooseDuration: (location: string, volume: string) =>
    `📅 <b>انتخاب مدت</b>\n\nمدت اعتبار سرویس خود را انتخاب کنید.\n\n🧭 مرحله: ۳ از ۴  ▰▰▰▱\n🌍 موقعیت: ${escapeHtml(location)}\n📦 حجم: ${escapeHtml(volume)}\n📅 مدت: هنوز انتخاب نشده\n\n⏳ زمان سرویس از لحظه اتصال و اولین استفاده محاسبه خواهد شد.`,
  renewChooseDuration: (location: string, volume: string, expires: string) =>
    `🔄 تمدید سرویس\n\nمدت جدید سرویس خود را انتخاب کنید.\n\n🌍 موقعیت سرور : ${location}\n📦 حجم سرویس : ${volume}\n📅 اعتبار فعلی تا : ${expires}`,
  renewReview: (location: string, volume: string, days: string, amount: string, balance: string) =>
    `🧾 تأیید تمدید\n\nاطلاعات تمدید را بررسی کنید.\n\n🌍 سرور : ${location}\n📦 حجم : ${volume}\n📅 مدت تمدید : ${days}\n💰 مبلغ : ${amount}\n💳 موجودی : ${balance}\n\n🟢 وضعیت : آماده پرداخت`,
  renewalSucceeded: (location: string, days: string, expires: string, amount: string) =>
    `✅ تمدید سرویس انجام شد\n\n🌍 سرور : ${location}\n📅 مدت افزوده‌شده : ${days}\n📅 اعتبار جدید تا : ${expires}\n💰 مبلغ پرداختی : ${amount}\n🟢 وضعیت : فعال`,
  review: (
    location: string,
    volume: string,
    days: string,
    amount: string,
    balance: string,
    ready = true,
  ) =>
    `🧾 <b>سفارش شما</b>\n\nلطفاً سفارش خود را بررسی و تأیید کنید\n\n🧭 مرحله: ۴ از ۴  ▰▰▰▰\n🌍 موقعیت سرور: ${escapeHtml(location)}\n📦 حجم سرویس: ${escapeHtml(volume)}\n📅 مدت سرویس: ${escapeHtml(days)}\n\n💰 مبلغ قابل پرداخت: ${escapeHtml(amount)}\n💳 موجودی کیف پول: ${escapeHtml(balance)}\n✅ وضعیت: ${ready ? "آماده پرداخت" : "موجودی ناکافی"}\n\n📌 نکات مهم:\n\n• کد تخفیف را قبل از پرداخت ثبت کنید.\n• سرویس بلافاصله پس از پرداخت تحویل می‌شود.`,
  insufficient: (amount: string, balance: string, gap: string) =>
    `💳 موجودی کافی نیست\n\nموجودی کیف پول برای این سفارش کافی نیست.\n\n💰 مبلغ موردنیاز : ${amount}\n💳 موجودی فعلی : ${balance}\n📉 کمبود موجودی : ${gap}\n\n⚠️ درگاه پرداخت هنوز پیکربندی نشده است.`,
  paymentUnavailable:
    "💳 افزایش موجودی\n\n⚠️ درگاه پرداخت پیکربندی نشده است؛ در حال حاضر امکان ثبت یا تأیید واریز وجود ندارد.\n\nبرای جلوگیری از ثبت پرداخت جعلی، تا اتصال درگاه هیچ مبلغی به کیف پول افزوده نمی‌شود.",
  provisioning:
    "⚙️ در حال ایجاد سرویس\n\nدرخواست شما در حال پردازش است.\n\n🔐 بررسی موجودی : انجام شد\n💳 رزرو مبلغ : انجام شد\n🌐 اتصال به سرور : در حال بررسی\n⚙️ ایجاد سرویس : در حال انجام",
  provisioningFailed:
    "⚠️ ساخت سرویس انجام نشد\n\nسرور نتوانست سرویس را ایجاد کند. مبلغ رزروشده به کیف پول شما بازگردانده شد؛ هیچ سرویس فعالی ثبت نشده است.",
  purchaseSucceeded: (
    location: string,
    volume: string,
    days: string,
    amount: string,
    code: string,
  ) =>
    `🎉 خرید سرویس با موفقیت انجام شد\n\n🆔 شناسه سرویس: ${code}\n🌍 موقعیت سرور: ${location}\n📦 حجم سرویس: ${volume}\n💰 مبلغ پرداختی: ${amount}\n📅 مدت اعتبار: ${days}\n🟢 وضعیت سرویس: فعال\n\n🎊 سرویس شما آماده استفاده است. برای اتصال، کانفیگ سرویس خود را دریافت کنید.`,
  reviewWithDiscount: (
    location: string,
    volume: string,
    days: string,
    baseAmount: string,
    discountCode: string,
    discountAmount: string,
    finalAmount: string,
    balance: string,
    ready = true,
  ) =>
    `🧾 <b>سفارش شما</b>\n\nلطفاً سفارش خود را بررسی و تأیید کنید\n\n🧭 مرحله: ۴ از ۴  ▰▰▰▰\n🌍 موقعیت سرور: ${escapeHtml(location)}\n📦 حجم سرویس: ${escapeHtml(volume)}\n📅 مدت سرویس: ${escapeHtml(days)}\n\n🏷 مبلغ اصلی: ${escapeHtml(baseAmount)}\n🎟 کد تخفیف: ${escapeHtml(discountCode)} ✅\n🔻 میزان تخفیف: ${escapeHtml(discountAmount)}\n\n💰 مبلغ قابل پرداخت: ${escapeHtml(finalAmount)}\n💳 موجودی کیف پول: ${escapeHtml(balance)}\n✅ وضعیت: ${ready ? "آماده پرداخت" : "موجودی ناکافی"}\n\n📌 نکات مهم:\n\n• برای حذف کد تخفیف از دکمه زیر استفاده کنید.\n• سرویس بلافاصله پس از پرداخت تحویل می‌شود.`,
  renewReviewWithDiscount: (
    location: string,
    volume: string,
    days: string,
    baseAmount: string,
    discountCode: string,
    discountAmount: string,
    finalAmount: string,
    balance: string,
  ) =>
    `🧾 تأیید تمدید\n\nاطلاعات تمدید را بررسی کنید.\n\n🌍 سرور : ${location}\n📦 حجم : ${volume}\n📅 مدت تمدید : ${days}\n\n💰 مبلغ اولیه : ${baseAmount}\n🏷️ کد تخفیف : ${discountCode}\n📉 میزان تخفیف : ${discountAmount}\n✅ مبلغ نهایی : ${finalAmount}\n\n💳 موجودی : ${balance}\n🟢 وضعیت : آماده پرداخت\n\n💡 برای حذف کد، دوباره از دکمه زیر استفاده کنید.`,
  reviewDiscountHint: "\n\n💡 در صورت داشتن کد تخفیف، پیش از پرداخت آن را اعمال کنید.",
  discountPromptTitle:
    "🏷️ اعمال کد تخفیف\n\nکد تخفیف خود را ارسال کنید.\n\n💡 کد به‌صورت حروف بزرگ و بدون فاصله وارد می‌شود، مثل APEX20.",
  discountApplied: (code: string, percentOrAmount: string, finalAmount: string) =>
    `✅ <b>کد تخفیف اعمال شد</b>\n\n🏷️ کد: <code>${escapeHtml(code)}</code>\n💰 تخفیف: <b>${escapeHtml(percentOrAmount)}</b>\n💳 مبلغ قابل پرداخت: <b>${escapeHtml(finalAmount)}</b>`,
  discountRemoved: "🗑️ کد تخفیف حذف شد\n\nمبلغ سفارش به حالت اولیه بازگشت.",
  discountErrorNotFound: "⚠️ این کد تخفیف نامعتبر، منقضی‌شده یا تمام‌شده است.",
  discountErrorDisabled:
    "⚠️ این کد در حال حاضر غیرفعال است\n\n💡 لطفاً از پشتیبانی دربارهٔ اعتبار این کد بپرسید.",
  discountErrorExpired: "⚠️ این کد منقضی شده است\n\n💡 برای کدهای فعال به کانال ما سر بزنید.",
  discountErrorNotStarted:
    "⚠️ این کد هنوز فعال نشده است\n\n💡 لطفاً نزدیک به تاریخ شروع دوباره تلاش کنید.",
  discountErrorUsageLimit: "⚠️ این کد قابل استفاده نیست\n\n🔢 سقف استفاده از این کد تکمیل شده است.",
  discountErrorUserLimit:
    "⚠️ شما قبلاً از این کد استفاده کرده‌اید\n\n💡 هر کاربر فقط می‌تواند بار مشخصی از این کد استفاده کند.",
  discountErrorMinOrder: (minAmount: string, orderAmount: string) =>
    `⚠️ حداقل مبلغ سفارش رعایت نشده است\n\nاین کد فقط برای سفارش‌های بالای ${minAmount} معتبر است.\n\n💰 مبلغ سفارش شما : ${orderAmount}`,
  discountErrorWrongOrderType: (type: string) => `⚠️ این کد فقط برای ${type} قابل استفاده است`,
  orderTypePurchase: "خرید جدید",
  orderTypeRenewal: "تمدید سرویس",
  purchaseSucceededWithDiscount: (
    location: string,
    volume: string,
    days: string,
    baseAmount: string,
    discountCode: string,
    finalAmount: string,
    code: string,
  ) =>
    `🎉 خرید سرویس با موفقیت انجام شد\n\n🆔 شناسه سرویس: ${code}\n🌍 موقعیت سرور: ${location}\n📦 حجم سرویس: ${volume}\n📅 مدت اعتبار: ${days}\n\n💰 مبلغ اولیه: ${baseAmount}\n🏷️ کد تخفیف: ${discountCode}\n✅ مبلغ پرداختی: ${finalAmount}\n\n🟢 وضعیت سرویس: فعال\n\n🎊 سرویس شما آماده استفاده است. برای اتصال، کانفیگ سرویس خود را دریافت کنید.`,
  renewalSucceededWithDiscount: (
    location: string,
    days: string,
    expires: string,
    baseAmount: string,
    discountCode: string,
    finalAmount: string,
  ) =>
    `✅ تمدید سرویس انجام شد\n\n🌍 سرور : ${location}\n📅 مدت افزوده‌شده : ${days}\n📅 اعتبار جدید تا : ${expires}\n\n💰 مبلغ اولیه : ${baseAmount}\n🏷️ کد تخفیف : ${discountCode}\n✅ مبلغ پرداختی : ${finalAmount}\n\n🟢 وضعیت : فعال`,
  walletTitle: "💳 کیف پول",
  walletBody: (balance: string, referralRewards: string, transactions: number, purchases: number) =>
    `مدیریت موجودی و تراکنش‌های حساب شما :\n\n💰 موجودی فعلی : ${balance}\n🎁 پاداش دعوت‌ها : ${referralRewards}\n🧾 تراکنش‌ها : ${formatCount(transactions, "fa")} عدد\n🛒 خرید سرویس : ${formatCount(purchases, "fa")} عدد\n\n💡 از موجودی کیف پول می‌توانید برای تمدید و خرید فوری اشتراک استفاده کنید.`,
  transactionsTitle: "📜 تراکنش‌های کیف پول",
  transactionLine: (type: string, amount: string, date: string) =>
    `💳 ${type} : ${amount}\n📅 تاریخ : ${date}`,
  referralRewardAvailable: (amount: string) =>
    `🎉 تبریک! یکی از دوستان شما خرید کرد\n\nیکی از افرادی که با لینک شما به ApexNet پیوست، اولین خرید خود را انجام داد.\n\n💵 پاداش شما : ${escapeHtml(amount)}\n\n💡 برای افزودن این مبلغ به کیف پول خود، روی دکمه زیر بزنید.`,
  referralRewardClaimed: (amount: string, balance: string) =>
    `✅ پاداش شما اضافه شد\n\n💵 مبلغ پاداش : ${escapeHtml(amount)}\n💳 موجودی جدید : ${escapeHtml(balance)}\n\n🎁 با دعوت از دوستان بیشتر، پاداش بیشتری دریافت کنید.`,
  referralJoinRewarded: (amount: string, balance: string) =>
    `🎉 <b>تبریک! پاداش دعوت شما رسید</b>\n\nیکی از دوستانتان با لینک شما عضو شد. 🥳\n\n💵 پاداش: ${escapeHtml(amount)}\n💳 موجودی جدید: ${escapeHtml(balance)}\n\n🚀 هر دوستی که دعوت کنید = ${escapeHtml(amount)} هدیه!\n🔥 هر چه دعوت بیشتر، پاداش 😎 بیشتر!\n\n👇 همین الان لینکتان را برای دوستان بفرستید.`,
  referralRewardAlreadyClaimed:
    "⚠️ این پاداش قبلاً دریافت شده است\n\nهر پاداش فقط یک‌بار قابل دریافت است.",
  referralRewardDisabled:
    "⚠️ در حال حاضر برنامهٔ پاداش دعوت غیرفعال است\n\n💡 لطفاً بعداً دوباره تلاش کنید یا با پشتیبانی تماس بگیرید.",
  referralTitle: "🎁 دعوت دوستان",
  referralBody: (count: number, link: string, enabled = false) =>
    `دوستان خود را به ApexNet دعوت کنید.\n\n🔗 لینک دعوت شما :\n${link}\n👥 تعداد دعوت‌شده‌ها : ${count}\n\n💡 ${enabled ? "پس از عضویت دوستتان، پاداش بلافاصله به کیف پولتان اضافه می‌شود." : "لینک شما فعال است و دعوت‌ها شمارش می‌شوند؛ برنامهٔ پاداش غیرفعال است."}`,
  guideTitle: "📱 <b>راهنمای اتصال</b>",
  guideBody:
    "برای اتصال سریع و آسان، ۳ مرحله زیر را انجام دهید:\n\n📲 ۱. برنامه موردنظر خود را متناسب با سیستم‌عامل نصب کنید.\n\n🔑 ۲. لینک یا بارکد اختصاصی را از بخش «سرویس‌های من» کپی و در برنامه وارد کنید.\n\n⚡ ۳. دکمه اتصال را بزنید و از اینترنت آزاد لذت ببرید.\n\n💡 نکته: در صورت بروز مشکل در اتصال، با پشتیبانی در ارتباط باشید.",
  appsText:
    "📥 <b>دانلود برنامه‌ها</b>\n\nبرنامه مناسب سیستم‌عامل خود را از دکمه‌های زیر دریافت و نصب کنید.\n\n💡 پس از نصب، لینک یا بارکد سرویس را از بخش «سرویس‌های من» در برنامه وارد کنید.",
  buyUnavailable:
    "🛒 <b>خرید سرویس</b>\n\n⚠️ در حال حاضر سرویس فعالی برای فروش موجود نیست.\n\n💡 لطفاً دقایقی دیگر مجدداً تلاش کنید یا با پشتیبانی در ارتباط باشید.",
  buyStillUnavailable: "هنوز سرویس فعالی موجود نشده است ⏳",
  supportTitle: "🎫 <b>مرکز پشتیبانی</b>",
  supportBody: (openTickets: number) =>
    `در فرآیند خرید، فعال‌سازی یا اتصال سؤالی دارید؟ در کنارتان هستیم.\n\n📨 درخواست‌های فعال : ${formatCount(openTickets, "fa")}\n🟢 وضعیت پاسخگویی : آنلاین\n\n💡 نوع مشکل را از گزینه‌های زیر انتخاب کنید و شرح آن را بنویسید.`,
  ticketPrompt:
    "📝 توضیح مشکل\n\nلطفاً مشکل خود را کامل شرح دهید. پیام بعدی شما به‌عنوان درخواست پشتیبانی ثبت می‌شود.",
  ticketSaved: (id: string) =>
    `✅ درخواست پشتیبانی ثبت شد\n\n🆔 شناسه درخواست : ${id}\n🟢 وضعیت : در انتظار بررسی`,
  ticketsTitle: "🎫 درخواست‌های پشتیبانی",
  noTickets: "هنوز درخواست پشتیبانی ثبت نکرده‌اید.",
  settingsTitle: "⚙️ <b>تنظیمات حساب</b>",
  settingsBody: (language: string, service: string, payment: string, expiry: string) =>
    `تنظیمات حساب خود را مدیریت کنید.\n\n🌐 زبان : ${language}\n🔔 اعلان سرویس : ${service}\n💳 اعلان پرداخت : ${payment}\n📅 اعلان انقضا : ${expiry}\n\n💡 اعلان انقضا شامل هشدار حجم و مهلت سرویس شما می‌شود.`,
  notificationOn: "فعال",
  notificationOff: "خاموش",
  languageUpdated: "🌐 زبان ذخیره شد.",
  serviceDetails: (
    location: string,
    volume: string,
    used: string,
    remaining: string,
    usageProgress: string,
    expires: string,
    daysRemaining: string,
    status: string,
    code: string,
  ) =>
    `🔐 جزئیات سرویس\n\nاطلاعات سرویس ApexNet شما.\n\n🆔 شناسه سرویس : ${code}\n🌍 موقعیت سرور : ${location}\n📦 حجم کل : ${volume}\n📊 حجم مصرف‌شده : ${used}\n📉 حجم باقی‌مانده : ${remaining}\n${usageProgress}\n\n📅 تاریخ انقضا : ${expires}\n⏳ مدت باقی‌مانده : ${daysRemaining}\n🟢 وضعیت : ${status}\n\n💡 کانفیگ یا تمدید سرویس را از دکمه‌های زیر انتخاب کنید.`,
  configUnavailable:
    "⚠️ کانفیگ واقعی برای این سرویس در دسترس نیست. وضعیت سرور بررسی نشده یا کانفیگ در پایگاه داده ثبت نشده است.",
  qrCaption: "📱 کد QR از کانفیگ واقعی سرویس ساخته شده است.",
  adminTitle: "🛡 پنل مدیریت",
  adminBody: (users: number, services: number, openTickets: number, servers: number) =>
    `وضعیت واقعی ApexNet.\n\n👥 کاربران : ${users}\n📦 سرویس‌ها : ${services}\n🎫 درخواست‌های باز : ${openTickets}\n🌍 سرورهای فعال : ${servers}\n\n⚠️ اطلاعات سرورها و قیمت‌ها از پایگاه داده خوانده می‌شوند.`,
  adminDenied: "⛔ دسترسی مدیریت برای این حساب فعال نیست.",
  genericError:
    "⚠️ انجام عملیات ناموفق بود.\n\nلطفاً دوباره تلاش کنید. اگر مشکل ادامه داشت، با پشتیبانی تماس بگیرید.",
  expiredDraft: "⏳ این سفارش منقضی شده است. لطفاً از ابتدا شروع کنید.",
  operationCancelled: "❌ سفارش لغو شد و وضعیت موقت آن پاک شد.",
  unsupported: "⚠️ این عملیات در حال حاضر در دسترس نیست؛ اتصال لازم پیکربندی نشده است.",
} as const;

const en = {
  adminManagement: {
    denied: "⛔ Access to this section is denied.",
    back: "↩️ Back",
    home: "🏠 Main Menu",
    cancel: "❌ Cancel",
    save: "✅ Save",
    confirm: "✅ Confirm",
    today: "Today",
    yesterday: "Yesterday",
    upToDate: "Already up to date",
    saved: "Saved ✅",
    notFound: "Not found.",
    prev: "◀️ Previous",
    next: "Next ▶️",
    menu: "👥 Admins",
    title: "<b>👥 Admins</b>",
    owners: "Owner",
    admins: "Admins",
    active: "Active",
    mainTip: "Add and manage your admins.",
    list: "📋 Admin List",
    listTitle: "<b>📋 Admin List</b>",
    listTip: "Select an admin for details.",
    add: "➕ Add Admin",
    addTitle: "<b>➕ Add Admin</b>",
    addPrompt: "Send the new admin’s numeric ID or username, or forward a message from them.",
    addTip: "The new admin must have started the bot.",
    confirmNew: "<b>➕ Confirm New Admin</b>",
    choose: "Choose one",
    levelTip: "The level can be changed later.",
    userMissing: "User not found. They must start the bot first.",
    duplicate: "This user is already an admin.",
    notificationFailed: "Admin saved; notification delivery failed.",
    levels: "🔐 Access Levels",
    levelsTitle: "<b>🔐 Access Levels</b>",
    owner: "Owner",
    full: "Full admin",
    limited: "Limited admin",
    fullButton: "🛡 Full",
    limitedButton: "🎯 Limited",
    ownerDescription: "All sections and admin management",
    fullDescription: "All sections except Admins",
    limitedDescription: "Selected sections only",
    ownerTip: "The owner cannot be removed or changed.",
    name: "Name",
    id: "ID",
    username: "Username",
    level: "Level",
    added: "Added",
    lastActive: "Last active",
    status: "Status",
    disabled: "Disabled",
    detailTip: "Disabling is temporary and reversible.",
    changeLevel: "🔐 Change Level",
    disable: "⏸ Disable",
    enable: "▶️ Enable",
    remove: "🗑 Remove Admin",
    sections: "🎯 Allowed Sections",
    limitedPicker: "🎯 Limited Admin Sections",
    sectionsTitle: "<b>🎯 Allowed Sections</b>",
    sectionsTip: "Tap a section to toggle it.",
    noSections: "No sections selected.",
    users: "Users",
    services: "Services",
    support: "Support",
    finance: "Finance & Payments",
    alerts: "Usage Alerts",
    settings: "Bot Settings",
    removeTitle: "<b>🗑 Remove Admin</b>",
    removePrompt: 'Are you sure you want to remove "{name}"?',
    removeTip: "This cannot be undone.",
    removeYes: "✅ Yes, Remove",
    log: "📜 Activity Log",
    logTitle: "<b>📜 Activity Log</b>",
    logTip: "The last 10 activities are shown.",
    empty: "No activity yet.",
    notify_add: "👋 You have been added as an admin.",
    notify_remove: "Your admin access has been removed.",
    notify_disable: "Your admin access has been disabled.",
    notify_enable: "Your admin access has been enabled.",
    notify_level_change: "Your admin access level has changed.",
    action_add: "Added admin",
    action_remove: "Removed admin",
    action_disable: "Disabled",
    action_enable: "Enabled",
    action_level_change: "Changed level",
    action_sections_change: "Changed sections",
    action_activity: "Admin activity",
    invalid: "⚠️ Invalid input.",
    entryTitle: "<b>🛡 Admin Panel</b>",
    entryTip: "Select the section you want to open.",
  },
  usageAlerts: {
    title: "⏰ <b>Service Expiry Reminder</b>",
    hi: "Hi 👋",
    service: "📦 Service",
    expires: "📅 Expires",
    timeLeft: "⏳ Time left",
    remaining: "📥 Remaining",
    used: "📈 Used",
    renew: "♻️ Renew Service",
    usage: "📊 View Usage",
    off: "🔕 Turn Off Alerts",
    offToast: "Alerts turned off 🔕. You can turn them on in Settings.",
    notFound: "Service not found",
    testToast: "This is a test message. Its buttons are disabled.",
    V1: {
      sentence: "Your data is almost used up.",
      tip: "Renew early or add more data to avoid interruption.",
    },
    V2: {
      sentence: "Your data has run out.",
      tip: "Renew or add more data to continue using your service.",
    },
    D1: {
      sentence: "Your service is about to expire.",
      tip: "Renew early to avoid service interruption.",
    },
    D2: { sentence: "Your service has expired.", tip: "Renew your service to continue using it." },
    on: "🔔 Turn On Alerts",
    mutedTitle: "🔕 <b>Alerts turned off</b>",
    mutedBody: (code: string) =>
      `Data and expiry alerts for service ${code} will no longer be sent.`,
    unmuted: "🔔 Alerts turned on again.",
  },

  languageTitle: "🌐 Choose your language\n\nSelect your preferred language.",
  welcomeTitle: "👋 Welcome",
  welcomeBody: "Welcome to ApexNet.\nChoose a service or review your account.",
  welcomeNotice: "💡 Guide: To get a subscription, tap Buy a service.",
  mainMenu: "🏠 Main menu\n\nManage your ApexNet service using the options below.",
  menuBuy: "🛍️ Buy service",
  menuServices: "📦 My services",
  menuWallet: "💳 Wallet",
  menuReferrals: "🎁 Invite friends",
  menuAccount: "👤 Account",
  menuGuide: "📲 Connection guide",
  menuSupport: "💬 Support",
  menuSettings: "⚙️ Settings",
  menuTrial: "🆓 Free trial",
  trialIntro: (volume: string, duration: string) =>
    `🧪 <b>ApexNet free trial</b>\n\n⚡ Before buying, test the speed and quality of our services with peace of mind!\n\n📦 Gift volume: ${escapeHtml(volume)}\n⏳ Valid for: ${escapeHtml(duration)}\n\n👇 To continue and create your trial service, tap confirm:`,
  trialConfirm: "✅ Confirm and claim",
  trialCancel: "❌ Cancel",
  trialNamePrompt:
    "✏️ <b>Trial service name</b>\n\nPlease type a name for your service, or pick one of the suggestions on the keyboard below:",
  trialNameBack: "🔙 Back",
  trialProvisioning: "⏳ Preparing...\n\nYour free trial service is being created.",
  trialSucceeded: (name: string, volume: string, duration: string, server: string) =>
    `🎉 <b>Your ApexNet free trial is active!</b>\n\n🏷 Service name: ${escapeHtml(name || "—")}\n📦 Volume: ${escapeHtml(volume)}\n⏳ Valid for: ${escapeHtml(duration)}\n🌐 Server: ${escapeHtml(server)}\n\n📱 To get your config, open «My services».\n\n💙 If you are happy with the speed and quality, you can buy a full subscription from the buy section.`,
  trialAlreadyUsed:
    "⚠️ You have already used the free trial.\n\n🛒 To use our services, you can buy one of the main plans.",
  trialDisabled:
    "<b>🧪 Free trial</b>\n\n❌ The trial service is currently disabled.\n\n🛒 To use our services, you can buy one of the main plans.",
  trialServerUnavailable:
    "⚠️ The trial server is unavailable\n\n💡 Please try again shortly or contact support.",
  trialCreateFailed:
    "⚠️ <b>Trial could not be created</b>\n\nWe cannot create the trial service right now.\n\n💡 Please contact support.",
  back: "↩️ Back",
  cancel: "❌ Cancel",
  confirm: "✅ Confirm",
  accountTitle: "👤 Account",
  accountBody: (
    id: string,
    joined: string,
    activeServices: number,
    balance: string,
    referrals: number,
    status: string,
  ) =>
    `Your ApexNet account.\n\n🆔 User ID: ${escapeHtml(id)}\n📅 Member since: ${escapeHtml(joined)}\n📦 Active services: ${formatCount(activeServices, "en")}\n💰 Wallet balance: ${escapeHtml(balance)}\n🎁 Invited users: ${formatCount(referrals, "en")}\n🟢 Account status: ${escapeHtml(status)}`,
  servicesTitle: "<b>📦 My services</b>",
  servicesBody: () => `Tap one of your services to view its details:`,
  noServices:
    "No services are registered to your account yet.\n\n💡 Buy your first service to get started.",
  noServers:
    "No sale-ready server is configured at the moment.\n\n⚠️ Purchases are unavailable until a server and its pricing are configured.",
  chooseServer:
    "🌍 1/4  Choose a location\n\nSelect a server.\n\n📍 Selection: not selected\n\n💡 Only real, enabled servers with configured pricing are shown.",
  chooseVolume: (location: string) =>
    `📦 2/4  Choose traffic\n\nSelect the amount of traffic you need.\n\n🌍 Selected location: ${escapeHtml(location)}\n📦 Traffic: not selected\n\n💡 Choose between 1 and 20 GB, or enter a custom amount.`,
  customVolumePrompt: (location: string) =>
    `✏️ Custom volume\n\nSend the amount of traffic you need, in GB.\n\n🌍 Selected location : ${escapeHtml(location)}\n💡 Enter a number between 1 and 50 GB, e.g.: 35`,
  customVolumeInvalid:
    "⚠️ Invalid amount\n\nVolume must be between 1 and 50 GB.\n\n💡 Try again, or use one of the preset options.",
  chooseDuration: (location: string, volume: string) =>
    `📅 3/4  Choose duration\n\nSelect your service duration.\n\n🌍 Location: ${escapeHtml(location)}\n📦 Traffic: ${escapeHtml(volume)}\n📅 Duration: not selected\n\n💡 Validity starts when the service is activated.`,
  renewChooseDuration: (location: string, volume: string, expires: string) =>
    `🔄 Renew service\n\nChoose the additional service duration.\n\n🌍 Server: ${location}\n📦 Traffic: ${volume}\n📅 Current expiry: ${expires}`,
  renewReview: (location: string, volume: string, days: string, amount: string, balance: string) =>
    `🧾 Confirm renewal\n\nReview the renewal details.\n\n🌍 Server: ${location}\n📦 Traffic: ${volume}\n📅 Additional duration: ${days}\n💰 Amount: ${amount}\n💳 Wallet balance: ${balance}\n\n🟢 Status: Ready for payment`,
  renewalSucceeded: (location: string, days: string, expires: string, amount: string) =>
    `✅ Service renewed\n\n🌍 Server: ${location}\n📅 Added duration: ${days}\n📅 New expiry: ${expires}\n💰 Paid: ${amount}\n🟢 Status: Active`,
  review: (location: string, volume: string, days: string, amount: string, balance: string) =>
    `🧾 4/4  Your order\n\nReview the order details.\n\n🌍 Server: ${escapeHtml(location)}\n📦 Traffic: ${escapeHtml(volume)}\n📅 Duration: ${escapeHtml(days)}\n💰 Total: ${escapeHtml(amount)}\n💳 Wallet balance: ${escapeHtml(balance)}\n\n🟢 Status: Ready for payment\n\n💡 After confirmation, the amount is deducted and the service is created on the real server.`,
  insufficient: (amount: string, balance: string, gap: string) =>
    `💳 Insufficient balance\n\nYour wallet does not cover this order.\n\n💰 Required: ${amount}\n💳 Current balance: ${balance}\n📉 Shortfall: ${gap}\n\n⚠️ A payment provider is not configured yet.`,
  paymentUnavailable:
    "💳 Add funds\n\n⚠️ No payment provider is configured. Deposits cannot be created or verified yet.\n\nNo funds will be added until a real payment provider is connected.",
  provisioning:
    "⚙️ Creating your service\n\nYour request is being processed.\n\n🔐 Balance check: complete\n💳 Funds reserved: complete\n🌐 Server connection: checking\n⚙️ Provisioning: in progress",
  provisioningFailed:
    "⚠️ Service creation failed\n\nThe server could not create your service. The reserved amount has been returned to your wallet; no active service was recorded.",
  purchaseSucceeded: (
    location: string,
    volume: string,
    days: string,
    amount: string,
    code: string,
  ) =>
    `🎉 Purchase complete\n\n🆔 Service ID: ${code}\n🌍 Server: ${location}\n📦 Traffic: ${volume}\n💰 Paid: ${amount}\n📅 Duration: ${days}\n🟢 Status: Active\n\n🎉 Your service is ready to use.`,
  reviewWithDiscount: (
    location: string,
    volume: string,
    days: string,
    baseAmount: string,
    discountCode: string,
    discountAmount: string,
    finalAmount: string,
    balance: string,
  ) =>
    `🧾 4/4  Your order\n\nReview the order details.\n\n🌍 Server: ${escapeHtml(location)}\n📦 Traffic: ${escapeHtml(volume)}\n📅 Duration: ${escapeHtml(days)}\n\n💰 Base amount: ${escapeHtml(baseAmount)}\n🏷️ Discount code: ${escapeHtml(discountCode)}\n📉 Discount: ${escapeHtml(discountAmount)}\n✅ Final amount: ${escapeHtml(finalAmount)}\n\n💳 Wallet balance: ${escapeHtml(balance)}\n🟢 Status: Ready for payment\n\n💡 To remove the code, use the button below.`,
  renewReviewWithDiscount: (
    location: string,
    volume: string,
    days: string,
    baseAmount: string,
    discountCode: string,
    discountAmount: string,
    finalAmount: string,
    balance: string,
  ) =>
    `🧾 Confirm renewal\n\nReview the renewal details.\n\n🌍 Server: ${location}\n📦 Traffic: ${volume}\n📅 Additional duration: ${days}\n\n💰 Base amount: ${baseAmount}\n🏷️ Discount code: ${discountCode}\n📉 Discount: ${discountAmount}\n✅ Final amount: ${finalAmount}\n\n💳 Wallet balance: ${balance}\n🟢 Status: Ready for payment\n\n💡 To remove the code, use the button below.`,
  reviewDiscountHint: "\n\n💡 Have a discount code? Apply it before paying.",
  discountPromptTitle:
    "🏷️ Apply discount code\n\nSend your discount code.\n\n💡 Codes are uppercase without spaces, e.g. APEX20.",
  discountApplied: (code: string, percentOrAmount: string, finalAmount: string) =>
    `🎉 Discount applied\n\n🏷️ Code: ${escapeHtml(code)}\n📉 Discount: ${escapeHtml(percentOrAmount)}\n✅ Final amount: ${escapeHtml(finalAmount)}\n\nYour order was updated; you can continue.`,
  discountRemoved: "🗑️ Discount code removed\n\nThe order amount was restored.",
  discountErrorNotFound:
    "⚠️ Invalid discount code\n\nThis code was not found or has expired.\n\n💡 Check the code or continue without one.",
  discountErrorDisabled: "⚠️ This code is currently disabled\n\n💡 Ask support about this code.",
  discountErrorExpired: "⚠️ This code has expired\n\n💡 Check our channel for active codes.",
  discountErrorNotStarted:
    "⚠️ This code is not active yet\n\n💡 Try again closer to its start date.",
  discountErrorUsageLimit: "⚠️ This code can't be used\n\n🔢 Its usage limit has been reached.",
  discountErrorUserLimit:
    "⚠️ You've already used this code\n\n💡 Each user can use it a limited number of times.",
  discountErrorMinOrder: (minAmount: string, orderAmount: string) =>
    `⚠️ Minimum order not met\n\nThis code is only valid for orders above ${minAmount}.\n\n💰 Your order: ${orderAmount}`,
  discountErrorWrongOrderType: (type: string) => `⚠️ This code is only valid for ${type}`,
  orderTypePurchase: "new purchases",
  orderTypeRenewal: "renewals",
  purchaseSucceededWithDiscount: (
    location: string,
    volume: string,
    days: string,
    baseAmount: string,
    discountCode: string,
    finalAmount: string,
    code: string,
  ) =>
    `🎉 Purchase complete\n\n🆔 Service ID: ${code}\n🌍 Server: ${location}\n📦 Traffic: ${volume}\n📅 Duration: ${days}\n\n💰 Base amount: ${baseAmount}\n🏷️ Discount code: ${discountCode}\n✅ Paid: ${finalAmount}\n\n🟢 Status: Active\n\n🎉 Your service is ready to use.`,
  renewalSucceededWithDiscount: (
    location: string,
    days: string,
    expires: string,
    baseAmount: string,
    discountCode: string,
    finalAmount: string,
  ) =>
    `✅ Service renewed\n\n🌍 Server: ${location}\n📅 Added duration: ${days}\n📅 New expiry: ${expires}\n\n💰 Base amount: ${baseAmount}\n🏷️ Discount code: ${discountCode}\n✅ Paid: ${finalAmount}\n\n🟢 Status: Active`,
  walletTitle: "💳 Wallet",
  walletBody: (balance: string, referralRewards: string, transactions: number, purchases: number) =>
    `Manage your balance and transaction history:\n\n💰 Current balance: ${balance}\n🎁 Referral rewards: ${referralRewards}\n🧾 Transactions: ${formatCount(transactions, "en")}\n🛒 Services bought: ${formatCount(purchases, "en")}\n\n💡 Use your wallet balance to renew or buy a subscription instantly.`,
  transactionsTitle: "📜 Wallet transactions",
  transactionLine: (type: string, amount: string, date: string) =>
    `💳 ${type}: ${amount}\n📅 Date: ${date}`,
  referralRewardAvailable: (amount: string) =>
    `🎉 Your friend made a purchase!\n\nA friend who joined ApexNet through your link completed their first purchase.\n\n💵 Your reward: ${escapeHtml(amount)}\n\n💡 Tap below to add this reward to your wallet.`,
  referralRewardClaimed: (amount: string, balance: string) =>
    `✅ Reward added\n\n💵 Reward: ${escapeHtml(amount)}\n💳 New balance: ${escapeHtml(balance)}\n\n🎁 Invite more friends to earn more rewards.`,
  referralJoinRewarded: (amount: string, balance: string) =>
    `🎉 <b>Referral reward</b>\n\nA friend joined through your link.\n\n💵 Reward: ${escapeHtml(amount)}\n💳 New balance: ${escapeHtml(balance)}\n\n🎁 Invite more friends to earn more rewards.`,
  referralRewardAlreadyClaimed:
    "⚠️ This reward has already been claimed\n\nEach reward can only be claimed once.",
  referralRewardDisabled:
    "⚠️ Referral rewards are currently disabled\n\n💡 Please try again later or contact support.",
  referralTitle: "🎁 Invite friends",
  referralBody: (count: number, link: string, enabled = false) =>
    `Invite friends to ApexNet.\n\n🔗 Your invite link:\n${link}\n👥 Referred users: ${count}\n\n💡 ${enabled ? "Your reward is added to your wallet as soon as your friend joins." : "Invites are tracked; the reward program is currently disabled."}`,
  guideTitle: "📱 <b>Connection guide</b>",
  guideBody:
    "To connect quickly and easily, follow these 3 steps:\n\n📲 1. Install the app that matches your operating system.\n\n🔑 2. Copy your personal link or QR code from “My services” and add it to the app.\n\n⚡ 3. Tap connect and enjoy open internet.\n\n💡 Tip: if you have trouble connecting, contact support.",
  appsText:
    "📥 <b>Download apps</b>\n\nGet the app for your operating system from the buttons below.\n\n💡 After installing, add your service link or QR code from “My services” to the app.",
  buyUnavailable:
    "🛒 <b>Buy service</b>\n\nNo service is available for sale at the moment\n\n💡 Please try again in a few minutes or contact support",
  buyStillUnavailable: "No service is available yet ⏳",
  supportTitle: "💬 Support",
  supportBody: (openTickets: number) =>
    `If you have trouble buying, connecting, or using a service, submit a request.\n\n🎫 Open requests: ${openTickets}\n🟢 Status: request submission is available\n\n💡 Describe the issue clearly for faster review.`,
  ticketPrompt:
    "📝 Describe the issue\n\nPlease explain the issue in detail. Your next message will be submitted as a support ticket.",
  ticketSaved: (id: string) =>
    `✅ Support request submitted\n\n🆔 Ticket ID: ${id}\n🟢 Status: Open`,
  ticketsTitle: "🎫 Support requests",
  noTickets: "You have not submitted a support request yet.",
  settingsTitle: "⚙️ <b>Account Settings</b>",
  settingsBody: (language: string, service: string, payment: string, expiry: string) =>
    `Manage your account settings.\n\n🌐 Language: ${language}\n🔔 Service alerts: ${service}\n💳 Payment alerts: ${payment}\n📅 Expiry alerts: ${expiry}\n\n💡 Expiry notifications include your service’s data and time alerts.`,
  notificationOn: "On",
  notificationOff: "Off",
  languageUpdated: "🌐 Language saved.",
  serviceDetails: (
    location: string,
    volume: string,
    used: string,
    remaining: string,
    usageProgress: string,
    expires: string,
    daysRemaining: string,
    status: string,
    code: string,
  ) =>
    `🔐 Service details\n\nYour ApexNet service information.\n\n🆔 Service ID: ${code}\n🌍 Server: ${location}\n📦 Total traffic: ${volume}\n📊 Used: ${used}\n📉 Remaining: ${remaining}\n${usageProgress}\n\n📅 Expires: ${expires}\n⏳ Time left: ${daysRemaining}\n🟢 Status: ${status}`,
  configUnavailable:
    "⚠️ A real configuration is not available for this service. The server has not been verified or no configuration is stored.",
  qrCaption: "📱 This QR code was generated from the service's real configuration.",
  adminTitle: "🛡 Admin panel",
  adminBody: (users: number, services: number, openTickets: number, servers: number) =>
    `ApexNet live status.\n\n👥 Users: ${users}\n📦 Services: ${services}\n🎫 Open tickets: ${openTickets}\n🌍 Enabled servers: ${servers}\n\n⚠️ Server and pricing data is read from the database.`,
  adminDenied: "⛔ Admin access is not enabled for this account.",
  genericError:
    "⚠️ The operation failed.\n\nPlease try again. Contact support if the issue continues.",
  expiredDraft: "⏳ This order has expired. Please start again.",
  operationCancelled: "❌ Order cancelled and temporary data cleared.",
  unsupported: "⚠️ This action is unavailable because a required integration is not configured.",
} as const;

export const messages = { fa, en };

export function formatToman(amount: number, language: Language): string {
  return `${new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(amount)} ${language === "fa" ? "تومان" : "toman"}`;
}

export function formatCount(value: number, language: Language): string {
  return new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(value);
}

export function formatDate(value: Date, language: Language): string {
  return new Intl.DateTimeFormat(language === "fa" ? "fa-IR" : "en-GB", {
    dateStyle: "medium",
    timeZone: "Asia/Tehran",
  }).format(value);
}

export function formatGigabytes(value: number, language: Language): string {
  const formatter = new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US");
  if (value > 0 && value < 1) {
    const mb = Math.round(value * 1024);
    return `${formatter.format(mb)} ${language === "fa" ? "مگابایت" : "MB"}`;
  }
  const amount = formatter.format(value);
  return `${amount} ${language === "fa" ? "گیگابایت" : "GB"}`;
}

export function formatUsageProgress(
  usedBytes: number,
  totalBytes: number,
  language: Language,
): string {
  const rawPercent = totalBytes > 0 ? (usedBytes / totalBytes) * 100 : 0;
  const percent = Math.round(Math.min(100, Math.max(0, rawPercent)));
  const filled = Math.min(10, Math.max(0, Math.round(percent / 10)));
  const bar = `${"█".repeat(filled)}${"░".repeat(10 - filled)}`;
  const label = language === "fa" ? "📈 میزان مصرف:" : "📈 Usage:";
  const unit = language === "fa" ? "٪" : "%";
  return `${label}\n${formatCount(percent, language)}${unit} ${bar}`;
}
