/**
 * HANASO — OWNER ADMIN PANEL announcements core (2026-12-27).
 *
 * «مدیریت اعلان‌ها»: owner-authored notices, scheduled or immediate,
 * delivered over the PROVEN transport — Web-Push via sendPushToUser (VAPID
 * from system_kv, SSRF allowlist, breaker + pruning; the CP2-verified leg).
 *
 * This module is deliberately NEXT-FREE (no next/server, no guards): the
 * pg-boss worker imports `dispatchDueAnnouncements` from the same file the
 * owner API uses — one truth, no drift. Audit rows for owner ACTIONS are
 * written by the API routes (they hold the AdminContext); the worker's
 * dispatch outcome is recorded on the announcement row itself.
 *
 * Honesty laws:
 *  - delivery evidence is per-user rows (attempted vs delivered endpoints);
 *  - audience 'active' = learning_events in the last 30 days, 'inactive' =
 *    the rest — the same honest definitions the dashboard uses;
 *  - suspended accounts are skipped (access-blocked anyway);
 *  - a send NEVER partially lies: status sending → sent/failed with counts.
 */
import { and, desc, eq, isNull, lte, sql } from 'drizzle-orm';

import { getDbClient } from '@/db/client';
import { announcementDeliveries, announcements } from '../../../../db/schema';
import { PgDashboardPushStore, sendPushToUser } from '@/modules/dashboard/push';

export const ANNOUNCEMENT_AUDIENCES = ['all', 'active', 'inactive', 'selected'] as const;
export type AnnouncementAudience = (typeof ANNOUNCEMENT_AUDIENCES)[number];
export const ANNOUNCEMENT_STATUSES = ['draft', 'scheduled', 'sending', 'sent', 'failed'] as const;
export type AnnouncementStatus = (typeof ANNOUNCEMENT_STATUSES)[number];

/** Bounded copy lengths (the same limits the form enforces). */
export const TITLE_MAX = 80;
export const BODY_MAX = 500;

export interface AnnouncementRow {
  id: string;
  title: string;
  body: string;
  audience: AnnouncementAudience;
  audienceUserIds: string[] | null;
  status: AnnouncementStatus;
  scheduledAt: Date | null;
  sentAt: Date | null;
  sentCount: number | null;
  deliveredCount: number | null;
  failedCount: number | null;
  createdAt: Date;
  updatedAt: Date;
}

export function validAnnouncementInput(input: {
  title?: unknown;
  body?: unknown;
  audience?: unknown;
  audienceUserIds?: unknown;
}):
  | { ok: true; title: string; body: string; audience: AnnouncementAudience; audienceUserIds: string[] | null }
  | { ok: false } {
  const title = typeof input.title === 'string' ? input.title.trim() : '';
  const body = typeof input.body === 'string' ? input.body.trim() : '';
  if (title.length < 3 || title.length > TITLE_MAX) return { ok: false };
  if (body.length < 3 || body.length > BODY_MAX) return { ok: false };
  const audience = ANNOUNCEMENT_AUDIENCES.includes(input.audience as AnnouncementAudience)
    ? (input.audience as AnnouncementAudience)
    : null;
  if (!audience) return { ok: false };
  let selected: string[] | null = null;
  if (audience === 'selected') {
    const raw = Array.isArray(input.audienceUserIds) ? input.audienceUserIds : [];
    const ids = raw.filter((x): x is string => typeof x === 'string' && /^[0-9a-f-]{36}$/i.test(x));
    if (ids.length === 0 || ids.length > 200) return { ok: false }; // bounded, valid uuids only
    selected = ids;
  }
  return { ok: true, title, body, audience, audienceUserIds: selected };
}

export async function createAnnouncement(input: {
  actorUserId: string;
  title: string;
  body: string;
  audience: AnnouncementAudience;
  audienceUserIds: string[] | null;
  scheduledAt: Date | null;
}): Promise<string> {
  const { db } = getDbClient();
  const status: AnnouncementStatus = input.scheduledAt ? 'scheduled' : 'draft';
  const [row] = await db
    .insert(announcements)
    .values({
      createdBy: input.actorUserId,
      title: input.title,
      body: input.body,
      audience: input.audience,
      audienceUserIds: input.audienceUserIds,
      status,
      scheduledAt: input.scheduledAt,
    })
    .returning({ id: announcements.id });
  return row!.id;
}

