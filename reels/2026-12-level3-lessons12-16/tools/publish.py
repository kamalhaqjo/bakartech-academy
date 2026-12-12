#!/usr/bin/env python3
"""Writes PUBLISH.md for level 3, lessons 12 to 16 in one video (the last part of level 3), with the chapter times from remotion/src/shots.json,
the Instagram part captions (the same cut points as tools/finish.sh), the Shorts captions (remotion/shorts.mjs), and, once the timing is
real (shots.json not marked draft), the chapter block of input/youtube.json. Checks YouTube's limits (title 100 characters, description
5000 bytes, tags 500 characters).  usage: publish.py"""
import json, os, re
HERE = os.path.dirname(os.path.abspath(__file__)); L = lambda *a: os.path.join(HERE, "..", *a)
d = json.load(open(L("remotion", "src", "shots.json"), encoding="utf-8")); S = d["shots"]; F = {s["id"]: s["from"] for s in S}; DUR = d["duration"]; DRAFT = d.get("draft")
mm = lambda t: f"{int(t // 60)}:{int(t % 60):02d}"
CH = [(0, "شروع: ۵ درس آخر سطح ۳ در یک ویدیو"),
      (F["P005"], "فصل ۱: ورود دوباره یا انتقام؟ (۵ شرط)"), (F["P017"], "نشانه‌های معامله انتقامی"), (F["P020"], "مثال طلا: ورود دوباره درست"),
      (F["P033"], "فصل ۲: مدیریت معامله لحظه به لحظه (۴ لحظه)"), (F["P052"], "مثال داو جونز: یک معامله، ۴ لحظه"),
      (F["P058"], "فصل ۳: مرور هفتگی ژورنال (۵ سؤال)"), (F["P077"], "نمونه یک مرور هفتگی"),
      (F["P083"], "فصل ۴: پراپ‌فرم و روانشناسی پول واقعی"), (F["P090"], "۵ قانون برای آزمون"), (F["P095"], "حساب آزمایشی در برابر پول واقعی"),
      (F["P103"], "فصل ۵: جمع‌بندی سطح ۳ و روال هفتگی"), (F["P109"], "روال کامل هفته: شنبه تا جمعه"), (F["P115"], "قانون‌های همیشگی"), (F["P121"], "خلاصه و پایان")]
