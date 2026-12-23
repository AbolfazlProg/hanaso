/**
 * OFFLINE-FIRST CP-8 — the learning-path skeleton: the chapter map cards
 * (the structural match of the journey surface).
 */
import { SkeletonPage } from '@/components/loading/skeletons';

export default function Loading() {
  return <SkeletonPage cards={3} rows={4} />;
}
