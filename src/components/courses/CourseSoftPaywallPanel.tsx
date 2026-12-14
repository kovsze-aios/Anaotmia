"use client";

import Link from "next/link";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Lock,
  Share2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useAuth } from "@/components/auth/auth-context";
import {
  buildParentPaymentUrl,
  getProductBySlug,
  SPORTNOTES_PRODUCTS,
  type ProductSlug,
} from "@/lib/pricing";
import type { SportNotesCourse, SportNotesLesson } from "@/types/courses";

function formatPolishCount(
  count: number,
  one: string,
  few: string,
  many: string,
): string {
  const n = Math.max(0, Math.trunc(count));
  if (n === 1) return `1 ${one}`;
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return `${n} ${few}`;
  }
  return `${n} ${many}`;
}

export function CourseSoftPaywallPanel({
  course,
  lesson,
  moduleTitle,
  moduleNumber,
  lessonNumber,
  totalLessons,
  trapCount,
  drillCount,
  prevLesson,
  nextLesson,
  onSelectLesson,
}: {
  course: SportNotesCourse;
  lesson: SportNotesLesson;
  moduleTitle: string;
  moduleNumber: number;
  lessonNumber: number;
  totalLessons: number;
  trapCount: number;
  drillCount: number;
  prevLesson?: SportNotesLesson;
  nextLesson?: SportNotesLesson;
  onSelectLesson: (lessonId: string) => void;
}) {
  const { user, openAuthModal, showToast } = useAuth();

  const singleProductSlug: ProductSlug =
    course.slug === "matura-chemia-rozszerzona"
      ? "matura-chemia-rozszerzona"
      : "matura-biologia-rozszerzona";
  const singleProduct =
    getProductBySlug(singleProductSlug) ??
    SPORTNOTES_PRODUCTS["matura-biologia-rozszerzona"];
  const bundleProduct = SPORTNOTES_PRODUCTS["pakiet-biologia-chemia"];

  const previewText =
    lesson.coreExplanation?.[0]?.replace(/<[^>]+>/g, " ").trim().slice(0, 260) ||
    lesson.summary;

  async function handleCopyParentLink() {
    if (!user) {
      openAuthModal({ tab: "register" });
      showToast(
        "Załóż najpierw darmowe konto ucznia, aby wygenerować link dla rodzica.",
      );
      return;
    }

    const url = buildParentPaymentUrl(
      window.location.origin,
      singleProductSlug,
      user.email,
    );

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        const ta = document.createElement("textarea");
        ta.value = url;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast(
        "Link skopiowany! Wyślij go rodzicowi — po opłaceniu BLIK-iem kurs odblokuje się automatycznie na Twoim koncie.",
      );
    } catch {
      showToast(`Skopiuj ręcznie adres płatności: ${url}`);
    }
  }

  return (
    <div
      data-testid="course-soft-paywall"
      className="rounded-xl border border-slate-200 bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.04)] sm:p-7 dark:border-[#222227] dark:bg-[#09090B] dark:shadow-none"
    >
      {/* Lesson context */}
      <div className="border-b border-slate-100 pb-5 dark:border-[#222227]">
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-zinc-300">
            Moduł {moduleNumber} • Lekcja {lessonNumber} z {totalLessons}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-slate-100 px-3 py-0.5 text-[11px] font-semibold text-slate-800 dark:border-zinc-700 dark:bg-[#121215] dark:text-zinc-200">
            <Lock className="size-3 shrink-0" aria-hidden="true" />
            Dostęp w pełnej wersji kursu
          </span>
        </div>

        <p className="text-xs font-medium text-slate-500 dark:text-zinc-400">
          {moduleTitle}
        </p>
        <h2 className="mt-1 break-words text-xl font-bold tracking-tight text-slate-950 sm:text-2xl dark:text-zinc-50">
          {lesson.title}
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
          {lesson.summary}
        </p>

        <div className="mt-4 flex flex-wrap gap-2 text-xs">
          <span className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 font-medium text-slate-700 dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-300">
            {formatPolishCount(trapCount, "pułapka CKE", "pułapki CKE", "pułapek CKE")} (0 pkt vs 1 pkt)
          </span>
          <span className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 font-medium text-slate-700 dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-300">
            {formatPolishCount(drillCount, "zadanie z kluczem CKE", "zadania z kluczem CKE", "zadań z kluczem CKE")}
          </span>
          <span className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 font-medium text-slate-700 dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-300">
            Podsumowanie audio Zofii + linki 1:1
          </span>
        </div>
      </div>

      {/* Soft Blurred Preview */}
      <div className="relative mt-5 overflow-hidden rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-[#222227] dark:bg-[#121215]">
        <p className="mb-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-zinc-400">
          Podgląd lekcji
        </p>
        <p
          aria-hidden="true"
          className="select-none text-sm leading-relaxed text-slate-700 blur-[4px] dark:text-zinc-300"
        >
          {previewText}
        </p>
      </div>

      {/* Two Side-by-Side Pricing Cards */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* Card 1: Single Course */}
        <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/75 p-5 dark:border-zinc-800 dark:bg-[#121215]">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-slate-500 dark:text-zinc-400">
              Pojedynczy przedmiot
            </span>
            <h3 className="mt-1 text-base font-bold text-slate-950 dark:text-zinc-100">
              {singleProduct.shortTitle}
            </h3>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl font-extrabold tracking-tight text-slate-950 dark:text-zinc-50">
                {singleProduct.pricePln} zł
              </span>
              <span className="text-xs text-slate-500 dark:text-zinc-400">
                jednorazowo
              </span>
            </div>
            <ul className="mt-3 space-y-1.5 text-xs text-slate-600 dark:text-zinc-400">
              <li className="flex items-start gap-2">
                <CheckCircle2
                  className="mt-0.5 size-3.5 shrink-0 text-slate-500 dark:text-zinc-400"
                  aria-hidden="true"
                />
                <span>Wszystkie 10 modułów / 40 lekcji tego kursu</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2
                  className="mt-0.5 size-3.5 shrink-0 text-slate-500 dark:text-zinc-400"
                  aria-hidden="true"
                />
                <span>Pułapki CKE, zadania z kluczem i 40 audio MP3</span>
              </li>
            </ul>
          </div>

          <Link
            href={`/platnosc?product=${encodeURIComponent(singleProduct.slug)}`}
            data-testid="paywall-buy-single"
            className="focus-ring mt-5 inline-flex min-h-[42px] w-full items-center justify-center rounded-full border border-slate-300 bg-white px-4 py-2 text-center text-xs font-semibold text-slate-900 transition-colors hover:border-slate-400 hover:bg-slate-100 dark:border-zinc-700 dark:bg-[#09090B] dark:text-zinc-100 dark:hover:border-zinc-600 dark:hover:bg-zinc-900"
          >
            Odblokuj ten kurs — {singleProduct.pricePln} zł →
          </Link>
        </div>

        {/* Card 2: Featured Bio + Chem Bundle */}
        <div className="flex min-w-0 flex-col justify-between rounded-2xl border-2 border-emerald-600/80 bg-white p-5 shadow-sm dark:border-emerald-500/70 dark:bg-[#09090B]">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                <Sparkles className="size-3 shrink-0" aria-hidden="true" />
                NAJLEPSZY WYBÓR
              </span>
              <span className="rounded-full border border-emerald-300/80 bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-900 dark:border-emerald-700/60 dark:bg-emerald-950/40 dark:text-emerald-300">
                {bundleProduct.savingsBadge}
              </span>
            </div>
            <h3 className="mt-2 text-base font-bold text-slate-950 dark:text-zinc-100">
              {bundleProduct.shortTitle}
            </h3>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl font-extrabold tracking-tight text-slate-950 dark:text-zinc-50">
                {bundleProduct.pricePln} zł
              </span>
              <span className="text-sm font-medium text-slate-400 line-through">
                {bundleProduct.compareAtPricePln} zł
              </span>
            </div>
            <ul className="mt-3 space-y-1.5 text-xs text-slate-600 dark:text-zinc-400">
              <li className="flex items-start gap-2">
                <CheckCircle2
                  className="mt-0.5 size-3.5 shrink-0 text-emerald-600 dark:text-emerald-400"
                  aria-hidden="true"
                />
                <span>Oba pełne kursy: Biologia PR + Chemia PR (80 lekcji)</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2
                  className="mt-0.5 size-3.5 shrink-0 text-emerald-600 dark:text-emerald-400"
                  aria-hidden="true"
                />
                <span>Prywatny kanał #strefa-kursantow na Discordzie</span>
              </li>
            </ul>
          </div>

          <Link
            href="/platnosc?product=pakiet-biologia-chemia"
            data-testid="paywall-buy-bundle"
            className="focus-ring mt-5 inline-flex min-h-[42px] w-full items-center justify-center rounded-full bg-emerald-600 px-4 py-2 text-center text-xs font-semibold text-white transition-colors hover:bg-emerald-700 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400"
          >
            Wybierz pakiet — {bundleProduct.pricePln} zł →
          </Link>
        </div>
      </div>

      {/* Parent-Pay Link Helper */}
      <div className="mt-4 flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-zinc-800 dark:bg-[#121215]">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-slate-900 dark:text-zinc-100">
            Płaci rodzic? Wyślij gotowy link do opłacenia BLIK-iem
          </p>
          <p className="mt-0.5 text-[11px] text-slate-600 dark:text-zinc-400">
            Po opłaceniu dostęp odblokuje się automatycznie na Twoim koncie
            ucznia.
          </p>
        </div>
        <button
          type="button"
          onClick={() => void handleCopyParentLink()}
          data-testid="paywall-parent-link-btn"
          className="focus-ring inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-1.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 dark:border-zinc-700 dark:bg-[#09090B] dark:text-zinc-200 dark:hover:bg-zinc-800"
        >
          <Share2 className="size-3.5 shrink-0" aria-hidden="true" />
          <span>Płaci rodzic? Skopiuj link do opłacenia</span>
        </button>
      </div>

      <div className="mt-4 flex items-center gap-2 text-[11px] text-slate-500 dark:text-zinc-400">
        <ShieldCheck className="size-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
        <span>
          Moduł 1 (4 lekcje), 20 arkuszy CKE 1:1, podręcznik i Atlas 3D są zawsze
          w 100% darmowe.
        </span>
      </div>

      {/* Navigation to Prev / Next */}
      <div className="mt-6 border-t border-slate-100 pt-5 pb-[max(0.25rem,env(safe-area-inset-bottom))] dark:border-[#222227]">
        <div className="mb-3 flex justify-end">
          <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-0.5 font-mono text-[11px] font-medium text-slate-600 dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-300">
            Moduł {moduleNumber} • Lekcja {lessonNumber} / {totalLessons}
          </span>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {prevLesson ? (
            <button
              type="button"
              onClick={() => onSelectLesson(prevLesson.id)}
              className="focus-ring flex min-h-[52px] w-full min-w-0 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-left text-xs transition-colors hover:border-slate-400 dark:border-[#222227] dark:bg-[#121215]"
            >
              <ChevronLeft className="size-4 shrink-0 text-slate-500" aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                  ← Poprzednia lekcja
                </p>
                <p className="truncate font-semibold text-slate-900 dark:text-zinc-100">
                  {prevLesson.title}
                </p>
              </div>
            </button>
          ) : (
            <div />
          )}
          {nextLesson && (
            <button
              type="button"
              onClick={() => onSelectLesson(nextLesson.id)}
              className="focus-ring flex min-h-[52px] w-full min-w-0 items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-right text-xs transition-colors hover:border-slate-400 dark:border-[#222227] dark:bg-[#121215]"
            >
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                  Następna lekcja →
                </p>
                <p className="truncate font-semibold text-slate-900 dark:text-zinc-100">
                  {nextLesson.title}
                </p>
              </div>
              <ChevronRight className="size-4 shrink-0 text-slate-500" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
