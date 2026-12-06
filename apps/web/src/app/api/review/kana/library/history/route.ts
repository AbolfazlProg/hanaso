/**
 * HANASO — GET /api/review/kana/library/history (KANA-REVIEW-V9).
 *
 * The item-detail history feed (mission §5: «نمایش تاریخچهٔ مرور و وضعیت
 * مستقل ابعاد»): the learner's revlogs for ONE kana, newest first, with
 * per-row rating + due-after. Read-only, like every library path.
 *
 * Query: kanaId — required.
 */
import { NextResponse } from 'next/server';
import { z } from 'zod';

import { jsonEnvelope, requireLearner, validationFailed } from '@/lib/api/guard';
import { getKanaSrsStore } from '@/lib/poc/stores';
import { fail } from '@/modules/shared';

export const dynamic = 'force-dynamic';

const querySchema = z.object({ kanaId: z.string().min(1).max(64) });

export async function GET(req: Request): Promise<NextResponse> {
  const guard = await requireLearner(req);
  if (!guard.ok) return guard.response;

  const url = new URL(req.url);
  const parsed = querySchema.safeParse({ kanaId: url.searchParams.get('kanaId') ?? '' });
  if (!parsed.success) return validationFailed('kana-library-history', parsed.error.flatten());

  try {
    // The store's per-kana revlog reader (V9 — read-only, newest first).
    const store = getKanaSrsStore();
    const history = await store.listCardHistory(guard.userId, parsed.data.kanaId);
    return jsonEnvelope(
      {
        ok: true,
        data: {
          kanaId: parsed.data.kanaId,
          history: history
            .map((h) => ({
              dimension: h.dimension,
              rating: h.rating,
              reviewedAt: h.reviewedAt.toISOString(),
              dueAfter: h.dueAfter.toISOString(),
            }))
            .slice(0, 100),
        },
      },
      200,
    );
  } catch (err) {
    console.error('[hanaso/kana-library] history failed', err);
    return jsonEnvelope(fail({ code: 'kana-library/history_failed', message: 'خواندن تاریخچه ناموفق بود.' }), 500);
  }
}
