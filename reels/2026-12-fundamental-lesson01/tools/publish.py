#!/usr/bin/env python3
"""Writes PUBLISH.md for the fundamental analysis course, lesson 1 («فاندامنتال چیست»), by the standing rule reels/SOCIAL_SPLIT.md:
YouTube gets the full 16:9 video (private with publishAt 2026-12-19 11:00 UTC = 14:00 Mecca, input/BUILD.md), Instagram and TikTok
get only the four vertical clips (clips/clips.json, captions in clips/captions.json), one a day at 17:00 UTC = 20:00 Mecca from the
YouTube day (19-22 Dec). Also the YouTube title (and two alternatives), the description with the real chapter times from
remotion/src/shots.json, tags, the pinned comment, the stories and the Telegram text. Every text carries «آموزش سود را تضمین نمی‌کند».
The description and publishAt also go into input/youtube.json. Checks YouTube's limits (title 100 characters, description 5000 bytes,
tags 500 characters).
usage: publish.py"""
import datetime as dt, json, os
HERE = os.path.dirname(os.path.abspath(__file__)); L = lambda *a: os.path.join(HERE, "..", *a)
d = json.load(open(L("remotion", "src", "shots.json"), encoding="utf-8")); F = {s["id"]: s["from"] for s in d["shots"]}; DUR = d["duration"]
mm = lambda t: f"{int(t // 60)}:{int(t % 60):02d}"
fa = lambda n: str(n).translate(str.maketrans("0123456789", "۰۱۲۳۴۵۶۷۸۹"))
WARN = "⚠️ فقط آموزشی است و پیشنهاد معامله نیست؛ آموزش سود را تضمین نمی‌کند."
UTC = dt.timezone.utc
YT_AT = dt.datetime(2026, 12, 19, 11, 0, tzinfo=UTC)
CLIP_AT = [dt.datetime(2026, 12, 19 + k, 17, 0, tzinfo=UTC) for k in range(4)]
iso = lambda t: t.strftime("%Y-%m-%dT%H:%M:%SZ"); mecca = lambda t: (t + dt.timedelta(hours=3)).strftime("%Y-%m-%d %H:%M")

CH = [(0, "چارت درست بود، پس چرا ضرر؟"), (F["F03"], "شروع دورهٔ تحلیل فاندامنتال"), (F["F06"], "سه سؤال این درس"),
      (F["F07"], "فاندامنتال چیست؟ تعریف ساده"), (F["F09"], "مثال نانوایی: قیمت از خبر حرکت می‌کند"),
      (F["F12"], "تکنیکال و فاندامنتال دشمن نیستند"), (F["F13"], "چرا مهم است؟ دلیل اول: طلا، داو جونز و دلار"),
      (F["F16"], "دلیل دوم: خبرها در سشن نیویورک (مکه، تهران، کابل)"), (F["F18"], "دلیل سوم: حفاظت از سرمایه"),
      (F["F22"], "این دوره چطور است؟ نقشهٔ ۱۲ درس"), (F["F25"], "دو اشتباه رایج"), (F["F29"], "تمرین این درس"),
      (F["F31"], "خلاصهٔ درس"), (F["F32"], "درس بعد: دلار آمریکا")]
assert all(b[0] - a[0] >= 10 for a, b in zip(CH, CH[1:])), "YouTube chapters must be at least 10 s"
chapters = "\n".join(f"{mm(t)} {n}" for t, n in CH)
YT = json.load(open(L("input", "youtube.json"), encoding="utf-8"))
# the title in youtube.json is 107 characters, over YouTube's 100: the question and the course name stay, «و چرا تریدر طلا باید بداند» goes to the alternatives
TITLE = "چارت درست بود، پس چرا ضرر کردم؟ فاندامنتال چیست؟ | دورهٔ تحلیل فاندامنتال – درس ۱"
ALT = ["فاندامنتال چیست و چرا تریدر طلا باید بداند؟ | دورهٔ تحلیل فاندامنتال – درس ۱",
       "یک خبر معامله‌ام را بست! تحلیل فاندامنتال برای تریدر طلا و داو جونز (درس ۱)"]
