/**
 * /learn/offline — the OFFLINE LESSON session shell (OFFLINE-FIRST CP-1,
 * 2026-12-23).
 *
 * A STATIC shell on purpose (the /review/offline twin): it carries no server
 * data, so the service worker precaches it and the learner opens it with the
 * network down. The client component reads the pre-downloaded lesson pack
 * from IndexedDB (?c=chapter&s=station) and renders the SAME StationRunner
 * the online page renders — composed by the SAME shared composer, the SAME
 * answer-stripping (SKL-013). Grading/completion need the server: offline
 * the runner degrades honestly (clear states, never a fake success, never an
 * infinite spinner) — the queue-and-replay sync lands in CP-3.
 */
import type { Metadata } from 'next';

import { fa } from '@/messages/fa';
import { OfflineLessonSession } from './offline-lesson-session';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: `${fa.offlineLesson.title} — هاناسو`,
  description: fa.offlineLesson.lead,
};

export default function OfflineLessonPage() {
  return <OfflineLessonSession />;
}
