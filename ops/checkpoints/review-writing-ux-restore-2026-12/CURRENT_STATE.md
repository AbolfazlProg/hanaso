# REVIEW-WRITING-UX-RESTORE 2026-12 — CURRENT STATE

> Single source of truth for the four-bug /review/all mission: (1) the writing
> exercise layout, (2) unwanted scroll while writing, (3) the lost swipe/card
> animation, (4) the leaking stroke guide. Read this file first, then
> CHECKPOINT_LOG.md and FINAL-REPORT.fa.md.

## Mission (short)

Fix the four issues at the root, prove each one in a real browser (mobile /
tablet / desktop), then ship through the SSH-free GitHub → GHCR → VPS pull
pipeline. Production domain: hanaso.ir. No other review redesign.

## DEPLOYED — mission complete

Production serves **1.1.0-hanaso36-r01 @ 764a0a9ffbf65b583ec5ad72922bfb80645f824d**
(release `v1.1.0-hanaso36-r01`, digest
`sha256:1a9a284b7207e6972af5f3e58dc5a4fa6fae8f241e04a79365cb56bfc93224c5`).
PR #295 merged (squash) to main; CI green (format/lint/typecheck/test/
integration PG18/build/audit/smoke + compose smoke + image → GHCR). Applied on
the VPS via the admin terminal (NO SSH) with `apply-release.sh`: .env +
pg_dump backups taken, digest-gated pull, migrate, staged swap; tier-1 +
tier-2a green; `hanaso-web`/`hanaso-worker` healthy; the previous image
(53ee480…, hanaso35-r01) retained for rollback. Note: the first apply attempt
hit a full docker disk (95%); two stale images + build cache were pruned
SSH-free (976M → 3.0G free) and the identical canonical command then applied
cleanly. The public front line learn.kotodama.ir (87.107.129.210) is an
independent outage; the app tier is verified through hanaso.ir directly.

## All four fixes — verified on https://hanaso.ir/review/all (live QA)

1. **§1 layout** — the りゃ writing card now reads «حرف ۱ از ۲» and renders り
   (2 strokes) on its own canvas, then ゃ (3 strokes) on a brand-new canvas;
   2 slots; the word completed («نویسه تکمیل شد», final りゃ) and the rating
   POST carried `writingAttempt` = [り, ゃ]. The mobile writing canvas is a
   measured 306×306 SQUARE (was 316×336 letterboxed).
2. **§2 scroll** — a deliberately wrong stroke: the canvas box 306×306
   before/mid/after, the page and the face never scrolled (the feedback and
   control rows reserve their height).
3. **§3 swipe** — LEFT throw: `out translateX(-115%)` → `in translateX(115%)`
   → idle, the card advanced; RIGHT throw: `back-out translateX(115%)` →
   `back-in translateX(-115%)` → idle, the previous card returned; again/
   hard/good/easy each POSTed and advanced; refresh resumed the same card.
4. **§4 guide** — 0 dashed guides before any request, STILL 0 after two
   deliberate misses, 1 after the explicit «راهنمای ضربه» press, 0 after the
   1400ms window, 0 after flip + tap-back.

Evidence: `download/prod4-rya-split.png` (desktop), `prod4-vocab-writing-mobile.png`
(mobile), `prod4-card-tablet.png` (tablet), plus the dev-suite screenshots
`qa3-*.png`. Unit regression: `tests/unit/writing-ux-restore.test.tsx` (15);
full suite 1629/1629.

## Next step

Nothing pending for this mission. Follow-ups (out of scope, recorded):
the learn.kotodama.ir front line is down (independent incident — restore it,
then re-dispatch `production-verify.yml`); VPS root disk is tight (~2G free of
19G); the mobile page chrome (rating row squeeze, nav avatar overlap) is a
separate pre-existing issue.

## Guardrails

- No SSH anywhere; the admin ttyd terminal (ops.hanaso.ir) is the only VPS
  execution channel; deploy is GitHub → GHCR → apply-release.sh.
- Never rewrite published work; no force push; commit to branches + PR only.
- FSRS scheduling untouched; flip/rating/submit contracts unchanged.
