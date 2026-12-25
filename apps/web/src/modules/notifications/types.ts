/**
 * HANASO — the IN-APP notification types (POST-RELEASE CP13, 2026-12-25).
 *
 * The two notification TRACKS (the owner law — keep them distinct):
 *  1. WEB PUSH (server → browser, even when the site is CLOSED): the
 *     VAPID + reminder_log infrastructure (HOME-DASHBOARD CP-2). Its own
 *     settings section; its own tests; NOT touched here.
 *  2. IN-APP notifications (THIS module — works with ZERO permission,
 *     inside the open tab): a professional branded surface wired to the
 *     product's REAL events. Nothing here ever asks for a browser
 *     permission and nothing here claims push delivery.
 *
 * Categories = the owner's eight event families. Every category can be
 * turned off independently (the in-app settings section); the dedupe keys
 * make every daily event fire at most once per learner per LOCAL day.
 */

/** The eight event families (settings + icons + copy hang off this). */
export const NOTIFICATION_CATEGORIES = [
  'review-reminder', // یادآور مرور روزانه (in-app، در ساعت انتخابی)
  'streak-risk', // هشدار در خطر بودن زنجیرهٔ استمرار
  'streak-kept', // تثبیت استمرار امروز
  'goal-reached', // رسیدن به هدف روزانه
  'lesson', // رویدادهای درس/ایستگاه (تکمیل ایستگاه)
  'sync', // وضعیت همگام‌سازی و خطاهای مهم آفلاین
  'security', // رویدادهای امنیتی حساب (تغییر رمز، خروج دستگاه‌ها)
  'recovery', // رویدادهای بازیابی حساب
] as const;

export type NotificationCategory = (typeof NOTIFICATION_CATEGORIES)[number];

/** The visual tone — one per category by default, overridable per call. */
export type NotificationTone = 'info' | 'success' | 'warning' | 'error';

/** A notification as the UI host receives it (id is unique per display). */
export interface AppNotification {
  id: string;
  category: NotificationCategory;
  tone: NotificationTone;
  title: string;
  body: string;
  /** Optional CTA — rendered as ONE link-style button (never a trap). */
  action?: { label: string; href: string };
  createdAt: number;
}

/** Default tone per category (one pure source). */
export const CATEGORY_TONE: Record<NotificationCategory, NotificationTone> = {
  'review-reminder': 'info',
  'streak-risk': 'warning',
  'streak-kept': 'success',
  'goal-reached': 'success',
  lesson: 'success',
  sync: 'error',
  security: 'info',
  recovery: 'info',
};

/** A parsed, validated category (unknown values fall back to null). */
export function normalizeCategory(value: unknown): NotificationCategory | null {
  return typeof value === 'string' && (NOTIFICATION_CATEGORIES as readonly string[]).includes(value)
    ? (value as NotificationCategory)
    : null;
}
