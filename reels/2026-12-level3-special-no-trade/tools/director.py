#!/usr/bin/env python3
"""Level 3, special lesson director (the art of not trading), from the owner's script and a synthetic voice (ElevenLabs): the hook (your best
trade today may be the one you did not take), the skill no indicator shows, the hunter who waits, why not trading is hard (the brain wants
action, the fear of missing out, «a trader trades every day»), the seven no-trade situations with a bar on top and a board on the right
(scenario not active, outside the window, red news, a range day, an incomplete checklist, after two losses, a bad state), what to do instead
(watch with a purpose and paper trades, review the journal, rest), the simple math of 20 trades, the «trades I did not take» column, the
empty week, the practice, the summary, the end and the next lesson (the winning trade, level 3 lesson 10). The voice barely pauses, so
Whisper's sentences are long: most cuts sit in the word gaps inside them. Rules: charts under 30% of the time, no two shots of a kind in a
row, the picture changes every 4-7 s, every cut and event locked to the narration (timing/asr.json + words.json). Writes
remotion/src/shots.json and remotion/audio/timing/timeline.json.
Anchors: a sentence index (the cut in the pause before it), [sentence, word(, nth)] (just before that word), ("gap", sentence, word(, nth))
(in the gap before that word) or seconds; a word written «=word» must match exactly (otherwise it is a prefix).
usage: director.py"""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__)); L = lambda *a: os.path.join(HERE, "..", *a)
A = json.load(open(L("timing", "asr.json")))["sentences"]
W = json.load(open(L("timing", "words.json"), encoding="utf-8"))["words"]
LINES = json.load(open(L("timing", "lines.json"), encoding="utf-8"))["lines"]
FPS, VOICE_CUT = 30, 350.05                     # the synthetic voice ends on «مالی» at 350.04 (no brand line to cut)
OUT = round(VOICE_CUT + 4.4, 2)

def widx(sent, w, nth=1):
    ex = w.startswith("="); w = w.lstrip("=")
    hits = [i for i, x in enumerate(W) if x["sent"] == sent and (x["w"].rstrip("،.؟!:؛") == w if ex else x["w"].rstrip("،.؟!:؛").startswith(w))]
    assert len(hits) >= nth, f"word {w!r} not in sentence {sent}"
    return hits[nth - 1]
word = lambda sent, w, nth=1: W[widx(sent, w, nth)]["s"]
def cut(a):
    if isinstance(a, float): return a
    if isinstance(a, int): return 0.0 if a == 0 else round((A[a - 1]["end"] + A[a]["start"]) / 2, 3)
    if a[0] == "gap": i = widx(*a[1:]); return round((W[i - 1]["e"] + W[i]["s"]) / 2, 3)
    return round(word(*a) - 0.08, 3)

TYPES = {"typo": "تایپوگرافی سینمایی", "scene": "صحنه‌سازی", "info": "اینفوگرافیک", "ui": "UI متحرک", "object": "موشن‌گرافیک اشیا",
         "chart": "چارت", "cta": "CTA", "brand": "پایان برند", "recap": "مرور", "map": "نقشه (map-route)", "teardown": "کالبدشکافی (teardown)",
         "stat": "نمودار مقایسه (stat-chart)", "paper": "میز کاغذی (paper-desk)", "preview": "پیش‌نمایش", "title": "کارت فصل"}
