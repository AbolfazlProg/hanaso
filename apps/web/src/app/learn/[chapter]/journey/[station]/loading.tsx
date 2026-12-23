/**
 * OFFLINE-FIRST CP-8 — the station page skeleton: the runner's chrome —
 * the objective line + the dialogue block + the walk controls (the
 * structural match, never a mid-lesson spinner).
 */
import { SkeletonPage } from '@/components/loading/skeletons';

export default function Loading() {
  return <SkeletonPage cards={2} rows={4} />;
}
