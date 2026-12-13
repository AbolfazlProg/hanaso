/**
 * HANASO — the REAL kanji stations regression tests (AUDIO-UNIT/KANJI
 * 2026-11-23 §۲/§۳ — the permanent CI battery for the chapter-02 dedicated
 * kanji stations: 人 kj-4eba / 国 kj-56fd — redesign v3: ONE kanji per station).
 *
 * Each expectation maps to a mission rule («کانجی فقط پس از یادگیری واژه‌های
 * حاملش، در یک ایستگاه مستقل و با آموزش اصولی معرفی شود» — and the engine
 * must guarantee it, not the authoring agent's diligence):
 *   - the kanji lives in the N5 reference (K5);
 *   - the station is DEDICATED (type kanji) and carries ONE kanji-card (K1/K4);
 *   - every anchor word is TAUGHT BEFORE the station;
 *   - the kanji is taught ONLY by its dedicated card (presence in dialogue
 *     or examples is NOT teaching — the registry reflects that);
 *   - no kanji assessment precedes its dedicated teaching (R5 over the registry);
 *   - the deck honors the kanji station contract (C-type-structure) and the
 *     packet→d1-engage rule with kanji-cards as cards;
 *   - writing-practice carries ONE kanji and only the station's target (K7).
 */
import { describe, expect, it } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { getChapter } from '@/modules/curriculum/content';
import { buildKnowledgeRegistry } from '@/modules/curriculum/knowledge/registry';
import { gateEqa12 } from '@/modules/curriculum/knowledge/kanji-contract';
import { KANJI_ITEMS_BY_ID, kanjiInSurface } from '@/modules/curriculum/kanji';
import { collectChapterSurfaces } from '@/modules/curriculum/knowledge/surfaces';
import { stationsInWalkOrder } from '@/modules/curriculum/eqa/model';
import { toClientStation, stripStationAnswerMaterial } from '@/modules/curriculum/client-transport';

function fm01() {
  return getChapter('first-meeting-01')!;
}

const KANJI_STATIONS = [
  {
    slug: 'stn-fm01-23-kanji',
    order: 25,
    kanjiId: 'kj-4eba',
    literal: '人',
    cardId: 'blk-kj25-card-hito',
    writingId: 'blk-kj25-writing',
    fsrs: ['kj-rec-kj-4eba', 'kj-wri-kj-4eba'],
  },
  {
    slug: 'stn-fm01-kanji-kuni',
    order: 26,
    kanjiId: 'kj-56fd',
    literal: '国',
    cardId: 'blk-kj26-card-kuni',
    writingId: 'blk-kj26-writing',
    fsrs: ['kj-rec-kj-56fd', 'kj-wri-kj-56fd'],
  },
] as const;

