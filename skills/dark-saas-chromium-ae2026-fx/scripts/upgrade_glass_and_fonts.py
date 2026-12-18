import base64
import pathlib
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageDraw

ROOT = pathlib.Path(r"c:\Users\Refalia\Downloads\Video Motion")
OUT_DIR = ROOT / "pvium_ae_studio" / "kol_dark_v2" / "plates"
HTML_DIR = ROOT / "pvium_ae_studio" / "kol_dark_v2" / "html_src"
PFP_DIR = ROOT / "pvium_ae_studio" / "kol_dark_v2" / "pfps"
sys.path.insert(0, str(ROOT / "pvium_ae_studio" / "kol_dark_v2"))
import render_ui_plates as rp
import upgrade_pfps_and_discord as upd

# Load authentic local CT PFPs
PFPS = {}
for p in PFP_DIR.glob("*.png"):
    PFPS[p.stem] = "data:image/png;base64," + base64.b64encode(p.read_bytes()).decode("ascii")

FONTS_IMPORT = """
@import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Syne:wght@600;700;800&family=UnifrakturMaguntia&display=swap');
"""

# TRUE TRANSLUCENT FROSTED LIQUID GLASS CSS (lets moving AE crimson smoke & volumetric light shine THROUGH!)
GLASS_CSS = FONTS_IMPORT + """
* { box-sizing: border-box; margin: 0; padding: 0; -webkit-font-smoothing: antialiased; text-rendering: optimizeLegibility; }
html, body {
  width: 100%; height: 100%;
  background: transparent;
  font-family: 'Inter', 'Segoe UI Variable', -apple-system, sans-serif;
  color: #F8FAFC;
  display: flex; align-items: center; justify-content: center;
  overflow: hidden;
}
.mono { font-family: 'JetBrains Mono', 'Cascadia Mono', monospace; font-variant-numeric: tabular-nums; }
.serif { font-family: 'Instrument Serif', Georgia, serif; }
.syne { font-family: 'Syne', 'Inter', sans-serif; }
.gothic { font-family: 'UnifrakturMaguntia', Georgia, serif; }
.tabnum { font-variant-numeric: tabular-nums; }

/* True Multi-Layer Liquid Frosted Glass Panel */
.glass {
  position: relative;
  background:
    linear-gradient(135deg, rgba(255,255,255,0.11) 0%, rgba(255,255,255,0.03) 34%, rgba(16,12,18,0.68) 70%, rgba(220,38,38,0.08) 100%),
    rgba(12, 10, 15, 0.62);
  border: 1px solid rgba(255,255,255,0.18);
  box-shadow:
    inset 0 1.5px 1px rgba(255,255,255,0.34),
    inset 1px 0 0 rgba(255,255,255,0.12),
    inset 0 -1px 0 rgba(255,255,255,0.06),
    0 28px 72px rgba(0,0,0,0.75);
  border-radius: 22px;
  overflow: hidden;
}
.glass::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(118deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.03) 26%, transparent 52%, rgba(255,255,255,0.05) 100%);
  pointer-events: none;
}
.glass-red {
  border-color: rgba(248,113,113,0.38);
  background:
    linear-gradient(135deg, rgba(255,140,140,0.14) 0%, rgba(40,10,14,0.64) 48%, rgba(14,8,12,0.74) 100%),
    rgba(18, 9, 12, 0.66);
  box-shadow:
    inset 0 1.5px 1px rgba(255,180,180,0.34),
    inset 0 -1px 0 rgba(239,68,68,0.18),
    0 28px 72px rgba(0,0,0,0.78);
}
.glass-teal {
  border-color: rgba(94,234,212,0.34);
  background:
    linear-gradient(135deg, rgba(94,234,212,0.13) 0%, rgba(12,24,28,0.62) 48%, rgba(10,12,16,0.72) 100%),
    rgba(10, 16, 20, 0.64);
  box-shadow:
    inset 0 1.5px 1px rgba(153,246,228,0.34),
    inset 0 -1px 0 rgba(45,212,191,0.16),
    0 28px 72px rgba(0,0,0,0.78);
}
.pill {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 5px 12px; border-radius: 999px;
  font-size: 12px; font-weight: 500;
}
.pill-glass { background: rgba(255,255,255,0.09); border: 1px solid rgba(255,255,255,0.18); color: #F1F5F9; box-shadow: inset 0 1px 0 rgba(255,255,255,0.22); }
.pill-teal { background: rgba(20,184,166,0.18); border: 1px solid rgba(94,234,212,0.38); color: #99F6E4; box-shadow: inset 0 1px 0 rgba(153,246,228,0.25); }
.pill-red { background: rgba(239,68,68,0.18); border: 1px solid rgba(252,165,165,0.38); color: #FECACA; box-shadow: inset 0 1px 0 rgba(254,202,202,0.22); }
.pill-amber { background: rgba(245,158,11,0.16); border: 1px solid rgba(252,211,77,0.34); color: #FDE68A; }
.muted { color: #B4BCC8; }
.dim { color: #7E8796; }
"""

