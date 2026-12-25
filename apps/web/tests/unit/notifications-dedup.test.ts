/**
 * POST-RELEASE CP13 — the in-app notification DEDUPE + EMIT DOOR laws.
 *
 * The owner's exact checklist under test:
 *  1. dedupe survives a REFRESH and a browser RESTART (the persistent
 *     store owns the truth, the memory mirror is only a cache);
 *  2. a repeated emit (the multi-mount / interval tick law) never
 *     duplicates;
 *  3. the daily scope returns the NEXT local day (a reminder comes back
 *     tomorrow, never twice today);
 *  4. the session scope dies with the tab (wiped storage), survives a
 *     reload (sessionStorage);
 *  5. a category turned OFF emits nothing — the settings law;
 *  6. a storage failure (quota / private mode) never crashes the emitter
 *     — the in-memory twin keeps the tab honest;
 *  7. a peer tab's 'shown' ack marks the key (a peer never repeats).
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { state } = vi.hoisted(() => ({
  state: { local: new Map<string, string>(), session: new Map<string, string>() },
}));

function fakeWindow(opts: { failLocal?: boolean } = {}) {
  return {
    localStorage: {
      getItem: (key: string) => state.local.get(key) ?? null,
      setItem: (key: string, value: string) => {
        if (opts.failLocal) throw new DOMException('quota');
        state.local.set(key, value);
      },
      removeItem: (key: string) => void state.local.delete(key),
    },
    sessionStorage: {
      getItem: (key: string) => state.session.get(key) ?? null,
      setItem: (key: string, value: string) => state.session.set(key, value),
      removeItem: (key: string) => void state.session.delete(key),
    },
    dispatchEvent: () => true,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  };
}

import {
  claimNotification,
  isNotificationClaimed,
  markNotificationShownByPeer,
  resetDedupeForTests,
  resetDedupeMirrorForTests,
} from '@/modules/notifications/dedup';
import { notify, handlePeerAck } from '@/modules/notifications/emit';
import { resetBusForTests, subscribeToNotifications } from '@/modules/notifications/bus';
import { setCategoryEnabled, INAPP_SETTINGS_KEY } from '@/modules/notifications/settings';

function collect() {
  const shown: string[] = [];
  const unsubscribe = subscribeToNotifications((n) => shown.push(`${n.category}:${n.title}`));
  return { shown, unsubscribe };
}

describe('CP13 — the dedupe store', () => {
  beforeEach(() => {
    state.local.clear();
    state.session.clear();
    vi.stubGlobal('window', fakeWindow());
  });
  afterEach(() => {
    resetDedupeForTests();
    vi.unstubAllGlobals();
  });

  it('the first caller claims, later mounts never repeat', () => {
    expect(claimNotification('goal:2026-12-25', 'day', '2026-12-25')).toBe(true);
    expect(claimNotification('goal:2026-12-25', 'day', '2026-12-25')).toBe(false);
    expect(claimNotification('goal:2026-12-25', 'day', '2026-12-25')).toBe(false);
  });

  it('a claim survives a refresh and a restart (only the mirror resets)', () => {
    expect(claimNotification('streak:2026-12-25', 'day', '2026-12-25')).toBe(true);
    resetDedupeMirrorForTests(); // ← the fresh page load
    expect(claimNotification('streak:2026-12-25', 'day', '2026-12-25')).toBe(false);
    expect(isNotificationClaimed('streak:2026-12-25', 'day', '2026-12-25')).toBe(true);
  });

  it('the next local day claims again (a daily event, not a once-ever)', () => {
    expect(claimNotification('reminder:2026-12-25', 'day', '2026-12-25')).toBe(true);
    expect(claimNotification('reminder:2026-12-26', 'day', '2026-12-26')).toBe(true);
  });

  it('the session scope dies with the tab but survives a reload', () => {
    expect(claimNotification('password-changed', 'session', '2026-12-25')).toBe(true);
    resetDedupeMirrorForTests(); // ← a reload keeps sessionStorage
    expect(claimNotification('password-changed', 'session', '2026-12-25')).toBe(false);
    state.session.clear(); // ← the tab closes
    resetDedupeMirrorForTests();
    expect(claimNotification('password-changed', 'session', '2026-12-25')).toBe(true);
  });

  it('a peer tab ack marks the key without claiming', () => {
    handlePeerAck({ type: 'shown', key: 'goal:2026-12-25', scope: 'day', dayKey: '2026-12-25' });
    expect(claimNotification('goal:2026-12-25', 'day', '2026-12-25')).toBe(false);
  });

  it('a peer ack for a DIFFERENT day never blocks today', () => {
    markNotificationShownByPeer('goal:2026-12-24', 'day', '2026-12-24');
    expect(claimNotification('goal:2026-12-25', 'day', '2026-12-25')).toBe(true);
  });

  it('a blocked storage never crashes — the memory twin keeps the law', () => {
    vi.unstubAllGlobals();
    vi.stubGlobal('window', fakeWindow({ failLocal: true }));
    expect(() => claimNotification('sync-fail', 'day', '2026-12-25')).not.toThrow();
    expect(claimNotification('sync-fail', 'day', '2026-12-25')).toBe(false);
  });
});

describe('CP13 — the emit door', () => {
  beforeEach(() => {
    state.local.delete(INAPP_SETTINGS_KEY);
    state.local.clear();
    state.session.clear();
    vi.stubGlobal('window', fakeWindow());
    resetDedupeForTests();
  });
  afterEach(() => {
    resetBusForTests();
    resetDedupeForTests();
    vi.unstubAllGlobals();
  });

  it('emits once; repeated emits (re-mounts / ticks) never duplicate', () => {
    const { shown, unsubscribe } = collect();
    const opts = {
      category: 'goal-reached' as const,
      title: 'هدف امروز کامل شد',
      body: '۲۰ مرور امروز کامل شد.',
      dedupe: { key: 'goal:2026-12-25', scope: 'day' as const, dayKey: '2026-12-25' },
    };
    notify(opts);
    notify(opts);
    notify(opts);
    expect(shown).toHaveLength(1);
    unsubscribe();
  });

  it('the claim survives a refresh — the second page load stays silent', () => {
    const { shown, unsubscribe } = collect();
    const opts = {
      category: 'review-reminder' as const,
      title: 'وقت مرور هاناسو',
      body: '۱۲ کارت مرور امروز در دسترس است.',
      dedupe: { key: 'reminder:2026-12-25', scope: 'day' as const, dayKey: '2026-12-25' },
    };
    notify(opts);
    expect(shown).toHaveLength(1);
    resetDedupeMirrorForTests(); // ← the refresh
    notify(opts);
    expect(shown).toHaveLength(1);
    unsubscribe();
  });

  it('a category turned OFF emits nothing; turning it back on emits again', () => {
    const { shown, unsubscribe } = collect();
    setCategoryEnabled('streak-risk', false);
    notify({
      category: 'streak-risk',
      title: 'زنجیرهٔ استمرارت در خطر است',
      body: 'یک مرور کافی است.',
      dedupe: { key: 'streak:2026-12-25', scope: 'day', dayKey: '2026-12-25' },
    });
    expect(shown).toHaveLength(0);
    setCategoryEnabled('streak-risk', true);
    notify({
      category: 'streak-risk',
      title: 'زنجیرهٔ استمرارت در خطر است',
      body: 'یک مرور کافی است.',
      dedupe: { key: 'streak:2026-12-25', scope: 'day', dayKey: '2026-12-25' },
    });
    expect(shown).toHaveLength(1);
    unsubscribe();
  });

  it('an emit WITHOUT a dedupe key always displays (the interactive confirmations)', () => {
    const { shown, unsubscribe } = collect();
    notify({ category: 'security', title: 'رمز عبور تغییر کرد', body: 'رمز جدید اعمال شد.' });
    notify({ category: 'security', title: 'رمز عبور تغییر کرد', body: 'رمز جدید اعمال شد.' });
    expect(shown).toHaveLength(2);
    unsubscribe();
  });
});
