// @vitest-environment jsdom
/**
 * THE IDIOM-SRS REGRESSION BATTERY (IDIOM-REVIEW mission 2026-12-19:
 * «یک اصطلاح، یک Review Item، دو وجه، یک FSRS» — the adaptive idiom review).
 *
 * The mission's mandatory tests:
 *   ①  future-chapter generation + import of a new idiom (the lesson-engine
 *       draft lowers the dossier verbatim AND emits the idiom-card block).
 *   ②  the two faces ask and answer correctly (the front shows ONLY its
 *       question; the answer is the back's highlighted block).
 *   ③  the two faces share ONE teaching dossier on the back.
 *   ④  the first effective reviews rotate the two faces (coverage).
 *   ⑤  after coverage, Again/Hard/Good/Easy move the served face differently.
 *   ⑥  later reviews select the weak face more often (meaning vs production).
 *   ⑦  the whole idiom carries exactly ONE FSRS schedule.
 *   ⑧  the faces never carry an independent card / queue / schedule.
 *   ⑨  a skip changes nothing and the card returns with the SAME face.
 *   ⑩  a flip / a refresh never advance the selector (purity).
 *   ⑪  Review All and the Idiom filter are the SAME engine.
 *   ⑫  the API route contract (applied / duplicate / unknown / invalid mode).
 *   ⑬  the production front leaks NEITHER the expression NOR its reading.
 *   ⑭  the dedicated teaching card renders the real dossier.
 */
import { beforeEach, describe, expect, it } from 'vitest';
import { renderToString } from 'react-dom/server';
import { parse as parseYaml } from 'yaml';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import {
  applyIdiomSrsReview,
  buildIdiomSrsQueueWithCount,
  createIdiomSrsCard,
  ensureCoverageIdiomModes,
  IDIOM_SRS_MODES,
  idiomSelectionNeed,
  predictNextIdiomMode,
  validIdiomModesForContent,
  weaknessOfIdiom,
  type IdiomSrsCard,
} from '@/modules/idiom-srs/scheduler';
import { InMemoryIdiomSrsStore } from '@/modules/idiom-srs/store';
import { resolveIdiomSrsCard, validIdiomModesForId } from '@/modules/idiom-srs/resolve';
import { IDIOM_SRS_MODE_LABELS_FA } from '@/modules/idiom-srs/scheduler';
import { IdiomBack } from '@/components/review-card/idiom-back';
import { IdiomReviewRunner } from '@/app/review/idiom/idiom-review-runner';
import { IdiomCard } from '@/components/curriculum/idiom-card';
import { compileEngineChapter, engineChapterSchema } from '@/modules/lesson-engine';
import { CHAPTER_FIRST_MEETING } from '@/modules/curriculum';
import { skipQueueEntry } from '@/modules/review/all-store';
import { buildUnifiedReviewQueue, countByCategory, filterReviewEntries } from '@/modules/review/unified-queue';
import { getIdiomSrsStore, resetStoresForTests } from '@/lib/poc/stores';
import type { ReviewAllQueueRef } from '@/modules/review/all-queue';
import { POST as idiomPost } from '@/app/api/review/idiom/route';
import { LEARNER_COOKIE_NAME } from '@/lib/learner/server';
import { signSessionTokenSync } from '@/lib/learner/session-node';

const NOW = new Date('2026-12-19T10:00:00.000Z');
const USER = 'u-idiom-engine';
/** A real shipped idiom — the full two-face dossier (猫の手も借りたい). */
const IDIOM_ID = 'idi-neko-no-te';
const EXPRESSION = '猫の手も借りたい';
const READING = 'ねこのてもかりたい';
const MEANING = 'آن‌قدر گرفتار و سرشار از کارم که حتی به کمک یک گربه هم نیاز دارم.';

function freshCard(id: string = IDIOM_ID): IdiomSrsCard {
  return createIdiomSrsCard(id, null, NOW, validIdiomModesForId(id));
}

/** Two GOOD ratings → both faces coverage-complete → the adaptive phase. */
function throughCoverage(card: IdiomSrsCard): IdiomSrsCard {
  let c = card;
  for (let i = 0; i < 2; i += 1) {
    const mode = predictNextIdiomMode(c, NOW)!;
    c = applyIdiomSrsReview(c, { idiomId: c.idiomId, mode, rating: 'good' }, NOW).card;
  }
  return c;
}

