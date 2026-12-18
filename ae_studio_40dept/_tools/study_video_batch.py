import os
import sys
import json
import re
import glob
import subprocess
from pathlib import Path

YTDLP = r"C:\Users\Refalia\.local\bin\yt-dlp.exe"
FFMPEG = "ffmpeg"

AE_EFFECT_PATTERNS = [
    r"Gaussian Blur", r"Fast Box Blur", r"Directional Blur", r"Radial Fast Blur",
    r"CC Radial Fast Blur", r"CC Light Sweep", r"CC Glass", r"CC Cylinder", r"CC Sphere",
    r"CC Bend It", r"CC Particle World", r"CC Ball Action", r"CC RepeTile", r"CC Lens",
    r"CC Force Motion Blur", r"CC Scale Wipe", r"CC Page Turn", r"CC Flo Motion",
    r"Motion Tile", r"Optics Compensation", r"Turbulent Displace", r"Wave Warp",
    r"Displacement Map", r"Venetian Blinds", r"Mosaic", r"Posterize Time", r"Echo",
    r"Simple Choker", r"Matte Choker", r"Set Matte", r"Linear Wipe", r"Gradient Ramp",
    r"4-Color Gradient", r"Deep Glow", r"Glow", r"Drop Shadow", r"Fill", r"Tint",
    r"Tritone", r"Colorama", r"Curves", r"Lumetri", r"Noise", r"Unsharp Mask",
    r"Transform", r"Twirl", r"Spherize", r"Bulge", r"Mesh Warp", r"Bezier Warp",
    r"Shift Channels", r"VR Chromatic Aberrations", r"Camera Lens Blur", r"Find Edges",
    r"Trim Paths", r"Repeater", r"Wiggle Paths", r"Roughen Edges", r"Glow",
    r"Slider Control", r"Angle Control", r"Checkbox Control", r"Point Control",
    r"Advanced 3D", r"Classic 3D", r"Cinema 4D", r"Extrusion Depth", r"Bevel Depth",
    r"Depth of Field", r"Aperture", r"Focus Distance", r"Speed Graph", r"Value Graph",
    r"valueAtTime", r"loopOut", r"wiggle", r"posterizeTime", r"linear\(", r"ease\(",
    r"sourceRectAtTime", r"toComp", r"index", r"Time Remapping", r"Saber", r"Track Matte"
]

def run_cmd(cmd, timeout=180):
    try:
        p = subprocess.run(cmd, capture_output=True, text=True, timeout=timeout, encoding="utf-8", errors="replace")
        return p.returncode, p.stdout, p.stderr
    except Exception as e:
        return -1, "", str(e)

def parse_vtt_to_segments(vtt_path):
    if not os.path.exists(vtt_path):
        return []
    text = Path(vtt_path).read_text(encoding="utf-8", errors="replace")
    lines = text.splitlines()
    segs = []
    cur_start = None
    cur_buf = []
    ts_re = re.compile(r"(\d{2}):(\d{2}):(\d{2})\.(\d{3})\s*-->\s*(\d{2}):(\d{2}):(\d{2})\.(\d{3})")
    for line in lines:
        m = ts_re.search(line)
        if m:
            if cur_start is not None and cur_buf:
                clean = re.sub(r"<[^>]+>", "", " ".join(cur_buf)).strip()
                clean = re.sub(r"\s+", " ", clean)
                if clean:
                    segs.append({"t": round(cur_start, 2), "text": clean})
            cur_start = int(m.group(1))*3600 + int(m.group(2))*60 + int(m.group(3)) + int(m.group(4))/1000.0
            cur_buf = []
        elif cur_start is not None:
            s = line.strip()
            if s and not s.startswith("WEBVTT") and not s.startswith("Kind:") and not s.startswith("Language:") and not s.isdigit():
                cur_buf.append(s)
    if cur_start is not None and cur_buf:
        clean = re.sub(r"<[^>]+>", "", " ".join(cur_buf)).strip()
        clean = re.sub(r"\s+", " ", clean)
        if clean:
            segs.append({"t": round(cur_start, 2), "text": clean})
    # Deduplicate rolling captions
    dedup = []
    seen_tail = ""
    for seg in segs:
        t = seg["text"]
        if t == seen_tail or (seen_tail and t in seen_tail):
            continue
        if seen_tail and seen_tail in t:
            t_new = t.replace(seen_tail, "").strip()
            if t_new:
                dedup.append({"t": seg["t"], "text": t_new})
        else:
            dedup.append(seg)
        seen_tail = t
    return dedup

