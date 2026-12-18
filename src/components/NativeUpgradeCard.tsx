"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { useAuth } from "@/components/auth/auth-context";
import { hasAnyProAccess } from "@/lib/pricing";
import {
  trackNativeCardClick,
  type NativeCardPlacement,
} from "@/lib/metaPixel";

export const NATIVE_UPGRADE_DISMISS_PREFIX =
  "sportnotes_native_upgrade_dismissed:";

export const NATIVE_UPGRADE_COPY: Record<NativeCardPlacement, string> = {
  arkusz:
    "Podoba Ci się szybki klucz CKE? W pełnej wersji masz komplet lekcji ze schematami dokładnie pod te wymagania.",
  lekcja:
    "To dopiero darmowy Moduł 1 — odblokuj pełny kurs pod klucz CKE i cały Atlas Anatomii 3D.",
};

export function getNativeUpgradeDismissKey(
  placement: NativeCardPlacement,
): string {
  return `${NATIVE_UPGRADE_DISMISS_PREFIX}${placement}`;
}

export function isNativeUpgradeDismissed(
  placement: NativeCardPlacement,
): boolean {
  if (typeof window === "undefined") return false;
  try {
    return (
      window.sessionStorage.getItem(getNativeUpgradeDismissKey(placement)) ===
      "1"
    );
  } catch {
    return false;
  }
}

export function dismissNativeUpgrade(placement: NativeCardPlacement): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(getNativeUpgradeDismissKey(placement), "1");
  } catch {
    // Ignore storage write errors in restricted browsing modes
  }
}

export function shouldShowNativeUpgradeCard(params: {
  loading: boolean;
  user: { rola?: string } | null | undefined;
  activeCourses: readonly string[];
  dismissed: boolean;
}): boolean {
  if (params.loading || params.dismissed) return false;
  if (hasAnyProAccess(params.user, params.activeCourses)) return false;
  return true;
}

export function NativeUpgradeCard({
  placement,
  href = "/platnosc",
}: {
  placement: NativeCardPlacement;
  href?: string;
}) {
  const { user, activeCourses, loading } = useAuth();
  const [mounted, setMounted] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    setDismissed(isNativeUpgradeDismissed(placement));
    setMounted(true);
  }, [placement]);

  if (
    !mounted ||
    !shouldShowNativeUpgradeCard({
      loading,
      user,
      activeCourses,
      dismissed,
    })
  ) {
    return null;
  }

  function handleDismiss() {
    dismissNativeUpgrade(placement);
    setDismissed(true);
  }

  return (
    <aside
      aria-label="SportNotes PRO"
      data-testid={`native-upgrade-card-${placement}`}
      className="relative rounded-2xl border border-slate-200/90 bg-slate-50/85 px-4 py-3.5 text-slate-900 transition-colors dark:border-zinc-800/90 dark:bg-[#111114] dark:text-zinc-100 sm:px-5 sm:py-4"
    >
      <div className="flex flex-col gap-3 pr-7 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <div className="min-w-0 space-y-1">
          <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-emerald-700 dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-400">
            SportNotes PRO
          </span>
          <p className="text-xs leading-relaxed text-slate-700 dark:text-zinc-300 sm:text-[13px]">
            {NATIVE_UPGRADE_COPY[placement]}
          </p>
        </div>

        <Link
          href={href}
          onClick={() => trackNativeCardClick(placement)}
          className="focus-ring inline-flex min-h-[38px] shrink-0 items-center justify-center self-start rounded-full border border-slate-300 bg-white px-4 py-1.5 text-xs font-semibold text-slate-900 transition-colors hover:border-emerald-500/50 hover:text-emerald-700 dark:border-zinc-700 dark:bg-[#18181c] dark:text-zinc-100 dark:hover:border-emerald-500/50 dark:hover:text-emerald-300 sm:self-center"
        >
          <span>Zobacz pełny dostęp →</span>
        </Link>
      </div>

      <button
        type="button"
        onClick={handleDismiss}
        aria-label="Ukryj tę podpowiedź"
        title="Ukryj na czas sesji"
        className="focus-ring absolute right-2.5 top-2.5 inline-flex size-7 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-200/70 hover:text-slate-700 dark:text-zinc-500 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
      >
        <X className="size-3.5" aria-hidden="true" />
      </button>
    </aside>
  );
}
