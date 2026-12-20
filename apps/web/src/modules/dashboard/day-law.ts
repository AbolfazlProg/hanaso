/**
 * HANASO — the dashboard DAY LAW (HOME-DASHBOARD CP-1, 2026-12-20) — PURE.
 *
 * One timezone-aware calendar-day law shared by the learning streak, the
 * activity calendar, the daily goal and the forecast (owner order: «منطقه
 * زمانی کاربر رعایت شود؛ محاسبه استمرار در نیمه‌شب، تغییر ساعت تابستانی و
 * تغییر منطقه زمانی صحیح باشد»).
 *
 * Why Intl instead of fixed offsets: day keys are derived by RENDERING each
 * timestamp in the learner's IANA zone (`en-CA` → YYYY-MM-DD) — the timezone
 * database itself decides where the local day boundary falls, so midnight
 * and DST transitions (where they exist) are correct by construction. No
 * 24h arithmetic ever decides a boundary: a day STEP re-keys its result
 * through the zone, it never assumes 24h == 1 local day.
 *
 * A timezone CHANGE never corrupts history: nothing is stored per-day — the
 * streak/calendar are DERIVED from raw timestamps under the learner's
 * CURRENT zone on every render (changing the zone re-derives every day key
 * from the same events — the honest behavior).
 */

/** The product default (HANASO's audience) — one constant, no duplicates. */
export const DEFAULT_LEARNER_TZ = 'Asia/Tehran';

/** A trusted IANA zone list for the settings select (validated server-side). */
export const LEARNER_TZ_CHOICES: readonly string[] = [
  'Asia/Tehran',
  'Asia/Dubai',
  'Asia/Istanbul',
  'Asia/Kuala_Lumpur',
  'Asia/Tokyo',
  'Europe/London',
  'Europe/Berlin',
  'Europe/Stockholm',
  'America/New_York',
  'America/Chicago',
  'America/Los_Angeles',
  'America/Toronto',
  'Australia/Sydney',
  'UTC',
];

/** True when `tz` is a real IANA zone Intl can render (validation law). */
export function isValidTimeZone(tz: string): boolean {
  if (!tz || tz.length > 64) return false;
  try {
    new Intl.DateTimeFormat('en-CA', { timeZone: tz }).format(0);
    return true;
  } catch {
    return false;
  }
}

/** The local calendar day of `ts` in `tz` — 'YYYY-MM-DD' (the day key). */
export function localDayKey(ts: Date | number, tz: string): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: tz,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(ts instanceof Date ? ts : new Date(ts));
}

/**
 * The day key `deltaDays` after `key` (delta 0 → same key).
 *
 * PURE calendar-DATE arithmetic: day keys are local calendar dates, and the
 * key sequence of ANY zone is just consecutive dates — so stepping a key is
 * date math (UTC-anchored, DST-free), NOT wall-clock ±24h. (The CP-1 first
 * draft added 24h to UTC-midnight and re-keyed through the zone — across a
 * spring-forward, UTC-midnight renders as the PREVIOUS local evening and
 * the +24h step landed on the SAME local day; caught by the DST unit test.)
 * The learner's zone only decides WHICH timestamp maps to which key — that
 * is localDayKey's job, already correct.
 */
export function shiftDayKey(key: string, deltaDays: number): string {
  const [y = 0, m = 1, d = 1] = key.split('-').map(Number);
  const utcMs = Date.UTC(y, m - 1, d) + deltaDays * 24 * 3600 * 1000;
  const t = new Date(utcMs);
  const p = (n: number) => String(n).padStart(2, '0');
  return `${t.getUTCFullYear()}-${p(t.getUTCMonth() + 1)}-${p(t.getUTCDate())}`;
}

/** Calendar-day distance from key a to key b (b − a, in days). */
export function dayKeyDiff(a: string, b: string): number {
  const [ay = 0, am = 1, ad = 1] = a.split('-').map(Number);
  const [by = 0, bm = 1, bd = 1] = b.split('-').map(Number);
  return Math.round((Date.UTC(by, bm - 1, bd) - Date.UTC(ay, am - 1, ad)) / (24 * 3600 * 1000));
}

