/**
 * /review/all — THE primary review view over the ONE unified queue.
 * REVIEW-WRITING §3 (2026-12-13): the page no longer builds its own queue or
 * session — it renders the shared ReviewSessionPage with filter 'all'.
 */
import { ReviewSessionPage } from '../review-session-page';

export const dynamic = 'force-dynamic';

export default async function ReviewAllPage() {
  return <ReviewSessionPage filter="all" />;
}
