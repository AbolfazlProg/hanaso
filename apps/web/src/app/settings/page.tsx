import Link from 'next/link';
import { ArrowLeft, CircleCheck, Repeat2, ShieldCheck } from 'lucide-react';
import { SiteNav, resolveReviewDueCount, resolveAccountDoor } from '@/components/site-nav';
import { fa } from '@/messages/fa';
import { LearnerSettingsForm } from './settings-form';
import { TimezoneSetting } from './timezone-setting';
import { NotificationSetting } from './notification-setting';
import { GoalReminderSettings } from './goal-reminder-settings';
import { AppearanceSettings } from './appearance-settings';
import { VocabPrefsBar } from '@/app/review/vocab/vocab-prefs-bar';
import { getVocabSrsStore, getLearnerPrefsStore } from '@/lib/poc/stores';
import { hasPreviewAccess } from '@/lib/preview';
import { resolveLearnerId } from '@/lib/learner/server';
import { LEARNER_TZ_CHOICES } from '@/modules/dashboard/day-law';
import { buildInfo } from '@/lib/build-info';
import { Bug } from 'lucide-react';
import { ReportBugButton } from './report-bug-button';

/**
 * /settings — UX-AUDIT #144: the minimal product shell page (previously a
 * 404). Honest minimal scope:
 *  - PROFILE: the optional learner name (#143) — the grammar exercise's name
 *    chip reads it; stored device-locally (identity is the signed cookie; a
 *    real account system is #109's task — nothing here pretends otherwise).
 *  - DISPLAY defaults for THIS device (subtitle on/off, audio speed) — the
 *    dialogue player and kana audio read them as their initial state.
 *  - the review shortcut + the owner-preview exit when that mode is active.
 * No fake account, no fake numbers, no server-side preference store — the
 * page renders real identity facts (the local learner id) or says nothing.
 */
export const dynamic = 'force-dynamic';

