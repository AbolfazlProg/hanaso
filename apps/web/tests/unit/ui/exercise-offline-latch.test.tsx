/**
 * HANASO — CP-9 FIX (UX/OFFLINE/PERF/REVIEW 2026-12-24): the offline latch
 * law. Found by the real-browser offline walk (Phase B of the CP-9 battery):
 * the offline-with-key grade path returned WITHOUT releasing the
 * busy/gradingRef latches the online path releases in its finally — the
 * FIRST offline exercise graded fine, then every exercise after it in the
 * same session kept «بررسی پاسخ» permanently disabled (busy=true) and the
 * grade handler no-oped (gradingRef=true) — a multi-exercise offline block
 * died mid-block. This test pins the release: after an offline-graded
 * correct answer and the auto-advance, the NEXT question's check button is
 * ENABLED and its grade really fires (a second queued walk event).
 */
// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import * as React from 'react';

const enqueueWalkEvent = vi.fn(async (event: Record<string, unknown>) => ({
  key: 'k',
  learnerId: 'l',
  id: String(event.kind ?? 'grade'),
  kind: 'grade',
  chapterSlug: 'first-meeting-01',
  stationSlug: 'stn-fm01-23-kanji',
  body: {},
  at: 1,
  status: 'pending',
}));

vi.mock('@/modules/offline/walk-queue', () => ({
  enqueueWalkEvent: (...a: unknown[]) => enqueueWalkEvent(...(a as [Record<string, unknown>])),
}));

import { ExerciseSession } from '@/components/curriculum/exercise-session';
import { EXPERIENCE } from '@/config/experience';
import type { ClientExercise } from '@/modules/curriculum/grading';
import type { OfflineAnswerKey } from '@/modules/curriculum/grade-key';

/* the kanji station's real shape: option exercises, two blocks of two */
const exA: ClientExercise = {
  id: 'ex-kj25-shape',
  type: 'meaning-select',
  targetSkill: 'vocab',
  promptFa: 'این کانجی چه معنایی دارد؟',
  promptJa: '人',
  options: [
    { id: 'a', label: 'انسان / شخص' },
    { id: 'b', label: 'کشور' },
    { id: 'c', label: 'دانشگاه' },
  ],
};
const exB: ClientExercise = {
  id: 'ex-kj25-reading',
  type: 'meaning-select',
  targetSkill: 'vocab',
  promptFa: 'در این واژه، کانجی 人 چه خوانشی دارد؟',
  options: [
    { id: 'a', label: 'じん' },
    { id: 'b', label: 'にん' },
    { id: 'c', label: 'ひと' },
  ],
};

const offlineKey: OfflineAnswerKey = {
  exerciseKey: {
    'ex-kj25-shape': {
      id: 'ex-kj25-shape',
      type: 'meaning-select',
      options: exA.options!,
      correctOptionId: 'a',
      feedback: { f1Fa: '', f2HintFa: '', f3ExplainFa: '' },
    },
    'ex-kj25-reading': {
      id: 'ex-kj25-reading',
      type: 'meaning-select',
      options: exB.options!,
      correctOptionId: 'a',
      feedback: { f1Fa: '', f2HintFa: '', f3ExplainFa: '' },
    },
  },
  blockKey: {},
  reveal: {},
};

beforeEach(() => {
  enqueueWalkEvent.mockClear();
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

function renderOfflineSession() {
  return render(
    <ExerciseSession
      chapterSlug="first-meeting-01"
      stationSlug="stn-fm01-23-kanji"
      exercises={[exA, exB]}
      audioByLine={{}}
      audioAvailable={false}
      offline
      offlineAnswerKey={offlineKey}
    />,
  );
}

describe('ExerciseSession offline — the CP-9 latch law (busy/gradingRef release)', () => {
  it(
    'after the first offline-graded answer the NEXT question stays answerable',
    async () => {
      renderOfflineSession();

      /* Q1 — select the key's correct option and grade it (offline, the
       * pack's own key): the first grade worked even before the fix. */
      fireEvent.click(screen.getByRole('radio', { name: /انسان \/ شخص/ }));
      fireEvent.click(screen.getByRole('button', { name: 'بررسی پاسخ' }));
      await waitFor(() => {
        expect(enqueueWalkEvent).toHaveBeenCalledTimes(1);
      });

      /* the auto-advance lands Q2 by itself (correct answer, no audio) */
      await waitFor(
        () => {
          expect(screen.getByRole('radio', { name: /ひと/ })).toBeTruthy();
        },
        { timeout: EXPERIENCE.autoNextDelayMsCorrect + 2500 },
      );

      /* Q2 — THE FIX: the check button is NOT still disabled (busy must be
       * released by the offline grade path exactly like the online one). */
      fireEvent.click(screen.getByRole('radio', { name: /じん/ }));
      const check = screen.getByRole('button', { name: 'بررسی پاسخ' }) as HTMLButtonElement;
      expect(check.disabled).toBe(false);

      /* and the grade really fires (not a gradingRef no-op): the second
       * walk event queues. */
      fireEvent.click(check);
      await waitFor(() => {
        expect(enqueueWalkEvent).toHaveBeenCalledTimes(2);
      });
      expect(enqueueWalkEvent.mock.calls[1]![0]).toMatchObject({
        kind: 'grade',
        body: { action: 'grade', exerciseId: 'ex-kj25-reading' },
      });
    },
    12000,
  );
});
