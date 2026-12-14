#!/usr/bin/env python3
"""Writes PUBLISH.md for level 3, lessons 12 to 16 in one video (the last part of level 3): the YouTube title, description (with the chapter
times from remotion/src/shots.json), tags and pinned comment; the five chapter posts for Instagram and TikTok («سطح ۳ قسمت آخر – فصل N از ۵»,
the same cuts as tools/finish.sh); the Shorts; the stories and the Telegram text; and the publish times (YouTube private, publishAt the day after
the run at 20:00 Mecca time; Instagram and TikTok the same evening after YouTube; Shorts daily at 08:30 UTC from the next day). Once the timing is
real (shots.json not marked draft) the description, with its chapters, and publishAt also go into input/youtube.json. Every text carries the
warning «آموزش سود را تضمین نمی‌کند». Checks YouTube's limits (title 100 characters, description 5000 bytes, tags 500 characters).
usage: publish.py [--day YYYY-MM-DD | --yt-at 2026-12-14T19:00:00Z]   (--day: the YouTube publish day at 20:00 Mecca, default tomorrow; --yt-at: an exact time)"""
import datetime as dt, json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); L = lambda *a: os.path.join(HERE, "..", *a)
d = json.load(open(L("remotion", "src", "shots.json"), encoding="utf-8")); S = d["shots"]; F = {s["id"]: s["from"] for s in S}; DUR = d["duration"]; DRAFT = d.get("draft")
mm = lambda t: f"{int(t // 60)}:{int(t % 60):02d}"
fa = lambda n: str(n).translate(str.maketrans("0123456789", "۰۱۲۳۴۵۶۷۸۹"))
WARN = "⚠️ فقط آموزشی است و توصیه‌ی مالی نیست؛ آموزش سود را تضمین نمی‌کند."
# publish times: YouTube at 20:00 Mecca (UTC+3) = 17:00 UTC on the publish day
day = dt.date.fromisoformat(sys.argv[sys.argv.index("--day") + 1]) if "--day" in sys.argv else dt.date.today() + dt.timedelta(days=1)
at = lambda h, m=0, dd=0: dt.datetime(day.year, day.month, day.day, h, m, tzinfo=dt.timezone.utc) + dt.timedelta(days=dd)
iso = lambda t: t.strftime("%Y-%m-%dT%H:%M:%SZ"); mecca = lambda t: (t + dt.timedelta(hours=3)).strftime("%Y-%m-%d %H:%M")
YT_AT = at(17)
if "--yt-at" in sys.argv:   # the real YouTube time (e.g. the owner asked to publish the same day): Instagram, TikTok and the Shorts follow it
    YT_AT = dt.datetime.fromisoformat(sys.argv[sys.argv.index("--yt-at") + 1].replace("Z", "+00:00")); day = YT_AT.date()
IG_AT = [YT_AT + dt.timedelta(minutes=30 + 30 * k) for k in range(5)]; TT_AT = [YT_AT + dt.timedelta(minutes=45 + 30 * k) for k in range(5)]
SH_AT = [at(8, 30, k + 1) for k in range(5)]

CH = [(0, "شروع: ۵ درس آخر سطح ۳ در یک ویدیو"),
      (F["P005"], "فصل ۱: ورود دوباره یا انتقام؟ (۵ شرط)"), (F["P017"], "نشانه‌های معامله انتقامی"), (F["P020"], "مثال طلا: ورود دوباره درست"),
      (F["P033"], "فصل ۲: مدیریت معامله لحظه به لحظه (۴ لحظه)"), (F["P052"], "مثال داو جونز: یک معامله، ۴ لحظه"),
      (F["P058"], "فصل ۳: مرور هفتگی ژورنال (۵ سؤال)"), (F["P077"], "نمونه یک مرور هفتگی"),
      (F["P083"], "فصل ۴: پراپ‌فرم و روانشناسی پول واقعی"), (F["P090"], "۵ قانون برای آزمون"), (F["P095"], "حساب آزمایشی در برابر پول واقعی"),
      (F["P103"], "فصل ۵: جمع‌بندی سطح ۳ و روال هفتگی"), (F["P109"], "روال کامل هفته: شنبه تا جمعه"), (F["P115"], "قانون‌های همیشگی"), (F["P121"], "خلاصه و پایان")]
