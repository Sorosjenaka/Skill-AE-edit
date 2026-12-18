import base64
import os
import pathlib
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor

ROOT = pathlib.Path(r"c:\Users\Refalia\Downloads\Video Motion")
OUT_DIR = ROOT / "pvium_ae_studio" / "kol_dark_v2" / "plates"
HTML_DIR = ROOT / "pvium_ae_studio" / "kol_dark_v2" / "html_src"
LOGO_PATH = ROOT / "pvium_v4_reactflow_remotion" / "public" / "pvium_logo_tight.png"
CHROME_EXE = pathlib.Path(r"C:\Users\Refalia\AppData\Local\ms-playwright\chromium-1255\chrome-win64\chrome.exe")

OUT_DIR.mkdir(parents=True, exist_ok=True)
HTML_DIR.mkdir(parents=True, exist_ok=True)

LOGO_B64 = "data:image/png;base64," + base64.b64encode(LOGO_PATH.read_bytes()).decode("ascii")

# Official V2 Approved 10 Winners (ZERO banned handles!)
WINNERS = [
    ("@chloe_builds", "X", "x", "$250.00", "DMs Open", "ok"),
    ("tomas.gg", "Discord", "dc", "$250.00", "DMs Closed", "err"),
    ("@soren_fx", "X", "x", "$250.00", "Wrong Chain", "warn"),
    ("@hana_ui", "X", "x", "$250.00", "Missing Memo", "warn"),
    ("milo#804", "Discord", "dc", "$250.00", "DMs Closed", "err"),
    ("@vince_0x", "X", "x", "$250.00", "Pending", "muted"),
    ("elena.dev", "Discord", "dc", "$250.00", "DMs Closed", "err"),
    ("@kenji_art", "X", "x", "$250.00", "Pending", "muted"),
    ("@sleepy_raf", "X", "x", "$250.00", "No Reply", "err"),
    ("@airdrop_farm88", "X", "x", "$250.00", "Ghosted", "err"),
]

# Crisp minimal SVG platform icons
SVG_X = '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>'
SVG_DC = '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028z"/></svg>'
SVG_TG = '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>'
SVG_GH = '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>'
SVG_GM = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>'
SVG_SHIELD = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>'
SVG_LOCK = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>'
SVG_ALERT = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>'
SVG_CHECK = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>'
SVG_WALLET = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/></svg>'
SVG_BANK = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="22" x2="21" y2="22"/><line x1="6" y1="18" x2="6" y2="11"/><line x1="10" y1="18" x2="10" y2="11"/><line x1="14" y1="18" x2="14" y2="11"/><line x1="18" y1="18" x2="18" y2="11"/><polygon points="12 2 20 7 4 7"/></svg>'
SVG_CLOCK = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>'

ICON_MAP = {"x": SVG_X, "dc": SVG_DC, "tg": SVG_TG, "gh": SVG_GH, "gm": SVG_GM}

BASE_CSS = """
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');
* { box-sizing: border-box; margin: 0; padding: 0; -webkit-font-smoothing: antialiased; text-rendering: optimizeLegibility; }
html, body {
  width: 100%; height: 100%;
  background: transparent;
  font-family: 'Inter', 'Segoe UI Variable', 'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif;
  color: #F4F5F7;
  display: flex; align-items: center; justify-content: center;
  overflow: hidden;
}
.mono { font-family: 'JetBrains Mono', 'Cascadia Mono', 'Consolas', monospace; font-variant-numeric: tabular-nums; }
.tabnum { font-variant-numeric: tabular-nums; }
.card {
  background: linear-gradient(180deg, rgba(22,24,31,0.97) 0%, rgba(13,14,19,0.985) 100%);
  border: 1px solid rgba(255,255,255,0.085);
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.075),
    0 24px 64px rgba(0,0,0,0.62);
  border-radius: 20px;
}
.pill {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 5px 11px; border-radius: 999px;
  font-size: 12px; font-weight: 500; letter-spacing: -0.01em;
}
.pill-neutral { background: rgba(255,255,255,0.055); border: 1px solid rgba(255,255,255,0.09); color: #CBD5E1; }
.pill-teal { background: rgba(20,184,166,0.12); border: 1px solid rgba(45,212,191,0.28); color: #5EEAD4; }
.pill-red { background: rgba(239,68,68,0.12); border: 1px solid rgba(248,113,113,0.28); color: #FCA5A5; }
.pill-amber { background: rgba(245,158,11,0.12); border: 1px solid rgba(251,191,36,0.26); color: #FCD34D; }
.muted { color: #8A93A2; }
.dim { color: #5A6373; }
"""

def wrap_html(body: str, extra_css: str = "") -> str:
    return f"""<!DOCTYPE html>
<html><head><meta charset="utf-8"><style>{BASE_CSS}\n{extra_css}</style></head>
<body>{body}</body></html>"""

