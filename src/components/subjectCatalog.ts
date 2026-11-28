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
      "bg-gradient-to-br from-red-600 to-rose-700 text-white shadow-sm shadow-red-900/20 ring-1 ring-inset ring-white/15",
    pillClass:
      "border-red-200 bg-red-50 text-red-800 dark:border-red-500/30 dark:bg-red-500/15 dark:text-red-300",
    barClass: "bg-red-600 dark:bg-red-500",
  },
  physiology: {
    squircleClass:
      "bg-gradient-to-br from-rose-500 to-pink-600 text-white shadow-sm shadow-rose-900/20 ring-1 ring-inset ring-white/15",
    pillClass:
      "border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-500/30 dark:bg-rose-500/15 dark:text-rose-300",
    barClass: "bg-rose-500 dark:bg-rose-400",
  },
  biology: {
    squircleClass:
      "bg-gradient-to-br from-emerald-600 to-green-700 text-white shadow-sm shadow-emerald-900/20 ring-1 ring-inset ring-white/15",
    pillClass:
      "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300",
    barClass: "bg-emerald-600 dark:bg-emerald-500",
  },
  chemistry: {
    squircleClass:
      "bg-gradient-to-br from-blue-600 to-blue-700 text-white shadow-sm shadow-blue-900/20 ring-1 ring-inset ring-white/15",
    pillClass:
      "border-blue-200 bg-blue-50 text-blue-800 dark:border-blue-500/30 dark:bg-blue-500/15 dark:text-blue-300",
    barClass: "bg-blue-600 dark:bg-blue-500",
  },
  physics: {
    squircleClass:
      "bg-gradient-to-br from-indigo-600 to-indigo-700 text-white shadow-sm shadow-indigo-900/20 ring-1 ring-inset ring-white/15",
    pillClass:
      "border-indigo-200 bg-indigo-50 text-indigo-800 dark:border-indigo-500/30 dark:bg-indigo-500/15 dark:text-indigo-300",
    barClass: "bg-indigo-600 dark:bg-indigo-500",
  },
  mathematics: {
    squircleClass:
      "bg-gradient-to-br from-violet-600 to-indigo-700 text-white shadow-sm shadow-violet-900/20 ring-1 ring-inset ring-white/15",
    pillClass:
      "border-violet-200 bg-violet-50 text-violet-800 dark:border-violet-500/30 dark:bg-violet-500/15 dark:text-violet-300",
    barClass: "bg-violet-600 dark:bg-violet-500",
  },
  biochemistry: {
    squircleClass:
      "bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-sm shadow-amber-900/20 ring-1 ring-inset ring-white/15",
    pillClass:
      "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-300",
    barClass: "bg-amber-500 dark:bg-amber-400",
  },
  neurobiology: {
    squircleClass:
      "bg-gradient-to-br from-purple-600 to-fuchsia-700 text-white shadow-sm shadow-purple-900/20 ring-1 ring-inset ring-white/15",
    pillClass:
      "border-purple-200 bg-purple-50 text-purple-800 dark:border-purple-500/30 dark:bg-purple-500/15 dark:text-purple-300",
    barClass: "bg-purple-600 dark:bg-purple-500",
  },
  pharmacology: {
    squircleClass:
      "bg-gradient-to-br from-teal-600 to-cyan-700 text-white shadow-sm shadow-teal-900/20 ring-1 ring-inset ring-white/15",
    pillClass:
      "border-teal-200 bg-teal-50 text-teal-800 dark:border-teal-500/30 dark:bg-teal-500/15 dark:text-teal-300",
    barClass: "bg-teal-600 dark:bg-teal-500",
  },
  informatics: {
    squircleClass:
      "bg-gradient-to-br from-cyan-600 to-slate-700 text-white shadow-sm shadow-cyan-900/20 ring-1 ring-inset ring-white/15",
    pillClass:
      "border-cyan-200 bg-cyan-50 text-cyan-800 dark:border-cyan-500/30 dark:bg-cyan-500/15 dark:text-cyan-300",
    barClass: "bg-cyan-600 dark:bg-cyan-500",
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
  domainCount: number;
  topicCount: number;
}[] = [
  {
    key: "anatomy",
    subtitleKey: "academicSubtitle",
    bodyKey: "anatomyBody",
    emphasisKey: "anatomyEmphasis",
    href: "/theory/anatomia",
    icon: "🩺",
    color: "#dc2626",
    domainCount: 8,
    topicCount: 690,
  },
  {
    key: "physiology",
    subtitleKey: "academicSubtitle",
    bodyKey: "physiologyBody",
    emphasisKey: "physiologyEmphasis",
    href: "/theory/fizjologia",
    icon: "🫀",
    color: "#f43f5e",
    domainCount: 10,
    topicCount: 225,
  },
  {
    key: "biology",
    subtitleKey: "maturaSubtitle",
    bodyKey: "biologyBody",
    emphasisKey: "biologyEmphasis",
    href: "/theory/biologia",
    icon: "🌿",
    color: "#059669",
    domainCount: 4,
    topicCount: 603,
  },
  {
    key: "chemistry",
    subtitleKey: "maturaSubtitle",
    bodyKey: "chemistryBody",
    emphasisKey: "chemistryEmphasis",
    href: "/theory/chemia",
    icon: "🧪",
    color: "#2563eb",
    domainCount: 3,
    topicCount: 193,
  },
  {
    key: "physics",
    subtitleKey: "oerSubtitle",
    bodyKey: "physicsBody",
    emphasisKey: "physicsEmphasis",
    href: "/theory/fizyka",
    icon: "⚡",
    color: "#4f46e5",
    domainCount: 2,
    topicCount: 13,
  },
  {
    key: "mathematics",
    subtitleKey: "oerSubtitle",
    bodyKey: "mathematicsBody",
    emphasisKey: "mathematicsEmphasis",
    href: "/theory/matematyka",
    icon: "📐",
    color: "#7c3aed",
    domainCount: 2,
    topicCount: 11,
  },
  {
    key: "biochemistry",
    subtitleKey: "oerSubtitle",
    bodyKey: "biochemistryBody",
    emphasisKey: "biochemistryEmphasis",
    href: "/theory/biochemia",
    icon: "🧬",
    color: "#f59e0b",
    domainCount: 1,
    topicCount: 10,
  },
  {
    key: "neurobiology",
    subtitleKey: "oerSubtitle",
    bodyKey: "neurobiologyBody",
    emphasisKey: "neurobiologyEmphasis",
    href: "/theory/neurobiologia",
    icon: "🧠",
    color: "#9333ea",
    domainCount: 1,
    topicCount: 10,
  },
  {
    key: "pharmacology",
    subtitleKey: "oerSubtitle",
    bodyKey: "pharmacologyBody",
    emphasisKey: "pharmacologyEmphasis",
    href: "/theory/farmakologia",
    icon: "💊",
    color: "#0d9488",
    domainCount: 1,
    topicCount: 10,
  },
  {
    key: "informatics",
    subtitleKey: "oerSubtitle",
    bodyKey: "informaticsBody",
    emphasisKey: "informaticsEmphasis",
    href: "/theory/informatyka",
    icon: "💻",
    color: "#0891b2",
    domainCount: 1,
    topicCount: 10,
  },
];

