#!/usr/bin/env python3
"""Writes <project>/CLIPS.md: the vertical clips of a lesson (SOCIAL_SPLIT.md) with their hook, length, files, Instagram/TikTok
schedule (17:00 UTC = 20:00 Mecca) and the full caption to copy.
usage: python3 tools/vclip/clips_md.py <project> <title> <prefix> [schedule.json]
       schedule.json: {"<prefix>NN": {"date": "YYYY-MM-DD", ...}} (the publish record; ids stay out of the file)"""
import json, os, sys
FA = str.maketrans("0123456789", "۰۱۲۳۴۵۶۷۸۹")
proj, title, prefix = sys.argv[1], sys.argv[2], sys.argv[3]
sched = json.load(open(sys.argv[4])) if len(sys.argv) > 4 else {}
caps = json.load(open(os.path.join(proj, "clips", "captions.json"), encoding="utf-8"))
built = json.load(open(os.path.join(proj, "clips", "built.json"), encoding="utf-8"))
mm = lambda s: f"{int(s // 60)}:{int(round(s % 60)):02d}"
out = [f"# کلیپ‌های عمودی — {title}", "",
       "طبق `reels/SOCIAL_SPLIT.md`: یوتیوب ویدیوی کامل؛ اینستاگرام و تیک‌تاک فقط این کلیپ‌های عمودی 1080×1920. "
       "انتشار ساعت ۱۷:۰۰ به وقت جهانی (۲۰:۰۰ مکه)، اینستاگرام و تیک‌تاک هم‌زمان.", "",
       "| # | هوک | مدت | تاریخ انتشار |", "|---|---|---|---|"]
for c in caps:
    n = c["n"]; b = built[str(n)]; d = sched.get(f"{prefix}{n:02d}", {}).get("date", "—")
    out.append(f"| {str(n).translate(FA)} | {c['hook']} | {mm(b['total_s'])} | {d} |")
out += ["", "فایل‌ها: `out/clips/<name>_clipNN_1080x1920.mp4` (در گیت نیست، حجم زیاد) و کاور هر کلیپ `out/clips/<name>_clipNN_cover.jpg`.", ""]
for c in caps:
    b = built[str(c["n"])]
    out += [f"## قسمت {str(c['n']).translate(FA)} — {c['hook']}", "", f"`{b['file']}` · کاور `{b['cover']}` · {mm(b['total_s'])}", "", "```", c["caption"], "```", ""]
open(os.path.join(proj, "CLIPS.md"), "w", encoding="utf-8").write("\n".join(out))
print(os.path.join(proj, "CLIPS.md"), len(caps))
