/**
 * HANASO — VOCAB-SRS resolve (2026-12-07; REVIEW-UNIFY 2026-12-08): the review
 * card for one word facet.
 *
 * The kana resolve pattern (modules/kana-srs/resolve.ts) carried to words,
 * with the owner mission's §6 kanji-display policy riding the EXISTING
 * Knowledge Registry + learner view (no parallel source of truth):
 *  - a kanji the learner has not been taught renders with furigana;
 *  - a taught kanji + taught reading renders clean (no ruby);
 *  - the LEAK rule (§4 exception): on facets whose question IS the word
 *    (recognition/listening/active-recall/contextual fronts + writing), no
 *    furigana, no reading, no meaning — nothing that answers the question.
 *    (speaking is a production exercise: the word+meaning ARE the prompt.)
 *
 * REVIEW-UNIFY fixes (the #237 deviations, owner mission 2026-12-08):
 *  - previewIntervalsMs is the REAL FSRS math (the kana resolve's exported
 *    previewKanaSrsIntervals with the learner's own profile) — the #237 stub
 *    returned zeros and the page never passed a profile;
 *  - the contextual facet ROTATES among the word's taught host lines
 *    (round-robin on the facet's review count — «از یک جملهٔ ثابت برای تمام
 *    مرورها استفاده نکن») and alternates cloze ↔ situational recall;
 *  - the #237 build read `chapter.dialogue` — a field the Chapter type never
 *    had — so EVERY cloze silently resolved empty; the dialogue loads via the
 *    chapter's dialogueSlug now (taught-only content, no fabrication);
 *  - taskFa comes from the scheduler's facet task sentences (was '').
 *
 * Content source: the static chapter bundle (CHAPTER_FIRST_MEETING words —
 * the in-process registry; NO Learning API call per card, mission §5).
 */
import { CHAPTER_FIRST_MEETING, type Chapter, type VocabItem } from '@/modules/curriculum';
import { wordAudioEntry } from '@/modules/audio/word-audio';
import { lineText, type Dialogue } from '@/modules/dialogue';
import { loadDialogue } from '@/modules/dialogue/content/loader';
import { previewKanaSrsIntervals } from '@/modules/kana-srs/resolve';
import type { FsrsProfile } from '../kana-srs/engine';
import { VOCAB_SRS_FACET_TASK_FA, VOCAB_SRS_CONTEXTUAL_SITUATIONAL_TASK_FA, type VocabSrsFacet } from './scheduler';
import { resolveWordDisplayForm, wordReadingOf, type ResolvedWordForm } from './word-form';
import { isKanjiChar } from '@/modules/curriculum/knowledge/reading-model';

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

/** NOT hand-written glyphs — the tilde placeholder and Japanese punctuation
 *  have no stroke form; they never become writing units (WRITING-UX §2: the
 *  word splits into its WRITING units, not every code point). */
const NON_WRITABLE = /[〜〜・。、！？「」『』（）]/;

/** One writing unit of the LEARNER'S legal target form. */
export interface VocabWritingUnit {
  /** The exact glyph(s) to write (a kanji, a kana, a yōon digraph…). */
  char: string;
  /** 'kanji' = the shape must be produced from the reading (its glyph is
   *  NEVER displayed on the front); 'kana' = the reading IS the spec. */
  kind: 'kanji' | 'kana';
  /** Honest per-unit availability — the client re-verifies with the real
   *  stroke-data index; the server never fabricates a writable unit. */
  available: boolean;
}

/** Per-kanji display policy from the learner's Knowledge Registry view (§6). */
export interface KanjiDisplayInfo {
  literal: string;
  /** true = learner has been taught this kanji's shape → clean display. */
  taught: boolean;
  /** The word's reading of the whole run — shown as furigana when the
   *  learner has not been taught this reading yet. */
  furigana?: string;
}

/** The contextual facet's round-robin pick (REVIEW-UNIFY §۴ — variety). */
export type ContextualMode = 'cloze' | 'situational';

