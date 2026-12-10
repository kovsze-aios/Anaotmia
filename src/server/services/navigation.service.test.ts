import { describe, it, expect } from "vitest";
import { getNavDomains, getSidebarNavigation, toNavDomain } from "./navigation.service";
import { getTheoryDomains, type TheorySubject } from "./textbook.service";

const SUBJECTS: TheorySubject[] = ["anatomia", "biologia", "chemia", "fizjologia"];

describe("toNavDomain", () => {
  it("keeps only navigation fields and drops section content", () => {
    const [domain] = getTheoryDomains("anatomia");
    const nav = toNavDomain(domain);

    expect(nav).toEqual({
      id: domain.id,
      title: domain.title,
      shortTitle: domain.shortTitle,
      icon: domain.icon,
      sections: domain.sections.map((s) => ({ id: s.id, title: s.title })),
    });

    for (const section of nav.sections) {
      expect(Object.keys(section).sort()).toEqual(["id", "title"]);
    }
  });

  it("carries no content payload for any subject", () => {
    for (const subject of SUBJECTS) {
      const serialized = JSON.stringify(getNavDomains(subject));
      expect(serialized).not.toContain('"content"');
      expect(serialized).not.toContain('"academic_detail"');
      expect(serialized).not.toContain('"recallQuestions"');
    }
  });
});

describe("getNavDomains", () => {
  it.each(SUBJECTS)("returns domains with unique ids for %s", (subject) => {
    const ids = getNavDomains(subject).map((d) => d.id);
    expect(ids.length).toBeGreaterThan(0);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(SUBJECTS)("returns unique section ids within each %s domain", (subject) => {
    for (const domain of getNavDomains(subject)) {
      const ids = domain.sections.map((s) => s.id);
      expect(new Set(ids).size, `duplicate section id in ${domain.id}`).toBe(
        ids.length,
      );
    }
  });
});

describe("getSidebarNavigation", () => {
  const nav = getSidebarNavigation();

  it("produces 4 symmetrical links for each core subject group", () => {
    expect(nav.anatomy).toHaveLength(4);
    expect(nav.physiology).toHaveLength(4);
    expect(nav.biology).toHaveLength(4);
    expect(nav.chemistry).toHaveLength(4);
  });

  it("preserves all 10 physiology sub-chapters across the 4 grouped physiology sections", () => {
    const physDomains = getNavDomains("fizjologia");
    expect(physDomains).toHaveLength(4);
    const totalSubchapters = physDomains.reduce(
      (sum, d) => sum + (d.subchapters?.length ?? 0),
      0,
    );
    expect(totalSubchapters).toBe(10);
  });

  // Every anatomy domain points at the same route, so `label` — not `href` —
  // is the only field usable as a React key. Guards against a regression that
  // produced duplicate-key warnings.
  it.each([
    ["anatomy", nav.anatomy],
    ["physiology", nav.physiology],
    ["biology", nav.biology],
    ["chemistry", nav.chemistry],
  ] as const)("has unique labels within %s", (_group, links) => {
    const labels = links.map((l) => l.label);
    expect(new Set(labels).size).toBe(labels.length);
  });

  // Physiology has no per-section route, so each link carries its chapter in
  // the query. Without that the drawer would render ten links to one page and
  // the accordion would be decoration.
  it("deep-links every physiology chapter to a distinct domain", () => {
    const targets = nav.physiology.map((l) => l.href);
    expect(targets.length).toBeGreaterThan(1);
    expect(new Set(targets).size).toBe(targets.length);
    for (const href of targets) {
      expect(href.startsWith("/theory/fizjologia?domain=")).toBe(true);
    }
  });

  it("deep-links every biology and chemistry domain in the sidebar", () => {
    for (const [links, prefix] of [
      [nav.biology, "/theory/biologia?domain="],
      [nav.chemistry, "/theory/chemia?domain="],
    ] as const) {
      const targets = links.map((l) => l.href);
      expect(targets).toHaveLength(4);
      expect(new Set(targets).size).toBe(4);
      for (const href of targets) {
        expect(href.startsWith(prefix)).toBe(true);
      }
    }
  });

  // Chemistry was split into inorganic and organic groups by keywords in the
  // domain titles. That split described the hand-written thematic domains,
  // which are gone; one generated volume remains and it is listed like any
  // other subject, so every chemistry domain must appear in the one group.
  it("lists every chemistry domain in one group", () => {
    expect(nav.chemistry.length).toBe(getTheoryDomains("chemia").length);
  });
});
