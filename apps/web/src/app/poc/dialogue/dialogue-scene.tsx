'use client';
import { prefersReducedMotion } from '@/lib/appearance/motion';
/**
 * HANASO — PoC dialogue scene (TASK-DLG-POC-01; overhauled in TASK-LEARNING-07 Wave 2) — the player island.
 *
 * Client island wiring three layers together (all behind their public contracts):
 * - PlaybackEngine (modules/dialogue) with BrowserAudioBackend wrapped in
 *   JointTurnBackend (modules/audio) — joint lines load the primary asset AND the
 *   co-speaker's `${lineId}-co` asset and play them simultaneously (05B §6).
 * - AnimationController + 3× SvgPlaceholderRenderer (modules/character, ADR-018)
 * - /api/events analytics sink (object_action names)
 *
 * The React tree only renders STATE derived from engine events — the engine owns timing.
 *
 * TASK-LEARNING-07 Wave 2 (Issues #98..#101):
 * - #98: fixed character stage + transport; the transcript is an inner scroll region
 *   (poc-scene-transcript) and the active bubble is scrolled into view WITHIN it —
 *   the page itself never scrolls (prefers-reduced-motion aware).
 * - #99-adjacent: joint turns mark BOTH speakers (label «فلانی و بهمانی (با هم)»,
 *   both faces highlighted, both mouths animated via coSpeakerId).
 * - #100: last-line eligibility is tracked from lineStart/lineEnd/stateChange AND
 *   the next button — quick skipping can no longer miss it.
 * - #101: `embedded` hides every PoC navigation surface (nav, /poc/lesson token and
 *   teaches links, finish CTA) — the PoC routes stay dev-only.
 * - LESSON-UX PART1 2026-11-26: the finish CTA («پایان مشاهده») is PoC-ONLY — the
 *   product walk advances through its own «ادامه» button (the owner's «باید فقط یک
 *   دکمهٔ ادامه باشد» order); the audio-unavailable note is a fixed learner-facing
 *   sentence (the raw dev note never renders), and the transcript no longer locks
 *   the page scroll (overscroll chaining restored — see POC_SCENE_CSS).
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { readSubtitleDefault, readAudioSpeedDefault } from '@/lib/learner/preferences';
import { useRouter } from 'next/navigation';
import { Pause, Play, RotateCcw, SkipBack, SkipForward } from 'lucide-react';
import { BrowserAudioBackend, JointTurnBackend } from '@/modules/audio';
import { AnimationController, SvgPlaceholderRenderer, listCharacters } from '@/modules/character';
import type { CharacterAssetManifest } from '@/modules/character';
import {
  PlaybackEngine,
  type AudioAssetRef,
  type CharacterRef,
  type Dialogue,
  type DialogueLine,
  type PlaybackStatus,
} from '@/modules/dialogue';
import { logEvent, postProgressEvent } from '@/lib/poc/client';
import { POC_SCENE_CSS } from '../jp-text';
import { SmartJpLine } from '@/components/curriculum/smart-jp-line';

export interface DialogueSceneProps {
  bundle: {
    dialogue: Dialogue;
    characters: CharacterRef[];
    /** Structural mirror of DialogueAudioManifest (server type kept out of the client graph). */
    audio: {
      available: boolean;
      note?: string;
      entries: {
        lineId: string;
        voiceId: string;
        hash: string;
        files: { opus: string; m4a: string };
        bytes: number;
        durationMs?: number;
      }[];
    };
  };
  initialLineId?: string | null;
  /** Content id for analytics — defaults to the PoC slug (parameterized in TASK-LEARNING-01). */
  dialogueSlug?: string;
  /**
   * TASK-LEARNING-07 / Issue #101: the scene is embedded in the PRODUCT chapter flow
   * (AnchorDialogueExperience + the inline lesson-walk player). Every PoC surface is
   * then hidden: the bottom nav, the /poc/lesson token-chunk and teaches links, and
   * the finish CTA — the station owns completion and the walk's own «ادامه» is the
   * ONE forward action (LESSON-UX PART1 2026-11-26: the redundant «پایان مشاهده»
   * CTA is gone from the product flow entirely — owner order «دکمه‌ای که زیرش دکمهٔ
   * ادامه هست بی‌فایده است»).
   */
  embedded?: boolean;
  /**
   * Owner order 2026-11-21 «زیرنویس پیش‌فرض روشن در مرحلهٔ آموزش مکالمه»: the
   * TEACHING stage (the anchor dialogue inside the lesson walk) starts with
   * the Persian subtitle ON regardless of the learner's stored settings —
   * the device default (settings → زیرنویس فارسی) can no longer leave the
   * FIRST viewing silent-subtitled. The learner can still toggle mid-playback
   * (session-local); only the comprehension-check stage (the exercise blocks
   * after the dialogue — no transcript there) is subtitle-free.
   *
   * JOURNEY-FIX 2026-11-23 §۴ (owner order «زیرنویس از اولین پخش مکالمه»):
   * the FIRST LISTEN (the anchor station's first full-conversation encounter —
   * the «شکاف دانستن» listening) starts with the Persian subtitle OFF and
   * PINNED off — even a stored «روشن» device default cannot pre-load the text
   * onto the first listening; the toggle stays available mid-playback for
   * learners who genuinely need it. Teaching replays keep the ON default.
   */
  subtitleDefaultOn?: boolean;
  /**
   * True = the resolved default (ON or OFF) is pinned: the stored device
   * default (settings → زیرنویس فارسی) does NOT re-seed the initial state.
   * Set together with subtitleDefaultOn={false} for the first-listen stage.
   */
  subtitlePinned?: boolean;
  /**
   * JOURNEY-FIX 2026-11-23 §۶ (no internal ids reach the learner): the
   * transcript's «teaches» chips render the RESOLVED item labels
   * (chapter words/expressions/grammar — the same standard map the
   * focused-line teaching view uses), NOT the raw registry ids
   * («voc-watashi»/«chrk-konnichiwa»). An unresolvable id renders NOTHING
   * — never the internal key. PoC-only mode (no map) keeps the id chips
   * for its own debug page.
   */
  itemLabels?: Record<string, string>;
  /**
   * Start AT `initialLineId` WITHOUT auto-playing (a lesson-walk replay block
   * seeks to its focus line and waits for the learner's own play press — the
   * user-gesture chain stays intact). Default: the legacy seek+play behavior
   * (the /dialogue deep-link click-through).
   */
  autoStart?: boolean;
}

