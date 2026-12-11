# ادغام و یکپارچه‌سازی سیستم Review — گزارش نهایی

> مأموریت ۲۰۲۶-۱۲-۱۱ «ادغام سیستم جدید Review، یکپارچه‌سازی رابط و انتشار Production».
> Branch: `feat/word-level-srs-coverage-adaptive` — PR #273. تغییرات Production ایجنت اول
> (PRهای #270 تا #278) در همین شاخه حفظ و ادغام شده‌اند؛ هیچ کدام بازنویسی یا حذف نشدند.

---

## ۱) نتیجه‌ی ادغام

- `origin/main` در ابتدای کار `cab8e0e` بود (پس از PR #278).
- شاخه‌ی مأموریت از `db50610` شروع شده بود؛ برای ادغام، `origin/main` با یک merge commit
  به شاخه اضافه شد (`636d2cf`) تا کارهای UI ایجنت اول (card geometry، ruby، viewport-truth،
  landscape fits) عیناً حفظ شوند.
- هیچ فایل UI ایجنت اول بازنویسی نشد؛ فقط کامنت‌های معماری به‌روزرسانی و یک اصلاح
  stylelint مکانیکی (logical properties) روی همان فایل انجام شد.
- PR #273 در وضعیت `mergeable: clean` است و CI کامل (شامل Integration روی PostgreSQL 18)
  سبز است.

## ۲) معماری واحد

**قانون:** هر محتوای مفهومی = یک Review Item = یک کارت اصلی FSRS = یک موعد اصلی.
روش‌های مرور، روش‌های سنجش همان کارت‌اند، نه کارت‌های مستقل.

### واژگان (از مأموریت قبل، حفظ‌شده)

- یک کارت FSRS برای هر واژه؛ شش روش (recognition / listening / active-recall / contextual /
  writing / speaking) در `facet_stats` سابقه‌ی واقعی دارند.
- Coverage: ترتیب قانونی، دور اول همه‌ی روش‌های معتبر، دور دوم یک روش ضعیف در هر نوبت
  موعد، حداکثر دو مواجهه.
- Adaptive Mode Selector: ضعف واقعی، روند، exposure، recency، starvation guard،
  anti-consecutive و no-three-in-a-row.
- Migration 0016 (`card`، `legacy_facets`) + نگاشت replay واقعی revlogها + اسکریپت
  `migrate-word-level-srs.ts`.

### کانا (جدید در این مأموریت)

- یک کارت FSRS برای هر کانا؛ چهار بعد (recognition / listening / writing / speaking)
  دیگر زمان‌بندی مستقل ندارند و به «حالت‌های سنجش» تبدیل شدند.
- همان Coverage و Mode Selector واژگان، با چهار حالت.
- Migration 0017 (`card`، `legacy_dimensions`، `dimension_stats`، `phase`) + نگاشت
  `migrateKanaToWordLevel` + اسکریپت `migrate-kana-word-level-srs.ts` (dry-run/apply/backup).
- برای ردیف‌های pre-migration، fallback «بالغ‌ترین بعد» خوانده می‌شود و اولین ارزیابی
  کارت واحد را self-heal می‌کند.

### Review All

- همان Scheduler و همان صف؛ ورودی هر دسته از `listDueQueue` می‌آید.
- سقف Review All از ۵۰ به ۲۰۰ افزایش یافت تا ورودی‌های Coverage (۶ روش × واژه، ۴ روش × کانا)
  آیتم‌های اصلی را از صف بیرون نکنند. شمارنده‌ی `primaryTotal` روی آیتم‌های متمایز است.
- فواصل واقعی FSRS زیر دکمه‌ها برای کارت‌های kana/vocab در Review All هم نمایش داده
  می‌شود (schedule از صف تازه به resolver می‌رسد).

### زیرساخت مشترک

- `components/review-card/card-engine.tsx`: موتور Flip/Drag/Swap مشترک.
- `components/review-card/session-frame.tsx`: چارچوب نشست مشترک.
- `components/review-card/rating-buttons.tsx`: چهار دکمه‌ی مشترک با فواصل FSRS واقعی.
- `components/review-card/review-page-shell.tsx`: قالب صفحه‌ی واحد (بدون عنوان، بدون
  prefs، بدون دکمه‌ی رد کردن) برای `/review/vocab`، `/review/kana` و `/review/all`.
- `modules/review/session-reconcile.ts`: ادغام صف پین‌شده با صف زنده، مشترک همه‌ی دسته‌ها.
- آمار و شمارنده‌ها: `bucketizeVocabWordCards` و `bucketizeKanaWordCards` هر دو
  `dueCards` را روی آیتم‌های اصلی و `dueTurns` را روی نوبت‌ها حساب می‌کنند.

**نوع محتوای جدید (کانجی/گرامر) در آینده:** یک scheduler ماژولار با مجموعه‌ی معتبر
حالت‌ها + یک resolver محتوا + یک store مبتنی بر همان قرارداد؛ Card Engine، Session
Manager، Rating Bar، Reconcile و شمارنده‌ها بدون تغییر قابل استفاده‌اند.

## ۳) یکسان‌سازی رابط

- عنوان بزرگ «مرور واژگان/کانا/همه» حذف شد؛ فضای صفحه به کارت رسید.
- سه دکمه‌ی بالای کارت (نوشتن/گفتاری/کانجی) از `/review/vocab` حذف و به
  `/settings` (بخش «تنظیمات مرور واژگان») منتقل شدند؛ قابلیت‌ها حفظ شدند.
- دکمه‌ی «رد کردن» حذف شد؛ رد کردن با Swipe/Drag کارت انجام می‌شود. بازخورد رد کردن
  کوتاه، ظریف و بدون پوشاندن کارت است و هیچ revlog/FSRS ثبت نمی‌کند.
- عبارت «هنوز درس نداده‌ای» از پشت کارت حذف شد.
- نشانگر «کارت X از Y» کوچک و در گوشه‌ی صفحه (RTL) برای هر سه سطح.
- کارت با Viewport واقعی (عرض/ارتفاع) پر می‌شود؛ چهار دکمه و ناوبری همیشه قابل
  استفاده‌اند (دسکتاپ، تبلت، موبایل عمودی و افقی تست شد).
- واژه‌ی ژاپنی فقط یک بار با Furigana واقعی/ruby نمایش داده می‌شود (تضمین‌شده در
  FrontTerm/BackTerm).

## ۴) تست‌ها و شواهد

- **Unit:** `pnpm test` → **۱۵۵۳/۱۵۵۳** (۱۴۲ فایل) سبز.
- **Typecheck / ESLint / Stylelint / Prettier:** سبز.
- **Build:** `next build` سبز (standalone + bundle tools).
- **Integration (PostgreSQL 18):** در CI سبز — vocab و kana word-level، هر دو با
  migration mapping روی revlog واقعی.
- **CI کامل:** [run 48784343441](https://github.com/AbolfazlProg/hanaso/actions/runs/48784343441)
  — verify + integration(PG18) + compose smoke سبز.
- **Dry Run migration:**
  - `migrate-word-level-srs.ts --fixture --dry-run` → `replay-revlogs`, ۳ revlog، یک کارت.
  - `migrate-kana-word-level-srs.ts --fixture --dry-run` → `replay-revlogs`, ۳ revlog، یک کارت.
- **مرورگر واقعی (dev/InMemory):**
  - `/review/vocab`: بدون عنوان/prefs/دکمه‌ی رد کردن؛ کارت با ruby؛ فواصل واقعی؛
    Swipe رد کرد و هیچ revlog ثبت نشد؛ Flip + Good → revlog با `dueAfter=+10m`؛ Refresh
    همان کارت را برگرداند.
  - `/review/kana`: همان shell؛ یک کارت برای هر کانا؛ Flip + Good → revlog؛
    Coverage چهار حالت.
  - `/review/all`: همان کارت/ترتیب؛ شمارنده‌ی ۱۸ آیتم اصلی؛ فواصل واقعی زیر دکمه‌ها.
  - `/settings`: تنظیمات مرور واژگان با سه toggle؛ خاموش‌کردن writing صف را از ۶ به ۵
    روش کاهش داد ولی `dueCount=8` ثابت ماند.
  - اسکرین‌شات: `download/review-unified-desktop.png`، `review-kana-desktop.png`،
    `review-kana-mobile.png`، `review-kana-landscape.png`، `review-kana-tablet.png`،
    `review-all-unified.png`.

## ۵) Migrationها

| Migration                      | دامنه                                                         | وضعیت                                                           |
| ------------------------------ | ------------------------------------------------------------- | --------------------------------------------------------------- |
| `0016_word_level_srs.sql`      | واژگان: `card`، `legacy_facets`                               | Additive؛ Dry Run اجرا شد؛ Apply روی داده‌ی واقعی بعد از Deploy |
| `0017_kana_word_level_srs.sql` | کانا: `card`، `legacy_dimensions`، `dimension_stats`، `phase` | Additive؛ Dry Run اجرا شد؛ Apply بعد از Deploy                  |

اسکریپت‌ها:

- `apps/web/scripts/migrate-word-level-srs.ts`
- `apps/web/scripts/migrate-kana-word-level-srs.ts`

هر دو: `--dry-run` پیش‌فرض، `--apply` با backup table و یک تراکنش، idempotent، بدون
حذف revlog. برای اجرای واقعی روی Production باید ابتدا backup کامل و Dry Run گزارش شود.

## ۶) وضعیت Production

- Deploy با روال استاندارد پروژه: `production-deploy.yml` (workflow_dispatch،
  target_sha دقیق، backup → build → health gates → rollback).
- SHA و نسخه‌ی Production بعد از Deploy در این سند و گزارش گفتگو ثبت می‌شود.
- QA Production: واژگان، کانا و Review All با حساب QA واقعی بعد از Deploy اجرا می‌شود.

## ۷) باقی‌مانده

- Migration `--apply` روی داده‌ی واقعی (واژگان و کانا) هنوز اجرا نشده؛ باید با
  backup و Dry Run توسط مالک تأیید و اجرا شود.
- مرور کانجی/گرامر هنوز محصول نیست؛ زیرساخت برای افزودن آن‌ها آماده است.
- `pnpm verify` محلی در مرحله‌ی smoke قدیمی بدون DATABASE_URL شکست می‌خورد
  (ناسازگاری پیش‌وجود)؛ قرارداد DB-less CI جداگانه سبز است.
