#!/usr/bin/env python3
"""
Deterministic offline mapper linking every CKE exam task, subtask, and PDF overlay
in Biologia & Chemia to the exact best-matching textbook chapter slug & title.

Zero external LLM API calls. Verifies 100% of generated `relatedChapter.href`
routes against the exact chapter lists exported by:
- src/data/biologia/dzialy/{bio1..bio4}.ts + src/data/oer-generated/biologia.json
- src/data/chemia/dzialy/chem1.ts + src/data/oer-generated/chemia.json
"""

from __future__ import annotations

import json
import math
import pathlib
import re
import unicodedata
from collections import Counter, defaultdict

ROOT = pathlib.Path(r"C:\DAWID_PRACE\Anatomia\Anaotmia")

HTML_TAG_RE = re.compile(r"<[^>]+>")
NON_WORD_RE = re.compile(r"[^a-z0-9]+")

PL_TRANS = str.maketrans("ąćęłńóśźżĄĆĘŁŃÓŚŹŻ", "acelnoszzACELNOSZZ")

STOPWORDS = {
    "i", "w", "z", "na", "do", "od", "po", "o", "u", "a", "ze", "si", "sie",
    "oraz", "jak", "jako", "czy", "lub", "albo", "nie", "tak", "jest", "sa",
    "to", "te", "ten", "ta", "tych", "tym", "tego", "tej", "ktory", "ktora",
    "ktore", "ktorych", "przez", "dla", "przy", "nad", "pod", "przed", "poza",
    "ich", "go", "jej", "jego", "moze", "moga", "tylko", "juz", "gdy", "poniewaz",
    "zadanie", "podaj", "okresl", "wyjasnij", "wykaz", "uzasadnij", "ocen",
    "napisz", "zapisz", "oblicz", "rozstrzygnij", "przedstaw", "zaproponuj",
    "uzupelnij", "schemat", "tabela", "rysunek", "wykres", "pkt", "za", "odp",
    "prawda", "falsz", "prawdziwosc", "stwierdzen", "ponizszych", "na podstawie",
    "odpowiedz", "zwiazek", "proces", "reakcja", "reakcji", "reakcje", "wplyw",
    "czesc", "dzial", "podstawy", "budowa", "funkcja", "funkcje", "rola",
    "znaczenie", "wybrane", "zagadnienia", "wlasciwosci", "zastosowanie",
}


def strip_html(raw: str) -> str:
    return HTML_TAG_RE.sub(" ", raw or "")


def norm_text(raw: str) -> str:
    s = strip_html(raw).translate(PL_TRANS).lower()
    s = unicodedata.normalize("NFKD", s)
    return "".join(ch for ch in s if not unicodedata.combining(ch))


def stem_token(tok: str) -> str:
    if len(tok) > 6:
        return tok[:6]
    if len(tok) > 4:
        return tok[:4]
    return tok


def tokenize(raw: str) -> list[str]:
    cleaned = norm_text(raw)
    out: list[str] = []
    for tok in NON_WORD_RE.split(cleaned):
        if len(tok) < 3 or tok.isdigit() or tok in STOPWORDS:
            continue
        out.append(stem_token(tok))
    return out


def is_excluded_chapter(slug: str, title: str) -> bool:
    low_s = slug.lower()
    low_t = norm_text(title)
    bad_slugs = (
        "indeks-hasel",
        "bibliografia",
        "slownik-kluczowych",
        "-zakres-rozszerzony",
        "zadania-powtorzeniowe",
        "analiza-statystyczna-w-badaniach",
    )
    if any(b in low_s for b in bad_slugs):
        return True
    if any(b in low_t for b in ("indeks hasel", "bibliografia", "slownik kluczowych")):
        return True
    return False


def extract_json_object_after_equals(ts_text: str) -> dict:
    # Chapter files end with `: StructuredChapter = { ... };`
    idx = ts_text.find("= {")
    if idx == -1:
        raise ValueError("Cannot find '= {' in TS chapter file")
    body = ts_text[idx + 2 :].strip()
    if body.endswith(";"):
        body = body[:-1].strip()
    return json.loads(body)


