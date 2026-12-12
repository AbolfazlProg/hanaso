// @vitest-environment jsdom
/**
 * HANASO — OpenProductionExercise (HANASO-PEDAGOGICAL-STANDARD v1.0.0 §3.7).
 *
 * The renderer contract: a fresh situation + an empty answer box + a real
 * attempt, then the model answer + self-check. No chips, no ready-made answer,
 * no auto-grade claim. The model answer is rendered ONLY in the accepted state.
 */
import { describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach } from 'vitest';
import * as React from 'react';
import { OpenProductionExercise } from '@/components/curriculum/open-production-exercise';
import type { ClientExercise } from '@/modules/curriculum/grading';
import { gradeExerciseAnswer } from '@/modules/curriculum/grading';
import { getChapter } from '@/modules/curriculum/content';

const ex: ClientExercise = {
  id: 'ex-fm01-i11-open',
  type: 'open-production',
  targetSkill: 'production',
  promptFa: 'خودت را در این موقعیت معرفی کن.',
  production: {
    scenarioFa: 'در کافه با فردی تازه آشنا شده‌ای؛ او نامت را می‌پرسد.',
    checklistFa: ['نامم را گفتم', 'از عبارت مؤدبانه استفاده کردم'],
    hintFa: 'با はじめまして شروع کن.',
  },
};

afterEach(() => cleanup());

describe('OpenProductionExercise — the real free-production renderer', () => {
  it('the grading route accepts a real text attempt and returns the self-check', () => {
    const ex = getChapter('first-meeting-01')!.exercises['ex-fm01-i24-open']!;
    const ok = gradeExerciseAnswer(ex, { kind: 'text', text: 'いいえ、わたしは イランじんです。' });
    expect(ok.correct).toBe(true);
    expect(ok.selfCheck?.modelAnswerJa).toContain('イランじん');
    expect(ok.selfCheck?.checklistFa.length).toBeGreaterThan(0);
    const empty = gradeExerciseAnswer(ex, { kind: 'text', text: '   ' });
    expect(empty.correct).toBe(false);
    expect(empty.level).toBe(1);
  });

  it('renders the situation + an empty answer box; empty attempt is disabled', () => {
    render(
      <OpenProductionExercise
        ex={ex}
        feedback={null}
        busy={false}
        onAttempt={vi.fn()}
        onRetry={vi.fn()}
        onContinue={vi.fn()}
      />,
    );
    expect(screen.getByText(/در کافه با فردی تازه آشنا شده‌ای/)).toBeTruthy();
    expect((screen.getByRole('button', { name: 'ثبت تلاش' }) as HTMLButtonElement).disabled).toBe(true);
    // the model answer is NEVER in the pre-attempt DOM
    expect(document.body.textContent).not.toContain('はじめまして。アリです。');
  });

  it('submits the typed attempt and, once accepted, shows the model answer + checklist', async () => {
    const onAttempt = vi.fn();
    const { rerender } = render(
      <OpenProductionExercise
        ex={ex}
        feedback={null}
        busy={false}
        onAttempt={onAttempt}
        onRetry={vi.fn()}
        onContinue={vi.fn()}
      />,
    );
    fireEvent.change(screen.getByPlaceholderText('اینجا بنویس…'), {
      target: { value: 'はじめまして。アリです。' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'ثبت تلاش' }));
    expect(onAttempt).toHaveBeenCalledWith('はじめまして。アリです。');

    rerender(
      <OpenProductionExercise
        ex={ex}
        feedback={{
          correct: true,
          feedbackFa: 'تلاشت ثبت شد',
          selfCheck: {
            modelAnswerJa: 'はじめまして。アリです。わたしは イランじんです。',
            modelAnswerFa: 'از آشنایی‌تان خوشحالم؛ علی هستم. ایرانی‌ام.',
            checklistFa: ex.production!.checklistFa,
          },
        }}
        busy={false}
        onAttempt={onAttempt}
        onRetry={vi.fn()}
        onContinue={vi.fn()}
      />,
    );
    await waitFor(() => {
      expect(screen.getByText('はじめまして。アリです。わたしは イランじんです。')).toBeTruthy();
    });
    expect(screen.getByText('از آشنایی‌تان خوشحالم؛ علی هستم. ایرانی‌ام.')).toBeTruthy();
    expect(screen.getAllByRole('checkbox')).toHaveLength(2);
    expect(screen.getByRole('button', { name: 'تلاش دوباره' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'ادامه' })).toBeTruthy();
  });

  it('retry and continue are wired to the host', () => {
    const onRetry = vi.fn();
    const onContinue = vi.fn();
    render(
      <OpenProductionExercise
        ex={ex}
        feedback={{
          correct: true,
          feedbackFa: 'تلاشت ثبت شد',
          selfCheck: { modelAnswerJa: 'x', modelAnswerFa: 'y', checklistFa: ['a'] },
        }}
        busy={false}
        onAttempt={vi.fn()}
        onRetry={onRetry}
        onContinue={onContinue}
      />,
    );
    fireEvent.click(screen.getByRole('button', { name: 'تلاش دوباره' }));
    expect(onRetry).toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: 'ادامه' }));
    expect(onContinue).toHaveBeenCalled();
  });
});