def ghtml(body: str) -> str:
    return f'<!DOCTYPE html><html><head><meta charset="utf-8"><style>{GLASS_CSS}</style></head><body>{body}</body></html>'

def pfp(k, sz=44, ring="rgba(255,255,255,0.24)"):
    return f'<img src="{PFPS[k]}" style="width:{sz}px;height:{sz}px;border-radius:50%;object-fit:cover;border:1.5px solid {ring};flex-shrink:0;display:block;box-shadow:0 6px 16px rgba(0,0,0,0.55);"/>'

items = []

# 1. TRUE UnifrakturMaguntia Blackletter Backdrop Wordmark (Crimson Rite authentic!)
items.append(("fx_gothic_wordmark", 1920, 560, ghtml("""
<div style="width:1920px;height:560px;display:flex;align-items:center;justify-content:center;">
  <div class="gothic" style="font-size:370px;line-height:1;letter-spacing:0.01em;color:#5E0A0A;text-shadow:0 0 90px rgba(200,18,18,0.32);">Pvium</div>
</div>
"""), 1))

# 2. LUXURY EDITORIAL DISPLAY TITLES (Syne Bold + Instrument Serif Italic + Specular Liquid-Glass Chrome!)
def lux_title(name, kicker, l1, l2, style2="serif-silver"):
    if style2 == "crimson":
        s2 = 'class="serif" style="font-style:italic;font-size:88px;font-weight:400;line-height:1.02;background:linear-gradient(180deg,#FFE4E6 0%,#FF4D4D 52%,#B91C1C 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 12px 36px rgba(220,38,38,0.48));"'
    elif style2 == "teal":
        s2 = 'class="serif" style="font-style:italic;font-size:88px;font-weight:400;line-height:1.02;background:linear-gradient(180deg,#F0FDFA 0%,#5EEAD4 54%,#0D9488 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 12px 32px rgba(20,184,166,0.4));"'
    else:
        s2 = 'class="serif" style="font-style:italic;font-size:84px;font-weight:400;line-height:1.02;background:linear-gradient(180deg,#FFFFFF 0%,#CBD5E1 65%,#64748B 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 12px 32px rgba(0,0,0,0.85));"'
    items.append((name, 1640, 440, ghtml(f"""
    <div style="text-align:center;display:flex;flex-direction:column;align-items:center;gap:10px;">
      <div class="mono" style="font-size:13px;letter-spacing:0.28em;text-transform:uppercase;color:rgba(255,255,255,0.58);padding:5px 16px;border-radius:999px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.14);">{kicker}</div>
      <div class="syne" style="font-size:76px;font-weight:700;letter-spacing:-0.035em;line-height:1.04;background:linear-gradient(180deg,#FFFFFF 0%,#E2E8F0 58%,#94A3B8 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 14px 40px rgba(0,0,0,0.9));">{l1}</div>
      <div {s2}>{l2}</div>
    </div>
    """), 2))

lux_title("t01_hook_title", "GIVEAWAY POOL · $2,500 USDC", "10 Winners. $2,500.", "Easy, right?")
lux_title("t02_until_pay", "THE 2019 PAYOUT TRAP", "Until you actually", "have to pay them.", "crimson")
lux_title("t03_ai_agents", "CRYPTO IN 2026", "AI agents before", "fixing a giveaway?")
lux_title("t04_stop_chasing", "END THE MANUAL RITUAL", "Stop chasing 0x", "in DMs like it's 2019.", "crimson")
lux_title("t05_pay_handle", "PVIUM PAY-TO-IDENTITY", "Pay the Handle.", "Not the 0x String.", "teal")
lux_title("t06_40_seconds", "ON-CHAIN BATCH ESCROW", "10 Winners. 40 Seconds.", "Zero DMs Sent.", "teal")

