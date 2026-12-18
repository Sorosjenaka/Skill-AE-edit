"""Reusable CLI: 100% Blind Audio Anti-Spill Audit + True Audio-Synced Anti-AI Human Subtitle Builder.

Usage examples:
  # 1. Blind audit all WAV clips in a folder against a dialog CSV (zero confirmation bias!)
  python humanize_and_sync_subtitles.py blind-audit --csv dialog.csv --clips-dir audio/clips

  # 2. Generate 100% audio-synced, anti-AI humanized subtitles JSON for all clips + Shorts
  python humanize_and_sync_subtitles.py build-cues --clips-dir audio/clips --shorts-dir audio/shorts --out qa/synced_human_cues.json --char-name Komo

  # 3. Audit an existing synced JSON or SRT for any AI punctuation / ALL-CAPS / ASR leaks
  python humanize_and_sync_subtitles.py audit-text --input qa/synced_human_cues.json
"""
import argparse
import base64
import csv
import json
import os
import re
import time
import urllib.request
import wave
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path

PROPER_CASE = {
    "i": "I", "i'm": "I'm", "i've": "I've", "i'd": "I'd", "i'll": "I'll",
    "indonesia": "Indonesia", "indonesian": "Indonesian", "americans": "Americans", "america": "America",
    "jakarta": "Jakarta", "spartan": "Spartan", "narnia": "Narnia", "olympics": "Olympics", "olympic": "Olympic",
    "victorian": "Victorian", "supreme": "Supreme", "court": "Court",
    "moses": "Moses", "jedi": "Jedi", "terminator": "Terminator", "grandma": "Grandma", "grandma's": "Grandma's",
    "tuesday": "Tuesday", "nasa": "NASA",
    "vip": "VIP", "dmv": "DMV", "id": "ID", "a4": "A4", "4k": "4K", "suv": "SUV",
    "pm": "PM", "a.m.": "AM", "p.m.": "PM",
}

TIME_PREV_WORDS = {
    "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve",
    "thirty", "forty", "forty-five", "fifty", "fifty-five", "fifty-eight", "fifty-nine", "o'clock",
}


def load_gemini_keys(extra_env_paths: list[str] | None = None) -> list[str]:
    sources = [
        Path(r"D:\Video Experiment\RESEARCH\.env.local"),
        Path(r"D:\Video Experiment\.env.local"),
        Path(r"C:\Users\Refalia\.env"),
    ]
    if extra_env_paths:
        sources = [Path(p) for p in extra_env_paths] + sources
    keys = []
    for p in sources:
        if not p.exists():
            continue
        for m in re.findall(r"AQ\.[0-9A-Za-z_\-]{25,}|AIza[0-9A-Za-z_\-]{30,}", p.read_text(errors="ignore")):
            if m not in keys:
                keys.append(m)
    env_k = os.environ.get("GEMINI_API_KEY") or os.environ.get("GOOGLE_API_KEY")
    if env_k and env_k not in keys:
        keys.append(env_k)
    if not keys:
        raise SystemExit("ERROR: No Google AI Studio API keys found!")
    return keys


def wav_dur(p: Path) -> float:
    with wave.open(str(p), "rb") as wf:
        return wf.getnframes() / float(wf.getframerate())


