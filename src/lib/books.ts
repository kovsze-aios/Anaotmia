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
    title: "Biologia Matura CKE — PDF + Audio EPUB do ElevenReader",
    shortTitle: "Biologia Matura (PDF + Audio EPUB)",
    subtitle:
      "Wszystkie lekcje przeczytasz za darmo w przeglądarce — ten jednorazowy pakiet oszczędza czas. Dostajesz specjalną edycję Audio-EPUB (wzory, skróty i tabele przepisane na płynną mowę pod ElevenReader) oraz gotowy do druku i notatek na iPadzie podręcznik PDF A4 (142 strony).",
    pricePln: 49,
    unitAmountGrosze: 4900,
    pageCountLabel: "142 strony",
    accentHex: "#10b981",
    formatLabel: "PDF + Audio EPUB",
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
      "Audio-EPUB3 przepisany pod odsłuch w ElevenReader — zero surowych tabel i skrótów",
      "142 strony PDF A4 ze spisem treści, numeracją i ramkami CKE (druk / GoodNotes)",
      "40 lekcji w 10 modułach — słuchaj w drodze do szkoły, na spacerze lub siłowni",
      "Jednorazowy zakup bez abonamentu (wersja online zostaje darmowa)",
    ],
  },
  "ksiazka-chemia-matura": {
    slug: "ksiazka-chemia-matura",
    shortAlias: "chemia",
    title: "Chemia Matura CKE — PDF + Audio EPUB do ElevenReader",
    shortTitle: "Chemia Matura (PDF + Audio EPUB)",
    subtitle:
      "Lekcje są darmowe online — tutaj płacisz raz za wygodę offline i odsłuch bez patrzenia w ekran. Każde równanie, jon, strzałka i tabela w pliku EPUB zostały przełożone na naturalną polszczyznę mówioną pod ElevenReader, a PDF A4 (175 stron) czeka pod druk i GoodNotes.",
    pricePln: 49,
    unitAmountGrosze: 4900,
    pageCountLabel: "175 stron",
    accentHex: "#a855f7",
    formatLabel: "PDF + Audio EPUB",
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
      "Audio-EPUB3 do ElevenReader: reakcje, jony i tabele zamienione na płynną mowę",
      "175 stron PDF A4 z obliczeniami krok po kroku i ramkami „Pułapka egzaminatora”",
      "Wgrywasz 1 plik w 10 sekund i wybierasz naturalny polski głos lektora w apce",
      "Jednorazowy zakup bez abonamentu (wersja online zostaje darmowa)",
    ],
  },
  "ksiazka-anatomia": {
    slug: "ksiazka-anatomia",
    shortAlias: "anatomia",
    title: "Anatomia Kompendium — PDF + Audio EPUB (Tomy 1–4)",
    shortTitle: "Anatomia Kompendium (PDF + Audio EPUB)",
    subtitle:
      "Wszystkie 4 tomy anatomii (690 rozdziałów) możesz czytać za darmo w sieci. Ten jednorazowy pakiet daje Ci kompletny, 841-stronicowy podręcznik PDF A4 ze spisem treści pod druk i iPada oraz edycję Audio-EPUB3 zredagowaną specjalnie do słuchania w ElevenReader.",
    pricePln: 99,
    unitAmountGrosze: 9900,
    pageCountLabel: "841 stron, Tomy 1–4",
    accentHex: "#38bdf8",
    formatLabel: "PDF + Audio EPUB",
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
      "841 stron PDF A4 — wszystkie 4 tomy (690 rozdziałów) w jednym pliku",
      "Audio-EPUB3 przeredagowany pod płynny odsłuch w ElevenReader i na Kindle",
      "Spis treści, numeracja stron i pytania powtórkowe Active Recall",
      "Jednorazowy zakup bez abonamentu (wersja online zostaje darmowa)",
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
