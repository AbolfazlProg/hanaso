/**
 * HANASO — POST /api/review/grammar (GRAMMAR-REVIEW mission 2026-12-16: the
 * adaptive grammar review — «یک گرامر، یک کارت اصلی، یک FSRS، سه وجه»).
 *
 * The grammar review submit: ONE graded retrieval for the grammar's ONE
 * review card, measured by the served face (recall / translation /
 * fill-blank — the Face Selector's choice). Contract (the kana/vocab/kanji
 * routes' law verbatim):
 *  - the rating advances the grammar's SINGLE FSRS card exactly once; Again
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
import { getFsrsProfileStore, getGrammarSrsStore } from '@/lib/poc/stores';
import { fail } from '@/modules/shared';
import { recordLearningEvent } from '@/modules/curriculum/events';
import { isGrammarSrsMode } from '@/modules/grammar-srs/scheduler';

export const dynamic = 'force-dynamic';

const reviewInputSchema = z.object({
  grammarId: z.string().min(1).max(64),
  mode: z.string().refine(isGrammarSrsMode, 'mode باید یکی از recall/translation/fill-blank باشد.'),
  rating: z.enum(['again', 'hard', 'good', 'easy']),
  clientReviewId: z.string().uuid(),
  recorded: z.boolean().optional(),
});

interface SubmitRow {
  grammarId: string;
  mode: string;
  clientReviewId: string;
  outcome: 'applied' | 'duplicate' | 'unknown_grammar';
  dueAfter?: string;
  stateAfter?: number;
}

export async function POST(req: Request): Promise<NextResponse> {
  const guard = await requireLearner(req);
  if (!guard.ok) return guard.response;

  const body = await readJson(req);
  if (!body.ok) return body.response;

  const parsed = reviewInputSchema.safeParse(body.body);
  if (!parsed.success) return validationFailed('grammar-review', parsed.error.flatten());

  try {
    const store = getGrammarSrsStore();
    // the learner's personalization row — the engine instance for this submit
    // is built from it (the kana/vocab/kanji submit contract).
    const profile = await getFsrsProfileStore().get(guard.userId);
    const result = await store.submit(guard.userId, parsed.data, new Date(), profile);
    const row: SubmitRow = {
      grammarId: result.grammarId,
      mode: result.mode,
      clientReviewId: result.clientReviewId,
      outcome: result.outcome,
      ...(result.outcome !== 'unknown_grammar' ? { dueAfter: result.dueAfter, stateAfter: result.stateAfter } : {}),
    };
    recordLearningEvent(
      'grammar_review_logged',
      {
        grammar_id: result.grammarId,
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
    console.error('[hanaso/grammar-review] submit failed', err);
    return jsonEnvelope(
      fail({ code: 'grammar-review/submit_failed', message: 'ثبت مرور گرامر ناموفق بود — بعداً تلاش کنید.' }),
      500,
    );
  }
}

export async function GET(): Promise<NextResponse> {
  return jsonEnvelope(fail({ code: 'grammar-review/method', message: 'از POST استفاده کن.' }), 405);
}
