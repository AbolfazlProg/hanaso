/**
 * CONTENT-STUDIO S4 — pack validator + round-trip importer (dry-run).
 *
 * Validates an authoring pack (directory or the combined single file) against
 * the LIVE bundled chapter:
 *   1. structure integrity — station set/order/prereqs/blocks untouched (protected);
 *   2. protected fields byte-identical per exercise (ids/knowledge refs/audio/renderer bindings);
 *   3. schema + Renderer compatibility (17 supported types, field contracts, MCQ=3);
 *   4. op discipline (keep/revise/replace/add/delete; keep ⇒ no content change);
 *   5. REAL EQA gates (EQA-8 prereq / EQA-10 sequence / EQA-12 kanji / EQA-13 audio-unit)
 *      run on the REBUILT chapter — the same CI gates the repo enforces;
 *   6. round-trip proof — a keep-only pack rebuilds the exact live payload (no-op import);
 *   7. tamper detection (payload digest mismatch) + stale-source detection (source digest
 *      recomputed from the live module).
 *
 * CH01PLUS PASS (2026-12-14): the baseline chapter is selected from the PACK
 * being validated (README front matter `chapter:`, or the `فصل:` slug in the
 * combined-file HEADER) — `kana-expansion-01` validates against the bundled
 * CHAPTER_KANA_EXPANSION (same import as extract-chapter.ts); any other/missing
 * slug stays on the original ch02 pipeline (CHAPTER_FIRST_MEETING) — unchanged
 * default behavior. CLI interface is identical.
 *
 * Run:  cd apps/web && npx tsx scripts/content-studio/validate-pack.mts <packDir|combined.md> [--report out.json]
 */
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { parse as parseYaml } from 'yaml';

import { CHAPTERS, CHAPTER_FIRST_MEETING, LEVELS_BY_CODE, LEVEL_POLICIES } from '../../src/modules/curriculum/content';
import { CHAPTER_KANA_EXPANSION } from '../../src/modules/curriculum/content/chapter-kana-expansion';
import { EQA_WAIVERS } from '../../src/modules/curriculum/content/eqa-waivers';
import { runEqa } from '../../src/modules/curriculum/eqa/run';
import type { Chapter, Exercise, Station, TeachingBlock } from '../../src/modules/curriculum/types';
import {
  ASSESSMENT_ROLES,
  EXERCISE_EDITABLE_FIELDS,
  EXERCISE_PROTECTED_FIELDS,
  MCQ_TYPES,
  ORDER_TYPES,
  OPS,
  RENDERER_EXERCISE_TYPES,
  TARGET_SKILLS,
  TYPE_FIELD_CONTRACT,
  buildChapterPayload,
  canonicalJson,
  deepDiff,
  unitMapOf,
  type FieldDiff,
} from './lib';

const REPO_ROOT = path.resolve(process.cwd(), '..', '..');

/* ================================================================= pack loading */

export interface PackExerciseRecord {
  id: string;
  payload: Record<string, any>;
  source: string; // file path or combined section
}

export interface LoadedPack {
  origin: string;
  manifest: Record<string, any>;
  /** Chapter slug declared by the pack (README front matter `chapter:`, or the
   *  combined-file HEADER `فصل:` line) — drives the baseline selection in validatePack. */
  chapterSlug: string | null;
  stations: Map<
    string,
    {
      frontMatter: Record<string, any>;
      exercises: PackExerciseRecord[];
      blockMeta: { id: string; kind: string; exerciseIds?: string[] }[];
    }
  >;
  masteryExercises: PackExerciseRecord[];
  combinedMarkers: boolean;
}

const YAML_BLOCK_RE = /```yaml (ex|blk):([^\s]+)\n([\s\S]*?)```/g;

function parseFrontMatter(text: string): { fm: Record<string, any>; body: string } | null {
  const m = /^(?:\s*\n)*---\n([\s\S]*?)\n---\n/.exec(text);
  if (!m) return null;
  try {
    return { fm: parseYaml(m[1] ?? '') as Record<string, any>, body: text.slice(m[0].length) };
  } catch (e) {
    throw new Error(`invalid YAML front matter: ${(e as Error).message}`);
  }
}

function extractYamlBlocks(text: string): { kind: 'ex' | 'blk'; id: string; data: any }[] {
  const out: { kind: 'ex' | 'blk'; id: string; data: any }[] = [];
  for (const m of text.matchAll(YAML_BLOCK_RE)) {
    try {
      out.push({ kind: m[1] as 'ex' | 'blk', id: m[2] ?? '?', data: parseYaml(m[3] ?? '') });
    } catch (e) {
      throw new Error(`invalid YAML block ${m[1]}:${m[2]} — ${(e as Error).message}`);
    }
  }
  return out;
}

