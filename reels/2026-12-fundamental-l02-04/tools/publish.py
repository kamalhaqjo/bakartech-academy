#!/usr/bin/env python3
"""Writes PUBLISH.md for the fundamental analysis course, lessons 2 to 4 (news types, weekly news analysis, news-day routine) as one
video, by the standing rule reels/SOCIAL_SPLIT.md: YouTube gets the full 16:9 video (private with publishAt, 14:00 Mecca), Instagram
and TikTok get only the eight vertical clips (clips/clips.json, captions in clips/captions.json), one a day from the YouTube day.
The 20:00 Mecca slot (17:00 UTC) already carries the Level 3 and Smart Money clips every day up to 15 Jan, so this series takes a
second daily slot at 17:00 Mecca (14:00 UTC). Also the YouTube title (and two alternatives), the description with the real chapter
times from remotion/src/shots.json, tags, the pinned comment, the stories and the Telegram text. Every text carries
«آموزش سود را تضمین نمی‌کند». The description and publishAt also go into input/youtube.json. Checks YouTube's limits.
usage: publish.py [YYYY-MM-DD]   (the YouTube day; default 2026-12-24)"""
import datetime as dt, json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); L = lambda *a: os.path.join(HERE, "..", *a)
d = json.load(open(L("remotion", "src", "shots.json"), encoding="utf-8")); F = {s["id"]: s["from"] for s in d["shots"]}; DUR = d["duration"]
mm = lambda t: f"{int(t // 60)}:{int(t % 60):02d}"
fa = lambda n: str(n).translate(str.maketrans("0123456789", "۰۱۲۳۴۵۶۷۸۹"))
WARN = "⚠️ فقط آموزشی است و پیشنهاد معامله نیست؛ آموزش سود را تضمین نمی‌کند."
UTC = dt.timezone.utc
DAY = dt.date.fromisoformat(sys.argv[1] if len(sys.argv) > 1 else "2026-12-24")
YT_AT = dt.datetime(DAY.year, DAY.month, DAY.day, 11, 0, tzinfo=UTC)
iso = lambda t: t.strftime("%Y-%m-%dT%H:%M:%SZ"); mecca = lambda t: (t + dt.timedelta(hours=3)).strftime("%Y-%m-%d %H:%M")

CH = [(0, "کدام خبر طلا را تکان می‌دهد؟"), (F["H03"], "معرفی درس ۲ تا ۴"), (F["L2"], "درس ۲: انواع خبرهای اقتصادی"),
      (F["G1"], "هشت گروه خبر؛ پادشاه: نرخ بهره"), (F["S1"], "درجهٔ اهمیت و چهار خبر سه‌ستاره"),
      (F["R1"], "قبلی، پیش‌بینی، واقعی: غافلگیری"), (F["D1"], "اثر معمول روی دلار، طلا و داو جونز"), (F["SUM2"], "خلاصهٔ درس ۲"),
      (F["L3"], "درس ۳: تحلیل خبرهای هفته"), (F["W3"], "ساعت خبرها به وقت کابل، مکه و تهران"),
      (F["W5"], "جدول پنج‌ستونه و رنگ روزها"), (F["W7"], "داستان هفته + مثال فرضی"), (F["W12"], "تعطیلات و خبرهای بدون ساعت"),
      (F["L4"], "درس ۴: روال روز خبر"), (F["Z1"], "قبل، لحظهٔ خبر، بعد از خبر"), (F["RD"], "روز تصمیم نرخ بهره و سخنرانی‌ها"),
      (F["M0"], "دو اشتباه رایج در روز خبر"), (F["J1"], "ژورنال خبر"), (F["P1"], "تمرین این ویدیو"), (F["SUM"], "خلاصه در پنج جمله"),
      (F["NX"], "درس بعد: دلار آمریکا")]
assert all(b[0] - a[0] >= 10 for a, b in zip(CH, CH[1:])), "YouTube chapters must be at least 10 s"
chapters = "\n".join(f"{mm(t)} {n}" for t, n in CH)
YT = json.load(open(L("input", "youtube.json"), encoding="utf-8"))
# the title in youtube.json runs over YouTube's 100 characters: the question and the three topics stay, the course name is shortened
TITLE = "کدام خبر طلا را تکان می‌دهد؟ انواع خبرها، تحلیل هفته و روز خبر | فاندامنتال – درس ۲ تا ۴"
ALT = ["انواع خبرهای اقتصادی، تحلیل هفتگی و روال روز خبر | دورهٔ تحلیل فاندامنتال – درس ۲ تا ۴",
       "بازار به عدد واکنش نشان نمی‌دهد! خبرهای اقتصادی برای تریدر طلا (فاندامنتال ۲ تا ۴)"]
