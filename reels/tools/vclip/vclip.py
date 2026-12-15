#!/usr/bin/env python3
"""Vertical clips (1080x1920) for Instagram and TikTok, cut from a finished 16:9 lesson, by the standing rule SOCIAL_SPLIT.md:
cuts only on sentence edges (timing/words.json), each clip opens on its cover (0.5 s: Kamal in the gold circle + the hook; Instagram
takes the Reel's thumbnail from the first frame), then the hook title on top, the 16:9 video in the middle (its own header and burned-in
subtitles cropped away), large word-by-word Persian subtitles under it, the @kamalhaqjo glass logo, «قسمت N از M», a progress bar, and
a 3 s end card («ویدیوی کامل در یوتیوب: Kamalhaqjo» + «فالو کن برای قسمت بعد») with music and a Davino effect only, no new voice.

usage: python3 tools/vclip/vclip.py <project dir> [--only 1,3] [--cards-only] [--preset medium]
spec:  <project>/clips/clips.json  {"name", "video", "crop": [x, y, w, h], "series", "clips": [{"segs": [[a, b], ...], "hook", "screen"?, "series"?}]}
       "screen": a shorter on-screen hook (at most 6 words) when the caption hook is longer; the caption keeps "hook".
       segs are sentence index ranges (inclusive) of timing/words.json; the word times come from timing/lines.json.
out:   <project>/out/clips/<name>_clipNN_1080x1920.mp4 and <name>_clipNN_cover.jpg; <project>/clips/built.json (times, lengths)."""
import json, os, subprocess, sys
import numpy as np
from scipy.io import wavfile

HERE = os.path.dirname(os.path.abspath(__file__)); REELS = os.path.dirname(os.path.dirname(HERE))
FPS, COVER_S, END_S = 30, 0.5, 3.0
Y = dict(series=232, hook=286, vy=610)                               # the layout (px from the top of 1080x1920); cap and bar follow the video
FA = str.maketrans("0123456789", "۰۱۲۳۴۵۶۷۸۹")
args = sys.argv[1:]; PROJ = os.path.abspath(args[0])
only = {int(x) for x in args[args.index("--only") + 1].split(",")} if "--only" in args else None
PRESET = args[args.index("--preset") + 1] if "--preset" in args else "medium"
P = lambda *a: os.path.join(PROJ, *a)
spec = json.load(open(P("clips", "clips.json"), encoding="utf-8"))
sents = json.load(open(P("timing", "words.json"), encoding="utf-8"))["sentences"]
lines = json.load(open(P("timing", "lines.json"), encoding="utf-8"))["lines"]
VIDEO = P(spec["video"]); NAME = spec["name"]; OUT = P("out", "clips"); TMP = P("clips", "tmp"); os.makedirs(OUT, exist_ok=True); os.makedirs(TMP, exist_ok=True)
DUR = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", VIDEO]))
cx, cy, cw, ch = spec.get("crop", [160, 100, 1600, 780]); VH = int(round(1080 * ch / cw / 2) * 2)
Y["cap"] = Y["vy"] + VH + 128; Y["bar"] = Y["cap"] + 138
M = len(spec["clips"])


def seg_times(a, b):
    """[a, b] sentence range -> (t0, t1) in the video: a little air before the first word and after the last, never into a neighbour."""
    t0 = sents[a]["start"] - 0.14; t1 = sents[b]["end"] + 0.40
    if a > 0: t0 = max(t0, sents[a - 1]["end"] + 0.03)
    if b + 1 < len(sents): t1 = min(t1, sents[b + 1]["start"] - 0.06)
    return round(max(0.0, t0), 3), round(min(DUR, t1), 3)


from PIL import Image, ImageDraw, ImageFilter, ImageFont
FONT = ImageFont.truetype(os.path.join(REELS, "brand", "fonts", "Vazirmatn-ExtraBold.ttf"), 74, layout_engine=ImageFont.Layout.RAQM)
CAP_W, CAP_H, ROW = 1080, 300, 112            # the subtitle strip (centred on Y["cap"]) and its row height
WHITE, GOLD, DIM = (241, 245, 251, 255), (239, 199, 108, 255), (241, 245, 251, 120)
wlen = lambda t: FONT.getlength(t, direction="rtl"); SP = FONT.getlength(" ") * 1.15


