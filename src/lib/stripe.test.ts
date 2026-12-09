import { describe, expect, it } from "vitest";
import {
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
