# CHECKPOINT LOG — REVIEW-WRITING-THREE-BUGS 2026-12

## CP-1 · 2026-12-13 ~12:00 — bug 2 root-caused and fixed (not yet committed)

- Symptom: the Review writing stepper's last character was not registered;
  React logged «Cannot update a component (`VocabReviewRunner`) while rendering
  a different component (`VocabWritingPad`)».
- Root cause: `recordUnit` called `onDone` INSIDE the `setResults` functional
  updater. React may run/defer that updater during render and drops the parent
  setState (or double-runs it under StrictMode), so the last unit's results
  never reached the parent — and the per-index lock then blocked any retry.
- Fix: rewrote `VocabWritingPad` as an explicit state machine
  (`idle → writing → validating → accepted → advancing → reset → done`).
  `commitUnit` runs synchronously in the canvas's `onAttemptComplete` event:
  takes the per-index lock, appends to a results REF, publishes the immutable
  results to the parent BEFORE any reset, then schedules the confirm beat and
  the canvas remount. The canvas key is `${epoch}-${index}-${char}` so every
  unit gets a brand-new canvas (even for repeated characters). Per-card reset
  on `units` change keeps exercises isolated. Flipping/rating mid-writing stays
  optional and carries the already-committed rows.
- Regression: `apps/web/tests/unit/vocab-write-state-machine.test.tsx` — 5
  tests: every unit once + last char, double-commit no-op, Yōon pair り+ゃ,
  brand-new canvas for repeated chars, flip+rate mid-writing with the committed
  row in the POST body. All green. Existing `vocab-write-face.test.tsx` green.
- NEXT: commit CP-1, then bug 1 (compound writing renderer).

## CP-2 · 2026-12-13 ~12:10 — bug 1 fixed: compound kana render as independent glyphs

- Root cause: `scripts/build-kana-writing-data.mjs` built a compound (りゃ・ヒャ…)
  by concatenating the two vendored glyphs at FULL SIZE in the same 1024 box
  (no scale, no offset) — both landed on the same coordinates. `KanaCard`
  then rendered that compound on ONE canvas, so the strokes sat on top of each
  other (the screenshots).
- Fix (data): the builder now emits each code point separately (including the
  small kana ゃ・ゅ・ょ・ャ・ュ・ョ, which had never been shipped) and builds a
  compound with the base kana in place and the small kana scaled to 0.40 and
  moved to the lower right — the real compound layout.
- Fix (renderer): new `components/writing/kana-writing-canvas.tsx` renders one
  `WritingCanvas` per code point in an LTR island (`dir="ltr"` + bidi isolate —
  the Persian RTL page never reverses り+ゃ), base 58% / small 42%, each part
  with its own renderer, bounds and attempt state. The base is written first;
  the small kana is an EMPTY slot until its turn (no answer leak), then gets a
  brand-new canvas; the parent receives ONE global state (strokes 0..4, summed
  metrics) and the narration numbers the small kana's strokes globally
  (`strokeInfoFaAt`, «ضربهٔ ۳ از ۵»). Single-code-point glyphs keep the direct
  WritingCanvas path (byte-identical to before).
- `KanaCard` now loads per-part data, computes offsets/total, renders the
  ready-stage order list per part with global numbers and the part glyph, and
  widens the canvas column for compound cards (44rem + 26rem info).
- Regression: `tests/unit/ui/kana-writing-composite.test.tsx` (6 tests: LTR
  layout/sizing, base-first sequencing + one global state, intro sequencing,
  fresh canvas per part) and a compound-layout test in
  `tests/unit/writing/writing-data.test.ts` (small kana lower-right, smaller).
- Full unit suite: 1606/1606 green.
- NEXT: commit CP-2, then bug 3 (unified review).

## CP-3 · 2026-12-13 ~12:40 — bug 3 fixed: one queue, one session, one writing surface

- Root cause: Review All merged kana-srs + vocab-srs + legacy; `/review/vocab`
  and `/review/kana` read their OWN stores/sessions and ignored legacy `kn`
  (kana) / `kj-*`+`chrk` (kanji) / `gr` (grammar) cards. Counters used three
  different definitions. The owner's 8/14/0 was exactly 8 vocab-srs due + 6
  legacy due (chrk 1 + gr 1 + kj-rec 2 + kj-wri 2) = 14, with kana-srs empty
  (0 honest). User 01a26f06 had 5 kana-srs + 6 legacy `kn` duplicates → the
  kana filter ignored the duplicates; now the unified queue dedupes them to 5.
- Fix: `modules/review/unified-queue.ts` is the ONE queue builder with canonical
  categories and cross-store dedupe; `all-store` now uses it and gained
  `advanceToSession` / filtered `backSession`; `session-view.ts` is the ONE
  loader every view reads (slice from the master pointer, pure category filter,
  absolute indices, one counter); `/review/all|vocab|kana|kanji|grammar|phrases`
  render the SAME `ReviewSessionPage`; the API `advanceTo` moves the master
  pointer past a filtered card without consuming other-category cards;
  `resolveReviewStats` counts from the same snapshot; the hub shows the real
  breakdown and all five category doors are live.
