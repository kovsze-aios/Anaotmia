import Link from "next/link";
import { ArrowRight, BookOpen, Headphones } from "lucide-react";

const FEATURED_BOOKS = [
  {
    label: "Biologia PR",
    meta: "142 strony • PDF + Audio EPUB",
    price: "49 zł",
    accent: "#10b981",
  },
  {
    label: "Chemia PR",
    meta: "175 stron • PDF + Audio EPUB",
    price: "49 zł",
    accent: "#a855f7",
  },
  {
    label: "Anatomia (Tomy 1–4)",
    meta: "841 stron • PDF + Audio EPUB",
    price: "99 zł",
    accent: "#38bdf8",
  },
] as const;

export function HomeBooksBanner() {
  return (
    <section
      aria-labelledby="home-books-heading"
      className="my-10 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_2px_12px_rgba(15,23,42,0.03)] dark:border-zinc-800/90 dark:bg-[#0e0e12] dark:shadow-none sm:p-7"
    >
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0 max-w-xl space-y-2">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-slate-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
            <Headphones className="size-3.5" aria-hidden="true" />
            <span>Online za darmo • Pakiety offline od 49 zł</span>
          </div>
          <h2
            id="home-books-heading"
            className="text-xl font-bold tracking-tight text-slate-950 sm:text-2xl dark:text-zinc-50"
          >
            Słuchaj w ElevenReader (Audio EPUB) + ucz się offline (PDF)
          </h2>
          <p className="text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-zinc-400">
            Wszystkie lekcje zostają bezpłatne w przeglądarce. Jeśli wolisz uczyć się w drodze lub na papierze, pobierz gotowy PDF A4 pod druk/iPada i specjalny Audio-EPUB z wzorami i tabelami przepisanymi na naturalną mowę.
          </p>
        </div>

        <div className="grid shrink-0 grid-cols-1 gap-2.5 sm:grid-cols-3 lg:w-[460px]">
          {FEATURED_BOOKS.map((book) => (
            <div
              key={book.label}
              className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 dark:border-zinc-800 dark:bg-[#141418]"
            >
              <span
                className="block text-[11px] font-bold"
                style={{ color: book.accent }}
              >
                {book.label}
              </span>
              <span className="mt-1 block text-lg font-extrabold text-slate-950 dark:text-zinc-50">
                {book.price}
              </span>
              <span className="mt-0.5 block text-[10px] leading-snug text-slate-500 dark:text-zinc-400">
                {book.meta}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-4 dark:border-zinc-800/80">
        <Link
          href="/ksiazki"
          className="focus-ring inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-slate-900 px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
        >
          <span>Zobacz pakiety i przetestuj darmowy EPUB / PDF</span>
          <ArrowRight className="size-3.5 shrink-0" aria-hidden="true" />
        </Link>
        <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-zinc-400">
          <BookOpen className="size-3.5" aria-hidden="true" />
          <span>Jednorazowy zakup • bez subskrypcji • BLIK / Karta</span>
        </span>
      </div>
    </section>
  );
}
