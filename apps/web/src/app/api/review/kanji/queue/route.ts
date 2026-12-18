/**
 * HANASO — GET /api/review/kanji/queue (KANJI-ADAPTIVE-SRS 2026-12-19).
 *
 * The kanji-level due queue: assessment-facet turns of ONE FSRS card per
 * kanji (rotation turns may be several per kanji; the due count is kanji).
 */
import { NextResponse } from 'next/server';

import { jsonEnvelope, requireLearner } from '@/lib/api/guard';
import { getKanjiSrsStore } from '@/lib/poc/stores';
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
          code: 'kanji-review/invalid_limit',
          message: 'limit باید عددی صحیح بین ۱ تا ۵۰ باشد.',
          details: { limit: limitRaw },
        }),
        400,
      );
    }
    limit = n;
  }

  try {
    const store = getKanjiSrsStore();
    const now = new Date();
    const { entries: queue, dueCount } = await store.listDueQueueWithCount(guard.userId, now, limit);
    return jsonEnvelope(
      {
        ok: true,
        data: { system: 'kanji-srs', dueCount, queue },
      },
      200,
    );
  } catch (err) {
    console.error('anaso/kanji-review] queue read failed', err);
    return jsonEnvelope(
      fail({ code: 'kanji-review/queue_failed', message: 'خواندن صف مرور کانجی ناموفق بود — بعداً تلاش کنید.' }),
      500,
    );
  }
}
