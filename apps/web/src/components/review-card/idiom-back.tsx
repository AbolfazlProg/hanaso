'use client';
/**
 * HANASO — IdiomBack — THE SHARED idiom-card back (IDIOM-REVIEW mission
 * 2026-12-19; pre-release completion 2026-12-19: «یک اصطلاح، یک کارت، دو وجه»).
 *
 * ONE teaching reference for BOTH faces — the back is (almost) the SAME for
 * ja-meaning and meaning-ja; only the current question's ANSWER block is
 * highlighted. The PRE-RELEASE layout law:
 *   1. the identity strip — the face label + the idiom's CATEGORY (Idiom /
 *      Proverb / Yojijukugo) + the register chip;
 *   2. THE ANSWER — the figurative meaning (ja-meaning) or the expression
 *      with its reading + valid alternatives (meaning-ja);
 *   3. the expression + full reading — always visible (the reference core);
 *   4. the ESSENTIAL rows, visible without any scroll: the literal meaning
 *      (when it helps), the usage context, ONE natural example with its
 *      Persian translation;
 *   5. everything longer (the explanation, the nuance, the grammar pattern,
 *      the common mistakes, the second example) lives in ONE disclosure —
 *      the main view stays clean and the card never needs an inner scroll
 *      on a phone.
 *
 * AUDIO: manual play only, and only when the idiom's own standalone asset
 * exists — no misleading control, never the dialogue-line substitute.
 */
import { fa } from '@/messages/fa';
import { CardShareButton } from './card-share-button';
import { JaBlock } from '@/components/patterns/ja-block';
import { MixedFaJaText } from '@/components/curriculum/mixed-fa-ja-text';
import { WordFormText } from '@/components/patterns/word-form-text';
import { SmartJaText } from '@/components/patterns/smart-ja-text';
import { LineAudioButton } from '@/components/curriculum/line-audio-button';
import type { IdiomSrsReviewCard } from '@/modules/idiom-srs/resolve';

function DetailRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-0.5" data-idiom-back-detail={label}>
      <p className="text-caption font-bold text-indigo-deep">{label}</p>
      <div className="text-small leading-relaxed text-ink-soft" dir="rtl">
        {typeof children === 'string' ? <MixedFaJaText text={children} /> : children}
      </div>
    </div>
  );
}

/** THE ANSWER of the served face — the biggest row on the back, highlighted. */
function FaceAnswer({ card }: { card: IdiomSrsReviewCard }) {
  if (card.mode === 'meaning-ja') {
    return (
      <div className="flex w-full flex-col items-center gap-0.5" data-idiom-back-answer="meaning-ja">
        {/* THE WORD LAW — the expression answer renders through the shared
            WordFormText (kana until every kanji is taught; the kanji form
            with the tap-to-toggle ruby after — identical to every word
            surface on the site). */}
        <JaBlock className="text-lead font-medium leading-relaxed text-ink">
          <WordFormText
            term={card.expressionJa}
            readingKana={card.readingKana}
            termFurigana={card.termFurigana}
            surface="idiom-back-answer"
          />
        </JaBlock>
        {card.alternativesJa && card.alternativesJa.length > 0 ? (
          <div className="flex flex-col items-center gap-0.5" dir="rtl">
            <p className="text-caption font-bold text-indigo-deep">{fa.idiomReview.alternativesLabel}</p>
            {card.alternativesJa.map((alt) => (
              <JaBlock key={alt} className="text-small font-bold text-ink-soft">
                <WordFormText term={alt} surface="idiom-back-alt" />
              </JaBlock>
            ))}
          </div>
        ) : null}
      </div>
    );
  }
  /* ja-meaning: the figurative meaning is the answer. */
  return (
    <div className="flex w-full flex-col items-center gap-0.5" data-idiom-back-answer="ja-meaning">
      <p className="max-w-md text-center text-h3 font-black leading-relaxed text-ink" dir="rtl">
        <MixedFaJaText text={card.meaningFa} />
      </p>
    </div>
  );
}