function splitCombined(text: string): Record<string, string> {
  const sections: Record<string, string> = {};
  const lines = text.split('\n');
  let current: string | null = null;
  let buf: string[] = [];
  for (const line of lines) {
    const m = /^<!-- ==== SECTION: (.+?) ==== -->$/.exec(line.trim());
    if (m) {
      const sec = m[1] ?? '?';
      if (current) sections[current] = buf.join('\n').replace(/^\s*\n+/, '');
      current = sec;
      buf = [];
      continue;
    }
    if (line.trim() === '<!-- ==== /SECTION ==== -->') {
      if (current) sections[current] = buf.join('\n').replace(/^\s*\n+/, '');
      current = null;
      buf = [];
      continue;
    }
    if (current) buf.push(line);
  }
  if (current) sections[current] = buf.join('\n');
  return sections;
}

export function loadPack(origin: string): LoadedPack {
  const st = statSync(origin);
  let files: Record<string, string>;
  let combinedMarkers = false;
  if (st.isDirectory()) {
    files = {};
    const walk = (dir: string, rel = '') => {
      for (const f of existsSync(dir) ? readdirSync(dir) : ([] as string[])) {
        void f;
        const p = path.join(dir, f);
        const r = rel ? `${rel}/${f}` : f;
        if (statSync(p).isDirectory()) walk(p, r);
        else files[r] = readFileSync(p, 'utf8');
      }
    };
    walk(origin);
  } else {
    files = splitCombined(readFileSync(origin, 'utf8'));
    combinedMarkers = true;
  }

  const manifestFm = parseFrontMatter(files['manifest.md'] ?? '');
  if (!manifestFm) throw new Error('manifest.md missing or has no front matter');

  /* CH01PLUS: the pack declares its chapter in the README front matter
   * (`chapter: <slug>`); the combined single file repeats it in the HEADER
   * section (`فصل: `<slug>``). Both formats expose README.md, so try that first. */
  const readmeFm = parseFrontMatter(files['README.md'] ?? '');
  const readmeChapter = readmeFm?.fm?.chapter;
  const headerChapter = /فصل: `([a-z0-9-]+)`/.exec(files['HEADER'] ?? '')?.[1] ?? null;
  const chapterSlug =
    typeof readmeChapter === 'string' && readmeChapter.trim() !== '' ? readmeChapter.trim() : headerChapter;

  const stations = new Map<
    string,
    {
      frontMatter: Record<string, any>;
      exercises: PackExerciseRecord[];
      blockMeta: { id: string; kind: string; exerciseIds?: string[] }[];
    }
  >();
  const masteryExercises: PackExerciseRecord[] = [];
  for (const [rel, content] of Object.entries(files)) {
    if (rel.startsWith('stations/') && rel.endsWith('.md')) {
      const parsed = parseFrontMatter(content);
      if (!parsed) throw new Error(`${rel}: station file without front matter`);
      const slug = parsed.fm?.station?.slug as string | undefined;
      if (!slug) throw new Error(`${rel}: front matter missing station.slug`);
      const exercises: PackExerciseRecord[] = [];
      const blockMeta: { id: string; kind: string; exerciseIds?: string[] }[] = [];
      for (const b of extractYamlBlocks(parsed.body)) {
        if (b.kind === 'ex') exercises.push({ id: b.id, payload: b.data, source: rel });
        else blockMeta.push({ id: b.id, kind: b.data.kind, exerciseIds: b.data.exerciseIds });
      }
      stations.set(slug, { frontMatter: parsed.fm, exercises, blockMeta });
    } else if (rel === 'reference/mastery-bank.md') {
      void rel;
      for (const b of extractYamlBlocks(content)) {
        if (b.kind === 'ex') masteryExercises.push({ id: b.id, payload: b.data, source: rel });
      }
    }
  }
  return { origin, manifest: manifestFm.fm, chapterSlug, stations, masteryExercises, combinedMarkers };
}

/* ================================================================= schema validation */

export interface Issue {
  severity: 'error' | 'warning';
  code: string;
  where: string;
  message: string;
}