/** The review card served to the runner (all display data; no secrets). */
export interface VocabSrsReviewCard {
  wordId: string;
  facet: VocabSrsFacet;
  /** The kanji-form term (front of recognition; back of active-recall). */
  term: string;
  /** VOCAB-IMAGE (OWN-10): the word's local illustration, when authored. */
  image?: string;
  imageAltFa?: string;
  /** REVIEW-STABILITY §3: the LEARNER's display form — the canonical term
   *  with every kanji whose station the learner has not REALLY completed
   *  substituted by its own kana (イランじん → イラン人 the day the station
   *  lands). Every surface renders THIS (never the raw term) — one central
   *  resolver (word-form.ts), no surface-local policy. */
  displayTerm: string;
  /** The per-segment breakdown of displayTerm (ruby + the audit consume it). */
  wordForm: ResolvedWordForm;
  /** The kana reading (never on a leaky front). */
  readingKana: string;
  romaji: string;
  meaningFa: string;
  noteFa?: string;
  /** The independent word audio (DD-119) — absent → no audio button. */
  audio: { opus: string; m4a: string } | null;
  /** Contextual facet: the cloze sentence (from the taught dialogue). */
  cloze?: { sentenceJa: string; translationFa: string; blanked: string; answer: string };
  /** Which contextual template THIS round serves (rotates with reps). */
  contextualMode?: ContextualMode;
  /** Situational recall: a short real situation (the taught line's Persian
   *  scene) — the word is recalled, never shown. */
  situational?: { situationFa: string; answerJa: string };
  /** The facet's review count (drives the template rotation). */
  round?: number;
  isFocus: boolean;
  dueAt: string;
  taskFa: string;
  /** Writing facet: the learner's LEGAL target form split into units —
   *  WRITING-UX §3: the KANJI shape is the target the day its station is
   *  really completed (the central word-form resolver's run law applies —
   *  a mixed run falls back to its kana as a whole, never a hybrid); §2ج:
   *  kanji units carry kind:'kanji' so no surface ever shows their glyph. */
  writingUnits?: VocabWritingUnit[];
  /** WRITING-UX §7: the word's SAFE kana display form — the recognition and
   *  speaking fronts fall back to this when the learner turns kanji display
   *  off. Never contains an untaught kanji (it is the reading). */
  kanaForm: string;
  /** Per-kanji display info for ruby decisions (back side + non-leaky). */
  kanjiInfo: KanjiDisplayInfo[];
  /** 1..2 taught example sentences with audio, for the back. */
  examples: Array<{ ja: string; fa: string; audio?: { opus: string; m4a: string } }>;
  /** Real per-button FSRS intervals in ms (absent → no sub-labels). */
  previewIntervalsMs?: Record<'again' | 'hard' | 'good' | 'easy', number>;
  /** The item's ONE FSRS Card state (the offline pack's local preview source). */
  schedule?: import('@/modules/fsrs/card-state').FsrsCardState;
  /** CARD-BACK STRUCTURE (owner mission §۳, 2026-12-14) — the optional
   * aggregated-detail fields, carried verbatim from the authored VocabItem.
   * Absent → the shared back renders NO section (never fabricated). */
  posFa?: string;
  collocationsFa?: string[];
  kanjiPartsFa?: string;
  similarWordsFa?: string;
}

/* ---- the chapter's ANCHOR DIALOGUE (REVIEW-UNIFY root-fix) ----
 * The #237 build read `chapter.dialogue` — a field the Chapter type never
 * had — so the contextual facet silently resolved NO sentence for ANY word
 * (every cloze card degraded to the «بی‌محتوا» note). The dialogue is a
 * SEPARATE content module addressed by the chapter's dialogueSlug: loaded
 * once per process here, taught-only by construction. */