- Writing unification: `components/review-card/writing-stepper.tsx` is the ONE
  writing surface; `VocabWritingPad` is a thin wrapper; the kana writing front
  now uses the same stepper (one unit, the kana's romaji as the prompt) and the
  committed result rides the kana grade (`writingAttempt` in `/api/review/kana`).
- Regression: `review-unified-queue.test.ts` (6), `kana-write-front.test.tsx`
  (1), `review-stats-all-queue` / `review-counters-rootfix` updated to the new
  contract (the 24 phantom legacy rows are gone by construction).
- Verification: tsc clean, eslint clean, 1613/1613 green, build green with
  NODE_OPTIONS=--max-old-space-size=3072 (sandbox OOM at 3.9 GB without it).
- NEXT: commit + push CP-3, browser QA, PR → CI → GHCR → VPS pull-apply → QA.

## CP-4 · 2026-12-13 ~13:05 — browser QA fixes: side-by-side compound row + unified reveal

- Browser QA (dev, 1280×900 and 390×844) found the compound row WRAPPED because
  the base 58% + small 42% + gap exceeded 100%. Fixed to a fixed LTR row:
  `flex-nowrap`, base 58%, small 40%, 2% gap (exactly 100%). Re-measured:
  り and ヒャ are side by side at both widths (13px desktop / 6px mobile gap),
  same row, no overlap, no horizontal overflow. Test asserts the row classes.
- Browser QA also found the unified reveal did not survive refresh: the embedded
  kana/vocab runners heartbeated to their per-category reveal endpoints, never
  to the ONE review-all session. Added an `onReveal` prop to the embedded
  runners; `AllReviewRunner` routes it to `/api/review/all {action:'reveal'}`.
  The legacy runner has no heartbeat (pre-existing), so its face still does not
  persist; recorded as a follow-up, not fixed here.
- Tests: 12/12 on the touched suites, 33/33 on the neighbouring runner suites;
  tsc + eslint clean.
- NEXT: commit + push CP-4; re-run the seeded review QA (reveal persistence,
  filter switching); then PR → CI → GHCR → VPS pull-apply → public QA.

## CP-5 · 2026-12-13 ~13:20 — reveal attribution: the face belongs to the master card

- Browser QA found a cross-card face leak: the ONE session's `revealed` flag
  belongs to the card at the master pointer. A filtered view (e.g. /review/kana)
  starts at a later absolute index; its reveal heartbeat wrote `revealed=true`,
  so on refresh the *master* card (a different category) was shown pre-flipped.
- Fix: `ReviewSessionView.canReveal` is true only when the view's first entry
  IS the master pointer's current card (`slice[0].absIndex === position`).
  `AllReviewRunner` refuses to persist a reveal when `canReveal` is false and
  applies `initialRevealed` only then. A filtered view whose first card is ahead
  simply shows the front face on refresh (no wrong face on another card); a
  view whose first card is the master current still persists its face.
- Regression: `review-unified-queue.test.ts` now 7 tests, including the
  `canReveal` contract after `advanceToSession`.
- Browser QA: kana flip → no request to `/api/review/all` and `/review/all` not
  pre-flipped; vocab flip → persists across reload; all 9 cards unchanged;
  no page errors.
- NEXT: commit + push CP-5, final full verification (tsc/eslint/tests/build),
  PR → CI → GHCR → VPS pull-apply → public QA.

## CP-6 · 2026-12-13 ~15:10 — deployed + production QA

- PR #291 (branch fix/writing-review-three-bugs) merged to main by squash:
  `53ee48032d88cbe5ed7e11dbcd5b2b8f00b2abb8`. CI green: format/lint/typecheck/
  test/integration PG18/build/audit/smoke + compose smoke + image → GHCR.
- `production-deploy.yml` dispatched for 53ee480… @ `1.1.0-hanaso35-r01`:
  run 49118548610 success; release `v1.1.0-hanaso35-r01` published with
  `manifest.json` (digest
  `sha256:da6a2a4076b340c7fa442021c3115a49b1710ea6ebe5ebe9f3e6b681700a8d39`,
  `apply_sql: []`).
- Applied on the VPS via the admin terminal (NO SSH) with the canonical
  worktree + `apply-release.sh`; `.env` snapshot 20261213-140420 and pg_dump
  hanaso-2026-12-13-14-04-24.dump; web+worker on
  `ghcr.io/abolfazlprog/hanaso:53ee480…`, healthy; local SNI health reports
  version 1.1.0-hanaso35-r01 @ 53ee480….
- Production QA on hanaso.ir: health 200 + target version; review hub
  «۵ کانا · ۴ واژگان» (9); `/review/all` 1/9, `/review/vocab` 1/4,
  `/review/kana` 1/5; rating a vocab card advanced the shared session and left
  kana untouched; compound りゃ/ヒャ side by side, no overlap at desktop and
  mobile; end-to-end writing of だいがく committed the last char く exactly
  once and the Good rating carried a 4-row writingAttempt.
- Public verdict: hanaso.ir healthy; learn.kotodama.ir front line
  (87.107.129.210) still down — independent incident. `production-verify.yml`
  polls that route, hung, and was cancelled; no public QA success claimed for
  learn.kotodama.ir.
- Follow-ups recorded in CURRENT_STATE.md.
