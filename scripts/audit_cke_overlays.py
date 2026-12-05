#!/usr/bin/env python3
"""
audit_cke_overlays.py
---------------------
Automated offline geometry & quality auditor for CKE Matura exam sheets,
page renders (`public/cke-assets/**/*.webp`), task JSONs, and handwritten
PDF overlays (`src/data/cke-exams/cke-pdf-overlays.json`).

Exits with code 0 ONLY if all quality gates pass:
  - 0 missing .webp sheet assets
  - 0 unmapped official CKE exam PDFs in materiały-źródłowe/
  - 0 printed-word / table-header collisions
  - 0 vertical task-order Y inversions (overlay above its question header)
  - 0 empty answers or empty officialAnswerKey fields
  - 0 '...' truncations
  - 0 corrupted PDF CMap / PUA / Indic / Math-Alpha glyphs
  - 0 rubric boilerplate or standalone LUB/ALBO leaks
  - 0 raw ASCII chemical formulas or unrendered HTML entities
"""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path
from typing import Any

import fitz  # PyMuPDF

ROOT_DIR = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT_DIR / "scripts"))
import fabryka_cke_pdf_overlays as fab  # noqa: E402

CKE_DIR = ROOT_DIR / "src" / "data" / "cke-exams"
MANIFEST_PATH = CKE_DIR / "cke-sheets-manifest.json"
OVERLAYS_PATH = CKE_DIR / "cke-pdf-overlays.json"
BIO_TASKS_PATH = CKE_DIR / "biologia-cke-tasks.json"
CHEM_TASKS_PATH = CKE_DIR / "chemia-cke-tasks.json"

# Allowed printable ranges (ASCII, Latin Ext, Greek, Phonetic ext with ᵢ/ᵥ, math/arrows/dingbats)
ALLOWED_RANGES = (
    (0x0009, 0x007E),
    (0x00A0, 0x024F),
    (0x02B0, 0x036F),
    (0x0370, 0x03FF),
    (0x1D00, 0x1DBF),
    (0x2000, 0x20CF),
    (0x2100, 0x21FF),
    (0x2200, 0x23FF),
    (0x2500, 0x27BF),
    (0x27E8, 0x27E9),
)

RUBRIC_LEAK_RE = re.compile(
    r"(?:Zasady\s+oceniania|Wymagania\s+(?:ogólne|szczegółowe)|Schemat\s+punktowania|"
    r"Dopuszcza\s+się|Należy\s+uznać|Nie\s+uznaje\s+się|kolejność\s+nie\s+ma\s+znaczenia|"
    r"poprawne\s+opisanie\s+(?:słupków|osi)|odpowiedź\s+dopuszczalna|Uwaga[!:])",
    re.IGNORECASE,
)
LUB_ALBO_RE = re.compile(r"\b(?:LUB|ALBO)\b", re.IGNORECASE)
RAW_CHEM_RE = re.compile(
    r"\b(?:H2O|CO2|SO2|SO3|NH3|CH4|CH3|CH2|H2SO4|HNO3|H3PO4|Na2CO3|NaHCO3|"
    r"C2H5|C6H5|PBr3|H3PO3|CaC2)\b|->|<=>"
)
HTML_ENTITY_RE = re.compile(r"&(?:[a-zA-Z][a-zA-Z0-9]{1,8}|#\d{2,5}|#x[0-9a-fA-F]{2,4});")
BRACKET_CHOICE_RE = re.compile(r"\(([^()]{1,68}\s*/\s*[^()]{1,68})\)")
UNIT_SLASH_RE = re.compile(
    r"^(?:mg/l|mg/dl|mg/ml|g/l|g/cm|kg/m|mol/dm|mol/l|kj/mol|j/mol|cm3/min|cm³/min|"
    r"dm3/mol|dm³/mol|°c/min|m/s|km/h|p\s*/\s*f)$",
    re.IGNORECASE,
)


def _has_unresolved_bracket_choice(text: str) -> bool:
    for m in BRACKET_CHOICE_RE.finditer(text):
        inside = m.group(1).strip()
        if inside and not UNIT_SLASH_RE.match(inside):
            return True
    return False


def _has_rubric_lub_albo(text: str) -> bool:
    scrubbed = fab._PROSE_LUB_PAT.sub(" ", text)
    return bool(LUB_ALBO_RE.search(scrubbed))


