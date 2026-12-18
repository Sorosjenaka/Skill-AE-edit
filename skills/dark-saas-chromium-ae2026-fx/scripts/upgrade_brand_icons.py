import pathlib
import sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageDraw

ROOT = pathlib.Path(r"c:\Users\Refalia\Downloads\Video Motion")
OUT_DIR = ROOT / "pvium_ae_studio" / "kol_dark_v2" / "plates"
sys.path.insert(0, str(ROOT / "pvium_ae_studio" / "kol_dark_v2"))
import render_ui_plates as rp

# ==============================================================================
# 100% AUTHENTIC REAL-APP BRAND SQUIRCLE ICONS (ZERO monochrome teal AI slop!)
# ==============================================================================
def app_icon(pk: str, size: int = 44) -> str:
    r = max(6, int(size * 0.26))
    inner = int(size * 0.56)
    if pk == "x":
        return f'''<div style="width:{size}px;height:{size}px;border-radius:{r}px;background:#000000;border:1px solid rgba(255,255,255,0.22);display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;box-shadow:0 4px 12px rgba(0,0,0,0.45);">
          <svg viewBox="0 0 24 24" width="{inner}" height="{inner}" fill="#FFFFFF"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
        </div>'''
    if pk == "dc":
        return f'''<div style="width:{size}px;height:{size}px;border-radius:{r}px;background:#5865F2;border:1px solid rgba(255,255,255,0.16);display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;box-shadow:0 4px 14px rgba(88,101,242,0.35);">
          <svg viewBox="0 0 24 24" width="{int(size*0.60)}" height="{int(size*0.60)}" fill="#FFFFFF"><path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028z"/></svg>
        </div>'''
    if pk == "tg":
        return f'''<div style="width:{size}px;height:{size}px;border-radius:{r}px;background:linear-gradient(180deg,#2AABEE 0%,#229ED9 100%);border:1px solid rgba(255,255,255,0.18);display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;box-shadow:0 4px 14px rgba(42,171,238,0.34);">
          <svg viewBox="0 0 24 24" width="{int(size*0.58)}" height="{int(size*0.58)}" fill="#FFFFFF"><path d="M20.665 3.717l-17.73 6.837c-1.21.486-1.203 1.161-.222 1.462l4.552 1.42 10.532-6.645c.498-.303.953-.14.579.192l-8.533 7.701h-.002l.002.001-.314 4.692c.46 0 .663-.211.921-.46l2.211-2.15 4.599 3.397c.848.467 1.457.227 1.668-.785l3.019-14.228c.309-1.239-.473-1.8-1.282-1.434z"/></svg>
        </div>'''
    if pk == "gh":
        return f'''<div style="width:{size}px;height:{size}px;border-radius:{r}px;background:#24292F;border:1px solid rgba(255,255,255,0.20);display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;box-shadow:0 4px 12px rgba(0,0,0,0.5);">
          <svg viewBox="0 0 24 24" width="{int(size*0.62)}" height="{int(size*0.62)}" fill="#FFFFFF"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
        </div>'''
    if pk == "gm":
        # Authentic multi-color Gmail M icon on clean white app squircle
        return f'''<div style="width:{size}px;height:{size}px;border-radius:{r}px;background:#FFFFFF;border:1px solid rgba(255,255,255,0.25);display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;box-shadow:0 4px 12px rgba(0,0,0,0.4);">
          <svg viewBox="0 0 48 48" width="{int(size*0.66)}" height="{int(size*0.66)}">
            <path fill="#4285F4" d="M6 39V17.5l8 6V39H9c-1.66 0-3-1.34-3-3z"/>
            <path fill="#34A853" d="M42 39V17.5l-8 6V39h5c1.66 0 3-1.34 3-3z"/>
            <path fill="#FBBC05" d="M34 23.5V11l8-6v12.5l-8 6z"/>
            <path fill="#EA4335" d="M14 23.5V11l10 7.5L34 11v12.5L24 31l-10-7.5z"/>
            <path fill="#C5221F" d="M6 17.5V11c0-2.46 2.81-3.87 4.8-2.4L14 11v12.5l-8-6z"/>
          </svg>
        </div>'''
    return ""

updates = []

