'use client';
/**
 * VocabBack — THE SHARED vocabulary-card back (owner mission §۳, 2026-12-14:
 * «تکمیل اطلاعات پشت کارت مرور واژگان»).
 *
 * ONE dossier structure for every vocabulary card — review, preview and every
 * future chapter. The visual law (the owner's words): Japanese and the kana
 * reading are PRIMARY; Romaji and the Persian pronunciation are auxiliary
 * only. The sections, in order:
 *   1. THE ANSWER — the standard word with its real furigana + its own
 *      independent audio (tap-to-reveal for a taught reading).
 *   2. THE READING — the kana reading (large Japanese), the exact meaning,
 *      the part of speech when authored, then the AUXILIARY row: romaji and
 *      the Persian pronunciation aid, small and muted.
 *   3. THE CONTEXTUAL ANSWER — the taught cloze line or the situational scene
 *      with its translation (when this facet serves one).
 *   4. THE EXAMPLE — one natural taught example with its fluent Persian
 *      translation (+ the example's own audio when the asset exists).
 *   5. THE NOTE — the essential pronunciation or usage note.
 *   6. THE AGGREGATED DETAILS — common collocations, the kanji components,
 *      and the difference from similar words.
 *
 * HONEST-ABSENT LAW: every optional section (part of speech, collocations,
 * kanji parts, similar words, note, examples) renders ONLY when its data
 * exists. The shared renderer never fabricates information; future chapters
 * author the optional fields on `VocabItem` and every card displays them
 * without touching this file.
 */
import { Volume2 } from 'lucide-react';
import { isKanjiChar } from '@/modules/curriculum/knowledge/reading-model';

import { fa } from '@/messages/fa';
import { CardShareButton } from './card-share-button';
import { JaBlock } from '@/components/patterns/ja-block';
import { MixedFaJaText } from '@/components/curriculum/mixed-fa-ja-text';
import { SmartJaText } from '@/components/patterns/smart-ja-text';
import { WordFormText } from '@/components/patterns/word-form-text';
import { kanaPersianPronunciation } from '@/modules/vocab-srs/pronunciation';
import type { ResolvedWordForm } from '@/modules/vocab-srs/word-form';

/* ------------------------------- the WRITING-UX font ladder (mission §4) ---
 * One Japanese word, ANY length, inside the FIXED card box: the size adapts
 * to the word's length (code points), never the other way round. Exported
 * for the regression tests. */
export function jaTermSizeClass(term: string): string {
  const len = [...term].length;
  if (len <= 2) return 'text-[44px] sm:text-[56px]';
  if (len <= 4) return 'text-[36px] sm:text-[44px]';
  if (len <= 6) return 'text-[30px] sm:text-[36px]';
  return 'text-[24px] sm:text-[28px]';
}

/** The shape the shared back reads — structurally satisfied by
 * `VocabSrsReviewCard` (so the resolver's type stays the single source). */
export interface VocabBackCard {
  term: string;
  displayTerm: string;
  wordForm: ResolvedWordForm;
  readingKana: string;
  romaji: string;
  meaningFa: string;
  noteFa?: string;
  posFa?: string;
  collocationsFa?: string[];
  kanjiPartsFa?: string;
  similarWordsFa?: string;
  audio: { opus: string; m4a: string } | null;
  cloze?: { sentenceJa: string; translationFa: string; blanked: string; answer: string };
  situational?: { situationFa: string; answerJa: string };
  examples: Array<{ ja: string; fa: string; audio?: { opus: string; m4a: string } }>;
}

/** THE ANSWER — shown ONCE, through the shared word renderer (PRE-RELEASE
 *  2026-12-19: the restored display law — the kana form while any required
 *  kanji is untaught, the kanji form after, furigana HIDDEN BY DEFAULT and
 *  one tap on the word toggling the ruby). The tap never flips the card
 *  (data-no-flip, inside WordFormText). */
