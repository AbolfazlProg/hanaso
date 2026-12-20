/**
 * PHASE-3 CP-1 — the PWA UX policy (modules/pwa/policy.ts).
 *
 * The install offer must be a quiet, dismissible suggestion; the update bar
 * must never cover a working review session or an auth form.
 */
import { describe, expect, it } from 'vitest';

import {
  INSTALL_COOLDOWN_MS,
  INSTALL_DISMISS_KEY,
  isStandaloneDisplay,
  readInstallDismissedAt,
  shouldOfferInstall,
  shouldOfferUpdate,
  writeInstallDismissedAt,
} from '@/modules/pwa/policy';

const NOW = Date.UTC(2026, 11, 21, 9, 0, 0);
const DAY = 24 * 60 * 60 * 1000;

function input(overrides: Partial<Parameters<typeof shouldOfferInstall>[0]> = {}) {
  return {
    standalone: false,
    hasPrompt: true,
    online: true,
    pathname: '/',
    dismissedAt: null,
    now: NOW,
    ...overrides,
  };
}

describe('pwa policy — the install offer', () => {
  it('offers on a calm top-level page when the browser raised the prompt', () => {
    expect(shouldOfferInstall(input())).toBe(true);
    expect(shouldOfferInstall(input({ pathname: '/learn' }))).toBe(true);
    expect(shouldOfferInstall(input({ pathname: '/settings' }))).toBe(true);
  });

  it('never offers when already standalone, without a real prompt, or offline', () => {
    expect(shouldOfferInstall(input({ standalone: true }))).toBe(false);
    expect(shouldOfferInstall(input({ hasPrompt: false }))).toBe(false);
    expect(shouldOfferInstall(input({ online: false }))).toBe(false);
  });

  it('never offers on immersive/auth/offline surfaces', () => {
    for (const pathname of ['/review', '/review/vocab', '/auth/login', '/auth/signup', '/poc/lesson', '/offline']) {
      expect(shouldOfferInstall(input({ pathname })), pathname).toBe(false);
    }
  });

  it('respects the 7-day dismissal cooldown (a stale dismissal expires)', () => {
    expect(shouldOfferInstall(input({ dismissedAt: NOW - DAY }))).toBe(false);
    expect(shouldOfferInstall(input({ dismissedAt: NOW - INSTALL_COOLDOWN_MS - DAY }))).toBe(true);
  });
});

describe('pwa policy — the update offer', () => {
  it('requires a waiting worker and a surface that is not mid-work', () => {
    expect(shouldOfferUpdate(false, '/')).toBe(false);
    expect(shouldOfferUpdate(true, '/')).toBe(true);
    expect(shouldOfferUpdate(true, '/review')).toBe(false);
    expect(shouldOfferUpdate(true, '/auth/login')).toBe(false);
    expect(shouldOfferUpdate(true, '/settings')).toBe(true);
  });
});

describe('pwa policy — display mode + storage helpers', () => {
  it('detects standalone from navigator or the display-mode media query', () => {
    expect(isStandaloneDisplay(true, false)).toBe(true);
    expect(isStandaloneDisplay(false, true)).toBe(true);
    expect(isStandaloneDisplay(false, false)).toBe(false);
  });

  it('reads/writes the dismissal timestamp; tolerates blocked storage', () => {
    const store = new Map<string, string>();
    const storage = {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => void store.set(k, v),
    };
    writeInstallDismissedAt(storage, 1234);
    expect(store.get(INSTALL_DISMISS_KEY)).toBe('1234');
    expect(readInstallDismissedAt(storage)).toBe(1234);
    expect(readInstallDismissedAt(null)).toBeNull();
    writeInstallDismissedAt(null, 9); // must not throw
  });

  it('returns null for a corrupted dismissal value', () => {
    const storage = { getItem: () => 'not-a-number', setItem: () => {} };
    expect(readInstallDismissedAt(storage)).toBeNull();
  });
});