def split_rows(words, maxw=900):
    """index rows of a subtitle line: one row if it fits, else two rows of about equal width"""
    w = [wlen(x) for x in words]
    if sum(w) + SP * (len(w) - 1) <= maxw or len(words) < 2: return [list(range(len(words)))]
    best = None
    for k in range(1, len(words)):
        a = sum(w[:k]) + SP * (k - 1); b = sum(w[k:]) + SP * (len(words) - k - 1)
        if best is None or max(a, b) < best[0]: best = (max(a, b), k)
    return [list(range(best[1])), list(range(best[1], len(words)))]


def draw_state(words, k):
    """One subtitle state as a transparent strip: the words laid out right to left by hand (each word shaped by raqm), the spoken word
    gold, the ones before it white, the ones after it dimmed; a dark outline and a soft shadow under everything."""
    rows = split_rows(words); img = Image.new("RGBA", (CAP_W, CAP_H), (0, 0, 0, 0)); sh = Image.new("RGBA", (CAP_W, CAP_H), (0, 0, 0, 0))
    d, ds = ImageDraw.Draw(img), ImageDraw.Draw(sh); y0 = CAP_H / 2 - (len(rows) - 1) * ROW / 2
    for r, idx in enumerate(rows):
        ws = [wlen(words[i]) for i in idx]; x = CAP_W / 2 + (sum(ws) + SP * (len(ws) - 1)) / 2; y = y0 + r * ROW
        for i, w in zip(idx, ws):
            col = GOLD if i == k else (WHITE if i < k else DIM)
            ds.text((x, y + 5), words[i], font=FONT, fill=(0, 0, 0, 170), anchor="rm", direction="rtl")
            d.text((x, y), words[i], font=FONT, fill=col, anchor="rm", direction="rtl", stroke_width=5, stroke_fill=(5, 14, 28, col[3]))
            x -= w + SP
    sh = sh.filter(ImageFilter.GaussianBlur(9)); sh.alpha_composite(img); return sh


def captions(segs, folder):
    """Word-by-word subtitles for the clip's main part (time 0 = first word segment): one PNG per state and an ffconcat list with their
    durations (a blank strip in the pauses). Returns (list file, number of states)."""
    os.makedirs(folder, exist_ok=True); st, off = [], 0.0
    for t0, t1 in segs:
        ls = [l for l in lines if l["start"] >= t0 - 0.02 and l["end"] <= t1 + 0.05]
        for j, l in enumerate(ls):
            nxt = ls[j + 1]["start"] if j + 1 < len(ls) else t1
            a, b = max(t0, l["start"] - 0.08), min(l["end"] + 0.35, nxt - 0.02, t1)
            ws = l["words"]
            for k, w in enumerate(ws):
                s = a if k == 0 else w["s"]; e = ws[k + 1]["s"] if k + 1 < len(ws) else b
                if e > s: st.append((off + s - t0, off + e - t0, tuple(x["t"] for x in ws), k))
        off += t1 - t0
    blank = os.path.join(folder, "blank.png"); Image.new("RGBA", (CAP_W, CAP_H), (0, 0, 0, 0)).save(blank)
    out, t, cache = ["ffconcat version 1.0"], 0.0, {}
    for n, (s, e, ws, k) in enumerate(st):
        if s > t + 0.001: out += [f"file '{blank}'", f"duration {s - t:.3f}"]
        key = (ws, k)
        if key not in cache: cache[key] = os.path.join(folder, f"s{len(cache):04d}.png"); draw_state(list(ws), k).save(cache[key])
        out += [f"file '{cache[key]}'", f"duration {e - max(s, t):.3f}"]; t = e
    out += [f"file '{blank}'", f"duration {max(0.04, off - t):.3f}", f"file '{blank}'"]
    lst = os.path.join(folder, "list.ffconcat"); open(lst, "w").write("\n".join(out) + "\n")
    return lst, len(st)


