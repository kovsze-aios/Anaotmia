"use client";

import { useEffect, useId, useRef, useState } from "react";
import { X } from "lucide-react";
import type { SvgSchematicTheme, TextbookFigure } from "@/types/textbook-figures";

function SchematicArtwork({
  theme,
  markerId,
}: {
  theme: SvgSchematicTheme;
  markerId: string;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label={`Schemat (${theme})`}
      className="h-full w-full select-none"
    >
      <defs>
        <linearGradient id={`${markerId}-grad`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="var(--fig-bg)" />
          <stop offset="100%" stopColor="var(--fig-bg-end)" />
        </linearGradient>
      </defs>

      {/* Subtle cleanroom diagnostic grid background */}
      <rect width="100" height="100" fill={`url(#${markerId}-grad)`} rx="3" />
      <g stroke="var(--fig-panel)" strokeWidth="0.22" opacity="0.7">
        {[20, 40, 60, 80].map((v) => (
          <g key={v}>
            <line x1={v} y1="0" x2={v} y2="100" />
            <line x1="0" y1={v} x2="100" y2={v} />
          </g>
        ))}
      </g>

      {theme === "osteon" && (
        <g>
          {/* Compact bone outer block */}
          <rect
            x="10"
            y="14"
            width="46"
            height="72"
            rx="4"
            fill="var(--fig-surface-alt)"
            stroke="var(--fig-rule)"
            strokeWidth="0.7"
          />
          {/* Periosteum band & Sharpey's fibers */}
          <rect
            x="7"
            y="14"
            width="5"
            height="72"
            rx="1.5"
            fill="var(--fig-panel)"
            fillOpacity="0.85"
            stroke="var(--fig-line)"
            strokeWidth="0.7"
          />
          <line x1="11" y1="26" x2="16" y2="29" stroke="var(--fig-stroke)" strokeWidth="0.45" />
          <line x1="11" y1="42" x2="16" y2="45" stroke="var(--fig-stroke)" strokeWidth="0.45" />
          <line x1="11" y1="76" x2="16" y2="79" stroke="var(--fig-stroke)" strokeWidth="0.45" />

          {/* Concentric osteon lamellae */}
          {[22, 16, 10].map((r, i) => (
            <circle
              key={r}
              cx="28"
              cy="46"
              r={r}
              fill="none"
              stroke="var(--fig-sub)"
              strokeWidth={i === 0 ? "0.7" : "0.5"}
              strokeDasharray={i === 1 ? "2 1" : undefined}
              opacity={0.75}
            />
          ))}
          {/* Secondary osteon upper right */}
          {[11, 7].map((r) => (
            <circle
              key={r}
              cx="46"
              cy="24"
              r={r}
              fill="none"
              stroke="var(--fig-muted)"
              strokeWidth="0.45"
              opacity="0.65"
            />
          ))}
          <circle cx="46" cy="24" r="2.2" fill="var(--fig-sub)" fillOpacity="0.55" />

          {/* Central Haversian Canal + vessels */}
          <circle
            cx="28"
            cy="46"
            r="4.2"
            fill="var(--fig-bg)"
            stroke="var(--fig-stroke)"
            strokeWidth="0.8"
          />
          <circle cx="27.2" cy="46" r="1.4" fill="var(--fig-ink)" />
          <circle cx="29.4" cy="46.4" r="1.2" fill="var(--fig-muted)" />

          {/* Perforating Volkmann canal */}
          <path
            d="M 9 68 H 58 M 28 46 V 68"
            fill="none"
            stroke="var(--fig-stroke)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M 9 69.8 H 58 M 29.6 46 V 69.8"
            fill="none"
            stroke="var(--fig-muted)"
            strokeWidth="1.1"
            strokeDasharray="1.5 1"
            strokeLinecap="round"
          />

          {/* Osteocyte lacunae + radiating canaliculi */}
          {[
            [42, 35],
            [36, 30],
            [17, 36],
            [20, 56],
          ].map(([lx, ly], idx) => (
            <g key={idx}>
              <ellipse
                cx={lx}
                cy={ly}
                rx="1.6"
                ry="0.9"
                fill="var(--fig-ink)"
                opacity="0.9"
              />
              <line
                x1={lx}
                y1={ly}
                x2="28"
                y2="46"
                stroke="var(--fig-line)"
                strokeWidth="0.25"
                strokeDasharray="0.8 0.8"
                opacity="0.45"
              />
            </g>
          ))}

          {/* Spongy trabeculae + bone marrow sinusoids on the right */}
          <rect
            x="58"
            y="14"
            width="35"
            height="72"
            rx="4"
            fill="var(--fig-surface)"
            fillOpacity="0.8"
            stroke="var(--fig-rule)"
            strokeWidth="0.6"
          />
          <path
            d="M 58 24 C 66 28, 72 18, 80 26 C 86 32, 76 42, 92 40
               M 58 44 C 68 38, 74 52, 84 48 C 89 46, 90 58, 92 60
               M 58 66 C 69 58, 75 74, 86 68 C 88 67, 90 78, 92 80
               M 72 22 C 74 36, 66 56, 76 80"
            fill="none"
            stroke="var(--fig-line)"
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.72"
          />
        </g>
      )}

      {theme === "heart-valves" && (
        <g>
          {/* Great vessels: Aortic arch & Pulmonary trunk */}
          <path
            d="M 46 38 C 46 15, 68 12, 70 28"
            fill="none"
            stroke="var(--fig-stroke)"
            strokeWidth="6.5"
            strokeLinecap="round"
          />
          <path
            d="M 42 52 C 42 30, 56 26, 63 22"
            fill="none"
            stroke="var(--fig-muted)"
            strokeWidth="4.8"
            strokeLinecap="round"
          />
          {/* Heart chambers outer contour */}
          <path
            d="M 22 28 C 12 42, 16 74, 65 86 C 85 80, 86 42, 78 26 C 68 18, 34 18, 22 28 Z"
            fill="var(--fig-surface)"
            fillOpacity="0.7"
            stroke="var(--fig-stroke)"
            strokeWidth="0.9"
          />
          {/* Thick Left Ventricle wall vs thinner Right Ventricle */}
          <path
            d="M 52 80 C 66 86, 80 76, 79 48"
            fill="none"
            stroke="var(--fig-ink)"
            strokeWidth="4.2"
            strokeLinecap="round"
            opacity="0.75"
          />
          {/* Interatrial and interventricular septum */}
          <path
            d="M 50 24 L 49 48 L 51 82"
            fill="none"
            stroke="var(--fig-line)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {/* Tricuspid & Mitral valves */}
          <line x1="20" y1="48" x2="48" y2="48" stroke="var(--fig-ink)" strokeWidth="1.2" strokeDasharray="3 1.5" />
          <line x1="51" y1="48" x2="78" y2="48" stroke="var(--fig-ink)" strokeWidth="1.2" strokeDasharray="3 1.5" />
          {/* Chamber shading (right vs left) */}
          <circle cx="29" cy="36" r="9" fill="var(--fig-grid)" fillOpacity="0.32" />
          <circle cx="32" cy="64" r="11" fill="var(--fig-grid)" fillOpacity="0.32" />
          <circle cx="71" cy="35" r="8.5" fill="var(--fig-muted)" fillOpacity="0.28" />
          <circle cx="66" cy="65" r="11" fill="var(--fig-muted)" fillOpacity="0.28" />
        </g>
      )}

      {theme === "brachial-plexus" && (
        <g strokeLinecap="round" strokeLinejoin="round">
          {/* C5 - Th1 nerve roots */}
          {[26, 37, 48, 59, 70].map((ry, i) => (
            <g key={ry}>
              <line x1="8" y1={ry} x2="26" y2={ry} stroke="var(--fig-ink)" strokeWidth="1.6" />
              <text x="9" y={ry - 2} fill="var(--fig-stroke)" fontSize="3.2" fontFamily="monospace">
                {["C5", "C6", "C7", "C8", "Th1"][i]}
              </text>
            </g>
          ))}
          {/* Trunks: Upper, Middle, Lower */}
          <path d="M 26 26 L 37 33 M 26 37 L 37 33" stroke="var(--fig-line)" strokeWidth="1.7" />
          <path d="M 26 48 L 43 48" stroke="var(--fig-line)" strokeWidth="1.7" />
          <path d="M 26 59 L 37 66 M 26 70 L 37 66" stroke="var(--fig-line)" strokeWidth="1.7" />

          {/* Divisions -> Lateral, Posterior, Medial Cords */}
          <path d="M 37 33 L 58 24 M 43 48 L 58 24" stroke="var(--fig-stroke)" strokeWidth="1.5" />
          <path d="M 37 33 L 58 50 M 43 48 L 58 50 M 37 66 L 58 50" stroke="var(--fig-sub)" strokeWidth="1.4" strokeDasharray="2 1" />
          <path d="M 37 66 L 58 76" stroke="var(--fig-line)" strokeWidth="1.6" />

          {/* Axillary artery reference behind/between cords */}
          <rect x="61" y="45" width="7" height="10" rx="2" fill="var(--fig-panel)" fillOpacity="0.85" stroke="var(--fig-sub)" strokeWidth="0.6" />

          {/* Terminal M: Musculocutaneous, Axillary, Radial, Median, Ulnar */}
          <path d="M 58 24 L 88 18" stroke="var(--fig-stroke)" strokeWidth="1.5" />
          <path d="M 58 24 L 74 48 L 88 48" stroke="var(--fig-ink)" strokeWidth="1.7" />
          <path d="M 58 76 L 74 48" stroke="var(--fig-ink)" strokeWidth="1.7" />
          <path d="M 58 50 L 88 56" stroke="var(--fig-sub)" strokeWidth="1.7" strokeDasharray="2.5 1.2" />
          <path d="M 58 76 L 88 80" stroke="var(--fig-line)" strokeWidth="1.6" />
        </g>
      )}

      {theme === "willis-circle" && (
        <g stroke="var(--fig-stroke)" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Vertebral arteries joining into Basilar artery */}
          <path d="M 39 94 C 39 84, 46 80, 50 76" strokeWidth="2.2" />
          <path d="M 61 94 C 61 84, 54 80, 50 76" strokeWidth="2.2" />
          <line x1="50" y1="76" x2="50" y2="58" strokeWidth="3.2" />
          {/* Pontine branches */}
          {[63, 68, 72].map((py) => (
            <g key={py}>
              <line x1="50" y1={py} x2="40" y2={py} strokeWidth="0.8" />
              <line x1="50" y1={py} x2="60" y2={py} strokeWidth="0.8" />
            </g>
          ))}
          {/* Posterior Cerebral Arteries (PCA) */}
          <path d="M 50 58 C 40 58, 32 62, 20 67" strokeWidth="2.2" />
          <path d="M 50 58 C 60 58, 68 62, 80 67" strokeWidth="2.2" />
          {/* Posterior Communicating Arteries (PComA) */}
          <line x1="38" y1="60" x2="31" y2="42" stroke="var(--fig-sub)" strokeWidth="1.5" strokeDasharray="2 1" />
          <line x1="62" y1="60" x2="69" y2="42" stroke="var(--fig-sub)" strokeWidth="1.5" strokeDasharray="2 1" />
          {/* ICA cross-section + MCA outward */}
          <circle cx="29" cy="42" r="3" fill="var(--fig-panel)" strokeWidth="1.2" />
          <circle cx="71" cy="42" r="3" fill="var(--fig-panel)" strokeWidth="1.2" />
          <path d="M 27 42 C 18 40, 12 37, 8 34" strokeWidth="2.5" />
          <path d="M 73 42 C 82 40, 88 37, 92 34" strokeWidth="2.5" />
          {/* ACA upward + AComA bridge */}
          <path d="M 31 39 C 37 26, 42 20, 44 10" strokeWidth="2" />
          <path d="M 69 39 C 63 26, 58 20, 56 10" strokeWidth="2" />
          <line x1="42" y1="18" x2="58" y2="18" stroke="var(--fig-ink)" strokeWidth="1.9" />
        </g>
      )}

      {theme === "nephron" && (
        <g>
          {/* Cortex / Medulla boundary line */}
          <line x1="4" y1="45" x2="96" y2="45" stroke="var(--fig-rule)" strokeWidth="0.7" strokeDasharray="2 2" />
          <text x="6" y="42" fill="var(--fig-sub)" fontSize="3.3">KORA NERKI</text>
          <text x="6" y="51" fill="var(--fig-sub)" fontSize="3.3">RDZEŃ NERKI</text>

          {/* Bowman's capsule + Glomerulus (rete mirabile) */}
          <circle cx="22" cy="26" r="8" fill="var(--fig-surface)" stroke="var(--fig-stroke)" strokeWidth="1.3" />
          <path d="M 8 24 H 17 M 18 28 H 10" stroke="var(--fig-ink)" strokeWidth="1.7" />
          <circle cx="21" cy="26" r="4.2" fill="var(--fig-sub)" fillOpacity="0.6" />

          {/* Proximal Tubule -> Loop of Henle -> Distal Tubule -> Collecting Duct */}
          <path
            d="M 29 24 C 36 16, 42 32, 47 24 C 50 18, 46 34, 46 45 V 75 C 46 84, 58 84, 58 75 V 32 C 58 20, 66 32, 71 25 L 82 25"
            fill="none"
            stroke="var(--fig-line)"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Collecting duct */}
          <path
            d="M 83 18 V 88 M 77 36 L 83 41 M 78 55 L 83 60"
            fill="none"
            stroke="var(--fig-muted)"
            strokeWidth="3.0"
            strokeLinecap="round"
          />
        </g>
      )}

      {theme === "lungs-alveoli" && (
        <g>
          {/* Trachea & primary bronchi + Carina */}
          <path
            d="M 38 8 V 25 L 25 40 M 38 25 L 52 40"
            fill="none"
            stroke="var(--fig-stroke)"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          {/* Right Lung (3 lobes: horizontal + oblique fissure) */}
          <path
            d="M 33 28 C 16 28, 10 48, 12 72 C 18 76, 33 74, 34 62 Z"
            fill="var(--fig-panel)"
            fillOpacity="0.45"
            stroke="var(--fig-line)"
            strokeWidth="0.9"
          />
          <line x1="12" y1="44" x2="32" y2="44" stroke="var(--fig-sub)" strokeWidth="0.6" strokeDasharray="1.5 1" />
          <line x1="13" y1="62" x2="33" y2="47" stroke="var(--fig-sub)" strokeWidth="0.6" strokeDasharray="1.5 1" />

          {/* Left Lung (2 lobes + cardiac notch) */}
          <path
            d="M 43 28 C 58 28, 63 48, 61 72 C 54 74, 46 72, 49 62 C 50 56, 44 54, 43 44 Z"
            fill="var(--fig-panel)"
            fillOpacity="0.45"
            stroke="var(--fig-line)"
            strokeWidth="0.9"
          />

          {/* Zoomed Alveolus cluster on the right */}
          <rect
            x="67"
            y="22"
            width="28"
            height="58"
            rx="4"
            fill="var(--fig-surface)"
            stroke="var(--fig-rule)"
            strokeWidth="0.6"
          />
          <path d="M 76 22 V 37 L 82 44" fill="none" stroke="var(--fig-stroke)" strokeWidth="2" />
          {[
            [82, 50, 7],
            [75, 58, 6],
            [88, 59, 6],
            [82, 67, 6.5],
          ].map(([ax, ay, ar], idx) => (
            <circle
              key={idx}
              cx={ax}
              cy={ay}
              r={ar}
              fill="var(--fig-panel)"
              fillOpacity="0.4"
              stroke="var(--fig-line)"
              strokeWidth="0.9"
            />
          ))}
          <path
            d="M 70 68 C 78 76, 87 76, 93 66"
            fill="none"
            stroke="var(--fig-ink)"
            strokeWidth="1.4"
          />
        </g>
      )}

      {theme === "action-potential" && (
        <g>
          {/* Reference voltage dashed lines: +35 mV (y=18), -55 mV (y=62), -70 mV (y=76) */}
          <line x1="12" y1="18" x2="90" y2="18" stroke="var(--fig-rule)" strokeWidth="0.35" strokeDasharray="1.5 1.5" />
          <line x1="12" y1="62" x2="90" y2="62" stroke="var(--fig-sub)" strokeWidth="0.45" strokeDasharray="2 1.5" />
          <line x1="12" y1="76" x2="90" y2="76" stroke="var(--fig-muted)" strokeWidth="0.35" strokeDasharray="1.5 1.5" />
          {/* Voltage axis & labels */}
          <line x1="12" y1="12" x2="12" y2="88" stroke="var(--fig-muted)" strokeWidth="0.6" />
          <text x="2.5" y="19" fill="var(--fig-sub)" fontSize="2.7">+35</text>
          <text x="2.5" y="63" fill="var(--fig-stroke)" fontSize="2.7">−55</text>
          <text x="2.5" y="77" fill="var(--fig-sub)" fontSize="2.7">−70</text>
          <text x="2.5" y="88" fill="var(--fig-line)" fontSize="2.7">−85</text>
          <text x="15" y="12" fill="var(--fig-stroke)" fontSize="3.2" fontWeight="bold">mV</text>

          {/* Main membrane potential curve calibrated to (16,76) -> (36,46) -> (46,18) -> (60,50) -> (73,86) */}
          <path
            d="M 12 76 L 26 76 C 30 76, 32 62, 36 46 C 40 30, 43 18, 46 18 C 49 18, 54 34, 60 50 C 65 65, 69 86, 73 86 C 78 86, 82 76, 90 76"
            fill="none"
            stroke="var(--fig-ink)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <text x="38" y="45" fill="var(--fig-stroke)" fontSize="2.8">Na+</text>
          <text x="62" y="48" fill="var(--fig-sub)" fontSize="2.8">K+</text>
          {/* Myelinated axon Ranvier nodes inset */}
          <line x1="56" y1="93" x2="90" y2="93" stroke="var(--fig-muted)" strokeWidth="0.8" />
          {[58, 68, 78].map((rx) => (
            <rect key={rx} x={rx} y="90.8" width="6.5" height="4.4" rx="1.6" fill="var(--fig-panel)" stroke="var(--fig-sub)" strokeWidth="0.4" />
          ))}
        </g>
      )}

      {theme === "wiggers-ecg" && (
        <g>
          {/* Top panel: Aortic & LV pressures */}
          <line x1="12" y1="14" x2="12" y2="54" stroke="var(--fig-muted)" strokeWidth="0.5" />
          <line x1="12" y1="54" x2="92" y2="54" stroke="var(--fig-rule)" strokeWidth="0.4" />
          <text x="2.5" y="21" fill="var(--fig-stroke)" fontSize="2.6">120</text>
          <text x="3.5" y="34" fill="var(--fig-sub)" fontSize="2.6">80</text>
          <text x="5" y="54" fill="var(--fig-sub)" fontSize="2.6">0</text>
          {/* Aortic pressure curve with dicrotic notch */}
          <path
            d="M 14 34 L 48 33 L 56 20 L 66 28 L 68 31 L 72 29 L 90 35"
            fill="none"
            stroke="var(--fig-sub)"
            strokeWidth="0.95"
            strokeDasharray="2 1"
          />
          {/* Left ventricular pressure curve */}
          <path
            d="M 14 51 L 34 51 L 45 48 L 49 32 L 56 20 L 64 29 L 70 51 L 90 50"
            fill="none"
            stroke="var(--fig-ink)"
            strokeWidth="1.25"
          />
          <text x="45" y="43" fill="var(--fig-stroke)" fontSize="2.5">S1</text>
          <text x="69" y="27" fill="var(--fig-stroke)" fontSize="2.5">S2</text>

          {/* Bottom panel: ECG P-QRS-T */}
          <line x1="12" y1="78" x2="92" y2="78" stroke="var(--fig-rule)" strokeWidth="0.4" />
          <path
            d="M 14 78 L 19 78 Q 22 71 25 78 L 36 78 L 38 81 L 41 63 L 44 82 L 46 78 L 63 78 Q 68 69 73 78 L 90 78"
            fill="none"
            stroke="var(--fig-line)"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          <text x="20.5" y="84" fill="var(--fig-sub)" fontSize="2.8">P</text>
          <text x="38.5" y="87" fill="var(--fig-line)" fontSize="2.8">QRS</text>
          <text x="67" y="84" fill="var(--fig-sub)" fontSize="2.8">T</text>
        </g>
      )}

      {theme === "bohr-oxygen-curve" && (
        <g>
          {/* Left panel: Alveolus (24,28) + Capillary RBC (28,66) */}
          <circle
            cx="24"
            cy="28"
            r="13"
            fill="var(--fig-surface)"
            fillOpacity="0.85"
            stroke="var(--fig-line)"
            strokeWidth="1"
          />
          <text x="15.5" y="22" fill="var(--fig-stroke)" fontSize="2.8">O2</text>
          <text x="27" y="22" fill="var(--fig-sub)" fontSize="2.6">CO2</text>
          {/* Capillary tube & erythrocyte */}
          <path d="M 8 58 Q 28 54 44 58" fill="none" stroke="var(--fig-muted)" strokeWidth="0.9" />
          <path d="M 8 74 Q 28 70 44 74" fill="none" stroke="var(--fig-muted)" strokeWidth="0.9" />
          <ellipse
            cx="28"
            cy="66"
            rx="7"
            ry="4"
            fill="var(--fig-panel)"
            fillOpacity="0.8"
            stroke="var(--fig-stroke)"
            strokeWidth="0.8"
          />
          <text x="24" y="67.2" fill="var(--fig-ink)" fontSize="2.7">HbO2</text>

          {/* Right panel: Bohr curve %HbO2 vs pO2 */}
          <line x1="53" y1="18" x2="53" y2="82" stroke="var(--fig-muted)" strokeWidth="0.6" />
          <line x1="53" y1="82" x2="94" y2="82" stroke="var(--fig-muted)" strokeWidth="0.6" />
          <text x="48" y="21" fill="var(--fig-sub)" fontSize="2.6">100%</text>
          <text x="72" y="87.5" fill="var(--fig-sub)" fontSize="2.6">pO2 (mmHg)</text>
          {/* Normal pH 7.4 sigmoid curve */}
          <path
            d="M 53 82 C 58 76, 61 62, 65 52 C 70 38, 75 26, 84 24 L 93 22"
            fill="none"
            stroke="var(--fig-ink)"
            strokeWidth="1.3"
          />
          {/* Bohr right-shifted curve (↑CO2, ↓pH) */}
          <path
            d="M 53 82 C 62 79, 68 68, 74 58 C 79 45, 84 30, 93 26"
            fill="none"
            stroke="var(--fig-sub)"
            strokeWidth="1.15"
            strokeDasharray="2.2 1.4"
          />
          <text x="76" y="64" fill="var(--fig-line)" fontSize="2.6">Bohr →</text>
        </g>
      )}

      {theme === "photosynthesis-thylakoid" && (
        <g>
          {/* Thylakoid lipid bilayer band */}
          <rect x="6" y="42" width="88" height="10" rx="2" fill="var(--fig-surface)" fillOpacity="0.85" stroke="var(--fig-muted)" strokeWidth="0.6" />
          <text x="8" y="34" fill="var(--fig-sub)" fontSize="2.8">Stroma</text>
          <text x="8" y="72" fill="var(--fig-line)" fontSize="2.8">Lumen tylakoidu (↑H+)</text>

          {/* PSII (16,47), Cyt b6f (32,47), PSI (47,47), ATP synthase (62,47) */}
          <rect
            x="11"
            y="38"
            width="10"
            height="18"
            rx="2"
            fill="var(--fig-panel)"
            stroke="var(--fig-stroke)"
            strokeWidth="0.9"
          />
          <text x="12.7" y="48.2" fill="var(--fig-ink)" fontSize="2.7">PSII</text>

          <rect x="27.5" y="39" width="9" height="16" rx="2" fill="var(--fig-surface)" stroke="var(--fig-sub)" strokeWidth="0.8" />
          <text x="29" y="48.2" fill="var(--fig-stroke)" fontSize="2.5">b6f</text>

          <rect x="42.5" y="38" width="9" height="18" rx="2" fill="var(--fig-panel)" stroke="var(--fig-stroke)" strokeWidth="0.8" />
          <text x="44.8" y="48.2" fill="var(--fig-ink)" fontSize="2.7">PSI</text>

          <path d="M 58 37 L 66 37 L 64.5 57 L 59.5 57 Z" fill="var(--fig-surface)" stroke="var(--fig-line)" strokeWidth="0.8" />
          <text x="58.7" y="48.2" fill="var(--fig-ink)" fontSize="2.4">ATP</text>

          {/* Electron path and light arrows */}
          <path d="M 16 42 L 32 42 L 47 42" fill="none" stroke="var(--fig-ink)" strokeWidth="0.8" strokeDasharray="1.5 1" />
          <text x="10.5" y="63" fill="var(--fig-sub)" fontSize="2.5">H2O → ½O2 + 2H+</text>

          {/* Calvin Cycle circle in stroma (80, 24) */}
          <circle
            cx="80"
            cy="24"
            r="11"
            fill="none"
            stroke="var(--fig-sub)"
            strokeWidth="1"
            strokeDasharray="3 1.5"
          />
          <text x="73.5" y="23.5" fill="var(--fig-stroke)" fontSize="2.7">Cykl</text>
          <text x="73" y="27" fill="var(--fig-line)" fontSize="2.7">Calvina</text>
        </g>
      )}

      {theme === "dna-replication-fork" && (
        <g>
          {/* Parental duplex helix on left */}
          <path d="M 8 43 Q 16 55 24 44 L 34 45" fill="none" stroke="var(--fig-line)" strokeWidth="1.2" />
          <path d="M 8 57 Q 16 45 24 56 L 34 55" fill="none" stroke="var(--fig-line)" strokeWidth="1.2" />
          {/* Open fork template strands */}
          <path d="M 34 45 L 88 22" fill="none" stroke="var(--fig-sub)" strokeWidth="1.1" />
          <path d="M 34 55 L 88 78" fill="none" stroke="var(--fig-sub)" strokeWidth="1.1" />

          {/* Helicase wedge at (34, 50) */}
          <polygon
            points="29,50 38,44 38,56"
            fill="var(--fig-panel)"
            fillOpacity="0.9"
            stroke="var(--fig-ink)"
            strokeWidth="0.9"
          />

          {/* Leading strand (continuous 5'->3' along top) */}
          <line x1="84" y1="27" x2="42" y2="44" stroke="var(--fig-ink)" strokeWidth="1.25" />
          <text x="53" y="30" fill="var(--fig-ink)" fontSize="2.8">5'→3' wiodąca</text>

          {/* Primase RNA primer + Okazaki fragments along bottom */}
          <line x1="40" y1="60" x2="48" y2="63.5" stroke="var(--fig-sub)" strokeWidth="1.6" strokeDasharray="1.5 1" />
          <line x1="50" y1="64.5" x2="66" y2="71.5" stroke="var(--fig-stroke)" strokeWidth="1.35" />
          <line x1="69" y1="73" x2="84" y2="79" stroke="var(--fig-stroke)" strokeWidth="1.35" />
          <circle cx="78" cy="70" r="3.4" fill="var(--fig-panel)" stroke="var(--fig-line)" strokeWidth="0.7" />
          <text x="50" y="83" fill="var(--fig-line)" fontSize="2.7">Okazaki (5'→3')</text>
        </g>
      )}

      {theme === "chemical-synapse" && (
        <g>
          {/* Presynaptic terminal bulb */}
          <path
            d="M 32 10 L 32 22 C 20 26, 20 45, 50 45 C 80 45, 80 26, 68 22 L 68 10"
            fill="var(--fig-surface)"
            fillOpacity="0.85"
            stroke="var(--fig-muted)"
            strokeWidth="0.9"
          />
          {/* Voltage-gated Ca2+ channel at (26, 36) */}
          <rect
            x="22"
            y="32"
            width="6"
            height="7"
            rx="1.2"
            fill="var(--fig-panel)"
            fillOpacity="0.9"
            stroke="var(--fig-stroke)"
            strokeWidth="0.8"
          />
          <text x="11" y="37" fill="var(--fig-stroke)" fontSize="2.7">Ca2+ →</text>

          {/* Synaptic vesicles around (50, 30) */}
          <circle cx="43" cy="28" r="4" fill="var(--fig-panel)" stroke="var(--fig-line)" strokeWidth="0.7" />
          <circle cx="55" cy="29" r="4" fill="var(--fig-panel)" stroke="var(--fig-line)" strokeWidth="0.7" />
          <circle cx="49" cy="36" r="4" fill="var(--fig-panel)" stroke="var(--fig-line)" strokeWidth="0.7" />

          {/* Neurotransmitter dots in synaptic cleft (y=46..58) */}
          {[42, 47, 52, 57].map((dx) => (
            <circle key={dx} cx={dx} cy={51 + (dx % 3)} r="1.1" fill="var(--fig-ink)" />
          ))}

          {/* Postsynaptic membrane + receptors at (46, 63) */}
          <path d="M 18 66 Q 50 61 82 66 L 82 88 L 18 88 Z" fill="var(--fig-surface)" stroke="var(--fig-rule)" strokeWidth="0.9" />
          <rect x="42" y="59" width="8" height="8" rx="1.5" fill="var(--fig-panel)" stroke="var(--fig-stroke)" strokeWidth="0.8" />
          <rect x="55" y="59.5" width="7" height="7" rx="1.5" fill="var(--fig-panel)" stroke="var(--fig-stroke)" strokeWidth="0.8" />
          <text x="38" y="76" fill="var(--fig-line)" fontSize="2.8">EPSP / IPSP</text>

          {/* Clearance / AChE at (78, 52) */}
          <circle cx="78" cy="52" r="4.5" fill="var(--fig-panel)" fillOpacity="0.9" stroke="var(--fig-sub)" strokeWidth="0.7" />
          <text x="73.5" y="53" fill="var(--fig-ink)" fontSize="2.3">AChE</text>
        </g>
      )}

      {theme === "reaction-energy-profile" && (
        <g>
          {/* Axes */}
          <line x1="10" y1="14" x2="10" y2="86" stroke="var(--fig-muted)" strokeWidth="0.6" />
          <line x1="10" y1="86" x2="92" y2="86" stroke="var(--fig-muted)" strokeWidth="0.6" />
          <text x="12" y="15" fill="var(--fig-sub)" fontSize="2.8">E</text>
          <text x="64" y="92" fill="var(--fig-sub)" fontSize="2.7">Postęp reakcji</text>

          {/* Reference level lines & ΔH vertical bracket */}
          <line x1="10" y1="46" x2="84" y2="46" stroke="var(--fig-rule)" strokeWidth="0.4" strokeDasharray="1.5 1.5" />
          <line x1="72" y1="74" x2="90" y2="74" stroke="var(--fig-line)" strokeWidth="0.9" />
          <line x1="10" y1="46" x2="24" y2="46" stroke="var(--fig-line)" strokeWidth="1.1" />
          <line x1="82" y1="46" x2="82" y2="74" stroke="var(--fig-sub)" strokeWidth="0.7" strokeDasharray="1.2 1" />
          <text x="83.5" y="61" fill="var(--fig-stroke)" fontSize="2.7">{"ΔH < 0"}</text>

          {/* Uncatalyzed path peaking at (48, 20) */}
          <path
            d="M 10 46 L 24 46 C 34 46, 40 20, 48 20 C 57 20, 63 74, 72 74 L 90 74"
            fill="none"
            stroke="var(--fig-ink)"
            strokeWidth="1.25"
          />
          {/* Catalyzed path peaking at (48, 38) */}
          <path
            d="M 24 46 C 34 46, 40 38, 48 38 C 56 38, 63 74, 72 74"
            fill="none"
            stroke="var(--fig-sub)"
            strokeWidth="1.15"
            strokeDasharray="2.5 1.4"
          />
          <text x="39" y="16" fill="var(--fig-stroke)" fontSize="2.6">Ea</text>
          <text x="51" y="37" fill="var(--fig-line)" fontSize="2.5">Ea,kat</text>

          {/* Endothermic inset top-right around (76, 22) */}
          <rect x="59" y="9" width="33" height="23" rx="2" fill="var(--fig-surface)" stroke="var(--fig-grid)" strokeWidth="0.6" />
          <path d="M 62 28 L 67 28 Q 71 13 75 21 L 89 21" fill="none" stroke="var(--fig-line)" strokeWidth="0.9" />
          <text x="61" y="14" fill="var(--fig-stroke)" fontSize="2.4">{"ΔH > 0 (endo)"}</text>
        </g>
      )}

      {theme === "daniell-cell" && (
        <g>
          {/* External wire & Voltmeter (50, 16) */}
          <polyline points="22,32 22,16 78,16 78,32" fill="none" stroke="var(--fig-sub)" strokeWidth="0.9" />
          <circle
            cx="50"
            cy="16"
            r="6"
            fill="var(--fig-surface)"
            stroke="var(--fig-stroke)"
            strokeWidth="0.95"
          />
          <text x="45.8" y="17.2" fill="var(--fig-ink)" fontSize="2.5">1.10V</text>
          <text x="33" y="13.2" fill="var(--fig-line)" fontSize="2.7">e− →</text>

          {/* Left Beaker (ZnSO4) & Zn anode (22, 54) */}
          <rect x="9" y="40" width="26" height="44" rx="2" fill="var(--fig-surface)" fillOpacity="0.85" stroke="var(--fig-rule)" strokeWidth="0.8" />
          <rect x="9" y="50" width="26" height="34" rx="1.5" fill="var(--fig-panel)" fillOpacity="0.45" />
          <rect x="19" y="30" width="6" height="44" rx="1" fill="var(--fig-muted)" stroke="var(--fig-stroke)" strokeWidth="0.7" />
          <text x="12" y="81" fill="var(--fig-line)" fontSize="2.6">Zn2+ (⊖)</text>

          {/* Right Beaker (CuSO4) & Cu cathode (78, 54) */}
          <rect x="65" y="40" width="26" height="44" rx="2" fill="var(--fig-surface)" fillOpacity="0.85" stroke="var(--fig-rule)" strokeWidth="0.8" />
          <rect x="65" y="50" width="26" height="34" rx="1.5" fill="var(--fig-grid)" fillOpacity="0.45" />
          <rect x="75" y="30" width="6" height="44" rx="1" fill="var(--fig-rule)" stroke="var(--fig-ink)" strokeWidth="0.7" />
          <text x="68" y="81" fill="var(--fig-stroke)" fontSize="2.6">Cu2+ (⊕)</text>

          {/* Salt bridge U-tube centered around (50, 42) */}
          <path d="M 30 62 L 30 43 Q 30 37 36 37 L 64 37 Q 70 37 70 43 L 70 62" fill="none" stroke="var(--fig-sub)" strokeWidth="4.2" strokeLinecap="round" opacity="0.45" />
          <text x="41.5" y="43" fill="var(--fig-stroke)" fontSize="2.5">← NO3− | K+ →</text>
        </g>
      )}

      {theme === "orbital-hybridization" && (
        <g>
          {/* Three VSEPR hybridization panels: sp3 (20,42), sp2 (52,42), sp (84,42) */}
          <rect x="6" y="16" width="28" height="42" rx="2" fill="var(--fig-surface)" stroke="var(--fig-grid)" strokeWidth="0.6" />
          <text x="10" y="22" fill="var(--fig-stroke)" fontSize="2.8">sp3 (109,5°)</text>
          <line x1="20" y1="42" x2="20" y2="28" stroke="var(--fig-stroke)" strokeWidth="0.9" />
          <line x1="20" y1="42" x2="11" y2="50" stroke="var(--fig-stroke)" strokeWidth="0.9" />
          <line x1="20" y1="42" x2="29" y2="50" stroke="var(--fig-stroke)" strokeWidth="0.9" />
          <line x1="20" y1="42" x2="23" y2="53" stroke="var(--fig-sub)" strokeWidth="0.7" strokeDasharray="1.2 1" />
          <circle cx="20" cy="42" r="2.6" fill="var(--fig-ink)" />

          <rect x="38" y="16" width="28" height="42" rx="2" fill="var(--fig-surface)" stroke="var(--fig-grid)" strokeWidth="0.6" />
          <text x="41.5" y="22" fill="var(--fig-stroke)" fontSize="2.8">sp2 (120°)</text>
          {/* pi-bond lobes spanning around (52, 24..42) */}
          <ellipse cx="48" cy="34" rx="2" ry="6.5" fill="var(--fig-panel)" fillOpacity="0.75" stroke="var(--fig-sub)" strokeWidth="0.5" />
          <ellipse cx="56" cy="34" rx="2" ry="6.5" fill="var(--fig-panel)" fillOpacity="0.75" stroke="var(--fig-sub)" strokeWidth="0.5" />
          <line x1="48" y1="41" x2="56" y2="41" stroke="var(--fig-stroke)" strokeWidth="0.9" />
          <line x1="48" y1="43" x2="56" y2="43" stroke="var(--fig-sub)" strokeWidth="0.9" />
          <circle cx="48" cy="42" r="2.2" fill="var(--fig-line)" />
          <circle cx="56" cy="42" r="2.2" fill="var(--fig-line)" />

          <rect x="70" y="16" width="26" height="42" rx="2" fill="var(--fig-surface)" stroke="var(--fig-grid)" strokeWidth="0.6" />
          <text x="74" y="22" fill="var(--fig-stroke)" fontSize="2.8">sp (180°)</text>
          <line x1="74" y1="42" x2="92" y2="42" stroke="var(--fig-stroke)" strokeWidth="0.9" />
          <line x1="78" y1="40" x2="88" y2="40" stroke="var(--fig-sub)" strokeWidth="0.75" />
          <line x1="78" y1="44" x2="88" y2="44" stroke="var(--fig-sub)" strokeWidth="0.75" />
          <circle cx="79" cy="42" r="2.1" fill="var(--fig-ink)" />
          <circle cx="87" cy="42" r="2.1" fill="var(--fig-ink)" />

          {/* Bottom VSEPR comparison box centered around (50, 78) */}
          <rect x="14" y="64" width="72" height="26" rx="2.5" fill="var(--fig-surface)" stroke="var(--fig-grid)" strokeWidth="0.6" />
          <text x="20" y="73" fill="var(--fig-stroke)" fontSize="2.7">VSEPR (sp3 + wolne pary):</text>
          <text x="20" y="81" fill="var(--fig-line)" fontSize="2.7">CH4: 109,5°</text>
          <text x="44" y="81" fill="var(--fig-line)" fontSize="2.7">NH3: 107°</text>
          <text x="66" y="81" fill="var(--fig-line)" fontSize="2.7">H2O: 104,5°</text>
        </g>
      )}

      {/* 16. Układ bodźcoprzewodzący serca */}
      {theme === "cardiac-conduction" && (
        <g>
          {/* Sylwetka serca i przegroda */}
          <path
            d="M 50 18 C 72 14, 86 30, 82 54 C 78 74, 62 86, 48 88 C 30 84, 18 66, 20 42 C 22 24, 34 18, 50 18 Z"
            fill="var(--fig-surface)"
            stroke="var(--fig-rule)"
            strokeWidth="0.9"
          />
          <line x1="49" y1="42" x2="49" y2="85" stroke="var(--fig-grid)" strokeWidth="1.2" />
          {/* Szlaki przewodzenia */}
          <path d="M 30 28 C 36 30, 44 36, 48 42" fill="none" stroke="var(--fig-stroke)" strokeWidth="0.9" strokeDasharray="2 1" />
          <path d="M 48 42 L 49 54" fill="none" stroke="var(--fig-ink)" strokeWidth="1.3" />
          <path d="M 49 54 C 44 64, 32 74, 24 62 C 21 56, 21 48, 24 44" fill="none" stroke="var(--fig-line)" strokeWidth="1.0" />
          <path d="M 49 54 C 55 66, 68 78, 76 62 C 79 54, 78 46, 74 42" fill="none" stroke="var(--fig-ink)" strokeWidth="1.1" />
          {/* Węzły i pęczki */}
          <circle cx="30" cy="28" r="4.2" fill="var(--fig-panel)" stroke="var(--fig-ink)" strokeWidth="1.1" />
          <circle cx="48" cy="42" r="3.6" fill="var(--fig-panel)" stroke="var(--fig-stroke)" strokeWidth="1.0" />
          <circle cx="49" cy="54" r="2.2" fill="var(--fig-ink)" />
          <text x="16" y="21" fill="var(--fig-ink)" fontSize="2.9" fontWeight="700">SA (70/min)</text>
          <text x="53" y="42" fill="var(--fig-stroke)" fontSize="2.7">AV (opóźn. 0,1s)</text>
          <text x="53" y="55" fill="var(--fig-line)" fontSize="2.6">Pęczek Hisa</text>
          <text x="56" y="79" fill="var(--fig-line)" fontSize="2.6">Włókna Purkinjego</text>
        </g>
      )}

      {/* 17. Rdzeń kręgowy i łuk odruchowy */}
      {theme === "spinal-cord-reflex" && (
        <g>
          {/* Istota biała */}
          <ellipse cx="42" cy="48" rx="28" ry="24" fill="var(--fig-surface)" stroke="var(--fig-muted)" strokeWidth="0.9" />
          {/* Istota szara (motyl) */}
          <path
            d="M 28 32 C 33 34, 36 42, 42 44 C 48 42, 51 34, 56 32 C 58 36, 54 44, 50 48 C 55 54, 59 62, 54 66 C 48 64, 46 54, 42 52 C 38 54, 36 64, 30 66 C 25 62, 29 54, 34 48 C 30 44, 26 36, 28 32 Z"
            fill="var(--fig-panel)"
            stroke="var(--fig-sub)"
            strokeWidth="0.8"
          />
          <circle cx="42" cy="48" r="1.3" fill="var(--fig-ink)" />
          {/* Korzeń czuciowy + zwój + akson ruchowy */}
          <path d="M 86 42 C 74 22, 62 20, 52 34" fill="none" stroke="var(--fig-stroke)" strokeWidth="1.0" />
          <circle cx="70" cy="24" r="3.4" fill="var(--fig-surface)" stroke="var(--fig-ink)" strokeWidth="1.0" />
          {/* Interneuron */}
          <path d="M 52 34 L 48 48 L 52 60" fill="none" stroke="var(--fig-sub)" strokeWidth="0.9" strokeDasharray="1.5 1" />
          {/* Włókno eferentne do mięśnia */}
          <path d="M 52 60 C 66 66, 76 62, 86 54" fill="none" stroke="var(--fig-ink)" strokeWidth="1.2" />
          {/* Mięsień efektor */}
          <rect x="81" y="38" width="14" height="22" rx="6" fill="var(--fig-panel)" stroke="var(--fig-line)" strokeWidth="0.9" />
          <text x="58" y="18" fill="var(--fig-stroke)" fontSize="2.7">Zwój grzbietowy</text>
          <text x="15" y="49" fill="var(--fig-line)" fontSize="2.6">Istota szara (H)</text>
          <text x="64" y="70" fill="var(--fig-ink)" fontSize="2.7">Motoneuron α</text>
          <text x="82" y="67" fill="var(--fig-line)" fontSize="2.6">Efektor</text>
        </g>
      )}

      {/* 18. Sarkomer i teoria ślizgowa */}
      {theme === "sarcomere-contraction" && (
        <g>
          {/* Linie Z */}
          <line x1="16" y1="26" x2="16" y2="70" stroke="var(--fig-ink)" strokeWidth="1.8" />
          <line x1="84" y1="26" x2="84" y2="70" stroke="var(--fig-ink)" strokeWidth="1.8" />
          {/* Linia M */}
          <line x1="50" y1="30" x2="50" y2="66" stroke="var(--fig-muted)" strokeWidth="0.9" strokeDasharray="2 1" />
          {/* Cienkie filamenty aktynowe */}
          {[32, 42, 54, 64].map((y) => (
            <g key={y}>
              <line x1="16" y1={y} x2="42" y2={y} stroke="var(--fig-line)" strokeWidth="1.1" />
              <line x1="58" y1={y} x2="84" y2={y} stroke="var(--fig-line)" strokeWidth="1.1" />
            </g>
          ))}
          {/* Grube filamenty miozynowe z główkami */}
          {[37, 48, 59].map((y) => (
            <g key={y}>
              <line x1="30" y1={y} x2="70" y2={y} stroke="var(--fig-ink)" strokeWidth="2.4" strokeLinecap="round" />
              <circle cx="36" cy={y - 2} r="1.0" fill="var(--fig-sub)" />
              <circle cx="43" cy={y + 2} r="1.0" fill="var(--fig-sub)" />
              <circle cx="57" cy={y - 2} r="1.0" fill="var(--fig-sub)" />
              <circle cx="64" cy={y + 2} r="1.0" fill="var(--fig-sub)" />
            </g>
          ))}
          {/* Znaczniki prążków */}
          <line x1="30" y1="76" x2="70" y2="76" stroke="var(--fig-stroke)" strokeWidth="0.9" />
          <line x1="42" y1="21" x2="58" y2="21" stroke="var(--fig-sub)" strokeWidth="0.9" />
          <text x="14" y="75" fill="var(--fig-ink)" fontSize="2.7" fontWeight="700">Z</text>
          <text x="83" y="75" fill="var(--fig-ink)" fontSize="2.7" fontWeight="700">Z</text>
          <text x="45" y="18" fill="var(--fig-line)" fontSize="2.7">Strefa H</text>
          <text x="45" y="81" fill="var(--fig-ink)" fontSize="2.7">Prążek A</text>
          <text x="19" y="81" fill="var(--fig-sub)" fontSize="2.6">Prążek I</text>
        </g>
      )}

      {/* 19. Oś HPA i neuroendokrynologia stresu */}
      {theme === "hpa-axis" && (
        <g>
          {/* Podwzgórze */}
          <rect x="34" y="12" width="38" height="15" rx="3" fill="var(--fig-panel)" stroke="var(--fig-stroke)" strokeWidth="0.9" />
          <text x="53" y="21" textAnchor="middle" fill="var(--fig-ink)" fontSize="3.0" fontWeight="700">Podwzgórze (PVN)</text>
          <line x1="53" y1="27" x2="53" y2="39" stroke="var(--fig-stroke)" strokeWidth="1.0" />
          <text x="56" y="34" fill="var(--fig-line)" fontSize="2.7">CRH + AVP</text>
          {/* Przysadka */}
          <rect x="34" y="39" width="38" height="15" rx="3" fill="var(--fig-surface)" stroke="var(--fig-line)" strokeWidth="0.9" />
          <text x="53" y="48" textAnchor="middle" fill="var(--fig-ink)" fontSize="3.0" fontWeight="700">Przysadka (przednia)</text>
          <line x1="53" y1="54" x2="53" y2="66" stroke="var(--fig-ink)" strokeWidth="1.0" />
          <text x="56" y="61" fill="var(--fig-line)" fontSize="2.7">ACTH</text>
          {/* Kora nadnerczy */}
          <rect x="34" y="66" width="38" height="16" rx="3" fill="var(--fig-panel)" stroke="var(--fig-ink)" strokeWidth="1.0" />
          <text x="53" y="75" textAnchor="middle" fill="var(--fig-ink)" fontSize="3.0" fontWeight="700">Kora nadnerczy</text>
          <text x="53" y="89" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.8">Kortyzol (stres)</text>
          {/* Pętla ujemnego sprzężenia */}
          <path d="M 34 74 L 16 74 L 16 20 L 34 20" fill="none" stroke="var(--fig-sub)" strokeWidth="1.0" strokeDasharray="3 1.5" />
          <path d="M 16 46 L 34 46" fill="none" stroke="var(--fig-sub)" strokeWidth="0.8" strokeDasharray="2 1.5" />
          <circle cx="16" cy="46" r="4.5" fill="var(--fig-surface)" stroke="var(--fig-sub)" strokeWidth="0.9" />
          <text x="16" y="47.2" textAnchor="middle" fill="var(--fig-ink)" fontSize="4.2" fontWeight="700">−</text>
          <text x="6" y="36" fill="var(--fig-line)" fontSize="2.5">Sprzężenie</text>
          <text x="6" y="40" fill="var(--fig-line)" fontSize="2.5">ujemne</text>
        </g>
      )}

      {/* 20. Łańcuch oddechowy i fosforylacja oksydacyjna */}
      {theme === "electron-transport-chain" && (
        <g>
          {/* Wewnętrzna błona mitochondrialna */}
          <rect x="6" y="42" width="88" height="14" rx="2" fill="var(--fig-surface)" stroke="var(--fig-rule)" strokeWidth="0.8" />
          {/* Kompleksy I - IV oraz Syntaza ATP */}
          <rect x="12" y="37" width="11" height="24" rx="3" fill="var(--fig-panel)" stroke="var(--fig-ink)" strokeWidth="0.9" />
          <text x="17.5" y="51" textAnchor="middle" fill="var(--fig-ink)" fontSize="3.1" fontWeight="700">I</text>
          <rect x="26" y="45" width="9" height="14" rx="2" fill="var(--fig-surface)" stroke="var(--fig-line)" strokeWidth="0.8" />
          <text x="30.5" y="54" textAnchor="middle" fill="var(--fig-line)" fontSize="2.9">II</text>
          <rect x="41" y="38" width="11" height="22" rx="3" fill="var(--fig-panel)" stroke="var(--fig-stroke)" strokeWidth="0.9" />
          <text x="46.5" y="51" textAnchor="middle" fill="var(--fig-ink)" fontSize="3.1" fontWeight="700">III</text>
          <rect x="59" y="38" width="11" height="22" rx="3" fill="var(--fig-panel)" stroke="var(--fig-ink)" strokeWidth="0.9" />
          <text x="64.5" y="51" textAnchor="middle" fill="var(--fig-ink)" fontSize="3.1" fontWeight="700">IV</text>
          {/* Przepływ elektronów */}
          <path d="M 17.5 49 L 36 47 L 46.5 49 L 55 37 L 64.5 49" fill="none" stroke="var(--fig-line)" strokeWidth="0.9" strokeDasharray="2 1" />
          {/* Syntaza ATP F0F1 */}
          <rect x="78" y="39" width="11" height="19" rx="2" fill="var(--fig-panel)" stroke="var(--fig-ink)" strokeWidth="1.0" />
          <circle cx="83.5" cy="68" r="6" fill="var(--fig-panel)" stroke="var(--fig-ink)" strokeWidth="1.0" />
          <text x="83.5" y="69.5" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.8" fontWeight="700">ATP</text>
          {/* Strzałki protonów H+ */}
          <line x1="17.5" y1="35" x2="17.5" y2="23" stroke="var(--fig-stroke)" strokeWidth="0.9" />
          <line x1="46.5" y1="36" x2="46.5" y2="23" stroke="var(--fig-stroke)" strokeWidth="0.9" />
          <line x1="64.5" y1="36" x2="64.5" y2="23" stroke="var(--fig-stroke)" strokeWidth="0.9" />
          <line x1="83.5" y1="24" x2="83.5" y2="39" stroke="var(--fig-ink)" strokeWidth="1.2" />
          <text x="10" y="18" fill="var(--fig-line)" fontSize="2.7">Przestrzeń międzybłonowa (↑ H⁺)</text>
          <text x="10" y="76" fill="var(--fig-sub)" fontSize="2.7">Macierz: NADH → NAD⁺  |  O₂ → H₂O</text>
        </g>
      )}

      {/* 21. Cykl Krebsa (cykl kwasu cytrynowego) */}
      {theme === "krebs-cycle" && (
        <g>
          <path d="M 50 11 L 50 26" stroke="var(--fig-ink)" strokeWidth="1.1" />
          <rect x="33" y="6" width="34" height="9" rx="2" fill="var(--fig-panel)" stroke="var(--fig-stroke)" strokeWidth="0.8" />
          <text x="50" y="12" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.8">Acetylo-CoA (2C)</text>
          <circle cx="50" cy="54" r="25" fill="none" stroke="var(--fig-line)" strokeWidth="1.1" />
          {[
            [50, 29, "Cytrynian (6C)"],
            [73, 45, "α-Ketoglutaran (5C)"],
            [68, 72, "Bursztynylo-CoA"],
            [32, 72, "Fumaran / Jabłczan"],
            [27, 45, "Szczawiooctan (4C)"],
          ].map(([cx, cy, label]) => (
            <g key={String(label)}>
              <circle cx={Number(cx)} cy={Number(cy)} r="3.8" fill="var(--fig-panel)" stroke="var(--fig-ink)" strokeWidth="0.9" />
            </g>
          ))}
          <text x="50" y="23" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.7">Cytrynian (6C)</text>
          <text x="78" y="42" fill="var(--fig-stroke)" fontSize="2.5">α-KG + CO₂</text>
          <text x="72" y="76" fill="var(--fig-ink)" fontSize="2.6">GTP / ATP</text>
          <text x="8" y="76" fill="var(--fig-line)" fontSize="2.5">FADH₂</text>
          <text x="6" y="44" fill="var(--fig-ink)" fontSize="2.6">Szczawiooctan</text>
          <text x="50" y="55" textAnchor="middle" fill="var(--fig-sub)" fontSize="2.8" fontWeight="700">3 NADH · 1 FADH₂</text>
        </g>
      )}

      {/* 22. Mitoza vs Mejoza (crossing-over) */}
      {theme === "mitosis-meiosis" && (
        <g>
          <line x1="50" y1="12" x2="50" y2="88" stroke="var(--fig-grid)" strokeWidth="0.8" strokeDasharray="3 2" />
          {/* Lewa strona: Mitoza */}
          <text x="26" y="15" textAnchor="middle" fill="var(--fig-ink)" fontSize="3.2" fontWeight="700">MITOZA (2n → 2n)</text>
          <circle cx="26" cy="34" r="11" fill="var(--fig-surface)" stroke="var(--fig-sub)" strokeWidth="0.8" />
          <line x1="21" y1="27" x2="21" y2="41" stroke="var(--fig-ink)" strokeWidth="1.2" />
          <line x1="31" y1="27" x2="31" y2="41" stroke="var(--fig-line)" strokeWidth="1.2" />
          <line x1="22" y1="47" x2="18" y2="64" stroke="var(--fig-muted)" strokeWidth="0.8" />
          <line x1="30" y1="47" x2="34" y2="64" stroke="var(--fig-muted)" strokeWidth="0.8" />
          <circle cx="16" cy="72" r="7" fill="var(--fig-panel)" stroke="var(--fig-ink)" strokeWidth="0.9" />
          <circle cx="36" cy="72" r="7" fill="var(--fig-panel)" stroke="var(--fig-ink)" strokeWidth="0.9" />
          <text x="16" y="73" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.8">2n</text>
          <text x="36" y="73" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.8">2n</text>
          {/* Prawa strona: Mejoza */}
          <text x="74" y="15" textAnchor="middle" fill="var(--fig-ink)" fontSize="3.2" fontWeight="700">MEJOZA (2n → 4×1n)</text>
          <circle cx="74" cy="34" r="11" fill="var(--fig-surface)" stroke="var(--fig-stroke)" strokeWidth="0.9" />
          {/* Biwalent + chiazma */}
          <path d="M 69 27 L 75 34 L 69 41" fill="none" stroke="var(--fig-ink)" strokeWidth="1.2" />
          <path d="M 79 27 L 73 34 L 79 41" fill="none" stroke="var(--fig-sub)" strokeWidth="1.2" />
          <circle cx="74" cy="34" r="1.4" fill="var(--fig-ink)" />
          <text x="74" y="51" textAnchor="middle" fill="var(--fig-line)" fontSize="2.5">Crossing-over</text>
          {[58, 69, 79, 90].map((cx) => (
            <g key={cx}>
              <circle cx={cx} cy="74" r="4.5" fill="var(--fig-panel)" stroke="var(--fig-line)" strokeWidth="0.8" />
              <text x={cx} y="75" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.5">1n</text>
            </g>
          ))}
        </g>
      )}

      {/* 23. Struktura przeciwciała IgG */}
      {theme === "antibody-igg" && (
        <g>
          {/* Łańcuchy ciężkie H (kształt Y) */}
          <path d="M 46 84 L 46 50 L 25 22" fill="none" stroke="var(--fig-ink)" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M 54 84 L 54 50 L 75 22" fill="none" stroke="var(--fig-ink)" strokeWidth="2.8" strokeLinecap="round" />
          {/* Mostki dwusiarczkowe S-S w regionie zawiasowym */}
          <line x1="46" y1="53" x2="54" y2="53" stroke="var(--fig-line)" strokeWidth="0.9" strokeDasharray="1.5 1" />
          <line x1="46" y1="57" x2="54" y2="57" stroke="var(--fig-line)" strokeWidth="0.9" strokeDasharray="1.5 1" />
          {/* Łańcuchy lekkie L */}
          <line x1="34" y1="42" x2="18" y2="27" stroke="var(--fig-sub)" strokeWidth="2.0" strokeLinecap="round" />
          <line x1="66" y1="42" x2="82" y2="27" stroke="var(--fig-sub)" strokeWidth="2.0" strokeLinecap="round" />
          {/* Antygeny / epitopy */}
          <polygon points="18,16 25,21 20,24" fill="var(--fig-panel)" stroke="var(--fig-ink)" strokeWidth="0.8" />
          <polygon points="82,16 75,21 80,24" fill="var(--fig-panel)" stroke="var(--fig-ink)" strokeWidth="0.8" />
          <text x="12" y="13" fill="var(--fig-ink)" fontSize="2.7" fontWeight="700">Paratop (Fab)</text>
          <text x="72" y="13" fill="var(--fig-ink)" fontSize="2.7" fontWeight="700">Epitop</text>
          <text x="58" y="56" fill="var(--fig-line)" fontSize="2.6">Region zawiasowy (S–S)</text>
          <text x="58" y="76" fill="var(--fig-stroke)" fontSize="2.7">Fragment Fc</text>
        </g>
      )}

      {/* 24. Równowaga chemiczna i reguła Le Chateliera */}
      {theme === "chemical-equilibrium" && (
        <g>
          {/* Osie układu współrzędnych */}
          <line x1="16" y1="18" x2="16" y2="76" stroke="var(--fig-sub)" strokeWidth="0.9" />
          <line x1="16" y1="76" x2="90" y2="76" stroke="var(--fig-sub)" strokeWidth="0.9" />
          <line x1="56" y1="20" x2="56" y2="76" stroke="var(--fig-muted)" strokeWidth="0.8" strokeDasharray="2 2" />
          {/* Szybkość reakcji wprost i odwrotnej */}
          <path d="M 18 24 C 30 34, 42 44, 56 46 L 86 46" fill="none" stroke="var(--fig-ink)" strokeWidth="1.4" />
          <path d="M 18 72 C 30 62, 42 48, 56 46 L 86 46" fill="none" stroke="var(--fig-sub)" strokeWidth="1.2" strokeDasharray="3 1.5" />
          <circle cx="56" cy="46" r="2.2" fill="var(--fig-ink)" />
          <text x="56" y="82" textAnchor="middle" fill="var(--fig-stroke)" fontSize="2.8">t_równowagi (v₁ = v₂)</text>
          <text x="20" y="23" fill="var(--fig-ink)" fontSize="2.7">v₁ (wprost)</text>
          <text x="20" y="68" fill="var(--fig-sub)" fontSize="2.7">v₂ (odwrotna)</text>
          <text x="64" y="42" fill="var(--fig-ink)" fontSize="2.8" fontWeight="700">Stan równowagi K_c</text>
        </g>
      )}

      {/* 25. Miareczkowanie alkacymetryczne i bufory */}
      {theme === "acid-base-titration" && (
        <g>
          <line x1="16" y1="14" x2="16" y2="78" stroke="var(--fig-sub)" strokeWidth="0.9" />
          <line x1="16" y1="78" x2="88" y2="78" stroke="var(--fig-sub)" strokeWidth="0.9" />
          <line x1="16" y1="46" x2="86" y2="46" stroke="var(--fig-grid)" strokeWidth="0.7" strokeDasharray="2 2" />
          {/* Krzywa sigmoidalna miareczkowania słabego kwasu */}
          <path
            d="M 18 68 C 28 60, 44 58, 54 52 C 58 48, 58 26, 62 22 C 68 18, 78 17, 86 17"
            fill="none"
            stroke="var(--fig-ink)"
            strokeWidth="1.4"
          />
          <circle cx="38" cy="58" r="2.1" fill="var(--fig-line)" />
          <circle cx="58" cy="36" r="2.6" fill="var(--fig-ink)" />
          <text x="11" y="47" fill="var(--fig-muted)" fontSize="2.6">7</text>
          <text x="28" y="66" fill="var(--fig-line)" fontSize="2.6">pH = pKa (Bufor)</text>
          <text x="62" y="36" fill="var(--fig-ink)" fontSize="2.8" fontWeight="700">PR (pH &gt; 7)</text>
          <text x="72" y="84" fill="var(--fig-sub)" fontSize="2.7">V_zasady [cm³]</text>
        </g>
      )}

      {/* 26. Równia pochyła i rzut ukośny */}
      {theme === "inclined-plane-projectile" && (
        <g>
          {/* Równia pochyła */}
          <polygon points="8,76 44,76 8,44" fill="var(--fig-surface)" stroke="var(--fig-muted)" strokeWidth="0.9" />
          <rect x="18" y="45" width="9" height="7" transform="rotate(42 22 48)" fill="var(--fig-panel)" stroke="var(--fig-ink)" strokeWidth="0.9" />
          <line x1="22" y1="49" x2="22" y2="66" stroke="var(--fig-line)" strokeWidth="0.9" />
          <line x1="22" y1="49" x2="31" y2="39" stroke="var(--fig-ink)" strokeWidth="0.9" />
          <text x="23" y="69" fill="var(--fig-line)" fontSize="2.5">Q = mg</text>
          <text x="32" y="39" fill="var(--fig-ink)" fontSize="2.5">N</text>
          {/* Rzut ukośny */}
          <line x1="50" y1="76" x2="94" y2="76" stroke="var(--fig-sub)" strokeWidth="0.8" />
          <path d="M 52 76 Q 72 14, 92 76" fill="none" stroke="var(--fig-ink)" strokeWidth="1.2" strokeDasharray="2.5 1.5" />
          <circle cx="72" cy="45" r="2.0" fill="var(--fig-ink)" />
          <line x1="72" y1="45" x2="84" y2="45" stroke="var(--fig-stroke)" strokeWidth="0.9" />
          <text x="72" y="39" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.7" fontWeight="700">H_max (vy = 0)</text>
          <text x="86" y="83" fill="var(--fig-line)" fontSize="2.6">Zasięg Z</text>
        </g>
      )}

      {/* 27. Indukcja elektromagnetyczna (Faraday) i obwód RLC */}
      {theme === "rlc-electromagnetic-induction" && (
        <g>
          {/* Zwojnica i strumień B */}
          <rect x="12" y="28" width="22" height="14" rx="2" fill="var(--fig-surface)" stroke="var(--fig-stroke)" strokeWidth="0.9" />
          {[16, 20, 24, 28, 32].map((x) => (
            <ellipse key={x} cx={x} cy="35" rx="2" ry="9" fill="none" stroke="var(--fig-sub)" strokeWidth="0.8" />
          ))}
          <text x="23" y="19" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.7">ε = −dΦ/dt (Lenz)</text>
          {/* Szeregowy obwód RLC */}
          <rect x="46" y="24" width="44" height="36" fill="none" stroke="var(--fig-muted)" strokeWidth="0.9" />
          <rect x="54" y="21" width="10" height="6" fill="var(--fig-panel)" stroke="var(--fig-ink)" strokeWidth="0.8" />
          <path d="M 72 24 C 74 20, 76 20, 78 24 C 80 20, 82 20, 84 24" fill="none" stroke="var(--fig-ink)" strokeWidth="1.1" />
          <line x1="66" y1="56" x2="66" y2="64" stroke="var(--fig-ink)" strokeWidth="1.2" />
          <line x1="70" y1="56" x2="70" y2="64" stroke="var(--fig-ink)" strokeWidth="1.2" />
          <circle cx="46" cy="42" r="4" fill="var(--fig-surface)" stroke="var(--fig-line)" strokeWidth="0.9" />
          <text x="46" y="43.5" textAnchor="middle" fill="var(--fig-ink)" fontSize="3.2">~</text>
          <text x="59" y="18" fill="var(--fig-line)" fontSize="2.7">R</text>
          <text x="78" y="18" fill="var(--fig-line)" fontSize="2.7">L</text>
          <text x="68" y="70" fill="var(--fig-line)" fontSize="2.7">C</text>
          <text x="68" y="81" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.7" fontWeight="700">Rezonans: X_L = X_C</text>
        </g>
      )}

      {/* 28. Droga piramidowa (korowo-rdzeniowa) i skrzyżowanie piramid */}
      {theme === "corticospinal-tract" && (
        <g>
          {/* Kora ruchowa (M1) */}
          <path d="M 22 14 Q 50 8, 78 14 Q 82 24, 68 28 Q 50 30, 32 28 Q 18 24, 22 14 Z" fill="var(--fig-surface)" stroke="var(--fig-stroke)" strokeWidth="0.9" />
          <text x="50" y="18" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.9" fontWeight="700">Kora ruchowa (M1)</text>
          {/* Torebka wewnętrzna i śródmózgowie */}
          <rect x="34" y="34" width="32" height="10" rx="3" fill="var(--fig-panel)" stroke="var(--fig-muted)" strokeWidth="0.6" />
          <text x="72" y="40" fill="var(--fig-sub)" fontSize="2.4">Torebka wewn.</text>
          {/* Rdzeń przedłużony — Skrzyżowanie piramid */}
          <rect x="36" y="49" width="28" height="14" rx="3" fill="var(--fig-surface)" stroke="var(--fig-muted)" strokeWidth="0.7" />
          <path d="M 38 24 C 38 38, 42 46, 56 60 L 62 78" fill="none" stroke="var(--fig-ink)" strokeWidth="1.3" />
          <path d="M 62 24 C 62 38, 58 46, 44 60 L 38 78" fill="none" stroke="var(--fig-sub)" strokeWidth="0.9" strokeDasharray="2 1" />
          <circle cx="50" cy="56" r="2.2" fill="var(--fig-ink)" />
          <text x="50" y="51.5" textAnchor="middle" fill="var(--fig-line)" fontSize="2.5">Skrzyżowanie piramid</text>
          {/* Rdzeń kręgowy i motoneuron alfa */}
          <ellipse cx="50" cy="79" rx="18" ry="8" fill="var(--fig-surface)" stroke="var(--fig-sub)" strokeWidth="0.7" />
          <line x1="62" y1="78" x2="80" y2="85" stroke="var(--fig-ink)" strokeWidth="1.2" />
          <rect x="78" y="82" width="14" height="6.5" rx="2" fill="var(--fig-panel)" stroke="var(--fig-stroke)" strokeWidth="0.7" />
          <text x="85" y="86.3" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.3">Mięsień</text>
        </g>
      )}

      {/* 29. Spiralna beta-oksydacja kwasów tłuszczowych (Lynen) */}
      {theme === "beta-oxidation" && (
        <g>
          {/* Błona zewnętrzna i CPT-I */}
          <rect x="8" y="16" width="84" height="70" rx="6" fill="var(--fig-surface)" stroke="var(--fig-rule)" strokeWidth="0.8" />
          <text x="50" y="12" textAnchor="middle" fill="var(--fig-line)" fontSize="2.7">Macierz mitochondrium (4 etapy)</text>
          <rect x="14" y="22" width="22" height="10" rx="2" fill="var(--fig-panel)" stroke="var(--fig-stroke)" strokeWidth="0.8" />
          <text x="25" y="28" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.6" fontWeight="700">Acylo-CoA</text>
          <path d="M 36 27 H 56" stroke="var(--fig-ink)" strokeWidth="1.1" />
          <rect x="56" y="22" width="28" height="10" rx="2" fill="var(--fig-panel)" stroke="var(--fig-line)" strokeWidth="0.7" />
          <text x="70" y="28" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.5">Enoilo-CoA + FADH2</text>
          <path d="M 70 32 V 46" stroke="var(--fig-stroke)" strokeWidth="1.0" />
          <rect x="54" y="46" width="30" height="10" rx="2" fill="var(--fig-panel)" stroke="var(--fig-line)" strokeWidth="0.7" />
          <text x="69" y="52" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.5">β-ketoacylo-CoA</text>
          <path d="M 54 51 H 38" stroke="var(--fig-ink)" strokeWidth="1.1" />
          <rect x="14" y="46" width="24" height="10" rx="2" fill="var(--fig-panel)" stroke="var(--fig-stroke)" strokeWidth="0.7" />
          <text x="26" y="52" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.5">+ NADH + H+</text>
          {/* Tiolaza i skrót o C2 */}
          <path d="M 26 56 V 71 H 50" fill="none" stroke="var(--fig-ink)" strokeWidth="1.2" />
          <rect x="46" y="66" width="38" height="12" rx="2.5" fill="var(--fig-bg)" stroke="var(--fig-ink)" strokeWidth="0.9" />
          <text x="65" y="73" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.6" fontWeight="700">Acetylo-CoA (C₂)</text>
          <text x="65" y="82.5" textAnchor="middle" fill="var(--fig-sub)" fontSize="2.4">→ Cykl Krebsa</text>
        </g>
      )}

      {/* 30. Optyka geometryczna: Prawo Snella i soczewka oka */}
      {theme === "snell-optics" && (
        <g>
          {/* Oś optyczna */}
          <line x1="8" y1="50" x2="92" y2="50" stroke="var(--fig-muted)" strokeWidth="0.6" strokeDasharray="2 1.5" />
          {/* Granica ośrodków n1 / n2 z lewej */}
          <line x1="30" y1="15" x2="30" y2="85" stroke="var(--fig-rule)" strokeWidth="0.8" />
          <line x1="12" y1="30" x2="30" y2="50" stroke="var(--fig-ink)" strokeWidth="1.2" />
          <line x1="30" y1="50" x2="46" y2="62" stroke="var(--fig-line)" strokeWidth="1.1" />
          <text x="14" y="25" fill="var(--fig-stroke)" fontSize="2.6">n₁ sin α₁ = n₂ sin α₂</text>
          {/* Soczewka skupiająca i ognisko na siatkówce */}
          <path d="M 58 24 Q 65 50, 58 76 Q 51 50, 58 24 Z" fill="var(--fig-panel)" stroke="var(--fig-ink)" strokeWidth="1.0" />
          <line x1="42" y1="36" x2="58" y2="36" stroke="var(--fig-sub)" strokeWidth="0.8" />
          <line x1="42" y1="64" x2="58" y2="64" stroke="var(--fig-sub)" strokeWidth="0.8" />
          <line x1="58" y1="36" x2="84" y2="50" stroke="var(--fig-ink)" strokeWidth="1.1" />
          <line x1="58" y1="64" x2="84" y2="50" stroke="var(--fig-ink)" strokeWidth="1.1" />
          <circle cx="84" cy="50" r="2.2" fill="var(--fig-ink)" />
          <path d="M 85 26 C 90 42, 90 58, 85 74" fill="none" stroke="var(--fig-line)" strokeWidth="1.2" />
          <text x="84" y="81" textAnchor="middle" fill="var(--fig-line)" fontSize="2.5">Siatkówka (F)</text>
        </g>
      )}

      {/* 31. Kinetyka I rzędu (ODE) i stan stacjonarny C_ss */}
      {theme === "pharmacokinetics-first-order" && (
        <g>
          <line x1="16" y1="16" x2="16" y2="80" stroke="var(--fig-sub)" strokeWidth="0.9" />
          <line x1="16" y1="80" x2="88" y2="80" stroke="var(--fig-sub)" strokeWidth="0.9" />
          <text x="10" y="22" fill="var(--fig-line)" fontSize="2.6">C(t)</text>
          <text x="82" y="86" fill="var(--fig-line)" fontSize="2.6">t</text>
          {/* Krzywa zaniku C0*exp(-kt) */}
          <path d="M 16 24 C 24 44, 38 66, 84 78" fill="none" stroke="var(--fig-ink)" strokeWidth="1.4" />
          {/* Okres półtrwania t_1/2 */}
          <line x1="16" y1="52" x2="36" y2="52" stroke="var(--fig-muted)" strokeWidth="0.7" strokeDasharray="2 1.5" />
          <line x1="36" y1="52" x2="36" y2="80" stroke="var(--fig-muted)" strokeWidth="0.7" strokeDasharray="2 1.5" />
          <circle cx="36" cy="52" r="2.0" fill="var(--fig-ink)" />
          <text x="38" y="49" fill="var(--fig-ink)" fontSize="2.6" fontWeight="700">½ C₀ → t₁/₂ = ln2 / k</text>
          {/* Asymptota plateau infuzji */}
          <line x1="16" y1="34" x2="86" y2="34" stroke="var(--fig-rule)" strokeWidth="0.7" strokeDasharray="2 2" />
          <text x="68" y="31" fill="var(--fig-sub)" fontSize="2.5">C_ss (~4–5 t₁/₂)</text>
        </g>
      )}

      {/* 32. Kopiec binarny (Min-Heap) i drzewo BST */}
      {theme === "binary-heap-tree" && (
        <g>
          <line x1="50" y1="22" x2="30" y2="44" stroke="var(--fig-muted)" strokeWidth="1.0" />
          <line x1="50" y1="22" x2="70" y2="44" stroke="var(--fig-muted)" strokeWidth="1.0" />
          <line x1="30" y1="44" x2="20" y2="66" stroke="var(--fig-rule)" strokeWidth="0.9" />
          <line x1="30" y1="44" x2="40" y2="66" stroke="var(--fig-rule)" strokeWidth="0.9" />
          <line x1="70" y1="44" x2="60" y2="66" stroke="var(--fig-rule)" strokeWidth="0.9" />
          <line x1="70" y1="44" x2="80" y2="66" stroke="var(--fig-rule)" strokeWidth="0.9" />
          {[
            [50, 22, "4"],
            [30, 44, "9"],
            [70, 44, "12"],
            [20, 66, "15"],
            [40, 66, "18"],
            [60, 66, "21"],
            [80, 66, "30"],
          ].map(([nx, ny, val], idx) => (
            <g key={idx}>
              <circle cx={Number(nx)} cy={Number(ny)} r="6" fill="var(--fig-panel)" stroke="var(--fig-ink)" strokeWidth="0.9" />
              <text x={Number(nx)} y={Number(ny) + 1.2} textAnchor="middle" fill="var(--fig-ink)" fontSize="3.1" fontWeight="700">{val}</text>
            </g>
          ))}
          <text x="50" y="84" textAnchor="middle" fill="var(--fig-line)" fontSize="2.7">Indeksy tablicy: 2i+1, 2i+2 • O(log n)</text>
        </g>
      )}

      {/* 33. Ogniwo Daniella vs Elektrolizer */}
      {theme === "electrochemical-cell" && (
        <g>
          {/* Górny panel: ogniwo galwaniczne */}
          <polyline points="24,22 24,13 76,13 76,22" fill="none" stroke="var(--fig-line)" strokeWidth="0.95" />
          <rect x="42" y="9" width="16" height="8" rx="1.8" fill="var(--fig-surface)" stroke="var(--fig-stroke)" strokeWidth="0.7" />
          <text x="50" y="14.2" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.5" fontWeight="700">SEM = 1,10 V</text>
          <text x="31" y="11" fill="var(--fig-sub)" fontSize="2.4">e⁻ →</text>

          {/* Półogniwo anodowe Zn / Zn2+ */}
          <rect x="10" y="28" width="28" height="28" rx="2" fill="var(--fig-surface)" fillOpacity="0.85" stroke="var(--fig-rule)" strokeWidth="0.75" />
          <rect x="21" y="20" width="6" height="28" rx="1" fill="var(--fig-muted)" stroke="var(--fig-ink)" strokeWidth="0.7" />
          <text x="24" y="53" textAnchor="middle" fill="var(--fig-stroke)" fontSize="2.6">Zn (⊖) → Zn²⁺</text>

          {/* Półogniwo katodowe Cu / Cu2+ */}
          <rect x="62" y="28" width="28" height="28" rx="2" fill="var(--fig-surface)" fillOpacity="0.85" stroke="var(--fig-rule)" strokeWidth="0.75" />
          <rect x="73" y="20" width="6" height="28" rx="1" fill="var(--fig-rule)" stroke="var(--fig-ink)" strokeWidth="0.7" />
          <text x="76" y="53" textAnchor="middle" fill="var(--fig-stroke)" fontSize="2.6">Cu²⁺ → Cu (⊕)</text>

          {/* Klucz elektrolityczny */}
          <path d="M 33 44 L 33 30 Q 33 25 38 25 L 62 25 Q 67 25 67 30 L 67 44" fill="none" stroke="var(--fig-sub)" strokeWidth="3.5" opacity="0.55" />
          <text x="50" y="23.2" textAnchor="middle" fill="var(--fig-line)" fontSize="2.3">← NO₃⁻ | K⁺ →</text>

          {/* Dolny panel: elektrolizer */}
          <rect x="12" y="63" width="76" height="28" rx="2.5" fill="var(--fig-surface)" stroke="var(--fig-grid)" strokeWidth="0.75" />
          <text x="50" y="69.5" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.7" fontWeight="700">ELEKTROLIZER (źródło DC)</text>
          <rect x="22" y="73" width="20" height="12" rx="1.5" fill="var(--fig-panel)" stroke="var(--fig-stroke)" strokeWidth="0.6" />
          <text x="32" y="80" textAnchor="middle" fill="var(--fig-stroke)" fontSize="2.5">Anoda (⊕) Utl.</text>
          <rect x="58" y="73" width="20" height="12" rx="1.5" fill="var(--fig-panel)" stroke="var(--fig-stroke)" strokeWidth="0.6" />
          <text x="68" y="80" textAnchor="middle" fill="var(--fig-stroke)" fontSize="2.5">Katoda (⊖) Red.</text>
          <text x="50" y="88.5" textAnchor="middle" fill="var(--fig-sub)" fontSize="2.3">Anoda zawsze = utlenianie • Katoda zawsze = redukcja</text>
        </g>
      )}

      {/* 34. Mechanizmy AE/SE oraz chiralność i forma mezo */}
      {theme === "organic-reaction-mechanisms" && (
        <g>
          {/* Lewy górny: addycja AE */}
          <rect x="6" y="10" width="42" height="37" rx="2" fill="var(--fig-surface)" stroke="var(--fig-grid)" strokeWidth="0.65" />
          <text x="27" y="16" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.7" fontWeight="700">Addycja A_E (Markownikow)</text>
          <text x="27" y="26" textAnchor="middle" fill="var(--fig-stroke)" fontSize="2.6">CH₃–CH=CH₂ + HBr</text>
          <line x1="27" y1="29" x2="27" y2="35" stroke="var(--fig-sub)" strokeWidth="0.75" />
          <text x="27" y="41" textAnchor="middle" fill="var(--fig-line)" fontSize="2.5">CH₃–CH(Br)–CH₃ (II° C⁺)</text>

          {/* Prawy górny: substytucja SE arenu */}
          <rect x="52" y="10" width="42" height="37" rx="2" fill="var(--fig-surface)" stroke="var(--fig-grid)" strokeWidth="0.65" />
          <text x="73" y="16" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.7" fontWeight="700">Substytucja S_E arenu</text>
          <polygon points="73,21 79,25 79,32 73,36 67,32 67,25" fill="none" stroke="var(--fig-stroke)" strokeWidth="0.9" />
          <circle cx="73" cy="28.5" r="3" fill="none" stroke="var(--fig-sub)" strokeWidth="0.6" strokeDasharray="1.3 0.8" />
          <text x="73" y="42.5" textAnchor="middle" fill="var(--fig-line)" fontSize="2.4">−OH (o/p) vs −NO₂ (meta)</text>

          {/* Lewy dolny: enancjomery C* */}
          <rect x="6" y="53" width="42" height="37" rx="2" fill="var(--fig-surface)" stroke="var(--fig-grid)" strokeWidth="0.65" />
          <text x="27" y="59" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.7" fontWeight="700">Enancjomery (C* chiralny)</text>
          <line x1="16" y1="64" x2="16" y2="83" stroke="var(--fig-stroke)" strokeWidth="0.8" />
          <line x1="10" y1="73" x2="22" y2="73" stroke="var(--fig-stroke)" strokeWidth="0.8" />
          <line x1="27" y1="62" x2="27" y2="85" stroke="var(--fig-muted)" strokeWidth="0.6" strokeDasharray="1.5 1.2" />
          <line x1="38" y1="64" x2="38" y2="83" stroke="var(--fig-stroke)" strokeWidth="0.8" />
          <line x1="32" y1="73" x2="44" y2="73" stroke="var(--fig-stroke)" strokeWidth="0.8" />
          <text x="27" y="88" textAnchor="middle" fill="var(--fig-sub)" fontSize="2.2">Lustrzane D / L (racemat 50:50)</text>

          {/* Prawy dolny: forma mezo */}
          <rect x="52" y="53" width="42" height="37" rx="2" fill="var(--fig-surface)" stroke="var(--fig-grid)" strokeWidth="0.65" />
          <text x="73" y="59" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.7" fontWeight="700">Forma mezo (2 C* + pł. σ)</text>
          <line x1="73" y1="63" x2="73" y2="83" stroke="var(--fig-stroke)" strokeWidth="0.8" />
          <line x1="65" y1="68" x2="81" y2="68" stroke="var(--fig-line)" strokeWidth="0.7" />
          <line x1="65" y1="78" x2="81" y2="78" stroke="var(--fig-line)" strokeWidth="0.7" />
          <line x1="59" y1="73" x2="87" y2="73" stroke="var(--fig-ink)" strokeWidth="0.7" strokeDasharray="2 1" />
          <text x="89" y="74" fill="var(--fig-ink)" fontSize="2.6">σ</text>
          <text x="73" y="88" textAnchor="middle" fill="var(--fig-sub)" fontSize="2.2">Achiralna • nieczynna optycznie</text>
        </g>
      )}

      {/* 35. Cykl termiczny PCR i CRISPR-Cas9 */}
      {theme === "pcr-crispr-schematic" && (
        <g>
          {/* Lewy panel: profil temperatur PCR */}
          <rect x="6" y="10" width="42" height="80" rx="2" fill="var(--fig-surface)" stroke="var(--fig-grid)" strokeWidth="0.65" />
          <text x="27" y="16" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.8" fontWeight="700">Cykl PCR (2ⁿ kopii)</text>
          <polyline
            points="10,24 23,24 28,53 36,53 40,36 46,36"
            fill="none"
            stroke="var(--fig-ink)"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          <text x="16" y="21" textAnchor="middle" fill="var(--fig-stroke)" fontSize="2.5">95 °C Denat.</text>
          <text x="32" y="59" textAnchor="middle" fill="var(--fig-line)" fontSize="2.4">55 °C Startery</text>
          <text x="39" y="33" textAnchor="middle" fill="var(--fig-line)" fontSize="2.4">72 °C Taq</text>
          <rect x="11" y="66" width="32" height="17" rx="1.5" fill="var(--fig-panel)" stroke="var(--fig-rule)" strokeWidth="0.5" />
          <text x="27" y="73.5" textAnchor="middle" fill="var(--fig-stroke)" fontSize="2.4">1 → 2 → 4 → 8 ... 2ⁿ</text>
          <text x="27" y="79" textAnchor="middle" fill="var(--fig-sub)" fontSize="2.2">Termostabilna polimeraza</text>

          {/* Prawy panel: CRISPR-Cas9 */}
          <rect x="52" y="10" width="42" height="80" rx="2" fill="var(--fig-surface)" stroke="var(--fig-grid)" strokeWidth="0.65" />
          <text x="73" y="16" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.8" fontWeight="700">Edycja CRISPR-Cas9</text>
          <rect x="57" y="22" width="32" height="28" rx="6" fill="var(--fig-panel)" stroke="var(--fig-sub)" strokeWidth="0.75" />
          <line x1="54" y1="32" x2="92" y2="32" stroke="var(--fig-stroke)" strokeWidth="1" />
          <line x1="54" y1="39" x2="92" y2="39" stroke="var(--fig-stroke)" strokeWidth="1" />
          <line x1="60" y1="35.5" x2="80" y2="35.5" stroke="var(--fig-ink)" strokeWidth="1.3" strokeDasharray="1.8 0.8" />
          <text x="73" y="29" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.5">Cas9 + sgRNA</text>

          {/* Cięcie PAM DSB */}
          <line x1="78" y1="29" x2="78" y2="43" stroke="var(--fig-ink)" strokeWidth="0.8" strokeDasharray="1.2 1" />
          <rect x="74" y="56" width="16" height="12" rx="1.5" fill="var(--fig-panel)" stroke="var(--fig-line)" strokeWidth="0.6" />
          <text x="82" y="63" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.4">PAM (5&apos;-NGG-3&apos;)</text>
          <text x="73" y="76" textAnchor="middle" fill="var(--fig-line)" fontSize="2.4">Cięcie DSB → NHEJ / HDR</text>
        </g>
      )}

      {/* 36. Układ autonomiczny (współczulny vs przywspółczulny + N. X) */}
      {theme === "autonomic-cranial-nerves" && (
        <g>
          {/* Słup OUN po lewej */}
          <rect x="7" y="14" width="15" height="72" rx="2" fill="var(--fig-surface)" stroke="var(--fig-rule)" strokeWidth="0.75" />
          <text x="14.5" y="29" textAnchor="middle" fill="var(--fig-stroke)" fontSize="2.6">Th1–L2</text>
          <text x="14.5" y="67" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.6">N. X / S2–4</text>

          {/* Szlak współczulny */}
          <line x1="22" y1="28" x2="40" y2="28" stroke="var(--fig-ink)" strokeWidth="1.2" />
          <circle cx="42" cy="28" r="3.2" fill="var(--fig-panel)" stroke="var(--fig-stroke)" strokeWidth="0.8" />
          <line x1="45" y1="28" x2="70" y2="28" stroke="var(--fig-sub)" strokeWidth="1.2" strokeDasharray="2 1" />
          <text x="31" y="24" textAnchor="middle" fill="var(--fig-line)" fontSize="2.3">ACh (Nₙ)</text>
          <text x="58" y="24" textAnchor="middle" fill="var(--fig-stroke)" fontSize="2.3">Noradrenalina (α/β)</text>
          <rect x="70" y="20" width="22" height="16" rx="2" fill="var(--fig-panel)" stroke="var(--fig-line)" strokeWidth="0.7" />
          <text x="81" y="29" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.4">Rdzeń nadnerczy / serce</text>

          {/* Szlak przywspółczulny */}
          <line x1="22" y1="66" x2="62" y2="66" stroke="var(--fig-ink)" strokeWidth="1.3" />
          <circle cx="65" cy="66" r="3.2" fill="var(--fig-panel)" stroke="var(--fig-stroke)" strokeWidth="0.8" />
          <line x1="68" y1="66" x2="76" y2="66" stroke="var(--fig-line)" strokeWidth="1.2" />
          <text x="42" y="61" textAnchor="middle" fill="var(--fig-stroke)" fontSize="2.4">Długi przedzwojowy N. X (ACh)</text>
          <rect x="76" y="57" width="16" height="18" rx="2" fill="var(--fig-panel)" stroke="var(--fig-ink)" strokeWidth="0.7" />
          <text x="84" y="65" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.4">ACh (M₂/M₃)</text>
          <text x="84" y="70" textAnchor="middle" fill="var(--fig-sub)" fontSize="2.1">Odpoczynek</text>
        </g>
      )}

      {/* 37. Mikrokrążenie Starlinga i Bufor Wodorowęglanowy */}
      {theme === "starling-capillary-buffer" && (
        <g>
          {/* Górny panel: kapilara Starlinga */}
          <rect x="10" y="22" width="80" height="14" rx="2" fill="var(--fig-panel)" stroke="var(--fig-stroke)" strokeWidth="0.8" />
          <text x="24" y="18" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.6">Tętniczka (Pc = 35)</text>
          <text x="72" y="18" textAnchor="middle" fill="var(--fig-line)" fontSize="2.6">Żyłka (Pc = 15)</text>
          <text x="48" y="30.2" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.5">πc ≈ 25 mmHg (albuminy osocza)</text>
          {/* Strzałki filtracji i resorpcji */}
          <line x1="24" y1="36" x2="24" y2="43" stroke="var(--fig-ink)" strokeWidth="1.1" />
          <text x="24" y="47" textAnchor="middle" fill="var(--fig-stroke)" fontSize="2.3">↓ Filtracja (+10)</text>
          <line x1="72" y1="43" x2="72" y2="36" stroke="var(--fig-sub)" strokeWidth="1.1" />
          <text x="72" y="47" textAnchor="middle" fill="var(--fig-line)" fontSize="2.3">↑ Resorpcja (−8)</text>

          {/* Naczynie limfatyczne */}
          <line x1="18" y1="53" x2="82" y2="53" stroke="var(--fig-muted)" strokeWidth="1.2" strokeDasharray="3 1.5" />
          <text x="50" y="51.5" textAnchor="middle" fill="var(--fig-sub)" fontSize="2.2">Limfa odbiera nadmiar płynu (10–15%)</text>

          {/* Dolny panel: bufor wodorowęglanowy */}
          <rect x="8" y="62" width="84" height="27" rx="2.5" fill="var(--fig-surface)" stroke="var(--fig-grid)" strokeWidth="0.75" />
          <text x="50" y="69.5" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.7" fontWeight="700">Równanie Hendersona–Hasselbalcha (pH 7,35–7,45)</text>
          <text x="50" y="78.5" textAnchor="middle" fill="var(--fig-stroke)" fontSize="2.8">CO₂ (płuca) + H₂O ⇄ H₂CO₃ ⇄ H⁺ + HCO₃⁻ (nerki)</text>
          <text x="50" y="85.5" textAnchor="middle" fill="var(--fig-sub)" fontSize="2.3">Hiperwentylacja ↓CO₂ (zasadowica) • Hipowentylacja ↑CO₂ (kwasica)</text>
        </g>
      )}

      {/* 38. Diagram Hertzsprunga-Russella (H-R) */}
      {theme === "hr-diagram-stars" && (
        <g>
          {/* Osie H-R (odwrócona oś T) */}
          <line x1="12" y1="12" x2="12" y2="86" stroke="var(--fig-muted)" strokeWidth="0.7" />
          <line x1="12" y1="86" x2="92" y2="86" stroke="var(--fig-muted)" strokeWidth="0.7" />
          <text x="14" y="14" fill="var(--fig-sub)" fontSize="2.5">L/L☉ ↑</text>
          <text x="52" y="92" textAnchor="middle" fill="var(--fig-sub)" fontSize="2.5">O  B  A  F  G  K  M  (← gorętsze T)</text>

          {/* Ciąg główny */}
          <path d="M 18 18 C 34 36, 54 54, 84 80" fill="none" stroke="var(--fig-ink)" strokeWidth="3.5" opacity="0.28" strokeLinecap="round" />
          <path d="M 18 18 C 34 36, 54 54, 84 80" fill="none" stroke="var(--fig-stroke)" strokeWidth="1.0" strokeDasharray="2 1" />
          <circle cx="20" cy="20" r="3" fill="var(--fig-ink)" />
          <circle cx="50" cy="50" r="2.2" fill="var(--fig-ink)" stroke="var(--fig-muted)" strokeWidth="0.8" />
          <text x="53" y="48" fill="var(--fig-ink)" fontSize="2.5">Słońce (G2V)</text>

          {/* Czerwone olbrzymy i nadolbrzymy */}
          <ellipse cx="74" cy="34" rx="11" ry="6" fill="var(--fig-panel)" stroke="var(--fig-line)" strokeWidth="0.8" />
          <text x="74" y="34.8" textAnchor="middle" fill="var(--fig-stroke)" fontSize="2.4">Olbrzymy</text>
          <rect x="52" y="13" width="34" height="8" rx="3" fill="var(--fig-panel)" stroke="var(--fig-sub)" strokeWidth="0.6" />
          <text x="69" y="18" textAnchor="middle" fill="var(--fig-line)" fontSize="2.3">Nadolbrzymy</text>

          {/* Białe karły */}
          <ellipse cx="30" cy="76" rx="10" ry="4.5" fill="var(--fig-panel)" stroke="var(--fig-sub)" strokeWidth="0.8" />
          <text x="30" y="77" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.3">Białe karły</text>
        </g>
      )}

      {/* 39. Iloczyn rozpuszczalności Kso i wytrącanie osadu */}
      {theme === "solubility-product-kso" && (
        <g>
          {/* Kryształ soli i równowaga po lewej */}
          <rect x="8" y="20" width="38" height="62" rx="2.5" fill="var(--fig-panel)" stroke="var(--fig-line)" strokeWidth="0.8" />
          <text x="27" y="27" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.5" fontWeight="700">Osad ⇌ Jony (aq)</text>
          {/* Krystaliczny blok osadu na dnie zlewki */}
          <rect x="13" y="64" width="28" height="12" rx="1.5" fill="var(--fig-surface)" stroke="var(--fig-stroke)" strokeWidth="0.8" />
          <text x="27" y="71.2" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.3">AgCl(s), BaSO₄(s)</text>
          {/* Rozproszone jony w roztworze */}
          <circle cx="19" cy="40" r="3.4" fill="var(--fig-surface)" stroke="var(--fig-ink)" strokeWidth="0.7" />
          <text x="19" y="40.9" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.1">Ag⁺</text>
          <circle cx="34" cy="46" r="3.6" fill="var(--fig-surface)" stroke="var(--fig-stroke)" strokeWidth="0.7" />
          <text x="34" y="46.9" textAnchor="middle" fill="var(--fig-stroke)" fontSize="2.1">Cl⁻</text>
          {/* Strzałki równowagi */}
          <line x1="23" y1="62" x2="23" y2="51" stroke="var(--fig-ink)" strokeWidth="0.9" />
          <line x1="30" y1="51" x2="30" y2="62" stroke="var(--fig-sub)" strokeWidth="0.9" />

          {/* Wykres Ij vs Kso po prawej */}
          <rect x="52" y="20" width="40" height="62" rx="2.5" fill="var(--fig-surface)" stroke="var(--fig-rule)" strokeWidth="0.75" />
          <text x="72" y="27" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.5" fontWeight="700">Kryterium Iⱼ vs Kₛₒ</text>
          <rect x="56" y="34" width="32" height="13" rx="1.5" fill="var(--fig-panel)" stroke="var(--fig-stroke)" strokeWidth="0.7" />
          <text x="72" y="39.5" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.3" fontWeight="700">Iⱼ ＞ Kₛₒ → OSAD</text>
          <text x="72" y="44" textAnchor="middle" fill="var(--fig-sub)" fontSize="2">roztwór przesycony</text>
          <rect x="56" y="51" width="32" height="12" rx="1.5" fill="var(--fig-panel)" stroke="var(--fig-line)" strokeWidth="0.6" />
          <text x="72" y="57.8" textAnchor="middle" fill="var(--fig-stroke)" fontSize="2.2">Iⱼ ≤ Kₛₒ → brak osadu</text>
          <text x="72" y="71" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.2">AB: S² | AB₂: 4S³ | AB₃: 27S⁴</text>
          <text x="72" y="77" textAnchor="middle" fill="var(--fig-sub)" fontSize="2">Efekt wspólnego jonu: S↓</text>
        </g>
      )}

      {/* 40. Barwy związków Mn i Cr w reakcjach redoks oraz równowagi pH */}
      {theme === "redox-mn-cr-ph" && (
        <g>
          {/* Lewy boks startowy: MnO4- */}
          <rect x="8" y="37" width="22" height="22" rx="3" fill="var(--fig-panel)" stroke="var(--fig-ink)" strokeWidth="1" />
          <text x="19" y="46" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.8" fontWeight="700">MnO₄⁻ (+VII)</text>
          <text x="19" y="52.5" textAnchor="middle" fill="var(--fig-stroke)" fontSize="2.2">Fioletowy r-r</text>

          {/* 3 ścieżki pH dla Mn */}
          <line x1="30" y1="42" x2="48" y2="23" stroke="var(--fig-ink)" strokeWidth="0.9" />
          <line x1="30" y1="48" x2="48" y2="48" stroke="var(--fig-line)" strokeWidth="0.9" />
          <line x1="30" y1="54" x2="48" y2="73" stroke="var(--fig-sub)" strokeWidth="0.9" />

          <rect x="49" y="13" width="43" height="17" rx="2" fill="var(--fig-panel)" stroke="var(--fig-line)" strokeWidth="0.7" />
          <text x="70.5" y="20" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.4" fontWeight="700">H⁺ (+5e⁻) → Mn²⁺ (+II)</text>
          <text x="70.5" y="25.5" textAnchor="middle" fill="var(--fig-sub)" fontSize="2.1">Bezbarwny / jasnoróżowy</text>

          <rect x="49" y="39" width="43" height="17" rx="2" fill="var(--fig-panel)" stroke="var(--fig-line)" strokeWidth="0.7" />
          <text x="70.5" y="46" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.4" fontWeight="700">pH ≈ 7 (+3e⁻) → MnO₂↓ (+IV)</text>
          <text x="70.5" y="51.5" textAnchor="middle" fill="var(--fig-sub)" fontSize="2.1">Brunatny osad</text>

          <rect x="49" y="64" width="43" height="17" rx="2" fill="var(--fig-panel)" stroke="var(--fig-line)" strokeWidth="0.7" />
          <text x="70.5" y="71" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.4" fontWeight="700">stęż. OH⁻ (+1e⁻) → MnO₄²⁻ (+VI)</text>
          <text x="70.5" y="76.5" textAnchor="middle" fill="var(--fig-sub)" fontSize="2.1">Roztwór zielony</text>

          {/* Dolny pasek Chromu */}
          <rect x="8" y="86" width="84" height="9" rx="1.5" fill="var(--fig-surface)" stroke="var(--fig-grid)" strokeWidth="0.6" />
          <text x="50" y="91.8" textAnchor="middle" fill="var(--fig-stroke)" fontSize="2.2">CrO₄²⁻ (żółty) + H⁺ ⇌ Cr₂O₇²⁻ (pomar.) → redukcja do Cr³⁺ (zielony)</text>
        </g>
      )}

      {/* 41. Szlak syntez organicznych CKE */}
      {theme === "organic-synthesis-pathway" && (
        <g>
          {/* Górny ciąg główny: Alkan -> R-Br -> Alkohol I -> Aldehyd -> Kwas -> Ester */}
          <rect x="8" y="22" width="17" height="13" rx="2" fill="var(--fig-panel)" stroke="var(--fig-line)" strokeWidth="0.75" />
          <text x="16.5" y="29.8" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.4">R–H / R–Br</text>

          <line x1="25" y1="28.5" x2="33" y2="28.5" stroke="var(--fig-ink)" strokeWidth="0.9" />
          <text x="29" y="20" textAnchor="middle" fill="var(--fig-sub)" fontSize="1.9">NaOH/H₂O</text>

          <rect x="33" y="22" width="17" height="13" rx="2" fill="var(--fig-panel)" stroke="var(--fig-stroke)" strokeWidth="0.8" />
          <text x="41.5" y="29.8" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.4">R–CH₂OH</text>

          <line x1="50" y1="28.5" x2="58" y2="28.5" stroke="var(--fig-ink)" strokeWidth="0.9" />
          <text x="54" y="20" textAnchor="middle" fill="var(--fig-sub)" fontSize="1.9">CuO, T</text>

          <rect x="58" y="22" width="16" height="13" rx="2" fill="var(--fig-panel)" stroke="var(--fig-stroke)" strokeWidth="0.8" />
          <text x="66" y="29.8" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.4">R–CHO</text>

          <line x1="74" y1="28.5" x2="80" y2="28.5" stroke="var(--fig-ink)" strokeWidth="0.9" />
          <rect x="80" y="22" width="14" height="13" rx="2" fill="var(--fig-panel)" stroke="var(--fig-ink)" strokeWidth="0.9" />
          <text x="87" y="29.8" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.4">R–COOH</text>

          {/* Gałąź dolna: eliminacja i estryfikacja */}
          <line x1="16.5" y1="35" x2="16.5" y2="54" stroke="var(--fig-sub)" strokeWidth="0.9" strokeDasharray="2 1" />
          <rect x="8" y="54" width="32" height="14" rx="2" fill="var(--fig-surface)" stroke="var(--fig-line)" strokeWidth="0.7" />
          <text x="24" y="60.5" textAnchor="middle" fill="var(--fig-stroke)" fontSize="2.3">KOH / EtOH → Alken (Zajcew)</text>
          <text x="24" y="65" textAnchor="middle" fill="var(--fig-sub)" fontSize="2">+ HBr → haloalkan (Markownikow)</text>

          <line x1="87" y1="35" x2="87" y2="54" stroke="var(--fig-ink)" strokeWidth="0.9" />
          <line x1="41.5" y1="35" x2="66" y2="54" stroke="var(--fig-ink)" strokeWidth="0.9" />
          <rect x="54" y="54" width="38" height="14" rx="2" fill="var(--fig-panel)" stroke="var(--fig-ink)" strokeWidth="0.8" />
          <text x="73" y="60.5" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.4" fontWeight="700">Ester R–COO–R&apos;</text>
          <text x="73" y="65" textAnchor="middle" fill="var(--fig-sub)" fontSize="2">H⁺ (⇌) vs NaOH (zmydlanie 100%)</text>

          <text x="50" y="83" textAnchor="middle" fill="var(--fig-stroke)" fontSize="2.3">Tollens/Trommer (+): tylko R–CHO i HCOOH | Cu(OH)₂ zimno: polihydroksyalkohole</text>
        </g>
      )}

      {/* 42. Cyklizacja glukozy (Haworth α/β) i jon obojnaczy przy pI */}
      {theme === "saccharides-haworth-zwitterion" && (
        <g>
          {/* Górny panel: Pierścień piranozowy Hawortha */}
          <polygon points="18,34 32,24 54,24 64,34 54,46 32,46" fill="var(--fig-panel)" stroke="var(--fig-ink)" strokeWidth="1" />
          <circle cx="54" cy="24" r="3" fill="var(--fig-surface)" stroke="var(--fig-stroke)" strokeWidth="0.7" />
          <text x="54" y="24.9" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.2">O</text>
          <text x="68" y="34" fill="var(--fig-ink)" fontSize="2.4" fontWeight="700">C1 (anomer)</text>
          <line x1="64" y1="34" x2="64" y2="47" stroke="var(--fig-ink)" strokeWidth="0.9" />
          <text x="75" y="47" fill="var(--fig-stroke)" fontSize="2.2">α: –OH w dół</text>
          <line x1="64" y1="34" x2="64" y2="21" stroke="var(--fig-sub)" strokeWidth="0.9" strokeDasharray="1.5 1" />
          <text x="75" y="21" fill="var(--fig-sub)" fontSize="2.2">β: –OH w górę</text>
          <text x="15" y="21" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.2">C6: –CH₂OH</text>
          <line x1="18" y1="34" x2="18" y2="24" stroke="var(--fig-ink)" strokeWidth="0.9" />

          {/* Dolny panel: Aminokwas i pI */}
          <rect x="8" y="56" width="84" height="32" rx="2.5" fill="var(--fig-surface)" stroke="var(--fig-rule)" strokeWidth="0.75" />
          <text x="50" y="63" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.5" fontWeight="700">Równowaga jonowa aminokwasu względem pI</text>
          <rect x="12" y="68" width="22" height="14" rx="1.5" fill="var(--fig-panel)" stroke="var(--fig-line)" strokeWidth="0.6" />
          <text x="23" y="74.2" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.2">Kation (+)</text>
          <text x="23" y="79" textAnchor="middle" fill="var(--fig-sub)" fontSize="2">pH ＜ pI → katoda</text>

          <rect x="39" y="68" width="22" height="14" rx="1.5" fill="var(--fig-panel)" stroke="var(--fig-ink)" strokeWidth="0.9" />
          <text x="50" y="74.2" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.2" fontWeight="700">Jon obojnaczy</text>
          <text x="50" y="79" textAnchor="middle" fill="var(--fig-stroke)" fontSize="2">pH = pI (stop)</text>

          <rect x="66" y="68" width="22" height="14" rx="1.5" fill="var(--fig-panel)" stroke="var(--fig-line)" strokeWidth="0.6" />
          <text x="77" y="74.2" textAnchor="middle" fill="var(--fig-ink)" fontSize="2.2">Anion (−)</text>
          <text x="77" y="79" textAnchor="middle" fill="var(--fig-sub)" fontSize="2">pH ＞ pI → anoda</text>
        </g>
      )}

      {/* Generic fallback geometric circle */}
      {theme === "generic" && (
        <circle
          cx="50"
          cy="50"
          r="28"
          fill="var(--fig-surface)"
          stroke="var(--fig-sub)"
          strokeWidth="1"
          strokeDasharray="3 2"
        />
      )}
    </svg>
  );
}

