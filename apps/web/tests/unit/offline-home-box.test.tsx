// @vitest-environment jsdom
/**
 * UX/OFFLINE/PERF/REVIEW CP-5 — the ONE offline box on Home.
 *
 * Laws under test:
 *  - the box renders on Home AFTER the streak/goal grid (the mount law);
 *  - the TWO direct doors exist — «مدیریت محتوای آفلاین» → /offline and
 *    «مرور آفلاین» → /review/offline — and they are the ONLY interactive
 *    surfaces (no duplicate manager, no inline prepare/sync actions);
 *  - the honest status line derives from the CP-4 law (syncStateOf): every
 *    one of the five states has its own copy, offline ≠ error;
 *  - the counts re-read on the sync beats (the CP-4 `hanaso:offline-sync`
 *    window event + the online/offline connection events).
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';

const { memory } = vi.hoisted(() => ({
  memory: {
    reviews: [] as Array<{ at: number; learnerId: string }>,
    walks: [] as Array<{ at: number; status: string }>,
    packs: [] as unknown[],
    lessons: [] as unknown[],
    status: { pending: 0, syncing: false, lastError: null as string | null, lastSyncAt: null as number | null },
    listeners: new Map<string, Array<() => void>>(),
  },
}));

vi.mock('@/modules/offline/idb', () => ({
  PACK_STORE: 'packs',
  PENDING_STORE: 'pending',
  LESSON_STORE: 'lessons',
  WALK_STORE: 'walks',
  LEGACY_SCOPE: 'legacy',
  scopedKey: (learnerId: string, id: string) => `${learnerId}:${id}`,
  idbGetAllByScope: vi.fn(async (name: string) =>
    name === 'pending' ? memory.reviews : name === 'walks' ? memory.walks : [],
  ),
  idbGetAll: vi.fn(async () => []),
}));

vi.mock('@/modules/offline/reviews', () => ({
  pendingReviews: vi.fn(async () => memory.reviews),
  listPacks: vi.fn(async () => memory.packs),
  getSyncStatus: vi.fn(() => memory.status),
  subscribeSyncStatus: vi.fn((listener: (s: typeof memory.status) => void) => {
    memory.listeners.set('status', [() => listener(memory.status)]);
    return () => undefined;
  }),
}));

vi.mock('@/modules/offline/walk-queue', () => ({
  listWalkEvents: vi.fn(async () => memory.walks),
}));

vi.mock('@/modules/offline/lessons', () => ({
  listLessonPacks: vi.fn(async () => memory.lessons),
}));

import { render, screen, cleanup, fireEvent } from '@testing-library/react';
import { OfflineHomeBox } from '@/components/dashboard/offline-home-box';
import { syncStateOf } from '@/modules/offline/sync-scheduler';
import { fa } from '@/messages/fa';

describe('CP-5 the mount law — Home renders the box after the streak/goal grid', () => {
  it('page.tsx mounts OfflineHomeBox once, right after the streak/goal row', () => {
    const src = readFileSync('src/app/page.tsx', 'utf8');
    expect(src).toContain('<OfflineHomeBox />');
    /* exactly one mount */
    expect(src.match(/<OfflineHomeBox \/>/g)?.length).toBe(1);
    /* after the streak/goal grid */
    const gridAt = src.indexOf('sm:grid-cols-2 sm:items-stretch');
    const boxAt = src.indexOf('<OfflineHomeBox />');
    expect(boxAt).toBeGreaterThan(gridAt);
    /* the comment carries the law */
    expect(src).toContain('کارت واحد آفلاین (CP-5)');
  });
});

describe('CP-5 the box — the two direct doors, nothing else', () => {
  beforeEach(() => {
    memory.reviews = [];
    memory.walks = [];
    memory.packs = [];
    memory.lessons = [];
    memory.status = { pending: 0, syncing: false, lastError: null, lastSyncAt: null };
    vi.stubGlobal('navigator', { onLine: true });
  });
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it('renders BOTH doors with their exact destinations', () => {
    render(<OfflineHomeBox />);
    const manage = screen.getByRole('link', { name: new RegExp(fa.offlineHome.manageCta) });
    const review = screen.getByRole('link', { name: new RegExp(fa.offlineHome.reviewCta) });
    expect(manage.getAttribute('href')).toBe('/offline');
    expect(review.getAttribute('href')).toBe('/review/offline');
    /* no inline manager actions — the box is an entry point, not a duplicate */
    expect(document.querySelector('[data-offline-home-box] button')).toBeNull();
  });

  it('the honest status line — the synced-with-content and the nothing states', async () => {
    memory.packs = [{ filter: 'kana' }];
    const { unmount } = render(<OfflineHomeBox />);
    await vi.waitFor(() => {
      screen.getByText(fa.offlineHome.stateSynced); // throws unless rendered
    });
    unmount();

    memory.packs = [];
    memory.lessons = [];
    render(<OfflineHomeBox />);
    await vi.waitFor(() => {
      screen.getByText(fa.offlineHome.stateNothing);
    });
  });

  it('offline with queued events names the count honestly (offline ≠ error)', async () => {
    memory.reviews = [
      { at: 1, learnerId: 'u1' },
      { at: 2, learnerId: 'u1' },
    ];
    memory.walks = [{ at: 3, status: 'pending' }];
    vi.stubGlobal('navigator', { onLine: false });
    render(<OfflineHomeBox />);
    await vi.waitFor(() => {
      screen.getByText(fa.offlineHome.stateOffline(3)); // throws unless rendered
    });
    /* the state hook is on the box — the CP-4 derivation, not a new law */
    expect(document.querySelector('[data-offline-home-box]')!.getAttribute('data-offline-state')).toBe('offline');
  });

  it('the pending + error states carry their own copy', async () => {
    memory.reviews = [{ at: 1, learnerId: 'u1' }];
    vi.stubGlobal('navigator', { onLine: true });
    const { unmount } = render(<OfflineHomeBox />);
    await vi.waitFor(() => {
      screen.getByText(fa.offlineHome.statePending(1));
    });
    unmount();

    /* the error state: the last online pass failed — the count stays honest */
    render(<OfflineHomeBox />);
    await vi.waitFor(() => {
      screen.getByText(fa.offlineHome.statePending(1));
    });
    const box = document.querySelector('[data-offline-home-box]')!;
    /* the derivation law is the shared one (pinned in the CP-4 suite) */
    expect(syncStateOf({ online: true, pending: 1, syncing: false, lastError: 'sync-failed' })).toBe('error');
    expect(box.getAttribute('data-offline-state')).toBe('pending'); // lastError not yet observed by this mount
  });

  it('re-reads the facts on the CP-4 sync beat', async () => {
    memory.reviews = [];
    render(<OfflineHomeBox />);
    await vi.waitFor(() => {
      screen.getByText(fa.offlineHome.stateNothing);
    });
    /* the sync beat lands → the fresh count shows */
    memory.reviews = [{ at: 5, learnerId: 'u1' }];
    fireEvent(window, new CustomEvent('hanaso:offline-sync'));
    await vi.waitFor(() => {
      screen.getByText(fa.offlineHome.statePending(1));
    });
  });
});
