/**
 * HANASO — OWNER ADMIN PANEL account suspension (2026-12-27).
 *
 * The mission's explicit scope: «امکان تعلیق حساب با ثبت دلیل و Audit Log»
 * — and the counter-law «اطلاعات و Progress کاربران را دست‌کاری یا Reset
 * نکن». Suspension therefore:
 *
 *  - stamps app.users.suspended_at + suspension_reason (mandatory Persian
 *    reason, 3..500 chars) and revokes EVERY live session of the account —
 *    access dies immediately (login paths are blocked by the same columns);
 *  - NEVER touches progress/FSRS/events rows — unsuspension restores
 *    access with everything intact;
 *  - runs the state change + the audit row in ONE transaction (an action
 *    can never land un-audited);
 *  - refuses self-suspension (the owner locking themselves out).
 */
import { and, eq, isNull } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';

import { getDbClient } from '@/db/client';
import { adminAuditLog, sessions, users } from '../../../db/schema';
import { usingDbTransactions } from '@/db/transactions';
import type { AdminContext } from './access';
import type { AuditRequestContext } from './audit';

export interface SuspensionInput {
  actor: AdminContext;
  targetUserId: string;
  reason?: unknown;
  request?: AuditRequestContext | null;
}

export type SuspensionOutcome =
  | { kind: 'ok' }
  | { kind: 'not_found' }
  | { kind: 'self' }
  | { kind: 'invalid_reason' }
  | { kind: 'already_suspended' }
  | { kind: 'not_suspended' };

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Persian reason: 3..500 chars after trim. */
export function validSuspensionReason(reason: unknown): reason is string {
  if (typeof reason !== 'string') return false;
  const trimmed = reason.trim();
  return trimmed.length >= 3 && trimmed.length <= 500;
}

async function suspendInTx(tx: NodePgDatabase, input: SuspensionInput): Promise<SuspensionOutcome> {
  const reason = (input.reason as string).trim();

  const target = await tx
    .select({ id: users.id, suspendedAt: users.suspendedAt })
    .from(users)
    .where(eq(users.id, input.targetUserId))
    .limit(1);
  if (target.length === 0) return { kind: 'not_found' };
  if (target[0]!.suspendedAt !== null) return { kind: 'already_suspended' };

  await tx
    .update(users)
    .set({ suspendedAt: new Date(), suspensionReason: reason, updatedAt: new Date() })
    .where(eq(users.id, input.targetUserId));

  // kill every live session of the account (access dies NOW)
  await tx
    .update(sessions)
    .set({ revokedAt: new Date() })
    .where(and(eq(sessions.userId, input.targetUserId), isNull(sessions.revokedAt)));

  // the audit row rides the SAME transaction (accountability law)
  await tx.insert(adminAuditLog).values({
    actorUserId: input.actor.userId,
    actorRole: input.actor.role,
    action: 'user.suspend',
    targetType: 'user',
    targetId: input.targetUserId,
    details: { reason },
    ipPrefix: input.request?.ipPrefix ?? null,
    deviceLabel: input.request?.deviceLabel ?? null,
  });
  return { kind: 'ok' };
}

async function unsuspendInTx(
  tx: NodePgDatabase,
  input: { actor: AdminContext; targetUserId: string; request?: AuditRequestContext | null },
): Promise<SuspensionOutcome> {
  const target = await tx
    .select({ id: users.id, suspendedAt: users.suspendedAt })
    .from(users)
    .where(eq(users.id, input.targetUserId))
    .limit(1);
  if (target.length === 0) return { kind: 'not_found' };
  if (target[0]!.suspendedAt === null) return { kind: 'not_suspended' };

  await tx
    .update(users)
    .set({ suspendedAt: null, suspensionReason: null, updatedAt: new Date() })
    .where(eq(users.id, input.targetUserId));

  await tx.insert(adminAuditLog).values({
    actorUserId: input.actor.userId,
    actorRole: input.actor.role,
    action: 'user.unsuspend',
    targetType: 'user',
    targetId: input.targetUserId,
    ipPrefix: input.request?.ipPrefix ?? null,
    deviceLabel: input.request?.deviceLabel ?? null,
  });
  return { kind: 'ok' };
}

/**
 * Suspend one account (access-only). Sessions revoked, progress untouched,
 * reason + actor recorded in the same transaction as the audit row.
 */
export async function suspendUser(input: SuspensionInput): Promise<SuspensionOutcome> {
  if (!UUID_RE.test(input.targetUserId)) return { kind: 'not_found' };
  if (input.targetUserId === input.actor.userId) return { kind: 'self' };
  if (!validSuspensionReason(input.reason)) return { kind: 'invalid_reason' };

  const { db } = getDbClient();
  if (usingDbTransactions()) {
    return db.transaction((tx) => suspendInTx(tx, input));
  }
  return suspendInTx(db, input);
}

/**
 * Lift a suspension — columns cleared, sessions STAY revoked (the user
 * signs in fresh); progress was never touched.
 */
export async function unsuspendUser(input: {
  actor: AdminContext;
  targetUserId: string;
  request?: AuditRequestContext | null;
}): Promise<SuspensionOutcome> {
  if (!UUID_RE.test(input.targetUserId)) return { kind: 'not_found' };
  if (input.targetUserId === input.actor.userId) return { kind: 'self' };

  const { db } = getDbClient();
  if (usingDbTransactions()) {
    return db.transaction((tx) => unsuspendInTx(tx, input));
  }
  return unsuspendInTx(db, input);
}

/**
 * The honest Persian message for each outcome (the routes answer with
 * exactly one sentence — never internals).
 */
export function suspensionMessage(outcome: SuspensionOutcome): { status: number; message: string } {
  switch (outcome.kind) {
    case 'ok':
      return { status: 200, message: 'انجام شد.' };
    case 'not_found':
      return { status: 404, message: 'کاربر یافت نشد.' };
    case 'self':
      return { status: 400, message: 'تعلیق حساب خودتان مجاز نیست.' };
    case 'invalid_reason':
      return { status: 400, message: 'دلیل تعلیق باید بین ۳ تا ۵۰۰ نویسه باشد.' };
    case 'already_suspended':
      return { status: 409, message: 'این حساب از قبل تعلیق شده است.' };
    case 'not_suspended':
      return { status: 409, message: 'این حساب تعلیق نشده است.' };
  }
}
