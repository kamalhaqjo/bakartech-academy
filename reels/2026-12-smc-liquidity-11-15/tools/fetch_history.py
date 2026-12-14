#!/usr/bin/env python3
"""BUILD.md step 2: the ten voice parts were already made in the ElevenLabs account (Adam - Deep English Story Voice, Eleven v3, Persian,
12 December). Nothing is generated here: the history is read (GET /v1/history, paged), every part text (input/parts/partNN.txt) is matched
exactly to the item text (whitespace folded), the newest matching item is chosen, and only that one is downloaded
(GET /v1/history/{id}/audio) to input/parts/partNN.mp3. A part already on disk is kept. Then the parts are joined in order with 0.6 s of
silence -> input/voice.mp3, and timing/history.json records the item ids, dates, voice and model. The API key is added by the session's
network proxy (environment network secret for api.elevenlabs.io, header xi-api-key), so none is kept here.
usage: fetch_history.py [--list]   (--list only prints what the history holds)"""
import json, os, re, subprocess, sys, time
HERE = os.path.dirname(os.path.abspath(__file__)); P = lambda *a: os.path.join(HERE, "..", *a)
API = "https://api.elevenlabs.io"
fold = lambda s: re.sub(r"\s+", " ", s.replace("‌", "‌")).strip()

def get(url, out=None):
    for tries in range(4):
        cmd = ["curl", "-sS", "-m", "120", "-w", "\n%{http_code}", url] if out is None else ["curl", "-sS", "-m", "300", "-o", out, "-w", "%{http_code}", url]
        r = subprocess.run(cmd, capture_output=True, text=True)
        code = (r.stdout.rsplit("\n", 1)[-1] if out is None else r.stdout).strip()
        if code == "200": return r.stdout.rsplit("\n", 1)[0] if out is None else True
        print(f"GET {url.split('?')[0]} -> {code or r.stderr.strip()[:200]} (try {tries + 1})", file=sys.stderr)
        if code in ("401", "403", "404"): break
        time.sleep(3 * (tries + 1))
    raise SystemExit(f"request failed: {url.split('?')[0]}")

itext = lambda it: it.get("text") or " ".join(d.get("text", "") for d in (it.get("dialogue") or []))
items, after = [], None
while True:
    q = f"{API}/v1/history?page_size=1000" + (f"&start_after_history_item_id={after}" if after else "")
    d = json.loads(get(q)); items += d.get("history", [])
    if not d.get("has_more"): break
    after = d.get("last_history_item_id") or items[-1]["history_item_id"]
print(f"{len(items)} history items")
if "--list" in sys.argv:
    for it in items[:60]: print(it["history_item_id"], time.strftime("%Y-%m-%d %H:%M", time.gmtime(it["date_unix"])), it.get("voice_name"), it.get("model_id"), fold(itext(it))[:60])
    raise SystemExit(0)

rec = {}
for n in range(1, 11):
    want = fold(open(P("input", "parts", f"part{n:02d}.txt"), encoding="utf-8").read())
    hits = sorted([it for it in items if fold(itext(it)) == want], key=lambda it: -it["date_unix"])
    mp3 = P("input", "parts", f"part{n:02d}.mp3")
    if not hits: rec[n] = None; print(f"part{n:02d}: no exact match in the history"); continue
    it = hits[0]
    rec[n] = {"id": it["history_item_id"], "date": time.strftime("%Y-%m-%d %H:%M UTC", time.gmtime(it["date_unix"])), "voice": it.get("voice_name") or ((it.get("dialogue") or [{}])[0].get("voice_name")),
              "model": it.get("model_id"), "matches": len(hits), "settings": it.get("settings")}
    if os.path.exists(mp3) and os.path.getsize(mp3) > 10000: print(f"part{n:02d}: kept the file on disk"); continue
    get(f"{API}/v1/history/{it['history_item_id']}/audio", mp3 + ".tmp"); os.replace(mp3 + ".tmp", mp3)
    print(f"part{n:02d}: {it['history_item_id']} {rec[n]['date']} {rec[n]['voice']} {rec[n]['model']} ({len(hits)} matching, newest taken)")
json.dump(rec, open(P("timing", "history.json"), "w"), ensure_ascii=False, indent=1)
missing = [n for n, r in rec.items() if r is None]
if missing: raise SystemExit(f"missing parts: {missing} (make only these, same voice and settings)")

# join: part01, 0.6 s silence, part02, ... -> input/voice.mp3 (44.1 kHz mono as the parts)
parts = [P("input", "parts", f"part{n:02d}.mp3") for n in range(1, 11)]
fc = "".join(f"[{i}:a]aresample=44100,aformat=channel_layouts=mono[a{i}];" for i in range(10))
fc += "".join(f"[a{i}]" + (f"[s{i}]" if i < 9 else "") for i in range(10))
sil = "".join(f"anullsrc=r=44100:cl=mono,atrim=0:0.6[s{i}];" for i in range(9))
cmd = ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y"] + sum([["-i", p] for p in parts], []) + ["-filter_complex", sil + fc + "concat=n=19:v=0:a=1[out]", "-map", "[out]", "-c:a", "libmp3lame", "-b:a", "192k", P("input", "voice.mp3")]
subprocess.run(cmd, check=True)
dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", P("input", "voice.mp3")], capture_output=True, text=True).stdout)
print(f"input/voice.mp3: {dur:.1f} s ({dur / 60:.1f} min)")
