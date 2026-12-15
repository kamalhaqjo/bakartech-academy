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

TYPE = {"hook": "هوک", "news": "کارت خبر", "title": "کارت دوره", "kinetic": "تایپوگرافی", "behind": "پشت صحنه", "rows": "ردیف‌های شیشه‌ای",
        "define": "تعریف", "drivers": "عامل‌های قیمت", "bakery": "استعارهٔ نانوایی", "crowd": "انبوه معامله‌گر", "cards": "کارت‌ها",
        "strings": "نخ‌های دلار", "pulse": "نبض خبر", "session": "نوار سشن‌ها", "clock": "ساعت‌ها", "chart": "چارت", "field": "میدان",
        "shield": "سپر", "map": "نقشهٔ دوره", "route": "مسیر دوره", "mistake": "اشتباه رایج", "ignore": "نادیده‌گرفتن", "road": "جادهٔ برفی",
        "calendar": "تقویم اقتصادی", "next": "درس بعد", "cta": "دعوت", "brand": "پایان برند"}
CAM = {"push": "نزدیک‌شدن آرام", "pan": "حرکت افقی", "rise": "بالا آمدن آرام"}
DESC = {
 "NewsCrash": "چارت فرضی طلا با روند صعودی تمیز و ورود طبق پلن؛ ناگهان کندل قرمز بزرگ در چند ثانیه همه‌چیز را پایین می‌برد و حد ضرر می‌خورد",
 "NewsCard": "ذره‌بین روی چارت می‌چرخد و الگویی پیدا نمی‌کند؛ کارت «خبر» از بالا فرود می‌آید و علامت سؤال طلایی",
 "CourseTitle": "کارت شروع دورهٔ تازه: حلقهٔ طلایی با آیکون کره، چیپ «دورهٔ تازهٔ آکادمی» و خط طلایی",
 "Kinetic": "تایپوگرافی جنبشی: کلمه‌ها یکی‌یکی با blur به وضوح می‌آیند (expo.out، stagger ۰٫۰۸)، چیپ‌ها زیرش",
 "Behind": "چرخ‌دندهٔ بزرگ طلایی پشت چارت؛ چرخ‌دنده‌های کوچک بانک مرکزی، نرخ بهره، بازار کار و سیاست آن را می‌چرخانند",
 "Rows": "ردیف‌های شیشه‌ای پله‌ای (stagger ۰٫۱۲) با تیک یا شماره؛ ردیف فعلی طلایی می‌شود",
 "Define2": "دو قاب کنار هم: تکنیکال (ذره‌بین روی کندل‌ها، خواندن رفتار قیمت) و فاندامنتال (چرخ‌دنده‌ها، شناختن دلیل‌ها)",
 "Drivers": "دایرهٔ «قیمت» در مرکز؛ گره‌های نرخ بهره، تورم، بازار کار و بانک مرکزی با خط‌چین به آن وصل می‌شوند",
 "Bakery": "نانوایی با کیسهٔ آرد؛ برچسب «۳۰٪ گران‌تر» روی آرد می‌خورد و قیمت نان بعداً بالا می‌رود: پیش از آنکه حتی یک کیسه فروخته شود",
 "Traders": "شبکهٔ کارت‌های کوچک چارت میلیون‌ها معامله‌گر؛ چیپ‌های خبر روی آن می‌نشینند و رنگ چارت‌ها هم‌زمان عوض می‌شود",
 "Cards": "کارت‌های شیشه‌ای با آیکون خطی، پله‌ای بالا می‌آیند",
 "DollarStrings": "سکهٔ دلار بالای صحنه؛ شمش طلا و نمودار داو جونز با نخ‌های طلایی از آن آویزان‌اند و با هر تکان دلار تکان می‌خورند",
 "SessionBar": "نوار ۲۴ ساعته با سشن‌های آسیا، لندن و نیویورک؛ پرچم‌های خبرهای مهم آمریکا داخل سشن نیویورک می‌نشینند",
 "Clocks3": "ساعت‌های عقربه‌ای نیویورک ۸:۳۰، مکه ۱۶:۳۰ و تهران ۱۷:۰۰ (کابل ۱۸:۰۰)، چیپ زمستان و تابستان",
 "Spread": "لحظهٔ انتشار خبر روی چارت فرضی: فاصلهٔ خرید و فروش باز می‌شود، قیمت می‌پرد و حد ضرر پایین‌تر از خط اجرا می‌شود",
 "Defenceless": "آدمک بی‌سپر وسط میدان؛ کارت‌های «خبر» از چهار طرف با خط‌چین قرمز به سمتش می‌آیند؛ «بی‌دفاع در میدان»",
 "Shield": "سپر طلایی با عدد ۱ کشیده و پر می‌شود: «اول محافظت»؛ بعد سپر کنار می‌رود و هدف آبی ۲ «بعد فرصت» ظاهر می‌شود",
 "CourseMap": "جادهٔ پیچان دوره با ۱۲ ایستگاه؛ هر ایستگاه روی نام درس روشن می‌شود و نشانگر «این درس» روی ایستگاه ۱",
 "Predict": "اشتباه اول: گوی پیش‌بینی با فلش بالا و ضربدر قرمز؛ کنارش چارت که بعد از خبر خوب پایین می‌آید چون انتظار مردم قبلاً در قیمت بود",
 "Ignore": "اشتباه دوم: تقویم اقتصادی کم‌رنگ و کنار گذاشته‌شده، فقط چارت روشن است",
 "SnowRoad": "شب و جادهٔ کوهستانی؛ ماشین بی‌توجه به کارت پیش‌بینی «برف سنگین» (که خاکستری و ضربدر می‌خورد) وارد جادهٔ برفی می‌شود؛ برف تند می‌شود و تابلوی هشدار می‌آید",
 "Calendar": "تقویم اقتصادی این هفته: ردیف‌ها یکی‌یکی می‌آیند، خبرهای USD با اهمیت بالا طلایی و بقیه کم‌رنگ می‌شوند",
 "Move15": "چارت فرضی: خط عمودی «انتشار خبر» و براکت «۱۵ دقیقه» که اندازهٔ حرکت طلا را نشان می‌دهد",
 "NextDollar": "نورافکن روی سکهٔ دلار با چیپ «درس بعد · درس ۲»",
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
stat = " · ".join(f"{TYPE.get(k, k)} {fa(v)}" for k, v in sorted(var["count"].items(), key=lambda kv: -kv[1]))
md = f"""# استوری‌بورد کارگردانی — آموزش تحلیل فاندامنتال، درس ۱: فاندامنتال چیست | Bakartech Academy

> دستور ساخت برای Claude Code، شات‌به‌شات (اسکیل bakar-director). صدا: `input/voice.mp3` (۴ بخش ElevenLabs، همان صدا و تنظیم درس‌های اسمارت مانی، با ۰٫۶ ثانیه سکوت؛ نسخهٔ ویدیو `input/voice_video.wav` بدون «از آکادمی بکرتک» در پایان)
> متن: `input/narration.txt` · 1920×1080 · 30fps · {fa(len(shots))} شات · {mm(total)} · خروجی: `out/Fundamental_L1_youtube.mp4`
> زمان هر شات و هر رویداد داخل شات با Whisper (sherpa-onnx turbo) به کلمهٔ گوینده قفل است (`tools/director.py`، داده‌ها در `tools/shots_data.py`).

## ۰. قانون‌های کارگردانی

1. چارت کمتر از ۳۰٪ زمان: {mm(chart_s)} از {mm(total)} ({fa(round(100 * chart_s / total))}٪). همهٔ چارت‌ها پلتفرم بی‌نام با برچسب «مثال فرضی» و هشدار «تصویر آموزشی فرضی؛ نمودار زنده یا پیشنهاد معامله نیست».
2. دو شات پشت سر هم از یک نوع نیستند (director.py این را بررسی می‌کند)؛ هر ۴ تا ۷ ثانیه تغییر بصری؛ هیچ فریم ساکنی بیشتر از ۳ ثانیه (بعد از رندر با freezedetect بررسی شد).
3. همان سبک، موزیک، افکت‌ها و لوگوی دورهٔ اسمارت مانی: زمینه سرمه‌ای #081525، پنل #10243B، طلایی #EFC76C، آبی ساختار #63BEEF، بنفش ناحیه #B2A0F8، متن #F1F5FB؛ قرمز فقط برای ضرر و هشدار، سبز فقط برای سود و تأیید. وکتور تخت پریمیوم، بدون کارتون.
4. فونت Vazirmatn برای فارسی، Inter برای لاتین و اعداد لاتین؛ متن روی صفحه کوتاه، داخل کارت شیشه‌ای؛ هر شات یک عنوان کوتاه.
5. زبان حرکت برند (آرام · دقیق · لوکس): ورود با expo.out، حرکت دوربین با power2.inOut؛ ورود ۰٫۴ تا ۰٫۵۵ ثانیه، stagger کلمه ۰٫۰۸ و ردیف ۰٫۱۲؛ در هر شات یک حرکت آرام دوربین (push-in حداکثر ۲٫۵٪، pan یا rise)؛ cross-fade کوتاه ۰٫۱۵ ثانیه بین شات‌ها. بدون bounce، چرخش، فلش و گلیچ.
6. برند: @kamalhaqjo با لوگو بالا سمت چپ، هدر «فاندامنتال | درس ۱» بالا سمت راست، «Bakartech» پایین سمت چپ، نوار پیشرفت طلایی پایین؛ پایان با عکس کمال داخل دایرهٔ طلایی.
7. صدا: موزیک اصلی بی‌ملودی (`../tools/music.py`، بدون نمونهٔ دارای حق نشر) با ducking زیر گوینده؛ افکت‌های Davino.creator از `reels/brand/sfx` حدود ۱۴ دسی‌بل زیر گفتار: ووش روی برش‌ها، کلیک روی برچسب و تیک، چرخ‌دنده برای توضیح سازوکار، رایزری که دقیقاً روی ایمپکت تمام می‌شود فقط روی کارت‌های قسمت و چند لحظهٔ اوج (حداقل ۱۵ ثانیه فاصله). مستر ‎-16 LUFS، true peak زیر ‎-1 dBTP.
8. زیرنویس فارسی با املای متن اصلی (کلمهٔ در حال گفتن طلایی) در کارت سرمه‌ای پایین صفحه؛ همان متن در `out/subtitles.srt`.
9. خروجی با رنگ استاندارد yuv420p، BT.709، محدودهٔ TV (`tools/finish.sh`)؛ اینستاگرام و تیک‌تاک فقط چهار کلیپ عمودی (`reels/SOCIAL_SPLIT.md`، `clips/clips.json`).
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
- `scenesF.jsx`: صحنه‌های این درس (NewsCrash، NewsCard، Behind، Define2، Drivers، Bakery، Traders، DollarStrings، SessionBar، Clocks3، Spread، Defenceless، Shield، CourseMap، Predict، Ignore، SnowRoad، Calendar، Move15، NextDollar)؛ `generic.jsx`: Kinetic، Rows، Cards، CTA، EndCard.
- `Lesson.jsx`: ShotFrame (cross-fade و حرکت دوربین)، ترتیب شات‌ها، زیرنویس و صدای میکس.

## ۳. خروجی‌ها
- ویدیو: `out/Fundamental_L1_youtube.mp4` (1920×1080، H.264 High، yuv420p، BT.709، AAC 48 kHz)
- چهار کلیپ عمودی: `out/clips/Fund_L1_clip01_1080x1920.mp4` … `clip04` با کاور هر کدام (`clips/clips.json`)
- کاورها: `out/thumbnail.jpg` (1280×720) و `out/cover_vertical_1080x1920.jpg`
- زیرنویس: `out/subtitles.srt` و `out/subtitles.vtt`
- contact sheet: `remotion/out/contact_sheet.png`
- زمان‌بندی: `remotion/src/shots.json`، افکت‌ها و موزیک: `remotion/audio/timing/timeline.json`، گزارش صدا: `remotion/audio/build/audio_report.json`
"""
open(P("DIRECTOR.md"), "w", encoding="utf-8").write(md)
print("DIRECTOR.md", len(shots), "shots", mm(total), f"chart {chart_s:.0f}s")
