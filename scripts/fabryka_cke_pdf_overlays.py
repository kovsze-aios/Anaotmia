#!/usr/bin/env python3
"""
fabryka_cke_pdf_overlays.py
---------------------------
Deterministic 100% offline PyMuPDF (`fitz`) extractor generating exact PDF
overlay coordinate mappings & 1:1 CKE key annotations for CKE Matura exam pages
(`public/cke-assets/<subject>/<year>_maj/page_*.webp`).

Zero external LLM API calls:
- Uses `page.find_tables()` + maximal empty-rectangle collision avoidance against
  every printed word bbox on the PDF page so handwritten ink NEVER overlaps
  printed question text (`0` intersections guaranteed).
- Normalizes chemical & physics notation to clean Unicode (`H₂O`, `CO₂`,
  `SO₄²⁻`, `→`, `⇌`, `ΔH`, `°C`).

Usage:
  python scripts/fabryka_cke_pdf_overlays.py
  python scripts/fabryka_cke_pdf_overlays.py --limit 10
"""

from __future__ import annotations

import argparse
import html
import json
import os
import re
import sys
import unicodedata
from pathlib import Path
from typing import Any

import fitz  # PyMuPDF

for stream_name in ("stdout", "stderr"):
    stream = getattr(sys, stream_name, None)
    if stream and hasattr(stream, "reconfigure"):
        try:
            stream.reconfigure(encoding="utf-8", errors="replace")
        except Exception:
            pass

ROOT_DIR = Path(__file__).resolve().parent.parent
CKE_EXAMS_DIR = ROOT_DIR / "src" / "data" / "cke-exams"
ASSETS_DIR = ROOT_DIR / "public" / "cke-assets"
OUTPUT_OVERLAYS_FILE = CKE_EXAMS_DIR / "cke-pdf-overlays.json"

TASK_FILES: dict[str, Path] = {
    "biologia": CKE_EXAMS_DIR / "biologia-cke-tasks.json",
    "chemia": CKE_EXAMS_DIR / "chemia-cke-tasks.json",
}

DOTTED_LINE_RE = re.compile(r"^[.\u2026_\-\s]{5,}$")
TASK_HEADER_RE = re.compile(r"\bZadanie\s+(\d+(?:\.\d+)?)\b", re.IGNORECASE)
SUBTASK_INLINE_RE = re.compile(r"^(?:Zadanie\s+)?(\d+\.\d+)\.(?:\s|$)")
MC_OPTION_RE = re.compile(r"^\s*([A-F1-4])[.)]\s+")

RUBRIC_LINE_RE = re.compile(
    r"^\s*(?:\.\s*(?:\(\d+[–-]\d+\)\s*)?)?(?:"
    r"(?:I|II|III|IV|V|VI|VII|VIII|IX|X|XI)\.\s*(?:Poznanie|Poszukiwanie|Rozumowanie|Korzystanie|Wykonywanie|Budowa|Metabolizm|Przegląd|Fizjologia|Genetyka|Ekologia|Ewolucja|Różnorodność|Ogólne|Wstęp|Wykorzystanie|Pogłębienie|Opanowanie|Rozwiązywanie)"
    r"|(?:\d+\.\d+\.?\s*(?:\(\d+[–-]\d+\)\s*)?)?(?:I|II|III|IV|V)\.\s+(?:Poznanie|Wykorzystanie|Pogłębienie|Opanowanie|Rozumowanie)"
    r"|Zdający\b"
    r"|Wymagani[ae]\s+(?:ogóln|szczegółow|egzaminacyjn)"
    r"|Zasady\s+oceniania\b"
    r"|Schemat\s+punktowania\b"
    r"|Rozporządzenie\s+Ministra\b"
    r"|Załącznik\s+nr\b"
    r"|\d+\s+Rozporządzenie\s+Ministra"
    r"|\d+\s+Załącznik\s+nr"
    r"|Dz\.?\s*U\.?"
    r"|wiedzy\s+do\s+rozwiązywania\s+problemów\b"
    r"|(?:III|IV)\s+etap\s+edukacyjny\b"
    r"|-skutkowe\b"
    r")",
    re.IGNORECASE,
)

RUBRIC_FRAGMENT_RE = re.compile(
    r"(?:poziomach\s+organizacji\s+życia|różnorodnych\s+źródeł|zależności\s+przyczynowo-skutkowe|strukturą\s+a\s+funkcją|informacje\s+pozyskane\s+z\s+różnorodnych|Zdający\s+\[…\]|wymaganiach\s+egzaminacyjnych|wiedzy\s+do\s+rozwiązywania\s+problemów|etap\s+edukacyjny|Wykorzystanie\s+i\s+tworzenie\s+informacji|Opanowanie\s+czynności\s+praktycznych|Pogłębienie\s+wiadomości)",
    re.IGNORECASE,
)


def load_env_files() -> None:
    for env_path in (
        ROOT_DIR / ".env.local",
        ROOT_DIR / ".env",
        ROOT_DIR.parent / ".env.local",
        ROOT_DIR.parent / ".env",
    ):
        if not env_path.is_file():
            continue
        try:
            for raw_line in env_path.read_text(encoding="utf-8", errors="ignore").splitlines():
                line = raw_line.strip()
                if not line or line.startswith("#") or "=" not in line:
                    continue
                k, v = line.split("=", 1)
                k = k.strip()
                v = v.strip().strip('"').strip("'")
                if k and k not in os.environ:
                    os.environ[k] = v
        except Exception:
            pass


def locate_oer_root() -> Path:
    for name in ("materiały-źródłowe", "materialy-zrodlowe"):
        candidate = ROOT_DIR / name
        if candidate.is_dir():
            return candidate
    return ROOT_DIR / "materiały-źródłowe"


def infer_pdf_month(name: str) -> str:
    low = name.lower()
    if "czerwiec" in low or "-2206" in low or "-2306" in low or "-2406" in low:
        return "czerwiec"
    if "sierpien" in low or "08" in re.findall(r"-(?:21|22|23|24)(\d{2})", low):
        return "sierpien"
    if "pokaz" in low:
        return "pokazowy"
    if "probn" in low or "próbn" in low:
        return "probny"
    return "maj"


def find_exam_pdf(subject: str, year: int, month: str) -> Path | None:
    oer_root = locate_oer_root()
    folder_name = "Biologia" if subject == "biologia" else "Chemia"
    year_dir = oer_root / subject / folder_name / str(year)
    if not year_dir.is_dir():
        return None
    pdfs = sorted(year_dir.glob("*.pdf"))
    candidates: list[Path] = []
    for pdf in pdfs:
        low = pdf.name.lower()
        if any(skip in low for skip in ("karta", "odpowiedzi", "zasady", "model", "-n.pdf", "_n.pdf")):
            continue
        if infer_pdf_month(pdf.name) != month:
            continue
        candidates.append(pdf)
    for pdf in candidates:
        low = pdf.name.lower()
        if "arkusz" in low or low.startswith(("ebip", "echp", "mbi", "mch")):
            return pdf
    return candidates[0] if candidates else None


def find_scoring_pdf(subject: str, year: int, month: str) -> Path | None:
    oer_root = locate_oer_root()
    folder_name = "Biologia" if subject == "biologia" else "Chemia"
    year_dir = oer_root / subject / folder_name / str(year)
    if not year_dir.is_dir():
        return None
    pdfs = sorted(year_dir.glob("*.pdf"))
    for pdf in pdfs:
        low = pdf.name.lower()
        if any(tag in low for tag in ("zasady", "model", "-n.pdf", "_n.pdf")) and infer_pdf_month(pdf.name) == month:
            return pdf
    return None


def strip_rubric_noise(text: str) -> str:
    """Removes interleaved CKE curriculum requirement blocks & rubric boilerplate lines (both 2015 and 2023 formulas)."""
    if not text:
        return ""

    # 1. Multi-line scrubs for narrow vertical curriculum columns interleaved across PDF lines
    cleaned = text
    cleaned = re.sub(
        r"Wymagania\s+ogólne\s+Wymagania\s+szczegółowe[\s\S]{0,1200}?(?=Schemat\s+punktowania|Zasady\s+oceniania|Przykładow|Rozwiązani|\n\s*cholera\b|$)",
        "\n",
        cleaned,
        flags=re.IGNORECASE,
    )
    cleaned = re.sub(
        r"(?:^|\s)(?:I|II|III|IV|V|VI|VII|VIII|IX|X|XI)\.\s*(?:Postawa|Wykorzystanie|Rozumowanie|Opanowanie|Poznanie|Pogłębienie|Poszukiwanie|Korzystanie)[\s\S]{0,420}?(?:ekosystemów\.?|problemów\.?|informacji\.?|praktycznych\.?|życia\.?|\[\…\]\.?)",
        "\n",
        cleaned,
        flags=re.IGNORECASE,
    )
    cleaned = re.sub(
        r"(?:III|IV)\s+etap\s+edukacyjny[\s\S]{0,480}?(?=Przykładow|Rozwiązani|Schemat\s+punktowania|Zasady\s+oceniania|\uf0a7|•|$)",
        "\n",
        cleaned,
        flags=re.IGNORECASE,
    )
    cleaned = re.sub(
        r"Zdający\s*:?[\s\S]{0,380}?(?:\[\…\]\.?|\.\s*(?=\n|$))",
        "\n",
        cleaned,
        flags=re.IGNORECASE,
    )
    # 2. Inline fragments, rubric notes & PDF footer watermarks
    inline_patterns = (
        r"Więcej\s+arkuszy\s+znajdziesz\s+na\s+stronie\s*:?\s*\S+",
        r"(?:I+\.?\s*)?(?:Rozumowanie\s+)?i\s+zastosowanie\s+nabytej\s+wiedzy\s+do\s+rozwiązywania\s+problemów\.?",
        r"(?:I+\.?\s*)?Wykorzystanie\s+i\s+tworzenie\s+informacji\.?",
        r"(?:I+\.?\s*)?i\s+tworzenie\s+informacji\.?",
        r"(?:III\.?\s*)?Opanowanie\s+czynności\s+praktycznych\.?",
        r"czynności\s+praktycznych\.?",
        r"przedstawia\s+związki\s+między\s+strukturą[\s\S]{0,100}?życia\s*(?:\[\…\])?\.?",
        r"opisuje,\s*porządkuje\s+i\s+rozpoznaje\s+organizmy\s*(?:\[\…\])?\.?",
        r"objaśnia\s+funkcjonowanie\s+organizmu\s+ludzkiego[\s\S]{0,100}?złożoności\s*(?:\[\…\])?\.?",
        r"budowy\s+i\s+funkcjonowania\s+organizmu\s+ludzkiego\.?",
        r"stosuje\s+regułę\s+przekory[\s\S]{0,120}?(?:\[\…\]\.?|dynamicznej\.?)",
        r"wymienia\s+najważniejsze\s+(?:choroby|protisty)[\s\S]{0,180}?(?:\)\s*\[\…\]\.?|\)\.)",
        r"\((?:kolejność\s+(?:nie\s+ma\s+znaczenia|dowolna)|(?:odpowiedź\s+)?wybierz\s+spośród[^)]*|dopuszczalne\s*:[^)]*|dopuszcza\s+się[^)]*|nie\s+wymaga\s+się[^)]*|odpowiedź\s+dopuszczalna[^)]*)\)",
        r"(?:[;,]\s*)?\bodpowiedź\s+dopuszczalna\s*:?\s*[^.;\n]*",
        r"[^.;\n]*?(?:niewłaściwa\s+forma\s+zapisu|brak\s+odpowiedzi|błędny\s+wybór|brak\s+zaznaczenia)[^.\n]*\.?",
        r"\b(?:poprawne\s+opisanie\s+(?:słupków|osi|wykresu)|opisanie\s+osi)\s*:\s*",
        r"\.\s*\(\d+[–-]\d+\)\s*",
        r"\[\s*…?\s*\]",
        r"(?:(?<=\s)|(?<=\.))organizmy\b[\s\[\]….;,]*(?=\s*$|\n)",
    )
    for pat in inline_patterns:
        cleaned = re.sub(pat, " ", cleaned, flags=re.IGNORECASE | re.MULTILINE)

    # 3. Line-by-line filter
    clean_lines: list[str] = []
    for raw_ln in cleaned.splitlines():
        ln = re.sub(r"\s+", " ", raw_ln).strip()
        if not ln:
            continue
        if RUBRIC_LINE_RE.match(ln) or RUBRIC_FRAGMENT_RE.search(ln):
            continue
        if re.match(r"^(?:0|1|2|3|4)\s*p(?:kt)?\.?\s*[–-]", ln, re.IGNORECASE):
            continue
        if re.match(r"^(?:Dopuszcza\s+się|Należy\s+uznać|Nie\s+uznaje\s+się|Za\s+sam\s+wybór|Uwaga[!:])", ln, re.IGNORECASE):
            continue
        if re.match(r"^\d+(?:\.\d+)?\.\s*\(\d+[–-]\d+\)\s*$", ln):
            continue
        clean_lines.append(ln)
    return "\n".join(clean_lines)


SCI_TOKEN_MAP: dict[str, str] = {
    "H2O": "H₂O",
    "H2O2": "H₂O₂",
    "CO2": "CO₂",
    "CO": "CO",
    "O2": "O₂",
    "O3": "O₃",
    "N2": "N₂",
    "H2": "H₂",
    "Cl2": "Cl₂",
    "Br2": "Br₂",
    "I2": "I₂",
    "F2": "F₂",
    "NH3": "NH₃",
    "CH4": "CH₄",
    "C2H6": "C₂H₆",
    "C2H4": "C₂H₄",
    "C2H2": "C₂H₂",
    "C3H8": "C₃H₈",
    "C4H10": "C₄H₁₀",
    "C6H6": "C₆H₆",
    "C6H12O6": "C₆H₁₂O₆",
    "C12H22O11": "C₁₂H₂₂O₁₁",
    "C2H5OH": "C₂H₅OH",
    "CH3OH": "CH₃OH",
    "CH3COOH": "CH₃COOH",
    "CH3CHO": "CH₃CHO",
    "CH3COO": "CH₃COO",
    "H2SO4": "H₂SO₄",
    "H2SO3": "H₂SO₃",
    "HNO3": "HNO₃",
    "HNO2": "HNO₂",
    "H3PO4": "H₃PO₄",
    "H2CO3": "H₂CO₃",
    "H2S": "H₂S",
    "Na2CO3": "Na₂CO₃",
    "K2CO3": "K₂CO₃",
    "CaCO3": "CaCO₃",
    "MgCO3": "MgCO₃",
    "BaCO3": "BaCO₃",
    "NaHCO3": "NaHCO₃",
    "Na2SO4": "Na₂SO₄",
    "K2SO4": "K₂SO₄",
    "CaSO4": "CaSO₄",
    "CuSO4": "CuSO₄",
    "BaSO4": "BaSO₄",
    "FeSO4": "FeSO₄",
    "Fe2(SO4)3": "Fe₂(SO₄)₃",
    "Al2(SO4)3": "Al₂(SO₄)₃",
    "Fe2O3": "Fe₂O₃",
    "Fe3O4": "Fe₃O₄",
    "Al2O3": "Al₂O₃",
    "Cr2O3": "Cr₂O₃",
    "MnO2": "MnO₂",
    "SO2": "SO₂",
    "SO3": "SO₃",
    "NO2": "NO₂",
    "N2O": "N₂O",
    "N2O4": "N₂O₄",
    "N2O5": "N₂O₅",
    "P4O10": "P₄O₁₀",
    "P2O5": "P₂O₅",
    "SiO2": "SiO₂",
    "CaCl2": "CaCl₂",
    "BaCl2": "BaCl₂",
    "MgCl2": "MgCl₂",
    "FeCl2": "FeCl₂",
    "FeCl3": "FeCl₃",
    "AlCl3": "AlCl₃",
    "CuCl2": "CuCl₂",
    "ZnCl2": "ZnCl₂",
    "NH4Cl": "NH₄Cl",
    "NH4NO3": "NH₄NO₃",
    "(NH4)2SO4": "(NH₄)₂SO₄",
    "AgNO3": "AgNO₃",
    "Ca(NO3)2": "Ca(NO₃)₂",
    "Cu(NO3)2": "Cu(NO₃)₂",
    "KMnO4": "KMnO₄",
    "K2Cr2O7": "K₂Cr₂O₇",
    "K2CrO4": "K₂CrO₄",
    "Ca(OH)2": "Ca(OH)₂",
    "Ba(OH)2": "Ba(OH)₂",
    "Mg(OH)2": "Mg(OH)₂",
    "Fe(OH)2": "Fe(OH)₂",
    "Fe(OH)3": "Fe(OH)₃",
    "Al(OH)3": "Al(OH)₃",
    "Cu(OH)2": "Cu(OH)₂",
    "Zn(OH)2": "Zn(OH)₂",
    "Cr(OH)3": "Cr(OH)₃",
    "NADH2": "NADH₂",
    "FADH2": "FADH₂",
    "Na2O": "Na₂O",
    "K2O": "K₂O",
    "NaHSO4": "NaHSO₄",
    "KHSO4": "KHSO₄",
    "CaO": "CaO",
    "PBr3": "PBr₃",
    "PCl3": "PCl₃",
    "PCl5": "PCl₅",
    "H3PO3": "H₃PO₃",
    "CaC2": "CaC₂",
    "Al4C3": "Al₄C₃",
    "K2SiO3": "K₂SiO₃",
    "Na2CrO4": "Na₂CrO₄",
    "BaCrO4": "BaCrO₄",
    "MgSiO3": "MgSiO₃",
    "C2H5": "C₂H₅",
    "C3H7": "C₃H₇",
    "C4H9": "C₄H₉",
    "C6H5": "C₆H₅",
    "C6H4": "C₆H₄",
    "C17H35": "C₁₇H₃₅",
    "C17H33": "C₁₇H₃₃",
    "C15H31": "C₁₅H₃₁",
    "CH3": "CH₃",
    "CH2": "CH₂",
    "NH2": "NH₂",
    "COOH": "COOH",
    "OCOCH3": "OCOCH₃",
    "NH4": "NH₄",
    "H3O": "H₃O",
}

