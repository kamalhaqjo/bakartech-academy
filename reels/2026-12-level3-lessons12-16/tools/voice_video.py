#!/usr/bin/env python3
"""The narration of the video, made from the ten downloaded parts (input/parts/partNN.mp3, untouched; input/voice.mp3 stays the plain join of
BUILD.md): the owner's rule cuts the brand line «از آکادمیِ بکر تیک» (said after «مالی» in the intro of part 1 and at the very end of part 10),
and every chapter title gets a longer breath before it so its card can land (1.6 s instead of 0.6 s: before «فصلِ اول» inside part 1 and
before parts 3, 5, 7 and 9, which open on «فصلِ …»). The brand and chapter words are found with Whisper on parts 1 and 10 (speech pieces
between pauses, timing/p01.json, timing/p10.json). Seams get 30 ms fades. -> input/voice_video.wav (48 kHz mono) + timing/voice_edit.json
usage: voice_video.py"""
import json, os, re, subprocess, sys
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); P = lambda *a: os.path.join(HERE, "..", *a)
TOOLS = os.path.join(HERE, "..", "..", "2026-11-lesson-2-crypto", "tools")
MODEL = "/tmp/claude-0/-home-user/0596c217-9106-59ea-8da2-ff0c6c906e9f/scratchpad/models/sherpa-onnx-whisper-turbo"
SR, GAP, CH_GAP = 48000, 0.6, 1.6
load = lambda f: np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-ac", "1", "-ar", str(SR), "-f", "f32le", "pipe:1"], capture_output=True, check=True).stdout, dtype=np.float32).copy()
norm = lambda s: re.sub(r"[ً-ٰٟٔ‌\s.،,؟?!:]", "", s)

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

# part 1: cut the brand piece(s) after «مالی» in the intro, a longer breath before «فصل»
a1 = load(P("input", "parts", "part01.mp3")); p1 = pieces(1)
brand = [i for i, (a, b, t) in enumerate(p1) if "آکادمی" in t or "اکادمی" in t or "بکر" in norm(t)]
assert brand, "brand line not found in part 1: " + " / ".join(t for _, _, t in p1[:12])
i0, i1 = brand[0], brand[-1]
assert not re.search("مالی", p1[i0][2]), f"the brand shares a piece with «مالی»: {p1[i0][2]}"   # then a word-level cut is needed
cut_a = p1[i0 - 1][1] + min(0.25, (p1[i0][0] - p1[i0 - 1][1]) / 2); cut_b = p1[i1 + 1][0] - min(0.3, (p1[i1 + 1][0] - p1[i1][1]) / 2)
edit["cuts"].append({"part": 1, "from": round(cut_a, 3), "to": round(cut_b, 3), "text": " ".join(p1[i][2] for i in range(i0, i1 + 1))})
ch = next(i for i, (a, b, t) in enumerate(p1) if norm(t).startswith("فصل"))
ch_t = p1[ch][0] - min(0.25, (p1[ch][0] - p1[ch - 1][1]) / 2)
segs = [fade(a1[:int(cut_a * SR)]), fade(a1[int(cut_b * SR):int(ch_t * SR)]), np.zeros(int(1.0 * SR), np.float32), fade(a1[int(ch_t * SR):])]
edit["chapter_gaps"].append({"part": 1, "at": round(ch_t, 3), "added": 1.0})

for n in range(2, 11):
    segs.append(np.zeros(int((CH_GAP if n in (3, 5, 7, 9) else GAP) * SR), np.float32))
    a = load(P("input", "parts", f"part{n:02d}.mp3"))
    if n == 10:                                       # the closing «… مالی، از آکادمیِ بکر تیک.»: keep 0.35 s after «مالی», then end
        p10 = pieces(10); b = [i for i, (x, y, t) in enumerate(p10) if "آکادمی" in t or "اکادمی" in t or "بکر" in norm(t)]
        assert b and b[0] > 0, "brand line not found at the end of part 10"
        assert not re.search("مالی", p10[b[0]][2]), f"the brand shares a piece with «مالی»: {p10[b[0]][2]}"
        j = b[0] - 1
        while j > 0 and p10[j][1] - p10[j][0] < 0.25: j -= 1   # skip a breath or click between «مالی» and the brand
        end = p10[j][1] + min(0.35, (p10[b[0]][0] - p10[j][1]) / 2); edit["cuts"].append({"part": 10, "from": round(end, 3), "to": "end", "text": p10[b[0]][2]}); a = a[:int(end * SR)]
    segs.append(fade(a))
v = np.concatenate(segs)
subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "pipe:0", "-c:a", "pcm_s16le", P("input", "voice_video.wav")], input=v.tobytes(), check=True)
edit["duration"] = round(len(v) / SR, 3)
json.dump(edit, open(P("timing", "voice_edit.json"), "w"), ensure_ascii=False, indent=1)
print(json.dumps(edit, ensure_ascii=False, indent=1))
