"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  Clock,
  FileText,
  GraduationCap,
  Layers,
  PlayCircle,
  Sparkles,
} from "lucide-react";
import {
  COURSE_TRACKS,
  getCourseAccentKey,
  SPORTNOTES_COURSES,
  type SportNotesCourse,
  type SportNotesCourseTrack,
} from "@/data/courses";
import { getSubjectAccentClasses } from "@/components/subjectCatalog";
import { useAuth } from "@/components/auth/auth-context";
import { DiscordCommunityCard } from "@/components/community/DiscordCommunityCard";
import {
  getProductBySlug,
  hasCourseAccess,
  hasFullBundleAccess,
  SPORTNOTES_PRODUCTS,
} from "@/lib/pricing";
import { WAITLIST_DEMAND_ITEMS } from "@/data/waitlist-items";
import { CourseInterestButton } from "./CourseInterestButton";
import { MaturaCoursesFaq } from "./MaturaCoursesFaq";

const COURSE_CTA_BG: Record<string, string> = {
  biologia: "#2e7d32",
  chemia: "#6a1b9a",
  anatomia: "#3a5062",
  fizjologia: "#c62828",
  biochemia: "#047857",
  fizyka: "#0284c7",
  matematyka: "#d97706",
  informatyka: "#4f46e5",
};