def disambiguate_titles(chapters: list[dict]) -> list[dict]:
    totals = Counter(ch["title"] for ch in chapters)
    seen: Counter[str] = Counter()
    result: list[dict] = []
    for ch in chapters:
        t = ch["title"]
        if totals[t] >= 2:
            seen[t] += 1
            ch = {**ch, "title": f"{t} (część {seen[t]}/{totals[t]})"}
        result.append(ch)
    return result


def load_subject_chapters(subject: str) -> list[dict]:
    """
    Replicates `src/server/repositories/{biologia,chemia}/domains.ts` +
    `disambiguateSectionTitles` so every `(slug, title)` matches Next.js 1:1.
    """
    oer_path = ROOT / f"src/data/oer-generated/{subject}.json"
    oer_entries = json.loads(oer_path.read_text(encoding="utf-8"))

    if subject == "biologia":
        domain_defs = [
            ("bio1", "biologia-na-czasie-1-komorka-i-metabolizm"),
            ("bio2", "biologia-na-czasie-2-roznorodnosc-organizmow"),
            ("bio3", "biologia-na-czasie-3-anatomia-i-fizjologia-czlowieka"),
            ("bio4", "biologia-na-czasie-4-genetyka-ewolucja-i-ekologia"),
        ]
        dzial_dir = ROOT / "src/data/biologia/dzialy"
        all_chapters: list[dict] = []
        for tag, domain_id in domain_defs:
            barrel_text = (dzial_dir / f"{tag}.ts").read_text(encoding="utf-8")
            ids = re.findall(r'\{\s*id:\s*"([^"]+)"', barrel_text)
            domain_chapters: list[dict] = []
            for slug in ids:
                ch_path = dzial_dir / f"{slug}.ts"
                data = extract_json_object_after_equals(ch_path.read_text(encoding="utf-8"))
                domain_chapters.append(
                    build_chapter_record(subject, slug, domain_id, data, is_oer=False)
                )
            for entry in oer_entries:
                if entry.get("domainId") == domain_id:
                    domain_chapters.append(
                        build_chapter_record(
                            subject, entry["id"], domain_id, entry["data"], is_oer=True
                        )
                    )
            all_chapters.extend(disambiguate_titles(domain_chapters))
        return all_chapters

    elif subject == "chemia":
        dzial_dir = ROOT / "src/data/chemia/dzialy"
        all_chapters = []
        barrel_text = (dzial_dir / "chem1.ts").read_text(encoding="utf-8")
        ids = re.findall(r'\{\s*id:\s*"([^"]+)"', barrel_text)
        chem1_chapters: list[dict] = []
        for slug in ids:
            ch_path = dzial_dir / f"{slug}.ts"
            data = extract_json_object_after_equals(ch_path.read_text(encoding="utf-8"))
            chem1_chapters.append(
                build_chapter_record(
                    subject, slug, "bielanski-podstawy-chemii-nieorganicznej-1", data, is_oer=False
                )
            )
        all_chapters.extend(disambiguate_titles(chem1_chapters))

        for domain_id in (
            "chemia-fizyczna-roztwory-i-elektrochemia",
            "chemia-organiczna-i-polimery",
        ):
            oer_domain_chapters = [
                build_chapter_record(
                    subject, entry["id"], domain_id, entry["data"], is_oer=True
                )
                for entry in oer_entries
                if entry.get("domainId") == domain_id
            ]
            all_chapters.extend(disambiguate_titles(oer_domain_chapters))
        return all_chapters

    raise ValueError(f"Unsupported subject: {subject}")


def build_chapter_record(
    subject: str, slug: str, domain_id: str, data: dict, is_oer: bool
) -> dict:
    title = data["chapterTitle"]
    toc_titles = " ".join(item.get("title", "") for item in data.get("toc", []))
    pages_html = " ".join(p.get("htmlContent", "") for p in data.get("pages", []))
    quiz_text = " ".join(
        f"{q.get('question', '')} {q.get('answer', '')}"
        for q in data.get("chapterQuiz", [])
    )
    return {
        "subject": subject,
        "slug": slug,
        "domainId": domain_id,
        "title": title,
        "isOer": is_oer,
        "excluded": is_excluded_chapter(slug, title),
        "titleNorm": norm_text(title),
        "tocNorm": norm_text(toc_titles),
        "bodyNorm": norm_text(pages_html + " " + quiz_text),
        "titleTokens": Counter(tokenize(title + " " + slug.replace("-", " "))),
        "tocTokens": Counter(tokenize(toc_titles)),
        "bodyTokens": Counter(tokenize(pages_html + " " + quiz_text)),
    }


