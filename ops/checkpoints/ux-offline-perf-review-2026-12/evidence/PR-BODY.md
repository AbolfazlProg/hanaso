# The unified release — UX/OFFLINE/PERF/REVIEW (CP0–CP9) + AUTH (Email OTP + Google Sign-In)

Two owner missions in ONE release, on top of the live v48-r02 offline-first foundation (never a rebuild of it).

## Part 1 — UX / OFFLINE / PERFORMANCE / REVIEW (CP0–CP9)

- **CP1** the route-fidelity skeletons (7 route twins with the real pages' own classes; the composite-kana row fix; CDP-throttled visual proof).
- **CP2** THE TAB LAW: sw v12 notificationclick is focus-only (never `client.navigate`, never a second window) + the E2E tab monitor (13-step journey: 0 popups, 1 page).
- **CP3** the offline answer registration: the pack's own answer key, the SAME pure grader grades offline (byte-equal verdicts), the 0026 `app.station_client_events` dedupe table + the route's idempotent replay (first applies, duplicates answer `already`).
- **CP4** the three-trigger sync: Background Sync (sw v13) + the foreground backoff ladder (15s..900s) + visibility/focus retry + the one status-derivation law.
- **CP5** the ONE offline Home box (two direct doors + the honest status line over the real IDB facts).
- **CP6** MEASURED performance: Home 55q/36.0ms/11×prefs/24-conc → **49q/35.9ms/0 prefs/28-conc** (real PG18); route bundles pinned (≤ +3.3 kB gzip).
- **CP7** the Anki-law review loop: the learn-ahead window (20 min — the owner's Again'd-cards-vanish bug), the honest waiting state with countdown + «الان جلو برو», the ts-fsrs parity battery + the 28-day proof, the five-scenario matrix (the ENGINE was right — unchanged).
- **CP8** kanji glyph weight → medium 500 on 23 surfaces + the two-label taxonomy law (واژه/اصطلاح) + `/review/phrases` → permanent redirect + the content audit.
- **CP9** the full regression + the REAL-browser E2E battery: Phase A 9/9 (the CP7/CP8 session laws) + Phase B 22/22 — **the frontier-driven journey (80 stations + both kana mastery gates, no hardcoded list) → the offline download door → CDP OFFLINE → the FULL UI walk incl. the WRITING card (guided trace + free recall of 人) → the honest offline completion → the offline reload keeps the queue → back online the sync drains → the exactly-once PG proof** (station_client_events == the captured IDB ids byte-for-byte; the station completed; the kanji SRS card enrolled once).
- **A REAL bug the walk found, fixed + law-pinned**: the CP-3 offline grade path leaked the busy/gradingRef latches — a multi-exercise offline block died mid-block after its first question (`tests/unit/ui/exercise-offline-latch.test.tsx`).

## Part 2 — AUTH: Email OTP + Google Sign-In

- **The DURABLE SMTP runtime fix**: `next.config.ts` `outputFileTracingIncludes` force-traces **nodemailer** into the standalone bundle — the Turbopack tracer never followed the dynamic import (verified: pg was traced, nodemailer was NOT — every SMTP send in the deployment runtime died with ERR_MODULE_NOT_FOUND). The rebuilt standalone carries `nodemailer@10.6.1`; the VPS-side compiled-function patch is retired; the Docker image/GHCR/Apply Release need no hand patching.
- **The real runtime battery — 17/17** against the standalone server + a local SMTP sink: the full Email-OTP link flow (honest gates, rate limits, the ONE-TIME law, the anti-takeover 409) + the Google start/callback defense set (PKCE S256, one-time state, nonce, the signed httpOnly path-scoped cookie, the cookie↔row pair proof).
- The account-merge audit: a verified Google email attaches to the OLD email account (`attach_and_login` — no duplicate); takeover guards on both attach paths; guest progress merges on login.
- The dual-state login UI browser-verified (the Google button when configured; the honest «فعال نشده» notice when not).

## Evidence

- `ops/checkpoints/ux-offline-perf-review-2026-12/` (CP0–CP9 logs + cp9 evidence incl. the battery + 22/22 JSON)
- `ops/checkpoints/auth-email-google-2026-12/` (the auth log + 17/17 JSON + the login-UI screenshots)
- The owner's Google Cloud Console checklist (Authorized Origin `https://hanaso.ir`; Redirect URI `https://hanaso.ir/api/auth/google/callback`; env `GOOGLE_CLIENT_ID`/`GOOGLE_CLIENT_SECRET`) is in `ops/checkpoints/auth-email-google-2026-12/CURRENT_STATE.md`.

## Regression

unit **2146/2146** (199 files) · PG18 integration **132 passed + 8 skipped** · tsc 0 · eslint clean · prettier clean · `pnpm audit --prod` clean · the DB-less standalone smoke contract green (health ok / ready 503 / the skeleton shell with no home data) · the real-browser batteries A 9/9 + B 22/22 + auth 17/17.

## Release

One squash-merge, then the standing SSH-free path: production-deploy (GHCR SHA-tagged image + the verified release manifest) → the ttyd applier → production-verify. `apply_sql: 0026_station_client_events.sql` (the ONE new migration, additive).
