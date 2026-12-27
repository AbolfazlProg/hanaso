/**
 * HANASO — OWNER ADMIN PANEL integration suite (REAL PostgreSQL 18,
 * 2026-12-27). The mission's §۶ battery against the REAL routes + REAL
 * database — a mock is never a substitute here:
 *
 *  A. ACCESS SECURITY (backend-enforced):
 *     - master switch off → the entire panel 404s;
 *     - no session → 401 · non-owner learner → 403 (+ audited);
 *     - owner without the step-up gate → 403 gate_required;
 *     - the GATE: wrong password → 403 (+ audited failure); right
 *       password → cookie; the API answers only behind the gate;
 *     - a gate cookie minted for ANOTHER session never opens the panel;
 *     - CSRF: cross-origin mutation → 403.
 *  B. SUSPENSION (real SQL, the anti-law pinned):
 *     - suspend requires the typed word; then revokes every live session
 *       (resolveSession → null), login answers the honest 403, PROGRESS
 *       ROWS UNTOUCHED, every action on the audit ledger;
 *     - unsuspend restores login.
 *  C. STATS ACCURACY: known rows → exact counts from the dashboard read
 *     model (no estimates, no fabrication).
 *  D. ANNOUNCEMENTS: a due scheduled row is dispatched by the worker core
 *     with per-user delivery evidence.
 */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { and, eq, sql } from 'drizzle-orm';

import { POST as gateRoute, DELETE as gateLock } from '@/app/api/admin/gate/route';
import { GET as dashboardRoute } from '@/app/api/admin/dashboard/route';
import { GET as usersRoute } from '@/app/api/admin/users/route';
import { POST as userActionRoute } from '@/app/api/admin/users/[id]/route';
import { POST as loginRoute } from '@/app/api/auth/login/route';
import { POST as registerRoute } from '@/app/api/auth/register/route';

import { getDbClient, resetDbClientForTests } from '@/db/client';
import { adminAuditLog, learningEvents, stationProgress, users } from '../../db/schema';
import { resolveSession, SESSION_COOKIE_NAME } from '@/modules/auth/session';
import { dashboardCounts } from '@/modules/admin/services/dashboard';
import { createAnnouncement, dispatchDueAnnouncements, getAnnouncement } from '@/modules/admin/services/announcements';
import { ADMIN_GATE_COOKIE, gateCookieValue } from '@/modules/admin/access';
import { ensureTestDatabase } from './helpers';

const ORIGIN = { origin: 'http://localhost' } as Record<string, string>;
const UA = { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0) Chrome/120.0' } as Record<string, string>;
const ADMIN_KEY = 'integration-admin-key-2026-abcdef0123456789';
const OWNER_PASSWORD = 'Owner-Int-Panel-2026!';

let OWNER_ID = '';
let STATION_ID = '';

function post(url: string, body: unknown, cookie: string): Request {
  return new Request(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json', host: 'localhost', cookie, ...ORIGIN, ...UA },
    body: JSON.stringify(body),
  });
}

function get(url: string, cookie: string): Request {
  return new Request(url, { method: 'GET', headers: { host: 'localhost', cookie, ...UA } });
}

async function json<T>(res: Response): Promise<T> {
  return (await res.json()) as T;
}

function cookieOf(res: Response, name: string): string {
  return (res.headers.get('set-cookie') ?? '').match(new RegExp(`${name}=([^;]+)`))?.[1] ?? '';
}

async function auditCount(action: string): Promise<number> {
  const { db } = getDbClient();
  const rows = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(adminAuditLog)
    .where(eq(adminAuditLog.action, action));
  return Number(rows[0]?.count ?? 0);
}

async function ownerUsername(): Promise<string> {
  const { db } = getDbClient();
  const [row] = await db.select({ username: users.username }).from(users).where(eq(users.id, OWNER_ID)).limit(1);
  return row!.username!;
}

/** A fresh OWNER session + a valid gate cookie (the unlocked-admin state). */
async function ownerAdminCookies(): Promise<string> {
  const login = await loginRoute(
    post(
      'http://localhost/api/auth/login',
      { identifier: await ownerUsername(), password: OWNER_PASSWORD },
      'hanaso_lid=o.sig',
    ),
  );
  const session = cookieOf(login, SESSION_COOKIE_NAME);
  const unlocked = await gateRoute(
    post(
      'http://localhost/api/admin/gate',
      { method: 'password', secret: OWNER_PASSWORD },
      `hanaso_session=${session}`,
    ),
  );
  const gate = cookieOf(unlocked, ADMIN_GATE_COOKIE);
  return `hanaso_session=${session}; ${ADMIN_GATE_COOKIE}=${gate}`;
}

