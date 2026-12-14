import { NextResponse } from "next/server";
import { resolveInterestTarget } from "@/data/waitlist-items";
import { readSessionFromCookies } from "@/lib/auth";
import {
  getCourseInterestCounts,
  getUserByEmail,
  SheetsCrmError,
  toggleCourseInterest,
} from "@/lib/sheets-crm";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  let counts: Record<string, number> = {};
  try {
    const countsRes = await getCourseInterestCounts();
    counts = countsRes.counts;
  } catch (err) {
    if (!(err instanceof SheetsCrmError && err.statusCode === 503)) {
      return NextResponse.json(
        { error: "Nie udało się pobrać statystyk kursów." },
        { status: 502 },
      );
    }
  }

  let interestedCourseSlugs: string[] = [];
  const session = await readSessionFromCookies();
  if (session) {
    try {
      const found = await getUserByEmail(session.email);
      if (found.ok) {
        interestedCourseSlugs = found.user.interestedCourseSlugs ?? [];
      }
    } catch {
      // Non-fatal fallback for authenticated read
    }
  }

  return NextResponse.json({ counts, interestedCourseSlugs }, { status: 200 });
}

export async function POST(req: Request) {
  const session = await readSessionFromCookies();
  if (!session) {
    return NextResponse.json(
      { error: "Zaloguj się, aby zgłosić zainteresowanie kursem." },
      { status: 401 },
    );
  }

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

  const courseSlug = String(body.courseSlug ?? "").trim();
  const knownTarget = courseSlug ? resolveInterestTarget(courseSlug) : undefined;
  if (!courseSlug || !knownTarget) {
    return NextResponse.json({ error: "Nieznany kurs." }, { status: 400 });
  }

  const rawTitle =
    typeof body.courseTitle === "string" ? body.courseTitle.trim() : "";
  const courseTitle = (rawTitle || knownTarget.title).slice(0, 160);
  const mode = body.mode === "ensure" ? "ensure" : "toggle";

  try {
    const result = await toggleCourseInterest({
      user_id: session.user_id,
      email: session.email,
      course_slug: courseSlug,
      course_title: courseTitle,
      mode,
    });

    return NextResponse.json(
      {
        interested: result.interested,
        courseSlug: result.courseSlug,
        counts: result.counts,
        interestedCourseSlugs: result.interestedCourseSlugs,
      },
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
      { error: "Nie udało się zapisać zainteresowania kursem." },
      { status: 500 },
    );
  }
}
