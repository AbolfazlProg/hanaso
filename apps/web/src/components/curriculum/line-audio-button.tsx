'use client';
/**
 * HANASO — LineAudioButton (TASK-LEARNING-01) — plays ONE audio asset on demand.
 *
 * Station islands (vocab cards / listening tasks / exercises) play the SOURCE LINE
 * audio (the word's context — station-design §۱ گام ۱..۲) unless the word has a
 * committed INDEPENDENT asset (wordAudio registry, DD-119 — Issue #103) — the
 * caller decides which URL pair to pass; the honest fallback is the caller's.
 * The line text is NOT shown for listening-only usages (prop `hideText`).
 *
 * Issue #103-bug (TASK-LEARNING-07): the Audio element is cached per instance —
 * when the `audioUrl` prop changes (the runner reuses this component across cards)
 * the stale element is discarded and rebuilt, so the FIRST card's audio can never
 * replay on later cards.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { AudioSentenceButton } from '@/components/patterns/audio-button';
import { fa } from '@/messages/fa';
import { isRealAudioUrl } from '@/modules/audio/real-audio';

export interface LineAudioButtonProps {
  lineId: string;
  audioUrl: string;
  /** TASK-LEARNING-02 (Reviewer-C S2): m4a fallback for browsers without Opus (Safari). */
  audioUrlFallback?: string;
  audioAvailable: boolean;
  /** Aria label prefix (e.g. fa.curriculum.playLine). */
  label?: string;
  disabled?: boolean;
  className?: string;
  /** Slow replay (0.9×) for the listening station (L2 default speed — LEVEL_MATRIX). */
  rate?: number;
  /** TASK-LEARNING-08 Addendum-5 §3 — listening questions AUTO-PLAY the line
   *  once at question start (a short beat after mount); the button stays for
   *  replay (the owner's rule for listening questions). */
  autoPlay?: boolean;
  onPlayed?: () => void;
  /** LEARNER-QA L3-0017: render the honest «not ready yet» note next to a
   * disabled control (default on; a caller that shows its own note opts out). */
  showMissingNote?: boolean;
}

export function LineAudioButton(props: LineAudioButtonProps) {
  /* `props.lineId` stays the caller's asset identity (documented above) but no
   * longer rides the accessible name — JOURNEY-FIX 2026-11-23 §۶. */
  const {
    audioUrl,
    audioUrlFallback,
    audioAvailable,
    label,
    disabled,
    className,
    rate = 1,
    autoPlay = false,
    onPlayed,
    showMissingNote = true,
  } = props;
  const ref = useRef<HTMLAudioElement | null>(null);
  const [state, setState] = useState<'idle' | 'loading' | 'playing'>('idle');
  /* LEARNER-QA L3-0017: a chapter without real line audio (or a placeholder
   * URL) gets an honestly DISABLED control plus the same note the PoC scene
   * shows — never a button that plays a sine tone as if it were the sentence. */
  const realAudio = audioAvailable && isRealAudioUrl(audioUrl);

  // Issue #103-bug: reset the cached element whenever the target asset changes —
  // otherwise the first card's Audio (old url) keeps playing on later cards.
  useEffect(() => {
    ref.current?.pause();
    ref.current = null;
    setState('idle');
  }, [audioUrl, audioUrlFallback]);

  // unmount: halt whatever is playing.
  useEffect(() => {
    return () => {
      ref.current?.pause();
      ref.current = null;
    };
  }, []);

  const play = useCallback(() => {
    if (!realAudio) return;
    /* LEARNER-QA L3-0039: the control is a real toggle — pressing while the
     * line plays pauses it (the pause glyph used to restart playback). */
    if (ref.current && !ref.current.paused && !ref.current.ended) {
      ref.current.pause();
      return;
    }
    if (!ref.current) {
      const el = new Audio(audioUrl);
      el.playbackRate = rate;
      el.addEventListener('loadstart', () => setState('loading'));
      /* LEARNER-QA L3-0039: the «playing» face follows REAL playback (the
       * `playing` event), never `canplay` — a blocked autoplay used to leave
       * the pause glyph on screen while nothing played. */
      el.addEventListener('playing', () => setState('playing'));
      el.addEventListener('pause', () => setState((st) => (st === 'playing' ? 'idle' : st)));
      el.addEventListener('ended', () => {
        setState('idle');
        onPlayed?.();
      });
      // dual-format fallback (ADR-009): if the primary (Opus) source can't load/decode,
      // retry once with the m4a twin (Safari ≤ 18.3 has no Opus — Reviewer-C S2).
      el.addEventListener('error', () => {
        if (audioUrlFallback && !el.src.endsWith(audioUrlFallback)) {
          el.src = audioUrlFallback;
          void el.play().catch(() => setState('idle'));
        } else {
          setState('idle');
        }
      });
      ref.current = el;
    }
    void ref.current.play().catch(() => setState('idle'));
  }, [realAudio, audioUrl, audioUrlFallback, onPlayed, rate]);
  const toggle = useCallback(() => {
    void play();
  }, [play]);

  // Addendum-5 §3 — auto-play once at question start (a short beat after the
  // mount/reset effect, so the element exists and the page has settled).
  useEffect(() => {
    if (!autoPlay) return;
    const t = setTimeout(() => play(), 400);
    return () => clearTimeout(t);
    // `play` is stable per asset; autoPlay flips only on question change
  }, [autoPlay, play]);

  const button = (
    <AudioSentenceButton
      /* JOURNEY-FIX 2026-11-23 §۶ (no internal ids in learner-facing text): the
       * raw line/asset id (e.g. «s-first-meeting-01-l3») used to ride inside the
       * accessible name — screen-reader users heard internal registry keys. The
       * label alone (caller-provided Persian verb) is the honest name; the id
       * stays a prop for the effect keys, never learner copy. */
      aria-label={label ?? fa.curriculum.playLine}
      state={state}
      disabled={disabled || !realAudio}
      onClick={toggle}
      className={className}
    />
  );

  if (!realAudio && showMissingNote) {
    return (
      <span className="inline-flex flex-wrap items-center gap-2">
        {button}
        <span className="text-caption leading-[var(--leading-fa)] text-ink-soft" data-audio-missing-note>
          {fa.curriculum.audioNotReady}
        </span>
      </span>
    );
  }
  return button;
}