function AvailableCourseCard({
  course,
  owned,
}: {
  course: SportNotesCourse;
  owned: boolean;
}) {
  const accentKey = getCourseAccentKey(course);
  const accent = getSubjectAccentClasses(accentKey);
  const ctaBg = COURSE_CTA_BG[accentKey] ?? accent.color;
  const product = getProductBySlug(course.slug);
  const lessonCount = course.modules.reduce(
    (sum, m) => sum + m.lessons.length,
    0,
  );
  const freeCount = course.modules.reduce(
    (sum, m) => sum + m.lessons.filter((l) => l.isFreePreview).length,
    0,
  );
  const previewPct =
    lessonCount > 0 ? Math.round((freeCount / lessonCount) * 100) : 0;
  const isMaturaTrack = course.track === "matura-cke";

  return (
    <article
      style={{ "--card-accent": accent.color } as CSSProperties}
      data-testid={`available-course-card-${course.slug}`}
      className="course-card group flex h-full min-w-0 flex-col justify-between overflow-hidden rounded-xl border border-slate-300/90 bg-white shadow-[0_2px_10px_rgba(15,23,42,0.05)] transition-all duration-200 hover:-translate-y-0.5 dark:border-[#222227] dark:bg-[#09090B] dark:shadow-none"
    >
      {/* Track Differentiation Header Strip + Day-One Colored Discipline Banner */}
      <div
        className="relative flex flex-col border-b border-black/10 dark:border-white/10"
        style={{ background: accent.color }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 bg-black/22 px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-white backdrop-blur-[2px]">
          <span className="whitespace-nowrap">
            {isMaturaTrack ? "ŚCIEŻKA MATURALNA CKE 1:1" : "KURS SPECJALISTYCZNY"}
          </span>
          {owned ? (
            <span className="whitespace-nowrap rounded-md bg-emerald-500/85 px-2 py-0.5 text-[10px] font-bold text-white ring-1 ring-inset ring-white/30">
              Pełny dostęp ✓
            </span>
          ) : (
            freeCount > 0 && (
              <span className="whitespace-nowrap rounded-md bg-white/18 px-2 py-0.5 text-[10px] font-semibold text-white ring-1 ring-inset ring-white/25">
                Darmowy Moduł 1
              </span>
            )
          )}
        </div>
        <div className="relative flex h-[112px] w-full items-center justify-center">
          <span
            className="text-[52px] leading-none transition-transform duration-200 group-hover:scale-105"
            aria-hidden="true"
          >
            {accent.icon}
          </span>
          <span className="pointer-events-none absolute bottom-2.5 left-3 max-w-[calc(100%-1.5rem)] truncate rounded-md bg-black/24 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white ring-1 ring-inset ring-white/20">
            {course.categoryLabel}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div className="min-w-0">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wider">
            <span
              className={`truncate whitespace-nowrap rounded-lg border px-2.5 py-0.5 ${accent.pillClass}`}
            >
              {course.categoryLabel}
            </span>
            {owned ? (
              <span className="whitespace-nowrap rounded-lg border border-emerald-300/80 bg-emerald-50 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-900 dark:border-emerald-700/60 dark:bg-emerald-950/35 dark:text-emerald-200">
                Odblokowany ✓
              </span>
            ) : (
              <span className="whitespace-nowrap rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[10px] text-slate-700 dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-300">
                {product ? `${product.pricePln} zł · Moduł 1 gratis` : course.level}
              </span>
            )}
          </div>

          <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-zinc-100">
            <Link
              href={`/kursy/${course.slug}`}
              className="focus-ring rounded-sm transition-colors hover:text-[var(--card-accent)]"
            >
              {course.title}
            </Link>
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
            {course.subtitle}
          </p>

          {course.supportedFormulas && course.supportedFormulas.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {course.modules.length >= 10 && (
                <span className="whitespace-nowrap rounded-lg border border-emerald-300/80 bg-emerald-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-900 dark:border-emerald-800/70 dark:bg-emerald-950/35 dark:text-emerald-200">
                  100% wymagań CKE (Formuła 2023 i 2015)
                </span>
              )}
              {course.supportedFormulas.map((f) => (
                <span
                  key={f}
                  className="whitespace-nowrap rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[10px] font-medium text-slate-700 dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-300"
                >
                  {f === "2023" ? "Formuła 2023" : "Formuła 2015"}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="mt-auto border-t border-slate-200/80 pt-4 dark:border-[#222227]">
          <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-600 dark:text-zinc-400">
            <span className="inline-flex items-center gap-1 font-medium text-slate-800 dark:text-zinc-200">
              <Layers className="size-3.5 shrink-0 text-slate-500 dark:text-zinc-400" aria-hidden="true" />
              {course.modules.length} modułów • {lessonCount} lekcji
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="size-3.5 shrink-0" aria-hidden="true" />
              {course.duration}
            </span>
            {freeCount > 0 && (
              <span className="inline-flex items-center gap-1 font-medium text-slate-700 dark:text-zinc-300">
                <PlayCircle className="size-3.5 shrink-0 text-slate-500 dark:text-zinc-400" aria-hidden="true" />
                {freeCount} otwarte lekcje
              </span>
            )}
          </div>

          <div className="mb-4 rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-[#222227] dark:bg-[#121215]">
            <div className="mb-1.5 flex items-center justify-between text-[11px] font-medium text-slate-600 dark:text-zinc-400">
              <span>Postęp startowy ścieżki</span>
              <span className="font-mono text-slate-800 dark:text-zinc-200">
                {freeCount}/{lessonCount} lekcji
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-zinc-800">
              <div
                className="h-full rounded-full transition-[width] duration-300"
                style={{
                  width: `${Math.max(14, previewPct)}%`,
                  background: accent.color,
                }}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <Link
              href={`/kursy/${course.slug}`}
              className="focus-ring inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold text-white shadow-xs transition-opacity hover:opacity-90"
              style={{ background: ctaBg }}
            >
              <span>{owned ? "Kontynuuj naukę" : "Rozpocznij za darmo"}</span>
              <span aria-hidden="true">→</span>
            </Link>
            {course.examSheetHubPath && (
              <Link
                href={course.examSheetHubPath}
                className="focus-ring inline-flex min-h-[42px] items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300/80 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50 hover:text-slate-950 dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
              >
                <FileText className="size-3.5 shrink-0" aria-hidden="true" />
                <span>Arkusze 1:1</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

function UpcomingCourseCard({ course }: { course: SportNotesCourse }) {
  const accentKey = getCourseAccentKey(course);
  const accent = getSubjectAccentClasses(accentKey);
  const isMaturaTrack = course.track === "matura-cke";
  const scopeItems = course.plannedScope?.slice(0, 2) ?? [];

  return (
    <article
      data-testid={`upcoming-course-card-${course.slug}`}
      className="flex h-full min-w-0 flex-col justify-between overflow-hidden rounded-xl border border-slate-200/90 bg-slate-50/90 opacity-85 transition-opacity hover:opacity-100 dark:border-zinc-800/90 dark:bg-zinc-950/75"
    >
      {/* Muted grayscale header & tile */}
      <div className="relative flex flex-col border-b border-slate-200/80 bg-slate-200/75 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-900/10 px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-slate-700 dark:bg-black/35 dark:text-zinc-300">
          <span className="whitespace-nowrap">
            {isMaturaTrack ? "PLANOWANY KURS MATURALNY" : "PLANOWANY KURS SPECJALISTYCZNY"}
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-slate-400/50 bg-white/85 px-2.5 py-0.5 text-[10px] font-semibold text-slate-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
            <Clock className="size-3 shrink-0" aria-hidden="true" />
            Dostępne w przyszłości
          </span>
        </div>

        <div className="flex items-center gap-3.5 px-5 py-4">
          <div
            className="flex size-12 shrink-0 items-center justify-center rounded-xl text-2xl grayscale-[0.75] opacity-80 shadow-xs"
            style={{ background: accent.color }}
            aria-hidden="true"
          >
            {accent.icon}
          </div>
          <div className="min-w-0">
            <span className="inline-block rounded-md border border-slate-300/80 bg-white/80 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400">
              {course.categoryLabel}
            </span>
            <p className="mt-1 font-mono text-[11px] text-slate-500 dark:text-zinc-400">
              {course.duration}
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div className="min-w-0">
          <h3 className="text-lg font-bold tracking-tight text-slate-800 dark:text-zinc-200">
            {course.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
            {course.subtitle}
          </p>

          {scopeItems.length > 0 && (
            <ul className="mt-3 space-y-1.5 border-t border-slate-200/80 pt-3 dark:border-zinc-800">
              {scopeItems.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs text-slate-600 dark:text-zinc-400"
                >
                  <CheckCircle2
                    className="mt-0.5 size-3.5 shrink-0 text-slate-400 dark:text-zinc-500"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-auto border-t border-slate-200/80 pt-4 dark:border-zinc-800">
          <CourseInterestButton
            courseSlug={course.slug}
            courseTitle={course.title}
          />
        </div>
      </div>
    </article>
  );
}

export function CoursesCatalogView() {
  const { user, activeCourses } = useAuth();
  const [selectedTrack, setSelectedTrack] = useState<
    "all" | SportNotesCourseTrack
  >("all");
  const bundleProduct = SPORTNOTES_PRODUCTS["pakiet-biologia-chemia"];
  const ownsBundle = hasFullBundleAccess(user, activeCourses);
  const basicMaturaWaitlist = WAITLIST_DEMAND_ITEMS.find(
    (item) => item.slug === "pakiet-matura-podstawowa",
  );

  const filteredCourses = useMemo(
    () =>
      selectedTrack === "all"
        ? SPORTNOTES_COURSES
        : SPORTNOTES_COURSES.filter((c) => c.track === selectedTrack),
    [selectedTrack],
  );

  const availableCourses = useMemo(
    () => filteredCourses.filter((c) => c.availability === "available"),
    [filteredCourses],
  );

  const upcomingCourses = useMemo(
    () => filteredCourses.filter((c) => c.availability === "coming_soon"),
    [filteredCourses],
  );

  return (
    <div className="l-container pb-16 sm:pb-24 pt-[max(2.25rem,calc(env(safe-area-inset-top)+1rem))]">
      {/* Breadcrumb Navigation */}
      <nav aria-label="Okruszki" className="pb-4 text-sm">
        <ol className="flex min-w-0 flex-wrap items-center gap-1.5 text-zinc-500 dark:text-zinc-400">
          <li>
            <Link
              href="/"
              className="focus-ring rounded-sm hover:text-zinc-900 dark:hover:text-zinc-100"
            >
              Strona główna
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li
            aria-current="page"
            className="min-w-0 truncate font-medium text-zinc-800 dark:text-zinc-200"
          >
            Kursy i Szkolenia
          </li>
        </ol>
      </nav>

      {/* Hero Section */}
      <header className="mb-8 rounded-xl border border-slate-300/80 bg-white p-6 shadow-[0_2px_10px_rgba(15,23,42,0.04)] sm:p-8 dark:border-[#222227] dark:bg-[#09090B] dark:shadow-none">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-slate-700 dark:border-[#2a2a32] dark:bg-[#121216] dark:text-zinc-300">
            <GraduationCap className="size-3.5 shrink-0" aria-hidden="true" />
            SportNotes Training Ecosystem
          </div>
          <a
            href="#faq-matura"
            data-testid="formula-compat-badge"
            className="focus-ring inline-flex items-center gap-1.5 rounded-full border border-emerald-300/80 bg-emerald-50/80 px-3 py-1 text-[11px] font-semibold text-emerald-900 transition-colors hover:bg-emerald-100/80 dark:border-emerald-800/70 dark:bg-emerald-950/35 dark:text-emerald-200 dark:hover:bg-emerald-950/55"
          >
            <CheckCircle2 className="size-3.5 shrink-0" aria-hidden="true" />
            <span>Zgodne z Formułą 2015 i 2023 (CKE)</span>
          </a>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-zinc-100">
          SportNotes — Kursy i Szkolenia
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600 dark:text-zinc-400">
          Ustrukturyzowane ścieżki edukacyjne dla społeczności{" "}
          <strong className="font-semibold text-slate-900 dark:text-zinc-200">
            SportNotes
          </strong>
          : kompletne kursy maturalne CKE w modelu 1:1 (Biologia PR i Chemia PR
          — 100% wymagań) oraz planowane ścieżki, na które możesz już zgłosić
          zainteresowanie.
        </p>

        {/* Quick Ecosystem Links */}
        <div className="mt-5 flex flex-wrap gap-2 text-xs font-medium">
          <Link
            href="/theory"
            className="focus-ring inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300/80 bg-slate-50 px-4 py-1.5 text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-100 hover:text-slate-950 dark:border-[#222227] dark:bg-[#121215] dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
          >
            <BookOpen className="size-3.5 shrink-0" aria-hidden="true" />
            Przeglądaj darmowe podręczniki
          </Link>
          <Link
            href="/matura"
            className="focus-ring inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300/80 bg-slate-50 px-4 py-1.5 text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-100 hover:text-slate-950 dark:border-[#222227] dark:bg-[#121215] dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
          >
            <FileText className="size-3.5 shrink-0" aria-hidden="true" />
            Centrum Maturalne CKE 1:1
          </Link>
        </div>
      </header>

      {/* Track Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filtruj ścieżki kursów"
        className="mb-8 flex flex-wrap gap-2"
      >
        {COURSE_TRACKS.map((track) => {
          const active = selectedTrack === track.id;
          return (
            <button
              key={track.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedTrack(track.id)}
              className={`focus-ring min-h-[40px] rounded-lg border px-4 py-2 text-xs font-semibold transition-colors ${
                active
                  ? "border-slate-900 bg-slate-900 text-white shadow-xs dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950"
                  : "border-slate-300/80 bg-white text-slate-700 hover:border-slate-400 hover:text-slate-950 dark:border-[#222227] dark:bg-[#09090B] dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
              }`}
            >
              {track.label}
            </button>
          );
        })}
      </div>

      {/* Section 1: Available Now — Flagship 100% CKE Courses */}
      {availableCourses.length > 0 && (
        <section
          aria-labelledby="courses-available-heading"
          data-testid="courses-available-section"
          className={upcomingCourses.length > 0 ? "mb-12" : undefined}
        >
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
                Otwarte ścieżki • Moduł 1 za darmo + nagrania audio
              </p>
              <h2
                id="courses-available-heading"
                className="mt-1 text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-100"
              >
                Dostępne teraz — 100% wymagań CKE
              </h2>
            </div>
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-900 dark:border-emerald-800/70 dark:bg-emerald-950/35 dark:text-emerald-200">
              {availableCourses.length} pełne kursy (80 lekcji + audio)
            </span>
          </div>

          {/* Featured Bio + Chem 249 PLN Bundle Card */}
          <div
            data-testid="featured-bundle-card"
            className="mb-6 rounded-2xl border-2 border-emerald-600/75 bg-white p-5 shadow-[0_4px_18px_rgba(16,185,129,0.08)] sm:p-6 dark:border-emerald-500/60 dark:bg-[#09090B] dark:shadow-none"
          >
            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div className="min-w-0 flex-1">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-3 py-0.5 text-[10px] font-bold uppercase tracking-widest text-white">
                    <Sparkles className="size-3 shrink-0" aria-hidden="true" />
                    BESTSELLER MATURA 90%+
                  </span>
                  <span className="rounded-full border border-emerald-300/80 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-900 dark:border-emerald-700/60 dark:bg-emerald-950/40 dark:text-emerald-300">
                    {bundleProduct.savingsBadge}
                  </span>
                </div>

                <h3 className="text-xl font-bold tracking-tight text-slate-950 sm:text-2xl dark:text-zinc-50">
                  {bundleProduct.title}
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                  {bundleProduct.subtitle}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-700 dark:text-zinc-300">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <CheckCircle2 className="size-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    Biologia PR + Chemia PR (80 lekcji + audio)
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <CheckCircle2 className="size-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    Kanał #strefa-kursantow na Discordzie
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <CheckCircle2 className="size-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    Płatność jednorazowa BLIK, Apple Pay, Google Pay i Karta
                  </span>
                </div>
              </div>

              <div className="flex shrink-0 flex-col items-stretch gap-2.5 md:items-end">
                {ownsBundle ? (
                  <div
                    data-testid="bundle-owned-badge"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-emerald-500/45 bg-emerald-500/15 px-5 py-2.5 text-xs font-bold text-emerald-900 dark:text-emerald-200"
                  >
                    <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
                    <span>Masz pełny dostęp do Pakietu Biologia + Chemia PR ✓</span>
                  </div>
                ) : (
                  <>
                    <div className="flex items-baseline gap-2 md:justify-end">
                      <span className="text-3xl font-extrabold tracking-tight text-slate-950 dark:text-zinc-50">
                        {bundleProduct.pricePln} zł
                      </span>
                      <span className="text-sm font-medium text-slate-400 line-through">
                        {bundleProduct.compareAtPricePln} zł
                      </span>
                    </div>
                    <Link
                      href="/platnosc?product=pakiet-biologia-chemia"
                      data-testid="bundle-cta-btn"
                      className="focus-ring inline-flex min-h-[44px] items-center justify-center rounded-full bg-emerald-600 px-6 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-emerald-700 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400"
                    >
                      Odblokuj pakiet — 249 zł →
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {availableCourses.map((course) => (
              <AvailableCourseCard
                key={course.id}
                course={course}
                owned={hasCourseAccess(course.slug, user, activeCourses)}
              />
            ))}
          </div>
        </section>
      )}

      {/* Section 2: Grayed-Out Upcoming Courses with Interest Tracker */}
      {upcomingCourses.length > 0 && (
        <section
          aria-labelledby="courses-upcoming-heading"
          data-testid="courses-upcoming-section"
        >
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                Plan wydawniczy • Zgłoś zapotrzebowanie
              </p>
              <h2
                id="courses-upcoming-heading"
                className="mt-1 text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-100"
              >
                Planowane kursy — dostępne w przyszłości
              </h2>
            </div>
            <span className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-[11px] font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
              {upcomingCourses.length} ścieżek w przygotowaniu
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {upcomingCourses.map((course) => (
              <UpcomingCourseCard key={course.id} course={course} />
            ))}
          </div>

          {basicMaturaWaitlist && (
            <article
              id="waitlist-matura-podstawowa"
              data-testid="waitlist-matura-podstawowa-card"
              className="mt-6 flex flex-col justify-between gap-5 rounded-2xl border border-slate-200/90 bg-slate-50/90 p-5 sm:p-6 md:flex-row md:items-center dark:border-zinc-800/90 dark:bg-zinc-950/75"
            >
              <div className="min-w-0 flex-1">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-300/80 bg-white px-3 py-0.5 text-[11px] font-semibold text-slate-700 dark:border-zinc-700 dark:bg-[#121215] dark:text-zinc-300">
                  <Clock className="size-3 shrink-0" aria-hidden="true" />
                  <span>{basicMaturaWaitlist.badge}</span>
                </span>
                <h3 className="mt-2.5 text-lg font-bold tracking-tight text-slate-900 dark:text-zinc-100">
                  {basicMaturaWaitlist.title}
                </h3>
                <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                  {basicMaturaWaitlist.subtitle}
                </p>
                {basicMaturaWaitlist.highlights && (
                  <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-slate-600 dark:text-zinc-400">
                    {basicMaturaWaitlist.highlights.map((h) => (
                      <li key={h} className="inline-flex items-center gap-1.5">
                        <CheckCircle2
                          className="size-3.5 shrink-0 text-slate-400 dark:text-zinc-500"
                          aria-hidden="true"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="w-full shrink-0 md:w-72">
                <CourseInterestButton
                  courseSlug={basicMaturaWaitlist.slug}
                  courseTitle={basicMaturaWaitlist.title}
                  idleLabel="Zapisz się na listę oczekujących"
                  savedLabel="Zapisano zainteresowanie ✓"
                />
              </div>
            </article>
          )}

          <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-dashed border-zinc-300 bg-zinc-50/60 px-4 py-3 text-xs leading-relaxed text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-400">
            <Sparkles
              className="mt-0.5 size-4 shrink-0 text-zinc-500 dark:text-zinc-400"
              aria-hidden="true"
            />
            <p>
              <strong className="font-semibold text-zinc-800 dark:text-zinc-200">
                Kolejność premier ustalana przez uczniów:
              </strong>{" "}
              kliknij „Zgłoś zainteresowanie” przy wybranym kursie, aby zapisać
              się na listę powiadomień i przyspieszyć jego publikację.
            </p>
          </div>
        </section>
      )}

      {/* Formula 2015 / 2023 & Pricing Collapsible FAQ */}
      <MaturaCoursesFaq />

      {/* Discord Matura 90%+ Community Funnel */}
      <div className="mt-8">
        <DiscordCommunityCard />
      </div>
    </div>
  );
}
