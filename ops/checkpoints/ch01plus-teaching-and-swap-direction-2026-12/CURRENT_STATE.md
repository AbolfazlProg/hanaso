# CH01+ FINAL-TEACHING + SWAP DIRECTION 2026-12 — CURRENT STATE

> Single source of truth for the three-part owner mission 2026-12-14:
> (1) publish the revised chapter 01+ teaching content through the official
> Content Studio, (2) the swipe direction standard, (3) fixed rating controls.
> If a session is interrupted, read THIS file first, then CHECKPOINT_LOG.md and
> FINAL-REPORT.fa.md.

## Mission (short)

Apply the chapter 01+ (kana-expansion-01) FINAL-TEACHING content pack via the
official Content Studio (registry + prerequisites coordinated, digests rebuilt,
conservative text review — only genuine errors fixed and documented); make the
review card swap follow the owner's carousel direction standard (LEFT = next:
exit LEFT, enter from the RIGHT; RIGHT = back: the exact mirror) without losing
smoothness; keep the rating buttons and all evaluation controls fixed while
only the card animates. Real-browser QA + staged commits + the SSH-free
GitHub → GHCR → VPS pull deploy to hanaso.ir.

## DEPLOYED — mission complete

Production serves **1.1.0-hanaso37-r02 @ 9a6375f90861306683e738e356add0978e28d68d**
(release v1.1.0-hanaso37-r02, image digest
sha256:61f506b5ef93c9fed4959271965f4216280dd2ac86c5ae9d50b3a3bbbbda30f4,
tier-1 + tier-2a green, verified live on https://hanaso.ir — content + animation
both re-tested on production; see FINAL-REPORT.fa.md). PR #297 squash-merged
(3 staged commits + a CI format fix). Note: the first release attempt
(r01) hit a GHCR digest mismatch caused by a CI-vs-deploy tag race (the
merge-triggered CI re-pushed the same SHA tag 4 minutes after the release
publish, with NEXT_PUBLIC_APP_VERSION=main); the digest gate aborted the
apply BEFORE any server change (fail-closed, exactly as designed) and the
corrected r02 rebuild deployed cleanly. The race is documented below as a
pipeline follow-up.

## Next step

Nothing pending for this mission. Follow-ups (out of scope, recorded):
- PIPELINE RACE: ci.yml's main-branch "image → GHCR (tag = SHA)" job can
  overwrite a release image published by production-deploy.yml for the same
  commit (mutable registry tags). Recommended: a shared concurrency group
  keyed on the image tag, or making the deploy workflow re-verify the live
  registry digest right before publishing the release, or digest-suffixed CI
  tags. Evidence: run 49168474386 vs 49168507663 (2026-12-13).
- learn.kotodama.ir (87.107.129.210) front line still down (independent
  incident — same as the previous missions). Direct hanaso.ir verification is
  the verdict for this mission.
- VPS root disk after the deploy: ~919M free (96%) — prune before the next
  image pull (rollback images hanaso34/35/36 kept intentionally).
- Pre-existing (unchanged, recorded before): the mobile rating row sits low
  on very tall cards (below the fold on 390×844 for the listening card); the
  ch01 twins of the «۴۶ + ん» count remain in chapter 01 (out of scope — the
  kxp rehomed copy is fixed).

## Guardrails

- No SSH anywhere; the admin ttyd terminal (ops.hanaso.ir) is the only VPS
  execution channel; deploy is GitHub → GHCR → apply-release.sh.
- Never rewrite published work; no force push; commit to branches + PR only.
- FSRS scheduling untouched; flip/rating/submit contracts unchanged;
  registry/prerequisite relations untouched by the content revision.
