/**
 * TASK-HANASO-27 — practice-station content gates (2026-12 kana rebuild).
 *
 * Gates:
 *  - PR-1 placement: the in-walk review stations sit at their designed
 *    breakpoints — stn-kana-05-review-aks directly after 04-hira-sa and
 *    stn-kana-09-review-tn directly after 08-hira-n (the old p1/p2), the
 *    optional confusable-pairs + free drill closing chapter 01 after the
 *    30-reading milestone (the old p3/p4), and the expansion chapter
 *    mirroring the rhythm (08-review-voiced after 07-hira-pa, 13-review-yoon
 *    after 12-yoon-r) — the Learn → Practice → … → Review rhythm (CL-16
 *    extended to the new slugs).
 *  - PR-2 drop-proof: removing a review station from its unit's
 *    stationSlugs fails the journey consistency (negative fixture, same
 *    shape as the CL-16 negative).
 *  - PR-3 untaught-content ban: every kana glyph in every practice item's
 *    prompt/options is TAUGHT by that point in the walk (the KANA_ITEMS
 *    registry via stationOfUnit — the same legality source the TL-14 glyph
 *    budget uses; derived forms unlock with their kana-expansion row
 *    stations: が… at kxp-03, ば… at kxp-06, ぱ… at kxp-07, katakana derived
 *    at kxp-14..18, yōon smalls with the kxp-09 rule) plus the boundary
 *    guardrails: NO derived form anywhere in chapter 01, katakana + the
 *    chōonpu never in the hiragana-segment reviews.
 *  - PR-4 coverage: every taught hiragana base glyph is practiced by ≥2
 *    exercises of the chapter 01 bank (the rebuild interleaves practice
 *    into every teaching station; the reviews + optional drill add to it).
 *  - PR-5 no duplicates: no station bank pads itself with two distinct ids
 *    for the same (type, prompt, correct answer) — reordering options is
 *    not a new exercise. The two repetition-designed stations (the optional
 *    free drill; the two-board reading milestone) are guarded per
 *    round/board instead.
 *  - PR-6 hint/feedback quality: every practice exercise carries the full
 *    F1/F2/F3 ladder + per-option distractorRationaleFa, the practice role,
 *    and a referenceBlockId that resolves to a shipped teaching block when
 *    authored (the in-walk reviews always carry the F4 pointer).
 */
import { describe, expect, it } from 'vitest';
import { getChapter } from '@/modules/curriculum/content';
import { orderedStations } from '@/modules/curriculum/journey';
import { KANA_ITEMS } from '@/modules/curriculum/content/kana-items';
import { stationOfUnit } from '@/modules/practice/kana/items';
import type { Chapter, Exercise } from '@/modules/curriculum/types';

const chapter = getChapter('kana-foundation-01')!;
const kxp = getChapter('kana-expansion-01')!;

/** The old interleaved p1..p4 became the two in-walk reviews plus the two
 * optional stations of chapter 01 … */
const P_CH01 = ['stn-kana-05-review-aks', 'stn-kana-09-review-tn', 'stn-kana-31-pairs', 'stn-kana-32-drill'] as const;
/** … and the expansion chapter ships its own reviews + practice stations. */
const P_KXP = [
  'stn-kxp-01-readiness',
  'stn-kxp-08-review-voiced',
  'stn-kxp-13-review-yoon',
  'stn-kxp-25-reading',
  'stn-kxp-26-final-task',
] as const;

const PRACTICE_STATIONS: Array<{ ch: Chapter; slug: string }> = [
  ...P_CH01.map((slug) => ({ ch: chapter, slug })),
  ...P_KXP.map((slug) => ({ ch: kxp, slug })),
];

/** The course walk: chapter 01, then the expansion chapter (its
 * prerequisiteChapterSlug is kana-foundation-01). */
const walk = [...orderedStations(chapter), ...orderedStations(kxp)];

