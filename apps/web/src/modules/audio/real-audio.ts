/**
 * HANASO — the honest-audio rule (LEARNER-QA L3-0017).
 *
 * A manifest entry whose files still point at the `/poc-audio/` sine-placeholder
 * path means NO real asset was ever committed for that line. The PoC dialogue
 * scene already refuses to wire such entries (silent-reading mode under the
 * honest «هنوز آماده نشده» note); the lesson walk's line/word controls must obey
 * the SAME rule — a placeholder tone is never presented as the sentence's audio.
 * Client-safe (no node:fs).
 */
export const PLACEHOLDER_AUDIO_MARK = '/poc-audio/';

/** True when the URL is a real, committed audio asset (never a placeholder tone). */
export function isRealAudioUrl(url: string | null | undefined): boolean {
  return typeof url === 'string' && url.length > 0 && !url.includes(PLACEHOLDER_AUDIO_MARK);
}
