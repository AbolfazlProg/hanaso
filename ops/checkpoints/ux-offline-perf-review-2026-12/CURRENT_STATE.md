# UX / OFFLINE / PERFORMANCE / REVIEW — CURRENT STATE (2026-12-24)

> Single source of truth for the owner mission «مأموریت جامع اصلاح UX،
> Offline-First، Performance و Review Engine» (CP0..CP9). If a session is
> interrupted, read THIS file first, then CHECKPOINT_LOG.md, and resume
> from `## Next step`.

## Mission (short) — checkpoint order

- **CP0** THIS FILE + the root-cause doc
  (`docs/missions/UX-OFFLINE-PERF-REVIEW-ROOT-CAUSES.md`) + the baseline
  regression + the branch + the first commit/push.
- **CP1** Skeletons that MIRROR the real content (per-route geometry, the
  composite-kana skeleton fix, the shared-shell law).
- **CP2** No extra tabs: the notificationclick law, the internal license
  link, the E2E tab monitor.
- **CP3** TRUE offline lesson completion for EVERY station type incl.
  Writing: the pack gains the answer key, offline grading runs the same
  pure functions, grade events replay idempotently (additive dedupe
  table), hints stay honest.
- **CP4** Sync hardening: Background Sync (guarded) + foreground
  exponential backoff + visibilitychange retry + the honest status
  vocabulary; nothing ever force-reloads.
- **CP5** ONE compact offline box on Home (management + review doors +
  status).
- **CP6** MEASURED performance: before/after numbers per route (TTFB,
  LCP, JS transferred, API calls), the parallel Home resolve, lazy heavy
  islands, the prefetch re-qualification.
- **CP7** The Anki-law review loop: learning/relearning cards stay in the
  session (learn-ahead window), the honest waiting state, the honest done
  message, scheduler validation vs raw ts-fsrs + the 28-day proof, the
  five-scenario test matrix. Architecture untouched (one item = one FSRS
  card; facets never schedule; Skip/Refresh never write).
- **CP8** Kanji glyph weight → medium; the visible taxonomy collapses to
  واژه/اصطلاح (はい = واژه); internal kinds stay internal; content audit.
- **CP9** Full regression + E2E + the real offline/sync browser tests +
  the final report (root causes, files, before/after, numbers, scheduler
  comparison, commits) + the release candidate — NOT deployed until the
  owner accepts the report.

## Baseline (CP0, 2026-12-24)

- Branch `fix/ux-offline-perf-review` from main @ `b84d8ff4` (= origin/main;
  production runs `1.1.0-hanaso48-r02`, the OFFLINE-FIRST release — that
  mission's lesson-pack/walk-queue/dot/back/skeleton work is LIVE and is
  the FOUNDATION this mission builds on, never a rebuild).
- Sandbox re-verified at this head: unit **2066/2066** · PG18 integration
  **127 passed + 8 skipped** (port 5433, portable PG18) · tsc **0 errors**.
- `git config core.fileMode false` (the recycled fs marks every file 0755 —
  mode noise is not a change).
- pnpm 12.16.1 installed via npm (corepack's global symlink is denied in
  this sandbox); `pnpm install --frozen-lockfile` OK; PG18 started with
  `scripts/pg18-start.sh`.

## CP0 status (2026-12-24) — DONE

- The full root-cause map (every problem, file:line, owner's criterion,
  the fix plan) is
  `docs/missions/UX-OFFLINE-PERF-REVIEW-ROOT-CAUSES.md`.
- Existing capabilities were AUDITED BEFORE planning (no re-implementation):
  lesson pack API + `/learn/offline` + walk queue + SW v11 + connection
  dot + mobile back law + 7 route skeletons are LIVE from PR #316 — this
  mission closes THEIR gaps against THIS order's acceptance criteria
  (offline grading/completion for exercise stations, sync backoff +
  background sync, skeleton fidelity) and owns the four untouched areas
  (tabs, performance, review loop, font/taxonomy).
- Baseline tests recorded above; the branch created; this checkpoint
  committed + pushed.

## Next step

CP1 — the per-route skeleton fidelity pass
(`components/loading/skeletons.tsx` → per-route twin components reusing
the real layout classes; the composite-kana skeleton geometry fix; the
class-law unit tests).
