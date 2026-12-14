import { afterEach, describe, expect, it, vi } from "vitest";
import { SPORTNOTES_PRODUCTS } from "./pricing";
import {
  createStripeCheckoutSession,
  signStripeWebhookPayload,
  verifyStripeWebhookSignature,
} from "./stripe";

describe("Stripe webhook HMAC-SHA256 verification", () => {
  const secret = "whsec_unit_test_stripe_webhook_secret_12345";
  const payload = JSON.stringify({
    id: "evt_123",
    type: "checkout.session.completed",
    data: {
      object: {
        id: "cs_test_123",
        payment_status: "paid",
        amount_total: 24900,
        metadata: {
          user_id: "usr_1",
          email: "anna@example.com",
          product_slug: "pakiet-biologia-chemia",
        },
      },
    },
  });

  it("accepts valid signatures within timestamp tolerance", () => {
    const now = 1_750_000_100;
    const header = signStripeWebhookPayload(payload, secret, now - 30);

    expect(
      verifyStripeWebhookSignature(payload, header, secret, {
        nowSeconds: now,
      }),
    ).toBe(true);
  });

  it("rejects tampered bodies, wrong secrets, malformed headers, and stale timestamps", () => {
    const now = 1_750_000_500;
    const header = signStripeWebhookPayload(payload, secret, now - 10);

    expect(
      verifyStripeWebhookSignature(`${payload} `, header, secret, {
        nowSeconds: now,
      }),
    ).toBe(false);

    expect(
      verifyStripeWebhookSignature(payload, header, "whsec_wrong", {
        nowSeconds: now,
      }),
    ).toBe(false);

    expect(
      verifyStripeWebhookSignature(payload, "t=123,v1=deadbeef", secret, {
        nowSeconds: now,
      }),
    ).toBe(false);

    const staleHeader = signStripeWebhookPayload(payload, secret, now - 301);
    expect(
      verifyStripeWebhookSignature(payload, staleHeader, secret, {
        nowSeconds: now,
        toleranceSeconds: 300,
      }),
    ).toBe(false);
  });
});

describe("Stripe Checkout Session creation", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("omits payment_method_types and automatic_payment_methods so Live Dashboard methods apply", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      text: async () =>
        JSON.stringify({
          id: "cs_live_test_123",
          url: "https://checkout.stripe.com/c/pay/cs_live_test_123",
        }),
    });
    vi.stubGlobal("fetch", fetchMock);

    const session = await createStripeCheckoutSession({
      stripeSecretKey: "sk_test_dummy",
      product: SPORTNOTES_PRODUCTS["pakiet-biologia-chemia"],
      userId: "user_123",
      studentEmail: "uczen@sportnotes.online",
      origin: "https://sportnotes.online/",
    });

    expect(session).toEqual({
      id: "cs_live_test_123",
      url: "https://checkout.stripe.com/c/pay/cs_live_test_123",
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe("https://api.stripe.com/v1/checkout/sessions");
    expect(init.method).toBe("POST");

    const params = new URLSearchParams(String(init.body));
    expect(params.get("mode")).toBe("payment");
    expect(params.get("locale")).toBe("pl");
    expect(params.get("customer_email")).toBe("uczen@sportnotes.online");
    expect(params.get("line_items[0][price_data][currency]")).toBe("pln");
    expect(params.get("line_items[0][price_data][unit_amount]")).toBe("24900");

    for (const key of params.keys()) {
      expect(key.startsWith("payment_method_types")).toBe(false);
      expect(key.startsWith("automatic_payment_methods")).toBe(false);
    }
  });
});
