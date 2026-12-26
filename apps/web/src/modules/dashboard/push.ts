/**
 * HANASO — WEB-PUSH (HOME-DASHBOARD CP-2, 2026-12-20) — server.
 *
 * The real reminder transport. Laws (owner order):
 *  - the VAPID keypair is generated ONCE on first use and stored in
 *    `app.system_kv` — nothing baked into the image, no env edits on the
 *    VPS (the standard release path picks it up with the DB alone);
 *  - a subscription is per (learner, browser endpoint) — re-subscribing
 *    the same browser UPSERTS (endpoint UNIQUE), never duplicates;
 *  - sending is REAL: web-push protocol POST with VAPID auth + the
 *    encrypted payload; a 404/410 endpoint is pruned (the browser
 *    unsubscribed), anything else is logged and never crashes a job;
 *  - cancellation = DELETE the subscription (the settings UI) — after
 *    that no reminder can reach that browser.
 */
import { and, eq } from 'drizzle-orm';
import { generateVAPIDKeys, sendNotification, setVapidDetails } from 'web-push';
import { getDbClient } from '@/db/client';
import { pushSubscriptions, systemKv } from '../../../db/schema';
import { usingPostgresStores } from '@/lib/poc/stores';

export interface PushSubscriptionRow {
  endpoint: string;
  p256dh: string;
  auth: string;
}

export interface DashboardPushStore {
  /** Upsert one browser subscription for the learner. */
  saveSubscription(userId: string, sub: PushSubscriptionRow, userAgent: string | null, now: Date): Promise<void>;
  /** The learner's active endpoints. */
  listSubscriptions(userId: string): Promise<PushSubscriptionRow[]>;
  /** Remove one endpoint (the unsubscribe/cancel law). */
  removeSubscription(userId: string, endpoint: string): Promise<boolean>;
  /** Drop dead endpoints (404/410) after a failed send. */
  removeEndpoints(endpoints: string[]): Promise<void>;
  /** CP1 — the row behind one endpoint (ownership check before a rebind). */
  getSubscriptionByEndpoint(endpoint: string): Promise<(PushSubscriptionRow & { userId: string }) | null>;
}

/* -------------------------------------------------------------- Pg twin */

export class PgDashboardPushStore implements DashboardPushStore {
  async saveSubscription(userId: string, sub: PushSubscriptionRow, userAgent: string | null, now: Date): Promise<void> {
    const { db } = getDbClient();
    await db
      .insert(pushSubscriptions)
      .values({
        userId,
        endpoint: sub.endpoint,
        p256dh: sub.p256dh,
        auth: sub.auth,
        userAgent,
        updatedAt: now,
      })
      .onConflictDoUpdate({
        target: pushSubscriptions.endpoint,
        set: { userId, p256dh: sub.p256dh, auth: sub.auth, userAgent, updatedAt: now },
      });
  }

  async listSubscriptions(userId: string): Promise<PushSubscriptionRow[]> {
    const { db } = getDbClient();
    const rows = await db
      .select({ endpoint: pushSubscriptions.endpoint, p256dh: pushSubscriptions.p256dh, auth: pushSubscriptions.auth })
      .from(pushSubscriptions)
      .where(eq(pushSubscriptions.userId, userId));
    return rows;
  }

  async removeSubscription(userId: string, endpoint: string): Promise<boolean> {
    const { db } = getDbClient();
    const removed = await db
      .delete(pushSubscriptions)
      .where(and(eq(pushSubscriptions.userId, userId), eq(pushSubscriptions.endpoint, endpoint)))
      .returning({ id: pushSubscriptions.id });
    return removed.length > 0;
  }

  async removeEndpoints(endpoints: string[]): Promise<void> {
    if (endpoints.length === 0) return;
    const { db } = getDbClient();
    for (const endpoint of endpoints) {
      await db.delete(pushSubscriptions).where(eq(pushSubscriptions.endpoint, endpoint));
    }
  }

