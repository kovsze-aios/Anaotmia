import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { SheetsCrmError } from "./sheets-crm";

export const SESSION_COOKIE_NAME = "sportnotes_session";
export const SESSION_TTL_SECONDS = 60 * 60 * 24 * 30;

const DEV_FALLBACK_AUTH_SECRET =
  "sportnotes-dev-only-local-auth-secret-do-not-use-in-prod";

export interface SessionPayload {
  user_id: string;
  email: string;
  imie: string;
  rola: string;
  iat: number;
  exp: number;
}

export interface SessionUserInput {
  user_id: string;
  email: string;
  imie: string;
  rola: string;
}

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  if (typeof password !== "string" || typeof stored !== "string") {
    return false;
  }
  const parts = stored.split(":");
  if (parts.length !== 2) {
    return false;
  }
  const [salt, storedHex] = parts;
  if (!salt || !storedHex || !/^[0-9a-f]+$/i.test(storedHex)) {
    return false;
  }
  try {
    const storedBuf = Buffer.from(storedHex, "hex");
    if (storedBuf.length !== 64) {
      return false;
    }
    const derived = scryptSync(password, salt, 64);
    if (derived.length !== storedBuf.length) {
      return false;
    }
    return timingSafeEqual(derived, storedBuf);
  } catch {
    return false;
  }
}

function resolveAuthSecret(overrideSecret?: string): string {
  const candidate = (overrideSecret ?? process.env.AUTH_SECRET)?.trim();
  if (candidate) {
    return candidate;
  }
  if (process.env.NODE_ENV === "production") {
    throw new SheetsCrmError(
      "Brak konfiguracji AUTH_SECRET na serwerze.",
      503,
    );
  }
  return DEV_FALLBACK_AUTH_SECRET;
}

export function createSessionToken(
  user: SessionUserInput,
  options?: { nowSeconds?: number; ttlSeconds?: number; secret?: string },
): string {
  const secret = resolveAuthSecret(options?.secret);
  const iat = options?.nowSeconds ?? Math.floor(Date.now() / 1000);
  const exp = iat + (options?.ttlSeconds ?? SESSION_TTL_SECONDS);

  const payload: SessionPayload = {
    user_id: user.user_id,
    email: user.email,
    imie: user.imie,
    rola: user.rola,
    iat,
    exp,
  };

  const encodedPayload = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url",
  );
  const sig = createHmac("sha256", secret)
    .update(encodedPayload)
    .digest("base64url");

  return `${encodedPayload}.${sig}`;
}

export function verifySessionToken(
  token: string | undefined | null,
  options?: { nowSeconds?: number; secret?: string },
): SessionPayload | null {
  if (!token || typeof token !== "string") {
    return null;
  }
  const dotIdx = token.indexOf(".");
  if (dotIdx <= 0 || dotIdx !== token.lastIndexOf(".")) {
    return null;
  }
  const encodedPayload = token.slice(0, dotIdx);
  const encodedSig = token.slice(dotIdx + 1);
  if (!encodedPayload || !encodedSig) {
    return null;
  }

  let secret: string;
  try {
    secret = resolveAuthSecret(options?.secret);
  } catch {
    return null;
  }

  try {
    const expectedSig = createHmac("sha256", secret)
      .update(encodedPayload)
      .digest();
    const actualSig = Buffer.from(encodedSig, "base64url");
    if (expectedSig.length !== actualSig.length) {
      return null;
    }
    if (!timingSafeEqual(expectedSig, actualSig)) {
      return null;
    }

    const decoded = JSON.parse(
      Buffer.from(encodedPayload, "base64url").toString("utf8"),
    ) as Partial<SessionPayload>;

    if (
      !decoded ||
      typeof decoded.user_id !== "string" ||
      typeof decoded.email !== "string" ||
      typeof decoded.imie !== "string" ||
      typeof decoded.rola !== "string" ||
      typeof decoded.iat !== "number" ||
      typeof decoded.exp !== "number"
    ) {
      return null;
    }

    const now = options?.nowSeconds ?? Math.floor(Date.now() / 1000);
    if (decoded.exp <= now) {
      return null;
    }

    return decoded as SessionPayload;
  } catch {
    return null;
  }
}

export function getSessionCookieOptions(maxAge = SESSION_TTL_SECONDS) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge,
  };
}

export async function readSessionFromCookies(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const raw = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(raw);
}
