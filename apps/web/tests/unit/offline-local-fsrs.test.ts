/**
 * PHASE-3 CP-2 — the local FSRS preview.
 *
 * Offline, the due line is a PREVIEW from the item's own card state using the
 * same ts-fsrs engine + parameters as the server (fuzz off). It is never
 * persisted; the server recomputes at sync. A malformed card state → null
 * (no fabricated number).
 */
import { describe, expect, it } from 'vitest';

import { localDueAfter } from '@/modules/offline/local-fsrs';

const NOW = new Date('2026-12-21T10:00:00.000Z');
const SCHEDULE = {
  state: 2,
  stability: 3.5,
  difficulty: 5,
  due: NOW.toISOString(),
  last_review: new Date('2026-12-11T10:00:00.000Z').toISOString(),
  reps: 4,
  lapses: 0,
  elapsed_days: 10,
  scheduled_days: 10,
};

describe('local FSRS preview', () => {
  it('computes a future ISO due for a real card state', () => {
    const due = localDueAfter(SCHEDULE, 'good', NOW);
    expect(due).toBeTruthy();
    expect(new Date(due!).getTime()).toBeGreaterThan(NOW.getTime());
  });

  it('orders the ratings: easy is further than good, again is the soonest', () => {
    const again = new Date(localDueAfter(SCHEDULE, 'again', NOW)!).getTime();
    const good = new Date(localDueAfter(SCHEDULE, 'good', NOW)!).getTime();
    const easy = new Date(localDueAfter(SCHEDULE, 'easy', NOW)!).getTime();
    expect(again).toBeLessThan(good);
    expect(good).toBeLessThan(easy);
  });

  it('returns null for an unusable card state (never a fabricated due)', () => {
    expect(localDueAfter(null, 'good', NOW)).toBeNull();
    expect(localDueAfter(undefined, 'good', NOW)).toBeNull();
    expect(localDueAfter({ ...SCHEDULE, stability: Number.NaN }, 'good', NOW)).toBeNull();
  });
});
