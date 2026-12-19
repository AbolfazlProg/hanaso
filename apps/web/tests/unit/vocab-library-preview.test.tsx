// @vitest-environment jsdom
/**
 * REVIEW-STABILITY (owner mission 2026-12-09 §4) — the Preview shows EVERY
 * valid facet, honestly.
 *
 * The old vocab library filtered its preview tabs to INTRODUCED facets only —
 * the four-layer diagnosis found the bug in exactly that UI layer (the
 * previews themselves were server-resolved for ALL facets). Pinned now:
 *  1. ALL SIX facets get a tab (introduced, future-template, or disabled);
 *  2. a not-producible facet is a DISABLED tab WITH its reason (preference
 *     off / no independent audio) — never silently missing, never a fake;
 *  3. an introduced facet's tab renders the REAL runner in preview mode;
 *  4. a producible-but-unintroduced facet renders the facet's FUTURE template
 *     with the honest «not introduced» note (the kana list's own pattern);
 *  5. the title is the LEARNER's display form (the central word-form
 *     resolver) — kanji only for completed stations;
 *  6. PREVIEW NEVER WRITES: flipping and rating in preview mode issues no
 *     POST — no FSRS write, no revlog, no session move.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as React from 'react';
import { act, cleanup, fireEvent, render, waitFor } from '@testing-library/react';

import { VocabLibraryList, type VocabLibraryItem } from '@/app/library/vocab-library-list';
import { resolveVocabSrsCardWithContext, type VocabSrsReviewCard } from '@/modules/vocab-srs/resolve';
import { VOCAB_SRS_FACETS } from '@/modules/vocab-srs/scheduler';

/* the audio cache is stubbed (no real sound in unit tests) */
vi.mock('@/modules/audio/client-cache', () => ({
  getCachedAudio: vi.fn(() => null),
  preloadAudio: vi.fn(async () => null),
  reportPlaybackError: vi.fn(),
}));

const USER_NOW = new Date('2026-12-09T10:00:00.000Z');

const ITEM: VocabLibraryItem = {
  category: 'vocab',
  wordId: 'voc-iranjin',
  displayTerm: 'イラン人', // ADDENDUM §3 (Issue #265): the STANDARD form shows even before the kanji station
  writingAvailable: false, // the writing preference is OFF for this learner
  speakingOff: true,
  speakingNoAudio: false,
  chapter: 'first-meeting-01',
  stations: ['stn-fm01-02-vocab'],
  enrolledStation: 'stn-fm01-02-vocab',
  enrolledAt: USER_NOW.toISOString(),
  facets: VOCAB_SRS_FACETS.map((facet) =>
    facet === 'recognition' || facet === 'listening'
      ? { facet, introduced: true, stateLabel: 'تازه', state: 0, dueAt: USER_NOW.toISOString(), reps: 0, lapses: 0 }
      : { facet, introduced: false },
  ),
  nextFocus: null,
  nextDueAt: null,
  reviewCount: 0,
};

/** The server-resolved previews — the SAME resolve the library page runs
 * (real content, all six facets, introduced or not). */
const previews: Record<string, VocabSrsReviewCard> = {};
for (const facet of VOCAB_SRS_FACETS) {
  previews[`voc-iranjin\u0000${facet}`] = resolveVocabSrsCardWithContext(
    { wordId: 'voc-iranjin', facet, dueAt: USER_NOW.toISOString(), isFocus: false },
    { now: USER_NOW },
  ).card;
}

const AUDIO_NO_ITEM: VocabLibraryItem = {
  ...ITEM,
  wordId: 'voc-watashi',
  displayTerm: 'わたし',
  speakingOff: false,
  speakingNoAudio: true, // the preference is ON but the independent audio is absent
  facets: ITEM.facets.map((f) => ({ ...f })),
};

