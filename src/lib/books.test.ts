import { afterEach, describe, expect, it } from "vitest";
import {
  getBookBySlug,
  getBookEnvConfig,
  getBookPublicCatalog,
  getBookR2ObjectInfo,
  isValidBookDownloadFormat,
  isValidBookSlug,
  SPORTNOTES_BOOK_LIST,
} from "./books";
import { htmlToSpeechText } from "./speechText";

describe("SportNotes standalone PDF+EPUB book catalog & env config", () => {
  const keys = [
    "STRIPE_PRICE_BOOK_BIOLOGIA",
    "STRIPE_PRICE_BOOK_CHEMIA",
    "STRIPE_PRICE_BOOK_ANATOMIA",
    "BOOK_DOWNLOAD_URL_BIOLOGIA",
    "BOOK_DOWNLOAD_URL_CHEMIA",
    "BOOK_DOWNLOAD_URL_ANATOMIA",
    "BOOK_SAMPLE_PDF_BIOLOGIA",
    "BOOK_SAMPLE_EPUB_BIOLOGIA",
    "STRIPE_SECRET_KEY",
  ] as const;

  const saved = new Map<string, string | undefined>();
  for (const key of keys) saved.set(key, process.env[key]);

  afterEach(() => {
    for (const key of keys) {
      const prev = saved.get(key);
      if (prev === undefined) delete process.env[key];
      else process.env[key] = prev;
    }
  });

  it("exposes exact 49 / 49 / 99 PLN one-time book bundles with page counts and short aliases", () => {
    expect(SPORTNOTES_BOOK_LIST.map((b) => [b.slug, b.pricePln, b.pageCountLabel])).toEqual([
      ["ksiazka-biologia-matura", 49, "142 strony"],
      ["ksiazka-chemia-matura", 49, "175 stron"],
      ["ksiazka-anatomia", 99, "841 stron, Tomy 1–4"],
    ]);
    expect(isValidBookSlug("ksiazka-biologia-matura")).toBe(true);
    expect(isValidBookSlug("nonexistent")).toBe(false);
    expect(getBookBySlug("biologia")?.slug).toBe("ksiazka-biologia-matura");
    expect(getBookBySlug("chemia")?.slug).toBe("ksiazka-chemia-matura");
    expect(getBookBySlug("anatomia")?.unitAmountGrosze).toBe(9900);
    expect(getBookBySlug("invalid")).toBeUndefined();
  });

  it("validates download formats strictly and maps deterministic R2 object keys", () => {
    expect(isValidBookDownloadFormat("pdf")).toBe(true);
    expect(isValidBookDownloadFormat("epub")).toBe(true);
    expect(isValidBookDownloadFormat("zip")).toBe(false);

    const bio = getBookBySlug("biologia")!;
    expect(getBookR2ObjectInfo(bio, "pdf")).toEqual({
      key: "biologia/SportNotes_Biologia_Matura.pdf",
      filename: "SportNotes_Biologia_Matura.pdf",
    });
    expect(getBookR2ObjectInfo(bio, "epub")).toEqual({
      key: "biologia/SportNotes_Biologia_Audio_ElevenReader.epub",
      filename: "SportNotes_Biologia_Audio_ElevenReader.epub",
    });
  });

  it("falls back gracefully to null URLs and checkoutReady=false when env vars are unset", () => {
    for (const key of keys) delete process.env[key];

    const cfg = getBookEnvConfig("ksiazka-biologia-matura");
    expect(cfg).toEqual({
      stripePriceId: null,
      downloadUrl: null,
      samplePdfUrl: null,
      sampleEpubUrl: null,
    });

    const catalog = getBookPublicCatalog();
    expect(catalog).toHaveLength(3);
    expect(catalog.every((item) => item.checkoutReady === false)).toBe(true);
    expect(catalog.every((item) => item.samplePdfUrl === null)).toBe(true);
    expect(catalog.every((item) => item.sampleEpubUrl === null)).toBe(true);
  });

  it("reads Stripe Price IDs and only accepts https/http external sample URLs", () => {
    process.env.STRIPE_PRICE_BOOK_BIOLOGIA = " price_123 ";
    process.env.BOOK_DOWNLOAD_URL_BIOLOGIA = "https://cdn.sportnotes.online/bio.zip";
    process.env.BOOK_SAMPLE_PDF_BIOLOGIA = "https://pub-demo.r2.dev/samples/Sample_Biologia_Rozdzial_1.pdf";
    process.env.BOOK_SAMPLE_EPUB_BIOLOGIA = "javascript:alert(1)";
    process.env.STRIPE_SECRET_KEY = "sk_test_dummy";

    const cfg = getBookEnvConfig("ksiazka-biologia-matura");
    expect(cfg.stripePriceId).toBe("price_123");
    expect(cfg.downloadUrl).toBe("https://cdn.sportnotes.online/bio.zip");
    expect(cfg.samplePdfUrl).toBe(
      "https://pub-demo.r2.dev/samples/Sample_Biologia_Rozdzial_1.pdf",
    );
    expect(cfg.sampleEpubUrl).toBeNull();

    const catalog = getBookPublicCatalog();
    expect(catalog[0]?.checkoutReady).toBe(true);
  });

  it("cleans Markdown and chemistry arrows in speech text", () => {
    expect(
      htmlToSpeechText("## Reakcja\n<p><strong>CO2</strong> + H2O ⇌ H2CO3 → H+ w 25°C i `kod`</p>"),
    ).toBe("Reakcja\nCO2 + H2O w równowadze z H2CO3 daje H+ w 25 stopni Celsjusza i kod");
  });
});
