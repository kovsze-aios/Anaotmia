"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { ChapterNav } from "./ChapterNav";
import type { NavDomain } from "@/server/models";
import { HIDE_SCROLLBAR } from "@/lib/utils";

interface TextbookLayoutProps {
  domains: NavDomain[];
  activeSection: string | null;
  onSectionSelect: (domainId: string, sectionId: string) => void;
  basePath?: string;
  children: React.ReactNode;
}

export function TextbookLayout({
  domains,
  activeSection,
  onSectionSelect,
  basePath,
  children,
}: TextbookLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!sidebarOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSidebarOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [sidebarOpen]);

  return (
    <div className="textbook-layout">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="textbook-overlay"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      {/* Scrollbar is hidden, not disabled — the panel still scrolls by wheel,
          touch and keyboard. A platform scrollbar reads as a bright stripe
          against the NOIR sidebar. */}
      <aside
        className={`textbook-sidebar ${HIDE_SCROLLBAR} overscroll-contain ${
          sidebarOpen ? "textbook-sidebar--open" : ""
        }`}
      >
        <div className="textbook-sidebar__header">
          <Link href="/" className="textbook-sidebar__home focus-ring rounded-sm">
            <span>←</span> Strona główna
          </Link>
          <h2>Podręcznik</h2>
          <button
            className="textbook-sidebar__close focus-ring inline-flex items-center justify-center rounded-sm"
            onClick={() => setSidebarOpen(false)}
            aria-label="Zamknij pasek boczny"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>
        <ChapterNav
          domains={domains}
          activeSection={activeSection}
          basePath={basePath}
          onSectionSelect={(domainId, sectionId) => {
            onSectionSelect(domainId, sectionId);
            setSidebarOpen(false);
          }}
        />
      </aside>

      {/* Main content */}
      <main className="textbook-content">
        {/* Mobile toggle */}
        <button
          className="textbook-mobile-toggle focus-ring inline-flex items-center gap-2"
          onClick={() => setSidebarOpen(true)}
          aria-expanded={sidebarOpen}
        >
          <Menu className="size-4" aria-hidden="true" />
          <span>Menu</span>
        </button>

        {children}
      </main>
    </div>
  );
}
