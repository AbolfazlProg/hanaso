'use client';
/**
 * KanaReviewRunner — KANA-SRS v6 (KANA-REVIEW-V6, owner mission 2026-12-06).
 *
 * A REAL flashcard experience. The design contract, verbatim from the owner:
 *
 * §1 THE CARD IS A FLASHCARD — one distinct, focused card centered on the
 *    page, bounded size, real card depth (shadow-raised + hairline frame),
 *    clear hierarchy: focus title → primary content → supplementary info.
 *    The FRONT asks ONLY the current dimension's question. The BACK is a
 *    tidy, condensed answer sheet — never a long cluttered page.
 *
 * §2 TWO SEPARATE ANIMATIONS — reveal flips the SAME card in place
 *    (rotateY 3D); front and back are never shown side by side. Moving to
 *    the next card slides the current card OUT to the page's RIGHT edge
 *    WITHOUT rotating, and the next card enters from the LEFT as an
 *    independent move. The card does NOT spin before leaving — V5's
 *    flip-back-then-swap is gone: the out-slide IS the exit.
 *
 * §3 THE BACK'S LAYOUT — related info grouped (reading/romaji/pronunciation/
 *    audio · stroke order · examples), primaries first, supplements compact,
 *    duplicates removed (the stroke count appears ONCE, on the stroke sheet
 *    caption), untaught info hidden, nothing clipped.
 *
 * §4 THE FOUR BUTTONS — Again/Hard/Good/Easy with the REAL FSRS interval
 *    under each. The long descriptions are GONE; each button carries a small
 *    gray `!` icon whose tooltip (hover on desktop, tap on mobile) holds the
 *    short hint. Hard vs Good is spelled out in those hints.
 *
 * §5 RESPONSIVE — desktop centers the card in the viewport; mobile stacks
 *    card + buttons without overlap; animations stay transform-only.
 *
 * §7 STATE SURVIVES REFRESH — the server pins the session (queue + pointer +
 *    revealed). `initialRevealed` lands the card on the same face; the reveal
 *    heartbeat persists the face; only an explicit rating advances (the POST
 *    route advances the session only on `applied` — a duplicate moves it
 *    nowhere).
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  Ear,
  Eraser,
  Eye,
  Mic,
  MicOff,
  PenLine,
  Play,
  SkipForward,
  Volume2,
} from 'lucide-react';

import { fa } from '@/messages/fa';
import { JaBlock } from '@/components/patterns/ja-block';
import { getCachedAudio, reportPlaybackError } from '@/modules/audio/client-cache';
import type { KanaSrsReviewCard, KanaStrokeSheet } from '@/modules/kana-srs/resolve';
import type { KanaSrsDimension } from '@/modules/kana-srs/scheduler';

type Rating = 'again' | 'hard' | 'good' | 'easy';

const faNum = (n: number) => new Intl.NumberFormat('fa-IR').format(n);

const DIMENSION_LABEL: Record<KanaSrsDimension, string> = {
  recognition: 'تشخیص — از شکل به صدا',
  listening: 'شنیداری — از صدا به شکل',
  writing: 'نوشتن — ترتیب ضربه‌ها',
  speaking: 'گفتاری — تلفظ و خودارزیابی',
};

const DIMENSION_ICON: Record<KanaSrsDimension, typeof Eye> = {
  recognition: Eye,
  listening: Ear,
  writing: PenLine,
  speaking: Mic,
};

/** FSRS interval (ms → human fa). Learning steps are MINUTES (1m/10m) —
 * V9 (mission §1: real minute scheduling under the buttons): a 1m step
 * reads «۱ دقیقه» — «کمتر از ۱ دقیقه» only under ~50s (fuzz tail). */
