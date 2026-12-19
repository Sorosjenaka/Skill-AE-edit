import argparse
import json
import math
import subprocess
from pathlib import Path

try:
    import cv2
    import numpy as np
except ImportError:
    cv2 = None
    np = None

CURATED_ACCENTS = {
    "cobalt":   (59, 130, 246),
    "iceCyan":  (56, 189, 248),
    "emerald":  (16, 185, 129),
    "violet":   (139, 92, 246),
    "amber":    (245, 158, 11),
    "crimson":  (239, 68, 68)
}

def rgb_to_hex(rgb):
    return "#{:02X}{:02X}{:02X}".format(int(rgb[0]), int(rgb[1]), int(rgb[2]))

def nearest_curated_accent(rgb):
    best_name, best_dist = "iceCyan", 1e9
    for name, ref in CURATED_ACCENTS.items():
        d = math.sqrt(sum((a - b) ** 2 for a, b in zip(rgb, ref)))
        if d < best_dist:
            best_dist = d
            best_name = name
    return best_name, rgb_to_hex(CURATED_ACCENTS[best_name])

def probe_video(video_path):
    cmd = [
        "ffprobe", "-v", "error", "-select_streams", "v:0",
        "-show_entries", "stream=width,height,r_frame_rate,duration",
        "-show_entries", "format=duration",
        "-of", "json", str(video_path)
    ]
    p = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace")
    data = json.loads(p.stdout)
    st = (data.get("streams") or [{}])[0]
    fmt = data.get("format") or {}
    w = int(st.get("width") or 1920)
    h = int(st.get("height") or 1080)
    dur = float(st.get("duration") or fmt.get("duration") or 10.0)
    rfr = st.get("r_frame_rate", "30/1")
    num, den = rfr.split("/") if "/" in rfr else (rfr, "1")
    fps = round(float(num) / max(1.0, float(den)), 3)
    return w, h, fps, round(dur, 3)

def analyze_frames(video_path, dur):
    if cv2 is None or np is None:
        return {
            "cuts_detected": 0, "cpm": 0.0, "camera_aggressiveness": 50.0,
            "avg_luma": 40.0, "polarity": "dark_obsidian",
            "dominant_bg_hex": "#08090E", "sampled_accent_hex": "#38BDF8",
            "curated_accent_token": "iceCyan", "curated_accent_hex": "#38BDF8"
        }
    cap = cv2.VideoCapture(str(video_path))
    sample_fps = 4.0
    total_samples = max(4, min(240, int(dur * sample_fps)))
    prev_gray = None
    diffs = []
    cuts = []
    lumas = []
    vivid_pixels = []
    bg_pixels = []

    for i in range(total_samples):
        t = (i / sample_fps)
        cap.set(cv2.CAP_PROP_POS_MSEC, t * 1000.0)
        ok, frame = cap.read()
        if not ok or frame is None:
            continue
        small = cv2.resize(frame, (160, 90))
        gray = cv2.cvtColor(small, cv2.COLOR_BGR2GRAY)
        rgb = cv2.cvtColor(small, cv2.COLOR_BGR2RGB)
        hsv = cv2.cvtColor(small, cv2.COLOR_BGR2HSV)

        lumas.append(float(np.mean(gray)))
        bg_pixels.append(np.median(rgb.reshape(-1, 3), axis=0))

        # Collect saturated accent candidates (S > 95, V > 80)
        sat_mask = (hsv[:, :, 1] > 95) & (hsv[:, :, 2] > 80)
        if np.any(sat_mask):
            vivid_pixels.append(np.mean(rgb[sat_mask], axis=0))

        if prev_gray is not None:
            mad = float(np.mean(np.abs(gray.astype(np.float32) - prev_gray.astype(np.float32))))
            diffs.append(mad)
            if mad > 24.5:
                if not cuts or (t - cuts[-1]) >= 0.35:
                    cuts.append(round(t, 2))
        prev_gray = gray
    cap.release()

    mean_diff = float(np.mean(diffs)) if diffs else 6.0
    p90_diff = float(np.percentile(diffs, 90)) if diffs else 12.0
    cam_aggr = round(min(100.0, max(5.0, (mean_diff * 3.1 + p90_diff * 1.4))), 1)
    cpm = round((len(cuts) / max(1.0, dur)) * 60.0, 1)
    avg_luma = round(float(np.mean(lumas)) if lumas else 35.0, 1)
    polarity = "light_studio" if avg_luma > 155.0 else "dark_obsidian"

    bg_rgb = np.median(np.array(bg_pixels), axis=0) if bg_pixels else np.array([8, 9, 14])
    acc_rgb = np.median(np.array(vivid_pixels), axis=0) if vivid_pixels else np.array([56, 189, 248])
    cur_name, cur_hex = nearest_curated_accent(acc_rgb)

    return {
        "cuts_detected": len(cuts),
        "cut_timestamps": cuts[:40],
        "cpm": cpm,
        "camera_aggressiveness": cam_aggr,
        "avg_luma": avg_luma,
        "polarity": polarity,
        "dominant_bg_hex": rgb_to_hex(bg_rgb),
        "sampled_accent_hex": rgb_to_hex(acc_rgb),
        "curated_accent_token": cur_name,
        "curated_accent_hex": cur_hex
    }

