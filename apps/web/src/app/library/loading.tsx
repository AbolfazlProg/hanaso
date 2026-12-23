/**
 * OFFLINE-FIRST CP-8 — the library skeleton: the card repository rows.
 */
import { SkeletonPage } from '@/components/loading/skeletons';

export default function Loading() {
  return <SkeletonPage cards={1} rows={6} />;
}
