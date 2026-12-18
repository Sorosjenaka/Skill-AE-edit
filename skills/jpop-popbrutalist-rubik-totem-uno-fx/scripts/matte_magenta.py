import sys
from pathlib import Path
import cv2
import numpy as np
from PIL import Image


def matte_solid_bg(in_path: Path, out_path: Path):
    """Remove solid magenta studio backdrop (outer + enclosed interior pockets) + RGB edge decontamination."""
    im = Image.open(in_path).convert("RGBA")
    arr = np.array(im, dtype=np.float32)
    h, w, _ = arr.shape
    rgb = arr[:, :, :3]

    border = np.concatenate([
        rgb[0, :, :], rgb[-1, :, :], rgb[:, 0, :], rgb[:, -1, :]
    ], axis=0)
    bg_col = np.median(border, axis=0)
    dist = np.linalg.norm(rgb - bg_col[None, None, :], axis=2)

    # 1) Edge-connected background
    bg_seed = (dist < 82.0).astype(np.uint8)
    _, labels = cv2.connectedComponents(bg_seed, connectivity=8)
    edge_labels = set(np.unique(np.concatenate([
        labels[0, :], labels[-1, :], labels[:, 0], labels[:, -1]
    ])))
    edge_labels.discard(0)
    bg_mask = np.isin(labels, list(edge_labels))

    # 2) Enclosed pure-magenta interior pockets (between arm/body, legs, scarf tassels, etc.)
    r, g, b = rgb[:, :, 0], rgb[:, :, 1], rgb[:, :, 2]
    is_magenta_bg = (bg_col[0] > 200 and bg_col[2] > 200 and bg_col[1] < 80)
    if is_magenta_bg:
        # Strict pure-magenta chroma test (distinguishes pure #FF00FF bg from purple/violet outfits!)
        pure_mag_hole = (r > 210) & (b > 205) & (g < 85) & ((np.minimum(r, b) - g) > 135) & (dist < 78.0)
        bg_mask |= pure_mag_hole

    # Soft anti-aliased fringe along all bg_mask boundaries (outer AND interior holes)
    bg_u8 = bg_mask.astype(np.uint8)
    kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))
    near_bg = cv2.dilate(bg_u8, kernel, iterations=2) > 0

    alpha = np.ones((h, w), dtype=np.float32)
    alpha[bg_mask] = 0.0

    fringe = near_bg & (~bg_mask)
    if np.any(fringe):
        f_dist = dist[fringe]
        f_alpha = np.clip((f_dist - 66.0) / 56.0, 0.0, 1.0)
        alpha[fringe] = f_alpha

    # Remove tiny isolated dust specks
    solid = (alpha > 0.45).astype(np.uint8)
    n2, l2, stats, _ = cv2.connectedComponentsWithStats(solid, connectivity=8)
    if n2 > 2:
        largest = 1 + int(np.argmax(stats[1:, cv2.CC_STAT_AREA]))
        keep = (l2 == largest)
        min_area = stats[largest, cv2.CC_STAT_AREA] * 0.008
        for cid in range(1, n2):
            if stats[cid, cv2.CC_STAT_AREA] >= min_area:
                keep |= (l2 == cid)
        alpha[~keep] = 0.0

    # RGB magenta spill decontamination on fringe pixels (zero pink halo!)
    rgb_clean = rgb.copy()
    erode_k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))
    core_fg = cv2.erode((alpha > 0.94).astype(np.uint8), erode_k, iterations=1) > 0
    spill = (alpha > 0.0) & (~core_fg)
    if is_magenta_bg and np.any(spill):
        mag_excess = np.maximum(0.0, np.minimum(r, b) - g)
        rgb_clean[spill, 0] = np.clip(r[spill] - mag_excess[spill] * 0.92, 0, 255)
        rgb_clean[spill, 2] = np.clip(b[spill] - mag_excess[spill] * 0.92, 0, 255)

    out_arr = np.dstack([rgb_clean, np.clip(alpha * 255.0, 0, 255)]).astype(np.uint8)
    out_im = Image.fromarray(out_arr, mode="RGBA")
    bbox = out_im.getbbox()
    if bbox:
        pad = 16
        out_im = out_im.crop((
            max(0, bbox[0] - pad),
            max(0, bbox[1] - pad),
            min(w, bbox[2] + pad),
            min(h, bbox[3] + pad),
        ))
    out_im.save(out_path)
    print(f"Saved clean matte: {out_path.name} ({out_im.size})")


if __name__ == "__main__":
    matte_solid_bg(Path(sys.argv[1]), Path(sys.argv[2]))
