"""Trend video «طلا و بیت‌کوین در ۲۰۲۷: سه سناریو» (input/BUILD.md, forecast-2027): the shot list. Every shot starts at a phrase of the narration
(input/narration_spoken.txt; the cut lands in the pause before its first word) and every event is a phrase inside the shot (just before its
first word). A phrase is matched word by word after dropping harakat, ZWNJ and punctuation; each word is a prefix unless written «=word».
Fields: (id, start phrase, scene type, component, events {key: phrase or seconds}, extra fields for the component).
Generic components (remotion/src/generic.jsx): Kinetic, CTA, EndCard; the scenes of this video are in remotion/src/scenesF.jsx.
`step` puts a step bar on a run of shots (["sc", n]: bear, base, bull; ["rule", n]: the three rules); `data` adds the tag
«داده تا ۲۱ دسامبر ۲۰۲۶» (BUILD.md: every number on screen carries it)."""
G, B, P, R_, GR, M = "gold", "blue", "purple", "red", "green", "mute"
PART = []
LESSON = {}
IMPACT = {"K1", "G0", "B0", "R0"}                  # the big beats (riser into an impact, >= 15 s apart)

S = [
 # ---------- hook ----------
 ("H01", None, "cards", "YearCards", {"hard": "برای طلا", "gold": "طلا از", "btc": "و بیت‌کوین، =نسبت"}, {"data": True}),
 ("H02", "حالا همه", "kinetic", "Kinetic", {"q": "حالا همه", "y": "=سال دو هزار و بیست و =هفت"},
  {"icon": "calendar", "kicker": ["همه یک سؤال دارند", "q"], "lines": [["۲۰۲۷ چه می‌شود؟", "y", {"size": 104, "color": G}]]}),
 ("H03", "سلام", "noball", "NoCrystal", {"hi": "سلام", "no": "پیش‌بینی قطعی", "nobody": "چون هیچ‌کس"}, {}),
 ("H04", "به جای آن", "fork", "ForkIntro", {"three": "سه سناریو", "bear": "سناریوی نزولی", "base": "سناریوی پایه", "bull": "و سناریوی صعودی",
  "sig": "و برای هر", "you": "این‌طوری"}, {}),
 # ---------- the shared key ----------
 ("K1", "اول، یک کلید", "key", "KeyLocks", {"key": "کلید مشترک", "both": "هر دو", "hit": "ضربه خوردند", "fed": "بانک مرکزی"}, {}),
 ("K2", "تورم بالا ماند", "flow", "FedFlow", {"infl": "تورم بالا", "rate": "بانک مرکزی نرخ", "y5": "و بازده"}, {"data": True}),
 ("K3", "وقتی پول بدون", "scale", "SafeScale", {"safe": "وقتی پول", "five": "پنج درصد سود", "out": "سرمایه از"}, {}),
 ("K4", "پس سؤال اصلی", "question", "Kinetic", {"q": "پس سؤال", "stop": "کی از", "cut": "و کی"},
  {"icon": "bank", "kicker": ["سؤال اصلی ۲۰۲۷", "q"], "lines": [["کی افزایش نرخ تمام می‌شود؟", "stop", {"size": 74, "color": G}],
   ["کی کاهش نرخ شروع می‌شود؟", "cut", {"size": 74, "color": GR}]]}),
 # ---------- part 1: gold ----------
 ("G0", "بخش اول", "status", "GoldNow", {"sec": "بخش اول", "now": "وضعیت فعلی", "px": "طلا حدود", "funds": "صندوق‌های", "cb": "اما بانک‌های", "t675": "حدود ششصد"}, {"data": True}),
 ("G1", "سناریوی نزولی", "bear", "Scenario", {"s": "سناریوی نزولی", "cond": "اگر تورم", "hikes": "دو یا سه", "usd": "و دلار", "v": "شورای جهانی", "sig": "نشانهٔ"},
  {"market": "gold", "path": "bear", "step": ["sc", 1], "data": True,
   "conds": [["تورم بالا بماند", "cond"], ["۲ یا ۳ افزایش دیگر نرخ", "hikes"], ["دلار قوی بماند", "usd"]],
   "value": ["افت ۱۰ تا ۱۵٪", "v"], "src": "شورای جهانی طلا", "sign": ["گزارش‌های تورمی داغ · بازده ده‌ساله بالای ۵٪", "sig"]}),
 ("G2", "سناریوی پایه", "base", "Scenario", {"s": "سناریوی پایه", "cond": "تورم آرام", "stop": "و بعد متوقف", "range": "در این حالت", "sig": "نشانهٔ"},
  {"market": "gold", "path": "base", "step": ["sc", 2],
   "conds": [["تورم آرام آرام پایین می‌آید", "cond"], ["۱ یا ۲ افزایش، بعد توقف", "stop"]],
   "value": ["نوسان در یک محدوده", "range"], "sign": ["لحن نرم‌تر بانک مرکزی در جلسه‌های بهار", "sig"]}),
 ("G3", "سناریوی صعودی", "bull", "Scenario", {"s": "سناریوی صعودی", "cond": "اگر اقتصاد", "y": "بازده اوراق پایین", "v": "شورای جهانی", "geo": "و هر تنش", "safe": "چون طلا"},
  {"market": "gold", "path": "bull", "step": ["sc", 3], "data": True,
   "conds": [["اقتصاد ضعیف · بیکاری بالا", "cond"], ["بازده اوراق پایین می‌آید", "y"]],
   "value": ["رشد ۱۰ تا ۲۰٪", "v"], "src": "شورای جهانی طلا", "sign": ["تنش بزرگ سیاسی ← طلا پناهگاه امن", "geo"], "shield": "safe"}),
 # ---------- part 2: bitcoin ----------
 ("B0", "بخش دوم", "chart", "BtcPath", {"sec": "بخش دوم", "now": "وضعیت فعلی", "px": "بیت‌کوین حدود", "rec": "رکوردش", "sixty": "یعنی الان", "month": "و فقط"}, {"data": True}),
 ("B1", "چرا؟ همان", "why", "BtcWhy", {"why": "چرا", "key": "همان کلید", "etf": "به اضافهٔ", "hype": "و کم"}, {}),
 ("B2", "سناریوی نزولی", "bear", "Scenario", {"s": "سناریوی نزولی", "cond": "اگر نرخ", "etf": "و خروج", "v": "بیت‌کوین ممکن"},
  {"market": "btc", "path": "bear", "step": ["sc", 1], "data": True,
   "conds": [["نرخ بهره باز هم بالا برود", "cond"], ["خروج پول از صندوق‌ها ادامه پیدا کند", "etf"]],
   "value": ["زیر ۴۰ هزار دلار", "v"]}),
 ("B3", "سناریوی پایه", "base", "Scenario", {"s": "سناریوی پایه", "inst": "تحلیلگران", "range": "بین شصت", "wait": "یعنی اول", "w2": "بعد یک", "w3": "تا تورم"},
  {"market": "btc", "path": "base", "step": ["sc", 2], "data": True,
   "conds": [["برگشت محدود", "wait"], ["دورهٔ صبر", "w2"], ["تا تورم پایین بیاید", "w3"]],
   "value": ["۶۰ تا ۸۵ هزار دلار", "range"], "inst": ["تحلیلگران بیتفینکس", "inst"]}),
 ("B4", "سناریوی صعودی", "targets", "Targets", {"s": "سناریوی صعودی", "sc": "بانک استاندارد", "td": "و مؤسسهٔ", "cond": "شرط این", "c1": "پایان افزایش",
  "c2": "برگشت پول", "c3": "و آرام", "warn": "اما یادت", "cut": "چند بار"}, {"step": ["sc", 3], "data": True}),
 # ---------- three rules ----------
 ("R0", "حالا چطور", "kinetic", "Kinetic", {"q": "حالا چطور", "three": "سه قانون"},
  {"icon": "book", "lines": [["از این سناریوها چطور استفاده کنیم؟", "q", {"size": 64}], ["سه قانون", "three", {"size": 110, "color": G}]]}),
 ("R1", "قانون اول", "checklist", "MonthCheck", {"r": "قانون اول", "map": "سناریو یعنی", "know": "تو از", "month": "هر ماه", "c1": "گزارش تورم",
  "c2": "تصمیم بانک", "c3": "بازده اوراق", "c4": "و برای"}, {"step": ["rule", 1]}),
 ("R2", "قانون دوم", "numbers", "BigNumbers", {"r": "قانون دوم", "none": "هیچ مؤسسه‌ای", "only": "عدد هدف"}, {"step": ["rule", 2]}),
 ("R3", "قانون سوم", "structure", "Structure", {"r": "قانون سوم", "dir": "جهت سال", "up": "حتی در", "down": "و در سال", "rule": "پس معامله", "sl": "حد ضرر", "risk": "و ریسک"},
  {"step": ["rule", 3]}),
 # ---------- summary, comment, CTA, end ----------
 ("SUM", "خلاصه", "summary", "SummaryF", {"t": "خلاصه", "r1": "کلید هر", "r2": "=طلا =نزولی", "bull": "صعودی اگر", "r3": "بیت‌کوین همان", "fund": "به اضافهٔ", "no": "و هیچ‌کدام"}, {}),
 ("Q", "در کامنت", "comment", "CommentQ", {"c": "در کامنت", "which": "کدام سناریو"}, {}),
 ("CTA", "اگر این ویدیو", "cta", "CTA", {"like": "لایک", "follow": "و صفحه"}, {}),
 ("END", "من کمال", "brand", "EndCard", {"name": "من کمال", "role": "مربی"}, {}),
]
