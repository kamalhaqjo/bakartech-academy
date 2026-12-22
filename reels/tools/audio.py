#!/usr/bin/env python3
"""Shared audio helpers for the lesson mixes (tools/sound.py in each project): the sample rate, dB gain, decoding any file to mono floats,
integrated loudness (ITU-R BS.1770 via pyloudnorm) and a few small synthesised UI cues (tick, pop, ding, glide, whoosh).
Everything is float at 48 kHz; peaks are given in dBFS."""
import subprocess
import numpy as np, scipy.signal as sg
import pyloudnorm as pyln

SR = 48000
DB = lambda db: 10.0 ** (np.asarray(db, dtype=float) / 20.0) if np.ndim(db) else 10.0 ** (db / 20.0)
_meter = pyln.Meter(SR)


def decode(path, sr=SR):
    """Any audio file -> mono float32 at `sr` (ffmpeg)."""
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-ac", "1", "-ar", str(sr), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).astype(np.float64)


def lufs(x):
    """Integrated loudness (LUFS) and sample peak (dBFS) of a mono or (N, 2) signal."""
    x = np.asarray(x, dtype=np.float64)
    pk = float(20 * np.log10(max(np.abs(x).max(), 1e-9)))
    try:
        L = float(_meter.integrated_loudness(x))
    except ValueError:
        L = -70.0
    return (L if np.isfinite(L) else -70.0), pk


def _norm(x, peak_db):
    return x / max(np.abs(x).max(), 1e-9) * DB(peak_db)


def tick(peak_db=-27, seed=3):
    """A crisp technical click: a short band-passed noise burst over a 2.4 kHz ping."""
    rs = np.random.RandomState(seed); n = int(0.06 * SR); t = np.arange(n) / SR
    burst = sg.sosfilt(sg.butter(2, [1800, 7000], btype="band", fs=SR, output="sos"), rs.randn(n)) * np.exp(-t / 0.0025)
    ping = np.sin(2 * np.pi * 2400 * t) * np.exp(-t / 0.012)
    return _norm(burst + 0.6 * ping, peak_db)


def pop(peak_db=-26):
    """A soft bubble pop: a quick upward pitch sweep with a fast decay."""
    n = int(0.12 * SR); t = np.arange(n) / SR; f = 380 + 900 * (1 - np.exp(-t / 0.02))
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.035) * np.minimum(1, t / 0.002)
    return _norm(x, peak_db)


def ding(peak_db=-27):
    """A small bell: two inharmonic partials with a long, gentle tail."""
    n = int(0.9 * SR); t = np.arange(n) / SR
    x = (np.sin(2 * np.pi * 1318.5 * t) + 0.5 * np.sin(2 * np.pi * 1975.5 * t) * np.exp(-t / 0.18) + 0.25 * np.sin(2 * np.pi * 3520 * t) * np.exp(-t / 0.08))
    x *= np.exp(-t / 0.32) * np.minimum(1, t / 0.003)
    return _norm(x, peak_db)


def glide(f0, f1, dur=0.28, peak_db=-30):
    """A sine glide from f0 to f1 Hz (rising or falling cue)."""
    n = int(dur * SR); t = np.arange(n) / SR; f = f0 * (f1 / f0) ** (t / dur)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / dur) ** 0.8
    return _norm(x, peak_db)


def whoosh(dur=0.5, peak_db=-25, seed=0):
    """Air moving past: noise through a band-pass whose centre sweeps up and back, with a rise-and-fall envelope."""
    rs = np.random.RandomState(seed); n = int(dur * SR); t = np.arange(n) / SR
    nz = rs.randn(n); out = np.zeros(n); k = 12
    for i in range(k):
        a, b = i * n // k, (i + 1) * n // k + 256
        c = 500 + 2600 * np.sin(np.pi * (i + 0.5) / k)
        seg = sg.sosfilt(sg.butter(2, [c * 0.6, min(c * 1.6, SR / 2 - 100)], btype="band", fs=SR, output="sos"), nz[a:min(b, n)])
        w = np.hanning(len(seg)); out[a:a + len(seg)] += seg * w
    env = np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 1.6
    return _norm(out * env, peak_db)
