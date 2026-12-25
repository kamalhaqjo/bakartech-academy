#!/usr/bin/env python3
"""Shapes Persian text with HarfBuzz and writes its outlines (joined letters united, so an extruded word has no inner walls)
for the 3D letters of the ad -> web/outlines.json: {key: {w, shapes:[{outer:[[x,y]..], holes:[..]}]}}, 1 unit = 1 em, x centred, baseline 0.
Digits are kept as separate glyph groups ("g") so each one can move by itself."""
import json, os, uharfbuzz as hb, pathops
from fontTools.ttLib import TTFont
from fontTools.pens.transformPen import TransformPen
HERE = os.path.dirname(os.path.abspath(__file__)); PUB = os.path.join(HERE, "..", "web", "public")
FONT = os.path.join(PUB, "Vazirmatn-Black.ttf"); tt = TTFont(FONT); gs = tt.getGlyphSet(); upm = tt["head"].unitsPerEm
face = hb.Face(open(FONT, "rb").read()); font = hb.Font(face)
WORDS = {"2026": "۲۰۲۶", "2027": "۲۰۲۷", "d2": "۲", "d0": "۰", "d6": "۶", "d7": "۷", "99": "۹۹", "usd": "$", "60": "۶۰", "naqshe": "نقشهٔ تریدر", 
         "nazm": "نظم", "qanoon": "قانون", "va": "و", "kamal": "کمال حقجو", "q": "؟", "n1": "نقشهٔ", "n2": "تریدر", "n4": "روزه", "sod": "سود", "taz": "تضمینی", "dollar": "دلار", "pct1": "۱٪", "stop": "استاپ"}

def flat(path, n=10):
    """pathops path -> polygons (curves flattened)"""
    out, cur, pt = [], [], None
    for verb, pts in path.segments:
        if verb == "moveTo": cur = [pts[0]]; pt = pts[0]
        elif verb == "lineTo": cur.append(pts[0]); pt = pts[0]
        elif verb == "qCurveTo":
            offs = list(pts[:-1]); end = pts[-1]; on = []
            for i, o in enumerate(offs): on.append((o, end if i == len(offs) - 1 else ((o[0] + offs[i + 1][0]) / 2, (o[1] + offs[i + 1][1]) / 2)))
            for c, e in on:
                for k in range(1, n + 1):
                    t = k / n; cur.append(((1 - t) ** 2 * pt[0] + 2 * (1 - t) * t * c[0] + t * t * e[0], (1 - t) ** 2 * pt[1] + 2 * (1 - t) * t * c[1] + t * t * e[1]))
                pt = e
        elif verb == "curveTo":
            a, b, e = pts
            for k in range(1, n + 1):
                t = k / n; u = 1 - t; cur.append(tuple(u ** 3 * pt[i] + 3 * u * u * t * a[i] + 3 * u * t * t * b[i] + t ** 3 * e[i] for i in (0, 1)))
            pt = e
        elif verb in ("closePath", "endPath"):
            if len(cur) > 2:
                q = [cur[0]]
                for p in cur[1:]:
                    if abs(p[0] - q[-1][0]) + abs(p[1] - q[-1][1]) > 1.0: q.append(p)
                if abs(q[0][0] - q[-1][0]) + abs(q[0][1] - q[-1][1]) <= 1.0: q.pop()
                if len(q) > 2: out.append(q)
            cur = []
    return out
area = lambda p: sum(p[i][0] * p[(i + 1) % len(p)][1] - p[(i + 1) % len(p)][0] * p[i][1] for i in range(len(p))) / 2
def inside(pt, poly):
    x, y = pt; c = False
    for i in range(len(poly)):
        (x1, y1), (x2, y2) = poly[i], poly[i - 1]
        if (y1 > y) != (y2 > y) and x < (x2 - x1) * (y - y1) / (y2 - y1) + x1: c = not c
    return c
res = {}
for key, text in WORDS.items():
    buf = hb.Buffer(); buf.add_str(text); buf.guess_segment_properties(); buf.direction = "ltr" if all(c in "۰۱۲۳۴۵۶۷۸۹٪$" for c in text) else buf.direction; hb.shape(font, buf); x = 0; P = pathops.Path()
    for info, pos in zip(buf.glyph_infos, buf.glyph_positions):
        gs[tt.getGlyphName(info.codepoint)].draw(TransformPen(P.getPen(glyphSet=gs), (1, 0, 0, 1, x + pos.x_offset, pos.y_offset))); x += pos.x_advance
    P.simplify(fix_winding=True, keep_starting_points=False); polys = flat(P); polys.sort(key=lambda p: -abs(area(p))); shapes = []
    for p in polys:
        host = [s for s in shapes if inside(p[0], s["outer"]) and not any(inside(p[0], h) for h in s["holes"])]
        if host: host[-1]["holes"].append(p)
        else: shapes.append({"outer": p, "holes": []})
    xs = [q[0] for s in shapes for q in s["outer"]]; ys = [q[1] for s in shapes for q in s["outer"]]; cx = (min(xs) + max(xs)) / 2
    f = lambda pl: [[round((a - cx) / upm, 4), round(b / upm, 4)] for a, b in pl]
    res[key] = {"w": round((max(xs) - min(xs)) / upm, 4), "y0": round(min(ys) / upm, 4), "y1": round(max(ys) / upm, 4), "shapes": [{"outer": f(s["outer"]), "holes": [f(h) for h in s["holes"]]} for s in shapes]}
    print(key, text, res[key]["w"], res[key]["y0"], res[key]["y1"], len(shapes), sum(len(s["holes"]) for s in shapes))
json.dump(res, open(os.path.join(HERE, "..", "web", "outlines.json"), "w"), separators=(",", ":"))
