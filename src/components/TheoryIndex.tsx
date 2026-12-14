"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { Clock } from "lucide-react";

import { useI18n } from "@/i18n";
import { WAITLIST_DEMAND_ITEMS } from "@/data/waitlist-items";
import { CourseInterestButton } from "./courses/CourseInterestButton";
import {
  CORE_SUBJECT_CARDS,
  OER_EXTRA_SUBJECT_CARDS,
  EXAM_SHEETS,
} from "./subjectCatalog";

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

  const renderSubjectCard = (card: (typeof CORE_SUBJECT_CARDS)[number]) => (
    <Link
      key={card.key}
      href={card.href}
      className="subject-card group focus-ring h-full"
      style={{ "--card-accent": card.color } as CSSProperties}
    >
      <div className="subject-card__img" style={{ background: card.color }}>
        <span className="subject-card__icon" aria-hidden="true">
          {card.icon}
        </span>
        <span className="pointer-events-none absolute bottom-2.5 left-3 max-w-[calc(100%-1.5rem)] truncate rounded-md bg-black/24 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white ring-1 ring-inset ring-white/20">
          {t.subjects[card.key]}
        </span>
      </div>
      <div className="subject-card__content flex-1 flex flex-col justify-between">
        <div>
          <div className="subject-card__subtitle">
            {t.subjects[card.subtitleKey]}
          </div>
          <div className="subject-card__title !mb-1">
            {t.subjects[card.key]}
          </div>
          <div className="mb-2.5 font-mono text-[11px] font-medium text-slate-500 dark:text-zinc-400">
            {formatDomainTopicCount(
              card.domainCount,
              card.topicCount,
              locale,
            )}
          </div>
          <div className="subject-card__desc">
            {t.subjects[card.bodyKey]}{" "}
            <strong>{t.subjects[card.emphasisKey]}</strong>
          </div>
        </div>
        <div className="subject-card__cta mt-auto inline-flex items-center gap-1.5 pt-2">
          <span>{ctaLabel}</span>
          <span
            aria-hidden="true"
            className="transition-transform group-hover:translate-x-0.5"
          >
            →
          </span>
        </div>
      </div>
    </Link>
  );

  return (
    <div className="topics">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-300/80 bg-white p-5 shadow-xs dark:border-[#222227] dark:bg-[#09090B]">
        <div className="min-w-0">
          <span className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 px-3 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-slate-600 dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-300">
            {isPl
              ? "Baza Wiedzy · Darmowe OER"
              : "Free Reference Library"}
          </span>
          <h2 className="mt-2 !mb-1 !text-left !font-semibold !tracking-tight">
            {t.nav.textbook}
          </h2>
          <p className="topics__subtitle !mb-0 !text-left">
            {t.subjects.chooseSubjectHint}
          </p>
        </div>
        <Link
          href="/kursy"
          className="focus-ring inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-900 bg-slate-900 px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:border-zinc-200 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
        >
          <span>
            {isPl ? "Szukasz planu krok po kroku? Kursy" : "Guided Courses"}
          </span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>

      {/* 4 Core Subjects — 2×2 symmetrical grid (4 działy każdy) */}
      <div className="topics__subjectboxes topics__subjectboxes--2col">
        {CORE_SUBJECT_CARDS.map(renderSubjectCard)}
      </div>

      {/* Academic OER Supplementary Departments */}
      <div className="mt-10 mb-4 flex items-center justify-between gap-3">
        <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-500 dark:text-zinc-400">
          {isPl ? "Działy Akademickie OER (Studia & Extra)" : "Academic OER Modules"}
        </h3>
      </div>
      <div className="topics__subjectboxes">
        {OER_EXTRA_SUBJECT_CARDS.map(renderSubjectCard)}
      </div>

      <h2 style={{ marginTop: "56px" }}>{t.subjects.examSheets}</h2>
      <p className="topics__subtitle">{t.subjects.examSheetsHint}</p>
      <div className="topics__subjectboxes topics__subjectboxes--2col">
        {EXAM_SHEETS.map((sheet) => (
          <Link
            key={sheet.href}
            href={sheet.href}
            className="subject-card group focus-ring h-full"
            style={{ "--card-accent": sheet.color } as CSSProperties}
          >
            <div
              className="subject-card__img"
              style={{ background: sheet.color }}
            >
              <span className="subject-card__icon" aria-hidden="true">
                {sheet.icon}
              </span>
              <span className="pointer-events-none absolute bottom-2.5 left-3 max-w-[calc(100%-1.5rem)] truncate rounded-md bg-black/24 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white ring-1 ring-inset ring-white/20">
                {t.sidebar[sheet.key]}
              </span>
            </div>
            <div className="subject-card__content flex-1 flex flex-col justify-between">
              <div>
                <div className="subject-card__subtitle">
                  {t.subjects.maturaSubtitle}
                </div>
                <div className="subject-card__title">{t.sidebar[sheet.key]}</div>
              </div>
              <div className="subject-card__cta mt-auto inline-flex items-center gap-1.5 pt-2">
                <span>{examCtaLabel}</span>
                <span
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5"
                >
                  →
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Upcoming Textbooks & Academic Modules — Demand Capture Waitlist */}
      <section
        id="waitlist-podreczniki"
        data-testid="theory-waitlist-section"
        aria-labelledby="theory-waitlist-heading"
        className="mt-12 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_2px_10px_rgba(15,23,42,0.03)] sm:p-7 dark:border-[#222227] dark:bg-[#09090B] dark:shadow-none"
      >
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-500 dark:text-zinc-400">
              {isPl
                ? "Rozwój bazy wiedzy • Zgłoś zapotrzebowanie"
                : "Upcoming modules • Waitlist"}
            </p>
            <h2
              id="theory-waitlist-heading"
              className="mt-1 !mb-0 !text-left text-xl font-bold tracking-tight text-slate-950 dark:text-zinc-100"
            >
              {isPl
                ? "Planowane podręczniki i moduły akademickie"
                : "Upcoming textbooks and academic modules"}
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-medium text-slate-600 dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-300">
            <Clock className="size-3.5 shrink-0" aria-hidden="true" />
            <span>
              {isPl ? "Kolejność prac wg zgłoszeń" : "Prioritized by demand"}
            </span>
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {WAITLIST_DEMAND_ITEMS.filter((item) => item.surface === "theory").map(
            (item) => (
              <article
                key={item.slug}
                data-testid={`theory-waitlist-card-${item.slug}`}
                className="flex h-full min-w-0 flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/75 p-4 dark:border-zinc-800 dark:bg-[#121215]"
              >
                <div className="min-w-0">
                  <span className="inline-flex items-center rounded-full border border-slate-300/80 bg-white px-2.5 py-0.5 text-[10px] font-semibold text-slate-600 dark:border-zinc-700 dark:bg-[#09090B] dark:text-zinc-400">
                    {item.badge}
                  </span>
                  <h3 className="mt-2.5 text-sm font-bold leading-snug text-slate-900 dark:text-zinc-100">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-zinc-400">
                    {item.subtitle}
                  </p>
                </div>

                <div className="mt-4 border-t border-slate-200/80 pt-3 dark:border-zinc-800">
                  <CourseInterestButton
                    courseSlug={item.slug}
                    courseTitle={item.title}
                    idleLabel="Zgłoś zainteresowanie"
                    savedLabel="Zapisano zainteresowanie ✓"
                  />
                </div>
              </article>
            ),
          )}
        </div>
      </section>
    </div>
  );
}
