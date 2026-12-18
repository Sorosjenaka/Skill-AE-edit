import base64
import pathlib
import sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageDraw

ROOT = pathlib.Path(r"c:\Users\Refalia\Downloads\Video Motion")
OUT_DIR = ROOT / "pvium_ae_studio" / "kol_dark_v2" / "plates"
PFP_DIR = ROOT / "pvium_ae_studio" / "kol_dark_v2" / "pfps"
PFP_DIR.mkdir(parents=True, exist_ok=True)

GRID1 = pathlib.Path(r"C:\Users\Refalia\.gemini\antigravity\brain\a26bbedd-66df-4043-ac9b-0bb631529cf0\ct_pfp_grid_2x2_1797012426642.jpg")
GRID2 = pathlib.Path(r"C:\Users\Refalia\.gemini\antigravity\brain\a26bbedd-66df-4043-ac9b-0bb631529cf0\ct_anime_nft_pfp_2x2_grid_1797012434368.jpg")

sys.path.insert(0, str(ROOT / "pvium_ae_studio" / "kol_dark_v2"))
import render_ui_plates as rp

# 1. Slice both 2x2 grids cleanly (with 6px safe inset margin so 0% quadrant bleed!)
def slice_grid(grid_path: pathlib.Path, names):
    im = Image.open(grid_path).convert("RGB")
    w, h = im.size
    hw, hh = w // 2, h // 2
    pad = 6
    boxes = [
        (pad, pad, hw - pad, hh - pad),
        (hw + pad, pad, w - pad, hh - pad),
        (pad, hh + pad, hw - pad, h - pad),
        (hw + pad, hh + pad, w - pad, h - pad),
    ]
    out = {}
    for name, box in zip(names, boxes):
        crop = im.crop(box).resize((256, 256), Image.LANCZOS)
        fp = PFP_DIR / f"{name}.png"
        crop.save(fp, optimize=True)
        out[name] = "data:image/png;base64," + base64.b64encode(fp.read_bytes()).decode("ascii")
    return out

PFPS = {}
PFPS.update(slice_grid(GRID1, ["devon", "chloe", "imposter", "tomas"]))
PFPS.update(slice_grid(GRID2, ["soren", "hana", "milo", "mecha"]))

# Map all 10 V2 winners to distinct CT Anime & NFT PFPs
WINNER_PFP = {
    "@chloe_builds":   "chloe",
    "tomas.gg":        "tomas",
    "@soren_fx":       "soren",
    "@hana_ui":        "hana",
    "milo#804":        "milo",
    "@vince_0x":       "mecha",
    "elena.dev":       "hana",
    "@kenji_art":      "soren",
    "@sleepy_raf":     "tomas",
    "@airdrop_farm88": "mecha",
}

def pfp_img(key: str, size: int = 44, ring: str = "rgba(255,255,255,0.16)", radius: str = "50%") -> str:
    return f'<img src="{PFPS[key]}" style="width:{size}px;height:{size}px;border-radius:{radius};object-fit:cover;border:1.5px solid {ring};flex-shrink:0;display:block;box-shadow:0 4px 12px rgba(0,0,0,0.45);"/>'

# 2. 100% OFFICIAL BRAND APP ICONS (FIXED DISCORD CLYDE WITH BOTH EYES CUT OUT!)
def app_icon(pk: str, size: int = 44) -> str:
    r = max(6, int(size * 0.26))
    inner = int(size * 0.56)
    if pk == "x":
        return f'''<div style="width:{size}px;height:{size}px;border-radius:{r}px;background:#000000;border:1px solid rgba(255,255,255,0.22);display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;box-shadow:0 4px 12px rgba(0,0,0,0.45);">
          <svg viewBox="0 0 24 24" width="{inner}" height="{inner}" fill="#FFFFFF"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
        </div>'''
    if pk == "dc":
        # OFFICIAL DISCORD PRESS-KIT CLYDE WITH BOTH BLURPLE EYES CUT OUT (evenodd safe!)
        w_svg = int(size * 0.64)
        h_svg = int(w_svg * 96.36 / 127.14)
        return f'''<div style="width:{size}px;height:{size}px;border-radius:{r}px;background:#5865F2;border:1px solid rgba(255,255,255,0.16);display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;box-shadow:0 4px 14px rgba(88,101,242,0.35);">
          <svg viewBox="0 0 127.14 96.36" width="{w_svg}" height="{h_svg}" fill="#FFFFFF">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21h0A105.73,105.73,0,0,0,32.71,96.36,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1A105.25,105.25,0,0,0,126.6,80.22h0C129.24,52.84,122.09,29.11,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,46,53.89,53,48.84,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.25,60,73.25,53s5-12.74,11.44-12.74S96.23,46,96.12,53,91.08,65.69,84.69,65.69Z"/>
          </svg>
        </div>'''
    if pk == "tg":
        return f'''<div style="width:{size}px;height:{size}px;border-radius:{r}px;background:linear-gradient(180deg,#2AABEE 0%,#229ED9 100%);border:1px solid rgba(255,255,255,0.18);display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;box-shadow:0 4px 14px rgba(42,171,238,0.34);">
          <svg viewBox="0 0 24 24" width="{int(size*0.58)}" height="{int(size*0.58)}" fill="#FFFFFF"><path d="M20.665 3.717l-17.73 6.837c-1.21.486-1.203 1.161-.222 1.462l4.552 1.42 10.532-6.645c.498-.303.953-.14.579.192l-8.533 7.701h-.002l.002.001-.314 4.692c.46 0 .663-.211.921-.46l2.211-2.15 4.599 3.397c.848.467 1.457.227 1.668-.785l3.019-14.228c.309-1.239-.473-1.8-1.282-1.434z"/></svg>
        </div>'''
    if pk == "gh":
        return f'''<div style="width:{size}px;height:{size}px;border-radius:{r}px;background:#24292F;border:1px solid rgba(255,255,255,0.20);display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;box-shadow:0 4px 12px rgba(0,0,0,0.5);">
          <svg viewBox="0 0 24 24" width="{int(size*0.62)}" height="{int(size*0.62)}" fill="#FFFFFF"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
        </div>'''
    return ""

