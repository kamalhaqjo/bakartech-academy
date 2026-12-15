#!/usr/bin/env python3
"""Writes PUBLISH.md for Smart Money, the liquidity chapter (lessons 11-15 in one video): the YouTube title (and two alternatives), description
with the real chapter times from remotion/src/shots.json, tags and pinned comment; the five part posts for Instagram and TikTok («فصل نقدینگی –
قسمت N از ۵», the same cuts as tools/finish.sh); the stories and the Telegram text; and the publish times (YouTube private with publishAt at
11:00 UTC = 14:00 Mecca like lessons 6-10; then each day one part on TikTok at 12:00 UTC and on Instagram at 13:30 UTC, after the video is public,
so the YouTube link in the captions works). The description and publishAt also go into input/youtube.json. Every text carries the warning
«آموزش سود را تضمین نمی‌کند». Checks YouTube's limits (title 100 characters, description 5000 bytes, tags 500 characters).
usage: publish.py [--yt-at 2026-12-15T11:00:00Z]"""
import datetime as dt, json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); L = lambda *a: os.path.join(HERE, "..", *a)
d = json.load(open(L("remotion", "src", "shots.json"), encoding="utf-8")); F = {s["id"]: s["from"] for s in d["shots"]}; DUR = d["duration"]
mm = lambda t: f"{int(t // 60)}:{int(t % 60):02d}"
fa = lambda n: str(n).translate(str.maketrans("0123456789", "۰۱۲۳۴۵۶۷۸۹"))
WARN = "⚠️ فقط آموزشی است و توصیهٔ مالی نیست؛ آموزش سود را تضمین نمی‌کند."
YT_AT = dt.datetime.fromisoformat((sys.argv[sys.argv.index("--yt-at") + 1] if "--yt-at" in sys.argv else "2026-12-15T11:00:00Z").replace("Z", "+00:00"))
iso = lambda t: t.strftime("%Y-%m-%dT%H:%M:%SZ"); mecca = lambda t: (t + dt.timedelta(hours=3)).strftime("%Y-%m-%d %H:%M")
TT_AT = [YT_AT + dt.timedelta(hours=1, days=k) for k in range(5)]
IG_AT = [YT_AT + dt.timedelta(hours=2, minutes=30, days=k) for k in range(5)]
# part 1 went out later than planned on 15 Dec (the session was down at 12:00 and 13:30 UTC): Instagram 14:30, TikTok 15:30 UTC
if "--yt-at" not in sys.argv:
    IG_AT[0] = dt.datetime(2026, 12, 15, 14, 30, tzinfo=dt.timezone.utc); TT_AT[0] = dt.datetime(2026, 12, 15, 15, 30, tzinfo=dt.timezone.utc)

CH = [(0, "بالای سقف چه پنهان است؟"), (F["S02"], "معرفی فصل نقدینگی"), (F["S06"], "قسمت ۱: نقدینگی چیست و کجاست"), (F["S19"], "سه قانون علامت‌گذاری"),
      (F["S26"], "قسمت ۲: جاروکردن یا شکست واقعی"), (F["S35"], "بعد از جاروکردن: پنجرهٔ ده کندلی"), (F["S41"], "قسمت ۳: نقدینگی داخلی و خارجی"),
      (F["S47"], "قانون علامت‌گذاری داخلی و خارجی"), (F["S52"], "قسمت ۴: روز قبل، هفتهٔ قبل، قبل از نیویورک"), (F["S57"], "مثال سِشِن نیویورک"),
      (F["S63"], "قسمت ۵: روال شش‌قدمی روزانه"), (F["S69"], "خلاصهٔ فصل"), (F["S71"], "تمرین پایان فصل"), (F["S74"], "فصل بعد: اوردر بلاک و شکاف قیمتی")]
chapters = "\n".join(f"{mm(t)} {n}" for t, n in CH)
YT = json.load(open(L("input", "youtube.json"), encoding="utf-8"))
# the title in youtube.json is 127 characters, over YouTube's 100: its start and end are kept, the list of topics in the middle moves to the description
TITLE = "فصل کامل نقدینگی در اسمارت مانی | جاروکردن یا شکست؟ | آموزش اسمارت مانی – درس ۱۱ تا ۱۵"
ALT = ["جاروکردن نقدینگی یا شکست واقعی؟ فصل کامل نقدینگی اسمارت مانی (درس ۱۱ تا ۱۵)",
       "نقدینگی در اسمارت مانی از صفر تا روال روزانه | جاروکردن، شکست، روز قبل و نیویورک"]
