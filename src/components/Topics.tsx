"use client";

import type { CSSProperties } from "react";
import Link from "next/link";

import { useI18n } from "@/i18n";
import {
  ANATOMY_DOMAINS,
  CORE_SUBJECT_CARDS,
  OER_EXTRA_SUBJECT_CARDS,
} from "./subjectCatalog";

/**
 * Landing-page subject grid.
 *
 * A client component so it can read the locale context. That costs nothing in
 * rendering strategy — it still prerenders into the static HTML — and it is
 * what lets the whole landing page follow the language switcher rather than
 * going English above the fold and Polish below it.
 */
export function Topics() {
  const { t, locale } = useI18n();
  const ctaLabel = t.subjects.subjectCta.replace(/\s*→+\s*$/, "");
  const domainCta = t.domains.cta.replace(/\s*→+\s*$/, "");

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
          <div className="subject-card__title">{t.subjects[card.key]}</div>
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
      {/* ─── Subject selector ─── */}
      <h2>{t.subjects.chooseSubject}</h2>
      <p className="topics__subtitle">{t.subjects.chooseSubjectHint}</p>

      {/* 4 Core Subjects — symmetrical 2×2 grid */}
      <div className="topics__subjectboxes topics__subjectboxes--2col">
        {CORE_SUBJECT_CARDS.map(renderSubjectCard)}
      </div>

      {/* Auxiliary Academic OER Departments */}
      <div className="mt-8 mb-4">
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-zinc-400">
          {locale === "pl"
            ? "Działy Akademickie OER (Studia & Extra)"
            : "Academic OER Modules"}
        </p>
      </div>
      <div className="topics__subjectboxes">
        {OER_EXTRA_SUBJECT_CARDS.map(renderSubjectCard)}
      </div>

      {/* ─── Anatomy domain grid ─── */}
      <h2 style={{ marginTop: "60px" }}>{t.domains.heading}</h2>
      <p className="topics__subtitle">{t.domains.hint}</p>
      <div className="topics__topicboxes">
        {ANATOMY_DOMAINS.map((topic) => (
          <Link
            key={topic.key}
            href="/theory/anatomia"
            className="topicbox group focus-ring"
            style={{ "--card-accent": topic.color } as CSSProperties}
          >
            <div className="topicbox__img" style={{ background: topic.color }}>
              <span
                className="topicbox__icon"
                aria-hidden="true"
                style={{
                  fontSize: "60px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "100%",
                  height: "100%",
                }}
              >
                {topic.icon}
              </span>
              <span className="pointer-events-none absolute bottom-2.5 left-3 max-w-[calc(100%-1.5rem)] truncate rounded-md bg-black/24 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white ring-1 ring-inset ring-white/20">
                {t.domains[topic.key]}
              </span>
            </div>
            <div className="topicbox__content">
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
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
