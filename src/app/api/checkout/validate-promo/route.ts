import { NextResponse } from "next/server";
import { getProductBySlug } from "@/lib/pricing";
import {
  PROMO_INVALID_MESSAGE,
  validatePromoCodeForProduct,
} from "@/lib/promo-codes";
import { SheetsCrmError } from "@/lib/sheets-crm";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    const raw = await req.json();
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
      return NextResponse.json(
        { valid: false, message: "Nieprawidłowe dane żądania." },
        { status: 400 },
      );
    }
    body = raw as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { valid: false, message: "Nieprawidłowy format JSON." },
      { status: 400 },
    );
  }

  const planId = String(body.planId ?? body.productSlug ?? "").trim();
  const product = getProductBySlug(planId);
  if (!product) {
    return NextResponse.json(
      { valid: false, message: "Nieprawidłowy plan lub produkt." },
      { status: 400 },
    );
  }

  const rawCode = typeof body.code === "string" ? body.code : "";
  if (!rawCode.trim()) {
    return NextResponse.json(
      { valid: false, message: PROMO_INVALID_MESSAGE },
      { status: 200 },
    );
  }

  try {
    const result = await validatePromoCodeForProduct(rawCode, product.slug);
    if (!result.valid) {
      return NextResponse.json(
        { valid: false, message: result.message },
        { status: 200 },
      );
    }

    return NextResponse.json(
      {
        valid: true,
        code: result.code,
        discountPercent: result.discountPercent,
        originalAmountGrosze: result.originalAmountGrosze,
        finalAmountGrosze: result.finalAmountGrosze,
      },
      { status: 200 },
    );
  } catch (err) {
    if (err instanceof SheetsCrmError) {
      return NextResponse.json(
        { valid: false, message: err.message },
        { status: err.statusCode },
      );
    }
    return NextResponse.json(
      { valid: false, message: "Nie udało się sprawdzić kodu rabatowego." },
      { status: 502 },
    );
  }
}
