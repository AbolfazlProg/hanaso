'use client';
/**
 * VocabReviewRunner — VOCAB-SRS on the SHARED CARD ENGINE (REVIEW-UNIFY,
 * owner mission 2026-12-08: «سیستم Review کانا باید مرجع اصلی و الگوی عینی
 * Review واژگان باشد»).
 *
 * The #237 build re-implemented the card (different border/shadow/perspective,
 * no drag hand, no real FSRS intervals under the buttons, native-title
 * tooltips, a text-box preview in the library) — a SECOND experience. THIS
 * build deletes that divergence: the stage, the 3D flip, the slide swap, the
 * drag hand, the flip locks, the rating system (real intervals + `!` hints),
 * the session frame and the recorder are the kana reference's OWN components
 * (components/review-card/*) consumed verbatim. Only the CONTENT differs.
 *
 * The six word modes (owner mission §۴), one Review Item per word, ONE
 * assessment mode per turn. All six measure the SAME word-level FSRS card
 * (one schedule, one due date); each mode's real history is recorded apart:
 *
 *  1 recognition — the Japanese word on the front; meaning+reading recalled.
 *    No reading/romaji/furigana/meaning on the front (the LEAK rule).
 *  2 listening — ONLY the independent word audio (DD-119); no Japanese text
 *    on the front. Never a stand-in sentence audio.
 *  3 active-recall — the Persian meaning on the front; the word recalled.
 *  4 contextual — alternates per review round between Sentence Cloze (the
 *    taught dialogue line blanked) and Situational Recall (the taught line's
 *    real scene, word recalled). Rotation on the facet's reps — never one
 *    fixed sentence for every review.
 *  5 writing — OPTIONAL (prefs), the kana/kanji writing engine (WritingCanvas),
 *    staged per writing unit (dakuten/handakuten/yōon/っ/ー correct), per-unit
 *    results recorded locally, ONE FSRS grade for the whole word's writing.
 *  6 speaking — OPTIONAL (prefs + a real independent word audio). Record,
 *    compare with the reference sample, SELF-assessed rating only — no fake
 *    pronunciation scoring, ever.
 *
 * Preview mode mirrors the kana contract exactly (V10 §A): the real card,
 * real flip, real sounds — every write inert.
 */
import { useCallback, useEffect, useRef, useState } from 'react';

import { ArrowLeft, HelpCircle, Mic, MicOff, Play, Volume2 } from 'lucide-react';

import { fa } from '@/messages/fa';
import { JaBlock } from '@/components/patterns/ja-block';
import { FuriganaText, type FuriganaToken } from '@/components/patterns/furigana-text';
import { getCachedAudio, reportPlaybackError } from '@/modules/audio/client-cache';
import { loadWritingCharData } from '@/modules/writing';
import { WritingCanvas } from '@/components/writing/writing-canvas';
import { faNum, ReviewCardShell, useCardEngine, type Rating } from '@/components/review-card/card-engine';
import { RatingButtons } from '@/components/review-card/rating-buttons';
import { kanaPersianPronunciation } from '@/modules/vocab-srs/pronunciation';
import { DoneScreen, EmptyQueue, LoadFailed, SessionHeader, SkipNote } from '@/components/review-card/session-frame';
import { useRecorder } from '@/components/review-card/use-recorder';
import { VOCAB_SRS_FACET_LABELS_FA } from '@/modules/vocab-srs/scheduler';
import type { VocabSrsReviewCard, VocabWritingUnit } from '@/modules/vocab-srs/resolve';

/* ------------------------------------------- the audio hook (kana pattern) */

function useWordAudio() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const play = useCallback(async (src: { opus: string; m4a: string } | null) => {
    if (!src) return;
    try {
      audioRef.current?.pause();
      const audio = getCachedAudio(src.opus);
      audioRef.current = audio ?? new Audio(src.opus);
      audioRef.current.currentTime = 0;
      await audioRef.current.play();
    } catch {
      reportPlaybackError(src.opus);
    }
  }, []);
  useEffect(() => () => audioRef.current?.pause(), []);
  return play;
}

/* ------------------------------- the WRITING-UX font ladder (mission §4) ---
 * One Japanese word, ANY length, inside the FIXED card box: the size adapts
 * to the word's length (code points), never the other way round. Exported
 * for the regression tests. */
export function jaTermSizeClass(term: string): string {
  const len = [...term].length;
  if (len <= 2) return 'text-[44px] sm:text-[56px]';
  if (len <= 4) return 'text-[36px] sm:text-[44px]';
  if (len <= 6) return 'text-[30px] sm:text-[36px]';
  return 'text-[24px] sm:text-[28px]';
}

/** ROOT-FIX §4 (Issue #247) — the cloze line's Persian translation rides the
 *  front COMPLETE and natural: no span is masked (the learner needs the full
 *  situation to produce the missing word). Pure — exported for the regression
 *  tests as the old masking behavior's tombstone. */
export function fullTranslationFa(translationFa: string): string {
  return translationFa;
}

/* ------------------------------------------- the writing stepper (§2-۵) */

/** One writing unit's local result (kept in state; the summary rides submit). */
interface UnitResult {
  character: string;
  verdict: 'pass' | 'fail' | 'skipped';
  strokesTotal: number;
  strokesFirstTry: number;
  totalMistakes: number;
  durationMs: number;
}

