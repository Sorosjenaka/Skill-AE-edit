import os
import json
import hashlib
import subprocess
from PIL import Image, ImageDraw, ImageFont

mp4 = r"D:\Video Experiment\Video Meme Contest\lumora_dual_27s\deliver\Lumora_DualPolarity_Fusion_27s_16x9_1080p30_MASTER.mp4"
qc_dir = r"D:\Video Experiment\Video Meme Contest\lumora_dual_27s\qc_final"
os.makedirs(qc_dir, exist_ok=True)

h = hashlib.sha256(open(mp4, "rb").read()).hexdigest().upper()
print("SHA256:", h, "SIZE_MB:", round(os.path.getsize(mp4) / 1048576, 3))

fp = json.loads(subprocess.check_output([
    "ffprobe", "-v", "quiet", "-count_frames", "-print_format", "json",
    "-show_format", "-show_streams", mp4
]).decode())
for s in fp["streams"]:
    if s["codec_type"] == "video":
        print(
            "VIDEO:", s["codec_name"], f"{s['width']}x{s['height']}",
            "pix_fmt=", s["pix_fmt"], "range=", s.get("color_range"),
            "fps=", s["r_frame_rate"], "nb_read_frames=", s.get("nb_read_frames"),
            "dur=", s.get("duration")
        )
    elif s["codec_type"] == "audio":
        print("AUDIO:", s["codec_name"], s["sample_rate"], "ch=", s["channels"], "dur=", s.get("duration"))

p_bf = subprocess.run([
    "ffmpeg", "-threads", "4", "-i", mp4,
    "-vf", "blackdetect=d=0.05:pix_th=0.05,freezedetect=n=-60dB:d=0.5",
    "-af", "ebur128=peak=true", "-f", "null", "-"
], capture_output=True, text=True)
blacks = [l.strip() for l in p_bf.stderr.splitlines() if "black_start" in l]
freezes = [l.strip() for l in p_bf.stderr.splitlines() if "freeze_start" in l]
print("BLACKDETECT count:", len(blacks), blacks[:5])
print("FREEZEDETECT count:", len(freezes), freezes[:5])
for l in p_bf.stderr.splitlines()[-15:]:
    if any(k in l for k in ["I:", "LRA:", "Peak:"]):
        print("AUDIO_QC:", l.strip())

# 0.25s frames -> 3 sheets (36 frames each = 108 frames across 0.00..26.75s)
frames_dir = os.path.join(qc_dir, "f025")
os.makedirs(frames_dir, exist_ok=True)
subprocess.run([
    "ffmpeg", "-y", "-threads", "4", "-i", mp4, "-vf", "fps=4,scale=320:180", "-q:v", "3",
    os.path.join(frames_dir, "f_%04d.jpg")
], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)

imgs = sorted([os.path.join(frames_dir, f) for f in os.listdir(frames_dir) if f.endswith(".jpg")])
print("Extracted 0.25s frames:", len(imgs))
try:
    font = ImageFont.truetype(r"C:\Windows\Fonts\segoeuib.ttf", 13)
except Exception:
    font = ImageFont.load_default()

per_sheet = 36
for si in range(0, len(imgs), per_sheet):
    chunk = imgs[si : si + per_sheet]
    sheet = Image.new("RGB", (320 * 6, 180 * 6), (10, 10, 12))
    draw = ImageDraw.Draw(sheet)
    for idx, pth in enumerate(chunk):
        r, c = divmod(idx, 6)
        sheet.paste(Image.open(pth), (c * 320, r * 180))
        t_sec = (si + idx) * 0.25
        draw.rectangle([c * 320 + 4, r * 180 + 4, c * 320 + 66, r * 180 + 22], fill=(8, 8, 10))
        draw.text((c * 320 + 8, r * 180 + 6), f"{t_sec:5.2f}s", fill=(110, 255, 214), font=font)
    out_s = os.path.join(qc_dir, f"qc_025s_sheet_{si // per_sheet + 1:02d}.jpg")
    sheet.save(out_s, quality=90)
    print("SAVED:", out_s)

# Dense 0.10s transition strips
for name, ss, dur in [
    ("trans_morph", 10.1, 1.6),
    ("trans_polarity", 12.2, 1.6),
    ("trans_shimmer", 16.1, 1.6),
    ("trans_outro", 24.0, 1.6),
]:
    td = os.path.join(qc_dir, name)
    os.makedirs(td, exist_ok=True)
    subprocess.run([
        "ffmpeg", "-y", "-threads", "4", "-ss", str(ss), "-t", str(dur), "-i", mp4,
        "-vf", "fps=10,scale=320:180", "-q:v", "3", os.path.join(td, "t_%03d.jpg")
    ], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
    timgs = sorted([os.path.join(td, f) for f in os.listdir(td) if f.endswith(".jpg")])[:16]
    sheet = Image.new("RGB", (320 * 4, 180 * 4), (10, 10, 12))
    draw = ImageDraw.Draw(sheet)
    for idx, pth in enumerate(timgs):
        r, c = divmod(idx, 4)
        sheet.paste(Image.open(pth), (c * 320, r * 180))
        t_sec = ss + idx * 0.10
        draw.rectangle([c * 320 + 4, r * 180 + 4, c * 320 + 66, r * 180 + 22], fill=(8, 8, 10))
        draw.text((c * 320 + 8, r * 180 + 6), f"{t_sec:5.2f}s", fill=(110, 255, 214), font=font)
    out_t = os.path.join(qc_dir, f"qc_010s_{name}.jpg")
    sheet.save(out_t, quality=90)
    print("SAVED:", out_t)
