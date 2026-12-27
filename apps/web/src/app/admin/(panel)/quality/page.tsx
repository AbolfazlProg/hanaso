/**
 * HANASO — /admin/quality (OWNER ADMIN PANEL 2026-12-27).
 * Learning-quality analytics: per-deck recall shares, the most-forgotten
 * items, FSRS adoption — real FSRS revlog evidence only.
 */
import { fa } from '@/messages/fa';
import { deckQuality, difficultItems, fsrsAdoption } from '@/modules/admin/services/quality';
import { AdminPageHeader, AdminSection, AdminTable, Badge, EmptyState, faDate } from '@/modules/admin/ui/primitives';

export const dynamic = 'force-dynamic';

const DECK_LABELS: Record<string, string> = {
  vocab: fa.admin.deckVocab,
  kana: fa.admin.deckKana,
  kanji: fa.admin.deckKanji,
  grammar: fa.admin.deckGrammar,
  idiom: fa.admin.deckIdiom,
};

function faNum(n: number): string {
  return new Intl.NumberFormat('fa-IR').format(n);
}

function faPercent(rate: number | null): string {
  if (rate === null) return '—';
  return `${new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 0 }).format(rate * 100)}٪`;
}

export default async function AdminQualityPage() {
  const [decks, difficult, adoption] = await Promise.all([
    deckQuality(),
    Promise.all([
      difficultItems('vocab'),
      difficultItems('kana'),
      difficultItems('kanji'),
      difficultItems('grammar'),
      difficultItems('idiom'),
    ]),
    fsrsAdoption(),
  ]);

  const decksWithData = decks.filter((d) => d.reviews30d > 0);
  const anyDifficult = difficult.some((list) => list.length > 0);

  return (
    <div className="flex flex-col gap-6">
      <AdminPageHeader
        title={fa.admin.navQuality}
        lead="تحلیل بر پایهٔ واقعی FSRS — سهم یادآوری یعنی مرورهایی که با نتیجهٔ بالاتر از Again ثبت شده‌اند."
      />

      <AdminSection title={fa.admin.deckQuality}>
        {decksWithData.length === 0 ? (
          <EmptyState />
        ) : (
          <AdminTable head={['موتور', fa.admin.reviews7d, fa.admin.reviews30d, 'یادآوری ۷روز', 'یادآوری ۳۰روز']}>
            {decks.map((deck) => (
              <tr key={deck.deck}>
                <td className="px-3 py-2.5 font-bold">{DECK_LABELS[deck.deck] ?? deck.deck}</td>
                <td className="px-3 py-2.5">{faNum(deck.reviews7d)}</td>
                <td className="px-3 py-2.5">{faNum(deck.reviews30d)}</td>
                <td className="px-3 py-2.5">
                  {deck.recallShare7d === null ? (
                    '—'
                  ) : deck.recallShare7d < 0.75 ? (
                    <Badge tone="error">{faPercent(deck.recallShare7d)}</Badge>
                  ) : (
                    faPercent(deck.recallShare7d)
                  )}
                </td>
                <td className="px-3 py-2.5">{faPercent(deck.recallShare30d)}</td>
              </tr>
            ))}
          </AdminTable>
        )}
      </AdminSection>

      <AdminSection title={fa.admin.difficultItems}>
        {!anyDifficult ? (
          <EmptyState note="هنوز هیچ کالتی به ۵ مرورِ رتبه‌دار نرسیده که سختی‌اش قابل قضاوت باشد." />
        ) : (
          <div className="flex flex-col gap-5">
            {(['vocab', 'kana', 'kanji', 'grammar', 'idiom'] as const).map((deck, di) =>
              difficult[di]!.length === 0 ? null : (
                <div key={deck}>
                  <h3 className="mb-2 text-body font-bold text-indigo-deep">{DECK_LABELS[deck]}</h3>
                  <AdminTable head={['شناسهٔ کارت', fa.admin.reviews, fa.admin.againRate, fa.admin.lastReview]}>
                    {difficult[di]!.map((item) => (
                      <tr key={item.itemId}>
                        <td dir="ltr" className="px-3 py-2 font-bold">
                          {item.itemId}
                        </td>
                        <td className="px-3 py-2">{faNum(item.reviews)}</td>
                        <td className="px-3 py-2">
                          <Badge tone={item.againRate >= 0.4 ? 'error' : 'warning'}>{faPercent(item.againRate)}</Badge>
                        </td>
                        <td className="px-3 py-2 text-caption whitespace-nowrap">{faDate(item.lastReviewedAt)}</td>
                      </tr>
                    ))}
                  </AdminTable>
                </div>
              ),
            )}
          </div>
        )}
      </AdminSection>

      <AdminSection title={fa.admin.fsrsAdoption}>
        <p className="text-small text-ink">
          <b className="text-h3 text-indigo-deep">{faNum(adoption.optimizedProfiles)}</b> زبان‌آموز پروفایل FSRS
          شخصی‌سازی‌شدهٔ بهینه‌شده دارد (آستانهٔ موتور: ۴۰۰ مرور در ۱۰ روز). Desired Retention پیش‌فرض:{' '}
          <b>{new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 2 }).format(adoption.desiredRetentionDefault)}</b>
        </p>
      </AdminSection>
    </div>
  );
}
