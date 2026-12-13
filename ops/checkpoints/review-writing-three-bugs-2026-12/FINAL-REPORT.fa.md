# گزارش نهایی — رفع سه باگ نوشتن و مرور HANASO

## خلاصه
هر سه باگ ریشهای رفع شدند، با تستهای Regression، در محیط توسعه و مرورگر واقعی
و روی Production آزمایش شدند و از مسیر GitHub → GHCR → Pull بدون SSH منتشر شدند.

- نسخه: **1.1.0-hanaso35-r01 @ 53ee48032d88cbe5ed7e11dbcd5b2b8f00b2abb8**
- PR: **#291** (merge squash)، CI سبز؛ ۱۶۱۴ تست واحد سبز؛ Build سبز.
- Health: `hanaso.ir` → 200 با نسخه/کامیت هدف.

## ۱) رندر نوشتن ترکیبهای کانا (りゃ / ヒャ)
**ریشه:** ساختار دادهٔ نوشتار دو گلیف را با اندازهٔ کامل در یک جعبهٔ ۱۰۲۴ روی هم
می‌گذاشت و کارت هم کل ترکیب را روی یک Canvas می‌کشید.
**راهحل:** Build داده هر نویسهٔ تشکیلدهنده (شامل کانای کوچک ゃ/ュ/ョ که قبلاً
هیچوقت منتشر نشده بودند) را جدا می‌سازد؛ ترکیب را با قاعدهٔ واقعی (پایه در جای
خود، کانای کوچک ۰٫۴۰ در پایین-راست) می‌سازد. `KanaWritingCanvas` برای هر
نویسه یک Renderer و محدودهٔ ترسیم مستقل دارد؛ چیدمان LTR ثابت (پایه ۵۸٪،
کوچک ۴۰٪، فاصله ۲٪)، پایه اول، کانای کوچک تا نوبت خودش خالی، Canvas تازه برای
هر بخش، یک وضعیت تلاش سراسری با شمارهٔ پیوستهٔ ضربه‌ها و روایت هر بخش.
**شواهد Production:** りゃ و ヒャ در ۱۲۸۰×۹۰۰ (۳۷۰/۲۵۵ پیکسل، فاصله ۱۳) و
۳۹۰×۸۴۴ (۱۸۸/۱۳۰، فاصله ۶) کنار هم، بدون هم‌پوشانی و بدون overflow؛
`dir=ltr` و `unicode-bidi: isolate`.

## ۲) سیستم نوشتن در Review
**ریشه:** `onDone` داخل updater حالت React صدا زده می‌شد؛ React می‌توانست آن را
حذف/دوبار اجرا کند و قفل ایندکس هم تلاش مجدد را می‌بست ⇒ آخرین حرف ثبت
نمی‌شد و تمرین گیر می‌کرد.
**راهحل:** `WritingReviewStepper` یک ماشین حالت صریح است
(idle→writing→validating→accepted→advancing→reset→done). Commit در رویداد
Canvas (نه داخل updater) اجرا می‌شود، قبل از Reset نتایج را منتشر می‌کند، قفل
یکبار-به-ازای-هر-واحد دارد و برای هر واحد Canvas تازه می‌سازد. صفحهٔ نوشتن
کانای Review هم از همین Stepper استفاده می‌کند (تنها محتوای پرامپت فرق می‌کند).
**شواهد Production:** نوشتن واقعی だいがく با مسیر medians؛ آخرین حرف く
دقیقاً یکبار ثبت شد؛ رتبهٔ «خوب» بدنهٔ `writingAttempt` با ۴ ردیف
(だ، い، が، く) را با HTTP 200 فرستاد؛ بدون خطای صفحه.

## ۳) یکپارچگی مرور (Review All / Vocabulary / Kana)
**ریشه:** Review All سه Store را ادغام می‌کرد ولی `/review/vocab` و `/review/kana`
Store و Session و شمارندهٔ خودشان را داشتند و کارت‌های legacy را نادیده می‌گرفتند.
عدد ۸/۱۴/۰ دقیقاً یعنی: ۸ کارت vocab-srs + ۶ کارت legacy
(chrk ۱، gr ۱، kj-rec ۲، kj-wri ۲) = ۱۴؛ kana-srs آن کاربر صفر بود (۰ صادق).
**راهحل:** `buildUnifiedReviewQueue` یک صف واحد با دستهٔ canonical و dedupe
بین Store‌ها (kn تکراری با kana-srs حذف، w/s تکراری با vocab-srs حذف)؛ یک
Session پین‌شدهٔ `review_all_sessions` که همهٔ نماها `/review/all|vocab|kana|
kanji|grammar|phrases` از آن می‌خوانند؛ `advanceTo` نشانگر را از کارت فیلترشده
رد می‌کند بدون مصرف کارت‌های دستهٔ دیگر؛ `resolveReviewStats` از همان Snapshot
می‌شمارد؛ Hub breakdown واقعی را نشان می‌دهد و هر پنج درِ دسته فعال است.
Reveal هم با `canReveal` به کارتِ نشانگر متصل است تا فلیپِ یک فیلتر، کارت
دستهٔ دیگر را پیش-رویت نکند.
**شواهد Production:** Hub «۵ کانا · ۴ واژگان» (۹)؛ `/review/all` ۱ از ۹،
`/review/vocab` ۱ از ۴ (فقط vocab)، `/review/kana` ۱ از ۵ (فقط kana)؛ رتبهٔ
یک کارت vocab صف مشترک را جلو برد و kana دست‌نخورده ماند. Breakdown عدد ۱۴
هم از DB تأیید شد.

## تست و CI
- `tsc --noEmit` و `eslint .` سبز؛ ۱۶۱۴ تست واحد سبز؛ Build سبز؛
  CI روی PR #291 سبز (شامل compose smoke و image → GHCR).
- Regression‌ها: `vocab-write-state-machine` (۵)، `kana-write-front` (۱)،
  `kana-writing-composite` (۶)، `review-unified-queue` (۷)، به‌روزرسانی
  `review-stats-all-queue` و `review-counters-rootfix`.

## انتشار (بدون SSH)
- GHA ساخت image با tag برابر SHA و digest و Smoke؛ GHCR؛ Release
  `v1.1.0-hanaso35-r01` با manifest.
- VPS از terminal مدیریتی (ttyd) با `apply-release.sh` کارت را Pull کرد،
  digest را تأیید، Backup گرفت، Migrate و Swap کرد؛ web+worker سالم؛
  Health محلی نسخه/کامیت هدف را تأیید کرد.

## وضعیت عمومی و موارد باقی‌مانده
- `hanaso.ir` (۴۵.۱۳۵.۲۴۲.۱۴۰) سالم و روی نسخهٔ جدید است.
- `learn.kotodama.ir` (۸۷.۱۰۷.۱۲۹.۲۱۰) هنوز قطع است (حادثهٔ مستقل Front)؛
  `production-verify.yml` همان مسیر را می‌سنجد، گیر کرد و Cancel شد؛ ادعای
  موفقیت عمومی برای learn.kotodama.ir نداریم.
- پیگیری‌ها: نبود Reveal Heartbeat در `ReviewRunner` قدیمی؛
  `scripts/kana-prod-qa.sh` QA10 بدون `taskCompleted:true`؛ ریشهٔ VPS ۸۹٪؛
  حذف حساب QA `qa3b_1797173270` در فرصت مناسب.
