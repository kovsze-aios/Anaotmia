import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  dismissNativeUpgrade,
  getNativeUpgradeDismissKey,
  isNativeUpgradeDismissed,
  NATIVE_UPGRADE_COPY,
  shouldShowNativeUpgradeCard,
} from "./NativeUpgradeCard";

function createMemoryStorage(): Storage {
  const map = new Map<string, string>();
  return {
    get length() {
      return map.size;
    },
    clear() {
      map.clear();
    },
    getItem(key: string) {
      return map.has(key) ? (map.get(key) ?? null) : null;
    },
    key(index: number) {
      return Array.from(map.keys())[index] ?? null;
    },
    removeItem(key: string) {
      map.delete(key);
    },
    setItem(key: string, value: string) {
      map.set(key, String(value));
    },
  };
}

describe("NativeUpgradeCard visibility and dismiss persistence", () => {
  const originalWindow = globalThis.window;

  beforeEach(() => {
    const storage = createMemoryStorage();
    Object.defineProperty(globalThis, "window", {
      value: { sessionStorage: storage },
      configurable: true,
      writable: true,
    });
  });

  afterEach(() => {
    if (originalWindow === undefined) {
      // @ts-expect-error test cleanup
      delete globalThis.window;
    } else {
      Object.defineProperty(globalThis, "window", {
        value: originalWindow,
        configurable: true,
        writable: true,
      });
    }
  });

  it("shows the card ONLY to non-dismissed guest or free users", () => {
    // Guest user
    expect(
      shouldShowNativeUpgradeCard({
        loading: false,
        user: null,
        activeCourses: [],
        dismissed: false,
      }),
    ).toBe(true);

    // Logged-in free user (no active courses, standard role)
    expect(
      shouldShowNativeUpgradeCard({
        loading: false,
        user: { rola: "uczen" },
        activeCourses: [],
        dismissed: false,
      }),
    ).toBe(true);
  });

  it("never shows the card to PRO users, whitelisted bundle users, admins, loading, or dismissed state", () => {
    expect(
      shouldShowNativeUpgradeCard({
        loading: false,
        user: { rola: "uczen" },
        activeCourses: ["matura-biologia-rozszerzona"],
        dismissed: false,
      }),
    ).toBe(false);

    expect(
      shouldShowNativeUpgradeCard({
        loading: false,
        user: { rola: "uczen" },
        activeCourses: [
          "matura-biologia-rozszerzona",
          "matura-chemia-rozszerzona",
        ],
        dismissed: false,
      }),
    ).toBe(false);

    expect(
      shouldShowNativeUpgradeCard({
        loading: false,
        user: { rola: "admin" },
        activeCourses: [],
        dismissed: false,
      }),
    ).toBe(false);

    expect(
      shouldShowNativeUpgradeCard({
        loading: true,
        user: null,
        activeCourses: [],
        dismissed: false,
      }),
    ).toBe(false);

    expect(
      shouldShowNativeUpgradeCard({
        loading: false,
        user: null,
        activeCourses: [],
        dismissed: true,
      }),
    ).toBe(false);
  });

  it("persists per-placement dismissal in sessionStorage", () => {
    expect(isNativeUpgradeDismissed("arkusz")).toBe(false);
    expect(isNativeUpgradeDismissed("lekcja")).toBe(false);

    dismissNativeUpgrade("arkusz");

    expect(isNativeUpgradeDismissed("arkusz")).toBe(true);
    expect(isNativeUpgradeDismissed("lekcja")).toBe(false);
    expect(
      window.sessionStorage.getItem(getNativeUpgradeDismissKey("arkusz")),
    ).toBe("1");
  });

  it("exposes exact Polish copy for both placements", () => {
    expect(NATIVE_UPGRADE_COPY.arkusz).toContain("szybki klucz CKE");
    expect(NATIVE_UPGRADE_COPY.lekcja).toContain("darmowy Moduł 1");
  });
});