function makeSceneLogger(slug: string) {
  return (name: string, props: Record<string, unknown>): void => {
    logEvent(name, { dialogue_id: slug, ...props });
  };
}

/**
 * Issue #98 v2 (owner order 2026-11-21) — the transcript comfort-band math
 * (PURE — exported for tests): the active line's TOP is held at
 * `COMFORT_ANCHOR_RATIO` of the transcript viewport height from its top edge —
 * anchored to the character stage above, upcoming lines visible below, NEVER
 * glued to the bottom edge (the old just-enough math). Returns the absolute
 * scrollTop to move to, or null when the line is already inside the band (or
 * the needed move is clamped away — early lines at the natural top stay put).
 */
export const COMFORT_ANCHOR_RATIO = 0.34;

export function comfortScrollTarget(
  container: { top: number; height: number; scrollTop: number; scrollHeight: number; clientHeight: number },
  element: { top: number },
): number | null {
  const desiredTop = container.top + container.height * COMFORT_ANCHOR_RATIO;
  const delta = element.top - desiredTop;
  if (Math.abs(delta) <= 4) return null; // already inside the comfort band
  const maxScroll = Math.max(0, container.scrollHeight - container.clientHeight);
  const target = Math.min(Math.max(container.scrollTop + delta, 0), maxScroll);
  if (Math.abs(target - container.scrollTop) < 1) return null; // clamped to the same position
  return target;
}

type BannerError = { code: string; message: string; lineId?: string; lineFa?: string };

/**
 * TASK-LEARNING-07 joint turns: the bubble label shows BOTH names —
 * «سورا و یامادا (با هم)» — resolved from the cast (characters array), never hardcoded.
 */
function speakerLabel(line: DialogueLine, characters: CharacterRef[]): string {
  const nameOf = (id: string): string => characters.find((c) => c.id === id)?.nameFa ?? id;
  return line.coSpeaker ? `${nameOf(line.speaker)} و ${nameOf(line.coSpeaker)} (با هم)` : nameOf(line.speaker);
}

