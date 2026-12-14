import { formatPlnFromGrosze, getProductBySlug } from "./pricing";
import { getPromoCode, type RawPromoCodeRecord } from "./sheets-crm";

export { formatPlnFromGrosze };

export type PromoValidationSuccess = {
  valid: true;
  code: string;
  discountPercent: number;
  originalAmountGrosze: number;
  finalAmountGrosze: number;
};

export type PromoValidationFailure = {
  valid: false;
  reason: "INVALID" | "EXHAUSTED";
  message: string;
};

export type PromoValidationResult =
  | PromoValidationSuccess
  | PromoValidationFailure;

export const PROMO_INVALID_MESSAGE = "Nieprawidłowy lub nieaktywny kod rabatowy";
export const PROMO_EXHAUSTED_MESSAGE = "Ten kod osiągnął już limit użyć";

/** Normalizes a promo code for case-insensitive matching against Sheets. */
export function normalizePromoCode(code: string): string {
  return code.trim().toUpperCase();
}

/**
 * Parses `znizka_procent` defensively across Polish Sheets representations
 * (`20`, `"30%"`, `"30,5%"`, `0.3` fraction -> 30). Enforces `1..95` range.
 */
export function parseDiscountPercent(raw: unknown): number | null {
  if (raw === null || raw === undefined) return null;
  if (typeof raw === "boolean") return null;

  let normalizedStr = String(raw).trim();
  if (!normalizedStr) return null;

  normalizedStr = normalizedStr.replace(/%/g, "").replace(/\s+/g, "").replace(",", ".");
  const parsed = Number(normalizedStr);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    return null;
  }

  const scaled = parsed > 0 && parsed < 1 ? parsed * 100 : parsed;
  const rounded = Math.round(scaled * 100) / 100;
  if (rounded < 1 || rounded > 95) {
    return null;
  }
  return rounded;
}

/** Checks whether the `aktywny` column is explicitly `"TAK"` (case-insensitive). */
export function isPromoActive(raw: unknown): boolean {
  return String(raw ?? "").trim().toUpperCase() === "TAK";
}

/**
 * Checks whether a promo code reached its usage cap:
 * - blank/null/undefined `max_uzyc` -> unlimited (`false`)
 * - numeric `max_uzyc` -> requires `Number(uzyto || 0) < Number(max_uzyc)`,
 *   so `max_uzyc = 0` is treated as exhausted, NOT unlimited.
 */
export function isPromoExhausted(maxUzycRaw: unknown, uzytoRaw: unknown): boolean {
  if (maxUzycRaw === null || maxUzycRaw === undefined) {
    return false;
  }
  const maxStr = String(maxUzycRaw).trim();
  if (!maxStr) {
    return false;
  }

  const maxUzyc = Number(maxStr.replace(",", "."));
  if (!Number.isFinite(maxUzyc)) {
    return true;
  }

  const uzytoNum = Number(String(uzytoRaw ?? 0).trim().replace(",", "."));
  const uzyto = Number.isFinite(uzytoNum) ? uzytoNum : 0;
  return !(uzyto < maxUzyc);
}

/**
 * Computes discounted amount in grosze with Stripe's minimum floor of 200 grosze (2 PLN).
 */
export function calculateDiscountedAmountGrosze(
  baseAmountGrosze: number,
  discountPercent: number,
): number {
  return Math.max(
    200,
    Math.round((baseAmountGrosze * (100 - discountPercent)) / 100),
  );
}

/** Evaluates an existing promo record against a base PLN grosze amount. */
export function evaluatePromoCodeRecord(
  record: RawPromoCodeRecord | null | undefined,
  baseAmountGrosze: number,
): PromoValidationResult {
  if (!record || !Number.isFinite(baseAmountGrosze) || baseAmountGrosze <= 0) {
    return {
      valid: false,
      reason: "INVALID",
      message: PROMO_INVALID_MESSAGE,
    };
  }

  const code = normalizePromoCode(String(record.kod ?? ""));
  const discountPercent = parseDiscountPercent(record.znizka_procent);
  if (!code || discountPercent === null || !isPromoActive(record.aktywny)) {
    return {
      valid: false,
      reason: "INVALID",
      message: PROMO_INVALID_MESSAGE,
    };
  }

  if (isPromoExhausted(record.max_uzyc, record.uzyto)) {
    return {
      valid: false,
      reason: "EXHAUSTED",
      message: PROMO_EXHAUSTED_MESSAGE,
    };
  }

  const finalAmountGrosze = calculateDiscountedAmountGrosze(
    baseAmountGrosze,
    discountPercent,
  );

  return {
    valid: true,
    code,
    discountPercent,
    originalAmountGrosze: baseAmountGrosze,
    finalAmountGrosze,
  };
}

/** Validates a promo code from `KodyRabatowe` for a given `planId` (product slug). */
export async function validatePromoCodeForProduct(
  codeInput: string,
  planId: string,
): Promise<PromoValidationResult> {
  const product = getProductBySlug(planId);
  const code = normalizePromoCode(codeInput);
  if (!product || !code) {
    return {
      valid: false,
      reason: "INVALID",
      message: PROMO_INVALID_MESSAGE,
    };
  }

  const res = await getPromoCode(code);
  if (!res.found) {
    return {
      valid: false,
      reason: "INVALID",
      message: PROMO_INVALID_MESSAGE,
    };
  }

  return evaluatePromoCodeRecord(res.promo, product.unitAmountGrosze);
}
