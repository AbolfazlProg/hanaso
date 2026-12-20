/**
 * PHASE-3 CP-2 — the date-safe pack round-trip.
 *
 * The offline pack carries FSRS card states whose `due`/`last_review` are
 * Date objects on the server. A plain JSON round-trip would turn them into
 * strings and break the local preview; the marker keeps the types stable.
 */
import { describe, expect, it } from 'vitest';

import { parseDates, stringifyDates } from '@/modules/offline/serialize';

describe('offline serialize — date-safe JSON', () => {
  it('round-trips nested Dates and leaves plain ISO strings alone', () => {
    const due = new Date('2026-12-21T10:00:00.000Z');
    const pack = {
      filter: 'all',
      entries: [{ kind: 'vocab', refKey: 'vocab\u0000w1', vocabCard: { schedule: { due, last_review: due } } }],
      preparedAt: '2026-12-21T09:00:00.000Z',
    };
    const raw = stringifyDates(pack);
    const parsed = parseDates<typeof pack>(raw);
    const restored = parsed.entries[0]?.vocabCard?.schedule?.due as Date | undefined;
    expect(restored).toBeInstanceOf(Date);
    expect(restored?.toISOString()).toBe(due.toISOString());
    // a plain string stays a string (the marker is the only conversion)
    expect(parsed.preparedAt).toBe('2026-12-21T09:00:00.000Z');
  });

  it('round-trips a Date inside an array', () => {
    const parsed = parseDates<{ list: Date[] }>(stringifyDates({ list: [new Date('2026-01-02T03:04:05.000Z')] }));
    expect(parsed.list[0]).toBeInstanceOf(Date);
  });

  it('does not touch an object that merely contains a similar key', () => {
    const raw = JSON.stringify({ note: '__hanaso_date__', value: 'x' });
    const parsed = parseDates<{ note: string; value: string }>(raw);
    expect(parsed.note).toBe('__hanaso_date__');
    expect(parsed.value).toBe('x');
  });
});
