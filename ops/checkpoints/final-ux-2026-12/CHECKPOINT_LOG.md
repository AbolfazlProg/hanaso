# CHECKPOINT LOG — FINAL UX PASS (owner order 2026-12-22)

Format: UTC date — branch/commit — what was proven, what changed, push state.

## CP-0 — 2026-12-22 — Audit + plan (branch `fix/final-ux-pass`, from main @ de5ed6ae)

- Repo verified: main = deploy-fix #312 (Phase-3 PR #308 `ea560429` merged;
  releases v1.1.0-hanaso45-r01/r02 shipped). Sandbox recycled → node_modules
  reinstalled, PG18 re-initialized (the recycled data dir lost pg_notify),
  hanaso_qa migrated (0024 head) + seeded (91 stations). Local main reset to
  origin/main (mode-only noise neutralized).
- Feature audit against CODE (table in CURRENT_STATE.md): dark palette exists
  but low-contrast (selected/active ~2.2:1 on card, disabled ≈ enabled);
  shortcuts match `event.key` → dead on a Persian layout; the palette carries
  a SECOND disabled help list; the goal card redirects to /settings; Home
  renders the duplicated ProgressSummary; offline review is real but
  MANUAL-prepare only; Settings is one ~10-section list; no scrollbar
  styling anywhere.
- Release law unchanged (Actions → GHCR → manifest → applier → hanaso.ir).
- Code changed in CP-0: none. Pushed with this entry.

## CP-1 — 2026-12-22 — Dark Mode quality (branch `fix/final-ux-pass`)

- **Measured, not guessed** (`scripts/contrast-audit.py`, WCAG 2.1 math over
  the real token values parsed from `src/styles/appearance.css`): BEFORE —
  4 real failures: the indigo fill vs card **1.77:1** (need 3.0, WCAG 1.4.11
  — the «faint button» complaint), the selected wash vs card **1.09:1**
  (invisible selected state), the done-marker fill **2.59:1**, the error
  fill **2.00:1**.
- **Token-level fixes** (appearance.css dark block only — light untouched):
  `--color-indigo` #2e4a64→#4d7399 (fill 3.28 vs card, cream text 4.64),
  `--color-indigo-deep`→#38587d, `--color-indigo-wash`→#2a4259 (selected bg
  1.57 vs card, was 1.09), `.text-indigo` #a9c6df→#b9d2ea (10.4 on card,
  6.7 on wash), `.bg-success`→#3d8462 (3.62), `.bg-error`→#b34e36 (3.15,
  cream 4.83), `.bg-warning`→#7a6220.
- **The disabled law** (design-system level): one dark rule
  `button:disabled / select:disabled / input:disabled / [aria-disabled=true]`
  → `opacity .55 + saturate(.35) + not-allowed` — a disabled control can
  never read as enabled (the saturated enabled fill is the contrast).
- AFTER audit: **19/19 pairs PASS** (text ≥4.5, shapes/markers ≥3.0).
- **CI guard**: new `tests/unit/dark-palette.test.ts` (6 tests) parses the
  palette and fails the build on any future token regression — the contrast
  contract is now executable.
- Gates: typecheck ✓ · eslint ✓ · prettier ✓ · unit **1921/1921 (174
  files)** (the appearance suite still green — light identity untouched).
- **Real Chromium QA** (dark, 1280×900): the learn journey renders the
  completed station clearly distinct (light green ring #8cc7a5 8.4:1 + green
  dot + wash row + «انجام شد» chip), the current row carries the indigo edge
  + chip, locked rows stay quiet; settings chips/browsers verified by a
  vision-model read of the real screenshots. Screenshots:
  download/fx-cp1-dark-{home,learn,review,settings,palette,library}.png +
  fx-cp1-light-library.png (light regression).
- Changed code: `src/styles/appearance.css` + `tests/unit/dark-palette.test.ts`.

## CP-2 — 2026-12-22 — Shortcuts on a Persian keyboard (branch `fix/final-ux-pass`)

- **Root fix (modules/shortcuts/hotkeys.ts)**: the PHYSICAL-KEY law —
  `event.code` is the primary matcher (`KeyG/KeyH/KeyR/KeyL/KeyS`, `Digit1..4`,
  `Slash`), `event.key` only the fallback. On a Persian layout the same
  physical keys report 'ل','ا','ق','م','س','ن' and ۱..۴ — `event.key` alone
  silently killed every shortcut (the audited bug).
- **New/extended guards**: `event.isComposing` (Persian/Japanese IME), held-key
  repeats (`event.repeat`) refused for goto/palette/ratings, modifiers per OS
  (Ctrl on Win/Linux, Meta on macOS), `?` help = Shift + the physical Slash
  (US '?' / Persian '؟' — same muscle memory), `latinLetter` never treats a
  layout character as a latin letter (no accidental matches).
- **Review runners (6)**: reveal = `isRevealKey` (Space/Enter/NumpadEnter by
  code), ratings = `ratingFromKey` (the physical digit row — Persian ۱..۴
  included) — one shared law instead of six per-file `byKey` maps, plus the
  IME/repeat guard.
