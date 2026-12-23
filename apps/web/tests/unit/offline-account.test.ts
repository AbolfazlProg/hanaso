// @vitest-environment jsdom
/**
 * OFFLINE-FIRST CP-1 — the offline ACCOUNT MARKER + learnerKey laws.
 *
 *  - the marker stores ONLY the non-sensitive facts (userId + names + the
 *    browser-local id) — no token, no secret;
 *  - resolveLearnerKey: signed in → `user:<id>`; otherwise `local:<id>`;
 *  - replayableLearnerKeys: the current key + the pre-signup local key (the
 *    guest→account upgrade path) — another account's key is NEVER included;
 *  - a corrupt/blocked marker degrades to anonymous (never a crash).
 */
import { beforeEach, describe, expect, it, vi } from 'vitest';

import {
  clearOfflineAccount,
  ensureAccountMarkerChecked,
  offlineAccountName,
  readOfflineAccount,
  replayableLearnerKeys,
  resolveLearnerKey,
  saveOfflineAccount,
} from '@/modules/offline/account';

const MARKER_KEY = 'hanaso.offlineAccount.v1';

describe('the offline account marker', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('stores only the non-sensitive facts — never a token or secret', () => {
    saveOfflineAccount({ userId: 'u-1', displayName: 'یکی', username: 'yuki' });
    const raw = window.localStorage.getItem(MARKER_KEY) ?? '';
    const marker = readOfflineAccount();
    expect(marker?.userId).toBe('u-1');
    expect(marker?.displayName).toBe('یکی');
    expect(raw).not.toMatch(/token|secret|password|hanaso_session/i);
    expect(raw).not.toMatch(/Bearer|session/i);
  });

  it('the learnerKey follows the account when signed in, the browser otherwise', () => {
    expect(resolveLearnerKey()).toMatch(/^local:/);
    saveOfflineAccount({ userId: 'u-1', displayName: null, username: null });
    expect(resolveLearnerKey()).toBe('user:u-1');
  });

  it('replay keys include the pre-signup LOCAL key (the upgrade path) but never another account', () => {
    const asGuest = resolveLearnerKey();
    saveOfflineAccount({ userId: 'u-1', displayName: null, username: null });
    const keys = replayableLearnerKeys();
    expect(keys).toContain('user:u-1');
    expect(keys).toContain(asGuest);
    expect(keys).not.toContain('user:someone-else');
  });

  it('the display name falls back honestly and clearing works', () => {
    expect(offlineAccountName()).toBeNull();
    saveOfflineAccount({ userId: 'u-1', displayName: null, username: 'yuki' });
    expect(offlineAccountName()).toBe('yuki');
    clearOfflineAccount();
    expect(readOfflineAccount()).toBeNull();
    expect(resolveLearnerKey()).toMatch(/^local:/);
  });

  it('a corrupt marker degrades to anonymous — never a crash', () => {
    window.localStorage.setItem(MARKER_KEY, '{not json');
    expect(readOfflineAccount()).toBeNull();
    expect(resolveLearnerKey()).toMatch(/^local:/);
    window.localStorage.setItem(MARKER_KEY, JSON.stringify({ userId: 42 }));
    expect(readOfflineAccount()).toBeNull();
  });

  it('the shared marker check writes the account from /api/auth/status and is bounded', async () => {
    /* A slow/hung auth endpoint must never block the engine: the check
     * resolves within its bound and keeps the existing marker. */
    vi.stubGlobal(
      'fetch',
      vi.fn(
        () =>
          new Promise(() => {
            /* never settles */
          }),
      ),
    );
    const t0 = Date.now();
    await ensureAccountMarkerChecked();
    expect(Date.now() - t0).toBeLessThan(4000);
    expect(readOfflineAccount()).toBeNull();
    vi.unstubAllGlobals();

    /* A real answer lands the marker. */
    vi.stubGlobal(
      'fetch',
      vi.fn(
        async () =>
          new Response(
            JSON.stringify({
              ok: true,
              data: { authenticated: true, user: { id: 'u-9', displayName: null, username: 'nine' } },
            }),
            { status: 200 },
          ),
      ),
    );
    await ensureAccountMarkerChecked();
    expect(readOfflineAccount()?.userId).toBe('u-9');
    vi.unstubAllGlobals();
  });
});