items.append(("t07_compare_finale", 1620, 340, ghtml("""
<div style="display:flex;align-items:center;gap:32px;">
  <div class="glass glass-red" style="padding:20px 36px;border-radius:16px;font-size:32px;font-weight:600;color:#FECACA;text-decoration:line-through;text-decoration-color:rgba(248,113,113,0.75);">3 Days of DM Traps</div>
  <div class="serif" style="font-style:italic;font-size:38px;color:rgba(255,255,255,0.55);">&rarr;</div>
  <div class="glass glass-teal" style="padding:20px 36px;border-radius:16px;font-size:32px;font-weight:600;color:#FFFFFF;">40 Seconds on <span style="color:#5EEAD4;">Pvium P2ID</span></div>
</div>
"""), 2))

# Official Pvium Liquid-Glass Editorial Finale Lockup
items.append(("p21_pvium_lockup", 1280, 460, ghtml(f"""
<div style="display:flex;flex-direction:column;align-items:center;gap:22px;">
  <div style="display:flex;align-items:center;gap:28px;filter:drop-shadow(0 18px 50px rgba(0,0,0,0.92));">
    <img src="{rp.LOGO_B64}" style="height:112px;width:auto;"/>
    <div class="syne" style="font-size:84px;font-weight:700;letter-spacing:-0.04em;line-height:1;background:linear-gradient(180deg,#FFFFFF 0%,#CBD5E1 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;">
      Pvium <span class="serif" style="font-style:italic;font-weight:400;background:linear-gradient(180deg,#F0FDFA 0%,#2DD4BF 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;">P2ID</span>
    </div>
  </div>
  <div class="mono" style="font-size:15px;letter-spacing:0.22em;text-transform:uppercase;color:rgba(255,255,255,0.78);padding:8px 22px;border-radius:999px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.16);">Pay the Handle &middot; Protect the Pool</div>
</div>
"""), 2))

# 3. TRUE LIQUID-GLASS PAYOUT CARDS (Fixes SS #9 directly!)
items.append(("p14_payout_wallet", 660, 420, ghtml(f"""
<div class="glass glass-teal" style="width:570px;padding:34px 36px;">
  <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:22px;">
    <div style="width:54px;height:54px;border-radius:15px;background:linear-gradient(135deg,rgba(45,212,191,0.28),rgba(13,148,136,0.12));border:1px solid rgba(153,246,228,0.42);display:flex;align-items:center;justify-content:center;color:#99F6E4;box-shadow:inset 0 1px 0 rgba(255,255,255,0.3),0 8px 24px rgba(20,184,166,0.22);">{rp.SVG_WALLET}</div>
    <span class="pill pill-teal">OPTION 01</span>
  </div>
  <div class="syne" style="font-size:29px;font-weight:700;letter-spacing:-0.025em;margin-bottom:10px;color:#FFFFFF;">Private Wallet</div>
  <div class="muted" style="font-size:15.5px;line-height:1.5;margin-bottom:24px;">Claim privately to any EVM wallet without ever posting your 0x address publicly on X.</div>
  <span class="pill pill-teal">Zero Public Doxxing &middot; Instant On-Chain</span>
</div>
"""), 2))

items.append(("p14_payout_bank", 660, 420, ghtml(f"""
<div class="glass" style="width:570px;padding:34px 36px;">
  <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:22px;">
    <div style="width:54px;height:54px;border-radius:15px;background:linear-gradient(135deg,rgba(255,255,255,0.18),rgba(255,255,255,0.05));border:1px solid rgba(255,255,255,0.28);display:flex;align-items:center;justify-content:center;color:#FFFFFF;box-shadow:inset 0 1px 0 rgba(255,255,255,0.35),0 8px 24px rgba(0,0,0,0.35);">{rp.SVG_BANK}</div>
    <span class="pill pill-glass">OPTION 02</span>
  </div>
  <div class="syne" style="font-size:29px;font-weight:700;letter-spacing:-0.025em;margin-bottom:10px;color:#FFFFFF;">Local Bank Payout</div>
  <div class="muted" style="font-size:15.5px;line-height:1.5;margin-bottom:24px;">Off-ramp directly to a local bank account across 60+ supported countries in one tap.</div>
  <span class="pill pill-glass">60+ Countries &middot; Direct Settlement</span>
</div>
"""), 2))