SCI_IONS: list[tuple[str, str]] = [
    (r"\bCr2O7\s*\^?\s*2[-−]", "Cr₂O₇²⁻"),
    (r"\bSO4\s*\^?\s*2[-−]", "SO₄²⁻"),
    (r"\bSO3\s*\^?\s*2[-−]", "SO₃²⁻"),
    (r"\bCO3\s*\^?\s*2[-−]|\bCO\s*2\s*[−-]\s*3\b", "CO₃²⁻"),
    (r"\bHPO4\s*\^?\s*2[-−]", "HPO₄²⁻"),
    (r"\bPO4\s*\^?\s*3[-−]", "PO₄³⁻"),
    (r"\bH2PO4\s*[-−]", "H₂PO₄⁻"),
    (r"\bHCO3\s*[-−]", "HCO₃⁻"),
    (r"\bMnO4\s*[-−]", "MnO₄⁻"),
    (r"\bNO3\s*[-−]", "NO₃⁻"),
    (r"\bNO2\s*[-−]", "NO₂⁻"),
    (r"\bCH3COO\s*[-−]", "CH₃COO⁻"),
    (r"\bNH4\s*\+", "NH₄⁺"),
    (r"\bH3O\s*\+", "H₃O⁺"),
    (r"\bNADP\s*\+", "NADP⁺"),
    (r"\bNAD\s*\+", "NAD⁺"),
    (r"\b(\d*)\s*e\s*[-−](?=\s|$|[,.;:)\]+])", r"\1e⁻"),
    (r"\bOH\s*[-−](?=\s|$|[,.;:)\]])", "OH⁻"),
    (r"\bH\s*\+(?=\s|$|[,.;:)\]])", "H⁺"),
    (r"\bNa\s*\+(?=\s|$|[,.;:)\]])", "Na⁺"),
    (r"\bK\s*\+(?=\s|$|[,.;:)\]])", "K⁺"),
    (r"\bAg\s*\+(?=\s|$|[,.;:)\]])", "Ag⁺"),
    (r"\bLi\s*\+(?=\s|$|[,.;:)\]])", "Li⁺"),
    (r"\bCl\s*[-−](?=\s|$|[,.;:)\]])", "Cl⁻"),
    (r"\bBr\s*[-−](?=\s|$|[,.;:)\]])", "Br⁻"),
    (r"\bI\s*[-−](?=\s|$|[,.;:)\]])", "I⁻"),
    (r"\bF\s*[-−](?=\s|$|[,.;:)\]])", "F⁻"),
    (r"\bCa\s*\^?\s*2\s*\+", "Ca²⁺"),
    (r"\bMg\s*\^?\s*2\s*\+", "Mg²⁺"),
    (r"\bBa\s*\^?\s*2\s*\+", "Ba²⁺"),
    (r"\bCu\s*\^?\s*2\s*\+", "Cu²⁺"),
    (r"\bZn\s*\^?\s*2\s*\+", "Zn²⁺"),
    (r"\bFe\s*\^?\s*3\s*\+", "Fe³⁺"),
    (r"\bFe\s*\^?\s*2\s*\+", "Fe²⁺"),
    (r"\bAl\s*\^?\s*3\s*\+", "Al³⁺"),
    (r"\bCr\s*\^?\s*3\s*\+", "Cr³⁺"),
]

_SCI_FORMULA_PATTERN = re.compile(
    "(?<![A-Za-z0-9_])("
    + "|".join(re.escape(k) for k in sorted(SCI_TOKEN_MAP.keys(), key=len, reverse=True))
    + ")(?![A-Za-z0-9_+−-])"
)


_SUPERSCRIPT_DIGITS = str.maketrans("-−0123456789", "⁻⁻⁰¹²³⁴⁵⁶⁷⁸⁹")
_SUBSCRIPT_DIGITS = str.maketrans("0123456789", "₀₁₂₃₄₅₆₇₈₉")


def _to_superscript(s: str) -> str:
    return s.translate(_SUPERSCRIPT_DIGITS)


def _to_subscript(s: str) -> str:
    return s.translate(_SUBSCRIPT_DIGITS)


def normalize_sci_unicode(text: str) -> str:
    """Normalizes chemistry/physics formulas, ions, arrows, and Wingdings/CMap PDF symbols into clean Unicode."""
    if not text:
        return ""
    out = html.unescape(text)

    # Specific PDF font-encoding repairs
    out = re.sub(
        r"\u0adb\u0ad9\s*=\s*\n?\s*\u0adb\s+\u0ada\s+\u0ad9\s+\u0adb\s*\n?\s*\u0adb\s+\u0ada\s+\u0ad9\s+\u0adb",
        "20 = (2 1 0 2) / (2 1 0 2)",
        out,
    )
    out = out.replace("\u0adb", "2").replace("\u0ad9", "0").replace("\u0ada", "1")
    out = re.sub(r"\u0be3\s*\u0bc6\s*\n?\s*\u0bcb\s*\u0bcd", "(p · M) / (R · T)", out)
    out = out.replace("\u0bcd→", "T →").replace("\u0bcd", "T")
    out = re.sub(r"\u1231[⎯─\-]*\u122e", " ⇌ ", out)
    out = re.sub(r"\u1231[⎯─\-→>]*", " ⇌ ", out)
    out = re.sub(r"[⎯─\-<]*\u122e", " ⇌ ", out)
    out = re.sub(r"←[⎯─\-]+[⎯─→]*", " ⇌ ", out)
    out = re.sub(r"[⎯─]{2,}→", " → ", out)

    glyph_map = {
        "\u123e": "[",
        "\u123f": "]",
        "\u1242": "[",
        "\u1243": "]",
        "\u0d63": "[",
        "\u0d67": "]",
        "\u0d6c": "(",
        "\u0d70": ")",
        "\u0d5c": "{",
        "\u0b3e": "⁺",
        "\u0b3f": "⁻",
        "\u0b36": "²",
        "\u0b34": "₀",
        "\u0b78": "₀",
        "\u0b5f": "ₐ",
        "\uf0e6": "(",
        "\uf0e7": "(",
        "\uf0e8": "(",
        "\uf0f6": ")",
        "\uf0f7": ")",
        "\uf0f8": ")",
        "\uf0e9": "[",
        "\uf0ea": "[",
        "\uf0eb": "[",
        "\uf0f9": "]",
        "\uf0fa": "]",
        "\uf0fb": "]",
        "\uf0e1": "⟨",
        "\uf0f1": "⟩",
        "\uf080": " ⇌ ",
        "\uf0de": " ⇒ ",
        "\uf0ae": " → ",
        "\uf022": " → ",
        "\uf0ab": " ⇌ ",
        "\uf0a7": "•",
        "\uf0b7": "•",
        "\uf0d7": "·",
        "\uf0b4": "·",
        "\uf0b1": "±",
        "\uf044": "Δ",
        "\uf0b0": "°",
        "\uf02d": "−",
        "\uf073": "σ",
        "\uf067": "γ",
        "\uf061": "α",
        "\uf062": "β",
        "\uf0b3": "≥",
        "\uf0a3": "≤",
        "\uf0b9": "≠",
        "\uf0bb": "≈",
    }
    for g, rep in glyph_map.items():
        if g in out:
            out = out.replace(g, rep)

    # Strip any remaining PUA glyphs and normalize Mathematical Bold/Italic (U+1D400..U+1D7FF)
    out = re.sub(r"[\uE000-\uF8FF]", "", out)
    out = "".join(
        unicodedata.normalize("NFKC", ch) if 0x1D400 <= ord(ch) <= 0x1D7FF else ch
        for ch in out
    )

    out = re.sub(r"\s*<[-=]+>\s*|⇄", " ⇌ ", out)
    out = re.sub(r"\s*-->\s*|\s*->\s*", " → ", out)
    out = re.sub(r"\s*==>\s*|\s*=>\s*", " ⇒ ", out)
    out = re.sub(r"\b[Dd]elta\s*([HUGS])\b", r"Δ\1", out)
    out = re.sub(r"(\d)\s*(?:st\.\s*C|°\s*C|oC)\b", r"\1 °C", out)
    out = re.sub(
        r"\b(g|mol|dm|cm|m|s)\s*[·*]\s*(mol|dm|cm|s)\s*(?:\^\s*)?([−-]?\d)\b",
        lambda m: f"{m.group(1)}·{m.group(2)}{_to_superscript(m.group(3))}",
        out,
    )

    # Rejoin spaced carbon/hydrogen PDF OCR fragments like "C H3", "C H2", "C H₂"
    out = re.sub(r"\bC\s+H([23₂₃]?)\b", r"CH\1", out)

    for pat, rep in SCI_IONS:
        out = re.sub(pat, rep, out)

    out = _SCI_FORMULA_PATTERN.sub(lambda m: SCI_TOKEN_MAP[m.group(1)], out)
    # Catch compound organic group chains like (CH3)2, CH3CH(OH)CH2CH3, CH3–CH2–CH3, C6H5Cl
    out = re.sub(
        r"(?<![A-Za-z0-9_])(CH|NH|C6H|C2H|C3H|C4H|SO|NO|PO|SiO|CrO|AlO|MnO)([2-9])(?![0-9A-Za-z])",
        lambda m: f"{m.group(1)}{_to_subscript(m.group(2))}",
        out,
    )
    out = re.sub(
        r"(CH|NH|OH|Cl|Br|NO|SO)([2-4])(?=[A-Z(])",
        lambda m: f"{m.group(1)}{_to_subscript(m.group(2))}",
        out,
    )
    out = re.sub(r"\)(2|3|4)(?![0-9])", lambda m: f"){_to_subscript(m.group(1))}", out)
    out = re.sub(r"CH₃(?=[A-Z(])", "CH₃", out)
    out = out.replace("CH3", "CH₃").replace("CH2", "CH₂").replace("NH2", "NH₂")
    out = re.sub(r"[ \t]{2,}", " ", out).strip()
    return out


_PROSE_LUB_PAT = re.compile(
    r"(?:„walcz\s+lub\s+uciekaj”|chloroplastach\s+lub\s+mitochondriach|"
    r"tkankach\s+lub\s+narządach|fosforylacji\s+cyklicznej\s+lub\s+niecyklicznej|"
    r"pnia\s+lub\s+korzeni|eliminacji\s+laktozy\s+lub\s+uzupełniania\s+laktazy|"
    r"pokolenia\s+I\s+lub\s+III|reakcjami\s+lub\s+cechami|"
    r"atomów\s+wodoru\s+lub\s+który\s+ma\s+więcej|równaniem\s+lub\s+wzorem|"
    r"matrycy\s+RNA\s+lub\s+DNA|białek\s+lub|kationów\s+lub)",
    re.IGNORECASE,
)


def _strip_line_lub_alternatives(txt: str) -> str:
    """Strips rubric synonym alternatives (LUB/ALBO, case-insensitive) per line without cutting natural prose phrases."""
    if not txt:
        return ""
    out = re.sub(r"\s*\(\s*(?:LUB|ALBO)\b[^)]*\)", "", txt, flags=re.IGNORECASE)
    out = re.sub(r"^(?:LUB|ALBO)\b\s*", "", out, flags=re.IGNORECASE).strip()

    prose_spans = [m.span() for m in _PROSE_LUB_PAT.finditer(out)]
    for m in re.finditer(r"(?:[,;.]?\s*)\b(?:LUB|ALBO)\b", out, flags=re.IGNORECASE):
        ms, me = m.span()
        if any(ps <= ms and me <= pe for ps, pe in prose_spans):
            continue
        prefix = out[:ms]
        if prefix.count("(") > prefix.count(")"):
            continue
        if prefix.count("„") > prefix.count("”"):
            continue
        cand = prefix.rstrip(" ,;:")
        if cand:
            return cand.strip()
    out = re.sub(r"\[\s*…?\s*\]", "", out)
    return re.sub(r"\s+\borganizmy\b[\s\[\]….;]*$", "", out, flags=re.IGNORECASE).strip()


def clean_cell_answer(raw: str | None) -> str:
    """
    Distills a scoring-key table cell into the single clean student answer
    suitable for writing inside an empty exam table cell.
    """
    if not raw:
        return ""
    txt = re.sub(r"\s+", " ", raw.replace("\n", " ")).strip()
    if not txt:
        return ""

    # Reject pure table chrome / rubric headers accidentally matched
    if txt.lower() in {"rozwiązanie", "przykładowe rozwiązanie", "ocena", "lp.", "stwierdzenie", "odpowiedź"}:
        return ""

    # Join broken chemical/enzyme subscripts like "E 2" -> "E2", "CO 2" -> "CO2"
    txt = re.sub(r"\b([A-Za-z])\s+(\d)\b", r"\1\2", txt)
    # Remove bracketed optional hint like "N (T)" -> "N"
    txt = re.sub(r"^([NT])\s*\([NT]\)$", r"\1", txt)

    # Trim inline "LUB" / "ALBO" synonym alternatives case-insensitively outside balanced parens
    txt = _strip_line_lub_alternatives(txt)

    if " / " in txt:
        parts = [p.strip() for p in txt.split(" / ") if p.strip()]
        # Specific CKE Biologia 2022 1.1 canonical mitochondrial membrane phrase
        for p in parts:
            low_p = p.lower()
            if "wewnętrzn" in low_p and "błona mitochondrium" in low_p:
                return "wewnętrzna błona mitochondrium"
        if parts:
            txt = parts[0]

    # Fix unmatched trailing ')' from multiline slash split (e.g. "deaminacja)" -> "deaminacja")
    if txt.endswith(")") and "(" not in txt:
        txt = txt[:-1].strip()
    if txt.startswith("(") and ")" not in txt:
        txt = txt[1:].strip()

    return normalize_sci_unicode(txt.strip())


