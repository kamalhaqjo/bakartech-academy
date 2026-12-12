#!/usr/bin/env python3
"""Writes DIRECTOR.md for level 3, lessons 12 to 16 in one video (the last part of level 3) from remotion/src/shots.json: one row per shot
with its time, the narrator's sentence, the scene type, the picture (from the scene's header comment in remotion/src/s16*.jsx, or from the
shot's own data for the shared layouts), the camera and the sound. Every cut and event is locked to the Whisper word timings of the voice
(tools/director.py); before the voice exists the times come from the text (director.py --draft) and the file says so.  usage: storyboard.py"""
import glob, json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); L = lambda *a: os.path.join(HERE, "..", *a)
sys.path.insert(0, HERE); from shots_data import IMPACT
d = json.load(open(L("remotion", "src", "shots.json"), encoding="utf-8")); S = d["shots"]; DRAFT = d.get("draft")
TYPES = {"typo": "تایپوگرافی", "scene": "صحنه", "info": "اینفوگرافیک", "chart": "چارت", "map": "طرح و نمودار", "stat": "عدد و آمار", "paper": "برگه روی میز",
         "ui": "رابط کاربری", "object": "شیء", "recap": "مرور", "title": "کارت فصل", "teardown": "کالبدشکافی", "cta": "دعوت", "preview": "پیش‌نمایش", "brand": "برند"}
CAM = {"push": "نزدیک شدن", "pan": "حرکت افقی", "float": "شناور"}
# the scene notes: the comment right above each exported scene component
NOTE = {}
for f in sorted(glob.glob(L("remotion", "src", "s16*.jsx"))):
    src = open(f, encoding="utf-8").read().split("\n")
    for i, line in enumerate(src):
        m = re.match(r"export (?:function|const) (\w+)", line)
        if not m: continue
        j, c = i - 1, []
        while j >= 0 and src[j].startswith("//"):
            c.insert(0, src[j].lstrip("/ ").strip(" -")); j -= 1
        if c: NOTE[m.group(1)] = re.sub(r"^\d+(-\d+)?(, \d+)*\s*(\([A-Z]+\))?[.:]\s*", "", " ".join(c)).strip()
NOTE.update({  # scenes whose code has no header comment right above them
 "hook5": "هوک: پنج موضوع یکی‌یکی، بعد «قسمت آخر سطح ۳ · در یک ویدیو»",
 "slThenRun": "چارت طلا (مثال فرضی): حد ضرر می‌خورد و دو دقیقه بعد قیمت همان جهتی می‌رود که گفته بودی",
 "exceptionM15": "چارت XAUUSD M15 (مثال فرضی): استثنا؛ بسته شدن شمع ۱۵ دقیقه زیر کف مهم، بستن زودتر از حد ضرر",
 "exitBOS": "چارت XAUUSD M15 (مثال فرضی): نشانه ۱، شکست ساختار مخالف؛ در خرید، بسته شدن زیر کف آخر",
 "dowTrade": "چارت US30 M5 (مثال فرضی): یک معامله داو در ۴ لحظه؛ حد ضرر به ورود، بستن نصف در ناحیه مهم، خروج",
 "planVsChart": "چارت هفته گذشته کنار برگه پلن: جهت هفتگی، ناحیه‌ها و سناریوی فعال تیک می‌خورند",
 "comment16": "پنل کامنت: «کدام فصل برایت مهم‌تر بود؟» و «چه سؤالی داری؟»",
 "nextHook16": "هوک ادامه: «این پایان راه نیست»، خط پیشرفت روز به روز",
 "outro16": "پنل معرفی: عکس کمال در دایره طلایی، Bakartech، «سطح ۳ · درس ۱۲ تا ۱۶: قسمت آخر»"})