updates = []

# A. Fixed Discord Identity Pill (official Clyde with eyes!)
updates.append(("p08_pill_dc", 560, 220, rp.wrap_html(f"""
<div style="width:348px;padding:18px 22px;border-radius:16px;display:flex;align-items:center;gap:15px;background:linear-gradient(180deg,#181A21 0%,#101218 100%);border:1px solid rgba(88,101,242,0.34);box-shadow:inset 0 1px 0 rgba(255,255,255,0.09), 0 20px 48px rgba(0,0,0,0.62);">
  {app_icon("dc", 46)}
  <div>
    <div style="font-size:15.5px;font-weight:600;letter-spacing:-0.015em;color:#F8FAFC;">Discord</div>
    <div class="mono" style="font-size:13.5px;color:#9CA3AF;margin-top:3px;">tomas.gg</div>
  </div>
</div>
""")))

# B. Pool Hero Card with Devon's real CT Anime PFP
updates.append(("p01_pool_hero", 1120, 320, rp.wrap_html(f"""
<div class="card" style="width:1040px;padding:34px 42px;display:flex;align-items:center;justify-content:space-between;">
  <div>
    <div style="display:flex;align-items:center;gap:14px;margin-bottom:14px;">
      {pfp_img("devon", 48, "rgba(45,212,191,0.45)")}
      <div>
        <div style="font-size:15.5px;font-weight:600;letter-spacing:-0.01em;display:flex;align-items:center;gap:8px;">
          Devon <span class="mono muted" style="font-weight:400;font-size:13px;">@devon_trades</span>
          <span class="pill pill-neutral" style="padding:3px 9px;font-size:11px;display:inline-flex;align-items:center;gap:5px;">{app_icon("x", 16)} Giveaway Host</span>
        </div>
        <div class="dim" style="font-size:12px;margin-top:2px;">Community Reward Pool &middot; 10 Winners Selected</div>
      </div>
    </div>
    <div class="tabnum" style="font-size:58px;font-weight:700;letter-spacing:-0.04em;line-height:1.05;background:linear-gradient(180deg,#FFFFFF 0%,#A1A9B8 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;">
      $2,500 <span style="font-size:26px;font-weight:500;letter-spacing:-0.02em;-webkit-text-fill-color:#64748B;">USDC</span>
    </div>
  </div>
  <div style="text-align:right;display:flex;flex-direction:column;align-items:flex-end;gap:12px;">
    <span class="pill pill-neutral" style="font-size:13px;padding:7px 14px;color:#F8FAFC;">10 Winners &times; $250</span>
    <div class="mono muted" style="font-size:13px;">0 / 10 Addresses Collected</div>
    <div style="width:220px;height:6px;border-radius:99px;background:rgba(255,255,255,0.07);overflow:hidden;">
      <div style="width:8%;height:100%;background:#FFFFFF;border-radius:99px;"></div>
    </div>
  </div>
</div>
""")))

