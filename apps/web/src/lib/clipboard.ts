/**
 * HANASO — the REAL clipboard util (account-security-push-email CP5).
 *
 * The owner's law: email clients block JavaScript + the Clipboard API, so a
 * copy button inside an email is a LIE — never ship one. On the WEB verify
 * page the Clipboard API DOES work, and this util is the real thing with an
 * honest fallback ladder:
 *  1. navigator.clipboard.writeText (async Clipboard API, secure contexts);
 *  2. the legacy execCommand('copy') dance with a hidden textarea (older
 *     Safari / non-secure contexts);
 *  3. false — the caller shows the manual hint («دستی انتخاب و کپی کن»),
 *     NEVER a fake success.
 */

/** Returns true when the text really landed on the clipboard. */
export async function copyTextToClipboard(text: string): Promise<boolean> {
  /* 1 — the modern API */
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* permission denied / not focused — fall through to the legacy path */
  }

  /* 2 — the legacy execCommand dance */
  try {
    if (typeof document === 'undefined') return false;
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '0';
    ta.style.left = '0';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, text.length);
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}
