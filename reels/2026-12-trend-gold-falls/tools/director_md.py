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

TYPE = {"chart": "چارت", "kinetic": "تایپوگرافی", "rows": "ردیف‌های شیشه‌ای", "decision": "کارت تصمیم", "message": "پیام و نقطه‌ها",
        "chain": "زنجیرهٔ چهار حلقه", "energy": "بشکهٔ نفت", "thermo": "دماسنج تورم", "hammer": "چکش نرخ بهره", "bonds": "دلار و اوراق",
        "scale": "ترازوی طلا و اوراق", "fx": "قیمت دلاری طلا", "question": "سؤال", "groups": "دو گروه", "watch": "سه چراغ", "lamp": "گزارش تورم",
        "meeting": "جلسهٔ جنوری", "gauge": "سنج بازده", "scenarios": "دو سناریو", "knife": "چاقوی در حال سقوط", "size": "حجم معامله",
        "holder": "فیزیکی و اهرم", "summary": "خلاصه", "next": "دورهٔ فاندامنتال", "cta": "دعوت", "brand": "پایان برند"}
CAM = {"push": "نزدیک‌شدن آرام", "pan": "حرکت افقی", "rise": "بالا آمدن آرام"}
DESC = {
 "GoldPath": "مسیر طلا از ۲۰۲۵ تا رکورد بالای ۵۵۰۰ دلار (جنوری ۲۰۲۶) با خط طلایی کشیده می‌شود، خط‌چین «۶۰۰۰ دلار؟»، بعد ریزش قرمز تا حدود ۳۶۵۰ و نشان «−۳۳٪»",
 "Kinetic": "تایپوگرافی جنبشی: کلمه‌ها یکی‌یکی با blur به وضوح می‌آیند (expo.out، stagger ۰٫۰۸)، چیپ‌ها زیرش",
 "Rows": "ردیف‌های شیشه‌ای پله‌ای (stagger ۰٫۱۲) با شماره؛ ردیف فعلی طلایی می‌شود",
 "Decision": "تقویم ۹ دسامبر و کارت بانک مرکزی آمریکا: «نرخ بهره +۰٫۲۵٪» و نرخ تازهٔ ۴٫۰۰–۴٫۲۵٪",
 "FedMessage": "تریبون بانک مرکزی با حباب «تورم هنوز بالاست» و نمودار نقطه‌ای پیش‌بینی اعضا که نقطه‌های ۲۰۲۷ بالاتر می‌روند",
 "DayDrop": "کندل‌های روز تصمیم: بالای ۳۷۶۰ دلار، خط تصمیم، افت در چند دقیقه و پایین‌تر در هفته‌های بعد",
 "Chain": "چهار حلقهٔ طلایی (انرژی، تورم، نرخ بهره، دلار و اوراق) به هم وصل می‌شوند و شمش طلا در انتهای زنجیر پایین می‌رود",
 "Energy": "بشکهٔ نفت با خط بالارونده؛ هزینهٔ انرژی به خرید روزانه، حمل‌ونقل، تولید و خانه می‌رسد و همه «گران‌تر» می‌شوند",
 "Inflation": "دماسنج تا ۳٫۳٪ پر می‌شود، خط هدف ۲٪ سبز، کارت «۳٫۳٪ در برابر ۲٪»",
 "Hammer": "چکش طلایی نرخ بهره دو بار ضربه می‌زند؛ کارت جلسهٔ بعدی ۲۶–۲۷ جنوری و «بازار: باز هم افزایش؟»",
 "Bonds": "کارت اوراق قرضهٔ ده‌سالهٔ آمریکا با بازده تا حدود ۵٪، سکهٔ دلار بالا می‌رود: «دلار قوی‌تر»",
 "GoldScale": "ترازو: کفهٔ طلا «۰٪ سود» و کفهٔ اوراق «~۵٪ بی‌ریسک» پایین می‌رود؛ سکه‌ها از طلا به اوراق می‌روند",
 "FxPrice": "شمش طلا با برچسب قیمت دلاری؛ سکه‌های یورو، ین، روپیه و افغانی «گران‌تر» و نوار تقاضا کوتاه می‌شود",
 "TwoGroups": "دو کارت: صندوق‌های بزرگ فروختند (شمش‌ها بیرون می‌روند) و بانک‌های مرکزی ~۶۷۵ تن خریدند (شمش‌ها روی هم)",
 "WatchLights": "سه چراغ پله‌ای روشن می‌شوند: تورم، جلسهٔ ۲۶–۲۷ جنوری، بازده ده‌ساله و شاخص دلار",
 "InflWatch": "دو مسیر پیلی: داغ‌تر ← احتمال افزایش نرخ ← فشار روی طلا؛ سردتر ← برعکس ← طلا نفس می‌کشد",
 "MeetWatch": "کارت جلسهٔ ۲۶–۲۷ جنوری با دو شاخه: افزایش و حرف از افزایش بیشتر (قرمز) / لحن نرم‌تر (سبز)",
 "YieldWatch": "سنج بازدهٔ ده‌ساله با منطقهٔ قرمز بالای ۵٪؛ عقربه بالای ۵ می‌رود و برمی‌گردد",
 "TwoArrows": "دو فلش از «طلا امروز»: افت ۱۰ تا ۱۵٪ اگر نرخ و دلار قوی بمانند، رشد ۱۰ تا ۲۰٪ اگر اقتصاد ضعیف شود؛ «سناریو، نه وعده»",
 "Knife": "چاقویی که می‌افتد کنار کندل‌های نزولی؛ «طلا ارزان شده، پس بخرم» ضربدر می‌خورد، تأیید ساختار و حد ضرر تیک",
 "LotSize": "روزهای خبر تورم و جلسه؛ نوار حجم معامله از ۱ به ۰٫۳ لات کوتاه می‌شود و جهش «ده‌ها دلار در چند ثانیه»",
 "Holder": "دو کارت: طلای فیزیکی (افت‌های تاریخی طبیعی) و تریدر با اهرم (موجودی حساب خالی می‌شود)؛ مُهر «مدیریت ریسک، اول»",
 "Summary": "سه ردیف خلاصه؛ ردیف اول تکه‌تکه ساخته می‌شود: تورم بالا ← نرخ بهره بالا ← دلار و اوراق قوی ← طلا",
 "CoursePromo": "نورافکن روی کارت «دورهٔ تحلیل فاندامنتال · همین کانال»",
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
md = f"""# استوری‌بورد کارگردانی — ویدیوی ترند «چرا طلا می‌ریزد؟ از ۵۵۰۰ تا ۳۶۵۰ دلار» (سبک پرایس اکشن سطح ۳) | Bakartech Academy

> دستور ساخت برای Claude Code، شات‌به‌شات (اسکیل bakar-director؛ متن و صحنه‌ها از `input/BUILD.md`، بخش gold-falls). صدا: `input/voice.mp3` (۴ بخش ElevenLabs، صدای دورهٔ پرایس اکشن سطح ۳، Adam، eleven_v3، با ۰٫۶ ثانیه سکوت؛ نسخهٔ ویدیو `input/voice_video.wav` بدون «از آکادمی بکر تک» در پایان)
> متن: `input/narration.txt` · 1920×1080 · 30fps · {fa(len(shots))} شات · {mm(total)} · خروجی: `out/Gold_Falls_youtube.mp4`
> زمان هر شات و هر رویداد داخل شات از هم‌ترازی حرف‌به‌حرف ElevenLabs (with-timestamps) به کلمهٔ گوینده قفل است (`tools/director.py`، داده‌ها در `tools/shots_data.py`). همهٔ عددهای روی صفحه برچسب «داده تا ۲۱ دسامبر ۲۰۲۶» دارند.

## ۰. قانون‌های کارگردانی

1. چارت کمتر از ۳۰٪ زمان: {mm(chart_s)} از {mm(total)} ({fa(round(100 * chart_s / total))}٪). چارت‌ها پلتفرم بی‌نام با برچسب «مسیر ساده‌شده برای نمایش · پیشنهاد معامله نیست».
2. دو شات پشت سر هم از یک نوع نیستند (director.py این را بررسی می‌کند)؛ هر ۴ تا ۷ ثانیه تغییر بصری؛ هیچ فریم ساکنی بیشتر از ۳ ثانیه (بعد از رندر با freezedetect بررسی شد).
3. سبک دورهٔ پرایس اکشن سطح ۳: زمینهٔ #0D1117 با نور طلایی و ذره‌های طلا، کارت‌های شیشه‌ای با لبهٔ طلایی، طلایی #D4AF37/#E8C96A، آبی #5B8DEF، متن #EDE6D6؛ قرمز فقط برای ریزش و هشدار، سبز فقط برای رشد و تأیید. وکتور تخت پریمیوم، بدون کارتون.
4. فونت Vazirmatn برای فارسی، Inter برای لاتین؛ متن روی صفحه کوتاه، داخل کارت شیشه‌ای؛ هر شات یک عنوان کوتاه.
5. زبان حرکت برند (آرام · دقیق · لوکس): ورود با expo.out، حرکت دوربین با power2.inOut؛ ورود ۰٫۴ تا ۰٫۵۵ ثانیه، stagger کلمه ۰٫۰۸ و ردیف ۰٫۱۲؛ در هر شات یک حرکت آرام دوربین (push-in، pan یا rise)؛ cross-fade کوتاه بین شات‌ها. بدون bounce، فلش و گلیچ.
6. برند: لوگوی KH بالا سمت چپ با نشان طلایی «تحلیل بازار · طلا»، نوار چهار حلقه و نوار سه چیز برای دنبال کردن بالای صفحه، برچسب داده بالا سمت راست، «Bakartech» پایین سمت چپ؛ پایان با عکس کمال داخل دایرهٔ طلایی.
7. صدا: موزیک اصلی بی‌ملودی (`../tools/music.py`) با ducking زیر گوینده؛ افکت‌های Davino.creator از `reels/brand/sfx` حدود ۱۴ دسی‌بل زیر گفتار: ووش روی برش‌ها، کلیک روی برچسب و تیک، چرخ‌دنده برای زنجیره و ترازو، رایزری که دقیقاً روی ایمپکت تمام می‌شود فقط روی چند لحظهٔ اوج (حداقل ۱۵ ثانیه فاصله). مستر ‎-16 LUFS، true peak زیر ‎-1 dBTP.
8. زیرنویس فارسی با املای متن اصلی (کلمهٔ در حال گفتن طلایی) در کارت شیشه‌ای تیره پایین صفحه؛ همان متن در `out/subtitles.srt`.
9. خروجی با رنگ استاندارد yuv420p، BT.709، محدودهٔ TV (`tools/finish.sh`). اینستاگرام و تیک‌تاک را صاحب کانال خودش منتشر می‌کند.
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
- `scenesG.jsx`: صحنه‌های این ویدیو (GoldPath، Decision، FedMessage، DayDrop، Chain و RingBar، Energy، Inflation، Hammer، Bonds، GoldScale، FxPrice، TwoGroups، WatchLights، InflWatch، MeetWatch، YieldWatch، TwoArrows، Knife، LotSize، Holder، Summary، CoursePromo) و StepBarG؛ `generic.jsx`: Kinetic، Rows، CTA، EndCard.
- `Lesson.jsx`: ShotFrame (cross-fade و حرکت دوربین)، ترتیب شات‌ها، نوار حلقه‌ها، برچسب داده، زیرنویس و صدای میکس.

## ۳. خروجی‌ها
- ویدیو: `out/Gold_Falls_youtube.mp4` (1920×1080، H.264 High، yuv420p، BT.709، AAC 48 kHz)
- کاور یوتیوب: `out/thumbnail_1280x720.jpg` (پروژه: `reels/covers/2026-12-trend-gold-falls-youtube`)
- زیرنویس: `out/subtitles.srt` و `out/subtitles.vtt`
- زمان‌بندی: `remotion/src/shots.json`، افکت‌ها و موزیک: `remotion/audio/timing/timeline.json`، گزارش صدا: `remotion/audio/build/audio_report.json`
"""
open(P("DIRECTOR.md"), "w", encoding="utf-8").write(md)
print("DIRECTOR.md", len(shots), "shots", mm(total), f"chart {chart_s:.0f}s")
