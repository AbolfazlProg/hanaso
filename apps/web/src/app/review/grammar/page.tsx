/**
 * /review/grammar — the Grammar view of the ONE review queue (REVIEW-WRITING §3).
 * The legacy gr cards are a filter of the same session as Review All.
 */
import { ReviewSessionPage } from '../review-session-page';

export const dynamic = 'force-dynamic';

export default async function GrammarReviewPage() {
  return <ReviewSessionPage filter="grammar" />;
}
