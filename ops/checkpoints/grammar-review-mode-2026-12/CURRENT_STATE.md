# GRAMMAR-REVIEW-MODE 2026-12 — CURRENT STATE

> Single source of truth for the owner mission «سامانهٔ مرور تطبیقی گرامر»
> (2026-12-16): ONE grammar = ONE review item = ONE FSRS card with THREE
> assessment faces (Grammar Recall / Sentence Translation / Fill in the
> Blank) — content, card engine, API, persistence and the ONE review session
> consistent end-to-end. Read this file first, then FINAL-REPORT.fa.md.

## Mission (short)

Every grammar cluster carries ONE primary review card, ONE Review Item ID,
ONE FSRS schedule, ONE next review date and ONE queue position. The three
faces are assessment MODES of that card — never independent cards, schedules
or queues. Only a registered rating (Again/Hard/Good/Easy) advances anything:
the rating advances the single FSRS schedule exactly once, the SERVED face's
performance row records, and the Face Selector picks the next face by real
performance (the initial cycle rotates all faces in canonical order — never
performance-biased). A skip writes nothing and the skipped card returns at
the end of the SAME session with the SAME face. The Grammar filter is a pure
view of the same engine/session as Review All; future chapters author the
dossier in the Lesson-Engine draft and the whole chain works with no engine
hand-editing.

## Status

- **CP-1** (`a378aa3` + fixes `39442a1`, `a6b5fa1`, `668f371`, `26471f8`):
  content + engine + API + UI + tests shipped. Unit 1491/1491 green,
  typecheck/eslint/prettier clean, content-contract R17 green, PG
  integration spec green (in CI — CI run `49796152065` + `49795902406`
  success on `26471f8`).
- **CP-2** — real-browser QA on the dev server: **15/15** (the mission's
  ⑭). Evidence: `download/qa/grammar-*.png` + the QA log (face A front
  leak-free, the shared dossier back, skip same-face return, the mixed
  /review/all queue serving the grammar card «کارت ۸ از ۲۶», the hub door,
  and the FSRS-gated rotation to face B after the learning step with the
  alternatives on the back).
- **CP-3** — release `1.1.0-hanaso40-r01 @ 26471f872c2faeb8d46fb571e4e9f9807fd0dfe0`
  dispatched via the standard GHA (deploy run `49798292140`); the VPS apply
  follows the SSH-free digest-gated path; production QA on hanaso.ir after.
  apply_sql is EMPTY on purpose — the new `0019_grammar_srs` migration runs
  through the standard migrate compose service (the h39-r01 lesson).

## The architecture (what shipped)

1. **The three-face dossier** on `GrammarCluster` (curriculum/types.ts):
   conceptFa / usageFa / structureParts(marker+roleFa) / keyElements /
   examples(ja+reading+fa) + `recall.promptFa` (face A cue) +
   `translation[]` (fa cue → ja answer + `altJa` valid alternatives) +
   `fillBlank[]` (template with EXACTLY ONE '＿＿＿' blank + the PRESET
   deleted element as the answer — authored, never randomly chosen). All
   optional fields follow the honest-absent law (the VocabItem card-back
   precedent). Authored for all 5 FM01 clusters.
2. **The future-chapter path**: `engineGrammarItemSchema.review` (draft YAML)
   → `compile.ts` lowers the dossier VERBATIM into the runtime chapter (the
   old lowering dropped everything after functionFa) → the content-contract
   R17 rule enforces the full dossier + exactly-one-blank + answers ∈
   keyElements + non-duplicate alternatives on EVERY corpus chapter
   (published + compiled drafts — a future chapter cannot land a degrading
   grammar cluster) → the Content Studio exporter renders the dossier into
   `reference/grammar.md` (the ch02 pack re-exported through the official
   extract→generate pipeline).
3. **modules/grammar-srs** — the thin adapter over the generic Mode Engine
   (scheduler.ts: `['recall','translation','fill-blank']` canonical order +
   labels/tasks; store.ts: InMemory + Pg with `app.grammar_srs_cards`
   (PK user+grammar, `card`/`mode_stats` jsonb) + `app.grammar_srs_revlogs`
   (idempotent on clientReviewId, advisory prefix 126600); resolve.ts: the
   content registry over CHAPTERS, the per-face validity gate (a face
   without content never serves), the deterministic exercise rotation on
   reps, preview intervals). NO face ever carries an independent schedule —
   `modeStats` is sub-information of the one card.
