/**
 * HANASO — OWNER ADMIN PANEL users read model (2026-12-27).
 *
 * Search + profile facts for «مدیریت کاربران»: registration, last activity,
 * educational progress, review/FSRS state, login methods and live sessions.
 * Privacy laws:
 *  - identities/sessions expose ONLY method + coarse device + truncated IP
 *    (the storage floor) — NEVER credential hashes, lookup keys or tokens;
 *  - OTP codes are never selected anywhere (they only ever live as scrypt
 *    hashes; the panel counts rows, it never reads bodies);
 *  - suspension is displayed with its reason + actor (the owner wrote it).
 */
import { and, desc, eq, ilike, or, sql } from 'drizzle-orm';

import { getDbClient } from '@/db/client';
import {
  authIdentities,
  learningEvents,
  pushSubscriptions,
  sessions,
  stationProgress,
  users,
} from '../../../../db/schema';

export interface AdminUserRow {
  id: string;
  username: string | null;
  displayName: string | null;
  email: string | null;
  emailVerified: boolean;
  createdAt: Date;
  suspendedAt: Date | null;
  suspensionReason: string | null;
  lastActivityAt: Date | null;
}

export async function listUsers(options: {
  q?: string;
  status?: 'active' | 'suspended' | 'all';
  limit?: number;
  offset?: number;
}): Promise<{ rows: AdminUserRow[]; total: number }> {
  const { db } = getDbClient();
  const limit = Math.min(Math.max(options.limit ?? 25, 1), 100);
  const offset = Math.max(options.offset ?? 0, 0);

  const conditions = [];
  if (options.q && options.q.trim().length > 0) {
    const needle = `%${options.q.trim()}%`;
    // users.id is uuid — cast to text before the ilike (uuid ~~* has no operator)
    conditions.push(
      or(
        ilike(users.username, needle),
        ilike(users.email, needle),
        ilike(users.displayName, needle),
        ilike(sql`${users.id}::text`, needle),
      ),
    );
  }
  if (options.status === 'suspended') conditions.push(sql`${users.suspendedAt} is not null`);
  if (options.status === 'active') conditions.push(sql`${users.suspendedAt} is null`);
  const where = conditions.length > 0 ? and(...conditions) : undefined;

  const rows = await db
    .select({
      id: users.id,
      username: users.username,
      displayName: users.displayName,
      email: users.email,
      emailVerifiedAt: users.emailVerifiedAt,
      createdAt: users.createdAt,
      suspendedAt: users.suspendedAt,
      suspensionReason: users.suspensionReason,
      lastActivityAt: sql<Date | null>`(
        select max(e.received_at) from app.learning_events e where e.user_id = ${users.id}::text
      )`,
    })
    .from(users)
    .where(where)
    .orderBy(desc(users.createdAt))
    .limit(limit)
    .offset(offset);

  const totalRows = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(users)
    .where(where);
  const total = totalRows[0]?.count ?? 0;

  return {
    rows: rows.map((r) => ({
      id: r.id,
      username: r.username,
      displayName: r.displayName,
      email: r.email,
      emailVerified: r.emailVerifiedAt !== null,
      createdAt: r.createdAt,
      suspendedAt: r.suspendedAt,
      suspensionReason: r.suspensionReason,
      lastActivityAt: r.lastActivityAt,
    })),
    total,
  };
}

export interface AdminUserDetail extends AdminUserRow {
  identities: Array<{ provider: string; verifiedAt: Date | null; lastUsedAt: Date | null; disabled: boolean }>;
  sessions: Array<{
    method: string | null;
    deviceLabel: string | null;
    ipPrefix: string | null;
    createdAt: Date;
    lastSeenAt: Date;
    expiresAt: Date;
  }>;
  progress: {
    stations: Record<string, number>; // status → count
    chapters: Record<string, number>; // status → count
    practiceSessions: number;
  };
  reviews: {
    vocab: number;
    kana: number;
    kanji: number;
    grammar: number;
    idiom: number;
    legacyFsrs: number;
    lastReviewAt: Date | null;
  };
  pushSubscriptions: number;
  recentEvents: Array<{ name: string; occurredAt: Date }>;
}

