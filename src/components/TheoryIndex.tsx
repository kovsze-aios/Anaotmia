"use client";

import Link from "next/link";

import { useI18n } from "@/i18n";
import {
  SUBJECT_CARDS,
  EXAM_SHEETS,
  getSubjectAccentClasses,
} from "./subjectCatalog";
import { MonochromeIcon } from "./ui/MonochromeIcon";

function formatDomainTopicCount(
  domains: number,
  topics: number,
  locale: string,
): string {
  if (locale === "pl") {
    const dWord = domains === 1 ? "dział" : domains < 5 ? "działy" : "działów";
    return `${domains} ${dWord} • ${topics} tematów`;
  }
  return `${domains} domains • ${topics} topics`;
}

/**
 * Card grid for the `/theory` reference library index.
 */
export function TheoryIndex() {
  const { t, locale } = useI18n();
  const isPl = locale === "pl";
  const ctaLabel = t.subjects.subjectCta.replace(/\s*→+\s*$/, "");
  const examCtaLabel = t.subjects.examSheetsCta.replace(/\s*→+\s*$/, "");

  return (
    <div className="topics">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-[#222227] dark:bg-[#09090B]">
        <div className="min-w-0">
          <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-slate-600 dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-300">
            {isPl
              ? "Baza Wiedzy · Darmowe OER"
              : "Free Reference Library"}
          </span>
          <h2 className="mt-2 !mb-1 !text-left !font-semibold !tracking-tight">{t.nav.textbook}</h2>
          <p className="topics__subtitle !mb-0 !text-left">{t.subjects.chooseSubjectHint}</p>
        </div>
        <Link
          href="/kursy"
          className="focus-ring inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-full border border-teal-600/35 bg-teal-50 px-4 py-1.5 text-xs font-semibold text-teal-800 transition-colors hover:bg-teal-100 dark:border-emerald-500/35 dark:bg-emerald-500/15 dark:text-emerald-300 dark:hover:bg-emerald-500/25"
        >
          <span>{isPl ? "Szukasz planu krok po kroku? Kursy" : "Guided Courses"}</span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="topics__subjectboxes">
        {SUBJECT_CARDS.map((card) => {
          const accent = getSubjectAccentClasses(String(card.key));
          return (
            <Link
              key={card.key}
              href={card.href}
              className="subject-card group focus-ring p-5 pt-6 sm:p-6 sm:pt-7"
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-0 top-0 h-1 ${accent.barClass}`}
              />
              <div className="mb-4 flex items-center justify-between gap-2.5">
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${accent.squircleClass}`}
                >
                  <MonochromeIcon icon={card.icon} className="size-5 text-white" />
                </span>
                <span
                  className={`inline-flex max-w-[68%] items-center truncate whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${accent.pillClass}`}
                >
                  {t.subjects[card.subtitleKey]}
                </span>
              </div>
              <div className="subject-card__title !mb-1">{t.subjects[card.key]}</div>
              <div className="mb-3 font-mono text-[11px] font-medium text-slate-500 dark:text-zinc-400">
                {formatDomainTopicCount(card.domainCount, card.topicCount, locale)}
              </div>
              <div className="subject-card__desc">
                {t.subjects[card.bodyKey]}{" "}
                <strong>{t.subjects[card.emphasisKey]}</strong>
              </div>
              <div className="subject-card__cta inline-flex items-center gap-1.5">
                <span>{ctaLabel}</span>
                <span
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5"
                >
                  →
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      <h2 style={{ marginTop: "56px" }}>{t.subjects.examSheets}</h2>
      <p className="topics__subtitle">{t.subjects.examSheetsHint}</p>
      <div className="topics__subjectboxes">
        {EXAM_SHEETS.map((sheet) => {
          const accent = getSubjectAccentClasses(sheet.key);
          return (
            <Link
              key={sheet.href}
              href={sheet.href}
              className="subject-card group focus-ring p-5 pt-6 sm:p-6 sm:pt-7"
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-0 top-0 h-1 ${accent.barClass}`}
              />
              <div className="mb-4 flex items-center justify-between gap-2.5">
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${accent.squircleClass}`}
                >
                  <MonochromeIcon icon={sheet.icon} className="size-5 text-white" />
                </span>
                <span
                  className={`inline-flex max-w-[68%] items-center truncate whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${accent.pillClass}`}
                >
                  {t.subjects.maturaSubtitle}
                </span>
              </div>
              <div className="subject-card__title">{t.sidebar[sheet.key]}</div>
              <div className="subject-card__cta mt-auto inline-flex items-center gap-1.5">
                <span>{examCtaLabel}</span>
                <span
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5"
                >
                  →
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