def end_audio(path):
    """3 s under the end card: a bar of the lessons' original score (tools/music.py output) faded in and out, and the outro impact."""
    sr = 48000; n = int(END_S * sr)
    src = os.path.join(REELS, "2026-12-level3-lessons12-16", "remotion", "audio", "build", "music.wav")
    if os.path.exists(src):
        r, mu = wavfile.read(src, mmap=True); mu = np.asarray(mu[int(60 * r):int(60 * r) + int(END_S * r)], dtype=np.float32) / 32768
        if r != sr: mu = mu[(np.arange(n) * r / sr).astype(int).clip(0, len(mu) - 1)]
    else:
        mu = np.zeros((n, 2), np.float32)
    mu = mu[:n] if mu.ndim == 2 else np.stack([mu[:n]] * 2, 1)
    env = np.minimum(1, np.minimum(np.arange(n) / (0.25 * sr), (n - np.arange(n)) / (0.6 * sr)))[:, None]
    mu = mu / (np.sqrt(np.mean(mu ** 2)) + 1e-9) * 10 ** (-24 / 20) * env
    r2, im = wavfile.read(os.path.join(REELS, "brand", "sfx", "impact", "impact_03_reverb_cut4s.wav")); im = im.astype(np.float32) / (32768 if im.dtype == np.int16 else 1)
    im = im if im.ndim == 2 else np.stack([im] * 2, 1); im = im[:n] * 10 ** (-12 / 20)
    out = mu.copy(); out[:len(im)] += im[:n]
    out *= np.minimum(1, (n - np.arange(n)) / (0.4 * sr))[:, None]
    wavfile.write(path, sr, (np.clip(out, -1, 1) * 32767).astype(np.int16))


def cover_audio(path):
    sr = 48000; n = int(COVER_S * sr)
    r, wh = wavfile.read(os.path.join(REELS, "brand", "sfx", "whoosh", "whoosh_01_soft.wav")); wh = wh.astype(np.float32) / (32768 if wh.dtype == np.int16 else 1)
    wh = wh if wh.ndim == 2 else np.stack([wh] * 2, 1); out = np.zeros((n, 2), np.float32); k = min(n, len(wh)); out[:k] = wh[:k] * 10 ** (-14 / 20)
    out *= np.minimum(1, (n - np.arange(n)) / (0.15 * sr))[:, None]
    wavfile.write(path, sr, (np.clip(out, -1, 1) * 32767).astype(np.int16))


def fa(n): return str(n).translate(FA)


built = json.load(open(P("clips", "built.json"), encoding="utf-8")) if os.path.exists(P("clips", "built.json")) else {}
EA, CA = os.path.join(TMP, "end.wav"), os.path.join(TMP, "cover.wav"); end_audio(EA); cover_audio(CA)
bar = os.path.join(TMP, "bar.png")
Image.new("RGB", (1080, 8), (0xEF, 0xC7, 0x6C)).save(bar)
jobs, todo = [], []
for i, c in enumerate(spec["clips"], 1):
    if only and i not in only: continue
    series = c.get("series", spec["series"]); base = f"{NAME}_clip{i:02d}"
    card = dict(n=i, m=M, hook=c.get("screen", c["hook"]), series=series, seriesY=Y["series"], hookY=Y["hook"], vy=Y["vy"], vh=VH, barY=Y["bar"], photo="assets/avatar.jpg")
    jobs += [dict(out=os.path.join(TMP, base + "_layout.png"), card={**card, "type": "layout"}),
             dict(out=os.path.join(OUT, base + "_cover.jpg"), card={**card, "type": "cover"}),
             dict(out=os.path.join(TMP, base + "_end.png"), card={**card, "type": "end"})]
    todo.append((i, c, base))
jf = os.path.join(TMP, "jobs.json"); json.dump(jobs, open(jf, "w", encoding="utf-8"), ensure_ascii=False)
res = subprocess.run(["node", os.path.join(HERE, "cards.mjs"), jf], capture_output=True, text=True, cwd=REELS)
if res.returncode: sys.exit(res.stderr)
meas = {json.loads(l)["out"]: json.loads(l) for l in res.stdout.splitlines() if l.startswith("{")}
for i, c, base in todo:
    m = meas[os.path.join(TMP, base + "_layout.png")]
    if m.get("hookBottom", 0) > Y["vy"] - 24: sys.exit(f"clip {i}: the hook runs into the video ({m})")
if "--cards-only" in args: sys.exit(0)

