"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Crosshair,
  Eye,
  EyeOff,
  Focus,
  Hand,
  Info,
  Layers,
  Layers3,
  MapPin,
  Pause,
  RotateCcw,
  RotateCw,
  Scissors,
  Search,
  Shuffle,
  SlidersHorizontal,
  Sparkles,
  Tag,
  Undo2,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

import type { Atlas, AtlasConcept, SystemId } from "@/server/models";
import { getAtlas } from "@/services/atlasService";
import {
  ALL_ANATOMICAL_ENTITIES,
  getAnatomicalEntity,
  type AnatomicalSubPin,
} from "@/data/anatomy-entities";
import { useTheme } from "@/hooks/useTheme";
import {
  useI18n,
  translateAnatomyName,
  anatomySearchHaystack,
  foldAnatomySearchText,
} from "@/i18n";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import {
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
  ComboboxEmpty,
} from "@/components/ui/combobox";
import AnatomyScene from "./AnatomyScene";
import {
  DEFAULT_VISIBLE,
  REGION_PRESETS,
  SYSTEMS,
  explanation,
  hasOrganExplanation,
  splitAnatomyCardLabel,
  type RegionId,
  type SceneState,
  type View,
} from "./anatomy";

const initial: SceneState = {
  explode: 0,
  peelDepth: 0,
  peeled: [],
  xray: false,
  opacity: 1,
  showPins: true,
  activePinId: null,
  clipping: { enabled: false, x: 1, y: 1, z: 1 },
  szpilkiMode: false,
  pinFocusTrigger: 0,
  mode: "inspect",
  region: "whole",
  focusTrigger: 0,
  zoomTrigger: 0,
  zoomStep: 1,
  orbitTrigger: 0,
  orbitAzimuth: 0,
  orbitPolar: 0,
  visible: DEFAULT_VISIBLE,
  selected: [],
  isolate: false,
  view: "three-quarter",
  rotate: false,
  reset: 0,
};

/** Structures offered before the visitor has typed. Dataset names are English. */
const SUGGESTED = [
  "heart",
  "brain",
  "liver",
  "stomach",
  "spleen",
  "pancreas",
  "urinary bladder",
  "trachea",
  "diaphragm",
];

const ORGAN_PRESET: SystemId[] = [
  "cardiac",
  "respiratory",
  "digestive",
  "urinary",
  "endocrine",
  "reproductive",
];

const MUSCLE_SKELETON_PRESET: SystemId[] = [
  "skeletal",
  "muscular",
  "connective",
];

const NEUROVASCULAR_PRESET: SystemId[] = [
  "skeletal",
  "cardiac",
  "arterial",
  "venous",
  "nervous",
  "lymphatic",
];

export interface AtlasExplorerProps {
  /** Leaves the immersive view and returns to the landing poster. */
  onExit?: () => void;
  /**
   * BodyParts3D name to open focused on, e.g. "heart".
   */
  focusName?: string;
  /**
   * Running inside another panel rather than full screen.
   */
  embedded?: boolean;
}

