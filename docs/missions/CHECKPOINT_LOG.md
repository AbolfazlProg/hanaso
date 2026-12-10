# CHECKPOINT_LOG — مأموریت «ADAPTIVE REVIEW SCHEDULER» (Issue #251)

## CP-A5 — 2026-12-10 — انتشار + بازتست زنده‌ی Production — مأموریت کامل شد

- PR #252 (head a88b518): CI سبز (run 48432505832 — unit+integration Pg18+build+audit+smoke؛ سه دور CI: lockfile قالب pnpm-9 که بطور عاری بازنویسی شده بود → برگردانده شد؛ فرمت جدول §۷). Squash → main @ `fdf62d89`.
- GHCR dispatch (run 48433463070 success) → digest رجیستری: ایندکس f26b855c… اما pull واقعی 69aa97c5… (مذاکره‌ی Accept — همان پدیده‌ی CP-R4؛ digest pull مبنا شد).
- دیسک VPS ۹۵٪ → پاکسازی ایمیج‌های unused (e801bb4e + 80e6b76a حذف؛ 150cbc89 جاری + 46c60ff5 rollback حفظ) → ۸۴٪.
- Backup پیش از deploy: hanaso-pre-fdf62d89…-1796860015.dump (TOC 52 TABLE DATA داخل کانتینر؛ sha256 b90948a1…).
- Deploy مرحله‌ای: digest gate پاس → **migration 0015 اعمال (journal 15→16؛ facet_stats jsonb + phase text در information_schema)** → swap → health gate اول-try: commit=fdf62d89 (DEPLOY-OK).
- **بازتست زنده (حساب تازه adapt_chk_sum7x — سناریوی مالک ایستگاه ۱-۲، ثبت‌نام بدون rate-limit)**: Coverage زنده ۶۶ نوبت (۱۱×۶) با tier-major کامل و صفر جفت هم‌واژه‌ی متوالی + قطعیت rebuild؛ Good/Again واقعی (stateAfter=1، due دقیقه‌ای، requeued)؛ کارت Again بعد از ۲ دقیقه در باند steps اول صف برگشت؛ Review All → برش vocab = head صف دسته رشته‌به‌رشته؛ شمارنده‌ی nav ۸۴ = kana 0 + vocab 65 + legacy 19؛ §۵ روی داده‌ی واقعی: هر ۶۸ کارت migration خورده (facet_stats/phase)، revlogها ۲۳ ردیف دست‌نخورده، کارت‌های ۲۰۲۶-۱۲-۰۶ facetهای تازه متریالیزه.
- اسکریپت walk: scripts/adaptive-walk.ts — register/station/coverage/submit/all (CSRF: origin/referer لازم).
- Rollback: آماده (150cbc89 موجود؛ migration افزایشی — بی‌اثر برای image قدیمی). استفاده نشد.
- Issue #251 با نتیجه‌ها بسته می‌شود؛ SHA نهایی production: **fdf62d89**.

## CP-A4 — 2026-12-10 — ۱۲ سناریوی §۶ + دروازه‌های کیفیت کامل (A4 بسته شد)

- ادامه از CP-A0 (جلسه‌ی قبل قطع شد): هسته (A1+A2+A3) در کامیت 22b28c2 روی برنچ بود — کلون تازه، وابستگی‌ها نصب، راستی‌آزمایی مستقل از صفر.
- **فایل اختصاصی ۱۲ سناریو**: `apps/web/tests/unit/adaptive-scheduler.test.ts` — س۱..س۱۲ مطابق متن مالک، هرکدام یک it مستقل (جدول کامل اثبات‌ها در §۷ سند گزارش). ۱۱/۱۲ در اجرای اول؛ ۴ اصلاح ادعای تست (نه کد): حساب dueCount با writing خاموش (۵+۴)، بازگشت فاست در FAR بدون قید باند (Good از New → Learning Steps می‌ماند)، ضعف شنیداری با Hard در state=2 (Again → Relearning می‌برد)، هم‌واژه‌ی متوالی فقط در دنباله‌ی ته‌صف مجاز (هیچ واژه‌ی دیگری برای interleave نمانده).
- **پروب‌های واقعی FSRS** (پیش از تست): New+Good/Hard → state=1 (due دقیقه‌ای)؛ New+Easy → state=2 (due~۸ روز)؛ از state=2: Hard→Review می‌ماند (~۹ روز)، Again→Relearning(state=3) — همه در باندها بازتابیده.
- **کیفیت**: واحد ۱۵۴۲/۱۵۴۲ (۱۴۱ فایل؛ +۱۲) · tsc=0 · eslint=0 (یک prefer-const در تست قبلی اصلاح) · prettier clean (۷ فایل بازفرمت) · stylelint=0. Integration (Pg) در CI.
- اسناد به‌روز: CURRENT_STATE (A1-A4 تیک) + گزارش §۷ در ADAPTIVE-SCHEDULER-REPORT.
- گام بعد (A5): commit+push → PR → CI → GHCR → Backup → Deploy مرحله‌ای → تست مرورگر واقعی Production → SHA نهایی.

