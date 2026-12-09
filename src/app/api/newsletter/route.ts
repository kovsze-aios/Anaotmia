import { NextResponse } from "next/server";
import { SheetsCrmError, subscribeNewsletter } from "@/lib/sheets-crm";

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

  const email = String(body.email ?? "").trim().toLowerCase();
  const imie = typeof body.imie === "string" ? body.imie.trim().slice(0, 60) : "";
  const zrodlo =
    typeof body.zrodlo === "string" && body.zrodlo.trim()
      ? body.zrodlo.trim().slice(0, 80)
      : "strona";
  const lead_magnet =
    typeof body.lead_magnet === "string" && body.lead_magnet.trim()
      ? body.lead_magnet.trim().slice(0, 120)
      : undefined;

  if (!EMAIL_RE.test(email) || email.length > 180) {
    return NextResponse.json(
      { error: "Podaj poprawny adres e-mail." },
      { status: 400 },
    );
  }

  try {
    const result = await subscribeNewsletter({
      email,
      imie,
      zrodlo,
      lead_magnet,
    });
    return NextResponse.json(
      { ok: true, alreadySubscribed: result.alreadySubscribed },
      { status: 200 },
    );
  } catch (err) {
    if (err instanceof SheetsCrmError) {
      return NextResponse.json(
        { error: err.message },
        { status: err.statusCode },
      );
    }
    return NextResponse.json(
      { error: "Nie udało się zapisać do newslettera." },
      { status: 500 },
    );
  }
}