# C. 5 Fanned 3D Winner Cards with Real CT Anime & NFT PFPs + official X / Discord Clyde badges!
card_winners = [
    ("@chloe_builds", "X", "x", "chloe", "Winner #01"),
    ("tomas.gg", "Discord", "dc", "tomas", "Winner #02"),
    ("@soren_fx", "X", "x", "soren", "Winner #03"),
    ("@hana_ui", "X", "x", "hana", "Winner #04"),
    ("milo#804", "Discord", "dc", "milo", "Winner #05"),
]
for idx, (handle, plat, pk, pfpk, rank) in enumerate(card_winners, 1):
    updates.append((f"p02_winner_card_{idx}", 480, 260, rp.wrap_html(f"""
    <div class="card" style="width:420px;padding:24px 26px;border-radius:18px;position:relative;overflow:hidden;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;">
        <span class="mono dim" style="font-size:11px;text-transform:uppercase;letter-spacing:0.08em;">{rank}</span>
        <span class="pill pill-neutral" style="padding:4px 10px 4px 5px;font-size:11px;gap:6px;">{app_icon(pk, 18)} {plat}</span>
      </div>
      <div style="display:flex;align-items:center;gap:14px;margin-bottom:20px;">
        {pfp_img(pfpk, 50, "rgba(255,255,255,0.18)")}
        <div>
          <div style="font-size:19px;font-weight:600;letter-spacing:-0.02em;color:#F8FAFC;">{handle}</div>
          <div class="muted" style="font-size:12px;margin-top:2px;">Verified Social Entry</div>
        </div>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;padding-top:14px;border-top:1px solid rgba(255,255,255,0.06);">
        <span class="muted" style="font-size:12px;">Allocation</span>
        <span class="mono" style="font-size:16px;font-weight:600;color:#F8FAFC;">$250.00 <span class="dim" style="font-size:12px;">USDC</span></span>
      </div>
    </div>
    """)))

# D. Dark DM Inbox with real CT PFPs + Official Discord Clyde badge
rows_html = ""
for i, (h, plat, pk, amt, st, cls) in enumerate(rp.WINNERS[:7]):
    badge = f'<span class="pill pill-red" style="padding:3px 9px;font-size:11px;">{st}</span>' if cls == "err" else (
        f'<span class="pill pill-amber" style="padding:3px 9px;font-size:11px;">{st}</span>' if cls == "warn" else
        f'<span class="pill pill-neutral" style="padding:3px 9px;font-size:11px;">{st}</span>'
    )
    active = "background:rgba(255,255,255,0.05);" if i == 1 else ""
    rows_html += f"""
    <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 14px;border-radius:10px;{active}">
      <div style="display:flex;align-items:center;gap:11px;">
        {pfp_img(WINNER_PFP[h], 30)}
        <span style="font-size:14px;font-weight:500;">{h}</span>
      </div>
      {badge}
    </div>"""
updates.append(("p03_dm_inbox_closed", 1520, 860, rp.wrap_html(f"""
<div class="card" style="width:1440px;height:790px;display:flex;flex-direction:column;overflow:hidden;border-radius:22px;">
  <div style="height:56px;padding:0 24px;border-bottom:1px solid rgba(255,255,255,0.07);display:flex;align-items:center;justify-content:space-between;background:rgba(255,255,255,0.015);">
    <div style="display:flex;align-items:center;gap:10px;">
      <span style="width:10px;height:10px;border-radius:50%;background:#333845;"></span>
      <span style="width:10px;height:10px;border-radius:50%;background:#333845;"></span>
      <span style="width:10px;height:10px;border-radius:50%;background:#333845;"></span>
      <span class="mono dim" style="font-size:12px;margin-left:12px;">messages / giveaway-payouts-2019</span>
    </div>
    <div style="display:flex;align-items:center;gap:10px;">
      <span class="pill pill-red">5 / 10 DMs Closed</span>
      <span class="pill pill-neutral" style="padding:4px 12px 4px 5px;gap:7px;">{pfp_img("devon", 22)} @devon_trades</span>
    </div>
  </div>
  <div style="flex:1;display:grid;grid-template-columns:420px 1fr;">
    <div style="border-right:1px solid rgba(255,255,255,0.07);padding:18px 16px;display:flex;flex-direction:column;gap:4px;">
      <div class="mono dim" style="font-size:11px;letter-spacing:0.08em;text-transform:uppercase;padding:4px 14px 12px;">Winner Queue (10)</div>
      {rows_html}
    </div>
    <div style="padding:36px 44px;display:flex;flex-direction:column;justify-content:space-between;background:radial-gradient(ellipse at 50% 100%, rgba(239,68,68,0.06), transparent 65%);">
      <div>
        <div style="display:flex;align-items:center;justify-content:space-between;padding-bottom:20px;border-bottom:1px solid rgba(255,255,255,0.07);">
          <div style="display:flex;align-items:center;gap:14px;">
            {pfp_img("tomas", 46, "rgba(88,101,242,0.55)")}
            <div>
              <div style="font-size:20px;font-weight:600;letter-spacing:-0.02em;display:flex;align-items:center;gap:8px;">tomas.gg {app_icon("dc", 22)}</div>
              <div class="muted" style="font-size:13px;margin-top:2px;">Manual Wallet Collection &middot; Attempt #2</div>
            </div>
          </div>
          <span class="pill pill-red">{rp.SVG_ALERT} Cannot Message User</span>
        </div>
        <div style="margin-top:34px;display:flex;flex-direction:column;gap:18px;">
          <div style="align-self:flex-end;max-width:640px;background:#1A1D26;border:1px solid rgba(255,255,255,0.08);border-radius:16px 16px 4px 16px;padding:18px 22px;">
            <div style="font-size:16px;line-height:1.5;color:#E2E8F0;">Congrats! You won $250 USDC in the community giveaway. Please drop your EVM 0x address and I'll send it over.</div>
            <div class="mono dim" style="font-size:11px;margin-top:10px;text-align:right;">Failed to deliver &middot; Recipient accepts DMs from verified mutuals only</div>
          </div>
          <div style="background:rgba(239,68,68,0.07);border:1px solid rgba(239,68,68,0.22);border-radius:12px;padding:14px 18px;display:flex;align-items:center;gap:12px;color:#FCA5A5;font-size:14px;">
            {rp.SVG_ALERT} <span>5 of 10 winners have closed DMs or message requests filtered. Manual copy-paste stalled.</span>
          </div>
        </div>
      </div>
      <div style="background:#14161D;border:1px solid rgba(255,255,255,0.09);border-radius:14px;padding:18px 22px;display:flex;align-items:center;justify-content:space-between;">
        <span class="muted" style="font-size:15px;">Congrats! Drop your 0x address...<span style="display:inline-block;width:2px;height:18px;background:#F8FAFC;vertical-align:middle;margin-left:4px;"></span></span>
        <span class="pill pill-neutral" style="opacity:0.6;">Send DM</span>
      </div>
    </div>
  </div>
</div>
""")))

