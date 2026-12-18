# REVIEW ROOT-FIX — ریشه‌یابی واقعی (Issue #247 — R1)

هر مورد با «فایل:خط» از کد main @ 194942d (پروداکشن e801bb4e) مستند شده — بدون فرض. مبنای واقعی‌سنجی: کد + محتوای فصل 02 + شمارش ایستگاه‌ها.

## §۲الف — باگ ظاهرشدن/محوشدن ناگهانی بوم

- `components/writing/writing-canvas.tsx:629-647` — حالت `availability === 'loading'` یک **اسکلتون عرض-محور** رندر می‌کند: `width:'100%', maxWidth:'26rem', aspectRatio:'1/1'` — **fit="face" نادیده گرفته می‌شود**. بوم واقعی (SVG) با `fit="face"` **ارتفاع-محور** است: `height:'100%', width:'auto'` (writing-canvas.tsx:688-694).
- نتیجه: در بارگذاری اولیه‌ی هر نویسه (و پس از هر remount بین کاراکترها — `vocab-review-runner.tsx:248` با key جدید remount می‌کند): اسکلتون مربعِ عریض (~۳۵۰px موبایل، ~۴۷۰px دسکتاپ) می‌آید، بعد با فچ داده با SVG کوچکِ فیت-به-ارتفاع (~۱۵۰-۲۳۰px) **جایگزین** می‌شود = «صفحه/بوم بسیار بزرگ ظاهر و سپس محو می‌شود». این دقیقاً با گزارش مالک مطابقت دارد.
- داده‌ی کاراکتر با `modules/writing/char-data.ts:21` (Map از Promise) کش می‌شود؛ اولین بارِ هر نویسه fetch واقعی دارد → اسکلتون دیده می‌شود؛ دفعات بعد resolve در microtask است و معمولاً بدون paint. پس فلش اصلی = اولین هر نویسه + هر remount قبل از کش.
- هیچ ResizeObserver/Hydration دخالتی ندارد — sizing کل درصدی/CSS است؛ ریشه = عدم تطابق قانون اندازه‌ی اسکلتون با قانون اندازه‌ی بوم.

## §۲ب — لو رفتن پاسخ در کارت نوشتار (طراحی فعلی)

- `vocab-review-runner.tsx:220-228` — ردیف خوانش (`readingKana`) **همیشه** بالای بوم نشان داده می‌شود. برای هدفِ کانایی، خودِ خوانش = خودِ دنباله‌ی حروفِ پاسخ (アメリカじん) = **فهرست حروف واژه** — همان مورد منع مأموریت. معنی فارسی اصلاً روی Front نوشتار نیست؛ دکمه‌ی صدا هم ندارد.
- قانون درست (مأموریت): Front فقط معنی کامل فارسی + دکمه‌ی اختیاری پخش صدا (بدون خودکار)؛ خوانش فقط برای هدفِ کانجی (پرامپت لازم برای انتخاب کانجی) و اگر خوانش آموخته شده پیش‌فرض مخفی + لمس.
- slot های pending خالی‌اند (runner:229-235 — درست)؛ pending فقط تعداد را لو می‌دهد که خود مأموریت §۲ج به اسلات نتیجه نیاز دارد — نگه می‌داریم.
- `mode="free"` — بدون ghost/outline (runner:246) — درست و مطابق قانون.

## §۲ج — موتور خوداصلاح و Hint

- همان موتور `WritingCanvas`/`judgeStroke` (modules/writing/engine.ts) مصرف می‌شود — موتور مستقل وجود ندارد. بازخورد ضربه (`feedbackFa`) دقیق فارسی است: ترتیب/جهت/محل شروع (engine.ts:310-328).
- **شکاف**: دکمه‌ی «راهنما» (hintSignal — فلش guide همان ضربه، writing-canvas.tsx:849-881) در بوم مرور واژگان **سیم‌کشی نشده** — فقط پاک‌کردن/رد کردن هست.

## §۲د — کانا→کانجی سیستمیک

- `word-form.ts` (قانون ران + safe-kana + فوریگانا per-kanji) + `resolve.ts:356-362` (writingUnits از فرم قانونی) + resolve per-request = کارت‌های قدیمی همان روزِ تکمیل کانجی خودکار عوض می‌شوند؛ FSRS دست‌نخورده. با تست پین‌شده موجود (vocab-word-form). فقط در §۸ با سناریوی واقعی دوباره اثبات می‌شود.

## §۳ — Speaking

