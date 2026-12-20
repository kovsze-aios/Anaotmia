import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  dismissInlineSupport,
  getAdSenseConfig,
  getInlineSupportDismissKey,
  INLINE_SUPPORT_COPY,
  isAdSenseEnabled,
  isInlineSupportDismissed,
  resolveSupportBarMode,
  shouldShowInlineSupportBar,
} from "./InlineSupportBar";
import { trackSupportBarClick } from "@/lib/metaPixel";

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

describe("InlineSupportBar visibility, AdSense guard, dismiss persistence, and tracking", () => {
  const originalWindow = globalThis.window;
  const prevClientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;
  const prevSlotId = process.env.NEXT_PUBLIC_ADSENSE_SLOT_ID;

  beforeEach(() => {
    const storage = createMemoryStorage();
    Object.defineProperty(globalThis, "window", {
      value: { sessionStorage: storage },
      configurable: true,
      writable: true,
    });
    delete process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;
    delete process.env.NEXT_PUBLIC_ADSENSE_SLOT_ID;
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

    if (prevClientId === undefined) {
      delete process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;
    } else {
      process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID = prevClientId;
    }

    if (prevSlotId === undefined) {
      delete process.env.NEXT_PUBLIC_ADSENSE_SLOT_ID;
    } else {
      process.env.NEXT_PUBLIC_ADSENSE_SLOT_ID = prevSlotId;
    }
  });

  it("shows ONLY to non-dismissed guest or free users", () => {
    expect(
      shouldShowInlineSupportBar({
        loading: false,
        user: null,
        activeCourses: [],
        dismissed: false,
      }),
    ).toBe(true);

    expect(
      shouldShowInlineSupportBar({
        loading: false,
        user: { rola: "uczen" },
        activeCourses: [],
        dismissed: false,
      }),
    ).toBe(true);
  });

  it("never shows to PRO, whitelisted/bundle, admin, loading, or dismissed users", () => {
    expect(
      shouldShowInlineSupportBar({
        loading: false,
        user: { rola: "uczen" },
        activeCourses: ["matura-biologia-rozszerzona"],
        dismissed: false,
      }),
    ).toBe(false);

    expect(
      shouldShowInlineSupportBar({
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
      shouldShowInlineSupportBar({
        loading: false,
        user: { rola: "admin" },
        activeCourses: [],
        dismissed: false,
      }),
    ).toBe(false);

    expect(
      shouldShowInlineSupportBar({
        loading: true,
        user: null,
        activeCourses: [],
        dismissed: false,
      }),
    ).toBe(false);

    expect(
      shouldShowInlineSupportBar({
        loading: false,
        user: null,
        activeCourses: [],
        dismissed: true,
      }),
    ).toBe(false);
  });

  it("keeps AdSense strictly disabled unless BOTH env vars are explicitly set", () => {
    expect(getAdSenseConfig()).toBeNull();
    expect(isAdSenseEnabled()).toBe(false);
    expect(resolveSupportBarMode("adsense")).toBeNull();
    expect(resolveSupportBarMode("coffee")).toBe("coffee");
    expect(resolveSupportBarMode("pro")).toBe("pro");

    // Partial configuration must still stay disabled
    process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID = "ca-pub-1234567890";
    expect(getAdSenseConfig()).toBeNull();
    expect(isAdSenseEnabled()).toBe(false);
    expect(resolveSupportBarMode("adsense")).toBeNull();

    // Only both non-empty values enable AdSense mode
    process.env.NEXT_PUBLIC_ADSENSE_SLOT_ID = " 9876543210 ";
    expect(getAdSenseConfig()).toEqual({
      clientId: "ca-pub-1234567890",
      slotId: "9876543210",
    });
    expect(isAdSenseEnabled()).toBe(true);
    expect(resolveSupportBarMode("adsense")).toBe("adsense");
  });

  it("persists per-placement dismissal in sessionStorage", () => {
    expect(isInlineSupportDismissed("matura")).toBe(false);
    expect(isInlineSupportDismissed("theory")).toBe(false);

    dismissInlineSupport("matura");

    expect(isInlineSupportDismissed("matura")).toBe(true);
    expect(isInlineSupportDismissed("theory")).toBe(false);
    expect(
      window.sessionStorage.getItem(getInlineSupportDismissKey("matura")),
    ).toBe("1");
  });

  it("exposes expected Polish default copy for coffee and pro variants", () => {
    expect(INLINE_SUPPORT_COPY.coffee.badge).toBe("Wsparcie");
    expect(INLINE_SUPPORT_COPY.coffee.text).toContain("Postaw kawę");
    expect(INLINE_SUPPORT_COPY.pro.badge).toBe("Polecane");
  });

  it("fires SupportBarClick custom event when fbq exists and no-ops safely otherwise", () => {
    expect(trackSupportBarClick("matura", "coffee")).toBe(false);

    const fbq = vi.fn();
    Object.defineProperty(globalThis, "window", {
      value: { sessionStorage: createMemoryStorage(), fbq },
      configurable: true,
      writable: true,
    });

    expect(trackSupportBarClick("matura", "coffee")).toBe(true);
    expect(fbq).toHaveBeenCalledWith("trackCustom", "SupportBarClick", {
      placement: "matura",
      variant: "coffee",
    });

    expect(trackSupportBarClick("theory", "pro")).toBe(true);
    expect(fbq).toHaveBeenCalledWith("trackCustom", "SupportBarClick", {
      placement: "theory",
      variant: "pro",
    });
  });
});
