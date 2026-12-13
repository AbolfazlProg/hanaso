# REVIEW-WRITING-THREE-BUGS 2026-12 — CURRENT STATE

> Single source of truth for the three-bug mission: (1) chapter-1-Plus writing
> renderer for Yōon compounds, (2) the Review writing stepper's last-character
> registration, (3) the unified Review (Review All / Vocabulary / Kana).
> Read this file first, then CHECKPOINT_LOG.md and FINAL-REPORT.fa.md.

## Mission (short)

Fix three production bugs at the root, with regression tests, then ship through
the SSH-free GitHub → GHCR → VPS pull pipeline. No broad educational redesign.

## DEPLOYED — mission complete

Production serves **1.1.0-hanaso35-r01 @ 53ee48032d88cbe5ed7e11dbcd5b2b8f00b2abb8**
(release `v1.1.0-hanaso35-r01`, digest
`sha256:da6a2a4076b340c7fa442021c3115a49b1710ea6ebe5ebe9f3e6b681700a8d39`).
PR #291 merged (squash) to main; CI green (format/lint/typecheck/test/integration
PG18/build/audit/smoke + compose smoke + GHCR image). Applied on the VPS
2026-12-13 ~14:05; `hanaso-web` + `hanaso-worker` healthy on the new image;
local SNI health: version 1.1.0-hanaso35-r01, commit 53ee480…, production.

## Three bugs — FIXED with production evidence

1. **Writing renderer (chapter 1 Plus)** — `scripts/build-kana-writing-data.mjs`
   now ships every code point (small kana included) and composes compounds with
   the base in place and the small kana scaled to 0.40 at the lower right;
   `KanaWritingCanvas` renders one canvas per code point in a fixed LTR row
   (base 58%, small 40%, 2% gap), base first, small kana blank until its turn,
   brand-new canvas per part, one global attempt state and per-part narration
   with continuous stroke numbers. Production QA: りゃ/ヒャ side by side at
   1280×900 (370/255 px, 13 px gap) and 390×844 (188/130 px, 6 px gap), no
   overlap, no horizontal overflow, dir=ltr + bidi isolate.
2. **Review writing** — `WritingReviewStepper` is an explicit state machine;
   commit runs in the canvas event (never inside a state updater), publishes
   results BEFORE reset, locks one commit per unit, remounts the canvas per
   unit. The kana review writing front now uses the SAME stepper. Production
   end-to-end: だいがく drawn along the real medians; the last character く
   committed exactly once; the Good rating carried `writingAttempt` with 4
   rows (だ, い, が, く); HTTP 200; no page errors.
3. **Unified Review** — one `buildUnifiedReviewQueue` (kana-srs + vocab-srs +
   legacy, cross-store de-duplicated: legacy `kn` whose kana already has a
   kana-srs card is dropped; legacy `w`/`s` whose word is in vocab-srs is
   dropped), every entry with its canonical category (kn→kana, w/s→vocab,
   kj-*→kanji, gr→grammar, chrk/s-line→phrases); one pinned
   `review_all_sessions` session shared by `/review/all|vocab|kana|kanji|
   grammar|phrases`; `advanceTo` moves the master pointer past a filtered card
   without consuming other-category cards; `resolveReviewStats` counts from
   the same snapshot; the hub shows the real breakdown and all five category
   doors are live. Production QA: hub «۵ کانا · ۴ واژگان» (9); `/review/all`
   1/9, `/review/vocab` 1/4 with only vocab cards, `/review/kana` 1/5 with only
   kana cards; rating a vocab card advanced the shared session and left the
   kana view untouched. The owner's original 8/14/0 split was confirmed from
   the production DB: 8 vocab-srs due + 6 legacy due (chrk 1, gr 1, kj-rec 2,
   kj-wri 2) = 14; kana-srs 0 for that learner (0 honest).
   Reveal attribution: `canReveal` gates the unified reveal to the master card,
   so a filtered view's flip cannot pre-flip another category's card.

## Verification

- `tsc --noEmit` clean; `eslint .` clean; **1614/1614** unit tests green;
  production build green (bounded heap); CI green on PR #291.
- Production QA on **hanaso.ir** (the public app domain, 45.135.242.140):
  health 200 with the target version/commit; review views, filters, writing
  stepper and compound renderer all verified. **learn.kotodama.ir**
  (87.107.129.210) is an independent front-line incident and is still down;
  `production-verify.yml` polls that route and was cancelled after it hung —
  no public QA success is claimed for learn.kotodama.ir.

## Next step

1. Restore the front line (87.107.129.210), then re-dispatch
   `production-verify.yml` for the public verdict.
2. Follow-ups: the legacy `ReviewRunner` has no reveal heartbeat (its face does
   not persist across refresh); `scripts/kana-prod-qa.sh` QA10 lacks
   `taskCompleted: true`; VPS root is 89% used (reclaim dangling images);
   delete the QA account `qa3b_1797173270` when no longer needed.

## Guardrails

- No SSH anywhere. The admin ttyd terminal (ops.hanaso.ir) is the only VPS
  execution channel; deploy is GitHub → GHCR → `apply-release.sh`.
- Never rewrite published work; no force push; commit to branches + PR only.
- FSRS scheduling stays untouched except a precise, tested fix.
