import React from 'react';

export interface ToCItem {
  id: string;
  title: string;
  level: number;
}

export interface TableOfContentsProps {
  items: ToCItem[];
}

export function TableOfContents({ items }: TableOfContentsProps) {
  if (!items || items.length === 0) return null;

  return (
    <div className="mb-8 rounded-xl border border-slate-200 border-l-2 border-l-teal-600 bg-white p-4 shadow-[0_2px_10px_rgba(15,23,42,0.03)] dark:border-[#222227] dark:border-l-emerald-500 dark:bg-[#09090B] dark:shadow-none">
      <h4 className="mb-3 text-base font-bold text-slate-900 dark:text-zinc-100">Spis treści</h4>
      <ul className="space-y-1">
        {items.map((item, index) => {
          // Calculate indentation based on heading level (h2 is top level, h3 is indented, etc.)
          const indentClass = item.level === 2 ? ""
                            : item.level === 3 ? "ml-4"
                            : item.level === 4 ? "ml-8"
                            : item.level === 5 ? "ml-12"
                            : "ml-16";

          return (
            <li key={`${item.id}-${index}`} className={`${indentClass}`}>
              <a
                href={`#${item.id}`}
                className="text-sm text-slate-600 transition-colors hover:text-teal-700 hover:underline dark:text-zinc-400 dark:hover:text-emerald-400"
                onClick={(e) => {
                  e.preventDefault();
                  const element = document.getElementById(item.id);
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
              >
                {item.title}
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
