/**
 * HANASO — GET /api/dashboard/forecast (HOME-DASHBOARD CP-3, 2026-12-20).
 *
 * The upcoming-reviews forecast over the REAL FSRS dues (read-only —
 * never touches a schedule). The learner's own timezone draws the day
 * boundaries (learner_prefs, product default Asia/Tehran). Computed live
 * on every call: after each review the next read reflects it immediately.
 */
import { NextResponse } from 'next/server';

import { jsonEnvelope, requireLearner } from '@/lib/api/guard';
import { getLearnerPrefsStore } from '@/lib/poc/stores';
import { DEFAULT_LEARNER_TZ } from '@/modules/dashboard/day-law';
import { resolveReviewForecast } from '@/modules/dashboard/forecast';

export const dynamic = 'force-dynamic';

export async function GET(req: Request): Promise<NextResponse> {
  const guard = await requireLearner(req);
  if (!guard.ok) return guard.response;

  try {
    let timezone = DEFAULT_LEARNER_TZ;
    try {
      timezone = (await getLearnerPrefsStore().get(guard.userId)).timezone;
    } catch {
      /* a prefs outage falls back to the product default zone — honest */
    }
    const forecast = await resolveReviewForecast(guard.userId, timezone, new Date());
    return jsonEnvelope({ ok: true, data: forecast }, 200);
  } catch (err) {
    console.error('[dashboard/forecast] resolve failed', err);
    return jsonEnvelope(
      {
        ok: false,
        error: { code: 'dashboard/forecast_failed', message: 'محاسبهٔ پیش‌بینی مرورها ناموفق بود.' },
      } as never,
      500,
    );
  }
}