export function VocabWritingPad({
  units,
  meaningFa,
  reading,
  readingHiddenDefault,
  onPlayAudio,
  audioAvailable,
  onDone,
}: {
  units: VocabWritingUnit[];
  /** §2B — the front's ONLY prompt: the COMPLETE Persian meaning. */
  meaningFa: string;
  /** §2B — the reading rides above the canvas ONLY for a KANJI target (the
   *  prompt for which kanji to produce). For a kana target it is NULL — there
   *  the reading IS the answer (the letter list the mission bans). */
  reading: string | null;
  /** §2B — a reading the learner was already taught defaults HIDDEN (one tap
   *  reveals); an untaught reading shows — the learner needs the prompt. */
  readingHiddenDefault: boolean;
  onPlayAudio: () => void;
  audioAvailable: boolean;
  onDone: (results: UnitResult[]) => void;
}) {
  /**
   * WRITING-REVIEW-C (mission §۴) — the per-unit stepper is an EXPLICIT state
   * machine, not a chain of setState side effects:
   *
   *   idle ──pen/judgement──▶ writing ──last stroke accepted──▶ validating
   *        ◀──reset/advance── accepting  ──confirm beat──▶ advancing ──▶ reset
   *
   * `commitUnit` is the ONLY place a unit is recorded. It runs synchronously
   * in the canvas's onAttemptComplete event (never inside a state updater, so
   * React can never drop or double-run it), it takes the committed index lock
   * BEFORE publishing, and it publishes the results to the parent BEFORE any
   * reset/advance. The last character therefore registers exactly once and
   * can never get stuck; clearing the canvas afterwards cannot delete the
   * recorded progress (results live in a ref, not in the canvas state).
   */
  type PadPhase = 'idle' | 'writing' | 'validating' | 'accepted' | 'advancing' | 'reset' | 'done';
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<PadPhase>('idle');
  /** Remount epoch — every unit gets a BRAND-NEW canvas, even when two
   * consecutive units carry the same character (っ/ー or repeated kana). */
  const [epoch, setEpoch] = useState(0);
  const [charDataMissing, setCharDataMissing] = useState(false);
  const [feedbackFa, setFeedbackFa] = useState<string | null>(null);
  const [attemptDone, setAttemptDone] = useState(false);
  const [restartSignal, setRestartSignal] = useState(0);
  /* §2C — the per-stroke guide flash: ONLY on an explicit tap, scoped to the
   * stroke it was requested for (the canvas's zero-spoiler law). */
  const [hintSignal, setHintSignal] = useState(0);
  /* §5 (2026-12-10): readingShown starts from the taught state — an UNtaught
   * reading is OPEN (the learner needs the prompt); a fully-taught reading
   * starts HIDDEN and toggles BOTH ways on tap. */
  const [readingShown, setReadingShown] = useState(() => !readingHiddenDefault);
  /* B: slots stay small so the canvas owns the face */
  const slotSizeClass = 'size-7';
  const unitStartRef = useRef<number>(Date.now());
  /** The recorded results — a REF: the reset/advance path can never lose a
   *  committed row, and the parent receives an immutable copy. */
  const resultsRef = useRef<UnitResult[]>([]);
  /** The re-entry lock: exactly ONE commit per unit index per card. */
  const committedRef = useRef<Set<number>>(new Set());
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;
  const advanceTimer = useRef<number | null>(null);
  /** C: the word-level completed flag — after it, the pad renders the
   * finished state (all slots filled, canvas inert), never a writable step. */
  const [wordCompleted, setWordCompleted] = useState(false);
  /** §3: while writing, index is ALWAYS a valid unit (the machine clamps on
   * advance); once wordCompleted the live-unit view is null — the finished
   * state renders, never a writable canvas on an out-of-range index. */
  const unit: VocabWritingUnit | undefined = wordCompleted
    ? undefined
    : index >= 0 && index < units.length
      ? units[index]
      : units[units.length - 1];

  /* unmount sweep — a pending advance beat never fires into a dead card */
  useEffect(
    () => () => {
      if (advanceTimer.current !== null) window.clearTimeout(advanceTimer.current);
    },
    [],
  );

  /* A NEW card resets the machine completely — per-exercise isolation: no
   * committed index, no recorded result, no canvas state can survive into the
   * next card. The units array is the card's own (stable per card). */
  useEffect(() => {
    committedRef.current = new Set();
    resultsRef.current = [];
    if (advanceTimer.current !== null) window.clearTimeout(advanceTimer.current);
    advanceTimer.current = null;
    setIndex(0);
    setPhase('idle');
    setEpoch((e) => e + 1);
    setAttemptDone(false);
    setFeedbackFa(null);
    setWordCompleted(false);
    setReadingShown(!readingHiddenDefault);
    setHintSignal(0);
    setRestartSignal(0);
    unitStartRef.current = Date.now();
    // readingHiddenDefault is card-derived and travels with units; units is the
    // card identity, so resetting on it is enough.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [units]);

  const liveChar = unit?.char;
  useEffect(() => {
    if (!liveChar) return; // §3: the completed state has no live unit
    let cancelled = false;
    setCharDataMissing(false);
    setFeedbackFa(null);
    loadWritingCharData(liveChar)
      .then(() => {
        if (!cancelled) setCharDataMissing(false);
      })
      .catch(() => {
        if (!cancelled) setCharDataMissing(true);
      });
    return () => {
      cancelled = true;
    };
  }, [liveChar]);

  /**
   * THE commit — runs in the canvas's onAttemptComplete event (a pointer
   * handler), never inside a React state updater. Order is the contract:
   *   1. take the per-index lock (a double onAttemptComplete, a redraw or a
   *      late timer can never append a second row);
   *   2. append the row to the results REF synchronously;
   *   3. publish the immutable results to the parent BEFORE any reset;
   *   4. only then schedule the visual confirm beat / advance / reset.
   * The LAST unit commits exactly like every other one — and because the
   * publish happens here (not in a setResults updater), it cannot be dropped.
   */
  const commitUnit = useCallback(
    (metrics: Omit<UnitResult, 'verdict' | 'character' | 'durationMs'>) => {
      if (committedRef.current.has(index)) return; // idempotent: one cycle per character
      const target = units[index];
      if (!target) return;
      committedRef.current.add(index);
      const row: UnitResult = {
        character: target.char,
        verdict: 'pass',
        ...metrics,
        durationMs: Date.now() - unitStartRef.current,
      };
      resultsRef.current = [...resultsRef.current, row];
      onDoneRef.current?.([...resultsRef.current]); // registered BEFORE reset
      setAttemptDone(true);
      setFeedbackFa(fa.vocabReview.writingUnitAccepted);
      setPhase((p) => (p === 'writing' || p === 'idle' ? 'validating' : p));
      const isLast = index + 1 >= units.length;
      if (advanceTimer.current !== null) window.clearTimeout(advanceTimer.current);
      advanceTimer.current = window.setTimeout(() => {
        advanceTimer.current = null;
        if (isLast) {
          setPhase('accepted');
          setWordCompleted(true); // the finished state — all slots filled, canvas inert
          setPhase('done');
          return;
        }
        setPhase('advancing');
        setIndex((i) => Math.min(i + 1, units.length - 1));
        setEpoch((e) => e + 1); // a BRAND-NEW canvas — no stroke survives
        setRestartSignal((n) => n + 1);
        setAttemptDone(false);
        setFeedbackFa(null);
        setUnitStart(Date.now());
        setPhase('reset');
        requestAnimationFrame(() => setPhase('idle'));
      }, 700);
    },
    [index, units],
  );

  const setUnitStart = (t: number) => {
    unitStartRef.current = t;
  };

  /* the slots — the written unit lands SMALL in its own box; pending boxes
   * stay EMPTY: a kanji slot never previews its glyph (mission §2ج) */
  const slotClass = (i: number) =>
    `grid place-items-center rounded-lg border-2 text-h3 font-black ${slotSizeClass} ${
      i < index || wordCompleted
        ? 'border-success/60 bg-indigo-wash/60 text-indigo-deep'
        : i === index
          ? 'border-indigo bg-paper text-ink-faint animate-pulse'
          : 'border-dashed border-ink-faint/40 bg-card text-ink-faint'
    }`;

  return (
    /* flex-1 min-h-0: the pad OWNS the face's free height and gives it to the
     * canvas — the whole writing UI stays inside the fixed card face (§2الف).
     * R4: the OUTER pad no longer blocks the flip — only the canvas and the
     * control row do. Clicking the meaning/reading/slots (around the canvas)
     * flips the card like any other face, exactly as the owner asked. */
    <div
      className="flex min-h-0 w-full flex-1 flex-col items-center justify-center gap-1.5"
      data-write-phase={phase}
      data-write-unit={wordCompleted ? 'complete' : index}
    >
      {/* §2B — THE PROMPT: the complete Persian meaning + the OPTIONAL audio
           button (never autoplay — the learner asks for help explicitly, so the
           writing stays challenging). */}
      <div
        className="flex w-full max-w-full flex-wrap items-center justify-center gap-1.5"
        data-vocab-front="write-prompt"
      >
        <p className="max-w-full truncate text-body font-black leading-snug text-ink">{meaningFa}</p>
        {audioAvailable ? (
          <button
            type="button"
            onClick={onPlayAudio}
            data-no-flip
            className="flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-ink/30 px-3 text-caption font-bold text-ink-soft transition-colors hover:bg-indigo-wash"
            aria-label={fa.vocabReview.playSound}
            data-vocab-write-audio
          >
            <Volume2 aria-hidden className="size-4" />
            {fa.vocabReview.playSound}
          </button>
        ) : null}
      </div>
      {/* §2B — the reading line: ONLY for a kanji target (clear size); a
           TAUGHT reading defaults hidden and reveals on tap (the furigana
           rule); a kana target shows NO reading — it would spell the answer. */}
      {reading ? (
        readingShown ? (
          <div className="flex items-baseline gap-2" data-vocab-front="write-reading">
            <span className="text-caption font-bold text-indigo-deep">{fa.vocabReview.readingSection}</span>
            <JaBlock className="text-h3 font-black leading-none text-ink" data-vocab-reading-text>
              {reading}
            </JaBlock>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setReadingShown((v) => !v)}
            data-no-flip
            className="text-caption font-bold text-ink-soft underline underline-offset-4"
            data-vocab-reading-reveal
          >
            {fa.vocabReview.readingShow}
          </button>
        )
      ) : null}
      <span className="text-caption font-bold text-indigo-deep" data-vocab-write-progress>
        {wordCompleted
          ? fa.vocabReview.writingDone
          : fa.vocabReview.writingProgress(Math.min(index + 1, units.length), units.length)}
      </span>
      {/* §2 (2026-12-10): the slot row is an LTR ISLAND — the RTL page's flex
       * reversed the visual order (だいがく rendered く が い だ). The row
       * carries dir="ltr" + unicode-bidi isolate; each slot stays a plain
       * glyph box (no nested bidi). */}
      <div
        className="flex flex-wrap items-center justify-center gap-1"
        dir="ltr"
        style={{ unicodeBidi: 'isolate' }}
        data-vocab-write-slots
      >
        {units.map((u, i) => (
          <span key={`${u.char}-${i}`} className={slotClass(i)} aria-hidden>
            {i < index || wordCompleted ? u.char : ''}
          </span>
        ))}
      </div>
      {wordCompleted ? (
        /* §4 (2026-12-10): the ONE final result — the finished word rendered
         * once, larger, in the correct LTR order. The card can still be
         * flipped/rated at any time (the optional-writing law); writing simply
         * never demands more. */
        <div className="flex flex-col items-center gap-2 py-2" data-vocab-write-complete>
          <span className="text-caption font-bold text-success">{fa.vocabReview.writingDone}</span>
          <JaBlock className="text-h2 font-black leading-none tracking-wide text-indigo-deep" data-vocab-write-final>
            {units.map((u) => u.char).join('')}
          </JaBlock>
        </div>
      ) : charDataMissing ? (
        <div className="w-full rounded-lg border border-ink-faint/30 bg-card p-2 text-center text-caption text-ink-soft">
          {fa.vocabReview.writingDataMissing}
        </div>
      ) : (
        /* the floor: even a cramped face gives the pen square a usable
         * minimum; the face's ONE scroll absorbs the rest (§2الف) */
        <div
          className="flex min-h-[14rem] w-full flex-[3_1_0%] items-center justify-center"
          data-vocab-write-canvas
          data-no-flip
        >
          {unit ? (
            <WritingCanvas
              character={unit.char}
              mode="free" // §2ج: write FROM MEMORY — no dashed ghost, no outline
              fit="face" // §2الف: height-driven — the square fits the face
              /* epoch + index: a BRAND-NEW component instance per unit — the
               * previous character's strokes, judgement and progress can never
               * leak into the next one, even for a repeated character. */
              key={`${epoch}-${index}-${unit.char}`}
              restartSignal={restartSignal}
              hintSignal={hintSignal} // §2ج — the explicit per-stroke guide flash
              onJudgement={(j, state) => {
                setFeedbackFa(j.feedbackFa);
                setPhase((p) => (p === 'idle' ? 'writing' : p));
                if (state.totalMisses >= 2) setHintSignal((n) => n + 1);
              }}
              onAttemptComplete={(state) => {
                setPhase('writing');
                commitUnit({
                  strokesTotal: state.completed.length,
                  strokesFirstTry: state.firstTry,
                  totalMistakes: state.totalMisses,
                });
              }}
            />
          ) : null}
        </div>
      )}
      {feedbackFa ? (
        <p className="text-caption text-ink-soft" data-vocab-write-feedback>
          {feedbackFa}
        </p>
      ) : null}
      <div className="flex items-center gap-2" data-no-flip>
        {/* §2C — the per-stroke HINT: flashes ONLY the expected stroke's guide
             for the stroke it was requested for — precise, never the whole
             answer (the zero-spoiler law). R4: the redundant clear/retry/skip
             buttons are GONE — a wrong stroke fades on its own and the learner
             simply draws again; the card can be flipped and rated at ANY time
             (the mission's «کارت نباید کاربر را مجبور کند نوشتن را کامل کند»). */}
        {attemptDone || wordCompleted ? null : (
          <button
            type="button"
            onClick={() => setHintSignal((n) => n + 1)}
            className="flex h-8 items-center gap-1.5 rounded-full border border-ink/30 px-2.5 text-caption font-bold text-ink-soft transition-colors hover:bg-indigo-wash"
            data-vocab-write-hint
          >
            <HelpCircle aria-hidden className="size-3.5" />
            {fa.vocabReview.writingHint}
          </button>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------ the back's kanji ruby (§3) */

/** The word's display form with the learner's OWN furigana policy:
 *  - a kanji whose WORD reading the learner has not been taught shows its
 *    furigana by default (the ruby the learner needs to read it);
 *  - a taught reading renders clean — the furigana is HIDDEN by default and
 *    revealed by tapping the row (mission §۳: «با لمس یا کلیک نمایش داده
 *    شود»). One tap toggles; the state never rides the review. */
/** THE FRONT TERM — shown ONCE, with its real ruby furigana attached to the
 *  kanji (owner 2026-12-10: the old front rendered a plain term plus a second
 *  word-with-furigana strip underneath — the same duplicate the back had).
 *  An untaught reading is open by default; a fully-taught word hides the ruby
 *  and a tiny «نمایش خوانش» button reveals it. The term itself is NOT a
 *  button, so tapping the word still flips the card. */
function FrontTerm({
  card,
  term,
  marker,
  useKanji,
}: {
  card: VocabSrsReviewCard;
  term: string;
  marker: string;
  useKanji: boolean;
}) {
  const [revealed, setRevealed] = useState(false);
  const furiganaOpen = useKanji && !card.wordForm.kanjiReady;
  const tokens: FuriganaToken[] = useKanji
    ? card.wordForm.segments.map((s) =>
        s.kind === 'kanji' && (furiganaOpen || (revealed && s.reading))
          ? { t: 'ruby', base: s.text, rt: s.reading! }
          : { t: 'plain', v: s.text },
      )
    : [{ t: 'plain', v: term }];
  return (
    <div className="flex flex-col items-center gap-1">
      <div data-vocab-front={marker}>
        <FuriganaText
          tokens={tokens}
          className={`${jaTermSizeClass(term)} max-w-full font-black leading-tight break-words text-ink`}
        />
      </div>
      {useKanji && !furiganaOpen && !revealed ? (
        <button
          type="button"
          onClick={() => setRevealed(true)}
          data-no-flip
          className="text-micro font-bold text-ink-soft underline underline-offset-4"
        >
          {fa.vocabReview.readingShow}
        </button>
      ) : null}
    </div>
  );
}

/* ---------------------------------------------------------- the back's term */

/** THE ANSWER — shown ONCE, with its real ruby furigana attached to the kanji
 *  (Issue #265 / owner 2026-12-10: the old back rendered the word twice — a
 *  plain term plus a separate bordered furigana box). One large term carries
 *  the learner's OWN furigana policy: an untaught reading is open by default;
 *  a fully-taught word hides the ruby behind a subtle dotted underline and a
 *  tap reveals it. The tap never flips the card (data-no-flip). */
function BackTerm({ card, onPlayAudio }: { card: VocabSrsReviewCard; onPlayAudio: () => void }) {
  const [revealTaught, setRevealTaught] = useState(false);
  const segments = card.wordForm.segments;
  const furiganaOpen = !card.wordForm.kanjiReady;
  const tokens: FuriganaToken[] = segments.map((s) =>
    s.kind === 'kanji' && (furiganaOpen || (revealTaught && s.reading))
      ? { t: 'ruby', base: s.text, rt: s.reading! }
      : { t: 'plain', v: s.text },
  );
  return (
    <div className="flex w-full flex-col items-center gap-1" data-vocab-ruby>
      <div className="flex max-w-full items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setRevealTaught((v) => !v)}
          className="block max-w-full"
          aria-pressed={revealTaught}
          aria-label={fa.vocabReview.furiganaToggleAria}
          data-vocab-back="term"
          data-vocab-ruby-toggle
          data-no-flip
        >
          <FuriganaText
            tokens={tokens}
            className={`${jaTermSizeClass(card.displayTerm || card.term)} font-black leading-none break-words text-ink ${
              furiganaOpen ? '' : 'decoration-dotted underline underline-offset-4'
            }`}
          />
        </button>
        {card.audio ? (
          <button
            type="button"
            onClick={onPlayAudio}
            className="flex size-11 shrink-0 items-center justify-center rounded-full border-2 border-indigo bg-indigo-wash text-indigo-deep transition-colors hover:bg-indigo hover:text-paper"
            aria-label={fa.vocabReview.playWord(card.displayTerm || card.term)}
          >
            <Volume2 aria-hidden className="size-5" />
          </button>
        ) : null}
      </div>
      {!furiganaOpen && !revealTaught ? (
        <p className="text-micro text-ink-faint" dir="rtl">
          {fa.vocabReview.furiganaHiddenHint}
        </p>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------ the runner */

export function VocabReviewRunner({
  cards,
  loadFailed,
  initialRevealed = false,
  /** WRITING-UX §7 — the learner's kanji-display choice (vocab prefs): ON →
   *  the recognition/speaking fronts show the personalized display form
   *  (kanji ONLY where the learner really completed the station — the
   *  word-form law); OFF → those fronts show the word's safe kana form.
   *  Either way an untaught kanji can never appear, and the back always
   *  shows the full truth. */
  kanjiDisplayEnabled = true,
  primaryOrder,
  primaryTotal,
  preview = false,
  embedded = false,
  onAdvance,
}: {
  cards: VocabSrsReviewCard[];
  loadFailed: boolean;
  initialRevealed?: boolean;
  kanjiDisplayEnabled?: boolean;
  /** R4 (2026-12-10): the PRIMARY card ordinal of each deck entry (one per
   *  word) and the distinct-word total. The counter shows «کارت N از M» over
   *  PRIMARY items, never over facet turns. */
  primaryOrder?: number[];
  primaryTotal?: number;
  /** V10 §A — PREVIEW MODE: the exact review experience with every write
   *  inert (the library renders the REAL runner, not a look-alike). */
  preview?: boolean;
  /** ROOT-FIX §۶ (Review All): EMBEDDED MODE — exactly ONE card, only the
   *  card-face + grade buttons; after an applied rating or a skip the MIXED
   *  session decides the next card (onAdvance), never this runner. */
  embedded?: boolean;
  onAdvance?: (outcome: 'rated' | 'skipped') => void;
}) {
  const onAdvanceRef = useRef(onAdvance);
  onAdvanceRef.current = onAdvance;
  const embeddedRef = useRef(embedded);
  embeddedRef.current = embedded;
  // the deck IS the server session's order — NO client shuffle (V6 §7).
  const [deck] = useState(() => [...cards]);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [nextDue, setNextDue] = useState<string | null>(null);
  const [skipped, setSkipped] = useState(0);
  const [writingResults, setWritingResults] = useState<UnitResult[] | null>(null);
  const play = useWordAudio();

  const skipRef = useRef<(fromGesture?: boolean) => void>(() => undefined);
  const backRef = useRef<() => void>(() => undefined);
  /* the live writing results — the submit payload reads them through a ref so
   * the engine/rate closures never rebind on every stroke */
  const writingResultsRef = useRef<UnitResult[] | null>(null);

  /* THE SHARED ENGINE — identical motion to the kana runner (review-unify). */
  const engine = useCardEngine<VocabSrsReviewCard>({
    deck,
    initialRevealed,
    done,
    heartbeat: useCallback(
      (_card: VocabSrsReviewCard | undefined, isRevealed: boolean) => {
        if (preview) return; // preview: the face is never persisted
        void fetch('/api/review/vocab/reveal', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ revealed: isRevealed }),
          keepalive: true,
        }).catch(() => undefined);
      },
      [preview],
    ),
    gestureForward: () => skipRef.current?.(true), // RIGHT pull → skip (no rating)
    gestureBackward: () => backRef.current?.(), // LEFT pull → the previous card
  });
  const { card, revealed, flipLock, swap, index } = engine;

  writingResultsRef.current = writingResults;

  const recorder = useRecorder();
  const facetLabel = card ? VOCAB_SRS_FACET_LABELS_FA[card.facet] : '';

  /** Listening: autoplay the word once on card entry (its own file). */
  useEffect(() => {
    if (card?.facet === 'listening' && !revealed && swap === 'idle') void play(card.audio);
  }, [card, index, revealed, swap, play]);

  const rate = useCallback(
    async (rating: Rating) => {
      if (!card || submitting || flipLock || !revealed) return;
      setSubmitting(true);
      setError(null);
      try {
        /* PREVIEW MODE: the answer flows exactly like a review (interval line
         * + exit animation) but nothing is submitted — no POST, no FSRS
         * write, no history row. The deck just moves on. */
        if (preview) {
          if (index + 1 >= deck.length) {
            window.setTimeout(() => setDone(true), 700);
          } else {
            engine.advance(() => {
              engine.setRevealed(false);
              engine.setIndex((i) => i + 1);
            });
          }
          setSubmitting(false);
          return;
        }
        const id =
          typeof crypto.randomUUID === 'function'
            ? crypto.randomUUID()
            : `${Date.now()}-${Math.random().toString(16).slice(2)}-${Math.random().toString(16).slice(2)}`;
        const res = await fetch('/api/review/vocab', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            reviews: [
              {
                wordId: card.wordId,
                facet: card.facet,
                rating,
                clientReviewId: id,
                ...(card.facet === 'writing' && writingResults
                  ? {
                      writingAttempt: writingResults.map((r) => ({
                        character: r.character,
                        verdict: r.verdict,
                        strokesTotal: r.strokesTotal,
                        strokesFirstTry: r.strokesFirstTry,
                        totalMistakes: r.totalMistakes,
                        durationMs: r.durationMs,
                      })),
                    }
                  : {}),
              },
            ],
          }),
        });
        const json = (await res.json()) as {
          ok?: boolean;
          data?: { results?: { dueAfter?: string }[] };
        };
        if (!res.ok || !json.ok) {
          setError(fa.vocabReview.submitFailed);
          return;
        }
        setWritingResults(null);
        const due = json.data?.results?.[0]?.dueAfter;
        setNextDue(due ?? null);
        /* ROOT-FIX §۶: the mixed session's pointer is the one that moves. */
        if (embeddedRef.current) {
          onAdvanceRef.current?.('rated');
          return;
        }
        if (index + 1 >= deck.length) {
          window.setTimeout(() => setDone(true), 700); // let the due line land
        } else {
          engine.advance(() => {
            engine.setRevealed(false);
            engine.setIndex((i) => i + 1);
          });
        }
      } catch {
        setError(fa.vocabReview.submitFailed);
      } finally {
        setSubmitting(false);
      }
    },
    [card, deck.length, index, preview, submitting, flipLock, revealed, writingResults, engine],
  );

  const skip = useCallback(
    (fromGesture = false) => {
      if (submitting || flipLock) return;
      setSkipped((n) => n + 1);
      engine.showSkipNote(fa.vocabReview.skippedNote);
      if (card) {
        void (preview
          ? Promise.resolve() // preview: inert — nothing is recorded
          : fetch('/api/review/vocab/skip', {
              method: 'POST',
              headers: { 'content-type': 'application/json' },
              body: JSON.stringify({ wordId: card.wordId, facet: card.facet }),
              keepalive: true,
            }).catch(() => undefined));
      }
      if (embeddedRef.current) {
        onAdvanceRef.current?.('skipped');
        if (fromGesture) engine.resetDrag();
        return;
      }
      if (index + 1 >= deck.length) {
        window.setTimeout(() => setDone(true), 300);
      } else {
        engine.advance(() => {
          engine.setRevealed(false);
          engine.setIndex((i) => i + 1);
        });
      }
      if (fromGesture) engine.resetDrag();
    },
    [card, deck.length, index, preview, submitting, flipLock, engine],
  );

  const back = useCallback(() => {
    if (submitting || flipLock || index === 0) return;
    engine.resetDrag();
    void (preview
      ? Promise.resolve() // preview: inert
      : fetch('/api/review/vocab/back', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ wordId: card?.wordId, facet: card?.facet }),
          keepalive: true,
        }).catch(() => undefined));
    engine.retreat(() => {
      engine.setRevealed(false);
      engine.setIndex((i) => Math.max(i - 1, 0)); // the previous card lands on its front
      setSkipped((n) => Math.max(n - 1, 0));
    });
  }, [card, deck.length, index, preview, submitting, flipLock, engine]);

  skipRef.current = skip;
  backRef.current = back;

  /** Keyboard: Space/Enter reveals; 1-4 rate (the kana contract). */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (done) return;
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        engine.reveal();
        return;
      }
      if (!revealed || submitting || flipLock) return;
      const byKey: Record<string, Rating> = { '1': 'again', '2': 'hard', '3': 'good', '4': 'easy' };
      const rating = byKey[e.key];
      if (rating) {
        e.preventDefault();
        void rate(rating);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [done, revealed, submitting, flipLock, engine, rate]);

  if (loadFailed) return <LoadFailed />;

  if (deck.length === 0) return <EmptyQueue />;

  if (done) return <DoneScreen preview={preview} skipped={skipped} />;

  if (!card) return null;

  const writingUnits = card.writingUnits ?? [];
  /* R4 (2026-12-10): the counter is over PRIMARY review items — one per word.
   * The deck may hold several method slots of the same word; they all report
   * that word's ordinal. A preview keeps its own 1:1 deck count. */
  const counter = preview
    ? `پیش‌نمایش ${faNum(index + 1)} از ${faNum(deck.length)}`
    : `کارت ${faNum(primaryOrder?.[index] ?? index + 1)} از ${faNum(primaryTotal ?? deck.length)}`;

  /* The per-facet FRONT — asks ONLY this facet's question (the LEAK rule).
   * speaking is a production exercise: the word + meaning ARE the prompt.
   * ADDENDUM §3 (Issue #265): the STANDARD kanji form always renders when
   * the word has one — the learner's display choice may still switch to the
   * word's full KANA form (the reading), but never to a mixed hybrid. */
  const frontTerm =
    kanjiDisplayEnabled || card.kanaForm === '' ? card.displayTerm || card.term : card.kanaForm || card.term;

  const front = (
    <>
      {/* ROOT-FIX §5 (Issue #247) — the front asks ONLY its question: no facet
          label, no focus badge, no task paragraph — the card body owns the
          whole face. The back keeps the small identity strip. */}

      {card.facet === 'recognition' ? (
        <FrontTerm card={card} term={frontTerm} marker="term" useKanji={kanjiDisplayEnabled || card.kanaForm === ''} />
      ) : null}

      {card.facet === 'listening' ? (
        <div className="flex flex-col items-center gap-3" data-no-flip>
          <button
            type="button"
            onClick={() => void play(card.audio)}
            disabled={!card.audio}
            className="flex size-20 items-center justify-center rounded-full border-2 border-indigo bg-indigo-wash text-indigo-deep shadow-inner transition-all hover:scale-105 hover:bg-indigo hover:text-paper active:scale-95 disabled:opacity-40"
            aria-label={fa.kanaReview.playSound}
          >
            <Volume2 aria-hidden className="size-9" />
          </button>
          <p className="text-small text-ink-soft">{fa.vocabReview.listenPrompt}</p>
          {!card.audio ? <p className="text-caption text-ink-faint">{fa.vocabReview.audioMissing}</p> : null}
        </div>
      ) : null}

      {card.facet === 'active-recall' ? (
        <p className="max-w-sm text-h2 font-black leading-relaxed text-ink" data-vocab-front="meaning">
          {card.meaningFa}
        </p>
      ) : null}

      {card.facet === 'contextual' && card.contextualMode === 'situational' && card.situational ? (
        <div className="flex w-full flex-col items-center gap-2">
          <p className="max-w-sm rounded-xl border border-indigo/25 bg-indigo-wash/40 px-4 py-3 text-body leading-relaxed text-ink">
            {card.situational.situationFa}
          </p>
        </div>
      ) : null}
      {card.facet === 'contextual' && card.contextualMode !== 'situational' && card.cloze ? (
        <div className="flex w-full flex-col items-center gap-2">
          <JaBlock className="max-w-sm text-lead font-bold leading-loose" data-vocab-front="cloze">
            {card.cloze.blanked}
          </JaBlock>
          {/* ROOT-FIX §4 (Issue #247) — the sentence's COMPLETE, natural Persian
               translation rides the front. No masking: the learner must
               understand the full situation to produce the missing word — the
               old blank-the-meaning span made the meaning itself incomplete. */}
          <p
            className="max-w-sm rounded-lg border border-ink-faint/20 bg-paper px-3 py-2 text-small leading-relaxed text-ink-soft"
            data-vocab-front="cloze-translation"
            dir="rtl"
          >
            {card.cloze.translationFa}
          </p>
        </div>
      ) : null}
      {card.facet === 'contextual' && !card.cloze && !card.situational ? (
        <p className="text-small text-ink-soft">{fa.vocabReview.unknownWordNote}</p>
      ) : null}

      {card.facet === 'writing' && writingUnits.length > 0 ? (
        <div className="flex min-h-0 w-full flex-1 flex-col items-center justify-center gap-2">
          <VocabWritingPad
            units={writingUnits}
            meaningFa={card.meaningFa}
            /* §2B — the reading rides above the canvas ONLY when the legal
             * target actually contains a kanji (the prompt for WHICH kanji);
             * a kana target gets NO reading — it would spell the answer. */
            /* ADDENDUM §4 (Issue #265): the full kana reading rides above the
             * canvas ONLY when the writing target is the KANJI form (the
             * learner knows the kana — the reading names WHICH kanji to
             * produce); a KANA target shows no reading — it IS the answer. */
            reading={writingUnits.some((u) => u.kind === 'kanji') ? card.readingKana || card.kanaForm : null}
            /* §2B — a reading the learner was already taught defaults hidden
             * (tap reveals); the untaught one shows as the needed prompt. */
            readingHiddenDefault={card.wordForm.kanjiReady}
            onPlayAudio={() => void play(card.audio)}
            audioAvailable={!!card.audio}
            onDone={(results) => setWritingResults(results)}
          />
        </div>
      ) : null}
      {card.facet === 'writing' && writingUnits.length === 0 ? (
        <p className="text-small text-ink-soft">{fa.vocabReview.writingDataMissing}</p>
      ) : null}

      {card.facet === 'speaking' ? (
        <div className="flex flex-col items-center gap-3" data-no-flip>
          <FrontTerm
            card={card}
            term={frontTerm}
            marker="speaking-term"
            useKanji={kanjiDisplayEnabled || card.kanaForm === ''}
          />
          <p className="text-body font-bold text-ink">{card.meaningFa}</p>
          {/* ROOT-FIX §3 (Issue #247) — every action button on this card is
              ONE uniform size: same height, same min-width, same padding,
              same font, same touch area. The old row mixed h-11 with uneven
              widths (the «main button looks smaller» report). */}
          <div className="flex flex-wrap items-center justify-center gap-2" data-vocab-speaking-actions>
            {recorder.state === 'recording' ? (
              <button
                type="button"
                onClick={recorder.stop}
                className="flex h-12 w-30 items-center justify-center gap-2 rounded-lg bg-error px-4 text-body font-bold text-paper transition-colors hover:bg-error/90"
                data-vocab-speaking="record-stop"
              >
                <MicOff aria-hidden className="size-4" />
                {fa.kanaReview.recordStop}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => void recorder.start()}
                className="flex h-12 w-30 items-center justify-center gap-2 rounded-lg border border-ink bg-paper px-4 text-body font-bold text-ink transition-colors hover:bg-indigo-wash"
                data-vocab-speaking="record-start"
              >
                <Mic aria-hidden className="size-4" />
                {fa.kanaReview.recordStart}
              </button>
            )}
            {card.audio ? (
              <button
                type="button"
                onClick={() => void play(card.audio)}
                className="flex h-12 w-30 items-center justify-center gap-2 rounded-lg border border-ink bg-paper px-4 text-body font-bold text-ink transition-colors hover:bg-indigo-wash"
                data-vocab-speaking="play-word"
              >
                <Volume2 aria-hidden className="size-4" />
                {fa.kanaReview.playSound}
              </button>
            ) : null}
            {recorder.url ? (
              <button
                type="button"
                onClick={() => {
                  const a = new Audio(recorder.url ?? '');
                  void a.play();
                }}
                className="flex h-12 w-30 items-center justify-center gap-2 rounded-lg border border-ink bg-paper px-4 text-body font-bold text-ink transition-colors hover:bg-indigo-wash"
                data-vocab-speaking="play-recording"
              >
                <Play aria-hidden className="size-4" />
                {fa.kanaReview.playRecording}
              </button>
            ) : null}
          </div>
          {recorder.state === 'unsupported' ? (
            <p className="text-caption text-ink-faint">{fa.kanaReview.recordUnsupported}</p>
          ) : (
            <p className="text-caption text-ink-faint">{fa.kanaReview.selfRateHint}</p>
          )}
        </div>
      ) : null}

      {/* the reveal stays an explicit affordance (the flip is also tap/gesture) */}
      <button
        type="button"
        onClick={engine.reveal}
        className="mt-1 flex h-12 w-fit items-center gap-2 rounded-lg bg-indigo px-6 text-body font-bold text-paper shadow-sm transition-colors hover:bg-indigo-deep active:scale-[0.98]"
        data-reveal-button
      >
        {fa.vocabReview.revealHint}
        <ArrowLeft aria-hidden className="size-4" />
      </button>
    </>
  );

  /* The BACK — the kana dossier's structure (§3): identity strip → answer
   * row → furigana/kanji info → examples → note. Answer FIRST, biggest.
   * WRITING-UX §5: the agreed sections all render — reading + romaji +
   * the Persian pronunciation aid, the per-learner kanji ruby (tap-to-show
   * furigana for taught readings), the taught examples with translation,
   * the practical note. Data that does not exist (alternative meanings,
   * collocations) stays honestly absent — never fabricated. */
  const backContent = (
    <>
      {/* identity strip — survives the flip */}
      <div className="flex items-center gap-2">
        <span className="text-caption font-bold text-indigo-deep">{facetLabel}</span>
      </div>

      {/* 1 — THE ANSWER: ONE large term with its real ruby furigana (no
          duplicate plain term + no separate furigana box — owner 2026-12-10),
          then romaji + the Persian pronunciation aid + the meaning. */}
      <div className="flex w-full flex-col items-center gap-1">
        <BackTerm card={card} onPlayAudio={() => void play(card.audio)} />
        <p className="text-small text-ink-soft" dir="ltr">
          {card.romaji}
        </p>
        {card.readingKana ? (
          <p className="text-small text-ink-soft" dir="rtl" data-vocab-back="pronunciation">
            <span className="font-bold text-indigo-deep">{fa.vocabReview.pronunciationSection}: </span>
            {kanaPersianPronunciation(card.readingKana)}
          </p>
        ) : null}
        <p className="text-lead font-bold text-indigo-deep" dir="rtl">
          {card.meaningFa}
        </p>
      </div>

      {/* 2 — the contextual answer: the full taught line + its translation */}
      {card.cloze ? (
        <div className="rounded-lg border border-ink-faint/20 bg-paper p-2">
          <p className="text-caption font-bold text-indigo-deep">{fa.vocabReview.examplesSection}</p>
          <JaBlock className="text-small font-bold leading-loose text-ink">{card.cloze.sentenceJa}</JaBlock>
          <p className="text-caption text-ink-soft" dir="rtl">
            {card.cloze.translationFa}
          </p>
        </div>
      ) : null}
      {card.situational ? (
        <div className="rounded-lg border border-ink-faint/20 bg-paper p-2">
          <p className="text-caption font-bold text-indigo-deep">{fa.vocabReview.situationalAnswer}</p>
          <JaBlock className="text-small font-bold leading-loose text-ink">{card.situational.answerJa}</JaBlock>
          <p className="text-caption text-ink-soft" dir="rtl">
            {card.situational.situationFa}
          </p>
        </div>
      ) : null}

      {/* 4 — the taught examples (§3 dossier rows, compact) */}
      {card.examples.length > 0 && !card.cloze ? (
        <div className="rounded-lg border border-ink-faint/20 bg-paper p-2">
          <p className="text-caption font-bold text-indigo-deep">{fa.vocabReview.examplesSection}</p>
          {card.examples.map((ex, i) => (
            <div key={`${ex.ja}-${i}`} className="flex flex-col gap-0.5 py-0.5">
              <JaBlock className="text-small font-bold text-ink">{ex.ja}</JaBlock>
              <p className="text-caption text-ink-soft" dir="rtl">
                {ex.fa}
              </p>
            </div>
          ))}
        </div>
      ) : null}

      {/* 5 — the practical note (compact, low-priority) */}
      {card.noteFa ? (
        <div className="rounded-lg border border-ink-faint/20 bg-paper p-2">
          <p className="text-caption font-bold text-indigo-deep">{fa.vocabReview.noteSection}</p>
          <p className="text-small leading-relaxed text-ink-soft" dir="rtl">
            {card.noteFa}
          </p>
        </div>
      ) : null}
    </>
  );

  return (
    /* CARD-GEOMETRY (Issue #264): the section is a FULL-HEIGHT flex column —
       the card stage grows into the real free space between the page header
       and the rating row (flex-1 + min-h-0), so the vertical card fills what
       is left; the rating row stays pinned under the card in one line. */
    <section className="grid min-h-0 grid-rows-[auto_1fr_auto] gap-2" data-vocab-runner>
      <SkipNote note={engine.note} notePhase={engine.notePhase} />

      <SessionHeader counter={counter} preview={preview} hidden={embedded} />

      {/* ============ THE FLASHCARD (§1) — the SHARED card shell ============ */}
      <div className="flex min-h-0 items-center justify-center">
        <ReviewCardShell engine={engine} surface="vocab" front={front} back={backContent} />
      </div>

      {/* ============ THE FOUR BUTTONS (§4) — the SHARED rating system ============ */}
      <RatingButtons
        intervals={card.previewIntervalsMs}
        revealed={revealed}
        submitting={submitting}
        flipLock={flipLock}
        onRate={(r) => void rate(r)}
        nextDue={nextDue}
      />

      {error ? (
        <p role="alert" className="text-center text-small text-error">
          {error}
        </p>
      ) : null}
    </section>
  );
}
