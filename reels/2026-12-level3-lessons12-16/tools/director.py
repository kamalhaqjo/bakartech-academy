#!/usr/bin/env python3
"""Level 3, lessons 12 to 16 in one video: the director. Reads the shot list (tools/shots_data.py), finds every anchor phrase in the timed
words (timing/words.json, from Whisper on input/voice_video.wav and the text input/narration_spoken.txt) and writes
remotion/src/shots.json and remotion/audio/timing/timeline.json (sound cues, music sections). Rules checked here: no two shots of a kind in
a row, every event inside its shot, impacts at least 15 s apart, charts under 30% of the time.
--draft: no voice yet; the words are timed from the text alone (0.40 s a word, longer at commas and full stops, 1.6 s before a chapter) so
the shots and stills can be checked before the narration exists (shots.json only, marked draft).  usage: director.py [--draft]"""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); L = lambda *a: os.path.join(HERE, "..", *a)
sys.path.insert(0, HERE); from shots_data import S, CHAPTERS, LESSON, IMPACT
DRAFT = "--draft" in sys.argv
FPS = 30
norm = lambda s: re.sub(r"[ً-ٰٟٔ‌‍.،,؛؟?!:«»…\"'()]", "", s).replace("ي", "ی").replace("ك", "ک").replace("أ", "ا").replace("آ", "ا")
if DRAFT:
    toks = open(L("input", "narration_video.txt"), encoding="utf-8").read().split(); W, t = [], 0.3
    for k, w in enumerate(toks):
        if norm(w) == "فصل" and k and toks[k - 1][-1] in ".؟!:": t += 1.0
        d = 0.16 + 0.055 * len(norm(w)); W.append({"w": w, "s": round(t, 3), "e": round(t + d, 3)}); t += d + (0.45 if w[-1] in ".؟!" else 0.22 if w[-1] in "،:؛" else 0.05)
        if k + 1 < len(toks) and w[-1] in ".؟!" and False: pass
    LINES = []
else:
    W = json.load(open(L("timing", "words.json"), encoding="utf-8"))["words"]
    LINES = json.load(open(L("timing", "lines.json"), encoding="utf-8"))["lines"]
NW = [norm(w["w"]) for w in W]
VOICE_END = W[-1]["e"]; OUT = round(VOICE_END + 4.6, 2)

def find(phrase, a, b=None):
    ps = [p for p in phrase.split()]; b = len(NW) if b is None else min(b, len(NW))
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
shots = []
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
    if ty == "title": x.update({"name": CHAPTERS[x["n"] - 1], "lesson": LESSON[x["n"]]})
    shots.append({"id": sid, "type": ty, "comp": comp, "cam": "push" if k % 2 == 0 else "pan", "from": t0, "to": round(t1, 3), "text": [], "ev": e, **x, "spoken": spoken})
# QA of the full render (freezedetect n=0.003 d=3): these shots drew nothing until their first phrase, so the screen stayed empty for 3-5.6 s
# while the voice ran. Their first element now comes in with the shot (0.7 s in); every later element stays on its phrase.
# P070 holds its first element until the second one at 5.4 s, so its first element comes at 2.4 s (no hold over 3 s on either side).
EARLY = {"P004": 0.7, "P011": 0.7, "P030": 0.7, "P035": 0.7, "P065": 0.7, "P070": 2.4, "P076": 0.7, "P077": 0.7, "P084": 0.7, "P088": 0.7, "P095": 0.7,
         "P100": 0.7, "P121": 0.7}
for sh in shots:
    if sh["id"] in EARLY and sh["ev"]:
        k0 = min(sh["ev"], key=sh["ev"].get); sh["ev"][k0] = min(sh["ev"][k0], EARLY[sh["id"]])
for a, b in zip(shots, shots[1:]):
    assert a["type"] != b["type"], f"{a['id']} and {b['id']} are both {a['type']}"
    assert b["from"] > a["from"] + 1.5, (a["id"], b["id"], b["from"] - a["from"])
by = {s["id"]: s for s in shots}; F = lambda sid: by[sid]["from"]

