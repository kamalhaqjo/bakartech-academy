#!/usr/bin/env python3
"""The sound of the ad: cleaned voice, the score re-cut on its own 120 BPM bars so its drops land on the picture, and effects placed on the
animation's hit times -> out/mix.wav (48 kHz stereo).  python3 tools/mix.py"""
import os, sys, subprocess, numpy as np, scipy.signal as sg
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(HERE, ".."); REELS = os.path.join(ROOT, ".."); sys.path.insert(0, os.path.join(REELS, "tools"))
from audio import SR, DB, lufs, tick, pop, ding, whoosh
DUR = 48.6; N = int(DUR * SR); rs = np.random.RandomState(7)
def dec(f, af=None):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", f, *(["-af", af] if af else []), "-ac", "2", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(r, np.float32).reshape(-1, 2).astype(np.float64)
bp = lambda x, a, b, o=2: sg.sosfilt(sg.butter(o, [a, b], btype="band", fs=SR, output="sos"), x, axis=0)
T = lambda d: np.arange(int(d * SR)) / SR
nrm = lambda x, db: x / np.abs(x).max() * DB(db)

# ---- voice
V = dec(os.path.join(ROOT, "input/voice.mp3"), "highpass=f=78,equalizer=f=240:t=q:w=1.1:g=-2.2,equalizer=f=3300:t=q:w=1.0:g=2.4,equalizer=f=9500:t=q:w=0.8:g=1.8,deesser=i=0.25,acompressor=threshold=-26dB:ratio=3.2:attack=7:release=140:knee=6:makeup=2,acompressor=threshold=-12dB:ratio=5:attack=2:release=60")
v = np.zeros((N, 2)); v[:min(N, len(V))] = V[:N]; v *= DB(-14.8 - lufs(v)[0])

# ---- score: (video start, video end, music start, gain dB, fade in, fade out)
M = dec(os.path.join(ROOT, "input/music_lyria.mp3")); m = np.zeros((N, 2))
for a, b, c, g, fi, fo in [(0, 12.75, 0.0, 0, 0.004, 0.62), (12.1, 21.02, 19.18, 7.5, 0.5, 0.03), (21.0, 27.01, 40.08, -2.5, 0.015, 0.02), (27.0, 31.25, 42.08, -2.5, 0.015, 0.30),
                           (30.9, 40.19, 30.8, 6.0, 0.35, 0.02), (40.17, 46.19, 40.05, 0, 0.004, 0.015), (46.17, DUR, 48.05, 0, 0.004, 0.25)]:
    i, n = int(a * SR), int((min(b, DUR) - a) * SR); s = M[int(c * SR):int(c * SR) + n].copy(); n = len(s); e = np.ones(n); f1, f2 = int(fi * SR), int(fo * SR)
    e[:f1] *= np.sin(np.linspace(0, np.pi / 2, f1)); e[-f2:] *= np.cos(np.linspace(0, np.pi / 2, f2)) ** 1.3; m[i:i + n] += s * e[:, None] * DB(g)
# duck: follow the voice, open up in the pauses; carve a little room at 1.5-4 kHz
env = np.sqrt(sg.filtfilt(np.ones(4800) / 4800, 1, (v ** 2).mean(1)[::1])); on = np.clip((20 * np.log10(env + 1e-6) + 38) / 14, 0, 1); k1 = np.exp(-1 / (0.05 * SR)); 
on = np.maximum(on, sg.lfilter([1 - np.exp(-1 / (0.22 * SR))], [1, -np.exp(-1 / (0.22 * SR))], on[::-1])[::-1]); on = np.minimum(1, sg.filtfilt(np.ones(3600) / 3600, 1, on))
m = m - 0.35 * bp(m, 1500, 4000, 1) * on[:, None]; m *= DB(-14.0 - lufs(m)[0]) * DB(-10.5 * on - 2.0 * (1 - on))[:, None]

# ---- effects
def slam(sz=1.0, metal=0.5, seed=1):
    t = T(1.5 * sz + 0.4); r = np.random.RandomState(seed); f = 34 + 70 * np.exp(-t / 0.045); x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / (0.26 * sz)); nz = r.randn(len(t)); x += 0.8 * bp(nz, 120, 900) * np.exp(-t / 0.05) + 0.35 * bp(nz, 1500, 7000) * np.exp(-t / 0.018)
    for h, a, d in [(212, .5, .35), (397, .35, .3), (631, .3, .24), (1043, .2, .18), (1577, .14, .12), (2381, .1, .08)]: x += metal * a * np.sin(2 * np.pi * h * (1 + 0.01 * r.randn()) * t + r.rand() * 6) * np.exp(-t / (d * sz))
    return np.tanh(1.4 * x)
