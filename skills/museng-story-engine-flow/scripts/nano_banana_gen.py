#!/usr/bin/env python3
"""
Nano Banana 2.1 (Gemini Image API) Batch Generator with Automatic API Key Rotation.
- Reads API keys from .env.local (supports raw AQ.* / AIza* lines and KEY=VAL lines).
- NEVER prints raw API keys to logs.
- Rotates keys automatically on HTTP 429 / 503 / quota exhaustion.
- Supports inline reference image(s) (e.g. REF_KOMO_V3_FINAL.jpg) and 16:9 / 9:16 aspect ratios.
"""

from __future__ import annotations

import argparse
import base64
import io
import json
import pathlib
import re
import sys
import threading
import time
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed

from PIL import Image


def load_gemini_keys(env_path: pathlib.Path) -> list[str]:
    keys: list[str] = []
    if not env_path.exists():
        raise FileNotFoundError(f"Env file not found: {env_path}")
    for raw in env_path.read_text(encoding="utf-8", errors="ignore").splitlines():
        line = raw.strip()
        if not line or line.startswith("#"):
            continue
        if "=" in line:
            k, v = line.split("=", 1)
            k_up = k.strip().upper()
            if "ELEVEN" in k_up:
                continue
            v_clean = v.strip().strip('"').strip("'")
            for part in re.split(r"[,;\s]+", v_clean):
                if part.startswith(("AQ.", "AIza")):
                    keys.append(part)
        else:
            if line.startswith(("AQ.", "AIza")):
                keys.append(line)
    # Deduplicate preserving order
    seen: set[str] = set()
    uniq: list[str] = []
    for k in keys:
        if k not in seen:
            seen.add(k)
            uniq.append(k)
    if not uniq:
        raise RuntimeError(f"No Gemini API keys (AQ.* or AIza*) found in {env_path}")
    return uniq


class KeyPool:
    def __init__(self, keys: list[str]):
        self.keys = keys
        self.cooldown_until = [0.0] * len(keys)
        self.cursor = 0
        self.lock = threading.Lock()

    def acquire(self) -> tuple[int, str]:
        while True:
            wait_sec = 0.0
            with self.lock:
                now = time.time()
                n = len(self.keys)
                for offset in range(n):
                    idx = (self.cursor + offset) % n
                    if self.cooldown_until[idx] <= now:
                        self.cursor = (idx + 1) % n
                        return idx, self.keys[idx]
                soonest = min(self.cooldown_until)
                wait_sec = max(0.5, soonest - now)
            time.sleep(min(wait_sec, 5.0))

    def mark_cooldown(self, idx: int, seconds: float) -> None:
        with self.lock:
            self.cooldown_until[idx] = max(self.cooldown_until[idx], time.time() + seconds)


def encode_image_part(path: pathlib.Path) -> dict:
    ext = path.suffix.lower()
    mime = "image/jpeg" if ext in (".jpg", ".jpeg") else "image/png"
    b64 = base64.b64encode(path.read_bytes()).decode("ascii")
    return {"inlineData": {"mimeType": mime, "data": b64}}


