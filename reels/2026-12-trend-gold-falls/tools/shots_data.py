"""Trend video «چرا طلا می‌ریزد؟» (input/BUILD.md, gold-falls): the shot list. Every shot starts at a phrase of the narration
(input/narration_spoken.txt; the cut lands in the pause before its first word) and every event is a phrase inside the shot (just before its
first word). A phrase is matched word by word after dropping harakat, ZWNJ and punctuation; each word is a prefix unless written «=word».
Fields: (id, start phrase, scene type, component, events {key: phrase or seconds}, extra fields for the component).
Generic components (remotion/src/generic.jsx): Kinetic, Rows, CTA, EndCard; the scenes of this video are in remotion/src/scenesG.jsx.
`ring` puts the four-link bar on a shot (energy, inflation, rate, dollar and yields), `watch` the bar of the three things to watch;
`data` adds the tag «داده تا ۲۱ دسامبر ۲۰۲۶» (BUILD.md: every number on screen carries it)."""
G, B, P, R_, GR, M = "gold", "blue", "purple", "red", "green", "mute"
PART = []
LESSON = {}
IMPACT = {"D01", "C00", "B1", "W0", "T1"}             # the big beats (riser into an impact, >= 15 s apart)

S = [
 # ---------- hook ----------
 ("H01", None, "chart", "GoldPath", {"peak": "از پنج", "rec": "رکورد", "six": "همه می‌گفتند", "now": "اما امروز", "third": "یعنی تقریباً"}, {"data": True}),
 ("H02", "چه اتفاقی", "kinetic", "Kinetic", {"q1": "چه اتفاقی", "q2": "و حالا"},
  {"icon": "warn", "lines": [["چه اتفاقی افتاد؟", "q1", {"size": 96, "color": G}], ["و حالا چه می‌شود؟", "q2", {"size": 70}]]}),
 ("H03", "سلام", "rows", "Rows", {"t": "در این ویدیو", "r1": "چرا طلا", "r2": "چه کسی", "r3": "و از این"},
  {"title": ["در این ویدیو", 0.3], "icon": "eye", "num": True,
   "rows": [["چرا طلا می‌ریزد؟", "r1", "num"], ["چه کسی پشت این حرکت است؟", "r2", "num"], ["از این به بعد به چه نگاه کنیم؟", "r3", "num"]]}),
 # ---------- the news ----------
 ("D01", "اول، خبر اصلی", "decision", "Decision", {"main": "خبر اصلی", "date": "روز نهم", "bank": "بانک مرکزی", "up": "یک چهارم", "rate": "و به چهار"}, {"data": True}),
 ("D02", "و مهم‌تر از خود", "message", "FedMessage", {"msg": "پیامش", "infl": "تورم هنوز", "dots": "و پیش‌بینی", "y27": "در سال", "up": "باز هم"}, {"data": True}),
 ("D03", "همان روز", "chart", "DayDrop", {"px": "بالای سه", "fall": "در چند", "weeks": "و در هفته‌های"}, {"data": True}),
 # ---------- the chain ----------
 ("C00", "حالا بیا ببینیم", "chain", "Chain", {"why": "چرا یک", "down": "پایین", "chain": "یک زنجیره", "four": "چهار حلقه"}, {}),
 ("C1", "حلقهٔ اول", "energy", "Energy", {"r": "حلقهٔ اول", "oil": "امسال قیمت", "all": "قیمت تقریباً"}, {"ring": 1}),
 ("C2", "حلقهٔ دوم", "thermo", "Inflation", {"r": "حلقهٔ دوم", "up": "وقتی قیمت‌ها", "pce": "شاخص تورمی", "v": "حدود سه", "target": "هدف بانک"}, {"ring": 2, "data": True}),
 ("C3", "حلقهٔ سوم", "hammer", "Hammer", {"r": "حلقهٔ سوم", "hit": "برای پایین", "next": "و بازار", "jan": "بیست و ششم"}, {"ring": 3}),
 ("C4", "حلقهٔ چهارم", "bonds", "Bonds", {"r": "حلقهٔ چهارم", "up": "وقتی نرخ", "y10": "ده‌سالهٔ", "five": "و حالا نزدیک", "usd": "دلار هم"}, {"ring": 4, "data": True}),
 ("K1", "و اینجاست", "kinetic", "Kinetic", {"hit": "و اینجاست", "one": "یک جمله", "no": "طلا هیچ"},
  {"icon": "warn", "kicker": ["یک جمله را به خاطر بسپار", "one"],
   "lines": [["طلا ضربه می‌خورد", "hit", {"size": 66, "color": R_}], ["طلا هیچ سودی پرداخت نمی‌کند", "no", {"size": 82, "color": G}]]}),
 ("S1", "وقتی یک سرمایه‌گذار", "scale", "GoldScale", {"inv": "وقتی یک", "bond": "با خرید", "five": "نزدیک پنج", "why": "چرا باید", "flow": "پس پول"}, {"data": True}),
 ("F1", "یک دلیل دیگر", "fx", "FxPrice", {"another": "یک دلیل", "priced": "طلا با دلار", "strong": "وقتی دلار", "other": "برای خریدارانی", "less": "و تقاضا"}, {}),
 # ---------- who sells, who buys ----------
 ("Q1", "اما یک سؤال", "question", "Kinetic", {"q": "آیا همه", "no": "نه", "story": "اینجا داستان"},
  {"icon": "people", "lines": [["آیا همه طلا را می‌فروشند؟", "q", {"size": 80, "color": G}]], "chips": [["نه!", "no", GR], ["اینجا داستان جالب می‌شود", "story", B]]}),
 ("B1", "صندوق‌های بزرگ", "groups", "TwoGroups", {"funds": "صندوق‌های", "cb": "اما بانک‌های", "t675": "ششصد", "people": "و خرید شمش", "short": "یعنی پول", "long": "اما خریداران"}, {"data": True}),
 # ---------- what to watch ----------
 ("W0", "حالا مهم‌ترین", "watch", "WatchLights", {"most": "مهم‌ترین", "three": "سه چیز"}, {}),
 ("W1", "اول: گزارش‌های", "lamp", "InflWatch", {"l": "گزارش‌های", "hot": "هر گزارش", "rate": "احتمال افزایش", "press": "و معمولاً", "cold": "گزارش سردتر"}, {"watch": 1}),
 ("W2", "دوم: جلسهٔ", "meeting", "MeetWatch", {"jan": "در بیست", "hike": "اگر نرخ", "press": "فشار روی", "soft": "اگر لحنش", "breathe": "طلا می‌تواند"}, {"watch": 2}),
 ("W3", "سوم: بازده", "gauge", "YieldWatch", {"l": "بازده اوراق", "five": "اگر بازده", "bad": "برای طلا", "back": "اگر برگردد", "chance": "طلا فرصت"}, {"watch": 3, "data": True}),
 ("SC", "شورای جهانی", "scenarios", "TwoArrows", {"wgc": "شورای", "bear": "اگر نرخ", "m15": "ده تا پانزده", "bull": "اما اگر", "p20": "ده تا بیست"}, {"data": True}),
 ("K2", "پس هیچ‌کس", "kinetic", "Kinetic", {"nobody": "پس هیچ‌کس", "know": "اما ما", "value": "و این"},
  {"icon": "target", "lines": [["هیچ‌کس نمی‌داند طلا فردا کجاست", "nobody", {"size": 60}], ["اما می‌دانیم به چه واکنش نشان می‌دهد", "know", {"size": 60, "color": G}]],
   "chips": [["ارزشمندتر از هر پیش‌بینی", "value", GR]]}),
 # ---------- tips for traders ----------
 ("T1", "حالا چند نکته", "knife", "Knife", {"tips": "چند نکته", "n1": "نکتهٔ اول", "cheap": "طلا ارزان", "not": "یک تحلیل", "struct": "تا وقتی", "ok": "خرید فقط", "sl": "و حد"}, {}),
 ("T2", "نکتهٔ دوم", "size", "LotSize", {"n2": "نکتهٔ دوم", "days": "در روزهای", "cut": "حجم معامله", "fast": "در این دوره", "ten": "ده‌ها"}, {}),
 ("T3", "نکتهٔ سوم", "holder", "Holder", {"n3": "نکتهٔ سوم", "phys": "برای کسی", "hist": "طلا در طول", "lev": "اما برای", "empty": "حساب را", "risk": "پس مدیریت"}, {}),
 # ---------- summary, course, CTA, end ----------
 ("SUM", "خلاصه در سه", "summary", "Summary", {"t": "خلاصه", "r1": "طلا می‌ریزد", "p1": "چون تورم", "p2": "بانک مرکزی آمریکا", "p3": "و دلار", "r2": "بانک‌های",
  "r3": "و از این", "w1": "=تورم، جلسهٔ", "w2": "جلسهٔ جنوری", "w3": "بازده اوراق =را"}, {}),
 ("NX", "اگر می‌خواهی یاد", "next", "CoursePromo", {"learn": "یاد بگیری", "course": "دورهٔ تحلیل", "ch": "در همین"}, {}),
 ("CTA", "اگر این ویدیو", "cta", "CTA", {"like": "لایک", "follow": "و صفحه"}, {}),
 ("END", "من کمال", "brand", "EndCard", {"name": "من کمال", "role": "مربی"}, {}),
]
