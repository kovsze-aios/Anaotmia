"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Clock, FileText } from "lucide-react";
import { TableOfContents, ToCItem } from "./TableOfContents";
import { ActiveRecall } from "./ActiveRecall";
import { AnatomyFigure } from "./AnatomyFigure";
import type { TextbookSection, ContentBlock } from "@/server/models";
import type { TextbookFigure } from "@/types/textbook-figures";
import { formatOcrText, getSectionWordCount, uniqueId } from "@/lib/textbookFormatting";
import { AnatomicalTextLinker, AnatomyRichText } from "./textbook/AnatomyRichText";
import { ChemistryRichHtml, ChemistryRichText } from "./textbook/ChemicalEquationBlock";
import { TextbookFigureCard } from "./textbook/TextbookFigureCard";
import { TopicMediaHub } from "./media/TopicMediaHub";
import { getFiguresForChapter } from "@/data/textbook-figures";


function parseMarkdownContent(text: string = "") {

  const parts = text.split(/^(#{1,6})\s+(.+)$/gm);
  const nodes: React.ReactNode[] = [];
  const headers: ToCItem[] = [];
  const usedIds = new Map<string, number>();

  for (let i = 0; i < parts.length; i += 3) {
    if (parts[i]) {
      const formattedText = formatOcrText(parts[i]);
      const paragraphs = formattedText.split(/\n\n+/);
      const paraNodes = paragraphs.filter(p => p.trim() !== "").map((p, idx) => <p key={`text-${i}-${idx}`}>{p}</p>);
      nodes.push(<React.Fragment key={`frag-${i}`}>{paraNodes}</React.Fragment>);
    }
    if (i + 1 < parts.length) {
      const level = parts[i + 1].length;
      const title = parts[i + 2];
      const id = uniqueId(title, usedIds);
      const Tag = `h${level}` as keyof React.JSX.IntrinsicElements;

      const textSizeClass = level === 2 ? 'text-2xl' : level === 3 ? 'text-xl' : 'text-lg';
      nodes.push(
        <Tag key={`h-${i}`} id={id} className={`scroll-mt-20 font-bold mt-6 mb-4 ${textSizeClass}`}>
          {title}
        </Tag>
      );
      headers.push({ level, title, id });
    }
  }
  return { nodes, headers };
}

interface TextbookContentProps {
  section: TextbookSection;
  subject?: string;
  /**
   * Turns chapter words that name an anatomical structure into links into the
   * 3D atlas. Off by default: the atlas models human anatomy, so the terms
   * mean something in the anatomy and physiology corpora and would be noise in
   * a chemistry chapter that happens to mention "jelito".
   */
  linkAnatomy?: boolean;
}

function ContentBlockRenderer({
  block,
  linkAnatomy = false,
}: {
  block: ContentBlock;
  linkAnatomy?: boolean;
}) {
  switch (block.type) {
    case "paragraph":
      return linkAnatomy ? (
        <AnatomicalTextLinker
          html={`<p>${block.text}</p>`}
          className="textbook-paragraph"
        />
      ) : (
        <p className="textbook-paragraph">{block.text}</p>
      );
    case "heading": {
      const Tag = `h${block.level}` as keyof React.JSX.IntrinsicElements;
      return <Tag className={`textbook-heading h${block.level}`}>{block.text}</Tag>;
    }
    case "list":
      return (
        <ul className="textbook-list">
          {block.items.map((item, i) => (
            <li key={i}>
              {linkAnatomy ? (
                <AnatomicalTextLinker
                  html={item}
                  className="inline"
                />
              ) : (
                item
              )}
            </li>
          ))}
        </ul>
      );
    case "table":
      return (
        <div className="textbook-table-wrapper">
          <table className="textbook-table">
            {block.headers.length > 0 && (
              <thead><tr>{block.headers.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
            )}
            <tbody>
              {block.rows.map((row, i) => (
                <tr key={i}>{row.map((cell, j) => <td key={j}>{cell}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "image":
      return <AnatomyFigure src={block.src} caption={block.caption} source={block.source} />;
    default:
      return null;
  }
}

function MarkdownBlock({ text }: { text: string }) {
  const { nodes, headers } = useMemo(() => parseMarkdownContent(text), [text]);
  return (
    <>
      <TableOfContents items={headers} />
      <div className="mt-4 prose prose-sm md:prose-base prose-zinc dark:prose-invert max-w-none text-justify leading-relaxed textbook-article__content">
        {nodes}
      </div>
    </>
  );
}

// Bolt: Extracted scroll progress state into a separate component
// to prevent the entire TextbookContent from re-rendering on every scroll event.
function ScrollProgressBar() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (windowHeight === 0) return;

      requestAnimationFrame(() => setScrollProgress((totalScroll / windowHeight) * 100));
    }

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className="pointer-events-none fixed top-0 left-0 z-[60] h-[2px] bg-[#3a5062] transition-[width] duration-150 dark:bg-zinc-300"
      style={{ width: `${scrollProgress}%` }}
    />
  );
}

function scoreTextForFigure(text: string, figure: TextbookFigure): number {
  const normalized = text.replace(/<[^>]+>/g, " ").toLowerCase();
  const terms = [
    figure.titlePl,
    ...figure.hotspots.map((h) => h.labelPl),
  ]
    .join(" ")
    .toLowerCase()
    .split(/[^a-ząćęłńóśźż0-9]+/)
    .filter((w) => w.length >= 4);

  let score = 0;
  for (const term of new Set(terms)) {
    if (normalized.includes(term)) score += 1;
  }
  return score;
}

type HtmlWithFigureSegment =
  | { kind: "html"; html: string }
  | { kind: "figure"; figure: TextbookFigure };

function interleaveFiguresInHtml(
  html: string,
  figures: TextbookFigure[],
): HtmlWithFigureSegment[] {
  if (figures.length === 0) {
    return [{ kind: "html", html }];
  }

  const boundaryRegex = /<\/(?:p|h[2-4]|ul|ol|table)>/gi;
  const boundaries: number[] = [];
  let match: RegExpExecArray | null;
  while ((match = boundaryRegex.exec(html)) !== null) {
    boundaries.push(match.index + match[0].length);
  }

  if (boundaries.length === 0) {
    return [
      { kind: "html", html },
      ...figures.map((figure): HtmlWithFigureSegment => ({ kind: "figure", figure })),
    ];
  }

  const blockChunks: string[] = [];
  let prev = 0;
  for (const endPos of boundaries) {
    blockChunks.push(html.slice(prev, endPos));
    prev = endPos;
  }
  const trailing = html.slice(prev);

  const figsByBlock = new Map<number, TextbookFigure[]>();
  const usedBlockIndices = new Set<number>();

  figures.forEach((figure, figIdx) => {
    let bestIdx = Math.min(
      Math.floor(((figIdx + 1) * blockChunks.length) / (figures.length + 1)),
      blockChunks.length - 1,
    );
    let bestScore = 0;

    for (let i = 0; i < blockChunks.length; i++) {
      const score = scoreTextForFigure(blockChunks[i], figure);
      if (score > bestScore || (score === bestScore && score > 0 && !usedBlockIndices.has(i))) {
        bestScore = score;
        bestIdx = i;
      }
    }

    usedBlockIndices.add(bestIdx);
    const list = figsByBlock.get(bestIdx) ?? [];
    list.push(figure);
    figsByBlock.set(bestIdx, list);
  });

  const segments: HtmlWithFigureSegment[] = [];
  let currentHtml = "";

  blockChunks.forEach((chunk, idx) => {
    currentHtml += chunk;
    const figs = figsByBlock.get(idx);
    if (figs && figs.length > 0) {
      if (currentHtml) {
        segments.push({ kind: "html", html: currentHtml });
        currentHtml = "";
      }
      for (const figure of figs) {
        segments.push({ kind: "figure", figure });
      }
    }
  });

  currentHtml += trailing;
  if (currentHtml.trim()) {
    segments.push({ kind: "html", html: currentHtml });
  }

  return segments;
}

export function TextbookContent({
  section,
  subject,
  linkAnatomy = false,
}: TextbookContentProps) {
  // The corpus is static per route, so the count is stable — memoising it
  // stops a full text rescan on every re-render (theme toggle, etc.).
  const wordCount = useMemo(() => getSectionWordCount(section), [section]);
  const readingTime = Math.ceil(wordCount / 200) || 1;
  const chapterFigures = useMemo(
    () =>
      getFiguresForChapter({
        subject,
        chapterId: section.id,
        chapterTitle: section.title,
      }),
    [subject, section.id, section.title],
  );

  // Map chapter figures to their most relevant prose page so each figure appears inline.
  const figuresByPageIndex = useMemo(() => {
    const map = new Map<number, TextbookFigure[]>();
    if (!section.pages || section.pages.length === 0 || chapterFigures.length === 0) {
      return map;
    }

    const contentPageIndices = section.pages
      .map((p, idx) => ({ p, idx }))
      .filter(({ p }) => !p.htmlContent.includes("Wytyczne CKE i Pewniaki Maturalne"))
      .map(({ idx }) => idx);

    const candidateIndices =
      contentPageIndices.length > 0
        ? contentPageIndices
        : section.pages.map((_, idx) => idx);

    chapterFigures.forEach((figure, figIdx) => {
      let bestPageIdx = candidateIndices[figIdx % candidateIndices.length];
      let bestScore = 0;

      for (const pageIdx of candidateIndices) {
        const s = scoreTextForFigure(section.pages![pageIdx].htmlContent, figure);
        if (s > bestScore) {
          bestScore = s;
          bestPageIdx = pageIdx;
        }
      }

      const list = map.get(bestPageIdx) ?? [];
      list.push(figure);
      map.set(bestPageIdx, list);
    });

    return map;
  }, [section.pages, chapterFigures]);

  const unplacedFiguresForBlocks =
    !section.pages || section.pages.length === 0 ? chapterFigures : [];

  return (
    <article className="textbook-article relative min-w-0 pt-4">
      <ScrollProgressBar />

      <div className="mb-6 flex flex-wrap items-center gap-2.5 sm:gap-3">
        <h1 className="textbook-article__title !mb-0">{section.title}</h1>
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600 shadow-2xs dark:border-[#222227] dark:bg-[#09090B] dark:text-zinc-300 dark:shadow-none">
          <Clock className="size-3.5 shrink-0 text-slate-600 dark:text-zinc-300" aria-hidden="true" />
          Czas czytania: ~{readingTime} min
        </span>
        {section.recallQuestions.length > 0 && (
          <a
            href="#active-recall"
            className="focus-ring inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-[#3a5062] transition-colors hover:border-slate-400 hover:bg-white dark:border-[#222227] dark:bg-[#121215] dark:text-zinc-200 dark:hover:border-zinc-700"
          >
            Przejdź do Active Recall ↓
          </a>
        )}
      </div>

      {section.toc && section.toc.length > 0 && (
        <div className="mb-6">
          <TableOfContents
            items={section.toc.map((t) => ({ id: t.anchorId, title: t.title, level: 3 }))}
          />
        </div>
      )}

      <TopicMediaHub
        topicKeys={[
          ...(subject ? [`${subject}/${section.id}`] : []),
          section.id,
        ]}
        className="mb-6"
      />

      {section.pages && section.pages.length > 0 ? (
        <div
          data-testid="continuous-chapter-body"
          className="structured-pages-section mb-10 space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] sm:p-8 dark:border-[#222227] dark:bg-[#09090B] dark:shadow-none"
        >
          {section.pages.map((page, pageIndex) => {
            const pageFigures = figuresByPageIndex.get(pageIndex) ?? [];
            const segments = interleaveFiguresInHtml(page.htmlContent, pageFigures);

            return (
              <div key={pageIndex} className="space-y-4">
                {segments.map((seg, segIdx) =>
                  seg.kind === "figure" ? (
                    <TextbookFigureCard key={seg.figure.id} figure={seg.figure} />
                  ) : linkAnatomy ? (
                    <AnatomyRichText
                      key={`html-${segIdx}`}
                      html={seg.html}
                      className="prose prose-sm md:prose-base prose-zinc dark:prose-invert max-w-none text-justify leading-relaxed"
                    />
                  ) : (
                    <ChemistryRichHtml
                      key={`html-${segIdx}`}
                      html={seg.html}
                      className="prose prose-sm md:prose-base prose-zinc dark:prose-invert max-w-none text-justify leading-relaxed"
                    />
                  ),
                )}
              </div>
            );
          })}
        </div>
      ) : (
        section.summary &&
        (!section.content || section.content.length === 0) && (
          <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] sm:p-7 dark:border-[#222227] dark:bg-[#09090B] dark:shadow-none">
            <div className="prose prose-sm md:prose-base prose-slate dark:prose-invert max-w-none text-justify">
              {section.summary.split('\n').map((line, idx) => {
                if (line.trim().startsWith('-')) {
                  return (
                    <li key={idx} className="ml-4 list-disc">
                      <ChemistryRichText text={line.replace(/^-\s*/, '')} />
                    </li>
                  );
                }
                return (
                  <p key={idx}>
                    <ChemistryRichText text={line} allowAutoEquationBlocks />
                  </p>
                );
              })}
            </div>
          </div>
        )
      )}

      {(() => {
        const allSources = [];
        if (!section.pages && section.academic_detail) {
          allSources.push({ title: "Notatki", content: section.academic_detail });
        }
        if (section.academic_sources) {
          allSources.push(...section.academic_sources);
        }

        const hasContentBlocks = section.content && section.content.length > 0;

        if (allSources.length === 0 && !hasContentBlocks && unplacedFiguresForBlocks.length === 0) {
          return null;
        }

        const contentBlocks = section.content ?? [];
        const figureInsertIndexByBlock = new Map<number, TextbookFigure[]>();
        const remainingForSources: TextbookFigure[] = [];

        if (unplacedFiguresForBlocks.length > 0) {
          if (hasContentBlocks) {
            unplacedFiguresForBlocks.forEach((fig, idx) => {
              let bestIdx = Math.min(idx, contentBlocks.length - 1);
              let bestScore = 0;
              contentBlocks.forEach((b, bIdx) => {
                const txt =
                  "text" in b
                    ? b.text
                    : "items" in b
                      ? b.items.join(" ")
                      : "";
                const s = scoreTextForFigure(txt, fig);
                if (s > bestScore) {
                  bestScore = s;
                  bestIdx = bIdx;
                }
              });
              const arr = figureInsertIndexByBlock.get(bestIdx) ?? [];
              arr.push(fig);
              figureInsertIndexByBlock.set(bestIdx, arr);
            });
          } else {
            remainingForSources.push(...unplacedFiguresForBlocks);
          }
        }

        return (
          <div className="deep-theory-section border-t border-zinc-100 pt-6 dark:border-zinc-800">
            {allSources.length === 1 ? (
              <>
                <h3 className="mb-4 text-xl font-bold">Pełny opis akademicki</h3>
                <MarkdownBlock text={allSources[0].content} />
              </>
            ) : allSources.length > 1 ? (
              <div className="flex flex-col gap-4">
                {allSources.map((src, i) => (
                  <details key={i} className="group" open={false}>
                    <summary
                      className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50 list-none [&::-webkit-details-marker]:hidden focus-ring dark:border-[#222227] dark:bg-[#09090B] dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:bg-[#121215]"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          e.currentTarget.parentElement?.toggleAttribute('open');
                        }
                      }}
                    >
                      Rozwiń pełny opis akademicki: {src.title}
                    </summary>
                    <div className="px-4"><MarkdownBlock text={src.content} /></div>
                  </details>
                ))}
              </div>
            ) : null}

            {remainingForSources.map((fig) => (
              <TextbookFigureCard key={fig.id} figure={fig} />
            ))}

            {hasContentBlocks && (
              <div className="mt-4 prose prose-sm md:prose-base prose-zinc dark:prose-invert max-w-none text-justify leading-relaxed textbook-article__content">
                {contentBlocks.map((block, index) => (
                  <React.Fragment key={index}>
                    <ContentBlockRenderer
                      block={block}
                      linkAnatomy={linkAnatomy}
                    />
                    {(figureInsertIndexByBlock.get(index) ?? []).map((fig) => (
                      <TextbookFigureCard key={fig.id} figure={fig} />
                    ))}
                  </React.Fragment>
                ))}
              </div>
            )}
          </div>
        );
      })()}

      {section.recallQuestions.length > 0 && (
        <section
          id="active-recall"
          aria-labelledby="active-recall-heading"
          className="scroll-mt-24 mt-10 border-t border-slate-200 pt-7 dark:border-[#222227]"
        >
          <h2
            id="active-recall-heading"
            className="mb-4 text-base font-bold tracking-tight text-slate-900 sm:text-lg dark:text-zinc-100"
          >
            Sprawdź się — Active Recall
          </h2>
          <div className="flex flex-col gap-2.5">
            {section.recallQuestions.map((q) => (
              <ActiveRecall
                key={q.id}
                question={q.question}
                answer={q.answer}
                examRef={q.examRef}
              />
            ))}
          </div>
        </section>
      )}

      {(() => {
        const baseMaturaSubject = subject?.replace(/-matura-(?:2015|2023)$/, "");
        const isMaturaSubject =
          baseMaturaSubject === "biologia" ||
          baseMaturaSubject === "chemia" ||
          baseMaturaSubject === "fizyka" ||
          baseMaturaSubject === "matematyka";

        if (!isMaturaSubject || !baseMaturaSubject) return null;

        const formulaSuffix = subject?.includes("2015") ? "?formula=2015" : "";
        return (
          <div className="mt-10 border-t border-slate-200 pt-6 dark:border-[#222227]">
            <Link
              href={`/theory/${baseMaturaSubject}${formulaSuffix}#sekcja-matura`}
              className="focus-ring group flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 text-slate-900 shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3a5062]/50 hover:shadow-md dark:border-[#222227] dark:bg-[#09090B] dark:text-zinc-100 dark:shadow-none dark:hover:border-zinc-700"
            >
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                  Zadania maturalne CKE z tego działu
                </p>
                <p className="mt-0.5 text-xs text-slate-600 dark:text-zinc-400">
                  Pełne arkusze CKE 1:1 z oryginalnymi stronami PDF i kluczem odpowiedzi
                </p>
              </div>
              <span className="inline-flex min-h-[36px] shrink-0 items-center whitespace-nowrap rounded-full border border-slate-300 bg-slate-100 px-3.5 py-1.5 text-xs font-semibold text-slate-900 transition-transform group-hover:translate-x-0.5 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100">
                Przejdź do arkuszy 1:1 →
              </span>
            </Link>
          </div>
        );
      })()}

      {(section.licenseAttribution ?? section.ckeMetadata?.licenseAttribution) && (
        <footer
          data-testid="license-attribution-footer"
          className="mt-8 flex items-start gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs text-slate-600 dark:border-[#222227] dark:bg-[#09090B] dark:text-zinc-400"
        >
          <FileText className="mt-0.5 size-3.5 shrink-0 text-zinc-500 dark:text-zinc-400" aria-hidden="true" />
          <span>{section.licenseAttribution ?? section.ckeMetadata?.licenseAttribution}</span>
        </footer>
      )}
    </article>
  );
}
