# WRITING-REVIEW-ROOT-FIX 2026-12 — CURRENT STATE

> Single source of truth for the six-item shared-infrastructure mission:
> (1) the stroke-guide spoiler, (2) the confusable-pair layout, (3) the
> vocabulary card back, (4) the animation overflow, (5) the skip re-queue +
> the global toast, (6) tests / real-browser QA / release. Read this file
> first, then CHECKPOINT_LOG.md and FINAL-REPORT.fa.md.

## Mission (short)

Fix every item at the root of the SHARED engines (WritingCanvas /
WritingReviewStepper, the review card engine + the unified runner, the review
session store, the card renderers, the site toast) — never a per-card patch —
so the current AND future chapters inherit the correct behavior. Regression
tests + real-browser QA on mobile/tablet/desktop. Staged commits pushed
immediately; build in GitHub Actions; the image reaches the VPS from GHCR by
pull (SSH forbidden); production only on hanaso.ir; final QA in production;
report the real release SHA.

## DEPLOYED — mission complete

Production serves **1.1.0-hanaso38-r01 @ 3ae2b847a3b6f4be7b1b75764db96dac73c85309**
(release `v1.1.0-hanaso38-r01`, digest
`sha256:0b031f0d30987ec13379ffdfa127dcf7dfb7a0936917263d440fa94ac1055740`).
CI run 49314422566 green (format/lint/typecheck/test/integration PG18/build/
audit/smoke + compose smoke + image → GHCR). Deploy run 49316249679 green
(image → GHCR + verified release manifest). Applied on the VPS via the admin
terminal (NO SSH) with `apply-release.sh`: manifest + digest verified, .env +
pg_dump backup, migrate, staged swap; tier-1 OK (`1.1.0-hanaso38-r01 @
3ae2b847…`), tier-2a OK (local ingress), tier-2b DOWN (the shared front line
87.107.129.210 — the independent known incident, classified non-fatal). The
previous image (9a6375f…, hanaso37-r02) is retained for rollback. Disk freed
SSH-free before the pull (three stale images + builder cache; 3.5G free).

## All six items — verified on https://hanaso.ir (live QA)

1. **§۱ stroke guide** (chapter-1 writing practice, mobile): «راهنما» → the
   guide for あ stroke 0; switch the picker to い → NO guide; «راهنما» again →
   the guide for い stroke 0. The renderer law: only a real increment observed
   by THIS canvas instance is a request; a character/mode/restart change
   re-consumes the counter.
2. **§۲ confusable pairs** (chapter 01+ station stn-kxp-04-hira-za, mobile/
   tablet/desktop): ざ/さ framed cells 141px/76px wide, the Persian reading
   and the romaji inside the cell, `overflow: false` at all three widths.
3. **§۳ vocab card back** (tablet): `だいがく` primary (`text-lead`), the
   auxiliary romaji + Persian pronunciation (`text-micro`), the meaning, the
   examples with translation, the note; no POS/details fabricated (no authored
   data yet — the model + renderer are ready for future chapters).
4. **§۴ animation overflow**: document scrollWidth/scrollHeight sampled across
   the exit/entry animation — max 390/844 on mobile, 1440/900 on desktop (never
   exceeds the viewport; no scrollbar appears; the page's vertical scrolling
   stays intact).
5. **§۵ skip re-queue + toast**: LEFT throw → the toast «این کارت را رد کردی؛
   پیش از پایان این مرور دوباره نمایش داده میشود.» at the page bottom
   (y=755 of 844), a FIXED ancestor, the card unmoved (no layout shift);
   skipping the first vocab card and rating through the rest — the skipped card
   is served AGAIN as the LAST card before the done screen (24 ratings); the
   counter total stays 4/5 (no card lost); skips write no FSRS rating.
6. **§۶ tests**: full suite **1647/1647**; typecheck/eslint/stylelint/prettier
   clean. Regression: `tests/unit/writing-ux-restore.test.tsx` (29) +
   `tests/unit/stroke-guide-no-spoiler.test.tsx` (4).

Evidence: `download/prod38-qa/` (skip toast mobile, vocab back tablet, review
front desktop, pairs at three widths, stroke guide no-spoiler) and the
dev-suite `download/qa/` screenshots.

## Next step

Nothing pending for this mission. Follow-ups (out of scope, recorded):
- Vocab POS/collocations/kanji-parts/similar-words content is not yet authored
  for chapter 1's words (the model + renderer are ready; sections appear as
  soon as content lands — nothing was fabricated).
- The learn.kotodama.ir front line (87.107.129.210) remains an independent
  outage (tier-2b classified non-fatal; app tier verified via hanaso.ir).
- VPS root disk is tight (~2.5G free of 19G after the release).
- The QA account `qa38r1797261594` on production can be deleted when no longer
  needed.
