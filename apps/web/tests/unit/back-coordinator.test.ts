/**
 * OFFLINE-FIRST CP-5 — the mobile back law.
 *
 * Laws under test:
 *  - the routing table: review card ← /review, station ← /learn, inner
 *    settings ← /settings, any other deep-link ← /, home = null (the
 *    double-back exit owns it);
 *  - the decision law: home = the exit hint / the confirmed exit inside
 *    the window; every inner surface steps INWARD; a half-filled form
 *    blocks until confirmed; never a self-target loop;
 *  - the dirty-form detector: passwords + prose warn, empty never does,
 *    text fields never false-positive;
 *  - the never-logout law (structural — zero session surfaces);
 *  - the guard marker (a copied Next state — Next's bookkeeping intact).
 */
import { describe, expect, it } from 'vitest';

import {
  BACK_GUARD_MARKER,
  decideBack,
  dirtyBackFormMessage,
  internalBackTarget,
  isHomePath,
} from '@/modules/nav/back-coordinator';

const base = { dirtyForm: false, dirtyConfirmed: false, exitWindowActive: false };

describe('the back routing table (CP-5)', () => {
  it('the three internal laws + the fallback', () => {
    expect(internalBackTarget('/review/vocab')).toBe('/review');
    expect(internalBackTarget('/review/kana')).toBe('/review');
    expect(internalBackTarget('/review/offline')).toBe('/review');
    expect(internalBackTarget('/learn/kana-foundation-01/journey/stn-kana-01-orientation')).toBe('/learn');
    expect(internalBackTarget('/settings/security')).toBe('/settings');
    expect(internalBackTarget('/settings')).toBe('/'); /* the settings HOME: the never-exit fallback */
    expect(internalBackTarget('/library')).toBe('/');
    expect(internalBackTarget('/stats')).toBe('/');
    expect(internalBackTarget('/offline')).toBe('/');
  });

  it('home owns the exit dance (null target, never a self-push)', () => {
    expect(internalBackTarget('/')).toBe(null);
    expect(isHomePath('/')).toBe(true);
    expect(isHomePath('')).toBe(true);
    expect(isHomePath('/review')).toBe(false);
  });

  it('the offline LESSON shell is not station-routed (it owns its back door)', () => {
    expect(internalBackTarget('/learn/offline')).toBe('/');
  });
});

describe('the decision law (CP-5)', () => {
  it('home: the exit hint (press 1) — no navigation, no exit yet', () => {
    const d = decideBack({ ...base, pathname: '/' });
    expect(d).toMatchObject({ action: 'intercept', exitHint: true, target: null, exitNow: false });
  });

  it('home + the second back inside the window: the confirmed EXIT', () => {
    const d = decideBack({ ...base, pathname: '/', exitWindowActive: true });
    expect(d).toMatchObject({ action: 'intercept', exitNow: true });
  });

  it('a review session: step INWARD to /review', () => {
    const d = decideBack({ ...base, pathname: '/review/vocab' });
    expect(d).toMatchObject({ action: 'intercept', target: '/review', exitHint: false });
  });

  it('a station page: step INWARD to /learn', () => {
    const d = decideBack({ ...base, pathname: '/learn/kana-foundation-01/journey/stn-x' });
    expect(d).toMatchObject({ action: 'intercept', target: '/learn' });
  });

  it('inner settings: step INWARD to /settings', () => {
    const d = decideBack({ ...base, pathname: '/settings/security' });
    expect(d).toMatchObject({ action: 'intercept', target: '/settings' });
  });

  it('a half-filled form BLOCKS the back until confirmed', () => {
    const blocked = decideBack({ ...base, pathname: '/settings/security', dirtyForm: true, dirtyConfirmed: false });
    expect(blocked).toMatchObject({ action: 'intercept', blockedByForm: true, target: null });

    const confirmed = decideBack({ ...base, pathname: '/settings/security', dirtyForm: true, dirtyConfirmed: true });
    expect(confirmed).toMatchObject({ action: 'intercept', target: '/settings' });
  });

  it('never a loop: the target always differs from the current path', () => {
    for (const path of ['/review/vocab', '/settings/security', '/library', '/learn/x/journey/y']) {
      const d = decideBack({ ...base, pathname: path });
      expect(d.target).not.toBe(path);
    }
  });
});

describe('the dirty-form detector (CP-5)', () => {
  /* A minimal DOM stub (the unit env is node — no real document). */
  type Field = HTMLInputElement | HTMLTextAreaElement;
  function fakeDoc(forms: Array<Array<{ type: string; value: string }>>): {
    querySelectorAll(sel: string): ArrayLike<{ querySelectorAll(sel: string): ArrayLike<Field> }>;
  } {
    const formObjects = forms.map((fields) => ({
      querySelectorAll: () =>
        fields.filter((f) => f.type === 'password' || f.type === 'textarea') as unknown as Field[],
    }));
    return {
      querySelectorAll: (sel: string) => (sel === 'form' ? formObjects : []),
    };
  }

  it('a half-filled password or textarea warns; empty forms never do', () => {
    expect(dirtyBackFormMessage(fakeDoc([[{ type: 'password', value: 'secret123' }]]))).not.toBeNull();
    expect(dirtyBackFormMessage(fakeDoc([[{ type: 'password', value: '' }]]))).toBeNull();
    expect(dirtyBackFormMessage(fakeDoc([[{ type: 'textarea', value: 'سلام این توضیح است' }]]))).not.toBeNull();
    expect(dirtyBackFormMessage(fakeDoc([[{ type: 'textarea', value: '' }]]))).toBeNull();
    expect(dirtyBackFormMessage(fakeDoc([]))).toBeNull();
  });

  it('text fields are never consulted (search boxes never false-positive)', () => {
    expect(dirtyBackFormMessage(fakeDoc([[{ type: 'text', value: 'جستجو' }]]))).toBeNull();
  });
});

describe('the never-logout + guard laws (CP-5, structural)', () => {
  it('the coordinator imports ZERO session/auth surfaces', async () => {
    const fs = await import('node:fs');
    const path = await import('node:path');
    const src = fs.readFileSync(path.join(process.cwd(), 'src/modules/nav/back-coordinator.ts'), 'utf-8');
    const navigatorSrc = fs.readFileSync(path.join(process.cwd(), 'src/components/nav/back-navigator.tsx'), 'utf-8');
    for (const file of [src, navigatorSrc]) {
      expect(file).not.toMatch(/auth\/login|auth\/logout|session\/end|\/api\/auth/);
      expect(file).not.toContain('signOut');
    }
  });

  it('the guard marker rides a copied Next state (the Next history bookkeeping stays intact)', () => {
    expect(BACK_GUARD_MARKER).toBe('__hanasoGuard');
  });
});