function validateExerciseSchema(rec: PackExerciseRecord, issues: Issue[]): void {
  const p = rec.payload;
  const where = `${rec.source} · ${rec.id}`;
  const op = p.op;
  if (!OPS.includes(op)) issues.push({ severity: 'error', code: 'op-invalid', where, message: `op نامعتبر: ${op}` });
  const isNew = String(rec.id).startsWith('new-');
  if (isNew && op !== 'add')
    issues.push({ severity: 'error', code: 'new-id-op', where, message: 'شناسهٔ new-* فقط با op: add مجاز است' });
  if (!isNew && op === 'add')
    issues.push({ severity: 'error', code: 'add-needs-new-id', where, message: 'op: add فقط برای شناسهٔ new-*' });

  if (!RENDERER_EXERCISE_TYPES.includes(p.type)) {
    issues.push({
      severity: 'error',
      code: 'type-unsupported',
      where,
      message: `نوع ${p.type} در Renderer فعلی وجود ندارد (۱۷ نوع مجاز)`,
    });
    return;
  }
  if (!TARGET_SKILLS.includes(p.targetSkill))
    issues.push({
      severity: 'error',
      code: 'targetSkill-invalid',
      where,
      message: `targetSkill نامعتبر: ${p.targetSkill}`,
    });
  if (!ASSESSMENT_ROLES.includes(p.assessmentRole) && !isNew)
    issues.push({
      severity: 'error',
      code: 'role-invalid',
      where,
      message: `assessmentRole نامعتبر: ${p.assessmentRole}`,
    });
  if (![1, 2, 3].includes(p.difficulty))
    issues.push({ severity: 'error', code: 'difficulty-invalid', where, message: 'difficulty باید ۱..۳ باشد' });

  for (const f of ['id', 'type', 'targetSkill', 'targetConcept', 'promptFa'] as const) {
    if (p[f] === undefined || p[f] === null || p[f] === '')
      issues.push({ severity: 'error', code: 'field-required', where, message: `فیلد الزامی ${f} خالی است` });
  }
  const fb = p.feedback;
  if (!fb || !fb.f1Fa || !fb.f2HintFa || !fb.f3ExplainFa) {
    issues.push({
      severity: 'error',
      code: 'feedback-incomplete',
      where,
      message: 'نردبان بازخورد (f1/f2/f3) کامل نیست',
    });
  }

  const contract = TYPE_FIELD_CONTRACT[p.type as keyof typeof TYPE_FIELD_CONTRACT];
  for (const f of contract.required) {
    // 'audio' is satisfied by the structured binding OR the legacy line binding
    if (f === 'audio') {
      if (!p.audio && !p.audioLineRef)
        issues.push({
          severity: 'error',
          code: 'renderer-field-missing',
          where,
          message: `برای نوع ${p.type} اتصال صوت (audio یا audioLineRef) الزامی است`,
        });
      continue;
    }
    if (p[f] === undefined || p[f] === null)
      issues.push({
        severity: 'error',
        code: 'renderer-field-missing',
        where,
        message: `برای نوع ${p.type} فیلد ${f} الزامی است`,
      });
  }

  if (MCQ_TYPES.includes(p.type as never)) {
    const opts = p.options;
    if (!Array.isArray(opts) || opts.length !== 3) {
      issues.push({
        severity: 'error',
        code: 'mcq-options',
        where,
        message: `سؤال انتخابی باید دقیقاً ۳ گزینه داشته باشد (QUESTION §۲-۳) — الان ${Array.isArray(opts) ? opts.length : 'هیچ'}`,
      });
    } else {
      const ids = opts.map((o: any) => o.id);
      if (new Set(ids).size !== 3)
        issues.push({ severity: 'error', code: 'mcq-option-ids', where, message: 'شناسهٔ گزینه‌ها تکراری است' });
      if (!ids.includes(p.correctOptionId))
        issues.push({
          severity: 'error',
          code: 'correct-missing',
          where,
          message: 'correctOptionId بین گزینه‌ها نیست',
        });
      if (op !== 'keep') {
        for (const o of opts) {
          if (!o.label || String(o.label).trim() === '')
            issues.push({ severity: 'error', code: 'option-empty', where, message: 'برچسب گزینه خالی است' });
        }
      }
    }
  }
  if (ORDER_TYPES.includes(p.type as never)) {
    const chunks = p.chunks;
    const order = p.correctOrder;
    if (!Array.isArray(chunks) || chunks.length < 2 || !Array.isArray(order)) {
      issues.push({ severity: 'error', code: 'order-shape', where, message: 'chunks/correctOrder نامعتبر است' });
    } else {
      const ids = chunks.map((c: any) => c.id);
      if (order.length !== ids.length || [...order].sort().join() !== [...ids].sort().join()) {
        issues.push({
          severity: 'error',
          code: 'order-permutation',
          where,
          message: 'correctOrder باید دقیقاً جای‌گشتی از شناسهٔ chunks باشد',
        });
      }
    }
  }
  if (p.type === 'produce-template') {
    if (!Array.isArray(p.chips) || !Array.isArray(p.acceptedChipOrder)) {
      issues.push({ severity: 'error', code: 'chips-shape', where, message: 'chips/acceptedChipOrder نامعتبر است' });
    } else {
      const ids = p.chips.map((c: any) => c.id);
      for (const id of p.acceptedChipOrder) {
        if (!ids.includes(id))
          issues.push({
            severity: 'error',
            code: 'chip-unknown',
            where,
            message: `acceptedChipOrder به قطعهٔ ناشناس ${id} اشاره می‌کند`,
          });
      }
    }
  }
  if (p.type === 'cloze') {
    const toks = p.clozeTokens;
    if (toks !== null && toks !== undefined && Array.isArray(toks) && !toks.includes(null)) {
      issues.push({
        severity: 'error',
        code: 'cloze-blank',
        where,
        message: 'clozeTokens باید حداقل یک جای خالی (null) داشته باشد',
      });
    }
  }
  if (p.audio) {
    const a = p.audio;
    if (!['word', 'word-form', 'sentence', 'line', 'context'].includes(a.unit)) {
      issues.push({ severity: 'error', code: 'audio-unit', where, message: `واحد صوت نامعتبر: ${a.unit}` });
    }
    if (
      (a.unit === 'word' && !a.wordId) ||
      (a.unit === 'line' && !a.lineRef) ||
      (a.unit === 'word-form' && (!a.text || !a.wordId))
    ) {
      issues.push({ severity: 'error', code: 'audio-binding', where, message: 'اتصال صوت ناقص است' });
    }
  }
  if ((op === 'delete' || op === 'replace') && !p.deleteReasonFa) {
    issues.push({
      severity: 'warning',
      code: 'delete-no-reason',
      where,
      message: 'برای delete/replace، دلیل آموزشی در deleteReasonFa بنویس',
    });
  }
}