def extract_concise_answer(official_key: str) -> tuple[str, list[str]]:
    """
    Distills an official CKE scoring criterion into:
      1) concise inline fill text suitable for handwriting onto PDF answer lines,
      2) optional single-letter multiple-choice marks (e.g. ['B'] or ['A', 'D']).
    """
    cleaned = official_key.strip()
    if not cleaned:
        return "", []

    solution_part = ""
    sol_match = re.search(
        r"\b(?:Przykładowe\s+poprawne\s+odpowiedzi|Przykłady\s+poprawnej\s+odpowiedzi|Przykładowe\s+rozwiązania|Przykładowe\s+odpowiedzi|Poprawne\s+odpowiedzi|Przykładowe\s+rozwiązanie|Przykładowa\s+odpowiedź|Poprawna\s+odpowiedź|Rozwiązanie)\s*:?\s*([\s\S]+)",
        cleaned,
        flags=re.IGNORECASE,
    )
    if sol_match:
        solution_part = sol_match.group(1)
    else:
        # Check if answers sit AFTER the Schemat punktowania / 0 p. block (common in 2018-2019 keys)
        post_rubric = re.search(
            r"0\s*p(?:kt)?\.?\s*[–-][^\n]*(?:\n[^\n]*?)?\n\s*\n\s*([^\n][\s\S]+)$",
            cleaned,
            flags=re.IGNORECASE,
        )
        if post_rubric and strip_rubric_noise(post_rubric.group(1)).strip():
            solution_part = post_rubric.group(1)
        else:
            solution_part = re.split(
                r"\b(?:Schemat\s+punktowania|Zasady\s+oceniania)\b",
                cleaned,
                maxsplit=1,
                flags=re.IGNORECASE,
            )[0]
            solution_part = re.sub(
                r"^(?:Zadanie\s+\d+(?:\.\d+)?\.?|\d+\.\d+\.?)(?:\s*\([^)]*\))?\s*:?\s*",
                "",
                solution_part.strip(),
                flags=re.IGNORECASE,
            )

    solution_part = re.split(
        r"\n\s*(?:Schemat\s+punktowania|Zasady\s+oceniania|Uwag[ai]\s*:|Nie\s+uznaje\s+się|Dopuszcza\s+się|Załącznik\s+nr)",
        solution_part,
        maxsplit=1,
        flags=re.IGNORECASE,
    )[0]

    stripped = strip_rubric_noise(solution_part)
    if len(stripped) < 1:
        fallback_clean = strip_rubric_noise(cleaned)
        m = re.search(r"1\s*p(?:kt)?\.?\s*[–-]\s*([^\n]+)", fallback_clean)
        stripped = m.group(1).strip() if m else fallback_clean

    # Take first clean example answer when multiple paraphrases or "Sposób 2." / "Rozwiązanie II" exist
    first_solution = re.split(
        r"(?:\n\s*Sposób\s+2\.|\n\s*Rozwiązanie\s+II\b|\n\s*ALBO\b)",
        stripped,
        maxsplit=1,
        flags=re.IGNORECASE,
    )[0].strip()

    compound_mc_prefix = ""
    if "•" in first_solution or "\uf0a7" in first_solution:
        parts = [p.strip() for p in re.split(r"[•\uf0a7]", first_solution) if p.strip()]
        if parts:
            preamble = parts[0]
            is_preamble_label = (
                preamble.endswith(":")
                or bool(
                    re.match(
                        r"^(?:(?:[1-4]\.\s*)?[A-F]\b[\s\S]{0,60}:?|[A-F]\s*\n|\s*(?:Przykładowe|Nazwa|Uzasadnienie|Wyjaśnienie))",
                        preamble,
                        flags=re.IGNORECASE,
                    )
                )
            )
            if len(parts) >= 2 and is_preamble_label:
                mc_lead = re.search(r"(?:^|\b)([A-F])\b", preamble)
                if mc_lead:
                    compound_mc_prefix = mc_lead.group(1)
                first_solution = parts[1]
            else:
                first_solution = parts[0]

    first_solution = re.sub(
        r"^[.,;:–-]+\s*",
        "",
        first_solution,
    )
    first_solution = re.sub(
        r"^\s*(?:Sposób\s+1\.|Rozwiązanie\s+I\b|Rozstrzygnięcie\s*:?|Przykładowe\s+wyjaśnienia\s*:?|Przykładowe\s+uzasadnienie\s*:?|Przykładowe\s+rozwiązania\s*:?|Przykładowa\s+odpowiedź\s*:?|Poprawne\s+rozwiązanie\s*:?|Rozwiązanie\s*:?|Obserwacje\s*:?)\s*",
        "",
        first_solution,
        flags=re.IGNORECASE,
    )
    # Strip redundant printed prompt labels ("Nazwa wiązania:", "Uzasadnienie:") before fill answer
    first_solution = re.sub(
        r"^\s*(?:Nazwa\s+wiązania|Nazwa\s+(?:procesu|związku|etapu|tkanki|choroby|struktury)|Nazwa|Uzasadnienie|Wyjaśnienie|Przykład|Wniosek)\s*:\s*",
        "",
        first_solution,
        flags=re.IGNORECASE,
    )
    first_solution = re.sub(
        r"\s*(?:Przykładowe\s+wyjaśnienia|Przykładowe\s+rozwiązania)\s*:?\s*$",
        "",
        first_solution,
        flags=re.IGNORECASE,
    )

    lines = []
    for ln in first_solution.splitlines():
        ln_clean = re.sub(r"\s+", " ", ln).strip()
        if re.fullmatch(r"(?:LUB|ALBO)\.?", ln_clean, flags=re.IGNORECASE):
            break
        ln_clean = strip_rubric_noise(ln_clean).replace("\n", " ").strip()
        ln_clean = re.sub(r"^[.,;:–-]+\s*", "", ln_clean).strip()
        ln_clean = re.sub(
            r"^\s*(?:Poprawne\s+rozwiązanie|Przykładowe\s+rozwiązania|Przykładowe\s+wyjaśnienia|Przykładowe\s+uzasadnienia|Rozwiązanie)\s*:?\s*",
            "",
            ln_clean,
            flags=re.IGNORECASE,
        ).strip()
        ln_clean = _strip_line_lub_alternatives(ln_clean)
        if ln_clean:
            lines.append(ln_clean)

    concise = normalize_sci_unicode(" ".join(lines).strip())

    # Strip inline examiner/rubric meta-clauses and collapse LUB/ALBO synonyms cleanly
    concise = re.sub(
        r"\s*(?:Uwaga[!:]|Dopuszcza\s+się|Należy\s+uznać|Nie\s+uznaje\s+się|Za\s+sam\s+wybór|Schemat\s+punktowania|Zasady\s+oceniania|Wymagania\s+ogólne|Wymagania\s+szczegółowe)[\s\S]*$",
        "",
        concise,
        flags=re.IGNORECASE,
    ).strip()
    concise = re.sub(
        r"\s*(?:VI\.\s*Postawa\s+wobec|I\.\s*Poznanie\s+świata|\[\…\])[\s\S]*$",
        "",
        concise,
        flags=re.IGNORECASE,
    ).strip()
    concise = re.sub(
        r"\s+(?:Zadanie\s+\d+(?:\.\d+)?\.?|W\s+rozwiązaniu\s+zadania)[\s\S]*$",
        "",
        concise,
        flags=re.IGNORECASE,
    ).strip()
    concise = re.sub(
        r"^(?:zadania,\s*w\s+którym\s+|do\s+zadań\s+[\d.–-]+\s*)",
        "",
        concise,
        flags=re.IGNORECASE,
    ).strip()
    concise = re.sub(
        r"\((?:kolejność\s+(?:nie\s+ma\s+znaczenia|dowolna)|dopuszczalne[^)]*|wybierz\s+spośród[^)]*|dopuszcza\s+się[^)]*|odpowiedź\s+dopuszczalna[^)]*)\)",
        "",
        concise,
        flags=re.IGNORECASE,
    ).strip()
    concise = re.sub(r"(?:[;,]\s*)?\bodpowiedź\s+dopuszczalna\s*:?\s*[^.;\n]*", "", concise, flags=re.IGNORECASE).strip()
    concise = _strip_line_lub_alternatives(concise)
    concise = re.sub(r"…\s*([A-Za-z0-9]+)\s*…", r"\1", concise)
    concise = concise.replace("[…]", "")
    concise = re.sub(r"…+|\.{3,}", "", concise).strip(" ,;:")
    concise = re.sub(r"\s+\borganizmy\s*\.?$", "", concise, flags=re.IGNORECASE).strip()
    concise = re.sub(r"\s{2,}", " ", concise).strip()

    # Cap length cleanly at complete sentence/clause boundaries — NEVER append "..."
    if len(concise) > 290:
        sentences = re.split(r"(?<=[.!?])\s+(?=[A-ZŻŹĆĄŚĘŁÓŃ0-9])", concise)
        kept: list[str] = []
        total_len = 0
        for sent in sentences:
            if not sent.strip():
                continue
            if total_len + len(sent) + 1 <= 290 or not kept:
                kept.append(sent.strip())
                total_len += len(sent) + 1
            else:
                break
        concise = " ".join(kept).strip()
        if len(concise) > 310:
            for sep in (". ", "; ", ", ", " / ", " "):
                pos = concise.rfind(sep, 120, 305)
                if pos != -1:
                    concise = concise[:pos].rstrip(" ,;/")
                    break
            else:
                concise = concise[:305].rsplit(" ", 1)[0]

    marked: list[str] = []
    if compound_mc_prefix:
        marked = [compound_mc_prefix]
    elif len(concise) <= 24:
        mc_hits = re.findall(r"\b([A-F])\b", concise)
        if mc_hits:
            marked = mc_hits[:3]
    else:
        lead_choice = re.match(r"^(?:Odpowiedź\s*)?([A-F])(?:\s*[–-]\s*|\s+(?=[a-ząćęłńóśźż]))", concise)
        if lead_choice:
            marked = [lead_choice.group(1)]

    fallback_lines = [
        _strip_line_lub_alternatives(ln.strip())
        for ln in strip_rubric_noise(cleaned).splitlines()
        if ln.strip()
    ]
    fallback_str = " ".join(ln for ln in fallback_lines if ln)
    fallback_str = re.sub(r"…{2,}|\.{3,}", "", fallback_str)
    fallback_str = normalize_sci_unicode(re.sub(r"\s+", " ", fallback_str).strip())
    if len(fallback_str) > 240:
        fallback_str = fallback_str[:240].rsplit(" ", 1)[0].rstrip(" ,;:")
    return concise or fallback_str, marked


def _norm_label_tokens(txt: str) -> tuple[str, set[str]]:
    clean = re.sub(r"^(?:\d+[.)]\s*)", "", txt.strip()).rstrip(":").strip().lower()
    clean = re.sub(r"\s+", " ", clean)
    words = {
        w
        for w in re.findall(r"[a-ząćęłńóśźż0-9-]+", clean)
        if len(w) >= 2 and w not in {"w", "z", "na", "do", "od", "i", "lub", "oraz", "się", "jest", "które", "który", "której"}
    }
    return clean, words


def _strip_single_label_prefix(answer: str, label_text: str) -> str:
    if not answer or not label_text:
        return answer
    core = re.sub(r"^(?:\d+[.)]\s*)", "", label_text.strip()).rstrip(":").strip()
    if not core:
        return answer
    for cand in (label_text.strip().rstrip(":").strip(), core):
        if cand and len(cand) >= 4:
            pat = re.compile(rf"^\s*(?:\d+[.)]\s*)?{re.escape(cand)}\s*:\s*", re.IGNORECASE)
            if pat.match(answer):
                stripped = pat.sub("", answer, count=1).strip()
                if stripped:
                    return stripped
    return answer


def extract_per_segment_answers(
    official_key: str,
    dot_segments: list[dict[str, Any]],
) -> list[tuple[dict[str, Any], str]]:
    """
    Matches labeled dotted segments on an exam page (e.g. 3 rows of
    'Struktura I-rzędowa: ......') to per-line student-only answers without repeating labels.
    """
    labeled = [s for s in dot_segments if ":" in (s.get("labelText") or "")]
    if len(dot_segments) < 2 or len(labeled) < 2:
        return []

    raw = official_key.strip()
    if not raw:
        return []
    sol_match = re.search(
        r"\b(?:Przykładowe\s+poprawne\s+odpowiedzi|Przykłady\s+poprawnej\s+odpowiedzi|Przykładowe\s+rozwiązania|Przykładowe\s+odpowiedzi|Poprawne\s+odpowiedzi|Przykładowe\s+rozwiązanie|Przykładowa\s+odpowiedź|Poprawna\s+odpowiedź|Rozwiązanie)\s*:?\s*([\s\S]+)",
        raw,
        flags=re.IGNORECASE,
    )
    sol = sol_match.group(1) if sol_match else raw
    sol = re.split(
        r"\n\s*(?:Schemat\s+punktowania|Zasady\s+oceniania|Uwag[ai]\s*:|Nie\s+uznaje\s+się|Dopuszcza\s+się|Załącznik\s+nr)",
        sol,
        maxsplit=1,
        flags=re.IGNORECASE,
    )[0]
    stripped = strip_rubric_noise(sol)
    stripped = re.split(r"(?:\n\s*Sposób\s+2\.|\n\s*Rozwiązanie\s+II\b|\n\s*ALBO\b)", stripped, maxsplit=1, flags=re.IGNORECASE)[0]
    # If solution has multiple alternative bullet examples (e.g. Biologia 2024 14.1), keep first bullet block
    bullet_chunks = [b.strip() for b in re.split(r"(?:^|\n)\s*[•\uf0a7]\s*", stripped) if b.strip()]
    if bullet_chunks and sum(1 for s in labeled if s["labelText"].split(":", 1)[0].strip().lower() in bullet_chunks[0].lower()) >= 2:
        stripped = bullet_chunks[0]
    clean_lines: list[str] = []
    for ln in stripped.splitlines():
        s_ln = re.sub(r"\s+", " ", ln).strip(" •\uf0a7\t")
        if re.fullmatch(r"(?:LUB|ALBO)\.?", s_ln, flags=re.IGNORECASE):
            break
        cleaned_ln = _strip_line_lub_alternatives(s_ln)
        if cleaned_ln:
            clean_lines.append(cleaned_ln)
    joined = "\n".join(clean_lines)
    joined = re.sub(
        r"^\s*(?:Przykładowe\s+rozwiązania|Przykłady\s+poprawnej\s+odpowiedzi|Przykładowa\s+odpowiedź|Poprawne\s+rozwiązanie|Rozwiązanie|Odpowiedź)\s*:?\s*",
        "",
        joined,
        flags=re.IGNORECASE,
    )

    # Step A: Directly locate each segment's printed label in `joined` (handles inline label:ans pairs without newlines)
    direct_hits: list[tuple[int, int, int, str]] = []  # (start_pos, end_pos, seg_idx, post_colon_prefix)
    for seg_idx, seg in enumerate(dot_segments):
        seg_lbl = (seg.get("labelText") or "").strip()
        if ":" not in seg_lbl:
            continue
        pre_colon, post_colon = seg_lbl.split(":", 1)
        post_colon = post_colon.strip()
        raw_core = re.sub(r"^(?:\d+[.)]\s*)", "", pre_colon).strip()
        tokens = [re.escape(t) for t in re.split(r"\s+", raw_core) if t]
        if not tokens:
            continue

        # Flexible pattern supporting optional 'reakcji' or ', np.' before colon
        token_opts = [
            r"\s+".join(tokens),
        ]
        reduced = [t for t in tokens if t.lower() not in {"reakcji", "procesu"}]
        if reduced and len(reduced) != len(tokens):
            token_opts.append(r"(?:\s+(?:reakcji|procesu))?\s*".join(reduced))
        if len(tokens) >= 2:
            token_opts.append(r"(?:[^\n:]{0,40}?\b)?" + r"\s+".join(tokens[-min(3, len(tokens)):]))

        m_hit = None
        for tpat in token_opts:
            pat = re.compile(
                r"(?:^|[\s•\uf0a7.])(?:\d+[.)]\s*)?" + tpat + r"\s*(?:,\s*np\.?)?\s*:",
                re.IGNORECASE,
            )
            m_hit = pat.search(joined)
            if m_hit:
                break
        if m_hit:
            s_pos = m_hit.start()
            if joined[s_pos:s_pos + 1] in " \t\n•\uf0a7.":
                s_pos += 1
            direct_hits.append((s_pos, m_hit.end(), seg_idx, post_colon))

    direct_hits.sort(key=lambda x: x[0])
    unique_hits: list[tuple[int, int, int, str]] = []
    seen_segs: set[int] = set()
    for sp, ep, si, pc in direct_hits:
        if si in seen_segs:
            continue
        if unique_hits and sp < unique_hits[-1][1]:
            continue
        seen_segs.add(si)
        unique_hits.append((sp, ep, si, pc))

    def _finalize_seg_ans(raw_val: str, post_colon: str = "") -> str:
        ans = re.sub(r"\s+", " ", raw_val).strip()
        ans = re.sub(r"\[\s*…?\s*\]", "", ans).strip()
        ans = re.sub(r"\((?:odpowiedź\s+dopuszczalna|dopuszcza\s+się|kolejność[^)]*)[^)]*\)", "", ans, flags=re.IGNORECASE).strip()
        ans = re.sub(r"(?:[;,]\s*)?\bodpowiedź\s+dopuszczalna\b[\s\S]*$", "", ans, flags=re.IGNORECASE).strip()
        # Strip interleaved dual-column comparison labels (e.g. chemia 2022 8.1)
        ans = re.sub(r"W\s+części\s+dotyczącej\s+[^:]{2,25}:\s*", "", ans, flags=re.IGNORECASE).strip()
        ans = _strip_line_lub_alternatives(ans)
        ans = re.sub(r"\s+\borganizmy\b[\s\[\]….;]*$", "", ans, flags=re.IGNORECASE).strip()
        if post_colon and len(post_colon) >= 3:
            pc_pat = re.compile(rf"^{re.escape(post_colon)}\s+", re.IGNORECASE)
            if pc_pat.match(ans):
                trimmed_pc = pc_pat.sub("", ans, count=1).strip()
                if trimmed_pc:
                    ans = trimmed_pc
        if " / " in ans and len(ans) <= 36:
            ans = ans.split(" / ", 1)[0].strip()
        ans = normalize_sci_unicode(ans.strip(" ,;"))
        if len(ans) <= 32 and ans.endswith("."):
            ans = ans[:-1].strip()
        return ans

    # Special two-row Rozstrzygnięcie: / Uzasadnienie: where key begins directly with verdict before Uzasadnienie:
    if (
        len(unique_hits) == 1
        and len(dot_segments) >= 2
        and unique_hits[0][2] == 1
        and "rozstrzyg" in (dot_segments[0].get("labelText") or "").lower()
        and unique_hits[0][0] > 0
    ):
        verdict = _finalize_seg_ans(joined[: unique_hits[0][0]])
        justif = _finalize_seg_ans(joined[unique_hits[0][1] :])
        if verdict and justif:
            return [(dot_segments[0], verdict), (dot_segments[1], justif)]

    if len(unique_hits) >= 2:
        by_seg: list[tuple[dict[str, Any], str]] = []
        for idx, (sp, ep, si, pc) in enumerate(unique_hits):
            later_positions = [h[0] for h in direct_hits if h[0] > ep]
            nxt_sp = min(later_positions) if later_positions else len(joined)
            ans = _finalize_seg_ans(joined[ep:nxt_sp], pc)
            if ans:
                by_seg.append((dot_segments[si], ans))
        if len(by_seg) >= 2:
            return by_seg

    # Step B: Line/sentence colon pairs fallback + keyword scoring
    chunks = re.split(r"(?:\n+|[•\uf0a7]+|(?<=[.!?])\s+)", joined)
    pairs: list[tuple[str, str]] = []
    for ch in chunks:
        ch = ch.strip()
        if not ch or ":" not in ch:
            continue
        lbl_cand, val_raw = ch.split(":", 1)
        lbl_cand = lbl_cand.strip()
        val_raw = val_raw.strip(" \n•\uf0a7;")
        if lbl_cand.lower() in {"odpowiedź", "rozwiązanie", "stosunek fenotypów", "odpowiedź dopuszczalna"}:
            continue
        if val_raw:
            pairs.append((lbl_cand, val_raw))

    if len(pairs) < 2:
        return []

    used_pair_idx: set[int] = set()
    matched_results: list[tuple[dict[str, Any], str]] = []
    for seg_idx, seg in enumerate(dot_segments):
        seg_lbl = (seg.get("labelText") or "").strip()
        if not seg_lbl:
            continue
        seg_core, seg_words = _norm_label_tokens(seg_lbl)
        if not seg_words:
            continue

        best_idx = -1
        best_score = 0.0
        for p_idx, (p_lbl, _) in enumerate(pairs):
            if p_idx in used_pair_idx:
                continue
            p_core, p_words = _norm_label_tokens(p_lbl)
            if not p_words:
                continue
            score = 0.0
            if seg_core == p_core:
                score = 100.0
            elif seg_core in p_core or p_core in seg_core:
                score = 40.0 + len(seg_words & p_words) * 4.0
            else:
                inter = seg_words & p_words
                if not inter:
                    continue
                score = (len(inter) / max(len(seg_words), len(p_words))) * 30.0
            seg_nums = set(re.findall(r"\b(?:iii|ii|iv|i|\d+)\b", seg_core))
            p_nums = set(re.findall(r"\b(?:iii|ii|iv|i|\d+)\b", p_core))
            if seg_nums and p_nums:
                if seg_nums == p_nums:
                    score += 25.0
                else:
                    score -= 40.0
            if seg_idx == p_idx and len(pairs) == len(dot_segments):
                score += 5.0
            if score > best_score and score >= 15.0:
                best_score = score
                best_idx = p_idx

        if best_idx == -1:
            continue
        used_pair_idx.add(best_idx)
        ans = _finalize_seg_ans(pairs[best_idx][1])
        if ans:
            matched_results.append((seg, ans))

    if len(matched_results) < 2:
        return []
    return matched_results


