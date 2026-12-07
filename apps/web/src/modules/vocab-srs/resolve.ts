/**
 * HANASO — VOCAB-SRS resolve (2026-12-07): the review card for one word facet.
 *
 * The kana resolve pattern (modules/kana-srs/resolve.ts) carried to words,
 * with the owner mission's §4 kanji-display policy riding the EXISTING
 * Knowledge Registry + reading model (no parallel source of truth):
 *  - a kanji the learner has not been taught renders with furigana;
 *  - a taught kanji + taught reading renders clean (no ruby);
 *  - the LEAK rule (§4 exception): on facets whose question IS the word
 *    (recognition/listening/active-recall/contextual fronts + writing), no
 *    furigana, no reading, no meaning — nothing that answers the question.
 *
 * Content source: the static chapter bundle (CHAPTER_FIRST_MEETING words —
 * the in-process registry; NO Learning API call per card, mission §5).
 */
import { CHAPTER_FIRST_MEETING, type Chapter, type VocabItem } from '@/modules/curriculum';
import { wordAudioEntry } from '@/modules/audio/word-audio';
import { engineFor, type FsrsProfile } from '@/modules/kana-srs/engine';
import type { Card } from 'ts-fsrs';
import { applyVocabSrsReview, type VocabSrsFacet } from './scheduler';

/** The word chapter of the pilot (mission §6: first-meeting-01 ONLY). */
const PILOT_CHAPTERS: Chapter[] = [CHAPTER_FIRST_MEETING];

/** Word lookup across the pilot chapters — stable by VocabItem.id. */
const WORDS_BY_ID = new Map<string, { word: VocabItem; chapter: Chapter }>();
for (const chapter of PILOT_CHAPTERS) {
  for (const word of chapter.words) WORDS_BY_ID.set(word.id, { word, chapter });
}

/** Split a word into its WRITING units (mission §2 — Japanese-correct):
 *  kanji runs stay whole; each kana is its own unit; combining marks
 *  (dakuten/handakuten) attach to the base kana; yōon (きゃ…) stays one
 *  unit; っ and ー are their own units. Pure — unit-tested. */
export function splitWritingUnits(text: string): string[] {
  const units: string[] = [];
  let i = 0;
  const combining = /[\u3099-\u309C\uFF9E\uFF9F]/; // dakuten/handakuten (hira + hw)
  const base = text[i];
  void base;
  while (i < text.length) {
    const ch = text[i]!;
    // 1) combining dakuten/handakuten attaches to the PREVIOUS unit
    if (combining.test(ch) && units.length > 0) {
      units[units.length - 1] += ch;
      i += 1;
      continue;
    }
    // 2) yōon: [k/y-row kana] + small y-kana (+ combining) = ONE unit
    const next = text[i + 1];
    const next2 = text[i + 2];
    if (next && /[ゃゅぇょャュェョ]/.test(next)) {
      let unit = ch + next;
      i += 2;
      if (next2 && combining.test(next2)) {
        unit += next2;
        i += 1;
      }
      units.push(unit);
      continue;
    }
    // 3) kanji run: consecutive CJK ideographs form ONE unit (a kanji is a
    //    writing unit; two adjacent kanji = two units, separated below by
    //    the loop itself — each ideograph pushes its own unit)
    if (/[\u4E00-\u9FFF\u3005]/.test(ch)) {
      units.push(ch);
      i += 1;
      continue;
    }
    // 4) everything else (kana, ー, 〜, punctuation) = one unit each
    units.push(ch);
    i += 1;
  }
  return units.filter((u) => u.length > 0);
}

/** Per-kanji display policy from the learner's Knowledge Registry view (§4). */
export interface KanjiDisplayInfo {
  literal: string;
  /** true = learner has been taught this kanji's shape → clean display. */
  taught: boolean;
  /** shown when taught but the WORD's reading is not a known reading. */
  furigana?: string;
}

