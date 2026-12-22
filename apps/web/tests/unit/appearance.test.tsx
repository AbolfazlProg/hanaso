// @vitest-environment jsdom
/**
 * PHASE-3 CP-3 — appearance & accessibility laws.
 *
 *  - theme resolution (system follows the OS; light/dark override it);
 *  - the stored choice applies to the html data attributes;
 *  - font scale and reduced motion ride the same attributes;
 *  - the JS motion helper honors BOTH the OS setting and the manual choice;
 *  - the server prefs validation accepts only the legal appearance values;
 *  - the pre-paint script carries the same keys (no flash).
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, waitFor } from '@testing-library/react';
import { renderToStaticMarkup } from 'react-dom/server';

import { AppearanceScript } from '@/components/appearance/appearance-script';
import { AppearanceSettings } from '@/app/settings/appearance-settings';
import { applyAppearance, applyStoredAppearance, readAppearance, writeAppearance } from '@/lib/appearance/client';
import { prefersReducedMotion } from '@/lib/appearance/motion';
import { normalizeAppearance, resolveTheme, type ThemeChoice } from '@/modules/appearance/types';
import { validatePrefsPatch } from '@/modules/dashboard/prefs';

function setMedia(reduce: boolean, dark: boolean) {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    configurable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: query.includes('prefers-color-scheme') ? dark : reduce,
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  });
}

describe('appearance types', () => {
  it('normalizes invalid stored values to the safe defaults', () => {
    expect(normalizeAppearance({ theme: 'neon', fontScale: 'xl', reducedMotion: 'off' })).toEqual({
      theme: 'system',
      fontScale: 'md',
      reducedMotion: 'system',
    });
    expect(normalizeAppearance({ theme: 'dark', fontScale: 'lg', reducedMotion: 'reduce' })).toEqual({
      theme: 'dark',
      fontScale: 'lg',
      reducedMotion: 'reduce',
    });
  });

  it('resolves the theme: explicit choices override, system follows the OS', () => {
    expect(resolveTheme('light' as ThemeChoice, true)).toBe('light');
    expect(resolveTheme('dark' as ThemeChoice, false)).toBe('dark');
    expect(resolveTheme('system' as ThemeChoice, true)).toBe('dark');
    expect(resolveTheme('system' as ThemeChoice, false)).toBe('light');
  });
});

describe('appearance client', () => {
  beforeEach(() => {
    window.localStorage.clear();
    setMedia(false, false);
    document.documentElement.dataset.theme = 'light';
    document.documentElement.dataset.fontScale = 'md';
    document.documentElement.dataset.reducedMotion = 'system';
  });
  afterEach(() => cleanup());

  it('reads, writes and applies the three attributes', () => {
    writeAppearance({ theme: 'dark', fontScale: 'lg', reducedMotion: 'reduce' });
    expect(readAppearance()).toEqual({ theme: 'dark', fontScale: 'lg', reducedMotion: 'reduce' });
    applyAppearance(readAppearance());
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(document.documentElement.dataset.fontScale).toBe('lg');
    expect(document.documentElement.dataset.reducedMotion).toBe('reduce');
  });

  it('applies the OS theme when the choice is «system»', () => {
    setMedia(false, true);
    writeAppearance({ theme: 'system', fontScale: 'md', reducedMotion: 'system' });
    applyStoredAppearance();
    expect(document.documentElement.dataset.theme).toBe('dark');
  });

  it('the JS motion helper honors the manual choice AND the OS setting', () => {
    setMedia(true, false);
    expect(prefersReducedMotion()).toBe(true);
    setMedia(false, false);
    document.documentElement.dataset.reducedMotion = 'reduce';
    expect(prefersReducedMotion()).toBe(true);
    document.documentElement.dataset.reducedMotion = 'system';
    expect(prefersReducedMotion()).toBe(false);
  });

  it('the pre-paint script carries the same keys', () => {
    const html = renderToStaticMarkup(<AppearanceScript />);
    expect(html).toContain('hanaso.theme.v1');
    expect(html).toContain('hanaso.fontScale.v1');
    expect(html).toContain('hanaso.reducedMotion.v1');
    expect(html).toContain('dataset.theme');
  });
});

describe('appearance settings component', () => {
  beforeEach(() => {
    window.localStorage.clear();
    setMedia(false, false);
    document.documentElement.dataset.theme = 'light';
    document.documentElement.dataset.fontScale = 'md';
    document.documentElement.dataset.reducedMotion = 'system';
  });
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it('applies a theme choice instantly and persists it', async () => {
    const post = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ ok: true }) });
    vi.stubGlobal('fetch', post);
    const { container, getAllByRole } = render(
      <AppearanceSettings initial={{ theme: 'system', fontScale: 'md', reducedMotion: 'system' }} />,
    );
    /* 3 theme + 3 font + 2 motion + 2 haptics (CP-5) */
    expect(getAllByRole('radio').length).toBe(8); // theme 3 + font 3 + motion 2 (haptics moved to its own CP-7 category)
    const dark = [...container.querySelectorAll('[role="radio"]')].find((b) =>
      b.textContent?.includes('تاریک'),
    ) as HTMLButtonElement;
    fireEvent.click(dark);
    await waitFor(() => expect(document.documentElement.dataset.theme).toBe('dark'));
    expect(window.localStorage.getItem('hanaso.theme.v1')).toBe('dark');
    await waitFor(() => expect(post).toHaveBeenCalledTimes(1));
    const call = post.mock.calls[0] as unknown[];
    const body = JSON.parse(String((call[1] as { body: unknown }).body)) as { theme: string };
    expect(body.theme).toBe('dark');
  });

  it('the font-scale and reduced-motion controls ride the same attributes', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => ({ ok: true }) }));
    const { container } = render(
      <AppearanceSettings initial={{ theme: 'light', fontScale: 'md', reducedMotion: 'system' }} />,
    );
    const buttons = [...container.querySelectorAll('[role="radio"]')] as HTMLButtonElement[];
    const large = buttons.find((b) => b.textContent?.includes('بزرگ'));
    fireEvent.click(large!);
    expect(document.documentElement.dataset.fontScale).toBe('lg');
    const reduce = buttons.find((b) => b.textContent?.includes('کاهش حرکت'));
    fireEvent.click(reduce!);
    expect(document.documentElement.dataset.reducedMotion).toBe('reduce');
  });
});

describe('prefs validation — appearance', () => {
  it('accepts the legal values and rejects the rest', () => {
    expect(validatePrefsPatch({ theme: 'dark', fontScale: 'lg', reducedMotion: 'reduce' })).toBeNull();
    expect(validatePrefsPatch({ theme: 'neon' as unknown as 'dark' })).toContain('theme');
    expect(validatePrefsPatch({ fontScale: 'xl' as unknown as 'md' })).toContain('fontScale');
    expect(validatePrefsPatch({ reducedMotion: 'off' as unknown as 'reduce' })).toContain('reducedMotion');
  });
});
