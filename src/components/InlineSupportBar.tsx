"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { useAuth } from "@/components/auth/auth-context";
import { hasAnyProAccess } from "@/lib/pricing";
import { getBuyCoffeeUrl } from "@/lib/social";
import {
  trackSupportBarClick,
  type SupportBarPlacement,
  type SupportBarVariant,
} from "@/lib/metaPixel";

export const INLINE_SUPPORT_DISMISS_PREFIX =
  "sportnotes_inline_support_dismissed:";

export interface AdSenseConfig {
  clientId: string;
  slotId: string;
}

export const INLINE_SUPPORT_COPY: Record<
  Exclude<SupportBarVariant, "adsense">,
  { badge: string; text: string; ctaLabel: string }
> = {
  coffee: {
    badge: "Wsparcie",
    text: "Korzystasz za darmo bez wyskakujących reklam? Postaw kawę na rozwój arkuszy CKE i Atlasu 3D.",
    ctaLabel: "Postaw kawę →",
  },
  pro: {
    badge: "Polecane",
    text: "Chcesz komplet lekcji pod klucz CKE, wszystkie schematy i pełny Atlas Anatomii 3D?",
    ctaLabel: "Zobacz PRO →",
  },
};

export function getInlineSupportDismissKey(
  placement: SupportBarPlacement,
): string {
  return `${INLINE_SUPPORT_DISMISS_PREFIX}${placement}`;
}

export function isInlineSupportDismissed(
  placement: SupportBarPlacement,
): boolean {
  if (typeof window === "undefined") return false;
  try {
    return (
      window.sessionStorage.getItem(getInlineSupportDismissKey(placement)) ===
      "1"
    );
  } catch {
    return false;
  }
}

export function dismissInlineSupport(placement: SupportBarPlacement): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(getInlineSupportDismissKey(placement), "1");
  } catch {
    // Ignore storage write errors in restricted browsing modes
  }
}

/**
 * Returns AdSense credentials ONLY when both public env vars are explicitly set.
 * When either is missing, zero third-party ad scripts are loaded.
 */
export function getAdSenseConfig(): AdSenseConfig | null {
  const clientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID?.trim() ?? "";
  const slotId = process.env.NEXT_PUBLIC_ADSENSE_SLOT_ID?.trim() ?? "";
  if (!clientId || !slotId) return null;
  return { clientId, slotId };
}

export function isAdSenseEnabled(): boolean {
  return getAdSenseConfig() !== null;
}

export function shouldShowInlineSupportBar(params: {
  loading: boolean;
  user: { rola?: string } | null | undefined;
  activeCourses: readonly string[];
  dismissed: boolean;
}): boolean {
  if (params.loading || params.dismissed) return false;
  if (hasAnyProAccess(params.user, params.activeCourses)) return false;
  return true;
}

export function resolveSupportBarMode(
  variant: SupportBarVariant,
  adSenseConfig: AdSenseConfig | null = getAdSenseConfig(),
): SupportBarVariant | null {
  if (variant === "adsense") {
    return adSenseConfig ? "adsense" : null;
  }
  return variant;
}

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

