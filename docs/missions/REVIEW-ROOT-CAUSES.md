# REVIEW-ROOT-CAUSES — گزارش علت ریشه‌ای (مأموریت «رفع ریشه‌ای Review»، ۲۰۲۶–۱۲–۰۸)

> شواهد این گزارش از سه منبع واقعی گرفته شده: کد شاخهٔ `vocab-review` (بیلد زندهٔ Production با image `36748c5`)، جدول‌های Production (`app.*` روی hanaso-postgres) و رویدادهای `learning_events`. هیچ ادعایی بدون شواهد نیست.

## R1 — «واژگان فصل دوم وارد Review نشده» — علت واقعی، سه‌لایه‌ای

**شواهد Production:**

- تنها تکمیل استگاه واژگانِ ثبت‌شده: `stn-fm01-02-vocab` در ۲۰۲۶–۱۲–۰۸ ۱۰:۲۹:۲۵ UTC توسط کاربر `01a2126a` — رویداد `station_completed` + رویداد `fsrs_cards_enrolled` با `engine=VOCAB-SRS` و `enrolled_count=8`.
- جدول `app.vocab_srs_cards` دقیقاً ۸ ردیف برای همین کاربر دارد (voc-watashi, voc-san, voc-nihonjin, voc-chuugokujin, voc-daigaku, voc-sensee, voc-anokata, voc-iranjin) — یعنی **مسیر enrollment در همان لحظهٔ تکمیل، کار می‌کند**.
- ۳ واژهٔ دیگرِ فصل (voc-kankokujin, voc-kara, voc-kimashita) به استگاه دیگری تعلق دارند: `stn-fm01-11-vocab2` — که تا امروز **توسط هیچ‌کس کامل نشده** (فقط `station_entered` در ۱۰:۲۵ داریم؛ استگاه در وضعیت in_progress است).

**علت‌های ریشه‌ای:**

1. **لایهٔ شمارنده واژگان را هرگز نشان نداد** (باگ اصلی اعتمادپذیری): badge «مرور» در SiteNav فقط از store کانا می‌خواند (`site-nav.tsx:60` → `getKanaSrsStore().countDue`)؛ کارت مرورِ Home فقط از store قدیمی FSRS (`modules/home/server.ts:93` → `getFsrsReviewStore().countDue`). کارت‌های واژگان در هیچ‌کدام ظاهر نمی‌شدند → مالک نتیجه گرفت واژه‌ها وارد مرور نشده‌اند، در حالی که در `/review/vocab` موجود بودند.
2. **هیچ مسیر Backfill وجود نداشت**: enrollment فقط در endpoint تکمیل استگاه اجرا می‌شود؛ هر استگاهی که _قبل از انتشار VOCAB-SRS_ کامل شده باشد برای همیشه بدون کارت می‌ماند.
3. **شکاف انتظار ↔ محتوا**: فصل ۰۲ (first-meeting-01) رویهم ۱۱ واژه دارد ولی در **دو استگاه**: بخش واژگان اول = ۸ واژه، بخش واژگان دوم (`stn-fm01-11-vocab2`) = ۳ واژه. تکمیل یک بخش فقط واژه‌های همان بخش را وارد می‌کند (قانون مأموریت §۵: فقط واژه‌های واقعاً آموزش‌دیده). مرجع نهایی = محتوای Learning (`chapter-fm01.items.ts`: ۸+۳=۱۱).

**اصلاح:** سرویس واحد آمار (stats.ts) + backfill idempotent برای استگاه‌های تکمیل‌شدهٔ قبلی + نمایش صادقانهٔ پوشش در Hub.

## R2 — منوی «مرور» مستقیم به کارت‌ها می‌رود

`site-nav.tsx:53`: `{ key:'review', href:'/review/kana' }` — یعنی منو حتی به Hub موجود (`/review`) هم نمی‌رود، مستقیم به runner کانا می‌رود. اصلاح: href → `/review` + بازسازی Hub طبق مأموریت §۳.

## R3 — Session فقط یک Snapshot آرایه است

`ensureSession` در هر دو store (vocab `store.ts:573-589`، کانای هم‌سان): اگر session موجود داشته باشد `position < queue.length` → همان snapshot قدیمی برگردانده می‌شود. نتیجه:

