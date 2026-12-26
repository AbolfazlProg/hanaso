/**
 * account-security-push-email CP2 — the notification-abuse laws.
 *
 * The owner's scenario: a user (or a robot) hammering «ارسال اعلان
 * آزمایشی» must be stopped by the SERVER, not by a disabled button. Under
 * test (with web-push mocked):
 *  - THE CIRCUIT BREAKER — ≥3 non-prunable failures to one push-service
 *    host trip a 60s cooldown; sends to that host are SKIPPED for the rest
 *    of the run AND by the next run; 404/410 prunes NEVER trip it;
 *  - BOUNDED CONCURRENCY — a burst of subscriptions never fires all
 *    push-service POSTs at once (max 5 in flight);
 *  - THE QUOTA LADDER — the test route enforces per-user 1/10s + 3/hour +
 *    10/day and per-IP 10/hour, authenticated-only, with the calm Persian
 *    429 (structural — the DB ledger runs in the PG integration suite);
 *  - THE PAYLOAD LAW — the payload is server-authored fa copy; a user can
 *    never aim arbitrary text at any screen (structural).
 */
import { readFileSync } from 'node:fs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { sendState } = vi.hoisted(() => ({
  sendState: {
    inFlight: 0,
    maxInFlight: 0,
    /** endpoint → statusCode to simulate (undefined = success) */
    fail: new Map<string, number>(),
    calls: [] as string[],
  },
}));

vi.mock('web-push', () => ({
  generateVAPIDKeys: () => ({ publicKey: 'AAAAAAAA', privateKey: 'BBBBBBBB' }),
  setVapidDetails: () => undefined,
  sendNotification: async (sub: { endpoint: string }) => {
    sendState.inFlight += 1;
    sendState.maxInFlight = Math.max(sendState.maxInFlight, sendState.inFlight);
    try {
      await new Promise((r) => setTimeout(r, 5));
      sendState.calls.push(sub.endpoint);
      const status = sendState.fail.get(sub.endpoint);
      if (status !== undefined) {
        throw Object.assign(new Error(`push ${status}`), { statusCode: status });
      }
      return undefined;
    } finally {
      sendState.inFlight -= 1;
    }
  },
}));

vi.mock('@/db/client', () => ({
  databaseConfigured: () => false, // the in-memory twin: getVapidKeys stays process-local
  getDbClient: () => {
    throw new Error('the unit suite never touches PG (the store is injected)');
  },
}));

import { __resetPushBreakersForTests, sendPushToUser, type DashboardPushStore } from '@/modules/dashboard/push';

const TEST_ROUTE = readFileSync('src/app/api/push/test/route.ts', 'utf8');
const SUBSCRIBE_ROUTE = readFileSync('src/app/api/push/subscribe/route.ts', 'utf8');
const RATE_LIMIT = readFileSync('src/modules/auth/rate-limit.ts', 'utf8');

function subStore(subs: Array<{ endpoint: string }>): DashboardPushStore {
  const rows = subs.map((s) => ({ endpoint: s.endpoint, p256dh: 'k', auth: 'a', userId: 'user-1' }));
  return {
    saveSubscription: async () => undefined,
    listSubscriptions: async () => rows.map((r) => ({ endpoint: r.endpoint, p256dh: r.p256dh, auth: r.auth })),
    removeSubscription: async () => true,
    removeEndpoints: async (endpoints: string[]) => {
      for (const e of endpoints) {
        const i = rows.findIndex((r) => r.endpoint === e);
        if (i >= 0) rows.splice(i, 1);
      }
    },
    getSubscriptionByEndpoint: async () => null,
  };
}

const PAYLOAD = { title: 't', body: 'b', url: '/review' };

