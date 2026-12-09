'use client';
/**
 * HANASO — AnchorDialogueExperience (TASK-LEARNING-01/02) — stage A island.
 *
 * Wraps the proven PoC player (DialogueScene — playback engine + character
 * placeholders + error paths) with the ANCHOR station's didactic shell:
 * prediction question (exactly one, L2 — COMPOSITION §۳-۲) → full play →
 * free per-line replay → «مسیر را شروع کن» CTA → completion POST (viewed).
 *
 * TASK-LEARNING-02 (Check-2 Reviewer-C S1): the prediction is graded via
 * /api/curriculum/station `grade-block` — the correct option + reveal text are
 * NOT in the client payload (SKL-013), unlike station blocks.
 */
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, CircleCheck, MessageCircleQuestion } from 'lucide-react';
import { fa } from '@/messages/fa';
import { invalidateLearnerJa } from '@/components/patterns/learner-ja-provider';
import type { CharacterRef, Dialogue } from '@/modules/dialogue';
import type { Station } from '@/modules/curriculum/types';
import { DialogueScene } from '@/app/poc/dialogue/dialogue-scene';

/** The stripped prediction the page ships (answer key lives server-side — SKL-013). */
type StrippedPrediction = {
  questionFa: string;
  options: { id: string; label: string }[];
};
type PredictionBlock = Extract<Station['blocks'][number], { kind: 'dialogue-player' }> & {
  prediction?: StrippedPrediction;
};

export interface AnchorDialogueExperienceProps {
  chapterSlug: string;
  station: Station;
  bundle: {
    dialogue: Dialogue;
    characters: CharacterRef[];
    audio: {
      available: boolean;
      note?: string;
      audioSource?: 'voicevox' | 'placeholder';
      voiceCredits?: string[];
      entries: {
        lineId: string;
        voiceId: string;
        hash: string;
        files: { opus: string; m4a: string };
        bytes: number;
        durationMs?: number;
      }[];
    };
  };
}

