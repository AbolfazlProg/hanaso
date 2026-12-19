'use client';
/**
 * HANASO — IdiomBack — THE SHARED idiom-card back (IDIOM-REVIEW mission
 * 2026-12-19: «یک اصطلاح، یک کارت، دو وجه»).
 *
 * ONE fixed teaching reference for BOTH faces (§۶: the back is the same dossier
 * whatever the question — only the current question's ANSWER is highlighted):
 *   1. THE ANSWER — the figurative meaning (ja-meaning) or the expression with
 *      its reading + valid alternatives (meaning-ja).
 *   2. THE EXPRESSION + READING — always visible (the reference core).
 *   3. THE TEACHING DOSSIER — literal meaning, Persian equivalent, explanation,
 *      usage, register, nuance, grammar pattern, examples, common mistakes.
 *
 * HONEST-ABSENT LAW: every optional section renders ONLY when its data exists.
 * AUDIO: manual play only, and only when the idiom's own standalone asset exists
 * (never a dialogue-line substitute, never autoplay).
 */
import { fa } from '@/messages/fa';
import { JaBlock } from '@/components/patterns/ja-block';
import { FuriganaText } from '@/components/patterns/furigana-text';
import { SmartJaText } from '@/components/patterns/smart-ja-text';
import { LineAudioButton } from '@/components/curriculum/line-audio-button';
import type { IdiomSrsReviewCard } from '@/modules/idiom-srs/resolve';

function DetailRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-0.5" data-idiom-back-detail={label}>
      <p className="text-caption font-bold text-indigo-deep">{label}</p>
      <div className="text-small leading-relaxed text-ink-soft" dir="rtl">
        {children}
      </div>
    </div>
  );
}

/** THE ANSWER of the served face — the biggest row on the back, highlighted. */
function FaceAnswer({ card }: { card: IdiomSrsReviewCard }) {
  if (card.mode === 'meaning-ja') {
    const ruby = card.termFurigana ?? `${card.expressionJa}[${card.readingKana}]`;
    return (
      <div className="flex w-full flex-col items-center gap-1" data-idiom-back-answer="meaning-ja">
        <JaBlock className="text-lead font-black leading-relaxed text-ink">
          <FuriganaText>{ruby}</FuriganaText>
        </JaBlock>
        <p className="text-caption text-ink-faint" dir="ltr" lang="ja">
          {card.readingKana}
        </p>
        {card.alternativesJa && card.alternativesJa.length > 0 ? (
          <div className="flex flex-col items-center gap-0.5" dir="rtl">
            <p className="text-caption font-bold text-indigo-deep">{fa.idiomReview.alternativesLabel}</p>
            {card.alternativesJa.map((alt) => (
              <JaBlock key={alt} className="text-small font-bold text-ink-soft">
                {alt}
              </JaBlock>
            ))}
          </div>
        ) : null}
      </div>
    );
  }
  /* ja-meaning: the figurative meaning is the answer. */
  return (
    <div className="flex w-full flex-col items-center gap-1" data-idiom-back-answer="ja-meaning">
      <p className="max-w-md text-center text-h3 font-black leading-relaxed text-ink" dir="rtl">
        {card.meaningFa}
      </p>
      {card.persianEquivalentFa ? (
        <p className="text-small text-ink-soft" dir="rtl">
          {fa.idiomReview.equivalentSection}: {card.persianEquivalentFa}
        </p>
      ) : null}
    </div>
  );
}

/** THE SHARED BACK — every idiom card, every face. */
export function IdiomBack({ card, faceLabel }: { card: IdiomSrsReviewCard; faceLabel: string }) {
  const ruby = card.termFurigana ?? `${card.expressionJa}[${card.readingKana}]`;
  return (
    <div className="flex w-full flex-col gap-2" data-idiom-back-dossier>
      {/* identity strip — survives the flip */}
      <div className="flex items-center gap-2">
        <span className="text-caption font-bold text-indigo-deep">{faceLabel}</span>
      </div>

      {/* 1 — THE ANSWER: the served face's answer, highlighted */}
      <FaceAnswer card={card} />

      {/* 2 — THE EXPRESSION + READING: always visible (the reference core).
          For the production face this is already the answer row above. */}
      {card.mode !== 'meaning-ja' ? (
        <div className="flex flex-col items-center gap-0.5" data-idiom-back-expression>
          <JaBlock className="text-body font-black text-ink">
            <FuriganaText>{ruby}</FuriganaText>
          </JaBlock>
          <p className="text-caption text-ink-faint" dir="ltr" lang="ja">
            {card.readingKana}
          </p>
        </div>
      ) : null}

      {/* 3 — the fixed teaching reference (honest-absent per section). The
          long teaching detail lives in DISCLOSURES, so the card back never
          needs an inner scroll on a phone: the answer, the expression and
          the reading are visible at a glance; one tap opens the explanation /
          usage / examples / mistakes. */}
      <div className="flex flex-col gap-1.5" data-idiom-back-reference>
        <details className="rounded-lg border border-ink-faint/20 bg-paper p-2">
          <summary className="cursor-pointer text-caption font-bold text-indigo-deep">
            {fa.idiomReview.explanationSection}، {fa.idiomReview.usageSection} و نکات
          </summary>
          <div className="mt-1.5 flex flex-col gap-1.5">
            {card.literalMeaningFa ? (
              <DetailRow label={fa.idiomReview.literalSection}>{card.literalMeaningFa}</DetailRow>
            ) : null}
            <DetailRow label={fa.idiomReview.explanationSection}>{card.explanationFa}</DetailRow>
            {card.usageContextFa ? (
              <DetailRow label={fa.idiomReview.usageSection}>{card.usageContextFa}</DetailRow>
            ) : null}
            <div className="flex flex-wrap gap-x-4 gap-y-1">
              {card.registerFa ? (
                <span className="text-caption text-ink-soft" dir="rtl">
                  <b>{fa.idiomReview.registerSection}: </b>
                  {card.registerFa}
                </span>
              ) : null}
              {card.nuanceFa ? (
                <span className="text-caption text-ink-soft" dir="rtl">
                  <b>{fa.idiomReview.nuanceSection}: </b>
                  {card.nuanceFa}
                </span>
              ) : null}
            </div>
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
        </details>
        {card.examples.length > 0 ? (
          <details className="rounded-lg border border-ink-faint/20 bg-paper p-2">
            <summary className="cursor-pointer text-caption font-bold text-indigo-deep">
              {fa.idiomReview.examplesSection} ({card.examples.length})
            </summary>
            <ul className="mt-1.5 flex flex-col gap-1.5">
              {card.examples.slice(0, 2).map((ex, i) => (
                <li key={`${ex.ja}-${i}`} className="flex flex-col gap-0.5">
                  <JaBlock className="font-bold text-ink">
                    <SmartJaText text={ex.ja} />
                  </JaBlock>
                  {ex.readingFa && ex.readingFa !== ex.ja ? (
                    <span className="text-caption text-ink-faint" dir="ltr" lang="ja">
                      {ex.readingFa}
                    </span>
                  ) : null}
                  <span className="text-caption text-ink-soft">{ex.fa}</span>
                </li>
              ))}
            </ul>
          </details>
        ) : null}
      </div>
    </div>
  );
}