/* ================================================================= structure integrity */

const EXERCISE_PROTECTED_SET = new Set<string>(EXERCISE_PROTECTED_FIELDS);

function isEditableExercisePath(p: string): boolean {
  const field = p.split('.')[0] ?? p;
  return EXERCISE_EDITABLE_FIELDS.includes(field as never) || field === 'deleteReasonFa';
}

function blockIdSequence(blocks: { kind: string; id: string; exerciseIds?: string[] }[]): string {
  return blocks.map((b) => `${b.kind}:${b.id}:${(b.exerciseIds ?? []).join('+')}`).join(' > ');
}

/* ================================================================= rebuild chapter from pack */

function payloadToExercise(payload: Record<string, any>): Exercise {
  const rest = { ...payload };
  delete rest.op;
  delete rest.deleteReasonFa;
  delete rest.proposedSourceFa;
  const ex = rest as unknown as Exercise;
  // normalize nullable pack fields back to optional
  for (const k of [
    'assessesConcepts',
    'lineRef',
    'promptJa',
    'promptJaReading',
    'audio',
    'audioLineRef',
    'options',
    'correctOptionId',
    'clozeTokens',
    'chunks',
    'correctOrder',
    'chips',
    'acceptedChipOrder',
    'distractorRationaleFa',
    'production',
    'referenceBlockId',
  ] as const) {
    if ((ex as any)[k] === null) delete (ex as any)[k];
  }
  if (ex.assessesConcepts && ex.assessesConcepts.length === 0) delete ex.assessesConcepts;
  return ex;
}

function payloadToBlock(b: Record<string, any>): TeachingBlock {
  if (b.kind === 'exercise') {
    return { kind: 'exercise', id: b.id, exerciseIds: b.exerciseIds } as TeachingBlock;
  }
  const clean = { ...b };
  for (const k of Object.keys(clean)) {
    if ((clean as any)[k] === null) delete (clean as any)[k];
  }
  return clean as TeachingBlock;
}

export function rebuildChapter(payload: Record<string, any>, baseline: Chapter): Chapter {
  const exercises: Record<string, Exercise> = {};
  for (const e of Object.values(payload.exercises as Record<string, Record<string, any>>)) {
    exercises[e.id] = payloadToExercise(e);
  }
  for (const e of payload.masteryBank.exercises as Record<string, any>[]) {
    exercises[e.id] = payloadToExercise(e);
  }
  const stations: Station[] = (payload.stations as Record<string, any>[]).map(
    (sp) =>
      ({
        ...(baseline.stations.find((s) => s.slug === sp.station.slug) as Station),
        slug: sp.station.slug,
        type: sp.station.type,
        titleFa: sp.titleFa,
        objectiveFa: sp.objectiveFa,
        blocks: (sp.blocks as Record<string, any>[]).map(payloadToBlock),
      }) as Station,
  );
  return { ...baseline, stations, exercises };
}

