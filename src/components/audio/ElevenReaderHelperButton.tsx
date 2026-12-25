"use client";

import { useEffect, useState } from "react";
import { Check, Copy, ExternalLink, Headphones, X } from "lucide-react";

export const ELEVENREADER_URL = "https://elevenreader.io/";

export interface ElevenReaderHelperButtonProps {
  /** Compact icon/pill mode for floating reader placement. */
  compact?: boolean;
  /** Optional explicit lesson URL override; defaults to window.location.href. */
  lessonUrl?: string;
}

export function ElevenReaderHelperButton({
  compact = false,
  lessonUrl,
}: ElevenReaderHelperButtonProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const handleCopy = async () => {
    const url =
      lessonUrl?.trim() ||
      (typeof window !== "undefined" ? window.location.href : "");
    if (!url) return;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        const input = document.createElement("textarea");
        input.value = url;
        input.setAttribute("readonly", "");
        input.style.position = "fixed";
        input.style.opacity = "0";
        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        document.body.removeChild(input);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <button
        type="button"
        data-testid="elevenreader-helper-btn"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        title="Słuchaj w ElevenReader"
        className={
          compact
            ? "focus-ring inline-flex h-11 items-center gap-1.5 rounded-full border border-zinc-200 bg-white/95 px-3.5 text-xs font-semibold text-zinc-900 shadow-lg backdrop-blur-md transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950/95 dark:text-zinc-100 dark:hover:bg-zinc-900 print:hidden"
            : "focus-ring inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-400 hover:text-slate-950 dark:border-zinc-800 dark:bg-[#09090B] dark:text-zinc-200 dark:hover:border-zinc-600 dark:hover:text-white"
        }
      >
        <Headphones className="size-3.5 shrink-0" aria-hidden="true" />
        <span>Słuchaj w ElevenReader</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Słuchaj w ElevenReader"
          data-testid="elevenreader-helper-modal"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 shadow-2xl dark:border-zinc-800 dark:bg-[#0f0f12] dark:text-zinc-100 sm:p-6"
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Zamknij okno"
              className="focus-ring absolute right-3.5 top-3.5 inline-flex size-8 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:text-zinc-500 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
            >
              <X className="size-4" aria-hidden="true" />
            </button>

            <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
              <Headphones className="size-3" aria-hidden="true" />
              <span>ElevenReader</span>
            </div>

            <h3 className="text-base font-bold tracking-tight text-slate-950 dark:text-zinc-50">
              Słuchaj tej lekcji jak audiobooka
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-zinc-400">
              Skopiuj link poniżej lub wrzuć plik EPUB z naszego pakietu podręcznika, aby słuchać wygodnie w drodze do szkoły.
            </p>

            <ol className="mt-4 space-y-2 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 text-xs leading-relaxed text-slate-700 dark:border-zinc-800/80 dark:bg-[#15151a] dark:text-zinc-300">
              <li className="flex gap-2">
                <span className="shrink-0 font-mono font-bold text-slate-900 dark:text-zinc-100">
                  1.
                </span>
                <span>
                  Pobierz darmową apkę <strong>ElevenReader</strong> na telefon.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="shrink-0 font-mono font-bold text-slate-900 dark:text-zinc-100">
                  2.
                </span>
                <span>
                  Kliknij <strong>Importuj → Wklej link</strong> (lub wrzuć nasz plik <strong>EPUB</strong> z pakietu podręcznika).
                </span>
              </li>
              <li className="flex gap-2">
                <span className="shrink-0 font-mono font-bold text-slate-900 dark:text-zinc-100">
                  3.
                </span>
                <span>
                  Wybierz głos lektora i słuchaj lekcji w drodze do szkoły.
                </span>
              </li>
            </ol>

            <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                data-testid="elevenreader-copy-link-btn"
                onClick={() => void handleCopy()}
                className="focus-ring inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
              >
                {copied ? (
                  <>
                    <Check className="size-3.5 shrink-0" aria-hidden="true" />
                    <span>Skopiowano ✓</span>
                  </>
                ) : (
                  <>
                    <Copy className="size-3.5 shrink-0" aria-hidden="true" />
                    <span>Kopiuj link do tej lekcji</span>
                  </>
                )}
              </button>

              <a
                href={ELEVENREADER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-zinc-700 dark:bg-[#18181d] dark:text-zinc-100 dark:hover:bg-zinc-800"
              >
                <span>Otwórz ElevenReader</span>
                <ExternalLink className="size-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
