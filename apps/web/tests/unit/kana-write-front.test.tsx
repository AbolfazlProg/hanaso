// @vitest-environment jsdom
/**
 * KANA WRITING FRONT (REVIEW-WRITING §3, 2026-12-13) — the kana review's
 * writing dimension now uses the SAME WritingReviewStepper as the vocabulary
 * review (one prompt, one canvas-per-unit law, one commit machine). This test
 * pins the unification:
 *  - the front's prompt is the kana's SOUND (romaji), never the glyph;
 *  - writing the glyph records ONE unit result and the result rides the grade;
 *  - the stepper DOM is the shared one (`data-write-phase` / slots / canvas).
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
import * as React from 'react';
import { act, cleanup, fireEvent, render, waitFor } from '@testing-library/react';

import { KanaReviewRunner } from '@/app/review/kana/kana-review-runner';
import { resolveKanaSrsCard } from '@/modules/kana-srs/resolve';

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn(), refresh: vi.fn(), back: vi.fn(), forward: vi.fn() }),
}));

vi.mock('@/modules/audio/client-cache', () => ({
  getCachedAudio: vi.fn(() => null),
  preloadAudio: vi.fn(async () => null),
  reportPlaybackError: vi.fn(),
}));

vi.mock('@/modules/writing', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/modules/writing')>();
  return {
    ...actual,
    loadWritingCharData: vi.fn(async () => ({ strokes: ['M0 0'], medians: [[[0, 0]]] })),
  };
});

let mounts = 0;
function WritingCanvasControl(props: Record<string, unknown>) {
  const [mountId] = React.useState(() => ++mounts);
  const handler = props.onAttemptComplete as (s: unknown) => void;
  return React.createElement('button', {
    type: 'button',
    'data-vocab-write-canvas': true,
    'data-testid': 'kana-write-canvas',
    'data-mount': mountId,
    'data-char': String(props.character),
    onClick: () => handler({ completed: [0], firstTry: 1, totalMisses: 0 }),
  });
}
vi.mock('@/components/writing/writing-canvas', async () => ({
  WritingCanvas: WritingCanvasControl,
}));

const NOW = new Date('2026-12-13T10:00:00.000Z');

afterEach(() => cleanup());

describe('kana review writing front — the SHARED stepper (§3)', () => {
  it('prompts with the SOUND (romaji), writes through the shared stepper, and rides the grade', async () => {
    const card = resolveKanaSrsCard(
      { kanaId: 'hira-a', dimension: 'writing', dueAt: NOW.toISOString(), isFocus: false },
      NOW,
    );
    expect(card).not.toBeNull();
    const fetchMock = vi.fn<(url: string, init?: RequestInit) => Promise<Response>>(
      async () =>
        new Response(JSON.stringify({ ok: true, data: { results: [{ dueAfter: NOW.toISOString() }] } }), {
          status: 200,
        }),
    );
    vi.stubGlobal('fetch', fetchMock);
    const { container } = render(<KanaReviewRunner cards={[card!]} loadFailed={false} />);
    await waitFor(() => expect(container.querySelector('[data-write-prompt]')).toBeTruthy());
    // the prompt is the kana's romaji (the sound), NEVER the target glyph
    const prompt = container.querySelector('[data-write-prompt]')!.textContent ?? '';
    expect(prompt).toContain(card!.romaji);
    expect(prompt).not.toContain('あ');
    // the SHARED stepper DOM is present
    expect(container.querySelector('[data-write-phase]')).toBeTruthy();
    expect(container.querySelector('[data-vocab-write-slots]')).toBeTruthy();
    // write the glyph through the shared stepper
    const control = container.querySelector('[data-vocab-write-canvas] button') as HTMLButtonElement;
    expect(control.getAttribute('data-char')).toBe('あ');
    fireEvent.click(control);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 750));
    });
    // flip and rate; the writingAttempt rides the kana grade
    fireEvent.click(container.querySelector('[data-reveal-button]') as HTMLButtonElement);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 600));
    });
    fireEvent.click(container.querySelector('[data-rating="good"]') as HTMLButtonElement);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 50));
    });
    const call = fetchMock.mock.calls.find((c) => String(c[0]) === '/api/review/kana') as
      [string, RequestInit] | undefined;
    expect(call).toBeTruthy();
    const body = JSON.parse(String(call![1]?.body)) as {
      reviews: Array<{ writingAttempt?: Array<{ character: string }> }>;
    };
    expect(body.reviews[0]?.writingAttempt).toHaveLength(1);
    expect(body.reviews[0]?.writingAttempt?.[0]?.character).toBe('あ');
    vi.unstubAllGlobals();
  });
});