describe('KANJI §۲ — the two dedicated stations of chapter 02 (the real v3 path)', () => {
  it('exists, is DEDICATED (type kanji), is core, and carries ONE kanji-card each', () => {
    const chapter = fm01();
    for (const spec of KANJI_STATIONS) {
      const station = chapter.stations.find((s) => s.slug === spec.slug);
      expect(station, `${spec.slug} must exist`).toBeTruthy();
      expect(station!.type).toBe('kanji');
      expect(station!.core).toBe(true);
      expect(station!.order).toBe(spec.order);
      const cards = station!.blocks.filter((b) => b.kind === 'kanji-card');
      expect(cards).toHaveLength(1);
      expect((cards[0] as { kanjiId: string }).kanjiId).toBe(spec.kanjiId);
      expect(cards[0]!.id).toBe(spec.cardId);
    }
  });

  it('declares its kanji in chapter.kanji (kj-4eba 人 / kj-56fd 国) with anchor words', () => {
    const kanji = fm01().kanji ?? [];
    expect(kanji.map((k) => k.kanjiId).sort()).toEqual(['kj-4eba', 'kj-56fd']);
    const jin = kanji.find((k) => k.kanjiId === 'kj-4eba')!;
    expect(jin.anchorWordIds).toEqual(['voc-nihonjin', 'voc-chuugokujin', 'voc-iranjin', 'voc-kankokujin']);
    expect(jin.fsrs.rec).toBe('kj-rec-kj-4eba');
    expect(jin.fsrs.wri).toBe('kj-wri-kj-4eba');
    const kuni = kanji.find((k) => k.kanjiId === 'kj-56fd')!;
    expect(kuni.anchorWordIds).toEqual(['voc-chuugokujin', 'voc-kankokujin']);
  });

  it('the kanji are chosen from the N5 reference with ≥2 taught anchor words (the selection rule)', () => {
    const chapter = fm01();
    for (const k of chapter.kanji ?? []) {
      const ref = KANJI_ITEMS_BY_ID.get(k.kanjiId);
      expect(ref, `${k.kanjiId} in the N5 reference (K5)`).toBeTruthy();
      expect(ref!.literal.length).toBe(1);
      expect(k.anchorWordIds.length).toBeGreaterThanOrEqual(2);
      for (const wid of k.anchorWordIds) {
        const w = chapter.words.find((x) => x.id === wid);
        expect(w, `${wid} registered`).toBeTruthy();
        expect(w!.term.includes(ref!.literal), `${w!.term} carries ${ref!.literal}`).toBe(true);
      }
    }
  });

  it('EQA-12 passes CLEAN on the real chapter (declarations ↔ teaching in sync both ways)', () => {
    const chapter = fm01();
    const registry = buildKnowledgeRegistry([chapter]);
    const findings = gateEqa12(chapter, registry);
    expect(findings, findings.map((f) => f.messageFa).join('\n')).toEqual([]);
  });

  it('the registry marks each kanji taught ONLY at its dedicated station', () => {
    const chapter = fm01();
    const registry = buildKnowledgeRegistry([chapter]);
    for (const spec of KANJI_STATIONS) {
      const entry = registry.byId.get(spec.kanjiId);
      expect(entry, `${spec.kanjiId} registered`).toBeTruthy();
      expect(entry!.kind).toBe('kanji');
      expect(entry!.firstTaught.stationSlug).toBe(spec.slug);
      expect(entry!.firstTaught.blockId).toBe(spec.cardId);
    }
  });

  it('no kanji assessment precedes its dedicated teaching (R5: teach-before-assess in deck order)', () => {
    const chapter = fm01();
    for (const spec of KANJI_STATIONS) {
      const station = chapter.stations.find((s) => s.slug === spec.slug)!;
      const cardIndex = station.blocks.findIndex((b) => b.id === spec.cardId);
      for (const block of station.blocks) {
        if (block.kind !== 'exercise') continue;
        const blockIdx = station.blocks.indexOf(block);
        for (const id of block.exerciseIds) {
          const ex = chapter.exercises[id]!;
          const assessed = [ex.targetConcept, ...(ex.assessesConcepts ?? [])].filter((c) => c.startsWith('kj-'));
          for (const c of assessed) {
            expect(c, `${ex.id} assesses the station's own kanji`).toBe(spec.kanjiId);
            expect(cardIndex, `${ex.id} assesses ${c} AFTER its kanji-card`).toBeLessThan(blockIdx);
          }
        }
      }
    }
  });

  it('each station satisfies the kanji type contract and the packet→d1-engage rule', () => {
    const chapter = fm01();
    for (const spec of KANJI_STATIONS) {
      const station = chapter.stations.find((s) => s.slug === spec.slug)!;
      expect(station.blocks.some((b) => b.kind === 'kanji-card')).toBe(true);
      const blocks = station.blocks;
      for (let i = 0; i < blocks.length; i += 1) {
        if (blocks[i]!.kind !== 'kanji-card') continue;
        const next = blocks[i + 1];
        expect(next?.kind, 'the card packet is followed by an exercise block').toBe('exercise');
        const firstId = (next as { exerciseIds: string[] }).exerciseIds[0]!;
        expect(chapter.exercises[firstId]!.difficulty, `${firstId} is the immediate d1 engage`).toBe(1);
      }
      expect(station.blocks.at(-1)!.kind).toBe('wrap-up');
      const writing = station.blocks.find((b) => b.kind === 'writing-practice') as
        { kind: 'writing-practice'; characters: string[] } | undefined;
      expect(writing, 'the stroke-order writing practice block').toBeTruthy();
      expect(writing!.characters).toEqual([spec.literal]);
    }
  });

  it('the KanjiVG stroke data is committed for both kanji (writing-data files)', () => {
    const web = path.join(process.cwd(), 'apps', 'web');
    const roots = [path.join(web, 'public', 'writing-data'), path.join(process.cwd(), 'public', 'writing-data')];
    const dir = roots.find((p) => existsSync(path.join(p, 'index.json')))!;
    for (const literal of ['人', '国']) {
      const file = path.join(dir, `${literal}.json`);
      expect(existsSync(file), `${literal}.json stroke data committed`).toBe(true);
      const data = JSON.parse(readFileSync(file, 'utf8')) as { strokes?: unknown[] };
      expect(data.strokes?.length ?? 0).toBeGreaterThan(0);
    }
  });

  it('each station enrolls only its own kj-rec/kj-wri cards (no duplicate FSRS identity)', () => {
    const chapter = fm01();
    const all: string[] = [];
    for (const spec of KANJI_STATIONS) {
      const station = chapter.stations.find((s) => s.slug === spec.slug)!;
      expect(station.fsrsItems).toEqual(spec.fsrs);
      all.push(...station.fsrsItems);
    }
    expect(new Set(all).size).toBe(all.length);
    for (const k of chapter.kanji ?? []) {
      const station = chapter.stations.find(
        (s) => s.fsrsItems.includes(k.fsrs.rec) || s.fsrsItems.includes(k.fsrs.wri),
      )!;
      expect(station.fsrsItems).toContain(k.fsrs.rec);
      expect(station.fsrsItems).toContain(k.fsrs.wri);
    }
  });

  it("the walk order keeps every kanji station AFTER its anchor words' teaching stations", () => {
    const chapter = fm01();
    const ordered = stationsInWalkOrder(chapter);
    for (const spec of KANJI_STATIONS) {
      const stationPos = ordered.findIndex((s) => s.slug === spec.slug);
      const k = chapter.kanji!.find((x) => x.kanjiId === spec.kanjiId)!;
      for (const wid of k.anchorWordIds) {
        const registry = buildKnowledgeRegistry([chapter]);
        const taughtAt = registry.taughtAt.get(wid);
        expect(taughtAt, `${wid} taught (registered)`).toBeTruthy();
        expect(
          ordered.findIndex((s) => s.slug === taughtAt!.stationSlug),
          `${wid} taught before the kanji station`,
        ).toBeLessThan(stationPos);
      }
    }
  });

  /* ── K6: a kanji-station question may only involve the station's own target
   * kanji. Permanent battery: each real station is pinned clean AND the engine
   * rule itself is mutation-tested (an out-of-target kanji MUST produce a violation). */
  describe('K6 — kanji-station question scope (only the target kanji)', () => {
    it('each REAL station is clean: only its own target kanji in any assess surface', () => {
      const chapter = fm01();
      for (const spec of KANJI_STATIONS) {
        const station = chapter.stations.find((s) => s.slug === spec.slug)!;
        const targets = new Set(
          station.blocks
            .filter((b) => b.kind === 'kanji-card')
            .map((b) => KANJI_ITEMS_BY_ID.get((b as { kanjiId: string }).kanjiId)?.literal),
        );
        expect([...targets]).toEqual([spec.literal]);
        const surfaces = collectChapterSurfaces(chapter).filter(
          (s) => s.stationSlug === spec.slug && s.role === 'assess',
        );
        expect(surfaces.length).toBeGreaterThan(0);
        for (const surface of surfaces) {
          for (const literal of kanjiInSurface(surface.text)) {
            expect(
              targets.has(literal),
              `${surface.exerciseId ?? surface.blockId} · ${surface.field}: «${literal}»`,
            ).toBe(true);
          }
        }
      }
    });

    it('the retired offenders are gone: no 入/八/大/中/日/学/韓/本 in any kanji-station question', () => {
      const chapter = fm01();
      const offenders = new Set(['入', '八', '大', '中', '日', '学', '韓', '本']);
      for (const spec of KANJI_STATIONS) {
        const surfaces = collectChapterSurfaces(chapter).filter(
          (s) => s.stationSlug === spec.slug && s.role === 'assess',
        );
        for (const surface of surfaces) {
          for (const literal of kanjiInSurface(surface.text)) {
            expect(offenders.has(literal), `retired distractor «${literal}» back in ${surface.field}`).toBe(false);
          }
        }
      }
    });

    it('the ENGINE rejects a kanji-station question that smuggles another kanji (mutation)', () => {
      const chapter = fm01();
      const registry = buildKnowledgeRegistry([chapter]);
      const poisoned = JSON.parse(JSON.stringify(chapter)) as typeof chapter;
      const ex = poisoned.exercises['ex-fm01-kj26-cloze']!;
      ex.options = [
        { id: 'a', label: '大学' },
        { id: 'b', label: '人' },
        { id: 'c', label: '国' },
      ];
      ex.correctOptionId = 'c';
      const findings = gateEqa12(poisoned, registry);
      const k6 = findings.filter((f) => f.rule === 'kanji-exercise-outside-target');
      expect(k6.length).toBeGreaterThanOrEqual(1);
      expect(k6[0]!.messageFa).toContain('«大»');
      expect(gateEqa12(chapter, registry).filter((f) => f.rule === 'kanji-exercise-outside-target')).toEqual([]);
    });

    it('carrier words still TAUGHT BEFORE the station (K3 unchanged by the scope rewrite)', () => {
      const chapter = fm01();
      const registry = buildKnowledgeRegistry([chapter]);
      const findings = gateEqa12(chapter, registry);
      expect(findings.filter((f) => f.rule !== 'kanji-exercise-outside-target')).toEqual([]);
    });
  });

  /* ── KANJI-WRITE-FIX §۱: the engine splits every MULTI-kanji writing deck into
   * one slide per kanji. The v3 stations author ONE kanji each, so each deck
   * passes through as a single slide with its own characters. */
  describe('KANJI-WRITE-FIX §۱ — one kanji per writing slide', () => {
    it('toClientStation keeps each v3 one-kanji deck as a single slide', () => {
      const chapter = fm01();
      for (const spec of KANJI_STATIONS) {
        const station = chapter.stations.find((s) => s.slug === spec.slug)!;
        const client = toClientStation(station);
        const decks = client.blocks.filter((b) => b.kind === 'writing-practice');
        expect(decks.map((b) => b.id)).toEqual([spec.writingId]);
        expect(decks.map((b) => (b as { characters: string[] }).characters)).toEqual([[spec.literal]]);
      }
    });

    it('stripStationAnswerMaterial applies the same single-slide law', () => {
      const chapter = fm01();
      for (const spec of KANJI_STATIONS) {
        const station = chapter.stations.find((s) => s.slug === spec.slug)!;
        const stripped = stripStationAnswerMaterial(station);
        const decks = stripped.blocks.filter((b) => b.kind === 'writing-practice');
        expect(decks.map((b) => (b as { characters: string[] }).characters)).toEqual([[spec.literal]]);
      }
    });

    it('a KANA deck passes through UNCHANGED (one drill block — the owner reference)', () => {
      const kanaChapter = getChapter('kana-foundation-01')!;
      const h1 = kanaChapter.stations.find((s) => s.slug === 'stn-kana-02-hira-vowels')!;
      const client = toClientStation(h1);
      const decks = client.blocks.filter((b) => b.kind === 'writing-practice');
      expect(decks.length).toBe(1);
      expect(decks[0]!.id).toBe((h1.blocks.find((b) => b.kind === 'writing-practice') as { id: string }).id);
      expect((decks[0] as { characters: string[] }).characters.length).toBe(5); // あ い う え お
    });
  });

  describe('K7 — the kanji-station WRITING scope (engine guard for future kanji stations)', () => {
    it('the REAL stations are clean (K7 finds nothing)', () => {
      const chapter = fm01();
      const registry = buildKnowledgeRegistry([chapter]);
      const findings = gateEqa12(chapter, registry);
      expect(findings.filter((f) => f.rule.startsWith('kanji-writing-'))).toEqual([]);
    });

    it('the ENGINE rejects a writing deck that smuggles an off-target kanji (mutation)', () => {
      const chapter = fm01();
      const registry = buildKnowledgeRegistry([chapter]);
      const poisoned = JSON.parse(JSON.stringify(chapter)) as typeof chapter;
      const station = poisoned.stations.find((s) => s.slug === 'stn-fm01-kanji-kuni')!;
      const deck = station.blocks.find((b) => b.kind === 'writing-practice') as {
        kind: 'writing-practice';
        characters: string[];
      };
      deck.characters = ['国', '本']; // 本 — off-target for this station
      const findings = gateEqa12(poisoned, registry);
      const k7 = findings.filter((f) => f.rule === 'kanji-writing-outside-target');
      expect(k7.length).toBeGreaterThanOrEqual(1);
      expect(k7[0]!.messageFa).toContain('«本»');
    });

    it('the ENGINE rejects kanji writing practice outside a dedicated kanji station (mutation)', () => {
      const chapter = fm01();
      const registry = buildKnowledgeRegistry([chapter]);
      const poisoned = JSON.parse(JSON.stringify(chapter)) as typeof chapter;
      const vocabStation = poisoned.stations.find((s) => s.slug === 'stn-fm01-02-vocab')!;
      vocabStation.blocks.push({
        kind: 'writing-practice',
        id: 'wp-smuggled-jin',
        characters: ['人'],
        initialMode: 'guided',
      } as never);
      const findings = gateEqa12(poisoned, registry);
      const k7 = findings.filter((f) => f.rule === 'kanji-writing-outside-kanji-station');
      expect(k7.length).toBeGreaterThanOrEqual(1);
      expect(k7[0]!.messageFa).toContain('人');
    });
  });
});