def extract_truth_choices(sub: dict[str, Any], official_key: str, concise_answer: str) -> list[str]:
    choices: list[str] = []
    tbl = sub.get("interactiveTableData")
    if tbl and isinstance(tbl, dict):
        for row in tbl.get("rows", []):
            ans = str(row.get("correctAnswer", "")).strip().upper()
            if ans in ("P", "F"):
                choices.append(ans)
    if choices:
        return choices

    # Fallback: parse patterns like "1. – F; 2. – P" or "1. F, 2. P" from solution text
    sol_match = re.search(r"\bRozwiązanie\s*:?\s*([^\n]+)", official_key, flags=re.IGNORECASE)
    probe = sol_match.group(1) if sol_match else concise_answer
    paired = re.findall(r"(?:^|\b)[1-5][.)]?\s*(?:[–-]\s*)?([PF])\b", probe)
    if paired:
        return paired

    if re.fullmatch(r"[PF](?:\s*[,;/]\s*[PF]){1,4}", probe.strip()):
        return re.findall(r"[PF]", probe)

    return []


def _trim_clean(txt: str, limit: int) -> str:
    txt = re.sub(
        r"\s*\b(?:Schemat\s+punktowania|Zasady\s+oceniania|Wymagania\s+(?:ogólne|szczegółowe)|Dopuszcza\s+się|Należy\s+uznać|Nie\s+uznaje\s+się|Za\s+sam\s+wybór|poprawne\s+opisanie\s+(?:słupków|osi)|Uwaga[!:]|VI\.\s*Postawa\s+wobec|odpowiedź\s+dopuszczalna|\[\…\])[\s\S]*$",
        "",
        txt,
        flags=re.IGNORECASE,
    )
    txt = re.sub(r"[^.;]*?(?:niewłaściwa\s+forma\s+zapisu|brak\s+odpowiedzi|błędny\s+wybór|brak\s+zaznaczenia)[^.]*\.?", "", txt, flags=re.IGNORECASE)
    txt = _strip_line_lub_alternatives(txt)
    txt = re.sub(r"\[\s*…?\s*\]", "", txt)
    txt = re.sub(r"…\s*([A-Za-z0-9]+)\s*…", r"\1", txt)
    txt = re.sub(r"…+|\.{3,}", "", txt)
    txt = re.sub(r"\s+\borganizmy\b[\s\[\]….;]*$", "", txt, flags=re.IGNORECASE)
    txt = re.sub(r"\s+", " ", txt).strip()
    if len(txt) <= limit:
        return txt
    pos = txt.rfind(". ", 80, limit)
    if pos != -1:
        return txt[: pos + 1].strip()
    pos = txt.rfind("; ", 80, limit)
    if pos != -1:
        return txt[:pos].strip()
    return txt[:limit].rsplit(" ", 1)[0].rstrip(" ,;:")


def extract_margin_note(subtask: dict[str, Any]) -> str:
    verb = (subtask.get("operationalVerb") or "").strip()
    steps = subtask.get("animatedSteps") or []
    for st in steps:
        if st.get("phase") == "mechanizm" and st.get("explanationHtml"):
            plain = re.sub(r"<[^>]+>", " ", st["explanationHtml"])
            plain = re.sub(r"\s+", " ", plain).strip()
            plain = re.sub(r"^Przyczyna\s*→\s*Mechanizm\s*→\s*Skutek\s*\([^)]*\)\s*:?\s*", "", plain)
            plain_lines = [_strip_line_lub_alternatives(ln.strip()) for ln in strip_rubric_noise(plain).splitlines() if ln.strip()]
            plain = " ".join(plain_lines).strip()
            if plain:
                plain = normalize_sci_unicode(_trim_clean(plain, 210))
                return (f"[{verb}] " if verb else "") + plain
    key_lines: list[str] = []
    for ln in strip_rubric_noise(subtask.get("officialAnswerKey") or "").splitlines():
        s_ln = ln.strip()
        if re.fullmatch(r"(?:LUB|ALBO)\.?", s_ln, flags=re.IGNORECASE):
            break
        cleaned_ln = _strip_line_lub_alternatives(s_ln)
        if cleaned_ln:
            key_lines.append(cleaned_ln)
    key = " ".join(key_lines).strip()
    key = normalize_sci_unicode(_trim_clean(key, 180))
    return (f"[{verb}] " if verb else "") + key


def is_rubric_table(extracted: list[list[str | None]]) -> bool:
    flat = " ".join((c or "") for r in extracted for c in r).lower()
    return any(
        k in flat
        for k in (
            "wymagania ogólne",
            "wymaganie ogólne",
            "wymagania szczegółowe",
            "wymaganie szczegółowe",
            "rodzaj dokumentu:",
            "zdający",
            "wypełnia egzaminator",
            "kod pesel",
            "wypełnia zdający",
            "egzamin maturalny",
        )
    )


def extract_scoring_tables(scoring_pdf: Path | None) -> list[dict[str, Any]]:
    if not scoring_pdf or not scoring_pdf.is_file():
        return []
    tables: list[dict[str, Any]] = []
    doc = fitz.open(scoring_pdf)
    try:
        for pno in range(len(doc)):
            for tb in doc[pno].find_tables().tables:
                ext = tb.extract()
                if not ext or is_rubric_table(ext):
                    continue
                row_tokens: set[str] = set()
                for r in ext:
                    for c in r:
                        val = clean_cell_answer(c).lower()
                        if val:
                            for tok in re.findall(r"[a-ząćęłńóśźż0-9]{2,}", val):
                                row_tokens.add(tok)
                tables.append(
                    {
                        "page": pno + 1,
                        "rows": len(ext),
                        "cols": len(ext[0]) if ext else 0,
                        "extract": ext,
                        "tokens": row_tokens,
                    }
                )
    finally:
        doc.close()
    return tables


def is_pf_table(ext: list[list[str | None]]) -> bool:
    if not ext or len(ext[0]) < 2:
        return False
    pf_rows = 0
    for r in ext:
        tail = [re.sub(r"\s+", " ", (c or "")).strip().upper() for c in r[-2:]]
        if tail == ["P", "F"] or (tail and tail[-1] in ("P F", "P / F")):
            pf_rows += 1
    return pf_rows >= 2


def match_solved_table(
    exam_ext: list[list[str | None]],
    scoring_tables: list[dict[str, Any]],
) -> dict[str, Any] | None:
    if not exam_ext or not scoring_tables:
        return None
    erows = len(exam_ext)
    ecols = len(exam_ext[0])

    exam_tokens: set[str] = set()
    for r in exam_ext:
        for c in r:
            val = clean_cell_answer(c).lower()
            if val:
                for tok in re.findall(r"[a-ząćęłńóśźż0-9]{2,}", val):
                    exam_tokens.add(tok)

    best_score = 0
    best_cand: dict[str, Any] | None = None
    for cand in scoring_tables:
        if cand["rows"] != erows or cand["cols"] != ecols:
            continue
        overlap = len(exam_tokens & cand["tokens"])
        if overlap > best_score:
            best_score = overlap
            best_cand = cand
    return best_cand if best_score >= 2 else None


import heapq

def _is_printed_token(txt: str) -> bool:
    s = txt.strip()
    return bool(s) and not (set(s) <= {".", "_", "…", "-", "–"})


_BRACKET_UNIT_SLASH_RE = re.compile(
    r"^(?:mg/l|mg/dl|mg/ml|g/l|g/cm|kg/m|mol/dm|mol/l|kj/mol|j/mol|cm3/min|"
    r"dm3/mol|°c/min|m/s|km/h|p\s*/\s*f)$",
    re.IGNORECASE,
)
_BRACKET_TRANS = str.maketrans("₀₁₂₃₄₅₆₇₈₉⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻–—−", "01234567890123456789+----")
_BRACKET_RE = re.compile(r"\(([^()]{1,68}\s*/\s*[^()]{1,68})\)")
_MC_PAIR_RE = re.compile(r"^(?:([A-F])\s*([1-4])|([1-4])\s*([A-F]))$")


def _norm_bracket_opt(txt: str) -> str:
    t = txt.translate(_BRACKET_TRANS).lower()
    t = re.sub(r"[\s().,;:!?„”\"']+", "", t)
    # Put trailing +/- charge consistently at end so "hso-3" and "hso3-" match identically
    signs = "".join(ch for ch in t if ch in "+-")
    base = "".join(ch for ch in t if ch not in "+-")
    return base + signs


def _sort_words_visual(raw_words: list[Any]) -> list[tuple[float, float, float, float, str]]:
    """Groups PDF words by visual baseline center (stable against floating subscripts) then left-to-right."""
    items = [
        (float(w[0]), float(w[1]), float(w[2]), float(w[3]), str(w[4]).strip())
        for w in raw_words
        if str(w[4]).strip()
    ]
    items.sort(key=lambda w: (w[1] + w[3]) * 0.5)
    lines: list[list[Any]] = []
    for it in items:
        ym = (it[1] + it[3]) * 0.5
        if not lines or abs(ym - lines[-1][0]) > 7.8:
            lines.append([ym, [it]])
        else:
            lines[-1][1].append(it)
            big = [w for w in lines[-1][1] if (w[3] - w[1]) >= 7.5]
            if big:
                lines[-1][0] = sum((w[1] + w[3]) * 0.5 for w in big) / len(big)
    out: list[tuple[float, float, float, float, str]] = []
    for _, lw in lines:
        lw.sort(key=lambda w: w[0])
        out.extend(lw)
    return out


def _find_bracket_groups_on_words(
    raw_words: list[Any],
    pw: float,
    ph: float,
) -> list[dict[str, Any]]:
    words = _sort_words_visual(raw_words)
    groups: list[dict[str, Any]] = []
    i = 0
    n = len(words)
    while i < n:
        wtxt = words[i][4]
        if "(" in wtxt:
            buf: list[tuple[float, float, float, float, str]] = []
            depth = 0
            found_close = False
            for j in range(i, min(n, i + 30)):
                t = words[j][4]
                buf.append(words[j])
                depth += t.count("(") - t.count(")")
                if depth <= 0 and ")" in t:
                    found_close = True
                    break
            if found_close:
                joined = " ".join(x[4] for x in buf)
                if "/" in joined and "(" in joined and ")" in joined:
                    inside = joined[joined.find("(") + 1 : joined.rfind(")")]
                    inside_norm = inside.translate(_BRACKET_TRANS).strip()
                    if "/" in inside_norm and not _BRACKET_UNIT_SLASH_RE.match(inside_norm):
                        opts: list[list[tuple[float, float, float, float, str]]] = [[]]
                        for x0, y0, x1, y1, tok in buf:
                            parts = re.split(r"(\/)", tok)
                            for part in parts:
                                if part == "/":
                                    opts.append([])
                                else:
                                    cleaned = part.strip("().,;:!?„”\"'")
                                    if cleaned:
                                        w_tot = max(1.0, len(tok))
                                        lx = tok.find(cleaned)
                                        rx = lx + len(cleaned)
                                        sx0 = x0 + (x1 - x0) * (lx / w_tot)
                                        sx1 = x0 + (x1 - x0) * (rx / w_tot)
                                        opts[-1].append((sx0, y0, sx1, y1, cleaned))
                        opts_clean = [o for o in opts if o]
                        if len(opts_clean) >= 2 and all(len(" ".join(x[4] for x in o)) <= 68 for o in opts_clean):
                            opt_objs: list[dict[str, Any]] = []
                            for o in opts_clean:
                                otxt = " ".join(x[4] for x in o)
                                line_segs: list[list[tuple[float, float, float, float, str]]] = []
                                for tok_box in o:
                                    t_ym = (tok_box[1] + tok_box[3]) * 0.5
                                    if not line_segs or abs(t_ym - (line_segs[-1][0][1] + line_segs[-1][0][3]) * 0.5) > 7.8:
                                        line_segs.append([tok_box])
                                    else:
                                        line_segs[-1].append(tok_box)
                                pct_rects = [
                                    (
                                        round(min(tb[0] for tb in seg) / pw * 100.0, 2),
                                        round(min(tb[1] for tb in seg) / ph * 100.0, 2),
                                        round(max(tb[2] for tb in seg) / pw * 100.0, 2),
                                        round(max(tb[3] for tb in seg) / ph * 100.0, 2),
                                    )
                                    for seg in line_segs
                                ]
                                opt_objs.append(
                                    {
                                        "text": otxt,
                                        "norm": _norm_bracket_opt(otxt),
                                        "tokens": o,
                                        "pctRects": pct_rects,
                                    }
                                )
                            gkey = "/".join(o["norm"] for o in opt_objs)
                            groups.append(
                                {
                                    "options": opt_objs,
                                    "groupKey": gkey,
                                    "y0Pct": round(min(o["pctRects"][0][1] for o in opt_objs), 2),
                                    "y1Pct": round(max(o["pctRects"][-1][3] for o in opt_objs), 2),
                                }
                            )
                        i = i + len(buf)
                        continue
        i += 1
    return groups


