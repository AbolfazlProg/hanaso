'use client';
/**
 * KanjiBack — THE SHARED kanji-card back (KANJI-REVIEW 2026-12-18 §۳:
 * «پشت کارت: یک مرجع آموزشی مشترک و کامل»).
 *
 * ONE fixed teaching reference for ALL THREE facets — the back is the same
 * dossier whatever the question; only the current question's ANSWER block is
 * highlighted. The sections, in the owner's order:
 *   1. THE GLYPH (big) + the main meaning + the stroke count.
 *   2. THE CONCEPT — the main meaning + the short semantic explanation
 *      (the meaning facet's answer).
 *   3. THE COMPONENTS — the visual parts / radicals, when authored.
 *   4. THE WORDS — the selected dossier words with furigana + meaning (the
 *      reading facet's per-word answers).
 *   5. THE WRITING INFO — the stroke count + the stroke-order guide (the
 *      writing facet's answer).
 *
 * NO-SCROLL LAW (§۳ «پشت کارت نباید اسکرولی شود»): the essential rows are
 * compact and capped (≤3 words, ≤3 components, one-line roles); the deep
 * details (the mnemonic, the stroke guide) live in collapsible <details>
 * that render BELOW the fold only when the learner opens them. The essential
 * rows are all visible without scrolling on the desktop AND the mobile
 * viewport.
 *
 * HONEST-ABSENT LAW: every optional section renders ONLY when its data
 * exists. Future chapters author the dossier and every card displays it
 * without touching this file (the GrammarBack precedent verbatim).
 */
import { useEffect, useState } from 'react';
import { BookOpenText, HelpCircle, Layers, Lightbulb } from 'lucide-react';

import { fa } from '@/messages/fa';
import { CardShareButton } from './card-share-button';
import { JaBlock } from '@/components/patterns/ja-block';
import { MixedFaJaText } from '@/components/curriculum/mixed-fa-ja-text';
import { SmartJaText } from '@/components/patterns/smart-ja-text';
import { loadWritingCharData } from '@/modules/writing';
import type { KanjiSrsReviewCard } from '@/modules/kanji-srs/resolve';

/** Persian digits for learner-facing counters. */
const faNum = (n: number) => new Intl.NumberFormat('fa-IR').format(n);

/**
 * §۳ row 5 — the stroke-order guide: the KanjiVG strokes of the answer
 * glyph, drawn statically with Persian order numbers. Rendered inside a
 * collapsed <details> (the deep-dive detail; the essential row stays the
 * stroke count beside the glyph).
 */
function KanjiStrokeGuide({ literal }: { literal: string }) {
  const [strokes, setStrokes] = useState<string[] | null>(null);
  useEffect(() => {
    let cancelled = false;
    loadWritingCharData(literal)
      .then((data) => {
        if (!cancelled) setStrokes(data.strokes);
      })
      .catch(() => {
        if (!cancelled) setStrokes(null);
      });
    return () => {
      cancelled = true;
    };
  }, [literal]);
  if (!strokes) {
    return (
      <p className="text-caption text-ink-faint" data-kanji-stroke-guide-missing>
        {fa.kanjiReview.strokeGuideMissing}
      </p>
    );
  }
  return (
    <div className="flex items-start justify-center gap-1 py-1" data-kanji-stroke-guide>
      {/* LTR island — the stroke squares follow the drawing order, left→right */}
      <div className="flex flex-wrap justify-center gap-1.5" dir="ltr">
        {strokes.map((d, i) => (
          <svg
            key={i}
            viewBox="0 0 1024 1024"
            className="size-12 rounded-md border border-ink-faint/50 bg-paper"
            aria-hidden
          >
            {/* the previous strokes in soft ink, the CURRENT stroke in full ink */}
            {strokes.slice(0, i + 1).map((prev, j) => (
              <path
                key={j}
                d={prev}
                fill="none"
                stroke={j === i ? 'currentColor' : 'currentColor'}
                strokeOpacity={j === i ? 0.95 : 0.22}
                strokeWidth={i === j ? 46 : 38}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ))}
          </svg>
        ))}
      </div>
    </div>
  );
}

/** THE ANSWER of the served facet — the highlighted block inside the shared
 *  dossier (§۳: «پشت کارت … پاسخ صحیح تمرین جاری را نیز به شکل قابل تشخیص
 *  نشان دهد»). */
function FacetAnswer({ card }: { card: KanjiSrsReviewCard }) {
  if (card.facet === 'reading' && card.readingWords && card.readingWords.length > 0) {
    /* B — the per-word readings: each word's OWN registry reading, revealed
     * per row (independent + precise — §۲B). */
    return (
      <div className="flex w-full flex-col items-center gap-1.5" data-kanji-back-answer="reading">
        <p className="text-caption font-bold text-indigo-deep">{fa.kanjiReview.readingAnswerLabel}</p>
        <ul className="flex w-full flex-col items-center gap-1">
          {card.readingWords.map((w) => (
            <li key={w.wordId} className="flex flex-wrap items-baseline justify-center gap-x-2" dir="ltr" lang="ja">
              <JaBlock className="text-h3 font-medium text-ink">
                <SmartJaText tokens={[{ surface: w.term, reading: w.readingKana }]} />
              </JaBlock>
              <span className="text-caption text-ink-soft" dir="rtl">
                <MixedFaJaText text={w.meaningFa} />
              </span>
            </li>
          ))}
        </ul>
      </div>
    );
  }
  if (card.facet === 'writing') {
    /* C — the glyph is the answer + its stroke order. */
    return (
      <div className="flex w-full flex-col items-center gap-1" data-kanji-back-answer="writing">
        <p className="text-caption font-bold text-indigo-deep">{fa.kanjiReview.writingAnswerLabel}</p>
        <JaBlock className="text-h1 font-medium leading-none text-ink" data-kanji-answer-glyph>
          {card.literal}
        </JaBlock>
        <p className="text-caption text-ink-soft">
          {faNum(card.strokeCount)} {fa.kanjiReview.strokesUnit}
        </p>
      </div>
    );
  }
  /* A — the concept: the main meaning + the short semantic explanation. */
  return (
    <div className="flex w-full flex-col items-center gap-1 px-2" data-kanji-back-answer="meaning">
      <p className="text-h3 font-black leading-snug text-ink" dir="rtl">
        <MixedFaJaText text={card.meaningFa} />
      </p>
      {card.conceptFa ? (
        <p className="max-w-md text-caption leading-[var(--leading-fa)] text-ink-soft" dir="rtl">
          <MixedFaJaText text={card.conceptFa} />
        </p>
      ) : null}
    </div>
  );
}