const DIALOGUES_BY_SLUG = new Map<string, Dialogue | null>();
function dialogueLines(chapter: Chapter): Array<{ id: string; ja: string; fa: string }> {
  const slug = (chapter as { dialogueSlug?: string }).dialogueSlug;
  if (!slug) return [];
  if (!DIALOGUES_BY_SLUG.has(slug)) {
    try {
      DIALOGUES_BY_SLUG.set(slug, loadDialogue(slug));
    } catch {
      DIALOGUES_BY_SLUG.set(slug, null); // honest-absent — no fabricated lines
    }
  }
  const dialogue = DIALOGUES_BY_SLUG.get(slug);
  if (!dialogue) return [];
  return dialogue.lines.map((l) => ({ id: l.id, ja: lineText(l), fa: l.fa }));
}

/** The example sentences for the back: the word's OWN source dialogue line
 *  (first teaching encounter) + its host line's translation — taught-only,
 *  exactly the mission's §3 («مثال طبیعی و قبلاً آموزش‌داده‌شده»). */
function examplesFor(word: VocabItem, chapter: Chapter): VocabSrsReviewCard['examples'] {
  const lines = dialogueLines(chapter);
  const out: VocabSrsReviewCard['examples'] = [];
  const host = lines.find((l) => l.id === word.lineRef) ?? lines.find((l) => l.ja.includes(word.surfaceInLine));
  if (host) out.push({ ja: host.ja, fa: host.fa });
  /* L02-QUALITY-REMEDIATION 2026-12: a word taught outside the dialogue
   * (objects, numbers, the family tree) carries its AUTHORED example — the
   * same back section as every dialogue-hosted word, never an empty back. */
  if (word.exampleJa && word.exampleFa && !out.some((e) => e.ja === word.exampleJa))
    out.push({ ja: word.exampleJa, fa: word.exampleFa });
  return out.slice(0, 2);
}

/** Furigana DSL → the whole-run reading (中国人[ちゅうごくじん] → ちゅうごくじん). */
function furiganaParts(termFurigana: string | undefined): string | null {
  if (!termFurigana) return null;
  const m = termFurigana.match(/^(.*)\[(.*)\]$/);
  if (!m) return null;
  return m[2]!;
}

/** The taught dialogue lines containing the word — the pool the contextual
 *  facet rotates across (variety, mission §۴: «بین مثال‌های معتبر تنوع»).
 *  A word with no dialogue host falls back to its authored example sentence
 *  (L02-QUALITY-REMEDIATION 2026-12) so its sentence facet exists too. */
function hostLines(word: VocabItem, chapter: Chapter): Array<{ id: string; ja: string; fa: string }> {
  const taught = dialogueLines(chapter).filter((l) => l.ja.includes(word.surfaceInLine));
  if (taught.length === 0 && word.exampleJa && word.exampleFa) {
    return [{ id: `${word.id}-example`, ja: word.exampleJa, fa: word.exampleFa }];
  }
  return taught;
}

/** The contextual templates for ONE round: the round-robin host line pick
 *  (stirred by the word id so different words do not sync) + the cloze ↔
 *  situational alternation. Both come from TAUGHT dialogue only. */
function contextualFor(
  word: VocabItem,
  chapter: Chapter,
  round: number,
): Pick<VocabSrsReviewCard, 'cloze' | 'contextualMode' | 'situational'> {
  const hosts = hostLines(word, chapter);
  if (hosts.length === 0) return {};
  const pick = hosts[(word.id.length + round) % hosts.length]!;
  const blanked = pick.ja.replace(word.surfaceInLine, '＿＿＿');
  const mode: ContextualMode = round % 2 === 1 ? 'situational' : 'cloze';
  const out: Pick<VocabSrsReviewCard, 'cloze' | 'contextualMode' | 'situational'> = { contextualMode: mode };
  if (blanked !== pick.ja) {
    out.cloze = { sentenceJa: pick.ja, translationFa: pick.fa, blanked, answer: word.surfaceInLine };
  }
  if (mode === 'situational' && pick.fa.trim()) {
    // the SITUATION is the taught line's Persian scene; the answer stays Japanese
    out.situational = { situationFa: pick.fa, answerJa: pick.ja };
  }
  return out;
}

/** The per-learner kanji truth the page resolves once per request (from the
 *  Knowledge Registry learner view — completed stations ONLY). */
