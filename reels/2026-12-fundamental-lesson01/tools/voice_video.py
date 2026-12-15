#!/usr/bin/env python3
"""The narration of the video, made from the four parts (input/parts/partNN.mp3, untouched): first input/voice.mp3, the plain join of
BUILD.md (0.6 s of silence between parts); then the video voice, where the owner's rule cuts the closing brand line «از آکادمی بَکَر تِک»
(end of part 4: the voice ends on «مالی»). The words are found with Whisper on part 4 (speech pieces between pauses, timing/p04.json).
Seams get 30 ms fades. -> input/voice.mp3, input/voice_video.wav (48 kHz mono) + timing/voice_edit.json
usage: voice_video.py"""
import json, os, re, subprocess, sys
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); P = lambda *a: os.path.join(HERE, "..", *a)
TOOLS = os.path.join(HERE, "..", "..", "2026-11-lesson-2-crypto", "tools")
MODEL = "/tmp/claude-0/-home-user/0596c217-9106-59ea-8da2-ff0c6c906e9f/scratchpad/models/sherpa-onnx-whisper-turbo"
SR, GAP, CH_GAP = 48000, 0.6, 1.6
load = lambda f: np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-ac", "1", "-ar", str(SR), "-f", "f32le", "pipe:1"], capture_output=True, check=True).stdout, dtype=np.float32).copy()
norm = lambda s: re.sub(r"[\u064B-\u065F\u0670\u200c\s.،,؟?!:]", "", s)

def pieces(n):
    js = P("timing", f"p{n:02d}.json")
    if not os.path.exists(js):
        subprocess.run([sys.executable, os.path.join(TOOLS, "asr.py"), P("input", "parts", f"part{n:02d}.mp3"), MODEL, js], check=True)
        subprocess.run([sys.executable, os.path.join(TOOLS, "asr_pieces.py"), P("input", "parts", f"part{n:02d}.mp3"), MODEL, js], check=True)
    out = []
    for s in json.load(open(js))["sentences"]:
        pa = s.get("pieces_asr") or [s["asr"]] + [""] * (len(s["pieces"]) - 1)
        out += [(a, b, t) for (a, b), t in zip(s["pieces"], pa)]
    return out

fade = lambda x, n=int(0.03 * SR): (x.__setitem__(slice(0, n), x[:n] * np.linspace(0, 1, n)), x.__setitem__(slice(len(x) - n, None), x[-n:] * np.linspace(1, 0, n)), x)[2]
edit = {"cuts": [], "chapter_gaps": []}
N = 4
# BUILD.md step 1: the plain join -> input/voice.mp3
fc = "".join(f"[{i}:a]aresample=44100,aformat=channel_layouts=mono[a{i}];" for i in range(N)) + "".join(f"anullsrc=r=44100:cl=mono,atrim=0:0.6[s{i}];" for i in range(N - 1))
fc += "".join(f"[a{i}]" + (f"[s{i}]" if i < N - 1 else "") for i in range(N)) + f"concat=n={2 * N - 1}:v=0:a=1[out]"
subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y"] + sum([["-i", P("input", "parts", f"part{n:02d}.mp3")] for n in range(1, N + 1)], [])
               + ["-filter_complex", fc, "-map", "[out]", "-c:a", "libmp3lame", "-b:a", "192k", P("input", "voice.mp3")], check=True)
segs = []
for n in range(1, N + 1):
    if n > 1: segs.append(np.zeros(int(GAP * SR), np.float32))
    a = load(P("input", "parts", f"part{n:02d}.mp3"))
    if n == N:                                        # the closing «… مالی، از آکادمیِ بکر تیک.»: keep 0.35 s after «مالی», then end
        pl = pieces(N); b = [i for i, (x, y, t) in enumerate(pl) if "آکادمی" in t or "اکادمی" in t or "بکر" in norm(t)]
        assert b and b[0] > 0, "brand line not found at the end of the last part"
        if re.search("مالی", pl[b[0]][2]):            # the brand shares a piece with «مالی»: cut inside it, from the word times of the piece
            x, y, t = pl[b[0]]; ws = t.split(); k = next(i for i, w in enumerate(ws) if "مالی" in w)
            end = x + (y - x) * (sum(len(w) for w in ws[:k + 1]) + k) / (sum(len(w) for w in ws) + len(ws) - 1) + 0.12
        else:
            j = b[0] - 1
            while j > 0 and pl[j][1] - pl[j][0] < 0.25: j -= 1
            end = pl[j][1] + min(0.35, (pl[b[0]][0] - pl[j][1]) / 2)
        # the estimate is rough: move the cut into the real pause before «از» (longest run under -40 dBFS near it, 10 ms frames)
        f = int(0.01 * SR); lo = int((end - 0.9) * SR) // f; hi = int((end + 0.1) * SR) // f
        db = [20 * np.log10(np.sqrt(np.mean(a[i * f:(i + 1) * f] ** 2)) + 1e-9) for i in range(lo, hi)]
        runs, r0 = [], None
        for i, d in enumerate(db + [0]):
            if d < -40 and r0 is None: r0 = i
            elif d >= -40 and r0 is not None:
                if i - r0 >= 8: runs.append((r0, i))
                r0 = None
        if runs:
            r0, r1 = max(runs, key=lambda r: r[1] - r[0]); end = (lo + r0) * f / SR + min(0.15, (r1 - r0) * 0.01 / 2)
        edit["cuts"].append({"part": N, "from": round(end, 3), "to": "end", "text": pl[b[0]][2]}); a = a[:int(end * SR)]
    segs.append(fade(a))
v = np.concatenate(segs)
subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "pipe:0", "-c:a", "pcm_s16le", P("input", "voice_video.wav")], input=v.tobytes(), check=True)
edit["duration"] = round(len(v) / SR, 3)
json.dump(edit, open(P("timing", "voice_edit.json"), "w"), ensure_ascii=False, indent=1)
print(json.dumps(edit, ensure_ascii=False, indent=1))
