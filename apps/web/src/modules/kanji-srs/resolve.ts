/**
 * HANASO — KANJI-SRS RESOLVE (owner mission 2026-12-14): the review card the
 * unified runner renders for ONE kanji review item, built for the SINGLE
 * method its due occasion serves (the Mode Selector's choice — recognition or
 * writing).
 *
 * The payload reuses the legacy kj card faces (glyph / meanings / readings /
 * anchor words — the honest N5-reference data, template-checked): the legacy
 * `resolveReviewCard` builds the DISPLAY for `kj-rec-<id>` / `kj-wri-<id>`
 * itemIds; this adapter maps the kanji engine's MODE onto that face and
 * attaches the real per-button intervals from the kanji's ONE FSRS card.
 * The card's `kind` stays the legacy face kind so the shared legacy renderer
 * keeps working — the REVIEW ITEM identity (the queue/session ref) is the
 * kanji engine's {kind:'kanji', id:kanjiId}; only the RENDERED face differs.
 */
import { resolveReviewCardWithContext, type ResolvedReviewCard } from '@/modules/fsrs/item-registry';
import type { FsrsProfile } from '@/modules/kana-srs/engine';
import { previewKanaSrsIntervals } from '@/modules/kana-srs/resolve';
import type { Card } from '@/modules/fsrs';
import type { KanjiSrsMode } from './scheduler';

/** The legacy face itemId of one mode — kj-rec-<kanjiId> / kj-wri-<kanjiId>. */
export function kanjiFaceItemId(kanjiId: string, mode: KanjiSrsMode): string {
  return mode === 'recognition' ? `kj-rec-${kanjiId}` : `kj-wri-${kanjiId}`;
}

/** Resolve ONE kanji review item for the served method.
 *  @param kanjiId the kanji registry id ('kj-65e5')
 *  @param mode the Mode Selector's served method
 *  @param ctx the kanji's ONE FSRS card + the learner's profile (the real
 *         per-button intervals) — absent schedule → no interval sub-labels. */
export function resolveKanjiSrsCard(
  kanjiId: string,
  mode: KanjiSrsMode,
  ctx: {
    schedule?:
      | Card
      | {
          due: Date;
          state: number;
          stability: number;
          difficulty: number;
          reps: number;
          lapses: number;
          last_review?: Date | null;
        };
    now?: Date;
    profile?: FsrsProfile | null;
  } = {},
): ResolvedReviewCard {
  const face = resolveReviewCardWithContext(
    kanjiFaceItemId(kanjiId, mode),
    mode === 'recognition' ? 'kj-rec' : 'kj-wri',
    ctx,
  );
  if (face.unknown || !ctx.schedule) return face;
  const preview = previewKanaSrsIntervals(
    ctx.schedule as Parameters<typeof previewKanaSrsIntervals>[0],
    ctx.now ?? new Date(),
    ctx.profile ?? null,
  );
  return preview ? { ...face, previewIntervalsMs: preview } : face;
}
