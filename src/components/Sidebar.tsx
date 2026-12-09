"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { BookOpen, Box, FileText, GraduationCap, LogOut, User as UserIcon, X } from "lucide-react";

import type { SidebarNavigation } from "@/server/models";
import { useI18n } from "@/i18n";
import { HIDE_SCROLLBAR } from "@/lib/utils";
import { useAuth } from "./auth/auth-context";

/* ─── Accordion group ─── */
function AccordionGroup({
  label,
  icon,
  defaultExpanded = false,
  children,
}: {
  label: string;
  icon?: React.ReactNode;
  defaultExpanded?: boolean;
  children: React.ReactNode;
}) {
  const [expanded, setExpanded] = useState(defaultExpanded);

  return (
    <div className="sidebar-accordion">
      <button
        className="sidebar-accordion__trigger focus-ring"
        onClick={() => setExpanded(!expanded)}
        aria-expanded={expanded}
      >
        <span className="flex min-w-0 items-center gap-2">
          {icon}
          <span className="truncate">{label}</span>
        </span>
        <span className="sidebar-accordion__chevron" aria-hidden="true">
          {expanded ? "▲" : "▼"}
        </span>
      </button>
      {/* grid-template-rows animates height without a magic max-height cap,
          so long link lists can never get clipped. */}
      <div
        className={`sidebar-accordion__body ${expanded ? "sidebar-accordion__body--open" : ""}`}
        style={{ opacity: expanded ? 1 : 0 }}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="sidebar-accordion__inner">{children}</div>
        </div>
      </div>
    </div>
  );
}

