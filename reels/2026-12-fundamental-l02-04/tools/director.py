#!/usr/bin/env python3
"""Fundamental analysis course, lessons 2 to 4 in one video: the director. Reads the shot list (tools/shots_data.py), finds every anchor phrase in the timed
words (timing/words.json, from Whisper on input/voice_video.wav and the text input/narration_spoken.txt) and writes remotion/src/shots.json
and remotion/audio/timing/timeline.json (Davino SFX cues from ../brand/sfx, music sections). Rules checked here (bakar-director): no two
shots of a kind in a row, every event inside its shot, impacts at least 15 s apart, charts under 30% of the time.
--draft: no voice yet; the words are timed from the text alone so the stills can be checked first.  usage: director.py [--draft]"""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); L = lambda *a: os.path.join(HERE, "..", *a)
sys.path.insert(0, HERE); from shots_data import S, PART, LESSON, IMPACT
DRAFT = "--draft" in sys.argv
FPS = 30
norm = lambda s: re.sub(r"[ً-ٰ‌‍.،,؛؟?!:«»…\"'()]", "", s).replace("ي", "ی").replace("ك", "ک").replace("أ", "ا").replace("آ", "ا").replace("ۀ", "ه")
if DRAFT:
    toks = open(L("input", "narration_video.txt"), encoding="utf-8").read().split(); W, t = [], 0.3
    for k, w in enumerate(toks):
        d = 0.16 + 0.055 * len(norm(w)); W.append({"w": w, "s": round(t, 3), "e": round(t + d, 3)}); t += d + (0.45 if w[-1] in ".؟!" else 0.22 if w[-1] in "،:؛" else 0.05)
    LINES = []
else:
    W = json.load(open(L("timing", "words.json"), encoding="utf-8"))["words"]
    LINES = json.load(open(L("timing", "lines.json"), encoding="utf-8"))["lines"]
NW = [norm(w["w"]) for w in W]
VOICE_END = W[-1]["e"]; OUT = round(VOICE_END + 5.0, 2)

def find(phrase, a, b=None):
    ps = phrase.split(); b = len(NW) if b is None else min(b, len(NW))
    for i in range(a, b):
        ok = True
        for j, p in enumerate(ps):
            ex = p.startswith("="); p = norm(p.lstrip("="))
            if i + j >= len(NW) or not (NW[i + j] == p if ex else NW[i + j].startswith(p)): ok = False; break
        if ok: return i
    raise SystemExit(f"phrase «{phrase}» not found in words {a}-{b}: {' '.join(w['w'] for w in W[a:a + 14])} …")

starts, cur = [], 0                                     # the first word of each shot
for sid, at, *_ in S:
    i = 0 if at is None else find(at, cur); assert i >= cur, sid; starts.append(i); cur = i + 1
cutT = lambda i: 0.0 if i == 0 else round((W[i - 1]["e"] + W[i]["s"]) / 2, 3)
shots, part = [], 0
for k, (sid, at, ty, comp, ev, extra) in enumerate(S):
    i0, i1 = starts[k], starts[k + 1] if k + 1 < len(S) else len(W)
    t0, t1 = cutT(i0), (cutT(i1) if k + 1 < len(S) else OUT)
    e = {}
    for key, ph in ev.items():
        if isinstance(ph, (int, float)): e[key] = float(ph); continue
        j = find(ph, i0, i1 + 2); e[key] = round(max(0.05, W[j]["s"] - 0.08 - t0), 3)
        assert e[key] < t1 - t0 + 0.2, (sid, key, e[key], t1 - t0)
    spoken = " ".join(w["w"] for w in W[i0:i1])
    x = dict(extra)
    if ty == "title": part = x["n"]; x.setdefault("name", PART[x["n"] - 1]); x["lesson"] = LESSON[x["n"]]
    shots.append({"id": sid, "type": ty, "comp": comp, "part": part, "cam": ["push", "pan", "rise"][k % 3], "from": t0, "to": round(t1, 3), "ev": e, **x, "spoken": spoken})
# a shot whose first event comes late would hold an empty frame: its first element comes in with the shot (QA list, filled after the render)
EARLY = {}
for sh in shots:
    if sh["id"] in EARLY and sh["ev"]:
        k0 = min(sh["ev"], key=sh["ev"].get); sh["ev"][k0] = min(sh["ev"][k0], EARLY[sh["id"]])
for a, b in zip(shots, shots[1:]):
    assert a["type"] != b["type"], f"{a['id']} and {b['id']} are both {a['type']}"
    assert b["from"] > a["from"] + 1.5, (a["id"], b["id"], b["from"] - a["from"])
by = {s["id"]: s for s in shots}; F = lambda sid: by[sid]["from"]
# the parts (for the chip «قسمت N از ۵» and the gold progress bar): from each part card to the next one
pt = [s["from"] for s in shots if s["type"] == "title"] + [OUT]
parts = [{"n": n + 1, "from": pt[n], "to": pt[n + 1]} for n in range(len(pt) - 1)]

