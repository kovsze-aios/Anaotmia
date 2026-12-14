import { afterEach, describe, expect, it, vi } from "vitest";
import { buildParentPaymentUrl, SPORTNOTES_PRODUCTS } from "./pricing";
import {
  calculateDiscountedAmountGrosze,
  evaluatePromoCodeRecord,
  formatPlnFromGrosze,
  parseDiscountPercent,
  PROMO_EXHAUSTED_MESSAGE,
  PROMO_INVALID_MESSAGE,
} from "./promo-codes";
import { createStripeCheckoutSession } from "./stripe";

describe("parseDiscountPercent", () => {
  it("parses integer, percentage string, comma decimal, and sheet fraction values", () => {
    expect(parseDiscountPercent(20)).toBe(20);
    expect(parseDiscountPercent("30%")).toBe(30);
    expect(parseDiscountPercent(" 30,5 % ")).toBe(30.5);
    expect(parseDiscountPercent(0.3)).toBe(30);
    expect(parseDiscountPercent("0,25")).toBe(25);
  });

  it("rejects out-of-range or malformed discount values", () => {
    expect(parseDiscountPercent(0)).toBeNull();
    expect(parseDiscountPercent(96)).toBeNull();
    expect(parseDiscountPercent(-10)).toBeNull();
    expect(parseDiscountPercent("")).toBeNull();
    expect(parseDiscountPercent(null)).toBeNull();
  });
});

describe("evaluatePromoCodeRecord", () => {
  it("normalizes lowercase/padded code and calculates grosze rounding", () => {
    const res = evaluatePromoCodeRecord(
      {
        kod: "  start20 ",
        znizka_procent: "20%",
        max_uzyc: 5,
        uzyto: 2,
        aktywny: " tak ",
      },
      24900,
    );

    expect(res).toEqual({
      valid: true,
      code: "START20",
      discountPercent: 20,
      originalAmountGrosze: 24900,
      finalAmountGrosze: 19920,
    });
    expect(formatPlnFromGrosze(19920)).toBe("199,20 zł");
    expect(formatPlnFromGrosze(24900)).toBe("249 zł");
  });

  it("handles Sheets fraction 0.3 as 30% discount", () => {
    const res = evaluatePromoCodeRecord(
      {
        kod: "DISCORD30",
        znizka_procent: 0.3,
        max_uzyc: 1,
        uzyto: 0,
        aktywny: "TAK",
      },
      15900,
    );

    expect(res).toEqual({
      valid: true,
      code: "DISCORD30",
      discountPercent: 30,
      originalAmountGrosze: 15900,
      finalAmountGrosze: 11130,
    });
  });

  it("treats blank max_uzyc as unlimited", () => {
    const res = evaluatePromoCodeRecord(
      {
        kod: "OPEN15",
        znizka_procent: 15,
        max_uzyc: "",
        uzyto: 99,
        aktywny: "TAK",
      },
      15900,
    );

    expect(res.valid).toBe(true);
    if (res.valid) {
      expect(res.finalAmountGrosze).toBe(13515);
    }
  });

  it("treats max_uzyc = 0 and uzyto >= max_uzyc as exhausted", () => {
    const zeroCap = evaluatePromoCodeRecord(
      {
        kod: "ZERO",
        znizka_procent: 20,
        max_uzyc: 0,
        uzyto: 0,
        aktywny: "TAK",
      },
      24900,
    );
    expect(zeroCap).toEqual({
      valid: false,
      reason: "EXHAUSTED",
      message: PROMO_EXHAUSTED_MESSAGE,
    });

    const reachedCap = evaluatePromoCodeRecord(
      {
        kod: "USEDUP",
        znizka_procent: 20,
        max_uzyc: 5,
        uzyto: 5,
        aktywny: "TAK",
      },
      24900,
    );
    expect(reachedCap).toEqual({
      valid: false,
      reason: "EXHAUSTED",
      message: PROMO_EXHAUSTED_MESSAGE,
    });
  });

  it("rejects inactive codes and missing records", () => {
    expect(
      evaluatePromoCodeRecord(
        {
          kod: "OFF20",
          znizka_procent: 20,
          max_uzyc: 5,
          uzyto: 0,
          aktywny: "NIE",
        },
        24900,
      ),
    ).toEqual({
      valid: false,
      reason: "INVALID",
      message: PROMO_INVALID_MESSAGE,
    });

    expect(evaluatePromoCodeRecord(null, 24900)).toEqual({
      valid: false,
      reason: "INVALID",
      message: PROMO_INVALID_MESSAGE,
    });
  });

  it("clamps final discounted price to Stripe minimum floor of 200 grosze", () => {
    expect(calculateDiscountedAmountGrosze(300, 95)).toBe(200);
    expect(calculateDiscountedAmountGrosze(15900, 20)).toBe(12720);
  });
});

describe("buildParentPaymentUrl & Stripe promo metadata", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("includes kod query parameter in parent payment URL when promoCode is set", () => {
    const url = buildParentPaymentUrl(
      "https://sportnotes.online",
      "pakiet-biologia-chemia",
      "uczen@sportnotes.online",
      "start20",
    );
    expect(url).toBe(
      "https://sportnotes.online/platnosc?product=pakiet-biologia-chemia&email=uczen%40sportnotes.online&kod=START20",
    );
  });

  it("passes discounted unit_amount and promo metadata to Stripe Checkout", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      text: async () =>
        JSON.stringify({
          id: "cs_live_promo_123",
          url: "https://checkout.stripe.com/c/pay/cs_live_promo_123",
        }),
    });
    vi.stubGlobal("fetch", fetchMock);

    await createStripeCheckoutSession({
      stripeSecretKey: "sk_test_dummy",
      product: SPORTNOTES_PRODUCTS["pakiet-biologia-chemia"],
      userId: "user_1",
      studentEmail: "uczen@sportnotes.online",
      origin: "https://sportnotes.online",
      promo: {
        code: "START20",
        discountPercent: 20,
        finalAmountGrosze: 19920,
      },
    });

    const [, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    const params = new URLSearchParams(String(init.body));
    expect(params.get("line_items[0][price_data][unit_amount]")).toBe("19920");
    expect(
      params.get("line_items[0][price_data][product_data][description]"),
    ).toContain("(Kod: START20 -20%)");
    expect(params.get("metadata[promoCode]")).toBe("START20");
    expect(params.get("metadata[discountPercent]")).toBe("20");
    expect(params.get("metadata[amount_pln]")).toBe("199.2");
  });
});