fa = lambda n: str(n).translate(str.maketrans("0123456789", "۰۱۲۳۴۵۶۷۸۹"))
q = lambda s: f"«{s}»"
def picture(s):
    c = s["comp"]
    if c == "chapter16": return f"کارت {q('فصل ' + fa(s['n']) + ' از ۵')}، عنوان {q(s['name'])}، «سطح ۳ · درس {fa(s['lesson'])}» و نوار پنج فصل"
    if c == "gType": return "تایپوگرافی جنبشی: " + " / ".join(q(l[0]) for l in s.get("lines", [])) + ("؛ " + " · ".join(q(x[0]) for x in s.get("chips", [])) if s.get("chips") else "")
    if c == "gSheet": return f"برگه روی میز سبز {q(s.get('title', ''))}: " + " / ".join(q(l[0]) for l in s.get("lines", []))
    if c == "gList": return f"فهرست مرور {q(s.get('title', ''))}" + (f"؛ پایین: {q(s['side'][0])}" if s.get("side") else "")
    if c == "gCards": t = s.get("title"); return "کارت‌های شیشه‌ای " + q(t[0] if isinstance(t, list) else t or "")
    if c == "gLevels": return f"سطوح هدف، ورود و حد ضرر (مثال فرضی) با مسیر قیمت: {q(s.get('label', ''))}"
    if c in ("pathPart", "pathStep"): return f"مسیر سطح ۳ در ۴ بخش، بخش {fa(s['part'])}: " + " · ".join(s.get("items", []))
    return NOTE.get(c, c)
fmt = lambda t: f"{int(t // 60)}:{t % 60:04.1f}"
chart = sum(s["to"] - s["from"] for s in S if s["type"] == "chart"); tot = d["duration"]
from collections import Counter
cnt = Counter(s["type"] for s in S); rep = [s["id"] for a, s in zip(S, S[1:]) if a["type"] == s["type"]]
md = ["# استوری‌بورد کارگردانی — سطح ۳، قسمت آخر (درس ۱۲ تا ۱۶ در یک ویدیو) | Bakartech Academy", "",
      "> دستور ساخت برای Claude Code، شات‌به‌شات. صدا: `input/voice.mp3` (۱۰ قسمت از History اکانت ElevenLabs با ۰٫۶ ثانیه سکوت) · متن: `input/narration.txt` · 1920×1080 · 30fps · خروجی: `out/L3_lessons12-16_youtube.mp4`",
      "> زمان هر شات و هر رویداد با Whisper به کلمه‌ی گوینده قفل است (`tools/director.py`)؛ در نسخه‌ی ویدیو «از آکادمیِ بکر تیک» از صدا و زیرنویس بریده می‌شود (`tools/voice_video.py`).",
      *(["", "> **پیش‌نویس:** صدا هنوز نرسیده و زمان‌های زیر از روی متن تخمین زده شده‌اند (`director.py --draft`)؛ بعد از ساخت با صدا، همین فایل دوباره ساخته می‌شود."] if DRAFT else []), "",
      "## ۰. قانون‌های کارگردانی", "",
      f"1. چارت کمتر از ۳۰٪ زمان: {fmt(chart)} از {fmt(tot)} ({100 * chart / tot:.0f}٪)؛ چارت‌ها پلتفرم بی‌نام با نماد XAUUSD یا US30 و برچسب «مثال فرضی»، و همه‌ی طرح‌های عددی هم «مثال فرضی» دارند.",
      "2. پنج فصل با کارت «فصل N از ۵» شروع می‌شوند؛ نشان بالای صفحه «سطح ۳ · درس ۱۲…۱۶» با فصل عوض می‌شود. نوار مراحل بالای صفحه برای ۵ شرط ورود دوباره، ۴ لحظه‌ی تصمیم، ۵ سؤال مرور هفتگی و ۵ قانون آزمون.",
      "3. در همه‌ی طرح‌ها و چارت‌ها زمان از چپ به راست می‌رود (چارت قیمت، ساعت‌های نیویورک، روزهای هفته از شنبه، قبل و بعد).",
      "4. دو شات پشت سر هم از یک نوع نباشند" + (" (رعایت شده)" if not rep else f" (تکرار: {', '.join(rep)})") + "؛ هر ۴ تا ۷ ثانیه تغییر بصری و هیچ تصویر ثابتی بیشتر از ۳ ثانیه.",
      "5. Vazirmatn برای فارسی، Inter برای اعداد و نمادها؛ متن روی صفحه کوتاه، داخل کارت شیشه‌ای؛ نتیجه‌ها با R یا درصد.",
      "6. صدا: همان موزیک پس‌زمینه‌ی درس‌های سطح ۳ با ducking زیر گوینده؛ افکت‌های Davino.creator (`reels/brand/sfx`): whoosh روی برش‌ها، tick/pop روی رویدادها، riser + impact فقط روی شات‌های نقطه‌ی اوج (حداکثر یکی در ۱۵ ثانیه).",
      "7. برند: لوگوی KH بالا سمت چپ با نشان سطح و درس، «Bakartech» و @kamalhaqjo؛ پایان ثابت: کانال و لایک و زنگ و فالو اینستاگرام ← کامنت ← هوک ادامه ← پنل معرفی با عکس کمال در دایره‌ی طلایی.",
      "8. خروجی با رنگ استاندارد (yuv420p، BT.709، محدوده‌ی TV) و صدای حدود ۱۶- LUFS (`tools/finish.sh`).",
      "9. کنترل کیفیت: عکس از همه‌ی شات‌ها، رندر کامل، freezedetect (n=0.003، d=3)، blackdetect، LUFS و شنیدن پایان صدا (ASR).", "",
      "## ۱. شات‌لیست", "", "| # | زمان | جمله گوینده | نوع صحنه | تصویر و حرکت | SFX |", "|---|---|---|---|---|---|"]