beforeAll(async () => {
  await ensureTestDatabase();
  process.env.HANASO_ADMIN_KEY = ADMIN_KEY;
  process.env.EMAIL_TRANSPORT = 'none';

  // the seeded station (content.lessons from runCurriculumSeed)
  const { db } = getDbClient();
  const stations = await db.execute(sql`select id from content.lessons order by created_at limit 1`);
  const rows = stations.rows as Array<{ id: string }>;
  STATION_ID = rows[0]?.id ?? '';
  expect(STATION_ID.length).toBeGreaterThan(0);

  // register the OWNER through the real route (password identity + session)
  const username = `owner_int_${Date.now().toString(36)}`;
  const res = await registerRoute(
    post('http://localhost/api/auth/register', { username, password: OWNER_PASSWORD }, 'hanaso_lid=x.sig'),
  );
  expect(res.status).toBe(201);
  const body = await json<{ ok: boolean; data: { userId: string } }>(res);
  OWNER_ID = body.data.userId;
  process.env.HANASO_OWNER_USER_IDS = OWNER_ID;
});

afterAll(async () => {
  resetDbClientForTests();
  delete process.env.HANASO_ADMIN_KEY;
  delete process.env.HANASO_OWNER_USER_IDS;
});

describe('owner-admin — access security (REAL routes + REAL sessions)', () => {
  it('the whole panel 404s while the master switch is off', async () => {
    delete process.env.HANASO_ADMIN_KEY;
    const res = await dashboardRoute(get('http://localhost/api/admin/dashboard', ''));
    expect(res.status).toBe(404);
    process.env.HANASO_ADMIN_KEY = ADMIN_KEY;
  });

  it('no session → 401; a NON-OWNER learner session → 403 (+ audited)', async () => {
    const noSession = await dashboardRoute(get('http://localhost/api/admin/dashboard', ''));
    expect(noSession.status).toBe(401);

    const victimName = `learner_${Date.now().toString(36)}`;
    const reg = await registerRoute(
      post(
        'http://localhost/api/auth/register',
        { username: victimName, password: 'Learner-Pass-2026!' },
        'hanaso_lid=v.sig',
      ),
    );
    expect(reg.status).toBe(201);

    const login = await loginRoute(
      post(
        'http://localhost/api/auth/login',
        { identifier: victimName, password: 'Learner-Pass-2026!' },
        'hanaso_lid=v.sig',
      ),
    );
    const learnerSession = cookieOf(login, SESSION_COOKIE_NAME);
    expect(learnerSession.length).toBeGreaterThan(0);

    const denied = await dashboardRoute(
      get('http://localhost/api/admin/dashboard', `hanaso_session=${learnerSession}`),
    );
    expect(denied.status).toBe(403);
    expect(await auditCount('gate.denied')).toBeGreaterThanOrEqual(1);
  });

  it('owner WITHOUT the gate → 403; wrong gate password → 403 (+audited); right → API answers', async () => {
    const cookies = await ownerAdminCookies();
    const sessionOnly = cookies.split(';')[0]!;

    const gated = await dashboardRoute(get('http://localhost/api/admin/dashboard', sessionOnly));
    expect(gated.status).toBe(403);
    const gatedBody = await json<{ error: { code: string } }>(gated);
    expect(gatedBody.error.code).toBe('admin/gate_required');

    const wrong = await gateRoute(
      post('http://localhost/api/admin/gate', { method: 'password', secret: 'wrong-password' }, sessionOnly),
    );
    expect(wrong.status).toBe(403);
    expect(await auditCount('gate.unlock_failed')).toBeGreaterThanOrEqual(1);

    const ok = await dashboardRoute(get('http://localhost/api/admin/dashboard', cookies));
    expect(ok.status).toBe(200);
    expect(await auditCount('gate.unlock')).toBeGreaterThanOrEqual(1);

    // the gate answers the users list too (the full chain works)
    const list = await usersRoute(get('http://localhost/api/admin/users?limit=5', cookies));
    expect(list.status).toBe(200);
    const listBody = await json<{ ok: boolean; data: { total: number } }>(list);
    expect(listBody.ok).toBe(true);
    expect(listBody.data.total).toBeGreaterThanOrEqual(1);

    // lock
    const lock = await gateLock(
      new Request('http://localhost/api/admin/gate', {
        method: 'DELETE',
        headers: { host: 'localhost', origin: 'http://localhost', cookie: sessionOnly },
      }),
    );
    expect(lock.status).toBe(200);
    expect(await auditCount('gate.lock')).toBeGreaterThanOrEqual(1);
  });

  it('a gate cookie minted for ANOTHER session never opens the panel', async () => {
    const cookies = await ownerAdminCookies();
    const sessionToken = cookies.match(new RegExp(`hanaso_session=([^;]+)`))?.[1] ?? '';
    const forged = gateCookieValue(ADMIN_KEY, 'sess-someone-else', OWNER_ID, Date.now());
    const res = await dashboardRoute(
      get('http://localhost/api/admin/dashboard', `hanaso_session=${sessionToken}; ${ADMIN_GATE_COOKIE}=${forged}`),
    );
    expect(res.status).toBe(403);
  });

  it('cross-origin mutation → 403 CSRF even with session+gate', async () => {
    const cookies = await ownerAdminCookies();
    const res = await userActionRoute(
      new Request(`http://localhost/api/admin/users/${OWNER_ID}`, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          host: 'localhost',
          origin: 'https://evil.example',
          cookie: cookies,
        },
        body: JSON.stringify({ action: 'unsuspend' }),
      }),
      { params: Promise.resolve({ id: OWNER_ID }) },
    );
    expect(res.status).toBe(403);
  });
});

