import { NextResponse } from "next/server";
import { getProductBySlug } from "@/lib/pricing";
import {
  grantPurchase,
  incrementPromoCodeUsage,
  SheetsCrmError,
} from "@/lib/sheets-crm";
import { verifyStripeWebhookSignature } from "@/lib/stripe";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const webhookSecret =
    process.env.STRIPE_WEBHOOK_SECRET?.trim() ||
    (process.env.NODE_ENV !== "production" ? "whsec_dev_local_test_secret" : "");

  if (!webhookSecret) {
    return NextResponse.json(
      { error: "Brak konfiguracji STRIPE_WEBHOOK_SECRET." },
      { status: 503 },
    );
  }

  const rawBody = await req.text();
  const signatureHeader = req.headers.get("stripe-signature");

  if (!verifyStripeWebhookSignature(rawBody, signatureHeader, webhookSecret)) {
    return NextResponse.json(
      { error: "Nieprawidłowy podpis webhooka Stripe." },
      { status: 400 },
    );
  }

  let event: {
    type?: string;
    data?: {
      object?: {
        id?: string;
        payment_status?: string;
        amount_total?: number | null;
        customer_email?: string | null;
        customer_details?: { email?: string | null } | null;
        payment_method_types?: string[];
        metadata?: Record<string, string | undefined>;
      };
    };
  };

  try {
    event = JSON.parse(rawBody) as typeof event;
  } catch {
    return NextResponse.json(
      { error: "Nieprawidłowy JSON w zdarzeniu Stripe." },
      { status: 400 },
    );
  }

  const eventType = event.type;
  const sessionObj = event.data?.object;

  if (
    (eventType === "checkout.session.completed" &&
      sessionObj?.payment_status === "paid") ||
    eventType === "checkout.session.async_payment_succeeded"
  ) {
    const metadata = sessionObj?.metadata ?? {};
    const purchaseKind = String(metadata.purchase_kind ?? "").trim();
    const productSlug = String(metadata.product_slug ?? "").trim();

    if (purchaseKind === "book") {
      // One-time book downloads are verified directly against the paid Stripe
      // Checkout session via `/api/checkout/books/download`.
      return NextResponse.json({ received: true, kind: "book" }, { status: 200 });
    }

    const product = getProductBySlug(productSlug);
    const email = String(
      metadata.email ||
        sessionObj?.customer_email ||
        sessionObj?.customer_details?.email ||
        "",
    )
      .trim()
      .toLowerCase();
    const userId = String(metadata.user_id ?? "").trim();
    const stripeSessionId = String(sessionObj?.id ?? "").trim();

    if (product && email && stripeSessionId) {
      const kwotaPln =
        typeof sessionObj?.amount_total === "number" &&
        Number.isFinite(sessionObj.amount_total)
          ? Math.round(sessionObj.amount_total) / 100
          : product.pricePln;
      const metodaPlatnosci =
        Array.isArray(sessionObj?.payment_method_types) &&
        sessionObj.payment_method_types.length > 0
          ? sessionObj.payment_method_types.join(",")
          : "stripe";

      try {
        const grantResult = await grantPurchase({
          user_id: userId,
          email,
          product_slug: product.slug,
          kwota_pln: kwotaPln,
          metoda_platnosci: metodaPlatnosci,
          stripe_session_id: stripeSessionId,
        });

        const promoCode = String(metadata.promoCode ?? "")
          .trim()
          .toUpperCase();
        if (!grantResult.alreadyProcessed && promoCode) {
          try {
            await incrementPromoCodeUsage(promoCode);
          } catch (promoErr) {
            console.error(
              "Nie udało się zaktualizować licznika kodu rabatowego po płatności:",
              promoErr,
            );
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
          { error: "Błąd zapisu transakcji w bazie CRM." },
          { status: 502 },
        );
      }
    }
  }

  return NextResponse.json({ received: true }, { status: 200 });
}
