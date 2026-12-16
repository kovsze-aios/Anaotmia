import { SPORTNOTES_PRODUCTS } from "./pricing";

export const FULL_PRO_COURSE_SLUGS: readonly string[] = [
  ...SPORTNOTES_PRODUCTS["pakiet-biologia-chemia"].unlocksCourseSlugs,
];

/**
 * Parses a comma-separated list of whitelisted emails (case-insensitive)
 * from `PRO_WHITELIST_EMAILS`.
 */
export function parseProWhitelistEmails(
  raw: string | undefined = process.env.PRO_WHITELIST_EMAILS,
): Set<string> {
  const result = new Set<string>();
  if (!raw) return result;

  for (const entry of raw.split(/[,;\n]+/)) {
    const normalized = entry.trim().toLowerCase();
    if (normalized) {
      result.add(normalized);
    }
  }
  return result;
}

/** Returns true when the given email is listed in `PRO_WHITELIST_EMAILS`. */
export function isProWhitelistedEmail(
  email: string | null | undefined,
  rawEnv: string | undefined = process.env.PRO_WHITELIST_EMAILS,
): boolean {
  const normalized = email?.trim().toLowerCase();
  if (!normalized) return false;
  return parseProWhitelistEmails(rawEnv).has(normalized);
}

/**
 * Merges CRM-stored `activeCourses` with full Pro bundle entitlements for
 * any email listed in `PRO_WHITELIST_EMAILS`.
 */
export function resolveActiveCoursesForUser(
  email: string | null | undefined,
  storedActiveCourses: readonly string[] = [],
  rawEnv: string | undefined = process.env.PRO_WHITELIST_EMAILS,
): string[] {
  const merged = new Set<string>();
  for (const slug of storedActiveCourses) {
    const trimmed = slug.trim();
    if (trimmed) merged.add(trimmed);
  }

  if (isProWhitelistedEmail(email, rawEnv)) {
    for (const slug of FULL_PRO_COURSE_SLUGS) {
      merged.add(slug);
    }
  }

  return Array.from(merged);
}
