'use client';

/**
 * HANASO — the IN-APP NOTIFICATION HOST (POST-RELEASE CP13).
 *
 * The ONE render surface for the in-app notification track (mounted once
 * in the root layout — nothing else may render notifications):
 *  - the BRAND: the HANASO seal (CP10's mark) leads every card — a
 *    notification is recognizable as the product's voice before a word
 *    is read;
 *  - the CATEGORY: a per-family icon in a tone-tinted square — success /
 *    warning / error / info are visually distinct at a glance (WCAG:
 *    color + icon + text, never color alone);
 *  - RTL Persian: the card reads right-to-left like the whole product;
 *  - DARK/LIGHT: every color is a design token — the dark palette re-inks
 *    the surfaces, the host never hardcodes ink;
 *  - MOTION: entry/exit rides --dur-fast (auto-zeroed under reduced
 *    motion — both the OS media query and the in-app preference);
 *  - HONEST behavior: auto-dismiss by tone (errors live longest), pause on
 *    hover/focus, ONE optional action, an explicit close, never covers the
 *    bottom nav OR the back-to-top button (the stack sits ABOVE the
 *    back-to-top footprint — the same furniture, one vertical band), max 3
 *    visible.
 *
 * The host also owns the cross-tab peer ack (a notification shown in one
 * tab is never repeated by a peer) — the emit door handles the sending
 * side.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  AlarmClock,
  BadgeCheck,
  BookOpenText,
  CloudOff,
  Flame,
  KeyRound,
  ShieldCheck,
  Target,
  X,
  type LucideIcon,
} from 'lucide-react';
import { HanasoMark } from '@/components/brand/hanaso-mark';
import { handlePeerAck } from '@/modules/notifications/emit';
import { subscribeToNotifications } from '@/modules/notifications/bus';
import type { AppNotification, NotificationCategory, NotificationTone } from '@/modules/notifications/types';
import { fa } from '@/messages/fa';

/** Max cards rendered at once — the oldest rolls out of the stack. */
const MAX_VISIBLE = 3;

/** Auto-dismiss by tone (ms) — an error deserves a longer read. */
const DISMISS_AFTER: Record<NotificationTone, number> = {
  success: 6000,
  info: 8000,
  warning: 9000,
  error: 12000,
};

const CATEGORY_ICON: Record<NotificationCategory, LucideIcon> = {
  'review-reminder': AlarmClock,
  'streak-risk': Flame,
  'streak-kept': BadgeCheck,
  'goal-reached': Target,
  lesson: BookOpenText,
  sync: CloudOff,
  security: ShieldCheck,
  recovery: KeyRound,
};

const TONE_BADGE: Record<NotificationTone, string> = {
  info: 'bg-indigo-wash text-ai',
  success: 'bg-success/12 text-success',
  warning: 'bg-warning/12 text-warning',
  error: 'bg-error/12 text-error',
};

/** The top rule rides the brand: a state-tinted keyline for errors/warnings. */
const TONE_EDGE: Record<NotificationTone, string> = {
  info: 'border-ink-faint',
  success: 'border-ink-faint',
  warning: 'border-warning/45',
  error: 'border-error/45',
};

interface ShownNotification extends AppNotification {
  /** The leave animation gate — removed from the DOM after it completes. */
  leaving: boolean;
}

