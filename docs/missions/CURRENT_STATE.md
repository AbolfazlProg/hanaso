# CURRENT_STATE — REVIEW ROOT-FIX R4 (2026-12-10) — LIVE on production (Issue #254)

## Production: faba95d3 (PR #255) — Issue #254 — awaiting owner manual verification

مأموریت مالک 2026-12-10 «ROOT-FIX ساختار و تجربه‌ی Review» — R4 پس از انتشار Adaptive
(`fdf62d89`). شواهد پایه: حساب آزمایشی با فقط `stn-fm01-02-vocab` (۸ واژه) در
`/review/vocab` عدد **۴۸ از ۴۸** می‌دید = ۸ واژه × ۶ روش. صف حق دارد ۴۸ نوبت روش را
سرو کند؛ شمارنده‌ها نباید روش‌ها را بشمارند.

- **CP-R4-0 — ثبت و شاخه**: Issue #254 ساخته شد؛ برنچ `fix/review-primary-count-r4` از
  main @ `6855143`؛ baseline: ۱۵۴۲ تست سبز، tsc=0.
- **CP-R4-1 — قانون شمارش اصلی (کد)**: `ReviewCategoryStats.dueCards` (یک به‌ازای
  واژه/کانا/کارت legacy) + `totalDue` بر اساس آن + `totalDueTurns` به‌عنوان واحد داخلی.
  Home/Hub/دسته/nav اکنون `dueCards` می‌خوانند. Session واژگان/کانا و Review All شمارنده‌ی
  «کارت N از M» را روی **آیتم اصلی** می‌سازند (`primaryOrder`/`primaryTotal`)؛ صف همچنان
  همه‌ی روش‌ها را سرو می‌کند (§۷: منطق Scheduler دست‌نخورده).
- **CP-R4-2 — دامنه و واجدشرایطی (کد)**: `modules/vocab-srs/eligibility.ts` —
  `isVocabReviewChapter` (شروع از `first-meeting-01`)، `VOCAB_WORD_SOURCE` و
  `eligibleVocabCards` (کلمه باید در محتوای دامنه باشد و ایستگاهِ تدریس‌کننده توسط همان
  کاربر Completed شده باشد). Station route، backfill و legacy migration از همین قانون
  استفاده می‌کنند. Pg store (`listCards` + queue) قبل از هر خواندن فیلتر می‌کند؛
  در-memory twin برای unit testها permissive می‌ماند و قانون با تست pure + integration
  Pg پین شده است.
- **CP-R4-3 — کارت نوشتار (کد)**: `flipVeto` حذف شد (flip و ارزیابی در هر زمان ممکن)؛
  `data-no-flip` فقط روی Canvas، دکمه‌ی صدا، دکمه‌ی خوانش و ردیف کنترل ماند؛ کلیک
  معنی/خوانش/اسلات‌ها کارت را برمی‌گرداند. دکمه‌های اضافی پاک‌کردن/تلاش مجدد/رد کردن
  زیر Canvas حذف شدند (ضربه‌ی اشتباه خودش fade می‌شود و کاربر دوباره می‌کشد)؛ راهنمای
  ضربه باقی ماند.
- **CP-R4-4 — تست**: unit ۱۵۵۱/۱۵۵۱ سبز (۱۴۲ فایل؛ ۹ تست جدید در
  `review-primary-count` + به‌روزرسانی قرارداد ۲۴)؛ `tsc=0`؛ eslint=0؛ build سبز.
  Integration Pg جدید `vocab-eligibility.spec.ts` برای گیت تکمیل ایستگاه (در CI اجرا
  می‌شود — سندباکس PostgreSQL ندارد).
- **CP-R4-5 — انتشار و بازتست زنده**: PR #255 → CI سبز (run شامل integration Pg18) →
  squash @ `faba95d35fdad539dac65f79ac1fe0ff01f44603` → GHCR build run 48517370189 →
  backup `hanaso-pre-faba95d3…-1796896211.dump` (۵۲ TABLE DATA، sha256 `61729fb9…`) →
  pull → migrate (no-op) → swap → health اول-try: `commit=faba95d3…`.
  **بازتست زنده** (حساب QA `adapt_chk_duit2`، فقط ایستگاه‌های ۱-۲):
  - صف: dueCount=**۴۸** (نوبت روش) · distinct words=**۸**؛ Home **۸ کارت مرور** ·
    Hub **۸ کارت سرِ قرار** · `/review/vocab` **کارت ۱ از ۸** · `/review/all` **کارت ۱ از ۸**.
  - Library **۸ آیتم** (نه ۱۱) و Coverage **۸ از ۱۱** — واژه‌های ایستگاه تکمیل‌نشده مخفی.
  - DB: ۸ ردیف × ۶ facet = ۴۸ slot؛ فقط `stn-fm01-02-vocab`؛ هیچ واژه‌ی فصل اول.
  - کارت نوشتار واقعی: flip با کلیک روی معنی (اطراف Canvas) بدون نوشتن؛ Good فعال و
    ثبت شد (counter ۱→۲)؛ هیچ دکمه‌ی clear/skip زیر Canvas؛ فقط راهنمای ضربه.
  - کانجی (حساب دوم، ۲۳ ایستگاه): `イランじん` → ۴ اسلات (イ ラ ン 人)؛ خوانش مخفی +
    لمس؛ هیچ کانجی روی Front نشت نکرد. Speaking ۱۲۰×۴۸ برابر؛ Cloze ترجمه‌ی کامل.
