# L02-QUALITY-REMEDIATION 2026-12 — CURRENT STATE

> Single source of truth for the mission «بازبینی و اصلاح اساسی کیفیت آموزشی و
> عملکرد Lesson 02». Read this file first, then CHECKPOINT_LOG.md.

## Mission (short)

Bring n5-lesson-02 back to the Lesson-01 (first-meeting-01) standard on four axes:
(1) a GENERAL fix for Persian/Japanese mixed-direction rendering across every
content surface; (2) the reported «review cards not created after completing
station 02» — root-caused end to end for BOTH lessons; (3) vocabulary/grammar
teaching depth, examples, exercises and feedback at the fm01 benchmark; (4) a
reusable authoring template extracted from fm01 and pinned in the project's
shared content spec. Audio generation is OUT OF SCOPE (no fake audio, no dead
buttons). Reuse the existing engine/components; no rewrite.

## Baseline (CP0)

- Branch `fix/l02-quality-bidi-content` from main 29a30006. Production:
  1.1.0-hanaso57-r01 @ 86bcf1e7 (healthy). QA account on production:
  `qa_l02_review` (registered via the public signup API — test-only identity).
- Bidi root cause (measured geometrically with Range.getClientRects on real
  chapter strings): the shared engine (`src/lib/bidi-runs.ts` →
  `segmentForDisplay`, rendered by `MixedFaJaText`/`SmartMixedFaJaText`) is
  CORRECT — every string routed through it lays out right. The defect is
  COVERAGE: ~170 content-text slots render raw text nodes inside RTL
  containers (vocab meaning/note, dialogue-line translation, expression
  function/formality/reply, examples, rule items, wrap-up items, feedback,
  review-card backs). In a raw RTL paragraph the CJK punctuation (。、（） —
  bidi class ON) resolves to the paragraph direction and detaches from its
  Japanese sentence («。はい。どなたですか» instead of «はい。どなたですか۔»).
- Review cards: the creation chain is HEALTHY for both lessons in production
  data — lesson-01 station 02: 27/27 users who completed it hold vocab cards
  (owner included, reviewed); lesson-02 station 02: completion enrolled
  5 expression (chrk) + 1 vocab card (owner 10:30 UTC, QA account) — the
  queue API returns them and Review All / vocab / idiom surfaces render them
  on the shared card template. The «۴ واژگان · ۲ اصطلاحات» split is the CP8
  classification law (single-token chrk → vocab surface), not a creation bug.

## Status

- [x] CP0 — recon: repo/prod state, pedagogy standard, fm01 benchmark shape,
      bidi root cause (geometric), review chain traced on production data
- [ ] CP1 — bidi: every content slot routed through the shared engine + tests
- [ ] CP2 — review: lesson-01 station-02 completion test on the QA account,
      card content/facet audit for lesson 02 words, duplicates check
- [ ] CP3 — content: full lesson-02 audit vs fm01 (depth, examples,
      prerequisites, unclear questions, feedback) + fixes
- [ ] CP4 — authoring template extracted from fm01, pinned in the shared spec
- [ ] CP5 — QA (content + rendering + review + regression) → PR → release
