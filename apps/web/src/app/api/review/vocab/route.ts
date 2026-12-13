/**
 * HANASO — POST /api/review/vocab (VOCAB-SRS 2026-12-07).
 *
 * The idempotent vocabulary review submission — one graded retrieval of ONE
 * assessment mode of ONE word card (the word-level law: the four classic Anki
 * buttons advance the WORD's single FSRS card; the mode is recorded separately).
 * The writing mode carries its structured per-character attempt summary (raw
 * strokes never leave the browser).
 */
import { NextResponse } from 'next/server';
import { z } from 'zod';

import { jsonEnvelope, readJson, requireLearner, validationFailed } from '@/lib/api/guard';
import { getFsrsProfileStore, getVocabSrsStore } from '@/lib/poc/stores';
import { recordLearningEvent } from '@/modules/curriculum/events';
import { fail } from '@/modules/shared';
import { isVocabSrsFacet } from '@/modules/vocab-srs/scheduler';
import { vocabWordAudioAvailable } from '@/modules/vocab-srs/resolve';

export const dynamic = 'force-dynamic';

const writingAttemptSchema = z.object({
  character: z.string().min(1).max(4),
  verdict: z.enum(['pass', 'fail', 'skipped']),
  strokesTotal: z.number().int().min(0).max(64),
  strokesFirstTry: z.number().int().min(0).max(64),
  totalMistakes: z.number().int().min(0).max(999),
  durationMs: z.number().int().min(0).max(3_600_000),
});

const reviewInputSchema = z.object({
  reviews: z
    .array(
      z.object({
        wordId: z.string().min(1).max(64),
        facet: z
          .string()
          .refine(
            isVocabSrsFacet,
            'facet باید یکی از recognition/listening/active-recall/contextual/writing/speaking باشد.',
          ),
        rating: z.enum(['again', 'hard', 'good', 'easy']),
        clientReviewId: z.string().uuid(),
        writingAttempt: z.array(writingAttemptSchema).max(12).optional(),
      }),
    )
    .min(1)
    .max(25, 'بستهٔ مرور واژگان حداکثر ۲۵ آیتم است.'),
  /** REVIEW-WRITING §3 — a card rated inside the ONE unified session must not
   *  advance a separate per-category session (there is none any more). */
  managed: z.literal('unified').optional(),
});

interface SubmitRow {
  wordId: string;
  facet: string;
  clientReviewId: string;
  outcome: 'applied' | 'duplicate' | 'unknown_word';
  dueAfter?: string;
  stateAfter?: number;
}

export async function POST(req: Request): Promise<NextResponse> {
  const guard = await requireLearner(req);
  if (!guard.ok) return guard.response;

  const body = await readJson(req);
  if (!body.ok) return body.response;

  const parsed = reviewInputSchema.safeParse(body.body);
  if (!parsed.success) return validationFailed('vocab-review', parsed.error.flatten());

  const store = getVocabSrsStore();
  const profile = await getFsrsProfileStore().get(guard.userId);
  const results: SubmitRow[] = [];
  try {
    const now = new Date();
    for (const item of parsed.data.reviews) {
      /* REVIEW-UNIFY §۴: the speaking facet's gradual introduction is gated
       * on the word's OWN independent audio — the store never schedules a
       * speaking facet without valid content. */
      const result = await store.submit(guard.userId, item, now, profile, {
        speakingAudioAvailable: vocabWordAudioAvailable(item.wordId),
      });
      results.push(result);
      recordLearningEvent(
        'vocab_review_logged',
        {
          word_id: item.wordId,
          facet: item.facet,
          rating: item.rating,
          outcome: result.outcome,
          due_after: result.dueAfter,
          writing_attempt: item.writingAttempt,
        },
        guard.userId,
      );
    }
    // ONLY an applied rating advances the pinned session (the kana §7 rule).
    const applied = results.some((r) => r.outcome === 'applied');
    if (applied && parsed.data.managed !== 'unified') {
      const existing = await store.getSession(guard.userId);
      if (existing) {
        const session = await store.advanceSession(guard.userId, now);
        if (session.position >= session.queue.length) await store.clearSession(guard.userId);
      }
    }
  } catch (err) {
    console.error('[hanaso/vocab-review] submit failed', err);
    return jsonEnvelope(
      fail({ code: 'vocab-review/submit_failed', message: 'ثبت مرور واژگان ناموفق بود — بعداً تلاش کنید.' }),
      500,
    );
  }

  return jsonEnvelope(
    {
      ok: true,
      data: {
        submitted: results.length,
        applied: results.filter((r) => r.outcome === 'applied').length,
        duplicate: results.filter((r) => r.outcome === 'duplicate').length,
        unknown_word: results.filter((r) => r.outcome === 'unknown_word').length,
        results,
      },
    },
    200,
  );
}
