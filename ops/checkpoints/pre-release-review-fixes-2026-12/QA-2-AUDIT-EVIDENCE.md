# PRE-RELEASE QA-2 — the owner's two final audit items (2026-12-19)

> The owner's pre-merge directive: (۱) audit the Kanji/Kana/Furigana word law
> on EVERY section — especially the Reader, the grammar examples and the
> idioms; (۲) verify ですか/ですね are TWO independent grammar targets, review
> items and FSRS cards, visible in the Card Repository with a TRUE count.
> Environment: local PG18 (127.0.0.1:5433/hanaso), the PR-#303 branch built
> with the pre-release-fix code, real HTTP API + real Chromium (agent-browser,
> 390×844), learner `qa_release_02` (registered through /api/auth/register).

## §2 — the ですか/ですね grammar split (ALL FIVE owner checks)

1. **Both targets exist** — content registry: `gr-desu-qa` (pattern `AはBですか`,
   teaching home `stn-fm01-05-grammar-qa`, lineRefs L7) and `gr-desune`
   (pattern `Aですね`, teaching home `stn-fm01-desune`, lineRefs L5), each with
   the full three-face dossier (recall + translation + fill-blank). Static
   map verified with `scripts/verify-grammar-split.ts`:
   `stn-fm01-05-grammar-qa → gr-desu-qa`, `stn-fm01-desune → gr-desune`
   (no other cluster maps to either station).
2. **Each has its own Review Item + FSRS card** — after completing BOTH
   stations through the real API (correct graded answers via
   `/api/curriculum/station` `action:grade`, then `action:complete`):
   ```sql
   SELECT grammar_id, enrolled_station FROM app.grammar_srs_cards;
    gr-desu-qa | stn-fm01-05-grammar-qa
    gr-desune  | stn-fm01-desune          -- 2 rows, each its own card
   ```
3. **Both served by the review surfaces** — `/review/grammar` renders BOTH
   patterns (`AはBですか` + `Aですね`) in the queue; rating each through
   `/api/review/grammar` returns `applied:1` with separate FSRS dues.
4. **Both shown in the Card Repository** — `/library?tab=grammar` lists both
   rows (AはBですか — پرسش بله/خیر…; Aですね — تأیید چیزی که فهمیده‌ای…).
5. **The count matches the data** — the grammar tab chip reads **۲**
   (`data-library-tab-count="grammar"`), exactly the seeded rows
   (kana ۵ / vocab ۷ / kanji ۲ / grammar ۲ / idioms ۳ / phrases ۱ for this
   learner). The CP-3 «grammar ۱» was the QA learner's own state (only ONE
   grammar station completed then) — the engine was already correct; the
   fresh end-to-end walk above now proves both.

## §1 — the word law on EVERY section (the audit + the fixes)

The audit found the word-shaped surfaces that were NOT on the shared law
(see the fix commit): the idiom expression surfaces (static always-on ruby),
the Reader's board/wall words (raw text + a nested-interactive hazard), the
grammar card's Japanese runs (raw text), the vocab card's dossier sentences
(raw), the mastery-gate quiz prompts (raw), the Library generic row titles.
All now render through the ONE shared law:

- **WORD displays → `WordFormText`** (`components/patterns/word-form-text.tsx`
  over `word-display.ts`): idioms (station idiom-card hero, review front,
  back answer + expression + alternatives, Library row titles), the Reader
  board words/sides + the WordWall words, the station rule-card pattern.
- **SENTENCE displays → `SmartJaText`** (the shared sentence law over the same
  knowledge model): the grammar card's translation/alternatives/fill-blank/
  pattern/examples (back + fill-blank front), the vocab card's cloze/situational/
  example sentences (back + cloze front), the mastery-gate prompts/cloze,
  the Reader's board leads.

### Live Chromium evidence (learner `qa_release_02`; PG-backed app :3100)

| # | Surface | Measured DOM | Verdict |
|---|---------|--------------|---------|
| 01 | Idiom review front (ja-meaning) | `[data-word-form="kana"]` = `いっせきにちょう` (石/鳥/一/二 untaught → the WHOLE expression on its kana reading) + the reading line | ✓ |
| 02 | Idiom back (ja-meaning) | answer = the meaning; the expression strip `[data-word-surface="idiom-back-expression"]` = `kana`/`いっせきにちょう`; essentials visible; details disclosure closed | ✓ |
| 03 | Second idiom (七転び八起き) front | `kana` = `ななころびやおき` | ✓ |
| 04 | Library idiom tab | count ۳; row titles `いっせきにちょう` / `ななころびやおき` / `ねこのてもかりたい` (server law-resolved) | ✓ |
| 05 | Library grammar tab | count **۲**; both rows `AはBですか` + `Aですね` | ✓ |
| 06 | Grammar review back (recall) | the pattern `Aですね` and the example `ソラさんですね。` render as `.fg` runs (SmartJaText) — no raw text | ✓ |
| 07 | Reader — the reading-sheet board (`stn-kana-17-hira-reading`) | all 7 board words `[data-word-form="kana"]` (わたし/ねこ/くるま/ほん/えき/すし/いぬ) through WordFormText; **0 nested buttons** inside the reveal button (the old inspect-inside-button hazard is gone); leads render through SmartJaText | ✓ |
| 08 | Station rule-card pattern (`stn-fm01-12-grammar-mo`) | `[data-word-surface="rule-card-pattern"] data-word-form="kana"` = `A も B です` | ✓ |
| 09 | Station vocab-card hero (`stn-fm01-11-vocab2`) | `[data-word-surface="vocab-card"] data-word-form="kana"` = `かんこくじん` (韓 untaught → the whole word on kana, 国 taught not withstanding — the ANY-untaught law) | ✓ |
| — | Vocab review walk (7 cards, live) | `だいがく/〜さん/せんせい/わたし` kana-only → as-is; **`ちゅうごくじん`** (中 untaught) → kana; **`イラン人`** (人 taught) → `kanji-ruby-off` → one tap → **`kanji-ruby-on`** (the instant toggle, live-measured); `にほんじん` (日/本 untaught) → kana | ✓ |

The WordWall (the same station's closing block) is locked by the new unit
battery `tests/unit/ui/reader-word-law.test.tsx` (3 tests) + renders through
the exact same shared call as the live-verified board words; the remaining
station blocks are kana quizzes (no word display).

Screenshots: `download/qa-final/01…09` (the sandbox user folder).

### The scoped exclusions (documented, deliberate)

- **Kanji-teaching surfaces** (the kanji station card/writing card, the kanji
  review's reading facet) intentionally keep the §٥ dim-not-substitute law —
  the focus kanji must stay visible while being taught/reviewed.
- **PoC playground pages** (`/poc/*`, declared reference-only) keep their
  static renderers.
- The dialogue/teaching SENTENCE law (SmartJaText ruby behavior) is unchanged
  by design — the word-substitution law governs WORD displays (this file's
  scope); both laws share the one knowledge model.

## Gates (local, the PR head with the fixes)

typecheck ✓ · eslint ✓ · prettier ✓ · unit **157 files / 1779 tests** ✓ ·
EQA 57 ✓ · PG18 integration **18 files / 112 passed** (+1 skipped) ✓ ·
`next build` ✓ (the running QA app is this exact build).
