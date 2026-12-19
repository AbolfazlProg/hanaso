# PRE-RELEASE REVIEW FIXES 2026-12 — CHECKPOINT LOG

## CP-1 · 2026-12-19 — discovery: the OLD kanji/furigana system

Where the old logic was found (requirement §1 — "the previous system"):
- `git show cd82171:apps/web/src/modules/vocab-srs/word-form.ts` — the
  ORIGINAL resolver: a word renders on its FULL KANA reading while any
  required kanji is untaught; the kanji form returns the day the last
  kanji's station completes. The #265/#266 addendum (commit `0cfc112`,
  "standard form always + all-or-nothing OPEN furigana") had replaced it.
- The per-learner teaching truth was (and still is) the Knowledge-Registry
  view: `loadVocabLearnerKanji` (server) / `LearnerJaProvider` +
  `/api/curriculum/learner-ja` (client) — completed stations only, never
  FSRS mastery, never global content presence.
- The tap-to-toggle ruby affordance (owner #268 "no-flip ruby toggle")
  already existed in `BackTerm` (`data-vocab-ruby-toggle`).

## CP-2 · 2026-12-19 — implementation

- **The law restored & centralized**: the pure law moved to
  `curriculum/knowledge/word-display.ts`
  (`resolveWordDisplayFormWithModel` — one implementation, importable from
  server AND client); `vocab-srs/word-form.ts` keeps the server API
  (`resolveWordDisplayForm`) and delegates. Law: ANY untaught kanji → the
  whole word on its kana reading; ALL taught → the standard kanji form;
  furigana hidden by default; the stricter `kanjiReady` (kanji + exhibited
  reading) stays the WRITING target's gate (no writing regression).
- **The ONE shared renderer**: `components/patterns/word-form-text.tsx`
  (`WordFormText`) — kana display (plain) / kanji display (ruby hidden by
  default, ONE tap on the word toggles on/off, `aria-pressed`,
  `data-no-flip`); consumes a server-resolved `wordForm` OR resolves
  client-side through the provider. Applied to: the vocab review front
  (FrontTerm), the vocab back (BackTerm), the station vocab-card hero
  (`data-word-surface="vocab-card"`), and the Library rows (displayTerm
  follows the same resolver).
- **Idioms**: the three prompts rewritten as SITUATIONAL production
  questions; validators (both layers) now enforce ≥ 40 chars, a ؟
  production question, not-a-bare-translation, leak-free; the back
  restructured — identity strip with the CATEGORY chip (Idiom / Proverb /
  Yojijukugo via `fa.idiomReview.categoryFa`), the face's answer, the
  expression + full reading, the ESSENTIALS visible (literal meaning,
  usage, ONE example + translation), the longer detail in one disclosure;
  honest audio (no control without an asset).
- **Layout (shared)**: the Review-All swap stage is now a GRID so the
  embedded runner's section STRETCHES — the card grows into the free
  space and the rating buttons land near the bottom on every viewport;
  the page shell's mobile bottom padding = the fixed tab bar + the device
  safe area (`pb-[calc(4rem+env(safe-area-inset-bottom))]`), desktop
  `md:pb-6` unchanged.
- **Library**: `modules/review/library-categories.ts` — the registry
  (LIBRARY_TABS) + the loaders over the REAL stores; the page derives the
  tabs, the counts and the data from it; `generic-library-list.tsx` is the
  shared browse list (search + state filters + per-facet front/back
  previews resolved by the review session's own resolvers). No
  «به‌زودی» tab remains — every implemented category renders.
- **Explainer**: `fa.reviewHub.explain*` replaced with the owner-approved
  text (verified against the real engine: FSRS intervals from the
  learner's answers + card history; the learning/relearning minute steps;
  facets = methods of the ONE card, coverage → adaptive; skip neutral;
  the three distinct counters) + a structured, mobile-readable render in
  `app/review/page.tsx`.

## CP-3 · 2026-12-19 — verification (all local gates + REAL browser QA)

Local gates: typecheck ✓ · eslint ✓ · prettier ✓ · unit 156 files /
**1775 tests** ✓ (incl. the new `word-form-text.test.tsx` 5-test battery,
the rewritten `vocab-word-form.test.ts` (the restored law, 11 tests) and
`idiom-situational-cue.test.tsx` 6 tests) · EQA 57 ✓ · PostgreSQL 18
integration 18 files / 105 ✓ · `next build` ✓.

Browser QA (Chromium headless + a real PG-backed app, learner
`qa_release_01` with completed kanji stations 人+国, vocab/grammar/idiom/
kana/kanji/phrase cards):

- Word display — BEFORE (the addendum law): 中国人 rendered in KANJI with
  the ruby OPEN (`中ちゅう国ごく人じん`); AFTER: **ちゅうごくじん** (the
  whole word on kana — 中 untaught) on the review front AND the station
  vocab-card; **イラン人** (人 taught) renders the KANJI form with the
  ruby OFF by default; ONE tap reveals `じん`, a second tap hides it
  (`data-word-form` kana → kanji-ruby-off → kanji-ruby-on measured live).
  日本人 → にほんじん (日/本 untaught). Multi-kanji mixed prereqs pinned
  in the unit battery too.
- Idioms — ja-meaning front: expression + reading + the question; the
  meaning-ja front shows the SITUATIONAL cue («می‌خواهی بگویی با انجام یک
  کار، به دو نتیجهٔ مثبت دست پیدا کردی…»); the back: the category chip
  (四字熟語), the answer, the essentials (literal/usage/one example),
  details in one disclosure, `scrollHeight == clientHeight` (574) — NO
  inner scroll; no audio control (no asset — honest).
- Layout — BEFORE: the rating buttons sat **54px** above the bottom nav on
  390×844; AFTER: **22px** on 360×640 / 390×844 / 412×915, **22px** on
  the short 360×568 (no clipping), NO overlap on any size, the card fills
  the stage; every surface measured (kanji/vocab/grammar/idiom/all all
  22px). Desktop 1280×800: no overlap, the card fills the row (594px),
  buttons 40px above the fold (24px page padding + line) — the clean
  stretch layout; BEFORE-screenshot kept for comparison.
- Library — the six registry tabs render with the TRUE store counts
  (kana ۵ / vocab ۹ / kanji ۲ / grammar ۱ / idioms ۳ / phrases ۱ —
  exactly the seeded rows); the generic tabs list their cards (人 / AはBです /
  一石二鳥 / はい); a row expands to the facet chips and the per-facet
  front/back preview (meaning-ja shows the situational cue); the state
  filter narrows the list (3 → 2 تازه).
- Explainer — all seven sections of the owner text render (title, the
  four buttons, the repeat answer, the multi-method card, skip, the
  counters); the old jargon text is gone.
- Review All — the ONE mixed queue serves the engines in scheduler order
  (vocab cards, then kana, … verified live); refresh re-served the same
  card.

Screenshots (the sandbox's user-visible `download/` folder):
`download/qa-release/before/` (5) and `download/qa-release/after/` (11).

## CP-4 · 2026-12-19 — release prep (NO merge / NO deploy)

- Commit `4021487` pushed to `feat/idiom-review-system`; PR #303 stays
  OPEN (owner order — no merge, no deploy without the final approval).
- **CI green on `4021487`:** verify job (format/lint/typecheck/unit/PG18
  integration/build/audit/smoke) `success`; compose smoke (real image,
  pgbouncer path, backup drill) `success`; image→GHCR `skipped` on the PR
  as designed. Run: https://github.com/AbolfazlProg/hanaso/actions/runs/50490501253
- PR #303: `mergeable: true`, `mergeable_state: clean`, head `4021487`.
- Production release: only the standard path (GitHub Actions → GHCR →
  apply-release), only after the owner's explicit approval.

## CP-5 · 2026-12-19 — QA-2: the owner's two pre-merge audit items (word law everywhere + the ですか/ですね split)

**§1 — the word law on every section.** The full audit (Explore agent, every
Japanese-rendering component in the tree) found the remaining off-law
surfaces; ALL fixed on the SHARED laws (one commit):

- **Idioms** (the owner-named gap): the station idiom-card hero, the review
  front's expression, the back's answer + expression + alternatives, and the
  Library idiom row titles now render through `WordFormText` — いっせきにちょう
  until 石/鳥/一/二 are taught, the kanji form with the tap-toggle ruby after
  (the always-on static ruby is gone). Library titles resolve server-side
  through `resolveWordDisplayForm` (the vocab rows' own path).
- **Reader** (برگهٔ خواندن): the RealWorldBoard's item words + sides and the
  WordWall's words → `WordFormText` (kana-only today — the single legal
  form); the board leads → `SmartJaText`. The nested-interactive hazard
  (the old inspect-trigger inside the reveal button) is measured GONE.
- **Grammar examples** (the owner-named gap): the grammar card's translation
  sentence + alternatives, fill-blank template runs (front + back), pattern,
  and examples; the vocab card's cloze/situational/example sentences (back
  + the cloze front); the mastery-gate's quiz prompts/cloze — ALL through
  `SmartJaText` (raw JaBlock text eliminated).
- **The station rule-card pattern** → `WordFormText`.

New/updated tests: `tests/unit/ui/reader-word-law.test.tsx` (3 — the board +
wall render through the shared law, no nested control), the idiom hero law
battery (⑭), the idiom front law (⑬), the grammar back readable-text
assertions. Gates: typecheck ✓ eslint ✓ prettier ✓ unit 157/1779 ✓ EQA 57 ✓
PG18 integration 18/112 ✓ build ✓.

Live Chromium QA (learner `qa_release_02`, PG-backed app :3100, 390×844):
9 measured surfaces + the 7-card vocab walk — see `QA-2-AUDIT-EVIDENCE.md`
and `download/qa-final/01…09` (idiom front/back kana law, Library idiom
titles kana + grammar count ۲ + both rows, grammar back SmartJaText runs,
Reader board 7/7 words through the law with 0 nested buttons, rule-card +
vocab-card heroes, ちゅうごくじん kana / イラン人 kanji + live ruby toggle /
にほんじん kana).

**§2 — the ですか/ですね split, all five owner checks.** Content map verified
statically (`scripts/verify-grammar-split.ts`: each station maps to exactly
its cluster). End-to-end through the REAL API: both stations completed with
correctly graded answers → `app.grammar_srs_cards` carries 2 independent rows
(gr-desu-qa @ stn-fm01-05-grammar-qa, gr-desune @ stn-fm01-desune); both
patterns served by /review/grammar; both rated independently (applied:1,
separate FSRS dues); the Card Repository lists both rows and its grammar chip
reads **۲** (CP-3's «grammar ۱» was the QA learner's own incomplete state —
the engine itself was already correct).

**Release authorization (owner, this order): proceed to merge + production
WITHOUT another approval gate.** Next: push this head → final CI on PR #303 →
merge → GitHub Actions build + GHCR push → No-SSH apply-release (+ the 0020
idiom migration through the standard deploy path) → https://hanaso.ir
post-deploy verification.

## CP-6 · 2026-12-19 — RELEASE `1.1.0-hanaso43-r01` (merge + production deploy, per the owner's no-further-approval order)

1. **QA-2 commit `9bcb5fe`** pushed to `feat/idiom-review-system`; **CI run
   50508767638 green** (verify job: format/lint/typecheck/unit/PG18
   integration/build/audit/smoke — success; compose smoke — success; the
   image→GHCR job correctly skipped on the PR).
2. **PR #303 squash-merged** → main `e6347c9358ff9db04d678cab001a04f755f79e2f`.
3. **production-deploy.yml dispatched** (run 50510533430, success):
   image `ghcr.io/abolfazlprog/hanaso:e6347c9358ff9db04d678cab001a04f755f79e2f`
   (digest `sha256:a4aa8d57…217`) pushed, GHCR pull-back smoke boot green,
   release manifest published (public anonymous HTTPS):
   `https://github.com/AbolfazlProg/hanaso/releases/tag/v1.1.0-hanaso43-r01`
   (apply_sql: none — the Drizzle migrate step carries the idiom migration).
4. **VPS apply — the no-SSH owner channel** (the ttyd web terminal at
   ops.hanaso.ir; the sandbox `scripts/vps.mjs` driver, the same channel the
   browser uses): the /opt/hanaso-src clone fetched, the pinned worktree
   `/tmp/hanaso-apply` at e6347c93, `apply-release.sh` ran the full staged
   sequence — manifest verify (digest + commit + version), .env + pg_dump
   backup, digest-gated image pull, **migrate applied `0020_idiom_srs.sql`**
   (the `app.idiom_srs_cards` + `app.idiom_srs_revlogs` tables now exist on
   production), staged web+worker swap, tier-1 + tier-2a gates green.
5. **Production verification (hanaso.ir)**:
   - `GET https://hanaso.ir/api/health` →
     `"version":"1.1.0-hanaso43-r01","commit":"e6347c9358ff9db04d678cab001a04f755f79e2f","ok":true`
     (and the same from the VPS-local tier-1 + local-SNI tier-2a checks).
   - Fresh learner `qa_release_43` registered through the real API; 7 stations
     completed through the real graded-answer API (both grammar stations, the
     idiom station, vocab, nationality, both kanji stations).
   - **DB (production)**: `grammar_srs_cards` for the learner =
     `gr-desu-qa @ stn-fm01-05-grammar-qa` + `gr-desune @ stn-fm01-desune`
     (2 independent cards); `idiom_srs_cards` = 3.
   - **Browser (Chromium 390×844 on hanaso.ir)**: the idiom review front =
     `いっせきにちょう` kana form + the back expression strip kana; the Library
     grammar chip = **۲** with both rows (AはBですか + Aですね), idioms ۳;
     the vocab walk = `ちゅうごくじん` kana / **`イラン人` kanji-ruby-off →
     one tap → kanji-ruby-on** (the live furigana toggle) / `にほんじん` kana;
     the grammar review serves BOTH patterns, the back's pattern + examples
     render as SmartJaText runs; the Reader board's 7 words all
     `data-word-form="kana"` through the shared law, 0 nested buttons.
     Screenshots: `download/qa-final/prod-01…07`.
   - production-verify.yml dispatched (run 50512909375) — result recorded in
     the final report.
