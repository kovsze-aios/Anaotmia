"use client";

import Link from "next/link";
import { ArrowLeft, BookOpen, CheckCircle2, Clock, FileText } from "lucide-react";
import type { SidebarNavigation } from "@/server/models";
import { getCourseAccentKey, type SportNotesCourse } from "@/data/courses";
import { getSubjectAccentClasses } from "@/components/subjectCatalog";
import { Topbar } from "@/components/Topbar";
import { Footer } from "@/components/Footer";
import { CourseInterestButton } from "./CourseInterestButton";

export function CourseComingSoonView({
  course,
  navigation,
}: {
  course: SportNotesCourse;
  navigation: SidebarNavigation;
}) {
  const accent = getSubjectAccentClasses(getCourseAccentKey(course));
  const plannedItems =
    course.plannedScope && course.plannedScope.length > 0
      ? course.plannedScope
      : course.modules.map((m) => m.title);

  return (
    <main className="overflow-x-clip">
      <Topbar navigation={navigation} />

      <div className="l-container pb-16 sm:pb-24 pt-[max(2.25rem,calc(env(safe-area-inset-top)+1rem))]">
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
            <li>
              <Link
                href="/kursy"
                className="focus-ring rounded-sm hover:text-zinc-900 dark:hover:text-zinc-100"
              >
                Kursy
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li
              aria-current="page"
              className="min-w-0 truncate font-medium text-zinc-800 dark:text-zinc-200"
            >
              {course.title}
            </li>
          </ol>
        </nav>

        <div
          data-testid="course-coming-soon-view"
          className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-slate-300/80 bg-white shadow-[0_2px_10px_rgba(15,23,42,0.04)] dark:border-[#222227] dark:bg-[#09090B] dark:shadow-none"
        >
          {/* Muted desaturated discipline header */}
          <div
            className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-6 py-5 grayscale-[0.75] opacity-85 dark:border-[#222227]"
            style={{ background: accent.color }}
          >
            <div className="flex items-center gap-3 text-white">
              <span className="text-4xl leading-none" aria-hidden="true">
                {accent.icon}
              </span>
              <span className="rounded-md bg-black/25 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider ring-1 ring-inset ring-white/20">
                {course.categoryLabel}
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-black/30 px-3 py-1 text-xs font-semibold text-white ring-1 ring-inset ring-white/25">
              <Clock className="size-3.5 shrink-0" aria-hidden="true" />
              Dostępne w przyszłości
            </span>
          </div>

          <div className="p-6 sm:p-8">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:border-zinc-700 dark:bg-[#121215] dark:text-zinc-300">
                <Clock className="size-3.5 shrink-0" aria-hidden="true" />
                Dostępne w przyszłości
              </span>
              <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-[11px] text-slate-600 dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-400">
                {course.duration}
              </span>
              {course.track === "matura-cke" && (
                <Link
                  href="/kursy#faq-matura"
                  className="focus-ring inline-flex items-center gap-1 rounded-full border border-emerald-300/80 bg-emerald-50/70 px-3 py-1 text-[11px] font-semibold text-emerald-900 transition-colors hover:bg-emerald-100/80 dark:border-emerald-800/70 dark:bg-emerald-950/30 dark:text-emerald-200"
                >
                  <CheckCircle2 className="size-3 shrink-0" aria-hidden="true" />
                  <span>Zgodne z Formułą 2015 i 2023 (CKE)</span>
                </Link>
              )}
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-zinc-50">
              {course.title}
            </h1>

            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-zinc-400">
              {course.subtitle}
            </p>

            {plannedItems.length > 0 && (
              <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50/80 p-5 dark:border-zinc-800 dark:bg-[#121215]">
                <h2 className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-zinc-400">
                  Planowany zakres materiału
                </h2>
                <ul className="mt-3 space-y-2.5">
                  {plannedItems.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-zinc-300"
                    >
                      <CheckCircle2
                        className="mt-0.5 size-4 shrink-0 text-slate-400 dark:text-zinc-500"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50/60 p-5 dark:border-zinc-800 dark:bg-[#121215]/70">
              <CourseInterestButton
                courseSlug={course.slug}
                courseTitle={course.title}
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 dark:border-zinc-800">
              <Link
                href="/kursy"
                className="focus-ring inline-flex min-h-[40px] items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-zinc-700 dark:bg-[#121215] dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                <ArrowLeft className="size-3.5 shrink-0" aria-hidden="true" />
                <span>Wróć do katalogu kursów</span>
              </Link>

              <div className="flex flex-wrap gap-2">
                {course.relatedTheoryHubPath && (
                  <Link
                    href={course.relatedTheoryHubPath}
                    className="focus-ring inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-zinc-700 dark:bg-[#121215] dark:text-zinc-300"
                  >
                    <BookOpen className="size-3.5 shrink-0" aria-hidden="true" />
                    <span>Darmowy podręcznik</span>
                  </Link>
                )}
                {course.examSheetHubPath && (
                  <Link
                    href={course.examSheetHubPath}
                    className="focus-ring inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-zinc-700 dark:bg-[#121215] dark:text-zinc-300"
                  >
                    <FileText className="size-3.5 shrink-0" aria-hidden="true" />
                    <span>Sekcja Matura</span>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