- **Tests**: new `shortcuts-persian-layout.test.tsx` (8: the REAL Persian
  payloads key='ل'/code='KeyG' etc., both layouts, repeat + IME refusal,
  the review digits, the goto component end-to-end on both layouts) —
  1929/1929 unit, typecheck ✓ eslint ✓ prettier ✓.
- **Real Chromium QA** (dispatched the exact event payloads a Persian Windows
  layout produces — an OS layout switch is impossible in this Linux sandbox,
  and the payload is the whole contract):
  - g(ل)+h(ا) → `/` · g(ل)+r(ق) → `/review` · English g+l → `/learn`;
  - Ctrl+K with the Persian payload (ن/KeyK) opens the palette;
  - held-key repeat events do NOT navigate;
  - a REAL card: Space reveals, the Persian digit ۳ (Digit3) rates Good →
    «کارت ۲ از ۸» and exactly ONE new vocab_srs_revlogs row in PostgreSQL.
- Changed: hotkeys.ts (rewritten), keyboard-goto.tsx, the 6 review runners,
  + the new test. SHORTCUT_HELP copy normalized (G سپس R, Ctrl + K).

## CP-3 — 2026-12-22 — ONE actionable Command Palette (branch `fix/final-ux-pass`)

- **The duplicate list is GONE.** The palette is now a single command model:
  every row = icon + label + a short description + ITS OWN kbd hint (only the
  project's REAL shortcuts — G H / G L / G R / G S — no new keys invented), and
  clicking the row RUNS the command. The old disabled `SHORTCUT_HELP` group
  (a second, non-runnable list) is removed; the palette IS the help.
- Two clean groups remain (صفحه‌ها / کارها); the conditional sync row renders
  only when reviews are really queued; commands without a shortcut (مرور همه،
  آفلاین، مخزن، آمار، تم، گزارش) are fully runnable rows.
- **Real Chromium QA**: 10 runnable rows, 0 disabled, 0 help rows; the in-row
  kbd hints render (DOM-verified at 1280×900); clicking «تنظیمات» routes to
  /settings — the SAME destination as its g+s shortcut; ArrowDown+Enter on the
  input runs the selected row; Persian search «تنظیم» → exactly the settings
  row; English search 'stats' → exactly the stats row (cmdk 1.1 `keywords`);
  Escape closes. Screenshot: download/fx-cp3-palette-unified.png.
- Tests updated (the help-group assertion became the ONE-list contract):
  disabled/help rows must be 0, the review row must carry its kbd hint, and
  the click must route. Unit **1929/1929** · typecheck ✓ · eslint ✓ ·
  prettier ✓.

## CP-4 — 2026-12-22 — the daily goal settable from Home (branch `fix/final-ux-pass`)

- `components/dashboard/goal-edit.tsx`: an in-home dialog (no Settings trip) —
  the CURRENT value (presets prefilled; a custom goal prefilled), off/۵/۱۰/۲۰ +
  a custom 1..500 input, Save/Cancel, honest validation («عدد دلخواه باید عددی
  صحیح بین ۱ تا ۵۰۰ باشد»), and a save failure that keeps the previous value.
  A successful save POSTs /api/settings/prefs and calls router.refresh() so the
  card (and every honest number on Home) re-renders from the SAME source.
- `GoalCard`: the no-goal CTA is now the dialog trigger («تنظیم هدف» — was a
  link to /settings); a goal-bearing card gains the compact «تغییر هدف»
  trigger in its header. The Settings editor stays (the same API, one law).
- **Tests**: new `goal-edit.test.tsx` (5: preset save + refresh, the current
  value prefilled + custom save, the invalid-number refusal with NO post, the
  failed save keeps the value + shows the error, cancel). Unit **1934/1934** ·
  typecheck ✓ · eslint ✓ · prettier ✓.
- **Real Chromium QA**: the no-goal card → dialog → ۱۰ → ذخیره → the card
  instantly reads «۱ از ۱۰ پاسخ» + «تغییر هدف»; learner_prefs.daily_goal = 10
  in PostgreSQL; reload → 10 persists; 999 → the honest validation message and
  NO write (DB unchanged); انصراف closes without saving.
  Screenshots: fx-cp4-goal-dialog.png, fx-cp4-goal-dialog-invalid.png.

## CP-5 — 2026-12-22 — the duplicated progress card removed from Home (branch `fix/final-ux-pass`)

- The standalone «پیشرفت یادگیری» card (`<ProgressSummary view={view}/>`) is
  removed from **Home only** — the same facts live on /learn (the map) and
  /stats (the charts), one source, no duplicate. The component, its data, the
  API and the other surfaces are untouched (the order's law).
- The home rhythm after removal (vision-checked mobile screenshot): the
  streak+goal row → forecast → the stats link carry the learning rhythm with
  NO awkward gap; no horizontal scroll at 390×844 or 1280×900.
- Gates: typecheck ✓ · eslint ✓ · prettier ✓ · unit **1934/1934** (the
  home-view suite untouched — the CTA states never depended on the card).
- Screenshots: fx-cp5-home-no-progress.png (mobile), fx-cp5-home-desktop.png.
