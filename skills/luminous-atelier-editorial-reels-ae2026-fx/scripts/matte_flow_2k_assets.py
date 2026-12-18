import pathlib
import cv2
import numpy as np

ROOT = pathlib.Path(r"C:\Users\Refalia\Downloads\Video Motion\wakaf_editorial_studio")
ASSETS = ROOT / "assets"
HF_ASSETS = ROOT / "hf_project" / "assets"
DL_DIR = pathlib.Path(r"C:\Users\Refalia\.gemini\antigravity\brain\994b7c66-fb4e-4444-b634-1a3ce0798326\browser_sandbox\downloads")

MAP = [
    ("v4_m1_tanah_bangunan",    "Concrete_building_and_empty_land_6eeb6352.jpg",      False),
    ("v4_m2_orang_kaya",        "Businessman_holding_briefcase_an__31006f61.jpg",     False),
    ("v4_m2_hp_transfer",       "Person_holding_smartphone_with_c__a91cee3d.jpg",     False),
    ("v4_m3_orang_tua",         "Elderly_grandfather_leaning_on_cane_046b0ecd.jpg",   False),
    ("v4_m3_anak_muda_coworking","Creative_working_at_desk_53fa952f.jpg",             False),
    ("v4_m5_uang_mengendap",    "Locked_steel_safe_with_money_c8b6448f.jpg",          True),
    ("v4_m5_ranisa_aktif",      "Vendor_frying_snacks_at_stall_3179a98e.jpg",         False),
]


