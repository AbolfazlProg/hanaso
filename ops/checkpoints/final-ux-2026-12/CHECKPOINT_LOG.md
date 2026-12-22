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

## CP-6 — 2026-12-22 — Offline review automation (branch `fix/final-ux-pass`)

- **The mode (migration `0025_offline_mode`, additive)**: learner_prefs +=
  offline_mode auto(default)/manual/off; prefs store+API extended + validated;
  localStorage mirror (`hanaso.offlineMode.v1`). Turning it off NEVER deletes
  the pack, the pending events or the cached assets — the sync engine stays
  alive in every mode. (Root-caused + fixed a journal `when` DUPLICATE with
  0024 that made drizzle's migrator silently skip the file.)
- **The AUTO engine** (`components/offline/offline-auto.tsx`, mounted once in
  the root layout): after login, while online, the deck prepares itself —
  NO button press. The once-per-session flag is EARNED BY A REAL DECK
  (count>0): a guest visit (the guest learner owns no cards — its 200-empty
  response was the poisoned-flag root cause found live) or an offline attempt
  retries on the next page load. New cards land automatically (a fresh
  browser session re-reads the queue).
- **The shared prepare door** (`modules/offline/prepare.ts`): used by auto +
  manual + the refresh button; quota vs network vs unknown classified
  honestly; an EMPTY deck is never saved (it would fake «prepared» and block
  the retry); assets prefetch with skip-if-cached (no duplicate downloads;
  the SW version bump retires stale assets per release); the device storage
  estimate surfaces in the status.
- **The hub control surface** (`app/review/offline-setup.tsx`): the mode
  radio (خودکار/دستی/غیرفعال with honest hints), the pack status (count +
  age), the pending count, the storage line, quota/full error copy, and the
  manual/auto/off-appropriate buttons.
- **The resilient SW shell** (public/sw.js v4): on activation, if the offline
  shell is missing (browser eviction / wiped profile) the whole precache is
  REBUILT — the offline door never silently closes (found live: the harness
  wiped cache entries).
- **Tests**: new `offline-auto.test.tsx` (6: auto+online prepares once,
  once-per-session, manual/off never download but sync anyway, offline never
  prepares) + `offline-prepare.test.ts` (4: quota/network classification,
  real save, empty-deck-never-saved) + the prefs integration extended with
  offlineMode persistence+validation. Unit **1944/1944** · integration PG18
  **126 passed + 8 skipped** · typecheck/eslint/prettier ✓.
- **The REAL 14-step offline scenario (Chromium + real network cut):**
  1. online login ✓ 2. auto-prepare with NO click → packs=all:8 ✓
  3. durability: navigate away/back + reload → pack intact ✓
  4. server STOPPED (real cut) ✓ 5. /review/offline served from the SW cache ✓
  6. the runner renders «کارت ۱ از ۸» ✓
  7. rated Again (۱) + Good (۳) with the PERSIAN digit row → pending=2 ✓
  8. skip via a REAL CDP mouse drag (the left throw) → the queue advanced,
  pending STAYED 2 (skip records nothing) ✓
  9. offline reload + back → pending=2 kept ✓
  10. server back ✓ 11. auto-sync on the next page load ✓
  12. PostgreSQL: exactly 3 revlogs (1 earlier + again + good), 3 distinct
  clientReviewIds — exactly-once ✓
  13. the server's FSRS is final: the two cards carry state=1 with server
  dues (+1min for again, +10min for good) and the hub badge dropped ۸→۶ ✓
  14. REPLAY: the same clientReviewId re-POSTed → first `applied`, then the
  client's own sync replayed as `duplicate` → revlogs stayed 4 / 4 distinct
  ids — no double-apply ✓
- **Modes live**: MANUAL → reload prepared NOTHING (0 packs); the manual
  button then built all:6. OFF → the prepare button hidden, the existing
  pack (all:6) + status + storage line SURVIVED. AUTO restored.
- Honest harness limits (measured, not assumed): `agent-browser close` WIPES
  IndexedDB + SW cache entries (a marker test proved it) — so the
  "close-and-reopen the browser" durability was verified as reload +
  navigate-away-and-back (the app's writes are durable IDB transactions; the
  profile-level persistence is the browser's own guarantee in a real Chrome).
  The skip gesture needed a REAL CDP drag (synthetic PointerEvents don't move
  the card engine).
- Screenshots: fx-cp6-offline-session.png, fx-cp6-offline-card.png,
  fx-cp6-offline-ready.png.

## CP-7 — 2026-12-22 — the categorized Settings (branch `fix/final-ux-pass`)

- **The shell** (`app/settings/settings-shell.tsx`): five categories browsed by
  a desktop side navigation or a mobile chip row — never one endless list.
  The active category carries aria-current; every group's content stays in the
  DOM (nothing is lost, nothing is duplicated).
- **The five categories (the owner's proposal, every prior setting kept):**
  - حساب و امنیت: the name (ProfileNameForm), the learner id, the security door
  - ظاهر و دسترس‌پذیری: theme/type scale/reduced motion + the display defaults
    (subtitle/audio speed — split out of the old combined form)
  - یادگیری و مرور: timezone (the day law), the daily goal, the vocab review
    options, the OFFLINE MODE (the same law the review hub renders)
  - اعلان‌ها و یادآورها: the notification permission + web push + the reminder
    (GoalReminderSettings split into GoalSettings + ReminderSettings; the
    reminder keeps its live push gate)
  - امکانات و تعاملات: the REAL shortcut list (the physical-key law) + the
    palette door + the haptics toggle (moved out of appearance)
- The version row + the review door + the preview exit stay global (below the
  categories). `max-w-4xl` for the two-column shell.
- **Tests**: new `settings-shell.test.tsx` (3: the five categories in order,
  the panel switch keeps content, aria-current) + the appearance suite updated
  for the haptics move (8 radios). Unit **1947/1947 (179 files)** ·
  integration PG18 **126 passed + 8 skipped** · typecheck/eslint/prettier ✓.
- **Real Chromium QA**: desktop 1280×900 — the five side-nav categories, every
  panel's content verified live (learning: goal+tz+vocab+offline; interactions:
  shortcuts+haptics; notifications: notif+reminder; appearance: theme+display);
  mobile 390×844 — the scrollable chip row, NO horizontal page scroll, the
  category switch works; setting the goal ۵ from the new panel wrote
  learner_prefs.daily_goal=5 in PostgreSQL.
  Screenshots: fx-cp7-settings-{desktop,learning,mobile}.png.

## CP-8 — 2026-12-22 — the shared scrollbar (branch `fix/final-ux-pass`)

- **ONE law** (`styles/scrollbar.css`, imported once by globals.css): the
  page + every scroll container (sidebars, the palette list, dialogs,
  readers, inner panels) — all inherit the same bar; no per-component
  scrollbar CSS exists (the review card's inner face keeps its OWN documented
  law: the framed flashcard hides its cosmetic indicator; the pan itself
  stays wheel/touch/pan-y).
- **The visual language** (tokens, both modes): light — a sand track
  (#f0ebdf, the paper's own surface) + a warm neutral thumb (#8f8775,
  3.0:1) that deepens on hover (#6f6757, 4.7:1); dark — the card-toned
  track (#17212c) + a steel thumb (#5d7089, 3.2:1) that brightens on
  hover/drag (#7d92aa, 5.1:1). Slim (10px incl. a 2px track-colored border),
  rounded, grabbable.
- **Engines**: the standard `scrollbar-width: thin` + `scrollbar-color` on
  <html> (Firefox + the standard track; INHERITED by every scroll container)
  + the WebKit pseudo-element bars with the SAME tokens (Chrome/Edge/Safari/
  the installed PWA). Logical properties (inline-size/block-size) — stylelint
  clean (a pre-existing `padding-bottom` in globals.css fixed too).
- **CI guard**: the dark-palette contract now pins the scrollbar tokens
  (thumb ≥3:1 on the dark card, both standard properties, the hover rule).
- **QA**: the computed styles PROVEN live in Chromium —
  `scrollbarColor: rgb(143,135,117) rgb(240,235,223)` + `scrollbarWidth:
  thin` (exactly our tokens); real CDP wheel scrolling works (scrollY 400);
  the palette list scrolls (overflow auto, scrollTop 30). Honest harness
  limit: this headless Chrome hides PAGE scrollbars (the `--hide-scrollbars`
  default — pixel-scanned screenshots show only the page background at the
  edges), so the Chrome bar's LOOK could not be screenshotted here; the CSS
  is the standard universal law and the owner's real Chrome/Edge will render
  it (the production QA pass re-verifies). Firefox itself is not installed
  in this sandbox — its path is the STANDARD property pair, proven by the
  computed read.
- Gates: unit **1948/1948 (179 files)** · typecheck ✓ · eslint ✓ · prettier ✓
  · stylelint ✓ · build ✓.
