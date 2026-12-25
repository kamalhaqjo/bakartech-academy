#!/usr/bin/env python3
"""Compares frames of the finished video with stills rendered alone (out/stills/*.jpg, full size, same --n): mean difference per frame."""
import glob, os, subprocess, sys, numpy as np
from PIL import Image
v = sys.argv[1]; worst = 0
for f in sorted(glob.glob("out/stills_v/*.jpg")):
    k = round(float(os.path.basename(f)[:-4]) * 30); r = subprocess.run(["ffmpeg", "-v", "error", "-ss", f"{max(0, (k - 0.5) / 30):.4f}", "-i", v, "-frames:v", "1", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True).stdout
    a = np.frombuffer(r, np.uint8).reshape(1920, 1080, 3).astype(float); b = np.asarray(Image.open(f).convert("RGB")).astype(float); d = np.abs(a - b).mean(); worst = max(worst, d); print(os.path.basename(f), k, round(d, 2))
print("worst", round(worst, 2))
