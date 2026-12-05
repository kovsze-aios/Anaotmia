"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  BookOpen,
  Clock,
  FileText,
  GraduationCap,
  Layers,
  PlayCircle,
  Sparkles,
} from "lucide-react";
import {
  COURSE_TRACKS,
  SPORTNOTES_COURSES,
  type SportNotesCourse,
  type SportNotesCourseTrack,
} from "@/data/courses";
import { getSubjectAccentClasses } from "@/components/subjectCatalog";

const COURSE_CTA_BG: Record<string, string> = {
  biologia: "#2e7d32",
  chemia: "#6a1b9a",
  anatomia: "#3a5062",
  fizjologia: "#c62828",
  biochemia: "#047857",
};

function getCourseAccentKey(course: SportNotesCourse): string {
  const s = `${course.slug} ${course.categoryLabel}`.toLowerCase();
  if (s.includes("biol")) return "biologia";
  if (s.includes("chem")) return "chemia";
  if (s.includes("fizjolog")) return "fizjologia";
  if (s.includes("biochem")) return "biochemia";
  if (s.includes("neuro")) return "neurobiologia";
  if (s.includes("farmak")) return "farmakologia";
  return "anatomia";
}

function CourseCard({ course }: { course: SportNotesCourse }) {
  const accentKey = getCourseAccentKey(course);
  const accent = getSubjectAccentClasses(accentKey);
  const ctaBg = COURSE_CTA_BG[accentKey] ?? accent.color;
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
      className="course-card group flex min-w-0 flex-col justify-between overflow-hidden rounded-xl border border-slate-300/90 bg-white shadow-[0_2px_10px_rgba(15,23,42,0.05)] transition-all duration-200 hover:-translate-y-0.5 dark:border-[#222227] dark:bg-[#09090B] dark:shadow-none"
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
          {freeCount > 0 && (
            <span className="whitespace-nowrap rounded-md bg-white/18 px-2 py-0.5 text-[10px] font-semibold text-white ring-1 ring-inset ring-white/25">
              Darmowy Moduł 1
            </span>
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
            <span className="whitespace-nowrap rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[10px] text-slate-600 dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-400">
              {course.level}
            </span>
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

        <div className="mt-6 border-t border-slate-200/80 pt-4 dark:border-[#222227]">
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
              <span>Rozpocznij kurs</span>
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

export function CoursesCatalogView() {
  const [selectedTrack, setSelectedTrack] = useState<
    "all" | SportNotesCourseTrack
  >("all");

  const maturaCourses = useMemo(
    () => SPORTNOTES_COURSES.filter((c) => c.track === "matura-cke"),
    [],
  );

  const sportCourses = useMemo(
    () => SPORTNOTES_COURSES.filter((c) => c.track === "sport-zdrowie"),
    [],
  );

  const showMatura = selectedTrack === "all" || selectedTrack === "matura-cke";
  const showSport =
    selectedTrack === "all" || selectedTrack === "sport-zdrowie";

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
        <div className="mb-3 inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-slate-700 dark:border-[#2a2a32] dark:bg-[#121216] dark:text-zinc-300">
          <GraduationCap className="size-3.5 shrink-0" aria-hidden="true" />
          SportNotes Training Ecosystem
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-zinc-100">
          SportNotes — Kursy i Szkolenia
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600 dark:text-zinc-400">
          Ustrukturyzowane ścieżki edukacyjne dla społeczności{" "}
          <strong className="font-semibold text-slate-900 dark:text-zinc-200">
            SportNotes
          </strong>
          : oddzielne plany maturalne CKE w modelu 1:1 oraz specjalistyczne
          moduły dla trenerów, fizjoterapeutów i studentów medycyny.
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

      {/* Track 1: Flagship Matura Courses */}
      {showMatura && (
        <section
          aria-labelledby="track-matura-heading"
          className={showSport ? "mb-12" : undefined}
        >
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                Ścieżka 1 · Model Nauki 1:1
              </p>
              <h2
                id="track-matura-heading"
                className="mt-1 text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-100"
              >
                Kursy Maturalne CKE (Formuła 2023 i Formuła 2015)
              </h2>
            </div>
            <span className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-[11px] font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
              {maturaCourses.length} flagowe przedmioty PR
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {maturaCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>

          {/* Subtle Blueprint Roadmap Notice */}
          <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-dashed border-zinc-300 bg-zinc-50/60 px-4 py-3 text-xs leading-relaxed text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-400">
            <Sparkles
              className="mt-0.5 size-4 shrink-0 text-zinc-500 dark:text-zinc-400"
              aria-hidden="true"
            />
            <p>
              <strong className="font-semibold text-zinc-800 dark:text-zinc-200">
                Rozszerzalny model kursów maturalnych:
              </strong>{" "}
              ten sam schemat interaktywnej pętli egzaminacyjnej (Esencja CKE +
              Rycina · Pułapki 0 vs 1 pkt · Trening CKE i Audio · Arkusze 1:1)
              zostanie wkrótce rozszerzony na kolejne przedmioty egzaminacyjne:
              Matematykę PR, Fizykę PR oraz Geografię PR.
            </p>
          </div>
        </section>
      )}

      {/* Track 2: Sport & Health Courses */}
      {showSport && (
        <section aria-labelledby="track-sport-heading">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                Ścieżka 2 · Medycyna, Fizjoterapia i Trening
              </p>
              <h2
                id="track-sport-heading"
                className="mt-1 text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-100"
              >
                Kursy Sportowe i Nauki o Zdrowiu
              </h2>
            </div>
            <span className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-[11px] font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
              {sportCourses.length} specjalistyczne kursy
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {sportCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
