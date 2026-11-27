import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

import {
  foldAnatomySearchText,
  translateAnatomyName,
  anatomySearchHaystack,
  hasAnatomyTranslation,
} from "./anatomyNames";
import { ANATOMY_TERMS_PL } from "./anatomy-terms-pl";

describe("translateAnatomyName", () => {
  // Anatomical nomenclature is not interface copy. Latin is the standard a
  // student is examined on and the textbook corpus is Polish in every locale,
  // so the label does not follow the language switcher; gating it meant
  // switching to English silently removed the terminology.
  it("renders Polish and Latin whatever the interface language is", () => {
    for (const locale of ["en", "pl", "de", "fr", "it", "es"] as const) {
      expect(translateAnatomyName("Liver", locale), locale).toBe("Wątroba (Hepar)");
    }
  });

  it("still falls back to English when a term is not in the dictionary", () => {
    expect(translateAnatomyName("Nonexistent structure", "pl")).toBe(
      "Nonexistent structure",
    );
    expect(translateAnatomyName("Nonexistent structure", "en")).toBe(
      "Nonexistent structure",
    );
  });

  it("renders Polish with the Latin term in parentheses", () => {
    expect(translateAnatomyName("Liver", "pl")).toBe("Wątroba (Hepar)");
    expect(translateAnatomyName("Heart", "pl")).toBe("Serce (Cor)");
    expect(translateAnatomyName("femur", "pl")).toBe("Kość udowa (Femur)");
  });

  it("is case-insensitive about the dataset's capitalisation", () => {
    expect(translateAnatomyName("LIVER", "pl")).toBe("Wątroba (Hepar)");
    expect(translateAnatomyName("  Liver  ", "pl")).toBe("Wątroba (Hepar)");
  });

  it("agrees the side adjective with the noun's grammatical gender", () => {
    // feminine — kość
    expect(translateAnatomyName("Left femur", "pl")).toBe("Lewa kość udowa (Femur)");
    expect(translateAnatomyName("Right kidney", "pl")).toBe("Prawa nerka (Ren)");
    // masculine — mięsień
    expect(translateAnatomyName("Left pectoralis major", "pl")).toBe(
      "Lewy mięsień piersiowy większy (Musculus pectoralis major)",
    );
    // neuter — płuco
    expect(translateAnatomyName("Left lung", "pl")).toBe("Lewe płuco (Pulmo)");
    expect(translateAnatomyName("Right lung", "pl")).toBe("Prawe płuco (Pulmo)");
  });

  it("lowercases the base term after a side adjective", () => {
    // "Lewa Kość udowa" would be wrong; only the adjective is capitalised.
    expect(translateAnatomyName("Left femur", "pl")).not.toContain("Kość");
    expect(translateAnatomyName("Left femur", "pl")).toContain("kość");
  });

  it("translates compound BodyParts3D anatomical phrases into Polish + Latin", () => {
    expect(translateAnatomyName("Gingiva of upper jaw", "pl")).toBe(
      "Dziąsło szczęki (Gingiva maxillae)",
    );
    expect(translateAnatomyName("Left gingiva of upper jaw", "pl")).toBe(
      "Lewe dziąsło szczęki (Gingiva maxillae)",
    );
    expect(translateAnatomyName("Long head of left triceps brachii", "pl")).toBe(
      "Głowa długa mięśnia trójgłowego ramienia lewego (Caput longum musculi tricipitis brachii sinistri)",
    );
  });

  it("handles empty input without throwing", () => {
    expect(translateAnatomyName("", "pl")).toBe("");
  });
});

