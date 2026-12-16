import { describe, expect, it } from "vitest";
import {
  FULL_PRO_COURSE_SLUGS,
  isProWhitelistedEmail,
  parseProWhitelistEmails,
  resolveActiveCoursesForUser,
} from "./entitlements";

describe("PRO_WHITELIST_EMAILS entitlement helpers", () => {
  it("parses comma-separated emails case-insensitively and ignores whitespace", () => {
    const set = parseProWhitelistEmails(
      "  Alice@Example.com , bob@example.com,  ,CAROL@EXAMPLE.COM  ",
    );
    expect(Array.from(set)).toEqual([
      "alice@example.com",
      "bob@example.com",
      "carol@example.com",
    ]);
  });

  it("matches whitelisted emails regardless of casing or padding", () => {
    const raw = "Alice@Example.com,bob@example.com";
    expect(isProWhitelistedEmail("alice@example.com", raw)).toBe(true);
    expect(isProWhitelistedEmail("  BOB@EXAMPLE.COM ", raw)).toBe(true);
    expect(isProWhitelistedEmail("charlie@example.com", raw)).toBe(false);
    expect(isProWhitelistedEmail("", raw)).toBe(false);
    expect(isProWhitelistedEmail("alice@example.com", "")).toBe(false);
  });

  it("grants full Pro course slugs without duplicating existing courses", () => {
    const raw = "vip@example.com";
    expect(
      resolveActiveCoursesForUser("VIP@example.com", [], raw),
    ).toEqual([...FULL_PRO_COURSE_SLUGS]);

    expect(
      resolveActiveCoursesForUser(
        "vip@example.com",
        ["matura-biologia-rozszerzona"],
        raw,
      ),
    ).toEqual([...FULL_PRO_COURSE_SLUGS]);

    expect(
      resolveActiveCoursesForUser(
        "student@example.com",
        ["matura-biologia-rozszerzona"],
        raw,
      ),
    ).toEqual(["matura-biologia-rozszerzona"]);
  });
});
