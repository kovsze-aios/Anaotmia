"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { NavDomain } from "@/server/models";
import { MonochromeIcon } from "./ui/MonochromeIcon";

interface ChapterNavProps {
  domains: NavDomain[];
  activeSection: string | null;
  onSectionSelect: (domainId: string, sectionId: string) => void;
  basePath?: string;
}

const MATURA_SUBJECTS = new Set(["biologia", "chemia", "fizyka", "matematyka"]);

export function ChapterNav({
  domains,
  activeSection,
  onSectionSelect,
  basePath,
}: ChapterNavProps) {
  const [expandedDomains, setExpandedDomains] = useState<Set<string>>(
    new Set(domains.length > 0 ? [domains[0].id] : []),
  );

  useEffect(() => {
    const syncDomainFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const domainParam = params.get("domain");
      if (!domainParam) return;
      const matched =
        domains.find((d) => d.id === domainParam) ??
        domains.find((d) => d.subchapters?.some((sub) => sub.id === domainParam));
      if (!matched) return;
      setExpandedDomains((prev) => {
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

  const toggleDomain = (id: string) => {
    setExpandedDomains((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  if (domains.length === 0) {
    return (
      <div className="chapter-nav-empty">
        <p>No domains loaded yet.</p>
        <p className="text-sm text-muted-foreground">
          Content coming soon.
        </p>
      </div>
    );
  }

  const normalizedSlug = (basePath ?? "")
    .replace(/^\/theory\//, "")
    .replace(/-matura-(?:2015|2023)$/, "");
  const isMaturaSubject = MATURA_SUBJECTS.has(normalizedSlug);
  const maturaLandingPath = normalizedSlug ? `/theory/${normalizedSlug}` : "";

  return (
    <nav className="chapter-nav">
      {domains.map((domain) => (
        <div key={domain.id} className="chapter-nav__domain">
          <button
            className={`chapter-nav__domain-title focus-ring ${
              expandedDomains.has(domain.id)
                ? "chapter-nav__domain-title--expanded"
                : ""
            }`}
            onClick={() => toggleDomain(domain.id)}
            aria-expanded={expandedDomains.has(domain.id)}
          >
            <span className="flex min-w-0 items-center gap-1.5">
              <MonochromeIcon
                icon={domain.icon}
                className="chapter-nav__icon size-3.5 shrink-0 text-zinc-500 dark:text-zinc-400"
              />
              <span className="truncate">{domain.shortTitle}</span>
            </span>
            <span className="chapter-nav__chevron" aria-hidden="true">
              {expandedDomains.has(domain.id) ? "▾" : "▸"}
            </span>
          </button>

          {expandedDomains.has(domain.id) && (
            <div className="chapter-nav__sections">
              {domain.subchapters && domain.subchapters.length > 0 ? (
                domain.subchapters.map((sub) => (
                  <div key={sub.id} className="mb-2 last:mb-0">
                    <div className="px-2 pt-2 pb-1 text-[10px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      {sub.title}
                    </div>
                    {sub.sections.map((section) => (
                      <button
                        key={section.id}
                        className={`chapter-nav__section flex items-center justify-between gap-2 focus-ring ${
                          activeSection === section.id
                            ? "chapter-nav__section--active"
                            : ""
                        }`}
                        onClick={() => onSectionSelect(domain.id, section.id)}
                      >
                        <span className="text-left leading-snug break-words">{section.title}</span>
                      </button>
                    ))}
                  </div>
                ))
              ) : (
                domain.sections.map((section) => (
                  <button
                    key={section.id}
                    className={`chapter-nav__section flex items-center justify-between gap-2 focus-ring ${
                      activeSection === section.id
                        ? "chapter-nav__section--active"
                        : ""
                    }`}
                    onClick={() => onSectionSelect(domain.id, section.id)}
                  >
                    <span className="text-left leading-snug break-words">{section.title}</span>
                  </button>
                ))
              )}
            </div>
          )}
        </div>
      ))}

      {isMaturaSubject && maturaLandingPath && (
        <div className="mt-4 border-t border-zinc-200 px-3 pt-4 dark:border-zinc-800">
          <p className="pb-2 text-[11px] font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            Matura
          </p>
          <div className="flex flex-col gap-1">
            <Link
              href={`${maturaLandingPath}?formula=2023#sekcja-matura`}
              className="rounded-md px-2 py-1.5 text-xs text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 focus-ring dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
            >
              Formuła 2023 (Nowa matura)
            </Link>
            <Link
              href={`${maturaLandingPath}?formula=2015#sekcja-matura`}
              className="rounded-md px-2 py-1.5 text-xs text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 focus-ring dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
            >
              Formuła 2015
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

