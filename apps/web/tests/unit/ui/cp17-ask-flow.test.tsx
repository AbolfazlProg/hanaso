// @vitest-environment jsdom
/**
 * POST-RELEASE CP17 — the unified block-ask law (the owner's order: ch2's
 * asks follow ch1's WORKING exercise flow). These tests pin the NEW law on
 * the REAL StationRunner with the REAL chapter content:
 *
 *  1. DISCOVERY (structured-input, stn-fm01-03-grammar-desu / blk-g4-structured):
 *     - selecting an option NEVER submits (no grade call on the pick — the
 *       old flow graded ON CLICK);
 *     - «بررسی پاسخ» confirms (the exact ch1 button treatment);
 *     - WRONG = the honest «نادرست» panel + the authored explain + the
 *       «تلاش دوباره» retry (the ask re-opens — the pick may change);
 *     - the 3rd wrong unlocks the «ادامه» escape (every attempt graded);
 *     - CORRECT = «درست!» + AUTO-ADVANCE into the next block (no walk «ادامه»
 *       renders for the block — it owns its flow).
 *
 *  2. CHARACTER-SCENE (stn-fm01-09-integrate / blk-i11-greeting): a WRONG
 *     reply NEVER renders «درست» (the old code showed the success line for
 *     every registered outcome) — the honest «نادرست» + retry; the ask
 *     stays open until a correct reply (auto-advance) or the escape.
 *
 *  3. The PURE law: askWrongCopy + ASK_MAX_ATTEMPTS (the retry copy below
 *     the bound, the escape copy at the bound).
 */
import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import * as React from 'react';

import { StationRunner } from '@/components/curriculum/station-runner';
import { ASK_MAX_ATTEMPTS, askWrongCopy } from '@/components/curriculum/ask-flow';
import { getChapter } from '@/modules/curriculum/content';
import { toClientStation } from '@/modules/curriculum';
import type { Chapter } from '@/modules/curriculum/types';

const pushMock = vi.fn();
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: pushMock, back: vi.fn(), forward: vi.fn() }),
}));

const chapter = getChapter('first-meeting-01') as Chapter;

/** Per-test grading policy: 'always-wrong' | 'always-correct'. */
let gradePolicy: 'always-wrong' | 'always-correct' = 'always-correct';
let gradeCalls: { blockId: string; optionId?: string; stepIndex?: number }[] = [];