DESC = YT.get("description_template", YT["description"]).replace("{CHAPTERS}", chapters)
assert "آموزش سود را تضمین نمی‌کند" in DESC and "{CHAPTERS}" not in DESC
TAGS = ", ".join(YT["tags"])
PIN = """✅ درس ۲ تا ۴ فاندامنتال در یک نگاه:
۱) هشت گروه خبر داریم و پادشاهشان نرخ بهره است.
۲) چهار خبر سه‌ستاره: تصمیم نرخ بهره، تورم مصرف‌کننده، اشتغال غیرکشاورزی، تورم هزینه‌های مصرفی.
۳) بازار به غافلگیری واکنش نشان می‌دهد، نه به عدد. خبر قوی معمولاً: دلار بالا، طلا پایین.
۴) هر هفته: فیلتر آمریکا، ساعت محلی، جدول پنج‌ستونه، رنگ روزها، داستان هفته.
۵) روز خبر: قبل محافظت، لحظهٔ خبر تماشا، بعد فقط با تأیید ساختار.

👇 تمرین: جدول این هفته را بساز و برای هر خبر سه‌ستاره دو سناریو بنویس (با حساب آزمایشی). نتیجه را همین‌جا بنویس."""
YT["description_template"] = YT.get("description_template", YT["description"])
YT["title_youtube"] = TITLE; YT["description"] = DESC; YT["publishAt"] = iso(YT_AT)
json.dump(YT, open(L("input", "youtube.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)

spec = json.load(open(L("clips", "clips.json"), encoding="utf-8"))
caps = json.load(open(L("clips", "captions.json"), encoding="utf-8"))
built = json.load(open(L("clips", "built.json"), encoding="utf-8")) if os.path.exists(L("clips", "built.json")) else {}
CLIP_AT = [YT_AT.replace(hour=14) + dt.timedelta(days=k) for k in range(len(caps))]
HT = " ".join(spec["hashtags"])
def tt(c):   # TikTok: the hook as the post title, a short caption
    return f"""```
{c['hook']} 🎯 قسمت {fa(c['n'])} از {fa(len(caps))} · {spec['series']}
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

md = f"""# تحلیل فاندامنتال – درس ۲ تا ۴: انواع خبرها، تحلیل هفته، روال روز خبر – متن‌های انتشار

ویدیو: `out/Fundamental_L2-4_youtube.mp4` (1920x1080، ۱۶:۹، {mm(DUR)})، با Remotion به سبک دورهٔ پرایس اکشن سطح ۳ (زمینهٔ #0D1117، طلایی #D4AF37/#E8C96A، کارت‌های شیشه‌ای، لوگوی KH و نشان «فاندامنتال · درس ۲/۳/۴»)، موزیک بی‌ملودی و افکت‌های Davino.
صدا: ۸ بخش ElevenLabs با صدای دورهٔ پرایس اکشن (Adam، eleven_v3، فارسی)، با ۰٫۶ ثانیه سکوت (`input/voice.mp3`)؛ در نسخهٔ ویدیو «از آکادمی بکرتک» بریده شده است.
کاور یوتیوب: `out/thumbnail_1280x720.jpg` (پروژهٔ کاور: `reels/covers/2026-12-fundamental-l02-04-youtube`).
زیرنویس داخل خود ویدیو است؛ فایل زیرنویس جدا در یوتیوب، اینستاگرام و تیک‌تاک گذاشته نمی‌شود تا تکراری نشود.
قانون انتشار (`reels/SOCIAL_SPLIT.md`): یوتیوب ویدیوی کامل؛ اینستاگرام و تیک‌تاک فقط ۸ کلیپ عمودی، هرگز ویدیوی کامل.

## زمان انتشار (به وقت مکه)

| پلتفرم | زمان | UTC |
|---|---|---|
| یوتیوب (private با زمان‌بندی، ساعت ۲ بعدازظهر مکه) | {mecca(YT_AT)} | {iso(YT_AT)} |
| اینستاگرام و تیک‌تاک، ۸ کلیپ عمودی، روزی یکی، هم‌زمان | {mecca(CLIP_AT[0])} تا {mecca(CLIP_AT[-1])} | {iso(CLIP_AT[0])} … |

ساعت ۸ شب مکه تا ۱۵ ژانویه هر روز کلیپ‌های سطح ۳ و اسمارت مانی را دارد؛ این سری ساعت ۵ عصر مکه منتشر می‌شود.
{UPLOADED}
## یوتیوب

پلی‌لیست: «آموزش تحلیل فاندامنتال». زیرنویس جدا آپلود نمی‌شود (داخل ویدیو هست).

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

هر کلیپ: کاور اول (عکس در دایرهٔ طلایی + هوک)، عنوان هوک طلایی، ویدیوی ۱۶:۹ وسط، زیرنویس بزرگ کلمه‌به‌کلمه، لوگوی @kamalhaqjo، «قسمت N از ۸»، و ۳ ثانیه کارت پایانی («ویدیوی کامل در یوتیوب: Kamalhaqjo» + «فالو کن برای قسمت بعد»). برش فقط روی مرز جمله.
کلیپ ۲ (چهار خبر سه‌ستاره) ۳۱ ثانیه بود و با نکتهٔ روز تصمیم نرخ بهره از درس ۴ ادامه پیدا کرد؛ کلیپ ۵ و ۸ جملهٔ هم‌موضوع بعدی را گرفتند (۵: فیلتر تقویم، ۸: ژورنال خبر) تا بالای ۴۵ ثانیه باشند.

| # | هوک | طول | فایل | انتشار (مکه) |
|---|---|---|---|---|
{rows}

""" + "\n\n".join(f"### اینستاگرام، قسمت {fa(c['n'])} از {fa(len(caps))}\n```\n{c['caption']}\n```" for c in caps) + "\n\n" + \
    "\n\n".join(f"### تیک‌تاک، قسمت {fa(c['n'])} از {fa(len(caps))}\n{tt(c)}" for c in caps) + f"""

### استوری (۳ فریم، روز انتشار یوتیوب)
```
۱) درس ۲ تا ۴ فاندامنتال آمد 📰 کدام خبر طلا را تکان می‌دهد؟
۲) تا حالا وسط خبر وارد معامله شدی؟  (استیکر نظرسنجی: «آره، و ضرر کردم» / «نه، صبر می‌کنم»)
۳) ویدیوی کامل در یوتیوب 👆  (استیکر لینک: youtube.com/@Kamalhaqjo)
```

## تلگرام (t.me/kamalhaqjo)
```
📰 دورهٔ تحلیل فاندامنتال — درس ۲ تا ۴: کدام خبر طلا را تکان می‌دهد؟

هر هفته ده‌ها خبر اقتصادی منتشر می‌شود، اما فقط چند تا طلا را در چند ثانیه ده‌ها دلار جابه‌جا می‌کنند. در این ویدیو:
- هشت گروه خبر اقتصادی آمریکا و پادشاهشان: نرخ بهره
- چهار خبر سه‌ستاره و قانون غافلگیری (قبلی، پیش‌بینی، واقعی)
- اثر معمول خبرها روی دلار، طلا و داو جونز
- روال پنج‌قدمی هفته: فیلتر، ساعت محلی (کابل، مکه، تهران)، جدول، رنگ روزها، داستان هفته
- روز خبر: قبل، لحظهٔ خبر، بعد؛ روز نرخ بهره و دو اشتباه رایج

تماشا در یوتیوب: youtube.com/@Kamalhaqjo
{WARN}
Bakartech | @kamalhaqjo
```

## یادداشت ساخت
- {fa(len(d['shots']))} شات؛ زمان هر شات به کلمهٔ گوینده قفل است (`DIRECTOR.md`).
- چارت‌ها {fa(round(100 * sum(s['to'] - s['from'] for s in d['shots'] if s['type'] == 'chart') / DUR))}٪ زمان، همه با برچسب «مثال فرضی» و هشدار؛ عددها فقط مثال‌اند.
- پایان: دعوت به لایک و فالو، بعد عکس کمال در دایرهٔ طلایی.
"""
open(L("PUBLISH.md"), "w", encoding="utf-8").write(md)
assert len(TITLE) <= 100 and all(len(a) <= 100 for a in ALT), [len(TITLE)] + [len(a) for a in ALT]
assert len(DESC.encode("utf-8")) <= 5000, len(DESC.encode("utf-8"))
assert len(TAGS) <= 500, len(TAGS)
print("PUBLISH.md", len(TITLE), "title chars,", len(DESC.encode("utf-8")), "description bytes,", len(TAGS), "tag chars,", len(caps), "clips; YouTube", iso(YT_AT))