## CP-A0 — 2026-12-10 — شروع مأموریت (برنچ feat/adaptive-review-scheduler، پیش از هر تغییر کد)

- وضعیت واقعی: main @ 2b0a427 (سند ROOT-FIX #250)؛ Production https://hanaso.ir سالم روی 150cbc89 (health: commit/DB OK از VPS loopback). مبنای تست = فقط hanaso.ir.
- Issue #251 ثبت شد با چک‌لیست کامل مأموریت (دو فاز Coverage/Adaptive + §۲..§۷).
- برنچ feat/adaptive-review-scheduler از main @ 2b0a427 ساخته شد. تغییر کد در CP-A0: صفر (فقط اسناد مأموریت).
- سند طراحی/گزارش تفاوت رفتاری/سیاست انتقال: docs/missions/ADAPTIVE-SCHEDULER-REPORT.md.
- برنامه: A1 هسته‌ی خالص scheduler (سه باند + facet_stats) → A2 storeها/stats → A3 reconcile/all-queue/backfill → A4 تست‌ها/کیفیت/integration → A5 PR→CI→GHCR→Backup→Deploy→تست مرورگر واقعی.

---

# CHECKPOINT_LOG — مأموریت «REVIEW ROOT-FIX» (Issue #247)

## CP-R4 — 2026-12-10 — تحویل نهایی مأموریت

- فالوآپ 150cbc89 (عرض دقیق دکمه‌های گفتاری w-30) منتشر شد: DEPLOY-OK، health اول-try، digest gate پاس (نکته: digest رجیستری با Accept درست = e37f8770 — مذاکرهٔ چندگانه Accept digest دیگری می‌دهد؛ ثبت شد).
- بازتست نهایی روی 150cbc89: D9 برطرف شد (عرض‌ها [120] برابر)؛ ثبات متقاطع شمارنده‌ها: Home=Hub=Review All=۲۹، دستهٔ واژگان=صف=۱۰.
- محدودیت زنده: rate-limit ثبت‌نام (429) مانع حساب تازهٔ دیگر در ساعت جاری شد — سناریوی «یک ایستگاه = ۸ همه‌جا» روی همین release با حساب rootfix_chk_ez8wu قبلاً ثبت و در CP-R3 بایگانی است؛ کد شمارنده در #249 دست‌نخورده بود (فقط عرض دکمه).
- OWNER_CHECKLIST بازنویسی شد؛ Issue #247 با نتیجه‌ها بسته می‌شود.

## CP-R3 — 2026-12-10 — انتشار + بازتست کامل §۸ روی Production (PR #248/#249)

- انتشار اصلی 46c60ff5: backup TOC 305 → digest gate → health اول-try. فالوآپ 150cbc89 (عرض دقیق دکمه‌های گفتاری) پس از اندازه‌گیری زنده بازگشت (125/130px) — در حال deploy (پول GHCR کند).
- بازتست مرورگر زنده با rootfix_chk_ez8wu (سناریوی دقیق مالک — فقط ایستگاه 1-2): شمارنده‌ها ۸ همه‌جا؛ عدد ۲۴ در DB صفر w/s؛ ۴ دکمه یک ردیف با فواصل FSRS؛ Review All همان کارت‌ها؛ نوشتار بدون نشت (معنی+صدای اختیاری+راهنوی ضربه)؛ cloze کامل؛ موبایل بدون overflow/اسکرول تودرتو؛ §۲د flip زنده ۱۱/۱۱ (ایران‌جین→イラン人 با خروج/ورود مجدد؛ 中国人 کانایی ماند)؛ مهاجرت زنده w/s → retired + carry.
- شواهد: download/review-rootfix/ (۲۳ اسکرین‌شات + report.json).

## CP-R2 — 2026-12-10 — پیاده‌سازی کامل §۲..§۷ + کیفیت کامل (برنچ review-root-fix)

- کامیت‌ها: bccbe0a (§۲الف اسکلتون) / bccbe0a (§۲ب/ج/۳/۴ faces) / ff9ee8a (§۵ slim) / fc765dd (§۶ legacy روی Card Engine مشترک) / d502f1a (§۷ ریشه‌ی ۲۴) / 3c71119 (دروازه‌های کیفیت).
- شواهد تست: 1529/1529 واحد · tsc=0 · eslint=0 · prettier clean · stylelint=0 · تست طلایی «۲۴→۸» در tests/unit/review-counters-rootfix.test.ts.
- ریز تغییرات فایل: writing-canvas.tsx (اسکلتون fit-aware) · vocab-review-runner.tsx (پد نوشتار: معنی+صدا+خوانش قانون‌دار+راهنما؛ دکمه‌های گفتاری یکنواخت؛ cloze کامل) · kana-review-runner.tsx (گفتاری یکنواخت + حذف کروم) · session-frame.tsx (شمارنده‌ی ریز فقط) · rating-buttons.tsx (grid-cols-4 فشرده) · review-runner.tsx (بازسازی کامل روی موتور مشترک) · card-engine.tsx (surface legacy) · item-registry.ts (previewIntervals + صوت DD-119 + resolveReviewCardWithContext) · review-store.ts (listDueWithSchedule + فیلتر retired) · vocab-srs/store.ts (migrateLegacyWordCards هر دو پیاده‌سازی) · backfill.ts (اجرای مهاجرت) · station/route.ts (بدون enroll w/s) · page.tsx (Home هم backfill) · صفحات سه‌گانه فشرده.
- گام بعد: PR → CI → GHCR → Backup → Deploy → بازتست §۸ روی Production.

## CP-R1 — 2026-12-10 — ریشه‌یابی کامل (R1) — بدون تغییر کد

- سند: docs/missions/REVIEW-ROOTFIX-ROOT-CAUSES.md — همه‌ی موارد با فایل:خط.
- یافته‌های کلیدی: ۱) اسکلتون بوم عرض-محور است ولی بوم فیت-به-ارتفاع — فلش «بوم بزرگ و محو» بین بارگذاری/remount؛ ۲) Front نوشتار همیشه خوانش را نشان می‌دهد (برای هدف کانایی = خودِ پاسخ) و معنی/صدا ندارد؛ ۳) cloze معنی را ماسک می‌کند (مأموریت: کامل)؛ ۴) RatingButtons موبایل ۲×۲ است نه یک ردیف؛ ۵) legacy ReviewRunner هرگز روی Card Engine مشترک نرفت (کارت‌های زشت در Review All)؛ ۶) **عدد ۲۴ = ۸ vocab-srs + ۱۶ legacy w/s (دومین‌گانی enroll در همان تکمیل ایستگاه)** + ردیف‌های migrated هرگز فیلتر نمی‌شوند؛ ۷) دکمه‌های کارت گفتاری عرض‌های ناهمگن.
- برنامه اصلاح (مرحله‌ها A..J) در todo ثبت شد؛ هر مرحله commit+push مستقل.

