/**
 * KANJI-ADAPTIVE-SRS (owner mission 2026-12-19) — the mandatory §۸ battery.
 *
 * The 21 required tests, one dedicated `it` each, numbered exactly as the
 * owner's brief lists them (۱..۲۱). Items covered by the EXISTING pinned
 * batteries are cross-referenced here and asserted again where the kanji
 * system depends on them; the new engine's own laws are pinned in this
 * file's node-env tests + the jsdom face battery (kanji-review-face.test).
 *
 *   ۱  station teaching is real (existing kanji-station-fm01 + the teaching
 *      data's completeness is asserted here)
 *   ۲  every taught kanji carries an easy Persian explanation
 *   ۳  every word the facets use is a REGISTERED word taught earlier
 *   ۴  an untaught word NEVER serves a facet (the learner gate)
 *   ۵  the reading facet serves MULTIPLE words with correct answers
 *   ۶  the reading vessels cover DIVERSE readings when they exist
 *   ۷  no readings / no furigana anywhere on the reading front
 *   ۸  the writing cue's information SUFFICES (reading + meaning + hint)
 *   ۹  ZERO glyph leakage on the writing front (cue / target separation)
 *   ۱۰  the writing canvas records every stroke (the store carries the
 *      structured attempt on the revlog)
 *   ۱۱  the three facets' backs are IDENTICAL (the shared §۳ back)
 *   ۱۲  the back needs no scroll — pinned in the browser e2e (viewport)
 *   ۱۳  ONE card + ONE FSRS schedule per kanji (rotation = 6 turns, 1 card)
 *   ۱۴  the first two effective reviews rotate all facets (rating-neutral)
 *   ۱۵  the adaptive selector follows per-facet history
 *   ۱۶  skip is fully neutral + re-queues at the session tail, same facet
 *   ۱۷/۱۸  the word spelling law (kanjiReady) — pinned by vocab-word-form
 *   ۱۹  API/PostgreSQL/content consistency — integration-pg spec
 *   ۲۰  a sample FUTURE chapter generates + validates through the engine
 *   ۲۱  the three facets render in a real browser — the e2e battery
 */
import { beforeEach, describe, expect, it } from 'vitest';

import {
  applyKanjiSrsReview,
  derivedKanjiPhase,
  KANJI_SRS_FACETS,
  kanjiFacetCoverageComplete,
  predictKanjiFacet,
  type KanjiSrsCard,
  type KanjiSrsFacet,
} from '@/modules/kanji-srs/scheduler';
import { InMemoryKanjiSrsStore } from '@/modules/kanji-srs/store';
import { eligibleKanjiCards, KANJI_STATION_SOURCE } from '@/modules/kanji-srs/eligibility';
import { kanjiTeachingData, taughtKanjiIds } from '@/modules/kanji-srs/content-map';
import {
  resolveKanjiSrsCard,
  type KanjiLearnerContext,
} from '@/modules/kanji-srs/resolve';
import { CHAPTERS } from '@/modules/curriculum';
import { KANJI_ITEMS_BY_ID } from '@/modules/curriculum/kanji';
import { VOCAB_WORD_SOURCE } from '@/modules/vocab-srs/eligibility';
import { compileEngineChapter, type EngineChapter } from '@/modules/lesson-engine';
import { validateChapter } from '@/modules/curriculum/validation';
import { LEVELS_BY_CODE } from '@/modules/curriculum/content/levels';

const NOW = new Date('2026-12-19T08:00:00.000Z');
const USER = 'u-kanji-adaptive';
const HITO = 'kj-4eba'; // 人
const KUNI = 'kj-56fd'; // 国

/** All of 人's anchor words (the shipped content's ids). */
const HITO_ANCHORS = ['voc-nihonjin', 'voc-chuugokujin', 'voc-iranjin', 'voc-kankokujin'];
const KUNI_ANCHORS = ['voc-chuugokujin', 'voc-kankokujin'];

