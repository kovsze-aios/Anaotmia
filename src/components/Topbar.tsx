"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { SidebarDrawer } from "./Sidebar";
import { useTheme } from "@/hooks/useTheme";
import { GlobalSearch } from "./GlobalSearch";
import { Sun, Moon, Box, BookOpen, FileText, GraduationCap } from "lucide-react";
import type { SidebarNavigation } from "@/server/models";
import { useI18n } from "@/i18n";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useAuth } from "./auth/auth-context";
import { BrandLogo } from "./BrandLogo";

export function Topbar({ navigation }: { navigation: SidebarNavigation }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { dark, toggleTheme } = useTheme();
  const { t, locale } = useI18n();
  const { user, openAuthModal } = useAuth();
  const pathname = usePathname();
  const firstName = user?.imie?.trim().split(/\s+/)[0] || "Konto";
  const initial = firstName.charAt(0).toUpperCase() || "S";

  const onAtlas = pathname === "/" || pathname.startsWith("/atlas");
  const onTheory = pathname.startsWith("/theory");
  const onMatura = pathname.startsWith("/matura");
  const onBooks = pathname.startsWith("/ksiazki");
  const onCourses = pathname.startsWith("/kursy");
  const maturaLabel = locale === "pl" ? "Matura CKE" : "CKE Exams";

  return (
    <>
      <div className="l-topbar">
        <div className="l-topbar-container">
          <button
            className="topbar-hamburger focus-ring"
            onClick={() => setDrawerOpen(true)}
            aria-label={t.topbar.openMenu}
          >
            <span className="topbar-hamburger__line" />
            <span className="topbar-hamburger__line" />
            <span className="topbar-hamburger__line" />
          </button>

          {/* Hidden below 640px so the search field gets its width back — see
              the rule in globals.css. A Tailwind `max-sm:hidden` cannot do it:
              utilities live in a cascade layer and lose to the unlayered
              `.l-topbar-container .logo` rule regardless of specificity. */}
          <Link
            href="/"
            className="logo focus-ring rounded-sm"
            aria-label="SportNotes — Strona główna"
          >
            <BrandLogo size={30} />
          </Link>

          <nav className="topbar-nav" aria-label={t.topbar.mainNav}>
            <Link
              href="/"
              className={`topbar-nav__link focus-ring ${onAtlas ? "is-active" : ""}`}
              aria-current={onAtlas ? "page" : undefined}
            >
              <Box className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.nav.atlas}</span>
            </Link>
            <Link
              href="/theory"
              className={`topbar-nav__link focus-ring ${onTheory ? "is-active" : ""}`}
              aria-current={onTheory ? "page" : undefined}
            >
              <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.nav.textbook}</span>
            </Link>
            <Link
              href="/matura"
              className={`topbar-nav__link focus-ring ${onMatura ? "is-active" : ""}`}
              aria-current={onMatura ? "page" : undefined}
            >
              <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{maturaLabel}</span>
            </Link>
            <Link
              href="/ksiazki"
              className={`topbar-nav__link focus-ring ${onBooks ? "is-active" : ""}`}
              aria-current={onBooks ? "page" : undefined}
            >
              <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Podręczniki PDF</span>
            </Link>
            <span
              aria-hidden="true"
              className="mx-1 h-4 w-px shrink-0 bg-slate-200 dark:bg-zinc-800"
            />
            <Link
              href="/kursy"
              className={`topbar-nav__link topbar-nav__link--courses focus-ring ${onCourses ? "is-active" : ""}`}
              aria-current={onCourses ? "page" : undefined}
            >
              <GraduationCap className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.nav.courses}</span>
            </Link>
          </nav>

          <div className="ml-auto flex min-w-0 flex-1 items-center justify-end gap-1.5 sm:flex-none sm:gap-2">
            <GlobalSearch />
            <LanguageSwitcher />
            {/* The "buy me a coffee" pill used to sit here. Support belongs in
                the footer: in the topbar it competed with search, language and
                the theme toggle for the width that the search field needs on
                small screens. See `DonateButton`. */}

            <button
              onClick={toggleTheme}
              className="relative inline-flex h-7 w-14 shrink-0 items-center rounded-full bg-zinc-200 dark:bg-zinc-800 p-1 cursor-pointer transition-colors duration-300 focus-ring"
              aria-label={t.topbar.toggleTheme}
            >
              {/* Icons Layer */}
              <div className="flex w-full justify-between px-0.5 text-zinc-400 dark:text-zinc-500 z-10 pointer-events-none">
                <Sun className={`h-3.5 w-3.5 transition-colors duration-300 ${!dark ? 'text-zinc-900' : 'text-zinc-600'}`} />
                <Moon className={`h-3.5 w-3.5 transition-colors duration-300 ${dark ? 'text-zinc-100' : 'text-zinc-400'}`} />
              </div>

              {/* Smooth Sliding Circle */}
              <span
                className={`absolute left-1 top-1 h-5 w-5 rounded-full bg-white dark:bg-zinc-950 shadow-sm transition-transform duration-300 ease-in-out transform ${
                  dark ? 'translate-x-7' : 'translate-x-0'
                }`}
              />
            </button>

            {user ? (
              <Link
                href="/konto"
                data-testid="topbar-user-pill"
                className="topbar-user-pill focus-ring"
                aria-label={`Moje konto (${firstName})`}
              >
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-[11px] font-bold text-white">
                  {initial}
                </span>
                <span className="hidden max-w-[84px] truncate sm:inline">
                  {firstName}
                </span>
              </Link>
            ) : (
              <button
                type="button"
                data-testid="topbar-login-btn"
                onClick={() => openAuthModal({ tab: "login" })}
                className="topbar-auth-btn focus-ring"
              >
                Zaloguj się
              </button>
            )}
          </div>
        </div>
      </div>

      <SidebarDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        navigation={navigation}
      />
    </>
  );
}
