import Link from 'next/link';
import { ArrowLeft, Bell, BookOpenText, Keyboard, MonitorCog, ShieldCheck, UserRound } from 'lucide-react';
import { SiteNav, resolveReviewDueCount, resolveAccountDoor } from '@/components/site-nav';
import { fa } from '@/messages/fa';
import { TimezoneSetting } from './timezone-setting';
import { NotificationSetting } from './notification-setting';
import { InAppNotificationSettings } from './inapp-notification-settings';
import { GoalSettings, ReminderSettings } from './goal-reminder-settings';
import { AppearanceSettings } from './appearance-settings';
import { DisplayDefaultsForm, ProfileNameForm } from './settings-form';
import { HapticsSettings } from './haptics-settings';
import { ShortcutsSettings } from './shortcuts-settings';
import { OfflineModeSettings } from './offline-mode-settings';
import { SettingsShell, type SettingsGroup } from './settings-shell';
import { VocabPrefsBar } from '@/app/review/vocab/vocab-prefs-bar';
import { getVocabSrsStore, getLearnerPrefsStore } from '@/lib/poc/stores';
import { hasPreviewAccess } from '@/lib/preview';
import { resolveLearnerId } from '@/lib/learner/server';
import { LEARNER_TZ_CHOICES } from '@/modules/dashboard/day-law';
import { buildInfo } from '@/lib/build-info';
import { CircleCheck } from 'lucide-react';
import type { ComponentProps } from 'react';

/**
 * /settings — FINAL-UX CP-7: the categorized settings.
 *
 * Five categories (account/security, appearance, learning & review,
 * notifications, interactions) browsed by a desktop side navigation or a
 * mobile chip row — never one endless list. EVERY setting that existed
 * before still exists here, once, in its own category:
 *   حساب و امنیت      → the name, the learner id, the security door
 *   ظاهر و دسترس‌پذیری → theme/type scale/reduced motion + subtitle/audio defaults
 *   یادگیری و مرور     → timezone, daily goal, review options, offline mode
 *   اعلان‌ها و یادآورها → notification permission, web push, reminder
 *   امکانات و تعاملات  → keyboard shortcuts, haptics
 */
export const dynamic = 'force-dynamic';

