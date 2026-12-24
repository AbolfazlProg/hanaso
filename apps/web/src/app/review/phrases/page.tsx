/**
 * /review/phrases — RETIRED (CP8, 2026-12-24).
 *
 * The learner-visible taxonomy is واژه and اصطلاح ONLY: the practical
 * conversational chunks (chrk / s-line) are WORDS — they live inside the
 * واژگان view (`categoryOfLegacyKind` maps them to 'vocab'), so this filter
 * door no longer exists. An old bookmark lands on /review/vocab with a 308.
 */
import { permanentRedirect } from 'next/navigation';

export const dynamic = 'force-dynamic';

export default function PhrasesReviewPage() {
  permanentRedirect('/review/vocab');
}
