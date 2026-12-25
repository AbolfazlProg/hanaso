/**
 * HANASO — POST /api/push/test (HOME-DASHBOARD CP-2).
 *
 * A REAL end-to-end send to the learner's own registered subscriptions —
 * the same transport the reminder job uses (no test shortcut, no fake
 * success: a browser receives a genuine web-push POST). This is the owner's
 * «یادآور نباید صرفاً یک دکمه ظاهری باشد» guarantee made testable.
 */
import { NextResponse } from 'next/server';

import { jsonEnvelope, requireLearner } from '@/lib/api/guard';
import { PgDashboardPushStore, sendPushToUser } from '@/modules/dashboard/push';
import { fa } from '@/messages/fa';

export const dynamic = 'force-dynamic';

export async function POST(req: Request): Promise<NextResponse> {
  const guard = await requireLearner(req);
  if (!guard.ok) return guard.response;

  try {
    /* CP25 — the TEST notification uses the FINAL production design: the
     * same rich payload the reminder job sends (the category icon + the
     * quick action + the vibration), so what the learner tests is EXACTLY
     * what production delivers. */
    const payload = {
      title: fa.push.testTitle,
      body: fa.push.testBody,
      url: '/review',
      category: 'reminder' as const,
      actions: [{ action: 'review-now', title: fa.push.testAction }],
      vibrate: [80, 40, 80],
      timestamp: Date.now(),
    };
    const report = await sendPushToUser(guard.userId, payload, new PgDashboardPushStore());
    if (report.attempted === 0) {
      return jsonEnvelope(
        {
          ok: false,
          error: { code: 'push/no_subscription', message: 'هیچ اعلان فعالی برای این حساب ثبت نشده است.' },
        } as never,
        404,
      );
    }
    return jsonEnvelope(
      { ok: true, data: { attempted: report.attempted, delivered: report.delivered, pruned: report.pruned.length } },
      200,
    );
  } catch (err) {
    console.error('[dashboard/push] test send failed', err);
    return jsonEnvelope(
      { ok: false, error: { code: 'push/test_failed', message: 'ارسال اعلان آزمایشی ناموفق بود.' } } as never,
      500,
    );
  }
}
