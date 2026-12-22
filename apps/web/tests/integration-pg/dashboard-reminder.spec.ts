/**
 * HANASO — HOME-DASHBOARD CP-2 integration (real PostgreSQL 18 + a REAL
 * web-push send).
 *
 * The owner's law: «یادآور نباید صرفاً یک دکمه ظاهری یا اعلان آزمایشی
 * باشد. ثبت اشتراک، زمان‌بندی، ارسال واقعی و لغو آن باید تست شوند.»
 *
 * This spec proves the WHOLE pipeline against real infrastructure:
 *  1. SUBSCRIPTION: a learner's push subscription round-trips
 *     (upsert on the same endpoint; cancel = DELETE);
 *  2. VAPID: the keypair generates once in system_kv and stays stable;
 *  3. REAL SEND: web-push encrypts a payload and POSTs to a REAL endpoint —
 *     a local HTTP receiver stands in for the browser push service and
 *     asserts the request arrives with the VAPID Authorization + TTL + the
 *     encrypted body;
 *  4. SCHEDULING: the scan sends at the learner's LOCAL hour, respects the
 *     daily-target law and the one-send-per-local-day dedupe (reminder_log);
 *  5. CANCEL: after DELETE no more sends reach the browser.
 */
import https from 'node:https';
import { AddressInfo } from 'node:net';
import { readFileSync } from 'node:fs';
import crypto from 'node:crypto';
import { join } from 'node:path';
import { beforeAll, afterAll, describe, expect, it } from 'vitest';
import { eq } from 'drizzle-orm';

import { ensureTestDatabase } from './helpers';
import { getDbClient } from '@/db/client';
import { learnerPrefs, pushSubscriptions, reminderLog } from '../../db/schema';
import { PgDashboardPushStore, getVapidKeys, sendPushToUser } from '@/modules/dashboard/push';
import { runDailyReminderScan } from '@/modules/dashboard/reminder';

beforeAll(async () => {
  await ensureTestDatabase();
});

/* --------------------------------------------------- the local push receiver */

interface ReceivedPush {
  path: string;
  authorization?: string;
  ttl?: string;
  contentEncoding?: string;
  cryptoKey?: string;
  body: Buffer;
}

/**
 * web-push 4 speaks HTTPS ONLY (node:https unconditionally) — the stand-in
 * "browser push service" is a self-signed local HTTPS server (the fixture
 * pair in tests/fixtures). Node's strict TLS check is disabled FOR THIS
 * SPEC (restored in afterAll) — the production endpoints (Mozilla/Google
 * push services) carry real certificates and are unaffected.
 */
function startReceiver(): Promise<{ server: https.Server; url: string; received: ReceivedPush[] }> {
  const received: ReceivedPush[] = [];
  const fixtures = join(process.cwd(), 'tests', 'fixtures');
  const server = https.createServer(
    {
      key: readFileSync(join(fixtures, 'push-test-key.pem')),
      cert: readFileSync(join(fixtures, 'push-test-cert.pem')),
    },
    (req, res) => {
      const chunks: Buffer[] = [];
      req.on('data', (c: Buffer) => chunks.push(c));
      req.on('end', () => {
        received.push({
          path: req.url ?? '/',
          authorization: req.headers.authorization,
          ttl: req.headers.ttl as string | undefined,
          contentEncoding: req.headers['content-encoding'] as string | undefined,
          cryptoKey: req.headers['crypto-key'] as string | undefined,
          body: Buffer.concat(chunks),
        });
        // a real push service answers 201; web-push treats 2xx as delivered
        res.writeHead(201, { 'content-type': 'text/plain' });
        res.end('ok');
      });
    },
  );
  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address() as AddressInfo;
      resolve({ server, url: `https://127.0.0.1:${port}`, received });
    });
  });
}

/** A REAL P-256 browser keypair (what pushManager.subscribe produces). */
function browserKeypair(): { p256dh: string; auth: string } {
  const ecdh = crypto.createECDH('prime256v1');
  ecdh.generateKeys();
  return { p256dh: ecdh.getPublicKey('base64url'), auth: crypto.randomBytes(16).toString('base64url') };
}

let receiver: Awaited<ReturnType<typeof startReceiver>>;
let tlsReject: string | undefined;

beforeAll(async () => {
  tlsReject = process.env.NODE_TLS_REJECT_UNAUTHORIZED;
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0'; // self-signed local receiver — this spec only
  receiver = await startReceiver();
});

afterAll(async () => {
  await new Promise<void>((resolve) => receiver.server.close(() => resolve()));
  if (tlsReject === undefined) delete process.env.NODE_TLS_REJECT_UNAUTHORIZED;
  else process.env.NODE_TLS_REJECT_UNAUTHORIZED = tlsReject;
});