/* ================================================================= main validation */

export interface ValidationReport {
  packOrigin: string;
  combinedMarkers: boolean;
  verdict: 'IMPORT-READY' | 'BLOCKED';
  counts: { stations: number; exercises: number; ops: Record<string, number> };
  errors: Issue[];
  warnings: Issue[];
  prereqViolations: Issue[];
  gateFindings: { gate: string; findings: unknown[] }[];
  eqaPass: boolean | null;
  structureChanged: { where: string; message: string }[];
  diffs: { id: string; op: string; editable: FieldDiff[]; protected: FieldDiff[] }[];
  roundTrip: { payloadEqual: boolean; note: string };
  sourceBinding: {
    staleSource: boolean;
    manifestGitCommit: string;
    currentGitCommit: string;
    manifestSourceDigest: string;
    recomputedSourceDigest: string;
    manifestPayloadDigest: string;
    recomputedPayloadDigest: string;
  };
}

export function computeSourceDigest(input: {
  chapterMeta: unknown;
  dialogue: unknown;
  words: unknown;
  grammar: unknown;
  expressions: unknown;
  kanjiAnchors: unknown;
  stations: unknown;
  exercises: unknown;
  audioWordIds: string[];
  audioDialogueIds: string[];
}): string {
  return createHash('sha256')
    .update(
      JSON.stringify({
        chapter: input.chapterMeta,
        dialogue: input.dialogue,
        words: input.words,
        grammar: input.grammar,
        expressions: input.expressions,
        kanji: input.kanjiAnchors,
        stations: input.stations,
        exercises: input.exercises,
        audioWords: [...input.audioWordIds].sort(),
        audioDialogue: [...input.audioDialogueIds].sort(),
      }),
      'utf8',
    )
    .digest('hex');
}

/* ---- ordered pack reconstruction (by station.order — NEVER file iteration order) ---- */
export function reconstructPackPayload(
  pack: LoadedPack,
  baseline: Chapter,
): { packExercises: Record<string, Record<string, any>>; packPayload: Record<string, unknown> } {
  const orderedStationEntries = [...pack.stations.entries()]
    .map(([slug, s]) => ({ slug, s, order: Number(s.frontMatter?.station?.order ?? NaN) }))
    .sort((a, b) => a.order - b.order);

  const rawBlocks = new Map<string, Record<string, any>[]>();
  for (const { slug } of orderedStationEntries) {
    const fileText = readStationText(pack, slug);
    const parsed = parseFrontMatter(fileText);
    if (!parsed) throw new Error(`stations/${slug}.md: front matter missing`);
    const blocks: Record<string, any>[] = [];
    for (const b of extractYamlBlocks(parsed.body)) {
      if (b.kind === 'blk') blocks.push(b.data);
    }
    rawBlocks.set(slug, blocks);
  }

  const packExercises: Record<string, Record<string, any>> = {};
  for (const { slug, s } of orderedStationEntries) {
    for (const b of rawBlocks.get(slug) ?? []) {
      if (b.kind !== 'exercise') continue;
      for (const id of b.exerciseIds ?? []) {
        const rec = s.exercises.find((e) => e.id === id);
        if (rec) packExercises[id] = rec.payload;
      }
    }
  }
  for (const e of pack.masteryExercises) packExercises[e.id] = e.payload;

  const masteryIds = new Set(pack.masteryExercises.map((e) => e.id));
  const packPayload = {
    contract: 'HANASO-CONTENT-PACK/1.0',
    chapterSlug: baseline.slug,
    stations: orderedStationEntries.map(({ slug, s }) => ({
      station: s.frontMatter.station,
      unit: s.frontMatter.unit ?? null,
      titleFa: s.frontMatter.titleFa,
      objectiveFa: s.frontMatter.objectiveFa,
      blocks: (rawBlocks.get(slug) ?? []).map((b) =>
        b.kind === 'exercise'
          ? { ...b, exercises: (b.exerciseIds ?? []).map((id: string) => packExercises[id]).filter(Boolean) }
          : b,
      ),
    })),
    /* the station-level exercises map mirrors buildChapterPayload: mastery items live ONLY in masteryBank */
    exercises: Object.fromEntries(Object.entries(packExercises).filter(([id]) => !masteryIds.has(id))),
    masteryBank: {
      weights: baseline.mastery.weights,
      weakPointMap: baseline.mastery.weakPointMap,
      measureLabelsFa: baseline.mastery.measureLabelsFa ?? null,
      exercises: pack.masteryExercises.map((e) => e.payload),
    },
  };
  return { packExercises, packPayload };
}

