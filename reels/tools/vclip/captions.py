#!/usr/bin/env python3
"""Instagram/TikTok captions for vertical clips (SOCIAL_SPLIT.md template).

python3 tools/vclip/captions.py <project>  ->  <project>/clips/captions.json
"""
import json, sys, os

FA = str.maketrans("0123456789", "۰۱۲۳۴۵۶۷۸۹")


def caption(c, n, m, series, tags):
    lines = [c["hook"], ""] + list(c["summary"]) + [
        "",
        "▶️ ویدیوی کامل در یوتیوب (لینک در بیو)",
        "🔔 فالو کن تا قسمت بعد را از دست ندهی",
        "",
        f"قسمت {str(n).translate(FA)} از {str(m).translate(FA)} · {c.get('series') or series}",
        "@kamalhaqjo",
        "⚠️ آموزشی است، پیشنهاد معامله نیست.",
        "",
        " ".join(tags),
    ]
    return "\n".join(lines)


def main(proj):
    cfg = json.load(open(os.path.join(proj, "clips", "clips.json")))
    m = len(cfg["clips"])
    out = []
    for i, c in enumerate(cfg["clips"], 1):
        tags = c.get("hashtags") or cfg["hashtags"]
        out.append({"n": i, "hook": c["hook"],
                    "file": f"out/clips/{cfg['name']}_clip{i:02d}_1080x1920.mp4",
                    "cover": f"out/clips/{cfg['name']}_clip{i:02d}_cover.jpg",
                    "caption": caption(c, i, m, cfg["series"], tags)})
    json.dump(out, open(os.path.join(proj, "clips", "captions.json"), "w"),
              ensure_ascii=False, indent=1)
    print(proj, m, "captions; longest", max(len(o["caption"]) for o in out), "chars")


if __name__ == "__main__":
    main(sys.argv[1])
