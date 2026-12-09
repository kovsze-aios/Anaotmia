import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { getProductBySlug, type ProductSlug } from "./pricing";

export interface CrmUserPublic {
  user_id: string;
  email: string;
  imie: string;
  rola: string;
  data_rejestracji: string;
}

export interface CrmUserFull extends CrmUserPublic {
  password_hash: string;
  activeCourses: string[];
  interestedCourseSlugs: string[];
}

export type RegisterUserResult =
  | { ok: true; user: CrmUserPublic }
  | { ok: false; error: "EMAIL_EXISTS" };

export type GetUserByEmailResult =
  | { ok: true; user: CrmUserFull }
  | { ok: false; error: "NOT_FOUND" };

export interface ToggleCourseInterestResult {
  ok: true;
  interested: boolean;
  courseSlug: string;
  counts: Record<string, number>;
  interestedCourseSlugs: string[];
}

export interface CourseInterestCountsResult {
  ok: true;
  counts: Record<string, number>;
}

export interface SubscribeNewsletterResult {
  ok: true;
  alreadySubscribed: boolean;
}

export interface GrantPurchaseResult {
  ok: true;
  alreadyProcessed?: boolean;
  unlockedCourses: string[];
  activeCourses: string[];
}

export class SheetsCrmError extends Error {
  readonly statusCode: number;

  constructor(message: string, statusCode = 502) {
    super(message);
    this.name = "SheetsCrmError";
    this.statusCode = statusCode;
  }
}

interface DevCrmUserRecord {
  user_id: string;
  email: string;
  imie: string;
  password_hash: string;
  rola: string;
  data_rejestracji: string;
  ostatnie_logowanie?: string;
  activeCourses: string[];
}

interface DevCrmInterestRecord {
  user_id: string;
  email: string;
  course_slug: string;
  course_title: string;
  created_at: string;
}

interface DevCrmNewsletterRecord {
  email: string;
  imie: string;
  zrodlo: string;
  lead_magnet?: string;
  created_at: string;
}

interface DevCrmTransactionRecord {
  stripe_session_id: string;
  user_id: string;
  email: string;
  product_slug: ProductSlug;
  kwota_pln: number;
  metoda_platnosci: string;
  unlocked_courses: string[];
  created_at: string;
}

interface DevCrmStore {
  users: DevCrmUserRecord[];
  interests: DevCrmInterestRecord[];
  newsletter: DevCrmNewsletterRecord[];
  transactions: DevCrmTransactionRecord[];
}

const DEV_CRM_STORE_PATH = path.join(process.cwd(), ".tmp-dev-crm.json");

let devStoreQueue: Promise<unknown> = Promise.resolve();

function withDevStoreLock<T>(task: () => Promise<T>): Promise<T> {
  const next = devStoreQueue.then(task, task);
  devStoreQueue = next.then(
    () => undefined,
    () => undefined,
  );
  return next;
}

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

function normalizeStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => (typeof item === "string" ? item.trim() : ""))
    .filter(Boolean);
}

function normalizeCounts(value: unknown): Record<string, number> {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return {};
  }
  const out: Record<string, number> = {};
  for (const [key, raw] of Object.entries(value as Record<string, unknown>)) {
    const num = typeof raw === "number" ? raw : Number(raw);
    if (key.trim() && Number.isFinite(num) && num >= 0) {
      out[key] = Math.trunc(num);
    }
  }
  return out;
}

async function readDevStore(): Promise<DevCrmStore> {
  try {
    const raw = await fs.readFile(DEV_CRM_STORE_PATH, "utf-8");
    const parsed = JSON.parse(raw) as Partial<DevCrmStore>;
    return {
      users: Array.isArray(parsed.users) ? parsed.users : [],
      interests: Array.isArray(parsed.interests) ? parsed.interests : [],
      newsletter: Array.isArray(parsed.newsletter) ? parsed.newsletter : [],
      transactions: Array.isArray(parsed.transactions) ? parsed.transactions : [],
    };
  } catch {
    return { users: [], interests: [], newsletter: [], transactions: [] };
  }
}

async function writeDevStore(store: DevCrmStore): Promise<void> {
  const tmpPath = `${DEV_CRM_STORE_PATH}.${process.pid}.${Date.now()}.tmp`;
  await fs.writeFile(tmpPath, JSON.stringify(store, null, 2), "utf-8");
  await fs.rename(tmpPath, DEV_CRM_STORE_PATH);
}

function computeCountsFromDevStore(store: DevCrmStore): Record<string, number> {
  const perCourse = new Map<string, Set<string>>();
  for (const row of store.interests) {
    const slug = row.course_slug?.trim();
    const key = normalizeEmail(row.email || row.user_id || "");
    if (!slug || !key) continue;
    let set = perCourse.get(slug);
    if (!set) {
      set = new Set<string>();
      perCourse.set(slug, set);
    }
    set.add(key);
  }
  const counts: Record<string, number> = {};
  for (const [slug, set] of perCourse.entries()) {
    if (set.size > 0) {
      counts[slug] = set.size;
    }
  }
  return counts;
}

