/**
 * POST-RELEASE CP13 — the in-app CATEGORY SETTINGS laws.
 *
 *  - defaults: every category ON (an opt-out, never an opt-in);
 *  - a toggle persists in localStorage (survives refresh/restart);
 *  - a corrupt store falls back to the defaults — never a crash;
 *  - unknown FUTURE categories default ON (a new event family is never
 *    silently muted by an old stored map);
 *  - the change pings the surfaces (the window event fires).
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { state } = vi.hoisted(() => ({ state: { local: new Map<string, string>(), events: [] as string[] } }));

function fakeWindow() {
  return {
    localStorage: {
      getItem: (key: string) => state.local.get(key) ?? null,
      setItem: (key: string, value: string) => void state.local.set(key, value),
      removeItem: (key: string) => void state.local.delete(key),
    },
    dispatchEvent: (e: { type?: string }) => void state.events.push(String(e?.type ?? 'unknown')),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  };
}

import {
  DEFAULT_INAPP_SETTINGS,
  INAPP_SETTINGS_EVENT,
  INAPP_SETTINGS_KEY,
  isCategoryEnabled,
  readCategorySettings,
  setCategoryEnabled,
} from '@/modules/notifications/settings';
import { NOTIFICATION_CATEGORIES } from '@/modules/notifications/types';

describe('CP13 — the category settings', () => {
  beforeEach(() => {
    state.local.clear();
    state.events.length = 0;
    vi.stubGlobal('window', fakeWindow());
  });
  afterEach(() => vi.unstubAllGlobals());

  it('defaults: all eight categories ON', () => {
    const settings = readCategorySettings();
    expect(Object.keys(settings).sort()).toEqual([...NOTIFICATION_CATEGORIES].sort());
    for (const category of NOTIFICATION_CATEGORIES) {
      expect(settings[category]).toBe(true);
      expect(isCategoryEnabled(category)).toBe(true);
    }
  });

  it('a toggle persists — and survives a reload (storage read)', () => {
    setCategoryEnabled('review-reminder', false);
    setCategoryEnabled('sync', false);
    expect(isCategoryEnabled('review-reminder')).toBe(false);
    expect(isCategoryEnabled('sync')).toBe(false);
    expect(isCategoryEnabled('goal-reached')).toBe(true); // untouched
    /* the raw store carries the truth (the refresh path re-reads it) */
    expect(state.local.has(INAPP_SETTINGS_KEY)).toBe(true);
  });

  it('the change fires the window event (surfaces re-render)', () => {
    setCategoryEnabled('lesson', false);
    expect(state.events).toContain(INAPP_SETTINGS_EVENT);
  });

  it('a corrupt store falls back to defaults — never a crash', () => {
    state.local.set(INAPP_SETTINGS_KEY, '{not json at all');
    expect(readCategorySettings()).toEqual(DEFAULT_INAPP_SETTINGS);
    expect(isCategoryEnabled('sync')).toBe(true);
  });

  it('an old stored map never mutes a NEW category (defaults merge)', () => {
    /* a stored map from a version without `recovery` */
    state.local.set(
      INAPP_SETTINGS_KEY,
      JSON.stringify({ 'review-reminder': false, 'streak-risk': true }),
    );
    expect(isCategoryEnabled('review-reminder')).toBe(false); // the stored choice holds
    for (const category of NOTIFICATION_CATEGORIES) {
      if (category === 'review-reminder') continue;
      expect(isCategoryEnabled(category)).toBe(true); // everything else defaults ON
    }
  });

  it('re-enabling restores the notification (round-trip)', () => {
    setCategoryEnabled('security', false);
    expect(isCategoryEnabled('security')).toBe(false);
    setCategoryEnabled('security', true);
    expect(isCategoryEnabled('security')).toBe(true);
  });
});
