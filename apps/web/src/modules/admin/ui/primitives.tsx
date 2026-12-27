/**
 * HANASO — OWNER ADMIN PANEL shared UI primitives (2026-12-27).
 * Cards, stat tiles, section headings, honest empty states, badges and a
 * lightweight SVG chart — Aizen tokens only, dual-channel status colors,
 * RTL by default. No chart library: readable hand-rolled SVG (the KB's
 * chart ramp chart-1..5).
 */
import type { ReactNode } from 'react';

/* ------------------------------------------------------------- layout bits */

export function AdminPageHeader({ title, lead, actions }: { title: string; lead?: string; actions?: ReactNode }) {
  return (
    <header className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-h2 font-black text-indigo-deep">{title}</h1>
        {lead && <p className="mt-1 max-w-2xl text-small text-ink-soft">{lead}</p>}
      </div>
      {actions}
    </header>
  );
}

export function AdminSection({
  title,
  children,
  actions,
}: {
  title: string;
  children: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <section className="rounded-md border-2 border-ink-faint bg-card p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-h3 font-bold text-ink">{title}</h2>
        {actions}
      </div>
      {children}
    </section>
  );
}

/** The honest empty state (mission §۵ — no fabricated zeros). */
export function EmptyState({ note }: { note?: string }) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-md border-2 border-dashed border-ink-faint bg-surface-warm/40 px-4 py-8 text-center">
      <p className="text-body font-bold text-ink-soft">داده‌ای ثبت نشده</p>
      <p className="max-w-md text-small text-ink-faint">
        {note ?? 'برای این بخش هنوز داده‌ای در پایگاه‌داده ثبت نشده است.'}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------- stat tiles */

export function StatTile({
  label,
  value,
  hint,
  tone = 'default',
}: {
  label: string;
  value: string | number;
  hint?: string;
  tone?: 'default' | 'success' | 'error' | 'warning';
}) {
  const toneClass =
    tone === 'success'
      ? 'text-success'
      : tone === 'error'
        ? 'text-error'
        : tone === 'warning'
          ? 'text-warning'
          : 'text-indigo-deep';
  return (
    <div className="flex flex-col gap-1 rounded-md border-2 border-ink-faint bg-card p-4">
      <p className="text-caption font-bold text-ink-soft">{label}</p>
      <p className={`text-display font-black leading-none ${toneClass}`}>{value}</p>
      {hint && <p className="text-caption text-ink-faint">{hint}</p>}
    </div>
  );
}

export function Badge({
  children,
  tone = 'neutral',
}: {
  children: ReactNode;
  tone?: 'neutral' | 'success' | 'error' | 'warning' | 'info';
}) {
  const map: Record<string, string> = {
    neutral: 'bg-surface-sunken text-ink',
    success: 'bg-success/10 text-success',
    error: 'bg-error/10 text-error',
    warning: 'bg-warning/10 text-warning',
    info: 'bg-info/10 text-info',
  };
  return (
    <span className={`inline-block rounded-full px-2 py-0.5 text-caption font-bold ${map[tone]}`}>{children}</span>
  );
}

/* ----------------------------------------------------------- simple charts */

/** A readable dual-series SVG bar/line chart (RTL-safe: dates left→right). */
export function SimpleSeriesChart({
  points,
  height = 180,
  labels,
}: {
  points: Array<{ date: string; primary: number; secondary?: number }>;
  height?: number;
  labels: { primary: string; secondary?: string };
}) {
  const width = 720;
  const pad = { top: 14, bottom: 34, start: 8, end: 8 };
  const chartH = height - pad.top - pad.bottom;
  const max = Math.max(1, ...points.map((p) => Math.max(p.primary, p.secondary ?? 0)));
  const n = points.length || 1;
  const slot = (width - pad.start - pad.end) / n;
  const barW = Math.min(10, slot * 0.45);

  return (
    <figure className="w-full">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full" role="img" aria-label={labels.primary}>
        {/* y gridlines */}
        {[0, 0.5, 1].map((f) => (
          <line
            key={f}
            x1={pad.start}
            x2={width - pad.end}
            y1={pad.top + chartH * (1 - f)}
            y2={pad.top + chartH * (1 - f)}
            className="stroke-ink-faint"
            strokeWidth={1}
            strokeDasharray="3 5"
          />
        ))}
        {points.map((p, i) => {
          const x = pad.start + slot * i + slot / 2;
          const hPrimary = (p.primary / max) * chartH;
          const yPrimary = pad.top + chartH - hPrimary;
          const hasSecondary = p.secondary !== undefined;
          const hSecondary = ((p.secondary ?? 0) / max) * chartH;
          return (
            <g key={p.date}>
              <rect
                x={x - barW}
                y={yPrimary}
                width={barW}
                height={Math.max(0, hPrimary)}
                className="fill-chart-3"
                rx={2}
              />
              {hasSecondary && (
                <rect
                  x={x + barW * 0.15}
                  y={pad.top + chartH - Math.max(0, hSecondary)}
                  width={barW}
                  height={Math.max(0, hSecondary)}
                  className="fill-chart-1"
                  rx={2}
                />
              )}
            </g>
          );
        })}
        {/* x labels — first / middle / last only (readable) */}
        {[0, Math.floor(n / 2), n - 1].map((i) => (
          <text
            key={i}
            x={pad.start + slot * i + slot / 2}
            y={height - 10}
            textAnchor="middle"
            className="fill-ink-soft"
            fontSize={13}
            fontWeight={600}
          >
            {points[i]?.date.slice(5)}
          </text>
        ))}
      </svg>
      <figcaption className="mt-2 flex flex-wrap items-center gap-4 text-caption text-ink-soft">
        <span className="flex items-center gap-1.5">
          <span aria-hidden className="inline-block size-2.5 rounded-sm bg-chart-3" />
          {labels.primary}
        </span>
        {labels.secondary && (
          <span className="flex items-center gap-1.5">
            <span aria-hidden className="inline-block size-2.5 rounded-sm bg-chart-1" />
            {labels.secondary}
          </span>
        )}
      </figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------ data tables */

export function AdminTable({ head, children }: { head: string[]; children: ReactNode }) {
  return (
    <div className="overflow-x-auto rounded-md border-2 border-ink-faint">
      <table className="w-full min-w-[36rem] border-collapse text-small">
        <thead>
          <tr className="bg-surface-warm text-ink">
            {head.map((h, i) => (
              <th key={i} scope="col" className="whitespace-nowrap px-3 py-2.5 text-start font-bold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y-2 divide-surface-sunken bg-card text-ink">{children}</tbody>
      </table>
    </div>
  );
}

export function faDate(value: Date | string | null | undefined): string {
  if (!value) return '—';
  try {
    const d = typeof value === 'string' ? new Date(value) : value;
    return new Intl.DateTimeFormat('fa-IR', { dateStyle: 'medium', timeStyle: 'short' }).format(d);
  } catch {
    return '—';
  }
}
