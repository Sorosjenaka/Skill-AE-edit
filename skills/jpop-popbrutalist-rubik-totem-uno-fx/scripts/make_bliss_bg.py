import numpy as np
from PIL import Image, ImageFilter

W, H = 1200, 1200
PAD = 360
FW, FH = W + PAD*2, H + PAD*2
rng = np.random.default_rng(42)

def fbm(w, h, scales=(4, 8, 16, 32, 64, 128), weights=(0.45, 0.25, 0.14, 0.08, 0.05, 0.03), sx=1.0, sy=1.0):
    acc = np.zeros((h, w), dtype=np.float32)
    for sc, wt in zip(scales, weights):
        gh = max(2, int(sc * sy))
        gw = max(2, int(sc * sx))
        grid = rng.random((gh, gw), dtype=np.float32)
        im = Image.fromarray((grid * 255).astype(np.uint8)).resize((w, h), Image.Resampling.BICUBIC)
        acc += (np.array(im, dtype=np.float32) / 255.0) * wt
    return (acc - acc.min()) / (acc.max() - acc.min() + 1e-6)

yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
nx, ny = xx / W, yy / H

sky_t = np.clip(ny / 0.72, 0, 1)
sky_r = 24 + 152 * (sky_t ** 1.45)
sky_g = 94 + 120 * (sky_t ** 1.15)
sky_b = 224 + 28 * (sky_t ** 0.7)

c1 = fbm(FW, FH, scales=(6, 13, 27, 55, 110), weights=(0.42, 0.28, 0.16, 0.09, 0.05), sx=0.7, sy=1.5)
c2 = fbm(FW, FH, scales=(4, 9, 19, 39), weights=(0.5, 0.25, 0.15, 0.10), sx=1.4, sy=0.7)
cloud_big = Image.fromarray((np.clip(c1 * 0.72 + c2 * 0.45, 0, 1) * 255).astype(np.uint8))
cloud_big = cloud_big.rotate(-18, resample=Image.Resampling.BICUBIC)
cloud_im = cloud_big.crop((PAD, PAD, PAD+W, PAD+H))
cloud_field = np.array(cloud_im, dtype=np.float32) / 255.0

horizon_haze = np.exp(-((ny - 0.65) ** 2) / 0.016) * 0.55
cloud_mask = np.clip((cloud_field - 0.47) * 2.55, 0, 1) ** 1.2
cloud_mask *= (0.40 + 0.60 * nx) * np.clip(1.12 - ny * 0.62, 0, 1)
cloud_alpha = np.clip(cloud_mask * 0.90 + horizon_haze, 0, 0.94)

cloud_shade = np.clip(0.89 + 0.11 * (1.0 - ny), 0.84, 1.0)
img_r = sky_r * (1 - cloud_alpha) + 252 * cloud_shade * cloud_alpha
img_g = sky_g * (1 - cloud_alpha) + 253 * cloud_shade * cloud_alpha
img_b = sky_b * (1 - cloud_alpha) + 255 * cloud_alpha

hill_back_y = 0.665 + 0.042 * np.sin(nx * 3.1 - 0.5) - 0.035 * nx
hill_front_y = 0.648 + 0.055 * np.cos(nx * 2.85 + 0.35) + 0.048 * nx
grass_macro = fbm(W, H, scales=(6, 14, 30, 68), weights=(0.45, 0.25, 0.18, 0.12), sx=1.3, sy=2.2)
grass_micro = fbm(W, H, scales=(90, 180, 320), weights=(0.5, 0.3, 0.2), sx=1.8, sy=0.9)

back_mask = np.clip((ny - hill_back_y) * 140.0, 0, 1)
img_r = img_r * (1 - back_mask) + (74 + 34 * grass_macro) * back_mask
img_g = img_g * (1 - back_mask) + (148 + 40 * grass_macro) * back_mask
img_b = img_b * (1 - back_mask) + (44 + 18 * grass_macro) * back_mask

depth = np.clip((ny - hill_front_y) / 0.35, 0, 1)
sun_crest = np.exp(-depth * 3.2) * (0.75 + 0.25 * (1 - nx))
fg_r = 56 + 78 * sun_crest + 26 * grass_macro + 14 * (grass_micro - 0.5)
fg_g = 114 + 86 * sun_crest + 38 * grass_macro + 22 * (grass_micro - 0.5)
fg_b = 20 + 28 * sun_crest + 14 * grass_macro + 8 * (grass_micro - 0.5)

front_mask = np.clip((ny - hill_front_y) * 180.0, 0, 1)
img_r = img_r * (1 - front_mask) + fg_r * front_mask
img_g = img_g * (1 - front_mask) + fg_g * front_mask
img_b = img_b * (1 - front_mask) + fg_b * front_mask

rgb = np.stack([np.clip(img_r, 0, 255), np.clip(img_g, 0, 255), np.clip(img_b, 0, 255)], axis=-1).astype(np.uint8)
out_im = Image.fromarray(rgb, mode="RGB").filter(ImageFilter.GaussianBlur(radius=0.5))
out_im.save(r"c:\Users\Refalia\Downloads\Video Motion\optimum_clone_prod\assets\bliss_hill_bg.png")
print("Fixed Bliss backdrop cleanly!")
