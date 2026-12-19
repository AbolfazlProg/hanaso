/**
 * /review/idiom — the Idiom view of the ONE review queue (IDIOM-REVIEW
 * mission 2026-12-19): the idiom engine's cards are a filter of the same
 * session as Review All — one queue, one scheduler, one session.
 */
import { ReviewSessionPage } from '../review-session-page';

export const dynamic = 'force-dynamic';

export default async function IdiomReviewPage() {
  return <ReviewSessionPage filter="idiom" />;
}
