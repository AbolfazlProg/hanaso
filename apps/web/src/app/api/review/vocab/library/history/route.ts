/**
 * HANASO — GET /api/review/vocab/library/history (ROOT-FIX mission §۳ج).
 *
 * One word's per-facet review history — read-only (the kana history route's
 * contract verbatim). Never writes.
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
  const wordId = url.searchParams.get('wordId') ?? '';
  if (!wordId || wordId.length > 64) {
    return jsonEnvelope(
      fail({ code: 'vocab-library/invalid_word', message: 'wordId لازم است.' }),
      400,
    );
  }

  try {
    const history = await getVocabSrsStore().listCardHistory(guard.userId, wordId);
    return jsonEnvelope(
      {
        ok: true,
        data: {
          history: history.map((h) => ({
            facet: h.facet,
            rating: h.rating,
            reviewedAt: h.reviewedAt.toISOString(),
            dueAfter: h.dueAfter.toISOString(),
          })),
        },
      },
      200,
    );
  } catch (err) {
    console.error('[hanaso/vocab-library] history failed', err);
    return jsonEnvelope(
      fail({ code: 'vocab-library/history_failed', message: 'خواندن تاریخچهٔ مرور ناموفق بود.' }),
      500,
    );
  }
}