# E. Imposter DM Card with Imposter's Real Red-Eyed Hooded Anime PFP!
updates.append(("p04_imposter_dm", 1180, 460, rp.wrap_html(f"""
<div class="card" style="width:1100px;padding:34px 38px;border-color:rgba(239,68,68,0.28);background:linear-gradient(180deg,rgba(26,18,22,0.98) 0%,rgba(14,13,18,0.99) 100%);">
  <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px;">
    <div style="display:flex;align-items:center;gap:15px;">
      {pfp_img("imposter", 54, "rgba(239,68,68,0.65)")}
      <div>
        <div style="font-size:18px;font-weight:600;display:flex;align-items:center;gap:10px;">
          Chloe <span class="mono" style="color:#FCA5A5;font-size:15px;">@chlo3_builds_hq</span>
        </div>
        <div class="dim" style="font-size:12px;margin-top:2px;">Incoming DM Request &middot; Just now</div>
      </div>
    </div>
    <span class="pill pill-red">{rp.SVG_ALERT} Unverified Lookalike</span>
  </div>
  <div style="background:rgba(255,255,255,0.035);border:1px solid rgba(255,255,255,0.07);border-radius:14px;padding:22px 26px;font-size:21px;line-height:1.45;color:#F1F5F9;">
    "Hey Devon! Huge thanks for picking me &mdash; shoot my $250 to this wallet quick before my flight?"
  </div>
  <div style="margin-top:18px;display:flex;align-items:center;justify-content:space-between;">
    <span class="mono" style="font-size:15px;color:#94A3B8;background:rgba(0,0,0,0.35);padding:10px 16px;border-radius:10px;border:1px solid rgba(255,255,255,0.07);">0x71C94bE2a8F031D5e8421B7c92a4F</span>
    <span class="pill pill-red" style="font-size:13px;padding:8px 16px;">Urgency Pressure Trap</span>
  </div>
</div>
""")))

