"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { useI18n } from "@/i18n";
import {
  SUBJECT_CARDS,
  EXAM_SHEETS,
  getSubjectAccentClasses,
} from "./subjectCatalog";
import { MonochromeIcon } from "./ui/MonochromeIcon";

/**
 * Card grid for the `/theory` index.
 *
 * Split out of the route so the page itself can stay a server component and
 * keep fetching navigation on the server, while the copy here follows the
 * locale context. Both still prerender statically.
 */
export function TheoryIndex() {
  const { t } = useI18n();

  return (
    <div className="topics">
      <h2>{t.nav.textbook}</h2>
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

      <h2 style={{ marginTop: "60px" }}>{t.subjects.examSheets}</h2>
      <p className="topics__subtitle">{t.subjects.examSheetsHint}</p>
      <div className="topics__subjectboxes">
        {EXAM_SHEETS.map((sheet) => {
          const accent = getSubjectAccentClasses(sheet.key);
          return (
            <Link key={sheet.href} href={sheet.href} className="subject-card group focus-ring p-5 sm:p-6">
              <div className="mb-4 flex items-center justify-between gap-3">
                <span
                  className={`inline-flex size-10 shrink-0 items-center justify-center rounded-xl border ${accent.squircleClass}`}
                >
                  <MonochromeIcon icon={sheet.icon} className="size-5 text-current" />
                </span>
                <span
                  className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${accent.pillClass}`}
                >
                  {t.subjects.maturaSubtitle}
                </span>
              </div>
              <div className="subject-card__title">{t.sidebar[sheet.key]}</div>
              <div className="subject-card__cta mt-auto inline-flex items-center gap-1.5">
                <span>{t.subjects.examSheetsCta}</span>
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
