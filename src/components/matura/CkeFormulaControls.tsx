"use client";

import { useCallback, useEffect, useState } from "react";
import type { CkeFormula, CkeTopicStatus } from "@/server/models";
import {
  CURRICULUM_VIEW_MODE_STORAGE_KEY,
  isTierRequiredInMode,
  normalizeCurriculumTier,
  type CurriculumTier,
  type CurriculumViewMode,
} from "@/types/curriculum";
import { cn } from "@/lib/utils";

export type FormulaFilterMode = "all" | "2023" | "2015";
export { isTierRequiredInMode };

const VIEW_MODE_CHANGE_EVENT = "curriculum-view-mode-change";

function inferInitialMode(pathOrSubject?: string): CurriculumViewMode {
  if (pathOrSubject) {
    if (pathOrSubject.includes("2023")) return "matura-2023";
    if (pathOrSubject.includes("2015")) return "matura-2015";
  }
  return "full";
}

function isValidCurriculumViewMode(val: unknown): val is CurriculumViewMode {
  return (
    val === "full" ||
    val === "matura-2023" ||
    val === "matura-2015" ||
    val === "cke-exams"
  );
}

/**
 * Shared 4-Mode curriculum view state persisted in `localStorage` under
 * `curriculum_view_mode` and synchronized across components (landing grid,
 * left chapter nav, chapter header, and right-side TOC drawer).
 */
export function useCurriculumViewMode(
  pathOrSubject?: string,
): [CurriculumViewMode, (next: CurriculumViewMode) => void] {
  const [mode, setModeState] = useState<CurriculumViewMode>(() =>
    inferInitialMode(pathOrSubject),
  );

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CURRICULUM_VIEW_MODE_STORAGE_KEY);
      if (isValidCurriculumViewMode(saved)) {
        setModeState(saved);
        return;
      }
    } catch {
      // Ignore storage access errors in private mode / SSR guards.
    }
    setModeState(inferInitialMode(pathOrSubject));
  }, [pathOrSubject]);

  useEffect(() => {
    const onCustomChange = (evt: Event) => {
      const detail = (evt as CustomEvent<CurriculumViewMode>).detail;
      if (isValidCurriculumViewMode(detail)) {
        setModeState(detail);
      }
    };
    const onStorageChange = (evt: StorageEvent) => {
      if (
        evt.key === CURRICULUM_VIEW_MODE_STORAGE_KEY &&
        isValidCurriculumViewMode(evt.newValue)
      ) {
        setModeState(evt.newValue);
      }
    };
    window.addEventListener(VIEW_MODE_CHANGE_EVENT, onCustomChange);
    window.addEventListener("storage", onStorageChange);
    return () => {
      window.removeEventListener(VIEW_MODE_CHANGE_EVENT, onCustomChange);
      window.removeEventListener("storage", onStorageChange);
    };
  }, []);

  const setMode = useCallback((next: CurriculumViewMode) => {
    setModeState(next);
    try {
      window.localStorage.setItem(CURRICULUM_VIEW_MODE_STORAGE_KEY, next);
      window.dispatchEvent(
        new CustomEvent<CurriculumViewMode>(VIEW_MODE_CHANGE_EVENT, {
          detail: next,
        }),
      );
    } catch {
      // Ignore storage write errors.
    }
  }, []);

  return [mode, setMode];
}

const MONOCHROME_BADGE_CLASS =
  "inline-flex shrink-0 items-center rounded-full border px-2.5 py-0.5 text-[10px] font-semibold tracking-wider uppercase";

export function CkeStatusBadge({
  status,
  tier,
  compact = false,
  className,
}: {
  status?: CkeTopicStatus | CurriculumTier;
  tier?: CurriculumTier;
  compact?: boolean;
  className?: string;
}) {
  if (!status && !tier) return null;

  const resolvedTier = normalizeCurriculumTier(tier ?? status);
  const label =
    resolvedTier === "cke-2023-only"
      ? compact
        ? "FORMUŁA 2023"
        : "FORMUŁA 2023 (NOWA MATURA)"
      : resolvedTier === "cke-2015-only"
        ? "FORMUŁA 2015"
        : resolvedTier === "academic-extra"
          ? "EXTRA / STUDIA"
          : compact
            ? "CKE RDZEŃ"
            : "CKE RDZEŃ (2015 I 2023)";

  const variantClass =
    resolvedTier === "cke-2023-only"
      ? "border-teal-200/80 bg-teal-50 text-teal-800 dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-300"
      : "border-slate-200 bg-slate-100 text-slate-700 dark:border-[#222227] dark:bg-[#121215] dark:text-zinc-300";

  return <span className={cn(MONOCHROME_BADGE_CLASS, variantClass, className)}>{label}</span>;
}

