import type { SportNotesCourse } from "@/types/courses";
import { BIO_MODULY_1_2 } from "./biologia-matura/moduly-1-2";
import { BIO_MODULY_3_4 } from "./biologia-matura/moduly-3-4";
import { BIO_MODULY_5_6 } from "./biologia-matura/moduly-5-6";
import { BIO_MODULY_7_8 } from "./biologia-matura/moduly-7-8";

export const MATURA_BIOLOGIA_COURSE: SportNotesCourse = {
  id: "course-matura-biologia-pr",
  slug: "matura-biologia-rozszerzona",
  title:
    "Matura z Biologii PR — Kompletny Plan 100% (Formuła 2023 i Formuła 2015)",
  subtitle:
    "Pełny 8-modułowy system egzaminacyjny pod klucz CKE (32 lekcje): od czasowników operacyjnych, metodologii doświadczeń, metabolizmu, botaniki i zoologii po anatomię z Atlasem 3D, genetykę, biotechnologię i arkusze CKE 1:1 (2015–2024).",
  track: "matura-cke",
  category: "matura-cke",
  categoryLabel: "Matura CKE · Biologia PR",
  level: "Zaawansowany",
  duration: "7,5 godz. • 8 modułów • 32 lekcje",
  examSubject: "biologia",
  supportedFormulas: ["2015", "2023"],
  examSheetHubPath: "/matura/biologia",
  modules: [
    ...BIO_MODULY_1_2,
    ...BIO_MODULY_3_4,
    ...BIO_MODULY_5_6,
    ...BIO_MODULY_7_8,
  ],
};