describe('CP2 — the circuit breaker', () => {
  beforeEach(() => {
    __resetPushBreakersForTests();
    sendState.fail.clear();
    sendState.calls.length = 0;
    sendState.maxInFlight = 0;
  });
  afterEach(() => {
    __resetPushBreakersForTests();
  });

  it('≥3 failures to ONE host trip the cooldown — the rest of the run is skipped, never retried', async () => {
    const subs = Array.from({ length: 10 }, (_, i) => ({ endpoint: `https://fcm.googleapis.com/fcm/send/${i}` }));
    for (const s of subs.slice(0, 4)) sendState.fail.set(s.endpoint, 500);
    const store = subStore(subs);
    const report = await sendPushToUser('user-1', PAYLOAD, store);
    /* the first 3 failing sends attempt + trip; the remaining host sends skip */
    expect(report.attempted).toBeLessThan(10);
    expect(report.attempted).toBeGreaterThanOrEqual(3);
    expect(report.skippedByBreaker).toBeGreaterThan(0);
    expect(report.errors.length).toBeGreaterThanOrEqual(3);
  });

  it('the cooldown refuses the NEXT run too (no infinite retries)', async () => {
    const subs = [
      { endpoint: 'https://fcm.googleapis.com/fcm/send/x' },
      { endpoint: 'https://fcm.googleapis.com/fcm/send/y' },
      { endpoint: 'https://fcm.googleapis.com/fcm/send/z' },
    ];
    for (const s of subs) sendState.fail.set(s.endpoint, 503);
    await sendPushToUser('user-1', PAYLOAD, subStore(subs));
    /* second run — everything to the tripped host skips */
    const callsBefore = sendState.calls.length;
    const report = await sendPushToUser('user-1', PAYLOAD, subStore(subs));
    expect(report.attempted).toBe(0);
    expect(report.skippedByBreaker).toBe(3);
    expect(sendState.calls.length).toBe(callsBefore);
  });

  it('404/410 prunes dead rows and NEVER trips the breaker', async () => {
    const subs = Array.from({ length: 5 }, (_, i) => ({ endpoint: `https://fcm.googleapis.com/fcm/send/dead-${i}` }));
    for (const s of subs) sendState.fail.set(s.endpoint, 410);
    const store = subStore(subs);
    const report = await sendPushToUser('user-1', PAYLOAD, store);
    expect(report.pruned).toHaveLength(5);
    expect(report.errors).toHaveLength(0);
    expect(report.skippedByBreaker).toBe(0);
    /* and the host is NOT in cooldown: a fresh run to it still attempts */
    const fresh = await sendPushToUser(
      'user-1',
      PAYLOAD,
      subStore([{ endpoint: 'https://fcm.googleapis.com/fcm/send/alive' }]),
    );
    expect(fresh.attempted).toBe(1);
  });

  it('a healthy host is untouched while ANOTHER host trips', async () => {
    for (let i = 0; i < 5; i++) sendState.fail.set(`https://push.services.mozilla.com/wpush/v1/bad-${i}`, 500);
    const report = await sendPushToUser(
      'user-1',
      PAYLOAD,
      subStore([
        { endpoint: 'https://push.services.mozilla.com/wpush/v1/bad-0' },
        { endpoint: 'https://push.services.mozilla.com/wpush/v1/bad-1' },
        { endpoint: 'https://push.services.mozilla.com/wpush/v1/bad-2' },
        { endpoint: 'https://push.services.mozilla.com/wpush/v1/bad-3' },
        { endpoint: 'https://push.services.mozilla.com/wpush/v1/bad-4' },
        { endpoint: 'https://fcm.googleapis.com/fcm/send/healthy' },
      ]),
    );
    /* all five bad sends were already in flight when the breaker tripped —
     * they complete (errors ≥3, breaker trips); the healthy host delivers */
    expect(report.delivered).toBe(1); // the healthy host still delivered
    expect(report.errors.length).toBe(5);
    expect(report.skippedByBreaker).toBe(0);
  });
});

describe('CP2 — bounded concurrency', () => {
  beforeEach(() => {
    __resetPushBreakersForTests();
    sendState.fail.clear();
    sendState.calls.length = 0;
    sendState.maxInFlight = 0;
  });

  it('a burst of 20 subscriptions never exceeds 5 in-flight push POSTs', async () => {
    const subs = Array.from({ length: 20 }, (_, i) => ({ endpoint: `https://fcm.googleapis.com/fcm/send/burst-${i}` }));
    const report = await sendPushToUser('user-1', PAYLOAD, subStore(subs));
    expect(report.delivered).toBe(20);
    expect(sendState.maxInFlight).toBeLessThanOrEqual(5);
    expect(sendState.maxInFlight).toBeGreaterThan(0);
  });
});

describe('CP2 — the quota ladder + the payload law (structural)', () => {
  it('the test route enforces the user ladder AND the IP bucket', () => {
    expect(TEST_ROUTE).toContain('RATE_BUCKETS.pushTestUser');
    expect(TEST_ROUTE).toContain('RATE_BUCKETS.pushTestIp');
    /* 1/10s dedup, 3/hour, 10/day, 10/hour per IP */
    expect(TEST_ROUTE).toContain('tooManyEvents(userBucket, 10_000, 1)');
    expect(TEST_ROUTE).toContain('tooManyEvents(userBucket, 3_600_000, 3)');
    expect(TEST_ROUTE).toContain('tooManyEvents(userBucket, 86_400_000, 10)');
    expect(TEST_ROUTE).toContain('tooManyEvents(ipBucket, 3_600_000, 10)');
    /* authenticated-only */
    expect(TEST_ROUTE).toContain('requireLearner(req)');
    /* the calm Persian 429 — never an internal message */
    expect(TEST_ROUTE).toContain('به دلیل درخواست‌های زیاد، کمی صبر کن و دوباره تلاش کن.');
  });

  it('the payload is SERVER-AUTHORED — no user input reaches the payload', () => {
    /* the payload is built from fa.push constants + fixed category; the
     * request body is never read into it (the route reads no JSON body at all) */
    expect(TEST_ROUTE).toContain('title: fa.push.testTitle');
    expect(TEST_ROUTE).toContain("category: 'reminder' as const");
    expect(TEST_ROUTE).not.toContain('req.json()');
  });

  it('the subscribe route is rate-limited too (DB-write abuse)', () => {
    expect(SUBSCRIBE_ROUTE).toContain('RATE_BUCKETS.pushSubscribeUser');
    expect(SUBSCRIBE_ROUTE).toContain('tooManyEvents(subscribeBucket, 3_600_000, 30)');
  });

  it('the ledger carries the CP2 buckets (restart-surviving, not in-memory)', () => {
    expect(RATE_LIMIT).toContain("pushTestUser: 'push:test:user'");
    expect(RATE_LIMIT).toContain("pushTestIp: 'push:test:ip'");
    expect(RATE_LIMIT).toContain("pushSubscribeUser: 'push:subscribe:user'");
  });

  it('the send report is observable (abuse metrics) without user content', () => {
    const PUSH = readFileSync('src/modules/dashboard/push.ts', 'utf8');
    expect(PUSH).toContain('[dashboard/push] send report');
    expect(PUSH).toContain('skippedByBreaker');
  });
});
