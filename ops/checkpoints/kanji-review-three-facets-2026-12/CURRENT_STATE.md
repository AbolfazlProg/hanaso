# KANJI-REVIEW-THREE-FACETS 2026-12 — CURRENT STATE

> Single source of truth for the owner mission 2026-12-18: «سیستم آموزش و
> مرور تطبیقی کانجی» — the kanji teaching + adaptive three-facet review
> rebuild, built on the SHIPPED word-level review architecture
> (mode-engine 2026-12-14 / grammar-srs 2026-12-16).

## The mission (short)

Every kanji = ONE review item = ONE FSRS card = ONE queue entry, measured by
THREE assessment facets (the grammar three-face law, applied to kanji):

- **A. meaning** — شناخت شکل و مفهوم: the glyph on the front; the CONCEPT is
  the answer (never on the front).
- **B. reading** — کاربرد در واژگان و خواندن: ≥2 real TAUGHT words carrying
  the kanji on the front (NO readings / furigana before the answer); each
  word's reading is the answer, revealed per word.
- **C. writing** — نوشتن از حافظه: kana readings + Persian meanings of ≥2
  taught words + a semantic hint on the front (the glyph NEVER appears); the
  learner writes the kanji in the WritingCanvas (free mode, zero-spoiler
  guide); the glyph + stroke order reveal after the answer.

Plus: real CONCEPT teaching in the stations (§۱), the vocab prerequisite law
for every word the kanji surfaces use (§۴), one shared no-scroll card back
(§۳), the site-wide kanji-spelling display law consolidated in ONE module
(§۵), the content-studio/lesson-engine schema + validator so future chapters
generate all of this automatically (§۷), and the full 21-test battery (§۸).

## Phases (small, recoverable checkpoints)

- **CP-1 — content + teaching + validation (§۱/§۴)**:
  `KanjiItem` grows the three-facet dossier (conceptFa / components /
  mnemonicFa / readingWordIds / writingWordIds / writingHintFa); FM01's
  人 + 国 authored; the teaching card renders the concept; EQA-12 grows
  K8 (concept mandatory) / K9 (dossier words = taught-before vessels) /
  K10 (reading facet ≥2 words) / K11 (writing clues sufficient + leak-free) /
  K12 (one kanji per station objective).
- **CP-2 — the engine (§۶)**: KANJI_SRS_MODES = meaning/reading/writing;
  the kanji coverage law (the first TWO graded reviews rotate facets —
  buttons never bias the selector; adaptive from review 3: Again ↑ strongly,
  Hard ↑ less, Good ↓ a little, Easy ↓ more; unseen facets keep a starvation
  share); Skip = no FSRS, no facet advance, same facet on re-serve.
- **CP-3 — the UI (§۲/§۳)**: a dedicated kanji review runner (the shared card
  engine) + `KanjiBack` (the one dossier back, answer highlighted, no
  scroll) + the writing pad on the writing front (WritingReviewStepper —
  one square canvas, zero-spoiler guide).
- **CP-4 — the content engine (§٧)**: lesson-engine schema + compile
  lowering + draft gates; content-studio extract/validate carry the
  dossier; a sample future-chapter kanji target validates (test #20).
- **CP-5 — tests (§۸)**: the 21 mandatory tests green.
- **CP-6 — QA + release**: real API + real browser QA, then the standard
  no-SSH deploy path (GitHub Actions → GHCR → apply-release).

## Status

- [x] Discovery complete — the shipped architecture mapped (2026-12-18).
- [ ] CP-1 … CP-6.

## Honest notes

- FM01's nationality words (日本人・中国人・韓国人) carry kanji that are NOT
  taught in this chapter (日/本/中/韓) and 韓 is not in the N5 reference at
  all — the reading facet therefore displays such words with the
  «not-yet-learned kanji» educational marker (dimmed glyph + badge, §۵'s
  marker branch) while the TARGET kanji stays the highlighted question.
  The bare-kanji display of an untaught kanji never happens anywhere.
- The meaning facet's answer is the CONCEPT (meaningFa + conceptFa), not the
  on/kun reference lists (D-0006: readings ride inside words).
