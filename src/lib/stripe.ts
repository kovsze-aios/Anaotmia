import { createHmac, timingSafeEqual } from "node:crypto";
import type { SportNotesProduct } from "./pricing";

export function verifyStripeWebhookSignature(
  rawBody: string,
  signatureHeader: string | null | undefined,
  webhookSecret: string,
  options?: { nowSeconds?: number; toleranceSeconds?: number },
): boolean {
  if (!signatureHeader || !webhookSecret) {
    return false;
  }

  let timestamp = 0;
  const signatures: string[] = [];

  for (const part of signatureHeader.split(",")) {
    const eqIdx = part.indexOf("=");
    if (eqIdx <= 0) continue;
    const key = part.slice(0, eqIdx).trim();
    const val = part.slice(eqIdx + 1).trim();
    if (key === "t") {
      const parsed = Number.parseInt(val, 10);
      if (Number.isFinite(parsed) && parsed > 0) {
        timestamp = parsed;
      }
    } else if (key === "v1" && /^[0-9a-f]+$/i.test(val)) {
      signatures.push(val);
    }
  }

  if (!timestamp || signatures.length === 0) {
    return false;
  }

  const nowSeconds = options?.nowSeconds ?? Math.floor(Date.now() / 1000);
  const toleranceSeconds = options?.toleranceSeconds ?? 300;
  if (Math.abs(nowSeconds - timestamp) > toleranceSeconds) {
    return false;
  }

  const expected = createHmac("sha256", webhookSecret)
    .update(`${timestamp}.${rawBody}`, "utf8")
    .digest();

  for (const sigHex of signatures) {
    const candidate = Buffer.from(sigHex, "hex");
    if (
      candidate.length === expected.length &&
      timingSafeEqual(expected, candidate)
    ) {
      return true;
    }
  }

  return false;
}

export function signStripeWebhookPayload(
  rawBody: string,
  webhookSecret: string,
  timestampSeconds = Math.floor(Date.now() / 1000),
): string {
  const sig = createHmac("sha256", webhookSecret)
    .update(`${timestampSeconds}.${rawBody}`, "utf8")
    .digest("hex");
  return `t=${timestampSeconds},v1=${sig}`;
}

export async function createStripeCheckoutSession(params: {
  stripeSecretKey: string;
  product: SportNotesProduct;
  userId: string;
  studentEmail: string;
  origin: string;
}): Promise<{ id: string; url: string }> {
  const cleanOrigin = params.origin.replace(/\/$/, "");
  const form = new URLSearchParams();
  form.set("mode", "payment");
  form.set("locale", "pl");
  form.set("customer_email", params.studentEmail);
  form.set("payment_method_types[0]", "blik");
  form.set("payment_method_types[1]", "p24");
  form.set("payment_method_types[2]", "card");
  form.set("line_items[0][quantity]", "1");
  form.set("line_items[0][price_data][currency]", "pln");
  form.set(
    "line_items[0][price_data][unit_amount]",
    String(params.product.unitAmountGrosze),
  );
  form.set("line_items[0][price_data][product_data][name]", params.product.title);
  form.set(
    "line_items[0][price_data][product_data][description]",
    params.product.subtitle,
  );
  form.set("metadata[user_id]", params.userId);
  form.set("metadata[email]", params.studentEmail);
  form.set("metadata[product_slug]", params.product.slug);
  form.set("metadata[amount_pln]", String(params.product.pricePln));
  form.set(
    "success_url",
    `${cleanOrigin}/platnosc/sukces?session_id={CHECKOUT_SESSION_ID}&product=${encodeURIComponent(params.product.slug)}`,
  );
  form.set(
    "cancel_url",
    `${cleanOrigin}/platnosc?product=${encodeURIComponent(params.product.slug)}&canceled=1`,
  );

  const res = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${params.stripeSecretKey}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: form.toString(),
    cache: "no-store",
  });

  const rawText = await res.text();
  let data: Record<string, unknown> = {};
  try {
    data = JSON.parse(rawText) as Record<string, unknown>;
  } catch {
    throw new Error(`Stripe zwrócił nieprawidłową odpowiedź (HTTP ${res.status}).`);
  }

  if (!res.ok) {
    const errObj = data.error as { message?: string } | undefined;
    throw new Error(
      errObj?.message || `Błąd Stripe Checkout (HTTP ${res.status}).`,
    );
  }

  const id = typeof data.id === "string" ? data.id : "";
  const url = typeof data.url === "string" ? data.url : "";
  if (!id || !url) {
    throw new Error("Brak adresu URL sesji płatności Stripe.");
  }

  return { id, url };
}
