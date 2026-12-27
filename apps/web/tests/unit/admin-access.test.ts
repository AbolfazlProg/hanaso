/**
 * HANASO — OWNER ADMIN PANEL access-core unit tests (2026-12-27).
 *
 * The mission's security battery (§۶: «تست امنیت دسترسی»), pure parts:
 *  - master switch: unset/short HANASO_ADMIN_KEY ⇒ the panel 404s;
 *  - owner allowlist: exact uuids only, malformed entries never match;
 *  - the gate cookie: HMAC binding to (session, user), TTL, tamper,
 *    cross-session replay, clock-skew floor;
 *  - typed confirmation words: exact trimmed match only;
 *  - the full resolver matrix with a mocked session seam.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const OWNER_A = '11111111-1111-4111-8111-111111111111';
const OWNER_B = '22222222-2222-4222-8222-222222222222';
const LEARNER = '33333333-3333-4333-8333-333333333333';

/** The mocked account-session seam — each test sets its return. */
let sessionFor: { userId: string; sessionId: string; method: string } | null = null;
vi.mock('@/lib/auth/server', () => ({
  resolveAccountFromRequest: async () => sessionFor,
}));

import {
  ADMIN_GATE_COOKIE,
  ADMIN_GATE_SENSITIVE_MAX_AGE_MS,
  ADMIN_GATE_TTL_MS,
  adminPanelEnabled,
  adminRoleFor,
  confirmWordOk,
  confirmationWordFor,
  gateCookieValue,
  ownerUserIds,
  resolveAdminAccess,
  verifyGateCookie,
} from '@/modules/admin/access';

const KEY = 'k'.repeat(32); // ≥16 chars
const env = { ...process.env };

beforeEach(() => {
  process.env.HANASO_ADMIN_KEY = KEY;
  process.env.HANASO_OWNER_USER_IDS = `${OWNER_A}, ${OWNER_B}`;
  sessionFor = null;
});

afterEach(() => {
  process.env.HANASO_ADMIN_KEY = env.HANASO_ADMIN_KEY;
  process.env.HANASO_OWNER_USER_IDS = env.HANASO_OWNER_USER_IDS;
  vi.restoreAllMocks();
});

describe('master switch (HANASO_ADMIN_KEY)', () => {
  it('is OFF when unset, and ON when a real key (≥16 chars) is set', () => {
    delete process.env.HANASO_ADMIN_KEY;
    expect(adminPanelEnabled()).toBe(false);
    process.env.HANASO_ADMIN_KEY = 'short';
    expect(adminPanelEnabled()).toBe(false);
    process.env.HANASO_ADMIN_KEY = KEY;
    expect(adminPanelEnabled()).toBe(true);
  });

  it('resolveAdminAccess answers disabled BEFORE touching the session', async () => {
    delete process.env.HANASO_ADMIN_KEY;
    const access = await resolveAdminAccess(new Request('http://x/api/admin/x'));
    expect(access).toEqual({ ok: false, reason: 'disabled' });
  });
});

describe('owner allowlist (HANASO_OWNER_USER_IDS)', () => {
  it('parses exact uuids; whitespace/garbage entries never match', () => {
    expect(ownerUserIds()).toEqual([OWNER_A, OWNER_B]);
    process.env.HANASO_OWNER_USER_IDS = ` ${OWNER_A} ,, not-a-uuid, ${LEARNER.slice(0, 8)} `;
    expect(ownerUserIds()).toEqual([OWNER_A]);
    expect(adminRoleFor(LEARNER)).toBeNull();
    expect(adminRoleFor(OWNER_A)).toBe('owner');
  });

  it('empty/absent list ⇒ nobody is admin', () => {
    process.env.HANASO_OWNER_USER_IDS = '';
    expect(ownerUserIds()).toEqual([]);
    expect(adminRoleFor(OWNER_A)).toBeNull();
  });
});

describe('the gate cookie', () => {
  const sessionId = 'sess-1';
  const issuedAt = Date.now();

  it('verifies the exact (session, user, time) binding', () => {
    const value = gateCookieValue(KEY, sessionId, OWNER_A, issuedAt);
    expect(verifyGateCookie(value, KEY, sessionId, OWNER_A, issuedAt + 1000)).toEqual({
      ok: true,
      issuedAtMs: issuedAt,
    });
  });

  it('REJECTS replay under a different session (the binding is the point)', () => {
    const value = gateCookieValue(KEY, sessionId, OWNER_A, issuedAt);
    expect(verifyGateCookie(value, KEY, 'sess-2', OWNER_A, issuedAt + 1000).ok).toBe(false);
  });

  it('REJECTS a different user and a different key', () => {
    const value = gateCookieValue(KEY, sessionId, OWNER_A, issuedAt);
    expect(verifyGateCookie(value, KEY, sessionId, OWNER_B, issuedAt + 1000).ok).toBe(false);
    expect(verifyGateCookie(value, 'k2'.repeat(16), sessionId, OWNER_A, issuedAt + 1000).ok).toBe(false);
  });

  it('expires after the TTL and refuses future-issued (clock skew) values', () => {
    const value = gateCookieValue(KEY, sessionId, OWNER_A, issuedAt);
    const pastTtl = issuedAt + ADMIN_GATE_TTL_MS + 1;
    expect(verifyGateCookie(value, KEY, sessionId, OWNER_A, pastTtl).ok).toBe(false);
    const future = issuedAt + 61_000; // issued 61s in the future → reject
    const futureValue = gateCookieValue(KEY, sessionId, OWNER_A, future);
    expect(verifyGateCookie(futureValue, KEY, sessionId, OWNER_A, issuedAt).ok).toBe(false);
  });

  it('garbage/null never verifies', () => {
    expect(verifyGateCookie(null, KEY, sessionId, OWNER_A).ok).toBe(false);
    expect(verifyGateCookie('', KEY, sessionId, OWNER_A).ok).toBe(false);
    expect(verifyGateCookie('abc', KEY, sessionId, OWNER_A).ok).toBe(false);
    expect(verifyGateCookie('x.1234', KEY, sessionId, OWNER_A).ok).toBe(false);
  });
});

