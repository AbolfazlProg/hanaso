# CURRENT_STATE — CONTENT-STUDIO CH02 AUTHORING PACK (2026-12-09) — بستهٔ Export تحویل شد؛ در انتظار بازنویسی مالک/مدل خارجی

## Branch: content-studio-ch02 (from main @ 194942d) — Issue: #245

مأموریت مالک 2026-12-09 «آماده‌سازی و بازطراحی محتوای فصل دوم HANASO با Content Studio» — فاز Export کامل شد؛ **هیچ محتوایی بازنویسی/اعمال/منتشر نشده**. گام بعدی = تحویل بسته به مالک برای مدل نویسندهٔ فارسی؛ سپس اعتبارسنجی نسخهٔ بازگشتی با همین زیرساخت (گام ۵..۹ مأموریت).

- منبع حقیقت تألیف: `apps/web/src/modules/curriculum/content/` (ADR-008 content-as-code) + `apps/web/src/modules/dialogue/content/dialogue.first-meeting-01.yaml` + مانیفست‌های صوت + `kanji/n5-reference.ts`. پلن YAML فصل (`content/lesson-engine/plans/first-meeting-01.plan.yaml`) فقط مرجع جانبی است (phaseStatus: extracted — با کد runtime هم‌گام نیست؛ مثلاً canDo آن «۱۴ نوبتی» و کد «۱۳ خطی»).
- وضعیت شروع: main @ `194942d310e1d83983cb27d2d3b479f172a9bf40` (PR #244 — رکورد انتشار WRITING-UX)؛ Production سالم روی `e801bb4e` (health مستقیم از بیرون OK). مأموریت قبلی WRITING-UX کامل منتشر شده (بایگانی در همین فایل).
- **تحویل نهایی بسته**: `ops/content-studio/ch02/pack/` — `README.md` (دستورالعمل مدل) + `manifest.md` (gitCommit `cad10a7`/sourceDigest/registryDigest `ce276228`/payloadDigest) + ۲۳ فایل ایستگاه + ۸ فایل مرجع (واژگان/گرامر/عبارت/کانجی/مکالمه/صوت/نقشهٔ دانش/بانک تسلط) + فایل تجمیعی `HANASO-CHAPTER-02-CONTENT-PACK.md` (~۷.۲k خط با نشانه‌های `SECTION` برای شکافتن ماشینی). شمارش از کد: ۲۳ ایستگاه / ۹۷ سؤال (۸۵ practice + ۱۲ mastery) / ۱۱ واژه / ۵ گرامر / ۸ عبارت / ۲ کانجی / ۱۳ خط مکالمه / ۱۴ صوت خط + ۱۱ صوت مستقل واژه.
- **اعتبارسنجی**: `validate-pack.ts` (مسیر dir یا فایل تجمیعی) — بازسازی payload از YAML + گیت‌های واقعی `runEqa` (همه‌ی EQA + معافیت‌ها + صوت commit‌شده) روی فصل بازسازی‌شده؛ نتیجه روی بستهٔ سالم: `IMPORT-READY`، صفر خطا، round-trip keep-محض = **byte-identical با payload زندهٔ مخزن** (apply = صفر تغییر). تست ضد دستکاری/نسخهٔ قدیمی/سؤال گم‌شده/نوع اختراعی/MCQ<3/نردبان بازخورد ناقص/پیش‌نیاز نقض — همگی در `tests/unit/content-pack.test.ts` (۱۸ تست) و در CI.
- **تست کامل**: سوئیت کامل ۱۵۳۹/۱۵۳۹ سبز · tsc=0 · eslint=0 (استثنای محدودِ `scripts/**` برای no-explicit-any در ابزار آفلاین) · prettier clean (`ops/content-studio/**` تولیدی ignore شد) · CI روی برنچ سبز (run مربوط در CHECKPOINT_LOG).
- **رندر RTL/ژاپنی موبایل+دسکتاپ روی Production واقعی** (`hanaso.ir`، حساب آزمایشی `contentchk1`): journey فصل ۰۲ + ایستگاه anchor (player دو‌زبانه) + ایستگاه گرامر (خط‌آموزی دوزبانه + جدول ساختار LTR درون RTL + سؤال word-order با chips) — ۱۱ اسکرین‌شات در `download/content-studio-ch02/render-check/`. هیچ overflow/bidi شکسته دیده نشد؛ ارقام فارسی/روماجی/فوریگانا درست.
- محدودیت فعال: مدل خارجی فقط محتواست؛ شناسه‌های سیستمی/روابط Registry/پیش‌نیازها محافظت‌شده‌اند؛ صوت روی VPS/Production ممنوع.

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
