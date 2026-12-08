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