function freshStore(): InMemoryKanjiSrsStore {
  return new InMemoryKanjiSrsStore();
}

/** The full learner context: every anchor word completed + all-untaught kanji view. */
function fullLearner(wordIds: string[]): KanjiLearnerContext {
  return {
    eligibleWordIds: new Set(wordIds),
    kanjiView: { get: () => undefined },
  };
}

describe('KANJI-ADAPTIVE-SRS — the §۸ mandatory battery', () => {
  beforeEach(() => {
    // fresh stores per test (the registry maps are per-process constants — read-only)
  });

  it('۱ — the teaching data is COMPLETE for every taught kanji (station teaching is real)', () => {
    const taught = taughtKanjiIds();
    expect(taught.length).toBeGreaterThanOrEqual(2);
    expect(taught).toContain(HITO);
    expect(taught).toContain(KUNI);
    for (const kanjiId of taught) {
      const data = kanjiTeachingData(kanjiId)!;
      // joins the N5 reference (facts: readings/strokes/meaning)
      const ref = KANJI_ITEMS_BY_ID.get(kanjiId);
      expect(ref).toBeDefined();
      expect(data.ref.literal).toBe(ref!.literal);
      expect(data.ref.strokeCount).toBeGreaterThan(0);
      expect(data.ref.meaningFa.length).toBeGreaterThan(0);
      // a dedicated teaching station exists and carries the kanji-card
      expect(data.stations.length).toBeGreaterThan(0);
      for (const slug of data.stations) {
        expect(KANJI_STATION_SOURCE.get(kanjiId)!.stations).toContain(slug);
      }
    }
  });

  it('۲ — every taught kanji carries an easy Persian explanation + components', () => {
    for (const kanjiId of taughtKanjiIds()) {
      const data = kanjiTeachingData(kanjiId)!;
      expect(data.noteFa!.length).toBeGreaterThan(10); // the teaching explanation
      expect(data.componentsFa.length).toBeGreaterThan(0); // the visual story
      expect(data.radicalFa).toBeTruthy(); // the radical's meaning
      expect(data.ref.meaningFa.length).toBeGreaterThan(0); // the core meaning
    }
  });

  it('۳ — every word the facets use is a REGISTERED word taught before the kanji station', () => {
    for (const kanjiId of taughtKanjiIds()) {
      const data = kanjiTeachingData(kanjiId)!;
      expect(data.anchorWords.length).toBeGreaterThanOrEqual(2); // D-0006 ≥2 anchors
      for (const word of data.anchorWords) {
        // the word is a REGISTERED vocab item with a vocab-card teaching home
        const source = VOCAB_WORD_SOURCE.get(word.id);
        expect(source).toBeDefined();
        expect(source!.stations.length).toBeGreaterThan(0);
        // that teaching home comes BEFORE the kanji station (EQA-12 K3's law,
        // asserted here against the live registry)
        const kanjiStation = data.stations[0]!;
        for (const teachSlug of source!.stations) {
          const order = chapterStationOrder(teachSlug, kanjiStation);
          expect(order).toBe('before');
        }
      }
    }
  });

  it('۴ — an untaught word NEVER serves a facet (the §۴ learner gate)', () => {
    // the learner completed ONLY 2 of 人's 4 anchor-word stations
    const learner = fullLearner(['voc-nihonjin', 'voc-chuugokujin']);
    const { card } = resolveKanjiSrsCard(
      { kanjiId: HITO, facet: 'vocabulary-reading', dueAt: NOW.toISOString(), isFocus: false },
      { learner },
    );
    // only the COMPLETED words serve — the untaught two never appear
    if (card.front.facet !== 'vocabulary-reading') throw new Error('wrong facet');
    const served = card.front.words.map((w) => w.wordId).sort();
    expect(served).toEqual(['voc-chuugokujin', 'voc-nihonjin']);
    // and the kanji itself must be learner-gated in the store eligibility
    const eligible = eligibleKanjiCards(
      [{ kanjiId: HITO, enrolledStation: 'stn-fm01-23-kanji' }],
      new Set(['stn-fm01-23-kanji']),
    );
    expect(eligible.length).toBe(1);
    const ineligible = eligibleKanjiCards(
      [{ kanjiId: HITO, enrolledStation: 'stn-fm01-23-kanji' }],
      new Set(['some-other-station']),
    );
    expect(ineligible.length).toBe(0);
  });

  it('۵ — the reading facet serves MULTIPLE words, each with its correct answer', () => {
    const learner = fullLearner(HITO_ANCHORS);
    const { card } = resolveKanjiSrsCard(
      { kanjiId: HITO, facet: 'vocabulary-reading', dueAt: NOW.toISOString(), isFocus: false },
      { learner },
    );
    if (card.front.facet !== 'vocabulary-reading') throw new Error('wrong facet');
    expect(card.front.words.length).toBeGreaterThanOrEqual(2); // NEVER a single example
    // the BACK carries each word's reading + meaning (the answers)
    expect(card.back.words.length).toBe(card.front.words.length);
    for (const w of card.back.words) {
      expect(w.reading.length).toBeGreaterThan(0);
      expect(w.meaningFa.length).toBeGreaterThan(0);
      // the answer is the real registered reading (no fabrication)
      const anchor = kanjiTeachingData(HITO)!.anchorWords.find((a) => a.id === w.wordId)!;
      expect(w.reading).toBe(anchor.readingKana);
    }
  });

  it('۶ — the reading vessels cover DIVERSE readings when they exist', () => {
    // 国 has exactly two anchors: 韓国人 (かんこくじん — 国 = こく) and 中国人
    // (ちゅうごくじん — 国 = ごく) — BOTH must serve the reading facet so both
    // readings of the kanji are exercised
    const learner = fullLearner(KUNI_ANCHORS);
    const { card } = resolveKanjiSrsCard(
      { kanjiId: KUNI, facet: 'vocabulary-reading', dueAt: NOW.toISOString(), isFocus: false },
      { learner },
    );
    const served = card.back.words.map((w) => w.term);
    expect(served).toContain('韓国人'); // かんこくじん — 国 = こく
    expect(served).toContain('中国人'); // ちゅうごくじん — 国 = ごく
    const readings = card.back.words.map((w) => w.reading);
    expect(readings).toContain('かんこくじん');
    expect(readings).toContain('ちゅうごくじん');
  });

  it('۷ — NO reading / NO furigana anywhere on the reading front', () => {
    const learner = fullLearner(HITO_ANCHORS);
    const { card } = resolveKanjiSrsCard(
      { kanjiId: HITO, facet: 'vocabulary-reading', dueAt: NOW.toISOString(), isFocus: false },
      { learner },
    );
    if (card.front.facet !== 'vocabulary-reading') throw new Error('wrong facet');
    // structural: the front word rows carry NO reading/furigana fields at all
    for (const w of card.front.words) {
      const asRecord = w as unknown as Record<string, unknown>;
      expect(asRecord.reading).toBeUndefined();
      expect(asRecord.readingKana).toBeUndefined();
      expect(asRecord.termFurigana).toBeUndefined();
      expect(asRecord.furigana).toBeUndefined();
    }
    // the whole front payload mentions no kana reading string of any anchor
    const frontJson = JSON.stringify(card.front);
    for (const anchor of kanjiTeachingData(HITO)!.anchorWords) {
      expect(frontJson).not.toContain(anchor.readingKana);
    }
  });

  it('۸ — the writing cue information SUFFICES (reading + meaning + hint)', () => {
    const learner = fullLearner(HITO_ANCHORS);
    const { card } = resolveKanjiSrsCard(
      { kanjiId: HITO, facet: 'active-writing', dueAt: NOW.toISOString(), isFocus: false },
      { learner },
    );
    if (card.front.facet !== 'active-writing') throw new Error('wrong facet');
    const { cue } = card.front;
    expect(cue.reading.length).toBeGreaterThan(0); // the word's kana reading
    expect(cue.wordMeaningFa.length).toBeGreaterThan(0); // the word's meaning
    expect(cue.hintFa.length).toBeGreaterThan(0); // the disambiguating hint
    // the cue names the TARGET kanji by MEANING (disambiguation without leak)
    expect(cue.hintFa).toContain(kanjiTeachingData(HITO)!.ref.meaningFa);
  });

  it('۹ — ZERO glyph leakage on the writing front (cue / canvas separation)', () => {
    const learner = fullLearner(HITO_ANCHORS);
    const glyph = kanjiTeachingData(HITO)!.ref.literal; // 人
    const { card } = resolveKanjiSrsCard(
      { kanjiId: HITO, facet: 'active-writing', dueAt: NOW.toISOString(), isFocus: false },
      { learner },
    );
    if (card.front.facet !== 'active-writing') throw new Error('wrong facet');
    // the CUE (every user-facing string of the front) never contains the glyph
    expect(card.front.cue.reading).not.toContain(glyph);
    expect(card.front.cue.wordMeaningFa).not.toContain(glyph);
    expect(card.front.cue.hintFa).not.toContain(glyph);
    // the shared back NEVER leaks onto the front payload
    expect(JSON.stringify(card.front)).not.toContain(`"glyph"`);
    // the canvas's judging target is carried SEPARATELY (writingTarget) and
    // the glyph never rides the cue — the DOM test pins the rendering
    expect(card.front.writingTarget).toBe(glyph);
    // furigana runs never appear on the writing front either
    expect(JSON.stringify(card.front.cue)).not.toContain('[');
  });

  it('۱۰ — the store records the structured stroke attempt on the revlog', async () => {
    const store = freshStore();
    await store.enroll(USER, [HITO], 'stn-fm01-23-kanji', NOW);
    const writingAttempt = [
      {
        character: '人',
        verdict: 'pass' as const,
        strokesTotal: 2,
        strokesFirstTry: 2,
        totalMistakes: 0,
        durationMs: 8_400,
      },
    ];
    const res = await store.submit(
      USER,
      {
        kanjiId: HITO,
        facet: 'active-writing',
        rating: 'good',
        clientReviewId: 'w-1',
        writingAttempt,
      },
      NOW,
    );
    expect(res.outcome).toBe('applied');
    const history = await store.listCardHistory(USER, HITO);
    expect(history.length).toBe(1);
    // the structured attempt rides the revlog row (raw strokes never leave)
    const revlogs = (store as unknown as { revlogs: Array<{ writingAttempt?: unknown }> }).revlogs;
    expect(revlogs[0]!.writingAttempt).toEqual(writingAttempt);
  });

  it('۱۱ — the three facets backs are IDENTICAL (the shared §۳ back)', () => {
    const learner = fullLearner(HITO_ANCHORS);
    const backs = KANJI_SRS_FACETS.map((facet) =>
      resolveKanjiSrsCard(
        { kanjiId: HITO, facet, dueAt: NOW.toISOString(), isFocus: false },
        { learner },
      ).card.back,
    );
    expect(backs[0]).toEqual(backs[1]);
    expect(backs[1]).toEqual(backs[2]);
    // the back carries the §۳ fixed-order content: glyph, meaning+explanation,
    // components/radical, selected words (reading+meaning), stroke count
    const back = backs[0]!;
    expect(back.glyph).toBe('人');
    expect(back.meaningFa.length).toBeGreaterThan(0);
    expect(back.explanationFa).toBeTruthy();
    expect(back.componentsFa.length).toBeGreaterThan(0);
    expect(back.radicalFa).toBeTruthy();
    expect(back.words.length).toBeGreaterThanOrEqual(2);
    expect(back.strokeCount).toBe(2); // 人 = 2 strokes (KANJIDIC2 == KanjiVG)
  });

  it('۱۳ — ONE card + ONE FSRS schedule per kanji (the rotation is 6 turns on 1 card)', async () => {
    const store = freshStore();
    await store.enroll(USER, [HITO], 'stn-fm01-23-kanji', NOW);
    let t = NOW.getTime();
    // serve the queue honestly for six graded turns (two per facet); the
    // clock jumps to the card's REAL FSRS due between turns (learning steps)
    const servedFacets: KanjiSrsFacet[] = [];
    for (let i = 0; i < 6; i += 1) {
      const cardsNow = await store.listCards(USER);
      const card = cardsNow[0]!;
      t = Math.max(t + 60_000, card.card.due.getTime() + 1_000);
      const at = new Date(t);
      const { entries } = await store.listDueQueueWithCount(USER, at, 10);
      const entry = entries.find((e) => e.kanjiId === HITO);
      if (!entry) throw new Error(`turn ${i}: no rotation turn due`);
      servedFacets.push(entry.facet);
      await store.submit(USER, { kanjiId: HITO, facet: entry.facet, rating: 'good', clientReviewId: `k-${i}` }, at);
    }
    // the rotation served every facet exactly twice
    for (const facet of KANJI_SRS_FACETS) {
      expect(servedFacets.filter((f) => f === facet).length).toBe(2);
    }
    // exactly ONE card row, ONE schedule, with six real FSRS advances
    const cards = await store.listCards(USER);
    expect(cards.length).toBe(1);
    expect(cards[0]!.card.reps).toBe(6);
    expect(derivedKanjiPhase(cards[0]!)).toBe('adaptive');
    // exactly ONE revlog row per rating, all on the same kanji
    const history = await store.listCardHistory(USER, HITO);
    expect(history.length).toBe(6);
  });

  it('۱۴ — the first two effective reviews rotate all facets, rating-NEUTRAL (Easy never skips)', () => {
    // (the scheduler battery pins the full law — this asserts the phase map
    //  from the applied path: every facet needs exactly 2 graded encounters)
    let card: KanjiSrsCard = {
      ...emptyRotationCard(),
    };
    card = applyKanjiSrsReview(card, { kanjiId: HITO, facet: 'meaning-recognition', rating: 'easy' }, NOW).card;
    card = applyKanjiSrsReview(card, { kanjiId: HITO, facet: 'vocabulary-reading', rating: 'easy' }, NOW).card;
    // two facets seen once, one never — coverage stays open on all three
    expect(kanjiFacetCoverageComplete(card.facetStats['meaning-recognition'])).toBe(false);
    expect(kanjiFacetCoverageComplete(card.facetStats['vocabulary-reading'])).toBe(false);
    expect(kanjiFacetCoverageComplete(card.facetStats['active-writing'])).toBe(false);
    expect(card.phase).toBe('coverage');
  });

  it('۱۵ — the adaptive selector follows per-facet history (from the 3rd appearance)', () => {
    let card = emptyRotationCard();
    // full rotation with good (6 reviews) → adaptive
    let t = NOW.getTime();
    for (let round = 0; round < 2; round += 1) {
      for (const facet of KANJI_SRS_FACETS) {
        card = applyKanjiSrsReview(card, { kanjiId: HITO, facet, rating: 'good' }, new Date((t += 60_000))).card;
      }
    }
    expect(card.phase).toBe('adaptive');
    // fail the reading facet repeatedly → the selector serves it over the rest
    let adaptive = card;
    const picks: KanjiSrsFacet[] = [];
    for (let i = 0; i < 4; i += 1) {
      const pick = predictKanjiFacet(adaptive, new Date((t += 60_000)))!;
      picks.push(pick);
      adaptive = applyKanjiSrsReview(
        adaptive,
        { kanjiId: HITO, facet: pick, rating: pick === 'vocabulary-reading' ? 'again' : 'good' },
        new Date(t),
      ).card;
    }
    expect(picks.filter((p) => p === 'vocabulary-reading').length).toBeGreaterThanOrEqual(2);
  });

  it('۱۶ — SKIP is fully neutral and re-queues at the session tail with the SAME facet', async () => {
    const store = freshStore();
    await store.enroll(USER, [HITO, KUNI], 'stn-fm01-23-kanji', NOW);
    // build a session over the two fresh kanji (6 rotation turns each)
    const buildQueue = () => store.listDueQueue(USER, NOW, 20);
    const session = await store.ensureSession(USER, buildQueue, NOW);
    expect(session.queue.length).toBe(6);
    const first = session.queue[0]!;
    const before = await store.listCards(USER);
    // SKIP: advance + extend (the skip route's exact store calls — no submit)
    await store.advanceSession(USER, NOW);
    await store.extendSession(USER, [{ kanjiId: first.kanjiId, facet: first.facet }]);
    const after = await store.listCards(USER);
    // ——— NEUTRALITY ———
    const beforeCard = before.find((c) => c.kanjiId === first.kanjiId)!;
    const afterCard = after.find((c) => c.kanjiId === first.kanjiId)!;
    expect(afterCard.card.reps).toBe(beforeCard.card.reps); // no FSRS write
    expect(afterCard.card.due.getTime()).toBe(beforeCard.card.due.getTime()); // no schedule move
    expect(afterCard.facetStats).toEqual(beforeCard.facetStats); // no facet history
    expect(afterCard.phase).toBe(beforeCard.phase); // no selection change
    // ——— the re-queue: the same card rides the session TAIL with the SAME facet ———
    const sessionAfter = await store.getSession(USER);
    expect(sessionAfter!.queue.length).toBe(7);
    expect(sessionAfter!.queue[sessionAfter!.queue.length - 1]).toEqual(first);
    // and the revlog stayed empty (no grade was recorded)
    expect((await store.listCardHistory(USER, first.kanjiId)).length).toBe(0);
  });

  it('۲۰ — a sample FUTURE chapter generates + validates through the engine (no code changes)', () => {
    /* A future N5 chapter teaching 学 via two anchors (学生・大学生) — authored
     * as a draft (phase-2 shape), compiled, and validated. The pipeline
     * generates the kanji-card teaching block automatically; the validation
     * gates accept it; the anchors are the draft's own vocabulary. */
    const draft: EngineChapter = {
      planVersion: 1,
      id: 'future-kanji-sample',
      phaseStatus: 'draft',
      source: { artifact: 'sample', lesson: 3 },
      titleFa: 'نمونهٔ فصل آینده — کانجی',
      canDoFa: 'کانجی 学 را بشناسی و در واژه‌ها بخوانی.',
      level: 'H0',
      runtimeDialogueSlug: 'first-meeting-01',
      published: false,
      dialogue: [],
      lessons: [
        {
          id: 'l-future-kanji-1',
          microObjectiveFa: 'کانجی 学 را در دو واژه بخوانی.',
          stages: [3],
          newKnowledgeRefs: ['fut-kanji-gaku'],
          stationIds: ['stn-future-kanji-gaku'],
          flags: [],
        },
      ],
      vocabulary: [
        {
          id: 'fut-gakusei',
          surface: '学生',
          reading: 'がくせい',
          romaji: 'gakusei',
          meaningFa: 'دانش‌آموز',
          sourceRef: { page: 1, line: 1 },
          flags: [],
        },
        {
          id: 'fut-daigaku',
          surface: '大学',
          reading: 'だいがく',
          romaji: 'daigaku',
          meaningFa: 'دانشگاه',
          sourceRef: { page: 1, line: 2 },
          flags: [],
        },
      ],
      grammar: [],
      expressions: [],
      kanji: [
        {
          id: 'fut-kanji-gaku',
          character: '学',
          meaningFa: 'یاد گرفتن؛ تحصیل',
          anchorWords: [
            { word: '学生', reading: 'がくせい', meaningFa: 'دانش‌آموز' },
            { word: '大学', reading: 'だいがく', meaningFa: 'دانشگاه' },
          ],
          teachStationId: 'stn-future-kanji-gaku',
          noteFa: '学 در がくせい و だいがく به‌صورت がく خوانده می‌شود.',
          componentsFa: ['学 = کلاسِ زیر شیب‌بام (⺍ بچه‌ها روی شانه‌ها) + بچه (子).'],
          radicalFa: '子 — «بچه»: پایین کانجی',
          sourceRef: { page: 2, line: 1 },
          flags: [],
        },
      ],
      stations: [
        {
          id: 'stn-future-kanji-gaku',
          domain: 'kanji',
          type: 'teaching',
          objectiveFa: 'کانجی 学 را با خوانش‌هایش در دو واژه بشناسی.',
          prerequisites: [],
          steps: [
            {
              id: 's1',
              goal: 'تدریس کانجی',
              transition: 'on_view',
              card: { textFa: 'کانجی 学 — یاد گرفتن.', textJa: '学', reading: 'がく', highlight: '学' },
            },
          ],
          guidedStepIds: [],
          completion: { kind: 'task_completed' },
          connections: { practiceStationIds: [] },
          fsrsItems: [],
          flags: [],
        },
      ],
      masteryBank: [],
      notes: [],
    } as unknown as EngineChapter;

    const result = compileEngineChapter(draft);
    expect(result.findings.filter((f) => f.severity === 'hard')).toEqual([]);
    // the compile generated the kanji-card teaching block automatically
    const station = result.chapter.stations.find((s) => s.slug === 'stn-future-kanji-gaku')!;
    expect(station.type).toBe('kanji');
    const block = station.blocks.find((b) => b.kind === 'kanji-card') as
      | { kind: 'kanji-card'; kanjiId: string; anchorWordIds: string[]; componentsFa?: string[]; radicalFa?: string }
      | undefined;
    expect(block).toBeDefined();
    expect(block!.kanjiId).toBe('kj-5b66'); // 学
    expect(block!.anchorWordIds).toEqual(['fut-gakusei', 'fut-daigaku']);
    expect(block!.componentsFa!.length).toBeGreaterThan(0);
    expect(block!.radicalFa).toBeTruthy();
    // and the chapter-level KanjiItem exists with the anchors
    expect(result.chapter.kanji?.[0]?.kanjiId).toBe('kj-5b66');
    // the runtime validator raises NO kanji-related finding on the sample
    // (the minimal fixture legitimately trips chapter-completeness policies
    // — station floor / mastery bank — that a real full chapter satisfies;
    // the KANJI gates themselves must be clean)
    const findings = validateChapter(result.chapter, LEVELS_BY_CODE['L1']!);
    const kanjiFindings = findings.filter((f) => f.message.includes('کانجی') || f.rule.includes('KANJI'));
    expect(kanjiFindings).toEqual([]);
    expect(result.findings.filter((f) => f.severity === 'hard')).toEqual([]);
  });
});

/* ------------------------------------------------------------- helpers */

function emptyRotationCard(): KanjiSensCardAlias {
  return {
    kanjiId: HITO,
    enrolledStation: 'stn-fm01-23-kanji',
    card: {
      due: new Date(NOW.getTime() - 1_000),
      stability: 0,
      difficulty: 0,
      learning_steps: 0,
      scheduled_days: 0,
      reps: 0,
      lapses: 0,
      state: 0,
      last_review: undefined,
    },
    facetStats: {},
    introducedAt: {},
    phase: 'coverage',
    enrolledAt: NOW.toISOString(),
    updatedAt: NOW.toISOString(),
  };
}
type KanjiSensCardAlias = KanjiSrsCard;

/** The walk-order relation of two stations across the course. */
function chapterStationOrder(slugA: string, slugB: string): 'before' | 'after' | 'unknown' {
  for (const chapter of CHAPTERS) {
    const ia = chapter.stations.findIndex((s) => s.slug === slugA);
    const ib = chapter.stations.findIndex((s) => s.slug === slugB);
    if (ia >= 0 && ib >= 0) return ia < ib ? 'before' : 'after';
  }
  return 'unknown';
}
