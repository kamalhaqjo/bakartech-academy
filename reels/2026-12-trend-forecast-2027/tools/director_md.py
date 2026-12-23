#!/usr/bin/env python3
"""Writes DIRECTOR.md (the bakar-director storyboard) from the shot list the video was built from: remotion/src/shots.json (times locked to
the voice by tools/director.py), the sound cues in remotion/audio/timing/timeline.json and the variety stats in timing/variety.json.
usage: director_md.py"""
import json, os, re
HERE = os.path.dirname(os.path.abspath(__file__)); P = lambda *a: os.path.join(HERE, "..", *a)
d = json.load(open(P("remotion", "src", "shots.json"), encoding="utf-8"))
tl = json.load(open(P("remotion", "audio", "timing", "timeline.json"), encoding="utf-8"))
fa = lambda s: str(s).translate(str.maketrans("0123456789.", "۰۱۲۳۴۵۶۷۸۹٫"))
mm = lambda t: f"{int(t // 60)}:{t % 60:04.1f}"

TYPE = {"cards": "کارت‌های سال", "kinetic": "تایپوگرافی", "noball": "گوی پیش‌گویی", "fork": "دوراهی سه مسیر", "key": "کلید و دو قفل",
        "flow": "زنجیرهٔ نرخ بهره", "scale": "ترازوی سود بی‌ریسک", "question": "سؤال", "status": "وضعیت فعلی طلا", "bear": "سناریوی نزولی",
        "base": "سناریوی پایه", "bull": "سناریوی صعودی", "chart": "چارت", "why": "سه دلیل", "targets": "هدف مؤسسه‌ها", "checklist": "چک‌لیست ماهانه",
        "numbers": "عددهای بزرگ", "structure": "ساختار امروز", "summary": "خلاصه", "comment": "سؤال کامنت", "cta": "دعوت", "brand": "پایان برند"}
