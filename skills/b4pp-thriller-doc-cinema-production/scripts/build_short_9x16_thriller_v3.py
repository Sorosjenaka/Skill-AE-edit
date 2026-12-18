"""Build EP_REBRAND01 V3 (B4++ THRILLER SHORT WITH HOOK HEADER + BURNED-IN CAPTIONS + .SRT) 9:16 (1080x1920 @ 30fps).

Per User Clarification ("oh kalo short mah kasih aja"):
- FULL 16:9 video stays 100% ZERO burned-in subtitles (pure cinema + .srt).
- SHORT 9:16 video includes the sleek editorial top hook header + verbatim audio-synced burned-in captions +
  B4++ Dark End-Card CTA (`SHORTS_EP01_ENDCARD_9x16.png` + 1 bouncing amber arrow) + 100% ZERO-HORN V3 Earshot Thriller Audio!
- Uses `fast_glow_blur` so render finishes in ~55s CPU-safe!
"""
import json
import math
import os
import re
import subprocess
import sys
import time
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

sys.path.insert(0, str(Path(__file__).parent))
import build_master_audio_rebrand01_v3 as aud3

SRC_DIR = Path(r"D:\Video Experiment\RESEARCH\EP_REBRAND01_hotel_new_world_1986")
PROJ_DIR = Path(r"D:\Video Experiment\VIDEO ANIMASI\EP_REBRAND01_hotel_new_world_1986")
SHORTS_VO_DIR = PROJ_DIR / "audio" / "shorts_paced"
ENDCARD_SRC = SRC_DIR / "thumbs" / "SHORTS_EP01_ENDCARD_9x16.png"

SW, SH = 1080, 1920
FPS = 30
SR = 48000
CNW = getattr(subprocess, "CREATE_NO_WINDOW", 0)

HIGHLIGHT_WORDS = {
    "FRIDAY", "MIRROR", "SINGAPORE", "HOTEL", "SPLIT", "DIAGONALLY", "CONCRETE", "PILLAR",
    "BULGING", "EVACUATING", "SIX", "FLOORS", "WOODEN", "PLANKS", "1971", "BLUEPRINTS",
    "GUESTS", "BEDS", "FORGETTING", "WEIGHT", "BUILDING", "ELEVEN", "TWENTY-FIVE",
    "FLATTENED", "SIXTY", "SECONDS", "FIFTY", "CRANES", "CRUSHING", "GASOLINE", "LEAKING",
    "SUBWAY", "TUNNELERS", "FOUR", "TUNNELS", "HAND", "EIGHTY-THREE", "HOURS", "TABLE",
    "FULL", "CASE", "BELOW",
}


def load_font(size: int, style: str = "sans_bold"):
    if style == "serif_bold":
        cands = [r"C:\Windows\Fonts\georgiab.ttf", r"C:\Windows\Fonts\palab.ttf"]
    elif style == "sans":
        cands = [r"C:\Windows\Fonts\segoeui.ttf", r"C:\Windows\Fonts\arial.ttf"]
    else:
        cands = [r"C:\Windows\Fonts\segoeuib.ttf", r"C:\Windows\Fonts\arialbd.ttf"]
    for c in cands:
        if os.path.exists(c):
            return ImageFont.truetype(c, size)
    return ImageFont.load_default()


def ease_out(u: float) -> float:
    u = max(0.0, min(1.0, u))
    return 1.0 - (1.0 - u) ** 3.2


def unsharp_clean(bgr: np.ndarray) -> np.ndarray:
    blur = cv2.GaussianBlur(bgr, (0, 0), sigmaX=0.90, sigmaY=0.90)
    return cv2.addWeighted(bgr, 1.34, blur, -0.34, 0)


