// @vitest-environment jsdom
/**
 * OFFLINE-FIRST CP-8 — the loading system.
 *
 * Laws under test:
 *  - the structural skeletons render with the calm ink-shimmer (never a
 *    blank spinner): the card/row/bar primitives + the page frame with
 *    the honest aria label «در حال بارگذاری…»;
 *  - the top progress bar: hidden by default (zero cost at rest); armed
 *    only by an internal link click; the ANTI-FLASH law (not rendered
 *    before ~150ms — a fast navigation never flashes); the soft fade on
 *    completion; the 12s cap hands the truth to the route state;
 *  - the CSS contract: the indeterminate slide + the fade + the
 *    reduced-motion zeroing;
 *  - every main route has a loading boundary (the 7 routes + the root).
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, waitFor } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const push = vi.fn();
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push, back: vi.fn(), forward: vi.fn(), replace: vi.fn(), prefetch: vi.fn() }),
  usePathname: () => '/current',
}));

import { SkeletonPage, SkeletonCard, SkeletonWideRow, SkeletonBar } from '@/components/loading/skeletons';
import { TopProgressBar } from '@/components/loading/top-progress';

describe('the structural skeletons (CP-8)', () => {
  afterEach(cleanup);

  it('the page frame: the aria label + the structural blocks (never a blank page)', () => {
    const { container } = render(<SkeletonPage cards={2} rows={3} />);
    expect(container.querySelector('[data-skeleton-page]')).not.toBeNull();
    expect(container.querySelector('[role=status]')?.getAttribute('aria-label')).toContain('بارگذاری');
    expect(container.querySelectorAll('[data-skeleton-card]').length).toBe(2);
    expect(container.querySelectorAll('[data-skeleton-row]').length).toBe(3);
    /* the calm pulse class (reduced-motion aware, the pre-existing law) */
    expect(container.querySelectorAll('.ink-shimmer').length).toBeGreaterThan(0);
  });

  it('the primitives render standalone', () => {
    const { container } = render(
      <div>
        <SkeletonCard />
        <SkeletonWideRow />
        <SkeletonBar />
      </div>,
    );
    expect(container.querySelector('[data-skeleton-card]')).not.toBeNull();
    expect(container.querySelector('[data-skeleton-row]')).not.toBeNull();
    expect(container.querySelector('[data-skeleton-bar]')).not.toBeNull();
  });
});

describe('the top progress bar (CP-8)', () => {
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it('hidden at rest — zero DOM, zero cost', () => {
    const { container } = render(<TopProgressBar />);
    expect(container.querySelector('[data-nav-progress]')).toBeNull();
  });

  it('the ANTI-FLASH law: an internal link click does NOT render the bar before ~150ms', () => {
    vi.useFakeTimers();
    const { container } = render(
      <div>
        <a href="/review">درون</a>
        <a href="https://external.example">بیرون</a>
        <TopProgressBar />
      </div>,
    );
    fireEvent.click(container.querySelector('a[href="/review"]')!);
    /* immediately after the click: still pending — NOT rendered */
    expect(container.querySelector('[data-nav-progress]')).toBeNull();
    act(() => {
      vi.advanceTimersByTime(100);
    });
    expect(container.querySelector('[data-nav-progress]')).toBeNull(); /* still under the flash window */
    act(() => {
      vi.advanceTimersByTime(80);
    });
    /* 180ms in flight → visible (indeterminate) */
    expect(container.querySelector('[data-nav-progress]')?.getAttribute('data-nav-progress-phase')).toBe('visible');
  });

  it('an EXTERNAL link never arms the bar', () => {
    vi.useFakeTimers();
    const { container } = render(
      <div>
        <a href="https://external.example">بیرون</a>
        <TopProgressBar />
      </div>,
    );
    fireEvent.click(container.querySelector('a[href^="https://"]')!);
    act(() => {
      vi.advanceTimersByTime(400);
    });
    expect(container.querySelector('[data-nav-progress]')).toBeNull();
  });

  it('the 12s cap: a stuck navigation fades the bar out (no infinite loading)', async () => {
    vi.useFakeTimers();
    const { container } = render(
      <div>
        <a href="/somewhere">درون</a>
        <TopProgressBar />
      </div>,
    );
    fireEvent.click(container.querySelector('a')!);
    act(() => {
      vi.advanceTimersByTime(200);
    });
    expect(container.querySelector('[data-nav-progress]')?.getAttribute('data-nav-progress-phase')).toBe('visible');
    /* the navigation never lands (no pathname change) — the cap fires */
    await act(async () => {
      await vi.advanceTimersByTimeAsync(12_100);
    });
    await act(async () => {
      await vi.runAllTimersAsync();
    });
    expect(container.querySelector('[data-nav-progress]')).toBeNull();
  });
});

describe('the loading contracts (CP-8)', () => {
  it('the CSS: the indeterminate slide + the fade + the reduced-motion zeroing', () => {
    const css = readFileSync(join(process.cwd(), 'src/styles/globals.css'), 'utf-8');
    expect(css).toContain('@keyframes nav-progress-slide');
    expect(css).toContain('.nav-progress-bar');
    expect(css).toContain('.nav-progress-fade');
    /* the reduced-motion law: the slide + the fade collapse */
    const reduced = css.slice(css.indexOf('.nav-progress-bar'));
    expect(reduced.slice(0, 1200)).toMatch(
      /prefers-reduced-motion[\s\S]{0,400}\.nav-progress-bar\s*\{\s*animation: none/,
    );
  });

  it('every main route has a loading boundary (the structural skeletons)', () => {
    const routes = [
      'src/app/loading.tsx',
      'src/app/review/loading.tsx',
      'src/app/learn/loading.tsx',
      'src/app/learn/[chapter]/journey/[station]/loading.tsx',
      'src/app/library/loading.tsx',
      'src/app/stats/loading.tsx',
      'src/app/settings/loading.tsx',
    ];
    for (const route of routes) {
      expect(readFileSync(join(process.cwd(), route), 'utf-8')).toContain('SkeletonPage');
    }
  });

  it('the top progress bar is mounted in the root layout', () => {
    const layout = readFileSync(join(process.cwd(), 'src/app/layout.tsx'), 'utf-8');
    expect(layout).toContain('TopProgressBar');
  });
});