# 4. TRANSLUCENT LIQUID-GLASS VAULT TABLET — EMPTY CHART & EMPTY RING CANVAS SO AE DRAWS THEM LIVE!! (Fixes SS #8!)
items.append(("p11_vault_tablet", 1480, 880, ghtml(f"""
<div class="glass" style="width:1380px;height:800px;border-radius:26px;padding:12px;">
  <div style="width:100%;height:100%;border-radius:18px;background:rgba(8,7,11,0.72);border:1px solid rgba(255,255,255,0.09);padding:34px 40px;display:flex;flex-direction:column;justify-content:space-between;">
    <div style="display:flex;align-items:center;justify-content:space-between;">
      <div style="display:flex;align-items:center;gap:12px;">
        <img src="{rp.LOGO_B64}" style="height:28px;"/>
        <span class="syne" style="font-size:20px;font-weight:700;letter-spacing:-0.02em;">Pvium Non-Custodial Vault</span>
        <span class="mono dim" style="font-size:13px;">0x9F4a...E71B</span>
      </div>
      <span class="pill pill-teal" style="padding:7px 14px;font-size:12.5px;">{rp.SVG_SHIELD} Signed Strictly by @devon_trades</span>
    </div>
    <div style="display:grid;grid-template-columns:1.35fr 0.65fr;gap:24px;flex:1;margin:26px 0;">
      <div class="glass" style="border-radius:18px;padding:28px;display:flex;flex-direction:column;justify-content:space-between;">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;">
          <div>
            <div class="dim mono" style="font-size:11px;letter-spacing:0.1em;">LOCKED ESCROW BALANCE</div>
            <div class="tabnum syne" style="font-size:52px;font-weight:700;letter-spacing:-0.03em;margin-top:6px;">$2,500.00 <span class="dim" style="font-size:22px;">USDC</span></div>
          </div>
          <span class="pill pill-teal">Zero Platform Custody</span>
        </div>
        <!-- Subtle chart grid ONLY — LIVE ANIMATED CURVE & GLOWING HEAD DRAWN IN AE 2026! -->
        <div style="width:100%;height:175px;position:relative;border-bottom:1px solid rgba(255,255,255,0.1);border-left:1px solid rgba(255,255,255,0.08);background-image:linear-gradient(rgba(255,255,255,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.035) 1px,transparent 1px);background-size:100% 44px, 110px 100%;border-radius:6px;"></div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;padding-top:16px;border-top:1px solid rgba(255,255,255,0.08);">
          <div><div class="dim mono" style="font-size:11px;">WINNERS LOCKED</div><div class="mono" style="font-size:19px;font-weight:600;margin-top:4px;">10 / 10</div></div>
          <div><div class="dim mono" style="font-size:11px;">EXECUTION TIME</div><div class="mono" style="font-size:19px;font-weight:600;margin-top:4px;color:#5EEAD4;">40 sec</div></div>
          <div><div class="dim mono" style="font-size:11px;">DMS SENT</div><div class="mono" style="font-size:19px;font-weight:600;margin-top:4px;">0</div></div>
        </div>
      </div>
      <div class="glass" style="border-radius:18px;padding:28px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;">
        <!-- Subtle track circle ONLY — LIVE 0->100% RING DRAWN IN AE 2026! -->
        <div style="position:relative;width:210px;height:210px;display:flex;align-items:center;justify-content:center;">
          <svg viewBox="0 0 180 180" style="width:210px;height:210px;"><circle cx="90" cy="90" r="74" fill="none" stroke="rgba(255,255,255,0.09)" stroke-width="12"/></svg>
          <div style="position:absolute;text-align:center;">
            <div class="tabnum syne" style="font-size:44px;font-weight:700;letter-spacing:-0.03em;">100%</div>
            <div class="dim" style="font-size:12px;">On-Chain Audit</div>
          </div>
        </div>
        <div style="text-align:center;">
          <div style="font-size:16px;font-weight:600;">Pvium Can't Touch or Freeze</div>
          <div class="muted" style="font-size:13px;margin-top:5px;">Only OAuth-verified winners or Day-7 auto-refund can unlock</div>
        </div>
      </div>
    </div>
    <div class="mono dim" style="display:flex;justify-content:space-between;font-size:12px;">
      <span>SMART CONTRACT ESCROW &middot; NON-CUSTODIAL</span>
      <span>AUTO-REFUND TIMER: 7D 00H 00M</span>
    </div>
  </div>
</div>
"""), 2))

