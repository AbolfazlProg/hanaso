/**
 * HANASO — THE LIBRARY CATEGORY REGISTRY (pre-release fix 2026-12-19).
 *
 * ONE source of truth for the Card Repository (/library):
 *  - the tab list is DERIVED from the real review engines (every category
 *    that has a store + a resolver renders a tab with its TRUE card count —
 *    the hardcoded "به‌زودی" tabs are gone);
 *  - «به‌زودی» remains reserved for a category that is genuinely not
 *    implemented (none today — adding a future review engine means adding
 *    ONE entry here, and the tabs/counts/lists follow with no other UI
 *    edit);
 *  - the counts come from the SAME stores Review All reads (never a
 *    parallel counter);
 *  - the category keys ARE the Review Engine's own (unified-queue's
 *    categories), so the Repository, Review All and the filtered views can
 *    never disagree.
 *
 * The kana/vocab tabs keep their rich browse components (history, the real
 * runner previews); kanji/grammar/idiom/phrases render through the shared
 * GENERIC list below (search + state filter + per-facet front/back
 * previews) — one list, every engine.
 */
import { CHAPTERS } from '@/modules/curriculum';
import type { IdiomItem } from '@/modules/curriculum/types';
import {
  getFsrsReviewStore,
  getGrammarSrsStore,
  getIdiomSrsStore,
  getKanaSrsStore,
  getKanjiSrsStore,
  getVocabSrsStore,
} from '@/lib/poc/stores';
import { KANJI_SRS_MODE_LABELS_FA, KANJI_SRS_MODES, predictNextKanjiFacet } from '@/modules/kanji-srs/scheduler';
import { validKanjiModesForId, resolveKanjiSrsCard } from '@/modules/kanji-srs/resolve';
import { KANJI_ITEMS_BY_ID } from '@/modules/curriculum/kanji';
import { GRAMMAR_SRS_MODE_LABELS_FA, GRAMMAR_SRS_MODES, predictNextGrammarMode } from '@/modules/grammar-srs/scheduler';
import { resolveGrammarSrsCard, validGrammarModesForId } from '@/modules/grammar-srs/resolve';
import { IDIOM_SRS_MODE_LABELS_FA, IDIOM_SRS_MODES, predictNextIdiomMode } from '@/modules/idiom-srs/scheduler';
import { resolveIdiomSrsCard, validIdiomModesForId } from '@/modules/idiom-srs/resolve';
import { resolveReviewCard } from '@/modules/fsrs/item-registry';
import type { Card } from '@/modules/fsrs';
import { resolveWordDisplayForm } from '@/modules/vocab-srs/word-form';
import { loadVocabLearnerKanji } from '@/modules/vocab-srs/learner-view';
import { fa } from '@/messages/fa';

/** The Repository's tab keys — the review engines' own categories. CP8
 *  (the two-label law): the `phrases` tab is GONE — its legacy rows split
 *  by the item's own law (single-word → واژه rides with the vocab tab's
 *  lesson-word section; multi-word + dialogue lines → اصطلاح, the idiom
 *  tab's rows). */
export type LibraryTabKey = 'kana' | 'vocab' | 'kanji' | 'grammar' | 'idiom';

/** The ONE place a future review engine registers its library presence. */
export const LIBRARY_TABS: ReadonlyArray<{
  key: LibraryTabKey;
  label: string;
  /** The rich per-engine browse components (kana/vocab) vs the shared list. */
  rich: boolean;
}> = [
  { key: 'kana', label: fa.library.tabKana, rich: true },
  { key: 'vocab', label: fa.library.tabVocab, rich: true },
  { key: 'kanji', label: fa.library.tabKanji, rich: false },
  { key: 'grammar', label: fa.library.tabGrammar, rich: false },
  { key: 'idiom', label: fa.library.tabIdiom, rich: false },
];

