import type { TextbookDomain, TextbookSection, TextbookSubchapter } from "../../models";
import { disambiguateSectionTitles } from "../sectionTitles";
import type { StructuredChapter } from "@/types/theory";
import * as generated from "@/data/fizjologia/dzialy";
import fizjologiaOerJson from "@/data/oer-generated/fizjologia.json";

/**
 * The physiology textbook, in reading order.
 *
 * Ten chapters, exactly as Lewiński orders them. The `tag` is the prefix the
 * pipeline stamps on every file it writes (`dzial4-czesc-12-….ts`) and the key
 * of the array it exports (`dzial4Chapters`), so this table is what binds the
 * generated corpus to the navigation. Changing a tag orphans a chapter.
 */
const DZIALY = [
  { tag: "dzial1", id: "dzial-1-wprowadzenie", title: "Wprowadzenie", shortTitle: "Wprowadzenie", icon: "🔬" },
  { tag: "dzial2", id: "dzial-2-uklad-ruchu", title: "Układ ruchu", shortTitle: "Układ ruchu", icon: "🦴" },
  { tag: "dzial3", id: "dzial-3-wymiana-gazowa", title: "Wymiana gazowa", shortTitle: "Wymiana gazowa", icon: "🫁" },
  { tag: "dzial4", id: "dzial-4-krazenie", title: "Krążenie", shortTitle: "Krążenie", icon: "❤️" },
  { tag: "dzial5", id: "dzial-5-trawienie", title: "Pobieranie i trawienie pokarmów", shortTitle: "Trawienie", icon: "🍽️" },
  { tag: "dzial6", id: "dzial-6-osmoregulacja-i-wydalanie", title: "Osmoregulacja i wydalanie", shortTitle: "Wydalanie", icon: "💧" },
  { tag: "dzial7", id: "dzial-7-rozrod", title: "Rozród", shortTitle: "Rozród", icon: "👶" },
  { tag: "dzial8", id: "dzial-8-koordynacja", title: "Koordynacja funkcji życiowych", shortTitle: "Koordynacja", icon: "🧠" },
  { tag: "dzial9", id: "dzial-9-metabolizm-i-termoregulacja", title: "Metabolizm i termoregulacja", shortTitle: "Metabolizm", icon: "🔥" },
  { tag: "dzial10", id: "dzial-10-uklad-odpornosciowy", title: "Układ odpornościowy", shortTitle: "Odporność", icon: "🛡️" },
] as const;

interface ChapterEntry {
  id: string;
  domainId?: string;
  processingMode?: string;
  licenseAttribution?: string;
  data: StructuredChapter;
}

const oerEntries = fizjologiaOerJson as unknown as ChapterEntry[];

/**
 * Read as a namespace rather than by named import.
 *
 * The barrel is empty until the pipeline has run, and `import { dzial4Chapters }`
 * from an empty module is a compile error — the module would have to exist
 * before the code that reads it, which is the wrong way round for generated
 * content. Reading the namespace lets the same build work with nothing
 * generated and with all ten chapters generated.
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
  return {
    id: item.id,
    title: d.chapterTitle,
    pages: d.pages,
    toc: d.toc,
    chapterQuiz: d.chapterQuiz,
    licenseAttribution,
    content: [],
    recallQuestions: (d.chapterQuiz || []).map((q, idx) => ({
      id: `${item.id}-q-${idx + 1}`,
      question: q.question,
      answer: q.answer,
    })),
    // Krótki wyciąg do bloku "Szybka Powtórka" — ucinany na granicy słowa.
    summary: excerpt(d.pages?.[0]?.htmlContent ?? ""),
    // `academic_detail` celowo pominięte, tak jak w module anatomii: budowało
    // drugą, pozbawioną znaczników kopię rozdziału, której nic nie renderuje.
  };
}

/** Chapters the pipeline has actually produced + vetted OER chapters per sub-chapter. */
const subchapterById = new Map<string, TextbookSubchapter>(
  DZIALY.map((dzial) => {
    const baseChapters = chapters[`${dzial.tag}Chapters`] ?? [];
    const extraChapters = oerEntries.filter((entry) => entry.domainId === dzial.id);
    const sections = disambiguateSectionTitles(
      [...baseChapters, ...extraChapters].map(mapToSection),
    );
    return [
      dzial.id,
      {
        id: dzial.id,
        title: dzial.title,
        shortTitle: dzial.shortTitle,
        icon: dzial.icon,
        sections,
      },
    ] as const;
  }),
);