def extract_mentions(full_text):
    found = []
    for pat in AE_EFFECT_PATTERNS:
        matches = re.findall(pat, full_text, flags=re.IGNORECASE)
        if matches:
            found.append({"term": pat.replace("\\", ""), "count": len(matches)})
    # Extract numbers/percent/pixel/ease hints around key words
    snippets = []
    for kw in ["speed graph", "influence", "keyframe", "ease", "depth", "extrusion", "bevel", "blur", "glow", "tile", "rotation", "opacity", "scale", "trim path", "expression", "wiggle", "bounce", "decay", "frequency", "amplitude", "matte", "choker", "displacement", "turbulent", "wave warp", "particle", "optics", "chromatic", "shake", "safe", "hook", "audio", "low pass", "whoosh", "riser"]:
        for m in re.finditer(r"(.{0,60}\b" + re.escape(kw) + r"\b.{0,90})", full_text, flags=re.IGNORECASE):
            sn = m.group(1).strip()
            if sn not in snippets:
                snippets.append(sn)
            if len(snippets) >= 35:
                break
        if len(snippets) >= 35:
            break
    return found, snippets

def study_one_video(vid_info, dept_dir, cache_dir, dossier_dir):
    vid = vid_info["video_id"]
    url = f"https://www.youtube.com/watch?v={vid}"
    refs_dir = os.path.join(dept_dir, "references")
    os.makedirs(refs_dir, exist_ok=True)
    os.makedirs(cache_dir, exist_ok=True)
    os.makedirs(dossier_dir, exist_ok=True)

    dossier_path = os.path.join(dossier_dir, f"{vid}.json")
    existing_refs = sorted(glob.glob(os.path.join(refs_dir, f"{vid}_*.png")))
    if os.path.exists(dossier_path) and len(existing_refs) >= 2:
        print(f"  [SKIP-CACHED] {vid} already studied ({len(existing_refs)} PNGs)")
        return json.loads(Path(dossier_path).read_text(encoding="utf-8"))

    # 1. Fetch metadata JSON + English subtitles via yt-dlp
    sub_base = os.path.join(cache_dir, vid)
    rc, out, err = run_cmd([
        YTDLP, "--skip-download", "--write-info-json", "--write-auto-sub", "--write-sub",
        "--sub-lang", "en,en-orig", "--sub-format", "vtt",
        "-o", sub_base, url
    ], timeout=90)

    info_json_path = sub_base + ".info.json"
    meta = {}
    if os.path.exists(info_json_path):
        try:
            meta = json.loads(Path(info_json_path).read_text(encoding="utf-8", errors="replace"))
        except Exception:
            meta = {}

    vtts = glob.glob(sub_base + "*.vtt")
    segs = parse_vtt_to_segments(vtts[0]) if vtts else []
    full_transcript = " ".join(s["text"] for s in segs)
    desc = meta.get("description", "") or ""
    chapters = meta.get("chapters") or []
    dur = int(meta.get("duration") or vid_info.get("duration_sec") or 120)

    effects_found, snippets = extract_mentions(desc + "\n" + full_transcript)

    # 2. Pick 2 key timestamps (intro showcase ~4-8s + final/mid result) and download small clip segments (max 480p-720p) to extract real PNG frames!
    t1 = min(6, max(2, int(dur * 0.02)))
    t2 = min(max(18, int(dur * 0.12)), max(12, dur - 25))
    # If chapters mention "Result", "Final", "Preview", "Intro", "Outro", pick those!
    for ch in chapters:
        ct = (ch.get("title") or "").lower()
        st = int(ch.get("start_time") or 0)
        if any(k in ct for k in ["preview", "intro", "demo", "result", "final", "example"]):
            if st < 40:
                t1 = max(2, st + 2)
            elif st < dur - 5:
                t2 = st + 3

    saved_pngs = []
    # Download intro 0:00-0:28 + a 6s slice around t2 (720p max mp4) via yt-dlp --download-sections
    clip_path = os.path.join(cache_dir, f"{vid}_clip.mp4")
    # Download single compact 0-24s clip at 720p (almost all tutorials show the finished AE result in first 0-20s!)
    rc2, out2, err2 = run_cmd([
        YTDLP, "-f", "bestvideo[height<=720][ext=mp4]/best[height<=720][ext=mp4]/best[height<=720]",
        "--download-sections", "*0:00-0:25",
        "--force-keyframes-at-cuts",
        "-o", clip_path, url
    ], timeout=120)

    if not os.path.exists(clip_path):
        # Fallback: find any downloaded file starting with vid_clip
        cands = glob.glob(os.path.join(cache_dir, f"{vid}_clip*"))
        if cands:
            clip_path = cands[0]

    if os.path.exists(clip_path):
        # Extract 2 clean PNGs from intro showcase (e.g. t=3.5s and t=12.0s, or best sharp frames)
        probe_ts = [3.5, 11.5]
        for idx, ts in enumerate(probe_ts, 1):
            png_name = f"{vid}_ref{idx}_{int(ts)}s.png"
            png_path = os.path.join(refs_dir, png_name)
            run_cmd([
                FFMPEG, "-y", "-threads", "4", "-ss", str(ts), "-i", clip_path,
                "-frames:v", "1", "-vf", "scale=960:-2", png_path
            ], timeout=45)
            if os.path.exists(png_path) and os.path.getsize(png_path) > 5000:
                saved_pngs.append(f"references/{png_name}")
    # If somehow second clip frame failed, grab thumbnail fallback via yt-dlp? No, retry t=1.5s & t=7.0s
    if len(saved_pngs) < 2 and os.path.exists(clip_path):
        for idx, ts in enumerate([1.5, 6.5], 3):
            if len(saved_pngs) >= 2:
                break
            png_name = f"{vid}_ref{idx}_{int(ts)}s.png"
            png_path = os.path.join(refs_dir, png_name)
            run_cmd([
                FFMPEG, "-y", "-threads", "4", "-ss", str(ts), "-i", clip_path,
                "-frames:v", "1", "-vf", "scale=960:-2", png_path
            ], timeout=45)
            if os.path.exists(png_path) and os.path.getsize(png_path) > 5000:
                saved_pngs.append(f"references/{png_name}")

    # Clean clip mp4 right away to keep SSD lean!
    for f in glob.glob(os.path.join(cache_dir, f"{vid}*")):
        try:
            os.remove(f)
        except Exception:
            pass

    # Save compact timestamped transcript excerpts (first 40 segments + key effect segments)
    key_segs = []
    kw_re = re.compile(r"(effect|blur|glow|ease|graph|keyframe|null|camera|3d|extrud|bevel|matte|mask|trim|path|expression|wiggle|bounce|tile|optics|shake|glitch|displac|wave|turbulent|particle|audio|sound|whoosh|riser|font|serif|italic|caption|glass|shadow|stroke|logo|morph|parallax|cylinder|sphere|browser|device|node|circuit|split|map|hook|safe|vertical|9:16|speed|ramp|remap|posterize|echo)", re.IGNORECASE)
    for s in segs:
        if kw_re.search(s["text"]):
            key_segs.append(s)
        if len(key_segs) >= 45:
            break

    dossier = {
        "video_id": vid,
        "url": url,
        "channel": vid_info.get("channel", meta.get("uploader", "")),
        "title": meta.get("title", vid_info.get("title", "")),
        "duration_sec": dur,
        "view_count": meta.get("view_count", vid_info.get("views", 0)),
        "chapters": [{"t": int(c.get("start_time", 0)), "title": c.get("title", "")} for c in chapters[:20]],
        "description_excerpt": desc[:900],
        "effects_detected": effects_found,
        "key_transcript_segments": key_segs[:35],
        "technical_snippets": snippets[:20],
        "reference_frames": saved_pngs,
        "transcript_segment_count": len(segs)
    }
    Path(dossier_path).write_text(json.dumps(dossier, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"  [OK] {vid} ({dossier['channel']}) | segs={len(segs)} | fx={len(effects_found)} | pngs={len(saved_pngs)}")
    return dossier

def main():
    if len(sys.argv) < 3:
        print("Usage: study_video_batch.py <tracker_json> <division_letter>")
        sys.exit(1)
    tracker_path = sys.argv[1]
    div_target = sys.argv[2].upper()
    root_dir = os.path.dirname(os.path.abspath(tracker_path))
    cache_dir = os.path.join(root_dir, "_training_cache", f"div_{div_target}")
    dossier_dir = os.path.join(root_dir, "_training_dossiers")

    tracker = json.loads(Path(tracker_path).read_text(encoding="utf-8"))
    for folder in tracker["folders"]:
        if folder["division"].upper() != div_target:
            continue
        if folder.get("existing_from_10dept"):
            print(f"=== Skipping existing 10-dept folder {folder['folder']} (already studied) ===")
            continue
        dept_dir = os.path.join(root_dir, folder["folder"])
        os.makedirs(os.path.join(dept_dir, "scripts"), exist_ok=True)
        os.makedirs(os.path.join(dept_dir, "references"), exist_ok=True)
        print(f"=== Studying {folder['folder']} ({len(folder['videos'])} videos) ===")
        for v in folder["videos"]:
            study_one_video(v, dept_dir, cache_dir, dossier_dir)

if __name__ == "__main__":
    main()
