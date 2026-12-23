import { getDbClient } from '../../src/db/client';
import { PgVocabSrsStore } from '../../src/modules/vocab-srs/store';
import { lessons, stationProgress } from '../../db/schema';
import { eq, and } from 'drizzle-orm';

const USER = '01a2a278-cf1a-7245-a30f-612606d93e25';
const STATION = 'stn-fm01-02-vocab';

async function main() {
  const { db } = getDbClient();
  const [lesson] = await db.select({ id: lessons.id }).from(lessons).where(eq(lessons.slug, STATION));
  if (!lesson) { console.log('station not found'); process.exit(1); }
  await db.delete(stationProgress).where(and(eq(stationProgress.userId, USER), eq(stationProgress.stationId, lesson.id)));
  await db.insert(stationProgress).values({ userId: USER, stationId: lesson.id, status: 'completed', completedAt: new Date(), attemptCount: 1 });
  const store = new PgVocabSrsStore();
  const words = ['voc-watashi', 'voc-hajimemashite', 'voc-genki', 'voc-ohayou', 'voc-arigatou', 'voc-sumimasen'];
  const now = new Date();
  await store.enroll(USER, words, STATION, now);
  const cards = await (store as unknown as { listAll?: (u: string) => Promise<unknown[]> }).listAll?.(USER);
  console.log('enrolled words:', words.length, 'cards listed:', cards?.length ?? 'n/a');
  process.exit(0);
}
void main();