def matte_flow_magenta(src_path: pathlib.Path, dst_path: pathlib.Path, has_glass: bool = False):
    bgr = cv2.imread(str(src_path), cv2.IMREAD_COLOR)
    assert bgr is not None, f"Cannot read {src_path}"
    h, w = bgr.shape[:2]
    print(f"[RAW 2K CHECK] {dst_path.stem}: {w}x{h}", flush=True)

    b = bgr[:, :, 0].astype(np.float32)
    g = bgr[:, :, 1].astype(np.float32)
    r = bgr[:, :, 2].astype(np.float32)

    # Pure magenta key score: both R and B high, G low
    rb_min = np.minimum(r, b)
    rb_avg = 0.5 * (r + b)
    # Distance to true magenta (R=255, G=0, B=255) plus green deficiency
    magenta_score = rb_min - g

    # Soft alpha transition for crisp anti-aliased edges
    lo, hi = (42.0, 128.0) if not has_glass else (52.0, 138.0)
    alpha = 1.0 - np.clip((magenta_score - lo) / (hi - lo), 0.0, 1.0)

    # Flood-fill outer background + remove enclosed pure magenta pockets (between legs/arms/cane!)
    bg_seed = (magenta_score > 95.0).astype(np.uint8)
    ff = bg_seed.copy()
    mask = np.zeros((h + 2, w + 2), np.uint8)
    for sx, sy in [(0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1), (w // 2, 0), (0, h // 2), (w - 1, h // 2), (w // 2, h - 1)]:
        if ff[sy, sx] == 1:
            cv2.floodFill(ff, mask, (sx, sy), 2)
    outer_bg = (ff == 2)

    # Enclosed pure-magenta pockets (high R & B, very low G, high chroma)
    enclosed_mag = (magenta_score > 118.0) & (np.abs(r - b) < 55.0)
    is_bg = outer_bg | enclosed_mag
    fg_hard = (~is_bg).astype(np.float32)

    # Keep main subject + any floating significant components (e.g. floating gold coin above HP!)
    num_lbl, labels, stats, _ = cv2.connectedComponentsWithStats(fg_hard.astype(np.uint8), connectivity=8)
    if num_lbl > 1:
        max_area = int(stats[1:, cv2.CC_STAT_AREA].max())
        fg_keep = np.zeros_like(fg_hard)
        for lbl in range(1, num_lbl):
            area = int(stats[lbl, cv2.CC_STAT_AREA])
            if area >= max(600, int(max_area * 0.004)):
                fg_keep[labels == lbl] = 1.0
        fg_dil = cv2.dilate(fg_keep, np.ones((7, 7), np.uint8), iterations=1)
        alpha = np.where(fg_keep > 0.5, np.maximum(alpha, 0.99), alpha * fg_dil)
        # Re-clear enclosed magenta pockets inside fg_keep so holes between legs/arms stay transparent!
        alpha = np.where(enclosed_mag, 0.0, alpha)

    # Smooth feather + tight trim of fringe
    alpha = cv2.GaussianBlur(alpha, (3, 3), 0.65)
    alpha = np.clip((alpha - 0.06) / 0.90, 0.0, 1.0)

    # Strong RGB magenta despill on edges (AND on frosted glass cube / violet-free specular bounce!)
    spill = np.maximum(0.0, rb_min - g - 6.0)
    edge = ((alpha > 0.01) & (alpha < 0.995)).astype(np.float32)
    edge_wide = cv2.dilate(edge, np.ones((11, 11), np.uint8), iterations=1)
    # Also gently despill faint pink bounce anywhere on frosted glass / neutral surfaces
    despill_mask = edge_wide
    if has_glass:
        glass_pink = ((magenta_score > 14.0) & (np.abs(r - b) < 42.0)).astype(np.float32)
        despill_mask = np.maximum(edge_wide, glass_pink * 0.85)

    r_c = np.clip(r - spill * 0.92 * despill_mask, 0, 255)
    b_c = np.clip(b - spill * 0.92 * despill_mask, 0, 255)
    g_c = np.clip(g + spill * 0.16 * despill_mask, 0, 255)

    # Tight autocrop with 24px clean padding
    ys, xs = np.where(alpha > 0.05)
    y0, y1 = max(0, int(ys.min()) - 24), min(h, int(ys.max()) + 24)
    x0, x1 = max(0, int(xs.min()) - 24), min(w, int(xs.max()) + 24)

    rgba = np.dstack([
        b_c[y0:y1, x0:x1],
        g_c[y0:y1, x0:x1],
        r_c[y0:y1, x0:x1],
        alpha[y0:y1, x0:x1] * 255.0,
    ]).astype(np.uint8)

    # Resize down gracefully if >1200px so HyperFrames decodes ultra-fast with zero blur!
    ch, cw = rgba.shape[:2]
    if max(ch, cw) > 1200:
        sc = 1200.0 / max(ch, cw)
        rgba = cv2.resize(rgba, (int(cw * sc), int(ch * sc)), interpolation=cv2.INTER_AREA)

    cv2.imwrite(str(dst_path), rgba)
    cv2.imwrite(str(HF_ASSETS / dst_path.name), rgba)
    print(f"[MATTED OK] {dst_path.name} -> {rgba.shape[1]}x{rgba.shape[0]}", flush=True)
    return rgba


def build_qc_8up(matted):
    dio = cv2.imread(str(ASSETS / "wakaf_3d_diorama.png"), cv2.IMREAD_UNCHANGED)
    items = [
        ("1A. TANAH & BANGUNAN", matted["v4_m1_tanah_bangunan"]),
        ("1B. KEBUN MELON",      dio),
        ("2A. ORANG KAYA",       matted["v4_m2_orang_kaya"]),
        ("2B. TRANSFER HP 50K",  matted["v4_m2_hp_transfer"]),
        ("3A. ORANG TUA",        matted["v4_m3_orang_tua"]),
        ("3B. MUDA COWORKING",   matted["v4_m3_anak_muda_coworking"]),
        ("5A. UANG MENGENDAP",   matted["v4_m5_uang_mengendap"]),
        ("5B. RANISA AKTIF",     matted["v4_m5_ranisa_aktif"]),
    ]
    tiles = []
    for lbl, rgba in items:
        side = 512
        bg = np.full((side, side, 3), (239, 244, 246), dtype=np.uint8)  # Alabaster Ivory #F6F4EF
        hh, ww = rgba.shape[:2]
        sc = min((side - 82) / ww, (side - 82) / hh)
        nw, nh = int(ww * sc), int(hh * sc)
        rs = cv2.resize(rgba, (nw, nh), interpolation=cv2.INTER_AREA)
        a = rs[:, :, 3:4].astype(np.float32) / 255.0
        ox, oy = (side - nw) // 2, (side - nh) // 2 + 12
        roi = bg[oy:oy + nh, ox:ox + nw].astype(np.float32)
        bg[oy:oy + nh, ox:ox + nw] = (rs[:, :, :3] * a + roi * (1.0 - a)).astype(np.uint8)
        cv2.putText(bg, lbl, (16, 36), cv2.FONT_HERSHEY_SIMPLEX, 0.72, (32, 36, 170), 2, cv2.LINE_AA)
        tiles.append(bg)
    sheet = np.vstack([np.hstack(tiles[:4]), np.hstack(tiles[4:8])])
    out = ASSETS / "qa_v4_assets_8up.jpg"
    cv2.imwrite(str(out), sheet, [cv2.IMWRITE_JPEG_QUALITY, 92])
    print(f"[QC 8-UP SAVED] {out}", flush=True)


if __name__ == "__main__":
    matted = {}
    for name, fname, has_glass in MAP:
        src = DL_DIR / fname
        dst = ASSETS / f"{name}.png"
        matted[name] = matte_flow_magenta(src, dst, has_glass=has_glass)
    build_qc_8up(matted)