beforeEach(() => {
  resetStoresForTests();
});

/* ══════════════════ ① — generation + import (incl. the two faces) ══════════════════ */

describe('① new idiom generation + import — the future-chapter path and the shipped dossier', () => {
  it('the published FM01 chapter carries three idioms with the full two-face dossier', () => {
    expect(CHAPTER_FIRST_MEETING.idioms?.length).toBe(3);
    for (const i of CHAPTER_FIRST_MEETING.idioms!) {
      expect(i.expressionJa.trim(), `${i.id}: expressionJa`).toBeTruthy();
      expect(i.readingKana.trim(), `${i.id}: readingKana`).toBeTruthy();
      expect(i.meaningFa.trim(), `${i.id}: meaningFa`).toBeTruthy();
      expect(i.explanationFa.trim(), `${i.id}: explanationFa`).toBeTruthy();
      expect(i.examples.length, `${i.id}: examples`).toBeGreaterThan(0);
      for (const ex of i.examples) {
        expect(ex.ja.trim()).toBeTruthy();
        expect(ex.fa.trim()).toBeTruthy();
      }
      expect(i.review?.meaningToJa?.promptFa.trim(), `${i.id}: production cue`).toBeTruthy();
      expect(i.review!.meaningToJa!.promptFa.includes(i.expressionJa)).toBe(false);
    }
    // ONE idiom-card station serving exactly the three targets
    const stations = CHAPTER_FIRST_MEETING.stations.filter((s) => s.blocks.some((b) => b.kind === 'idiom-card'));
    expect(stations).toHaveLength(1);
    expect(stations[0]!.type).toBe('idiom');
    expect(stations[0]!.blocks.flatMap((b) => (b.kind === 'idiom-card' ? [b.idiomId] : [])).sort()).toEqual([
      'idi-isseki-nichou',
      'idi-nanakorobi-yaoki',
      'idi-neko-no-te',
    ]);
  });

  it('a future-chapter DRAFT lowers the idiom verbatim AND emits the idiom-card block (compile + import)', () => {
    const parsed = parseYaml(readFileSync(join(process.cwd(), 'content/lesson-engine/n5-lesson-01.yaml'), 'utf8'));
    const safe = engineChapterSchema.safeParse(parsed);
    expect(safe.success, 'the draft schema-validates with the idiom block').toBe(true);
    const draft = safe.data!;
    const pilot = {
      id: 'idi-pilot',
      expressionJa: '猫の手も借りたい',
      readingKana: 'ねこのてもかりたい',
      category: 'kanyoku' as const,
      meaningFa: 'آن‌قدر گرفتارم که حتی به یک گربه هم نیاز دارم.',
      explanationFa: 'تصویر گربه برای شوخ‌طبعی است؛手を借りar یعنی کمک گرفتن.',
      examples: [
        {
          ja: '今週は忙しくて、猫の手も借りたい。',
          readingFa: 'こんしゅうはいそがしくて、ねこのてもかりたい。',
          fa: 'این هفته آن‌قدر گرفتارم که حتی به یک گربه هم نیاز دارم.',
        },
      ],
      flags: [],
      review: {
        meaningToJa: { promptFa: 'آن‌قدر گرفتارم که حتی به یک گربه هم نیاز دارم؛ کدام اصطلاح؟' },
      },
    };
    (draft as unknown as { idioms: unknown[] }).idioms = [pilot];
    const clone = structuredClone(draft.stations[0]!) as (typeof draft.stations)[number];
    const station = {
      ...clone,
      id: 'stn-idiom-pilot',
      domain: 'idiom' as const,
      type: 'teaching' as const,
      prerequisites: [],
      idiomTargetIds: ['idi-pilot'],
      vocabTargetIds: [],
      kanjiTargetIds: [],
      completion: { kind: 'viewed' as const },
    };
    (draft as unknown as { stations: unknown[] }).stations.push(station);
    const compiled = compileEngineChapter(draft);
    expect(compiled.findings.some((f) => f.severity === 'hard')).toBe(false);
    const lowered = compiled.chapter.idioms?.find((i) => i.id === 'idi-pilot');
    expect(lowered).toBeTruthy();
    const loweredPilot = lowered!;
    expect(loweredPilot.expressionJa).toBe('猫の手も借りたい');
    expect(loweredPilot.review?.meaningToJa?.promptFa).toContain('گربه');
    const st = compiled.chapter.stations.find((s) => s.slug === 'stn-idiom-pilot')!;
    expect(st.type).toBe('idiom');
    expect(st.objectiveCode).toBe('idi-pilot');
    expect(st.blocks.some((b) => b.kind === 'idiom-card' && b.idiomId === 'idi-pilot')).toBe(true);
  });
});