## CP-R0 — 2026-12-10 — شروع مأموریت (برنچ review-root-fix، پیش از هر تغییر کد)

- وضعیت واقعی: main @ 194942d؛ Production https://hanaso.ir سالم روی e801bb4e (health: commit/uptime واقعی؛ /api/ready DB OK). مبنای تست = فقط hanaso.ir.
- Issue #247 ثبت شد با چک‌لیست کامل مأموریت (§۱ مدیریت، §۲ الف-د نوشتار، §۳ Speaking، §۴ Cloze، §۵ UI مرور، §۶ Review All یکپارچه، §۷ شمارنده‌ها/عدد ۲۴، §۸ تست و تحویل).
- برنچ review-root-fix از main @ 194942d ساخته شد. تغییر کد در CP-R0: صفر (فقط اسناد مأموریت).
- برنامه: R1 ریشه‌یابی با خواندن واقعی کد (writing-canvas، vocab-review-runner، card-engine، all-queue، stats) + راستی‌آزمایی روی تولید → R2 پیاده‌سازی مرحله‌به‌مرحله → R3 تست/CI → R4 انتشار/بازتست.

---

# CHECKPOINT_LOG — مأموریت «REVIEW-STABILITY» (تثبیت تجربهٔ Review)

## CP-W5 — 2026-12-09 — انتشار روی Production + بازتست واقعی (PR #243، e801bb4e)