describe('owner-admin — suspension (REAL SQL, the anti-law)', () => {
  it('suspend → sessions die + login blocked + PROGRESS INTACT + audited; unsuspend restores', async () => {
    const victimName = `victim_${Date.now().toString(36)}`;
    const reg = await registerRoute(
      post(
        'http://localhost/api/auth/register',
        { username: victimName, password: 'Victim-Pass-2026!' },
        'hanaso_lid=t.sig',
      ),
    );
    const victimId = (await json<{ data: { userId: string } }>(reg)).data.userId;

    // real progress rows for the victim (the anti-law subject)
    const { db } = getDbClient();
    await db.insert(stationProgress).values({ userId: victimId, stationId: STATION_ID, status: 'in_progress' });

    const victimLogin = await loginRoute(
      post(
        'http://localhost/api/auth/login',
        { identifier: victimName, password: 'Victim-Pass-2026!' },
        'hanaso_lid=t.sig',
      ),
    );
    const victimSession = cookieOf(victimLogin, SESSION_COOKIE_NAME);
    expect(victimSession.length).toBeGreaterThan(0);

    const adminCookie = await ownerAdminCookies();

    // suspend WITHOUT the typed word → 403 confirm_required (nothing happened)
    const before = await auditCount('user.suspend');
    const noWord = await userActionRoute(
      post(
        `http://localhost/api/admin/users/${victimId}`,
        { action: 'suspend', reason: 'تخلف از قوانین' },
        adminCookie,
      ),
      { params: Promise.resolve({ id: victimId }) },
    );
    expect(noWord.status).toBe(403);
    expect(await auditCount('user.suspend')).toBe(before);

    // suspend WITH the word → 200 + audit
    const suspendRes = await userActionRoute(
      new Request(`http://localhost/api/admin/users/${victimId}`, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          host: 'localhost',
          origin: 'http://localhost',
          cookie: adminCookie,
          'x-admin-confirm': encodeURIComponent('تعلیق'),
        },
        body: JSON.stringify({ action: 'suspend', reason: 'تخلف از قوانین جامعه' }),
      }),
      { params: Promise.resolve({ id: victimId }) },
    );
    expect(suspendRes.status).toBe(200);
    expect(await auditCount('user.suspend')).toBe(before + 1);

    // the victim's live session dies IMMEDIATELY
    expect(await resolveSession(victimSession)).toBeNull();

    // re-login → honest 403
    const relogin = await loginRoute(
      post(
        'http://localhost/api/auth/login',
        { identifier: victimName, password: 'Victim-Pass-2026!' },
        'hanaso_lid=t.sig',
      ),
    );
    expect(relogin.status).toBe(403);
    const reloginBody = await json<{ error: { code: string } }>(relogin);
    expect(reloginBody.error.code).toBe('auth/account_suspended');

    // THE ANTI-LAW: the progress row is untouched
    const progress = await db
      .select({ status: stationProgress.status })
      .from(stationProgress)
      .where(and(eq(stationProgress.userId, victimId), eq(stationProgress.stationId, STATION_ID)));
    expect(progress.length).toBe(1);
    expect(progress[0]!.status).toBe('in_progress');

    // unsuspend → login works again, progress still intact
    const unsuspendRes = await userActionRoute(
      new Request(`http://localhost/api/admin/users/${victimId}`, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          host: 'localhost',
          origin: 'http://localhost',
          cookie: adminCookie,
          'x-admin-confirm': encodeURIComponent('رفع تعلیق'),
        },
        body: JSON.stringify({ action: 'unsuspend' }),
      }),
      { params: Promise.resolve({ id: victimId }) },
    );
    expect(unsuspendRes.status).toBe(200);

    const restored = await loginRoute(
      post(
        'http://localhost/api/auth/login',
        { identifier: victimName, password: 'Victim-Pass-2026!' },
        'hanaso_lid=t.sig',
      ),
    );
    expect(restored.status).toBe(200);
    expect(await resolveSession(cookieOf(restored, SESSION_COOKIE_NAME))).not.toBeNull();

    const after = await db
      .select({ status: stationProgress.status })
      .from(stationProgress)
      .where(and(eq(stationProgress.userId, victimId), eq(stationProgress.stationId, STATION_ID)));
    expect(after[0]!.status).toBe('in_progress');
  });
});