/* ══════════════════ ② — the two faces ask and answer correctly ══════════════════ */

describe('② the two faces ask and answer correctly', () => {
  it('face A (ja-meaning): the front is the expression + reading, the MEANING is the answer', () => {
    const card = resolveIdiomSrsCard(IDIOM_ID, 'ja-meaning', { now: NOW });
    expect(card.unknown).toBe(false);
    expect(card.expressionJa).toBe(EXPRESSION);
    expect(card.readingKana).toBe(READING);
    expect(card.meaningFa).toBe(MEANING);
    expect(card.taskFa).toContain('عبارت ژاپنی');
  });

  it('face B (meaning-ja): the front is ONLY the Persian cue, the expression is the answer', () => {
    const card = resolveIdiomSrsCard(IDIOM_ID, 'meaning-ja', { now: NOW });
    expect(card.promptFa?.trim()).toBeTruthy();
    expect(card.promptFa!.includes(EXPRESSION)).toBe(false);
    expect(card.promptFa!.includes(READING)).toBe(false);
    expect(card.expressionJa).toBe(EXPRESSION); // the answer lives on the DTO for the back
  });

  it('the valid face set follows the authored dossier (the honest content gate)', () => {
    expect(validIdiomModesForContent({ expressionJa: 'x', meaningFa: 'y' })).toEqual(['ja-meaning']);
    expect(
      validIdiomModesForContent({
        expressionJa: 'x',
        meaningFa: 'y',
        review: { meaningToJa: { promptFa: 'cue' } },
      }),
    ).toEqual(['ja-meaning', 'meaning-ja']);
    expect(validIdiomModesForContent({})).toEqual([]);
    expect(validIdiomModesForId(IDIOM_ID)).toEqual(['ja-meaning', 'meaning-ja']);
  });
});

/* ══════════════════ ③ — the shared back dossier ══════════════════ */

describe('③ the two faces share ONE teaching dossier on the back', () => {
  it('the reference sections are present and identical for both faces', () => {
    const htmls = IDIOM_SRS_MODES.map((mode) =>
      renderToString(
        <IdiomBack
          card={resolveIdiomSrsCard(IDIOM_ID, mode, { now: NOW })}
          faceLabel={IDIOM_SRS_MODE_LABELS_FA[mode]}
        />,
      ),
    );
    for (const html of htmls) {
      // the pre-release back: the essentials visible (explanation summary,
      // usage, the example) + the long detail behind ONE disclosure
      expect(html).toContain('توضیح');
      expect(html).toContain('موقعیت کاربرد');
      expect(html).toContain('این هفته'); // the first example rides the visible block
      expect(html).toContain(EXPRESSION);
    }
    const reference = (html: string) => html.split('data-idiom-back-reference')[1] ?? '';
    expect(reference(htmls[0]!)).toBe(reference(htmls[1]!));
  });

  it('only the ANSWER block differs — the meaning (ja-meaning) or the expression (meaning-ja)', () => {
    const a = renderToString(
      <IdiomBack
        card={resolveIdiomSrsCard(IDIOM_ID, 'ja-meaning', { now: NOW })}
        faceLabel={IDIOM_SRS_MODE_LABELS_FA['ja-meaning']}
      />,
    );
    expect(a).toContain('data-idiom-back-answer="ja-meaning"');
    expect(a).toContain(MEANING);
    const b = renderToString(
      <IdiomBack
        card={resolveIdiomSrsCard(IDIOM_ID, 'meaning-ja', { now: NOW })}
        faceLabel={IDIOM_SRS_MODE_LABELS_FA['meaning-ja']}
      />,
    );
    expect(b).toContain('data-idiom-back-answer="meaning-ja"');
    expect(b).toContain(EXPRESSION);
  });
});

/* ══════════════════ ④ — the initial coverage rotation ══════════════════ */