/**
 * Learner ids unique to this spec run (fresh, no rows). Each test gets its
 * OWN learner: subscriptions and revlogs from one test must never leak
 * into another test's scan (the scan sends to EVERY active subscription of
 * a learner and reads their whole day — a shared id couples the tests).
 */
const USER = `it-reminder-${Date.now()}-${Math.random().toString(16).slice(2)}`;
const DELIVER_USER = `${USER}-deliver`;
const CANCEL_USER = `${USER}-cancel`;
const FA = { title: 'وقت مرور هاناسو', body: 'مرورهای امروز منتظر تو هستند.' };

/** The CURRENT hour in Tehran — `now` must fall inside the learner's
 * reminder hour for the scan to fire. */
function currentTehranHour(): number {
  return (
    Number(
      new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Tehran', hour: '2-digit', hour12: false }).format(new Date()),
    ) % 24
  );
}

describe('push subscriptions + VAPID (real PostgreSQL)', () => {
  it('round-trips a subscription; the same endpoint UPSERTS, never duplicates', async () => {
    const store = new PgDashboardPushStore();
    const pair = browserKeypair();
    await store.saveSubscription(
      USER,
      { endpoint: `${receiver.url}/push/abc`, p256dh: pair.p256dh, auth: pair.auth },
      'test-agent',
      new Date(),
    );
    const pair2 = browserKeypair();
    await store.saveSubscription(
      USER,
      { endpoint: `${receiver.url}/push/abc`, p256dh: pair2.p256dh, auth: pair2.auth },
      'test-agent',
      new Date(),
    );
    const subs = await store.listSubscriptions(USER);
    expect(subs).toHaveLength(1);
    expect(subs[0]!.p256dh).toBe(pair2.p256dh);

    const cancel = await store.removeSubscription(USER, `${receiver.url}/push/abc`);
    expect(cancel).toBe(true);
    expect(await store.listSubscriptions(USER)).toHaveLength(0);
    // cancelling a foreign endpoint never lies
    expect(await store.removeSubscription(USER, 'https://elsewhere/x')).toBe(false);
  });

  it('generates the VAPID keypair ONCE (system_kv) and re-reads it stably', async () => {
    const first = await getVapidKeys();
    const second = await getVapidKeys();
    expect(first.publicKey).toBe(second.publicKey);
    expect(first.publicKey.length).toBeGreaterThan(40);
    const { db } = getDbClient();
    const rows = await db.execute<{ value: { publicKey: string } }>(
      (await import('drizzle-orm')).sql`select value from app.system_kv where key = 'web-push:vapid'`,
    );
    const stored = (rows.rows[0] as { value: { publicKey: string } } | undefined)?.value;
    expect(stored?.publicKey).toBe(first.publicKey);
  });
});