def humanize_subtitle_text(txt: str, is_sentence_start: bool = False, char_name: str = "Komo",
                           char_typos: tuple[str, ...] = ("como", "kama", "kamo", "kuma", "coma", "koma", "elmo", "pomo", "gomo")) -> str:
    """Strictly remove ALL AI-looking punctuation and robotic ALL-CAPS shouting."""
    s = txt.strip()
    s = s.replace("…", ",").replace("...", ",")
    s = s.replace("—", ", ").replace("–", ", ").replace("--", ", ")
    s = s.replace(";", ",")
    # Strip colons except clock times (e.g., 4:30, 11:59)
    s = re.sub(r"(?<!\d):(?!\d)", ",", s)
    s = s.replace("?!", "?").replace("!?", "?")
    s = re.sub(r"!{2,}", "!", s)
    s = re.sub(r"\?{2,}", "?", s)
    s = re.sub(r",\s*,+", ",", s)
    s = re.sub(r",\s*([.!?])", r"\1", s)
    s = re.sub(r"\s+", " ", s).strip()
    s = re.sub(r",$", "", s).strip()

    words = s.split()
    out_w = []
    cap_next = is_sentence_start
    prev_core_low = ""
    for w in words:
        m = re.match(r"^([^A-Za-z0-9']*)([A-Za-z0-9'\-]+)([^A-Za-z0-9']*)$", w)
        if not m:
            out_w.append(w)
            continue
        pre, core, post = m.groups()
        low = core.lower()
        # Handle 'am' carefully: ONLY uppercase to 'AM' when preceded by a time digit or time word!
        if low == "am":
            is_time = bool(re.search(r"\d$", prev_core_low)) or (prev_core_low in TIME_PREV_WORDS)
            fixed = "AM" if is_time else ("Am" if cap_next else "am")
        elif low == char_name.lower() or low in char_typos:
            fixed = char_name
        elif low == f"{char_name.lower()}'s" or any(low == f"{t}'s" for t in char_typos):
            fixed = f"{char_name}'s"
        elif low in PROPER_CASE:
            fixed = PROPER_CASE[low]
        elif core.isupper() and len(core) >= 2:
            fixed = low.capitalize() if cap_next else low
        else:
            fixed = core[0].upper() + core[1:] if (cap_next and core and core[0].islower()) else core
        out_w.append(f"{pre}{fixed}{post}")
        prev_core_low = low
        cap_next = any(ch in post for ch in ".!?")

    res = " ".join(out_w)
    res = re.sub(r"[;—–]", "", res)
    res = re.sub(r"(?<!\d):(?!\d)", "", res)
    res = re.sub(r"\.{2,}", ".", res)
    res = re.sub(r"\bAM\s+I\b", "am I", res)
    return res.strip()


def normalize_cues(raw_cues: list[dict], clip_dur: float, char_name: str = "Komo", lookahead_s: float = 0.05) -> list[dict]:
    """Clamp & smooth audio timestamps with -0.05s perceptual look-ahead (ZERO subtitle lag!)."""
    cleaned = []
    after_end = True
    for c in raw_cues:
        txt = humanize_subtitle_text(str(c.get("text", "")), is_sentence_start=after_end, char_name=char_name)
        if not txt:
            continue
        if len(txt) > 44 and len(txt.split()) >= 6:
            ws = txt.split()
            mid = len(ws) // 2
            p1, p2 = " ".join(ws[:mid]), " ".join(ws[mid:])
            s0, e0 = float(c.get("start_s", 0.0)), float(c.get("end_s", clip_dur))
            tm = s0 + (e0 - s0) * (len(p1) / max(1, len(p1) + len(p2)))
            cleaned.append({"start_s": s0, "end_s": tm, "text": p1})
            cleaned.append({"start_s": tm, "end_s": e0, "text": p2})
        else:
            cleaned.append({"start_s": float(c.get("start_s", 0.0)), "end_s": float(c.get("end_s", clip_dur)), "text": txt})
        after_end = txt.endswith((".", "!", "?"))

    if not cleaned:
        return []
    max_e = max(c["end_s"] for c in cleaned)
    if max_e > clip_dur * 1.04 and max_e > 0:
        ratio = clip_dur / max_e
        for c in cleaned:
            c["start_s"] *= ratio
            c["end_s"] *= ratio

    out = []
    for i, c in enumerate(cleaned):
        s = max(0.0, c["start_s"] - lookahead_s)
        e = min(clip_dur + 0.04, max(s + 0.35, c["end_s"] - 0.02))
        if i == 0 and s < 0.20:
            s = 0.0
        if out:
            prev = out[-1]
            if s < prev["end_s"]:
                mid = 0.5 * (prev["end_s"] + s)
                prev["end_s"] = round(max(prev["start_s"] + 0.25, mid), 3)
                s = prev["end_s"]
            elif s - prev["end_s"] < 0.28:
                prev["end_s"] = round(s, 3)
        out.append({"start_s": round(s, 3), "end_s": round(e, 3), "text": c["text"]})

    if out and out[-1]["end_s"] < clip_dur - 0.05:
        out[-1]["end_s"] = round(clip_dur, 3)

    # Deduplicate consecutive ASR echo cues (e.g. trailing phrase repeated twice)
    dedup = []
    for c in out:
        if dedup and dedup[-1]["text"].lower().rstrip(".!?") == c["text"].lower().rstrip(".!?"):
            dedup[-1]["end_s"] = c["end_s"]
        else:
            dedup.append(c)
    return dedup


