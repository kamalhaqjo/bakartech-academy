#!/usr/bin/env python3
"""Puts re-rendered shots back into the full render without rendering the whole video again: the frames of each shot rendered by
`node remotion/render.mjs --fix S55,S02,...` (remotion/out/fix_<id>.mp4) replace the same frames of remotion/out/smc_liquidity_raw.mp4, the sound is
the new remotion/public/mix.wav, and the result is encoded once, the same way as tools/finish.sh (TV-range BT.709 yuv420p, H.264 High, AAC 48 kHz)
-> out/SMC_liquidity_11-15_youtube.mp4. Then `tools/finish.sh --parts` cuts the five parts from it.
usage: splice_fix.py S55 S02 ...   (the same shots as --fix)"""
import json, os, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__)); L = lambda *a: os.path.join(HERE, "..", *a)
d = json.load(open(L("remotion", "src", "shots.json"), encoding="utf-8")); fps = d["fps"]; by = {s["id"]: s for s in d["shots"]}
ids = sorted(sys.argv[1:], key=lambda i: by[i]["from"])
raw, mix, out = L("remotion", "out", "smc_liquidity_raw.mp4"), L("remotion", "public", "mix.wav"), L("out", "SMC_liquidity_11-15_youtube.mp4")
N = round(d["duration"] * fps)
cuts = [(round(by[i]["from"] * fps), round(by[i]["to"] * fps), i) for i in ids]   # frames [a, b) of each shot
inputs, parts, f, n = ["-i", raw], [], [], 0
for k, (a, b, i) in enumerate(cuts):
    clip = L("remotion", "out", f"fix_{i}.mp4"); inputs += ["-i", clip]
    got = int(subprocess.run(["ffprobe", "-v", "error", "-count_frames", "-select_streams", "v:0", "-show_entries", "stream=nb_read_frames", "-of", "default=nw=1:nk=1", clip],
                             capture_output=True, text=True).stdout.strip())
    assert got == b - a, (i, got, b - a)
prev = 0
for k, (a, b, i) in enumerate(cuts):
    assert a >= prev, (i, a, prev)
    if a > prev: parts.append(("raw", prev, a))
    parts.append(("fix", k + 1, None)); prev = b
if prev < N: parts.append(("raw", prev, N))
nraw = sum(1 for p in parts if p[0] == "raw")
g = [f"[0:v]split={nraw}" + "".join(f"[r{j}]" for j in range(nraw))]
j = 0; labels = []
for p in parts:
    if p[0] == "raw":
        g.append(f"[r{j}]trim=start_frame={p[1]}:end_frame={p[2]},setpts=PTS-STARTPTS[s{len(labels)}]"); j += 1
    else:
        g.append(f"[{p[1]}:v]setpts=PTS-STARTPTS[s{len(labels)}]")
    labels.append(f"[s{len(labels)}]")
g.append("".join(labels) + f"concat=n={len(labels)}:v=1:a=0,scale=in_range=pc:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p[v]")
ENC = ("-c:v libx264 -preset medium -crf 18 -profile:v high -level:v 4.1 -r 30 -g 60 -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 "
       "-c:a aac -b:a 192k -ar 48000 -movflags +faststart").split()
cmd = ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", *inputs, "-i", mix, "-filter_complex", ";".join(g), "-map", "[v]", "-map", f"{len(cuts) + 1}:a",
       *ENC, "-t", str(d["duration"]), out]
print(len(cuts), "shots,", len(parts), "pieces"); sys.exit(subprocess.run(cmd).returncode)
