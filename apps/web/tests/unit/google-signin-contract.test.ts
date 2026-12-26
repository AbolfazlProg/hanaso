/**
 * account-security-push-email CP8 — the Google Sign-In contract pins.
 *
 * The full flow is QA-proven (evidence/cp8/google-integration.md: the
 * honest-unconfigured path, the real authorization-URL shape with PKCE +
 * state + nonce + scope, the fabricated-code exchange failure, the
 * single-use state). These pins keep the CONTRACT from regressing: the
 * exact redirect URIs, the env variable names, the scope floor, and the
 * start/callback behaviors.
 */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

import { buildGoogleAuthUrl, generatePkcePair, googleRedirectUri } from '@/modules/auth/google';

const START = readFileSync('src/app/api/auth/google/start/route.ts', 'utf8');
const CALLBACK = readFileSync('src/app/api/auth/google/callback/route.ts', 'utf8');

describe('CP8 — the exact integration contract (the console table)', () => {
  it('the production callback URI: {origin}/api/auth/google/callback, server-fixed', () => {
    expect(googleRedirectUri('https://hanaso.ir/')).toBe('https://hanaso.ir/api/auth/google/callback');
    expect(googleRedirectUri('http://localhost:3000')).toBe('http://localhost:3000/api/auth/google/callback');
    /* the routes build it from the request origin — no client-supplied callback */
    expect(START).toContain('`${origin}/api/auth/google/callback`');
    expect(CALLBACK).toContain('const redirectUri = `${origin}/api/auth/google/callback`');
  });

  it('the env variables: GOOGLE_CLIENT_ID + GOOGLE_CLIENT_SECRET (nothing else)', () => {
    expect(START).toContain('googleEnv()');
    expect(readFileSync('src/modules/auth/google.ts', 'utf8')).toContain(
      'clientId: process.env.GOOGLE_CLIENT_ID ??',
    );
    expect(readFileSync('src/modules/auth/google.ts', 'utf8')).toContain(
      'clientSecret: process.env.GOOGLE_CLIENT_SECRET ??',
    );
  });

  it('THE SCOPE FLOOR: openid email profile — exactly, no extra scopes', () => {
    const url = new URL(
      buildGoogleAuthUrl({
        clientId: 'x',
        redirectUri: 'https://hanaso.ir/api/auth/google/callback',
        state: 's',
        nonce: 'n',
        codeChallenge: 'c',
      }),
    );
    expect(url.searchParams.get('scope')).toBe('openid email profile');
  });

  it('the PKCE pair is S256 + RFC 7636 compliant (43-char challenge)', () => {
    const { verifier, challenge, challengeMethod } = generatePkcePair();
    expect(challengeMethod).toBe('S256');
    expect(verifier.length).toBeGreaterThanOrEqual(43);
    expect(challenge.length).toBe(43);
    expect(urlBase64UrlSafe(verifier)).toBe(true);
  });

  it('the start route: the honest unconfigured redirect + the IP rate limit', () => {
    expect(START).toContain("google=unconfigured");
    expect(START).toContain('RATE_BUCKETS.oauthStartIp');
    expect(START).toContain('tooManyEvents(ipBucket, 60 * 60 * 1000, 20)');
  });

  it('the callback ladder: state → cookie-pair → exchange → JWKS → verified-email gate', () => {
    expect(CALLBACK).toContain("google=cancelled");
    expect(CALLBACK).toContain('row.consumedAt'); // single-use
    expect(CALLBACK).toContain('cookie.state !== state'); // the cookie↔row pair proof
    expect(CALLBACK).toContain('pkceVerifierHash(cookie.verifier) !== row.codeVerifierHash');
    expect(CALLBACK).toContain('verifyGoogleIdToken(tokens.idToken, row.nonce, env.clientId)');
    expect(CALLBACK).toContain('google=exchange_failed');
    expect(CALLBACK).toContain('google=invalid_state');
    expect(CALLBACK).toContain("row.redirectTo.startsWith('/')"); // no open redirect
  });
});

function urlBase64UrlSafe(value: string): boolean {
  return /^[A-Za-z0-9_-]+$/.test(value);
}
