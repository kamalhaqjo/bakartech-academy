#!/usr/bin/env python3
"""Writes DIRECTOR.md (the bakar-director storyboard) from the shot list the video was built from: remotion/src/shots.json (times locked to
the voice by tools/director.py), the sound cues in remotion/audio/timing/timeline.json and the variety stats in timing/variety.json.
usage: director_md.py"""
import json, os, re
HERE = os.path.dirname(os.path.abspath(__file__)); P = lambda *a: os.path.join(HERE, "..", *a)
d = json.load(open(P("remotion", "src", "shots.json"), encoding="utf-8"))
tl = json.load(open(P("remotion", "audio", "timing", "timeline.json"), encoding="utf-8"))
var = json.load(open(P("timing", "variety.json"), encoding="utf-8"))
fa = lambda s: str(s).translate(str.maketrans("0123456789.", "۰۱۲۳۴۵۶۷۸۹٫"))
mm = lambda t: f"{int(t // 60)}:{t % 60:04.1f}"

TYPE = {"hook": "هوک", "kinetic": "تایپوگرافی", "rows": "ردیف‌های شیشه‌ای", "cards": "کارت‌ها", "title": "کارت قسمت", "define": "تعریف", "chart": "چارت",
        "orders": "سفارش‌ها", "pile": "انبوه سفارش", "rule": "قانون", "metaphor": "استعاره", "magnet": "آهنربا", "diagram": "طرح و نمودار", "ruler": "خط‌کش",
        "calc": "محاسبه", "stamp": "مُهر", "fork": "دوراهی", "anatomy": "کالبدشکافی کندل", "pair": "مقایسهٔ دوتایی", "compare": "مقایسه", "tf": "تایم فریم",
        "window": "پنجرهٔ زمانی", "tally": "شمارش", "mistake": "اشتباه رایج", "range": "محدوده", "path": "مسیر", "question": "پرسش", "merge": "ادغام",
        "clock": "ساعت", "flow": "جریان", "routine": "روال", "replay": "بازپخش", "next": "فصل بعد", "cta": "دعوت", "brand": "پایان برند"}
