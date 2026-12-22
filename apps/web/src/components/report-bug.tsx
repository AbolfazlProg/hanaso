'use client';

/**
 * HANASO — report a problem (Phase-3 CP-5).
 *
 * A SIMPLE, consent-scoped report door:
 *  - the page where it happened (prefilled with the current path, editable);
 *  - a free description;
 *  - an OPTIONAL technical-context checkbox (default OFF — nothing technical
 *    leaves the device without an explicit opt-in) carrying only the
 *    non-sensitive allow-list (app version, browser, viewport, theme);
 *  - the honest result (sent / failed) is shown; nothing is claimed silently.
 * Opened from the settings section or the command palette
 * (window event `hanaso:report-open`).
 */
import { useEffect, useState } from 'react';
import { Bug, CircleCheck } from 'lucide-react';

import { fa } from '@/messages/fa';
import { buildInfo } from '@/lib/build-info';
import { notify } from '@/lib/toast';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';

export const REPORT_OPEN_EVENT = 'hanaso:report-open';

const MAX_DESCRIPTION = 4000;

export function ReportBug() {
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState('/');
  const [description, setDescription] = useState('');
  const [includeTech, setIncludeTech] = useState(false);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const onOpen = () => {
      setSent(false);
      setFailed(false);
      setPage(window.location.pathname); // where the learner is right now
      setOpen(true);
    };
    window.addEventListener(REPORT_OPEN_EVENT, onOpen);
    return () => window.removeEventListener(REPORT_OPEN_EVENT, onOpen);
  }, []);

  const submit = async () => {
    if (sending || description.trim().length < 5) return;
    setSending(true);
    setFailed(false);
    try {
      const tech = includeTech
        ? {
            version: buildInfo().version,
            env: buildInfo().env,
            browser: typeof navigator !== 'undefined' ? navigator.userAgent.slice(0, 120) : undefined,
            viewport: typeof window !== 'undefined' ? `${window.innerWidth}x${window.innerHeight}` : undefined,
            theme: document.documentElement.dataset.theme,
            fontScale: document.documentElement.dataset.fontScale,
            reducedMotion: document.documentElement.dataset.reducedMotion,
          }
        : undefined;
      const res = await fetch('/api/support/report', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ page: page.trim() || '/', description: description.trim(), tech }),
      });
      const json = (await res.json().catch(() => null)) as { ok?: boolean } | null;
      if (!res.ok || !json?.ok) throw new Error('report failed');
      setSent(true);
      setDescription('');
      setIncludeTech(false);
      notify('success', fa.interact.reportBugOk);
      window.setTimeout(() => setOpen(false), 1200);
    } catch {
      setFailed(true);
      notify('error', fa.interact.reportBugFailed);
    } finally {
      setSending(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-lg">
        <DialogHeader className="text-start">
          <DialogTitle className="flex items-center gap-2 text-h3 font-black text-indigo">
            <Bug aria-hidden className="size-5" />
            {fa.interact.reportBugTitle}
          </DialogTitle>
          <DialogDescription className="text-small text-ink-soft">{fa.interact.reportBugLead}</DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-4" data-report-bug-form>
          <label className="flex flex-col gap-1.5">
            <span className="text-small font-bold text-ink">{fa.interact.reportBugPageLabel}</span>
            <input
              type="text"
              value={page}
              onChange={(e) => setPage(e.target.value)}
              placeholder={fa.interact.reportBugPagePlaceholder}
              maxLength={200}
              className="h-11 rounded-md border border-ink-faint bg-paper px-3 text-small text-ink focus:border-ai focus:outline-2 focus:outline-offset-2 focus:outline-ai"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-small font-bold text-ink">{fa.interact.reportBugDescriptionLabel}</span>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={fa.interact.reportBugDescriptionPlaceholder}
              maxLength={MAX_DESCRIPTION}
              rows={5}
              className="min-h-28 rounded-md border border-ink-faint bg-paper p-3 text-small leading-[var(--leading-fa)] text-ink focus:border-ai focus:outline-2 focus:outline-offset-2 focus:outline-ai"
            />
          </label>

          <label className="flex items-start gap-2 rounded-md border border-ink-faint/50 bg-surface-warm/50 p-3">
            <input
              type="checkbox"
              checked={includeTech}
              onChange={(e) => setIncludeTech(e.target.checked)}
              className="mt-1 size-4 accent-[var(--color-indigo)]"
            />
            <span className="flex flex-col gap-1">
              <span className="text-small font-bold text-ink">{fa.interact.reportBugTechLabel}</span>
              <span className="text-caption leading-[var(--leading-fa)] text-ink-soft">
                {fa.interact.reportBugPrivacy}
              </span>
            </span>
          </label>

          <div className="flex items-center justify-between gap-3">
            <p role="status" aria-live="polite" className="text-caption">
              {sent ? (
                <span className="inline-flex items-center gap-1 font-bold text-success">
                  <CircleCheck aria-hidden className="size-4" />
                  {fa.interact.reportBugOk}
                </span>
              ) : failed ? (
                <span className="font-bold text-error">{fa.interact.reportBugFailed}</span>
              ) : null}
            </p>
            <button
              type="button"
              onClick={() => void submit()}
              disabled={sending || description.trim().length < 5}
              className="min-h-11 rounded-md bg-indigo px-5 text-small font-bold text-paper transition-colors hover:bg-indigo-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai disabled:cursor-not-allowed disabled:opacity-60"
            >
              {sending ? fa.interact.reportBugSending : fa.interact.reportBugCta}
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
