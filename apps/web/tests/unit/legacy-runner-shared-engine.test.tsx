// @vitest-environment jsdom
/**
 * ROOT-FIX §6 (Issue #247) — THE LEGACY RUNNER RIDES THE SHARED CARD ENGINE.
 *
 * The legacy deck's cards must render with the SAME experience as kana/vocab
 * (Review All embeds this runner — no simplified renderer may survive):
 *  1. the shared shell (data-legacy-card / data-review-front / data-review-back);
 *  2. the shared rating system — [data-anki-buttons] with REAL FSRS intervals
 *     under each button (resolved from the live row Card);
 *  3. the LEAK fix — a 'w' card's front shows the term ONLY (the old island
 *     showed the meaning too);
 *  4. the 's' (recall-from-sound) front is the AUDIO button, never the word;
 *  5. the reveal flips to the honest back (meaning + reading).
 */
import { describe, expect, it, vi } from 'vitest';
import * as React from 'react';
import { cleanup, fireEvent, render } from '@testing-library/react';

import { ReviewRunner } from '@/app/review/review-runner';
import { resolveReviewCardWithContext } from '@/modules/fsrs/item-registry';
import { createEmptyCard } from '@/modules/fsrs';

vi.mock('@/modules/audio/client-cache', () => ({
  getCachedAudio: vi.fn(() => null),
  reportPlaybackError: vi.fn(),
}));

const NOW = new Date('2026-12-10T10:00:00.000Z');
const schedule = createEmptyCard(NOW);

describe('the legacy runner — ONE shared experience (§6)', () => {
  it('a w-card: the shared shell + real intervals + the leak-free front', async () => {
    const card = resolveReviewCardWithContext('w-fm01-watashi', 'w', { schedule, now: NOW });
    expect(card.previewIntervalsMs).toBeTruthy(); // REAL intervals resolved
    const { container } = render(<ReviewRunner cards={[card]} loadFailed={false} />);
    expect(container.querySelector('[data-legacy-card]')).toBeTruthy();
    expect(container.querySelector('[data-anki-buttons]')).toBeTruthy();
    expect(container.querySelectorAll('[data-rating]').length).toBe(4);
    expect(container.querySelector('[data-interval="good"]')).toBeTruthy();
    // THE LEAK FIX — the front asks only the term; the meaning is the answer
    const front = container.querySelector('[data-legacy-front]')!;
    expect(front.textContent).toContain('わたし');
    expect(front.textContent).not.toContain(card.meaningFa ?? 'من');
    // the reveal flips to the honest back (meaning + reading)
    fireEvent.click(container.querySelector('[data-reveal-button]') as HTMLButtonElement);
    await new Promise((r) => setTimeout(r, 550)); // the flip lock window
    const back = container.querySelector('[data-legacy-back]')!;
    expect(back.textContent).toContain(card.meaningFa ?? 'من');
    cleanup();
  });

  it('an s-card: the front is the AUDIO (recall-from-sound), never the word', () => {
    const card = resolveReviewCardWithContext('s-fm01-watashi', 's', { schedule, now: NOW });
    const { container } = render(<ReviewRunner cards={[card]} loadFailed={false} />);
    expect(container.querySelector('[data-legacy-front="audio"]')).toBeTruthy();
    const front = container.querySelector('[data-legacy-front]')!;
    expect(front.textContent).not.toContain('わたし'); // the word is the ANSWER
    cleanup();
  });

  it('an unknown card stays honestly inert (no rating keys, skip only)', () => {
    const card = resolveReviewCardWithContext('w-fm01-doesnotexist', 'w', { schedule, now: NOW });
    expect(card.unknown).toBe(true);
    const { container } = render(<ReviewRunner cards={[card]} loadFailed={false} />);
    expect(container.querySelector('[data-unknown-card]')).toBeTruthy();
    expect(container.querySelector('[data-anki-buttons]')).toBeTruthy(); // the frame exists…
    expect((container.querySelector('[data-rating="good"]') as HTMLButtonElement).disabled).toBe(true); // …but unknown cards never rate
    cleanup();
  });
});
