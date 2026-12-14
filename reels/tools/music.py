#!/usr/bin/env python3
"""Original background score for a lesson, synthesised offline (no samples, no third-party loops, so no licence issues):
a calm A-minor progression (Am F C G / Am F Dm E) with a warm detuned pad, a soft sub bass, a plucked arpeggio through a
ping-pong delay, a light pulse (soft kick, rim, shaker) and bell accents on chosen moments, all through one reverb bus.
The arrangement follows the intensity sections in timeline.json "music" (0 silent, 1 pad, 2 + bass and arpeggio,
3 + pulse); the deliberate silences cut it; the last bars cadence E -> Am. sound.py levels it and ducks it under the voice.
usage: music.py <project-dir>   -> build/music.wav (stereo, before ducking)"""
import json, os, sys
import numpy as np, scipy.signal as sg, scipy.io.wavfile as wf

SR = 48000
proj = sys.argv[1]; P = lambda *a: os.path.join(proj, *a)
tl = json.load(open(P("timing", "timeline.json"))); M = tl["music"]; total = tl["duration"]; N = int(round(total * SR))
bpm = M.get("bpm", 84); beat = 60.0 / bpm; bar = 4 * beat; rs = np.random.RandomState(M.get("seed", 7))
midi = lambda m: 440.0 * 2 ** ((m - 69) / 12)
sos = lambda kind, f, order=2: sg.butter(order, f, btype=kind, fs=SR, output="sos")

PROG = [(45, [57, 60, 64, 71]), (41, [53, 57, 60, 64]), (48, [55, 60, 64, 67]), (43, [55, 59, 62, 67]),      # Am(add9) Fmaj7 C G
        (45, [57, 60, 64, 69]), (41, [53, 57, 60, 65]), (38, [53, 57, 62, 65]), (40, [52, 56, 59, 62])]      # Am F Dm E7
