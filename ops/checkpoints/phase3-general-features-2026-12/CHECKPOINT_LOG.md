# CHECKPOINT LOG — PHASE 3 «تکمیل امکانات عمومی و تجربه کاربری»

Format: UTC date — branch/commit — what was proven, what changed, push state.

## CP-0 — 2026-12-21 — Audit + plan (branch `feat/phase3-general-features`, from main @ 00e1543)

- Baseline re-verified: `main` = release `1.1.0-hanaso44-r01` (PR #307,
  CP-U4 complete); production https://hanaso.ir healthy. Local tree clean
  (only file-mode noise; `core.fileMode=false`).
- Feature audit recorded in CURRENT_STATE.md (table: 19 areas, MISSING /
  PARTIAL / EXISTS with code evidence). Key findings:
  - PWA: push-only `public/sw.js`, NO manifest, NO icons, NO offline shell,
    NO update UX.
  - Offline: NO IndexedDB/pack/pending queue, but POST /api/review already
    idempotent via `clientReviewId` (reusable as the sync contract).
  - Appearance: light-only tokens, 9 OS-only reduced-motion blocks, no
    dark/font/motion prefs (local prefs module + `learner_prefs` exist).
  - Shortcuts: only review 1–4/Space/Enter. Palette: cmdk component exists but
    no app palette. Toast: sonner only (no undo). No copy/share, report-bug,
    back-to-top, haptics. Gestures: card drag only.
- Architecture decisions recorded per CP (PWA cache policy never caches
  `/api/*`; offline = SAME session view + IndexedDB + idempotent sync;
  appearance = token overrides + server prefs migration 0023; shortcuts guard
  inputs/Canvas; QA matrix 1280/360×640/360×568/390×844/412×915).
- Code changed in CP-0: none. Pushed with this entry.