- **وضعیت**: Issue #254 با کامنت شواهد باز ماند؛ منتظر تأیید دستی مالک.

---

# CURRENT_STATE — ADAPTIVE REVIEW SCHEDULER RELEASE (2026-12-10) — LIVE on production

## Production: fdf62d89 (PR #252) — Issue #251 COMPLETE

مأموریت مالک ۲۰۲۶-۱۲-۱۰ «مأموریت دوم: بازطراحی Adaptive Review Scheduler» — دو فاز:
Coverage (همه‌ی facetهای معتبر به‌ترتیب قانونی، tier-major بین واژه‌ها) + Adaptive
(انتخاب ضعف‌محور بین موعدها؛ FSRS موتور فواصل می‌ماند). طراحی کامل + تفاوت رفتاری +
سیاست انتقال: docs/missions/ADAPTIVE-SCHEDULER-REPORT.md.

**انتشار**: PR #252 squash @ `fdf62d8942eeda403fcf7b36f2aeb6f480a326df` (CI run 48432505832 سبز روی head a88b518: unit+integration Pg18+build+audit+smoke) → image GHCR با dispatch (run 48433463070 success) → backup `hanaso-pre-fdf62d89…-1796860015.dump` (TOC 52 TABLE DATA، sha256 b90948a1…) → pull با تطبیق digest (نکته‌ی مذاکره‌ی Accept مثل قبل: digest واقعی pull = 69aa97c5… ≠ ایندکس manifest API f26b855c… — ثبت و استفاده شد) → **migration 0015 اعمال شد (journal 15→16؛ ستون‌های facet_stats jsonb + phase در information_schema تأیید)** → swap → **health gate اول-try: commit=fdf62d89**. دیسک: ۹۵٪→۸۴٪ (ایمیج‌های قدیمی unused حذف؛ rollback anchor 46c60ff5 + جاری قبلی 150cbc89 حفظ شد).

**بازتست زنده‌ی مرورگر (A5) — حساب تازه adapt_chk_sum7x (سناریوی مالک، ایستگاه‌های ۱-۲)**:

- **Coverage زنده**: تکمیل ایستگاه واژگان → صف = ۶۶ نوبت (۱۱ واژه × ۶ facet معتبر — همه‌ی روش‌ها از ابتدا)؛ **tier-major**: همه‌ی recognitionهای واژه‌ها اول (۱۱ مدخل)، بعد listening و…؛ هیچ دو کارت هم‌واژه‌ی متوالی (۰ جفت)؛ باند coverage خالص؛ rebuild دوم = rebuild اول (قطعیت refresh).
- **س۴ زنده**: Good → stateAfter=1، due+۱۰ دقیقه، requeued همان نشست؛ Again → due+۱ دقیقه؛ بعد از ۲ دقیقه همان کارت Again **در باند steps اول صف** برگشت (جلوی coverage)؛ صف بازسازی: ۶۶→۶۴ با ترتیب حفظ‌شده و مدخل‌های سرو‌شده غایب.
- **س۱۰ زنده**: نشست Review All → برش ۳۱تایی vocab **دقیقاً head صف دسته‌ی اختصاصی به همان ترتیب** (رشته‌ی کامل برابر).
- **شمارنده‌ها یک‌منبعی**: nav badge «۸۴ نوبت» = kana(0) + vocab(65) + legacy(19) — تطبیق کامل.
- **§۵ زنده روی داده‌ی واقعی**: هر ۶۸ ردیف vocab_srs_cards ی production از مسیر کد تازه گذشتند (facet_stats ست شده، phase='coverage')؛ revlogها دست‌نخورده (۲۳ ردیف)؛ کارت‌های قدیمی ۲۰۲۶-۱۲-۰۶ facetهای تازه‌شان متریالیزه شدند؛ سوابق FSRS بدون reset.
- اسکریپت walk: scripts/adaptive-walk.ts (register/station/coverage/submit/all).

**Rollback آماده**: image قبلی 150cbc89 روی VPS موجود + الگوی sed .env → up -d؛ migration 0015 افزایشی است (دو ستون بی‌اثر برای image قدیمی) — DB در rollback دست نمی‌خورد.

