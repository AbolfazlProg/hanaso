'use client';

/**
 * HANASO — the IN-APP NOTIFICATION CATEGORY SETTINGS (POST-RELEASE CP13).
 *
 * The eight event families, each independently toggleable. This is the
 * IN-APP track's home — deliberately SEPARATE from the Web-Push section
 * above it (that one owns the browser permission + the server reminder
 * job): turning a category off here mutes the in-app voice only, and an
 * in-app notification never needs a browser permission to work.
 *
 * The choices persist per browser (localStorage, shared across tabs,
 * surviving refresh/restart); a change lands in every open tab through
 * the settings event + BroadcastChannel + the storage event.
 */
import { useEffect, useState } from 'react';
import { fa } from '@/messages/fa';
import {
  readCategorySettings,
  setCategoryEnabled,
  subscribeToCategorySettings,
} from '@/modules/notifications/settings';
import { notifyDirect } from '@/modules/notifications/emit';
import { NOTIFICATION_CATEGORIES, type NotificationCategory } from '@/modules/notifications/types';

export function InAppNotificationSettings() {
  const [settings, setSettings] = useState<Record<NotificationCategory, boolean> | null>(null);

  useEffect(() => {
    setSettings(readCategorySettings());
    const unsubscribe = subscribeToCategorySettings(() => setSettings(readCategorySettings()));
    return unsubscribe;
  }, []);

  return (
    <div className="flex flex-col gap-3" data-settings-inapp-notifications>
      <p className="text-small leading-[var(--leading-fa)] text-ink-soft">{fa.inAppNotifications.settingsLead}</p>
      <ul className="flex flex-col gap-2">
        {NOTIFICATION_CATEGORIES.map((category) => {
          const on = settings?.[category] ?? true;
          return (
            <li
              key={category}
              className="flex items-center justify-between gap-3 rounded-md border-2 border-ink-faint bg-card p-3"
            >
              <label htmlFor={`notif-${category}`} className="flex min-w-0 flex-col gap-0.5">
                <span className="text-small font-bold text-ink">{fa.inAppNotifications.categoryNames[category]}</span>
                <span className="text-caption leading-[var(--leading-fa)] text-ink-soft">
                  {fa.inAppNotifications.categoryHints[category]}
                </span>
              </label>
              <span className="flex shrink-0 items-center gap-2">
                {/* the honest binary — one chip pair, the radio law of the settings page */}
                <button
                  id={`notif-${category}`}
                  type="button"
                  role="switch"
                  aria-checked={on}
                  aria-label={fa.inAppNotifications.categoryNames[category]}
                  onClick={() => {
                    setCategoryEnabled(category, !on);
                    setSettings(readCategorySettings());
                  }}
                  className={[
                    'flex min-h-11 items-center gap-2 rounded-md border-2 px-4 text-small font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai',
                    on
                      ? 'border-indigo bg-indigo-wash text-indigo'
                      : 'border-ink-faint bg-card text-ink-soft hover:border-ink-soft hover:text-ink',
                  ].join(' ')}
                >
                  {on ? 'روشن' : 'خاموش'}
                </button>
              </span>
            </li>
          );
        })}
      </ul>
      <button
        type="button"
        onClick={() =>
          notifyDirect({
            category: 'goal-reached',
            title: fa.inAppNotifications.goalReachedTitle,
            body: fa.inAppNotifications.goalReachedBody(12),
          })
        }
        className="flex min-h-11 w-fit items-center rounded-md border-2 border-indigo px-5 text-small font-bold text-indigo transition-colors hover:bg-indigo-wash focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai"
      >
        {fa.inAppNotifications.settingsPreview}
      </button>
    </div>
  );
}
