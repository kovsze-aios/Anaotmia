"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Bookmark,
  Box,
  Calculator,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileText,
  FlaskConical,
  Lock,
  PlayCircle,
  Sparkles,
  Table2,
} from "lucide-react";
import { getCourseAccentKey } from "@/data/courses";
import { hasCourseAccess } from "@/lib/pricing";
import { useAuth } from "@/components/auth/auth-context";
import { DiscordCommunityCard } from "@/components/community/DiscordCommunityCard";
import { NativeUpgradeCard } from "@/components/NativeUpgradeCard";
import { CourseSoftPaywallPanel } from "./CourseSoftPaywallPanel";
import {
  getLessonEstimatedMinutes,
  normalizeCkeTrap,
  type SportNotesCourse,
  type SportNotesLesson,
} from "@/types/courses";
import { getFigureById } from "@/data/textbook-figures";
import { getSubjectAccentClasses } from "@/components/subjectCatalog";
import { TextbookFigureCard } from "@/components/textbook/TextbookFigureCard";
import {
  ChemistryRichHtml,
  ChemistryRichText,
} from "@/components/textbook/ChemicalEquationBlock";
import { htmlToSpeechText } from "@/lib/speechText";
import { CourseAudioSummaryPlayer } from "./CourseAudioSummaryPlayer";
import { TopicMediaHub } from "@/components/media/TopicMediaHub";
import {
  CourseInteractiveDrills,
  type LessonDrillAttempt,
} from "./CourseInteractiveDrills";

function formatStudyTime(minutes: number): string {
  if (minutes <= 0) return "0 min";
  const hrs = Math.floor(minutes / 60);
  const rem = minutes % 60;
  if (hrs === 0) return `${rem} min`;
  if (rem === 0) return `${hrs} godz.`;
  return `${hrs} godz. ${rem} min`;
}

type SyllabusFilter = "all" | "uncompleted" | "bookmarked";

interface CourseProgressState {
  completedLessonIds: string[];
  bookmarkedLessonIds: string[];
  drillsByLesson: Record<string, Record<string, LessonDrillAttempt>>;
  checkedRecallByLesson: Record<string, number[]>;
}

const EMPTY_PROGRESS: CourseProgressState = {
  completedLessonIds: [],
  bookmarkedLessonIds: [],
  drillsByLesson: {},
  checkedRecallByLesson: {},
};

function getStorageKeyV2(courseId: string): string {
  return `sportnotes:course-progress:v2:${courseId}`;
}

function getStorageKeyV1(courseId: string): string {
  return `sportnotes:course-progress:v1:${courseId}`;
}

function LessonReadingProgressBar({
  targetRef,
  lessonKey,
  accentColor,
}: {
  targetRef: RefObject<HTMLElement | null>;
  lessonKey: string;
  accentColor: string;
}) {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    setPct(0);
    let rafId = 0;

    const updateProgress = () => {
      cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(() => {
        if (window.scrollY <= 8) {
          setPct(0);
          return;
        }
        const el = targetRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const viewportH = window.innerHeight || 800;
        const total = Math.max(1, el.offsetHeight - viewportH * 0.55);
        const scrolled = Math.max(0, -rect.top + viewportH * 0.15);
        const nextPct = Math.min(100, Math.max(0, (scrolled / total) * 100));
        setPct(nextPct);
      });
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [targetRef, lessonKey]);

  return (
    <div
      data-testid="lesson-reading-progress"
      aria-hidden="true"
      className="pointer-events-none fixed top-0 right-0 left-0 z-[60] h-[3px] bg-transparent"
    >
      <div
        className="h-full transition-[width] duration-150"
        style={{ width: `${pct}%`, background: accentColor }}
      />
    </div>
  );
}

