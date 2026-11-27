import type { TextbookDomain, TextbookSection } from "../../models";
import { disambiguateSectionTitles } from "../sectionTitles";
import type { StructuredChapter } from "@/types/theory";
import { tom4Chapters } from "@/data/anatomia/tomy";
import anatomiaOerJson from "@/data/oer-generated/anatomia.json";

interface OerEntry {
  id: string;
  domainId: string;
  processingMode?: string;
  licenseAttribution?: string;
  data: StructuredChapter;
}

/** Pierwsze ~300 znaków tekstu strony, ucięte na granicy słowa. */
function excerpt(html: string, limit = 300): string {
  const text = html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  if (text.length <= limit) return text;
  const cut = text.lastIndexOf(" ", limit);
  return text.slice(0, cut > 0 ? cut : limit) + "…";
}

function mapToSection(item: {
  id: string;
  processingMode?: string;
  licenseAttribution?: string;
  data: StructuredChapter;
}): TextbookSection {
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
    // Krótki wyciąg do bloku "Szybka Powtórka" — ucinany na granicy słowa,
    // żeby nie kończył się w połowie wyrazu.
    summary: excerpt(d.pages?.[0]?.htmlContent ?? ""),
    // `academic_detail` celowo pominięte. Budowało drugą, pozbawioną
    // znaczników kopię całego rozdziału, a TextbookContent renderuje to pole
    // wyłącznie gdy `!section.pages` — czyli tutaj nigdy. Kopia i tak jechała
    // do przeglądarki w payloadzie RSC: 3,51 MB w skali korpusu.
  };
}

const extraTom4 = (anatomiaOerJson as unknown as OerEntry[]).filter(
  (entry) => entry.domainId === "tom-4-szyja-glowa-i-mozgowie",
);

export const tom4Domain: TextbookDomain = {
  id: "tom-4-szyja-glowa-i-mozgowie",
  title: "Tom 4: Szyja, Głowa i Mózgowie",
  shortTitle: "Tom 4: Głowa i Mózgowie",
  icon: "🧠",
  sections: disambiguateSectionTitles([...tom4Chapters, ...extraTom4].map(mapToSection)),
};
