#!/usr/bin/env python3
"""
generate_course_audio.py
------------------------
Generates compact mono MP3 audio summaries (`24kHz`, `48kbps`, mono) for all
80 lessons in `matura-biologia-rozszerzona` and `matura-chemia-rozszerzona`:
  - Tier 1: `edge-tts` (`pl-PL-ZofiaNeural`), probed once on startup
  - Tier 2: Google Translate Polish TTS (`translate_tts`, `tl=pl`) + `ffmpeg` normalization
  - Tier 3: Offline Windows SAPI5 (`Microsoft Paulina Desktop`, `pl-PL`) + `ffmpeg`

Idempotent: skips existing MP3s larger than 4096 bytes unless `--force` is passed.
"""

from __future__ import annotations

import argparse
import asyncio
import os
import random
import re
import ssl
import subprocess
import sys
import urllib.parse
import urllib.request
from pathlib import Path

import aiohttp
import certifi
import edge_tts
import edge_tts.communicate as edge_cm

ROOT_DIR = Path(__file__).resolve().parent.parent
AUDIO_ROOT = ROOT_DIR / "public" / "audio" / "courses"

COURSE_SPECS = [
    (
        "course-matura-biologia-pr",
        sorted((ROOT_DIR / "src" / "data" / "courses" / "biologia-matura").glob("moduly-*.ts")),
    ),
    (
        "course-matura-chemia-pr",
        sorted((ROOT_DIR / "src" / "data" / "courses" / "chemia-matura").glob("moduly-*.ts")),
    ),
]

LESSON_RE = re.compile(
    r'id:\s*"((?:bio|chem)-m\d+-l\d+)"[\s\S]*?title:\s*(?:\n\s*)?"((?:[^"\\]|\\.)+)"'
    r'[\s\S]*?audioSummaryScript:\s*(?:\n\s*)?"((?:[^"\\]|\\.)+)"',
)


def clean_ts_string(raw: str) -> str:
    txt = (
        raw.replace('\\"', '"')
        .replace("\\n", " ")
        .replace("\\t", " ")
        .replace("\\\\", "\\")
    )
    txt = re.sub(r"<[^>]+>", " ", txt)
    txt = (
        txt.replace("$", "")
        .replace("•", ",")
        .replace("→", " daje ")
        .replace("⇌", " w równowadze z ")
        .replace("°C", " stopni Celsjusza")
        .replace("⁻", " minus ")
        .replace("⁺", " plus ")
    )
    txt = re.sub(r"\s+", " ", txt).strip()
    return txt


def collect_lessons() -> list[tuple[str, str, str]]:
    items: list[tuple[str, str, str]] = []
    for course_id, files in COURSE_SPECS:
        seen_ids: set[str] = set()
        for ts_file in files:
            src = ts_file.read_text(encoding="utf-8")
            for m in LESSON_RE.finditer(src):
                lid = m.group(1).strip()
                if lid in seen_ids:
                    continue
                seen_ids.add(lid)
                title = clean_ts_string(m.group(2))
                script = clean_ts_string(m.group(3))
                speech = f"{title}. {script}"
                items.append((course_id, lid, speech))
    return items


def chunk_text_for_tts(text: str, max_chars: int = 180) -> list[str]:
    clean = re.sub(r"\s+", " ", text).strip()
    if not clean:
        return []
    sentences = re.split(r"(?<=[.!?;:])\s+", clean)
    chunks: list[str] = []
    buf = ""

    def flush_buf() -> None:
        nonlocal buf
        if buf.strip():
            chunks.append(buf.strip())
            buf = ""

    for sent in sentences:
        s = sent.strip()
        if not s:
            continue
        if len(s) <= max_chars:
            cand = f"{buf} {s}".strip() if buf else s
            if len(cand) <= max_chars:
                buf = cand
            else:
                flush_buf()
                buf = s
        else:
            flush_buf()
            words = s.split(" ")
            for w in words:
                cand = f"{buf} {w}".strip() if buf else w
                if len(cand) <= max_chars:
                    buf = cand
                else:
                    flush_buf()
                    buf = w
            flush_buf()
    flush_buf()
    return chunks


