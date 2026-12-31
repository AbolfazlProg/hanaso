/**
 * HANASO — Learner QA regression tests (MISSION 3 — learner QA audit 2026-12).
 *
 * Each block pins one finding of `docs/qa/learner-qa-audit-2026-12/LEARNER_QA_FINDINGS.json`
 * at its ROOT: the engine rule or the authored content, whichever leaked to the
 * learner. A regression here means a learner would see the defect again in the
 * real walk — never only a test-only shape.
 */
import { describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { getChapter } from '@/modules/curriculum/content';
import type { Chapter, Exercise, Station, TeachingBlock } from '@/modules/curriculum/types';
import { composeStationRunnerData } from '@/modules/curriculum/station-payload';
import { isRealAudioUrl } from '@/modules/audio/real-audio';
import { displayBlank } from '@/modules/curriculum/blank';
import { loadDialogue } from '@/modules/dialogue/server';
import { compileEngineChapter } from '@/modules/lesson-engine';
import { engineChapterSchema } from '@/modules/lesson-engine/types';
import { parse as parseYaml } from 'yaml';

const PERSIAN = /[\u0600-\u06FF]/;
const l02 = () => getChapter('n5-lesson-02') as Chapter;
const fm01 = () => getChapter('first-meeting-01') as Chapter;
const blocksOf = (st: Station): TeachingBlock[] => st.blocks as TeachingBlock[];
const allBlocks = (ch: Chapter): TeachingBlock[] => ch.stations.flatMap(blocksOf);
const titleOf = (b: TeachingBlock): string => ((b as { titleFa?: unknown }).titleFa ?? '') as string;
const bodyOf = (b: TeachingBlock): string => ((b as { bodyFa?: unknown }).bodyFa ?? '') as string;

describe('L3-0008 — Lesson 2 station titles are learner-facing headings', () => {
  it('every station carries a short Persian title distinct from the author objective', () => {
    for (const st of l02().stations) {
      expect(PERSIAN.test(st.titleFa), `${st.slug} title has Persian`).toBe(true);
      expect(st.titleFa.length, `${st.slug} title length`).toBeLessThanOrEqual(60);
      expect(st.titleFa.startsWith('زبان‌آموز'), `${st.slug} is not the objective sentence`).toBe(false);
      expect(st.titleFa.trim()).not.toBe(st.objectiveFa.trim());
    }
  });
});

describe('L3-0021 / L3-0022 — block titles and highlight labels', () => {
  it('no Lesson 2 block title is an authoring code (goal id) or an English word', () => {
    for (const b of allBlocks(l02())) {
      const t = titleOf(b);
      if (t.length === 0) continue; // the title-less intro block
      expect(PERSIAN.test(t), `${b.id} title «${t}»`).toBe(true);
    }
  });
  it('the authoring meta word «هایلایت» never reaches a learner-facing body', () => {
    for (const b of allBlocks(l02())) expect(bodyOf(b)).not.toContain('هایلایت:');
  });
  it('compile: a card without title/text never lowers the goal id as the title', () => {
    const draft = parseYaml(readFileSync('content/lesson-engine/n5-lesson-02.yaml', 'utf8'));
    /* MISSION-5 2026-12-31 — chapter 2A: every key-sentence card of the authored draft carries an authored Persian
     * title (0 cards of the historical «textJa only» leak shape — the authored draft is clean), so
     * the leak shape is SYNTHESIZED here on every textJa card: strip title + text, compile, and the
     * compiler must still head each slide with a learner-facing title, never the goal id. */
    let leakShaped = 0;
    let stripped = 0;
    for (const st of draft.stations) {
      for (const step of st.steps) {
        const c = step.card;
        if (c && c.textJa && !c.titleFa) leakShaped += 1;
        if (c && c.textJa) {
          delete c.titleFa;
          delete c.textFa;
          stripped += 1;
        }
      }
    }
    expect(stripped).toBe(77); /* round 5: authored key-sentence cards */ // the authored 2A key-sentence cards (MISSION-5 2026-12-31)
    expect(leakShaped).toBe(0);
    const { chapter, findings } = compileEngineChapter(engineChapterSchema.parse(draft));
    expect(findings.filter((f) => f.rule === 'C-TITLE-LEAK')).toEqual([]);
    for (const b of allBlocks(chapter as Chapter)) {
      const t = titleOf(b);
      if (t) expect(PERSIAN.test(t)).toBe(true);
    }
  });
});

describe('L3-0028 — one answer tray per exercise', () => {
  it('no Lesson 2 exercise carries both the word-order and the template builders', () => {
    for (const ex of Object.values(l02().exercises) as Exercise[]) {
      expect(!!ex.chunks && !!ex.chips, `${ex.id} has two trays`).toBe(false);
      if (ex.type === 'word-order') expect(ex.acceptedChipOrder, `${ex.id} chips key`).toBeUndefined();
    }
  });
});

describe('L3-0032 — the mastery gate never shows the answer above the options', () => {
  const chapters = ['first-meeting-01', 'n5-lesson-02'];
  for (const slug of chapters) {
    it(`${slug}: no gate item's Japanese prompt contains its correct option`, () => {
      const ch = getChapter(slug) as Chapter;
      const gate = (Object.values(ch.exercises) as Exercise[]).filter((e) => e.assessmentRole.startsWith('mastery_'));
      expect(gate.length).toBeGreaterThan(0);
      for (const ex of gate) {
        const answer = ex.options?.find((o) => o.id === ex.correctOptionId)?.label.trim();
        if (ex.promptJa && answer)
          expect(ex.promptJa.includes(answer), `${ex.id} promptJa leaks the answer`).toBe(false);
      }
    });
  }
  it('Lesson 2 cloze gate items keep their sentence with a blank', () => {
    const gate = (Object.values(l02().exercises) as Exercise[]).filter(
      (e) => e.assessmentRole.startsWith('mastery_') && /＿＿|__/.test(e.promptFa),
    );
    expect(gate.length).toBe(6); // MISSION-5 2026-12-31 — chapter 2A: 6 of the 13 bank items are cloze; the other 7 are whole-sentence / situation / listening items (no blank marker)
    expect([...new Set(gate.map((ex) => ex.assessmentRole))].sort()).toEqual(['mastery_M2', 'mastery_M3']);
    for (const ex of gate) {
      /* the sentence reaches the gate with exactly ONE blank, never the solved run: either the
       * compiler blanked the authored solved sentence (clozeTokens: one null, no promptJa) or — the
       * authored 2A shape — the author wrote the blank into promptJa (one ＿＿ after displayBlank). */
      const nulls = ex.clozeTokens?.filter((t) => t === null).length ?? 0;
      const runs = ex.promptJa ? (displayBlank(ex.promptJa).match(/＿＿/g) ?? []).length : 0;
      expect(nulls + runs, `${ex.id} exactly one blank`).toBe(1);
      expect(!!ex.clozeTokens || !!ex.promptJa, `${ex.id} keeps its sentence`).toBe(true);
      if (ex.clozeTokens) expect(ex.promptJa, `${ex.id} promptJa`).toBeUndefined();
      else expect(ex.promptJa, `${ex.id} promptJa keeps the blank`).toMatch(/＿|__/);
      const answer = ex.options?.find((o) => o.id === ex.correctOptionId)?.label ?? '';
      expect(`${ex.promptJa ?? ''}${(ex.clozeTokens ?? []).join(' ')}`, `${ex.id} hides the answer`).not.toContain(
        answer,
      );
      expect(displayBlank(ex.promptFa).match(/＿＿/g)?.length, `${ex.id} promptFa one blank`).toBe(1);
    }
  });
});

describe('L3-0017 — honest audio: placeholder tones are never the sentence audio', () => {
  it('isRealAudioUrl refuses the /poc-audio/ placeholder path', () => {
    expect(isRealAudioUrl('/poc-audio/s-n5-lesson-02-l1.wav')).toBe(false);
    expect(isRealAudioUrl('/audio/dialogues/s-first-meeting-01-l2.opus')).toBe(true);
    expect(isRealAudioUrl('')).toBe(false);
  });
  /* MISSION-5 2026-12-31 — chapter 2A: the lesson ships REAL VOICEVOX audio for all 12 lines, so the honest-audio law
   * takes its positive form — every 2A station payload resolves a real URL for every line and the
   * placeholder path never ships (the old «audio unavailable» degradation was the 2A replacement's
   * pre-production state). */
  it('every Lesson 2A station payload ships real audio for all 12 lines and no placeholder URL', () => {
    const lines = Array.from({ length: 12 }, (_, i) => `s-n5-lesson-02-l${i + 1}`);
    for (const st of l02().stations) {
      const data = composeStationRunnerData('n5-lesson-02', st.slug);
      expect(data, `${st.slug} payload`).not.toBeNull();
      expect(data!.audioAvailable, `${st.slug} audioAvailable`).toBe(true);
      expect(Object.keys(data!.audioByLine).sort()).toEqual([...lines].sort()); // line ids sort lexicographically (l10 < l2)
      for (const url of Object.values(data!.audioByLine)) {
        expect(isRealAudioUrl(url), `${st.slug} real url`).toBe(true);
        expect(url).not.toContain('poc-audio');
      }
    }
  });
  it('Lesson 1 (real recordings) keeps its line audio enabled', () => {
    const data = composeStationRunnerData('first-meeting-01', 'stn-fm01-01-anchor');
    expect(data!.audioAvailable).toBe(true);
    expect(Object.keys(data!.audioByLine).length).toBeGreaterThan(0);
  });
});

describe('L3-0009 / L3-0013 — Lesson 1 content fixes', () => {
  const faStrings = (ch: Chapter): string[] => {
    const out: string[] = [];
    const walk = (v: unknown): void => {
      if (typeof v === 'string') out.push(v);
      else if (Array.isArray(v)) v.forEach(walk);
      else if (v && typeof v === 'object') Object.values(v as object).forEach(walk);
    };
    walk({ stations: ch.stations, exercises: ch.exercises, words: ch.words });
    return out;
  };
  it('no Persian string uses the Japanese この as the Persian «این»', () => {
    const offenders = faStrings(fm01()).filter((s) => /この(?=[\s\u200c]*[\u0600-\u06FF])/.test(s));
    expect(offenders).toEqual([]);
  });
  it('the そうですか cloze blanks the copula and is not duplicated', () => {
    const ex = fm01().exercises['ex-fm01-e18-cloze']!;
    expect(ex.promptJa).toBe('そう___か。');
    expect(ex.clozeTokens).toEqual(['そう', null, 'か。']);
    expect(ex.options?.find((o) => o.id === ex.correctOptionId)?.label).toBe('です');
    const meaning = fm01().exercises['ex-fm01-e18-meaning']!;
    expect(meaning.type).toBe('gist-select'); // recall-first (EQA-3): comprehension, not recognition
    expect(meaning.promptFa).not.toBe(ex.promptFa);
    // no two exercises of one station block share type + Persian prompt + key
    for (const st of fm01().stations) {
      const seen = new Set<string>();
      for (const b of blocksOf(st)) {
        const ids = (b as { exerciseIds?: string[] }).exerciseIds ?? [];
        for (const id of ids) {
          const e = fm01().exercises[id];
          if (!e) continue;
          const key = e.options?.find((o) => o.id === e.correctOptionId)?.label ?? (e.correctOrder ?? []).join('>');
          const sig = [e.type, e.promptFa, e.promptJa ?? '', key].join('|');
          expect(seen.has(sig), `${st.slug}: duplicate exercise ${id}`).toBe(false);
          seen.add(sig);
        }
      }
    }
  });
});

/* MISSION-5 2026-12-31 — chapter 2A: n5-lesson-02 ships NO kanji (母/父 belong to chapter 2B), so the writing-practice law
 * is re-targeted to the shipped chapter that DOES have dedicated kanji stations (fm01's 人/国), and
 * the new truth is pinned: a kanji-less chapter must not ship a kanji card or a writing block. */
describe('L3-0037 — kanji stations ship the in-app writing practice (chapter 2A: the fm01 kanji stations)', () => {
  it('Lesson 2A declares no kanji and ships no kanji card / writing-practice block (母/父 are chapter 2B)', () => {
    expect(l02().kanji ?? []).toEqual([]);
    const kinds = allBlocks(l02()).map((b) => b.kind);
    expect(kinds).not.toContain('kanji-card');
    expect(kinds).not.toContain('writing-practice');
    expect(
      l02()
        .stations.map((s) => s.slug)
        .some((slug) => slug.includes('kanji')),
    ).toBe(false);
  });
  it.each([
    ['stn-fm01-23-kanji', '人'],
    ['stn-fm01-kanji-kuni', '国'],
  ])('%s has a writing-practice block for %s with shipped stroke data', (slug, literal) => {
    const st = fm01().stations.find((s) => s.slug === slug)!;
    const wp = blocksOf(st).find((b) => b.kind === 'writing-practice') as { characters?: string[] } | undefined;
    expect(wp?.characters).toEqual([literal]);
    expect(readFileSync(`public/writing-data/${literal}.json`, 'utf8').length).toBeGreaterThan(100);
  });
});

/* ───────────────────────── CP8 — P2 / P3 regressions ───────────────────────── */

import { redactExerciseAnswerKeys } from '@/modules/curriculum/grading';
import type { GradableExercise } from '@/modules/curriculum/grade-key';
import { skillLabel } from '@/components/curriculum/exercise-session';
import { gateExplanation } from '@/components/curriculum/mastery-gate';
import { fa } from '@/messages/fa';
import { CHAPTER_FIRST_MEETING } from '@/modules/curriculum/content';

describe('L3-0012 — answer-key redaction never breaks neighbouring words', () => {
  it('the redaction law stays substring-wide; the fix lives in the authored copy (no key substring before the reveal)', () => {
    const ex = {
      id: 'x',
      type: 'meaning-select',
      options: [
        { id: 'a', label: 'です' },
        { id: 'b', label: 'ですか' },
      ],
      correctOptionId: 'a',
    } as unknown as GradableExercise;
    expect(redactExerciseAnswerKeys(ex, 'پاسخ です است.')).toBe('پاسخ … است.');
    const offenders: string[] = [];
    for (const ch of [fm01(), l02()]) {
      for (const e of Object.values(ch.exercises) as Exercise[]) {
        const key = e.options?.find((o) => o.id === e.correctOptionId)?.label.trim();
        if (!key || key.length < 2) continue;
        for (const [where, text] of [
          ['f1', e.feedback?.f1Fa],
          ['f2', e.feedback?.f2HintFa],
          ...Object.entries(e.distractorRationaleFa ?? {}),
        ] as [string, string | undefined][]) {
          if (text && text.includes(key)) offenders.push(`${ch.slug}/${e.id}/${where}`);
        }
      }
    }
    expect(offenders).toEqual([]);
  });
  it('an ordering answer keeps the per-tile no-leak law (R3) — and the authored hints no longer name tiles', () => {
    const ex = {
      id: 'o',
      type: 'word-order',
      chunks: [
        { id: 't0', ja: 'ちち' },
        { id: 't1', ja: 'はは' },
        { id: 't2', ja: 'と' },
        { id: 't3', ja: 'わたし' },
      ],
      correctOrder: ['t0', 't1', 't2', 't3'],
    } as unknown as GradableExercise;
    expect(redactExerciseAnswerKeys(ex, 'ちち はは と わたし')).toBe('… … … …');
    /* MISSION-5 2026-12-31 — chapter 2A: the law is every ordering item of the lesson (13 word-order exercises), not two
     * hand-picked ids — a tile named in a pre-reveal hint is masked to «…» by the redaction above. */
    const ordering = (Object.values(l02().exercises) as Exercise[]).filter((e) => e.chunks && e.correctOrder);
    expect(ordering.length).toBeGreaterThanOrEqual(10);
    for (const e of ordering) {
      for (const tile of e.chunks!) {
        expect(e.feedback.f1Fa, `${e.id} f1 names tile ${tile.ja}`).not.toContain(tile.ja);
        expect(e.feedback.f2HintFa, `${e.id} f2 names tile ${tile.ja}`).not.toContain(tile.ja);
      }
      expect(
        redactExerciseAnswerKeys(e as GradableExercise, e.feedback.f2HintFa),
        `${e.id} hint survives redaction`,
      ).toBe(e.feedback.f2HintFa);
    }
  });
});

describe('L3-0030 — «شنیداری» only when there is a sound', () => {
  it('a text-only item tagged listening reads as reading; a real listening item keeps its label', () => {
    expect(skillLabel({ type: 'meaning-select', targetSkill: 'listening' } as never, true)).toBe('خواندن');
    expect(skillLabel({ type: 'meaning-select', targetSkill: 'listening', audioLineRef: 'l1' } as never, false)).toBe(
      'خواندن',
    );
    expect(skillLabel({ type: 'meaning-select', targetSkill: 'listening', audioLineRef: 'l1' } as never, true)).toBe(
      'شنیداری',
    );
    expect(skillLabel({ type: 'rule-listening', targetSkill: 'listening' } as never, true)).toBe('شنیداری');
    expect(skillLabel({ type: 'cloze', targetSkill: 'grammar' } as never, true)).toBe('گرامر');
  });
});

describe('L3-0033..L3-0036 — mastery gate copy and feedback', () => {
  it('the duplicated «پاسخ درست» prefix is stripped from a gate explanation', () => {
    expect(gateExplanation('پاسخ درست: しごとの しりょう — پیوند の.')).toBe('پیوند の.');
    expect(gateExplanation('پاسخ درست: 父.')).toBe('父.');
    expect(gateExplanation('برای دو نفر شکل ویژه داریم.')).toBe('برای دو نفر شکل ویژه داریم.');
  });
  it('the retry and answered-counter labels exist', () => {
    expect(fa.curriculum.gateRetry).toBe('آزمون دوباره');
    expect(fa.curriculum.gateAnsweredCount).toBe('پاسخ‌داده‌شده'); // the JSX adds the single ':' separator (CP12: no «::»)
  });
});

describe('L3-0015 — dialogue item labels resolve across chapters', () => {
  it('Lesson 1’s こんにちは has a learner-facing label inside Lesson 2', () => {
    const data = composeStationRunnerData('n5-lesson-02', 'stn-l02a-01-anchor');
    expect(data).not.toBeNull();
    expect(data!.dialogueItemLabels['chrk-konnichiwa']).toMatch(/こんにちは/);
  });
});

describe('L3-0023 / L3-0025 / L3-0031 — Lesson 2 learner-facing text hygiene', () => {
  const strings = (ch: Chapter): string[] => {
    const out: string[] = [];
    const walk = (v: unknown): void => {
      if (typeof v === 'string') out.push(v);
      else if (Array.isArray(v)) v.forEach(walk);
      else if (v && typeof v === 'object') Object.values(v as object).forEach(walk);
    };
    walk({
      stations: ch.stations,
      exercises: ch.exercises,
      words: ch.words,
      expressions: ch.expressions,
      grammar: ch.grammar,
    });
    return out;
  };
  it('no authoring «جزوه» reference reaches the learner', () => {
    expect(strings(l02()).filter((s) => s.includes('جزوه'))).toEqual([]);
  });
  it('scene romaji is word-spaced and the untaught じゃありません is gone', () => {
    expect(strings(l02()).filter((s) => /^[a-z]{14,}$/.test(s))).toEqual([]);
    // CP12 (production r01): the law above only caught a WHOLE fused line; the
    // dialogue romaji still showed «watashidesu», «konohitowa», «gokazokuwa» as
    // single tokens. Every Latin token is now either short or a real word.
    const realWords = new Set([
      'konnichiwa',
      'gozaimasu',
      'itadakimasu',
      'ojamashimasu',
      'gomenkudasai',
      'arigatoo',
      'imootosan',
      'otoutosan',
      'imoutosan',
      'musumesan',
      'musukosan',
      'ochadesu',
    ]);
    const fused: string[] = [];
    for (const s0 of strings(l02())) {
      if (!/^[a-z ,.·→/()]+$/.test(s0) || !/\s/.test(s0)) continue; // multi-word romaji lines only (ids carry : _ -)
      for (const t of s0.split(/[\s,.·→/()]+/)) {
        if (t.length >= 9 && !realWords.has(t.toLowerCase())) fused.push(`${t} ← ${s0.slice(0, 50)}`);
      }
    }
    expect(fused).toEqual([]);
    // …and no English author note rides a learner line (r01 still showed
    // «the two family trees» as the reading of the optional family-tree card).
    const ENGLISH = /\b(the|and|of|with|for|ladder|trees?|family|other|person|people)\b/i;
    expect(
      strings(l02()).filter((s0) => /^[A-Za-z][A-Za-z ,.·→/()]*$/.test(s0) && /\s/.test(s0) && ENGLISH.test(s0)),
    ).toEqual([]);
    expect(strings(l02()).filter((s) => s.includes('じゃありません'))).toEqual([]);
  });
});

describe('L3-0004 — hints no longer spell out the answer', () => {
  it('no Lesson 2 option exercise hint names the first kana of its answer', () => {
    for (const ex of Object.values(l02().exercises) as Exercise[]) {
      const f2 = ex.feedback?.f2HintFa ?? '';
      expect(/با [^\s]{1,4} (آغاز می‌شود|شروع می‌شود)/.test(f2), `${ex.id} hint «${f2}»`).toBe(false);
    }
  });
  it('the three rewritten Lesson 1 hints are in place', () => {
    const ch = CHAPTER_FIRST_MEETING as Chapter;
    expect(ch.exercises['ex-fm01-a1-place']!.feedback.f2HintFa).not.toContain('کافه');
    expect(ch.exercises['ex-fm01-v15-aud']!.feedback.f2HintFa).not.toContain('کره');
    expect(ch.exercises['ex-fm01-or30-ha-mo']!.feedback.f1Fa).not.toContain('から');
  });
});

describe('L3-0010 / L3-0011 / L3-0018 — Lesson 1 content fixes', () => {
  it('the English word is gone from the nationality slide title', () => {
    const st = fm01().stations.find((s) => s.slug === 'stn-fm01-nationality')!;
    expect(blocksOf(st).map(titleOf).join(' ')).not.toContain('nationality');
  });
  it('the は-role question shows its sentence', () => {
    expect(fm01().exercises['ex-fm01-g4-ha-role']!.promptJa).toBe('わたしは イランじんです。');
  });
  it('no Persian ن sits inside じん', () => {
    const src = [
      'chapter-fm01.v3.ex1.ts',
      'chapter-fm01.v3.ex2.ts',
      'chapter-fm01.v3.ex3.ts',
      'chapter-fm01.v3.stations.ts',
    ]
      .map((f) => readFileSync(`src/modules/curriculum/content/${f}`, 'utf8'))
      .join('\n');
    expect(/[\u3040-\u30ff]\u200c?ن|ن\u200c?[\u3040-\u30ff]/.test(src)).toBe(false);
  });
});

describe('L3-0026 / L3-0027 — full-expression options and honest tile counts', () => {
  /* MISSION-5 2026-12-31 — chapter 2A: the invitation cloze of the lesson is the practice-station item p8
   * («どうぞ ＿＿。»); its options are whole expressions, never a bare prefix. 2A has no ordering
   * item for the invitation, so the honest-tile-count law is stated over EVERY chunk exercise:
   * a feedback line that counts tiles must count the exercise's real tiles. */
  it('the invitation cloze offers whole expressions and every tile count in a feedback line is honest', () => {
    const dialogue = loadDialogue(l02().dialogueSlug)
      .lines.map((l) => l.tokens.map((t) => t.surface).join(''))
      .join('\n');
    const p8 = l02().exercises['ex-stn-l02a-15-practice-p8']!;
    expect(displayBlank(p8.promptJa!)).toBe('どうぞ ＿＿'); /* round 4: standalone blank token, no glued period */
    expect(p8.options?.map((o) => o.label)).toEqual(['はいってください', 'いただきます', 'おじゃまします']);
    expect(p8.options?.find((o) => o.id === p8.correctOptionId)?.label).toBe('はいってください');
    for (const o of p8.options ?? [])
      expect(dialogue, `${o.label} is a whole expression the learner heard`).toContain(o.label);
    // the hint's «two pieces» is the invitation expression itself (どうぞ + はいってください), not a tile count
    expect(p8.feedback.f2HintFa).toContain('دو تکه');
    expect(p8.feedback.f1Fa).not.toContain('تکه');
    const NUM: Record<string, number> = { یک: 1, دو: 2, سه: 3, چهار: 4, پنج: 5 };
    for (const ex of Object.values(l02().exercises) as Exercise[]) {
      expect(ex.feedback?.f1Fa ?? '', `${ex.id} f1 «دو قطعه»`).not.toContain('دو قطعه');
      if (!ex.chunks) continue;
      for (const text of [ex.feedback.f1Fa, ex.feedback.f2HintFa, ex.feedback.f3ExplainFa]) {
        for (const m of text.matchAll(/(یک|دو|سه|چهار|پنج)\s*(?:تایل|کاشی|قطعه)/g))
          expect(NUM[m[1]!]!, `${ex.id} counts its ${ex.chunks!.length} tiles honestly`).toBe(ex.chunks!.length);
      }
    }
  });
});

describe('L3-0040..L3-0045 — CP12 production re-test (release 1.1.0-hanaso59-r01)', () => {
  it('L3-0045: no authoring goal id reaches the learner as a rule-card pattern line', () => {
    const JA = /[\u3040-\u30FF\u3400-\u4DBF\u4E00-\u9FFF]/;
    for (const ch of [l02(), fm01()])
      for (const st of ch.stations)
        for (const b of blocksOf(st))
          if ((b as { kind?: string }).kind === 'rule-card') {
            const pattern = ((b as { patternJa?: unknown }).patternJa ?? '') as string;
            expect(pattern === '' || JA.test(pattern), `${st.slug}/${(b as { id?: string }).id}: «${pattern}»`).toBe(
              true,
            );
          }
  });
  it('L3-0021 (re-test): the key-phrase caption is a whole phrase, never a bare prefix', () => {
    /* MISSION-5 2026-12-31 — chapter 2A: every «عبارت کلیدی: X» caption of the lesson must be a WHOLE run — a
     * contiguous run of dialogue tokens, or a whole vocab term/reading or expression — never a
     * bare prefix cut out of a word (the r01 defect: «ご» of «ごかぞく»). */
    const runs = new Set<string>();
    for (const ch of [fm01(), l02()]) {
      const surfaces = loadDialogue(ch.dialogueSlug).lines.map((l) => l.tokens.map((t) => t.surface));
      for (const toks of surfaces)
        for (let i = 0; i < toks.length; i += 1) {
          let acc = '';
          for (let j = i; j < toks.length; j += 1) {
            acc += toks[j]!;
            runs.add(acc);
          }
        }
      for (const w of ch.words) {
        runs.add(w.term.replace(/^〜|〜$/g, ''));
        runs.add(w.readingKana.replace(/^〜|〜$/g, ''));
      }
      for (const e of ch.expressions) runs.add((e.ja ?? '').replace(/[。、\s]/g, ''));
    }
    const captions = allBlocks(l02())
      .flatMap((b) => [...bodyOf(b).matchAll(/عبارت کلیدی: ([^\n]+)/g)].map((m) => ({ id: b.id, text: m[1]!.trim() })))
      .map((c) => ({ ...c, key: c.text.replace(/\s/g, '') }));
    expect(captions.length).toBeGreaterThanOrEqual(20); // the authored 2A lesson carries 23 captions
    const partial = captions.filter((c) => !runs.has(c.key));
    expect(partial.map((c) => `${c.id}: ${c.text}`)).toEqual([]);
    // the invitation station captions the WHOLE fixed expression, not its «どうぞ» or «はいって» half alone
    const invite = l02().stations.find((s) => s.slug === 'stn-l02a-12-invite')!;
    expect(
      blocksOf(invite)
        .map((b) => bodyOf(b))
        .join('\n'),
    ).toContain('عبارت کلیدی: どうぞ はいってください');
  });
  it('L3-0042: a meaning-check prompt never repeats the reading the ruby already shows', () => {
    const doubled = (Object.values(l02().exercises) as Exercise[])
      .filter((ex) => /[\u4E00-\u9FFF]（[\u3040-\u30FF]+）/.test(ex.promptFa))
      .map((ex) => `${ex.id}: ${ex.promptFa}`);
    expect(doubled).toEqual([]);
  });
  it('L3-0041: every authored blank run renders as the one blank glyph', () => {
    expect(displayBlank('しごと__ しりょう')).toBe('しごと＿＿ しりょう');
    expect(displayBlank('わたしの ___です。')).toBe('わたしの ＿＿です。');
    expect(displayBlank('そう___か。')).toBe('そう＿＿か。');
    expect(displayBlank('かいしゃの')).toBe('かいしゃの');
    expect(displayBlank('そう_か。')).toBe('そう_か。'); // one underscore is not a blank run
  });
  it('L3-0041 (r02 re-test): every compiled cloze slot is a null token, never an underscore token', () => {
    for (const ch of [l02(), fm01()])
      for (const ex of Object.values(ch.exercises) as Exercise[])
        for (const tok of ex.clozeTokens ?? []) expect(/^[_＿]+$/.test(tok ?? ''), `${ex.id}: «${tok}»`).toBe(false);
  });
});

describe('L3-0019 — the hub coverage line counts what the hub shows (CP12 re-test)', () => {
  it('single-word lesson expressions (そうですか، わかりました) count on both sides of the line', async () => {
    const stores = await import('@/lib/poc/stores');
    vi.spyOn(stores, 'getVocabSrsStore').mockReturnValue({ listCards: async () => [] } as never);
    vi.spyOn(stores, 'getStationProgressStore').mockReturnValue({
      listForUser: async () => [{ stationSlug: 'stn-fm01-reactions', status: 'completed' }],
    } as never);
    vi.spyOn(stores, 'getFsrsReviewStore').mockReturnValue({
      listCards: async () => [
        { kind: 'chrk', itemId: 'chrk-fm01-soodesuka' }, // the fsrs id the learner's card really carries
        { kind: 'chrk', itemId: 'chrk-fm01-wakarimashita' },
        { kind: 'chrk', itemId: 'chrk-gomenkudasai' }, // hosted by Lesson 2 station 02 — not completed here
      ],
    } as never);
    const { countChapterVocabCoverage } = await import('@/modules/review/coverage');
    const cov = await countChapterVocabCoverage('learner-1');
    vi.restoreAllMocks();
    const words = cov.chapters.reduce((a, c) => a + c.taught, 0);
    // the reactions station hosts exactly two expressions, both single-word → +2
    expect(cov.taught).toBe(words + 2);
    expect(cov.enrolled).toBe(cov.chapters.reduce((a, c) => a + c.enrolled, 0) + 2);
  });
});
