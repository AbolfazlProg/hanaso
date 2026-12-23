# OFFLINE-FIRST MISSION — RELEASE READINESS REPORT (2026-12-23)

> The mission "HANASO — Offline-First Experience, Mobile Navigation &
> Loading System" (owner order 2026-12-23) is COMPLETE on
> `fix/offline-first` — all nine checkpoints shipped, tested, committed,
> and pushed. **NOT MERGED, NOT DEPLOYED** — per the owner's order, this
> report is the release-preparation deliverable; the merge + the
> production apply wait for the owner's review.

## 1. What shipped (per checkpoint, with the commit SHAs)

| CP | Scope | Commit |
| --- | --- | --- |
| CP0 | The baseline audit (the KEEP list + the real gaps G1..G11, v47 verified live, 1979+127 green) | `7aa0b5a` |
| CP1 | The real whole-site offline foundation (the shared composer, the lesson-pack API, IDB v2 learner scoping, the preloader, /learn/offline, the /offline hub, SW v6) | `9fb6eee` |
| CP2 | The three modes made real + the storage manager (the ONE mode door + the reconcile law, the manual lesson door, the safe cleanup, the offline hub mode door, SW v7) | `084b4fd` |
| CP3 | The real offline sync (the walk-event queue + the seven-step replay, IDB v3 + the DB/SW bump-pair law, the complete dedup law) | `96e17739` |
| CP4 | The honest header status dot (the connection truth module, the two-axis law, the sync-done ping, SW v8→v9) | `0890c171` |
| CP5 | The mobile back law (the boundary guard, the back-law routing, the dirty-form guard, the double-back exit, SW v10) | `8de30753` |
| CP6 | The offline box redesign (UI only — the shared segmented mode control, the compact hierarchy) | `7fcc1b55` |
| CP7 | The daily-goal message laws (the four-state law: reached/go/exhausted/quiet + the reactivation) | `b36bb173` |
| CP8 | The professional loading system (the anti-flash top progress bar + the 7 structural skeletons) | `2bc94452` |
| CP9 | The final audit (this report) + SW v11 (the final shell re-scrape) | (this commit) |

## 2. The audit evidence matrix (real-browser, the server KILLED for
every offline step — only the local QA server; no shared VPS service)

| Area | Verdict | The live evidence |
| --- | --- | --- |
| Offline app shell | PASS | The offline hub answers failed navigations; /learn/offline + /review/offline open with the server dead (CP1, CP3, CP9 re-run) |
| Pre-download | PASS | Auto mode: 2 stations pre-downloaded + assets (CP2 A-side, CP9: stn-01 + stn-02); manual door with sizes + dedupe; off refuses before ANY network call |
| Offline lesson | PASS | Station 1 walked to its END offline (the pending-registration panel); station 2 opens + walks + queues events offline (CP9) |
| Offline review | PASS | Multi-card multi-rating offline (سخت/آسان/خوب/دوباره) with unique idempotency ids; offline reload persistence (CP3) |
| Real sync + exactly-once | PASS | PG: every review registered EXACTLY ONCE (clientReviewId intact, honest due dates); the completion once + `already:true` on replays; the station-2 anchor upserted (CP3, CP9) |
| Three modes | PASS | The A/B/C proof: the SAME actionable setup — auto downloads, manual/off download NOTHING; sync alive in every mode (CP2) |
| Storage management | PASS | The measurement rows + the quota bar; the safe cleanup freed a live-aged stale pack + a planted orphan with the kept set + the pending store untouched (CP2) |
| Mode persistence | PASS | Refresh / re-login / browser close-reopen (state restore) / the fresh-device server adopt (G11); the OFFLINE mode change flushed on reconnect (CP2) |
| No cross-account leak | PASS | Every IDB record keyed by the owning learner (the G3 law); the CP9 scope check shows a single learner's ids across all four stores |
| Connection dot | PASS | GREEN (reachable) / RED (online-but-server-dead) / CHECKING / AMBER pending-sync with the count NAMED → drained → green (CP4) |
| Navigation (back) | PASS | /review/<cat>→/review, station→/learn, inner settings→/settings; the home double-back toast; the dirty form BLOCKED with the typed password surviving; the session survived every dance (CP5) |
| Daily goal | PASS | The counting law (v47) untouched; the message states live: go / reached / exhausted (the positive message, the bar 80% — honest, never 100%) (CP7) |
| Loading | PASS | The bar's visible→fading→gone lifecycle on a real navigation; the anti-flash window; the 12s cap (unit-pinned) (CP8) |
| Responsive | PASS | 20/20: 360×568, 360×640, 390×844, 412×915, 1280×800 × (/, /review, /learn, /settings) — zero horizontal scroll (CP9) |
| PWA installability | PASS (contract) | The manifest (fa/RTL, standalone, 192+512+maskable icons, /review + /learn shortcuts) + the SW v11 activated; unit-pinned by the pwa-contract suite |

