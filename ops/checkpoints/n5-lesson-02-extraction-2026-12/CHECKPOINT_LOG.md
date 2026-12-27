# CHECKPOINT LOG — N5 Lesson 02 Extraction & Station Architecture

## CP0 — 2026-12-28 — برنچ و ثبت مأموریت

- main به‌روز شد: `d94f3874` (mc-optimize COMPLETE؛ Owner Panel LIVE). Working tree
  بعد از `core.fileMode false` تمیز بود (تغییرات گزارش‌شده فقط mode-bit سندباکس بودند —
  هیچ محتوایی از کار قبلی دست نخورد).
- برنچ مستقل: `feat/n5-lesson-02-curriculum-plan`.
- تعیین «درس بعدی» با سه شاهد مستقل:
  ۱) محتوای runtime فقط یک فصل دیالوگ N5 دارد (`first-meeting-01` = درس ۱ جزوه)؛
  ۲) `n5-lesson-02.yaml` فقط اسکلت خودکار است (هدف‌ها و معانی TODO، پرچم needs_review،
     بدون plan)؛
  ۳) GAP-ANALYSIS §۳.5 صراحتاً: درس بعدی = درس ۲ جزوه «この人は誰ですか» → فصل ۰۳ draft.
- منبع اصلی: جزوهٔ مالک `HANASO-OWNER-EDUCATIONAL-NOTES-COMPLETE.fa.md` (درس ۲:
  خط ۷۰۲–۱۳۴۱؛ منبع PDF: N5-02.pdf).
- خروجی مأموریت مطابق قرارداد ریپو: CurriculumPlan (فاز ۱) در
  `apps/web/content/lesson-engine/plans/` + گیت P1 + سند گزارش کامل.
- محدودهٔ مأموریت: فقط استخراج و طراحی — تولید محتوای آموزشی هر ایستگاه در مرحلهٔ بعد.
