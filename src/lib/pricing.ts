export type ProductSlug =
  | "pakiet-biologia-chemia"
  | "matura-biologia-rozszerzona"
  | "matura-chemia-rozszerzona";

export interface SportNotesProduct {
  slug: ProductSlug;
  title: string;
  shortTitle: string;
  subtitle: string;
  pricePln: number;
  unitAmountGrosze: number;
  compareAtPricePln?: number;
  savingsPln?: number;
  savingsBadge?: string;
  featured: boolean;
  unlocksCourseSlugs: readonly string[];
  perks: readonly string[];
}

export const SPORTNOTES_PRODUCTS: Record<ProductSlug, SportNotesProduct> = {
  "pakiet-biologia-chemia": {
    slug: "pakiet-biologia-chemia",
    title: "Pakiet Matura 90%+: Biologia + Chemia PR",
    shortTitle: "Pakiet Biologia + Chemia PR",
    subtitle:
      "Kompletny dostęp do obu kursów (20 modułów, 80 lekcji, 100% CKE) + prywatny kanał #strefa-kursantow na Discordzie — mniej niż 2 godziny korepetycji.",
    pricePln: 249,
    unitAmountGrosze: 24900,
    compareAtPricePln: 318,
    savingsPln: 69,
    savingsBadge: "Oszczędzasz 69 zł",
    featured: true,
    unlocksCourseSlugs: [
      "matura-biologia-rozszerzona",
      "matura-chemia-rozszerzona",
    ],
    perks: [
      "20 modułów i 80 pełnych lekcji (Biologia PR + Chemia PR — 100% wymagań CKE)",
      "Ponad 160 pułapek CKE (0 pkt vs 1 pkt), interaktywne treningi z kluczem i 80 nagrań audio",
      "Dostęp do prywatnego kanału #strefa-kursantow na Discordzie Matura 90%+",
      "Płatność jednorazowa (BLIK, Apple Pay, Google Pay i Karta) — zero abonamentu",
    ],
  },
  "matura-biologia-rozszerzona": {
    slug: "matura-biologia-rozszerzona",
    title: "Kurs Matura z Biologii PR (100% CKE)",
    shortTitle: "Matura z Biologii PR",
    pricePln: 159,
    unitAmountGrosze: 15900,
    featured: false,
    subtitle:
      "Pełny dostęp do 10 modułów i 40 lekcji Biologii PR (Formuła 2023 i 2015): esencja CKE, ryciny, pułapki 0 vs 1 pkt, treningi z kluczem i 40 podsumowań audio.",
    unlocksCourseSlugs: ["matura-biologia-rozszerzona"],
    perks: [
      "10 modułów i 40 pełnych lekcji Biologii PR (100% wymagań CKE)",
      "80+ pułapek egzaminacyjnych 0 vs 1 pkt, checklisty słów-kluczy i 40 nagrań audio",
      "Głębokie linki do 10 arkuszy CKE z biologii 1:1 oraz Atlasu Anatomicznego 3D",
      "Płatność jednorazowa — dostęp bez abonamentu",
    ],
  },
  "matura-chemia-rozszerzona": {
    slug: "matura-chemia-rozszerzona",
    title: "Kurs Matura z Chemii PR (100% CKE)",
    shortTitle: "Matura z Chemii PR",
    pricePln: 159,
    unitAmountGrosze: 15900,
    featured: false,
    subtitle:
      "Pełny dostęp do 10 modułów i 40 lekcji Chemii PR (Formuła 2023 i 2015): reakcje KaTeX, obliczenia krok po kroku, pułapki 0 vs 1 pkt, treningi CKE i 40 nagrań audio.",
    unlocksCourseSlugs: ["matura-chemia-rozszerzona"],
    perks: [
      "10 modułów i 40 pełnych lekcji Chemii PR (100% wymagań CKE)",
      "Równania jonowe i organiczne KaTeX, obliczenia stechiometryczne i 80+ pułapek 0 vs 1 pkt",
      "40 nagrań audio oraz głębokie linki do 10 arkuszy CKE z chemii 1:1",
      "Płatność jednorazowa — dostęp bez abonamentu",
    ],
  },
};

export function isValidProductSlug(value: string): value is ProductSlug {
  return (
    value === "pakiet-biologia-chemia" ||
    value === "matura-biologia-rozszerzona" ||
    value === "matura-chemia-rozszerzona"
  );
}

export function getProductBySlug(slug: string): SportNotesProduct | undefined {
  if (!isValidProductSlug(slug)) return undefined;
  return SPORTNOTES_PRODUCTS[slug];
}

export function hasCourseAccess(
  courseSlug: string,
  user: { rola?: string } | null | undefined,
  activeCourses: readonly string[],
): boolean {
  if (user?.rola && user.rola.trim().toLowerCase() === "admin") {
    return true;
  }
  return activeCourses.includes(courseSlug);
}

export function hasFullBundleAccess(
  user: { rola?: string } | null | undefined,
  activeCourses: readonly string[],
): boolean {
  return (
    hasCourseAccess("matura-biologia-rozszerzona", user, activeCourses) &&
    hasCourseAccess("matura-chemia-rozszerzona", user, activeCourses)
  );
}

/** True for any active PRO / paid course holder, whitelisted PRO email, or admin. */
export function hasAnyProAccess(
  user: { rola?: string } | null | undefined,
  activeCourses: readonly string[],
): boolean {
  if (user?.rola && user.rola.trim().toLowerCase() === "admin") {
    return true;
  }
  return activeCourses.length > 0;
}

/** Formats grosze into clean Polish PLN display (`249 zł` or `199,20 zł`). */
export function formatPlnFromGrosze(amountGrosze: number): string {
  const rounded = Math.round(amountGrosze);
  if (rounded % 100 === 0) {
    return `${rounded / 100} zł`;
  }
  return `${(rounded / 100).toFixed(2).replace(".", ",")} zł`;
}

export function buildParentPaymentUrl(
  origin: string,
  productSlug: ProductSlug,
  studentEmail?: string | null,
  promoCode?: string | null,
): string {
  const cleanOrigin = origin.replace(/\/$/, "");
  const params = new URLSearchParams({ product: productSlug });
  const cleanEmail = studentEmail?.trim().toLowerCase();
  if (cleanEmail) {
    params.set("email", cleanEmail);
  }
  const cleanPromo = promoCode?.trim().toUpperCase();
  if (cleanPromo) {
    params.set("kod", cleanPromo);
  }
  return `${cleanOrigin}/platnosc?${params.toString()}`;
}