def extract_scoring_bracket_choices(scoring_pdf: Path | None) -> dict[str, list[dict[str, Any]]]:
    """
    Extracts underlined / un-struck / bold chosen words inside `(opt1 / opt2)` groups
    directly from official CKE scoring key PDFs using drawings + font bold flags.
    """
    by_key: dict[str, list[dict[str, Any]]] = {}
    if not scoring_pdf or not scoring_pdf.is_file():
        return by_key
    doc = fitz.open(scoring_pdf)
    try:
        for pg in doc:
            pw = max(1.0, float(pg.rect.width))
            ph = max(1.0, float(pg.rect.height))
            draws = [
                d["rect"]
                for d in pg.get_drawings()
                if d.get("rect") and d["rect"].height < 3.8 and d["rect"].width > 4.0
            ]
            bold_rects: list[fitz.Rect] = []
            d = pg.get_text("dict")
            for b in d["blocks"]:
                for ln in b.get("lines", []):
                    for sp in ln.get("spans", []):
                        if (sp["flags"] & 16) or "bold" in sp["font"].lower():
                            bold_rects.append(fitz.Rect(sp["bbox"]))

            raw_w = pg.get_text("words")
            task_markers: list[tuple[float, str]] = []
            for wi, wd in enumerate(raw_w):
                wt = str(wd[4]).strip()
                if wi + 1 < len(raw_w) and wt.lower() == "zadanie":
                    nm = re.match(r"^(\d+(?:\.\d+)?)\.?$", str(raw_w[wi + 1][4]).strip())
                    if nm:
                        task_markers.append(((wd[1] / ph) * 100.0, nm.group(1)))

            for g in _find_bracket_groups_on_words(raw_w, pw, ph):
                gy = g["y0Pct"]
                owner_task = ""
                for ty, tn in task_markers:
                    if ty <= gy + 1.5:
                        owner_task = tn

                scores: list[tuple[float, float, float, int, str, str]] = []
                for idx, opt in enumerate(g["options"]):
                    ul_hits = st_hits = bold_hits = 0
                    tok_cnt = max(1, len(opt["tokens"]))
                    for x0, y0, x1, y1, _ in opt["tokens"]:
                        tr = fitz.Rect(x0, y0, x1, y1)
                        if any(
                            abs(dr.y0 - y1) <= 4.2
                            and min(dr.x1, x1) - max(dr.x0, x0) >= max(2.0, (x1 - x0) * 0.35)
                            for dr in draws
                        ):
                            ul_hits += 1
                        if any(
                            y0 + (y1 - y0) * 0.22 <= dr.y0 <= y1 - (y1 - y0) * 0.22
                            and min(dr.x1, x1) - max(dr.x0, x0) >= max(2.0, (x1 - x0) * 0.35)
                            for dr in draws
                        ):
                            st_hits += 1
                        if any(
                            br.intersects(tr)
                            and (min(br.x1, x1) - max(br.x0, x0)) >= max(2.0, (x1 - x0) * 0.35)
                            for br in bold_rects
                        ):
                            bold_hits += 1
                    scores.append((ul_hits / tok_cnt, st_hits / tok_cnt, bold_hits / tok_cnt, idx, opt["norm"], opt["text"]))

                chosen = None
                ul_pos = [s for s in scores if s[0] >= 0.45]
                if 0 < len(ul_pos) < len(scores):
                    chosen = max(ul_pos, key=lambda s: (s[0], s[2]))
                if not chosen:
                    non_st = [s for s in scores if s[1] < 0.4]
                    if 0 < len(non_st) < len(scores):
                        chosen = max(non_st, key=lambda s: (s[2], -s[1]))
                if not chosen:
                    b_pos = [s for s in scores if s[2] >= 0.45]
                    if 0 < len(b_pos) < len(scores):
                        chosen = b_pos[0]

                if chosen:
                    by_key.setdefault(g["groupKey"], []).append(
                        {
                            "chosen_norm": chosen[4],
                            "chosen_text": chosen[5],
                            "task_hint": owner_task,
                        }
                    )
    finally:
        doc.close()
    return by_key


def _rects_overlap(
    a: tuple[float, float, float, float],
    b: tuple[float, float, float, float],
    pad: float = 0.0,
) -> bool:
    return not (
        a[2] <= b[0] - pad
        or a[0] >= b[2] + pad
        or a[3] <= b[1] - pad
        or a[1] >= b[3] + pad
    )


def _overlap_area(
    a: tuple[float, float, float, float],
    b: tuple[float, float, float, float],
) -> float:
    ix0 = max(a[0], b[0])
    iy0 = max(a[1], b[1])
    ix1 = min(a[2], b[2])
    iy1 = min(a[3], b[3])
    if ix1 <= ix0 or iy1 <= iy0:
        return 0.0
    return (ix1 - ix0) * (iy1 - iy0)


def _slice_empty_rect(
    cand: tuple[float, float, float, float],
    printed: list[tuple[float, float, float, float]],
    placed: list[tuple[float, float, float, float]],
    min_w: float,
    min_h: float,
    pad: float = 0.12,
) -> tuple[float, float, float, float] | None:
    """
    Finds the largest-area sub-rectangle inside `cand` that has zero overlap
    with any printed word bbox (expanded by `pad`), softly avoiding `placed`.
    """
    relevant = [ob for ob in printed if _rects_overlap(cand, ob, pad=pad)]
    if not relevant:
        # Still try to nudge off already placed annotations if feasible
        r_placed = [pl for pl in placed if _rects_overlap(cand, pl, pad=0.05)]
        if r_placed:
            non_placed = _slice_empty_rect(cand, relevant + r_placed, [], min_w, min_h, pad=0.06)
            if non_placed is not None:
                return non_placed
        if (cand[2] - cand[0]) >= min_w and (cand[3] - cand[1]) >= min_h:
            return cand
        return None

    counter = 0
    best_clear: tuple[float, float, float, float] | None = None
    best_clear_score = -1.0

    def push_rect(heap: list[Any], r: tuple[float, float, float, float]) -> None:
        nonlocal counter
        w = r[2] - r[0]
        h = r[3] - r[1]
        if w < min_w or h < min_h:
            return
        area = w * h
        # Penalize placed overlap slightly so distinct annotations don't stack
        p_pen = sum(_overlap_area(r, pl) for pl in placed) * 3.0
        counter += 1
        heapq.heappush(heap, (-(area - p_pen), counter, r))

    heap: list[Any] = []
    push_rect(heap, cand)
    steps = 0
    while heap and steps < 110:
        steps += 1
        neg_score, _, cur = heapq.heappop(heap)
        hit = None
        best_hit_area = 0.0
        for ob in relevant:
            if _rects_overlap(cur, ob, pad=pad):
                # Prefer splitting against the obstacle with greatest intersection
                ia = _overlap_area(cur, (ob[0] - pad, ob[1] - pad, ob[2] + pad, ob[3] + pad))
                if ia > best_hit_area or hit is None:
                    best_hit_area = ia
                    hit = ob
        if hit is None:
            # Verify no overlap with any other obstacle
            if any(_rects_overlap(cur, ob, pad=pad) for ob in printed):
                continue
            cur_score = -neg_score
            if cur_score > best_clear_score:
                best_clear_score = cur_score
                best_clear = cur
                # First popped collision-free rect in max-area heap is near-optimal
                if not placed or sum(_overlap_area(cur, pl) for pl in placed) == 0.0:
                    return cur
            continue

        ox0, oy0, ox1, oy1 = hit[0] - pad, hit[1] - pad, hit[2] + pad, hit[3] + pad
        x0, y0, x1, y1 = cur
        children = (
            (x0, y0, ox0, y1),  # left of obstacle
            (ox1, y0, x1, y1),  # right of obstacle
            (x0, y0, x1, oy0),  # above obstacle
            (x0, oy1, x1, y1),  # below obstacle
        )
        for ch in children:
            if (ch[2] - ch[0]) >= min_w and (ch[3] - ch[1]) >= min_h:
                push_rect(heap, ch)

    return best_clear


def _find_whitespace_bands(
    printed: list[tuple[float, float, float, float]],
    placed: list[tuple[float, float, float, float]],
    y_min: float,
    y_max: float,
    x_min: float = 8.5,
    x_max: float = 89.5,
    min_w: float = 12.0,
    min_h: float = 1.8,
) -> tuple[float, float, float, float] | None:
    y0_lim = max(5.0, min(91.0, y_min))
    y1_lim = max(y0_lim + min_h, min(92.0, y_max))
    # First test complement horizontal gaps across full [x_min, x_max]
    intervals = sorted(
        (max(y0_lim, ob[1] - 0.15), min(y1_lim, ob[3] + 0.15))
        for ob in printed
        if ob[2] > x_min and ob[0] < x_max and ob[3] > y0_lim and ob[1] < y1_lim
    )
    merged: list[list[float]] = []
    for a, b in intervals:
        if not merged or a > merged[-1][1]:
            merged.append([a, b])
        else:
            merged[-1][1] = max(merged[-1][1], b)

    gaps: list[tuple[float, float, float, float]] = []
    cur_y = y0_lim
    for a, b in merged:
        if a - cur_y >= min_h:
            gaps.append((x_min, cur_y, x_max, min(cur_y + 14.0, a)))
        cur_y = max(cur_y, b)
    if y1_lim - cur_y >= min_h:
        gaps.append((x_min, cur_y, x_max, min(cur_y + 14.0, y1_lim)))

    # Filter through strict obstacle + placed check
    candidates: list[tuple[float, tuple[float, float, float, float]]] = []
    for g in gaps:
        sub = _slice_empty_rect(g, printed, placed, min_w=min_w, min_h=min_h, pad=0.14)
        if sub:
            pen = sum(_overlap_area(sub, pl) for pl in placed) * 5.0
            area = (sub[2] - sub[0]) * (sub[3] - sub[1])
            candidates.append((area - pen, sub))

    # Also probe slicing full region directly if horizontal full-width gap didn't exist (e.g. right half empty)
    if not candidates:
        sliced = _slice_empty_rect(
            (x_min, y0_lim, x_max, y1_lim),
            printed,
            placed,
            min_w=min_w,
            min_h=min_h,
            pad=0.14,
        )
        if sliced:
            pen = sum(_overlap_area(sliced, pl) for pl in placed) * 5.0
            area = (sliced[2] - sliced[0]) * (sliced[3] - sliced[1])
            candidates.append((area - pen, sliced))

    if not candidates:
        return None
    candidates.sort(key=lambda item: item[0], reverse=True)
    return candidates[0][1]


def resolve_collision_free_rect(
    cand: tuple[float, float, float, float],
    printed: list[tuple[float, float, float, float]],
    placed: list[tuple[float, float, float, float]],
    y_bounds: tuple[float, float],
    min_w: float = 4.0,
    min_h: float = 1.6,
    allow_band_fallback: bool = True,
) -> tuple[float, float, float, float] | None:
    """
    Guarantees a rectangle that strictly does NOT intersect any printed word bbox on the page
    AND never jumps above the task header (`y_bounds[0]`).
    """
    res = _slice_empty_rect(cand, printed, placed, min_w=min_w, min_h=min_h, pad=0.12)
    y_floor = max(5.5, y_bounds[0] - 0.35)
    y_ceil = min(93.6, max(y_floor + min_h, y_bounds[1]))
    if res is None and allow_band_fallback:
        res = _find_whitespace_bands(
            printed,
            placed,
            y_floor,
            y_ceil,
            min_w=max(min_w, 10.0),
            min_h=min_h,
        )
    if res is None and allow_band_fallback:
        # Expand strictly DOWNWARDS inside [y_floor, min(91.5, y_ceil + 8.0)] with slightly relaxed height
        res = _find_whitespace_bands(
            printed,
            placed,
            y_floor,
            min(91.5, max(y_ceil + 8.0, y_floor + 12.0)),
            min_w=max(min_w, 7.0),
            min_h=max(1.15, min_h * 0.78),
        )
    if res is None:
        return None

    # Enforce vertical lower bound so no fallback slice accidentally drifts above header
    if res[3] < y_floor + 0.5:
        return None

    # Snap inward after rounding to 2 decimals so zero raw-rect intersections occur
    x0 = round(res[0] + 0.02, 2)
    y0 = round(res[1] + 0.02, 2)
    x1 = round(res[2] - 0.02, 2)
    y1 = round(res[3] - 0.02, 2)
    if x1 - x0 < 0.8 or y1 - y0 < 0.8:
        x0, y0, x1, y1 = round(res[0], 2), round(res[1], 2), round(res[2], 2), round(res[3], 2)
    snapped = (x0, y0, x1, y1)
    if any(_rects_overlap(snapped, ob, pad=0.0) for ob in printed):
        return None
    return snapped