- کارت‌های جدیدِ واجدشرایط تا اتمام snapshot قدیمی وارد صف نمی‌شوند (فقط requeue همان‌روزِ ۴۵دقیقه‌ای با `extendSession` اضافه می‌شود).
- شمارندهٔ «کارت X از Y» در runner از طول همان snapshot محاسبه می‌شود (`vocab-review-runner.tsx:376`)، در حالی که dueCount جداگانه از صف زنده می‌آید → دو عدد ناسازگار.
- refresh خالی بی‌خطر است (فقط revealed flag) ولی «به‌روزرسانی با وضعیت واقعی Scheduler» وجود ندارد.

**اصلاح:** `reconcileSession` (الگوریتم خالص + اجرای تراکنشی در هر سه store): حفظ کارت جاری اگر هنوز واجدشرایط است، حذف staleها، افزودن تازه‌واردان، مرتب‌سازی باقی‌مانده بر اساس اولویت واقعی FSRS (due, focus, learning-state)، جلوگیری از تکرار همان facet در یک session مگر Scheduler موعد کند (دقیقه‌ای). ثبت ارزیابی همین حالا idempotent است (`clientReviewId` UNIQUE + advisory lock) — حفظ می‌شود.

## R4 — سه عددِ ناسازگار برای «مرور» (Home vs Hub vs nav)

سه منبع محاسبهٔ مستقل (R1.1 + Hub خودش جمع سه store را می‌زند). اصلاح: `modules/review/stats.ts` — تنها منبع حقیقت (due/overdue/new/learning/sessionRemaining/todayReviewed/totals) با مرز روز مشترک (۰۴:۰۰ تهران) و بدون cache؛ nav، Home، Hub، صفحات session و Library همه از همین سرویس می‌خوانند. واحدها صریح تفکیک می‌شوند: «نوبت مرور» (facet سرِ قرار) ≠ «کارت» (واژه/نویسه) ≠ «مرور انجام‌شده».

## R5 — «مرور همه» وجود نداشت

هیچ صف ترکیبی و session ترکیبی تعریف نشده بود. اصلاح: صف مشترک kana+vocab+legacy با اولویت واقعی FSRS (`modules/review/all-queue.ts`) + جدول session مستقل `review_all_sessions` (migrations/0012) + runner یکپارچه در `/review/all` که کارت هر نوع را با همان رندرهای موجود (embedded mode) نمایش می‌دهد — بدون منبع محتوایی جدا.

## R6 — منطق FSRS برای کاربر مبهم

اصلاح: بلوک توضیح در Hub با معنای واقعی موتور (ts-fsrs v6 / FSRS-6): چهار ارزیابی، گام‌های چنددقیقه‌ای Learning، رشد فاصلهٔ Good، پیش‌نمایش فواصل واقعی دکمه‌ها از پروفایل خود کاربر. هیچ جدول زمانی ساختگی.

## R7 — مخزن کارت‌ها فقط کانا

`/library` و فید `/api/review/kana/library` فقط کانا را می‌شناسند. اصلاح: تب واژگان با فید read-only جدید (`/api/review/vocab/library`)، جست‌وجو/فیلتر (فصل/ایستگاه/وضعیت)، جزئیات facetها + سابقه + موعد بعدی + پیش‌نمایش پشت‌ورو بدون هیچ نوشتن (resolve خالص).

## وضعیت Production در لحظهٔ شروع

- Image زنده: `ghcr.io/abolfazlprog/hanaso:36748c525b3f…` (ساخته‌شده ۲۰۲۶–۱۲–۰۸ ۰۹:۱۲ روی VPS با update-hanaso.sh؛ شاخهٔ vocab-review تا قبل از این مأموریت push نشده بود).
- DB: ۱۱ کانتینر سالم؛ vocab_srs_cards=۸، kana_srs_cards=۱۵، revlogs واژگان=۱۵ (فقط حساب‌های smoke با word جعلی `fm01-university` — مرجع تولیدی نیست).
- هیچ migration جدیدی در Production اعمال نشده؛ 0011 (vocab) قبلاً اعمال شده است.
