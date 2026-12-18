'use client';
/**
 * HANASO — OpenProductionExercise (HANASO-PEDAGOGICAL-STANDARD v1.0.0 §3.7).
 *
 * The REAL free-production task: a fresh situation, an empty answer box, a
 * real attempt, then a model answer + a self-check checklist. No chips, no
 * ready-made answer, no automatic grammar scoring — the attempt is recorded,
 * not corrected. The model answer is revealed ONLY after the attempt (the
 * grading route returns it in `selfCheck`).
 */
import { useState } from 'react';
import { CheckCircle2, Lightbulb, RotateCcw } from 'lucide-react';
import type { ClientExercise } from '@/modules/curriculum/grading';

export interface OpenProductionOutcome {
  correct: boolean;
  feedbackFa: string;
  selfCheck?: { modelAnswerJa: string; modelAnswerFa: string; checklistFa: string[] };
}

export function OpenProductionExercise({
  ex,
  feedback,
  busy,
  onAttempt,
  onRetry,
  onContinue,
}: {
  ex: ClientExercise;
  feedback: OpenProductionOutcome | null;
  busy: boolean;
  onAttempt: (text: string) => void;
  onRetry: () => void;
  onContinue: () => void;
}) {
  const [text, setText] = useState('');
  const [hintOpen, setHintOpen] = useState(false);
  const accepted = feedback?.correct === true;
  const p = ex.production;

  return (
    <section className="flex flex-col gap-4" data-open-production aria-label="تولید آزاد">
      {p?.scenarioFa ? (
        <div className="rounded-md border border-ai/40 bg-indigo-wash/30 p-4">
          <p className="text-small font-bold text-ai">موقعیت</p>
          <p className="mt-1 text-body leading-[var(--leading-fa)]">{p.scenarioFa}</p>
        </div>
      ) : null}

      <p className="text-body font-medium">{ex.promptFa}</p>

      <label className="flex flex-col gap-2">
        <span className="text-small text-ink-soft">پاسخ خودت را بنویس (ژاپنی)</span>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={accepted}
          rows={4}
          dir="auto"
          lang="ja"
          placeholder="اینجا بنویس…"
          className="min-h-28 rounded-md border border-ink-faint bg-card p-3 text-body leading-[1.8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai disabled:opacity-70"
        />
      </label>

      {!accepted ? (
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onAttempt(text.trim())}
            disabled={busy || text.trim().length === 0}
            className="h-11 min-w-32 rounded-md bg-indigo px-5 text-body font-bold text-paper transition-[background-color,translate] hover:bg-indigo-deep active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai disabled:cursor-not-allowed disabled:opacity-45"
          >
            ثبت تلاش
          </button>
          <button
            type="button"
            onClick={() => setHintOpen((v) => !v)}
            className="flex items-center gap-1 text-small text-ai underline underline-offset-4"
          >
            <Lightbulb aria-hidden className="size-4" />
            راهنما
          </button>
        </div>
      ) : null}

      {hintOpen && !accepted && p?.hintFa ? (
        <p className="ja-instruct rounded-md border border-ai/40 bg-indigo-wash/30 p-3 text-small leading-[var(--leading-fa)] text-ink">
          <span className="font-bold">راهنما: </span>
          {p.hintFa}
        </p>
      ) : null}

      {feedback && !feedback.correct ? (
        <p role="status" className="text-small text-ink-soft">
          {feedback.feedbackFa}
        </p>
      ) : null}

      {accepted && feedback?.selfCheck ? (
        <div
          role="status"
          className="feedback-in flex flex-col gap-3 rounded-md border border-success bg-card p-4"
          data-self-check
        >
          <p className="flex items-center gap-2 text-body font-bold text-success">
            <CheckCircle2 aria-hidden className="size-5" />
            تلاشت ثبت شد
          </p>
          <p className="text-small leading-[var(--leading-fa)] text-ink-soft">
            پاسخ خودکار تصحیح نمی‌شود. آن را با نمونهٔ زیر مقایسه کن و چک‌لیست را برای خودت بررسی کن.
          </p>
          <div className="rounded-md border border-ink-faint bg-surface-warm p-3">
            <p className="text-small font-bold text-ink-soft">نمونهٔ پاسخ</p>
            <p className="mt-1 text-lead font-bold" dir="auto" lang="ja">
              {feedback.selfCheck.modelAnswerJa}
            </p>
            <p className="mt-1 text-small text-ink-soft" dir="auto">
              {feedback.selfCheck.modelAnswerFa}
            </p>
          </div>
          <ul className="flex flex-col gap-2">
            {feedback.selfCheck.checklistFa.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-small leading-[var(--leading-fa)]">
                <input type="checkbox" id={`selfcheck-${ex.id}-${i}`} className="mt-1 size-4" />
                <label htmlFor={`selfcheck-${ex.id}-${i}`} dir="auto">
                  {item}
                </label>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                onRetry();
                setHintOpen(false);
              }}
              className="flex h-11 items-center gap-2 rounded-md border border-ai px-5 text-body font-bold text-ai transition-colors hover:bg-indigo-wash"
            >
              <RotateCcw aria-hidden className="size-4" />
              تلاش دوباره
            </button>
            <button
              type="button"
              onClick={onContinue}
              className="h-11 min-w-28 rounded-md bg-indigo px-5 text-body font-bold text-paper transition-[background-color,translate] hover:bg-indigo-deep active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai"
            >
              ادامه
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
}
