#!/usr/bin/env python3
"""Glitch (one or two odd frames), freeze, black and brightness-jump check of a finished video."""
import sys, subprocess, numpy as np
f = sys.argv[1]; w, h = 54, 96
r = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-vf", f"scale={w}:{h}:flags=area,format=gray", "-f", "rawvideo", "-"], capture_output=True, check=True).stdout
F = np.frombuffer(r, np.uint8).reshape(-1, h, w).astype(np.float32); n = len(F); d = lambda a, b: np.abs(a - b).mean((1, 2)); a = d(F[1:], F[:-1]); bad = []
for i in range(1, n - 1):
    x, y, z = a[i - 1], a[i], np.abs(F[i - 1] - F[i + 1]).mean()
    if x > 4 and y > 4 and z < x / 3: bad.append((i, 1))
    if i < n - 2 and a[i - 1] > 4 and a[i + 1] > 4 and np.abs(F[i - 1] - F[i + 2]).mean() < a[i - 1] / 3: bad.append((i, 2))
m = F.mean((1, 2)); j = np.abs(np.diff(m)); print("frames", n, "glitches", bad); print("largest brightness jumps (frame, s, change of 255):", [(int(i) + 1, round((i + 1) / 30, 2), round(float(m[i + 1] - m[i]), 1)) for i in np.argsort(-j)[:8]]); print("largest frame changes:", [(int(i) + 1, round((i + 1) / 30, 2), round(float(a[i]), 1)) for i in np.argsort(-a)[:12]]); print("darkest second:", round(min(m[i:i + 15].mean() for i in range(0, n - 15, 5)), 1), "quiet frames (<0.05):", int((a < 0.05).sum()))
print(subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", f, "-vf", "freezedetect=n=0.0003:d=2,blackdetect=d=0.4:pix_th=0.05", "-an", "-f", "null", "-"], capture_output=True, text=True).stderr.count("freeze_start"), "freezes")
