/**
 * HANASO — the structural route SKELETONS (OFFLINE-FIRST CP-8, 2026-12-23).
 *
 * Lightweight, dependency-free loading placeholders that MATCH each
 * route's real layout (never a spinner over a blank page): the same
 * card shells, the same row rhythms — using the calm `ink-shimmer`
 * pulse (reduced-motion aware, the pre-existing law). Server components
 * by design (zero client JS).
 */
export function SkeletonCard({ className = '' }: { className?: string }) {
  return (
    <div data-skeleton-card className={`rounded-xl border border-ink-faint bg-card p-4 ${className}`} aria-hidden>
      <div className="ink-shimmer h-4 w-1/3 rounded bg-surface-warm" />
      <div className="ink-shimmer mt-3 h-3 w-2/3 rounded bg-surface-warm" />
      <div className="ink-shimmer mt-2 h-3 w-1/2 rounded bg-surface-warm" />
    </div>
  );
}

export function SkeletonWideRow({ className = '' }: { className?: string }) {
  return (
    <div data-skeleton-row className={`flex items-center gap-3 ${className}`} aria-hidden>
      <span className="ink-shimmer size-11 shrink-0 rounded-lg bg-surface-warm" />
      <span className="flex min-w-0 flex-1 flex-col gap-1.5">
        <span className="ink-shimmer h-3.5 w-2/3 rounded bg-surface-warm" />
        <span className="ink-shimmer h-3 w-1/3 rounded bg-surface-warm" />
      </span>
    </div>
  );
}

export function SkeletonBar({ className = '' }: { className?: string }) {
  return (
    <div
      data-skeleton-bar
      className={`ink-shimmer h-2.5 w-full rounded-full bg-surface-warm ${className}`}
      aria-hidden
    />
  );
}

/** The page-level skeleton frame: a heading ghost + N card ghosts. */
export function SkeletonPage({
  heading = true,
  cards = 2,
  rows = 0,
  wide = false,
}: {
  heading?: boolean;
  cards?: number;
  rows?: number;
  wide?: boolean;
}) {
  return (
    <div
      data-skeleton-page
      className={`mx-auto flex w-full flex-col gap-4 px-4 pb-nav-safe pt-6 ${wide ? 'max-w-2xl' : 'max-w-2xl md:max-w-3xl'}`}
      role="status"
      aria-label="در حال بارگذاری…"
    >
      {heading ? <div className="ink-shimmer h-7 w-40 rounded bg-surface-warm" aria-hidden /> : null}
      {Array.from({ length: cards }).map((_, i) => (
        <SkeletonCard key={`c-${i}`} />
      ))}
      {Array.from({ length: rows }).map((_, i) => (
        <SkeletonWideRow key={`r-${i}`} />
      ))}
    </div>
  );
}