- PR #242 تعارض داشت (برنچِ re-push شده تاریخچهٔ pre-squash داشت) → بسته شد؛ برنچ تازه `writing-ux-2` از main + cherry-pick فیکس → PR #243 → CI dispatch 48315413107 سبز → squash @ `e801bb4eb425803e7e8aaf9b4c86bc856480d467`.
- Image رسمی: dispatch build-ghcr روی SHA ادغام (run 48316706123، HEALTH OK) → tag `ghcr.io/abolfazlprog/hanaso:e801bb4e…`، digest index رجیستری (imagetools inspect روی VPS) `sha256:d0c187be…`. یادداشت: dispatch قبلی با sha خالی روی tip قدیمی راه افتاده بود → cancel شد (48315297035).
- Backup پیش از دیپل: `hanaso-pre-e801bb4e…-1796824447.dump` (TOC 305، pg_restore exit 0، sha256 a73fc0cb…).
- Deploy مرحله‌ای: digest gate پاس (بعد از resolve digest رجیستری) → migrate no-op → swap → **health gate اول-try**: `commit=e801bb4e…` — DEPLOY-OK.
- بازتست واقعی مرورگر روی تولید: سناریوی اجباری §۳ کامل (ایستگاه واژگان → ایستگاه کانجی با نوشتن واقعی → همان آیتم کانجی شد)، بوم داخل قاب موبایل ۱۶۰px/دسکتاپ ۱۶۷px، ماسک ترجمه، toggle کانجی، preview بی‌اثر (history 0)، یک مرور واقعی FSRS — شواهد: evidence/WRITING-UX-EVIDENCE.md.
- Issue #240 با نتیجه‌ها به‌روز و بسته شد.

## CP-W4 — 2026-12-09 — پیاده‌سازی کامل §۲..§۸ + PR (برنچ writing-ux)

- §۲الف: `fit="face"` (بوم height-driven) + pad flex-ارتفاع‌آگاه — بوم هرگز از وجه ثابت کارت بیرون نمی‌زند.
- §۲ب: کاراکتربه‌کاراکتر واقعی — خوانش بالای بوم، اسلات‌های per-unit (کاراکتر پذیرفته‌شده کوچک در جایگاه خودش)، remount بوم پس از هر تأیید (beat ۷۰۰ms)، پاک‌کردن/رد کردن همیشه در دسترس، بازخورد زندهٔ داوری ضربه‌ها.
- §۲ج: هر سه مسیر نشت حذف شد (جعبهٔ گلیف واحد، فهرست گلیف‌ها، mode guided→free)؛ Front فقط خوانش را نشان می‌دهد.
- §۳: هدف نوشتار از فرم قانونی یادگیرنده (word-form resolver) — روزِ تکمیل ایستگاه، همان Item کانجی می‌نویسد؛ قانون ران حفظ؛ kind:'kanji' per-unit؛ FSRS/سابقه دست‌نخورده.
- §۴: نردبان اندازهٔ واژه (۴۴/۳۶/۳۰/۲۴px) در تشخیص/گفتاری/پشت؛ JaBlock حالا data-_/aria-_ را forward می‌کند (باگ واقعی: اسناد DOM قبلاً drop می‌شدند).
- §۵: پشت کارت کامل — خوانش+روماجی+تلفظ فارسی (ماژول جدید، نگاشت قطعی)، روبی per-learner با کلیک برای آموخته‌ها، ترجمهٔ فارسی زیر هر خط ژاپنی؛ دادهٔ ناموجود صادقانه غایب.
- §۶: ترجمهٔ فارسی جملهٔ cloze در Front با ماسک معنیِ پاسخ.
- §۷: pref جدید kanji_display_enabled (migration 0014 افزایشی) + store/route/صفحات/toggle بار؛ هرگز کانجیِ ناآموخته نشان نمی‌دهد.
- §۸: گزارش مستقل FACET-SELECTION-REPORT.md — بدون هیچ تغییر منطق.
- تست‌ها: 1521/1521 (۲۹ جدید) · tsc=0 · eslint=0 · prettier clean · stylelint=0. push: 9eeb8ea → 413ea3b؛ PR در CP-W4 باز می‌شود.

