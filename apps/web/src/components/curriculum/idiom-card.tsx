'use client';
/**
 * HANASO — IdiomCard (IDIOM-REVIEW 2026-12-19 §۶ — the dedicated idiom
 * teaching card of an idiom station).
 *
 * One idiom is taught here as a WHOLE CHUNK: the Japanese expression with its
 * full reading (furigana on the expression), its figurative meaning, the
 * literal meaning when it genuinely helps, the natural Persian equivalent, the
 * teaching explanation, where/when it is used, its register and nuance, its
 * grammar pattern, natural Japanese examples (reading + Persian) and the common
 * mistakes — exactly the dossier the two review facets share on the back.
 *
 * AUDIO: the idiom's OWN standalone asset plays through the manual-play
 * button; when no committed asset exists the card shows the honest «pending»
 * note — NEVER the dialogue-line audio as a substitute (AUDIO-UNIT law).
 */
import { BookOpenText, MessageCircleWarning, Sparkles } from 'lucide-react';

import { JaBlock } from '@/components/patterns/ja-block';
import { WordFormText } from '@/components/patterns/word-form-text';
import { SmartJaText } from '@/components/patterns/smart-ja-text';
import { MixedFaJaText } from '@/components/curriculum/mixed-fa-ja-text';
import { LineAudioButton } from '@/components/curriculum/line-audio-button';
import { fa } from '@/messages/fa';
import type { IdiomItem } from '@/modules/curriculum/types';

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-0.5">
      <p className="text-caption font-bold text-indigo-deep">{label}</p>
      <div className="text-small leading-relaxed text-ink-soft" dir="rtl">
        {children}
      </div>
    </div>
  );
}

export function IdiomCard({
  idiom,
  noteFa,
  audio,
}: {
  idiom: IdiomItem;
  noteFa?: string;
  /** The idiom's own standalone audio (null = honest absence). */
  audio: { opus: string; m4a: string } | null;
}) {
  const hero = (
    <JaBlock className="mt-2 block text-[length:var(--text-word-hero)] font-bold leading-[1.3] text-ink">
      {/* THE WORD LAW (pre-release audit 2026-12-19): the idiom's expression
          is a WORD display — the ONE shared WordFormText renders it on its
          kana reading until every kanji of the expression is taught, then
          the kanji form with the tap-to-toggle furigana. */}
      <WordFormText
        term={idiom.expressionJa}
        readingKana={idiom.readingKana}
        termFurigana={idiom.termFurigana}
        surface="idiom-card"
      />
    </JaBlock>
  );
  return (
    <section className="rounded-md border border-ink-faint bg-card p-5" data-idiom-card={idiom.id}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-h2 font-black leading-tight text-ink">{idiom.meaningFa}</p>
          {hero}
          <p className="mt-1 text-caption text-ink-soft" dir="ltr" lang="ja">
            {idiom.readingKana}
          </p>
        </div>
        {audio ? (
          <LineAudioButton
            lineId={`idiom-${idiom.id}`}
            audioUrl={audio.opus}
            audioUrlFallback={audio.m4a}
            audioAvailable
            label="پخش تلفظ اصطلاح"
          />
        ) : null}
      </div>

      <div className="mt-2 flex flex-wrap items-center gap-2">
        <span className="rounded-full border border-ink-faint bg-surface-warm px-3 py-1 text-caption font-bold text-ink">
          {fa.idiomReview.categoryFa[idiom.category]}
        </span>
        {idiom.registerFa ? (
          <span className="rounded-full border border-ink-faint px-3 py-1 text-caption text-ink-soft">
            {idiom.registerFa}
          </span>
        ) : null}
      </div>

      {!audio ? (
        <p className="mt-3 flex w-fit items-center gap-1.5 rounded-md border border-dashed border-ink-faint px-3 py-2 text-caption text-ink-soft">
          {fa.curriculum.wordAudioPending}
        </p>
      ) : null}

      <div className="mt-4 flex flex-col gap-3 rounded-md bg-surface-warm p-4">
        <Detail label="معنی اصطلاحی">{idiom.meaningFa}</Detail>
        {idiom.persianEquivalentFa ? <Detail label="معادل فارسی">{idiom.persianEquivalentFa}</Detail> : null}
        {idiom.literalMeaningFa ? <Detail label="معنی تحت‌اللفظی">{idiom.literalMeaningFa}</Detail> : null}
        <Detail label="توضیح">
          <span className="inline">{idiom.explanationFa}</span>
        </Detail>
        {idiom.usageContextFa ? <Detail label="موقعیت کاربرد">{idiom.usageContextFa}</Detail> : null}
        {idiom.nuanceFa ? <Detail label="ظرافت معنایی">{idiom.nuanceFa}</Detail> : null}
        {idiom.grammarPatternFa ? <Detail label="الگوی کاربرد در جمله">{idiom.grammarPatternFa}</Detail> : null}
      </div>

      <div className="mt-4">
        <p className="flex items-center gap-1.5 text-caption font-bold text-indigo-deep">
          <BookOpenText aria-hidden className="size-4" />
          مثال‌های طبیعی
        </p>
        <ul className="mt-2 flex flex-col gap-2">
          {idiom.examples.map((ex, i) => (
            <li key={`${idiom.id}-ex-${i}`} className="rounded-md border border-ink-faint/50 p-3">
              <JaBlock className="text-body font-bold">
                <SmartJaText text={ex.ja} />
              </JaBlock>
              {ex.readingFa && ex.readingFa !== ex.ja ? (
                <p className="text-caption text-ink-faint" dir="ltr" lang="ja">
                  {ex.readingFa}
                </p>
              ) : null}
              <p className="mt-0.5 text-small text-ink-soft" dir="rtl">
                {ex.fa}
              </p>
            </li>
          ))}
        </ul>
      </div>

      {idiom.commonMistakesFa && idiom.commonMistakesFa.length > 0 ? (
        <div className="mt-4 rounded-md border border-warning/40 bg-warning/5 p-3">
          <p className="flex items-center gap-1.5 text-caption font-bold text-warning">
            <MessageCircleWarning aria-hidden className="size-4" />
            اشتباه‌های رایج
          </p>
          <ul className="mt-1 flex flex-col gap-1 text-small text-ink-soft">
            {idiom.commonMistakesFa.map((m, i) => (
              <li key={i} dir="rtl">
                {m}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {noteFa ? (
        <p className="mt-3 flex items-start gap-2 text-small text-ink-soft">
          <Sparkles aria-hidden className="mt-0.5 size-4 shrink-0" />
          <span className="ja-instruct">
            <MixedFaJaText text={noteFa} />
          </span>
        </p>
      ) : null}
    </section>
  );
}
