"use client";

import Link from "next/link";
import { NativeUpgradeCard } from "@/components/NativeUpgradeCard";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  FileText,
  Maximize2,
  PenLine,
  X,
} from "lucide-react";
import type { CkeMetadata } from "@/server/models";
import type {
  CkeAnimatedStep,
  CkeExamSheet,
  CkeExamTask,
  CkePdfOverlayAnnotation,
  CkeRelatedChapter,
  CkeSubTask,
  CkeTaskMedia,
} from "@/types/curriculum";
import {
  buildDefaultAnimatedSteps,
  getCkeExamSheets,
  getCkeTasksForChapter,
  getPdfOverlaysForPage,
} from "@/data/cke-exams";
import { CkeStatusBadge } from "./CkeFormulaControls";
import {
  ChemistryRichHtml,
  ChemistryRichText,
} from "@/components/textbook/ChemicalEquationBlock";
import { DEFAULT_DISCORD_INVITE_URL } from "@/lib/social";

/**
 * Inside each chapter: NOIR callout box showing official CKE section code,
 * requirement IDs, Formuła 2015 vs Formuła 2023 differences, and common CKE exam traps.
 */
export function CkeChapterCallout({ metadata }: { metadata?: CkeMetadata }) {
  if (!metadata) return null;

  const traps = metadata.examTraps ?? metadata.examTips ?? [];
  const reqIds = metadata.ckeRequirementIds ?? metadata.requirementCodes ?? [];
  const hasContent =
    Boolean(metadata.diffs2015vs2023) || traps.length > 0 || reqIds.length > 0;

  if (!hasContent) return null;

  return (
    <aside
      aria-label="Wymagania CKE i pułapki egzaminacyjne"
      className="mb-8 rounded-xl border border-slate-200 border-l-2 border-l-[#3a5062] bg-white p-5 text-slate-900 shadow-sm dark:border-[#222227] dark:border-l-zinc-400 dark:bg-[#09090B] dark:text-zinc-100"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-[#222227]">
        <div className="flex flex-wrap items-center gap-2">
          <CkeStatusBadge tier={metadata.tier} status={metadata.status} />
          <span className="text-xs font-semibold tracking-wider uppercase text-slate-700 dark:text-zinc-300">
            {metadata.ckeSectionCode ?? metadata.sectionCode}
          </span>
        </div>
        {reqIds.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {reqIds.slice(0, 6).map((code) => (
              <span
                key={code}
                className="rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] font-mono text-slate-600 dark:border-[#222227] dark:bg-[#121215] dark:text-zinc-400"
              >
                {code}
              </span>
            ))}
          </div>
        )}
      </div>

      {metadata.diffs2015vs2023 && (
        <div className="mb-3 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs leading-relaxed text-slate-700 dark:border-[#222227] dark:bg-[#121215] dark:text-zinc-300">
          <span className="font-semibold uppercase tracking-wider text-slate-900 dark:text-zinc-100">
            Różnice Formuła 2015 vs Formuła 2023:{" "}
          </span>
          {metadata.diffs2015vs2023}
        </div>
      )}

      {traps.length > 0 && (
        <div className="space-y-1.5">
          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-800 dark:text-zinc-200">
            <AlertTriangle className="size-3.5 text-slate-700 dark:text-zinc-300" aria-hidden="true" />
            Pułapki CKE i czasowniki operacyjne:
          </p>
          <ul className="space-y-1 text-xs leading-relaxed text-slate-700 dark:text-zinc-300">
            {traps.slice(0, 3).map((trap, idx) => (
              <li key={idx} className="ml-4 list-disc">
                {trap}
              </li>
            ))}
          </ul>
        </div>
      )}
    </aside>
  );
}