CAM = {"push": "نزدیک‌شدن آرام", "pan": "حرکت افقی", "rise": "بالا آمدن آرام"}
DESC = {
 "YearCards": "سال «۲۰۲۶» و چیپ «سال سخت»؛ دو کارت شیشه‌ای: طلا با خط طلایی و «−۳۳٪ از رکورد ۵۵۰۰ دلار»، بیت‌کوین با خط نارنجی و «−۵۰٪ نسبت به یک سال پیش»",
 "Kinetic": "تایپوگرافی جنبشی: کلمه‌ها یکی‌یکی با blur به وضوح می‌آیند (expo.out، stagger ۰٫۰۸)، با آیکون و چیپ آبی بالای آن",
 "NoCrystal": "عکس کمال در دایرهٔ طلایی؛ گوی پیش‌گویی که با ضربدر قرمز خط می‌خورد: «پیش‌بینی قطعی؟ نه» و «هیچ‌کس آینده را نمی‌داند»",
 "ForkIntro": "خط طلایی «امروز» به سه مسیر باز می‌شود (سبز صعودی، خاکستری پایه، قرمز نزولی) با چیپ «نشانه؟» روی هر مسیر؛ نقطهٔ نورانی روی مسیر پایه حرکت می‌کند",
 "KeyLocks": "دو کارت قفل (طلا و بیت‌کوین) با «ضربه خورد»؛ کلید طلایی «بانک مرکزی آمریکا» در وسط می‌چرخد و با خط‌چین به هر دو قفل وصل می‌شود",
 "FedFlow": "سه قرص پله‌ای: تورم بالا ماند ← نرخ بهره بالا رفت ← بازده اوراق حدود ۵٪؛ نوار بازده تا ۵٫۰٪ پر می‌شود",
 "SafeScale": "ترازو: کفهٔ «اوراق آمریکا · حدود ۵٪ سود · بدون ریسک» پایین می‌رود و سکه‌ها از کفهٔ «طلا بدون سود · بیت‌کوین پرریسک» به آن می‌روند",
 "GoldNow": "«بخش اول: طلا»؛ کارت «حدود ۳۶۵۰ دلار»، کارت «صندوق‌های بزرگ فروختند» با شمش‌هایی که بیرون می‌روند، کارت «بانک‌های مرکزی هنوز می‌خرند · حدود ۶۷۵ تن» با شمش‌هایی که روی هم چیده می‌شوند",
 "Scenario": "دوراهی سه مسیر با مسیر همین سناریو پررنگ و نورانی (دو مسیر دیگر کم‌رنگ)، شرط‌های شماره‌دار سمت راست، عدد سناریو کنار انتهای مسیر و کارت «نشانه» یا کارت مؤسسه پایین؛ نوار سه سناریو بالای صفحه",
 "BtcPath": "«بخش دوم: بیت‌کوین»؛ مسیر ساده‌شدهٔ BTC/USD از ۲۰۲۵ تا رکورد بالای ۱۲۶ هزار دلار (اکتبر ۲۰۲۵) و پایین تا حدود ۴۵ هزار، خط‌چین قرمز «افت بیش از ۶۰٪» و کادر یک ماه اخیر «افت بیش از ۲۰٪»",
 "BtcWhy": "سه کارت: کلید «نرخ بهرهٔ بالا»، صندوق با سکه‌هایی که بیرون می‌روند «خروج پول از صندوق‌ها»، شعله‌ای که کوچک می‌شود «هیجان کمتر»",
 "Targets": "دو کارت مؤسسه: بانک استاندارد چارترد «۱۰۰ هزار دلار» و تی‌دی کاوِن «حدود ۱۰۴ هزار دلار»، مُهر «هدف، نه وعده»، سه شرط سبز و نوار هشدار «همین مؤسسه‌ها امسال هدف‌هایشان را چند بار پایین آوردند» با فلش پایین روی عددها",
 "MonthCheck": "کارت نقشه «سناریو = نقشه» و تقویم «هر ماه یک بار چک کن» با چهار ردیف تیک‌خورده: گزارش تورم، تصمیم بانک مرکزی، بازده اوراق، پول صندوق‌های بیت‌کوین",
 "BigNumbers": "عددهای بزرگ پیش‌بینی شناور می‌آیند و یکی‌یکی خط قرمز می‌خورند؛ «هیچ مؤسسه‌ای امسال کاملاً درست نگفت»، کارت «عدد هدف = یک سناریو»",
 "Structure": "دو مینی‌چارت: «سال صعودی» با روز نزولی بزرگ و «سال نزولی» با برگشت تند (کندل‌ها هایلایت طلایی)؛ سه قرص: فقط با ساختار، حد ضرر، ریسک ۱٪",
 "SummaryF": "سه ردیف خلاصه پله‌ای (کلید هر دو بازار، طلا، بیت‌کوین)؛ مُهر «پیشنهاد خرید یا فروش نیست»",
 "CommentQ": "حباب کامنت «۲۰۲۷ برای طلا کدام سناریو؟» و سه دکمهٔ صعودی، پایه و نزولی که به نوبت روشن می‌شوند",
 "CTA": "دکمه‌های «لایک شد» و «دنبال می‌کنی» با آیکون؛ @kamalhaqjo",
 "EndCard": "عکس کمال حقجو داخل دایرهٔ طلایی، نام، «مربی و تحلیل‌گر بازارهای مالی»، کانال و Bakartech",
}
def texts(s):
    out = []
    t = s.get("title")
    if isinstance(t, list): out.append(t[0])
    elif isinstance(t, str): out.append(t)
    if isinstance(s.get("kicker"), list): out.append(s["kicker"][0])
    for k in ("lines", "chips", "notes"):
        for x in s.get(k, []) or []:
            if isinstance(x, list) and x and isinstance(x[0], str): out.append(x[0])
    for c in s.get("cards", []) or []:
        if isinstance(c, list) and len(c) > 2: out.append(f"{c[1]}: {c[2]}")
    for r in s.get("rows", []) or []:
        if isinstance(r, list) and r and isinstance(r[0], str): out.append(r[0])
    return " · ".join(dict.fromkeys(o.replace("|", "/") for o in out if o)) or "—"
def sfx(a, b):
    n = {"riser": 0, "impact": 0, "whoosh": 0, "click": 0, "gears": 0}
    for c in tl["sfx"]:
        if a - 0.05 <= c["t"] < b - 0.05:
            for k in n:
                if f"/{k}/" in c.get("file", ""): n[k] += 1
    name = {"riser": "رایزر", "impact": "ایمپکت", "whoosh": "ووش", "click": "کلیک", "gears": "چرخ‌دنده"}
    return "، ".join(f"{name[k]}×{fa(v)}" if v > 1 else name[k] for k, v in n.items() if v) or "—"

