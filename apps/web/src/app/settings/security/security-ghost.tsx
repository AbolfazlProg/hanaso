/**
 * HANASO — the SECURITY ghost (POST-RELEASE CP12).
 *
 * THE LAW (skeleton fidelity, owner order): the loading state must be a
 * GHOST OF THE REAL PAGE — the same section order, the same card shells,
 * radii, borders and gaps — never a floating text line.
 *
 * This ONE component serves BOTH loading phases of /settings/security so
 * they can never drift apart:
 *   1. the ROUTE phase (loading.tsx renders it inside the page frame —
 *      while the server page streams), and
 *   2. the CLIENT phase (SecurityView renders <SecuritySectionsGhost/>
 *      while /api/auth/methods is in flight — the old plain
 *      «در حال بارگذاری…» text line had NOTHING in common with the loaded
 *      page and made the layout jump).
 *
 * The geometry mirrors security-view.tsx section-for-section: password →
 * username → the method rows → the mnemonic/email/google panels → devices.
 * Real section titles come from the same fa.auth strings the loaded page
 * uses (shared source — drift is impossible).
 */
import { AtSign, BadgeCheck, KeyRound, Laptop, Mail, ShieldCheck } from 'lucide-react';
import { fa } from '@/messages/fa';

/** A shimmer line (client-safe: plain span + the ink-shimmer CSS animation). */
function ShimmerLine({ className = '' }: { className?: string }) {
  return <span aria-hidden className={`ink-shimmer block rounded bg-surface-warm ${className}`} />;
}

/** A shimmer box (icons, chips, buttons, inputs). */
function ShimmerBox({ className = '' }: { className?: string }) {
  return <span aria-hidden className={`ink-shimmer block rounded bg-surface-warm ${className}`} />;
}

/** One ghost field — label line + the h-11 input box the real form renders. */
function GhostField() {
  return (
    <span className="flex flex-col gap-1.5">
      <ShimmerLine className="h-3 w-20" />
      <ShimmerBox className="h-11 w-full rounded-md" />
    </span>
  );
}

/** One ghost method row — the real `rounded-md border-2 px-3 py-2.5` row. */
function GhostMethodRow() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border-2 border-ink-faint/60 bg-card px-3 py-2.5">
      <span className="flex items-center gap-2">
        <ShimmerBox className="size-5 rounded" />
        <ShimmerLine className="h-4 w-24" />
      </span>
      <ShimmerLine className="h-4 w-14 rounded-full" />
    </div>
  );
}

/** One ghost session row — the real devices row (surface-warm card). */
function GhostSessionRow() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border-2 border-indigo/25 bg-surface-warm px-3 py-2.5">
      <span className="flex items-center gap-2">
        <ShimmerBox className="size-5 rounded" />
        <span className="flex flex-col gap-1">
          <ShimmerLine className="h-3.5 w-32" />
          <ShimmerLine className="h-3 w-20" />
        </span>
      </span>
      <ShimmerBox className="h-8 w-20 rounded-md" />
    </div>
  );
}

/** The section-ghosts of the loaded SecurityView (identical order). */
export function SecuritySectionsGhost() {
  return (
    <div className="flex flex-col gap-8" aria-busy="true" aria-label={fa.common.loading}>
      {/* ---- password: change/set ---- */}
      <section className="flex flex-col gap-3">
        <h2 className="flex items-center gap-2 text-lead font-black text-ink">
          <KeyRound aria-hidden className="size-5 text-indigo" />
          {fa.auth.passwordSectionTitle}
        </h2>
        <div className="flex flex-col gap-3 rounded-md border-2 border-indigo/25 bg-card p-4">
          <ShimmerLine className="h-3 w-2/3" />
          <GhostField />
          <GhostField />
          <ShimmerBox className="h-11 w-28 rounded-md" />
        </div>
      </section>

      {/* ---- username ---- */}
      <section className="flex flex-col gap-3">
        <h2 className="flex items-center gap-2 text-lead font-black text-ink">
          <AtSign aria-hidden className="size-5 text-indigo" />
          {fa.auth.usernameSectionTitle}
        </h2>
        <div className="flex flex-col gap-3 rounded-md border-2 border-indigo/25 bg-card p-4">
          <ShimmerLine className="h-3 w-1/2" />
          <GhostField />
          <ShimmerBox className="h-11 w-28 rounded-md" />
        </div>
      </section>

      {/* ---- the method rows ---- */}
      <section className="flex flex-col gap-3">
        <h2 className="text-lead font-black text-ink">{fa.auth.methodsTitle}</h2>
        <div className="flex flex-col gap-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <GhostMethodRow key={`m-${i}`} />
          ))}
        </div>
      </section>

      {/* ---- the mnemonic/email/google link panels ---- */}
      <section className="flex flex-col gap-3 rounded-md border-2 border-indigo/40 bg-indigo-wash px-4 py-4">
        <span className="flex items-center gap-2">
          <ShieldCheck aria-hidden className="size-5 text-indigo" />
          <ShimmerLine className="h-4 w-32" />
        </span>
        <ShimmerLine className="h-3 w-full" />
        <ShimmerLine className="h-3 w-3/4" />
        <ShimmerBox className="h-10 w-36 rounded-md" />
      </section>
      <section className="flex flex-col gap-3 rounded-md border-2 border-indigo/25 px-4 py-4">
        <span className="flex items-center gap-2">
          <Mail aria-hidden className="size-5 text-indigo" />
          <ShimmerLine className="h-4 w-28" />
        </span>
        <ShimmerLine className="h-3 w-full" />
        <GhostField />
        <ShimmerBox className="h-10 w-32 rounded-md" />
      </section>
      <section className="flex flex-col gap-3 rounded-md border-2 border-indigo/25 px-4 py-4">
        <span className="flex items-center gap-2">
          <BadgeCheck aria-hidden className="size-5 text-indigo" />
          <ShimmerLine className="h-4 w-24" />
        </span>
        <ShimmerLine className="h-3 w-5/6" />
        <ShimmerBox className="h-10 w-36 rounded-md" />
      </section>

      {/* ---- devices ---- */}
      <section className="flex flex-col gap-3">
        <h2 className="flex items-center gap-2 text-lead font-black text-ink">
          <Laptop aria-hidden className="size-5 text-indigo" />
          {fa.auth.devicesTitle}
        </h2>
        <div className="flex flex-col gap-2">
          {Array.from({ length: 2 }).map((_, i) => (
            <GhostSessionRow key={`s-${i}`} />
          ))}
        </div>
        <ShimmerBox className="h-11 w-44 rounded-md" />
      </section>
    </div>
  );
}
