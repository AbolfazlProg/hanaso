'use client';

/** The offline page's retry: a plain reload — if the network is back the real
 * page renders; if not, the service worker serves this shell again. */
export function OfflineRetryButton() {
  return (
    <button
      type="button"
      onClick={() => window.location.reload()}
      className="mt-2 min-h-11 rounded-md bg-indigo px-6 py-2 text-body font-bold text-paper transition-colors hover:bg-indigo-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai"
    >
      تلاش دوباره
    </button>
  );
}
