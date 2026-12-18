# KANJI-ADAPTIVE-SRS — CURRENT STATE

> Single source of truth for the adaptive kanji teaching & review mission
> (owner brief 2026-12-19, 9 sections). If a session is interrupted, read THIS
> file first, then CHECKPOINT_LOG.md, and resume from `## Next step`.

## Mission (short)

Every taught kanji = ONE review item = ONE FSRS card with THREE assessment
facets (meaning-recognition / vocabulary-reading / active-writing). The first
two effective reviews of each facet are served by strict rotation (ratings do
not affect facet selection during rotation but still advance the FSRS card);
from each facet's third appearance the adaptive selector picks by per-facet
performance history (Again↑↑ / Hard↑ / Good↓ / Easy↓↓, gradual, no facet ever
permanently excluded). Skip is fully neutral (no FSRS write, no facet history
write) and re-queues the card at the END of the same session with the SAME
facet. Flip/refresh/exit/filter-change never advance the selection — only a
real rating does. All vocab used anywhere in kanji review must be
previously-taught words (learner-gated). The whole thing lives in the official
content architecture (registry + lesson-engine + Content Studio) so future
chapters generate without engine code changes.

## Investigation findings (2026-12-19 — READ BEFORE TOUCHING)

### Already EXISTS and must NOT be rebuilt
- **N5 reference** `modules/curriculum/kanji/n5-reference.ts` — 103 kanji
  (readings on/kun, meaningsEn/Fa, strokeCount, grade, freq), lookup layer
  `kanji/index.ts` (+ `wordsContainingKanji`, `kanjiFsrsCardIds`).
- **Teaching stations** (content-as-code): `stn-fm01-23-kanji` (人, 4 anchor
  words), `stn-fm01-kanji-kuni` (国, 2 anchors covering こく/ごく). Kanji-card
  block { kanjiId, anchorWordIds, noteFa } + retrieval exercises +
  example-set + writing-practice + wrap-up. Rendered by
  `components/curriculum/kanji-card.tsx` + `kanji-writing-card.tsx`.
- **Stroke data**: `public/writing-data/<char>.json` all 103 (validated by
  `tests/unit/kanji-reference.test.ts`); WritingCanvas v5
  (`components/writing/writing-canvas.tsx`) modes intro/demo/guided/free/
  reference; free mode shows NO guide (zero-leak front), `revealOnDone`
  overlays the reference after the attempt; judge = `modules/writing/engine.ts`.
- **The vocab word-level twin** (`modules/vocab-srs/`) — the exact
  architectural blueprint to mirror: scheduler (facets, facetStats, coverage→
  adaptive, `selectAdaptiveFacet`, band queue, `vocabSrsPriority`), store
  (InMemory + Pg, idempotent submit on clientReviewId, pinned session +
  `extendSession` re-queue, `reconcileSession` with the corrected E3 write),
  resolve (card DTO + per-facet fronts), eligibility (completed-station gate),
  learner-view (`loadVocabLearnerKanji`), API routes, review runner on the
  shared card engine.
- **Learner kanji truth**: `knowledge/learner-ja-server.ts getLearnerJaView`
  (taught kanji + taught readings from completed stations); word display law
  `vocab-srs/word-form.ts resolveWordDisplayForm` (standard form always +
  all-or-nothing furigana + kanjiReady) — §5 of the brief largely EXISTS for
  review/library/lesson surfaces.
- **Content-time prerequisite enforcement**: EQA-12 (K1..K7) + P1-KANJI
  (≥2 anchors, taught-before, N5-only, dedicated station) + lesson-engine
  plan/engine schemas with kanji domain + compile lowering (draft.kanji →
  KanjiItem; non-N5 = hard finding).
- **Review All framework**: `ReviewAllKind` already reserves `'kanji'`;
  stats reserves the `kanji` category (`enabled:false`); hub door disabled.