4. **API** `POST /api/review/grammar`: one graded retrieval → the single
   FSRS card advances exactly once (Again → Relearning, never a new card),
   the served face's row records; idempotent on clientReviewId; `unknown_grammar`
   is honest. Learning event `grammar_review_logged` (the event-name
   registry extended).
5. **The ONE queue/session**: `kind:'grammar'` entries in
   `buildReviewAllQueue` (mode = the transient face); `categoryOfRef` →
   'grammar'; the legacy `gr` rows DEDUPE when the engine owns the grammar;
   `migrateLegacyGrammarCards` carries the legacy schedule onto the engine
   card (progress preserved; the recall face seeds from real reps — never a
   guessed rating) and retires the legacy row (`gr-migrated`, added to
   RETIRED_KINDS); the backfill runs migrate FIRST then enroll (a migrated
   card counts as existing — a learner with legacy progress is NEVER reset
   to New), then ensureCoverage. Station completion (grammar/structure
   stations via `grammarClustersOfStation`) enrolls the one card; the
   legacy enroll no longer creates `gr` rows.
6. **UI**: `GrammarReviewRunner` (the shared card engine — three leak-free
   fronts: the recall cue / the Persian sentence / the Japanese sentence
   with the blank) + `GrammarBack` (THE one shared teaching dossier — the
   current question's answer highlighted inside the same fixed reference:
   answer block → pattern → concept → usage → structure → key elements →
   examples). Wired into `session-view.ts` + `all-review-runner.tsx`
  (embedded mode, rating routes to /api/review/grammar, skip/reveal/back
   through the ONE session).
7. **Stats**: `grammar.cardsTotal` = engine cards + the still-live legacy
   gr rows (retired rows leave the grammar bucket by kind).

## The 14 mandatory tests — where each lives

| # | Test | Where |
| - | ---- | ----- |
| ① | new grammar generation + import (incl. 3 faces) | unit ① (the FM01 dossier + the draft→compile carry) + content-contract R17 (corpus) |
| ② | the three faces ask/answer correctly | unit ② (per-face DTO + leak rule + rotation) + browser QA 1/2 |
| ③ | one shared card-back dossier | unit ③ (byte-equal reference across faces; only the answer block differs) |
| ④ | the initial rotation coverage | unit ④ (A→B→C canonical; a weak rating never skips/reorders — the FSRS learning steps end back on the canonical path) |
| ⑤ | Again/Hard/Good/Easy differently move the face priority | unit ⑤ (need ordering Again > Hard > Good ≥ Easy; weakness ordering) |
| ⑥ | later reviews select the weak face more | unit ⑥ (30-encounter life: the weak face most served, no face starved) |
| ⑦ | ONE FSRS schedule per grammar | unit ⑦ (one card advance, one revlog, idempotent submit) + PG spec |
| ⑧ | faces never carry independent cards/queues | unit ⑧ (one queue entry per grammar; modeStats sub-info; content gate) |
| ⑨ | skip changes nothing; same-session same-face return | unit ⑨ + browser QA 3 (skip → END of session, same face A, no FSRS write) |
| ⑩ | flip/refresh/exit never advance the selector | unit ⑩ (purity; stable re-derive across fresh builds) |
| ⑪ | Review All + the Grammar filter = ONE engine | unit ⑪ (unified queue + pure filter + one counter source + legacy dedupe + the carry) + browser QA 4 |
| ⑫ | API + PostgreSQL storage | PG spec `tests/integration-pg/grammar-srs.spec.ts` (real PG18 in CI: enroll/submit/idempotency/coverage/carry) + browser QA (the real POSTs) |
| ⑬ | future-chapter sample content generated + validated | the n5-lesson-01/02 draft dossiers (authored) + compile carry test + R17 over the compiled corpus |
| ⑭ | real browser/runtime | browser QA 15/15 on the dev server (mobile 390×844) + hanaso.ir production QA below |

## Production QA (hanaso.ir) — pending CP-3 apply

To be filled after the apply + prod QA.

## Follow-ups (out of scope, recorded)

- The kanji engine's `cardsTotal` (stats.ts) counts only legacy kanji rows
  (`kanjiLegacy`) — post-h39-migration the engine cards are missing from
  that total. The grammar category now does it correctly (engine + legacy);
  the kanji one-liner can copy the same pattern in a future pass.
- n5-lesson-02's draft still carries 4 pre-existing placeholder hard
  findings (C-ORDER-TILES) — the corpus skips it until the draft completes;
  its grammar dossier (ね) is authored and ready.
- The dependabot minor-and-patch PR (a262dab5) failed its own CI — the
  owner's dependabot flow, unrelated to this mission.
