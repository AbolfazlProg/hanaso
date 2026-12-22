# FINAL UX PASS — CURRENT STATE (2026-12-22)

> Single source of truth for the final-UX mission (owner order 2026-12-22).
> If a session is interrupted, read THIS file first, then CHECKPOINT_LOG.md,
> and resume from `## Next step`.

## Mission (short)

Fix the REMAINING UX problems — nothing healthy gets redesigned:

1. CP-1 — Dark Mode quality (token-level contrast: selected/active/hover/
   disabled states, primary/secondary buttons, completed stations)
2. CP-2 — Keyboard shortcuts work on a PERSIAN keyboard layout (event.code)
3. CP-3 — ONE actionable Command Palette list (no duplicate help list)
4. CP-4 — the daily goal is settable from HOME (dialog, no Settings trip)
5. CP-5 — remove the duplicated «پیشرفت یادگیری» card from Home
6. CP-6 — Offline Review automation (auto / manual / off + smart resources)
7. CP-7 — Settings categorization (5 groups; desktop side nav)
8. CP-8 — a shared, brand-consistent scrollbar (light + dark)
9. CP-9 — final audit + regression matrix + PR + CI + release + verify

Every CP: tests → commit → push → both checkpoint docs updated.

## Baseline (CP-0 audit, 2026-12-22)

