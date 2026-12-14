import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  WAITLIST_DEMAND_ITEMS,
  resolveInterestTarget,
} from "./waitlist-items";
import {
  MATURA_COURSES_FAQ_ITEMS,
  MaturaCoursesFaq,
} from "@/components/courses/MaturaCoursesFaq";

describe("Demand capture waitlist targets & Matura FAQ", () => {
  it("resolves both catalog courses and new /kursy + /theory waitlist slugs into CRM targets", () => {
    const bioTarget = resolveInterestTarget("matura-fizyka-rozszerzona");
    expect(bioTarget).toEqual({
      slug: "matura-fizyka-rozszerzona",
      title: expect.stringContaining("Fizyki"),
      href: "/kursy/matura-fizyka-rozszerzona",
    });

    const podstTarget = resolveInterestTarget("pakiet-matura-podstawowa");
    expect(podstTarget).toEqual({
      slug: "pakiet-matura-podstawowa",
      title: expect.stringContaining("Pakiet Matura Podstawowa"),
      href: "/kursy#waitlist-matura-podstawowa",
    });

    const theoryItems = WAITLIST_DEMAND_ITEMS.filter(
      (i) => i.surface === "theory",
    );
    expect(theoryItems).toHaveLength(3);
    for (const item of theoryItems) {
      expect(resolveInterestTarget(item.slug)?.href).toBe(item.href);
    }

    expect(resolveInterestTarget("nieznany-slug-123")).toBeUndefined();
  });

  it("renders collapsible CKE 2015/2023 FAQ accordion with all 6 questions", () => {
    expect(MATURA_COURSES_FAQ_ITEMS).toHaveLength(6);
    const html = renderToStaticMarkup(<MaturaCoursesFaq />);
    expect(html).toContain('id="faq-matura"');
    expect(html).toContain("Zgodne z Formułą 2015 i 2023 (CKE)");
    for (const item of MATURA_COURSES_FAQ_ITEMS) {
      expect(html).toContain(item.question);
    }
  });
});
