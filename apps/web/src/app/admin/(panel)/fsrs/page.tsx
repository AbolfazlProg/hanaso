/**
 * HANASO — /admin/fsrs (OWNER ADMIN PANEL 2026-12-27).
 * The review engine center: card census (total/due/by state per deck),
 * review volume chart (14d), the honest «no error ledger» markers, and
 * the READ-ONLY card inspector (a client island hitting /api/admin/fsrs/inspect).
 */
import { fa } from '@/messages/fa';
import { cardCensus, reviewVolume } from '@/modules/admin/services/fsrs';
import {
  AdminPageHeader,
  AdminSection,
  AdminTable,
  Badge,
  EmptyState,
  SimpleSeriesChart,
} from '@/modules/admin/ui/primitives';
import { CardInspector } from './card-inspector';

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

export default async function AdminFsrsPage() {
  const [census, volume] = await Promise.all([cardCensus(), reviewVolume(14)]);
  const hasCards = census.some((c) => c.total > 0);
  const hasVolume = volume.some((v) => v.reviews > 0);

  return (
    <div className="flex flex-col gap-6">
      <AdminPageHeader
        title={fa.admin.navFsrs}
        lead="شمارش زندهٔ کارت‌ها بر اساس وضعیت واقعی ts-fsrs؛ خطاهای Scheduler و Sync دفتر ثبت جداگانه‌ای ندارند — صادقانه خالی نشان داده می‌شوند."
      />

      <AdminSection title={fa.admin.cardCensus}>
        {!hasCards ? (
          <EmptyState />
        ) : (
          <AdminTable
            head={[
              'موتور',
              'کل کارت‌ها',
              fa.admin.dueNow,
              fa.admin.stateNew,
              fa.admin.stateLearning,
              fa.admin.stateReview,
              fa.admin.stateRelearning,
              fa.admin.learners,
            ]}
          >
            {census.map((deck) => (
              <tr key={deck.deck}>
                <td className="px-3 py-2.5 font-bold">{DECK_LABELS[deck.deck] ?? deck.deck}</td>
                <td className="px-3 py-2.5">{faNum(deck.total)}</td>
                <td className="px-3 py-2.5">
                  {deck.dueNow > 0 ? <Badge tone="info">{faNum(deck.dueNow)}</Badge> : faNum(deck.dueNow)}
                </td>
                <td className="px-3 py-2.5">{faNum(deck.byState.new ?? 0)}</td>
                <td className="px-3 py-2.5">{faNum(deck.byState.learning ?? 0)}</td>
                <td className="px-3 py-2.5">{faNum(deck.byState.review ?? 0)}</td>
                <td className="px-3 py-2.5">{faNum(deck.byState.relearning ?? 0)}</td>
                <td className="px-3 py-2.5">{faNum(deck.learners)}</td>
              </tr>
            ))}
          </AdminTable>
        )}
      </AdminSection>

      <AdminSection title={fa.admin.volumeChart}>
        {hasVolume ? (
          <SimpleSeriesChart
            points={volume.map((v) => ({ date: v.date, primary: v.reviews }))}
            labels={{ primary: fa.admin.reviews }}
          />
        ) : (
          <EmptyState />
        )}
      </AdminSection>

      {/* error-tracking honesty */}
      <AdminSection title="خطاها">
        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-md border-2 border-dashed border-ink-faint p-4 text-small">
            <p className="font-bold text-ink">خطاهای Scheduler</p>
            <p className="text-caption text-ink-soft">راه‌حل ثبت خطای Scheduler وجود ندارد — داده‌ای موجود نیست.</p>
          </div>
          <div className="rounded-md border-2 border-dashed border-ink-faint p-4 text-small">
            <p className="font-bold text-ink">خطاهای Sync</p>
            <p className="text-caption text-ink-soft">راه‌حل ثبت خطای Sync وجود ندارد — داده‌ای موجود نیست.</p>
          </div>
        </div>
      </AdminSection>

      <AdminSection title={fa.admin.cardInspector}>
        <p className="mb-3 text-small text-ink-soft">{fa.admin.cardInspectorLead}</p>
        <CardInspector />
      </AdminSection>
    </div>
  );
}