- [x] CP-A0: Issue #251 + برنچ + Checkpoint (اسناد).
- [x] A1 هسته‌ی خالص scheduler + migration 0015 (facet_stats/phase) — کامیت 22b28c2
- [x] A2 storeها (enroll معتبر-محور / ensureCoverageFacets / submit با facetStats) + stats — کامیت 22b28c2
- [x] A3 reconcile (priorityOf) + all-queue (rank) + backfill (پوشش افزایشی) — کامیت 22b28c2
- [x] A4 ۱۲ سناریوی §۶ (فایل اختصاصی tests/unit/adaptive-scheduler.test.ts، س۱..س۱۲ هرکدام یک it) + کیفیت کامل: **۱۵۴۲/۱۵۴۲ واحد (۱۴۱ فایل)** · tsc=0 · eslint=0 · prettier clean · stylelint=0. Integration (Pg) در CI.
- [x] A5 PR #252 → CI سبز → GHCR → Backup (TOC تأیید) → Deploy مرحله‌ای (migration اعمال + health اول-try) → تست مرورگر واقعی Production (شواهد بالا) → SHA نهایی fdf62d89.

---

# CURRENT_STATE — REVIEW ROOT-FIX RELEASE (2026-12-10) — R3: LIVE on production

## Production: 46c60ff5 (+ 150cbc89 equal-width follow-up deploying) — Issue #247

مأموریت مالک 2026-12-10 «مأموریت اول: ROOT-FIX تجربه‌ی Review در HANASO»:

- **انتشار اصلی**: PR #248 squash @ `46c60ff5d59079f9521c05209d004620139e2e13` (CI pull_request 48355913415 سبز) → image GHCR با dispatch (run 48357482167) → backup `hanaso-pre-46c60ff5…-1796836297.dump` (TOC 305/52 TABLE DATA، sha256 2d8ffc35…) → pull با تطبیق digest رجیستری (ce4dc1f5… = manifest API GHCR) → migrate no-op → swap → **health gate اول-try: commit=46c60ff5**.
- **فالوآپ**: PR #249 (w-30 عرض دقیق دکمه‌های گفتاری — اندازه‌گیری تولید 125 vs 130px را صادر کرد) squash @ `150cbc89` → backup 8d6b0863… → digest 077a34f2… → در حال deploy مرحله‌ای (پول GHCR کند بود).
- **بازتست واقعی مرورگر (§۸) — حساب آزمایشی rootfix_chk_ez8wu (ایستگاه‌های 1-2 = دقیقاً سناریوی مالک)**:
  - **شمارنده‌ها**: یک ایستگاه ۸-واژه‌ای → kana 0 · vocab 8 · legacy 0 → **۸ همه‌جا** (Home «۸ نوبت مرور»، Hub، Review All). عدد ۲۴ در DB هم ریشه‌ای بسته شد: ردیف w/s = صفر (پیش از فیکس ۱۶+۱۶ می‌شد).
  - **Session**: شمارنده «کارت N از ۸»؛ بدون taskFa/لیبل Facet؛ flip واقعی؛ **۴ دکمه در یک ردیف** (grid-cols-4؛ عرض‌ها 154px برابر؛ ارتفاع 58.19 برابر)؛ فواصل واقعی FSRS زیر ۴ دکمه؛ submit واقعی Good → کارت جلو رفت.
  - **Review All**: همان کارت واژگان (data-vocab-card) + همان ردیف دکمه‌ها — بدون کارت زشت legacy.
  - **نوشتار (هدف کانایی)**: معنی فارسی پرامپت + دکمه‌ی اختیاری صدا؛ هیچ خوانش (خودِ پاسخ بود!)؛ دکمه‌ی راهنمای ضربه؛ اسلات‌ها؛ جواب کانا هرگز روی Front.
  - **Cloze**: ترجمه‌ی کامل بدون ماسک.
  - **موبایل 390px**: بدون overflow افقی؛ ۴ دکمه در یک ردیف (85px هرکدام)؛ فقط یک اسکرولر درونی کارت.
  - **§۲د (سناریوی کامل زنده)**: خروج → ورود واقعی (فرم لاگین) → واژه‌ی イランじん: هدف نوشتار **خودکار イラン人 شد** (۴ واحد با کانجی 人)؛ خوانش آموخته پیش‌فرض مخفی + لمس → イランじん؛ 中国人 (中 آموزش‌دیده نیست) → کل کانایی ちゅうごくじان ماند. ۱۱/۱۱ چک.
  - **مهاجرت زنده**: دو ردیف w/s ساختگی (حالت پیش از فیکس) در DB درج شد → بازدید Home → **هر دو retired (w-migrated/s-migrated) + schedule واژه‌ی kankokujin به vocab-srs حمل شد** («۹ واژه از ۱۱» در Hub) — شمارنده‌ها صادق ماندند.
- شواهد: download/review-rootfix/ (۲۳ اسکرین‌شات + report.json)؛ اسکریپت‌ها: scripts/rootfix-walk.ts (سندباکس)+ rootfix-verify.py + rootfix-flip.py.
- Rollback آماده: image 46c60ff5 روی VPS موجود + الگوی sed .env → up -d (DB در rollback دست نمی‌خورد؛ بدون migration جدید).

