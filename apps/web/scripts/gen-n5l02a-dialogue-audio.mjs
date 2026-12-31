#!/usr/bin/env node
/**
 * HANASO — chapter 2A (n5-lesson-02): generate the REAL dialogue audio for the 12 booklet lines
 * with the product's VOICEVOX pipeline (same chain as scripts/gen-first-meeting-missing-audio.mjs).
 *
 *   VOICEVOX_URL=http://127.0.0.1:50021 node apps/web/scripts/gen-n5l02a-dialogue-audio.mjs
 *
 * Run ONLY on an isolated sandbox — never on the VPS/production (audio pipeline law, FINAL-QUALITY).
 * Cast (voices.yaml; style ids re-verified against voicevox_engine 0.26.2 CPU at generation time):
 *   yamada -> 玄野武宏  ノーマル (11)   raji -> 青山龍星 ノーマル (13; voices.yaml's placeholder said 14,
 *                                                     which is 冥鳴ひまり in 0.26.x — corrected)
 * Pacing: NATURAL (FINAL-QUALITY 2026-12-22 re-cast decision): speedScale 1.0, prePhoneme 0.03s,
 * postPhoneme 0.1s, no tail breath. Mastering: identical chain (HPF 70 Hz + high-shelf +2.5 dB @ 2.5 kHz
 * + gate −40 dB 2:1 + RMS match −23.5 dB + peak cap −1.5 dBFS); opus 32 k / m4a 96 k.
 * The manifest sidecar gains the 12 entries (bytes/bytesM4a/durationMs/hash = hashAudioLine(runtime text, voiceId)).
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { parse as parseYaml } from 'yaml';

const VOICEVOX = process.env.VOICEVOX_URL ?? 'http://127.0.0.1:50021';
const WEB = path.join(process.cwd(), 'apps', 'web');
const DIR = path.join(WEB, 'public', 'audio', 'dialogues');
const MANIFEST = path.join(DIR, 'manifest.json');
const DIALOGUE = path.join(WEB, 'src/modules/dialogue/content/dialogue.n5-lesson-02.yaml');

const PARAMS = {
  speedScale: 1.0,
  volumeScale: 1.0,
  pitchScale: 0.0,
  intonationScale: 1.0,
  prePhonemeLength: 0.03,
  postPhonemeLength: 0.1,
};
const CHARACTER_VOICE = { 'chr-yamada': 'vv-male-02-normal', 'chr-raji': 'vv-male-03-calm' };
const STYLES = { 'vv-male-02-normal': 11, 'vv-male-03-calm': 13 };
const VOICES = {
  'vv-male-02-normal': { engine: 'voicevox', speakerName: '玄野武宏', speakerStyleId: 11, credit: 'VOICEVOX:玄野武宏' },
  'vv-male-03-calm': { engine: 'voicevox', speakerName: '青山龍星', speakerStyleId: 13, credit: 'VOICEVOX:青山龍星' },
};

function hashAudioLine(text, voiceId) {
  return createHash('sha256').update(JSON.stringify({ text, voiceId }), 'utf8').digest('hex').slice(0, 16);
}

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

function master(wavPath, outBase) {
  execFileSync(
    'ffmpeg',
    [
      '-y',
      '-i',
      wavPath,
      '-af',
      'highpass=f=70,treble=f=2500:g=2.5,agate=threshold=-40dB:ratio=2:attack=2:release=20',
      '-f',
      'wav',
      `${outBase}.stage1.wav`,
    ],
    { stdio: 'pipe' },
  );
  const vol = spawnSync('ffmpeg', ['-i', `${outBase}.stage1.wav`, '-af', 'volumedetect', '-f', 'null', '-'], {
    encoding: 'utf8',
  });
  const meanRms = Number(/mean_volume:\s*(-?[\d.]+) dB/.exec(vol.stderr ?? '')?.[1] ?? '-20');
  const gain = -23.5 - meanRms;
  execFileSync(
    'ffmpeg',
    [
      '-y',
      '-i',
      `${outBase}.stage1.wav`,
      '-af',
      `volume=${gain.toFixed(2)}dB,alimiter=limit=0.8414:level=false`,
      '-f',
      'wav',
      `${outBase}.master.wav`,
    ],
    { stdio: 'pipe' },
  );
  execFileSync('ffmpeg', ['-y', '-i', `${outBase}.master.wav`, '-c:a', 'libopus', '-b:a', '32k', `${outBase}.opus`], {
    stdio: 'pipe',
  });
  execFileSync('ffmpeg', ['-y', '-i', `${outBase}.master.wav`, '-c:a', 'aac', '-b:a', '96k', `${outBase}.m4a`], {
    stdio: 'pipe',
  });
}

const doc = parseYaml(readFileSync(DIALOGUE, 'utf8'));
const lines = (doc.dialogue ?? doc).lines ?? doc.lines;
if (!Array.isArray(lines) || lines.length !== 12) throw new Error(`expected 12 lines in ${DIALOGUE}`);
const manifest = JSON.parse(readFileSync(MANIFEST, 'utf8'));
manifest.voices = { ...(manifest.voices ?? {}), ...VOICES };
const results = [];
for (const line of lines) {
  const voiceId = CHARACTER_VOICE[line.speaker];
  if (!voiceId) throw new Error(`no voice for ${line.speaker}`);
  const speaker = STYLES[voiceId];
  const runtimeText = line.tokens.map((t) => t.surface).join('');
  const wav = await synth(runtimeText, speaker);
  const base = path.join(DIR, line.id);
  const tmp = path.join(DIR, `.${line.id}.tmp`);
  writeFileSync(tmp, wav);
  master(tmp, base);
  for (const f of [tmp, `${base}.stage1.wav`, `${base}.master.wav`]) execFileSync('rm', ['-f', f]);
  const stat = (p) => execFileSync('stat', ['-c', '%s', p]).toString().trim();
  const dur = execFileSync('ffprobe', [
    '-v',
    'error',
    '-show_entries',
    'format=duration',
    '-of',
    'csv=p=0',
    `${base}.opus`,
  ])
    .toString()
    .trim();
  const entry = {
    bytes: Number(stat(`${base}.opus`)),
    bytesM4a: Number(stat(`${base}.m4a`)),
    durationMs: Math.round(Number(dur) * 1000),
    hash: hashAudioLine(runtimeText, voiceId),
  };
  manifest.entries[line.id] = entry;
  results.push({ key: line.id, voiceId, ...entry });
  console.log('generated', line.id, JSON.stringify(results[results.length - 1]));
}
manifest.entries = Object.fromEntries(Object.entries(manifest.entries).sort(([a], [b]) => (a < b ? -1 : 1)));
manifest.generatedBy = `${manifest.generatedBy} | MISSION-5 2026-12-31: n5-lesson-02 (chapter 2A) 12 lines, voicevox_engine 0.26.2 CPU on an isolated sandbox, NATURAL pacing`;
writeFileSync(MANIFEST, JSON.stringify(manifest, null, 1) + '\n');
console.log('manifest updated:', MANIFEST);