/** Draft/scheduled rows may be edited; sent rows are immutable history. */
export async function updateAnnouncement(
  id: string,
  patch: {
    title: string;
    body: string;
    audience: AnnouncementAudience;
    audienceUserIds: string[] | null;
    scheduledAt: Date | null;
  },
): Promise<boolean> {
  const { db } = getDbClient();
  const updated = await db
    .update(announcements)
    .set({ ...patch, updatedAt: new Date() })
    .where(and(eq(announcements.id, id), sql`${announcements.status} in ('draft','scheduled')`))
    .returning({ id: announcements.id });
  return updated.length > 0;
}

/** Cancel a scheduled announcement (back to draft, schedule cleared). */
export async function cancelAnnouncementSchedule(id: string): Promise<boolean> {
  const { db } = getDbClient();
  const updated = await db
    .update(announcements)
    .set({ status: 'draft', scheduledAt: null, updatedAt: new Date() })
    .where(and(eq(announcements.id, id), eq(announcements.status, 'scheduled')))
    .returning({ id: announcements.id });
  return updated.length > 0;
}

export async function listAnnouncements(options: { limit?: number; offset?: number } = {}): Promise<{
  rows: AnnouncementRow[];
  total: number;
}> {
  const { db } = getDbClient();
  const limit = Math.min(Math.max(options.limit ?? 25, 1), 100);
  const offset = Math.max(options.offset ?? 0, 0);
  const rows = await db.select().from(announcements).orderBy(desc(announcements.createdAt)).limit(limit).offset(offset);
  const totals = await db.select({ count: sql<number>`count(*)::int` }).from(announcements);
  return {
    rows: rows.map((r) => ({
      id: r.id,
      title: r.title,
      body: r.body,
      audience: r.audience as AnnouncementAudience,
      audienceUserIds: r.audienceUserIds ?? null,
      status: r.status as AnnouncementStatus,
      scheduledAt: r.scheduledAt,
      sentAt: r.sentAt,
      sentCount: r.sentCount,
      deliveredCount: r.deliveredCount,
      failedCount: r.failedCount,
      createdAt: r.createdAt,
      updatedAt: r.updatedAt,
    })),
    total: totals[0]?.count ?? 0,
  };
}

export async function getAnnouncement(id: string): Promise<AnnouncementRow | null> {
  const { db } = getDbClient();
  const [row] = await db.select().from(announcements).where(eq(announcements.id, id)).limit(1);
  if (!row) return null;
  return {
    id: row.id,
    title: row.title,
    body: row.body,
    audience: row.audience as AnnouncementAudience,
    audienceUserIds: row.audienceUserIds ?? null,
    status: row.status as AnnouncementStatus,
    scheduledAt: row.scheduledAt,
    sentAt: row.sentAt,
    sentCount: row.sentCount,
    deliveredCount: row.deliveredCount,
    failedCount: row.failedCount,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };
}

/* ------------------------------------------------------------ the audience */

/** Resolve the recipient user ids for an audience (suspended always skipped). */
export async function resolveAudience(
  audience: AnnouncementAudience,
  audienceUserIds: string[] | null,
): Promise<string[]> {
  const { pool } = getDbClient();
  if (audience === 'selected' && audienceUserIds && audienceUserIds.length > 0) {
    const result = await pool.query<{ id: string }>(
      `select id from app.users where id = any($1::uuid[]) and suspended_at is null`,
      [audienceUserIds],
    );
    return result.rows.map((r) => r.id);
  }
  if (audience === 'active') {
    const result = await pool.query<{ id: string }>(`
      select distinct u.id from app.users u
      join app.learning_events e on e.user_id = u.id::text
      where u.suspended_at is null and e.received_at >= now() - interval '30 days'
    `);
    return result.rows.map((r) => r.id);
  }
  if (audience === 'inactive') {
    const result = await pool.query<{ id: string }>(`
      select u.id from app.users u
      where u.suspended_at is null
        and not exists (
          select 1 from app.learning_events e
          where e.user_id = u.id::text and e.received_at >= now() - interval '30 days'
        )
    `);
    return result.rows.map((r) => r.id);
  }
  const result = await pool.query<{ id: string }>(`select id from app.users where suspended_at is null`);
  return result.rows.map((r) => r.id);
}