chapters = "\n".join(f"{mm(t)} {n}" for t, n in CH)
YT = json.load(open(L("input", "youtube.json"), encoding="utf-8"))
TITLE = YT["title"]
ALT = ["ورود دوباره، مدیریت معامله، مرور هفتگی، پراپ‌فرم و روال هفتگی | قسمت آخر سطح ۳", "روال کامل هفتگی یک معامله‌گر: ۵ درس آخر سطح ۳ در یک ویدیو | Bakartech"]
DESC = re.sub(r"⏱️ فصل‌ها:\n.*?\n\n", lambda m: f"⏱️ فصل‌ها:\n{chapters}\n\n", YT["description"], count=1, flags=re.S)
TAGS = ", ".join(YT["tags"] + ["ورود دوباره بعد از استاپ", "مرور هفتگی", "حساب پراپ", "روال هفتگی ترید", "Bakartech"])
HT = "#آموزش_ترید #مدیریت_معامله #روانشناسی_ترید #پراپ_فرم #Bakartech"
PIN = """✅ قسمت آخر سطح ۳ در یک نگاه:
۱) ورود دوباره فقط با ۵ شرط (سناریو معتبر · ساختار جدید · چک‌لیست از اول · داخل پنجره · حداکثر ۲ تلاش)؛ بقیه‌اش انتقام است.
۲) ۴ لحظه تصمیم: کمی ضرر ← هیچ کاری · ۱R ← حد ضرر روی ورود · ناحیه مهم ← بخشی ببند · نشانه خروج ← زودتر بیرون.
۳) هر شنبه ۱ ساعت مرور با ۵ سؤال و یک قانون برای هفته بعد.
۴) در آزمون پراپ: ریسک ۰٫۵٪ و حد روزانه خودت کمتر از حد شرکت.
۵) شنبه مرور و پلن · یکشنبه استراحت · دوشنبه تا جمعه آماده‌سازی، اجرا، ژورنال.

👇 کدام فصل برایت مهم‌تر بود؟ و چه سؤالی داری؟"""
if not DRAFT:                       # the real chapter times go into input/youtube.json (BUILD.md step 5)
    YT["description"] = DESC; json.dump(YT, open(L("input", "youtube.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=2)

# Instagram parts: the same greedy cuts as tools/finish.sh (under 175 s, a chapter card preferred in a part's last 55 s)
cuts, a = [0.0], 0.0
while DUR - a > 175:
    starts = [s for s in S if a + 20 < s["from"] <= a + 175]
    titles = [s for s in starts if s["type"] == "title" and s["from"] >= a + 120]
    a = (titles[-1] if titles else starts[-1])["from"]; cuts.append(a)
cuts.append(DUR); NP = len(cuts) - 1
NAMES = {1: "ورود دوباره یا انتقام؟", 2: "مدیریت معامله لحظه به لحظه", 3: "مرور هفتگی ژورنال", 4: "پراپ‌فرم و پول واقعی", 5: "جمع‌بندی سطح ۳ و روال هفتگی"}
chap_at = lambda t: max([0] + [k for k, i in ((1, "P005"), (2, "P033"), (3, "P058"), (4, "P083"), (5, "P103")) if F[i] <= t + 0.5])
fa = lambda n: str(n).translate(str.maketrans("0123456789", "۰۱۲۳۴۵۶۷۸۹"))
def part_line(k, a, b):
    c0, c1 = chap_at(a), chap_at(b - 1)
    where = "شروع و " + NAMES[1] if c0 == 0 else NAMES[c0] if c0 == c1 else f"{NAMES[c0]} ← {NAMES[c1]}"
    nxt = "قسمت بعد در پست بعد 👈" if k < NP else "کدام فصل برایت مهم‌تر بود؟ کامنت کن 👇"
    return f"```\nقسمت {fa(k)} از {fa(NP)} | سطح ۳، قسمت آخر · {where} ({mm(b - a)})\n{nxt}\nBakartech | @kamalhaqjo\n{HT}\n```"
SH = [("معامله انتقامی؛ ۵ نشانه که باید دست نگه داری", "سطح ۳ · درس ۱۲"), ("هدف نخورده… اما وقت خروج است", "سطح ۳ · درس ۱۳"), ("یک چیز در هفته = ۵۲ بهبود در سال", "سطح ۳ · درس ۱۴"),
      ("چرا ضرر با پول واقعی بیشتر درد دارد؟", "سطح ۳ · درس ۱۵"), ("قانون‌هایی که هیچ روزی عوض نمی‌شوند", "سطح ۳ · درس ۱۶")]
shorts = "\n".join(f"- `out/L3_lessons12-16_short{k + 1}_1080x1920.mp4` · {b}\n```\n{t} 🎯\nویدیوی کامل سطح ۳ در یوتیوب: لینک در بیو\nفقط آموزشی؛ توصیه‌ی سرمایه‌گذاری نیست.\n#Shorts {HT}\n```" for k, (t, b) in enumerate(SH))
md = f"""# سطح ۳، درس ۱۲ تا ۱۶ در یک ویدیو (قسمت آخر سطح ۳) - متن‌های انتشار (یوتیوب، اینستاگرام، تیک‌تاک، تلگرام)

ویدیو: `out/L3_lessons12-16_youtube.mp4` (1920x1080، ۱۶:۹، {mm(DUR)}). با Remotion به سبک درس‌های ۱ تا ۱۱ سطح ۳ (همان موزیک، افکت‌ها و واترمارک @kamalhaqjo)؛ رنگ استاندارد (yuv420p، BT.709، محدوده‌ی TV)، پس همین یک فایل برای یوتیوب و اینستاگرام است.
صدا: ۱۰ قسمت از History اکانت ElevenLabs (Adam - Deep English Story Voice، v3)، با ۰٫۶ ثانیه سکوت به هم وصل‌شده (`input/voice.mp3`)؛ در نسخه‌ی ویدیو «از آکادمیِ بکر تیک» بریده شده است.
تامنیل یوتیوب: `out/thumbnail.jpg` (1280x720) · کاور یوتیوب: `../covers/2026-12-level3-lessons12-16-youtube/out/cover_youtube_1920x1080.png` · کاور ریلز: `../covers/2026-12-level3-lessons12-16-reels/out/cover_reels_1080x1920.png`.
زیرنویس: `out/subtitles.srt` و `out/subtitles.vtt`.{chr(10) + chr(10) + '> زمان‌ها هنوز از متن تخمین زده شده‌اند (صدا نرسیده)؛ بعد از ساخت با صدا دوباره ساخته می‌شوند.' if DRAFT else ''}

## یوتیوب

### عنوان
{TITLE}

جایگزین‌ها:
- {ALT[0]}
- {ALT[1]}

### توضیحات (زیر سقف ۵۰۰۰ بایت یوتیوب)
```
{DESC}
```

### تگ‌ها
```
{TAGS}
```

### کامنت سنجاق‌شده
```
{PIN}
```

## شورت‌ها (۵ تا، از هر فصل یکی، ۹:۱۶)
{shorts}

## اینستاگرام

ویدیو ۱۶:۹ و {mm(DUR)} است و همین فایل اصلی را اول آپلود کن. اگر اینستاگرام نپذیرفت، {fa(NP)} قسمت زیر سه دقیقه در همان اندازه آماده است (`out/L3_lessons12-16_instagram_part1..{NP}_1920x1080.mp4`).

### کپشن (ویدیوی کامل)
```
قسمت آخر سطح ۳ 🎯 پنج درس در یک ویدیو:

۱) ورود دوباره یا انتقام؟ ۵ شرط
۲) مدیریت معامله: ۴ لحظه تصمیم
۳) مرور هفتگی ژورنال با ۵ سؤال
۴) پراپ‌فرم و روانشناسی پول واقعی
۵) روال کامل هفتگی یک معامله‌گر

کدام فصل برایت مهم‌تر بود؟ 👇

فقط آموزشی؛ توصیه‌ی سرمایه‌گذاری نیست. سود تضمینی وجود ندارد.
Bakartech | @kamalhaqjo

{HT}
```

### کپشن {fa(NP)} قسمت (اگر ویدیوی کامل آپلود نشد)
""" + "\n".join(part_line(k + 1, a, b) for k, (a, b) in enumerate(zip(cuts, cuts[1:]))) + f"""

### استوری (۳ فریم، بعد از انتشار)
```
۱) قسمت آخر سطح ۳ منتشر شد 🎯 پنج درس در یک ویدیو
۲) سخت‌ترین بخش برای تو کدام است؟  (استیکر نظرسنجی: «ورود دوباره» / «مدیریت معامله» / «مرور هفتگی» / «پول واقعی»)
۳) روال کامل هفتگی، در یوتیوب 👆  (استیکر لینک)
```

## تیک‌تاک
```
قسمت آخر سطح ۳ 🎯
- بعد از استاپ: ورود دوباره فقط با ۵ شرط، نه از سر انتقام
- در معامله: ۴ لحظه تصمیم را از قبل بنویس
- هر شنبه: ۱ ساعت مرور و یک قانون برای هفته بعد
- آزمون پراپ: ریسک ۰٫۵٪

فقط آموزشی؛ توصیه‌ی سرمایه‌گذاری نیست.
Bakartech | @kamalhaqjo

{HT}
```

## تلگرام (t.me/kamalhaqjo)
```
🎯 قسمت آخر سطح ۳: درس ۱۲ تا ۱۶ در یک ویدیو

- ورود دوباره یا انتقام؟ ۵ شرط
- مدیریت معامله لحظه به لحظه: ۴ لحظه تصمیم
- مرور هفتگی ژورنال با ۵ سؤال
- پراپ‌فرم و روانشناسی پول واقعی
- روال کامل هفتگی: شنبه مرور و پلن، یکشنبه استراحت، دوشنبه تا جمعه اجرا

تماشا در یوتیوب: [لینک ویدیو]
Bakartech | @kamalhaqjo
```

## یادداشت ساخت
- ۱۲۶ شات در ۵ فصل، با کارت «فصل N از ۵» بین فصل‌ها؛ نوار مراحل بالای صفحه برای ۵ شرط، ۴ لحظه، ۵ سؤال و ۵ قانون.
- چارت‌ها با برچسب «مثال فرضی»؛ عددهای طلا و داو جونز فقط مثال‌اند. شرکت‌های تأمین سرمایه بدون نام برند.
- پایان ثابت: کانال و لایک و زنگ و فالو اینستاگرام ← کامنت ← هوک ادامه ← پنل معرفی.
"""
open(L("PUBLISH.md"), "w", encoding="utf-8").write(md)
assert len(TITLE) <= 100 and all(len(a) <= 100 for a in ALT), [len(TITLE)] + [len(a) for a in ALT]
assert len(DESC.encode("utf-8")) <= 5000, len(DESC.encode("utf-8"))
assert len(TAGS) <= 500, len(TAGS)
print("PUBLISH.md", "(draft timing)" if DRAFT else "", len(TITLE), "title chars,", len(DESC.encode("utf-8")), "description bytes,", len(TAGS), "tag chars,", NP, "Instagram parts")