# 5. UPGRADE ALL OTHER HERO CARDS TO TRANSLUCENT LIQUID GLASS (so moving crimson smoke shines behind them!)
items.append(("p01_pool_hero", 1120, 320, ghtml(f"""
<div class="glass" style="width:1040px;padding:34px 42px;display:flex;align-items:center;justify-content:space-between;">
  <div>
    <div style="display:flex;align-items:center;gap:14px;margin-bottom:14px;">
      {pfp("devon", 48, "rgba(255,255,255,0.35)")}
      <div>
        <div style="font-size:15.5px;font-weight:600;display:flex;align-items:center;gap:8px;">
          Devon <span class="mono muted" style="font-weight:400;font-size:13px;">@devon_trades</span>
          <span class="pill pill-glass" style="padding:3px 10px 3px 5px;font-size:11px;">{upd.app_icon("x", 16)} Giveaway Host</span>
        </div>
        <div class="dim" style="font-size:12px;margin-top:2px;">Community Reward Pool &middot; 10 Winners Selected</div>
      </div>
    </div>
    <div class="tabnum syne" style="font-size:58px;font-weight:700;letter-spacing:-0.035em;line-height:1.05;background:linear-gradient(180deg,#FFFFFF 0%,#B4BCC8 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;">
      $2,500 <span style="font-size:26px;font-weight:500;-webkit-text-fill-color:#94A3B8;">USDC</span>
    </div>
  </div>
  <div style="text-align:right;display:flex;flex-direction:column;align-items:flex-end;gap:12px;">
    <span class="pill pill-glass" style="font-size:13px;padding:7px 15px;">10 Winners &times; $250</span>
    <div class="mono muted" style="font-size:13px;">0 / 10 Addresses Collected</div>
    <div style="width:220px;height:6px;border-radius:99px;background:rgba(255,255,255,0.1);overflow:hidden;">
      <div style="width:10%;height:100%;background:#FFFFFF;border-radius:99px;"></div>
    </div>
  </div>
</div>
"""), 2))

# Liquid-Glass Fanned Winner Cards
card_winners = [
    ("@chloe_builds", "X", "x", "chloe", "Winner #01"),
    ("tomas.gg", "Discord", "dc", "tomas", "Winner #02"),
    ("@soren_fx", "X", "x", "soren", "Winner #03"),
    ("@hana_ui", "X", "x", "hana", "Winner #04"),
    ("milo#804", "Discord", "dc", "milo", "Winner #05"),
]
for idx, (handle, plat, pk, pfpk, rank) in enumerate(card_winners, 1):
    items.append((f"p02_winner_card_{idx}", 480, 260, ghtml(f"""
    <div class="glass" style="width:420px;padding:24px 26px;border-radius:20px;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;">
        <span class="mono dim" style="font-size:11px;text-transform:uppercase;letter-spacing:0.1em;">{rank}</span>
        <span class="pill pill-glass" style="padding:4px 10px 4px 5px;font-size:11px;">{upd.app_icon(pk, 18)} {plat}</span>
      </div>
      <div style="display:flex;align-items:center;gap:14px;margin-bottom:20px;">
        {pfp(pfpk, 50, "rgba(255,255,255,0.28)")}
        <div>
          <div style="font-size:19px;font-weight:600;letter-spacing:-0.02em;color:#FFFFFF;">{handle}</div>
          <div class="muted" style="font-size:12px;margin-top:2px;">Verified Social Entry</div>
        </div>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;padding-top:14px;border-top:1px solid rgba(255,255,255,0.1);">
        <span class="muted" style="font-size:12px;">Allocation</span>
        <span class="mono" style="font-size:16px;font-weight:600;color:#FFFFFF;">$250.00 <span class="dim" style="font-size:12px;">USDC</span></span>
      </div>
    </div>
    """), 2))

# Liquid-Glass Keycaps (Drop / Lock / Claim) in Syne Bold + specular beveled glass
for kname, kword in [("p17_keycap_drop", "Drop"), ("p17_keycap_lock", "Lock"), ("p17_keycap_claim", "Claim")]:
    items.append((kname, 480, 280, ghtml(f"""
    <div class="glass syne" style="padding:20px 50px;border-radius:22px;font-size:64px;font-weight:700;letter-spacing:-0.03em;color:#FFFFFF;box-shadow:inset 0 2px 2px rgba(255,255,255,0.42), inset 0 -8px 14px rgba(0,0,0,0.65), 0 24px 60px rgba(0,0,0,0.82);">
      {kword}
    </div>
    """), 2))

