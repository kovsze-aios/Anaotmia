"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { Activity, ArrowRight, Box, Layers3, MousePointerClick, Search } from "lucide-react";

import { useI18n } from "@/i18n";

/**
 * The WebGL viewer is loaded on demand for two reasons: it pulls in `three`
 * (~600 kB) plus ~30 MB of mesh data, and it touches `window` at module scope,
 * so it can never be server-rendered.
 */
const AtlasExplorer = dynamic(() => import("./AtlasExplorer"), {
  ssr: false,
  loading: () => (
    <div className="atlas-boot" role="status">
      <Activity size={20} aria-hidden="true" />
      {/* Localised by `AtlasBootLabel`, which can reach the locale context. */}
      <AtlasBootLabel />
    </div>
  ),
});

function AtlasBootLabel() {
  const { t } = useI18n();
  return <span>{t.atlasPoster.booting}</span>;
}

export function AtlasStage() {
  const { t, locale } = useI18n();
  const isPl = locale === "pl";
  const proofChips = isPl
    ? ["2 234 struktury 3D", "20 arkuszy CKE 1:1", "38 rycin wektorowych"]
    : ["2,234 3D structures", "20 CKE 1:1 exams", "38 vector schematics"];
  const highlights = [
    { icon: Layers3, title: t.atlasPoster.systemsTitle, body: t.atlasPoster.systemsBody },
    { icon: MousePointerClick, title: t.atlasPoster.structuresTitle, body: t.atlasPoster.structuresBody },
    { icon: Search, title: t.atlasPoster.searchTitle, body: t.atlasPoster.searchBody },
  ];
  const [launched, setLaunched] = useState(false);

  // The immersive view is fixed-position and full-bleed, so the page behind it
  // must not scroll while it is open. The `atlas-open` class additionally lets
  // the stylesheet lift portalled popups above the viewer — Base UI renders them
  // at `document.body`, outside the viewer's stacking context.
  useEffect(() => {
    if (!launched) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.body.classList.add("atlas-open");
    return () => {
      document.body.style.overflow = previous;
      document.body.classList.remove("atlas-open");
    };
  }, [launched]);

  if (launched) {
    return (
      <div className="atlas-fullscreen">
        <AtlasExplorer onExit={() => setLaunched(false)} />
      </div>
    );
  }

  return (
    <section className="atlas-poster" aria-labelledby="atlas-poster-heading">
      <div className="atlas-poster__inner">
        <div className="atlas-poster__copy">
          <div className="atlas-poster__eyebrow">
            <span className="atlas-status-dot" aria-hidden="true" />
            {t.atlasPoster.eyebrow}
          </div>
          <h1 id="atlas-poster-heading">
            {t.atlasPoster.title}
            <span className="atlas-poster__accent">.</span>
          </h1>
          <p className="atlas-poster__lead">
            {t.atlasPoster.lead}
          </p>

          <div className="mb-7 flex flex-wrap gap-2">
            {proofChips.map((chip) => (
              <span
                key={chip}
                className="inline-flex items-center rounded-lg border border-slate-300/80 bg-white px-3 py-1 text-xs font-medium text-slate-700 shadow-2xs dark:border-[#222227] dark:bg-[#09090B] dark:text-zinc-300 dark:shadow-none"
              >
                {chip}
              </span>
            ))}
          </div>

          <ul className="atlas-poster__highlights">
            {highlights.map(({ icon: Icon, title, body }) => (
              <li key={title}>
                <Icon size={18} aria-hidden="true" />
                <div>
                  <strong>{title}</strong>
                  <span>{body}</span>
                </div>
              </li>
            ))}
          </ul>

          <div className="atlas-poster__actions">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                className="atlas-poster__cta focus-ring"
                onClick={() => setLaunched(true)}
              >
                <Box size={20} aria-hidden="true" />
                {t.atlasPoster.launch}
              </button>
              <Link
                href="/kursy"
                className="focus-ring inline-flex min-h-[46px] items-center gap-2 rounded-[10px] border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-400 hover:text-slate-950 dark:border-[#2a2a32] dark:bg-[#09090B] dark:text-zinc-100 dark:shadow-none dark:hover:border-zinc-600 dark:hover:text-white"
              >
                <span>{isPl ? "Kursy i Matura CKE" : "Courses & CKE Exams"}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
            {/* Stated up front: this is a large download on a metered connection. */}
            <p className="atlas-poster__weight">
              {t.atlasPoster.weight}
            </p>
          </div>
        </div>

        <div className="atlas-poster__art">
          <div className="atlas-poster__grid" aria-hidden="true" />
          <div className="relative z-10 w-full max-w-[430px] rounded-2xl border border-slate-200/90 bg-[#f8fafc] p-4 shadow-[0_12px_32px_-8px_rgba(15,23,42,0.08)] sm:p-5 dark:border-[#222227] dark:bg-[#09090B] dark:shadow-none">
            <div className="mb-3 flex items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-widest text-slate-500 dark:text-zinc-400">
              <span className="font-mono">
                {isPl ? "MODEL ANATOMICZNY 3D" : "3D ANATOMY MODEL"}
              </span>
              <span className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-slate-700 dark:border-[#222227] dark:bg-[#121215] dark:text-zinc-300">
                {isPl ? "15 układów · WebGL" : "15 systems · WebGL"}
              </span>
            </div>

            <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-6 dark:border-[#1e1e24] dark:bg-[#050507]">
              <Box
                size={68}
                strokeWidth={1.1}
                className="text-slate-700 dark:text-zinc-200"
                aria-hidden="true"
              />
              <div className="flex flex-wrap items-center justify-center gap-1.5">
                {(isPl
                  ? ["Osteologia", "Miologia", "Układ nerwowy", "Układ krążenia"]
                  : ["Osteology", "Myology", "Nervous", "Cardiovascular"]
                ).map((plane) => (
                  <span
                    key={plane}
                    className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] font-medium text-slate-600 dark:border-[#222227] dark:bg-[#121215] dark:text-zinc-400"
                  >
                    {plane}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {(isPl
                ? [
                    { label: "Anatomia", icon: "🩺", bg: "#3a5062", href: "/theory/anatomia" },
                    { label: "Fizjologia", icon: "🫀", bg: "#e63946", href: "/theory/fizjologia" },
                    { label: "Biologia", icon: "🌿", bg: "#2e7d32", href: "/theory/biologia" },
                    { label: "Chemia", icon: "🧪", bg: "#6a1b9a", href: "/theory/chemia" },
                  ]
                : [
                    { label: "Anatomy", icon: "🩺", bg: "#3a5062", href: "/theory/anatomia" },
                    { label: "Physiology", icon: "🫀", bg: "#e63946", href: "/theory/fizjologia" },
                    { label: "Biology", icon: "🌿", bg: "#2e7d32", href: "/theory/biologia" },
                    { label: "Chemistry", icon: "🧪", bg: "#6a1b9a", href: "/theory/chemia" },
                  ]
              ).map((tile) => (
                <Link
                  key={tile.href}
                  href={tile.href}
                  style={{ background: tile.bg }}
                  className="focus-ring flex aspect-[4/3] flex-col items-center justify-center gap-1.5 rounded-lg border border-black/10 p-1.5 text-center transition-transform duration-150 hover:-translate-y-0.5 sm:aspect-square dark:border-white/15"
                >
                  <span className="text-2xl leading-none" aria-hidden="true">
                    {tile.icon}
                  </span>
                  <span className="w-full truncate text-[9px] font-bold uppercase tracking-[0.02em] text-white xl:text-[10px] xl:tracking-wider">
                    {tile.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