def classify_and_route(w, h, stats):
    is_vertical = (h > w)
    cpm = stats["cpm"]
    aggr = stats["camera_aggressiveness"]
    polarity = stats["polarity"]

    if is_vertical:
        if cpm >= 26 or aggr >= 55:
            genre = "VERTICAL_VIRAL_REELS_HIGH_ENERGY"
            depts = ["00", "01", "02", "12", "14", "17", "28", "30", "33", "38", "08", "09", "29"]
        else:
            genre = "VERTICAL_EDITORIAL_TALKING_HEAD_REEL"
            depts = ["00", "01", "02", "03", "04", "13", "15", "18", "30", "32", "33", "38", "07", "08", "09"]
    else:
        if aggr >= 62 and cpm >= 28:
            genre = "HIGH_ENERGY_MOGRAPH_AMV_GLITCH"
            depts = ["00", "01", "02", "10", "11", "12", "14", "16", "17", "21", "26", "27", "28", "34", "36", "08", "09", "29"]
        elif polarity == "light_studio":
            genre = "APPLE_LIGHT_LIQUID_GLASS_SHOWCASE"
            depts = ["00", "01", "02", "03", "04", "06", "10", "13", "15", "20", "22", "24", "31", "34", "07", "08", "09"]
        elif cpm < 14 and aggr < 35:
            genre = "DOCUMENTARY_SPATIAL_EXPLAINER"
            depts = ["00", "01", "02", "05", "06", "15", "18", "23", "25", "32", "34", "07", "08", "09", "29"]
        else:
            genre = "SAAS_OBSIDIAN_GLASS_3D_COMMERCIAL"
            depts = ["00", "01", "02", "03", "04", "05", "06", "10", "11", "13", "15", "16", "19", "20", "22", "24", "26", "31", "34", "35", "37", "07", "08", "09", "29"]

    return genre, depts

def parse_cli(argv=None):
    parser = argparse.ArgumentParser(description="Build a reference video style fingerprint.")
    parser.add_argument("video_path", type=Path)
    parser.add_argument("output_json_path", nargs="?", type=Path)
    parser.add_argument("--fps", type=int, choices=(30, 60),
                        help="Explicit composition preset. Defaults to 30 fps; source frame rate is measured independently.")
    return parser.parse_args(argv)


def main(argv=None):
    args = parse_cli(argv)
    vpath = args.video_path
    out_path = args.output_json_path or vpath.with_suffix(".style_fingerprint.json")
    w, h, fps, dur = probe_video(vpath)
    stats = analyze_frames(vpath, dur)
    genre, depts = classify_and_route(w, h, stats)

    result = {
        "schema": "AE_STUDIO_40DEPT_STYLE_FINGERPRINT_V1",
        "source_video": str(vpath),
        "format": {
            "width": w,
            "height": h,
            "aspect": "9:16" if h > w else ("1:1" if w == h else "16:9"),
            "source_fps": fps,
            "recommended_ae_fps": args.fps if args.fps is not None else 30,
            "duration_sec": dur
        },
        "visual_dna": stats,
        "genre_classification": genre,
        "recommended_departments": depts,
        "router_reference": "00-core-sdk-and-linter/MASTER_ROUTER.md"
    }
    if args.fps is not None:
        result["format"]["requested_ae_fps"] = args.fps
    out_path.write_text(json.dumps(result, indent=2), encoding="utf-8")
    print(json.dumps(result, indent=2))

if __name__ == "__main__":
    main()