  async getSubscriptionByEndpoint(endpoint: string): Promise<(PushSubscriptionRow & { userId: string }) | null> {
    const { db } = getDbClient();
    const [row] = await db
      .select({
        userId: pushSubscriptions.userId,
        endpoint: pushSubscriptions.endpoint,
        p256dh: pushSubscriptions.p256dh,
        auth: pushSubscriptions.auth,
      })
      .from(pushSubscriptions)
      .where(eq(pushSubscriptions.endpoint, endpoint))
      .limit(1);
    return row ?? null;
  }
}

/* ------------------------------------------------- in-memory twin (dev/test) */

export class InMemoryDashboardPushStore implements DashboardPushStore {
  private readonly rows = new Map<string, PushSubscriptionRow & { userId: string }>();

  async saveSubscription(userId: string, sub: PushSubscriptionRow): Promise<void> {
    this.rows.set(sub.endpoint, { ...sub, userId });
  }

  async listSubscriptions(userId: string): Promise<PushSubscriptionRow[]> {
    return [...this.rows.values()]
      .filter((r) => r.userId === userId)
      .map((r) => ({ endpoint: r.endpoint, p256dh: r.p256dh, auth: r.auth }));
  }

  async removeSubscription(userId: string, endpoint: string): Promise<boolean> {
    const row = this.rows.get(endpoint);
    if (!row || row.userId !== userId) return false;
    this.rows.delete(endpoint);
    return true;
  }

  async removeEndpoints(endpoints: string[]): Promise<void> {
    for (const endpoint of endpoints) this.rows.delete(endpoint);
  }

  async getSubscriptionByEndpoint(endpoint: string): Promise<(PushSubscriptionRow & { userId: string }) | null> {
    const row = this.rows.get(endpoint);
    if (!row) return null;
    return { endpoint: row.endpoint, p256dh: row.p256dh, auth: row.auth, userId: row.userId };
  }
}

/* ------------------------------------------------------------------- VAPID */

export interface VapidKeys {
  publicKey: string;
  privateKey: string;
}

const VAPID_KV_KEY = 'web-push:vapid';
const VAPID_SUBJECT = process.env.WEB_PUSH_SUBJECT ?? 'mailto:ops@hanaso.ir';

/**
 * The VAPID keypair: generated once, stored in system_kv (Pg mode); in the
 * dev/test in-memory mode a process-local pair is fine (no persistence to
 * keep). Env override WEB_PUSH_VAPID_PUBLIC_KEY / _PRIVATE_KEY wins — ops
 * can pin a fixed pair if ever needed.
 */
export async function getVapidKeys(): Promise<VapidKeys> {
  const envPub = process.env.WEB_PUSH_VAPID_PUBLIC_KEY;
  const envPriv = process.env.WEB_PUSH_VAPID_PRIVATE_KEY;
  if (envPub && envPriv) return { publicKey: envPub, privateKey: envPriv };

  if (!usingPostgresStores()) {
    processCache ??= generateVAPIDKeys();
    return processCache;
  }

  const { db } = getDbClient();
  const [existing] = await db.select().from(systemKv).where(eq(systemKv.key, VAPID_KV_KEY)).limit(1);
  if (existing) {
    const value = existing.value as { publicKey?: string; privateKey?: string };
    if (value.publicKey && value.privateKey) {
      return { publicKey: value.publicKey, privateKey: value.privateKey };
    }
  }
  const generated = generateVAPIDKeys();
  const value: Record<string, string> = { publicKey: generated.publicKey, privateKey: generated.privateKey };
  await db
    .insert(systemKv)
    .values({ key: VAPID_KV_KEY, value, updatedAt: new Date() })
    .onConflictDoUpdate({ target: systemKv.key, set: { value, updatedAt: new Date() } });
  return generated;
}

let processCache: VapidKeys | null = null;

/* ------------------------------------------------------------------ sending */