export interface TextbookFigureCardProps {
  figure: TextbookFigure;
  onOpenAtlas?: (entityId: string, label: string) => void;
}

export function TextbookFigureCard({ figure }: TextbookFigureCardProps) {
  const reactId = useId();
  const markerId = `fig-${reactId.replace(/:/g, "")}`;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const showImage = !figure.svgSchematicSpec && Boolean(figure.imageUrl);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (lightboxOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [lightboxOpen]);

  return (
    <figure
      aria-label={figure.titlePl}
      className="my-6 overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-[0_2px_10px_rgba(15,23,42,0.04)] dark:border-[#222227] dark:bg-[#09090B] dark:text-zinc-100 dark:shadow-none"
    >
      {/* Clean Header */}
      <div className="border-b border-slate-200 bg-slate-50/70 px-4 py-3 dark:border-[#222227] dark:bg-[#09090B]">
        <h3 className="text-sm font-bold text-slate-900 dark:text-zinc-100">{figure.titlePl}</h3>
        {figure.titleLat && (
          <p className="mt-0.5 text-xs italic text-slate-500 dark:text-zinc-400">
            {figure.titleLat}
          </p>
        )}
      </div>

      {/* Dual-theme Vector Illustration Stage */}
      <div className="bg-slate-50 p-3 dark:bg-[#000000]">
        <div
          onClick={() => setLightboxOpen(true)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setLightboxOpen(true);
            }
          }}
          aria-label={`Powiększ rycinę: ${figure.titlePl}`}
          className="relative flex aspect-square sm:aspect-[16/10] min-h-[260px] w-full cursor-zoom-in items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-[#f8fafc] dark:border-[#222227] dark:bg-[#09090B]"
        >
          {showImage && figure.imageUrl ? (
            <div className="flex h-full w-full items-center justify-center bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={figure.imageUrl}
                alt={figure.titlePl}
                width={figure.width ?? 900}
                height={figure.height ?? 700}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-contain"
              />
            </div>
          ) : (
            <div className="relative mx-auto aspect-square h-full max-w-full">
              <SchematicArtwork
                theme={figure.svgSchematicSpec?.theme ?? "generic"}
                markerId={markerId}
              />
              {figure.hotspots.map((hotspot, idx) => (
                <span
                  key={hotspot.id}
                  style={{
                    left: `${hotspot.x}%`,
                    top: `${hotspot.y}%`,
                  }}
                  className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 flex size-5 items-center justify-center rounded-full border border-slate-400 bg-white/95 text-[10px] font-bold text-slate-900 shadow-sm dark:border-zinc-500 dark:bg-zinc-900/95 dark:text-zinc-100 sm:size-6 sm:text-[11px]"
                >
                  {idx + 1}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Clean Static 2-Column Numbered Legend */}
      {figure.hotspots.length > 0 && (
        <div className="grid gap-x-6 gap-y-2 border-t border-slate-200 bg-white px-4 py-3.5 dark:border-[#222227] dark:bg-[#09090B] sm:grid-cols-2">
          {figure.hotspots.map((hotspot, idx) => (
            <div
              key={hotspot.id}
              className="text-xs leading-relaxed text-slate-700 dark:text-zinc-300"
            >
              <span className="font-semibold text-slate-900 dark:text-zinc-100">
                {idx + 1}. {hotspot.labelPl}
              </span>
              {hotspot.labelLat && (
                <span className="italic text-slate-500 dark:text-zinc-400">
                  {" "}
                  ({hotspot.labelLat})
                </span>
              )}
              {hotspot.description && (
                <span className="text-slate-600 dark:text-zinc-500"> — {hotspot.description}</span>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Caption & Attribution Footer */}
      <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50/70 px-4 py-2.5 text-[11px] text-slate-600 dark:border-[#222227] dark:bg-[#09090B] dark:text-zinc-400">
        <span>{figure.caption}</span>
        {figure.licenseAttribution && (
          <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 font-mono text-[10px] text-slate-600 dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-400">
            {figure.licenseAttribution}
          </span>
        )}
      </figcaption>

      {/* Native Baseline <dialog> Lightbox */}
      <dialog
        ref={dialogRef}
        aria-label={`Powiększenie: ${figure.titlePl}`}
        onClose={() => setLightboxOpen(false)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setLightboxOpen(false);
        }}
        className="m-auto max-h-[92vh] w-[min(92vw,1000px)] overflow-auto rounded-2xl border border-slate-200 bg-white p-4 text-slate-900 shadow-2xl backdrop:bg-black/85 backdrop:backdrop-blur-sm dark:border-[#222227] dark:bg-[#09090B] dark:text-zinc-100"
      >
        <div className="mb-3 flex items-center justify-between gap-2 border-b border-slate-200 pb-2 dark:border-[#222227]">
          <span className="text-sm font-bold text-slate-900 dark:text-zinc-100">
            {figure.titlePl}
          </span>
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            className="focus-ring inline-flex min-h-[34px] items-center gap-1 rounded-full border border-slate-300 bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-800 hover:bg-slate-200 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            <X className="size-3.5" aria-hidden="true" />
            Zamknij (Esc)
          </button>
        </div>

        <div className="relative flex aspect-square sm:aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-[#f8fafc] dark:border-[#222227] dark:bg-[#09090B]">
          {showImage && figure.imageUrl ? (
            <div className="flex h-full w-full items-center justify-center bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={figure.imageUrl}
                alt={figure.titlePl}
                width={figure.width ?? 1000}
                height={figure.height ?? 750}
                decoding="async"
                className="h-full w-full object-contain"
              />
            </div>
          ) : (
            <div className="relative mx-auto aspect-square h-full max-w-full">
              <SchematicArtwork
                theme={figure.svgSchematicSpec?.theme ?? "generic"}
                markerId={`${markerId}-dialog`}
              />
            </div>
          )}
        </div>
      </dialog>
    </figure>
  );
}
