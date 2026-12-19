/* Static verification of the ですか/ですね grammar split wiring:
 * - both clusters exist in content with full dossiers
 * - each maps to its own teaching station via grammarClustersOfStation
 * - each teaching station is on the journey (published v3 stations)
 * Run: cd apps/web && node_modules/.bin/tsx ../../scripts/verify-grammar-split.ts
 */
import { CHAPTERS } from '@/modules/curriculum';
import { grammarClustersOfStation } from '@/modules/fsrs/integration';
import { resolveGrammarSrsCard, validGrammarModesForId } from '@/modules/grammar-srs/resolve';

for (const ch of CHAPTERS) {
  const gs = ch.grammar.map((g) => g.id);
  console.log(`chapter ${ch.slug}: ${gs.length} grammar clusters:`, gs.join(', '));
  for (const st of ch.stations) {
    if (st.type !== 'grammar' && st.type !== 'structure') continue;
    const clusters = grammarClustersOfStation(ch, st.slug);
    if (clusters.length > 0 || st.slug.includes('desu')) {
      console.log(
        `  station ${st.slug} (order ${st.order}, core=${st.core}) → clusters: ${clusters.join(', ') || 'NONE'}`,
      );
    }
  }
}
console.log('\n— the two split targets —');
for (const id of ['gr-desu-qa', 'gr-desune']) {
  const found = CHAPTERS.flatMap((c) => c.grammar).find((g) => g.id === id);
  if (!found) {
    console.log(`✗ ${id}: NOT FOUND`);
    continue;
  }
  const modes = validGrammarModesForId(id);
  const dtoRecall = resolveGrammarSrsCard(id, 'recall', { now: new Date() });
  console.log(
    `✓ ${id}: pattern=${found.pattern} modes=${modes.join('+')} examples=${found.examples.length} lineRefs=${found.lineRefs.length} recall="${dtoRecall.recallPromptFa?.slice(0, 40)}…"`,
  );
}
