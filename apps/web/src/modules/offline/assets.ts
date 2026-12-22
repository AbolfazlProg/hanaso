/**
 * HANASO — offline pack asset list (Phase-3 CP-2).
 *
 * The pack's cards render offline only if the Writing Canvas's per-character
 * stroke data and the card audio are already in the service worker's cache.
 * This pure helper lists exactly those URLs from the SAME resolved card DTOs
 * the pack stores — nothing speculative, nothing from an entire directory.
 */
import type { OfflineReviewPack } from './types';

function addAudio(urls: Set<string>, audio: { opus?: string; m4a?: string } | null | undefined): void {
  if (!audio) return;
  if (typeof audio.m4a === 'string') urls.add(audio.m4a);
  if (typeof audio.opus === 'string') urls.add(audio.opus);
}

/** Every static asset the prepared cards may request while offline. */
export function collectPackAssets(pack: OfflineReviewPack): string[] {
  const urls = new Set<string>(['/writing-data/index.json']);
  const chars = new Set<string>();
  for (const entry of pack.entries) {
    if (entry.kanaCard?.glyph) chars.add(entry.kanaCard.glyph);
    for (const unit of entry.vocabCard?.writingUnits ?? []) chars.add(unit.char);
    if (entry.kanjiCard?.literal) chars.add(entry.kanjiCard.literal);

    addAudio(urls, entry.vocabCard?.audio);
    for (const example of entry.vocabCard?.examples ?? []) addAudio(urls, example.audio);
    addAudio(urls, entry.kanaCard?.audio);
    addAudio(urls, entry.legacyCard?.audio);
    addAudio(urls, entry.idiomCard?.audio);
  }
  for (const char of chars) urls.add(`/writing-data/${encodeURIComponent(char)}.json`);
  return [...urls];
}
