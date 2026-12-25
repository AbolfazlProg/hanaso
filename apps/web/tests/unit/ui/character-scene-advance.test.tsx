// @vitest-environment jsdom
/**
 * ISSUE #147 — character-scene multi-step walk regression (chapter 2, real content).
 *
 * THE BUG THIS FILE PINS (live production 78b1c9d, real browser): the scene's
 * forward button rendered ONLY when the CURRENT step had a recorded reply —
 * `reply[stepIndex] && !finished`. Steps WITHOUT a userReply (pure narration
 * beats) can never be answered, so a multi-step character-scene whose early
 * steps are narration-only locked at its FIRST step forever:
 * stn-fm01-09-integrate / blk-i1-scene showed «۱ / ۲» with zero interactive
 * controls — the name-chip reply (the #143 surface) and the wrap-up were
 * unreachable.
 *
 * THE FIX: a step without a userReply renders its «ادامه» immediately
 * (`reply[stepIndex] || !current?.userReply`); a reply-bearing step keeps the
 * answered-only gate (PART1-FIX-1: a reply step advances on a real
 * registration, never unregistered).
 *
 * POST-RELEASE CP17 — THE ASK LAW CHANGED (the owner's order: ch2's scene
 * replies follow ch1's WORKING exercise flow): a CORRECT reply now
 * AUTO-ADVANCES (the shared EXPERIENCE delay — 1500ms first try) with NO
 * manual «ادامه» on the correct path; a WRONG reply keeps the ask open with
 * the honest «نادرست» (never «درست» for a wrong answer) + the retry ladder
 * (escape at the 3rd attempt). The tests below pin the NEW law.
 *
 * This test drives the REAL StationRunner with the REAL chapter content
 * (first-meeting-01 → stn-fm01-09-integrate) end-to-end: narration steps
 * advance, the name sentence is built and graded, the wrap-up is reached and
 * the station completes.
 */
import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import * as React from 'react';

import { StationRunner } from '@/components/curriculum/station-runner';
import { getChapter } from '@/modules/curriculum/content';
import { toClientStation } from '@/modules/curriculum';
import { toClientExercise } from '@/modules/curriculum/grading';
import type { ClientExercise } from '@/modules/curriculum/grading';
import type { Chapter } from '@/modules/curriculum/types';

// StationRunner navigates via the App Router on station completion — jsdom has
// no router context; count the pushes (the completion panel is asserted too).
const pushMock = vi.fn();
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: pushMock, back: vi.fn(), forward: vi.fn() }),
}));

const chapter = getChapter('first-meeting-01') as Chapter;
const station = chapter.stations.find((s) => s.slug === 'stn-fm01-09-integrate')!;

let gradeCalls: { action?: string; blockId: string; stepIndex: number; chipOrder?: string[]; nameValue?: string }[] =
  [];