describe('④ the first effective reviews rotate the two faces (coverage, order-driven)', () => {
  it('a fresh idiom serves face A (ja-meaning) — the canonical first face', () => {
    expect(predictNextIdiomMode(freshCard(), NOW)).toBe('ja-meaning');
  });

  it('the first effective reviews rotate A → B (never performance-biased during coverage)', () => {
    let card = freshCard();
    const served: string[] = [predictNextIdiomMode(card, NOW)!];
    for (let i = 0; i < 1; i += 1) {
      const mode = predictNextIdiomMode(card, NOW)!;
      card = applyIdiomSrsReview(card, { idiomId: IDIOM_ID, mode, rating: 'good' }, NOW).card;
      served.push(predictNextIdiomMode(card, NOW)!);
    }
    expect(served).toEqual(['ja-meaning', 'meaning-ja']);
  });

  it('a WEAK first rating does not skip the coverage rotation', () => {
    let card = freshCard();
    const first = predictNextIdiomMode(card, NOW)!;
    // rate the ja-meaning face AGAIN — the card enters the FSRS learning
    // steps; the just-failed face repeats on its minute step (the standard
    // FSRS learning law — the selector itself is untouched).
    card = applyIdiomSrsReview(card, { idiomId: IDIOM_ID, mode: first, rating: 'again' }, NOW).card;
    expect(predictNextIdiomMode(card, NOW)).toBe('ja-meaning'); // the learning-step repeat
    // leave the learning steps with a good rating — the next due occasion
    // serves the NEXT UNCOVERED face in canonical order (meaning-ja).
    card = applyIdiomSrsReview(card, { idiomId: IDIOM_ID, mode: first, rating: 'good' }, NOW).card;
    expect(predictNextIdiomMode(card, new Date(NOW.getTime() + 30 * 86_400_000))).toBe('meaning-ja');
  });
});

/* ══════════════════ ⑤ — the four ratings move the served face differently ══════════════════ */

describe('⑤ after coverage, the four ratings move the served face differently', () => {
  it('Again raises the served face priority more than Hard; Good/Easy do not', () => {
    const base = throughCoverage(freshCard());
    const rated = (rating: 'again' | 'hard' | 'good' | 'easy') =>
      throughCoverage(
        applyIdiomSrsReview(
          { ...base, modeStats: { ...base.modeStats } },
          { idiomId: IDIOM_ID, mode: 'meaning-ja', rating },
          NOW,
        ).card,
      );
    const needAfter = (rating: 'again' | 'hard' | 'good' | 'easy') =>
      idiomSelectionNeed(rated(rating), 'meaning-ja', new Date(NOW.getTime() + 86_400_000));
    const again = needAfter('again');
    const hard = needAfter('hard');
    const good = needAfter('good');
    const easy = needAfter('easy');
    expect(again).toBeGreaterThan(hard);
    expect(hard).toBeGreaterThan(good);
    expect(good).toBeGreaterThanOrEqual(easy);
    expect(weaknessOfIdiom(rated('again'), 'meaning-ja')).toBeGreaterThan(weaknessOfIdiom(rated('hard'), 'meaning-ja'));
  });
});

/* ══════════════════ ⑥ — the weak face is selected more often ══════════════════ */

describe('⑥ later reviews select the weak face more often (meaning vs production)', () => {
  it('the face rated Again is the next selection; a strong face rests', () => {
    const base = throughCoverage(freshCard());
    const card = applyIdiomSrsReview(
      { ...base, modeStats: { ...base.modeStats } },
      { idiomId: IDIOM_ID, mode: 'meaning-ja', rating: 'again' },
      NOW,
    ).card;
    expect(predictNextIdiomMode(card, new Date(NOW.getTime() + 86_400_000))).toBe('meaning-ja');
  });

  it('the multi-encounter life of one idiom — one card, both faces keep serving', () => {
    let card = freshCard();
    const counts: Record<string, number> = { 'ja-meaning': 0, 'meaning-ja': 0 };
    for (let i = 0; i < 30; i += 1) {
      const mode = predictNextIdiomMode(card, new Date(NOW.getTime() + i * 86_400_000));
      expect(mode).toBeTruthy();
      counts[mode!] = (counts[mode!] ?? 0) + 1;
      // production is the learner's weak face — keep it in the learning steps
      // (Again) for three turns, then one Good leaves them; the meaning face
      // is always rated Good.
      const rating = mode === 'meaning-ja' ? (i % 4 === 3 ? 'good' : 'again') : 'good';
      card = applyIdiomSrsReview(
        card,
        { idiomId: IDIOM_ID, mode: mode!, rating },
        new Date(NOW.getTime() + i * 86_400_000),
      ).card;
    }
    expect(counts['meaning-ja']!).toBeGreaterThan(counts['ja-meaning']!);
    expect(counts['ja-meaning']!).toBeGreaterThan(0); // no permanent elimination
  });
});

