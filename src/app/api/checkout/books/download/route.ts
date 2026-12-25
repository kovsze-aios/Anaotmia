import { NextResponse } from "next/server";
import {
  getBookBySlug,
  getBookEnvConfig,
  getBookR2ObjectInfo,
  isValidBookDownloadFormat,
} from "@/lib/books";
import { getR2Config, presignR2GetUrl } from "@/lib/r2Signer";
import { retrieveStripeCheckoutSession } from "@/lib/stripe";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const rawBook = String(
    searchParams.get("book") ?? searchParams.get("product") ?? "",
  ).trim();
  const rawFormat = String(searchParams.get("format") ?? "pdf")
    .trim()
    .toLowerCase();
  const sessionId = String(searchParams.get("session_id") ?? "").trim();

  const book = getBookBySlug(rawBook);
  if (!book) {
    return NextResponse.json({ error: "Nieznany podręcznik." }, { status: 400 });
  }

  if (!isValidBookDownloadFormat(rawFormat)) {
    return NextResponse.json(
      { error: "Nieprawidłowy format pliku (dozwolone: pdf lub epub)." },
      { status: 400 },
    );
  }

  const stripeSecretKey = process.env.STRIPE_SECRET_KEY?.trim() ?? "";
  if (!stripeSecretKey || !sessionId) {
    return NextResponse.json(
      { error: "Brak aktywnej sesji płatności do weryfikacji." },
      { status: 401 },
    );
  }

  const session = await retrieveStripeCheckoutSession({
    stripeSecretKey,
    sessionId,
  });
  if (
    !session ||
    session.payment_status !== "paid" ||
    session.metadata?.product_slug !== book.slug
  ) {
    return NextResponse.json(
      { error: "Nie potwierdzono opłaconego zamówienia dla tego pliku." },
      { status: 403 },
    );
  }

  const r2Config = getR2Config();
  if (r2Config) {
    const obj = getBookR2ObjectInfo(book, rawFormat);
    const signedUrl = presignR2GetUrl({
      config: r2Config,
      key: obj.key,
      downloadFilename: obj.filename,
      expiresInSeconds: 900,
    });
    return NextResponse.redirect(signedUrl, 302);
  }

  const envConfig = getBookEnvConfig(book.slug);
  if (!envConfig.downloadUrl) {
    return NextResponse.json(
      {
        error:
          "Magazyn plików nie został jeszcze skonfigurowany po stronie serwera. Skontaktuj się z nami, a prześlemy paczkę PDF + EPUB.",
      },
      { status: 503 },
    );
  }

  return NextResponse.redirect(envConfig.downloadUrl, 302);
}
