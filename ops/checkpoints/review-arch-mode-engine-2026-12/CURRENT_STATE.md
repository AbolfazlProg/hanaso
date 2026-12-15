# REVIEW-ARCH-MODE-ENGINE 2026-12 — CURRENT STATE

> Single source of truth for the owner mission «اصلاح معماری اصلی Review و
> یکپارچه‌سازی Mode Selector با چرخهٔ FSRS» (2026-12-15): ONE primary card,
> ONE FSRS, ONE Session Engine, adaptive recall methods per content type.
> Read this file first, then CHECKPOINT_LOG.md and FINAL-REPORT.fa.md.

## Mission (short)

Every conceptual content item has ONE primary card, ONE review item and ONE
FSRS schedule. The recall methods are assessment MODES of that card — the
Mode Selector picks exactly one per due occasion, and ONLY a registered
rating (Again/Hard/Good/Easy) advances the selection. The engine is generic
across every content type (vocab, kana, kanji, grammar, expressions, …);
the filters are pure views of the one queue; one session engine; builds in
GHA; SSH-free pull deployment; production QA on hanaso.ir.

## DEPLOYED — mission complete

Production serves **1.1.0-hanaso39-r03 @ bfab6f2011675e02a142815547451dab5ae1874f**
(release `v1.1.0-hanaso39-r03`, digest
`sha256:0bdf866681fd46c14cdfc7463919c621cf35ac64d14945530c6a7630078873ec`).
CI green on the shipped commit (run 49612715974); deploy run 49614693906
green; applied SSH-free via the admin terminal (manifest + digest verified,
.env + pg_dump backup, migrate (incl. the new 0018_kanji_srs), staged swap);
tier-1 + tier-2a green, tier-2b classified non-fatal (the known independent
front-line incident). The previous image (46954a8…, h39-r02) is retained for
rollback. Two intermediate releases (r01/r02) are recorded in the log — r01
failed CLOSED at the applier's ops/sql gate (a wrong apply_sql entry in the
manifest), r02 exposed the kanji pg date-deserialization bug fixed in r03.

## The architecture (what shipped)

1. **The generic Mode Engine** (`modules/review/mode-engine.ts`) — the law,
   content-type-agnostic: per-mode performance rows (real graded retrievals
   only, decayed weakness counts), coverage→adaptive selection
   (`predictNextMode`: pure, deterministic — refresh/skip re-serve lands on
   the same method), the FSRS write (`applyModeReview`: the four Anki
   buttons advance the SINGLE schedule exactly once; Again → Learning/
   Relearning, never a new card), and the queue law (`buildModeQueue`: ONE
   entry per primary item per due occasion; the FSRS due gate owns WHEN —
   a New card serves immediately, every rated turn waits for the item's own
   schedule; the Mode Selector owns WHICH method; the Relearning exception
   repeats the just-failed weak method on its minute step).
2. **Thin adapters**: vocab-srs (6 modes) and kana-srs (4 modes) over the
   generic engine — the multi-turn coverage queues are gone; NEW kanji-srs
   (2 modes: recognition, then writing as a MODE after recognition is
   graded) retires the legacy kj-rec/kj-wri two-schedule pair (the station
   completion enrolls the ONE card; the backfill carries + retires the
   legacy rows; the unified queue dedupes stragglers).
3. **ONE session engine**: the per-category session routes
   (/api/review/{kana,vocab}/{skip,back,reveal,queue}) are deleted; the
   runners never POST sessions; the rating routes only submit; the ONE
   pinned unified session (review_all_sessions) owns every surface's
   queue/pointer/reveal.
4. **The identity law**: the unified queue refs are the primary item
   (slot: null for the engines; the served method rides the transient
   `mode`, re-derived at every page load from the deterministic selector).
   The session view resolves each ref with the fresh build's method; one
   entry per item makes the counters the queue by construction.

## Verified on https://hanaso.ir (live QA)

- **/review/vocab**: 4 words = 4 queue entries — ONE method per display
  («کارت ۱ از ۴»); a Good rating moves to the next word; a skipped word
  returns at the END with the SAME method; the skip toast bottom-fixed, the
  layout unmoved.
- **/review/kanji**: 人 + 国 — ONE entry each; recognition first; the
  Good-rated kanji waits for its own FSRS due (the honest empty state).
- **/review/kana**: 5 kana = 5 entries (was 20 turns).
- **/review/all**: the mixed queue = the sum of the primary items, one
  entry each; the animation never widens the document.
- The vocabulary card back dossier, the confusable pairs, the stroke guide
  and the skip/toast behaviors verified on the previous release (h38) remain
  intact (the full regression battery is green).

## Tests

- NEW `tests/unit/review-mode-engine.test.ts` (16): the queue law, the
  rating↔method contract, Again→Relearning (never a second card),
  skip-writes-nothing, coverage→adaptive, the kanji gate + the kj-pair
  retirement (one card, progress carried, rows retired, idempotent), the
  kanji submit, and the multi-encounter scenario of one word through its
  whole life (ONE card, ONE FSRS history, six method rows, the deterministic
  next selection).
- The whole suite follows the queue law: **1654/1654 green**;
  typecheck/eslint/stylelint/prettier clean; the PG integration specs follow
  (CI green).

## Follow-ups (out of scope, recorded)

- The store-level per-category session METHODS stay in the kana/vocab
  stores (internal, no route calls them) — deleting them outright cascades
  through ~10 test files; the API surface already has exactly one engine.
- Grammar/expressions ride the legacy single-method items (one item = one
  card = one FSRS — compliant); giving them multi-mode adapters is the same
  thin-adapter recipe when their content is authored.
- The register rate limiter blocked re-registering a QA learner mid-QA
  (logged in with the existing password instead) — the limiter works.
- VPS disk ~1.8G free after the release; the learn.kotodama.ir front line
  remains the known independent incident.
