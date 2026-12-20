/**
 * HANASO — the dashboard DAY-LAW + ACTIVITY tests (HOME-DASHBOARD CP-1).
 *
 * The owner's laws under test:
 *  - streak counts ONLY real activity (revlogs + real completions);
 *    logins/views/refresh/skip write nothing and never count;
 *  - an active chain ending TODAY counts; a chain ending YESTERDAY still
 *    shows (non-punitive); a gap → 0;
 *  - the learner's timezone decides the day boundary — midnight and DST
 *    correctness come from the tz database (Intl), never fixed offsets;
 *  - a timezone change re-derives the SAME history correctly;
 *  - today's review count (the daily-goal counter) counts valid ratings only.
 */
import { describe, expect, it } from 'vitest';

import { DEFAULT_LEARNER_TZ, isValidTimeZone, localDayKey, shiftDayKey, streakLaw } from '@/modules/dashboard/day-law';
import {
  InMemoryDashboardActivityStore,
  resolveLearnerActivity,
  type ActivityEvent,
} from '@/modules/dashboard/activity';

const TZ = DEFAULT_LEARNER_TZ; // Asia/Tehran (fixed +03:30 — no DST)

/** 2026-12-20 12:00 Tehran = 08:30 UTC. */
const NOW = new Date('2026-12-20T08:30:00Z');

function at(dayKey: string, utcHour: number): Date {
  return new Date(`${dayKey}T${String(utcHour).padStart(2, '0')}:00:00Z`);
}

describe('day-law — localDayKey', () => {
  it('renders the Tehran calendar day (UTC+3:30)', () => {
    // 21:00 UTC on the 19th = 00:30 Tehran on the 20th → the 20th
    expect(localDayKey(new Date('2026-12-19T21:00:00Z'), TZ)).toBe('2026-12-20');
    // 20:00 UTC on the 19th = 23:30 Tehran on the 19th
    expect(localDayKey(new Date('2026-12-19T20:00:00Z'), TZ)).toBe('2026-12-19');
  });

  it('respects the learner zone (UTC renders its own day)', () => {
    expect(localDayKey(new Date('2026-12-19T23:30:00Z'), 'UTC')).toBe('2026-12-19');
    expect(localDayKey(new Date('2026-12-19T23:30:00Z'), 'Asia/Tokyo')).toBe('2026-12-20');
  });

  it('validates IANA zones (the settings select + API law)', () => {
    expect(isValidTimeZone('Asia/Tehran')).toBe(true);
    expect(isValidTimeZone('America/New_York')).toBe(true);
    expect(isValidTimeZone('Not/AZone')).toBe(false);
    expect(isValidTimeZone('')).toBe(false);
  });

  it('shiftDayKey walks CALENDAR dates exactly (pure date math — the DST trap)', () => {
    // The first draft stepped UTC-midnight +24h through the zone and the DST
    // spring-forward kept the SAME local day — pure date arithmetic is the law.
    expect(shiftDayKey('2027-03-13', 1)).toBe('2027-03-14');
    expect(shiftDayKey('2027-03-14', -1)).toBe('2027-03-13');
    expect(shiftDayKey('2027-03-13', 7)).toBe('2027-03-20');
    expect(shiftDayKey('2027-01-01', -1)).toBe('2026-12-31');
  });
});

describe('day-law — streakLaw', () => {
  it('counts a chain ending today', () => {
    const keys = new Set(['2026-12-18', '2026-12-19', '2026-12-20']);
    expect(streakLaw(keys, '2026-12-20')).toEqual({ days: 3, endsToday: true, longestInWindow: 3 });
  });

  it('a chain ending YESTERDAY still shows (non-punitive: the day is not over)', () => {
    const keys = new Set(['2026-12-18', '2026-12-19']);
    const law = streakLaw(keys, '2026-12-20');
    expect(law.days).toBe(2);
    expect(law.endsToday).toBe(false);
  });

  it('a gap before today AND yesterday breaks the chain → 0', () => {
    const keys = new Set(['2026-12-16', '2026-12-17', '2026-12-18']);
    expect(streakLaw(keys, '2026-12-20').days).toBe(0);
  });

  it('a gap YESTERDAY-morning keeps only the live chain ending yesterday', () => {
    // {16,17,19}: the unbroken chain ENDING at 19 is just 19 itself → 1
    const keys = new Set(['2026-12-16', '2026-12-17', '2026-12-19']);
    expect(streakLaw(keys, '2026-12-20').days).toBe(1);
    expect(streakLaw(keys, '2026-12-20').endsToday).toBe(false);
  });

  it('an empty history → 0 (a brand-new learner)', () => {
    expect(streakLaw(new Set(), '2026-12-20').days).toBe(0);
  });

  it('longestInWindow is measured across gaps (the stats-page number)', () => {
    const keys = new Set(['2026-12-10', '2026-12-11', '2026-12-12', '2026-12-18', '2026-12-19']);
    expect(streakLaw(keys, '2026-12-20').longestInWindow).toBe(3);
  });
});

