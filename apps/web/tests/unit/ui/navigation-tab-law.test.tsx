// @vitest-environment jsdom
/**
 * CP2 (NAVIGATION-TAB LAW, 2026-12-24) — in-site navigation NEVER spawns a
 * new tab/window; only an EXTERNAL link may. Pinned two ways:
 *
 *  1. STRUCTURAL: zero `target="_blank"` and zero `window.open(` in the whole
 *     src tree — a same-origin href must never leave this window, and inside
 *     the installed standalone PWA a _blank rips open an external browser
 *     window out of nowhere (the owner's "extra windows" report). The only
 *     legitimate window-opener is the service worker's
 *     notificationclick `clients.openWindow` — the no-window-at-all last
 *     resort, pinned in pwa-contract.test.ts.
 *  2. BEHAVIOR: the KanjiVG license door (the last same-origin _blank,
 *     kana-card.tsx §12) is now an INLINE fold — fetch-once, expand in place.
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, waitFor } from '@testing-library/react';

import { KanjiVgLicenseFold } from '@/components/curriculum/license-fold';

function walk(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (/\.(tsx?|jsx?)$/.test(name)) out.push(p);
  }
  return out;
}

describe('the navigation-tab law (structural)', () => {
  it('src contains ZERO target="_blank" — every in-site link stays in THIS window', () => {
    const offenders: string[] = [];
    for (const file of walk('src')) {
      if (readFileSync(file, 'utf8').includes('target="_blank')) offenders.push(file);
    }
    expect(offenders).toEqual([]);
  });

  it('src contains ZERO window.open( — no scripted new windows either', () => {
    const offenders: string[] = [];
    for (const file of walk('src')) {
      if (readFileSync(file, 'utf8').includes('window.open(')) offenders.push(file);
    }
    expect(offenders).toEqual([]);
  });
});

describe('the KanjiVG license door — inline, no navigation', () => {
  const fetchMock = vi.fn(async () => new Response('KanjiVG license text', { status: 200 }));

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it('expands INLINE (fetch-once) — never an anchor, never a new tab', async () => {
    vi.stubGlobal('fetch', fetchMock);
    const { container } = render(<KanjiVgLicenseFold />);
    const details = container.querySelector('details[data-license-fold]') as HTMLDetailsElement;
    expect(details).toBeTruthy();
    // no anchor rendered at all — the door cannot navigate
    expect(details.querySelector('a')).toBeNull();
    // lazy: nothing fetched until opened
    expect(fetchMock).not.toHaveBeenCalled();
    details.open = true;
    fireEvent(details, new Event('toggle', { bubbles: true }));
    await waitFor(() => expect(fetchMock).toHaveBeenCalledWith('/writing-data/licenses/README-KanjiVG.md'));
    await waitFor(() =>
      expect((container.querySelector('pre') as HTMLElement).textContent).toContain('KanjiVG license text'),
    );
  });
});
