"use client";

import React, { useMemo } from "react";
import katex from "katex";
import "katex/contrib/mhchem";
import { cn } from "@/lib/utils";

const KATEX_OPTIONS = {
  throwOnError: false,
  strict: "ignore" as const,
  trust: false,
};

function unwrapDisplayOrInlineDelimiters(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed.startsWith("$$") && trimmed.endsWith("$$") && trimmed.length > 4) {
    return trimmed.slice(2, -2).trim();
  }
  if (trimmed.startsWith("$") && trimmed.endsWith("$") && trimmed.length > 2) {
    return trimmed.slice(1, -1).trim();
  }
  return trimmed;
}

/**
 * Reads a `{...}` balanced brace group starting at `openIdx` (which must be `{`).
 * Returns the slice end index (exclusive of closing `}`) or `-1` if unbalanced.
 */
function findBalancedBraceEnd(src: string, openIdx: number): number {
  if (src[openIdx] !== "{") return -1;
  let depth = 0;
  for (let i = openIdx; i < src.length; i += 1) {
    const ch = src[i];
    if (ch === "\\" && i + 1 < src.length) {
      i += 1;
      continue;
    }
    if (ch === "{") depth += 1;
    else if (ch === "}") {
      depth -= 1;
      if (depth === 0) return i + 1;
    }
  }
  return -1;
}

