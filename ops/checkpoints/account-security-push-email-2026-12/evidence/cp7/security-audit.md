# CP7 — the HANASO login/account security audit

**Date**: 2026-12-26 · **Auditor**: the agent, code-level + live-source research
**Scope**: login, OTP, session, recovery, email change, Google OAuth — the
full account surface (`src/modules/auth/*`, `src/app/api/auth/*`,
`src/lib/auth/*`, `src/lib/learner/*`, the push/email surfaces of this wave).
**Method**: line-by-line module reads, route-by-route abuse-case analysis,
measured checks (contrast/pixel audits ran in CP5/CP6; the DB-backed
behaviors execute in the PG integration suite), dependency advisory queries.
**Verdict style**: severity, attack scenario, real impact, the fix, the
proof-test — with the remaining risks stated honestly. No "closed
everything" claims: this report names what remains open.

## Sources consulted (versions + dates)

- OWASP Authentication Cheat Sheet (cheatsheetseries.owasp.org, retrieved
  2026-12-26) — password storage, login error parity, MFA.
- OWASP Session Management Cheat Sheet (retrieved 2026-12-26) — cookie
  attributes (HttpOnly/Secure/SameSite), server-side revocable sessions,
  rotation on privilege change.
- OWASP Password Storage + CSRF Prevention Cheat Sheets (retrieved
  2026-12-26) — Argon2/scrypt guidance, SameSite=Lax + JSON-API CSRF model.
- OSV vulnerability database (api.osv.dev, queried 2026-12-26):
  `next@16.4.5` — NO advisories; `zod@4.6.7` — none; `nodemailer@10.6.1` —
  none; `web-push@4.0.0` — none; `drizzle-orm@0.45.4` — none.
- Next.js security advisory timeline (nextjs.org/blog/security +
  the centralcsp.com 2026 advisory index, retrieved 2026-12-26): Next.js
  16.4.5 is the November 2026 security release — **the first 16.x carrying
  every 2026 fix** (16.4.6 followed with bug fixes only). The December 2025
  React2Shell/CVE-2025-55182 RCE wave is covered by this version.
- Node.js base image: `node:24-alpine` (floating tag). **Brotli2Shell
  (CVE-2026-111497, CISA KEV 2026-10-27)** requires Node ≥ 24.22.1 — the
  floating tag bakes a current patched Node into every fresh CI build; the
  CP10 release rebuild therefore ships a patched base (verify at apply time
  with `docker run <image> node -v`).

## Threat model (the six surfaces)

1. **Password login** — the attacker wants an account: guess passwords
   (brute force), stuff leaked credentials, or enumerate which identifiers
   exist (error/timing oracle). Assets at risk: any learner account.
2. **OTP (email)** — the attacker wants to pass an email proof without the
   mailbox: guess the 6 digits (10^6), replay a seen code, race a
   concurrent verification, or flood the send endpoint (resource abuse).
3. **Session** — the attacker wants a live session: steal the cookie
   (XSS/network), fixate one, replay a revoked token, or ride another
   user's session via IDOR.
4. **Recovery** — the attacker wants to reset someone's password: phrase
   guessing, email-code interception, flooding, or the account-merge trap.
5. **Email change** — the attacker wants to attach THEIR mailbox to a
   victim account (then password-reset their way in): the ownership proof
   is the target.
6. **Google OAuth** — the attacker wants to convert a Google session into a
   HANASO one: state/nonce forgery, code interception (PKCE), token
   spoofing (bad JWKS/iss/aud), or blind account linking to an
   unverified/conflicting identity.

## The 30 vectors — severity, scenario, impact, fix, proof