def gemini_blind_transcribe(idx: int, wav_p: Path, keys: list[str]) -> str:
    b64 = base64.b64encode(wav_p.read_bytes()).decode("ascii")
    payload = {
        "contents": [{"parts": [
            {"inlineData": {"mimeType": "audio/wav", "data": b64}},
            {"text": "Transcribe EVERY spoken word in this English audio clip verbatim from start to end. Return ONLY the plain text transcript."}
        ]}],
        "generationConfig": {"temperature": 0.0},
    }
    data = json.dumps(payload).encode("utf-8")
    for att in range(5):
        k = keys[(idx + att) % len(keys)]
        mdl = "gemini-3.5-flash" if att < 2 else "gemini-3.5-flash-lite"
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{mdl}:generateContent?key={k}"
        req = urllib.request.Request(url, data=data, headers={"Content-Type": "application/json"}, method="POST")
        try:
            with urllib.request.urlopen(req, timeout=90) as resp:
                obj = json.loads(resp.read().decode("utf-8"))
            return obj["candidates"][0]["content"]["parts"][0]["text"].strip()
        except Exception:
            time.sleep(2.5)
    return "ERR"


def gemini_align_cues(idx: int, cid: str, wav_p: Path, keys: list[str], char_name: str) -> dict:
    dur = round(wav_dur(wav_p), 3)
    b64 = base64.b64encode(wav_p.read_bytes()).decode("ascii")
    prompt = (
        f"Listen carefully to this {dur:.2f}-second English voiceover clip (character name is '{char_name}').\n"
        f"Transcribe EVERY spoken word verbatim from 0.00s to {dur:.2f}s, and split it into crisp, natural 1-line "
        f"YouTube subtitle cues (3 to 6 words, max 38 chars each) with EXACT audio timestamps `start_s` and `end_s` "
        f"(accurate to 0.05s matching exact voice onset/offset).\n"
        f"STRICT ANTI-AI RULES: NEVER use `;`, `:`, `—`, `--`, `...`, `!!`, or `?!`. Natural sentence case ONLY.\n"
        f'Return STRICT JSON object ONLY: {{"heard_verbatim": "...", "cues": [{{"start_s": 0.00, "end_s": 1.35, "text": "..."}}]}}'
    )
    payload = {
        "contents": [{"parts": [{"inlineData": {"mimeType": "audio/wav", "data": b64}}, {"text": prompt}]}],
        "generationConfig": {"temperature": 0.0, "responseMimeType": "application/json"},
    }
    data = json.dumps(payload).encode("utf-8")
    for att in range(6):
        k = keys[(idx + att) % len(keys)]
        mdl = "gemini-3.5-flash" if att < 3 else "gemini-3.5-flash-lite"
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{mdl}:generateContent?key={k}"
        req = urllib.request.Request(url, data=data, headers={"Content-Type": "application/json"}, method="POST")
        try:
            with urllib.request.urlopen(req, timeout=120) as resp:
                obj = json.loads(resp.read().decode("utf-8"))
            res = json.loads(obj["candidates"][0]["content"]["parts"][0]["text"])
            if isinstance(res, list) and res:
                res = res[0]
            return {
                "id": cid, "dur": dur,
                "heard_verbatim": humanize_subtitle_text(res.get("heard_verbatim", ""), True, char_name),
                "cues": normalize_cues(res.get("cues", []), dur, char_name),
            }
        except Exception:
            time.sleep(3.0)
    raise RuntimeError(f"Alignment failed for {cid}")