/** The eight anatomy domains shown on the landing page. */
export const ANATOMY_DOMAINS: {
  key: DomainKey;
  bodyKey: DomainKey;
  icon: string;
  color: string;
  tileClass: string;
}[] = [
  {
    key: "osteology",
    bodyKey: "osteologyBody",
    icon: "🦴",
    color: "#dc2626",
    tileClass: "bg-gradient-to-br from-red-600 to-rose-700 text-white shadow-sm ring-1 ring-inset ring-white/15",
  },
  {
    key: "myology",
    bodyKey: "myologyBody",
    icon: "💪",
    color: "#e11d48",
    tileClass: "bg-gradient-to-br from-rose-600 to-pink-700 text-white shadow-sm ring-1 ring-inset ring-white/15",
  },
  {
    key: "nervous",
    bodyKey: "nervousBody",
    icon: "🧠",
    color: "#9333ea",
    tileClass: "bg-gradient-to-br from-purple-600 to-fuchsia-700 text-white shadow-sm ring-1 ring-inset ring-white/15",
  },
  {
    key: "endocrine",
    bodyKey: "endocrineBody",
    icon: "🔬",
    color: "#d97706",
    tileClass: "bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-sm ring-1 ring-inset ring-white/15",
  },
  {
    key: "cardioResp",
    bodyKey: "cardioRespBody",
    icon: "❤️",
    color: "#dc2626",
    tileClass: "bg-gradient-to-br from-red-600 to-rose-600 text-white shadow-sm ring-1 ring-inset ring-white/15",
  },
  {
    key: "digestive",
    bodyKey: "digestiveBody",
    icon: "🍽️",
    color: "#0d9488",
    tileClass: "bg-gradient-to-br from-teal-600 to-cyan-700 text-white shadow-sm ring-1 ring-inset ring-white/15",
  },
  {
    key: "urogenital",
    bodyKey: "urogenitalBody",
    icon: "🫘",
    color: "#ea580c",
    tileClass: "bg-gradient-to-br from-orange-500 to-amber-600 text-white shadow-sm ring-1 ring-inset ring-white/15",
  },
  {
    key: "sensory",
    bodyKey: "sensoryBody",
    icon: "👁️",
    color: "#2563eb",
    tileClass: "bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-sm ring-1 ring-inset ring-white/15",
  },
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
