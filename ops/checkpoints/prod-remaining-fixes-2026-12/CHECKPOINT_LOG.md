# CHECKPOINT_LOG — prod-remaining-fixes (Wave CP21–CP27)

Branch: `fix/prod-remaining-fixes` · Base: `main` @ `d5291c74` · Started: 2026-12-26

| CP | Scope | Commit | Pushed | Result |
|----|-------|--------|--------|--------|
| CP21 | Wave checkpoint: prod baseline recorded (v1.1.0-hanaso50-r02 @ e7e86fc6, health OK), main ff'd to d5291c74, tree clean, branch created, state files written | 4567d185 | yes | OK |
| CP22 | The ONE compact offline box on /review (merge of the two sections; offline-setup.tsx + offline-manager.tsx deleted) + Home offline lifeline (DOM-removed when genuinely online — the health probe law) | ec15cd4f | yes | OK — 17 new laws green, full suite 2242 passed, tsc clean, eslint clean |
| CP23 | The ≥5-lesson offline budget: API frontier = 5-ahead real path (locked included, count 1..10 default 5), the lesson-auto engine with the REAL completion triggers (fresh success + walk-sync confirm), quota priority, SFX pair in every pack | bba365b8 | yes | OK — 11+ new laws green, full suite 2253 passed, tsc + eslint clean |
| CP24 | Security per-action independent loading (the shared-busy bug + a ref-guard double-submit law) + the honest network vocabulary on every auth form catch | 67fa87c9 | yes | OK — 5 new laws green, full suite 2258 passed, tsc + eslint clean |
| CP26 | The full logo redesign: THE ASCENDING H (3 concepts → the winner → 2 refinement passes → the dedicated 16px glyph) + every raster surface (favicons, PWA, apple, badge, email, mono) | ae81eef9 | yes | OK — VLM-reviewed SHIP verdict; executed BEFORE CP25 (the notification icons + OG image derive from the final brand) |
| CP25 | The rich browser/PUSH notification system (feature detection + category icons + action routing + the final-design test payload) + the OG/Twitter Card 1200×630 + the owner's mobile checklist | d612475d | yes | OK — 11 new laws green, suite 2269 passed; mobile physical test = PENDING the owner's checklist |

## Rules of this log

1. Every CP gets its own commit + push immediately upon completion.
2. Long sections get intermediate checkpoints (never leave major work uncommitted).
3. No destructive git commands (`reset --hard`, `clean` are forbidden).
4. Status file `CURRENT_STATE.md` updated together with each CP entry.

## CP21 detail (2026-12-26)

- Live production verified before any code change:
  `GET https://hanaso.ir/api/health` →
  `{"ok":true,"status":"ok","version":"1.1.0-hanaso50-r02","commit":"e7e86fc6…"}`
  HTTP 200 on the site root.
- Git: local `main` was 8 commits behind `origin/main` (stale sandbox);
  fetched and fast-forwarded (`--ff-only`, zero local changes existed —
  the 2376 "modified" entries were pure file-mode noise, resolved by
  `core.fileMode false`, no content diff). Owner-named commits `e7e86fc6`
  and `d5291c74` confirmed present and preserved.
- Branch `fix/prod-remaining-fixes` created from the synced `main`.
- This checkpoint directory created with `CURRENT_STATE.md` (wave scope +
  constraints) and this log. Initial commit + push follow immediately.