for i, s in enumerate(S, 1):
    sfx = "riser + impact، whoosh، tick/pop روی رویدادها" if s["id"] in IMPACT else "whoosh روی برش، tick/pop روی رویدادها"
    md.append(f"| {i} ({s['id']}) | {fmt(s['from'])}–{fmt(s['to'])} | {s['spoken'].replace('|', '/')} | {TYPES.get(s['type'], s['type'])} | {picture(s).replace('|', '/')} (دوربین: {CAM.get(s['cam'], s['cam'])}) | {sfx} |")
md += ["", "**آمار تنوع:** " + " · ".join(f"{TYPES.get(k, k)} {n}" for k, n in cnt.most_common()) + f" · {len(S)} شات.", "",
       "## ۲. کامپوننت‌ها", "",
       "- مشترک: `remotion/src/s16kit.jsx` (gType، gList، gCards، gSheet، gLevels، chapter16، KLine) و `scenes.jsx`، `kit.jsx`، `kit14.jsx` (StepProgress)، `kitL2.jsx` از درس‌های قبل.",
       "- فصل ۱: `s16a.jsx` · فصل ۲: `s16b.jsx` · فصل ۳: `s16c.jsx` · فصل ۴: `s16d.jsx` · فصل ۵ و پایان: `s16e.jsx`.", "",
       "## ۳. خروجی‌ها", "", "- `out/L3_lessons12-16_youtube.mp4` (1920×1080، یوتیوب)", "- `out/L3_lessons12-16_chapterN_1920x1080.mp4` (۵ فصل جدا برای اینستاگرام و تیک‌تاک)",
       "- `out/L3_lessons12-16_shortN_1080x1920.mp4` (۵ شورت)", "- `out/subtitles.srt` و `out/subtitles.vtt`", "- `out/thumbnail.jpg` (1280×720)", ""]
open(L("DIRECTOR.md"), "w", encoding="utf-8").write("\n".join(md))
print("DIRECTOR.md", len(S), "shots", "(draft timing)" if DRAFT else "", f"chart {100 * chart / tot:.0f}%")