URL = YT.get("video_url") or "[لینک ویدیو]"
DESC = YT.get("description_template", YT["description"]).replace("{CHAPTERS}", chapters)
assert "آموزش سود را تضمین نمی‌کند" in DESC and "{CHAPTERS}" not in DESC
TAGS = ", ".join(YT["tags"] + ["Bakartech"])
UPLOADED = ""
if os.path.exists(L("out", "uploaded.json")):
    U = json.load(open(L("out", "uploaded.json"), encoding="utf-8"))
    ts = lambda z: mecca(dt.datetime.fromisoformat(z.replace("Z", "+00:00")))
    rows = [f"| یوتیوب، ویدیوی کامل (private تا زمان انتشار) | {U['youtube']['url']} | {ts(U['youtube']['publishAt'])} |"]
    rows += [f"| تیک‌تاک، قسمت {fa(t['part'])} از ۵ (Metricool) | {t.get('url') or 'زمان‌بندی‌شده'} | {ts(t['at'])} |" for t in U.get("tiktok", [])]
    rows += [f"| اینستاگرام، قسمت {fa(i['part'])} از ۵ (vidIQ) | {i.get('url') or 'زمان‌بندی‌شده'} | {ts(i['at'])} |" for i in U.get("instagram", [])]
    UPLOADED = "\n### منتشرشده\n\n| کجا | لینک | زمان (مکه) |\n|---|---|---|\n" + "\n".join(rows) + "\n"