/** One browse row of the generic list (kanji/grammar/idiom/phrases). */
export interface GenericLibraryItem {
  id: string;
  category: LibraryTabKey;
  /** The item's identity: the kanji literal / the grammar pattern / the
   *  idiom expression / the phrase term. */
  title: string;
  /** The Persian essence: the kanji meaning / the pattern's function / the
   *  idiom's meaning / the phrase's function. */
  subtitle: string;
  /** The full kana reading, when the item carries one. */
  reading?: string;
  /** The chapter whose content carries the item (provenance). */
  chapter: string;
  state: number;
  stateLabel: string;
  dueAt: string;
  reps: number;
  enrolledStation: string | null;
  facets: Array<{ key: string; label: string; introduced: boolean; isFocus: boolean }>;
  /** Per-facet text previews: what the front asks + what the back answers. */
  previews: Record<string, { front: string; back: string }>;
}

export interface LibraryCategoryData {
  key: LibraryTabKey;
  label: string;
  /** The TRUE card count from the engine's own store. */
  count: number;
  items: GenericLibraryItem[];
}

const stateLabelOf = (state: number): string =>
  state === 0 ? 'تازه' : state === 1 ? 'در حال یادگیری' : state === 3 ? 'بازآموزی' : 'تثبیت‌شده';

const scheduleOf = (card: Card) => ({
  state: Number(card.state),
  stability: card.stability,
  difficulty: card.difficulty,
  due: card.due,
  ...(card.last_review ? { last_review: card.last_review } : {}),
  reps: card.reps,
  lapses: card.lapses,
});

/** The chapter that carries an item (registry provenance for the rows). */
const chapterOfGrammar = (() => {
  const map = new Map<string, string>();
  for (const ch of CHAPTERS) for (const g of ch.grammar) map.set(g.id, ch.slug);
  return (id: string) => map.get(id) ?? '';
})();
const chapterOfIdiom = (() => {
  const map = new Map<string, string>();
  for (const ch of CHAPTERS) for (const i of ch.idioms ?? []) map.set(i.id, ch.slug);
  return (id: string) => map.get(id) ?? '';
})();
const idiomById = (() => {
  const map = new Map<string, IdiomItem>();
  for (const ch of CHAPTERS) for (const i of ch.idioms ?? []) map.set(i.id, i);
  return map;
})();

/** The word-display law applied to a row title (server-resolved — the same
 * law the vocab rows follow): the kana form while any kanji of the term is
 * untaught, the kanji form after. A term with no reading keeps its own form
 * (the law's no-reading branch). */
function lawTitleOf(
  term: string,
  reading: string | undefined,
  learnerKanji: Awaited<ReturnType<typeof loadVocabLearnerKanji>>,
): string {
  try {
    return resolveWordDisplayForm(term, reading ?? '', learnerKanji).form;
  } catch {
    return term;
  }
}

async function loadKanji(learnerId: string): Promise<GenericLibraryItem[]> {
  const cards = await getKanjiSrsStore().listCards(learnerId);
  const now = new Date();
  return cards.map((card) => {
    const valid = validKanjiModesForId(card.kanjiId);
    const focus = predictNextKanjiFacet(card, now);
    const previews: Record<string, { front: string; back: string }> = {};
    for (const mode of valid) {
      const dto = resolveKanjiSrsCard(card.kanjiId, mode, { schedule: scheduleOf(card.card), now });
      previews[mode] =
        mode === 'meaning'
          ? { front: `${dto.literal} — این کانجی چه مفهومی دارد؟`, back: dto.conceptFa ?? dto.meaningFa ?? '' }
          : mode === 'reading'
            ? {
                front: `خوانش این واژه‌ها را از حافظه بگو: ${(dto.readingWords ?? []).map((w) => w.term).join(' · ')}`,
                back: (dto.readingWords ?? []).map((w) => `${w.term} = ${w.readingKana}`).join(' · '),
              }
            : {
                front: `کانجی مشترک این سرنخ‌ها را بنویس: ${(dto.writingClues ?? [])
                  .map((c) => `${c.kana} (${c.meaningFa})`)
                  .join(' · ')}`,
                back: dto.literal,
              };
    }
    const ref = KANJI_ITEMS_BY_ID.get(card.kanjiId);
    return {
      id: card.kanjiId,
      category: 'kanji' as const,
      title: ref?.literal ?? card.kanjiId,
      subtitle: ref?.meaningFa ?? '',
      chapter: 'first-meeting-01',
      state: Number(card.card.state),
      stateLabel: stateLabelOf(Number(card.card.state)),
      dueAt: card.card.due.toISOString(),
      reps: card.card.reps,
      enrolledStation: card.enrolledStation,
      facets: KANJI_SRS_MODES.map((mode) => ({
        key: mode,
        label: KANJI_SRS_MODE_LABELS_FA[mode],
        introduced: valid.includes(mode),
        isFocus: focus === mode,
      })),
      previews,
    };
  });
}

