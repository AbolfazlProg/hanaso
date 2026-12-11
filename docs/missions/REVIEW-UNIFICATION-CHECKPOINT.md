# REVIEW UNIFICATION — CHECKPOINT LOG

> مأموریت ۲۰۲۶-۱۲-۱۱ «ادغام سیستم جدید Review، یکپارچه‌سازی رابط و انتشار Production».
> Branch: `feat/word-level-srs-coverage-adaptive` — PR #273.

## CP-0 — ادغام ایمن

- بررسی `origin/main` @ `cab8e0e` (پس از PR #278 ایجنت اول) و PRهای باز.
- Merge `origin/main` به شاخه‌ی مأموریت (`636d2cf`) بدون conflict؛ همه‌ی UI fixes
  ایجنت اول (#270..#278) حفظ شدند.
- بازبینی تعارض‌ها: فقط کامنت‌های معماری در دو فایل مشترک؛ هیچ منطقی حذف نشد.

## CP-1 — یکسان‌سازی UI

- `ReviewPageShell` مشترک؛ حذف عنوان‌ها از vocab/kana/all.
- حذف دکمه‌ی «رد کردن» از `SessionHeader`؛ رد کردن با Swipe/Drag.
- حذف `VocabPrefsBar` از `/review/vocab` و انتقال آن به `/settings`.
- حذف «هنوز درس نداده‌ای» از پشت کارت.
- SkipNote کوچک/ظریف؛ نشانگر گوشه‌ای؛ کارت با Viewport واقعی.
- اصلاح stylelint logical properties در `tokens.css` (بدون تغییر رفتار).

## CP-2 — کانا Word-Level

- Schema/migration 0017 (`card`, `legacy_dimensions`, `dimension_stats`, `phase`).
- `kana-srs/scheduler.ts`: یک کارت، چهار حالت، Coverage + Adaptive Selector.
- `kana-srs/store.ts`: InMemory + Pg، یک ردیف/کارت، revlog کارت واحد.
- `migrateKanaToWordLevel` + اسکریپت dry-run/apply/backup.
- Stats/Library/Backfill روی کارت واحد؛ Review All با سقف ۲۰۰ و فواصل واقعی.

## CP-3 — تست‌ها

- Unit: ۱۵۵۳/۱۵۵۳ (۱۴۲ فایل) سبز.
- Typecheck / ESLint / Stylelint / Prettier / Build سبز.
- Integration PostgreSQL 18 در CI سبز (vocab + kana).
- Dry Run هر دو migration روی fixture اجرا شد.
- مرورگر: vocab، kana، Review All، Settings، Swipe، Flip، Refresh، Responsive.

## CP-4 — Merge و انتشار Production

- Merge PR #273 (squash) → main @ `be130c36e92e4b0e7aa40c37170ae20378b9edf2`.
- CI main: [run 48785703974](https://github.com/AbolfazlProg/hanaso/actions/runs/48785703974)
  — verify + integration(PG18) + compose smoke + image → GHCR سبز.
- `production-deploy.yml` dispatch شد اما SSH از GitHub runner به VPS timeout خورد؛
  با ttyd و مراحل staged deploy استاندارد (backup → pull → migrate → swap → health)
  مستقر شد.
- Migrationهای 0016/0017 اعمال؛ data migration واژگان (۱۳۸ ردیف) و کانا (۷۵ ردیف)
  با backup table اجرا شد؛ revlogها دست‌نخورده.
- QA Production با `qa_review_2026_1211`: واژگان، کانا، Review All با Flip/Good
  و revlog واقعی؛ شمارنده‌ها ۸/۵/۱۳.

## CP-5 — گزارش

- گزارش کامل: `docs/missions/REVIEW-UNIFICATION-REPORT.md` (به‌روزرسانی با SHA
  Production و Migration).
