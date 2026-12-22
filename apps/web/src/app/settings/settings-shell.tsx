'use client';

/**
 * HANASO — the categorized Settings shell (FINAL-UX CP-7).
 *
 * ONE way to browse the settings: five categories, each with its icon and
 * title. Desktop (md+): a side navigation + the active category's content.
 * Mobile: a compact scrollable chip row + the content — no endless
 * single-page list. The content of every category is server-rendered and
 * passed in as children (nothing is duplicated, nothing is lost).
 */
import { useState, type ReactNode } from 'react';

export interface SettingsGroup {
  id: string;
  title: string;
  icon: ReactNode;
  content: ReactNode;
}

export function SettingsShell({ groups }: { groups: SettingsGroup[] }) {
  const [activeId, setActiveId] = useState(groups[0]?.id ?? '');
  const active = groups.find((g) => g.id === activeId) ?? groups[0];
  if (!active) return null;

  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-start" data-settings-shell>
      {/* ---- the category navigation: side list on desktop, chips on mobile ---- */}
      <nav
        aria-label="دسته‌های تنظیمات"
        className="flex shrink-0 gap-2 overflow-x-auto pb-1 md:sticky md:top-20 md:w-56 md:flex-col md:overflow-visible md:pb-0"
        data-settings-nav
      >
        {groups.map((group) => {
          const isActive = group.id === active.id;
          return (
            <button
              key={group.id}
              type="button"
              onClick={() => setActiveId(group.id)}
              aria-current={isActive ? 'true' : undefined}
              data-settings-nav-item={group.id}
              className={[
                'flex min-h-11 shrink-0 items-center gap-2 rounded-md px-4 text-small font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai',
                isActive ? 'bg-indigo-wash text-indigo' : 'text-ink-soft hover:bg-surface-warm hover:text-ink',
                'md:w-full md:justify-start',
              ].join(' ')}
            >
              {group.icon}
              {group.title}
            </button>
          );
        })}
      </nav>

      {/* ---- the active category's content ---- */}
      <div className="min-w-0 flex-1" data-settings-panel={active.id}>
        {groups.map((group) => (
          <div key={group.id} hidden={group.id !== active.id} className="flex flex-col gap-4">
            <h2 className="flex items-center gap-2 text-h3 font-black text-indigo">
              {group.icon}
              {group.title}
            </h2>
            {group.content}
          </div>
        ))}
      </div>
    </div>
  );
}
