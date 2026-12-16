import { NextResponse } from "next/server";
import {
  createSessionToken,
  getSessionCookieOptions,
  SESSION_COOKIE_NAME,
  verifyPassword,
} from "@/lib/auth";
import {
  getUserByEmail,
  SheetsCrmError,
  updateLastLogin,
} from "@/lib/sheets-crm";
import { resolveActiveCoursesForUser } from "@/lib/entitlements";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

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
  const password = typeof body.password === "string" ? body.password : "";

  if (!email || !password) {
    return NextResponse.json(
      { error: "Podaj adres e-mail i hasło." },
      { status: 400 },
    );
  }

  try {
    const found = await getUserByEmail(email);
    if (!found.ok || !verifyPassword(password, found.user.password_hash)) {
      return NextResponse.json(
        { error: "Nieprawidłowy adres e-mail lub hasło." },
        { status: 401 },
      );
    }

    try {
      await updateLastLogin(email);
    } catch {
      // Updating last login timestamp must never block a valid sign-in.
    }

    const user = {
      user_id: found.user.user_id,
      email: found.user.email,
      imie: found.user.imie,
      rola: found.user.rola,
      data_rejestracji: found.user.data_rejestracji,
    };

    const token = createSessionToken(user);
    const res = NextResponse.json(
      {
        user,
        activeCourses: resolveActiveCoursesForUser(
          found.user.email,
          found.user.activeCourses ?? [],
        ),
        interestedCourseSlugs: found.user.interestedCourseSlugs ?? [],
      },
      { status: 200 },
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
      { error: "Wystąpił błąd podczas logowania." },
      { status: 500 },
    );
  }
}