# High-precision domain & mechanism phrase hints -> compatible domain / slug substrings / concept boosts
BIO_SECTION_DOMAIN_BOOSTS: dict[str, set[str]] = {
    "matura-bio-dzial-i": {"biologia-na-czasie-1-komorka-i-metabolizm"},
    "matura-bio-dzial-ii": {"biologia-na-czasie-1-komorka-i-metabolizm"},
    "matura-bio-dzial-iii": {"biologia-na-czasie-1-komorka-i-metabolizm"},
    "matura-bio-dzial-iv": {"biologia-na-czasie-2-roznorodnosc-organizmow"},
    "matura-bio-dzial-v": {"biologia-na-czasie-2-roznorodnosc-organizmow"},
    "matura-bio-dzial-vi": {"biologia-na-czasie-2-roznorodnosc-organizmow"},
    "matura-bio-dzial-vii": {"biologia-na-czasie-3-anatomia-i-fizjologia-czlowieka"},
    "matura-bio-dzial-viii": {"biologia-na-czasie-4-genetyka-ewolucja-i-ekologia"},
    "matura-bio-dzial-ix": {"biologia-na-czasie-4-genetyka-ewolucja-i-ekologia"},
    "matura-bio-dzial-x": {"biologia-na-czasie-4-genetyka-ewolucja-i-ekologia"},
    "matura-bio-dzial-xi": {"biologia-na-czasie-4-genetyka-ewolucja-i-ekologia"},
}

CHEM_SECTION_DOMAIN_BOOSTS: dict[str, set[str]] = {
    "matura-chem-dzial-vi": {"chemia-fizyczna-roztwory-i-elektrochemia", "bielanski-podstawy-chemii-nieorganicznej-1"},
    "matura-chem-dzial-vii": {"chemia-fizyczna-roztwory-i-elektrochemia", "bielanski-podstawy-chemii-nieorganicznej-1"},
    "matura-chem-dzial-ix": {"chemia-organiczna-i-polimery"},
    "matura-chem-dzial-x": {"chemia-organiczna-i-polimery"},
    "matura-chem-dzial-xi": {"chemia-organiczna-i-polimery"},
    "matura-chem-dzial-xii": {"chemia-organiczna-i-polimery"},
}

