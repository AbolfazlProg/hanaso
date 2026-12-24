/**
 * HANASO — POST /api/review/all (ROOT-FIX mission §۶, 2026-12-08; REVIEW-WRITING
 * §3, 2026-12-13).
 *
 * The ONE pinned review session control — Review All AND its filtered views
 * (Vocabulary / Kana / Kanji / Grammar / Phrases) all drive THIS session:
 *  - `advance` — Review All moves one slot;
 *  - `advanceTo` — a filtered view rates an entry that may sit several slots
 *    ahead of the master pointer (the non-matching cards in between stay due
 *    and are served later by Review All — never skipped or lost);
 *  - `back` — with `filter`, the previous card OF THAT CATEGORY;
 *  - `skip` — the skipped card moves to the END of the same session's queue
 *    (never graded) and must be served again before the session can end;
 *  - `requeue` — LEARNING-REQUEUE (CP7, the Anki learning-queue law): a
 *    card whose applied rating left it due within the learning window
 *    rejoins the END of the same session's queue — the session must never
 *    report «complete» while a minute-step is pending. Queue-only, exactly
 *    like skip: the rating already moved FSRS through its OWN endpoint;
 *    this move never touches a schedule;
 *  - `reveal` — persists the flip across refreshes;
 *  - `clear` — drops the session.
 * The pointer moves ONLY on an applied rating; a failed or duplicate submit
 * never advances.
 */
import { NextResponse } from 'next/server';
import { z } from 'zod';

import { jsonEnvelope, readJson, requireLearner, validationFailed } from '@/lib/api/guard';
import { getReviewAllSessionStore } from '@/lib/poc/stores';
import { fail } from '@/modules/shared';

export const dynamic = 'force-dynamic';

const actionSchema = z.object({
  action: z.enum(['advance', 'advanceTo', 'back', 'skip', 'requeue', 'reveal', 'clear']),
  /** The ABSOLUTE queue index of the entry that was just rated. */
  index: z.number().int().min(0).optional(),
  revealed: z.boolean().optional(),
  /** `back` in a filtered view steps to the previous card OF THAT CATEGORY. */
  filter: z.enum(['kana', 'vocab', 'kanji', 'grammar', 'idiom', 'phrases', 'all']).optional(),
});

export async function POST(req: Request): Promise<NextResponse> {
  const guard = await requireLearner(req);
  if (!guard.ok) return guard.response;

  const body = await readJson(req);
  if (!body.ok) return body.response;
  const parsed = actionSchema.safeParse(body.body);
  if (!parsed.success) return validationFailed('review-all', parsed.error.flatten());

  const store = getReviewAllSessionStore();
  const now = new Date();
  try {
    switch (parsed.data.action) {
      case 'advance': {
        const session = await store.advanceSession(guard.userId, now);
        return jsonEnvelope({ ok: true, data: { session } }, 200);
      }
      case 'advanceTo': {
        if (parsed.data.index === undefined) {
          return jsonEnvelope(
            fail({ code: 'review-all/missing-index', message: 'شاخص کارت ارسال نشده است.' }) as never,
            400,
          );
        }
        const session = await store.advanceToSession(guard.userId, parsed.data.index, now);
        return jsonEnvelope({ ok: true, data: { session } }, 200);
      }
      case 'back': {
        const session = await store.backSession(guard.userId, now, parsed.data.filter ?? 'all');
        return jsonEnvelope({ ok: true, data: { session } }, 200);
      }
      case 'skip': {
        if (parsed.data.index === undefined) {
          return jsonEnvelope(
            fail({ code: 'review-all/missing-index', message: 'شاخص کارت ارسال نشده است.' }) as never,
            400,
          );
        }
        // SKIP (§5): the card moves to the END of the same session's queue —
        // no rating, no FSRS event, no mastery change; it must be served again
        // before the session can end.
        const session = await store.skipSession(guard.userId, parsed.data.index, now);
        return jsonEnvelope({ ok: true, data: { session } }, 200);
      }
      case 'requeue': {
        if (parsed.data.index === undefined) {
          return jsonEnvelope(
            fail({ code: 'review-all/missing-index', message: 'شاخص کارت ارسال نشده است.' }) as never,
            400,
          );
        }
        /* LEARNING-REQUEUE (CP7): the same pure queue move as skip, for a
         * DIFFERENT reason — the graded card's minute-step is still pending
         * inside the day's loop. The client decides requeue-ness from the
         * rating's own dueAfter answer (the window law lives in
         * modules/review/learning-requeue.ts); the server keeps the queue-only
         * contract: no schedule is ever touched here. */
        const session = await store.skipSession(guard.userId, parsed.data.index, now);
        return jsonEnvelope({ ok: true, data: { session } }, 200);
      }
      case 'reveal': {
        await store.markSessionRevealed(guard.userId, parsed.data.revealed ?? true, now);
        return jsonEnvelope({ ok: true, data: { revealed: parsed.data.revealed ?? true } }, 200);
      }
      case 'clear': {
        await store.clearSession(guard.userId);
        return jsonEnvelope({ ok: true, data: { cleared: true } }, 200);
      }
    }
  } catch (err) {
    console.error('[hanaso/review-all] session action failed', err);
    return jsonEnvelope(
      fail({ code: 'review-all/session_failed', message: 'به‌روزرسانی وضعیت مرور همه ناموفق بود — بعداً تلاش کنید.' }),
      500,
    );
  }
}