# id, start anchor, type, component, camera, on-screen text, events {key: word anchor}, extra fields
S = [
 ("P01", 0, "typo", "hookNoTrade", "push", [], {"best": (0, "بهترین"), "maybe": (1, "شاید"), "didnt": (1, "نکردی")}, {}),
 ("P02", ("gap", 1, "امروز"), "recap", "skillTitle", "pan", [], {"skill": (1, "مهارتی"), "indicator": (1, "اندیکاتوری"), "art": (1, "هنر"), "pros": (1, "حرفه")}, {}),
 ("P03", 2, "scene", "hunter", "push", [], {"hunter": (2, "شکارچی"), "wait": (2, "منتظر"), "sound": (2, "صدایی"), "out": (2, "تمام"), "escape": (2, "فرار"), "only": (2, "فقط"), "range": (2, "تیررس"), "pro": (2, "معامله")}, {}),
 ("P04", 3, "typo", "whyHard", "pan", [], {"why": (3, "چرا"), "chart": (4, "چارت"), "brain": (4, "مغزت"), "work": (4, "کار")}, {}),
 ("P05", ("gap", 4, "حرکت"), "chart", "fomoChart", "push", [], {"move": (4, "حرکت"), "miss": (4, "جا"), "fomo": (4, "ترس"), "bad": (4, "دلیل")}, {}),
 ("P06", ("gap", 4, "=یک"), "info", "proWeek", "pan", [], {"many": (4, "خیلی"), "daily": (4, "هر"), "pro": (4, "حرفه"), "look": (4, "نگاه"), "sometimes": (4, "گاهی")}, {}),
 ("P07", ("gap", 4, "حالا"), "paper", "sticky7", "push", [], {"seven": (4, "هفت"), "paper": (4, "کاغذ"), "stick": (4, "بچسبان")}, {}),
 ("P08", ("gap", 4, "=یک", 2), "object", "s1Zone", "pan", [], {"zone": (4, "ناحیه"), "noreason": (4, "هیچ"), "pretty": (4, "زیبا")}, {"sit": 1}),
 ("P09", 5, "map", "s2Window", "push", [], {"out": (5, "بیرون"), "eleven": (5, "یازده"), "over": (5, "تمام")}, {"sit": 2}),
 ("P10", 6, "ui", "s3News", "pan", [], {"news": (7, "خبر"), "half": (7, "نیم"), "after": (7, "بعد")}, {"sit": 3}),
 ("P11", 8, "chart", "s4Range", "push", [], {"range": (8, "محدوده"), "hits": (8, "سقف"), "nobos": (8, "هیچ")}, {"sit": 4}),
 ("P12", ("gap", 8, "پنج"), "teardown", "s5Check", "pan", [], {"check": (8, "چک"), "one": (8, "=یک"), "notrade": (8, "معامله"), "notsix": (8, "شش"), "seven": (8, "هفت", 3)}, {"sit": 5}),
 ("P13", 9, "object", "s6TwoLoss", "push", [], {"two": (9, "=دو"), "mind": (9, "ذهنت"), "calm": (9, "آرام"), "any": (9, "=هر"), "revenge": (9, "انتقام"), "off": (9, "خاموش")}, {"sit": 6}),
 ("P14", 10, "scene", "s7Mood", "pan", [], {"mood": (10, "حال"), "tired": (11, "خستگی"), "angry": (11, "عصبانیت"), "money": (11, "نگرانی"), "sleep": (11, "بی"), "ready": (11, "اگر"), "analysis": (11, "بهترین")}, {"sit": 7}),
 ("P15", 12, "typo", "whatToDo", "push", [], {"q": (12, "اگر"), "what": (12, "چه"), "answer": (13, "جواب"), "three": (15, "=سه")}, {}),
 ("P16", 16, "chart", "watchPurpose", "pan", [], {"watch": (16, "تماشا"), "journal": (16, "ژورنال"), "ny": (17, "حرکت"), "london": (17, "لندن"), "entry": (17, "اگر"), "where": (17, "کجا"), "sl": (17, "حد"), "paper": (17, "کاغذی"), "nomoney": (17, "بدون")}, {}),
 ("P17", 18, "paper", "reviewRest", "push", [], {"review": (18, "مرور"), "open": (18, "ژورنال"), "wrong": (18, "اشتباه"), "rest": (19, "استراحت"), "work": (19, "=کار"), "tired": (19, "ذهن")}, {}),
 ("P18", ("gap", 19, "حالا"), "stat", "math20", "pan", [], {"simple": (19, "حساب"), "money": (19, "پول"), "month": (19, "ماه"), "plan": (19, "طبق"), "emo": (19, "دیگر"), "r1": (19, "حوصله"), "r2": (19, "ترس"), "r3": (19, "انتقام"), "profit": (19, "سودده"), "but": (19, "اما"), "eat": (19, "می‌خورند"), "only": (19, "فقط"), "half": (19, "نصف")}, {}),
 ("P19", ("gap", 19, "=به"), "paper", "notTakenCol", "push", [], {"column": (19, "ستون"), "colname": (19, "نکردم"), "write": (19, "=هر"), "weekend": (19, "آخر"), "often": (20, "خیلی"), "saved": (20, "نجات")}, {}),
 ("P20", ("gap", 20, "=یک"), "object", "emptyWeek", "pan", [], {"empty": (20, "خالی"), "one": (20, "=یک", 2), "zero": (20, "صفر"), "notfail": (20, "شکست"), "market": (20, "بازار"), "you": (20, "=تو", 2), "plan": (20, "طبق"), "success": (20, "موفقیت")}, {}),
 ("P21", 21, "paper", "practiceNT", "push", [], {"seven": (21, "=هفت"), "write": (21, "بنویس"), "column": (21, "ستون"), "week": (21, "=هفته"), "hand": (21, "دستت"), "buy": (21, "دکمه"), "read": (21, "بخوان")}, {}),
 ("P22", ("gap", 21, "خلاصه"), "recap", "summaryNT", "pan", ["خلاصه درس امروز"], {"skill": (21, "مهارت"), "n1": (21, "سناریوی"), "n2": (21, "بیرون"), "n3": (21, "خبر"), "n4": (21, "=روز"), "n5": (21, "چک"), "n6": (21, "=بعد"), "n7": (21, "=حال"), "seven": (21, "=هفت", 2), "free": (22, "=وقت"), "f1": (22, "تماشای"), "f2": (22, "مرور"), "f3": (22, "استراحت"), "empty": (22, "هفته")}, {}),
 ("P23", 23, "cta", "ctaEnd", "push", [], {"like": (23, "لایک"), "happy": (23, "خوشحالمان"), "sub": (23, "دنبال"), "bell": (23, "زنگوله"), "ig": (23, "اینستاگرامم"), "follow": (23, "فالو")}, {}),
 ("P24", ("gap", 23, "=در"), "preview", "nextWin", "pan", ["درس بعد: کالبدشکافی یک معامله سودده"], {"win": (23, "سودده"), "anat": (23, "کالبدشکافی"), "plan": (23, "پلن"), "exit": (23, "خروج"), "all": (23, "همه"), "tog": (23, "کنار")}, {}),
 ("P25", (23, "=من"), "brand", "outroNT", "push", [], {}, {}),
]
IMPACT = ("P03", "P08", "P15", "P18", "P22")

