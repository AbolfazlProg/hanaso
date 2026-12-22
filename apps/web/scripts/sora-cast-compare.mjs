#!/usr/bin/env node
/**
 * FINAL-QUALITY CP-2 — the Sora re-cast COMPARISON harness.
 *
 * Synthesizes three REAL Sora lines with every never-rejected young-female
 * candidate (same params — speedScale 1.0, short pauses) so the choice is
 * MEASURED, not assumed: chars/second (fluency — the owner's complaint was
 * a slow voice with long unnatural pauses) + WAV durations land in
 * /tmp/sora-cast/<speaker>.json for the F0/presence pass.
 *
 *   node scripts/sora-cast-compare.mjs
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { parse as parseYaml } from 'yaml';
import path from 'node:path';

const VOICEVOX = process.env.VOICEVOX_URL ?? 'http://127.0.0.1:50021';
const WEB = path.join(process.cwd(), 'apps', 'web');
const OUT = '/tmp/sora-cast';
mkdirSync(OUT, { recursive: true });

const PARAMS = {
  speedScale: 1.0,
  volumeScale: 1.0,
  pitchScale: 0.0,
  intonationScale: 1.0,
  prePhonemeLength: 0.03,
  postPhonemeLength: 0.1,
};

const CANDIDATES = [
  { id: 3, name: 'ずんだもん' },
  { id: 61, name: '中国うさぎ' },
  { id: 54, name: '春歌ナナ' },
  { id: 55, name: '猫使アル' },
  { id: 43, name: '櫻歌ミコ' },
  { id: 23, name: 'WhiteCUL' },
  { id: 10, name: '雨晴はう' },
  { id: 108, name: '東北きりたん(current)' },
];

const DIALOGUES = [
  'dialogue.kana-welcome-01.yaml',
  'dialogue.kana-expansion-01.yaml',
  'dialogue.cafe-morning-01.yaml',
  'dialogue.first-meeting-01.yaml',
];

const lines = [];
for (const file of DIALOGUES) {
  const doc = parseYaml(readFileSync(path.join(WEB, 'src', 'modules', 'dialogue', 'content', file), 'utf8'));
  for (const line of doc.lines ?? []) {
    if (line.speaker !== 'chr-sora') continue;
    lines.push({ key: line.id, runtime: line.tokens.map((t) => t.surface).join('') });
  }
}
// three representative lines: shortest / median / longest
lines.sort((a, b) => a.runtime.length - b.runtime.length);
const picks = [lines[0], lines[Math.floor(lines.length / 2)], lines[lines.length - 1]];
console.log('sora lines total:', lines.length, 'picks:', JSON.stringify(picks));

async function synth(text, speaker) {
  const qRes = await fetch(`${VOICEVOX}/audio_query?text=${encodeURIComponent(text)}&speaker=${speaker}`, {
    method: 'POST',
  });
  if (!qRes.ok) throw new Error(`audio_query ${qRes.status}`);
  const q = await qRes.json();
  Object.assign(q, PARAMS);
  const sRes = await fetch(`${VOICEVOX}/synthesis?speaker=${speaker}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(q),
  });
  if (!sRes.ok) throw new Error(`synthesis ${sRes.status}`);
  return Buffer.from(await sRes.arrayBuffer());
}

const report = [];
for (const cand of CANDIDATES) {
  const rows = [];
  for (const p of picks) {
    const wav = await synth(p.runtime, cand.id);
    const file = path.join(OUT, `${cand.id}-${p.key}.wav`);
    writeFileSync(file, wav);
    rows.push({ key: p.key, chars: p.runtime.length, bytes: wav.length });
  }
  report.push({ ...cand, rows });
  console.log('synthesized', cand.name, cand.id);
}
writeFileSync(path.join(OUT, 'compare.json'), JSON.stringify(report, null, 2));
console.log('done → /tmp/sora-cast/compare.json');
