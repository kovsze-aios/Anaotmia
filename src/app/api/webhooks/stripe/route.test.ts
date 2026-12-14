import { beforeEach, describe, expect, it, vi } from "vitest";
import { signStripeWebhookPayload } from "@/lib/stripe";

const { grantPurchaseMock, incrementPromoCodeUsageMock } = vi.hoisted(() => ({
  grantPurchaseMock: vi.fn(),
  incrementPromoCodeUsageMock: vi.fn(),
}));

vi.mock("@/lib/sheets-crm", () => ({
  SheetsCrmError: class SheetsCrmError extends Error {
    readonly statusCode: number;
    constructor(message: string, statusCode = 502) {
      super(message);
      this.name = "SheetsCrmError";
      this.statusCode = statusCode;
    }
  },
  grantPurchase: grantPurchaseMock,
  incrementPromoCodeUsage: incrementPromoCodeUsageMock,
}));

import { POST } from "./route";

describe("POST /api/webhooks/stripe idempotent promo increment", () => {
  const secret = "whsec_dev_local_test_secret";

  beforeEach(() => {
    vi.clearAllMocks();
  });

  function buildSignedRequest(eventType: string, sessionId: string, promoCode?: string) {
    const rawBody = JSON.stringify({
      id: `evt_${eventType}_${Math.random()}`,
      type: eventType,
      data: {
        object: {
          id: sessionId,
          payment_status: "paid",
          amount_total: 19920,
          customer_email: "uczen@sportnotes.online",
          payment_method_types: ["blik"],
          metadata: {
            user_id: "usr_123",
            email: "uczen@sportnotes.online",
            product_slug: "pakiet-biologia-chemia",
            ...(promoCode ? { promoCode, discountPercent: "20" } : {}),
          },
        },
      },
    });

    const sig = signStripeWebhookPayload(rawBody, secret);
    return new Request("https://sportnotes.online/api/webhooks/stripe", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "stripe-signature": sig,
      },
      body: rawBody,
    });
  }

  it("increments promo uzyto strictly once per session across duplicate retries and secondary events", async () => {
    grantPurchaseMock
      .mockResolvedValueOnce({
        ok: true,
        alreadyProcessed: false,
        unlockedCourses: ["matura-biologia-rozszerzona", "matura-chemia-rozszerzona"],
        activeCourses: ["matura-biologia-rozszerzona", "matura-chemia-rozszerzona"],
      })
      .mockResolvedValue({
        ok: true,
        alreadyProcessed: true,
        unlockedCourses: ["matura-biologia-rozszerzona", "matura-chemia-rozszerzona"],
        activeCourses: ["matura-biologia-rozszerzona", "matura-chemia-rozszerzona"],
      });

    incrementPromoCodeUsageMock.mockResolvedValue({
      ok: true,
      updated: true,
      code: "START20",
      uzyto: 1,
    });

    const res1 = await POST(
      buildSignedRequest("checkout.session.completed", "cs_test_promo_123", "START20"),
    );
    const res2 = await POST(
      buildSignedRequest("checkout.session.completed", "cs_test_promo_123", "START20"),
    );
    const res3 = await POST(
      buildSignedRequest(
        "checkout.session.async_payment_succeeded",
        "cs_test_promo_123",
        "START20",
      ),
    );

    expect(res1.status).toBe(200);
    expect(res2.status).toBe(200);
    expect(res3.status).toBe(200);
    expect(grantPurchaseMock).toHaveBeenCalledTimes(3);
    expect(grantPurchaseMock).toHaveBeenNthCalledWith(
      1,
      expect.objectContaining({
        kwota_pln: 199.2,
        stripe_session_id: "cs_test_promo_123",
      }),
    );
    expect(incrementPromoCodeUsageMock).toHaveBeenCalledTimes(1);
    expect(incrementPromoCodeUsageMock).toHaveBeenCalledWith("START20");
  });

  it("does not increment promo usage when no promoCode is present in metadata", async () => {
    grantPurchaseMock.mockResolvedValueOnce({
      ok: true,
      alreadyProcessed: false,
      unlockedCourses: ["matura-biologia-rozszerzona"],
      activeCourses: ["matura-biologia-rozszerzona"],
    });

    const res = await POST(
      buildSignedRequest("checkout.session.completed", "cs_test_no_promo_456"),
    );

    expect(res.status).toBe(200);
    expect(grantPurchaseMock).toHaveBeenCalledTimes(1);
    expect(incrementPromoCodeUsageMock).not.toHaveBeenCalled();
  });
});
