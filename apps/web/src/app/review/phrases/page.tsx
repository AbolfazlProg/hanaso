/**
 * /review/phrases — GONE (CP8, the two-label law 2026-12-24).
 *
 * The learner-visible taxonomy is ONLY واژه / اصطلاح: single-word legacy
 * expression cards (はい) classify as واژه and are served by /review/vocab;
 * multi-word expressions (よろしく おねがいします) and dialogue lines
 * classify as اصطلاح and are served by /review/idiom. The old «عبارت»
 * category no longer exists — this route redirects its door permanently.
 */
import { permanentRedirect } from 'next/navigation';

export const dynamic = 'force-dynamic';

export default function PhrasesReviewPage(): never {
  permanentRedirect('/review/idiom');
}