function intervalLabelFa(ms: number): string {
  if (ms < 50_000) return 'کمتر از ۱ دقیقه';
  const minutes = Math.round(ms / 60_000);
  if (minutes < 60) return `${faNum(minutes)} دقیقه بعد`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${faNum(hours)} ساعت بعد`;
  const days = Math.round(hours / 24);
  if (days < 31) return days === 1 ? 'فردا' : `${faNum(days)} روز دیگر`;
  const months = Math.round(days / 30);
  return months === 1 ? 'یک ماه بعد' : `${faNum(months)} ماه بعد`;
}

/** next-due display after submit: compact fa human interval. */
function dueLabel(iso: string): string {
  const ms = new Date(iso).getTime() - Date.now();
  if (ms <= 60_000) return 'همین امروز';
  return intervalLabelFa(ms);
}

/** Flip duration (ms) — the lock window matches the animation. */
const FLIP_MS = 480;
/** Card-exit duration (ms): out to the right, then the next enters from the left.
 * V10 (owner feedback): 420ms felt slow — the gap between the old card
 * leaving and the new one arriving dragged. 240ms out + 200ms in keeps the
 * motion legible but brisk (the flip stays 480 — different gesture). */
const SWAP_MS = 240;
const SWAP_IN_MS = 200;

/* ------------------------------------------------------- speech recording */

/** Minimal MediaRecorder wrapper — optional, never required (honest degrade). */
function useRecorder() {
  const [state, setState] = useState<'idle' | 'recording' | 'recorded' | 'unsupported'>('idle');
  const [url, setUrl] = useState<string | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const start = useCallback(async () => {
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      setState('unsupported');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const rec = new MediaRecorder(stream);
      chunksRef.current = [];
      rec.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      rec.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: rec.mimeType || 'audio/webm' });
        setUrl(URL.createObjectURL(blob));
        setState('recorded');
        stream.getTracks().forEach((t) => t.stop()); // release the mic
      };
      rec.start();
      recorderRef.current = rec;
      setState('recording');
    } catch {
      setState('unsupported');
    }
  }, []);

  const stop = useCallback(() => {
    recorderRef.current?.stop();
  }, []);

  const reset = useCallback(() => {
    setUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });
    setState('idle');
  }, []);

  return { state, url, start, stop, reset };
}

/* ------------------------------------------- the stroke-order sheet image */

/** A STILL stroke-order image (owner §3): the glyph drawn from the SAME
 *  KanjiVG paths the writing engine judges on, each stroke's number printed
 *  ON the glyph at the stroke's start point (medians) — the order is readable
 *  on the image itself. No animation, ever. §3 de-duplication: the stroke
 *  COUNT rides the sheet's caption, not a separate dossier row. */
function KanaStrokeSheet({ sheet }: { sheet: KanaStrokeSheet }) {
  const badge = 150; // badge circle diameter, in the 1024² glyph space
  return (
    <div className="flex flex-col items-center gap-1.5" data-stroke-sheet>
      <svg
        viewBox="0 0 1024 1024"
        className="size-28 shrink-0 rounded-md border border-ink-faint/25 bg-paper sm:size-32"
        role="img"
        aria-label={fa.kanaReview.strokeSheetLabel(sheet.paths.length)}
      >
        {sheet.paths.map((d, i) => (
          <path
            key={`p${i}`}
            d={d}
            fill="none"
            stroke="#312e81"
            strokeWidth={64}
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={0.9}
          />
        ))}
        {sheet.starts.map(([x, y], i) => (
          <g key={`n${i}`}>
            <circle cx={x} cy={y} r={badge / 2} fill="#4338ca" stroke="#ffffff" strokeWidth={16} />
            <text
              x={x}
              y={y}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize={110}
              fontWeight="bold"
              fill="#ffffff"
            >
              {faNum(i + 1)}
            </text>
          </g>
        ))}
      </svg>
      <p className="text-caption text-ink-soft">{fa.kanaReview.strokesSection(sheet.paths.length)}</p>
    </div>
  );
}

/* --------------------------------------------- the button tooltip (§4) */

/** The gray `!` affordance: hover on desktop (group-hover pairs with explicit
 *  state) and tap on mobile (click toggles) reveal the SHORT hint — the long
 *  descriptions never occupy layout space. */
function HintDot({ text }: { text: string }) {
  const [open, setOpen] = useState(false);
  return (
    <span className="relative inline-flex">
      <button
        type="button"
        aria-label={fa.kanaReview.hintA11y}
        onClick={(e) => {
          e.stopPropagation(); // never triggers the parent rating button
          setOpen((v) => !v);
        }}
        onBlur={() => setOpen(false)}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        className="flex size-5 items-center justify-center rounded-full border border-ink-faint/50 bg-paper text-[11px] font-bold leading-none text-ink-soft transition-colors hover:border-ink-soft hover:text-ink"
        data-hint-dot
      >
        !
      </button>
      {open ? (
        <span
          role="tooltip"
          className="absolute bottom-full right-1/2 z-20 mb-1.5 w-44 translate-x-1/2 rounded-md border border-ink-faint/30 bg-ink px-2.5 py-1.5 text-center text-caption leading-snug text-paper shadow-md"
          data-hint-pop
        >
          {text}
        </span>
      ) : null}
    </span>
  );
}

/* ------------------------------------------------------------ the runner */

export function KanaReviewRunner({
  cards,
  dueCount,
  loadFailed,
  initialRevealed = false,
  preview = false,
  embedded = false,
  onAdvance,
}: {
  cards: KanaSrsReviewCard[];
  dueCount: number;
  loadFailed: boolean;
  /** V6 §7 — the server-pinned reveal flag: refresh lands on the same face. */
  initialRevealed?: boolean;
  /** V10 §A (owner: «دقیقا شبیه حالتی که داری مرور میکنی، با این تفاوت که
   *  دیگه مرور حساب نمیشه») — PREVIEW MODE: the exact review experience
   *  (real card, real flip, real sounds) with every write inert: no rating
   *  POST, no skip/back POST, no reveal heartbeat. The session, FSRS state
   *  and history never move. */
  preview?: boolean;
  /** ROOT-FIX §۶ (Review All): EMBEDDED MODE — the runner owns exactly ONE
   *  card (deck=[card]) and only its card-face + grade buttons; the counter,
   *  header chip and done/empty screens belong to the unified runner. After
   *  an applied rating or a skip it hands control back via onAdvance — the
   *  MIXED session's pointer is the one that moves. */
  embedded?: boolean;
  onAdvance?: (outcome: 'rated' | 'skipped') => void;
}) {
  const onAdvanceRef = useRef(onAdvance);
  onAdvanceRef.current = onAdvance;
  const embeddedRef = useRef(embedded);
  embeddedRef.current = embedded;
  // V6 §7 (live fix): the deck IS the server session's order — NO client
  // shuffle. The runner's card order and the pinned session's pointer must
  // stay 1:1, or the reveal heartbeat / advance guard would target the
  // wrong card (found live: session active hira-a/listening while the page
  // showed a shuffled first card — the heartbeat was rejected silently).
  const [deck] = useState(() => [...cards]);
  /* V10: the preview flag as a ref — callbacks read the live value without
   * rebinding (heartbeat/rate guards stay stable across renders). */
  const previewRef = useRef(preview);
  previewRef.current = preview;
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(initialRevealed);
  const [flipLock, setFlipLock] = useState(false); // clicks swallowed mid-flip
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [skipped, setSkipped] = useState(0);
  const [done, setDone] = useState(false);
  const [nextDue, setNextDue] = useState<string | null>(null);
  /** V8 (report #3): refresh the server props when the session ends so the
   *  nav's review badge shows the TRUE remaining count (the skipped cards
   *  stay in today's list — «کنار بخش مرور عدد 9 رو نوشته ... این باگه»). */
  const router = useRouter();
  /** Card transition: 'idle' | 'out' (leaving right) | 'in' (entering left)
   *  | 'back-out' (leaving LEFT — V8 rewind) | 'back-in' (re-entering right). */
  const [swap, setSwap] = useState<'idle' | 'out' | 'in' | 'back-out' | 'back-in'>('idle');
  /** V8→V10: the unanswered-skip note — now a framed TOP toast that fades
   *  out gently instead of a bare paragraph lost under the buttons. The
   *  states: null → 'shown' (instant) → 'fading' (opacity CSS transition)
   *  → null. */
  const [note, setNote] = useState<string | null>(null);
  const [notePhase, setNotePhase] = useState<'shown' | 'fading'>('shown');
  /** V7 §2-b — the hand: a live horizontal drag on the card body. dragPx is
   *  the finger/mouse offset from the grab point; dragging disables the CSS
   *  transition so the card tracks the pointer 1:1 (a real held card). */
  const [dragPx, setDragPx] = useState<number | null>(null);
  const drag = useRef<{ startX: number; moved: boolean; id: number } | null>(null);
  /** The card body element (V7 §2-b) — gesture target + width source. */
  const cardBodyRef = useRef<HTMLElement | null>(null);
  /** V8: clear the live drag state — hoisted ABOVE the skip/back handlers
   *  that call it (a pointer gesture resolves into a card exit). */
  const resetDrag = useCallback(() => {
    drag.current = null;
    setDragPx(null);
  }, []);

  const card = deck[index];
  const remaining = Math.max(deck.length - index, 0);
  const recorder = useRecorder();
  const DimensionIcon = card ? DIMENSION_ICON[card.dimension] : Eye;

  const play = useCallback((audio: { opus: string; m4a: string } | null) => {
    if (!audio) return;
    const el = getCachedAudio(audio.opus);
    if (!el) return;
    try {
      el.playbackRate = 1;
      el.preservesPitch = true;
      el.currentTime = 0;
      const p = el.play();
      if (p && typeof p.then === 'function') p.catch(() => reportPlaybackError(el.src));
    } catch {
      reportPlaybackError(audio.opus);
    }
  }, []);

  /** The reveal heartbeat (V6 §7): persist the face so a refresh resumes it.
   *  Fire-and-forget — a lost heartbeat degrades to a front landing. */
  const heartbeat = useCallback((nextCard: KanaSrsReviewCard | undefined, isRevealed: boolean) => {
    if (!nextCard) return;
    if (previewRef.current) return; // V10 preview: the face is never persisted
    void fetch('/api/review/kana/reveal', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        kanaId: nextCard.kanaId,
        dimension: nextCard.dimension,
        revealed: isRevealed,
      }),
      keepalive: true,
    }).catch(() => undefined);
  }, []);

  /** Listening: autoplay the mora once on card entry (its own independent file). */
  useEffect(() => {
    if (card?.dimension === 'listening' && !revealed && swap === 'idle') play(card.audio);
  }, [card, index, revealed, swap, play]);

  /** AUTO-PLAY ON FLIP: the mora sounds the moment the card turns to its
   *  back — the reveal is also the pronunciation moment. */
  useEffect(() => {
    if (revealed && card?.audio && swap === 'idle') play(card.audio);
  }, [revealed, card, swap, play]);

  /** V8: the session ended → the server recomputes the badge (the skipped
   *  cards remain due). Re-fetches the page props exactly once, on done. */
  useEffect(() => {
    if (done) router.refresh();
  }, [done, router]);

  /** Reset per-card transient state on advance — V8: the drag state too.
   *  A stuck dragPx (pointerup lost) would freeze the card un-transitioned;
   *  this sweep is the belt to the capture braces. */
  useEffect(() => {
    recorder.reset();
    setNextDue(null);
    drag.current = null;
    setDragPx(null);
  }, [index, recorder.reset]);

  /** THE CARD EXIT (§2): the current card slides OUT to the right edge
   *  WITHOUT rotating; then the next card enters from the left. The exit is
   *  pure translateX — the flip never fires here (V5's spin-then-leave is
   *  exactly what the owner rejected: «کارت هنگام رفتن به آیتم بعدی نباید
   *  ابتدا دور خودش بچرخد»). */
  const advance = useCallback((next: () => void) => {
    setFlipLock(true);
    setSwap('out');
    window.setTimeout(() => {
      next();
      setSwap('in');
      window.setTimeout(() => {
        setSwap('idle');
        setFlipLock(false);
      }, SWAP_IN_MS);
    }, SWAP_MS);
  }, []);

  /** V8: the LEFT pull — the current card slides out to the LEFT edge and
   *  the previous card re-enters from the right (the mirror of advance). */
  const retreat = useCallback((next: () => void) => {
    setFlipLock(true);
    setSwap('back-out');
    window.setTimeout(() => {
      next();
      setSwap('back-in');
      window.setTimeout(() => {
        setSwap('idle');
        setFlipLock(false);
      }, SWAP_IN_MS);
    }, SWAP_MS);
  }, []);

  /** THE FLIP (§2): the SAME card turns over in place — BOTH ways (V8 owner
   *  report #3: «وقتی روی حالت پاسخ هستش دیگه نمیره رو سوال» — the flip was
   *  one-way). Front tap → answer; answer tap → back to the question. The
   *  lock releases when the turn finishes; taps during the turn swallow. */
  const reveal = useCallback(() => {
    if (flipLock) return;
    setFlipLock(true);
    setRevealed((r) => {
      const next = !r;
      heartbeat(card, next);
      return next;
    });
    window.setTimeout(() => setFlipLock(false), FLIP_MS);
  }, [flipLock, card, heartbeat]);

  const rate = useCallback(
    async (rating: Rating) => {
      if (!card || submitting || flipLock || !revealed) return;
      setSubmitting(true);
      setError(null);
      try {
        /* V10 §A — PREVIEW MODE: the answer flows exactly like a review
         * (interval line + exit animation) but nothing is submitted: no
         * POST, no FSRS write, no history row. The deck just moves on. */
        if (preview) {
          if (index + 1 >= deck.length) {
            window.setTimeout(() => setDone(true), 700);
          } else {
            advance(() => setIndex((i) => i + 1));
          }
          setSubmitting(false);
          return;
        }
        const id =
          typeof crypto.randomUUID === 'function'
            ? crypto.randomUUID()
            : `${Date.now()}-${Math.random().toString(16).slice(2)}-${Math.random().toString(16).slice(2)}`;
        const res = await fetch('/api/review/kana', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            reviews: [
              {
                kanaId: card.kanaId,
                dimension: card.dimension,
                rating,
                clientReviewId: id,
                recorded: card.dimension === 'speaking' && recorder.state === 'recorded',
              },
            ],
          }),
        });
        const json = (await res.json()) as {
          ok?: boolean;
          data?: { applied?: number; results?: { dueAfter?: string }[] };
        };
        if (!res.ok || !json.ok) {
          setError(fa.kanaReview.submitFailed);
          return;
        }
        const due = json.data?.results?.[0]?.dueAfter;
        setNextDue(due ?? null);
        /* ROOT-FIX §۶: in the Review-All embedded mode the card advance is the
         * MIXED session's business — hand control back, never move locally. */
        if (embeddedRef.current) {
          onAdvanceRef.current?.('rated');
          return;
        }
        if (index + 1 >= deck.length) {
          window.setTimeout(() => setDone(true), 700); // let the due line land
        } else {
          // §2 — the card EXITS un-rotated to the right; the next enters left.
          // (The card may currently be face-up on its back — that's fine: the
          // slide-out is the exit; the next card starts on its FRONT.)
          advance(() => {
            setRevealed(false);
            setIndex((i) => i + 1);
          });
        }
      } catch {
        setError(fa.kanaReview.submitFailed);
      } finally {
        setSubmitting(false);
      }
    },
    [card, deck.length, index, preview, submitting, flipLock, revealed, recorder.state, advance],
  );

  /** Skip — NO rating, NO mastery change (still a card exit). The SERVER
   *  session advances in lockstep (V7: the #231 bug class reborn — a purely
   *  client-side skip diverges the deck from the pinned pointer, so the next
   *  reveal heartbeat names a card the guard rejects). Fire-and-forget: the
   *  exit animation is the answer; a lost request just leaves the card due.
   *  V8 (report #3): an UNSWERED skip also raises the professional note —
   *  the learner must know the card stays in today's list. */
  const skip = useCallback(
    (fromGesture = false) => {
      if (submitting || flipLock) return;
      setSkipped((n) => n + 1);
      setNotePhase('shown');
      setNote(fa.kanaReview.skippedNote);
      // V10: hold ~1.9s, then fade over ~0.7s, then unmount.
      window.setTimeout(() => setNotePhase('fading'), 1900);
      window.setTimeout(() => setNote(null), 2650);
      if (card) {
        void (preview
          ? Promise.resolve() // V10 preview: inert — nothing is recorded
          : fetch('/api/review/kana/skip', {
              method: 'POST',
              headers: { 'content-type': 'application/json' },
              body: JSON.stringify({ kanaId: card.kanaId, dimension: card.dimension }),
              keepalive: true,
            }).catch(() => undefined));
      }
      /* ROOT-FIX §۶: the mixed session decides the next card — hand back. */
      if (embeddedRef.current) {
        onAdvanceRef.current?.('skipped');
        if (fromGesture) resetDrag();
        return;
      }
      if (index + 1 >= deck.length) setDone(true);
      else advance(() => setIndex((i) => i + 1));
      if (fromGesture) resetDrag();
    },
    [card, deck.length, index, submitting, flipLock, advance, resetDrag],
  );

  /** V8 (owner report #3): the LEFT pull — «اگر به سمت چپ بگیری بکشی کارت رو،
   *  کارت قبلی برگرده». Rewinds the deck AND the server pointer (0 stays 0);
   *  the previous card lands on its FRONT (its answer was already seen). */
  const back = useCallback(() => {
    if (submitting || flipLock || index === 0) return;
    resetDrag();
    void (preview
      ? Promise.resolve() // V10 preview: inert
      : fetch('/api/review/kana/back', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ kanaId: card?.kanaId, dimension: card?.dimension }),
          keepalive: true,
        }).catch(() => undefined));
    retreat(() => {
      setRevealed(false);
      setIndex((i) => Math.max(i - 1, 0)); // the previous card lands on its front
      setSkipped((n) => Math.max(n - 1, 0)); // the returned card is no longer counted
    });
  }, [card, index, submitting, flipLock, retreat, resetDrag]);

  /* ————— V8: THE HAND (directional) —————
   * Tap on the card body = flip BOTH ways (question ⇄ answer — V8 owner
   * report #3). A drag tracks the pointer 1:1. Released past the threshold:
   *   pulled LEFT  → the previous card returns (a rewind — V8 report #3:
   *                  «به چپ بگیری کارت قبلی برگرده»)
   *   pulled RIGHT → skip to the next question (NO rating — V7 semantics)
   * Interactive children (audio play, writing pad, recorder, reveal button)
   * stop the gesture: tapping them NEVER flips the whole card.
   *
   * THE STUCK-CARD FIX (owner: «یکی دو بار بکشی باگ میخوره و گیر میکنه»):
   * the pointer is CAPTURED on press, so pointerup/outside still resolves
   * the gesture; and every exit path (tap, throw, spring-back, cancel) ends
   * with resetDrag() — dragPx can never survive into the next card. */
  const isInteractive = (el: HTMLElement | null): boolean => {
    for (let node: HTMLElement | null = el; node; node = node.parentElement) {
      if (node === cardBodyRef.current) return false; // reached the card body
      const tag = node.tagName;
      if (tag === 'BUTTON' || tag === 'A' || tag === 'CANVAS' || tag === 'INPUT' || tag === 'TEXTAREA') return true;
      if (node.closest && node.closest('[data-no-flip]')) return true;
    }
    return false;
  };

  const onCardPointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if (done || flipLock || submitting || swap !== 'idle') return;
    if (isInteractive(e.target as HTMLElement)) return;
    try {
      e.currentTarget.setPointerCapture(e.pointerId); // release outside the card still fires
    } catch {
      /* older browsers — the window listener below is the safety net */
    }
    drag.current = { startX: e.clientX, moved: false, id: e.pointerId };
  };

  const onCardPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.startX;
    if (!d.moved && Math.abs(dx) < 8) return; // sub-threshold = (still) a click
    if (!d.moved) d.moved = true;
    setDragPx(dx); // the card follows the pointer while it is held
  };

  const onCardPointerEnd = (e: React.PointerEvent<HTMLElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    const dx = e.clientX - d.startX;
    if (!d.moved) {
      resetDrag(); // a tap clears any sub-8px residue, then flips (BOTH ways)
      reveal();
      return;
    }
    const cardW = cardBodyRef.current?.offsetWidth ?? 300;
    const thrown = Math.abs(dx) > Math.max(90, cardW * 0.35); // distance threshold
    resetDrag(); // spring-back / exit transition takes over
    if (!thrown) return; // under threshold — the card eases home
    if (dx > 0)
      skip(true); // RIGHT pull → next question
    else back(); // LEFT pull → the previous card returns
  };

  /** A click that bubbled from a non-interactive part AFTER a completed drag
   *  must not also flip — suppressed via the moved flag path above. */
  const onCardClick = (e: React.MouseEvent<HTMLElement>) => {
    if (isInteractive(e.target as HTMLElement)) return;
    e.preventDefault();
  };

  /** Keyboard: Space/Enter reveals; 1-4 rate. */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (done) return;
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        if (!revealed) reveal();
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
  }, [done, revealed, submitting, flipLock, reveal, rate]);

  if (loadFailed) {
    return (
      <div role="alert" className="rounded-xl border border-error bg-card p-5 text-body text-ink">
        {fa.kanaReview.loadFailed}
      </div>
    );
  }

  if (deck.length === 0) {
    return (
      <p className="rounded-xl border border-success/50 bg-card px-4 py-3 text-small text-ink-soft">
        {fa.home.reviewEmpty}
      </p>
    );
  }

  if (done) {
    return (
      <div
        role="status"
        className="flex flex-col gap-4 rounded-2xl border-2 border-success bg-card p-8 text-center shadow-card"
      >
        <p className="text-h3 font-black text-success">
          {preview ? fa.kanaReview.previewDoneTitle : fa.kanaReview.doneTitle}
        </p>
        <p className="text-body text-ink-soft">
          {preview ? fa.kanaReview.previewDoneBody : fa.kanaReview.doneBody}
        </p>
        {/* V8 (report #3): the nav badge's number finally makes sense — the
            skipped cards stay in TODAY's list, said in plain Persian. */}
        {skipped > 0 ? (
          <p className="text-small font-bold text-indigo-deep" data-done-skipped>
            {fa.kanaReview.doneSkippedNote(skipped)}
          </p>
        ) : null}
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="flex h-12 w-fit items-center gap-2 rounded-lg bg-indigo px-6 text-body font-bold text-paper transition-colors hover:bg-indigo-deep"
          >
            {fa.kanaReview.backHome}
            <ArrowRight aria-hidden className="size-4" />
          </Link>
          <Link
            href="/review"
            className="flex h-12 w-fit items-center gap-2 rounded-lg border border-ink px-6 text-body font-bold text-ink transition-colors hover:bg-indigo-wash"
          >
            {fa.kanaReview.backToReview}
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      </div>
    );
  }

  if (!card) return null;
  /* «کارت ۳ از ۵» — unambiguous RTL counter.
   * FIX-A (owner 2026-12-07: «کارت ۵ از ۶» while the pinned deck held 5):
   * the old formula (dueCount - remaining + 1) mixed two bases — dueCount is
   * the GLOBAL due count while `remaining` is the SESSION deck's tail, so the
   * counter overflowed whenever countDue ≠ deck length (an intraday extension,
   * new enrollments since the session was pinned, or the capped 50-card
   * session dropping facets). The counter describes THIS pinned deck only:
   * position + 1 of deck.length. The global number keeps its own chip. */
  /* V10 §A: preview reads «پیش‌نمایش …» — the card LOOKS like a review but
   * never claims to be one (no session, no count against today's queue). */
  const counter = preview
    ? `پیش‌نمایش ${faNum(index + 1)} از ${faNum(deck.length)}`
    : `کارت ${faNum(index + 1)} از ${faNum(deck.length)}`;

  /* The exit transform: pure horizontal slide, NO rotation (§2). V8: the
   * 'out' path leaves RIGHT (+115%) for the next question; the rewind path
   * leaves LEFT (−115%) and the previous card re-enters from the RIGHT. */
  const swapTransform =
    swap === 'out'
      ? 'translateX(115%)'
      : swap === 'in'
        ? 'translateX(-115%)'
        : swap === 'back-out'
          ? 'translateX(-115%)'
          : swap === 'back-in'
            ? 'translateX(115%)'
            : 'translateX(0)';
  const swapOpacity = swap === 'idle' ? 1 : 0.001;

  /* The four buttons (§4): label + REAL FSRS interval + gray `!` tooltip. */
  const ANKI_BUTTONS: {
    value: Rating;
    label: string;
    hint: string;
    tone: string;
    intervalMs: number | null;
  }[] = [
    {
      value: 'again',
      label: fa.kanaReview.again,
      hint: fa.kanaReview.againHint,
      tone: 'border-error/60 text-error hover:bg-error/10',
      intervalMs: card.previewIntervalsMs?.again ?? null,
    },
    {
      value: 'hard',
      label: fa.kanaReview.hard,
      hint: fa.kanaReview.hardHint,
      tone: 'border-amber-600/60 text-amber-700 hover:bg-amber-100',
      intervalMs: card.previewIntervalsMs?.hard ?? null,
    },
    {
      value: 'good',
      label: fa.kanaReview.good,
      hint: fa.kanaReview.goodHint,
      tone: 'border-indigo/60 text-indigo-deep hover:bg-indigo-wash',
      intervalMs: card.previewIntervalsMs?.good ?? null,
    },
    {
      value: 'easy',
      label: fa.kanaReview.easy,
      hint: fa.kanaReview.easyHint,
      tone: 'border-success/60 text-success hover:bg-success/10',
      intervalMs: card.previewIntervalsMs?.easy ?? null,
    },
  ];

  return (
    <section className="flex flex-col gap-3" data-kana-runner>
      {/* V10 (owner feedback): the unanswered-skip note — a framed toast at
          the TOP (it was a bare <p> lost at the bottom, «گم و گور»), held
          ~1.9s then fading out gently. role=status keeps it announced. */}
      {note ? (
        <div
          role="status"
          data-skip-note
          aria-live="polite"
          className={`mx-auto flex w-fit items-center gap-2 rounded-xl border-2 border-indigo/40 bg-indigo-wash px-4 py-2 shadow-card transition-opacity duration-700 ${
            notePhase === 'fading' ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <SkipForward aria-hidden className="size-4 text-indigo-deep" />
          <p className="text-small font-bold text-indigo-deep">{note}</p>
        </div>
      ) : null}

      {/* session header — compact, one row (hidden in Review-All embedded
          mode: the unified runner owns the counter and the due chip) */}
      <div className={embedded ? 'hidden' : 'flex flex-wrap items-center justify-between gap-2'} aria-live="polite">
        <p className="text-body font-bold text-ink">
          {counter}
          {preview ? (
            <span
              data-preview-badge
              className="ms-2 rounded-full border border-indigo/50 bg-indigo-wash px-2.5 py-0.5 text-caption font-bold text-indigo-deep"
            >
              {fa.kanaReview.previewMode}
            </span>
          ) : null}
        </p>
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-indigo-wash px-3 py-1 text-caption font-bold text-indigo-deep">
            {fa.kanaReview.dueCount(dueCount)}
          </span>
          <button
            type="button"
            onClick={() => skip(false)}
            className="flex items-center gap-1.5 rounded-full border border-ink/30 px-3 py-1 text-caption font-bold text-ink-soft transition-colors hover:bg-indigo-wash"
            title={fa.kanaReview.skipHint}
          >
            <SkipForward aria-hidden className="size-3.5" />
            {fa.kanaReview.skip}
          </button>
        </div>
      </div>

      {/* ============ THE FLASHCARD (§1) — centered, bounded, with depth ============
          The card element IS the rotating box (§2 flip) AND the sliding box
          (§2 exit). Depth = shadow-raised + hairline frame; the perspective
          sits on the STAGE (not the card) so the 3D flip reads correctly.
          The stage fades during the swap so the incoming card lands clean. */}
      <div
        className="flex w-full justify-center [perspective:1600px]"
        data-kana-stage
        style={{ opacity: swapOpacity, transition: `opacity ${SWAP_MS}ms ease-out` }}
      >
        <article
          ref={cardBodyRef}
          className="grid w-full max-w-[26rem] touch-none select-none rounded-2xl border border-ink-faint/25 bg-card shadow-[var(--shadow-raised)] sm:max-w-md md:max-w-lg"
          data-kana-card
          style={{
            gridTemplateAreas: '"card"',
            transformStyle: 'preserve-3d',
            // V7 (owner report 2026-12-06 #2): TRANSLATE FIRST, rotate second.
            // With rotate leading, a flipped card's translateX(+115%) mirrored
            // into a LEFT exit (owner: «الان داره از سمت چپ خارج میشه»). Order
            // matters: translate(→right) then rotateY — the slide keeps its
            // world direction on both faces. The flip itself never changes.
            //
            // V7 §2-b (the hand): while a drag is LIVE the translation is the
            // finger's offset and the CSS transition is OFF — the card tracks
            // the pointer 1:1 like a held physical card; released under the
            // throw threshold, the spring-back transition eases it home.
            transform: `translateX(${dragPx ?? 0}px) ${swapTransform} ${
              revealed ? 'rotateY(180deg)' : 'rotateY(0deg)'
            }`,
            /* V10: the duration follows the gesture — the flip (in-place
             * turn) keeps its 480; the swap out/in run their own shorter
             * windows so the visual never lags the JS lock. */
            transition:
              dragPx !== null
                ? 'none'
                : swap === 'out' || swap === 'back-out'
                  ? `transform ${SWAP_MS}ms cubic-bezier(.2,.7,.3,1)`
                  : swap === 'in' || swap === 'back-in'
                    ? `transform ${SWAP_IN_MS}ms cubic-bezier(.2,.7,.3,1)`
                    : 'transform 480ms cubic-bezier(.2,.7,.3,1)',
            cursor: 'grab',
          }}
          data-flipped={revealed ? 'true' : 'false'}
          data-swap={swap}
          data-dragging={dragPx !== null ? 'true' : 'false'}
          aria-live="polite"
          onPointerDown={onCardPointerDown}
          onPointerMove={onCardPointerMove}
          onPointerUp={onCardPointerEnd}
          onPointerCancel={onCardPointerEnd}
          onClick={onCardClick}
        >
          {/* ------------------- FRONT — asks ONLY this dimension's question ------------------- */}
          <div
            className="flex flex-col items-center justify-center gap-3 px-5 py-4 text-center sm:py-6"
            style={{ gridArea: 'card', backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
            data-kana-front
          >
            {/* the focus title — the card's single hierarchy crown (§1) */}
            <div className="flex items-center gap-2">
              <DimensionIcon aria-hidden className="size-4 text-indigo-deep" />
              <span className="text-caption font-bold text-indigo-deep">{DIMENSION_LABEL[card.dimension]}</span>
              {card.isFocus ? (
                <span className="rounded-full bg-error/10 px-2.5 py-0.5 text-caption font-bold text-error">
                  {fa.kanaReview.focusBadge}
                </span>
              ) : null}
            </div>

            <p className="text-small text-ink-soft">{card.taskFa}</p>

            {card.dimension === 'recognition' ? (
              <JaBlock className="text-[64px] font-black leading-none sm:text-[84px]" data-kana-front="glyph">
                {card.glyph}
              </JaBlock>
            ) : null}

            {card.dimension === 'listening' ? (
              <div className="flex flex-col items-center gap-3" data-no-flip>
                <button
                  type="button"
                  onClick={() => play(card.audio)}
                  disabled={!card.audio}
                  className="flex size-20 items-center justify-center rounded-full border-2 border-indigo bg-indigo-wash text-indigo-deep shadow-inner transition-all hover:scale-105 hover:bg-indigo hover:text-paper active:scale-95 disabled:opacity-40"
                  aria-label={fa.kanaReview.playSound}
                >
                  <Volume2 aria-hidden className="size-9" />
                </button>
                <p className="text-small text-ink-soft">{fa.kanaReview.listenPrompt}</p>
                {!card.audio ? <p className="text-caption text-ink-faint">{fa.kanaReview.audioMissing}</p> : null}
              </div>
            ) : null}

            {card.dimension === 'writing' ? (
              /* FIX-C (owner 2026-12-07): the front is gesture-live again —
               * only the PAD itself (inside KanaWritingPad) is no-flip. The
               * old blanket data-no-flip killed tap-to-flip and drag on the
               * whole writing face («دور باکس نوشتار هم لمس کنی کارت
               * نمی‌چرخه و نمی‌شود گرفتش»). */
              <div className="flex w-full flex-col items-center gap-2">
                <p className="text-lead font-bold text-ink" dir="ltr">
                  {card.romaji}
                </p>
                {card.pronunciationFa ? <p className="text-caption text-ink-soft">{card.pronunciationFa}</p> : null}
                <p className="text-caption text-ink-soft">{fa.kanaReview.writePrompt}</p>
                <KanaWritingPad />
              </div>
            ) : null}

            {card.dimension === 'speaking' ? (
              <div className="flex flex-col items-center gap-3" data-no-flip>
                <JaBlock className="text-[64px] font-black leading-none sm:text-[84px]">{card.glyph}</JaBlock>
                <p className="text-small text-ink-soft">{fa.kanaReview.speakPrompt}</p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  {recorder.state === 'recording' ? (
                    <button
                      type="button"
                      onClick={recorder.stop}
                      className="flex h-11 items-center gap-2 rounded-lg bg-error px-4 text-body font-bold text-paper transition-colors hover:bg-error/90"
                    >
                      <MicOff aria-hidden className="size-4" />
                      {fa.kanaReview.recordStop}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => void recorder.start()}
                      className="flex h-11 items-center gap-2 rounded-lg border border-ink bg-paper px-4 text-body font-bold text-ink transition-colors hover:bg-indigo-wash"
                    >
                      <Mic aria-hidden className="size-4" />
                      {fa.kanaReview.recordStart}
                    </button>
                  )}
                  {card.audio ? (
                    <button
                      type="button"
                      onClick={() => play(card.audio)}
                      className="flex h-11 items-center gap-2 rounded-lg border border-ink bg-paper px-4 text-body font-bold text-ink transition-colors hover:bg-indigo-wash"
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
                      className="flex h-11 items-center gap-2 rounded-lg border border-ink bg-paper px-4 text-body font-bold text-ink transition-colors hover:bg-indigo-wash"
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

            <button
              type="button"
              onClick={reveal}
              className="mt-1 flex h-12 w-fit items-center gap-2 rounded-lg bg-indigo px-6 text-body font-bold text-paper shadow-sm transition-colors hover:bg-indigo-deep active:scale-[0.98]"
              data-reveal-button
            >
              {fa.kanaReview.revealHint}
              <ArrowLeft aria-hidden className="size-4" />
            </button>
            <p className="text-caption text-ink-faint">{fa.kanaReview.keyboardHint}</p>
          </div>

          {/* ------------------- BACK (§3) — a condensed answer sheet -------------------
              Groups: answer row (glyph + romaji + pronunciation + replay) →
              stroke sheet (count on its caption) → examples · counterpart ·
              confusables → mnemonic. Supplementary rows stay compact so the
              whole back fits one card without clipping. */}
          <div
            className="flex flex-col gap-2 px-4 py-3 sm:px-5"
            style={{
              gridArea: 'card',
              transform: 'rotateY(180deg)',
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
            }}
            data-kana-back
          >
            {/* identity strip — survives the flip */}
            <div className="flex items-center gap-2">
              <DimensionIcon aria-hidden className="size-4 text-indigo-deep" />
              <span className="text-caption font-bold text-indigo-deep">{DIMENSION_LABEL[card.dimension]}</span>
            </div>

            {/* 1 — THE ANSWER: glyph + romaji + pronunciation + replay */}
            <div className="flex items-center justify-center gap-3">
              <JaBlock className="text-[40px] font-black leading-none sm:text-[48px]">{card.glyph}</JaBlock>
              <div className="flex flex-col items-start gap-0.5">
                <p className="text-lead font-bold text-ink" dir="ltr">
                  {card.romaji}
                </p>
                {card.romajiNoteFa ? <p className="text-caption text-ink-faint">{card.romajiNoteFa}</p> : null}
                {card.pronunciationFa ? <p className="text-small text-ink-soft">{card.pronunciationFa}</p> : null}
                {card.pronunciationNoteFa ? (
                  <p className="text-caption leading-snug text-ink-soft">{card.pronunciationNoteFa}</p>
                ) : null}
              </div>
              {card.audio ? (
                <button
                  type="button"
                  onClick={() => play(card.audio)}
                  className="flex size-11 shrink-0 items-center justify-center rounded-full border-2 border-indigo bg-indigo-wash text-indigo-deep transition-colors hover:bg-indigo hover:text-paper"
                  aria-label={fa.kanaReview.playSound}
                >
                  <Volume2 aria-hidden className="size-5" />
                </button>
              ) : null}
            </div>

            {/* 2 — the STILL stroke-order sheet: numbers ON the glyph, count
                in the caption (§3 — no duplicate dossier row) */}
            {card.strokeSheet ? (
              <div className="flex items-center justify-center gap-3 rounded-lg bg-indigo-wash/40 p-2">
                <KanaStrokeSheet sheet={card.strokeSheet} />
                {card.strokeHintFa ? (
                  <p className="max-w-40 text-caption leading-snug text-ink-soft">{card.strokeHintFa}</p>
                ) : null}
              </div>
            ) : null}

            {/* 3 — relations: examples with audio · counterpart · confusables */}
            {card.hostWords.length > 0 || card.counterpart || card.confusableWith.length > 0 ? (
              <div className="flex flex-col gap-1 rounded-lg border border-ink-faint/20 bg-paper p-2">
                {card.hostWords.length > 0 ? (
                  <div className="flex flex-col gap-0.5">
                    <p className="text-caption font-bold text-indigo-deep">{fa.kanaReview.exampleSection}</p>
                    {card.hostWords.map((w) => (
                      <div key={w.word} className="flex items-center gap-2">
                        <p className="text-small text-ink">
                          <span dir="ltr" lang="ja" className="font-bold">
                            {w.word}
                          </span>{' '}
                          — {w.meaningFa}
                        </p>
                        {w.audio ? (
                          <button
                            type="button"
                            onClick={() => play(w.audio ?? null)}
                            className="flex size-7 shrink-0 items-center justify-center rounded-full border border-indigo bg-indigo-wash text-indigo-deep transition-colors hover:bg-indigo hover:text-paper"
                            aria-label={fa.kanaReview.playWord(w.word)}
                          >
                            <Volume2 aria-hidden className="size-3.5" />
                          </button>
                        ) : null}
                      </div>
                    ))}
                  </div>
                ) : null}
                {card.counterpart ? (
                  <p className="text-small text-ink">
                    <span className="text-caption font-bold text-indigo-deep">
                      {fa.kanaReview.counterpartSection}:{' '}
                    </span>
                    <span dir="ltr" lang="ja" className="text-lead font-bold">
                      {card.glyph} – {card.counterpart.glyph}
                    </span>{' '}
                    — {card.counterpart.script === 'kata' ? 'کاتاکانای همین صدا' : 'هیراگانای همین صدا'}
                  </p>
                ) : null}
                {card.confusableWith.length > 0 ? (
                  <p className="text-small text-ink">
                    <span className="text-caption font-bold text-indigo-deep">{fa.kanaReview.confusableSection}: </span>
                    <span dir="ltr" lang="ja" className="font-bold">
                      {card.glyph} × {card.confusableWith.join(' · ')}
                    </span>
                  </p>
                ) : null}
              </div>
            ) : null}

            {/* 4 — memory (compact) */}
            {card.mnemonic ? (
              <div className="rounded-lg border border-ink-faint/20 bg-paper p-2">
                <p className="text-caption font-bold text-indigo-deep">
                  {fa.kanaReview.mnemonicSection} ({card.mnemonic.honestLabelFa})
                </p>
                <p className="text-small leading-relaxed text-ink-soft">{card.mnemonic.storyFa}</p>
              </div>
            ) : null}
          </div>
        </article>
      </div>

      {/* V8 (report #3): the gesture line — plain Persian, one readable
          sentence: tap = answer, drag left/right = previous/next. */}
      {!embedded ? (
        <p className="text-center text-caption text-ink-faint" data-gesture-hint>
          {fa.kanaReview.gestureHint}
        </p>
      ) : null}

      {/* ============ THE FOUR BUTTONS (§4) — label + real interval + `!` tooltip ============
          In the flow right below the card (§5 — never overlapping the card);
          the long descriptions live in the tooltips only. */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" data-anki-buttons>
        {ANKI_BUTTONS.map((b) => (
          <button
            key={b.value}
            type="button"
            disabled={!revealed || submitting || flipLock}
            onClick={() => void rate(b.value)}
            className={`flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-xl border-2 bg-card px-2 py-2 text-center transition-all hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 disabled:opacity-50 ${b.tone}`}
            data-rating={b.value}
          >
            <span className="flex items-center gap-1 text-small font-black">
              {b.label}
              <HintDot text={b.hint} />
            </span>
            {b.intervalMs !== null ? (
              <span className="text-caption font-bold leading-tight" data-interval={b.value}>
                {intervalLabelFa(b.intervalMs)}
              </span>
            ) : null}
          </button>
        ))}
      </div>
      {nextDue ? (
        <p className="text-caption text-center text-ink-faint" data-next-due>
          {fa.kanaReview.nextDue(dueLabel(nextDue))}
        </p>
      ) : null}

      {error ? (
        <p role="alert" className="text-center text-small text-error">
          {error}
        </p>
      ) : null}
    </section>
  );
}

/* ------------------------------------------------------- writing scratchpad */

/** Voluntary scratchpad for the writing front — touch, mouse and pen all land
 *  through ONE pointer path (setPointerCapture), so a finger, a mouse and a
 *  stylus write identically. The reveal stays the judgment. */
function KanaWritingPad() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawing = useRef(false);

  const clear = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }, []);

  const point = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const scale = canvas.width / rect.width;
    return { x: (e.clientX - rect.left) * scale, y: (e.clientY - rect.top) * scale };
  };

  return (
    /* FIX-C: the pad (canvas + clear) is the ONLY no-flip zone on the card —
     * drawing never flips/drag the card; everything else on the writing front
     * follows the normal card gestures. */
    <div className="flex w-full flex-col items-center gap-1.5" data-no-flip>
      <canvas
        ref={canvasRef}
        width={280}
        height={280}
        className="touch-none rounded-xl border-2 border-dashed border-indigo/40 bg-paper shadow-inner sm:size-56"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          drawing.current = true;
          const ctx = canvasRef.current?.getContext('2d');
          const p = point(e);
          if (ctx && p) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineWidth = 8;
            ctx.lineCap = 'round';
            ctx.strokeStyle = '#312e81';
          }
        }}
        onPointerMove={(e) => {
          if (!drawing.current) return;
          const ctx = canvasRef.current?.getContext('2d');
          const p = point(e);
          if (ctx && p) {
            ctx.lineTo(p.x, p.y);
            ctx.stroke();
          }
        }}
        onPointerUp={() => {
          drawing.current = false;
        }}
        onPointerLeave={() => {
          drawing.current = false;
        }}
      />
      <button
        type="button"
        onClick={clear}
        className="flex items-center gap-1.5 text-small text-ink-soft underline underline-offset-4"
      >
        <Eraser aria-hidden className="size-4" />
        {fa.kanaReview.clearCanvas}
      </button>
    </div>
  );
}