export function KanjiBack({ card, facetLabel }: { card: KanjiSrsReviewCard; facetLabel: string }) {
  return (
    <div className="flex w-full min-h-0 flex-col items-center gap-2 text-center" data-kanji-back>
      {/* row 1 — THE GLYPH + the main meaning + the stroke count */}
      <div className="flex w-full items-center justify-center gap-3">
        <JaBlock className="text-h1 font-medium leading-none text-ink" data-kanji-back-glyph>
          {card.literal}
        </JaBlock>
        <div className="flex flex-col items-start gap-0.5">
          <span className="flex items-center gap-1 rounded-full border border-ink-faint bg-surface-warm px-2 py-0.5 text-caption font-bold text-ink">
            <Layers aria-hidden className="size-3" />
            {faNum(card.strokeCount)} {fa.kanjiReview.strokesUnit}
          </span>
          <span className="text-caption font-bold text-indigo-deep" data-kanji-facet-label>
            {fa.kanjiReview.facetLabel}: {facetLabel}
          </span>
          <CardShareButton
            className="self-start"
            content={{ title: card.literal, text: `${card.literal} — ${card.meaningFa}` }}
          />
        </div>
      </div>

      {/* row 2 — THE CONCEPT (the meaning facet's answer; always the same
          reference for every facet, highlighted only on the meaning facet) */}
      {card.conceptFa ? (
        <details
          className="w-full rounded-md bg-surface-warm/70 px-2.5 py-1.5"
          open={card.facet === 'meaning'}
          data-kanji-back-concept
        >
          <summary className="cursor-pointer list-none text-caption font-bold text-ink-soft">
            {fa.kanjiReview.conceptLabel}
          </summary>
          <p className="mt-1 text-caption leading-[var(--leading-fa)] text-ink" dir="rtl">
            <MixedFaJaText text={card.conceptFa} />
          </p>
        </details>
      ) : null}

      {/* THE ANSWER of the served facet — the highlighted block */}
      <FacetAnswer card={card} />

      {/* row 4 — the selected words with their readings (the reading
          facet's per-word answers) — capped at 3 (the no-scroll law). */}
      {card.dossierWords.length > 0 ? (
        <ul className="flex w-full flex-col items-center gap-1" data-kanji-back-words>
          {card.dossierWords.map((w) => (
            <li key={w.wordId} className="flex flex-wrap items-baseline justify-center gap-x-1.5">
              <JaBlock className="text-small font-bold text-ink" dir="auto">
                <SmartJaText tokens={[{ surface: w.term, reading: w.readingKana }]} />
              </JaBlock>
              <span className="text-caption text-ink-soft">
                — <MixedFaJaText text={w.meaningFa} />
              </span>
            </li>
          ))}
        </ul>
      ) : null}

      {/* row 3/5 — the DEEP details (collapsed): the components, the
          mnemonic, the stroke guide. §۳: «در صورت نیاز، از جزئیات قابل باز
          شدن استفاده کن؛ ولی محتوای ضروری کارت نباید به این بخش‌ها منتقل
          شود». */}
      <details className="w-full" data-kanji-back-details>
        <summary className="flex cursor-pointer list-none items-center justify-center gap-1 text-caption font-bold text-indigo-deep">
          <BookOpenText aria-hidden className="size-3.5" />
          {fa.kanjiReview.moreDetails}
        </summary>
        <div className="mt-1.5 flex flex-col gap-2">
          {card.components && card.components.length > 0 ? (
            <div className="rounded-md bg-surface-warm p-2" data-kanji-back-components>
              <p className="text-caption font-bold text-ink-soft">{fa.kanjiReview.componentsLabel}</p>
              <ul className="mt-1 flex flex-col gap-1">
                {card.components.map((c) => (
                  <li key={c.part} className="flex items-baseline justify-center gap-2">
                    <JaBlock className="text-body font-bold text-ink">{c.part}</JaBlock>
                    <span className="text-caption leading-[var(--leading-fa)] text-ink-soft">
                      <MixedFaJaText text={c.roleFa} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          {card.mnemonicFa ? (
            <p
              className="flex items-start justify-center gap-1.5 text-caption leading-[var(--leading-fa)] text-ink-soft"
              data-kanji-back-mnemonic
            >
              <Lightbulb aria-hidden className="mt-0.5 size-3.5 shrink-0 text-indigo" />
              <span>
                <MixedFaJaText text={card.mnemonicFa} />
              </span>
            </p>
          ) : null}
          <div data-kanji-back-stroke-guide>
            <p className="flex items-center justify-center gap-1 text-caption font-bold text-ink-soft">
              <HelpCircle aria-hidden className="size-3.5" />
              {fa.kanjiReview.strokeGuideLabel}
            </p>
            <KanjiStrokeGuide literal={card.literal} />
          </div>
        </div>
      </details>
    </div>
  );
}