def glass(n=110, spread=0.5, seed=2):
    t = T(1.5); r = np.random.RandomState(seed); x = 0.9 * sg.sosfilt(sg.butter(3, 2500, btype="high", fs=SR, output="sos"), r.randn(len(t))) * np.exp(-t / 0.05); out = np.stack([x, x], 1)
    for _ in range(n): t0 = abs(r.randn()) * spread; i = int(t0 * SR); f = r.uniform(2200, 9500); q = T(r.uniform(.05, .22)); g = r.uniform(.05, .35) * np.exp(-t0 * 2.2) * np.sin(2 * np.pi * f * q) * np.exp(-q / (len(q) / SR / 5)); p = r.rand(); j = min(len(g), len(t) - i); out[i:i + j] += (g[:j, None] * [p, 1 - p]) if j > 0 else 0
    return out
def burst():
    t = T(0.5); r = np.random.RandomState(4); f = 90 + 260 * np.exp(-t / 0.012); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.05) + 1.3 * bp(r.randn(len(t)), 700, 9000) * np.exp(-t / 0.014)
def clang(seed=5):
    t = T(0.8); r = np.random.RandomState(seed); return sum(a * np.sin(2 * np.pi * f * t + r.rand() * 6) * np.exp(-t / d) for f, a, d in [(523, .5, .22), (1187, .6, .2), (1931, .45, .16), (2873, .3, .1), (4210, .2, .06)]) + 0.8 * bp(r.randn(len(t)), 800, 6000) * np.exp(-t / 0.012)
def thunk(): t = T(0.4); return np.sin(2 * np.pi * (170 + 90 * np.exp(-t / .01)) * t) * np.exp(-t / .045) + 0.6 * np.sin(2 * np.pi * 455 * t) * np.exp(-t / .03) + bp(rs.randn(len(t)), 900, 4500) * np.exp(-t / .006)
def paper(d=0.42, seed=1): t = T(d); r = np.random.RandomState(seed); g = np.interp(t, np.linspace(0, d, 26), r.rand(26) ** 1.5); return bp(r.randn(len(t)), 1300, 7500) * g * np.sin(np.pi * t / d) ** .7
def pen(d): t = T(d); r = np.random.RandomState(9); g = np.interp(t, np.linspace(0, d, int(d * 17)), r.rand(int(d * 17))); return bp(r.randn(len(t)), 2200, 6500) * g ** 1.2
def sparkle(d=2.2, n=60, seed=3, up=True):
    r = np.random.RandomState(seed); out = np.zeros((int((d + 1) * SR), 2)); sc = [1174.7, 1318.5, 1480, 1760, 1975.5, 2349.3, 2637, 2960, 3520, 3951]
    for i in range(n): u = i / n; f = sc[int(np.clip((u if up else 1 - u) * 6 + r.randint(0, 4), 0, 9))]; q = T(.5); g = (0.3 + 0.7 * u) * np.sin(2 * np.pi * f * q) * np.exp(-q / .11); j = int((u * d + r.rand() * .05) * SR); p = r.rand(); out[j:j + len(g)] += g[:, None] * [p, 1 - p]
    return out
def rumble(d): t = T(d); return bp(rs.randn(len(t)), 28, 95, 2) * (t / d) ** 2
L = lambda n: dec(os.path.join(REELS, "brand/sfx", n)); fx = np.zeros((N + 4 * SR, 2))
def put(t, x, db, pan=0.0):
    x = np.asarray(x, float); x = np.stack([x, x], 1) if x.ndim == 1 else x; x = nrm(x, db) * [min(1, 1 - pan), min(1, 1 + pan)]; i = int(round(t * SR))
    if i < 0: x = x[-i:]; i = 0
    j = min(len(x), len(fx) - i); fx[i:i + j] += x[:j]
