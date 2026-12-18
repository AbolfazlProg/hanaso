/**
 * HANASO — POST /api/review/kanji/back (KANJI-ADAPTIVE-SRS 2026-12-19).
 *
 * The vocab back route's contract: the LEFT pull rewinds one card; position
 * 0 stays 0; the reveal resets (the card lands on its question face). Never
 * a grade, never a facet change.
 */
import { NextResponse } from 'next/server';

import { jsonEnvelope, requireLearner } from '@/lib/api/guard';
import { getKanjiSrsStore } from '@/lib/poc/stores';
import { fail } from '@/modules/shared';

export const dynamic = 'force-dynamic';

export async function POST(req: Request): Promise<NextResponse> {
  const guard = await requireLearner(req);
  if (!guard.ok) return guard.response;

  try {
    const store = getKanjiSrsStore();
    const session = await store.backSession(guard.userId, new Date());
    if (!session) {
      return jsonEnvelope(
        fail({ code: 'kanji-review/no_session', message: 'نشست مروری برای این کاربر وجود ندارد.' }),
        409,
      );
    }
    return jsonEnvelope(
      {
        ok: true,
        data: { position: session.position, remaining: Math.max(session.queue.length - session.position, 0) },
      },
      200,
    );
  } catch (err) {
    console.error('anaso/kanji-review] back failed', err);
    return jsonEnvelope(fail({ code: 'kanji-review/back_failed', message: 'بازگشت به کارت قبلی ناموفق بود.' }), 500);
  }
}
