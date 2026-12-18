/**
 * HANASO — KANJI-SRS resolve (owner mission 2026-12-19 §۲/§۳): the review
 * card for one kanji facet.
 *
 * THE THREE FACETS (§۲), one Review Item per kanji, ONE facet per turn:
 *  A meaning-recognition — the glyph IS the front; the core meaning is the
 *    answer. Nothing that answers rides the front.
 *  B vocabulary-reading — MULTIPLE learner-taught anchor words (2–3,
 *    rotating subset by round); the word SHAPES are the front, each word's
 *    READING is the answer — no readings, no furigana anywhere on the front
 *    (the LEAK rule); the back shows per-word reading + meaning with
 *    per-word self-verification.
 *  C active-writing — the cue is a taught anchor word's KANA reading + its
 *    Persian meaning + a semantic hint; the kanji's SHAPE never appears on
 *    the front — not the glyph, not a furigana run, not a stroke guide (the
 *    canvas runs FREE mode; the guide never renders before the answer).
 *    The cue word ROTATES by round — reappearance varies the combination.
 *
 * THE SHARED BACK (§۳, fixed order, identical across the three facets):
 * big glyph → core meaning + short explanation → visual components/radical →
 * selected words (reading+meaning) → stroke count + the writing entry (the
 * numbered stroke-order animation). Plus the current facet's correct answer
 * rendered above the shared block. The data is compact by design so the
 * fixed card face never needs a scroll.
 *
 * VOCAB-PREREQUISITE LAW (§۴): every word the facets use is a REGISTERED
 * anchor word whose teaching station the SAME learner completed
 * (`loadKanjiLearnerContext` — the vocab engine's own gate, never presence
 * in content alone).
 *
 * Content source: the static chapter bundle (the in-process registry — no
 * Learning API call per card). Future chapters join automatically: any
 * station with a kanji-card block contributes (the lesson-engine pipeline
 * + EQA-12 + P1-KANJI already enforce anchors-taught-before and ≥2 anchors).
 */
import { CHAPTERS, type Chapter, type VocabItem } from '@/modules/curriculum';
import type { Station, KanjiReferenceEntry } from '@/modules/curriculum/types';
import { KANJI_ITEMS_BY_ID } from '@/modules/curriculum/kanji';
import { kanjiTeachingData } from './content-map';
import { previewKanaSrsIntervals } from '@/modules/kana-srs/resolve';
import type { FsrsProfile } from '../kana-srs/engine';
import { KANJI_SRS_FACET_TASK_FA, type KanjiSrsFacet } from './scheduler';

/* --------------------------------------------------- the content registry */

/** Everything the resolver needs for one taught kanji — derived once per
 *  process from the SAME content registry the enrollment paths read. */
export interface KanjiTeachingData {
  kanjiId: string;
  ref: KanjiReferenceEntry;
  /** The chapter's declared anchor words (full VocabItems, id-joined). */
  anchorWords: VocabItem[];
  /** The Persian teaching note (the explanation on the shared back). */
  noteFa: string | null;
  /** The visual-components story (§۳) — absent → the section hides. */
  componentsFa: string[];
  /** The radical's Persian meaning — absent → the row hides. */
  radicalFa: string | null;
  /** Every station carrying this kanji's dedicated card. */
  stations: string[];
}

/* --------------------------------------------------------- the learner gate */

/** The per-request learner context — ONE walk per request, never per card. */
export interface KanjiLearnerContext {
  /** Anchor-word ids whose teaching station THIS learner completed (§۴). */
  eligibleWordIds: ReadonlySet<string>;
  /** The learner's kanji view (display-form decisions — §۵ via word-form). */
  kanjiView: {
    get(literal: string): { taught: boolean; readings: string[] } | undefined;
  };
}

/** An honest all-untaught view (the beginner-safe default on any failure). */
const UNTAUGHT = { get: (): undefined => undefined } as KanjiLearnerContext['kanjiView'];

