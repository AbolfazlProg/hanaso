/**
 * دیکشنری تایپ‌دار فارسی (ADR-013 KB — رشتهٔ UI هاردکد در کامپوننت ممنوع).
 * استثنا: محتوای ژاپنی «داده» است نه رشتهٔ UI و از مسیر محتوا می‌آید.
 * این فایل نقطهٔ هماهنگی است — تغییر فقط ترتیبی با اعلام در AGENT_PROGRESS.md.
 */
export const fa = {
  notFound: {
    /* TASK-HANASO-20 (BUG-010) — the Persian 404 copy. */
    title: 'این صفحه پیدا نشد',
    body: 'نشانی‌ای که باز کردی به صفحه‌ای نمی‌رسد — شاید جابه‌جا شده باشد. می‌توانی از اینجا مسیرت را ادامه بدهی.',
    backHome: 'بازگشت به خانه',
    goLearn: 'رفتن به مسیر یادگیری',
  },
  common: {
    save: 'ذخیره',
    cancel: 'انصراف',
    close: 'بستن',
    confirm: 'تأیید',
    retry: 'تلاش دوباره',
    copy: 'رونوشت',
    continue: 'ادامه',
    loading: 'در حال بارگذاری…',
    openMenu: 'باز کردن منو',
  },
  /*
   * TASK-HANASO-17 — Home dashboard + main navigation. PG-01 (DD-053):
   * «سلام کوتاه» (بدون نام — دادهٔ نام معتبر وجود ندارد)، کارت قدم بعدی با
   * CTA یگانه، مرور صادقانه، لینک کم‌وزن مسیر. بدون عدد ساختگی.
   */
  nav: {
    home: 'خانه',
    journey: 'مسیر یادگیری',
    /* UX-AUDIT #135/#144 — the review surface is REAL (/review), the third
     * mobile tab slot is filled, and the badge carries the true due count. */
    review: 'مرور',
    reviewAriaDue: (n: number) => `مرور — ${new Intl.NumberFormat('fa-IR').format(n)} نوبت مرور سرِ قرار`,
    /* ROOT-FIX §۳ج: the card repository is a REAL nav destination now. */
    library: 'مخزن کارت‌ها',
    settings: 'تنظیمات',
    ariaLabel: 'ناوبری اصلی',
    /* OFFLINE-FIRST CP-5 — the mobile back law. */
    backExitHint: 'برای خروج دوباره بازگشت را بزنید',
    backUnsavedConfirm: 'فرم نیمه‌پر داری؛ با رفتن، نوشته‌های همین فرم پاک می‌شوند. ادامه می‌دهی؟',
  },
  /* TASK-HANASO-22 — Practice Hub + session copy (honest, no pass/fail) */
  practice: {
    title: 'تمرین',
    lead: 'آنچه یاد گرفته‌ای را این‌جا محک بزن — بدون نمره، بدون قبولی و مردودی.',
    focusedTitle: 'تمرین متمرکز',
    focusedBody: 'تمرکز روی گلیف‌ها و قواعد یک درسِ تکمیل‌شده.',
    mixedTitle: 'تمرین ترکیبی',
    mixedBody: 'ترکیب همهٔ آموخته‌ها با وزن بیشتر برای نقاط ضعف.',
    mixedLockedBody: (n: number) => `پس از کامل‌کردن ${new Intl.NumberFormat('fa-IR').format(n)} درس باز می‌شود.`,
    startFocused: 'شروع تمرین متمرکز',
    startMixed: 'شروع تمرین ترکیبی',
    noTargets: 'هنوز درسی کامل نشده — اول یک درس را در مسیر یادگیری تمام کن.',
    lockedHint: 'این تمرین بعد از تمام‌کردن درس‌های قبل از آن در مسیر یادگیری باز می‌شود.',
    doneLabel: 'انجام شد',
    firstTryLabel: 'بار اول درست',
    stationsTitle: 'ایستگاه‌های تمرین مسیر',
    weakTitle: 'پیشنهاد تمرین',
    weakBody: 'این‌ها را بیشتر تمرین کن (بر اساس پاسخ‌های واقعی تو):',
    recentTitle: 'نشست‌های اخیر',
    reviewNote: 'کارت‌های واجد مرور در صف FSRS ثبت می‌شوند — مرورشان از صفحهٔ «مرور» انجام می‌شود.',
    eligibleCount: (n: number) => `${new Intl.NumberFormat('fa-IR').format(n)} کارت واجد مرور ثبت شده است.`,
    sessionProgress: (i: number, n: number) =>
      `آیتم ${new Intl.NumberFormat('fa-IR').format(i)} از ${new Intl.NumberFormat('fa-IR').format(n)}`,
    checkAnswer: 'بررسی پاسخ',
    tryAgain: 'تلاش دوباره',
    continue: 'ادامه',
    correct: 'درست!',
    incorrect: 'نادرست',
    exit: 'خروج و ثبت نتیجه',
    finishTitle: 'تمرین تمام شد',
    finishFirstTry: (c: number, n: number) =>
      `${new Intl.NumberFormat('fa-IR').format(c)} از ${new Intl.NumberFormat('fa-IR').format(n)} پاسخ را بار اول درست گفتی.`,
    finishNote: 'نتیجهٔ این تمرین ثبت شد — تمرین هیچ‌وقت نمرهٔ قبولی/مردودی ندارد؛ فقط بخشی از مسیر یادگیری توست.',
    loadingSession: 'در حال ساخت تمرین…',
    loadFailed: 'ساخت تمرین ممکن نشد؛ دوباره تلاش کن.',
    retry: 'تلاش دوباره',
    playAudio: 'پخش صدا',
    writingNote: 'تمرین نوشتاری اختیاری است و هیچ‌وقت شرط پیشرفت مسیر نیست.',
    includeWriting: 'با تمرین نوشتاری',
    backToHub: 'بازگشت به تمرین',
    dimensionBadge: (d: string) => `مهارت: ${d}`,
  },
  home: {
    greeting: 'سلام!',
    lead: 'قدم بعدیِ امروز آماده است.',
    /* کارت قدم بعدی — ۶ حالت (HOME_INFORMATION_ARCHITECTURE §۲) */
    primaryTitle: 'قدم بعدی',
    primaryStart: 'شروع یادگیری',
    primaryResume: 'ادامهٔ درس',
    primaryRestart: 'شروع دوبارهٔ درس',
    primaryNext: 'شروع درس بعدی',
    primaryGate: 'دروازهٔ فهم مکالمه',
    primaryReviewCourse: 'مرور مسیر یادگیری',
    primaryResumeExpiredNote:
      'چند روزی به این درس نرسیدی؛ از ابتدای همان درس شروع می‌کنیم — پیشرفت‌های قبلی‌ات سرجایشان هستند.',
    minutesLine: (m: number) => `~${new Intl.NumberFormat('fa-IR').format(m)} دقیقه`,
    /* کارت درس بعدی (ثانویه — فقط وقتی متفاوت از قدم بعدی) */
    nextLessonTitle: 'درس بعدی',
    nextLessonBody: 'اگر ترجیح می‌دهی درس جدیدی را شروع کنی، از این‌جا.',
    nextLessonCta: 'شروع این درس',
    /* مرور — موتور FSRS زنده است (owner-pass 2026-11-19)؛ پیام‌ها واقعی‌اند.
     * Part-2 ج: پیام‌های «فعال می‌شود» حذف شدند — صف مرور واقعاً در /review کار می‌کند. */
    reviewQueuePending: 'کارت‌های مرورِ آنچه یاد گرفته‌ای ثبت شده‌اند — صفحهٔ «مرور» هر روز سرِ قرارِ یادآوری توست.',
    reviewDue: (n: number) => `${new Intl.NumberFormat('fa-IR').format(n)} کارت مرور برای امروز`,
    reviewStartCta: 'شروع مرور امروز',
    reviewEmpty: 'امروز کارت موعدداری نداری؛ می‌توانی درس بعدی را شروع کنی.',
    /* خط مسیر */
    pathLink: 'مشاهدهٔ مسیر یادگیری',
    pathCurrentChapter: (title: string) => `فصل جاری: ${title}`,
    pathCoreDone: (n: number) => `${new Intl.NumberFormat('fa-IR').format(n)} ایستگاه این فصل انجام شد`,
    /* آمار خلاصهٔ صادقانه */
    statsStations: (n: number) => `${new Intl.NumberFormat('fa-IR').format(n)} ایستگاه یادگیری را کامل کرده‌ای`,
    statsChapters: (n: number) => `${new Intl.NumberFormat('fa-IR').format(n)} فصل را فهمیده‌ای`,
    /* استمرار یادگیری (HOME-DASHBOARD CP-1) — صادق و بدون فشار روانی */
    streakTitle: 'استمرار یادگیری',
    streakDays: (n: number) => `${new Intl.NumberFormat('fa-IR').format(n)} روز پیوسته`,
    streakDaysOne: '۱ روز پیوسته',
    streakTodayDone: 'امروز هم تثبیت شد.',
    streakKeepToday: 'امروز یک مرور یا یک ایستگاه، همین حلقه را ادامه می‌دهد.',
    streakStartToday: 'با انجام اولین درس یا مرور امروز، زنجیره استمرار تو آغاز می‌شود.',
    streakWeekAria: 'هفتهٔ جاری — شنبه تا جمعه',
    streakDayActive: 'فعال',
    streakDayQuiet: 'بدون فعالیت',
    streakDayFuture: 'هنوز نرسیده',
    streakTodayChip: 'امروز',
    /* هدف روزانه (HOME-DASHBOARD CP-2) */
    goalCardTitle: 'هدف امروز',
    goalCardDoneOf: (n: number, m: number) =>
      `${new Intl.NumberFormat('fa-IR').format(n)} از ${new Intl.NumberFormat('fa-IR').format(m)} پاسخ`,
    goalCardReach: 'هدف امروز کامل شد.',
    goalCardGo: 'برو سراغ مرور',
    /* OFFLINE-FIRST CP-7 — the message laws (G8). POST-RELEASE CP15: the
     * fewer-than-goal framing follows the owner's exact order — completing
     * the day's AVAILABLE cards IS completing today's reviews; the missing
     * count to an arbitrary goal number is never a failure, and the bar
     * never fakes 100%. */
    goalCardExhausted:
      'مرورهای در دسترس امروز تکمیل شد — همهٔ کارت‌های آماده را انجام دادی. کارت بیشتری برای امروز نیست؛ با رسیدن کارت‌های تازه، هدف دوباره فعال می‌شود.',
    goalCardQuiet:
      'مرورهای در دسترس امروز تکمیل شده‌اند — کارتی برای مرور امروز در صف نبود. با رسیدن کارت‌های جدید، هدف همین‌جا فعال می‌شود.',
    goalCardSetHint: 'هدفی برای امروز تعیین نکرده‌ای.',
    goalCardSetCta: 'تنظیم هدف',
    /* FINAL-UX CP-4 — the in-home goal editor (no Settings trip). */
    goalEditTitle: 'هدف روزانه',
    goalEditCta: 'تغییر هدف',
    goalEditInvalid: 'عدد دلخواه باید عددی صحیح بین ۱ تا ۵۰۰ باشد.',
    /* پیش‌بینی مرورهای پیش‌رو (HOME-DASHBOARD CP-3 · OWNER UI/UX PASS 2026-12-20:
     * عدد فردا برجسته و تک‌خطی؛ ۳/۷ روز به‌صورت چیپ‌های قابل مقایسه؛ صفر = جملهٔ
     * طبیعی، نه تیترِ عددِ صفر) */
    forecastTitle: 'مرورهای پیش‌رو',
    forecastTomorrowLabel: 'کارت برای فردا',
    forecastTomorrowZero: 'فردا کارت موعدداری نداری.',
    forecastHint: 'زمان‌بندی واقعی مرورها؛ پیش‌بینی است، نه عدد تضمینی.',
    forecastChartLabel: 'نمودار روزهای هفتهٔ آینده',
    forecastDueNow: (n: string) => `${n} کارت از امروز مانده`,
    forecastLaterToday: (n: string) => `${n} کارت در ادامهٔ امروز`,
    forecastOverdue: (n: string) => `${n} عقب‌افتاده`,
    forecastDays3: (n: string) => `۳ روز: ${n}`,
    forecastDays7: (n: string) => `۷ روز: ${n}`,
    forecastAllClear: 'هفتهٔ پیش‌رو سبک است.',
    /* خلاصهٔ پیشرفت (HOME-DASHBOARD CP-1) */
    progressTitle: 'پیشرفت یادگیری',
    progressChapter: 'فصل جاری',
    progressCoreDoneOf: (n: number, m: number) =>
      `${new Intl.NumberFormat('fa-IR').format(n)} از ${new Intl.NumberFormat('fa-IR').format(m)} ایستگاه اصلی فصل`,
    progressChaptersUnderstood: (n: number) => `${new Intl.NumberFormat('fa-IR').format(n)} فصل تکمیل‌شده`,
    progressPathLink: 'مسیر یادگیری',
    progressStatsSoon: 'آمار کامل به‌زودی',
    progressStatsLink: 'آمار کامل',
  },
  /* صفحهٔ آمار کامل (HOME-DASHBOARD CP-4) */
  stats: {
    lead: 'هاناسو',
    title: 'آمار یادگیری',
    subtitle: 'بر پایهٔ فعالیت واقعی — پاسخ‌های مرور و تکمیل ایستگاه‌ها؛ ورود و بازدید هرگز شمرده نمی‌شوند.',
    outage: 'خواندن آمار ناموفق بود — بعداً دوباره تلاش کن.',
    sectionOutage: 'این بخش موقتاً در دسترس نیست.',
    backHome: 'بازگشت به خانه',
    /* استمرار */
    streakTitle: 'استمرار یادگیری',
    longestStreak: (n: string) => `بلندترین زنجیرهٔ ۳۰ روز اخیر: ${n} روز`,
    streakStripLabel: 'نوار فعالیت ۳۰ روز اخیر',
    streakStripHint: 'هر ستون یک روز است؛ بلندی ستون، حجم فعالیت همان روز.',
    /* فعالیت */
    activityTitle: 'فعالیت ۳۰ روز اخیر',
    activityWindow: '۳۰ روز گذشته',
    activityReviews: (n: string) => `${n} پاسخ مرور`,
    activityStations: (n: string) => `${n} ایستگاه تکمیل‌شده`,
    activityChartLabel: 'نمودار پاسخ‌های روزانهٔ ۳۰ روز اخیر',
    activityHint: 'ستون پررنگ: پاسخ‌های مرور؛ ستون کم‌رنگ: روزی که فقط ایستگاه تکمیل شده است.',
    /* ساعات مرور */
    hoursTitle: 'ساعت‌های مرور',
    hoursChartLabel: 'نمودار حجم مرور بر حسب ساعت شبانه‌روز',
    hoursHint: 'بر اساس ساعت منطقهٔ زمانی خودت.',
    hoursEmpty: 'هنوز مروری ثبت نشده است.',
    /* دسته‌ها */
    categoriesTitle: 'عملکرد دسته‌ها',
    categoriesHint: '«دوباره/سخت» سهم پاسخ‌های سخت‌گذشته از کل است — نه درصد نمره.',
    categories: {
      kana: 'کانا',
      vocab: 'واژگان',
      kanji: 'کانجی',
      grammar: 'گرامر',
      idiom: 'اصطلاحات',
      legacy: 'کارت‌های قدیمی',
    } as const,
    catReviews: (n: string) => `${n} پاسخ`,
    catAgainHard: (a: string, total: string) => `${a} دوباره/سخت از ${total}`,
    catDue: (n: string) => `${n} آمادهٔ مرور`,
    catCards: (n: string) => `${n} کارت`,
    /* نمای کلی */
    overviewTitle: 'نمای کلی',
    stationsCompleted: 'ایستگاه‌های تکمیل‌شده',
    dueNowLabel: 'آمادهٔ مرور الان',
    overdueLabel: 'عقب‌افتاده',
    overviewHint: 'اعداد «آمادهٔ مرور» همان چیزی است که خانه و مرور نشان می‌دهند.',
  },
  audio: {
    playSentence: 'پخش صدای این جمله',
    replay: 'پخش دوباره',
    stop: 'توقف',
  },
  sentence: {
    revealTranslation: 'نمایش ترجمه',
    hideTranslation: 'پنهان کردن ترجمه',
  },
  /* Part-2 ج — the /review page (the REAL FSRS queue runner). */
  review: {
    title: 'مرور روزانه',
    lead: 'کارت‌هایی که امروز سرِ قرارِ یادآوری‌شان است — رتبهٔ هر پاسخ، زمان‌بندی بعدی همان کارت را می‌سازد.',
    dueCount: (n: number) => `${new Intl.NumberFormat('fa-IR').format(n)} کارت برای مرور`,
    revealHint: 'اول از حافظه بگو، بعد نشان بده',
    playSound: 'پخش صدا',
    again: 'دوباره',
    hard: 'سخت',
    good: 'خوب',
    easy: 'آسان',
    nextDue: (d: string) => `مرور بعدی: ${d}`,
    doneTitle: 'مرور امروز تمام شد',
    doneBody: 'همهٔ کارت‌های امروز مرور شد — زمان‌بندی‌ها به‌روز شدند.',
    backHome: 'بازگشت به خانه',
    unknownCard: 'این کارت در محتوای فعلی پیدا نشد.',
    /* UX-AUDIT #134 — an unresolvable card is NEVER rateable: skip only. */
    unknownCardNote: 'رتبه‌ای ثبت نمی‌شود — کارتِ بی‌محتوا از زمان‌بندی خارج نمی‌شود و فقط می‌توانی ردش کنی.',
    /* KANJI-TWO-PHASE §۳ — the kj-wri reveal note (stroke-order reminder). */
    kanjiStrokeNote: 'ترتیب ضربه‌ها را در مسیر یادگیری تمرین کن.',
    skip: 'رد کردن',
    /* ROOT-FIX §6 (Issue #247) — the legacy runner on the shared session frame.
     * SKIP RE-QUEUE (owner mission §5, 2026-12-14): the skipped card moves to
     * the END of the SAME session and must be served again before the review
     * can end — the note says exactly that (never a false "stays in today's
     * list" while the session forgets it). */
    skipNote: 'این کارت را رد کردی؛ پیش از پایان این مرور دوباره نمایش داده می‌شود.',
    cardOf: 'کارت مرور',
    loadFailed: 'خواندن صف مرور ناموفق بود — بعداً تلاش کنید.',
    submitFailed: 'ثبت مرور ناموفق بود — دوباره تلاش کنید.',
  },
  /* FIX-B (owner 2026-12-07): the /review HUB — the learner picks the review
   * surface; nothing auto-redirects («هیچ اپشنی برای مرور کردن نیست»). */
  reviewHub: {
    title: 'مرور',
    lead: 'چیزی که امروز سرِ قرار یادآوری‌اش است — نوع مرور را خودت انتخاب کن.',
    kanaTitle: 'مرور کانا',
    kanaLead: 'هر نویسه یک کارت با چند جنبه — تشخیص، شنیداری، نوشتن، گفتاری.',
    kanjiLead: 'کارت‌های کانجیِ درس‌داده‌شده — تشخیص و نوشتن، از همان صف واحد.',
    grammarLead: 'الگوهای گرامریِ درس‌داده‌شده — از همان صف واحد مرور.',
    idiomLead: 'اصطلاحات ژاپنی درس‌داده‌شده — معنی و بازیابی عبارت، از همان صف واحد.',
    vocabTitle: 'مرور واژگان',
    vocabLead: 'واژه‌هایی که واقعاً درس داده‌ای — تشخیص، شنیداری، یادآوری، جمله، نوشتن.',
    legacyTitle: 'کارت‌های درس (قدیمی)',
    legacyLead: 'کارت‌های متنی/صوتی عمومی از فصل‌های قبلی که هنوز سرِ قرارند.',
    dueCount: (n: number) => `${new Intl.NumberFormat('fa-IR').format(n)} کارت سرِ قرار`,
    emptyNote: 'امروز چیزی برای مرور نداری — یک درس تازه بخوان تا کارت‌های مرور ساخته شوند.',
    /* ROOT-FIX (owner mission 2026-12-08) — the REAL hub: Review All first,
     * five honest categories, the library door, the FSRS explainer. */
    reviewAllTitle: 'مرور همه',
    reviewAllLead:
      'یک چرخهٔ هوشمند روی همهٔ دسته‌های فعال — مرورِ اصلی و پیش‌فرض هاناسو. ترتیب کارت‌ها را زمان‌بند FSRS از بین کانا، واژگان و کارت‌های درس‌های قبلی تعیین می‌کند.',
    reviewAllCta: 'شروع مرور همه',
    reviewAllEmpty: 'همهٔ کارت‌های امروز مرور شده‌اند — دوباره برگرد!',
    /* CP7 (2026-12-24) — the honest learning-loop law (Anki's learn-ahead):
     * when the runnable deck drains but learning/relearning cards remain
     * (their minute-step still in the future), the runner shows the WAITING
     * STATE instead of the done screen — the card stays in the session. */
    learningLoopTitle: (n: number) => `${new Intl.NumberFormat('fa-IR').format(n)} کارت در حلقهٔ یادگیری است`,
    learningLoopNext: (m: number) =>
      `قدم بعدی تا ${new Intl.NumberFormat('fa-IR').format(m)} دقیقهٔ دیگر سر می‌رسد — طبق قانون آنکی، این کارت‌ها داخل همین جلسه می‌مانند.`,
    learningLoopGoNow: 'الان جلو برو',
    earlyBadge: 'جلوتر از موعد',
    /* L02-QUALITY-REMEDIATION 2026-12: the denominator is the words the learner's
     * completed stations TEACH (never every word of every chapter). When every
     * taught word holds its card the line says so; a gap is reported as a gap. */
    vocabCoverage: (enrolled: number, taught: number) =>
      enrolled >= taught
        ? `${new Intl.NumberFormat('fa-IR').format(enrolled)} واژهٔ درس‌داده‌شده‌ات در مرور است — با کامل‌کردن ایستگاه‌های واژگانِ بیشتر، واژه‌های بیشتری اضافه می‌شود.`
        : `${new Intl.NumberFormat('fa-IR').format(enrolled)} واژه از ${new Intl.NumberFormat('fa-IR').format(taught)} واژهٔ درس‌داده‌شده‌ات در مرور است.`,
    vocabCoverageNone: 'هنوز واژه‌ای درس نداده‌ای — با کامل‌کردن ایستگاه‌های واژگان، کارت‌های مرورشان ساخته می‌شود.',
    categoryComingSoon: 'به‌زودی',
    categoryComingSoonLead:
      'موتور مرور این دسته هنوز فعال نشده — وقتی آماده شود همین‌جا با شمارندهٔ واقعی ظاهر می‌شود؛ نه کارت جعلی، نه عدد ساختگی.',
    libraryCta: 'مخزن کارت‌ها',
    libraryLead: 'همه‌چیزِ یادگرفته‌شده — جست‌وجو، فیلتر، جزئیات و پیش‌نمایش پشت‌ورو (بدون تغییر برنامهٔ مرور).',
    /* PRE-RELEASE 2026-12-19 — the owner-approved scheduling explainer
     * (verified against the REAL engine: FSRS intervals from the learner's
     * own answers + card history; the learning/relearning minute steps;
     * facets = methods of the ONE card with coverage → adaptive selection;
     * skip = neutral; the three distinct counters). */
    explainTitle: 'مرور چطور زمان‌بندی می‌شود؟',
    explainLead:
      'هاناسو با توجه به پاسخ‌های قبلی تو تصمیم می‌گیرد هر کارت را چه زمانی دوباره نشان دهد. برای این کار از سیستم زمان‌بندی FSRS استفاده می‌کند.',
    explainRatingsTitle: 'چهار دکمهٔ ارزیابی چه کاری می‌کنند؟',
    explainRatings: [
      'دوباره: پاسخ را به خاطر نیاوردی؛ این کارت باید زودتر دوباره تمرین شود.',
      'سخت: جواب را به یاد آوردی، اما برایت دشوار بود.',
      'خوب: پاسخ را درست و با تلاش معمولی به یاد آوردی.',
      'آسان: پاسخ را به‌راحتی و بدون دشواری به یاد آوردی.',
    ],
    explainInterval: 'فاصلهٔ مرور بعدی با توجه به ارزیابی تو و سابقهٔ قبلی کارت محاسبه می‌شود.',
    explainRepeatTitle: 'چرا یک کارت دوباره نمایش داده می‌شود؟',
    explainRepeat:
      'گاهی کارت پس از چند دقیقه دوباره برمی‌گردد. این اتفاق می‌تواند بخشی از مرحلهٔ یادگیری یا مرور مجدد باشد و لزوماً به معنی تکراری بودن کارت نیست.',
    explainFacetsTitle: 'چرا یک کارت چند نوع تمرین دارد؟',
    explainFacets:
      'بعضی کارت‌ها چند روش تمرین دارند؛ مثلاً ممکن است یک گرامر را یک بار با یادآوری قاعده و بار دیگر با ترجمهٔ جمله تمرین کنی. در مرورهای ابتدایی، این روش‌ها فرصت تمرین پیدا می‌کنند. بعد از آن، هاناسو با توجه به پاسخ‌هایت روش‌هایی را که بیشتر در آن‌ها مشکل داری بیشتر انتخاب می‌کند. با وجود این، تمام روش‌ها متعلق به همان کارت اصلی هستند و یک زمان‌بندی مشترک دارند.',
    explainSkipTitle: 'رد کردن کارت چه اثری دارد؟',
    explainSkip:
      'رد کردن کارت به معنی پاسخ دادن نیست. بنابراین زمان مرور یا انتخاب روش تمرین را تغییر نمی‌دهد و کارت در همان جلسه دوباره به صف برمی‌گردد.',
    explainUnitsTitle: 'تفاوت شمارنده‌ها چیست؟',
    explainUnits: [
      'کارت: یک موضوع اصلی برای یادگیری، مثل یک واژه یا یک کانجی.',
      'نوبت مرور: یک بار تمرین کردن یکی از روش‌های همان کارت.',
      'مرور امروز: تعداد پاسخ‌هایی که امروز ثبت کرده‌ای.',
    ],
  },
  /* VOCAB-SRS (2026-12-07 — owner mission «پیاده‌سازی Review واژگان») — the
   * word-level vocabulary review runner (/review/vocab). */
  vocabReview: {
    title: 'مرور واژگان',
    leadShort: 'هر کارت یک جنبه از یک واژه را می‌سنجد؛ پاسخ و جزئیات کامل پشت کارت است.',
    gestureHint: 'روی کارت بزن تا بچرخد · با کشیدن کارت بین کارت‌ها حرکت کن',
    unitDone: 'انجام شد',
    prevCard: 'کارت قبلی',
    nextCard: 'کارت بعدی',
    dueCount: (n: number) => `${new Intl.NumberFormat('fa-IR').format(n)} مرور سرِ قرار`,
    skippedNote: 'این کارت را رد کردی؛ پیش از پایان این مرور دوباره نمایش داده می‌شود.',
    again: 'دوباره',
    hard: 'سخت',
    good: 'خوب',
    easy: 'آسان',
    againHint: 'پاسخ را به یاد نیاوردم — همین امروز برمی‌گردد.',
    hardHint: 'با تلاش و مکث به یاد آوردم؛ زودتر دوباره مرور می‌شود.',
    goodHint: 'درست و بدون مکث یادآوری کردم؛ برنامهٔ عادی ادامه می‌یابد.',
    easyHint: 'بی‌درنگ و آسان یادآوری کردم؛ فاصلهٔ مرور بلندتر می‌شود.',
    hintA11y: 'توضیح کوتاه این گزینه',
    /* ROOT-FIX §۶ — the Review-All runner copy */
    allTitle: 'مرور همه',
    allLead: 'صف ترکیبی همهٔ دسته‌های فعال — ترتیب واقعی FSRS.',
    kindKana: 'کانا',
    kindVocab: 'واژگان',
    kindLegacy: 'کارت درس',
    counter: (index: number, total: number) =>
      `کارت ${new Intl.NumberFormat('fa-IR').format(index + 1)} از ${new Intl.NumberFormat('fa-IR').format(total)}`,
    remainingChip: (n: number) => `${new Intl.NumberFormat('fa-IR').format(n)} نوبت در صف امروز`,
    skip: 'رد کردن',
    skipHint: 'رد کردن هیچ پاسخی ثبت نمی‌کند و وضعیت یادگیری را تغییر نمی‌دهد.',
    swipeSkipHint: 'برای رد کردن، کارت را به راست بکشید؛ هیچ پاسخی ثبت نمی‌شود.',
    playSound: 'پخش صدا',
    playWord: (w: string) => `پخش صدای ${w}`,
    listenPrompt: 'صدا را گوش کن و واژه‌اش را به یاد بیاور.',
    meaningPrompt: 'معنی را ببین و معادل ژاپنی‌اش را به یاد بیاور.',
    clozePrompt: 'واژهٔ مناسب جای خالی را به یاد بیاور.',
    writingPrompt: 'این واژه را حرف‌به‌حرف با ترتیب درست بنویس.',
    writingToggleOn: 'جنبهٔ نوشتن فعال است',
    writingToggleOff: 'جنبهٔ نوشتن غیرفعال است',
    writingToggleHint: 'غیرفعال‌کردن نوشتن هیچ جریمه‌ای ندارد و تاریخچه‌ات می‌ماند.',
    writingProgress: (n: number, total: number) =>
      `حرف ${new Intl.NumberFormat('fa-IR').format(n)} از ${new Intl.NumberFormat('fa-IR').format(total)}`,
    /* §3 (2026-12-10): the completed counter state — never an invalid number. */
    writingDone: 'واژه تکمیل شد',
    writingUnitAccepted: 'این حرف ثبت شد',
    writingClear: 'پاک‌کردن و تلاش دوباره',
    /* ROOT-FIX §2B/§2C (Issue #247): the writing front's new affordances */
    readingShow: 'نمایش خوانش',
    writingHint: 'راهنمای ضربه',
    writingDoneFa: 'نویسه تکمیل شد',
    writingNext: 'حرف بعدی',
    writingFinish: 'پایان واژه',
    writingSummary: 'نتیجهٔ نوشتن واژه',
    writingCharOk: 'درست نوشته شد',
    writingCharMiss: 'با تلاش/خطا',
    writingDoneTitle: 'مرور واژگان امروز تمام شد',
    writingDoneBody: 'زمان‌بندی هر جنبه به‌روز شد — ضعف‌ها با فاصله برمی‌گردند.',
    doneSkippedNote: (n: number) =>
      `${new Intl.NumberFormat('fa-IR').format(n)} کارت بی‌پاسخ رد شد و در مرورِ امروز می‌ماند.`,
    backHome: 'بازگشت به خانه',
    backToReview: 'بازگشت به مرور',
    loadFailed: 'خواندن صف مرور واژگان ناموفق بود — بعداً تلاش کنید.',
    submitFailed: 'ثبت مرور ناموفق بود — دوباره تلاش کنید.',
    unknownWord: 'این واژه در محتوای فعلی پیدا نشد.',
    unknownWordNote: 'رتبه‌ای ثبت نمی‌شود — کارتِ بی‌محتوا از زمان‌بندی خارج نمی‌شود و فقط می‌توانی ردش کنی.',
    audioMissing: 'فایل مستقل این واژه موجود نیست.',
    revealHint: 'اول از حافظه بگو، بعد نشان بده',
    romajiSection: 'روماجی',
    pronunciationSection: 'راهنمای تلفظ',
    readingSection: 'خوانش',
    examplesSection: 'مثال‌های آموزش‌داده‌شده',
    noteSection: 'نکتهٔ کاربردی',
    /* CARD-BACK STRUCTURE (owner mission §3, 2026-12-14) — the aggregated
     * detail sections. Each renders ONLY when its data exists (honest-absent —
     * never fabricated); the labels exist so future chapters' cards render
     * correctly without touching the shared renderer. */
    posSection: 'نوع کلمه',
    collocationsSection: 'ترکیب‌های رایج',
    kanjiPartsSection: 'اجزای کانجی',
    similarWordsSection: 'تفاوت با واژه‌های مشابه',
    kanjiSection: 'کانجی‌های واژه',
    kanjiTaught: 'یاد گرفته‌ای',
    kanjiUntaught: 'هنوز درس نداده‌ای',
    clozeTranslation: 'ترجمهٔ جمله',
    writingDataMissing: 'دادهٔ نوشتار این نویسه هنوز ساخته نشده — این حرف قابل تمرین نیست.',
    /* WRITING-UX (2026-12-09) — the honest write face, the full back, the
     * kanji-display choice */
    furiganaToggleAria: 'نمایش یا پنهان‌کردن خوانش کانجی‌های این واژه',
    furiganaHiddenHint: 'خوانش کانجی را یاد گرفته‌ای — برای دیدنش روی واژه بزن',
    kanjiDisplayToggle: 'کانجی در کارت‌های تشخیص و گفتاری',
    kanjiDisplayHint:
      'خاموشش کنی، همین کارت‌ها شکل کانایی امن واژه را نشان می‌دهند؛ کانجیِ ناآموخته هیچ‌وقت نمایش داده نمی‌شود.',
    kanjiDisplayToggleOff: 'نمایش کانجی خاموش است',
    speakingToggleOn: 'جنبهٔ گفتاری فعال است',
    /* REVIEW-UNIFY (2026-12-08) — the contextual rotation + the speaking facet */
    situationalPrompt: 'این موقعیت را بخوان و واژهٔ مناسب را به یاد بیاور.',
    situationalAnswer: 'جملهٔ آموزش‌داده‌شدهٔ همین موقعیت',
    speakingToggleOff: 'جنبهٔ گفتاری غیرفعال است',
  },
  /* GRAMMAR-SRS (GRAMMAR-REVIEW 2026-12-16) — the three-face grammar runner
   * (one grammar, one FSRS card, faces recall / translation / fill-blank). */
  grammarReview: {
    title: 'مرور گرامر',
    leadShort:
      'هر کارت گرامر با یکی از سه وجه (یادآوری الگو، ترجمهٔ جمله، جای خالی) سنجیده می‌شود؛ مرجع کامل همان پشت کارت است.',
    skippedNote: 'این کارت را رد کردی؛ پیش از پایان این مرور دوباره نمایش داده می‌شود.',
    kindGrammar: 'گرامر',
    counter: (index: number, total: number) =>
      `کارت ${new Intl.NumberFormat('fa-IR').format(index + 1)} از ${new Intl.NumberFormat('fa-IR').format(total)}`,
    faceLabel: 'وجه این نوبت',
    revealHint: 'اول از حافظه بگو، بعد نشان بده',
    /* the three faces' prompts (the front's ONLY guidance) */
    recallPrompt: 'کارکرد و موقعیت کاربرد الگو را بخوان و خودِ الگوی ژاپنی را از حافظه بیاور.',
    translationPrompt: 'جملهٔ فارسی را با همین الگوی گرامری به ژاپنی (مودبانه) بساز.',
    fillBlankPrompt: 'جملهٔ ژاپنی را بخوان و عنصر کلیدی حذف‌شده (جای خالی) را از حافظه بیاور.',
    /* the back's sections — the fixed teaching reference */
    answerSection: 'پاسخ',
    patternSection: 'الگو',
    conceptSection: 'مفهوم',
    usageSection: 'کاربرد',
    structureSection: 'ساختار الگو',
    keyElementsSection: 'عناصر کلیدی',
    examplesSection: 'مثال‌ها',
    alternativeAnswers: 'پاسخ‌های معتبر دیگر',
    filledSentence: 'جملهٔ کامل',
    deletedElement: 'عنصر حذف‌شده',
    unknownGrammar: 'این الگوی گرامری در محتوای فعلی پیدا نشد.',
    unknownGrammarNote: 'رتبه‌ای ثبت نمی‌شود — کارتِ بی‌محتوا از زمان‌بندی خارج نمی‌شود و فقط می‌توانی ردش کنی.',
    loadFailed: 'خواندن صف مرور گرامر ناموفق بود — بعداً تلاش کنید.',
    submitFailed: 'ثبت مرور ناموفق بود — دوباره تلاش کنید.',
  },
  /* IDIOM-REVIEW (2026-12-19) — the two-facet idiom review runner (/review/idiom
   * — one idiom, one card, two facets). */
  idiomReview: {
    title: 'مرور اصطلاحات',
    leadShort:
      'هر اصطلاح یک کارت است با دو وجه (شناخت معنی از عبارت ژاپنی و بازیابی عبارت از مفهوم)؛ مرجع کامل همان پشت کارت است.',
    skippedNote: 'این کارت را رد کردی؛ پیش از پایان این مرور، با همان وجه دوباره نمایش داده می‌شود.',
    kindIdiom: 'اصطلاح',
    /** the three idiom families — ONE engine, distinct teaching categories. */
    categoryFa: {
      kanyoku: 'اصطلاح (慣用句)',
      kotowaza: 'ضرب‌المثل (ことわざ)',
      yojijukugo: 'ترکیب چهارکانجی (四字熟語)',
    } as Record<'kanyoku' | 'kotowaza' | 'yojijukugo', string>,
    faceLabel: 'وجه این نوبت',
    revealHint: 'اول از حافظه بگو، بعد نشان بده',
    jaMeaningPrompt: 'این اصطلاح در زبان ژاپنی چه مفهومی دارد؟',
    meaningJaPrompt: 'کدام اصطلاح ژاپنی این مفهوم را بیان می‌کند؟',
    answerSection: 'پاسخ',
    meaningSection: 'معنی اصطلاحی',
    literalSection: 'معنی تحت‌اللفظی',
    equivalentSection: 'معادل فارسی',
    explanationSection: 'توضیح',
    usageSection: 'موقعیت کاربرد',
    registerSection: 'سطح زبان',
    nuanceSection: 'ظرافت معنایی',
    grammarSection: 'الگوی کاربرد',
    examplesSection: 'مثال‌ها',
    mistakesSection: 'اشتباه‌های رایج',
    readingLabel: 'خوانش',
    alternativesLabel: 'پاسخ‌های معتبر دیگر',
    unknownIdiom: 'این اصطلاح در محتوای فعلی پیدا نشد.',
    unknownIdiomNote: 'رتبه‌ای ثبت نمی‌شود — کارتِ بی‌محتوا از زمان‌بندی خارج نمی‌شود و فقط می‌توانی ردش کنی.',
    loadFailed: 'خواندن صف مرور اصطلاحات ناموفق بود — بعداً تلاش کنید.',
    submitFailed: 'ثبت مرور ناموفق بود — دوباره تلاش کنید.',
  },
  /* KANJI-REVIEW (2026-12-18) — the three-facet kanji review runner
   * (/review/kanji — one kanji, one card, three facets). */
  kanjiReview: {
    title: 'مرور کانجی',
    leadShort:
      'هر کانجی یک کارت است با سه وجه (شناخت مفهوم، خواندن در واژگان، نوشتن از حافظه)؛ مرجع کامل همان پشت کارت است.',
    skippedNote: 'این کارت را رد کردی؛ پیش از پایان این مرور، با همان وجه دوباره نمایش داده می‌شود.',
    facetLabel: 'وجه این نوبت',
    revealHint: 'اول از حافظه بگو، بعد نشان بده',
    /* the three facets' prompts (the front's ONLY guidance — scheduler's
       task line is the same text; this is the display mirror) */
    meaningPrompt: 'این کانجی چه مفهومی دارد؟ مفهوم اصلی آن را از حافظه بیاور.',
    readingPrompt: 'خوانش هر واژه را از حافظه بیاور — خوانش‌ها و فوریگانا را نمی‌بینی.',
    writingPrompt: 'کانجی مشترک این واژه‌ها را از حافظه در کادر بنویس.',
    readingWordsLabel: 'واژه‌هایی که این کانجی درشان نشسته:',
    readingUntaughtBadge: 'کانجی‌های کم‌رنگ هنوز آموزش داده نشده‌اند — تمرکز روی کانجی پررنگ.',
    writingCluesLabel: 'سرنخ‌ها',
    /* the back's sections — the fixed teaching reference (§۳) */
    readingAnswerLabel: 'خوانش واژه‌ها',
    writingAnswerLabel: 'کانجی درست',
    strokesUnit: 'ضربه',
    conceptLabel: 'مفهوم و کاربرد',
    componentsLabel: 'اجزای شکل',
    moreDetails: 'جزئیات بیشتر',
    strokeGuideLabel: 'راهنمای ترتیب ضربه‌ها',
    strokeGuideMissing: 'راهنمای نوشتن این نویسه هنوز بارگذاری نشده است.',
    unknownKanji: 'این کانجی در محتوای فعلی پیدا نشد.',
    unknownKanjiNote: 'رتبه‌ای ثبت نمی‌شود — کارتِ بی‌محتوا از زمان‌بندی خارج نمی‌شود و فقط می‌توانی ردش کنی.',
    loadFailed: 'خواندن صف مرور کانجی ناموفق بود — بعداً تلاش کنید.',
    submitFailed: 'ثبت مرور ناموفق بود — دوباره تلاش کنید.',
  },
  /* KANA-SRS (2026-12-05) — the per-dimension kana review runner (/review/kana). */
  kanaReview: {
    title: 'مرور کانا',
    lead: 'هر نویسه یک کارت است با چند جنبه — هر نوبت یکی را تمرین می‌کند؛ بقیهٔ اطلاعات همان پشت کارت است.',
    /* KANA-REVIEW-V3 §5: the compact header line (no-scroll layout).
     * V8 (owner report #3): the old «هر نوبت یکی از جنبه‌های نویسه...» was
     * jargon — plain Persian + the hand gestures, one readable sentence. */
    leadShort: 'هر کارت یک مهارت می‌سنجد؛ بقیهٔ جزئیات همان پشت کارت است.',
    gestureHint: 'برای دیدن پاسخ روی کارت بزن · با کشیدن کارت به چپ یا راست بین کارت‌ها حرکت کن',
    /* V8: the no-answer skip note — professional tone.
     * SKIP RE-QUEUE (owner mission §5, 2026-12-14): the skipped card returns
     * at the END of the same session — never graded, never forgotten. */
    skippedNote: 'این کارت را رد کردی؛ پیش از پایان این مرور دوباره نمایش داده می‌شود.',
    skippedNoteShort: 'رد شد — پیش از پایان مرور دوباره می‌آید',
    dueCount: (n: number) => `${new Intl.NumberFormat('fa-IR').format(n)} مرور سرِ قرار`,
    dimensionLabel: 'جنبهٔ این نوبت',
    focusBadge: 'نقطهٔ ضعف — تمرکز',
    revealHint: 'اول از حافظه بگو، بعد نشان بده',
    again: 'دوباره',
    hard: 'سخت',
    good: 'خوب',
    easy: 'آسان',
    againHint: 'پاسخ را به یاد نیاوردم — کارت همین امروز برمی‌گردد.',
    hardHint: 'با تلاش و مکث به یاد آوردم؛ لازم است زودتر دوباره مرور شود.',
    goodHint: 'درست و بدون مکث یادآوری کردم؛ برنامهٔ مرور عادی ادامه می‌یابد.',
    easyHint: 'بی‌درنگ و آسان یادآوری کردم؛ فاصلهٔ مرور بلندتر می‌شود.',
    hintA11y: 'توضیح کوتاه این گزینه',
    skip: 'رد کردن',
    skipHint: 'رد کردن هیچ پاسخی ثبت نمی‌کند و وضعیت یادگیری را تغییر نمی‌دهد.',
    swipeSkipHint: 'برای رد کردن، کارت را به راست بکشید؛ هیچ پاسخی ثبت نمی‌شود.',
    audioMissing: 'فایل مستقل این مورا موجود نیست.',
    recordUnsupported: 'ضبط صدا در این مرورگر در دسترس نیست — بدون ضبط هم می‌توانی رتبه بدهی.',
    pronunciationSection: 'راهنمای تلفظ',
    counterpartSection: 'نویسهٔ معادل',
    /* V10 §A: preview-mode strings — the card reads «پیش‌نمایش» not a session
     * counter, and the done panel says preview ended (nothing was recorded). */
    previewMode: 'پیش‌نمایش — بدون ثبت مرور',
    previewDoneTitle: 'پیش‌نمایش تمام شد',
    previewDoneBody: 'هیچ مروری ثبت نشد؛ زمان‌بندی و تاریخچه‌ات دست‌نخورده ماند.',
    doneTitle: 'مرور کانای امروز تمام شد',
    doneBody: 'زمان‌بندی هر جنبه به‌روز شد — ضعف‌ها با فاصله برمی‌گردند.',
    /* V8: what remains un-answered (skipped) from today's pinned session —
     * shown on the done panel so the count in the nav makes sense. */
    doneSkippedNote: (n: number) =>
      `${new Intl.NumberFormat('fa-IR').format(n)} کارت بی‌پاسخ رد شد و در مرورِ امروز می‌ماند.`,
    backHome: 'بازگشت به خانه',
    backToReview: 'مرور عمومی',
    loadFailed: 'خواندن صف مرور کانا ناموفق بود — بعداً تلاش کنید.',
    submitFailed: 'ثبت مرور ناموفق بود — دوباره تلاش کنید.',
    playSound: 'پخش صدا',
    /* listening front */
    listenPrompt: 'صدا را گوش کن و بگو کدام نویسه است',
    /* writing front */
    writePrompt: 'با ترتیب درست ضربه‌ها بنویس',
    writingDoneFa: 'نویسه تکمیل شد',
    strokeGuide: 'راهنمای ترتیب ضربه‌ها',
    clearCanvas: 'پاک کردن',
    showStrokes: 'نمایش ترتیب ضربه‌ها',
    /* speaking front */
    speakPrompt: 'بلند تلفظ کن',
    recordStart: 'شروع ضبط',
    recordStop: 'پایان ضبط',
    playRecording: 'پخش ضبطِ من',
    selfRateHint: 'صدای خودت را گوش کن و صادقانه رتبه بده — قضاوت خودکار نمی‌شود.',
    /* card back */
    backTitle: 'پشت کارت',
    dimensionsSection: 'جنبه‌های دیگر همین نویسه',
    exampleSection: 'واژهٔ میزبان',
    confusableSection: 'نویسه‌های شبیه',
    mnemonicSection: 'داستانِ یادسپار',
    strokesSection: (n: number) => `${new Intl.NumberFormat('fa-IR').format(n)} ضربه`,
    /* KANA-REVIEW-V3 — back sections + keyboard hint */
    strokesTitle: 'ترتیب نوشتن',
    keyboardHint: 'کلید فاصله = نمایش پاسخ · ۱ تا ۴ = ارزیابی',
    nextDue: (d: string) => `مرور بعدیِ همین جنبه: ${d}`,
    /* KANA-REVIEW-V4 (owner report 2026-12-06) — the still stroke-order sheet,
     * per-order list items, and the host-word audio affordances. V5: the
     * stroke numbers moved ONTO the glyph — the «ضربهٔ n از m» list was
     * useless filler and is gone (owner 2026-12-06). */
    strokeSheetLabel: (n: number) => `تصویر ترتیب نوشتن — ${new Intl.NumberFormat('fa-IR').format(n)} ضربه`,
    playWord: (w: string) => `پخش صدای واژهٔ ${w}`,
  },
  uiKit: {
    title: 'نمونهٔ رندر دوزبانه — HANASO',
    subtitle: 'برگهٔ مرجع رندر فارسی + ژاپنی + روبی (TASK-M0-09 · AC-2 · جهت هنری: Aizen — DD-084)',
    mixedSection: 'پاراگراف ترکیبی',
    rubySection: 'روبی (FuriganaText)',
    cardSection: 'کارت جمله و دکمهٔ صوت',
    componentsSection: 'کامپوننت‌های رابط (RTL)',
    mixedIntro: 'مقدمهٔ فارسی:',
    mixedMeans: 'یعنی «صبح بخیر» —',
    mixedAfter: 'و ادامهٔ فارسی پس از جزیره — ترتیب قطعه‌ها باید حفظ شود.',
    serifNote: 'نسخهٔ سرِیف (متن بلند):',
    primaryBtn: 'دکمهٔ اصلی',
    secondaryBtn: 'ثانویه',
    ghostBtn: 'شفاف',
    loadingBtn: 'در حال انجام',
    disabledBtn: 'غیرفعال',
    mainActionBtn: 'اکشن اصلی لمسی',
    hoverMe: 'هاور کن',
    tooltipDemo: 'تولتیپ فارسی با عرض محدود',
    modalBtn: 'مودال',
    modalTitle: 'عنوان مودال',
    modalBody: 'توضیح فارسی مودال — پس‌زمینه با توکن scrim و لایهٔ z-modal.',
    sheetBtn: 'پنل کشویی',
    sheetTitle: 'پنل «در مکالمه ببین»',
    sheetBody: 'side=start در RTL از لبهٔ چپ باز می‌شود.',
    menuBtn: 'منو',
    menuLabel: 'گزینه‌ها',
    menuItemReview: 'شروع مرور',
    menuItemDisabled: 'غیرفعال',
    menuSub: 'زیرمنو',
    menuSubItem: 'عمق ۲',
    tabA: 'الف',
    tabB: 'ب',
    tabAContent: 'محتوای زبانهٔ اول.',
    tabBContent: 'محتوای زبانهٔ دوم.',
    accordionQ: 'چرا جزیرهٔ LTR لازم است؟',
    accordionA: 'بدون isolate، ترتیب قطعه‌های ژاپنی در پاراگراف فارسی وارونه می‌شود (spike M0-08).',
    commandPlaceholder: 'جست‌وجو…',
    commandEmpty: 'نتیجه‌ای نبود.',
    commandGroup: 'واژه‌ها',
    commandItem1: 'コーヒー — قهوه',
    commandItem2: 'お願いします — لطفاً',
    footer: 'انتهای برگهٔ مرجع رندر.',
    translation: 'یک قهوه لطفاً.',
    /* امضاهای Aizen — TASK-DSGN-01 (DD-084) */
    aizenSection: 'امضاهای Aizen — نیلیِ ساختاری و شنگرف',
    aizenIntro:
      'عناصر هویتی جهت هنری منتخب (DD-084): مُهر دایره‌ای فهم، نوار فاز A تا D پستی، پیشرفت راه‌راه مورب و کارت نیلی مکالمه.',
    aizenSealLabel: 'مُهر فهم — پایان مرحلهٔ D',
    aizenRulerLabel: 'نوار فاز A تا D (نمونه: مرحلهٔ C فعال)',
    aizenRulerDone: 'A مکالمه',
    aizenRulerDone2: 'B درس',
    aizenRulerNow: 'C تمرین',
    aizenRulerNext: 'D فهم',
    aizenProgressLabel: 'گام ۳ از ۶ — مرحلهٔ B',
    aizenProgressValue: '۵۰٪',
    aizenChipsLabel: 'چیپ‌های قاب‌دار',
    aizenChipOn: 'روبی: تطبیقی',
    aizenChip1: 'فاز A · مکالمه',
    aizenChip2: '۰٫۹× سرعت',
    aizenDarkCardLabel: 'کارت نیلی مکالمه — زبان صحنهٔ تیره',
    aizenDarkWho: 'ミキ · میکی',
    aizenDarkRegister: 'رجیستر: محترمانهٔ پایه',
    aizenDarkTranslation: '«امروز هوا گرم است. لطفاً آب سرد.» — «کافهٔ صبح»، خط ۳',
    ctaBtn: 'شروع مکالمه',
  },

  /* TASK-LEARNING-01 — سفر جزیره‌ای فصل */
  curriculum: {
    learnIndexTitle: 'یادگیری با مکالمه',
    learnIndexLead:
      'هر فصل با یک مکالمه شروع می‌شود؛ از دلش یاد می‌گیری، با خودش تمرین می‌کنی و در پایان فهمِ همان مکالمه محک می‌خورد.',
    chapterBadge: 'فصل',
    startChapter: 'شروع فصل',
    continueLessonCta: 'ادامهٔ درس — جمع‌بندی',
    continueChapter: 'ادامهٔ فصل',
    minutes: 'دقیقه',
    stations: 'ایستگاه',
    canDoTitle: 'در پایان این فصل می‌توانی…',
    sceneTitle: 'صحنه',
    levelLabel: 'سطح',
    /*
     * Issue #94 (Wave 3): honest copy — the chapter soft lock (DD-117/120) means
     * the prerequisite gate REALLY gates entry; the old «بدون آن هم می‌توانی شروع
     * کنی» contradicted it. Rendered ONLY on chapters that declare a prerequisite.
     */
    prerequisitesNote: 'برای باز شدن این فصل، باید ابتدا گیت فهم فصل پیش‌نیاز (فصل کانا) را بگذرانی.',
    /* island journey */
    journeyTitle: 'مسیر جزیره‌ای فصل',
    journeyLead: 'هر ایستگاه یک لنگرگاه است؛ مسیر اصلی را دنبال کن، شاخه‌های اختیاری برای کنجکاوها.',
    stationLocked: 'قفل',
    stationAvailable: 'آماده',
    stationInProgress: 'در جریان',
    stationCompleted: 'انجام‌شده',
    stationNeedsRetry: 'عبور نرم',
    stationOptional: 'اختیاری',
    journeyStart: 'شروع مسیر',
    journeyFinish: 'دروازهٔ فهم',
    coreProgress: 'پیشرفت مسیر اصلی',
    understoodBadge: 'این مکالمه را فهمیدی',
    goToGate: 'آزمون فهم مکالمه',
    nextUp: 'ایستگاه بعدی',
    /*
     * TASK-HANASO-16 — the progressive learning journey (Chapter → Section →
     * Rows → Lessons): one active section panel, prev/next section buttons,
     * progress-extracted active chapter, understood-chapter archive and the
     * late teaser. NO total counts anywhere (owner's progressive-reveal rule).
     */
    journeyHomeTitle: 'مسیر یادگیری تو',
    journeyHomeLead: 'قدم‌به‌قدم جلو می‌روی؛ هر بخش را تمام می‌کنی، بخش بعدی باز می‌شود.',
    sectionBadge: 'بخش',
    sectionGoalLabel: 'هدف این بخش',
    sectionStatusCompleted: 'این بخش را تمام کردی',
    sectionStatusInProgress: 'در حال گذراندن',
    sectionStatusLocked: 'هنوز باز نشده',
    sectionRowsDone: (done: number) => `${new Intl.NumberFormat('fa-IR').format(done)} ایستگاه این بخش انجام شد`,
    rowStart: 'شروع',
    rowContinue: 'ادامه',
    rowReview: 'مرور',
    rowLocked: 'قفل',
    rowOptional: 'اختیاری',
    /* TASK-HANASO-28 — journey focus + section switcher labels */
    rowCurrentChip: 'ایستگاه فعلی',
    /* JOURNEY-FIX 2026-11-23 §۲ — the completed-row state chip (station-state clarity). */
    rowDoneChip: 'انجام شد',
    rowMilestoneChip: 'ایستگاه واقعی',
    rowMinutesShort: (m: number) => `${new Intl.NumberFormat('fa-IR').format(m)}′`,
    sectionSwitcherLabel: 'انتخاب بخش فصل',
    sectionActiveChip: 'فعلی',
    rowMinutes: (m: number) => `~${new Intl.NumberFormat('fa-IR').format(m)} دقیقه`,
    sectionPrev: 'بخش قبلی',
    sectionNext: 'بخش بعدی',
    sectionFirstHint: 'این اولین بخش است',
    sectionLastHint: 'این آخرین بخش همین فصل است',
    sectionNextLockedHint: 'ایستگاه‌های این بخش هنوز قفل‌اند',
    startLearning: 'شروع یادگیری',
    continueLearning: 'ادامهٔ یادگیری',
    reviewChapterCta: 'مرور این فصل',
    chapterIntroLink: 'معرفی فصل',
    chapterProgressLabel: 'پیشرفت مسیر اصلی فصل',
    coreDoneCount: (done: number) => `${new Intl.NumberFormat('fa-IR').format(done)} ایستگاه مسیر اصلی انجام شد`,
    gateReadyCta: 'آمادهٔ دروازهٔ فهم',
    boardCaptionLabel: 'خواندن واقعی',
    /* Part-2 و — the name-katakana builder */
    nameTitle: 'نامِ خودت به کاتاکانا',
    nameInputFa: 'نامت را بنویس (فارسی یا فینگلیش/انگلیسی)',
    nameInputPh: 'مثلاً مریم یا Maryam',
    nameSuggest: 'پیشنهاد کاتاکانا',
    nameSuggestNote: 'پیشنهاد سیستم — می‌توانی هر مورا را اصلاح کنی؛ نام‌ها یک املای درست ندارند.',
    nameBuildHint: 'کارت‌ها را به‌ترتیب بچین تا نامت ساخته شود',
    nameCheck: 'بسنج',
    nameReset: 'از نو',
    nameCorrect: 'همین شد! نامت به کاتاکانا:',
    nameHintCount: (n: number) => `موراها را بشمار — نام تو ${new Intl.NumberFormat('fa-IR').format(n)} ضرب دارد.`,
    nameHintFirst: (n: number) =>
      `کارت اولِ ناهماهنگ، ضربِ ${new Intl.NumberFormat('fa-IR').format(n)} است — از آن‌جا ادامه بده.`,
    nameReveal: 'پیشنهادِ سیستم این بود — اما نوشتِ دیگری هم درست است؛ کاتاکانای نام‌ها یکتا نیست.',
    nameEdit: 'اصلاح پیشنهاد',
    nameDone: 'نامِ کاتاکانای تو ساخته شد — ادامهٔ درس',
    nameContinueCta: 'ادامهٔ درس',
    nameExtras: 'کارت‌های اضافهٔ تله',
    boardGlossHint: 'معنی هر آیتم زیرش نوشته شده — منوی دوزبانهٔ واقعی',
    boardDecodeHint: 'این‌ها را با آموخته‌های خودت بخوان — روی کارت معنی‌ای نیست',
    /* LESSON-UX P2 #200 — the reading-sheet interaction copy: the decode-
     * then-verify loop (tap the word → reading + meaning + its own audio). */
    boardDecodeVerifyHint: 'اول هر واژه را خودت بخوان؛ بعد روی خودِ واژه بزن تا خواندن، معنی و صدایش را ببینی',
    boardGlossAudioHint:
      'خواندن و معنی هر واژه زیرش هست — برای شنیدن صدایش دکمهٔ پخش را بزن؛ روی خودِ واژه هم می‌توانی بزنی تا خوانش فارسی‌اش را ببینی',
    boardWordReveal: 'دیدن خواندن و معنا',
    boardWordRevealed: 'خواندن و معنا',
    boardSideAudioLabel: (side: string) => `پخش صدای ${side}`,
    boardLeadAudioLabel: (lead: string) => `پخش صدای ${lead}`,
    /* LESSON-UX P2 #200 — the closing word wall. */
    wallChipLabel: 'واژه‌های خودت',
    wallWordAudioLabel: (word: string) => `پخش صدای واژهٔ ${word}`,
    gateOpenCta: 'دروازهٔ فهم مکالمه',
    chapterGateCta: 'دروازهٔ فصل — گیت فهم کانا',
    archiveTitle: 'فصل‌های گذرانده‌شده',
    archiveSummary: 'برای مرور، هر وقت خواستی برگرد.',
    archiveEmptyHint: 'هنوز فصلی را کامل نفهمیده‌ای — آرشیو همین‌جا پر می‌شود.',
    /* ---- owner order 2026-11-21 — the published-chapter catalog («مسیر دوره»):
     * every PUBLISHED chapter is listed with an honest per-chapter state; a
     * locked chapter shows its prerequisite as the reason (never bypassed). */
    chapterCatalogTitle: 'مسیر دوره',
    chapterCatalogHint: 'هر فصل با پیش‌نیاز خودش اینجا دیده می‌شود — قفل‌ها با گذراندن فصلِ قبل باز می‌شوند.',
    chapterCatalogActiveChip: 'همین فصل — در حال یادگیری',
    chapterCatalogUnderstoodChip: 'فهمیده‌شده',
    chapterCatalogReadyChip: 'آمادهٔ شروع',
    chapterCatalogInProgressChip: 'شروع‌شده',
    chapterCatalogLockedChip: 'قفل',
    chapterCatalogLockedReason: (prerequisiteTitleFa: string) =>
      `برای بازشدن این فصل، «${prerequisiteTitleFa}» را کامل کن.`,
    chapterCatalogOpenLabel: 'ورود به فصل',
    /* ---- owner order 2026-11-21 — the inline anchor dialogue section ---- */
    dialogueSectionTitle: 'مکالمهٔ فصل',
    dialogueInlineNote: 'همین‌جا در درس گوش کن و ببین — بعد به بخش بعدی همین درس ادامه می‌دهی.',
    /* POST-RELEASE CP16 — the scene-intro fold: the lesson-start
     * conversation explanation renders a SHORT summary first; the full
     * text is one tap away, never deleted. */
    sceneShowMore: 'نمایش بیشتر',
    sceneShowLess: 'نمایش کمتر',
    /* ---- owner order 2026-11-22 «نمایش بخش منتخب مکالمه» — the focused-line
     * teaching view (ENGINE-REFORM §۳): only the lesson's own dialogue lines
     * render, never the whole conversation. ---- */
    dialogueFocusSectionTitle: 'خط‌های آموزشی همین درس',
    dialogueFocusSectionNote:
      'فقط همان خط‌هایی از مکالمه که این درس با آن‌ها آموزش می‌دهد — بقیهٔ گفتگو در جای خودش (درس آغازین) می‌ماند.',
    /* B1-REBUILD 2026-11-26 §۱ (batch-1 QC): «نوبت» → «خط» — the JOURNEY-FIX
     * §۵ one-name rule («خط» is the dialogue player's own term); the number is
     * the line's REAL position in the conversation (the resolver's new
     * lineNo), never a within-block index that contradicts every «خط N»
     * reference in the surrounding teaching copy. */
    dialogueFocusLine: 'خط',
    dialogueFocusTeaches: 'آنچه این خط به تو می‌آموزد',
    chapterUnderstoodBadge: 'فهمیده‌شده',
    teaserTitle: 'بعد از این فصل…',
    teaserHint: 'با تمام‌کردن این فصل، فصل بعدی برایت باز می‌شود.',
    reviewModeBadge: 'حالت مرور',
    /* TASK-LEARNING-06 — kana cards + two-level map + chapter prereq */
    kanaCardMissing: (glyph: string) => `کارت کانا «${glyph}» در رجیستری پیدا نشد — محتوای ایستگاه ناقص است.`,
    kanaRomajiHidden: 'روماجی در این مرحله نمایش داده نمی‌شود — از صدای کانا در تمرین بعدی حدس بزن.',
    kanaMnemonicDraft: 'پیش‌نویس — در بازبینی انسانی',
    /* TASK-LEARNING-08 WP-2 (KanaCard v2 — owner feedback A+C): the card TEACHES */
    kanaSoundLabel: (glyph: string) => `پخش صدای ${glyph}`,
    kanaSoundReplay: 'پخش مجدد',
    kanaHostWordPrefix: 'واژهٔ قابل‌خواندن',
    kanaPairCompareTitle: 'جفت اشتباه‌پذیر — با هم ببین',
    kanaPairOther: 'جفتش',
    kanaWritingTitle: (glyph: string) => `نوشتن ${glyph} — ترتیب ضربه‌ها را ببین و خودت بنویس`,
    kanaWritingHide: 'بستن تمرین نوشتن',
    kanaWritingShow: 'نمایش تمرین نوشتن',
    kanaWritingCollapsedNote: 'تمرین نوشتن همین‌جاست — هر وقت خواستی بازش کن.',
    kanaAudioPending: 'صدای این نویسه هنوز تولید نشده؛ به‌محض آماده‌شدن همین‌جا اضافه می‌شود.',
    kanaConfusablePre: 'جفت اشتباه‌پذیر: ',
    /* TASK-LEARNING-08 v4 (owner final correction) — KanaCard v4: ONE unified
       environment, auto-flowing timeline, NO stage CTAs (بند ۱ و ۱۰ مالک) */
    kanaStageIntroTitle: 'آموزش نوشتن این نویسه',
    kanaStageIntroHint: 'شماره، نقطهٔ شروع و جهت هر ضربه را همان‌جا در دفتر می‌بینی — نویسه خودش را می‌نویسد.',
    /* TASK-LEARNING-08 Addendum-2 §4: the ONE interactive stop — after the calm
       introduction, the user confirms readiness; everything after is automatic. */
    kanaStageReadyTitle: 'آماده‌ای؟',
    kanaStageReadyChip: 'تأیید آمادگی',
    kanaStageChipReady: 'آماده',
    kanaStageReadyHint: 'نویسه را نگاه کن، صدایش را بشنو و توضیحش را بخوان — وقتی آماده بودی شروع کن.',
    /* TASK-HANASO-CTA-01 (owner 2026-11-08): the CTA leaves the slot under the
       canvas and becomes the natural LAST step of the introduction — a small
       tidy footer after all the related examples. Arrow = lucide icon (no emoji). */
    kanaStageReadyCta: 'شروع تمرین نوشتن',
    kanaIntroFooterLead: 'معرفی این کاراکتر تمام شد! حالا نوبت توست.',
    kanaIntroExamplesTitle: 'نمونه‌های کاربردی',
    kanaIntroExamplesFold: 'نمونه‌های کاربردی این نویسه',
    kanaStageDemoTitle: 'نحوهٔ نوشتن را ببین',
    kanaStageDemoReplay: 'نمایش دوباره',
    kanaStageDemoDone: 'نمایش تمام شد — با هم مرورش کنیم',
    kanaStageExplainTitle: 'خوانش و شکل نویسه',
    kanaStageGuidedTitle: 'تمرین با راهنما',
    kanaStageGuidedDone: 'همهٔ ضربه‌ها درست شد — حالا بدون راهنما',
    kanaStageFreeTitle: 'نوشتن از حافظه',
    kanaStageFreeDone: 'تمرین نوشتن کامل شد',
    kanaStageWriteAgain: 'یک بار دیگر بنویس',
    kanaStageHelpBtn: 'راهنما',
    kanaStageBackToGuided: 'با راهنما تمرین می‌کنم',
    kanaStageDoneTitle: (glyph: string) => `نوشتن ${glyph} یاد گرفته شد`,
    kanaStagePracticeAgain: 'تمرین مجدد',
    kanaStageStrokeProgress: 'پیشرفت ضربه‌ها',
    kanaStageAudioOnce: 'هر وقت خواستی دوباره پخش کن.',
    kanaReplayTeaching: 'تکرار آموزش',
    /* TASK-LEARNING-08 Addendum-4 — §3 stable action slot + §5 neutral free panel */
    kanaStageGuidedHint:
      'ضربه‌ها را روی راهنمای نقطه‌چین بکش — بعد از هر ضربهٔ درست، همان ضربه با شکل استانداردش جوهری می‌شود.',
    kanaStageFreeHint: 'حالا از حافظه بنویس — اگر جایی گیر کردی، دکمهٔ «راهنما» همین‌جا بالای صفحه است.',
    kanaStageDoneHint: 'تمرین کامل شد — فرم استاندارد و شمارهٔ ضربه‌ها بالاست؛ مسیر خودش ادامه می‌یابد.',
    kanaStageOrderTitle: 'ترتیب ضربه‌ها',
    kanaStageOrderRest: 'فرم کامل و شمارهٔ هر ضربه بالاست — با «تکرار آموزش» می‌توانی دوباره تماشایش کنی.',
    kanaStageMemoryHint: 'از خودت تصمیم بگیر از کجا و چطور شروع کنی؛ سیستم چیزی را لو نمی‌دهد.',
    kanaStageMemoryHelp: 'راهنما خواستی؟ دکمهٔ «راهنما» را بزن — بعد از چند اشتباه هم خودش کمکت می‌کند.',
    kanaStageChipIntro: 'آموزش',
    kanaStageChipDemo: 'نمایش نوشتن',
    kanaStageChipExplain: 'توضیح',
    kanaStageChipGuided: 'تمرین با راهنما',
    kanaStageChipFree: 'نوشتن از حافظه',
    kanaStageChipDone: 'کامل شد',
    kanaStrokesWord: 'ضربه',
    /* TASK-LEARNING-08 Addendum-3 — §8 Latin complement + §9 audio speed state */
    kanaReadingLatin: (faReading: string, latin: string) => `${faReading} | ${latin}`,
    kanaSpeedNormal: 'عادی',
    kanaSpeedSlow: 'آهسته',
    kanaSpeedLabel: 'سرعت پخش',
    kanaWordAudioLabel: (word: string) => `پخش صدای واژهٔ ${word}`,
    kanaWordAudioPending: 'صدای این واژه هنوز تولید نشده.',
    /* TASK-LEARNING-08 Addendum-4 §7 — example-word audio (example-set blocks) */
    kanaExampleAudioLabel: (word: string) => `پخش صدای مثالِ ${word}`,
    kanaExampleAudioNone: 'صدای این مثال هنوز تولید نشده.',
    /* TASK-LEARNING-08 Addendum-5 §1 — practice-focused view: the intro-only
       cards collapse (never deleted) while the learner is writing. */
    kanaIntroFoldReading: 'اطلاعات معرفی — تلفظ و واژهٔ نمونه',
    kanaIntroFoldSide: 'اطلاعات معرفی — یادسپار و جفت مشابه',
    /* TASK-LEARNING-09 §۶ — the host readable word + the related usage
       examples merge into ONE section (no duplicated word cards). */
    kanaReadableExamplesTitle: 'نمونه‌های قابل‌خواندن',
    kanaReadableExamplesFold: 'نمونه‌های قابل‌خواندن این نویسه',
    /* TASK-LEARNING-09 §۱۵ — the mnemonic story returns to the introduction
       flow; the practice fold groups the whole introduction info column. */
    kanaIntroFoldInfo: 'اطلاعات معرفی — تلفظ، یادسپار و جفت مشابه',
    /* TASK-LEARNING-08 Addendum-5 §3 — audio presence in kana questions */
    exHearQuestionSound: 'شنیدن صدا',
    exHearQuestionSoundAria: 'پخش صدای این سؤال',
    exListenAutoNote: 'صدا به‌صورت خودکار پخش می‌شود — دوباره خواستی، پخش مجدد را بزن.',
    exPromptSoundNote: 'صدای همان خوانشی که در صورت سؤال می‌بینی — شکل درستش را از بین گزینه‌ها پیدا کن.',
    exHearCorrectPron: 'شنیدن تلفظ درست',
    exHearCorrectPronAria: (what: string) => `پخش تلفظ درست (${what})`,
    /* TASK-LEARNING-08 Addendum-5 §6 — example pronunciation guide */
    examplePronGuideTitle: 'چطور تلفظ کنیم؟',
    kanaWritingTipTitle: 'نکات نوشتن',
    unitProgress: 'بخش',
    islandMap: 'جزایر فصل',
    chapterLockedTitle: 'این فصل قفل است',
    /* UX-AUDIT #137 — the station-level prereq notice (gate at ENTRY) */
    stationLockedTitle: 'این درس هنوز باز نشده',
    chapterLockedBody: 'برای ورود به این فصل، ابتدا گیت فهم فصل قبل را بگذران.',
    goPrerequisite: 'رفتن به فصل پیش‌نیاز',
    /* UX-AUDIT #135 (root D) — the data-driven enrollment handoff */
    reviewEnrolledLine: (n: number) =>
      `${new Intl.NumberFormat('fa-IR').format(n)} کارت مرور در صف ثبت شد — مرورشان را از «مرور روزانه» انجام بده.`,
    reviewOpenCta: 'رفتن به مرور',
    /* UX-AUDIT #142 (root B) — the scene block's resolved conversation link */
    conversationLink: 'از مکالمهٔ فصل',
    prevStation: 'ایستگاه قبلی',
    /* feedback ladder F2/F4 (Issue #106) */
    eliminatedOption: 'یک گزینهٔ نادرست حذف شد',
    returnToTeaching: 'بازگشت به آموزش',
    /* block navigation + revisit (Issue #102) */
    prevBlock: 'مرحلهٔ قبل',
    exerciseAlreadyDoneTitle: 'این تمرین را کامل کرده‌ای',
    exerciseAlreadyDoneBody: 'نتیجه‌اش ثبت شده و با رفت‌وآمد بین مراحل از بین نمی‌رود؛ بدون تکرار می‌توانی ادامه بدهی.',
    /* station runner */
    continueBlock: 'ادامه',
    /* TASK-LEARNING-08 WP-5: auto-next after a correct answer (owner feedback D) */
    autoNextHint: 'به سؤال بعد می‌رویم…',
    /* TASK-LEARNING-08 Addendum-2 §1: the accepted ink is replaced by the clean
       standard sample for a short review beat. */
    kanaReviewSampleNote: 'نمونهٔ استاندارد — نتیجهٔ تمیز نوشتنت را ببین.',
    /* TASK-LEARNING-08 WP-5: walk resume notice (owner feedback E) */
    walkResumedTitle: 'از همان‌جا ادامه دادی',
    walkResumedBody: 'موقعیت قبلی‌ات در همین ایستگاه ذخیره شده بود و بازگردانده شد.',
    checkAnswer: 'بررسی پاسخ',
    tryAgain: 'دوباره تلاش کن',
    correct: 'درست!',
    incorrect: 'نادرست',
    /* POST-RELEASE CP17 — the shared block-ask law (ch1's flow, every
     * chapter): the honest wrong-answer copy for the character-scene
     * replies and the discovery/structured-input asks (the block
     * comparator carries no F-ladder copy of its own). */
    askWrongRetry: 'پاسخ درست نبود — انتخاب دیگری را امتحان کن.',
    askWrongExhausted:
      'این‌بار پاسخ درست را پیدا نکردی؛ با «ادامه» از این گام رد شو — در تمرین‌های بعدی دوباره به آن برمی‌گردی.',
    showHint: 'سرنخ',
    /* TASK-HANASO-25 (BUG-023): the hint button's loading label */
    hintLoading: 'سرنخ می‌آید…',
    stationDone: 'ایستگاه کامل شد',
    backToJourney: 'بازگشت به مسیر',
    /* ---- TASK-LEARNING-10 §6 — station completion flow (status = message,
     * ONE main CTA labeled by its real destination; never a second red button)
     * ---- TASK-HANASO-17 §۷: the CTA now goes back to the map section of THIS
     * station («پایان درس و بازگشت به مسیر») and the next lesson is a TEXT
     * line — never auto-opened. The old «رفتن به ایستگاه بعدی» deep-link CTA
     * is gone on purpose (owner §7: «بعد از پایان Lesson نباید بدون اقدام
     * کاربر، درس بعدی باز شود»). */
    stationCompletedMessage: 'این ایستگاه را با موفقیت پشت سر گذشتی!',
    ctaFinishStation: 'پایان درس و بازگشت به مسیر',
    nextStationShown: (title: string) => `درس بعدی: ${title}`,
    ctaContinuePath: 'ادامهٔ مسیر',
    reviewStationAgain: 'مرور دوبارهٔ این ایستگاه',
    /* ---- TASK-HANASO-17 §۶ — Lesson Replay mode (completed lessons always
     * reviewable from the top; no re-completion, no duplicate rewards). */
    replayModeBadge: 'حالت مرور',
    replayEndedMessage: 'مرور این درس تمام شد — هر وقت خواستی دوباره از همین‌جا.',
    replayEndedNote: 'این مرور دوباره چیزی را تغییر نداد؛ ثبت اولیهٔ تکمیل همین درس سرجایش است.',
    replayAgain: 'یک بار دیگر از اول',
    /* ---- TASK-HANASO-17 §۸ — neutral restart notice (behavioral-UX §۴:
     * no absence-shaming, no red numbers). */
    walkRestartedTitle: 'از ابتدای درس شروع می‌کنیم',
    walkRestartedBody:
      'چند روزی به این درس نرسیدی؛ برای اینکه هیچ ناآشنایی جا نماند، از همان اول با هم جلو می‌رویم — پیشرفت‌ها و تاریخچه‌ات دست‌نخورده‌اند.',
    /* ---- TASK-LEARNING-13 (A-3) — honest completion-failure notice + retry
     * (a failed/aborted complete POST was previously silent) */
    completionFailedTitle: 'ثبت پایان ایستگاه ناموفق بود',
    completionFailedBody:
      'پیشرفت تو از دست نرفته — فقط ثبتِ پایانی روی سرور انجام نشد. اتصال اینترنت را بررسی کن و دوباره تلاش کن.',
    completionRetry: 'تلاش دوباره برای ثبت',
    /* ---- TASK-HANASO-20 (BUG-004) — the 409 now explains itself: the server
     * says WHICH prerequisites are missing; the runner links straight to the
     * first unmet lesson instead of a dead retry loop. */
    completionPrereqTitle: 'این درس هنوز قابل ثبت نیست',
    completionPrereqBody: 'برای ثبت این درس، ابتدا باید درس‌های پیش‌نیازش کامل شوند — ترتیب یادگیری حفظ می‌شود.',
    completionPrereqGo: 'رفتن به درس پیش‌نیاز',
    /* ---- TASK-HANASO-21 — the criterion 409 panel: the final exercise score
     * was honestly below the bar. The recovery is a redo of ONLY the final
     * exercise block (the earned walk is kept — never a full re-walk, never a
     * same-score retry loop). */
    completionCriterionTitle: 'نمرهٔ تمرین پایانی برای ثبت پایان کافی نبود',
    completionCriterionBody:
      'همهٔ پیشرفت این درس محفوظ است — فقط نمرهٔ تمرین پایانی به حد نصاب نرسید. با یک‌بار انجام دوبارهٔ همان تمرین پایانی می‌توانی نمره را بالا ببری و درس را ثبت کنی؛ لازم نیست کل درس را از اول بگذرانی.',
    completionCriterionRedo: 'انجام دوبارهٔ تمرین پایانی',
    /* ---- TASK-HANASO-21 — the AIZEN completion seal's accessible name (the
     * seal is art; screen readers get the FACT it stamps). */
    sealLabel: 'مهر ایچن — این درس کامل شد',
    /* TASK-HANASO-20 (BUG-008) — the rule-card listening column label. */
    listenColumnLabel: 'شنیدن',
    /* ---- TASK-LEARNING-10 §5 — honest short note when the sound is unavailable */
    audioUnavailableShort: 'صوت در دسترس نیست',
    playLine: 'پخش صدای این خط',
    /* LEARNER-QA L3-0017: the honest note beside a line control with no real asset. */
    audioNotReady: 'فایل صوتی این مکالمه هنوز آماده نشده است — می‌توانی بدون صدا ادامه دهی.',
    inDialogue: 'در مکالمه ببین',
    wordExample: 'مثال',
    wordCardNote: 'نکته',
    /* AUDIO-UNIT 2026-11-23 §۱ — the honest absence label when a word card has
     * no committed standalone audio yet (never a line-audio substitute). */
    wordAudioPending: 'تلفظ مستقل این واژه هنوز تولید نشده',
    idiomCardMissing: (id: string) => `اصطلاح با شناسهٔ ${id} در محتوای فعلی پیدا نشد.`,
    /* AUDIO-UNIT/KANJI §۲ — the kanji card's anchor-word audio control + note label. */
    wordAudioPlay: 'پخش تلفظ واژه',
    kanjiCardNote: 'آموزش کانجی',
    kanjiCardMissing: (kanjiId: string) => `کانجی «${kanjiId}» در مرجع N5 پیدا نشد — محتوای ایستگاه ناقص است.`,
    /* SMART-RUBY 2026-11-23 §۲ — the learner-aware furigana law (SmartJaText):
     * the tap-to-inspect popover on any kanji (readings, meaning, strokes,
     * the learner's own taught state — never a guess). */
    smartRubyTapHint: (literal: string) => `جزئیات کانجی ${literal} — خوانش، معنی و وضعیت آموزشت`,
    smartRubyReadingsTitle: 'خوانش‌هایی که دیده‌ای',
    smartRubyOnTitle: 'خوانش‌های چینی (on)',
    smartRubyKunTitle: 'خوانش‌های ژاپنی (kun)',
    smartRubyMeaningTitle: 'معنی',
    smartRubyStrokes: (n: number) => `${new Intl.NumberFormat('fa-IR').format(n)} ضربه`,
    smartRubyStatusTaught: (station: string) => `آموزش دیده‌ای — در «${station}»`,
    smartRubyStatusUntaught: 'هنوز آموزش داده نشده — تا یادش بگیری، خوانشش بالای کانجی می‌ماند.',
    smartRubyNotInReference: 'در مرجع N5 ثبت نشده — فقط داخل واژه‌های همین مسیر دیده می‌شود.',
    smartRubyClose: 'بستن',
    /* ENGINE-NEXTGEN W-D — the dual-pronunciation guide label (WordPronunciation). */
    wordTranslitLabel: 'آوانویسی',
    gradingUnavailable: 'ارتباط با سرور برقرار نشد — نمره‌گذاری فعلاً در دسترس نیست؛ بعداً دوباره تلاش کن.',
    gradingUnavailableTitle: 'نمره‌گذاری در دسترس نیست',
    /* OFFLINE-FIRST CP-1: the connection-specific copy — the offline lesson
     * honestly names the cause (no network) and the recovery (send again
     * once online). Never a fake verdict. */
    gradingOfflineNote:
      'بررسی پاسخ به اینترنت نیاز دارد — پاسخت همین‌جا می‌ماند؛ پس از اتصال با «تلاش دوبارهٔ ارسال» ثبت می‌شود.',
    /* CP-3: the provisional verdict badge — the offline pack's own key graded
     * this answer locally with the SAME law the server runs; the queued event
     * re-registers it authoritatively on the next connection. */
    gradingOfflineProvisional: 'ثبت موقت — با اتصال، نهایی می‌شود',
    /* PART1-FIX-1: the unregistered-attempt re-send — the SAME answer goes back
     * at the SAME attempt number (the ladder is not consumed by an outage). */
    gradingRetrySend: 'تلاش دوبارهٔ ارسال',
    progressUnavailable: 'خواندن پیشرفت ناموفق بود — اتصال را بررسی کن و صفحه را تازه‌سازی کن.',
    predictionDefaultReveal: 'پاسخ ثبت شد — به پخش مکالمه گوش کن و حدست را بسنج!',
    listeningTaskTitle: 'گوشِ فعال',
    listeningTaskBody: 'پخش هر خط را که تمام شد، به پرسش‌های بعدی همین ایستگاه پاسخ بده — متن‌ها نمایش داده نمی‌شوند.',
    replayDialogue: 'شنیدن دوبارهٔ مکالمه',
    dialogueGoToListen:
      'مکالمهٔ کامل با پلیر چندصدایی در صفحهٔ مکالمه پخش می‌شود — بعد به همین ایستگاه برگرد و ادامه بده.',
    masteryStationNote: 'آزمون فهم (دروازهٔ D) در صفحهٔ جدا اجرا می‌شود.',
    prevQuestion: 'قبلی',
    examplesTitle: 'مثال‌ها',
    /* ---- TASK-LEARNING-14 (slide-by-slide rule teaching) ---- */
    rulePrereqFirstLook: 'اولین نگاه',
    ruleContrastPlayBoth: 'پخش هر دو پشت‌سرهم',
    ruleContrastPlaying: 'در حال پخش…',
    ruleBeatsLabel: 'ضربه',
    ruleStepNoticeLabel: 'نگاه کن',
    ruleStepExplainLabel: 'توضیح',
    ruleAskGuessedCorrect: 'حدست درست بود!',
    ruleAskGuessedWrong: 'حدست الان مهم نبود — این را ببین:',
    /* writing practice (TASK-LEARNING-07 / DD-105/DD-111) */
    writingBlockTitle: 'نوشتن با دست',
    writingPickChar: 'نویسهٔ تمرین:',
    writingPairFocusTitle: 'جفت‌های شبیه — دقیق نگاه کن',
    writingPairNote: 'این دو نویسه فقط در جزئیات فرق دارند؛ هر دو را چند بار بکش و تفاوت را حس کن.',
    /* vertical trail map (TASK-LEARNING-07 · #107) */
    trailLegendTitle: 'راهنمای نشانه‌های مسیر',
    trailLegendCompleted: 'انجام‌شده',
    trailLegendCurrent: 'نقطهٔ ادامه',
    trailLegendAvailable: 'آماده',
    trailLegendLocked: 'قفل',
    trailLegendOptional: 'اختیاری',
    trailBackToFocus: 'بازگشت به نقطهٔ ادامه',
    trailScrolledNotice: 'مسیر روی نقطهٔ ادامهٔ تو تنظیم شد',
    yourTurn: 'نوبت تو',
    typeYourName: 'نامت را بنویس',
    /* B1-REBUILD 2026-11-26 §۲ (batch-1 QC — the #143 class completed): the
     * UNPLACED name tile is learner-facing too — it renders this Persian
     * label, never the internal ___NAME___ convention (the built slot already
     * renders the typed-name input; the source tile was the last leak). */
    nameChipLabel: '[نامت]',
    /* mastery gate — TASK-HANASO-25: counts now match the real 25-item kana
     * bank (5 per measure); «ده پرسش» was the audit's honesty finding (13/12
     * served). The FSRS claim is dropped (fsrsItems=[] — BUG-024 family). */
    gateTitle: 'دروازهٔ فهم فصل',
    gateLead:
      'آماده‌ای؟ به پرسش‌های دروازه پاسخ بده — هر پنج مهارت فصل سنجیده می‌شود. در پرسش‌های شنیداری فقط صدا داری.',
    gateReplay: 'مرور سریع فصل',
    gateStart: 'شروع آزمون فصل',
    gateSubmit: 'ثابت می‌کنم یاد گرفتم',
    gatePassedTitle: 'این فصل را فهمیدی',
    gatePassedBody: 'مُهر «فهمیدم» این فصل خورد — فصل بعدی باز شد.',
    gateFailedTitle: 'هنوز کامل نشده',
    gateFailedBody: 'ایستگاه‌های پیشنهادی زیر را دوباره ببین و برگرد — حداکثر سه حلقه در هر جلسه.',
    gateQuestion: 'پرسش',
    gateOf: 'از',
    /* FINAL-QUALITY CP-4 — the instant per-question feedback law. */
    gateCheck: 'بررسی پاسخ',
    gateNextQuestion: 'پرسش بعدی',
    /* LEARNER-QA L3-0034/L3-0036 */
    gateRetry: 'آزمون دوباره',
    gateAnsweredCount: 'پاسخ‌داده‌شده:',
    gateSeeResult: 'دیدن نتیجهٔ آزمون',
    gateCorrectTitle: 'درست!',
    gateIncorrectTitle: 'نادرست',
    gateCorrectAnswer: 'پاسخ درست',
    gateExplain: 'توضیح',
    backToChapters: 'فصل‌ها',
    viewResult: 'دیدن نتیجه',
    chapterCompleteTitle: 'فصل کامل شد',
    poUnitLabel: 'واحد آزمایشی (نمونهٔ فنی)',
  },
  /* KANA-REVIEW-V9 §5 (2026-12-06): the Review Library — مخزن جامع مرور. */
  library: {
    title: 'مخزن مرور',
    lead: 'همهٔ نویسه‌های آموزش‌دیدهٔ تو، با وضعیت هر جنبه و تاریخچهٔ مرور — فقط برای مشاهده و پیش‌نمایش؛ هیچ تغییری در زمان‌بندی نمی‌دهد.',
    searchPlaceholder: 'جست‌وجو: نویسه، روماجی یا شناسه…',
    empty: 'موردی با این فیلترها پیدا نشد.',
    facetStates: 'وضعیت جنبه‌های یادگیری',
    previewTitle: 'پیش‌نمایش قالب‌های مرور',
    previewNotIntroduced: 'این جنبه هنوز وارد چرخهٔ مرورت نشده است؛ قالبش همین‌جا قابل مشاهده است.',
    /* REVIEW-STABILITY §4 — the honest disabled-tab reasons */
    previewDisabledWriting: 'نوشتن خاموش است — با تنظیمات فعلی تو این جنبه ساخته نمی‌شود.',
    previewDisabledSpeakingOff: 'گفتاری خاموش است — با تنظیمات فعلی تو این جنبه ساخته نمی‌شود.',
    previewDisabledSpeakingAudio:
      'برای این واژه صوت مستقل ثبت نشده — جنبهٔ گفتاری هرگز ساخته نمی‌شود (صادقانه، بدون فیک).',
    historyTitle: 'تاریخچهٔ مرور',
    historyEmpty: 'هنوز مروری برای این نویسه ثبت نشده است.',
    /* ROOT-FIX §۳ج — the tabs + the vocab repository keys */
    tabsAria: 'دسته‌های مخزن',
    tabKana: 'کانا',
    tabVocab: 'واژگان',
    tabKanji: 'کانجی',
    tabGrammar: 'گرامر',
    /* CP8 (2026-12-24) — the two-label law: the «عبارت‌ها» tab is gone;
     * its rows split into واژه (this tab's lesson-word section) and
     * اصطلاح (the idiom tab). */
    lessonWordsSection: 'واژه‌های کاربردی درس',
    lessonWordFacet: 'واژهٔ کاربردی',
    lessonIdiomFacet: 'اصطلاح',
    /* PRE-RELEASE 2026-12-19 — the idiom engine's own tab in the Card
     * Repository (the registry-driven tab list). */
    tabIdiom: 'اصطلاحات',
    searchAria: 'جست‌وجو در مخزن',
    stateFilterAria: 'فیلتر وضعیت',
    stateAll: 'همهٔ وضعیت‌ها',
    stateNew: 'تازه',
    stateLearning: 'در حال یادگیری',
    stateReview: 'تثبیت‌شده',
    stateRelearning: 'بازآموزی',
    facetFilterAria: 'فیلتر جنبه',
    facetAll: 'همهٔ جنبه‌ها',
    chapterFilterAria: 'فیلتر فصل',
    chapterAll: 'همهٔ فصل‌ها',
    dueToday: 'سرِ قرارِ امروز',
    vocabCount: (n: number) => `${new Intl.NumberFormat('fa-IR').format(n)} واژه`,
    vocabEmpty: 'هنوز واژه‌ای در مخزن نداری — با تکمیل بخش واژگان درس‌ها، خودکار اضافه می‌شوند.',
    facetCount: (done: number, total: number) =>
      `${new Intl.NumberFormat('fa-IR').format(done)} از ${new Intl.NumberFormat('fa-IR').format(total)} جنبه فعال`,
    nextFocus: (label: string) => `تمرکز بعدی: ${label}`,
    nextDue: (when: string) => `موعد بعدی: ${when}`,
    dueBadge: 'سرِ قرار',
    weakBadge: 'ضعیف',
    closeAria: 'بستن جزئیات',
    facetNotIntroduced: 'هنوز وارد چرخه نشده',
    previewFront: 'روی کارت',
    previewAudio: 'صدا پخش می‌شود',
    searchPlaceholderVocab: 'جست‌وجو: واژه یا فصل…',
  },

  /*
   * UX-AUDIT #144 — the minimal product shell: the settings/profile page
   * (previously a 404). Honest minimal scope: device-local display defaults +
   * the optional learner name (#143) + the preview exit. No fake account
   * system (identity is the signed cookie — #109's auth task owns the rest).
   */
  settings: {
    title: 'تنظیمات و پروفایل',
    securityLink: 'امنیت حساب و روش‌های ورود',
    securityHint: 'عبارت بازیابی، ایمیل، گوگل و دستگاه‌های متصل',
    lead: 'همین‌جا نامت را می‌توانی بنویسی و پیش‌فرض‌های این دستگاه را تنظیم کنی.',
    profileTitle: 'پروفایل',
    nameLabel: 'نام شما (اختیاری)',
    namePlaceholder: 'مثلاً: سارا',
    nameHint: 'این نام در تمرین‌های «معرفی خودت» به کار می‌رود — روی همین دستگاه ذخیره می‌شود.',
    nameSaved: 'نام ذخیره شد.',
    nameCleared: 'نام پاک شد.',
    displayTitle: 'پیش‌فرض‌های نمایش (این دستگاه)',
    subtitleLabel: 'زیرنویس فارسی مکالمه',
    subtitleOn: 'روشن',
    subtitleOff: 'خاموش',
    audioSpeedLabel: 'سرعت پیش‌فرض صوت',
    speedNormal: 'عادی',
    speedSlow: 'آهسته',
    savedNote: 'پیش‌فرض‌های این دستگاه ذخیره شد.',
    reviewTitle: 'مرور روزانه',
    reviewBody: 'کارت‌های سرِ قرارِ امروز و زمان‌بندی FSRS از همین‌جا دنبال می‌شود.',
    reviewCta: 'رفتن به مرور',
    /* منطقهٔ زمانی (HOME-DASHBOARD CP-1) — مبنای قانون روزِ استمرار/هدف/پیش‌بینی */
    tzTitle: 'منطقهٔ زمانی شما',
    tzBody: 'استمرار یادگیری، هدف روزانه و پیش‌بینی مرورها بر اساس همین منطقهٔ زمانی حساب می‌شوند.',
    tzUseDevice: 'استفاده از منطقهٔ زمانی این دستگاه',
    tzSaved: 'منطقهٔ زمانی ذخیره شد.',
    tzSaveFailed: 'ذخیرهٔ منطقهٔ زمانی ناموفق بود.',
    tzLoading: 'در حال خواندن تنظیمات…',
    /* هدف روزانه و یادآور (HOME-DASHBOARD CP-2) */
    goalTitle: 'هدف روزانه',
    goalBody:
      'پاسخ‌های واقعی مرور (دوباره/سخت/خوب/آسان) به‌سمت هدف حساب می‌شوند؛ ردکردن کارت و تازه‌سازی صفحه هرگز شمرده نمی‌شود.',
    goalOff: 'خاموش',
    goalPresets: [5, 10, 20] as const,
    goalCustom: 'عدد دلخواه',
    goalSaved: 'هدف روزانه ذخیره شد.',
    goalFailed: 'ذخیرهٔ هدف ناموفق بود.',
    reminderTitle: 'یادآور روزانه',
    reminderBody: 'اگر تا ساعت انتخابی، هدف روزانه‌ات را انجام نداده باشی، یک یادآور می‌فرستیم — فقط یکی در روز.',
    reminderHourLabel: 'ساعت یادآوری',
    reminderNeedsNotifications: 'برای یادآور، اول اعلان‌ها را فعال کن.',
    reminderSaved: 'یادآور ذخیره شد.',
    reminderFailed: 'ذخیرهٔ یادآور ناموفق بود.',
    reminderEnable: 'فعال‌سازی یادآور',
    reminderDisable: 'غیرفعال‌کردن یادآور',
    /* اعلان‌ها (HOME-DASHBOARD CP-2) — Web-Push */
    notifTitle: 'اعلان‌ها',
    notifEnable: 'فعال‌سازی اعلان‌ها',
    notifEnabled: 'اعلان‌ها برای این دستگاه فعال است.',
    notifDenied: 'اعلان‌ها برای این سایت رد شده‌اند — از تنظیمات مرورگر می‌توانی فعالش کنی.',
    notifUnsupported: 'این مرورگر از اعلان پشتیبانی نمی‌کند.',
    notifSubscribeFailed: 'فعال‌سازی اعلان ناموفق بود.',
    /* CP1 (account-security-push-email) — THE MESSAGE LAW: one simple,
     * human, actable sentence per failure kind; never internals. */
    notifInstallRequired:
      'در آیفون و آیپد، اعلان فقط داخل اپ نصب‌شدهٔ هاناسو کار می‌کند. از مرورگر Safari دکمهٔ اشتراک‌گذاری را بزن و «Add to Home Screen» را انتخاب کن، بعد از داخل اپ دوباره فعالش کن.',
    notifPermRejected: 'مجوز اعلان را رد کردی. دوباره دکمهٔ فعال‌سازی را بزن و این بار اجازه بده.',
    notifPermBlocked:
      'مجوز اعلان در تنظیمات مرورگر مسدود شده است. از تنظیمات مرورگر، اعلان‌های هاناسو را مجاز کن و دوباره تلاش کن.',
    notifOffline: 'ارتباط اینترنت قطع است. وقتی اتصال برقرار شد، دوباره دکمهٔ فعال‌سازی را بزن.',
    notifTemporary:
      'فعال‌سازی موقتاً با مشکل مواجه شد. چند لحظه بعد دوباره تلاش کن و اگر ادامه داشت، اتصال اینترنت خود را بررسی کن.',
    /* CP2 (prod-bugs) — the honest Iranian-network branch: the device is
     * online but the browser's push service (FCM) does not answer — the
     * honest message names the connection/VPN instead of a generic retry. */
    notifPushServiceUnreachable:
      'اتصال به سرویس اعلان‌های مرورگر برقرار نشد. اتصال اینترنت خود را بررسی کن و اگر مشکل ادامه داشت، یک بار با فیلترشکن دوباره تلاش کن.',
    notifErrorId: 'شناسهٔ خطا',
    notifSubscribeRefused:
      'فعال‌سازی اعلان ناموفق شد. از تنظیمات مرورگر اعلان‌های هاناسو را مجاز کن و دوباره دکمه را بزن؛ اگر تکرار شد، اپ را یک بار ببند و باز کن.',
    notifAccount: 'اتصال اعلان به حساب فعلی ممکن نشد. یک بار از حساب خارج شو و دوباره وارد شو.',
    notifEnabledOk: 'اعلان‌ها فعال شدند.',
    notifTesting: 'در حال ارسال…',
    notifDisabling: 'در حال خاموش‌کردن…',
    /* CP5 — the REAL copy button on the web OTP verify page (the email can
     * never have one — clients block JS/Clipboard; the guidance line there
     * is the honest substitute). */
    otpCopyCode: 'کپی کد',
    otpCopyDone: 'کپی شد.',
    otpCopyManual: 'کپی خودکار ممکن نشد — کد را دستی انتخاب و کپی کن.',
    notifOff: 'خاموش‌کردن اعلان‌ها',
    notifTest: 'ارسال اعلان آزمایشی',
    notifTestSent: 'اعلان آزمایشی فرستاده شد.',
    notifTestFailed: 'ارسال اعلان آزمایشی ناموفق بود.',
    notifEnabling: 'در حال فعال‌سازی…',
    vocabReviewTitle: 'تنظیمات مرور واژگان',
    vocabReviewBody:
      'روش‌های سنجش اختیاری (نوشتن و گفتاری) و نمایش کانجی در کارت‌های تشخیص و گفتاری. خاموش‌کردن هیچ‌وقت حذف پیشرفت نیست.',
    learnerIdTitle: 'شناسهٔ این دستگاه',
    learnerIdHint: 'پیشرفت شما با همین شناسهٔ محلی روی این مرورگر نگه داشته می‌شود — بدون حساب کاربری.',
    exitPreview: 'خروج از حالت پیش‌نمایش مالک',
    backHome: 'بازگشت به خانه',
  },
  /*
   * اعلان‌های درون‌برنامه‌ای (POST-RELEASE CP13) — مسیر مستقل از Web-Push:
   * بدون هیچ مجوز مرورگر، داخل همان تبِ باز. هر دسته جداگانه قابل
   * خاموش‌کردن است؛ پیام‌ها صادق‌اند (یادآور مرور فقط وقتی کارت واقعی
   * در دسترس باشد).
   */
  inAppNotifications: {
    /* the host (a11y + control) */
    dismiss: 'بستن اعلان',
    /* category copy — title/body pairs used by the wiring */
    reminderTitle: 'وقت مرور هاناسو',
    reminderBody: (n: number) =>
      `${new Intl.NumberFormat('fa-IR').format(n)} کارت مرور امروز در دسترس است — چند دقیقه کافی است.`,
    reminderAction: 'شروع مرور',
    streakRiskTitle: 'زنجیرهٔ استمرارت در خطر است',
    streakRiskBody: (n: number) =>
      `زنجیرهٔ ${new Intl.NumberFormat('fa-IR').format(n)} روزه‌ات امروز هنوز ثبت نشده — یک مرور یا یک درس کافی است تا ادامه پیدا کند.`,
    streakRiskAction: 'شروع مرور',
    goalReachedTitle: 'هدف امروز کامل شد',
    goalReachedBody: (n: number) =>
      `${new Intl.NumberFormat('fa-IR').format(n)} مرور امروز کامل شد — کارت‌های فردا از همین‌جا شروع می‌شوند.`,
    lessonTitle: 'ایستگاه کامل شد',
    lessonBody: (title: string) => `«${title}» با موفقیت تمام شد — مسیر یادگیری به‌روز شد.`,
    lessonAction: 'ادامهٔ مسیر',
    syncFailTitle: 'همگام‌سازی ناتمام ماند',
    syncFailBody:
      'چند رویداد آفلاین هنوز روی سرور ثبت نشده‌اند. اتصال برقرار شود دوباره تلاش می‌کنیم — چیزی از دست نمی‌رود.',
    syncRecoveredTitle: 'همگام‌سازی کامل شد',
    syncRecoveredBody: 'همهٔ رویدادهای آفلاین با موفقیت روی سرور ثبت شدند.',
    securityPasswordTitle: 'رمز عبور تغییر کرد',
    securityPasswordBody: 'رمز جدید از همین لحظه اعمال است. اگر این کار مال تو نبود، همین حالا رمز را عوض کن.',
    securityLogoutAllTitle: 'از همهٔ دستگاه‌ها خارج شدی',
    securityLogoutAllBody: 'نشست همهٔ دستگاه‌های دیگر باطل شد؛ فقط همین دستگاه متصل ماند.',
    recoveryTitle: 'روش بازیابی فعال شد',
    recoveryBody: 'یک راه بازگشت به حساب کاربری اضافه شد — یادت نرود در جایی امن نگهش داری.',
    /* the settings section (per-category toggles) */
    settingsTitle: 'اعلان‌های درون‌برنامه‌ای',
    settingsLead:
      'اعلان‌های درون‌برنامه‌ای داخل خودِ هاناسو نمایش داده می‌شوند و به هیچ مجوز مرورگر نیاز ندارند. هر دسته را جداگانه روشن یا خاموش کن.',
    settingsPreview: 'نمایش نمونه',
    categoryNames: {
      'review-reminder': 'یادآور مرور روزانه',
      'streak-risk': 'هشدار خطر استمرار',
      'streak-kept': 'تثبیت استمرار',
      'goal-reached': 'کامل‌شدن هدف روزانه',
      lesson: 'رویدادهای درس و ایستگاه',
      sync: 'وضعیت همگام‌سازی',
      security: 'امنیت حساب',
      recovery: 'بازیابی حساب',
    } as Record<string, string>,
    categoryHints: {
      'review-reminder': 'در ساعت انتخابی یادآور، فقط وقتی کارت مرور واقعاً در دسترس باشد.',
      'streak-risk': 'عصرِ روزی که زنجیره‌ات هنوز ثبت نشده، یک هشدار.',
      'streak-kept': 'وقتی زنجیرهٔ استمرار امروز تثبیت می‌شود.',
      'goal-reached': 'جشن رسیدن به هدف روزانه — فقط یک بار در روز.',
      lesson: 'تکمیل ایستگاه‌ها و رویدادهای مهم درس.',
      sync: 'خطاها و بازیابیِ همگام‌سازی آفلاین.',
      security: 'تغییر رمز، خروج از دستگاه‌ها و رویدادهای امنیتی.',
      recovery: 'فعال‌کردن روش‌های بازیابی حساب.',
    } as Record<string, string>,
  },
  /* Web-Push payloads + the goal card (HOME-DASHBOARD CP-2) */
  push: {
    reminderTitle: 'وقت مرور هاناسو',
    reminderBody: 'مرورهای امروز منتظر تو هستند — چند دقیقه کافی است.',
    testTitle: 'اعلان آزمایشی هاناسو',
    testBody: 'اگر این را می‌بینی، اعلان‌ها درست کار می‌کنند.',
    /* CP25 — the test notification's quick action (the final design's door) */
    testAction: 'شروع مرور',
  },
  /*
   * M2 · AUTH-PASSWORD (owner revision 2026-11-24) — username+password is
   * THE primary login; the mnemonic/email/google/sms rows are the four
   * password-RECOVERY doors (google stays a one-click login too). All copy
   * honest: SMS says به‌زودی, email says not-yet-active until the transport
   * is configured, the recovery-phrase warnings are exact.
   */
  auth: {
    /* nav + shell */
    navAccount: 'حساب',
    navLogin: 'ورود',
    /* the shared brand shell (login/signup/recover) — HANASO teaches JAPANESE
     * (owner 2026-11-25: «سایتم برای آموزش زبان ژاپنیه بعد نوشته آموزش زبان
     * چینی؟» — the tagline said Chinese; fixed at the root, one key, every
     * auth page inherits it). */
    brandTitle: 'هاناسو',
    brandTagline: 'مسیر درستِ یادگیری زبان ژاپنی',
    brandPanelLine1:
      'حساب یک‌نفرهٔ هاناسو، خانهٔ مشترک همهٔ روش‌های ورود است — پیشرفت درس‌ها، کارت‌های مرور و تنظیمات، همهٔ آن‌جا.',
    brandPanelLine2: 'یک نام کاربری و یک رمز قوی انتخاب کن؛ اگر روزی رمزت را فراموش کردی، راه‌های بازیابی آماده است.',
    /* login */
    loginTitle: 'ورود به هاناسو',
    loginLead: 'با نام کاربری و رمز عبورت وارد شو — همهٔ پیشرفت و کارت‌های مرورت همان‌جا منتظرت است.',
    identifierLabel: 'نام کاربری یا ایمیل',
    identifierPlaceholder: 'username',
    identifierHint: 'نام کاربری‌ات یا ایمیل تأییدشده‌ات — با هر دو می‌شود وارد شد.',
    loginNextNotice: 'برای ادامه به آن صفحه، اول وارد حساب‌ات شو.',
    passwordLabel: 'رمز عبور',
    loginSubmit: 'ورود',
    loginOk: 'خوش آمدی! وارد حساب‌ات شدی.',
    loginGoogleDivider: 'یا',
    loginGoogleHint: 'بدون رمز، فقط یک کلیک',
    googleStart: 'ورود با حساب گوگل',
    googleUnconfigured: 'ورود با گوگل هنوز فعال نشده است — تنظیماتش در راه است.',
    googleCancelled: 'ورود با گوگل لغو شد.',
    googleError: 'ورود با گوگل موفق نشد — دوباره تلاش کن.',
    googleLoginOk: 'با گوگل وارد شدی — حساب‌ات همان حساب قبلی‌ات است.',
    accountSuspended: 'این حساب موقتاً تعلیق شده است. اگر فکر می‌کنی اشتباهی رخ داده، با پشتیبانی تماس بگیر.',
    googleSuspended: 'این حساب موقتاً تعلیق شده است — با پشتیبانی تماس بگیر.',
    forgotPassword: 'رمز عبورت را فراموش کرده‌ای؟',
    noAccount: 'حساب نداری؟',
    signupCta: 'ساخت حساب',
    logout: 'خروج',
    /* POST-RELEASE CP18 — the owner's exact wording: the OTHER devices die,
     * THIS device stays signed in. */
    logoutAll: 'خروج از تمام دستگاه‌های دیگر',
    logoutOk: 'از حساب خارج شدی.',
    loginRequired: 'برای این کار باید وارد حساب‌ات شده باشی.',
    /* signup */
    signupTitle: 'ساخت حساب هاناسو',
    signupLead: 'یک نام کاربری و یک رمز قوی انتخاب کن — حسابی که پیشرفت همهٔ درس‌هایت را نگه می‌دارد.',
    usernameLabel: 'نام کاربری',
    usernamePlaceholder: 'username',
    usernameHint: '۳ تا ۳۰ نویسه — حروف انگلیسی، رقم و خط زیر ( ـ ). با همین نام وارد می‌شوی.',
    newPasswordLabel: 'رمز عبور',
    confirmLabel: 'تکرار رمز عبور',
    emailOptionalLabel: 'ایمیل (اختیاری — برای بازیابی رمز)',
    emailVerifyInlineTitle: 'ایمیلت را تأیید کن',
    emailVerifyInlineBody: 'کد ۶ رقمی به ایمیلت رفت؛ با تأییدش، ایمیل به‌عنوان راه بازیابی رمز فعال می‌شود.',
    signupSubmit: 'ساخت حساب و ورود',
    signupOk: 'حساب‌ات ساخته شد و وارد شدی! پیشرفت این مرورگر به حساب‌ات منتقل شد.',
    passwordsDontMatch: 'دو رمز یکسان نیستند.',
    showPassword: 'نمایش رمز',
    hidePassword: 'پنهان‌کردن رمز',
    strengthLabel: 'قوت رمز',
    strengthScore: (n: number) => ['خیلی ضعیف', 'ضعیف', 'متوسط', 'خوب', 'قوی'][n] ?? '—',
    strengthNeeds: 'رمز قابل قبول: دست‌کم ۱۲ نویسه، یا ۸ نویسه با ترکیب حروف بزرگ/کوچک، رقم و نماد.',
    classLower: 'حرف کوچک',
    classUpper: 'حرف بزرگ',
    classDigit: 'رقم',
    classSymbol: 'نماد',
    /* the recovery-phrase offer after signup */
    phraseOfferTitle: 'کلید پشتیبان‌ات را بساز',
    phraseOfferBody:
      'عبارت بازیابی، ۱۲ کلمه‌ای است که اگر روزی رمزت را فراموش کردی، حساب‌ات را با آن پس می‌گیری. ساختنش یک دقیقه بیشتر طول نمی‌کشد.',
    phraseOfferCta: 'ساخت عبارت بازیابی',
    phraseOfferSkip: 'فعلاً نه — بعداً از تنظیمات',
    phraseOfferSkippedNote:
      'هر وقت خواستی، از «تنظیمات امنیتی» می‌توانی عبارت بازیابی بسازی — اما تا وقتی هیچ راه بازیابی‌ای فعال نباشد، فراموشی رمز یعنی از دست رفتن حساب. بهتر است پیش از بستن این صفحه، یکی از راه‌ها را فعال کنی.',
    /* phrase display + quiz (signup offer and settings enroll) */
    signupStepPhraseTitle: 'عبارت بازیابی‌ات',
    signupStepPhraseBody:
      'این ۱۲ کلمه را به همین ترتیب، با دقت روی کاغذ بنویس یا چاپ کن. بعد از این صفحه، برای امنیت‌ات دوباره نشان داده نمی‌شود.',
    signupWordN: (n: number) => `کلمهٔ ${new Intl.NumberFormat('fa-IR').format(n)}`,
    signupConfirmSaved: 'عبارت را در جای امنی ذخیره کردم و می‌دانم اگر گم شود، این راه بازیابی از دست می‌رود.',
    signupStepQuizTitle: 'بررسی ذخیرهٔ عبارت',
    signupStepQuizBody: 'برای اطمینان، سه کلمهٔ خواسته‌شده را از عبارت‌ات بنویس — به همین ترتیبی که ذخیره کردی.',
    signupQuizInput: (n: number) => `کلمهٔ ${new Intl.NumberFormat('fa-IR').format(n)} عبارت، چی بود؟`,
    signupQuizSubmit: 'تأیید و فعال‌سازی عبارت',
    signupQuizWrong: 'کلمات درست نبود — دوباره به کاغذ‌ات نگاه کن و تلاش کن.',
    signupExpired: 'فرصت این مرحله تمام شد — دوباره از اول شروع کن.',
    signupRetry: 'شروع دوباره',
    signupShowPhraseAgain: 'نمایش دوبارهٔ عبارت',
    phraseEnrollOk: 'عبارت ساخته و به همین حساب متصل شد — آن را در جای امن نگه دار.',
    /* the shared backup panel (signup offer + security settings — ONE component,
     * owner 2026-11-25: the phrase must leave the page as TEXT the user can
     * copy/download: TXT + PDF + clipboard) */
    phraseBackupHint: 'این صفحه تنها جای دیدن عبارت است — کپی کن یا فایل پشتیبانش را بردار:',
    phraseCopyCta: 'کپی عبارت',
    phraseCopiedOk: 'کپی شد',
    phraseDownloadTxt: 'دانلود متن (TXT)',
    phraseDownloadPdf: 'دانلود PDF',
    phraseFileTitle: 'عبارت بازیابی حساب هاناسو',
    phraseFileIntro: (u: string | null) => (u ? `حساب: ${u}` : 'حساب هاناسو'),
    phraseFileGeneratedAt: (d: string) => `ساخته‌شده در ${d}`,
    phraseFileWarning:
      'این ۱۲ کلمه کلید بازگرداندن حساب توست. آن را در جای امن و فقط برای خودت نگه دار؛ در هیچ سایتی واردش نکن و به کسی نشانش نده. اگر گم شود و رمزت را هم فراموش کنی و راه بازیابی دیگری فعال نباشد، حساب‌ات از دست می‌رود.',
    phraseRegenerateCta: 'ساخت عبارت تازه',
    phraseRegenerateBody:
      'عبارت ذخیره‌شده دوباره نمایش داده نمی‌شود (نوشتنش روی کاغذ/فایل توست). اگر گم شده، این‌جا عبارت تازه بساز — با فعال‌شدنش، عبارت قبلی بی‌اثر می‌شود.',
    /* recovery hub */
    recoverTitle: 'بازیابی رمز عبور',
    recoverLead: 'رمزت را فراموش کرده‌ای؟ با یکی از این راه‌ها به حساب‌ات برمی‌گردی و رمز تازه می‌گذاری:',
    recoverMethodPhrase: 'عبارت بازیابی',
    recoverMethodPhraseHint: '۱۲ کلمه‌ای که ذخیره کرده‌ای',
    recoverMethodEmail: 'ایمیل',
    recoverMethodEmailHint: 'کد یک‌بارمصرف به ایمیل تأییدشده',
    recoverMethodGoogle: 'گوگل',
    recoverMethodGoogleHint: 'با گوگل وصل شده؟',
    recoverMethodSms: 'پیامک',
    recoverMethodSmsHint: 'به‌زودی در دسترس می‌شود',
    soon: 'به‌زودی',
    recoverPhraseLabel: 'عبارت بازیابی (۱۲ کلمه)',
    recoverPhrasePlaceholder: 'کلمه‌ها را به همان ترتیب، با فاصله بنویس…',
    recoverNewPasswordLabel: 'رمز عبور جدید',
    recoverNewPasswordConfirmLabel: 'تکرار رمز عبور جدید',
    recoverPhraseSubmit: 'ثبت رمز جدید و ورود',
    recoverPhraseOk: 'رمز جدید ثبت شد، از همهٔ دستگاه‌ها خارج شدی و حالا با رمز جدید وارد شده‌ای.',
    recoverEmailIdentifierLabel: 'نام کاربری یا ایمیل حساب',
    recoverEmailRequestCta: 'دریافت کد بازیابی',
    recoverEmailSent: 'اگر حسابی با این شناسه وجود داشته باشد و ایمیل تأییدشده داشته باشد، کد بازیابی برایش ارسال شد.',
    recoverEmailCodeLabel: 'کد ۶ رقمی',
    recoverEmailCodePlaceholder: '۴۲۹۱۷۳',
    recoverEmailSubmit: 'ثبت رمز جدید و ورود',
    recoverEmailOk: 'رمز جدید ثبت شد و با آن وارد شدی.',
    recoverGoogleBody:
      'اگر حساب‌ات را با گوگل ساخته‌ای یا گوگل را به آن وصل کرده‌ای، نیازی به رمز نداری: با گوگل وارد شو و از «تنظیمات امنیتی» برای حساب‌ات رمز بگذار.',
    recoverGoogleCta: 'ورود با گوگل',
    recoverBackToLogin: 'بازگشت به ورود',
    /* security settings */
    securityTitle: 'امنیت حساب',
    securityLead: 'رمز، نام کاربری و راه‌های بازیابی حساب‌ات را از این‌جا مدیریت کن.',
    passwordSectionTitle: 'رمز عبور',
    passwordChangeTitle: 'تغییر رمز عبور',
    passwordChangeBody: 'رمز تازه را بنویس — پس از تغییر، از همهٔ دستگاه‌های دیگر خارج می‌شوی.',
    currentPasswordLabel: 'رمز فعلی',
    passwordChangeCta: 'تغییر رمز',
    passwordChangeOk: 'رمز عبور عوض شد و از دستگاه‌های دیگر خارج شدی.',
    passwordSetTitle: 'گذاشتن رمز عبور',
    passwordSetBody:
      'حساب‌ات هنوز رمز ندارد (با گوگل یا عبارت ساخته شده). با گذاشتن رمز، از این بعد با نام کاربری و رمز هم می‌توانی وارد شوی.',
    passwordSetCta: 'گذاشتن رمز',
    passwordSetOk: 'رمز عبور برای حساب‌ات ثبت شد.',
    usernameSectionTitle: 'نام کاربری',
    usernameSetBody: 'برای ورود با رمز، یک نام کاربری برای حساب‌ات انتخاب کن — بعد از ثبت، ثابت می‌ماند.',
    usernameSetCta: 'ثبت نام کاربری',
    usernameSetOk: 'نام کاربری ثبت شد.',
    usernameCurrent: (u: string) => `نام کاربری تو: ${u}`,
    methodsTitle: 'روش‌های بازیابی و ورود',
    methodPassword: 'رمز عبور',
    methodMnemonic: 'عبارت بازیابی',
    methodEmail: 'ایمیل',
    methodGoogle: 'گوگل',
    methodSms: 'پیامک',
    methodActive: 'فعال',
    methodActiveSince: (d: string) => `فعال از ${d}`,
    methodRemove: 'حذف این روش',
    methodRemoveLastError: 'این تنها روش فعال است — برای حذفش، اول روش دیگری را فعال کن.',
    methodRemoved: 'روش حذف شد.',
    methodPrimaryHint: 'رمز عبور از این‌جا عوض می‌شود، نه حذف.',
    /* POST-RELEASE CP18 — the inactive method cards ACT: the action leads
     * to the method's own form section (no click-dead rows). */
    methodCardSetupPassword: 'تعیین رمز عبور',
    methodCardEnroll: 'ساخت عبارت بازیابی',
    methodCardLink: 'اتصال',
    mnemonicMissing: 'عبارت بازیابی نداری',
    mnemonicMissingBody:
      'پیشنهاد می‌کنیم عبارت بازیابی بسازی و ذخیره کنی — اگر رمزت را فراموش کنی، این کلید پشتیبان مستقیم خودت است.',
    mnemonicEnrollCta: 'ساخت عبارت بازیابی',
    /* the recovery-readiness warning (owner 2026-11-25: users must be nudged
     * to activate at least one recovery method, else a forgotten password
     * loses the account) */
    recoveryNoneActiveTitle: 'هیچ راه بازیابی فعالی نداری',
    recoveryNoneActiveBody:
      'اگر رمزت را فراموش کنی و هیچ راه بازیابی (عبارت، ایمیل یا گوگل) فعال نباشد، راهی برای بازگرداندن حساب‌ات نمی‌ماند و حساب از دست می‌رود. حداقل یکی را همین حالا فعال کن.',
    recoveryNudgeTitle: 'راه بازیابی حساب را فعال کن',
    recoveryNudgeBody: 'با فراموشی رمز و بدون راه بازیابی، حساب از دست می‌رود.',
    recoveryNudgeCta: 'فعال‌کردن راه بازیابی',
    recoveryNudgeDismiss: 'بعداً یادآوری کن',
    emailLinkTitle: 'افزودن ایمیل بازیابی',
    emailLinkBody: 'کد به ایمیلت می‌رود؛ با تأییدش، ایمیل به‌عنوان راه بازیابی رمز به همین حساب وصل می‌شود.',
    emailLinkCta: 'اتصال ایمیل',
    emailLinkOk: 'ایمیل به حساب‌ات متصل شد.',
    googleLinkTitle: 'افزودن ورود گوگل',
    googleLinkBody: 'با حساب گوگلت تأیید می‌شوی و ورود گوگل به همین حساب وصل می‌شود.',
    googleLinkCta: 'اتصال گوگل',
    googleLinkedOk: 'گوگل به حساب‌ات متصل شد.',
    googleLinkedOther: 'این حساب گوگل به حساب دیگری متصل است.',
    emailOwnedOther: 'این ایمیل به حساب دیگری متصل است.',
    devicesTitle: 'دستگاه‌های متصل',
    deviceCurrent: 'همین دستگاه',
    deviceLastSeen: (d: string) => `آخرین فعالیت ${d}`,
    logoutAllConfirm: 'از تمام دستگاه‌های دیگر خارج می‌شوی و همین دستگاه وارد می‌ماند — مطمئنی؟',
    logoutAllOk: 'از تمام دستگاه‌های دیگر خارج شدی — همین دستگاه همچنان وارد است.',
    /* honest states */
    emailNotConfigured: 'بازیابی و تأیید ایمیل هنوز فعال نشده — سرویس ارسال در حال آماده‌سازی است.',
    smsSoon: 'بازیابی با پیامک هنوز آماده نیست — به‌زودی در دسترس می‌شود.',
    genericError: 'چیزی درست پیش نرفت — دوباره تلاش کن.',
    /* PROD-REMAINING CP24 — the network failure's own honest vocabulary: a
     * dead network is never silence (the un-caught fetch bug left buttons
     * unlocking with NO feedback at all). */
    networkError: 'ارتباط با سرور برقرار نشد؛ اینترنت را چک کن و دوباره تلاش کن.',
    retryLoad: 'تلاش دوباره',
    rateLimited: 'تلاش‌ها بیش از حد مجاز بود — کمی بعد دوباره امتحان کن.',
    /* the guest study door (owner 2026-11-25: browsing and lesson LISTS are
     * open to everyone; STARTING a lesson requires an account) */
    guestNoticeTitle: 'مهمان هاناسو هستی',
    guestNoticeBody:
      'درس‌ها و فهرست‌ها را آزاد ببین؛ برای شروع خواندن، ورود به حساب لازم است — پیشرفت‌ات هم فقط با حساب ذخیره می‌شود.',
    guestNoticeCta: 'ورود / ساخت حساب',
    guestDoorTitle: 'برای خواندن این درس، وارد حساب‌ات شو',
    guestDoorBody:
      'مهمان‌ها می‌توانند فهرست درس‌ها را ببینند، اما خواندن و تمرین درس‌ها با حساب هاناسو انجام می‌شود — تا پیشرفت‌ات روی خودت بماند.',
    guestDoorLoginCta: 'ورود به حساب',
    guestDoorSignupCta: 'ساخت حساب رایگان',
    guestDoorBack: 'بازگشت به فهرست درس‌ها',
  },
  /* OFFLINE-FIRST CP-1 — the offline lesson pack surfaces. */
  offlineLesson: {
    title: 'درس آفلاین',
    lead: 'درس‌های پیش‌دانلودشده بدون اینترنت، همین‌جا خوانده و شنیده می‌شوند.',
    emptyTitle: 'این درس روی دستگاه آماده نشده است',
    emptyBody:
      'وقتی آنلاین هستی، درس‌های بعدی به‌طور خودکار روی دستگاه ذخیره می‌شوند؛ پس از آن بدون اینترنت همین‌جا باز می‌شوند.',
    backToHub: 'بازگشت به خانهٔ آفلاین',
    modeBadge: 'آفلاین',
    staleNote: 'این نسخهٔ ذخیره‌شده قدیمی است — با اتصال به اینترنت، تازه‌ترین نسخهٔ درس جایگزین می‌شود.',
    staleShort: 'نسخهٔ قدیمی',
    completionPendingTitle: 'درس را تا انتها رفتی!',
    completionPendingBody:
      'پیشرفتت روی همین دستگاه ذخیره شده است. پایان درس در صف ثبت است و با اتصال به اینترنت، خودکار برایت ثبت می‌شود — تصحیح تمرین‌ها و کارت‌های جدید همین درس، پس از اتصال انجام می‌شود.',
    hubLessonsTitle: 'درس‌های آماده',
    hubReviewTitle: 'مرور آماده',
    hubEmptyLessons: 'هنوز درسی روی دستگاه ذخیره نشده است — با اتصال به اینترنت، درس‌های بعدی خودکار ذخیره می‌شوند.',
    hubOfflineNote: 'صفحه‌های دیگری که به سرور نیاز دارند، پس از اتصال در دسترس می‌شوند.',
    /* OFFLINE-FIRST CP-3 — the walk events pending sync. */
    hubWalkPending: (n: number) => `${new Intl.NumberFormat('fa-IR').format(n)} رویداد درس در انتظار ثبت پس از اتصال`,
  },
  /* OFFLINE-FIRST CP-2 — the offline MANAGER (manual lesson door + storage). */
  offlineManage: {
    title: 'مدیریت آفلاین',
    lead: 'درس‌های ذخیره‌شده، فضای مصرفی و پاک‌سازی امن — همه از همین‌جا.',
    lessonsTitle: 'درس‌های ذخیره‌شده روی دستگاه',
    lessonsEmpty: 'هنوز درسی ذخیره نشده است.',
    lessonFresh: 'آماده',
    lessonStale: 'قدیمی',
    lessonDelete: 'حذف از دستگاه',
    lessonDeleteConfirm: 'مطمئنی؟',
    lessonDeleteCancel: 'انصراف',
    lessonDeleted: 'درس از دستگاه حذف شد؛ رویدادهای همگام‌نشده دست‌نخورده می‌مانند.',
    doorTitle: 'دانلود درس جدید',
    doorHint:
      'پنج درس بعدیِ مسیر واقعی یادگیری‌ات، با حجم تقریبی هرکدام. در حالت دستی، دانلود فقط با دکمهٔ خودت انجام می‌شود.',
    doorShow: 'نمایش درس‌های بعدی',
    doorLoading: 'در حال دریافت فهرست…',
    doorNone: 'الان درس قابل دانلودی روی مسیرت نیست.',
    doorFailed: 'گرفتن فهرست ممکن نشد؛ دوباره تلاش کن.',
    downloadCta: 'دانلود',
    downloading: 'در حال دانلود…',
    downloaded: 'ذخیره شد',
    refreshPack: 'به‌روزرسانی',
    dedupeNote: 'این درس تازه روی دستگاه است؛ دوباره دانلود نشد.',
    savedNote: (n: number, size: string) => `ذخیره شد: ${new Intl.NumberFormat('fa-IR').format(n)} فایل (${size}).`,
    missingAssets: (n: number) =>
      `${new Intl.NumberFormat('fa-IR').format(n)} فایل صوتی به‌خاطر کمبود فضا ذخیره نشد؛ درس بدون آن‌ها کار می‌کند.`,
    quotaFull: 'فضای دستگاه کافی نیست؛ فایل‌های دیگر را پاک کن و دوباره تلاش کن.',
    networkFailed: 'اینترنت قطع است؛ بعد از اتصال دوباره تلاش کن.',
    offNote: 'آماده‌سازی و دانلود جدید متوقف است. درس‌ها و رویدادهای ذخیره‌شده حذف نمی‌شوند و همگام‌سازی ادامه دارد.',
    offSwitchHint: 'برای دانلود جدید، حالت را از «خودکار» یا «دستی» انتخاب کن.',
    storageTitle: 'فضای مصرفی',
    storageLessons: (n: number, size: string) =>
      `درس‌های آفلاین: ${new Intl.NumberFormat('fa-IR').format(n)} درس · ${size}`,
    storageDeck: (n: number, size: string) => `بستهٔ مرور: ${new Intl.NumberFormat('fa-IR').format(n)} کارت · ${size}`,
    storagePending: (n: number) =>
      `رویدادهای در انتظار همگام‌سازی: ${new Intl.NumberFormat('fa-IR').format(n)} (حذف نمی‌شوند)`,
    storageWalkPending: (n: number) =>
      `رویدادهای درس در انتظار ثبت: ${new Intl.NumberFormat('fa-IR').format(n)} (حذف نمی‌شوند)`,
    storageCache: (n: number, size: string) =>
      `فایل‌های ذخیره‌شدهٔ مرورگر: ${new Intl.NumberFormat('fa-IR').format(n)} فایل · ${size}`,
    storageDevice: (used: string, quota: string) => `کل فضای اختصاص‌یافته به هاناسو: ${used} از ${quota}`,
    storageApprox: 'اندازه‌ها تقریبی هستند.',
    cleanupTitle: 'پاک‌سازی امن',
    cleanupHint:
      'فقط نسخه‌های قدیمی درس‌ها و فایل‌های بدون‌استفادهٔ قابل‌دانلود مجدد حذف می‌شوند. رویدادهای همگام‌نشده، کارت‌ها و درس‌های آماده دست‌نخورده می‌مانند.',
    cleanupCta: 'پاک‌سازی فایل‌های اضافی',
    cleanupConfirm: 'پاک‌سازی را تأیید می‌کنم',
    cleanupCancel: 'انصراف',
    cleanupRunning: 'در حال پاک‌سازی…',
    cleanupDone: (packs: number, files: number, size: string) =>
      `${new Intl.NumberFormat('fa-IR').format(packs)} درس قدیمی و ${new Intl.NumberFormat('fa-IR').format(files)} فایل آزاد شد (${size}).`,
    cleanupNone: 'چیز قابل‌پاک‌سازی‌ای نبود؛ همه‌چیز به‌روز است.',
    measuring: 'در حال اندازه‌گیری…',
  },
  /* OFFLINE-FIRST CP-4 — the connection status dot. */
  connection: {
    online: 'اتصال به هاناسو برقرار است',
    onlinePending: (n: number) =>
      `اتصال برقرار است · ${new Intl.NumberFormat('fa-IR').format(n)} رویداد در انتظار همگام‌سازی`,
    offline: 'اینترنت قطع است',
    unreachable: 'سرور هاناسو در دسترس نیست',
    reconnecting: 'در حال برقراری اتصال…',
    checking: 'در حال بررسی اتصال…',
  },
  /* PHASE-3 CP-2 — offline review: prepare, review, sync. */

  /* UX/OFFLINE/PERF/REVIEW CP-5 — the ONE offline box on Home: the two
   * direct doors + the honest status line (the CP-4 derivation law). */
  offlineHome: {
    title: 'آفلاین',
    manageCta: 'مدیریت محتوای آفلاین',
    reviewCta: 'مرور آفلاین',
    stateOffline: (n: number) =>
      n > 0
        ? `اینترنت نیست؛ ${new Intl.NumberFormat('fa-IR').format(n)} رویداد همین‌جا می‌ماند و با اتصال، خودکار ارسال می‌شود.`
        : 'اینترنت نیست؛ داده‌های آفلاین همین دستگاه می‌ماند.',
    stateSyncing: 'در حال همگام‌سازی…',
    stateError: (n: number) =>
      `همگام‌سازی کامل نشد؛ ${new Intl.NumberFormat('fa-IR').format(n)} رویداد برای تلاش بعدی ماند.`,
    statePending: (n: number) => `${new Intl.NumberFormat('fa-IR').format(n)} رویداد در انتظار همگام‌سازی است.`,
    stateSynced: 'همهٔ رویدادها ثبت شده است.',
    stateNothing: 'هنوز محتوای آفلاینی آماده نشده است.',
    /* PROD-REMAINING CP22 — the offline-lifeline copy (the box exists ONLY
     * when the real connection is gone): the server-unreachable truth is
     * never dressed up as a plain «no internet». */
    stateServerPending: (n: number) =>
      `سرور هاناسو در دسترس نیست؛ ${new Intl.NumberFormat('fa-IR').format(n)} رویداد همین‌جا می‌ماند و با بازگشت اتصال، خودکار ارسال می‌شود.`,
    stateServerLost: 'سرور هاناسو در دسترس نیست؛ محتوای آفلاین همین دستگاه در دسترس است.',
    stateOfflineIdle: 'اینترنت نیست؛ درس‌ها و کارت‌های آماده‌شده روی همین دستگاه در دسترس‌اند.',
    stateOfflineNothing: 'اینترنت نیست؛ هنوز محتوای آفلاینی روی این دستگاه آماده نشده است.',
  },
  offlineReview: {
    title: 'مرور آفلاین',
    lead: 'وقتی اینترنت داری کارت‌ها را آماده کن؛ بعد از قطع اینترنت همین‌جا مرورشان کن.',
    prepareTitle: 'آماده‌سازی مرور آفلاین',
    prepareBody:
      'کارت‌های سرِ قرار همراه با محتوای نمایش، تمرین نوشتار و صدا روی همین دستگاه ذخیره می‌شوند. ارزیابی‌های آفلاین بعد از اتصال به اینترنت همگام می‌شوند.',
    filterLabel: 'دستهٔ مرور',
    prepareCta: 'آماده‌سازی',
    preparing: 'در حال آماده‌سازی…',
    preparedCount: (n: number) => `${new Intl.NumberFormat('fa-IR').format(n)} کارت آماده شد.`,
    prepareFailed: 'آماده‌سازی ممکن نشد؛ دوباره تلاش کن.',
    pendingCount: (n: number) => `${new Intl.NumberFormat('fa-IR').format(n)} مرور در انتظار همگام‌سازی`,
    syncCta: 'همگام‌سازی',
    syncing: 'در حال همگام‌سازی…',
    syncDone: 'همگام‌سازی شد؛ همهٔ مرورها ثبت شدند. برای مرور آفلاین دوباره آماده‌سازی کن.',
    syncPartial: (sent: number, failed: number) =>
      `${new Intl.NumberFormat('fa-IR').format(sent)} مرور ثبت شد؛ ${new Intl.NumberFormat('fa-IR').format(failed)} مورد برای تلاش بعدی ماند.`,
    syncOffline: 'اینترنت نیست؛ مرورها همین‌جا می‌مانند و با اتصال دوباره ارسال می‌شوند.',
    startOffline: 'شروع مرور آفلاین',
    preparedAt: 'آماده‌شده در',
    emptyTitle: 'هنوز کارتی برای مرور آفلاین آماده نکرده‌ای',
    emptyBody:
      'وقتی آنلاین هستی از صفحهٔ مرور «آماده‌سازی مرور آفلاین» را بزن؛ کارت‌ها روی دستگاه ذخیره می‌شوند و بعد از قطع اینترنت همین‌جا مرور می‌شوند.',
    goPrepare: 'رفتن به صفحهٔ مرور',
    stale: 'این بسته قدیمی است؛ برای مرور تازه دوباره آماده‌سازی کن.',
    pendingNote: 'ارزیابی‌ها فعلاً فقط روی همین دستگاه ذخیره شده‌اند و بعد از اتصال به اینترنت همگام می‌شوند.',
    backReview: 'بازگشت به مرور',
    /* FINAL-UX CP-6 — the mode + the honest status rows. */
    modeTitle: 'حالت مرور آفلاین',
    modeAuto: 'خودکار',
    modeManual: 'دستی',
    modeOff: 'غیرفعال',
    modeAutoHint: 'با اتصال اینترنت، کارت‌های مرور خودکار روی دستگاه آماده می‌شوند و همگام‌سازی خودکار انجام می‌شود.',
    modeManualHint: 'خودت تصمیم می‌گیری کِی کارت‌ها دانلود شوند.',
    modeOffHint: 'آماده‌سازی جدید انجام نمی‌شود؛ کارت‌های آماده‌شده و رویدادهای همگام‌نشده حفظ می‌شوند.',
    modeOffNote:
      'آماده‌سازی آفلاین جدید انجام نمی‌شود. کارت‌های قبلاً آماده‌شده، رویدادهای ثبت‌شده و داده‌های دستگاهت حذف نمی‌شوند و همگام‌سازی همچنان انجام می‌شود.',
    statusPrepared: (n: number, hours: number) =>
      `${new Intl.NumberFormat('fa-IR').format(n)} کارت برای مرور آفلاین آماده است${
        hours > 0 ? ` (حدود ${new Intl.NumberFormat('fa-IR').format(hours)} ساعت پیش)` : ' (تازه)'
      }.`,
    statusNone: 'هنوز کارتی برای مرور آفلاین آماده نشده است.',
    storageUsed: (used: string, quota: string) => `فضای استفاده‌شدهٔ هاناسو روی این دستگاه: ${used} از ${quota}`,
    quotaFull: 'فضای دستگاه کافی نیست؛ کارت‌های کمتری آماده کن یا فایل‌های دیگر را پاک کن.',
    refreshCta: 'به‌روزرسانی بستهٔ آفلاین',
  },
  /* PROD-REMAINING CP22 — the ONE compact offline box on /review: both
   * capabilities (the review deck + the lesson downloads + the storage
   * line) inside a single small container, NOT two big sections. */
  offlineBox: {
    title: 'آفلاین',
    /* the ONE status line — deck · lessons · pending, dot-separated */
    statusLine: (deck: number, lessons: number, pending: number) => {
      const faNum = (n: number) => new Intl.NumberFormat('fa-IR').format(n);
      const parts: string[] = [];
      parts.push(deck > 0 ? `${faNum(deck)} کارت آماده` : 'کارت آماده نیست');
      parts.push(lessons > 0 ? `${faNum(lessons)} درس ذخیره` : 'درسی ذخیره نیست');
      if (pending > 0) parts.push(`${faNum(pending)} رویداد در انتظار همگام‌سازی`);
      return parts.join(' · ');
    },
    reviewDoorTitle: 'مرور آفلاین',
    lessonsDoorTitle: 'درس‌های آینده',
    savedDoorTitle: (n: number) =>
      `درس‌های ذخیره‌شده روی دستگاه${n > 0 ? ` (${new Intl.NumberFormat('fa-IR').format(n)})` : ''}`,
    storageLine: (used: string, quota: string) => `فضای هاناسو: ${used} از ${quota}`,
    storageShort: (used: string) => `فضا: ${used}`,
  },
  /* PHASE-3 CP-5 — interactions: share, haptics, report, undo, back-to-top. */
  interact: {
    shareLabel: 'هم‌رسانی',
    copied: 'در حافظه کپی شد.',
    copyFailed: 'کپی ممکن نشد.',
    undo: 'بازگردانی',
    themeChanged: 'حالت نمایش عوض شد.',
    hapticsTitle: 'بازخورد لرزشی',
    shortcutsTitle: 'میانبرهای کیبورد',
    hapticsOn: 'روشن',
    hapticsOff: 'خاموش',
    hapticsHint: 'در دستگاه‌های دارای قابلیت لرزش، بازخورد ظریف برای لحظه‌های مهم مثل ثبت ارزیابی کارت.',
    reportBugTitle: 'گزارش مشکل',
    reportBugLead: 'اگر چیزی درست کار نمی‌کند، همین‌جا بگو تا سریع‌تر درست شود.',
    reportBugPageLabel: 'صفحه‌ای که مشکل در آن بود',
    reportBugPagePlaceholder: 'مثلاً: مرور واژگان',
    reportBugDescriptionLabel: 'توضیح مشکل',
    reportBugDescriptionPlaceholder: 'چه اتفاقی افتاد؟ چه انتظار داشتی؟',
    reportBugTechLabel: 'ارسال اطلاعات فنی غیرحساس (نسخهٔ برنامه، مرورگر، اندازهٔ صفحه)',
    reportBugPrivacy: 'بدون توضیح تو، هیچ اطلاعات شخصی یا محتوای خصوصی ارسال نمی‌شود.',
    reportBugCta: 'ارسال گزارش',
    reportBugSending: 'در حال ارسال…',
    reportBugOk: 'گزارش ثبت شد؛ ممنون!',
    reportBugFailed: 'ارسال گزارش ممکن نشد؛ دوباره تلاش کن.',
    backToTop: 'بازگشت به بالای صفحه',
  },
  /* PHASE-3 CP-4 — command palette + shortcuts. */
  palette: {
    triggerLabel: 'پنل فرمان',
    title: 'پنل فرمان',
    lead: 'صفحه‌ها و کارهای پرکاربرد را سریع پیدا کن.',
    placeholder: 'جست‌وجو… (فارسی یا انگلیسی)',
    empty: 'چیزی پیدا نشد.',
    /* FINAL-UX CP-3 — the ONE list: every row is runnable and carries its own
     * kbd hint; descriptions keep the rows self-explanatory. */
    goTo: 'صفحه‌ها',
    actions: 'کارها',
    reviewAll: 'شروع مرور همه',
    stats: 'آمار کامل',
    themeToggle: 'تغییر حالت روشن/تاریک',
    themeToggleHint: 'روشن و تاریک را همین‌جا عوض کن',
    syncOffline: 'همگام‌سازی مرورهای آفلاین',
    homeHint: 'داشبورد روزانهٔ تو',
    journeyHint: 'فصل‌ها و ایستگاه‌های درس',
    reviewHint: 'کارت‌های سرِ قرار با موتور FSRS',
    reviewAllHint: 'مرور همهٔ کارت‌های سرِ قرار',
    offlineHint: 'مرور کارت‌های آماده‌شدهٔ آفلاین',
    libraryHint: 'مخزن همهٔ کارت‌ها',
    statsHint: 'نمودارها و پیشرفت کامل',
    settingsHint: 'تنظیمات و ترجیحات',
    reportHint: 'گزارش یک مشکل به تیم هاناسو',
  },
  /* FINAL-UX CP-7 — the settings categories. */
  settingsCategories: {
    account: 'حساب و امنیت',
    appearance: 'ظاهر و دسترس‌پذیری',
    learning: 'یادگیری و مرور',
    notifications: 'اعلان‌ها و یادآورها',
    interactions: 'امکانات و تعاملات',
  },
  /* PHASE-3 CP-3 — appearance & accessibility. */
  appearance: {
    title: 'ظاهر و دسترس‌پذیری',
    lead: 'نحوهٔ نمایش هاناسو را هم‌آهنگ با سلیقه‌ات تنظیم کن؛ انتخاب‌ها روی همین دستگاه و حساب ذخیره می‌شوند.',
    themeTitle: 'حالت نمایش',
    themeSystem: 'پیروی از سیستم',
    themeLight: 'روشن',
    themeDark: 'تاریک',
    themeHint: 'در حالت روشن، هویت کرم و سرمه‌ای هاناسو حفظ می‌شود.',
    fontTitle: 'اندازهٔ نوشته',
    fontSm: 'کوچک',
    fontMd: 'معمولی',
    fontLg: 'بزرگ',
    fontHint: 'متن فارسی و ژاپنی با همان خوانایی، بزرگ‌تر یا کوچک‌تر می‌شود؛ کارت‌ها و دکمه‌ها نمی‌شکنند.',
    motionTitle: 'کاهش حرکت',
    motionSystem: 'پیروی از سیستم',
    motionReduce: 'کاهش حرکت',
    motionHint: 'حرکت‌های غیرضروری کم می‌شوند؛ بازخوردهای مهم (مثل نتیجهٔ کارت و پیام‌ها) می‌مانند.',
    saved: 'ذخیره شد.',
    saveFailed: 'ذخیره ممکن نشد؛ دوباره تلاش کن.',
  },
  /* PHASE-3 CP-1 — PWA: install offer, version update, offline shell. */
  pwa: {
    installTitle: 'هاناسو را روی دستگاهت نصب کن',
    installBody: 'مثل یک اپلیکیشن باز می‌شود؛ سریع‌تر و بدون مرورگر.',
    installCta: 'نصب',
    later: 'بعداً',
    updateTitle: 'نسخهٔ جدید هاناسو آماده است.',
    updateCta: 'به‌روزرسانی',
    offlineTitle: 'اینترنت قطع است',
    offlineBody:
      'درس‌ها و همگام‌سازی مرورها به اینترنت نیاز دارند؛ کارت‌هایی که از قبل آماده کرده باشی را می‌توانی همین‌جا مرور کنی.',
    offlineReviewHint: 'برای مرور آفلاین، وقتی آنلاین هستی از صفحهٔ مرور «آماده‌سازی مرور آفلاین» را بزن.',
    versionTitle: 'نسخهٔ برنامه',
  },
  /* OWNER ADMIN PANEL (2026-12-27) — the owner's control center. */
  admin: {
    brandTitle: 'پنل مدیریت هاناسو',
    brandSub: 'مرکز کنترل مالک',
    lock: 'قفل پنل',
    /* nav */
    navDashboard: 'داشبورد',
    navUsers: 'کاربران',
    navLearning: 'مدیریت آموزش',
    navQuality: 'کیفیت یادگیری',
    navFsrs: 'مرور و FSRS',
    navOffline: 'آفلاین و همگام‌سازی',
    navNotify: 'ایمیل، اعلان و احراز هویت',
    navAnnouncements: 'اطلاعیه‌ها',
    navSupport: 'پشتیبانی',
    navSystem: 'سلامت سیستم',
    navAudit: 'گزارش اقدامات',
    /* gate */
    gateTitle: 'دروازهٔ پنل',
    gateLead: 'برای ورود به پنل، رمز حساب مالک یا عبارت بازیابی را دوباره تأیید کن.',
    gatePassword: 'رمز عبور',
    gateMnemonic: 'عبارت بازیابی',
    gateSecret: 'مقدار تأیید',
    gateSubmit: 'تأیید و ورود',
    gateFailed: 'تأیید ناموفق بود — دوباره تلاش کن.',
    /* common */
    search: 'جست‌وجو',
    searchUsers: 'نام کاربری، ایمیل یا شناسه…',
    loading: 'در حال بارگذاری…',
    empty: 'داده‌ای ثبت نشده',
    emptyNote: 'برای این بخش هنوز داده‌ای در پایگاه‌داده ثبت نشده است.',
    total: 'مجموع',
    save: 'ذخیره',
    cancel: 'انصراف',
    confirm: 'تأیید',
    copy: 'کپی',
    back: 'بازگشت',
    copyDone: 'کپی شد.',
    /* dashboard */
    usersTotal: 'کل کاربران',
    usersNew: 'ثبت‌نام‌های جدید',
    activeDaily: 'فعال روزانه',
    activeWeekly: 'فعال هفتگی',
    activeMonthly: 'فعال ماهانه',
    suspendedUsers: 'حساب‌های تعلیق‌شده',
    signupsVsReturning: 'ثبت‌نام در برابر بازگشت (۷ روز)',
    returning: 'بازگشتی',
    fresh: 'تازه‌عضو',
    growthChart: 'رشد کاربران و فعالیت (۳۰ روز)',
    newUsersSeries: 'ثبت‌نام روزانه',
    activeSeries: 'فعال روزانه',
    learningStats: 'آمار یادگیری',
    stationsStarted: 'ایستگاه‌های شروع‌شده',
    stationsCompleted: 'ایستگاه‌های تکمیل‌شده',
    chaptersUnderstood: 'فصل‌های فهمیده‌شده',
    eventsTotal: 'رویدادهای ثبت‌شده',
    productionVersion: 'نسخهٔ Production',
    /* users */
    user: 'کاربر',
    username: 'نام کاربری',
    email: 'ایمیل',
    verified: 'تأییدشده',
    unverified: 'تأییدنشده',
    registeredAt: 'تاریخ ثبت‌نام',
    lastActivity: 'آخرین فعالیت',
    status: 'وضعیت',
    activeUser: 'فعال',
    suspendedUser: 'تعلیق‌شده',
    suspend: 'تعلیق حساب',
    unsuspend: 'رفع تعلیق',
    suspendReason: 'دلیل تعلیق',
    suspendReasonPlaceholder: 'مثلاً: تخلف مکرر از قوانین جامعه',
    suspendConfirmWord: 'برای تأیید، کلمهٔ «تعلیق» را بنویس:',
    suspendConfirmWordUn: 'برای تأیید، کلمهٔ «رفع تعلیق» را بنویس:',
    sessions: 'نشست‌های فعال',
    loginMethods: 'روش‌های ورود',
    progressSummary: 'پیشرفت آموزشی',
    reviewHistory: 'وضعیت مرورها',
    recentEvents: 'رویدادهای اخیر',
    noSessions: 'نشست فعالی وجود ندارد.',
    /* learning */
    chaptersTitle: 'فصل‌ها و ایستگاه‌ها',
    stationDifficulty: 'سختی و ریزش ایستگاه‌ها',
    contentGaps: 'کمبودهای محتوا',
    chapterFunnel: 'قیف پیشرفت فصل‌ها',
    learners: 'زبان‌آموزان',
    stations: 'ایستگاه‌ها',
    understood: 'فهمیده‌شده',
    retryRate: 'نرخ تلاش مجدد',
    avgScore: 'میانگین نمره',
    lessonsNoItems: 'درس‌های بدون محتوا',
    vocabNoAudio: 'واژه‌های بدون صدا',
    /* quality */
    deckQuality: 'کیفیت مرور بر اساس موتور',
    reviews7d: 'مرورهای ۷ روز',
    reviews30d: 'مرورهای ۳۰ روز',
    recallShare: 'سهم یادآوری',
    difficultItems: 'مباحث دشوار (بیشترین فراموشی)',
    deckVocab: 'واژگان',
    deckKana: 'کانا',
    deckKanji: 'کانجی',
    deckGrammar: 'گرامر',
    deckIdiom: 'اصطلاح',
    fsrsAdoption: 'پروفایل‌های شخصی‌سازی‌شدهٔ FSRS',
    reviews: 'مرورها',
    againRate: 'نرخ فراموشی',
    lastReview: 'آخرین مرور',
    /* fsrs */
    cardCensus: 'سرشماری کارت‌ها',
    dueNow: 'سررسیدِ الان',
    state: 'حالت',
    stateNew: 'جدید',
    stateLearning: 'در حال یادگیری',
    stateReview: 'مرور',
    stateRelearning: 'بازیافت',
    volumeChart: 'حجم مرور (۱۴ روز)',
    cardInspector: 'بازرس کارت',
    cardInspectorLead: 'زمان‌بندی یک کارت را فقط بخوان — بدون هیچ تغییری در Scheduler.',
    inspectUser: 'شناسهٔ زبان‌آموز',
    inspectItem: 'شناسهٔ کارت',
    inspect: 'بررسی',
    /* offline */
    dedupeLedger: 'دفتر رویدادهای آفلاین',
    swVersion: 'نسخهٔ Service Worker',
    /* notify center */
    smtpStatus: 'وضعیت SMTP',
    configured: 'پیکربندی‌شده',
    notConfigured: 'پیکربندی‌نشده',
    missingVars: 'متغیرهای غایب',
    googleOauth: 'ورود گوگل',
    otpStats: 'کدهای یک‌بارمصرف (۷ روز)',
    otpIssued: 'صادرشده',
    otpConsumed: 'مصرف‌شده',
    otpExhausted: 'محدودشده',
    pushStatus: 'Web Push',
    pushSubs: 'اشتراک‌ها',
    pushLearners: 'کاربران دارای اشتراک',
    reminderSends: 'یادآورهای ارسالی (۷ روز)',
    securitySignals: 'سیگنال‌های امنیتی (۷ روز)',
    /* announcements */
    announcementsTitle: 'اطلاعیه‌های پلتفرم',
    newAnnouncement: 'اطلاعیهٔ جدید',
    annTitle: 'عنوان',
    annBody: 'متن',
    annAudience: 'مخاطب',
    audienceAll: 'همهٔ کاربران',
    audienceActive: 'کاربران فعال (۳۰ روز اخیر)',
    audienceInactive: 'کاربران غیرفعال',
    audienceSelected: 'کاربران منتخب',
    audienceSelectedHint: 'شناسه‌های کاربر را با ویرگول جدا کن (حداکثر ۲۰۰ نفر).',
    annSchedule: 'زمان‌بندی ارسال',
    annScheduleHint: 'خالی = پیش‌نویس؛ پر = ارسال خودکار در زمان مشخص',
    annSendNow: 'ارسال فوری',
    annSendConfirm: 'برای تأیید ارسال، کلمهٔ «ارسال» را بنویس:',
    annPreview: 'پیش‌نمایش',
    statusDraft: 'پیش‌نویس',
    statusScheduled: 'زمان‌بندی‌شده',
    statusSending: 'در حال ارسال',
    statusSent: 'ارسال‌شده',
    statusFailed: 'ناموفق',
    delivered: 'تحویل‌شده',
    failed: 'ناموفق',
    cancelSchedule: 'لغو زمان‌بندی',
    /* support */
    supportTitle: 'گزارش‌های پشتیبانی',
    openReports: 'گزارش‌های باز',
    reportPage: 'صفحه',
    reportText: 'متن گزارش',
    reportTime: 'زمان',
    resolve: 'بستن گزارش',
    resolveNote: 'یادداشت بستن',
    resolveConfirm: 'برای تأیید، کلمهٔ «بستن» را بنویس:',
    /* system */
    systemTitle: 'سلامت سیستم',
    webProcess: 'فرایند Web',
    postgres: 'PostgreSQL',
    bossQueues: 'صف‌های pg-boss',
    backupStatus: 'وضعیت بکاپ',
    lastRun: 'آخرین اجرا',
    never: 'هرگز',
    uptime: 'مدت فعالیت',
    connections: 'اتصال‌ها',
    activeJobs: 'کارهای فعال',
    auditTitle: 'گزارش اقدامات مدیریتی',
    auditWhen: 'زمان',
    auditActor: 'کاربر',
    auditAction: 'اقدام',
    auditTarget: 'هدف',
    auditIp: 'IP',
    auditDevice: 'دستگاه',
  },
} as const;

export type Dict = typeof fa; // کلیدها compile-time چک می‌شوند
