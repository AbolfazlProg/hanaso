# CP8 — Google Sign-In: the exact integration table + the QA evidence

**The implementation is COMPLETE and QA-proven end-to-end** (everything
except the real Google round-trip, which needs YOUR Client ID/Secret — the
only remaining action from you is filling the table below in Google Cloud).

## The table (fill these in the Google Cloud Console — project `hanaso-518616`)

| فیلد | مقدار دقیق |
|---|---|
| Project ID | `hanaso-518616` |
| Client Type | Web Application |
| Authorized JavaScript Origins | `https://hanaso.ir` — and for local dev testing: `http://localhost:3000` |
| Authorized Redirect URIs | `https://hanaso.ir/api/auth/google/callback` — and for local dev testing: `http://localhost:3000/api/auth/google/callback` |
| Client ID Variable | `GOOGLE_CLIENT_ID` |
| Client Secret Variable | `GOOGLE_CLIENT_SECRET` |
| Production Secret Location | the VPS **deploy-dir `.env`** — the same file that carries `HANASO_WEB_IMAGE` (auto-discovered by `infra/deploy/apply-release.sh`; wired into the container via `env_file: .env` in `docker-compose.shared-vps.yml`). Add both lines: `GOOGLE_CLIENT_ID=...` and `GOOGLE_CLIENT_SECRET=...`, then apply. The secret never enters git. |
| Scopes | `openid email profile` — the minimum; no extra scopes are requested (code-verified: `buildGoogleAuthUrl`) |

These values were EXTRACTED FROM THE CODE (google.ts `buildGoogleAuthUrl` /
`googleRedirectUri`, the start + callback routes), not guessed — the
callback is server-side fixed (`{origin}/api/auth/google/callback`) with NO
client control over it.

## Test users + publishing (your console steps)

1. **Testing mode (now)**: APIs & Services → OAuth consent screen →
   Audience → Test users → add `aboliam47@gmail.com` (and any internal
   testers). While `Publishing: Testing`, ONLY test users can complete the
   flow.
2. **Go live**: Audience → Publishing status → **PUBLISH APP** → In
   production. Our scopes (`openid email profile`) are the basic set —
   Google's verification (logo/screencast) is NOT required for non-sensitive
   scopes; you can publish immediately.
3. Then put the Client ID/Secret into the production `.env` (see the table)
   and run the official Apply Release.

## The security the flow carries (code-verified + QA-proven)

- **Authorization Code + PKCE (S256)** — the verifier rides an httpOnly
  SIGNED cookie scoped to `/api/auth/google`; only its sha256 touches the DB.
- **State**: 32-byte random, single-use DB row, 5-minute TTL, consumed on
  use (replay → `invalid_state` — proven below).
- **Nonce**: compared against the id_token claim (decoy-token killer).
- **id_token verified against Google's LIVE JWKS**: RS256 signature, issuer
  (`accounts.google.com`), audience (our client id), expiry, iat skew,
  nonce.
- **`email_verified` gate** before ANY linking decision.
- **Linking guards**: a google sub on another account → refused; a verified
  email owned by another account → refused; NO blind merges.
- **Redirects**: `redirectTo` is internal-path-only (regex-gated at start,
  `startsWith('/')` at callback) — no open redirect.
- **Rate limit**: 20 starts/hour per IP.

## The QA evidence (real browser + curl, this sandbox, 2026-12-26)

| # | Test | Result |
|---|------|--------|
| A1 | Unconfigured env → the login page renders the honest notice (no dead button) | PASS |
| A2 | `/api/auth/google/start` unconfigured → redirects back `google=unconfigured` | PASS |
| B1 | Configured env (fake creds) → start produces the REAL authorization URL: `response_type=code` + `client_id` + `redirect_uri=http://127.0.0.1:3210/api/auth/google/callback` + `scope=openid email profile` + 43-char `state` + `nonce` + `code_challenge` (S256, 43 chars) + `prompt=select_account` | PASS (curl-verified; the browser confirmed the real hop to accounts.google.com — Google's "client not found" error page for the fake id is the expected stop without real credentials) |
| B2 | A fabricated `code` + the REAL state + the signed cookie → the honest `google=exchange_failed` (no internals leaked), the state row consumed | PASS (307 → `/auth/login?google=exchange_failed`) |
| B3 | Replaying the same state → `google=invalid_state` (single-use enforced) | PASS |
| C | The full DB-backed flow against the local PG18 QA database (oauth_states table, migrations) | PASS |

**The one honest gap**: the real Google round-trip (a real consent → real
id_token → real session) requires YOUR Client ID/Secret. Everything on our
side is built, wired, and proven up to that line.

## What I need from you (the only ask)

1. Create the OAuth client (Web application) with the Origins/Redirects above.
2. Put `GOOGLE_CLIENT_ID` + `GOOGLE_CLIENT_SECRET` in the production `.env`
   (or send them and I will apply them through the official release path).
3. Add the test user / publish per the steps above.