nb = int(np.ceil(total / bar)) + 1
chords = [PROG[i % len(PROG)] for i in range(nb)]
last = int(total // bar) if total - (total // bar) * bar > 1.2 else int(total // bar) - 1                    # cadence into the final bar
chords[last - 1] = PROG[7]
for i in range(last, nb): chords[i] = PROG[0]

# ---- arrangement: per-layer gain curves from the intensity sections, 1.5 s cross-fades ----
CR = 100; tc = np.arange(int(total * CR) + 1) / CR
lvl = np.zeros(len(tc))
for k, (t0, l) in enumerate(M["sections"]):
    t1 = M["sections"][k + 1][0] if k + 1 < len(M["sections"]) else total + 1
    lvl[(tc >= t0) & (tc < t1)] = l
def layer(th):
    g = (lvl >= th).astype(float); w = int(1.5 * CR); g = np.convolve(np.pad(g, (w, w), mode="edge"), np.ones(w) / w, mode="same")[w:-w]
    return np.interp(np.arange(N, dtype=np.float32) / SR, tc, g).astype(np.float32)
g_pad, g_mid, g_pulse = layer(1), layer(2), layer(3)

def place(buf, i0, x, gain=(1.0, 1.0)):
    if i0 >= N: return
    e = min(N, i0 + len(x)); x = x[: e - i0]
    if i0 < 0: x = x[-i0:]; i0 = 0
    buf[i0:e, 0] += x * gain[0]; buf[i0:e, 1] += x * gain[1]

# ---- pad: three detuned saws per chord tone, slow attack, long release, low-passed ----
F = np.float32                                                           # float32 buffers: a 30-minute lesson fits in memory
pad = np.zeros((N, 2), F)
for b, (root, notes) in enumerate(chords):
    a = b * bar - 0.3; L = bar + 0.3 + 1.8; tt = np.arange(int(L * SR)) / SR
    env = np.sin(np.clip(np.minimum(tt / 1.1, (L - tt) / 1.8), 0, 1) * np.pi / 2) ** 2
    for j, m in enumerate(notes):
        f = midi(m); amp = 0.16 / (1 + 0.12 * j)
        for det, gain in ((-7, (1.0, 0.25)), (7, (0.25, 1.0)), (0, (0.6, 0.6))):
            ph = (f * 2 ** (det / 1200) * tt + rs.rand()) % 1.0
            place(pad, int(a * SR), (2 * ph - 1) * env * amp, gain)
for c in range(2): pad[:, c] = sg.sosfilt(sos("low", 1250), sg.sosfilt(sos("high", 110), pad[:, c]))
pad *= (0.85 + 0.15 * np.sin(2 * np.pi * 0.05 * np.arange(N, dtype=F) / SR))[:, None]

# ---- sub bass: root on beats 1 and 3, soft saturation ----
bass = np.zeros((N, 2), F)
for b, (root, _) in enumerate(chords):
    for k in (0, 2):
        t0 = b * bar + k * beat; L = 2 * beat; tt = np.arange(int(L * SR)) / SR; f = midi(root if root >= 40 else root + 12)
        x = np.tanh(1.6 * (np.sin(2 * np.pi * f * tt) + 0.22 * np.sin(4 * np.pi * f * tt))) * np.minimum(1, tt / 0.012) * np.exp(-tt / 0.9) * np.minimum(1, (L - tt) / 0.05)
        place(bass, int(t0 * SR), x * (0.26 if k == 0 else 0.2))
bass[:, 0] = bass[:, 1] = sg.sosfilt(sos("low", 220), bass[:, 0])

# ---- plucked arpeggio on 8ths over the chord tones, an octave up, dotted-8th ping-pong delay ----
arp = np.zeros((N, 2), F); PAT = [0, 2, 1, 3, 2, 1, 3, 2]
for b, (_, notes) in enumerate(chords):
    ns = sorted(notes)
    for s in range(8):
        t0 = b * bar + s * beat / 2; f = midi(ns[PAT[s]] + 12); L = 0.9; tt = np.arange(int(L * SR)) / SR
        x = (np.sin(2 * np.pi * f * tt) + 0.12 * np.sin(6 * np.pi * f * tt) + 0.05 * np.sin(4 * np.pi * f * tt)) * np.minimum(1, tt / 0.003) * np.exp(-tt / 0.26)
        v = (1.0 if s % 2 == 0 else 0.78) * (0.9 + 0.2 * rs.rand()); pan = 0.15 * np.sin(b * 1.7 + s)
        place(arp, int(t0 * SR), x * 0.2 * v, (1 - pan, 1 + pan))
d = int(0.75 * beat * SR); wet = np.zeros_like(arp); src = arp.copy()
for k in range(1, 6):                                                    # alternating left / right echoes
    src = np.roll(src, d, axis=0); src[:d] = 0; src *= 0.36; ch = k % 2; wet[:, ch] += src[:, 0] + src[:, 1]
wet *= 0.8; arp += wet; del wet, src
for c in range(2): arp[:, c] = sg.sosfilt(sos("low", 3400), sg.sosfilt(sos("high", 280), arp[:, c]))

# ---- light pulse: soft kick on 1 and 3, rim on 2 and 4, shaker on the off-beats ----
pulse = np.zeros((N, 2), F)
kn = int(0.32 * SR); tk = np.arange(kn) / SR
kick = np.sin(2 * np.pi * np.cumsum(48 + 70 * np.exp(-tk / 0.035)) / SR) * np.exp(-tk / 0.16) * np.minimum(1, tk / 0.002) * 0.3
rn = int(0.08 * SR); rim = sg.sosfilt(sos("band", [1400, 3200]), rs.randn(rn)) * np.exp(-np.arange(rn) / SR / 0.018) * 0.09
sn = int(0.06 * SR); shk = sg.sosfilt(sos("high", 6500), rs.randn(sn)) * np.exp(-np.arange(sn) / SR / 0.016) * 0.07
for b in range(nb):
    for k in range(4):
        t0 = b * bar + k * beat
        if k in (0, 2): place(pulse, int(t0 * SR), kick)
        else: place(pulse, int(t0 * SR), rim, (0.9, 1.1))
        place(pulse, int((t0 + beat / 2) * SR), shk * (0.8 + 0.4 * rs.rand()), (1.15, 0.85) if k % 2 else (0.85, 1.15))

# ---- bell accents (FM bell on a chord tone) on the given moments ----
bells = np.zeros((N, 2), F)
for t0 in M.get("accents", []):
    b = min(nb - 1, int(t0 // bar)); f = midi(max(chords[b][1]) + 12); L = 3.2; tt = np.arange(int(L * SR)) / SR
    idx = 2.4 * np.exp(-tt / 0.5); x = np.sin(2 * np.pi * f * tt + idx * np.sin(2 * np.pi * f * 3.5 * tt)) * np.exp(-tt / 1.1) * np.minimum(1, tt / 0.002)
    place(bells, int(t0 * SR), x * 0.12, (0.9, 1.1))

# ---- mix the layers along the arrangement, one reverb bus, silences, fades ----
pad *= g_pad[:, None]; arp *= g_mid[:, None]; bass *= g_mid[:, None]; pulse *= g_pulse[:, None]; del g_pad, g_mid, g_pulse
send = pad * 0.35; send += arp * 0.45; send += bells * 0.6
dry = pad; dry += bass; dry += arp; dry += pulse; dry += bells; del bass, arp, pulse, bells
ir_n = int(2.6 * SR); ti = np.arange(ir_n) / SR; rev = np.zeros_like(dry)
for c in range(2):
    ir = sg.sosfilt(sos("low", 4200, 1), rs.randn(ir_n)) * np.exp(-ti / 0.7); ir[: int(0.025 * SR)] *= np.linspace(0, 1, int(0.025 * SR))
    rev[:, c] = sg.oaconvolve(send[:, c], ir.astype(F))[:N] * 0.02
del send; mix = dry; mix += rev; del rev
for c in range(2): mix[:, c] = sg.sosfilt(sos("high", 38), mix[:, c])                # no rumble under the narration
t = np.arange(N, dtype=np.float64) / SR; gain = np.minimum(1, t / 1.6) * np.clip((total - t) / 1.6, 0, 1)
for a, b in tl.get("silences", []):
    w = np.ones(N); i0, i1 = int(a * SR), int(b * SR); r = int(0.08 * SR)
    w[i0:i1] = 0; w[max(0, i0 - r):i0] = np.linspace(1, 0, len(w[max(0, i0 - r):i0])); w[i1:i1 + r] = np.linspace(0, 1, len(w[i1:i1 + r])); gain *= w
mix *= gain[:, None]; mix /= np.abs(mix).max() / 0.9
os.makedirs(P("build"), exist_ok=True)
wf.write(P("build", "music.wav"), SR, (mix * 32767).astype(np.int16))
print(f"music: {total:.1f} s, {bpm} BPM, {nb} bars, {len(M.get('accents', []))} accents, sections {M['sections']}")