/**
 * 4-Mode Segmented Control Switcher:
 * 1) Full Knowledge (100% + Extra)
 * 2) Formuła 2023 (Nowa matura)
 * 3) Formuła 2015
 * 4) Official CKE Exams
 */
export function CurriculumModeSwitcher({
  value,
  onChange,
  className,
  compact = false,
}: {
  value: CurriculumViewMode;
  onChange: (mode: CurriculumViewMode) => void;
  className?: string;
  compact?: boolean;
}) {
  const options: {
    id: CurriculumViewMode;
    label: string;
    shortLabel: string;
  }[] = [
    {
      id: "full",
      label: "Pełna Wiedza (100% + Extra)",
      shortLabel: "Pełna (100%)",
    },
    {
      id: "matura-2023",
      label: "Formuła 2023 (Nowa matura)",
      shortLabel: "Formuła 2023",
    },
    {
      id: "matura-2015",
      label: "Formuła 2015",
      shortLabel: "Formuła 2015",
    },
    {
      id: "cke-exams",
      label: "Oficjalne Arkusze CKE",
      shortLabel: "Arkusze CKE",
    },
  ];

  return (
    <div
      role="group"
      aria-label="Przełącznik trybu programu nauczania i arkuszy CKE"
      className={cn(
        "grid w-full grid-cols-2 gap-1 rounded-2xl border border-slate-200 bg-slate-100/90 p-1 text-xs dark:border-[#222227] dark:bg-[#09090B]",
        !compact && "sm:grid-cols-4",
        className,
      )}
    >
      {options.map((opt) => {
        const active = value === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => onChange(opt.id)}
            aria-pressed={active}
            className={cn(
              "rounded-full border px-3 py-1.5 font-medium transition-colors focus-ring truncate text-center",
              active
                ? "border-teal-600/30 bg-white text-teal-800 shadow-xs dark:border-emerald-500/35 dark:bg-zinc-800 dark:text-zinc-100"
                : "border-transparent text-slate-600 hover:bg-white/70 hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-[#121215] dark:hover:text-zinc-200",
            )}
            title={opt.label}
          >
            {compact ? opt.shortLabel : opt.label}
          </button>
        );
      })}
    </div>
  );
}

/** Legacy 3-mode switcher retained for backwards compatibility. */
export function CkeFormulaSwitcher({
  value,
  onChange,
  className,
  compact = false,
}: {
  value: FormulaFilterMode;
  onChange: (mode: FormulaFilterMode) => void;
  className?: string;
  compact?: boolean;
}) {
  const options: { id: FormulaFilterMode; label: string; shortLabel: string }[] = [
    { id: "all", label: "Wszystkie", shortLabel: "Wszystkie" },
    { id: "2023", label: "Formuła 2023 (Nowa matura)", shortLabel: "Formuła 2023" },
    { id: "2015", label: "Formuła 2015", shortLabel: "Formuła 2015" },
  ];

  return (
    <div
      role="group"
      aria-label="Filtr formuły maturalnej CKE"
      className={cn(
        "inline-flex w-full items-center rounded-full border border-slate-200 bg-slate-100/90 p-1 text-xs dark:border-[#222227] dark:bg-[#09090B]",
        className,
      )}
    >
      {options.map((opt) => {
        const active = value === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => onChange(opt.id)}
            aria-pressed={active}
            className={cn(
              "flex-1 rounded-full border px-2.5 py-1.5 font-medium transition-colors focus-ring whitespace-nowrap",
              active
                ? "border-teal-600/30 bg-white text-teal-800 shadow-xs dark:border-emerald-500/35 dark:bg-zinc-800 dark:text-zinc-100"
                : "border-transparent text-slate-600 hover:bg-white/70 hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-[#121215] dark:hover:text-zinc-200",
            )}
          >
            {compact ? opt.shortLabel : opt.label}
          </button>
        );
      })}
    </div>
  );
}

export function matchesFormulaFilter(
  mode: FormulaFilterMode,
  formulas?: CkeFormula[],
  status?: CkeTopicStatus,
): boolean {
  if (mode === "all") return true;
  if (formulas && formulas.length > 0) {
    return formulas.includes(mode);
  }
  if (!status || status === "core") return true;
  if (mode === "2023") return status === "2023-only";
  if (mode === "2015") return status === "2015-only";
  return true;
}

export function defaultFormulaForPath(pathOrSubject?: string): FormulaFilterMode {
  if (!pathOrSubject) return "all";
  if (pathOrSubject.includes("2023")) return "2023";
  if (pathOrSubject.includes("2015")) return "2015";
  return "all";
}
