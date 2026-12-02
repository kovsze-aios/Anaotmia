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

/** Pierwsze ~300 znaków tekstu strony (bez niedomkniętych bloków $$ / \ce{}), ucięte na granicy słowa. */
function excerpt(html: string, limit = 300): string {
  const withoutDisplayBlocks = html.replace(/\$\$[\s\S]*?\$\$/g, " ");
  const text = withoutDisplayBlocks
    .replace(/<[^>]*>/g, " ")
    .replace(/\\ce\{([^}]*)\}/g, "$1")
    .replace(/\$([^$\n]*)\$/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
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

const CHEMIA_DOMAIN_META: Array<{
  id: string;
  title: string;
  shortTitle: string;
  icon: string;
}> = [
  {
    id: "to-jest-chemia-1-budowa-materii-wiazania-i-systematyka",
    title: "Chemia 1 — Budowa materii, wiązania i systematyka",
    shortTitle: "Chemia 1: Budowa i systematyka",
    icon: "⚛️",
  },
  {
    id: "to-jest-chemia-2-kinetyka-roztwory-redoks-i-pierwiastki",
    title: "Chemia 2 — Kinetyka, roztwory, redoks i pierwiastki",
    shortTitle: "Chemia 2: Kinetyka, roztwory i redoks",
    icon: "🧪",
  },
  {
    id: "to-jest-chemia-3-weglowodory-i-pochodne-tlenowe",
    title: "Chemia 3 — Węglowodory i pochodne tlenowe",
    shortTitle: "Chemia 3: Węglowodory i tlenowe",
    icon: "🔥",
  },
  {
    id: "to-jest-chemia-4-estry-zwiazki-azotowe-bialka-i-cukry",
    title: "Chemia 4 — Estry, związki azotowe, białka i cukry",
    shortTitle: "Chemia 4: Estry, białka i cukry",
    icon: "🧬",
  },
];

const chem1All = chapters[`${CZESCI[0].tag}Chapters`] ?? [];
const chem1Vol1Chapters = chem1All.slice(0, 103);
const chem1Vol2Chapters = chem1All.slice(103);

const legacyAppendByDomain: Record<string, ChapterEntry[]> = {
  "to-jest-chemia-1-budowa-materii-wiazania-i-systematyka": chem1Vol1Chapters,
  "to-jest-chemia-2-kinetyka-roztwory-redoks-i-pierwiastki": chem1Vol2Chapters,
};

/**
 * 4-domain Chemistry corpus modeled on "To jest chemia 1 & 2" (ZR) + CKE Matura:
 * flagship KaTeX-enabled chapters lead each domain, followed by Bielański archival sections
 * partitioned between Domain 1 (structure/bonding) and Domain 2 (thermodynamics/kinetics/equilibria).
 */
export const chemiaDomains: TextbookDomain[] = CHEMIA_DOMAIN_META.map((meta) => {
  const leadOer = oerEntries.filter((entry) => entry.domainId === meta.id);
  const archival = legacyAppendByDomain[meta.id] ?? [];
  return {
    id: meta.id,
    title: meta.title,
    shortTitle: meta.shortTitle,
    icon: meta.icon,
    sections: disambiguateSectionTitles([...leadOer, ...archival].map(mapToSection)),
  };
}).filter((domain) => domain.sections.length > 0);
