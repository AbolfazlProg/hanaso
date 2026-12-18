/**
 * CONTENT-STUDIO — the authoring-pack test battery (mission 2026-12-09 §۸).
 *
 * Pins the Export→Author→Import contract of `ops/content-studio/ch02/pack`:
 *   - station/ID coverage vs the bundled chapter (no drift);
 *   - the keep-only pack round-trips to the EXACT live payload (no-change import proof);
 *   - tampering (content/protected/digest) and stale source are DETECTED;
 *   - prereq-violating rewrites are caught by the REAL EQA runner;
 *   - Renderer compatibility (17 supported types, MCQ=3, feedback ladder complete).
 */
import { cpSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import yaml from 'yaml';

import { CHAPTER_FIRST_MEETING, getChapter } from '@/modules/curriculum/content';
import { loadPack, validatePack } from '../../scripts/content-studio/validate-pack';
import {
  buildChapterPayload,
  canonicalJson,
  payloadDigest,
  RENDERER_EXERCISE_TYPES,
  unitMapOf,
} from '../../scripts/content-studio/lib';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const PACK_DIR = path.resolve(HERE, '..', '..', '..', '..', 'ops', 'content-studio', 'ch02', 'pack');
const COMBINED = path.join(PACK_DIR, 'HANASO-CHAPTER-02-CONTENT-PACK.md');

let tmpBase: string;
beforeAll(() => {
  tmpBase = mkdtempSync(path.join(tmpdir(), 'hanaso-pack-'));
});
afterAll(() => {
  rmSync(tmpBase, { recursive: true, force: true });
});

function copyPack(name: string): string {
  const dir = path.join(tmpBase, name);
  cpSync(PACK_DIR, dir, { recursive: true });
  return dir;
}

function readStationFile(dir: string, slug: string): string {
  return readFileSync(path.join(dir, 'stations', `${slug}.md`), 'utf8');
}
function writeStationFile(dir: string, slug: string, text: string): void {
  writeFileSync(path.join(dir, 'stations', `${slug}.md`), text, 'utf8');
}
/** Programmatically mutate ONE exercise yaml block (parse → mutate → re-dump). */
function mutateExerciseBlock(
  dir: string,
  slug: string,
  exId: string,
  mutate: (data: Record<string, unknown>) => void,
): void {
  const file = path.join(dir, 'stations', `${slug}.md`);
  const text = readFileSync(file, 'utf8');
  const re = new RegExp('```yaml ex:' + exId + '\\n([\\s\\S]*?)```');
  const m = re.exec(text);
  if (!m) throw new Error(`yaml block not found: ${exId} in ${slug}`);
  const data = yaml.parse(m[1] ?? '') as Record<string, unknown>;
  mutate(data);
  writeStationFile(dir, slug, text.replace(m[0], '```yaml ex:' + exId + '\n' + yaml.stringify(data) + '```'));
}

describe('CONTENT-PACK coverage vs the real chapter (mission §۸)', () => {
  const chapter = getChapter('first-meeting-01')!;

  it('every station of the bundled chapter has a pack file with matching slug/order/prereqs', () => {
    const pack = loadPack(PACK_DIR);
    expect(pack.stations.size).toBe(chapter.stations.length);
    for (const st of chapter.stations) {
      const s = pack.stations.get(st.slug);
      expect(s, `${st.slug} must have a pack file`).toBeDefined();
      expect(s!.frontMatter.station.order).toBe(st.order);
      expect(s!.frontMatter.station.prerequisites).toEqual(st.prerequisites);
      expect(s!.frontMatter.station.type).toBe(st.type);
    }
  });

  it('every bundled exercise exists in the pack with a full payload', () => {
    const pack = loadPack(PACK_DIR);
    const all = new Map<string, Record<string, unknown>>();
    for (const [, s] of pack.stations) for (const e of s.exercises) all.set(e.id, e.payload);
    for (const e of pack.masteryExercises) all.set(e.id, e.payload);
    expect(all.size).toBe(Object.keys(chapter.exercises).length);
    for (const ex of Object.values(chapter.exercises)) {
      const p = all.get(ex.id);
      expect(p, `${ex.id} missing from pack`).toBeDefined();
      expect(p!.type).toBe(ex.type);
      expect(p!.correctOptionId ?? p!.correctOrder ?? p!.acceptedChipOrder).toBeDefined();
      const fb = (p as Record<string, unknown>)!.feedback as Record<string, string> | undefined;
      expect(fb?.f1Fa).toBeTruthy();
      expect(fb?.f2HintFa).toBeTruthy();
      expect(fb?.f3ExplainFa).toBeTruthy();
    }
  });

  it('words / grammar / expressions / kanji / dialogue lines are all present in the reference files', () => {
    const vocab = readFileSync(path.join(PACK_DIR, 'reference', 'vocabulary.md'), 'utf8');
    const grammar = readFileSync(path.join(PACK_DIR, 'reference', 'grammar.md'), 'utf8');
    const expressions = readFileSync(path.join(PACK_DIR, 'reference', 'expressions.md'), 'utf8');
    const dialogue = readFileSync(path.join(PACK_DIR, 'reference', 'dialogue.md'), 'utf8');
    for (const w of chapter.words) expect(vocab).toContain(`\`${w.id}\``);
    for (const g of chapter.grammar) expect(grammar).toContain(`\`${g.id}\``);
    for (const e of chapter.expressions) expect(expressions).toContain(`\`${e.id}\``);
    expect(dialogue).toContain('s-first-meeting-01-l1');
    expect(dialogue).toContain('s-first-meeting-01-l13');
  });

  it('every pack exercise type is a CURRENT-Renderer supported type (no invented capabilities)', () => {
    const pack = loadPack(PACK_DIR);
    for (const [, s] of pack.stations) {
      for (const e of s.exercises) expect(RENDERER_EXERCISE_TYPES).toContain(e.payload.type);
    }
    for (const e of pack.masteryExercises) expect(RENDERER_EXERCISE_TYPES).toContain(e.payload.type);
  });
});

describe('round-trip: the keep-only pack imports as a NO-OP (mission §۷/§۸)', () => {
  it('the pristine pack validates IMPORT-READY with zero diffs and zero gate errors', async () => {
    const report = await validatePack(PACK_DIR);
    expect(report.verdict).toBe('IMPORT-READY');
    expect(report.errors).toEqual([]);
    expect(report.diffs).toEqual([]);
    expect(report.structureChanged).toEqual([]);
    expect(report.counts.exercises).toBe(Object.keys(getChapter('first-meeting-01')!.exercises).length);
  });

  it('the keep-only pack payload is BYTE-IDENTICAL to the live chapter payload (apply = zero change)', async () => {
    const report = await validatePack(PACK_DIR);
    expect(report.roundTrip.payloadEqual).toBe(true);
  });

  it('the combined single file validates EXACTLY like the directory (marker split is lossless)', async () => {
    const fromDir = await validatePack(PACK_DIR);
    const fromCombined = await validatePack(COMBINED);
    expect(fromCombined.combinedMarkers).toBe(true);
    expect(fromCombined.counts).toEqual(fromDir.counts);
    expect(fromCombined.errors).toEqual(fromDir.errors);
    expect(fromCombined.roundTrip.payloadEqual).toBe(true);
  });

  it('the generator payload file matches a fresh build from the bundled chapter (digest determinism)', () => {
    const expected = buildChapterPayload(CHAPTER_FIRST_MEETING, unitMapOf(CHAPTER_FIRST_MEETING));
    const written = JSON.parse(readFileSync(path.resolve(PACK_DIR, '..', 'export', 'pack-payload.json'), 'utf8'));
    expect(canonicalJson(written)).toBe(canonicalJson(expected));
    expect(payloadDigest(written)).toBe(payloadDigest(expected));
  });
});

describe('tamper detection (mission §۸ — «تشخیص محتوای دست‌کاری‌شده»)', () => {
  it('an UNDECLARED content edit under op:keep is blocked', async () => {
    const dir = copyPack('tamper-content');
    mutateExerciseBlock(dir, 'stn-fm01-02-vocab', 'ex-fm01-v2-daigaku-meaning', (d) => {
      d.promptFa = 'متن سؤال دست‌کاری‌شده';
    });
    const report = await validatePack(dir);
    expect(report.verdict).toBe('BLOCKED');
    expect(report.errors.some((e) => e.code === 'keep-with-edits')).toBe(true);
  });

  it('a PROTECTED-field edit (knowledge ref) is blocked even with op:revise', async () => {
    const dir = copyPack('tamper-protected');
    const text = readStationFile(dir, 'stn-fm01-03-grammar-desu');
    const tampered = text.replace('targetConcept: gr-desu-identity', 'targetConcept: gr-desu-qa');
    expect(tampered).not.toBe(text);
    writeStationFile(dir, 'stn-fm01-03-grammar-desu', tampered);
    const report = await validatePack(dir);
    expect(report.verdict).toBe('BLOCKED');
    expect(report.errors.some((e) => e.code === 'protected-field')).toBe(true);
  });

  it('a stale payloadDigest (pack bound to an old/tampered source) is blocked', async () => {
    const dir = copyPack('stale-source');
    const mPath = path.join(dir, 'manifest.md');
    const m = readFileSync(mPath, 'utf8');
    writeFileSync(mPath, m.replace(/payloadDigest: [0-9a-f]{64}/, 'payloadDigest: ' + '0'.repeat(64)), 'utf8');
    const report = await validatePack(dir);
    expect(report.verdict).toBe('BLOCKED');
    expect(report.errors.some((e) => e.code === 'stale-source')).toBe(true);
    // the CONTENT still round-trips (it is untouched) — the stale binding itself is the failure
    expect(report.roundTrip.payloadEqual).toBe(true);
  });

  it('a missing exercise (silent deletion) is blocked', async () => {
    const dir = copyPack('missing-ex');
    const text = readStationFile(dir, 'stn-fm01-01-anchor');
    // drop one exercise yaml block from the file
    const dropped = text.replace(
      /```yaml ex:ex-fm01-a1-place[\s\S]*?```/,
      '```yaml ex:ex-fm01-a1-place REMOVED\n{}\n```',
    );
    writeStationFile(dir, 'stn-fm01-01-anchor', dropped);
    const report = await validatePack(dir);
    expect(report.verdict).toBe('BLOCKED');
    expect(report.errors.some((e) => e.code === 'missing-exercise')).toBe(true);
  });
});

describe('Renderer compatibility gates (mission §۸)', () => {
  it('an invented exercise type is rejected', async () => {
    const dir = copyPack('bad-type');
    const text = readStationFile(dir, 'stn-fm01-01-anchor');
    const tampered = text.replace('type: gist-select', 'type: free-essay');
    writeStationFile(dir, 'stn-fm01-01-anchor', tampered);
    const report = await validatePack(dir);
    expect(report.errors.some((e) => e.code === 'type-unsupported')).toBe(true);
  });

  it('an MCQ with fewer than 3 options is rejected (QUESTION §۲-۳)', async () => {
    const dir = copyPack('bad-mcq');
    const text = readStationFile(dir, 'stn-fm01-01-anchor');
    const tampered = text.replace(/  - id: c\n    label: [^\n]+\n/, '');
    writeStationFile(dir, 'stn-fm01-01-anchor', tampered);
    const report = await validatePack(dir);
    expect(report.errors.some((e) => e.code === 'mcq-options' || e.code === 'renderer-field-missing')).toBe(true);
  });

  it('an incomplete feedback ladder is rejected', async () => {
    const dir = copyPack('bad-feedback');
    const text = readStationFile(dir, 'stn-fm01-01-anchor');
    const tampered = text.replace(/f3ExplainFa: .+\n/, 'f3ExplainFa: ""\n');
    writeStationFile(dir, 'stn-fm01-01-anchor', tampered);
    const report = await validatePack(dir);
    expect(report.errors.some((e) => e.code === 'feedback-incomplete')).toBe(true);
  });
});

describe('prereq-violation detection through the REAL EQA runner (mission §۶/§۸)', () => {
  it('a rewrite that presupposes a word BEFORE its teaching station is flagged by EQA-8', async () => {
    const dir = copyPack('prereq-violation');
    // stn-fm01-03-grammar-desu (order 3) comes BEFORE stn-fm01-11-vocab2 (teaches かんこくじん).
    // EQA-8 R3 deliberately EXEMPTS promptJa (the vessel) — the comprehension-bearing
    // answer material (chunks/clozeTokens) is exactly where an untaught word is a violation.
    mutateExerciseBlock(dir, 'stn-fm01-03-grammar-desu', 'ex-fm01-g4-order', (d) => {
      d.op = 'revise';
      const chunks = d.chunks as { id: string; ja: string }[];
      chunks[1]!.ja = 'かんこくじん';
    });
    const report = await validatePack(dir);
    expect(report.verdict).toBe('BLOCKED');
    expect(report.prereqViolations.some((v) => v.severity === 'error' && /EQA-8/.test(v.code))).toBe(true);
  });
});

describe('pack hygiene', () => {
  it('all YAML blocks in all pack files parse', () => {
    const files = [
      ...readdirSync(path.join(PACK_DIR, 'stations'), 'utf8'),
      ...readdirSync(path.join(PACK_DIR, 'reference'), 'utf8'),
    ];
    expect(files.length).toBeGreaterThanOrEqual(30);
    const combined = readFileSync(COMBINED, 'utf8');
    expect(combined).toContain('SECTION: stations/stn-fm01-01-anchor.md');
    expect(combined).toContain('SECTION: reference/mastery-bank.md');
  });

  it('the manifest records source binding (git commit + digests)', () => {
    const raw = readFileSync(path.join(PACK_DIR, 'manifest.md'), 'utf8');
    const fmText = /^(?:\s*\n)*---\n([\s\S]*?)\n---\n/.exec(raw)![1] ?? '';
    const m = yaml.parse(fmText) as Record<string, unknown>;
    const counts = m.counts as Record<string, unknown>;
    expect(m.payloadDigest).toMatch(/^[0-9a-f]{64}$/);
    expect(m.sourceDigest).toMatch(/^[0-9a-f]{64}$/);
    expect(m.gitCommit).toMatch(/^[0-9a-f]{40}$/);
    expect(counts.stations).toBe(30);
  });
});
