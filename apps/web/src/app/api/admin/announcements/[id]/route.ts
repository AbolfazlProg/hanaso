/**
 * HANASO — GET/POST /api/admin/announcements/[id] (OWNER ADMIN PANEL 2026-12-27).
 *
 * GET  — one announcement (the preview/inspection read).
 * POST — { action: 'update', …fields } | { action: 'cancel' } |
 *        { action: 'send' }  — send is SENSITIVE: typed word «ارسال» +
 *        fresh gate; audited. Delivery runs synchronously (bounded batches).
 */
import { NextResponse } from 'next/server';

import { jsonEnvelope, readJson } from '@/lib/api/guard';
import { fail, ok } from '@/modules/shared';
import { adminRead, requireOwner } from '@/modules/admin/guard';
import { auditAdminAction, auditContextFromRequest } from '@/modules/admin/audit';
import {
  cancelAnnouncementSchedule,
  deliverAnnouncement,
  getAnnouncement,
  updateAnnouncement,
  validAnnouncementInput,
} from '@/modules/admin/services/announcements';

export const dynamic = 'force-dynamic';

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }): Promise<NextResponse> {
  const { id } = await params;
  return adminRead(req, async () => {
    const row = await getAnnouncement(id);
    if (!row) throw new Error('not_found');
    return row;
  });
}

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }): Promise<NextResponse> {
  const { id } = await params;

  const body = await readJson(req);
  if (!body.ok) return body.response;
  const raw = (typeof body.body === 'object' && body.body !== null ? body.body : {}) as Record<string, unknown>;
  const action = raw.action;

  if (action === 'update') {
    const guard = await requireOwner(req);
    if (!guard.ok) return guard.response;
    const valid = validAnnouncementInput(raw);
    if (!valid.ok) {
      return jsonEnvelope(fail({ code: 'admin/validation_failed', message: 'عنوان، متن یا مخاطب معتبر نیست.' }), 400);
    }
    let scheduledAt: Date | null = null;
    if (typeof raw.scheduledAt === 'string' && raw.scheduledAt.length > 0) {
      const parsed = new Date(raw.scheduledAt);
      if (Number.isNaN(parsed.getTime()) || parsed.getTime() <= Date.now() + 60_000) {
        return jsonEnvelope(fail({ code: 'admin/validation_failed', message: 'زمان ارسال باید در آینده باشد.' }), 400);
      }
      scheduledAt = parsed;
    }
    const updated = await updateAnnouncement(id, {
      title: valid.title,
      body: valid.body,
      audience: valid.audience,
      audienceUserIds: valid.audienceUserIds,
      scheduledAt,
    });
    if (!updated) {
      return jsonEnvelope(fail({ code: 'admin/not_editable', message: 'اطلاعیهٔ ارسال‌شده قابل ویرایش نیست.' }), 409);
    }
    await auditAdminAction(
      guard.ctx,
      'announcement.update',
      { type: 'announcement', id },
      {},
      auditContextFromRequest(req),
    );
    return jsonEnvelope(ok({ id, status: scheduledAt ? 'scheduled' : 'draft' }), 200);
  }

  if (action === 'cancel') {
    const guard = await requireOwner(req);
    if (!guard.ok) return guard.response;
    const cancelled = await cancelAnnouncementSchedule(id);
    if (!cancelled) {
      return jsonEnvelope(
        fail({ code: 'admin/not_cancelable', message: 'فقط اطلاعیهٔ زمان‌بندی‌شده قابل لغو است.' }),
        409,
      );
    }
    await auditAdminAction(
      guard.ctx,
      'announcement.cancel',
      { type: 'announcement', id },
      {},
      auditContextFromRequest(req),
    );
    return jsonEnvelope(ok({ id, status: 'draft' }), 200);
  }

  if (action === 'send') {
    // SENSITIVE — the typed word «ارسال» + a fresh gate
    const guard = await requireOwner(req, { confirm: 'announcement.send' });
    if (!guard.ok) return guard.response;

    const current = await getAnnouncement(id);
    if (!current) {
      return jsonEnvelope(fail({ code: 'admin/not_found', message: 'اطلاعیه پیدا نشد.' }), 404);
    }
    if (current.scheduledAt) {
      return jsonEnvelope(
        fail({
          code: 'admin/scheduled',
          message: 'این اطلاعیه زمان‌بندی شده است — برای ارسال فوری اول زمان‌بندی را لغو کنید.',
        }),
        409,
      );
    }

    try {
      const outcome = await deliverAnnouncement(id);
      if (outcome.kind === 'not_found') {
        return jsonEnvelope(fail({ code: 'admin/not_found', message: 'اطلاعیه پیدا نشد.' }), 404);
      }
      if (outcome.kind === 'not_sendable') {
        return jsonEnvelope(fail({ code: 'admin/not_sendable', message: 'این اطلاعیه قبلاً ارسال شده است.' }), 409);
      }
      await auditAdminAction(
        guard.ctx,
        'announcement.send',
        { type: 'announcement', id },
        { sent: outcome.sent, delivered: outcome.delivered, failed: outcome.failed },
        auditContextFromRequest(req),
      );
      return jsonEnvelope(ok(outcome), 200);
    } catch {
      return jsonEnvelope(fail({ code: 'admin/send_failed', message: 'ارسال اطلاعیه ناموفق بود.' }), 500);
    }
  }

  return jsonEnvelope(
    fail({ code: 'admin/validation_failed', message: 'عملیات مجاز نیست — update، cancel یا send.' }),
    400,
  );
}