export function NotificationHost() {
  const [items, setItems] = useState<ShownNotification[]>([]);
  const timers = useRef(new Map<string, ReturnType<typeof setTimeout>>());
  const paused = useRef(new Set<string>());

  const dismiss = useCallback((id: string) => {
    setItems((current) => current.map((n) => (n.id === id ? { ...n, leaving: true } : n)));
    /* the exit animation gets its beat, then the card leaves the DOM */
    const exitTimer = setTimeout(() => {
      setItems((current) => current.filter((n) => n.id !== id));
    }, 260);
    /* reuse the same slot so clearing on unmount covers it */
    timers.current.set(`${id}:exit`, exitTimer);
  }, []);

  const startTimer = useCallback(
    (n: AppNotification) => {
      const existing = timers.current.get(n.id);
      if (existing) clearTimeout(existing);
      const timer = setTimeout(() => dismiss(n.id), DISMISS_AFTER[n.tone]);
      timers.current.set(n.id, timer);
    },
    [dismiss],
  );

  useEffect(() => {
    const unsubscribe = subscribeToNotifications((notification) => {
      setItems((current) => {
        const next = [...current, { ...notification, leaving: false }];
        /* the stack cap: the oldest silently leaves first */
        return next.length > MAX_VISIBLE ? next.slice(next.length - MAX_VISIBLE) : next;
      });
      startTimer(notification);
    });
    return () => {
      unsubscribe();
      for (const timer of timers.current.values()) clearTimeout(timer);
      timers.current.clear();
    };
  }, [startTimer]);

  /* the peer ack — one tab's display is every tab's truth */
  useEffect(() => {
    let channel: BroadcastChannel | null = null;
    try {
      channel = new BroadcastChannel('hanaso:notifications');
      channel.onmessage = (event: MessageEvent) => handlePeerAck(event.data);
    } catch {
      /* no BroadcastChannel — the shared localStorage claim still guards */
    }
    return () => {
      try {
        channel?.close();
      } catch {
        /* already closed */
      }
    };
  }, []);

  const pause = (id: string) => {
    const timer = timers.current.get(id);
    if (timer) clearTimeout(timer);
    paused.current.add(id);
  };

  const resume = (id: string) => {
    if (!paused.current.delete(id)) return;
    const item = items.find((n) => n.id === id);
    if (item) startTimer(item);
  };

  return (
    <div
      data-notification-host
      aria-live="polite"
      className="pointer-events-none fixed bottom-[calc(var(--bottom-nav-reserve)+3.75rem)] end-4 flex w-[min(24rem,calc(100vw-1.5rem))] flex-col gap-2 md:bottom-[4.75rem]"
    >
      {items.map((n) => {
        const Icon = CATEGORY_ICON[n.category] ?? CloudOff;
        return (
          <section
            key={n.id}
            role={n.tone === 'error' ? 'alert' : 'status'}
            aria-label={n.title}
            data-notification-category={n.category}
            data-notification-leaving={n.leaving ? 'true' : undefined}
            onMouseEnter={() => pause(n.id)}
            onMouseLeave={() => resume(n.id)}
            onFocus={() => pause(n.id)}
            onBlur={() => resume(n.id)}
            className={`pointer-events-auto flex flex-col gap-2 rounded-lg border-2 bg-card p-3 shadow-raised transition-[opacity,transform] [transition-duration:var(--dur-fast)] [transition-timing-function:var(--ease-out)] motion-reduce:transition-none ${
              n.leaving ? 'translate-y-2 opacity-0' : 'translate-y-0 opacity-100'
            } ${TONE_EDGE[n.tone]}`}
          >
            <div className="flex items-start gap-2.5">
              {/* the brand — the product's voice before the words */}
              <HanasoMark aria-hidden className="mt-0.5 size-8 shrink-0" />
              <span
                aria-hidden
                className={`mt-0.5 grid size-8 shrink-0 place-items-center rounded-md ${TONE_BADGE[n.tone]}`}
              >
                <Icon className="size-4.5" strokeWidth={2.2} />
              </span>
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <h3 className="text-small font-bold text-ink">{n.title}</h3>
                <p className="text-small leading-[var(--leading-fa)] text-ink-soft">{n.body}</p>
              </div>
              <button
                type="button"
                onClick={() => dismiss(n.id)}
                aria-label={fa.inAppNotifications.dismiss}
                className="grid size-8 shrink-0 place-items-center rounded-md text-ink-faint transition-colors hover:bg-surface-warm hover:text-ink focus-visible:outline-2 focus-visible:outline-shu"
              >
                <X aria-hidden className="size-4" />
              </button>
            </div>
            {n.action ? (
              <Link
                href={n.action.href}
                hrefLang="fa"
                onClick={() => dismiss(n.id)}
                className="flex min-h-11 items-center justify-center rounded-md bg-ai px-4 text-small font-bold text-paper transition-colors hover:bg-ai-deep focus-visible:outline-2 focus-visible:outline-shu"
              >
                {n.action.label}
              </Link>
            ) : null}
          </section>
        );
      })}
    </div>
  );
}
