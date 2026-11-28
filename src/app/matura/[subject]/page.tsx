import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookOpen, Box, FileText, FlaskConical, GraduationCap, Home } from "lucide-react";
import { MaturaComingSoonCard } from "@/components/matura/MaturaComingSoonCard";

type ComingSoonSubject = "fizyka" | "matematyka" | "informatyka";

const SUBJECT_CONFIG: Record<
  ComingSoonSubject,
  {
    title: string;
    levelLabel: string;
    theoryHref: string;
    description: string;
  }
> = {
  fizyka: {
    title: "Fizyka",
    levelLabel: "Poziom Rozszerzony • Formuła 2023 i 2015",
    theoryHref: "/theory/fizyka",
    description:
      "Pełne skany arkuszy CKE 1:1 z fizyki są w przygotowaniu. Tymczasem korzystaj z otwartego podręcznika OER Fizyka na stronie SportNotes.",
  },
  matematyka: {
    title: "Matematyka",
    levelLabel: "Poziom Podstawowy i Rozszerzony • Formuła 2023 i 2015",
    theoryHref: "/theory/matematyka",
    description:
      "Pełne skany arkuszy CKE 1:1 z matematyki są w przygotowaniu. Tymczasem korzystaj z otwartego podręcznika OER Matematyka na stronie SportNotes.",
  },
  informatyka: {
    title: "Informatyka",
    levelLabel: "Poziom Rozszerzony • Formuła 2023 i 2015",
    theoryHref: "/theory/informatyka",
    description:
      "Pełne skany arkuszy CKE 1:1 z informatyki są w przygotowaniu. Tymczasem korzystaj z otwartego podręcznika OER Informatyka na stronie SportNotes.",
  },
};

export const dynamicParams = false;

export function generateStaticParams(): { subject: ComingSoonSubject }[] {
  return [
    { subject: "fizyka" },
    { subject: "matematyka" },
    { subject: "informatyka" },
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ subject: string }>;
}): Promise<Metadata> {
  const { subject } = await params;
  const cfg = SUBJECT_CONFIG[subject as ComingSoonSubject];
  if (!cfg) {
    return { title: "Arkusze CKE — W przygotowaniu" };
  }
  return {
    title: `Matura ${cfg.title} — Arkusze CKE (w przygotowaniu)`,
    description: cfg.description,
  };
}

export default async function MaturaComingSoonSubjectPage({
  params,
}: {
  params: Promise<{ subject: string }>;
}) {
  const { subject } = await params;
  if (!(subject in SUBJECT_CONFIG)) {
    notFound();
  }
  const slug = subject as ComingSoonSubject;
  const cfg = SUBJECT_CONFIG[slug];

  return (
    <div className="l-container overflow-x-clip pb-16 pt-[max(2.25rem,calc(env(safe-area-inset-top)+1rem))] sm:pb-24">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-[#222227]">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
          <Link
            href="/"
            className="focus-ring inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-slate-700 transition-colors hover:border-teal-600/50 hover:text-teal-800 dark:border-[#222227] dark:bg-[#09090B] dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:text-white"
          >
            <Home className="size-3.5 shrink-0" aria-hidden="true" />
            Strona główna
          </Link>
          <Link
            href={cfg.theoryHref}
            className="focus-ring inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-slate-700 transition-colors hover:border-teal-600/50 hover:text-teal-800 dark:border-[#222227] dark:bg-[#09090B] dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:text-white"
          >
            <BookOpen className="size-3.5 shrink-0" aria-hidden="true" />
            Podręcznik: {cfg.title}
          </Link>
          <Link
            href="/atlas"
            className="focus-ring inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-slate-700 transition-colors hover:border-teal-600/50 hover:text-teal-800 dark:border-[#222227] dark:bg-[#09090B] dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:text-white"
          >
            <Box className="size-3.5 shrink-0" aria-hidden="true" />
            Atlas 3D Pro
          </Link>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <Link
            href="/matura/biologia"
            className="focus-ring inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50/70 px-3.5 py-1.5 font-medium text-emerald-800 transition-colors hover:border-emerald-500 hover:bg-emerald-100/70 dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-300"
          >
            <FileText className="size-3.5 shrink-0" aria-hidden="true" />
            Arkusze Biologia (1:1)
          </Link>
          <Link
            href="/matura/chemia"
            className="focus-ring inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-blue-200/80 bg-blue-50/70 px-3.5 py-1.5 font-medium text-blue-800 transition-colors hover:border-blue-500 hover:bg-blue-100/70 dark:border-blue-500/25 dark:bg-blue-500/10 dark:text-blue-300"
          >
            <FlaskConical className="size-3.5 shrink-0" aria-hidden="true" />
            Arkusze Chemia (1:1)
          </Link>
        </div>
      </div>

      <nav aria-label="Okruszki" className="pb-4 text-sm">
        <ol className="flex min-w-0 flex-wrap items-center gap-1.5 text-slate-500 dark:text-zinc-400">
          <li>
            <Link href="/" className="focus-ring rounded-sm hover:text-slate-900 dark:hover:text-zinc-100">
              Strona główna
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/matura" className="focus-ring rounded-sm hover:text-slate-900 dark:hover:text-zinc-100">
              Matura CKE
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="min-w-0 truncate font-medium text-slate-800 dark:text-zinc-200">
            {cfg.title}
          </li>
        </ol>
      </nav>

      <div className="mb-8">
        <h1 className="flex items-center gap-2.5 text-3xl font-bold tracking-tight text-slate-900 dark:text-zinc-100 sm:text-4xl">
          <GraduationCap className="size-7 shrink-0 text-teal-600 dark:text-emerald-400 sm:size-8" aria-hidden="true" />
          <span>Matura CKE — {cfg.title}</span>
        </h1>
        <p className="mt-2 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-zinc-400">
          {cfg.description}
        </p>
      </div>

      <MaturaComingSoonCard
        subjectSlug={slug}
        subjectTitle={cfg.title}
        levelLabel={cfg.levelLabel}
        theoryHref={cfg.theoryHref}
      />
    </div>
  );
}