/* ══════════════════ ⑦ + ⑧ — ONE FSRS schedule, no per-face cards ══════════════════ */

describe('⑦ the whole idiom carries exactly ONE FSRS schedule', () => {
  it('one rating advances the single card exactly once — one due date, one history row', async () => {
    const store = new InMemoryIdiomSrsStore();
    const { enrolled } = await store.enroll(USER, [IDIOM_ID], null, NOW);
    expect(enrolled).toEqual([IDIOM_ID]);
    const before = (await store.listDueQueueWithCount(USER, NOW, 50)).entries[0]!;
    const id = crypto.randomUUID();
    const res = await store.submit(
      USER,
      { idiomId: IDIOM_ID, mode: before.mode, rating: 'good', clientReviewId: id },
      NOW,
    );
    expect(res.outcome).toBe('applied');
    // the ONE schedule advanced: the card's 10m step is in the future — CP7's
    // learn-ahead law keeps it in the SESSION (marked early), never a due serve
    const afterRating = await store.listDueQueue(USER, NOW, 50);
    expect(afterRating).toHaveLength(1);
    expect(afterRating[0]!.early).toBe(true);
    const cards = await store.listCards(USER);
    expect(cards[0]!.card.reps).toBe(1);
    expect(Object.keys(cards[0]!.modeStats)).toEqual([before.mode]);
    expect(await store.listCardHistory(USER, IDIOM_ID)).toHaveLength(1);
    // a replayed submit is a duplicate — the schedule advanced exactly ONCE
    const dup = await store.submit(
      USER,
      { idiomId: IDIOM_ID, mode: before.mode, rating: 'easy', clientReviewId: id },
      NOW,
    );
    expect(dup.outcome).toBe('duplicate');
    expect((await store.listCards(USER))[0]!.card.reps).toBe(1);
  });

  it('the queue carries ONE entry per idiom — one display, one active face', () => {
    const card = throughCoverage(freshCard());
    const farFuture = new Date(NOW.getTime() + 30 * 86_400_000);
    const { entries, dueCount } = buildIdiomSrsQueueWithCount([card, card], farFuture, 50);
    expect(entries).toHaveLength(2);
    expect(new Set(entries.map((e) => e.idiomId))).toEqual(new Set([IDIOM_ID]));
    expect(dueCount).toBe(2);
    expect(entries.every((e) => IDIOM_SRS_MODES.includes(e.mode))).toBe(true);
  });

  it('the face history is SUB-INFORMATION of the one card (no per-face rows)', () => {
    const card = applyIdiomSrsReview(freshCard(), { idiomId: IDIOM_ID, mode: 'ja-meaning', rating: 'good' }, NOW).card;
    expect(Object.keys(card.modeStats)).toEqual(['ja-meaning']);
    expect(card.card.reps).toBe(1);
  });
});

/* ══════════════════ ⑨ + ⑩ — the skip law and the purity law ══════════════════ */

describe('⑨ a skip changes nothing and the card returns with the SAME face', () => {
  it('a skip writes no FSRS event, no face history, and the selector does not advance', async () => {
    const store = new InMemoryIdiomSrsStore();
    await store.enroll(USER, [IDIOM_ID], null, NOW);
    const served = (await store.listDueQueueWithCount(USER, NOW, 50)).entries[0]!;
    const sessionQueue: ReviewAllQueueRef[] = [
      { kind: 'idiom', id: IDIOM_ID, slot: null },
      { kind: 'legacy', id: 'other-card', slot: 'chrk' },
    ];
    const { queue: afterSkip, position } = skipQueueEntry(sessionQueue, 0, 0);
    expect(afterSkip).toHaveLength(2);
    expect(afterSkip[1]).toEqual(sessionQueue[0]); // moved to the END — same session
    expect(afterSkip[0]).toEqual(sessionQueue[1]);
    expect(position).toBe(0);
    const after = (await store.listDueQueueWithCount(USER, NOW, 50)).entries;
    expect(after[0]!.mode).toBe(served.mode);
    expect(await store.listCardHistory(USER, IDIOM_ID)).toHaveLength(0);
    expect((await store.listCards(USER))[0]!.card.reps).toBe(0);
  });

  it('the skipped idiom card is still due — it must be served again before the session ends', async () => {
    const store = new InMemoryIdiomSrsStore();
    await store.enroll(USER, [IDIOM_ID], null, NOW);
    expect((await store.listDueQueueWithCount(USER, NOW, 50)).dueCount).toBe(1);
  });
});