describe('activity — the real-activity law', () => {
  /** Fake store: only REAL events (reviews + completions) are ever listed. */
  const mkStore = (events: ActivityEvent[]) => new InMemoryDashboardActivityStore([() => events]);

  it('reviews AND real station completions both mark a day active', async () => {
    const store = mkStore([
      { at: at('2026-12-20', 5), kind: 'review' },
      { at: at('2026-12-19', 6), kind: 'station' },
    ]);
    const out = await resolveLearnerActivity('u1', TZ, NOW, store, 7);
    expect(out.streakDays).toBe(2);
    expect(out.endsToday).toBe(true);
    expect(out.todayReviews).toBe(1);
  });

  it('logins/views/refresh NEVER count (they write no event)', async () => {
    // the store lists ONLY what the engines wrote — nothing for a view-only day
    const out = await resolveLearnerActivity('u1', TZ, NOW, mkStore([]), 7);
    expect(out.streakDays).toBe(0);
    expect(out.calendar.every((d) => !d.active)).toBe(true);
  });

  it('the streak crosses the learner midnight correctly (before 00:30 UTC = new Tehran day)', async () => {
    // 2026-12-19 20:00 UTC = 2026-12-19 23:30 Tehran (still the 19th);
    // 2026-12-19 21:00 UTC = 2026-12-20 00:30 Tehran (the 20th)
    const store = mkStore([
      { at: new Date('2026-12-18T10:00:00Z'), kind: 'review' },
      { at: new Date('2026-12-19T20:00:00Z'), kind: 'review' },
      { at: new Date('2026-12-19T21:00:00Z'), kind: 'review' },
    ]);
    const out = await resolveLearnerActivity('u1', TZ, NOW, store, 7);
    expect(out.streakDays).toBe(3); // 18th + 19th + 20th — the 21:00Z event IS today
    expect(out.endsToday).toBe(true);
  });

  it('a timezone change re-derives the same history correctly', async () => {
    // One review at 2026-12-19T23:30Z: Tehran reads it the 20th, Tokyo the 20th (08:30), UTC the 19th.
    const store = mkStore([{ at: new Date('2026-12-19T23:30:00Z'), kind: 'review' }]);
    const inTehran = await resolveLearnerActivity('u1', TZ, NOW, store, 3);
    const inTokyo = await resolveLearnerActivity('u1', 'Asia/Tokyo', NOW, store, 3);
    const inUtc = await resolveLearnerActivity('u1', 'UTC', NOW, store, 3);
    expect(inTehran.endsToday).toBe(true);
    expect(inTokyo.endsToday).toBe(true);
    expect(inUtc.endsToday).toBe(false); // it was YESTERDAY in UTC — still a live chain
    expect(inUtc.streakDays).toBe(1);
  });

  it("todayReviews counts only TODAY'S reviews (the daily-goal counter)", async () => {
    const store = mkStore([
      { at: at('2026-12-20', 4), kind: 'review' },
      { at: at('2026-12-20', 7), kind: 'review' },
      { at: at('2026-12-19', 7), kind: 'review' },
      { at: at('2026-12-20', 8), kind: 'station' },
    ]);
    const out = await resolveLearnerActivity('u1', TZ, NOW, store, 7);
    expect(out.todayReviews).toBe(2);
    expect(out.todayStations).toBe(1);
  });

  it('the calendar strip is the requested length, oldest → today', async () => {
    const out = await resolveLearnerActivity('u1', TZ, NOW, mkStore([]), 14);
    expect(out.calendar).toHaveLength(14);
    expect(out.calendar[out.calendar.length - 1]!.dateKey).toBe('2026-12-20');
    expect(out.calendar[0]!.dateKey).toBe('2026-12-07');
  });

  it('older-than-window events never corrupt the window', async () => {
    const store = mkStore([{ at: at('2026-11-01', 5), kind: 'review' }]);
    const out = await resolveLearnerActivity('u1', TZ, NOW, store, 14);
    expect(out.streakDays).toBe(0);
    expect(out.calendar.every((d) => !d.active)).toBe(true);
  });

  it('DST zones keep working across a spring-forward day (America/New_York)', async () => {
    const nyNow = new Date('2027-03-15T12:00:00Z'); // 08:00 NY on the 15th
    const store = mkStore([
      { at: new Date('2027-03-13T18:00:00Z'), kind: 'review' }, // 13th NY
      { at: new Date('2027-03-14T18:00:00Z'), kind: 'review' }, // 14th NY (DST day)
      { at: new Date('2027-03-15T13:00:00Z'), kind: 'review' }, // 15th NY
    ]);
    const out = await resolveLearnerActivity('u1', 'America/New_York', nyNow, store, 7);
    expect(out.streakDays).toBe(3);
    expect(out.endsToday).toBe(true);
  });
});

