/**
 * /offline/manage — the offline CONTENT MANAGEMENT page (OFFLINE-ROOT
 * CP3/CP5, 2026-12-24).
 *
 * Home's compact two-door card routes here. The page is a server shell
 * (chapter catalog from the curriculum server) + the ONE client manage view
 * (station packs + the review-deck setup). Preparing content needs a
 * connection, so this page is honestly online-only — when offline the service
 * worker serves the generic offline shell for it (nothing is faked).
 */
import type { Metadata } from 'next';

import { fa } from '@/messages/fa';
import { SiteNav, resolveAccountDoor } from '@/components/site-nav';
import { OfflineManageView, type ManageableChapter } from '@/components/offline/offline-manage-view';
import { listChapterSummaries } from '@/modules/curriculum/server';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: `${fa.offlineReview.homeCardManage} — هاناسو`,
  description: fa.offlineReview.stationPrepareBody,
};

export default async function OfflineManagePage() {
  const accountDoor = await resolveAccountDoor();
  let chapters: ManageableChapter[] = [];
  try {
    chapters = listChapterSummaries().map((c) => ({ slug: c.slug, titleFa: c.titleFa, levelCode: c.levelCode }));
  } catch {
    chapters = []; /* the catalog read failed — the view shows its honest empty state */
  }
  return (
    <>
      <SiteNav active="learn" accountHref={accountDoor.href} accountLabel={accountDoor.label} />
      <main className="mx-auto flex w-full max-w-2xl flex-col gap-6 px-4 pb-nav-safe pt-4">
        <header className="flex flex-col gap-1">
          <h1 className="text-h2 font-black text-indigo">{fa.offlineReview.homeCardManage}</h1>
          <p className="text-small leading-[var(--leading-fa)] text-ink-soft">{fa.offlineReview.lead}</p>
        </header>
        <OfflineManageView chapters={chapters} />
      </main>
    </>
  );
}
