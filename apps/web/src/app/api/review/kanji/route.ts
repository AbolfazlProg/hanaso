/**
 * HANASO — POST /api/review/kanji (KANJI-ADAPTIVE-SRS 2026-12-19).
 *
 * The idempotent kanji review submission — one graded retrieval of ONE
 * assessment facet of ONE kanji card (the word-level law: the four classic
 * Anki buttons advance the KANJI's single FSRS card — exactly one FSRS
 * evaluation per rating — while the facet's performance is recorded
 * separately). The active-writing facet carries its structured stroke
 * summary and the vocabulary-reading facet its per-word self-verification
 * (observations — raw strokes never leave the browser).
 */
import { NextResponse } from 'next/server';
import { z } from 'zod';

import { jsonEnvelope, readJson, requireLearner, validationFailed } from '@/lib/api/guard';
import { getFsrsProfileStore, getKanjiSrsStore } from '@/lib/poc/stores';
import { recordLearningEvent } from '@/modules/curriculum/events';
import { fail } from '@/modules/shared';
import { isKanjiSrsFacet } from '@/modules/kanji-srs/scheduler';

export const dynamic = 'force-dynamic';

const writingAttemptSchema = z.object({
  character: z.string().min(1).max(4),
  verdict: z.enum(['pass', 'fail', 'skipped']),
  strokesTotal: z.number().int().min(0).max(64),
  strokesFirstTry: z.number().int().min(0).max(64),
  totalMistakes: z.number().int().min(0).max(999),
  durationMs: z.number().int().min(0).max(3_600_000),
});

const readingCheckSchema = z.object({
  wordId: z.string().min(1).max(64),
  recalled: z.boolean(),
});

const reviewInputSchema = z.object({
  reviews: z
    .array(
      z.object({
        kanjiId: z.string().min(1).max(64),
        facet: z
          .string()
          .refine(
            isKanjiSrsFacet,
            'facet باید یکی از meaning-recognition/vocabulary-reading/active-writing باشد.',
          ),
        rating: z.enum(['again', 'hard', 'good', 'easy']),
        clientReviewId: z.string().uuid(),
        writingAttempt: z.array(writingAttemptSchema).max(2).optional(),
        readingCheck: z.array(readingCheckSchema).max(6).optional(),
      }),
    )
    .min(1)
    .max(25, 'بستهٔ مرور کانجی حداکثر ۲۵ آیتم است.'),
});

interface SubmitRow {
  kanjiId: string;
  facet: string;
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

  const store = getKanjiSrsStore();
  const profile = await getFsrsProfileStore().get(guard.userId);
  const results: SubmitRow[] = [];
  try {
    const now = new Date();
    for (const item of parsed.data.reviews) {
      const result = await store.submit(guard.userId, item, now, profile);
      results.push(result);
      recordLearningEvent(
        'kanji_review_logged',
        {
          kanji_id: item.kanjiId,
          facet: item.facet,
          rating: item.rating,
          outcome: result.outcome,
          due_after: result.dueAfter,
          writing_attempt: item.writingAttempt,
          reading_check: item.readingCheck,
        },
        guard.userId,
      );
    }
    // ONLY an applied rating advances the pinned session — flip/refresh/
    // exit/filter-change never move the pointer (§۶).
    const applied = results.some((r) => r.outcome === 'applied');
    if (applied) {
      const existing = await store.getSession(guard.userId);
      if (existing) {
        const session = await store.advanceSession(guard.userId, now);
        if (session.position >= session.queue.length) await store.clearSession(guard.userId);
      }
    }
  } catch (err) {
    console.error('anaso/kanji-review] submit failed', err);
    return jsonEnvelope(
      fail({ code: 'kanji-review/submit_failed', message: 'ثبت مرور کانجی ناموفق بود — بعداً تلاش کنید.' }),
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
        unknown_kanji: results.filter((r) => r.outcome === 'unknown_kanji').length,
        results,
      },
    },
    200,
  );
}
