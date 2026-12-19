/**
 * HANASO — POST /api/review/idiom (IDIOM-REVIEW mission 2026-12-19: the
 * adaptive idiom review — «یک اصطلاح، یک Review Item، دو وجه، یک FSRS»).
 *
 * The idiom review submit: ONE graded retrieval for the idiom's ONE review
 * card, measured by the served face (ja-meaning / meaning-ja — the Face
 * Selector's choice). Contract (the kana/vocab/kanji/grammar routes' law
 * verbatim):
 *  - the rating advances the idiom's SINGLE FSRS card exactly once; Again
 *    moves it into Relearning — never a new card, never a second schedule;
 *  - the SERVED face's performance row is recorded with the face's id (the
 *    faces are sub-information of the one card — no face ever carries an
 *    independent schedule);
 *  - idempotent on clientReviewId (a replayed submit returns the original
 *    outcome as a duplicate);
 *  - NO session writes live here: the ONE pinned review session
 *    (`review_all_sessions`) owns the queue/pointer/reveal for every content
 *    type; the client moves that pointer via /api/review/all. A SKIP never
 *    reaches this route — it is a pure queue move with no FSRS write.
 */
import { NextResponse } from 'next/server';
import { z } from 'zod';

import { jsonEnvelope, readJson, requireLearner, validationFailed } from '@/lib/api/guard';
import { getFsrsProfileStore, getIdiomSrsStore } from '@/lib/poc/stores';
import { fail } from '@/modules/shared';
import { recordLearningEvent } from '@/modules/curriculum/events';
import { isIdiomSrsMode } from '@/modules/idiom-srs/scheduler';

export const dynamic = 'force-dynamic';

const reviewInputSchema = z.object({
  idiomId: z.string().min(1).max(64),
  mode: z.string().refine(isIdiomSrsMode, 'mode باید یکی از ja-meaning/meaning-ja باشد.'),
  rating: z.enum(['again', 'hard', 'good', 'easy']),
  clientReviewId: z.string().uuid(),
  recorded: z.boolean().optional(),
});

interface SubmitRow {
  idiomId: string;
  mode: string;
  clientReviewId: string;
  outcome: 'applied' | 'duplicate' | 'unknown_idiom';
  dueAfter?: string;
  stateAfter?: number;
}

export async function POST(req: Request): Promise<NextResponse> {
  const guard = await requireLearner(req);
  if (!guard.ok) return guard.response;

  const body = await readJson(req);
  if (!body.ok) return body.response;

  const parsed = reviewInputSchema.safeParse(body.body);
  if (!parsed.success) return validationFailed('idiom-review', parsed.error.flatten());

  try {
    const store = getIdiomSrsStore();
    // the learner's personalization row — the engine instance for this submit
    // is built from it (the kana/vocab/kanji/grammar submit contract).
    const profile = await getFsrsProfileStore().get(guard.userId);
    const result = await store.submit(guard.userId, parsed.data, new Date(), profile);
    const row: SubmitRow = {
      idiomId: result.idiomId,
      mode: result.mode,
      clientReviewId: result.clientReviewId,
      outcome: result.outcome,
      ...(result.outcome !== 'unknown_idiom' ? { dueAfter: result.dueAfter, stateAfter: result.stateAfter } : {}),
    };
    recordLearningEvent(
      'idiom_review_logged',
      {
        idiom_id: result.idiomId,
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
    console.error('[hanaso/idiom-review] submit failed', err);
    return jsonEnvelope(
      fail({ code: 'idiom-review/submit_failed', message: 'ثبت مرور اصطلاح ناموفق بود — بعداً تلاش کنید.' }),
      500,
    );
  }
}

export async function GET(): Promise<NextResponse> {
  return jsonEnvelope(fail({ code: 'idiom-review/method', message: 'از POST استفاده کن.' }), 405);
}
