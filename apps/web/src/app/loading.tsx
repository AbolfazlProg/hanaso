/**
 * OFFLINE-FIRST CP-8 + CP-1 (UX/PERF/REVIEW 2026-12-24): the ROOT (home)
 * route skeleton — the FIDELITY ghost of the real dashboard (the same
 * primary-card / review-row / streak+goal-grid geometry, never a generic
 * box layout). See components/loading/route-skeletons.tsx.
 */
import { HomeRouteSkeleton } from '@/components/loading/route-skeletons';

export default function Loading() {
  return <HomeRouteSkeleton />;
}