# F. Spoof Diff Macro Card with Real Chloe PFP vs Imposter PFP
updates.append(("p05_spoof_diff_macro", 1280, 480, rp.wrap_html(f"""
<div class="card" style="width:1200px;padding:36px 42px;border-radius:22px;">
  <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:28px;">
    <span class="mono dim" style="font-size:12px;letter-spacing:0.1em;text-transform:uppercase;">Identity Spoofing Audit</span>
    <span class="pill pill-red">{rp.SVG_ALERT} Character Substitution Detected</span>
  </div>
  <div style="display:flex;flex-direction:column;gap:18px;">
    <div style="display:flex;align-items:center;justify-content:space-between;padding:20px 26px;border-radius:14px;background:rgba(20,184,166,0.06);border:1px solid rgba(45,212,191,0.22);">
      <div style="display:flex;align-items:center;gap:20px;">
        {pfp_img("chloe", 58, "rgba(45,212,191,0.5)")}
        <div>
          <div class="mono" style="font-size:11px;color:#5EEAD4;letter-spacing:0.08em;margin-bottom:4px;">REAL WINNER ON X</div>
          <div class="mono" style="font-size:36px;font-weight:600;letter-spacing:-0.02em;">@chlo<span style="color:#2DD4BF;">e</span>_builds</div>
        </div>
      </div>
      <span class="pill pill-teal" style="font-size:13px;padding:8px 14px;">{rp.SVG_CHECK} Legitimate Winner</span>
    </div>
    <div style="display:flex;align-items:center;justify-content:space-between;padding:20px 26px;border-radius:14px;background:rgba(239,68,68,0.07);border:1px solid rgba(239,68,68,0.3);">
      <div style="display:flex;align-items:center;gap:20px;">
        {pfp_img("imposter", 58, "rgba(239,68,68,0.65)")}
        <div>
          <div class="mono" style="font-size:11px;color:#FCA5A5;letter-spacing:0.08em;margin-bottom:4px;">FAKE IMPOSTER DM</div>
          <div class="mono" style="font-size:36px;font-weight:600;letter-spacing:-0.02em;">@chlo<span style="background:rgba(239,68,68,0.28);color:#FCA5A5;padding:0 8px;border-radius:8px;border:1px solid rgba(248,113,113,0.5);">3</span>_builds<span style="background:rgba(239,68,68,0.28);color:#FCA5A5;padding:0 8px;border-radius:8px;border:1px solid rgba(248,113,113,0.5);margin-left:4px;">_hq</span></div>
        </div>
      </div>
      <span class="pill pill-red" style="font-size:13px;padding:8px 14px;">{rp.SVG_ALERT} Spoof Account</span>
    </div>
  </div>
</div>
""")))

# G. Hostile X Thread with Real CT NFT PFPs!
updates.append(("p07_hostile_thread", 1120, 420, rp.wrap_html(f"""
<div class="card" style="width:1040px;padding:34px 38px;border-color:rgba(239,68,68,0.22);">
  <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:22px;">
    <span class="mono" style="font-size:12px;color:#FCA5A5;letter-spacing:0.08em;">72 HOURS AFTER WINNER ANNOUNCEMENT</span>
    <span class="pill pill-red">Reputation Damage</span>
  </div>
  <div style="display:flex;flex-direction:column;gap:14px;">
    <div style="background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.07);border-radius:14px;padding:18px 22px;display:flex;gap:14px;align-items:flex-start;">
      {pfp_img("mecha", 42)}
      <div style="flex:1;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
          <span style="font-weight:600;font-size:15px;">@0x_threadwatch <span class="dim" style="font-weight:400;">&middot; 14m</span></span>
          <span class="dim mono" style="font-size:12px;">248 likes &middot; 41 reposts</span>
        </div>
        <div style="font-size:19px;color:#F1F5F9;">"Three days later and still no payout on-chain? Fake engagement farm. Calling this a rug."</div>
      </div>
    </div>
    <div style="background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.06);border-radius:14px;padding:14px 22px;display:flex;align-items:center;justify-content:space-between;">
      <div style="display:flex;align-items:center;gap:12px;">
        {pfp_img("milo", 30)}
        <span style="font-size:15px;color:#94A3B8;"><strong style="color:#E2E8F0;">@degen_scout:</strong> "Still waiting on tx hash... unfollowed."</span>
      </div>
      <span class="mono dim" style="font-size:12px;">19 replies</span>
    </div>
  </div>
</div>
""")))