- دکمه‌های کارت گفتاری (واژگان: runner:726-769؛ کانا: kana-runner:491-540) همه `h-11 px-4` ولی **عرض متفاوت** (طول متن‌ها) و دکمه‌ی reveal `h-12 px-6` — ناهماهنگی ابعاد/عرض/فاصله = گزارش مالک («دکمه‌ی اصلی کوچک‌تر از بقیه»). اصلاح: همه‌ی دکمه‌های این کارت یک height/min-width/padding/font یکسان.

## §۴ — Cloze

- `vocab-review-runner.tsx:678` — `maskTranslationFa` معنیِ واژه را داخل ترجمه با «＿＿＿» ماسک می‌کند — مأموریت جدید: ترجمه باید کامل و طبیعی باشد؛ ماسک حذف می‌شود.

## §۵ — UI شلوغ Session

- Front هر کارت: لیبل facet + FocusBadge + taskFa (runner:619-625) + ردیف SessionHeader با due-chip + دکمه skip (session-frame.tsx:33-70) + GestureHint + KeyboardHint (session-frame.tsx:157-179) + پاراگراف h1/lead بالای runner در صفحه (vocab/page.tsx:132-135).
- **RatingButtons: `grid-cols-2 sm:grid-cols-4` (rating-buttons.tsx:109) — در موبایل ۲×۲، نه یک ردیف** — خلاف مأموریت. min-h-14 هم بزرگ است؛ فشرده می‌شود.

## §۶ — Review All

- `all-review-runner.tsx` از سه runner واقعی embedded استفاده می‌کند (kana/vocab/legacy) — ساختار درست است، **اما کارت‌های legacy با `review-runner.tsx` قدیمی رندر می‌شوند**: بدون CardEngine/Shell (بدون flip ۳بعدی/دست درگ)، بدون RatingButtons با فاصله‌ی FSRS (۴ دکمه‌ی ساده h-11 بدون interval)، بدون SessionHeader — همان «کارت زشت/Renderer ساده‌شده». ریشه: ReviewRunner هرگز روی Card Engine مشترک نرفت.

## §۷ — عدد ۲۴

- **ریشه‌ی عدد**: تکمیل `stn-fm01-02-vocab` (۸ واژه) → `vocab_srs_cards` = ۸ (recognition due) **+** `fsrs_cards` legacy = ۱۶ ردیف (۸×`w-` + ۸×`s-`) چون `listChapterCards` (modules/fsrs/integration.ts:166-184) برای **هر واژه** یک جفت w/s می‌سازد و همان ایستگاه enroll می‌کند (station/route.ts:723-740) → **totalDue = 8 + 16 = 24** (stats.ts:275-280). Home/Hub/Review All همین ۲۴ را می‌بینند؛ صفحه‌ی واژگان شمار صف خودش (۸) را نشان می‌دهد — «عدد دیگر».
- **دومین‌گانی**: w/s legacy برای همان واژه‌هایی که vocab-srs شش Facet زمان‌بندی می‌کند = مرور مضاعف. الگوی بازنشستگی موجود: `migrateLegacyKanaCards` (kana-srs/store.ts:718+) ردیف‌های kn را با کپی preogress به kana_srs منتقل و kind را به 'kn-migrated' فلیپ می‌کند.
- **باگ سوم (کاوششده، واقعی)**: هیچ‌کدام از `listDue`/`countDue`/`listCards` (fsrs/review-store.ts:226-258/371-383) ردیف‌های migrated را فیلتر نمی‌کنند → ردیف‌های بازنشسته هم‌چنان می‌شمارند و سرو می‌شوند (در stats + صف legacy + Review All).
- **اصلاح ریشه‌ای (بدون hardcode)**: ۱) در تکمیل ایستگاه، w/s دیگر enroll نمی‌شود (واژه‌ها فقط از طریق vocab-srs)؛ ۲) مهاجرت یک‌باره‌ی w/s موجود به vocab-srs (الگوی کانا) داخل backfill که همه‌ی سطوح اجرایش می‌کنند؛ ۳) فیلتر ردیف‌های migrated در خوانش‌های legacy. نتیجه: یک ایستگاه ۸-واژه‌ای = ۸ نوبت در همه‌ی صفحات، از یک منبع (stats.ts).

## پیوست: اعداد شمارش‌شده از محتوا

- stn-fm01-02-vocab: ۸ vocab-card → ۸ واژه؛ fsrsItems اعلامی همان ایستگاه: ۸×w + ۸×s (chapter-fm01.stations.ts). ۸+۱۶=۲۴ = دقیقاً عدد مالک.
