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
| CP27 | The real-browser QA 26/26 (desktop + mobile) over the production build + the release: PR #321 → CI ×2 green → Production Deploy success → the manifest published | eb13ee2c (merge) + 42e0322a / 2c42338a / 8ada1ee8 | yes | Release `1.1.0-hanaso51-r01` PUBLISHED (GHCR digest sha256:35a6392…, apply_sql none). At the time: apply blocked on the unresponsive owner terminal — resolved 2026-12-26 (see CP28). |
| CP28 | **THE APPLY EXECUTED**: the owner restarted ttyd → the new ttyd protocol decoded (token + `tty` subprotocol + init JSON + `'0'` stdin) → the official apply-release.sh run through the owner terminal → tier-1/2a/2b green → production-verify PUBLIC OK → the real-browser production QA 38/38 + ttyd-probe.yml protocol fix | (this commit) | yes | **`1.1.0-hanaso51-r01 @ eb13ee2cc67b` LIVE on https://hanaso.ir** |

## THE RELEASE — the honest final status (2026-12-26, APPLIED)

- PR #321 squash-merged → `eb13ee2c`; branch CI 51862989422 + main CI
  51863789680 both GREEN.
- Production Deploy run 51864855284 SUCCESS — the image pushed + smoke-checked
  (GHCR, immutable SHA tag, digest `sha256:35a6392…`), the verified release
  manifest published as `v1.1.0-hanaso51-r01` (apply_sql: none).
- **The apply — EXECUTED 2026-12-26 09:16Z** (CP28): the owner restarted
  ttyd. The restart ALSO brought a newer ttyd speaking the CURRENT client
  protocol; the old probe's "zero frames" was a PROTOCOL GAP, not a dead
  terminal — decoded from the live UI bundle (`GET /token`, the `tty`
  subprotocol, the init JSON `{AuthToken,columns,rows}` first frame,
  `'0'`-prefixed stdin — `'1'` is now resize). Through the working terminal:
  the r02 leftover worktree removed, `/tmp/hanaso-apply @ eb13ee2c` staged,
  the official `apply-release.sh` run detached (log `/root/apply-r51.log`) —
  manifest verify (digest match) → `.env` + database backup → digest-verified
  pull → migrate → staged swap → **tier-1 OK · tier-2a OK · tier-2b OK** →
  `REPORT: APPLIED 1.1.0-hanaso51-r01 @ eb13ee2cc67b` (rollback image r02
  kept; disk 2.2G free).
- **production-verify run 51927170520 — PUBLIC OK after 10s.**
- **The real-browser production QA — 38/38 PASS** (`evidence/prod-r51-qa/`).

## CP28 detail (2026-12-26) — the apply, the verify, the production QA

- **The ttyd protocol decode (the wave's real blocker)**: after the owner's
  restart, both the sandbox AND the GitHub runner probe still got zero frames
  — the restart had brought a NEWER ttyd. The live web-UI bundle (served at
  ops.hanaso.ir) revealed the current handshake; a driver speaking it
  connected and the terminal answered immediately. `ttyd-probe.yml` fixed to
  the same protocol (+ an explicit `::error::` when the socket answers but
  zero frames follow — a real spawn failure can never again hide behind a
  protocol gap).
- **The apply (read-only staging → official applier)**: pre-apply probe —
  production served `1.1.0-hanaso50-r02 @ e7e86fc6`, web+worker+postgres+
  pgbouncer healthy, Messenger/Minecraft containers untouched, 3.3G free,
  `/tmp/hanaso-apply` left over from r02 (removed before staging). The
  official path from the release notes then ran verbatim (worktree of
  `eb13ee2c`, `HANASO_TARGET_SHA` + `HANASO_TARGET_VERSION` env); every
  stage green in `/root/apply-r51.log`.
- **production-verify 51927170520** dispatched with
  `target_sha=eb13ee2c…`, `target_version=1.1.0-hanaso51-r01` — PUBLIC OK
  after 10s (health JSON quoted in CURRENT_STATE.md).
- **The production QA (38/38, `prod-r51-qa.json` + 7 captures)**: the full
  CP22–CP26 verification on the PUBLIC URL — see CURRENT_STATE.md for the
  itemized verdict. Three initial harness bugs were fixed IN THE HARNESS
  (the server-side security error renders in the PAGE-level banner, the
  login error banner is OUTSIDE the form, the mobile /review pass needs an
  authenticated session because of the study gate) — zero product changes
  needed.
- Red lines: SMTP stack untouched; no user/FSRS data touched (only fresh
  `qa_v51_*` accounts through the real register route); production DB
  never manipulated; Messenger + Minecraft untouched; the apply went only
  through the official pull-based applier.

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