- **Tests battery**: kanji-reference/kanji-contract/kanji-station-fm01/
  two-phase-gates/memory-admission + writing/* + vocab-srs/adaptive-scheduler.

### MISSING (this mission builds)
1. `modules/kanji-srs/` — scheduler (3 facets, 2-per-facet rating-neutral
   coverage, adaptive from 3rd appearance), store (InMemory+Pg), resolver
   (3 facet fronts + shared back), eligibility (kanji station completed).
2. DB: migration `0018_kanji_srs.sql` — kanji_srs_cards / kanji_srs_revlogs /
   kanji_srs_sessions (+ drizzle tables + journal).
3. API: `/api/review/kanji/{queue,route,skip,back,reveal,library}`.
4. UI: `/review/kanji` page + runner on the shared card engine; reading
   front (multi word, NO readings/furigana), writing front (cue = anchor
   word kana reading + meaning + hint; canvas free mode; zero glyph leak),
   shared card back (glyph→meaning+explanation→components→selected words→
   stroke count + writing entry) that never scrolls.
5. Enrollment: backfill for kanji-card blocks + live station-completion
   enrollment into kanji-srs; legacy `kj-rec`/`kj-wri` two-card rows migrate
   into the ONE card and retire (`kj-*-migrated`) — the word-level law.
6. Review All slice + stats enablement + hub door.
7. Content schema: optional `componentsFa`/`radicalFa` on the kanji-card
   block (additive), plan/engine schemas carry them, resolver reads them from
   content; Content Studio extract/generate/validate pass them through.
8. The 21 mandatory tests (see TEST-MAP.md).

### Environment notes
- Working tree at start: 2100 files MODE-ONLY diffs (100644→100755, zero
  content changes — a filesystem-copy artifact, NOT real edits). Branch
  `feat/kanji-adaptive-srs` cut from `main` @ d665b89.
- The previous session's "GRAMMAR-REVIEW-ONE-TO-ONE" work is NOT in the repo
  (no commits, no files, no checkpoint dir) — it was never pushed and is
  lost. Do not reference it.
- Deploy: SSH-free pipeline (GHA → GHCR digest → GitHub Release manifest →
  `infra/deploy/apply-release.sh`), per CP-7 docs in
  `ops/checkpoints/kana-rebuild-2026-12/`.

## Architecture decisions (locked)

- **Facets** (canonical order = rotation order):
  `meaning-recognition`, `vocabulary-reading`, `active-writing`.
- **Coverage**: a facet completes coverage at exactly its 2nd effective
  (graded) review — rating-NEUTRAL (unlike vocab's early-complete on
  good/easy). All 6 rotational turns are served by the band queue
  (first-round turns due NOW; second-round gated on the card's real FSRS due).
- **Adaptive**: from a facet's 3rd appearance — kanji-local weakness:
  `2*again(decayed 14d) + 1.5*hard(decayed) + 1.5*hardStreak + lastBonus
  − 0.75*easy(decayed 14d)`; starvation guard (>21d), anti-consecutive,
  no-three-in-a-row (same shape as the vocab selector).
- **Skip**: `advanceSession` + `extendSession([{kanjiId, facet}])` → card
  re-queued at session tail, same facet; no FSRS/facetStats write.
- **Legacy kj rows**: `migrateLegacyKanjiCards` merges kj-rec+kj-wri into one
  kanji_srs card (keeps the more-reviewed schedule; seeds facet history from
  each card's reps), retires both rows `kj-rec-migrated`/`kj-wri-migrated`.
  Station route stops legacy kj enrollment; enrolls kanji-srs instead.
- **Anchor words at review time are learner-gated**: only words whose
  teaching station the SAME learner completed (VOCAB_WORD_SOURCE + completed
  set), exactly like the vocab engine's own gate.
- **Reading facet front**: 2–3 learner-taught anchor words (rotating subset by
  round), word surface in the display-form law but furigana HIDDEN (the
  reading IS the answer); back shows per-word reading + meaning with
  per-word self-verification (recorded as observation, never FSRS-graded).
- **Writing facet front**: cue = anchor word kana reading + word meaning +
  semantic hint (rotating cue word by round); NO glyph, no furigana, no
  stroke guide anywhere on the front; canvas = free mode; after flip the
  back shows the glyph + numbered stroke order + shared back.
- **Components/radicals**: optional `componentsFa`/`radicalFa` fields on the
  kanji-card block (additive); authored for 人/国; resolver reads them from
  the content walk; missing fields degrade honestly (hidden section).

## Next step

See CHECKPOINT_LOG.md for progress. Implementation order:
scheduler → store → schema/migration → resolver → API routes → UI runner →
backfill/live-enrollment → Review-All/stats/hub → content fields →
Content Studio pass-through → tests (21) → browser verification → deploy.