# Liquid-Glass Imposter DM, Spoof Diff, OAuth Blocked, Chloe Claim, Chloe Settled, Auto-Refund
items.append(("p04_imposter_dm", 1180, 460, ghtml(f"""
<div class="glass glass-red" style="width:1100px;padding:34px 38px;">
  <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px;">
    <div style="display:flex;align-items:center;gap:15px;">
      {pfp("imposter", 54, "rgba(248,113,113,0.75)")}
      <div>
        <div style="font-size:18px;font-weight:600;display:flex;align-items:center;gap:10px;">Chloe <span class="mono" style="color:#FECACA;font-size:15px;">@chlo3_builds_hq</span></div>
        <div class="dim" style="font-size:12px;margin-top:2px;">Incoming DM Request &middot; Just now</div>
      </div>
    </div>
    <span class="pill pill-red">{rp.SVG_ALERT} Unverified Lookalike</span>
  </div>
  <div style="background:rgba(0,0,0,0.32);border:1px solid rgba(255,255,255,0.1);border-radius:14px;padding:22px 26px;font-size:21px;line-height:1.45;color:#FFFFFF;">
    "Hey Devon! Huge thanks for picking me &mdash; shoot my $250 to this wallet quick before my flight?"
  </div>
  <div style="margin-top:18px;display:flex;align-items:center;justify-content:space-between;">
    <span class="mono" style="font-size:15px;color:#CBD5E1;background:rgba(0,0,0,0.42);padding:10px 16px;border-radius:10px;border:1px solid rgba(255,255,255,0.1);">0x71C94bE2a8F031D5e8421B7c92a4F</span>
    <span class="pill pill-red" style="font-size:13px;padding:8px 16px;">Urgency Pressure Trap</span>
  </div>
</div>
"""), 2))

items.append(("p05_spoof_diff_macro", 1280, 480, ghtml(f"""
<div class="glass" style="width:1200px;padding:36px 42px;">
  <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:28px;">
    <span class="mono dim" style="font-size:12px;letter-spacing:0.12em;text-transform:uppercase;">Identity Spoofing Audit</span>
    <span class="pill pill-red">{rp.SVG_ALERT} Character Substitution Detected</span>
  </div>
  <div style="display:flex;flex-direction:column;gap:18px;">
    <div style="display:flex;align-items:center;justify-content:space-between;padding:20px 26px;border-radius:16px;background:rgba(20,184,166,0.1);border:1px solid rgba(94,234,212,0.3);">
      <div style="display:flex;align-items:center;gap:20px;">
        {pfp("chloe", 58, "rgba(94,234,212,0.6)")}
        <div>
          <div class="mono" style="font-size:11px;color:#99F6E4;letter-spacing:0.1em;margin-bottom:4px;">REAL WINNER ON X</div>
          <div class="mono" style="font-size:36px;font-weight:600;">@chlo<span style="color:#5EEAD4;">e</span>_builds</div>
        </div>
      </div>
      <span class="pill pill-teal" style="font-size:13px;padding:8px 14px;">{rp.SVG_CHECK} Legitimate Winner</span>
    </div>
    <div style="display:flex;align-items:center;justify-content:space-between;padding:20px 26px;border-radius:16px;background:rgba(239,68,68,0.12);border:1px solid rgba(252,165,165,0.38);">
      <div style="display:flex;align-items:center;gap:20px;">
        {pfp("imposter", 58, "rgba(248,113,113,0.75)")}
        <div>
          <div class="mono" style="font-size:11px;color:#FECACA;letter-spacing:0.1em;margin-bottom:4px;">FAKE IMPOSTER DM</div>
          <div class="mono" style="font-size:36px;font-weight:600;">@chlo<span style="background:rgba(239,68,68,0.34);color:#FECACA;padding:0 8px;border-radius:8px;border:1px solid rgba(252,165,165,0.6);">3</span>_builds<span style="background:rgba(239,68,68,0.34);color:#FECACA;padding:0 8px;border-radius:8px;border:1px solid rgba(252,165,165,0.6);margin-left:4px;">_hq</span></div>
        </div>
      </div>
      <span class="pill pill-red" style="font-size:13px;padding:8px 14px;">{rp.SVG_ALERT} Spoof Account</span>
    </div>
  </div>
</div>
"""), 2))

