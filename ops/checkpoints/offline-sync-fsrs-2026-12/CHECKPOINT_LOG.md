# CHECKPOINT LOG — OFFLINE / SYNC / FSRS / UX-ROOT MISSION

Format: UTC date — branch/commit — what was proven, what changed, push state.

## CP0 — 2026-12-24 — the audit (branch `fix/offline-sync-fsrs`, from main @ 37aea439)

- Baseline proven: unit **1979/1979 (126 files)** · typecheck ✓ · eslint ✓
  (repo pin pnpm 12.16.1, frozen install). Repo copy carried 2376 mode-only
  file changes — normalized via `core.filemode=false`; ZERO content drift.
- Four full code maps produced (skeleton/loading, navigation/tabs,
  PWA/offline/IndexedDB/sync, FSRS/queue, Home/fonts/classification) —
  findings recorded in CURRENT_STATE.md with file:line evidence.
- Root causes, in one line each:
  - CP1: the composite-kana skeleton (`kana-writing-canvas.tsx:249-257`) is
    a single aspect-square framed div vs the real two-canvas 58/40 row
    (L282-341) — ~1.7× taller, frame on the wrong element. WritingCanvas
    itself is already mirrored (ROOT-FIX §2A).
  - CP2: only two tab/window sources exist — the same-origin license link
    with `target="_blank"` (`kana-card.tsx:1079`) and the SW
    `notificationclick` `clients.openWindow` fallback + mid-flow
    `client.navigate` hijack (`sw.js:250-271`).
  - CP3: offline = review packs ONLY; the writing STATION is offline-blind
    by architecture (dynamic RSC, network-only `/api/*`, in-memory-only
    station grading retries).
  - CP4: review outbox is idempotent and durable, but retries are
    event-driven only (no Background Sync, no backoff timer), pack position
    is memory-only, and a SW version bump wipes the media cache under a
    surviving IDB pack (plus the 80-entry FIFO cap evicts mid-pack).
  - CP5: Home has NO offline UI today (verified by grep); the mission is a
    NEW compact card with two doors.
  - CP7: `AllReviewRunner` has no requeue after a rating and the unified
    session never re-enters a minute-step card mid-session (the old 45-min
    requeue law lives on in dead per-kana tables); no learn-ahead exists;
    "done" is `index >= entries.length` — false while steps pend.
  - The 28-day second-review interval is PLAUSIBLE under FSRS-6 defaults
    (Easy-graduation ~16d then Good/Easy → 26-32d); verify revlog, do NOT
    change the scheduler to "fix" the number.
- Code changed in CP0: none. Committed with this entry; push follows.
