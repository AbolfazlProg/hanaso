/**
 * HANASO — POST /api/review/kana (KANA-SRS 2026-12-05).
 *
 * The idempotent kana-SRS review submission — one graded retrieval of ONE
 * dimension of ONE card (mission §1: «هر نوبت مرور فقط یک تمرکز اصلی داشته
 * باشد»). The four classic Anki buttons land here: again/hard/good/easy.
 *
 * Contract:
 *  - private: valid `hanaso_lid` session cookie; guest → 401
 *  - body: { reviews: [{ kanaId, dimension, rating, clientReviewId, recorded? }] } — batch ≤ 25
 *  - per-item outcome: applied | duplicate | unknown_kana (honest refusal —
 *    a kana never enrolled for this learner is never a fake success)
 *  - every outcome is a server-side `kana_review_logged` analytics event
 */
import { NextResponse } from 'next/server';
import { z } from 'zod';

import { jsonEnvelope, readJson, requireLearner, validationFailed } from '@/lib/api/guard';
import { getFsrsProfileStore, getKanaSrsStore } from '@/lib/poc/stores';
import { recordLearningEvent } from '@/modules/curriculum/events';
import { fail } from '@/modules/shared';
import { isKanaSrsDimension } from '@/modules/kana-srs/scheduler';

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
        kanaId: z.string().min(1).max(64),
        dimension: z
          .string()
          .refine(isKanaSrsDimension, 'dimension باید یکی از recognition/listening/writing/speaking باشد.'),
        rating: z.enum(['again', 'hard', 'good', 'easy']),
        clientReviewId: z.string().uuid(),
        recorded: z.boolean().optional(),
        /* REVIEW-WRITING §3 — the kana writing front uses the same stepper as
         * vocab; its structured per-unit summary rides the grade. */
        writingAttempt: z.array(writingAttemptSchema).max(12).optional(),
      }),
    )
    .min(1)
    .max(25, 'بستهٔ مرور کانا حداکثر ۲۵ آیتم است.'),
  /** REVIEW-WRITING §3 — a card rated inside the ONE unified session must not
   *  advance a separate per-category session (there is none any more). */
  managed: z.literal('unified').optional(),
});

interface SubmitRow {
  kanaId: string;
  dimension: string;
  clientReviewId: string;
  outcome: 'applied' | 'duplicate' | 'unknown_kana';
  dueAfter?: string;
  stateAfter?: number;
  introduced?: string[];
}

export async function POST(req: Request): Promise<NextResponse> {
  const guard = await requireLearner(req);
  if (!guard.ok) return guard.response;

  const body = await readJson(req);
  if (!body.ok) return body.response;

  const parsed = reviewInputSchema.safeParse(body.body);
  if (!parsed.success) return validationFailed('kana-review', parsed.error.flatten());

  const store = getKanaSrsStore();
  // V9: the learner's personalization row — the engine instance for this
  // submit is built from it (desired retention / optimized weights). No row
  // → defaults (the exact pre-V9 math).
  const profile = await getFsrsProfileStore().get(guard.userId);
  const results: SubmitRow[] = [];
  try {
    const now = new Date();
    for (const item of parsed.data.reviews) {
      const result = await store.submit(guard.userId, item, now, profile);
      results.push(result);
      recordLearningEvent(
        'kana_review_logged',
        {
          kana_id: item.kanaId,
          dimension: item.dimension,
          rating: item.rating,
          outcome: result.outcome,
          due_after: result.dueAfter,
          recorded: item.recorded === true,
          writing_attempt: item.writingAttempt,
        },
        guard.userId,
      );
    }
    // KANA-REVIEW-V6 §7: ONLY an applied rating advances the pinned session —
    // a duplicate replay (double-click / refreshed submit) moves nothing.
    // Absent session (a caller that never opened the page) advances nothing —
    // the review itself still landed; the page builds the session on next visit.
    const applied = results.some((r) => r.outcome === 'applied');
    if (applied && parsed.data.managed !== 'unified') {
      const existing = await store.getSession(guard.userId);
      if (existing) {
        const session = await store.advanceSession(guard.userId, now);
        // queue exhausted → the next visit builds a fresh session
        if (session.position >= session.queue.length) await store.clearSession(guard.userId);
      }
    }
  } catch (err) {
    console.error('[hanaso/kana-review] submit failed', err);
    return jsonEnvelope(
      fail({ code: 'kana-review/submit_failed', message: 'ثبت مرور کانا ناموفق بود — بعداً تلاش کنید.' }),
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
        unknown_kana: results.filter((r) => r.outcome === 'unknown_kana').length,
        results,
      },
    },
    200,
  );
}