function getUserInterestedSlugsFromDevStore(
  store: DevCrmStore,
  email: string,
  userId?: string,
): string[] {
  const normEmail = normalizeEmail(email);
  const slugs = new Set<string>();
  for (const row of store.interests) {
    const rowEmail = normalizeEmail(row.email || "");
    if (rowEmail === normEmail || (userId && row.user_id === userId)) {
      if (row.course_slug) slugs.add(row.course_slug);
    }
  }
  return Array.from(slugs);
}

async function callAppsScript(
  payload: Record<string, unknown>,
): Promise<Record<string, unknown>> {
  const apiUrl = process.env.SHEETS_API_URL?.trim();
  const apiSecret = process.env.SHEETS_API_SECRET?.trim();

  if (!apiUrl) {
    throw new SheetsCrmError(
      "Brak konfiguracji SHEETS_API_URL.",
      503,
    );
  }
  if (process.env.NODE_ENV === "production" && !apiSecret) {
    throw new SheetsCrmError(
      "Brak konfiguracji SHEETS_API_SECRET.",
      503,
    );
  }

  let res: Response;
  try {
    res = await fetch(apiUrl, {
      method: "POST",
      redirect: "follow",
      cache: "no-store",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        secret: apiSecret ?? "",
        ...payload,
      }),
    });
  } catch (err) {
    const msg =
      err instanceof Error ? err.message : "Błąd połączenia z Google Apps Script";
    throw new SheetsCrmError(`Nie udało się połączyć z CRM: ${msg}`, 502);
  }

  const rawText = await res.text();
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    throw new SheetsCrmError(
      `Serwer CRM zwrócił nieprawidłową odpowiedź (HTTP ${res.status}).`,
      502,
    );
  }

  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new SheetsCrmError("Nieprawidłowy format odpowiedzi serwera CRM.", 502);
  }

  return parsed as Record<string, unknown>;
}

function shouldUseLiveSheets(): boolean {
  if (process.env.SHEETS_API_URL?.trim()) {
    return true;
  }
  if (process.env.NODE_ENV === "production") {
    throw new SheetsCrmError(
      "Usługa kont jest chwilowo niedostępna (brak konfiguracji CRM).",
      503,
    );
  }
  return false;
}

export async function registerUser(input: {
  email: string;
  imie: string;
  password_hash: string;
  newsletterOptIn: boolean;
  zrodlo: string;
}): Promise<RegisterUserResult> {
  const email = normalizeEmail(input.email);
  const imie = input.imie.trim();

  if (!shouldUseLiveSheets()) {
    return withDevStoreLock(async () => {
      const store = await readDevStore();
      if (store.users.some((u) => normalizeEmail(u.email) === email)) {
        return { ok: false, error: "EMAIL_EXISTS" };
      }

      const now = new Date().toISOString();
      const user_id = `usr_${crypto.randomUUID().replace(/-/g, "").slice(0, 12)}`;
      const record: DevCrmUserRecord = {
        user_id,
        email,
        imie,
        password_hash: input.password_hash,
        rola: "student",
        data_rejestracji: now,
        ostatnie_logowanie: now,
        activeCourses: [],
      };
      store.users.push(record);

      if (
        input.newsletterOptIn &&
        !store.newsletter.some((n) => normalizeEmail(n.email) === email)
      ) {
        store.newsletter.push({
          email,
          imie,
          zrodlo: input.zrodlo || "rejestracja",
          created_at: now,
        });
      }

      await writeDevStore(store);
      return {
        ok: true,
        user: {
          user_id: record.user_id,
          email: record.email,
          imie: record.imie,
          rola: record.rola,
          data_rejestracji: record.data_rejestracji,
        },
      };
    });
  }

  const data = await callAppsScript({
    action: "register",
    email,
    imie,
    password_hash: input.password_hash,
    newsletterOptIn: input.newsletterOptIn,
    zrodlo: input.zrodlo,
  });

  if (data.ok === false) {
    if (data.error === "EMAIL_EXISTS") {
      return { ok: false, error: "EMAIL_EXISTS" };
    }
    throw new SheetsCrmError(
      typeof data.error === "string" ? data.error : "Rejestracja nie powiodła się.",
      502,
    );
  }

  const rawUser = data.user as Record<string, unknown> | undefined;
  if (!rawUser || typeof rawUser !== "object") {
    throw new SheetsCrmError("Brak danych użytkownika w odpowiedzi CRM.", 502);
  }

  return {
    ok: true,
    user: {
      user_id: String(rawUser.user_id ?? ""),
      email: normalizeEmail(String(rawUser.email ?? email)),
      imie: String(rawUser.imie ?? imie),
      rola: String(rawUser.rola ?? "student"),
      data_rejestracji: String(rawUser.data_rejestracji ?? ""),
    },
  };
}