describe('typed confirmation words (sensitive ops)', () => {
  it('each sensitive action has a Persian word; exact trimmed match only', () => {
    expect(confirmationWordFor('user.suspend')).toBe('تعلیق');
    expect(confirmWordOk('user.suspend', 'تعلیق')).toBe(true);
    expect(confirmWordOk('user.suspend', ' تعلیق ')).toBe(true); // trimmed
    expect(confirmWordOk('user.suspend', 'تعلیق.')).toBe(false);
    expect(confirmWordOk('user.suspend', 'suspend')).toBe(false);
    expect(confirmWordOk('user.suspend', undefined)).toBe(false);
    expect(confirmWordOk('user.suspend', 42)).toBe(false);
  });
});

describe('resolveAdminAccess — the full backend chain', () => {
  function requestFor(user: typeof sessionFor): Request {
    const headers = new Headers();
    const cookies = [`hanaso_session=tok-${user?.userId ?? 'none'}`];
    if (user) {
      cookies.push(
        `${ADMIN_GATE_COOKIE}=${gateCookieValue(KEY, `sess-${user.userId}`, user.userId, Date.now())}`,
      );
    }
    headers.set('cookie', cookies.join('; '));
    return new Request('http://hanaso.ir/api/admin/whatever', { headers });
  }

  it('401-chain: no session → no_session', async () => {
    sessionFor = null;
    const access = await resolveAdminAccess(requestFor(null));
    expect(access).toEqual({ ok: false, reason: 'no_session' });
  });

  it('403-chain: a non-owner account → not_admin', async () => {
    sessionFor = { userId: LEARNER, sessionId: `sess-${LEARNER}`, method: 'password' };
    const access = await resolveAdminAccess(requestFor(sessionFor));
    expect(access).toEqual({ ok: false, reason: 'not_admin' });
  });

  it('403-chain: owner WITHOUT a gate cookie → gate_required', async () => {
    sessionFor = { userId: OWNER_A, sessionId: `sess-${OWNER_A}`, method: 'password' };
    const headers = new Headers({ cookie: `hanaso_session=tok-${OWNER_A}` });
    const req = new Request('http://hanaso.ir/api/admin/whatever', { headers });
    const access = await resolveAdminAccess(req);
    expect(access).toEqual({ ok: false, reason: 'gate_required' });
  });

  it('OK-chain: owner + valid gate → the context (role owner)', async () => {
    sessionFor = { userId: OWNER_A, sessionId: `sess-${OWNER_A}`, method: 'password' };
    const access = await resolveAdminAccess(requestFor(sessionFor));
    expect(access.ok).toBe(true);
    if (access.ok) {
      expect(access.ctx.userId).toBe(OWNER_A);
      expect(access.ctx.role).toBe('owner');
      expect(access.ctx.sessionId).toBe(`sess-${OWNER_A}`);
    }
  });

  it('sensitive ops require a FRESH gate (≤30 min)', async () => {
    sessionFor = { userId: OWNER_A, sessionId: `sess-${OWNER_A}`, method: 'password' };
    const issuedAt = Date.now() - (ADMIN_GATE_SENSITIVE_MAX_AGE_MS + 5_000);
    const headers = new Headers({
      cookie: [
        `hanaso_session=tok-${OWNER_A}`,
        `${ADMIN_GATE_COOKIE}=${gateCookieValue(KEY, `sess-${OWNER_A}`, OWNER_A, issuedAt)}`,
      ].join('; '),
    });
    const req = new Request('http://hanaso.ir/api/admin/users/x/suspend', { method: 'POST', headers });
    const stale = await resolveAdminAccess(req, { sensitive: true });
    expect(stale).toEqual({ ok: false, reason: 'gate_stale' });
    const fine = await resolveAdminAccess(req, { sensitive: false });
    expect(fine.ok).toBe(true); // reads stay possible until the 2h TTL
  });
});