# H. Full Pvium P2ID Batch Dashboard (Ready & Funded) with Real CT PFPs + Fixed Discord Clyde!
def build_real_dashboard(mode: str):
    rows = ""
    for idx, (h, plat, pk, amt, _, _) in enumerate(rp.WINNERS, 1):
        if mode == "funded":
            st = f'<span class="pill pill-teal" style="padding:3px 10px;font-size:11px;">{rp.SVG_CHECK} Escrowed</span>'
        else:
            st = '<span class="pill pill-neutral" style="padding:3px 10px;font-size:11px;">Ready &middot; OAuth Bound</span>'
        rows += f"""
        <div style="display:grid;grid-template-columns:44px 1fr 140px 120px 180px;align-items:center;padding:8px 18px;border-bottom:1px solid rgba(255,255,255,0.045);font-size:13.5px;">
          <span class="mono dim">{idx:02d}</span>
          <span style="display:flex;align-items:center;gap:10px;font-weight:500;color:#F1F5F9;">{pfp_img(WINNER_PFP[h], 26)} {h}</span>
          <span style="display:flex;align-items:center;gap:8px;font-size:12.5px;color:#CBD5E1;">{app_icon(pk, 22)} {plat}</span>
          <span class="mono" style="font-weight:500;">{amt}</span>
          <div style="text-align:right;">{st}</div>
        </div>"""
    cta_bg = "linear-gradient(135deg,#0D9488,#14B8A6)" if mode == "ready" else "rgba(20,184,166,0.14)"
    cta_color = "#041614" if mode == "ready" else "#5EEAD4"
    cta_text = "Sign &amp; Lock $2,500 Batch" if mode == "ready" else "10 Winners Funded &middot; 40s &middot; 0 DMs"
    header_badge = '<span class="pill pill-neutral" style="color:#E2E8F0;">Refundable Smart Escrow &middot; 7d</span>' if mode == "ready" else '<span class="pill pill-teal">LIVE ON-CHAIN &middot; NON-CUSTODIAL</span>'
    return rp.wrap_html(f"""
    <div class="card" style="width:1540px;height:860px;border-radius:22px;display:grid;grid-template-columns:250px 1fr;overflow:hidden;">
      <div style="background:#0B0C10;border-right:1px solid rgba(255,255,255,0.07);padding:24px 18px;display:flex;flex-direction:column;justify-content:space-between;">
        <div>
          <div style="display:flex;align-items:center;gap:11px;padding:4px 10px 26px;">
            <img src="{rp.LOGO_B64}" style="height:28px;width:auto;display:block;"/>
            <span style="font-size:17px;font-weight:700;letter-spacing:-0.02em;">Pvium <span style="color:#2DD4BF;font-weight:500;">P2ID</span></span>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;font-size:13.5px;">
            <div style="padding:10px 12px;border-radius:10px;color:#8A93A2;">Overview</div>
            <div style="padding:10px 12px;border-radius:10px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);color:#F8FAFC;font-weight:500;">Batch Payouts</div>
            <div style="padding:10px 12px;border-radius:10px;color:#8A93A2;">Smart Escrow</div>
            <div style="padding:10px 12px;border-radius:10px;color:#8A93A2;">OAuth Registry</div>
            <div style="padding:10px 12px;border-radius:10px;color:#8A93A2;">Auto-Refunds</div>
          </div>
        </div>
        <div style="padding:14px;border-radius:12px;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.06);display:flex;align-items:center;gap:11px;">
          {pfp_img("devon", 34, "rgba(45,212,191,0.4)")}
          <div>
            <div style="font-size:13px;font-weight:600;">@devon_trades</div>
            <div class="mono dim" style="font-size:11px;margin-top:2px;">0x4A1c...89E2</div>
          </div>
        </div>
      </div>
      <div style="padding:26px 32px;display:flex;flex-direction:column;justify-content:space-between;background:radial-gradient(ellipse at 70% 0%, rgba(255,255,255,0.025), transparent 55%);">
        <div>
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:18px;">
            <div>
              <div style="font-size:22px;font-weight:600;letter-spacing:-0.025em;">10-Winner Community Giveaway</div>
              <div class="muted" style="font-size:13px;margin-top:3px;">Pay verified social handles directly &mdash; zero 0x address collection required</div>
            </div>
            {header_badge}
          </div>
          <div style="border:1px solid rgba(255,255,255,0.075);border-radius:14px;overflow:hidden;background:rgba(10,12,16,0.65);">
            <div style="display:grid;grid-template-columns:44px 1fr 140px 120px 180px;padding:10px 18px;border-bottom:1px solid rgba(255,255,255,0.07);font-size:11px;text-transform:uppercase;letter-spacing:0.08em;color:#64748B;background:rgba(255,255,255,0.02);">
              <span>#</span><span>Recipient Handle</span><span>Platform</span><span>Amount</span><span style="text-align:right;">Verification</span>
            </div>
            {rows}
          </div>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;padding-top:16px;border-top:1px solid rgba(255,255,255,0.07);">
          <div style="display:flex;align-items:center;gap:28px;">
            <div><div class="dim" style="font-size:11px;text-transform:uppercase;letter-spacing:0.06em;">Total Pool</div><div class="mono" style="font-size:22px;font-weight:700;">$2,500.00 USDC</div></div>
            <div><div class="dim" style="font-size:11px;text-transform:uppercase;letter-spacing:0.06em;">Claim Window</div><div style="font-size:16px;font-weight:600;color:#F8FAFC;">7 Days &middot; Auto-Refund</div></div>
            <div><div class="dim" style="font-size:11px;text-transform:uppercase;letter-spacing:0.06em;">Custody</div><div style="font-size:16px;font-weight:600;">Non-Custodial</div></div>
          </div>
          <div style="padding:14px 26px;border-radius:12px;background:{cta_bg};color:{cta_color};font-size:15px;font-weight:700;letter-spacing:-0.01em;border:1px solid rgba(45,212,191,0.35);">{cta_text}</div>
        </div>
      </div>
    </div>
    """)

updates.append(("p09_dashboard_ready", 1620, 920, build_real_dashboard("ready")))
updates.append(("p09_dashboard_funded", 1620, 920, build_real_dashboard("funded")))

