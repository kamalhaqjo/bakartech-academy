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

TYPE = {"hook": "هوک", "week": "هفتهٔ پرخطر", "course": "کارت دوره", "rows": "ردیف‌های شیشه‌ای", "title": "کارت درس", "desk": "میز خبر",
        "crown": "تاج خبر", "question": "سؤال نرخ", "thermo": "دماسنج تورم", "jobs": "بازار کار", "growth": "رشد اقتصادی", "spend": "سبد خرید",
        "low": "کم‌اثرها", "politics": "خبر سیاسی", "stars": "ستاره‌ها", "four": "چهار کارت", "rule": "قانون فاصله", "cols": "سه ستون",
        "gauge": "سنج غافلگیری", "kinetic": "تایپوگرافی", "scale": "ترازوی دلار و طلا", "yield": "طلا بی‌سود", "seesaw": "الاکلنگ داو",
        "cards": "کارت‌ها", "haven": "پناهگاه امن", "routine": "روال هفته", "filter": "فیلتر تقویم", "clock": "ساعت‌ها", "timetable": "جدول ساعت",
        "table": "جدول هفته", "days": "رنگ روزها", "story": "داستان هفته", "example": "مثال هفته", "scenarios": "دو سناریو", "holiday": "تعطیلات",
        "notime": "خبر بی‌ساعت", "questions": "سه سؤال", "timeline": "سه منطقه", "zone1": "منطقهٔ قبل", "options": "سه گزینه", "chart": "چارت",
        "watch": "تماشا", "wait": "صبر ۱۵ دقیقه", "rateday": "روز نرخ بهره", "speech": "سخنرانی", "bet": "شرط‌بندی", "journal": "ژورنال",
        "practice": "تمرین", "summary": "خلاصه", "next": "درس بعد", "cta": "دعوت", "brand": "پایان برند"}
