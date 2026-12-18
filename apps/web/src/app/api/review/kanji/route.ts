/**
 * HANASO — POST /api/review/kanji (owner mission 2026-12-14 «یک کارت اصلی،
 * یک FSRS»; KANJI-REVIEW 2026-12-18 — the three facets).
 *
 * The kanji review submit: ONE graded retrieval for the kanji's ONE review
 * card, measured by the served facet (meaning / reading / writing — the
 * Facet Selector's choice). Contract (the kana/vocab routes' law verbatim):
 *  - the rating advances the kanji's SINGLE FSRS card exactly once; Again
 *    moves it into Relearning — never a new card, never a second schedule;
 *  - the facet's performance row is recorded with the served facet's id;
 *  - idempotent on clientReviewId (a replayed submit returns the original
 *    outcome as a duplicate);
 *  - NO session writes live here: the ONE pinned review session
 *    (`review_all_sessions`) owns the queue/pointer/reveal for every content
 *    type; the client moves that pointer via /api/review/all.
 */
import { NextResponse } from 'next/server';
import { z } from 'zod';

import { jsonEnvelope, readJson, requireLearner, validationFailed } from '@/lib/api/guard';
import { getFsrsProfileStore, getKanjiSrsStore } from '@/lib/poc/stores';
import { fail } from '@/modules/shared';
import { recordLearningEvent } from '@/modules/curriculum/events';
import { isKanjiSrsMode } from '@/modules/kanji-srs/scheduler';

export const dynamic = 'force-dynamic';

const reviewInputSchema = z.object({
  kanjiId: z.string().min(1).max(64),
  mode: z.string().refine(isKanjiSrsMode, 'mode باید یکی از meaning/reading/writing باشد.'),
  rating: z.enum(['again', 'hard', 'good', 'easy']),
  clientReviewId: z.string().uuid(),
  recorded: z.boolean().optional(),
});

interface SubmitRow {
  kanjiId: string;
  mode: string;
  clientReviewId: string;
  outcome: 'applied' | 'duplicate' | 'unknown_kanji';
  dueAfter?: string;
  stateAfter?: number;
}

export async function POST(req: Request): Promise<NextResponse> {
  const guard = await requireLearner(req);
  if (!guard.ok) return guard.response;

  const body = await readJson(req);
  if (!body.ok) return body.response;

  const parsed = reviewInputSchema.safeParse(body.body);
  if (!parsed.success) return validationFailed('kanji-review', parsed.error.flatten());

  try {
    const store = getKanjiSrsStore();
    // the learner's personalization row — the engine instance for this submit
    // is built from it (the kana/vocab submit contract).
    const profile = await getFsrsProfileStore().get(guard.userId);
    const result = await store.submit(guard.userId, parsed.data, new Date(), profile);
    const row: SubmitRow = {
      kanjiId: result.kanjiId,
      mode: result.mode,
      clientReviewId: result.clientReviewId,
      outcome: result.outcome,
      ...(result.outcome !== 'unknown_kanji' ? { dueAfter: result.dueAfter, stateAfter: result.stateAfter } : {}),
    };
    recordLearningEvent(
      'kanji_review_logged',
      {
        kanji_id: result.kanjiId,
        mode: result.mode,
        rating: parsed.data.rating,
        outcome: result.outcome,
        ...(result.outcome === 'applied' ? { due_after: result.dueAfter } : {}),
      },
      guard.userId,
    );
    return jsonEnvelope(
      {
        ok: true,
        data: {
          submitted: 1,
          applied: row.outcome === 'applied' ? 1 : 0,
          duplicate: row.outcome === 'duplicate' ? 1 : 0,
          results: [row],
          dueAfter: row.dueAfter ?? null,
        },
      },
      200,
    );
  } catch (err) {
    console.error('[hanaso/kanji-review] submit failed', err);
    return jsonEnvelope(
      fail({ code: 'kanji-review/submit_failed', message: 'ثبت مرور کانجی ناموفق بود — بعداً تلاش کنید.' }),
      500,
    );
  }
}

export async function GET(): Promise<NextResponse> {
  return jsonEnvelope(fail({ code: 'kanji-review/method', message: 'از POST استفاده کن.' }), 405);
}