export function BackTerm({ card, onPlayAudio }: { card: VocabBackCard; onPlayAudio: () => void }) {
  return (
    <div className="flex w-full flex-col items-center gap-1" data-vocab-ruby>
      <div className="flex max-w-full items-center justify-center gap-3">
        <WordFormText
          wordForm={card.wordForm}
          surface="vocab-back"
          className={`${jaTermSizeClass(card.displayTerm || card.term)} max-w-full font-medium leading-none break-words text-ink`}
        />
        {card.audio ? (
          <button
            type="button"
            onClick={onPlayAudio}
            className="flex size-11 shrink-0 items-center justify-center rounded-full border-2 border-indigo bg-indigo-wash text-indigo-deep transition-colors hover:bg-indigo hover:text-paper"
            aria-label={fa.vocabReview.playWord(card.displayTerm || card.term)}
          >
            <Volume2 aria-hidden className="size-5" />
          </button>
        ) : null}
      </div>
      {/* LEARNER-QA L3-0007: the furigana hint speaks of a hidden kanji reading —
          a kana-only word (だいがく) has none, so the line stays silent. */}
      {[...(card.term ?? '')].some(isKanjiChar) ? (
        <p className="text-micro text-ink-faint" dir="rtl">
          {fa.vocabReview.furiganaHiddenHint}
        </p>
      ) : null}
    </div>
  );
}

/** One optional dossier row — rendered only when its value exists. */
function DetailRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-0.5" data-vocab-back-detail={label}>
      <p className="text-caption font-bold text-indigo-deep">{label}</p>
      <div className="text-small leading-relaxed text-ink-soft" dir="rtl">
        {typeof children === 'string' ? <MixedFaJaText text={children} /> : children}
      </div>
    </div>
  );
}

