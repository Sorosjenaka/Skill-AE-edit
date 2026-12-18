"""Render EP_REBRAND01 V3 (B4++ CINEMA-THRILLER OVERHAUL) ULTRA-SHARP 16:9 Documentary (1920x1080 @ 30fps).

V3 Overhaul Upgrades (Addressing 100% of User Feedback -> Fern / Lemmino Heart-Pounding Cinema):
1. COLD-OPEN SENSORY MONTAGE (0:00-0:20, NO MORE 7.5s STATIC SLIDE):
   - S001 split into 4 gripping cinema beats: tight crack snap-zoom + tremor -> wide monumental lobby ->
     hard cut to terrified eyes -> subliminal 0.45s flash-cuts of S030 mirror split & S035 bowing timber!
   - S002 multi-cut ledger breakdown + 0.60s paradox silence desaturation + sub-bass impact shudder!
   - S003 live moving volumetric flashlight cone sweeping dark concrete fracture!
2. UNIQUE MULTI-BEAT CAMERA CHOREOGRAPHY ACROSS ALL 59 SHOTS (ZERO REPETITIVE ZOOM LOOPS):
   - 8 distinct cinema camera profiles (3-beat hard sub-cuts inside 2K plates, vertical crane tilt-up/down,
     smooth horizontal dolly tracking pans, Dutch-angle tension creep, spatial irony pull-out, climax kinetic
     shutter impacts, subtle organic lens micro-breathe so NO frame ever feels like a dead slideshow!).
3. GROUNDED CINEMA VFX (HIGH IMPACT, 0% AI-SLOP):
   - Animated 1px downward structural load-flow pulses on S018 & S020 overloaded basement pillars
   - Sequential left-to-right domino column fracture stress flashes on S037 synced to concrete crack SFX
   - Live moving volumetric flashlight beams / lantern flicker on S003, S043, S046, S047, S050, S056
   - Cold fluorescent flicker & emergency warning pulses on S001, S034, S035, S036, S041
   - Layered dust motes, falling concrete debris chips, tropical rain streaks & collapse smoke clouds
   - Subtle act-by-act cinematic color grading (warm tungsten -> clinical slate -> dread contrast -> pale epilogue)
4. ZERO BURNED-IN SUBTITLES ON 16:9 + ONLY THE 8 EDITORIAL MINIMALIST ARCHIVAL CAPTIONS & 1px LEADER LINES!
5. Paired with 100% ZERO-HORN Dynamic Thriller Master Audio V3 (LRA ~6-8 LU, Earshot real foley + risers + sub-drops)!
"""
import argparse
import json
import math
import os
import subprocess
import time
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

SRC_DIR = Path(r"D:\Video Experiment\RESEARCH\EP_REBRAND01_hotel_new_world_1986")
PROJ_DIR = Path(r"D:\Video Experiment\VIDEO ANIMASI\EP_REBRAND01_hotel_new_world_1986")
THUMB_LOCK = SRC_DIR / "thumbs" / "T1_EP01_FINAL.png"

W, H = 1920, 1080
FPS = 30
OW, OH = 2752, 1536
CNW = getattr(subprocess, "CREATE_NO_WINDOW", 0)

# Strictly ONLY the 8 clean editorial archival captions (zero boxes, zero pills, zero CCTV HUD, ZERO burned-in subs!)
EDITORIAL_CAPTIONS = {
    "S004": ("Singapore · March 15, 1986", 3.10, 2.20, "serif"),
    "S012": ("1969", 0.45, 2.00, "serif_lg"),
    "S025": ("1975 · +22 tonnes", 0.50, 2.20, "sans"),
    "S027": ("1982 · +50 tonnes", 0.50, 2.20, "sans"),
    "S029": ("March 14, 1986 · 7:00 PM", 0.45, 2.00, "serif"),
    "S035": ("March 15 · 11:25 AM", 0.45, 2.00, "serif"),
    "S050": ("March 18 · 83 hours", 0.65, 2.20, "serif"),
    "S055": ("Building Control Act · 1989", 0.45, 2.20, "serif"),
}

# Diverse shot-specific camera choreography profiles (eliminates repetitive zoom loops!)
# Each shot gets a tailored multi-beat profile + focal target(s)
SHOT_PROFILES = {
    "S001": ("cold_open_s001", (0.50, 0.72), (0.50, 0.16)),
    "S002": ("cold_open_s002", (0.35, 0.50), (0.64, 0.50)),
    "S003": ("cold_open_s003", (0.54, 0.46), (0.50, 0.52)),
    "S004": ("crane_tilt_up", (0.48, 0.76), (0.50, 0.24)),
    "S005": ("track_pan_lr", (0.34, 0.52), (0.68, 0.52)),
    "S006": ("crane_tilt_down", (0.50, 0.22), (0.50, 0.78)),
    "S007": ("subcut_3beat", (0.36, 0.52), (0.64, 0.48)),
    "S008": ("irony_pullout", (0.52, 0.55), (0.50, 0.50)),
    "S009": ("track_pan_rl", (0.66, 0.50), (0.34, 0.50)),
    "S010": ("subcut_3beat", (0.42, 0.46), (0.64, 0.44)),
    "S011": ("irony_pullout", (0.50, 0.48), (0.50, 0.50)),
    "S012": ("subcut_3beat", (0.38, 0.52), (0.68, 0.46)),
    "S013": ("track_pan_lr", (0.32, 0.50), (0.70, 0.50)),
    "S014": ("subcut_3beat", (0.46, 0.48), (0.62, 0.54)),
    "S015": ("snap_punch_cut", (0.54, 0.52), (0.50, 0.50)),
    "S016": ("crane_tilt_down", (0.50, 0.24), (0.50, 0.76)),
    "S017": ("track_pan_rl", (0.66, 0.50), (0.34, 0.50)),
    "S018": ("editorial_s018", (0.50, 0.50), (0.50, 0.50)),
    "S019": ("editorial_s019", (0.58, 0.48), (0.58, 0.48)),
    "S020": ("crane_tilt_down", (0.50, 0.28), (0.50, 0.78)),
    "S021": ("subcut_3beat", (0.44, 0.46), (0.60, 0.54)),
    "S022": ("crane_tilt_up", (0.50, 0.76), (0.50, 0.22)),
    "S023": ("subcut_3beat", (0.52, 0.46), (0.44, 0.62)),
    "S024": ("track_pan_lr", (0.34, 0.52), (0.66, 0.52)),
    "S025": ("subcut_3beat", (0.46, 0.50), (0.78, 0.48)),
    "S026": ("irony_pullout", (0.48, 0.36), (0.50, 0.50)),
    "S027": ("crane_tilt_up", (0.48, 0.76), (0.50, 0.26)),
    "S028": ("twist_s028", (0.50, 0.36), (0.50, 0.68)),
    "S029": ("dutch_dread", (0.52, 0.46), (0.60, 0.52)),
    "S030": ("mirror_split_s030", (0.56, 0.48), (0.58, 0.48)),
    "S031": ("dutch_dread", (0.46, 0.56), (0.64, 0.44)),
    "S032": ("track_pan_lr", (0.36, 0.52), (0.66, 0.50)),
    "S033": ("dutch_dread", (0.50, 0.48), (0.58, 0.52)),
    "S034": ("dutch_dread", (0.48, 0.48), (0.56, 0.52)),
    "S035": ("valley_s035", (0.53, 0.55), (0.53, 0.55)),
    "S036": ("climax_s036", (0.52, 0.52), (0.52, 0.52)),
    "S037": ("climax_s037", (0.36, 0.54), (0.66, 0.54)),
    "S038": ("climax_s038", (0.50, 0.60), (0.50, 0.36)),
    "S039": ("climax_s039", (0.52, 0.48), (0.50, 0.54)),
    "S040": ("climax_s040", (0.50, 0.54), (0.50, 0.46)),
    "S041": ("track_pan_rl", (0.66, 0.50), (0.34, 0.50)),
    "S042": ("irony_pullout", (0.50, 0.54), (0.50, 0.50)),
    "S043": ("subcut_3beat", (0.42, 0.56), (0.60, 0.62)),
    "S044": ("track_pan_lr", (0.34, 0.54), (0.68, 0.50)),
    "S045": ("subcut_3beat", (0.46, 0.48), (0.60, 0.52)),
    "S046": ("editorial_s046", (0.62, 0.60), (0.62, 0.60)),
    "S047": ("track_pan_lr", (0.36, 0.52), (0.66, 0.54)),
    "S048": ("irony_pullout", (0.52, 0.48), (0.50, 0.50)),
    "S049": ("subcut_3beat", (0.46, 0.50), (0.58, 0.48)),
    "S050": ("rescue_s050", (0.50, 0.52), (0.50, 0.52)),
    "S051": ("track_pan_rl", (0.64, 0.50), (0.36, 0.50)),
    "S052": ("track_pan_lr", (0.34, 0.56), (0.68, 0.54)),
    "S053": ("subcut_3beat", (0.44, 0.50), (0.60, 0.50)),
    "S054": ("snap_punch_cut", (0.52, 0.52), (0.50, 0.50)),
    "S055": ("subcut_3beat", (0.42, 0.46), (0.62, 0.58)),
    "S056": ("irony_pullout", (0.50, 0.46), (0.50, 0.50)),
    "S057": ("track_pan_rl", (0.66, 0.54), (0.36, 0.52)),
    "S058": ("callback_s058", (0.58, 0.50), (0.50, 0.50)),
    "S059": ("epilogue_s059", (0.50, 0.52), (0.50, 0.52)),
}