def make_plates():
    plates = []

    # 1. Pool Hero Card
    plates.append(("p01_pool_hero", 1120, 320, wrap_html(f"""
    <div class="card" style="width:1040px;padding:34px 42px;display:flex;align-items:center;justify-content:space-between;">
      <div>
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;">
          <div style="width:36px;height:36px;border-radius:10px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);display:flex;align-items:center;justify-content:center;font-weight:600;font-size:14px;color:#E2E8F0;">D</div>
          <div>
            <div style="font-size:15px;font-weight:600;letter-spacing:-0.01em;display:flex;align-items:center;gap:8px;">
              Devon <span class="mono muted" style="font-weight:400;font-size:13px;">@devon_trades</span>
              <span class="pill pill-neutral" style="padding:3px 9px;font-size:11px;">{SVG_X} Giveaway Host</span>
            </div>
            <div class="dim" style="font-size:12px;margin-top:2px;">Community Reward Pool &middot; 10 Winners Selected</div>
          </div>
        </div>
        <div class="tabnum" style="font-size:58px;font-weight:700;letter-spacing:-0.04em;line-height:1.05;background:linear-gradient(180deg,#FFFFFF 0%,#A1A9B8 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;">
          $2,500 <span style="font-size:26px;font-weight:500;letter-spacing:-0.02em;-webkit-text-fill-color:#64748B;">USDC</span>
        </div>
      </div>
      <div style="text-align:right;display:flex;flex-direction:column;align-items:flex-end;gap:12px;">
        <span class="pill pill-teal" style="font-size:13px;padding:7px 14px;">10 Winners &times; $250</span>
        <div class="mono muted" style="font-size:13px;">0 / 10 Addresses Collected</div>
        <div style="width:220px;height:6px;border-radius:99px;background:rgba(255,255,255,0.07);overflow:hidden;">
          <div style="width:8%;height:100%;background:linear-gradient(90deg,#14B8A6,#2DD4BF);border-radius:99px;"></div>
        </div>
      </div>
    </div>
    """)))

    # 2. Five Fanned 3D Winner Cards (Winning Hunter Shot #7 style)
    card_winners = [
        ("@chloe_builds", "X", "x", "#14B8A6", "CB", "Winner #01"),
        ("tomas.gg", "Discord", "dc", "#6366F1", "TG", "Winner #02"),
        ("@soren_fx", "X", "x", "#38BDF8", "SF", "Winner #03"),
        ("@hana_ui", "X", "x", "#A855F7", "HU", "Winner #04"),
        ("milo#804", "Discord", "dc", "#10B981", "M8", "Winner #05"),
    ]
    for idx, (handle, plat, pk, accent, init, rank) in enumerate(card_winners, 1):
        plates.append((f"p02_winner_card_{idx}", 480, 260, wrap_html(f"""
        <div class="card" style="width:420px;padding:24px 26px;border-radius:18px;position:relative;overflow:hidden;">
          <div style="position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,{accent}88,transparent);"></div>
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:22px;">
            <span class="mono dim" style="font-size:11px;text-transform:uppercase;letter-spacing:0.08em;">{rank}</span>
            <span class="pill pill-neutral" style="padding:4px 10px;font-size:11px;">{ICON_MAP[pk]} {plat}</span>
          </div>
          <div style="display:flex;align-items:center;gap:14px;margin-bottom:22px;">
            <div style="width:44px;height:44px;border-radius:12px;background:linear-gradient(135deg,{accent}33,{accent}11);border:1px solid {accent}55;display:flex;align-items:center;justify-content:center;font-weight:600;font-size:15px;color:#F8FAFC;">{init}</div>
            <div>
              <div style="font-size:19px;font-weight:600;letter-spacing:-0.02em;">{handle}</div>
              <div class="muted" style="font-size:12px;margin-top:2px;">Verified Social Entry</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;padding-top:14px;border-top:1px solid rgba(255,255,255,0.06);">
            <span class="muted" style="font-size:12px;">Allocation</span>
            <span class="mono" style="font-size:16px;font-weight:600;color:#F8FAFC;">$250.00 <span class="dim" style="font-size:12px;">USDC</span></span>
          </div>
        </div>
        """)))

    # 3. Dark DM Inbox Chaos (Codex prompt bar + Winning Hunter 3D workspace)
    rows_html = ""
    for i, (h, plat, pk, amt, st, cls) in enumerate(WINNERS[:7]):
        badge = f'<span class="pill pill-red" style="padding:3px 9px;font-size:11px;">{st}</span>' if cls == "err" else (
            f'<span class="pill pill-amber" style="padding:3px 9px;font-size:11px;">{st}</span>' if cls == "warn" else
            f'<span class="pill pill-neutral" style="padding:3px 9px;font-size:11px;">{st}</span>'
        )
        active = "background:rgba(255,255,255,0.05);" if i == 1 else ""
        rows_html += f"""
        <div style="display:flex;align-items:center;justify-content:space-between;padding:12px 14px;border-radius:10px;{active}">
          <div style="display:flex;align-items:center;gap:10px;">
            <span class="muted" style="display:flex;">{ICON_MAP[pk]}</span>
            <span style="font-size:14px;font-weight:500;">{h}</span>
          </div>
          {badge}
        </div>"""
    plates.append(("p03_dm_inbox_closed", 1520, 860, wrap_html(f"""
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
          <span class="pill pill-neutral">@devon_trades</span>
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
              <div>
                <div style="font-size:20px;font-weight:600;letter-spacing:-0.02em;">tomas.gg</div>
                <div class="muted" style="font-size:13px;margin-top:3px;">Manual Wallet Collection &middot; Attempt #2</div>
              </div>
              <span class="pill pill-red">{SVG_ALERT} Cannot Message User</span>
            </div>
            <div style="margin-top:34px;display:flex;flex-direction:column;gap:18px;">
              <div style="align-self:flex-end;max-width:640px;background:#1A1D26;border:1px solid rgba(255,255,255,0.08);border-radius:16px 16px 4px 16px;padding:18px 22px;">
                <div style="font-size:16px;line-height:1.5;color:#E2E8F0;">Congrats! You won $250 USDC in the community giveaway. Please drop your EVM 0x address and I'll send it over.</div>
                <div class="mono dim" style="font-size:11px;margin-top:10px;text-align:right;">Failed to deliver &middot; Recipient accepts DMs from verified mutuals only</div>
              </div>
              <div style="background:rgba(239,68,68,0.07);border:1px solid rgba(239,68,68,0.22);border-radius:12px;padding:14px 18px;display:flex;align-items:center;gap:12px;color:#FCA5A5;font-size:14px;">
                {SVG_ALERT} <span>5 of 10 winners have closed DMs or message requests filtered. Manual copy-paste stalled.</span>
              </div>
            </div>
          </div>
          <div style="background:#14161D;border:1px solid rgba(255,255,255,0.09);border-radius:14px;padding:18px 22px;display:flex;align-items:center;justify-content:space-between;">
            <span class="muted" style="font-size:15px;">Congrats! Drop your 0x address...<span style="display:inline-block;width:2px;height:18px;background:#5EEAD4;vertical-align:middle;margin-left:4px;"></span></span>
            <span class="pill pill-neutral" style="opacity:0.6;">Send DM</span>
          </div>
        </div>
      </div>
    </div>
    """)))

    # 4. Imposter Incoming DM Card
    plates.append(("p04_imposter_dm", 1180, 460, wrap_html(f"""
    <div class="card" style="width:1100px;padding:34px 38px;border-color:rgba(239,68,68,0.26);background:linear-gradient(180deg,rgba(26,18,22,0.98) 0%,rgba(14,13,18,0.99) 100%);">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px;">
        <div style="display:flex;align-items:center;gap:14px;">
          <div style="width:46px;height:46px;border-radius:12px;background:rgba(239,68,68,0.14);border:1px solid rgba(239,68,68,0.32);display:flex;align-items:center;justify-content:center;font-weight:700;color:#FCA5A5;">C3</div>
          <div>
            <div style="font-size:18px;font-weight:600;display:flex;align-items:center;gap:10px;">
              Chloe <span class="mono" style="color:#FCA5A5;font-size:15px;">@chlo3_builds_hq</span>
            </div>
            <div class="dim" style="font-size:12px;margin-top:2px;">Incoming DM Request &middot; Just now</div>
          </div>
        </div>
        <span class="pill pill-red">{SVG_ALERT} Unverified Lookalike</span>
      </div>
      <div style="background:rgba(255,255,255,0.035);border:1px solid rgba(255,255,255,0.07);border-radius:14px;padding:22px 26px;font-size:21px;line-height:1.45;color:#F1F5F9;">
        "Hey Devon! Huge thanks for picking me — shoot my $250 to this wallet quick before my flight?"
      </div>
      <div style="margin-top:18px;display:flex;align-items:center;justify-content:space-between;">
        <span class="mono" style="font-size:15px;color:#94A3B8;background:rgba(0,0,0,0.35);padding:10px 16px;border-radius:10px;border:1px solid rgba(255,255,255,0.07);">0x71C94bE2a8F031D5e8421B7c92a4F</span>
        <span class="pill pill-red" style="font-size:13px;padding:8px 16px;">Urgency Pressure Trap</span>
      </div>
    </div>
    """)))

    # 5. Spoof Diff Macro Card (REAL vs FAKE)
    plates.append(("p05_spoof_diff_macro", 1280, 480, wrap_html(f"""
    <div class="card" style="width:1200px;padding:36px 42px;border-radius:22px;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:28px;">
        <span class="mono dim" style="font-size:12px;letter-spacing:0.1em;text-transform:uppercase;">Identity Spoofing Audit</span>
        <span class="pill pill-red">{SVG_ALERT} Character Substitution Detected</span>
      </div>
      <div style="display:flex;flex-direction:column;gap:18px;">
        <div style="display:flex;align-items:center;justify-content:space-between;padding:22px 26px;border-radius:14px;background:rgba(20,184,166,0.06);border:1px solid rgba(45,212,191,0.22);">
          <div>
            <div class="mono" style="font-size:11px;color:#5EEAD4;letter-spacing:0.08em;margin-bottom:6px;">REAL WINNER ON X</div>
            <div class="mono" style="font-size:38px;font-weight:600;letter-spacing:-0.02em;">@chlo<span style="color:#2DD4BF;">e</span>_builds</div>
          </div>
          <span class="pill pill-teal" style="font-size:13px;padding:8px 14px;">{SVG_CHECK} Legitimate Winner</span>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;padding:22px 26px;border-radius:14px;background:rgba(239,68,68,0.07);border:1px solid rgba(239,68,68,0.3);">
          <div>
            <div class="mono" style="font-size:11px;color:#FCA5A5;letter-spacing:0.08em;margin-bottom:6px;">FAKE IMPOSTER DM</div>
            <div class="mono" style="font-size:38px;font-weight:600;letter-spacing:-0.02em;">@chlo<span style="background:rgba(239,68,68,0.28);color:#FCA5A5;padding:0 8px;border-radius:8px;border:1px solid rgba(248,113,113,0.5);">3</span>_builds<span style="background:rgba(239,68,68,0.28);color:#FCA5A5;padding:0 8px;border-radius:8px;border:1px solid rgba(248,113,113,0.5);margin-left:4px;">_hq</span></div>
          </div>
          <span class="pill pill-red" style="font-size:13px;padding:8px 14px;">{SVG_ALERT} Spoof Account</span>
        </div>
      </div>
    </div>
    """)))

    # 6. Three Rapid Chaos Incident Cards
    incidents = [
        ("p06_chaos_wrong_chain", "@soren_fx", "Wrong Chain Sent", "Submitted a Solana base58 address instead of an EVM 0x wallet.", "9xQeWvG816bUx9EP... (SOL != EVM)", "pill-amber"),
        ("p06_chaos_doxxed", "@hana_ui", "Public Wallet Doxxed", "Replied publicly with main vault + CEX deposit missing memo tag.", "Public Balance Exposed &middot; Drainer Target", "pill-red"),
        ("p06_chaos_ghosted", "@sleepy_raf &middot; @airdrop_farm88", "2 Winners Ghosted", "72 hours elapsed with zero reply. $500 USDC sitting in limbo.", "72h Elapsed &middot; $500 Unclaimed", "pill-red"),
    ]
    for name, who, title, desc, foot, pcls in incidents:
        plates.append((name, 940, 360, wrap_html(f"""
        <div class="card" style="width:860px;padding:32px 36px;border-radius:20px;">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;">
            <span class="mono muted" style="font-size:15px;">{who}</span>
            <span class="pill {pcls}" style="font-size:12px;">{SVG_ALERT} {title}</span>
          </div>
          <div style="font-size:28px;font-weight:600;letter-spacing:-0.025em;margin-bottom:10px;">{title}</div>
          <div class="muted" style="font-size:16px;line-height:1.45;margin-bottom:20px;">{desc}</div>
          <div class="mono" style="font-size:13px;color:#CBD5E1;background:rgba(255,255,255,0.035);border:1px solid rgba(255,255,255,0.07);padding:11px 16px;border-radius:10px;">{foot}</div>
        </div>
        """)))

    # 7. Hostile X Timeline Thread
    plates.append(("p07_hostile_thread", 1120, 420, wrap_html(f"""
    <div class="card" style="width:1040px;padding:34px 38px;border-color:rgba(239,68,68,0.22);">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:22px;">
        <span class="mono" style="font-size:12px;color:#FCA5A5;letter-spacing:0.08em;">72 HOURS AFTER WINNER ANNOUNCEMENT</span>
        <span class="pill pill-red">Reputation Damage</span>
      </div>
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div style="background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.07);border-radius:14px;padding:18px 22px;">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
            <span style="font-weight:600;font-size:15px;">@0x_threadwatch <span class="dim" style="font-weight:400;">&middot; 14m</span></span>
            <span class="dim mono" style="font-size:12px;">248 likes &middot; 41 reposts</span>
          </div>
          <div style="font-size:19px;color:#F1F5F9;">"Three days later and still no payout on-chain? Fake engagement farm. Calling this a rug."</div>
        </div>
        <div style="background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.06);border-radius:14px;padding:14px 22px;display:flex;align-items:center;justify-content:space-between;">
          <span style="font-size:15px;color:#94A3B8;">@degen_scout: "Still waiting on tx hash... unfollowed."</span>
          <span class="mono dim" style="font-size:12px;">19 replies</span>
        </div>
      </div>
    </div>
    """)))

    # 8. Five Codex-Style Dark Identity Pills (highlight-ready individually)
    id_pills = [
        ("p08_pill_x", "x", "X (Twitter)", "@chloe_builds"),
        ("p08_pill_dc", "dc", "Discord", "tomas.gg"),
        ("p08_pill_tg", "tg", "Telegram", "@vince_0x"),
        ("p08_pill_gh", "gh", "GitHub", "elena.dev"),
        ("p08_pill_gm", "gm", "Email", "kenji@studio.io"),
    ]
    for name, pk, label, sample in id_pills:
        plates.append((name, 360, 150, wrap_html(f"""
        <div class="card" style="width:320px;padding:18px 22px;border-radius:16px;display:flex;align-items:center;gap:14px;border-color:rgba(45,212,191,0.28);background:linear-gradient(180deg,rgba(20,32,38,0.96),rgba(12,16,22,0.98));">
          <div style="width:42px;height:42px;border-radius:11px;background:rgba(20,184,166,0.14);border:1px solid rgba(45,212,191,0.32);display:flex;align-items:center;justify-content:center;color:#5EEAD4;">{ICON_MAP[pk]}</div>
          <div>
            <div style="font-size:15px;font-weight:600;letter-spacing:-0.01em;">{label}</div>
            <div class="mono" style="font-size:13px;color:#5EEAD4;margin-top:2px;">{sample}</div>
          </div>
        </div>
        """)))

    # 9. Full Dark Pvium P2ID Batch Dashboard (Filled & Funded states)
    def build_dashboard(mode: str):
        rows = ""
        for idx, (h, plat, pk, amt, _, _) in enumerate(WINNERS, 1):
            if mode == "funded":
                st = f'<span class="pill pill-teal" style="padding:3px 10px;font-size:11px;">{SVG_CHECK} Escrowed</span>'
            else:
                st = '<span class="pill pill-neutral" style="padding:3px 10px;font-size:11px;">Ready &middot; OAuth Bound</span>'
            rows += f"""
            <div style="display:grid;grid-template-columns:46px 1fr 120px 120px 180px;align-items:center;padding:10px 18px;border-bottom:1px solid rgba(255,255,255,0.045);font-size:13.5px;">
              <span class="mono dim">{idx:02d}</span>
              <span style="font-weight:500;color:#F1F5F9;">{h}</span>
              <span class="muted" style="display:flex;align-items:center;gap:6px;font-size:12.5px;">{ICON_MAP[pk]} {plat}</span>
              <span class="mono" style="font-weight:500;">{amt}</span>
              <div style="text-align:right;">{st}</div>
            </div>"""
        cta_bg = "linear-gradient(135deg,#0D9488,#14B8A6)" if mode == "ready" else "rgba(20,184,166,0.15)"
        cta_color = "#041614" if mode == "ready" else "#5EEAD4"
        cta_text = "Sign &amp; Lock $2,500 Batch" if mode == "ready" else "10 Winners Funded &middot; 40s &middot; 0 DMs"
        header_badge = '<span class="pill pill-teal">Refundable Smart Escrow &middot; 7d</span>' if mode == "ready" else '<span class="pill pill-teal">LIVE ON-CHAIN &middot; NON-CUSTODIAL</span>'
        return wrap_html(f"""
        <div class="card" style="width:1540px;height:860px;border-radius:22px;display:grid;grid-template-columns:250px 1fr;overflow:hidden;">
          <div style="background:#0B0C10;border-right:1px solid rgba(255,255,255,0.07);padding:24px 18px;display:flex;flex-direction:column;justify-content:space-between;">
            <div>
              <div style="display:flex;align-items:center;gap:11px;padding:4px 10px 26px;">
                <img src="{LOGO_B64}" style="height:28px;width:auto;display:block;"/>
                <span style="font-size:17px;font-weight:700;letter-spacing:-0.02em;">Pvium <span style="color:#2DD4BF;font-weight:500;">P2ID</span></span>
              </div>
              <div style="display:flex;flex-direction:column;gap:4px;font-size:13.5px;">
                <div style="padding:10px 12px;border-radius:10px;color:#8A93A2;">Overview</div>
                <div style="padding:10px 12px;border-radius:10px;background:rgba(20,184,166,0.11);border:1px solid rgba(45,212,191,0.22);color:#F8FAFC;font-weight:500;">Batch Payouts</div>
                <div style="padding:10px 12px;border-radius:10px;color:#8A93A2;">Smart Escrow</div>
                <div style="padding:10px 12px;border-radius:10px;color:#8A93A2;">OAuth Registry</div>
                <div style="padding:10px 12px;border-radius:10px;color:#8A93A2;">Auto-Refunds</div>
              </div>
            </div>
            <div style="padding:14px;border-radius:12px;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.06);">
              <div style="font-size:13px;font-weight:600;">@devon_trades</div>
              <div class="mono dim" style="font-size:11px;margin-top:3px;">0x4A1c...89E2 &middot; Connected</div>
            </div>
          </div>
          <div style="padding:26px 32px;display:flex;flex-direction:column;justify-content:space-between;background:radial-gradient(ellipse at 70% 0%, rgba(20,184,166,0.06), transparent 55%);">
            <div>
              <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;">
                <div>
                  <div style="font-size:22px;font-weight:600;letter-spacing:-0.025em;">10-Winner Community Giveaway</div>
                  <div class="muted" style="font-size:13px;margin-top:3px;">Pay verified social handles directly &mdash; zero 0x address collection required</div>
                </div>
                {header_badge}
              </div>
              <div style="border:1px solid rgba(255,255,255,0.075);border-radius:14px;overflow:hidden;background:rgba(10,12,16,0.65);">
                <div style="display:grid;grid-template-columns:46px 1fr 120px 120px 180px;padding:10px 18px;border-bottom:1px solid rgba(255,255,255,0.07);font-size:11px;text-transform:uppercase;letter-spacing:0.08em;color:#64748B;background:rgba(255,255,255,0.02);">
                  <span>#</span><span>Recipient Handle</span><span>Platform</span><span>Amount</span><span style="text-align:right;">Verification</span>
                </div>
                {rows}
              </div>
            </div>
            <div style="display:flex;align-items:center;justify-content:space-between;padding-top:18px;border-top:1px solid rgba(255,255,255,0.07);">
              <div style="display:flex;align-items:center;gap:28px;">
                <div><div class="dim" style="font-size:11px;text-transform:uppercase;letter-spacing:0.06em;">Total Pool</div><div class="mono" style="font-size:22px;font-weight:700;">$2,500.00 USDC</div></div>
                <div><div class="dim" style="font-size:11px;text-transform:uppercase;letter-spacing:0.06em;">Claim Window</div><div style="font-size:16px;font-weight:600;color:#5EEAD4;">7 Days &middot; Auto-Refund</div></div>
                <div><div class="dim" style="font-size:11px;text-transform:uppercase;letter-spacing:0.06em;">Custody</div><div style="font-size:16px;font-weight:600;">Non-Custodial</div></div>
              </div>
              <div style="padding:14px 26px;border-radius:12px;background:{cta_bg};color:{cta_color};font-size:15px;font-weight:700;letter-spacing:-0.01em;border:1px solid rgba(45,212,191,0.35);">{cta_text}</div>
            </div>
          </div>
        </div>
        """)

    plates.append(("p09_dashboard_ready", 1620, 920, build_dashboard("ready")))
    plates.append(("p09_dashboard_funded", 1620, 920, build_dashboard("funded")))

    # 10. Giant Tactile Glowing Toggle Switch (Winning Hunter Shot #13 signature!)
    for st_name, is_on in [("p10_toggle_off", False), ("p10_toggle_on", True)]:
        track_bg = "linear-gradient(135deg,#0D9488 0%,#2DD4BF 100%)" if is_on else "linear-gradient(180deg,#1B1E28 0%,#12141B 100%)"
        track_shadow = "0 0 70px rgba(20,184,166,0.55), inset 0 2px 4px rgba(255,255,255,0.35)" if is_on else "inset 0 4px 12px rgba(0,0,0,0.65), 0 12px 32px rgba(0,0,0,0.5)"
        knob_left = "146px" if is_on else "12px"
        sub_txt = "ENABLED &middot; 7-Day Auto-Refund Window Active" if is_on else "Direct Send &middot; Tap to Enable Smart Escrow"
        sub_col = "#5EEAD4" if is_on else "#64748B"
        plates.append((st_name, 960, 440, wrap_html(f"""
        <div style="display:flex;flex-direction:column;align-items:center;gap:26px;">
          <div style="font-size:28px;font-weight:600;letter-spacing:-0.03em;color:#F8FAFC;">Refundable Smart Escrow</div>
          <div style="width:276px;height:142px;border-radius:999px;background:{track_bg};border:1px solid rgba(255,255,255,0.18);box-shadow:{track_shadow};position:relative;">
            <div style="width:118px;height:118px;border-radius:50%;position:absolute;top:11px;left:{knob_left};background:linear-gradient(180deg,#FFFFFF 0%,#DCE6EE 100%);box-shadow:0 8px 24px rgba(0,0,0,0.45);"></div>
          </div>
          <div class="mono" style="font-size:14px;color:{sub_col};letter-spacing:0.04em;">{sub_txt}</div>
        </div>
        """)))

    # 11. Codex-Style Floating 3D Non-Custodial Vault Tablet (Codex 00:13.500 signature!)
    plates.append(("p11_vault_tablet", 1480, 880, wrap_html(f"""
    <div style="width:1380px;height:800px;border-radius:26px;padding:12px;background:linear-gradient(180deg,#1F2330 0%,#0E1017 100%);border:1px solid rgba(255,255,255,0.14);box-shadow:0 40px 100px rgba(0,0,0,0.75);">
      <div style="width:100%;height:100%;border-radius:18px;background:#0A0C11;border:1px solid rgba(255,255,255,0.06);padding:34px 40px;display:flex;flex-direction:column;justify-content:space-between;background-image:radial-gradient(ellipse at 50% 100%, rgba(20,184,166,0.12), transparent 60%);">
        <div style="display:flex;align-items:center;justify-content:space-between;">
          <div style="display:flex;align-items:center;gap:12px;">
            <img src="{LOGO_B64}" style="height:28px;"/>
            <span style="font-size:18px;font-weight:600;letter-spacing:-0.02em;">Pvium Non-Custodial Vault</span>
            <span class="mono dim" style="font-size:13px;">0x9F4a...E71B</span>
          </div>
          <span class="pill pill-teal" style="padding:7px 14px;font-size:12.5px;">{SVG_SHIELD} Signed Strictly by @devon_trades</span>
        </div>
        <div style="display:grid;grid-template-columns:1.35fr 0.65fr;gap:24px;flex:1;margin:26px 0;">
          <div style="background:rgba(255,255,255,0.025);border:1px solid rgba(255,255,255,0.07);border-radius:16px;padding:28px;display:flex;flex-direction:column;justify-content:space-between;">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;">
              <div>
                <div class="dim" style="font-size:12px;text-transform:uppercase;letter-spacing:0.08em;">Locked Escrow Balance</div>
                <div class="tabnum" style="font-size:52px;font-weight:700;letter-spacing:-0.04em;margin-top:6px;">$2,500.00 <span class="dim" style="font-size:22px;">USDC</span></div>
              </div>
              <span class="pill pill-teal">Zero Platform Custody</span>
            </div>
            <svg viewBox="0 0 640 170" style="width:100%;height:170px;margin-top:12px;">
              <defs>
                <linearGradient id="areaG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#14B8A6" stop-opacity="0.34"/>
                  <stop offset="100%" stop-color="#14B8A6" stop-opacity="0"/>
                </linearGradient>
              </defs>
              <path d="M0 140 Q90 132 160 110 T320 74 T480 48 T640 24 L640 170 L0 170 Z" fill="url(#areaG)"/>
              <path d="M0 140 Q90 132 160 110 T320 74 T480 48 T640 24" fill="none" stroke="#2DD4BF" stroke-width="2.5"/>
              <circle cx="640" cy="24" r="5" fill="#5EEAD4"/>
            </svg>
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;padding-top:16px;border-top:1px solid rgba(255,255,255,0.06);">
              <div><div class="dim" style="font-size:11px;">WINNERS LOCKED</div><div class="mono" style="font-size:18px;font-weight:600;margin-top:4px;">10 / 10</div></div>
              <div><div class="dim" style="font-size:11px;">EXECUTION TIME</div><div class="mono" style="font-size:18px;font-weight:600;margin-top:4px;color:#5EEAD4;">40 sec</div></div>
              <div><div class="dim" style="font-size:11px;">DMS SENT</div><div class="mono" style="font-size:18px;font-weight:600;margin-top:4px;">0</div></div>
            </div>
          </div>
          <div style="background:rgba(255,255,255,0.025);border:1px solid rgba(255,255,255,0.07);border-radius:16px;padding:28px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;">
            <div style="position:relative;width:210px;height:210px;display:flex;align-items:center;justify-content:center;">
              <svg viewBox="0 0 180 180" style="width:210px;height:210px;transform:rotate(-90deg);">
                <circle cx="90" cy="90" r="74" fill="none" stroke="rgba(255,255,255,0.07)" stroke-width="12"/>
                <circle cx="90" cy="90" r="74" fill="none" stroke="#14B8A6" stroke-width="12" stroke-dasharray="465" stroke-dashoffset="0" stroke-linecap="round"/>
              </svg>
              <div style="position:absolute;text-align:center;">
                <div class="tabnum" style="font-size:44px;font-weight:700;letter-spacing:-0.03em;">100%</div>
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
    """)))

    # 12. OAuth Imposter Intercept (Try -> Blocked)
    plates.append(("p12_oauth_imposter_try", 1080, 520, wrap_html(f"""
    <div class="card" style="width:1000px;padding:38px 42px;border-radius:22px;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:26px;">
        <div style="display:flex;align-items:center;gap:10px;"><img src="{LOGO_B64}" style="height:24px;"/><span style="font-weight:600;">Pvium Claim Gate</span></div>
        <span class="pill pill-amber">Verifying X OAuth Token...</span>
      </div>
      <div style="font-size:26px;font-weight:600;letter-spacing:-0.02em;margin-bottom:22px;">Claiming Slice #01 &middot; $250.00 USDC</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
        <div style="background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.07);border-radius:14px;padding:20px;">
          <div class="dim mono" style="font-size:11px;">REQUIRED HANDLE</div>
          <div class="mono" style="font-size:24px;font-weight:600;margin-top:8px;">@chloe_builds</div>
        </div>
        <div style="background:rgba(245,158,11,0.06);border:1px solid rgba(245,158,11,0.25);border-radius:14px;padding:20px;">
          <div class="mono" style="font-size:11px;color:#FCD34D;">ATTEMPTING SIGN-IN</div>
          <div class="mono" style="font-size:24px;font-weight:600;margin-top:8px;color:#FDE68A;">@chlo3_builds_hq</div>
        </div>
      </div>
    </div>
    """)))

    plates.append(("p12_oauth_imposter_blocked", 1080, 540, wrap_html(f"""
    <div class="card" style="width:1000px;padding:38px 42px;border-radius:22px;border-color:rgba(239,68,68,0.45);background:linear-gradient(180deg,rgba(32,14,18,0.98),rgba(14,11,16,0.99));">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px;">
        <span class="pill pill-red" style="font-size:13px;padding:7px 14px;">{SVG_LOCK} ACCESS DENIED &middot; OAUTH MISMATCH</span>
        <span class="mono dim" style="font-size:12px;">ERR_HANDLE_HASH_DIFF</span>
      </div>
      <div style="font-size:34px;font-weight:700;letter-spacing:-0.03em;color:#FCA5A5;margin-bottom:10px;">Imposter Blocked Instantly.</div>
      <div class="muted" style="font-size:16px;margin-bottom:24px;">Cryptographic OAuth binds this $250 slice strictly to verified <span class="mono" style="color:#F8FAFC;">@chloe_builds</span>.</div>
      <div style="display:flex;align-items:center;justify-content:space-between;background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.3);border-radius:12px;padding:16px 22px;">
        <span class="mono" style="font-size:16px;color:#FCA5A5;">Presented: @chlo3_builds_hq &ne; @chloe_builds</span>
        <span class="pill pill-teal">$250 Safe in Vault</span>
      </div>
    </div>
    """)))

    # 13. Real Chloe 1-Click OAuth Verified
    plates.append(("p13_chloe_oauth", 1080, 500, wrap_html(f"""
    <div class="card" style="width:1000px;padding:38px 42px;border-radius:22px;border-color:rgba(45,212,191,0.3);">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px;">
        <div style="display:flex;align-items:center;gap:10px;"><img src="{LOGO_B64}" style="height:24px;"/><span style="font-weight:600;">Pvium P2ID Claim</span></div>
        <span class="pill pill-teal" style="font-size:13px;padding:7px 14px;">{SVG_CHECK} X OAuth Verified</span>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;padding:24px 28px;border-radius:16px;background:rgba(20,184,166,0.08);border:1px solid rgba(45,212,191,0.25);margin-bottom:24px;">
        <div>
          <div class="dim" style="font-size:12px;">VERIFIED RECIPIENT</div>
          <div class="mono" style="font-size:30px;font-weight:700;margin-top:4px;">@chloe_builds</div>
        </div>
        <div style="text-align:right;">
          <div class="dim" style="font-size:12px;">READY TO CLAIM</div>
          <div class="tabnum" style="font-size:36px;font-weight:700;color:#5EEAD4;">$250.00 <span style="font-size:18px;">USDC</span></div>
        </div>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;">
        <span class="muted" style="font-size:14px;">Zero public wallet reply &middot; Zero address doxxing</span>
        <span style="padding:12px 24px;border-radius:11px;background:linear-gradient(135deg,#0D9488,#14B8A6);color:#041614;font-weight:700;font-size:15px;">1-Click Claim &rarr;</span>
      </div>
    </div>
    """)))

    # 14. Chloe Payout Choice Cards (Wallet vs Local Bank)
    plates.append(("p14_payout_wallet", 620, 390, wrap_html(f"""
    <div class="card" style="width:550px;padding:32px 34px;border-radius:20px;border-color:rgba(45,212,191,0.32);">
      <div style="width:48px;height:48px;border-radius:13px;background:rgba(20,184,166,0.14);border:1px solid rgba(45,212,191,0.3);display:flex;align-items:center;justify-content:center;color:#5EEAD4;margin-bottom:20px;">{SVG_WALLET}</div>
      <div style="font-size:25px;font-weight:600;letter-spacing:-0.02em;margin-bottom:8px;">Private Wallet</div>
      <div class="muted" style="font-size:15px;line-height:1.45;margin-bottom:22px;">Claim privately to any EVM wallet without ever posting your 0x address on X.</div>
      <span class="pill pill-teal">Zero Public Doxxing &middot; Instant</span>
    </div>
    """)))
    plates.append(("p14_payout_bank", 620, 390, wrap_html(f"""
    <div class="card" style="width:550px;padding:32px 34px;border-radius:20px;border-color:rgba(255,255,255,0.14);">
      <div style="width:48px;height:48px;border-radius:13px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);display:flex;align-items:center;justify-content:center;color:#E2E8F0;margin-bottom:20px;">{SVG_BANK}</div>
      <div style="font-size:25px;font-weight:600;letter-spacing:-0.02em;margin-bottom:8px;">Local Bank Payout</div>
      <div class="muted" style="font-size:15px;line-height:1.45;margin-bottom:22px;">Off-ramp directly to a local bank account across 60+ supported countries.</div>
      <span class="pill pill-neutral">60+ Countries &middot; Direct Settlement</span>
    </div>
    """)))

    # 15. Chloe Settled Receipt
    plates.append(("p15_chloe_settled", 1040, 440, wrap_html(f"""
    <div class="card" style="width:960px;padding:36px 42px;border-radius:22px;border-color:rgba(45,212,191,0.38);background:linear-gradient(180deg,rgba(14,28,31,0.98),rgba(10,13,18,0.99));">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:22px;">
        <span class="pill pill-teal" style="font-size:13px;padding:7px 14px;">{SVG_CHECK} SETTLED IN 4.2 SECONDS</span>
        <span class="mono muted" style="font-size:13px;">@chloe_builds</span>
      </div>
      <div class="tabnum" style="font-size:54px;font-weight:700;letter-spacing:-0.04em;color:#F8FAFC;margin-bottom:14px;">+$250.00 <span style="font-size:24px;color:#5EEAD4;">USDC</span></div>
      <div style="display:flex;gap:14px;flex-wrap:wrap;">
        <span class="pill pill-neutral">0 Public Wallet Exposure</span>
        <span class="pill pill-neutral">0 DM Threads</span>
        <span class="pill pill-teal">OAuth Cryptographic Proof</span>
      </div>
    </div>
    """)))

    # 16. Auto-Refund Expired -> Refunded
    plates.append(("p16_refund_expired", 1220, 520, wrap_html(f"""
    <div class="card" style="width:1140px;padding:36px 42px;border-radius:22px;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px;">
        <span class="mono dim" style="font-size:12px;letter-spacing:0.08em;">ESCROW EXPIRY MONITOR &middot; DAY 7</span>
        <span class="pill pill-amber">{SVG_CLOCK} 00d 00h 00m 00s &middot; EXPIRED</span>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:24px;">
        <div style="background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.07);border-radius:14px;padding:20px 24px;display:flex;justify-content:space-between;align-items:center;">
          <div><div style="font-size:18px;font-weight:600;">@sleepy_raf</div><div class="dim" style="font-size:12px;margin-top:3px;">Unclaimed &middot; 7d elapsed</div></div>
          <span class="mono" style="font-size:18px;color:#FCD34D;">$250.00</span>
        </div>
        <div style="background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.07);border-radius:14px;padding:20px 24px;display:flex;justify-content:space-between;align-items:center;">
          <div><div style="font-size:18px;font-weight:600;">@airdrop_farm88</div><div class="dim" style="font-size:12px;margin-top:3px;">Unclaimed &middot; 7d elapsed</div></div>
          <span class="mono" style="font-size:18px;color:#FCD34D;">$250.00</span>
        </div>
      </div>
      <div style="background:rgba(20,184,166,0.09);border:1px solid rgba(45,212,191,0.32);border-radius:14px;padding:20px 26px;display:flex;align-items:center;justify-content:space-between;">
        <div>
          <div style="font-size:20px;font-weight:600;color:#5EEAD4;">$500.00 USDC Auto-Refunded &rarr; @devon_trades</div>
          <div class="muted" style="font-size:13px;margin-top:4px;">Smart contract returns unclaimed slices automatically &middot; $0 Lost</div>
        </div>
        <span class="pill pill-teal" style="font-size:13px;padding:8px 14px;">{SVG_CHECK} Refunded</span>
      </div>
    </div>
    """)))

    # 17. Codex-Style Tactile 3D Beveled Dark Keycaps (Drop / Lock / Claim)
    for kname, kword in [("p17_keycap_drop", "Drop"), ("p17_keycap_lock", "Lock"), ("p17_keycap_claim", "Claim")]:
        plates.append((kname, 460, 280, wrap_html(f"""
        <div style="padding:18px 46px;border-radius:20px;background:linear-gradient(180deg,#262934 0%,#14161D 62%,#0D0F14 100%);border:1px solid rgba(255,255,255,0.16);box-shadow:inset 0 2px 1px rgba(255,255,255,0.18), inset 0 -6px 10px rgba(0,0,0,0.65), 0 18px 42px rgba(0,0,0,0.75);font-size:66px;font-weight:600;letter-spacing:-0.03em;color:#F8FAFC;">
          {kword}
        </div>
        """)))

    # 18. Minimal Speaker Indicator Pills (ZERO cartoon box!)
    speakers = [
        ("p18_spk_devon", "D", "Devon", "@devon_trades", "#2DD4BF"),
        ("p18_spk_imposter", "!", "Imposter", "@chlo3_builds_hq", "#F87171"),
        ("p18_spk_chloe", "C", "Chloe", "@chloe_builds", "#5EEAD4"),
    ]
    for sname, init, who, hdl, col in speakers:
        plates.append((sname, 440, 100, wrap_html(f"""
        <div style="display:inline-flex;align-items:center;gap:12px;padding:10px 18px 10px 12px;border-radius:999px;background:rgba(15,17,24,0.92);border:1px solid rgba(255,255,255,0.1);box-shadow:0 12px 32px rgba(0,0,0,0.55);">
          <div style="width:34px;height:34px;border-radius:50%;background:{col}22;border:1px solid {col}66;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:14px;color:{col};">{init}</div>
          <div>
            <div style="font-size:13px;font-weight:600;line-height:1.2;">{who} <span class="mono muted" style="font-weight:400;font-size:12px;">{hdl}</span></div>
          </div>
          <div style="display:flex;align-items:center;gap:3px;margin-left:6px;">
            <span style="width:3px;height:10px;border-radius:2px;background:{col};"></span>
            <span style="width:3px;height:16px;border-radius:2px;background:{col};"></span>
            <span style="width:3px;height:8px;border-radius:2px;background:{col};opacity:0.7;"></span>
          </div>
        </div>
        """)))

    # 19. Crisp macOS Pointer Cursor
    plates.append(("p19_cursor", 96, 96, wrap_html("""
    <svg viewBox="0 0 64 64" width="64" height="64" style="filter:drop-shadow(0 6px 10px rgba(0,0,0,0.65));">
      <path d="M14 8 L14 52 L25 41 L33 56 L40 52 L32 37 L47 37 Z" fill="#FFFFFF" stroke="#090A0E" stroke-width="3.2" stroke-linejoin="round"/>
    </svg>
    """)))

    return plates


def render_one(item):
    name, w, h, html = item
    html_file = HTML_DIR / f"{name}.html"
    png_file = OUT_DIR / f"{name}.png"
    html_file.write_text(html, encoding="utf-8")
    cmd = [
        str(CHROME_EXE),
        "--headless=new",
        "--disable-gpu",
        "--hide-scrollbars",
        "--default-background-color=00000000",
        "--force-device-scale-factor=2",
        f"--window-size={w},{h}",
        f"--screenshot={png_file}",
        html_file.as_uri(),
    ]
    res = subprocess.run(cmd, capture_output=True, text=True, timeout=30)
    if res.returncode != 0 or not png_file.exists():
        raise RuntimeError(f"Failed {name}: {res.stderr}")
    return f"{name}.png ({png_file.stat().st_size // 1024} KB)"


if __name__ == "__main__":
    items = make_plates()
    print(f"Rendering {len(items)} Retina 2x HTML/CSS dark SaaS plates via Chromium...")
    with ThreadPoolExecutor(max_workers=4) as ex:
        for msg in ex.map(render_one, items):
            print("  OK:", msg)
    print("ALL PLATES DONE!")
