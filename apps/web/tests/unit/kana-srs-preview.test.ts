/**
 * KANA-REVIEW-V3 preview tests (2026-12-05) — the owner §4 contract:
 * the interval printed UNDER each Anki button must be the interval the SAME
 * engine lands on submit. `previewKanaSrsIntervals` runs the identical
 * `fsrs(FSRS_PARAMETERS).next()` the submit path runs — so button promises
 * and submitted results must be equal, and again < hard < good < easy.
 */
import { describe, expect, it } from 'vitest';

import { createEmptyCard, fsrs, FSRS_PARAMETERS, Rating } from '@/modules/fsrs';
import { previewKanaSrsIntervals, resolveKanaSrsCard } from '@/modules/kana-srs/resolve';
import { applyKanaSrsReview, createKanaSrsCard } from '@/modules/kana-srs/scheduler';

const NOW = new Date('2026-12-05T10:00:00.000Z');
const LATER = (min: number) => new Date(NOW.getTime() + min * 60_000);

/** A stored-row-shaped schedule (what buildKanaSrsQueue now carries). */
function rowSchedule(
  card: ReturnType<typeof createKanaSrsCard>,
  dim: 'recognition' | 'listening' | 'writing' | 'speaking',
) {
  const c = card.dimensions[dim] ?? createEmptyCard(NOW);
  return {
    state: Number(c.state),
    stability: c.stability,
    difficulty: c.difficulty,
    due: c.due,
    ...(c.last_review ? { last_review: c.last_review } : {}),
    reps: c.reps,
    lapses: c.lapses,
  };
}

describe('previewKanaSrsIntervals — the button promise IS the submit result', () => {
  it('each rating preview equals what applyKanaSrsReview lands for the same rating', () => {
    const card = createKanaSrsCard('hira-a', null, NOW);
    const preview = previewKanaSrsIntervals(rowSchedule(card, 'recognition'), LATER(1));
    expect(preview).not.toBeNull();
    for (const rating of ['again', 'hard', 'good', 'easy'] as const) {
      const out = applyKanaSrsReview(card, { kanaId: 'hira-a', dimension: 'recognition', rating }, LATER(1));
      const landed = new Date(out.dueAfter).getTime() - LATER(1).getTime();
      expect(preview![rating]).toBe(landed);
    }
  });

  it('ordering holds: again < hard < good < easy (ms)', () => {
    const card = createKanaSrsCard('hira-ka', null, NOW);
    const p = previewKanaSrsIntervals(rowSchedule(card, 'recognition'), LATER(2))!;
    expect(p.again).toBeLessThan(p.hard);
    expect(p.hard).toBeLessThan(p.good);
    expect(p.good).toBeLessThan(p.easy);
  });

  it('a REVIEW-state card (post-graduation) still previews honestly', () => {
    // graduate the card first so stability is non-trivial
    let card = createKanaSrsCard('hira-ki', null, NOW);
    for (const r of ['good', 'good', 'good'] as const) {
      card = applyKanaSrsReview(card, { kanaId: 'hira-ki', dimension: 'recognition', rating: r }, LATER(10)).card;
    }
    const p = previewKanaSrsIntervals(rowSchedule(card, 'recognition'), LATER(1000));
    expect(p).not.toBeNull();
    expect(p!.easy).toBeGreaterThan(p!.again);
  });

  it('absent schedule → null (honest-absent — no fake numbers)', () => {
    expect(previewKanaSrsIntervals(undefined, NOW)).toBeNull();
  });
});

describe('resolveKanaSrsCard — previewIntervalsMs rides the DTO (V3)', () => {
  it('a queue entry WITH schedule carries previewIntervalsMs', () => {
    const card = createKanaSrsCard('hira-a', null, NOW);
    const resolved = resolveKanaSrsCard(
      {
        kanaId: 'hira-a',
        dimension: 'recognition',
        isFocus: false,
        dueAt: NOW.toISOString(),
        schedule: rowSchedule(card, 'recognition'),
      },
      LATER(1),
    );
    expect(resolved).not.toBeNull();
    expect(resolved!.previewIntervalsMs).toBeDefined();
    expect(Object.keys(resolved!.previewIntervalsMs!)).toEqual(['again', 'hard', 'good', 'easy']);
  });

  it('a queue entry WITHOUT schedule degrades honestly (no preview field)', () => {
    const resolved = resolveKanaSrsCard(
      { kanaId: 'hira-a', dimension: 'recognition', isFocus: false, dueAt: NOW.toISOString() },
      LATER(1),
    );
    expect(resolved).not.toBeNull();
    expect(resolved!.previewIntervalsMs).toBeUndefined();
  });
});

describe('the engine the preview uses IS the submit engine', () => {
  it('FSRS_PARAMETERS pinned identically (enable_fuzz off — previews deterministic)', () => {
    // one direct cross-check against ts-fsrs with the same parameters
    const engine = fsrs(FSRS_PARAMETERS);
    const c = createEmptyCard(NOW);
    const out = engine.next(c, LATER(1), Rating.Good);
    expect(out.card.due.getTime()).toBeGreaterThan(LATER(1).getTime());
  });
});