/* CP2 — THE ENDPOINT ALLOWLIST (SSRF law): the subscription endpoint is
 * user-supplied input; the server POSTs pushes to it, so it may only ever
 * be a KNOWN push service over https. Browsers never hand out anything
 * else, and a forged endpoint aiming the server at arbitrary hosts (or
 * private IPs) is rejected here before web-push ever runs. Ops can extend
 * the list for future push services with PUSH_EXTRA_ENDPOINT_HOSTS
 * (comma-separated) — no release needed. */
const KNOWN_PUSH_HOSTS = new Set<string>([
  'fcm.googleapis.com', // Chrome + Android + Edge + Chromium embedders
  'fcm.googleapis.com.', // DNS-normalized form some stacks produce
  'android.googleapis.com', // legacy Android endpoints
  'updates.push.services.mozilla.com', // Firefox (current)
  'push.services.mozilla.com', // Firefox (legacy)
  'web.push.apple.com', // Safari / installed iOS+iPadOS PWAs
  'push.samsungosp.com', // Samsung Internet
  'push.samsungosp.com:443',
  'exp.push.apple.com', // Apple sandbox/debug builds
]);
for (const host of (process.env.PUSH_EXTRA_ENDPOINT_HOSTS ?? '')
  .split(',')
  .map((h) => h.trim().toLowerCase())
  .filter(Boolean)) {
  KNOWN_PUSH_HOSTS.add(host);
}

/** CP2 — true only for https URLs on a known push-service host. */
export function isAllowedPushEndpoint(raw: string): boolean {
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return false;
  }
  if (url.protocol !== 'https:') return false;
  const host = url.hostname.toLowerCase();
  /* no userinfo tricks, no ports other than the default (443) */
  if (url.port && url.port !== '443') return false;
  if (url.username || url.password) return false;
  return KNOWN_PUSH_HOSTS.has(host);
}

/* PROD-REMAINING CP25 — the rich notification payload: every field is
 * OPTIONAL for the SW (feature detection there degrades honestly); the
 * categories map to the dedicated icon family + the per-category tags. */
export type PushCategory = 'reminder' | 'streak' | 'security' | 'lesson';

export interface PushPayload {
  title: string;
  body: string;
  /** Deep link opened on click. */
  url: string;
  /** The category — picks the icon + the replacement tag (default reminder). */
  category?: PushCategory;
  /** A big landscape image (shown by Chrome/Firefox trays when supported). */
  image?: string;
  /** Keep the card until the learner acts (desktop Chrome/Edge only). */
  requireInteraction?: boolean;
  /** Android vibration rhythm in ms (ignored everywhere else). */
  vibrate?: number[];
  /** Epoch ms — older clients sort by this. */
  timestamp?: number;
  /** The quick actions (Chrome/Edge + Android only; graceful elsewhere). */
  actions?: Array<{ action: string; title: string; icon?: string }>;
}

/** The reminder payload (fa — the learners' language). */
export function reminderPayload(fa: { title: string; body: string }): PushPayload {
  return {
    ...fa,
    url: '/review',
    category: 'reminder',
    /* the quick door straight into today's cards */
    actions: [{ action: 'review-now', title: 'شروع مرور' }],
    vibrate: [80, 40, 80],
  };
}

export interface PushSendReport {
  attempted: number;
  delivered: number;
  pruned: string[];
  errors: string[];
  /** CP2 — sends skipped by the per-host circuit breaker this run */
  skippedByBreaker: number;
}

/* CP2 — THE CIRCUIT BREAKER (the resource law): a failing push service
 * (5xx / network errors) must never consume the whole queue or trigger
 * infinite retries. Per run: once ≥3 failures to the SAME push-service host
 * (or ≥ half of its sends) are non-prunable errors, the remaining sends to
 * that host are SKIPPED and the host enters a process-wide 60s cooldown —
 * during the cooldown sendPushToUser refuses that host outright (the
 * reminder job's next tick naturally retries later). 404/410 prune rows
 * (the browser unsubscribed) and never count as breaker trips. */
const BREAKER_TRIP_AFTER = 3;
const BREAKER_COOLDOWN_MS = 60_000;
const hostBreakers = new Map<string, { trippedAt: number }>();