# Exact phrase overrides/boosts so classic CKE topics always land on the spot-on chapter
BIO_PHRASE_BOOSTS: list[tuple[re.Pattern[str], str, float]] = [
    (re.compile(r"\b(crispr|pcr|elektroforez|restrykcyjn|plazmid|klonowan|gmo|transgeniczn|sekwencjonowan)"), "biotechnologia", 28.0),
    (re.compile(r"\b(szczepion|surowic|przeciwcial|igg|mhc|limfocyt|odpornosc|fagocytoz|makrofag|antygen)"), "immunologia", 28.0),
    (re.compile(r"\b(hardy|weinberg|dobor natural|specjac|filogenez|dryf genetycz|ewolucj|dobor plciow)"), "ewoluc", 18.0),
    (re.compile(r"\b(eutrofizacj|gause|nisza ekologiczn|troficzn|biocenoz|ekosystem|azotu|sukcesj|porost)"), "ekologia", 20.0),
    (re.compile(r"\b(fotosyntez|kalvin|calvin|rubisco|fotosystem|chlorofil|tylakoid|faza jasna|faza ciemna)"), "fotosyntez", 22.0),
    (re.compile(r"\b(glikoliz|krebs|lancuch oddechow|fermentacj|oddychanie tlenowe|atp|pirogronian)"), "oddychanie", 18.0),
    (re.compile(r"\b(enzym|michaelis|inhibitor|kompetycyjn|allosterycz|koenzym|apoenzym|centrum aktywn)"), "enzym", 20.0),
    (re.compile(r"\b(osmoz|plazmoliz|turgo|dyfuzj|transport aktywn|pompa sodowo|blona komorkow|fosfolipid)"), "blon", 18.0),
    (re.compile(r"\b(mitoz|mejoz|kariokineza|cytokineza|crossing|interfaza|chromatyd)"), "mitoz", 16.0),
    (re.compile(r"\b(replikacj|okazaki|helikaz|polimeraza dna|transkrypcj|translacj|kodon|operon|rybosom)"), "replikac", 15.0),
    (re.compile(r"\b(mendel|krzyzowk|allel|epistaz|sprzezen|grupy krwi|hemofili|daltonizm|rodowod)"), "genetyk", 14.0),
    (re.compile(r"\b(auksyn|giberelin|etylen|fitohormon|ksylem|floem|przemiana pokolen|gametofit|sporofit|szpark)"), "botanika", 20.0),
    (re.compile(r"\b(wirus|bakteriofag|retrowirus|hiv|bakteri|antybiotykoopor)"), "wirus", 18.0),
    (re.compile(r"\b(nefron|kłębusz|klebusz|mocznik|mocz|henle|wydalnicz|adh|wazopresyn)"), "wydalnicz", 18.0),
    (re.compile(r"\b(insulin|glukagon|trzustk|tarczyc|tyroksyn|adrenalin|przysadk|kortyzol|hormon)"), "hormon", 16.0),
    (re.compile(r"\b(synaps|akson|potencjal czynnosciowy|neuroprzekaznik|acetylocholin|mielin|odruch)"), "nerwow", 16.0),
    (re.compile(r"\b(hemoglobin|bohr|mioglobin|krwionos|serce|komor|przedsion|erytrocyt|plytki krwi)"), "krwionos", 16.0),
    (re.compile(r"\b(proby kontrolnej|proba kontrolna|proba badawcza|mikroskop|lugola|biuret)"), "metodyka", 18.0),
]

CHEM_PHRASE_BOOSTS: list[tuple[re.Pattern[str], str, float]] = [
    (re.compile(r"\b(enancjomer|diastereoizomer|mezo|fischer|chiraln|asymetryczn|czynnosci optycz|izomeria optyczn|konfiguracja d|l)"), "stereoizomeria", 36.0),
    (re.compile(r"\b(tollens|trommer|fehling|lucasa|aldehyd|keton|alkohol|fenol|etanol|metanal|propanon|grupa karbonylow)"), "alkohole-fenole-aldehydy", 34.0),
    (re.compile(r"\b(ester|estry|estryfikacj|zmydlan|tluszcz|mydl|kwas karboksylow|kwas octowy|etanowy|benzoesowy|oleinowy)"), "kwasy-karboksylowe-estry", 34.0),
    (re.compile(r"\b(aminokwas|peptyd|bialk|biuret|ksantoprotein|punkt izoelektrycz|glukoz|fruktoz|sacharoz|skrobi|celuloz|haworth|polimer|polikondensacj|aminy|amid)"), "aminy-aminokwasy-cukry", 34.0),
    (re.compile(r"\b(alkan|alken|alkin|benzen|toluen|aromatycz|wodoroweg|weglowodor|markownikow|nitrowan|bromowan|addycj|substytucj|etylen|eten|etyn|butan|propen|cyklo)"), "weglowodory-hybrydyzacja", 34.0),
    (re.compile(r"\b(kso|iloczyn rozpuszczalnosci|wytrac|osad|efekt wspolnego jonu|agi|agcl|baso4|pbi2|caf2|mgoh2)"), "iloczyn-rozpuszczalnosci", 34.0),
    (re.compile(r"\b(bufor|hydroliz|ostwald|bronsted|ph\b|poh\b|kwasy|zasad|miareczkow|wodorotlenek|dysocjacj|stopien dysocjacji|stala dysocjacji|ka\b|kb\b|soli)"), "roztwory-wodne-ph-hydroliza", 26.0),
    (re.compile(r"\b(ogniw|elektroliz|katod|anod|potencjal standardow|sem\b|szereg napieciow|korozj|daniella|faraday|redoks|utlenian|redukcj|bilans)"), "elektrochemia-szereg-napieciowy", 30.0),
    (re.compile(r"\b(hess|entalpi|termochemi|cieplo spalania|cieplo tworzenia|egzoterm|endoterm|deltaho)"), "entalp", 20.0),
    (re.compile(r"\b(chatelier|rownowag|kc\b|kp\b|stala rownowagi|szybkosc reakcji|energia aktywacji|katalizator|kinetyk)"), "rownowag", 18.0),
    (re.compile(r"\b(konfiguracj|orbital|liczby kwantowe|pauli|hund|podpowlok|okresow|elektroujemn|promien atomowy|energia jonizacji)"), "konfiguracj", 16.0),
    (re.compile(r"\b(wiazani|hybrydyzacj|sp3|sp2|sp\b|ksztalt czasteczki|dipol|wodorowe|jonowe|kowalencyjne|lewis)"), "wiazan", 16.0),
    (re.compile(r"\b(izotop|promieniotworcz|rozpad|alfa|beta|okres poltrwania|nuklid|jadro atomowe)"), "izotop", 18.0),
    (re.compile(r"\b(amfoterycz|al2o3|cr2o3|znoh2|mangan|kmno4|chrom|dichromian|kompleks|blok d|miedz|zelazo)"), "amfoter", 15.0),
    (re.compile(r"\b(stechiometr|mol\b|mole|masa molowa|clapeyron|pv=nrt|gaz|stezenie procentowe|stezenie molowe|wydajnosc)"), "stechiometr", 16.0),
]