function escapeHtmlString(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

const SAFE_INLINE_TAG_RE = /^<\/?(?:strong|em|sub|sup)>/i;
const SAFE_INLINE_TAG_TEST_RE = /<\/?(?:strong|em|sub|sup)>/i;

function escapeHtmlChar(ch: string): string {
  if (ch === "&") return "&amp;";
  if (ch === "<") return "&lt;";
  if (ch === ">") return "&gt;";
  return ch;
}

function renderLatexToHtml(latex: string, displayMode: boolean): string {
  try {
    return katex.renderToString(unwrapDisplayOrInlineDelimiters(latex), {
      ...KATEX_OPTIONS,
      displayMode,
    });
  } catch {
    return escapeHtmlString(latex);
  }
}

/**
 * Converts `\ce{...}`, `\pu{...}`, `\overset{...}{\ce{...}}`, and `$...$` math
 * inside an HTML string (or plain text when `escapePlainText` is true) into
 * server/client-identical KaTeX HTML markup.
 */
export function transformInlineChemAndMathHtml(
  html: string,
  escapePlainText = false,
): string {
  if (
    !html ||
    (!html.includes("\\ce{") &&
      !html.includes("\\pu{") &&
      !html.includes("\\overset{") &&
      !html.includes("$") &&
      !(escapePlainText && SAFE_INLINE_TAG_TEST_RE.test(html)))
  ) {
    return escapePlainText ? escapeHtmlString(html) : html;
  }

  let out = "";
  let i = 0;

  while (i < html.length) {
    // 1. Preserve HTML tags verbatim (only when rendering raw HTML input),
    //    or preserve strictly whitelisted inline emphasis tags when escapePlainText is true.
    if (!escapePlainText && html[i] === "<") {
      const closeTag = html.indexOf(">", i);
      if (closeTag !== -1) {
        out += html.slice(i, closeTag + 1);
        i = closeTag + 1;
        continue;
      }
    } else if (escapePlainText && html[i] === "<") {
      const safeTag = SAFE_INLINE_TAG_RE.exec(html.slice(i));
      if (safeTag) {
        out += safeTag[0];
        i += safeTag[0].length;
        continue;
      }
    }

    // 2. \overset{...}{\ce{...}} or \underset{...}{\ce{...}}
    if (
      html.startsWith("\\overset{", i) ||
      html.startsWith("\\underset{", i)
    ) {
      const cmdEnd = html.indexOf("{", i);
      const firstEnd = findBalancedBraceEnd(html, cmdEnd);
      if (firstEnd !== -1 && html[firstEnd] === "{") {
        const secondEnd = findBalancedBraceEnd(html, firstEnd);
        if (secondEnd !== -1) {
          const expr = html.slice(i, secondEnd);
          out += `<span class="chem-inline inline-block max-w-full overflow-x-auto align-middle">${renderLatexToHtml(expr, false)}</span>`;
          i = secondEnd;
          continue;
        }
      }
    }

    // 3. Inline \ce{...} or \pu{...}
    if (html.startsWith("\\ce{", i) || html.startsWith("\\pu{", i)) {
      const braceStart = i + 3;
      const braceEnd = findBalancedBraceEnd(html, braceStart);
      if (braceEnd !== -1) {
        const expr = html.slice(i, braceEnd);
        out += `<span class="chem-inline inline-block max-w-full overflow-x-auto align-middle">${renderLatexToHtml(expr, false)}</span>`;
        i = braceEnd;
        continue;
      }
    }

    // 4. Inline math $...$ (single-line, does not span HTML tags)
    if (html[i] === "$" && html[i + 1] !== "$") {
      let closeDollar = -1;
      for (let j = i + 1; j < html.length; j += 1) {
        if (html[j] === "\\" && j + 1 < html.length) {
          j += 1;
          continue;
        }
        if (
          (!escapePlainText &&
            html[j] === "<" &&
            /^<\/?[A-Za-z!]/.test(html.slice(j))) ||
          html[j] === "\n"
        ) {
          break;
        }
        if (html[j] === "$") {
          closeDollar = j;
          break;
        }
      }
      if (closeDollar > i + 1) {
        const inner = html.slice(i + 1, closeDollar);
        const trimmed = inner.trim();
        if (
          trimmed.length > 0 &&
          (trimmed.includes("\\") ||
            /[=^_{}|]/.test(trimmed) ||
            /^[-+]?[([|]?[A-Za-z0-9]/.test(trimmed))
        ) {
          out += renderLatexToHtml(inner, false);
          i = closeDollar + 1;
          continue;
        }
      }
    }

    out += escapePlainText ? escapeHtmlChar(html[i]) : html[i];
    i += 1;
  }

  return out;
}

export interface ChemicalEquationBlockProps {
  /** LaTeX / mhchem formula string (e.g., `\\ce{2H2 + O2 -> 2H2O}`). */
  latex: string;
  /** Optional compact reaction label shown above the equation. */
  title?: string;
  /** Optional enthalpy / equilibrium / type badge shown on the right of the header. */
  badge?: string;
  /** Inline mode renders compact `inline-block` span inside paragraphs. */
  inline?: boolean;
  className?: string;
}

export function ChemicalEquationBlock({
  latex,
  title,
  badge,
  inline = false,
  className,
}: ChemicalEquationBlockProps) {
  const renderedHtml = useMemo(
    () => renderLatexToHtml(latex, !inline),
    [latex, inline],
  );

  if (inline) {
    return (
      <span
        className={cn(
          "chem-inline inline-block max-w-full overflow-x-auto align-middle",
          className,
        )}
        dangerouslySetInnerHTML={{ __html: renderedHtml }}
      />
    );
  }

  return (
    <div
      className={cn(
        "chem-equation-block my-4 w-full max-w-full box-border rounded-xl border border-slate-200 border-l-2 border-l-blue-500 bg-slate-50/90 px-4 py-3 text-slate-900 shadow-[0_1px_4px_rgba(15,23,42,0.03)] dark:border-[#222227] dark:border-l-blue-500 dark:bg-[#101014] dark:text-zinc-100 dark:shadow-none",
        className,
      )}
    >
      {(title || badge) && (
        <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
          {title ? (
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-zinc-400">
              {title}
            </span>
          ) : (
            <span />
          )}
          {badge && (
            <span className="rounded-md border border-slate-200 bg-white px-2 py-0.5 font-mono text-[10.5px] font-medium text-slate-700 dark:border-[#2a2a32] dark:bg-[#18181d] dark:text-zinc-300">
              {badge}
            </span>
          )}
        </div>
      )}
      <div
        className="chem-eq-scroll w-full max-w-full overflow-x-auto overflow-y-hidden py-0.5 text-sm sm:text-[15px]"
        dangerouslySetInnerHTML={{ __html: renderedHtml }}
      />
    </div>
  );
}

type ChemHtmlSegment =
  | { kind: "html"; html: string }
  | { kind: "equation"; latex: string; title?: string; badge?: string };

const STANDALONE_BLOCK_RE =
  /(?:<p\b[^>]*>\s*)?\$\$(?:\[([^\]|]+?)(?:\|([^\]]+?))?\])?([\s\S]+?)\$\$(?:\s*<\/p>)?/g;

function splitHtmlWithEquationBlocks(html: string): ChemHtmlSegment[] {
  if (!html.includes("$$")) {
    return [{ kind: "html", html }];
  }

  const segments: ChemHtmlSegment[] = [];
  let cursor = 0;
  let match: RegExpExecArray | null;
  STANDALONE_BLOCK_RE.lastIndex = 0;

  while ((match = STANDALONE_BLOCK_RE.exec(html)) !== null) {
    if (match.index > cursor) {
      const before = html.slice(cursor, match.index);
      if (before.trim()) {
        segments.push({ kind: "html", html: before });
      }
    }
    const title = match[1]?.trim() || undefined;
    const badge = match[2]?.trim() || undefined;
    const latex = match[3]?.trim() || "";
    if (latex) {
      segments.push({ kind: "equation", latex, title, badge });
    }
    cursor = match.index + match[0].length;
  }

  if (cursor < html.length) {
    const tail = html.slice(cursor);
    if (tail.trim()) {
      segments.push({ kind: "html", html: tail });
    }
  }

  return segments.length > 0 ? segments : [{ kind: "html", html }];
}

/**
 * Renders rich HTML (textbook chapters, course pills, CKE steps)
 * with standalone `<ChemicalEquationBlock />` cards and inline KaTeX/mhchem.
 */
export function ChemistryRichHtml({
  html,
  className,
}: {
  html: string;
  className?: string;
}) {
  const segments = useMemo(() => splitHtmlWithEquationBlocks(html), [html]);
  const hasBlockEquations = segments.some((s) => s.kind === "equation");

  if (!hasBlockEquations) {
    const transformed = transformInlineChemAndMathHtml(html);
    return (
      <div
        className={className}
        dangerouslySetInnerHTML={{ __html: transformed }}
      />
    );
  }

  return (
    <div className={cn("min-w-0", className)}>
      {segments.map((seg, idx) =>
        seg.kind === "equation" ? (
          <ChemicalEquationBlock
            key={`eq-${idx}`}
            latex={seg.latex}
            title={seg.title}
            badge={seg.badge}
          />
        ) : (
          <div
            key={`html-${idx}`}
            dangerouslySetInnerHTML={{
              __html: transformInlineChemAndMathHtml(seg.html),
            }}
          />
        ),
      )}
    </div>
  );
}

/**
 * Converts plain prose strings containing `$$...$$`, `$...$`, or `\ce{...}`
 * (for Active Recall Q&As, course takeaways, CKE rubrics) into React nodes
 * without requiring raw HTML in data arrays.
 */
export function ChemistryRichText({
  text,
  className,
  allowAutoEquationBlocks = false,
}: {
  text: string;
  className?: string;
  allowAutoEquationBlocks?: boolean;
}) {
  const rendered = useMemo(() => {
    const trimmed = text ?? "";
    if (!trimmed) return [{ kind: "text" as const, value: "" }];

    if (trimmed.includes("$$")) {
      const segments: Array<
        | { kind: "text"; value: string }
        | { kind: "equation"; latex: string; title?: string; badge?: string }
      > = [];
      let cursor = 0;
      let match: RegExpExecArray | null;
      const re =
        /\$\$(?:\[([^\]|]+?)(?:\|([^\]]+?))?\])?([\s\S]+?)\$\$/g;
      while ((match = re.exec(trimmed)) !== null) {
        if (match.index > cursor) {
          segments.push({
            kind: "text",
            value: trimmed.slice(cursor, match.index),
          });
        }
        segments.push({
          kind: "equation",
          title: match[1]?.trim() || undefined,
          badge: match[2]?.trim() || undefined,
          latex: match[3]?.trim() || "",
        });
        cursor = match.index + match[0].length;
      }
      if (cursor < trimmed.length) {
        segments.push({ kind: "text", value: trimmed.slice(cursor) });
      }
      return segments;
    }

    // Optional extraction of standalone \ce{... -> ...} reaction blocks in CKE rubrics
    if (
      allowAutoEquationBlocks &&
      trimmed.includes("\\ce{") &&
      /(?:->|<=>|<-)/.test(trimmed)
    ) {
      const segments: Array<
        | { kind: "text"; value: string }
        | { kind: "equation"; latex: string; title?: string; badge?: string }
      > = [];
      let cursor = 0;
      let idx = 0;
      while (idx < trimmed.length) {
        const ceIdx = trimmed.indexOf("\\ce{", idx);
        if (ceIdx === -1) break;
        const braceEnd = findBalancedBraceEnd(trimmed, ceIdx + 3);
        if (braceEnd === -1) break;
        const expr = trimmed.slice(ceIdx, braceEnd);
        if (/(?:->|<=>|<-)/.test(expr)) {
          const wrappedBySingleDollar =
            ceIdx > cursor &&
            trimmed[ceIdx - 1] === "$" &&
            (ceIdx - 2 < 0 || trimmed[ceIdx - 2] !== "$") &&
            braceEnd < trimmed.length &&
            trimmed[braceEnd] === "$" &&
            (braceEnd + 1 >= trimmed.length || trimmed[braceEnd + 1] !== "$");
          const sliceStart = wrappedBySingleDollar ? ceIdx - 1 : ceIdx;
          const nextCursor = wrappedBySingleDollar ? braceEnd + 1 : braceEnd;

          if (sliceStart > cursor) {
            segments.push({
              kind: "text",
              value: trimmed.slice(cursor, sliceStart),
            });
          }
          segments.push({ kind: "equation", latex: expr });
          cursor = nextCursor;
          idx = nextCursor;
          continue;
        }
        idx = braceEnd;
      }
      if (cursor < trimmed.length) {
        segments.push({ kind: "text", value: trimmed.slice(cursor) });
      }
      if (segments.some((s) => s.kind === "equation")) {
        return segments;
      }
    }

    return [{ kind: "text" as const, value: trimmed }];
  }, [text, allowAutoEquationBlocks]);

  const hasBlock = rendered.some((r) => r.kind === "equation");
  if (!hasBlock) {
    const hasInlineChem =
      text.includes("\\ce{") ||
      text.includes("\\pu{") ||
      text.includes("\\overset{") ||
      text.includes("$") ||
      SAFE_INLINE_TAG_TEST_RE.test(text);
    if (!hasInlineChem) {
      return <span className={className}>{text}</span>;
    }
    return (
      <span
        className={className}
        dangerouslySetInnerHTML={{
          __html: transformInlineChemAndMathHtml(text, true),
        }}
      />
    );
  }

  return (
    <span className={cn("block min-w-0", className)}>
      {rendered.map((part, idx) =>
        part.kind === "equation" ? (
          <ChemicalEquationBlock
            key={idx}
            latex={part.latex}
            title={part.title}
            badge={part.badge}
          />
        ) : (
          <span
            key={idx}
            dangerouslySetInnerHTML={{
              __html: transformInlineChemAndMathHtml(part.value, true),
            }}
          />
        ),
      )}
    </span>
  );
}
