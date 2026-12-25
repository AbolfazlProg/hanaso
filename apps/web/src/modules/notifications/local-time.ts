/**
 * HANASO — the client's LOCAL clock face (POST-RELEASE CP13).
 *
 * The owner law: «زمان‌بندی اعلان‌ها بر اساس روز و ساعت محلی کاربر» — the
 * in-app track schedules on the USER'S LOCAL day/hour. For an open tab the
 * honest "local" is the DEVICE's timezone (what the browser can actually
 * know). This is deliberately a different source than the server-side day
 * law (learner prefs tz) which governs the goal/streak FACTS — the wiring
 * passes each fact's OWN day key so a notification about a Tehran-day fact
 * is deduped on the Tehran day, and a device-local event (sync error,
 * station completion) on the device day.
 */

/** The device's local day key (YYYY-MM-DD in the browser's timezone). */
export function clientLocalDayKey(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** The device's local hour right now (0..23). */
export function clientLocalHour(now: Date = new Date()): number {
  return now.getHours();
}
