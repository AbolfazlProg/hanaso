/**
 * HANASO — the FORECAST tests (HOME-DASHBOARD CP-3).
 *
 * The owner's laws under test:
 *  - one Review Item = one card = one count (the one-card-per-item law);
 *  - a legacy row whose item a modern engine owns never double-counts;
 *  - due-now / overdue are SEPARATED from the future days;
 *  - the learner's OWN timezone draws the day boundaries (a different
 *    tz moves the same instant to a different day bucket);
 *  - tomorrow/3-day/7-day totals derive from the same buckets;
 *  - degraded → null numbers (a forecast never silently undercounts).
 */
import { describe, expect, it } from 'vitest';

import { buildForecast, dedupeItemDues, type ItemDue } from '@/modules/dashboard/forecast';

const TZ = 'Asia/Tehran';
/** 2026-12-20 is a Sunday; Tehran = UTC+3:30 → local noon = 08:30Z. */
const NOW = new Date('2026-12-20T08:30:00Z'); // 2026-12-20 12:00 Tehran

function item(kind: ItemDue['kind'], id: string, dueISO: string, slot: string | null = null): ItemDue {
  return { kind, id, slot, dueMs: Date.parse(dueISO) };
}

describe('forecast — the day-bucket laws (pure)', () => {
  it('buckets tomorrow / +3 / +7 by the LEARNER-LOCAL day', () => {
    const f = buildForecast(
      [
        item('vocab', 'a', '2026-12-21T09:00:00Z'), // tomorrow 12:30 Tehran
        item('vocab', 'b', '2026-12-22T09:00:00Z'), // +2
        item('vocab', 'c', '2026-12-23T09:00:00Z'), // +3
        item('vocab', 'd', '2026-12-27T09:00:00Z'), // +7 (last bucket day)
      ],
      NOW,
      TZ,
      false,
    );
    expect(f.dueNow).toBe(0);
    expect(f.overdue).toBe(0);
    expect(f.days).toHaveLength(7);
    expect(f.days[0]!.dateKey).toBe('2026-12-21');
    expect(f.days[0]!.count).toBe(1);
    expect(f.tomorrowTotal).toBe(1);
    expect(f.next3Total).toBe(3); // a, b, c
    expect(f.next7Total).toBe(4); // a..d
    expect(f.totalCards).toBe(4);
  });

  it('separates due-now and overdue from the future buckets', () => {
    const f = buildForecast(
      [
        item('vocab', 'old', '2026-12-18T09:00:00Z'), // due 2 local days ago → overdue
        item('vocab', 'today', '2026-12-20T06:00:00Z'), // due this morning → due-now, NOT overdue
        item('vocab', 'tomorrow', '2026-12-21T09:00:00Z'),
      ],
      NOW,
      TZ,
      false,
    );
    expect(f.dueNow).toBe(2);
    expect(f.overdue).toBe(1);
    expect(f.tomorrowTotal).toBe(1);
    expect(f.next7Total).toBe(1); // the backlog never leaks into the future
    expect(f.days.every((d) => d.count === 0 || d.dateKey === '2026-12-21')).toBe(true);
  });

  it('an 8th-day card is NOT in the 7-day buckets (the window is honest)', () => {
    const f = buildForecast([item('vocab', 'far', '2026-12-28T09:00:00Z')], NOW, TZ, false);
    expect(f.next7Total).toBe(0);
    expect(f.totalCards).toBe(1); // still a live card — context, not a forecast day
  });

  it('a different timezone moves the SAME instant across day buckets', () => {
    /* 2026-12-21T01:00Z = 04:30 Tehran (Dec 21) = 2026-12-20 17:00 in Los Angeles */
    const instant = '2026-12-21T01:00:00Z';
    const tehran = buildForecast([item('vocab', 'x', instant)], NOW, TZ, false);
    const la = buildForecast([item('vocab', 'x', instant)], NOW, 'America/Los_Angeles', false);
    expect(tehran.days[0]!.count).toBe(1); // Tehran: tomorrow (Dec 21)
    expect(tehran.days[0]!.dateKey).toBe('2026-12-21');
    expect(la.days[0]!.dateKey).toBe('2026-12-21'); // LA 'tomorrow' is also Dec 21
    expect(la.days[0]!.count).toBe(0); // but the instant is LA's TODAY (Dec 20)
    expect(la.dueNow).toBe(0); // not yet due in absolute time
    expect(la.dueLaterToday).toBe(1); // tonight's load — never silently dropped
  });

  it('a card due LATER TODAY lands in dueLaterToday — not the future buckets', () => {
    const f = buildForecast(
      [item('vocab', 'tonight', '2026-12-20T18:00:00Z')], // 21:30 Tehran tonight
      NOW,
      TZ,
      false,
    );
    expect(f.dueLaterToday).toBe(1);
    expect(f.dueNow).toBe(0);
    expect(f.next7Total).toBe(0); // tonight is never «فردا»
  });

  it('a DST boundary day in a DST zone renders (no crash, tz-db truth)', () => {
    /* Europe/Berlin springs forward 2027-03-28; the bucket day keys stay
     * consecutive calendar days (the day law is date math, never ±24h). */
    const nowBerlin = new Date('2027-03-27T12:00:00Z');
    const f = buildForecast([item('vocab', 'x', '2027-03-29T10:00:00Z')], nowBerlin, 'Europe/Berlin', false);
    expect(f.days.map((d) => d.dateKey)).toEqual([
      '2027-03-28',
      '2027-03-29',
      '2027-03-30',
      '2027-03-31',
      '2027-04-01',
      '2027-04-02',
      '2027-04-03',
    ]);
    expect(f.next3Total).toBe(1);
  });

  it('weekday labels are the fa initials in the fa week order', () => {
    const f = buildForecast([], NOW, TZ, false);
    /* 2026-12-21 is a Monday → fa: دوشنبه «د»; the week after: د س چ پ ج ش ی */
    expect(f.days.map((d) => d.label).slice(0, 3)).toEqual(['د', 'س', 'چ']);
  });

  it('degraded → null numbers (never a silent undercount as fact)', () => {
    const f = buildForecast([item('vocab', 'x', '2026-12-21T09:00:00Z')], NOW, TZ, true);
    expect(f.degraded).toBe(true);
    expect(f.dueNow).toBeNull();
    expect(f.overdue).toBeNull();
    expect(f.tomorrowTotal).toBeNull();
    expect(f.next3Total).toBeNull();
    expect(f.next7Total).toBeNull();
    expect(f.totalCards).toBeNull();
  });
});