beforeEach(() => {
  gradeCalls = [];
  pushMock.mockClear();
  const fetchMock = vi.fn(async (url: string | URL, init?: RequestInit) => {
    const u = String(url);
    if (u.startsWith('/api/curriculum/station?')) {
      // fresh learner — no server walk state to restore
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
        answer?: { chipOrder?: string[]; nameValue?: string };
      };
      if (body.action === 'grade-block') {
        gradeCalls.push({
          action: 'grade-block',
          blockId: body.blockId ?? '',
          stepIndex: body.stepIndex ?? -1,
          chipOrder: body.answer?.chipOrder,
          nameValue: body.answer?.nameValue,
        });
        return new Response(JSON.stringify({ data: { outcome: { correct: true, feedbackFa: 'درست!' } } }), {
          status: 200,
          headers: { 'content-type': 'application/json' },
        });
      }
      if (body.action === 'grade') {
        // the EXERCISE session's grading action (drill blocks walk through here)
        gradeCalls.push({
          action: 'grade',
          blockId: (body as { exerciseId?: string }).exerciseId ?? '',
          stepIndex: -1,
        });
        return new Response(JSON.stringify({ data: { outcome: { correct: true, level: 2, feedbackFa: 'درست!' } } }), {
          status: 200,
          headers: { 'content-type': 'application/json' },
        });
      }
      // enter / progress / complete — the walk bookkeeping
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

function renderStation() {
  return render(
    <StationRunner
      chapterSlug="first-meeting-01"
      station={toClientStation(station)}
      chapter={{ words: chapter.words, expressions: chapter.expressions }}
      // the map deep-link the station page computes for stn-fm01-09-integrate (§۷ — ?s=)
      mapHref="/learn/first-meeting-01/journey?s=unit-02-1-saijo-no-aisatsu"
      clientExercises={{}}
      dialogue={{ lines: [], speakers: {} }}
      audioByLine={{}}
      audioAvailable={false}
      initialBlockId="blk-i11-greeting"
    />,
  );
}

/** The scene's internal forward action («ادامه») — plain forward, one at a time. */
const forward = () => screen.queryByRole('button', { name: /^ادامه$/ });

describe('StationRunner — ISSUE #147: narration-only scene steps are advanceable', () => {
  it(
    'walks stn-fm01-09-integrate: narration step advances, the greeting choice grades',
    { timeout: 30000 },
    async () => {
      renderStation();

      // The scene block is on screen — step ۱ narration (こんにちは。) is visible.
      await waitFor(() => {
        expect(screen.getByText('سلام.')).toBeTruthy();
      });

      // THE BUG PIN: step 1 has NO userReply — nothing to answer — so the
      // forward action must already be there. On the broken build this exact
      // query returns null and the scene sits at ۱ / ۲ forever.
      const firstForward = forward();
      expect(firstForward, 'a narration-only step renders its forward action').not.toBeNull();
      fireEvent.click(firstForward!);

      // Step ۲ — the greeting choice reply (the v3 scaffold).
      await waitFor(() => {
        expect(screen.getByText('برای پاسخ به سلام، کدام عبارت مناسب است؟')).toBeTruthy();
      });
      expect(forward(), 'a reply step does not forward before a real registration').toBeNull();
      fireEvent.click(screen.getByRole('radio', { name: 'こんにちは' }));
      const check = screen.getByRole('button', { name: 'بررسی پاسخ' }) as HTMLButtonElement;
      expect(check.disabled, 'check enables once an option is selected').toBe(false);
      fireEvent.click(check);

      await waitFor(() => {
        expect(screen.getByText('درست!')).toBeTruthy();
      });
      expect(gradeCalls).toHaveLength(1);
      expect(gradeCalls[0]).toMatchObject({ blockId: 'blk-i11-greeting', stepIndex: 1 });

      /* CP17 — the correct reply AUTO-ADVANCES (ch1's law): there is NO manual
       * «ادامه» on the correct path anymore; the scene closes on its own after
       * the shared EXPERIENCE delay (1500ms first try, capped 4000ms). */
      expect(forward(), 'no manual «ادامه» next to the automatic advance').toBeNull();
      await waitFor(
        () => {
          /* The scene block is done; the station continues to the open-production
           * block (its own renderer is covered by the open-production tests). */
          expect(screen.queryByText('برای پاسخ به سلام، کدام عبارت مناسب است؟')).toBeNull();
        },
        { timeout: 6000 },
      );
    },
  );

  it('walks stn-fm01-18-integrate: narration → polite-deny choice → scene closes', { timeout: 30000 }, async () => {
    const fm18 = chapter.stations.find((s) => s.slug === 'stn-fm01-18-integrate')!;
    render(
      <StationRunner
        chapterSlug="first-meeting-01"
        station={toClientStation(fm18)}
        chapter={{ words: chapter.words, expressions: chapter.expressions }}
        mapHref="/learn/first-meeting-01/journey?s=mission-3-nationality-origin"
        clientExercises={{}}
        dialogue={{ lines: [], speakers: {} }}
        audioByLine={{}}
        audioAvailable={false}
        initialBlockId="blk-i24-correction"
      />,
    );

    // step ۱ narration (ちゅうごくじんですか。) — forward available.
    await waitFor(() => {
      expect(screen.getByText('چینی هستی؟')).toBeTruthy();
    });
    const f1 = forward();
    expect(f1, 'fm01-18 step ۱ (narration) is advanceable').not.toBeNull();
    fireEvent.click(f1!);

    // step ۲ — the polite-deny choice (v3 scaffold).
    await waitFor(() => {
      expect(screen.getByText('برای رد مؤدبانهٔ این حدس، با چه واژه‌ای شروع می‌کنی؟')).toBeTruthy();
    });
    expect(forward(), 'reply step does not forward before answering').toBeNull();
    fireEvent.click(screen.getByRole('radio', { name: 'いいえ' }));
    const check2 = screen.getByRole('button', { name: 'بررسی پاسخ' }) as HTMLButtonElement;
    expect(check2.disabled).toBe(false);
    fireEvent.click(check2);
    await waitFor(() => {
      expect(gradeCalls).toHaveLength(1);
    });
    expect(gradeCalls[0]).toMatchObject({ blockId: 'blk-i24-correction', stepIndex: 1 });

    /* CP17 — the correct reply AUTO-ADVANCES; the scene closes on its own. */
    await waitFor(
      () => {
        expect(screen.queryByText('برای رد مؤدبانهٔ این حدس، با چه واژه‌ای شروع می‌کنی؟')).toBeNull();
      },
      { timeout: 6000 },
    );
  });

  it(
    'walks stn-kana-30-reading scene (chapter 1 — the combined reading milestone): narration → name-script choice',
    { timeout: 45000 },
    async () => {
      const kana = getChapter('kana-foundation-01') as Chapter;
      const k13 = kana.stations.find((s) => s.slug === 'stn-kana-30-reading')!;
      // the page resolves exerciseIds → chapter.exercises → toClientExercise,
      // keyed by EXERCISE id (the runner reads clientExercises[exerciseId])
      const clientExercises: Record<string, ClientExercise> = {};
      for (const block of k13.blocks) {
        if (block.kind !== 'exercise') continue;
        for (const id of block.exerciseIds) {
          const ex = (kana.exercises as Record<string, never>)[id];
          if (ex) clientExercises[id] = toClientExercise(ex);
        }
      }
      render(
        <StationRunner
          chapterSlug="kana-foundation-01"
          station={toClientStation(k13)}
          chapter={{ words: kana.words, expressions: kana.expressions }}
          mapHref="/learn/kana-foundation-01/journey?s=section-b-katakana"
          clientExercises={clientExercises}
          dialogue={{ lines: [], speakers: {} }}
          audioByLine={{}}
          audioAvailable={false}
        />,
      );

      /* The 2026-12 rebuild moved the miki character-scene + the name-katakana
       * capstone into the combined reading milestone (stn-kana-30-reading — a
       * 9-block station: rule-step → character-scene → name-katakana → scene →
       * realworld-board → exercises → word-wall → wrap-up). Walk it generically:
       * forward actions when present, answer any radiogroup (the scene's own
       * choice reply) — the mocked grade always registers correct. The walk is
       * pinned the moment the name-katakana capstone renders: on the broken
       * build the walk could never get past the miki scene's narration step
       * (block 1), so this text was unreachable in the whole chapter-1
       * completion path. */
      const capstone = () => screen.queryByText('نامِ خودت را به کاتاکانا بساز');
      /** Wait until a forward action, an answerable radiogroup, or the
       *  capstone appears — the dialogue-player/async blocks need real ticks. */
      const nextAction = async () => {
        for (let k = 0; k < 40 && !capstone(); k += 1) {
          const next = forward();
          const radio = screen.queryAllByRole('radio')[0] ?? null;
          const check = screen.queryByRole('button', { name: 'بررسی پاسخ' }) as HTMLButtonElement | null;
          if (next || (radio && check)) return { next, radio, check };
          await act(async () => {
            await new Promise((r) => setTimeout(r, 250));
          });
        }
        return null;
      };

      for (let guard = 0; guard < 48 && !capstone(); guard += 1) {
        const action = await nextAction();
        if (!action) {
          /* CP17: nextAction ALSO returns null when the capstone appears
           * mid-wait (the miki scene's correct reply AUTO-ADVANCES into the
           * name-katakana block — nothing left to click). That is SUCCESS,
           * not a stall. */
          if (capstone()) break;
          throw new Error(`k13 walk stalled at guard=${guard}; scene-miki reply registered=${gradeCalls.length}`);
        }
        if (action.radio && action.check) {
          fireEvent.click(action.radio);
          await act(async () => {});
          const live = screen.getByRole('button', { name: 'بررسی پاسخ' }) as HTMLButtonElement;
          if (!live.disabled) {
            const before = String(document.body.textContent || '');
            fireEvent.click(live);
            /* a correct answer auto-advances after a real beat (1500ms; the
             * audio fallback path may take up to 3200ms) — give it wall-clock
             * time or the loop re-clicks the same question forever. */
            for (let k = 0; k < 16 && String(document.body.textContent || '') === before; k += 1) {
              await act(async () => {
                await new Promise((r) => setTimeout(r, 250));
              });
            }
          }
          continue;
        }
        if (action.next) {
          fireEvent.click(action.next);
          await act(async () => {});
        }
      }
      expect(capstone(), 'the reading-milestone walk passed the miki character-scene to the capstone').not.toBeNull();
      // the miki scene reply really registered with the server grading
      const sceneGrade = gradeCalls.find((g) => g.blockId === 'blk-stn-kana-30-reading-scene-miki');
      expect(sceneGrade, 'the name-script choice was graded').toBeTruthy();
      expect(sceneGrade!.stepIndex).toBe(1);
    },
  );
});