def fast_glow_blur(ov: np.ndarray, sx: float, sy: float) -> np.ndarray:
    h, w = ov.shape[:2]
    small = cv2.resize(ov, (w // 4, h // 4), interpolation=cv2.INTER_AREA)
    small = cv2.GaussianBlur(small, (0, 0), sigmaX=sx / 4.0, sigmaY=sy / 4.0)
    return np.clip(cv2.resize(small, (w, h), interpolation=cv2.INTER_CUBIC), 0, 255).astype(np.uint8)


def load_plate(sid: str) -> np.ndarray:
    im = cv2.imread(str(SRC_DIR / "shots" / f"{sid}.jpg"))
    if im is None:
        raise FileNotFoundError(f"Missing plate {sid}")
    return unsharp_clean(im)


def prebake_header_block_rgba(top_kicker: str, headline_1: str, headline_2: str) -> np.ndarray:
    im = Image.new("RGBA", (SW * 2, 460), (0, 0, 0, 0))
    dr = ImageDraw.Draw(im)
    f_k = load_font(40, "sans")
    f_h = load_font(88, "serif_bold")
    dr.rectangle([0, 0, SW * 2, 444], fill=(11, 14, 19, 238))
    dr.line([(160, 442), (SW * 2 - 160, 442)], fill=(212, 106, 86, 175), width=2)
    dr.text((SW, 114), top_kicker, font=f_k, fill=(216, 192, 144, 235), anchor="mm")
    dr.text((SW, 224), headline_1, font=f_h, fill=(238, 236, 230, 255), anchor="mm")
    dr.text((SW, 336), headline_2, font=f_h, fill=(218, 96, 78, 255), anchor="mm")
    return np.array(im.resize((SW, 230), resample=Image.LANCZOS))


def prebake_s19_short_leader_rgba() -> np.ndarray:
    vw, vh = SW, 1020
    im = Image.new("RGBA", (vw * 2, vh * 2), (0, 0, 0, 0))
    dr = ImageDraw.Draw(im)
    f = load_font(56, "sans")
    terra_ink = (154, 46, 36, 245)
    rx, ry = int(vw * 2 * 0.64), int(vh * 2 * 0.30)
    dr.text((rx, ry), "Dead load: omitted", font=f, fill=terra_ink, anchor="mm")
    tw = int(dr.textlength("Dead load: omitted", font=f))
    dr.line([(rx - tw // 2, ry + 36), (rx + tw // 2, ry + 36)], fill=(154, 46, 36, 175), width=2)
    dr.line([(rx, ry + 36), (rx, int(vh * 2 * 0.46))], fill=terra_ink, width=2)
    dr.ellipse([rx - 6, int(vh * 2 * 0.46) - 6, rx + 6, int(vh * 2 * 0.46) + 6], fill=terra_ink)
    return np.array(im.resize((vw, vh), resample=Image.LANCZOS))


def render_shorts_caption_rgba(text: str) -> np.ndarray:
    font = load_font(104, "sans_bold")
    words = text.strip().split()
    lines, cur = [], []
    for w in words:
        if cur and len(" ".join(cur + [w])) > 23:
            lines.append(cur)
            cur = [w]
        else:
            cur.append(w)
    if cur:
        lines.append(cur)
    lines = lines[:2]

    im = Image.new("RGBA", (SW * 2, 420), (0, 0, 0, 0))
    sh = Image.new("RGBA", im.size, (0, 0, 0, 0))
    sdr = ImageDraw.Draw(sh)
    dr = ImageDraw.Draw(im)

    line_h = 138
    start_y = 210 - int((len(lines) - 1) * line_h * 0.5)
    positions = []
    for li, wlist in enumerate(lines):
        sp = dr.textlength(" ", font=font)
        widths = [dr.textlength(w, font=font) for w in wlist]
        tot_w = sum(widths) + sp * max(0, len(wlist) - 1)
        x = (SW * 2 - tot_w) * 0.5
        y = start_y + li * line_h
        for w, ww in zip(wlist, widths):
            positions.append((x, y, w))
            sdr.text((x, y + 6), w, font=font, fill=(0, 0, 0, 175), anchor="lm")
            x += ww + sp

    sh = sh.filter(ImageFilter.GaussianBlur(radius=10.0))
    im.alpha_composite(sh)
    dr = ImageDraw.Draw(im)
    for x, y, w in positions:
        base_w = re.sub(r"[^A-Za-z0-9'\-]", "", w).upper()
        col = (238, 198, 112, 255) if base_w in HIGHLIGHT_WORDS else (244, 242, 236, 255)
        dr.text((x, y), w, font=font, fill=col, anchor="lm", stroke_width=6, stroke_fill=(12, 15, 20, 225))
    return np.array(im.resize((SW, 210), resample=Image.LANCZOS))


def blit_rgba_9x16(frame_bgr: np.ndarray, rgba: np.ndarray, x: int, y: int, alpha_mul: float = 1.0):
    if alpha_mul <= 0.005:
        return
    oh, ow = rgba.shape[:2]
    x0, y0 = max(0, x), max(0, y)
    x1, y1 = min(SW, x + ow), min(SH, y + oh)
    if x1 <= x0 or y1 <= y0:
        return
    sub = rgba[y0 - y:y1 - y, x0 - x:x1 - x]
    a = (sub[:, :, 3:4].astype(np.float32) / 255.0) * alpha_mul
    bgr = sub[:, :, [2, 1, 0]].astype(np.float32)
    roi = frame_bgr[y0:y1, x0:x1].astype(np.float32)
    frame_bgr[y0:y1, x0:x1] = np.clip(roi * (1.0 - a) + bgr * a, 0, 255).astype(np.uint8)


def prep_endcard_base() -> np.ndarray:
    im = cv2.imread(str(ENDCARD_SRC))
    bg_col = tuple(int(c) for c in im[1850, 120])
    im[1230:1494, 225:560] = bg_col
    return im


def render_endcard_frame(base_bgr: np.ndarray, local_t: float, dur: float) -> np.ndarray:
    u = max(0.0, min(1.0, local_t / max(0.1, dur)))
    scale = 1.0 + 0.025 * u
    M = cv2.getRotationMatrix2D((SW * 0.5, SH * 0.40), 0.0, scale)
    frame = cv2.warpAffine(base_bgr, M, (SW, SH), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)

    bounce = int(16.0 * abs(math.sin(local_t * math.pi * 2.1)))
    p0 = (540, 1245)
    p1 = (540, 1345 + bounce // 2)
    p2 = (288 - bounce // 3, 1445 + bounce)
    amber_bgr = (50, 162, 245)
    cv2.line(frame, p0, p1, amber_bgr, 11, cv2.LINE_AA)
    cv2.line(frame, p1, p2, amber_bgr, 11, cv2.LINE_AA)
    vx, vy = p2[0] - p1[0], p2[1] - p1[1]
    L = math.hypot(vx, vy) + 1e-6
    ux, uy = vx / L, vy / L
    px, py = -uy, ux
    tip = (int(p2[0] + ux * 24), int(p2[1] + uy * 24))
    left_pt = (int(p2[0] - ux * 42 + px * 32), int(p2[1] - uy * 42 + py * 32))
    right_pt = (int(p2[0] - ux * 42 - px * 32), int(p2[1] - uy * 42 - py * 32))
    cv2.fillPoly(frame, [np.array([tip, left_pt, right_pt], dtype=np.int32)], amber_bgr, cv2.LINE_AA)
    return frame


def main():
    t0 = time.time()
    cues_raw = json.loads((PROJ_DIR / "qa" / "synced_human_cues_rebrand01.json").read_text(encoding="utf-8"))

    def read_vo(cid: str) -> np.ndarray:
        arr = aud3.read_wav_48k_mono(SHORTS_VO_DIR / f"{cid}.wav")
        arr = aud3.hp(arr, 72.0)
        rms = float(np.sqrt(np.mean(arr ** 2) + 1e-12))
        return np.clip(arr * (0.202 / rms), -0.94, 0.94)

    beat_specs = [
        {"id": "SH01", "lead": 0.04, "tail": 0.28, "plates": [("S030", 1.0, "mirror_hit", 0.56)]},
        {"id": "SH02", "lead": 0.14, "tail": 0.28, "plates": [("S032", 0.55, "pull_out", 0.52), ("S031", 0.45, "dutch_cut", 0.54)]},
        {"id": "SH03", "lead": 0.14, "tail": 0.28, "plates": [("S018", 0.52, "load_flow", 0.50), ("S019", 0.48, "s19_editorial", 0.58)]},
        {"id": "SH04", "lead": 0.64, "tail": 0.30, "plates": [("S038", 0.55, "explosive", 0.50), ("S040", 0.45, "debris_pull", 0.50)]},
        {"id": "SH05", "lead": 0.14, "tail": 0.32, "plates": [("S043", 0.45, "flash_sweep", 0.52), ("S047", 0.55, "pan_right", 0.50)]},
        {"id": "SH06", "lead": 0.18, "tail": 2.00, "plates": [("ENDCARD", 1.0, "endcard", 0.50)]},
    ]

    timeline = []
    t = 0.0
    for b in beat_specs:
        vo = read_vo(b["id"])
        vdur = len(vo) / float(SR)
        tail = max(b["tail"], 6.00 - b["lead"] - vdur) if b["id"] == "SH06" else b["tail"]
        bdur = round(b["lead"] + vdur + tail, 3)
        timeline.append({**b, "vo": vo, "vo_dur": vdur, "start": round(t, 3), "end": round(t + bdur, 3), "dur": bdur, "vo_start": round(t + b["lead"], 3)})
        t += bdur

    tot_dur = round(t, 3)
    short_wav = PROJ_DIR / "audio" / "short_rebrand01_v3_final.wav"

    plate_cache, bg_cache = {}, {}
    for b in timeline:
        for pid, _, _, _ in b["plates"]:
            if pid != "ENDCARD" and pid not in plate_cache:
                p_bgr = load_plate(pid)
                plate_cache[pid] = p_bgr
                bg = cv2.resize(p_bgr, (SW, SH), interpolation=cv2.INTER_AREA)
                bg = cv2.GaussianBlur(bg, (0, 0), sigmaX=36, sigmaY=36)
                bg_cache[pid] = (bg.astype(np.float32) * 0.28).astype(np.uint8)

    endcard_base = prep_endcard_base()
    header_rgba = prebake_header_block_rgba("SINGAPORE · MARCH 15, 1986", "THE 6-STORY HOTEL THAT", "FORGOT ITS OWN WEIGHT")
    s19_leader_rgba = prebake_s19_short_leader_rgba()

    cap_cache = {}
    for b in timeline:
        for c in cues_raw.get(b["id"], {}).get("cues", []):
            txt = c["text"]
            if txt not in cap_cache:
                cap_cache[txt] = render_shorts_caption_rgba(txt)

    out_mp4 = PROJ_DIR / "review" / "EP_REBRAND01_SHORT_HotelNewWorld_9x16.mp4"
    cmd = [
        "ffmpeg", "-y", "-hide_banner", "-loglevel", "warning", "-threads", "4",
        "-f", "rawvideo", "-vcodec", "rawvideo", "-pix_fmt", "bgr24",
        "-s", f"{SW}x{SH}", "-r", str(FPS), "-i", "pipe:0",
        "-i", str(short_wav),
        "-map", "0:v:0", "-map", "1:a:0",
        "-c:v", "libx264", "-preset", "medium", "-tune", "animation", "-crf", "19",
        "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2",
        "-movflags", "+faststart", "-shortest", str(out_mp4)
    ]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE, creationflags=CNW)

    tot_frames = int(round(tot_dur * FPS))
    for fi in range(tot_frames):
        gt = fi / float(FPS)
        cur_b = timeline[-1]
        for b in timeline:
            if b["start"] <= gt < b["end"]:
                cur_b = b
                break
        lt = gt - cur_b["start"]
        bdur = cur_b["dur"]

        if cur_b["id"] == "SH06":
            frame = render_endcard_frame(endcard_base, lt, bdur)
        else:
            acc = 0.0
            pid, pfrac, pmode, xf = cur_b["plates"][-1]
            p_lt, p_dur = lt, bdur
            for pl in cur_b["plates"]:
                seg_d = bdur * pl[1]
                if lt < acc + seg_d or pl == cur_b["plates"][-1]:
                    pid, pfrac, pmode, xf = pl
                    p_lt = lt - acc
                    p_dur = max(0.2, seg_d)
                    break
                acc += seg_d

            src_bgr = plate_cache[pid]
            sh_h, sh_w = src_bgr.shape[:2]
            u = max(0.0, min(1.0, p_lt / p_dur))
            scale, tx, ty = 1.0, 0.0, 0.0
            if pmode == "mirror_hit":
                scale = 1.02 + 0.24 * ease_out(p_lt / 0.24) + 0.04 * u
                if p_lt < 0.28:
                    amp = 9.0 * math.exp(-p_lt * 11.0)
                    tx = amp * math.sin(p_lt * 105.0)
                    ty = amp * math.cos(p_lt * 95.0)
            elif pmode == "explosive":
                su = ease_out(p_lt / 0.22)
                scale = 1.04 + 0.26 * su
                if p_lt < 0.36:
                    amp = 12.0 * math.exp(-p_lt * 9.5)
                    tx = amp * math.sin(p_lt * 98.0)
                    ty = amp * 0.85 * math.cos(p_lt * 112.0)
            elif pmode in ("pull_out", "debris_pull"):
                scale = 1.32 - 0.28 * ease_out(u)
            elif pmode == "pan_right":
                scale = 1.18
                tx = -70.0 + 140.0 * u
            elif pmode == "dutch_cut":
                scale = 1.06 + 0.18 * ease_out(p_lt / 0.28)
            elif pmode == "s19_editorial":
                scale = 1.06 + 0.16 * ease_out(p_lt / 0.28)
            else:
                scale = 1.02 + 0.14 * ease_out(p_lt / 0.28) + 0.03 * u

            vw, vh = SW, 1020
            vy0 = 260
            crop_h = sh_h / scale
            crop_w = crop_h * (vw / float(vh))
            if crop_w > sh_w:
                crop_w = sh_w
                crop_h = crop_w * (vh / float(vw))
            cx = xf * sh_w + tx * (sh_w / float(SW))
            cy = 0.50 * sh_h + ty * (sh_h / float(SH))
            x0 = max(0.0, min(sh_w - crop_w, cx - crop_w * 0.5))
            y0 = max(0.0, min(sh_h - crop_h, cy - crop_h * 0.5))
            M = np.array([
                [vw / crop_w, 0.0, -x0 * (vw / crop_w)],
                [0.0, vh / crop_h, -y0 * (vh / crop_h)],
            ], dtype=np.float32)
            hero = cv2.warpAffine(src_bgr, M, (vw, vh), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT_101)

            if pmode == "mirror_hit" and p_lt < 0.30:
                gl = 1.0 - p_lt / 0.30
                ov = hero.copy()
                cv2.line(ov, (580, 60), (650, 960), (242, 248, 255), 5, cv2.LINE_AA)
                cv2.addWeighted(ov, 0.50 * gl, hero, 1.0 - 0.50 * gl, 0, hero)
            elif pmode == "load_flow":
                ov = hero.copy()
                phase = (p_lt * 150.0) % 150.0
                for colx in (240, 540, 840):
                    for by in range(180, 860, 150):
                        yy = int(by + phase)
                        cv2.line(ov, (colx, yy - 20), (colx, yy), (91, 113, 224), 2, cv2.LINE_AA)
                        cv2.line(ov, (colx - 7, yy - 8), (colx, yy), (91, 113, 224), 2, cv2.LINE_AA)
                        cv2.line(ov, (colx + 7, yy - 8), (colx, yy), (91, 113, 224), 2, cv2.LINE_AA)
                cv2.addWeighted(ov, 0.42, hero, 0.58, 0, hero)
            elif pmode == "s19_editorial" and p_lt > 0.30:
                blend = min(1.0, (p_lt - 0.30) / 0.25)
                gray = cv2.cvtColor(hero, cv2.COLOR_BGR2GRAY)
                hero = cv2.addWeighted(cv2.merge([gray, gray, gray]), 0.58 * blend, hero, 1.0 - 0.58 * blend, 0)
                blit_rgba_9x16(hero, s19_leader_rgba, 0, 0, blend)
            elif pmode in ("explosive", "debris_pull"):
                rng = np.random.default_rng(3840)
                xs = rng.uniform(0, vw, 64)
                ys = rng.uniform(0, vh, 64)
                vx = rng.uniform(-120, 120, 64)
                vy = rng.uniform(90, 320, 64)
                ov = hero.copy()
                for i in range(64):
                    cv2.circle(ov, (int((xs[i] + p_lt * vx[i]) % vw), int((ys[i] + p_lt * vy[i]) % vh)), int(rng.choice([2, 3, 4])), (198, 194, 186), -1, cv2.LINE_AA)
                cv2.addWeighted(ov, 0.32, hero, 0.68, 0, hero)
            elif pmode == "flash_sweep":
                cx_l = int(vw * (0.48 + 0.14 * math.sin(p_lt * 1.8)))
                cy_l = int(vh * 0.56)
                ov = np.zeros_like(hero)
                cv2.circle(ov, (cx_l, cy_l), 280, (175, 220, 255), -1)
                ov = fast_glow_blur(ov, 75, 75)
                hero[:] = np.clip(hero.astype(np.float32) + ov.astype(np.float32) * 0.22, 0, 255).astype(np.uint8)

            frame = bg_cache[pid].copy()
            frame[vy0:vy0 + vh, 0:SW] = hero
            cv2.line(frame, (0, vy0), (SW, vy0), (70, 78, 92), 1)
            cv2.line(frame, (0, vy0 + vh), (SW, vy0 + vh), (70, 78, 92), 1)
            blit_rgba_9x16(frame, header_rgba, 0, 26, 1.0)

            vo_t = lt - cur_b["lead"]
            for c in cues_raw.get(cur_b["id"], {}).get("cues", []):
                if c["start_s"] <= vo_t <= c["end_s"]:
                    blit_rgba_9x16(frame, cap_cache[c["text"]], 0, 1295, 1.0)
                    break

        proc.stdin.write(frame.tobytes())

    proc.stdin.close()
    rc = proc.wait()
    if rc != 0:
        raise RuntimeError(f"Short V3 failed rc={rc}")
    mb = out_mp4.stat().st_size / (1024 * 1024)
    print(f"[SHORT 9:16 V3 WITH CAPTIONS DONE] {out_mp4.name} | {tot_dur:.2f}s | {mb:.2f} MB | elapsed {time.time() - t0:.1f}s", flush=True)


if __name__ == "__main__":
    main()
