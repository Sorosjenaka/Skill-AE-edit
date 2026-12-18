import pathlib
import sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image

ROOT = pathlib.Path(r"c:\Users\Refalia\Downloads\Video Motion")
OUT_DIR = ROOT / "pvium_ae_studio" / "kol_dark_v2" / "plates"
sys.path.insert(0, str(ROOT / "pvium_ae_studio" / "kol_dark_v2"))
import render_ui_plates as rp

BG_STATUE_SRC = pathlib.Path(r"C:\Users\Refalia\.gemini\antigravity\brain\a26bbedd-66df-4043-ac9b-0bb631529cf0\crimson_rite_guardian_bg_1797012761215.jpg")
BG_MIST_SRC = pathlib.Path(r"C:\Users\Refalia\.gemini\antigravity\brain\a26bbedd-66df-4043-ac9b-0bb631529cf0\dark_crimson_theatrical_backdrop_1797012728088.jpg")

# 1. Save exact 1920x1080 photorealistic chiaroscuro backdrops into plates/
for src, dst_name in [(BG_STATUE_SRC, "bg_rite_guardian.png"), (BG_MIST_SRC, "bg_rite_mist_void.png")]:
    im = Image.open(src).convert("RGB").resize((1920, 1080), Image.LANCZOS)
    im.save(OUT_DIR / dst_name, optimize=True)
    print(f"  OK: {dst_name} (1920x1080)")

EXTRA_FONT = "@import url('https://fonts.googleapis.com/css2?family=UnifrakturMaguntia&display=swap');"

items = []

# 2. Monumental Blood-Red Gothic Backdrop Wordmark (Crimson Rite signature!)
items.append(("fx_gothic_wordmark", 1920, 560, rp.wrap_html("""
<div style="width:1920px;height:560px;display:flex;align-items:center;justify-content:center;">
  <div style="font-family:'UnifrakturMaguntia',Georgia,serif;font-size:360px;line-height:1;letter-spacing:0.01em;color:#540909;text-shadow:0 0 90px rgba(180,15,15,0.28);user-select:none;">Pvium</div>
</div>
""", EXTRA_FONT), 1))

# 3. Asymmetric Minimal Editorial Studio Chrome (Crimson Rite top micro-nav & bottom-right frame!)
items.append(("fx_editorial_chrome", 1920, 1080, rp.wrap_html(f"""
<div style="width:1920px;height:1080px;position:relative;pointer-events:none;font-family:'Inter','Segoe UI Variable',sans-serif;">
  <!-- Top Bar -->
  <div style="position:absolute;top:30px;left:46px;right:46px;display:flex;align-items:flex-start;justify-content:space-between;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:rgba(255,255,255,0.62);">
    <div style="display:flex;align-items:center;gap:12px;">
      <img src="{rp.LOGO_B64}" style="height:18px;width:auto;opacity:0.92;"/>
      <div>
        <div style="font-weight:600;color:rgba(255,255,255,0.88);letter-spacing:0.14em;">PVIUM P2ID</div>
        <div class="mono" style="font-size:10px;color:rgba(255,255,255,0.38);margin-top:2px;">UTC+00:00</div>
      </div>
    </div>
    <div style="display:flex;gap:52px;font-size:10px;line-height:1.6;color:rgba(255,255,255,0.44);">
      <div><div>PROTOCOL</div><div>ESCROW (10)</div></div>
      <div><div>OAUTH VAULT</div><div>NON-CUSTODIAL</div></div>
      <div><div>PAY-TO-ID</div><div>ZERO DMS</div></div>
    </div>
    <div style="font-weight:600;color:rgba(255,255,255,0.82);letter-spacing:0.12em;">APP.PVIUM.IO &nearr;</div>
  </div>
  <!-- Bottom Right Minimal Progress Rule & Label (active white fill animated in AE!) -->
  <div style="position:absolute;bottom:34px;right:46px;display:flex;align-items:center;gap:22px;">
    <div style="width:240px;height:1.5px;background:rgba(255,255,255,0.22);"></div>
    <div style="font-size:10px;letter-spacing:0.14em;text-transform:uppercase;color:rgba(255,255,255,0.58);display:flex;align-items:center;gap:10px;">
      <span>PVIUM P2ID</span>
      <span style="font-size:13px;opacity:0.75;">&times;</span>
    </div>
  </div>
</div>
"""), 1))