shots = d["shots"]; total = d["duration"]
chart_s = sum(s["to"] - s["from"] for s in shots if s["type"] == "chart" or s["comp"] == "Chart")
rows = []
for i, s in enumerate(shots, 1):
    spoken = re.sub(r"\s+", " ", s.get("spoken", "")).strip().replace("|", "/")
    if len(spoken) > 160: spoken = spoken[:157].rsplit(" ", 1)[0] + "…"
    part = f"قسمت {fa(s['part'])}" if str(s.get("part", "0")) not in ("0", "") else "شروع"
    rows.append(f"| {fa(i)} ({s['id']}) | {mm(s['from'])}–{mm(s['to'])} | {spoken or '—'} | {TYPE.get(s['type'], s['type'])} | "
                f"{DESC.get(s['comp'], s['comp'])} (دوربین: {CAM.get(s.get('cam'), 'ثابت')}) | {texts(s)} | {sfx(s['from'], s['to'])} |")
from collections import Counter
var = {"count": Counter(s["type"] for s in shots)}
stat = " · ".join(f"{TYPE.get(k, k)} {fa(v)}" for k, v in sorted(var["count"].items(), key=lambda kv: -kv[1]))
md = f"""# استوری‌بورد کارگردانی — ویدیوی ترند «طلا و بیت‌کوین در ۲۰۲۷: سه سناریو» (سبک پرایس اکشن سطح ۳) | Bakartech Academy

> دستور ساخت برای Claude Code، شات‌به‌شات (اسکیل bakar-director؛ متن و صحنه‌ها از `input/BUILD.md`، بخش ۲، forecast-2027). صدا: `input/voice.mp3` (۴ بخش ElevenLabs، صدای دورهٔ پرایس اکشن سطح ۳، Adam، eleven_v3، با ۰٫۶ ثانیه سکوت؛ نسخهٔ ویدیو `input/voice_video.wav` بدون «از آکادمی بکر تک» در پایان)
> متن: `input/narration.txt` · 1920×1080 · 30fps · {fa(len(shots))} شات · {mm(total)} · خروجی: `out/Forecast_2027_youtube.mp4`
> زمان هر شات و هر رویداد داخل شات از هم‌ترازی حرف‌به‌حرف ElevenLabs (with-timestamps) به کلمهٔ گوینده قفل است (`tools/director.py`، داده‌ها در `tools/shots_data.py`). همهٔ عددهای روی صفحه برچسب «داده تا ۲۱ دسامبر ۲۰۲۶» دارند.

## ۰. قانون‌های کارگردانی

1. چارت کمتر از ۳۰٪ زمان: {mm(chart_s)} از {mm(total)} ({fa(round(100 * chart_s / total))}٪). چارت‌ها پلتفرم بی‌نام با برچسب «مسیر ساده‌شده برای نمایش · پیشنهاد معامله نیست».
2. دو شات پشت سر هم از یک نوع نیستند (director.py این را بررسی می‌کند)؛ هر ۴ تا ۷ ثانیه تغییر بصری؛ هیچ فریم ساکنی بیشتر از ۳ ثانیه (بعد از رندر با freezedetect بررسی شد).
3. سبک دورهٔ پرایس اکشن سطح ۳: زمینهٔ #0D1117 با نور طلایی و ذره‌های طلا، کارت‌های شیشه‌ای با لبهٔ طلایی، طلایی #D4AF37/#E8C96A، آبی #5B8DEF، متن #EDE6D6؛ قرمز فقط برای ریزش و هشدار، سبز فقط برای رشد و تأیید. وکتور تخت پریمیوم، بدون کارتون.
4. فونت Vazirmatn برای فارسی، Inter برای لاتین؛ متن روی صفحه کوتاه، داخل کارت شیشه‌ای؛ هر شات یک عنوان کوتاه.
5. زبان حرکت برند (آرام · دقیق · لوکس): ورود با expo.out، حرکت دوربین با power2.inOut؛ ورود ۰٫۴ تا ۰٫۵۵ ثانیه، stagger کلمه ۰٫۰۸ و ردیف ۰٫۱۲؛ در هر شات یک حرکت آرام دوربین (push-in، pan یا rise)؛ cross-fade کوتاه بین شات‌ها. بدون bounce، فلش و گلیچ.
6. برند: لوگوی KH بالا سمت چپ با نشان طلایی «تحلیل بازار · طلا و بیت‌کوین»، نوار سه سناریو (نزولی، پایه، صعودی) و نوار سه قانون بالای صفحه، برچسب داده بالا سمت راست، «Bakartech» پایین سمت چپ؛ پایان با عکس کمال داخل دایرهٔ طلایی.
7. صدا: موزیک اصلی بی‌ملودی (`../tools/music.py`) با ducking زیر گوینده؛ افکت‌های Davino.creator از `reels/brand/sfx` حدود ۱۴ دسی‌بل زیر گفتار: ووش روی برش‌ها، کلیک روی برچسب و تیک، چرخ‌دنده برای کلید، زنجیرهٔ نرخ بهره و ترازو، رایزری که دقیقاً روی ایمپکت تمام می‌شود فقط روی چند لحظهٔ اوج (حداقل ۱۵ ثانیه فاصله). مستر ‎-16 LUFS، true peak زیر ‎-1 dBTP.
8. زیرنویس فارسی با املای متن اصلی (کلمهٔ در حال گفتن طلایی) در کارت شیشه‌ای تیره پایین صفحه؛ همان متن در `out/subtitles.srt`.
9. خروجی با رنگ استاندارد yuv420p، BT.709، محدودهٔ TV (`tools/finish.sh`). اینستاگرام، تیک‌تاک و فیسبوک: سه کلیپ عمودی طبق `reels/SOCIAL_SPLIT.md` (`CLIPS.md`).
10. کنترل کیفیت: stillهای همهٔ شات‌ها و اصلاح هم‌پوشانی‌ها، رندر کامل، freezedetect، blackdetect و LUFS.

## ۱. شات‌لیست

| # | زمان | جملهٔ گوینده | نوع صحنه | تصویر و حرکت | متن روی صفحه | صدا (SFX) |
|---|---|---|---|---|---|---|
""" + "\n".join(rows) + f"""

### آمار تنوع
- {fa(len(shots))} شات، {fa(len(var['count']))} نوع صحنه: {stat}
- زمان چارت: {mm(chart_s)} از {mm(total)} ({fa(round(100 * chart_s / total))}٪، هدف ۱۰ تا ۱۵٪)
- افکت‌ها: {fa(len(tl['sfx']))} نشانه، {fa(sum(1 for c in tl['sfx'] if '/impact/' in c.get('file', '')))} ایمپکت

## ۲. کامپوننت‌های قابل استفادهٔ دوباره (`remotion/src`)
- `kit.jsx`: رنگ‌ها و فونت‌ها، easing برند (ent = expo.out، mv = power2.inOut)، Panel شیشه‌ای، Headline، Chip، Stamp (مُهر)، Mark (تیک / ضربدر / هشدار)، Counter، Icon، Backdrop، Chrome، Subtitles.
- `scenesF.jsx`: صحنه‌های این ویدیو (YearCards، NoCrystal، ForkIntro، KeyLocks، FedFlow، SafeScale، GoldNow، Scenario، BtcPath، BtcWhy، Targets، MonthCheck، BigNumbers، Structure، SummaryF، CommentQ) و StepBar؛ `generic.jsx`: Kinetic، Rows، CTA، EndCard.
- `Lesson.jsx`: ShotFrame (cross-fade و حرکت دوربین)، ترتیب شات‌ها، نوار سناریوها و قانون‌ها، برچسب داده، زیرنویس و صدای میکس.

## ۳. خروجی‌ها
- ویدیو: `out/Forecast_2027_youtube.mp4` (1920×1080، H.264 High، yuv420p، BT.709، AAC 48 kHz)
- کاور یوتیوب: `reels/covers/2026-12-trend-forecast-2027-youtube/out/thumbnail_1280x720.jpg`؛ کاور عمودی: `reels/covers/2026-12-trend-forecast-2027-reels/out/cover_reels_1080x1920.jpg`؛ کلیپ‌ها: `out/clips/`
- زیرنویس: `out/subtitles.srt` و `out/subtitles.vtt`
- زمان‌بندی: `remotion/src/shots.json`، افکت‌ها و موزیک: `remotion/audio/timing/timeline.json`، گزارش صدا: `remotion/audio/build/audio_report.json`
"""
open(P("DIRECTOR.md"), "w", encoding="utf-8").write(md)
print("DIRECTOR.md", len(shots), "shots", mm(total), f"chart {chart_s:.0f}s")