R = L("remotion"); [os.makedirs(os.path.join(R, *p), exist_ok=True) for p in (("src",), ("audio", "timing"), ("audio", "build"))]
lines = [{"start": l["start"], "end": l["end"], "words": [{"t": w["t"], "s": w["s"], "e": w["e"]} for w in l["words"]]} for l in LINES]
json.dump({"fps": FPS, "duration": OUT, "size": [1920, 1080], "draft": DRAFT, "chapters": CHAPTERS, "shots": shots, "lines": lines},
          open(os.path.join(R, "src", "shots.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)

# ---- sound: the owner's library (levels as in lesson 11), a riser + impact on every chapter card and on the IMPACT shots (>= 15 s apart),
# a whoosh on the other cuts (a slide into the charts), a correct on the ticks and good keys, a pop on the warnings, ticks and taps between
LIB = "../../../brand/sfx/"
cue = lambda f, t, db, **k: {"type": "sample", "file": LIB + f, "db": db, "t": round(t, 3), **k}
whoosh = lambda sid: cue("whoosh/whoosh_01_soft.wav", F(sid) - 0.398, -11)
slide = lambda t, db=-12: cue("whoosh/whoosh_05_slide.wav", t, db)
tap = lambda t, db=-14: cue("click/click_01_tap.wav", t, db)
tick = lambda t, db=-15: cue("click/click_02_tap_short.wav", t, db)
pop_ = lambda t, db=-11: cue("click/click_03_badge_pop.wav", t, db)
correct = lambda t, db=-14: cue("click/click_05_correct.wav", t, db)
impact = lambda t, db=-10, f="impact_01_boom": cue(f"impact/{f}.wav", t, db)
def riser_into(t, imp=None, db=-10): return [cue("riser/riser_02_short.wav", t, -9, end=True), impact(t, db, imp) if imp else pop_(t)]
BAD = {"sl", "hit", "hit2", "loss", "void", "ban", "below", "worse", "enemy", "nosl", "anger", "double", "lower", "two_", "lost", "dont", "fail", "revenge", "near",
       "rush", "vol", "risk_", "noise", "emo", "fear", "zero", "close_", "far", "news", "messy", "never", "court", "blame", "trap", "loan", "other", "guar", "none_",
       "wrong", "lose", "vague", "notclear", "wish", "broken", "more", "off", "m1_", "notana", "nofeel", "heart", "early", "rev", "stop", "notnew", "no", "few", "three_"}
GOOD = {"tick", "valid", "conf", "first", "tp", "r3", "total", "free", "be", "half", "plan", "calm", "goal", "funded", "pass", "alive", "own", "next", "num", "back_",
        "habit", "step", "better", "coach", "rule", "read", "one", "y52", "pos", "exec", "ok", "right", "rest", "cont", "b1", "b2", "same", "simple", "fresh"}
sfx = riser_into(0.9, "impact_01_boom", -11); imp_t = [0.9]
for k, sh in enumerate(shots):
    big = sh["type"] == "title" or sh["id"] in IMPACT
    if big and sh["from"] + 0.05 - imp_t[-1] >= 15: sfx += riser_into(sh["from"] + 0.05, "impact_01_boom", -12); imp_t.append(sh["from"] + 0.05)
    elif k: sfx.append(whoosh(sh["id"]) if sh["type"] != "chart" else slide(sh["from"] + 0.2, -13))
    last = -9
    for j, (key, v) in enumerate(sorted(sh["ev"].items(), key=lambda kv: kv[1])):
        t = sh["from"] + v
        if t - last < 0.35: continue                     # no two cues on top of each other
        last = t
        if key in GOOD or (key[0] == "k" and key[1:].isdigit()): sfx.append(correct(t + 0.2))
        elif key in BAD or (key[0] == "m" and key[1:].isdigit() and sh["comp"] not in ("dowTrade",)): sfx.append(pop_(t, -13))
        else: sfx.append(tick(t) if j % 2 == 0 else tap(t, -15))
sfx += riser_into(VOICE_END + 0.5, "impact_03_reverb_cut4s", -9); imp_t.append(VOICE_END + 0.5)
sfx.sort(key=lambda s: s["t"])
imp = [s["t"] for s in sfx if "impact" in s["file"]]; assert all(b - a >= 15 for a, b in zip(imp, imp[1:])), imp
# music: calm (1) under the explanations, a lift (2) on the examples, the drive (3) on the reveals; back to 1 at every chapter card
ENERGY = {"title": 1, "chart": 2, "stat": 3, "teardown": 2, "recap": 1, "cta": 2, "brand": 1}
sec, prev = [], None
for sh in shots:
    e = ENERGY.get(sh["type"], 2 if sh["id"] in IMPACT else 1)
    if e != prev and (not sec or sh["from"] - sec[-1][0] >= 8): sec.append([0.0 if not sec else sh["from"], e]); prev = e
music = {"bpm": 80, "sections": sec, "accents": [round(x, 3) for x in imp]}
if not DRAFT:
    json.dump({"mode": "lesson", "duration": OUT, "fps": FPS, "voice_src": "../../input/voice_video.wav", "voice_cut": round(VOICE_END + 0.3, 3), "sfx": sfx, "silences": [], "music": music},
              open(os.path.join(R, "audio", "timing", "timeline.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
tot, cnt = {}, {}
for s in shots: tot[s["type"]] = tot.get(s["type"], 0) + (s["to"] - s["from"]); cnt[s["type"]] = cnt.get(s["type"], 0) + 1
json.dump({"count": cnt, "seconds": {k: round(v, 1) for k, v in tot.items()}}, open(L("timing", "variety.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
assert tot.get("chart", 0) < 0.3 * OUT
print(f"{'DRAFT ' if DRAFT else ''}{len(shots)} shots, {OUT:.0f} s ({OUT / 60:.1f} min); {len(sfx)} sfx cues, {len(imp)} impacts; chart {tot.get('chart', 0):.0f} s")
for s in shots: print(f"{s['id']:5} {s['type']:8} {s['comp']:14} {s['from']:7.1f}-{s['to']:7.1f} {s['to'] - s['from']:5.1f}s  {s['spoken'][:56]}")
