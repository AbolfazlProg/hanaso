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
- [x] CP1 — bidi: every content slot routed through the shared engine + 30 tests
      (commit 04a52c62 on the branch; geometric harness under
      `apps/web/scripts/lesson-engine/bidi-harness.ts`)
- [x] CP2 — review: lesson-01 station-02 completion test on the QA account — see «CP2 record»
- [x] CP3 — content: full lesson-02 audit vs fm01 (depth, examples,
      prerequisites, unclear questions, feedback) + fixes — see «CP3 record»
- [x] CP4 — authoring template extracted from fm01, pinned in the shared spec:
      `docs/pedagogy/templates/station-type-specs.md` (linked from the workflow step ۵ and README)
- [x] CP5 — QA (content + rendering + review + regression) → PR #334 + #335 → release
      `1.1.0-hanaso58-r02 @ a577dfc8` — see «CP5 record»

## CP1 record (bidi — the general fix)

Root cause: coverage, not the algorithm. ~25 station-runner slots and every
review-card back slot rendered raw text; each now renders through
`MixedFaJaText` (and Japanese lines through `JaBlock`/`SmartJaText`). A source
guard (`tests/unit/bidi-content-surfaces.test.tsx` §4) fails the build if a
routed field regresses to a raw JSX child. The corpus test (§2) runs the engine
over EVERY Japanese-bearing string of both published chapters (300+ strings).

## CP3 record (content — commits 0a0a6f02, 2dc3557c, 624b2497, 92982a13)

| Axis | Before | After (fm01 benchmark) | Pinned by |
|---|---|---|---|
| Vocabulary notes | 9 words under 12 words; avg 18.6 | 73/73 ≥ 18 words; avg 27.5 (fm01 21.5) | `l02-content-depth` §1 |
| Word examples | 47/73 words had NO example | every word: dialogue host line OR authored example + translation | §1, §2 |
| Example vocabulary | — | every example token ⊆ taught (fm01 + l02 words/grammar/teaching text) | §2 |
| Grammar stations 13–15 | rule-cards of 50–98 words, no table, no ladder, no wrap-up | anchor → function → question → slot table → 4-rung ladder → guided → contrast → build → exit → wrap-up | §5 |
| Slides | 52 slides at 46–128 words; 34 more with a paragraph as heading | Persian prose ≤ 45 words per slide; title ≤ 10 words; 6 closing summaries = wrap-up blocks | §4 |
| Learner copy | internal slugs (fm01, kj-rec), author notes («به زبان‌آموز نگوییم»), jargon («دال», «مورای»), typos (しごと, ちچی, ここ は) | none | §6 |
| Exercises | 158 | 160; every distractor reasoned; prompts ≤ 32 words | §6 |
| Booklet sentences | mentioned in prose before their words were taught | `その ひとは わたしの ちちです` = station-16 question; `あの かばんは きれいです` = station-17 build step | — |

Engine changes are additive only (draft card `titleFa/structure/examples/wrapUp`
lowered onto the runtime blocks Lesson 01 already renders); no rewrite.

Removed as irrelevant/unclear: the ね station's exit question about そうですか;
the untaught name やまださん in station 14; «not assessed here» meta notes;
「yaddasht amanat-dari」 notes; the stopgap l13 anchor of the ね station (now its
real line l12); the これ/それ/あれ cluster's wrong host line (l5 → l4).

## CP2 record (review cards — live on production, 2026-12-29)

Test identity `qa_l02_cp2` (registered via the public signup API; credentials only in
the operator's secrets file). Walked lesson-01 stations 01→02 and lesson-02 stations
01→02 through the real station API with correct answers, then reviewed in a real
browser session.

| Check | Lesson 01 · station 02 | Lesson 02 · station 02 |
|---|---|---|
| Cards created | 4 vocab (watashi, san, daigaku, sensee) | 5 expression (chrk) + 1 vocab (どうぞ) |
| Enrolled at | stn-fm01-02-vocab | stn-l02-02-visit-expr |
| State / due | New / now | New / now |
| Duplicates | none | none |
| Served by Review All | yes («کارت ۱ از ۱۰ — だいがく») | yes |
| FSRS after one «خوب» | reps 0→1, New→Learning, stability 2.31, due +10 min, 1 revlog | — |

Root cause of the report «cards not created after lesson-01 station 02»: the chain is
healthy; the Review hub's coverage line said «۴ واژه از ۸۴ واژهٔ فصل‌های تمام‌شده‌ات
در مرور است» — 84 = every word of every chapter in scope, none «completed». Fixed in
d86f12d9 (denominator = words the learner's completed stations teach; copy corrected).
The «۸ واژگان · ۲ اصطلاحات» split is the CP8 classification law (single-token
expression → vocab surface).

## CP5 record (release + production QA, 2026-12-29)

- PR #334 (13 commits: engine additive ×2, content ×4, review fix, docs ×3, chore ×2) — CI run
  52519745417 green (format · lint · typecheck · unit · integration PG18 · build · audit ·
  smoke · compose smoke) → squash-merged (main b512ddc2) → release 1.1.0-hanaso58-r01 →
  VPS apply tier-1/2a/2b OK → production-verify 52522874836 success.
- Follow-up PR #335 (the last two raw mixed-text slots: dialogue teaches chip, mastery-gate
  labels — found by the production geometric probe) → main a577dfc8 → release
  **1.1.0-hanaso58-r02** → apply OK → production-verify 52527753648 success.
  Production serves `a577dfc8`.
- Production QA as the test identity `qa_l02_cp2` (real browser, 1280×900 and 390×844):
  · station 14 walked end-to-end (every exercise graded, tile build, auto-advance, wrap-up);
  · station 15 slide 1: 9 isolated Japanese runs, 0 raw, 0 mis-ordered, 0 detached punctuation;
  · lesson-01 station 03 (regression): 44 isolated runs, 0 raw, 0 detached;
  · Review hub: «۳۸ کارت سرِ قرار — ۳۵ واژگان · ۱ گرامر · ۲ اصطلاحات» and
    «۳۲ واژهٔ درس‌داده‌شده‌ات در مرور است» (the honest denominator); the grammar card for
    gr-l02-kono-n enrolled on completing station 13;
  · offline-pack API 38 entries · /learn, /learn/n5-lesson-02, /learn/first-meeting-01 → 200.
- Not verified (honest): interactive walk inside the local sandbox (no Postgres there) —
  done on production instead; audio out of scope by the mission.

## Open items

- The anonymous guest learner `2cfd5b8a…` (first live-script run, script bug) keeps 4 fm01
  vocab cards on production — harmless test data, left untouched.
- Recommended: rotate the GitHub token that was shared in chat.
- Note: a first run of the live script kept only the guest cookie (script bug, fixed) — an
  anonymous guest learner `2cfd5b8a…` holds 4 fm01 vocab cards on production from that run;
  harmless test data, left untouched (no destructive cleanup).
