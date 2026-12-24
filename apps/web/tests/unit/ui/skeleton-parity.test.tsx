// @vitest-environment jsdom
/**
 * CP1 (SKELETON PARITY, 2026-12-24) — loading states must be the SAME
 * structure as their loaded content (no layout jump when data lands):
 *
 *  1. the offline review session's loading mirrors the ready session grid
 *     (header row + card box — the old one-line centered text collapsed
 *     the page and jumped);
 *  2. the security view's loading mirrors the loaded settings column
 *     (the same flex-col gap-8 stack with pulse cards).
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render } from '@testing-library/react';

const listPacks = vi.fn(async () => []);
const refreshPendingCount = vi.fn(async () => 0);
const syncPendingReviews = vi.fn(async () => ({ sent: 0, failed: 0, remaining: 0, offline: false }));

vi.mock('@/modules/offline/reviews', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/modules/offline/reviews')>();
  return {
    ...actual,
    listPacks: (...a: unknown[]) => listPacks(...(a as [])),
    refreshPendingCount: (...a: unknown[]) => refreshPendingCount(...(a as [])),
    syncPendingReviews: (...a: unknown[]) => syncPendingReviews(...(a as [])),
    subscribeSyncStatus: (l: (s: unknown) => void) => {
      void l;
      return () => undefined;
    },
    deleteAllPacks: vi.fn(async () => undefined),
  };
});

/* AllReviewRunner never renders while loading — the pack is empty — but it
 * is imported by the session component; mock it to keep this spec about the
 * LOADING structure only. */
vi.mock('@/app/review/all/all-review-runner', () => ({
  AllReviewRunner: () => <div data-testid="all-runner" />,
}));

import { OfflineReviewSession } from '@/app/review/offline/offline-review-session';

afterEach(() => cleanup());

describe('OfflineReviewSession — CP1 loading parity', () => {
  it('loading IS the session structure: the same full-height grid, a header row, and a card box — not a centered one-liner', () => {
    const { container } = render(<OfflineReviewSession />);
    const main = container.querySelector('main');
    expect(main).toBeTruthy();
    // the SAME layout law as the ready session (grid rows auto/1fr at 100dvh)
    expect(main!.className).toContain('h-[100dvh]');
    expect(main!.className).toContain('grid-rows-[auto_1fr]');
    // a header row exists (the old state had none)
    const header = main!.querySelector('header');
    expect(header).toBeTruthy();
    // the card box: rounded-2xl, bordered, the SAME radius the real card carries
    const card = main!.querySelector('[data-offline-loading-card]');
    expect(card).toBeTruthy();
    expect(card!.className).toContain('rounded-2xl');
    expect(card!.className).toContain('border-2');
    // honest a11y status, invisible to the layout (sr-only)
    const status = main!.querySelector('span[role="status"]');
    expect(status?.className).toContain('sr-only');
  });
});