HT = "#اسمارت_مانی #نقدینگی #جاروکردن_نقدینگی #آموزش_ترید #کمال_حقجو"
PIN = """✅ فصل نقدینگی در یک نگاه:
۱) نقدینگی = جایی که سفارش‌های منتظر جمع شده‌اند؛ بالای سقف خرید، زیر کف فروش.
۲) سه قانون: سقف و کف تأییدشده · فعال یا گرفته‌شده · سقف و کف برابر (قانون ده درصد).
۳) با بسته‌شدن کندل برچسب بزن: جاروکردن، شکست یا شکست ناموفق، و ده کندل بعد را ثبت کن.
۴) داخلی و خارجی = مقصدهای احتمالی، نه قانون قطعی.
۵) هر روز قبل از نیویورک: روز قبل، هفتهٔ قبل و قبل از نیویورک با رنگ جدا.
⚠️ هیچ‌کدام محل ورود نیست؛ این فصل نقشه است.

👇 تمرین بیست‌روزه را انجام دادی؟ بنویس چند جاروکردن، چند شکست و چند شکست ناموفق شمردی."""
YT["description_template"] = YT.get("description_template", YT["description"])
YT["title_youtube"] = TITLE; YT["description"] = DESC; YT["publishAt"] = iso(YT_AT)
json.dump(YT, open(L("input", "youtube.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)

B = [0, F["S26"], F["S41"], F["S52"], F["S63"], DUR]
PART = ["نقدینگی چیست و کجاست", "جاروکردن یا شکست واقعی", "نقدینگی داخلی و خارجی", "روز قبل، هفتهٔ قبل، قبل از نیویورک", "جمع‌بندی و روال کامل علامت‌گذاری"]
CP = [  # hook line, summary
 ("بالای یک سقف واضح چه چیزی پنهان است؟ 💧",
  "نقدینگی یعنی جایی که سفارش‌های منتظر جمع شده‌اند: حد ضرر فروشنده‌ها بالای سقف = سفارش خرید، حد ضرر خریدارها زیر کف = سفارش فروش. و سه قانون برای علامت‌گذاری بدون سلیقه: سقف و کف تأییدشده، فعال یا گرفته‌شده، و سقف و کف‌های برابر با قانون ده درصد."),
 ("قیمت از سقف عبور کرد… شکست بود یا فقط جاروکردن نقدینگی؟",
  "سه برچسب با بسته‌شدن کندل: سایه آن طرف و بدنه این طرف = جاروکردن، بدنه آن طرف = شکست، و شکست ناموفق. بعد از هر برچسب، پنجرهٔ ده کندلی را ثبت کن؛ پیش‌بینی نمی‌کنیم، می‌شماریم."),
 ("در یک محدوده، کدام سقف و کف واقعاً مهم است؟",
  "نقدینگی خارجی (سقف و کف اصلی محدوده روی تایم فریم بالاتر) و نقدینگی داخلی (سقف و کف‌های کوچک داخلش)؛ قیمت معمولاً بین این دو رفت‌وآمد می‌کند. فقط مقصدهای احتمالی، نه قانون قطعی."),
 ("سطح‌هایی که همهٔ معامله‌گرها می‌بینند، حتی کسانی که اسمارت مانی بلد نیستند.",
  "سقف و کف روز قبل، هفتهٔ قبل و قبل از سشن نیویورک؛ با یک مثال: بعد از باز شدن نیویورک، همان قانون‌های جاروکردن و شکست روی این سطح‌ها. و یک نکته دربارهٔ ساعت زمستان و تابستان."),
 ("همهٔ فصل نقدینگی در یک روال روزانهٔ شش‌قدمی.",
  "هر روز قبل از نیویورک: محدوده روی تایم فریم بالاتر، داخلی‌ها، روز و هفتهٔ قبل با رنگ جدا، قبل از نیویورک، سقف و کف برابر، و فعال یا گرفته‌شده. بعد تمرین بیست‌روزه در بازپخش. هیچ‌کدام محل ورود نیست؛ نقشه است."),
]
def ig(k):
    h, s = CP[k]
    return f"""```
{h}
🎯 فصل نقدینگی – قسمت {fa(k + 1)} از ۵: {PART[k]}

{s}

▶️ ویدیوی کامل (۱۹ دقیقه) در یوتیوب: {URL}
❤️ اگر مفید بود لایک کن و برای قسمت بعد @kamalhaqjo را فالو کن.

{WARN}
{HT}
@kamalhaqjo
```"""
def tt(k):
    h, _ = CP[k]
    return f"""```
{h} 🎯 فصل نقدینگی – قسمت {fa(k + 1)} از ۵: {PART[k]}
ویدیوی کامل در یوتیوب: {URL} · لایک و فالو 👍
{WARN}
{HT} @kamalhaqjo
```"""
FULL = f"""```
بالای یک سقف واضح چه چیزی پنهان است؟ 💧 فصل کامل نقدینگی اسمارت مانی، درس ۱۱ تا ۱۵ در یک ویدیو.

۱) نقدینگی چیست و کجاست + سه قانون علامت‌گذاری
۲) جاروکردن یا شکست واقعی؟ سه برچسب و پنجرهٔ ده کندلی
۳) نقدینگی داخلی و خارجی
۴) روز قبل، هفتهٔ قبل، قبل از نیویورک
۵) روال شش‌قدمی روزانه و تمرین پایان فصل

▶️ ویدیوی کامل در یوتیوب: {URL}
❤️ لایک کن و @kamalhaqjo را فالو کن.

{WARN}
{HT}
@kamalhaqjo
```"""
TT_FULL = f"""```
بالای یک سقف واضح چه چیزی پنهان است؟ 💧 فصل کامل نقدینگی اسمارت مانی (درس ۱۱ تا ۱۵): جاروکردن یا شکست، داخلی و خارجی، روز قبل و نیویورک، و روال روزانه.
ویدیوی کامل در یوتیوب: {URL} · لایک و فالو 👍
{WARN}
{HT} @kamalhaqjo
```"""
rows = "\n".join(f"| قسمت {fa(k + 1)} | {mm(B[k + 1] - B[k])} | `out/SMC_liquidity_part{k + 1}_1920x1080.mp4` | {mecca(IG_AT[k])} | {mecca(TT_AT[k])} |" for k in range(5))
md = f"""# اسمارت مانی – فصل نقدینگی (درس ۱۱ تا ۱۵) – متن‌های انتشار (یوتیوب، اینستاگرام، تیک‌تاک، تلگرام)

ویدیو: `out/SMC_liquidity_11-15_youtube.mp4` (1920x1080، ۱۶:۹، {mm(DUR)})، با Remotion به سبک درس‌های ۱ تا ۱۰ اسمارت مانی (سرمه‌ای، طلایی، آبی و بنفش؛ هدر «اسمارت مانی | فصل نقدینگی»، کارت «قسمت N از ۵»، واترمارک @kamalhaqjo، موزیک با ducking و افکت‌های Davino)؛ رنگ استاندارد (yuv420p، BT.709، محدودهٔ TV)، صدا ‎-16 LUFS.
صدا: ۱۰ بخش ElevenLabs با همان صدای درس‌های ۱ تا ۱۰، با ۰٫۶ ثانیه سکوت (`input/voice.mp3`)؛ در نسخهٔ ویدیو «از آکادمی بکرتک» بریده شده است.
کاور یوتیوب: `out/thumbnail.jpg` (1280x720) · کاور عمودی اینستاگرام و تیک‌تاک: `out/cover_vertical_1080x1920.jpg` · زیرنویس: `out/subtitles.srt` و `out/subtitles.vtt` · استوری‌بورد: `DIRECTOR.md`.

## زمان انتشار (به وقت مکه)

| پلتفرم | زمان | UTC |
|---|---|---|
| یوتیوب (private با زمان‌بندی، ساعت ۲ بعدازظهر مکه مثل درس‌های ۶ تا ۱۰) | {mecca(YT_AT)} | {iso(YT_AT)} |
| تیک‌تاک، ۵ قسمت، روزی یکی | {mecca(TT_AT[0])} تا {mecca(TT_AT[-1])} | {iso(TT_AT[0])} … |
| اینستاگرام، ۵ قسمت، روزی یکی | {mecca(IG_AT[0])} تا {mecca(IG_AT[-1])} | {iso(IG_AT[0])} … |
{UPLOADED}
## یوتیوب

پلی‌لیست: «{YT['playlist']}». زیرنویس: `out/subtitles.srt` (فارسی).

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

ویدیوی کامل {mm(DUR)} است و از سقف ۱۵ دقیقهٔ ریلز بیشتر است، پس به‌جای تیزر، ۵ قسمت جدا با عنوان «فصل نقدینگی – قسمت N از ۵» و کاور عمودی منتشر می‌شود (۱۶:۹، بدون تغییر در تصویر، هر کدام زیر ۱۰۰ مگابایت). اگر جایی ویدیوی کامل پذیرفته شد، کاورش `out/cover_vertical_1080x1920.jpg` و کپشنش این است:

{FULL}

| قسمت | طول | فایل | اینستاگرام | تیک‌تاک |
|---|---|---|---|---|
{rows}

""" + "\n\n".join(f"### قسمت {fa(k + 1)} از ۵\n{ig(k)}" for k in range(5)) + f"""

### استوری (۳ فریم، بعد از انتشار)
```
۱) فصل کامل نقدینگی اسمارت مانی منتشر شد 💧 درس ۱۱ تا ۱۵ در یک ویدیو
۲) قیمت از سقف عبور کرد و برگشت؛ اسمش چیست؟  (استیکر نظرسنجی: «جاروکردن» / «شکست» / «شکست ناموفق»)
۳) ویدیوی کامل در یوتیوب 👆  (استیکر لینک: {URL})
```

## تیک‌تاک

ویدیوی کامل از سقف ۱۰ دقیقهٔ آپلود بیشتر است، پس همان ۵ قسمت. اگر ویدیوی کامل پذیرفته شد:

{TT_FULL}

""" + "\n\n".join(f"### قسمت {fa(k + 1)} از ۵\n{tt(k)}" for k in range(5)) + f"""

## تلگرام (t.me/kamalhaqjo)
```
💧 فصل کامل نقدینگی اسمارت مانی: درس ۱۱ تا ۱۵ در یک ویدیو

- نقدینگی چیست و کجاست + سه قانون علامت‌گذاری
- جاروکردن یا شکست واقعی؟ سه برچسب با بسته‌شدن کندل
- نقدینگی داخلی و خارجی
- سقف و کف روز قبل، هفتهٔ قبل و قبل از نیویورک
- روال شش‌قدمی روزانه و تمرین بیست‌روزه در بازپخش

تماشا در یوتیوب: {URL}
{WARN}
Bakartech | @kamalhaqjo
```

## یادداشت ساخت
- {fa(len(d['shots']))} شات در ۵ قسمت، با کارت «قسمت N از ۵» در شروع هر قسمت؛ زمان هر شات با Whisper به کلمهٔ گوینده قفل است (`DIRECTOR.md`).
- چارت‌ها {fa(round(100 * sum(s['to'] - s['from'] for s in d['shots'] if s['type'] == 'chart') / DUR))}٪ زمان، همه با برچسب «مثال فرضی» و هشدار؛ عددها فقط مثال‌اند.
- پایان: دعوت به لایک و فالو، بعد عکس کمال در دایرهٔ طلایی.
"""
open(L("PUBLISH.md"), "w", encoding="utf-8").write(md)
assert len(TITLE) <= 100 and all(len(a) <= 100 for a in ALT), [len(TITLE)] + [len(a) for a in ALT]
assert len(DESC.encode("utf-8")) <= 5000, len(DESC.encode("utf-8"))
assert len(TAGS) <= 500, len(TAGS)
assert md.count("آموزش سود را تضمین نمی‌کند") >= 1 + 1 + 5 + 5 + 1
print("PUBLISH.md", len(TITLE), "title chars,", len(DESC.encode("utf-8")), "description bytes,", len(TAGS), "tag chars; YouTube", iso(YT_AT))
