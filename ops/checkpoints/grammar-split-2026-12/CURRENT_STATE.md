# GRAMMAR-SPLIT 2026-12 — CURRENT STATE

> Single source of truth for the owner directive 2026-12-18: «کارت تجمیعی
> `ですか / ですね` را اصلاح کن و برای هر Grammar Target یک Review Item مستقل
> بساز» — on top of the SHIPPED grammar-srs architecture (GRAMMAR-REVIEW
> 2026-12-16), fixed in PRODUCTION through the standard no-SSH deploy path.

## Mission (short)

The shipped chapter `first-meeting-01` carried ONE merged grammar cluster
`gr-desu-qa` with pattern «ですか / ですね» — two independent grammar targets
sharing ONE review card. The fix splits it into:

- `gr-desu-qa` — `AはBですか` — teaching home `stn-fm01-05-grammar-qa` (L7)
- `gr-desune` — `Aですね` — teaching home `stn-fm01-desune` (L5) — NEW

Each with its OWN three-face dossier (recall / translation / fill-blank), its
OWN legacy fsrs id (`gr-fm01-desu-qa` / `gr-fm01-desune`) and its OWN engine
card (`app.grammar_srs_cards` PK user+grammar). One grammar = one review item
= one FSRS schedule — the merged card is gone.

## Status

- **CP-1 (content + tests)**: split landed on
  `fix/grammar-split-desuka-desune` (from origin/main `d548181`):
  - `chapter-fm01.items.ts` — `gr-desu-qa` narrowed to ですか (lineRefs [L7],
    keyElements ['か']) + the NEW `gr-desune` cluster (lineRefs [L5],
    keyElements ['ね']) with the full R17 dossier.
  - `chapter-fm01.v3.stations.ts` — station fsrsItems follow the split:
    stn 05 declares `gr-fm01-desu-qa`, desune declares `gr-fm01-desune`.
  - `chapter-fm01.v3.ex3.ts` — `ex-fm01-or30-desuka` (the ね discrimination
    drill) retargeted `gr-desu-qa` → `desune-confirmation` (the desune
    station's own guided-covered concept — EQA-10 C-guided-first).
  - `dialogue.first-meeting-01.yaml` — L5 `teaches` now carries both
    `gr-desune` and `gr-desu-qa` (the line contains both).
  - `levels.ts` — the L2 grammar cluster cap 5 → 6 (honest count).
  - Tests: new `①b` split describe in `review-grammar-srs.test.tsx` (3
    tests), `curriculum-content.test.ts` count 5→6, `eqa-gates.test.ts`
    taught-station assertions updated (gr-desu-qa @ stn 05, gr-desune @
    desune). Suites: 184/184 green (grammar-srs + curriculum-content +
    eqa-gates + content-contract R17 on BOTH clusters).
  - Content-studio pack regenerated through the official pipeline
    (extract → generate → validate): `IMPORT-READY`, `payloadEqual=true`,
    `reference/grammar.md` carries both clusters.
- **CP-2 (the controlled DB reset)**: `ops/sql/0020_grammar_split_reset.sql`
  (+ `_rollback.sql`) — archives then deletes the merged card's rows
  (`app.grammar_srs_cards` grammar_id='gr-desu-qa', `app.fsrs_cards`
  item_id='gr-fm01-desu-qa', and the pinned `review_all_sessions` queues
  holding either ref). Other clusters' cards, users, and both revlog tables
  (append-only audit) untouched. Applied via the standard
  production-deploy `apply_sql` path (ON_ERROR_STOP, pinned commit).
- **CP-3 (release)**: production-deploy dispatch `1.1.0-hanaso41-r01` with
  `apply_sql=0020_grammar_split_reset.sql` → image on GHCR (SHA tag + digest)
  → GitHub Release manifest.
- **CP-4 (VPS apply)**: `infra/deploy/apply-release.sh` from the canonical
  worktree on the admin terminal (ops.hanaso.ir — the no-SSH owner channel;
  `scripts/vps.mjs` is the sandbox driver). Digest-gated, staged swap,
  tier-1/tier-2a gates, auto-rollback on failure.
- **CP-5 (production QA)**: real API + real browser on hanaso.ir — see the
  evidence section (to be filled after the apply).

## The QA contract (what PROVES the fix on hanaso.ir)

1. `/api/health` serves the new commit + version.
2. A fresh QA account completes the FM01 stations through the REAL API →
   the grammar engine enrolls BOTH independent cards.
3. `/review/grammar` (the grammar filter of the ONE queue) serves the two
   cards with DISTINCT patterns (`AはBですか` / `Aですね`) — never one merged
   card.
4. Each card's three faces serve and answer correctly: face A (recall cue,
   no leak), face B (translation), face C (fill-blank with the PRESET
   deleted element: か / ね).
5. `POST /api/review/grammar` advances the single FSRS card (idempotent on
   clientReviewId; unknown grammar honest).

## Evidence (all on the LIVE https://hanaso.ir — 2026-12-18)

- Release v1.1.0-hanaso41-r01 @ 28e42038 (digest sha256:1ad5bf97…) — deploy
  run 50309750099 success; VPS apply via the admin terminal:
  `APPLY-EXIT:0`, tier-1 OK (~20s), tier-2a OK; tier-2b = the known front-line
  incident (classified non-fatal). Full log: `evidence/qa41-log.md`.
- DB (ops/sql/0020): BEFORE engine_cards=2 / legacy_cards=6 / pinned=4 →
  AFTER all 0; then the real station completions enrolled BOTH split cards
  (`gr-desu-qa` @ stn-fm01-05-grammar-qa, `gr-desune` @ stn-fm01-desune).
  An older dev account also received both cards via the automatic backfill.
- API: register + full FM01 walk (28/30) → backfill `grammarAlready: 6`
  (was 5); `/review/grammar` server-rendered HTML carries BOTH patterns and
  NO merged one; `POST /api/review/grammar`: applied / duplicate (replay) /
  applied / unknown_grammar.
- Browser, THREE rounds on the live site — 16/16 + 10/10 PASS:
  - R1 face A (recall) for BOTH split cards;
  - R2 face B (translation) — «آیا کیم-سان چینی است؟» / «پس سورا-سان
    هستید، درست است؟»;
  - R3 face C (fill-blank) — `ソラさんは ちゅうごくじんです＿＿＿。` → か and
    `ソラさんです＿＿＿。` → ね.
  - NO merged card in ANY round. Screenshots: `evidence/*.png`.
- Public verdict (run 50320962125): PUBLIC DOWN — the shared front line
  (87.107.129.210) is the same independent incident as h38–h40; hanaso.ir
  (the live production domain) is fully verified.

STATUS: **COMPLETE — the split is live and verified on the real site.**

## Out of scope / honest notes

- The draft `n5-lesson-01.yaml` still carries its own pre-existing content
  shape (not shipped; R17 already enforces its dossier) — untouched here.
- The `stn-fm01-opt-review-desu` optional station and the rest of the
  optional drills keep their authored concepts (only the ね drill's target
  moved to its real concept).
