/**
 * OFFLINE-FIRST CP-1 — the lesson PLAN on REAL data.
 *
 * The route resolves the learner's real next lessons on the migrated +
 * seeded Postgres database:
 *  - a GUEST (no account session) gets an honest empty plan;
 *  - a fresh ACCOUNT learner's plan = the frontier + the next core station
 *    (the real walk order), plus the chapter map;
 *  - at most frontier + next (never a locked/unmet-prerequisite station);
 *  - the release id rides along (the client's staleness check).
 */
import { beforeAll, afterAll, describe, expect, it } from 'vitest';
import { eq } from 'drizzle-orm';

import { GET as getPlan } from '@/app/api/offline/lessons/plan/route';
import { POST as registerRoute } from '@/app/api/auth/register/route';
import { POST as loginRoute } from '@/app/api/auth/login/route';
import { resetDbClientForTests, getDbClient } from '@/db/client';
import { resetStoresForTests } from '@/lib/poc/stores';
import { refreshContentMap } from '@/db/content-map';
import { stationProgress, users } from '../../db/schema';
import { LEARNER_COOKIE_NAME } from '@/lib/learner/server';
import { signSessionTokenSync } from '@/lib/learner/session-node';
import { SESSION_COOKIE_NAME } from '@/modules/auth/session';
import { ensureTestDatabase } from './helpers';

const USERNAME = 'of_cp1_plan_learner';
const PASSWORD = 'OfCp1Plan#2026!x';
const BASE = 'http://localhost/api';
const ORIGIN = { origin: 'http://localhost' } as Record<string, string>;
const UA = { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0) Chrome/120.0' } as Record<string, string>;

function post(url: string, body: unknown, cookie = ''): Request {
  const headers: Record<string, string> = { 'content-type': 'application/json', host: 'localhost', ...ORIGIN, ...UA };
  if (cookie) headers.cookie = cookie;
  return new Request(url, { method: 'POST', headers, body: JSON.stringify(body) });
}

function cookieOf(res: Response, name: string): string {
  return (res.headers.get('set-cookie') ?? '').match(new RegExp(`${name}=([^;]+)`))?.[1] ?? '';
}

let ACCOUNT_COOKIE = '';

beforeAll(async () => {
  await ensureTestDatabase();
  resetDbClientForTests();
  resetStoresForTests();
  await refreshContentMap();

  /* A real account (register → login) for the plan door. */
  const { db } = getDbClient();
  await db.delete(users).where(eq(users.username, USERNAME));
  await registerRoute(post(`${BASE}/auth/register`, { username: USERNAME, password: PASSWORD }));
  const login = await loginRoute(post(`${BASE}/auth/login`, { identifier: USERNAME, password: PASSWORD }));
  ACCOUNT_COOKIE = `${SESSION_COOKIE_NAME}=${cookieOf(login, SESSION_COOKIE_NAME)}`;
  expect(ACCOUNT_COOKIE.length).toBeGreaterThan(0);
});

afterAll(async () => {
  resetStoresForTests();
  resetDbClientForTests();
});

interface PlanBody {
  ok: boolean;
  data: {
    release: string;
    lessons: Array<{ href: string; role: string; stationSlug: string }>;
    mapHref: string | null;
  };
}

describe('GET /api/offline/lessons/plan', () => {
  it('a GUEST gets an honest empty plan (no lesson material for anonymous)', async () => {
    const res = await getPlan(new Request(`${BASE}/offline/lessons/plan`));
    const body = (await res.json()) as PlanBody;
    expect(res.status).toBe(200);
    expect(body.ok).toBe(true);
    expect(body.data.lessons).toEqual([]);
    expect(body.data.mapHref).toBeNull();
    expect(typeof body.data.release).toBe('string');
  });

  it("a fresh learner's plan = the frontier + the next core station + the map (real walk order)", async () => {
    const { db } = getDbClient();
    const [account] = await db.select({ id: users.id }).from(users).where(eq(users.username, USERNAME));
    await db.delete(stationProgress).where(eq(stationProgress.userId, account!.id));

    /* The account session wins over the guest cookie — the plan resolves
     * under the ACCOUNT's learner id. */
    const guest = `${LEARNER_COOKIE_NAME}=${signSessionTokenSync(account!.id)}`;
    const res = await getPlan(
      new Request(`${BASE}/offline/lessons/plan`, { headers: { cookie: `${guest}; ${ACCOUNT_COOKIE}` } }),
    );
    const body = (await res.json()) as PlanBody;
    expect(body.ok).toBe(true);
    expect(body.data.lessons.length).toBeGreaterThan(0);
    expect(body.data.lessons[0]!.role).toBe('frontier');
    expect(body.data.lessons.length).toBeLessThanOrEqual(2);
    expect(body.data.mapHref).toMatch(/^\/learn\/.+\/journey$/);
    for (const lesson of body.data.lessons) {
      expect(lesson.href).toMatch(new RegExp(`^${body.data.mapHref}/.+$`));
    }
  });

  it('at most frontier + next — the second follows the frontier in the chapter order', async () => {
    const { db } = getDbClient();
    const [account] = await db.select({ id: users.id }).from(users).where(eq(users.username, USERNAME));
    const res = await getPlan(
      new Request(`${BASE}/offline/lessons/plan`, {
        headers: { cookie: `${LEARNER_COOKIE_NAME}=${signSessionTokenSync(account!.id)}; ${ACCOUNT_COOKIE}` },
      }),
    );
    const body = (await res.json()) as PlanBody;
    expect(body.data.lessons.length).toBeLessThanOrEqual(2);
    if (body.data.lessons.length === 2) {
      expect(body.data.lessons[1]!.role).toBe('next');
    }
  });
});
