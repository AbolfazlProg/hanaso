/**
 * HANASO — POST/DELETE /api/push/subscribe (HOME-DASHBOARD CP-2).
 *
 * The learner's Web-Push subscription lifecycle:
 *  - POST saves/upserts the browser subscription (endpoint UNIQUE — the
 *    same browser never duplicates; a key rotation updates the row);
 *  - DELETE removes it — the CANCEL law: after this no reminder can reach
 *    that browser (the settings UI's «خاموش‌کردن اعلان‌ها»).
 */
import { NextResponse } from 'next/server';
import { z } from 'zod';

import { jsonEnvelope, readJson, requireLearner, validationFailed } from '@/lib/api/guard';
import { PgDashboardPushStore } from '@/modules/dashboard/push';

export const dynamic = 'force-dynamic';

const subscribeSchema = z.object({
  endpoint: z.string().url().max(2048),
  keys: z.object({
    p256dh: z.string().min(1).max(512),
    auth: z.string().min(1).max(512),
  }),
});

export async function POST(req: Request): Promise<NextResponse> {
  const guard = await requireLearner(req);
  if (!guard.ok) return guard.response;

  const body = await readJson(req);
  if (!body.ok) return body.response;

  const parsed = subscribeSchema.safeParse(body.body);
  if (!parsed.success) return validationFailed('push-subscribe', parsed.error.flatten());

  try {
    const store = new PgDashboardPushStore();
    await store.saveSubscription(
      guard.userId,
      { endpoint: parsed.data.endpoint, p256dh: parsed.data.keys.p256dh, auth: parsed.data.keys.auth },
      req.headers.get('user-agent'),
      new Date(),
    );
    return jsonEnvelope({ ok: true, data: { saved: true } }, 200);
  } catch (err) {
    console.error('[dashboard/push] subscribe failed', err);
    return jsonEnvelope(
      { ok: false, error: { code: 'push/subscribe_failed', message: 'ثبت اعلان ناموفق بود.' } } as never,
      500,
    );
  }
}

export async function DELETE(req: Request): Promise<NextResponse> {
  const guard = await requireLearner(req);
  if (!guard.ok) return guard.response;

  const body = await readJson(req);
  if (!body.ok) return body.response;

  const parsed = z.object({ endpoint: z.string().url().max(2048) }).safeParse(body.body);
  if (!parsed.success) return validationFailed('push-unsubscribe', parsed.error.flatten());

  try {
    const store = new PgDashboardPushStore();
    const removed = await store.removeSubscription(guard.userId, parsed.data.endpoint);
    return jsonEnvelope({ ok: true, data: { removed } }, 200);
  } catch (err) {
    console.error('[dashboard/push] unsubscribe failed', err);
    return jsonEnvelope(
      { ok: false, error: { code: 'push/unsubscribe_failed', message: 'لغو اعلان ناموفق بود.' } } as never,
      500,
    );
  }
}
