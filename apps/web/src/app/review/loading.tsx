/**
 * OFFLINE-FIRST CP-8 — the review hub skeleton: the primary «مرور همه»
 * door + the category doors + the offline box (the structural match).
 */
import { SkeletonPage } from '@/components/loading/skeletons';

export default function Loading() {
  return <SkeletonPage cards={4} rows={3} />;
}