# 4. Crisp Neo-Grotesque Editorial Title Plates (Crimson Rite sentence-case luxury typography!)
def rite_title(name, kicker, line1, line2, crimson_l2=False, teal_l2=False):
    if crimson_l2:
        l2_css = "color:#FF3B30;text-shadow:0 0 36px rgba(230,23,23,0.45);"
    elif teal_l2:
        l2_css = "color:#5EEAD4;text-shadow:0 0 28px rgba(20,184,166,0.32);"
    else:
        l2_css = "color:rgba(255,255,255,0.72);font-weight:400;"
    items.append((name, 1600, 420, rp.wrap_html(f"""
    <div style="text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px;">
      <div style="font-size:13px;font-weight:500;letter-spacing:0.22em;text-transform:uppercase;color:rgba(255,255,255,0.52);">{kicker}</div>
      <div style="font-size:74px;font-weight:500;letter-spacing:-0.04em;line-height:1.06;color:#FFFFFF;text-shadow:0 12px 42px rgba(0,0,0,0.85);">{line1}</div>
      <div style="font-size:58px;font-weight:500;letter-spacing:-0.03em;line-height:1.12;text-shadow:0 10px 36px rgba(0,0,0,0.85);{l2_css}">{line2}</div>
    </div>
    """), 2))

rite_title("t01_hook_title", "GIVEAWAY POOL · $2,500 USDC", "10 Winners. $2,500.", "Easy, right?")
rite_title("t02_until_pay", "THE 2019 PAYOUT TRAP", "Until you actually", "have to pay them.", crimson_l2=True)
rite_title("t03_ai_agents", "CRYPTO IN 2026", "Crypto built AI agents", "before fixing a giveaway?")
rite_title("t04_stop_chasing", "END THE MANUAL RITUAL", "Stop chasing 0x addresses", "in DMs like it's 2019.", crimson_l2=True)
rite_title("t05_pay_handle", "PVIUM PAY-TO-IDENTITY", "Pay the Handle.", "Not the 0x String.", teal_l2=True)
rite_title("t06_40_seconds", "ON-CHAIN BATCH ESCROW", "10 Winners. 40 Seconds.", "Zero DMs Sent.", teal_l2=True)

items.append(("t07_compare_finale", 1600, 320, rp.wrap_html("""
<div style="display:flex;align-items:center;gap:34px;">
  <div style="padding:18px 34px;border-radius:12px;background:rgba(12,6,8,0.88);border:1px solid rgba(239,68,68,0.38);font-size:32px;font-weight:500;color:#FCA5A5;letter-spacing:-0.02em;text-decoration:line-through;text-decoration-color:rgba(248,113,113,0.7);box-shadow:0 18px 48px rgba(0,0,0,0.75);">3 Days of DM Traps</div>
  <div style="font-size:26px;color:rgba(255,255,255,0.45);">&rarr;</div>
  <div style="padding:18px 34px;border-radius:12px;background:rgba(12,14,16,0.9);border:1px solid rgba(255,255,255,0.22);font-size:32px;font-weight:600;color:#FFFFFF;letter-spacing:-0.02em;box-shadow:0 18px 48px rgba(0,0,0,0.75);">40 Seconds on <span style="color:#5EEAD4;">Pvium P2ID</span></div>
</div>
"""), 2))

# 5. Official Pvium Dark Editorial Finale Lockup (crisp white + official 3-ribbon logo over Crimson Rite studio!)
items.append(("p21_pvium_lockup", 1240, 440, rp.wrap_html(f"""
<div style="display:flex;flex-direction:column;align-items:center;gap:20px;">
  <div style="display:flex;align-items:center;gap:26px;filter:drop-shadow(0 18px 48px rgba(0,0,0,0.9));">
    <img src="{rp.LOGO_B64}" style="height:108px;width:auto;"/>
    <div style="font-size:82px;font-weight:600;letter-spacing:-0.045em;line-height:1;color:#FFFFFF;">
      Pvium <span style="font-weight:400;color:#5EEAD4;">P2ID</span>
    </div>
  </div>
  <div style="font-size:20px;font-weight:400;letter-spacing:0.06em;text-transform:uppercase;color:rgba(255,255,255,0.72);text-shadow:0 8px 28px rgba(0,0,0,0.9);">Pay the Handle. Protect the Pool.</div>
</div>
"""), 2))

def render_item(tup):
    name, w, h, html, scale = tup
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
    for msg in ex.map(render_item, items):
        print("  OK:", msg)
print("CRIMSON RITE EDITORIAL PLATES READY!")