async function loadGrammar(learnerId: string): Promise<GenericLibraryItem[]> {
  const [cards, learnerKanji] = await Promise.all([
    getGrammarSrsStore().listCards(learnerId),
    loadVocabLearnerKanji(learnerId),
  ]);
  const now = new Date();
  return cards.map((card) => {
    const valid = validGrammarModesForId(card.grammarId);
    const focus = predictNextGrammarMode(card, now);
    const previews: Record<string, { front: string; back: string }> = {};
    for (const mode of valid) {
      const dto = resolveGrammarSrsCard(card.grammarId, mode, { schedule: scheduleOf(card.card), now });
      previews[mode] =
        mode === 'recall'
          ? { front: dto.recallPromptFa ?? dto.titleFa, back: dto.pattern }
          : mode === 'translation'
            ? { front: dto.translation?.fa ?? '', back: dto.translation?.ja ?? dto.pattern }
            : { front: dto.fillBlank?.template ?? '', back: `${dto.fillBlank?.answer ?? ''} (${dto.pattern})` };
    }
    return {
      id: card.grammarId,
      category: 'grammar' as const,
      title: lawTitleOf(resolveGrammarSrsCard(card.grammarId, 'recall', { now }).pattern, undefined, learnerKanji),
      subtitle: resolveGrammarSrsCard(card.grammarId, 'recall', { now }).titleFa,
      chapter: chapterOfGrammar(card.grammarId),
      state: Number(card.card.state),
      stateLabel: stateLabelOf(Number(card.card.state)),
      dueAt: card.card.due.toISOString(),
      reps: card.card.reps,
      enrolledStation: card.enrolledStation,
      facets: GRAMMAR_SRS_MODES.map((mode) => ({
        key: mode,
        label: GRAMMAR_SRS_MODE_LABELS_FA[mode],
        introduced: valid.includes(mode),
        isFocus: focus === mode,
      })),
      previews,
    };
  });
}

async function loadIdioms(learnerId: string): Promise<GenericLibraryItem[]> {
  const [cards, learnerKanji] = await Promise.all([
    getIdiomSrsStore().listCards(learnerId),
    loadVocabLearnerKanji(learnerId),
  ]);
  const now = new Date();
  return cards.map((card) => {
    const valid = validIdiomModesForId(card.idiomId);
    const focus = predictNextIdiomMode(card, now);
    const content = idiomById.get(card.idiomId);
    /* THE WORD LAW — the idiom's expression is a WORD display: the row
     * title carries the law-resolved form (kana until every kanji of the
     * expression is taught — e.g. 一石二鳥 reads いっせきにちょう first). */
    const displayExpression = content
      ? lawTitleOf(content.expressionJa, content.readingKana, learnerKanji)
      : card.idiomId;
    const previews: Record<string, { front: string; back: string }> = {};
    for (const mode of valid) {
      const dto = resolveIdiomSrsCard(card.idiomId, mode, { schedule: scheduleOf(card.card), now });
      previews[mode] =
        mode === 'ja-meaning'
          ? {
              front: `${displayExpression} (${dto.readingKana}) — این اصطلاح چه مفهومی دارد؟`,
              back: dto.meaningFa,
            }
          : { front: dto.promptFa ?? '', back: `${displayExpression} (${dto.readingKana})` };
    }
    return {
      id: card.idiomId,
      category: 'idiom' as const,
      title: displayExpression,
      subtitle: content?.meaningFa ?? '',
      reading: content?.readingKana,
      chapter: chapterOfIdiom(card.idiomId),
      state: Number(card.card.state),
      stateLabel: stateLabelOf(Number(card.card.state)),
      dueAt: card.card.due.toISOString(),
      reps: card.card.reps,
      enrolledStation: card.enrolledStation,
      facets: IDIOM_SRS_MODES.map((mode) => ({
        key: mode,
        label: IDIOM_SRS_MODE_LABELS_FA[mode],
        introduced: valid.includes(mode),
        isFocus: focus === mode,
      })),
      previews,
    };
  });
}

