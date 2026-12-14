"use client";

import { useState } from "react";
import { CheckCircle2, ChevronDown, HelpCircle } from "lucide-react";

export interface MaturaFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const MATURA_COURSES_FAQ_ITEMS: MaturaFaqItem[] = [
  {
    id: "formuly-2015-2023",
    question:
      "Czy kursy pasują zarówno do Formuły 2015, jak i Formuły 2023?",
    answer:
      "Tak. Wszystkie 80 lekcji kursów Matura z Biologii PR (40 lekcji) oraz Matura z Chemii PR (40 lekcji) pokrywa w 100% aktualne wymagania egzaminacyjne CKE obowiązujące w Formule 2023 i w Formule 2015. W każdej lekcji wskazujemy konkretne czasowniki operacyjne CKE, zapisy jonowe oraz wymagania wspólne i różnice z kluczy obu formuł.",
  },
  {
    id: "darmowy-dostep",
    question:
      "Co dokładnie dostaję za darmo po założeniu konta (1. moduł + 20 arkuszy CKE 1:1 + Discord)?",
    answer:
      "Bez żadnej karty płatniczej odblokowujesz pełny Moduł 1 z Biologii PR i Moduł 1 z Chemii PR (8 pełnych lekcji z algorytmami CKE, pułapkami 0 vs 1 pkt, zadaniami otwartymi i audio), wszystkie 20 pełnych arkuszy CKE 1:1 z ręcznym kluczem i linkami do podręcznika, kompletny darmowy podręcznik OER, Atlas Anatomiczny 3D oraz dostęp do otwartych kanałów społeczności SportNotes na Discordzie.",
  },
  {
    id: "platnosc-jednorazowa",
    question:
      "Czy płatność za pełny kurs / pakiet Bio+Chem 249 zł to jednorazowy zakup czy abonament?",
    answer:
      "To wyłącznie jednorazowy zakup bez żadnej subskrypcji i bez automatycznego odnawiania opłat. Płacisz raz (BLIK, Apple Pay, Google Pay lub karta przez Stripe) — 159 zł za pojedynczy kurs lub 249 zł za kompletny Pakiet Biologia PR + Chemia PR (oszczędzasz 69 zł) — i korzystasz ze wszystkich 10 modułów bez ukrytych kosztów.",
  },
  {
    id: "discord-webinary",
    question: "Jak działają webinary i grupa na Discordzie?",
    answer:
      "Na serwerze SportNotes — Matura 90%+ działają tematyczne kanały dla Biologii PR i Chemii PR (#bio-pytania-i-arkusze, #chem-zadania-obliczeniowe, #strefa-nauki-pomodoro), gdzie uczniowie analizują trudne zadania CKE i wspólnie pracują w blokach nauki. Osoby z aktywnym kursem lub pakietem dostają również link do prywatnego kanału #strefa-kursantow oraz powiadomienia o live'ach przedmaturalnych.",
  },
  {
    id: "czas-odblokowania",
    question: "Jak szybko odblokowuje się dostęp po płatności?",
    answer:
      "Dostęp odblokowuje się automatycznie natychmiast po zatwierdzeniu płatności (zwykle w kilka sekund po płatności BLIK, Apple Pay, Google Pay lub kartą). Wystarczy wrócić na stronę kursu lub odświeżyć panel Moje konto — wszystkie 10 modułów każdego wykupionego przedmiotu staje się od razu aktywne. Możesz też wygenerować gotowy link do płatności dla rodzica.",
  },
  {
    id: "nauka-na-telefonie",
    question:
      "Czy mogę uczyć się wygodnie na telefonie (i słuchać audio na spacerze)?",
    answer:
      "Tak. Cała platforma, tabele porównawcze, równania chemiczne KaTeX oraz interaktywne zadania otwarte CKE są zoptymalizowane pod ekrany od 360 px bez poziomego przewijania strony. Każda z 80 lekcji zawiera dodatkowo dedykowane podsumowanie audio Zofii w formacie MP3, które działa niezawodnie w iOS Safari oraz na Androidzie podczas spaceru lub dojazdu.",
  },
];

export function MaturaCoursesFaq() {
  const [openId, setOpenId] = useState<string | null>(
    MATURA_COURSES_FAQ_ITEMS[0]?.id ?? null,
  );

  return (
    <section
      id="faq-matura"
      data-testid="kursy-faq-matura"
      aria-labelledby="faq-matura-heading"
      className="mt-12 scroll-mt-24 rounded-2xl border border-slate-300/80 bg-white p-6 shadow-[0_2px_10px_rgba(15,23,42,0.04)] sm:p-8 dark:border-[#222227] dark:bg-[#09090B] dark:shadow-none"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-emerald-300/80 bg-emerald-50 px-3 py-0.5 text-[11px] font-semibold text-emerald-900 dark:border-emerald-800/70 dark:bg-emerald-950/35 dark:text-emerald-200">
            <CheckCircle2 className="size-3.5 shrink-0" aria-hidden="true" />
            <span>Zgodne z Formułą 2015 i 2023 (CKE)</span>
          </div>
          <h2
            id="faq-matura-heading"
            className="text-xl font-bold tracking-tight text-slate-950 sm:text-2xl dark:text-zinc-50"
          >
            Najczęstsze pytania przed startem (FAQ)
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-zinc-400">
            Konkretne zasady dostępu, zgodności z arkuszami CKE i nauki mobilnej.
          </p>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600 dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-300">
          <HelpCircle className="size-3.5 shrink-0" aria-hidden="true" />
          <span>{MATURA_COURSES_FAQ_ITEMS.length} odpowiedzi</span>
        </span>
      </div>

      <div className="divide-y divide-slate-200/90 rounded-xl border border-slate-200 bg-slate-50/40 dark:divide-[#222227] dark:border-[#222227] dark:bg-[#121215]">
        {MATURA_COURSES_FAQ_ITEMS.map((item) => {
          const isOpen = openId === item.id;
          const panelId = `faq-panel-${item.id}`;
          return (
            <div key={item.id} className="min-w-0">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                data-testid={`faq-toggle-${item.id}`}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="focus-ring flex min-h-[48px] w-full items-center justify-between gap-3 px-4 py-3.5 text-left text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-100/70 sm:px-5 dark:text-zinc-100 dark:hover:bg-zinc-900/60"
              >
                <span className="min-w-0 flex-1 break-words leading-snug">
                  {item.question}
                </span>
                <ChevronDown
                  className={`size-4 shrink-0 text-slate-500 transition-transform duration-200 dark:text-zinc-400 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
              {isOpen && (
                <div
                  id={panelId}
                  data-testid={`faq-answer-${item.id}`}
                  className="px-4 pb-4 text-xs leading-relaxed text-slate-700 sm:px-5 sm:text-sm dark:text-zinc-300"
                >
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
