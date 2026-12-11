import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { MATURA_BIOLOGIA_COURSE } from "@/data/courses/biologia-matura";
import { MATURA_CHEMIA_COURSE } from "@/data/courses/chemia-matura";
import { normalizeCkeTrap } from "@/types/courses";
import {
  ChemicalEquationBlock,
  ChemistryRichHtml,
  ChemistryRichText,
  transformInlineChemAndMathHtml,
} from "./ChemicalEquationBlock";

describe("ChemicalEquationBlock & KaTeX mhchem renderer", () => {
  it("renders standalone display reactions with conditions, arrows, oxidation numbers, and cobalt-blue left border", () => {
    const markup = renderToStaticMarkup(
      <ChemicalEquationBlock
        title="Estryfikacja Fischera"
        badge="ΔH ≈ 0"
        latex="\ce{CH3COOH + C2H5OH <=>[H2SO4 (stęż.)][T] CH3COOC2H5 + H2O}"
      />,
    );

    expect(markup).toContain("Estryfikacja Fischera");
    expect(markup).toContain("ΔH ≈ 0");
    expect(markup).toContain("chem-equation-block");
    expect(markup).toContain("border-l-2");
    expect(markup).toContain("border-l-blue-500");
    expect(markup).toContain("chem-eq-scroll");
    expect(markup).toContain("overflow-x-auto");
    expect(markup).toContain("katex-display");
    expect(markup).not.toContain("katex-error");
  });

  it("renders oxidation numbers, precipitates, gases, and states of matter cleanly via mhchem", () => {
    const markup = renderToStaticMarkup(
      <ChemicalEquationBlock
        latex="\ce{2 \overset{+VII}{Mn}O4- (aq) + 5 SO3^2- (aq) + 6 H3O+ (aq) -> 2 \overset{+II}{Mn}^2+ (aq) + 5 SO4^2- (aq) + 9 H2O (l)}"
      />,
    );
    expect(markup).toContain("class=\"katex\"");
    expect(markup).not.toContain("katex-error");
  });

  it("renders inline \\ce{...} inside prose HTML and splits $$[Title | Badge]...$$ into standalone blocks", () => {
    const html =
      "<p>Roztwarzanie osadu wymaga obecności kwasu $\\ce{H3O+}$.</p><p>$$[Iloczyn rozpuszczalności | K_so = S^2]\\ce{AgCl(s) <=> Ag+(aq) + Cl-(aq)}$$</p>";
    const markup = renderToStaticMarkup(<ChemistryRichHtml html={html} />);
    expect(markup).toContain("chem-equation-block");
    expect(markup).toContain("Iloczyn rozpuszczalności");
    expect(markup).toContain("K_so = S^2");
    expect(markup).toContain("class=\"katex\"");
    expect(markup).not.toContain("katex-error");
  });

  it("handles nested braces in transformInlineChemAndMathHtml and CKE key reaction blocks", () => {
    const transformed = transformInlineChemAndMathHtml(
      "<p>Redukcja \\overset{+VII}{\\ce{Mn}}O4^- daje \\ce{Mn^2+}.</p>",
    );
    expect(transformed).toContain("class=\"katex\"");
    expect(transformed).not.toContain("katex-error");

    const markup = renderToStaticMarkup(
      <ChemistryRichText
        text="1 pkt: \ce{CaCO3(s) ->[T] CaO(s) + CO2 ^} — rozkład termiczny."
        allowAutoEquationBlocks
      />,
    );
    expect(markup).toContain("chem-equation-block");
    expect(markup).not.toContain("katex-error");

    const wrappedMarkup = renderToStaticMarkup(
      <ChemistryRichText
        text={
          "Węglan wapnia jest osadem: $\\ce{CaCO3(s) + 2 H+(aq) -> Ca^2+(aq) + CO2(g) ^ + H2O(l)}$ (lub z $\\ce{H3O+}$)."
        }
        allowAutoEquationBlocks
      />,
    );
    expect(wrappedMarkup).toContain("chem-equation-block");
    expect(wrappedMarkup).not.toContain("katex-error");
    expect(wrappedMarkup).not.toContain("$");
  });

  it("preserves strictly whitelisted inline emphasis tags in ChemistryRichText while escaping unsafe HTML", () => {
    const out = renderToStaticMarkup(
      <ChemistryRichText text="Wskaźnik <strong>pH &lt; 7</strong> i H<sub>2</sub>O <script>alert(1)</script> dla $2n \\to 1n$." />,
    );
    expect(out).toContain("<strong>");
    expect(out).toContain("<sub>2</sub>");
    expect(out).not.toContain("<script>");
    expect(out).toContain("&lt;script&gt;");
    expect(out).toContain("class=\"katex\"");
    expect(out).not.toContain("katex-error");
  });

  it("renders inline math and mhchem expressions containing '<' inside ChemistryRichHtml without leaking '$'", () => {
    const out = renderToStaticMarkup(
      <ChemistryRichHtml html="<p>Równowaga $\ce{NH3 + H2O <=> NH4+ + OH-}$ zachodzi dla $\Delta H < 0$ i $1^\circ < 2^\circ < 3^\circ$.</p>" />,
    );
    const visible = out.replace(/<annotation[\s\S]*?<\/annotation>/g, "");
    expect(out).not.toContain("katex-error");
    expect(visible).not.toContain("$");
    expect(visible).not.toMatch(/\\(?:ce|pu|frac|overset|underset)\b/);
  });

  it("renders all 40 Biology PR masterclass lessons cleanly with zero katex-error nodes", () => {
    const failures: string[] = [];
    for (const mod of MATURA_BIOLOGIA_COURSE.modules) {
      for (const lesson of mod.lessons) {
        for (const [idx, html] of (lesson.coreExplanation ?? []).entries()) {
          const out = renderToStaticMarkup(<ChemistryRichHtml html={html} />);
          if (out.includes("katex-error")) {
            failures.push(`${lesson.id}.coreExplanation[${idx}]: ${out}`);
          }
        }
        const texts: Array<[string, string, boolean]> = [
          ["summary", lesson.summary, false],
          ...lesson.keyTakeaways.map((k, i) => [`keyTakeaways[${i}]`, k, false] as [string, string, boolean]),
          ...(lesson.comparisonMatrix?.rows.flatMap((row, rIdx) =>
            row.map((cell, cIdx) => [`matrix[${rIdx}][${cIdx}]`, cell, false] as [string, string, boolean]),
          ) ?? []),
          ...(lesson.methodologyBox
            ? [
                ["methodology.scenario", lesson.methodologyBox.scenario, false] as [string, string, boolean],
                ["methodology.researchProblem", lesson.methodologyBox.researchProblem, false] as [string, string, boolean],
                ["methodology.hypothesis", lesson.methodologyBox.hypothesis, false] as [string, string, boolean],
                ["methodology.controlSetup", lesson.methodologyBox.controlSetup, false] as [string, string, boolean],
                ["methodology.expectedConclusion", lesson.methodologyBox.expectedConclusion, false] as [string, string, boolean],
              ]
            : []),
          ...(lesson.ckeTraps ?? []).flatMap((t, i) => {
            const norm = normalizeCkeTrap(t);
            return [
              [`ckeTraps[${i}].wrongAnswer`, norm.wrongAnswer, false] as [string, string, boolean],
              [`ckeTraps[${i}].correctAnswer`, norm.correctAnswer, true] as [string, string, boolean],
              [`ckeTraps[${i}].examinerReason`, norm.examinerReason, false] as [string, string, boolean],
            ];
          }),
          ...(lesson.interactiveDrills ?? []).flatMap((d, i) => {
            if (d.type === "tf") {
              return [
                [`drill[${i}].statement`, d.statement, false] as [string, string, boolean],
                [`drill[${i}].explanation`, d.explanation, false] as [string, string, boolean],
              ];
            }
            if (d.type === "mcq") {
              return [
                [`drill[${i}].question`, d.question, false] as [string, string, boolean],
                [`drill[${i}].explanation`, d.explanation, false] as [string, string, boolean],
              ];
            }
            return [
              [`drill[${i}].prompt`, d.prompt, true] as [string, string, boolean],
              [`drill[${i}].modelAnswer`, d.modelAnswer, true] as [string, string, boolean],
            ];
          }),
        ];
        for (const [field, txt, autoEq] of texts) {
          const out = renderToStaticMarkup(
            <ChemistryRichText text={txt} allowAutoEquationBlocks={autoEq} />,
          );
          if (out.includes("katex-error")) {
            failures.push(`${lesson.id}.${field}: ${out}`);
          }
        }
      }
    }
    expect(failures).toEqual([]);
  });

  it("renders all 40 Chemistry PR masterclass lessons exhaustively with zero katex-error nodes or leaked delimiters", () => {
    const failures: string[] = [];
    const checkRendered = (context: string, out: string) => {
      if (out.includes("katex-error")) {
        failures.push(`${context}: katex-error found in ${out.slice(0, 240)}`);
      }
      const visible = out.replace(/<annotation[\s\S]*?<\/annotation>/g, "");
      if (visible.includes("$")) {
        failures.push(`${context}: leaked '$' delimiter in ${visible.slice(0, 240)}`);
      }
      if (/\\(?:ce|pu|frac|overset|underset)\b/.test(visible)) {
        failures.push(`${context}: unparsed LaTeX command in ${visible.slice(0, 240)}`);
      }
    };

    for (const mod of MATURA_CHEMIA_COURSE.modules) {
      for (const lesson of mod.lessons) {
        for (const [i, h] of (lesson.coreExplanation ?? []).entries()) {
          checkRendered(
            `${lesson.id}.coreExplanation[${i}]`,
            renderToStaticMarkup(<ChemistryRichHtml html={h} />),
          );
        }

        const texts: Array<[string, string, boolean]> = [
          ["summary", lesson.summary, false],
          ...lesson.keyTakeaways.map(
            (k, i) => [`keyTakeaways[${i}]`, k, false] as [string, string, boolean],
          ),
          ...(lesson.workedExamples ?? []).flatMap((ex, i) => [
            [`workedExamples[${i}].title`, ex.title, false] as [string, string, boolean],
            [`workedExamples[${i}].taskPrompt`, ex.taskPrompt, true] as [string, string, boolean],
            [`workedExamples[${i}].givenAndEquation`, ex.givenAndEquation, true] as [string, string, boolean],
            ...ex.steps.map(
              (step, sIdx) =>
                [`workedExamples[${i}].steps[${sIdx}]`, step, false] as [string, string, boolean],
            ),
            [`workedExamples[${i}].finalAnswer`, ex.finalAnswer, true] as [string, string, boolean],
          ]),
          ...(lesson.comparisonMatrix
            ? [
                ["comparisonMatrix.title", lesson.comparisonMatrix.title, false] as [string, string, boolean],
                ...lesson.comparisonMatrix.headers.map(
                  (h, j) => [`comparisonMatrix.headers[${j}]`, h, false] as [string, string, boolean],
                ),
                ...lesson.comparisonMatrix.rows.flatMap((row, rIdx) =>
                  row.map(
                    (cell, cIdx) =>
                      [`comparisonMatrix.rows[${rIdx}][${cIdx}]`, cell, false] as [string, string, boolean],
                  ),
                ),
                ...(lesson.comparisonMatrix.caption
                  ? [["comparisonMatrix.caption", lesson.comparisonMatrix.caption, false] as [string, string, boolean]]
                  : []),
              ]
            : []),
          ...(lesson.methodologyBox
            ? [
                ["methodologyBox.title", lesson.methodologyBox.title, false] as [string, string, boolean],
                ["methodologyBox.scenario", lesson.methodologyBox.scenario, false] as [string, string, boolean],
                ["methodologyBox.researchProblem", lesson.methodologyBox.researchProblem, false] as [string, string, boolean],
                ["methodologyBox.hypothesis", lesson.methodologyBox.hypothesis, false] as [string, string, boolean],
                ["methodologyBox.independentVariable", lesson.methodologyBox.independentVariable, false] as [string, string, boolean],
                ["methodologyBox.dependentVariable", lesson.methodologyBox.dependentVariable, false] as [string, string, boolean],
                ["methodologyBox.controlSetup", lesson.methodologyBox.controlSetup, false] as [string, string, boolean],
                ["methodologyBox.expectedConclusion", lesson.methodologyBox.expectedConclusion, false] as [string, string, boolean],
              ]
            : []),
          ...(lesson.ckeTraps ?? []).flatMap((t, i) => {
            const norm = normalizeCkeTrap(t);
            return [
              [`ckeTraps[${i}].wrongAnswer`, norm.wrongAnswer, false] as [string, string, boolean],
              [`ckeTraps[${i}].correctAnswer`, norm.correctAnswer, true] as [string, string, boolean],
              [`ckeTraps[${i}].examinerReason`, norm.examinerReason, false] as [string, string, boolean],
            ];
          }),
          ...(lesson.interactiveDrills ?? []).flatMap((d, i) => {
            if (d.type === "tf") {
              return [
                [`drill[${i}].statement`, d.statement, false] as [string, string, boolean],
                [`drill[${i}].explanation`, d.explanation, false] as [string, string, boolean],
              ];
            }
            if (d.type === "mcq") {
              return [
                [`drill[${i}].question`, d.question, false] as [string, string, boolean],
                ...d.options.map(
                  (opt, oIdx) =>
                    [`drill[${i}].options[${oIdx}]`, opt, false] as [string, string, boolean],
                ),
                [`drill[${i}].explanation`, d.explanation, false] as [string, string, boolean],
              ];
            }
            return [
              [`drill[${i}].prompt`, d.prompt, true] as [string, string, boolean],
              [`drill[${i}].modelAnswer`, d.modelAnswer, true] as [string, string, boolean],
              ...d.rubricChecklist.map(
                (item, rIdx) =>
                  [`drill[${i}].rubricChecklist[${rIdx}]`, item, false] as [string, string, boolean],
              ),
            ];
          }),
        ];

        for (const [field, txt, autoEq] of texts) {
          checkRendered(
            `${lesson.id}.${field}`,
            renderToStaticMarkup(
              <ChemistryRichText text={txt} allowAutoEquationBlocks={autoEq} />,
            ),
          );
        }
      }
    }
    expect(failures).toEqual([]);
  });
});
