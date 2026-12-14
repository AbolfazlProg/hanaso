'use client';
/**
 * KanaPairCompare — THE SHARED confusable-pair layout (owner mission §۲,
 * 2026-12-14: «اصلاح نمایش جفت‌های اشتباه‌پذیر»).
 *
 * THE PROBLEM this component fixes at the root: the old pair row in
 * `KanaCard` rendered the glyph in a fixed `size-14` box but put the Persian
 * reading and the Latin romaji on ONE shared baseline (`flex items-baseline`),
 * OUTSIDE any frame. On a narrow card the reading therefore stuck out of the
 * glyph's box, the Persian and Latin runs collided, and two pairs could
 * overlap — the "بیرون‌زدگی / به‌هم‌ریختگی فارسی و ژاپنی" report.
 *
 * THE LAW: one pair item = ONE framed cell that fully contains its glyph AND
 * its reading. The Persian reading and the romaji are separate block lines
 * (never one baseline), both wrap INSIDE the cell (`min-w-0` + `break-words`
 * + explicit `dir`), and the cell row is responsive: a 2-column grid on
 * phones, a content-sized flex-wrap row from `sm:` up. Hiragana and katakana
 * take the exact same path (the item list is data-driven), so every chapter's
 * confusable pairs — present and future — render correctly without
 * surface-local patches.
 */
import { JaBlock } from '@/components/patterns/ja-block';

export interface KanaPairItem {
  /** The glyph shown in the cell (ひ / ヘ / ゃ …). */
  glyph: string;
  /** The Persian reading label («اَ»، «هِ»، …). */
  readingFa: string;
  /** The Latin romaji complement («a», «he», …) — auxiliary. */
  readingLatin?: string;
  /** `primary` = the card's own glyph (accent frame); `pair` = the other. */
  role: 'primary' | 'pair';
}

/** ONE pair item — a framed cell: glyph box + Persian reading + romaji. */
export function KanaPairItemCell({ item }: { item: KanaPairItem }) {
  const primary = item.role === 'primary';
  return (
    <div
      className="flex min-w-0 max-w-full flex-col items-center gap-1.5 rounded-md border-2 bg-card px-2 py-2 sm:w-auto sm:max-w-[12rem]"
      data-kana-pair-item={item.glyph}
      data-kana-pair-role={item.role}
    >
      <JaBlock
        className={`grid size-14 shrink-0 place-items-center rounded-md border-2 bg-card font-jp text-h2 font-bold ${
          primary ? 'border-ai text-ink' : 'border-ink-faint text-ink-soft'
        }`}
        lang="ja"
      >
        {item.glyph}
      </JaBlock>
      {/* the Persian reading — its OWN block line, wrapped inside the cell */}
      <span
        className="max-w-full break-words text-center text-caption font-bold leading-snug text-ink-soft"
        dir="rtl"
        data-kana-pair-reading
      >
        {item.readingFa}
      </span>
      {/* the Latin complement — its OWN block line, LTR-isolated */}
      {item.readingLatin ? (
        <span
          className="max-w-full break-all text-center font-mono text-micro font-normal leading-snug text-ink-faint"
          dir="ltr"
          data-kana-pair-romaji
        >
          {item.readingLatin}
        </span>
      ) : null}
    </div>
  );
}

/** The responsive pair row — 2 columns on phones, a wrapping row from `sm:`. */
export function KanaPairCompare({ items }: { items: KanaPairItem[] }) {
  return (
    <div
      className="mt-2 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-stretch sm:gap-3"
      data-kana-pair-compare
      data-kana-pair-count={items.length}
    >
      {items.map((item) => (
        <KanaPairItemCell key={`${item.role}-${item.glyph}`} item={item} />
      ))}
    </div>
  );
}
