"""Fundamental analysis course, lesson 1 (input/BUILD.md): the shot list. Every shot starts at a phrase of the narration
(input/narration_video.txt; the cut lands in the pause before its first word) and every event is a phrase inside the shot (just before its
first word). A phrase is matched word by word after dropping harakat, ZWNJ and punctuation; each word is a prefix unless written «=word».
Fields: (id, start phrase, scene type, component, events {key: phrase or seconds}, extra fields for the component).
Generic components (remotion/src/generic.jsx, the Smart Money templates) read their content from extra: Kinetic (lines, chips, kicker, icon),
Rows (title, rows), Cards (title, cards), Flow (nodes); the scenes of this lesson (remotion/src/scenesF.jsx) draw one idea each."""
G, B, P, R_, GR, M = "gold", "blue", "purple", "red", "green", "mute"
PART = ["فاندامنتال چیست و چرا مهم است؟"]
LESSON = {1: 1}
IMPACT = {"F21", "F28"}                              # the big beats besides the course card: «اول محافظت», the snowy road

S = [
 # ---------- the hook: a perfect chart, one news release ----------
 ("F01", None, "hook", "NewsCrash", {"struct": "ساختار", "entry": "ورود", "sl": "حد ضرر", "crash": "اما در یک", "closed": "معامله‌ات بسته"}, {}),
 ("F02", "هیچ الگویی", "news", "NewsCard", {"none": "هیچ", "what": "پس چه", "news": "یک خبر"}, {}),
 # ---------- the new course ----------
 ("F03", "سلام", "title", "CourseTitle", {"course": "دورهٔ تحلیل"}, {"n": 1}),
 ("F04", "تا امروز یاد", "kinetic", "Kinetic", {"chart": "چارت را", "s1": "ساختار", "s2": "نقدینگی", "s3": "پلن", "s4": "و مدیریت"},
  {"kicker": ["تا امروز", 0.2], "icon": "book", "lines": [["خواندن چارت", "chart", {"size": 84}]],
   "chips": [["ساختار", "s1", B], ["نقدینگی", "s2", P], ["پلن", "s3", G], ["مدیریت ریسک", "s4", GR]]}),
 ("F05", "حالا وقت آن", "behind", "Behind", {"lift": "که بفهمیم", "big": "پشت حرکت"}, {}),
 ("F06", "در این درس اول", "rows", "Rows", {"t": "سه سؤال", "q1": "تحلیل فاندامنتال دقیقاً", "q2": "چه فرقی", "q3": "و چرا"},
  {"title": ["سه سؤال این درس", "t"], "icon": "target", "num": True,
   "rows": [["فاندامنتال دقیقاً چیست؟", "q1", "num"], ["چه فرقی با تکنیکال دارد؟", "q2", "num"], ["چرا تریدر نیویورک باید بداند؟", "q3", "num"]]}),
 # ---------- the definition ----------
 ("F07", "اول تعریف", "define", "Define2", {"tech": "تحلیل تکنیکال", "fund": "تحلیل فاندامنتال"}, {}),
 ("F08", "دلیل‌هایی مثل", "drivers", "Drivers", {"d1": "نرخ بهره", "d2": "تورم", "d3": "بازار کار", "d4": "تصمیم‌های", "d5": "و اتفاق‌های"}, {}),
 # ---------- the bakery ----------
 ("F09", "یک مثال ساده", "bakery", "Bakery", {"news": "ناگهان خبر", "x2": "دو برابر", "sack": "پیش از اینکه", "crowd": "مردم به"}, {}),
 ("F10", "قیمت از خبر حرکت", "kinetic", "Kinetic", {"l1": "قیمت از", "l2": "نه از"},
  {"icon": "warn", "lines": [["قیمت از خبر حرکت کرد", "l1", {"size": 80, "color": G}], ["نه از نمودار", "l2", {"size": 64, "color": M}]]}),
 ("F11", "بازارهای مالی هم", "crowd", "Traders", {"same": "بازارهای", "c1": "دلار", "c2": "نرخ بهره", "c3": "تورم", "flip": "میلیون‌ها", "sec": "چند ثانیه"}, {}),
 # ---------- technical and fundamental together ----------
 ("F12", "پس تکنیکال و فاندامنتال", "cards", "Cards", {"t": "پس", "c1": "تکنیکال به", "c2": "فاندامنتال به"},
  {"title": ["دشمن هم نیستند", "t"], "cards": [["target", "تکنیکال", "کجا و کی", "c1", B], ["shield", "فاندامنتال", "چرا و احتیاط", "c2", G]]}),
 ("F13", "حالا چرا این", "kinetic", "Kinetic", {"q": "حالا", "three": "سه دلیل"},
  {"icon": "flag", "lines": [["چرا برای ما مهم است؟", "q", {"size": 80}]], "chips": [["سه دلیل", "three", G]]}),
 # ---------- reason 1: the dollar ties gold and the Dow ----------
 ("F14", "دلیل اول", "strings", "DollarStrings", {"r1": "دلیل اول", "tie": "هر دو به", "gold": "طلا با", "dow": "و داو جونز، شاخص", "n30": "سی شرکت"}, {"mode": "tie"}),
 ("F15", "هر خبر مهمی", "pulse", "DollarStrings", {"news": "هر خبر", "hit": "مستقیم"}, {"mode": "pulse"}),
 # ---------- reason 2: the news comes in our session ----------
 ("F16", "دلیل دوم", "session", "SessionBar", {"r2": "دلیل دوم", "ny": "سشن نیویورک", "ours": "یعنی دقیقاً"}, {}),
 ("F17", "بسیاری از خبرهای مهم", "clock", "Clocks3", {"ny": "هشت و نیم", "w": "در زمستان", "c1": "چهار و نیم", "c2": "پنج بعدازظهر", "c3": "شش عصر", "sum": "در تابستان"}, {}),
 # ---------- reason 3: protect the capital ----------
 ("F18", "دلیل سوم", "kinetic", "Kinetic", {"r3": "دلیل سوم", "most": "و مهم‌ترین", "cap": "حفاظت"},
  {"kicker": ["دلیل سوم · مهم‌ترین", "most"], "icon": "stack", "lines": [["حفاظت از سرمایه", "cap", {"size": 96, "color": G}]]}),
 ("F19", "در لحظهٔ انتشار", "chart", "Spread", {"spread": "فاصلهٔ قیمت", "jump": "قیمت می‌پرد", "sl": "و حد ضرر", "worse": "بدتری"}, {}),
 ("F20", "کسی که نداند", "field", "Defenceless", {"who": "کسی", "when": "خبر کی", "bare": "بی‌دفاع"}, {}),
 ("F21", "یک جمله را", "shield", "Shield", {"one": "یک جمله", "prot": "اول برای", "opp": "بعد برای"}, {}),
 # ---------- the course: simple, practical; the 12 stations ----------
 ("F22", "در این دوره", "rows", "Rows", {"t": "در این", "a": "ساده و", "b": "نه اقتصاد", "c": "و نه پیش‌بینی", "d": "فقط چیزهایی"},
  {"title": ["این دوره چطور است؟", "t"], "icon": "map",
   "rows": [["ساده و کاربردی", "a", "tick"], ["اقتصاد دانشگاهی", "b", "cross"], ["پیش‌بینی خبرها", "c", "cross"], ["نیاز هر هفتهٔ تریدر طلا و داو", "d", "tick"]]}),
 ("F23", "نقشهٔ دوره", "map", "CourseMap", {"m": "نقشهٔ", "s2": "دلار آمریکا و", "s3": "بانک مرکزی آمریکا", "s4": "تورم و", "s5": "بازار کار", "s6": "جلسه‌های"}, {"half": 1}),
 ("F24", "رابطهٔ طلا", "route", "CourseMap", {"s7": "رابطهٔ طلا", "s8": "رابطهٔ داو", "s9": "خواندن", "s10": "قانون‌های", "s11": "خبرهای غیرمنتظره", "s12": "و در پایان"}, {"half": 2}),
 # ---------- two common mistakes ----------
 ("F25", "دو اشتباه رایج", "kinetic", "Kinetic", {"two": "دو اشتباه", "now": "از همین"},
  {"icon": "warn", "lines": [["دو اشتباه رایج", "two", {"size": 96, "color": R_}]], "chips": [["از همین حالا بشناس", "now", B]]}),
 ("F26", "اشتباه اول", "mistake", "Predict", {"m1": "اشتباه اول", "guess": "پیش‌بینی", "against": "بازار گاهی", "exp": "چون انتظار", "later": "این را در"}, {}),
 ("F27", "اشتباه دوم", "ignore", "Ignore", {"m2": "اشتباه دوم", "only": "من فقط"}, {}),
 ("F28", "چارت‌خوان بدون", "road", "SnowRoad", {"cal": "بدون تقویم", "driver": "مثل راننده", "fc": "بدون نگاه", "snow": "جادهٔ برفی"}, {}),
 # ---------- the practice ----------
 ("F29", "تمرین این درس", "calendar", "Calendar", {"pr": "تمرین", "open": "یک تقویم", "find": "همهٔ خبرهای", "time": "برای هر کدام", "city": "شهر خودت"}, {}),
 ("F30", "بعد بعد از انتشار", "chart", "Move15", {"news": "بعد از انتشار", "m15": "پانزده دقیقه", "how": "چقدر", "cm": "نتیجه را"}, {}),
 # ---------- summary, next lesson, call to action, end card ----------
 ("F31", "خلاصهٔ درس", "rows", "Rows", {"t": "خلاصهٔ", "r1": "تکنیکال می‌گوید", "r2": "طلا و داو", "r3": "مهم‌ترین خبرها", "r4": "و فاندامنتال، اول"},
  {"title": ["خلاصهٔ درس", "t"], "icon": "book", "num": True,
   "rows": [["تکنیکال: کجا و کی · فاندامنتال: چرا", "r1", "num"], ["طلا و داو ← دلار و اقتصاد آمریکا", "r2", "num"],
            ["خبرهای مهم ← سشن نیویورک", "r3", "num"], ["اول محافظت، بعد فرصت", "r4", "num"]]}),
 ("F32", "در درس بعدی", "next", "NextDollar", {"next": "در درس", "usd": "دلار آمریکا", "dxy": "و شاخص"}, {}),
 ("F33", "اگر این درس", "cta", "CTA", {"like": "لایک", "follow": "دنبال"}, {}),
 ("F34", "من کمال حقجو", "brand", "EndCard", {"name": "کمال", "role": "مربی"}, {}),
]