export function AnchorDialogueExperience({ chapterSlug, station, bundle }: AnchorDialogueExperienceProps) {
  const playerBlock = station.blocks.find((b): b is PredictionBlock => b.kind === 'dialogue-player');
  const prediction = playerBlock?.prediction;
  const router = useRouter();
  /*
   * Part-2 ط (NOTE-BUG1 — the audit's h0 finding): the old CTA completed the
   * WHOLE anchor station from the dialogue page — the walk's wrap-up block
   * (step 3/3) NEVER rendered. The CTA now anchors the walk at the wrap-up
   * block and returns the learner to the station walk, which completes
   * honestly through its own flow.
   */
  const wrapUpBlock = [...station.blocks].reverse().find((b) => b.kind === 'wrap-up');
  const [picked, setPicked] = useState<string | null>(null);
  const [correct, setCorrect] = useState<boolean | null>(null);
  const [revealFa, setRevealFa] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [posting, setPosting] = useState(false);

  /** Server-side grading (SKL-013) — the key never ships with the page. */
  const pick = async (optionId: string) => {
    if (picked !== null || !playerBlock) return;
    setPicked(optionId);
    // PART1-FIX-6 (owner field report 2026-12-05): time-boxed POST — an
    // unbounded fetch on a stalled connection left the prediction UI frozen
    // with no feedback (page refresh was the only recovery).
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12_000);
    try {
      const res = await fetch('/api/curriculum/station', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          action: 'grade-block',
          chapterSlug,
          stationSlug: station.slug,
          blockId: playerBlock.id,
          answer: { kind: 'option', optionId },
        }),
        signal: controller.signal,
      });
      const json = (await res.json()) as { ok: boolean; data?: { outcome: { correct: boolean; feedbackFa: string } } };
      const outcome = json.data?.outcome;
      if (outcome) {
        setCorrect(outcome.correct);
        setRevealFa(outcome.feedbackFa || fa.curriculum.predictionDefaultReveal);
      } else {
        setCorrect(null);
        setRevealFa(fa.curriculum.gradingUnavailable);
      }
    } catch {
      setCorrect(null);
      setRevealFa(fa.curriculum.gradingUnavailable);
    } finally {
      clearTimeout(timeout);
    }
  };

  const complete = async () => {
    setPosting(true);
    try {
      if (wrapUpBlock) {
        // anchor the walk at the wrap-up (step 3/3) and return to the lesson —
        // the station completes THERE, never from the dialogue page (NOTE-BUG1).
        await fetch('/api/curriculum/station', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            action: 'progress',
            chapterSlug,
            stationSlug: station.slug,
            currentBlockId: wrapUpBlock.id,
          }),
        });
        router.push(`/learn/${chapterSlug}/journey/${station.slug}?block=${wrapUpBlock.id}`);
        return;
      }
      // no wrap-up in this station's data → the viewed-completion stays legal
      await fetch('/api/curriculum/station', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ action: 'complete', chapterSlug, stationSlug: station.slug, score: null }),
      });
      /* REVIEW-STABILITY §3: the completed station may teach kanji that OLD
       * vocab words render with — invalidate the learner-ja cache now. */
      invalidateLearnerJa();
      setDone(true);
    } finally {
      setPosting(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {prediction && (
        <section className="rounded-md border-2 border-ai bg-indigo-wash/40 p-5">
          <p className="flex items-center gap-2 text-body font-bold">
            <MessageCircleQuestion aria-hidden className="size-5 shrink-0" />
            {prediction.questionFa}
          </p>
          <div role="radiogroup" className="mt-3 flex flex-col gap-2">
            {prediction.options.map((opt) => {
              const show = picked !== null && correct !== null;
              const isCorrect = correct === true && picked === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="radio"
                  aria-checked={picked === opt.id}
                  disabled={picked !== null}
                  onClick={() => void pick(opt.id)}
                  className={[
                    'min-h-11 rounded-md border px-4 py-3 text-start text-body transition-colors',
                    show && isCorrect
                      ? 'border-success bg-card font-bold'
                      : picked === opt.id && correct === false
                        ? 'border-error bg-card'
                        : 'border-ink-faint bg-card hover:border-ai',
                  ].join(' ')}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
          {picked !== null && revealFa !== null && (
            <p role="status" aria-live="polite" className="mt-3 rounded-md bg-card p-3 text-body">
              {revealFa}
            </p>
          )}
        </section>
      )}

      {/* the proven multi-speaker player (parameterized slug — analytics stay honest).
          TASK-LEARNING-07 / Issue #101: `embedded` hides every PoC navigation surface
          (nav, /poc/lesson links, finish CTA) — this station owns completion, and the
          page's own «ادامه» CTA below is the ONE forward action (LESSON-UX PART1).
          JOURNEY-FIX 2026-11-23 §۴: this page IS the anchor's first full-conversation
          listen — the Persian subtitle starts OFF and PINNED off («شکاف دانستن»
          pure listening); the mid-playback toggle remains the learner's own choice. */}
      <DialogueScene bundle={bundle} dialogueSlug={chapterSlug} embedded subtitlePinned />

      {!done ? (
        <button
          type="button"
          onClick={complete}
          disabled={posting}
          className="flex h-14 items-center justify-center gap-3 rounded-md bg-indigo px-6 text-lead font-black text-paper transition-[background-color,translate] hover:bg-indigo-deep active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai disabled:opacity-45"
        >
          {posting ? fa.common.loading : fa.curriculum.continueLessonCta}
          <ArrowLeft aria-hidden className="size-5" />
        </button>
      ) : (
        <div role="status" className="flex flex-col gap-3 rounded-md border border-success bg-card p-5">
          <p className="flex items-center gap-2 text-body font-bold text-success">
            <CircleCheck aria-hidden className="size-5" />
            {fa.curriculum.stationDone}
          </p>
          <a
            href={`/learn/${chapterSlug}/journey`}
            className="flex h-11 w-fit items-center gap-2 rounded-md bg-indigo px-5 text-body font-bold text-paper transition-colors hover:bg-indigo-deep"
          >
            {fa.curriculum.journeyTitle}
            {/* ENGINE-NEXTGEN W-A: back links point RIGHT (→) app-wide —
             * this is a RETURN to the journey, matching the station header's
             * «بازگشت به مسیر» ArrowRight convention. */}
            <ArrowRight aria-hidden className="size-4" />
          </a>
        </div>
      )}
    </div>
  );
}
