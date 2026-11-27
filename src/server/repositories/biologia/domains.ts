import type { TextbookDomain, TextbookSection } from "../../models";
import { disambiguateSectionTitles } from "../sectionTitles";
import { enrichSectionWithCkeMetadata } from "../matura-cke";
import type { StructuredChapter } from "@/types/theory";
import * as generated from "@/data/biologia/dzialy";
import biologiaOerJson from "@/data/oer-generated/biologia.json";

/**
 * The "Biologia na czasie" series, in publication order.
 *
 * The `tag` is the prefix `fabryka_biologii.py` stamps on every file it writes
 * (`bio3-czesc-12-….ts`) and the key of the array it exports (`bio3Chapters`),
 * so this table binds the generated corpus to the navigation. Changing a tag
 * orphans a whole part.
 */
const CZESCI = [
  {
    tag: "bio1",
    id: "biologia-na-czasie-1-komorka-i-metabolizm",
    title: "Biologia na czasie 1 — Komórka i metabolizm",
    shortTitle: "Część 1: Komórka",
    icon: "🔬",
  },
  {
    tag: "bio2",
    id: "biologia-na-czasie-2-roznorodnosc-organizmow",
    title: "Biologia na czasie 2 — Różnorodność organizmów",
    shortTitle: "Część 2: Różnorodność",
    icon: "🌿",
  },
  {
    tag: "bio3",
    id: "biologia-na-czasie-3-anatomia-i-fizjologia-czlowieka",
    title: "Biologia na czasie 3 — Anatomia i fizjologia człowieka",
    shortTitle: "Część 3: Człowiek",
    icon: "🫀",
  },
  {
    tag: "bio4",
    id: "biologia-na-czasie-4-genetyka-ewolucja-i-ekologia",
    title: "Biologia na czasie 4 — Genetyka, ewolucja i ekologia",
    shortTitle: "Część 4: Genetyka",
    icon: "🧬",
  },
] as const;

interface ChapterEntry {
  id: string;
  domainId?: string;
  processingMode?: string;
  licenseAttribution?: string;
  data: StructuredChapter;
}

const oerEntries = biologiaOerJson as unknown as ChapterEntry[];

/**
 * Read as a namespace rather than by named import.
 *
 * The barrel is empty until the pipeline has run, and `import { bio3Chapters }`
 * from an empty module is a compile error — the generated file would have to
 * exist before the code that reads it. Reading the namespace lets the same
 * build work with nothing generated and with all four parts generated.
 */
const chapters = generated as unknown as Record<string, ChapterEntry[] | undefined>;

/** Pierwsze ~300 znaków tekstu strony, ucięte na granicy słowa. */
function excerpt(html: string, limit = 300): string {
  const text = html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  if (text.length <= limit) return text;
  const cut = text.lastIndexOf(" ", limit);
  return text.slice(0, cut > 0 ? cut : limit) + "…";
}

function mapToSection(item: ChapterEntry): TextbookSection {
  const d = item.data;
  const licenseAttribution =
    item.processingMode === "DIRECT_ADAPTATION" ? item.licenseAttribution : undefined;
  return enrichSectionWithCkeMetadata("biologia", {
    id: item.id,
    title: d.chapterTitle,
    pages: d.pages,
    toc: d.toc,
    chapterQuiz: d.chapterQuiz,
    ckeMetadata: d.ckeMetadata,
    licenseAttribution,
    content: [],
    recallQuestions: (d.chapterQuiz || []).map((q, idx) => ({
      id: `${item.id}-q-${idx + 1}`,
      question: q.question,
      answer: q.answer,
    })),
    // Krótki wyciąg do bloku "Szybka Powtórka" — ucinany na granicy słowa.
    summary: excerpt(d.pages?.[0]?.htmlContent ?? ""),
    // `academic_detail` celowo pominięte, tak jak w pozostałych modułach.
  });
}

/** Parts the pipeline has actually produced + vetted OER chapters per part. */
const generatedParts: TextbookDomain[] = CZESCI.map((czesc) => {
  const baseChapters = chapters[`${czesc.tag}Chapters`] ?? [];
  const extraChapters = oerEntries.filter((entry) => entry.domainId === czesc.id);
  return {
    id: czesc.id,
    title: czesc.title,
    shortTitle: czesc.shortTitle,
    icon: czesc.icon,
    sections: disambiguateSectionTitles([...baseChapters, ...extraChapters].map(mapToSection)),
  };
}).filter((domain) => domain.sections.length > 0);

/**
 * Biology, the "Biologia na czasie" series and nothing else.
 *
 * The five hand-written thematic domains that used to sit after these were
 * removed: half their sections were "Pytania Maturalne CKE" answer keys, and
 * their prose still carried the raw contents-page dot leaders the extraction
 * left behind ("Atom.........19"). Both were showing up in the sidebar and the
 * table of contents. The CKE exam papers themselves are untouched — they are a
 * separate feature at /matura/biologia, sourced from `./index`.
 */
export const biologiaDomains: TextbookDomain[] = generatedParts;