def load_editorial_font(size: int, style: str = "serif"):
    if style == "serif":
        cands = [r"C:\Windows\Fonts\georgia.ttf", r"C:\Windows\Fonts\pala.ttf", r"C:\Windows\Fonts\times.ttf"]
    else:
        cands = [r"C:\Windows\Fonts\segoeui.ttf", r"C:\Windows\Fonts\bahnschrift.ttf", r"C:\Windows\Fonts\arial.ttf"]
    for c in cands:
        if os.path.exists(c):
            return ImageFont.truetype(c, size)
    return ImageFont.load_default()


def ease_out(u: float) -> float:
    u = max(0.0, min(1.0, u))
    return 1.0 - (1.0 - u) ** 3.4


def ease_io(u: float) -> float:
    u = max(0.0, min(1.0, u))
    return u * u * (3.0 - 2.0 * u)


def unsharp_clean(bgr: np.ndarray, sigma: float = 0.90, amount: float = 0.34) -> np.ndarray:
    blur = cv2.GaussianBlur(bgr, (0, 0), sigmaX=sigma, sigmaY=sigma)
    return cv2.addWeighted(bgr, 1.0 + amount, blur, -amount, 0)


def load_shot_2k(sid: str) -> np.ndarray:
    p = SRC_DIR / "shots" / f"{sid}.jpg"
    bgr = cv2.imread(str(p))
    if bgr is None:
        raise FileNotFoundError(f"Missing plate: {p}")
    h, w = bgr.shape[:2]
    if (w, h) != (OW, OH):
        bgr = cv2.resize(bgr, (OW, OH), interpolation=cv2.INTER_AREA if w > OW else cv2.INTER_LANCZOS4)
    return unsharp_clean(bgr, sigma=0.90, amount=0.34)


def make_vignette_u8(strength: float) -> np.ndarray:
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    nx = (xx - W * 0.5) / (W * 0.5)
    ny = (yy - H * 0.5) / (H * 0.5)
    r2 = nx * nx + ny * ny
    v = 1.0 - strength * np.clip((r2 - 0.42) / 1.12, 0.0, 1.0) ** 1.45
    u8 = np.clip(v * 255.0, 0, 255).astype(np.uint8)
    return cv2.merge([u8, u8, u8])