# I. OAuth Imposter Try & Blocked with Real Chloe vs Imposter PFPs!
updates.append(("p12_oauth_imposter_try", 1080, 520, rp.wrap_html(f"""
<div class="card" style="width:1000px;padding:38px 42px;border-radius:22px;">
  <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:26px;">
    <div style="display:flex;align-items:center;gap:10px;"><img src="{rp.LOGO_B64}" style="height:24px;"/><span style="font-weight:600;">Pvium Claim Gate</span></div>
    <span class="pill pill-amber">Verifying X OAuth Token...</span>
  </div>
  <div style="font-size:26px;font-weight:600;letter-spacing:-0.02em;margin-bottom:22px;">Claiming Slice #01 &middot; $250.00 USDC</div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
    <div style="background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.07);border-radius:14px;padding:20px;display:flex;align-items:center;gap:14px;">
      {pfp_img("chloe", 48, "rgba(45,212,191,0.45)")}
      <div>
        <div class="dim mono" style="font-size:11px;">REQUIRED HANDLE</div>
        <div class="mono" style="font-size:22px;font-weight:600;margin-top:4px;">@chloe_builds</div>
      </div>
    </div>
    <div style="background:rgba(245,158,11,0.06);border:1px solid rgba(245,158,11,0.25);border-radius:14px;padding:20px;display:flex;align-items:center;gap:14px;">
      {pfp_img("imposter", 48, "rgba(239,68,68,0.65)")}
      <div>
        <div class="mono" style="font-size:11px;color:#FCD34D;">ATTEMPTING SIGN-IN</div>
        <div class="mono" style="font-size:22px;font-weight:600;margin-top:4px;color:#FDE68A;">@chlo3_builds_hq</div>
      </div>
    </div>
  </div>
</div>
""")))

updates.append(("p12_oauth_imposter_blocked", 1080, 540, rp.wrap_html(f"""
<div class="card" style="width:1000px;padding:38px 42px;border-radius:22px;border-color:rgba(239,68,68,0.45);background:linear-gradient(180deg,rgba(32,14,18,0.98),rgba(14,11,16,0.99));">
  <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px;">
    <span class="pill pill-red" style="font-size:13px;padding:7px 14px;">{rp.SVG_LOCK} ACCESS DENIED &middot; OAUTH MISMATCH</span>
    <span class="mono dim" style="font-size:12px;">ERR_HANDLE_HASH_DIFF</span>
  </div>
  <div style="display:flex;align-items:center;gap:18px;margin-bottom:14px;">
    {pfp_img("imposter", 56, "rgba(239,68,68,0.7)")}
    <div>
      <div style="font-size:32px;font-weight:700;letter-spacing:-0.03em;color:#FCA5A5;">Imposter Blocked Instantly.</div>
      <div class="muted" style="font-size:15px;margin-top:4px;">Cryptographic OAuth binds this $250 slice strictly to verified <span class="mono" style="color:#F8FAFC;">@chloe_builds</span>.</div>
    </div>
  </div>
  <div style="display:flex;align-items:center;justify-content:space-between;background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.3);border-radius:12px;padding:16px 22px;margin-top:18px;">
    <span class="mono" style="font-size:16px;color:#FCA5A5;">Presented: @chlo3_builds_hq &ne; @chloe_builds</span>
    <span class="pill pill-teal">$250 Safe in Vault</span>
  </div>
</div>
""")))

# J. Chloe OAuth & Settled Receipt with Chloe's Real Anime PFP!
updates.append(("p13_chloe_oauth", 1080, 500, rp.wrap_html(f"""
<div class="card" style="width:1000px;padding:38px 42px;border-radius:22px;">
  <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px;">
    <div style="display:flex;align-items:center;gap:10px;"><img src="{rp.LOGO_B64}" style="height:24px;"/><span style="font-weight:600;">Pvium P2ID Claim</span></div>
    <span class="pill pill-teal" style="font-size:13px;padding:7px 14px;">{rp.SVG_CHECK} X OAuth Verified</span>
  </div>
  <div style="display:flex;align-items:center;justify-content:space-between;padding:24px 28px;border-radius:16px;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.08);margin-bottom:24px;">
    <div style="display:flex;align-items:center;gap:16px;">
      {pfp_img("chloe", 56, "rgba(45,212,191,0.5)")}
      <div>
        <div class="dim" style="font-size:12px;display:flex;align-items:center;gap:6px;">VERIFIED RECIPIENT {app_icon("x", 16)}</div>
        <div class="mono" style="font-size:30px;font-weight:700;margin-top:2px;">@chloe_builds</div>
      </div>
    </div>
    <div style="text-align:right;">
      <div class="dim" style="font-size:12px;">READY TO CLAIM</div>
      <div class="tabnum" style="font-size:36px;font-weight:700;color:#F8FAFC;">$250.00 <span style="font-size:18px;color:#5EEAD4;">USDC</span></div>
    </div>
  </div>
  <div style="display:flex;align-items:center;justify-content:space-between;">
    <span class="muted" style="font-size:14px;">Zero public wallet reply &middot; Zero address doxxing</span>
    <span style="padding:12px 24px;border-radius:11px;background:linear-gradient(135deg,#0D9488,#14B8A6);color:#041614;font-weight:700;font-size:15px;">1-Click Claim &rarr;</span>
  </div>
</div>
""")))

