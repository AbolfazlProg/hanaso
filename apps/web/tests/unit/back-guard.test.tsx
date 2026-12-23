// @vitest-environment jsdom
/**
 * OFFLINE-FIRST CP-5 — the mobile back-button law.
 *
 *  - the parent-route mapping (card → hub, station → map, settings sub →
 *    settings main, lesson → its map, home's parents);
 *  - a FRESH document load of an internal page arms the parent sentinel
 *    (a direct deep link never exits the site on back);
 *  - a fresh HOME load arms the exit guard: the first back re-arms (the
 *    toast) and the second within 2s calls history.back() (the ALLOWED
 *    exit); a later press starts the prompt over;
 *  - an in-app soft navigation NEVER re-arms (the real history carries the
 *    back — no traps);
 *  - the guard never touches cookies/sessions (code law — no logout path
 *    exists in it).
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render } from '@testing-library/react';

const routerPush = vi.fn();
vi.mock('next/navigation', () => ({
  usePathname: () => globalThis.__HANASO_PATHNAME__ ?? '/',
  useRouter: () => ({ push: routerPush, replace: vi.fn(), back: vi.fn(), refresh: vi.fn(), prefetch: vi.fn() }),
}));
const toastSpy = vi.fn();
vi.mock('@/lib/toast', () => ({ notify: (...args: unknown[]) => toastSpy(...args) }));

import {
  BackGuard,
  parentRouteOf,
  pendingSentinelForTests,
  resetBackGuardForTests,
} from '@/components/navigation/back-guard';

declare global {
  // eslint-disable-next-line no-var
  var __HANASO_PATHNAME__: string | undefined;
}

function renderGuard(pathname: string): void {
  globalThis.__HANASO_PATHNAME__ = pathname;
  render(<BackGuard />);
}

describe('the parent-route mapping', () => {
  it('maps every real surface to its honest parent', () => {
    expect(parentRouteOf('/review/all')).toBe('/review');
    expect(parentRouteOf('/review/vocab')).toBe('/review');
    expect(parentRouteOf('/review/offline')).toBe('/review');
    expect(parentRouteOf('/learn/kana-foundation-01/journey/stn-kana-01-orientation')).toBe(
      '/learn/kana-foundation-01/journey',
    );
    expect(parentRouteOf('/learn/kana-foundation-01/journey')).toBe('/learn');
    expect(parentRouteOf('/learn')).toBe('/');
    expect(parentRouteOf('/settings/security')).toBe('/settings');
    expect(parentRouteOf('/settings')).toBe('/');
    expect(parentRouteOf('/library')).toBe('/');
    expect(parentRouteOf('/stats')).toBe('/');
    expect(parentRouteOf('/auth/login')).toBe('/');
    expect(parentRouteOf('/offline')).toBe('/');
    expect(parentRouteOf('/unknown-surface')).toBeNull();
  });
});

describe('the back guard', () => {
  beforeEach(() => {
    resetBackGuardForTests();
    routerPush.mockClear();
    toastSpy.mockClear();
    window.history.replaceState(null, '', '/');
  });
  afterEach(() => {
    cleanup();
    globalThis.__HANASO_PATHNAME__ = undefined;
  });

  it('a fresh internal load arms the PARENT sentinel (a deep link never exits)', () => {
    renderGuard('/learn/kana-foundation-01/journey/stn-kana-01-orientation');
    expect(pendingSentinelForTests()).toEqual({
      kind: 'parent',
      to: '/learn/kana-foundation-01/journey',
    });
    expect(window.history.state?.hanasoBackGuard).toBe(true);
  });

  it('the hardware back on a parent sentinel soft-navigates to the parent (deferred past Next popstate processing)', async () => {
    renderGuard('/review/all');
    window.dispatchEvent(new PopStateEvent('popstate'));
    expect(pendingSentinelForTests()).toBeNull();
    await new Promise((resolve) => setTimeout(resolve, 200));
    expect(routerPush).toHaveBeenCalledWith('/review');
  });

  it('a fresh HOME load arms the EXIT guard: first back prompts + re-arms, second within 2s ALLOWS the exit', () => {
    renderGuard('/');
    expect(pendingSentinelForTests()?.kind).toBe('exit');
    const backSpy = vi.spyOn(window.history, 'back').mockImplementation(() => undefined);

    window.dispatchEvent(new PopStateEvent('popstate'));
    expect(toastSpy).toHaveBeenCalledTimes(1); /* «برای خروج دوباره بازگشت را بزن» */
    expect(pendingSentinelForTests()?.kind).toBe('exit'); /* re-armed */

    window.dispatchEvent(new PopStateEvent('popstate')); /* the second press — inside the window */
    expect(backSpy).toHaveBeenCalledTimes(1); /* the exit is ALLOWED */
    expect(pendingSentinelForTests()).toBeNull(); /* not re-armed */
    backSpy.mockRestore();
  });

  it('a LATER second press (outside the 2s window) starts the prompt over (no accidental exit)', () => {
    vi.useFakeTimers();
    renderGuard('/');
    const backSpy = vi.spyOn(window.history, 'back').mockImplementation(() => undefined);
    window.dispatchEvent(new PopStateEvent('popstate'));
    vi.advanceTimersByTime(3000); /* the window closes */
    window.dispatchEvent(new PopStateEvent('popstate'));
    expect(backSpy).not.toHaveBeenCalled(); /* still guarded */
    expect(toastSpy).toHaveBeenCalledTimes(2); /* the prompt shows again */
    backSpy.mockRestore();
    vi.useRealTimers();
  });

  it('an in-app soft navigation NEVER re-arms (the real history carries the back)', () => {
    renderGuard('/');
    pendingSentinelForTests(); /* armed on the fresh load */
    /* an in-app navigation to an internal page: unmount/remount cycle */
    cleanup();
    renderGuard('/learn');
    /* the exit sentinel from home was cleared, and NO parent sentinel armed */
    expect(pendingSentinelForTests()).toBeNull();
  });
});
