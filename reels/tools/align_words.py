#!/usr/bin/env python3
"""Word timing of a lesson voice made by tools/make_voice.py, from the voice service's own character timings (timing/pNN_align.json: the
text spoken is exactly the part text, so no speech recognition or text matching is needed). Each word starts on its first character;
its end is pulled back to the start of a pause (silencedetect -35 dB, 0.2 s) that falls inside it. Part starts come from
timing/voice_offsets.json. The owner's rule cuts the closing brand line «از آکادمی بَکَر تِک» from the voice and the subtitles: the video voice
ends on «مالی.» -> input/voice_video.wav (48 kHz mono, 80 ms fade), timing/words.json, timing/lines.json (subtitle lines <= 7 words and
<= 38 characters), out/subtitles.srt + .vtt, input/narration_spoken.txt.   usage: align_words.py <project-dir>"""
import json, os, re, subprocess, sys
proj = sys.argv[1]; P = lambda *a: os.path.join(proj, *a)
off = json.load(open(P("timing", "voice_offsets.json")))
norm_t = lambda t: re.sub(r"[\u064B-\u065F\u0670\u200c.،,!?؟:]", "", t)

def pauses(mp3):
    r = subprocess.run(["ffmpeg", "-hide_banner", "-i", mp3, "-af", "silencedetect=n=-35dB:d=0.2", "-f", "null", "-"], capture_output=True, text=True).stderr
    st = [float(x) for x in re.findall(r"silence_start: ([0-9.]+)", r)]; en = [float(x) for x in re.findall(r"silence_end: ([0-9.]+)", r)]
    return list(zip(st, en + [1e9] * (len(st) - len(en))))

W, sent = [], 0
for n, t0 in zip(off["parts"], off["offsets"]):
    d = json.load(open(P("timing", f"p{n:02d}_align.json"))); a = d["alignment"]
    ch, cs, ce = a["characters"], a["character_start_times_seconds"], a["character_end_times_seconds"]
    assert "".join(ch) == d["text"], f"part {n}: alignment text differs"
    sil = pauses(P("input", "parts", f"part{n:02d}.mp3"))
    for m in re.finditer(r"\S+", d["text"]):
        i, j = m.start(), m.end() - 1; s, e = cs[i], ce[j]
        for ss, se in sil:
            if s < ss < e: e = ss; break
        W.append({"w": m.group(), "s": round(t0 + s, 3), "e": round(t0 + max(e, s + 0.08), 3), "sent": sent, "part": n})
        if m.group()[-1] in ".؟!": sent += 1
for a, b in zip(W, W[1:]):
    if a["e"] > b["s"]: a["e"] = b["s"]
# the closing brand line
k = next((k for k in range(len(W) - 3, 0, -1) if [norm_t(w["w"]) for w in W[k:k + 2]] == ["از", "آکادمی"]), None)
cut = None
if k is not None and k >= len(W) - 5:
    a0, a1 = W[k - 1]["s"], W[k]["s"] + 0.4               # the real pause before «از», measured in the joined voice (timings can lag ~0.1 s)
    r = subprocess.run(["ffmpeg", "-hide_banner", "-ss", str(a0), "-t", str(a1 - a0), "-i", P("input", "voice.mp3"), "-af", "silencedetect=n=-35dB:d=0.12", "-f", "null", "-"], capture_output=True, text=True).stderr
    ss = [float(x) for x in re.findall(r"silence_start: ([0-9.]+)", r)]
    cut = round(a0 + ss[0] + 0.08, 3) if ss else round(W[k - 1]["e"] + 0.05, 3)
    W = W[:k]; W[-1]["w"] = W[-1]["w"].rstrip("،,") + "."; W[-1]["e"] = min(W[-1]["e"], cut)