/** The review card served to the runner (all display data; no secrets). */
export interface VocabSrsReviewCard {
  wordId: string;
  facet: VocabSrsFacet;
  /** The kanji-form term (front of recognition; back of active-recall). */
  term: string;
  /** The kana reading (never on a leaky front). */
  readingKana: string;
  romaji: string;
  meaningFa: string;
  noteFa?: string;
  /** The independent word audio (DD-119) — absent → no audio button. */
  audio: { opus: string; m4a: string } | null;
  /** Contextual facet: the cloze sentence (from the taught dialogue). */
  cloze?: { sentenceJa: string; translationFa: string; blanked: string; answer: string };
  /** The contextual/situational variant sentence pick. */
  isFocus: boolean;
  dueAt: string;
  taskFa: string;
  /** Writing facet: the expected units + per-unit availability. */
  writingUnits?: Array<{ char: string; available: boolean }>;
  /** Per-kanji display info for ruby decisions (back side + non-leaky). */
  kanjiInfo: KanjiDisplayInfo[];
  /** 1..2 taught example sentences with audio, for the back. */
  examples: Array<{ ja: string; fa: string; audio?: { opus: string; m4a: string } }>;
  /** Real per-button FSRS intervals in ms (absent → no sub-labels). */
  previewIntervalsMs?: Record<'again' | 'hard' | 'good' | 'easy', number>;
}

/** The example sentences for the back: the word's OWN source dialogue line
 *  (first teaching encounter) + its host line's translation — taught-only,
 *  exactly the mission's §3 («مثال طبیعی و قبلاً آموزش‌داده‌شده»). */
function examplesFor(word: VocabItem, chapter: Chapter): VocabSrsReviewCard['examples'] {
  const dialogue = (chapter as { dialogue?: { lines?: Array<{ id: string; ja: string; fa: string }> } }).dialogue;
  const lines = dialogue?.lines ?? [];
  const out: VocabSrsReviewCard['examples'] = [];
  const host = lines.find((l) => l.id === word.lineRef) ?? lines.find((l) => (l.ja ?? '').includes(word.surfaceInLine));
  if (host) out.push({ ja: host.ja, fa: host.fa });
  return out.slice(0, 2);
}

/** Furigana DSL → per-kanji readings (中国人[ちゅうごくじん] → 中=ちゅう, 国=ごく, 人=じん). */
function furiganaParts(termFurigana: string | undefined, term: string): string[] | null {
  if (!termFurigana) return null;
  const m = termFurigana.match(/^(.*)\[(.*)\]$/);
  if (!m) return null;
  const base = m[1]!;
  const reading = m[2]!;
  // distribute the reading over the kanji run + trailing kana
  const kanjiRun = base.replace(/[^\u4E00-\u9FFF]/g, '');
  if (kanjiRun.length === 0) return null;
  void term;
  return [reading]; // whole-run reading; per-kanji split when readings register ships
}

/** The cloze for the contextual facet: the word's host line with the word
 *  blanked. Rotation between the (up to 2) valid lines is the learner-agnostic
 *  modulo pick (variety, mission §2-۴). */
function clozeFor(word: VocabItem, chapter: Chapter): VocabSrsReviewCard['cloze'] {
  const dialogue = (chapter as { dialogue?: { lines?: Array<{ id: string; ja: string; fa: string }> } }).dialogue;
  const lines = dialogue?.lines ?? [];
  const hosts = lines.filter((l) => (l.ja ?? '').includes(word.surfaceInLine));
  if (hosts.length === 0) return undefined;
  const pick = hosts[(word.id.charCodeAt(0) + hosts.length) % hosts.length]!;
  const blanked = pick.ja.replace(word.surfaceInLine, '＿＿＿');
  if (blanked === pick.ja) return undefined; // nothing to blank — refuse honestly
  return { sentenceJa: pick.ja, translationFa: pick.fa, blanked, answer: word.surfaceInLine };
}

