import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { SPORTNOTES_COURSES, getCourseBySlug } from "./courses";
import { normalizeCkeTrap } from "@/types/courses";
import { getFigureById } from "./textbook-figures";
import { getTheorySectionWithDomain, type TheorySubject } from "@/server";

const MANIFEST_PATH = path.resolve(
  process.cwd(),
  "src",
  "data",
  "cke-exams",
  "cke-sheets-manifest.json",
);

const COURSES_DATA_FILES = [
  path.resolve(process.cwd(), "src", "data", "courses.ts"),
  path.resolve(process.cwd(), "src", "data", "courses", "biologia-matura.ts"),
  path.resolve(
    process.cwd(),
    "src",
    "data",
    "courses",
    "biologia-matura",
    "moduly-1-2.ts",
  ),
  path.resolve(
    process.cwd(),
    "src",
    "data",
    "courses",
    "biologia-matura",
    "moduly-3-4.ts",
  ),
  path.resolve(
    process.cwd(),
    "src",
    "data",
    "courses",
    "biologia-matura",
    "moduly-5-6.ts",
  ),
  path.resolve(
    process.cwd(),
    "src",
    "data",
    "courses",
    "biologia-matura",
    "moduly-7-8.ts",
  ),
  path.resolve(
    process.cwd(),
    "src",
    "data",
    "courses",
    "biologia-matura",
    "moduly-9-10.ts",
  ),
  path.resolve(process.cwd(), "src", "data", "courses", "chemia-matura.ts"),
  path.resolve(
    process.cwd(),
    "src",
    "data",
    "courses",
    "chemia-matura",
    "moduly-1-2.ts",
  ),
  path.resolve(
    process.cwd(),
    "src",
    "data",
    "courses",
    "chemia-matura",
    "moduly-3-4.ts",
  ),
  path.resolve(
    process.cwd(),
    "src",
    "data",
    "courses",
    "chemia-matura",
    "moduly-5-6.ts",
  ),
  path.resolve(
    process.cwd(),
    "src",
    "data",
    "courses",
    "chemia-matura",
    "moduly-7-8.ts",
  ),
  path.resolve(
    process.cwd(),
    "src",
    "data",
    "courses",
    "chemia-matura",
    "moduly-9-10.ts",
  ),
];