# 1. Neutral Dark Obsidian Identity Pills with 100% REAL Brand Colors (ZERO teal-tinted cards!)
id_pills = [
    ("p08_pill_x",  "x",  "X",        "@chloe_builds",   "rgba(255,255,255,0.16)"),
    ("p08_pill_dc", "dc", "Discord",  "tomas.gg",        "rgba(88,101,242,0.34)"),
    ("p08_pill_tg", "tg", "Telegram", "@vince_0x",       "rgba(42,171,238,0.34)"),
    ("p08_pill_gh", "gh", "GitHub",   "elena.dev",       "rgba(255,255,255,0.16)"),
    ("p08_pill_gm", "gm", "Gmail",    "kenji@studio.io", "rgba(234,67,53,0.30)"),
]
for name, pk, label, sample, rim in id_pills:
    updates.append((name, 560, 220, rp.wrap_html(f"""
    <div style="width:348px;padding:18px 22px;border-radius:16px;display:flex;align-items:center;gap:15px;background:linear-gradient(180deg,#181A21 0%,#101218 100%);border:1px solid {rim};box-shadow:inset 0 1px 0 rgba(255,255,255,0.09), 0 20px 48px rgba(0,0,0,0.62);">
      {app_icon(pk, 46)}
      <div>
        <div style="font-size:15.5px;font-weight:600;letter-spacing:-0.015em;color:#F8FAFC;">{label}</div>
        <div class="mono" style="font-size:13.5px;color:#9CA3AF;margin-top:3px;">{sample}</div>
      </div>
    </div>
    """)))