/* ==========================================================================
 * THE PERSIAN-WEEK LAW (OWNER UI/UX PASS 2026-12-20) — the streak strip shows
 * the CURRENT week شنبه→جمعه (never a rolling 7-day window: the owner's
 * «which day is which» readability law). Pure date-key math, UTC-anchored —
 * a date key IS a calendar date, so weekday derivation is timezone-free by
 * construction.
 * ========================================================================== */

/** The UTC-anchored instant of a date key (weekday math only — never a wall time). */
function keyToUtc(key: string): Date {
  const [y = 0, m = 1, d = 1] = key.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

/** True when the calendar-day key is a شنبه (the Persian week start). */
function isSaturdayKey(key: string): boolean {
  return keyToUtc(key).getUTCDay() === 6; // 0=Sun … 6=Sat
}

/** True when `key` is AFTER `todayKey` (strictly; lexicographic == chronological for YYYY-MM-DD). */
export function isFutureDayKey(key: string, todayKey: string): boolean {
  return key > todayKey;
}

/**
 * The Persian week (شنبه…جمعه) CONTAINING `todayKey` — exactly 7 keys,
 * Saturday first. Today=Saturday → the week starts today; today=جمعه →
 * the week ends today. A `todayKey` of any weekday walks back at most 6
 * days to شنبه (pure calendar math; month/year boundaries are inherent
 * to the date arithmetic, DST can never interfere with a date key).
 */
export function persianWeekKeys(todayKey: string): string[] {
  let start = todayKey;
  for (let i = 0; i < 7 && !isSaturdayKey(start); i += 1) {
    start = shiftDayKey(start, -1);
  }
  return Array.from({ length: 7 }, (_, i) => shiftDayKey(start, i));
}

/** The fa-IR weekday LETTER of a calendar-day key (شنبه→'ش' … جمعه→'ج'). */
export function faWeekdayLetter(key: string): string {
  return new Intl.DateTimeFormat('fa-IR', { weekday: 'narrow', timeZone: 'UTC' }).format(keyToUtc(key));
}

/** The fa-IR weekday NAME of a calendar-day key ('شنبه' … 'جمعه'). */
export function faWeekdayName(key: string): string {
  return new Intl.DateTimeFormat('fa-IR', { weekday: 'long', timeZone: 'UTC' }).format(keyToUtc(key));
}

/**
 * THE STREAK LAW (pure). `activeKeys` = days with real activity (the caller
 * derives them from revlogs + station completions with `localDayKey`).
 *
 * Law (owner order): an active TODAY counts and the streak runs to today;
 * if today is still quiet, an unbroken chain ENDING YESTERDAY still shows
 * (non-punitive: the day is not over — nothing on screen says «lost»); any
 * earlier gap → 0. Never padded, never faked.
 *
 * `longestInWindow` = the longest unbroken chain among the provided keys
 * (for the stats page — bounded by the window the caller loaded).
 */
export function streakLaw(
  activeKeys: ReadonlySet<string>,
  todayKey: string,
): { days: number; endsToday: boolean; longestInWindow: number } {
  const yesterdayKey = shiftDayKey(todayKey, -1);
  const endsToday = activeKeys.has(todayKey);
  const anchor = endsToday ? todayKey : activeKeys.has(yesterdayKey) ? yesterdayKey : null;

  let days = 0;
  if (anchor) {
    let key = anchor;
    while (activeKeys.has(key)) {
      days += 1;
      key = shiftDayKey(key, -1);
    }
  }

  let longestInWindow = 0;
  let run = 0;
  let prev: string | null = null;
  for (const key of [...activeKeys].sort()) {
    run = prev && dayKeyDiff(prev, key) === 1 ? run + 1 : 1;
    if (run > longestInWindow) longestInWindow = run;
    prev = key;
  }
  return { days, endsToday, longestInWindow };
}
