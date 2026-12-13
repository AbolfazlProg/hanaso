# KANA REBUILD 2026-12 — CURRENT STATE

> Single source of truth for the kana-foundation-01 + kana-expansion-01 rebuild
> mission. If a session is interrupted, read THIS file first, then
> CHECKPOINT_LOG.md, and resume from `## Next step` below. Never restart from
> scratch.

## Mission (short)

Rebuild both kana chapters end-to-end in content, audio, tests, registry, student
data, deploy per the 10-part task brief, with staged GitHub checkpoints.
**Success**: a zero-background learner finishes the chapters without a teacher
and without list memorization.

## DEPLOYED — mission complete (CP-7, 2026-12-13 ~11:00)

Production serves **1.1.0-hanaso34-r01 @ 0d771dc69fb7918b5bc098b913fc1c34b4e110d6**
(digest sha256:d46fb5fb..., digest-gated GHCR pull, tier-1 + tier-2a green,
production QA passed — see FINAL-REPORT.fa.md in this directory).

- Content: ch01 = 32 stations (30 core + 2 optional), 567-exercise bank;
  kxp = 28 stations (26 core + 2 optional), 254-exercise bank. Boundary
  contract: ch01 contains NO derived forms. Full evidence in the final report.
- Deploy pipeline is SSH-FREE (owner directive 2026-12-13): GHA builds →
  GHCR (immutable SHA tag + digest) → GitHub Release manifest.json → VPS
  pull-apply via `infra/deploy/apply-release.sh` from the admin terminal.

## Next step

1. (owner, independent incident) The shared front server **87.107.129.210**
   (DNS target of learn.kotodama.ir) is unreachable — public QA stays
   withheld until it is fixed. The app VPS (45.135.242.140) is healthy and
   fully verified through the local ingress (tier-2a). When the front line
   is back: re-dispatch `production-verify.yml`
   (target 0d771dc69fb7918b5bc098b913fc1c34b4e110d6, 1.1.0-hanaso34-r01)
   for the public verdict.

## Out of scope / guardrails

- No student data existed (pre-launch) → the 0019 reset was a safety net;
  row counts documented before/after in the apply log.
- NEVER edit `src/modules/curriculum/content/**` or `public/audio/**` again.
- No force push; commit to branches + PR only.
