import type { Dictionary } from "@/i18n";

type SubjectKey = keyof Dictionary["subjects"];
type DomainKey = keyof Dictionary["domains"];

export interface SubjectAccent {
  color: string;
  icon: string;
  squircleClass: string;
  pillClass: string;
  barClass: string;
}

export const SUBJECT_ACCENTS: Record<string, SubjectAccent> = {
  anatomy: {
    color: "#3a5062",
    icon: "🩺",
    squircleClass:
      "bg-[#3a5062] text-white shadow-sm ring-1 ring-inset ring-white/15",
    pillClass:
      "border-slate-300 bg-slate-100 text-slate-800 dark:border-slate-500/35 dark:bg-slate-500/15 dark:text-slate-200",
    barClass: "bg-[#3a5062] dark:bg-[#5c7d99]",
  },
  physiology: {
    color: "#e63946",
    icon: "🫀",
    squircleClass:
      "bg-[#e63946] text-white shadow-sm ring-1 ring-inset ring-white/15",
    pillClass:
      "border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-500/30 dark:bg-rose-500/15 dark:text-rose-300",
    barClass: "bg-[#e63946] dark:bg-rose-500",
  },
  biology: {
    color: "#2e7d32",
    icon: "🌿",
    squircleClass:
      "bg-[#2e7d32] text-white shadow-sm ring-1 ring-inset ring-white/15",
    pillClass:
      "border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300",
    barClass: "bg-[#2e7d32] dark:bg-emerald-500",
  },
  chemistry: {
    color: "#6a1b9a",
    icon: "🧪",
    squircleClass:
      "bg-[#6a1b9a] text-white shadow-sm ring-1 ring-inset ring-white/15",
    pillClass:
      "border-purple-200 bg-purple-50 text-purple-900 dark:border-purple-500/30 dark:bg-purple-500/15 dark:text-purple-300",
    barClass: "bg-[#6a1b9a] dark:bg-purple-500",
  },
  physics: {
    color: "#0284c7",
    icon: "⚡",
    squircleClass:
      "bg-[#0284c7] text-white shadow-sm ring-1 ring-inset ring-white/15",
    pillClass:
      "border-sky-200 bg-sky-50 text-sky-900 dark:border-sky-500/30 dark:bg-sky-500/15 dark:text-sky-300",
    barClass: "bg-[#0284c7] dark:bg-sky-500",
  },
  mathematics: {
    color: "#d97706",
    icon: "📐",
    squircleClass:
      "bg-[#d97706] text-white shadow-sm ring-1 ring-inset ring-white/15",
    pillClass:
      "border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-300",
    barClass: "bg-[#d97706] dark:bg-amber-500",
  },
  biochemistry: {
    color: "#059669",
    icon: "🧬",
    squircleClass:
      "bg-[#059669] text-white shadow-sm ring-1 ring-inset ring-white/15",
    pillClass:
      "border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300",
    barClass: "bg-[#059669] dark:bg-emerald-500",
  },
  neurobiology: {
    color: "#db2777",
    icon: "🧠",
    squircleClass:
      "bg-[#db2777] text-white shadow-sm ring-1 ring-inset ring-white/15",
    pillClass:
      "border-pink-200 bg-pink-50 text-pink-900 dark:border-pink-500/30 dark:bg-pink-500/15 dark:text-pink-300",
    barClass: "bg-[#db2777] dark:bg-pink-500",
  },
  pharmacology: {
    color: "#dc2626",
    icon: "💊",
    squircleClass:
      "bg-[#dc2626] text-white shadow-sm ring-1 ring-inset ring-white/15",
    pillClass:
      "border-red-200 bg-red-50 text-red-900 dark:border-red-500/30 dark:bg-red-500/15 dark:text-red-300",
    barClass: "bg-[#dc2626] dark:bg-red-500",
  },
  informatics: {
    color: "#4f46e5",
    icon: "💻",
    squircleClass:
      "bg-[#4f46e5] text-white shadow-sm ring-1 ring-inset ring-white/15",
    pillClass:
      "border-indigo-200 bg-indigo-50 text-indigo-900 dark:border-indigo-500/30 dark:bg-indigo-500/15 dark:text-indigo-300",
    barClass: "bg-[#4f46e5] dark:bg-indigo-500",
  },
  examSheetsBiology: {
    color: "#455a64",
    icon: "📝",
    squircleClass:
      "bg-[#455a64] text-white shadow-sm ring-1 ring-inset ring-white/15",
    pillClass:
      "border-slate-300 bg-slate-100 text-slate-800 dark:border-slate-500/35 dark:bg-slate-500/15 dark:text-slate-200",
    barClass: "bg-[#455a64] dark:bg-slate-400",
  },
  examSheetsChemistry: {
    color: "#37474f",
    icon: "📝",
    squircleClass:
      "bg-[#37474f] text-white shadow-sm ring-1 ring-inset ring-white/15",
    pillClass:
      "border-slate-300 bg-slate-100 text-slate-800 dark:border-slate-500/35 dark:bg-slate-500/15 dark:text-slate-200",
    barClass: "bg-[#37474f] dark:bg-slate-400",
  },
};