## 3. The test summary

- **Unit: 2066/2066** (the CP0 baseline was 1979; +87 laws across CP2..CP8:
  18 mode/download/storage, 10 walk-queue, 8 connection, 14 back-law,
  7 goal-message, 9 loading, + the contract updates).
- **PG18 integration: 127 passed + 8 skipped** — the CP0 baseline,
  unchanged through every checkpoint.
- **Typecheck/eslint/production build: green at every checkpoint.**
- The live-found bugs (all fixed + unit-pinned): the stale-shell
  VersionError (the DB/SW bump-pair law), the duplicate walk completes
  (the dedup law), the sync-done staleness (the ping), the swallowed
  router.push (the deferral), the progress-bar pending-render flash.

## 4. The honest limits

1. **The real-device matrix**: the install ceremony, the Android hardware
   back, and the installed-PWA exit ride the real device (the harness's
   browser cannot fully emulate them); the mechanics are live-proven to
   the last controllable step (the exit sequence's jump + step-out).
2. **The grey browser-offline dot state** is unit-proven (the harness's
   network interface never goes down — only the server dies).
3. **The browser-restart IDB survival** rides spec durability + the
   harness's state-restore for cookies/localStorage (the profile wipe
   is a harness artifact).
4. **The skeletons' natural window** is hidden by the fast local server
   + link prefetching (the boundaries are build-verified; the bar's
   lifecycle is live-captured).
5. **Exercise answers never queue offline** (SKL-013 — the answer keys
   are server-only; the question stays with the learner; the honest
   «بررسی پاسخ به اینترنت نیاز دارد» law stands).
6. The quiet goal state is unit-proven on the same wiring as the three
   live-proven states.

## 5. The release plan (the owner's apply step)

- The branch `fix/offline-first` is READY FOR REVIEW — merge to `main`
  via PR when the owner approves (the checkpoint discipline kept every
  CP independently revertible).
- Production apply: **GitHub Actions + GHCR + the HTTPS artifact** (the
  standing NO-SSH law — no direct VPS access from this mission).
- SW v11 + IDB v3 are the client-side version bumps riding the release
  (the upgrade-safety laws are unit-pinned: the oldVersion-gated rekey +
  the DB/SW bump pair).
- No migration changed existing rows (IDB migrations are client-side;
  the PG schema is untouched by this mission — the integration baseline
  proves it).

## 6. The pre-merge review checklist (for the owner)

1. The PR diff on `fix/offline-first` (9 feature commits + the docs).
2. The CP evidence in `CURRENT_STATE.md` / `CHECKPOINT_LOG.md` (the
   per-CP detail, the file:line laws, the SHAs).
3. The screenshots: `cp1-*`, `cp2-*`, `cp3-*`, `cp4-*`, `cp5-*`,
   `cp6-*`, `cp7-*`, `cp8-*`, `cp9-*` (in the QA sandbox's download
   folder).
4. A spot-check on a real Android device: install the PWA, kill the
   network, open a pre-downloaded lesson, review offline, reconnect,
   watch the dot go amber→green.

**The mission's verdict: READY — awaiting the owner's merge decision.**