def build_ssl_context() -> ssl.SSLContext:
    cafile = os.environ.get("SSL_CERT_FILE") or certifi.where()
    ctx = ssl.create_default_context(cafile=cafile)
    if os.environ.get("SSL_CERT_FILE") and Path(certifi.where()).is_file():
        ctx.load_verify_locations(cafile=certifi.where())
    return ctx


async def probe_edge_tts(ssl_ctx: ssl.SSLContext, proxy_url: str | None) -> bool:
    try:
        if os.environ.get("SSL_CERT_FILE"):
            edge_cm.SSL_CTX.load_verify_locations(cafile=os.environ["SSL_CERT_FILE"])
        if Path(certifi.where()).is_file():
            edge_cm.SSL_CTX.load_verify_locations(cafile=certifi.where())
        comm = edge_tts.Communicate(
            "Próba dźwięku maturalnego.",
            voice="pl-PL-ZofiaNeural",
            proxy=proxy_url,
            connector=aiohttp.TCPConnector(ssl=ssl_ctx),
        )
        got = 0
        async for chunk in comm.stream():
            if chunk.get("type") == "audio":
                got += len(chunk.get("data", b""))
                if got > 512:
                    return True
        return got > 512
    except Exception:  # noqa: BLE001
        return False


def transcode_to_mono_mp3(input_path: Path, out_path: Path) -> bool:
    tmp_out = out_path.with_suffix(".final.mp3")
    res = subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-loglevel",
            "error",
            "-i",
            str(input_path),
            "-ac",
            "1",
            "-ar",
            "24000",
            "-b:a",
            "48k",
            str(tmp_out),
        ],
        capture_output=True,
        check=False,
    )
    if res.returncode == 0 and tmp_out.is_file() and tmp_out.stat().st_size > 4096:
        tmp_out.replace(out_path)
        return True
    if tmp_out.is_file():
        tmp_out.unlink(missing_ok=True)
    return False


def synth_google_tts_sync(text: str, out_path: Path, ssl_ctx: ssl.SSLContext) -> bool:
    chunks = chunk_text_for_tts(text, max_chars=180)
    if not chunks:
        return False

    raw_parts: list[bytes] = []
    for chunk in chunks:
        q = urllib.parse.quote(chunk)
        url = f"https://translate.google.com/translate_tts?ie=UTF-8&q={q}&tl=pl&client=tw-ob"
        ok = False
        for attempt in range(4):
            try:
                req = urllib.request.Request(
                    url,
                    headers={
                        "User-Agent": (
                            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
                            "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
                        ),
                        "Referer": "https://translate.google.com/",
                    },
                )
                with urllib.request.urlopen(req, context=ssl_ctx, timeout=15) as resp:
                    data = resp.read()
                if resp.status == 200 and len(data) > 512:
                    raw_parts.append(data)
                    ok = True
                    break
            except Exception:  # noqa: BLE001
                import time

                time.sleep(0.6 * (attempt + 1) + random.uniform(0.1, 0.35))
        if not ok:
            return False

    raw_mp3 = out_path.with_suffix(".raw.mp3")
    try:
        raw_mp3.write_bytes(b"".join(raw_parts))
        return transcode_to_mono_mp3(raw_mp3, out_path)
    finally:
        raw_mp3.unlink(missing_ok=True)


def synth_windows_sapi_sync(text: str, out_path: Path) -> bool:
    wav_path = out_path.with_suffix(".sapi.wav")
    txt_path = out_path.with_suffix(".sapi.txt")
    txt_path.write_text(text, encoding="utf-8")
    ps_script = (
        "Add-Type -AssemblyName System.Speech; "
        "$s = New-Object System.Speech.Synthesis.SpeechSynthesizer; "
        "try { $s.SelectVoice('Microsoft Paulina Desktop') } catch {}; "
        f"$s.SetOutputToWaveFile('{str(wav_path).replace(chr(39), chr(39)*2)}'); "
        f"$t = [System.IO.File]::ReadAllText('{str(txt_path).replace(chr(39), chr(39)*2)}', [System.Text.Encoding]::UTF8); "
        "$s.Speak($t); "
        "$s.Dispose()"
    )
    try:
        res = subprocess.run(
            ["powershell", "-NoProfile", "-Command", ps_script],
            capture_output=True,
            check=False,
        )
        if res.returncode != 0 or not wav_path.is_file() or wav_path.stat().st_size <= 4096:
            return False
        return transcode_to_mono_mp3(wav_path, out_path)
    finally:
        wav_path.unlink(missing_ok=True)
        txt_path.unlink(missing_ok=True)


