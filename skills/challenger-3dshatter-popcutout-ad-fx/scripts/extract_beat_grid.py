"""CPU-safe 0.25s contact-sheet & flash-frame QC extractor for challenger-3dshatter-popcutout-ad-fx."""
import argparse
import os
import cv2
from PIL import Image, ImageDraw


def build_sheet(cap, times, out_path, cols=6, tw=320, th=180):
    rows = (len(times) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * tw, rows * th), (16, 16, 16))
    draw = ImageDraw.Draw(sheet)
    for idx, t in enumerate(times):
        cap.set(cv2.CAP_PROP_POS_MSEC, t * 1000.0)
        ok, frame = cap.read()
        if not ok:
            continue
        pil = Image.fromarray(cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)).resize(
            (tw, th), Image.Resampling.LANCZOS
        )
        r, c = divmod(idx, cols)
        sheet.paste(pil, (c * tw, r * th))
        draw.rectangle([c * tw, r * th, c * tw + 74, r * th + 20], fill=(0, 0, 0))
        draw.text((c * tw + 5, r * th + 4), f"{t:05.2f}s", fill=(254, 175, 41))
    sheet.save(out_path, quality=92)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video", help="Input video path")
    ap.add_argument("-o", "--out-dir", required=True, help="Output QC directory")
    ap.add_argument("--step", type=float, default=0.25, help="Interval in seconds")
    args = ap.parse_args()

    os.makedirs(args.out_dir, exist_ok=True)
    cap = cv2.VideoCapture(args.video)
    fps = cap.get(cv2.CAP_PROP_FPS) or 30.0
    total = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
    w = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
    h = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
    dur = total / fps
    th = int(round(320 * h / max(1, w)))

    times = [round(i * args.step, 2) for i in range(int(dur / args.step) + 1)]
    half = (len(times) + 1) // 2
    p1 = os.path.join(args.out_dir, "qc_grid_p1.jpg")
    p2 = os.path.join(args.out_dir, "qc_grid_p2.jpg")
    build_sheet(cap, times[:half], p1, tw=320, th=th)
    build_sheet(cap, times[half:], p2, tw=320, th=th)

    # Extra high-density transition inspection around 5.70s drop, 6.75s/12.00s flashes, 11.25s pixel smear
    hot_times = [round(t, 2) for t in [
        5.55, 5.65, 5.70, 5.80, 6.70, 6.75, 6.80,
        9.20, 9.25, 9.50, 11.15, 11.25, 11.35,
        11.95, 12.00, 12.05, 14.70, 14.75, 16.20, 16.25, 16.75
    ] if t < dur]
    p_hot = os.path.join(args.out_dir, "qc_transitions_hot.jpg")
    build_sheet(cap, hot_times, p_hot, cols=7, tw=320, th=th)
    cap.release()
    print(f"Extracted {len(times)} grid frames + {len(hot_times)} hot transition frames -> {args.out_dir}")


if __name__ == "__main__":
    main()
