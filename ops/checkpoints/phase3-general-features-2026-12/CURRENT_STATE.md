# PHASE 3 — GENERAL FEATURES & UX — CURRENT STATE (2026-12-21)

> Single source of truth for the Phase-3 mission (owner order 2026-12-21).
> If a session is interrupted, read THIS file first, then CHECKPOINT_LOG.md,
> and resume from `## Next step`.

## Mission (short)

Add the missing general features WITHOUT rebuilding what already works:

1. PWA + install experience (CP-1)
2. Offline review (CP-2) — review cards, NOT full lesson offline
3. Appearance & accessibility: Dark Mode, font size, Reduced Motion (CP-3)
4. Keyboard shortcuts + Command Palette (CP-4)
5. Gestures, haptics, toast/undo, copy/share, report bug, back-to-top (CP-5)
6. Integrated audit + browser QA + release (CP-6)

Every CP: tests → independent commit → push → both checkpoint docs updated.

## Baseline (CP-0 audit, 2026-12-21)

- Branch: `feat/phase3-general-features` (from main @ 00e1543 =
  release `1.1.0-hanaso44-r01`, PR #307 merged; hanaso.ir healthy).
- Unit baseline: 1834 tests / 161 files; integration PG18: 122 passed.

## Feature audit (what EXISTS, what is MISSING)

| Area | State | Evidence (code truth) | Action |
|---|---|---|---|
| Web App Manifest | MISSING | no `manifest.*`, no metadata icons, no `themeColor` | build in CP-1 |
| App icons / splash | MISSING | `public/` = audio + sw.js only | build in CP-1 |
| Service Worker caching | MISSING | `public/sw.js` handles push + notificationclick ONLY, comment says «no caching, no offline tricks» | extend in CP-1 |
| Offline shell | MISSING | no `/_offline`, no runtime fallback | build in CP-1 |
| Update / new-version UX | MISSING | no `updatefound`, no reload prompt | build in CP-1 |
| Local storage | PARTIAL | `lib/learner/preferences.ts` (name/subtitle/audio speed, localStorage); theme/font/motion absent | extend in CP-3 |
| Server-side learner prefs | PARTIAL | `learner_prefs` (timezone, dailyGoal, reminderEnabled, reminderHour) + `/api/settings/prefs` | add theme/font/motion columns in CP-3 |
| Sync infrastructure | PARTIAL | POST `/api/review` is idempotent via `clientReviewId` (uuidv7); per-engine submit routes exist | reuse in CP-2 |
| Offline review | MISSING | no IndexedDB, no pack, no pending queue | build in CP-2 |
| Dark Mode | MISSING | tokens are light-only; no `prefers-color-scheme` block | build in CP-3 |
| Font size setting | MISSING | typography tokens fixed; no scale | build in CP-3 |
| Reduced Motion | PARTIAL | 9 `@media (prefers-reduced-motion: reduce)` blocks; no manual override | extend in CP-3 |
| Keyboard shortcuts | PARTIAL | review runner: Space/Enter reveal, 1–4 rate (input-agnostic; no nav shortcuts) | extend in CP-4 |
| Command Palette | MISSING | `components/ui/command.tsx` exists (used only in /poc/ui); no app palette | build in CP-4 |
| Toast | PARTIAL | sonner `<Toaster>` + `toast()`; no dedupe, no undo helper | extend in CP-5 |
| Copy / Share | PARTIAL | clipboard only in phrase-backup panel; no share buttons on content | build in CP-5 |
| Report bug | MISSING | no surface, no endpoint | build in CP-5 |
| Back to top | MISSING | none | build in CP-5 |
| Haptics | MISSING | no `navigator.vibrate` anywhere | build in CP-5 |
| Gestures | PARTIAL | card-engine drag/throw on review cards; no list swipe, no scroll guard helper | extend in CP-5 |

## Architecture decisions (recorded before coding)

### CP-1 — PWA

- `public/manifest.webmanifest` + `<link rel="manifest">`, theme-color,
  apple-touch-icon, icons 192/512 + maskable.
- `public/sw.js` extended (still dependency-free):
  - `install` → precache the offline shell + icons;
  - `activate` → cleanup old caches;
  - `fetch` → navigation fallback to `/_offline` ONLY for same-origin GET
    navigations when the network fails; static assets stale-while-revalidate;
    **never cache `/api/*`** (user data + auth stay network-only);
  - `message` → SKIP_WAITING for the explicit update action;
  - existing push handlers unchanged.
- Update UX: client `PwaUpdateBar` — only when `updatefound`; «به‌روزرسانی»
  applies, «بعداً» defers. Never auto-reloads.
- Install UX: `PwaInstallPrompt` uses `beforeinstallprompt`; shown once per
  session, dismissible, never on auth pages or during review, and never when
  the app already runs standalone.
- Icons: generated programmatically (PNG 192/512/180 + maskable) from the
  HANASO palette (cream paper + navy indigo + shu dot). No external images.

### CP-2 — Offline review

- **Prepare (online):** `GET /api/review/offline-pack?filter=all|kana|vocab|…`
  → the SAME `loadReviewSessionView` + resolved card DTOs the page uses,
  returned as JSON (`entries`, `filter`, `preparedAt`, `expiresAt` = 7 days).
  The client stores it in IndexedDB (`modules/offline/idb.ts`, dependency-free).
- **Review offline:** `AllReviewRunner` gains an offline branch — same embedded
  runners, same card engine; ratings go to the local pending queue
  (`{clientReviewId, kind, itemId, rating, at}`) instead of fetch. Skip stays
  neutral (no local op, no FSRS change). Local FSRS preview intervals use
  `ts-fsrs` with the entry's own card state (display only; never persisted).
- **Sync:** `modules/offline/sync.ts` sends pending ops to the SAME submit
  endpoints with the SAME `clientReviewId` (idempotent), deletes only after a
  2xx per-op `applied|duplicate|unknown_item`, keeps them on any failure.
  Server FSRS is the final truth (`dueAfter` from the response replaces the local
  guess). Sync status surfaces in the UI (pending count / syncing / error).
- Multi-device: the server recomputes; a duplicate `clientReviewId` is a no-op.
- Limits: full lessons/stations/generation stay OUT of scope (documented).

### CP-3 — Appearance & accessibility

- Migration `0023_appearance_prefs`: `learner_prefs` += `theme`
  ('system'|'light'|'dark'), `font_scale` ('sm'|'md'|'lg'), `reduced_motion`
  ('system'|'reduce'|'full'). API + store extended; settings UI added.
- Dark palette: a dedicated dark token override block on
  `html[data-theme="dark"]` (not an inversion: deep navy-ink surfaces, warm
  text, adjusted accents, AA contrast), cream identity preserved in light mode.
- Font scale: `html[data-font-scale]` overrides the typography token sizes in
  rem; Japanese/furigana/Writing Canvas keep their own sizes.
- Reduced motion: `html[data-reduced-motion="reduce"]` collapses durations
  (keeps functional feedback); "full" leaves the OS media queries alone; "system"
  follows the OS. Client `ThemeProvider` applies before paint (inline script in
  layout) to avoid a flash.

### CP-4 — Shortcuts + palette

- `modules/shortcuts`: single global handler; `g then h/r/l/s`, `?` help,
  `Ctrl/Cmd+K` palette. Guard: never when target is input/textarea/select/
  contenteditable or the Writing Canvas; never with modifier conflicts.
- `components/command-palette.tsx`: cmdk, RTL, fa+en search, keyboard
  navigation, context-aware actions (review rate controls only on a review
  page), no unavailable actions.

### CP-5 — Interactions

- `lib/haptics.ts` (navigator.vibrate, graceful, setting-gated, no vibration on
  unsupported devices), `lib/share.ts` (Web Share API + clipboard fallback),
  `components/report-bug.tsx` + `POST /api/support/report` (page + description
  + optional non-sensitive technical info; explicit consent; no personal data),
  `components/back-to-top.tsx`, list swipe with vertical-scroll guard.

### CP-6 — QA + release

- Browser matrix: 1280×900, 360×640, 360×568, 390×844, 412×915; PWA install
  (desktop Chromium), offline review (prepare → go offline → rate → online →
  sync → no duplicate), dark/font/motion persistence, shortcuts, palette,
  gestures, haptics (supported/unsupported), toast/undo, copy/share, report
  bug, back-to-top.
- Release: PR → CI → squash → production-deploy (HTTPS/GHCR) →
  `https://hanaso.ir` verify only.

## CP-1 status (2026-12-21) — DONE

- PWA surface complete: manifest + 6 generated icons + offline shell +
  `public/sw.js` caching/offline policy + safe update UX + quiet install offer.
- Gates: typecheck ✓ eslint ✓ prettier ✓ unit **1866/1866** · build ✓.
- Real Chromium QA: SW controlled + caches; server stopped → `/` and
  `/offline` served the cached shell; install offer accept/dismiss/cooldown;
  SW v1→v2 update bar → tap → reload on v2 caches. Details: CHECKPOINT_LOG.md.
- Honest limit: actual Add-to-Home-Screen needs a device UI; installability
  criteria (manifest 192/512/maskable, standalone display, SW with fetch
  handler, HTTPS/localhost) are verified in the real browser.

## CP-2 status (2026-12-21) — DONE

- Offline review is real: the pack = the SAME session view, the submit door =
  `offlineFetch` (queue only on network failure, same clientReviewId), the
  local due line = a ts-fsrs preview, sync = replay + delete-on-ok + retire
  packs, status observable. `/review/offline` is a static precached shell.
- Gates: typecheck ✓ eslint ✓ prettier ✓ unit **1883/1883** · integration PG18
  **124 passed** · build ✓.
- Real Chromium QA: prepare 8 cards → server stopped → offline session rated
  Good → pending 1 → online auto-sync → 1 revlog; replaying the same
  clientReviewId returned duplicate and did not double-apply. Details in
  CHECKPOINT_LOG.md.

## CP-3 status (2026-12-22) — DONE

- Appearance & accessibility complete: dark palette + type scale + reduced
  motion, pre-paint application, server-side persistence (migration 0023),
  settings UI, JS motion helper. Gates: typecheck ✓ eslint ✓ prettier ✓ unit
  **1892/1892** · integration **124 passed** · build ✓.
- Real Chromium QA: light/dark computed colors, 18px root, no overflow at
  390×844 / 360×568, reload persistence, server-side prefs verified in the
  learner_prefs row.
- Ops note: a sandbox recycle lost the uncommitted CP-3 tree; CP-0..CP-2 were
  safe on origin and CP-3 was redone + re-verified (see the CP-3 log entry).

## CP-4 status (2026-12-22) — DONE

- Shortcuts + palette complete: g-prefix navigation with guards, Ctrl/Cmd+K
  palette (fa+en search, RTL, keyboard nav, availability-honest actions),
  `?` help, the Writing Canvas marked for the guard. Gates: typecheck ✓
  eslint ✓ prettier ✓ unit **1902/1902** · build ✓.
- Real Chromium QA: open/search/route/navigation + the typing-guard's real
  bubbled-event path verified.

## CP-5 status (2026-12-22) — DONE

- Interactions complete: the dominant-axis gesture guard (no accidental
  flips/scroll conflicts), subtle haptics with an opt-out, the unified
  deduped toast door with REAL undo, copy/share on every review card back
  (reading + meaning, never a bare glyph), the consent-scoped bug report
  (migration 0024) opened from Settings + the palette, and back-to-top.
- Gates: typecheck ✓ eslint ✓ prettier ✓ unit **1915/1915** · integration
  **126 passed** · build ✓.
- Real Chromium QA: report row in the DB, share toast, undo round-trip,
  vertical-drag-no-flip on a real card, back-to-top, haptics opt-out.

## CP-6 status (2026-12-22) — QA COMPLETE, release in flight

- Matrix 25/25 + offline e2e 6/6 + interaction QA (above). All gates green
  on the final head. Next: PR → CI → squash → GHCR → production-deploy →
  verify https://hanaso.ir.

## Next step

The PR + the release + the production verify (update this section with the
PR number, CI run, release tag, image digest and the live verify verdict).