/* ─── Mobile drawer ─── */
export function SidebarDrawer({
  open,
  onClose,
  navigation,
}: {
  open: boolean;
  onClose: () => void;
  /**
   * Built server-side by `getSidebarNavigation()`. Passing it in — rather than
   * deriving it from the textbook data here — is what keeps the multi-megabyte
   * repositories out of this client component's bundle.
   */
  navigation: SidebarNavigation;
}) {
  const {
    anatomy: anatomyLinks,
    physiology: physiologyLinks,
    biology: biologyLinks,
    chemistry: chemistryLinks,
    physics: physicsLinks = [],
    mathematics: mathematicsLinks = [],
    biochemistry: biochemistryLinks = [],
    neurobiology: neurobiologyLinks = [],
    pharmacology: pharmacologyLinks = [],
    informatics: informaticsLinks = [],
  } = navigation;

  const { t } = useI18n();
  const { user, openAuthModal, logout } = useAuth();
  const drawerRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      // Keep focus inside the drawer while it is open.
      if (e.key !== "Tab" || !drawerRef.current) return;
      const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`drawer-backdrop ${open ? "drawer-backdrop--visible" : ""}`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel — `inert` removes it (and its focusable links) from the a11y
          tree while closed, instead of aria-hidden which keeps them focusable. */}
      <aside
        ref={drawerRef}
        inert={!open}
        className={`mobile-drawer ${open ? "mobile-drawer--open" : ""}`}
      >
        <div className="mobile-drawer__header">
          <Link href="/" className="drawer-brand focus-ring rounded-sm" onClick={onClose}>
            {t.nav.brand}
          </Link>
          <button
            ref={closeButtonRef}
            className="mobile-drawer__close focus-ring inline-flex items-center justify-center rounded-sm"
            onClick={onClose}
            aria-label={t.sidebar.closeMenu}
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>
        <nav className={`mobile-drawer__nav ${HIDE_SCROLLBAR} overscroll-contain`}>
          {/* ─── Account Quick Access ─── */}
          <div className="px-4 pt-3 pb-2">
            {user ? (
              <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/90 p-2.5 dark:border-[#222227] dark:bg-[#121215]">
                <Link
                  href="/konto"
                  onClick={onClose}
                  className="focus-ring flex min-w-0 flex-1 items-center gap-2.5 rounded-lg"
                >
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white">
                    {user.imie.trim().charAt(0).toUpperCase() || "S"}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-xs font-bold text-slate-900 dark:text-zinc-100">
                      {user.imie}
                    </span>
                    <span className="block text-[10px] font-semibold text-emerald-700 dark:text-emerald-400">
                      Moje konto →
                    </span>
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    void logout();
                  }}
                  aria-label="Wyloguj się"
                  className="focus-ring inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:border-zinc-700 dark:bg-[#09090B] dark:text-zinc-300"
                >
                  <LogOut className="size-3.5" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  openAuthModal({ tab: "register" });
                }}
                className="focus-ring flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-3 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-zinc-100 dark:text-zinc-950"
              >
                <UserIcon className="size-3.5 shrink-0" aria-hidden="true" />
                <span>Zaloguj się / Załóż konto</span>
              </button>
            )}
          </div>

          <div className="mobile-drawer__divider" />

          {/* ─── Group 1: Free Reference Library ─── */}
          <div className="px-4 pt-3 pb-1 text-[10px] font-semibold tracking-widest uppercase text-slate-500 dark:text-zinc-400">
            BAZA WIEDZY (DARMOWA)
          </div>
          <Link href="/" className="drawer-link drawer-link--section focus-ring" onClick={onClose}>
            <Box className="inline-block w-4 h-4 mr-2 text-slate-600 dark:text-zinc-400" aria-hidden="true" /> {t.nav.atlas.toUpperCase()}
          </Link>
          <Link
            href="/theory"
            className="drawer-link drawer-link--section focus-ring"
            onClick={onClose}
          >
            <BookOpen className="inline-block w-4 h-4 mr-2 text-slate-600 dark:text-zinc-400" aria-hidden="true" /> {t.nav.textbook.toUpperCase()}
          </Link>
          <Link
            href="/matura"
            className="drawer-link drawer-link--section focus-ring"
            onClick={onClose}
          >
            <FileText className="inline-block w-4 h-4 mr-2 text-slate-600 dark:text-zinc-400" aria-hidden="true" /> ARKUSZE MATURALNE CKE
          </Link>

          <div className="mobile-drawer__divider" />

          {/* ─── Group 2: Guided Courses ─── */}
          <div className="px-4 pt-2 pb-1 text-[10px] font-semibold tracking-widest uppercase text-slate-500 dark:text-zinc-400">
            KURSY I ŚCIEŻKI NAUKI
          </div>
          <div className="px-4 py-1.5">
            <Link
              href="/kursy"
              className="focus-ring flex items-center gap-3 rounded-xl border border-slate-300/80 bg-slate-100/80 p-2.5 text-slate-900 transition-colors hover:bg-slate-200/70 dark:border-[#2a2a32] dark:bg-[#121216] dark:text-zinc-100 dark:hover:bg-[#18181d]"
              onClick={onClose}
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#3a5062] text-white shadow-xs dark:bg-zinc-100 dark:text-zinc-950">
                <GraduationCap className="size-4" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-zinc-100">
                  {t.nav.courses}
                </span>
                <span className="block truncate text-[11px] text-slate-600 dark:text-zinc-400">
                  Ścieżki maturalne i sportowe krok po kroku
                </span>
              </span>
            </Link>
          </div>

          <div className="mobile-drawer__divider" />

          {/* ─── ANATOMIA ─── */}
          <AccordionGroup label={t.sidebar.anatomy} icon={<span className="text-base leading-none" aria-hidden="true">🩺</span>} defaultExpanded={false}>
            {anatomyLinks.map((l) => (
              <Link key={l.label} href={l.href} className="drawer-link focus-ring" onClick={onClose}>
                {l.label}
              </Link>
            ))}
          </AccordionGroup>

          <div className="mobile-drawer__divider" />

          {/* ─── FIZJOLOGIA ─── */}
          <AccordionGroup label={t.sidebar.physiology} icon={<span className="text-base leading-none" aria-hidden="true">🫀</span>} defaultExpanded={false}>
            {physiologyLinks.map((l) => (
              <Link key={l.label} href={l.href} className="drawer-link focus-ring" onClick={onClose}>
                {l.label}
              </Link>
            ))}
          </AccordionGroup>

          <div className="mobile-drawer__divider" />

          {/* ─── BIOLOGIA ─── */}
          <AccordionGroup label={t.sidebar.biology} icon={<span className="text-base leading-none" aria-hidden="true">🌿</span>} defaultExpanded={false}>
            {biologyLinks.map((l) => (
              <Link key={l.label} href={l.href} className="drawer-link focus-ring" onClick={onClose}>
                {l.label}
              </Link>
            ))}
            <Link href="/matura/biologia" className="drawer-link flex items-center gap-2 focus-ring" onClick={onClose}>
              <span aria-hidden="true">📝</span>
              <span>{t.sidebar.examSheetsBiology}</span>
            </Link>
          </AccordionGroup>

          <div className="mobile-drawer__divider" />

          {/* ─── CHEMIA ─── */}
          <AccordionGroup label={t.sidebar.chemistry} icon={<span className="text-base leading-none" aria-hidden="true">🧪</span>} defaultExpanded={false}>
            {chemistryLinks.map((l) => (
              <Link key={l.label} href={l.href} className="drawer-link focus-ring" onClick={onClose}>
                {l.label}
              </Link>
            ))}
            <Link href="/matura/chemia" className="drawer-link flex items-center gap-2 focus-ring" onClick={onClose}>
              <span aria-hidden="true">📝</span>
              <span>{t.sidebar.examSheetsChemistry}</span>
            </Link>
          </AccordionGroup>

          <div className="mobile-drawer__divider" />
          <div className="px-4 py-1.5 text-[11px] font-semibold tracking-widest uppercase text-slate-500 dark:text-zinc-400">
            DZIAŁY AKADEMICKIE OER (STUDIA &amp; EXTRA)
          </div>

          <AccordionGroup label={t.sidebar.physics} icon={<span className="text-base leading-none" aria-hidden="true">⚡</span>} defaultExpanded={false}>
            <Link href="/theory/fizyka" className="drawer-link flex items-center gap-2 focus-ring" onClick={onClose}>
              <span aria-hidden="true">📘</span>
              <span>Przegląd działu Fizyka</span>
            </Link>
            {physicsLinks.map((l) => (
              <Link key={l.label} href={l.href} className="drawer-link focus-ring" onClick={onClose}>
                {l.label}
              </Link>
            ))}
          </AccordionGroup>

          <div className="mobile-drawer__divider" />

          <AccordionGroup label={t.sidebar.mathematics} icon={<span className="text-base leading-none" aria-hidden="true">📐</span>} defaultExpanded={false}>
            <Link href="/theory/matematyka" className="drawer-link flex items-center gap-2 focus-ring" onClick={onClose}>
              <span aria-hidden="true">📘</span>
              <span>Przegląd działu Matematyka i Statystyka</span>
            </Link>
            {mathematicsLinks.map((l) => (
              <Link key={l.label} href={l.href} className="drawer-link focus-ring" onClick={onClose}>
                {l.label}
              </Link>
            ))}
          </AccordionGroup>

          <div className="mobile-drawer__divider" />

          <AccordionGroup label={t.sidebar.biochemistry} icon={<span className="text-base leading-none" aria-hidden="true">🧬</span>} defaultExpanded={false}>
            <Link href="/theory/biochemia" className="drawer-link flex items-center gap-2 focus-ring" onClick={onClose}>
              <span aria-hidden="true">📘</span>
              <span>Przegląd działu Biochemia</span>
            </Link>
            {biochemistryLinks.map((l) => (
              <Link key={l.label} href={l.href} className="drawer-link focus-ring" onClick={onClose}>
                {l.label}
              </Link>
            ))}
          </AccordionGroup>

          <div className="mobile-drawer__divider" />

          <AccordionGroup label={t.sidebar.neurobiology} icon={<span className="text-base leading-none" aria-hidden="true">🧠</span>} defaultExpanded={false}>
            <Link href="/theory/neurobiologia" className="drawer-link flex items-center gap-2 focus-ring" onClick={onClose}>
              <span aria-hidden="true">📘</span>
              <span>Przegląd działu Neurobiologia</span>
            </Link>
            {neurobiologyLinks.map((l) => (
              <Link key={l.label} href={l.href} className="drawer-link focus-ring" onClick={onClose}>
                {l.label}
              </Link>
            ))}
          </AccordionGroup>

          <div className="mobile-drawer__divider" />

          <AccordionGroup label={t.sidebar.pharmacology} icon={<span className="text-base leading-none" aria-hidden="true">💊</span>} defaultExpanded={false}>
            <Link href="/theory/farmakologia" className="drawer-link flex items-center gap-2 focus-ring" onClick={onClose}>
              <span aria-hidden="true">📘</span>
              <span>Przegląd działu Farmakologia</span>
            </Link>
            {pharmacologyLinks.map((l) => (
              <Link key={l.label} href={l.href} className="drawer-link focus-ring" onClick={onClose}>
                {l.label}
              </Link>
            ))}
          </AccordionGroup>

          <div className="mobile-drawer__divider" />

          <AccordionGroup label={t.sidebar.informatics} icon={<span className="text-base leading-none" aria-hidden="true">💻</span>} defaultExpanded={false}>
            <Link href="/theory/informatyka" className="drawer-link flex items-center gap-2 focus-ring" onClick={onClose}>
              <span aria-hidden="true">📘</span>
              <span>Przegląd działu Informatyka</span>
            </Link>
            {informaticsLinks.map((l) => (
              <Link key={l.label} href={l.href} className="drawer-link focus-ring" onClick={onClose}>
                {l.label}
              </Link>
            ))}
          </AccordionGroup>
        </nav>
      </aside>
    </>
  );
}