export async function getUserByEmail(emailInput: string): Promise<GetUserByEmailResult> {
  const email = normalizeEmail(emailInput);

  if (!shouldUseLiveSheets()) {
    return withDevStoreLock(async () => {
      const store = await readDevStore();
      const found = store.users.find((u) => normalizeEmail(u.email) === email);
      if (!found) {
        return { ok: false, error: "NOT_FOUND" };
      }
      return {
        ok: true,
        user: {
          user_id: found.user_id,
          email: found.email,
          imie: found.imie,
          password_hash: found.password_hash,
          rola: found.rola,
          data_rejestracji: found.data_rejestracji,
          activeCourses: normalizeStringArray(found.activeCourses),
          interestedCourseSlugs: getUserInterestedSlugsFromDevStore(
            store,
            found.email,
            found.user_id,
          ),
        },
      };
    });
  }

  const data = await callAppsScript({
    action: "get_user",
    email,
  });

  if (data.ok === false) {
    if (data.error === "NOT_FOUND") {
      return { ok: false, error: "NOT_FOUND" };
    }
    throw new SheetsCrmError(
      typeof data.error === "string" ? data.error : "Nie udało się pobrać użytkownika.",
      502,
    );
  }

  const rawUser = data.user as Record<string, unknown> | undefined;
  if (!rawUser || typeof rawUser !== "object") {
    throw new SheetsCrmError("Brak danych użytkownika w odpowiedzi CRM.", 502);
  }

  return {
    ok: true,
    user: {
      user_id: String(rawUser.user_id ?? ""),
      email: normalizeEmail(String(rawUser.email ?? email)),
      imie: String(rawUser.imie ?? ""),
      password_hash: String(rawUser.password_hash ?? ""),
      rola: String(rawUser.rola ?? "student"),
      data_rejestracji: String(rawUser.data_rejestracji ?? ""),
      activeCourses: normalizeStringArray(rawUser.activeCourses),
      interestedCourseSlugs: normalizeStringArray(rawUser.interestedCourseSlugs),
    },
  };
}

export async function updateLastLogin(emailInput: string): Promise<void> {
  const email = normalizeEmail(emailInput);

  if (!shouldUseLiveSheets()) {
    await withDevStoreLock(async () => {
      const store = await readDevStore();
      const found = store.users.find((u) => normalizeEmail(u.email) === email);
      if (found) {
        found.ostatnie_logowanie = new Date().toISOString();
        await writeDevStore(store);
      }
    });
    return;
  }

  const data = await callAppsScript({
    action: "update_last_login",
    email,
  });
  if (data.ok === false) {
    throw new SheetsCrmError(
      typeof data.error === "string" ? data.error : "Nie udało się zaktualizować logowania.",
      502,
    );
  }
}

export async function toggleCourseInterest(input: {
  user_id: string;
  email: string;
  course_slug: string;
  course_title: string;
  mode: "toggle" | "ensure";
}): Promise<ToggleCourseInterestResult> {
  const email = normalizeEmail(input.email);

  if (!shouldUseLiveSheets()) {
    return withDevStoreLock(async () => {
      const store = await readDevStore();
      const idx = store.interests.findIndex(
        (r) =>
          normalizeEmail(r.email) === email &&
          r.course_slug === input.course_slug,
      );

      let interested = true;
      if (idx >= 0) {
        if (input.mode === "toggle") {
          store.interests.splice(idx, 1);
          interested = false;
        } else {
          interested = true;
        }
      } else {
        store.interests.push({
          user_id: input.user_id,
          email,
          course_slug: input.course_slug,
          course_title: input.course_title,
          created_at: new Date().toISOString(),
        });
        interested = true;
      }

      await writeDevStore(store);
      return {
        ok: true,
        interested,
        courseSlug: input.course_slug,
        counts: computeCountsFromDevStore(store),
        interestedCourseSlugs: getUserInterestedSlugsFromDevStore(
          store,
          email,
          input.user_id,
        ),
      };
    });
  }

  const data = await callAppsScript({
    action: "toggle_course_interest",
    user_id: input.user_id,
    email,
    course_slug: input.course_slug,
    course_title: input.course_title,
    mode: input.mode,
  });

  if (data.ok === false) {
    throw new SheetsCrmError(
      typeof data.error === "string" ? data.error : "Nie udało się zapisać zainteresowania.",
      502,
    );
  }

  return {
    ok: true,
    interested: Boolean(data.interested),
    courseSlug: String(data.courseSlug ?? input.course_slug),
    counts: normalizeCounts(data.counts),
    interestedCourseSlugs: normalizeStringArray(data.interestedCourseSlugs),
  };
}