CAM = {"push": "نزدیک‌شدن آرام", "pan": "حرکت افقی", "rise": "بالا آمدن آرام"}
DESC = {
 "Hook": "کندل‌ها از چپ پله‌پله می‌آیند تا زیر یک سقف طلایی؛ کندل آخر یک لحظه از سقف عبور می‌کند و برمی‌گردد؛ بعد سفارش‌های بنفش بالای سقف روشن می‌شوند و کلمهٔ «نقدینگی» فرود می‌آید",
 "Kinetic": "تایپوگرافی جنبشی: کلمه‌ها یکی‌یکی با blur به وضوح می‌آیند (expo.out، stagger ۰٫۰۸)، چیپ‌ها زیرش",
 "Rows": "ردیف‌های شیشه‌ای پله‌ای (stagger ۰٫۱۲) با تیک یا شماره؛ ردیف فعلی طلایی می‌شود",
 "Lessons5": "پنج کارت درس ۱۱ تا ۱۵ در یک ردیف، یکی‌یکی روشن می‌شوند",
 "Title": "کارت «قسمت N از ۵»: حلقهٔ طلایی با عدد، عنوان قسمت، چیپ درس و نوار پنج نقطه",
 "Define": "کارت تعریف «نقدینگی» با زیرنویس LIQUIDITY؛ کارت کوچک «سفارش منتظر» کنارش باز می‌شود",
 "Cards": "کارت‌های شیشه‌ای با آیکون خطی، پله‌ای از راست به چپ بالا می‌آیند",
 "Chart": "چارت فرضی پلتفرم بی‌نام با برچسب «مثال فرضی» و هشدار پایین؛ کندل‌ها پیش می‌روند، سطح‌ها و برچسب‌ها روی کلمهٔ گوینده؛ ستون نکته‌ها در راست",
 "Equation": "معادلهٔ تصویری: کارت سفارش = کارت حد ضرر، علامت مساوی وسط",
 "Pile": "تیکت‌های کوچک سفارش (BUY STOP / SL) روی هم انباشته می‌شوند و شمارنده بالا می‌رود",
 "RuleSplit": "خط سقف و کف با دو ناحیهٔ نقدینگی: بالای سقف «نقدینگی خرید»، زیر کف «نقدینگی فروش»",
 "Counterparty": "تیکت‌های پراکنده با خط‌های نازک به یک فروشندهٔ بزرگ وصل می‌شوند (طرف مقابل معامله)",
 "Magnet": "آهنربای طلایی بالای سطح؛ مسیر قیمت آرام به سمتش کشیده می‌شود",
 "ActiveTaken": "دو قاب: عبور با سایه و عبور با بدنه؛ برچسب «فعال» به «گرفته‌شده» تبدیل و خط کوتاه می‌شود",
 "Ruler": "خط‌کش اندازهٔ میانگین کندل‌ها پر می‌شود؛ فاصلهٔ دو سقف با ۱۰٪ آن مقایسه می‌شود",
 "Calc": "مثال عددی: دو کندل با سقف ۱۱۰ و ۱۱۰٫۱، جدول فاصله، و تیک «برابر»",
 "StampMap": "نقشهٔ بازار با مسیر قیمت؛ مُهر قرمز «محل ورود نیست» روی آن می‌خورد و چیپ «نقشهٔ بازار» تأیید می‌شود",
 "Fork": "مسیر قیمت به سطح می‌رسد و دو شاخه می‌شود: برگشت پس از جمع‌کردن نقدینگی، یا ادامهٔ حرکت",
 "CandleRule": "کندل بزرگ کنار سطح؛ سایه و بدنه برچسب می‌خورند و محل بسته‌شدن مشخص می‌شود",
 "FailedBreak": "کندل اول بالای سطح بسته می‌شود، کندل بعدی قرمز برمی‌گردد زیر سطح: شکست ناموفق",
 "Labels3": "سه کارت برچسب: جاروکردن، شکست، شکست ناموفق، هر کدام با کندل نمونه",
 "TfMatch": "قاب چارت با نشان تایم فریم و تیک «همان تایم فریم»",
 "Window10": "پنجرهٔ ده کندلی بعد از برچسب پر می‌شود؛ شمارندهٔ کندل‌ها",
 "Outcomes3": "کارت‌های نتیجه‌های ممکن با منحنی کوچک هر سناریو",
 "Tally50": "شبکهٔ ۵۰ خانه با رنگ هر برچسب پر می‌شود و نوار سهم هر برچسب کنارش",
 "Mistake1": "اشتباه رایج: برچسب زودهنگام روی کندل باز؛ ساعت شمارش معکوس تا بسته‌شدن کندل",
 "NotEntry": "دفتر ثبت سمت راست؛ تیکت «ورود فوری» خط می‌خورد و مُهر «دستور ورود نیست»",
 "Formula": "دو ردیف فرمول: سایه آن طرف + بدنه این طرف = جاروکردن؛ بدنه آن طرف = شکست",
 "Structure": "سقف و کف بزرگ تایم فریم بالا با سقف و کف‌های کوچک داخلش",
 "Range": "محدودهٔ خارجی با خط‌های طلایی ضخیم و سطح‌های داخلی آبی؛ قیمت داخلش رفت‌وبرگشت می‌کند",
 "RangePath": "مسیر قیمت از سطح داخلی به سطح داخلی؛ هر سطح گرفته‌شده خاکستری می‌شود",
 "Question": "علامت سؤال بزرگ و چیپ پاسخ: فقط مقصدهای احتمالی",
 "MarkRows": "ردیف‌های علامت‌گذاری خارجی و داخلی با رنگ جدا",
 "Mess": "چارت پر از خط بی‌معنا؛ مُهر «پر از خط، بی‌معنا» و چیپ «یک جفت تایم فریم، همیشه»",
 "Crowd": "ردیف چشم‌ها بالا و پایین خط سطح: سطحی که همه می‌بینند؛ سفارش‌ها دورش جمع می‌شوند",
 "DayCandle": "کندل روزانهٔ دیروز بزرگ در چپ؛ سقف و کفش به کندل‌های امروز امتداد می‌یابد",
 "WeekCandle": "کندل هفتگی؛ پنج روز در یک کندل جمع می‌شوند و سقف و کف هفتهٔ قبل کشیده می‌شود",
 "SessionClock": "ساعت دایره‌ای از شروع روز معاملاتی تا شروع نیویورک پر می‌شود؛ کنارش سقف و کف آن بازه",
 "Clocks": "دو ساعت زمستان و تابستان با یک ساعت اختلاف؛ دفترچهٔ یادداشت ساعت شروع و چیپ‌های ساعت بروکرها",
 "Colors": "اشتباه رایج: همهٔ خط‌ها یک رنگ؛ علامت ضربدر و برچسب «همه یک رنگ»",
 "Flow": "جریان چند کارتی: سطح ← صبر ← برچسب ← ثبت، با فلش‌های طلایی که یکی‌یکی روشن می‌شوند",
 "Routine": "روال روزانهٔ ۶ قدم: چک‌لیست تیک می‌خورد و همزمان روی چارت همان سطح کشیده می‌شود",
 "Replay": "صفحهٔ بازپخش چارت با شمارندهٔ روز، چک‌لیست قبل از نیویورک و قاب عکس از چارت",
 "TallyCount": "سه ستون شمارش (جاروکردن، شکست، شکست ناموفق) با خط‌های چوب‌خط",
 "Compare2": "دو کارت: «حساب آزمایشی + بازپخش» با تیک سبز، «پول واقعی» با ضربدر قرمز",
 "NextChapter": "پیش‌نمایش فصل بعد: اردر بلاک و شکاف قیمتی روی چارت، با خط‌چین به نقدینگی‌های امروز",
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
    rows.append(f"| {fa(i)} ({s['id']}) | {mm(s['from'])}–{mm(s['to'])} | {spoken or '—'} | {TYPE.get(s['type'], s['type'])} · {part} | "
                f"{DESC.get(s['comp'], s['comp'])} (دوربین: {CAM.get(s.get('cam'), 'ثابت')}) | {texts(s)} | {sfx(s['from'], s['to'])} |")
stat = " · ".join(f"{TYPE.get(k, k)} {fa(v)}" for k, v in sorted(var["count"].items(), key=lambda kv: -kv[1]))
md = f"""# استوری‌بورد کارگردانی — اسمارت مانی، فصل نقدینگی (درس ۱۱ تا ۱۵) | Bakartech Academy

> دستور ساخت برای Claude Code، شات‌به‌شات (اسکیل bakar-director). صدا: `input/voice.mp3` (۱۰ بخش ElevenLabs، همان صدای درس‌های ۱ تا ۱۰، با ۰٫۶ ثانیه سکوت؛ نسخهٔ ویدیو `input/voice_video.wav` با یک ثانیه مکث بعد از معرفی قسمت‌ها و بدون «از آکادمی بکرتک» در پایان)
> متن: `input/narration.txt` · 1920×1080 · 30fps · {fa(len(shots))} شات · {mm(total)} · خروجی: `out/SMC_liquidity_11-15_youtube.mp4`
> زمان هر شات و هر رویداد داخل شات با Whisper (sherpa-onnx turbo) به کلمهٔ گوینده قفل است (`tools/director.py`، داده‌ها در `tools/shots_data.py`).

## ۰. قانون‌های کارگردانی

1. چارت کمتر از ۳۰٪ زمان: {mm(chart_s)} از {mm(total)} ({fa(round(100 * chart_s / total))}٪). همهٔ چارت‌ها پلتفرم بی‌نام با برچسب «مثال فرضی» و هشدار «تصویر آموزشی فرضی؛ نمودار زنده یا پیشنهاد معامله نیست».
2. دو شات پشت سر هم از یک نوع نیستند (director.py این را بررسی می‌کند)؛ هر ۴ تا ۷ ثانیه تغییر بصری؛ هیچ فریم ساکنی بیشتر از ۳ ثانیه (بعد از رندر با freezedetect بررسی شد).
3. سبک درس‌های ۱ تا ۱۰ اسمارت مانی: زمینه سرمه‌ای #081525، پنل #10243B، طلایی #EFC76C، آبی ساختار #63BEEF، بنفش ناحیه #B2A0F8، متن #F1F5FB؛ قرمز فقط برای ضرر و هشدار، سبز فقط برای سود و تأیید. وکتور تخت پریمیوم، بدون کارتون.
4. فونت Vazirmatn برای فارسی، Inter برای لاتین و اعداد لاتین؛ متن روی صفحه کوتاه، داخل کارت شیشه‌ای؛ هر شات یک عنوان کوتاه.
5. زبان حرکت برند (آرام · دقیق · لوکس): ورود با expo.out، حرکت دوربین با power2.inOut؛ ورود ۰٫۴ تا ۰٫۵۵ ثانیه، stagger کلمه ۰٫۰۸ و ردیف ۰٫۱۲؛ در هر شات یک حرکت آرام دوربین (push-in حداکثر ۲٫۵٪، pan یا rise)؛ cross-fade کوتاه ۰٫۱۵ ثانیه بین شات‌ها. بدون bounce، چرخش، فلش و گلیچ.
6. برند: @kamalhaqjo با لوگو بالا سمت چپ، هدر «اسمارت مانی | فصل نقدینگی» و چیپ «قسمت N از ۵» بالا سمت راست، «Bakartech» پایین سمت چپ، نوار پیشرفت طلایی پایین؛ کارت «قسمت N از ۵» در شروع هر قسمت؛ پایان با عکس کمال داخل دایرهٔ طلایی.
7. صدا: موزیک اصلی بی‌ملودی (`../tools/music.py`، بدون نمونهٔ دارای حق نشر) با ducking زیر گوینده؛ افکت‌های Davino.creator از `reels/brand/sfx` حدود ۱۴ دسی‌بل زیر گفتار: ووش روی برش‌ها، کلیک روی برچسب و تیک، چرخ‌دنده برای توضیح سازوکار، رایزری که دقیقاً روی ایمپکت تمام می‌شود فقط روی کارت‌های قسمت و چند لحظهٔ اوج (حداقل ۱۵ ثانیه فاصله). مستر ‎-16 LUFS، true peak زیر ‎-1 dBTP.
8. زیرنویس فارسی با املای متن اصلی (کلمهٔ در حال گفتن طلایی) در کارت سرمه‌ای پایین صفحه؛ همان متن در `out/subtitles.srt`.
9. خروجی با رنگ استاندارد yuv420p، BT.709، محدودهٔ TV (`tools/finish.sh`)؛ پنج فایل قسمت برای اینستاگرام و تیک‌تاک.
10. کنترل کیفیت: contact sheet همهٔ شات‌ها (`remotion/out/contact_sheet.png`) و اصلاح هم‌پوشانی‌ها، رندر کامل، freezedetect، blackdetect و LUFS.

## ۱. شات‌لیست

| # | زمان | جملهٔ گوینده | نوع صحنه | تصویر و حرکت | متن روی صفحه | صدا (SFX) |
|---|---|---|---|---|---|---|
""" + "\n".join(rows) + f"""

### آمار تنوع
- {fa(len(shots))} شات، {fa(len(var['count']))} نوع صحنه: {stat}
- زمان چارت: {mm(chart_s)} از {mm(total)} ({fa(round(100 * chart_s / total))}٪، هدف ۱۰ تا ۱۵٪)
- افکت‌ها: {fa(len(tl['sfx']))} نشانه، {fa(sum(1 for c in tl['sfx'] if '/impact/' in c.get('file', '')))} ایمپکت

## ۲. کامپوننت‌های قابل استفادهٔ دوباره (`remotion/src`)
- `kit.jsx`: رنگ‌ها و فونت‌ها، easing برند (ent = expo.out، mv = power2.inOut)، Panel شیشه‌ای، Headline، Chip، Stamp (مُهر)، Mark (تیک / ضربدر / هشدار)، Counter، Icon (آیکون‌های خطی)، Backdrop، Chrome (لوگو، هدر، چیپ قسمت، نوار پیشرفت)، Subtitles.
- `chart.jsx`: Chart (چارت فرضی با کندل‌های قطعی از waypoint، سطح‌ها با حالت گرفته‌شده، ناحیه‌ها، خط‌های عمودی سشن، تیکت‌های SL، فلش‌ها، برچسب‌ها و چیپ‌ها، «مثال فرضی» و هشدار)، SCandle (کندل شماتیک).
- `scenesA.jsx` و `scenesB.jsx`: صحنه‌های این فصل (Hook، Kinetic، Rows، Cards، Title، Pile، Magnet، Ruler، Fork، Labels3، Tally50، Range، Crowd، DayCandle، WeekCandle، SessionClock، Routine، Replay، EndCard و …).
- `Lesson.jsx`: ShotFrame (cross-fade و حرکت دوربین)، ترتیب شات‌ها، زیرنویس و صدای میکس.

## ۳. خروجی‌ها
- ویدیو: `out/SMC_liquidity_11-15_youtube.mp4` (1920×1080، H.264 High، yuv420p، BT.709، AAC 48 kHz)
- پنج قسمت: `out/SMC_liquidity_part1_1920x1080.mp4` … `part5`
- زیرنویس: `out/subtitles.srt` و `out/subtitles.vtt`
- contact sheet: `remotion/out/contact_sheet.png`
- زمان‌بندی: `remotion/src/shots.json`، افکت‌ها و موزیک: `remotion/audio/timing/timeline.json`، گزارش صدا: `remotion/audio/build/audio_report.json`
"""
open(P("DIRECTOR.md"), "w", encoding="utf-8").write(md)
print("DIRECTOR.md", len(shots), "shots", mm(total), f"chart {chart_s:.0f}s")