/** The legacy expression/sentence cards (chrk / s-line) — CP8: split by the
 *  two-label law. Multi-word expressions + dialogue lines join the IDIOM
 *  rows; single-word ones (はい) are واژه — the vocab tab's lesson-word
 *  section (fa.library.lessonWords* labels). */
async function loadLegacyExpressionRows(learnerId: string): Promise<{
  words: GenericLibraryItem[];
  idioms: GenericLibraryItem[];
}> {
  const [cards, learnerKanji] = await Promise.all([
    getFsrsReviewStore().listCards(learnerId),
    loadVocabLearnerKanji(learnerId),
  ]);
  const words: GenericLibraryItem[] = [];
  const idioms: GenericLibraryItem[] = [];
  for (const c of cards) {
    if (c.kind !== 'chrk' && c.kind !== 's-line') continue;
    const resolved = resolveReviewCard(c.itemId, c.kind);
    const singleWord = c.kind === 'chrk' && resolved?.term != null && !/\s/.test(resolved.term);
    const bucket = singleWord ? words : idioms;
    bucket.push({
      id: c.itemId,
      category: singleWord ? ('vocab' as const) : ('idiom' as const),
      title: lawTitleOf(resolved?.term ?? c.itemId, resolved?.readingKana, learnerKanji),
      subtitle: resolved?.meaningFa ?? '',
      reading: resolved?.readingKana,
      chapter: '',
      state: c.state,
      stateLabel: stateLabelOf(c.state),
      dueAt: c.due.toISOString(),
      reps: 0,
      enrolledStation: null,
      facets: [
        {
          key: 'expression',
          label: singleWord ? fa.library.lessonWordFacet : fa.library.lessonIdiomFacet,
          introduced: true,
          isFocus: false,
        },
      ],
      previews: {
        expression: {
          front: resolved?.term ?? c.itemId,
          back: `${resolved?.meaningFa ?? ''}${resolved?.readingKana ? ` (${resolved.readingKana})` : ''}`,
        },
      },
    });
  }
  return { words, idioms };
}

/**
 * The Repository's data — every IMPLEMENTED category with its TRUE count and
 * rows. A store failure degrades that category to an empty list (the honest
 * empty), never blocks the page.
 */
export async function loadLibraryCategories(learnerId: string): Promise<LibraryCategoryData[]> {
  const safe = async <T>(fn: () => Promise<T[]>): Promise<T[]> => {
    try {
      return await fn();
    } catch {
      return [];
    }
  };
  const [kanaCount, vocabCount, kanji, grammar, idioms, legacyRows] = await Promise.all([
    safe(() => getKanaSrsStore().listCards(learnerId)).then((c) => c.length),
    safe(() => getVocabSrsStore().listCards(learnerId)).then((c) => c.length),
    safe(() => loadKanji(learnerId)),
    safe(() => loadGrammar(learnerId)),
    safe(() => loadIdioms(learnerId)),
    loadLegacyExpressionRows(learnerId).catch(() => ({ words: [], idioms: [] })),
  ]);
  /* the idiom tab carries the engine's idioms + the multi-word legacy
   * rows; the vocab tab's COUNT carries the lesson words (its section rides
   * the tab — see the library page). */
  const idiomItems = [...idioms, ...legacyRows.idioms];
  return [
    { key: 'kana', label: fa.library.tabKana, count: kanaCount, items: [] },
    {
      key: 'vocab',
      label: fa.library.tabVocab,
      count: vocabCount + legacyRows.words.length,
      items: legacyRows.words,
    },
    { key: 'kanji', label: fa.library.tabKanji, count: kanji.length, items: kanji },
    { key: 'grammar', label: fa.library.tabGrammar, count: grammar.length, items: grammar },
    { key: 'idiom', label: fa.library.tabIdiom, count: idiomItems.length, items: idiomItems },
  ];
}