def _has_repeated_line_labels(ans: str, box_type: str = "") -> bool:
    # Skip harmless math ratios, Punnett crosses, slash-underline selectors, and single calculation grids
    if re.search(r"\b\d+\s*:\s*\d+|\s:\s", ans) and "Struktura" not in ans:
        return False
    if re.search(r"\bZestaw\b[\s\S]*/", ans):
        return False
    if box_type == "calculation-grid":
        return False
    # Multi-step open chemistry/reaction derivation steps inside one white box (not separate dotted prompts)
    if re.search(
        r"(?:Przereagowało:|Liczba\s+moli|Masa\s+(?:wprowadzonego|molowa)|Skład\s+(?:mieszaniny|wyjściowego)|"
        r"Równanie\s+(?:procesu|reakcji\s+(?:utleniania|redukcji|addycji))|Sumaryczne\s+równanie|"
        r"Doświadczenie\s+[AB]:|Iloczyn\s+rozpuszczalności)",
        ans,
        re.IGNORECASE,
    ):
        return False
    labels = re.findall(
        r"(?<![0-9])(?:^|\s)(?:\d+\.\s*)?([A-ZŻŹĆĄŚĘŁÓŃ][A-ZŻŹĆĄŚĘŁÓŃa-zżźćąśęłóń0-9, ()–-]{2,42}?)\s*:(?!\s*\d+\s*:)",
        ans,
    )
    cleaned_lbls = [
        lbl.strip()
        for lbl in labels
        if lbl.strip().lower() not in {"odpowiedź", "rozwiązanie", "wzór", "ocena", "uzasadnienie", "uwagi"}
    ]
    return len(cleaned_lbls) >= 2


def find_bad_glyphs(text: str) -> list[str]:
    bad: list[str] = []
    for ch in text:
        o = ord(ch)
        if not any(a <= o <= b for a, b in ALLOWED_RANGES):
            bad.append(f"U+{o:04X}({ch})")
    return bad


