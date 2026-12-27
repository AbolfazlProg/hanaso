/**
 * HANASO — /admin skeleton (OWNER ADMIN PANEL 2026-12-27).
 * Skeletons shaped like the real content (stat tiles + chart + tables) —
 * the mission's «Skeletonهای هماهنگ با محتوای واقعی».
 */
export default function AdminLoading() {
  return (
    <div className="flex flex-col gap-6" aria-busy="true" aria-label="در حال بارگذاری">
      <div className="h-8 w-56 animate-pulse rounded-md bg-surface-sunken" />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-24 animate-pulse rounded-md border-2 border-ink-faint bg-surface-sunken/50" />
        ))}
      </div>
      <div className="h-48 animate-pulse rounded-md border-2 border-ink-faint bg-surface-sunken/50" />
      <div className="h-40 animate-pulse rounded-md border-2 border-ink-faint bg-surface-sunken/50" />
    </div>
  );
}