DESC = YT.get("description_template", YT["description"]).replace("{CHAPTERS}", chapters)
assert "آموزش سود را تضمین نمی‌کند" in DESC and "{CHAPTERS}" not in DESC
TAGS = ", ".join(YT["tags"])
PIN = """✅ درس ۱ فاندامنتال در یک نگاه:
۱) تکنیکال می‌گوید کجا و کی؛ فاندامنتال می‌گوید چرا و کی احتیاط.
۲) طلا و داو جونز هر دو به دلار و اقتصاد آمریکا وصل‌اند.
۳) خبرهای مهم ساعت ۸:۳۰ نیویورک: زمستان ۱۶:۳۰ مکه، ۱۷:۰۰ تهران، ۱۸:۰۰ کابل (تابستان یک ساعت زودتر).
۴) فاندامنتال اول برای محافظت است، بعد برای فرصت.

👇 تمرین: خبرهای مهم دلار این هفته را پیدا کن، ساعتشان را به وقت شهر خودت بنویس و حرکت طلا در ۱۵ دقیقهٔ بعد را ثبت کن. نتیجه را همین‌جا بنویس."""
YT["description_template"] = YT.get("description_template", YT["description"])
YT["title_youtube"] = TITLE; YT["description"] = DESC; YT["publishAt"] = iso(YT_AT)
json.dump(YT, open(L("input", "youtube.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)

spec = json.load(open(L("clips", "clips.json"), encoding="utf-8"))
caps = json.load(open(L("clips", "captions.json"), encoding="utf-8")) if os.path.exists(L("clips", "captions.json")) else []
built = json.load(open(L("clips", "built.json"), encoding="utf-8")) if os.path.exists(L("clips", "built.json")) else {}
HT = " ".join(spec["hashtags"])
def tt(c):   # TikTok: the hook as the post title, a short caption
    return f"""```
{c['hook']} 🎯 قسمت {fa(c['n'])} از {fa(len(spec['clips']))} · {spec['series']}
ویدیوی کامل در یوتیوب: Kamalhaqjo (لینک در بیو) · فالو کن برای قسمت بعد 👍
{WARN}
{HT} @kamalhaqjo
```"""
rows = "\n".join(f"| {fa(c['n'])} | {c['hook']} | {mm(built.get(str(c['n']), {}).get('total_s', 0))} | `{built.get(str(c['n']), {}).get('file', '')}` | {mecca(CLIP_AT[c['n'] - 1])} |" for c in caps)
UPLOADED = ""
if os.path.exists(L("out", "uploaded.json")):
    U = json.load(open(L("out", "uploaded.json"), encoding="utf-8"))
    ts = lambda z: mecca(dt.datetime.fromisoformat(z.replace("Z", "+00:00")))
    r = [f"| یوتیوب، ویدیوی کامل (private تا زمان انتشار) | {U['youtube'].get('url') or 'زمان‌بندی‌شده'} | {ts(U['youtube']['publishAt'])} |"]
    r += [f"| اینستاگرام، کلیپ {fa(x['n'])} (vidIQ) | زمان‌بندی‌شده | {ts(x['at'])} |" for x in U.get("instagram", [])]
    r += [f"| تیک‌تاک، کلیپ {fa(x['n'])} (Metricool) | زمان‌بندی‌شده | {ts(x['at'])} |" for x in U.get("tiktok", [])]
    UPLOADED = "\n### منتشرشده\n\n| کجا | لینک | زمان (مکه) |\n|---|---|---|\n" + "\n".join(r) + "\n"

md = f"""# تحلیل فاندامنتال – درس ۱: فاندامنتال چیست – متن‌های انتشار (یوتیوب، اینستاگرام، تیک‌تاک، تلگرام)

ویدیو: `out/Fundamental_L1_youtube.mp4` (1920x1080، ۱۶:۹، {mm(DUR)})، با Remotion و همان انیمیشن، موزیک، افکت‌های Davino و لوگوی دورهٔ اسمارت مانی (سرمه‌ای #081525، پنل #10243B، طلایی #EFC76C، آبی #63BEEF؛ هدر «فاندامنتال | درس ۱»).
صدا: ۴ بخش ElevenLabs با همان صدا و تنظیم اسمارت مانی، با ۰٫۶ ثانیه سکوت (`input/voice.mp3`)؛ در نسخهٔ ویدیو «از آکادمی بکرتک» بریده شده است.
کاور یوتیوب: `out/thumbnail.jpg` (1280x720، عکس در دایرهٔ طلایی) · کاور عمودی: `out/cover_vertical_1080x1920.jpg` · زیرنویس: `out/subtitles.srt` و `out/subtitles.vtt` · استوری‌بورد: `DIRECTOR.md`.
قانون انتشار (`reels/SOCIAL_SPLIT.md`): یوتیوب ویدیوی کامل؛ اینستاگرام و تیک‌تاک فقط ۴ کلیپ عمودی، هرگز ویدیوی کامل.

## زمان انتشار (به وقت مکه)

| پلتفرم | زمان | UTC |
|---|---|---|
| یوتیوب (private با زمان‌بندی، ساعت ۲ بعدازظهر مکه) | {mecca(YT_AT)} | {iso(YT_AT)} |
| اینستاگرام و تیک‌تاک، ۴ کلیپ عمودی، روزی یکی، هم‌زمان | {mecca(CLIP_AT[0])} تا {mecca(CLIP_AT[-1])} | {iso(CLIP_AT[0])} … |
{UPLOADED}
## یوتیوب

پلی‌لیست تازه: «آموزش تحلیل فاندامنتال». زیرنویس: `out/subtitles.srt` (فارسی).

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

## کلیپ‌های عمودی اینستاگرام و تیک‌تاک (1080x1920)

هر کلیپ: کاور اول (عکس در دایرهٔ طلایی + هوک)، عنوان هوک طلایی، ویدیوی ۱۶:۹ وسط، زیرنویس بزرگ کلمه‌به‌کلمه، لوگوی @kamalhaqjo، «قسمت N از ۴»، و کارت پایانی ۳ ثانیه‌ای «ویدیوی کامل در یوتیوب: Kamalhaqjo» + «فالو کن برای قسمت بعد». کاور جدای هر کلیپ: `out/clips/Fund_L1_clipNN_cover.jpg`.
کلیپ ۳ و ۴ با بازهٔ BUILD.md زیر ۴۵ ثانیه می‌شدند؛ طبق SOCIAL_SPLIT جملهٔ بعدیِ هم‌موضوع اضافه شد (۳: وعدهٔ دوره، ۴: تمرین درس).

| # | هوک | طول | فایل | انتشار (مکه) |
|---|---|---|---|---|
{rows}

""" + "\n\n".join(f"### اینستاگرام، قسمت {fa(c['n'])} از {fa(len(caps))}\n```\n{c['caption']}\n```" for c in caps) + "\n\n" + \
    "\n\n".join(f"### تیک‌تاک، قسمت {fa(c['n'])} از {fa(len(caps))}\n{tt(c)}" for c in caps) + f"""

### استوری (۳ فریم، روز انتشار یوتیوب)
```
۱) دورهٔ تازه شروع شد: آموزش تحلیل فاندامنتال 📰 درس ۱
۲) تا حالا یک خبر معامله‌ات را بسته؟  (استیکر نظرسنجی: «آره، چند بار» / «نه هنوز»)
۳) درس ۱ در یوتیوب 👆  (استیکر لینک: youtube.com/@Kamalhaqjo)
```

## تلگرام (t.me/kamalhaqjo)
```
📰 دورهٔ تازه: آموزش تحلیل فاندامنتال — درس ۱: فاندامنتال چیست؟

چارتت کامل بود، اما یک خبر در چند ثانیه معامله‌ات را بست. در درس اول:
- فاندامنتال چیست و چه فرقی با تکنیکال دارد
- چرا طلا و داو جونز هر دو به دلار و اقتصاد آمریکا وصل‌اند
- ساعت خبرهای مهم به وقت مکه، تهران و کابل
- فاندامنتال اول برای محافظت است، بعد برای فرصت
- نقشهٔ ۱۲ درس دوره و دو اشتباه رایج

تماشا در یوتیوب: youtube.com/@Kamalhaqjo
{WARN}
Bakartech | @kamalhaqjo
```

## یادداشت ساخت
- {fa(len(d['shots']))} شات؛ زمان هر شات با Whisper به کلمهٔ گوینده قفل است (`DIRECTOR.md`).
- چارت‌ها {fa(round(100 * sum(s['to'] - s['from'] for s in d['shots'] if s['type'] == 'chart') / DUR))}٪ زمان، همه با برچسب «مثال فرضی» و هشدار؛ عددها فقط مثال‌اند.
- پایان: دعوت به لایک و فالو، بعد عکس کمال در دایرهٔ طلایی.
"""
open(L("PUBLISH.md"), "w", encoding="utf-8").write(md)
assert len(TITLE) <= 100 and all(len(a) <= 100 for a in ALT), [len(TITLE)] + [len(a) for a in ALT]
assert len(DESC.encode("utf-8")) <= 5000, len(DESC.encode("utf-8"))
assert len(TAGS) <= 500, len(TAGS)
print("PUBLISH.md", len(TITLE), "title chars,", len(DESC.encode("utf-8")), "description bytes,", len(TAGS), "tag chars,", len(caps), "clips; YouTube", iso(YT_AT))