function Card({ children, ...attrs }: ComponentProps<'section'>) {
  return (
    <section {...attrs} className="flex flex-col gap-4 rounded-md border-2 border-ink-faint bg-card p-5">
      {children}
    </section>
  );
}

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
  const vocabStore = getVocabSrsStore();
  const build = buildInfo();
  const [vocabWriting, vocabSpeaking, vocabKanjiDisplay, learnerPrefs] = await Promise.all([
    vocabStore.writingEnabled(learnerId).catch(() => true),
    vocabStore.speakingEnabled(learnerId).catch(() => true),
    vocabStore.kanjiDisplayEnabled(learnerId).catch(() => true),
    getLearnerPrefsStore()
      .get(learnerId)
      .catch(() => null),
  ]);

  const groups: SettingsGroup[] = [
    {
      id: 'account',
      title: fa.settingsCategories.account,
      icon: <UserRound aria-hidden className="size-4" />,
      content: (
        <>
          <Card data-settings-profile>
            <ProfileNameForm />
          </Card>
          <Card>
            <h3 className="text-small font-bold text-ink">{fa.settings.learnerIdTitle}</h3>
            {learnerId ? (
              <p className="font-mono text-caption text-ink-soft" dir="ltr">
                {learnerId}
              </p>
            ) : null}
            <p className="leading-[var(--leading-fa)] text-small text-ink-soft">{fa.settings.learnerIdHint}</p>
          </Card>
          <Card>
            <h3 className="text-small font-bold text-ink">{fa.settings.securityLink}</h3>
            <p className="text-small text-ink-soft">{fa.settings.securityHint}</p>
            <Link
              href="/settings/security"
              hrefLang="fa"
              className="flex h-11 w-fit items-center gap-2 rounded-md border-2 border-indigo px-5 text-small font-bold text-indigo transition-colors hover:bg-indigo-wash"
            >
              <ShieldCheck aria-hidden className="size-4" />
              {fa.settings.securityLink}
            </Link>
          </Card>
        </>
      ),
    },
    {
      id: 'appearance',
      title: fa.settingsCategories.appearance,
      icon: <MonitorCog aria-hidden className="size-4" />,
      content: (
        <>
          <Card data-settings-appearance>
            <p className="text-small leading-[var(--leading-fa)] text-ink-soft">{fa.appearance.lead}</p>
            <AppearanceSettings
              initial={{
                theme: learnerPrefs?.theme ?? 'system',
                fontScale: learnerPrefs?.fontScale ?? 'md',
                reducedMotion: learnerPrefs?.reducedMotion ?? 'system',
              }}
            />
          </Card>
          <Card data-settings-display>
            <DisplayDefaultsForm />
          </Card>
        </>
      ),
    },
    {
      id: 'learning',
      title: fa.settingsCategories.learning,
      icon: <BookOpenText aria-hidden className="size-4" />,
      content: (
        <>
          <Card data-settings-tz>
            <TimezoneSetting
              initialTimezone={learnerPrefs?.timezone ?? 'Asia/Tehran'}
              tzChoices={[...LEARNER_TZ_CHOICES]}
            />
          </Card>
          <Card data-settings-goal>
            <GoalSettings initialGoal={learnerPrefs?.dailyGoal ?? null} />
          </Card>
          <Card data-settings-vocab-review>
            <h3 className="text-small font-bold text-ink">{fa.settings.vocabReviewTitle}</h3>
            <p className="text-small leading-[var(--leading-fa)] text-ink-soft">{fa.settings.vocabReviewBody}</p>
            <VocabPrefsBar writing={vocabWriting} speaking={vocabSpeaking} kanjiDisplay={vocabKanjiDisplay} />
          </Card>
          <Card data-settings-offline>
            <OfflineModeSettings />
          </Card>
        </>
      ),
    },
    {
      id: 'notifications',
      title: fa.settingsCategories.notifications,
      icon: <Bell aria-hidden className="size-4" />,
      content: (
        <>
          <Card data-settings-notifications-section>
            <h3 className="text-small font-bold text-ink">{fa.settings.notifTitle}</h3>
            <NotificationSetting />
          </Card>
          {/* POST-RELEASE CP13 — the in-app track's own home: eight event
              families, each independently toggleable (separate from the
              Web-Push permission above). */}
          <Card data-settings-inapp-notifications>
            <h3 className="text-small font-bold text-ink">{fa.inAppNotifications.settingsTitle}</h3>
            <InAppNotificationSettings />
          </Card>
          <Card data-settings-reminder>
            <ReminderSettings
              initialReminderEnabled={learnerPrefs?.reminderEnabled ?? false}
              initialReminderHour={learnerPrefs?.reminderHour ?? 20}
            />
          </Card>
        </>
      ),
    },
    {
      id: 'interactions',
      title: fa.settingsCategories.interactions,
      icon: <Keyboard aria-hidden className="size-4" />,
      content: (
        <>
          <Card data-settings-shortcuts>
            <ShortcutsSettings />
          </Card>
          <Card data-settings-haptics>
            <HapticsSettings />
          </Card>
        </>
      ),
    },
  ];

  return (
    <>
      {/* V8 (report #3): the settings page underlines NOTHING (no destination
          is active here). */}
      <SiteNav
        accountHref={accountDoor.href}
        accountLabel={accountDoor.label}
        active="settings"
        reviewDueCount={reviewDueCount}
      />
      <main className="mx-auto flex min-h-dvh w-full max-w-4xl flex-col gap-6 px-4 pb-nav-safe pt-10 md:pb-12">
        <header className="flex flex-col gap-2">
          <h1 className="text-h1 font-black text-indigo">{fa.settings.title}</h1>
          <p className="text-lead text-ink-soft">{fa.settings.lead}</p>
        </header>

        {/* ---- FINAL-UX CP-7: the categorized shell ---- */}
        <SettingsShell groups={groups} />

        {/* ---- the running version + the review door (global, below the categories) ---- */}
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

        <Link
          href="/review"
          className="flex h-11 w-fit items-center gap-2 rounded-md bg-indigo px-5 text-body font-bold text-paper transition-colors hover:bg-indigo-deep"
        >
          {fa.settings.reviewCta}
          <ArrowLeft aria-hidden className="size-4" />
        </Link>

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