def main() -> int:
    manifest_raw = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
    manifest: list[dict[str, Any]] = (
        list(manifest_raw.values())
        if isinstance(manifest_raw, dict)
        else manifest_raw
    )
    overlays: dict[str, dict[str, list[dict[str, Any]]]] = json.loads(
        OVERLAYS_PATH.read_text(encoding="utf-8")
    )
    bio_tasks: list[dict[str, Any]] = json.loads(BIO_TASKS_PATH.read_text(encoding="utf-8"))
    chem_tasks: list[dict[str, Any]] = json.loads(CHEM_TASKS_PATH.read_text(encoding="utf-8"))

    errors: dict[str, list[Any]] = {
        "missing_webp": [],
        "unmapped_official_pdfs": [],
        "empty_task_keys": [],
        "empty_overlays": [],
        "truncations": [],
        "bad_glyphs": [],
        "rubric_leaks": [],
        "lub_albo_leaks": [],
        "raw_chem": [],
        "html_entities": [],
        "printed_collisions": [],
        "vertical_inversions": [],
        "repeated_line_labels": [],
        "overlay_collisions": [],
        "UNRESOLVED_BRACKET_CHOICE": [],
        "PROMPT_ECHO_OVERFLOW": [],
        "invalid_pen_geometry": [],
    }

    # 1. Check .webp page assets for all manifest sheets
    manifest_keys: set[tuple[str, int, str]] = set()
    for sh in manifest:
        sid = sh.get("id", "")
        m_id = re.match(r"^(biologia|chemia|fizyka|matematyka)-(\d{4})-([a-z]+)-", sid)
        subj = sh.get("subject") or (m_id.group(1) if m_id else "")
        yr = sh.get("year") or (int(m_id.group(2)) if m_id else 0)
        mo = sh.get("month") or (m_id.group(3) if m_id else "")
        if subj and yr and mo:
            manifest_keys.add((subj, int(yr), mo))
        for rel_url in sh.get("pageImageUrls") or []:
            asset_path = ROOT_DIR / "public" / rel_url.lstrip("/")
            if not asset_path.is_file():
                errors["missing_webp"].append(f"{sid}: {rel_url}")

    # 2. Check all official CKE PDFs on disk are represented in manifest
    oer_root = fab.locate_oer_root()
    for subject, folder in (("biologia", "Biologia"), ("chemia", "Chemia")):
        subj_dir = oer_root / subject / folder
        if not subj_dir.is_dir():
            continue
        for year_dir in sorted(subj_dir.iterdir()):
            if not year_dir.is_dir() or not year_dir.name.isdigit():
                continue
            yr = int(year_dir.name)
            for pdf in year_dir.glob("*.pdf"):
                low = pdf.name.lower()
                if any(s in low for s in ("karta", "odpowiedzi", "zasady", "model", "-n.pdf", "_n.pdf")):
                    continue
                if "mzp-r0" in low:
                    # Non-CKE third-party practice sheet (Zadania autorskie BiologHelp)
                    continue
                month = fab.infer_pdf_month(pdf.name)
                if (subject, yr, month) not in manifest_keys:
                    errors["unmapped_official_pdfs"].append(str(pdf.relative_to(ROOT_DIR)))

    # 3. Check task JSON keys & glyphs & entities
    for subj_name, tasks in (("biologia", bio_tasks), ("chemia", chem_tasks)):
        for t in tasks:
            if not (t.get("officialAnswerKey") or "").strip():
                errors["empty_task_keys"].append(f"{subj_name}:{t['id']}")
            for st in t.get("subTasks") or []:
                if not (st.get("officialAnswerKey") or "").strip():
                    errors["empty_task_keys"].append(f"{subj_name}:{t['id']}#{st.get('subTaskNumber')}")
            for field in ("prompt", "officialAnswerKey"):
                val = t.get(field) or ""
                bg = find_bad_glyphs(val)
                if bg:
                    errors["bad_glyphs"].append(f"{t['id']}.{field}: {bg[:4]}")
                if HTML_ENTITY_RE.search(val):
                    errors["html_entities"].append(f"{t['id']}.{field}")

    # 4. Audit overlays: content quality + PDF printed-word collisions + vertical Y order
    pdf_cache: dict[tuple[str, int, str], fitz.Document | None] = {}
    try:
        for sid, pages in overlays.items():
            m = re.match(r"^(biologia|chemia)-(\d{4})-([a-z]+)-", sid)
            doc: fitz.Document | None = None
            if m:
                key = (m.group(1), int(m.group(2)), m.group(3))
                if key not in pdf_cache:
                    pdf_path = fab.find_exam_pdf(*key)
                    pdf_cache[key] = fitz.open(pdf_path) if pdf_path else None
                doc = pdf_cache[key]

            for pstr, anns in pages.items():
                pno = int(pstr)
                words: list[tuple[float, float, float, float, str]] = []
                hdrs: dict[str, float] = {}
                if doc is not None and 1 <= pno <= len(doc):
                    pg = doc[pno - 1]
                    pw = max(1.0, float(pg.rect.width))
                    ph = max(1.0, float(pg.rect.height))
                    raw_w = pg.get_text("words")
                    words = [
                        (
                            (wd[0] / pw) * 100.0,
                            (wd[1] / ph) * 100.0,
                            (wd[2] / pw) * 100.0,
                            (wd[3] / ph) * 100.0,
                            str(wd[4]).strip(),
                        )
                        for wd in raw_w
                        if fab._is_printed_token(str(wd[4]))
                    ]
                    for wi, wd in enumerate(raw_w):
                        wt = str(wd[4]).strip()
                        wy0 = (wd[1] / ph) * 100.0
                        wx0 = (wd[0] / pw) * 100.0
                        if wi + 1 < len(raw_w) and wt.lower() == "zadanie":
                            nm = re.match(r"^(\d+(?:\.\d+)?)\.?$", str(raw_w[wi + 1][4]).strip())
                            if nm and nm.group(1) not in hdrs:
                                hdrs[nm.group(1)] = wy0
                        elif re.match(r"^(\d+\.\d+)\.$", wt) and wx0 < 25.0:
                            k = wt[:-1]
                            if k not in hdrs:
                                hdrs[k] = wy0

                for ann in anns:
                    aid = ann.get("id", f"{sid}-p{pno}")
                    kind = ann.get("kind") or "text"
                    ans = ann.get("answerText", "")
                    note = ann.get("marginNote", "")

                    if not ans.strip():
                        errors["empty_overlays"].append(aid)
                    if "..." in ans or "…" in ans or "..." in note or "…" in note:
                        errors["truncations"].append(f"{aid}: {ans[-40:]!r} | {note[-40:]!r}")
                    if kind not in ("pen-underline", "pen-circle") and _has_unresolved_bracket_choice(ans):
                        errors["UNRESOLVED_BRACKET_CHOICE"].append(f"{aid}: {ans[:90]}")
                    if (
                        kind not in ("pen-underline", "pen-circle")
                        and (
                            len(ans) > 650
                            or re.search(
                                r"\b(?:Wybierz|Podkreśl|Zaznacz)\s+(?:właściw[eą]|poprawn[eą]|odpowiedź)\b",
                                ans,
                                re.IGNORECASE,
                            )
                        )
                    ):
                        errors["PROMPT_ECHO_OVERFLOW"].append(f"{aid}: len={len(ans)} {ans[:90]}")
                    for lbl, txt in (("answerText", ans), ("marginNote", note)):
                        bg = find_bad_glyphs(txt)
                        if bg:
                            errors["bad_glyphs"].append(f"{aid}.{lbl}: {bg[:4]}")
                        if RUBRIC_LEAK_RE.search(txt):
                            errors["rubric_leaks"].append(f"{aid}.{lbl}: {txt[:90]}")
                        if _has_rubric_lub_albo(txt):
                            errors["lub_albo_leaks"].append(f"{aid}.{lbl}: {txt[:90]}")
                        if RAW_CHEM_RE.search(txt):
                            errors["raw_chem"].append(f"{aid}.{lbl}: {txt[:90]}")
                        if HTML_ENTITY_RE.search(txt):
                            errors["html_entities"].append(f"{aid}.{lbl}: {txt[:90]}")

                    if _has_repeated_line_labels(ans, ann.get("boxType", "")):
                        errors["repeated_line_labels"].append(f"{aid}: {ans[:90]}")

                    if kind == "pen-underline":
                        if ann.get("heightPct", 99) > 1.8:
                            errors["invalid_pen_geometry"].append(
                                f"{aid}: pen-underline heightPct={ann.get('heightPct')}"
                            )
                    elif kind == "pen-circle":
                        if ann.get("widthPct", 99) > 7.0 or ann.get("heightPct", 99) > 5.0:
                            errors["invalid_pen_geometry"].append(
                                f"{aid}: pen-circle size={ann.get('widthPct')}x{ann.get('heightPct')}"
                            )

                    if words:
                        ax0, ay0 = ann["xPct"], ann["yPct"]
                        ax1, ay1 = ax0 + ann["widthPct"], ay0 + ann["heightPct"]
                        if kind not in ("pen-underline", "pen-circle"):
                            for wx0, wy0, wx1, wy1, wt in words:
                                if not (ax1 <= wx0 or ax0 >= wx1 or ay1 <= wy0 or ay0 >= wy1):
                                    errors["printed_collisions"].append(
                                        f"{aid} overlaps {wt!r} at ({wx0:.1f},{wy0:.1f})"
                                    )
                                    break
                        subn = str(ann.get("subTaskNumber") or "").strip()
                        hy = hdrs.get(subn)
                        if hy is not None and ay1 < hy - 0.8 and kind not in ("pen-underline", "pen-circle"):
                            errors["vertical_inversions"].append(
                                f"{aid} sub={subn} ann_y=({ay0:.1f},{ay1:.1f}) < hdr_y={hy:.1f}"
                            )

                for i in range(len(anns)):
                    a = anns[i]
                    ax0, ay0 = a["xPct"], a["yPct"]
                    ax1, ay1 = ax0 + a["widthPct"], ay0 + a["heightPct"]
                    for j in range(i + 1, len(anns)):
                        b = anns[j]
                        bx0, by0 = b["xPct"], b["yPct"]
                        bx1, by1 = bx0 + b["widthPct"], by0 + b["heightPct"]
                        if min(ax1, bx1) - max(ax0, bx0) > 0.15 and min(ay1, by1) - max(ay0, by0) > 0.15:
                            errors["overlay_collisions"].append(f"{a.get('id')} <-> {b.get('id')}")
    finally:
        for d in pdf_cache.values():
            if d is not None:
                d.close()

    total_errors = sum(len(v) for v in errors.values())
    print("=== CKE OVERLAY AUDIT REPORT ===")
    for k, items in errors.items():
        print(f"  {k}: {len(items)}")
        for sample in items[:8]:
            print(f"    - {sample}")
    print(f"TOTAL ISSUES: {total_errors}")
    return 1 if total_errors > 0 else 0


if __name__ == "__main__":
    raise SystemExit(main())