const SLUG_TO_ACCENT_KEY: Record<string, string> = {
  anatomia: "anatomy",
  anatomy: "anatomy",
  fizjologia: "physiology",
  physiology: "physiology",
  biologia: "biology",
  biology: "biology",
  examSheetsBiology: "examSheetsBiology",
  chemia: "chemistry",
  chemistry: "chemistry",
  examSheetsChemistry: "examSheetsChemistry",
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
    color: "#3a5062",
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
    color: "#e63946",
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
    color: "#2e7d32",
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
    color: "#6a1b9a",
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
    color: "#0284c7",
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
    color: "#d97706",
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
    color: "#059669",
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
    color: "#db2777",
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
    color: "#dc2626",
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
    color: "#4f46e5",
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
    color: "#4a90d9",
    tileClass: "bg-[#4a90d9] text-white shadow-sm ring-1 ring-inset ring-white/15",
  },
  {
    key: "myology",
    bodyKey: "myologyBody",
    icon: "💪",
    color: "#e74c3c",
    tileClass: "bg-[#e74c3c] text-white shadow-sm ring-1 ring-inset ring-white/15",
  },
  {
    key: "nervous",
    bodyKey: "nervousBody",
    icon: "🧠",
    color: "#2ecc71",
    tileClass: "bg-[#2ecc71] text-white shadow-sm ring-1 ring-inset ring-white/15",
  },
  {
    key: "endocrine",
    bodyKey: "endocrineBody",
    icon: "🔬",
    color: "#9b59b6",
    tileClass: "bg-[#9b59b6] text-white shadow-sm ring-1 ring-inset ring-white/15",
  },
  {
    key: "cardioResp",
    bodyKey: "cardioRespBody",
    icon: "❤️",
    color: "#f39c12",
    tileClass: "bg-[#f39c12] text-white shadow-sm ring-1 ring-inset ring-white/15",
  },
  {
    key: "digestive",
    bodyKey: "digestiveBody",
    icon: "🍽️",
    color: "#1abc9c",
    tileClass: "bg-[#1abc9c] text-white shadow-sm ring-1 ring-inset ring-white/15",
  },
  {
    key: "urogenital",
    bodyKey: "urogenitalBody",
    icon: "🫘",
    color: "#e67e22",
    tileClass: "bg-[#e67e22] text-white shadow-sm ring-1 ring-inset ring-white/15",
  },
  {
    key: "sensory",
    bodyKey: "sensoryBody",
    icon: "👁️",
    color: "#3498db",
    tileClass: "bg-[#3498db] text-white shadow-sm ring-1 ring-inset ring-white/15",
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