# 1 the candles slam, the last digit tips over, dive through the zero
put(0.03, L("impact/impact_01_boom.wav"), -7)
for i, (t, d) in enumerate([(0.04, -9), (0.42, -13), (0.74, -13.5), (1.04, -13), (1.32, -13), (1.6, -12), (2.36, -9)]): put(t, slam(0.8, 0.55, i + 1), d, (i - 3) * 0.12)
put(2.55, L("whoosh/whoosh_02_long.wav"), -13)
# 2 entry marker jumps, stop line, wick hits the stop
for t in (4.0, 4.72, 5.18, 5.62): put(t, pop(), -17); put(t - 0.05, whoosh(0.28, seed=int(t * 10)), -23)
for i in range(5): put(4.5 + i * 0.16, tick(seed=i), -24)
put(6.1, whoosh(0.4, seed=5), -19); put(6.72, tick(), -19); put(6.98, tick(), -19); put(7.22, slam(0.5, 0.9, 11), -9); put(7.22, clang(3), -15); put(7.45, whoosh(0.7, seed=8), -14)
# 3 the 7 lands, the mistakes fly in and break
put(8.92 - 0.516, L("riser/riser_01_sharp.wav"), -18); put(8.92, slam(1.2, 1.0, 21), -6.5); put(8.98, sparkle(0.5, 14, 5), -22)
for i, t in enumerate((9.62, 9.94, 10.26, 10.6)): put(t, whoosh(0.4, seed=20 + i), -17, 0.5 if i % 2 else -0.5); put(t + 0.28, tick(seed=i + 9), -21, 0.4 if i % 2 else -0.4)
put(11.36, glass(), -9); put(11.36, slam(0.9, 0.4, 31), -8)
# 4 Kamal   5 the map
put(12.15, L("whoosh/whoosh_01_soft.wav"), -19); put(12.98, sparkle(0.8, 16, 7), -25); put(14.38, L("whoosh/whoosh_03_cool.wav"), -16)
for i in range(5): put(15.88 + i * 0.17, paper(0.45, i + 1), -17, (i - 2) * 0.2)
for t, d in [(17.5, -14), (18.1, -14), (18.7, -13), (19.2, -14)]: put(t, slam(0.45, 0.8, int(t * 10)), d)
put(20.42, L("whoosh/whoosh_02_long.wav"), -13)
# 6 five stations
for t in (23.16, 24.62, 26.16, 27.48): put(t, whoosh(0.55, seed=int(t)), -14)
put(22.18, whoosh(0.26, seed=77), -15); put(22.42, thunk(), -8); put(22.44, ding(), -21)
for i in range(13): put(23.25 + i * 0.085, tick(seed=i), -27)
put(24.15, L("click/click_01_tap.wav"), -14); put(24.17, ding(), -20); put(25.55, clang(5), -11, -0.3); put(25.95, clang(6), -11, 0.3); put(26.4, pen(1.28), -20)
for t in (28.5, 28.86, 29.22, 29.58): put(t, L("click/click_02_tap_short.wav"), -13); put(t + 0.02, ding(), -20)
put(30.5, whoosh(0.7, seed=61), -15)
# 7 the empty promise bursts, the pieces become order
put(32.0, rumble(0.56), -17); put(32.56, burst(), -5.5); put(32.57, slam(0.5, 0.1, 41), -11); put(32.6, glass(50, 0.35, 8), -20); put(34.8, sparkle(1.5, 46, 11), -21); put(36.3, slam(0.7, 0.9, 43), -12); put(37.0, L("whoosh/whoosh_02_long.wav"), -15)
# 8 ninety-nine
put(40.2 - 1.756, L("riser/riser_02_short.wav"), -15); put(39.75, whoosh(0.45, seed=70), -17); put(40.2, L("impact/impact_01_boom.wav"), -5.5); put(40.2, slam(1.6, 1.0, 51), -6); put(40.3, sparkle(1.0, 30, 13, False), -21); put(40.72, slam(0.4, 0.8, 53), -14); put(41.4, L("whoosh/whoosh_03_cool.wav"), -16)
# 9 the message
for t in (43.46, 43.72, 43.98, 44.24): put(t, L("click/click_02_tap_short.wav"), -12)
put(45.40, L("click/click_01_tap.wav"), -14); put(45.42, whoosh(0.35, seed=90), -15); put(45.50, pop(), -14); put(46.02, L("click/click_04_notification.wav"), -19); put(46.2, L("impact/impact_03_reverb_cut4s.wav"), -9); put(46.25, sparkle(1.1, 26, 17), -24)
fx = fx[:N]; fx *= DB(-2.5 * on)[:, None]
mix = v + m + fx; e = np.ones(N); q = int(0.35 * SR); e[-q:] = np.cos(np.linspace(0, np.pi / 2, q)); mix *= e[:, None]
raw = os.path.join(ROOT, "out/premaster.wav"); g = -14.0 - lufs(mix)[0]
p = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", "-af", f"volume={g + 0.6:.2f}dB,aresample=192000,alimiter=limit=0.82:attack=4:release=70:level=false,aresample=48000", "-c:a", "pcm_s24le", os.path.join(ROOT, "out/mix.wav")], stdin=subprocess.PIPE); p.communicate(mix.astype(np.float32).tobytes()); assert p.returncode == 0
for n, x in (("voice", v), ("music", m), ("effects", fx), ("mix", mix)): print(n, "LUFS %.1f peak %.1f" % lufs(x))
sp = on > 0.7; r = lambda x: 10 * np.log10((x[sp] ** 2).mean() + 1e-12); print("under speech: voice %.1f  music %.1f  effects %.1f dB rms" % (r(v), r(m), r(fx)))