/** THE SHARED BACK — every vocabulary card, every surface. */
export function VocabBack({
  card,
  facetLabel,
  onPlayAudio,
}: {
  card: VocabBackCard;
  facetLabel: string;
  onPlayAudio: () => void;
}) {
  const examples = card.examples ?? [];
  const hasDetails =
    (card.collocationsFa && card.collocationsFa.length > 0) || !!card.kanjiPartsFa || !!card.similarWordsFa;
  return (
    <div className="flex w-full flex-col gap-2" data-vocab-back-dossier>
      {/* identity strip — survives the flip */}
      <div className="flex items-center gap-2">
        <span className="text-caption font-bold text-indigo-deep">{facetLabel}</span>
        <CardShareButton
          className="ms-auto"
          content={{
            title: card.displayTerm || card.term,
            text: `${card.term}（${card.readingKana}） — ${card.meaningFa}`,
          }}
        />
      </div>

      {/* 1 — THE ANSWER: the standard word with its real furigana + audio */}
      <BackTerm card={card} onPlayAudio={onPlayAudio} />

      {/* 2 — THE READING: kana reading PRIMARY, the exact meaning + the part
          of speech when authored, and the AUXILIARY pronunciation row
          (romaji + the Persian aid — helpers, never the answer). */}
      <div className="flex w-full flex-col items-center gap-1">
        {card.readingKana ? (
          <JaBlock className="text-lead font-medium leading-none text-ink" data-vocab-back="kana-reading" lang="ja">
            {card.readingKana}
          </JaBlock>
        ) : null}
        <div className="flex flex-wrap items-center justify-center gap-2">
          <p className="text-body font-bold text-indigo-deep" dir="rtl" data-vocab-back="meaning">
            <MixedFaJaText text={card.meaningFa} />
          </p>
          {card.posFa ? (
            <span
              className="rounded-full border border-ink-faint/40 bg-paper px-2 py-0.5 text-micro font-bold text-ink-soft"
              dir="rtl"
              data-vocab-back="pos"
            >
              <MixedFaJaText text={card.posFa} />
            </span>
          ) : null}
        </div>
        <div
          className="flex flex-wrap items-center justify-center gap-x-3 gap-y-0.5"
          data-vocab-back="aux-pronunciation"
        >
          {card.romaji ? (
            <span dir="ltr" className="font-mono text-micro text-ink-faint" data-vocab-back="romaji">
              {card.romaji}
            </span>
          ) : null}
          {card.readingKana ? (
            <span dir="rtl" className="text-micro text-ink-faint" data-vocab-back="pronunciation">
              {kanaPersianPronunciation(card.readingKana)}
            </span>
          ) : null}
        </div>
      </div>

      {/* 3 — the contextual answer: the full taught line / the situational scene */}
      {card.cloze ? (
        <div className="rounded-lg border border-ink-faint/20 bg-paper p-2" data-vocab-back="context">
          <p className="text-caption font-bold text-indigo-deep">{fa.vocabReview.examplesSection}</p>
          {/* THE SHARED SENTENCE LAW — the taught line renders through
              SmartJaText (law-aware ruby + tap-to-inspect), never raw. */}
          <JaBlock className="text-small font-bold leading-loose text-ink">
            <SmartJaText text={card.cloze.sentenceJa} />
          </JaBlock>
          <p className="text-caption text-ink-soft" dir="rtl">
            {card.cloze.translationFa}
          </p>
        </div>
      ) : null}
      {card.situational ? (
        <div className="rounded-lg border border-ink-faint/20 bg-paper p-2" data-vocab-back="context">
          <p className="text-caption font-bold text-indigo-deep">{fa.vocabReview.situationalAnswer}</p>
          <JaBlock className="text-small font-bold leading-loose text-ink">
            <SmartJaText text={card.situational.answerJa} />
          </JaBlock>
          <p className="text-caption text-ink-soft" dir="rtl">
            {card.situational.situationFa}
          </p>
        </div>
      ) : null}

      {/* 4 — THE EXAMPLE: a natural taught line with its fluent translation */}
      {examples.length > 0 && !card.cloze ? (
        <div className="rounded-lg border border-ink-faint/20 bg-paper p-2" data-vocab-back="examples">
          <p className="text-caption font-bold text-indigo-deep">{fa.vocabReview.examplesSection}</p>
          {examples.map((ex, i) => (
            <div key={`${ex.ja}-${i}`} className="flex flex-col gap-0.5 py-0.5">
              <div className="flex items-center gap-2">
                <JaBlock className="text-small font-bold text-ink">
                  <SmartJaText text={ex.ja} />
                </JaBlock>
                {ex.audio ? (
                  <button
                    type="button"
                    onClick={() => {
                      const el = new Audio(ex.audio!.opus);
                      void el.play().catch(() => undefined);
                    }}
                    className="flex size-7 shrink-0 items-center justify-center rounded-full border border-indigo bg-indigo-wash text-indigo-deep transition-colors hover:bg-indigo hover:text-paper"
                    aria-label={fa.vocabReview.playWord(ex.ja)}
                    data-no-flip
                  >
                    <Volume2 aria-hidden className="size-3.5" />
                  </button>
                ) : null}
              </div>
              <p className="text-caption text-ink-soft" dir="rtl">
                <MixedFaJaText text={ex.fa} />
              </p>
            </div>
          ))}
        </div>
      ) : null}

      {/* 5 — THE NOTE: the essential pronunciation or usage note */}
      {card.noteFa ? (
        <div className="rounded-lg border border-ink-faint/20 bg-paper p-2" data-vocab-back="note">
          <p className="text-caption font-bold text-indigo-deep">{fa.vocabReview.noteSection}</p>
          <p className="text-small leading-relaxed text-ink-soft" dir="rtl">
            <MixedFaJaText text={card.noteFa} />
          </p>
        </div>
      ) : null}

      {/* 6 — THE AGGREGATED DETAILS: collocations · kanji parts · similar words.
          Every row is honest-absent when its data is not authored. */}
      {hasDetails ? (
        <div
          className="flex flex-col gap-1.5 rounded-lg border border-ink-faint/20 bg-paper p-2"
          data-vocab-back="details"
        >
          {card.collocationsFa && card.collocationsFa.length > 0 ? (
            <DetailRow label={fa.vocabReview.collocationsSection}>
              <ul className="flex flex-col gap-0.5">
                {card.collocationsFa.map((c, i) => (
                  <li key={`${c}-${i}`} dir="rtl">
                    {c}
                  </li>
                ))}
              </ul>
            </DetailRow>
          ) : null}
          {card.kanjiPartsFa ? (
            <DetailRow label={fa.vocabReview.kanjiPartsSection}>{card.kanjiPartsFa}</DetailRow>
          ) : null}
          {card.similarWordsFa ? (
            <DetailRow label={fa.vocabReview.similarWordsSection}>{card.similarWordsFa}</DetailRow>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
