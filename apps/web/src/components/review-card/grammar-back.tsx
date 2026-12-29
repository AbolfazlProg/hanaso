'use client';
/**
 * GrammarBack — THE SHARED grammar-card back (GRAMMAR-REVIEW mission 2026-12-16:
 * «یک گرامر، یک کارت، سه وجه»).
 *
 * ONE fixed teaching reference for ALL THREE faces (§۲: the back is the same
 * dossier whatever the question — only the current question's ANSWER block is
 * highlighted). No per-face teaching design, no lengthy explanation — the
 * sections, in order:
 *   1. THE ANSWER — the current face's answer: the pattern (recall), the
 *      Japanese sentence with its valid alternatives (translation), or the
 *      filled sentence with the deleted element highlighted (fill-blank).
 *   2. THE PATTERN — the formula, always visible (the reference core).
 *   3. THE CONCEPT — the one-line definition.
 *   4. THE USAGE — where/when the pattern naturally appears.
 *   5. THE STRUCTURE — each part of the pattern with its role.
 *   6. THE KEY ELEMENTS — the particles/endings/forms the learner retrieves.
 *   7. THE EXAMPLES — natural sentences (Japanese + reading + Persian).
 *
 * HONEST-ABSENT LAW: every optional section renders ONLY when its data
 * exists. Future chapters author the dossier and every card displays it
 * without touching this file (the VocabBack precedent verbatim).
 */
import { fa } from '@/messages/fa';
import { CardShareButton } from './card-share-button';
import { JaBlock } from '@/components/patterns/ja-block';
import { MixedFaJaText } from '@/components/curriculum/mixed-fa-ja-text';
import { SmartJaText } from '@/components/patterns/smart-ja-text';
import type { GrammarSrsReviewCard } from '@/modules/grammar-srs/resolve';

/** One optional reference row — rendered only when its value exists. */
function DetailRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-0.5" data-grammar-back-detail={label}>
      <p className="text-caption font-bold text-indigo-deep">{label}</p>
      <div className="text-small leading-relaxed text-ink-soft" dir="rtl">
        {typeof children === 'string' ? <MixedFaJaText text={children} /> : children}
      </div>
    </div>
  );
}

/** One Japanese sentence/pattern run — the SHARED sentence law (pre-release
 * audit 2026-12-19): every Japanese string on the grammar card renders
 * through SmartJaText (law-aware ruby + tap-to-inspect), never raw text. */
function Ja({ text, className }: { text: string; className?: string }) {
  return <SmartJaText text={text} className={className} />;
}

/** THE ANSWER of the served face — the biggest row on the back, highlighted. */
function FaceAnswer({ card }: { card: GrammarSrsReviewCard }) {
  if (card.mode === 'translation' && card.translation) {
    return (
      <div className="flex w-full flex-col items-center gap-1" data-grammar-back-answer="translation">
        <JaBlock className="text-lead font-medium leading-relaxed text-ink">
          <Ja text={card.translation.ja} />
        </JaBlock>
        {card.translation.altJa.length > 0 ? (
          <div className="flex flex-col items-center gap-0.5" dir="rtl">
            <p className="text-caption font-bold text-indigo-deep">{fa.grammarReview.alternativeAnswers}</p>
            {card.translation.altJa.map((alt) => (
              <JaBlock key={alt} className="text-small font-bold text-ink-soft">
                <Ja text={alt} />
              </JaBlock>
            ))}
          </div>
        ) : null}
      </div>
    );
  }
  if (card.mode === 'fill-blank' && card.fillBlank) {
    const { template, answer } = card.fillBlank;
    const [before, after] = template.split('＿＿＿');
    return (
      <div className="flex w-full flex-col items-center gap-1" data-grammar-back-answer="fill-blank">
        <p className="text-caption font-bold text-indigo-deep">{fa.grammarReview.filledSentence}</p>
        <JaBlock className="text-lead font-medium leading-relaxed text-ink">
          {before ? <Ja text={before} /> : null}
          <span className="rounded bg-indigo-wash px-0.5 text-indigo-deep" data-grammar-fill-answer>
            {answer}
          </span>
          {after ? <Ja text={after} /> : null}
        </JaBlock>
        <p className="text-caption text-ink-faint" dir="rtl">
          {fa.grammarReview.deletedElement}: <span className="font-bold text-ink-soft">{answer}</span>
          {card.fillBlank.noteFa ? ` — ${card.fillBlank.noteFa}` : ''}
        </p>
      </div>
    );
  }
  /* recall (and the honest fallback): the PATTERN is the answer. */
  return (
    <div className="flex w-full flex-col items-center gap-1" data-grammar-back-answer="pattern">
      <JaBlock className="text-hero-ja font-medium leading-tight text-ink" data-grammar-pattern>
        <Ja text={card.pattern} />
      </JaBlock>
    </div>
  );
}