---

# CURRENT_STATE — REVIEW ROOT-FIX MISSION (archived R2)

## Branch: review-root-fix (from main @ 194942d) — Issue: #247

مأموریت مالک 2026-12-10 «مأموریت اول: ROOT-FIX تجربه‌ی Review در HANASO» — پیاده‌سازی کامل R2 انجام شد (کامیت‌های 6f19a3b..3c71119 روی برنچ). همه‌ی فازها:

- **§۲الف**: اسکلتون بوم همان قانون اندازه‌ی بوم واقعی را گرفت (SVG فیت-به-ارتفاع) — فلش «بوم بزرگ ظاهر و محو» بین بارگذاری/remount حذف شد.
- **§۲ب/ج**: Front نوشتار = معنی کامل فارسی (پرامپت) + دکمه‌ی اختیاری صدا (هرگز خودکار)؛ خوانش فقط برای هدفِ کانجی‌دار بالای بوم (آموخته ⇒ مخفی+لمس)؛ برای هدف کانایی هیچ خوانشی نیست (خودِ پاسخ بود)؛ دکمه‌ی «راهنمای ضربه» (hintSignal) + بازخورد زنده‌ی داوری؛ همان موتور WritingCanvas.
- **§۳**: همه‌ی دکمه‌های کارت گفتاری یک اندازه/min-width/padding/touch (h-12 min-w-30) — واژگان+کانا.
- **§۴**: ترجمه‌ی cloze کامل و طبیعی — ماسک حذف شد (fullTranslationFa).
- **§۵**: صفحه‌ی Session فقط شمارنده‌ی کوچک «کارت X از Y» + skip ریز؛ حذف: due-chip، لیبل Facet، FocusBadge روی Front، taskFa، GestureHint، KeyboardHint، هدر h1/lead بلند (هر سه صفحه فشرده شدند)؛ RatingButtons از این پس grid-cols-4 (یک ردیف در همه‌ی بریک‌پوینت‌ها) + فشرده (min-h-11/12) با فواصل واقعی FSRS زیر هر دکمه.
- **§۶**: ReviewRunner (legacy) به‌طور کامل روی Card Engine مشترک بازسازی شد — همان Shell/Flip/دست درگ/RatingButtons با فواصل واقعی FSRS (listDueWithSchedule جدید + resolveReviewCardWithContext)، Front بدون نشت (w: فقط واژه؛ s: فقط صدا؛ w-p: فقط معنی)، صوت DD-119 واقعی واژه؛ Review All حالا از یک تجربه‌ی واحد استفاده می‌کند.
- **§۷**: ریشه‌ی عدد ۲۴ بسته شد: تکمیل ایستگاه دیگر w/s legacy ثبت نمی‌کند (فقط gr/chrk/s-line/kj/kn-disc)؛ مهاجرت یک‌بارهٔ migrateLegacyWordCards (الگوی کانا؛ داخل backfill که Hub/واژگان/Review All/Home اجرایش می‌کنند)؛ ردیف‌های retired ('*-migrated') هرگز نمی‌شمارند/سرو نمی‌شوند (listDue/countDue/listCards/listDueWithSchedule هر دو پیاده‌سازی). تست طلایی: بازتولید ۲۴ → مهاجرت → ۸ در همه‌جا.
- **تست‌ها**: 1529/1529 واحد سبز (۱۴۰ فایل؛ ۵ تست جدید rootfix + ۳ runner مشترک legacy) · tsc=0 · eslint=0 · prettier clean · stylelint=0. Integration (Pg) در CI.
- گام بعد: PR → CI → GHCR → Backup → Deploy مرحله‌ای → بازتست واقعی مرورگر روی hanaso.ir (§۸: شمارنده‌ها همه‌جا ۸/۸، بدون فلش/نشت، Review All با همان کارت‌ها، چهار دکمه یک ردیف، موبایل+دسکتاپ).

---

# CURRENT_STATE — WRITING-UX RELEASE (2026-12-09) — LIVE on production

## Production: e801bb4e (image ghcr.io/abolfazlprog/hanaso:e801bb4eb425803e7e8aaf9b4c86bc856480d467 — registry digest sha256:d0c187bea9abe7957a8279f0f4a2b1d1288882b0acc8834dfec2dbf1ef9717c2)