describe("anatomy dictionary integrity", () => {
  it("keys are lowercase and trimmed, or lookups would silently never match", () => {
    for (const key of Object.keys(ANATOMY_TERMS_PL)) {
      expect(key, `key "${key}"`).toBe(key.toLowerCase().trim());
    }
  });

  it("every entry has a Polish term, a Latin term and a gender", () => {
    for (const [key, term] of Object.entries(ANATOMY_TERMS_PL)) {
      expect(term.pl.length, key).toBeGreaterThan(0);
      expect(term.latin.length, key).toBeGreaterThan(0);
      expect(["m", "f", "n"], key).toContain(term.gender);
    }
  });

  it("every entry actually resolves through the interceptor", () => {
    for (const key of Object.keys(ANATOMY_TERMS_PL)) {
      expect(hasAnatomyTranslation(key, "pl"), key).toBe(true);
      expect(hasAnatomyTranslation(`Left ${key}`, "pl"), `Left ${key}`).toBe(true);
    }
  });

  /**
   * The required display contract: `Polska nazwa (Terminus latinus)`.
   *
   * Checked against every entry rather than a sample, because an entry that
   * silently loses its Latin half still renders — it just renders wrong, and
   * only to whoever happens to click that structure.
   */
  it("renders every entry as 'Polish (Latin)'", () => {
    for (const [key, term] of Object.entries(ANATOMY_TERMS_PL)) {
      expect(translateAnatomyName(key), key).toBe(`${term.pl} (${term.latin})`);
      expect(translateAnatomyName(key), key).toMatch(/^[^()]+ \([^()]+\)$/);
    }
  });

  it("never leaves an entry in English", () => {
    for (const key of Object.keys(ANATOMY_TERMS_PL)) {
      expect(translateAnatomyName(key), key).not.toBe(key);
    }
  });

  it("covers the major structures a student meets in the viewer", () => {
    // Measured against the pinned manifest by scripts/audit-atlas-terms.mjs:
    // 403 entries reach 735 of the 2,234 meshes. Guard the dictionary size so
    // a bad merge cannot quietly shrink it back.
    expect(Object.keys(ANATOMY_TERMS_PL).length).toBeGreaterThanOrEqual(380);

    // A spread of what the expansion added, one per system.
    for (const [english, expected] of [
      ["Splenic artery", "Tętnica śledzionowa (Arteria splenica)"],
      ["Portal vein", "Żyła wrotna (Vena portae)"],
      ["Hippocampus", "Hipokamp (Hippocampus)"],
      ["Left piriformis", "Lewy mięsień gruszkowaty (Musculus piriformis)"],
      ["Right first rib", "Prawe żebro pierwsze (Costa prima)"],
      ["Cornea", "Rogówka (Cornea)"],
      ["Rectum", "Odbytnica (Rectum)"],
    ] as const) {
      expect(translateAnatomyName(english), english).toBe(expected);
    }
  });
  it("contains zero untranslated English anatomical terms in Polish labels across all dictionary entries and BodyParts3D structures", () => {
    const FORBIDDEN_ENGLISH = new Set([
      "left", "right", "artery", "arteries", "vein", "veins", "nerve", "nerves",
      "muscle", "muscles", "ligament", "ligaments", "bone", "bones", "joint", "joints",
      "tendon", "tendons", "cartilage", "gland", "glands", "lobe", "lobes",
      "branch", "branches", "trunk", "tree", "duct", "node", "nodes",
      "skin", "tooth", "teeth", "rib", "ribs", "jaw", "set", "of", "the",
      "upper", "lower", "middle", "finger", "toe", "hand", "foot", "arm",
      "forearm", "thigh", "leg", "head", "neck", "body", "wall", "cavity",
      "chamber", "zone", "region", "subdivision", "tributary", "phalanx",
      "disk", "valve", "leaflet", "cusp", "septum", "layer", "sheath",
    ]);

    for (const [key, term] of Object.entries(ANATOMY_TERMS_PL)) {
      const words = term.pl
        .toLowerCase()
        .split(/[^a-zA-ZąćęłńóśźżĄĆĘŁŃÓŚŹŻ]+/)
        .filter(Boolean);
      const leaked = words.filter((w) => FORBIDDEN_ENGLISH.has(w));
      expect(leaked, `English leak in dictionary "${key}": "${term.pl}"`).toEqual([]);
    }

    const cachePath = path.resolve(
      process.cwd(),
      "node_modules/.cache/atlas-manifest.json",
    );
    if (fs.existsSync(cachePath)) {
      const manifest = JSON.parse(fs.readFileSync(cachePath, "utf8")) as {
        parts: Array<{ id: string; name: string }>;
        concepts: Array<{ id: string; name: string }>;
      };
      const allStructures = [
        ...manifest.parts.map((p) => p.name),
        ...manifest.concepts.map((c) => c.name),
      ];
      expect(allStructures.length).toBeGreaterThanOrEqual(5600);

      for (const engName of allStructures) {
        const translated = translateAnatomyName(engName, "pl");
        expect(translated, `Untranslated structure: ${engName}`).not.toBe(engName);
        expect(translated, `Missing (Latin) in "${engName}"`).toMatch(
          /^[^()]+\s\([^()]+\)$/,
        );
        const polishPrimary = translated.slice(0, translated.lastIndexOf(" (")).trim();
        const words = polishPrimary
          .toLowerCase()
          .split(/[^a-zA-ZąćęłńóśźżĄĆĘŁŃÓŚŹŻ]+/)
          .filter(Boolean);
        const leaked = words.filter((w) => FORBIDDEN_ENGLISH.has(w));
        expect(
          leaked,
          `English leak in rendered Polish label for "${engName}" -> "${translated}"`,
        ).toEqual([]);
      }
    }
  });
});

describe("anatomySearchHaystack", () => {
  it("matches the English name in either locale", () => {
    expect(anatomySearchHaystack("Liver", "en")).toContain("liver");
    expect(anatomySearchHaystack("Liver", "pl")).toContain("liver");
  });

  it("also matches the Polish and Latin forms when translated", () => {
    const hay = anatomySearchHaystack("Liver", "pl");
    expect(hay).toContain("wątroba");
    expect(hay).toContain("hepar");
    expect(foldAnatomySearchText(hay)).toContain("watroba");
  });

  it("matches a lateral structure by its Polish form", () => {
    expect(anatomySearchHaystack("Left lung", "pl")).toContain("lewe płuco");
  });

  it("is lowercase throughout, so callers can compare a lowercased query", () => {
    const hay = anatomySearchHaystack("Left Femur", "pl");
    expect(hay).toBe(hay.toLowerCase());
  });
});
