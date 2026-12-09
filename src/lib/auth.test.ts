import { describe, expect, it } from "vitest";
import {
  createSessionToken,
  hashPassword,
  verifyPassword,
  verifySessionToken,
} from "./auth";
import { formatInterestedPeopleCount } from "@/components/courses/CourseInterestButton";

describe("auth security helpers", () => {
  it("hashes passwords with unique salts and verifies matching vs wrong/malformed inputs", () => {
    const hash1 = hashPassword("BezpieczneHaslo123!");
    const hash2 = hashPassword("BezpieczneHaslo123!");

    expect(hash1).not.toBe(hash2);
    expect(hash1.split(":")).toHaveLength(2);
    expect(verifyPassword("BezpieczneHaslo123!", hash1)).toBe(true);
    expect(verifyPassword("BezpieczneHaslo123!", hash2)).toBe(true);

    expect(verifyPassword("ZleHaslo123!", hash1)).toBe(false);
    expect(verifyPassword("", hash1)).toBe(false);
    expect(verifyPassword("BezpieczneHaslo123!", "invalid")).toBe(false);
    expect(verifyPassword("BezpieczneHaslo123!", "abc:def")).toBe(false);
    expect(verifyPassword("BezpieczneHaslo123!", "")).toBe(false);
  });

  it("creates and verifies HMAC-SHA256 session tokens and rejects tampered or expired tokens", () => {
    const testSecret = "unit-test-secret-32-chars-minimum-0123456789";
    const now = 1_750_000_000;
    const token = createSessionToken(
      {
        user_id: "usr_123",
        email: "anna@example.com",
        imie: "Anna",
        rola: "student",
      },
      { nowSeconds: now, ttlSeconds: 3600, secret: testSecret },
    );

    const verified = verifySessionToken(token, {
      nowSeconds: now + 60,
      secret: testSecret,
    });
    expect(verified).toEqual({
      user_id: "usr_123",
      email: "anna@example.com",
      imie: "Anna",
      rola: "student",
      iat: now,
      exp: now + 3600,
    });

    // Wrong secret rejected
    expect(
      verifySessionToken(token, {
        nowSeconds: now + 60,
        secret: "wrong-secret",
      }),
    ).toBeNull();

    // Expired token rejected
    expect(
      verifySessionToken(token, {
        nowSeconds: now + 3601,
        secret: testSecret,
      }),
    ).toBeNull();

    // Tampered payload rejected
    const [payloadPart, sigPart] = token.split(".");
    const tamperedPayload =
      payloadPart.slice(0, -1) + (payloadPart.endsWith("a") ? "b" : "a");
    expect(
      verifySessionToken(`${tamperedPayload}.${sigPart}`, {
        nowSeconds: now + 60,
        secret: testSecret,
      }),
    ).toBeNull();

    // Tampered signature rejected
    const tamperedSig =
      sigPart.slice(0, -1) + (sigPart.endsWith("a") ? "b" : "a");
    expect(
      verifySessionToken(`${payloadPart}.${tamperedSig}`, {
        nowSeconds: now + 60,
        secret: testSecret,
      }),
    ).toBeNull();

    // Malformed strings rejected
    expect(verifySessionToken(null, { secret: testSecret })).toBeNull();
    expect(verifySessionToken("onlyonepart", { secret: testSecret })).toBeNull();
  });

  it("formats Polish interest counts with accurate grammar", () => {
    expect(formatInterestedPeopleCount(1)).toBe("1 osoba zainteresowana");
    expect(formatInterestedPeopleCount(2)).toBe("2 osoby zainteresowane");
    expect(formatInterestedPeopleCount(4)).toBe("4 osoby zainteresowane");
    expect(formatInterestedPeopleCount(5)).toBe("5 osób zainteresowanych");
    expect(formatInterestedPeopleCount(12)).toBe("12 osób zainteresowanych");
    expect(formatInterestedPeopleCount(14)).toBe("14 osób zainteresowanych");
    expect(formatInterestedPeopleCount(22)).toBe("22 osoby zainteresowane");
  });
});