def scan_pdf_exam_geometry(
    exam_pdf: Path | None,
    scoring_pdf: Path | None,
) -> dict[str, Any]:
    """
    Extracts per-task coordinates, page printed-word obstacle maps, task Y bands,
    AND cell-level table mappings via PyMuPDF (`fitz`).
    """
    anchors: dict[str, dict[str, Any]] = {}
    tables_by_task: dict[str, list[dict[str, Any]]] = {}
    word_rects_by_page: dict[int, list[tuple[float, float, float, float]]] = {}
    page_words_by_page: dict[int, list[dict[str, Any]]] = {}
    exam_brackets_by_page: dict[int, list[dict[str, Any]]] = {}
    first_task_y_by_page: dict[int, float] = {}
    task_bands: dict[str, tuple[int, float, float]] = {}
    if not exam_pdf or not exam_pdf.is_file():
        return {
            "anchors": anchors,
            "tables": tables_by_task,
            "word_rects": word_rects_by_page,
            "page_words": page_words_by_page,
            "exam_brackets": exam_brackets_by_page,
            "first_task_y": first_task_y_by_page,
            "bracket_map": {},
            "task_bands": task_bands,
        }

    scoring_tables = extract_scoring_tables(scoring_pdf)
    bracket_map = extract_scoring_bracket_choices(scoring_pdf)
    doc = fitz.open(exam_pdf)
    try:
        for pno in range(1, len(doc)):  # skip cover page (index 0)
            page = doc[pno]
            page_no = pno + 1
            w = max(1.0, float(page.rect.width))
            h = max(1.0, float(page.rect.height))
            blocks = sorted(page.get_text("blocks"), key=lambda b: (round(b[1], 1), b[0]))
            raw_words = page.get_text("words")
            page_words = [
                {
                    "x0": (wd[0] / w) * 100.0,
                    "y0": (wd[1] / h) * 100.0,
                    "x1": (wd[2] / w) * 100.0,
                    "y1": (wd[3] / h) * 100.0,
                    "txt": str(wd[4]).strip(),
                }
                for wd in raw_words
                if str(wd[4]).strip()
            ]
            printed_rects = [
                (wd["x0"], wd["y0"], wd["x1"], wd["y1"])
                for wd in page_words
                if _is_printed_token(wd["txt"])
            ]
            word_rects_by_page[page_no] = printed_rects
            page_words_by_page[page_no] = page_words
            exam_brackets_by_page[page_no] = _find_bracket_groups_on_words(raw_words, w, h)

            page_events: list[dict[str, Any]] = []
            for b in blocks:
                txt = (b[4] or "").strip()
                if not txt:
                    continue
                if re.match(r"^(?:Strona\s+\d+|EBIP|ECHP|MBI|MCH|Więcej\s+arkuszy)", txt):
                    continue
                x0 = (b[0] / w) * 100.0
                y0 = (b[1] / h) * 100.0
                x1 = (b[2] / w) * 100.0
                y1 = (b[3] / h) * 100.0

                task_m = TASK_HEADER_RE.search(txt)
                sub_inline = SUBTASK_INLINE_RE.match(txt) if not task_m else None
                tnum = task_m.group(1) if task_m else (sub_inline.group(1) if sub_inline else None)

                is_dots = bool(DOTTED_LINE_RE.match(txt)) or txt.count("....") >= 2 or txt.count("……") >= 2
                is_pf = bool(re.search(r"\bP\s+F\b|\nP\nF\b", txt) or txt.strip() == "P\nF")
                is_mc = bool(MC_OPTION_RE.match(txt))

                page_events.append(
                    {
                        "txt": txt,
                        "x0": x0,
                        "y0": y0,
                        "x1": x1,
                        "y1": y1,
                        "task_num": tnum,
                        "is_dots": is_dots,
                        "is_pf": is_pf,
                        "is_mc": is_mc,
                    }
                )

            header_indices = [i for i, ev in enumerate(page_events) if ev["task_num"]]

            # Build unified sorted markers from BOTH block-level headers AND word-level subtask hits
            marker_map: dict[str, tuple[float, float]] = {}
            for wi, wd in enumerate(page_words):
                t = wd["txt"]
                if wi + 1 < len(page_words) and t.lower() == "zadanie":
                    nxt = re.match(r"^(\d+(?:\.\d+)?)\.?$", page_words[wi + 1]["txt"])
                    if nxt:
                        tn = nxt.group(1)
                        marker_map.setdefault(tn, (wd["y0"], wd["y1"]))
                elif re.match(r"^(\d+\.\d+)\.$", t) and wd["x0"] < 25.0:
                    tn = t[:-1]
                    marker_map.setdefault(tn, (wd["y0"], wd["y1"]))

            for idx in header_indices:
                ev = page_events[idx]
                tn = ev["task_num"]
                if tn and tn not in marker_map:
                    marker_map[tn] = (ev["y0"], min(ev["y1"], ev["y0"] + 4.0))

            # Locate bottom examiner box to prevent anchors falling into scoring grid
            exam_footer_y = 93.6
            for wd in page_words:
                if wd["y0"] > 65.0 and wd["txt"].lower() == "wypełnia":
                    exam_footer_y = min(exam_footer_y, wd["y0"] - 0.6)

            markers = sorted(
                ((tn, ys, ye) for tn, (ys, ye) in marker_map.items()),
                key=lambda item: (item[1], len(item[0])),
            )
            if markers:
                first_task_y_by_page[page_no] = markers[0][1]

            for m_pos, (tnum, m_y0, m_y1) in enumerate(markers):
                next_y0 = markers[m_pos + 1][1] if m_pos + 1 < len(markers) else exam_footer_y
                # If this is a parent bundle header directly followed by sub-1 (e.g. "1" -> "1.1"), allow parent fallback to span until next bundle or sub
                if "." not in tnum:
                    nxt_bundle = next(
                        (markers[k][1] for k in range(m_pos + 1, len(markers)) if "." not in markers[k][0] or not markers[k][0].startswith(f"{tnum}.")),
                        exam_footer_y,
                    )
                    bundle_end = max(m_y1 + 3.0, nxt_bundle)
                else:
                    bundle_end = max(m_y1 + 2.5, next_y0)

                if tnum not in task_bands:
                    task_bands[tnum] = (page_no, m_y0, bundle_end)

                region_end_y = max(m_y1 + 2.0, next_y0)
                region_words = [
                    wd for wd in page_words
                    if wd["y0"] >= m_y0 - 0.4 and wd["y1"] <= region_end_y + 0.3
                ]
                following = [
                    ev for ev in page_events
                    if ev["y0"] >= m_y0 - 0.4 and ev["y0"] < region_end_y - 0.2 and not ev["task_num"]
                ]

                # Word-level MC options ('A.', 'B.', ...) -> left-margin checkmark boxes
                mc_boxes: dict[str, dict[str, float]] = {}
                for wd in region_words:
                    m_opt = re.match(r"^([A-F])\.$", wd["txt"])
                    if not m_opt:
                        continue
                    letter = m_opt.group(1)
                    bx0_w = wd["x0"]
                    by0_w = wd["y0"]
                    by1_w = wd["y1"]
                    cand_mc = (
                        max(2.0, bx0_w - 5.2),
                        max(5.0, by0_w - 0.15),
                        max(3.6, bx0_w - 0.35),
                        min(92.0, by1_w + 0.25),
                    )
                    free_mc = resolve_collision_free_rect(
                        cand_mc,
                        printed_rects,
                        [],
                        (by0_w - 0.3, by1_w + 0.4),
                        min_w=1.8,
                        min_h=1.2,
                        allow_band_fallback=False,
                    )
                    if free_mc:
                        mc_boxes[letter] = {
                            "xPct": free_mc[0],
                            "yPct": free_mc[1],
                            "widthPct": round(free_mc[2] - free_mc[0], 2),
                            "heightPct": round(free_mc[3] - free_mc[1], 2),
                        }

                # Group dot_words into per-line horizontal segments so multi-line prompts split cleanly
                dot_words = [
                    wd for wd in region_words
                    if DOTTED_LINE_RE.match(wd["txt"])
                    and (wd["txt"].count(".") + wd["txt"].count("…") + wd["txt"].count("_")) >= 5
                ]
                dot_box: dict[str, float] | None = None
                dot_segments: list[dict[str, Any]] = []
                if dot_words:
                    dot_rows: list[list[dict[str, Any]]] = []
                    for dw in sorted(dot_words, key=lambda d: (d["y0"], d["x0"])):
                        if not dot_rows or abs(dw["y0"] - dot_rows[-1][0]["y0"]) > 0.75:
                            dot_rows.append([dw])
                        else:
                            dot_rows[-1].append(dw)

                    for row in dot_rows:
                        row.sort(key=lambda d: d["x0"])
                        groups: list[list[dict[str, Any]]] = []
                        for dw in row:
                            if not groups:
                                groups.append([dw])
                                continue
                            prev_dw = groups[-1][-1]
                            gap_has_text = any(
                                _is_printed_token(pw["txt"])
                                and abs(pw["y0"] - dw["y0"]) <= 0.85
                                and pw["x0"] >= prev_dw["x1"] - 0.15
                                and pw["x1"] <= dw["x0"] + 0.15
                                for pw in region_words
                            )
                            if gap_has_text or (dw["x0"] - prev_dw["x1"]) > 2.2:
                                groups.append([dw])
                            else:
                                groups[-1].append(dw)

                        for gi, grp in enumerate(groups):
                            sx0 = min(g["x0"] for g in grp)
                            sy0 = min(g["y0"] for g in grp)
                            sx1 = max(g["x1"] for g in grp)
                            sy1 = max(g["y1"] for g in grp)
                            prev_seg_x1 = max(g["x1"] for g in groups[gi - 1]) if gi > 0 else 0.0
                            next_seg_x0 = min(g["x0"] for g in groups[gi + 1]) if gi + 1 < len(groups) else 91.0

                            left_words = sorted(
                                [
                                    pw for pw in region_words
                                    if _is_printed_token(pw["txt"])
                                    and abs(pw["y0"] - sy0) <= 0.85
                                    and pw["x0"] >= prev_seg_x1 - 0.2
                                    and pw["x1"] <= sx0 + 0.35
                                ],
                                key=lambda d: d["x0"],
                            )
                            label_text = " ".join(pw["txt"] for pw in left_words).strip()
                            if not label_text and sx0 <= 18.0:
                                prev_y_barrier = max(
                                    [m_y1, *(s["y1"] for s in dot_segments if s["y1"] <= sy0 - 0.15)]
                                )
                                above_words = sorted(
                                    [
                                        pw for pw in region_words
                                        if _is_printed_token(pw["txt"])
                                        and pw["y0"] >= max(prev_y_barrier - 0.15, sy0 - 4.2)
                                        and pw["y1"] <= sy0 - 0.15
                                    ],
                                    key=lambda d: (round(d["y0"], 1), d["x0"]),
                                )
                                if above_words:
                                    # Group above_words by visual line and take contiguous label ending with ':'
                                    arows: list[list[dict[str, Any]]] = []
                                    for aw in above_words:
                                        if not arows or abs(aw["y0"] - arows[-1][0]["y0"]) > 0.9:
                                            arows.append([aw])
                                        else:
                                            arows[-1].append(aw)
                                    picked: list[str] = []
                                    for arow in reversed(arows):
                                        arow_txt = " ".join(x["txt"] for x in sorted(arow, key=lambda d: d["x0"])).strip()
                                        if picked and (arow_txt.endswith(".") or arow_txt.endswith(":")):
                                            break
                                        if not picked and not arow_txt.endswith(":"):
                                            break
                                        picked.insert(0, arow_txt)
                                    if picked:
                                        label_text = " ".join(picked).strip()

                            right_obs = [
                                pw["x0"]
                                for pw in region_words
                                if _is_printed_token(pw["txt"])
                                and pw["x0"] >= sx1 - 0.2
                                and not (pw["y1"] <= sy0 - 0.15 or pw["y0"] >= sy1 + 0.15)
                            ]
                            max_rx1 = min([90.5, next_seg_x0 - 0.35, *(ro - 0.35 for ro in right_obs)])
                            tight_box = (
                                round(max(6.0, sx0), 2),
                                round(max(m_y0, sy0 - 0.35), 2),
                                round(min(91.0, sx1), 2),
                                round(min(region_end_y, sy1 + 0.25), 2),
                            )
                            wide_box = (
                                tight_box[0],
                                tight_box[1],
                                round(max(tight_box[2], min(90.5, max_rx1)), 2),
                                tight_box[3],
                            )
                            dot_segments.append(
                                {
                                    "x0": sx0,
                                    "y0": sy0,
                                    "x1": sx1,
                                    "y1": sy1,
                                    "labelText": label_text,
                                    "tightBox": tight_box,
                                    "wideBox": wide_box,
                                }
                            )

                    # Merge unlabeled continuation dot lines into preceding labeled segment on full-width prompts
                    merged_segments: list[dict[str, Any]] = []
                    for seg in dot_segments:
                        if (
                            not seg["labelText"]
                            and merged_segments
                            and merged_segments[-1]["labelText"].rstrip().endswith(":")
                            and seg["y0"] - merged_segments[-1]["y1"] <= 3.2
                        ):
                            prev_s = merged_segments[-1]
                            prev_s["y1"] = seg["y1"]
                            pt = prev_s["tightBox"]
                            st = seg["tightBox"]
                            prev_s["tightBox"] = (pt[0], pt[1], min(pt[2], st[2]) if st[2] > pt[0] + 15 else pt[2], st[3])
                            pw = prev_s["wideBox"]
                            sw = seg["wideBox"]
                            prev_s["wideBox"] = (pw[0], pw[1], min(pw[2], sw[2]) if sw[2] > pw[0] + 15 else pw[2], sw[3])
                        else:
                            merged_segments.append(seg)
                    dot_segments = merged_segments

                    dx0 = min(dw["x0"] for dw in dot_words)
                    dy0 = max(m_y0, min(dw["y0"] for dw in dot_words) - 0.45)
                    dx1 = max(dw["x1"] for dw in dot_words)
                    dy1 = min(region_end_y, max(dw["y1"] for dw in dot_words) + 0.35)
                    cand_dot = (max(6.0, dx0), max(5.0, dy0), min(91.0, dx1), min(93.6, dy1))
                    free_dot = resolve_collision_free_rect(
                        cand_dot,
                        printed_rects,
                        [],
                        (m_y0, region_end_y),
                        min_w=12.0,
                        min_h=1.6,
                        allow_band_fallback=False,
                    )
                    if free_dot:
                        dot_box = {
                            "xPct": free_dot[0],
                            "yPct": free_dot[1],
                            "widthPct": round(free_dot[2] - free_dot[0], 2),
                            "heightPct": round(free_dot[3] - free_dot[1], 2),
                        }

                dot_blocks = [f for f in following if f["is_dots"]]
                pf_blocks = [f for f in following if f["is_pf"]]
                mc_blocks = [f for f in following if f["is_mc"]]
                prompt_words = [
                    wd for wd in region_words
                    if _is_printed_token(wd["txt"]) and "wypełnia" not in wd["txt"].lower()
                ]

                if dot_box:
                    cand_anchor = (
                        dot_box["xPct"],
                        dot_box["yPct"],
                        dot_box["xPct"] + dot_box["widthPct"],
                        dot_box["yPct"] + dot_box["heightPct"],
                    )
                    box_type = "open-answer"
                elif dot_blocks:
                    cand_anchor = (
                        min(f["x0"] for f in dot_blocks),
                        max(m_y0, min(f["y0"] for f in dot_blocks) - 0.3),
                        max(f["x1"] for f in dot_blocks),
                        min(region_end_y, max(f["y1"] for f in dot_blocks) + 0.3),
                    )
                    box_type = "open-answer"
                elif pf_blocks:
                    cand_anchor = (
                        76.0,
                        max(m_y0, min(f["y0"] for f in pf_blocks)),
                        89.0,
                        min(region_end_y, max(f["y1"] for f in pf_blocks) + 3.0),
                    )
                    box_type = "true-false"
                elif mc_blocks:
                    cand_anchor = (
                        max(2.0, min(f["x0"] for f in mc_blocks) - 5.2),
                        max(m_y0, min(f["y0"] for f in mc_blocks)),
                        max(4.0, min(f["x0"] for f in mc_blocks) - 0.35),
                        min(region_end_y, max(f["y1"] for f in mc_blocks)),
                    )
                    box_type = "multiple-choice"
                else:
                    last_prompt_y1 = max([m_y1, *(wd["y1"] for wd in prompt_words)])
                    by0 = max(m_y0 + 0.4, min(84.0, last_prompt_y1 + 0.4))
                    by1 = max(by0 + 4.0, min(region_end_y - 0.3, 90.0))
                    cand_anchor = (10.5, by0, 89.5, by1)
                    box_type = "calculation-grid" if (by1 - by0) >= 12.0 else "open-answer"

                anchor_entry: dict[str, Any] = {
                    "pageNumber": page_no,
                    "boxType": box_type,
                    "candRect": cand_anchor,
                    "yBounds": (m_y0, region_end_y),
                }
                if mc_boxes:
                    anchor_entry["mcBoxes"] = mc_boxes
                if dot_box:
                    anchor_entry["dotBox"] = dot_box
                if dot_segments:
                    anchor_entry["dotSegments"] = dot_segments
                anchors[tnum] = anchor_entry

            # 2. Sub-cell table detection & mapping via PyMuPDF find_tables()
            for tb in page.find_tables().tables:
                ext = tb.extract()
                if not ext or is_rubric_table(ext):
                    continue
                has_empty = any(
                    (cell is not None and cell.strip() == "")
                    for r in ext
                    for cell in r
                )
                pf_flag = is_pf_table(ext)
                if not has_empty and not pf_flag:
                    continue

                tb_top_pct = (tb.bbox[1] / h) * 100.0
                preceding_markers = [
                    tn for (tn, ys, _) in markers if ys <= tb_top_pct + 2.0
                ]
                owner_tnum = preceding_markers[-1] if preceding_markers else None
                if not owner_tnum:
                    continue

                cell_boxes: list[list[dict[str, float] | None]] = []
                for row in tb.rows:
                    row_boxes: list[dict[str, float] | None] = []
                    for c in row.cells:
                        if c is None:
                            row_boxes.append(None)
                        else:
                            row_boxes.append(
                                {
                                    "xPct": round((c[0] / w) * 100.0, 2),
                                    "yPct": round((c[1] / h) * 100.0, 2),
                                    "widthPct": round(((c[2] - c[0]) / w) * 100.0, 2),
                                    "heightPct": round(((c[3] - c[1]) / h) * 100.0, 2),
                                }
                            )
                    cell_boxes.append(row_boxes)

                matched_z = None if pf_flag else match_solved_table(ext, scoring_tables)
                tables_by_task.setdefault(owner_tnum, []).append(
                    {
                        "pageNumber": page_no,
                        "isPf": pf_flag,
                        "examExtract": ext,
                        "cellBoxes": cell_boxes,
                        "solvedExtract": matched_z["extract"] if matched_z else None,
                    }
                )
    finally:
        doc.close()

    return {
        "anchors": anchors,
        "tables": tables_by_task,
        "word_rects": word_rects_by_page,
        "page_words": page_words_by_page,
        "exam_brackets": exam_brackets_by_page,
        "first_task_y": first_task_y_by_page,
        "bracket_map": bracket_map,
        "task_bands": task_bands,
    }


def _place_pf_checkmark_in_cell(
    cx0: float,
    cy0: float,
    cx1: float,
    cy1: float,
    printed: list[tuple[float, float, float, float]],
    placed: list[tuple[float, float, float, float]],
) -> tuple[tuple[float, float, float, float] | None, str]:
    """
    Finds empty whitespace inside a P/F table cell beside the printed 'P'/'F' letter
    so a pen checkmark '✓' sits cleanly inside the cell with 0 printed-word overlap.
    """
    cell_rect = (cx0, cy0, cx1, cy1)
    cell_words = [ob for ob in printed if _rects_overlap(cell_rect, ob, pad=0.0)]
    if not cell_words:
        free = resolve_collision_free_rect(
            (cx0 + 0.2, cy0 + 0.15, cx1 - 0.2, cy1 - 0.15),
            printed,
            placed,
            (cy0, cy1),
            min_w=1.2,
            min_h=1.2,
            allow_band_fallback=False,
        )
        return free, ""

    wx0 = min(ob[0] for ob in cell_words)
    wy0 = min(ob[1] for ob in cell_words)
    wx1 = max(ob[2] for ob in cell_words)
    wy1 = max(ob[3] for ob in cell_words)

    candidates = [
        (wx1 + 0.14, cy0 + 0.18, cx1 - 0.14, cy1 - 0.18),  # right of printed P/F
        (cx0 + 0.14, cy0 + 0.18, wx0 - 0.14, cy1 - 0.18),  # left of printed P/F
        (cx0 + 0.18, cy0 + 0.12, cx1 - 0.18, wy0 - 0.12),  # above printed P/F
        (cx0 + 0.18, wy1 + 0.12, cx1 - 0.18, cy1 - 0.12),  # below printed P/F
    ]
    for cand in candidates:
        if (cand[2] - cand[0]) >= 0.9 and (cand[3] - cand[1]) >= 0.9:
            free = resolve_collision_free_rect(
                cand,
                printed,
                placed,
                (cy0, cy1),
                min_w=0.9,
                min_h=0.9,
                allow_band_fallback=False,
            )
            if free:
                return free, "✓"
    return None, "✓"