export async function getUserDetail(userId: string): Promise<AdminUserDetail | null> {
  const { db } = getDbClient();

  const [user] = await db
    .select({
      id: users.id,
      username: users.username,
      displayName: users.displayName,
      email: users.email,
      emailVerifiedAt: users.emailVerifiedAt,
      createdAt: users.createdAt,
      suspendedAt: users.suspendedAt,
      suspensionReason: users.suspensionReason,
    })
    .from(users)
    .where(eq(users.id, userId))
    .limit(1);
  if (!user) return null;

  const identities = await db
    .select({
      provider: authIdentities.provider,
      verifiedAt: authIdentities.verifiedAt,
      lastUsedAt: authIdentities.lastUsedAt,
      disabledAt: authIdentities.disabledAt,
    })
    .from(authIdentities)
    .where(eq(authIdentities.userId, userId));

  const liveSessions = await db
    .select({
      method: sessions.method,
      deviceLabel: sessions.deviceLabel,
      ipPrefix: sessions.ipPrefix,
      createdAt: sessions.createdAt,
      lastSeenAt: sessions.lastSeenAt,
      expiresAt: sessions.expiresAt,
    })
    .from(sessions)
    .where(and(eq(sessions.userId, userId), sql`${sessions.revokedAt} is null`, sql`${sessions.expiresAt} > now()`))
    .orderBy(desc(sessions.lastSeenAt))
    .limit(20);

  const stationRows = await db
    .select({ status: stationProgress.status, count: sql<number>`count(*)::int` })
    .from(stationProgress)
    .where(eq(stationProgress.userId, userId))
    .groupBy(stationProgress.status);
  const stations: Record<string, number> = {};
  for (const row of stationRows) stations[row.status] = Number(row.count);

  const chapterRows = await db
    .select({ status: sql<string>`status`, count: sql<number>`count(*)::int` })
    .from(sql`app.chapter_progress`)
    .where(sql`user_id = ${userId}`)
    .groupBy(sql`status`);
  const chapters: Record<string, number> = {};
  for (const row of chapterRows) chapters[row.status] = Number(row.count);

  const practiceRow = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(sql`app.practice_sessions`)
    .where(sql`user_id = ${userId} and completed_at is not null`);

  const counts = await db
    .select({
      vocab: sql<number>`(select count(*)::int from app.vocab_srs_revlogs where user_id = ${userId})`,
      kana: sql<number>`(select count(*)::int from app.kana_srs_revlogs where user_id = ${userId})`,
      kanji: sql<number>`(select count(*)::int from app.kanji_srs_revlogs where user_id = ${userId})`,
      grammar: sql<number>`(select count(*)::int from app.grammar_srs_revlogs where user_id = ${userId})`,
      idiom: sql<number>`(select count(*)::int from app.idiom_srs_revlogs where user_id = ${userId})`,
      legacyFsrs: sql<number>`(select count(*)::int from app.fsrs_revlogs where user_id = ${userId})`,
      lastReviewAt: sql<Date | null>`(
        select greatest(
          greatest(coalesce((select max(reviewed_at) from app.vocab_srs_revlogs where user_id = ${userId}), timestamptz 'epoch')),
          greatest(coalesce((select max(reviewed_at) from app.kana_srs_revlogs where user_id = ${userId}), timestamptz 'epoch')),
          greatest(coalesce((select max(reviewed_at) from app.kanji_srs_revlogs where user_id = ${userId}), timestamptz 'epoch')),
          greatest(coalesce((select max(reviewed_at) from app.grammar_srs_revlogs where user_id = ${userId}), timestamptz 'epoch')),
          coalesce((select max(reviewed_at) from app.idiom_srs_revlogs where user_id = ${userId}), timestamptz 'epoch')
        )
      )`,
    })
    .from(users)
    .where(eq(users.id, userId))
    .limit(1);

  const [subRow] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(pushSubscriptions)
    .where(eq(pushSubscriptions.userId, userId));

  const events = await db
    .select({ name: learningEvents.name, occurredAt: learningEvents.occurredAt })
    .from(learningEvents)
    .where(eq(learningEvents.userId, userId))
    .orderBy(desc(learningEvents.occurredAt))
    .limit(20);

  return {
    id: user.id,
    username: user.username,
    displayName: user.displayName,
    email: user.email,
    emailVerified: user.emailVerifiedAt !== null,
    createdAt: user.createdAt,
    suspendedAt: user.suspendedAt,
    suspensionReason: user.suspensionReason,
    lastActivityAt: events[0]?.occurredAt ?? null,
    identities: identities.map((i) => ({
      provider: i.provider,
      verifiedAt: i.verifiedAt,
      lastUsedAt: i.lastUsedAt,
      disabled: i.disabledAt !== null,
    })),
    sessions: liveSessions,
    progress: { stations, chapters, practiceSessions: Number(practiceRow[0]?.count ?? 0) },
    reviews: {
      vocab: Number(counts[0]?.vocab ?? 0),
      kana: Number(counts[0]?.kana ?? 0),
      kanji: Number(counts[0]?.kanji ?? 0),
      grammar: Number(counts[0]?.grammar ?? 0),
      idiom: Number(counts[0]?.idiom ?? 0),
      legacyFsrs: Number(counts[0]?.legacyFsrs ?? 0),
      lastReviewAt: counts[0]?.lastReviewAt ?? null,
    },
    pushSubscriptions: Number(subRow?.count ?? 0),
    recentEvents: events,
  };
}