beforeEach(() => {
  gradePolicy = 'always-correct';
  gradeCalls = [];
  pushMock.mockClear();
  const fetchMock = vi.fn(async (url: string | URL, init?: RequestInit) => {
    const u = String(url);
    if (u.startsWith('/api/curriculum/station?')) {
      return new Response(JSON.stringify({ data: { state: null } }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      });
    }
    if (u === '/api/curriculum/station' && init?.method === 'POST') {
      const body = JSON.parse(String(init.body)) as {
        action: string;
        blockId?: string;
        stepIndex?: number;
        answer?: { optionId?: string };
      };
      if (body.action === 'grade-block') {
        gradeCalls.push({ blockId: body.blockId ?? '', optionId: body.answer?.optionId, stepIndex: body.stepIndex });
        const correct = gradePolicy === 'always-correct';
        return new Response(
          JSON.stringify({
            data: {
              outcome: {
                correct,
                feedbackFa: correct ? 'درست!' : 'は موضوع جمله را مشخص می‌کند و در این نقل «وا» خوانده می‌شود.',
              },
            },
          }),
          { status: 200, headers: { 'content-type': 'application/json' } },
        );
      }
      return new Response(JSON.stringify({ data: { state: { status: 'in_progress', currentBlock: null } } }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      });
    }
    return new Response('{}', { status: 200 });
  });
  vi.stubGlobal('fetch', fetchMock);
  window.localStorage.clear();
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function renderStation(stationSlug: string, initialBlockId?: string) {
  const station = chapter.stations.find((s) => s.slug === stationSlug)!;
  return render(
    <StationRunner
      chapterSlug="first-meeting-01"
      station={toClientStation(station)}
      chapter={{ words: chapter.words, expressions: chapter.expressions }}
      mapHref="/learn/first-meeting-01/journey"
      clientExercises={{}}
      dialogue={{ lines: [], speakers: {} }}
      audioByLine={{}}
      audioAvailable={false}
      initialBlockId={initialBlockId}
    />,
  );
}

describe('CP17 — the pure ask law (askWrongCopy / ASK_MAX_ATTEMPTS)', () => {
  it('the ladder bound is 3 (ch1\'s attempt bound)', () => {
    expect(ASK_MAX_ATTEMPTS).toBe(3);
  });

  it('below the bound: the retry copy; at the bound: the escape copy', () => {
    expect(askWrongCopy(1)).not.toContain('ادامه');
    expect(askWrongCopy(2)).not.toContain('ادامه');
    expect(askWrongCopy(ASK_MAX_ATTEMPTS)).toContain('ادامه');
  });
});

describe('CP17 — DiscoveryBlock (structured-input): select NEVER submits', () => {
  it(
    'blk-g4-structured: the pick is free, «بررسی» grades, wrong retries, the bound escapes',
    { timeout: 30000 },
    async () => {
      gradePolicy = 'always-wrong';
      renderStation('stn-fm01-03-grammar-desu', 'blk-g4-structured');

      /* MixedFaJaText isolates the embedded Japanese runs — no single text
       * node carries the whole question; the block's OWN markers (the option
       * radios + the confirm button) pin that the ask is on screen. */
      await waitFor(() => {
        expect(screen.getByRole('radio', { name: 'わたし' })).toBeTruthy();
      });
      expect(screen.getByRole('radio', { name: 'は' })).toBeTruthy();
      expect(screen.getByRole('radio', { name: 'です' })).toBeTruthy();
      expect(document.querySelector('[data-discovery-check]')).toBeTruthy();

      /* 1. THE PIN: clicking an option only SELECTS — no grade call (the old
       * flow graded ON CLICK). */
      const wrongOption = screen.getByRole('radio', { name: 'わたし' }) as HTMLButtonElement;
      fireEvent.click(wrongOption);
      await new Promise((r) => setTimeout(r, 400));
      expect(gradeCalls, 'a pick alone NEVER grades (select first, confirm second)').toHaveLength(0);
      expect(wrongOption.getAttribute('aria-checked')).toBe('true');

      /* 2. the confirm button: enabled once picked (the exact ch1 treatment). */
      const check = screen.getByRole('button', { name: 'بررسی پاسخ' }) as HTMLButtonElement;
      expect(check.disabled).toBe(false);

      /* 3. WRONG → the honest «نادرست» (never a silent lock), the authored
       * explain, and the retry — the pick re-enables (the ask stays open). */
      fireEvent.click(check);
      await waitFor(() => {
        expect(screen.getByText('نادرست')).toBeTruthy();
      });
      expect(gradeCalls).toHaveLength(1);
      expect(wrongOption.disabled, 'a wrong verdict re-opens the ask (retry law)').toBe(false);
      expect(screen.getByText('پاسخ درست نبود — انتخاب دیگری را امتحان کن.')).toBeTruthy();
      expect(screen.getByRole('button', { name: 'دوباره تلاش کن', exact: false })).toBeTruthy();

      /* 4. the retry clears the panel; the ladder count survives. */
      fireEvent.click(screen.getByRole('button', { name: 'دوباره تلاش کن', exact: false }));
      await waitFor(() => {
        expect(screen.queryByText('نادرست')).toBeNull();
      });

      /* 5. attempts 2 and 3 — at the bound the «ادامه» escape replaces the
       * retry (every attempt was server-registered). */
      fireEvent.click(check);
      await waitFor(() => expect(screen.getByText('نادرست')).toBeTruthy());
      fireEvent.click(screen.getByRole('button', { name: 'دوباره تلاش کن', exact: false }));
      await waitFor(() => expect(screen.queryByText('نادرست')).toBeNull());
      fireEvent.click(check);
      await waitFor(() => {
        expect(screen.queryAllByText('نادرست').length).toBeGreaterThan(0);
      });
      expect(gradeCalls, 'three graded attempts — the server saw every one').toHaveLength(3);
      const escape = screen.getByRole('button', { name: /^ادامه$/ });
      expect(escape, 'the ladder-bound escape unlocked').toBeTruthy();
      expect(screen.queryByText('پاسخ درست نبود — انتخاب دیگری را امتحان کن.')).toBeNull();

      /* 6. the escape advances the walk past the block. */
      fireEvent.click(escape);
      await waitFor(() => {
        expect(screen.queryByRole('radio', { name: 'わたし' })).toBeNull();
      });
    },
  );

  it(
    'blk-g4-structured: CORRECT → «درست!» + AUTO-ADVANCE (no walk «ادامه» for the block)',
    { timeout: 30000 },
    async () => {
      gradePolicy = 'always-correct';
      renderStation('stn-fm01-03-grammar-desu', 'blk-g4-structured');

      await waitFor(() => {
        expect(screen.getByRole('radio', { name: 'は' })).toBeTruthy();
      });
      fireEvent.click(screen.getByRole('radio', { name: 'は' }));
      const check = screen.getByRole('button', { name: 'بررسی پاسخ' }) as HTMLButtonElement;
      fireEvent.click(check);

      await waitFor(() => {
        /* the panel title + the mocked feedback line both carry «درست!» —
         * at least one is the point. */
        expect(screen.getAllByText('درست!').length).toBeGreaterThan(0);
      });
      /* the block owns its forward motion — the walk's own «ادامه» never
       * renders for a structured-input ask; the AUTO-ADVANCE moves the walk
       * on after the shared EXPERIENCE delay. */
      expect(screen.queryByRole('button', { name: /^ادامه$/ })).toBeNull();
      await waitFor(
        () => {
          expect(screen.queryByRole('radio', { name: 'は' })).toBeNull();
        },
        { timeout: 6000 },
      );
    },
  );
});

describe('CP17 — CharacterSceneBlock: the honest wrong verdict', () => {
  it(
    'blk-i11-greeting: a wrong reply NEVER shows «درست» — retry then correct auto-advances',
    { timeout: 30000 },
    async () => {
      const station = chapter.stations.find((s) => s.slug === 'stn-fm01-09-integrate')!;
      render(
        <StationRunner
          chapterSlug="first-meeting-01"
          station={toClientStation(station)}
          chapter={{ words: chapter.words, expressions: chapter.expressions }}
          mapHref="/learn/first-meeting-01/journey"
          clientExercises={{}}
          dialogue={{ lines: [], speakers: {} }}
          audioByLine={{}}
          audioAvailable={false}
          initialBlockId="blk-i11-greeting"
        />,
      );

      /* step 1 narration → forward to the reply step. */
      await waitFor(() => {
        expect(screen.getByText('سلام.')).toBeTruthy();
      });
      fireEvent.click(screen.getByRole('button', { name: /^ادامه$/ }));
      await waitFor(() => {
        expect(screen.getByText('برای پاسخ به سلام، کدام عبارت مناسب است؟')).toBeTruthy();
      });

      /* WRONG (the mock grades everything wrong on this run): the old build
       * rendered the SUCCESS line here — the CP17 root bug. */
      gradePolicy = 'always-wrong';
      fireEvent.click(screen.getByRole('radio', { name: 'はじめまして' }));
      fireEvent.click(screen.getByRole('button', { name: 'بررسی پاسخ' }));
      await waitFor(() => {
        expect(screen.getByText('نادرست')).toBeTruthy();
      });
      /* THE PIN: no «درست!» anywhere — a wrong answer never wears success. */
      expect(screen.queryByText('درست!')).toBeNull();
      /* the ask stays open (the retry law) — the options are still live. */
      const stillOpen = screen.getByRole('radio', { name: 'こんにちは' }) as HTMLButtonElement;
      expect(stillOpen.disabled).toBe(false);
      /* the honest retry copy + the button. */
      expect(screen.getByText('پاسخ درست نبود — انتخاب دیگری را امتحان کن.')).toBeTruthy();
      fireEvent.click(screen.getByRole('button', { name: 'دوباره تلاش کن', exact: false }));

      /* now the correct answer (the mock flips): auto-advance closes the scene. */
      gradePolicy = 'always-correct';
      await waitFor(() => {
        expect(screen.queryByText('نادرست')).toBeNull();
      });
      fireEvent.click(screen.getByRole('radio', { name: 'こんにちは' }));
      fireEvent.click(screen.getByRole('button', { name: 'بررسی پاسخ' }));
      await waitFor(() => {
        expect(screen.getByText('درست!')).toBeTruthy();
      });
      await waitFor(
        () => {
          expect(screen.queryByText('برای پاسخ به سلام، کدام عبارت مناسب است؟')).toBeNull();
        },
        { timeout: 6000 },
      );
    },
  );
});