CAM = {"push": "نزدیک‌شدن آرام", "pan": "حرکت افقی", "rise": "بالا آمدن آرام"}
DESC = {
 "NewsFlood": "سیل کارت‌های خبر از بالا می‌بارد و کم‌رنگ می‌شود؛ فقط چند کارت قرمز روشن می‌مانند و شمش طلا با هرکدام تکان می‌خورد",
 "WeekDanger": "هفت روز هفته به شکل کارت؛ ذره‌بین روی روزها می‌چرخد و یک روز قرمز با علامت هشدار روشن می‌شود",
 "CourseCard": "کارت دوره با حلقهٔ طلایی و چیپ‌های درس ۲، ۳ و ۴ که پله‌ای روشن می‌شوند",
 "Rows": "ردیف‌های شیشه‌ای پله‌ای (stagger ۰٫۱۲) با تیک یا شماره؛ ردیف فعلی طلایی می‌شود",
 "LessonCard": "کارت شروع درس با شمارهٔ بزرگ طلایی و عنوان درس",
 "NewsDesk": "میز خبر با هشت پوشهٔ گروه‌ها؛ در شات تاج، پوشهٔ نرخ بهره بالا می‌آید و تاج طلایی رویش می‌نشیند",
 "RateQuestion": "همهٔ کارت‌های خبر با خط‌های طلایی به یک سؤال وصل می‌شوند: «بانک مرکزی نرخ را بالا می‌برد یا پایین؟»",
 "Group": "کارت گروه خبر با نماد خودش (دماسنج تورم، آدمک‌های بازار کار، نمودار رشد، سبد خرید) و نام گزارش‌های آن گروه",
 "LowImpact": "مسکن و انرژی: خانه و بشکهٔ نفت با نشانگر اثر کم روی طلا",
 "Politics": "خبرهای سیاسی بدون ساعت: طوفان، تریبون و صندوق رأی؛ کارت «زمان نامشخص» با هشدار",
 "StarTiers": "سه ردیف ستاره: سه‌ستاره قرمز، دوستاره زرد، یک‌ستاره خاکستری",
 "FourCards": "چهار کارت خبر سه‌ستاره پله‌ای می‌آیند و مُهر «بدون برنامه وارد نشو» می‌خورد",
 "GapRule": "خط پیش‌بینی و نقطهٔ عدد واقعی؛ فاصلهٔ بینشان طلایی و برچسب «غافلگیری»",
 "ThreeCols": "سه ستون تقویم: قبلی، پیش‌بینی، واقعی؛ ستون واقعی آخر روشن می‌شود",
 "SurpriseGauge": "سنج غافلگیری با عقربه: ۰٫۱ سرد، ۰٫۲ بی‌غافلگیری، ۰٫۳ داغ",
 "Kinetic": "تایپوگرافی جنبشی: کلمه‌ها یکی‌یکی با blur به وضوح می‌آیند (expo.out، stagger ۰٫۰۸)، چیپ‌ها زیرش",
 "ScaleDG": "ترازوی دلار و طلا: خبر قوی کفهٔ دلار را بالا و طلا را پایین می‌برد؛ خبر ضعیف برعکس",
 "GoldYield": "شمش طلا بدون سود کنار اوراق با سود؛ با بالا رفتن نرخ، کفهٔ اوراق سنگین‌تر می‌شود",
 "Seesaw": "الاکلنگ داو جونز: اقتصاد قوی یک طرف، نرخ بهرهٔ بالاتر طرف دیگر",
 "Cards": "کارت‌های شیشه‌ای با آیکون خطی، پله‌ای بالا می‌آیند",
 "SafeHaven": "طوفان تنش؛ شمش طلا زیر سایبان امن بالا می‌رود و داو پایین",
 "WeekRoutine": "تقویم هفته با یکشنبهٔ طلایی و ساعت ۲۰ دقیقه‌ای؛ پنج قدم کنار آن",
 "CalFilter": "تقویم اقتصادی با دو فیلتر (آمریکا، سه و دو ستاره)؛ بقیهٔ ردیف‌ها کم‌رنگ می‌شوند",
 "Clocks3K": "ساعت‌های عقربه‌ای نیویورک، کابل، مکه و تهران با چیپ زمستان و تابستان",
 "TimeTable": "جدول ساعت خبرهای ۸:۳۰، ۱۰:۰۰ و ۱۴:۰۰ نیویورک به وقت کابل، مکه و تهران",
 "WeekTable": "جدول پنج‌ستونه: روز، ساعت، نام خبر، پیش‌بینی، قبلی؛ در مثال، ردیف چهارشنبه قرمز می‌شود",
 "DayColors": "روزهای هفته قرمز، زرد و سبز رنگ می‌شوند",
 "StoryCard": "کارت داستان هفته با سؤال بازار و فلش به خبر مهم هفته",
 "Scenarios": "دو کارت سناریو: اگر داغ بیاید / اگر سرد بیاید، با فلش دلار و طلا",
 "Holiday": "تقویم تعطیلات آمریکا با برچسب بازار زودتر بسته و حجم کم",
 "NoTime": "کارت‌های خبر بدون ساعت (سخنرانی، دیدار، تنش) با ساعت خالی",
 "NewsDay": "خط زمان روز خبر با سه منطقه: قبل (سپر)، لحظهٔ خبر (چشم)، بعد (تیک)",
 "Options": "سه گزینه برای معاملهٔ باز: سود را بگیر، حجم را کم کن، حد ضرر را محکم کن",
 "Spread": "لحظهٔ انتشار خبر روی چارت فرضی: فاصلهٔ خرید و فروش باز می‌شود، قیمت می‌پرد و حد ضرر بدتر اجرا می‌شود",
 "Whipsaw": "قیمت اول یک طرف می‌رود و سریع برمی‌گردد؛ چشم «لحظهٔ تماشا»",
 "Wait15": "کندل ۱۵ دقیقه‌ای خبر که با ساعت شنی بسته می‌شود",
 "Chart": "چارت فرضی (کندل خبر با سقف و کف علامت‌خورده، یا جهش اول و برگشت) با برچسب «مثال فرضی»",
 "RateDay": "روز تصمیم نرخ بهره در دو مرحله: بیانیه، و نیم ساعت بعد کنفرانس خبری",
 "Speech": "میکروفون در دایرهٔ شیشه‌ای با موج صدا؛ «حجم را کم نگه دار»",
 "Bet": "تاس و مُهر «شرط‌بندی، نه ترید» روی حدس عدد",
 "Journal": "دفترچهٔ ژورنال: یک خط برای هر خبر با قلم طلایی",
 "NextDollar": "نورافکن روی سکهٔ دلار با چیپ «درس بعد · درس ۵»",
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
md = f"""# استوری‌بورد کارگردانی — آموزش تحلیل فاندامنتال، درس ۲ تا ۴: انواع خبرها، تحلیل هفته، روال روز خبر (سبک پرایس اکشن سطح ۳) | Bakartech Academy

> دستور ساخت برای Claude Code، شات‌به‌شات (اسکیل bakar-director). صدا: `input/voice.mp3` (۸ بخش ElevenLabs، صدای دورهٔ پرایس اکشن سطح ۳، Adam، eleven_v3، با ۰٫۶ ثانیه سکوت؛ نسخهٔ ویدیو `input/voice_video.wav` بدون «از آکادمی بکرتک» در پایان)
> متن: `input/narration.txt` · 1920×1080 · 30fps · {fa(len(shots))} شات · {mm(total)} · خروجی: `out/Fundamental_L2-4_youtube.mp4`
> زمان هر شات و هر رویداد داخل شات از هم‌ترازی حرف‌به‌حرف ElevenLabs (with-timestamps) به کلمهٔ گوینده قفل است و با silencedetect بررسی شده (`tools/director.py`، داده‌ها در `tools/shots_data.py`).

## ۰. قانون‌های کارگردانی

1. چارت کمتر از ۳۰٪ زمان: {mm(chart_s)} از {mm(total)} ({fa(round(100 * chart_s / total))}٪). همهٔ چارت‌ها پلتفرم بی‌نام با برچسب «مثال فرضی» و هشدار «تصویر آموزشی فرضی؛ نمودار زنده یا پیشنهاد معامله نیست».
2. دو شات پشت سر هم از یک نوع نیستند (director.py این را بررسی می‌کند)؛ هر ۴ تا ۷ ثانیه تغییر بصری؛ هیچ فریم ساکنی بیشتر از ۳ ثانیه (بعد از رندر با freezedetect بررسی شد).
3. سبک دورهٔ پرایس اکشن سطح ۳: زمینهٔ #0D1117 با نور طلایی و ذره‌های طلا، کارت‌های شیشه‌ای با لبهٔ طلایی، طلایی #D4AF37/#E8C96A، آبی #5B8DEF، متن #EDE6D6؛ قرمز فقط برای ضرر و هشدار، سبز فقط برای سود و تأیید. وکتور تخت پریمیوم، بدون کارتون.
4. فونت Vazirmatn برای فارسی، Inter برای لاتین و اعداد لاتین؛ متن روی صفحه کوتاه، داخل کارت شیشه‌ای؛ هر شات یک عنوان کوتاه.
5. زبان حرکت برند (آرام · دقیق · لوکس): ورود با expo.out، حرکت دوربین با power2.inOut؛ ورود ۰٫۴ تا ۰٫۵۵ ثانیه، stagger کلمه ۰٫۰۸ و ردیف ۰٫۱۲؛ در هر شات یک حرکت آرام دوربین (push-in حداکثر ۲٫۵٪، pan یا rise)؛ cross-fade کوتاه ۰٫۱۵ ثانیه بین شات‌ها. بدون bounce، چرخش، فلش و گلیچ.
6. برند: لوگوی KH بالا سمت چپ با نشان طلایی «فاندامنتال · درس ۲/۳/۴» و نوار قدم‌ها و منطقه‌ها بالای صفحه، «Bakartech» پایین سمت چپ؛ پایان با عکس کمال داخل دایرهٔ طلایی.
7. صدا: موزیک اصلی بی‌ملودی (`../tools/music.py`، بدون نمونهٔ دارای حق نشر) با ducking زیر گوینده؛ افکت‌های Davino.creator از `reels/brand/sfx` حدود ۱۴ دسی‌بل زیر گفتار: ووش روی برش‌ها، کلیک روی برچسب و تیک، چرخ‌دنده برای توضیح سازوکار، رایزری که دقیقاً روی ایمپکت تمام می‌شود فقط روی کارت‌های قسمت و چند لحظهٔ اوج (حداقل ۱۵ ثانیه فاصله). مستر ‎-16 LUFS، true peak زیر ‎-1 dBTP.
8. زیرنویس فارسی با املای متن اصلی (کلمهٔ در حال گفتن طلایی) در کارت شیشه‌ای تیره پایین صفحه؛ همان متن در `out/subtitles.srt`.
9. خروجی با رنگ استاندارد yuv420p، BT.709، محدودهٔ TV (`tools/finish.sh`)؛ اینستاگرام و تیک‌تاک فقط هشت کلیپ عمودی (`reels/SOCIAL_SPLIT.md`، `clips/clips.json`).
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
- `scenes24.jsx`: صحنه‌های تازهٔ درس ۲ تا ۴ (NewsFlood، WeekDanger، NewsDesk، RateQuestion، Group، StarTiers، GapRule، SurpriseGauge، ScaleDG، Seesaw، CalFilter، Clocks3K، WeekTable، DayColors، NewsDay، RateDay، Journal و بقیه) و StepBar.
- `scenesF.jsx`: صحنه‌های درس ۱ که دوباره استفاده شده‌اند (NewsCrash، NewsCard، Behind، Define2، Drivers، Bakery، Traders، DollarStrings، SessionBar، Clocks3، Spread، Defenceless، Shield، CourseMap، Predict، Ignore، SnowRoad، Calendar، Move15، NextDollar)؛ `generic.jsx`: Kinetic، Rows، Cards، CTA، EndCard.
- `Lesson.jsx`: ShotFrame (cross-fade و حرکت دوربین)، ترتیب شات‌ها، زیرنویس و صدای میکس.

## ۳. خروجی‌ها
- ویدیو: `out/Fundamental_L2-4_youtube.mp4` (1920×1080، H.264 High، yuv420p، BT.709، AAC 48 kHz)
- هشت کلیپ عمودی: `out/clips/Fund_L2-4_clip01_1080x1920.mp4` … `clip08` با کاور هر کدام (`clips/clips.json`)
- کاور یوتیوب: `out/thumbnail_1280x720.jpg` (پروژه: `reels/covers/2026-12-fundamental-l02-04-youtube`)
- زیرنویس: `out/subtitles.srt` و `out/subtitles.vtt`
- contact sheet: `remotion/out/contact_sheet.png`
- زمان‌بندی: `remotion/src/shots.json`، افکت‌ها و موزیک: `remotion/audio/timing/timeline.json`، گزارش صدا: `remotion/audio/build/audio_report.json`
"""
open(P("DIRECTOR.md"), "w", encoding="utf-8").write(md)
print("DIRECTOR.md", len(shots), "shots", mm(total), f"chart {chart_s:.0f}s")