/** THE SHARED BACK — every grammar card, every face. */
export function GrammarBack({ card, faceLabel }: { card: GrammarSrsReviewCard; faceLabel: string }) {
  const parts = card.structureParts ?? [];
  const keys = card.keyElements ?? [];
  const examples = card.examples ?? [];
  return (
    <div className="flex w-full flex-col gap-2" data-grammar-back-dossier>
      {/* identity strip — survives the flip */}
      <div className="flex items-center gap-2">
        <span className="text-caption font-bold text-indigo-deep">{faceLabel}</span>
        <CardShareButton
          className="ms-auto"
          content={{ title: card.pattern, text: `${card.pattern} — ${card.titleFa}` }}
        />
      </div>

      {/* 1 — THE ANSWER: the served face's answer, highlighted */}
      <FaceAnswer card={card} />

      {/* 2 — THE PATTERN: always visible (the answer of the recall face, the
          reference of the other two — for recall it repeats §1's big row, so
          the pattern is skipped there) */}
      {card.mode !== 'recall' && card.pattern ? (
        <div className="flex flex-col items-center gap-0.5" data-grammar-back-pattern>
          <p className="text-caption font-bold text-indigo-deep">{fa.grammarReview.patternSection}</p>
          <JaBlock className="text-body font-medium text-ink">
            <Ja text={card.pattern} />
          </JaBlock>
        </div>
      ) : null}

      {/* 3-7 — the fixed teaching reference (honest-absent per section) */}
      {card.conceptFa || card.usageFa || parts.length > 0 || keys.length > 0 || examples.length > 0 ? (
        <div
          className="flex flex-col gap-1.5 rounded-lg border border-ink-faint/20 bg-paper p-2"
          data-grammar-back-reference
        >
          {card.conceptFa ? <DetailRow label={fa.grammarReview.conceptSection}>{card.conceptFa}</DetailRow> : null}
          {card.usageFa ? <DetailRow label={fa.grammarReview.usageSection}>{card.usageFa}</DetailRow> : null}
          {parts.length > 0 ? (
            <DetailRow label={fa.grammarReview.structureSection}>
              <ul className="flex flex-col gap-0.5">
                {parts.map((p) => (
                  <li key={p.marker} dir="rtl">
                    <span className="font-bold text-ink" dir="ltr">
                      <MixedFaJaText text={p.marker} />
                    </span>
                    {' — '}
                    <MixedFaJaText text={p.roleFa} />
                  </li>
                ))}
              </ul>
            </DetailRow>
          ) : null}
          {keys.length > 0 ? (
            <DetailRow label={fa.grammarReview.keyElementsSection}>
              <span className="flex flex-wrap gap-1.5" dir="ltr">
                {keys.map((k) => (
                  <span
                    key={k}
                    className="rounded-full border border-ink-faint/40 bg-paper px-2 py-0.5 text-small font-bold text-ink"
                    lang="ja"
                  >
                    {k}
                  </span>
                ))}
              </span>
            </DetailRow>
          ) : null}
          {examples.length > 0 ? (
            <DetailRow label={fa.grammarReview.examplesSection}>
              <ul className="flex flex-col gap-1">
                {examples.map((ex, i) => (
                  <li key={`${ex.ja}-${i}`} className="flex flex-col gap-0.5">
                    <Ja text={ex.ja} className="font-bold text-ink" />
                    {ex.reading && ex.reading !== ex.ja ? (
                      <span className="text-caption text-ink-faint" dir="ltr" lang="ja">
                        <MixedFaJaText text={ex.reading} />
                      </span>
                    ) : null}
                    <span className="text-caption text-ink-soft">
                      <MixedFaJaText text={ex.fa} />
                    </span>
                  </li>
                ))}
              </ul>
            </DetailRow>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