class ChapterMatcher:
    def __init__(self, subject: str):
        self.subject = subject
        raw_chapters = load_subject_chapters(subject)
        self.chapters = [c for c in raw_chapters if not c["excluded"]]
        self.by_slug = {c["slug"]: c for c in self.chapters}
        self.all_by_slug = {c["slug"]: c for c in raw_chapters}
        # Compute IDF over chapter titles + body tokens
        df: Counter[str] = Counter()
        for ch in self.chapters:
            vocab = set(ch["titleTokens"]) | set(ch["tocTokens"]) | set(ch["bodyTokens"])
            for tok in vocab:
                df[tok] += 1
        n = max(1, len(self.chapters))
        self.idf = {tok: math.log((n + 1) / (freq + 1)) + 1.0 for tok, freq in df.items()}

    def best_match(
        self,
        text: str,
        related_topic_ids: list[str] | None = None,
    ) -> dict:
        norm = norm_text(text)
        tokens = Counter(tokenize(text))
        topic_ids = related_topic_ids or []

        domain_boosts: set[str] = set()
        if self.subject == "biologia":
            for tid in topic_ids:
                domain_boosts |= BIO_SECTION_DOMAIN_BOOSTS.get(tid, set())
            phrase_rules = BIO_PHRASE_BOOSTS
        else:
            for tid in topic_ids:
                domain_boosts |= CHEM_SECTION_DOMAIN_BOOSTS.get(tid, set())
            phrase_rules = CHEM_PHRASE_BOOSTS

        # Precompute triggered phrase rules for speed
        triggered: list[tuple[str, float]] = []
        for pat, target_frag, bonus in phrase_rules:
            if pat.search(norm):
                triggered.append((target_frag, bonus))

        best_score = -1.0
        best_ch = self.chapters[0]

        for ch in self.chapters:
            score = 0.0
            if domain_boosts:
                if ch["domainId"] in domain_boosts:
                    score += 8.0
                else:
                    # Penalize clear cross-domain drift (e.g. inorganic Bielański vs organic Chemia)
                    if self.subject == "chemia" and any(
                        tid in ("matura-chem-dzial-ix", "matura-chem-dzial-x", "matura-chem-dzial-xi", "matura-chem-dzial-xii")
                        for tid in topic_ids
                    ):
                        score -= 10.0

            # Weighted token overlap with IDF
            for tok, q_tf in tokens.items():
                idf = self.idf.get(tok, 1.0)
                tf_weight = min(q_tf, 3)
                if tok in ch["titleTokens"]:
                    score += 4.5 * idf * tf_weight
                if tok in ch["tocTokens"]:
                    score += 2.6 * idf * tf_weight
                bt = ch["bodyTokens"].get(tok, 0)
                if bt > 0:
                    score += 0.9 * idf * min(bt, 4) * tf_weight

            # Phrase / mechanism boost
            for target_frag, bonus in triggered:
                if target_frag in ch["slug"] or target_frag in ch["titleNorm"]:
                    score += bonus
                elif target_frag in ch["tocNorm"]:
                    score += bonus * 0.45

            # Prefer non-generic OER synthesis chapters slightly on ties
            if ch["isOer"]:
                score += 0.5

            if score > best_score:
                best_score = score
                best_ch = ch

        return {
            "subject": self.subject,
            "slug": best_ch["slug"],
            "title": best_ch["title"],
            "href": f"/theory/{self.subject}/{best_ch['slug']}",
        }


