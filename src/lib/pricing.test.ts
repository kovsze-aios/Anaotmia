import { describe, expect, it } from "vitest";
import {
  buildParentPaymentUrl,
  getProductBySlug,
  hasCourseAccess,
  hasFullBundleAccess,
  SPORTNOTES_PRODUCTS,
} from "./pricing";

describe("SportNotes pricing & course access", () => {
  it("defines Bundle (249 PLN) unlocking both Biology & Chemistry PR and single courses (159 PLN)", () => {
    const bundle = SPORTNOTES_PRODUCTS["pakiet-biologia-chemia"];
    const bio = SPORTNOTES_PRODUCTS["matura-biologia-rozszerzona"];
    const chem = SPORTNOTES_PRODUCTS["matura-chemia-rozszerzona"];

    expect(bundle.pricePln).toBe(249);
    expect(bundle.unitAmountGrosze).toBe(24900);
    expect(bundle.compareAtPricePln).toBe(318);
    expect(bundle.savingsPln).toBe(69);
    expect(bundle.unlocksCourseSlugs).toEqual([
      "matura-biologia-rozszerzona",
      "matura-chemia-rozszerzona",
    ]);

    expect(bio.pricePln).toBe(159);
    expect(bio.unitAmountGrosze).toBe(15900);
    expect(bio.unlocksCourseSlugs).toEqual(["matura-biologia-rozszerzona"]);

    expect(chem.pricePln).toBe(159);
    expect(chem.unitAmountGrosze).toBe(15900);
    expect(chem.unlocksCourseSlugs).toEqual(["matura-chemia-rozszerzona"]);

    expect(getProductBySlug("unknown")).toBeUndefined();
  });

  it("evaluates hasCourseAccess & hasFullBundleAccess across guest, single, bundle, and admin roles", () => {
    expect(
      hasCourseAccess("matura-biologia-rozszerzona", null, []),
    ).toBe(false);

    expect(
      hasCourseAccess(
        "matura-biologia-rozszerzona",
        { rola: "student" },
        ["matura-biologia-rozszerzona"],
      ),
    ).toBe(true);
    expect(
      hasCourseAccess(
        "matura-chemia-rozszerzona",
        { rola: "student" },
        ["matura-biologia-rozszerzona"],
      ),
    ).toBe(false);
    expect(
      hasFullBundleAccess(
        { rola: "student" },
        ["matura-biologia-rozszerzona"],
      ),
    ).toBe(false);

    expect(
      hasFullBundleAccess(
        { rola: "student" },
        ["matura-biologia-rozszerzona", "matura-chemia-rozszerzona"],
      ),
    ).toBe(true);

    // Admin override unlocks everything instantaneously
    expect(
      hasCourseAccess("matura-biologia-rozszerzona", { rola: "admin" }, []),
    ).toBe(true);
    expect(
      hasCourseAccess("matura-chemia-rozszerzona", { rola: "admin" }, []),
    ).toBe(true);
    expect(hasFullBundleAccess({ rola: "admin" }, [])).toBe(true);
  });

  it("builds normalized Parent-Pay checkout URLs", () => {
    expect(
      buildParentPaymentUrl(
        "https://sportnotes.pl/",
        "pakiet-biologia-chemia",
        "  Anna@Example.PL ",
      ),
    ).toBe(
      "https://sportnotes.pl/platnosc?product=pakiet-biologia-chemia&email=anna%40example.pl",
    );
  });
});
