/**
 * HANASO — OWNER ADMIN PANEL support read model (2026-12-27).
 * «مدیریت اعلان‌ها و پشتیبانی»: the learners' problem reports with triage
 * state. The report TEXT is never edited — only statused (open → resolved
 * with an owner note), and every resolve is audited.
 */
import { desc, eq, sql } from 'drizzle-orm';

import { getDbClient } from '@/db/client';
import { supportReports } from '../../../../db/schema';

export interface AdminSupportReport {
  id: string;
  userId: string;
  username: string | null;
  page: string;
  description: string;
  tech: Record<string, unknown> | null;
  status: 'open' | 'resolved';
  resolvedAt: Date | null;
  resolutionNote: string | null;
  createdAt: Date;
}

export async function listSupportReports(options: {
  status?: 'open' | 'resolved' | 'all';
  limit?: number;
  offset?: number;
}): Promise<{ rows: AdminSupportReport[]; total: number; openCount: number }> {
  const { db } = getDbClient();
  const limit = Math.min(Math.max(options.limit ?? 25, 1), 100);
  const offset = Math.max(options.offset ?? 0, 0);
  const where =
    options.status === 'open' || options.status === 'resolved' ? eq(supportReports.status, options.status) : undefined;

  const rows = await db
    .select({
      id: supportReports.id,
      userId: supportReports.userId,
      page: supportReports.page,
      description: supportReports.description,
      tech: supportReports.tech,
      status: supportReports.status,
      resolvedAt: supportReports.resolvedAt,
      resolutionNote: supportReports.resolutionNote,
      createdAt: supportReports.createdAt,
      username: sql<
        string | null
      >`(select u.username from app.users u where u.id::text = ${supportReports.userId} limit 1)`,
    })
    .from(supportReports)
    .where(where)
    .orderBy(desc(supportReports.createdAt))
    .limit(limit)
    .offset(offset);

  const totals = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(supportReports)
    .where(where);
  const open = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(supportReports)
    .where(eq(supportReports.status, 'open'));

  return {
    rows: rows.map((r) => ({
      ...r,
      tech: (r.tech as Record<string, unknown> | null) ?? null,
      status: r.status as 'open' | 'resolved',
    })),
    total: totals[0]?.count ?? 0,
    openCount: open[0]?.count ?? 0,
  };
}

/** Resolve (close) one report with a note — audited by the caller. */
export async function resolveSupportReport(
  id: string,
  note: string,
): Promise<{ kind: 'ok' } | { kind: 'not_found' } | { kind: 'already' } | { kind: 'invalid_note' }> {
  const trimmed = note.trim();
  if (trimmed.length < 3 || trimmed.length > 500) return { kind: 'invalid_note' };
  const { db } = getDbClient();

  const [current] = await db
    .select({ status: supportReports.status })
    .from(supportReports)
    .where(eq(supportReports.id, id))
    .limit(1);
  if (!current) return { kind: 'not_found' };
  if (current.status === 'resolved') return { kind: 'already' };

  const updated = await db
    .update(supportReports)
    .set({ status: 'resolved', resolvedAt: new Date(), resolutionNote: trimmed })
    .where(eq(supportReports.id, id))
    .returning({ id: supportReports.id });
  return updated.length > 0 ? { kind: 'ok' } : { kind: 'not_found' };
}
