/**
 * /review/offline — the offline review session (PHASE-3 CP-2).
 *
 * A STATIC shell on purpose: it carries no server data, so the service worker
 * can precache it and the learner can open it with the network down. The
 * client component reads the prepared pack from IndexedDB (or says honestly
 * that nothing was prepared).
 */
import type { Metadata } from 'next';

import { fa } from '@/messages/fa';
import { OfflineReviewSession } from './offline-review-session';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: `${fa.offlineReview.title} — هاناسو`,
  description: fa.offlineReview.lead,
};

export default function OfflineReviewPage() {
  return <OfflineReviewSession />;
}