/**
 * Rule chars that unlock with their rule station — they are NOT registry
 * glyphs (no card of their own), but words containing them are decodable
 * once the rule is taught. Mirrors the shipped RULE_CHAR_STATIONS in
 * modules/practice/kana/items.ts, plus the katakana small tsu ッ riding the
 * sokuon rule station the same way items.ts rides the katakana yōon smalls
 * (ャュョ) on the expansion chapter's yōon rule.
 */
const RULE_CHAR_STATION: Record<string, string> = {
  っ: 'stn-kana-16-sokuon',
  ッ: 'stn-kana-16-sokuon',
  ー: 'stn-kana-28-choonpu',
  ゃ: 'stn-kxp-09-yoon-ks',
  ゅ: 'stn-kxp-09-yoon-ks',
  ょ: 'stn-kxp-09-yoon-ks',
  ャ: 'stn-kxp-09-yoon-ks',
  ュ: 'stn-kxp-09-yoon-ks',
  ョ: 'stn-kxp-09-yoon-ks',
  ァ: 'stn-kxp-24-foreign',
  ィ: 'stn-kxp-24-foreign',
  ゥ: 'stn-kxp-24-foreign',
  ェ: 'stn-kxp-24-foreign',
  ォ: 'stn-kxp-24-foreign',
};

/** Glyphs taught up to (excluding) a station, in walk order — the registry
 * (unit → station via stationOfUnit) plus the rule chars above. Derived
 * forms arrive with their kana-expansion row station, so a derived glyph is
 * legal exactly once its kxp station was passed. */
function glyphsTaughtBefore(slug: string): Set<string> {
  const idx = walk.findIndex((s) => s.slug === slug);
  const before = new Set(walk.slice(0, idx).map((s) => s.slug));
  const taught = new Set<string>();
  for (const item of KANA_ITEMS) {
    if (before.has(stationOfUnit(item.introducedInUnit))) {
      for (const glyph of item.glyph) taught.add(glyph);
    }
  }
  for (const [ruleChar, station] of Object.entries(RULE_CHAR_STATION)) {
    if (before.has(station)) taught.add(ruleChar);
  }
  return taught;
}

const HIRA = /[ぁ-ゖ]/;
const KANA = /[ぁ-ゖァ-ヺー]/;

