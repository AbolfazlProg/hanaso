/**
 * HANASO — date-safe JSON for the offline pack (Phase-3 CP-2).
 *
 * The pack travels from the RSC/JSON API to IndexedDB. `JSON.stringify` turns
 * a Date into a plain string, and the runners expect `dueAt`/`schedule.due`
 * values they can compare — so the marker round-trip keeps the types stable.
 * A pack is data only (never functions), so the marker cannot collide with
 * authored content in practice (its key is namespaced with double underscores).
 */

const DATE_MARKER = '__hanaso_date__';

export function stringifyDates(value: unknown): string {
  /* JSON.stringify calls Date.toJSON BEFORE the replacer, so the replacer
   * receives a plain string — read the ORIGINAL value from the holder. */
  return JSON.stringify(value, function (this: Record<string, unknown>, key: string, val: unknown) {
    if (this[key] instanceof Date) return { [DATE_MARKER]: (this[key] as Date).toISOString() };
    return val;
  });
}

export function parseDates<T>(raw: string): T {
  return JSON.parse(raw, (_key, val) => {
    if (val && typeof val === 'object') {
      const marker = (val as Record<string, unknown>)[DATE_MARKER];
      if (typeof marker === 'string') return new Date(marker);
    }
    return val;
  }) as T;
}
