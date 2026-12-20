export type FbqFunction = (
  command: "init" | "track" | "trackCustom",
  eventOrId: string,
  params?: Record<string, unknown>,
  options?: Record<string, unknown>,
) => void;

declare global {
  interface Window {
    fbq?: FbqFunction;
    _fbq?: FbqFunction;
  }
}

export const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
] as const;

export type UtmKey = (typeof UTM_KEYS)[number];
export type UtmParams = Partial<Record<UtmKey, string>>;

export const UTM_STORAGE_KEY = "sportnotes_utm_params";
export const PURCHASE_TRACKED_PREFIX = "sportnotes_meta_purchase_tracked:";

export type NativeCardPlacement = "arkusz" | "lekcja";
export type SupportBarPlacement = "matura" | "theory" | "atlas";
export type SupportBarVariant = "coffee" | "pro" | "adsense";

export function getMetaPixelId(): string {
  const raw = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() ?? "";
  return /^[0-9]+$/.test(raw) ? raw : "";
}

export function isMetaPixelEnabled(): boolean {
  return getMetaPixelId().length > 0;
}

function getFbq(): FbqFunction | null {
  if (typeof window === "undefined") return null;
  return typeof window.fbq === "function" ? window.fbq : null;
}

export function trackPageView(): boolean {
  const fbq = getFbq();
  if (!fbq) return false;
  fbq("track", "PageView");
  return true;
}

export function trackCompleteRegistration(): boolean {
  const fbq = getFbq();
  if (!fbq) return false;
  fbq("track", "CompleteRegistration", {
    content_name: "SportNotes Free Module 1",
  });
  return true;
}

export function trackInitiateCheckout(
  planName: string,
  valuePln: number,
): boolean {
  const fbq = getFbq();
  if (!fbq) return false;
  const safeValue = Number.isFinite(valuePln) ? Number(valuePln.toFixed(2)) : 0;
  fbq("track", "InitiateCheckout", {
    content_name: planName,
    value: safeValue,
    currency: "PLN",
  });
  return true;
}

export function trackPurchase(
  planName: string,
  valuePln: number,
  txId?: string,
): boolean {
  const fbq = getFbq();
  if (!fbq) return false;

  const cleanTxId = (txId ?? "").trim();
  const safeValue = Number.isFinite(valuePln) ? Number(valuePln.toFixed(2)) : 0;
  const dedupKey = `${PURCHASE_TRACKED_PREFIX}${cleanTxId || `${planName}:${safeValue}`}`;

  try {
    if (window.sessionStorage.getItem(dedupKey) === "1") {
      return false;
    }
  } catch {
    // sessionStorage may be blocked in strict privacy modes; continue firing once
  }

  const payload = {
    content_name: planName,
    value: safeValue,
    currency: "PLN",
  };

  if (cleanTxId) {
    fbq("track", "Purchase", payload, { eventID: cleanTxId });
  } else {
    fbq("track", "Purchase", payload);
  }

  try {
    window.sessionStorage.setItem(dedupKey, "1");
  } catch {
    // Ignore storage write errors
  }

  return true;
}

export function trackNativeCardClick(placement: NativeCardPlacement): boolean {
  const fbq = getFbq();
  if (!fbq) return false;
  fbq("trackCustom", "NativeCardClick", { placement });
  return true;
}

export function trackSupportBarClick(
  placement: SupportBarPlacement,
  variant: SupportBarVariant,
): boolean {
  const fbq = getFbq();
  if (!fbq) return false;
  fbq("trackCustom", "SupportBarClick", { placement, variant });
  return true;
}

export function getStoredUtmParams(): UtmParams | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(UTM_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return null;
    }
    const clean: UtmParams = {};
    for (const key of UTM_KEYS) {
      const val = parsed[key];
      if (typeof val === "string" && val.trim().length > 0) {
        clean[key] = val.trim().slice(0, 120);
      }
    }
    return Object.keys(clean).length > 0 ? clean : null;
  } catch {
    return null;
  }
}

export function captureUtmParams(search?: string): UtmParams | null {
  if (typeof window === "undefined") return null;
  const queryString =
    typeof search === "string" ? search : window.location.search;
  const params = new URLSearchParams(queryString);

  const captured: UtmParams = {};
  for (const key of UTM_KEYS) {
    const val = params.get(key)?.trim();
    if (val) {
      captured[key] = val.slice(0, 120);
    }
  }

  if (Object.keys(captured).length > 0) {
    try {
      window.sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(captured));
    } catch {
      // Ignore storage write errors
    }
    return captured;
  }

  return getStoredUtmParams();
}