describe('owner-admin — stats accuracy (known rows → exact counts)', () => {
  it('dashboardCounts returns the exact SQL truth for the known additions', async () => {
    const { db } = getDbClient();
    const totalBefore = (await db.select({ c: sql<number>`count(*)::int` }).from(users))[0]!.c;
    const eventsBefore = (await db.select({ c: sql<number>`count(*)::int` }).from(learningEvents))[0]!.c;

    const [u1] = await db
      .insert(users)
      .values({ username: `stat_a_${Date.now().toString(36)}` })
      .returning({ id: users.id });
    const [u2] = await db
      .insert(users)
      .values({ username: `stat_b_${Date.now().toString(36)}` })
      .returning({ id: users.id });
    await db.insert(learningEvents).values([
      { userId: u1!.id, name: 'station.enter', source: 'client' },
      { userId: u1!.id, name: 'card.review', source: 'client' },
      { userId: u2!.id, name: 'lesson.start', source: 'client' },
    ]);

    const counts = await dashboardCounts();
    expect(counts.users.total).toBe(totalBefore + 2);
    expect(counts.users.new7d).toBeGreaterThanOrEqual(2);
    expect(counts.active.today).toBeGreaterThanOrEqual(2);
    expect(counts.events.total).toBe(eventsBefore + 3);
    // the signup/returning split must cover EVERY active (no gaps)
    expect(counts.returning.ofWhichNew + counts.returning.ofWhichReturning).toBe(counts.returning.active7d);
  });
});

describe('owner-admin — announcements (worker dispatch core)', () => {
  it('a due scheduled announcement is dispatched with per-user delivery evidence', async () => {
    const id = await createAnnouncement({
      actorUserId: OWNER_ID,
      title: 'تست ارسال زمان‌بندی‌شده',
      body: 'این اطلاعیه باید هم‌اکنون ارسال شود.',
      audience: 'all',
      audienceUserIds: null,
      scheduledAt: new Date(Date.now() + 60_000),
    });
    const { db } = getDbClient();
    await db.execute(sql`update app.announcements set scheduled_at = now() - interval '5 minutes' where id = ${id}`);

    const outcomes = await dispatchDueAnnouncements();
    expect(outcomes.some((o) => o.id === id && o.outcome === 'ok')).toBe(true);

    const row = await getAnnouncement(id);
    expect(row?.status).toBe('sent');
    expect(row?.sentCount).toBeGreaterThanOrEqual(1);
    expect(row?.deliveredCount).toBe(0); // no push subscriptions → the honest zero

    const deliveries = await db.execute(
      sql`select count(*)::int as c from app.announcement_deliveries where announcement_id = ${id}`,
    );
    expect(Number((deliveries.rows as Array<{ c: number }>)[0]!.c)).toBeGreaterThanOrEqual(1);
  });
});
