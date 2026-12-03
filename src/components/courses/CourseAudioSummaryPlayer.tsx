"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Headphones, Loader2, Play, Square } from "lucide-react";
import {
  chunkForSpeech,
  htmlToSpeechText,
  pickBestPolishVoice,
  type NeuralVoiceId,
  type SpeechPlaybackRate,
} from "@/lib/speechText";
import { ChemistryRichText } from "@/components/textbook/ChemicalEquationBlock";

const DEFAULT_VOICE: NeuralVoiceId = "pl-PL-ZofiaNeural";
const DEFAULT_RATE: SpeechPlaybackRate = 1;

type PlayerStatus = "idle" | "loading" | "playing";

export interface CourseAudioSummaryPlayerProps {
  lessonId: string;
  title: string;
  scriptText: string;
  audioUrl?: string;
}

export function CourseAudioSummaryPlayer({
  lessonId,
  title,
  scriptText,
  audioUrl,
}: CourseAudioSummaryPlayerProps) {
  const [mounted, setMounted] = useState(false);
  const [status, setStatus] = useState<PlayerStatus>("idle");

  const chunks = useMemo(() => {
    const cleanBody = htmlToSpeechText(scriptText);
    const combined = title ? `${title}.\n${cleanBody}` : cleanBody;
    return chunkForSpeech(combined);
  }, [title, scriptText]);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const blobCacheRef = useRef<Map<string, string>>(new Map());
  const sessionIdRef = useRef(0);

  const clearAudioCache = useCallback(() => {
    for (const url of blobCacheRef.current.values()) {
      URL.revokeObjectURL(url);
    }
    blobCacheRef.current.clear();
  }, []);

  const stopPlayback = useCallback(() => {
    sessionIdRef.current += 1;

    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }

    if (audioRef.current) {
      audioRef.current.onended = null;
      audioRef.current.onerror = null;
      audioRef.current.pause();
      audioRef.current.removeAttribute("src");
      audioRef.current.load();
    }

    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }

    setStatus("idle");
  }, []);

  useEffect(() => {
    setMounted(true);
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.getVoices();
    }
    return () => {
      stopPlayback();
      clearAudioCache();
    };
  }, [stopPlayback, clearAudioCache]);

  // Stop & clear cached audio blobs cleanly when switching lessons.
  useEffect(() => {
    stopPlayback();
    clearAudioCache();
  }, [lessonId, stopPlayback, clearAudioCache]);

  const fetchNeuralChunkUrl = useCallback(
    async (idx: number, signal?: AbortSignal): Promise<string> => {
      const cacheKey = `${lessonId}:${idx}:${DEFAULT_VOICE}:${DEFAULT_RATE}`;
      const cached = blobCacheRef.current.get(cacheKey);
      if (cached) return cached;

      const response = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: chunks[idx],
          voice: DEFAULT_VOICE,
          rate: DEFAULT_RATE,
        }),
        signal,
      });

      if (!response.ok) {
        throw new Error(`TTS HTTP ${response.status}`);
      }

      const blob = await response.blob();
      if (blob.size === 0) {
        throw new Error("Empty TTS audio blob");
      }

      const objectUrl = URL.createObjectURL(blob);
      blobCacheRef.current.set(cacheKey, objectUrl);
      return objectUrl;
    },
    [chunks, lessonId],
  );

  const speakBrowserFrom = useCallback(
    (idx: number, sessionId: number) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) {
        if (sessionId === sessionIdRef.current) setStatus("idle");
        return;
      }

      if (sessionId !== sessionIdRef.current) return;
      if (idx >= chunks.length) {
        setStatus("idle");
        return;
      }

      setStatus("playing");

      const utterance = new SpeechSynthesisUtterance(chunks[idx]);
      utterance.lang = "pl-PL";
      utterance.rate = DEFAULT_RATE;

      const availableVoices = window.speechSynthesis.getVoices();
      const chosen = pickBestPolishVoice(availableVoices, DEFAULT_VOICE);
      if (chosen) {
        utterance.voice = chosen;
        utterance.lang = chosen.lang || "pl-PL";
      }

      utterance.onend = () => {
        if (sessionId !== sessionIdRef.current) return;
        speakBrowserFrom(idx + 1, sessionId);
      };

      utterance.onerror = () => {
        if (sessionId !== sessionIdRef.current) return;
        setStatus("idle");
      };

      window.speechSynthesis.speak(utterance);
    },
    [chunks],
  );

  const speakNeuralFrom = useCallback(
    async (idx: number, sessionId: number) => {
      if (sessionId !== sessionIdRef.current) return;
      if (idx >= chunks.length) {
        setStatus("idle");
        return;
      }

      setStatus("loading");

      const controller = new AbortController();
      abortRef.current = controller;

      try {
        const resolvedUrl = await fetchNeuralChunkUrl(idx, controller.signal);
        if (sessionId !== sessionIdRef.current) return;

        if (idx + 1 < chunks.length) {
          void fetchNeuralChunkUrl(idx + 1).catch(() => undefined);
        }

        const audio = audioRef.current ?? new Audio();
        audioRef.current = audio;
        audio.src = resolvedUrl;
        audio.playbackRate = DEFAULT_RATE;

        audio.onended = () => {
          if (sessionId !== sessionIdRef.current) return;
          void speakNeuralFrom(idx + 1, sessionId);
        };

        audio.onerror = () => {
          if (sessionId !== sessionIdRef.current) return;
          speakBrowserFrom(idx, sessionId);
        };

        await audio.play();
        if (sessionId === sessionIdRef.current) {
          setStatus("playing");
        }
      } catch {
        if (controller.signal.aborted || sessionId !== sessionIdRef.current) {
          return;
        }
        speakBrowserFrom(idx, sessionId);
      }
    },
    [chunks.length, fetchNeuralChunkUrl, speakBrowserFrom],
  );

  const playDirectAudioUrl = useCallback(
    async (url: string, sessionId: number) => {
      setStatus("loading");
      try {
        const audio = audioRef.current ?? new Audio();
        audioRef.current = audio;
        audio.src = url;
        audio.playbackRate = DEFAULT_RATE;

        audio.onended = () => {
          if (sessionId === sessionIdRef.current) setStatus("idle");
        };
        audio.onerror = () => {
          if (sessionId === sessionIdRef.current) {
            void speakNeuralFrom(0, sessionId);
          }
        };

        await audio.play();
        if (sessionId === sessionIdRef.current) {
          setStatus("playing");
        }
      } catch {
        if (sessionId === sessionIdRef.current) {
          void speakNeuralFrom(0, sessionId);
        }
      }
    },
    [speakNeuralFrom],
  );

  const handleTogglePlay = () => {
    if (status !== "idle") {
      stopPlayback();
      return;
    }
    if (chunks.length === 0 && !audioUrl) return;
    stopPlayback();
    const nextSession = sessionIdRef.current + 1;
    sessionIdRef.current = nextSession;
    if (audioUrl) {
      void playDirectAudioUrl(audioUrl, nextSession);
    } else if (typeof navigator !== "undefined" && !navigator.onLine) {
      speakBrowserFrom(0, nextSession);
    } else {
      void speakNeuralFrom(0, nextSession);
    }
  };

  if (!scriptText.trim()) return null;

  const isActive = status !== "idle";

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-[#222227] dark:bg-[#121215]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0 flex items-center gap-2.5">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 dark:border-zinc-800 dark:bg-[#09090B] dark:text-zinc-200">
            <Headphones className="size-4" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-zinc-100">
              4 · 60-sekundowe Podsumowanie Audio
            </h3>
            <p className="mt-0.5 font-mono text-[11px] text-slate-500 dark:text-zinc-400">
              Lektor Zofia • ~60 sek. szybkiej powtórki
            </p>
          </div>
        </div>

        <button
          type="button"
          data-testid="course-audio-play-btn"
          disabled={!mounted}
          onClick={handleTogglePlay}
          aria-pressed={isActive}
          className="focus-ring inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
        >
          {status === "loading" ? (
            <>
              <Loader2 className="size-3.5 shrink-0 animate-spin" aria-hidden="true" />
              <span>Ładowanie głosu...</span>
            </>
          ) : status === "playing" ? (
            <>
              <Square className="size-3 shrink-0 fill-current" aria-hidden="true" />
              <span>Zatrzymaj audio</span>
            </>
          ) : (
            <>
              <Play className="size-3.5 shrink-0 fill-current" aria-hidden="true" />
              <span>Odtwórz podsumowanie</span>
            </>
          )}
        </button>
      </div>

      <div className="mt-3 rounded-lg border border-slate-200/80 bg-white p-3.5 text-xs leading-relaxed text-slate-700 dark:border-[#222227] dark:bg-[#09090B] dark:text-zinc-300">
        <ChemistryRichText text={scriptText} />
      </div>
    </div>
  );
}
