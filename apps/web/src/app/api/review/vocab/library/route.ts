/**
 * HANASO — GET /api/review/vocab/library (ROOT-FIX mission §۳ج, 2026-12-08).
 *
 * The Review Library's READ-ONLY vocabulary feed — the kana library route's
 * contract carried to words: the learner's real vocab cards with the WORD's
 * single FSRS state, the per-mode history/next focus, next due; filters (q / state / facet / due / focus /
 * chapter) re-query server-side. A pure GET: no session, no FSRS write, no
 * queue touch (mission: «پیش‌نمایش نباید وضعیت FSRS، تاریخچهٔ مرور یا صف
 * کاربر را تغییر دهد»).
 */
import { NextResponse } from 'next/server';
import { z } from 'zod';

import { jsonEnvelope, requireLearner, validationFailed } from '@/lib/api/guard';
import { getVocabSrsStore } from '@/lib/poc/stores';
import { fail } from '@/modules/shared';
import { isVocabSrsFacet, predictNextFacet, VOCAB_SRS_FACETS, weaknessOf } from '@/modules/vocab-srs/scheduler';
import { vocabWordAudioAvailable, vocabWordContent } from '@/modules/vocab-srs/resolve';
import { wordReadingOf, resolveWordDisplayForm } from '@/modules/vocab-srs/word-form';
import { loadVocabLearnerKanji } from '@/modules/vocab-srs/learner-view';
import { VOCAB_WORD_SOURCE } from '@/modules/review/coverage';

export const dynamic = 'force-dynamic';

const querySchema = z.object({
  q: z.string().max(64).optional(),
  state: z.enum(['learning', 'review', 'relearning', 'new']).optional(),
  facet: z
    .string()
    .optional()
    .refine((v) => v === undefined || isVocabSrsFacet(v), 'facet نامعتبر است.'),
  due: z.enum(['today']).optional(),
  focus: z.enum(['weak']).optional(),
  /** chapter slug filter — the mission's «فیلتر بر اساس فصل». */
  chapter: z.string().max(48).optional(),
});

const STATE_LABEL_FA: Record<number, string> = {
  0: 'تازه',
  1: 'در حال یادگیری',
  2: 'تثبیت‌شده (مرور روزانه)',
  3: 'بازآموزی',
};

export async function GET(req: Request): Promise<NextResponse> {
  const guard = await requireLearner(req);
  if (!guard.ok) return guard.response;

  const url = new URL(req.url);
  const raw: Record<string, string> = {};
  for (const key of ['q', 'state', 'facet', 'due', 'focus', 'chapter']) {
    const v = url.searchParams.get(key);
    if (v !== null && v !== '') raw[key] = v;
  }
  const parsed = querySchema.safeParse(raw);
  if (!parsed.success) return validationFailed('vocab-library', parsed.error.flatten());

  try {
    const store = getVocabSrsStore();
    const now = new Date();
    const cards = await store.listCards(guard.userId);
    const [writing, speaking, learnerKanji] = await Promise.all([
      store.writingEnabled(guard.userId),
      store.speakingEnabled(guard.userId),
      loadVocabLearnerKanji(guard.userId),
    ]);

    const q = parsed.data.q?.trim().toLowerCase() ?? '';
    const facetFilter = parsed.data.facet;
    const stateFilter = parsed.data.state
      ? ({ learning: 1, review: 2, relearning: 3, new: 0 } as const)[parsed.data.state]
      : null;

    const items = [];
    for (const card of cards) {
      const source = VOCAB_WORD_SOURCE.get(card.wordId);
      if (!source) continue; // honest: content-less rows never render
      if (parsed.data.chapter && source.chapter !== parsed.data.chapter) continue;
      if (q && ![card.wordId.toLowerCase(), source.chapter].some((s) => s.includes(q))) continue;

      const valid = card.validFacets ?? VOCAB_SRS_FACETS;
      const wordState = Number(card.card.state);
      const dueToday = card.card.due.getTime() <= now.getTime() || card.phase === 'coverage';
      const weak = valid.some((facet) => weaknessOf(card, facet) > 0);
      const nextFocus = predictNextFacet(card, now);

      interface FacetRow {
        facet: string;
        introduced: boolean;
        isFocus?: boolean;
        stateLabel?: string;
        state?: number;
        dueAt?: string;
        reps?: number;
        lapses?: number;
      }
      const facets: FacetRow[] = [];
      for (const facet of VOCAB_SRS_FACETS) {
        if (!valid.includes(facet)) {
          // inactive (pref off) or content-less (no own audio): honest absent
          facets.push({ facet, introduced: false });
          continue;
        }
        const perf = card.facetStats[facet];
        facets.push({
          facet,
          introduced: true,
          isFocus: weaknessOf(card, facet) > 0,
          stateLabel: STATE_LABEL_FA[wordState] ?? 'نامشخص',
          state: wordState,
          dueAt: card.card.due.toISOString(),
          reps: perf?.timesSeen ?? 0,
          lapses: card.card.lapses,
        });
      }
      if (facetFilter && !valid.includes(facetFilter as (typeof valid)[number])) continue;
      if (stateFilter !== null && wordState !== stateFilter) continue;
      if (parsed.data.due === 'today' && !dueToday) continue;
      if (parsed.data.focus === 'weak' && !weak) continue;

      /* REVIEW-STABILITY §3/§4: the learner-personalized title (the central
       * word-form resolver) + the HONEST facet producibility — a tab that
       * cannot exist (preference off / no independent audio) is disabled
       * WITH its reason instead of silently vanishing. */
      const content = vocabWordContent(card.wordId);
      const displayTerm = content
        ? resolveWordDisplayForm(
            content.term,
            wordReadingOf(content.term, content.termFurigana, content.readingKana),
            learnerKanji,
          ).form
        : card.wordId;
      const speakingOff = !speaking;
      const speakingNoAudio = speaking && !vocabWordAudioAvailable(card.wordId);
      items.push({
        category: 'vocab',
        wordId: card.wordId,
        displayTerm,
        writingAvailable: writing,
        speakingOff,
        speakingNoAudio,
        chapter: source.chapter,
        stations: source.stations,
        enrolledStation: card.enrolledStation,
        enrolledAt: card.enrolledAt,
        facets,
        nextFocus,
        nextDueAt: card.card.due.toISOString(),
        reviewCount: card.card.reps,
      });
    }

    return jsonEnvelope(
      {
        ok: true,
        data: {
          items,
          writingEnabled: writing,
          speakingEnabled: speaking,
          /** The chapter filter options (real slugs that carry vocab). */
          chapters: [...new Set([...VOCAB_WORD_SOURCE.values()].map((v) => v.chapter))],
        },
      },
      200,
    );
  } catch (err) {
    console.error('[hanaso/vocab-library] feed failed', err);
    return jsonEnvelope(
      fail({ code: 'vocab-library/failed', message: 'خواندن مخزن واژگان ناموفق بود — بعداً تلاش کنید.' }),
      500,
    );
  }
}
