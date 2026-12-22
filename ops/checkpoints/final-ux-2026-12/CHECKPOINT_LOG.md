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
