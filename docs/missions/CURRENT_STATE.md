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
