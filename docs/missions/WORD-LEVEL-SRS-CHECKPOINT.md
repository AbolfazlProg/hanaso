# WORD-LEVEL SRS — CHECKPOINT LOG

> مأموریت ۲۰۲۶-۱۲-۱۲ (مأموریت دوم موازی): «بازطراحی Word-Level SRS با Coverage و
> Adaptive Mode Selection». Branch اختصاصی:
> `feat/word-level-srs-coverage-adaptive`. هیچ تغییر روی `main` یا Production انجام نشد.

## CP-0 — مطالعه و طراحی

- بررسی `main` @ `db50610b`، Branchهای فعال و PRهای باز (از جمله PR #270 ایجنت اول).
- بررسی مدل قبلی: `vocab_srs_cards` یک کارت FSRS مستقل برای هر facet داشت.
- طراحی مدل جدید: یک کارت FSRS برای هر واژه + `facet_stats` برای عملکرد روش‌ها.
- طراحی Coverage دو دوره‌ای، Mode Selector، نگاشت مهاجرت و سیاست Review All/شمارنده‌ها.

## CP-1 — هسته‌ی Word-Level (scheduler + store + schema + migration)

- بازنویسی `src/modules/vocab-srs/scheduler.ts`:
  - `VocabSrsCard` با یک `card: Card` و بدون `facets`.
  - `applyVocabSrsReview` روی کارت واحد؛ ثبت `facetStats`.
  - `buildVocabSrsQueueWithCount` با بندهای steps/coverage/adaptive و `dueCount` بر مبنای واژه.
  - `selectAdaptiveFacet` با ضعف واقعی، trend، exposure، recency، starvation guard،
    anti-consecutive و no-three-in-a-row.
- بازنویسی `src/modules/vocab-srs/store.ts` (InMemory + Pg):
  - enroll یک کارت؛ submit کارت واحد + revlog کارت واحد؛ `listCards` با `validFacets`.
  - `ensureCoverageFacets` فقط performance row اضافه می‌کند، نه کارت FSRS.
  - fallback خواندن ردیف‌های pre-migration از بالغ‌ترین facet.
- Schema: ستون‌های افزایشی `card` و `legacy_facets` (migration `0016_word_level_srs.sql`).
- ماژول خالص مهاجرت `word-level-migration.ts` + اسکریپت
  `scripts/migrate-word-level-srs.ts` با `--dry-run`/`--apply`/`--fixture` و backup table.
- Dry Run محلی: `--fixture --dry-run` → `replay-revlogs`, ۳ revlog, کارت واحد.

## CP-2 — سطوح خواندنی (stats/library/Review All)

- `review/stats.ts`: `bucketizeVocabWordCards` — `dueCards` بر مبنای واژه، `dueTurns` بر مبنای
  نوبت؛ `sumSessionRemaining` واژه‌های متمایز را می‌شمارد.
- Library API/UI: وضعیت واحد واژه + سابقه‌ی هر روش؛ badge «ضعیف» فقط برای ضعف واقعی.
- Review All همان `listDueQueue` را می‌خواند؛ شمارنده‌ی primary روی kind+id (واژه) است.
- حذف `focusFacet`/`focusStreak` از دامنه‌ی انتخاب (ستون‌ها برای rollback باقی ماندند).

## CP-3 — تست‌ها

- بازنویسی `tests/unit/adaptive-scheduler.test.ts` با ۱۵ سناریوی اجباری §۷.
- به‌روزرسانی `vocab-srs.test.ts`، `review-backfill`، `review-counters-rootfix`،
  `review-primary-count`، `review-queue-single-scan`، `review-stats-all-queue`.
- افزودن `tests/integration-pg/vocab-word-level-srs.spec.ts` (PostgreSQL 18 در CI).
- نتیجه: **۱۵۵۶/۱۵۵۶ unit**، typecheck/lint/format/build سبز.

## CP-4 — تست مرورگر و مستندات

- حساب QA در dev، تکمیل ایستگاه واژگان با پاسخ‌های واقعی، ۸ واژه enroll شد.
- تأیید Coverage (recognition → listening)، فواصل واقعی FSRS، Refresh، toggle writing،
  Review All، Library و اسکرین‌شات دسکتاپ/موبایل.
- سند طراحی/گزارش: `docs/missions/WORD-LEVEL-SRS-REPORT.md`.

## CP-5 — ثبت GitHub

- Commitهای کوچک روی Branch اختصاصی و Push به origin.
- باز کردن PR (بدون Merge) برای بازبینی مالک.
- **Production: هیچ deploy/restart/تغییر 설정 انجام نشد.**

> Commitهای ثبت‌شده:
>
> - `a3ca600` — هسته‌ی Word-Level
> - `04f7e40` — تست‌ها
> - `07e5335` — مستندات
> - Commit نهایی مستندات: در گزارش گفتگو.
