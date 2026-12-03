"use client";

import { CheckCircle2, ClipboardCheck, Eye, EyeOff, HelpCircle, XCircle } from "lucide-react";
import type { CourseInteractiveDrill } from "@/types/courses";
import { ChemistryRichText } from "@/components/textbook/ChemicalEquationBlock";

export interface LessonDrillAttempt {
  selectedTf?: boolean;
  selectedMcq?: number;
  studentResponse?: string;
  rubricRevealed?: boolean;
  checkedRubricIndices?: number[];
}

export interface CourseInteractiveDrillsProps {
  lessonId: string;
  drills: CourseInteractiveDrill[];
  attemptsByDrillId: Record<string, LessonDrillAttempt>;
  onUpdateAttempt: (drillId: string, patch: Partial<LessonDrillAttempt>) => void;
}

const OPTION_LETTERS = ["A", "B", "C", "D"] as const;

export function CourseInteractiveDrills({
  lessonId,
  drills,
  attemptsByDrillId,
  onUpdateAttempt,
}: CourseInteractiveDrillsProps) {
  if (drills.length === 0) return null;

  return (
    <div className="space-y-4">
      {drills.map((drill, idx) => {
        const attempt = attemptsByDrillId[drill.id] ?? {};

        if (drill.type === "tf") {
          const answered = typeof attempt.selectedTf === "boolean";
          const isCorrect = answered && attempt.selectedTf === drill.isTrue;

          return (
            <div
              key={`${lessonId}-${drill.id}`}
              className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 sm:p-5 dark:border-[#222227] dark:bg-[#121215]"
            >
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-700 dark:border-zinc-800 dark:bg-[#09090B] dark:text-zinc-300">
                  <HelpCircle className="size-3 shrink-0" aria-hidden="true" />
                  Ćwiczenie {idx + 1} • Prawda / Fałsz
                </span>
                {answered && (
                  <span
                    className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-bold ${
                      isCorrect
                        ? "border border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800/70 dark:bg-emerald-950/40 dark:text-emerald-200"
                        : "border border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-800/70 dark:bg-rose-950/40 dark:text-rose-200"
                    }`}
                  >
                    {isCorrect ? "✓ 1/1 pkt" : "✗ 0/1 pkt"}
                  </span>
                )}
              </div>

              <p className="text-sm font-medium leading-relaxed text-slate-900 dark:text-zinc-100">
                <ChemistryRichText text={drill.statement} />
              </p>

              <div className="mt-3 grid grid-cols-2 gap-2.5">
                {([true, false] as const).map((choice) => {
                  const isSelected = attempt.selectedTf === choice;
                  const choiceCorrect = choice === drill.isTrue;
                  let btnStyle =
                    "border-slate-200 bg-white text-slate-800 hover:border-slate-400 hover:bg-slate-50 dark:border-zinc-800 dark:bg-[#09090B] dark:text-zinc-200 dark:hover:border-zinc-600";
                  if (answered) {
                    if (isSelected && choiceCorrect) {
                      btnStyle =
                        "border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-700 dark:bg-emerald-950/35 dark:text-emerald-100";
                    } else if (isSelected && !choiceCorrect) {
                      btnStyle =
                        "border-rose-500 bg-rose-50 text-rose-950 dark:border-rose-700 dark:bg-rose-950/35 dark:text-rose-100";
                    } else if (choiceCorrect) {
                      btnStyle =
                        "border-emerald-300 bg-emerald-50/45 text-emerald-900 dark:border-emerald-800/60 dark:bg-emerald-950/20 dark:text-emerald-200";
                    }
                  }

                  return (
                    <button
                      key={choice ? "prawda" : "falsz"}
                      type="button"
                      data-testid={choice ? "drill-tf-true" : "drill-tf-false"}
                      aria-pressed={isSelected}
                      onClick={() => onUpdateAttempt(drill.id, { selectedTf: choice })}
                      className={`focus-ring inline-flex min-h-[40px] items-center justify-center rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${btnStyle}`}
                    >
                      {choice ? "Prawda (P)" : "Fałsz (F)"}
                    </button>
                  );
                })}
              </div>

              {answered && (
                <div
                  className={`mt-3 rounded-lg border p-3 text-xs leading-relaxed ${
                    isCorrect
                      ? "border-emerald-200/90 bg-emerald-50/60 text-emerald-950 dark:border-emerald-900/50 dark:bg-emerald-950/25 dark:text-emerald-200"
                      : "border-rose-200/90 bg-rose-50/60 text-rose-950 dark:border-rose-900/50 dark:bg-rose-950/25 dark:text-rose-200"
                  }`}
                >
                  <p className="mb-1 flex items-center gap-1.5 font-bold">
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="size-3.5 shrink-0" aria-hidden="true" />
                        <span>Poprawna ocena CKE</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="size-3.5 shrink-0" aria-hidden="true" />
                        <span>
                          Poprawna odpowiedź: {drill.isTrue ? "Prawda" : "Fałsz"}
                        </span>
                      </>
                    )}
                  </p>
                  <ChemistryRichText text={drill.explanation} />
                </div>
              )}
            </div>
          );
        }

        if (drill.type === "mcq") {
          const answered = typeof attempt.selectedMcq === "number";
          const isCorrect = answered && attempt.selectedMcq === drill.correctIndex;

          return (
            <div
              key={`${lessonId}-${drill.id}`}
              className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 sm:p-5 dark:border-[#222227] dark:bg-[#121215]"
            >
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-700 dark:border-zinc-800 dark:bg-[#09090B] dark:text-zinc-300">
                  <HelpCircle className="size-3 shrink-0" aria-hidden="true" />
                  Ćwiczenie {idx + 1} • Wybór 1 z 4 (A–D)
                </span>
                {answered && (
                  <span
                    className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-bold ${
                      isCorrect
                        ? "border border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800/70 dark:bg-emerald-950/40 dark:text-emerald-200"
                        : "border border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-800/70 dark:bg-rose-950/40 dark:text-rose-200"
                    }`}
                  >
                    {isCorrect ? "✓ 1/1 pkt" : "✗ 0/1 pkt"}
                  </span>
                )}
              </div>

              <div className="text-sm font-medium leading-relaxed text-slate-900 dark:text-zinc-100">
                <ChemistryRichText text={drill.question} />
              </div>

              <div className="mt-3 space-y-2">
                {drill.options.map((opt, optIdx) => {
                  const selected = attempt.selectedMcq === optIdx;
                  const optionCorrect = optIdx === drill.correctIndex;
                  let optStyle =
                    "border-slate-200 bg-white text-slate-800 hover:border-slate-400 hover:bg-slate-50 dark:border-zinc-800 dark:bg-[#09090B] dark:text-zinc-200 dark:hover:border-zinc-600";

                  if (answered) {
                    if (optionCorrect) {
                      optStyle =
                        "border-emerald-500 bg-emerald-50/75 text-emerald-950 dark:border-emerald-700 dark:bg-emerald-950/35 dark:text-emerald-100";
                    } else if (selected) {
                      optStyle =
                        "border-rose-500 bg-rose-50/75 text-rose-950 dark:border-rose-700 dark:bg-rose-950/35 dark:text-rose-100";
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      data-testid={`drill-mcq-${idx}-${optIdx}`}
                      aria-pressed={selected}
                      onClick={() => onUpdateAttempt(drill.id, { selectedMcq: optIdx })}
                      className={`focus-ring flex min-h-[42px] w-full min-w-0 items-start gap-2.5 whitespace-normal break-words rounded-lg border px-3.5 py-2.5 text-left text-xs leading-relaxed transition-colors ${optStyle}`}
                    >
                      <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded border border-current/25 font-mono text-[10px] font-bold">
                        {OPTION_LETTERS[optIdx]}
                      </span>
                      <span className="min-w-0 flex-1 break-words">
                        <ChemistryRichText text={opt} />
                      </span>
                    </button>
                  );
                })}
              </div>

              {answered && (
                <div
                  className={`mt-3 rounded-lg border p-3 text-xs leading-relaxed ${
                    isCorrect
                      ? "border-emerald-200/90 bg-emerald-50/60 text-emerald-950 dark:border-emerald-900/50 dark:bg-emerald-950/25 dark:text-emerald-200"
                      : "border-rose-200/90 bg-rose-50/60 text-rose-950 dark:border-rose-900/50 dark:bg-rose-950/25 dark:text-rose-200"
                  }`}
                >
                  <p className="mb-1 font-bold">
                    {isCorrect
                      ? `✓ Poprawna odpowiedź (${OPTION_LETTERS[drill.correctIndex]})`
                      : `✗ Wzorcowa odpowiedź to ${OPTION_LETTERS[drill.correctIndex]}`}
                  </p>
                  <ChemistryRichText text={drill.explanation} />
                </div>
              )}
            </div>
          );
        }

        // open-rubric drill
        const revealed = Boolean(attempt.rubricRevealed);
        const checkedSet = new Set(attempt.checkedRubricIndices ?? []);
        const totalRubric = drill.rubricChecklist.length;
        const checkedCount = drill.rubricChecklist.filter((_, i) =>
          checkedSet.has(i),
        ).length;

        const toggleRubricIdx = (rIdx: number) => {
          const cur = attempt.checkedRubricIndices ?? [];
          const next = cur.includes(rIdx)
            ? cur.filter((x) => x !== rIdx)
            : [...cur, rIdx];
          onUpdateAttempt(drill.id, { checkedRubricIndices: next });
        };

        return (
          <div
            key={`${lessonId}-${drill.id}`}
            className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 sm:p-5 dark:border-[#222227] dark:bg-[#121215]"
          >
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-700 dark:border-zinc-800 dark:bg-[#09090B] dark:text-zinc-300">
                <ClipboardCheck className="size-3 shrink-0" aria-hidden="true" />
                Ćwiczenie {idx + 1} • Zadanie otwarte CKE ({drill.operationalVerb})
              </span>
              <span className="rounded-md border border-slate-200 bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-600 dark:border-zinc-800 dark:bg-[#09090B] dark:text-zinc-300">
                {drill.pointsLabel ?? "0–1 pkt"}
              </span>
            </div>

            <div className="text-sm font-medium leading-relaxed text-slate-900 dark:text-zinc-100">
              <ChemistryRichText text={drill.prompt} allowAutoEquationBlocks />
            </div>

            <div className="mt-3">
              <textarea
                rows={3}
                data-testid="drill-open-textarea"
                aria-label="Twoja odpowiedź maturalna"
                value={attempt.studentResponse ?? ""}
                onChange={(e) =>
                  onUpdateAttempt(drill.id, { studentResponse: e.target.value })
                }
                placeholder="Sformułuj odpowiedź w schemacie Przyczyna → Mechanizm → Skutek przed odsłonięciem klucza CKE..."
                className="focus-ring w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs leading-relaxed text-slate-900 placeholder:text-slate-400 dark:border-zinc-700 dark:bg-[#09090B] dark:text-zinc-100 dark:placeholder:text-zinc-500"
              />
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                data-testid="drill-open-reveal"
                aria-expanded={revealed}
                onClick={() =>
                  onUpdateAttempt(drill.id, { rubricRevealed: !revealed })
                }
                className="focus-ring inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
              >
                {revealed ? (
                  <>
                    <EyeOff className="size-3.5 shrink-0" aria-hidden="true" />
                    <span>Ukryj klucz CKE</span>
                  </>
                ) : (
                  <>
                    <Eye className="size-3.5 shrink-0" aria-hidden="true" />
                    <span>Sprawdź z kluczem CKE</span>
                  </>
                )}
              </button>

              {revealed && (
                <span className="font-mono text-[11px] font-semibold text-slate-700 dark:text-zinc-300">
                  Trafione elementy klucza: {checkedCount} / {totalRubric}
                </span>
              )}
            </div>

            {revealed && (
              <div className="mt-4 space-y-3">
                <div className="rounded-lg border border-emerald-200/90 bg-emerald-50/55 p-3.5 text-xs leading-relaxed text-emerald-950 dark:border-emerald-900/50 dark:bg-emerald-950/20 dark:text-emerald-100">
                  <p className="mb-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                    ✓ Wzorzec odpowiedzi CKE
                  </p>
                  <ChemistryRichText
                    text={drill.modelAnswer}
                    allowAutoEquationBlocks
                  />
                </div>

                <div className="rounded-lg border border-slate-200 bg-white p-3.5 dark:border-[#222227] dark:bg-[#09090B]">
                  <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-700 dark:text-zinc-300">
                    Checklista słów-kluczy CKE — oceń własną odpowiedź:
                  </p>
                  <ul className="space-y-2">
                    {drill.rubricChecklist.map((criterion, cIdx) => {
                      const isChecked = checkedSet.has(cIdx);
                      return (
                        <li key={cIdx}>
                          <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-slate-700 dark:text-zinc-300">
                            <input
                              type="checkbox"
                              data-testid={`drill-rubric-check-${cIdx}`}
                              checked={isChecked}
                              onChange={() => toggleRubricIdx(cIdx)}
                              className="mt-0.5 size-4 shrink-0 accent-emerald-700 dark:accent-emerald-400"
                            />
                            <span
                              className={
                                isChecked
                                  ? "font-medium text-emerald-900 dark:text-emerald-200"
                                  : undefined
                              }
                            >
                              <ChemistryRichText text={criterion} />
                            </span>
                          </label>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
