import type { Dictionary } from "@/i18n";

type SubjectKey = keyof Dictionary["subjects"];
type DomainKey = keyof Dictionary["domains"];

export interface SubjectAccent {
  squircleClass: string;
  pillClass: string;
  barClass: string;
}

export const SUBJECT_ACCENTS: Record<string, SubjectAccent> = {
  anatomy: {
    squircleClass:
      "border-teal-200/80 bg-teal-50 text-teal-700 dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-400",
    pillClass:
      "border-teal-200/80 bg-teal-50/80 text-teal-800 dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-300",
    barClass: "bg-teal-600 dark:bg-emerald-500",
  },
  physiology: {
    squircleClass:
      "border-rose-200/80 bg-rose-50 text-rose-600 dark:border-rose-500/25 dark:bg-rose-500/10 dark:text-rose-400",
    pillClass:
      "border-rose-200/80 bg-rose-50/80 text-rose-700 dark:border-rose-500/25 dark:bg-rose-500/10 dark:text-rose-300",
    barClass: "bg-rose-600 dark:bg-rose-500",
  },
  biology: {
    squircleClass:
      "border-emerald-200/80 bg-emerald-50 text-emerald-700 dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-400",
    pillClass:
      "border-emerald-200/80 bg-emerald-50/80 text-emerald-800 dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-300",
    barClass: "bg-emerald-600 dark:bg-emerald-500",
  },
  chemistry: {
    squircleClass:
      "border-blue-200/80 bg-blue-50 text-blue-600 dark:border-blue-500/25 dark:bg-blue-500/10 dark:text-blue-400",
    pillClass:
      "border-blue-200/80 bg-blue-50/80 text-blue-800 dark:border-blue-500/25 dark:bg-blue-500/10 dark:text-blue-300",
    barClass: "bg-blue-600 dark:bg-blue-500",
  },
  physics: {
    squircleClass:
      "border-indigo-200/80 bg-indigo-50 text-indigo-600 dark:border-indigo-500/25 dark:bg-indigo-500/10 dark:text-indigo-400",
    pillClass:
      "border-indigo-200/80 bg-indigo-50/80 text-indigo-800 dark:border-indigo-500/25 dark:bg-indigo-500/10 dark:text-indigo-300",
    barClass: "bg-indigo-600 dark:bg-indigo-500",
  },
  mathematics: {
    squircleClass:
      "border-indigo-200/80 bg-indigo-50 text-indigo-600 dark:border-indigo-500/25 dark:bg-indigo-500/10 dark:text-indigo-400",
    pillClass:
      "border-indigo-200/80 bg-indigo-50/80 text-indigo-800 dark:border-indigo-500/25 dark:bg-indigo-500/10 dark:text-indigo-300",
    barClass: "bg-indigo-600 dark:bg-indigo-500",
  },
  biochemistry: {
    squircleClass:
      "border-amber-200/80 bg-amber-50 text-amber-700 dark:border-amber-500/25 dark:bg-amber-500/10 dark:text-amber-400",
    pillClass:
      "border-amber-200/80 bg-amber-50/80 text-amber-800 dark:border-amber-500/25 dark:bg-amber-500/10 dark:text-amber-300",
    barClass: "bg-amber-600 dark:bg-amber-500",
  },
  neurobiology: {
    squircleClass:
      "border-violet-200/80 bg-violet-50 text-violet-700 dark:border-violet-500/25 dark:bg-violet-500/10 dark:text-violet-400",
    pillClass:
      "border-violet-200/80 bg-violet-50/80 text-violet-800 dark:border-violet-500/25 dark:bg-violet-500/10 dark:text-violet-300",
    barClass: "bg-violet-600 dark:bg-violet-500",
  },
  pharmacology: {
    squircleClass:
      "border-amber-200/80 bg-amber-50 text-amber-700 dark:border-amber-500/25 dark:bg-amber-500/10 dark:text-amber-400",
    pillClass:
      "border-amber-200/80 bg-amber-50/80 text-amber-800 dark:border-amber-500/25 dark:bg-amber-500/10 dark:text-amber-300",
    barClass: "bg-amber-600 dark:bg-amber-500",
  },
  informatics: {
    squircleClass:
      "border-violet-200/80 bg-violet-50 text-violet-700 dark:border-violet-500/25 dark:bg-violet-500/10 dark:text-violet-400",
    pillClass:
      "border-violet-200/80 bg-violet-50/80 text-violet-800 dark:border-violet-500/25 dark:bg-violet-500/10 dark:text-violet-300",
    barClass: "bg-violet-600 dark:bg-violet-500",
  },
};

const SLUG_TO_ACCENT_KEY: Record<string, string> = {
  anatomia: "anatomy",
  anatomy: "anatomy",
  fizjologia: "physiology",
  physiology: "physiology",
  biologia: "biology",
  biology: "biology",
  examSheetsBiology: "biology",
  chemia: "chemistry",
  chemistry: "chemistry",
  examSheetsChemistry: "chemistry",
  fizyka: "physics",
  physics: "physics",
  matematyka: "mathematics",
  mathematics: "mathematics",
  biochemia: "biochemistry",
  biochemistry: "biochemistry",
  neurobiologia: "neurobiology",
  neurobiology: "neurobiology",
  farmakologia: "pharmacology",
  pharmacology: "pharmacology",
  informatyka: "informatics",
  informatics: "informatics",
};

