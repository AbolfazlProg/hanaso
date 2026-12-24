/**
 * HANASO — GET /api/offline/station-pack (OFFLINE-ROOT CP3, 2026-12-24).
 *
 * The STATION-side offline manifest: everything a learner needs to open a
 * chapter's stations offline, as public asset URLs only:
 *  - the station page URLs themselves (the client caches the HTML + the
 *    chunks its HTML links — see sw.js stationNavigation / cacheStationVisit);
 *  - the writing stroke data (`/writing-data/<char>.json`) for every
 *    character the chapter's stations teach or practice;
 *  - the audio assets (dual opus/m4a) the stations' surfaces resolve
 *    server-side (dialogue lines, word audio, kana glyphs, host/example
 *    words — the SAME registries the station page itself resolves through).
 *
 * NO answer material crosses this boundary (SKL-013 is untouched — grading
 * stays server-only; offline the graded asks honestly wait for a
 * connection). The client decides what to prefetch; a missed asset degrades
 * honestly (the audio control hides, the writing card says data-missing).
 *
 * Contract:
 *  - private: valid `hanaso_lid` session cookie; guest → 401
 *  - `?chapter=` required — a published (or draft-compiled) chapter slug
 *  - `cache-control: no-store`
 */
import { NextResponse } from 'next/server';

import { jsonEnvelope, requireLearner } from '@/lib/api/guard';
import { loadChapterBundle } from '@/modules/curriculum/server';
import { KANA_ITEMS_BY_ID } from '@/modules/curriculum/content/kana-items';
import { kanjiById } from '@/modules/curriculum/kanji';
import { kanaAudioUrls, hostWordAudioUrls, wordAudioUrls } from '@/modules/audio/server';
import type { Station } from '@/modules/curriculum/types';

export const dynamic = 'force-dynamic';

interface StationPackManifest {
  chapter: string;
  titleFa: string;
  stations: Array<{ slug: string; url: string }>;
  /** Writing stroke-data URLs (`/writing-data/<char>.json`). */
  writing: string[];
  /** Audio URLs (opus + m4a for every committed asset). */
  audio: string[];
}

function pushWritingChar(urls: Set<string>, ch: string): void {
  urls.add(`/writing-data/${encodeURIComponent(ch)}.json`);
}

function pushAudioPair(urls: Set<string>, pair: { opus: string; m4a: string } | null): void {
  if (!pair) return; // no committed asset — the control hides honestly
  urls.add(pair.opus);
  urls.add(pair.m4a);
}

/** The per-station walk — the same block kinds the station page resolves. */
function collectStationAssets(station: Station, writing: Set<string>, audio: Set<string>): void {
  for (const block of station.blocks) {
    switch (block.kind) {
      case 'kana-card': {
        const item = KANA_ITEMS_BY_ID[block.kanaId];
        if (item) {
          pushWritingChar(writing, item.glyph);
          pushAudioPair(audio, kanaAudioUrls(`kn-${block.kanaId}`));
          if (item.hostWord) pushAudioPair(audio, hostWordAudioUrls(item.hostWord.word));
        }
        break;
      }
      case 'kanji-card': {
        const entry = kanjiById(block.kanjiId);
        if (entry) pushWritingChar(writing, entry.literal);
        break;
      }
      case 'writing-practice': {
        for (const ch of block.characters) pushWritingChar(writing, ch);
        for (const pair of block.focusPairs ?? []) {
          pushWritingChar(writing, pair[0]);
          pushWritingChar(writing, pair[1]);
        }
        break;
      }
      case 'example-set': {
        for (const ex of block.examples) pushAudioPair(audio, hostWordAudioUrls(ex.ja));
        break;
      }
      case 'rule-prereq': {
        for (const item of block.items) {
          if (item.word) pushAudioPair(audio, hostWordAudioUrls(item.word));
        }
        break;
      }
      case 'rule-contrast': {
        pushAudioPair(audio, hostWordAudioUrls(block.a.ja));
        pushAudioPair(audio, hostWordAudioUrls(block.b.ja));
        break;
      }
      case 'rule-step': {
        if (block.word) pushAudioPair(audio, hostWordAudioUrls(block.word.ja));
        break;
      }
      case 'rule-card': {
        for (const w of block.listenWords ?? []) {
          if (w) pushAudioPair(audio, hostWordAudioUrls(w));
        }
        break;
      }
      case 'realworld-board': {
        for (const panel of block.panels) {
          if (panel.leadJa) pushAudioPair(audio, hostWordAudioUrls(panel.leadJa));
          for (const item of panel.items) {
            pushAudioPair(audio, hostWordAudioUrls(item.ja));
            if (item.sideJa) pushAudioPair(audio, hostWordAudioUrls(item.sideJa));
          }
        }
        break;
      }
      default:
        break;
    }
  }
}

export async function GET(req: Request): Promise<NextResponse> {
  const guard = await requireLearner(req);
  if (!guard.ok) return guard.response;

  const url = new URL(req.url);
  const chapterSlug = url.searchParams.get('chapter') ?? '';
  if (!/^[a-z0-9-]+$/.test(chapterSlug)) {
    return jsonEnvelope(
      { ok: false, error: { code: 'station-pack/invalid_chapter', message: 'شناسهٔ فصل معتبر نیست.' } },
      400,
    );
  }

  let bundle;
  try {
    bundle = loadChapterBundle(chapterSlug);
  } catch {
    return jsonEnvelope(
      { ok: false, error: { code: 'station-pack/unknown_chapter', message: 'چنین فصلی وجود ندارد.' } },
      404,
    );
  }

  const { chapter } = bundle;
  const writing = new Set<string>();
  const audio = new Set<string>();

  /* the anchor dialogue's committed line audio (both formats) — the dialogue
   * players, the anchor experience and every line-audio fallback ride these */
  for (const entry of bundle.bundle.audio.entries) {
    audio.add(entry.files.opus);
    audio.add(entry.files.m4a);
  }
  /* the chapter's committed word audio (vocab + idiom cards) */
  for (const w of chapter.words) {
    if (w.wordAudio) pushAudioPair(audio, wordAudioUrls(w.wordAudio));
  }
  for (const i of chapter.idioms ?? []) {
    if (i.wordAudio) pushAudioPair(audio, wordAudioUrls(i.wordAudio));
  }
  /* every station's own surfaces */
  const stations: Array<{ slug: string; url: string }> = [];
  for (const station of chapter.stations) {
    stations.push({ slug: station.slug, url: `/learn/${chapter.slug}/journey/${station.slug}` });
    collectStationAssets(station, writing, audio);
  }

  const data: StationPackManifest = {
    chapter: chapter.slug,
    titleFa: chapter.titleFa,
    stations,
    writing: [...writing].sort(),
    audio: [...audio].sort(),
  };
  return NextResponse.json({ ok: true, data }, { headers: { 'cache-control': 'no-store' } });
}
