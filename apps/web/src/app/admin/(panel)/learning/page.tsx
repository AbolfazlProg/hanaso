/**
 * HANASO — /admin/learning (OWNER ADMIN PANEL 2026-12-27).
 * Chapters inventory + station difficulty/drop-off + content gaps + the
 * chapter funnel — all live counts from the content schema + walk evidence.
 */
import { fa } from '@/messages/fa';
import {
  chapterFunnel,
  contentInventory,
  learningChapters,
  stationDifficulty,
} from '@/modules/admin/services/learning';
import { AdminPageHeader, AdminSection, AdminTable, Badge, EmptyState, faDate } from '@/modules/admin/ui/primitives';

export const dynamic = 'force-dynamic';

function faNum(n: number): string {
  return new Intl.NumberFormat('fa-IR').format(n);
}

function faPercent(rate: number | null): string {
  if (rate === null) return '—';
  return `${new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 0 }).format(rate * 100)}٪`;
}

export default async function AdminLearningPage() {
  const [chapters, difficulty, content, funnel] = await Promise.all([
    learningChapters(),
    stationDifficulty(20),
    contentInventory(),
    chapterFunnel(),
  ]);

  return (
    <div className="flex flex-col gap-6">
      <AdminPageHeader title={fa.admin.navLearning} lead="وضعیت واقعی فصل‌ها، ایستگاه‌ها و محتوای منتشرشده." />

      <AdminSection title={fa.admin.chaptersTitle}>
        {chapters.length === 0 ? (
          <EmptyState />
        ) : (
          <AdminTable head={['فصل', 'سطح', fa.admin.stations, fa.admin.learners, fa.admin.understood, 'بارِ محتوایی']}>
            {chapters.map((chapter) => (
              <tr key={chapter.slug}>
                <td className="px-3 py-2.5 font-bold">{chapter.titleFa}</td>
                <td className="px-3 py-2.5">{chapter.levelCode}</td>
                <td className="px-3 py-2.5">{faNum(chapter.stationCount)}</td>
                <td className="px-3 py-2.5">{faNum(chapter.learnersStarted)}</td>
                <td className="px-3 py-2.5">{faNum(chapter.learnersUnderstood)}</td>
                <td className="px-3 py-2.5 text-caption">
                  {chapter.estLoad} · {faNum(chapter.estMinutes)} دقیقه
                </td>
              </tr>
            ))}
          </AdminTable>
        )}
      </AdminSection>

      <AdminSection title={fa.admin.stationDifficulty}>
        {difficulty.length === 0 ? (
          <EmptyState />
        ) : (
          <AdminTable
            head={['ایستگاه', 'فصل', fa.admin.learners, 'تکمیل', 'تلاش مجدد', fa.admin.retryRate, fa.admin.avgScore]}
          >
            {difficulty.map((row) => (
              <tr key={row.stationSlug}>
                <td className="px-3 py-2.5 font-bold">{row.titleFa ?? row.stationSlug}</td>
                <td dir="ltr" className="px-3 py-2.5 text-caption">
                  {row.chapterSlug}
                </td>
                <td className="px-3 py-2.5">{faNum(row.learners)}</td>
                <td className="px-3 py-2.5">{faNum(row.completed)}</td>
                <td className="px-3 py-2.5">{faNum(row.needsRetry)}</td>
                <td className="px-3 py-2.5">
                  {row.retryRate !== null && row.retryRate >= 0.3 ? (
                    <Badge tone="error">{faPercent(row.retryRate)}</Badge>
                  ) : (
                    faPercent(row.retryRate)
                  )}
                </td>
                <td className="px-3 py-2.5">{row.avgBestScore === null ? '—' : faPercent(row.avgBestScore)}</td>
              </tr>
            ))}
          </AdminTable>
        )}
      </AdminSection>

      <AdminSection title={fa.admin.contentGaps}>
        <div className="grid grid-cols-2 gap-3 text-small md:grid-cols-4">
          <p className="rounded border-2 border-ink-faint p-3">
            <span className="text-ink-soft">کل درس‌ها/ایستگاه‌ها: </span>
            <b>{faNum(content.totalLessons)}</b>
          </p>
          <p className="rounded border-2 border-ink-faint p-3">
            <span className="text-ink-soft">واژگان: </span>
            <b>{faNum(content.totalVocabItems)}</b>
          </p>
          <p className="rounded border-2 border-ink-faint p-3">
            <span className="text-ink-soft">نکات گرامری: </span>
            <b>{faNum(content.totalGrammarPoints)}</b>
          </p>
          <p className="rounded border-2 border-ink-faint p-3">
            <span className="text-ink-soft">فایل‌های صوتی: </span>
            <b>{faNum(content.totalAudioAssets)}</b>
          </p>
        </div>
        <div className="mt-3 flex flex-col gap-2 text-small">
          <p className={content.lessonsWithoutItems.length === 0 ? 'text-success' : 'text-error'}>
            {fa.admin.lessonsNoItems}: <b>{faNum(content.lessonsWithoutItems.length)}</b>
            {content.lessonsWithoutItems.length > 0 && (
              <span dir="ltr" className="block text-caption text-ink-soft">
                {content.lessonsWithoutItems
                  .map((l) => l.titleFa ?? l.id)
                  .slice(0, 8)
                  .join(' · ')}
              </span>
            )}
          </p>
          <p className={content.dialogueLinesWithoutAudio === 0 ? 'text-success' : 'text-warning'}>
            خطوط گفت‌وگو بدون فایل صوتی: <b>{faNum(content.dialogueLinesWithoutAudio)}</b>
          </p>
        </div>
      </AdminSection>

      <AdminSection title={fa.admin.chapterFunnel}>
        {Object.keys(funnel).length === 0 ? (
          <EmptyState />
        ) : (
          <ul className="flex flex-wrap gap-2">
            {Object.entries(funnel).map(([status, count]) => (
              <li key={status} className="rounded-md border-2 border-ink-faint px-3 py-2 text-small">
                <span className="text-ink-soft">{status}: </span>
                <b>{faNum(count)}</b>
              </li>
            ))}
          </ul>
        )}
      </AdminSection>
    </div>
  );
}

void faDate;
