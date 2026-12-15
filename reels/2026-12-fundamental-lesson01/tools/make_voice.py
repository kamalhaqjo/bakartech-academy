#!/usr/bin/env python3
"""BUILD.md step 1 (fundamental analysis course, lesson 1): the voice stays the one of the Smart Money lessons. The ElevenLabs account history
(read for the Smart Money liquidity chapter on 14-15 December) has every Smart Money item on voice 6FiCmD8eY5VyjOdG5Zjk (Adam - Deep English
Story Voice), model eleven_v3, stability 0.5 (Natural), similarity 0.75, Persian; each of the four parts (input/parts/part01..04.txt) is made
here once with exactly those settings. A part already on disk is never made again. The key is added by the session's network proxy, so
none is kept here.
usage: make_voice.py [N ...]   (part numbers; default all four)"""
import json, os, subprocess, sys, time
from concurrent.futures import ThreadPoolExecutor
HERE = os.path.dirname(os.path.abspath(__file__)); P = lambda *a: os.path.join(HERE, "..", *a)
VOICE, MODEL = "6FiCmD8eY5VyjOdG5Zjk", "eleven_v3"
URL = f"https://api.elevenlabs.io/v1/text-to-speech/{VOICE}?output_format=mp3_44100_192"

def make(n):
    mp3 = P("input", "parts", f"part{n:02d}.mp3")
    if os.path.exists(mp3) and os.path.getsize(mp3) > 10000: return f"part{n:02d}: on disk, kept"
    text = open(P("input", "parts", f"part{n:02d}.txt"), encoding="utf-8").read().strip()
    body = {"text": text, "model_id": MODEL, "language_code": "fa", "voice_settings": {"stability": 0.5, "similarity_boost": 0.75}}
    for tries in range(5):
        hdr = mp3 + ".hdr"
        r = subprocess.run(["curl", "-sS", "-m", "600", "-D", hdr, "-o", mp3 + ".tmp", "-w", "%{http_code}", "-H", "Content-Type: application/json",
                            "--data-binary", "@-", URL], input=json.dumps(body, ensure_ascii=False), capture_output=True, text=True)
        code = r.stdout.strip()
        if code == "200" and os.path.getsize(mp3 + ".tmp") > 10000:
            os.replace(mp3 + ".tmp", mp3)
            hid = next((l.split(":", 1)[1].strip() for l in open(hdr) if l.lower().startswith("history-item-id")), "")
            os.remove(hdr)
            return f"part{n:02d}: made, {len(text)} chars, history item {hid}"
        err = open(mp3 + ".tmp", errors="replace").read()[:300] if os.path.exists(mp3 + ".tmp") else r.stderr[:300]
        print(f"part{n:02d}: {code} {err} (try {tries + 1})", file=sys.stderr, flush=True)
        if code in ("400", "401", "403", "422") and "language_code" in err and "language_code" in body:
            body.pop("language_code"); continue
        if code in ("400", "401", "403", "422"): break
        time.sleep(10 * (tries + 1))
    for f in (mp3 + ".tmp", mp3 + ".hdr"):
        if os.path.exists(f): os.remove(f)
    return f"part{n:02d}: FAILED ({code})"

nums = [int(a) for a in sys.argv[1:]] or list(range(1, 5))
with ThreadPoolExecutor(3) as ex:
    for line in ex.map(make, nums): print(line, flush=True)