describe('TASK-HANASO-27 — practice stations in the journey (PR-1/PR-2)', () => {
  it('PR-1: the reviews sit at the designed breakpoints (Learn→Practice rhythm)', () => {
    const sectionA = chapter.units!.find((u) => u.slug === 'section-a-hiragana')!;
    const aSlugs = sectionA.stationSlugs;
    const at = (slug: string) => aSlugs.indexOf(slug);
    // the a/k/s review directly follows the さ row (the old "p1 after h5")
    expect(at('stn-kana-05-review-aks')).toBe(at('stn-kana-04-hira-sa') + 1);
    expect(aSlugs[at('stn-kana-05-review-aks') + 1]).toBe('stn-kana-06-hira-ta');
    // the t/n/ん review directly follows the ん station (the old "p2 after h9")
    expect(at('stn-kana-09-review-tn')).toBe(at('stn-kana-08-hira-n') + 1);
    expect(aSlugs[at('stn-kana-09-review-tn') + 1]).toBe('stn-kana-10-hira-ha');
    // no extra review was inserted into the hiragana section — the only
    // practice stations there are the two reviews + the reading milestone
    expect(aSlugs.filter((slug) => chapter.stations.find((s) => s.slug === slug)!.type === 'practice')).toEqual([
      'stn-kana-05-review-aks',
      'stn-kana-09-review-tn',
      'stn-kana-17-hira-reading',
    ]);
    // the optional stations close the chapter after the katakana reading
    // milestone (the old "p3/p4 after h15, before m1" tail)
    const sectionB = chapter.units!.find((u) => u.slug === 'section-b-katakana')!;
    const bAt = (slug: string) => sectionB.stationSlugs.indexOf(slug);
    expect(bAt('stn-kana-31-pairs')).toBe(bAt('stn-kana-30-reading') + 1);
    expect(sectionB.stationSlugs[bAt('stn-kana-31-pairs') + 1]).toBe('stn-kana-32-drill');
    expect(sectionB.stationSlugs.at(-1)).toBe('stn-kana-32-drill');
    // the expansion chapter mirrors the rhythm (voiced + yōon reviews)
    const kxpA = kxp.units!.find((u) => u.slug === 'section-a-hira-expansion')!;
    const kAt = (slug: string) => kxpA.stationSlugs.indexOf(slug);
    expect(kAt('stn-kxp-08-review-voiced')).toBe(kAt('stn-kxp-07-hira-pa') + 1);
    expect(kxpA.stationSlugs[kAt('stn-kxp-08-review-voiced') + 1]).toBe('stn-kxp-09-yoon-ks');
    expect(kAt('stn-kxp-13-review-yoon')).toBe(kAt('stn-kxp-12-yoon-r') + 1);
    // the hiragana expansion section CLOSES with the yōon review; the
    // katakana expansion section opens with the derived katakana rows
    expect(kxpA.stationSlugs.at(-1)).toBe('stn-kxp-13-review-yoon');
    const kxpB = kxp.units!.find((u) => u.slug === 'section-b-kata-expansion')!;
    expect(kxpB.stationSlugs[0]).toBe('stn-kxp-14-kata-ga');
  });

  it('PR-1: the practice stations carry the walk shape (task_completed, never a mastery claim)', () => {
    // the two in-walk reviews: practice, core, task-completed — the same
    // shape as the reading milestones (no FSRS scheduling claim)
    for (const slug of ['stn-kana-05-review-aks', 'stn-kana-09-review-tn']) {
      const st = chapter.stations.find((s) => s.slug === slug)!;
      expect(st.type).toBe('practice');
      expect(st.core).toBe(true);
      expect(st.completion.kind).toBe('task_completed');
      expect(st.fsrsItems).toEqual([]); // no FSRS scheduling claim
    }
    // the optional stations: non-core (never block the main path), still
    // task-completed, still no FSRS claim — 31-pairs is the mastery
    // remediation target, 32-drill the free drill
    const pairs = chapter.stations.find((s) => s.slug === 'stn-kana-31-pairs')!;
    expect(pairs.type).toBe('review');
    expect(pairs.core).toBe(false);
    const drill = chapter.stations.find((s) => s.slug === 'stn-kana-32-drill')!;
    expect(drill.type).toBe('deepdive');
    expect(drill.core).toBe(false);
    for (const st of [pairs, drill]) {
      expect(st.completion.kind).toBe('task_completed');
      expect(st.fsrsItems).toEqual([]);
    }
    // the expansion chapter's practice stations mirror the core shape
    for (const slug of P_KXP) {
      const st = kxp.stations.find((s) => s.slug === slug)!;
      expect(st.type).toBe('practice');
      expect(st.core).toBe(true);
      expect(st.completion.kind).toBe('task_completed');
      expect(st.fsrsItems).toEqual([]);
    }
  });

  // the CL-16 gate (h25-content-lint) is the real assertion; here we pin
  // the invariant it builds on: the unit's stationSlugs list must match the
  // shipped station set of that section — removing a review station breaks it.
  const SECTION_A_SLUGS = [
    'stn-kana-01-orientation',
    'stn-kana-02-hira-vowels',
    'stn-kana-03-hira-ka',
    'stn-kana-04-hira-sa',
    'stn-kana-05-review-aks',
    'stn-kana-06-hira-ta',
    'stn-kana-07-hira-na',
    'stn-kana-08-hira-n',
    'stn-kana-09-review-tn',
    'stn-kana-10-hira-ha',
    'stn-kana-11-hira-ma',
    'stn-kana-12-hira-ya',
    'stn-kana-13-hira-ra',
    'stn-kana-14-hira-wa',
    'stn-kana-15-long-vowel',
    'stn-kana-16-sokuon',
    'stn-kana-17-hira-reading',
  ];
  const KXP_SECTION_A_SLUGS = [
    'stn-kxp-01-readiness',
    'stn-kxp-02-dakuten-rule',
    'stn-kxp-03-hira-ga',
    'stn-kxp-04-hira-za',
    'stn-kxp-05-hira-da',
    'stn-kxp-06-hira-ba',
    'stn-kxp-07-hira-pa',
    'stn-kxp-08-review-voiced',
    'stn-kxp-09-yoon-ks',
    'stn-kxp-10-yoon-tn',
    'stn-kxp-11-yoon-hm',
    'stn-kxp-12-yoon-r',
    'stn-kxp-13-review-yoon',
  ];
  const dropFixtures = [
    { ch: chapter, unit: 'section-a-hiragana', review: 'stn-kana-05-review-aks', slugs: SECTION_A_SLUGS },
    { ch: chapter, unit: 'section-a-hiragana', review: 'stn-kana-09-review-tn', slugs: SECTION_A_SLUGS },
    {
      ch: kxp,
      unit: 'section-a-hira-expansion',
      review: 'stn-kxp-08-review-voiced',
      slugs: KXP_SECTION_A_SLUGS,
    },
    { ch: kxp, unit: 'section-a-hira-expansion', review: 'stn-kxp-13-review-yoon', slugs: KXP_SECTION_A_SLUGS },
  ];
  it.each(dropFixtures)(
    'PR-2 (negative fixture): removing $review from $unit FAILS the journey consistency',
    ({ ch, unit: unitSlug, review, slugs }) => {
      const unit = ch.units!.find((u) => u.slug === unitSlug)!;
      const before = [...unit.stationSlugs];
      (unit as { stationSlugs: string[] }).stationSlugs = before.filter((s) => s !== review);
      try {
        const okNow =
          unit.stationSlugs.every((s) => {
            const st = ch.stations.find((x) => x.slug === s);
            return st !== undefined;
          }) && new Set(unit.stationSlugs).size === unit.stationSlugs.length;
        const sectionStations = ch.stations.filter((s) => slugs.includes(s.slug));
        expect(okNow && unit.stationSlugs.length === sectionStations.length).toBe(false);
      } finally {
        (unit as { stationSlugs: string[] }).stationSlugs = before;
      }
    },
  );
});