function AdSenseInlineSlot({
  placement,
  config,
  onDismiss,
}: {
  placement: SupportBarPlacement;
  config: AdSenseConfig;
  onDismiss: () => void;
}) {
  const pushedRef = useRef(false);

  useEffect(() => {
    if (typeof document === "undefined") return;
    const scriptSrc = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(config.clientId)}`;
    if (!document.querySelector(`script[src="${scriptSrc}"]`)) {
      const script = document.createElement("script");
      script.async = true;
      script.src = scriptSrc;
      script.crossOrigin = "anonymous";
      document.head.appendChild(script);
    }

    if (!pushedRef.current) {
      pushedRef.current = true;
      try {
        window.adsbygoogle = window.adsbygoogle || [];
        window.adsbygoogle.push({});
      } catch {
        // Ad blockers or duplicate pushes should never break page rendering
      }
    }
  }, [config.clientId]);

  return (
    <aside
      aria-label="Reklama"
      data-testid={`inline-support-bar-${placement}`}
      data-variant="adsense"
      onClick={() => trackSupportBarClick(placement, "adsense")}
      className="relative my-4 min-h-[60px] max-h-[90px] w-full max-w-full overflow-hidden rounded-xl border border-slate-200/80 bg-slate-50/70 px-3 py-1.5 backdrop-blur-sm dark:border-zinc-800/80 dark:bg-[#111114]/90"
    >
      <div className="pr-7">
        <ins
          className="adsbygoogle"
          style={{ display: "block", maxHeight: "90px" }}
          data-ad-client={config.clientId}
          data-ad-slot={config.slotId}
          data-ad-format="horizontal"
          data-full-width-responsive="true"
        />
      </div>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onDismiss();
        }}
        aria-label="Ukryj pasek"
        title="Ukryj na czas sesji"
        className="focus-ring absolute right-2 top-2 inline-flex size-6 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-200/70 hover:text-slate-700 dark:text-zinc-500 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
      >
        <X className="size-3.5" aria-hidden="true" />
      </button>
    </aside>
  );
}

export function InlineSupportBar({
  placement,
  variant = "coffee",
  href,
}: {
  placement: SupportBarPlacement;
  variant?: SupportBarVariant;
  href?: string;
}) {
  const { user, activeCourses, loading } = useAuth();
  const [mounted, setMounted] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    setDismissed(isInlineSupportDismissed(placement));
    setMounted(true);
  }, [placement]);

  if (
    !mounted ||
    !shouldShowInlineSupportBar({
      loading,
      user,
      activeCourses,
      dismissed,
    })
  ) {
    return null;
  }

  const adSenseConfig = getAdSenseConfig();
  const resolvedMode = resolveSupportBarMode(variant, adSenseConfig);
  if (!resolvedMode) {
    return null;
  }

  function handleDismiss() {
    dismissInlineSupport(placement);
    setDismissed(true);
  }

  if (resolvedMode === "adsense" && adSenseConfig) {
    return (
      <AdSenseInlineSlot
        placement={placement}
        config={adSenseConfig}
        onDismiss={handleDismiss}
      />
    );
  }

  const activeVariant: Exclude<SupportBarVariant, "adsense"> =
    resolvedMode === "pro" ? "pro" : "coffee";
  const copy = INLINE_SUPPORT_COPY[activeVariant];
  const resolvedHref =
    href ?? (activeVariant === "coffee" ? getBuyCoffeeUrl() : "/platnosc");
  const isExternal = activeVariant === "coffee" && /^https?:\/\//i.test(resolvedHref);

  const ctaClassName =
    "focus-ring inline-flex min-h-[34px] shrink-0 items-center justify-center self-start whitespace-nowrap rounded-full border border-slate-300 bg-white px-3.5 py-1 text-xs font-semibold text-slate-900 transition-colors hover:border-slate-400 hover:bg-slate-100 dark:border-zinc-700 dark:bg-[#1a1a1f] dark:text-zinc-100 dark:hover:border-zinc-500 dark:hover:bg-zinc-800 sm:self-center";

  return (
    <aside
      aria-label={copy.badge}
      data-testid={`inline-support-bar-${placement}`}
      data-variant={activeVariant}
      className="relative my-4 min-h-[48px] w-full max-w-full rounded-xl border border-slate-200/85 bg-slate-50/80 px-3.5 py-2.5 text-slate-900 backdrop-blur-sm transition-colors dark:border-zinc-800/85 dark:bg-[#111114]/90 dark:text-zinc-100 sm:px-4 sm:py-2"
    >
      <div className="flex flex-col gap-2 pr-7 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
        <div className="flex min-w-0 flex-wrap items-center gap-2 sm:flex-nowrap">
          <span className="inline-flex shrink-0 items-center rounded-full border border-slate-300/80 bg-white/90 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-600 dark:border-zinc-700/90 dark:bg-zinc-900 dark:text-zinc-300">
            {copy.badge}
          </span>
          <p className="min-w-0 text-xs leading-snug text-slate-700 dark:text-zinc-300">
            {copy.text}
          </p>
        </div>

        {isExternal ? (
          <a
            href={resolvedHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackSupportBarClick(placement, activeVariant)}
            className={ctaClassName}
          >
            <span>{copy.ctaLabel}</span>
          </a>
        ) : (
          <Link
            href={resolvedHref}
            onClick={() => trackSupportBarClick(placement, activeVariant)}
            className={ctaClassName}
          >
            <span>{copy.ctaLabel}</span>
          </Link>
        )}
      </div>

      <button
        type="button"
        onClick={handleDismiss}
        aria-label="Ukryj pasek"
        title="Ukryj na czas sesji"
        className="focus-ring absolute right-2 top-1/2 inline-flex size-6 -translate-y-1/2 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-200/70 hover:text-slate-700 dark:text-zinc-500 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
      >
        <X className="size-3.5" aria-hidden="true" />
      </button>
    </aside>
  );
}
