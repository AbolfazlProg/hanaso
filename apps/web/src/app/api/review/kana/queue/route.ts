/**
 * HANASO — GET /api/review/kana/queue (KANA-SRS 2026-12-05).
 *
 * The new kana review queue: per-dimension due slices, focus-first within the
 * same due instant. The FIRST call also runs the one-time legacy migration
 * (fsrs_cards kn rows → kana_srs_cards — progress preserved) so an existing
 * learner's kana reviews continue where the old system left them.
 *
 * Contract:
 *  - private: valid `hanaso_lid` session cookie; guest → 401
 *  - `?limit=` 1..50 (default 20)
 *  - response data: { system:'kana-srs', dueCount, queue:[{kanaId, dimension, dueAt, isFocus}] }
 *  - enrollment is NOT this route's job — station completion enrolls (see
 *    the station route's kana-srs hook); the queue only serves what exists
 */
import { NextResponse } from 'next/server';

import { jsonEnvelope, requireLearner } from '@/lib/api/guard';
import { getKanaSrsStore } from '@/lib/poc/stores';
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
          code: 'kana-review/invalid_limit',
          message: 'limit باید عددی صحیح بین ۱ تا ۵۰ باشد.',
          details: { limit: limitRaw },
        }),
        400,
      );
    }
    limit = n;
  }

  try {
    const store = getKanaSrsStore();
    const now = new Date();
    // One-time legacy carry (idempotent; retired rows never re-migrate).
    const migration = await store.migrateLegacyKanaCards(guard.userId, now);
    // REVIEW-STABILITY: ONE scan - the queue and the TRUE (uncapped) due
    // count come from the same table read (previously two full sweeps).
    const { entries: queue, dueCount } = await store.listDueQueueWithCount(guard.userId, now, limit);
    return jsonEnvelope(
      {
        ok: true,
        data: {
          system: 'kana-srs',
          migrated: migration.migrated.length,
          dueCount,
          queue,
        },
      },
      200,
    );
  } catch (err) {
    console.error('[hanaso/kana-review] queue read failed', err);
    return jsonEnvelope(
      fail({ code: 'kana-review/queue_failed', message: 'خواندن صف مرور کانا ناموفق بود — بعداً تلاش کنید.' }),
      500,
    );
  }
}
