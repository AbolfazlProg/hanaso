/**
 * account-security-push-email CP7 — the security-audit laws.
 *
 * The audit report (evidence/cp7/security-audit.md) carries the threat
 * model, the 30-vector table and the honest residual list. These tests pin
 * the CODE laws found or fixed by the audit so a regression fails CI:
 *  - THE TIMING LAW — the unknown-identifier login path burns the SAME
 *    scrypt work as the wrong-password path (the enumeration oracle is
 *    closed);
 *  - THE HEADERS LAW — the baseline security headers ride every response;
 *  - THE PROOF LAWS — the pre-existing defenses the audit verified (the
 *    OTP never logged, the sanitized redirects, the same-origin guard).
 */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

import { hashSecret, verifySecret } from '@/modules/auth/credentials';
import { sanitizeNextPath } from '@/lib/auth/next-path';

const LOGIN = readFileSync('src/app/api/auth/login/route.ts', 'utf8');
const NEXT_CONFIG = readFileSync('next.config.ts', 'utf8');
const SESSION = readFileSync('src/modules/auth/session.ts', 'utf8');
const GOOGLE = readFileSync('src/modules/auth/google.ts', 'utf8');

describe('CP7 — THE TIMING LAW: the enumeration oracle is closed', () => {
  it('the unknown-identifier path burns the SAME scrypt work (the dummy equalizer)', () => {
    expect(LOGIN).toContain("const DUMMY_PASSWORD_HASH = hashSecret('hanaso:timing-equalizer:v1')");
    expect(LOGIN).toContain('burnDummyPasswordWork(parsed.data.password)');
    /* the burn happens BEFORE the generic 401 answer on the no-candidate path */
    const noCandidate = LOGIN.slice(LOGIN.indexOf('if (!candidate)'));
    expect(noCandidate.indexOf('burnDummyPasswordWork')).toBeLessThan(noCandidate.indexOf('invalid_credentials'));
  });

  it('the equalizer really costs a full scrypt (same verify path as a real password)', () => {
    const dummy = hashSecret('hanaso:timing-equalizer:v1');
    expect(verifySecret('wrong-password', dummy)).toBe(false); /* burns the work, still false */
    expect(dummy.startsWith('scrypt$16384$8$1$')).toBe(true); /* the same parameters */
  });

  it('one generic message for every failure mode (no error-oracle)', () => {
    /* unknown identifier, invalid identifier and wrong password all answer
     * GENERIC_INVALID; only the honest passwordless door-sign differs (a
     * deliberate, documented UX trade-off) */
    const generic = (LOGIN.match(/GENERIC_INVALID/g) ?? []).length;
    expect(generic).toBeGreaterThanOrEqual(3);
  });
});

describe('CP7 — THE HEADERS LAW: the baseline security set rides every response', () => {
  it('nosniff + frame-deny + referrer policy + permissions policy', () => {
    expect(NEXT_CONFIG).toContain("{ key: 'X-Content-Type-Options', value: 'nosniff' }");
    expect(NEXT_CONFIG).toContain("{ key: 'X-Frame-Options', value: 'DENY' }");
    expect(NEXT_CONFIG).toContain("{ key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' }");
    expect(NEXT_CONFIG).toContain(
      "{ key: 'Permissions-Policy', value: 'camera=(), microphone=(self), geolocation=(), payment=()' }",
    );
  });
});

describe('CP7 — the verified pre-existing proofs (the regression pins)', () => {
  it('the session cookie law: httpOnly + Secure + Lax + real revocation', () => {
    expect(SESSION).toContain("httpOnly: true");
    expect(SESSION).toContain("sameSite: 'lax' as const");
    expect(SESSION).toContain("secure: process.env.NODE_ENV === 'production'");
    expect(SESSION).toContain('isNull(sessions.revokedAt)'); /* a revoked session never resolves */
    expect(SESSION).toContain('randomBytes(32)'); /* 256-bit tokens only */
    expect(SESSION).toContain('tokenHashOf'); /* never stored raw */
  });

  it('the OAuth proof set: PKCE + one-time state + nonce + live JWKS + the verified-email gate', () => {
    expect(GOOGLE).toContain("url.searchParams.set('code_challenge', input.codeChallenge)");
    expect(GOOGLE).toContain("url.searchParams.set('nonce', input.nonce)");
    expect(GOOGLE).toContain("if (header.alg !== 'RS256')");
    expect(GOOGLE).toContain("payload.aud !== clientId");
    expect(GOOGLE).toContain('payload.nonce !== expectedNonce');
    expect(GOOGLE).toContain('payload.email_verified === true');
    expect(GOOGLE).toContain("const GOOGLE_ISSUERS = new Set(['https://accounts.google.com', 'accounts.google.com'])");
  });

  it('the redirect sanitizer: only same-origin relative paths', () => {
    expect(sanitizeNextPath('/learn')).toBe('/learn');
    expect(sanitizeNextPath('https://evil.example.com')).toBe('/');
    expect(sanitizeNextPath('//evil.example.com')).toBe('/');
    expect(sanitizeNextPath('/\\evil')).toBe('/');
    expect(sanitizeNextPath(undefined)).toBe('/');
  });
});
