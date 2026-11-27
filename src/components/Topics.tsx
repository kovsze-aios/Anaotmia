"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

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
          return (
            <Link key={card.key} href={card.href} className="subject-card group focus-ring p-5 sm:p-6">
              <div className="mb-4 flex items-center justify-between gap-3">
                <span
                  className={`inline-flex size-10 shrink-0 items-center justify-center rounded-xl border ${accent.squircleClass}`}
                >
                  <MonochromeIcon icon={card.icon} className="size-5 text-current" />
                </span>
                <span
                  className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${accent.pillClass}`}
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
                <span>{t.subjects.subjectCta}</span>
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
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
          const accent = getSubjectAccentClasses("anatomy");
          return (
            <Link
              key={topic.key}
              href="/theory/anatomia"
              className="topicbox group focus-ring p-5 sm:p-6"
            >
              <div className="mb-4 flex items-center justify-between gap-3">
                <span
                  className={`inline-flex size-10 shrink-0 items-center justify-center rounded-xl border ${accent.squircleClass}`}
                >
                  <MonochromeIcon icon={topic.icon} className="size-5 text-current" />
                </span>
                <span className="rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                  {t.subjects.anatomy}
                </span>
              </div>
              <div className="topicbox__title">{t.domains[topic.key]}</div>
              <div className="topicbox__description">{t.domains[topic.bodyKey]}</div>
              <div className="topicbox__cta inline-flex items-center gap-1.5">
                <span>{t.domains.cta}</span>
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