مأموریت مالک 2026-12-09 «اصلاح UX و منطق نوشتار Review واژگان» (Issue #240) منتشر شد:

- **ریشه‌یابی** (docs/missions/WRITING-UX-ROOT-CAUSES.md — با فایل:خط): بومِ maxWidth-ثابت در وجه ارتفاع‌ثابت؛ سه مسیر نشت پاسخ در وجه نوشتار؛ هدف نوشتار همیشه از readingKana (کانجی هرگز)؛ فونت‌های ثابت ۵۶/۶۴ و ۴۰/۴۸؛ کلیدهای پشت‌کارتِ آماده ولی بلااستفاده؛ cloze بدون ترجمه؛ بدون گزینهٔ کانجی.
- **پیاده‌سازی** (PR #241 squash @ cd82171 + PR #243 @ e801bb4e): `WritingCanvas fit="face"`؛ pad کاراکتربه‌کاراکتر (خوانش=تنها راهنما، slots per-unit، remount بوم پس از هر تأیید، clear/skip همیشه در دسترس، بازخورد داوری)؛ هدف نوشتار از resolver فرمِ قانونی (قانون ران؛ FSRS دست‌نخورده)؛ نردبان فونت ۴۴/۳۶/۳۰/۲۴؛ پشت‌کارت کامل با تلفظ فارسی (نگاشت قطعی کانا→فارسی، ماژول جدید+تست طلایی) و روبی کلیک‌دار؛ ترجمهٔ cloze با ماسک معنی؛ pref `kanji_display_enabled` (migration 0014 افزایشی) + ردیف prefs سه‌تایی؛ گزارش §۸ (FACET-SELECTION-REPORT.md — بدون تغییر منطق).
- **تست‌ها**: 1521/1521 (۲۹ جدید) · tsc/eslint/prettier/stylelint صفر · CI سبز: 48300714569 (9b8b304)، 48315413107 (e9f8230)، push run 48301807882 (cd82171).
- **انتشار**: backup پیش از دیپل (TOC 305، pg_restore --list exit 0): `hanaso-pre-cd82171f…-1796819571.dump` (sha256 0ea68a5e…) و `hanaso-pre-e801bb4e…-1796824447.dump` (a73fc0cb…) → pull با تطبیق digest رجیستری از خود GHCR (gate یک‌بار DIGEST-MISMATCH امن گرفت — digest build-log با index رجیستری متفاوت بود؛ از imagetools inspect سرور resolve شد) → migrate (0014 applied؛ ستون `kanji_display_enabled` در DB تأیید) → swap web+worker → health gate اول-try: `commit=e801bb4e…`.
- **بازتست واقعی Production** (docs/missions/evidence/WRITING-UX-EVIDENCE.md + اسکرین‌شات‌های wux-01..10): سناریوی اجباری §۳ با حساب `writingux_chk` در مرورگر واقعی — ایستگاه واژگان (۱۶ کارت) → ایستگاه کانجی 人/国 با نوشتن واقعی ضربه‌ها → همان آیتم‌ها خودکار کانجی شدند (イランじん→イラン人) و مخلوط‌ها صادقانه کانایی ماندند؛ نوشتن چند-کاراکتر با پاک‌شدن بوم؛ بوم داخل قاب (موبایل ۱۶۰px، دسکتاپ ۱۶۷px — قبل از فیکس ۴px/۸۴px)؛ ماسک ترجمه؛ toggle کانجی دو-طرفه؛ preview بی‌اثر روی FSRS (history 0 قبل/بعد)؛ یک مرور واقعی با فاصلهٔ واقعی FSRS.
- نگهداری: image دو-release-قبل (ca6ad314) آزاد شد (۹۴٪→۸۹٪)؛ rollback = image 80e6b76 موجود + الگوی sed/up؛ workflow رسمی production-deploy.yml همچنان در SSH fail است (مسیر عملی همان updater مرحله‌ای مستند) — باز برای مالک.
- زیرساخت باز: `learn.kotodama.ir` (87.107.129.210) TCP-dead از همهٔ نقاط؛ مبنای تست/انتشار `hanaso.ir`.

---

# CURRENT_STATE — WRITING-UX MISSION (بایگانی CP-W1)

## Branch: writing-ux (from main @ 80e6b76) — Issue: #240

## Mission (owner 2026-12-09 — «مأموریت: اصلاح UX و منطق نوشتار Review واژگان») — CP-W1

وضعیت واقعی هنگام شروع: main @ `80e6b76a32fc6691591dd0d9df03979672408d32` (PR #239 REVIEW-STABILITY، merge 2026-12-09 09:26 UTC، CI سبز run 48269568005)؛ Production سالم روی همین commit (`https://hanaso.ir/api/health` مستقیم از بیرون OK — commit/uptime واقعی برگرداند)؛ web+worker healthy؛ حساب آزمایشی موجود از مأموریت قبلی: `agent_deploy_chk`. یادداشت زیرساخت: دامنهٔ قدیمی `learn.kotodama.ir` (87.107.129.210) از همهٔ نقاط (سندباکس، GitHub runner، خودِ VPS) در سطح TCP بی‌پاسخ است؛ مبنای تست طبق دستور مالک `hanaso.ir` است و این مورد برای مالک باز می‌ماند.

ثبت شده تا CP-W1:

- Issue پیگیری مأموریت: #240 (چک‌لیست کامل §۲..§۱۰).
- Branch: `writing-ux` از main @ 80e6b76 ساخته شد؛ این کامیت = Checkpoint پیش از هر تغییر کد.

نقشهٔ فازها (در CP-W4/W5 اجرا شد — سابقهٔ کامل در CHECKPOINT_LOG):

- **F1 ریشه‌یابی**: مؤلفه نوشتار واژگان، کارت Front/Back، word-form resolver موجود (#239)، جملهٔ cloze، و مسیر دادهٔ Back — با خواندن واقعی کد و بازکردن سایت؛ خروجی: سند ریشه‌یابی.
- **F2 پیاده‌سازی مرحله‌به‌مرحله**: §۲ (بوم درون قاب + کاراکتربه‌کاراکتر + پاک‌سازی بوم + پیشرفت)، §۲ج/§۳ (حذف لو رفتن پاسخ + کانجی سیستمیک روی تکمیل واقعی ایستگاه)، §۴ (فونت/ابعاد)، §۵ (پشت کارت کامل از دادهٔ واقعی)، §۶ (ترجمهٔ فارسی جمله)، §۷ (گزینهٔ کانجی در تشخیص/گفتاری) — هر مرحله commit+push.
- **F3 گزارش §۸**: تحلیل Scheduler/Facet Selection بدون هیچ تغییر کد.
- **F4 انتشار**: CI → PR → Merge → GHCR → Backup+Rollback-proof → Deploy → بازتست واقعی روی Production (موبایل+دسکتاپ).

---

# CURRENT_STATE — REVIEW-STABILITY RELEASE (2026-12-09)

## Branch: review-stability (from main @ c9fc353)

## Mission (owner 2026-12-09 — «مأموریت نهایی: تکمیل REVIEW-STABILITY و انتشار روی Production»)

حالت واقعی هنگام تحویل: برنچ/کامیت‌های مأموریت قبلی (f33c627/06bbc52) در هیچ نقطه‌ای وجود نداشتند — نه روی GitHub، نه روی VPS (کاوش کامل: API برنچ‌ها/کامیت‌ها/PRها/فورک‌ها، همهٔ کلون‌های VPS با git cat-file، reflog/stash). سندباکس قبلی بازیافت شده بود و کلون محلی (hrepo) خالی مانده بود. بر پایهٔ گزارش تفصیلی همان مأموریت، پیاده‌سازی کامل روی main @ c9fc353 بازسازی شد و همهٔ ادعاها با تست واقعی دوباره اثبات شد:

- **Lag (§1)**: `listDueQueueWithCount` در هر دو store — یک اسکن → صف + شمار واقعیِ بدون کپ (+ prefs واژگان). صفحات /review/kana و /review/vocab و هر دو route صف یک‌اسکانی شدند (اسکن ۴→۲). `resolveReviewStats` کاملاً موازی (خروجی بیت‌به‌بیت یکسان). مهاجرت legacy کانا با probe ارزان بیرون از tx. stroke sheet با memo فرایند-سطحی (نبودِ فایل هم کش می‌شود).
- **ابعاد کارت (§2)**: یک جفت توکن `--review-card-w/h` (26rem→sm 28rem→md 32rem؛ ارتفاع ثابت هر breakpoint: clamp(16rem,100dvh−18.5rem,23rem)/28rem/31rem) + `ReviewCardShell` به‌عنوان نقطهٔ مصرف یگانه؛ ردیف grid کارت = جعبهٔ ثابت، هر دو وجه fill 100%، یک اسکرول درونی (justify-center-safe + touch-action:pan-y)، قاب و ردیف ارزیابی ثابت. کلاس‌های max-w مستقل سطح حذف شدند.
- **Resolver کانجی (§3)**: `modules/vocab-srs/word-form.ts` — مرکزی و قابل‌استفادهٔ مجدد؛ جداسازی خوانش با `alignBaseToReading` خودِ رجیستری (یک منبع با قانون روبی)، داوری per-kanji در واحد «ران» (ترکیب مخلوطِ غیرقانونی ممنوع — 中国人 ناتمام → ちゅうごくじん، هرگز ちゅう国人)، فوریگانا برای خوانش نیاموخته، بدون حدس: خوانش مرکبِ نیاموخته (にほん) → کل واژه روی شکل امن کانایی + گزارش شکست برای audit محتوا. زنجیرهٔ واقعی روز۱→روز۳ با تست پین شد (§11).
- **Invalidate (§3)**: `invalidateLearnerJa()` — پاک‌سازی cache مرورگر (۵ دقیقه) + refetch فوری در هر دو مسیر موفق completion (station-runner + anchor-dialogue)؛ سمت سرور resolveها per-request هستند.
- **Preview (§4)**: هر ۶ فاست تب دارد؛ introduced → کارت زندهٔ runner واقعی؛ قابل‌تولید ولی introduced نشده → «قالب آینده» با یادداشت صادقانه؛ غیرقابل‌تولید → تب disabled با دلیل (نوشتن خاموش / گفتاری خاموش / صوت مستقل ندارد). عنوان لیست و کشو = displayTerm شخصی‌سازی‌شده. اثبات بی‌نویسندگی preview (بدون POST) پین شد.
- **تست‌ها**: 1492/1492 (135 فایل) — ۲۸ تست جدید در ۵ فایل (vocab-word-form ۱۱، review-queue-single-scan ۳، review-card-geometry ۴، vocab-library-preview ۷، learner-ja-invalidation ۳). tsc=0 · eslint 0 · prettier clean · stylelint 0.
- **Baseline Performance (Production قبل از این release، ۵ اجرا)**: /review/kana ~110ms TTFB · /review/vocab ~123ms · /library ~275ms · GET kana/queue ~25ms · vocab/queue ~31ms — جدول پس از deploy با همان probe تکمیل می‌شود.
- شواهد ابعاد در مرورگر واقعی: docs/missions/evidence/review-stability-card-dimensions.json (۲۰ سناریو × ۲ viewport؛ جعبهٔ کارت کاملاً ثابت).

---

# CURRENT_STATE — Review-Unify RELEASE (2026-12-08) — LIVE on production

## Production: ca6ad314 (image ca6ad314faaed8d0bc25df7506cf6185671bd7ee — digest sha256:b22306f29a950ab29bf02e5040966145946c40010e7108b455d12a47d5b18d3d)

- PR #238 squash-merged به main @ ca6ad314 (2026-12-08 19:52 UTC)؛ CI روی head acbce6fa سبز (run 48138848466: format/lint/typecheck/test/integration/build/audit/smoke + compose smoke — هر دو success؛ job image→GHCR طبق طراحی dispatch-only در run وابسته به PR skip شد).
- Image رسمی با dispatch مخزن ساخته شد: build-ghcr روی SHA ادغام (run 48147284443، success؛ GHCR smoke = HEALTH OK) → `ghcr.io/abolfazlprog/hanaso:ca6ad314faaed8d0bc25df7506cf6185671bd7ee` — digest بین push-log و pull روی VPS تطبیق شد.
- Backup پیش از deploy: `/opt/backups/hanaso-pre-ca6ad314faaed8d0bc25df7506cf6185671bd7ee-1796759617.dump` (pg_dump -Fc، 177310 bytes، TOC 294 entries تأییدشده، sha256 c14486255a673ccee142b0f447de2e330a8b992ff6afa8eadedc8a411d37fd8b).
- Migration 0013 (additive: `vocab_writing_prefs.speaking_enabled`) اعمال شد — journal drizzle = 14؛ اجرای دوباره migrate بدون خطا (idempotent بودن عملاً اثبات شد)؛ ستون در DB تأیید شد (default true، NOT NULL).
- Deploy مرحله‌ای دستی با همان الگوی اثبات‌شده release قبلی (`/opt/deploy-c596d28.sh`): env swap → pull web+worker → migrate one-shot → `up -d web worker` → health gate از اولین try سبز: `commit=ca6ad314…، version=1.1.0-hanaso33-r11`.
- سلامت: Tier1 loopback:3100 OK؛ Tier2b عمومی https://hanaso.ir OK؛ /api/ready دیتابیس OK (PG 18.6)؛ صفحات /، /review، /review/kana، /review/vocab، /review/all، /library، /auth/login همگی 200؛ web/worker healthy؛ پیام‌رسان‌ها و postgres/pgbouncer دست‌نخورده (worker cron‌ها بالا).
- تست Production با حساب آزمایشی `agent_deploy_chk`: ثبت‌نام OK؛ toggle گفتاری رفت‌وبرگشت OK (مسیر واقعی migration 0013: route → store → ستون جدید)؛ صف‌های kana/vocab و libraryها envelope سالم و صادقانه (حساب تازه = صف خالی)؛ `/api/review/queue` = FSRS-6 integrated.
- Rollback آماده بود و لازم نشد: image c596d281 روی VPS موجود + الگوی `sed .env → up -d web worker` (DB در rollback هرگز دست نمی‌خورد؛ migration افزایشی برای image قدیمی بی‌ضرر است).
- محدودیت صادقانه: رفتار ژستی/DOM کارت در مرورگر Production را مالک با چک‌لیست زیر می‌بیند (محیط release به hanaso.ir از بیرون دسترسی مرورگر ندارد)؛ فواصل واقعی FSRS زیر دکمه‌ها برای یادگیرنده با پیشرفت واقعی نمایش داده می‌شود — پوشش موجود: تست‌های CI + هارنس قبلی (۲۴ اسکرین‌شات، اثبات ۳۵/۳۵).
- نگهداری: دو image قدیمی‌تر (36748c52، ba29d322) برای آزادسازی دیسک حذف شدند (89% → 78% قبل از pull)؛ workflow رسمی production-deploy.yml همچنان در مرحله SSH fail می‌شود (exit 255) — مسیر عملی deploy همان updater دستی مرحله‌ای است (این مورد برای مالک باز است).

---

# CURRENT_STATE — Review Unify Mission (updated live)

## Branch: review-unify (from main @ c596d28) — commits f87977a / c59097a

## Scope (owner mission 2026-12-08 — «بازگرداندن یکپارچگی Review واژگان با سیستم اصلی کانا»)

- مرجع سالم: kana-review-runner در HEAD = V9/V10 (#236) دست‌نخورده — Restore کانا لازم نبود.
- گزارش اختلاف ۱۴ ناحیه‌ای: docs/missions/VOCAB-CARD-ENGINE-DIFF.md.
- اجرا: موتور کارت کانا VERBATIM → components/review-card/ (۴ فایل kit)؛ runner واژگان بازسازی روی همان موتور با ۶ فاست؛ preview = runner واقعی؛ کانجی شخصی‌سازی‌شده با Registry؛ فواصل واقعی FSRS؛ speaking اختیاری با gate صوت.
- ریشه‌یاب‌های جدید: cloze مردهٔ #237 (chapter.dialogue ناموجود) + استاب previewIntervals — هر دو فیکس شد.
- migration 0013 additive (speaking_enabled). تست‌ها 1464/1464، tsc/lint سبز، اثبات هویت کانا 35/35.
- push/PR: BLOCKED (بدون credential مجاز) — کامیت‌ها محلی روی review-unify.

---

# CURRENT_STATE — Review Root-Fix Mission (updated live)

## Branch: vocab-review (from v10-review-library @ ba29d32)

## Baseline: image 36748c5 live (built 2026-12-08 09:12 on VPS), branch NOT pushed before this mission

## Previous mission state: r0 vocab-srs + bugfixes A-D (کانا/واژگان SRS زنده، سند قبلی در git history)

## Scope (owner mission 2026-12-08 — «رفع ریشه‌ای Review + تکمیل Review Hub»)

1. ورود خودکار واژگان + Backfill کنترل‌شده idempotent.
2. Review Hub واقعی: Review All + دسته‌ها (کانا/واژگان فعال؛ کانجی/گرامر/عبارت صادقانه به‌زودی) + Library.
3. صف/session ریشه‌ای: reconcile با وضعیت واقعی Scheduler، کارت X از Y صادق، ثبت idempotent.
4. یک‌منبعی‌سازی شمارنده‌ها (stats.ts + مرز روز ۰۴:۰۰ تهران).
5. توضیح واقعی FSRS در Hub؛ Library دودسته‌ای read-only با پیش‌نمایش.
6. تست‌های الزامی ۱۵ سناریو + CI + deploy با backup/rollback.

## Root causes (full evidence): docs/missions/REVIEW-ROOT-CAUSES.md — R1..R7

## Decisions

- stats.ts = تنها منبع آمار مرور؛ nav/Home/Hub/session/Library از آن می‌خوانند. واحدها: dueTurns (نوبت facet) ≠ cardsTotal ≠ todayReviewed.
- reconcileSession به هر سه store (kana/vocab) + all-store اضافه می‌شود؛ ensureSession برای ساخت اولیه می‌ماند؛ صفحات reconcile را در load صدا می‌زنند.
- Review All: جدول جدید review_all_sessions (migration 0012) — مستقل از sessionهای دسته‌ای تا تداخل نکند؛ صف مشترک با kind tags؛ runner یکپارچه با embedded mode روی runnerهای موجود (بدون کپی رندر کارت‌ها).
- Backfill: modules/review/backfill.ts — استگاه‌های completed از station_progress (روش جدید listForUser) → واژه‌های vocab-card/kana-card همان استگاه → enroll idempotent؛ رویداد learning_event با source=backfill؛ از /api/review/backfill + hub/vocab page (best-effort) اجرا می‌شود.
- Legacy FSRS cards در Review All به‌عنوان kind:'legacy' وارد صف مشترک می‌شوند (دستهٔ فعال واقعی) — بدون ساخت کارت جعلی.
- Deploy: CI روی main image را در GHCR می‌سازد (tag=SHA)؛ update-hanaso.sh حالت HANASO_PREBUILT_IMAGE=1 می‌گیرد (pull به‌جای build روی VPS) با همان backup/health-gates/rollback. پیش‌فرض رفتار قدیمی دست‌نخورده.

## Done

- [x] کشف کامل + شواهد DB/code
- [x] REVIEW-ROOT-CAUSES.md
- [x] checkpoint docs (این فایل + CHECKPOINT_LOG + OWNER_CHECKLIST)

## Next

- [ ] stats.ts + store extensions (countReviewsSince/listForUser)
- [ ] reconcileSession (pure + 3 stores)
- [ ] backfill module + endpoint
- [ ] migration 0012 + all-store
- [ ] all-queue + /review/all page + runner + embedded modes
- [ ] hub rebuild + nav fix + home via stats
- [ ] library vocab feed + tabs
- [ ] fa.ts keys
- [ ] tests (unit + integration) + build green
- [ ] PR → CI → deploy (prebuilt image) → live verification