/* ==============================================================
 * OWNER UI/UX PASS (2026-12-20) — the PERSIAN-WEEK law (the streak
 * strip shows the current week شنبه→جمعه, never a rolling window).
 * ============================================================== */
describe('day-law — the Persian week', () => {
  it('anchors to شنبه and returns exactly 7 consecutive keys Sat→Fri', async () => {
    const { persianWeekKeys } = await import('@/modules/dashboard/day-law');
    // 2026-12-20 is یکشنبه → the week starts 2026-12-19 (شنبه)
    expect(persianWeekKeys('2026-12-20')).toEqual([
      '2026-12-19',
      '2026-12-20',
      '2026-12-21',
      '2026-12-22',
      '2026-12-23',
      '2026-12-24',
      '2026-12-25',
    ]);
  });

  it('today = شنبه → the week starts today (no backward walk)', async () => {
    const { persianWeekKeys } = await import('@/modules/dashboard/day-law');
    // 2026-12-26 is شنبه
    expect(persianWeekKeys('2026-12-26')[0]).toBe('2026-12-26');
    expect(persianWeekKeys('2026-12-26')[6]).toBe('2027-01-01'); // جمعه — a year boundary inside the week
  });

  it('today = جمعه → the week ends today (a 6-day walk back)', async () => {
    const { persianWeekKeys } = await import('@/modules/dashboard/day-law');
    // 2026-12-25 is جمعه → شنبه was 2026-12-19
    expect(persianWeekKeys('2026-12-25')).toEqual([
      '2026-12-19',
      '2026-12-20',
      '2026-12-21',
      '2026-12-22',
      '2026-12-23',
      '2026-12-24',
      '2026-12-25',
    ]);
  });

  it('crosses month boundaries correctly (a mid-month جمعه)', async () => {
    const { persianWeekKeys } = await import('@/modules/dashboard/day-law');
    // 2027-01-01 is جمعه → شنبه was 2026-12-26 (across the year line)
    expect(persianWeekKeys('2027-01-01')).toEqual([
      '2026-12-26',
      '2026-12-27',
      '2026-12-28',
      '2026-12-29',
      '2026-12-30',
      '2026-12-31',
      '2027-01-01',
    ]);
  });

  it('weekday letters: شنبه→ش … جمعه→ج (the strip alphabet)', async () => {
    const { faWeekdayLetter } = await import('@/modules/dashboard/day-law');
    expect(faWeekdayLetter('2026-12-19')).toBe('ش'); // شنبه
    expect(faWeekdayLetter('2026-12-20')).toBe('ی'); // یکشنبه
    expect(faWeekdayLetter('2026-12-25')).toBe('ج'); // جمعه
  });

  it('weekday names: the full fa-IR names for tooltips', async () => {
    const { faWeekdayName } = await import('@/modules/dashboard/day-law');
    expect(faWeekdayName('2026-12-19')).toBe('شنبه');
    expect(faWeekdayName('2026-12-25')).toBe('جمعه');
  });

  it('isFutureDayKey: strictly-later keys only (today is never the future)', async () => {
    const { isFutureDayKey } = await import('@/modules/dashboard/day-law');
    expect(isFutureDayKey('2026-12-21', '2026-12-20')).toBe(true);
    expect(isFutureDayKey('2026-12-20', '2026-12-20')).toBe(false);
    expect(isFutureDayKey('2026-12-19', '2026-12-20')).toBe(false);
  });
});