def build_task_text(task: dict) -> str:
    parts = [
        task.get("promptHtml", ""),
        task.get("operationalVerb", ""),
        task.get("officialAnswerKey", ""),
        task.get("stepByStepJustification", ""),
    ]
    tbl = task.get("interactiveTableData")
    if tbl:
        for row in tbl.get("rows", []):
            parts.append(row.get("statement", ""))
            parts.append(row.get("correctAnswer", ""))
    for sub in task.get("subTasks") or []:
        parts.append(sub.get("promptHtml", ""))
        parts.append(sub.get("officialAnswerKey", ""))
    return " ".join(parts)


def build_subtask_text(task: dict, sub: dict) -> str:
    parts = [
        task.get("promptHtml", "")[:600],  # Bundle context
        sub.get("promptHtml", ""),
        sub.get("operationalVerb", ""),
        sub.get("officialAnswerKey", ""),
    ]
    tbl = sub.get("interactiveTableData")
    if tbl:
        for row in tbl.get("rows", []):
            parts.append(row.get("statement", ""))
            parts.append(row.get("correctAnswer", ""))
    return " ".join(parts)


def main() -> None:
    bio_matcher = ChapterMatcher("biologia")
    chem_matcher = ChapterMatcher("chemia")
    print(f"Loaded Biologia chapters: {len(bio_matcher.all_by_slug)} ({len(bio_matcher.chapters)} instructional targets)")
    print(f"Loaded Chemia   chapters: {len(chem_matcher.all_by_slug)} ({len(chem_matcher.chapters)} instructional targets)")

    matchers = {"biologia": bio_matcher, "chemia": chem_matcher}
    lookup_by_sheet_subtask: dict[tuple[str, str, str], dict] = {}
    lookup_by_sheet_task: dict[tuple[str, str], dict] = {}
    sheet_topic_hints: dict[tuple[str, str], list[str]] = defaultdict(list)

    for subject, fname in (
        ("biologia", "src/data/cke-exams/biologia-cke-tasks.json"),
        ("chemia", "src/data/cke-exams/chemia-cke-tasks.json"),
    ):
        path = ROOT / fname
        tasks = json.loads(path.read_text(encoding="utf-8"))
        matcher = matchers[subject]
        subtask_count = 0

        for task in tasks:
            sheet_id = task.get("sheetId") or f"{subject}-{task['year']}-{task['month']}-f{task['formula']}"
            topic_ids = task.get("relatedTopicIds") or []
            task_num = str(task.get("taskNumber", "")).strip()
            sheet_topic_hints[(sheet_id, task_num)].extend(topic_ids)

            task_chapter = matcher.best_match(build_task_text(task), topic_ids)
            task["relatedChapter"] = task_chapter
            lookup_by_sheet_task[(sheet_id, task_num)] = task_chapter

            for sub in task.get("subTasks") or []:
                sub_num = str(sub.get("subTaskNumber", "")).strip()
                sub_chapter = matcher.best_match(build_subtask_text(task, sub), topic_ids)
                sub["relatedChapter"] = sub_chapter
                lookup_by_sheet_subtask[(sheet_id, task_num, sub_num)] = sub_chapter
                # Also index by normalized leading integer task number
                m = re.search(r"\d+", task_num)
                if m:
                    lookup_by_sheet_subtask[(sheet_id, m.group(0), sub_num)] = sub_chapter
                subtask_count += 1

            m = re.search(r"\d+", task_num)
            if m:
                lookup_by_sheet_task[(sheet_id, m.group(0))] = task_chapter
                sheet_topic_hints[(sheet_id, m.group(0))].extend(topic_ids)

        path.write_text(
            json.dumps(tasks, ensure_ascii=False, indent=2) + "\n",
            encoding="utf-8",
            newline="\n",
        )
        print(f"Mapped {fname}: {len(tasks)} tasks, {subtask_count} subtasks")

    # Map Biology & Chemistry PDF overlays
    overlays_path = ROOT / "src/data/cke-exams/cke-pdf-overlays.json"
    overlays = json.loads(overlays_path.read_text(encoding="utf-8"))
    ann_mapped = 0
    ann_exact = 0
    ann_scored = 0

    for sheet_id, pages in overlays.items():
        if sheet_id.startswith("biologia-"):
            subject = "biologia"
        elif sheet_id.startswith("chemia-"):
            subject = "chemia"
        else:
            continue
        matcher = matchers[subject]

        for _page_no, anns in pages.items():
            for ann in anns:
                tnum = str(ann.get("taskNumber", "")).strip()
                snum = str(ann.get("subTaskNumber") or "").strip()
                m = re.search(r"\d+", tnum)
                t_digits = m.group(0) if m else tnum

                # If annotation itself has strong mechanism/concept signals, score directly with topic hint
                # OR prefer exact subtask match when subtask match came from full prompt+key
                direct_chapter = (
                    lookup_by_sheet_subtask.get((sheet_id, tnum, snum))
                    or lookup_by_sheet_subtask.get((sheet_id, t_digits, snum))
                    or lookup_by_sheet_task.get((sheet_id, tnum))
                    or lookup_by_sheet_task.get((sheet_id, t_digits))
                )
                if direct_chapter is not None:
                    ann["relatedChapter"] = direct_chapter
                    ann_exact += 1
                else:
                    topic_ids = sheet_topic_hints.get((sheet_id, t_digits), [])
                    ann_text = " ".join([
                        ann.get("operationalVerb", ""),
                        ann.get("answerText", ""),
                        ann.get("marginNote", ""),
                    ])
                    ann["relatedChapter"] = matcher.best_match(ann_text, topic_ids)
                    ann_scored += 1
                ann_mapped += 1

    overlays_path.write_text(
        json.dumps(overlays, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
        newline="\n",
    )
    print(f"Mapped overlays: {ann_mapped} total Bio/Chem annotations ({ann_exact} linked via task/subtask, {ann_scored} scored directly)")

    # Strict validation: 0 missing, 0 broken slugs
    broken = 0
    for subject, fname in (
        ("biologia", "src/data/cke-exams/biologia-cke-tasks.json"),
        ("chemia", "src/data/cke-exams/chemia-cke-tasks.json"),
    ):
        valid_slugs = set(matchers[subject].all_by_slug.keys())
        tasks = json.loads((ROOT / fname).read_text(encoding="utf-8"))
        for task in tasks:
            rc = task.get("relatedChapter")
            if not rc or rc["slug"] not in valid_slugs or rc["href"] != f"/theory/{subject}/{rc['slug']}":
                broken += 1
            for sub in task.get("subTasks") or []:
                src = sub.get("relatedChapter")
                if not src or src["slug"] not in valid_slugs or src["href"] != f"/theory/{subject}/{src['slug']}":
                    broken += 1

    for sheet_id, pages in overlays.items():
        if sheet_id.startswith("biologia-"):
            subject = "biologia"
        elif sheet_id.startswith("chemia-"):
            subject = "chemia"
        else:
            continue
        valid_slugs = set(matchers[subject].all_by_slug.keys())
        for pages_list in pages.values():
            for ann in pages_list:
                rc = ann.get("relatedChapter")
                if not rc or rc["slug"] not in valid_slugs or rc["href"] != f"/theory/{subject}/{rc['slug']}":
                    broken += 1

    print(f"Validation complete: {broken} broken or missing links")
    if broken > 0:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
