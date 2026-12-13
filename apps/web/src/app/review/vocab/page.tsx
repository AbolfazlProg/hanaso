/**
 * /review/vocab — the Vocabulary view of the ONE review queue.
 * REVIEW-WRITING §3 (2026-12-13): this is NOT a separate vocab review system
 * any more. It is the shared ReviewSessionPage with the 'vocab' filter — the
 * same session, scheduler, counters, card engine and writing behavior as
 * /review/all; only the visible category differs.
 */
import { ReviewSessionPage } from '../review-session-page';

export const dynamic = 'force-dynamic';

export default async function VocabReviewPage() {
  return <ReviewSessionPage filter="vocab" />;
}