const RAW_HTML_ENTITY_REGEX =
  /&(?:[a-zA-Z][a-zA-Z0-9]{1,12}|#[0-9]{2,6}|#x[0-9a-fA-F]{2,6});/g;

describe("SportNotes Courses & Flagship Matura Blueprint", () => {
  it("exposes complete 10-module / 40-lesson Biologia PR and 10-module / 40-lesson Chemia PR courses under matura-cke track", () => {
    const bio = getCourseBySlug("matura-biologia-rozszerzona");
    const chem = getCourseBySlug("matura-chemia-rozszerzona");

    expect(bio).toBeDefined();
    expect(chem).toBeDefined();
    expect(bio?.track).toBe("matura-cke");
    expect(chem?.track).toBe("matura-cke");
    expect(bio?.modules).toHaveLength(10);
    expect(
      bio?.modules.reduce((sum, m) => sum + m.lessons.length, 0),
    ).toBe(40);
    expect(chem?.modules).toHaveLength(10);
    expect(
      chem?.modules.reduce((sum, m) => sum + m.lessons.length, 0),
    ).toBe(40);

    for (const [course, mod1Id] of [
      [bio!, "bio-mod-1"],
      [chem!, "chem-mod-1"],
    ] as const) {
      const mod1 = course.modules.find((m) => m.id === mod1Id);
      expect(mod1?.isFreePreview).toBe(true);
      expect(mod1?.lessons).toHaveLength(4);
      for (const lesson of mod1?.lessons ?? []) {
        expect(lesson.isFreePreview, `${lesson.id} free preview`).toBe(true);
      }

      for (const mod of course.modules.slice(1)) {
        expect(mod.lessons).toHaveLength(4);
        for (const lesson of mod.lessons) {
          expect(lesson.isFreePreview, `${lesson.id} non-preview`).toBe(false);
        }
      }
    }
  });

  it("keeps Sport & Health courses cleanly separated under sport-zdrowie track", () => {
    const sportCourses = SPORTNOTES_COURSES.filter(
      (c) => c.track === "sport-zdrowie",
    );
    expect(sportCourses).toHaveLength(2);
  });

  it("marks strictly Biologia PR and Chemia PR as available, removes Informatyka & legacy biochemia-sportu stub, and marks all 4 planned courses as coming_soon", () => {
    expect(getCourseBySlug("matura-informatyka-rozszerzona")).toBeUndefined();
    expect(
      getCourseBySlug("biochemia-sportu-i-suplementacja-evidence-based"),
    ).toBeUndefined();

    const availableSlugs = SPORTNOTES_COURSES.filter(
      (c) => c.availability === "available",
    )
      .map((c) => c.slug)
      .sort();
    expect(availableSlugs).toEqual([
      "matura-biologia-rozszerzona",
      "matura-chemia-rozszerzona",
    ]);

    const comingSoonSlugs = SPORTNOTES_COURSES.filter(
      (c) => c.availability === "coming_soon",
    )
      .map((c) => c.slug)
      .sort();
    expect(comingSoonSlugs).toEqual([
      "anatomia-funkcjonalna-i-biomechanika-ruchu",
      "fizjologia-wysilku-i-programowanie-treningowe",
      "matura-fizyka-rozszerzona",
      "matura-matematyka-rozszerzona",
    ]);
  });

  it("validates every single one of the 80 flagship Matura PR lessons (40 Bio + 40 Chem) for rich content, drills, traps, static MP3 audio, and deep-links", () => {
    const manifest = JSON.parse(
      fs.readFileSync(MANIFEST_PATH, "utf-8"),
    ) as Record<string, unknown>;

    for (const [slug, subj] of [
      ["matura-biologia-rozszerzona", "biologia"],
      ["matura-chemia-rozszerzona", "chemia"],
    ] as const) {
      const course = getCourseBySlug(slug);
      expect(course).toBeDefined();

      for (const mod of course?.modules ?? []) {
        for (const lesson of mod.lessons) {
          expect(
            lesson.estimatedMinutes,
            `${lesson.id} estimatedMinutes`,
          ).toBeGreaterThanOrEqual(8);
          expect(
            lesson.estimatedMinutes,
            `${lesson.id} estimatedMinutes upper bound`,
          ).toBeLessThanOrEqual(25);
          expect(
            lesson.examWeightLabel?.trim().length ?? 0,
            `${lesson.id} examWeightLabel`,
          ).toBeGreaterThan(5);

          expect(
            lesson.coreExplanation?.length ?? 0,
            `${lesson.id} coreExplanation paragraphs`,
          ).toBeGreaterThanOrEqual(3);
          for (const para of lesson.coreExplanation ?? []) {
            expect(para.trim().length).toBeGreaterThan(40);
            expect(para.trim()).not.toMatch(/^(?:w tej lekcji|zapraszamy)/i);
          }

          expect(lesson.summary.trim()).not.toMatch(/^(?:w tej lekcji|zapraszamy)/i);
          expect(lesson.summary.trim().length).toBeGreaterThan(30);

          const audioWords = (lesson.audioSummaryScript ?? "")
            .trim()
            .split(/\s+/)
            .filter(Boolean);
          expect(
            audioWords.length,
            `${lesson.id} audioSummaryScript word count`,
          ).toBeGreaterThanOrEqual(50);

          expect(
            lesson.audioUrl,
            `${lesson.id} audioUrl`,
          ).toMatch(/^\/audio\/courses\/course-matura-(?:biologia|chemia)-pr\/.+\.mp3$/);
          const audioDiskPath = path.resolve(
            process.cwd(),
            "public",
            lesson.audioUrl!.replace(/^\//, ""),
          );
          expect(
            fs.existsSync(audioDiskPath),
            `Missing static MP3 on disk for ${lesson.id}: ${audioDiskPath}`,
          ).toBe(true);
          expect(
            fs.statSync(audioDiskPath).size,
            `MP3 too small for ${lesson.id}`,
          ).toBeGreaterThan(4096);

          expect(
            lesson.ckeTraps?.length ?? 0,
            `${lesson.id} ckeTraps count`,
          ).toBeGreaterThanOrEqual(2);
          for (const rawTrap of lesson.ckeTraps ?? []) {
            const trap = normalizeCkeTrap(rawTrap);
            expect(trap.wrongAnswer.trim().length, `${lesson.id} wrongAnswer`).toBeGreaterThan(15);
            expect(trap.correctAnswer.trim().length, `${lesson.id} correctAnswer`).toBeGreaterThan(20);
            expect(trap.examinerReason.trim().length, `${lesson.id} examinerReason`).toBeGreaterThan(15);
          }

          const drills = lesson.interactiveDrills ?? [];
          expect(
            drills.length,
            `${lesson.id} interactiveDrills count`,
          ).toBeGreaterThanOrEqual(2);
          const openDrills = drills.filter((d) => d.type === "open-rubric");
          expect(
            openDrills.length,
            `${lesson.id} requires >= 1 open-rubric drill`,
          ).toBeGreaterThanOrEqual(1);
          for (const openDrill of openDrills) {
            if (openDrill.type === "open-rubric") {
              expect(
                openDrill.rubricChecklist.length,
                `${lesson.id} rubricChecklist`,
              ).toBeGreaterThanOrEqual(3);
              expect(openDrill.modelAnswer.trim().length).toBeGreaterThan(25);
            }
          }

          expect(
            lesson.realCkePracticeLinks?.length ?? 0,
            `${lesson.id} realCkePracticeLinks`,
          ).toBeGreaterThanOrEqual(1);
          for (const link of lesson.realCkePracticeLinks ?? []) {
            const url = new URL(link.href, "https://sportnotes.pl");
            const arkuszId = url.searchParams.get("arkusz");
            expect(arkuszId, `${lesson.id} arkusz param`).toBeTruthy();
            expect(
              Object.prototype.hasOwnProperty.call(manifest, arkuszId!),
              `Missing CKE sheet in manifest: ${arkuszId}`,
            ).toBe(true);
          }

          expect(lesson.relatedChapter?.href).toBe(lesson.relatedTheoryPath);
          const pathRegex =
            subj === "biologia"
              ? /^\/theory\/biologia\/([^/?#]+)$/
              : /^\/theory\/chemia\/([^/?#]+)$/;
          const match = lesson.relatedTheoryPath.match(pathRegex);
          expect(match, `${lesson.id} relatedTheoryPath format`).toBeTruthy();
          const resolved = getTheorySectionWithDomain(subj, match![1]);
          expect(
            resolved,
            `Broken ${subj} chapter ${lesson.relatedTheoryPath} in ${lesson.id}`,
          ).toBeDefined();

          if (subj === "biologia" || subj === "chemia") {
            expect(
              lesson.coreExplanation?.length ?? 0,
              `${lesson.id} masterclass requires >= 4 coreExplanation paragraphs`,
            ).toBeGreaterThanOrEqual(4);
            const coreLen = (lesson.coreExplanation ?? []).join(" ").trim().length;
            expect(
              coreLen,
              `${lesson.id} coreExplanation length (${coreLen})`,
            ).toBeGreaterThanOrEqual(1400);

            expect(
              lesson.comparisonMatrix,
              `${lesson.id} missing comparisonMatrix`,
            ).toBeDefined();
            expect(
              lesson.comparisonMatrix!.headers.length,
              `${lesson.id} comparisonMatrix headers`,
            ).toBeGreaterThanOrEqual(3);
            expect(
              lesson.comparisonMatrix!.rows.length,
              `${lesson.id} comparisonMatrix rows`,
            ).toBeGreaterThanOrEqual(4);
            for (const row of lesson.comparisonMatrix!.rows) {
              expect(row.length, `${lesson.id} matrix row width`).toBe(
                lesson.comparisonMatrix!.headers.length,
              );
            }

            expect(
              lesson.methodologyBox,
              `${lesson.id} missing methodologyBox`,
            ).toBeDefined();
            expect(lesson.methodologyBox!.title.trim().length).toBeGreaterThan(5);
            expect(lesson.methodologyBox!.scenario.trim().length).toBeGreaterThan(25);
            expect(lesson.methodologyBox!.researchProblem.trim().length).toBeGreaterThan(15);
            expect(lesson.methodologyBox!.hypothesis.trim().length).toBeGreaterThan(15);
            expect(
              lesson.methodologyBox!.hypothesis.trim().endsWith("?"),
              `${lesson.id} hypothesis must NOT end with '?'`,
            ).toBe(false);
            expect(lesson.methodologyBox!.independentVariable.trim().length).toBeGreaterThan(4);
            expect(lesson.methodologyBox!.dependentVariable.trim().length).toBeGreaterThan(4);
            expect(lesson.methodologyBox!.controlSetup.trim().length).toBeGreaterThan(20);
            expect(lesson.methodologyBox!.expectedConclusion.trim().length).toBeGreaterThan(20);

            expect(
              lesson.keyTakeaways.length,
              `${lesson.id} keyTakeaways`,
            ).toBeGreaterThanOrEqual(4);
            expect(
              lesson.ckeTraps?.length ?? 0,
              `${lesson.id} ckeTraps count`,
            ).toBeGreaterThanOrEqual(4);
            for (const rawTrap of lesson.ckeTraps ?? []) {
              const trap = normalizeCkeTrap(rawTrap);
              expect(
                trap.correctAnswer,
                `${lesson.id} trap correctAnswer should highlight CKE keywords with <strong>`,
              ).toContain("<strong>");
            }

            const masterDrills = lesson.interactiveDrills ?? [];
            expect(
              masterDrills.length,
              `${lesson.id} interactiveDrills count`,
            ).toBeGreaterThanOrEqual(6);
            const masterOpen = masterDrills.filter((d) => d.type === "open-rubric");
            expect(
              masterOpen.length,
              `${lesson.id} open-rubric drills count`,
            ).toBeGreaterThanOrEqual(3);
            for (const d of masterOpen) {
              if (d.type === "open-rubric") {
                expect(
                  d.modelAnswer,
                  `${lesson.id}.${d.id} modelAnswer must highlight CKE keywords with <strong>`,
                ).toContain("<strong>");
              }
            }
          }

          if (subj === "chemia") {
            expect(
              lesson.estimatedMinutes,
              `${lesson.id} Chemistry estimatedMinutes`,
            ).toBeGreaterThanOrEqual(18);
            expect(
              lesson.workedExamples,
              `${lesson.id} missing workedExamples`,
            ).toBeDefined();
            expect(
              lesson.workedExamples!.length,
              `${lesson.id} workedExamples count`,
            ).toBeGreaterThanOrEqual(1);
            for (const ex of lesson.workedExamples!) {
              expect(ex.title.trim().length, `${lesson.id} workedExample title`).toBeGreaterThan(10);
              expect(ex.taskPrompt.trim().length, `${lesson.id} workedExample taskPrompt`).toBeGreaterThan(10);
              expect(ex.givenAndEquation.trim().length, `${lesson.id} workedExample givenAndEquation`).toBeGreaterThan(10);
              expect(ex.finalAnswer.trim().length, `${lesson.id} workedExample finalAnswer`).toBeGreaterThan(10);
              expect(ex.steps.length, `${lesson.id} workedExample steps`).toBeGreaterThanOrEqual(3);
            }
          }

          if (mod.id === "bio-mod-6" || mod.id === "bio-mod-7") {
            expect(
              lesson.atlasDeepLink?.href,
              `${lesson.id} must link to /atlas`,
            ).toBe("/atlas");
          }
        }
      }
    }
  });

  it("equips every active Matura course lesson with >= 2 CKE traps and valid practice links", () => {
    const maturaCourses = SPORTNOTES_COURSES.filter(
      (c) => c.track === "matura-cke" && c.availability === "available",
    );
    const manifest = JSON.parse(
      fs.readFileSync(MANIFEST_PATH, "utf-8"),
    ) as Record<string, unknown>;

    for (const course of maturaCourses) {
      for (const mod of course.modules) {
        for (const lesson of mod.lessons) {
          expect(
            lesson.ckeTraps?.length ?? 0,
            `${lesson.id} traps`,
          ).toBeGreaterThanOrEqual(2);

          const practiceLinks =
            lesson.realCkePracticeLinks ?? lesson.ckePractice ?? [];
          expect(
            practiceLinks.length,
            `${lesson.id} cke practice links`,
          ).toBeGreaterThanOrEqual(1);

          for (const link of practiceLinks) {
            const url = new URL(link.href, "https://sportnotes.pl");
            const arkuszId = url.searchParams.get("arkusz");
            expect(arkuszId, `${lesson.id} arkusz param`).toBeTruthy();
            expect(
              Object.prototype.hasOwnProperty.call(manifest, arkuszId!),
              `Missing CKE sheet in manifest: ${arkuszId}`,
            ).toBe(true);
          }

          if (!lesson.interactiveDrills?.length) {
            expect(
              lesson.recallChecklist?.length ?? 0,
              `${lesson.id} recallChecklist`,
            ).toBeGreaterThanOrEqual(3);
          }
        }
      }
    }
  });

  it("resolves every referenced figureId and chapter route in every course lesson", () => {
    for (const course of SPORTNOTES_COURSES) {
      for (const mod of course.modules) {
        for (const lesson of mod.lessons) {
          if (lesson.figureId) {
            expect(
              getFigureById(lesson.figureId),
              `Missing figure ${lesson.figureId} in ${lesson.id}`,
            ).toBeDefined();
          }

          const match = lesson.relatedTheoryPath.match(
            /^\/theory\/([^/]+)\/([^/?#]+)$/,
          );
          if (match) {
            const [, subject, chapterId] = match;
            const resolved = getTheorySectionWithDomain(
              subject as TheorySubject,
              chapterId,
            );
            expect(
              resolved,
              `Broken relatedTheoryPath ${lesson.relatedTheoryPath} in ${lesson.id}`,
            ).toBeDefined();
          }
        }
      }
    }
  });

  it("contains zero raw HTML entities across all course source modules", () => {
    for (const filePath of COURSES_DATA_FILES) {
      const content = fs.readFileSync(filePath, "utf-8");
      const matches = content.match(RAW_HTML_ENTITY_REGEX) ?? [];
      expect(matches, `Unexpected raw HTML entities in ${filePath}`).toEqual(
        [],
      );
    }
  });
});