describe('⑩ a flip / a refresh / an exit-and-return never advance the selector', () => {
  it('the selector is PURE — the same card state always lands on the same face', () => {
    const card = throughCoverage(freshCard());
    const a = predictNextIdiomMode(card, NOW);
    const b = predictNextIdiomMode(card, NOW);
    const c = predictNextIdiomMode({ ...card }, NOW);
    expect(a).toBe(b);
    expect(b).toBe(c);
  });

  it('a refresh re-derives the SAME face from the fresh queue build', async () => {
    const store = new InMemoryIdiomSrsStore();
    await store.enroll(USER, [IDIOM_ID], null, NOW);
    const first = (await store.listDueQueueWithCount(USER, NOW, 50)).entries[0]!;
    const second = (await store.listDueQueueWithCount(USER, NOW, 50)).entries[0]!;
    expect(second.mode).toBe(first.mode);
  });

  it('the coverage rows materialize WITHOUT touching the schedule', () => {
    const card = freshCard();
    const dueBefore = card.card.due.getTime();
    const { card: next, added } = ensureCoverageIdiomModes(card, NOW, validIdiomModesForId(IDIOM_ID));
    expect(added.sort()).toEqual(['ja-meaning', 'meaning-ja']);
    expect(next.card.due.getTime()).toBe(dueBefore);
    expect(next.card.reps).toBe(0);
  });
});

/* ══════════════════ ⑪ — Review All and the Idiom filter are the SAME engine ══════════════════ */

describe('⑪ Review All and the Idiom filter are the SAME engine', () => {
  it('one queue, one idiom category, one session', async () => {
    await getIdiomSrsStore().enroll(USER, [IDIOM_ID], 'stn-fm01-opt-idioms', NOW);
    const queue = await buildUnifiedReviewQueue(USER, NOW, 200);
    expect(queue.filter((e) => e.category === 'idiom')).toHaveLength(1);
    const idiomView = filterReviewEntries(queue, 'idiom');
    expect(idiomView).toHaveLength(1);
    expect(idiomView[0]!.kind).toBe('idiom');
    const counts = countByCategory(queue, NOW, NOW);
    expect(counts.idiom.dueCards).toBe(1);
  });
});

/* ══════════════════ ⑫ — the API route contract ══════════════════ */

describe('⑫ the API route contract', () => {
  const API_USER = '01a2126a-d5a7-7476-a126-4af97cf80bc3';
  const cookieFor = (id: string) => `${LEARNER_COOKIE_NAME}=${signSessionTokenSync(id)}`;
  const req = (id: string, body: unknown) =>
    new Request('http://localhost/api/review/idiom', {
      method: 'POST',
      headers: { 'content-type': 'application/json', cookie: cookieFor(id) },
      body: JSON.stringify(body),
    });

  it('applies a graded idiom review and replays as a duplicate', async () => {
    await getIdiomSrsStore().enroll(API_USER, [IDIOM_ID], null, NOW);
    const id = crypto.randomUUID();
    const first = await idiomPost(
      req(API_USER, { idiomId: IDIOM_ID, mode: 'ja-meaning', rating: 'good', clientReviewId: id }),
    );
    const json = (await first.json()) as { ok: boolean; data: { applied: number; dueAfter: string | null } };
    expect(first.status).toBe(200);
    expect(json.ok).toBe(true);
    expect(json.data.applied).toBe(1);
    const dup = await idiomPost(
      req(API_USER, { idiomId: IDIOM_ID, mode: 'ja-meaning', rating: 'easy', clientReviewId: id }),
    );
    const dupJson = (await dup.json()) as { data: { duplicate: number } };
    expect(dupJson.data.duplicate).toBe(1);
  });

  it('an unknown idiom is honest; an invalid mode is a validation error', async () => {
    const unknown = await idiomPost(
      req(API_USER, {
        idiomId: 'idi-no-such',
        mode: 'ja-meaning',
        rating: 'good',
        clientReviewId: crypto.randomUUID(),
      }),
    );
    const unknownJson = (await unknown.json()) as { data: { results: Array<{ outcome: string }> } };
    expect(unknownJson.data.results[0]!.outcome).toBe('unknown_idiom');
    const invalid = await idiomPost(
      req(API_USER, { idiomId: IDIOM_ID, mode: 'no-such-mode', rating: 'good', clientReviewId: crypto.randomUUID() }),
    );
    expect(invalid.status).toBe(400);
  });
});

