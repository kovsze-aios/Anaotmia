import { getCourseBySlug } from "./courses";

export interface WaitlistDemandItem {
  slug: string;
  title: string;
  subtitle: string;
  badge: string;
  surface: "kursy" | "theory";
  href: string;
  highlights?: string[];
}

/**
 * Planned curriculum bundles and textbooks outside the active 2+4 `SPORTNOTES_COURSES`
 * grid, wired into the existing Google Sheets CRM interest endpoint (`Zainteresowanie_Kursy`).
 */
export const WAITLIST_DEMAND_ITEMS: WaitlistDemandItem[] = [
  {
    slug: "pakiet-matura-podstawowa",
    title:
      "Pakiet Matura Podstawowa (Matematyka PP + Polski + Angielski — Pewniaki CKE)",
    subtitle:
      "Zwięzłe moduły powtórkowe pod próg 70–90% z arkuszy podstawowych: pewniaki z matematyki PP, motywy lekturowe + rozprawka oraz struktury leksykalno-gramatyczne.",
    badge: "Lista oczekujących • Matura Podstawowa",
    surface: "kursy",
    href: "/kursy#waitlist-matura-podstawowa",
    highlights: [
      "Matematyka PP: zadania zamknięte + dowody krok po kroku",
      "Język polski i angielski: gotowe matryce wypowiedzi pod klucz CKE",
    ],
  },
  {
    slug: "podrecznik-fizyka-matura-pr",
    title: "Podręcznik Maturalny: Fizyka PR (4 działy CKE + wyprowadzenia)",
    subtitle:
      "Rozbudowane kompendium z mechaniki, termodynamiki, elektromagnetyzmu i fizyki współczesnej w strukturze 4 działów + Active Recall.",
    badge: "W przygotowaniu • Podręcznik OER",
    surface: "theory",
    href: "/theory#waitlist-podreczniki",
  },
  {
    slug: "podrecznik-matematyka-matura-pp-pr",
    title: "Podręcznik Maturalny: Matematyka PP i PR (Schematy i Dowody CKE)",
    subtitle:
      "Usystematyzowane wzory, dowody algebraiczne/geometryczne, planimetria, stereometria i optymalizacja w układzie modułowym.",
    badge: "W przygotowaniu • Podręcznik OER",
    surface: "theory",
    href: "/theory#waitlist-podreczniki",
  },
  {
    slug: "modul-kliniczny-biochemia-farmakologia",
    title:
      "Moduł Akademicki: Biochemia Kliniczna i Farmakologia (Lekarski / AWF)",
    subtitle:
      "Integracja szlaków metabolicznych, równowagi kwasowo-zasadowej krwi, kinetyki leków LADME oraz interakcji receptorowych dla 1.–3. roku studiów.",
    badge: "W przygotowaniu • Moduł Studia",
    surface: "theory",
    href: "/theory#waitlist-podreczniki",
  },
];

export function getWaitlistItemBySlug(
  slug: string,
): WaitlistDemandItem | undefined {
  return WAITLIST_DEMAND_ITEMS.find((item) => item.slug === slug);
}

export function resolveInterestTarget(
  slug: string,
): { slug: string; title: string; href: string } | undefined {
  const course = getCourseBySlug(slug);
  if (course) {
    return {
      slug: course.slug,
      title: course.title,
      href: `/kursy/${course.slug}`,
    };
  }
  const waitlist = getWaitlistItemBySlug(slug);
  if (waitlist) {
    return {
      slug: waitlist.slug,
      title: waitlist.title,
      href: waitlist.href,
    };
  }
  return undefined;
}
