import { NextResponse } from "next/server";
import { readSessionFromCookies } from "@/lib/auth";
import { getProductBySlug } from "@/lib/pricing";
import { validatePromoCodeForProduct } from "@/lib/promo-codes";
import { getUserByEmail, SheetsCrmError } from "@/lib/sheets-crm";
import { getDiscordInviteUrl, getSupportEmail } from "@/lib/social";
import {
  createStripeCheckoutSession,
  type StripeCheckoutPromo,
} from "@/lib/stripe";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function resolveExternalCheckoutUrl(productSlug: string): string | null {
  const map: Record<string, string | undefined> = {
    "pakiet-biologia-chemia": process.env.CHECKOUT_URL_BUNDLE,
    "matura-biologia-rozszerzona": process.env.CHECKOUT_URL_BIO,
    "matura-chemia-rozszerzona": process.env.CHECKOUT_URL_CHEM,
  };
  const candidate = map[productSlug]?.trim();
  return candidate ? candidate : null;
}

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

  const productSlug = String(body.productSlug ?? "").trim();
  const product = getProductBySlug(productSlug);
  if (!product) {
    return NextResponse.json(
      { error: "Nieprawidłowy produkt." },
      { status: 400 },
    );
  }

  if (body.consentDigitalContent !== true) {
    return NextResponse.json(
      {
        error:
          "Zaakceptuj Regulamin oraz zgodę na natychmiastowe dostarczenie treści cyfrowych przed przejściem do płatności.",
      },
      { status: 400 },
    );
  }

  const rawBuyerEmail =
    typeof body.buyerEmail === "string"
      ? body.buyerEmail.trim().toLowerCase()
      : "";

  let targetUserId = "";
  let targetEmail = "";

  try {
    if (rawBuyerEmail) {
      if (!EMAIL_RE.test(rawBuyerEmail)) {
        return NextResponse.json(
          { error: "Podaj poprawny adres e-mail konta ucznia." },
          { status: 400 },
        );
      }
      const found = await getUserByEmail(rawBuyerEmail);
      if (!found.ok) {
        return NextResponse.json(
          {
            error:
              "Nie znaleziono konta ucznia dla podanego adresu e-mail. Najpierw załóż darmowe konto ucznia na SportNotes.",
          },
          { status: 404 },
        );
      }
      targetUserId = found.user.user_id;
      targetEmail = found.user.email;
    } else {
      const session = await readSessionFromCookies();
      if (!session) {
        return NextResponse.json(
          {
            error:
              "Zaloguj się na konto ucznia lub podaj adres e-mail konta, na które ma zostać przypisany dostęp.",
          },
          { status: 401 },
        );
      }
      try {
        const found = await getUserByEmail(session.email);
        if (!found.ok) {
          return NextResponse.json(
            {
              error:
                "Sesja wygasła lub konto nie istnieje. Zaloguj się ponownie.",
            },
            { status: 401 },
          );
        }
        targetUserId = found.user.user_id;
        targetEmail = found.user.email;
      } catch (err) {
        if (err instanceof SheetsCrmError && err.statusCode === 503) {
          throw err;
        }
        targetUserId = session.user_id;
        targetEmail = session.email;
      }
    }
  } catch (err) {
    if (err instanceof SheetsCrmError) {
      return NextResponse.json(
        { error: err.message },
        { status: err.statusCode },
      );
    }
    return NextResponse.json(
      { error: "Nie udało się zweryfikować konta ucznia." },
      { status: 500 },
    );
  }

  const rawPromoCode =
    typeof body.promoCode === "string" ? body.promoCode.trim() : "";

  let validatedPromo: StripeCheckoutPromo | undefined;
  if (rawPromoCode) {
    try {
      const promoResult = await validatePromoCodeForProduct(
        rawPromoCode,
        product.slug,
      );
      if (!promoResult.valid) {
        return NextResponse.json(
          { error: promoResult.message },
          { status: 400 },
        );
      }
      validatedPromo = {
        code: promoResult.code,
        discountPercent: promoResult.discountPercent,
        finalAmountGrosze: promoResult.finalAmountGrosze,
      };
    } catch (err) {
      if (err instanceof SheetsCrmError) {
        return NextResponse.json(
          { error: err.message },
          { status: err.statusCode },
        );
      }
      return NextResponse.json(
        { error: "Nie udało się zweryfikować kodu rabatowego." },
        { status: 502 },
      );
    }
  }

  const siteOrigin =
    process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "") ||
    new URL(req.url).origin;

  const stripeSecretKey = process.env.STRIPE_SECRET_KEY?.trim();
  if (stripeSecretKey) {
    try {
      const session = await createStripeCheckoutSession({
        stripeSecretKey,
        product,
        userId: targetUserId,
        studentEmail: targetEmail,
        origin: siteOrigin,
        promo: validatedPromo,
      });
      return NextResponse.json(
        { ok: true, mode: "stripe", url: session.url },
        { status: 200 },
      );
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "Nie udało się utworzyć sesji płatności Stripe.";
      return NextResponse.json({ error: msg }, { status: 502 });
    }
  }

  const externalUrl = resolveExternalCheckoutUrl(product.slug);
  if (externalUrl) {
    return NextResponse.json(
      { ok: true, mode: "external", url: externalUrl },
      { status: 200 },
    );
  }

  return NextResponse.json(
    {
      ok: true,
      mode: "manual_pending",
      supportEmail: getSupportEmail(),
      discordInviteUrl: getDiscordInviteUrl(),
      message:
        "Płatności automatyczne BLIK, Apple Pay, Google Pay i Karta są w trakcie aktywacji bramki. Napisz na nasz e-mail lub Discorda, aby odebrać dostęp od ręki.",
    },
    { status: 200 },
  );
}
