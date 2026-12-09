/**
 * HANASO — kana → Persian pronunciation AID (WRITING-UX §5, 2026-12-09).
 *
 * The back card's «راهنمای تلفظ» row. This is a DETERMINISTIC RENDERING of
 * the word's own readingKana — a reading aid for Persian eyes, NOT new
 * content (the mission forbids fabricated data; the source of truth stays
 * the reading itself, and romaji rides next to it on the card).
 *
 * Scheme (documented, pinned by tests):
 *  - one Persian string per kana; u-syllables «کو» vs o-syllables «کو»
 *    (damma marks o); e-syllables carry kasra («کِ»).
 *  - long vowels follow the Persian convention: う/お/ー after a syllable
 *    whose render already ends in «و» are ABSORBED (ちゅうごく → چوگوکو);
 *    い after a syllable ending in «ا» renders as «ای» (diphthong: だいがく
 *    → دایگاکو); ー after «ی»/«ا» repeats that vowel (セー → سِه? no —
 *    セー → سِ+ه? the e-row syllable ends in «ه» (سِ) so ー renders «ه»).
 *    Simplified: ー after a render ending in «و»/«ا» is absorbed; otherwise
 *    it repeats the last vowel letter of the previous render.
 *  - the い diphthong after an open ا/kasra tail merges to a bare ی
 *    (だい → دای، せんせい → سِنسِی).
 *  - っ is the gemination beat: rendered «ت» joined with ZWNJ (きって →
 *    کی‌ت‌تِ); 〜 and Japanese punctuation are not sounds — skipped.
 *  - unknown glyphs are skipped silently (the aid is a helper; romaji and
 *    the reading kana themselves stay on the card for the full truth).
 */

/* ---------------------------------------------------------------- table */

const KANA_FA: Record<string, string> = {
  /* vowels */
  あ: 'آ',
  い: 'ای',
  う: 'او',
  え: 'اِ',
  お: 'او',
  ア: 'آ',
  イ: 'ای',
  ウ: 'او',
  エ: 'اِ',
  オ: 'او',
  /* k */
  か: 'کا',
  き: 'کی',
  く: 'کو',
  け: 'کِ',
  こ: 'کو',
  カ: 'کا',
  キ: 'کی',
  ク: 'کو',
  ケ: 'کِ',
  コ: 'کو',
  /* g */
  が: 'گا',
  ぎ: 'گی',
  ぐ: 'گو',
  げ: 'گِ',
  ご: 'گو',
  ガ: 'گا',
  ギ: 'گی',
  グ: 'گو',
  ゲ: 'گِ',
  ゴ: 'گو',
  /* s */
  さ: 'سا',
  し: 'شی',
  す: 'سو',
  せ: 'سِ',
  そ: 'سو',
  サ: 'سا',
  シ: 'شی',
  ス: 'سو',
  セ: 'سِ',
  ソ: 'سو',
  /* z */
  ざ: 'زا',
  じ: 'ژی',
  ず: 'زو',
  ぜ: 'زِ',
  ぞ: 'زو',
  ザ: 'زا',
  ジ: 'ژی',
  ズ: 'زو',
  ゼ: 'زِ',
  ゾ: 'زو',
  /* t */
  た: 'تا',
  ち: 'چی',
  つ: 'تسو',
  て: 'تِ',
  と: 'تو',
  タ: 'تا',
  チ: 'چی',
  ツ: 'تسو',
  テ: 'تِ',
  ト: 'تو',
  /* d */
  だ: 'دا',
  ぢ: 'ژی',
  づ: 'زو',
  で: 'دِ',
  ど: 'دو',
  ダ: 'دا',
  ヂ: 'ژی',
  ヅ: 'زو',
  デ: 'دِ',
  ド: 'دو',
  /* n */
  な: 'نا',
  に: 'نی',
  ぬ: 'نو',
  ね: 'نِ',
  の: 'نو',
  ナ: 'نا',
  ニ: 'نی',
  ヌ: 'نو',
  ネ: 'نِ',
  ノ: 'نو',
  /* h */
  は: 'ها',
  ひ: 'هی',
  ふ: 'فو',
  へ: 'هِ',
  ほ: 'هو',
  ハ: 'ها',
  ヒ: 'هی',
  フ: 'فو',
  ヘ: 'هِ',
  ホ: 'هو',
  /* b */
  ば: 'با',
  び: 'بی',
  ぶ: 'بو',
  べ: 'بِ',
  ぼ: 'بو',
  バ: 'با',
  ビ: 'بی',
  ブ: 'بو',
  ベ: 'بِ',
  ボ: 'بو',
  /* p */
  ぱ: 'پا',
  ぴ: 'پی',
  ぷ: 'پو',
  ぺ: 'پِ',
  ぽ: 'پو',
  パ: 'پا',
  ピ: 'پی',
  プ: 'پو',
  ペ: 'پِ',
  ポ: 'پو',
  /* m */
  ま: 'ما',
  み: 'می',
  む: 'مو',
  め: 'مِ',
  も: 'مو',
  マ: 'ما',
  ミ: 'می',
  ム: 'مو',
  メ: 'مِ',
  モ: 'مو',
  /* y */
  や: 'یا',
  ゆ: 'یو',
  よ: 'یو',
  ヤ: 'یا',
  ユ: 'یو',
  ヨ: 'یو',
  /* r */
  ら: 'را',
  り: 'ری',
  る: 'رو',
  れ: 'رِ',
  ろ: 'رو',
  ラ: 'را',
  リ: 'ری',
  ル: 'رو',
  レ: 'رِ',
  ロ: 'رو',
  /* w */
  わ: 'وا',
  を: 'او',
  ん: 'ن',
  ワ: 'وا',
  ヲ: 'او',
  ン: 'ن',
  /* small vowels rendered alone (rare — normally ride the yōon rule) */
  ぁ: 'آ',
  ぃ: 'ای',
  ぅ: 'او',
  ぇ: 'اِ',
  ぉ: 'او',
  ゃ: 'یا',
  ゅ: 'یو',
  ょ: 'یو',
  ァ: 'آ',
  ィ: 'ای',
  ゥ: 'او',
  ェ: 'اِ',
  ォ: 'او',
  ャ: 'یا',
  ュ: 'یو',
  ョ: 'یو',
  /* digraph yōon (explicit so a lone small kana after a non-matching base
   * still renders honestly) */
  きゃ: 'کیا',
  きゅ: 'کیو',
  きょ: 'کیو',
  しゃ: 'شا',
  しゅ: 'شو',
  しょ: 'شو',
  ちゃ: 'چا',
  ちゅ: 'چو',
  ちょ: 'چو',
  にゃ: 'نیا',
  にゅ: 'نیو',
  にょ: 'نیو',
  ひゃ: 'هیا',
  ひゅ: 'هیو',
  ひょ: 'هیو',
  みゃ: 'میا',
  みゅ: 'میو',
  みょ: 'میو',
  りゃ: 'ریا',
  りゅ: 'ریو',
  りょ: 'ریو',
  ぎゃ: 'گیا',
  ぎゅ: 'گیو',
  ぎょ: 'گیو',
  じゃ: 'جا',
  じゅ: 'جو',
  じょ: 'جو',
  びゃ: 'بیا',
  びゅ: 'بیو',
  びょ: 'بیو',
  ぴゃ: 'پیا',
  ぴゅ: 'پیو',
  ぴょ: 'پیو',
};

