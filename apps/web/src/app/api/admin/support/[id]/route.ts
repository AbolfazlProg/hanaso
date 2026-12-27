/**
 * HANASO — POST /api/admin/support/[id] (OWNER ADMIN PANEL 2026-12-27).
 * { action: 'resolve', note } — closing a report: sensitive (typed word
 * «بستن» + fresh gate), audited, the report text never edited.
 */
import { NextResponse } from 'next/server';

import { jsonEnvelope, readJson } from '@/lib/api/guard';
import { fail, ok } from '@/modules/shared';
import { requireOwner } from '@/modules/admin/guard';
import { auditAdminAction, auditContextFromRequest } from '@/modules/admin/audit';
import { resolveSupportReport } from '@/modules/admin/services/support';

export const dynamic = 'force-dynamic';

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }): Promise<NextResponse> {
  const { id } = await params;

  const body = await readJson(req);
  if (!body.ok) return body.response;
  const raw = (typeof body.body === 'object' && body.body !== null ? body.body : {}) as Record<string, unknown>;

  if (raw.action !== 'resolve') {
    return jsonEnvelope(fail({ code: 'admin/validation_failed', message: 'عملیات مجاز نیست — resolve.' }), 400);
  }

  const guard = await requireOwner(req, { confirm: 'support.resolve' });
  if (!guard.ok) return guard.response;

  const outcome = await resolveSupportReport(id, typeof raw.note === 'string' ? raw.note : '');
  switch (outcome.kind) {
    case 'ok':
      await auditAdminAction(
        guard.ctx,
        'support.resolve',
        { type: 'support_report', id },
        {},
        auditContextFromRequest(req),
      );
      return jsonEnvelope(ok({ id, status: 'resolved' }), 200);
    case 'not_found':
      return jsonEnvelope(fail({ code: 'admin/not_found', message: 'گزارش پیدا نشد.' }), 404);
    case 'already':
      return jsonEnvelope(fail({ code: 'admin/already_resolved', message: 'این گزارش قبلاً بسته شده است.' }), 409);
    case 'invalid_note':
      return jsonEnvelope(
        fail({ code: 'admin/validation_failed', message: 'یادداشت بستن باید بین ۳ تا ۵۰۰ نویسه باشد.' }),
        400,
      );
  }
}
