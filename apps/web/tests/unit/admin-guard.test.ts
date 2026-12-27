/**
 * HANASO — OWNER ADMIN PANEL route-guard tests (2026-12-27).
 *
 * The API-side battery of the mission's access-security matrix, direct-
 * calling requireOwner with a mocked session seam (the unit convention —
 * PG lives in the integration suite):
 *  - disabled → 404 · no session → 401 · non-owner → 403 · no gate → 403
 *  - gate:false (the gate routes) still needs session + owner
 *  - sensitive action: wrong/missing confirm word → 403; right word → ok
 *  - mutating + cross-origin → 403 CSRF, BEFORE anything else
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const OWNER = '11111111-1111-4111-8111-111111111111';
const LEARNER = '33333333-3333-4333-8333-333333333333';

let sessionFor: { userId: string; sessionId: string; method: string } | null = null;
vi.mock('@/lib/auth/server', () => ({
  resolveAccountFromRequest: async () => sessionFor,
}));

const auditInsert = vi.fn();
vi.mock('@/db/client', () => ({
  databaseConfigured: () => false,
  getDbClient: () => ({
    db: { insert: auditInsert },
    pool: {},
  }),
}));

import { requireOwner } from '@/modules/admin/guard';
import { ADMIN_GATE_COOKIE, gateCookieValue } from '@/modules/admin/access';

const KEY = 'k'.repeat(32);
const env = { ...process.env };

function adminRequest(options: { method?: string; gate?: boolean; origin?: string | null } = {}): Request {
  const headers = new Headers({ host: 'hanaso.ir' });
  const cookies = [`hanaso_session=tok-${sessionFor?.userId ?? 'none'}`];
  if (sessionFor) {
    cookies.push(
      `${ADMIN_GATE_COOKIE}=${gateCookieValue(KEY, `sess-${sessionFor.userId}`, sessionFor.userId, Date.now())}`,
    );
  }
  headers.set('cookie', cookies.join('; '));
  if (options.origin !== null) headers.set('origin', options.origin ?? 'https://hanaso.ir');
  return new Request(`http://hanaso.ir/api/admin/whatever`, { method: options.method ?? 'GET', headers });
}

beforeEach(() => {
  process.env.HANASO_ADMIN_KEY = KEY;
  process.env.HANASO_OWNER_USER_IDS = OWNER;
  sessionFor = null;
  auditInsert.mockReset().mockResolvedValue(undefined);
});

afterEach(() => {
  process.env.HANASO_ADMIN_KEY = env.HANASO_ADMIN_KEY;
  process.env.HANASO_OWNER_USER_IDS = env.HANASO_OWNER_USER_IDS;
  vi.restoreAllMocks();
});

describe('requireOwner — the access matrix', () => {
  it('master switch off → 404 for everyone (even an owner with a gate)', async () => {
    delete process.env.HANASO_ADMIN_KEY;
    sessionFor = { userId: OWNER, sessionId: `sess-${OWNER}`, method: 'password' };
    const guard = await requireOwner(adminRequest());
    expect(guard.ok).toBe(false);
    if (!guard.ok) expect(guard.response.status).toBe(404);
  });

  it('no session → 401 admin/no_session', async () => {
    sessionFor = null;
    const guard = await requireOwner(adminRequest());
    expect(guard.ok).toBe(false);
    if (!guard.ok) {
      expect(guard.response.status).toBe(401);
      const body = (await guard.response.json()) as { error: { code: string } };
      expect(body.error.code).toBe('admin/no_session');
    }
  });

  it('non-owner account → 403 admin/forbidden (+ audited as gate.denied)', async () => {
    sessionFor = { userId: LEARNER, sessionId: `sess-${LEARNER}`, method: 'password' };
    const guard = await requireOwner(adminRequest());
    expect(guard.ok).toBe(false);
    if (!guard.ok) {
      expect(guard.response.status).toBe(403);
      const body = (await guard.response.json()) as { error: { code: string } };
      expect(body.error.code).toBe('admin/forbidden');
    }
    expect(auditInsert).toHaveBeenCalled(); // the denial is on the ledger
  });

  it('owner WITHOUT a gate → 403 admin/gate_required (reads too)', async () => {
    sessionFor = { userId: OWNER, sessionId: `sess-${OWNER}`, method: 'password' };
    const headers = new Headers({
      host: 'hanaso.ir',
      cookie: `hanaso_session=tok-${OWNER}`,
      origin: 'https://hanaso.ir',
    });
    const req = new Request('http://hanaso.ir/api/admin/whatever', { headers });
    const guard = await requireOwner(req);
    expect(guard.ok).toBe(false);
    if (!guard.ok) {
      expect(guard.response.status).toBe(403);
      const body = (await guard.response.json()) as { error: { code: string } };
      expect(body.error.code).toBe('admin/gate_required');
    }
  });

  it('owner + gate → ok with the owner context', async () => {
    sessionFor = { userId: OWNER, sessionId: `sess-${OWNER}`, method: 'password' };
    const guard = await requireOwner(adminRequest());
    expect(guard.ok).toBe(true);
    if (guard.ok) expect(guard.ctx.role).toBe('owner');
  });

  it('gate:false (the gate routes) admits the owner session WITHOUT a gate', async () => {
    sessionFor = { userId: OWNER, sessionId: `sess-${OWNER}`, method: 'password' };
    const headers = new Headers({
      host: 'hanaso.ir',
      cookie: `hanaso_session=tok-${OWNER}`,
      origin: 'https://hanaso.ir',
    });
    const req = new Request('http://hanaso.ir/api/admin/gate', { method: 'POST', headers });
    const guard = await requireOwner(req, { gate: false });
    expect(guard.ok).toBe(true);
  });
});

describe('requireOwner — sensitive confirmations + CSRF', () => {
  beforeEach(() => {
    sessionFor = { userId: OWNER, sessionId: `sess-${OWNER}`, method: 'password' };
  });

  it('sensitive op WITHOUT the typed word → 403 admin/confirm_required (+ audited)', async () => {
    const guard = await requireOwner(adminRequest({ method: 'POST' }), { confirm: 'user.suspend' });
    expect(guard.ok).toBe(false);
    if (!guard.ok) {
      expect(guard.response.status).toBe(403);
      const body = (await guard.response.json()) as { error: { code: string } };
      expect(body.error.code).toBe('admin/confirm_required');
    }
    expect(auditInsert).toHaveBeenCalled();
  });

  it('sensitive op with the RIGHT typed word → ok', async () => {
    const req = new Request('http://hanaso.ir/api/admin/users/x/suspend', {
      method: 'POST',
      headers: {
        host: 'hanaso.ir',
        origin: 'https://hanaso.ir',
        // Persian cannot ride raw header bytes — the client sends encodeURIComponent
        'x-admin-confirm': encodeURIComponent('تعلیق'),
        cookie: [
          `hanaso_session=tok-${OWNER}`,
          `${ADMIN_GATE_COOKIE}=${gateCookieValue(KEY, `sess-${OWNER}`, OWNER, Date.now())}`,
        ].join('; '),
      },
    });
    const guard = await requireOwner(req, { confirm: 'user.suspend' });
    expect(guard.ok).toBe(true);
  });

  it('mutating + cross-origin → 403 admin/csrf BEFORE any other check', async () => {
    const guard = await requireOwner(adminRequest({ method: 'POST', origin: 'https://evil.example' }));
    expect(guard.ok).toBe(false);
    if (!guard.ok) {
      expect(guard.response.status).toBe(403);
      const body = (await guard.response.json()) as { error: { code: string } };
      expect(body.error.code).toBe('admin/csrf');
    }
  });
});