export function DialogueScene({
  bundle,
  initialLineId,
  dialogueSlug = 'cafe-morning-01',
  embedded = false,
  subtitleDefaultOn = false,
  subtitlePinned = false,
  itemLabels,
  autoStart = true,
}: DialogueSceneProps) {
  const logSceneEvent = makeSceneLogger(dialogueSlug);
  const { dialogue, characters, audio } = bundle;
  const router = useRouter();
  const [status, setStatus] = useState<PlaybackStatus>('idle');
  const [activeIndex, setActiveIndex] = useState(-1);
  // KB dialogue-based-learning-model §۲/§۴: translation toggle DEFAULTS OFF
  // (comprehension-first).
  // UX-AUDIT #144: the learner's device DEFAULT (settings → زیرنویس فارسی)
  // seeds the initial state — a beginner who chose «روشن» no longer re-toggles
  // every dialogue. Explicit §۲/§۴ comprehension-first remains the no-settings
  // default (false).
  const [showFa, setShowFa] = useState(subtitleDefaultOn === true);
  // UX-AUDIT #144: the speed default (settings → سرعت پیش‌فرض صوت) seeds the
  // dialogue player's rate too (slow = 0.75×).
  const [speed, setSpeed] = useState<0.75 | 1>(1);
  const [banner, setBanner] = useState<BannerError | null>(null);
  const [lastLineSeen, setLastLineSeen] = useState(false);
  const [finishing, setFinishing] = useState(false);

  const engineRef = useRef<PlaybackEngine | null>(null);
  const controllerRef = useRef<AnimationController | null>(null);
  const faceRefs = useRef<(HTMLDivElement | null)[]>([]);
  const lineRefs = useRef<(HTMLLIElement | null)[]>([]);
  const transcriptRef = useRef<HTMLOListElement | null>(null);
  const unitStartPosted = useRef(false);

  const manifestsById = useMemo(() => {
    const m = new Map<string, CharacterAssetManifest>();
    for (const c of listCharacters()) m.set(c.id, c);
    return m;
  }, []);

  const speakerNo = useMemo(() => {
    const m = new Map<string, number>();
    characters.forEach((c, i) => m.set(c.id, i + 1));
    return m;
  }, [characters]);

  const lastLineIndex = dialogue.lines.length - 1;

  // UX-AUDIT #144 — device defaults seed the player ONCE on mount (client-only;
  // SSR/hydration stay at the neutral comprehension-first defaults).
  // Owner order 2026-11-21: in the TEACHING mode the subtitle is already ON and
  // the stored setting is deliberately NOT consulted — the previous setting
  // must never leave the first viewing of the lesson's dialogue unsubtitled.
  // JOURNEY-FIX 2026-11-23 §۴: a PINNED first-listen (subtitlePinned) skips the
  // stored-default seeding entirely — the first full listen starts text-free
  // («شکاف دانستن»); the mid-playback toggle remains the learner's own choice.
  useEffect(() => {
    if (!subtitleDefaultOn && !subtitlePinned && readSubtitleDefault()) setShowFa(true);
    if (readAudioSpeedDefault() === 'slow') setSpeed(0.75);
  }, []);

  // ------------------------------------------------------------------ engine + controller wiring
  useEffect(() => {
    const audioByLine = new Map<string, AudioAssetRef>();
    for (const e of audio.entries) {
      /*
       * N5-LESSON-02-INTEGRATION 2026-12 (honest audio): a manifest entry whose
       * files still point at the /poc-audio/ sine-placeholder path means NO real
       * asset was ever committed for that line — wiring it would give the play
       * control a 404 + an error banner on EVERY line (a broken button, never an
       * honest absence). Only REAL /audio/dialogues/* assets become audio refs;
       * the rest ride the playback engine's NATIVE silent-reading mode (lines
       * advance on the reading-estimate timing) under the fixed «فایل صوتی
       * این مکالمه هنوز آماده نشده است» note — no fake sound, no dead control.
       */
      if (e.files.opus.includes('/poc-audio/')) continue;
      audioByLine.set(e.lineId, {
        lineId: e.lineId,
        voiceId: e.voiceId,
        hash: e.hash,
        files: e.files,
        bytes: e.bytes,
        durationMs: e.durationMs,
      });
    }

    // TASK-LEARNING-07 joint turns: JointTurnBackend composes the primary asset with
    // the co-speaker's `${lineId}-co` manifest entry (played simultaneously). A missing
    // co asset degrades to primary-only playback — the engine contract is untouched.
    const backend = new JointTurnBackend({
      backend: new BrowserAudioBackend(),
      coRefFor: (ref) => audioByLine.get(`${ref.lineId}-co`) ?? null,
    });
    const engine = new PlaybackEngine({
      dialogue,
      backend,
      getAudioRef: (line) => audioByLine.get(line.id) ?? null,
    });
    const controller = new AnimationController();
    engineRef.current = engine;
    controllerRef.current = controller;

    const offs: (() => void)[] = [];
    offs.push(
      engine.on('lineStart', (ev) => {
        setActiveIndex(ev.index);
        // Issue #100: reaching the last line by ANY path (natural chain or jump) marks it seen.
        if (ev.index === lastLineIndex) setLastLineSeen(true);
        controller.handleLineStart({
          lineId: ev.line.id,
          speakerId: ev.line.speaker,
          coSpeakerId: ev.line.coSpeaker,
          emotionTag: ev.line.emotionTag,
          atMs: ev.atMs,
        });
      }),
    );
    offs.push(
      engine.on('lineEnd', (ev) => {
        if (ev.index === lastLineIndex) setLastLineSeen(true);
        controller.handleLineEnd({ lineId: ev.line.id, speakerId: ev.line.speaker, atMs: ev.atMs });
      }),
    );
    offs.push(
      engine.on('stateChange', (ev) => {
        setStatus(ev.status);
        // Issue #100: a transport jump while paused/idle emits NO lineStart — the
        // stateChange carries the new lineIndex, so track the active line here too.
        if (typeof ev.lineIndex === 'number' && ev.lineIndex >= 0) {
          setActiveIndex(ev.lineIndex);
          if (ev.lineIndex === lastLineIndex) setLastLineSeen(true);
        }
        controller.handlePlaybackStateChange(ev.status);
        if (ev.status !== 'error') setBanner(null);
      }),
    );
    offs.push(
      engine.on('error', (ev) => {
        setBanner({
          code: ev.error.code,
          message: ev.error.message,
          lineId: ev.error.lineId ?? ev.line.id,
          lineFa: ev.line.fa,
        });
      }),
    );

    // mount placeholder faces (ADR-018 — renderer injected; engine/UI never touch SVG directly)
    let disposed = false;
    const pending: SvgPlaceholderRenderer[] = [];
    for (const [i, c] of characters.entries()) {
      const el = faceRefs.current[i];
      const manifest = manifestsById.get(c.id);
      if (!el || !manifest) continue;
      const renderer = new SvgPlaceholderRenderer();
      pending.push(renderer);
      void renderer.mount(el, manifest).then(() => {
        if (disposed) {
          renderer.destroy();
          return;
        }
        controller.attach(c.id, renderer);
      });
    }
    controller.start();

    return () => {
      disposed = true;
      for (const off of offs) off();
      controller.stop();
      for (const c of characters) controller.detach(c.id); // detaches + destroys attached renderers
      for (const r of pending) r.destroy(); // no-op for already-destroyed
      engine.stop();
      engineRef.current = null;
      controllerRef.current = null;
    };
  }, [dialogue, characters, audio, manifestsById, lastLineIndex]);

  const initialPlay = useCallback(() => {
    const engine = engineRef.current;
    if (!engine || !initialLineId) return;
    engine.seekToLine(initialLineId);
    // autoStart=false (a lesson-walk replay block): seek WITHOUT playing — the
    // learner's own «پخش» press is the user-gesture the browser audio chain needs.
    if (autoStart) engine.play();
    logSceneEvent('dialogue_entered_at_line', { line_id: initialLineId });
  }, [initialLineId, autoStart]);

  // deep link ?line=<id> (T6 «در مکالمه ببین» target).
  // S1 fix (visual review #3): key on an engine-generation counter instead of a
  // one-shot ref — React StrictMode mounts→destroys→remounts the effect chain, and
  // the ref guard left the SECOND (live) engine without the seek while the UI kept
  // the stale "playing" status. Re-running per engine instance is idempotent.
  const [engineGeneration, setEngineGeneration] = useState(0);
  useEffect(() => {
    setEngineGeneration((g) => g + 1);
  }, [engineRef.current]);
  useEffect(() => {
    if (!initialLineId || !engineRef.current) return;
    if (dialogue.lines.some((l) => l.id === initialLineId)) initialPlay();
  }, [initialLineId, dialogue, initialPlay, engineGeneration]);

  // Issue #98 v2 (owner order 2026-11-21 «دیالوگ فعال به کف باکس نچسبد»): the
  // active bubble is kept in a COMFORT BAND at the TOP-THIRD of the transcript
  // viewport — visually anchored to the character stage above (the speaking
  // face + speaker chip stay in one eye-span) with the upcoming lines visible
  // below. The old just-enough bottom-edge math glued the active line to the
  // bottom of the box — detached from the characters. Absolute scrollTo with
  // clamping (never a jittery scrollBy chain); prefers-reduced-motion → instant.
  useEffect(() => {
    if (activeIndex < 0) return;
    const container = transcriptRef.current;
    const el = lineRefs.current[activeIndex];
    if (!container || !el) return;
    // guards: environments without matchMedia (jsdom, very old browsers) get the
    // smooth default — never a crash in the scroll path.
    const reduce = prefersReducedMotion();
    const behavior: ScrollBehavior = reduce ? 'auto' : 'smooth';
    const target = comfortScrollTarget(
      {
        top: container.getBoundingClientRect().top,
        height: container.getBoundingClientRect().height,
        scrollTop: container.scrollTop,
        scrollHeight: container.scrollHeight,
        clientHeight: container.clientHeight,
      },
      { top: el.getBoundingClientRect().top },
    );
    if (target === null) return;
    container.scrollTo({ top: target, behavior });
  }, [activeIndex]);

  // stage A→B eligibility: the LAST line has been seen (playing it, or playback ended)
  useEffect(() => {
    if (activeIndex === dialogue.lines.length - 1 || status === 'ended') setLastLineSeen(true);
  }, [activeIndex, status, dialogue.lines.length]);

  // ------------------------------------------------------------------ controls
  const togglePlay = useCallback(() => {
    const engine = engineRef.current;
    if (!engine) return;
    if (engine.getStatus() === 'playing') {
      engine.pause();
      logSceneEvent('dialogue_playback_toggled', { to: 'paused', line_index: engine.getCurrentIndex() });
    } else {
      const to = engine.getCurrentIndex() >= 0 ? 'resumed' : 'started';
      engine.play();
      // first play = the unit has truly started (stage A) — record it once, best-effort
      if (!unitStartPosted.current) {
        unitStartPosted.current = true;
        void postProgressEvent(bundle.dialogue.id, { type: 'unit_started' });
        logSceneEvent('unit_started', {});
      }
      logSceneEvent('dialogue_playback_toggled', { to, line_index: engine.getCurrentIndex() });
    }
  }, [bundle.dialogue.id]);

  const jump = useCallback(
    (direction: 1 | -1) => {
      const engine = engineRef.current;
      if (!engine) return;
      if (direction === 1) engine.next();
      else engine.prev();
      // Issue #100: pressing next ON/INTO the last line must activate the finish CTA
      // even when the engine emits no lineStart (paused/idle jumps emit stateChange only).
      if (engine.getCurrentIndex() === dialogue.lines.length - 1) setLastLineSeen(true);
      logSceneEvent('dialogue_line_skipped', { direction: direction === 1 ? 'next' : 'prev' });
    },
    [dialogue.lines.length],
  );

  const replay = useCallback(() => {
    const engine = engineRef.current;
    if (!engine) return;
    engine.replayLine();
    logSceneEvent('dialogue_line_replayed', { line_index: engine.getCurrentIndex() });
  }, []);

  const toggleSpeed = useCallback(() => {
    const engine = engineRef.current;
    if (!engine) return;
    const next = engine.getSpeed() === 1 ? 0.75 : 1;
    engine.setSpeed(next);
    setSpeed(next);
    logSceneEvent('dialogue_speed_changed', { speed: next, applies_at: 'line_boundary' });
  }, []);

  const toggleFa = useCallback(() => {
    setShowFa((v) => {
      logSceneEvent('dialogue_subtitle_toggled', { fa_visible: !v });
      return !v;
    });
  }, []);

  const recover = useCallback((action: 'retry' | 'skip' | 'silent') => {
    const engine = engineRef.current;
    if (!engine) return;
    if (action === 'retry') engine.retryError();
    if (action === 'skip') engine.skipError();
    if (action === 'silent') engine.continueWithoutAudio();
    logSceneEvent('dialogue_error_recovered', { action });
  }, []);

  const playFrom = useCallback((lineId: string) => {
    const engine = engineRef.current;
    if (!engine) return;
    engine.seekToLine(lineId);
    engine.play();
    logSceneEvent('dialogue_line_selected', { line_id: lineId });
  }, []);

  // stage A→B: only after the last line was seen. PoC-ONLY since LESSON-UX PART1
  // (the product walk advances through its own «ادامه» button — nothing to post here).
  const finishWatching = useCallback(async () => {
    setFinishing(true);
    try {
      const res = await postProgressEvent(bundle.dialogue.id, { type: 'dialogue_watched' });
      logSceneEvent('dialogue_watched', { recorded: res.ok });
      router.push('/poc/lesson');
    } finally {
      setFinishing(false);
    }
  }, [bundle.dialogue.id, router]);

  // ------------------------------------------------------------------ render
  const activeLine = activeIndex >= 0 ? (dialogue.lines[activeIndex] ?? null) : null;
  const isPlaying = status === 'playing';
  const started = status !== 'idle';
  // Issue #101 + LESSON-UX PART1: the finish CTA is PoC-ONLY — the product walk
  // never renders it (the walk's «ادامه» is the one forward action).
  const showFinishCta = !embedded;

  return (
    <section className="flex flex-col gap-4" aria-label="صحنهٔ مکالمهٔ کافه">
      <style dangerouslySetInnerHTML={{ __html: POC_SCENE_CSS }} />

      {!audio.available && (
        <p className="rounded-md border border-ink-faint bg-surface-sunken px-4 py-2 text-small text-ink-soft">
          {/* LESSON-UX PART1: the raw server note (a dev-facing English string) never
           * reaches the learner — the message is a fixed, honest Persian sentence. */}
          فایل صوتی این مکالمه هنوز آماده نشده است — می‌توانی بدون صدا ادامه دهی.
        </p>
      )}

      {/* --- character stage (3 placeholder faces, ADR-018 §۲-۴) — قاب newspaper-grid Aizen --- */}
      <div
        data-hnsp-scene-order={characters.map((c) => c.id).join(',')}
        className="frame-ink grid grid-cols-3 gap-3 rounded-lg bg-card p-4 shadow-card"
      >
        {characters.map((c, i) => {
          // TASK-LEARNING-07: a joint turn highlights BOTH speakers (speaker + coSpeaker).
          const speaking =
            activeLine !== null && isPlaying && (activeLine.speaker === c.id || activeLine.coSpeaker === c.id);
          return (
            <figure
              key={c.id}
              className="flex flex-col items-center gap-1 rounded-md p-2"
              style={speaking ? { boxShadow: `inset 0 0 0 2px var(--color-speaker-${i + 1})` } : undefined}
            >
              <div
                ref={(el) => {
                  faceRefs.current[i] = el;
                }}
                className="w-24"
                aria-hidden="true"
              />
              <figcaption className="text-small" style={{ color: `var(--color-speaker-${i + 1})` }}>
                {c.nameFa}{' '}
                <span lang="ja" dir="ltr">
                  ({c.nameJa})
                </span>
              </figcaption>
            </figure>
          );
        })}
      </div>

      {/* --- transport controls (Persian labels + lucide icons — no glyph emoji) --- */}
      <div className="frame-ink flex flex-wrap items-center gap-2 rounded-lg bg-card p-3 shadow-card">
        <button
          type="button"
          onClick={togglePlay}
          className="flex min-h-11 items-center justify-center gap-1.5 rounded-md bg-indigo px-4 py-2 text-small font-bold text-paper shadow-offset-indigo transition-[background-color,box-shadow,translate] hover:bg-indigo-deep hover:shadow-offset-indigo-hover hover:-translate-x-px hover:-translate-y-px active:translate-x-0.5 active:translate-y-0.5 active:shadow-offset-indigo-active"
          aria-label={isPlaying ? 'توقف موقت' : 'پخش'}
        >
          {isPlaying ? <Pause aria-hidden className="size-4" /> : <Play aria-hidden className="size-4" />}
          {isPlaying ? 'توقف' : 'پخش'}
        </button>
        <button
          type="button"
          onClick={() => jump(-1)}
          disabled={!started}
          className="flex min-h-11 items-center justify-center gap-1.5 rounded-md border-2 border-indigo px-3 py-2 text-small font-bold text-indigo hover:bg-indigo-wash disabled:pointer-events-none disabled:opacity-45"
          aria-label="خط قبلی"
        >
          {/* ENGINE-NEXTGEN W-A: sequence navigation follows the app-wide
              RTL convention — previous points RIGHT (→), next points LEFT (←).
              In RTL the «قبلی» button renders on the right and «بعدی» on the
              left; the old SkipBack/SkipForward glyphs both pointed at each
              other's territory (visually backwards). Play/Pause/RotateCcw stay
              unmirrored per the documented media convention. */}
          <SkipForward aria-hidden className="size-4" />
          قبلی
        </button>
        <button
          type="button"
          onClick={replay}
          disabled={activeIndex < 0}
          className="flex min-h-11 items-center justify-center gap-1.5 rounded-md border-2 border-indigo px-3 py-2 text-small font-bold text-indigo hover:bg-indigo-wash disabled:pointer-events-none disabled:opacity-45"
          aria-label="پخش دوبارهٔ همین جمله"
        >
          <RotateCcw aria-hidden className="size-4" />
          دوباره
        </button>
        <button
          type="button"
          onClick={() => jump(1)}
          disabled={!started}
          className="flex min-h-11 items-center justify-center gap-1.5 rounded-md border-2 border-indigo px-3 py-2 text-small font-bold text-indigo hover:bg-indigo-wash disabled:pointer-events-none disabled:opacity-45"
          aria-label="خط بعدی"
        >
          بعدی
          <SkipBack aria-hidden className="size-4" />
        </button>
        <button
          type="button"
          onClick={toggleSpeed}
          aria-pressed={speed === 0.75}
          className="min-h-11 rounded-md border-2 border-indigo px-3 py-2 text-small font-bold text-indigo hover:bg-indigo-wash"
        >
          سرعت: {speed === 1 ? '۱×' : '۰٫۷۵×'}
        </button>
        <button
          type="button"
          onClick={toggleFa}
          aria-pressed={showFa}
          className="min-h-11 rounded-md border-2 border-indigo px-3 py-2 text-small font-bold text-indigo hover:bg-indigo-wash"
        >
          زیرنویس فارسی: {showFa ? 'روشن' : 'خاموش'}
        </button>
        <span className="ms-auto text-caption text-ink-soft" role="status">
          {activeIndex >= 0 ? `خط ${activeIndex + 1} از ${dialogue.lines.length}` : `${dialogue.lines.length} خط`}
          {' · '}
          {statusLabel(status)}
        </span>
      </div>

      {/* --- error banner (typed AudioError → user recovery, AC-957) --- */}
      {banner && (
        <div role="alert" className="frame-ink flex flex-col gap-2 rounded-md bg-card px-4 py-3 text-small">
          <p className="font-bold text-error">خطای صوت — {banner.code}</p>
          <p className="text-ink-soft">{banner.message}</p>
          {banner.lineFa && (
            <p>
              خط مربوط: <span className="text-ink-soft">{banner.lineFa}</span>
            </p>
          )}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => recover('retry')}
              className="min-h-11 rounded-md bg-indigo px-3 py-2 text-small font-bold text-paper shadow-offset-indigo transition-[background-color,box-shadow] hover:bg-indigo-deep"
            >
              تلاش دوباره
            </button>
            <button
              type="button"
              onClick={() => recover('skip')}
              className="min-h-11 rounded-md border-2 border-indigo px-3 py-2 text-small font-bold text-indigo hover:bg-indigo-wash"
            >
              رد کردن این خط
            </button>
            <button
              type="button"
              onClick={() => recover('silent')}
              className="min-h-11 rounded-md border-2 border-indigo px-3 py-2 text-small font-bold text-indigo hover:bg-indigo-wash"
            >
              ادامه بدون صوت
            </button>
          </div>
        </div>
      )}

      {/* --- conversation transcript — Issue #98: inner scroll region (page never grows) --- */}
      <ol
        ref={(el) => {
          transcriptRef.current = el;
        }}
        tabIndex={0}
        className="poc-scene-transcript flex flex-col gap-2"
        aria-label="خطوط مکالمه"
      >
        {dialogue.lines.map((line, i) => {
          const active = i === activeIndex;
          return (
            <li
              key={line.id}
              ref={(el) => {
                lineRefs.current[i] = el;
              }}
              className={`flex flex-col gap-1 rounded-lg border-2 p-3 transition-colors ${
                active ? 'border-shu bg-card' : 'border-ink-faint bg-paper'
              } ${active ? 'outline-2 outline-offset-2 outline-shu outline-dashed' : ''}`}
            >
              <div className="flex items-start gap-2">
                <button
                  type="button"
                  onClick={() => playFrom(line.id)}
                  /* min 44×44 touch target (WCAG 2.5.5 — Reviewer-B S2 mobile).
                   * JOURNEY-FIX 2026-11-23 §۴: the accessible name identifies the
                   * line by SPEAKER + NUMBER — never by its Persian translation
                   * (the translation toggles with showFa; leaking it into every
                   * row's aria-label pre-listened the whole conversation for
                   * screen-reader users and defeated the comprehension-first
                     subtitle policy). The Japanese text is already visible in the row. */
                  className="mt-1 grid size-11 place-items-center rounded-md border-2 border-indigo px-2 py-1 text-caption font-bold text-indigo hover:bg-indigo-wash"
                  aria-label={`پخش از این خط: ${speakerLabel(line, characters)} — خط ${new Intl.NumberFormat('fa-IR').format(i + 1)}`}
                >
                  <Play aria-hidden className="size-4" />
                </button>
                <div className="flex flex-1 flex-col items-start gap-1">
                  <span
                    className="text-caption"
                    style={{ color: `var(--color-speaker-${speakerNo.get(line.speaker) ?? 1})` }}
                  >
                    {speakerLabel(line, characters)}
                  </span>
                  {/* SMART-RUBY §۲ — the transcript line renders through the
                      learner-aware furigana law (reading rides an untaught
                      kanji; hides once taught; kanji tap-to-inspect). The PoC
                      lesson links stay PoC-only (#101: embedded = none). */}
                  <SmartJpLine
                    tokens={line.tokens}
                    className="text-ja"
                    active={active}
                    getHref={(t) => (!embedded && t.chunk ? `/poc/lesson#item-${t.chunk}` : null)}
                  />
                  {showFa && <span className="text-body text-ink-soft">{line.fa}</span>}
                </div>
              </div>
              {showFa && (line.teaches?.length ?? 0) > 0 && (
                <div className="flex flex-wrap gap-1 ps-8">
                  {line.teaches?.map((id) => {
                    /* JOURNEY-FIX 2026-11-23 §۶: the embedded/product transcript
                     * resolves each teaches id through the chapter's standard
                     * label map — the raw internal id never reaches the learner;
                     * an unmapped id renders NOTHING (honest omit). The chips
                     * ride the SUBTITLE visibility (showFa): they are supported-
                     * reading meta — the pinned first listen stays pure audio
                     * («شکاف دانستن»), the teaching replay shows them with the
                     * translation, and the mid-playback toggle covers both. */
                    const label = itemLabels?.[id];
                    if (embedded) {
                      return label ? (
                        <span key={id} className="rounded-sm bg-surface-muted px-1.5 py-0.5 text-caption text-ink-soft">
                          {label}
                        </span>
                      ) : null;
                    }
                    return (
                      <a
                        key={id}
                        href={`/poc/lesson#item-${id}`}
                        className="rounded-sm bg-surface-muted px-1.5 py-0.5 text-caption text-ink-soft"
                      >
                        {label ?? id}
                      </a>
                    );
                  })}
                </div>
              )}
            </li>
          );
        })}
      </ol>

      {/* --- stage A→B: finish-watching CTA (PoC only; the product walk advances
          through its own «ادامه» — LESSON-UX PART1) --- */}
      {showFinishCta && (
        <div className="flex flex-col gap-1">
          <button
            type="button"
            onClick={() => void finishWatching()}
            disabled={!lastLineSeen || finishing}
            className="min-h-11 self-start rounded-md bg-indigo px-4 py-2 text-small font-bold text-paper shadow-offset-indigo transition-[background-color,box-shadow] hover:bg-indigo-deep disabled:pointer-events-none disabled:opacity-45 disabled:shadow-none"
          >
            {finishing ? 'در حال ثبت…' : 'پایان مشاهده — رفتن به درس (B)'}
          </button>
          <p className="text-caption text-ink-soft">
            {lastLineSeen
              ? 'کل مکالمه را دیدی — مشاهدهٔ مرحلهٔ A ثبت و به درس می‌روی.'
              : 'برای فعال‌شدن این دکمه، مکالمه را تا خط آخر ببین.'}
          </p>
        </div>
      )}

      {/* --- PoC-only bottom nav (Issue #101: hidden when embedded in the product flow) --- */}
      {!embedded && (
        <nav className="flex flex-wrap gap-3 border-t border-ink-faint pt-3 text-small">
          <a href="/learn" className="text-ai underline">
            مسیر یادگیری (/learn)
          </a>
          <a href="/poc/lesson" className="text-ai underline">
            درس این مکالمه (واژه‌ها و گرامر)
          </a>
          <a href="/poc/assessment" className="text-ai underline">
            آزمون فهم (مرحلهٔ D)
          </a>
          <a href="/poc/t2-eval" className="text-ai underline">
            آزمون T2 (تشخیص گوینده)
          </a>
        </nav>
      )}
    </section>
  );
}

function statusLabel(status: PlaybackStatus): string {
  switch (status) {
    case 'idle':
      return 'آماده';
    case 'playing':
      return 'در حال پخش';
    case 'paused':
      return 'متوقف';
    case 'error':
      return 'خطا';
    case 'ended':
      return 'پایان';
  }
}
