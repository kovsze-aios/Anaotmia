import type { TextbookDomain, TextbookSection } from "../../models";
import { disambiguateSectionTitles } from "../sectionTitles";
import { enrichSectionWithCkeMetadata } from "../matura-cke";
import type { StructuredChapter } from "@/types/theory";
import * as generated from "@/data/chemia/dzialy";
import chemiaOerJson from "@/data/oer-generated/chemia.json";

/**
 * Generated chemistry sources.
 *
 * The `tag` is the prefix `fabryka_chemii.py` stamps on every file it writes
 * (`chem1-czesc-12-….ts`) and the key of the array it exports
 * (`chem1Chapters`), so this table binds the generated corpus to the
 * navigation. Changing a tag orphans a source.
 *
 * One entry today. The chemistry source directory holds no textbook series —
 * the rest of it is exercise collections, matura papers and a curriculum
 * document, none of which is lecture material.
 */
const CZESCI = [
  {
    tag: "chem1",
    id: "bielanski-podstawy-chemii-nieorganicznej-1",
    title: "Podstawy chemii nieorganicznej — Bielański, część 1",
    shortTitle: "Bielański: nieorganiczna",
    icon: "⚗️",
  },
] as const;

interface ChapterEntry {
  id: string;
  domainId?: string;
  domainTitle?: string;
  processingMode?: string;
  licenseAttribution?: string;
  data: StructuredChapter;
}

const oerEntries = chemiaOerJson as unknown as ChapterEntry[];

/**
 * Read as a namespace rather than by named import.
 *
 * The barrel is empty until the pipeline has run, and `import { chem1Chapters }`
 * from an empty module is a compile error — the generated file would have to
 * exist before the code that reads it.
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
  return enrichSectionWithCkeMetadata("chemia", {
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

/** Sources the pipeline has actually produced. */
const generatedParts: TextbookDomain[] = CZESCI.map((czesc) => ({
  id: czesc.id,
  title: czesc.title,
  shortTitle: czesc.shortTitle,
  icon: czesc.icon,
  sections: disambiguateSectionTitles(
    (chapters[`${czesc.tag}Chapters`] ?? []).map(mapToSection),
  ),
})).filter((domain) => domain.sections.length > 0);

const PHYSICAL_ORGANIC_DOMAINS: Array<{
  id: string;
  title: string;
  shortTitle: string;
  icon: string;
}> = [
  {
    id: "chemia-fizyczna-roztwory-i-elektrochemia",
    title: "Chemia fizyczna: roztwory wodne, równowagi jonowe i elektrochemia",
    shortTitle: "Roztwory, Kso i elektrochemia",
    icon: "🧪",
  },
  {
    id: "chemia-organiczna-i-polimery",
    title: "Chemia organiczna: węglowodory, pochodne funkcyjne i polimery",
    shortTitle: "Chemia organiczna i polimery",
    icon: "⚗️",
  },
];

const oerChemiaDomains: TextbookDomain[] = PHYSICAL_ORGANIC_DOMAINS.map((meta) => ({
  id: meta.id,
  title: meta.title,
  shortTitle: meta.shortTitle,
  icon: meta.icon,
  sections: disambiguateSectionTitles(
    oerEntries.filter((entry) => entry.domainId === meta.id).map(mapToSection),
  ),
})).filter((domain) => domain.sections.length > 0);

/**
 * Chemistry corpus: Bielański Vol. 1 plus vetted physical, equilibrium,
 * electrochemistry and organic chemistry OER modules (all section IDs preserve `chemN-czesc-`).
 */
export const chemiaDomains: TextbookDomain[] = [...generatedParts, ...oerChemiaDomains];