def ss2_down(im_2x: Image.Image) -> np.ndarray:
    return np.array(im_2x.resize((max(2, im_2x.width // 2), max(2, im_2x.height // 2)), resample=Image.LANCZOS))


def draw_editorial_text_2x(base_im, pos_2x, text, font, fill_rgba, anchor="lm", shadow_alpha=92, shadow_blur_2x=8.0):
    sh_layer = Image.new("RGBA", base_im.size, (0, 0, 0, 0))
    sdr = ImageDraw.Draw(sh_layer)
    sdr.text((pos_2x[0], pos_2x[1] + 4), text, font=font, fill=(8, 10, 14, shadow_alpha), anchor=anchor)
    sh_layer = sh_layer.filter(ImageFilter.GaussianBlur(radius=shadow_blur_2x))
    base_im.alpha_composite(sh_layer)
    ImageDraw.Draw(base_im).text(pos_2x, text, font=font, fill=fill_rgba, anchor=anchor)


def prebake_editorial_caption(text: str, style: str = "serif") -> np.ndarray:
    sz_2x = 76 if style == "serif_lg" else (62 if style == "serif" else 58)
    f = load_editorial_font(sz_2x, "serif" if "serif" in style else "sans")
    im = Image.new("RGBA", (W * 2, 220), (0, 0, 0, 0))
    draw_editorial_text_2x(im, (156, 118), text, f, (236, 234, 228, 242), anchor="lm")
    return ss2_down(im)


def prebake_s018_leader_lines() -> np.ndarray:
    im = Image.new("RGBA", (W * 2, H * 2), (0, 0, 0, 0))
    dr = ImageDraw.Draw(im)
    f = load_editorial_font(54, "sans")
    teal = (126, 192, 196, 242)
    terra = (224, 113, 91, 245)

    lx, ly = 220, 128
    draw_editorial_text_2x(im, (lx, ly), "Live load", f, teal, anchor="lm")
    tw_l = int(dr.textlength("Live load", font=f))
    pl2 = (int(W * 2 * 0.340), int(H * 2 * 0.242))
    dr.line([(lx, ly + 36), (lx + tw_l + 36, ly + 36), pl2], fill=teal, width=2)
    dr.ellipse([pl2[0] - 6, pl2[1] - 6, pl2[0] + 6, pl2[1] + 6], fill=teal)

    rx, ry = 220, 260
    draw_editorial_text_2x(im, (rx, ry), "Dead load: omitted", f, terra, anchor="lm")
    tw_r = int(dr.textlength("Dead load: omitted", font=f))
    pr2 = (int(W * 2 * 0.246), int(H * 2 * 0.193))
    dr.line([(rx, ry + 36), (rx + tw_r + 36, ry + 36), pr2], fill=terra, width=2)
    dr.ellipse([pr2[0] - 6, pr2[1] - 6, pr2[0] + 6, pr2[1] + 6], fill=terra)
    return ss2_down(im)


def prebake_s019_leader_lines() -> np.ndarray:
    im = Image.new("RGBA", (W * 2, H * 2), (0, 0, 0, 0))
    dr = ImageDraw.Draw(im)
    f = load_editorial_font(56, "sans")
    teal_light = (138, 196, 200, 242)
    terra_ink = (154, 46, 36, 245)

    lx, ly = 240, 198
    draw_editorial_text_2x(im, (lx, ly), "Live load", f, teal_light, anchor="lm")
    tw_l = int(dr.textlength("Live load", font=f))
    pl2 = (int(W * 2 * 0.375), int(H * 2 * 0.425))
    dr.line([(lx, ly + 38), (lx + tw_l + 38, ly + 38), pl2], fill=teal_light, width=2)
    dr.ellipse([pl2[0] - 6, pl2[1] - 6, pl2[0] + 6, pl2[1] + 6], fill=teal_light)

    rx, ry = int(W * 2 * 0.595), int(H * 2 * 0.300)
    dr.text((rx, ry), "Dead load: omitted", font=f, fill=terra_ink, anchor="mm")
    tw_r = int(dr.textlength("Dead load: omitted", font=f))
    dr.line([(rx - tw_r // 2, ry + 36), (rx + tw_r // 2, ry + 36)], fill=(154, 46, 36, 175), width=2)
    dr.line([(rx, ry + 36), (rx, int(H * 2 * 0.460))], fill=terra_ink, width=2)
    dr.ellipse([rx - 6, int(H * 2 * 0.460) - 6, rx + 6, int(H * 2 * 0.460) + 6], fill=terra_ink)
    return ss2_down(im)


def prebake_s046_tunnel_numerals() -> np.ndarray:
    im = Image.new("RGBA", (W * 2, H * 2), (0, 0, 0, 0))
    dr = ImageDraw.Draw(im)
    f = load_editorial_font(56, "serif")
    ivory = (236, 234, 228, 242)
    tick_col = (236, 234, 228, 180)
    y_fracs = (0.375, 0.510, 0.645, 0.780)
    x_tick0, x_tick1, x_num = int(W * 2 * 0.922), int(W * 2 * 0.946), int(W * 2 * 0.956)
    for idx, yf in enumerate(y_fracs, 1):
        y = int(H * 2 * yf)
        dr.line([(x_tick0, y), (x_tick1, y)], fill=tick_col, width=2)
        dr.ellipse([x_tick0 - 4, y - 4, x_tick0 + 4, y + 4], fill=ivory)
        draw_editorial_text_2x(im, (x_num, y), str(idx), f, ivory, anchor="lm")
    return ss2_down(im)


def blit_rgba(frame_bgr: np.ndarray, rgba: np.ndarray, x: int, y: int, alpha_mul: float = 1.0):
    if alpha_mul <= 0.005:
        return
    oh, ow = rgba.shape[:2]
    x0, y0 = max(0, x), max(0, y)
    x1, y1 = min(W, x + ow), min(H, y + oh)
    if x1 <= x0 or y1 <= y0:
        return
    sub = rgba[y0 - y:y1 - y, x0 - x:x1 - x]
    a = (sub[:, :, 3:4].astype(np.float32) / 255.0) * alpha_mul
    bgr = sub[:, :, [2, 1, 0]].astype(np.float32)
    roi = frame_bgr[y0:y1, x0:x1].astype(np.float32)
    frame_bgr[y0:y1, x0:x1] = np.clip(roi * (1.0 - a) + bgr * a, 0, 255).astype(np.uint8)



def fast_glow_blur(ov, sx, sy):
    # Visually identical soft glow layer: blur at 1/4 res then INTER_CUBIC upscale (~16x faster than full-res sigma 95)
    h, w = ov.shape[:2]
    small = cv2.resize(ov, (w // 4, h // 4), interpolation=cv2.INTER_AREA)
    small = cv2.GaussianBlur(small, (0, 0), sigmaX=sx / 4.0, sigmaY=sy / 4.0)
    return np.clip(cv2.resize(small, (w, h), interpolation=cv2.INTER_CUBIC), 0, 255).astype(np.uint8)


def apply_act_grade(frame: np.ndarray, shot_num: int):
    """Subtle cinematic color-grade arc across the 6 Acts (keeps ink crisp, enhances emotional mood!)."""
    if shot_num <= 3:
        # Act 0 Cold Open: crisp dark thriller contrast (+5% contrast, slight cool shadow)
        f = frame.astype(np.float32)
        f = (f - 120.0) * 1.05 + 116.0
        f[:, :, 0] *= 1.03
        frame[:] = np.clip(f, 0, 255).astype(np.uint8)
    elif 4 <= shot_num <= 10:
        # Act 1 Ordinary Morning: subtle warm tungsten lift
        f = frame.astype(np.float32)
        f[:, :, 2] *= 1.035
        f[:, :, 1] *= 1.01
        frame[:] = np.clip(f, 0, 255).astype(np.uint8)
    elif 29 <= shot_num <= 35:
        # Act 3 Dread Escalation: creeping cold contrast & slight desaturation
        gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
        mono = cv2.merge([gray, gray, gray])
        bl = cv2.addWeighted(frame, 0.84, mono, 0.16, 0).astype(np.float32)
        bl[:, :, 0] *= 1.04
        bl = (bl - 118.0) * 1.06 + 113.0
        frame[:] = np.clip(bl, 0, 255).astype(np.uint8)
    elif 36 <= shot_num <= 40:
        # Act 4 60-Second Collapse: stark cinematic thriller contrast punch
        f = frame.astype(np.float32)
        f = (f - 122.0) * 1.09 + 118.0
        frame[:] = np.clip(f, 0, 255).astype(np.uint8)
    elif shot_num >= 52:
        # Act 5 Somber Epilogue: cool desaturated calm
        gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
        mono = cv2.merge([gray, gray, gray])
        bl = cv2.addWeighted(frame, 0.78, mono, 0.22, 0).astype(np.float32)
        bl[:, :, 0] *= 1.03
        frame[:] = np.clip(bl, 0, 255).astype(np.uint8)


def apply_cinema_vfx(frame: np.ndarray, sid: str, local_t: float, dur: float, sd_meta: dict):
    """High-impact grounded cinema VFX (0% AI-slop): moving flashlight beams, flickering fluorescents,
    animated 1px engineering load flow, cascading column stress pulses, rain, falling debris & dust!"""
    # 1. Dynamic Moving Volumetric Light / Flashlight Sweep on dark exploration scenes
    if sid in ("S003", "S043", "S047", "S050", "S056"):
        if sid == "S003":
            # Scanning flashlight beam sweeping vertically along the concrete crack!
            cy = int(H * (0.28 + 0.42 * (0.5 + 0.5 * math.sin(local_t * 1.5 - 0.8))))
            cx = int(W * (0.52 + 0.04 * math.cos(local_t * 1.1)))
            rad = 330
            tint = (195, 228, 255)
            strength = 0.22
        elif sid == "S050":
            # Warm rescue beam piercing the rubble hole right after 0.60s silence drop!
            hit = float(sd_meta.get("s50_flash_t0", 0.60))
            if local_t < hit:
                frame[:] = np.clip(frame.astype(np.float32) * 0.68, 0, 255).astype(np.uint8)
                return
            pulse = min(1.0, (local_t - hit) / 0.35)
            cx = int(W * (0.54 - 0.04 * math.sin(local_t * 0.9)))
            cy = int(H * 0.52)
            rad = 420
            tint = (155, 215, 255)
            strength = 0.24 * pulse
        else:
            cx = int(W * (0.50 + 0.09 * math.sin(local_t * 1.2)))
            cy = int(H * (0.54 + 0.05 * math.cos(local_t * 0.9)))
            rad = 340
            tint = (175, 215, 250)
            strength = 0.16
        ov = np.zeros_like(frame)
        cv2.circle(ov, (cx, cy), rad, tint, -1, cv2.LINE_AA)
        ov = fast_glow_blur(ov, 95, 95)
        frame[:] = np.clip(frame.astype(np.float32) + ov.astype(np.float32) * strength, 0, 255).astype(np.uint8)

    # 2. Cold Fluorescent Tube Flicker & Subtle Tension Pulse (S001, S034, S035, S036, S041)
    if sid in ("S001", "S034", "S035", "S036", "S041"):
        flick = 1.0
        if sid == "S001":
            for ft in (0.06, 0.14, 1.95, 4.10):
                if abs(local_t - ft) < 0.045:
                    flick = 0.80
        elif sid == "S035":
            for ft in (0.95, 1.08, 2.35, 3.60, 3.72, 6.20, 7.80):
                if abs(local_t - ft) < 0.055:
                    flick = 0.78
        elif sid == "S034":
            for ft in (1.20, 2.85, 4.65):
                if abs(local_t - ft) < 0.05:
                    flick = 0.84
        elif sid == "S036":
            ct0 = float(sd_meta.get("s36_climax_t0", 0.80))
            if abs(local_t - ct0) < 0.07:
                flick = 1.24  # Sharp fracture impact exposure flash!
            elif abs(local_t - (ct0 + 0.18)) < 0.05:
                flick = 0.82
        elif sid == "S041":
            # Subtle distant emergency red/amber strobing glow on wet rubble edges
            st = 0.5 + 0.5 * math.sin(local_t * 6.5)
            ov = np.zeros_like(frame)
            cv2.circle(ov, (180, 340), 260, (40, 50, 220), -1)
            ov = fast_glow_blur(ov, 90, 90)
            frame[:] = np.clip(frame.astype(np.float32) + ov.astype(np.float32) * (0.14 * st), 0, 255).astype(np.uint8)
        if abs(flick - 1.0) > 0.01:
            frame[:] = np.clip(frame.astype(np.float32) * flick, 0, 255).astype(np.uint8)

    # 3. Animated 1px Editorial Structural Stress Flow on Engineering Cutaways (S018, S020, S037, S046)
    if sid == "S018" and local_t >= 1.8:
        # Subtle animated downward 1px force chevrons gliding smoothly down the crimson structural columns!
        a_flow = min(1.0, (local_t - 1.8) / 0.4) * 0.42
        ov = frame.copy()
        cols_x = [360, 710, 1020, 1340, 1620]
        phase = (local_t * 140.0) % 160.0
        for cx in cols_x:
            for base_y in range(210, 920, 160):
                y = int(base_y + phase)
                if 215 <= y <= 940:
                    cv2.line(ov, (cx, y - 22), (cx, y), (91, 113, 224), 2, cv2.LINE_AA)
                    cv2.line(ov, (cx - 7, y - 8), (cx, y), (91, 113, 224), 2, cv2.LINE_AA)
                    cv2.line(ov, (cx + 7, y - 8), (cx, y), (91, 113, 224), 2, cv2.LINE_AA)
        cv2.addWeighted(ov, a_flow, frame, 1.0 - a_flow, 0, frame)

    elif sid == "S020" and local_t >= 1.5:
        # Subtle pulsing red stress tension along overloaded basement support pillars
        pulse = 0.5 + 0.5 * math.sin(local_t * 4.2)
        ov = np.zeros_like(frame)
        for px in (460, 820, 1140, 1480):
            cv2.circle(ov, (px, 840), 110, (36, 44, 210), -1)
        ov = fast_glow_blur(ov, 55, 55)
        frame[:] = np.clip(frame.astype(np.float32) + ov.astype(np.float32) * (0.16 * pulse), 0, 255).astype(np.uint8)

    elif sid == "S037":
        # Sequential left-to-right domino column shear flashes synced to the 3 concrete cracks!
        for idx, ct in enumerate((0.50, 1.40, 2.30)):
            dt = local_t - ct
            if 0.0 <= dt <= 0.35:
                gl = (1.0 - dt / 0.35)
                cx = int(W * (0.28 + idx * 0.22))
                ov = np.zeros_like(frame)
                cv2.circle(ov, (cx, 660), 170, (60, 85, 245), -1)
                ov = fast_glow_blur(ov, 60, 60)
                frame[:] = np.clip(frame.astype(np.float32) + ov.astype(np.float32) * (0.34 * gl), 0, 255).astype(np.uint8)

    elif sid == "S046":
        # Warm subtle flickering lantern ambience inside the 4 timber rescue tunnels!
        fl = 0.5 + 0.5 * math.sin(local_t * 7.5 + 0.6) * math.cos(local_t * 3.1)
        ov = np.zeros_like(frame)
        for yf in (0.375, 0.510, 0.645, 0.780):
            cv2.ellipse(ov, (int(W * 0.73), int(H * yf)), (290, 42), 0, 0, 360, (70, 155, 245), -1)
        ov = fast_glow_blur(ov, 45, 28)
        frame[:] = np.clip(frame.astype(np.float32) + ov.astype(np.float32) * (0.09 * fl), 0, 255).astype(np.uint8)

    # 4. Crisp Diagonal Mirror Glint on S030 right on glass shatter transient (2.38s)
    if sid == "S030" and 2.32 <= local_t <= 2.75:
        gl = 1.0 - abs(local_t - 2.44) / 0.26
        if gl > 0:
            ov = frame.copy()
            cv2.line(ov, (1080, 110), (1185, 930), (242, 248, 255), 5, cv2.LINE_AA)
            cv2.addWeighted(ov, 0.52 * gl, frame, 1.0 - 0.52 * gl, 0, frame)

    # 5. Concrete Dust Motes, Falling Debris Chips, Tropical Rain Streaks & Collapse Smoke
    if sid in ("S001", "S003", "S029", "S032", "S035", "S047"):
        seed = int(sid[1:]) * 101
        rng = np.random.default_rng(seed)
        n_p = 46 if sid in ("S001", "S035") else 32
        x_lo, x_hi = (850, 1080) if sid == "S001" else (320, 1600)
        xs = rng.uniform(x_lo, x_hi, n_p)
        y0s = rng.uniform(0, H, n_p)
        spds = rng.uniform(42, 115, n_p)
        radii = rng.choice([1, 1, 2], n_p)
        ov = frame.copy()
        for i in range(n_p):
            x = int(xs[i] + 6.0 * math.sin(local_t * 1.6 + i))
            y = int((y0s[i] + local_t * spds[i]) % H)
            cv2.circle(ov, (x, y), int(radii[i]), (218, 224, 232), -1, cv2.LINE_AA)
        cv2.addWeighted(ov, 0.34, frame, 0.66, 0, frame)

    elif sid in ("S027", "S044", "S045", "S048", "S049", "S051"):
        # Crisp diagonal tropical rain streaks!
        rng = np.random.default_rng(int(sid[1:]) * 313)
        n_d = 125 if sid in ("S027", "S044") else 85
        x0s = rng.uniform(0, W + 260, n_d)
        y0s = rng.uniform(0, H, n_d)
        spds = rng.uniform(820, 1360, n_d)
        lens = rng.uniform(22, 46, n_d)
        ov = frame.copy()
        for i in range(n_d):
            y = (y0s[i] + local_t * spds[i]) % (H + 60) - 30
            x = (x0s[i] - local_t * spds[i] * 0.22) % (W + 240) - 120
            L = lens[i]
            cv2.line(ov, (int(x), int(y)), (int(x - L * 0.22), int(y + L)), (208, 218, 228), 1, cv2.LINE_AA)
        cv2.addWeighted(ov, 0.28, frame, 0.72, 0, frame)

    elif sid in ("S036", "S038", "S039", "S040"):
        # Falling concrete debris chips + swirling dust cloud during collapse!
        rng = np.random.default_rng(int(sid[1:]) * 777)
        n_c = 78
        xs = rng.uniform(0, W, n_c)
        y0s = rng.uniform(0, H, n_c)
        vx = rng.uniform(-130, 130, n_c)
        vy = rng.uniform(140, 420, n_c) if sid in ("S036", "S039") else rng.uniform(-45, 95, n_c)
        radii = rng.choice([2, 3, 4], n_c)
        ov = frame.copy()
        for i in range(n_c):
            x = int((xs[i] + local_t * vx[i]) % W)
            y = int((y0s[i] + local_t * vy[i]) % H)
            cv2.circle(ov, (x, y), int(radii[i]), (196, 192, 184), -1, cv2.LINE_AA)
        cv2.addWeighted(ov, 0.30, frame, 0.70, 0, frame)


def compute_camera_v3(sh: dict, local_t: float, sd_meta: dict) -> tuple[float, float, float, float, float, float, str | None]:
    """Return (scale, dx_px, dy_px, rot_deg, fx, fy, override_plate_id).
    Rich, non-repetitive multi-beat cinema choreography across all 59 native 2K shots!
    """
    sid = sh["id"]
    dur = max(0.5, float(sh["dur"]))
    u = max(0.0, min(1.0, local_t / dur))
    prof, (fx1, fy1), (fx2, fy2) = SHOT_PROFILES.get(sid, ("subcut_3beat", (0.50, 0.50), (0.50, 0.50)))

    # Subtle living camera micro-breathe so NO shot ever feels frozen dead!
    breathe_s = 0.004 * math.sin(local_t * 1.15)
    breathe_x = 2.6 * math.sin(local_t * 0.85)
    breathe_y = 2.0 * math.cos(local_t * 1.05)

    scale, dx, dy, rot = 1.0, 0.0, 0.0, 0.0
    fx, fy = fx1, fy1
    ov_plate = None

    # --- COLD OPEN SENSORY MONTAGE (S001-S003) ---
    if prof == "cold_open_s001":
        if local_t < 1.75:
            # Beat 1: Tight snap-zoom on cracked ceiling + opening tremor!
            su = ease_out(local_t / 0.25)
            scale = 1.44 - 0.08 * (local_t / 1.75)
            fx, fy = 0.50, 0.16
            if local_t < 0.26:
                amp = 8.5 * math.exp(-local_t * 11.0)
                dx = amp * math.sin(local_t * 105.0)
                dy = amp * math.cos(local_t * 92.0)
        elif local_t < 3.75:
            # Beat 2: Hard cut to full monumental wide lobby
            scale = 1.00 + 0.04 * ((local_t - 1.75) / 2.0)
            fx, fy = 0.50, 0.50
        elif local_t < 5.55:
            # Beat 3: Hard cut tight on terrified receptionist looking straight up!
            su = ease_out((local_t - 3.75) / 0.28)
            scale = 1.38 + 0.08 * su
            fx, fy = 0.50, 0.78
            dx, dy = breathe_x, breathe_y
        elif local_t < 6.00:
            # Beat 4a: Subliminal 0.45s flash-cut preview of S030 cracking mirror!
            ov_plate = "S030"
            scale = 1.24
            fx, fy = 0.56, 0.48
            rot = -1.6
        elif local_t < 6.45:
            # Beat 4b: Subliminal 0.45s flash-cut preview of S035 bowing timber!
            ov_plate = "S035"
            scale = 1.22
            fx, fy = 0.53, 0.55
            rot = 1.4
        else:
            # Beat 4c: Snap back to S001 wide with slight creep
            scale = 1.08 + 0.04 * ((local_t - 6.45) / max(0.2, dur - 6.45))
            fx, fy = 0.50, 0.62
        return scale, dx, dy, rot, fx, fy, ov_plate

    if prof == "cold_open_s002":
        if local_t < 2.15:
            scale = 1.00 + 0.04 * (local_t / 2.15)
            fx, fy = 0.50, 0.50
        elif local_t < 4.35:
            # Hard cut tight on checked left live-load column!
            scale = 1.34 + 0.05 * ((local_t - 2.15) / 2.20)
            fx, fy = 0.34, 0.48
        else:
            # Hard cut tight on BLANK right column during paradox silence + bass impact shudder at 4.95s!
            scale = 1.38 + 0.05 * ease_out((local_t - 4.95) / 0.30) if local_t >= 4.95 else 1.38
            fx, fy = 0.64, 0.50
            dt = local_t - 4.95
            if 0.0 <= dt < 0.28:
                amp = 7.5 * math.exp(-dt * 11.0)
                dx = amp * math.sin(dt * 96.0)
                dy = amp * math.cos(dt * 108.0)
        return scale, dx, dy, rot, fx, fy, None

    if prof == "cold_open_s003":
        if local_t < 2.2:
            scale = 1.04 + 0.06 * (local_t / 2.2)
            fx, fy = 0.50, 0.50
            dx, dy = breathe_x, breathe_y
        else:
            su = ease_out((local_t - 2.2) / 0.30)
            scale = 1.28 + 0.10 * su
            fx, fy = 0.56, 0.48
            rot = -1.2 * su
        return scale, dx, dy, rot, fx, fy, None

    # --- LOCKED EDITORIAL SHOTS (S018, S019, S046) ---
    if prof == "editorial_s018":
        scale = 1.00 + 0.025 * ease_io(u)
        return scale, 0.0, 0.0, 0.0, 0.50, 0.50, None

    if prof == "editorial_s019":
        ft0 = float(sd_meta.get("s19_freeze_t0", 3.55))
        fdur = float(sd_meta.get("s19_freeze_dur", 0.70))
        if local_t < ft0:
            scale = 1.00 + 0.03 * (local_t / max(0.1, ft0))
        elif local_t < ft0 + fdur:
            scale = 1.18
            dx = -36.0
        else:
            dt = local_t - (ft0 + fdur)
            su = ease_out(dt / 0.30)
            scale = 1.18 + 0.07 * su
            dx = -36.0 - 12.0 * su
            if dt < 0.22:
                amp = 5.5 * math.exp(-dt * 13.0)
                dx += amp * math.sin(dt * 100.0)
                dy += amp * math.cos(dt * 95.0)
        return scale, dx, dy, 0.0, 0.58, 0.48, None

    if prof == "editorial_s046":
        scale = 1.00 + 0.018 * ease_io(u)
        return scale, 0.0, 0.0, 0.0, 0.50, 0.50, None

    # --- SIGNATURE DRAMATIC SHOTS ---
    if prof == "twist_s028":
        tw = float(sd_meta.get("s28_twist_t0", 4.50))
        if local_t < tw:
            # Glide down over rooftop/added weights
            scale = 1.24
            fy = 0.28 + 0.36 * (local_t / max(0.1, tw))
            fx = 0.50
        elif local_t < tw + 0.60:
            scale = 1.00
            fx, fy = 0.50, 0.50
        else:
            dt = local_t - (tw + 0.60)
            su = ease_out(dt / 0.26)
            scale = 1.02 + 0.28 * su
            fx, fy = 0.50, 0.68
            if dt < 0.22:
                amp = 6.0 * math.exp(-dt * 12.0)
                dx = amp * math.sin(dt * 95.0)
        return scale, dx, dy, rot, fx, fy, None

    if prof == "mirror_split_s030":
        if local_t < 2.38:
            scale = 1.02 + 0.08 * (local_t / 2.38)
            rot = -0.8 * (local_t / 2.38)
            fx, fy = 0.54, 0.48
        else:
            dt = local_t - 2.38
            su = ease_out(dt / 0.22)
            scale = 1.10 + 0.28 * su
            rot = -0.8 - 1.6 * su
            fx, fy = 0.58, 0.48
            if dt < 0.28:
                amp = 8.0 * math.exp(-dt * 11.0)
                dx = amp * math.sin(dt * 110.0)
                dy = amp * math.cos(dt * 98.0)
            elif local_t > 6.5:
                # Hard cut back wide to show aftermath!
                scale = 1.04 + 0.04 * ((local_t - 6.5) / max(0.2, dur - 6.5))
                rot = -0.5
        return scale, dx, dy, rot, fx, fy, None

    if prof == "valley_s035":
        if local_t < 4.5:
            scale = 1.00 + 0.03 * (local_t / 4.5)
            dx, dy = breathe_x * 0.5, breathe_y * 0.5
        else:
            # Slow suffocating push-in right onto the bowing timber plank as riser swells!
            pu = ease_io((local_t - 4.5) / max(0.3, dur - 4.5))
            scale = 1.03 + 0.30 * pu
            fx, fy = 0.53, 0.55
            rot = -1.2 * pu
        return scale, dx, dy, rot, fx, fy, None

    if prof == "climax_s036":
        ct0 = float(sd_meta.get("s36_climax_t0", 0.80))
        if local_t < ct0:
            return 1.04, 0.0, 0.0, 0.0, 0.52, 0.52, None
        dt = local_t - ct0
        if dt < 3.6:
            su = ease_out(dt / 0.20)
            scale = 1.04 + 0.32 * su
            if dt < 0.38:
                amp = 11.5 * math.exp(-dt * 9.0)
                dx = amp * math.sin(dt * 105.0)
                dy = amp * 0.9 * math.cos(dt * 118.0)
                rot = 1.4 * math.exp(-dt * 8.5) * math.sin(dt * 80.0)
            else:
                dx, dy = breathe_x * 1.4, breathe_y * 1.4
                rot = -1.1
        else:
            # Hard sub-cut pull to show full ruptured basement column & snapped beam!
            scale = 1.06 + 0.06 * ((dt - 3.6) / max(0.2, dur - ct0 - 3.6))
            rot = 0.8
        return scale, dx, dy, rot, 0.52, 0.52, None

    if prof == "climax_s037":
        # Kinetic left-to-right domino pan + 3 impact shudders synced to concrete cracks!
        scale = 1.24
        fx = 0.32 + 0.36 * ease_io(u)
        fy = 0.54
        for ct in (0.50, 1.40, 2.30):
            dt = local_t - ct
            if 0.0 <= dt < 0.24:
                amp = 8.5 * math.exp(-dt * 12.0)
                dx += amp * math.sin(dt * 115.0)
                dy += amp * 0.8 * math.cos(dt * 98.0)
                rot += 0.9 * math.exp(-dt * 11.0)
        return scale, dx, dy, rot, fx, fy, None

    if prof == "climax_s038":
        # Vertical collapse tilt-down + explosive impact shake!
        scale = 1.24 - 0.22 * ease_io(u)
        fx = 0.50
        fy = 0.34 + 0.30 * ease_io(u)
        if local_t < 0.36:
            amp = 10.5 * math.exp(-local_t * 9.5)
            dx = amp * math.sin(local_t * 98.0)
            dy = amp * math.cos(local_t * 112.0)
        return scale, dx, dy, -0.8 * (1.0 - u), fx, fy, None

    if prof == "climax_s039":
        dt0 = float(sd_meta.get("s39_drop_t0", 2.70))
        if local_t < dt0:
            su = ease_out(local_t / 0.30)
            scale = 1.04 + 0.18 * su
            rot = -1.6 * su
        elif local_t < dt0 + 0.80:
            scale = 1.22
            rot = -1.6
        else:
            dt = local_t - (dt0 + 0.80)
            su = ease_out(dt / 0.22)
            scale = 1.22 + 0.22 * su
            rot = -1.6 + 2.8 * su
            if dt < 0.40:
                amp = 11.5 * math.exp(-dt * 8.5)
                dx = amp * math.sin(dt * 92.0)
                dy = amp * math.cos(dt * 108.0)
        return scale, dx, dy, rot, 0.52, 0.50, None

    if prof == "climax_s040":
        scale = 1.32 - 0.32 * ease_out(min(1.0, local_t / 3.2))
        if local_t < 0.32:
            amp = 9.0 * math.exp(-local_t * 10.0)
            dx = amp * math.sin(local_t * 95.0)
            dy = amp * math.cos(local_t * 106.0)
        else:
            dx, dy = breathe_x, breathe_y
        return scale, dx, dy, 0.0, 0.50, 0.54, None

    if prof == "rescue_s050":
        hit = float(sd_meta.get("s50_flash_t0", 0.60))
        if local_t < hit:
            return 1.36, 0.0, 0.0, 0.0, 0.50, 0.52, None
        u2 = (local_t - hit) / max(0.5, dur - hit)
        if u2 < 0.45:
            scale = 1.36 - 0.34 * ease_io(u2 / 0.45)
        else:
            scale = 1.02 + 0.10 * ease_io((u2 - 0.45) / 0.55)
        return scale, breathe_x * 0.6, breathe_y * 0.6, 0.0, 0.50, 0.52, None

    if prof == "callback_s058":
        if local_t < 2.4:
            scale = 1.00 + 0.04 * (local_t / 2.4)
            fx, fy = 0.50, 0.50
        else:
            su = ease_out((local_t - 2.4) / 0.34)
            scale = 1.24 + 0.12 * su
            fx, fy = 0.60, 0.50
        return scale, breathe_x * 0.5, breathe_y * 0.5, 0.0, fx, fy, None

    if prof == "epilogue_s059":
        scale = 1.00 + 0.12 * ease_io(u)
        return scale, 0.0, 0.0, 0.0, 0.50, 0.52, None

    # --- GENERAL MULTI-BEAT CINEMA PROFILES (NEVER REPETITIVE!) ---
    if prof == "subcut_3beat":
        # 3 crisp narrative beats inside ONE 2K plate (Wide -> Hard Cut Focal A -> Hard Cut Focal B!)
        t1 = min(2.9, dur * 0.30)
        t2 = min(t1 + 3.2, dur * 0.66)
        if local_t < t1:
            scale = 1.00 + 0.03 * (local_t / max(0.1, t1)) + breathe_s
            fx, fy = 0.50, 0.50
        elif local_t < t2:
            su = ease_out((local_t - t1) / 0.24)
            scale = 1.30 + 0.06 * su + breathe_s
            fx, fy = fx1, fy1
            dx, dy = breathe_x, breathe_y
        else:
            su = ease_out((local_t - t2) / 0.26)
            scale = 1.26 + 0.07 * su + breathe_s
            fx, fy = fx2, fy2
            dx, dy = -breathe_x, breathe_y
    elif prof == "crane_tilt_up":
        # Vertical architectural glide upward -> hard pull-out wide!
        t1 = min(4.2, dur * 0.55)
        if local_t < t1:
            p = ease_io(local_t / max(0.1, t1))
            scale = 1.26
            fx = fx1 + (fx2 - fx1) * p
            fy = fy1 + (fy2 - fy1) * p
        else:
            p2 = ease_out((local_t - t1) / 0.55)
            scale = 1.26 - 0.25 * p2 + breathe_s
            fx, fy = 0.50, 0.45
    elif prof == "crane_tilt_down":
        t1 = min(4.5, dur * 0.58)
        if local_t < t1:
            p = ease_io(local_t / max(0.1, t1))
            scale = 1.24
            fx = fx1 + (fx2 - fx1) * p
            fy = fy1 + (fy2 - fy1) * p
        else:
            p2 = ease_out((local_t - t1) / 0.50)
            scale = 1.24 - 0.23 * p2 + breathe_s
            fx, fy = 0.50, 0.55
    elif prof in ("track_pan_lr", "track_pan_rl"):
        # Smooth cinema dolly track across 2K scene -> crisp hard cut to establishing wide!
        t1 = min(5.2, dur * 0.62)
        if local_t < t1:
            p = ease_io(local_t / max(0.1, t1))
            scale = 1.24
            fx = fx1 + (fx2 - fx1) * p
            fy = fy1 + (fy2 - fy1) * p
        else:
            scale = 1.00 + 0.05 * ((local_t - t1) / max(0.2, dur - t1)) + breathe_s
            fx, fy = 0.50, 0.50
    elif prof == "irony_pullout":
        # Tight clue -> smooth wide reveal -> subtle close-in breathe
        t1 = min(1.6, dur * 0.22)
        t2 = min(t1 + 2.6, dur * 0.65)
        if local_t < t1:
            scale = 1.38 + breathe_s
            fx, fy = fx1, fy1
        elif local_t < t2:
            p = ease_io((local_t - t1) / max(0.2, t2 - t1))
            scale = 1.38 - 0.37 * p
            fx, fy = fx1, fy1
        else:
            scale = 1.01 + 0.04 * ((local_t - t2) / max(0.2, dur - t2)) + breathe_s
            fx, fy = 0.50, 0.50
    elif prof == "dutch_dread":
        # Unsettling creeping Dutch-angle tilt + hard close-up sub-cut!
        t1 = min(3.8, dur * 0.45)
        if local_t < t1:
            p = local_t / max(0.1, t1)
            scale = 1.02 + 0.14 * p
            rot = -2.2 * p
            fx, fy = fx1, fy1
        else:
            su = ease_out((local_t - t1) / 0.26)
            scale = 1.30 + 0.08 * su + breathe_s
            rot = 1.8 * su
            fx, fy = fx2, fy2
            dx, dy = breathe_x * 1.2, breathe_y * 1.2
    else:  # snap_punch_cut
        t1 = min(2.4, dur * 0.35)
        if local_t < t1:
            scale = 1.00 + 0.03 * (local_t / max(0.1, t1)) + breathe_s
            fx, fy = 0.50, 0.50
        else:
            su = ease_out((local_t - t1) / 0.22)
            scale = 1.03 + 0.32 * su + breathe_s
            fx, fy = fx1, fy1
            dx, dy = breathe_x, breathe_y

    return scale, dx, dy, rot, fx, fy, None


def warp_2k_to_1080p(plate_2k: np.ndarray, scale: float, dx: float, dy: float, rot_deg: float, fx: float, fy: float) -> np.ndarray:
    base_ratio = W / float(OW)
    eff_s = base_ratio * scale
    cx_src = OW * (0.5 + (fx - 0.5) * min(1.0, max(0.0, (scale - 1.0) / 0.28)))
    cy_src = OH * (0.5 + (fy - 0.5) * min(1.0, max(0.0, (scale - 1.0) / 0.28)))
    half_w = (W * 0.5) / eff_s
    half_h = (H * 0.5) / eff_s
    cx_src = max(half_w + 4.0, min(OW - half_w - 4.0, cx_src - dx / eff_s))
    cy_src = max(half_h + 4.0, min(OH - half_h - 4.0, cy_src - dy / eff_s))

    rad = math.radians(rot_deg)
    ca, sa = math.cos(rad) * eff_s, math.sin(rad) * eff_s
    M = np.array([
        [ca, -sa, W * 0.5 - (ca * cx_src - sa * cy_src)],
        [sa,  ca, H * 0.5 - (sa * cx_src + ca * cy_src)],
    ], dtype=np.float32)
    return cv2.warpAffine(plate_2k, M, (W, H), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT_101)


def render_chunk(args_tuple):
    chunk_idx, shot_list, sd_meta, crf, out_mp4 = args_tuple
    vig_calm = make_vignette_u8(0.11)
    vig_dark = make_vignette_u8(0.18)

    cap_cache = {}
    for sh in shot_list:
        sid = sh["id"]
        if sid in EDITORIAL_CAPTIONS:
            txt, _, _, style = EDITORIAL_CAPTIONS[sid]
            cap_cache[sid] = prebake_editorial_caption(txt, style)

    s18_ov = prebake_s018_leader_lines()
    s19_ov = prebake_s019_leader_lines()
    s46_ov = prebake_s046_tunnel_numerals()

    # Preload S030 & S035 for S001 cold-open subliminal flash-cuts if S001 is in this chunk
    flash_plates = {}
    if any(sh["id"] == "S001" for sh in shot_list):
        flash_plates["S030"] = load_shot_2k("S030")
        flash_plates["S035"] = load_shot_2k("S035")

    cmd = [
        "ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-threads", "1",
        "-f", "rawvideo", "-vcodec", "rawvideo", "-pix_fmt", "bgr24",
        "-s", f"{W}x{H}", "-r", str(FPS), "-i", "pipe:0",
        "-c:v", "libx264", "-preset", "medium", "-tune", "animation", "-crf", str(crf),
        "-pix_fmt", "yuv420p", "-g", "60", str(out_mp4)
    ]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE, creationflags=CNW)

    total_frames = 0
    for sh in shot_list:
        sid = sh["id"]
        snum = int(sid[1:])
        plate_2k = load_shot_2k(sid)
        start_f = int(round(sh["start"] * FPS))
        end_f = int(round(sh["end"] * FPS))
        n_frames = max(1, end_f - start_f)
        dur = float(sh["dur"])
        is_dark = sh["place"] in ("P2", "P4") or sh["stage"] in ("Stage 3", "Stage 4") or snum <= 3
        vig = vig_dark if is_dark else vig_calm

        for fi in range(n_frames):
            local_t = fi / float(FPS)
            scale, dx, dy, rot, fx, fy, ov_pid = compute_camera_v3(sh, local_t, sd_meta)
            src_plate = flash_plates[ov_pid] if (ov_pid and ov_pid in flash_plates) else plate_2k
            frame = warp_2k_to_1080p(src_plate, scale, dx, dy, rot, fx, fy)

            # 1. Act-by-act cinematic color grade
            apply_act_grade(frame, snum)

            # 2. Grounded Cinema VFX (volumetric beams, flickers, stress flow, rain, debris, dust!)
            apply_cinema_vfx(frame, ov_pid or sid, local_t, dur, sd_meta)

            # 3. Special editorial desaturation reveals (S002 paradox & S019 freeze-frame)
            if sid == "S002" and local_t >= 4.35:
                bl = min(1.0, (local_t - 4.35) / 0.22)
                g = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
                frame = cv2.addWeighted(cv2.merge([g, g, g]), 0.55 * bl, frame, 1.0 - 0.55 * bl, 0)
            elif sid == "S019":
                ft0 = float(sd_meta.get("s19_freeze_t0", 3.55))
                if local_t >= ft0:
                    bl = min(1.0, (local_t - ft0) / 0.25)
                    g = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
                    mono = cv2.convertScaleAbs(cv2.merge([g, g, g]), alpha=1.08, beta=-6)
                    frame = cv2.addWeighted(mono, 0.62 * bl, frame, 1.0 - 0.62 * bl, 0)
                    blit_rgba(frame, s19_ov, 0, 0, bl)

            # 4. Clean soft cinematic vignette (ZERO grain, ZERO bloom!)
            frame = cv2.multiply(frame, vig, scale=1.0 / 255.0)

            # 5. Clean 1px editorial overlays (S018 & S046)
            if sid == "S018" and local_t >= 1.1:
                a = min(1.0, (local_t - 1.1) / 0.25) * min(1.0, max(0.0, (dur - local_t) / 0.25))
                blit_rgba(frame, s18_ov, 0, 0, a)
            elif sid == "S046" and local_t >= 1.1:
                a = min(1.0, (local_t - 1.1) / 0.25) * min(1.0, max(0.0, (dur - local_t) / 0.25))
                blit_rgba(frame, s46_ov, 0, 0, a)

            # 6. ONLY the 8 minimal editorial archival captions (ZERO boxes, ZERO burned-in subs!)
            if sid in cap_cache:
                _, st0, hdur, _ = EDITORIAL_CAPTIONS[sid]
                dt = local_t - st0
                tot_vis = hdur + 0.50
                if 0.0 <= dt <= tot_vis:
                    a = min(1.0, dt / 0.25) * min(1.0, (tot_vis - dt) / 0.25)
                    blit_rgba(frame, cap_cache[sid], 0, 925, a)

            # 7. Graceful S059 fade-out
            if sid == "S059" and local_t > dur - 1.8:
                fade = max(0.0, (dur - local_t) / 1.8)
                frame = np.clip(frame.astype(np.float32) * fade, 0, 255).astype(np.uint8)

            proc.stdin.write(frame.tobytes())
            total_frames += 1

    proc.stdin.close()
    rc = proc.wait()
    if rc != 0:
        raise RuntimeError(f"Chunk {chunk_idx} failed rc={rc}")
    return chunk_idx, total_frames, str(out_mp4)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--workers", type=int, default=4)
    ap.add_argument("--crf", type=int, default=23)
    args = ap.parse_args()

    t0 = time.time()
    rt = json.loads((PROJ_DIR / "retime_rebrand01.json").read_text(encoding="utf-8"))
    sd_meta = json.loads((PROJ_DIR / "audio" / "silence_drops.json").read_text(encoding="utf-8"))
    review_dir = PROJ_DIR / "review"
    review_dir.mkdir(parents=True, exist_ok=True)

    shots = rt["shots"]
    n_w = max(1, min(args.workers, 4))
    chunk_sz = math.ceil(len(shots) / n_w)
    temp_dir = PROJ_DIR / "temp_v3"
    temp_dir.mkdir(parents=True, exist_ok=True)

    tasks = []
    for wi in range(n_w):
        sub_shots = shots[wi * chunk_sz:(wi + 1) * chunk_sz]
        if not sub_shots:
            continue
        out_c = temp_dir / f"chunk_v3_{wi}.mp4"
        tasks.append((wi, sub_shots, sd_meta, args.crf, str(out_c)))

    print(f"[RENDER 16:9 V3] Launching {len(tasks)} CPU-safe workers (crf={args.crf}, multi-beat cinema + VFX, ZERO burned-in subs)...", flush=True)
    chunk_files = []
    with ProcessPoolExecutor(max_workers=len(tasks)) as ex:
        for wi, nf, mp4_p in ex.map(render_chunk, tasks):
            print(f"  [Chunk {wi}] Done: {nf} frames -> {Path(mp4_p).name}", flush=True)
            chunk_files.append(mp4_p)

    concat_txt = temp_dir / "concat_list_v3.txt"
    concat_txt.write_text("\n".join(f"file '{p}'" for p in chunk_files), encoding="utf-8")
    video_only = temp_dir / "video_only_v3_1080p.mp4"
    subprocess.run([
        "ffmpeg", "-y", "-hide_banner", "-loglevel", "warning", "-threads", "4",
        "-f", "concat", "-safe", "0", "-i", str(concat_txt),
        "-c", "copy", str(video_only)
    ], check=True, creationflags=CNW)

    # Mux directly with V3 ZERO-HORN Dynamic Thriller Master Audio + embedded B4++ T1_EP01_FINAL.png (NO -shortest!)
    master_wav = PROJ_DIR / "audio" / "master_rebrand01_v3_final.wav"
    final_mp4 = review_dir / "EP_REBRAND01_hotel_new_world_1986_16x9_1080p_30fps.mp4"
    subprocess.run([
        "ffmpeg", "-y", "-hide_banner", "-loglevel", "warning", "-threads", "4",
        "-i", str(video_only), "-i", str(master_wav), "-i", str(THUMB_LOCK),
        "-map", "0:v:0", "-map", "1:a:0", "-map", "2:v:0",
        "-c:v:0", "copy",
        "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2",
        "-c:v:1", "png", "-disposition:v:1", "attached_pic",
        "-movflags", "+faststart", str(final_mp4)
    ], check=True, creationflags=CNW)

    mb = final_mp4.stat().st_size / (1024 * 1024)
    print(f"[RENDER 16:9 V3 DONE] {final_mp4.name} | {mb:.2f} MB | elapsed {(time.time() - t0)/60:.1f} min", flush=True)


if __name__ == "__main__":
    main()
