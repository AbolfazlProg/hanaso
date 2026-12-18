/**
 * HANASO — GET /api/review/vocab/queue (VOCAB-SRS 2026-12-07).
 *
 * The word-level vocabulary queue: assessment-mode turns of ONE FSRS card per
 * word (coverage turns may be several per word; the due count is words).
 */
import { NextResponse } from 'next/server';

import { jsonEnvelope, requireLearner } from '@/lib/api/guard';
import { getVocabSrsStore } from '@/lib/poc/stores';
import { fail } from '@/modules/shared';

export const dynamic = 'force-dynamic';

export async function GET(req: Request): Promise<NextResponse> {
  const guard = await requireLearner(req);
  if (!guard.ok) return guard.response;

  const url = new URL(req.url);
  const limitRaw = url.searchParams.get('limit');
  let limit = 20;
  if (limitRaw !== null) {
    const n = Number(limitRaw);
    if (!Number.isInteger(n) || n < 1 || n > 50) {
      return jsonEnvelope(
        fail({
          code: 'vocab-review/invalid_limit',
          message: 'limit باید عددی صحیح بین ۱ تا ۵۰ باشد.',
          details: { limit: limitRaw },
        }),
        400,
      );
    }
    limit = n;
  }

  try {
    const store = getVocabSrsStore();
    const now = new Date();
    // REVIEW-STABILITY: ONE scan - the queue and the true due count come
    // from the same serveable set (previously two full table sweeps).
    const { entries: queue, dueCount } = await store.listDueQueueWithCount(guard.userId, now, limit);
    return jsonEnvelope(
      {
        ok: true,
        data: { system: 'vocab-srs', dueCount, queue },
      },
      200,
    );
  } catch (err) {
    console.error('[hanaso/vocab-review] queue read failed', err);
    return jsonEnvelope(
      fail({ code: 'vocab-review/queue_failed', message: 'خواندن صف مرور واژگان ناموفق بود — بعداً تلاش کنید.' }),
      500,
    );
  }
}
