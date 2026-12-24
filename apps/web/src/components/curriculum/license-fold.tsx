'use client';
/**
 * HANASO — LicenseFold (CP2, 2026-12-24).
 *
 * The attribution fold's license door used to be the app's ONLY blank-tab
 * link (`target`=_blank) — and it pointed at a SAME-ORIGIN file
 * (`/writing-data/licenses/README-KanjiVG.md`), which broke the navigation
 * law: in-site links must stay in THIS window, and inside the installed
 * standalone PWA a same-origin _blank rips open an external browser window
 * out of nowhere.
 *
 * The root fix removes the navigation entirely: the license text is tiny
 * (1.3 KB), so the door expands INLINE — fetch-once on first open (the
 * service worker's media cache serves `/writing-data/*` offline), rendered
 * in a calm scrollable box. No tab, no window, no leaving the lesson, and
 * the attribution stays a click away.
 */
import { useEffect, useRef, useState } from 'react';

export const KANJIVG_LICENSE_URL = '/writing-data/licenses/README-KanjiVG.md';

export function KanjiVgLicenseFold() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const fetchedRef = useRef(false);

  useEffect(() => {
    if (!open || fetchedRef.current) return;
    fetchedRef.current = true;
    let alive = true;
    fetch(KANJIVG_LICENSE_URL)
      .then((res) => {
        if (!res.ok) throw new Error(`license http ${res.status}`);
        return res.text();
      })
      .then((t) => {
        if (alive) setText(t);
      })
      .catch(() => {
        if (alive) setFailed(true);
      });
    return () => {
      alive = false;
    };
  }, [open]);

  return (
    <details className="mt-1" data-license-fold onToggle={(e) => setOpen((e.currentTarget as HTMLDetailsElement).open)}>
      <summary className="cursor-pointer select-none text-ai underline">مجوز</summary>
      {failed ? (
        <p className="mt-1 text-micro text-ink-faint">
          متن مجوز بارگیری نشد — اتصال اینترنت را بررسی کن و دوباره باز کن.
        </p>
      ) : (
        <pre
          dir="ltr"
          className="mt-1 max-h-48 overflow-auto rounded-md bg-surface-sunken p-3 text-left text-micro leading-relaxed text-ink-soft"
        >
          {text ?? '…'}
        </pre>
      )}
    </details>
  );
}