describe('forecast — the count-once dedupe law (pure)', () => {
  it('a legacy kana row whose kana-srs card exists counts ONCE', () => {
    const out = dedupeItemDues([
      item('kana', 'hira-a', '2026-12-21T09:00:00Z'),
      item('legacy', 'kn-rec-hira-a', '2026-12-21T10:00:00Z', 'kn'),
    ]);
    expect(out).toHaveLength(1);
    expect(out[0]!.kind).toBe('kana'); // the modern engine owns the card
  });

  it('a legacy w/s row whose vocab-srs word exists counts ONCE (bare-word ids)', () => {
    /* the real id formats: vocab-srs ids are the BARE word (`voc-anokata`),
     * legacy rows carry the chapter (`w-fm01-anokata`) — the queue's stem
     * law matches them both to the word `anokata`. */
    const out = dedupeItemDues([
      item('vocab', 'voc-anokata', '2026-12-22T09:00:00Z'),
      item('legacy', 'w-fm01-anokata', '2026-12-22T10:00:00Z', 'w'),
      item('legacy', 's-fm01-anokata', '2026-12-23T10:00:00Z', 's'),
    ]);
    expect(out).toHaveLength(1);
    expect(out[0]!.kind).toBe('vocab');
  });

  it('a legacy kj row whose kanji-srs card exists never counts', () => {
    const out = dedupeItemDues([
      item('kanji', 'kj-4eba', '2026-12-21T09:00:00Z'),
      item('legacy', 'kj-rec-kj-4eba', '2026-12-21T10:00:00Z', 'kj-rec'),
      item('legacy', 'kj-wri-kj-4eba', '2026-12-21T11:00:00Z', 'kj-wri'),
    ]);
    expect(out).toHaveLength(1);
    expect(out[0]!.kind).toBe('kanji');
  });

  it('a legacy gr row whose grammar-srs card exists never counts', () => {
    const out = dedupeItemDues([
      item('grammar', 'gr-desu-identity', '2026-12-21T09:00:00Z'),
      item('legacy', 'gr-fm01-desu-identity', '2026-12-21T10:00:00Z', 'gr'),
    ]);
    expect(out).toHaveLength(1);
  });

  it('an orphan legacy row (no modern twin) still counts once', () => {
    const out = dedupeItemDues([item('legacy', 'chrk-fm01-l02', '2026-12-21T10:00:00Z', 'chrk')]);
    expect(out).toHaveLength(1);
    expect(out[0]!.kind).toBe('legacy');
  });

  it('the same kind+id never counts twice', () => {
    const out = dedupeItemDues([
      item('vocab', 'voc-x', '2026-12-21T09:00:00Z'),
      item('vocab', 'voc-x', '2026-12-22T09:00:00Z'),
    ]);
    expect(out).toHaveLength(1);
  });
});
