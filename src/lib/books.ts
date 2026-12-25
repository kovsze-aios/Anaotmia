export type BookSlug =
  | "ksiazka-biologia-matura"
  | "ksiazka-chemia-matura"
  | "ksiazka-anatomia";

export type BookDownloadFormat = "pdf" | "epub";

export interface SportNotesBookProduct {
  slug: BookSlug;
  shortAlias: "biologia" | "chemia" | "anatomia";
  title: string;
  shortTitle: string;
  subtitle: string;
  pricePln: number;
  unitAmountGrosze: number;
  pageCountLabel: string;
  accentHex: string;
  formatLabel: string;
  badge: string;
  stripePriceEnvKey: string;
  downloadUrlEnvKey: string;
  samplePdfEnvKey: string;
  sampleEpubEnvKey: string | null;
  pdfKey: string;
  epubKey: string;
  pdfFilename: string;
  epubFilename: string;
  highlights: readonly string[];
}

export const SPORTNOTES_BOOKS: Record<BookSlug, SportNotesBookProduct> = {
  "ksiazka-biologia-matura": {
    slug: "ksiazka-biologia-matura",
    shortAlias: "biologia",
    title: "Biologia Matura CKE — PDF + EPUB do odsłuchu (ElevenReader)",
    shortTitle: "Biologia Matura (PDF + EPUB)",
    subtitle:
      "Kompletny podręcznik A4 (142 strony) do druku i iPada (GoodNotes) oraz specjalna edycja Audio-EPUB3 zredagowana pod płynny odsłuch w ElevenReader — wszystkie 10 modułów i 40 lekcji pod klucz CKE.",
    pricePln: 49,
    unitAmountGrosze: 4900,
    pageCountLabel: "142 strony",
    accentHex: "#10b981",
    formatLabel: "PDF A4 + EPUB3 (Audio)",
    badge: "Biologia PR • 142 strony",
    stripePriceEnvKey: "STRIPE_PRICE_BOOK_BIOLOGIA",
    downloadUrlEnvKey: "BOOK_DOWNLOAD_URL_BIOLOGIA",
    samplePdfEnvKey: "BOOK_SAMPLE_PDF_BIOLOGIA",
    sampleEpubEnvKey: "BOOK_SAMPLE_EPUB_BIOLOGIA",
    pdfKey: "biologia/SportNotes_Biologia_Matura.pdf",
    epubKey: "biologia/SportNotes_Biologia_Audio_ElevenReader.epub",
    pdfFilename: "SportNotes_Biologia_Matura.pdf",
    epubFilename: "SportNotes_Biologia_Audio_ElevenReader.epub",
    highlights: [
      "142 strony PDF A4 — 10 modułów i 40 lekcji Masterclass CKE",
      "Wersja przyjazna do druku i adnotacji na iPadzie (GoodNotes)",
      "Audio-EPUB3 pod ElevenReader (wzory i tabele zamienione na mowę)",
      "Płatność jednorazowa — zero subskrypcji i zero reklam",
    ],
  },
  "ksiazka-chemia-matura": {
    slug: "ksiazka-chemia-matura",
    shortAlias: "chemia",
    title: "Chemia Matura CKE — PDF + EPUB do odsłuchu (ElevenReader)",
    shortTitle: "Chemia Matura (PDF + EPUB)",
    subtitle:
      "Kompletny podręcznik A4 (175 stron) z równaniami, obliczeniami krok po kroku i pułapkami CKE oraz edycja Audio-EPUB3, w której każda reakcja i jon są rozpisane słownie do słuchania.",
    pricePln: 49,
    unitAmountGrosze: 4900,
    pageCountLabel: "175 stron",
    accentHex: "#a855f7",
    formatLabel: "PDF A4 + EPUB3 (Audio)",
    badge: "Chemia PR • 175 stron",
    stripePriceEnvKey: "STRIPE_PRICE_BOOK_CHEMIA",
    downloadUrlEnvKey: "BOOK_DOWNLOAD_URL_CHEMIA",
    samplePdfEnvKey: "BOOK_SAMPLE_PDF_CHEMIA",
    sampleEpubEnvKey: "BOOK_SAMPLE_EPUB_CHEMIA",
    pdfKey: "chemia/SportNotes_Chemia_Matura.pdf",
    epubKey: "chemia/SportNotes_Chemia_Audio_ElevenReader.epub",
    pdfFilename: "SportNotes_Chemia_Matura.pdf",
    epubFilename: "SportNotes_Chemia_Audio_ElevenReader.epub",
    highlights: [
      "175 stron PDF A4 — 10 modułów i 40 lekcji z obliczeniami krok po kroku",
      "Równania chemiczne, tabele i ramki „Pułapka egzaminatora”",
      "Audio-EPUB3 pod ElevenReader — bez czytania surowych wzorów",
      "Płatność jednorazowa — zero subskrypcji i zero reklam",
    ],
  },
  "ksiazka-anatomia": {
    slug: "ksiazka-anatomia",
    shortAlias: "anatomia",
    title: "Anatomia Kompendium — PDF + EPUB",
    shortTitle: "Anatomia Kompendium (PDF + EPUB)",
    subtitle:
      "Wszystkie 4 tomy kompendium anatomii człowieka (841 stron, 690 rozdziałów) w jednym, uporządkowanym wydaniu PDF A4 do druku / GoodNotes oraz lekkim pliku EPUB3 na czytnik i telefon.",
    pricePln: 99,
    unitAmountGrosze: 9900,
    pageCountLabel: "841 stron, Tomy 1–4",
    accentHex: "#38bdf8",
    formatLabel: "PDF A4 + EPUB3",
    badge: "841 stron • Tomy 1–4",
    stripePriceEnvKey: "STRIPE_PRICE_BOOK_ANATOMIA",
    downloadUrlEnvKey: "BOOK_DOWNLOAD_URL_ANATOMIA",
    samplePdfEnvKey: "BOOK_SAMPLE_PDF_ANATOMIA",
    sampleEpubEnvKey: null,
    pdfKey: "anatomia/SportNotes_Anatomia.pdf",
    epubKey: "anatomia/SportNotes_Anatomia_Audio_ElevenReader.epub",
    pdfFilename: "SportNotes_Anatomia.pdf",
    epubFilename: "SportNotes_Anatomia_Audio_ElevenReader.epub",
    highlights: [
      "841 stron PDF A4 — komplet 4 tomów (690 rozdziałów)",
      "Spis treści z klikalną nawigacją i pytaniami Active Recall",
      "Wydanie EPUB3 gotowe na Kindle i ElevenReader",
      "Płatność jednorazowa — dostęp na zawsze",
    ],
  },
};