async def synth_one(
    sem: asyncio.Semaphore,
    course_id: str,
    lesson_id: str,
    text: str,
    force: bool,
    edge_ok: bool,
    ssl_ctx: ssl.SSLContext,
    proxy_url: str | None,
) -> str:
    out_dir = AUDIO_ROOT / course_id
    out_dir.mkdir(parents=True, exist_ok=True)
    out_path = out_dir / f"{lesson_id}.mp3"

    if not force and out_path.is_file() and out_path.stat().st_size > 4096:
        return "skipped"

    async with sem:
        if edge_ok:
            tmp_edge = out_path.with_suffix(".edge.mp3")
            connector = aiohttp.TCPConnector(ssl=ssl_ctx)
            try:
                comm = edge_tts.Communicate(
                    text,
                    voice="pl-PL-ZofiaNeural",
                    rate="+0%",
                    connector=connector,
                    proxy=proxy_url,
                )
                await comm.save(str(tmp_edge))
                if tmp_edge.is_file() and tmp_edge.stat().st_size > 4096 and transcode_to_mono_mp3(tmp_edge, out_path):
                    return "edge-tts"
            except Exception:  # noqa: BLE001
                pass
            finally:
                tmp_edge.unlink(missing_ok=True)
                await connector.close()

        ok_gtts = await asyncio.to_thread(synth_google_tts_sync, text, out_path, ssl_ctx)
        if ok_gtts:
            return "google-tts"

        ok_sapi = await asyncio.to_thread(synth_windows_sapi_sync, text, out_path)
        if ok_sapi:
            return "windows-sapi"

        raise RuntimeError(f"All 3 TTS tiers failed for {course_id}/{lesson_id}")


async def main_async(force: bool, concurrency: int) -> int:
    lessons = collect_lessons()
    if len(lessons) != 80:
        print(
            f"ERROR: Expected 80 lessons (40 Bio + 40 Chem), extracted {len(lessons)}.",
            file=sys.stderr,
        )
        return 1

    ssl_ctx = build_ssl_context()
    proxy_url = (
        os.environ.get("HTTPS_PROXY")
        or os.environ.get("https_proxy")
        or os.environ.get("HTTP_PROXY")
    )

    edge_ok = await probe_edge_tts(ssl_ctx, proxy_url)
    print(f"TTS probe: edge_tts_available={edge_ok} (fallback=google-tts -> windows-sapi)")

    sem = asyncio.Semaphore(max(1, concurrency))
    results = await asyncio.gather(
        *(
            synth_one(sem, cid, lid, txt, force, edge_ok, ssl_ctx, proxy_url)
            for cid, lid, txt in lessons
        )
    )
    counts: dict[str, int] = {}
    for r in results:
        counts[r] = counts.get(r, 0) + 1
    total_kb = sum(
        (AUDIO_ROOT / cid / f"{lid}.mp3").stat().st_size
        for cid, lid, _ in lessons
    ) / 1024.0
    print(
        f"Course audio ready: total={len(lessons)} breakdown={counts} "
        f"total_size={total_kb:.1f} KB ({total_kb / 1024.0:.2f} MB)"
    )
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(description="Generate 80 course MP3 audio summaries.")
    parser.add_argument("--force", action="store_true", help="Regenerate existing MP3 files.")
    parser.add_argument("--concurrency", type=int, default=3, help="Parallel synthesis workers.")
    args = parser.parse_args()
    return asyncio.run(main_async(force=args.force, concurrency=args.concurrency))


if __name__ == "__main__":
    raise SystemExit(main())
