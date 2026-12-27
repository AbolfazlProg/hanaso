/**
 * HANASO — OWNER ADMIN PANEL audit service (2026-12-27).
 *
 * The mission's accountability law: «تمام اقدامات مدیر در Audit Log ثبت
 * شوند». One append-only table (app.admin_audit_log) written by:
 *  - every owner MUTATION (inside the same DB transaction where the
 *    mutation itself is a DB write — an action cannot land un-logged);
 *  - every gate event (unlock success/failure, lock);
 *  - every DENIED attempt (suspension-relevant security signal).
 *
 * `details` carries ONLY non-secret facts (reasons, counts, ids). Never a
 * credential, an OTP, a token or key material — the panel never renders
 * those in the first place.
 */
import { desc, eq, and, gte, sql } from 'drizzle-orm';

import { getDbClient } from '@/db/client';
import { adminAuditLog } from '../../../db/schema';
import { deviceLabelFromUserAgent, ipPrefixOf } from '@/modules/auth/session';
import type { AdminContext, AdminRole } from './access';

/** The non-secret request facts an audit row stores. */
export interface AuditRequestContext {
  ipPrefix?: string | null;
  deviceLabel?: string | null;
}

/** Extract (privacy-truncated) request facts for the audit row. */
export function auditContextFromRequest(req: Request): AuditRequestContext {
  const forwarded = req.headers.get('x-forwarded-for');
  const ip = forwarded ? forwarded.split(',')[0]!.trim() : (req.headers.get('x-real-ip') ?? null);
  return { ipPrefix: ipPrefixOf(ip), deviceLabel: deviceLabelFromUserAgent(req.headers.get('user-agent')) };
}

export interface AdminAuditEntry {
  actorUserId: string;
  actorRole: AdminRole;
  action: string;
  targetType?: string | null;
  targetId?: string | null;
  details?: Record<string, unknown> | null;
  request?: AuditRequestContext | null;
}

/**
 * Append one audit row. NEVER throws upward from read paths — but mutation
 * paths await it INSIDE their transaction (the accountability guarantee).
 */
export async function recordAdminAudit(entry: AdminAuditEntry): Promise<void> {
  const { db } = getDbClient();
  await db.insert(adminAuditLog).values({
    actorUserId: entry.actorUserId,
    actorRole: entry.actorRole,
    action: entry.action,
    targetType: entry.targetType ?? null,
    targetId: entry.targetId ?? null,
    details: entry.details ?? null,
    ipPrefix: entry.request?.ipPrefix ?? null,
    deviceLabel: entry.request?.deviceLabel ?? null,
  });
}

/** Audit an event for an already-resolved admin context (mutation helper). */
export async function auditAdminAction(
  ctx: AdminContext,
  action: string,
  target: { type?: string; id?: string } = {},
  details: Record<string, unknown> = {},
  request: AuditRequestContext | null = null,
): Promise<void> {
  await recordAdminAudit({
    actorUserId: ctx.userId,
    actorRole: ctx.role,
    action,
    targetType: target.type ?? null,
    targetId: target.id ?? null,
    details: Object.keys(details).length > 0 ? details : null,
    request,
  });
}

export interface AdminAuditRow {
  id: string;
  actorUserId: string;
  actorRole: string;
  action: string;
  targetType: string | null;
  targetId: string | null;
  details: Record<string, unknown> | null;
  ipPrefix: string | null;
  deviceLabel: string | null;
  createdAt: Date;
}

/** The audit-log read model (panel «سلامت سیستم و امنیت» section). */
export async function listAdminAudit(options: {
  limit?: number;
  offset?: number;
  actionPrefix?: string;
  since?: Date;
  actorUserId?: string;
}): Promise<{ rows: AdminAuditRow[]; total: number }> {
  const limit = Math.min(Math.max(options.limit ?? 50, 1), 200);
  const offset = Math.max(options.offset ?? 0, 0);
  const { db } = getDbClient();

  const conditions = [];
  if (options.actionPrefix) conditions.push(sql`${adminAuditLog.action} like ${options.actionPrefix + '%'}`);
  if (options.since) conditions.push(gte(adminAuditLog.createdAt, options.since));
  if (options.actorUserId) conditions.push(eq(adminAuditLog.actorUserId, options.actorUserId));
  const where = conditions.length > 0 ? and(...conditions) : undefined;

  const rows = await db
    .select({
      id: adminAuditLog.id,
      actorUserId: adminAuditLog.actorUserId,
      actorRole: adminAuditLog.actorRole,
      action: adminAuditLog.action,
      targetType: adminAuditLog.targetType,
      targetId: adminAuditLog.targetId,
      details: adminAuditLog.details,
      ipPrefix: adminAuditLog.ipPrefix,
      deviceLabel: adminAuditLog.deviceLabel,
      createdAt: adminAuditLog.createdAt,
    })
    .from(adminAuditLog)
    .where(where)
    .orderBy(desc(adminAuditLog.createdAt))
    .limit(limit)
    .offset(offset);

  const totals = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(adminAuditLog)
    .where(where);
  const count = totals[0]?.count ?? 0;

  return {
    rows: rows.map((r) => ({ ...r, details: (r.details as Record<string, unknown> | null) ?? null })),
    total: Number(count),
  };
}

/** The audit action-name vocabulary the panel renders (fa labels). */
export const AUDIT_ACTION_LABELS: Record<string, string> = {
  'gate.unlock': 'ورود دومرحله‌ای پنل',
  'gate.unlock_failed': 'تلاش ناموفق ورود پنل',
  'gate.lock': 'خروج از پنل (قفل دروازه)',
  'gate.denied': 'دسترسی ردشده به پنل',
  'user.suspend': 'تعلیق حساب کاربر',
  'user.unsuspend': 'رفع تعلیق حساب',
  'announcement.create': 'ساخت اطلاعیه',
  'announcement.update': 'ویرایش اطلاعیه',
  'announcement.send': 'ارسال اطلاعیه',
  'announcement.cancel': 'لغو اطلاعیه زمان‌بندی‌شده',
  'support.resolve': 'بستن گزارش پشتیبانی',
};