describe('vocab-library-preview — six honest tabs', () => {
  let fetchMock: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    fetchMock = vi.fn(async () => ({ ok: true, json: async () => ({ ok: true, data: { history: [] } }) }));
    vi.stubGlobal('fetch', fetchMock as unknown as typeof fetch);
  });
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  const getTab = (facet: string) =>
    document.querySelector(`[data-library-preview-tab="${facet}"]`) as HTMLButtonElement;
  const livePreview = () => document.querySelector('[data-live-preview]');
  const futureNote = () => document.querySelector('[data-library-preview-future]');

  function openDrawer(item: VocabLibraryItem = ITEM) {
    render(<VocabLibraryList initialItems={[item]} previews={previews} chapters={['first-meeting-01']} />);
    const row = document.querySelector(`[data-vocab-library-item="${item.wordId}"]`) as HTMLButtonElement;
    expect(row).toBeTruthy();
    fireEvent.click(row); // the row button opens the drawer
  }

  it('§1 — ALL SIX facets get a preview tab (the introduced-only filter is gone)', () => {
    openDrawer();
    const tabs = Array.from(document.querySelectorAll('[data-library-preview-tab]'));
    expect(tabs.length).toBe(6);
    const keys = tabs.map((t) => t.getAttribute('data-library-preview-tab'));
    expect(keys).toEqual(['recognition', 'listening', 'active-recall', 'contextual', 'writing', 'speaking']);
  });

  it('§2 — the parked writing facet is a DISABLED tab with its honest reason', () => {
    openDrawer();
    const tab = getTab('writing');
    expect(tab.getAttribute('data-library-preview-disabled')).toBe('true');
    expect(tab.getAttribute('aria-disabled')).toBe('true');
    expect(tab.getAttribute('title')).toBeTruthy(); // the reason rides the tooltip
    fireEvent.click(tab);
    // the preview area never opens for a disabled facet
    expect(livePreview()).toBeNull();
  });

  it('§3 — the parked speaking facet (preference off) is disabled with ITS reason', () => {
    openDrawer();
    const tab = getTab('speaking');
    expect(tab.getAttribute('data-library-preview-disabled')).toBe('true');
    expect(tab.getAttribute('title')).toBeTruthy();
  });

  it('§4 — the speaking facet with the preference ON but no independent audio: disabled WITH the audio reason', () => {
    openDrawer(AUDIO_NO_ITEM);
    const tab = getTab('speaking');
    expect(tab.getAttribute('data-library-preview-disabled')).toBe('true');
    // the audio reason is a DIFFERENT honest message than the preference one
    expect(tab.getAttribute('title')).not.toBe(getTab('writing').getAttribute('title'));
  });

  it('§5 — an introduced facet renders the REAL runner in preview mode (same card surface)', async () => {
    openDrawer();
    await act(async () => {
      fireEvent.click(getTab('recognition'));
    });
    await waitFor(() => expect(livePreview()!).toBeTruthy());
    // the REAL runner's markers — not a text-box look-alike
    expect(livePreview()!.querySelector('[data-vocab-card]')).toBeTruthy();
    expect(livePreview()!.querySelector('[data-review-front]')).toBeTruthy();
    // the front shows the LEARNER's display form (the restored law — no
    // completed kanji station → the word stays on its own kana form)
    expect(livePreview()!.querySelector('[data-review-front]')!.textContent).toContain('イランじん');
  });

  it('§6 — a producible-but-unintroduced facet shows its FUTURE template + the honest note', async () => {
    openDrawer({ ...ITEM, writingAvailable: true, speakingOff: false });
    await act(async () => {
      fireEvent.click(getTab('contextual'));
    });
    await waitFor(() => expect(livePreview()!).toBeTruthy());
    expect(futureNote()!).toBeTruthy();
    expect(livePreview()!.querySelector('[data-vocab-card]')).toBeTruthy();
  });

  it('§7 — PREVIEW NEVER WRITES: flip + rate issues NO POST (no FSRS, no revlog, no session)', async () => {
    openDrawer();
    await act(async () => {
      fireEvent.click(getTab('recognition'));
    });
    await waitFor(() => expect(livePreview()!).toBeTruthy());
    // FLIP: tap the card body (the engine's pointer gesture)
    const card = livePreview()!.querySelector('[data-vocab-card]')!;
    await act(async () => {
      fireEvent.pointerDown(card);
      fireEvent.pointerUp(card);
    });
    await waitFor(() => expect(card.getAttribute('data-flipped')).toBe('true'));
    // RATE: the four buttons are real — press GOOD
    const good = livePreview()!.querySelector('[data-rating="good"]') as HTMLButtonElement | null;
    expect(good).toBeTruthy();
    await act(async () => {
      fireEvent.click(good!);
    });
    // the ONLY fetches are the list's own reads — never a review write
    const bodies = fetchMock.mock.calls.map(
      (c: unknown[]) => String(c[1] && (c[1] as RequestInit).method) + ' ' + String(c[0]),
    );
    expect(bodies.some((b) => b.includes('/api/review/vocab') && !b.includes('library'))).toBe(false);
    expect(fetchMock.mock.calls.length).toBeGreaterThan(0); // the history read happened (row open)
  });
});