describe('TASK-HANASO-27 — untaught-content ban per station (PR-3)', () => {
  // the boundary-contract set: dakuten/handakuten in both scripts (plus ヴ),
  // the yōon smalls and the foreign smalls — every derived form is taught by
  // the expansion chapter's row/rule stations and NEVER appears in chapter 01.
  const HIRA_DERIVED = 'がぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽ';
  const KATA_DERIVED = 'ガギグゲゴザジズゼゾダヂヅデドバビブベボパピプペポヴ';
  const YOON_SMALLS = 'ゃゅょャュョ';
  const FOREIGN_SMALLS = 'ァィゥェォ';
  const DERIVED = HIRA_DERIVED + KATA_DERIVED + YOON_SMALLS + FOREIGN_SMALLS;
  const KATAKANA_ALL =
    'ーァィゥェォカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲンャュョ' +
    KATA_DERIVED;

  const cases: Array<{ ch: Chapter; slug: string; forbidden: string; why: string }> = [
    {
      ch: chapter,
      slug: 'stn-kana-05-review-aks',
      forbidden: 'たちつてとなにぬねのんはひふへほまみむめもやゆよらりるれろわを',
      why: 'all later-row glyphs + ん are untaught at the a/k/s review',
    },
    {
      ch: chapter,
      slug: 'stn-kana-05-review-aks',
      forbidden: DERIVED + 'ーっ',
      why: 'derived forms + sokuon + chōonpu are untaught before the た row (boundary contract)',
    },
    {
      ch: chapter,
      slug: 'stn-kana-05-review-aks',
      forbidden: KATAKANA_ALL,
      why: 'katakana glyphs never appear in the hiragana-segment review',
    },
    {
      ch: chapter,
      slug: 'stn-kana-09-review-tn',
      forbidden: 'はひふへほまみむめもやゆよらりるれろわを',
      why: 'は-row and later are untaught at the t/n/ん review',
    },
    {
      ch: chapter,
      slug: 'stn-kana-09-review-tn',
      forbidden: DERIVED + 'ー',
      why: 'derived forms + the chōonpu are untaught at the t/n/ん review (boundary contract)',
    },
    {
      ch: chapter,
      slug: 'stn-kana-09-review-tn',
      forbidden: KATAKANA_ALL,
      why: 'katakana glyphs never appear in the hiragana-segment review',
    },
    {
      ch: chapter,
      slug: 'stn-kana-31-pairs',
      forbidden: DERIVED,
      why: 'the confusable-pairs review drills base glyphs only (boundary contract)',
    },
    {
      ch: chapter,
      slug: 'stn-kana-32-drill',
      forbidden: DERIVED,
      why: 'the free drill drills base glyphs only (boundary contract)',
    },
    {
      ch: kxp,
      slug: 'stn-kxp-01-readiness',
      forbidden: DERIVED,
      why: 'the readiness check warms up BASE glyphs only — every derived row comes later',
    },
    {
      ch: kxp,
      slug: 'stn-kxp-08-review-voiced',
      forbidden: YOON_SMALLS + FOREIGN_SMALLS + KATA_DERIVED,
      why: 'yōon/foreign smalls + katakana derived forms are untaught before the katakana expansion section',
    },
    {
      ch: kxp,
      slug: 'stn-kxp-13-review-yoon',
      forbidden: FOREIGN_SMALLS + KATA_DERIVED,
      why: 'katakana derived forms + foreign smalls are untaught at the yōon review',
    },
  ];

  it.each(cases)('$slug: no forbidden glyph anywhere in its items ($why)', ({ ch, slug, forbidden }) => {
    const station = ch.stations.find((s) => s.slug === slug)!;
    const exs = ch.exercises as Record<string, Exercise>;
    const ids = station.blocks.flatMap((b) => (b.kind === 'exercise' ? b.exerciseIds : []));
    expect(ids.length).toBeGreaterThan(0);
    for (const id of ids) {
      const ex = exs[id]!;
      const surfaces = [
        ex.promptJa ?? '',
        ex.promptJaReading ?? '',
        ex.promptFa,
        ...Object.values(ex.distractorRationaleFa ?? {}),
        ex.feedback?.f1Fa ?? '',
        ex.feedback?.f2HintFa ?? '',
        ex.feedback?.f3ExplainFa ?? '',
      ];
      for (const s of surfaces) {
        for (const glyph of forbidden) {
          expect(s.includes(glyph), `${id}: surface contains untaught glyph ${glyph} → ${s}`).toBe(false);
        }
      }
    }
  });

  it('every glyph used in practice items was introduced by an earlier station (registry truth)', () => {
    for (const { ch, slug } of PRACTICE_STATIONS) {
      const taught = glyphsTaughtBefore(slug);
      const station = ch.stations.find((s) => s.slug === slug)!;
      const exs = ch.exercises as Record<string, Exercise>;
      for (const block of station.blocks) {
        if (block.kind !== 'exercise') continue;
        for (const id of block.exerciseIds) {
          const ex = exs[id]!;
          const kanaText = [ex.promptJa ?? '', ...(ex.options ?? []).map((o) => o.label)].join('');
          for (const glyph of kanaText) {
            if (KANA.test(glyph)) {
              expect(taught.has(glyph), `${slug}/${id}: glyph ${glyph} not introduced before this station`).toBe(true);
            }
          }
        }
      }
    }
  });

  it('the glyph-derivation walk lives in the expansion chapter (が→kxp-03, ば→kxp-06, ぱ→kxp-07, …)', () => {
    // the derived-form unlock map the old design expressed as
    // DERIVED_FORM_STATION inside chapter 01 now ships as the expansion
    // chapter's row stations — derived from the shipped registry.
    const derive = (glyph: string): string =>
      stationOfUnit(KANA_ITEMS.find((k) => k.glyph === glyph)!.introducedInUnit);
    expect(derive('が')).toBe('stn-kxp-03-hira-ga'); // dakuten rows
    expect(derive('ば')).toBe('stn-kxp-06-hira-ba');
    expect(derive('ぱ')).toBe('stn-kxp-07-hira-pa'); // handakuten
    expect(derive('ガ')).toBe('stn-kxp-14-kata-ga'); // katakana derived
    expect(derive('パ')).toBe('stn-kxp-18-kata-pa');
    expect(derive('きゃ')).toBe('stn-kxp-09-yoon-ks'); // yōon
    // and NOTHING derived ever unlocks inside chapter 01: every registry
    // glyph homed at a chapter-01 station is a base glyph (boundary contract)
    const ch01Slugs = new Set(orderedStations(chapter).map((s) => s.slug));
    for (const item of KANA_ITEMS) {
      if (!ch01Slugs.has(stationOfUnit(item.introducedInUnit))) continue;
      for (const glyph of item.glyph) {
        expect(DERIVED.includes(glyph), `${item.glyph} is not a base glyph`).toBe(false);
      }
    }
  });
});