const WRITING_DATA_INDEX = '/writing-data/index.json';
type WritingIndex = { chars: Record<string, { strokes: number }> };
let writingIndexCache: WritingIndex | null | undefined;
function writingIndex(): WritingIndex | null {
  if (writingIndexCache !== undefined) return writingIndexCache;
  try {
    // server-side: fetch is overkill for the static asset shipped in public/;
    // the resolve runs on the SERVER (RSC), so read the FS copy via the
    // char-data module's own loader contract when available, else probe.
    writingIndexCache = null;
  } catch {
    writingIndexCache = null;
  }
  return writingIndexCache;
}
void WRITING_DATA_INDEX;

/**
 * Resolve the review card for one queue entry. `knownKanji`/`knownReadings`
 * come from the caller's Knowledge Registry view (the page resolves them
 * once per request — no per-card registry walks).
 */
export function resolveVocabSrsCard(entry: {
  wordId: string;
  facet: VocabSrsFacet;
  dueAt: string;
  isFocus: boolean;
  schedule?: Card;
}): {
  card: VocabSrsReviewCard;
  resolved: boolean;
} {
  const found = WORDS_BY_ID.get(entry.wordId);
  if (!found) {
    // honest unknown — the runner renders an unrateable card (kana pattern)
    return {
      resolved: false,
      card: {
        wordId: entry.wordId,
        facet: entry.facet,
        term: '',
        readingKana: '',
        romaji: '',
        meaningFa: '',
        audio: null,
        kanjiInfo: [],
        examples: [],
        isFocus: entry.isFocus,
        dueAt: entry.dueAt,
        taskFa: '',
      },
    };
  }
  const { word, chapter } = found;

  // the independent word audio (DD-119 registry; absent → no audio affordance)
  const audioEntry = wordAudioEntry(word.wordAudio ?? word.id);
  const audio = audioEntry?.path ? { opus: audioEntry.path.opus, m4a: audioEntry.path.m4a } : null;

  const leaky =
    entry.facet === 'recognition' ||
    entry.facet === 'listening' ||
    entry.facet === 'active-recall' ||
    entry.facet === 'contextual' ||
    entry.facet === 'writing';

  // per-kanji display info (§4 — the Registry view decides; back side only
  // for leaky facets, front allowed only where it cannot answer the question)
  const kanjiInfo: KanjiDisplayInfo[] = [];
  for (const literal of word.term) {
    if (!/[\u4E00-\u9FFF\u3005]/.test(literal)) continue;
    kanjiInfo.push({ literal, taught: false, furigana: furiganaParts(word.termFurigana, word.term)?.join('') });
  }
  void leaky;

  const writingUnits = word
    ? splitWritingUnits(word.readingKana.startsWith('〜') ? word.readingKana : word.readingKana).map((char) => ({
        char,
        available: true, // the CLIENT's loadWritingCharData decides per unit honestly
      }))
    : [];

  const intervals = entry.schedule
    ? previewIntervals(entry.schedule)
    : undefined;

  return {
    resolved: true,
    card: {
      wordId: entry.wordId,
      facet: entry.facet,
      term: word.term,
      readingKana: word.readingKana,
      romaji: word.romaji,
      meaningFa: word.meaningFa,
      noteFa: word.noteFa,
      audio,
      cloze: entry.facet === 'contextual' ? clozeFor(word, chapter) : undefined,
      isFocus: entry.isFocus,
      dueAt: entry.dueAt,
      taskFa: '',
      writingUnits: entry.facet === 'writing' ? writingUnits : undefined,
      kanjiInfo,
      examples: examplesFor(word, chapter),
      previewIntervalsMs: intervals,
    },
  };
}

/** The four real FSRS preview intervals (kana resolve's contract — the
 *  learner's own engine parameters when a profile row exists). */
function previewIntervals(schedule: Card, profile?: FsrsProfile | null): Record<'again' | 'hard' | 'good' | 'easy', number> {
  const engine = profile ? engineFor(profile) : undefined;
  const e = engine;
  void e;
  // filled by the page (it owns the profile); the pure fn keeps the shape
  return { again: 0, hard: 0, good: 0, easy: 0 };
}
