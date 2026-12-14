"use client";

import { useState } from "react";
import { BellPlus, BellRing, Loader2, Users } from "lucide-react";
import { useAuth } from "@/components/auth/auth-context";

export function formatInterestedPeopleCount(count: number): string {
  if (!Number.isFinite(count) || count <= 0) {
    return "0 osób zainteresowanych";
  }
  const n = Math.trunc(count);
  if (n === 1) {
    return "1 osoba zainteresowana";
  }
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return `${n} osoby zainteresowane`;
  }
  return `${n} osób zainteresowanych`;
}

export function CourseInterestButton({
  courseSlug,
  courseTitle,
  idleLabel = "Zgłoś zainteresowanie",
  savedLabel = "Zainteresowanie zapisane ✓",
}: {
  courseSlug: string;
  courseTitle: string;
  idleLabel?: string;
  savedLabel?: string;
}) {
  const { user, interestedCourseSlugs, interestCounts, toggleCourseInterest } =
    useAuth();
  const [submitting, setSubmitting] = useState(false);

  const count = interestCounts[courseSlug] ?? 0;
  const isInterested =
    Boolean(user) && interestedCourseSlugs.includes(courseSlug);

  async function handleClick() {
    setSubmitting(true);
    try {
      await toggleCourseInterest(courseSlug, courseTitle);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-2">
      {count > 0 && (
        <div
          data-testid={`interest-count-${courseSlug}`}
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-300/80 bg-white px-3 py-1 text-[11px] font-semibold text-slate-700 dark:border-zinc-700 dark:bg-[#121215] dark:text-zinc-300"
        >
          <Users className="size-3.5 shrink-0 text-slate-500 dark:text-zinc-400" aria-hidden="true" />
          <span>{formatInterestedPeopleCount(count)}</span>
        </div>
      )}

      <button
        type="button"
        disabled={submitting}
        onClick={() => void handleClick()}
        data-testid={`interest-btn-${courseSlug}`}
        className={`focus-ring inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors disabled:opacity-60 ${
          isInterested
            ? "border-emerald-500/45 bg-emerald-500/15 text-emerald-900 hover:bg-emerald-500/20 dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-200 dark:hover:bg-emerald-500/25"
            : "border-slate-300 bg-white text-slate-900 hover:border-slate-400 hover:bg-slate-100 dark:border-zinc-700 dark:bg-[#121215] dark:text-zinc-100 dark:hover:border-zinc-600 dark:hover:bg-zinc-800"
        }`}
      >
        {submitting ? (
          <Loader2 className="size-3.5 shrink-0 animate-spin" aria-hidden="true" />
        ) : isInterested ? (
          <BellRing className="size-3.5 shrink-0" aria-hidden="true" />
        ) : (
          <BellPlus className="size-3.5 shrink-0" aria-hidden="true" />
        )}
        <span>
          {isInterested ? savedLabel : idleLabel}
        </span>
      </button>

      {!user && (
        <p className="text-center text-[11px] text-slate-500 dark:text-zinc-400">
          Wymaga darmowego konta — poinformujemy Cię przed premierą
        </p>
      )}
    </div>
  );
}
