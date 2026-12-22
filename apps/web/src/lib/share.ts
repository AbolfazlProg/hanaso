/**
 * HANASO — copy & share (Phase-3 CP-5).
 *
 * Educational content (words, kanji, grammar, idioms) is shareable:
 *  - the Web Share API when the device supports it (the OS sheet);
 *  - a readable clipboard copy everywhere else (clipboard API with a
 *    legacy execCommand fallback for older/insecure contexts);
 *  - the copied text always carries reading + meaning — never a bare glyph.
 */
export interface ShareContent {
  /** The short headline (the term/glyph). */
  title: string;
  /** The full readable text (term + reading + meaning). */
  text: string;
}

export type ShareOutcome = 'shared' | 'copied' | 'failed';

export async function copyText(text: string): Promise<boolean> {
  try {
    if (
      typeof navigator !== 'undefined' &&
      navigator.clipboard &&
      typeof navigator.clipboard.writeText === 'function'
    ) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall through to the legacy path */
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

/** Share through the OS sheet; copy to the clipboard when unsupported. */
export async function shareContent(content: ShareContent): Promise<ShareOutcome> {
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({ title: content.title, text: content.text });
      return 'shared';
    } catch {
      /* the user dismissed the sheet — not an error, but not a share */
      return 'failed';
    }
  }
  const copied = await copyText(content.text);
  return copied ? 'copied' : 'failed';
}