# 2. Pool Hero Card with authentic black/white X badge
updates.append(("p01_pool_hero", 1120, 320, rp.wrap_html(f"""
<div class="card" style="width:1040px;padding:34px 42px;display:flex;align-items:center;justify-content:space-between;">
  <div>
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;">
      {app_icon("x", 38)}
      <div>
        <div style="font-size:15px;font-weight:600;letter-spacing:-0.01em;display:flex;align-items:center;gap:8px;">
          Devon <span class="mono muted" style="font-weight:400;font-size:13px;">@devon_trades</span>
          <span class="pill pill-neutral" style="padding:3px 9px;font-size:11px;">Giveaway Host</span>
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

# 3. 5 Fanned 3D Winner Cards with authentic X & Discord Blurple app icons!
card_winners = [
    ("@chloe_builds", "X", "x", "Winner #01"),
    ("tomas.gg", "Discord", "dc", "Winner #02"),
    ("@soren_fx", "X", "x", "Winner #03"),
    ("@hana_ui", "X", "x", "Winner #04"),
    ("milo#804", "Discord", "dc", "Winner #05"),
]
for idx, (handle, plat, pk, rank) in enumerate(card_winners, 1):
    updates.append((f"p02_winner_card_{idx}", 480, 260, rp.wrap_html(f"""
    <div class="card" style="width:420px;padding:24px 26px;border-radius:18px;position:relative;overflow:hidden;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;">
        <span class="mono dim" style="font-size:11px;text-transform:uppercase;letter-spacing:0.08em;">{rank}</span>
        <span class="pill pill-neutral" style="padding:4px 10px;font-size:11px;">{plat}</span>
      </div>
      <div style="display:flex;align-items:center;gap:14px;margin-bottom:20px;">
        {app_icon(pk, 44)}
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

# 4. Dark DM Inbox with authentic X & Discord Blurple icons
rows_html = ""
for i, (h, plat, pk, amt, st, cls) in enumerate(rp.WINNERS[:7]):
    badge = f'<span class="pill pill-red" style="padding:3px 9px;font-size:11px;">{st}</span>' if cls == "err" else (
        f'<span class="pill pill-amber" style="padding:3px 9px;font-size:11px;">{st}</span>' if cls == "warn" else
        f'<span class="pill pill-neutral" style="padding:3px 9px;font-size:11px;">{st}</span>'
    )
    active = "background:rgba(255,255,255,0.05);" if i == 1 else ""
    rows_html += f"""
    <div style="display:flex;align-items:center;justify-content:space-between;padding:11px 14px;border-radius:10px;{active}">
      <div style="display:flex;align-items:center;gap:11px;">
        {app_icon(pk, 26)}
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
          <div style="display:flex;align-items:center;gap:14px;">
            {app_icon("dc", 40)}
            <div>
              <div style="font-size:20px;font-weight:600;letter-spacing:-0.02em;">tomas.gg</div>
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

# 5. Full Pvium P2ID Batch Dashboard (Ready & Funded) with authentic X & Discord Blurple icons!
def build_real_dashboard(mode: str):
    rows = ""
    for idx, (h, plat, pk, amt, _, _) in enumerate(rp.WINNERS, 1):
        if mode == "funded":
            st = f'<span class="pill pill-teal" style="padding:3px 10px;font-size:11px;">{rp.SVG_CHECK} Escrowed</span>'
        else:
            st = '<span class="pill pill-neutral" style="padding:3px 10px;font-size:11px;">Ready &middot; OAuth Bound</span>'
        rows += f"""
        <div style="display:grid;grid-template-columns:46px 1fr 140px 120px 180px;align-items:center;padding:9px 18px;border-bottom:1px solid rgba(255,255,255,0.045);font-size:13.5px;">
          <span class="mono dim">{idx:02d}</span>
          <span style="font-weight:500;color:#F1F5F9;">{h}</span>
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
        <div style="padding:14px;border-radius:12px;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.06);display:flex;align-items:center;gap:10px;">
          {app_icon("x", 30)}
          <div>
            <div style="font-size:13px;font-weight:600;">@devon_trades</div>
            <div class="mono dim" style="font-size:11px;margin-top:2px;">0x4A1c...89E2</div>
          </div>
        </div>
      </div>
      <div style="padding:26px 32px;display:flex;flex-direction:column;justify-content:space-between;background:radial-gradient(ellipse at 70% 0%, rgba(255,255,255,0.025), transparent 55%);">
        <div>
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;">
            <div>
              <div style="font-size:22px;font-weight:600;letter-spacing:-0.025em;">10-Winner Community Giveaway</div>
              <div class="muted" style="font-size:13px;margin-top:3px;">Pay verified social handles directly &mdash; zero 0x address collection required</div>
            </div>
            {header_badge}
          </div>
          <div style="border:1px solid rgba(255,255,255,0.075);border-radius:14px;overflow:hidden;background:rgba(10,12,16,0.65);">
            <div style="display:grid;grid-template-columns:46px 1fr 140px 120px 180px;padding:10px 18px;border-bottom:1px solid rgba(255,255,255,0.07);font-size:11px;text-transform:uppercase;letter-spacing:0.08em;color:#64748B;background:rgba(255,255,255,0.02);">
              <span>#</span><span>Recipient Handle</span><span>Platform</span><span>Amount</span><span style="text-align:right;">Verification</span>
            </div>
            {rows}
          </div>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;padding-top:18px;border-top:1px solid rgba(255,255,255,0.07);">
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

# 6. Chloe OAuth modal with authentic X app icon
updates.append(("p13_chloe_oauth", 1080, 500, rp.wrap_html(f"""
<div class="card" style="width:1000px;padding:38px 42px;border-radius:22px;">
  <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px;">
    <div style="display:flex;align-items:center;gap:10px;"><img src="{rp.LOGO_B64}" style="height:24px;"/><span style="font-weight:600;">Pvium P2ID Claim</span></div>
    <span class="pill pill-teal" style="font-size:13px;padding:7px 14px;">{rp.SVG_CHECK} X OAuth Verified</span>
  </div>
  <div style="display:flex;align-items:center;justify-content:space-between;padding:24px 28px;border-radius:16px;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.08);margin-bottom:24px;">
    <div style="display:flex;align-items:center;gap:16px;">
      {app_icon("x", 48)}
      <div>
        <div class="dim" style="font-size:12px;">VERIFIED RECIPIENT</div>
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

print(f"Upgrading {len(updates)} plates with 100% authentic real-app brand icons...")
with ThreadPoolExecutor(max_workers=4) as ex:
    for msg in ex.map(rp.render_one, updates):
        print("  OK:", msg)

# Mini QC sheet of upgraded brand-authentic plates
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
sheet.save(r"pvium_ae_studio\kol_dark_v2\plates_brand_real_qc.jpg", quality=92)
print("Saved plates_brand_real_qc.jpg")
