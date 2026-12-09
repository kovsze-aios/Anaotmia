import type { SportNotesCourse } from "@/types/courses";
import { BIO_MODULY_1_2 } from "./biologia-matura/moduly-1-2";
import { BIO_MODULY_3_4 } from "./biologia-matura/moduly-3-4";
import { BIO_MODULY_5_6 } from "./biologia-matura/moduly-5-6";
import { BIO_MODULY_7_8 } from "./biologia-matura/moduly-7-8";
import { BIO_MODULY_9_10 } from "./biologia-matura/moduly-9-10";

export const MATURA_BIOLOGIA_COURSE: SportNotesCourse = {
  id: "course-matura-biologia-pr",
  slug: "matura-biologia-rozszerzona",
  title:
    "Matura z Biologii PR — Kompletny Plan 100% (Formuła 2023 i Formuła 2015)",
  subtitle:
    "Pełny 10-modułowy system egzaminacyjny pod klucz CKE (40 lekcji): od czasowników operacyjnych, metodologii doświadczeń, metabolizmu, botaniki i zoologii po anatomię z Atlasem 3D, immunologię, genetykę, epigenetykę, ekologię i arkusze CKE 1:1 (2015–2024).",
  availability: "available",
  track: "matura-cke",
  category: "matura-cke",
  categoryLabel: "Matura CKE · Biologia PR",
  level: "Zaawansowany",
  duration: "9,5 godz. • 10 modułów • 40 lekcji",
  examSubject: "biologia",
  supportedFormulas: ["2015", "2023"],
  examSheetHubPath: "/matura/biologia",
  modules: [
    ...BIO_MODULY_1_2,
    ...BIO_MODULY_3_4,
    ...BIO_MODULY_5_6,
    ...BIO_MODULY_7_8,
    ...BIO_MODULY_9_10,
  ],
};
