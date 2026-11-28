import { describe, expect, it } from "vitest";
import { getTheoryDomains, getTheorySectionWithDomain } from "@/server";
import {
  BIOLOGY_CKE_TASKS,
  CHEMISTRY_CKE_TASKS,
  PDF_OVERLAYS_BY_SHEET,
  buildDefaultAnimatedSteps,
  filterCkeTasks,
  getCkeExamSheets,
  getCkeTasksForChapter,
  getPdfOverlaysForPage,
} from "./index";

describe("1:1 Full CKE Exam Corpus, Media & Animated Walkthroughs", () => {
  it("provides full extracted Biology and Chemistry exam sheets (>20 bundles and >40 subtasks each)", () => {
    expect(BIOLOGY_CKE_TASKS.length).toBeGreaterThan(20);
    expect(CHEMISTRY_CKE_TASKS.length).toBeGreaterThan(20);

    const bioSubtasks = BIOLOGY_CKE_TASKS.flatMap((t) => t.subTasks ?? []);
    const chemSubtasks = CHEMISTRY_CKE_TASKS.flatMap((t) => t.subTasks ?? []);
    expect(bioSubtasks.length).toBeGreaterThan(40);
    expect(chemSubtasks.length).toBeGreaterThan(40);

    expect(BIOLOGY_CKE_TASKS.some((t) => (t.media?.length ?? 0) > 0)).toBe(true);
    expect(CHEMISTRY_CKE_TASKS.some((t) => (t.media?.length ?? 0) > 0)).toBe(true);

    expect(bioSubtasks.some((st) => Boolean(st.interactiveTableData?.rows.length))).toBe(true);
    expect(chemSubtasks.some((st) => Boolean(st.interactiveTableData?.rows.length))).toBe(true);

    for (const sub of [...bioSubtasks.slice(0, 15), ...chemSubtasks.slice(0, 15)]) {
      expect(sub.animatedSteps.length).toBe(4);
      expect(sub.animatedSteps.map((s) => s.phase)).toEqual([
        "analiza-ryciny",
        "czasownik-operacyjny",
        "mechanizm",
        "klucz-cke",
      ]);
    }
  });

  it("groups Biology and Chemistry tasks into ordered full CKE sheets covering 2015–2024 and both formulas", () => {
    const bioSheets = getCkeExamSheets("biologia");
    const chemSheets = getCkeExamSheets("chemia");

    expect(bioSheets.length).toBeGreaterThanOrEqual(10);
    expect(chemSheets.length).toBeGreaterThanOrEqual(10);

    const bioSubtasks = BIOLOGY_CKE_TASKS.flatMap((t) => t.subTasks ?? []);
    const chemSubtasks = CHEMISTRY_CKE_TASKS.flatMap((t) => t.subTasks ?? []);
    expect(bioSubtasks.length).toBeGreaterThan(500);
    expect(chemSubtasks.length).toBeGreaterThan(450);

    expect(new Set(bioSheets.map((s) => s.formula))).toEqual(
      new Set(["2015", "2023"]),
    );
    expect(new Set(chemSheets.map((s) => s.formula))).toEqual(
      new Set(["2015", "2023"]),
    );

    const expectedYears = [
      2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024,
    ];
    for (const year of expectedYears) {
      const bioSheet = bioSheets.find((s) => s.year === year);
      const chemSheet = chemSheets.find((s) => s.year === year);
      expect(bioSheet, `Missing Biology CKE sheet for ${year}`).toBeDefined();
      expect(chemSheet, `Missing Chemistry CKE sheet for ${year}`).toBeDefined();
      expect(bioSheet!.totalPoints).toBeGreaterThanOrEqual(58);
      expect(chemSheet!.totalPoints).toBeGreaterThanOrEqual(58);
      expect(bioSheet!.pageImageUrls?.length ?? 0).toBeGreaterThanOrEqual(20);
      expect(chemSheet!.pageImageUrls?.length ?? 0).toBeGreaterThanOrEqual(18);
    }

    const bio2024 = bioSheets.find((s) => s.year === 2024 && s.month === "maj");
    const bio2023 = bioSheets.find((s) => s.year === 2023 && s.month === "maj");
    const chem2024 = chemSheets.find((s) => s.year === 2024 && s.month === "maj");
    const chem2023 = chemSheets.find((s) => s.year === 2023 && s.month === "maj");

    expect(bio2024?.totalPoints).toBe(60);
    expect(bio2023?.totalPoints).toBe(60);
    expect(chem2024?.totalPoints).toBe(60);
    expect(chem2023?.totalPoints).toBe(60);

    expect(bio2024?.pageImageUrls?.length).toBeGreaterThanOrEqual(28);
    expect(chem2024?.pageImageUrls?.length).toBeGreaterThanOrEqual(28);

    for (const sh of [...bioSheets, ...chemSheets]) {
      expect(sh.pageImageUrls?.length ?? 0).toBeGreaterThan(0);
    }
    expect(getCkeExamSheets("fizyka")).toEqual([]);
    expect(getCkeExamSheets("matematyka")).toEqual([]);

    const bio2024Page4 = PDF_OVERLAYS_BY_SHEET["biologia-2024-maj-f2023"]?.["4"] ?? [];
    const bio2024Sub12 = bio2024Page4
      .filter((a) => a.subTaskNumber === "1.2")
      .map((a) => a.answerText);
    expect(bio2024Sub12).toEqual(["D", "B", "C"]);
  });

  it("supports chapter-level matching, subtask search, and default lemo-opuscar steps fallback", () => {
    const bioChTasks = getCkeTasksForChapter({
      subject: "biologia",
      chapterId: "bio1-czesc-17-aminokwasy-budowa-wlasciwosci-i-klasyfikacja",
      chapterTitle: "Aminokwasy i białka",
      sectionCode: "Dział I",
    });
    expect(bioChTasks.length).toBeGreaterThan(0);

    const chemCalcFiltered = filterCkeTasks(CHEMISTRY_CKE_TASKS, {
      formula: "2023",
      year: 2024,
      search: "oblicz",
    });
    expect(chemCalcFiltered.length).toBeGreaterThan(0);

    const fallbackSteps = buildDefaultAnimatedSteps({
      promptHtml: "<p>Wyjaśnij rolę ATP w transporcie aktywnym.</p>",
      operationalVerb: "Wyjaśnij",
      officialAnswerKey: "1 pkt za wskazanie hydrolizy ATP do ADP i Pi dostarczającej energii.",
    });
    expect(fallbackSteps).toHaveLength(4);
    expect(fallbackSteps[3].phase).toBe("klucz-cke");
  });

  it("deep-links every Biology and Chemistry CKE task, subtask, and PDF overlay to a real textbook chapter (0 broken links)", () => {
    const bioSlugs = new Set(
      getTheoryDomains("biologia").flatMap((d) => d.sections.map((s) => s.id)),
    );
    const chemSlugs = new Set(
      getTheoryDomains("chemia").flatMap((d) => d.sections.map((s) => s.id)),
    );

    expect(bioSlugs.size).toBeGreaterThan(500);
    expect(chemSlugs.size).toBeGreaterThan(150);

    for (const task of BIOLOGY_CKE_TASKS) {
      expect(task.relatedChapter, `Missing relatedChapter on ${task.id}`).toBeDefined();
      expect(task.relatedChapter!.subject).toBe("biologia");
      expect(bioSlugs.has(task.relatedChapter!.slug)).toBe(true);
      expect(task.relatedChapter!.href).toBe(`/theory/biologia/${task.relatedChapter!.slug}`);
      for (const sub of task.subTasks ?? []) {
        expect(sub.relatedChapter, `Missing relatedChapter on ${task.id} ${sub.subTaskNumber}`).toBeDefined();
        expect(bioSlugs.has(sub.relatedChapter!.slug)).toBe(true);
        expect(sub.relatedChapter!.href).toBe(`/theory/biologia/${sub.relatedChapter!.slug}`);
      }
    }

    for (const task of CHEMISTRY_CKE_TASKS) {
      expect(task.relatedChapter, `Missing relatedChapter on ${task.id}`).toBeDefined();
      expect(task.relatedChapter!.subject).toBe("chemia");
      expect(chemSlugs.has(task.relatedChapter!.slug)).toBe(true);
      expect(task.relatedChapter!.href).toBe(`/theory/chemia/${task.relatedChapter!.slug}`);
      for (const sub of task.subTasks ?? []) {
        expect(sub.relatedChapter, `Missing relatedChapter on ${task.id} ${sub.subTaskNumber}`).toBeDefined();
        expect(chemSlugs.has(sub.relatedChapter!.slug)).toBe(true);
        expect(sub.relatedChapter!.href).toBe(`/theory/chemia/${sub.relatedChapter!.slug}`);
      }
    }

    for (const [sheetId, pages] of Object.entries(PDF_OVERLAYS_BY_SHEET)) {
      const subject = sheetId.startsWith("biologia-")
        ? "biologia"
        : sheetId.startsWith("chemia-")
          ? "chemia"
          : null;
      if (!subject) continue;
      const valid = subject === "biologia" ? bioSlugs : chemSlugs;
      for (const anns of Object.values(pages)) {
        for (const ann of anns) {
          expect(ann.relatedChapter, `Missing relatedChapter on overlay ${ann.id}`).toBeDefined();
          expect(valid.has(ann.relatedChapter!.slug)).toBe(true);
          expect(getTheorySectionWithDomain(subject, ann.relatedChapter!.slug)).toBeTruthy();
        }
      }
    }

    // Supplemental Bio/Chem sheets also resolve via getPdfOverlaysForPage
    for (const sheet of [
      ...getCkeExamSheets("biologia"),
      ...getCkeExamSheets("chemia"),
    ]) {
      const subject = sheet.subject === "chemia" ? "chemia" : "biologia";
      const valid = subject === "biologia" ? bioSlugs : chemSlugs;
      for (const t of sheet.tasks) {
        const overlay = getPdfOverlaysForPage(sheet.id, t.pdfPageNumber ?? 1, sheet.tasks);
        for (const ann of overlay) {
          if (ann.relatedChapter) {
            expect(valid.has(ann.relatedChapter.slug)).toBe(true);
          }
        }
      }
    }
  });
});