for i, c, base in todo:
    segs = [seg_times(a, b) for a, b in c["segs"]]; main = sum(t1 - t0 for t0, t1 in segs); total = COVER_S + main + END_S
    caps, nev = captions(segs, os.path.join(TMP, base + "_caps"))
    out = os.path.join(OUT, base + "_1080x1920.mp4")
    inp = ["-loop", "1", "-framerate", str(FPS), "-t", f"{main:.3f}", "-i", os.path.join(TMP, base + "_layout.png"),
           "-loop", "1", "-framerate", str(FPS), "-t", f"{main:.3f}", "-i", bar,
           "-loop", "1", "-framerate", str(FPS), "-t", f"{COVER_S}", "-i", os.path.join(OUT, base + "_cover.jpg"), "-i", CA,
           "-loop", "1", "-framerate", str(FPS), "-t", f"{END_S}", "-i", os.path.join(TMP, base + "_end.png"), "-i", EA]
    fc, vs, as_ = [], [], []
    for k, (t0, t1) in enumerate(segs):
        inp += ["-ss", f"{t0:.3f}", "-t", f"{t1 - t0:.3f}", "-i", VIDEO]; j = 6 + k; d = t1 - t0
        fc.append(f"[{j}:v]crop={cw}:{ch}:{cx}:{cy},scale=1080:{VH}:flags=lanczos,fps={FPS},setsar=1,format=yuv420p[v{k}]")
        fc.append(f"[{j}:a]aresample=48000,aformat=channel_layouts=stereo,afade=t=in:d=0.05,afade=t=out:st={max(0, d - 0.22):.3f}:d=0.22[a{k}]")
        vs.append(f"[v{k}]"); as_.append(f"[a{k}]")
    inp += ["-f", "concat", "-safe", "0", "-i", caps]
    yuv = "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p,setsar=1"
    fc.append(f"{''.join(v + a for v, a in zip(vs, as_))}concat=n={len(segs)}:v=1:a=1[sv][sa]")
    fc.append(f"[0:v]{yuv}[L];[1:v]{yuv}[B];[L][sv]overlay=0:{Y['vy']}:eof_action=pass[m1];[m1][B]overlay=x='-w+w*t/{main:.3f}':y={Y['bar']}[m2]")
    fc.append(f"[{6 + len(segs)}:v]fps={FPS},format=rgba,scale=out_color_matrix=bt709:out_range=tv,format=yuva420p[cp];[m2][cp]overlay=0:{Y['cap'] - CAP_H // 2}:eof_action=pass[mv]")
    fc.append(f"[2:v]{yuv},fps={FPS}[cv];[3:a]aformat=channel_layouts=stereo[ca]")
    fc.append(f"[4:v]scale=w='1080*(1+0.025*t/{END_S})':h=-2:eval=frame:flags=bicubic,crop=1080:1920,fade=t=in:d=0.3,{yuv},fps={FPS}[ev];[5:a]aformat=channel_layouts=stereo[ea]")
    fc.append("[cv][ca][mv][sa][ev][ea]concat=n=3:v=1:a=1[vo][ao]")
    cmd = ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", *inp, "-filter_complex", ";".join(fc), "-map", "[vo]", "-map", "[ao]",
           "-c:v", "libx264", "-preset", PRESET, "-crf", "20", "-profile:v", "high", "-level:v", "4.2", "-r", str(FPS), "-g", "60", "-pix_fmt", "yuv420p",
           "-color_range", "tv", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
           "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-movflags", "+faststart", out]
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode: sys.exit(f"clip {i} failed:\n{r.stderr[-3000:]}")
    got = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", out]))
    built[str(i)] = dict(file=os.path.relpath(out, PROJ), cover=os.path.relpath(os.path.join(OUT, base + "_cover.jpg"), PROJ), hook=c["hook"],
                         series=c.get("series", spec["series"]), segs=segs, sentences=c["segs"], speech_s=round(main, 2), total_s=round(got, 2),
                         bytes=os.path.getsize(out), subtitle_events=nev)
    json.dump(built, open(P("clips", "built.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"clip {i}: {out} {got:.1f} s ({main:.1f} s speech) {os.path.getsize(out) / 1e6:.1f} MB", flush=True)
