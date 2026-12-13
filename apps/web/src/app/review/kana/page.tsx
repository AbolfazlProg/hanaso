/**
 * /review/kana — the Kana view of the ONE review queue.
 * REVIEW-WRITING §3 (2026-12-13): the kana cards (kana-srs AND the legacy
 * `kn` rows, de-duplicated) are a filter of the same session as Review All —
 * not a separate scheduler/session/counter.
 */
import { ReviewSessionPage } from '../review-session-page';

export const dynamic = 'force-dynamic';

export default async function KanaReviewPage() {
  return <ReviewSessionPage filter="kana" />;
}