def main():
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="cmd", required=True)

    p_b = sub.add_parser("blind-audit")
    p_b.add_argument("--csv", required=True)
    p_b.add_argument("--clips-dir", required=True)
    p_b.add_argument("--env", action="append")
    p_b.add_argument("--workers", type=int, default=2)

    p_a = sub.add_parser("build-cues")
    p_a.add_argument("--clips-dir", required=True)
    p_a.add_argument("--shorts-dir", default="")
    p_a.add_argument("--out", required=True)
    p_a.add_argument("--char-name", default="Komo")
    p_a.add_argument("--env", action="append")
    p_a.add_argument("--workers", type=int, default=2)

    p_t = sub.add_parser("audit-text")
    p_t.add_argument("--input", required=True)

    p_d = sub.add_parser("diff-csv")
    p_d.add_argument("--csv", required=True)
    p_d.add_argument("--json", required=True)

    args = ap.parse_args()

    if args.cmd == "diff-csv":
        data = json.loads(Path(args.json).read_text(encoding="utf-8"))
        exp = {}
        with open(args.csv, encoding="utf-8-sig", newline="") as f:
            for r in csv.DictReader(f):
                exp[r["id"].strip()] = r["dialog"].strip()
        long_c, weird_n = [], 0
        for cid, obj in sorted(data.items()):
            for i, c in enumerate(obj.get("cues", [])):
                if len(c["text"]) > 47:
                    long_c.append((cid, i, len(c["text"]), c["text"]))
            if cid not in exp or not exp[cid]:
                continue
            ew = set(re.findall(r"[a-z]+", exp[cid].lower()))
            joined = " ".join(c["text"] for c in obj.get("cues", []))
            hw = re.findall(r"[a-z]+", joined.lower())
            weird = [w for w in hw if w not in ew and len(w) >= 3]
            if weird:
                weird_n += 1
                print(f"  [ASR-DIFF] {cid}: {weird} | SUB: {joined}")
        print(f"CSV Diff Complete: {len(data)} clips | Long cues (>47 chars): {len(long_c)} | Clips with ASR word diffs: {weird_n}")
        for x in long_c[:15]:
            print("  [LONG]", x)
        return

    if args.cmd == "audit-text":
        p = Path(args.input)
        leaks = []
        if p.suffix.lower() == ".json":
            data = json.loads(p.read_text(encoding="utf-8"))
            for cid, ent in data.items():
                for c in ent.get("cues", []):
                    t = c["text"]
                    if re.search(r"[;—–]|--|\.\.\.|!!|\?!|(?<!\d):(?!\d)|\bAM I\b", t):
                        leaks.append((cid, t))
        else:
            for ln in p.read_text(encoding="utf-8").splitlines():
                if "-->" in ln or ln.strip().isdigit() or not ln.strip():
                    continue
                if re.search(r"[;—–]|--|\.\.\.|!!|\?!|(?<!\d):(?!\d)|\bAM I\b", ln):
                    leaks.append(("SRT", ln.strip()))
        print(f"Anti-AI Punctuation Audit ({p.name}): {len(leaks)} leaks")
        for cid, t in leaks[:20]:
            print(f"  LEAK [{cid}]: {t}")
        raise SystemExit(1 if leaks else 0)

    keys = load_gemini_keys(args.env)

    if args.cmd == "blind-audit":
        clips_dir = Path(args.clips_dir)
        rows = [r for r in csv.DictReader(open(args.csv, encoding="utf-8-sig")) if r["pembicara"].strip() != "JEDA" and r["dialog"].strip()]
        results = {}
        with ThreadPoolExecutor(max_workers=args.workers) as ex:
            futs = {ex.submit(gemini_blind_transcribe, i, clips_dir / f"{r['id'].strip()}.wav", keys): r for i, r in enumerate(rows)}
            for fut in as_completed(futs):
                r = futs[fut]
                results[r["id"].strip()] = (r["dialog"].strip(), fut.result())
        flagged = 0
        for r in rows:
            cid = r["id"].strip()
            exp, heard = results[cid]
            ew = re.findall(r"[a-z]+", exp.lower())
            hw = re.findall(r"[a-z]+", heard.lower())
            ok_s = len(ew) >= 2 and len(hw) >= 2 and (ew[0] in hw[:3] or ew[1] in hw[:3])
            ok_e = len(ew) >= 2 and len(hw) >= 2 and (ew[-1] in hw[-3:] or ew[-2] in hw[-3:])
            if not ok_s or not ok_e or abs(len(ew) - len(hw)) >= 5:
                flagged += 1
                print(f"[FLAG] {cid}: start_ok={ok_s} end_ok={ok_e} words={len(hw)}/{len(ew)}\n  EXP  : {exp}\n  HEARD: {heard}")
        print(f"\nBlind Audit Complete: {len(rows)} clips | Flagged: {flagged}")

    elif args.cmd == "build-cues":
        wavs = sorted(Path(args.clips_dir).glob("*.wav"))
        if args.shorts_dir and Path(args.shorts_dir).exists():
            wavs += sorted(Path(args.shorts_dir).glob("*.wav"))
        out_map = {}
        with ThreadPoolExecutor(max_workers=args.workers) as ex:
            futs = {ex.submit(gemini_align_cues, i, w.stem, w, keys, args.char_name): w.stem for i, w in enumerate(wavs)}
            for fut in as_completed(futs):
                res = fut.result()
                out_map[res["id"]] = res
                print(f"  [SYNCED] {res['id']:9s} ({res['dur']:5.2f}s, {len(res['cues'])} cues)", flush=True)
        ordered = {w.stem: out_map[w.stem] for w in wavs}
        out_p = Path(args.out)
        out_p.parent.mkdir(parents=True, exist_ok=True)
        out_p.write_text(json.dumps(ordered, indent=2), encoding="utf-8")
        print(f"Saved {len(ordered)} audio-synced anti-AI clips -> {out_p}")


if __name__ == "__main__":
    main()
