/**
 * HANASO — POST /api/push/test (HOME-DASHBOARD CP-2;
 * account-security-push-email CP2 — the abuse ladder).
 *
 * A REAL end-to-end send to the learner's OWN registered subscriptions —
 * the same transport the reminder job uses (no test shortcut, no fake
 * success: a browser receives a genuine web-push POST). This is the owner's
 * «یادآور نباید صرفاً یک دکمه ظاهری باشد» guarantee made testable.
 *
 * CP2 — the notification system must be protected from the SERVER, not
 * from a disabled button in the client:
 *  - the send is ALWAYS authenticated (requireLearner) — a robot without
 *    a session gets the canonical 401;
 *  - the payload is SERVER-AUTHORED (fa copy + the production category
 *    design) — a user can never aim arbitrary text at any screen;
 *  - the quota ladder (DB ledger, restart-surviving): per user 1 / 10s
 *    (dedup of double-taps and scripted bursts) AND 3 / hour AND 10 / day;
 *    per IP 10 / hour (a shared-IP script cannot farm N accounts);
 *  - honest limits — a real learner tapping «ارسال اعلان آزمایشی» twice
 *    in a row sees a calm Persian message, never a lockout of anything
 *    else; the 429 carries the same envelope shape as every API;
 *  - the send itself is bounded: concurrency-capped, dead endpoints
 *    pruned, a failing push service trips a 60s circuit breaker instead of
 *    burning retries (see sendPushToUser).
 */
import { NextResponse } from 'next/server';

import { jsonEnvelope, requireLearner } from '@/lib/api/guard';
import { clientContext } from '@/lib/auth/api';
import { RATE_BUCKETS, recordRateEvent, tooManyEvents } from '@/modules/auth/rate-limit';
import { PgDashboardPushStore, sendPushToUser } from '@/modules/dashboard/push';
import { fa } from '@/messages/fa';

export const dynamic = 'force-dynamic';

/** CP2 — the ladder. Every limit answers 429 with the SAME calm sentence. */
const TOO_MANY_MESSAGE = 'به دلیل درخواست‌های زیاد، کمی صبر کن و دوباره تلاش کن.';

function tooMany(): NextResponse {
  return jsonEnvelope(
    { ok: false, error: { code: 'push/rate_limited', message: TOO_MANY_MESSAGE } } as never,
    429,
  );
}

export async function POST(req: Request): Promise<NextResponse> {
  const guard = await requireLearner(req);
  if (!guard.ok) return guard.response;

  try {
    /* ---- CP2 — the quota ladder (user + IP, sliding DB windows) ---- */
    const { ipPrefix } = clientContext(req);
    const userBucket = `${RATE_BUCKETS.pushTestUser}:${guard.userId}`;
    const ipBucket = `${RATE_BUCKETS.pushTestIp}:${ipPrefix ?? 'unknown'}`;
    if (
      (await tooManyEvents(userBucket, 10_000, 1)) || // dedup: 1 / 10s
      (await tooManyEvents(userBucket, 3_600_000, 3)) || // 3 / hour
      (await tooManyEvents(userBucket, 86_400_000, 10)) || // 10 / day
      (await tooManyEvents(ipBucket, 3_600_000, 10)) // 10 / hour per IP
    ) {
      return tooMany();
    }
    await recordRateEvent(userBucket);
    await recordRateEvent(ipBucket);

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
    if (report.attempted === 0 && report.skippedByBreaker === 0) {
      return jsonEnvelope(
        {
          ok: false,
          error: { code: 'push/no_subscription', message: 'هیچ اعلان فعالی برای این حساب ثبت نشده است.' },
        } as never,
        404,
      );
    }
    return jsonEnvelope(
      {
        ok: true,
        data: {
          attempted: report.attempted,
          delivered: report.delivered,
          pruned: report.pruned.length,
          skipped: report.skippedByBreaker,
        },
      },
      200,
    );
  } catch (err) {
    console.error('[dashboard/push] test send failed', err);
    return jsonEnvelope(
      { ok: false, error: { code: 'push/test_failed', message: 'ارسال اعلان آزمایشی ناموفق بود.' } as never },
      500,
    );
  }
}