export function emptyKanjiLearnerContext(): KanjiLearnerContext {
  return { eligibleWordIds: new Set(), kanjiView: UNTAUGHT };
}

/* ------------------------------------------------------------ the card DTO */

/** A word on the READING front — the SHAPE only (no reading, no furigana). */
export interface KanjiReadingFrontWord {
  wordId: string;
  /** The word's STANDARD form (the display-form law — kanji spelling only
   *  when every required kanji is taught; the furigana NEVER rides here). */
  displayTerm: string;
  /** The Persian meaning — recall support, never the answer. */
  meaningFa: string;
}

/** The writing facet's cue (§۲-C) — ZERO glyph by construction. */
export interface KanjiWritingCue {
  /** The cue word's full KANA reading (the prompt). */
  reading: string;
  /** The cue word's Persian meaning (the prompt). */
  wordMeaningFa: string;
  /** The semantic hint — names the TARGET kanji by MEANING only, enough to
   *  disambiguate which character to produce. */
  hintFa: string;
}

/** A word on the SHARED BACK — reading + meaning (the §۳ word rows). */
export interface KanjiBackWord {
  wordId: string;
  term: string;
  reading: string;
  meaningFa: string;
}

/** The shared back (§۳, fixed order — identical data across the facets). */
export interface KanjiSharedBack {
  glyph: string;
  meaningFa: string;
  explanationFa: string | null;
  componentsFa: string[];
  radicalFa: string | null;
  strokeCount: number;
  on: string[];
  kun: string[];
  words: KanjiBackWord[];
}

/** The review card served to the runner (all display data; no secrets on
 *  the fronts — the leak rules are structural: the writing front carries NO
 *  glyph field, the reading front carries NO reading field). */
export interface KanjiSrsReviewCard {
  kanjiId: string;
  facet: KanjiSrsFacet;
  /** The facet's one-line Persian task (the front's only guidance). */
  taskFa: string;
  isFocus: boolean;
  dueAt: string;
  /** The facet's review count (drives the rotation of words/cues). */
  round: number;
  /** Real per-button FSRS intervals in ms (absent → no sub-labels). */
  previewIntervalsMs?: Record<'again' | 'hard' | 'good' | 'easy', number>;
  /** The FRONT — facet-specific, leak-free by structure. */
  front:
    | { facet: 'meaning-recognition'; glyph: string }
    | { facet: 'vocabulary-reading'; words: KanjiReadingFrontWord[] }
    | {
        facet: 'active-writing';
        cue: KanjiWritingCue;
        /** The canvas's judging target — NEVER rendered as text before the
         *  answer (the free-mode canvas shows only the learner's strokes). */
        writingTarget: string;
      };
  /** The SHARED BACK — same data on every facet (§۳). */
  back: KanjiSharedBack;
}

/** Resolve the review card for one queue entry. Pure: no IO — the caller
 *  (page / API) passes the learner context resolved once per request. */