def T(v): return v if isinstance(v, float) else cut(v) if (isinstance(v, tuple) and v[0] == "gap") else word(*v)
TAIL = next((i for i, w in enumerate(W) if w["s"] >= VOICE_CUT), len(W))
shots = []
for k, (sid, at, ty, comp, cam, text, ev, extra) in enumerate(S):
    t0 = cut(at); t1 = cut(S[k + 1][1]) if k + 1 < len(S) else OUT
    e = {key: round(T(v) - t0, 3) for key, v in ev.items()}
    for key, v in e.items(): assert -0.5 < v < t1 - t0 + 0.2, (sid, key, v, t1 - t0)
    spoken = " ".join(w["w"] for i, w in enumerate(W) if t0 - 0.05 <= w["s"] < t1 - 0.05 and i < TAIL)
    shots.append({"id": sid, "type": ty, "comp": comp, "cam": cam, "from": t0, "to": round(t1, 3), "text": text, "ev": e, **extra, "spoken": spoken})
for a, b in zip(shots, shots[1:]):
    assert a["type"] != b["type"], f"{a['id']} and {b['id']} are both {a['type']}"
    assert b["from"] > a["from"] + 1.5, (a["id"], b["id"])
by = {s["id"]: s for s in shots}; E = lambda sid, k: by[sid]["from"] + by[sid]["ev"][k]; F = lambda sid: by[sid]["from"]