describe('the REAL send + the reminder scan (end-to-end)', () => {
  it('web-push delivers a REAL encrypted POST to the endpoint (the local push receiver)', async () => {
    const store = new PgDashboardPushStore();
    const pair = browserKeypair();
    await store.saveSubscription(
      DELIVER_USER,
      { endpoint: `${receiver.url}/push/deliver`, p256dh: pair.p256dh, auth: pair.auth },
      null,
      new Date(),
    );
    const report = await sendPushToUser(DELIVER_USER, { ...FA, url: '/review' }, store);
    expect(report.attempted).toBe(1);
    expect(report.delivered).toBe(1);
    expect(report.errors).toHaveLength(0);

    const push = receiver.received.find((r) => r.path === '/push/deliver');
    expect(push).toBeDefined();
    expect(push!.authorization).toMatch(/^vapid t=/); // the VAPID-signed Authorization header
    expect(push!.ttl).toBeDefined();
    expect(push!.body.length).toBeGreaterThan(0); // the encrypted payload really travelled
    expect(push!.body.toString('utf8')).not.toContain(FA.body); // payload is ENCRYPTED, not plaintext
  });

  it('the scan sends at the learner LOCAL hour and dedupes per local day', async () => {
    const { db } = getDbClient();
    // the learner: reminder at the CURRENT Tehran hour, goal 5, 0 done today
    const localHour = currentTehranHour();
    await db
      .insert(learnerPrefs)
      .values({ userId: USER, timezone: 'Asia/Tehran', reminderEnabled: true, reminderHour: localHour, dailyGoal: 5 })
      .onConflictDoUpdate({
        target: learnerPrefs.userId,
        set: { reminderEnabled: true, reminderHour: localHour, dailyGoal: 5 },
      });
    const pushStore = new PgDashboardPushStore();
    const scanPair = browserKeypair();
    await pushStore.saveSubscription(
      USER,
      { endpoint: `${receiver.url}/push/scan`, p256dh: scanPair.p256dh, auth: scanPair.auth },
      null,
      new Date(),
    );

    const before = receiver.received.length;
    const { getDashboardActivityStore } = await import('@/lib/poc/stores');
    const report = await runDailyReminderScan(
      new Date(),
      { pushStore, activityStore: getDashboardActivityStore() },
      FA,
    );

    expect(report.sent).toBe(1);
    expect(receiver.received.length).toBe(before + 1);
    const scan = receiver.received.find((r) => r.path === '/push/scan');
    expect(scan).toBeDefined();

    // the dedupe row exists for TODAY (Tehran)
    const todayKey = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Tehran',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date());
    const rows = await db.select().from(reminderLog).where(eq(reminderLog.userId, USER));
    expect(rows.some((r) => r.localDate === todayKey)).toBe(true);

    // a second scan the same day: NOTHING new
    const second = await runDailyReminderScan(
      new Date(),
      { pushStore, activityStore: getDashboardActivityStore() },
      FA,
    );
    expect(second.sent).toBe(0);
    expect(second.alreadySent).toBe(1);
    expect(receiver.received.filter((r) => r.path === '/push/scan')).toHaveLength(1);
  });

  it('the goal-met law: a reached goal suppresses the send (no FSRS writes)', async () => {
    const { db } = getDbClient();
    /* same learner, goal already satisfied by 5 real rating rows TODAY —
     * final-quality CP-5: the counter is UNIQUE items whose post-review due
     * LEFT the local day's loop, so every row's due lands two days OUT. */
    const now = new Date();
    const outOfToday = new Date(now.getTime() + 48 * 3600 * 1000);
    for (let i = 0; i < 5; i += 1) {
      await db.execute(
        (await import('drizzle-orm')).sql`insert into app.vocab_srs_revlogs
          (user_id, word_id, facet, client_review_id, rating, grade, card_before, card_after, due_after, reviewed_at)
          values (${USER}, 'voc-goal-' || ${i}::text, 'recognition', gen_random_uuid(), 'good', 2, '{}', '{}', ${outOfToday}, ${now})`,
      );
    }
    // a FRESH learner-day for the dedupe (tomorrow's date key is not used —
    // instead clear the log row for today so the scan reaches the target check)
    await db.delete(reminderLog).where(eq(reminderLog.userId, USER));

    const pushStore = new PgDashboardPushStore();
    const { getDashboardActivityStore } = await import('@/lib/poc/stores');
    const report = await runDailyReminderScan(
      new Date(),
      { pushStore, activityStore: getDashboardActivityStore() },
      FA,
    );
    expect(report.sent).toBe(0);
    expect(report.targetMet).toBe(1);
  });

  it('CANCEL: after DELETE no more sends reach the browser', async () => {
    const { db } = getDbClient();
    /* a FRESH learner (its own prefs/subscriptions — nothing from the other
     * tests reaches this scan): reminder at the current hour, goal 5, 0
     * reviews today → the first scan really delivers to their browser. */
    const localHour = currentTehranHour();
    await db
      .insert(learnerPrefs)
      .values({
        userId: CANCEL_USER,
        timezone: 'Asia/Tehran',
        reminderEnabled: true,
        reminderHour: localHour,
        dailyGoal: 5,
      })
      .onConflictDoUpdate({
        target: learnerPrefs.userId,
        set: { reminderEnabled: true, reminderHour: localHour, dailyGoal: 5 },
      });
    const pushStore = new PgDashboardPushStore();
    const pair = browserKeypair();
    await pushStore.saveSubscription(
      CANCEL_USER,
      { endpoint: `${receiver.url}/push/cancel`, p256dh: pair.p256dh, auth: pair.auth },
      null,
      new Date(),
    );

    const { getDashboardActivityStore } = await import('@/lib/poc/stores');
    const first = await runDailyReminderScan(new Date(), { pushStore, activityStore: getDashboardActivityStore() }, FA);
    expect(first.sent).toBe(1); // the browser really received it
    expect(receiver.received.filter((r) => r.path === '/push/cancel')).toHaveLength(1);

    /* CANCEL: the learner turns notifications off (the settings UI's DELETE).
     * A fresh day-slot is simulated by clearing the dedupe row — with the
     * subscription gone even a due scan has NOTHING to reach. */
    await pushStore.removeSubscription(CANCEL_USER, `${receiver.url}/push/cancel`);
    await db.delete(reminderLog).where(eq(reminderLog.userId, CANCEL_USER));
    const report = await runDailyReminderScan(
      new Date(),
      { pushStore, activityStore: getDashboardActivityStore() },
      FA,
    );
    expect(report.noSubscriptions).toBe(1);
    expect(report.sent).toBe(0);
    // and still exactly ONE push ever reached that browser
    expect(receiver.received.filter((r) => r.path === '/push/cancel')).toHaveLength(1);
    // and the subscription table no longer holds the endpoint
    const rows = await db.select().from(pushSubscriptions).where(eq(pushSubscriptions.userId, CANCEL_USER));
    expect(rows).toHaveLength(0);
  });
});
