import type { SportNotesCourse } from "@/types/courses";
import { CHEM_MODULY_1_2 } from "./chemia-matura/moduly-1-2";
import { CHEM_MODULY_3_4 } from "./chemia-matura/moduly-3-4";
import { CHEM_MODULY_5_6 } from "./chemia-matura/moduly-5-6";
import { CHEM_MODULY_7_8 } from "./chemia-matura/moduly-7-8";
import { CHEM_MODULY_9_10 } from "./chemia-matura/moduly-9-10";

export const MATURA_CHEMIA_COURSE: SportNotesCourse = {
  id: "course-matura-chemia-pr",
  slug: "matura-chemia-rozszerzona",
  title:
    "Matura z Chemii PR — Kompletny Plan 100% (Formuła 2023 i Formuła 2015)",
  subtitle:
    "Pełny 10-modułowy kurs egzaminacyjny (40 lekcji) obejmujący 100% wymagań CKE: stechiometrię i Clapeyrona, budowę atomu i VSEPR, termochemię, kinetykę, pH/bufory/Kso, systematykę nieorganiczną, redoks/elektrochemię, chemię organiczną oraz mapę prób CKE.",
  availability: "available",
  track: "matura-cke",
  category: "matura-cke",
  categoryLabel: "Matura CKE · Chemia PR",
  level: "Zaawansowany",
  duration: "14 godz. • 10 modułów • 40 lekcji",
  examSubject: "chemia",
  supportedFormulas: ["2015", "2023"],
  examSheetHubPath: "/matura/chemia",
  modules: [
    ...CHEM_MODULY_1_2,
    ...CHEM_MODULY_3_4,
    ...CHEM_MODULY_5_6,
    ...CHEM_MODULY_7_8,
    ...CHEM_MODULY_9_10,
  ],
};
