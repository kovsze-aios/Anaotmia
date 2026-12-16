import { NextResponse } from "next/server";
import {
  createSessionToken,
  getSessionCookieOptions,
  hashPassword,
  SESSION_COOKIE_NAME,
} from "@/lib/auth";
import { registerUser, SheetsCrmError } from "@/lib/sheets-crm";
import { resolveActiveCoursesForUser } from "@/lib/entitlements";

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

  const imie = String(body.imie ?? "").trim();
  const email = String(body.email ?? "").trim().toLowerCase();
  const password = typeof body.password === "string" ? body.password : "";
  const newsletterOptIn =
    typeof body.newsletterOptIn === "boolean" ? body.newsletterOptIn : true;
  const rawZrodlo = typeof body.zrodlo === "string" ? body.zrodlo.trim() : "";
  const zrodlo = rawZrodlo ? rawZrodlo.slice(0, 80) : "rejestracja";

  if (imie.length < 2 || imie.length > 60) {
    return NextResponse.json(
      { error: "Podaj imię (od 2 do 60 znaków)." },
      { status: 400 },
    );
  }
  if (!EMAIL_RE.test(email) || email.length > 180) {
    return NextResponse.json(
      { error: "Podaj poprawny adres e-mail." },
      { status: 400 },
    );
  }
  if (password.length < 8 || password.length > 128) {
    return NextResponse.json(
      { error: "Hasło musi mieć od 8 do 128 znaków." },
      { status: 400 },
    );
  }

  try {
    const password_hash = hashPassword(password);
    const result = await registerUser({
      email,
      imie,
      password_hash,
      newsletterOptIn,
      zrodlo,
    });

    if (!result.ok) {
      return NextResponse.json(
        { error: "Ten adres e-mail ma już konto — zaloguj się." },
        { status: 409 },
      );
    }

    const user = {
      user_id: result.user.user_id,
      email: result.user.email,
      imie: result.user.imie,
      rola: result.user.rola,
      data_rejestracji: result.user.data_rejestracji,
    };

    const token = createSessionToken(user);
    const res = NextResponse.json(
      {
        user,
        activeCourses: resolveActiveCoursesForUser(result.user.email, []),
        interestedCourseSlugs: [] as string[],
      },
      { status: 201 },
    );
    res.cookies.set(SESSION_COOKIE_NAME, token, getSessionCookieOptions());
    return res;
  } catch (err) {
    if (err instanceof SheetsCrmError) {
      return NextResponse.json(
        { error: err.message },
        { status: err.statusCode },
      );
    }
    return NextResponse.json(
      { error: "Wystąpił błąd podczas tworzenia konta." },
      { status: 500 },
    );
  }
}
