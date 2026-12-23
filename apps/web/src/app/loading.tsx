/**
 * OFFLINE-FIRST CP-8 — the ROOT (home) route skeleton: the greeting line,
 * the next-step card, the goal + streak row — the structural match of the
 * home dashboard, never a blank spinner.
 */
import { SkeletonPage } from '@/components/loading/skeletons';

export default function Loading() {
  return <SkeletonPage cards={2} rows={3} />;
}
