# KANA REBUILD 2026-12 — CURRENT STATE

> Single source of truth for the kana-foundation-01 + kana-expansion-01 rebuild
> mission. If a session is interrupted, read THIS file first, then
> CHECKPOINT_LOG.md, and resume from `## Next step` below. Never restart from
> scratch.

## Mission (short)

Rebuild both kana chapters end-to-end (content, audio, tests, registry, student
data, deploy) per the 10-part task brief, with staged GitHub checkpoints.
**Success**: a zero-background learner finishes both chapters without a teacher
and without list memorization.

## Where the work lives

- Branch: `feat/kana-chapters-rebuild` · PR #286 (open, mergeable)
- Authoring pack snapshot: sandbox `/home/z/my-project/scripts/pack-snapshot.json`
- Generator pipeline (sbox only, already fully applied to the branch content —
  do NOT re-run): `scripts/blueprint.py`, `generate_chapters.py`, `gen_lib.py`
- VPS repo: `/opt/hanaso-src` (main); VPS reached via
  `scripts/vps.mjs` (ttyd → ops.hanaso.ir) from the sandbox

## Content state — FROZEN (do not touch)

- `kana-foundation-01`: 32 stations (30 core + 2 optional), 567 exercises,
  estMinutes 348. Base glyphs + ん + sokuon っ + chōonpu ー ONLY.
- `kana-expansion-01`: 28 stations (26 core + 2 optional), 264 exercises,
  estMinutes 278. OWNS dakuten/handakuten/yōon/foreign-small rules.
- Boundary contract enforced: ch01 contains NO derived forms anywhere.
- `validateChapter()` returns [] for both. See `MIGRATION-GUIDE.md` (same dir).

## Verified GREEN (local, real PG 18.7 portable on :5433)

- Unit: 145 files / 1594 tests passed
- Integration-PG: 15 files / 99 passed + 1 conditional skip (incl. the two
  tests re-pinned in CP-3: migrate-seed 89→91 lessons; concurrency station
  slug stn-kana-h1 → stn-kana-02-hira-vowels)
- prettier --check, tsc --noEmit, eslint: clean
- CI on branch tip previously failed ONLY on those two tests → fixed in CP-3.

## Next step

1. Push CP-3 → watch CI on `feat/kana-chapters-rebuild` until green.
2. Write the REAL SQL for `ops/sql/0019_kana_rebuild_progress_reset.sql`
   (currently an empty placeholder): reset ch01+kxp progress/review state for
   the two rebuilt chapters only (station_progress, chapter_progress, review
   items/FSRS, practice sessions) — explicit, limited, reversible. Add
   rollback file. Test it against the local PG.
3. Check `UNLOCK_ALL_MODE` (dev/preview) + normal-account access to both
   chapters on the built app.
4. Merge PR #286 → main (CI green) → production pipeline
   (`.github/workflows/production-deploy.yml`) → post-deploy QA
   (Web/Worker/DB/API health + station walk smoke).
5. Final report (station/exercise counts, rule order, SHA/CI/QA evidence).

## Out of scope / guardrails

- No student data exists (pre-launch) → the reset SQL is a no-op-safe safety
  net; document row counts before/after on prod.
- NEVER edit `src/modules/curriculum/content/**` or `public/audio/**` again.
- No force push; commit to the same branch only.
