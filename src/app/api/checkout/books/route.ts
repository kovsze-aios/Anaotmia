import { NextResponse } from "next/server";
import { getBookBySlug, getBookEnvConfig } from "@/lib/books";
import { getSupportEmail } from "@/lib/social";
import { createBookCheckoutSession } from "@/lib/stripe";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    const raw = await req.json();
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
      return NextResponse.json(
        { error: "Nieprawidłowe dane żądania." },
        { status: 400 },
      );
    }
    body = raw as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { error: "Nieprawidłowy format JSON." },
      { status: 400 },
    );
  }

  const bookSlug = String(body.bookSlug ?? "").trim();
  const book = getBookBySlug(bookSlug);
  if (!book) {
    return NextResponse.json(
      { error: "Nieprawidłowy podręcznik." },
      { status: 400 },
    );
  }

  const rawEmail =
    typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (rawEmail && !EMAIL_RE.test(rawEmail)) {
    return NextResponse.json(
      { error: "Podaj poprawny adres e-mail do wysyłki paragonu." },
      { status: 400 },
    );
  }

  const stripeSecretKey = process.env.STRIPE_SECRET_KEY?.trim() ?? "";
  if (!stripeSecretKey) {
    return NextResponse.json(
      {
        error:
          "Sprzedaż online podręczników PDF + EPUB jest w trakcie finalnej aktywacji. Napisz do nas, aby otrzymać wczesny dostęp.",
        supportEmail: getSupportEmail(),
      },
      { status: 503 },
    );
  }

  const envConfig = getBookEnvConfig(book.slug);
  const origin =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    new URL(req.url).origin ||
    "https://sportnotes.online";

  try {
    const session = await createBookCheckoutSession({
      stripeSecretKey,
      book,
      origin,
      stripePriceId: envConfig.stripePriceId,
      customerEmail: rawEmail || null,
    });
    return NextResponse.json({ url: session.url, id: session.id });
  } catch (err) {
    const message =
      err instanceof Error
        ? err.message
        : "Nie udało się uruchomić płatności Stripe.";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