/**
 * Curated 4-part Physiology structure matching the 4×4 curriculum grid across
 * Anatomia (4), Fizjologia (4), Biologia (4), and Chemia (4).
 * All 10 underlying chapter subtrees (`dzial1`..`dzial10`) and section IDs stay intact.
 */
const PHYSIOLOGY_SECTION_GROUPS: ReadonlyArray<{
  id: string;
  title: string;
  shortTitle: string;
  icon: string;
  subchapterIds: readonly string[];
}> = [
  {
    id: "fizjologia-dzial-1-homeostaza-regulacja-i-uklad-ruchu",
    title: "Dział 1: Homeostaza, Regulacja i Układ Ruchu",
    shortTitle: "Dział 1: Homeostaza i Ruch",
    icon: "🧠",
    subchapterIds: [
      "dzial-1-wprowadzenie",
      "dzial-8-koordynacja",
      "dzial-2-uklad-ruchu",
    ],
  },
  {
    id: "fizjologia-dzial-2-uklad-krazenia-i-wymiana-gazowa",
    title: "Dział 2: Układ Krążenia i Wymiana Gazowa",
    shortTitle: "Dział 2: Krążenie i Oddech",
    icon: "❤️",
    subchapterIds: [
      "dzial-4-krazenie",
      "dzial-3-wymiana-gazowa",
    ],
  },
  {
    id: "fizjologia-dzial-3-trawienie-metabolizm-i-wydalanie",
    title: "Dział 3: Trawienie, Metabolizm i Wydalanie",
    shortTitle: "Dział 3: Trawienie i Metabolizm",
    icon: "🔥",
    subchapterIds: [
      "dzial-5-trawienie",
      "dzial-9-metabolizm-i-termoregulacja",
      "dzial-6-osmoregulacja-i-wydalanie",
    ],
  },
  {
    id: "fizjologia-dzial-4-uklad-odpornosciowy-i-rozrod",
    title: "Dział 4: Układ Odpornościowy i Rozród",
    shortTitle: "Dział 4: Odporność i Rozród",
    icon: "🛡️",
    subchapterIds: [
      "dzial-10-uklad-odpornosciowy",
      "dzial-7-rozrod",
    ],
  },
];

const generatedDomains: TextbookDomain[] = PHYSIOLOGY_SECTION_GROUPS.map((group) => {
  const subchapters = group.subchapterIds
    .map((id) => subchapterById.get(id))
    .filter((sub): sub is NonNullable<typeof sub> => Boolean(sub && sub.sections.length > 0));
  const extraGroupChapters = oerEntries
    .filter((entry) => entry.domainId === group.id)
    .map(mapToSection);

  const combined = disambiguateSectionTitles([
    ...subchapters.flatMap((sub) => sub.sections),
    ...extraGroupChapters,
  ]);
  const byId = new Map(combined.map((sec) => [sec.id, sec]));

  return {
    id: group.id,
    title: group.title,
    shortTitle: group.shortTitle,
    icon: group.icon,
    sections: combined,
    subchapters: subchapters.map((sub) => ({
      ...sub,
      sections: sub.sections.map((sec) => byId.get(sec.id) ?? sec),
    })),
  };
}).filter((domain) => domain.sections.length > 0);

/**
 * The physiology module (4 symmetrical curriculum sections wrapping all 10 chapters).
 */
export const fizjologiaTheory: TextbookDomain[] = generatedDomains;