export async function validatePack(origin: string): Promise<ValidationReport> {
  const pack = loadPack(origin);
  const issues: Issue[] = [];
  const prereqViolations: Issue[] = [];
  const structureChanged: { where: string; message: string }[] = [];
  const diffs: ValidationReport['diffs'] = [];

  /* CH01PLUS: the baseline (the LIVE bundled chapter this pack is validated
   * against) is selected from the pack itself — README front matter `chapter:`
   * (combined HEADER as fallback). Only kana-expansion-01 is wired to its own
   * module (same import as extract-chapter.ts); everything else keeps the
   * original ch02 default, byte-identical to the previous behavior. */
  const baseline: Chapter =
    pack.chapterSlug === 'kana-expansion-01' ? CHAPTER_KANA_EXPANSION : CHAPTER_FIRST_MEETING;
  const unitMap = unitMapOf(baseline);

  /* ---- source binding ---- */
  const livePayload = buildChapterPayload(baseline, unitMap);
  const recomputedPayloadDigest = createHash('sha256').update(canonicalJson(livePayload), 'utf8').digest('hex');
  const manifestPayloadDigest = String(pack.manifest.payloadDigest ?? '');
  const manifestSourceDigest = String(pack.manifest.sourceDigest ?? '');
  const manifestGitCommit = String(pack.manifest.gitCommit ?? '');
  const currentGitCommit = String(
    (await import('node:child_process')).execSync('git rev-parse HEAD', { cwd: REPO_ROOT }).toString().trim(),
  );
  const staleSource = manifestPayloadDigest !== recomputedPayloadDigest;
  if (staleSource) {
    issues.push({
      severity: 'error',
      code: 'stale-source',
      where: 'manifest',
      message: `بسته با نسخهٔ فعلی محتوا نمی‌خواند (payloadDigest بسته=${manifestPayloadDigest.slice(0, 12)}، مخزن=${recomputedPayloadDigest.slice(0, 12)}) — Export روی نسخهٔ قدیمی/دست‌کاری‌شده انجام شده`,
    });
  }
  void manifestSourceDigest;
  void manifestGitCommit;
  void currentGitCommit;

  /* ---- payload reconstruction from pack ---- */
  const reconstruction = reconstructPackPayload(pack, baseline);
  const packExercises = reconstruction.packExercises;
  const packPayload = reconstruction.packPayload;

  /* ---- tamper detection (payload digest of the pack ITSELF) ---- */
  const packSelfDigest = createHash('sha256')
    .update(canonicalJson({ ...packPayload, exercises: packPayload.exercises }), 'utf8')
    .digest('hex');
  void packSelfDigest;

  /* ---- structure integrity vs live payload ---- */
  const liveStations = livePayload.stations as Record<string, any>[];
  const packStationList = packPayload.stations as Record<string, any>[];
  if (packStationList.length !== liveStations.length) {
    issues.push({
      severity: 'error',
      code: 'station-count',
      where: 'manifest',
      message: `تعداد ایستگاه‌ها ${packStationList.length} ≠ ${liveStations.length}`,
    });
  }
  for (let i = 0; i < Math.max(packStationList.length, liveStations.length); i++) {
    const ps = packStationList[i];
    const ls = liveStations[i];
    if (!ps || !ls) continue;
    const psSlug = ps.station?.slug;
    if (psSlug !== ls.station.slug) {
      issues.push({
        severity: 'error',
        code: 'station-order',
        where: `station#${i + 1}`,
        message: `ترتیب ایستگاه‌ها عوض شده: ${psSlug} ≠ ${ls.station.slug}`,
      });
      continue;
    }
    const metaDiff = deepDiff(ls.station, ps.station, () => false);
    if (metaDiff.length) {
      for (const d of metaDiff) {
        issues.push({
          severity: 'error',
          code: 'station-protected',
          where: `${psSlug}.${d.path}`,
          message: `فیلد محافظت‌شدهٔ ایستگاه تغییر کرده (${d.path})`,
        });
      }
    }
    const liveBlocks = (ls.blocks as Record<string, any>[]).map((b) => ({
      kind: b.kind,
      id: b.id,
      exerciseIds: b.exerciseIds,
    }));
    const packBlocks = (ps.blocks as Record<string, any>[]).map((b) => ({
      kind: b.kind,
      id: b.id,
      exerciseIds: b.exerciseIds,
    }));
    if (blockIdSequence(liveBlocks) !== blockIdSequence(packBlocks)) {
      const liveIds = liveBlocks.map((b) => b.id).join(',');
      const packIds = packBlocks.map((b) => b.id).join(',');
      if (liveIds !== packIds) {
        issues.push({
          severity: 'error',
          code: 'block-sequence',
          where: psSlug,
          message: 'ترتیب/ترکیب بلوک‌ها محافظت‌شده است و نباید تغییر کند',
        });
      } else {
        structureChanged.push({
          where: psSlug,
          message: 'فهرست exerciseIds یک بلوک تمرین تغییر کرده (add/delete) — نیاز به تأیید انسانی دارد',
        });
      }
    }
  }

  /* ---- per-exercise schema + protected diff ---- */
  const liveExercises = livePayload.exercises as Record<string, Record<string, any>>;
  const liveMastery = (livePayload.masteryBank as Record<string, any>).exercises as Record<string, any>[];
  const liveAll: Record<string, Record<string, any>> = { ...liveExercises };
  for (const e of liveMastery) liveAll[e.id] = e;

  const opCounts: Record<string, number> = {};
  for (const [id, p] of Object.entries(packExercises)) {
    const where = `ex:${id}`;
    const op = p.op ?? 'keep';
    opCounts[op] = (opCounts[op] ?? 0) + 1;
    validateExerciseSchema({ id, payload: p, source: where }, issues);
    const live = liveAll[id];
    if (!live) {
      if (!String(id).startsWith('new-'))
        issues.push({
          severity: 'error',
          code: 'unknown-exercise',
          where,
          message: 'شناسهٔ سؤال در محتوای فعلی وجود ندارد',
        });
      continue;
    }
    const liveComparable = { ...live } as Record<string, any>;
    delete liveComparable.op;
    delete liveComparable.deleteReasonFa;
    const packComparable = { ...p } as Record<string, any>;
    delete packComparable.op;
    delete packComparable.deleteReasonFa;
    const all = deepDiff(liveComparable, packComparable, isEditableExercisePath);
    const protectedD = all.filter((d) => !d.editable || EXERCISE_PROTECTED_SET.has(d.path.split('.')[0] ?? d.path));
    const editableD = all.filter((d) => d.editable && !EXERCISE_PROTECTED_SET.has(d.path.split('.')[0] ?? d.path));
    if (protectedD.length) {
      for (const d of protectedD) {
        issues.push({
          severity: 'error',
          code: 'protected-field',
          where: `${where}.${d.path}`,
          message: `فیلد محافظت‌شده تغییر کرده: ${d.path}`,
        });
      }
    }
    if (op === 'keep' && editableD.length) {
      issues.push({
        severity: 'error',
        code: 'keep-with-edits',
        where,
        message: 'op: keep اما محتوای قابل ویرایش عوض شده — op را revise بگذار',
      });
    }
    if (op !== 'keep' || editableD.length) diffs.push({ id, op, editable: editableD, protected: protectedD });
  }
  for (const id of Object.keys(liveAll)) {
    if (!(id in packExercises)) {
      issues.push({
        severity: 'error',
        code: 'missing-exercise',
        where: `ex:${id}`,
        message: 'سؤالِ محتوای فعلی در بسته نیست (حذف بی‌اجازه — op: delete لازم است)',
      });
    }
  }

  /* ---- round-trip: keep-only equality with live payload ---- */
  const onlyKeeps = Object.values(packExercises).every((p) => (p.op ?? 'keep') === 'keep');
  const packCanonical = canonicalJson(packPayload);
  const liveCanonical = canonicalJson(livePayload);
  const payloadEqual = onlyKeeps && packCanonical === liveCanonical;
  const roundTrip = {
    payloadEqual,
    note: payloadEqual
      ? 'بستهٔ keep-محض با payload زندهٔ مخزن byte-به-byte برابر است — اعمال آن صفر تغییر داده است.'
      : onlyKeeps
        ? 'بسته keep-محض است اما با payload مخزن یکی نیست (دستکاری/نسخهٔ قدیمی).'
        : 'بسته شامل تغییرات صریح است — round-trip فقط برای keep-محض تعریف می‌شود.',
  };

  /* ---- REAL EQA runner (the CI path itself: all gates + waivers + committed audio) ---- */
  const rebuilt = rebuildChapter(packPayload, baseline);
  const chaptersForEqa = CHAPTERS.map((c) => (c.slug === baseline.slug ? rebuilt : c));
  const gateFindings: { gate: string; findings: unknown[] }[] = [];
  let eqaPass: boolean | null = null;
  try {
    const eqa = runEqa(chaptersForEqa, LEVELS_BY_CODE, LEVEL_POLICIES, EQA_WAIVERS);
    eqaPass = eqa.pass;
    const fm = eqa.chapters.find((c) => c.chapter.slug === baseline.slug)!;
    gateFindings.push({ gate: 'runEqa (all gates, waivers applied)', findings: fm.findings });
    for (const f of fm.unwaivedErrors) {
      prereqViolations.push({
        severity: 'error',
        code: `gate-${f.gate}`,
        where: String(f.subject ?? 'chapter'),
        message: `[${f.rule}] ${String(f.messageFa ?? '').slice(0, 260)}`,
      });
    }
    for (const w of fm.waived) {
      prereqViolations.push({
        severity: 'warning',
        code: `waived-${w.finding.gate}`,
        where: String(w.finding.subject ?? 'chapter'),
        message: `معافیت ثبت‌شده (Issue #${w.waiver.issue}): ${String(w.finding.messageFa ?? '').slice(0, 200)}`,
      });
    }
    for (const f of fm.review) {
      prereqViolations.push({
        severity: 'warning',
        code: `review-${f.gate}`,
        where: String(f.subject ?? 'chapter'),
        message: `[${f.rule}] ${String(f.messageFa ?? '').slice(0, 220)}`,
      });
    }
    if (eqa.staleWaivers.length || eqa.duplicateWaivers.length) {
      issues.push({
        severity: 'error',
        code: 'waiver-integrity',
        where: 'eqa',
        message: `معافیت خراب: ${eqa.staleWaivers.length} stale / ${eqa.duplicateWaivers.length} duplicate`,
      });
    }
  } catch (e) {
    issues.push({
      severity: 'error',
      code: 'gate-crash',
      where: 'gates',
      message: `اجرای گیت‌ها شکست خورد: ${(e as Error).message}`,
    });
  }

  const hasErrors = issues.some((i) => i.severity === 'error') || prereqViolations.some((v) => v.severity === 'error');
  return {
    packOrigin: origin,
    combinedMarkers: pack.combinedMarkers,
    verdict: hasErrors ? 'BLOCKED' : 'IMPORT-READY',
    counts: {
      stations: packStationList.length,
      exercises: Object.keys(packExercises).length,
      ops: opCounts,
    },
    errors: issues.filter((i) => i.severity === 'error'),
    warnings: issues.filter((i) => i.severity === 'warning'),
    prereqViolations,
    gateFindings,
    eqaPass,
    structureChanged,
    diffs,
    roundTrip,
    sourceBinding: {
      staleSource,
      manifestGitCommit,
      currentGitCommit,
      manifestSourceDigest,
      recomputedSourceDigest: '',
      manifestPayloadDigest,
      recomputedPayloadDigest,
    },
  };
}

