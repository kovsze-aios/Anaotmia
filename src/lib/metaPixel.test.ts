import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  captureUtmParams,
  getMetaPixelId,
  getStoredUtmParams,
  isMetaPixelEnabled,
  PURCHASE_TRACKED_PREFIX,
  trackCompleteRegistration,
  trackInitiateCheckout,
  trackNativeCardClick,
  trackPageView,
  trackPurchase,
  UTM_STORAGE_KEY,
} from "./metaPixel";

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

describe("metaPixel helper", () => {
  const originalWindow = globalThis.window;
  const originalPixelEnv = process.env.NEXT_PUBLIC_META_PIXEL_ID;

  beforeEach(() => {
    delete process.env.NEXT_PUBLIC_META_PIXEL_ID;
    const storage = createMemoryStorage();
    Object.defineProperty(globalThis, "window", {
      value: {
        sessionStorage: storage,
        location: { search: "" },
      },
      configurable: true,
      writable: true,
    });
  });

  afterEach(() => {
    if (originalPixelEnv === undefined) {
      delete process.env.NEXT_PUBLIC_META_PIXEL_ID;
    } else {
      process.env.NEXT_PUBLIC_META_PIXEL_ID = originalPixelEnv;
    }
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
    vi.restoreAllMocks();
  });

  it("disables pixel cleanly when NEXT_PUBLIC_META_PIXEL_ID is unset or non-numeric", () => {
    expect(getMetaPixelId()).toBe("");
    expect(isMetaPixelEnabled()).toBe(false);

    process.env.NEXT_PUBLIC_META_PIXEL_ID = "abc-not-numeric";
    expect(getMetaPixelId()).toBe("");
    expect(isMetaPixelEnabled()).toBe(false);

    process.env.NEXT_PUBLIC_META_PIXEL_ID = " 123456789012345 ";
    expect(getMetaPixelId()).toBe("123456789012345");
    expect(isMetaPixelEnabled()).toBe(true);
  });

  it("acts as safe no-op when window.fbq is absent", () => {
    expect(trackPageView()).toBe(false);
    expect(trackCompleteRegistration()).toBe(false);
    expect(trackInitiateCheckout("Pakiet Biologia + Chemia PR", 249)).toBe(
      false,
    );
    expect(trackPurchase("Pakiet Biologia + Chemia PR", 249, "cs_live_1")).toBe(
      false,
    );
    expect(trackNativeCardClick("arkusz")).toBe(false);
    expect(trackNativeCardClick("lekcja")).toBe(false);
  });

  it("fires standard Meta conversion events with expected PLN payloads", () => {
    const fbq = vi.fn();
    window.fbq = fbq;

    expect(trackPageView()).toBe(true);
    expect(fbq).toHaveBeenLastCalledWith("track", "PageView");

    expect(trackCompleteRegistration()).toBe(true);
    expect(fbq).toHaveBeenLastCalledWith("track", "CompleteRegistration", {
      content_name: "SportNotes Free Module 1",
    });

    expect(trackInitiateCheckout("Pakiet Biologia + Chemia PR", 199.2)).toBe(
      true,
    );
    expect(fbq).toHaveBeenLastCalledWith("track", "InitiateCheckout", {
      content_name: "Pakiet Biologia + Chemia PR",
      value: 199.2,
      currency: "PLN",
    });

    expect(trackNativeCardClick("arkusz")).toBe(true);
    expect(fbq).toHaveBeenLastCalledWith("trackCustom", "NativeCardClick", {
      placement: "arkusz",
    });

    expect(trackNativeCardClick("lekcja")).toBe(true);
    expect(fbq).toHaveBeenLastCalledWith("trackCustom", "NativeCardClick", {
      placement: "lekcja",
    });
  });

  it("deduplicates Purchase events by txId in sessionStorage", () => {
    const fbq = vi.fn();
    window.fbq = fbq;

    const first = trackPurchase(
      "Pakiet Biologia + Chemia PR",
      249,
      "cs_test_abc123",
    );
    const second = trackPurchase(
      "Pakiet Biologia + Chemia PR",
      249,
      "cs_test_abc123",
    );

    expect(first).toBe(true);
    expect(second).toBe(false);
    expect(fbq).toHaveBeenCalledTimes(1);
    expect(fbq).toHaveBeenCalledWith(
      "track",
      "Purchase",
      {
        content_name: "Pakiet Biologia + Chemia PR",
        value: 249,
        currency: "PLN",
      },
      { eventID: "cs_test_abc123" },
    );
    expect(
      window.sessionStorage.getItem(
        `${PURCHASE_TRACKED_PREFIX}cs_test_abc123`,
      ),
    ).toBe("1");

    // Different transaction ID should fire cleanly
    const other = trackPurchase("Matura Biologia PR", 149, "cs_test_xyz999");
    expect(other).toBe(true);
    expect(fbq).toHaveBeenCalledTimes(2);
  });

  it("captures UTM params into sessionStorage and preserves them across navigations without query params", () => {
    const saved = captureUtmParams(
      "?utm_source=facebook&utm_medium=paid_social&utm_campaign=matura_bio&utm_content=meta_short_v1&ignored=foo",
    );

    expect(saved).toEqual({
      utm_source: "facebook",
      utm_medium: "paid_social",
      utm_campaign: "matura_bio",
      utm_content: "meta_short_v1",
    });
    expect(window.sessionStorage.getItem(UTM_STORAGE_KEY)).toBeTruthy();

    // Subsequent client-side navigation with empty search preserves captured UTMs
    const preserved = captureUtmParams("");
    expect(preserved).toEqual(saved);
    expect(getStoredUtmParams()).toEqual(saved);
  });
});
