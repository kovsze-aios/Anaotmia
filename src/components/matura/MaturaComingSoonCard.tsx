import Link from "next/link";
import { ArrowRight, BookOpen, Clock, FileText } from "lucide-react";
import { getSubjectAccentClasses } from "@/components/subjectCatalog";

export interface MaturaComingSoonCardProps {
  subjectSlug: "fizyka" | "matematyka" | "informatyka";
  subjectTitle: string;
  levelLabel: string;
  theoryHref: string;
  coursesHref?: string;
}

export function MaturaComingSoonCard({
  subjectSlug,
  subjectTitle,
  levelLabel,
  theoryHref,
  coursesHref = "/kursy",
}: MaturaComingSoonCardProps) {
  const accent = getSubjectAccentClasses(subjectSlug);

  return (
    <div className="relative overflow-hidden rounded-xl border border-slate-300 bg-white p-6 shadow-sm dark:border-[#2a2a32] dark:bg-[#0D0D11] sm:p-7">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-1.5"
        style={{ background: accent.color }}
      />
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <span
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-2xl leading-none shadow-sm ring-1 ring-inset ring-black/10 dark:ring-white/15"
            style={{ background: accent.color }}
          >
            <span aria-hidden="true">{accent.icon}</span>
          </span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
              {levelLabel}
            </p>
            <h3 className="mt-0.5 text-lg font-bold tracking-tight text-slate-900 dark:text-zinc-100">
              Arkusze CKE 1:1 — {subjectTitle}
            </h3>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-amber-300/80 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800 dark:border-amber-500/35 dark:bg-amber-500/15 dark:text-amber-300">
          <Clock className="size-3.5 shrink-0" aria-hidden="true" />
          W przygotowaniu — wkrótce
        </span>
      </div>

      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-zinc-300">
        Pełne skany arkuszy CKE 1:1 z naniesionymi rozwiązaniami dla tego przedmiotu są
        aktualnie w przygotowaniu. Już teraz możesz korzystać z darmowego podręcznika OER oraz
        zweryfikowanych arkuszy 1:1 z Biologii i Chemii.
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-2.5">
        <Link
          href={theoryHref}
          className="focus-ring inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold text-white shadow-xs transition-opacity hover:opacity-90"
          style={{ background: accent.color }}
        >
          <BookOpen className="size-3.5 shrink-0" aria-hidden="true" />
          <span>Przejdź do podręcznika</span>
          <ArrowRight className="size-3.5 shrink-0" aria-hidden="true" />
        </Link>

        <Link
          href="/matura/biologia"
          className="focus-ring inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-[#2e7d32] hover:bg-slate-50 dark:border-[#222227] dark:bg-[#121215] dark:text-zinc-200 dark:hover:border-[#2e7d32] dark:hover:text-white"
        >
          <FileText className="size-3.5 shrink-0" aria-hidden="true" />
          <span>Arkusze Biologia 1:1</span>
          <ArrowRight className="size-3.5 shrink-0" aria-hidden="true" />
        </Link>

        <Link
          href="/matura/chemia"
          className="focus-ring inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-purple-300/80 bg-purple-50/80 px-3.5 py-2 text-xs font-semibold text-purple-900 transition-colors hover:border-[#6a1b9a] hover:bg-purple-100/80 dark:border-purple-500/30 dark:bg-purple-500/10 dark:text-purple-300"
        >
          <span aria-hidden="true">🧪</span>
          <span>Arkusze Chemia 1:1</span>
          <ArrowRight className="size-3.5 shrink-0" aria-hidden="true" />
        </Link>

        {coursesHref && (
          <Link
            href={coursesHref}
            className="focus-ring inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300/80 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-100 dark:border-[#27272A] dark:bg-[#16161B] dark:text-zinc-200"
          >
            <span>Zobacz ścieżki kursów</span>
            <ArrowRight className="size-3.5 shrink-0" aria-hidden="true" />
          </Link>
        )}
      </div>
    </div>
  );
}
