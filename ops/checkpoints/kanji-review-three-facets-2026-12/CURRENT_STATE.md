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
- [x] CP-1 — the teaching dossier + EQA-12 K8..K12 (commit 9e665aa).
- [x] CP-2 + CP-3 — the three-facet engine + the dedicated runner & shared back (commit f58d9db).
- [x] CP-4 + CP-5 — the future-chapter content engine + the 21-test battery (commit 94c3ead).
- [x] CP-5b — two runtime fixes found by the real-browser QA (2026-12-18/19):
  - `8142ec3` the legacy kj-rec/kj-wri carry is date-shape safe (the h39-r02
    lesson, grammar-srs verbatim) — a card that round-tripped PG jsonb carries
    its dates as ISO strings; the Pg integration spec caught it.
  - `88ce2d0` the writing pad's aria-label never names the answer glyph — the
    default label (`محل نوشتن 人 — ۲ ضربه`) was a screen-reader leak of the
    answer on EVERY review write face (kanji + kana + vocab); all three now
    pass a neutral `padAriaLabelFa`.
- [x] CP-6a — dev runtime QA (2026-12-19): real station-API seeding (both
  kanji stations walked with real exercise grading + writing practice),
  real PG, real browser (Playwright/Chromium) — **35/35 PASS** covering the
  three facets' fronts/backs, the rotation (meaning→reading), the adaptive
  3rd review serving WRITING (starvation share), skip neutrality (same facet
  on return), the zero-leak laws (concept / readings / furigana / glyph /
  stroke guide / aria-label, visible AND in-DOM), the untaught-kanji markers,
  the no-scroll law at 390×844 and 1440×900, and the real stroke drawn on the
  SVG pad (judged + recorded). Evidence: `download/qa-kanji/*.png` + the QA
  scripts (`scripts/qa-kanji-seed.mjs`, `qa-kanji-browser.mjs`,
  `qa-kanji-writing.mjs` — session tooling, out of the repo).
  Full battery after the fixes: tsc/eslint clean, **1729/1729 unit** +
  **101 integration (8 skipped)** green.
- [x] CP-6b — **RELEASED `1.1.0-hanaso42-r01`** (2026-12-19): PR #302 (CI green
  both jobs) squash-merged → main `741fe061fdd9` → the standard no-SSH path:
  GHA build → GHCR image + digest → public release manifest
  (`v1.1.0-hanaso42-r01`) → `apply-release.sh` from the pinned-commit worktree
  on the VPS admin terminal (backup, migrate, staged swap, gates) →
  `GET https://hanaso.ir/api/health` →
  `"version":"1.1.0-hanaso42-r01","commit":"741fe061fdd9…"`. PR #301 (the
  parallel pre-architecture branch, dirty vs main) closed as superseded.
- [x] CP-6c — production QA on hanaso.ir (2026-12-19): fresh account
  `qa42k3519697` via the real register API; ALL 30 FM01 stations walked with
  real exercise grading (server-side answer key, 123/123 practice exercises)
  + the two kanji stations' writing records → both kanji cards enrolled
  (`/review/kanji` SSR `queueLength=2`). API contract: meaning Good → applied
  (both), same-`clientReviewId` replay → duplicate, unknown kanji →
  `unknown_kanji`, the retired `recognition` mode → 400. Browser (mobile
  390×844): round 1 — review #2 = READING (the rotation), 中国人/韓国人 with
  the dimmed 中/韓 markers, zero furigana, back readings, no-scroll, both
  cards rated Good through the real UI; round 2 (a controlled QA-account
  nudge) — review #3 = WRITING (the adaptive starvation share), the clue rows,
  the glyph absent (visible AND in-DOM), the hint, the pad, the reveal
  (glyph=人 + the stroke-order guide), no-scroll, rated Good; round 3 — the
  hub کانجی door + the /review/all mixed queue. Screenshots:
  `download/qa-kanji-prod/*.png` + `download/qa-kanji/*.png` (dev).
  production-verify.yml dispatched (run 50404163920) — its GitHub-runner polling
  again rides the **known shared front-line incident** (the h41-r01 precedent,
  classified non-fatal): the route serves the exact target release from the
  sandbox (tier-1: HTTP 200, `1.1.0-hanaso42-r01 @ 741fe061fdd9`) AND from the
  VPS's own local SNI (tier-2a, identical payload).

## Honest notes

- FM01's nationality words (日本人・中国人・韓国人) carry kanji that are NOT
  taught in this chapter (日/本/中/韓) and 韓 is not in the N5 reference at
  all — the reading facet therefore displays such words with the
  «not-yet-learned kanji» educational marker (dimmed glyph + badge, §۵'s
  marker branch) while the TARGET kanji stays the highlighted question.
  The bare-kanji display of an untaught kanji never happens anywhere.
- The meaning facet's answer is the CONCEPT (meaningFa + conceptFa), not the
  on/kun reference lists (D-0006: readings ride inside words).
