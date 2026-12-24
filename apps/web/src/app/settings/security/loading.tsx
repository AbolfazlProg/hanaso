/**
 * POST-RELEASE CP12 — the /settings/security route skeleton.
 *
 * The route phase (while the server page streams) shows the SAME ghost the
 * client phase shows (SecurityView's /api/auth/methods fetch) — one source:
 * security-ghost.tsx. The frame mirrors the real page: the back-link row,
 * the h1 + lead, then the sections.
 */
import { SecuritySectionsGhost } from './security-ghost';

/** A shimmer line — same primitive as every route skeleton. */
function Line({ className = '' }: { className?: string }) {
  return <span aria-hidden className={`ink-shimmer block rounded bg-surface-warm ${className}`} />;
}

export default function Loading() {
  return (
    <div className="flex min-h-dvh flex-col" role="status" aria-label="در حال بارگذاری…">
      {/* the nav the loaded page renders — same top bar geometry (the CP10
       * brand slot: mark + wordmark + pip). */}
      <header className="sticky top-0 z-30 border-b-2 border-indigo bg-paper/95">
        <nav className="mx-auto flex h-14 w-full max-w-3xl items-center gap-1 px-4">
          <span className="me-auto flex items-center gap-2">
            <span aria-hidden className="ink-shimmer inline-block size-8 rounded-sm bg-surface-warm" />
            <Line className="h-4 w-12" />
            <span aria-hidden className="ink-shimmer inline-block size-2.5 rounded-full bg-surface-warm" />
          </span>
          <Line className="h-4 w-14" />
          <Line className="h-4 w-14" />
        </nav>
      </header>
      <main className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col gap-6 px-4 pb-nav-safe pt-10 md:pb-12">
        <header className="flex flex-col gap-3">
          <span className="flex items-center gap-1.5 text-body font-bold text-ink-soft">
            <Line className="size-4 rounded" />
            <Line className="h-4 w-16" />
          </span>
          <Line className="h-8 w-44" />
          <Line className="h-4 w-72" />
        </header>
        <SecuritySectionsGhost />
      </main>
    </div>
  );
}
