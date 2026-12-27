/**
 * HANASO — GET/POST /api/admin/users/[id] (OWNER ADMIN PANEL 2026-12-27).
 *
 * GET  — the full profile read model (identity, sessions, progress, FSRS,
 *        events, suspension state — secrets never selected).
 * POST — { action: 'suspend', reason } | { action: 'unsuspend' }: the ONLY
 *        account mutation the owner holds; sensitive ⇒ typed confirmation
 *        word «تعلیق» / «رفع تعلیق» + fresh gate; audited in-transaction.
 */
import { NextResponse } from 'next/server';

import { jsonEnvelope, readJson } from '@/lib/api/guard';
import { fail, ok } from '@/modules/shared';
import { adminRead, requireOwner } from '@/modules/admin/guard';
import { auditContextFromRequest } from '@/modules/admin/audit';
import { getUserDetail } from '@/modules/admin/services/users';
import { suspensionMessage, suspendUser, unsuspendUser } from '@/modules/admin/suspension';
import type { SensitiveAction } from '@/modules/admin/access';

export const dynamic = 'force-dynamic';

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }): Promise<NextResponse> {
  const { id } = await params;
  return adminRead(req, async () => {
    const detail = await getUserDetail(id);
    if (!detail) throw new Error('not_found');
    return detail;
  });
}

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }): Promise<NextResponse> {
  const { id } = await params;
  const body = await readJson(req);
  if (!body.ok) return body.response;

  const parsed = (typeof body.body === 'object' && body.body !== null ? body.body : {}) as {
    action?: unknown;
    reason?: unknown;
  };

  if (parsed.action !== 'suspend' && parsed.action !== 'unsuspend') {
    return jsonEnvelope(
      fail({ code: 'admin/validation_failed', message: 'عملیات مجاز نیست — suspend یا unsuspend.' }),
      400,
    );
  }

  const confirm: SensitiveAction = parsed.action === 'suspend' ? 'user.suspend' : 'user.unsuspend';
  const guard = await requireOwner(req, { confirm });
  if (!guard.ok) return guard.response;

  const outcome =
    parsed.action === 'suspend'
      ? await suspendUser({
          actor: guard.ctx,
          targetUserId: id,
          reason: parsed.reason,
          request: auditContextFromRequest(req),
        })
      : await unsuspendUser({ actor: guard.ctx, targetUserId: id, request: auditContextFromRequest(req) });

  if (outcome.kind !== 'ok') {
    const msg = suspensionMessage(outcome);
    return jsonEnvelope(fail({ code: `admin/suspend_${outcome.kind}`, message: msg.message }), msg.status);
  }
  return jsonEnvelope(ok({ action: parsed.action, userId: id }), 200);
}
