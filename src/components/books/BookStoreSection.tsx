"use client";

import { useState } from "react";
import {
  AlertCircle,
  BookOpen,
  Check,
  Download,
  Headphones,
  Loader2,
  Minus,
  ShieldCheck,
  Sparkles,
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

const COMPARISON_ROWS = [
  {
    feature: "Czytanie lekcji w przeglądarce",
    free: true,
    bundle: true,
    note: "Zawsze za darmo na sportnotes.online",
  },
  {
    feature: "Cały podręcznik w 1 pliku PDF A4 (druk / iPad GoodNotes)",
    free: false,
    bundle: true,
    note: "142 / 175 / 841 stron ze spisem treści i ramkami CKE",
  },
  {
    feature: "Specjalna edycja Audio-EPUB przepisana pod ElevenReader",
    free: false,
    bundle: true,
    note: "Wzory, reakcje i tabele zamienione na płynną mowę",
  },
  {
    feature: "Jednorazowy zakup bez abonamentu i reklam",
    free: true,
    bundle: true,
    note: "Płacisz raz — pliki zostają z Tobą na zawsze",
  },
] as const;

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
      className="w-full space-y-8"
    >
      {/* Hero */}
      <div className="space-y-3">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
          <Headphones className="size-3.5" aria-hidden="true" />
          <span>Audio EPUB (ElevenReader) + Offline PDF A4</span>
        </span>
        <h2
          id="books-store-heading"
          className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-zinc-50"
        >
          Online czytasz za darmo — tutaj kupujesz wygodę offline i audiobook
        </h2>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
          Wszystkie lekcje zostają bezpłatne w przeglądarce. Ten jednorazowy pakiet oszczędza godziny formatowania i zamienia cały przedmiot w <strong>dwa gotowe pliki</strong>: specjalną edycję <strong>Audio-EPUB3 do aplikacji ElevenReader</strong> (słuchasz w drodze do szkoły, na spacerze albo siłowni) oraz elegancki <strong>podręcznik PDF A4</strong> do druku i notatek na iPadzie (GoodNotes).
        </p>
      </div>

      {/* Compact comparison block: Free online vs PDF + Audio EPUB */}
      <div
        aria-label="Porównanie wersji darmowej online i pakietu PDF plus Audio EPUB"
        className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white dark:border-zinc-800/90 dark:bg-[#0e0e12]"
      >
        <div className="border-b border-slate-200/80 bg-slate-50/80 px-4 py-3 sm:px-5 dark:border-zinc-800/80 dark:bg-[#131318]">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-zinc-100">
            Czytaj za darmo online vs Pakiet PDF + Audio EPUB
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200/80 text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:border-zinc-800/80 dark:text-zinc-400">
                <th className="px-4 py-2.5 sm:px-5">Co otrzymujesz</th>
                <th className="px-4 py-2.5 text-center sm:px-5">Online (0 zł)</th>
                <th className="px-4 py-2.5 text-center text-emerald-700 sm:px-5 dark:text-emerald-400">
                  Pakiet (od 49 zł)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-zinc-800/70">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.feature} className="align-middle">
                  <td className="px-4 py-3 sm:px-5">
                    <p className="font-medium text-slate-900 dark:text-zinc-100">
                      {row.feature}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500 dark:text-zinc-400">
                      {row.note}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-center sm:px-5">
                    {row.free ? (
                      <Check
                        className="mx-auto size-4 text-slate-500 dark:text-zinc-400"
                        aria-label="Tak"
                      />
                    ) : (
                      <Minus
                        className="mx-auto size-4 text-slate-300 dark:text-zinc-600"
                        aria-label="Nie"
                      />
                    )}
                  </td>
                  <td className="px-4 py-3 text-center sm:px-5">
                    <Check
                      className="mx-auto size-4 text-emerald-600 dark:text-emerald-400"
                      aria-label="Tak"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Why the EPUB sounds natural in ElevenReader */}
      <div className="rounded-2xl border border-slate-200/90 bg-slate-50/75 p-4 sm:p-5 dark:border-zinc-800/90 dark:bg-[#121217]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              <Sparkles className="size-3.5" aria-hidden="true" />
              <span>Dlaczego ten EPUB brzmi naturalnie w ElevenReader?</span>
            </div>
            <p className="text-xs leading-relaxed text-slate-700 sm:text-[13px] dark:text-zinc-300">
              To <strong>nie jest surowy zrzut strony internetowej</strong>. Każdy wzór chemiczny, reakcja, skrót i tabela zostały specjalnie przepisane na płynną, mówioną polszczyznę — tak, żeby dało się uczyć ze słuchu bez patrzenia w ekran.
            </p>
          </div>
          <ol className="grid shrink-0 grid-cols-1 gap-2 text-[11px] sm:grid-cols-3 lg:w-[460px]">
            <li className="rounded-xl border border-slate-200/80 bg-white px-3 py-2 text-slate-700 dark:border-zinc-800 dark:bg-[#0c0c10] dark:text-zinc-300">
              <strong className="block text-slate-950 dark:text-zinc-100">1. Wrzuć 1 plik</strong>
              Importuj → Prześlij <code>.epub</code> w darmowym ElevenReader.
            </li>
            <li className="rounded-xl border border-slate-200/80 bg-white px-3 py-2 text-slate-700 dark:border-zinc-800 dark:bg-[#0c0c10] dark:text-zinc-300">
              <strong className="block text-slate-950 dark:text-zinc-100">2. Wybierz głos</strong>
              Naturalny polski lektor z biblioteki aplikacji (~10 sek.).
            </li>
            <li className="rounded-xl border border-slate-200/80 bg-white px-3 py-2 text-slate-700 dark:border-zinc-800 dark:bg-[#0c0c10] dark:text-zinc-300">
              <strong className="block text-slate-950 dark:text-zinc-100">3. Słuchaj offline</strong>
              W autobusie, na spacerze albo siłowni — bez reklam.
            </li>
          </ol>
        </div>
      </div>

      {wasCanceled && (
        <div className="rounded-xl border border-amber-300/70 bg-amber-50/80 px-4 py-3 text-xs text-amber-900 dark:border-amber-800/60 dark:bg-amber-950/30 dark:text-amber-200">
          Płatność została przerwana — możesz spokojnie przetestować darmowe próbki PDF i EPUB i wrócić, gdy będziesz gotowy.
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

      {/* Product cards */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {books.map((book) => {
          const isLoading = loadingSlug === book.slug;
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
                  <Headphones className="size-3.5" aria-hidden="true" />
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
                      <span>Kup pakiet PDF + EPUB ({book.pricePln} zł) →</span>
                    ) : (
                      <span>Kup pakiet PDF + EPUB (wkrótce online)</span>
                    )}
                  </button>

                  {book.sampleEpubUrl ? (
                    <a
                      href={book.sampleEpubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="focus-ring inline-flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-50/70 px-3 py-1.5 text-center text-[11px] font-semibold text-emerald-900 transition-colors hover:bg-emerald-100/80 dark:border-emerald-500/35 dark:bg-emerald-950/25 dark:text-emerald-300 dark:hover:bg-emerald-950/45"
                    >
                      <Headphones className="size-3.5 shrink-0" aria-hidden="true" />
                      <span>Pobierz darmowy 1. rozdział EPUB i przetestuj w ElevenReader</span>
                    </a>
                  ) : null}

                  {book.samplePdfUrl ? (
                    <a
                      href={book.samplePdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="focus-ring inline-flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-zinc-700 dark:bg-[#141418] dark:text-zinc-200 dark:hover:bg-zinc-800"
                    >
                      <Download className="size-3.5 shrink-0" aria-hidden="true" />
                      <span>Pobierz darmowy 1. rozdział (PDF)</span>
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <p className="flex items-center gap-2 text-xs text-slate-500 dark:text-zinc-400">
        <BookOpen className="size-3.5 shrink-0" aria-hidden="true" />
        <span>
          Po zakupie dostajesz od razu dwa osobne przyciski pobierania (PDF + EPUB), ważne natychmiast bez zakładania abonamentu.
        </span>
      </p>
    </section>
  );
}