# ---- sound: the owner's library (levels as in the lessons before), one impact per 15 s on the cuts, a riser ends on its hit ----
LIB = "../../../brand/sfx/"
cue = lambda f, t, db, **k: {"type": "sample", "file": LIB + f, "db": db, "t": round(t, 3), **k}
whoosh = lambda sid: cue("whoosh/whoosh_01_soft.wav", F(sid) - 0.398, -11)
slide = lambda t, db=-12: cue("whoosh/whoosh_05_slide.wav", t, db)
tap = lambda t, db=-14: cue("click/click_01_tap.wav", t, db)
tick = lambda t, db=-15: cue("click/click_02_tap_short.wav", t, db)
pop_ = lambda t, db=-11: cue("click/click_03_badge_pop.wav", t, db)
correct = lambda t, db=-14: cue("click/click_05_correct.wav", t, db)
gears = lambda t, db=-15: cue("gears/gears_01.wav", t, db)
impact = lambda t, db=-10, f="impact_01_boom": cue(f"impact/{f}.wav", t, db)
def riser_into(t, imp=None, db=-10): return [cue("riser/riser_02_short.wav", t, -9, end=True), impact(t, db, imp) if imp else pop_(t)]
# sounds follow the events of each shot: a riser and an impact on the hook and every chapter card, a whoosh on the other cuts, a correct
# on each tick, a pop on the refusals and warnings, a slide on the caption bars, ticks and taps in between
BAD = {"sound", "out", "escape", "miss", "fomo", "bad", "noreason", "over", "news", "nobos", "notsix", "revenge", "off", "tired", "angry", "money", "sleep", "analysis", "wrong", "eat", "notfail", "emo"}
GOOD = {"seven", "range_", "saved", "success", "didnt", "only", "half"}
sfx = riser_into(0.9, "impact_01_boom", -11)
for k, sh in enumerate(shots):
    if sh["type"] == "title" or sh["id"] in IMPACT: sfx += riser_into(sh["from"] + 0.05, "impact_01_boom", -12)
    elif k: sfx.append(whoosh(sh["id"]) if sh["type"] != "chart" else slide(sh["from"] + 0.2, -13))
    for j, (key, v) in enumerate(sorted(sh["ev"].items(), key=lambda kv: kv[1])):
        t = sh["from"] + v
        if key == "tick" or (key[0] == "k" and key[1:].isdigit()) or key in GOOD: sfx.append(correct(t + 0.2))
        elif key == "cap": sfx.append(slide(t, -15))
        elif key in BAD or (key[0] == "m" and key[1:].isdigit()): sfx.append(pop_(t, -13))
        else: sfx.append(tick(t) if j % 2 == 0 else tap(t, -15))
sfx += riser_into(VOICE_CUT + 0.5, "impact_03_reverb_cut4s", -9)                 # the logo hit after «مالی»
sfx.sort(key=lambda s: s["t"])
imp = [s["t"] for s in sfx if "impact" in s["file"]]; assert all(b - a >= 15 for a, b in zip(imp, imp[1:])), imp
music = {"bpm": 80, "sections": [[0.0, 1], [F("P02"), 2], [F("P03"), 1], [F("P05"), 2], [F("P08"), 3], [F("P15"), 1], [F("P16"), 2], [F("P18"), 3], [F("P20"), 2], [F("P22"), 1],
                               [F("P23"), 2], [F("P25"), 1]],
         "accents": [0.9] + [F(x) for x in IMPACT] + [F("P25")]}
R = L("remotion"); [os.makedirs(os.path.join(R, *p), exist_ok=True) for p in (("src",), ("audio", "timing"), ("audio", "build"))]
lines = [{"start": l["start"], "end": min(l["end"], VOICE_CUT), "words": [{"t": w["t"], "s": w["s"], "e": w["e"]} for w in l["words"]]} for l in LINES if l["start"] < VOICE_CUT]
json.dump({"fps": FPS, "duration": OUT, "size": [1920, 1080], "shots": shots, "lines": lines}, open(os.path.join(R, "src", "shots.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
json.dump({"mode": "lesson", "duration": OUT, "fps": FPS, "voice_src": "../../input/voice.mp3", "voice_cut": VOICE_CUT, "sfx": sfx, "silences": [], "music": music},
          open(os.path.join(R, "audio", "timing", "timeline.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
tot, cnt = {}, {}
for s in shots: tot[s["type"]] = tot.get(s["type"], 0) + (s["to"] - s["from"]); cnt[s["type"]] = cnt.get(s["type"], 0) + 1
json.dump({"types": TYPES, "count": cnt, "seconds": {k: round(v, 1) for k, v in tot.items()}}, open(L("timing", "variety.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(f"{len(shots)} shots; {len(sfx)} sfx cues, impacts at {[round(x, 1) for x in imp]}; chart {tot.get('chart', 0):.0f} s of {OUT:.0f} s")
for s in shots: print(f"{s['id']:4} {s['type']:6} {s['from']:7.2f}-{s['to']:7.2f} {s['to'] - s['from']:5.1f}s  {s['spoken'][:62]}")