- main @ de5ed6ae (deploy-fix #312) — Phase 3 merged as PR #308
  (`ea560429`), releases `v1.1.0-hanaso45-r01/r02` shipped. Branch
  `fix/final-ux-pass` from main.
- Sandbox rebuilt this session (recycle wiped node_modules + the PG18 data
  dir): pnpm install ✓, PG18 re-initialized, hanaso_qa migrated + seeded
  (curriculum 91 stations), QA user re-registration pending.

## Feature audit (verified in code)

| Area | State | Evidence | Plan |
|---|---|---|---|
| Dark palette | EXISTS, LOW CONTRAST | `styles/appearance.css` — accents #a9c6df on card #17212c ≈ 4.6:1; selected chips = `border-indigo bg-indigo-wash` (≈2.2:1 vs card); solid `bg-success` #2f6b4f close to card; disabled vs enabled often only opacity | CP-1: raise the dark accent tokens + add dedicated selected/hover/disabled token states; verify WCAG AA with computed ratios on the real pages |
| Learning path states | PARTIAL | `section-journey.tsx` markers `border-success bg-success` (dark fill on dark card); current level ring relies on border only | CP-1: distinct token states for current/completed/locked + icons (never color alone) |
| Shortcuts | BROKEN ON FA LAYOUT | `modules/shortcuts/hotkeys.ts` matches `event.key` ('g','h',…) — a Persian layout produces Persian letters for the same physical keys → goto dead; palette Ctrl+K works (K is a code-level match via key but 'k' ≠ 'ک') | CP-2: physical-key law — `event.code` primary (`KeyG`…), `event.key` fallback; `event.repeat` suppression; Ctrl/Cmd per OS |
| Command palette | DUPLICATE LISTS | `command-palette.tsx` — actionable goTo/actions groups + a DISABLED `SHORTCUT_HELP` group (a second, non-runnable list) | CP-3: ONE actionable list; every row icon + label + kbd hint; no duplicate group |
| Home goal | REDIRECTS | `goal-card.tsx` — no-goal state links to `/settings` | CP-4: in-home dialog (current value, validation, save/cancel, honest error, instant card update) |
| Home progress card | DUPLICATED | `app/page.tsx` renders `<ProgressSummary view={view}/>` (the same facts as /learn + /stats) | CP-5: remove from Home only; keep data/API/learn/stats intact; re-check spacing |
| Offline review | MANUAL ONLY | `offline-setup.tsx` = a prepare BUTTON; sync auto-runs on load/online; pack + queue + idempotent replay all real (Phase-3 CP-2/CP-6 evidence) | CP-6: auto/manual/off setting (default auto), auto-prepare on login/online, content-version-aware refresh, quota handling, keep data on off |
| Settings | ONE LONG LIST | `app/settings/page.tsx` — ~10 stacked sections, no grouping | CP-7: 5 groups (account/security, appearance, learning&review incl. offline, notifications, interactions); desktop side nav; mobile compact |
| Scrollbar | UNSTYLED | no scrollbar CSS anywhere; default OS bars on light cream + dark navy | CP-8: shared `styles/scrollbar.css` (WebKit + Firefox), light/dark aware, tokens, all scroll containers |

## Release law (unchanged)

PR → CI (format/lint/typecheck/unit/eqa/integration-PG18/build/audit/smoke)
→ squash → dispatch `production-deploy.yml` (target SHA + version) → the
GitHub Release manifest → the VPS applier (admin channel) → verify ONLY
`https://hanaso.ir`. No SSH. No new infrastructure.

## CP-1 status (2026-12-22) — DONE

- Dark palette raised at the TOKEN level (indigo fill 3.28:1 vs card, selected
  wash 1.09→1.57, markers ≥3:1, `.text-indigo` 10.4:1) + the global disabled
  law + `dark-palette.test.ts` (the contrast contract is CI-enforced).
  Measured before/after with scripts/contrast-audit.py — 19/19 pairs AA.
- Gates: unit 1921/1921, typecheck/lint/prettier ✓. Browser QA: journey
  done/current/locked distinct in dark; settings + palette verified.

## CP-2 status (2026-12-22) — DONE

- The physical-key law shipped: event.code primary + key fallback, IME +
  repeat + modifier guards, one shared rating/reveal law in all 6 runners.
- Unit 1929/1929 (8 new Persian-layout tests); Chromium QA with the real
  Persian payloads: goto, palette, repeat-refusal, and a real card rated
  with ۳ (one real revlog row).

## CP-3 status (2026-12-22) — DONE

- ONE actionable list: icon + label + description + in-row kbd hint, click =
  the same command as the shortcut; the duplicate help list removed. Both
  Persian and English search verified live. Unit 1929/1929.

## CP-4 status (2026-12-22) — DONE

- The goal is settable from Home (dialog: current value, presets + custom
  1..500, save/cancel, validation, honest failure; router.refresh keeps every
  number one-source). Unit 1934/1934; live QA incl. the DB row + reload
  persistence + the invalid-input refusal.

## CP-5 status (2026-12-22) — DONE

- The standalone progress card removed from Home (component/data/API/learn/
  stats untouched); rhythm verified, no overflow. Unit 1934/1934.

## CP-6 status (2026-12-22) — DONE

- Auto/manual/off shipped (migration 0025; default auto): auto-prepare after
  login with no click, flag earned by a real deck (the guest-200-empty
  poison root-caused live), empty decks never saved, quota/network classified,
  skip-if-cached asset prefetch, storage estimate, off never deletes data,
  the sync engine alive in every mode, the SW shell rebuilt on eviction.
- The real 14-step offline scenario passed (real network cut, Persian digit
  ratings, CDP-drag skip, exactly-once in PostgreSQL, the replay as
  duplicate). Unit 1944/1944 · integration 126 passed.

## CP-7 status (2026-12-22) — DONE

- Five categories (account/security, appearance, learning&review incl. offline
  mode, notifications, interactions) in a desktop side-nav / mobile chip
  shell; every prior setting kept, split into its true home. Unit 1947/1947,
  integration 126 passed; desktop + mobile QA live.

## CP-8 status (2026-12-22) — DONE

- One scrollbar law (tokens, light+dark, standard + WebKit, stylelint clean,
  CI-pinned). Computed styles verified live in Chromium; real wheel scrolling
  intact. Unit 1948/1948.

## Next step

CP-9 (the final audit + regression matrix + PR + release).
