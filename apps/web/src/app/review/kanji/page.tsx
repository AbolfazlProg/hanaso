/**
 * /review/kanji — the Kanji view of the ONE review queue (REVIEW-WRITING §3).
 * The legacy kj-rec/kj-wri cards are a filter of the same session as Review All.
 */
import { ReviewSessionPage } from '../review-session-page';

export const dynamic = 'force-dynamic';

export default async function KanjiReviewPage() {
  return <ReviewSessionPage filter="kanji" />;
}
