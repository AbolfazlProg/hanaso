'use client';
/**
 * THE SHARED RECORDER (review-unify) — the kana reference's minimal
 * MediaRecorder wrapper, verbatim (never required, honest degrade). Both the
 * kana speaking dimension and the vocab speaking facet record through it.
 */
import { useCallback, useRef, useState } from 'react';

export function useRecorder() {
  const [state, setState] = useState<'idle' | 'recording' | 'recorded' | 'unsupported'>('idle');
  const [url, setUrl] = useState<string | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const start = useCallback(async () => {
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      setState('unsupported');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const rec = new MediaRecorder(stream);
      chunksRef.current = [];
      rec.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      rec.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: rec.mimeType || 'audio/webm' });
        setUrl(URL.createObjectURL(blob));
        setState('recorded');
        stream.getTracks().forEach((t) => t.stop()); // release the mic
      };
      rec.start();
      recorderRef.current = rec;
      setState('recording');
    } catch {
      setState('unsupported');
    }
  }, []);

  const stop = useCallback(() => {
    recorderRef.current?.stop();
  }, []);

  const reset = useCallback(() => {
    setUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });
    setState('idle');
  }, []);

  return { state, url, start, stop, reset };
}