chapters = "\n".join(f"{mm(t)} {n}" for t, n in CH)
YT = json.load(open(L("input", "youtube.json"), encoding="utf-8"))
TITLE = YT["title"]
URL = YT.get("video_url") or "[لینک ویدیو]"   # the YouTube link once the video is uploaded (input/youtube.json video_url)
ALT = ["ورود دوباره، مدیریت معامله، مرور هفتگی، پراپ‌فرم و روال هفتگی | قسمت آخر سطح ۳", "روال کامل هفتگی یک معامله‌گر: ۵ درس آخر سطح ۳ در یک ویدیو | Bakartech"]
DESC = re.sub(r"⏱️ فصل‌ها:\n.*?\n\n", lambda m: f"⏱️ فصل‌ها:\n{chapters}\n\n", YT["description"], count=1, flags=re.S)
DESC = re.sub(r"⚠️[^\n]*", "⚠️ این ویدیو فقط آموزشی است و توصیه مالی نیست. معامله در بازارهای مالی ریسک دارد و آموزش سود را تضمین نمی‌کند.", DESC, count=1)
assert "آموزش سود را تضمین نمی‌کند" in DESC
TAGS = ", ".join(YT["tags"] + ["ورود دوباره بعد از استاپ", "مرور هفتگی", "حساب پراپ", "روال هفتگی ترید", "Bakartech"])
# what actually went out (out/uploaded.json, written after the uploads): the links, so this file is the one place to look
UPLOADED = ""; IG_NOTE = "هر نیم ساعت یکی"
if os.path.exists(L("out", "uploaded.json")):
    U = json.load(open(L("out", "uploaded.json"), encoding="utf-8"))
    def ts(z): return mecca(dt.datetime.fromisoformat(z.replace("Z", "+00:00")))
    rows = [f"| یوتیوب، ویدیوی کامل | {U['youtube']['url']} | {ts(U['youtube']['publishAt'])} |"]
    rows += [f"| تیک‌تاک، فصل {fa(t['part'])} از ۵ (Metricool) | {t.get('url') or 'فایل: ' + t['media']} | {ts(t['at'])} |" for t in U["tiktok"]]
    rows += [f"| یوتیوب، شورت {fa(s['n'])} | {s['url']} | {ts(s['publishAt'])} |" for s in U["shorts"]]
    rows += [f"| تیک‌تاک، شورت {fa(t['n'])} (Metricool) | فایل: {t['media']} | {ts(t['at'])} |" for t in U.get("tiktok_shorts", [])]
    rows += ["| اینستاگرام | به vidIQ و Metricool وصل نیست؛ فایل‌ها و کپشن‌ها پایین همین صفحه آماده‌اند | - |"] if not U.get("instagram") else []
    if U.get("instagram"):   # the Reels as they really went out (vidIQ spaces them: chapter 1 the same night, then one a day)
        IG_AT = [dt.datetime.fromisoformat(i["at"].replace("Z", "+00:00")) for i in U["instagram"]]
        IG_NOTE = "فصل ۱ همان شب، بقیه روزی یکی"
        rows += [f"| اینستاگرام، فصل {fa(i['part'])} از ۵ (vidIQ) | {i.get('url') or 'زمان‌بندی‌شده'} | {ts(i['at'])} |" for i in U["instagram"]]
    UPLOADED = "\n### منتشرشده\n\n| کجا | لینک | زمان (مکه) |\n|---|---|---|\n" + "\n".join(rows) + "\n"