describe('TASK-HANASO-27 — coverage + quality (PR-4..PR-6)', () => {
  /** Every distinct exercise the chapter's stations reference — the rebuild
   * interleaves practice into every teaching station, so the coverage
   * matrix runs over the whole chapter 01 bank (the reviews + the optional
   * drill add to it; the old p1..p4-only coverage is gone by design). */
  const ids = [
    ...new Set(chapter.stations.flatMap((s) => s.blocks.flatMap((b) => (b.kind === 'exercise' ? b.exerciseIds : [])))),
  ];
  const items = ids.map((id) => (chapter.exercises as Record<string, Exercise>)[id]!);

  it('PR-4: every taught hiragana base glyph is practiced by ≥2 exercises', () => {
    const ch01Slugs = new Set(orderedStations(chapter).map((s) => s.slug));
    const baseGlyphs = new Set(
      KANA_ITEMS.filter((k) => ch01Slugs.has(stationOfUnit(k.introducedInUnit)) && HIRA.test(k.glyph)).map(
        (k) => k.glyph,
      ),
    );
    expect(baseGlyphs.size).toBeGreaterThanOrEqual(46);
    const counts = new Map<string, number>();
    for (const ex of items) {
      const text = [ex.promptJa ?? '', ...(ex.options ?? []).map((o) => o.label)].join('');
      for (const glyph of text) if (HIRA.test(glyph)) counts.set(glyph, (counts.get(glyph) ?? 0) + 1);
    }
    const missing = [...baseGlyphs].filter((g) => (counts.get(g) ?? 0) < 2);
    expect(missing, `glyphs with <2 practice items: ${missing.join(' ')}`).toEqual([]);
  });

  it('PR-5: no duplicate items (same type + prompt + correct label is NOT a new exercise)', () => {
    const dupKey = (ch: Chapter, id: string): string => {
      const ex = (ch.exercises as Record<string, Exercise>)[id]!;
      const correct = (ex.options ?? []).find((o) => o.id === ex.correctOptionId)?.label ?? '';
      return `${ex.type}::${ex.promptJa ?? ''}::${ex.promptFa}::${correct}`;
    };
    // whole-bank uniqueness for every station EXCEPT the two
    // repetition-designed ones (the optional free drill re-serves
    // home-station items and its own bank across its rounds; the expansion
    // reading milestone serves two boards plus the routed k8 bank)
    const wholeBank = PRACTICE_STATIONS.filter(
      ({ slug }) => slug !== 'stn-kana-32-drill' && slug !== 'stn-kxp-25-reading',
    );
    for (const { ch, slug } of wholeBank) {
      const station = ch.stations.find((s) => s.slug === slug)!;
      const stationIds = [...new Set(station.blocks.flatMap((b) => (b.kind === 'exercise' ? b.exerciseIds : [])))];
      const seen = new Set<string>();
      for (const id of stationIds) {
        const key = dupKey(ch, id);
        expect(seen.has(key), `duplicate practice item in ${slug}: ${id}`).toBe(false);
        seen.add(key);
      }
    }
    // …and per round/board for EVERY station (the repetition-designed ones
    // included): a single bank never pads itself with same-key clones.
    for (const { ch, slug } of PRACTICE_STATIONS) {
      const station = ch.stations.find((s) => s.slug === slug)!;
      for (const block of station.blocks) {
        if (block.kind !== 'exercise') continue;
        const seen = new Set<string>();
        for (const id of block.exerciseIds) {
          const key = dupKey(ch, id);
          expect(seen.has(key), `duplicate practice item in ${slug}/${block.id}: ${id}`).toBe(false);
          seen.add(key);
        }
      }
    }
  });

  it('PR-6: every practice item carries the full ladder + per-option rationale + a resolvable F4 pointer', () => {
    const blockIds = new Set([...chapter.stations, ...kxp.stations].flatMap((s) => s.blocks.map((b) => b.id)));
    for (const { ch, slug } of PRACTICE_STATIONS) {
      const station = ch.stations.find((s) => s.slug === slug)!;
      const exs = ch.exercises as Record<string, Exercise>;
      const stationIds = [...new Set(station.blocks.flatMap((b) => (b.kind === 'exercise' ? b.exerciseIds : [])))];
      expect(stationIds.length, `${slug} carries no practice items`).toBeGreaterThan(0);
      for (const id of stationIds) {
        const ex = exs[id]!;
        expect(ex.feedback?.f1Fa, `${slug}/${id}: f1 missing`).toBeTruthy();
        expect(ex.feedback?.f2HintFa, `${slug}/${id}: f2 missing`).toBeTruthy();
        expect(ex.feedback?.f3ExplainFa, `${slug}/${id}: f3 missing`).toBeTruthy();
        const opts = ex.options ?? [];
        expect(Object.keys(ex.distractorRationaleFa ?? {}).length, `${slug}/${id}: rationales missing`).toBe(
          opts.length - 1,
        );
        // F4 pointer: the drill/readiness banks may omit it (the type marks
        // it optional), but an AUTHORED pointer must resolve to a shipped
        // teaching block — a dangling one is always a bug.
        if (ex.referenceBlockId) {
          expect(
            blockIds.has(ex.referenceBlockId),
            `${slug}/${id}: dangling referenceBlockId ${ex.referenceBlockId}`,
          ).toBe(true);
        }
        expect(ex.assessmentRole, `${slug}/${id}: not a practice item`).toBe('practice');
      }
    }
    // the in-walk reviews always return to the teaching cards: every one of
    // their items carries the F4 pointer back into the walk
    for (const slug of ['stn-kana-05-review-aks', 'stn-kana-09-review-tn']) {
      const station = chapter.stations.find((s) => s.slug === slug)!;
      const exs = chapter.exercises as Record<string, Exercise>;
      for (const id of station.blocks.flatMap((b) => (b.kind === 'exercise' ? b.exerciseIds : []))) {
        expect(exs[id]!.referenceBlockId, `${slug}/${id}: referenceBlockId missing`).toBeTruthy();
      }
    }
  });
});
