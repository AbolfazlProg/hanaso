/**
 * HANASO — POST /api/review/backfill (ROOT-FIX mission §۲, 2026-12-08).
 *
 * The controlled, idempotent enrollment backfill: walks the learner's
 * COMPLETED stations and enrolls the review cards those stations really
 * taught but that predate the live-enrollment builds (kana-srs / vocab-srs).
 * Re-running can never duplicate a card or touch an existing FSRS schedule
 * (the store enroll paths are onConflictDoNothing). Guests are refused.
 */
import { NextResponse } from 'next/server';

import { jsonEnvelope, requireLearner } from '@/lib/api/guard';
import { backfillReviewEnrollments } from '@/modules/review/backfill';
import { fail } from '@/modules/shared';

export const dynamic = 'force-dynamic';

export async function POST(req: Request): Promise<NextResponse> {
  const guard = await requireLearner(req);
  if (!guard.ok) return guard.response;

  try {
    const outcome = await backfillReviewEnrollments(guard.userId, new Date());
    return jsonEnvelope({ ok: true, data: outcome }, 200);
  } catch (err) {
    console.error('[hanaso/review] backfill failed', err);
    return jsonEnvelope(
      fail({ code: 'review/backfill_failed', message: 'بازپرکردن کارت‌های مرور ناموفق بود — بعداً تلاش کنید.' }),
      500,
    );
  }
}