export default async function SettingsPage() {
  const reviewDueCount = await resolveReviewDueCount();
  const accountDoor = await resolveAccountDoor();
  const learnerId = await resolveLearnerId();
  let previewActive = false;
  try {
    previewActive = await hasPreviewAccess();
  } catch {
    previewActive = false;
  }
  /* The vocab review options moved here from /review/vocab (owner mission
     2026-12-11): the session page is about the card; the opt-in/out choices
     stay fully functional in Settings. */
  const vocabStore = getVocabSrsStore();
  const build = buildInfo();
  const [vocabWriting, vocabSpeaking, vocabKanjiDisplay, learnerPrefs] = await Promise.all([
    vocabStore.writingEnabled(learnerId).catch(() => true),
    vocabStore.speakingEnabled(learnerId).catch(() => true),
    vocabStore.kanjiDisplayEnabled(learnerId).catch(() => true),
    /* HOME-DASHBOARD CP-1: the day-law timezone — an outage renders the
     * product default (the select still works after save). */
    getLearnerPrefsStore()
      .get(learnerId)
      .catch(() => null),
  ]);

  return (
    <>
      {/* V8 (report #3): the settings page underlines NOTHING (was
          active="home" — misleading). No destination is active here. */}
      <SiteNav
        accountHref={accountDoor.href}
        accountLabel={accountDoor.label}
        active="settings"
        reviewDueCount={reviewDueCount}
      />
      <main className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col gap-6 px-4 pb-nav-safe pt-10 md:pb-12">
        <header className="flex flex-col gap-2">
          <h1 className="text-h1 font-black text-indigo">{fa.settings.title}</h1>
          <p className="text-lead text-ink-soft">{fa.settings.lead}</p>
        </header>

        {/* ---- profile (#143): the optional name the exercises use ---- */}
        <section className="flex flex-col gap-3 rounded-md border-2 border-indigo bg-card p-5" data-settings-profile>
          <h2 className="text-h3 font-bold text-indigo">{fa.settings.profileTitle}</h2>
          <LearnerSettingsForm />
        </section>

        {/* ---- PHASE-3 CP-3: appearance & accessibility (theme, type scale,
         * reduced motion) — applied instantly + persisted per learner. ---- */}
        <section
          className="flex flex-col gap-4 rounded-md border-2 border-ink-faint bg-card p-5"
          data-settings-appearance
        >
          <div className="flex flex-col gap-1">
            <h2 className="text-h3 font-bold text-ink">{fa.appearance.title}</h2>
            <p className="text-small leading-[var(--leading-fa)] text-ink-soft">{fa.appearance.lead}</p>
          </div>
          <AppearanceSettings
            initial={{
              theme: learnerPrefs?.theme ?? 'system',
              fontScale: learnerPrefs?.fontScale ?? 'md',
              reducedMotion: learnerPrefs?.reducedMotion ?? 'system',
            }}
          />
        </section>

        {/* ---- HOME-DASHBOARD CP-1: the day-law timezone (streak/goal/
         * forecast base) — server-persisted per learner. ---- */}
        <section className="flex flex-col gap-3 rounded-md border-2 border-ink-faint bg-card p-5" data-settings-tz>
          <TimezoneSetting
            initialTimezone={learnerPrefs?.timezone ?? 'Asia/Tehran'}
            tzChoices={[...LEARNER_TZ_CHOICES]}
          />
        </section>

        {/* ---- HOME-DASHBOARD CP-2: the daily goal + the daily reminder +
         * the notifications permission lifecycle. ---- */}
        <section
          className="flex flex-col gap-3 rounded-md border-2 border-ink-faint bg-card p-5"
          data-settings-goal-reminder
        >
          <GoalReminderSettings
            initialGoal={learnerPrefs?.dailyGoal ?? null}
            initialReminderEnabled={learnerPrefs?.reminderEnabled ?? false}
            initialReminderHour={learnerPrefs?.reminderHour ?? 20}
          />
        </section>

        <section
          className="flex flex-col gap-3 rounded-md border-2 border-ink-faint bg-card p-5"
          data-settings-notifications-section
        >
          <h2 className="text-h3 font-bold text-ink">{fa.settings.notifTitle}</h2>
          <NotificationSetting />
        </section>

        {/* ---- the vocab review options (moved from /review/vocab) ---- */}
        <section
          className="flex flex-col gap-3 rounded-md border-2 border-ink-faint bg-card p-5"
          data-settings-vocab-review
        >
          <h2 className="text-h3 font-bold text-ink">{fa.settings.vocabReviewTitle}</h2>
          <p className="text-small leading-[var(--leading-fa)] text-ink-soft">{fa.settings.vocabReviewBody}</p>
          <VocabPrefsBar writing={vocabWriting} speaking={vocabSpeaking} kanjiDisplay={vocabKanjiDisplay} />
        </section>

        {/* ---- the review shortcut (#135: the surface is always reachable) ---- */}
        <section className="flex flex-wrap items-center justify-between gap-3 rounded-md border-2 border-ink-faint bg-card p-5">
          <div className="flex items-start gap-3">
            <Repeat2 aria-hidden className="mt-0.5 size-5 text-ink-soft" />
            <div>
              <h2 className="text-h3 font-bold text-ink">{fa.settings.reviewTitle}</h2>
              <p className="mt-1 text-small leading-[var(--leading-fa)] text-ink-soft">{fa.settings.reviewBody}</p>
            </div>
          </div>
          <Link
            href="/review"
            className="flex h-11 items-center gap-2 rounded-md bg-indigo px-5 text-body font-bold text-paper transition-colors hover:bg-indigo-deep"
          >
            {fa.settings.reviewCta}
            <ArrowLeft aria-hidden className="size-4" />
          </Link>
        </section>

        {/* ---- M1 · AUTH-ACCOUNTS: the security door ---- */}
        <section className="flex flex-col gap-2 rounded-md border-2 border-indigo/30 bg-card p-5">
          <h2 className="text-h3 font-bold text-ink">{fa.settings.securityLink}</h2>
          <p className="text-small text-ink-soft">{fa.settings.securityHint}</p>
          <Link
            href="/settings/security"
            hrefLang="fa"
            className="flex h-11 items-center gap-2 rounded-md border-2 border-indigo px-5 text-small font-bold text-indigo transition-colors hover:bg-indigo-wash"
          >
            <ShieldCheck aria-hidden className="size-4" />
            {fa.settings.securityLink}
          </Link>
        </section>

        {/* ---- honest device facts ---- */}
        <section className="flex flex-col gap-2 rounded-md border border-ink-faint bg-card p-5 text-small text-ink-soft">
          <h2 className="text-h3 font-bold text-ink">{fa.settings.learnerIdTitle}</h2>
          {learnerId ? (
            <p className="font-mono text-caption text-ink-soft" dir="ltr">
              {learnerId}
            </p>
          ) : null}
          <p className="leading-[var(--leading-fa)]">{fa.settings.learnerIdHint}</p>
        </section>

        {/* ---- PHASE-3 CP-5: the report-a-problem door ---- */}
        <section
          className="flex flex-wrap items-center justify-between gap-3 rounded-md border-2 border-ink-faint bg-card p-5"
          data-settings-report-bug
        >
          <div className="flex items-start gap-3">
            <Bug aria-hidden className="mt-0.5 size-5 text-ink-soft" />
            <div>
              <h2 className="text-h3 font-bold text-ink">{fa.interact.reportBugTitle}</h2>
              <p className="mt-1 text-small leading-[var(--leading-fa)] text-ink-soft">{fa.interact.reportBugLead}</p>
            </div>
          </div>
          <ReportBugButton />
        </section>

        {/* ---- PHASE-3 CP-1: the running version (the update bar's anchor) ---- */}
        <section
          className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-ink-faint bg-card p-4 text-small text-ink-soft"
          data-app-version
        >
          <h2 className="text-small font-bold text-ink">{fa.pwa.versionTitle}</h2>
          <p className="font-mono text-caption text-ink-soft" dir="ltr">
            {build.version}
            <span className="ms-2 text-ink-faint">({build.commitSha.slice(0, 12) || 'dev'})</span>
          </p>
        </section>

        {previewActive ? (
          <Link
            href="/preview/exit"
            className="flex h-11 w-fit items-center gap-2 rounded-md border border-warning px-4 text-small font-bold text-ink transition-colors hover:bg-surface-warm"
          >
            <CircleCheck aria-hidden className="size-4" />
            {fa.settings.exitPreview}
          </Link>
        ) : null}

        <Link href="/" className="w-fit text-small text-ink-soft underline underline-offset-4">
          {fa.settings.backHome}
        </Link>
      </main>
    </>
  );
}
