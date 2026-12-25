/**
 * POST-RELEASE CP16 — enumerate every station's leading scene block:
 *  - grouped (scene followed by a dialogue-player → InlineDialoguePlayer path)
 *  - standalone (scene without an immediate dialogue-player → the walk's own card)
 * plus each scene's bodyFa length (foldable = > SCENE_FOLD_THRESHOLD=160).
 * Only used for QA route selection — no product behavior.
 */
import { KANA_STATIONS } from '../src/modules/curriculum/content/chapter-kana01.stations';
import { KXP_STATIONS } from '../src/modules/curriculum/content/chapter-kana-expansion.stations';
import { FM01_V3_STATIONS } from '../src/modules/curriculum/content/chapter-fm01.v3.stations';

type AnyStation = { slug: string; blocks: { kind: string; id?: string; bodyFa?: string }[] };
const THRESHOLD = 160;

for (const [label, stations] of [
  ['kana01', KANA_STATIONS as AnyStation[]],
  ['kana-expansion', KXP_STATIONS as AnyStation[]],
  ['fm01.v3', FM01_V3_STATIONS as AnyStation[]],
] as const) {
  console.log(`\n=== ${label} ===`);
  stations.forEach((st) => {
    st.blocks.forEach((b, i) => {
      if (b.kind !== 'scene' || !b.bodyFa) return;
      const next = st.blocks[i + 1];
      const path = next && next.kind === 'dialogue-player' ? 'GROUPED' : 'STANDALONE';
      const fold = b.bodyFa.length > THRESHOLD ? `foldable(${b.bodyFa.length})` : `SHORT(${b.bodyFa.length})`;
      console.log(`${st.slug}  [${i}] ${b.id}  ${path}  ${fold}`);
    });
  });
}