def generate_one(
    job: dict,
    pool: KeyPool,
    model: str,
    aspect: str,
    ref_parts: list[dict],
    max_attempts: int = 10,
) -> tuple[str, bool, str]:
    shot_id = job["id"]
    out_path = pathlib.Path(job["out"])
    prompt = job["prompt"]
    job_aspect = job.get("aspect", aspect)

    parts: list[dict] = []
    # Optional per-job extra refs
    for extra_ref in job.get("refs", []):
        parts.append(encode_image_part(pathlib.Path(extra_ref)))
    parts.extend(ref_parts)
    parts.append({"text": prompt})

    payload = {
        "contents": [{"role": "user", "parts": parts}],
        "generationConfig": {
            "responseModalities": ["IMAGE"],
            "imageConfig": {
                "aspectRatio": job_aspect,
            },
        },
    }
    body_bytes = json.dumps(payload).encode("utf-8")

    last_err = "unknown"
    for attempt in range(1, max_attempts + 1):
        key_idx, key = pool.acquire()
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={key}"
        req = urllib.request.Request(
            url,
            data=body_bytes,
            headers={"Content-Type": "application/json"},
            method="POST",
        )
        try:
            with urllib.request.urlopen(req, timeout=120) as resp:
                data = json.loads(resp.read().decode("utf-8"))
            img_bytes = None
            for cand in data.get("candidates", []):
                content = cand.get("content", {})
                for p in content.get("parts", []):
                    inl = p.get("inlineData") or p.get("inline_data")
                    if inl and inl.get("data"):
                        img_bytes = base64.b64decode(inl["data"])
                        break
                if img_bytes:
                    break
            if not img_bytes:
                finish = [c.get("finishReason") for c in data.get("candidates", [])]
                block = data.get("promptFeedback")
                last_err = f"No image in response (finish={finish}, feedback={block})"
                print(f"[{shot_id}] attempt {attempt} key#{key_idx+1}: {last_err}", flush=True)
                time.sleep(2.0)
                continue

            out_path.parent.mkdir(parents=True, exist_ok=True)
            im = Image.open(io.BytesIO(img_bytes))
            if out_path.suffix.lower() in (".jpg", ".jpeg"):
                if im.mode != "RGB":
                    im = im.convert("RGB")
                im.save(out_path, format="JPEG", quality=94, subsampling=0)
            else:
                im.save(out_path)
            return shot_id, True, f"OK {im.size[0]}x{im.size[1]} via key#{key_idx+1}"

        except urllib.error.HTTPError as e:
            err_txt = e.read().decode("utf-8", errors="ignore")[:300].replace("\n", " ")
            last_err = f"HTTP {e.code}: {err_txt}"
            if e.code in (429, 503):
                cooldown = 65.0 if e.code == 429 else 15.0
                pool.mark_cooldown(key_idx, cooldown)
                print(
                    f"[{shot_id}] attempt {attempt} key#{key_idx+1} -> HTTP {e.code}, rotating key (cooldown {int(cooldown)}s)",
                    flush=True,
                )
            elif e.code in (401, 403):
                pool.mark_cooldown(key_idx, 3600.0)
                print(
                    f"[{shot_id}] attempt {attempt} key#{key_idx+1} -> HTTP {e.code} auth/perm error, disabling key",
                    flush=True,
                )
            else:
                print(f"[{shot_id}] attempt {attempt} key#{key_idx+1} -> {last_err}", flush=True)
                time.sleep(3.0)
        except Exception as e:
            last_err = f"{type(e).__name__}: {e}"
            print(f"[{shot_id}] attempt {attempt} key#{key_idx+1} -> {last_err}", flush=True)
            time.sleep(3.0)

    return shot_id, False, last_err


def main() -> int:
    ap = argparse.ArgumentParser(description="Nano Banana 2.1 Batch Generator with Key Rotation")
    ap.add_argument("--env-file", default=r"D:\Video Experiment\RESEARCH\.env.local")
    ap.add_argument("--model", default="gemini-nano-banana-2.1")
    ap.add_argument("--aspect", default="16:9")
    ap.add_argument("--ref", action="append", default=[], help="Reference image path (repeatable)")
    ap.add_argument("--jobs-json", required=True, help="JSON file containing list of {id, out, prompt}")
    ap.add_argument("--workers", type=int, default=2)
    args = ap.parse_args()

    keys = load_gemini_keys(pathlib.Path(args.env_file))
    print(f"Loaded {len(keys)} Gemini API key(s) for rotation. Model={args.model}", flush=True)
    pool = KeyPool(keys)

    ref_parts = [encode_image_part(pathlib.Path(r)) for r in args.ref]
    jobs = json.loads(pathlib.Path(args.jobs_json).read_text(encoding="utf-8"))

    ok_count = 0
    fail_list: list[tuple[str, str]] = []
    with ThreadPoolExecutor(max_workers=max(1, args.workers)) as ex:
        futs = [
            ex.submit(generate_one, job, pool, args.model, args.aspect, ref_parts)
            for job in jobs
        ]
        for fut in as_completed(futs):
            sid, ok, msg = fut.result()
            print(f"  => {sid}: {msg}", flush=True)
            if ok:
                ok_count += 1
            else:
                fail_list.append((sid, msg))

    print(f"\nSUMMARY: {ok_count}/{len(jobs)} succeeded.", flush=True)
    if fail_list:
        print("FAILURES:", fail_list, flush=True)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
