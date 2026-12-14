#!/usr/bin/env python3
"""Vertical covers (1080x1920) for the five Shorts (TikTok, Instagram, YouTube Shorts), one per lesson 12-16: the Reels cover of the whole
video (../covers/2026-12-level3-lessons12-16-reels/index.html) with the Short's title, line and list, the lesson badge, and the ring filled
to N of 5 around the lesson number. Writes ../covers/2026-12-level3-lessons12-16-shorts/shortN.html and renders
out/cover_shortN_1080x1920.png with tools/cover.mjs. A list line too wide for the panel is shrunk to fit beside the ring.
usage: shorts_covers.py   (CHROMIUM_PATH=<chrome> if the default is missing)"""
import json, os, shutil, subprocess
HERE = os.path.dirname(os.path.abspath(__file__)); REELS = os.path.normpath(os.path.join(HERE, "..", ".."))
SRC = os.path.join(REELS, "covers", "2026-12-level3-lessons12-16-reels"); DST = os.path.join(REELS, "covers", "2026-12-level3-lessons12-16-shorts")
fa = lambda n: str(n).translate(str.maketrans("0123456789", "۰۱۲۳۴۵۶۷۸۹"))
# (lesson, title line 1, title line 2 in gold, the line under it, list head, list) - from the spoken lines of each Short (remotion/shorts.mjs)
SH = [
 (12, "معامله", "انتقامی", '<b class="y">۵ نشانه</b> که باید دست نگه داری', "۵ نشانه معامله انتقامی",
  ["ورود فوری بعد از ضرر", "همان قیمت یا بدتر", "حجم بیشتر برای جبران", "حد ضرر نزدیک‌تر یا هیچ", "عصبانیت از بازار"]),
 (13, "هدف نخورده", "وقت خروج", 'گاهی بازار می‌گوید <b class="y">وقت رفتن است</b>', "۳ نشانه خروج زودتر",
  ["شکست ساختار مخالف", "خبر قرمز در راه", "پایان روز معاملاتی", "ببند یا بخشی را ببند"]),
 (14, "یک چیز در هفته", "۵۲ بهبود", 'یک قانون در هفته = <b class="y">۵۲ بهبود در سال</b>', "سؤال ۵ مرور هفتگی",
  ["یک قانون، نه یک آرزو", "کوچک و مشخص", "از اشتباه همین هفته", "بالای پلن بنویس", "هر روز بخوانش"]),
 (15, "پول واقعی", "درد بیشتر", 'چرا ضرر با پول واقعی <b class="y">بیشتر درد دارد؟</b>', "دمو در برابر پول واقعی",
  ["دمو: ضرر حس نمی‌شود", "واقعی: قلب تند می‌زند", "درد ضرر ≈ ۲ برابر لذت سود", "حد ضرر جابه‌جا می‌شود", "راه اول: کوچک شروع کن"]),
 (16, "قانون‌های", "همیشگی", 'قانون‌هایی که <b class="y">هیچ روزی</b> عوض نمی‌شوند', "۵ قانون همیشگی",
  ["ریسک ثابت، ۱٪ یا کمتر", "۲ ضرر = پایان روز", "حد ضرر هرگز دورتر نه", "خبر قرمز: هیچ ورودی", "هیچ معامله‌ای را کپی نکن"]),
]
FIT = """<script>window.COVER && window.COVER.ready.then(() => document.querySelectorAll('#art text.li').forEach(t => {   // keep each list line clear of the ring
  const w = t.getComputedTextLength(); if (w > 440) t.setAttribute('font-size', (34 * 440 / w).toFixed(1)); }));</script>
</body>"""
shutil.rmtree(os.path.join(DST, "assets"), ignore_errors=True)
os.makedirs(os.path.join(DST, "out"), exist_ok=True); os.makedirs(os.path.join(DST, "input"), exist_ok=True)
shutil.copytree(os.path.join(SRC, "assets"), os.path.join(DST, "assets"))
shutil.copy(os.path.join(SRC, "fonts.css"), DST); shutil.copy(os.path.join(SRC, "input", "kamal.jpg"), os.path.join(DST, "input", "kamal.jpg"))
base = open(os.path.join(SRC, "index.html"), encoding="utf-8").read()
for n, (lesson, t1, t2, sub, head, items) in enumerate(SH, 1):
    h = base
    rep = [('سطح ۳ · درس ۱۲ تا ۱۶</div>', f'سطح ۳ · درس {fa(lesson)}</div>'),
           ('<span id="t1" data-check="text">قسمت آخر</span>', f'<span id="t1" data-check="text">{t1}</span>'),
           ('<span id="t2" data-check="text"><span>سطح ۳</span></span>', f'<span id="t2" data-check="text"><span>{t2}</span></span>'),
           ('<div id="sub" data-check="text"><b class="y">۵ فصل</b> · از ورود دوباره تا روال هفتگی</div>', f'<div id="sub" data-check="text">{sub}</div>'),
           ("    const L = ['ورود دوباره یا انتقام؟', 'مدیریت معامله لحظه به لحظه', 'مرور هفتگی ژورنال', 'پراپ‌فرم و پول واقعی', 'روال کامل هفتگی'];",
            "    const L = [" + ", ".join(f"'{x}'" for x in items) + f"], NN = {n};"),
           ('stroke="url(#gg)" stroke-width="22"', 'stroke="${k < NN ? \'url(#gg)\' : \'rgba(255,255,255,.13)\'}" stroke-width="22"'),
           ('fill="${INK}">۵/۵</text>', f'fill="${{INK}}">{fa(lesson)}</text>'),
           ('fill="${MUTE}">فصل</text>', 'fill="${MUTE}">درس</text>'),
           ('fill="${GOLD}">۵ فصل در یک ویدیو</text>', f'fill="${{GOLD}}">{head}</text>'),
           ('text-anchor="start" direction="rtl" font-family="Vazir" font-weight="900" font-size="34" fill="${INK}">${l}</text>',
            'class="li" text-anchor="start" direction="rtl" font-family="Vazir" font-weight="900" font-size="34" fill="${INK}">${l}</text>'),
           ('</body>', FIT),
           ('<title>Bakartech cover - level 3, lessons 12 to 16</title>', f'<title>Bakartech cover - level 3, lesson {lesson} Short</title>')]
    for a, b in rep:
        assert h.count(a) == 1, (n, a[:60]); h = h.replace(a, b)
    if len(items) == 4: h = h.replace("const y = 185 + i * 88;", "const y = 200 + i * 104;")
    open(os.path.join(DST, f"short{n}.html"), "w", encoding="utf-8").write(h)
    r = subprocess.run(["node", os.path.join(REELS, "tools", "cover.mjs"), DST, "--page", f"short{n}.html", "--size", "1080x1920", "--out", f"out/cover_short{n}_1080x1920.png"],
                       check=True, capture_output=True, text=True)
    bad = [c for c in json.loads(r.stdout[r.stdout.index("{"):]).get("checks", {}).get("problems", [])] if "problems" in r.stdout else []
    print("cover", n, os.path.join(DST, "out", f"cover_short{n}_1080x1920.png"), "problems:", bad or "none")
open(os.path.join(DST, "README.md"), "w", encoding="utf-8").write("""# Short covers - level 3, lessons 12 to 16, Shorts 1 to 5 (1080x1920)

For the five Shorts (TikTok, Instagram, YouTube Shorts), one per lesson: the lesson badge, the Short's title and list, the ring filled to N of 5 around the lesson number.
Made from the Reels cover of the whole video by `2026-12-level3-lessons12-16/tools/shorts_covers.py`, which writes shortN.html and out/cover_shortN_1080x1920.png.
""")
