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
import { ElevenReaderHelperButton } from "@/components/audio/ElevenReaderHelperButton";

const DEFAULT_VOICE: NeuralVoiceId = "pl-PL-ZofiaNeural";
const SPEED_OPTIONS: SpeechPlaybackRate[] = [1, 1.25, 1.5];
const SPEECH_WATCHDOG_MS = 2000;

type PlayerStatus = "idle" | "loading" | "playing";

export interface CourseAudioSummaryPlayerProps {
  lessonId: string;
  title: string;
  scriptText: string;
  audioUrl?: string;
}

function formatAudioClock(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const rounded = Math.floor(seconds);
  const mins = Math.floor(rounded / 60);
  const secs = rounded % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function CourseAudioSummaryPlayer({
  lessonId,
  title,
  scriptText,
  audioUrl,
}: CourseAudioSummaryPlayerProps) {
  const [mounted, setMounted] = useState(false);
  const [status, setStatus] = useState<PlayerStatus>("idle");
  const [playbackRate, setPlaybackRate] = useState<SpeechPlaybackRate>(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [fallbackNotice, setFallbackNotice] = useState<string | null>(null);

  const chunks = useMemo(() => {
    const cleanBody = htmlToSpeechText(scriptText);
    const combined = title ? `${title}.\n${cleanBody}` : cleanBody;
    return chunkForSpeech(combined, 160);
  }, [title, scriptText]);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const sessionIdRef = useRef(0);
  const speechWatchdogRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const keepAliveRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);
  const modeRef = useRef<"none" | "audio" | "speech">("none");

  const clearSpeechWatchdog = useCallback(() => {
    if (speechWatchdogRef.current !== null) {
      clearTimeout(speechWatchdogRef.current);
      speechWatchdogRef.current = null;
    }
  }, []);

  const clearKeepAlive = useCallback(() => {
    if (keepAliveRef.current !== null) {
      clearInterval(keepAliveRef.current);
      keepAliveRef.current = null;
    }
  }, []);

  const stopPlayback = useCallback(() => {
    sessionIdRef.current += 1;
    modeRef.current = "none";
    clearSpeechWatchdog();
    clearKeepAlive();

    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      try {
        audio.currentTime = 0;
      } catch {
        // Ignore seek errors before metadata is ready
      }
    }

    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }

    setCurrentTime(0);
    setStatus("idle");
  }, [clearSpeechWatchdog, clearKeepAlive]);

  useEffect(() => {
    setMounted(true);

    const refreshVoices = () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        voicesRef.current = window.speechSynthesis.getVoices();
      }
    };

    const handlePageExit = () => {
      stopPlayback();
    };

    refreshVoices();
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.addEventListener?.("voiceschanged", refreshVoices);
    }
    window.addEventListener("pagehide", handlePageExit);
    window.addEventListener("beforeunload", handlePageExit);

    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.removeEventListener?.("voiceschanged", refreshVoices);
      }
      window.removeEventListener("pagehide", handlePageExit);
      window.removeEventListener("beforeunload", handlePageExit);
      stopPlayback();
    };
  }, [stopPlayback]);

  // Reset playback state cleanly whenever user switches lessons.
  useEffect(() => {
    stopPlayback();
    setDuration(0);
    setFallbackNotice(null);
  }, [lessonId, audioUrl, stopPlayback]);

  // Keep live audio speed synchronized when user toggles 1x / 1.25x / 1.5x.
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate]);

  const speakBrowserFrom = useCallback(
    (idx: number, sessionId: number, rate: SpeechPlaybackRate) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) {
        if (sessionId === sessionIdRef.current) {
          setStatus("idle");
          setFallbackNotice(
            "Brak obsługi syntezy mowy na tym urządzeniu — przeczytaj skrót poniżej.",
          );
        }
        return;
      }

      if (sessionId !== sessionIdRef.current) return;
      if (idx >= chunks.length) {
        clearSpeechWatchdog();
        modeRef.current = "none";
        setStatus("idle");
        return;
      }

      modeRef.current = "speech";
      setStatus("loading");
      clearSpeechWatchdog();

      let started = false;
      const utterance = new SpeechSynthesisUtterance(chunks[idx]);
      utterance.lang = "pl-PL";
      utterance.rate = rate;

      const availableVoices =
        voicesRef.current.length > 0
          ? voicesRef.current
          : window.speechSynthesis.getVoices();
      const chosen = pickBestPolishVoice(availableVoices, DEFAULT_VOICE);
      if (chosen) {
        utterance.voice = chosen;
        utterance.lang = chosen.lang || "pl-PL";
      }

      clearKeepAlive();
      keepAliveRef.current = setInterval(() => {
        if (sessionId !== sessionIdRef.current) {
          clearKeepAlive();
          return;
        }
        try {
          if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
            window.speechSynthesis.pause();
            window.speechSynthesis.resume();
          }
        } catch {
          clearKeepAlive();
        }
      }, 10000);

      utterance.onstart = () => {
        if (sessionId !== sessionIdRef.current) return;
        started = true;
        clearSpeechWatchdog();
        setFallbackNotice(null);
        setStatus("playing");
      };

      utterance.onend = () => {
        if (sessionId !== sessionIdRef.current) return;
        clearSpeechWatchdog();
        clearKeepAlive();
        speakBrowserFrom(idx + 1, sessionId, rate);
      };

      utterance.onerror = () => {
        if (sessionId !== sessionIdRef.current) return;
        clearSpeechWatchdog();
        clearKeepAlive();
        modeRef.current = "none";
        setStatus("idle");
        setFallbackNotice(
          "Odtwarzanie audio wymaga ponownego dotknięcia lub wyłączenia trybu cichego na iOS.",
        );
      };

      try {
        window.speechSynthesis.speak(utterance);
      } catch {
        clearSpeechWatchdog();
        clearKeepAlive();
        modeRef.current = "none";
        setStatus("idle");
        return;
      }

      speechWatchdogRef.current = setTimeout(() => {
        if (sessionId !== sessionIdRef.current || started) return;
        window.speechSynthesis.cancel();
        clearKeepAlive();
        modeRef.current = "none";
        setStatus("idle");
        setFallbackNotice(
          "Przeglądarka zablokowała syntezę mowy w tle — dotknij ponownie lub sprawdź dźwięk.",
        );
      }, SPEECH_WATCHDOG_MS);
    },
    [chunks, clearKeepAlive, clearSpeechWatchdog],
  );

  const handleTogglePlay = () => {
    if (status !== "idle") {
      stopPlayback();
      return;
    }

    if (chunks.length === 0 && !audioUrl) return;

    setFallbackNotice(null);
    const nextSession = sessionIdRef.current + 1;
    sessionIdRef.current = nextSession;

    const audio = audioRef.current;
    if (audioUrl && audio) {
      modeRef.current = "audio";
      setStatus("loading");
      audio.playbackRate = playbackRate;
      if (audio.getAttribute("src") !== audioUrl) {
        audio.setAttribute("src", audioUrl);
      }

      try {
        // Trigger play synchronously inside user click gesture for iOS Safari.
        const playPromise = audio.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(() => {
            if (sessionIdRef.current !== nextSession) return;
            modeRef.current = "none";
            if (chunks.length > 0) {
              speakBrowserFrom(0, nextSession, playbackRate);
            } else {
              setStatus("idle");
            }
          });
        }
      } catch {
        modeRef.current = "none";
        if (chunks.length > 0) {
          speakBrowserFrom(0, nextSession, playbackRate);
        } else {
          setStatus("idle");
        }
      }
      return;
    }

    speakBrowserFrom(0, nextSession, playbackRate);
  };

  const handleCycleSpeed = () => {
    const idx = SPEED_OPTIONS.indexOf(playbackRate);
    const nextRate = SPEED_OPTIONS[(idx + 1) % SPEED_OPTIONS.length];
    setPlaybackRate(nextRate);
  };

  const handleSeek = (event: React.ChangeEvent<HTMLInputElement>) => {
    const nextTime = Number.parseFloat(event.target.value);
    if (!Number.isFinite(nextTime) || !audioRef.current) return;
    audioRef.current.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  if (!scriptText.trim()) return null;

  const isActive = status !== "idle";
  const progressPct =
    duration > 0 ? Math.min(100, Math.round((currentTime / duration) * 100)) : 0;

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-[#222227] dark:bg-[#121215]">
      {/* Persistent audio element kept mounted so iOS Safari allows synchronous play() in onClick */}
      <audio
        ref={audioRef}
        playsInline
        preload="metadata"
        src={audioUrl || undefined}
        className="sr-only"
        onLoadedMetadata={(e) => {
          const el = e.currentTarget;
          if (Number.isFinite(el.duration) && el.duration > 0) {
            setDuration(el.duration);
          }
        }}
        onDurationChange={(e) => {
          const el = e.currentTarget;
          if (Number.isFinite(el.duration) && el.duration > 0) {
            setDuration(el.duration);
          }
        }}
        onTimeUpdate={(e) => {
          if (modeRef.current === "audio") {
            setCurrentTime(e.currentTarget.currentTime);
          }
        }}
        onPlaying={() => {
          if (modeRef.current === "audio") {
            setFallbackNotice(null);
            setStatus("playing");
          }
        }}
        onEnded={() => {
          if (modeRef.current === "audio") {
            modeRef.current = "none";
            setCurrentTime(0);
            setStatus("idle");
          }
        }}
        onError={() => {
          if (modeRef.current !== "audio") return;
          const activeSession = sessionIdRef.current;
          modeRef.current = "none";
          if (chunks.length > 0) {
            speakBrowserFrom(0, activeSession, playbackRate);
          } else {
            setStatus("idle");
          }
        }}
      />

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

        <div className="flex flex-wrap items-center gap-2">
          <ElevenReaderHelperButton />
          <button
            type="button"
            data-testid="course-audio-speed-btn"
            onClick={handleCycleSpeed}
            aria-label={`Tempo odtwarzania audio: ${playbackRate}x`}
            className="focus-ring inline-flex min-h-[40px] shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white px-2.5 py-2 font-mono text-xs font-semibold text-slate-700 transition-colors hover:border-slate-400 hover:text-slate-950 dark:border-zinc-800 dark:bg-[#09090B] dark:text-zinc-200 dark:hover:border-zinc-600"
          >
            {String(playbackRate).replace(".", ",")}×
          </button>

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
      </div>

      {audioUrl && duration > 0 && (
        <div className="mt-3 flex items-center gap-3">
          <input
            type="range"
            min={0}
            max={duration}
            step={0.25}
            value={Math.min(currentTime, duration)}
            onChange={handleSeek}
            aria-label="Postęp podsumowania audio"
            style={{
              background: `linear-gradient(to right, currentColor ${progressPct}%, rgba(148,163,184,0.35) ${progressPct}%)`,
            }}
            className="h-1.5 w-full cursor-pointer accent-slate-900 dark:accent-zinc-100"
          />
          <span className="shrink-0 font-mono text-[11px] tabular-nums text-slate-600 dark:text-zinc-400">
            {formatAudioClock(currentTime)} / {formatAudioClock(duration)}
          </span>
        </div>
      )}

      {fallbackNotice && (
        <p className="mt-2.5 rounded-lg border border-amber-200 bg-amber-50/80 px-3 py-1.5 text-[11px] text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200">
          {fallbackNotice}
        </p>
      )}

      <div className="mt-3 rounded-lg border border-slate-200/80 bg-white p-3.5 text-xs leading-relaxed text-slate-700 dark:border-[#222227] dark:bg-[#09090B] dark:text-zinc-300">
        <ChemistryRichText text={scriptText} />
      </div>
    </div>
  );
}
