import { NextResponse } from "next/server";
import {
  getSessionCookieOptions,
  readSessionFromCookies,
  SESSION_COOKIE_NAME,
} from "@/lib/auth";
import { getUserByEmail } from "@/lib/sheets-crm";
import { resolveActiveCoursesForUser } from "@/lib/entitlements";
import { getDiscordInviteUrl } from "@/lib/social";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const discordInviteUrl = getDiscordInviteUrl();
  const session = await readSessionFromCookies();
  if (!session) {
    return NextResponse.json(
      {
        user: null,
        activeCourses: [],
        interestedCourseSlugs: [],
        discordInviteUrl,
      },
      { status: 200 },
    );
  }

  try {
    const found = await getUserByEmail(session.email);
    if (!found.ok) {
      const res = NextResponse.json(
        {
          user: null,
          activeCourses: [],
          interestedCourseSlugs: [],
          discordInviteUrl,
        },
        { status: 200 },
      );
      res.cookies.set(SESSION_COOKIE_NAME, "", {
        ...getSessionCookieOptions(0),
        maxAge: 0,
      });
      return res;
    }

    return NextResponse.json(
      {
        user: {
          user_id: found.user.user_id,
          email: found.user.email,
          imie: found.user.imie,
          rola: found.user.rola,
          data_rejestracji: found.user.data_rejestracji,
        },
        activeCourses: resolveActiveCoursesForUser(
          found.user.email,
          found.user.activeCourses ?? [],
        ),
        interestedCourseSlugs: found.user.interestedCourseSlugs ?? [],
        discordInviteUrl,
      },
      { status: 200 },
    );
  } catch {
    return NextResponse.json(
      {
        user: {
          user_id: session.user_id,
          email: session.email,
          imie: session.imie,
          rola: session.rola,
          data_rejestracji: "",
        },
        activeCourses: resolveActiveCoursesForUser(session.email, []),
        interestedCourseSlugs: [],
        discordInviteUrl,
      },
      { status: 200 },
    );
  }
}