/** THE SHARED BACK — every idiom card, every face. */
export function IdiomBack({ card, faceLabel }: { card: IdiomSrsReviewCard; faceLabel: string }) {
  const example = card.examples[0];
  return (
    <div className="flex w-full flex-col gap-1.5" data-idiom-back-dossier>
      {/* 1 — the identity strip: the served face + the category + register */}
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        <span className="text-caption font-bold text-indigo-deep">{faceLabel}</span>
        <CardShareButton
          content={{
            title: card.expressionJa,
            text: `${card.expressionJa}（${card.readingKana}） — ${card.meaningFa}`,
          }}
        />
        <span className="rounded-full border border-ink-faint/50 bg-paper px-2 py-0.5 text-micro font-bold text-ink">
          {fa.idiomReview.categoryFa[card.category]}
        </span>
        {card.registerFa ? (
          <span className="rounded-full border border-ink-faint/40 px-2 py-0.5 text-micro text-ink-soft">
            <MixedFaJaText text={card.registerFa} />
          </span>
        ) : null}
      </div>

      {/* 2 — THE ANSWER: the served face's answer, highlighted */}
      <FaceAnswer card={card} />

      {/* 3 — the expression + full reading: always visible (for the
          production face this is already the answer row above). */}
      {card.mode !== 'meaning-ja' ? (
        <div className="flex flex-col items-center gap-0.5" data-idiom-back-expression>
          {/* THE WORD LAW — the same shared renderer as the answer row. */}
          <JaBlock className="text-body font-medium text-ink">
            <WordFormText
              term={card.expressionJa}
              readingKana={card.readingKana}
              termFurigana={card.termFurigana}
              surface="idiom-back-expression"
            />
          </JaBlock>
          <p className="text-caption text-ink-faint" dir="ltr" lang="ja">
            {card.readingKana}
          </p>
        </div>
      ) : null}

      {/* 4 — the ESSENTIAL rows (visible, no scroll): the literal meaning,
          the usage context, ONE natural example with its translation. */}
      <div
        className="flex flex-col gap-1.5 rounded-lg border border-ink-faint/20 bg-paper p-2"
        data-idiom-back-reference
      >
        {card.literalMeaningFa ? (
          <DetailRow label={fa.idiomReview.literalSection}>{card.literalMeaningFa}</DetailRow>
        ) : null}
        {card.persianEquivalentFa ? (
          <DetailRow label={fa.idiomReview.equivalentSection}>{card.persianEquivalentFa}</DetailRow>
        ) : null}
        {card.usageContextFa ? <DetailRow label={fa.idiomReview.usageSection}>{card.usageContextFa}</DetailRow> : null}
        {example ? (
          <div className="flex flex-col gap-0.5" data-idiom-back-example>
            <JaBlock className="text-small font-bold text-ink">
              <SmartJaText text={example.ja} />
            </JaBlock>
            <p className="text-caption text-ink-soft" dir="rtl">
              {example.fa}
            </p>
          </div>
        ) : null}
        {card.audio ? (
          <div className="flex justify-center">
            <LineAudioButton
              lineId={`idiom-${card.idiomId}`}
              audioUrl={card.audio.opus}
              audioUrlFallback={card.audio.m4a}
              audioAvailable
              label="پخش تلفظ اصطلاح"
            />
          </div>
        ) : null}
      </div>

      {/* 5 — the longer teaching detail in ONE disclosure: the main view stays
          clean and the card never needs an inner scroll on a phone. */}
      <details className="rounded-lg border border-ink-faint/20 bg-paper p-2" data-idiom-back-details>
        <summary className="cursor-pointer text-caption font-bold text-indigo-deep">
          {fa.idiomReview.explanationSection}، {fa.idiomReview.nuanceSection} و نکات
        </summary>
        <div className="mt-1.5 flex flex-col gap-1.5">
          <DetailRow label={fa.idiomReview.explanationSection}>{card.explanationFa}</DetailRow>
          {card.nuanceFa ? <DetailRow label={fa.idiomReview.nuanceSection}>{card.nuanceFa}</DetailRow> : null}
          {card.grammarPatternFa ? (
            <DetailRow label={fa.idiomReview.grammarSection}>{card.grammarPatternFa}</DetailRow>
          ) : null}
          {card.commonMistakesFa && card.commonMistakesFa.length > 0 ? (
            <DetailRow label={fa.idiomReview.mistakesSection}>
              <ul className="flex flex-col gap-0.5">
                {card.commonMistakesFa.map((m, i) => (
                  <li key={i}>{m}</li>
                ))}
              </ul>
            </DetailRow>
          ) : null}
          {card.examples.length > 1 ? (
            <div className="flex flex-col gap-0.5" data-idiom-back-example-2>
              <JaBlock className="text-small font-bold text-ink">
                <SmartJaText text={card.examples[1]!.ja} />
              </JaBlock>
              <p className="text-caption text-ink-soft" dir="rtl">
                {card.examples[1]!.fa}
              </p>
            </div>
          ) : null}
        </div>
      </details>
    </div>
  );
}
