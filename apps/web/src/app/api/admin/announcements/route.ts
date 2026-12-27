/**
 * HANASO — GET/POST /api/admin/announcements (OWNER ADMIN PANEL 2026-12-27).
 * List + create. Create: draft by default; `scheduledAt` (ISO, future) →
 * scheduled (the worker dispatches it). Audited as announcement.create.
 */
import { NextResponse } from 'next/server';

import { jsonEnvelope, readJson } from '@/lib/api/guard';
import { fail, ok } from '@/modules/shared';
import { adminRead, requireOwner } from '@/modules/admin/guard';
import { auditAdminAction, auditContextFromRequest } from '@/modules/admin/audit';
import {
  createAnnouncement,
  listAnnouncements,
  validAnnouncementInput,
} from '@/modules/admin/services/announcements';

export const dynamic = 'force-dynamic';

export async function GET(req: Request): Promise<NextResponse> {
  const url = new URL(req.url);
  const limit = Number(url.searchParams.get('limit') ?? 25);
  const offset = Number(url.searchParams.get('offset') ?? 0);
  return adminRead(req, () =>
    listAnnouncements({
      limit: Number.isFinite(limit) ? limit : 25,
      offset: Number.isFinite(offset) ? offset : 0,
    }),
  );
}

export async function POST(req: Request): Promise<NextResponse> {
  const guard = await requireOwner(req);
  if (!guard.ok) return guard.response;

  const body = await readJson(req);
  if (!body.ok) return body.response;
  const raw = (typeof body.body === 'object' && body.body !== null ? body.body : {}) as Record<string, unknown>;

  const valid = validAnnouncementInput(raw);
  if (!valid.ok) {
    return jsonEnvelope(
      fail({
        code: 'admin/validation_failed',
        message: 'عنوان (۳ تا ۸۰ نویسه)، متن (۳ تا ۵۰۰ نویسه) و مخاطب معتبر لازم است.',
      }),
      400,
    );
  }

  let scheduledAt: Date | null = null;
  if (typeof raw.scheduledAt === 'string' && raw.scheduledAt.length > 0) {
    const parsed = new Date(raw.scheduledAt);
    if (Number.isNaN(parsed.getTime()) || parsed.getTime() <= Date.now() + 60_000) {
      return jsonEnvelope(
        fail({ code: 'admin/validation_failed', message: 'زمان ارسال باید در آینده باشد.' }),
        400,
      );
    }
    scheduledAt = parsed;
  }

  try {
    const id = await createAnnouncement({
      actorUserId: guard.ctx.userId,
      title: valid.title,
      body: valid.body,
      audience: valid.audience,
      audienceUserIds: valid.audienceUserIds,
      scheduledAt,
    });
    await auditAdminAction(
      guard.ctx,
      'announcement.create',
      { type: 'announcement', id },
      { audience: valid.audience, scheduled: Boolean(scheduledAt) },
      auditContextFromRequest(req),
    );
    return jsonEnvelope(ok({ id, status: scheduledAt ? 'scheduled' : 'draft' }), 201);
  } catch {
    return jsonEnvelope(fail({ code: 'admin/create_failed', message: 'ساخت اطلاعیه ناموفق بود.' }), 500);
  }
}