export function CourseDetailView({
  course,
  initialLessonId,
}: {
  course: SportNotesCourse;
  initialLessonId?: string;
}) {
  const { user, activeCourses } = useAuth();
  const hasFullAccess = hasCourseAccess(course.slug, user, activeCourses);
  const accent = useMemo(
    () => getSubjectAccentClasses(getCourseAccentKey(course)),
    [course],
  );
  const allLessons = useMemo(
    () => course.modules.flatMap((m) => m.lessons),
    [course],
  );
  const initialLesson = useMemo(
    () =>
      (initialLessonId
        ? allLessons.find((l) => l.id === initialLessonId)
        : undefined) ??
      allLessons.find((l) => l.isFreePreview) ??
      allLessons[0],
    [allLessons, initialLessonId],
  );

  const [activeLessonId, setActiveLessonId] = useState<string>(
    initialLesson?.id ?? "",
  );
  const [syllabusFilter, setSyllabusFilter] = useState<SyllabusFilter>("all");
  const [openModuleIds, setOpenModuleIds] = useState<Record<string, boolean>>(
    () => {
      const init: Record<string, boolean> = {};
      const initialModId =
        course.modules.find((m) =>
          m.lessons.some((l) => l.id === initialLesson?.id),
        )?.id ?? course.modules[0]?.id;
      for (const mod of course.modules) {
        init[mod.id] = mod.id === initialModId;
      }
      return init;
    },
  );
  const [progress, setProgress] = useState<CourseProgressState>(EMPTY_PROGRESS);
  const [hydratedCourseId, setHydratedCourseId] = useState<string | null>(null);
  const lessonPanelRef = useRef<HTMLElement | null>(null);

  // Hydrate client progress from localStorage (v2 with v1 migration) after mount.
  useEffect(() => {
    try {
      const rawV2 = window.localStorage.getItem(getStorageKeyV2(course.id));
      if (rawV2) {
        const parsed = JSON.parse(rawV2) as Partial<CourseProgressState>;
        setProgress({
          completedLessonIds: Array.isArray(parsed.completedLessonIds)
            ? parsed.completedLessonIds
            : [],
          bookmarkedLessonIds: Array.isArray(parsed.bookmarkedLessonIds)
            ? parsed.bookmarkedLessonIds
            : [],
          drillsByLesson:
            parsed.drillsByLesson && typeof parsed.drillsByLesson === "object"
              ? parsed.drillsByLesson
              : {},
          checkedRecallByLesson:
            parsed.checkedRecallByLesson &&
            typeof parsed.checkedRecallByLesson === "object"
              ? parsed.checkedRecallByLesson
              : {},
        });
      } else {
        const rawV1 = window.localStorage.getItem(getStorageKeyV1(course.id));
        if (rawV1) {
          const parsedV1 = JSON.parse(rawV1) as {
            completedLessonIds?: unknown;
            checkedRecallByLesson?: unknown;
          };
          setProgress({
            completedLessonIds: Array.isArray(parsedV1.completedLessonIds)
              ? (parsedV1.completedLessonIds as string[])
              : [],
            bookmarkedLessonIds: [],
            drillsByLesson: {},
            checkedRecallByLesson:
              parsedV1.checkedRecallByLesson &&
              typeof parsedV1.checkedRecallByLesson === "object"
                ? (parsedV1.checkedRecallByLesson as Record<string, number[]>)
                : {},
          });
        } else {
          setProgress(EMPTY_PROGRESS);
        }
      }
    } catch {
      setProgress(EMPTY_PROGRESS);
    } finally {
      setHydratedCourseId(course.id);
    }
  }, [course.id]);

  // Persist changes when progress updates for the active hydrated course.
  useEffect(() => {
    if (hydratedCourseId !== course.id) return;
    try {
      window.localStorage.setItem(
        getStorageKeyV2(course.id),
        JSON.stringify(progress),
      );
    } catch {
      // Ignore storage quota or private mode failures gracefully.
    }
  }, [course.id, hydratedCourseId, progress]);

  const activeLesson: SportNotesLesson | undefined = useMemo(
    () => allLessons.find((l) => l.id === activeLessonId) ?? initialLesson,
    [allLessons, activeLessonId, initialLesson],
  );

  const activeGlobalIdx = useMemo(
    () =>
      activeLesson
        ? allLessons.findIndex((l) => l.id === activeLesson.id)
        : 0,
    [allLessons, activeLesson],
  );

  const activeModuleIdx = useMemo(() => {
    if (!activeLesson) return 0;
    const idx = course.modules.findIndex((m) =>
      m.lessons.some((l) => l.id === activeLesson.id),
    );
    return idx >= 0 ? idx : 0;
  }, [course.modules, activeLesson]);

  const activeLessonUnlocked =
    hasFullAccess ||
    activeModuleIdx === 0 ||
    Boolean(activeLesson?.isFreePreview);

  const prevLesson =
    activeGlobalIdx > 0 ? allLessons[activeGlobalIdx - 1] : undefined;
  const nextLesson =
    activeGlobalIdx >= 0 && activeGlobalIdx < allLessons.length - 1
      ? allLessons[activeGlobalIdx + 1]
      : undefined;

  const inlineFigure = useMemo(
    () =>
      activeLesson?.figureId ? getFigureById(activeLesson.figureId) : undefined,
    [activeLesson],
  );

  const completedSet = useMemo(
    () => new Set(progress.completedLessonIds),
    [progress.completedLessonIds],
  );
  const bookmarkedSet = useMemo(
    () => new Set(progress.bookmarkedLessonIds),
    [progress.bookmarkedLessonIds],
  );

  const completedCount = useMemo(
    () => allLessons.filter((l) => completedSet.has(l.id)).length,
    [allLessons, completedSet],
  );
  const uncompletedCount = Math.max(0, allLessons.length - completedCount);
  const bookmarkedCount = useMemo(
    () => allLessons.filter((l) => bookmarkedSet.has(l.id)).length,
    [allLessons, bookmarkedSet],
  );

  const totalMinutes = useMemo(
    () =>
      allLessons.reduce((sum, l) => sum + getLessonEstimatedMinutes(l), 0),
    [allLessons],
  );
  const remainingMinutes = useMemo(
    () =>
      allLessons
        .filter((l) => !completedSet.has(l.id))
        .reduce((sum, l) => sum + getLessonEstimatedMinutes(l), 0),
    [allLessons, completedSet],
  );

  const progressPct =
    allLessons.length > 0
      ? Math.round((completedCount / allLessons.length) * 100)
      : 0;

  const allModulesOpen = course.modules.every((m) => openModuleIds[m.id]);

  const toggleModule = (modId: string) => {
    setOpenModuleIds((prev) => ({ ...prev, [modId]: !prev[modId] }));
  };

  const toggleAllModules = () => {
    const nextOpen = !allModulesOpen;
    const updated: Record<string, boolean> = {};
    for (const mod of course.modules) {
      updated[mod.id] = nextOpen;
    }
    setOpenModuleIds(updated);
  };

  const selectLesson = (lessonId: string, scrollMobile = false) => {
    setActiveLessonId(lessonId);
    const parentMod = course.modules.find((m) =>
      m.lessons.some((l) => l.id === lessonId),
    );
    if (parentMod) {
      setOpenModuleIds((prev) => ({ ...prev, [parentMod.id]: true }));
    }
    if (
      scrollMobile &&
      typeof window !== "undefined" &&
      window.innerWidth < 1024
    ) {
      lessonPanelRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const isLessonCompleted = activeLesson
    ? completedSet.has(activeLesson.id)
    : false;
  const isLessonBookmarked = activeLesson
    ? bookmarkedSet.has(activeLesson.id)
    : false;

  const toggleLessonComplete = (lessonId: string) => {
    setProgress((prev) => {
      const exists = prev.completedLessonIds.includes(lessonId);
      return {
        ...prev,
        completedLessonIds: exists
          ? prev.completedLessonIds.filter((id) => id !== lessonId)
          : [...prev.completedLessonIds, lessonId],
      };
    });
  };

  const toggleLessonBookmark = (lessonId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedLessonIds.includes(lessonId);
      return {
        ...prev,
        bookmarkedLessonIds: exists
          ? prev.bookmarkedLessonIds.filter((id) => id !== lessonId)
          : [...prev.bookmarkedLessonIds, lessonId],
      };
    });
  };

  const updateDrillAttempt = (
    lessonId: string,
    drillId: string,
    patch: Partial<LessonDrillAttempt>,
  ) => {
    setProgress((prev) => {
      const prevLessonDrills = prev.drillsByLesson[lessonId] ?? {};
      const prevAttempt = prevLessonDrills[drillId] ?? {};
      return {
        ...prev,
        drillsByLesson: {
          ...prev.drillsByLesson,
          [lessonId]: {
            ...prevLessonDrills,
            [drillId]: {
              ...prevAttempt,
              ...patch,
            },
          },
        },
      };
    });
  };

  const recallItems = activeLesson
    ? (activeLesson.recallChecklist ?? activeLesson.keyTakeaways)
    : [];

  const checkedIndices = useMemo(() => {
    if (!activeLesson) return new Set<number>();
    return new Set(progress.checkedRecallByLesson[activeLesson.id] ?? []);
  }, [activeLesson, progress.checkedRecallByLesson]);

  const toggleChecklistItem = (lessonId: string, idx: number) => {
    setProgress((prev) => {
      const cur = prev.checkedRecallByLesson[lessonId] ?? [];
      const next = cur.includes(idx)
        ? cur.filter((i) => i !== idx)
        : [...cur, idx];
      return {
        ...prev,
        checkedRecallByLesson: {
          ...prev.checkedRecallByLesson,
          [lessonId]: next,
        },
      };
    });
  };

  const normalizedTraps = useMemo(
    () => (activeLesson?.ckeTraps ?? []).map(normalizeCkeTrap),
    [activeLesson],
  );

  const practiceLinks = useMemo(
    () =>
      activeLesson?.realCkePracticeLinks ?? activeLesson?.ckePractice ?? [],
    [activeLesson],
  );

  const chapterLink = useMemo(() => {
    if (!activeLesson) return null;
    if (activeLesson.relatedChapter) return activeLesson.relatedChapter;
    return {
      label: "Pełny rozdział podręcznika SportNotes",
      href: activeLesson.relatedTheoryPath,
    };
  }, [activeLesson]);

  const audioScript = useMemo(() => {
    if (!activeLesson) return "";
    if (activeLesson.audioSummaryScript?.trim()) {
      return activeLesson.audioSummaryScript;
    }
    return htmlToSpeechText(activeLesson.contentHtml);
  }, [activeLesson]);

  const visibleModules = useMemo(() => {
    return course.modules
      .map((mod, mIdx) => {
        const filteredLessons = mod.lessons.filter((lesson) => {
          if (syllabusFilter === "uncompleted") {
            return !completedSet.has(lesson.id);
          }
          if (syllabusFilter === "bookmarked") {
            return bookmarkedSet.has(lesson.id);
          }
          return true;
        });
        return { mod, mIdx, filteredLessons };
      })
      .filter((entry) => entry.filteredLessons.length > 0);
  }, [course.modules, syllabusFilter, completedSet, bookmarkedSet]);

  return (
    <div className="l-container pb-[max(4.5rem,calc(env(safe-area-inset-bottom)+3rem))] sm:pb-28 pt-[max(2.25rem,calc(env(safe-area-inset-top)+1rem))]">
      <LessonReadingProgressBar
        targetRef={lessonPanelRef}
        lessonKey={activeLessonId}
        accentColor={accent.color}
      />
      {/* Breadcrumb Bar */}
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
              Kursy i Szkolenia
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

      {/* Course Header */}
      <header className="mb-8 rounded-xl border border-slate-200 bg-white p-6 shadow-[0_2px_10px_rgba(15,23,42,0.04)] sm:p-8 dark:border-[#222227] dark:bg-[#09090B] dark:shadow-none">
        <div className="mb-3 flex flex-wrap items-center gap-2 text-xs">
          <span
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-0.5 font-semibold uppercase tracking-wider ${accent.pillClass}`}
          >
            <span aria-hidden="true">{accent.icon}</span>
            {course.categoryLabel}
          </span>
          <span className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-slate-600 dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-400">
            {course.level}
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-slate-500 dark:text-zinc-400">
            <Clock className="size-3.5 shrink-0" aria-hidden="true" />
            {course.duration}
          </span>
          {course.track === "matura-cke" && course.modules.length >= 10 && (
            <span className="rounded-lg border border-emerald-300/80 bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-900 dark:border-emerald-800/70 dark:bg-emerald-950/35 dark:text-emerald-200">
              100% wymagań CKE (Formuła 2023 i 2015)
            </span>
          )}
          {course.supportedFormulas?.map((f) => (
            <span
              key={f}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[11px] text-slate-700 dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-300"
            >
              {f === "2023" ? "Formuła 2023 (Nowa matura)" : "Formuła 2015"}
            </span>
          ))}
          {course.track === "matura-cke" && (
            <Link
              href="/kursy#faq-matura"
              data-testid="formula-compat-badge"
              className="focus-ring inline-flex items-center gap-1 rounded-full border border-emerald-300/80 bg-emerald-50/70 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-900 transition-colors hover:bg-emerald-100/80 dark:border-emerald-800/70 dark:bg-emerald-950/30 dark:text-emerald-200 dark:hover:bg-emerald-950/50"
            >
              <CheckCircle2 className="size-3 shrink-0" aria-hidden="true" />
              <span>Zgodne z Formułą 2015 i 2023 (CKE)</span>
            </Link>
          )}
          {hasFullAccess ? (
            <span
              data-testid="course-full-access-badge"
              className="rounded-lg border border-emerald-400/70 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-900 dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-200"
            >
              Pełny dostęp aktywny ✓
            </span>
          ) : (
            <span
              data-testid="course-free-mod1-badge"
              className="rounded-lg border border-emerald-300/80 bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-900 dark:border-emerald-800/70 dark:bg-emerald-950/35 dark:text-emerald-200"
            >
              Moduł 1 — Darmowy dostęp
            </span>
          )}
        </div>

        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-zinc-100">
          {course.title}
        </h1>
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-zinc-400">
          {course.subtitle}
        </p>

        {course.examSheetHubPath && (
          <div className="mt-5 flex flex-wrap gap-2">
            <Link
              href={course.examSheetHubPath}
              className="focus-ring inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-slate-900 px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
            >
              <FileText className="size-3.5 shrink-0" aria-hidden="true" />
              <span>Otwórz pełne arkusze CKE 1:1</span>
              <ArrowRight className="size-3.5 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        )}
      </header>

      {/* Two-Column Layout: Sticky Syllabus Accordion + Sequential Exam Lesson Panel */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Column: Readiness Bar + Filter Tabs + Syllabus Accordion + Community */}
        <aside className="min-w-0 space-y-4 lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
          {/* Course Readiness Bar */}
          <div
            data-testid="course-readiness-bar"
            className="rounded-xl border border-slate-200 bg-white p-4 shadow-[0_2px_10px_rgba(15,23,42,0.03)] dark:border-[#222227] dark:bg-[#09090B] dark:shadow-none"
          >
            <div className="mb-1.5 flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-slate-900 dark:text-zinc-100">
                Ukończono {completedCount} / {allLessons.length} lekcji
              </span>
              <span className="font-mono font-semibold tabular-nums text-slate-700 dark:text-zinc-300">
                {progressPct}%
              </span>
            </div>

            <div
              role="progressbar"
              aria-valuenow={progressPct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Postęp realizacji kursu"
              className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-[#121215]"
            >
              <div
                className="h-full rounded-full transition-[width] duration-300"
                style={{ width: `${progressPct}%`, background: accent.color }}
              />
            </div>

            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600 dark:text-zinc-400">
              <span className="inline-flex items-center gap-1">
                <Clock className="size-3 shrink-0" aria-hidden="true" />
                {remainingMinutes > 0
                  ? `Pozostały czas nauki: ${formatStudyTime(remainingMinutes)}`
                  : `Ukończono cały materiał (${formatStudyTime(totalMinutes)})`}
              </span>
              {bookmarkedCount > 0 && (
                <span className="font-mono text-slate-700 dark:text-zinc-300">
                  Do powtórki: {bookmarkedCount}
                </span>
              )}
            </div>

            {/* Syllabus Quick Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filtruj lekcje w sylabusie"
              className="mt-3 flex flex-wrap gap-1.5"
            >
              {(
                [
                  {
                    id: "all" as const,
                    label: `Wszystkie (${allLessons.length})`,
                    testId: "syllabus-filter-all",
                  },
                  {
                    id: "uncompleted" as const,
                    label: `Nieukończone (${uncompletedCount})`,
                    testId: "syllabus-filter-uncompleted",
                  },
                  {
                    id: "bookmarked" as const,
                    label: `Do powtórki (${bookmarkedCount})`,
                    testId: "syllabus-filter-bookmarked",
                  },
                ] as const
              ).map((tab) => {
                const active = syllabusFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    data-testid={tab.testId}
                    aria-selected={active}
                    onClick={() => setSyllabusFilter(tab.id)}
                    className={`focus-ring inline-flex min-h-[34px] flex-1 items-center justify-center whitespace-nowrap rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                      active
                        ? "border-slate-900 bg-slate-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950"
                        : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-400 hover:text-slate-950 dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-300 dark:hover:border-zinc-700"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
              Sylabus kursu ({course.modules.length} modułów • {allLessons.length} lekcji)
            </h2>
            <button
              type="button"
              onClick={toggleAllModules}
              className="focus-ring rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 transition-colors hover:border-slate-400 dark:border-zinc-800 dark:bg-[#09090B] dark:text-zinc-300 dark:hover:border-zinc-600"
            >
              {allModulesOpen ? "Zwiń moduły" : "Rozwiń wszystkie"}
            </button>
          </div>

          {visibleModules.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-5 text-center text-xs text-slate-600 dark:border-zinc-800 dark:bg-[#09090B] dark:text-zinc-400">
              <p>
                {syllabusFilter === "bookmarked"
                  ? "Brak lekcji oznaczonych „Do powtórki”. Dodaj zakładkę przy dowolnej lekcji, aby wrócić do niej przed maturą."
                  : "Wszystkie lekcje z kursu zostały ukończone."}
              </p>
              <button
                type="button"
                onClick={() => setSyllabusFilter("all")}
                className="focus-ring mt-3 inline-flex min-h-[36px] items-center rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white dark:bg-zinc-100 dark:text-zinc-950"
              >
                Pokaż wszystkie lekcje
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {visibleModules.map(({ mod, mIdx, filteredLessons }) => {
                const isOpen =
                  syllabusFilter !== "all" || (openModuleIds[mod.id] ?? false);
                const modCompletedCount = mod.lessons.filter((l) =>
                  completedSet.has(l.id),
                ).length;
                const modUnlocked =
                  hasFullAccess || mIdx === 0 || Boolean(mod.isFreePreview);

                return (
                  <div
                    key={mod.id}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_2px_10px_rgba(15,23,42,0.03)] dark:border-[#222227] dark:bg-[#09090B] dark:shadow-none"
                  >
                    <button
                      type="button"
                      data-testid={`module-toggle-${mod.id}`}
                      onClick={() => toggleModule(mod.id)}
                      aria-expanded={isOpen}
                      className="focus-ring flex w-full items-center justify-between gap-2 bg-slate-50/80 px-4 py-3 text-left text-xs font-bold text-slate-900 transition-colors hover:bg-slate-100 dark:bg-[#121215] dark:text-zinc-100 dark:hover:bg-zinc-900"
                    >
                      <span className="min-w-0 flex-1 break-words">
                        {mod.title}
                      </span>
                      {mIdx === 0 && !hasFullAccess && (
                        <span className="shrink-0 rounded-full border border-emerald-300/80 bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-800 dark:border-emerald-700/60 dark:bg-emerald-950/35 dark:text-emerald-300">
                          Darmowy
                        </span>
                      )}
                      <span className="shrink-0 font-mono text-[10px] font-medium text-slate-500 dark:text-zinc-400">
                        {modCompletedCount}/{mod.lessons.length}
                      </span>
                      <ChevronDown
                        className={`size-4 shrink-0 text-slate-500 transition-transform dark:text-zinc-400 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div className="divide-y divide-slate-100 dark:divide-[#222227]">
                        {filteredLessons.map((lesson) => {
                          const isActive = lesson.id === activeLesson?.id;
                          const done = completedSet.has(lesson.id);
                          const bookmarked = bookmarkedSet.has(lesson.id);
                          const mins = getLessonEstimatedMinutes(lesson);
                          const lessonUnlocked =
                            modUnlocked || Boolean(lesson.isFreePreview);

                          return (
                            <button
                              key={lesson.id}
                              type="button"
                              data-testid={`lesson-nav-${lesson.id}`}
                              onClick={() => selectLesson(lesson.id, true)}
                              className={`focus-ring flex w-full items-start justify-between gap-3 px-4 py-3 text-left transition-colors ${
                                isActive
                                  ? "border-l-2 border-l-[#3a5062] bg-slate-100/80 dark:border-l-zinc-200 dark:bg-[#141418]"
                                  : "hover:bg-slate-50 dark:hover:bg-zinc-900/50"
                              }`}
                            >
                              <div className="flex min-w-0 flex-1 items-start gap-2.5">
                                {done ? (
                                  <CheckCircle2
                                    className="mt-0.5 size-4 shrink-0 text-emerald-700 dark:text-emerald-400"
                                    aria-hidden="true"
                                  />
                                ) : lessonUnlocked ? (
                                  <PlayCircle
                                    className="mt-0.5 size-4 shrink-0 text-slate-700 dark:text-zinc-300"
                                    aria-hidden="true"
                                  />
                                ) : (
                                  <Lock
                                    className="mt-0.5 size-3.5 shrink-0 text-slate-400 dark:text-zinc-500"
                                    aria-hidden="true"
                                  />
                                )}
                                <div className="min-w-0 flex-1">
                                  <p className="break-words text-xs font-semibold leading-snug text-slate-900 dark:text-zinc-100">
                                    {lesson.title}
                                  </p>
                                  <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500 dark:text-zinc-400">
                                    <span className="font-mono">{mins} min</span>
                                    {lesson.isFreePreview && (
                                      <span className="rounded-md border border-slate-200 bg-slate-100 px-2 py-0 text-[10px] font-semibold uppercase tracking-wider text-slate-700 dark:border-[#2a2a32] dark:bg-[#16161c] dark:text-zinc-300">
                                        Darmowy podgląd
                                      </span>
                                    )}
                                    {done && (
                                      <span className="rounded-md border border-emerald-300 bg-emerald-50 px-2 py-0 text-[10px] font-semibold uppercase tracking-wider text-emerald-900 dark:border-emerald-800/70 dark:bg-emerald-950/35 dark:text-emerald-200">
                                        Opanowano
                                      </span>
                                    )}
                                    {bookmarked && (
                                      <span className="rounded-md border border-amber-300 bg-amber-50 px-2 py-0 text-[10px] font-semibold uppercase tracking-wider text-amber-900 dark:border-amber-800/60 dark:bg-amber-950/35 dark:text-amber-200">
                                        Do powtórki
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          <DiscordCommunityCard compact />
        </aside>

        {/* Right Column: Sequential Exam Lesson Workspace */}
        <section
          id="active-lesson-panel"
          ref={lessonPanelRef}
          aria-label="Podgląd aktywnej lekcji"
          className="min-w-0 lg:col-span-7"
        >
          {activeLesson && !activeLessonUnlocked && (
            <CourseSoftPaywallPanel
              course={course}
              lesson={activeLesson}
              moduleTitle={course.modules[activeModuleIdx]?.title ?? ""}
              moduleNumber={activeModuleIdx + 1}
              lessonNumber={activeGlobalIdx + 1}
              totalLessons={allLessons.length}
              trapCount={normalizedTraps.length}
              drillCount={activeLesson.interactiveDrills?.length ?? 2}
              prevLesson={prevLesson}
              nextLesson={nextLesson}
              onSelectLesson={(id) => selectLesson(id, true)}
            />
          )}

          {activeLesson && activeLessonUnlocked && (
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.04)] sm:p-7 dark:border-[#222227] dark:bg-[#09090B] dark:shadow-none">
              {/* 1. Lesson Header */}
              <div className="border-b border-slate-100 pb-5 dark:border-[#222227]">
                <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#3a5062] dark:text-zinc-300">
                    Moduł {activeModuleIdx + 1} • Lekcja {activeGlobalIdx + 1} z{" "}
                    {allLessons.length}
                  </span>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-300">
                      <Clock className="size-3 shrink-0" aria-hidden="true" />
                      {getLessonEstimatedMinutes(activeLesson)} min
                    </span>

                    <button
                      type="button"
                      data-testid="lesson-bookmark-btn"
                      aria-pressed={isLessonBookmarked}
                      onClick={() => toggleLessonBookmark(activeLesson.id)}
                      className={`focus-ring inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border px-3 py-1 text-xs font-semibold transition-colors ${
                        isLessonBookmarked
                          ? "border-amber-400 bg-amber-50 text-amber-950 dark:border-amber-700 dark:bg-amber-950/35 dark:text-amber-200"
                          : "border-slate-200 bg-white text-slate-700 hover:border-slate-400 dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-300 dark:hover:border-zinc-600"
                      }`}
                    >
                      <Bookmark
                        className={`size-3.5 shrink-0 ${
                          isLessonBookmarked ? "fill-current" : ""
                        }`}
                        aria-hidden="true"
                      />
                      <span>
                        {isLessonBookmarked ? "W powtórkach" : "Do powtórki"}
                      </span>
                    </button>
                  </div>
                </div>

                {activeLesson.examWeightLabel && (
                  <div className="mb-2">
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700 dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-300">
                      <Sparkles
                        className="size-3 shrink-0"
                        aria-hidden="true"
                      />
                      {activeLesson.examWeightLabel}
                    </span>
                  </div>
                )}

                <h2 className="break-words text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-zinc-100">
                  {activeLesson.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                  <ChemistryRichText text={activeLesson.summary} />
                </p>
              </div>

              {/* Optional Author Video / Audio Briefing / Community Notes Hub */}
              <TopicMediaHub
                key={activeLesson.id}
                topicKeys={[`${course.slug}/${activeLesson.id}`, activeLesson.id]}
                className="mt-5"
              />

              {/* 2. Core Exam Explanation + Key Takeaways + Inline Monograph SVG Figure */}
              <div className="mt-6">
                <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-zinc-100">
                  1 · Esencja egzaminacyjna (Przyczyna → Mechanizm → Skutek)
                </h3>

                {activeLesson.coreExplanation &&
                activeLesson.coreExplanation.length > 0 ? (
                  <div className="min-w-0 space-y-3.5 text-sm leading-relaxed text-slate-800 dark:text-zinc-200">
                    {activeLesson.coreExplanation.map((block, bIdx) => (
                      <div key={bIdx} className="min-w-0 overflow-x-auto">
                        <ChemistryRichHtml
                          html={block}
                          className="prose prose-sm max-w-none leading-relaxed prose-slate text-slate-800 dark:prose-invert dark:text-zinc-200"
                        />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="min-w-0 overflow-x-auto">
                    <ChemistryRichHtml
                      html={activeLesson.contentHtml}
                      className="prose prose-sm max-w-none leading-relaxed prose-slate text-slate-800 dark:prose-invert dark:text-zinc-200"
                    />
                  </div>
                )}

                {activeLesson.keyTakeaways.length > 0 && (
                  <div className="mt-5 rounded-xl border border-slate-200 border-l-2 border-l-[#3a5062] bg-slate-50/70 p-4 dark:border-[#222227] dark:border-l-zinc-300 dark:bg-[#121215]">
                    <h4 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-zinc-200">
                      Kluczowe punkty pod arkusz CKE
                    </h4>
                    <ul className="space-y-2">
                      {activeLesson.keyTakeaways.map((point, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 dark:text-zinc-300"
                        >
                          <CheckCircle2
                            className="mt-0.5 size-3.5 shrink-0 text-[#3a5062] dark:text-zinc-300"
                            aria-hidden="true"
                          />
                          <ChemistryRichText text={point} />
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {activeLesson.workedExamples &&
                  activeLesson.workedExamples.length > 0 && (
                    <div
                      data-testid="lesson-worked-examples"
                      className="mt-5 w-full max-w-full min-w-0 space-y-3.5 [&_.chem-equation-block]:my-2 [&_.chem-equation-block]:px-3 [&_.chem-equation-block]:py-2 [&_.chem-eq-scroll]:text-[12.5px] sm:[&_.chem-eq-scroll]:text-[13px]"
                    >
                      {activeLesson.workedExamples.map((ex, exIdx) => (
                        <div
                          key={exIdx}
                          className="w-full max-w-full min-w-0 rounded-xl border border-slate-200 border-l-2 border-l-blue-600 bg-blue-50/35 p-4 dark:border-[#222227] dark:border-l-blue-500 dark:bg-[#0f1218]"
                        >
                          <div className="mb-3 flex items-center gap-2">
                            <Calculator
                              className="size-4 shrink-0 text-blue-700 dark:text-blue-400"
                              aria-hidden="true"
                            />
                            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-zinc-100">
                              Algorytm CKE Krok po Kroku ·{" "}
                              <ChemistryRichText text={ex.title} />
                            </h4>
                          </div>

                          <div className="space-y-2.5">
                            <div className="min-w-0 rounded-lg border border-slate-200/80 bg-white/90 p-3 dark:border-[#222227] dark:bg-[#09090B]">
                              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                                Zadanie maturalne
                              </p>
                              <div className="mt-1 min-w-0 overflow-x-auto break-words text-xs leading-relaxed text-slate-900 dark:text-zinc-100">
                                <ChemistryRichText
                                  text={ex.taskPrompt}
                                  allowAutoEquationBlocks
                                />
                              </div>
                            </div>

                            <div className="min-w-0 rounded-lg border border-slate-200/80 bg-white/90 p-3 dark:border-[#222227] dark:bg-[#09090B]">
                              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                                Dane i równanie reakcji
                              </p>
                              <div className="mt-1 min-w-0 overflow-x-auto break-words text-xs leading-relaxed text-slate-800 dark:text-zinc-200">
                                <ChemistryRichText
                                  text={ex.givenAndEquation}
                                  allowAutoEquationBlocks
                                />
                              </div>
                            </div>

                            <div className="min-w-0 rounded-lg border border-slate-200/80 bg-white/90 p-3 dark:border-[#222227] dark:bg-[#09090B]">
                              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                                Rozwiązanie krok po kroku
                              </p>
                              <ol className="mt-1.5 space-y-1.5">
                                {ex.steps.map((step, sIdx) => {
                                  const cleanedStep = step.replace(
                                    new RegExp(`^${sIdx + 1}\\.\\s+`),
                                    "",
                                  );
                                  return (
                                    <li
                                      key={sIdx}
                                      className="flex min-w-0 items-start gap-2 text-xs leading-relaxed text-slate-800 dark:text-zinc-200"
                                    >
                                      <span className="mt-0.5 inline-flex size-4 shrink-0 items-center justify-center rounded bg-blue-100 font-mono text-[10px] font-bold text-blue-900 dark:bg-blue-950/60 dark:text-blue-200">
                                        {sIdx + 1}
                                      </span>
                                      <div className="min-w-0 flex-1 overflow-x-auto break-words">
                                        <ChemistryRichText text={cleanedStep} />
                                      </div>
                                    </li>
                                  );
                                })}
                              </ol>
                            </div>

                            <div className="min-w-0 rounded-lg border border-blue-200/90 bg-white/95 p-3 dark:border-blue-900/50 dark:bg-[#09090B]">
                              <p className="text-[10px] font-bold uppercase tracking-wider text-blue-800 dark:text-blue-400">
                                Wynik i odpowiedź CKE
                              </p>
                              <div className="mt-1 min-w-0 overflow-x-auto break-words text-xs font-medium leading-relaxed text-slate-900 dark:text-zinc-100">
                                <ChemistryRichText
                                  text={ex.finalAnswer}
                                  allowAutoEquationBlocks
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                {activeLesson.comparisonMatrix && (
                  <div
                    data-testid="lesson-comparison-matrix"
                    className="mt-5 w-full max-w-full min-w-0 rounded-xl border border-slate-200 bg-white p-4 shadow-[0_1px_4px_rgba(15,23,42,0.03)] dark:border-[#222227] dark:bg-[#121215] dark:shadow-none"
                  >
                    <div className="mb-3 flex items-center gap-2">
                      <Table2
                        className="size-4 shrink-0 text-[#3a5062] dark:text-zinc-300"
                        aria-hidden="true"
                      />
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-zinc-100">
                        <ChemistryRichText text={activeLesson.comparisonMatrix.title} />
                      </h4>
                    </div>

                    <div className="w-full max-w-full overflow-x-auto rounded-lg border border-slate-200/80 dark:border-[#222227]">
                      <table
                        className={`w-full border-collapse text-left text-[11px] [&_.katex]:text-[0.88em] [&_.chem-inline]:align-baseline ${
                          activeLesson.comparisonMatrix.headers.length <= 4
                            ? "min-w-[440px] sm:min-w-0"
                            : "min-w-[540px] md:min-w-0"
                        }`}
                      >
                        <thead>
                          <tr className="border-b border-slate-200 bg-slate-50/90 dark:border-[#222227] dark:bg-[#09090B]">
                            {activeLesson.comparisonMatrix.headers.map((header, hIdx) => (
                              <th
                                key={hIdx}
                                scope="col"
                                className="px-2 py-2 font-bold text-slate-900 dark:text-zinc-100"
                              >
                                <ChemistryRichText text={header} />
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-[#222227]">
                          {activeLesson.comparisonMatrix.rows.map((row, rIdx) => (
                            <tr
                              key={rIdx}
                              className="transition-colors hover:bg-slate-50/70 dark:hover:bg-[#18181d]"
                            >
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={`px-2 py-2 align-top leading-relaxed ${
                                    cIdx === 0
                                      ? "font-semibold text-slate-900 dark:text-zinc-100"
                                      : "text-slate-700 dark:text-zinc-300"
                                  }`}
                                >
                                  <ChemistryRichText text={cell} />
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {activeLesson.comparisonMatrix.caption && (
                      <p className="mt-2.5 text-[11px] leading-relaxed text-slate-500 dark:text-zinc-400">
                        <ChemistryRichText text={activeLesson.comparisonMatrix.caption} />
                      </p>
                    )}
                  </div>
                )}

                {activeLesson.methodologyBox && (
                  <div
                    data-testid="lesson-methodology-box"
                    className="mt-5 w-full max-w-full min-w-0 rounded-xl border border-slate-200 border-l-2 border-l-emerald-600 bg-emerald-50/35 p-4 dark:border-[#222227] dark:border-l-emerald-500 dark:bg-[#101412]"
                  >
                    <div className="mb-2.5 flex items-center gap-2">
                      <FlaskConical
                        className="size-4 shrink-0 text-emerald-700 dark:text-emerald-400"
                        aria-hidden="true"
                      />
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-zinc-100">
                        Warsztat Doświadczalny CKE ·{" "}
                        <ChemistryRichText text={activeLesson.methodologyBox.title} />
                      </h4>
                    </div>

                    <p className="mb-3 break-words text-xs leading-relaxed text-slate-700 dark:text-zinc-300">
                      <ChemistryRichText text={activeLesson.methodologyBox.scenario} />
                    </p>

                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      <div className="min-w-0 rounded-lg border border-slate-200/80 bg-white/90 p-3 dark:border-[#222227] dark:bg-[#09090B]">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                          Problem badawczy
                        </p>
                        <p className="mt-1 break-words text-xs leading-relaxed text-slate-900 dark:text-zinc-100">
                          <ChemistryRichText text={activeLesson.methodologyBox.researchProblem} />
                        </p>
                      </div>

                      <div className="min-w-0 rounded-lg border border-slate-200/80 bg-white/90 p-3 dark:border-[#222227] dark:bg-[#09090B]">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                          Hipoteza badawcza
                        </p>
                        <p className="mt-1 break-words text-xs leading-relaxed text-slate-900 dark:text-zinc-100">
                          <ChemistryRichText text={activeLesson.methodologyBox.hypothesis} />
                        </p>
                      </div>

                      <div className="min-w-0 rounded-lg border border-slate-200/80 bg-white/90 p-3 dark:border-[#222227] dark:bg-[#09090B]">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                          Zmienna niezależna
                        </p>
                        <p className="mt-1 break-words text-xs leading-relaxed text-slate-800 dark:text-zinc-200">
                          <ChemistryRichText text={activeLesson.methodologyBox.independentVariable} />
                        </p>
                      </div>

                      <div className="min-w-0 rounded-lg border border-slate-200/80 bg-white/90 p-3 dark:border-[#222227] dark:bg-[#09090B]">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                          Zmienna zależna
                        </p>
                        <p className="mt-1 break-words text-xs leading-relaxed text-slate-800 dark:text-zinc-200">
                          <ChemistryRichText text={activeLesson.methodologyBox.dependentVariable} />
                        </p>
                      </div>

                      <div className="min-w-0 rounded-lg border border-slate-200/80 bg-white/90 p-3 sm:col-span-2 dark:border-[#222227] dark:bg-[#09090B]">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                          Próba kontrolna i stałe warunki
                        </p>
                        <p className="mt-1 break-words text-xs leading-relaxed text-slate-800 dark:text-zinc-200">
                          <ChemistryRichText text={activeLesson.methodologyBox.controlSetup} />
                        </p>
                      </div>

                      <div className="min-w-0 rounded-lg border border-emerald-200/80 bg-white/95 p-3 sm:col-span-2 dark:border-emerald-900/50 dark:bg-[#09090B]">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-400">
                          Wniosek CKE
                        </p>
                        <p className="mt-1 break-words text-xs leading-relaxed text-slate-900 dark:text-zinc-100">
                          <ChemistryRichText text={activeLesson.methodologyBox.expectedConclusion} />
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {inlineFigure && (
                  <div className="mt-5">
                    <TextbookFigureCard figure={inlineFigure} />
                  </div>
                )}
              </div>

              {/* 3. CKE Examiner Traps (0 pkt vs 1 pkt) */}
              {normalizedTraps.length > 0 && (
                <div className="mt-8 border-t border-slate-100 pt-6 dark:border-[#222227]">
                  <div className="mb-3 flex items-center gap-2">
                    <AlertTriangle
                      className="size-4 shrink-0 text-amber-600 dark:text-amber-400"
                      aria-hidden="true"
                    />
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-zinc-100">
                      2 · Pułapka CKE: 0 pkt vs 1 pkt
                    </h3>
                  </div>

                  <div className="space-y-4">
                    {normalizedTraps.map((trap, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 dark:border-[#222227] dark:bg-[#121215]"
                      >
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          <div
                            data-testid="cke-trap-zero"
                            className="min-w-0 rounded-xl border border-rose-200/90 bg-rose-50/55 p-3.5 dark:border-rose-900/50 dark:bg-rose-950/20"
                          >
                            <span className="inline-block rounded-md border border-rose-300/80 bg-white/80 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-rose-800 dark:border-rose-800/70 dark:bg-[#09090B] dark:text-rose-300">
                              ✗ 0 pkt · Błąd zdającego
                            </span>
                            <p className="mt-2 break-words text-xs leading-relaxed text-rose-950/90 dark:text-rose-100/90">
                              <ChemistryRichText text={trap.wrongAnswer} />
                            </p>
                          </div>

                          <div
                            data-testid="cke-trap-one"
                            className="min-w-0 rounded-xl border border-emerald-200/90 bg-emerald-50/55 p-3.5 dark:border-emerald-900/50 dark:bg-emerald-950/20"
                          >
                            <span className="inline-block rounded-md border border-emerald-300/80 bg-white/80 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-800 dark:border-emerald-800/70 dark:bg-[#09090B] dark:text-emerald-300">
                              ✓ 1 pkt · Wzorzec CKE
                            </span>
                            <div className="mt-2 break-words text-xs font-medium leading-relaxed text-emerald-950 dark:text-emerald-100">
                              <ChemistryRichText
                                text={trap.correctAnswer}
                                allowAutoEquationBlocks
                              />
                            </div>
                          </div>
                        </div>

                        <p className="mt-3 text-[11px] leading-relaxed text-slate-600 dark:text-zinc-400">
                          <strong className="font-semibold text-slate-800 dark:text-zinc-200">
                            Komentarz egzaminatora CKE:
                          </strong>{" "}
                          <ChemistryRichText text={trap.examinerReason} />
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 4. Interactive CKE Training Drills (or Legacy Recall Checklist fallback) */}
              {activeLesson.interactiveDrills &&
              activeLesson.interactiveDrills.length > 0 ? (
                <div className="mt-8 border-t border-slate-100 pt-6 dark:border-[#222227]">
                  <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-zinc-100">
                    3 · Interaktywny Trening CKE w lekcji
                  </h3>
                  <CourseInteractiveDrills
                    lessonId={activeLesson.id}
                    drills={activeLesson.interactiveDrills}
                    attemptsByDrillId={
                      progress.drillsByLesson[activeLesson.id] ?? {}
                    }
                    onUpdateAttempt={(drillId, patch) =>
                      updateDrillAttempt(activeLesson.id, drillId, patch)
                    }
                  />
                </div>
              ) : (
                recallItems.length > 0 && (
                  <div className="mt-8 border-t border-slate-100 pt-6 dark:border-[#222227]">
                    <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-zinc-100">
                      3 · Checklista Active Recall
                    </h3>
                    <ul className="space-y-2 rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-[#222227] dark:bg-[#121215]">
                      {recallItems.map((item, idx) => {
                        const isChecked = checkedIndices.has(idx);
                        return (
                          <li key={idx}>
                            <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-slate-700 dark:text-zinc-300">
                              <input
                                type="checkbox"
                                checked={isChecked}
                                onChange={() =>
                                  toggleChecklistItem(activeLesson.id, idx)
                                }
                                className="mt-0.5 size-4 shrink-0 accent-slate-800 dark:accent-zinc-200"
                              />
                              <span
                                className={
                                  isChecked
                                    ? "line-through opacity-60"
                                    : undefined
                                }
                              >
                                <ChemistryRichText text={item} />
                              </span>
                            </label>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )
              )}

              {/* 5. 60-second Zofia Audio Summary Player */}
              {audioScript && (
                <div className="mt-8 border-t border-slate-100 pt-6 dark:border-[#222227]">
                  <CourseAudioSummaryPlayer
                    lessonId={activeLesson.id}
                    title={activeLesson.title}
                    scriptText={audioScript}
                    audioUrl={activeLesson.audioUrl}
                  />
                </div>
              )}

              {/* 6. Related SportNotes Resources (Textbook, Real CKE 1:1 Sheets, Optional 3D Atlas) */}
              <div className="mt-8 border-t border-slate-100 pt-6 dark:border-[#222227]">
                <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-zinc-100">
                  5 · Powiązane materiały SportNotes
                </h3>

                <div className="space-y-3">
                  {chapterLink && (
                    <Link
                      href={chapterLink.href}
                      className="focus-ring flex min-w-0 items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-xs transition-colors hover:border-slate-400 hover:bg-slate-100/70 dark:border-[#222227] dark:bg-[#121215] dark:hover:border-zinc-700 dark:hover:bg-zinc-900"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <BookOpen
                          className="size-4 shrink-0 text-slate-700 dark:text-zinc-300"
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                            Rozdział w podręczniku SportNotes
                          </p>
                          <p className="break-words font-semibold text-slate-900 dark:text-zinc-100">
                            {chapterLink.label}
                          </p>
                        </div>
                      </div>
                      <ArrowRight
                        className="size-4 shrink-0 text-slate-500 dark:text-zinc-400"
                        aria-hidden="true"
                      />
                    </Link>
                  )}

                  {activeLesson.atlasDeepLink && (
                    <Link
                      href={activeLesson.atlasDeepLink.href}
                      className="focus-ring flex min-w-0 items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-xs transition-colors hover:border-slate-400 hover:bg-slate-100/70 dark:border-[#222227] dark:bg-[#121215] dark:hover:border-zinc-700 dark:hover:bg-zinc-900"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <Box
                          className="size-4 shrink-0 text-slate-700 dark:text-zinc-300"
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                            Atlas Anatomiczny 3D
                          </p>
                          <p className="break-words font-semibold text-slate-900 dark:text-zinc-100">
                            {activeLesson.atlasDeepLink.label}
                          </p>
                        </div>
                      </div>
                      <ArrowRight
                        className="size-4 shrink-0 text-slate-500 dark:text-zinc-400"
                        aria-hidden="true"
                      />
                    </Link>
                  )}

                  {practiceLinks.length > 0 && (
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {practiceLinks.map((sheetLink) => (
                        <Link
                          key={sheetLink.href + sheetLink.label}
                          href={sheetLink.href}
                          className="focus-ring group flex min-w-0 flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-400 hover:bg-slate-100/70 dark:border-[#222227] dark:bg-[#121215] dark:hover:border-zinc-700 dark:hover:bg-zinc-900"
                        >
                          <div>
                            <div className="mb-1.5 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                              <FileText
                                className="size-3 shrink-0"
                                aria-hidden="true"
                              />
                              <span>Arkusz CKE 1:1</span>
                            </div>
                            <p className="break-words text-xs font-bold text-slate-900 dark:text-zinc-100">
                              {sheetLink.label}
                            </p>
                            {sheetLink.taskHint && (
                              <p className="mt-1 break-words text-[11px] leading-relaxed text-slate-600 dark:text-zinc-400">
                                {sheetLink.taskHint}
                              </p>
                            )}
                          </div>
                          <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-slate-800 transition-transform group-hover:translate-x-0.5 dark:text-zinc-200">
                            Otwórz arkusz 1:1
                            <ArrowRight
                              className="size-3 shrink-0"
                              aria-hidden="true"
                            />
                          </span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* 7. Symmetrical Lesson Completion + Prev / Next Navigation Footer */}
              <div
                data-testid="lesson-bottom-nav"
                className="mt-8 border-t border-slate-100 pt-6 pb-[max(0.5rem,env(safe-area-inset-bottom))] dark:border-[#222227]"
              >
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    data-testid="lesson-complete-btn"
                    onClick={() => toggleLessonComplete(activeLesson.id)}
                    aria-pressed={isLessonCompleted}
                    className={`focus-ring inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border px-5 py-2.5 text-xs font-semibold transition-colors sm:w-auto ${
                      isLessonCompleted
                        ? "border-emerald-700 bg-emerald-700 text-white hover:bg-emerald-800 dark:border-emerald-500 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400"
                        : "border-slate-900 bg-slate-900 text-white hover:bg-slate-800 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
                    }`}
                  >
                    <Check className="size-4 shrink-0" aria-hidden="true" />
                    <span>
                      {isLessonCompleted
                        ? "Ukończono lekcję ✓"
                        : "Oznacz jako ukończoną"}
                    </span>
                  </button>

                  <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-[11px] font-medium text-slate-600 dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-300">
                    Moduł {activeModuleIdx + 1} • Lekcja {activeGlobalIdx + 1} /{" "}
                    {allLessons.length}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {prevLesson ? (
                    <button
                      type="button"
                      data-testid="prev-lesson-btn"
                      onClick={() => selectLesson(prevLesson.id, true)}
                      className="focus-ring flex min-h-[56px] w-full min-w-0 items-center gap-3 whitespace-normal rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-left transition-colors hover:border-slate-400 hover:bg-slate-100/70 dark:border-[#222227] dark:bg-[#121215] dark:hover:border-zinc-700 dark:hover:bg-zinc-900"
                    >
                      <ChevronLeft
                        className="size-4 shrink-0 text-slate-500 dark:text-zinc-400"
                        aria-hidden="true"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                          ← Poprzednia lekcja
                        </p>
                        <p className="mt-0.5 break-words text-xs font-semibold leading-snug text-slate-900 dark:text-zinc-100">
                          {prevLesson.title}
                        </p>
                      </div>
                    </button>
                  ) : (
                    <div className="flex min-h-[56px] items-center rounded-xl border border-dashed border-slate-200 bg-slate-50/40 px-4 py-3 text-xs text-slate-500 dark:border-[#222227] dark:bg-[#09090B] dark:text-zinc-500">
                      Początek kursu — Lekcja 1 z {allLessons.length}
                    </div>
                  )}

                  {nextLesson ? (
                    <button
                      type="button"
                      data-testid="next-lesson-btn"
                      onClick={() => selectLesson(nextLesson.id, true)}
                      className="focus-ring flex min-h-[56px] w-full min-w-0 items-center justify-between gap-3 whitespace-normal rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-right transition-colors hover:border-slate-400 hover:bg-slate-100/70 dark:border-[#222227] dark:bg-[#121215] dark:hover:border-zinc-700 dark:hover:bg-zinc-900"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                          Następna lekcja →
                        </p>
                        <p className="mt-0.5 break-words text-xs font-semibold leading-snug text-slate-900 dark:text-zinc-100">
                          {nextLesson.title}
                        </p>
                      </div>
                      <ChevronRight
                        className="size-4 shrink-0 text-slate-500 dark:text-zinc-400"
                        aria-hidden="true"
                      />
                    </button>
                  ) : (
                    <div className="flex min-h-[56px] items-center justify-end rounded-xl border border-dashed border-slate-200 bg-slate-50/40 px-4 py-3 text-right text-xs text-slate-500 dark:border-[#222227] dark:bg-[#09090B] dark:text-zinc-500">
                      Koniec kursu — kompletny materiał CKE
                    </div>
                  )}
                </div>

                {course.modules[activeModuleIdx]?.isFreePreview && (
                  <div className="mt-6 space-y-4">
                    <NativeUpgradeCard placement="lekcja" />
                    <DiscordCommunityCard compact />
                  </div>
                )}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
