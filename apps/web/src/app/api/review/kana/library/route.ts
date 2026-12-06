/**
 * HANASO — GET /api/review/kana/library (KANA-REVIEW-V9, 2026-12-06).
 *
 * The Review Library's READ-ONLY data feed (mission §5): the learner's real
 * kana cards with per-facet state, next focus, next due, and the item's
 * review history — everything the Anki-Browse-like /library surface renders.
 * A pure GET: state, queue, FSRS — nothing is touched here (mission:
 * «Preview نباید وضعیت FSRS، تاریخچهٔ مرور یا صف کاربر را تغییر دهد»).
 *
 * Query params:
 *  q            — free search (romaji / glyph / kanaId)
 *  state        — 'learning' | 'review' | 'relearning' | 'new' (facet state)
 *  facet        — recognition|listening|writing|speaking (filter to one)
 *  due          — 'today' (only facets due now)
 *  focus        — 'weak' (focus-locked facets only)
 *  category     — for the architecture's future categories; only kana is
 *                 operational, others render «به‌زودی» client-side.
 */
import { NextResponse } from 'next/server';
import { z } from 'zod';

import { jsonEnvelope, requireLearner, validationFailed } from '@/lib/api/guard';
import { getKanaSrsStore } from '@/lib/poc/stores';
import { fail } from '@/modules/shared';
import { isKanaSrsDimension, KANA_SRS_DIMENSIONS } from '@/modules/kana-srs/scheduler';
import { KANA_ITEMS_BY_ID } from '@/modules/curriculum/content/kana-items';

export const dynamic = 'force-dynamic';

const querySchema = z.object({
  q: z.string().max(64).optional(),
  state: z.enum(['learning', 'review', 'relearning', 'new']).optional(),
  facet: z
    .string()
    .optional()
    .refine((v) => v === undefined || isKanaSrsDimension(v), 'facet نامعتبر است.'),
  due: z.enum(['today']).optional(),
  focus: z.enum(['weak']).optional(),
  category: z.string().max(32).optional(),
});

const STATE_LABEL_FA: Record<number, string> = {
  0: 'تازه',
  1: 'در حال یادگیری',
  2: 'تثبیت‌شده (مرور روزانه)',
  3: 'بازآموزی',
};

/** One facet's library row slice (state readable, never a mastery %). */
export function facetSlice(schedule: { state: number; due: Date; reps: number; lapses: number }) {
  return {
    stateLabel: STATE_LABEL_FA[schedule.state] ?? 'نامشخص',
    state: schedule.state,
    dueAt: schedule.due.toISOString(),
    reps: schedule.reps,
    lapses: schedule.lapses,
  };
}

export async function GET(req: Request): Promise<NextResponse> {
  const guard = await requireLearner(req);
  if (!guard.ok) return guard.response;

  const url = new URL(req.url);
  const raw: Record<string, string> = {};
  for (const key of ['q', 'state', 'facet', 'due', 'focus', 'category']) {
    const v = url.searchParams.get(key);
    if (v !== null && v !== '') raw[key] = v;
  }
  const parsed = querySchema.safeParse(raw);
  if (!parsed.success) return validationFailed('kana-library', parsed.error.flatten());

  try {
    const store = getKanaSrsStore();
    const now = new Date();
    const cards = await store.listCards(guard.userId);

    const q = parsed.data.q?.trim().toLowerCase() ?? '';
    const facetFilter = parsed.data.facet;
    const stateFilter = parsed.data.state
      ? ({ learning: 1, review: 2, relearning: 3, new: 0 } as const)[parsed.data.state]
      : null;

    const items = [];
    for (const card of cards) {
      const item = KANA_ITEMS_BY_ID[card.kanaId];
      if (!item) continue; // honest: registry-less rows never render
      if (q && ![item.romaji.toLowerCase(), item.glyph, card.kanaId].some((s) => s.includes(q))) continue;

      interface FacetRow {
        dimension: string;
        introduced: boolean;
        isFocus?: boolean;
        stateLabel?: string;
        state?: number;
        dueAt?: string;
        reps?: number;
        lapses?: number;
      }
      const facets: FacetRow[] = [];
      let dueToday = false;
      let weak = false;
      for (const dim of KANA_SRS_DIMENSIONS) {
        const schedule = card.dimensions[dim];
        if (!schedule) {
          facets.push({ dimension: dim, introduced: false });
          continue;
        }
        const slice = facetSlice(schedule);
        const due = schedule.due.getTime() <= now.getTime();
        if (due) dueToday = true;
        if (card.focusDimension === dim) weak = true;
        facets.push({
          dimension: dim,
          introduced: true,
          isFocus: card.focusDimension === dim,
          ...slice,
        });
      }
      if (facetFilter && !facets.some((f) => f.dimension === facetFilter && f.introduced)) continue;
      if (stateFilter !== null && !facets.some((f) => f.state === stateFilter)) continue;
      if (parsed.data.due === 'today' && !dueToday) continue;
      if (parsed.data.focus === 'weak' && !weak) continue;

      const nextFocus: string | null =
        card.focusDimension ?? KANA_SRS_DIMENSIONS.find((d) => card.dimensions[d]) ?? null;
      const nextDue = Object.values(card.dimensions)
        .map((s) => s!.due.getTime())
        .sort((a, b) => a - b)[0];

      items.push({
        category: 'kana',
        kanaId: card.kanaId,
        glyph: item.glyph,
        romaji: item.romaji,
        script: item.script === 'hira' ? 'هیراگانا' : 'کاتاکانا',
        enrolledStation: card.enrolledStation,
        enrolledAt: card.enrolledAt,
        migrated: 'kanaMigratedAt' in card && (card as { kanaMigratedAt?: string }).kanaMigratedAt != null,
        facets,
        nextFocus,
        nextDueAt: nextDue ? new Date(nextDue).toISOString() : null,
        reviewCount: facets.reduce((n, f) => n + (f.reps ?? 0), 0),
      });
    }

    items.sort((a, b) => (a.nextDueAt ?? '9999').localeCompare(b.nextDueAt ?? '9999'));

    return jsonEnvelope(
      {
        ok: true,
        data: {
          category: parsed.data.category ?? 'kana',
          total: items.length,
          items: items.slice(0, 200),
        },
      },
      200,
    );
  } catch (err) {
    console.error('[hanaso/kana-library] read failed', err);
    return jsonEnvelope(fail({ code: 'kana-library/read_failed', message: 'خواندن مخزن ناموفق بود.' }), 500);
  }
}