/* ══════════════════ ⑬ — the production front leaks NOTHING ══════════════════ */

const frontHtml = (html: string): string => {
  const front = html.split('data-review-front')[1] ?? '';
  return front.split('data-review-back')[0] ?? '';
};

describe('⑬ the production front leaks neither the expression nor its reading', () => {
  it('meaning-ja front: ONLY the Persian cue — no expression, reading, furigana or metadata', () => {
    const card = resolveIdiomSrsCard(IDIOM_ID, 'meaning-ja', { now: NOW });
    const html = renderToString(<IdiomReviewRunner cards={[card]} loadFailed={false} initialRevealed={false} />);
    const front = frontHtml(html);
    expect(front).toContain(card.promptFa!);
    expect(front).not.toContain(EXPRESSION);
    expect(front).not.toContain(READING);
    expect(front).not.toContain('ねこの');
    // no aria-label/title/data attribute carries the answer either
    expect(front).not.toMatch(/aria-label="[^"]*猫/);
    expect(front).not.toMatch(/title="[^"]*猫/);
  });

  it('ja-meaning front: the law-resolved display + reading, NEVER the meaning', () => {
    const card = resolveIdiomSrsCard(IDIOM_ID, 'ja-meaning', { now: NOW });
    const html = renderToString(<IdiomReviewRunner cards={[card]} loadFailed={false} initialRevealed={false} />);
    const front = frontHtml(html);
    /* THE WORD LAW (pre-release audit 2026-12-19): without a provider the
     * learner view is the all-untaught default — the expression renders on
     * its FULL KANA reading (ねこのてもかりたい), exactly like a vocab word
     * whose kanji are not all taught. The kanji form appears only after
     * every kanji of the expression is taught. */
    expect(front).toContain(READING);
    expect(front).toContain('data-word-form="kana"');
    expect(front).not.toContain(EXPRESSION);
    expect(front).not.toContain(MEANING);
  });
});

/* ══════════════════ ⑭ — the dedicated teaching card ══════════════════ */

describe('⑭ the dedicated teaching card renders the real dossier', () => {
  it('the idiom-card carries the expression, reading, meaning, explanation and examples', () => {
    const idiom = CHAPTER_FIRST_MEETING.idioms!.find((i) => i.id === IDIOM_ID)!;
    const html = renderToString(<IdiomCard idiom={idiom} audio={null} />);
    expect(html).toContain(EXPRESSION);
    expect(html).toContain(READING);
    expect(html).toContain(MEANING);
    expect(html).toContain('توضیح');
    expect(html).toContain('مثال‌های طبیعی');
    expect(html).toContain('اصطلاح (慣用句)'); // the shared category label
  });

  it('THE WORD LAW: the hero renders through the shared WordFormText (kana form while the expression has untaught kanji — never the always-on static ruby)', () => {
    const idiom = CHAPTER_FIRST_MEETING.idioms!.find((i) => i.id === IDIOM_ID)!;
    const html = renderToString(<IdiomCard idiom={idiom} audio={null} />);
    /* the providerless test view is the all-untaught default → the whole
     * expression renders on its full kana reading through the ONE shared
     * word renderer (data-word-form=kana), exactly like a vocab word. */
    expect(html).toContain('data-word-surface="idiom-card"');
    expect(html).toContain('data-word-form="kana"');
    expect(html).toContain(READING);
    /* the raw static-ruby DSL (termFurigana / expression[reading]) is GONE
     * from the hero — the law replaced it everywhere. */
    const hero = html.split('data-idiom-card')[1]!.split('معنی اصطلاحی')[0]!;
    expect(hero).not.toContain('[ねこのてもかりたい]');
  });
});
