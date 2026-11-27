"use client";

import Link from "next/link";

import { useI18n } from "@/i18n";
import { SUBJECT_CARDS, EXAM_SHEETS } from "./subjectCatalog";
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
        {SUBJECT_CARDS.map((card) => (
          <Link key={card.key} href={card.href} className="subject-card focus-ring">
            <div className="subject-card__img border-b border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900">
              <MonochromeIcon
                icon={card.icon}
                className="size-11 text-zinc-700 dark:text-zinc-200"
              />
            </div>
            <div className="subject-card__content">
              <div className="subject-card__subtitle">{t.subjects[card.subtitleKey]}</div>
              <div className="subject-card__title">{t.subjects[card.key]}</div>
              <div className="subject-card__desc">
                {t.subjects[card.bodyKey]}{" "}
                <strong>{t.subjects[card.emphasisKey]}</strong>
              </div>
              <div className="subject-card__cta">{t.subjects.subjectCta}</div>
            </div>
          </Link>
        ))}
      </div>

      <h2 style={{ marginTop: "60px" }}>{t.subjects.examSheets}</h2>
      <p className="topics__subtitle">{t.subjects.examSheetsHint}</p>
      <div className="topics__subjectboxes">
        {EXAM_SHEETS.map((sheet) => (
          <Link key={sheet.href} href={sheet.href} className="subject-card focus-ring">
            <div className="subject-card__img border-b border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900">
              <MonochromeIcon
                icon={sheet.icon}
                className="size-11 text-zinc-700 dark:text-zinc-200"
              />
            </div>
            <div className="subject-card__content">
              <div className="subject-card__subtitle">{t.subjects.maturaSubtitle}</div>
              <div className="subject-card__title">{t.sidebar[sheet.key]}</div>
              <div className="subject-card__cta">{t.subjects.examSheetsCta}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