export const SPORTNOTES_BOOK_LIST: readonly SportNotesBookProduct[] = [
  SPORTNOTES_BOOKS["ksiazka-biologia-matura"],
  SPORTNOTES_BOOKS["ksiazka-chemia-matura"],
  SPORTNOTES_BOOKS["ksiazka-anatomia"],
];

const SHORT_ALIAS_TO_SLUG: Record<string, BookSlug> = {
  biologia: "ksiazka-biologia-matura",
  chemia: "ksiazka-chemia-matura",
  anatomia: "ksiazka-anatomia",
};

export function isValidBookSlug(value: string): value is BookSlug {
  return (
    value === "ksiazka-biologia-matura" ||
    value === "ksiazka-chemia-matura" ||
    value === "ksiazka-anatomia"
  );
}

export function isValidBookDownloadFormat(
  value: string,
): value is BookDownloadFormat {
  return value === "pdf" || value === "epub";
}

export function getBookBySlug(slug: string): SportNotesBookProduct | undefined {
  const clean = slug.trim().toLowerCase();
  if (isValidBookSlug(clean)) return SPORTNOTES_BOOKS[clean];
  const mapped = SHORT_ALIAS_TO_SLUG[clean];
  return mapped ? SPORTNOTES_BOOKS[mapped] : undefined;
}

export function getBookR2ObjectInfo(
  book: SportNotesBookProduct,
  format: BookDownloadFormat,
): { key: string; filename: string } {
  return format === "epub"
    ? { key: book.epubKey, filename: book.epubFilename }
    : { key: book.pdfKey, filename: book.pdfFilename };
}

export interface BookEnvConfig {
  stripePriceId: string | null;
  downloadUrl: string | null;
  samplePdfUrl: string | null;
  sampleEpubUrl: string | null;
}

function safeHttpUrl(raw: string | undefined): string | null {
  const trimmed = raw?.trim() ?? "";
  return /^https?:\/\//i.test(trimmed) ? trimmed : null;
}

/** Reads server-side Stripe Price ID and external file URLs strictly from environment variables. */
export function getBookEnvConfig(slug: BookSlug): BookEnvConfig {
  const book = SPORTNOTES_BOOKS[slug];
  const rawPrice = process.env[book.stripePriceEnvKey]?.trim() ?? "";

  return {
    stripePriceId: rawPrice.length > 0 ? rawPrice : null,
    downloadUrl: safeHttpUrl(process.env[book.downloadUrlEnvKey]),
    samplePdfUrl: safeHttpUrl(process.env[book.samplePdfEnvKey]),
    sampleEpubUrl: book.sampleEpubEnvKey
      ? safeHttpUrl(process.env[book.sampleEpubEnvKey])
      : null,
  };
}

export function getBookPublicCatalog() {
  return SPORTNOTES_BOOK_LIST.map((book) => {
    const env = getBookEnvConfig(book.slug);
    return {
      slug: book.slug,
      title: book.title,
      shortTitle: book.shortTitle,
      subtitle: book.subtitle,
      pricePln: book.pricePln,
      pageCountLabel: book.pageCountLabel,
      accentHex: book.accentHex,
      formatLabel: book.formatLabel,
      badge: book.badge,
      highlights: [...book.highlights],
      samplePdfUrl: env.samplePdfUrl,
      sampleEpubUrl: env.sampleEpubUrl,
      checkoutReady: Boolean(process.env.STRIPE_SECRET_KEY?.trim()),
    };
  });
}
