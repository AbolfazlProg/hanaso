# IDIOM-REVIEW 2026-12 — CHECKPOINT LOG

## CP-1 · 2026-12-19 — architecture investigation + content model

- Read the real repo state: `origin/main` @ `b32eeb0`; no idiom code existed
  (verified repo-wide). Grammar-SRS and Kanji-SRS are the proven templates:
  one primary item, one FSRS card, faces as `mode_stats` sub-information.
- Designed `IdiomItem` (expression, reading, furigana, category, figurative
  meaning, literal meaning, Persian equivalent, explanation, usage, register,
  nuance, grammar pattern, examples, common mistakes, sourceRef, wordAudio,
  two facet fronts) + `Chapter.idioms` + `idiom-card`.
- Added the lesson-engine draft schema (`engineIdiomSchema`), `idiom` domain,
  `idiomTargetIds` (max 4), compile lowering (`C-IDIOM-TARGET`) and the
  publish gates (`L-DOMAIN` idiom rules, `L-PREREQ-SURF` glyph registration).
- Added `plan.idioms` (`plannedIdiomSchema`) + P1-MAP; G2-PLAN/G2-COMPLETE
  for idiom stations.

## CP-2 · 2026-12-19 — engine + DB + queue + UI

- `src/modules/idiom-srs/{scheduler,resolve,store}.ts`: exactly two modes
  `ja-meaning` / `meaning-ja`; `applyIdiomSrsReview` → generic
  `applyModeReview`; one card, one due; `buildIdiomSrsQueueWithCount` one
  entry per idiom; coverage → adaptive selection; idempotent Pg submit.
- DB: `0020_idiom_srs.sql` + journal idx 20 + Drizzle schema. Additive only;
  no existing table or learner row touched.
- `/api/review/idiom` + `idiom_review_logged` event; `/review/idiom` page;
  unified queue `ReviewAllKind`/`ReviewCategory`/doors/counts/stats/backfill;
  `session-view` resolve branch; `AllReviewRunner` embedded branch.
- UI: `IdiomReviewRunner` (front: expression+reading OR Persian cue only)
  and `IdiomBack` (answer + expression + disclosures; no inner scroll on
  mobile). `IdiomCard` teaching card.
- Enrollment: station completion + backfill; idempotent
  `onConflictDoNothing`; re-completion never resets a schedule.

## CP-3 · 2026-12-19 — content + validators + Content Studio

- Authored 3 real idioms in `first-meeting-01`:
  `idi-neko-no-te` 猫の手も借りたい (kanyoku), `idi-isseki-nichou`
  一石二鳥 (yojijukugo), `idi-nanakorobi-yaoki` 七転び八起き (kotowaza).
  Full dossiers, Persian cues, examples; NO audio assets claimed.
- Added the optional `stn-fm01-opt-idioms` station (order 31, 5 min) and
  registered it in the optional unit; chapter `estMinutes` 115.
- Plan YAML: 3 idioms + the idiom station; P1/P2 pass.
- Content Studio: snapshot/digest includes idioms; `reference/idioms.md`;
  ch02 pack regenerated (`extract-chapter` + `generate-pack`) and
  `validate-pack` → `IMPORT-READY`, 31 stations / 135 exercises,
  `roundTrip.payloadEqual: true`.

## CP-4 · 2026-12-19 — verification (all local gates)

- Typecheck: PASS.
- Unit: **154 files / 1764 tests PASS** (includes the new
  `review-idiom-srs.test.tsx` 27-test battery, R18 content contract,
  queue/backfill/schema additions).
- PostgreSQL integration (portable PG 18.6, real DB): **18 files / 105
  passed / 8 skipped** — includes `idiom-srs.spec.ts` (one row/one card,
  revlog mode, idempotency, coverage no-schedule-change, API↔PG coherence).
- EQA: PASS, 0 errors (57 gate tests).
- ESLint: PASS. Prettier: PASS.
- Build: `next build` PASS (route `/review/idiom` present).

## CP-5 · 2026-12-19 — real browser QA (Chromium, local PG-backed app)

- Completed `stn-fm01-opt-idioms` as a real account → exactly 3 rows in
  `app.idiom_srs_cards` (one per idiom).
- `/review/idiom` mobile 390×844:
  - `ja-meaning` front: 一石二鳥 + ruby いっせきにちょう + question; the
    figurative meaning is NOT on the front.
  - `meaning-ja` front: ONLY the Persian cue; DOM front has no
    `一石二鳥` / `いっせきにちょう` / `aria-label` / `title` carrying the
    answer (checked programmatically).
  - Back: answer + expression/reading + disclosures; `scrollHeight ==
    clientHeight` (574 px) → no inner scroll on mobile.
  - Rating `good` on `meaning-ja` → second revlog, card `reps` 1→2, one card.
  - Skip (real drag-left): skip toast, revlogs unchanged, SAME face re-served.
  - Refresh: SAME face, revlogs unchanged (2).
- Teaching station: 3 `idiom-card`s render in order with expression, furigana,
  reading, category chip, honest "audio pending" note, explanation/examples.

## CP-6 · 2026-12-19 — docs + release preparation

- Added `docs/lesson-engine/IDIOM-REVIEW.md` (architecture + final report).
- This checkpoint + CURRENT_STATE.
- Commit `ea7b34d` (feature) + `ea16322` (review-hub idiom door) pushed to
  `feat/idiom-review-system`.
- **PR #303 opened:** https://github.com/AbolfazlProg/hanaso/pull/303
- **CI green on `ea16322`:** verify job (format/lint/typecheck/unit/PG18
  integration/build/audit/smoke) `success`; compose smoke (real image,
  pgbouncer path, backup drill) `success`; image→GHCR `skipped` on PR as
  designed. Run: https://github.com/AbolfazlProg/hanaso/actions/runs/50473009194
- **Next:** owner merge → standard release path only.
