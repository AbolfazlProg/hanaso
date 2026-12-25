// @vitest-environment jsdom
/**
 * PROD-REMAINING CP22 — the offline LIFELINE box on Home (rewritten law).
 *
 * The owner's decisive correction, under test:
 *  - WHEN the user is online with a REAL server connection, the ENTIRE box
 *    is REMOVED from the DOM (not hidden, no empty card, no residue):
 *    `online` (the server answered the probe) → NOTHING renders;
 *    `unknown`/`reconnecting` (no evidence of loss) → NOTHING renders;
 *  - the box renders ONLY on REAL connection loss: `offline` (the browser
 *    reports no network) and `unreachable` (the server probe failed) —
 *    both are the genuine offline lifeline;
 *  - when it renders: the two direct doors («مدیریت محتوای آفلاین» → /offline,
 *    «مرور آفلاین» → /review/offline) + the honest status line that NEVER
 *    dresses a server outage up as a plain «no internet»;
 *  - NOTHING fakes an offline state on a click — the connection truth comes
 *    from the health module (probe + engine evidence), never from any click.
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
    connection: {
      state: 'unknown' as 'unknown' | 'online' | 'offline' | 'reconnecting' | 'unreachable',
      serverReachable: null as boolean | null,
      lastCheckedAt: null as number | null,
    },
    listeners: new Set<() => void>(),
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
    memory.listeners.add(() => listener(memory.status));
    return () => undefined;
  }),
}));

vi.mock('@/modules/offline/walk-queue', () => ({
  listWalkEvents: vi.fn(async () => memory.walks),
}));

vi.mock('@/modules/offline/lessons', () => ({
  listLessonPacks: vi.fn(async () => memory.lessons),
}));

vi.mock('@/modules/connection/health', () => ({
  getConnectionStatus: vi.fn(() => memory.connection),
  subscribeConnectionStatus: vi.fn((listener: (s: typeof memory.connection) => void) => {
    memory.listeners.add(() => listener(memory.connection));
    return () => undefined;
  }),
}));

import { act, render, screen, cleanup } from '@testing-library/react';
import { OfflineHomeBox } from '@/components/dashboard/offline-home-box';
import { fa } from '@/messages/fa';

function setConnection(state: typeof memory.connection.state) {
  act(() => {
    memory.connection = { state, serverReachable: state === 'online', lastCheckedAt: Date.now() };
    memory.listeners.forEach((notify) => notify());
  });
}

describe('CP22 — the mount law on the Home page', () => {
  it('page.tsx still mounts OfflineHomeBox once, after the streak/goal grid', () => {
    const src = readFileSync('src/app/page.tsx', 'utf8');
    expect(src).toContain('<OfflineHomeBox />');
    expect(src.match(/<OfflineHomeBox \/>/g)?.length).toBe(1);
    const gridAt = src.indexOf('sm:grid-cols-2 sm:items-stretch');
    const boxAt = src.indexOf('<OfflineHomeBox />');
    expect(boxAt).toBeGreaterThan(gridAt);
    /* the comment carries the CP22 law — the box is a lifeline, DOM-removed
     * when the real connection is up */
    expect(src).toContain('PROD-REMAINING CP22');
    expect(src).toContain('REMOVED from the DOM entirely');
  });
});

describe('CP22 — the box is REMOVED from the DOM while genuinely online', () => {
  beforeEach(() => {
    memory.reviews = [];
    memory.walks = [];
    memory.packs = [];
    memory.lessons = [];
    memory.status = { pending: 0, syncing: false, lastError: null, lastSyncAt: null };
    memory.listeners = new Set();
    memory.connection = { state: 'unknown', serverReachable: null, lastCheckedAt: null };
  });
  afterEach(() => {
    cleanup();
  });

  it('renders NOTHING when the server answered (state = online)', () => {
    const { container } = render(<OfflineHomeBox />);
    setConnection('online');
    expect(container.querySelector('[data-offline-home-box]')).toBeNull();
    /* zero footprint — not hidden, no empty shell, no residue at all */
    expect(container.innerHTML).toBe('');
  });

  it('renders NOTHING before any evidence (state = unknown — no flash on load)', () => {
    const { container } = render(<OfflineHomeBox />);
    expect(container.querySelector('[data-offline-home-box]')).toBeNull();
  });

  it('renders NOTHING while the probe is still confirming (state = reconnecting)', () => {
    const { container } = render(<OfflineHomeBox />);
    setConnection('reconnecting');
    expect(container.querySelector('[data-offline-home-box]')).toBeNull();
  });
});

describe('CP22 — the box renders ONLY on REAL connection loss', () => {
  beforeEach(() => {
    memory.reviews = [];
    memory.walks = [];
    memory.packs = [];
    memory.lessons = [];
    memory.status = { pending: 0, syncing: false, lastError: null, lastSyncAt: null };
    memory.listeners = new Set();
    memory.connection = { state: 'unknown', serverReachable: null, lastCheckedAt: null };
  });
  afterEach(() => {
    cleanup();
  });

  it('renders the lifeline when the browser reports no network (state = offline)', () => {
    render(<OfflineHomeBox />);
    setConnection('offline');
    const box = document.querySelector('[data-offline-home-box]');
    expect(box).not.toBeNull();
    expect(box?.getAttribute('data-offline-connection')).toBe('offline');
    const manage = screen.getByRole('link', { name: new RegExp(fa.offlineHome.manageCta) });
    const review = screen.getByRole('link', { name: new RegExp(fa.offlineHome.reviewCta) });
    expect(manage.getAttribute('href')).toBe('/offline');
    expect(review.getAttribute('href')).toBe('/review/offline');
  });

  it('renders the lifeline when the SERVER probe fails (state = unreachable)', () => {
    render(<OfflineHomeBox />);
    setConnection('unreachable');
    const box = document.querySelector('[data-offline-home-box]');
    expect(box).not.toBeNull();
    expect(box?.getAttribute('data-offline-connection')).toBe('unreachable');
    /* the honest vocabulary — a server outage is never a plain «no internet» */
    expect(screen.getByText(fa.offlineHome.stateServerLost)).toBeTruthy();
  });

  it('shows the pending count when events wait for sync while offline', async () => {
    memory.reviews = [{ at: 1, learnerId: 'l1' }];
    memory.walks = [{ at: 2, status: 'pending' }];
    render(<OfflineHomeBox />);
    setConnection('offline');
    await vi.waitFor(() => expect(screen.getByText(fa.offlineHome.stateOffline(2))).toBeTruthy());
  });

  it('the offline state disappears from the DOM the moment the server answers', () => {
    render(<OfflineHomeBox />);
    setConnection('offline');
    expect(document.querySelector('[data-offline-home-box]')).not.toBeNull();
    setConnection('online');
    expect(document.querySelector('[data-offline-home-box]')).toBeNull();
  });
});
