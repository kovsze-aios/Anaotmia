"use client";

import { useState } from "react";
import {
  AlertCircle,
  BookOpen,
  Check,
  Download,
  Headphones,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import { trackInitiateCheckout } from "@/lib/metaPixel";
import { DEFAULT_SUPPORT_EMAIL } from "@/lib/social";

export interface BookStoreItem {
  slug: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  pricePln: number;
  pageCountLabel: string;
  accentHex: string;
  formatLabel: string;
  badge: string;
  highlights: string[];
  samplePdfUrl: string | null;
  sampleEpubUrl: string | null;
  checkoutReady: boolean;
}

export function BookStoreSection({
  books,
  wasCanceled = false,
  supportEmail = DEFAULT_SUPPORT_EMAIL,
}: {
  books: BookStoreItem[];
  wasCanceled?: boolean;
  supportEmail?: string;
}) {
  const [loadingSlug, setLoadingSlug] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleBuy = async (book: BookStoreItem) => {
    setErrorMessage(null);
    setLoadingSlug(book.slug);
    trackInitiateCheckout(book.title, book.pricePln);

    try {
      const res = await fetch("/api/checkout/books", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bookSlug: book.slug }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        url?: string;
        error?: string;
      };

      if (!res.ok || !data.url) {
        setErrorMessage(
          data.error ||
            `Nie udało się uruchomić płatności. Napisz na ${supportEmail}.`,
        );
        return;
      }

      window.location.href = data.url;
    } catch {
      setErrorMessage(
        "Brak połączenia z bramką płatności. Spróbuj ponownie za chwilę.",
      );
    } finally {
      setLoadingSlug(null);
    }
  };

  return (
    <section
      aria-labelledby="books-store-heading"
      className="w-full space-y-6"
    >
      <div className="space-y-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
          <BookOpen className="size-3.5" aria-hidden="true" />
          <span>Wydania Offline • Zero subskrypcji</span>
        </span>
        <h2
          id="books-store-heading"
          className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-zinc-50"
        >
          Podręczniki PDF + EPUB (jednorazowy zakup)
        </h2>
        <p className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
          Ucz się offline na iPadzie (GoodNotes), wydrukuj w formacie A4 albo wrzuć wydanie Audio-EPUB3 do aplikacji ElevenReader i słuchaj w drodze do szkoły.
        </p>
      </div>

      {wasCanceled && (
        <div className="rounded-xl border border-amber-300/70 bg-amber-50/80 px-4 py-3 text-xs text-amber-900 dark:border-amber-800/60 dark:bg-amber-950/30 dark:text-amber-200">
          Płatność została przerwana — możesz spokojnie wybrać podręcznik i dokończyć zamówienie, gdy będziesz gotowy.
        </div>
      )}

      {errorMessage && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-rose-300/80 bg-rose-50/90 px-4 py-3 text-xs text-rose-900 dark:border-rose-900/60 dark:bg-rose-950/35 dark:text-rose-200"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {books.map((book) => {
          const isLoading = loadingSlug === book.slug;
          const isAudioBundle = book.formatLabel.includes("Audio");
          return (
            <article
              key={book.slug}
              data-testid={`book-card-${book.slug}`}
              className="flex h-full flex-col rounded-2xl border border-slate-200/90 bg-white p-5 text-slate-900 shadow-[0_2px_10px_rgba(15,23,42,0.03)] transition-colors dark:border-zinc-800/90 dark:bg-[#0e0e12] dark:text-zinc-100 dark:shadow-none sm:p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <span
                  className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide"
                  style={{
                    borderColor: `${book.accentHex}55`,
                    backgroundColor: `${book.accentHex}16`,
                    color: book.accentHex,
                  }}
                >
                  {book.badge}
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500 dark:text-zinc-400">
                  {isAudioBundle ? (
                    <Headphones className="size-3.5" aria-hidden="true" />
                  ) : (
                    <BookOpen className="size-3.5" aria-hidden="true" />
                  )}
                  <span>{book.formatLabel}</span>
                </span>
              </div>

              <h3 className="mt-4 text-lg font-bold leading-snug tracking-tight text-slate-950 dark:text-zinc-50">
                {book.title}
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-zinc-400">
                {book.subtitle}
              </p>

              <ul className="mt-4 flex-1 space-y-2 text-xs text-slate-700 dark:text-zinc-300">
                {book.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check
                      className="mt-0.5 size-3.5 shrink-0"
                      style={{ color: book.accentHex }}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-slate-100 pt-4 dark:border-zinc-800/80">
                <div className="mb-3 flex items-baseline justify-between">
                  <div>
                    <span className="text-3xl font-extrabold tracking-tight text-slate-950 dark:text-zinc-50">
                      {book.pricePln} zł
                    </span>
                    <span className="ml-1.5 text-xs text-slate-500 dark:text-zinc-400">
                      jednorazowo
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] text-slate-500 dark:text-zinc-400">
                    <ShieldCheck className="size-3.5" aria-hidden="true" />
                    BLIK / Karta
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  <button
                    type="button"
                    disabled={isLoading || loadingSlug !== null}
                    onClick={() => void handleBuy(book)}
                    className="focus-ring inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 disabled:opacity-60 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
                        <span>Przekierowuję do płatności...</span>
                      </>
                    ) : book.checkoutReady ? (
                      <span>Kup teraz — {book.pricePln} zł →</span>
                    ) : (
                      <span>Kup PDF + EPUB (wkrótce online)</span>
                    )}
                  </button>

                  {book.samplePdfUrl ? (
                    <a
                      href={book.samplePdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="focus-ring inline-flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-zinc-700 dark:bg-[#141418] dark:text-zinc-200 dark:hover:bg-zinc-800"
                    >
                      <Download className="size-3.5" aria-hidden="true" />
                      <span>Pobierz darmowy 1. rozdział (PDF)</span>
                    </a>
                  ) : null}

                  {book.sampleEpubUrl ? (
                    <a
                      href={book.sampleEpubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="focus-ring inline-flex min-h-[34px] w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-1 text-[11px] font-semibold text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-zinc-800 dark:bg-[#111114] dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-200"
                    >
                      <Headphones className="size-3" aria-hidden="true" />
                      <span>Pobierz próbkę Audio (EPUB)</span>
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
