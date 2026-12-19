/* Extract the graded surfaces (answer key) for the two ですか/ですね stations. */
import { getChapter } from '@/modules/curriculum/content';

const ch = getChapter('first-meeting-01');
for (const slug of ['stn-fm01-05-grammar-qa', 'stn-fm01-desune']) {
  const stn = ch.stations.find((s) => s.slug === slug)!;
  console.log(`\n== ${slug} (order ${stn.order}) ==`);
  for (const b of stn.blocks as import('../../apps/web/src/modules/curriculum/types').TeachingBlock[]) {
    if (b.kind === 'exercise') {
      for (const id of b.exerciseIds) {
        const ex = ch.exercises[id]!;
        if (ex.options) {
          const correct = ex.options.find((o) => o.id === ex.correctOptionId);
          console.log(`${id}: kind=option correct=${correct?.id} label=${correct?.label}`);
        } else if (ex.chunks) {
          console.log(
            `${id}: kind=order correct=[${ex.correctOrder?.join(',')}] labels=[${(ex.correctOrder ?? []).map((cid) => ex.chunks!.find((c) => c.id === cid)?.ja).join('|')}]`,
          );
        } else if (ex.chips) {
          console.log(
            `${id}: kind=build correct=[${(ex.acceptedChipOrder ?? []).join(',')}] labels=[${(ex.acceptedChipOrder ?? []).map((cid) => ex.chips!.find((c) => c.id === cid)?.ja).join('|')}]`,
          );
        } else if (ex.clozeTokens) {
          console.log(`${id}: kind=cloze`);
        } else {
          console.log(`${id}: kind=${(ex as { kind?: string }).kind} — check grading`);
        }
      }
    }
  }
}
