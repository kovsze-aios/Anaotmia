"use client";

import Link from "next/link";
import { useState } from "react";
import {
  BellOff,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  LogOut,
  Mail,
  Sparkles,
  User as UserIcon,
} from "lucide-react";
import { Topbar } from "@/components/Topbar";
import { Footer } from "@/components/Footer";
import type { SidebarNavigation } from "@/server/models";
import { SPORTNOTES_COURSES } from "@/data/courses";
import { resolveInterestTarget } from "@/data/waitlist-items";
import { hasCourseAccess } from "@/lib/pricing";
import { useAuth, type AuthModalTab } from "./auth-context";
import { AuthCardForm } from "./AuthModal";
import { formatInterestedPeopleCount } from "@/components/courses/CourseInterestButton";
import { DiscordCommunityCard } from "@/components/community/DiscordCommunityCard";

export function AccountDashboardView({
  navigation,
}: {
  navigation: SidebarNavigation;
}) {
  const {
    user,
    loading,
    activeCourses,
    interestedCourseSlugs,
    interestCounts,
    logout,
    toggleCourseInterest,
    completeAuthSuccess,
  } = useAuth();
  const [guestTab, setGuestTab] = useState<AuthModalTab>("register");
  const [pendingRemovalSlug, setPendingRemovalSlug] = useState<string | null>(
    null,
  );

  const availableCourses = SPORTNOTES_COURSES.filter(
    (c) => c.availability === "available",
  );
  const enrolledCourses = availableCourses.filter((c) =>
    hasCourseAccess(c.slug, user, activeCourses),
  );
  const observedCourses = interestedCourseSlugs
    .map((slug) => resolveInterestTarget(slug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  async function handleRemoveInterest(slug: string, title: string) {
    setPendingRemovalSlug(slug);
    try {
      await toggleCourseInterest(slug, title);
    } finally {
      setPendingRemovalSlug(null);
    }
  }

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
            <li
              aria-current="page"
              className="min-w-0 truncate font-medium text-zinc-800 dark:text-zinc-200"
            >
              Moje konto
            </li>
          </ol>
        </nav>

        {loading ? (
          <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 dark:border-[#222227] dark:bg-[#09090B] dark:text-zinc-400">
            Wczytywanie danych konta...
          </div>
        ) : !user ? (
          <div className="mx-auto max-w-2xl space-y-6">
            <div
              data-testid="account-guest-card"
              className="mx-auto max-w-md rounded-2xl border border-slate-300/80 bg-white p-6 shadow-[0_2px_10px_rgba(15,23,42,0.04)] sm:p-7 dark:border-[#222227] dark:bg-[#09090B] dark:shadow-none"
            >
              <div className="mb-4">
                <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-slate-600 dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-400">
                  <Sparkles
                    className="size-3.5 text-emerald-600 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                  Konto ucznia SportNotes
                </div>
                <h1 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-zinc-50">
                  Zaloguj się lub załóż konto
                </h1>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                  Obserwuj planowane kursy maturalne i sportowe oraz zapisz się na
                  powiadomienia przed premierą.
                </p>
              </div>

              <AuthCardForm
                tab={guestTab}
                onTabChange={setGuestTab}
                onSuccess={completeAuthSuccess}
                source="konto"
              />
            </div>

            <DiscordCommunityCard />
          </div>
        ) : (
          <div className="mx-auto max-w-4xl space-y-6">
            {/* Profile Header Card */}
            <section
              data-testid="account-profile-card"
              className="rounded-2xl border border-slate-300/80 bg-white p-6 shadow-[0_2px_10px_rgba(15,23,42,0.04)] sm:p-7 dark:border-[#222227] dark:bg-[#09090B] dark:shadow-none"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-center gap-4">
                  <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-slate-900 text-xl font-bold text-white dark:bg-zinc-100 dark:text-zinc-950">
                    {user.imie.trim().charAt(0).toUpperCase() || "S"}
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h1 className="truncate text-2xl font-bold tracking-tight text-slate-950 dark:text-zinc-50">
                        {user.imie}
                      </h1>
                      <span className="rounded-full border border-emerald-300/80 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800 dark:border-emerald-700/60 dark:bg-emerald-950/40 dark:text-emerald-300">
                        Konto ucznia
                      </span>
                    </div>
                    <p className="mt-1 flex items-center gap-1.5 truncate text-sm text-slate-600 dark:text-zinc-400">
                      <Mail className="size-3.5 shrink-0" aria-hidden="true" />
                      <span className="truncate">{user.email}</span>
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => void logout()}
                  data-testid="account-logout-btn"
                  className="focus-ring inline-flex min-h-[40px] shrink-0 items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50 dark:border-zinc-700 dark:bg-[#121215] dark:text-zinc-200 dark:hover:border-zinc-600 dark:hover:bg-zinc-800"
                >
                  <LogOut className="size-3.5 shrink-0" aria-hidden="true" />
                  <span>Wyloguj się</span>
                </button>
              </div>
            </section>

            {/* Discord Matura 90%+ Funnel */}
            <DiscordCommunityCard />

            {/* Section 1: Active Courses */}
            <section
              aria-labelledby="account-active-heading"
              className="rounded-2xl border border-slate-300/80 bg-white p-6 shadow-[0_2px_10px_rgba(15,23,42,0.04)] sm:p-7 dark:border-[#222227] dark:bg-[#09090B] dark:shadow-none"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <GraduationCap
                    className="size-5 shrink-0 text-emerald-600 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                  <h2
                    id="account-active-heading"
                    className="text-lg font-bold tracking-tight text-slate-950 dark:text-zinc-50"
                  >
                    Twoje aktywne kursy
                  </h2>
                </div>
                <Link
                  href="/kursy"
                  className="focus-ring text-xs font-semibold text-slate-700 underline-offset-4 hover:underline dark:text-zinc-300"
                >
                  Przeglądaj katalog kursów →
                </Link>
              </div>

              {enrolledCourses.length > 0 ? (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {enrolledCourses.map((course) => (
                    <Link
                      key={course.slug}
                      href={`/kursy/${course.slug}`}
                      className="focus-ring flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-4 transition-colors hover:border-slate-300 hover:bg-slate-100/70 dark:border-zinc-800 dark:bg-[#121215] dark:hover:border-zinc-700"
                    >
                      <div>
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                          <CheckCircle2 className="size-3.5" aria-hidden="true" />
                          Dostęp aktywny
                        </span>
                        <h3 className="mt-1 text-sm font-bold text-slate-900 dark:text-zinc-100">
                          {course.title}
                        </h3>
                      </div>
                      <span className="mt-3 text-xs font-semibold text-slate-700 dark:text-zinc-300">
                        Przejdź do kursu →
                      </span>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-zinc-800 dark:bg-[#121215]">
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                    Moduł 1 (4 lekcje) w kursach{" "}
                    <strong className="font-semibold text-slate-900 dark:text-zinc-100">
                      Matura z Biologii PR
                    </strong>{" "}
                    i{" "}
                    <strong className="font-semibold text-slate-900 dark:text-zinc-100">
                      Matura z Chemii PR
                    </strong>{" "}
                    jest dostępny za darmo. Po zakupie pełnego kursu lub Pakietu
                    (249 zł) aktywny dostęp pojawi się w tym miejscu
                    automatycznie.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Link
                      href="/platnosc?product=pakiet-biologia-chemia"
                      className="focus-ring inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-700 dark:bg-emerald-500 dark:text-zinc-950"
                    >
                      Pakiet Biologia + Chemia (249 zł) →
                    </Link>
                    <Link
                      href="/kursy/matura-biologia-rozszerzona"
                      className="focus-ring inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-slate-900 px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-zinc-100 dark:text-zinc-950"
                    >
                      Biologia PR →
                    </Link>
                    <Link
                      href="/kursy/matura-chemia-rozszerzona"
                      className="focus-ring inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-1.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-zinc-700 dark:bg-[#09090B] dark:text-zinc-200"
                    >
                      Chemia PR →
                    </Link>
                  </div>
                </div>
              )}
            </section>

            {/* Section 2: Observed Upcoming Courses */}
            <section
              aria-labelledby="account-observed-heading"
              data-testid="account-interested-courses"
              className="rounded-2xl border border-slate-300/80 bg-white p-6 shadow-[0_2px_10px_rgba(15,23,42,0.04)] sm:p-7 dark:border-[#222227] dark:bg-[#09090B] dark:shadow-none"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <UserIcon
                    className="size-5 shrink-0 text-slate-700 dark:text-zinc-300"
                    aria-hidden="true"
                  />
                  <h2
                    id="account-observed-heading"
                    className="text-lg font-bold tracking-tight text-slate-950 dark:text-zinc-50"
                  >
                    Planowane kursy, które obserwujesz
                  </h2>
                </div>
                <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-0.5 text-xs font-semibold text-slate-700 dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-300">
                  {observedCourses.length}
                </span>
              </div>

              {observedCourses.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-5 text-sm text-slate-600 dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-400">
                  Nie obserwujesz jeszcze żadnego planowanego kursu. Przejdź do
                  katalogu i kliknij{" "}
                  <strong className="font-semibold text-slate-900 dark:text-zinc-200">
                    Zgłoś zainteresowanie
                  </strong>{" "}
                  przy kursach w przygotowaniu.
                  <div className="mt-3">
                    <Link
                      href="/kursy"
                      className="focus-ring inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-slate-900 px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-zinc-100 dark:text-zinc-950"
                    >
                      <BookOpen className="size-3.5" aria-hidden="true" />
                      Przejdź do katalogu kursów →
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  {observedCourses.map((course) => {
                    const count = interestCounts[course.slug] ?? 1;
                    const removing = pendingRemovalSlug === course.slug;
                    return (
                      <div
                        key={course.slug}
                        data-testid={`observed-course-${course.slug}`}
                        className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50/75 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-zinc-800 dark:bg-[#121215]"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-full border border-slate-300/80 bg-white px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-600 dark:border-zinc-700 dark:bg-[#09090B] dark:text-zinc-400">
                              Dostępne w przyszłości
                            </span>
                            {count > 0 && (
                              <span className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                                {formatInterestedPeopleCount(count)}
                              </span>
                            )}
                          </div>
                          <h3 className="mt-1.5 text-sm font-bold text-slate-950 dark:text-zinc-100">
                            <Link
                              href={course.href}
                              className="focus-ring rounded-sm hover:underline"
                            >
                              {course.title}
                            </Link>
                          </h3>
                        </div>

                        <button
                          type="button"
                          disabled={removing}
                          onClick={() =>
                            void handleRemoveInterest(course.slug, course.title)
                          }
                          data-testid={`remove-interest-${course.slug}`}
                          className="focus-ring inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 rounded-full border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-700 disabled:opacity-60 dark:border-zinc-700 dark:bg-[#09090B] dark:text-zinc-300 dark:hover:border-red-800 dark:hover:bg-red-950/30 dark:hover:text-red-300"
                        >
                          <BellOff className="size-3.5 shrink-0" aria-hidden="true" />
                          <span>Usuń zainteresowanie</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}
