#!/usr/bin/env python3
"""Vertical covers (1080x1920) for the five chapter posts on Instagram and TikTok, «سطح ۳ قسمت آخر – فصل N از ۵»: the Reels cover of the
whole video (../covers/2026-12-level3-lessons12-16-reels/index.html) with each chapter's title, line and list, and the ring filled to N of 5.
Writes ../covers/2026-12-level3-lessons12-16-chapters/chapterN.html and renders out/cover_chapterN_1080x1920.png with tools/cover.mjs.
usage: chapter_covers.py   (CHROMIUM_PATH=<chrome> if the default is missing)"""
import os, re, shutil, subprocess
HERE = os.path.dirname(os.path.abspath(__file__)); REELS = os.path.normpath(os.path.join(HERE, "..", ".."))
SRC = os.path.join(REELS, "covers", "2026-12-level3-lessons12-16-reels"); DST = os.path.join(REELS, "covers", "2026-12-level3-lessons12-16-chapters")
fa = lambda n: str(n).translate(str.maketrans("0123456789", "۰۱۲۳۴۵۶۷۸۹"))
CH = [
 ("ورود دوباره", "یا انتقام؟", '<b class="y">۵ شرط</b> که باید با هم باشند', "۵ شرط ورود دوباره",
  ["سناریو هنوز معتبر", "ساختار جدید", "چک‌لیست از اول", "داخل پنجره زمانی", "حداکثر ۲ تلاش"]),
 ("مدیریت معامله", "لحظه به لحظه", '<b class="y">۴ لحظه</b> تصمیم در هر معامله', "۴ لحظه تصمیم",
  ["کمی ضرر ← هیچ کاری", "۱R ← حد ضرر روی ورود", "ناحیه مهم ← بخشی ببند", "نشانه خروج ← زودتر بیرون"]),
 ("مرور هفتگی", "ژورنال", 'هر شنبه <b class="y">۱ ساعت</b> با ۵ سؤال', "۵ سؤال مرور هفتگی",
  ["عددها بر حسب R", "چند درصد طبق پلن؟", "پلن چقدر درست بود؟", "کدام اشتباه تکرار شد؟", "یک قانون برای هفته بعد"]),
 ("پراپ‌فرم و", "پول واقعی", '<b class="y">۵ قانون</b> آزمون و روانشناسی', "۵ قانون آزمون",
  ["ریسک ۰٫۵٪ در هر معامله", "حد روزانه خودت", "زمان را فراموش کن", "فقط سیستم تست‌شده", "شرایط را کامل بخوان"]),
 ("روال کامل", "هفتگی", 'جمع‌بندی <b class="y">سطح ۳</b> در یک برگه', "روال کامل هفته",
  ["شنبه: مرور + پلن هفتگی", "یکشنبه: استراحت", "دوشنبه تا جمعه: اجرا", "قانون‌های همیشگی", "فقط با عدد جلو برو"]),
]
if os.path.isdir(DST): shutil.rmtree(os.path.join(DST, "assets"), ignore_errors=True)
os.makedirs(os.path.join(DST, "out"), exist_ok=True); os.makedirs(os.path.join(DST, "input"), exist_ok=True)
shutil.copytree(os.path.join(SRC, "assets"), os.path.join(DST, "assets"))
shutil.copy(os.path.join(SRC, "fonts.css"), DST); shutil.copy(os.path.join(SRC, "input", "kamal.jpg"), os.path.join(DST, "input", "kamal.jpg"))
base = open(os.path.join(SRC, "index.html"), encoding="utf-8").read()
for n, (t1, t2, sub, head, items) in enumerate(CH, 1):
    h = base
    rep = [('سطح ۳ · درس ۱۲ تا ۱۶</div>', f'سطح ۳ قسمت آخر – فصل {fa(n)} از ۵</div>'),
           ('<span id="t1" data-check="text">قسمت آخر</span>', f'<span id="t1" data-check="text">{t1}</span>'),
           ('<span id="t2" data-check="text"><span>سطح ۳</span></span>', f'<span id="t2" data-check="text"><span>{t2}</span></span>'),
           ('<div id="sub" data-check="text"><b class="y">۵ فصل</b> · از ورود دوباره تا روال هفتگی</div>', f'<div id="sub" data-check="text">{sub}</div>'),
           ("    const L = ['ورود دوباره یا انتقام؟', 'مدیریت معامله لحظه به لحظه', 'مرور هفتگی ژورنال', 'پراپ‌فرم و پول واقعی', 'روال کامل هفتگی'];",
            "    const L = [" + ", ".join(f"'{x}'" for x in items) + f"], NN = {n};"),
           ('stroke="url(#gg)" stroke-width="22"', 'stroke="${k < NN ? \'url(#gg)\' : \'rgba(255,255,255,.13)\'}" stroke-width="22"'),
           ('fill="${INK}">۵/۵</text>', f'fill="${{INK}}">{fa(n)}/۵</text>'),
           ('fill="${GOLD}">۵ فصل در یک ویدیو</text>', f'fill="${{GOLD}}">{head}</text>'),
           ('<title>Bakartech cover - level 3, lessons 12 to 16</title>', f'<title>Bakartech cover - level 3, last part, chapter {n} of 5</title>')]
    for a, b in rep:
        assert h.count(a) == 1, (n, a[:50]); h = h.replace(a, b)
    if len(items) == 4: h = h.replace("const y = 185 + i * 88;", "const y = 200 + i * 104;")
    h = h.replace("</style>", "#badge{font-size:46px;padding:0 34px;height:76px}\n</style>", 1)   # the longer chapter badge, clear of the logo
    open(os.path.join(DST, f"chapter{n}.html"), "w", encoding="utf-8").write(h)
    subprocess.run(["node", os.path.join(REELS, "tools", "cover.mjs"), DST, "--page", f"chapter{n}.html", "--size", "1080x1920", "--out", f"out/cover_chapter{n}_1080x1920.png"],
                   check=True, stdout=subprocess.DEVNULL)
    print("cover", n, os.path.join(DST, "out", f"cover_chapter{n}_1080x1920.png"))
open(os.path.join(DST, "README.md"), "w", encoding="utf-8").write("""# Chapter covers - level 3, last part (lessons 12 to 16), chapters 1 to 5 (1080x1920)

For the five chapter posts on Instagram and TikTok: «سطح ۳ قسمت آخر – فصل N از ۵», the chapter's title and list, the ring filled to N of 5.
Made from the Reels cover of the whole video by `2026-12-level3-lessons12-16/tools/chapter_covers.py`, which writes chapterN.html and out/cover_chapterN_1080x1920.png.
""")
