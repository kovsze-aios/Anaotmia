export type CourseAvailability = "available" | "coming_soon";

export type CourseExamSubject =
  | "biologia"
  | "chemia"
  | "matematyka"
  | "fizyka";

export type SportNotesCourseTrack = "matura-cke" | "sport-zdrowie";

export type SportNotesCourseCategory =
  | "anatomia-biomechanika"
  | "fizjologia-treningu"
  | "biochemia-sportu"
  | "matura-cke";

/** Upgraded CKE trap schema used across all Biology PR lessons and upcoming Chemistry PR modules. */
export interface CkeTrapComparison {
  wrongAnswer: string;
  correctAnswer: string;
  examinerReason: string;
}

/** Legacy trap shape preserved for backward compatibility until Chemistry Step 2 migration. */
export interface LegacyCkeTrapComparison {
  mistake: string;
  modelAnswer: string;
  whyZeroPoints: string;
}

export type AnyCkeTrapComparison = CkeTrapComparison | LegacyCkeTrapComparison;

export interface CkePracticeLink {
  label: string;
  href: string;
  taskHint?: string;
}

export interface CourseRelatedLink {
  label: string;
  href: string;
}

export interface TfInteractiveDrill {
  id: string;
  type: "tf";
  /** Statement evaluated as Prawda / Fałsz. */
  statement: string;
  isTrue: boolean;
  explanation: string;
}

export interface McqInteractiveDrill {
  id: string;
  type: "mcq";
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface OpenRubricInteractiveDrill {
  id: string;
  type: "open-rubric";
  operationalVerb: string;
  pointsLabel?: string;
  prompt: string;
  modelAnswer: string;
  rubricChecklist: string[];
}

export type CourseInteractiveDrill =
  | TfInteractiveDrill
  | McqInteractiveDrill
  | OpenRubricInteractiveDrill;

export interface LessonComparisonMatrix {
  title: string;
  headers: string[];
  rows: string[][];
  caption?: string;
}

export interface LessonMethodologyBox {
  title: string;
  scenario: string;
  researchProblem: string;
  hypothesis: string;
  independentVariable: string;
  dependentVariable: string;
  controlSetup: string;
  expectedConclusion: string;
}

export interface LessonWorkedExample {
  title: string;
  taskPrompt: string;
  givenAndEquation: string;
  steps: string[];
  finalAnswer: string;
}

export interface SportNotesLesson {
  id: string;
  title: string;
  duration: string;
  estimatedMinutes?: number;
  examWeightLabel?: string;
  isFreePreview: boolean;
  relatedTheoryPath: string;
  relatedChapter?: CourseRelatedLink;
  summary: string;
  /** Structured Przyczyna -> Mechanizm -> Skutek paragraphs (supports HTML tags and KaTeX/\ce{...}). */
  coreExplanation?: string[];
  /** Optional CKE comparative table rendered inside the lesson panel. */
  comparisonMatrix?: LessonComparisonMatrix;
  /** Optional CKE experimental methodology checkpoint box. */
  methodologyBox?: LessonMethodologyBox;
  /** Optional step-by-step CKE worked calculation / synthesis / analytical example cards. */
  workedExamples?: LessonWorkedExample[];
  /** Legacy / fallback HTML prose. */
  contentHtml: string;
  keyTakeaways: string[];
  figureId?: string;
  ckeTraps?: AnyCkeTrapComparison[];
  interactiveDrills?: CourseInteractiveDrill[];
  audioSummaryScript?: string;
  audioUrl?: string;
  realCkePracticeLinks?: CkePracticeLink[];
  ckePractice?: CkePracticeLink[];
  atlasDeepLink?: CourseRelatedLink;
  recallChecklist?: string[];
}

export interface SportNotesModule {
  id: string;
  title: string;
  isFreePreview?: boolean;
  lessons: SportNotesLesson[];
}

export interface SportNotesCourse {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  availability: CourseAvailability;
  track: SportNotesCourseTrack;
  category: SportNotesCourseCategory;
  categoryLabel: string;
  level: "Podstawowy" | "Średniozaawansowany" | "Zaawansowany";
  duration: string;
  examSubject?: CourseExamSubject;
  supportedFormulas?: Array<"2015" | "2023">;
  examSheetHubPath?: string;
  plannedScope?: string[];
  relatedTheoryHubPath?: string;
  modules: SportNotesModule[];
}

/**
 * Reusable course factory schema for Polish Matura subjects (Biologia, Chemia,
 * and future subjects like Matematyka / Fizyka).
 */
export interface MaturaCourseBlueprint {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  availability?: CourseAvailability;
  examSubject: CourseExamSubject;
  categoryLabel: string;
  level: "Podstawowy" | "Średniozaawansowany" | "Zaawansowany";
  duration: string;
  supportedFormulas: Array<"2015" | "2023">;
  examSheetHubPath: string;
  plannedScope?: string[];
  modules: SportNotesModule[];
}

/** Normalizes legacy and modern CKE trap shapes into a uniform representation. */
export function normalizeCkeTrap(
  trap: AnyCkeTrapComparison,
): CkeTrapComparison {
  if ("wrongAnswer" in trap) {
    return trap;
  }
  return {
    wrongAnswer: trap.mistake,
    correctAnswer: trap.modelAnswer,
    examinerReason: trap.whyZeroPoints,
  };
}

/** Returns numeric study minutes for a lesson, falling back to parsing `duration` or 15 min. */
export function getLessonEstimatedMinutes(lesson: SportNotesLesson): number {
  if (
    typeof lesson.estimatedMinutes === "number" &&
    Number.isFinite(lesson.estimatedMinutes) &&
    lesson.estimatedMinutes > 0
  ) {
    return Math.round(lesson.estimatedMinutes);
  }
  const match = lesson.duration.match(/(\d+)/);
  if (match) {
    const parsed = Number.parseInt(match[1], 10);
    if (Number.isFinite(parsed) && parsed > 0) return parsed;
  }
  return 15;
}
