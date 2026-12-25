/**
 * HANASO — the in-app notification CATEGORY SETTINGS (POST-RELEASE CP13).
 *
 * The owner law: every notification category can be enabled/disabled
 * independently, and the choice is remembered. This is the IN-APP track's
 * settings — fully separate from the Web-Push permission (that one lives
 * in notification-setting.tsx and needs the browser prompt). Turning a
 * category off here never disables the web-push reminder and vice versa.
 *
 * Storage: localStorage `hanaso.notifInAppSettings.v1` (persists across
 * refresh/restart, shared across tabs). Unknown/new categories default to
 * ON (a new event family is never silently muted). Cross-tab surfaces stay
 * fresh through the window event + the BroadcastChannel ping + the storage
 * event (three transports, one re-read).
 */
import { NOTIFICATION_CATEGORIES, normalizeCategory, type NotificationCategory } from './types';

export const INAPP_SETTINGS_KEY = 'hanaso.notifInAppSettings.v1';
export const INAPP_SETTINGS_EVENT = 'hanaso:notif-settings';

/** Defaults: every category ON (an opt-out, never an opt-in). */
export const DEFAULT_INAPP_SETTINGS: Record<NotificationCategory, boolean> = {
  'review-reminder': true,
  'streak-risk': true,
  'streak-kept': true,
  'goal-reached': true,
  lesson: true,
  sync: true,
  security: true,
  recovery: true,
};

type MinimalStorage = Pick<Storage, 'getItem' | 'setItem'>;

function safeStorage(): MinimalStorage | null {
  try {
    if (typeof window === 'undefined') return null;
    const store = window.localStorage;
    if (!store) return null;
    return store;
  } catch {
    return null;
  }
}

function readSettings(): Record<NotificationCategory, boolean> {
  const merged = { ...DEFAULT_INAPP_SETTINGS };
  const store = safeStorage();
  if (!store) return merged;
  try {
    const raw = store.getItem(INAPP_SETTINGS_KEY);
    if (!raw) return merged;
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    for (const category of NOTIFICATION_CATEGORIES) {
      if (typeof parsed[category] === 'boolean') merged[category] = parsed[category] as boolean;
    }
  } catch {
    /* corruption — defaults, never a crash */
  }
  return merged;
}

/** Is this category enabled right now? (unknown inputs → the default ON) */
export function isCategoryEnabled(category: NotificationCategory): boolean {
  return readSettings()[category] ?? true;
}

/** The whole map (the settings UI + tests). */
export function readCategorySettings(): Record<NotificationCategory, boolean> {
  return readSettings();
}

/** Persist one category's choice and ping every surface (this tab + peers). */
export function setCategoryEnabled(category: NotificationCategory, enabled: boolean): void {
  const next = readSettings();
  next[category] = enabled;
  const store = safeStorage();
  if (store) {
    try {
      store.setItem(INAPP_SETTINGS_KEY, JSON.stringify(next));
    } catch {
      /* blocked storage — this tab still honors the change until reload */
    }
  }
  try {
    window.dispatchEvent(new CustomEvent(INAPP_SETTINGS_EVENT, { detail: { category, enabled } }));
  } catch {
    /* no CustomEvent — surfaces re-read on their next mount */
  }
  try {
    const channel = new BroadcastChannel('hanaso:notifications');
    channel.postMessage({ type: 'settings', category, enabled });
    channel.close();
  } catch {
    /* no BroadcastChannel — the storage event below still refreshes peers */
  }
}

/**
 * Subscribe to setting changes (the settings UI, the notification host).
 * Covers: same-tab event, cross-tab BroadcastChannel, cross-tab storage.
 */
export function subscribeToCategorySettings(listener: () => void): () => void {
  try {
    window.addEventListener(INAPP_SETTINGS_EVENT, listener);
  } catch {
    /* no window — nothing to wire */
  }
  let channel: BroadcastChannel | null = null;
  try {
    channel = new BroadcastChannel('hanaso:notifications');
    channel.onmessage = (event: MessageEvent) => {
      const data = event.data as { type?: string } | null;
      if (data?.type === 'settings') listener();
    };
  } catch {
    /* no BroadcastChannel — storage event still fires cross-tab */
  }
  const onStorage = (event: Event) => {
    const e = event as StorageEvent;
    if (e.key === INAPP_SETTINGS_KEY) listener();
  };
  try {
    window.addEventListener('storage', onStorage);
  } catch {
    /* no window */
  }
  return () => {
    try {
      window.removeEventListener(INAPP_SETTINGS_EVENT, listener);
      window.removeEventListener('storage', onStorage);
    } catch {
      /* already gone */
    }
    try {
      channel?.close();
    } catch {
      /* already closed */
    }
  };
}

/** Validate a raw category value for the settings API (null = bad input). */
export function asCategory(value: unknown): NotificationCategory | null {
  return normalizeCategory(value);
}