| # | Vector | Sev | Finding + the fix (with proof) |
|---|--------|-----|-------------------------------|
| 1 | OTP brute force | LOW | 6 digits = 10^6, but the code row caps at 5 attempts then dies (`email-otp.ts`, `OTP_MAX_ATTEMPTS=5`), single active code, 10-min TTL; per-destination verify-fail bucket 10/h. Fixed since M1; the CP3 capped bump closed the parallel-guess race (unit: auth-email-errors, the WHERE-clause law). |
| 2 | OTP guessing (offline) | LOW | Only the scrypt hash is stored (`hashSecret`, N=2^15) — a DB copy is useless for guessing. Proof: credentials.ts + the integration spec's `code_hash`-only assertion. |
| 3 | OTP replay | LOW→FIXED | Single-use enforced; CP3 made the consume ATOMIC (`UPDATE … WHERE consumed_at IS NULL RETURNING`) — the replayed/loser answer is `already_used` with its own Persian sentence. Unit: auth-email-errors (race laws). |
| 4 | OTP resend abuse | LOW | 1/min + 5/h per destination, 10/h per IP (DB ledger, restart-surviving). The send-failure path retires the code row (no orphan codes). |
| 5 | Email enumeration | MEDIUM→FIXED | Public surfaces stay neutral: login answers ONE generic message for unknown/no-password/wrong-password; **the timing oracle is now closed** — the unknown-identifier path burns the same scrypt (dummy-hash equalizer, this wave, `login/route.ts`); the email request/verify never confirm address ownership. The register form's `username_taken` is standard (a handle must be unique to proceed). |
| 6 | Account takeover | LOW | Every takeover path needs a proof: password (scrypt), phrase (scrypt + quiz), mailbox (OTP), or Google (id_token). No path skips proofs. |
| 7 | Session fixation | NONE | A session row + cookie is minted ONLY on successful login (`createSession` at `establishSession`); no pre-auth session exists to fixate. |
| 8 | Session hijacking | MEDIUM (residual) | 32-byte random token, SHA-256 at rest, httpOnly+Secure+Lax, 30-day rolling. Theft requires XSS or a compromised host. **Residual**: no CSP yet (see #11) — headers added this wave; CSP recorded as follow-up. |
| 9 | Cookie theft | LOW | httpOnly (JS can never read), Secure (prod), SameSite=Lax. A network attacker needs TLS break (HSTS is the proxy's layer — ops note). |
| 10 | CSRF | LOW | SameSite=Lax + JSON-only mutating APIs + explicit `sameOriginOk` origin checks on every auth route (403 on mismatch). A cross-site form can neither carry the cookie nor the JSON body. |
| 11 | XSS | LOW (residual: no CSP) | React-escaped everywhere; the only `dangerouslySetInnerHTML` uses are compile-time constants (the theme pre-paint script, POC scene CSS) — no user input. **This wave added** X-Content-Type-Options/X-Frame-Options/Referrer-Policy/Permissions-Policy (`next.config.ts`); a nonce-based CSP is the recorded follow-up. |
| 12 | IDOR | LOW | Every auth/store query is user-scoped (`listSessions(userId)`, `removeSubscription(userId, endpoint)`, the push store's user filter). CP1 added the subscription-rebind guard (a foreign endpoint without its keys → 403). |
| 13 | SQL injection | LOW | Drizzle parameterization everywhere; the two raw-SQL sites are merge.ts (UUID-regex-validated + escaped, belt+suspenders, throws on any non-36-hex input) and seed scripts (developer constants). No user-controlled raw SQL exists. |
| 14 | Open redirect | LOW→NONE | `sanitizeNextPath` (only `/`-relative, `//` and `/\` rejected) + `safeRedirectTo` in OAuth start; the callback only honors `row.redirectTo.startsWith('/')`. |
| 15 | OAuth state manipulation | NONE | State = 32 random bytes in a single-use DB row (5-min TTL, consumed on use); the row carries the flow's purpose + PKCE verifier hash. |
| 16 | OAuth account linking vuln | LOW | Linking requires `email_verified=true` from the verified id_token; a conflicting verified email identity → honest refusal, NEVER a blind merge (`identities.ts` — the CP18 change-path replaces only the account's OWN row after a fresh OTP proof). |
| 17 | Login race conditions | LOW | Same-account concurrent logins just mint independent sessions (standard); the OTP race is vector #3 (fixed); the merge ledger makes guest-merge exactly-once (transactional). |
| 18 | Concurrent OTP verification | MEDIUM→FIXED | The TOCTOU on the code row (both parallel verifications could win) is closed by the atomic conditional consume (CP3). The loser gets `already_used`. |
| 19 | Password reset abuse | LOW | Reset = OTP to the VERIFIED mailbox + the new password; the send is rate-limited; the answer for unknown identifiers is neutral; the security-change notice emails the old verified address on password set/change (awareness). |
| 20 | Recovery email takeover | LOW | Attaching a new mailbox needs the NEW mailbox's OTP proof (attachEmailIdentity), and a verified identity owned by ANOTHER account is refused (409). The phrase path needs the 12-word phrase (scrypt, quiz-capped). |
| 21 | Privilege escalation | NONE | There are no roles — every account is a learner; the owner-only preview mode is env-keyed + timing-safe HMAC cookie + namespaced (`lib/preview.ts`, disabled while `PREVIEW_MODE_KEY` is unset). |
| 22 | Rate-limit bypass | MEDIUM (residual, documented) | The DB ledger can't be reset by restarts or IP rotation; the buckets key on identifier+IP+user. **Residual**: a distributed actor rotating IPs against ONE identifier hits the per-identifier lockout (5/15min) — that same lockout is also the anti-DoS guard (#24). Key-normalization (email lowercase, username via `normalizeUsername`) prevents trivial bucket-splitting. |
| 23 | Credential stuffing | MEDIUM (residual) | Defenses: 5-fail/15-min identifier lockout + 40/h per IP + scrypt cost + generic errors + the timing equalizer (this wave). **Residual**: no breached-password screening (HIBP) and no CAPTCHA — deliberately, per the owner's step-up rule (only on observed abuse; the CP2 metrics make abuse observable). |
| 24 | API abuse / DoS by lockout | LOW (accepted, documented) | An attacker CAN burn a victim's 5 attempts and lock that identifier 15 min (honest message, bounded). The alternative designs (no lockout, or lock only cross-IP) trade a worse exposure (brute force) or a weaker guard for a narrow nuisance; the short bounded window + the IP bucket (40/h) make sustained lockout-expensive. Accepted risk, revisited if the metrics show targeted abuse. |
| 25 | Distributed brute force | MEDIUM (residual) | Same as #22/#23: per-identifier caps hold regardless of source count; ~40ms scrypt per guess × 5/15min ≈ 480 guesses/day/identifier on the full space of 10^8+ password candidates — infeasible. |
| 26 | Information leakage in logs | LOW | Server logs carry userId + method + merge outcomes — never OTP codes (no route logs the code; `issueOtp`'s return goes straight to the email), never tokens (only hashes exist at rest), never full IPs (truncated prefixes at rest). The register route was checked for code logging — it logs none. |
| 27 | Insecure cookie config | NONE | httpOnly + Secure (prod) + SameSite=Lax + path=/ + explicit clear-on-logout (maxAge 0). The learner identity cookie is HMAC-SIGNED (minted GET-only, never on POST — the pre-24 mint-and-proceed hole is closed by design). |
| 28 | Replay of revoked sessions | NONE | `revokedAt` is never cleared; `resolveSession` filters it live (logout / logout-all / password-change revoke-others are real DB writes, verified in the integration spec). |
| 29 | Notification subscription theft | LOW→FIXED (CP1) | The rebinding guard: a foreign endpoint without its matching keys → 403 `push/subscription_conflict`; the same physical browser re-logging-in rebinds honestly (keys match). All subscription queries are user-scoped. |
| 30 | Abuse of the notification test endpoint | LOW→FIXED (CP2) | The server-side quota ladder (1/10s + 3/h + 10/d user, 10/h IP, 30/h subscribe), bounded send concurrency (5), the 60s circuit breaker, server-authored payloads only, structured per-run metrics. |

## Fixes shipped in THIS wave (by CP)

- **CP3**: atomic OTP consume + capped bump + the `already_used` outcome.
- **CP1**: subscription ownership + the endpoint allowlist (SSRF).
- **CP2**: the whole notification-abuse ladder + metrics.
- **CP7 (this commit)**: the login TIMING EQUALIZER (the enumeration
  side-channel); the baseline security headers.

## Remaining risks — the honest list

1. **No CSP** (medium): the inline pre-paint script + Tailwind's inline
   styles need a nonce pipeline; recommended as the next hardening wave.
2. **No HSTS at the app layer** (low): the reverse proxy (Caddy/Nginx on the
   VPS) should send it; ops note recorded.
3. **No breached-password screening / no step-up challenge** (low-medium):
   deliberately deferred per the owner's «فقط در شرایط مشکوک» rule; the
   abuse metrics now exist to trigger it.
4. **Per-identifier lockout as a DoS vector** (low, accepted): bounded,
   honest, documented (#24).
5. **SMS remains inert** (none): the route answers 503 honestly; activating
   it later inherits the whole OTP/rate-limit machinery.
6. **Node base image currency is a build-time property**: the CP10 rebuild
   bakes the current patched node:24-alpine; verify `node -v` ≥ 24.22.1 at
   apply time (Brotli2Shell).

**No claim is made that all possible vulnerabilities are closed.** The
scope, the evidence, and the residual list above are the deliverable.
