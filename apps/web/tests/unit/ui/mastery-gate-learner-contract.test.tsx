// @vitest-environment jsdom
/**
 * HANASO — MasteryGate learner contract (LEARNER-QA L3-0032..L3-0036, 2026-12).
 *
 * The gate as a beginner meets it: the Japanese prompt never shows the answer,
 * the intro promises only what the bank has, the answered counter is labelled,
 * the feedback carries one «پاسخ درست» line, and the failed result offers a real
 * «آزمون دوباره» action.
 */
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as React from 'react';
import { MasteryGate } from '@/components/curriculum/mastery-gate';
import type { ClientExercise } from '@/modules/curriculum/grading';

const cloze: ClientExercise = {
  id: 'g1',
  type: 'meaning-select',
  targetSkill: 'grammar',
  targetConcept: 'x',
  promptFa: '«مدارکِ کار» را کامل کن: しごと＿＿ しりょう',
  clozeTokens: ['しごと', null, 'しりょう'],
  options: [
    { id: 'o1', label: 'の' },
    { id: 'o2', label: 'ね' },
    { id: 'o3', label: 'どの' },
  ],
} as unknown as ClientExercise;
const situation: ClientExercise = {
  id: 'g2',
  type: 'meaning-select',
  targetSkill: 'expression',
  targetConcept: 'y',
  promptFa: 'هنوز پشت در هستی و می‌خواهی حضورت را اعلام کنی. چه می‌گویی؟',
  options: [
    { id: 'o1', label: 'ごめんください。' },
    { id: 'o2', label: 'おじゃまします。' },
    { id: 'o3', label: 'いただきます。' },
  ],
} as unknown as ClientExercise;

const grade = vi.fn();
const submit = vi.fn();

beforeEach(() => {
  grade.mockReset();
  submit.mockReset();
  vi.stubGlobal(
    'fetch',
    vi.fn(async (_url: string, init?: RequestInit) => {
      const body = JSON.parse(String(init?.body ?? '{}')) as { action?: string };
      if (body.action === 'grade') {
        return new Response(
          JSON.stringify({
            ok: true,
            data: {
              correct: false,
              correctLabel: 'の',
              correctOptionId: 'o1',
              explainFa: 'پاسخ درست: しごとの しりょう — پیوند の.',
            },
          }),
          { status: 200 },
        );
      }
      return new Response(
        JSON.stringify({
          ok: true,
          data: { outcome: 'remediate', remediationStations: ['stn-a'], wrongByMeasure: {} },
        }),
        { status: 200, headers: { 'content-type': 'application/json' } },
      );
    }),
  );
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe('MasteryGate — the learner contract', () => {
  it('shows the cloze with a blank, never the solved sentence, and labels the counter', async () => {
    render(
      <MasteryGate
        chapterSlug="n5-lesson-02"
        exercises={[cloze, situation]}
        audioByLine={{}}
        audioAvailable={false}
        stationTitles={{ 'stn-a': 'عنوان کوتاه' }}
      />,
    );
    expect(screen.getByText(/هر پنج مهارت/).textContent).not.toContain('شنیداری');
    fireEvent.click(screen.getByRole('button', { name: /شروع آزمون فصل/ }));
    const text = document.body.textContent ?? '';
    expect(text).toContain('しごと');
    expect(text).toContain('＿＿');
    expect(text).not.toContain('しごとの しりょう');
    expect(screen.getByText(/پاسخ‌داده‌شده:/)).toBeTruthy();
    // the counter reads «پاسخ‌داده‌شده: ۰ از ۲» — ONE separator colon (CP12
    // regression on production: the label carried its own ':' and the JSX
    // added a second one → «پاسخ‌داده‌شده::»).
    expect(document.body.textContent ?? '').not.toContain('::');
    expect(document.body.textContent ?? '').toMatch(/پاسخ‌داده‌شده: ۰ از ۲/);
  });

  it('feedback carries ONE «پاسخ درست» line and the failed result offers «آزمون دوباره»', async () => {
    render(
      <MasteryGate
        chapterSlug="n5-lesson-02"
        exercises={[cloze, situation]}
        audioByLine={{}}
        audioAvailable={false}
        stationTitles={{ 'stn-a': 'عنوان کوتاه' }}
      />,
    );
    fireEvent.click(screen.getByRole('button', { name: /شروع آزمون فصل/ }));
    fireEvent.click(screen.getByRole('radio', { name: 'ね' }));
    fireEvent.click(screen.getByRole('button', { name: /بررسی پاسخ/ }));
    await waitFor(() => expect(screen.getByRole('status')).toBeTruthy());
    const lines = (document.body.textContent ?? '').split('پاسخ درست:').length - 1;
    expect(lines).toBe(1);
    expect(document.body.textContent).toContain('پیوند の.');
    expect(document.body.textContent).not.toContain('پاسخ درست: しごとの しりょう');
    // next → last question → see result
    fireEvent.click(screen.getByRole('button', { name: /پرسش بعدی/ }));
    fireEvent.click(screen.getByRole('radio', { name: 'おじゃまします。' }));
    fireEvent.click(screen.getByRole('button', { name: /بررسی پاسخ/ }));
    await waitFor(() => expect(screen.getByTestId('gate-submit')).toBeTruthy());
    fireEvent.click(screen.getByTestId('gate-submit'));
    await waitFor(() => expect(screen.getByText('هنوز کامل نشده')).toBeTruthy());
    expect(screen.getByText('عنوان کوتاه')).toBeTruthy();
    const retry = screen.getByRole('button', { name: /آزمون دوباره/ });
    fireEvent.click(retry);
    await waitFor(() => expect(screen.getByText(/پرسش ۱ از ۲/)).toBeTruthy());
    expect(screen.queryByText('هنوز کامل نشده')).toBeNull();
  });
});
