import { describe, expect, it } from "vitest";
import { getTimeBasedTheme, resolveInitialTheme } from "./theme";

function dateAtHour(hour: number, minute = 0): Date {
  const d = new Date(2026, 3, 15, hour, minute, 0, 0);
  return d;
}

describe("getTimeBasedTheme", () => {
  it("returns light mode between 07:00 and 18:59", () => {
    expect(getTimeBasedTheme(dateAtHour(7, 0))).toBe("light");
    expect(getTimeBasedTheme(dateAtHour(12, 30))).toBe("light");
    expect(getTimeBasedTheme(dateAtHour(18, 59))).toBe("light");
  });

  it("returns dark mode between 19:00 and 06:59", () => {
    expect(getTimeBasedTheme(dateAtHour(19, 0))).toBe("dark");
    expect(getTimeBasedTheme(dateAtHour(23, 45))).toBe("dark");
    expect(getTimeBasedTheme(dateAtHour(0, 0))).toBe("dark");
    expect(getTimeBasedTheme(dateAtHour(6, 59))).toBe("dark");
  });
});

describe("resolveInitialTheme", () => {
  it("respects explicit manual localStorage override regardless of hour", () => {
    expect(resolveInitialTheme("dark", dateAtHour(12, 0))).toBe("dark");
    expect(resolveInitialTheme("light", dateAtHour(23, 0))).toBe("light");
  });

  it("falls back to time-based theme when override is absent or invalid", () => {
    expect(resolveInitialTheme(null, dateAtHour(10, 0))).toBe("light");
    expect(resolveInitialTheme(undefined, dateAtHour(21, 0))).toBe("dark");
    expect(resolveInitialTheme("system", dateAtHour(15, 0))).toBe("light");
    expect(resolveInitialTheme("", dateAtHour(4, 0))).toBe("dark");
  });
});