export default function AtlasExplorer({
  onExit,
  focusName,
  embedded = false,
}: AtlasExplorerProps) {
  const detailTitle = useRef<HTMLHeadingElement>(null);
  const { dark } = useTheme();
  const { t, n, plural, locale } = useI18n();
  const isPl = locale === "pl";

  const [atlas, setAtlas] = useState<Atlas | null>(null);
  const [state, setState] = useState(initial);
  const [sliderMode, setSliderMode] = useState<"peel" | "explode" | "opacity">("peel");
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  const [panel, setPanel] = useState<"layers" | "search" | null>(null);
  const [details, setDetails] = useState(false);
  const [about, setAbout] = useState(false);
  const [query, setQuery] = useState("");
  const [chosen, setChosen] = useState<AtlasConcept | null>(null);
  const [clippingOpen, setClippingOpen] = useState(false);
  const [mobileToolsOpen, setMobileToolsOpen] = useState(false);
  const [mobileInspectorExpanded, setMobileInspectorExpanded] = useState(false);
  const [szpilkiRevealed, setSzpilkiRevealed] = useState(false);
  const [szpilkiAnswer, setSzpilkiAnswer] = useState("");
  const [szpilkiStats, setSzpilkiStats] = useState({ correct: 0, total: 0 });

  const catalogueError = t.atlas.errorCatalogue;
  useEffect(() => {
    const abort = new AbortController();
    setProgress(0);
    setError("");
    getAtlas({ signal: abort.signal })
      .then(setAtlas)
      .catch((e: Error) => {
        if (e.name !== "AbortError") setError(e.message || catalogueError);
      });
    return () => abort.abort();
  }, [catalogueError]);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (e.key === "/") {
        e.preventDefault();
        setPanel("search");
        setDetails(false);
      } else if (e.key === "Escape" && onExit) {
        onExit();
      } else if (e.key === "x" || e.key === "X") {
        setState((s) => ({ ...s, xray: !s.xray }));
      } else if (e.key === "p" || e.key === "P") {
        setState((s) => ({
          ...s,
          mode: s.mode === "peel" ? "inspect" : "peel",
        }));
      } else if ((e.key === "z" || e.key === "Z") && (e.ctrlKey || e.metaKey)) {
        setState((s) => ({
          ...s,
          peeled: (s.peeled ?? []).slice(0, -1),
        }));
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [onExit]);

  const parts = useMemo(
    () => new Map(atlas?.parts.map((p) => [p.id, p])),
    [atlas],
  );
  const counts = useMemo(
    () =>
      Object.fromEntries(
        SYSTEMS.map((s) => [
          s.id,
          atlas?.parts.filter((p) => p.system === s.id).length ?? 0,
        ]),
      ),
    [atlas],
  );
  const activeSystems = SYSTEMS.filter((s) => counts[s.id] > 0);

  const selectedParts = state.selected
    .map((id) => parts.get(id))
    .filter((p) => !!p);
  const selected = selectedParts[0];
  const system = SYSTEMS.find((s) => s.id === selected?.system);
  const peeledList = state.peeled ?? [];

  const activeEntity = useMemo(
    () => getAnatomicalEntity(chosen?.name ?? selected?.name ?? focusName),
    [chosen?.name, selected?.name, focusName],
  );
  const activePins = activeEntity?.pins ?? [];
  const activePin: AnatomicalSubPin | null = useMemo(
    () =>
      activePins.find((p) => p.id === state.activePinId) ??
      activePins[0] ??
      null,
    [activePins, state.activePinId],
  );
  const visibleCount =
    atlas?.parts.filter((p) =>
      state.isolate
        ? state.selected.includes(p.id)
        : !peeledList.includes(p.id) &&
          (state.visible.includes(p.system) || state.selected.includes(p.id)),
    ).length ?? 0;

  const results = useMemo(() => {
    if (!atlas) return [];
    const term = foldAnatomySearchText(query);
    if (!term) {
      return SUGGESTED.map((name) =>
        atlas.concepts.find((c) => c.name.toLowerCase() === name),
      ).filter((x): x is AtlasConcept => !!x);
    }
    return atlas.concepts
      .map((c) => {
        const haystack = foldAnatomySearchText(anatomySearchHaystack(c.name, locale));
        const idHit = c.id.toLowerCase().includes(term);
        if (!haystack.includes(term) && !idHit) return null;
        const primary = foldAnatomySearchText(translateAnatomyName(c.name, locale));
        const eng = foldAnatomySearchText(c.name);
        let rank = 3;
        if (primary.startsWith(term)) rank = 0;
        else if (
          primary.includes(` ${term}`) ||
          primary.includes(`(${term}`)
        ) {
          rank = 1;
        } else if (eng.startsWith(term)) {
          rank = 2;
        }
        return { c, rank, len: primary.length };
      })
      .filter((x): x is { c: AtlasConcept; rank: number; len: number } => x !== null)
      .sort((a, b) => a.rank - b.rank || a.len - b.len || a.c.name.length - b.c.name.length)
      .slice(0, 80)
      .map((x) => x.c);
  }, [atlas, query, locale]);

  const sceneLabels = useMemo(
    () => ({
      formatPartName: (name: string) => translateAnatomyName(name, locale),
      sceneAria: t.atlas.sceneAria,
      errorWebgl: t.atlas.errorWebgl,
      errorContextLost: t.atlas.errorContextLost,
      errorFile: t.atlas.errorFile,
      errorIncomplete: t.atlas.errorIncomplete,
      errorGeometry: t.atlas.errorGeometry,
      errorGeneric: t.atlas.errorGeneric,
    }),
    [t, locale],
  );

  const revealSystemsAndUnpeel = (s: SceneState, partIds: string[]) => {
    const partSystems = partIds
      .map((id) => parts.get(id)?.system)
      .filter((sys): sys is SystemId => !!sys);
    const idSet = new Set(partIds);
    return {
      visible: Array.from(new Set([...s.visible, ...partSystems])),
      peeled: (s.peeled ?? []).filter((id) => !idSet.has(id)),
    };
  };

  const choose = (c: AtlasConcept) => {
    const ent = getAnatomicalEntity(c.name);
    setChosen(c);
    setSzpilkiRevealed(false);
    setSzpilkiAnswer("");
    setMobileToolsOpen(false);
    setMobileInspectorExpanded(false);
    setState((s) => ({
      ...s,
      ...revealSystemsAndUnpeel(s, c.elements),
      selected: c.elements,
      activePinId: ent?.pins[0]?.id ?? null,
      isolate: false,
      rotate: false,
      focusTrigger: (s.focusTrigger ?? 0) + 1,
    }));
    if (!embedded) setDetails(true);
    setPanel(null);
  };

  useEffect(() => {
    if (!atlas || !focusName) return;
    const wanted = focusName.trim().toLowerCase();
    const concept =
      atlas.concepts.find((c) => c.name.toLowerCase() === wanted) ??
      atlas.parts.find((p) => p.name.toLowerCase() === wanted);
    if (!concept) return;

    const ent = getAnatomicalEntity(concept.name);
    const elements = "elements" in concept ? concept.elements : [concept.id];
    const elemSet = new Set(elements);
    const neededSystems = atlas.parts
      .filter((p) => elemSet.has(p.id))
      .map((p) => p.system);
    setChosen({ id: concept.id, name: concept.name, elements });
    setState((s) => ({
      ...s,
      visible: Array.from(new Set([...s.visible, ...neededSystems])),
      peeled: (s.peeled ?? []).filter((id) => !elemSet.has(id)),
      selected: elements,
      activePinId: ent?.pins[0]?.id ?? null,
      showPins: true,
      isolate: true,
      rotate: false,
      focusTrigger: (s.focusTrigger ?? 0) + 1,
    }));
    if (!embedded) setDetails(true);
  }, [atlas, focusName, embedded]);

  const choosePart = (id: string) => {
    const p = parts.get(id);
    if (!p) return;
    const ent = getAnatomicalEntity(p.name);
    setChosen({ id: p.conceptId, name: p.name, elements: [id] });
    setSzpilkiRevealed(false);
    setMobileToolsOpen(false);
    setMobileInspectorExpanded(false);
    setState((s) => ({
      ...s,
      ...revealSystemsAndUnpeel(s, [id]),
      selected: [id],
      activePinId: ent?.pins[0]?.id ?? null,
      isolate: false,
      rotate: false,
    }));
    if (!embedded) setDetails(true);
    setPanel(null);
  };

  const selectPin = (pin: AnatomicalSubPin) => {
    setSzpilkiRevealed(false);
    setState((s) => ({
      ...s,
      activePinId: pin.id,
      showPins: true,
      pinFocusTrigger: (s.pinFocusTrigger ?? 0) + 1,
    }));
    if (!state.szpilkiMode) {
      setDetails(true);
    }
  };

  const pickNextSzpilkiPin = () => {
    if (!atlas) return;
    setSzpilkiRevealed(false);
    setSzpilkiAnswer("");

    // Use currently selected entity if it has pins; otherwise pick a rich entity in atlas
    if (activeEntity && activeEntity.pins.length > 0 && state.selected.length > 0) {
      const otherPins = activeEntity.pins.filter((p) => p.id !== state.activePinId);
      const nextPin =
        otherPins[Math.floor(Math.random() * otherPins.length)] ??
        activeEntity.pins[0];
      setState((s) => ({
        ...s,
        szpilkiMode: true,
        showPins: true,
        activePinId: nextPin.id,
        pinFocusTrigger: (s.pinFocusTrigger ?? 0) + 1,
      }));
      return;
    }

    const candidates = Object.values(ALL_ANATOMICAL_ENTITIES).filter((ent) =>
      ent.pins.length > 0 &&
      atlas.concepts.some((c) => c.name.toLowerCase() === ent.meshId.toLowerCase()),
    );
    const chosenEntity =
      candidates[Math.floor(Math.random() * candidates.length)] ??
      ALL_ANATOMICAL_ENTITIES.heart;
    const concept = atlas.concepts.find(
      (c) => c.name.toLowerCase() === chosenEntity.meshId.toLowerCase(),
    );
    if (!concept) return;
    const randomPin =
      chosenEntity.pins[Math.floor(Math.random() * chosenEntity.pins.length)];
    setChosen(concept);
    setState((s) => ({
      ...s,
      ...revealSystemsAndUnpeel(s, concept.elements),
      selected: concept.elements,
      isolate: true,
      explode: 0,
      rotate: false,
      szpilkiMode: true,
      showPins: true,
      activePinId: randomPin.id,
      pinFocusTrigger: (s.pinFocusTrigger ?? 0) + 1,
    }));
    setDetails(false);
  };

  const toggleSzpilkiMode = () => {
    if (state.szpilkiMode) {
      setState((s) => ({ ...s, szpilkiMode: false }));
      setSzpilkiRevealed(false);
    } else {
      pickNextSzpilkiPin();
    }
  };

  const updateClippingAxis = (axis: "x" | "y" | "z", pct: number) => {
    const val = Math.max(-1, Math.min(1, pct / 100));
    setState((s) => ({
      ...s,
      clipping: {
        enabled: true,
        x: axis === "x" ? val : (s.clipping?.x ?? 1),
        y: axis === "y" ? val : (s.clipping?.y ?? 1),
        z: axis === "z" ? val : (s.clipping?.z ?? 1),
      },
    }));
  };

  const resetClipping = () => {
    setState((s) => ({
      ...s,
      clipping: { enabled: false, x: 1, y: 1, z: 1 },
    }));
  };

  /**
   * Peels a clicked structure away (dissection mode) and selects the deeper
   * neighbor if needed.
   */
  const peelPart = (id: string) => {
    setState((s) => {
      const currentPeeled = s.peeled ?? [];
      if (currentPeeled.includes(id)) return s;
      return {
        ...s,
        peeled: [...currentPeeled, id],
        selected: s.selected.filter((x) => x !== id),
      };
    });
  };

  /**
   * Peels the currently selected structure(s) AND automatically reveals/selects
   * the structure lying directly deeper underneath its 3D bounding box.
   */
  const peelSelectedAndRevealDeeper = () => {
    if (!atlas || state.selected.length === 0) return;
    const selectedIds = new Set(state.selected);
    const currentPeeled = new Set(state.peeled ?? []);
    const visibleSys = new Set(state.visible);

    // Compute union bounding box of currently selected parts
    let minX = Infinity,
      minY = Infinity,
      minZ = Infinity;
    let maxX = -Infinity,
      maxY = -Infinity,
      maxZ = -Infinity;
    selectedParts.forEach((p) => {
      minX = Math.min(minX, p.bounds[0][0]);
      minY = Math.min(minY, p.bounds[0][1]);
      minZ = Math.min(minZ, p.bounds[0][2]);
      maxX = Math.max(maxX, p.bounds[1][0]);
      maxY = Math.max(maxY, p.bounds[1][1]);
      maxZ = Math.max(maxZ, p.bounds[1][2]);
    });
    const cx = (minX + maxX) * 0.5;
    const cy = (minY + maxY) * 0.5;
    const cz = (minZ + maxZ) * 0.5;

    // Find the closest non-peeled, visible part overlapping/underneath the peeled structure
    let bestPart: Atlas["parts"][number] | null = null;
    let bestScore = Infinity;
    for (const p of atlas.parts) {
      if (
        selectedIds.has(p.id) ||
        currentPeeled.has(p.id) ||
        !visibleSys.has(p.system) ||
        p.system === "integumentary"
      ) {
        continue;
      }
      const px = (p.bounds[0][0] + p.bounds[1][0]) * 0.5;
      const py = (p.bounds[0][1] + p.bounds[1][1]) * 0.5;
      const pz = (p.bounds[0][2] + p.bounds[1][2]) * 0.5;
      const dist = Math.hypot(px - cx, py - cy, pz - cz);
      if (dist < bestScore) {
        bestScore = dist;
        bestPart = p;
      }
    }

    const nextPeeled = [
      ...(state.peeled ?? []),
      ...state.selected.filter((id) => !(state.peeled ?? []).includes(id)),
    ];

    if (bestPart && bestScore < 0.22) {
      setChosen({
        id: bestPart.conceptId,
        name: bestPart.name,
        elements: [bestPart.id],
      });
      setState((s) => ({
        ...s,
        peeled: nextPeeled,
        selected: [bestPart.id],
        isolate: false,
      }));
    } else {
      setState((s) => ({
        ...s,
        peeled: nextPeeled,
        selected: [],
        isolate: false,
      }));
      setDetails(false);
    }
  };

  /**
   * Peels away superficial overlying layers (skin, fascia, outer muscles) that
   * overlap the currently selected structure's 3D bounding box so the target
   * structure and its deep bed are clearly exposed.
   */
  const peelOverlyingAroundSelected = () => {
    if (!atlas || selectedParts.length === 0) return;
    const selectedIds = new Set(state.selected);
    let minX = Infinity,
      minY = Infinity,
      minZ = Infinity;
    let maxX = -Infinity,
      maxY = -Infinity,
      maxZ = -Infinity;
    selectedParts.forEach((p) => {
      minX = Math.min(minX, p.bounds[0][0] - 0.03);
      minY = Math.min(minY, p.bounds[0][1] - 0.03);
      minZ = Math.min(minZ, p.bounds[0][2] - 0.03);
      maxX = Math.max(maxX, p.bounds[1][0] + 0.03);
      maxY = Math.max(maxY, p.bounds[1][1] + 0.03);
      maxZ = Math.max(maxZ, p.bounds[1][2] + 0.03);
    });
    const selRad = Math.hypot(
      (minX + maxX) * 0.5,
      (minZ + maxZ) * 0.5,
    );

    const overlyingIds: string[] = [];
    for (const p of atlas.parts) {
      if (selectedIds.has(p.id) || p.system === "skeletal") continue;
      const overlapsBox =
        p.bounds[1][0] >= minX &&
        p.bounds[0][0] <= maxX &&
        p.bounds[1][1] >= minY &&
        p.bounds[0][1] <= maxY &&
        p.bounds[1][2] >= minZ &&
        p.bounds[0][2] <= maxZ;
      if (!overlapsBox) continue;
      const px = (p.bounds[0][0] + p.bounds[1][0]) * 0.5;
      const pz = (p.bounds[0][2] + p.bounds[1][2]) * 0.5;
      const partRad = Math.hypot(px, pz);
      if (
        p.system === "integumentary" ||
        p.system === "connective" ||
        (p.system === "muscular" && partRad >= selRad - 0.015)
      ) {
        overlyingIds.push(p.id);
      }
    }

    if (overlyingIds.length > 0) {
      setState((s) => {
        const merged = new Set([...(s.peeled ?? []), ...overlyingIds]);
        return {
          ...s,
          peeled: Array.from(merged),
          focusTrigger: (s.focusTrigger ?? 0) + 1,
        };
      });
    } else {
      // Fallback: enable X-Ray ghosting and focus camera if no outer muscles overlap
      setState((s) => ({
        ...s,
        xray: true,
        focusTrigger: (s.focusTrigger ?? 0) + 1,
      }));
    }
  };

  const toggle = (id: SystemId) => {
    setDetails(false);
    setState((s) => ({
      ...s,
      selected: [],
      isolate: false,
      visible: s.visible.includes(id)
        ? s.visible.filter((x) => x !== id)
        : [...s.visible, id],
    }));
  };

  const selectRegion = (region: RegionId) => {
    setState((s) => ({
      ...s,
      region,
      isolate: false,
      explode: 0,
      rotate: false,
      view: region === "spine" ? "back" : s.view,
      reset: s.reset + 1,
    }));
  };

  const hideSelected = () => {
    if (state.selected.length === 0) return;
    setState((s) => {
      const selSet = new Set(s.selected);
      return {
        ...s,
        peeled: Array.from(new Set([...(s.peeled ?? []), ...s.selected])),
        selected: s.selected.filter((id) => !selSet.has(id)),
        isolate: false,
      };
    });
    setDetails(false);
  };

  const showAllStructures = () => {
    setState((s) => ({
      ...s,
      peeled: [],
      peelDepth: 0,
      isolate: false,
      visible: Array.from(new Set(SYSTEMS.map((sys) => sys.id))),
    }));
  };

  const reset = () => {
    setState((s) => ({
      ...initial,
      visible: DEFAULT_VISIBLE,
      reset: s.reset + 1,
    }));
    setChosen(null);
    setDetails(false);
    setPanel(null);
    setClippingOpen(false);
    setMobileToolsOpen(false);
    setMobileInspectorExpanded(false);
    setQuery("");
    setSzpilkiRevealed(false);
    setSzpilkiAnswer("");
  };

  const openPanel = (next: "layers" | "search") => {
    setDetails(false);
    setMobileToolsOpen(false);
    setPanel((p) => (p === next ? null : next));
  };

  const viewTitles = [
    t.atlas.viewThreeQuarter,
    t.atlas.viewFront,
    t.atlas.viewSide,
    t.atlas.viewBack,
    t.atlas.viewTop,
  ];

  const activeRegion = state.region ?? "whole";
  const peelDepthPct = Math.round((state.peelDepth ?? 0) * 100);
  const explodePct = Math.round(state.explode * 100);
  const opacityPct = Math.round((state.opacity ?? 1) * 100);
  const cardLabel = chosen
    ? splitAnatomyCardLabel(
        chosen.name,
        translateAnatomyName(chosen.name, locale),
        locale,
        activeEntity?.nameLat,
      )
    : null;

  return (
    <div className="atlas-studio">
      {atlas && (
        <AnatomyScene
          atlas={atlas}
          dark={dark}
          labels={sceneLabels}
          pins={activePins}
          state={{
            ...state,
            inspectorOpen: details && selectedParts.length > 0,
            inspectorExpanded: mobileInspectorExpanded,
          }}
          onSelect={choosePart}
          onPeelPart={peelPart}
          onSelectPin={selectPin}
          onProgress={(p) => {
            setProgress(p);
            if (p === 100) setError("");
          }}
          onError={setError}
        />
      )}
      <div className="atlas-vignette" />

      <div className="atlas-hud-top">
        <div className="atlas-hud-top__row1">
          <header className="atlas-identity">
            <div className="atlas-eyebrow">
              <span className="atlas-status-dot" /> <span>{t.atlas.eyebrow}</span>
            </div>
            <h1>
              <span className="atlas-status-dot atlas-identity__mobile-dot" aria-hidden="true" />
              <span>{t.nav.atlas}</span>
              <Badge variant="outline" className="atlas-edition">
                3D HD
              </Badge>
            </h1>
            <div className="atlas-identity-meta">
              {atlas ? n(atlas.parts.length) : n(2234)} {t.atlas.structures}{" "}
              <span>·</span> BodyParts3D
            </div>
          </header>

          <nav className="atlas-top-actions" aria-label={t.atlas.panelsLabel}>
            <Button
              variant="ghost"
              className={`atlas-desktop-tool ${state.showPins !== false ? "active" : ""}`}
              onClick={() =>
                setState((s) => ({ ...s, showPins: s.showPins === false }))
              }
              title={isPl ? "Pokaż/ukryj podpisy 3D struktur" : "Toggle 3D callout pins"}
            >
              <Tag size={15} />
              <span>
                {isPl
                  ? `Podpisy 3D: ${state.showPins !== false ? "WŁ" : "WYŁ"}`
                  : `Pins 3D: ${state.showPins !== false ? "ON" : "OFF"}`}
              </span>
            </Button>
            <Button
              variant="ghost"
              className={`atlas-desktop-tool ${state.mode === "peel" ? "active atlas-mode-peel-btn" : ""}`}
              onClick={() =>
                setState((s) => ({
                  ...s,
                  mode: s.mode === "peel" ? "inspect" : "peel",
                }))
              }
              title={
                isPl
                  ? "Tryb Sekcji (Skalpel): Kliknij w dowolny mięsień lub tkankę, aby odsłonić głębszą warstwę [P]"
                  : "Dissection Mode: Click any muscle or tissue to peel it away and reveal deeper layers [P]"
              }
            >
              <Scissors size={16} />
              <span>{isPl ? "Tryb odsłaniania" : "Peel Mode"}</span>
              <kbd>P</kbd>
            </Button>
            <Button
              variant="ghost"
              className={`atlas-desktop-tool ${state.xray ? "active atlas-mode-xray-btn" : ""}`}
              onClick={() => setState((s) => ({ ...s, xray: !s.xray }))}
              title={
                isPl
                  ? "Prześwietlenie X-Ray: Otaczające warstwy stają się półprzezroczyste [X]"
                  : "X-Ray Ghosting: Surrounding layers become translucent [X]"
              }
            >
              <Eye size={16} />
              <span>{isPl ? "Tryb X-Ray" : "X-Ray"}</span>
              <kbd>X</kbd>
            </Button>
            <Button
              variant="ghost"
              className={`atlas-desktop-tool ${clippingOpen || state.clipping?.enabled ? "active" : ""}`}
              onClick={() => {
                setClippingOpen((o) => !o);
                setState((s) => ({
                  ...s,
                  clipping: {
                    enabled: !clippingOpen || Boolean(s.clipping?.enabled),
                    x: s.clipping?.x ?? 1,
                    y: s.clipping?.y ?? 1,
                    z: s.clipping?.z ?? 1,
                  },
                }));
              }}
              title={isPl ? "Przekroje anatomiczne X/Y/Z w czasie rzeczywistym" : "Real-time X/Y/Z Clipping Planes"}
            >
              <SlidersHorizontal size={15} />
              <span>{isPl ? "Przekroje X/Y/Z" : "Slice X/Y/Z"}</span>
            </Button>
            <Button
              variant="ghost"
              className={`atlas-desktop-tool ${state.szpilkiMode ? "active atlas-mode-szpilki-btn" : ""}`}
              onClick={toggleSzpilkiMode}
              title={isPl ? "Egzamin Praktyczny: Tryb Szpilek (nazwij strukturę po łacinie i polsku)" : "Practical Pin Exam Mode"}
            >
              <MapPin size={15} />
              <span>{isPl ? "Tryb Szpilek (Egzamin)" : "Pin Exam"}</span>
            </Button>

            <Button
              variant="ghost"
              className={`atlas-search-trigger ${panel === "search" ? "active" : ""}`}
              onClick={() => openPanel("search")}
              aria-label={t.atlas.findStructureAria}
            >
              <Search size={16} />
              <span className="atlas-search-trigger__label">
                {isPl ? "Szukaj" : t.atlas.findStructure}
              </span>
              <kbd>/</kbd>
            </Button>

            <Button
              variant="ghost"
              className={`atlas-mobile-tools-btn ${mobileToolsOpen ? "active" : ""}`}
              aria-expanded={mobileToolsOpen}
              aria-label={isPl ? "Narzędzia sekcji i widoku" : "Dissection & view tools"}
              onClick={() => {
                setPanel(null);
                setMobileToolsOpen((o) => !o);
              }}
            >
              <SlidersHorizontal size={15} />
              <span>{isPl ? "Narzędzia" : "Tools"}</span>
            </Button>

            {!embedded && (
              <Link href="/theory" className="atlas-theory-link atlas-desktop-tool focus-ring">
                <BookOpen size={18} />
                <span>{t.nav.textbook}</span>
              </Link>
            )}
            <Button
              variant="ghost"
              className="atlas-icon-button"
              aria-label={t.atlas.about}
              onClick={() => {
                setDetails(false);
                setPanel(null);
                setMobileToolsOpen(false);
                setAbout(true);
              }}
            >
              <Info size={17} />
            </Button>
            {onExit && (
              <Button
                variant="ghost"
                className="atlas-icon-button"
                aria-label={t.atlas.close}
                onClick={onExit}
              >
                <X size={17} />
              </Button>
            )}
          </nav>
        </div>

        {/* Collapsible Secondary Tools Drawer on <1100px (Mobile & 150% Desktop Zoom) */}
        {mobileToolsOpen && (
          <div className="atlas-mobile-tools-popover atlas-glass">
            <button
              type="button"
              className={`atlas-dissect-btn ${state.showPins !== false ? "active" : ""}`}
              onClick={() => {
                setState((s) => ({ ...s, showPins: s.showPins === false }));
                setMobileToolsOpen(false);
              }}
            >
              <Tag size={14} />
              <span>{isPl ? `Podpisy 3D (${state.showPins !== false ? "WŁ" : "WYŁ"})` : "3D Pins"}</span>
            </button>
            <button
              type="button"
              className={`atlas-dissect-btn ${state.mode === "peel" ? "active" : ""}`}
              onClick={() => {
                setState((s) => ({
                  ...s,
                  mode: s.mode === "peel" ? "inspect" : "peel",
                }));
                setMobileToolsOpen(false);
              }}
            >
              <Scissors size={14} />
              <span>{isPl ? "Tryb odsłaniania" : "Peel Mode"}</span>
            </button>
            <button
              type="button"
              className={`atlas-dissect-btn ${state.xray ? "active" : ""}`}
              onClick={() => {
                setState((s) => ({ ...s, xray: !s.xray }));
                setMobileToolsOpen(false);
              }}
            >
              <Eye size={14} />
              <span>{isPl ? "Tryb X-Ray" : "X-Ray"}</span>
            </button>
            <button
              type="button"
              className={`atlas-dissect-btn ${clippingOpen || state.clipping?.enabled ? "active" : ""}`}
              onClick={() => {
                setClippingOpen((o) => !o);
                setState((s) => ({
                  ...s,
                  clipping: {
                    enabled: !clippingOpen || Boolean(s.clipping?.enabled),
                    x: s.clipping?.x ?? 1,
                    y: s.clipping?.y ?? 1,
                    z: s.clipping?.z ?? 1,
                  },
                }));
                setMobileToolsOpen(false);
              }}
            >
              <SlidersHorizontal size={14} />
              <span>{isPl ? "Przekroje X/Y/Z" : "Slice X/Y/Z"}</span>
            </button>
            <button
              type="button"
              className={`atlas-dissect-btn ${state.szpilkiMode ? "active" : ""}`}
              onClick={() => {
                toggleSzpilkiMode();
                setMobileToolsOpen(false);
              }}
            >
              <MapPin size={14} />
              <span>{isPl ? "Tryb Szpilek" : "Pin Exam"}</span>
            </button>
            {!embedded && (
              <Link
                href="/theory"
                className="atlas-dissect-btn focus-ring"
                onClick={() => setMobileToolsOpen(false)}
              >
                <BookOpen size={14} />
                <span>{t.nav.textbook}</span>
              </Link>
            )}
          </div>
        )}

        {/* Row 2: Dedicated Horizontally Scrollable Body-Region Zoom Pills */}
        <nav
          className="atlas-region-bar atlas-glass"
          aria-label={isPl ? "Zbliżenia regionalne" : "Regional camera views"}
        >
          <span className="atlas-region-bar__label">
            <Crosshair size={13} />
            <span>{isPl ? "Zbliżenie:" : "Focus:"}</span>
          </span>
          <div className="atlas-region-bar__scroll">
            {REGION_PRESETS.map((r) => {
              const active = activeRegion === r.id && !state.isolate;
              return (
                <button
                  key={r.id}
                  type="button"
                  className={`atlas-region-pill ${active ? "active" : ""}`}
                  onClick={() => selectRegion(r.id)}
                  title={isPl ? r.labelPl : r.labelEn}
                >
                  {r.id === "hand" && <Hand size={12} />}
                  <span>{isPl ? r.shortPl : r.shortEn}</span>
                </button>
              );
            })}
          </div>
        </nav>
      </div>

      {/* Collapsible 3-Axis Anatomical Clipping Planes Bar */}
      {clippingOpen && (
        <section
          className="atlas-clipping-panel atlas-glass"
          aria-label={isPl ? "Przekroje anatomiczne 3D" : "3D Clipping Planes"}
        >
          <div className="atlas-clipping-head">
            <strong>{isPl ? "Przekroje anatomiczne X / Y / Z" : "Anatomical Slices"}</strong>
            <button type="button" onClick={resetClipping} className="atlas-clipping-reset">
              {isPl ? "Reset przekrojów" : "Reset"}
            </button>
          </div>
          <div className="atlas-clipping-sliders">
            <label className="atlas-clipping-row">
              <span>{isPl ? "Przekrój strzałkowy X" : "Sagittal X"} ({Math.round((state.clipping?.x ?? 1) * 100)}%)</span>
              <Slider
                aria-label="Przekrój strzałkowy X"
                min={-100}
                max={100}
                step={2}
                value={[Math.round((state.clipping?.x ?? 1) * 100)]}
                onValueChange={(v) => updateClippingAxis("x", Array.isArray(v) ? v[0] : v)}
              />
            </label>
            <label className="atlas-clipping-row">
              <span>{isPl ? "Przekrój czołowy Y" : "Coronal Y"} ({Math.round((state.clipping?.y ?? 1) * 100)}%)</span>
              <Slider
                aria-label="Przekrój czołowy Y"
                min={-100}
                max={100}
                step={2}
                value={[Math.round((state.clipping?.y ?? 1) * 100)]}
                onValueChange={(v) => updateClippingAxis("y", Array.isArray(v) ? v[0] : v)}
              />
            </label>
            <label className="atlas-clipping-row">
              <span>{isPl ? "Przekrój poprzeczny Z" : "Transverse Z"} ({Math.round((state.clipping?.z ?? 1) * 100)}%)</span>
              <Slider
                aria-label="Przekrój poprzeczny Z"
                min={-100}
                max={100}
                step={2}
                value={[Math.round((state.clipping?.z ?? 1) * 100)]}
                onValueChange={(v) => updateClippingAxis("z", Array.isArray(v) ? v[0] : v)}
              />
            </label>
          </div>
        </section>
      )}

      {/* Practical Exam Mode ("Tryb Szpilek") Overlay Card */}
      {state.szpilkiMode && activePin && (
        <section
          className="atlas-szpilki-card atlas-glass"
          aria-label="Egzamin Praktyczny — Szpilki Anatomiczne"
        >
          <div className="atlas-szpilki-header">
            <span className="atlas-szpilki-badge">Egzamin Praktyczny — Szpilka</span>
            {szpilkiStats.total > 0 && (
              <span className="atlas-szpilki-score">
                Wynik: {szpilkiStats.correct}/{szpilkiStats.total}
              </span>
            )}
          </div>
          <p className="atlas-szpilki-prompt">
            Narząd: <strong>{activeEntity?.namePl ?? chosen?.name}</strong>. Podaj polską i łacińską nazwę zaznaczonej szpilki oraz jej funkcję:
          </p>
          <input
            type="text"
            value={szpilkiAnswer}
            onChange={(e) => setSzpilkiAnswer(e.target.value)}
            placeholder="Wpisz odpowiedź (opcjonalnie)…"
            className="atlas-szpilki-input"
          />
          <div className="atlas-szpilki-actions">
            {!szpilkiRevealed ? (
              <Button
                variant="outline"
                onClick={() => setSzpilkiRevealed(true)}
                className="atlas-szpilki-reveal-btn"
              >
                <Eye size={14} />
                <span>Sprawdź odpowiedź</span>
              </Button>
            ) : (
              <Button
                variant="outline"
                onClick={() => {
                  setSzpilkiStats((st) => ({ correct: st.correct + 1, total: st.total + 1 }));
                  pickNextSzpilkiPin();
                }}
                className="atlas-szpilki-reveal-btn"
              >
                <CheckCircle2 size={14} />
                <span>Umiem — Następna</span>
              </Button>
            )}
            <Button variant="ghost" onClick={pickNextSzpilkiPin}>
              <Shuffle size={14} />
              <span>Następna szpilka</span>
            </Button>
          </div>
          {szpilkiRevealed && (
            <div className="atlas-szpilki-answer">
              <div className="atlas-szpilki-answer-title">
                <strong>{activePin.labelPl}</strong>{" "}
                <em>({activePin.labelLat})</em>
              </div>
              <p>
                <strong>Topografia:</strong> {activePin.topographyAndStructure}
              </p>
              {activePin.vascularizationAndInnervation && (
                <p>
                  <strong>Unaczynienie i unerwienie:</strong>{" "}
                  {activePin.vascularizationAndInnervation}
                </p>
              )}
              <p>
                <strong>Fizjologia:</strong> {activePin.physiologyAndFunction}
              </p>
              {activePin.clinicalNotes && (
                <p>
                  <strong>Klinika / CKE:</strong> {activePin.clinicalNotes}
                </p>
              )}
            </div>
          )}
        </section>
      )}

      {/* Active Dissection / Peeled Layers Floating Banner */}
      {(peeledList.length > 0 || state.mode === "peel") && (
        <div className="atlas-peel-banner atlas-glass" role="status">
          <Scissors size={14} className="atlas-peel-banner__icon" />
          <span>
            {state.mode === "peel"
              ? isPl
                ? `Tryb Odsłaniania aktywny — kliknij mięsień, aby odsłonić głębiej (${peeledList.length})`
                : `Peel Mode active — click any muscle to reveal deeper layers (${peeledList.length})`
              : isPl
                ? `Odsłonięto warstw: ${peeledList.length}`
                : `Peeled layers: ${peeledList.length}`}
          </span>
          {peeledList.length > 0 && (
            <div className="atlas-peel-banner__actions">
              <button
                type="button"
                onClick={() =>
                  setState((s) => ({
                    ...s,
                    peeled: (s.peeled ?? []).slice(0, -1),
                  }))
                }
                title={isPl ? "Cofnij ostatnie odsłonięcie" : "Undo last peel"}
              >
                <Undo2 size={13} />
                <span>{isPl ? "Cofnij" : "Undo"}</span>
              </button>
              <button
                type="button"
                onClick={() => setState((s) => ({ ...s, peeled: [], peelDepth: 0 }))}
              >
                {isPl ? "Pokaż wszystko" : "Show all"}
              </button>
            </div>
          )}
        </div>
      )}

      {/* Desktop Quick Action Bar when structure is selected and sheet is collapsed */}
      {selectedParts.length > 0 && chosen && !details && (
        <div className="atlas-selection-bar atlas-glass atlas-desktop-only">
          <div className="atlas-selection-bar__info">
            <span
              className="atlas-system-dot"
              style={{ background: system?.color }}
            />
            <strong className="atlas-selection-bar__name">
              {translateAnatomyName(chosen.name, locale)}
            </strong>
          </div>
          <div className="atlas-selection-bar__actions">
            <button
              type="button"
              className="atlas-selection-chip"
              onClick={() =>
                setState((s) => ({
                  ...s,
                  isolate: false,
                  focusTrigger: (s.focusTrigger ?? 0) + 1,
                }))
              }
              title={isPl ? "Zbliż kamerę do tego miejsca" : "Zoom camera here"}
            >
              <ZoomIn size={13} />
              <span>{isPl ? "Zbliż" : "Zoom"}</span>
            </button>
            <button
              type="button"
              className="atlas-selection-chip"
              onClick={hideSelected}
              title={isPl ? "Ukryj wybraną strukturę" : "Hide selected structure"}
            >
              <EyeOff size={13} />
              <span>{isPl ? "Ukryj" : "Hide"}</span>
            </button>
            <button
              type="button"
              className="atlas-selection-chip highlight"
              onClick={peelSelectedAndRevealDeeper}
              title={
                isPl
                  ? "Ukryj ten element i odsłoń warstwę leżącą bezpośrednio pod nim"
                  : "Peel this structure away to reveal the layer directly underneath"
              }
            >
              <Scissors size={13} />
              <span>{isPl ? "Odsłoń głębiej" : "Peel deeper"}</span>
            </button>
            <button
              type="button"
              className="atlas-selection-chip"
              onClick={peelOverlyingAroundSelected}
              title={
                isPl
                  ? "Odsłoń powierzchowne warstwy zakrywające okolicę tej struktury"
                  : "Peel superficial layers covering this structure"
              }
            >
              <Sparkles size={13} />
              <span>{isPl ? "Odsłoń okolicę" : "Expose area"}</span>
            </button>
            <button
              type="button"
              className={`atlas-selection-chip ${state.xray ? "active" : ""}`}
              onClick={() => setState((s) => ({ ...s, xray: !s.xray, isolate: false }))}
              title={
                isPl
                  ? "Prześwietl ciało (X-Ray) wokół wybranej struktury"
                  : "X-Ray ghost surrounding structures"
              }
            >
              <Eye size={13} />
              <span>X-Ray</span>
            </button>
            <button
              type="button"
              className={`atlas-selection-chip ${state.isolate ? "active" : ""}`}
              onClick={() =>
                setState((s) => ({ ...s, isolate: !s.isolate, explode: 0 }))
              }
            >
              <Focus size={13} />
              <span>{state.isolate ? (isPl ? "Całość" : "Context") : (isPl ? "Izoluj" : "Isolate")}</span>
            </button>
          </div>
        </div>
      )}

      <section
        className={`atlas-layers-panel atlas-glass ${panel === "layers" ? "mobile-open" : ""}`}
        aria-label={t.atlas.layersLabel}
      >
        <div className="atlas-panel-heading">
          <span>{t.atlas.systems}</span>
          <Button
            variant="ghost"
            className="atlas-mobile-only atlas-icon-button"
            onClick={() => setPanel(null)}
            aria-label={t.atlas.closeSystems}
          >
            <X size={18} />
          </Button>
          <Badge variant="secondary" className="atlas-desktop-only atlas-small-number">
            {activeSystems.length}
          </Badge>
        </div>
        <div className="atlas-layer-presets">
          <Button
            variant="ghost"
            aria-pressed={activeSystems.every((x) => state.visible.includes(x.id))}
            onClick={() =>
              setState((s) => ({
                ...s,
                selected: [],
                isolate: false,
                peeled: [],
                peelDepth: 0,
                visible: activeSystems.map((x) => x.id),
              }))
            }
          >
            {t.atlas.presetAll}
          </Button>
          <Button
            variant="ghost"
            aria-pressed={
              state.visible.length === MUSCLE_SKELETON_PRESET.length &&
              MUSCLE_SKELETON_PRESET.every((id) => state.visible.includes(id))
            }
            onClick={() =>
              setState((s) => ({
                ...s,
                selected: [],
                isolate: false,
                visible: [...MUSCLE_SKELETON_PRESET],
              }))
            }
          >
            {isPl ? "Mięśnie" : "Muscles"}
          </Button>
          <Button
            variant="ghost"
            aria-pressed={state.visible.length === 1 && state.visible[0] === "skeletal"}
            onClick={() =>
              setState((s) => ({
                ...s,
                selected: [],
                isolate: false,
                visible: ["skeletal"],
              }))
            }
          >
            {t.atlas.presetSkeleton}
          </Button>
          <Button
            variant="ghost"
            aria-pressed={
              state.visible.length === ORGAN_PRESET.length &&
              ORGAN_PRESET.every((id) => state.visible.includes(id))
            }
            onClick={() =>
              setState((s) => ({
                ...s,
                selected: [],
                isolate: false,
                visible: [...ORGAN_PRESET],
              }))
            }
          >
            {t.atlas.presetOrgans}
          </Button>
          <Button
            variant="ghost"
            aria-pressed={
              state.visible.length === NEUROVASCULAR_PRESET.length &&
              NEUROVASCULAR_PRESET.every((id) => state.visible.includes(id))
            }
            onClick={() =>
              setState((s) => ({
                ...s,
                selected: [],
                isolate: false,
                visible: [...NEUROVASCULAR_PRESET],
              }))
            }
          >
            {isPl ? "Naczynia/Nerwy" : "Vessels/Nerves"}
          </Button>
        </div>
        <div className="atlas-system-list">
          {activeSystems.map((s) => {
            const label = t.systems[s.id];
            return (
              <div
                className={`atlas-system-row ${state.visible.includes(s.id) ? "enabled" : ""}`}
                key={s.id}
              >
                <Button
                  variant="ghost"
                  className="atlas-system-name"
                  title={`${t.atlas.showOnly} ${label.toLowerCase()}`}
                  onClick={() =>
                    setState((v) => ({
                      ...v,
                      visible: [s.id],
                      isolate: false,
                      selected: [],
                    }))
                  }
                >
                  <span className="atlas-system-dot" style={{ background: s.color }} />
                  {label}
                  <span className="atlas-system-count">{counts[s.id]}</span>
                </Button>
                <Switch
                  checked={state.visible.includes(s.id)}
                  onCheckedChange={() => toggle(s.id)}
                  aria-label={`${t.atlas.show} ${label.toLowerCase()}`}
                />
              </div>
            );
          })}
        </div>
        <div className="atlas-panel-foot">
          <span>
            {n(visibleCount)} {t.atlas.visibleStructures}
          </span>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            {(state.visible.length < activeSystems.length ||
              peeledList.length > 0 ||
              (state.peelDepth ?? 0) > 0) && (
              <Button variant="ghost" onClick={showAllStructures}>
                {isPl ? "Pokaż wszystko" : "Show all"}
              </Button>
            )}
            <Button
              variant="ghost"
              onClick={() =>
                setState((s) => ({ ...s, visible: [], selected: [], isolate: false }))
              }
            >
              {t.atlas.hideAll}
            </Button>
          </div>
        </div>
      </section>

      {panel === "search" && (
        <section className="atlas-search-panel atlas-glass" aria-label={t.atlas.findLabel}>
          <div className="atlas-panel-heading">
            <span>{t.atlas.searchPanelTitle}</span>
            <Button
              variant="ghost"
              className="atlas-icon-button"
              onClick={() => setPanel(null)}
              aria-label={t.atlas.closeSearch}
            >
              <X size={18} />
            </Button>
          </div>
          <p className="atlas-search-note">
            {query ? t.atlas.searchHintTyping : t.atlas.searchHintIdle}
          </p>
          <Combobox<AtlasConcept>
            items={results}
            value={null}
            onValueChange={(value) => {
              if (value) choose(value);
            }}
            inputValue={query}
            onInputValueChange={setQuery}
            itemToStringLabel={(c) => translateAnatomyName(c.name, locale)}
            filter={null}
            open
            onOpenChange={(isOpen) => {
              if (!isOpen) setPanel(null);
            }}
          >
            <ComboboxInput
              autoFocus
              placeholder={t.atlas.searchPlaceholder}
              aria-label={t.atlas.searchAria}
              showTrigger={false}
            />
            <ComboboxContent className="atlas-search-results">
              <ComboboxEmpty>{t.atlas.searchEmpty}</ComboboxEmpty>
              <ComboboxList>
                {(c: AtlasConcept) => (
                  <ComboboxItem key={c.id} value={c}>
                    <span className="atlas-search-result-name">
                      {translateAnatomyName(c.name, locale)}
                    </span>
                    <span className="atlas-small-number">
                      {n(c.elements.length)} {plural(c.elements.length)}
                    </span>
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
        </section>
      )}

      <nav
        className={`atlas-view-controls atlas-glass ${
          selectedParts.length > 0 && mobileInspectorExpanded
            ? "atlas-rail-hidden-mobile"
            : ""
        }`}
        aria-label={t.atlas.cameraControls}
      >
        {(["three-quarter", "front", "side", "back", "top"] as View[]).map((v, i) => (
          <Button
            variant="ghost"
            key={v}
            data-view={v}
            className={state.view === v ? "active" : ""}
            aria-pressed={state.view === v}
            disabled={state.explode > 0.8 && v !== "front"}
            onClick={() =>
              setState((s) => ({ ...s, view: v, reset: s.reset + 1, rotate: false }))
            }
            title={viewTitles[i]}
            aria-label={viewTitles[i]}
          >
            <span>{t.atlas.viewLetters[i]}</span>
          </Button>
        ))}
        <i />
        <Button
          variant="ghost"
          aria-label={isPl ? "Przybliż (+)" : "Zoom in (+)"}
          title={isPl ? "Przybliż widok" : "Zoom in"}
          onClick={() =>
            setState((s) => ({
              ...s,
              zoomStep: 1,
              zoomTrigger: (s.zoomTrigger ?? 0) + 1,
              rotate: false,
            }))
          }
        >
          <ZoomIn size={17} />
        </Button>
        <Button
          variant="ghost"
          aria-label={isPl ? "Oddal (-)" : "Zoom out (-)"}
          title={isPl ? "Oddal widok" : "Zoom out"}
          onClick={() =>
            setState((s) => ({
              ...s,
              zoomStep: -1,
              zoomTrigger: (s.zoomTrigger ?? 0) + 1,
              rotate: false,
            }))
          }
        >
          <ZoomOut size={17} />
        </Button>
        <Button
          variant="ghost"
          aria-label={isPl ? "Obróć w lewo" : "Orbit left"}
          title={isPl ? "Obróć o 35° w lewo" : "Orbit 35° left"}
          disabled={state.explode >= 0.8}
          onClick={() =>
            setState((s) => ({
              ...s,
              orbitAzimuth: -0.6,
              orbitPolar: 0,
              orbitTrigger: (s.orbitTrigger ?? 0) + 1,
              rotate: false,
            }))
          }
        >
          <ChevronLeft size={18} />
        </Button>
        <Button
          variant="ghost"
          aria-label={isPl ? "Obróć w prawo" : "Orbit right"}
          title={isPl ? "Obróć o 35° w prawo" : "Orbit 35° right"}
          disabled={state.explode >= 0.8}
          onClick={() =>
            setState((s) => ({
              ...s,
              orbitAzimuth: 0.6,
              orbitPolar: 0,
              orbitTrigger: (s.orbitTrigger ?? 0) + 1,
              rotate: false,
            }))
          }
        >
          <ChevronRight size={18} />
        </Button>
        <i />
        <Button
          variant="ghost"
          className={state.mode === "peel" ? "active" : ""}
          aria-pressed={state.mode === "peel"}
          title={
            isPl
              ? "Tryb Sekcji: Kliknięcie w mięsień odsłania głębszą warstwę"
              : "Peel Mode: Clicking a muscle peels it away"
          }
          onClick={() =>
            setState((s) => ({
              ...s,
              mode: s.mode === "peel" ? "inspect" : "peel",
            }))
          }
        >
          <Scissors size={16} />
        </Button>
        <Button
          variant="ghost"
          className={state.xray ? "active" : ""}
          aria-pressed={state.xray}
          title={isPl ? "Prześwietlenie (X-Ray)" : "X-Ray Ghost Mode"}
          onClick={() => setState((s) => ({ ...s, xray: !s.xray }))}
        >
          <Eye size={16} />
        </Button>
        <Button
          variant="ghost"
          disabled={state.explode >= 0.4}
          aria-label={state.rotate ? t.atlas.pauseRotation : t.atlas.rotateModel}
          title={t.atlas.autoRotate}
          className={state.rotate ? "active" : ""}
          onClick={() => setState((s) => ({ ...s, rotate: !s.rotate }))}
        >
          {state.rotate ? <Pause size={17} /> : <RotateCw size={18} />}
        </Button>
        <Button
          variant="ghost"
          aria-label={t.atlas.resetView}
          title={t.atlas.reset}
          onClick={reset}
        >
          <RotateCcw size={17} />
        </Button>
      </nav>

      <div
        className={`atlas-scene-caption ${
          selectedParts.length > 0 && chosen ? "atlas-caption-hidden-mobile" : ""
        }`}
      >
        <span className="atlas-caption-line" />
        <span>
          {state.isolate
            ? chosen
              ? translateAnatomyName(chosen.name, locale)
              : t.atlas.captionSelected
            : state.explode > 0.95
              ? t.atlas.captionInventory
              : state.explode > 0.05
                ? t.atlas.captionSeparated
                : (state.peelDepth ?? 0) > 0.05
                  ? isPl
                    ? `Odsłanianie warstw: ${peelDepthPct}% głębokości`
                    : `Layer dissection: ${peelDepthPct}% depth`
                  : t.atlas.captionAdult}
        </span>
        <span className="atlas-caption-line" />
      </div>

      {/* Compact, Non-Overlapping Mobile Inspector (< 768px) replacing bottom dock while active */}
      {selectedParts.length > 0 && chosen && (
        <section
          className={`atlas-mobile-inspector atlas-glass ${
            mobileInspectorExpanded ? "is-expanded" : ""
          }`}
          aria-label={isPl ? "Wybrana struktura" : "Selected structure"}
        >
          <div className="atlas-mobile-inspector__head">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span
                  className="atlas-system-dot"
                  style={{ background: system?.color }}
                />
                <h2 className="text-base font-bold leading-snug line-clamp-2 text-[var(--foreground)]">
                  {cardLabel?.title}
                </h2>
              </div>
              {cardLabel?.latin && (
                <p className="mt-0.5 truncate text-xs italic text-[var(--muted-foreground)]">
                  {cardLabel.latin}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => {
                setState((s) => ({ ...s, selected: [], isolate: false }));
                setDetails(false);
                setMobileInspectorExpanded(false);
              }}
              aria-label={t.atlas.clearSelection}
              className="focus-ring flex size-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--background)] text-[var(--muted-foreground)]"
            >
              <X size={15} />
            </button>
          </div>

          {/* Primary Single-Row Actions (Default state leaves >=60% viewport open) */}
          <div className="atlas-mobile-inspector__primary-row">
            <button
              type="button"
              className={`atlas-dissect-btn ${state.isolate ? "active" : ""}`}
              onClick={() =>
                setState((s) => ({ ...s, isolate: !s.isolate, explode: 0 }))
              }
            >
              <Focus size={14} />
              <span>
                {state.isolate
                  ? isPl
                    ? "Pokaż całość"
                    : "Context"
                  : isPl
                    ? "Izoluj"
                    : "Isolate"}
              </span>
            </button>
            <button
              type="button"
              className="atlas-dissect-btn"
              onClick={() => {
                hideSelected();
                setMobileInspectorExpanded(false);
              }}
            >
              <EyeOff size={14} />
              <span>{isPl ? "Ukryj" : "Hide"}</span>
            </button>
            <button
              type="button"
              aria-expanded={mobileInspectorExpanded}
              className={`atlas-dissect-btn ${mobileInspectorExpanded ? "active" : ""}`}
              onClick={() => setMobileInspectorExpanded((e) => !e)}
            >
              {mobileInspectorExpanded ? (
                <>
                  <ChevronDown size={14} />
                  <span>{isPl ? "Mniej" : "Less"}</span>
                </>
              ) : (
                <>
                  <ChevronUp size={14} />
                  <span>{isPl ? "Więcej" : "More"}</span>
                </>
              )}
            </button>
          </div>

          {/* Expanded State: Full Description & Strict 2-Column Unclipped Action Grid */}
          {mobileInspectorExpanded && (
            <div className="atlas-mobile-inspector__body">
              <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">
                {selected ? explanation(chosen.name, selected.system, locale) : ""}
              </p>

              <div className="grid w-full grid-cols-2 gap-2">
                <button
                  type="button"
                  className="atlas-dissect-btn atlas-mobile-grid-btn"
                  onClick={peelSelectedAndRevealDeeper}
                >
                  <Scissors size={14} className="shrink-0" />
                  <span>{isPl ? "Odsłoń głębiej" : "Peel deeper"}</span>
                </button>
                <button
                  type="button"
                  className="atlas-dissect-btn atlas-mobile-grid-btn"
                  onClick={peelOverlyingAroundSelected}
                >
                  <Sparkles size={14} className="shrink-0" />
                  <span>{isPl ? "Odsłoń warstwy wokół" : "Expose around"}</span>
                </button>
                <button
                  type="button"
                  className={`atlas-dissect-btn atlas-mobile-grid-btn ${state.xray ? "active" : ""}`}
                  onClick={() =>
                    setState((s) => ({ ...s, xray: !s.xray, isolate: false }))
                  }
                >
                  <Eye size={14} className="shrink-0" />
                  <span>{isPl ? "Prześwietl (X-Ray)" : "X-Ray"}</span>
                </button>
                <button
                  type="button"
                  className="atlas-dissect-btn atlas-mobile-grid-btn"
                  onClick={() =>
                    setState((s) => ({
                      ...s,
                      isolate: false,
                      focusTrigger: (s.focusTrigger ?? 0) + 1,
                    }))
                  }
                >
                  <ZoomIn size={14} className="shrink-0" />
                  <span>{isPl ? "Przybliż tutaj" : "Zoom here"}</span>
                </button>
                <button
                  type="button"
                  className="atlas-dissect-btn atlas-mobile-grid-btn"
                  onClick={showAllStructures}
                >
                  <RotateCcw size={14} className="shrink-0" />
                  <span>{isPl ? "Pokaż wszystko" : "Show all"}</span>
                </button>
                <button
                  type="button"
                  className="atlas-dissect-btn atlas-mobile-grid-btn"
                  onClick={() => {
                    setMobileInspectorExpanded(false);
                    setState((s) => ({ ...s, selected: [], isolate: false }));
                    openPanel("layers");
                  }}
                >
                  <Layers3 size={14} className="shrink-0" />
                  <span>{t.atlas.systems}</span>
                </button>
              </div>
            </div>
          )}
        </section>
      )}

      <div
        className={`atlas-bottom-dock atlas-glass ${
          selectedParts.length > 0 && chosen ? "atlas-dock-hidden-mobile" : ""
        }`}
      >
        <Button
          variant="ghost"
          className="atlas-mobile-only atlas-dock-layers"
          onClick={() => openPanel("layers")}
          aria-label={t.atlas.openLayers}
        >
          <Layers3 size={20} />
          <span>{t.atlas.systems}</span>
        </Button>
        <div className="atlas-explode-control">
          <div className="atlas-explode-label">
            <div className="atlas-slider-tabs">
              <button
                type="button"
                className={`atlas-slider-tab ${sliderMode === "peel" ? "active" : ""}`}
                onClick={() => setSliderMode("peel")}
              >
                <Layers size={12} />
                <span>{isPl ? "Głębokość warstw" : "Layer Depth"}</span>
              </button>
              <button
                type="button"
                className={`atlas-slider-tab ${sliderMode === "explode" ? "active" : ""}`}
                onClick={() => setSliderMode("explode")}
              >
                <Layers3 size={12} />
                <span>{t.atlas.explode}</span>
              </button>
              <button
                type="button"
                className={`atlas-slider-tab ${sliderMode === "opacity" ? "active" : ""}`}
                onClick={() => setSliderMode("opacity")}
              >
                <Eye size={12} />
                <span>{isPl ? "Przezroczystość" : "Opacity"}</span>
              </button>
            </div>
            <output>
              {sliderMode === "peel"
                ? peelDepthPct
                : sliderMode === "explode"
                  ? explodePct
                  : opacityPct}
              <span>%</span>
            </output>
          </div>
          {sliderMode === "peel" ? (
            <>
              <Slider
                aria-label={isPl ? "Głębokość odsłaniania warstw" : "Layer peel depth"}
                min={0}
                max={100}
                step={1}
                value={[peelDepthPct]}
                onValueChange={(v) => {
                  const next = Array.isArray(v) ? v[0] : v;
                  setState((s) => ({
                    ...s,
                    peelDepth: next / 100,
                    isolate: false,
                  }));
                }}
              />
              <div className="atlas-slider-endpoints">
                <span>{isPl ? "Warstwy powierzchowne" : "Superficial"}</span>
                <span>{isPl ? "Mięśnie głębokie / Narządy" : "Deep / Organs"}</span>
                <span>{isPl ? "Szkielet" : "Skeleton"}</span>
              </div>
            </>
          ) : sliderMode === "explode" ? (
            <>
              <Slider
                aria-label={t.atlas.explode}
                min={0}
                max={100}
                step={1}
                value={[explodePct]}
                onValueChange={(v) => {
                  const next = Array.isArray(v) ? v[0] : v;
                  setState((s) => ({
                    ...s,
                    explode: next / 100,
                    view: next > 80 ? "front" : s.view,
                    rotate: false,
                  }));
                }}
              />
              <div className="atlas-slider-endpoints">
                <span>{t.atlas.assembled}</span>
                <span>{t.atlas.everyPiece}</span>
              </div>
            </>
          ) : (
            <>
              <Slider
                aria-label={isPl ? "Przezroczystość warstw" : "Structure opacity"}
                min={15}
                max={100}
                step={1}
                value={[opacityPct]}
                onValueChange={(v) => {
                  const next = Array.isArray(v) ? v[0] : v;
                  setState((s) => ({
                    ...s,
                    opacity: next / 100,
                    xray: false,
                  }));
                }}
              />
              <div className="atlas-slider-endpoints">
                <span>15% ({isPl ? "Szkło" : "Sheer"})</span>
                <span>100% ({isPl ? "Pełna" : "Solid"})</span>
              </div>
            </>
          )}
        </div>
        <Button
          variant="ghost"
          className="atlas-dock-reset"
          onClick={reset}
          aria-label={t.atlas.resetDock}
        >
          <RotateCcw size={18} />
          <span>{t.atlas.reset}</span>
        </Button>
      </div>

      <footer className="atlas-studio-footer">
        <span>
          {state.explode > 0.8 ? t.atlas.dragPan : t.atlas.dragOrbit} <b>·</b>{" "}
          {t.atlas.pinchZoom} <b>·</b>{" "}
          {isPl
            ? "Kliknij strukturę lub użyj Trybu Odsłaniania [P], by odsłaniać mięśnie warstwami"
            : t.atlas.tapInspect}
        </span>
        <Button
          variant="ghost"
          onClick={() => {
            setDetails(false);
            setPanel(null);
            setAbout(true);
          }}
        >
          {t.atlas.sourceCredits} <ArrowUpRight size={12} />
        </Button>
      </footer>

      {progress < 100 && !error && (
        <div className="atlas-loading atlas-glass" role="status">
          <Activity size={18} />
          <div>
            <strong>{t.atlas.preparing}</strong>
            <span>
              {progress}% · {t.atlas.loadingPieces}{" "}
              {n(atlas?.parts.length ?? 2234)} {t.atlas.structures}
            </span>
            <div className="atlas-loading-track">
              <i style={{ width: `${progress}%` }} />
            </div>
          </div>
        </div>
      )}
      {error && (
        <div className="atlas-loading atlas-glass error" role="alert">
          <p>{error}</p>
          <Button variant="ghost" onClick={() => location.reload()}>
            {t.atlas.reload}
          </Button>
        </div>
      )}

      <Sheet
        open={details && selectedParts.length > 0}
        modal={false}
        disablePointerDismissal
        onOpenChange={setDetails}
      >
        <SheetContent
          initialFocus={detailTitle}
          className={`atlas-detail-sheet atlas-glass ${state.isolate ? "is-isolated" : ""}`}
          showCloseButton={true}
        >
          <div className="atlas-detail-header">
            <div className="atlas-detail-accent" style={{ background: system?.color }} />
            <div className="atlas-eyebrow">
              {system ? t.systems[system.id] : t.atlas.detailFallback}
            </div>
            <SheetTitle ref={detailTitle} tabIndex={-1} className="atlas-structure-title">
              {chosen ? translateAnatomyName(chosen.name, locale) : ""}
            </SheetTitle>
          </div>
          <div className="atlas-detail-scroll" key={`${chosen?.id}-${state.isolate}`}>
            <SheetDescription className="atlas-structure-description">
              {chosen && selected
                ? explanation(chosen.name, selected.system, locale)
                : ""}
            </SheetDescription>
            {chosen && !hasOrganExplanation(chosen.name, locale) && (
              <span className="atlas-context-note">{t.atlas.systemOverviewNote}</span>
            )}
            {activeEntity && activeEntity.pins.length > 0 && (!state.szpilkiMode || szpilkiRevealed) && (
              <div className="atlas-textbook-card">
                <div className="atlas-textbook-card__head">
                  <span className="atlas-textbook-card__eyebrow">
                    KARTA ANATOMICZNA PODRĘCZNIKA · {activeEntity.namePl} (<em>{activeEntity.nameLat}</em>)
                  </span>
                </div>
                <div className="atlas-textbook-card__pins">
                  {activeEntity.pins.map((pin) => (
                    <button
                      key={pin.id}
                      type="button"
                      className={`atlas-pin-chip ${activePin?.id === pin.id ? "active" : ""}`}
                      onClick={() => selectPin(pin)}
                    >
                      <MapPin size={12} />
                      <span>{pin.labelPl}</span>
                    </button>
                  ))}
                </div>
                {activePin && (
                  <div className="atlas-textbook-card__body">
                    <h4>
                      {activePin.labelPl} <em>({activePin.labelLat})</em>
                    </h4>
                    <dl>
                      <dt>Topografia i budowa</dt>
                      <dd>{activePin.topographyAndStructure}</dd>
                      {activePin.vascularizationAndInnervation && (
                        <>
                          <dt>Unaczynienie i unerwienie</dt>
                          <dd>{activePin.vascularizationAndInnervation}</dd>
                        </>
                      )}
                      <dt>Fizjologia i funkcja</dt>
                      <dd>{activePin.physiologyAndFunction}</dd>
                      {activePin.clinicalNotes && (
                        <>
                          <dt>Korelacje kliniczne i maturalne</dt>
                          <dd>{activePin.clinicalNotes}</dd>
                        </>
                      )}
                    </dl>
                  </div>
                )}
              </div>
            )}
            <div className="atlas-structure-meta">
              <span>
                {t.atlas.atlasReference}
                <strong>{chosen?.id}</strong>
              </span>
              <span>
                {t.atlas.selectedPieces}
                <strong>{n(state.selected.length)}</strong>
              </span>
            </div>
            {selectedParts.length > 1 && (
              <div className="atlas-member-list">
                <h3>{t.atlas.includedStructures}</h3>
                {selectedParts.slice(0, 50).map((p) => (
                  <Button variant="ghost" key={p.id} onClick={() => choosePart(p.id)}>
                    <span>{translateAnatomyName(p.name, locale)}</span>
                    <ChevronRight size={14} />
                  </Button>
                ))}
                {selectedParts.length > 50 && (
                  <p>
                    {t.atlas.andMore.replace(
                      "{count}",
                      n(selectedParts.length - 50),
                    )}
                  </p>
                )}
              </div>
            )}
            <a
              className="atlas-source-link"
              href="https://lifesciencedb.jp/bp3d/"
              target="_blank"
              rel="noreferrer"
            >
              {t.atlas.viewSource} <ArrowUpRight size={14} />
            </a>
          </div>
          <div className="atlas-detail-actions">
            <div className="atlas-detail-dissect-grid">
              <Button
                variant="outline"
                className="atlas-dissect-btn"
                onClick={peelSelectedAndRevealDeeper}
              >
                <Scissors size={15} />
                <span>{isPl ? "Ukryj i odsłoń pod spodem" : "Peel & reveal deeper"}</span>
              </Button>
              <Button
                variant="outline"
                className="atlas-dissect-btn"
                onClick={peelOverlyingAroundSelected}
              >
                <Sparkles size={15} />
                <span>{isPl ? "Odsłoń warstwy wokół" : "Expose surrounding"}</span>
              </Button>
            </div>
            <div className="atlas-detail-dissect-grid">
              <Button
                variant="outline"
                className={`atlas-dissect-btn ${state.xray ? "active" : ""}`}
                onClick={() =>
                  setState((s) => ({ ...s, xray: !s.xray, isolate: false }))
                }
              >
                <Eye size={15} />
                <span>{isPl ? "Prześwietl ciało (X-Ray)" : "X-Ray Context"}</span>
              </Button>
              <Button
                variant="outline"
                className="atlas-dissect-btn"
                onClick={hideSelected}
              >
                <EyeOff size={15} />
                <span>{isPl ? "Ukryj zaznaczone" : "Hide selected"}</span>
              </Button>
            </div>
            <div className="atlas-detail-dissect-grid">
              <Button
                variant="outline"
                className="atlas-dissect-btn"
                onClick={() =>
                  setState((s) => ({
                    ...s,
                    isolate: false,
                    focusTrigger: (s.focusTrigger ?? 0) + 1,
                  }))
                }
              >
                <ZoomIn size={15} />
                <span>{isPl ? "Przybliż tutaj" : "Zoom to structure"}</span>
              </Button>
              <Button
                variant="outline"
                className="atlas-dissect-btn"
                onClick={showAllStructures}
              >
                <RotateCcw size={15} />
                <span>{isPl ? "Pokaż wszystko" : "Show all"}</span>
              </Button>
            </div>
            <Button
              className={`atlas-primary-action ${state.isolate ? "active" : ""}`}
              onClick={() => setState((s) => ({ ...s, isolate: !s.isolate, explode: 0 }))}
            >
              <Focus size={18} />
              {state.isolate ? t.atlas.showSurrounding : t.atlas.isolate}
              <ChevronRight size={16} />
            </Button>
            <Button
              variant="ghost"
              className="atlas-secondary-action"
              onClick={() => {
                setState((s) => ({ ...s, selected: [], isolate: false }));
                setDetails(false);
              }}
            >
              {t.atlas.clearSelection}
            </Button>
          </div>
        </SheetContent>
      </Sheet>

      <Sheet open={about} onOpenChange={setAbout}>
        <SheetContent className="atlas-about-sheet atlas-glass">
          <div className="atlas-eyebrow">
            {isPl ? "ŹRÓDŁO I ZAKRES" : "SOURCE & SCOPE"}
          </div>
          <SheetTitle className="atlas-structure-title">
            {isPl ? "Anatomia człowieka w 3D." : "A body, revealed."}
          </SheetTitle>
          <SheetDescription>
            {isPl
              ? "Poznaj pełny model referencyjny anatomii prawidłowej z zasobów BodyParts3D."
              : "Explore the adult male reference anatomy from BodyParts3D."}
          </SheetDescription>
          <div className="atlas-about-copy" lang={locale}>
            {isPl ? (
              <>
                <p>
                  <strong>Mężczyzna · BodyParts3D</strong>
                  <br />
                  2 234 pojedyncze siatki 3D oraz 3 432 opisane struktury i pojęcia
                  anatomiczne w modelu referencyjnym dorosłego człowieka.
                </p>
                <p>
                  Model referencyjny nie obejmuje wszystkich wariantów osobniczych.
                  Pojedyncze pojęcie może składać się z wielu części; każda siatka
                  źródłowa renderowana jest jednokrotnie.
                </p>
                <p>
                  Barwy układów ułatwiają orientację przestrzenną, a krótkie opisy
                  zapewniają kontekst dydaktyczny. Jest to atlas edukacyjny,{" "}
                  <strong>nie stanowi narzędzia diagnostycznego ani klinicznego</strong>.
                </p>
                <h3>Źródło danych</h3>
                <p>
                  BodyParts3D, © The Database Center for Life Science, licencja
                  Creative Commons Attribution 4.0 International (CC BY 4.0).
                </p>
                <a
                  href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html"
                  target="_blank"
                  rel="noreferrer"
                >
                  Warunki licencji <ArrowUpRight size={12} />
                </a>
              </>
            ) : (
              <>
                <p>
                  <strong>Male · BodyParts3D</strong>
                  <br />
                  2,234 individual meshes and 3,432 named concepts from an adult male
                  reference anatomy.
                </p>
                <p>
                  This reference does not contain every human structure or variation.
                  Named concepts can contain multiple pieces; each source mesh is
                  rendered once.
                </p>
                <p>
                  Colors and system groupings are designed for exploration. The geometry
                  is simplified for the web, and short explanations provide general
                  educational context. This is an anatomical reference,{" "}
                  <strong>not a diagnostic or clinical tool</strong>.
                </p>
                <h3>Source</h3>
                <p>
                  BodyParts3D, © The Database Center for Life Science, licensed under
                  Creative Commons Attribution 4.0 International (CC BY 4.0).
                </p>
                <a
                  href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html"
                  target="_blank"
                  rel="noreferrer"
                >
                  View license terms <ArrowUpRight size={12} />
                </a>
              </>
            )}
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