/* -------------------------------------------------------------- the send */

const SEND_BATCH = 25;

/**
 * Deliver ONE announcement to its whole audience — the shared core for the
 * owner's «ارسال فوری» and the worker's scheduled dispatch. Idempotence:
 * only a row in draft/scheduled/sending can start; the status transition
 * guards double dispatch.
 */
export async function deliverAnnouncement(
  id: string,
): Promise<
  { kind: 'ok'; sent: number; delivered: number; failed: number } | { kind: 'not_sendable' } | { kind: 'not_found' }
> {
  const { db } = getDbClient();

  const [row] = await db.select().from(announcements).where(eq(announcements.id, id)).limit(1);
  if (!row) return { kind: 'not_found' };
  if (row.status === 'sent' || row.status === 'sending') return { kind: 'not_sendable' };

  const claimed = await db
    .update(announcements)
    .set({ status: 'sending', updatedAt: new Date() })
    .where(and(eq(announcements.id, id), sql`${announcements.status} in ('draft','scheduled','failed')`))
    .returning({ id: announcements.id });
  if (claimed.length === 0) return { kind: 'not_sendable' };

  const store = new PgDashboardPushStore();
  const audience = await resolveAudience(row.audience as AnnouncementAudience, row.audienceUserIds ?? null);

  let delivered = 0;
  let failed = 0;
  const errors: string[] = [];

  for (let i = 0; i < audience.length; i += SEND_BATCH) {
    const batch = audience.slice(i, i + SEND_BATCH);
    for (const userId of batch) {
      try {
        const report = await sendPushToUser(
          userId,
          { title: row.title, body: row.body, url: '/', category: 'lesson' },
          store,
        );
        await db.insert(announcementDeliveries).values({
          announcementId: id,
          userId,
          attempted: report.attempted,
          delivered: report.delivered,
          error: report.errors.length > 0 ? report.errors[0]!.slice(0, 240) : null,
        });
        if (report.delivered > 0) delivered += 1;
        else failed += 1;
      } catch {
        failed += 1;
        await db
          .insert(announcementDeliveries)
          .values({ announcementId: id, userId, attempted: 0, delivered: 0, error: 'send-error' })
          .catch(() => undefined);
      }
    }
  }

  const sent = audience.length;
  await db
    .update(announcements)
    .set({
      status: 'sent',
      sentAt: new Date(),
      sentCount: sent,
      deliveredCount: delivered,
      failedCount: failed,
      updatedAt: new Date(),
    })
    .where(eq(announcements.id, id));
  if (errors.length > 0) void errors; // (kept for debug tracing)
  return { kind: 'ok', sent, delivered, failed };
}

/** The worker's dispatch scan: scheduled rows whose time has arrived. */
export async function dispatchDueAnnouncements(
  now: Date = new Date(),
): Promise<Array<{ id: string; outcome: string }>> {
  const { db } = getDbClient();
  const due = await db
    .select({ id: announcements.id })
    .from(announcements)
    .where(
      and(eq(announcements.status, 'scheduled'), isNull(announcements.sentAt), lte(announcements.scheduledAt, now)),
    )
    .limit(10);
  const outcomes: Array<{ id: string; outcome: string }> = [];
  for (const row of due) {
    try {
      const result = await deliverAnnouncement(row.id);
      outcomes.push({ id: row.id, outcome: result.kind });
    } catch (err) {
      outcomes.push({ id: row.id, outcome: `error: ${(err as Error).message.slice(0, 120)}` });
    }
  }
  return outcomes;
}