## CP-W1 — 2026-12-09 — شروع مأموریت WRITING-UX (برنچ writing-ux، پیش از هر تغییر کد)

- وضعیت واقعی: main @ 80e6b76 (PR #239 merge شده، CI run 48269568005 سبز)؛ Production https://hanaso.ir سالم روی همین commit؛ web+worker healthy؛ حساب آزمایشی agent_deploy_chk از مأموریت قبلی.
- زیرساخت: learn.kotodama.ir (87.107.129.210) از همهٔ نقاط TCP-unreachable؛ مبنای تست طبق دستور مالک = hanaso.ir. موضوع برای مالک باز.
- Issue #240 ثبت شد (چک‌لیست کامل §۲..§۱۰ مأموریت).
- برنچ writing-ux از main @ 80e6b76 ساخته شد. تغییر کد در CP-W1: صفر (فقط اسناد + ثبت مأموریت).
- برنامه: F1 ریشه‌یابی با خواندن واقعی کد → F2 پیاده‌سازی مرحله‌به‌مرحله (commit پس از هر مرحله) → F3 گزارش Facet Selection بدون تغییر کد → F4 CI/PR/GHCR/Backup/Deploy/بازتست.

## CP-S2 — 2026-12-09 — بازسازی کامل پیاده‌سازی روی main @ c9fc353 (برنچ review-stability)

- راستی‌آزمایی وضعیت واقعی: f33c627/06bbc52 در GitHub (API: برنچ‌ها/کامیت‌ها/PRها/forks/events)، روی VPS (۵ کلون × git cat-file + reflog/stash) و در سندباکس محلی موجود نیستند — سندباکس قبلی بازیافت شده و hrepo خالی مانده بود. کل پیشرفت کدِ مأموریت قبلی از بین رفته بود؛ Production (ca6ad314) سالم و دست‌نخورده.
- بازسازی بر پایهٔ گزارش تفصیلی مأموریت قبلی + اعتبارسنجی خط‌به‌خط کد main: هیچ فرضی بدون بررسی واقعی پذیرفته نشد. کشف مهم: main خودش بخش بزرگی از زیرساخت را داشت (ReviewCardShell از #238، loadVocabLearnerKanji، learner-view، reconcile/backfill) — بازسازی روی همین زیرساخت انجام شد، نه علیه آن.
- Lag: listDueQueueWithCount (کانا+واژگان، یک اسکن، شمار واقعی بدون کپ، prefs همراه)، صفحات+routeها یک‌اسکانی (۴→۲)، stats موازی، probe مهاجرت legacy بیرون tx، memo فرایندی stroke sheet.
- ابعاد کارت: توکن‌های --review-card-w/h + ladder breakpoint + ReviewCardShell جعبهٔ ثابت (grid rows 100%، faces fill، یک اسکرول درونی، touch-pannable، justify-center-safe)؛ max-w مستقل سطح حذف.
- Resolver کانجی: word-form.ts مرکزی روی alignBaseToReading رجیستری؛ قانون ران (بدون ترکیب غیرقانونی)؛ فوریگانا per-kanji؛ safe-kana + audit برای خوانش‌های جداناپذیر؛ day-chain با ایستگاه واقعی stn-fm01-23-kanji پین شد؛ invalidateLearnerJa در دو مسیر completion.
- Preview: ۶ تب صادقانه + disabled-با-دلیل + displayTerm شخصی‌سازی‌شده در لیست/کشو/route.
- تست‌ها: 1492/1492 (۲۸ جدید) · tsc=0 · eslint=0 · prettier · stylelint=0. push/PR/CI در CP-S3.

## CP-S3 — 2026-12-09 — Push + PR + CI (این کامیت)

- برنچ review-stability (دو کامیت: کد + اسناد) push شد؛ PR به main ساخته شد؛ CI واقعی GitHub Actions (format/lint/typecheck/unit/eqa/integration-PG18/build/audit/smoke) نتیجه در PR ثبت می‌شود.

---

# CHECKPOINT_LOG — مأموریت «رفع ریشه‌ای Review + تکمیل Review Hub»

هر checkpoint: چه ثابت شد، چه تغییر کرد، وضعیت push. قالب: تاریخ UTC — کامیت — خلاصه.

## CP-0 — 2026-12-08 — کشف + علت‌های ریشه‌ای (این کامیت)

- کشف کامل معماری Review (fsrs/kana-srs/vocab-srs/سه runner/سه store/library/nav/home).
- شواهد Production: تکمیل stn-fm01-02-vocab (10:29 UTC) → ۸ کارت VOCAB-SRS ثبت شد (مسیر enrollment سالم)؛ ۳ واژهٔ VOCAB-2 به استگاه ناتمام stn-fm01-11-vocab2 تعلق دارند؛ badge nav فقط کانا، Home فقط legacy → «واژه‌ها وارد نشده» توهمِ لایهٔ شمارنده بود.
- R1..R7 ثبت شد: docs/missions/REVIEW-ROOT-CAUSES.md.
- شاخه vocab-review تا CP-0 فقط روی VPS بود (origin/vocab-review = 327dd67e = فقط checkpoint قبلی) — با همین کامیت push می‌شود.
- تغییر کد در CP-0: صفر (فقط اسناد) — خط تولید دست‌نخورده.

## CP-U0 — 2026-12-08 — شروع مأموریت «یکپارچه‌سازی کارت واژگان با موتور کانا» (برنچ review-unify)

- مرجع سالم مشخص شد: kana-review-runner در HEAD = نسخهٔ V9/V10 (#236) — #237 کانا را fork نکرده، فقط preview/embedded به آن اضافه کرده. Restore کانا لازم نیست.
- گزارش اختلاف کامل: docs/missions/VOCAB-CARD-ENGINE-DIFF.md (۱۴ ناحیهٔ اختلاف؛ ۸ مورد Refactor به موتور مشترک، ۲ Restore، ۳ Implement، ۱ fix هویت heartbeat).
- معماری: استخراج verbatim موتور کارت کانا به components/review-card/ و مصرف آن توسط هر دو runner؛ واژگان ۶ فاست (speaking جدید، اختیاری).
- دسترسی push: بدون credential مجاز (توکن افشاشده ممنوع) — کامیت‌ها روی برنچ محلی review-unify؛ PR پس از فراهم‌شدن دسترسی امن.

## CP-U1 — 2026-12-08 17:40 UTC — پیاده‌سازی کامل «یکپارچه‌سازی کارت واژگان» (کامیت f87977a)

- f87977a: موتور کارت کانا VERBATIM به components/review-card/ منتقل شد (card-engine/rating-buttons/session-frame/use-recorder)؛ runner کانا روی kit مصرف شد — اثبات 35/35 marker (اسکریپت verify_kana_identity.py) = تجربهٔ کانا بدون تغییر DOM/رفتار.
- runner واژگان بازسازی شد: ۶ فاست (speaking جدید، اختیاری با gate صوت مستقل)، پشت کارت دفترچهٔ کانا، preview = runner واقعی (جعبه‌های متنی #237 حذف)، embedded برای Review All.
- دو ریشه‌یاب مهم: (۱) cloze #237 روی chapter.dialogue می‌خواند که هرگز وجود نداشت → contextual برای هیچ واژه‌ای جمله نداشت؛ حالا از dialogueSlug بارگذاری می‌شود + چرخش cloze↔situational بر اساس reps. (۲) previewIntervals استاب {0,0,0,0} بود و page profile نمی‌داد → حالا previewKanaSrsIntervals با موتور خود کاربر.
- کانجی شخصی‌سازی‌شده: loadVocabLearnerKanji (فقط ایستگاه‌های completed) → furigana/clean per user (قبلاً taught:false ثابت).
- migration 0013 (additive): vocab_writing_prefs.speaking_enabled.
- تست‌ها: 1464/1464 سبز (۵ تست جدید شامل gate speaking، چرخش contextual، فواصل واقعی، park در صف)؛ tsc=0؛ eslint سبز؛ next build در جریان.
- push/PR: BLOCKED — بدون credential مجاز (توکن افشاشده ممنوع). کامیت‌ها روی review-unify از c596d28.

## CP-U2 — 2026-12-08 18:20 UTC — پذیرش §۱۰ با شواهد زندهٔ UI + پالش (کامیت 8812754)

- تست UI واقعی: build تولیدی + یک Postgres محلی واقعی (PGlite over the wire، هر ۱۴ مهاجرت) — ثبت‌نام واقعی کاربر آزمایشی روی wire، ولی صفحاتِ مرور در الگوی چند-اتصالهٔ درول روی پل deadlock می‌دادند (buildQueue داخل تراکنش از پول جدا می‌خواند — در production با pool≥2 هرگز رخ نمی‌دهد)؛ راه پذیرش: هارنس محلی ui-proof (فقط سندباکس، کامیت نشد) که runnerهای واقعی را با کارت‌های resolve شدهٔ واقعی رندر می‌کند.
- ۲۴ اسکرین‌شات (۵ سطح × front/back × موبایل 375/دسکتاپ 1280) در download/review-unify-ui/: قاب/سایه/بوردِ کانا یکسان، LEAK RULE (فرانت تشخیص فقط 私)، فواصل واقعی FSRS زیر دکمه‌ها (دوباره=۱۰ دقیقه، سخت=۶ روز، خوب=۷ روز، آسان=۱۰ روز — دقیقاً خروجی previewKanaSrsIntervals)، پشت کارت = دفترچهٔ کانا (پاسخ اول + ruby درس‌نداده + مثال واقعی دیالوگ + نکته)، استیجر نوشتن «حرف ۱ از ۴» با همان WritingCanvas.
- فیکس‌های پالش از همین پاس: HintDot → span[role=button] (nested-button = HTML نامعتبر — اصل کانا هم داشت)، خط task حالت‌آگاه contextual (cloze↔situational) و حذف خط تکراری، فلش ← روی دکمهٔ آشکارسازی واژگان مثل کانا، لاگ شدن catch صفحات (قبلاً ساکت بود).
- راستی‌آزمایی نهایی: tsc=0، vitest 1464/1464 (130 فایل)، eslint سبز، next build سبز.
- محدودیت صادقانه: اسکرین‌شات‌ها روی هارنس محلی‌اند (نه Production)؛ تعاملات ژستی/ضبط با اثبات ۳۵/۳۵ marker + تست‌ها پوشش داده می‌شوند؛ اعتبارسنجی نهایی پس از deploy با حساب آزمایشی.

## CP-R0 — 2026-12-08 20:10 UTC — انتشار PR #238 روی Production (مأموریت تحویل‌گیری/انتشار)

- تحویل‌گیری: SHA شاخه تأیید شد acbce6fa…7588 (۶ کامیت/۲۵ فایل)، PR باز و mergeable (clean)، CI run 48138848466 success روی همان head — بدون انقضا، بدون push اضافی.
- مرور معنایی Diff انجام شد: موتور مشترک verbatim در components/review-card (۴ فایل)؛ هر دو runner همان kit را مصرف می‌کنند؛ preview کتابخانه = runner واقعی (data-live-preview)؛ ۶ فاست با گیت صوت/Preference؛ ریشه‌یاب cloze (dialogueSlug) و فواصل واقعی FSRS در کد تأیید شد؛ migration 0013 افزایشی تک‌خطی.
- Merge: squash #238 → main @ ca6ad314faaed8d0bc25df7506cf6185671bd7ee (commit message کامل، ارجاع به SHA شاخه).
- Image: dispatch build-ghcr با SHA ادغام — run 48147284443 success؛ tag immutable = ca6ad314…؛ digest sha256:b22306f29a950ab29bf02e5040966145946c40010e7108b455d12a47d5b18d3d (تطبیق push-log ↔ pull VPS)؛ GHCR smoke HEALTH OK.
- Backup واقعی: pg_dump -Fc از hanaso-postgres → /opt/backups/hanaso-pre-ca6ad314…-1796759617.dump؛ TOC 294 entries داخل کانتینر تأیید شد؛ sha256 ثبت شد.
- Migration 0013: اعمال (journal=14)؛ re-run بدون خطا (idempotent)؛ ستون speaking_enabled در information_schema تأیید شد (default true، NOT NULL).
- Deploy: الگوی اثبات‌شده دستی (env swap → pull → migrate → up -d web worker)؛ health gate از try اول: commit=ca6ad314، version=1.1.0-hanaso33-r11؛ Tier2b عمومی سبز؛ /api/ready DB OK.
- تست حساب آزمایشی (agent_deploy_chk / userId 01a25742-7b87-743c-abd3-735aa2b110e8): register OK؛ speaking toggle OFF→ON رفت‌وبرگشت OK (مسیر جدید migration 0013)؛ kana/vocab queue و libraryها envelope سالم؛ صفحات مرور و کتابخانه 200.
- Rollback: آماده (image c596d281 محفوظ + الگوی مستند) — استفاده نشد؛ داده‌ی کاربران واقعی دست‌نخورد.
- مورد باز برای مالک: چک‌لیست تجربه‌ی مرورگر (OWNER_CHECKLIST) + تعمیر/جایگزینی workflow production-deploy.yml (SSH exit 255).

## CP-R4-1 — 2026-12-10 — شمارش کارت اصلی + دامنه + flip نوشتار (برنچ fix/review-primary-count-r4)

- شواهد: Production `fdf62d89` با حساب ۸-واژه‌ای «۴۸ از ۴۸» = ۸×۶ روش؛ قانون مالک: هر واژه یک Review Item اصلی.
- شمارش: `dueCards` + `totalDue` اصلی + `totalDueTurns` داخلی؛ Home/Hub/دسته/nav یک‌منبع؛ Session واژگان/کانا و Review All با `primaryOrder/primaryTotal` روی آیتم اصلی (صف همچنان روش‌ها را سرو می‌کند — §۷ دست‌نخورده).
- دامنه: `vocab-srs/eligibility.ts` (شروع از `first-meeting-01`، گیت ایستگاه Completed) در station route/backfill/migration + Pg `listCards`/queue؛ در-memory برای unit test permissive، قانون با تست pure + integration Pg.
- نوشتار: `flipVeto` حذف؛ `data-no-flip` فقط Canvas/کنترل‌ها؛ کلیک اطراف Canvas = flip؛ دکمه‌های clear/retry/skip زیر Canvas حذف؛ hint ماند.
- تست: ۱۵۵۱/۱۵۵۱ unit سبز (۱۴۲ فایل؛ ۹ تست جدید) · tsc=0 · eslint=0 · build سبز · integration Pg جدید (CI).
- بعدی: commit/push، PR، CI، GHCR، backup، deploy مرحله‌ای، بازتست زنده QA.

## CP-R4-5 — 2026-12-10 — انتشار R4 روی Production + بازتست زنده

- PR #255 → CI سبز (شامل integration Pg18 و smoke) → squash @ `faba95d3` → GHCR run 48517370189 → backup `hanaso-pre-faba95d3…-1796896211.dump` (۵۲ TABLE DATA، sha256 61729fb9…) → migrate no-op → swap → health اول-try.
- بازتست زنده (حساب `adapt_chk_duit2`، فقط ایستگاه‌های ۱-۲): dueCount=۴۸ / ۸ واژه؛ Home=Hub=Session=Review All=۸؛ Library ۸ آیتم؛ Coverage ۸ از ۱۱؛ DB ۸×۶=۴۸.
- نوشتار: flip با کلیک روی معنی بدون نوشتن؛ Good فعال و ثبت (counter ۱→۲)؛ بدون دکمه‌ی clear/skip زیر Canvas.
- کانجی (حساب دوم، ۲۳ ایستگاه): イランじん → ۴ اسلات؛ خوانش مخفی+لمس؛ بدون نشت کانجی روی Front. Speaking ۱۲۰×۴۸؛ Cloze ترجمه‌ی کامل.
- Issue #254 با کامنت شواهد باز ماند؛ منتظر تأیید دستی مالک.