updates.append(("p15_chloe_settled", 1040, 440, rp.wrap_html(f"""
<div class="card" style="width:960px;padding:36px 42px;border-radius:22px;border-color:rgba(45,212,191,0.38);background:linear-gradient(180deg,rgba(14,28,31,0.98),rgba(10,13,18,0.99));">
  <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:22px;">
    <span class="pill pill-teal" style="font-size:13px;padding:7px 14px;">{rp.SVG_CHECK} SETTLED IN 4.2 SECONDS</span>
    <span style="display:flex;align-items:center;gap:10px;">{pfp_img("chloe", 32, "rgba(45,212,191,0.5)")}<span class="mono muted" style="font-size:13px;">@chloe_builds</span></span>
  </div>
  <div class="tabnum" style="font-size:54px;font-weight:700;letter-spacing:-0.04em;color:#F8FAFC;margin-bottom:14px;">+$250.00 <span style="font-size:24px;color:#5EEAD4;">USDC</span></div>
  <div style="display:flex;gap:14px;flex-wrap:wrap;">
    <span class="pill pill-neutral">0 Public Wallet Exposure</span>
    <span class="pill pill-neutral">0 DM Threads</span>
    <span class="pill pill-teal">OAuth Cryptographic Proof</span>
  </div>
</div>
""")))

# K. Speaker Pills — REPLACES ALL LETTER CIRCLES ("D", "!", "C") WITH REAL CT ANIME PFPS!
speakers = [
    ("p18_spk_devon",    "devon",    "Devon",    "@devon_trades",   "#2DD4BF"),
    ("p18_spk_imposter", "imposter", "Imposter", "@chlo3_builds_hq","#F87171"),
    ("p18_spk_chloe",    "chloe",    "Chloe",    "@chloe_builds",   "#5EEAD4"),
]
for sname, pfpk, who, hdl, col in speakers:
    updates.append((sname, 480, 110, rp.wrap_html(f"""
    <div style="display:inline-flex;align-items:center;gap:12px;padding:8px 18px 8px 8px;border-radius:999px;background:rgba(15,17,24,0.94);border:1px solid rgba(255,255,255,0.12);box-shadow:0 12px 32px rgba(0,0,0,0.6);">
      {pfp_img(pfpk, 40, col)}
      <div>
        <div style="font-size:13.5px;font-weight:600;line-height:1.2;color:#F8FAFC;">{who} <span class="mono muted" style="font-weight:400;font-size:12px;">{hdl}</span></div>
      </div>
      <div style="display:flex;align-items:center;gap:3px;margin-left:6px;">
        <span style="width:3px;height:10px;border-radius:2px;background:{col};"></span>
        <span style="width:3px;height:16px;border-radius:2px;background:{col};"></span>
        <span style="width:3px;height:8px;border-radius:2px;background:{col};opacity:0.7;"></span>
      </div>
    </div>
    """)))

print(f"Upgrading {len(updates)} plates with official Discord Clyde + CT Anime/NFT PFPs...")
with ThreadPoolExecutor(max_workers=4) as ex:
    for msg in ex.map(rp.render_one, updates):
        print("  OK:", msg)

# Build QC contact sheet of all 19 upgraded plates
files = [OUT_DIR / f"{x[0]}.png" for x in updates]
cols = 4
cw, ch = 480, 260
rows = (len(files) + cols - 1) // cols
sheet = Image.new("RGB", (cols * cw, rows * ch), (9, 10, 14))
draw = ImageDraw.Draw(sheet)
for i, f in enumerate(files):
    im = Image.open(f).convert("RGBA")
    im.thumbnail((cw - 20, ch - 36), Image.LANCZOS)
    x = (i % cols) * cw + (cw - im.width) // 2
    y = (i // cols) * ch + (ch - 24 - im.height) // 2 + 24
    sheet.paste(im, (x, y), im)
    draw.text(((i % cols) * cw + 10, (i // cols) * ch + 6), f.stem, fill=(148, 163, 184))
sheet.save(r"pvium_ae_studio\kol_dark_v2\plates_pfp_discord_qc.jpg", quality=92)
print("Saved plates_pfp_discord_qc.jpg")