def build_cell_annotations_from_tables(
    sheet_id: str,
    page_no: int,
    task_number: str,
    clean_num: str,
    points_label: str,
    operational_verb: str,
    margin_note: str,
    truth_choices: list[str],
    tables: list[dict[str, Any]],
    printed_words: list[tuple[float, float, float, float]],
    placed_rects: list[tuple[float, float, float, float]],
) -> list[dict[str, Any]]:
    annotations: list[dict[str, Any]] = []

    for t_idx, tb in enumerate(tables):
        if int(tb["pageNumber"]) != page_no:
            continue
        ext = tb["examExtract"]
        cell_boxes = tb["cellBoxes"]
        suffix_prefix = f"t{t_idx}_" if len(tables) > 1 else ""

        if tb["isPf"] and truth_choices:
            pf_row_idx = 0
            for r_idx, row in enumerate(ext):
                if r_idx >= len(cell_boxes):
                    break
                tail = [re.sub(r"\s+", " ", (c or "")).strip().upper() for c in row[-2:]]
                if tail == ["P", "F"]:
                    if pf_row_idx >= len(truth_choices):
                        break
                    choice = truth_choices[pf_row_idx]
                    pf_row_idx += 1
                    col_offset = len(row) - (2 if choice == "P" else 1)
                    bbox = cell_boxes[r_idx][col_offset] if col_offset < len(cell_boxes[r_idx]) else None
                    if not bbox:
                        continue
                    cx0, cy0 = bbox["xPct"], bbox["yPct"]
                    cx1, cy1 = cx0 + bbox["widthPct"], cy0 + bbox["heightPct"]
                    free_rect, mark_txt = _place_pf_checkmark_in_cell(
                        cx0, cy0, cx1, cy1, printed_words, placed_rects
                    )
                    if not free_rect:
                        continue
                    placed_rects.append(free_rect)
                    annotations.append(
                        {
                            "id": f"{sheet_id}-p{page_no}-z{clean_num}-{suffix_prefix}pf{pf_row_idx}",
                            "taskNumber": task_number,
                            "subTaskNumber": clean_num,
                            "pageNumber": page_no,
                            "boxType": "table-fill",
                            "xPct": free_rect[0],
                            "yPct": free_rect[1],
                            "widthPct": round(free_rect[2] - free_rect[0], 2),
                            "heightPct": round(free_rect[3] - free_rect[1], 2),
                            "pointsLabel": points_label,
                            "operationalVerb": operational_verb,
                            "answerText": mark_txt or choice,
                            "marginNote": margin_note,
                            "truthChoices": [choice],
                        }
                    )
                elif tail and tail[-1] in ("P F", "P / F"):
                    if pf_row_idx >= len(truth_choices):
                        break
                    choice = truth_choices[pf_row_idx]
                    pf_row_idx += 1
                    bbox = cell_boxes[r_idx][-1]
                    if not bbox:
                        continue
                    half_h = round(bbox["heightPct"] / 2.0, 2)
                    y_adj = bbox["yPct"] if choice == "P" else round(bbox["yPct"] + half_h, 2)
                    cx0, cy0 = bbox["xPct"], y_adj
                    cx1, cy1 = cx0 + bbox["widthPct"], y_adj + half_h
                    free_rect, mark_txt = _place_pf_checkmark_in_cell(
                        cx0, cy0, cx1, cy1, printed_words, placed_rects
                    )
                    if not free_rect:
                        continue
                    placed_rects.append(free_rect)
                    annotations.append(
                        {
                            "id": f"{sheet_id}-p{page_no}-z{clean_num}-{suffix_prefix}pf{pf_row_idx}",
                            "taskNumber": task_number,
                            "subTaskNumber": clean_num,
                            "pageNumber": page_no,
                            "boxType": "table-fill",
                            "xPct": free_rect[0],
                            "yPct": free_rect[1],
                            "widthPct": round(free_rect[2] - free_rect[0], 2),
                            "heightPct": round(free_rect[3] - free_rect[1], 2),
                            "pointsLabel": points_label,
                            "operationalVerb": operational_verb,
                            "answerText": mark_txt or choice,
                            "marginNote": margin_note,
                            "truthChoices": [choice],
                        }
                    )
            continue

        solved_ext = tb.get("solvedExtract")
        if not solved_ext:
            continue

        for r_idx, row in enumerate(ext):
            if r_idx >= len(solved_ext) or r_idx >= len(cell_boxes):
                break
            for c_idx, cell_val in enumerate(row):
                if c_idx >= len(solved_ext[r_idx]) or c_idx >= len(cell_boxes[r_idx]):
                    break
                exam_txt = (cell_val or "").strip()
                if exam_txt and not DOTTED_LINE_RE.match(exam_txt):
                    continue
                bbox = cell_boxes[r_idx][c_idx]
                if not bbox:
                    continue
                ans = clean_cell_answer(solved_ext[r_idx][c_idx])
                if not ans:
                    continue
                cx0 = bbox["xPct"] + 0.25
                cy0 = bbox["yPct"] + 0.16
                cx1 = bbox["xPct"] + bbox["widthPct"] - 0.25
                cy1 = bbox["yPct"] + bbox["heightPct"] - 0.16
                if cx1 - cx0 < 2.2 or cy1 - cy0 < 1.2:
                    cx0, cy0, cx1, cy1 = bbox["xPct"], bbox["yPct"], bbox["xPct"] + bbox["widthPct"], bbox["yPct"] + bbox["heightPct"]
                free_cell = resolve_collision_free_rect(
                    (cx0, cy0, cx1, cy1),
                    printed_words,
                    placed_rects,
                    (cy0, cy1),
                    min_w=2.0,
                    min_h=1.1,
                    allow_band_fallback=False,
                )
                if not free_cell:
                    continue
                placed_rects.append(free_cell)
                annotations.append(
                    {
                        "id": f"{sheet_id}-p{page_no}-z{clean_num}-{suffix_prefix}r{r_idx}c{c_idx}",
                        "taskNumber": task_number,
                        "subTaskNumber": clean_num,
                        "pageNumber": page_no,
                        "boxType": "table-fill",
                        "xPct": free_cell[0],
                        "yPct": free_cell[1],
                        "widthPct": round(free_cell[2] - free_cell[0], 2),
                        "heightPct": round(free_cell[3] - free_cell[1], 2),
                        "pointsLabel": points_label,
                        "operationalVerb": operational_verb,
                        "answerText": ans,
                        "marginNote": margin_note,
                    }
                )

    return annotations


_ECHO_VERB_RE = re.compile(
    r"\b(?:Wybierz|Podkreśl|Zaznacz)\s+(?:właściw[eą]|poprawn[eą]|odpowiedź)\b",
    re.IGNORECASE,
)


def _has_unresolved_bracket_text(txt: str) -> bool:
    for m in _BRACKET_RE.finditer(txt):
        inside = m.group(1).translate(_BRACKET_TRANS).strip()
        if inside and not _BRACKET_UNIT_SLASH_RE.match(inside):
            return True
    return False


def _pick_chosen_bracket_option(
    group: dict[str, Any],
    clean_num: str,
    bundle_num: str,
    official_key: str,
    bracket_map: dict[str, list[dict[str, Any]]],
    used_occ: set[tuple[str, int]],
) -> dict[str, Any] | None:
    gkey = group["groupKey"]
    cands = bracket_map.get(gkey) or []
    # Also try reversing +/- positions normalized key match if exact key absent
    picked_norm: str | None = None

    for occ_idx, cand in enumerate(cands):
        if (gkey, occ_idx) in used_occ:
            continue
        if cand["task_hint"] in (clean_num, bundle_num):
            used_occ.add((gkey, occ_idx))
            picked_norm = cand["chosen_norm"]
            break

    if picked_norm is None:
        for occ_idx, cand in enumerate(cands):
            if (gkey, occ_idx) not in used_occ:
                used_occ.add((gkey, occ_idx))
                picked_norm = cand["chosen_norm"]
                break

    if picked_norm is None and cands:
        picked_norm = cands[0]["chosen_norm"]

    if picked_norm is not None:
        for opt in group["options"]:
            if opt["norm"] == picked_norm:
                return opt

    # Text fallback from stripped scoring key outside (...) brackets (for keys without repeating parens)
    plain_key = _BRACKET_RE.sub(" ", strip_rubric_noise(official_key))
    plain_norm = _norm_bracket_opt(plain_key)
    hits = [opt for opt in group["options"] if opt["norm"] and opt["norm"] in plain_norm]
    if len(hits) == 1:
        return hits[0]
    return None


def _try_build_pen_circle_pair(
    sheet_id: str,
    page_no: int,
    task_number: str,
    clean_num: str,
    points_label: str,
    operational_verb: str,
    margin_note: str,
    related_chapter: dict[str, Any] | None,
    final_ans: str,
    ref_y0: float,
    ref_y1: float,
    page_words: list[dict[str, Any]],
) -> list[dict[str, Any]]:
    m = _MC_PAIR_RE.match(final_ans.strip())
    if not m or not page_words:
        return []
    letter = m.group(1) or m.group(4)
    digit = m.group(2) or m.group(3)
    band = [
        w for w in page_words
        if ref_y0 - 9.0 <= w["y0"] <= ref_y1 + 15.0
    ]
    l_toks = [w for w in band if w["txt"] == f"{letter}." and w["x0"] < 38.0]
    min_ly = min(
        (w["y0"] for w in band if re.match(r"^[A-F]\.$", w["txt"]) and w["x0"] < 38.0),
        default=ref_y0,
    )
    d_toks = [
        w for w in band
        if w["txt"] == f"{digit}." and w["x0"] >= 38.0 and w["y0"] >= min_ly - 2.5
    ]
    if not l_toks or not d_toks:
        return []

    out: list[dict[str, Any]] = []
    for ci, (tok, lbl) in enumerate(((l_toks[0], letter), (d_toks[0], digit)), 1):
        cx0 = round(max(1.0, tok["x0"] - 0.55), 2)
        cy0 = round(max(2.0, tok["y0"] - 0.35), 2)
        cw = round(min(6.5, (tok["x1"] - tok["x0"]) + 1.1), 2)
        ch = round(min(4.5, (tok["y1"] - tok["y0"]) + 0.7), 2)
        ann: dict[str, Any] = {
            "id": f"{sheet_id}-p{page_no}-z{clean_num}-cir{ci}",
            "taskNumber": task_number,
            "subTaskNumber": clean_num,
            "pageNumber": page_no,
            "kind": "pen-circle",
            "boxType": "multiple-choice",
            "xPct": cx0,
            "yPct": cy0,
            "widthPct": cw,
            "heightPct": ch,
            "pointsLabel": points_label,
            "operationalVerb": operational_verb,
            "answerText": lbl,
            "marginNote": normalize_sci_unicode(margin_note),
            "markedOptions": [letter, digit],
        }
        if related_chapter:
            ann["relatedChapter"] = related_chapter
        out.append(ann)
    return out