export async function getCourseInterestCounts(): Promise<CourseInterestCountsResult> {
  if (!shouldUseLiveSheets()) {
    return withDevStoreLock(async () => {
      const store = await readDevStore();
      return {
        ok: true,
        counts: computeCountsFromDevStore(store),
      };
    });
  }

  const data = await callAppsScript({
    action: "get_course_interest_counts",
  });

  if (data.ok === false) {
    throw new SheetsCrmError(
      typeof data.error === "string"
        ? data.error
        : "Nie udało się pobrać liczników zainteresowania.",
      502,
    );
  }

  return {
    ok: true,
    counts: normalizeCounts(data.counts),
  };
}

export async function subscribeNewsletter(input: {
  email: string;
  imie?: string;
  zrodlo?: string;
  lead_magnet?: string;
}): Promise<SubscribeNewsletterResult> {
  const email = normalizeEmail(input.email);
  const imie = (input.imie ?? "").trim();
  const zrodlo = (input.zrodlo ?? "strona").trim() || "strona";
  const lead_magnet = input.lead_magnet?.trim() || undefined;

  if (!shouldUseLiveSheets()) {
    return withDevStoreLock(async () => {
      const store = await readDevStore();
      const exists = store.newsletter.some((n) => normalizeEmail(n.email) === email);
      if (!exists) {
        store.newsletter.push({
          email,
          imie,
          zrodlo,
          lead_magnet,
          created_at: new Date().toISOString(),
        });
        await writeDevStore(store);
      }
      return { ok: true, alreadySubscribed: exists };
    });
  }

  const data = await callAppsScript({
    action: "subscribe_newsletter",
    email,
    imie,
    zrodlo,
    lead_magnet,
  });

  if (data.ok === false) {
    throw new SheetsCrmError(
      typeof data.error === "string"
        ? data.error
        : "Nie udało się zapisać do newslettera.",
      502,
    );
  }

  return {
    ok: true,
    alreadySubscribed: Boolean(data.alreadySubscribed),
  };
}

export async function grantPurchase(input: {
  user_id: string;
  email: string;
  product_slug: ProductSlug;
  kwota_pln: number;
  metoda_platnosci: string;
  stripe_session_id: string;
}): Promise<GrantPurchaseResult> {
  const email = normalizeEmail(input.email);
  const product = getProductBySlug(input.product_slug);
  const defaultUnlocked = product ? [...product.unlocksCourseSlugs] : [];

  if (!shouldUseLiveSheets()) {
    return withDevStoreLock(async () => {
      const store = await readDevStore();
      const existingTx = store.transactions.find(
        (t) => t.stripe_session_id === input.stripe_session_id,
      );
      const user =
        store.users.find((u) => normalizeEmail(u.email) === email) ??
        store.users.find((u) => u.user_id === input.user_id);

      if (existingTx) {
        return {
          ok: true,
          alreadyProcessed: true,
          unlockedCourses: existingTx.unlocked_courses,
          activeCourses: user ? normalizeStringArray(user.activeCourses) : [],
        };
      }

      if (user) {
        const merged = new Set([
          ...normalizeStringArray(user.activeCourses),
          ...defaultUnlocked,
        ]);
        user.activeCourses = Array.from(merged);
      }

      store.transactions.push({
        stripe_session_id: input.stripe_session_id,
        user_id: user?.user_id || input.user_id,
        email,
        product_slug: input.product_slug,
        kwota_pln: input.kwota_pln,
        metoda_platnosci: input.metoda_platnosci,
        unlocked_courses: defaultUnlocked,
        created_at: new Date().toISOString(),
      });

      await writeDevStore(store);
      return {
        ok: true,
        alreadyProcessed: false,
        unlockedCourses: defaultUnlocked,
        activeCourses: user ? normalizeStringArray(user.activeCourses) : defaultUnlocked,
      };
    });
  }

  const data = await callAppsScript({
    action: "grant_purchase",
    user_id: input.user_id,
    email,
    product_slug: input.product_slug,
    kwota_pln: input.kwota_pln,
    metoda_platnosci: input.metoda_platnosci,
    stripe_session_id: input.stripe_session_id,
  });

  if (data.ok === false) {
    throw new SheetsCrmError(
      typeof data.error === "string"
        ? data.error
        : "Nie udało się aktywować zakupionego dostępu.",
      502,
    );
  }

  const unlocked = normalizeStringArray(data.unlockedCourses);
  const active = normalizeStringArray(data.activeCourses);
  return {
    ok: true,
    alreadyProcessed: Boolean(data.alreadyProcessed),
    unlockedCourses: unlocked.length > 0 ? unlocked : defaultUnlocked,
    activeCourses: active,
  };
}