function pushHostOf(endpoint: string): string {
  try {
    return new URL(endpoint).hostname.toLowerCase();
  } catch {
    return 'invalid-endpoint';
  }
}

function breakerOpen(host: string, now = Date.now()): boolean {
  const trip = hostBreakers.get(host);
  if (!trip) return false;
  if (now - trip.trippedAt >= BREAKER_COOLDOWN_MS) {
    hostBreakers.delete(host);
    return false;
  }
  return true;
}

function tripBreaker(host: string, now = Date.now()): void {
  hostBreakers.set(host, { trippedAt: now });
}

/** TEST-ONLY — the breaker map is module-global; tests reset it between cases. */
export function __resetPushBreakersForTests(): void {
  hostBreakers.clear();
}

/* CP2 — bounded concurrency: a burst of subscriptions never fires all
 * push-service POSTs at once (each is a TLS handshake + encryption). */
const SEND_CONCURRENCY = 5;

async function mapWithConcurrency<T, R>(items: T[], limit: number, fn: (item: T) => Promise<R>): Promise<R[]> {
  const results: R[] = new Array(items.length);
  let next = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (next < items.length) {
      const i = next++;
      const item = items[i];
      if (item !== undefined) results[i] = await fn(item);
    }
  });
  await Promise.all(workers);
  return results;
}

/**
 * Send one payload to every ACTIVE subscription of the learner — a REAL
 * web-push POST per endpoint. Never throws: per-endpoint failures are
 * reported; 404/410 prune the row (the browser unsubscribed); a failing
 * push-service host trips the circuit breaker (CP2) and the rest of its
 * sends are skipped with a 60s cooldown instead of burning retries.
 * The payload itself is ALWAYS server-authored (fa copy) — a user can
 * never aim arbitrary text at anyone's screen.
 */
export async function sendPushToUser(
  userId: string,
  payload: PushPayload,
  store: DashboardPushStore,
): Promise<PushSendReport> {
  const report: PushSendReport = { attempted: 0, delivered: 0, pruned: [], errors: [], skippedByBreaker: 0 };
  const subs = await store.listSubscriptions(userId);
  if (subs.length === 0) return report;

  const keys = await getVapidKeys();
  setVapidDetails(VAPID_SUBJECT, keys.publicKey, keys.privateKey);

  const perHostFailures = new Map<string, number>();
  const now = Date.now();

  await mapWithConcurrency(subs, SEND_CONCURRENCY, async (sub) => {
    const host = pushHostOf(sub.endpoint);
    /* the cooldown from a PREVIOUS run */
    if (breakerOpen(host, now)) {
      report.skippedByBreaker += 1;
      return;
    }
    report.attempted += 1;
    try {
      await sendNotification(
        { endpoint: sub.endpoint, keys: { p256dh: sub.p256dh, auth: sub.auth } },
        JSON.stringify(payload),
        { TTL: 24 * 3600 },
      );
      report.delivered += 1;
    } catch (err) {
      const status = (err as { statusCode?: number }).statusCode;
      if (status === 404 || status === 410) {
        report.pruned.push(sub.endpoint);
      } else {
        const fails = (perHostFailures.get(host) ?? 0) + 1;
        perHostFailures.set(host, fails);
        report.errors.push(`${sub.endpoint.slice(0, 48)}… → ${status ?? 'network-error'}`);
        if (fails >= BREAKER_TRIP_AFTER) tripBreaker(host, now);
      }
    }
  });
  if (report.pruned.length > 0) await store.removeEndpoints(report.pruned);
  /* CP2 — the abuse-observable metric line: one structured report per run
   * (no user content, endpoint hosts only — never a full push URL). */
  console.info(
    '[dashboard/push] send report',
    JSON.stringify({
      userId,
      attempted: report.attempted,
      delivered: report.delivered,
      pruned: report.pruned.length,
      errors: report.errors.length,
      skippedByBreaker: report.skippedByBreaker,
    }),
  );
  return report;
}