export function getSubjectAccentClasses(slugOrKey?: string): SubjectAccent {
  const normalized = (slugOrKey ?? "").replace(/-matura-(?:2015|2023)$/, "").trim();
  const mapped = SLUG_TO_ACCENT_KEY[normalized] ?? normalized;
  return SUBJECT_ACCENTS[mapped] ?? SUBJECT_ACCENTS.anatomy;
}

/**
 * Everything about a subject card that is *not* language-dependent: the route,
 * the icon and the colour. The copy is referenced by dictionary key, so the
 * cards follow the language switcher and a renamed key breaks the build rather
 * than silently rendering nothing.
 *
 * Shared by the landing grid (`Topics`) and the `/theory` index so the two
 * cannot drift apart.
 */
export const SUBJECT_CARDS: {
  key: SubjectKey;
  subtitleKey: SubjectKey;
  bodyKey: SubjectKey;
  emphasisKey: SubjectKey;
  href: string;
  icon: string;
  color: string;
}[] = [
  {
    key: "anatomy",
    subtitleKey: "academicSubtitle",
    bodyKey: "anatomyBody",
    emphasisKey: "anatomyEmphasis",
    href: "/theory/anatomia",
    icon: "🩺",
    color: "#3a5062",
  },
  {
    key: "physiology",
    subtitleKey: "academicSubtitle",
    bodyKey: "physiologyBody",
    emphasisKey: "physiologyEmphasis",
    href: "/theory/fizjologia",
    icon: "🫀",
    color: "#e63946",
  },
  {
    key: "biology",
    subtitleKey: "maturaSubtitle",
    bodyKey: "biologyBody",
    emphasisKey: "biologyEmphasis",
    href: "/theory/biologia",
    icon: "🌿",
    color: "#2e7d32",
  },
  {
    key: "chemistry",
    subtitleKey: "maturaSubtitle",
    bodyKey: "chemistryBody",
    emphasisKey: "chemistryEmphasis",
    href: "/theory/chemia",
    icon: "🧪",
    color: "#6a1b9a",
  },
  {
    key: "physics",
    subtitleKey: "oerSubtitle",
    bodyKey: "physicsBody",
    emphasisKey: "physicsEmphasis",
    href: "/theory/fizyka",
    icon: "⚡",
    color: "#0284c7",
  },
  {
    key: "mathematics",
    subtitleKey: "oerSubtitle",
    bodyKey: "mathematicsBody",
    emphasisKey: "mathematicsEmphasis",
    href: "/theory/matematyka",
    icon: "📐",
    color: "#d97706",
  },
  {
    key: "biochemistry",
    subtitleKey: "oerSubtitle",
    bodyKey: "biochemistryBody",
    emphasisKey: "biochemistryEmphasis",
    href: "/theory/biochemia",
    icon: "🧬",
    color: "#059669",
  },
  {
    key: "neurobiology",
    subtitleKey: "oerSubtitle",
    bodyKey: "neurobiologyBody",
    emphasisKey: "neurobiologyEmphasis",
    href: "/theory/neurobiologia",
    icon: "🧠",
    color: "#db2777",
  },
  {
    key: "pharmacology",
    subtitleKey: "oerSubtitle",
    bodyKey: "pharmacologyBody",
    emphasisKey: "pharmacologyEmphasis",
    href: "/theory/farmakologia",
    icon: "💊",
    color: "#dc2626",
  },
  {
    key: "informatics",
    subtitleKey: "oerSubtitle",
    bodyKey: "informaticsBody",
    emphasisKey: "informaticsEmphasis",
    href: "/theory/informatyka",
    icon: "💻",
    color: "#4f46e5",
  },
];

/** The eight anatomy domains shown on the landing page. */
export const ANATOMY_DOMAINS: {
  key: DomainKey;
  bodyKey: DomainKey;
  icon: string;
  color: string;
}[] = [
  { key: "osteology", bodyKey: "osteologyBody", icon: "🦴", color: "#4a90d9" },
  { key: "myology", bodyKey: "myologyBody", icon: "💪", color: "#e74c3c" },
  { key: "nervous", bodyKey: "nervousBody", icon: "🧠", color: "#2ecc71" },
  { key: "endocrine", bodyKey: "endocrineBody", icon: "🔬", color: "#9b59b6" },
  { key: "cardioResp", bodyKey: "cardioRespBody", icon: "❤️", color: "#f39c12" },
  { key: "digestive", bodyKey: "digestiveBody", icon: "🍽️", color: "#1abc9c" },
  { key: "urogenital", bodyKey: "urogenitalBody", icon: "🫘", color: "#e67e22" },
  { key: "sensory", bodyKey: "sensoryBody", icon: "👁️", color: "#3498db" },
];

/** CKE exam-paper cards on the `/theory` index. */
export const EXAM_SHEETS: {
  key: "examSheetsBiology" | "examSheetsChemistry";
  href: string;
  icon: string;
  color: string;
}[] = [
  { key: "examSheetsBiology", href: "/matura/biologia", icon: "📝", color: "#455a64" },
  { key: "examSheetsChemistry", href: "/matura/chemia", icon: "📝", color: "#37474f" },
];