R = L("remotion"); [os.makedirs(os.path.join(R, *p), exist_ok=True) for p in (("src",), ("audio", "timing"), ("audio", "build"))]
lines = [{"start": l["start"], "end": l["end"], "words": [{"t": w["t"], "s": w["s"], "e": w["e"]} for w in l["words"]]} for l in LINES]
json.dump({"fps": FPS, "duration": OUT, "size": [1920, 1080], "draft": DRAFT, "parts": parts, "shots": shots, "lines": lines},
          open(os.path.join(R, "src", "shots.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)

# ---- sound (bakar-director rule 8): the Davino.creator pack in ../brand/sfx about 14 dB under the speech: a whoosh on every cut, a riser
# that ends exactly on an impact for the part cards and the big beats only (>= 15 s apart), clicks on labels and ticks, the «correct» on a
# confirmed key, a pop on a warning, gears under the mechanism shots. A cue never lands on a key word: it sits 0.2 s before the word's event.
LIB = "../../../brand/sfx/"
cue = lambda f, t, db, **k: {"type": "sample", "file": LIB + f, "db": db, "t": round(t, 3), **k}
whoosh = lambda t, db=-13: cue("whoosh/whoosh_01_soft.wav", t, db)
slide = lambda t, db=-14: cue("whoosh/whoosh_05_slide.wav", t, db)
tap = lambda t, db=-16: cue("click/click_01_tap.wav", t, db)
tick = lambda t, db=-17: cue("click/click_02_tap_short.wav", t, db)
pop_ = lambda t, db=-14: cue("click/click_03_badge_pop.wav", t, db)
correct = lambda t, db=-15: cue("click/click_05_correct.wav", t, db)
gears = lambda t, db=-19: cue("gears/gears_01.wav", t, db)
impact = lambda t, db=-12, f="impact_01_boom": cue(f"impact/{f}.wav", t, db)
def riser_into(t, imp="impact_01_boom", db=-12): return [cue("riser/riser_02_short.wav", t, -12, end=True), impact(t, db, imp)]
BAD = {"danger", "not", "no", "never", "bet", "back", "worse", "jump", "hot", "red", "fear", "bad", "less", "weak", "guess", "wild", "flip", "num", "buy", "crash"}
GOOD = {"king", "ok", "in", "safe", "gap", "story", "map", "know", "most", "usd", "dxy", "sur", "five", "both"}
MECH = {"RateQuestion", "Seesaw", "ScaleDG"}
sfx = riser_into(0.6, "impact_01_boom", -13); imp_t = [0.6]
for k, sh in enumerate(shots):
    big = sh["type"] == "title" or sh["id"] in IMPACT
    if k and big and sh["from"] + 0.05 - imp_t[-1] >= 15: sfx += riser_into(sh["from"] + 0.05); imp_t.append(sh["from"] + 0.05)
    elif k: sfx.append(slide(sh["from"] - 0.25) if sh["type"] == "chart" else whoosh(sh["from"] - 0.38))
    if sh["comp"] in MECH: sfx.append(gears(sh["from"] + 0.4))
    last = sh["from"] + 0.3
    for j, (key, v) in enumerate(sorted(sh["ev"].items(), key=lambda kv: kv[1])):
        t = sh["from"] + v
        if t - last < 0.45: continue                     # no two cues on top of each other
        last = t
        if key in GOOD or re.fullmatch(r"(r|s|k|p|o|l|n|f)\d", key): sfx.append(correct(t - 0.05) if key in GOOD else tick(t - 0.05))
        elif key in BAD: sfx.append(pop_(t - 0.05))
        else: sfx.append(tap(t - 0.05) if j % 2 else tick(t - 0.05))
sfx += riser_into(VOICE_END + 0.6, "impact_03_reverb_cut4s", -12); imp_t.append(VOICE_END + 0.6)
sfx.sort(key=lambda s: s["t"])
imp = [s["t"] for s in sfx if "impact" in s["file"]]; assert all(b - a >= 15 for a, b in zip(imp, imp[1:])), imp
# music (calm, without melody, ducked under the voice by tools/sound.py): energy 1 under explanations, 2 under the hook, the charts,
# the course map, the snowy road and the practice
ENERGY = {"title": 1, "chart": 2, "hook": 2, "week": 2, "desk": 2, "crown": 2, "politics": 2, "four": 2, "rule": 2, "story": 2, "example": 2, "zone1": 2, "options": 2, "watch": 2, "cta": 2, "brand": 1}
sec, prev = [], None
for sh in shots:
    e = ENERGY.get(sh["type"], 1)
    if e != prev and (not sec or sh["from"] - sec[-1][0] >= 8): sec.append([0.0 if not sec else sh["from"], e]); prev = e
music = {"bpm": 76, "sections": sec, "accents": [round(x, 3) for x in imp]}
if not DRAFT:
    json.dump({"mode": "lesson", "duration": OUT, "fps": FPS, "voice_src": "../../input/voice_video.wav", "voice_cut": round(VOICE_END + 0.3, 3), "sfx": sfx, "silences": [], "music": music},
              open(os.path.join(R, "audio", "timing", "timeline.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
tot, cnt = {}, {}
for s in shots: tot[s["type"]] = tot.get(s["type"], 0) + (s["to"] - s["from"]); cnt[s["type"]] = cnt.get(s["type"], 0) + 1
json.dump({"count": cnt, "seconds": {k: round(v, 1) for k, v in tot.items()}, "chart_share": round(tot.get("chart", 0) / OUT, 3)},
          open(L("timing", "variety.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
assert tot.get("chart", 0) < 0.3 * OUT
print(f"{'DRAFT ' if DRAFT else ''}{len(shots)} shots, {OUT:.0f} s ({OUT / 60:.1f} min); {len(sfx)} sfx cues, {len(imp)} impacts; chart {tot.get('chart', 0):.0f} s ({100 * tot.get('chart', 0) / OUT:.0f}%)")
for s in shots: print(f"{s['id']:4} {s['type']:9} {s['comp']:13} {s['from']:7.1f}-{s['to']:7.1f} {s['to'] - s['from']:5.1f}s  {s['spoken'][:70]}")