def build_overlays(limit: int | None = None) -> dict[str, dict[str, list[dict[str, Any]]]]:
    overlays: dict[str, dict[str, list[dict[str, Any]]]] = {}
    pdf_cache: dict[tuple[str, int, str], dict[str, Any]] = {}
    emitted_ul_keys: set[tuple[str, int, float, float]] = set()
    existing_rc: dict[tuple[str, str], dict[str, Any]] = {}
    if OUTPUT_OVERLAYS_FILE.is_file():
        try:
            old_ov = json.loads(OUTPUT_OVERLAYS_FILE.read_text(encoding="utf-8"))
            for sid, pages in old_ov.items():
                for anns in pages.values():
                    for a in anns:
                        rc = a.get("relatedChapter")
                        stn = str(a.get("subTaskNumber") or "").strip()
                        if rc and stn and (sid, stn) not in existing_rc:
                            existing_rc[(sid, stn)] = rc
        except Exception:
            pass

    for subject, task_path in TASK_FILES.items():
        if not task_path.is_file():
            continue
        tasks: list[dict[str, Any]] = json.loads(task_path.read_text(encoding="utf-8"))
        processed = 0

        for task in tasks:
            if limit and processed >= limit:
                break
            processed += 1
            sheet_id = task.get("sheetId") or f"{subject}-{task['year']}-{task['month']}-f{task['formula']}"
            year = int(task["year"])
            month = task["month"]

            cache_key = (subject, year, month)
            if cache_key not in pdf_cache:
                exam_pdf = find_exam_pdf(subject, year, month)
                scoring_pdf = find_scoring_pdf(subject, year, month)
                geom_res = scan_pdf_exam_geometry(exam_pdf, scoring_pdf)
                geom_res["hasPdf"] = exam_pdf is not None
                pdf_cache[cache_key] = geom_res

            geom = pdf_cache[cache_key]
            has_pdf = bool(geom.get("hasPdf"))
            if not has_pdf:
                continue
            default_page = int(task.get("pdfPageNumber") or 4)
            anchors = geom["anchors"]
            tables_map = geom["tables"]
            word_rects_map = geom["word_rects"]
            page_words_map = geom.get("page_words") or {}
            exam_brackets_map = geom.get("exam_brackets") or {}
            first_task_y_map = geom.get("first_task_y") or {}
            bracket_map = geom.get("bracket_map") or {}
            used_bracket_occ: set[tuple[str, int]] = geom.setdefault("used_bracket_occ", set())
            task_bands = geom["task_bands"]
            sheet_pages = overlays.setdefault(sheet_id, {})
            placed_by_page: dict[int, list[tuple[float, float, float, float]]] = {}
            for p_str, existing_anns in sheet_pages.items():
                p_i = int(p_str)
                placed_by_page[p_i] = [
                    (a["xPct"], a["yPct"], a["xPct"] + a["widthPct"], a["yPct"] + a["heightPct"])
                    for a in existing_anns
                ]

            subtasks = task.get("subTasks") or []
            if not subtasks:
                subtasks = [
                    {
                        "subTaskNumber": re.sub(r"^Zadanie\s+", "", task.get("taskNumber", "1"), flags=re.I),
                        "points": task.get("points", 1),
                        "taskType": task.get("taskType", "open-text"),
                        "promptHtml": task.get("promptHtml", ""),
                        "operationalVerb": task.get("operationalVerb", ""),
                        "officialAnswerKey": task.get("officialAnswerKey", ""),
                        "interactiveTableData": task.get("interactiveTableData"),
                        "animatedSteps": task.get("animatedSteps", []),
                        "relatedChapter": task.get("relatedChapter"),
                    }
                ]

            fallback_slot = 0
            for sub in subtasks:
                sub_num = str(sub.get("subTaskNumber") or task.get("taskNumber", "")).strip()
                clean_num = re.sub(r"^Zadanie\s+", "", sub_num, flags=re.IGNORECASE).strip()
                bundle_num = clean_num.split(".")[0] if "." in clean_num else clean_num

                anchor = anchors.get(clean_num) or anchors.get(bundle_num)
                matched_tables = tables_map.get(clean_num) or (
                    tables_map.get(bundle_num) if len(subtasks) == 1 else []
                )
                band_info = task_bands.get(clean_num) or task_bands.get(bundle_num)

                page_no = (
                    int(anchor["pageNumber"])
                    if anchor
                    else (
                        int(matched_tables[0]["pageNumber"])
                        if matched_tables
                        else (int(band_info[0]) if band_info else default_page)
                    )
                )
                page_words = word_rects_map.get(page_no, [])
                placed_list = placed_by_page.setdefault(page_no, [])
                y_bounds = (band_info[1], band_info[2]) if (band_info and band_info[0] == page_no) else (
                    anchor["yBounds"] if anchor else (10.0, 90.0)
                )

                official_key = sub.get("officialAnswerKey") or task.get("officialAnswerKey") or ""
                concise_answer, marked_options = extract_concise_answer(official_key)
                margin_note = extract_margin_note(sub)
                points_label = f"0–{sub.get('points', task.get('points', 1))} pkt"
                operational_verb = sub.get("operationalVerb") or task.get("operationalVerb") or ""
                truth_choices = extract_truth_choices(sub, official_key, concise_answer)
                related_chapter = (
                    sub.get("relatedChapter")
                    or task.get("relatedChapter")
                    or existing_rc.get((sheet_id, clean_num))
                )

                cell_anns: list[dict[str, Any]] = []
                if matched_tables:
                    cell_anns = build_cell_annotations_from_tables(
                        sheet_id=sheet_id,
                        page_no=page_no,
                        task_number=task.get("taskNumber", f"Zadanie {clean_num}"),
                        clean_num=clean_num,
                        points_label=points_label,
                        operational_verb=operational_verb,
                        margin_note=margin_note,
                        truth_choices=truth_choices,
                        tables=matched_tables,
                        printed_words=page_words,
                        placed_rects=placed_list,
                    )

                if cell_anns:
                    if related_chapter:
                        for ca in cell_anns:
                            ca["relatedChapter"] = related_chapter
                    sheet_pages.setdefault(str(page_no), []).extend(cell_anns)
                    continue

                if anchor:
                    cand_rect = anchor["candRect"]
                    box_type = anchor["boxType"]
                    mc_boxes_map = anchor.get("mcBoxes") or {}
                    dot_box_coords = anchor.get("dotBox")
                    dot_segments = anchor.get("dotSegments") or []
                else:
                    y_pct = min(76.0, 18.0 + (fallback_slot % 3) * 24.0)
                    fallback_slot += 1
                    st_type = sub.get("taskType", "open-text")
                    box_type = (
                        "true-false"
                        if (st_type == "true-false-table" or truth_choices)
                        else "multiple-choice"
                        if st_type == "multiple-choice"
                        else "calculation-grid"
                        if st_type == "calculation-grid"
                        else "open-answer"
                    )
                    cand_rect = (11.9, y_pct, 88.1, y_pct + 11.5)
                    mc_boxes_map = {}
                    dot_box_coords = None
                    dot_segments = []

                if truth_choices and box_type == "open-answer":
                    box_type = "true-false"

                page_key = str(page_no)

                # Emit native blue pen-underline marks for bracket choice tasks `(opt1 / opt2)`
                task_bracket_candidates: list[tuple[int, dict[str, Any]]] = []
                for g in exam_brackets_map.get(page_no, []):
                    if y_bounds[0] - 0.5 <= g["y0Pct"] <= y_bounds[1] + 0.5:
                        task_bracket_candidates.append((page_no, g))
                if y_bounds[1] >= 82.0 and (page_no + 1) in exam_brackets_map:
                    nxt_limit = first_task_y_map.get(page_no + 1, 95.0) - 0.5
                    for g in exam_brackets_map.get(page_no + 1, []):
                        if g["y0Pct"] <= nxt_limit:
                            task_bracket_candidates.append((page_no + 1, g))

                ul_emitted_count = 0
                ul_seq = 0
                for gpno, grp in task_bracket_candidates:
                    chosen_opt = _pick_chosen_bracket_option(
                        grp,
                        clean_num,
                        bundle_num,
                        official_key,
                        bracket_map,
                        used_bracket_occ,
                    )
                    if not chosen_opt:
                        continue
                    for seg_x0, seg_y0, seg_x1, seg_y1 in chosen_opt["pctRects"]:
                        dedup_key = (sheet_id, gpno, round(seg_x0, 1), round(seg_y1, 1))
                        if dedup_key in emitted_ul_keys:
                            ul_emitted_count += 1
                            continue
                        emitted_ul_keys.add(dedup_key)
                        ul_seq += 1
                        ul_emitted_count += 1
                        ul_y0 = round(max(2.0, seg_y1 - 0.18), 2)
                        ul_w = round(max(1.8, seg_x1 - seg_x0), 2)
                        placed_by_page.setdefault(gpno, []).append(
                            (seg_x0, ul_y0, round(seg_x0 + ul_w, 2), round(ul_y0 + 0.95, 2))
                        )
                        ul_ann: dict[str, Any] = {
                            "id": f"{sheet_id}-p{gpno}-z{clean_num}-ul{ul_seq}",
                            "taskNumber": task.get("taskNumber", f"Zadanie {clean_num}"),
                            "subTaskNumber": clean_num,
                            "pageNumber": gpno,
                            "kind": "pen-underline",
                            "boxType": "multiple-choice",
                            "xPct": seg_x0,
                            "yPct": ul_y0,
                            "widthPct": ul_w,
                            "heightPct": 0.95,
                            "pointsLabel": points_label,
                            "operationalVerb": operational_verb,
                            "answerText": normalize_sci_unicode(chosen_opt["text"]),
                            "marginNote": normalize_sci_unicode(margin_note),
                        }
                        if related_chapter:
                            ul_ann["relatedChapter"] = related_chapter
                        sheet_pages.setdefault(str(gpno), []).append(ul_ann)

                if not truth_choices and len(dot_segments) >= 2:
                    seg_matches = extract_per_segment_answers(official_key, dot_segments)
                    if len(seg_matches) >= 2:
                        if marked_options and marked_options[0] in mc_boxes_map:
                            mc_letter = marked_options[0]
                            mc_coords = mc_boxes_map[mc_letter]
                            mc_cand = (
                                mc_coords["xPct"],
                                mc_coords["yPct"],
                                mc_coords["xPct"] + mc_coords["widthPct"],
                                mc_coords["yPct"] + mc_coords["heightPct"],
                            )
                            free_mc = resolve_collision_free_rect(
                                mc_cand, page_words, placed_list, y_bounds, min_w=1.8, min_h=1.2
                            )
                            if free_mc:
                                placed_list.append(free_mc)
                                mc_ann: dict[str, Any] = {
                                    "id": f"{sheet_id}-p{page_no}-z{clean_num}-mc",
                                    "taskNumber": task.get("taskNumber", f"Zadanie {clean_num}"),
                                    "subTaskNumber": clean_num,
                                    "pageNumber": page_no,
                                    "boxType": "multiple-choice",
                                    "xPct": free_mc[0],
                                    "yPct": free_mc[1],
                                    "widthPct": round(free_mc[2] - free_mc[0], 2),
                                    "heightPct": round(free_mc[3] - free_mc[1], 2),
                                    "pointsLabel": points_label,
                                    "operationalVerb": operational_verb,
                                    "answerText": f"✓ {mc_letter}",
                                    "marginNote": normalize_sci_unicode(margin_note),
                                    "markedOptions": [mc_letter],
                                }
                                if related_chapter:
                                    mc_ann["relatedChapter"] = related_chapter
                                sheet_pages.setdefault(page_key, []).append(mc_ann)

                        emitted_segs = 0
                        for seg_i, (seg_info, seg_ans) in enumerate(seg_matches, 1):
                            if _has_unresolved_bracket_text(seg_ans) or _ECHO_VERB_RE.search(seg_ans):
                                continue
                            seg_cand = seg_info["tightBox"] if len(seg_ans) <= 10 else seg_info["wideBox"]
                            free_seg = resolve_collision_free_rect(
                                seg_cand,
                                page_words,
                                placed_list,
                                (max(y_bounds[0], seg_cand[1] - 0.3), min(y_bounds[1], seg_cand[3] + 0.3)),
                                min_w=3.2,
                                min_h=1.1,
                                allow_band_fallback=False,
                            )
                            if not free_seg:
                                continue
                            placed_list.append(free_seg)
                            seg_ann: dict[str, Any] = {
                                "id": f"{sheet_id}-p{page_no}-z{clean_num}-s{seg_i}",
                                "taskNumber": task.get("taskNumber", f"Zadanie {clean_num}"),
                                "subTaskNumber": clean_num,
                                "pageNumber": page_no,
                                "boxType": "open-answer",
                                "xPct": free_seg[0],
                                "yPct": free_seg[1],
                                "widthPct": round(free_seg[2] - free_seg[0], 2),
                                "heightPct": round(free_seg[3] - free_seg[1], 2),
                                "pointsLabel": points_label,
                                "operationalVerb": operational_verb,
                                "answerText": normalize_sci_unicode(seg_ans),
                                "marginNote": normalize_sci_unicode(margin_note),
                            }
                            if related_chapter:
                                seg_ann["relatedChapter"] = related_chapter
                            sheet_pages.setdefault(page_key, []).append(seg_ann)
                            emitted_segs += 1
                        if emitted_segs >= 2:
                            continue

                if len(dot_segments) == 1 and dot_segments[0].get("labelText"):
                    concise_answer = _strip_single_label_prefix(
                        concise_answer, dot_segments[0]["labelText"]
                    )

                if ul_emitted_count > 0 and (
                    not concise_answer
                    or _has_unresolved_bracket_text(concise_answer)
                    or _ECHO_VERB_RE.search(concise_answer)
                    or len(concise_answer) > 340
                ):
                    continue

                if (
                    marked_options
                    and marked_options[0] in mc_boxes_map
                    and dot_box_coords
                    and concise_answer
                    and len(concise_answer) > 3
                ):
                    mc_letter = marked_options[0]
                    mc_coords = mc_boxes_map[mc_letter]
                    mc_cand = (
                        mc_coords["xPct"],
                        mc_coords["yPct"],
                        mc_coords["xPct"] + mc_coords["widthPct"],
                        mc_coords["yPct"] + mc_coords["heightPct"],
                    )
                    dot_cand = (
                        dot_box_coords["xPct"],
                        dot_box_coords["yPct"],
                        dot_box_coords["xPct"] + dot_box_coords["widthPct"],
                        dot_box_coords["yPct"] + dot_box_coords["heightPct"],
                    )
                    free_mc = (
                        resolve_collision_free_rect(mc_cand, page_words, placed_list, y_bounds, min_w=1.8, min_h=1.2)
                        if has_pdf
                        else mc_cand
                    )
                    if free_mc:
                        placed_list.append(free_mc)
                        mc_only_ann: dict[str, Any] = {
                            "id": f"{sheet_id}-p{page_no}-z{clean_num}-mc",
                            "taskNumber": task.get("taskNumber", f"Zadanie {clean_num}"),
                            "subTaskNumber": clean_num,
                            "pageNumber": page_no,
                            "boxType": "multiple-choice",
                            "xPct": free_mc[0],
                            "yPct": free_mc[1],
                            "widthPct": round(free_mc[2] - free_mc[0], 2),
                            "heightPct": round(free_mc[3] - free_mc[1], 2),
                            "pointsLabel": points_label,
                            "operationalVerb": operational_verb,
                            "answerText": f"✓ {mc_letter}",
                            "marginNote": normalize_sci_unicode(margin_note),
                            "markedOptions": [mc_letter],
                        }
                        if related_chapter:
                            mc_only_ann["relatedChapter"] = related_chapter
                        sheet_pages.setdefault(page_key, []).append(mc_only_ann)
                    free_fill = (
                        resolve_collision_free_rect(dot_cand, page_words, placed_list, y_bounds, min_w=8.0, min_h=1.6)
                        if has_pdf
                        else dot_cand
                    )
                    if free_fill:
                        placed_list.append(free_fill)
                        fill_ann: dict[str, Any] = {
                            "id": f"{sheet_id}-p{page_no}-z{clean_num}-fill",
                            "taskNumber": task.get("taskNumber", f"Zadanie {clean_num}"),
                            "subTaskNumber": clean_num,
                            "pageNumber": page_no,
                            "boxType": "open-answer",
                            "xPct": free_fill[0],
                            "yPct": free_fill[1],
                            "widthPct": round(free_fill[2] - free_fill[0], 2),
                            "heightPct": round(free_fill[3] - free_fill[1], 2),
                            "pointsLabel": points_label,
                            "operationalVerb": operational_verb,
                            "answerText": concise_answer,
                            "marginNote": normalize_sci_unicode(margin_note),
                        }
                        if related_chapter:
                            fill_ann["relatedChapter"] = related_chapter
                        sheet_pages.setdefault(page_key, []).append(fill_ann)
                    continue

                if marked_options and marked_options[0] in mc_boxes_map and len(concise_answer) <= 6:
                    mc_letter = marked_options[0]
                    mc_coords = mc_boxes_map[mc_letter]
                    target_cand = (
                        mc_coords["xPct"],
                        mc_coords["yPct"],
                        mc_coords["xPct"] + mc_coords["widthPct"],
                        mc_coords["yPct"] + mc_coords["heightPct"],
                    )
                    anchor_box_type = "multiple-choice"
                    final_ans = f"✓ {mc_letter}"
                    min_req_w, min_req_h = 1.8, 1.2
                else:
                    target_cand = cand_rect
                    anchor_box_type = box_type
                    final_ans = concise_answer
                    min_req_w, min_req_h = (1.8, 1.2) if anchor_box_type == "multiple-choice" else (6.0, 1.6)

                free_box = (
                    resolve_collision_free_rect(
                        target_cand,
                        page_words,
                        placed_list,
                        y_bounds,
                        min_w=min_req_w,
                        min_h=min_req_h,
                    )
                    if has_pdf
                    else target_cand
                )
                if not free_box:
                    continue

                # Ensure no text overlay slightly overlaps an already placed pen-underline on this page
                for existing_ann in sheet_pages.get(page_key, []):
                    if existing_ann.get("kind") != "pen-underline":
                        continue
                    ex0, ey0 = existing_ann["xPct"], existing_ann["yPct"]
                    ex1, ey1 = ex0 + existing_ann["widthPct"], ey0 + existing_ann["heightPct"]
                    if min(free_box[2], ex1) - max(free_box[0], ex0) > 0.1 and min(free_box[3], ey1) - max(free_box[1], ey0) > 0.1:
                        trimmed_y0 = round(ey1 + 0.18, 2)
                        if free_box[3] - trimmed_y0 >= 1.5:
                            free_box = (free_box[0], trimmed_y0, free_box[2], free_box[3])

                if anchor_box_type == "multiple-choice":
                    cir_anns = _try_build_pen_circle_pair(
                        sheet_id=sheet_id,
                        page_no=page_no,
                        task_number=task.get("taskNumber", f"Zadanie {clean_num}"),
                        clean_num=clean_num,
                        points_label=points_label,
                        operational_verb=operational_verb,
                        margin_note=margin_note,
                        related_chapter=related_chapter,
                        final_ans=normalize_sci_unicode(final_ans),
                        ref_y0=free_box[1],
                        ref_y1=free_box[3],
                        page_words=page_words_map.get(page_no, []),
                    )
                    if cir_anns:
                        sheet_pages.setdefault(page_key, []).extend(cir_anns)
                        continue

                if _has_unresolved_bracket_text(final_ans) or _ECHO_VERB_RE.search(final_ans) or len(final_ans) > 340:
                    cleaned_no_br = normalize_sci_unicode(_BRACKET_RE.sub("", final_ans).strip(" .;:-"))
                    if not cleaned_no_br or len(cleaned_no_br) > 340 or _ECHO_VERB_RE.search(cleaned_no_br):
                        continue
                    final_ans = cleaned_no_br

                placed_list.append(free_box)

                ann = {
                    "id": f"{sheet_id}-p{page_no}-z{clean_num}",
                    "taskNumber": task.get("taskNumber", f"Zadanie {clean_num}"),
                    "subTaskNumber": clean_num,
                    "pageNumber": page_no,
                    "boxType": anchor_box_type,
                    "xPct": free_box[0],
                    "yPct": free_box[1],
                    "widthPct": round(free_box[2] - free_box[0], 2),
                    "heightPct": round(free_box[3] - free_box[1], 2),
                    "pointsLabel": points_label,
                    "operationalVerb": operational_verb,
                    "answerText": normalize_sci_unicode(final_ans),
                    "marginNote": normalize_sci_unicode(margin_note),
                }
                if marked_options:
                    ann["markedOptions"] = marked_options
                if truth_choices:
                    ann["truthChoices"] = truth_choices
                if related_chapter:
                    ann["relatedChapter"] = related_chapter

                sheet_pages.setdefault(page_key, []).append(ann)

    return overlays


def main() -> int:
    parser = argparse.ArgumentParser(description="Build CKE solved PDF page overlays deterministically via offline PyMuPDF.")
    parser.add_argument("--limit", type=int, default=None, help="Optional cap on tasks processed.")
    args = parser.parse_args()

    overlays = build_overlays(limit=args.limit)
    OUTPUT_OVERLAYS_FILE.write_text(
        json.dumps(overlays, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )

    total_sheets = len(overlays)
    total_pages = sum(len(pages) for pages in overlays.values())
    total_boxes = sum(len(boxes) for pages in overlays.values() for boxes in pages.values())
    print(f"Generated {OUTPUT_OVERLAYS_FILE}: {total_sheets} sheets, {total_pages} annotated pages, {total_boxes} overlay boxes.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
