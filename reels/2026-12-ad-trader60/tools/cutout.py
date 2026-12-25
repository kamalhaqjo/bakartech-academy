#!/usr/bin/env python3
"""Owner's photo -> web/public/kamal_cut.png (1600, clean edge colours), kamal_depth.png (512), kamal.jpg (800, phone avatar).
usage: cutout.py DIR   DIR holds crop.png (person area), mask.png, mask_head.png (box 430,40,1070,680) and depth.npy.  Only crop, light colour match and sharpening; the face is untouched."""
import sys, numpy as np
from PIL import Image, ImageFilter
from pymatting import estimate_foreground_ml
D = sys.argv[1] + "/"; Z, TOP, CX = 1.5, 120, 748            # zoom, head-top row in the cut, body axis in the crop
c = Image.open(D + "crop.png").convert("RGB"); m = np.asarray(Image.open(D + "mask.png")).astype(float) / 255
h = np.asarray(Image.open(D + "mask_head.png")).astype(float) / 255; x0, y0, x1, y1 = 430, 40, 1070, 680
w = np.clip(np.minimum(np.arange(640), 639 - np.arange(640)) / 60, 0, 1); wy = np.clip((639 - np.arange(640)) / 160, 0, 1); W = wy[:, None] * w[None]
m[y0:y1, x0:x1] = m[y0:y1, x0:x1] * (1 - W) + h * W
m = np.clip((m - 0.06) / 0.88, 0, 1)                          # pull the matte in slightly: no window light on the edge
F = np.clip(estimate_foreground_ml(np.asarray(c).astype(float) / 255, m), 0, 1)
F = np.clip(F * [1.05, 1.0, 0.93], 0, 1); F = np.clip(F + 0.10 * (F - 0.42) * (4 * F * (1 - F)), 0, 1)
rgba = Image.fromarray((np.dstack([F, m]) * 255 + 0.5).astype(np.uint8), "RGBA")
def take(im, z, sx, sy, n): return im.transform((n, n), Image.AFFINE, (1 / z, 0, sx, 0, 1 / z, sy), Image.BICUBIC)
sharp = lambda im: Image.merge("RGBA", (*im.convert("RGB").filter(ImageFilter.UnsharpMask(2.2, 55, 2)).split(), im.getchannel("A")))
sx, sy = CX - 800 / Z, 115 - TOP / Z; cut = sharp(take(rgba, Z, sx, sy, 1600)); cut.save("web/public/kamal_cut.png")
d = np.load(D + "depth.npy"); d = np.asarray(Image.fromarray(d.astype(np.float32)).resize(c.size, Image.BICUBIC)); s = d[m > 0.9]; lo, hi = np.percentile(s, [2, 99.5]); d = np.clip((d - lo) / (hi - lo), 0, 1) * 0.55 + 0.4
from scipy.ndimage import distance_transform_edt as edt; ix = edt(m < 0.97, return_distances=False, return_indices=True); d = Image.fromarray(d[ix[0], ix[1]].astype(np.float32)); d = take(d, Z, sx, sy, 1600).resize((512, 512), Image.BILINEAR); Image.fromarray((np.clip(np.asarray(d), 0, 1) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(3)).save("web/public/kamal_depth.png")
yy, xx = np.mgrid[0:800, 0:800]; r = np.clip(1 - np.hypot(xx - 450, yy - 260) / 620, 0, 1)[..., None]; bg = Image.fromarray((np.array([20, 16, 12]) + r * np.array([120, 78, 22])).astype(np.uint8)).convert("RGBA")
bg.alpha_composite(sharp(take(rgba, 1.3, 734 - 450 / 1.3, 115 - 85 / 1.3, 800))); bg.convert("RGB").save("web/public/kamal.jpg", quality=94); print("ok", cut.size)
