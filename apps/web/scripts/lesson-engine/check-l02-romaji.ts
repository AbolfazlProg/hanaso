import { CHAPTER_N5_LESSON_02 } from '@/modules/curriculum/content/chapter-l02';
import { transliterateKanaToRomaji } from '@/modules/curriculum/content/translit-standard';
const bad: string[] = [];
for (const w of CHAPTER_N5_LESSON_02.words) {
  const d = transliterateKanaToRomaji(w.readingKana) as unknown as { romaji?: string; value?: string };
  const derived = d?.romaji ?? d?.value ?? (typeof d === 'string' ? d : JSON.stringify(d).slice(0, 40));
  if (derived && w.romaji !== derived) bad.push(`${w.id}: authored «${w.romaji}» vs derived «${derived}»`);
}
console.log(bad.length ? bad.join('\n') : 'ALL CONSISTENT');
