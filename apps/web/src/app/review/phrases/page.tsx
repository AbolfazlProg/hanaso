/**
 * /review/phrases — the Phrases view of the ONE review queue (REVIEW-WRITING §3).
 * The legacy s-line/chrk cards are a filter of the same session as Review All.
 */
import { ReviewSessionPage } from '../review-session-page';

export const dynamic = 'force-dynamic';

export default async function PhrasesReviewPage() {
  return <ReviewSessionPage filter="phrases" />;
}