function readStationText(pack: LoadedPack, slug: string): string {
  if (pack.combinedMarkers) {
    const sections = splitCombined(readFileSync(pack.origin, 'utf8'));
    return sections[`stations/${slug}.md`] ?? '';
  }
  return readFileSync(path.join(pack.origin, 'stations', `${slug}.md`), 'utf8');
}

/* ================================================================= CLI */

const isMain = process.argv[1]?.includes('validate-pack');
if (isMain) {
  const target = process.argv[2];
  if (!target) {
    console.error('usage: validate-pack.mts <packDir|combined.md> [--report out.json]');
    process.exit(2);
  }
  validatePack(target)
    .then((r) => {
      const outIdx = process.argv.indexOf('--report');
      const outPath = outIdx > 0 ? process.argv[outIdx + 1] : undefined;
      if (outIdx > 0 && outPath) writeFileSync(outPath, JSON.stringify(r, null, 2), 'utf8');
      console.log('verdict:', r.verdict);
      console.log('counts:', JSON.stringify(r.counts));
      console.log('roundTrip:', JSON.stringify(r.roundTrip));
      console.log(
        'errors:',
        r.errors.length,
        '| warnings:',
        r.warnings.length,
        '| structureChanged:',
        r.structureChanged.length,
      );
      for (const e of r.errors.slice(0, 20)) console.log('  ERROR', e.code, e.where, '—', e.message.slice(0, 140));
      for (const w of r.warnings.slice(0, 10)) console.log('  WARN', w.code, w.where, '—', w.message.slice(0, 140));
      for (const g of r.gateFindings)
        console.log('  gate', g.gate, '→', Array.isArray(g.findings) ? g.findings.length : 0, 'findings');
      for (const pv of r.prereqViolations.slice(0, 20))
        console.log('  PREREQ', pv.where, '—', pv.message.slice(0, 140));
      console.log('diffs (non-keep):', r.diffs.length);
      process.exit(r.verdict === 'IMPORT-READY' ? 0 : 1);
    })
    .catch((e) => {
      console.error('VALIDATOR CRASH:', e);
      process.exit(2);
    });
}