export function resolveKanjiSrsCard(
  entry: {
    kanjiId: string;
    facet: KanjiSrsFacet;
    dueAt: string;
    isFocus: boolean;
    schedule?: {
      state: number;
      stability: number;
      difficulty: number;
      due: Date;
      last_review?: Date | null;
      reps: number;
      lapses: number;
    };
  },
  ctx: {
    learner: KanjiLearnerContext;
    profile?: FsrsProfile | null;
    now?: Date;
  },
): {
  card: KanjiSrsReviewCard;
  resolved: boolean;
} {
  const now = ctx.now ?? new Date();
  const teaching = kanjiTeachingData(entry.kanjiId);
  if (!teaching) {
    // honest unknown — the runner renders an unrateable card (kana pattern)
    return {
      resolved: false,
      card: {
        kanjiId: entry.kanjiId,
        facet: entry.facet,
        taskFa: KANJI_SRS_FACET_TASK_FA[entry.facet],
        isFocus: entry.isFocus,
        dueAt: entry.dueAt,
        round: entry.schedule?.reps ?? 0,
        front: { facet: 'meaning-recognition', glyph: '?' },
        back: {
          glyph: '?',
          meaningFa: '',
          explanationFa: null,
          componentsFa: [],
          radicalFa: null,
          strokeCount: 0,
          on: [],
          kun: [],
          words: [],
        },
      },
    };
  }

  const { ref, anchorWords, noteFa, componentsFa, radicalFa } = teaching;

  /* ——— §۴: only words THIS learner completed the teaching station of ——— */
  const eligible = anchorWords.filter((w) => ctx.learner.eligibleWordIds.has(w.id));
  /* The reading/writing vessels. A kanji station's prerequisites guarantee
   * the anchor stations completed first (EQA-12); the honest floor is one —
   * a card with zero eligible vessels resolves unrateable rather than leak. */
  const vessels = eligible.length > 0 ? eligible : [];

  /* the rotating subsets (round = the facet's own review count — variety
   * across reappearances, «ترکیب سرنخ‌ها در تکرارها متنوع باشد»). */
  const round = entry.schedule?.reps ?? 0;
  const readingWords = rotateSubset(vessels, round, 3);
  const cueWord = vessels.length > 0 ? vessels[round % vessels.length]! : null;

  const backWords: KanjiBackWord[] = (readingWords.length > 0 ? readingWords : vessels).map((w) => ({
    wordId: w.id,
    term: w.term,
    reading: w.readingKana,
    meaningFa: w.meaningFa,
  }));

  const back: KanjiSharedBack = {
    glyph: ref.literal,
    meaningFa: ref.meaningFa,
    explanationFa: noteFa,
    componentsFa,
    radicalFa,
    strokeCount: ref.strokeCount,
    on: ref.on,
    kun: ref.kun,
    words: backWords,
  };

  const preview = entry.schedule ? previewKanaSrsIntervals(entry.schedule, now, ctx.profile ?? null) : null;

  let front: KanjiSrsReviewCard['front'];
  if (entry.facet === 'meaning-recognition') {
    front = { facet: 'meaning-recognition', glyph: ref.literal };
  } else if (entry.facet === 'vocabulary-reading') {
    front = {
      facet: 'vocabulary-reading',
      words: (readingWords.length > 0 ? readingWords : vessels).map((w) => ({
        wordId: w.id,
        displayTerm: w.term,
        meaningFa: w.meaningFa,
      })),
    };
  } else {
    front = {
      facet: 'active-writing',
      cue: cueWord
        ? {
            reading: cueWord.readingKana,
            wordMeaningFa: cueWord.meaningFa,
            hintFa: `کانجِی به‌معنای «${ref.meaningFa}» که در این واژه می‌آید — همان را بنویس.`,
          }
        : {
            reading: '',
            wordMeaningFa: '',
            hintFa: '',
          },
      writingTarget: ref.literal,
    };
  }

  return {
    resolved: vessels.length > 0 || entry.facet === 'meaning-recognition',
    card: {
      kanjiId: entry.kanjiId,
      facet: entry.facet,
      taskFa: KANJI_SRS_FACET_TASK_FA[entry.facet],
      isFocus: entry.isFocus,
      dueAt: entry.dueAt,
      round,
      front,
      back,
      ...(preview ? { previewIntervalsMs: preview } : {}),
    },
  };
}

/** The rotating subset — `count` consecutive entries of `words`, starting at
 *  `round % words.length` (wrapping), so reappearance varies the set. */
function rotateSubset<T>(words: readonly T[], round: number, count: number): T[] {
  if (words.length === 0) return [];
  const start = ((round % words.length) + words.length) % words.length;
  const out: T[] = [];
  for (let i = 0; i < Math.min(count, words.length); i += 1) {
    out.push(words[(start + i) % words.length]!);
  }
  return out;
}