HT = "#آموزش_ترید #مدیریت_معامله #روانشناسی_ترید #پراپ_فرم #کمال_حقجو"
PIN = """✅ قسمت آخر سطح ۳ در یک نگاه:
۱) ورود دوباره فقط با ۵ شرط (سناریو معتبر · ساختار جدید · چک‌لیست از اول · داخل پنجره · حداکثر ۲ تلاش)؛ بقیه‌اش انتقام است.
۲) ۴ لحظه تصمیم: کمی ضرر ← هیچ کاری · ۱R ← حد ضرر روی ورود · ناحیه مهم ← بخشی ببند · نشانه خروج ← زودتر بیرون.
۳) هر شنبه ۱ ساعت مرور با ۵ سؤال و یک قانون برای هفته بعد.
۴) در آزمون پراپ: ریسک ۰٫۵٪ و حد روزانه خودت کمتر از حد شرکت.
۵) شنبه مرور و پلن · یکشنبه استراحت · دوشنبه تا جمعه آماده‌سازی، اجرا، ژورنال.

👇 کدام فصل برایت مهم‌تر بود؟ و چه سؤالی داری؟"""
if not DRAFT:                       # the real chapter times and the schedule go into input/youtube.json (BUILD.md step 5)
    YT["description"] = DESC; YT["publishAt"] = iso(YT_AT)
    json.dump(YT, open(L("input", "youtube.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=2)

# the five chapter posts (Instagram and TikTok): the cuts of tools/finish.sh
B = [0, F["P033"], F["P058"], F["P083"], F["P103"], DUR]
CP = [  # hook line, summary
 ("حد ضررت خورد و دو دقیقه بعد قیمت همان جهتی رفت که گفته بودی… حالا چه می‌کنی؟",
  "ورود دوباره یا انتقام؟ ورود دوباره‌ی برنامه‌ریزی‌شده ۵ شرط دارد: سناریو هنوز معتبر، ساختار جدید، چک‌لیست از اول، داخل پنجره زمانی و حداکثر ۲ تلاش. بقیه‌اش معامله انتقامی است؛ با یک مثال طلا."),
 ("سخت‌ترین قسمت معامله، بعد از ورود شروع می‌شود.",
  "مدیریت معامله لحظه به لحظه با ۴ لحظه تصمیم: کمی ضرر ← هیچ کاری، ۱R ← حد ضرر روی ورود، ناحیه مهم ← بخشی را ببند، نشانه خروج ← زودتر بیرون؛ با یک مثال داو جونز."),
 ("ژورنالی که هیچ‌وقت دوباره خوانده نشود، فقط نصف کار است.",
  "مرور هفتگی ژورنال: هر شنبه ۱ ساعت با ۵ سؤال؛ عددها بر حسب R، درصد معامله‌های طبق پلن، درستی پلن، اشتباه تکراری و یک قانون برای هفته بعد. یک چیز در هفته = ۵۲ بهبود در سال."),
 ("بیشتر کسانی که در آزمون پراپ رد می‌شوند، تحلیلشان بد نبود؛ ریسکشان بد بود.",
  "شرکت‌های تأمین سرمایه چطور کار می‌کنند، ۵ قانون برای آزمون (ریسک ۰٫۵٪، حد روزانه خودت، زمان را فراموش کن، فقط سیستم تست‌شده، شرایط را کامل بخوان) و چرا ضرر با پول واقعی بیشتر درد دارد."),
 ("همه‌ی سطح ۳، روی یک برگه که هر هفته از آن استفاده می‌کنی.",
  "جمع‌بندی سطح ۳ و روال کامل هفتگی: شنبه مرور و پلن هفتگی، یکشنبه استراحت، دوشنبه تا جمعه آماده‌سازی، اجرا در پنجره‌ها و ژورنال؛ و قانون‌هایی که هیچ روزی عوض نمی‌شوند."),
]
def ig(k):
    h, s = CP[k]
    return f"""```
{h}
🎯 سطح ۳ قسمت آخر – فصل {fa(k + 1)} از ۵

{s}

▶️ لینک ویدیوی کامل در یوتیوب (لینک در بیو)
❤️ اگر مفید بود لایک کن و برای فصل بعد @kamalhaqjo را فالو کن.

{WARN}
{HT}
@kamalhaqjo
```"""
def tt(k):
    h, _ = CP[k]
    return f"""```
{h} 🎯 سطح ۳ قسمت آخر – فصل {fa(k + 1)} از ۵
ویدیوی کامل در یوتیوب، لینک در بیو. لایک و فالو 👍
{WARN}
#آموزش_ترید #ترید #روانشناسی_ترید #فارکس #کمال_حقجو @kamalhaqjo
```"""
FULL_IG = f"""```
قسمت آخر سطح ۳ 🎯 پنج درس در یک ویدیو.

۱) ورود دوباره یا انتقام؟ ۵ شرط
۲) مدیریت معامله: ۴ لحظه تصمیم
۳) مرور هفتگی ژورنال با ۵ سؤال
۴) پراپ‌فرم و روانشناسی پول واقعی
۵) روال کامل هفتگی یک معامله‌گر

▶️ لینک ویدیوی کامل در یوتیوب (لینک در بیو)
❤️ لایک کن و @kamalhaqjo را فالو کن.

{WARN}
{HT}
@kamalhaqjo
```"""
SH = [("معامله انتقامی؛ ۵ نشانه که باید دست نگه داری", "سطح ۳ · درس ۱۲"), ("هدف نخورده… اما وقت خروج است", "سطح ۳ · درس ۱۳"), ("یک چیز در هفته = ۵۲ بهبود در سال", "سطح ۳ · درس ۱۴"),
      ("چرا ضرر با پول واقعی بیشتر درد دارد؟", "سطح ۳ · درس ۱۵"), ("قانون‌هایی که هیچ روزی عوض نمی‌شوند", "سطح ۳ · درس ۱۶")]
shorts = "\n".join(f"- `out/L3_lessons12-16_short{k + 1}_1080x1920.mp4` · {b} · انتشار {mecca(SH_AT[k])} به وقت مکه\n```\n{t} 🎯\nویدیوی کامل سطح ۳ در یوتیوب: {URL}\n{WARN}\n#Shorts {HT}\n```" for k, (t, b) in enumerate(SH))
rows = "\n".join(f"| فصل {fa(k + 1)} | {mm(B[k + 1] - B[k])} | `out/L3_lessons12-16_chapter{k + 1}_1920x1080.mp4` | `../covers/2026-12-level3-lessons12-16-chapters/out/cover_chapter{k + 1}_1080x1920.png` | {mecca(IG_AT[k])} | {mecca(TT_AT[k])} |" for k in range(5))
md = f"""# سطح ۳، درس ۱۲ تا ۱۶ در یک ویدیو (قسمت آخر سطح ۳) - متن‌های انتشار (یوتیوب، اینستاگرام، تیک‌تاک، تلگرام)

ویدیو: `out/L3_lessons12-16_youtube.mp4` (1920x1080، ۱۶:۹، {mm(DUR)}). با Remotion به سبک درس‌های ۱ تا ۱۱ سطح ۳ (همان موزیک، افکت‌ها و واترمارک @kamalhaqjo)؛ رنگ استاندارد (yuv420p، BT.709، محدوده‌ی TV).
صدا: ۱۰ قسمت از History اکانت ElevenLabs (Adam - Deep English Story Voice، v3)، با ۰٫۶ ثانیه سکوت به هم وصل‌شده (`input/voice.mp3`)؛ در نسخه‌ی ویدیو «از آکادمیِ بکر تیک» بریده شده است.
تامنیل یوتیوب: `out/thumbnail.jpg` (1280x720) · کاور ریلز ویدیوی کامل: `../covers/2026-12-level3-lessons12-16-reels/out/cover_reels_1080x1920.png` · کاور فصل‌ها: `../covers/2026-12-level3-lessons12-16-chapters/out/cover_chapterN_1080x1920.png` · کاور شورت‌ها: `../covers/2026-12-level3-lessons12-16-shorts/out/cover_shortN_1080x1920.png`.
زیرنویس: `out/subtitles.srt` و `out/subtitles.vtt`. استوری‌بورد: `DIRECTOR.md`.{chr(10) + chr(10) + '> زمان‌ها هنوز از متن تخمین زده شده‌اند (صدا نرسیده)؛ بعد از ساخت با صدا دوباره ساخته می‌شوند.' if DRAFT else ''}

## زمان انتشار (به وقت مکه)

| پلتفرم | زمان | UTC |
|---|---|---|
| یوتیوب (private تا publishAt، حالا public) | {mecca(YT_AT)} | {iso(YT_AT)} |
| اینستاگرام، ۵ فصل | {mecca(IG_AT[0])} تا {mecca(IG_AT[-1])}، {IG_NOTE} | {iso(IG_AT[0])} … |
| تیک‌تاک، ۵ فصل | {mecca(TT_AT[0])} تا {mecca(TT_AT[-1])}، هر نیم ساعت یکی | {iso(TT_AT[0])} … |
| شورت‌های یوتیوب | روزی یکی، از {mecca(SH_AT[0])} | {iso(SH_AT[0])} … |
{UPLOADED}
## یوتیوب

پلی‌لیست: سطح ۳ (`{YT.get('playlist_id') or 'PLB7Nj3fp34GY'}`). زیرنویس: `out/subtitles.srt` (فارسی).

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

## اینستاگرام

ویدیوی کامل {mm(DUR)} است و از سقف ۱۵ دقیقه‌ی ریلز بیشتر است، پس به‌جای تیزر، ۵ فصل جدا با عنوان «سطح ۳ قسمت آخر – فصل N از ۵» و کاور خودش منتشر می‌شود (۱۶:۹، بدون تغییر در تصویر). سقف اینستاگرام ۱۰۰ مگابایت است، پس فصل ۱ و ۲ از `out/L3_lessons12-16_chapterN_ig_1920x1080.mp4` می‌روند (همان تصویر با بیت‌ریت کمتر). اگر جایی ویدیوی کامل پذیرفته شد، کاورش `cover_reels_1080x1920.png` و کپشنش این است:

{FULL_IG}

| فصل | طول | فایل | کاور | اینستاگرام | تیک‌تاک |
|---|---|---|---|---|---|
{rows}

""" + "\n\n".join(f"### فصل {fa(k + 1)} از ۵\n{ig(k)}" for k in range(5)) + f"""

### استوری (۳ فریم، بعد از انتشار)
```
۱) قسمت آخر سطح ۳ منتشر شد 🎯 پنج درس در یک ویدیو
۲) سخت‌ترین بخش برای تو کدام است؟  (استیکر نظرسنجی: «ورود دوباره» / «مدیریت معامله» / «مرور هفتگی» / «پول واقعی»)
۳) روال کامل هفتگی، در یوتیوب 👆  (استیکر لینک)
```

## تیک‌تاک

ویدیوی کامل از سقف ۱۰ دقیقه‌ی آپلود بیشتر است، پس همان ۵ فصل با کاور عمودی هر فصل.

""" + "\n\n".join(f"### فصل {fa(k + 1)} از ۵\n{tt(k)}" for k in range(5)) + f"""

## شورت‌ها (۵ تا، از هر فصل یکی، ۹:۱۶)
{shorts}

## تلگرام (t.me/kamalhaqjo)
```
🎯 قسمت آخر سطح ۳: درس ۱۲ تا ۱۶ در یک ویدیو

- ورود دوباره یا انتقام؟ ۵ شرط
- مدیریت معامله لحظه به لحظه: ۴ لحظه تصمیم
- مرور هفتگی ژورنال با ۵ سؤال
- پراپ‌فرم و روانشناسی پول واقعی
- روال کامل هفتگی: شنبه مرور و پلن، یکشنبه استراحت، دوشنبه تا جمعه اجرا

تماشا در یوتیوب: {URL}
{WARN}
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
assert md.count("آموزش سود را تضمین نمی‌کند") >= 1 + 1 + 5 + 5 + 5 + 1
print("PUBLISH.md", "(draft timing)" if DRAFT else "", len(TITLE), "title chars,", len(DESC.encode("utf-8")), "description bytes,", len(TAGS), "tag chars; YouTube", iso(YT_AT))
