#!/usr/bin/env python3
"""Voice of a lesson in the price-action course voice (BUILD.md step 1): Adam - Deep English Story Voice (6FiCmD8eY5VyjOdG5Zjk), model eleven_v3,
Persian, stability 0.5 (Natural), similarity 0.75, every part the same. Each input/parts/partNN.txt is spoken once with the
/with-timestamps endpoint, so input/parts/partNN.mp3 comes with its character timings (timing/pNN_align.json). A part already on disk is
never made again. Then the parts are joined in order with 0.6 s of silence -> input/voice.mp3 and timing/voice_offsets.json (start of each part).
The API key is added by the session's network proxy (network secret for api.elevenlabs.io), so none is kept here.
usage: make_voice.py <project-dir> [N ...]"""
import base64, glob, json, os, subprocess, sys, time
from concurrent.futures import ThreadPoolExecutor
proj = sys.argv[1]; P = lambda *a: os.path.join(proj, *a)
VOICE, MODEL = "6FiCmD8eY5VyjOdG5Zjk", "eleven_v3"
URL = f"https://api.elevenlabs.io/v1/text-to-speech/{VOICE}/with-timestamps?output_format=mp3_44100_192"
ALL = sorted(int(os.path.basename(f)[4:6]) for f in glob.glob(P("input", "parts", "part*.txt")))

def make(n):
    mp3, aj = P("input", "parts", f"part{n:02d}.mp3"), P("timing", f"p{n:02d}_align.json")
    if os.path.exists(mp3) and os.path.getsize(mp3) > 10000 and os.path.exists(aj): return f"part{n:02d}: on disk, kept"
    text = open(P("input", "parts", f"part{n:02d}.txt"), encoding="utf-8").read().strip()
    body = {"text": text, "model_id": MODEL, "language_code": "fa", "voice_settings": {"stability": 0.5, "similarity_boost": 0.75}}
    code = ""
    for tries in range(5):
        tmp = mp3 + ".json"
        r = subprocess.run(["curl", "-sS", "-m", "900", "-o", tmp, "-w", "%{http_code}", "-H", "Content-Type: application/json", "--data-binary", "@-", URL],
                           input=json.dumps(body, ensure_ascii=False), capture_output=True, text=True)
        code = r.stdout.strip()
        if code == "200":
            d = json.load(open(tmp)); os.remove(tmp)
            open(mp3, "wb").write(base64.b64decode(d["audio_base64"]))
            json.dump({"text": text, "alignment": d.get("alignment"), "normalized_alignment": d.get("normalized_alignment"), "quality_check": d.get("quality_check")},
                      open(aj, "w"), ensure_ascii=False)
            return f"part{n:02d}: made, {len(text)} chars"
        err = open(tmp, errors="replace").read()[:300] if os.path.exists(tmp) else r.stderr[:300]
        print(f"part{n:02d}: {code} {err} (try {tries + 1})", file=sys.stderr, flush=True)
        if code in ("400", "401", "403", "422"): break
        time.sleep(15 * (tries + 1))
    return f"part{n:02d}: FAILED ({code})"

nums = [int(a) for a in sys.argv[2:]] or ALL
with ThreadPoolExecutor(3) as ex:
    res = list(ex.map(make, nums))
print("\n".join(res), flush=True)
if any("FAILED" in r for r in res): raise SystemExit(1)
parts = [P("input", "parts", f"part{n:02d}.mp3") for n in ALL]
dur = lambda f: float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f], capture_output=True, text=True).stdout)
offs, t = [], 0.0
for f in parts: offs.append(round(t, 4)); t += dur(f) + 0.6
k = len(parts)
fc = "".join(f"[{i}:a]aresample=44100,aformat=channel_layouts=mono[a{i}];" for i in range(k))
sil = "".join(f"anullsrc=r=44100:cl=mono,atrim=0:0.6[s{i}];" for i in range(k - 1))
cat = "".join(f"[a{i}]" + (f"[s{i}]" if i < k - 1 else "") for i in range(k))
subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y"] + sum([["-i", p] for p in parts], []) +
               ["-filter_complex", sil + fc + cat + f"concat=n={2 * k - 1}:v=0:a=1[out]", "-map", "[out]", "-c:a", "libmp3lame", "-b:a", "192k", P("input", "voice.mp3")], check=True)
json.dump({"parts": ALL, "offsets": offs, "gap": 0.6}, open(P("timing", "voice_offsets.json"), "w"))
print(f"input/voice.mp3: {dur(P('input', 'voice.mp3')):.1f} s; part starts {offs}")