export function CkeMediaGallery({
  media,
  highlightDiagram,
}: {
  media: CkeTaskMedia[];
  highlightDiagram?: boolean;
}) {
  void highlightDiagram;
  const [zoomed, setZoomed] = useState<CkeTaskMedia | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (zoomed) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [zoomed]);

  if (media.length === 0) return null;

  return (
    <div className="my-4 space-y-3">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
        Materiał graficzny arkusza CKE ({media.length})
      </p>

      <div className={`grid gap-3 ${media.length > 1 ? "sm:grid-cols-2" : "grid-cols-1"}`}>
        {media.map((item) => (
          <figure
            key={item.id}
            className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-[#222227]"
          >
            <div className="relative min-h-[180px] p-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.imageUrl}
                alt={item.caption ?? "Rycina z arkusza maturalnego CKE"}
                width={960}
                height={600}
                loading="lazy"
                decoding="async"
                onClick={() => setZoomed(item)}
                className="mx-auto max-h-96 w-auto cursor-zoom-in object-contain"
              />
              <button
                type="button"
                onClick={() => setZoomed(item)}
                aria-label="Powiększ rycinę CKE 1:1"
                className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full border border-slate-300 bg-white/95 px-2.5 py-1 text-[10px] font-semibold text-slate-800 opacity-95 shadow-sm transition hover:bg-slate-50 dark:border-[#222227] dark:bg-zinc-950/90 dark:text-zinc-100 dark:hover:bg-zinc-900"
              >
                <Maximize2 className="size-3" />
                Powiększ 1:1
              </button>
            </div>
            {item.caption && (
              <figcaption className="border-t border-slate-200 bg-slate-50 px-3 py-1.5 text-[11px] text-slate-600 dark:border-[#222227] dark:bg-[#09090B] dark:text-zinc-400">
                {item.caption}
              </figcaption>
            )}
          </figure>
        ))}
      </div>

      {/* Native Baseline <dialog> lightbox with Escape & backdrop dismissal */}
      <dialog
        ref={dialogRef}
        aria-label="Podgląd ryciny CKE 1:1"
        onClose={() => setZoomed(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setZoomed(null);
        }}
        className="m-auto max-h-[92vh] max-w-4xl overflow-auto rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl backdrop:bg-slate-950/75 backdrop:backdrop-blur-sm dark:border-[#222227] dark:backdrop:bg-black/85"
      >
        {zoomed && (
          <div>
            <button
              type="button"
              onClick={() => setZoomed(null)}
              aria-label="Zamknij podgląd ryciny"
              className="focus-ring sticky top-0 float-right inline-flex items-center gap-1 rounded-full bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
            >
              <X className="size-3.5" />
              Zamknij (Esc)
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={zoomed.imageUrl}
              alt={zoomed.caption ?? "Rycina CKE 1:1"}
              width={1200}
              height={800}
              decoding="async"
              className="mx-auto max-h-[80vh] w-auto object-contain"
            />
            {zoomed.caption && (
              <p className="mt-3 text-center text-xs font-medium text-zinc-700">
                {zoomed.caption}
              </p>
            )}
          </div>
        )}
      </dialog>
    </div>
  );
}

export function InteractiveTruthTable({
  tableData,
}: {
  tableData: NonNullable<CkeSubTask["interactiveTableData"]>;
}) {
  const [answers, setAnswers] = useState<Record<number, "P" | "F">>({});
  const [checked, setChecked] = useState(false);

  const score = tableData.rows.reduce(
    (acc, row, idx) => (answers[idx] === row.correctAnswer ? acc + 1 : acc),
    0,
  );

  return (
    <div className="my-3 overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-[#222227] dark:bg-[#09090B]">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500 dark:border-[#222227] dark:bg-[#121215] dark:text-zinc-400">
              <th className="px-3 py-2 font-semibold">{tableData.headers[0] ?? "Stwierdzenie"}</th>
              <th className="w-28 px-3 py-2 text-center font-semibold">
                {tableData.headers[1] ?? "P / F"}
              </th>
            </tr>
          </thead>
          <tbody>
            {tableData.rows.map((row, idx) => {
              const chosen = answers[idx];
              const isCorrect = checked && chosen === row.correctAnswer;
              const isWrong = checked && chosen !== row.correctAnswer;
              return (
                <tr
                  key={idx}
                  className={`border-b border-slate-200/80 transition-colors dark:border-[#222227]/80 ${
                    isCorrect
                      ? "bg-slate-100/90 dark:bg-[#18181c]"
                      : isWrong
                        ? "bg-rose-50/60 dark:bg-rose-950/20"
                        : "hover:bg-slate-50 dark:hover:bg-[#121215]/70"
                  }`}
                >
                  <td className="px-3 py-2.5 leading-relaxed text-slate-800 dark:text-zinc-200">
                    {row.statement}
                    {checked && (
                      <span
                        className={`ml-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-semibold ${
                          isCorrect
                            ? "border-slate-300 bg-slate-100 text-slate-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
                            : "border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/50 dark:text-rose-300"
                        }`}
                      >
                        {isCorrect ? "✓ Dobrze" : `✗ Klucz CKE: ${row.correctAnswer}`}
                      </span>
                    )}
                  </td>
                  <td className="px-3 py-2 text-center">
                    <div className="inline-flex rounded-full border border-slate-200 bg-slate-100 p-0.5 dark:border-[#222227] dark:bg-[#121215]">
                      {(["P", "F"] as const).map((letter) => (
                        <button
                          key={letter}
                          type="button"
                          onClick={() => {
                            setAnswers((prev) => ({ ...prev, [idx]: letter }));
                            if (checked) setChecked(false);
                          }}
                          className={`min-w-[2.1rem] rounded-full px-2 py-1 text-xs font-bold transition-colors ${
                            chosen === letter
                              ? "bg-slate-900 text-white shadow-sm dark:bg-zinc-100 dark:text-zinc-950"
                              : "text-slate-500 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                          }`}
                        >
                          {letter}
                        </button>
                      ))}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-50 px-3 py-2 dark:bg-[#121215]">
        <span className="text-[11px] text-slate-600 dark:text-zinc-400">
          {checked
            ? `Wynik P/F: ${score} / ${tableData.rows.length} poprawnych ocen`
            : "Zaznacz P (Prawda) lub F (Fałsz) dla każdego stwierdzenia"}
        </span>
        <div className="flex items-center gap-2">
          {checked && (
            <button
              type="button"
              onClick={() => {
                setAnswers({});
                setChecked(false);
              }}
              className="rounded-full border border-slate-300 bg-white px-3 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-100 dark:border-[#222227] dark:bg-[#09090B] dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              Wyczyść
            </button>
          )}
          <button
            type="button"
            onClick={() => setChecked(true)}
            className="rounded-full border border-slate-900 bg-slate-900 px-3.5 py-1 text-[11px] font-semibold text-white transition hover:bg-slate-800 dark:border-zinc-200 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
          >
            ✓ Sprawdź tabelę P/F
          </button>
        </div>
      </div>
    </div>
  );
}

export function CalculationScratchpad({ defaultOpen }: { defaultOpen?: boolean }) {
  void defaultOpen;
  return null;
}

export function CkeLemoSolutionPlayer({
  steps,
  officialAnswerKey,
  officialKeyCropUrl,
  onPhaseChange,
}: {
  steps: CkeAnimatedStep[];
  officialAnswerKey: string;
  officialKeyCropUrl?: string;
  onPhaseChange?: (phase: CkeAnimatedStep["phase"] | null) => void;
}) {
  void onPhaseChange;
  const [expanded, setExpanded] = useState(false);

  const reasoningSteps = useMemo(
    () => steps.filter((step) => step.phase !== "klucz-cke"),
    [steps],
  );

  return (
    <div className="mt-3">
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        className="focus-ring inline-flex items-center gap-2 rounded-full border border-slate-300 bg-slate-50 px-3.5 py-1.5 text-xs font-medium text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-100 hover:text-slate-950 dark:border-[#222227] dark:bg-[#121215] dark:text-zinc-200 dark:hover:border-zinc-600 dark:hover:bg-zinc-800 dark:hover:text-white"
      >
        {expanded ? "Ukryj odpowiedź" : "Zobacz odpowiedź i klucz CKE"}
        <ChevronDown
          className={`size-3.5 text-slate-600 transition-transform dark:text-zinc-400 ${expanded ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>

      {expanded && (
        <div className="mt-3 space-y-4 rounded-xl border border-slate-200 bg-slate-50/80 p-4 text-xs leading-relaxed text-slate-700 dark:border-[#222227] dark:bg-[#121215] dark:text-zinc-300">
          <div className="space-y-2">
            <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-800 dark:text-zinc-200">
              <CheckCircle2 className="size-3.5 text-slate-800 dark:text-zinc-200" aria-hidden="true" />
              Oficjalne kryteria oceniania CKE:
            </p>
            <div className="whitespace-pre-line rounded-xl border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-900 dark:border-[#222227] dark:bg-[#09090B] dark:text-zinc-100">
              <ChemistryRichText text={officialAnswerKey} allowAutoEquationBlocks />
            </div>
            {officialKeyCropUrl && (
              <div className="rounded-xl border border-slate-200 bg-white p-2 dark:border-[#222227]">
                <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-600">
                  Oryginalny wycinek z Zasad Oceniania CKE:
                </p>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={officialKeyCropUrl}
                  alt="Oficjalny wycinek z klucza CKE"
                  width={800}
                  height={320}
                  loading="lazy"
                  decoding="async"
                  className="mx-auto max-h-72 w-auto object-contain"
                />
              </div>
            )}
          </div>

          {reasoningSteps.length > 0 && (
            <div className="space-y-3 border-t border-slate-200 pt-3 dark:border-[#222227]">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                Uzasadnienie krok po kroku:
              </p>
              <ol className="space-y-3">
                {reasoningSteps.map((step) => (
                  <li
                    key={step.stepNumber}
                    className="rounded-xl border border-slate-200 bg-white p-3 dark:border-[#222227] dark:bg-[#09090B]"
                  >
                    <h4 className="mb-1.5 text-xs font-semibold text-slate-900 dark:text-zinc-100">
                      {step.title}
                    </h4>
                    <ChemistryRichHtml
                      html={step.explanationHtml}
                      className="prose prose-xs dark:prose-invert max-w-none leading-relaxed text-slate-700 dark:text-zinc-300"
                    />
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function RelatedChapterPill({ chapter }: { chapter?: CkeRelatedChapter }) {
  if (!chapter) return null;
  return (
    <div className="mt-2.5">
      <Link
        href={chapter.href}
        className="focus-ring inline-flex max-w-full items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-medium text-slate-700 transition-colors hover:border-[#3a5062] hover:bg-slate-100 hover:text-slate-950 dark:border-[#222227] dark:bg-[#121215] dark:text-zinc-200 dark:hover:border-zinc-500 dark:hover:bg-zinc-800 dark:hover:text-white"
      >
        <BookOpen className="size-3.5 shrink-0 text-slate-600 dark:text-zinc-400" aria-hidden="true" />
        <span className="min-w-0 break-words leading-snug">
          Powtórz w podręczniku: {chapter.title} →
        </span>
      </Link>
    </div>
  );
}

function resolveRelatedChapterForAnnotation(
  ann: CkePdfOverlayAnnotation,
  tasks: CkeExamTask[],
): CkeRelatedChapter | undefined {
  if (ann.relatedChapter) return ann.relatedChapter;
  const subNum = ann.subTaskNumber?.trim();
  const taskDigits = ann.taskNumber.match(/\d+/)?.[0] ?? ann.taskNumber.trim();
  for (const task of tasks) {
    if (subNum) {
      const sub = task.subTasks?.find((s) => s.subTaskNumber.trim() === subNum);
      if (sub?.relatedChapter) return sub.relatedChapter;
    }
    const td = task.taskNumber.match(/\d+/)?.[0] ?? task.taskNumber.trim();
    if (task.taskNumber.trim() === ann.taskNumber.trim() || td === taskDigits) {
      if (task.relatedChapter) return task.relatedChapter;
    }
  }
  return undefined;
}

function SubTaskBlock({
  subTask,
  fallbackChapter,
}: {
  subTask: CkeSubTask;
  fallbackChapter?: CkeRelatedChapter;
}) {
  const steps = useMemo(
    () => buildDefaultAnimatedSteps(subTask),
    [subTask],
  );
  const relatedChapter = subTask.relatedChapter ?? fallbackChapter;

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 dark:border-[#222227] dark:bg-[#121215]">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-slate-900 px-2.5 py-0.5 text-[11px] font-bold text-white dark:bg-zinc-800 dark:text-zinc-100">
            Zadanie {subTask.subTaskNumber}
          </span>
          <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-700 dark:border-[#222227] dark:bg-[#09090B] dark:text-zinc-300">
            {subTask.operationalVerb}
          </span>
        </div>
        <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-semibold tabular-nums text-slate-700 dark:border-[#222227] dark:bg-[#09090B] dark:text-zinc-300">
          0–{subTask.points} pkt
        </span>
      </div>

      <ChemistryRichHtml
        html={subTask.promptHtml}
        className="prose prose-sm dark:prose-invert max-w-none leading-relaxed text-slate-800 dark:text-zinc-200"
      />

      {subTask.interactiveTableData && (
        <InteractiveTruthTable tableData={subTask.interactiveTableData} />
      )}

      <CkeLemoSolutionPlayer
        steps={steps}
        officialAnswerKey={subTask.officialAnswerKey}
        officialKeyCropUrl={subTask.officialKeyCropUrl}
      />

      <RelatedChapterPill chapter={relatedChapter} />
    </div>
  );
}

export function ExamTaskCard({
  task,
  onOpenPdfPage,
}: {
  task: CkeExamTask;
  onOpenPdfPage?: (pageNo: number) => void;
}) {
  const subTasks = task.subTasks ?? [];
  const hasMultipleSubTasks = subTasks.length > 1;
  const singleSub = subTasks.length === 1 ? subTasks[0] : undefined;
  const normalizedParentPrompt = task.promptHtml.replace(/\s+/g, " ").trim();
  const normalizedSinglePrompt = singleSub?.promptHtml.replace(/\s+/g, " ").trim() ?? "";
  const showParentPrompt =
    !singleSub ||
    normalizedParentPrompt !== normalizedSinglePrompt;

  const fallbackSteps = useMemo(
    () => buildDefaultAnimatedSteps(task),
    [task],
  );

  return (
    <article
      id={`cke-task-${task.id}`}
      className="rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 shadow-sm transition-colors dark:border-[#222227] dark:bg-[#09090B] dark:text-zinc-100"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-[#222227]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-700 dark:border-[#222227] dark:bg-[#121215] dark:text-zinc-300">
            Formuła {task.formula}
          </span>
          <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-mono text-slate-800 dark:border-[#222227] dark:bg-[#121215] dark:text-zinc-200">
            CKE {task.year} ({task.month}) • {task.taskNumber}
          </span>
          <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-700 dark:border-[#222227] dark:bg-[#121215] dark:text-zinc-300">
            {task.operationalVerb}
          </span>
          {task.pdfPageNumber && (
            <button
              type="button"
              onClick={() => onOpenPdfPage?.(task.pdfPageNumber!)}
              className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[10px] font-medium text-slate-700 transition hover:border-slate-400 hover:bg-slate-100 hover:text-slate-950 dark:border-[#222227] dark:bg-[#121215] dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
            >
              <FileText className="size-3" aria-hidden="true" />
              Strona {task.pdfPageNumber} arkusza
            </button>
          )}
        </div>
        <span className="text-xs font-bold tabular-nums text-slate-700 dark:text-zinc-300">
          0–{task.points} pkt
        </span>
      </div>

      {showParentPrompt && (
        <ChemistryRichHtml
          html={task.promptHtml}
          className="prose prose-sm dark:prose-invert max-w-none leading-relaxed text-slate-800 dark:text-zinc-200"
        />
      )}

      {task.media && task.media.length > 0 && (
        <CkeMediaGallery media={task.media} />
      )}

      {hasMultipleSubTasks ? (
        <div className="mt-4 space-y-3">
          {subTasks.map((st) => (
            <SubTaskBlock
              key={st.subTaskNumber}
              subTask={st}
              fallbackChapter={task.relatedChapter}
            />
          ))}
        </div>
      ) : singleSub ? (
        <div className="mt-3">
          {!showParentPrompt ? (
            <ChemistryRichHtml
              html={singleSub.promptHtml}
              className="prose prose-sm dark:prose-invert max-w-none leading-relaxed text-slate-800 dark:text-zinc-200"
            />
          ) : (
            <ChemistryRichHtml
              html={singleSub.promptHtml}
              className="prose prose-sm dark:prose-invert mt-2 max-w-none rounded-xl border border-slate-200 bg-slate-50/80 p-3 leading-relaxed text-slate-800 dark:border-[#222227] dark:bg-[#121215] dark:text-zinc-200"
            />
          )}
          {singleSub.interactiveTableData && (
            <InteractiveTruthTable tableData={singleSub.interactiveTableData} />
          )}
          <CkeLemoSolutionPlayer
            steps={buildDefaultAnimatedSteps(singleSub)}
            officialAnswerKey={singleSub.officialAnswerKey}
            officialKeyCropUrl={singleSub.officialKeyCropUrl}
          />
          <RelatedChapterPill chapter={singleSub.relatedChapter ?? task.relatedChapter} />
        </div>
      ) : (
        <div className="mt-3">
          {task.interactiveTableData && (
            <InteractiveTruthTable tableData={task.interactiveTableData} />
          )}
          <CkeLemoSolutionPlayer
            steps={fallbackSteps}
            officialAnswerKey={task.officialAnswerKey}
            officialKeyCropUrl={task.officialKeyCropUrl}
          />
          <RelatedChapterPill chapter={task.relatedChapter} />
        </div>
      )}
    </article>
  );
}

/**
 * Bottom section rendered inside textbook chapters showing matching CKE exam
 * tasks with official answer keys and lemo-opuscar animated justifications.
 */
export function CkeExamTasksSection({
  subject,
  chapterId,
  chapterTitle,
  sectionCode,
}: {
  subject?: string;
  chapterId: string;
  chapterTitle: string;
  sectionCode?: string;
}) {
  const tasks = useMemo(
    () =>
      getCkeTasksForChapter({
        subject,
        chapterId,
        chapterTitle,
        sectionCode,
      }),
    [subject, chapterId, chapterTitle, sectionCode],
  );

  if (tasks.length === 0) return null;

  return (
    <section
      id="zadania-maturalne-cke"
      aria-labelledby="cke-chapter-tasks-heading"
      className="mt-10 border-t border-slate-200 pt-8 dark:border-[#222227]"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2
          id="cke-chapter-tasks-heading"
          className="inline-flex items-center gap-2 text-lg font-bold tracking-tight text-slate-900 dark:text-zinc-100"
        >
          <FileText className="size-4 shrink-0 text-slate-700 dark:text-zinc-300" aria-hidden="true" />
          Zadania Maturalne CKE z tego tematu
        </h2>
        <span className="rounded-full border border-slate-200 bg-white px-3 py-0.5 text-xs font-medium text-slate-600 dark:border-[#222227] dark:bg-[#09090B] dark:text-zinc-400">
          {tasks.length} {tasks.length === 1 ? "wiązka CKE" : "wiązek CKE"}
        </span>
      </div>
      <div className="flex flex-col gap-4">
        {tasks.map((task) => (
          <ExamTaskCard key={task.id} task={task} />
        ))}
      </div>
    </section>
  );
}

/**
 * Renders one CKE exam PDF page (either scanned PNG `/cke-assets/.../page_*.png`
 * or authentic A4 CKE vector sheet layout for digital sheets) with toggleable
 * `lemo-opuscar` solved overlays directly on the sheet.
 */
export function CkeSolvedPdfPageOverlay({
  pageNumber,
  totalPages,
  pageImageUrl,
  annotations,
  pageTasks,
  sheetTasks = pageTasks,
  solvedMode,
  onToggleSolved,
  onPrevPage,
  onNextPage,
  canPrevPage = false,
  canNextPage = false,
  showAllPages = false,
  onToggleAllPages,
}: {
  sheetId?: string;
  pageNumber: number;
  totalPages: number;
  pageImageUrl?: string;
  annotations: CkePdfOverlayAnnotation[];
  pageTasks: CkeExamTask[];
  sheetTasks?: CkeExamTask[];
  solvedMode: boolean;
  onToggleSolved?: (solved: boolean) => void;
  onPrevPage?: () => void;
  onNextPage?: () => void;
  canPrevPage?: boolean;
  canNextPage?: boolean;
  showAllPages?: boolean;
  onToggleAllPages?: () => void;
}) {
  const [zoomOpen, setZoomOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (zoomOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [zoomOpen]);

  const deduplicatedAnnotations = useMemo(() => {
    const seen = new Set<string>();
    const grouped: Array<CkePdfOverlayAnnotation & { combinedAnswers: string[] }> = [];
    for (const ann of annotations) {
      const key = (ann.subTaskNumber ?? ann.taskNumber).trim();
      const displayAns =
        ann.answerText.trim() === "✓" && ann.truthChoices?.length
          ? ann.truthChoices.join("/")
          : ann.answerText.trim();
      if (!seen.has(key)) {
        seen.add(key);
        grouped.push({
          ...ann,
          combinedAnswers: displayAns ? [displayAns] : [],
        });
      } else {
        const existing = grouped.find(
          (g) => (g.subTaskNumber ?? g.taskNumber).trim() === key,
        );
        if (existing && !existing.relatedChapter && ann.relatedChapter) {
          existing.relatedChapter = ann.relatedChapter;
        }
        if (
          existing &&
          displayAns &&
          (ann.truthChoices?.length || !existing.combinedAnswers.includes(displayAns))
        ) {
          existing.combinedAnswers.push(displayAns);
        }
      }
    }
    return grouped;
  }, [annotations]);

  const renderPaginationRow = () => (
    <div className="grid grid-cols-[auto_1fr_auto] items-center gap-1.5 sm:gap-2">
      <button
        type="button"
        onClick={onPrevPage}
        disabled={!onPrevPage || !canPrevPage || showAllPages}
        className="focus-ring inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-slate-200 bg-white px-2.5 py-2 text-xs font-medium text-slate-800 transition-colors hover:border-slate-300 hover:bg-slate-50 disabled:pointer-events-none disabled:opacity-40 dark:border-[#222227] dark:bg-[#121215] dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 sm:px-3.5 sm:text-sm"
      >
        <ChevronLeft className="size-3.5 shrink-0" aria-hidden="true" />
        <span>Poprzednia</span>
      </button>

      <div className="truncate text-center text-xs font-medium tabular-nums text-slate-700 dark:text-zinc-300 sm:text-sm">
        Strona {pageNumber} / {totalPages}
      </div>

      <button
        type="button"
        onClick={onNextPage}
        disabled={!onNextPage || !canNextPage || showAllPages}
        className="focus-ring inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-slate-200 bg-white px-2.5 py-2 text-xs font-medium text-slate-800 transition-colors hover:border-slate-300 hover:bg-slate-50 disabled:pointer-events-none disabled:opacity-40 dark:border-[#222227] dark:bg-[#121215] dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 sm:px-3.5 sm:text-sm"
      >
        <span>Następna</span>
        <ChevronRight className="size-3.5 shrink-0" aria-hidden="true" />
      </button>
    </div>
  );

  const renderPaperCanvas = (isZoom = false) => {
    if (pageImageUrl) {
      return (
        <div
          style={{ containerType: "inline-size" }}
          className={`@container relative aspect-[960/1358] w-full overflow-hidden rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 ${
            isZoom ? "min-w-[720px] sm:min-w-[920px]" : ""
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={pageImageUrl}
            alt={`Strona ${pageNumber} oryginalnego arkusza CKE`}
            width={960}
            height={1358}
            loading={isZoom || !showAllPages ? "eager" : "lazy"}
            decoding="async"
            className="block h-full w-full select-none object-contain"
          />

          {solvedMode &&
            annotations.map((ann) => {
              if (ann.kind === "pen-underline") {
                return (
                  <div
                    key={ann.id}
                    data-overlay-kind="pen-underline"
                    style={{
                      left: `${ann.xPct}%`,
                      top: `${ann.yPct}%`,
                      width: `${ann.widthPct}%`,
                      height: `${ann.heightPct}%`,
                    }}
                    aria-label={`Podkreślona odpowiedź do zadania ${ann.subTaskNumber ?? ann.taskNumber}: ${ann.answerText}`}
                    className="pointer-events-none absolute z-10 overflow-visible select-none mix-blend-multiply"
                  >
                    <svg
                      viewBox="0 0 100 18"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className="h-full w-full overflow-visible"
                    >
                      <path
                        d="M 1 9 Q 32 13 66 8 T 99 10"
                        fill="none"
                        stroke="#1b365d"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                      />
                      <path
                        d="M 3 12 Q 40 10 96 11"
                        fill="none"
                        stroke="#1b365d"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        opacity="0.45"
                      />
                    </svg>
                  </div>
                );
              }

              if (ann.kind === "pen-circle") {
                return (
                  <div
                    key={ann.id}
                    data-overlay-kind="pen-circle"
                    style={{
                      left: `${ann.xPct}%`,
                      top: `${ann.yPct}%`,
                      width: `${ann.widthPct}%`,
                      height: `${ann.heightPct}%`,
                    }}
                    aria-label={`Zakreślona odpowiedź do zadania ${ann.subTaskNumber ?? ann.taskNumber}: ${ann.answerText}`}
                    className="pointer-events-none absolute z-10 overflow-visible select-none mix-blend-multiply"
                  >
                    <svg
                      viewBox="0 0 60 60"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className="h-full w-full overflow-visible"
                    >
                      <path
                        d="M 44 10 C 22 4 4 16 6 32 C 8 48 26 56 44 50 C 56 44 57 22 42 12 C 36 8 28 7 22 10"
                        fill="none"
                        stroke="#1b365d"
                        strokeWidth="3.6"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                );
              }

              const trimmed = ann.answerText.trim();
              const isPureCheck = trimmed === "✓";
              const isShortToken =
                trimmed.length <= 4 ||
                (ann.boxType === "table-fill" && trimmed.length <= 6);
              const isMultiRowTf =
                Boolean(ann.truthChoices && ann.truthChoices.length > 1) &&
                ann.boxType === "true-false";

              const computedCqw = isPureCheck
                ? Math.min(2.7, Math.max(2.2, ann.heightPct * 0.72))
                : isShortToken
                  ? Math.min(2.55, Math.max(2.1, Math.min(ann.heightPct * 0.68, ann.widthPct * 0.36)))
                  : ann.boxType === "table-fill"
                    ? trimmed.length <= 18
                      ? 2.18
                      : trimmed.length <= 36
                        ? 2.02
                        : 1.9
                    : trimmed.length <= 45
                      ? 2.15
                      : trimmed.length <= 110
                        ? 2.0
                        : 1.9;
              const fontSizeCss = `${computedCqw.toFixed(2)}cqw`;

              return (
                <div
                  key={ann.id}
                  style={{
                    left: `${ann.xPct}%`,
                    top: `${ann.yPct}%`,
                    width: `${ann.widthPct}%`,
                    height: `${ann.heightPct}%`,
                    fontSize: fontSizeCss,
                  }}
                  aria-label={`Odpowiedź do zadania ${ann.subTaskNumber ?? ann.taskNumber}: ${ann.answerText}`}
                  className={`pointer-events-none absolute z-10 flex select-none overflow-visible bg-transparent font-[family-name:var(--font-handwriting)] text-[#1b365d] mix-blend-multiply ${
                    isShortToken
                      ? "items-center justify-center text-center font-bold leading-none"
                      : ann.boxType === "table-fill"
                        ? trimmed.length <= 24
                          ? "-rotate-[0.25deg] items-center justify-center px-[0.4%] text-center font-semibold leading-[1.08]"
                          : "-rotate-[0.25deg] items-center justify-start px-[0.4%] text-left font-semibold leading-[1.08]"
                        : isMultiRowTf
                          ? "flex-col items-end justify-around pr-[2%] font-bold leading-none"
                          : "-rotate-[0.25deg] items-start justify-start px-[0.35%] pt-[0.1%] text-left font-semibold leading-[1.15]"
                  }`}
                >
                  {isMultiRowTf && ann.truthChoices ? (
                    ann.truthChoices.map((choice, idx) => (
                      <span key={idx} className="inline-block tracking-wide">
                        {choice}
                      </span>
                    ))
                  ) : ann.boxType === "multiple-choice" &&
                    ann.markedOptions &&
                    ann.markedOptions.length > 0 &&
                    trimmed.length <= 8 ? (
                    <span className="inline-flex items-center whitespace-nowrap rounded-full border-[1.25px] border-[#1b365d]/75 px-[0.3cqw] py-[0.04cqw] leading-none">
                      {trimmed}
                    </span>
                  ) : (
                    <span className="w-full break-words">{trimmed}</span>
                  )}
                </div>
              );
            })}
        </div>
      );
    }

    // Authentic A4 Vector Paper Fallback for sheets without PNG page scans (e.g. Trial / Fizyka / Matematyka)
    return (
      <div className="w-full rounded-lg border border-zinc-800 bg-white p-5 text-zinc-900 shadow-inner sm:p-7">
        <div className="mb-4 flex items-center justify-between border-b border-zinc-300 pb-2 text-[11px] font-mono text-zinc-600">
          <span>CKE • Strona {pageNumber} z {totalPages}</span>
          <span className="inline-flex items-center gap-1">
            {solvedMode ? (
              <>
                <PenLine className="size-3 text-[#1b365d]" aria-hidden="true" />
                <span className="font-medium text-[#1b365d]">Wypełnienie długopisem</span>
              </>
            ) : (
              "Arkusz do rozwiązania"
            )}
          </span>
        </div>

        <div className="space-y-6">
          {pageTasks.map((task) => {
            const subItems =
              task.subTasks && task.subTasks.length > 0
                ? task.subTasks
                : [
                    {
                      subTaskNumber: task.taskNumber.replace(/^Zadanie\s+/i, ""),
                      points: task.points,
                      taskType: task.taskType ?? "open-text",
                      promptHtml: task.promptHtml,
                      operationalVerb: task.operationalVerb,
                      officialAnswerKey: task.officialAnswerKey,
                      interactiveTableData: task.interactiveTableData,
                      animatedSteps: task.animatedSteps ?? [],
                    },
                  ];

            return (
              <div key={task.id} className="space-y-3 border-b border-zinc-200 pb-5 last:border-b-0">
                {task.subTasks && task.subTasks.length > 0 && (
                  <div
                    className="prose prose-sm max-w-none font-serif text-zinc-900"
                    dangerouslySetInnerHTML={{ __html: task.promptHtml }}
                  />
                )}

                {subItems.map((sub) => {
                  const ann = annotations.find(
                    (a) => a.subTaskNumber === sub.subTaskNumber,
                  );
                  return (
                    <div key={sub.subTaskNumber} className="space-y-2">
                      <div className="flex items-baseline justify-between gap-2">
                        <div
                          className="prose prose-sm max-w-none font-serif text-zinc-900"
                          dangerouslySetInnerHTML={{ __html: sub.promptHtml }}
                        />
                        <span className="shrink-0 font-mono text-[11px] font-semibold text-zinc-600">
                          (0–{sub.points})
                        </span>
                      </div>

                      {sub.interactiveTableData && (
                        <table className="w-full border-collapse border border-zinc-400 text-xs">
                          <thead>
                            <tr className="bg-zinc-100">
                              <th className="border border-zinc-400 px-2.5 py-1.5 text-left font-semibold">
                                {sub.interactiveTableData.headers[0] ?? "Stwierdzenie"}
                              </th>
                              <th className="w-24 border border-zinc-400 px-2.5 py-1.5 text-center font-semibold">
                                {sub.interactiveTableData.headers[1] ?? "P / F"}
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {sub.interactiveTableData.rows.map((row, idx) => (
                              <tr key={idx}>
                                <td className="border border-zinc-400 px-2.5 py-1.5">
                                  {row.statement}
                                </td>
                                <td className="border border-zinc-400 px-2.5 py-1.5 text-center">
                                  {solvedMode ? (
                                    <span className="font-[family-name:var(--font-handwriting)] text-xl font-bold text-[#1b365d]">
                                      {row.correctAnswer}
                                    </span>
                                  ) : (
                                    <span className="font-mono font-bold text-zinc-500">P / F</span>
                                  )}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      )}

                      {!sub.interactiveTableData && (
                        <div className="border-b border-dashed border-zinc-400 px-2 py-1.5 text-xs">
                          {solvedMode ? (
                            <p className="whitespace-pre-line font-[family-name:var(--font-handwriting)] text-lg font-semibold leading-snug text-[#1b365d]">
                              {ann?.answerText ?? sub.officialAnswerKey}
                            </p>
                          ) : (
                            <div className="space-y-2 py-1 font-mono tracking-widest text-zinc-400 opacity-60">
                              <div>............................................................................</div>
                              <div>............................................................................</div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div
      className={`rounded-2xl border border-slate-200 bg-slate-50/90 p-3.5 text-slate-900 dark:border-[#222227] dark:bg-[#09090B] dark:text-zinc-100 ${
        showAllPages ? "[content-visibility:auto] [contain-intrinsic-size:960px_1358px]" : ""
      }`}
    >
      {/* Row 1 (Top): Strict 3-Column Single-Row Symmetrical Pagination */}
      {renderPaginationRow()}

      {/* Row 2: Symmetrical 2-Column Secondary Action Row */}
      <div className="mt-2.5 mb-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-2.5 dark:border-[#222227]">
        {onToggleSolved ? (
          <div className="inline-flex rounded-full border border-slate-200 bg-slate-100 p-0.5 text-xs dark:border-[#222227] dark:bg-[#121215]">
            <button
              type="button"
              onClick={() => onToggleSolved(false)}
              aria-pressed={!solvedMode}
              className={`rounded-full px-3 py-1 font-medium transition-colors ${
                !solvedMode
                  ? "bg-white text-slate-950 shadow-sm dark:bg-zinc-800 dark:text-zinc-100"
                  : "text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-200"
              }`}
            >
              Pusty
            </button>
            <button
              type="button"
              onClick={() => onToggleSolved(true)}
              aria-pressed={solvedMode}
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-medium transition-colors ${
                solvedMode
                  ? "bg-white text-slate-950 shadow-sm dark:bg-zinc-800 dark:text-zinc-100"
                  : "text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-200"
              }`}
            >
              <PenLine className="size-3.5 text-slate-700 dark:text-zinc-300" aria-hidden="true" />
              Rozwiązany (BETA)
            </button>
          </div>
        ) : (
          <div />
        )}

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setZoomOpen(true)}
            className="focus-ring inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-950 dark:border-[#222227] dark:bg-[#121215] dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
          >
            <Maximize2 className="size-3.5" aria-hidden="true" />
            <span>Powiększ 1:1</span>
          </button>
          {onToggleAllPages && (
            <button
              type="button"
              onClick={onToggleAllPages}
              className="focus-ring inline-flex items-center whitespace-nowrap rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-950 dark:border-[#222227] dark:bg-[#121215] dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
            >
              {showAllPages ? "Pojedyncza" : `Wszystkie (${totalPages})`}
            </button>
          )}
        </div>
      </div>

      {/* Solved Overlay BETA Info Banner */}
      {solvedMode && (
        <div
          role="note"
          data-testid="cke-solved-beta-banner"
          className="mb-3 flex items-start gap-2 rounded-xl border border-amber-300/80 bg-amber-50/90 px-3.5 py-2.5 text-xs leading-relaxed text-amber-950 dark:border-amber-700/60 dark:bg-amber-950/35 dark:text-amber-100"
        >
          <AlertTriangle
            className="mt-0.5 size-4 shrink-0 text-amber-600 dark:text-amber-400"
            aria-hidden="true"
          />
          <p>
            Nakładka z rozwiązaniami jest w wersji BETA (część wzorów i równań jest w trakcie poprawy). Pełny klucz znajdziesz niżej w sekcji „Oficjalny klucz i zasady oceniania CKE”. Wyłapałeś błąd? Zgłoś go na{" "}
            <a
              href={DEFAULT_DISCORD_INVITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline underline-offset-2 hover:text-amber-800 dark:hover:text-amber-200"
            >
              Discordzie (#opinie-i-poprawki)
            </a>{" "}
            i odbierz kod -30%.
          </p>
        </div>
      )}

      {/* Main Paper Canvas */}
      <div className="w-full">{renderPaperCanvas(false)}</div>

      {/* Bottom Symmetrical Single-Row Pagination */}
      {!showAllPages && totalPages > 1 && (
        <div className="mt-3 border-t border-slate-200 pt-3 dark:border-[#222227]">
          {renderPaginationRow()}
        </div>
      )}

      {/* Clean Cover / Brudnopis Label when a page has no answer boxes */}
      {deduplicatedAnnotations.length === 0 ? (
        <p className="mt-3 text-center text-xs font-medium text-slate-500 dark:text-zinc-400">
          {pageNumber === 1
            ? "Strona tytułowa arkusza CKE"
            : "Brudnopis / strona bez pól odpowiedzi"}
        </p>
      ) : (
        <details
          key={`key-panel-${pageNumber}-${deduplicatedAnnotations[0]?.id ?? "page"}`}
          className="group mt-3 rounded-xl border border-slate-200 bg-white dark:border-[#222227] dark:bg-[#09090B]"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-4 py-3 text-xs font-medium text-slate-700 transition-colors hover:text-slate-950 dark:text-zinc-300 dark:hover:text-zinc-100 sm:text-sm">
            <span>Oficjalny klucz i zasady oceniania CKE (pokaż rozwiązanie)</span>
            <ChevronDown
              className="size-4 shrink-0 text-slate-600 transition-transform group-open:rotate-180 dark:text-zinc-400"
              aria-hidden="true"
            />
          </summary>
          <div className="space-y-2.5 border-t border-slate-200 p-3.5 dark:border-[#222227]">
            {deduplicatedAnnotations.map((ann) => {
              const relatedChapter = resolveRelatedChapterForAnnotation(
                ann,
                sheetTasks,
              );
              return (
                <div
                  key={`margin-${ann.id}`}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs dark:border-[#222227] dark:bg-[#121215]"
                >
                  <div className="mb-1.5 flex flex-wrap items-center justify-between gap-1.5">
                    <span className="font-bold text-slate-900 dark:text-zinc-100">
                      Zadanie {ann.subTaskNumber ?? ann.taskNumber}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {ann.operationalVerb && (
                        <span className="rounded-full border border-slate-200 bg-white px-2 py-0.5 text-[10px] font-semibold uppercase text-slate-700 dark:border-[#222227] dark:bg-[#09090B] dark:text-zinc-300">
                          {ann.operationalVerb}
                        </span>
                      )}
                      {ann.pointsLabel && (
                        <span className="rounded-full border border-slate-200 bg-white px-2 py-0.5 font-mono text-[10px] text-slate-700 dark:border-[#222227] dark:bg-[#09090B] dark:text-zinc-300">
                          {ann.pointsLabel}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="whitespace-pre-line font-medium leading-relaxed text-slate-900 dark:text-zinc-100">
                    <ChemistryRichText
                      text={ann.combinedAnswers.join(" • ")}
                      allowAutoEquationBlocks
                    />
                  </div>
                  {ann.marginNote && (
                    <div className="mt-1.5 border-t border-slate-200 pt-1.5 text-[11px] leading-relaxed text-slate-600 dark:border-[#222227] dark:text-zinc-400">
                      <ChemistryRichText text={ann.marginNote} />
                    </div>
                  )}
                  <RelatedChapterPill chapter={relatedChapter} />
                </div>
              );
            })}
          </div>
        </details>
      )}

      {/* Fullscreen Zoom Modal Preserving Handwritten Ink Coordinates & Native Pinch-Zoom */}
      <dialog
        ref={dialogRef}
        aria-label={`Podgląd 1:1 — Strona ${pageNumber}`}
        onClose={() => setZoomOpen(false)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setZoomOpen(false);
        }}
        className="m-auto max-h-[94dvh] w-[min(98vw,1120px)] overflow-auto rounded-2xl border border-slate-200 bg-white p-3 text-slate-900 shadow-2xl backdrop:bg-slate-950/75 backdrop:backdrop-blur-sm dark:border-[#222227] dark:bg-[#09090B] dark:text-zinc-100 dark:backdrop:bg-black/85 sm:p-4"
      >
        {zoomOpen && (
          <div className="space-y-3">
            <div className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white/95 px-3 pb-2 pt-[max(0.5rem,env(safe-area-inset-top))] backdrop-blur-md dark:border-[#222227] dark:bg-[#09090B]/95">
              <span className="text-xs font-semibold text-slate-800 dark:text-zinc-200">
                Strona {pageNumber} / {totalPages}
              </span>
              {onToggleSolved && (
                <div className="inline-flex rounded-full border border-slate-200 bg-slate-100 p-0.5 text-xs dark:border-[#222227] dark:bg-[#121215]">
                  <button
                    type="button"
                    onClick={() => onToggleSolved(false)}
                    className={`rounded-full px-3 py-1 font-medium transition-colors ${
                      !solvedMode
                        ? "bg-white text-slate-950 shadow-sm dark:bg-zinc-800 dark:text-zinc-100"
                        : "text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-200"
                    }`}
                  >
                    Pusty arkusz
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleSolved(true)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-medium transition-colors ${
                      solvedMode
                        ? "bg-white text-slate-950 shadow-sm dark:bg-zinc-800 dark:text-zinc-100"
                        : "text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-200"
                    }`}
                  >
                    <PenLine className="size-3.5 text-slate-700 dark:text-zinc-300" aria-hidden="true" />
                    Rozwiązany (BETA)
                  </button>
                </div>
              )}
              <button
                type="button"
                onClick={() => setZoomOpen(false)}
                className="focus-ring inline-flex items-center gap-1 rounded-full border border-slate-300 bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-800 hover:bg-slate-200 dark:border-[#222227] dark:bg-[#121215] dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                <X className="size-3.5" aria-hidden="true" />
                Zamknij (Esc)
              </button>
            </div>
            <div className="touch-pan-x touch-pan-y touch-pinch-zoom overscroll-contain overflow-auto">
              {renderPaperCanvas(true)}
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}

/**
 * Displays the CKE PDF pages for a selected sheet with a single compact metadata
 * card and unified symmetrical page controls directly above the exam sheet.
 */
export function CkeSolvedPdfSheetViewer({
  sheet,
  initialSolved = false,
  filterTasks,
}: {
  sheet: CkeExamSheet;
  initialSolved?: boolean;
  filterTasks?: CkeExamTask[];
}) {
  const [solvedMode, setSolvedMode] = useState<boolean>(initialSolved);
  const [showAllPages, setShowAllPages] = useState<boolean>(false);
  const [activePage, setActivePage] = useState<number>(1);

  const pageUrls = sheet.pageImageUrls ?? [];
  const activeTaskList = filterTasks ?? sheet.tasks;
  const pendingScrollYRef = useRef<number | null>(null);

  const taskPages = useMemo(() => {
    if (pageUrls.length > 0) {
      return pageUrls.map((_, i) => i + 1);
    }
    const maxTaskPage = Math.max(
      1,
      ...sheet.tasks.map((t) => t.pdfPageNumber ?? 1),
    );
    return Array.from({ length: maxTaskPage }, (_, i) => i + 1);
  }, [pageUrls, sheet.tasks]);

  // Default to the first page that actually contains exam tasks (skip cover page when starting single-page mode)
  useEffect(() => {
    const firstContentPage =
      activeTaskList.find((t) => typeof t.pdfPageNumber === "number")?.pdfPageNumber ??
      (taskPages.length >= 2 ? 2 : 1);
    setActivePage(Math.min(Math.max(1, firstContentPage), taskPages.length));
  }, [sheet.id, taskPages.length, activeTaskList]);

  const totalPages = taskPages.length;
  const clampedPage = Math.min(Math.max(1, activePage), totalPages);
  const visiblePageNumbers = showAllPages ? taskPages : [clampedPage];

  const goToPage = useCallback(
    (updater: number | ((p: number) => number)) => {
      pendingScrollYRef.current = typeof window !== "undefined" ? window.scrollY : null;
      setActivePage((prev) => {
        const next = typeof updater === "function" ? updater(prev) : updater;
        return Math.min(Math.max(1, next), totalPages);
      });
    },
    [totalPages],
  );

  // Preserve exact vertical scroll offset when flipping exam pages (prevents bottom-bar jump)
  useLayoutEffect(() => {
    const savedY = pendingScrollYRef.current;
    if (savedY === null) return;
    pendingScrollYRef.current = null;
    window.scrollTo({ top: savedY, behavior: "instant" as ScrollBehavior });
    const raf = requestAnimationFrame(() => {
      if (Math.abs(window.scrollY - savedY) > 2) {
        window.scrollTo({ top: savedY, behavior: "instant" as ScrollBehavior });
      }
    });
    return () => cancelAnimationFrame(raf);
  }, [clampedPage]);

  // Desktop ArrowLeft / ArrowRight navigation without viewport jump
  useEffect(() => {
    if (showAllPages || totalPages <= 1) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (document.querySelector("dialog[open]")) return;
      if (e.key === "ArrowLeft" && clampedPage > 1) {
        e.preventDefault();
        goToPage((p) => p - 1);
      } else if (e.key === "ArrowRight" && clampedPage < totalPages) {
        e.preventDefault();
        goToPage((p) => p + 1);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [showAllPages, totalPages, clampedPage, goToPage]);

  return (
    <div className="space-y-4">
      {/* Compact Single-Card Exam Metadata Header */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-[#222227] dark:bg-[#09090B]">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs text-slate-700 dark:text-zinc-300">
          <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono font-semibold text-slate-900 dark:border-[#222227] dark:bg-[#121215] dark:text-zinc-100">
            {sheet.symbol ?? sheet.id}
          </span>
          <span aria-hidden="true" className="text-slate-400 dark:text-zinc-600">
            •
          </span>
          <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-medium text-slate-700 dark:border-[#222227] dark:bg-[#121215] dark:text-zinc-300">
            {sheet.formula === "2023" ? "Formuła 2023 (Nowa matura)" : "Formuła 2015"}
          </span>
          <span aria-hidden="true" className="text-slate-400 dark:text-zinc-600">
            •
          </span>
          <h3 className="font-bold text-slate-900 dark:text-zinc-100">{sheet.title}</h3>
          <span aria-hidden="true" className="text-slate-400 dark:text-zinc-600">
            •
          </span>
          <span className="font-mono tabular-nums text-slate-600 dark:text-zinc-400">
            {sheet.totalTasks} zadań • {sheet.totalPoints} pkt • {totalPages} str.
          </span>
        </div>
      </div>

      {/* Rendered Sequence of Original Exam Pages */}
      <div className="space-y-6">
        {visiblePageNumbers.map((pageNo) => {
          const pageImg = pageUrls[pageNo - 1];
          const annotations = getPdfOverlaysForPage(sheet.id, pageNo, activeTaskList);
          const tasksOnPage = activeTaskList.filter(
            (t) => (t.pdfPageNumber ?? 1) === pageNo,
          );
          return (
            <CkeSolvedPdfPageOverlay
              key={`${sheet.id}-p${pageNo}`}
              sheetId={sheet.id}
              pageNumber={pageNo}
              totalPages={totalPages}
              pageImageUrl={pageImg}
              annotations={annotations}
              pageTasks={tasksOnPage}
              sheetTasks={activeTaskList}
              solvedMode={solvedMode}
              onToggleSolved={setSolvedMode}
              onPrevPage={() => goToPage((p) => Math.max(1, p - 1))}
              onNextPage={() => goToPage((p) => Math.min(totalPages, p + 1))}
              canPrevPage={clampedPage > 1}
              canNextPage={clampedPage < totalPages}
              showAllPages={showAllPages}
              onToggleAllPages={() => setShowAllPages((prev) => !prev)}
            />
          );
        })}
      </div>

      <div className="pt-2">
        <NativeUpgradeCard placement="arkusz" />
      </div>
    </div>
  );
}

/**
 * Divided Matura section repository rendered below theory chapters and in Matura views:
 * - Selector between Formuła 2023 (Nowa matura) and Formuła 2015
 * - Grouped into:
 *   1) Arkusze CKE z poprzednich lat (2015–2024)
 *   2) Arkusze Próbne (CKE / Diagnostyczne)
 * - Displays authentic 1:1 CKE PDF pages with blank vs solved overlay toggle.
 */
export function CkeExamSheetsRepositoryView({
  subject,
  onExitExamMode,
}: {
  subject?: string;
  onExitExamMode?: () => void;
}) {
  const sheets = useMemo(() => getCkeExamSheets(subject), [subject]);

  const [formula, setFormula] = useState<"2023" | "2015">("2023");
  const [selectedSheetId, setSelectedSheetId] = useState<string>("");

  useEffect(() => {
    const paramFormula = new URLSearchParams(window.location.search).get("formula");
    if (paramFormula === "2015" || paramFormula === "2023") {
      setFormula(paramFormula);
    }
  }, []);

  const formulaSheets = useMemo(
    () => sheets.filter((s) => s.formula === formula),
    [sheets, formula],
  );

  const officialSheets = useMemo(
    () => formulaSheets.filter((s) => (s.sheetCategory ?? "official") === "official"),
    [formulaSheets],
  );

  const trialSheets = useMemo(
    () => formulaSheets.filter((s) => s.sheetCategory === "trial"),
    [formulaSheets],
  );

  const activeSheet: CkeExamSheet | undefined = useMemo(
    () =>
      formulaSheets.find((s) => s.id === selectedSheetId) ??
      officialSheets[0] ??
      trialSheets[0] ??
      sheets[0],
    [formulaSheets, selectedSheetId, officialSheets, trialSheets, sheets],
  );

  return (
    <section
      aria-label="Repozytorium Arkuszy Maturalnych CKE"
      className="my-4 space-y-6 rounded-2xl border border-slate-200 bg-white p-4 text-slate-900 shadow-sm dark:border-[#222227] dark:bg-[#09090B] dark:text-zinc-100 sm:p-5"
    >
      {/* Top Header & Formuła 2023 (Nowa matura) / Formuła 2015 Selector */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-[#222227]">
        <div className="inline-flex rounded-full border border-slate-200 bg-slate-100 p-1 text-xs dark:border-[#222227] dark:bg-[#121215]">
          <button
            type="button"
            onClick={() => setFormula("2023")}
            aria-pressed={formula === "2023"}
            className={`rounded-full border px-3.5 py-1.5 font-semibold transition-colors ${
              formula === "2023"
                ? "border-slate-300 bg-white text-slate-950 shadow-sm dark:border-[#2E2E35] dark:bg-zinc-800 dark:text-zinc-100"
                : "border-transparent text-slate-600 hover:text-slate-950 dark:text-zinc-400 dark:hover:text-zinc-100"
            }`}
          >
            Formuła 2023 (Nowa matura)
          </button>
          <button
            type="button"
            onClick={() => setFormula("2015")}
            aria-pressed={formula === "2015"}
            className={`rounded-full border px-3.5 py-1.5 font-semibold transition-colors ${
              formula === "2015"
                ? "border-slate-300 bg-white text-slate-950 shadow-sm dark:border-[#2E2E35] dark:bg-zinc-800 dark:text-zinc-100"
                : "border-transparent text-slate-600 hover:text-slate-950 dark:text-zinc-400 dark:hover:text-zinc-100"
            }`}
          >
            Formuła 2015
          </button>
        </div>

        {onExitExamMode && (
          <button
            type="button"
            onClick={onExitExamMode}
            className="focus-ring rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-100 dark:border-[#222227] dark:bg-[#121215] dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            ← Wróć do podręcznika
          </button>
        )}
      </div>

      {/* Group 1: Official Past CKE Exams (2015–2024) */}
      {officialSheets.length > 0 && (
        <div className="space-y-2.5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
            Arkusze CKE z poprzednich lat (2015–2024)
          </h3>
          <div className="flex flex-wrap gap-2">
            {officialSheets.map((sheet) => {
              const active = activeSheet?.id === sheet.id;
              return (
                <button
                  key={sheet.id}
                  type="button"
                  onClick={() => setSelectedSheetId(sheet.id)}
                  className={`rounded-xl border px-3.5 py-2.5 text-left text-xs transition-colors ${
                    active
                      ? "border-slate-900 bg-slate-100 font-semibold text-slate-950 shadow-sm dark:border-zinc-400 dark:bg-[#18181b] dark:text-zinc-100"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:text-slate-950 dark:border-[#222227] dark:bg-[#121215] dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <FileText
                      className={`size-3.5 ${active ? "text-slate-900 dark:text-zinc-100" : "text-slate-500 dark:text-zinc-400"}`}
                      aria-hidden="true"
                    />
                    <span>{sheet.title}</span>
                  </div>
                  <span className="mt-1 block font-mono text-[10px] text-slate-500 dark:text-zinc-400">
                    {sheet.totalTasks} zadań • {sheet.totalPoints} pkt
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Group 2: Trial / Diagnostic CKE Sheets */}
      {trialSheets.length > 0 && (
        <div className="space-y-2.5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
            Arkusze Próbne (CKE / Diagnostyczne)
          </h3>
          <div className="flex flex-wrap gap-2">
            {trialSheets.map((sheet) => {
              const active = activeSheet?.id === sheet.id;
              return (
                <button
                  key={sheet.id}
                  type="button"
                  onClick={() => setSelectedSheetId(sheet.id)}
                  className={`rounded-xl border px-3.5 py-2.5 text-left text-xs transition-colors ${
                    active
                      ? "border-slate-900 bg-slate-100 font-semibold text-slate-950 shadow-sm dark:border-zinc-400 dark:bg-[#18181b] dark:text-zinc-100"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:text-slate-950 dark:border-[#222227] dark:bg-[#121215] dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <FileText
                      className={`size-3.5 ${active ? "text-slate-900 dark:text-zinc-100" : "text-slate-500 dark:text-zinc-400"}`}
                      aria-hidden="true"
                    />
                    <span>{sheet.title}</span>
                  </div>
                  <span className="mt-1 block font-mono text-[10px] text-slate-500 dark:text-zinc-400">
                    {sheet.totalTasks} zadań • {sheet.totalPoints} pkt
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Selected Sheet Solved PDF Page Viewer */}
      {activeSheet ? (
        <CkeSolvedPdfSheetViewer sheet={activeSheet} />
      ) : (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-center text-xs text-slate-600 dark:border-[#222227] dark:bg-[#121215] dark:text-zinc-400">
          Brak arkuszy maturalnych dla wybranego filtra.
        </div>
      )}
    </section>
  );
}
