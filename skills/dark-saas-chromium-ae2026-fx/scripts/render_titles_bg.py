import pathlib
import sys
from concurrent.futures import ThreadPoolExecutor

ROOT = pathlib.Path(r"c:\Users\Refalia\Downloads\Video Motion")
OUT_DIR = ROOT / "pvium_ae_studio" / "kol_dark_v2" / "plates"
sys.path.insert(0, str(ROOT / "pvium_ae_studio" / "kol_dark_v2"))
import render_ui_plates as rp

items = []

# 1. Codex-inspired matte obsidian + restrained bottom radial teal-indigo horizon
items.append(("bg_codex_horizon", 1920, 1080, rp.wrap_html("""
<div style="width:1920px;height:1080px;background:#08090D;position:relative;overflow:hidden;">
  <div style="position:absolute;inset:0;background:radial-gradient(ellipse 68% 48% at 50% 106%, rgba(20,112,130,0.44) 0%, rgba(24,42,88,0.22) 42%, rgba(8,9,13,0) 76%);"></div>
  <div style="position:absolute;inset:0;background:radial-gradient(ellipse 40% 24% at 50% 102%, rgba(45,212,191,0.16) 0%, rgba(8,9,13,0) 70%);"></div>
</div>
""")))

# 2. Restrained crimson tension horizon for Imposter / Chaos acts
items.append(("bg_crimson_tension", 1920, 1080, rp.wrap_html("""
<div style="width:1920px;height:1080px;background:#08090D;position:relative;overflow:hidden;">
  <div style="position:absolute;inset:0;background:radial-gradient(ellipse 66% 46% at 50% 106%, rgba(145,28,44,0.38) 0%, rgba(56,16,28,0.18) 45%, rgba(8,9,13,0) 76%);"></div>
</div>
""")))

# 3. Winning Hunter subtle dark pixel-mosaic checkerboard overlay (transparent RGBA)
blocks = [
    (0,0,0.16),(1,1,0.10),(2,0,0.22),(3,2,0.12),(12,0,0.18),(14,1,0.26),(15,0,0.14),
    (1,6,0.14),(2,7,0.24),(4,8,0.12),(11,7,0.16),(13,6,0.22),(14,8,0.28),(15,7,0.15),
    (0,8,0.20),(6,0,0.10),(9,8,0.14),(13,2,0.12),(5,7,0.11),(10,1,0.13),
]
b_divs = ""
for gx, gy, op in blocks:
    b_divs += f'<div style="position:absolute;left:{gx*120}px;top:{gy*120}px;width:120px;height:120px;background:rgba(20,160,170,{op:.2f});"></div>'
items.append(("fx_pixel_mosaic", 1920, 1080, rp.wrap_html(f"""
<div style="width:1920px;height:1080px;position:relative;overflow:hidden;">{b_divs}</div>
""")))

# 4. Razor-sharp Inter Retina Typography Plates
def title_plate(name, line1, line2, accent_line2=True, red_accent=False):
    if red_accent:
        l2_style = "background:linear-gradient(180deg,#FCA5A5 0%,#EF4444 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;"
    elif accent_line2:
        l2_style = "background:linear-gradient(135deg,#5EEAD4 0%,#14B8A6 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;"
    else:
        l2_style = "color:#94A3B8;font-weight:500;"
    items.append((name, 1600, 380, rp.wrap_html(f"""
    <div style="text-align:center;display:flex;flex-direction:column;align-items:center;gap:14px;">
      <div style="font-size:78px;font-weight:700;letter-spacing:-0.045em;line-height:1.04;background:linear-gradient(180deg,#FFFFFF 0%,#CBD5E1 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;">{line1}</div>
      <div style="font-size:64px;font-weight:600;letter-spacing:-0.035em;line-height:1.1;{l2_style}">{line2}</div>
    </div>
    """)))

title_plate("t01_hook_title", "10 Winners. $2,500.", "Easy, right?", accent_line2=False)
title_plate("t02_until_pay", "Until you actually", "have to pay them.", accent_line2=True, red_accent=True)
title_plate("t03_ai_agents", "Crypto built AI agents", "before fixing a giveaway?", accent_line2=False)
title_plate("t04_stop_chasing", "Stop Chasing 0x Addresses", "in DMs like it's 2019.", accent_line2=True, red_accent=True)
title_plate("t05_pay_handle", "Pay the Handle.", "Not the 0x String.", accent_line2=True)
title_plate("t06_40_seconds", "10 Winners. 40 Seconds.", "Zero DMs Sent.", accent_line2=True)
items.append(("t07_compare_finale", 1600, 320, rp.wrap_html("""
<div style="display:flex;align-items:center;gap:34px;">
  <div style="padding:20px 34px;border-radius:16px;background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.28);font-size:34px;font-weight:600;color:#FCA5A5;letter-spacing:-0.025em;text-decoration:line-through;text-decoration-color:rgba(248,113,113,0.6);">3 Days of DM Traps</div>
  <div class="dim" style="font-size:28px;font-weight:500;">&rarr;</div>
  <div style="padding:20px 34px;border-radius:16px;background:rgba(20,184,166,0.12);border:1px solid rgba(45,212,191,0.38);font-size:34px;font-weight:600;color:#5EEAD4;letter-spacing:-0.025em;">40 Seconds on Pvium P2ID</div>
</div>
""")))

# Render BG plates at 1x (exact 1920x1080), typography plates at 2x
def render_custom(item):
    name, w, h, html = item
    is_bg = name.startswith("bg_") or name.startswith("fx_")
    scale = "1" if is_bg else "2"
    html_file = rp.HTML_DIR / f"{name}.html"
    png_file = OUT_DIR / f"{name}.png"
    html_file.write_text(html, encoding="utf-8")
    import subprocess
    cmd = [
        str(rp.CHROME_EXE),
        "--headless=new",
        "--disable-gpu",
        "--hide-scrollbars",
        "--default-background-color=00000000",
        f"--force-device-scale-factor={scale}",
        f"--window-size={w},{h}",
        f"--screenshot={png_file}",
        html_file.as_uri(),
    ]
    res = subprocess.run(cmd, capture_output=True, text=True, timeout=30)
    if res.returncode != 0 or not png_file.exists():
        raise RuntimeError(f"Failed {name}: {res.stderr}")
    return f"{name}.png ({png_file.stat().st_size // 1024} KB)"

with ThreadPoolExecutor(max_workers=4) as ex:
    for msg in ex.map(render_custom, items):
        print("  OK:", msg)
print("TITLES & BG DONE!")