items.append(("p12_oauth_imposter_blocked", 1080, 540, ghtml(f"""
<div class="glass glass-red" style="width:1000px;padding:38px 42px;">
  <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px;">
    <span class="pill pill-red" style="font-size:13px;padding:7px 14px;">{rp.SVG_LOCK} ACCESS DENIED &middot; OAUTH MISMATCH</span>
    <span class="mono dim" style="font-size:12px;">ERR_HANDLE_HASH_DIFF</span>
  </div>
  <div style="display:flex;align-items:center;gap:18px;margin-bottom:14px;">
    {pfp("imposter", 58, "rgba(248,113,113,0.75)")}
    <div>
      <div class="syne" style="font-size:34px;font-weight:700;letter-spacing:-0.025em;color:#FECACA;">Imposter Blocked Instantly.</div>
      <div class="muted" style="font-size:15px;margin-top:4px;">Cryptographic OAuth binds this $250 slice strictly to verified <span class="mono" style="color:#FFFFFF;">@chloe_builds</span>.</div>
    </div>
  </div>
  <div style="display:flex;align-items:center;justify-content:space-between;background:rgba(239,68,68,0.14);border:1px solid rgba(252,165,165,0.36);border-radius:12px;padding:16px 22px;margin-top:18px;">
    <span class="mono" style="font-size:16px;color:#FECACA;">Presented: @chlo3_builds_hq &ne; @chloe_builds</span>
    <span class="pill pill-teal">$250 Safe in Vault</span>
  </div>
</div>
"""), 2))

items.append(("p13_chloe_oauth", 1080, 500, ghtml(f"""
<div class="glass" style="width:1000px;padding:38px 42px;">
  <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px;">
    <div style="display:flex;align-items:center;gap:10px;"><img src="{rp.LOGO_B64}" style="height:24px;"/><span class="syne" style="font-weight:700;">Pvium P2ID Claim</span></div>
    <span class="pill pill-teal" style="font-size:13px;padding:7px 14px;">{rp.SVG_CHECK} X OAuth Verified</span>
  </div>
  <div style="display:flex;align-items:center;justify-content:space-between;padding:24px 28px;border-radius:16px;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.14);margin-bottom:24px;">
    <div style="display:flex;align-items:center;gap:16px;">
      {pfp("chloe", 58, "rgba(94,234,212,0.6)")}
      <div>
        <div class="dim mono" style="font-size:11px;display:flex;align-items:center;gap:6px;">VERIFIED RECIPIENT {upd.app_icon("x", 16)}</div>
        <div class="mono" style="font-size:30px;font-weight:700;margin-top:2px;">@chloe_builds</div>
      </div>
    </div>
    <div style="text-align:right;">
      <div class="dim mono" style="font-size:11px;">READY TO CLAIM</div>
      <div class="tabnum syne" style="font-size:38px;font-weight:700;color:#FFFFFF;">$250.00 <span style="font-size:18px;color:#5EEAD4;">USDC</span></div>
    </div>
  </div>
  <div style="display:flex;align-items:center;justify-content:space-between;">
    <span class="muted" style="font-size:14px;">Zero public wallet reply &middot; Zero address doxxing</span>
    <span style="padding:12px 26px;border-radius:12px;background:linear-gradient(135deg,#0D9488,#2DD4BF);color:#041614;font-weight:700;font-size:15px;box-shadow:0 8px 24px rgba(20,184,166,0.35);">1-Click Claim &rarr;</span>
  </div>
</div>
"""), 2))

items.append(("p15_chloe_settled", 1040, 440, ghtml(f"""
<div class="glass glass-teal" style="width:960px;padding:36px 42px;">
  <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:22px;">
    <span class="pill pill-teal" style="font-size:13px;padding:7px 14px;">{rp.SVG_CHECK} SETTLED IN 4.2 SECONDS</span>
    <span style="display:flex;align-items:center;gap:10px;">{pfp("chloe", 34, "rgba(94,234,212,0.6)")}<span class="mono muted" style="font-size:13px;">@chloe_builds</span></span>
  </div>
  <div class="tabnum syne" style="font-size:56px;font-weight:700;letter-spacing:-0.035em;color:#FFFFFF;margin-bottom:16px;">+$250.00 <span style="font-size:24px;color:#5EEAD4;">USDC</span></div>
  <div style="display:flex;gap:14px;flex-wrap:wrap;">
    <span class="pill pill-glass">0 Public Wallet Exposure</span>
    <span class="pill pill-glass">0 DM Threads</span>
    <span class="pill pill-teal">OAuth Cryptographic Proof</span>
  </div>
</div>
"""), 2))

