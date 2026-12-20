"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { useEffect, useState } from "react";

import type { NavDomain } from "@/server/models";
import { InlineSupportBar } from "./InlineSupportBar";
import { CkeExamSheetsRepositoryView } from "./matura/CkeExamTasksSection";
import { MaturaComingSoonCard } from "./matura/MaturaComingSoonCard";
import { getSubjectAccentClasses } from "./subjectCatalog";

export interface TheorySubjectLandingProps {
  /** Route the chapters live under, e.g. `/theory/biologia`. */
  basePath: string;
  heading: string;
  intro: React.ReactNode;
  /** Sentence introducing the grid. */
  domainsLabel: string;
  /** Heading over the grid. Anatomy names its exam scope specifically. */
  scopeHeading?: string;
  /** Nav projection only — chapter content never travels with it. */
  domains: NavDomain[];
}

const MATURA_SUBJECTS = new Set(["biologia", "chemia", "fizyka", "matematyka", "informatyka"]);
const LIVE_CKE_SUBJECTS = new Set(["biologia", "chemia"]);

export function TheorySubjectLanding({
  basePath,
  heading,
  intro,
  domainsLabel,
  scopeHeading = "Zakres Materiału",
  domains,
}: TheorySubjectLandingProps) {
  const [expandedDomainIds, setExpandedDomainIds] = useState<Set<string>>(
    () => new Set(),
  );

  const visibleDomains = domains.filter((d) => d.sections.length > 0);
  const rawSlug = basePath.split("/").filter(Boolean).pop() ?? "";
  const subjectSlug = rawSlug.replace(/-matura-(?:2015|2023)$/, "");
  const isMaturaSubject = MATURA_SUBJECTS.has(subjectSlug);
  const subjectAccent = getSubjectAccentClasses(subjectSlug);

  useEffect(() => {
    const syncDomainFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const domainParam = params.get("domain");
      if (!domainParam) return;
      const matched =
        domains.find((d) => d.id === domainParam) ??
        domains.find((d) => d.subchapters?.some((sub) => sub.id === domainParam));
      if (!matched) return;
      setExpandedDomainIds((prev) => {
        if (prev.has(matched.id)) return prev;
        const next = new Set(prev);
        next.add(matched.id);
        return next;
      });
    };

    syncDomainFromUrl();
    window.addEventListener("popstate", syncDomainFromUrl);
    return () => window.removeEventListener("popstate", syncDomainFromUrl);
  }, [domains]);

  const toggleDomain = (domainId: string) => {
    setExpandedDomainIds((prev) => {
      const next = new Set(prev);
      if (next.has(domainId)) {
        next.delete(domainId);
      } else {
        next.add(domainId);
      }
      return next;
    });
  };

  return (
    <div
      className="textbook-welcome w-full max-w-full min-w-0 box-border"
      style={{ "--card-accent": subjectAccent.color } as CSSProperties}
    >
      <h1>{heading}</h1>
      <p>{intro}</p>

      <div className="textbook-welcome__exam w-full max-w-full min-w-0 box-border">
        <h2 className="inline-flex w-fit max-w-full items-center rounded-lg border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-slate-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200">
          {scopeHeading}
        </h2>
        <p>{domainsLabel}</p>
        <div className="textbook-welcome__domain-grid grid w-full max-w-full min-w-0 box-border grid-cols-1 gap-3 sm:grid-cols-2">
          {visibleDomains.map((domain) => {
            const isExpanded = expandedDomainIds.has(domain.id);
            const hasSubchapters = Boolean(domain.subchapters && domain.subchapters.length > 0);
            return (
              <div
                key={domain.id}
                className={
                  isExpanded
                    ? "min-w-0 w-full max-w-full box-border sm:col-span-2"
                    : "flex h-full min-w-0 w-full max-w-full box-border flex-col"
                }
              >
                <button
                  type="button"
                  onClick={() => toggleDomain(domain.id)}
                  aria-expanded={isExpanded}
                  className={`textbook-welcome__domain-btn flex w-full max-w-full min-w-0 box-border items-center justify-between gap-2 text-left focus-ring ${
                    !isExpanded && !hasSubchapters ? "h-full" : ""
                  }`}
                >
                  <span className="flex min-w-0 flex-1 items-center gap-2.5 font-medium">
                    <span
                      className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-slate-200/90 bg-white text-lg leading-none shadow-2xs dark:border-[#2a2a32] dark:bg-[#18181d]"
                      aria-hidden="true"
                    >
                      {domain.icon || subjectAccent.icon}
                    </span>
                    <span className="min-w-0 flex-1 break-words leading-snug">
                      {domain.title}
                    </span>
                  </span>
                  <span className="flex shrink-0 items-center gap-1.5 text-xs text-slate-500 dark:text-zinc-400">
                    <span className="rounded-lg border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium tabular-nums text-slate-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
                      {domain.sections.length}
                    </span>
                    <span aria-hidden="true">{isExpanded ? "▾" : "▸"}</span>
                  </span>
                </button>

                {!isExpanded && hasSubchapters && (
                  <div className="mt-1.5 flex flex-1 flex-wrap content-start gap-1.5 px-1">
                    {domain.subchapters!.map((sub) => {
                      const firstSection = sub.sections[0];
                      return firstSection ? (
                        <Link
                          key={sub.id}
                          href={`${basePath}/${firstSection.id}`}
                          className="focus-ring inline-flex max-w-full items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-950 dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
                        >
                          <span className="truncate">{sub.title}</span>
                          <span className="font-mono text-[10px] text-slate-400 dark:text-zinc-500">
                            ({sub.sections.length})
                          </span>
                        </Link>
                      ) : null;
                    })}
                  </div>
                )}

                {isExpanded && hasSubchapters ? (
                  <div className="mt-2 w-full max-w-full min-w-0 box-border space-y-4 overflow-hidden rounded-xl border border-slate-200 bg-slate-50/80 p-3 dark:border-[#222227] dark:bg-[#09090B]">
                    {domain.subchapters!.map((sub) => (
                      <div key={sub.id} className="min-w-0">
                        <div className="mb-1.5 flex items-center justify-between gap-2 border-b border-slate-200/80 px-1 pb-1 dark:border-zinc-800">
                          <span className="text-xs font-semibold text-slate-800 dark:text-zinc-200">
                            {sub.title}
                          </span>
                          <span className="rounded-md border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[10px] text-slate-500 dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-400">
                            {sub.sections.length}
                          </span>
                        </div>
                        <ul className="space-y-1">
                          {sub.sections.map((section, idx) => (
                            <li key={section.id} className="min-w-0 max-w-full">
                              <Link
                                href={`${basePath}/${section.id}`}
                                className="flex min-w-0 max-w-full items-start gap-2 rounded-lg px-2.5 py-1.5 text-xs leading-relaxed text-slate-700 transition-colors hover:bg-slate-200/70 hover:text-slate-950 focus-ring dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                              >
                                <span className="shrink-0 font-mono text-slate-400 dark:text-zinc-500">
                                  {idx + 1}.
                                </span>
                                <span className="min-w-0 flex-1 break-words">
                                  {section.title}
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : (
                  isExpanded && (
                    <ul className="mt-2 w-full max-w-full min-w-0 box-border space-y-1 overflow-hidden rounded-xl border border-slate-200 bg-slate-50/80 p-2.5 dark:border-[#222227] dark:bg-[#09090B]">
                      {domain.sections.map((section, idx) => (
                        <li key={section.id} className="min-w-0 max-w-full">
                          <Link
                            href={`${basePath}/${section.id}`}
                            className="flex min-w-0 max-w-full items-start gap-2 rounded-lg px-2.5 py-2 text-xs leading-relaxed text-slate-700 transition-colors hover:bg-slate-200/70 hover:text-slate-950 focus-ring dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                          >
                            <span className="shrink-0 font-mono text-slate-400 dark:text-zinc-500">
                              {idx + 1}.
                            </span>
                            <span className="min-w-0 flex-1 break-words">
                              {section.title}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )
                )}
              </div>
            );
          })}
        </div>
      </div>

      <p className="text-sm text-muted-foreground">
        System oparty na metodzie aktywnego przypominania (<em>Active Recall</em>) — kliknij na
        pytanie w tekście, aby odsłonić oficjalny klucz odpowiedzi.
      </p>

      <InlineSupportBar placement="theory" variant="coffee" />

      {isMaturaSubject && (
        <>
          <hr className="my-10 border-t border-slate-200 dark:border-[#222227]" />
          <section
            id="sekcja-matura"
            aria-labelledby="matura-section-heading"
            className="w-full max-w-full min-w-0 box-border"
          >
            <div className="mb-4">
              <h2
                id="matura-section-heading"
                className="text-xl font-bold tracking-tight text-slate-900 dark:text-zinc-100"
              >
                Matura
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-zinc-400">
                {LIVE_CKE_SUBJECTS.has(subjectSlug)
                  ? "Arkusze CKE z poprzednich lat (2015–2024) z oryginalnymi stronami PDF i naniesionymi rozwiązaniami."
                  : "Arkusze CKE 1:1 z tego przedmiotu są obecnie w przygotowaniu — poniżej znajdziesz dostępny podręcznik OER."}
              </p>
            </div>
            {LIVE_CKE_SUBJECTS.has(subjectSlug) ? (
              <CkeExamSheetsRepositoryView subject={subjectSlug} />
            ) : (
              <MaturaComingSoonCard
                subjectSlug={subjectSlug as "fizyka" | "matematyka" | "informatyka"}
                subjectTitle={
                  subjectSlug === "fizyka"
                    ? "Fizyka"
                    : subjectSlug === "matematyka"
                      ? "Matematyka"
                      : "Informatyka"
                }
                levelLabel={
                  subjectSlug === "matematyka"
                    ? "Poziom Podstawowy i Rozszerzony • Formuła 2023 i 2015"
                    : "Poziom Rozszerzony • Formuła 2023 i 2015"
                }
                theoryHref={basePath}
              />
            )}
          </section>
        </>
      )}
    </div>
  );
}

