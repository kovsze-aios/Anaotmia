import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, Box, Home } from "lucide-react";
import { CkeStatusBadge } from "@/components/matura/CkeFormulaControls";

export const metadata: Metadata = {
  title: "Matura CKE — Podręczniki (Formuła 2023 i Formuła 2015) oraz Arkusze",
  description:
    "Dedykowane centrum maturalne CKE: 4 kompletne podręczniki cyfrowe (Biologia i Chemia w Formule 2023 (Nowa matura) oraz Formule 2015) oraz pełne arkusze CKE 1:1 (2015–2024) z wyciętymi rycinami i animowanym kluczem odpowiedzi.",
  openGraph: {
    siteName: "SportNotes",
  },
};

export default function MaturaPage() {
  return (
    <div className="l-container overflow-x-clip pb-16 sm:pb-24 pt-[max(2.25rem,calc(env(safe-area-inset-top)+1rem))]">
      {/* Top Global Navigation Strip */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-[#222227]">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
          <Link
            href="/"
            className="focus-ring inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300/80 bg-white px-3.5 py-1.5 text-slate-700 transition-colors hover:border-slate-400 hover:text-slate-950 dark:border-[#222227] dark:bg-[#09090B] dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:text-white"
          >
            <Home className="size-3.5 shrink-0" aria-hidden="true" />
            Strona główna
          </Link>
          <Link
            href="/theory"
            className="focus-ring inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300/80 bg-white px-3.5 py-1.5 text-slate-700 transition-colors hover:border-slate-400 hover:text-slate-950 dark:border-[#222227] dark:bg-[#09090B] dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:text-white"
          >
            <BookOpen className="size-3.5 shrink-0" aria-hidden="true" />
            Podręcznik (Teoria)
          </Link>
          <Link
            href="/atlas"
            className="focus-ring inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300/80 bg-white px-3.5 py-1.5 text-slate-700 transition-colors hover:border-slate-400 hover:text-slate-950 dark:border-[#222227] dark:bg-[#09090B] dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:text-white"
          >
            <Box className="size-3.5 shrink-0" aria-hidden="true" />
            Atlas 3D Pro
          </Link>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <Link
            href="/matura/biologia"
            className="focus-ring inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300/80 bg-white px-3.5 py-1.5 font-medium text-slate-800 transition-colors hover:border-[#2e7d32] hover:text-[#1b5e20] dark:border-[#222227] dark:bg-[#09090B] dark:text-zinc-200 dark:hover:border-zinc-600 dark:hover:text-white"
          >
            <span aria-hidden="true">🌿</span>
            Arkusze Biologia (1:1)
          </Link>
          <Link
            href="/matura/chemia"
            className="focus-ring inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300/80 bg-white px-3.5 py-1.5 font-medium text-slate-800 transition-colors hover:border-[#6a1b9a] hover:text-[#6a1b9a] dark:border-[#222227] dark:bg-[#09090B] dark:text-zinc-200 dark:hover:border-zinc-600 dark:hover:text-white"
          >
            <span aria-hidden="true">🧪</span>
            Arkusze Chemia (1:1)
          </Link>
        </div>
      </div>

      {/* Unified Top Breadcrumb Bar matching TheoryReaderPage */}
      <nav aria-label="Okruszki" className="pb-4 text-sm">
        <ol className="flex min-w-0 flex-wrap items-center gap-1.5 text-slate-500 dark:text-zinc-400">
          <li>
            <Link
              href="/"
              className="focus-ring rounded-sm hover:text-slate-900 dark:hover:text-zinc-100"
            >
              Strona główna
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li
            aria-current="page"
            className="min-w-0 truncate font-medium text-slate-800 dark:text-zinc-200"
          >
            Trening Maturalny
          </li>
        </ol>
      </nav>

      <div className="mb-8">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <CkeStatusBadge status="core" />
          <CkeStatusBadge status="2023-only" />
          <CkeStatusBadge status="2015-only" />
        </div>
        <h1 className="flex items-center gap-2.5 text-3xl font-bold tracking-tight text-slate-900 dark:text-zinc-100 sm:text-4xl">
          <span aria-hidden="true">🎓</span>
          <span>Centrum Maturalne CKE — Podręczniki i Arkusze</span>
        </h1>
        <p className="mt-2 max-w-3xl text-base leading-relaxed text-slate-600 dark:text-zinc-400">
          Wybierz dedykowany podręcznik dopasowany do Twojej formuły egzaminacyjnej (Formuła 2023 (Nowa matura) lub Formuła 2015) lub rozwiąż pełne 60-punktowe arkusze CKE 1:1 z wyciętymi rycinami, interaktywnymi tabelami P/F i animowanym kluczem <em>lemo-opuscar</em>.
        </p>
      </div>

      <h2 className="mb-4 text-sm font-semibold tracking-wider uppercase text-slate-500 dark:text-zinc-400">
        1. Podręczniki Maturalne CKE (Poziom Rozszerzony)
      </h2>
      <div className="mb-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        <Link
          href="/theory/biologia-matura-2023"
          className="matura-card group min-w-0 focus-ring"
          style={{ "--card-accent": "#2e7d32" } as CSSProperties}
        >
          <div className="matura-card__img" style={{ background: "#2e7d32" }}>
            <span className="matura-card__icon" aria-hidden="true">🧬</span>
            <span className="pointer-events-none absolute bottom-2.5 left-3 max-w-[calc(100%-1.5rem)] truncate rounded-md bg-black/24 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white ring-1 ring-inset ring-white/20">
              Biologia · 2023
            </span>
          </div>
          <div className="matura-card__content">
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                Biologia PR
              </span>
              <CkeStatusBadge status="2023-only" compact />
            </div>
            <h3 className="matura-card__title">Biologia — Formuła 2023 (Nowa matura)</h3>
            <p className="matura-card__desc">
              11 działów CKE (Dział I–XI): od chemizmu życia i metabolizmu po inżynierię genetyczną (CRISPR-Cas9), ewolucję i ekologię.
            </p>
            <span className="matura-card__cta">Otwórz podręcznik Formuła 2023 →</span>
          </div>
        </Link>

        <Link
          href="/theory/biologia-matura-2015"
          className="matura-card group min-w-0 focus-ring"
          style={{ "--card-accent": "#2e7d32" } as CSSProperties}
        >
          <div className="matura-card__img" style={{ background: "#1b5e20" }}>
            <span className="matura-card__icon" aria-hidden="true">🌿</span>
            <span className="pointer-events-none absolute bottom-2.5 left-3 max-w-[calc(100%-1.5rem)] truncate rounded-md bg-black/24 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white ring-1 ring-inset ring-white/20">
              Biologia · 2015
            </span>
          </div>
          <div className="matura-card__content">
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                Biologia PR
              </span>
              <CkeStatusBadge status="2015-only" compact />
            </div>
            <h3 className="matura-card__title">Biologia — Formuła 2015</h3>
            <p className="matura-card__desc">
              Pełny zakres Formuły 2015 (Dział I–XI), w tym rozszerzona systematyka bezkręgowców oraz szczegółowe cykle rozwojowe pasożytów.
            </p>
            <span className="matura-card__cta">Otwórz podręcznik Formuła 2015 →</span>
          </div>
        </Link>

        <Link
          href="/theory/chemia-matura-2023"
          className="matura-card group min-w-0 focus-ring"
          style={{ "--card-accent": "#6a1b9a" } as CSSProperties}
        >
          <div className="matura-card__img" style={{ background: "#6a1b9a" }}>
            <span className="matura-card__icon" aria-hidden="true">⚛️</span>
            <span className="pointer-events-none absolute bottom-2.5 left-3 max-w-[calc(100%-1.5rem)] truncate rounded-md bg-black/24 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white ring-1 ring-inset ring-white/20">
              Chemia · 2023
            </span>
          </div>
          <div className="matura-card__content">
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                Chemia PR
              </span>
              <CkeStatusBadge status="2023-only" compact />
            </div>
            <h3 className="matura-card__title">Chemia — Formuła 2023 (Nowa matura)</h3>
            <p className="matura-card__desc">
              13 działów CKE (Dział I–XIII): budowa atomu, Prawo Hessa, iloczyn rozpuszczalności Kso, elektrochemia oraz pełna chemia organiczna i stereochemia (Fischer, Haworth).
            </p>
            <span className="matura-card__cta">Otwórz podręcznik Formuła 2023 →</span>
          </div>
        </Link>

        <Link
          href="/theory/chemia-matura-2015"
          className="matura-card group min-w-0 focus-ring"
          style={{ "--card-accent": "#6a1b9a" } as CSSProperties}
        >
          <div className="matura-card__img" style={{ background: "#4a148c" }}>
            <span className="matura-card__icon" aria-hidden="true">⚗️</span>
            <span className="pointer-events-none absolute bottom-2.5 left-3 max-w-[calc(100%-1.5rem)] truncate rounded-md bg-black/24 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white ring-1 ring-inset ring-white/20">
              Chemia · 2015
            </span>
          </div>
          <div className="matura-card__content">
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                Chemia PR
              </span>
              <CkeStatusBadge status="2015-only" compact />
            </div>
            <h3 className="matura-card__title">Chemia — Formuła 2015</h3>
            <p className="matura-card__desc">
              13 działów CKE dla zdających w Formule 2015: stechiometria, rozbudowane ciągi przemian nieorganicznych, równowagi jonowe i chemia organiczna.
            </p>
            <span className="matura-card__cta">Otwórz podręcznik Formuła 2015 →</span>
          </div>
        </Link>
      </div>

      <h2 className="mb-4 text-sm font-semibold tracking-wider uppercase text-slate-500 dark:text-zinc-400">
        2. Autentyczne Arkusze Egzaminacyjne CKE 1:1 (2015–2024)
      </h2>
      <div className="mb-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        <Link
          href="/matura/biologia"
          className="matura-card group min-w-0 focus-ring"
          style={{ "--card-accent": "#455a64" } as CSSProperties}
        >
          <div className="matura-card__img" style={{ background: "#455a64" }}>
            <span className="matura-card__icon" aria-hidden="true">📝</span>
            <span className="pointer-events-none absolute bottom-2.5 left-3 max-w-[calc(100%-1.5rem)] truncate rounded-md bg-black/24 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white ring-1 ring-inset ring-white/20">
              Arkusze Biologia
            </span>
          </div>
          <div className="matura-card__content">
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                Arkusze PDF 1:1
              </span>
              <span className="whitespace-nowrap rounded-lg border border-slate-300/80 bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-800 dark:border-zinc-700 dark:bg-[#121215] dark:text-zinc-200">
                10 arkuszy 1:1
              </span>
            </div>
            <h3 className="matura-card__title">Arkusze CKE — Biologia</h3>
            <p className="matura-card__desc">
              Kompletne 60-punktowe arkusze CKE (2023–2024) oraz roczniki 2015–2022: oryginalne strony arkuszy (WebP), interaktywne tabele P/F, podgląd 1:1 oraz 4-etapowy klucz CKE.
            </p>
            <span className="matura-card__cta">Przejdź do arkuszy 1:1 →</span>
          </div>
        </Link>

        <Link
          href="/matura/chemia"
          className="matura-card group min-w-0 focus-ring"
          style={{ "--card-accent": "#37474f" } as CSSProperties}
        >
          <div className="matura-card__img" style={{ background: "#37474f" }}>
            <span className="matura-card__icon" aria-hidden="true">🧪</span>
            <span className="pointer-events-none absolute bottom-2.5 left-3 max-w-[calc(100%-1.5rem)] truncate rounded-md bg-black/24 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white ring-1 ring-inset ring-white/20">
              Arkusze Chemia
            </span>
          </div>
          <div className="matura-card__content">
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                Arkusze PDF 1:1
              </span>
              <span className="whitespace-nowrap rounded-lg border border-purple-200 bg-purple-50 px-2.5 py-0.5 text-[11px] font-semibold text-purple-900 dark:border-purple-500/30 dark:bg-purple-500/15 dark:text-purple-300">
                10 arkuszy 1:1
              </span>
            </div>
            <h3 className="matura-card__title">Arkusze CKE — Chemia</h3>
            <p className="matura-card__desc">
              Kompletne 60-punktowe arkusze CKE (2023–2024) oraz roczniki 2015–2022: wykresy, wzory strukturalne, brudnopis stechiometryczny, widok Split-View 1:1 i animowany klucz CKE.
            </p>
            <span className="matura-card__cta">Przejdź do arkuszy 1:1 →</span>
          </div>
        </Link>
      </div>

      <h2 className="mb-4 text-sm font-semibold tracking-wider uppercase text-slate-500 dark:text-zinc-400">
        3. Pozostałe przedmioty maturalne — W przygotowaniu
      </h2>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <Link
          href="/matura/fizyka"
          className="matura-card group min-w-0 focus-ring"
          style={{ "--card-accent": "#0284c7" } as CSSProperties}
        >
          <div className="matura-card__img" style={{ background: "#0284c7" }}>
            <span className="matura-card__icon" aria-hidden="true">⚡</span>
            <span className="pointer-events-none absolute bottom-2.5 left-3 max-w-[calc(100%-1.5rem)] truncate rounded-md bg-black/24 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white ring-1 ring-inset ring-white/20">
              Fizyka PR
            </span>
          </div>
          <div className="matura-card__content">
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                Arkusze w budowie
              </span>
              <span className="whitespace-nowrap rounded-lg border border-amber-300/80 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 dark:border-amber-500/35 dark:bg-amber-500/15 dark:text-amber-300">
                Wkrótce
              </span>
            </div>
            <h3 className="matura-card__title">Fizyka — Poziom Rozszerzony</h3>
            <p className="matura-card__desc">
              Skany arkuszy CKE 1:1 są w przygotowaniu. Darmowy podręcznik OER Fizyka jest już dostępny.
            </p>
            <span className="matura-card__cta">Status i podręcznik OER →</span>
          </div>
        </Link>

        <Link
          href="/matura/matematyka"
          className="matura-card group min-w-0 focus-ring"
          style={{ "--card-accent": "#d97706" } as CSSProperties}
        >
          <div className="matura-card__img" style={{ background: "#d97706" }}>
            <span className="matura-card__icon" aria-hidden="true">📐</span>
            <span className="pointer-events-none absolute bottom-2.5 left-3 max-w-[calc(100%-1.5rem)] truncate rounded-md bg-black/24 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white ring-1 ring-inset ring-white/20">
              Matematyka
            </span>
          </div>
          <div className="matura-card__content">
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                Arkusze w budowie
              </span>
              <span className="whitespace-nowrap rounded-lg border border-amber-300/80 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 dark:border-amber-500/35 dark:bg-amber-500/15 dark:text-amber-300">
                Wkrótce
              </span>
            </div>
            <h3 className="matura-card__title">Matematyka — PP i PR</h3>
            <p className="matura-card__desc">
              Skany arkuszy CKE 1:1 są w przygotowaniu. Darmowy podręcznik OER Matematyka jest już dostępny.
            </p>
            <span className="matura-card__cta">Status i podręcznik OER →</span>
          </div>
        </Link>

        <Link
          href="/matura/informatyka"
          className="matura-card group min-w-0 focus-ring"
          style={{ "--card-accent": "#4f46e5" } as CSSProperties}
        >
          <div className="matura-card__img" style={{ background: "#4f46e5" }}>
            <span className="matura-card__icon" aria-hidden="true">💻</span>
            <span className="pointer-events-none absolute bottom-2.5 left-3 max-w-[calc(100%-1.5rem)] truncate rounded-md bg-black/24 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white ring-1 ring-inset ring-white/20">
              Informatyka PR
            </span>
          </div>
          <div className="matura-card__content">
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                Arkusze w budowie
              </span>
              <span className="whitespace-nowrap rounded-lg border border-amber-300/80 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 dark:border-amber-500/35 dark:bg-amber-500/15 dark:text-amber-300">
                Wkrótce
              </span>
            </div>
            <h3 className="matura-card__title">Informatyka — Poziom Rozszerzony</h3>
            <p className="matura-card__desc">
              Skany arkuszy CKE 1:1 są w przygotowaniu. Darmowy podręcznik OER Informatyka jest już dostępny.
            </p>
            <span className="matura-card__cta">Status i podręcznik OER →</span>
          </div>
        </Link>
      </div>
    </div>
  );
}