src = P("input", "voice.mp3"); wav = P("input", "voice_video.wav")
af = f"atrim=0:{cut},afade=t=out:st={cut - 0.08}:d=0.08" if cut else "anull"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", src, "-af", f"aresample=48000,{af}", "-ac", "1", "-c:a", "pcm_s16le", wav], check=True)
json.dump({"words": W, "source": "voice service character timings, ends pulled to pauses", "brand_cut_at": cut}, open(P("timing", "words.json"), "w"), ensure_ascii=False, indent=0)
open(P("input", "narration_spoken.txt"), "w").write(" ".join(w["w"] for w in W) + "\n")

# subtitle lines: phrases end at a pause (> 0.35 s), a sentence end or a new sentence; a long phrase is split into balanced lines
toks = [{"t": w["w"], "s": w["s"], "e": w["e"], "sent": w["sent"]} for w in W]
MAXW, MAXC = 7, 38
phrases, cur = [], []
for t in toks:
    if cur and (cur[-1]["sent"] != t["sent"] or t["s"] - cur[-1]["e"] > 0.35): phrases.append(cur); cur = []
    cur.append(t)
    if t["t"][-1] in ".؟!:": phrases.append(cur); cur = []
if cur: phrases.append(cur)
txt = lambda ts: " ".join(x["t"] for x in ts)
fits = lambda ts: len(ts) <= MAXW and len(txt(ts)) <= MAXC
def split(ph):
    n = len(ph); best = {0: (0.0, [])}
    gap = lambda i: ph[i + 1]["s"] - ph[i]["e"] if i + 1 < n else 9.0
    brk = lambda k: 0 if k == n or gap(k - 1) >= 0.12 else 25 if ph[k - 1]["t"][-1] in "،," else 60
    for k in range(1, n + 1):
        opts = []
        for j in range(max(0, k - MAXW), k):
            if j in best and (fits(ph[j:k]) or k - j == 1):
                L = len(txt(ph[j:k])); c = best[j][0] + 1000 + (MAXC - L) ** 2 * 0.2 + brk(k) + (300 if k - j == 1 and n > 1 else 0)
                opts.append((c, best[j][1] + [(j, k)]))
        best[k] = min(opts, key=lambda o: o[0])
    return [ph[j:k] for j, k in best[n][1]]
out = []
for l in (l for ph in phrases for l in split(ph)):
    s, e = l[0]["s"], l[-1]["e"]
    if out and s < out[-1]["end"] + 0.02: s = out[-1]["end"] + 0.02
    out.append({"n": len(out), "start": round(s, 3), "end": round(e, 3), "words": [{"t": x["t"], "s": round(x["s"], 3), "e": round(x["e"], 3)} for x in l]})
json.dump({"lines": out}, open(P("timing", "lines.json"), "w"), ensure_ascii=False, indent=0)
ts = lambda s, c: f"{int(s // 3600):02d}:{int(s % 3600 // 60):02d}:{s % 60:06.3f}".replace(".", c)
os.makedirs(P("out"), exist_ok=True)
with open(P("out", "subtitles.srt"), "w") as f:
    for l in out: f.write(f"{l['n'] + 1}\n{ts(l['start'], ',')} --> {ts(l['end'], ',')}\n{txt(l['words']).replace('t', 't') if False else ' '.join(w['t'] for w in l['words'])}\n\n")
with open(P("out", "subtitles.vtt"), "w") as f:
    f.write("WEBVTT\n\n")
    for l in out: f.write(f"{ts(l['start'], '.')} --> {ts(l['end'], '.')}\n{' '.join(w['t'] for w in l['words'])}\n\n")
bad = [l["n"] for l in out if len(l["words"]) > MAXW or len(" ".join(w["t"] for w in l["words"])) > MAXC]
dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", wav], capture_output=True, text=True).stdout)
print(f"{len(W)} words, {len(out)} subtitle lines (over the limits: {bad[:6]}), brand line cut at {cut}, video voice {dur:.2f} s, last word ends {W[-1]['e']}")