items.append(("p16_refund_expired", 1220, 520, ghtml(f"""
<div class="glass" style="width:1140px;padding:36px 42px;">
  <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px;">
    <span class="mono dim" style="font-size:12px;letter-spacing:0.1em;">ESCROW EXPIRY MONITOR &middot; DAY 7</span>
    <span class="pill pill-amber">{rp.SVG_CLOCK} 00d 00h 00m 00s &middot; EXPIRED</span>
  </div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:24px;">
    <div style="background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.12);border-radius:14px;padding:20px 24px;display:flex;justify-content:space-between;align-items:center;">
      <div style="display:flex;align-items:center;gap:12px;">{pfp("tomas", 36)}<div><div style="font-size:18px;font-weight:600;">@sleepy_raf</div><div class="dim" style="font-size:12px;margin-top:2px;">Unclaimed &middot; 7d elapsed</div></div></div>
      <span class="mono" style="font-size:18px;color:#FDE68A;">$250.00</span>
    </div>
    <div style="background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.12);border-radius:14px;padding:20px 24px;display:flex;justify-content:space-between;align-items:center;">
      <div style="display:flex;align-items:center;gap:12px;">{pfp("mecha", 36)}<div><div style="font-size:18px;font-weight:600;">@airdrop_farm88</div><div class="dim" style="font-size:12px;margin-top:2px;">Unclaimed &middot; 7d elapsed</div></div></div>
      <span class="mono" style="font-size:18px;color:#FDE68A;">$250.00</span>
    </div>
  </div>
  <div style="background:rgba(20,184,166,0.14);border:1px solid rgba(94,234,212,0.38);border-radius:14px;padding:20px 26px;display:flex;align-items:center;justify-content:space-between;">
    <div style="display:flex;align-items:center;gap:14px;">
      {pfp("devon", 40, "rgba(94,234,212,0.6)")}
      <div>
        <div class="syne" style="font-size:21px;font-weight:700;color:#99F6E4;">$500.00 USDC Auto-Refunded &rarr; @devon_trades</div>
        <div class="muted" style="font-size:13px;margin-top:3px;">Smart contract returns unclaimed slices automatically &middot; $0 Lost</div>
      </div>
    </div>
    <span class="pill pill-teal" style="font-size:13px;padding:8px 14px;">{rp.SVG_CHECK} Refunded</span>
  </div>
</div>
"""), 2))

def render_with_fonts(tup):
    name, w, h, html, scale = tup
    html_file = HTML_DIR / f"{name}.html"
    png_file = OUT_DIR / f"{name}.png"
    html_file.write_text(html, encoding="utf-8")
    cmd = [
        str(rp.CHROME_EXE),
        "--headless=new",
        "--disable-gpu",
        "--hide-scrollbars",
        "--default-background-color=00000000",
        "--virtual-time-budget=3500",
        f"--force-device-scale-factor={scale}",
        f"--window-size={w},{h}",
        f"--screenshot={png_file}",
        html_file.as_uri(),
    ]
    res = subprocess.run(cmd, capture_output=True, text=True, timeout=45)
    if res.returncode != 0 or not png_file.exists():
        raise RuntimeError(f"Failed {name}: {res.stderr}")
    return f"{name}.png ({png_file.stat().st_size // 1024} KB)"

print(f"Rendering {len(items)} Liquid-Glass + Luxury Editorial Display plates (waiting for Google Fonts)...")
with ThreadPoolExecutor(max_workers=4) as ex:
    for msg in ex.map(render_with_fonts, items):
        print("  OK:", msg)

# Mini QC sheet of upgraded liquid glass + real Google Fonts
files = [OUT_DIR / f"{x[0]}.png" for x in items]
cols = 4; cw, ch = 480, 260
rows = (len(files) + cols - 1) // cols
sheet = Image.new("RGB", (cols * cw, rows * ch), (12, 4, 5))
draw = ImageDraw.Draw(sheet)
for i, f in enumerate(files):
    im = Image.open(f).convert("RGBA")
    im.thumbnail((cw - 20, ch - 36), Image.LANCZOS)
    x = (i % cols) * cw + (cw - im.width) // 2
    y = (i // cols) * ch + (ch - 24 - im.height) // 2 + 24
    sheet.paste(im, (x, y), im)
    draw.text(((i % cols) * cw + 10, (i // cols) * ch + 6), f.stem, fill=(248, 180, 180))
sheet.save(r"pvium_ae_studio\kol_dark_v2\plates_liquid_glass_qc.jpg", quality=92)
print("Saved plates_liquid_glass_qc.jpg")
