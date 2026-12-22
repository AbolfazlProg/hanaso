'use client';

/** The settings door for the report dialog (Phase-3 CP-5) — the dialog itself
 * lives app-wide (the command palette opens it too). */
import { fa } from '@/messages/fa';
import { REPORT_OPEN_EVENT } from '@/components/report-bug';

export function ReportBugButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent(REPORT_OPEN_EVENT))}
      className="min-h-11 rounded-md border-2 border-indigo px-5 text-small font-bold text-indigo transition-colors hover:bg-indigo-wash focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai"
    >
      {fa.interact.reportBugCta}
    </button>
  );
}