/* the yōon digraphs that need the o-damma correction (table above ships the
 * plain form; these override with the damma form) */
KANA_FA['きょ'] = 'کیو';
KANA_FA['しょ'] = 'شو';
KANA_FA['ちょ'] = 'چو';
KANA_FA['にょ'] = 'نیو';
KANA_FA['ひょ'] = 'هیو';
KANA_FA['みょ'] = 'میو';
KANA_FA['りょ'] = 'ریو';
KANA_FA['ぎょ'] = 'گیو';
KANA_FA['じょ'] = 'جو';
KANA_FA['びょ'] = 'بیو';
KANA_FA['ぴょ'] = 'پیو';

const YOON_SMALL = /[ゃゅょャュョ]/;
const GEMINATION = 'ت';
const ZWNJ = '\u200C';
const ABSORB_TAIL = /[و]$/; // the render already carries the u/o vowel

/** one kana (or kana+small-kana digraph) → its Persian syllable. */
function syllableFa(text: string, i: number): { fa: string; next: number } | null {
  const two = text.slice(i, i + 2);
  if (two.length === 2 && KANA_FA[two] && YOON_SMALL.test(two[1]!)) return { fa: KANA_FA[two]!, next: i + 2 };
  const one = text[i]!;
  const fa = KANA_FA[one];
  return fa ? { fa, next: i + 1 } : null;
}

/**
 * The Persian pronunciation aid for one word's kana reading.
 * Pure — unit-tested. Unknown glyphs are skipped (romaji rides beside it).
 */
export function kanaPersianPronunciation(reading: string): string {
  let out = '';
  for (let i = 0; i < reading.length;) {
    const ch = reading[i]!;
    /* not sounds: the tilde placeholder and Japanese punctuation */
    if ('〜〜・。、！？「」『』（）'.includes(ch)) {
      i += 1;
      continue;
    }
    /* gemination beat */
    if (ch === 'っ' || ch === 'ッ') {
      out += GEMINATION + ZWNJ;
      i += 1;
      continue;
    }
    /* long-vowel bar: absorb into a trailing و/ا, else repeat the vowel */
    if (ch === 'ー') {
      if (ABSORB_TAIL.test(out) || out.endsWith('ا')) {
        i += 1;
        continue;
      }
      const tail = out.endsWith('ی') ? 'ی' : out.endsWith('ه') ? 'ه' : out.endsWith('ژ') ? 'ی' : 'و';
      out += tail;
      i += 1;
      continue;
    }
    const syl = syllableFa(reading, i);
    if (!syl) {
      i += 1;
      continue;
    }
    /* Persian long-vowel convention: う/お after a و-tail are absorbed —
     * ちゅう → چو (never چواو), とうきょう → توکیو */
    if ((ch === 'う' || ch === 'お' || ch === 'ウ' || ch === 'オ') && ABSORB_TAIL.test(out)) {
      i += syl.next - i;
      continue;
    }
    /* the い diphthong after an open ا or a kasra tail merges into a bare ی:
     * だい → دای (never داای), せんせい → سِنسِی (never سِنسِای) */
    if ((ch === 'い' || ch === 'イ') && (out.endsWith('ا') || out.endsWith('ِ'))) {
      out += 'ی';
      i += syl.next - i;
      continue;
    }
    out += syl.fa;
    i = syl.next;
  }
  return out;
}
