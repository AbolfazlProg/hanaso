/**
 * HANASO — OWNER ADMIN PANEL suspension unit tests (2026-12-27) — the PURE
 * law surface. The real-SQL battery (suspend revokes sessions, the session
 * seam dies for suspended accounts, audit rows land) runs against actual
 * PostgreSQL in tests/integration-pg/owner-admin.spec.ts — a mock is never
 * a substitute for those paths.
 *
 * Pinned here:
 *  - reason validation (3..500 chars, trimmed — the mandatory Persian reason);
 *  - the early-exit guards: self-suspension, invalid reason, unknown id —
 *    none of them may touch the DB before answering;
 *  - the honest Persian messages for every outcome.
 */
import { describe, expect, it } from 'vitest';

const OWNER = '11111111-1111-4111-8111-111111111111';
const USER = '33333333-3333-4333-8333-333333333333';

import { suspendUser, suspensionMessage, unsuspendUser, validSuspensionReason } from '@/modules/admin/suspension';
import type { AdminContext } from '@/modules/admin/access';

const ctx: AdminContext = { userId: OWNER, sessionId: 'sess-1', role: 'owner', gateIssuedAtMs: Date.now() };

describe('reason validation', () => {
  it('accepts 3..500 chars after trim; rejects the rest', () => {
    expect(validSuspensionReason('  تخلف مکرر از قوانین  ')).toBe(true);
    expect(validSuspensionReason('ab')).toBe(false);
    expect(validSuspensionReason('   ')).toBe(false);
    expect(validSuspensionReason(null)).toBe(false);
    expect(validSuspensionReason(42)).toBe(false);
    expect(validSuspensionReason('x'.repeat(501))).toBe(false);
  });
});

describe('early-exit guards (validated BEFORE any DB work)', () => {
  it('self-suspension is refused with the honest message', async () => {
    const outcome = await suspendUser({ actor: ctx, targetUserId: OWNER, reason: 'اشتباه بود' });
    expect(outcome.kind).toBe('self');
    const msg = suspensionMessage(outcome);
    expect(msg.status).toBe(400);
    expect(msg.message).toBe('تعلیق حساب خودتان مجاز نیست.');
  });

  it('an invalid reason is refused before the user is even looked up', async () => {
    const outcome = await suspendUser({ actor: ctx, targetUserId: USER, reason: 'ab' });
    expect(outcome.kind).toBe('invalid_reason');
    expect(suspensionMessage(outcome).status).toBe(400);
  });

  it('a malformed target id answers not_found (never an SQL error)', async () => {
    const outcome = await suspendUser({ actor: ctx, targetUserId: 'not-a-uuid', reason: 'دلیل معتبر' });
    expect(outcome.kind).toBe('not_found');
    expect(suspensionMessage(outcome).status).toBe(404);
  });

  it('unsuspension has the same early-exit guards', async () => {
    expect((await unsuspendUser({ actor: ctx, targetUserId: OWNER })).kind).toBe('self');
    expect((await unsuspendUser({ actor: ctx, targetUserId: 'not-a-uuid' })).kind).toBe('not_found');
  });
});

describe('outcome messages (one honest Persian sentence each)', () => {
  it('every outcome maps to a status + message', () => {
    for (const kind of ['ok', 'not_found', 'self', 'invalid_reason', 'already_suspended', 'not_suspended'] as const) {
      const msg = suspensionMessage({ kind } as Parameters<typeof suspensionMessage>[0]);
      expect(msg.message.length).toBeGreaterThan(4);
      expect([200, 400, 404, 409]).toContain(msg.status);
    }
  });
});
