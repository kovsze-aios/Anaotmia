"use client";

import Link from "next/link";

import { useI18n } from "@/i18n";
import {
  SUBJECT_CARDS,
  ANATOMY_DOMAINS,
  getSubjectAccentClasses,
} from "./subjectCatalog";
import { MonochromeIcon } from "./ui/MonochromeIcon";

/**
 * Landing-page subject grid.
 *
 * A client component so it can read the locale context. That costs nothing in
 * rendering strategy — it still prerenders into the static HTML — and it is
 * what lets the whole landing page follow the language switcher rather than
 * going English above the fold and Polish below it.
 */
export function Topics() {
  const { t } = useI18n();

  return (
    <div className="topics">
      {/* ─── Subject selector ─── */}
      <h2>{t.subjects.chooseSubject}</h2>
      <p className="topics__subtitle">{t.subjects.chooseSubjectHint}</p>

      <div className="topics__subjectboxes">
        {SUBJECT_CARDS.map((card) => {
          const accent = getSubjectAccentClasses(String(card.key));
          const ctaLabel = t.subjects.subjectCta.replace(/\s*→+\s*$/, "");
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
              <div className="subject-card__title">{t.subjects[card.key]}</div>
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

      {/* ─── Anatomy domain grid ─── */}
      <h2 style={{ marginTop: "60px" }}>{t.domains.heading}</h2>
      <p className="topics__subtitle">{t.domains.hint}</p>
      <div className="topics__topicboxes">
        {ANATOMY_DOMAINS.map((topic) => {
          const domainCta = t.domains.cta.replace(/\s*→+\s*$/, "");
          return (
            <Link
              key={topic.key}
              href="/theory/anatomia"
              className="topicbox group focus-ring p-5 pt-6 sm:p-6 sm:pt-7"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-red-600 dark:bg-red-500"
              />
              <div className="mb-4 flex items-center justify-between gap-2.5">
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${topic.tileClass}`}
                >
                  <MonochromeIcon icon={topic.icon} className="size-5 text-white" />
                </span>
                <span className="whitespace-nowrap rounded-full border border-red-200 bg-red-50 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-red-800 dark:border-red-500/30 dark:bg-red-500/15 dark:text-red-300">
                  {t.subjects.anatomy}
                </span>
              </div>
              <div className="topicbox__title">{t.domains[topic.key]}</div>
              <div className="topicbox__description">{t.domains[topic.bodyKey]}</div>
              <div className="topicbox__cta inline-flex items-center gap-1.5">
                <span>{domainCta}</span>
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