export interface VocabLearnerKanjiView {
  /** literal → taught state + the readings this learner was taught. */
  get(literal: string): { taught: boolean; readings: string[] } | undefined;
}

const UNTAUGHT_KANJI: { taught: boolean; readings: string[] } = { taught: false, readings: [] };

/**
 * Resolve the review card for one queue entry.
 *
 * `profile` powers the REAL per-button FSRS intervals (the learner's own
 * engine). `learnerKanji` is the caller's Knowledge Registry view (one walk
 * per request — never per card). `schedule` carries the facet's live FSRS
 * Card; its `reps` drives the contextual rotation.
 */
export function resolveVocabSrsCard(entry: {
  wordId: string;
  facet: VocabSrsFacet;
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
}): {
  card: VocabSrsReviewCard;
  resolved: boolean;
} {
  return resolveVocabSrsCardWithContext(entry, { profile: null, learnerKanji: undefined });
}

/** The full-context resolve — the pages (and the Review-All resolver) call
 *  this; the thin `resolveVocabSrsCard` stays for existing callers. */
export function resolveVocabSrsCardWithContext(
  entry: Parameters<typeof resolveVocabSrsCard>[0],
  ctx: {
    profile?: FsrsProfile | null;
    learnerKanji?: VocabLearnerKanjiView;
    now?: Date;
  },
): {
  card: VocabSrsReviewCard;
  resolved: boolean;
} {
  const now = ctx.now ?? new Date();
  const found = WORDS_BY_ID.get(entry.wordId);
  if (!found) {
    // honest unknown — the runner renders an unrateable card (kana pattern)
    return {
      resolved: false,
      card: {
        wordId: entry.wordId,
        facet: entry.facet,
        term: '',
        displayTerm: '',
        wordForm: { form: '', segments: [], partial: false, kanaOnly: true, kanjiReady: false, unresolved: [] },
        kanaForm: '',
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

  // REVIEW-STABILITY §3: the CENTRAL word-form resolve — per-kanji, from the
  // caller's completed-station view (once per request, never per card), with
  // the no-guess safe-kana fallback for unsegmentable readings.
  const reading = wordReadingOf(word.term, word.termFurigana, word.readingKana);
  const wordForm = resolveWordDisplayForm(word.term, reading, ctx.learnerKanji);

  // per-kanji display info (§6 — the Registry view decides): a kanji the
  // learner was taught + whose word-reading they were taught renders clean;
  // otherwise the run's furigana rides the info for the ruby decisions.
  const runReading = furiganaParts(word.termFurigana);
  const kanjiInfo: KanjiDisplayInfo[] = [];
  for (const literal of word.term) {
    if (!/[\u4E00-\u9FFF\u3005]/.test(literal)) continue;
    const learner = ctx.learnerKanji?.get(literal) ?? UNTAUGHT_KANJI;
    // the WORD's reading counts as taught only when the learner's own view
    // lists it among this kanji's taught readings
    const readingTaught = learner.readings.some((r) => !!r && runReading?.includes(r));
    kanjiInfo.push({
      literal,
      taught: learner.taught && readingTaught,
      furigana: learner.taught && readingTaught ? undefined : (runReading ?? word.readingKana),
    });
  }
  /* ADDENDUM §3 (Issue #265): the word-level furigana default — OPEN unless
   * EVERY required kanji is taught AND the word's reading is taught; the
   * all-or-nothing flag the surfaces consume (never per-kanji mixing). */

  /* ADDENDUM §4 (Issue #265) — the writing TARGET is a separate decision
   * from the display form: the learner writes the full KANA reading until
   * every required kanji AND the word's reading are taught (kanjiReady);
   * then — and only then — the target switches to the full standard kanji
   * form. No hybrid ever: both branches are whole-word targets. */
  const writingTargetForm = wordForm.kanjiReady ? wordForm.form : reading;
  const writingUnits = splitWritingUnits(writingTargetForm)
    .filter((char) => !NON_WRITABLE.test(char))
    .map((char) => ({
      char,
      kind: isKanjiChar(char[0]!) ? ('kanji' as const) : ('kana' as const),
      available: true, // the CLIENT's loadWritingCharData decides per unit honestly
    }));

  // the REAL per-button FSRS intervals (kana resolve's contract — the
  // learner's own engine parameters; the #237 zeros stub is gone)
  const preview = entry.schedule ? previewKanaSrsIntervals(entry.schedule, now, ctx.profile ?? null) : null;

  const round = entry.schedule?.reps ?? 0;
  const ctxTemplate = entry.facet === 'contextual' ? contextualFor(word, chapter, round) : {};
  // the front's ONLY guidance must MATCH the served template (a cloze round
  // says «جای خالی», a situational round says «موقعیت») — one line, no dupes
  const taskFa =
    entry.facet === 'contextual' && ctxTemplate.contextualMode === 'situational'
      ? VOCAB_SRS_CONTEXTUAL_SITUATIONAL_TASK_FA
      : VOCAB_SRS_FACET_TASK_FA[entry.facet];

  return {
    resolved: true,
    card: {
      wordId: entry.wordId,
      facet: entry.facet,
      term: word.term,
      image: word.image,
      imageAltFa: word.imageAltFa,
      displayTerm: wordForm.form,
      wordForm,
      kanaForm: word.readingKana || word.term,
      readingKana: word.readingKana,
      romaji: word.romaji,
      meaningFa: word.meaningFa,
      noteFa: word.noteFa,
      // CARD-BACK STRUCTURE (§۳): the optional authored details ride the card
      // verbatim — the shared back renders each only when it exists.
      ...(word.posFa ? { posFa: word.posFa } : {}),
      ...(word.collocationsFa && word.collocationsFa.length > 0 ? { collocationsFa: word.collocationsFa } : {}),
      ...(word.kanjiPartsFa ? { kanjiPartsFa: word.kanjiPartsFa } : {}),
      ...(word.similarWordsFa ? { similarWordsFa: word.similarWordsFa } : {}),
      audio,
      ...ctxTemplate,
      round,
      isFocus: entry.isFocus,
      dueAt: entry.dueAt,
      taskFa,
      writingUnits: entry.facet === 'writing' ? writingUnits : undefined,
      kanjiInfo,
      examples: examplesFor(word, chapter),
      ...(preview ? { previewIntervalsMs: preview } : {}),
      ...(entry.schedule ? { schedule: entry.schedule } : {}),
    },
  };
}

/** Kept for compatibility with the #237 import sites — the interval helper
 *  now computes REAL numbers (the stub that returned {0,0,0,0} is gone). */
export function previewIntervals(
  schedule: NonNullable<Parameters<typeof resolveVocabSrsCard>[0]['schedule']>,
  profile?: FsrsProfile | null,
  now: Date = new Date(),
): Record<'again' | 'hard' | 'good' | 'easy', number> | null {
  return previewKanaSrsIntervals(schedule, now, profile ?? null);
}

/** The speaking facet's content gate (§۴): a word earns the speaking cycle
 *  ONLY when its own INDEPENDENT audio exists in the DD-119 registry — a
 *  sentence/conversation audio never stands in for the word (honest-absent). */
export function vocabWordAudioAvailable(wordId: string): boolean {
  const found = WORDS_BY_ID.get(wordId);
  if (!found) return false;
  const audioEntry = wordAudioEntry(found.word.wordAudio ?? found.word.id);
  return !!audioEntry?.path?.opus;
}

/** REVIEW-STABILITY §3: the word's canonical content (term + reading sources)
 *  for surfaces that resolve the display form THEMSELVES (the Library's
 *  personalized titles). Null when the wordId is not in the content registry. */
export function vocabWordContent(wordId: string): { term: string; readingKana: string; termFurigana?: string } | null {
  const found = WORDS_BY_ID.get(wordId);
  if (!found) return null;
  const { word } = found;
  return {
    term: word.term,
    readingKana: word.readingKana,
    ...(word.termFurigana ? { termFurigana: word.termFurigana } : {}),
  };
}
