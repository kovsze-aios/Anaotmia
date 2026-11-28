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
                className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 shadow-2xs dark:border-[#222227] dark:bg-[#09090B] dark:text-zinc-300 dark:shadow-none"
              >
                {chip}
              </span>
            ))}
          </div>

          <ul className="atlas-poster__highlights">
            {highlights.map(({ icon: Icon, title, body }) => (
              <li key={title}>
                <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-xl border border-teal-200/80 bg-teal-50 text-teal-700 dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-400">
                  <Icon size={16} aria-hidden="true" />
                </span>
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
                <Box size={18} aria-hidden="true" />
                {t.atlasPoster.launch}
              </button>
              <Link
                href="/kursy"
                className="focus-ring inline-flex min-h-[46px] items-center gap-2 rounded-full border border-slate-300 bg-white px-6 text-sm font-semibold text-slate-800 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-600/60 hover:text-teal-700 dark:border-zinc-700 dark:bg-[#09090B] dark:text-zinc-100 dark:shadow-none dark:hover:border-emerald-500/60 dark:hover:text-emerald-400"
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

        <div className="atlas-poster__art" aria-hidden="true">
          <div className="atlas-poster__orb" />
          <div className="atlas-poster__grid" />
          <Box size={132} strokeWidth={0.6} />
        </div>
      </div>
    </section>
  );
}
