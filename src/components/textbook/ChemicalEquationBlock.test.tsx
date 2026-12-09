import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { MATURA_CHEMIA_COURSE } from "@/data/courses/chemia-matura";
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

  it("renders all 40 Chemistry PR course lessons with zero katex-error nodes", () => {
    const failures: string[] = [];
    for (const mod of MATURA_CHEMIA_COURSE.modules) {
      for (const lesson of mod.lessons) {
        const htmls = [
          ...(lesson.coreExplanation ?? []).map((h, i) => [`coreExplanation[${i}]`, h] as const),
        ];
        for (const [field, h] of htmls) {
          const out = renderToStaticMarkup(<ChemistryRichHtml html={h} />);
          if (out.includes("katex-error")) {
            failures.push(`${lesson.id}.${field}: ${out}`);
          }
        }
        const texts: Array<[string, string, boolean]> = [
          ["summary", lesson.summary, false],
          ...lesson.keyTakeaways.map((k, i) => [`keyTakeaways[${i}]`, k, false] as [string, string, boolean]),
          ...(lesson.ckeTraps ?? []).flatMap((t, i) => {
            if ("wrongAnswer" in t) {
              return [
                [`ckeTraps[${i}].wrongAnswer`, t.wrongAnswer, false],
                [`ckeTraps[${i}].correctAnswer`, t.correctAnswer, true],
                [`ckeTraps[${i}].examinerReason`, t.examinerReason, false],
              ] as Array<[string, string, boolean]>;
            }
            return [];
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
});
