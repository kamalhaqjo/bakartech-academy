// Level 3, lessons 12 to 16 in one video: the opening and chapter 1 (re-entry after a stop, or revenge? lesson 12). One component per
// shot of tools/shots_data.py; content stays in y 100-840 (logo and badge top left, the bar on top, subtitles at the bottom). Every chart
// and sketch is tagged «مثال فرضی»; time runs left to right.
import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import data from './shots.json';
import { C, FA, NUM, clamp, ease, prog, pop, useT, glass, faNum, StampLabel } from './kit.jsx';
import { center, txt, sv, nv, Ico, Platform, StructChart, makeCandles, TFC } from './kitL2.jsx';
import { Stopwatch } from './kit15.jsx';
import { rtl, Chip, SVG, Path, seg, Arrow, Check, XMark, Ring, Spark, Lv, ry, Badge, NumHead, Pill, Pct, DESK, sheet, Box, Cursor, Btn, Heart, Sketch, Hypo, Big, Liq, OBBox, Laptop, Clock, Axis, Mark, hx, SideList, Panel, Stop, Card } from './scenes.jsx';
import { K, TN, GT, Ic, Glint, KLine } from './s16kit.jsx';

const e_ = (shot, k, d) => K(shot, k, d);
const fmtT = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const STEP7 = ['جهت بزرگ', 'ناحیه', 'نقدینگی', 'زمان', 'تأیید', 'خبر', 'نسبت سود به ضرر'];
const COND = ['سناریو هنوز معتبر', 'ساختار جدید', 'چک‌لیست از اول', 'داخل پنجره زمانی', 'حداکثر ۲ تلاش'];

// ---- 1. the hook: five topics, then «قسمت آخر سطح ۳ · در یک ویدیو» ----
const TOP5 = [['ورود دوباره بعد از ضرر', 'link'], ['مدیریت معامله در لحظه', 'target'], ['مرور هفتگی', 'book'], ['آزمون شرکت‌های تأمین سرمایه', 'bank'], ['روال کامل حرفه‌ای', 'calendar']];
export function hook5({ shot }) {
  const t = useT(), al = e_(shot, 'all', 9), g = ease(prog(t, al, 1.0));
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 150, top: 230 - 40 * g, width: 1620, display: 'flex', gap: 22, direction: 'rtl', transform: `scale(${1 - 0.16 * g})`, transformOrigin: '50% 0%' }}>
      {TOP5.map(([lab, ic], i) => { const at = e_(shot, `t${i + 1}`, 0.4 + i), k = pop(t, at), on = t > at;
        return <div key={i} style={{ position: 'relative', flex: 1, height: 300, ...glass(on ? C.gold : 'rgba(255,255,255,0.12)'), opacity: 0.12 + 0.88 * k, transform: `translateY(${(1 - k) * 40 + 6 * Math.sin(t * 1.5 + i)}px)`, ...center, flexDirection: 'column', gap: 20, padding: '0 14px' }}>
          <div style={{ width: 64, height: 64, borderRadius: 32, ...center, background: on ? 'linear-gradient(180deg,#FFE48A,#D4AF37 55%,#9C7A1E)' : 'rgba(255,255,255,0.08)', ...txt(32, 900, '#1b1203') }}>{faNum(i + 1)}</div>
          <Ic n={ic} s={84} c={on ? C.gold2 : C.mute} sw={7} />
          <span style={{ ...txt(30, 900, on ? C.ink : C.mute), whiteSpace: 'normal', textAlign: 'center', lineHeight: 1.35 }}>{lab}</span>
          <Glint t={t} delay={at + 0.8} period={3.6} r={28} /></div>; })}</div>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 560, ...center, opacity: pop(t, al), transform: `scale(${0.85 + 0.15 * pop(t, al)})` }}>
      <div style={{ ...glass(C.gold), padding: '18px 60px 26px', ...center, flexDirection: 'column', gap: 6, boxShadow: `0 0 ${30 + 14 * Math.sin(t * 3)}px rgba(232,201,106,0.45)` }}>
        <span style={txt(78, 900, C.gold2)}>قسمت آخر سطح ۳</span><span style={txt(36, 800, C.ink)}>همه در همین یک ویدیو · ۵ فصل</span></div></div>
  </AbsoluteFill>;
}
// ---- 2. hello: the photo in the gold circle, the name and the role ----
export function hello16({ shot }) {
  const t = useT(), ring = prog(t, 0.1, 1.2), nm = e_(shot, 'name', 0.8), rl = e_(shot, 'role', 1.8);
  return <AbsoluteFill style={{ ...center, gap: 60, direction: 'rtl' }}>
    <div style={{ position: 'relative', width: 380, height: 380, opacity: pop(t, 0.05), transform: `scale(${0.9 + 0.1 * pop(t, 0.05) + 0.01 * Math.sin(t * 2)})` }}>
      <Img src={staticFile('kamal.jpg')} style={{ position: 'absolute', left: 24, top: 24, width: 332, height: 332, borderRadius: '50%', objectFit: 'cover' }} />
      <svg style={{ position: 'absolute', inset: 0 }} width={380} height={380}><defs><linearGradient id="hr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFE48A" /><stop offset=".55" stopColor={C.gold} /><stop offset="1" stopColor="#B8860B" /></linearGradient></defs>
        <circle cx={190} cy={190} r={178} fill="none" stroke="url(#hr)" strokeWidth={10} strokeDasharray={1118} strokeDashoffset={1118 * (1 - ring)} transform="rotate(-90 190 190)" strokeLinecap="round" /></svg></div>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <span style={{ ...txt(40, 800, C.mute), opacity: pop(t, 0.2) }}>سلام، من</span>
      <span style={{ ...txt(96, 900, C.ink), opacity: pop(t, nm), transform: `translateY(${(1 - pop(t, nm)) * 24}px)` }}>کمال حقجو</span>
      <span style={{ ...txt(42, 800, C.gold2), opacity: pop(t, rl) }}>مربی و تحلیل‌گر بازارهای مالی</span></div>
  </AbsoluteFill>;
}
// ---- 3. five chapters, each a skill that separates the beginner from the professional ----
export function agenda16({ shot }) {
  const t = useT(), fv = e_(shot, 'five', 0.4), sk = e_(shot, 'skill', 2.4), pr = e_(shot, 'pro', 5);
  return <AbsoluteFill>
    <Chip text="۵ فصل · ۵ مهارت" k={pop(t, fv)} y={130} size={42} />
    <div style={{ position: 'absolute', left: 140, top: 250, width: 1640, display: 'flex', gap: 20, direction: 'rtl' }}>
      {data.chapters.map((c, i) => { const k = pop(t, fv + 0.2 + i * 0.22), sk1 = pop(t, sk + i * 0.18);
        return <div key={i} style={{ flex: 1, height: 260, ...glass(C.gold), opacity: k, transform: `translateY(${(1 - k) * 30}px)`, ...center, flexDirection: 'column', gap: 14, padding: '0 12px', position: 'relative' }}>
          <Badge text={`فصل ${faNum(i + 1)}`} size={26} /><span style={{ ...txt(28, 900, C.ink), whiteSpace: 'normal', textAlign: 'center', lineHeight: 1.35 }}>{c}</span>
          <span style={{ ...txt(22, 900, C.green), opacity: sk1, border: `2px solid ${C.green}`, borderRadius: 10, padding: '2px 12px 5px' }}>مهارت</span></div>; })}</div>
    <SVG><Arrow x1={560} y1={640} x2={1360} y2={640} c={C.gold2} w={7} head={22} p={prog(t, pr, 1.0)} /></SVG>
    <div style={{ position: 'absolute', left: 330, top: 612, ...txt(36, 900, C.mute), opacity: pop(t, pr) }}>تازه‌کار</div>
    <div style={{ position: 'absolute', left: 1400, top: 612, ...txt(36, 900, C.gold2), opacity: pop(t, pr + 0.8) }}>حرفه‌ای</div>
  </AbsoluteFill>;
}
// ---- 4. the chapters are in the description (the real chapter times); the last chapter puts all of level 3 on one sheet ----
export function descChapters({ shot }) {
  const t = useT(), ds = e_(shot, 'desc', 0.6), en = e_(shot, 'end', 4), ls = e_(shot, 'last', 6), sh = e_(shot, 'sheet', 8);
  const rows = [['0:00', 'شروع'], ...data.shots.filter(s => s.type === 'title').map(s => [fmtT(s.from), `فصل ${faNum(s.n)}: ${s.name}`])];
  return <AbsoluteFill>
    <Panel x={260} y={150} w={900} h={620} k={pop(t, ds)} title="توضیحات ویدیو">
      <div style={{ padding: '18px 30px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={txt(26, 800, C.mute)}>⏱️ فصل‌ها:</div>
        {rows.map(([tm, lab], i) => { const k = pop(t, ds + 0.4 + i * 0.25), hot = i === rows.length - 1 && t > ls;
          return <div key={i} style={{ display: 'flex', gap: 18, alignItems: 'center', padding: '6px 14px', borderRadius: 12, background: hot ? 'rgba(232,201,106,0.16)' : 'transparent', opacity: k, boxShadow: hot ? `0 0 ${16 + 8 * Math.sin(t * 4)}px rgba(232,201,106,0.4)` : undefined }}>
            <span style={{ fontFamily: NUM, fontWeight: 700, fontSize: 28, color: '#3EA6FF', direction: 'ltr', width: 90 }}>{tm}</span><span style={txt(30, 800, hot ? C.gold2 : C.ink)}>{lab}</span></div>; })}</div></Panel>
    <div style={{ position: 'absolute', left: 1240, top: 230, width: 440, ...center, flexDirection: 'column', gap: 26, ...rtl }}>
      <Pill text="پیشنهاد من: تا آخر ببین" k={pop(t, en)} size={34} tone={C.gold} color={C.gold2} icon={<Ic n="eye" s={36} c={C.gold2} sw={9} />} />
      <div style={{ width: 300, height: 360, background: '#F6EEDC', borderRadius: 6, boxShadow: '0 14px 30px rgba(0,0,0,0.5)', opacity: pop(t, sh), transform: `rotate(${-3 + 2 * Math.sin(t)}deg) scale(${0.8 + 0.2 * pop(t, sh)})`, padding: '20px 22px', ...rtl }}>
        <div style={txt(28, 900, '#3A2E10')}>سطح ۳ در یک برگه</div>
        {[0, 1, 2, 3, 4, 5, 6].map(i => <div key={i} style={{ height: 6, borderRadius: 3, background: 'rgba(90,74,26,0.3)', marginTop: 26, width: `${60 + 35 * ((i * 37) % 10) / 10}%`, opacity: pop(t, sh + 0.3 + i * 0.12) }} />)}</div></div>
  </AbsoluteFill>;
}

// ---- the gold example (chapter 1): one five-minute series from 9:00; London low 4116.5, the daily order block 4106-4114 ----
const GC = (() => { const c = makeCandles([[0, 4121], [3, 4116.5], [6, 4124.5], [8, 4120], [10, 4126], [11, 4123], [12, 4120.5], [13, 4122], [15, 4112.5], [16, 4123.5], [17, 4121], [21, 4133], [23, 4128.5], [28, 4141], [29, 4138], [31, 4150.5]], 52, { 10: 1, 16: 1, 21: 1 }); return c; })();
const GV = [0, 33, 4102, 4154], GPW = 1300, GPH = 524;
const gx = i => 20 + (i - GV[0] + 0.5) * (GPW - 110) / (GV[1] - GV[0] + 1), gy = p => 20 + (GV[3] - p) / (GV[3] - GV[2]) * (GPH - 40);
const TIMES = { 10: '۹:۵۰', 16: '۱۰:۲۰', 17: '۱۰:۲۵' };
function GoldChart({ t, upTo, levels = [], marks = [], zones = [], frame = TFC.M15, name = 'طلا · پنج دقیقه', k = 1, children = null, x = 110, w = GPW }) {
  return <Platform x={x} y={200} w={w} h={600} k={k} sym="XAUUSD" tf="M5" frame={frame} name={name}>
    <StructChart t={t} cs={GC} upTo={upTo} view={GV} w={w} h={GPH} levels={levels} marks={marks} zones={[{ i0: 0, i1: 33, p0: 4106, p1: 4114, at: -1, col: C.gold, label: 'اردر بلاک روزانه', labelY: gy(4106) - 12 }, ...zones]} />{children}</Platform>;
}
const TimeTag = ({ i, text, k, tone = C.gold2 }) => k > 0.01 && <div style={{ position: 'absolute', left: gx(i) - 60, top: 470, width: 120, textAlign: 'center', opacity: k, ...txt(26, 900, tone), background: 'rgba(13,17,23,0.85)', border: `2px solid ${tone}`, borderRadius: 10, padding: '2px 0 5px', direction: 'ltr' }}>{text}</div>;
const london = (at = -1) => ({ i0: 3, i1: 33, price: 4116.5, kind: 'low', label: 'کف لندن', at, below: true });

// ---- 6 (CHART): the stop is hit... and two minutes later price runs the way you said ----
const CS6 = makeCandles([[0, 4131], [5, 4126], [8, 4129], [12, 4117], [13, 4120], [20, 4144]], 19, { 14: 1, 15: 1 });
export function slThenRun({ shot }) {
  const t = useT(), sl = e_(shot, 'sl', 0.5), tw = e_(shot, 'two', 2), wn = e_(shot, 'went', 3.4), nw = e_(shot, 'now', 6), up = 8 + 4.2 * prog(t, 0.1, Math.max(1, sl)) + 7.6 * prog(t, wn - 0.4, 2.4);
  return <AbsoluteFill>
    <Platform x={110} y={200} w={1300} h={600} sym="XAUUSD" tf="M5" frame={TFC.M15} name="طلا · پنج دقیقه">
      <StructChart t={t} cs={CS6} upTo={up} view={[0, 22, 4110, 4150]} w={1300} h={524} levels={[{ i0: 3, i1: 22, price: 4119, kind: 'sl', label: 'حد ضرر', at: 0.1 }]} /></Platform>
    {t > sl && <div style={{ position: 'absolute', left: 110, top: 200, width: 1300, height: 600, borderRadius: 18, boxShadow: `inset 0 0 ${80 * (1 - prog(t, sl, 1.2))}px rgba(230,50,18,0.7)`, pointerEvents: 'none' }} />}
    <div style={{ position: 'absolute', left: 1450, top: 230, width: 380, display: 'flex', flexDirection: 'column', gap: 18, ...rtl }}>
      <Pill text="حد ضرر خورد · ۱R−" k={pop(t, sl)} tone={C.red} color={C.red} size={32} />
      <Pill text="دو دقیقه بعد…" k={pop(t, tw)} size={32} icon={<Ic n="clock" s={34} c={C.gold2} sw={9} />} />
      <Pill text="قیمت همان جهتی رفت که گفته بودی" k={pop(t, wn)} tone={C.green} color={C.ink} size={28} style={{ whiteSpace: 'normal' }} /></div>
    <Big text="حالا چه می‌کنی؟" k={pop(t, nw)} y={660} size={64} color={C.gold2} x={1430} w={420} />
  </AbsoluteFill>;
}
// ---- 7. two voices in your head: «go back in, it's not too late» / «no, this is revenge»; which is right, and when ----
export function twoVoices({ shot }) {
  const t = useT(), e = k => e_(shot, k, 1e9), hd = e_(shot, 'hard', 0.3), v1 = e('v1'), v1b = e('v1b'), v2 = e('v2'), v2b = e('v2b'), wh = e('which'), wn = e('when');
  const bub = (x, y, at, at2, text, tone, side) => { const k = pop(t, at); return k > 0.01 && <div style={{ position: 'absolute', left: x, top: y, width: 520, opacity: k, transform: `scale(${0.85 + 0.15 * k}) translateY(${4 * Math.sin(t * 2 + side)}px)`, transformOrigin: side > 0 ? 'left bottom' : 'right bottom', ...rtl }}>
    <div style={{ ...glass(tone), padding: '20px 30px 26px', ...txt(40, 900, C.ink), whiteSpace: 'normal', lineHeight: 1.4 }}><span style={{ ...txt(26, 800, TN[tone === C.red ? 'red' : 'gold']), display: 'block', marginBottom: 6 }}>{side > 0 ? 'صدای اول' : 'صدای دوم'}</span>{t > at2 - 0.1 ? text : '…'}</div></div>; };
  return <AbsoluteFill>
    <Big text="یکی از سخت‌ترین لحظه‌های معامله" k={pop(t, hd)} y={120} size={50} />
    <SVG><g transform="translate(960 520)" opacity={pop(t, hd + 0.3)}>
      <path d="M -40 230 L -40 160 C -150 150 -170 40 -150 -40 C -130 -150 -40 -200 40 -190 C 140 -180 190 -100 180 -10 C 175 40 200 60 210 90 C 215 105 195 110 185 112 L 185 150 C 185 175 160 180 120 175 L 120 230 Z" fill="rgba(232,201,106,0.08)" stroke={C.gold2} strokeWidth={6} />
      {t > v1 && <circle cx={-40} cy={-40} r={40 + 30 * ((t * 1.2) % 1)} fill="none" stroke={C.gold2} strokeWidth={3} opacity={1 - ((t * 1.2) % 1)} />}
      {t > v2 && <circle cx={60} cy={-40} r={40 + 30 * ((t * 1.2 + 0.5) % 1)} fill="none" stroke={C.blue} strokeWidth={3} opacity={1 - ((t * 1.2 + 0.5) % 1)} />}</g></SVG>
    {bub(1240, 300, v1, v1b, 'دوباره وارد شو، هنوز دیر نشده!', C.gold, 1)}
    {bub(160, 300, v2, v2b, 'نه، این انتقام است.', C.blue, -1)}
    <div style={{ position: 'absolute', left: 0, right: 0, top: 720, ...center, gap: 24, ...rtl }}>
      <Pill text="کدام صدا درست می‌گوید؟" k={pop(t, wh)} size={36} tone={C.gold} color={C.gold2} /><Pill text="و چه وقت؟" k={pop(t, wn)} size={36} tone={C.gold} color={C.gold2} /></div>
  </AbsoluteFill>;
}
// ---- 9 (MAP). before the real move the market grabs liquidity once more, and that liquidity was your first stop ----
export function liqSweep({ shot }) {
  const t = useT(), bf = e_(shot, 'before', 0.5), lq = e_(shot, 'liq', 2.4), sl = e_(shot, 'sl', 4.6);
  const P = [[320, 380], [420, 450], [500, 420], [600, 500], [680, 470], [760, 520], [820, 600], [880, 470], [980, 400], [1080, 330], [1180, 240], [1280, 200]];
  const d = prog(t, bf - 0.2, Math.max(2.6, sl - bf + 1.6)), eat = clamp((d - 0.5) / 0.15);
  return <AbsoluteFill>
    <SVG><Sketch x={250} y={180} w={1100} h={620} k={pop(t, 0.1)} title="طلا · پانزده دقیقه" tf="M15" />
      <line x1={300} x2={1300} y1={540} y2={540} stroke={C.blue} strokeWidth={3} strokeDasharray="10 8" opacity={pop(t, lq)} />
      <Liq x={640} y={552} w={300} rows={2} k={pop(t, lq)} eat={eat} />
      <text x={1290} y={530} textAnchor="start" direction="rtl" style={sv(26, 900, C.blue)} opacity={pop(t, lq)}>نقدینگی (حد ضررها)</text>
      <g opacity={pop(t, sl)} transform="translate(760 566)"><rect x={-70} y={-18} width={140} height={36} rx={8} fill="rgba(230,50,18,0.9)" /><text y={9} textAnchor="middle" direction="rtl" style={sv(22, 900, '#fff')}>حد ضرر تو</text></g>
      <Path pts={P.map((q, i) => [q[0], q[1], seg(d, P.length - 1, i - 1)])} w={6} c={C.gold2} />
      {d > 0.56 && <Ring x={820} y={600} at={bf + 1.6} t={t} c={C.red} r0={20} dr={80} />}</SVG>
    <Hypo x={1200} y={760} />
    <div style={{ position: 'absolute', left: 1400, top: 260, width: 420, display: 'flex', flexDirection: 'column', gap: 18, ...rtl }}>
      <Pill text="قبل از حرکت اصلی" k={pop(t, bf)} size={30} />
      <Pill text="یک بار دیگر نقدینگی را جمع می‌کند" k={pop(t, lq)} size={28} tone={C.blue} color={C.ink} style={{ whiteSpace: 'normal' }} />
      <Pill text="همان نقدینگی = حد ضرر اول تو" k={pop(t, sl)} size={28} tone={C.red} color={C.ink} style={{ whiteSpace: 'normal' }} /></div>
  </AbsoluteFill>;
}
// ---- 10. two faces of re-entry: the planned one and the revenge trade; they look alike, the results do not ----
export function twoFaces({ shot }) {
  const t = useT(), f1 = e_(shot, 'face1', 0.6), f2 = e_(shot, 'face2', 2.6), sm = e_(shot, 'same', 4.6), df = e_(shot, 'diff', 6.6), se = e_(shot, 'see', 9);
  const card = (x, at, tone, title, up) => { const k = pop(t, at), r = prog(t, df, 1.6);
    const pts = [[40, 130], [110, 120], [180, up ? 90 : 150], [250, up ? 70 : 170], [320, up ? 40 : 200]].map((q, i) => [q[0], q[1], i === 0 ? 1 : seg(r, 4, i - 1)]);
    return <div style={{ position: 'absolute', left: x, top: 230, width: 560, height: 440, ...glass(t > df ? tone : C.gold), opacity: k, transform: `translateY(${(1 - k) * 30}px)`, ...center, flexDirection: 'column', gap: 18, ...rtl }}>
      <span style={txt(40, 900, t > df ? tone : C.ink)}>{title}</span>
      <svg width={300} height={110}><Btn x={150} y={55} w={220} text="خرید" col={C.green} on={1} k={pop(t, sm)} /></svg>
      <svg width={360} height={230}><rect x={20} y={20} width={320} height={200} rx={14} fill="#131722" opacity={pop(t, df)} /><Path pts={pts} w={6} c={up ? C.green : C.red} /></svg>
      <Glint t={t} delay={at + 1} period={4.2} r={28} /></div>; };
  return <AbsoluteFill>
    <Chip text="ورود دوباره، دو چهره دارد" k={pop(t, 0.2)} y={120} size={40} />
    {card(1100, f1, C.green, 'ورود دوباره برنامه‌ریزی‌شده', true)}
    {card(260, f2, C.red, 'معامله انتقامی', false)}
    <div style={{ position: 'absolute', left: 0, right: 0, top: 420, ...center, opacity: pop(t, sm) * (1 - pop(t, df)), ...txt(110, 900, C.gold2) }}>=</div>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 420, ...center, opacity: pop(t, df), ...txt(110, 900, C.gold2) }}>≠</div>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 700, ...center, gap: 24, ...rtl }}>
      <Pill text="ظاهرشان شبیه" k={pop(t, sm)} size={32} /><Pill text="نتیجه‌شان کاملاً فرق دارد" k={pop(t, df)} size={32} tone={C.gold} color={C.gold2} /><Pill text="فرقشان چیست؟" k={pop(t, se)} size={32} tone={C.gold} color={C.ink} /></div>
  </AbsoluteFill>;
}
// ---- 11. five conditions, all together (the links close into one chain) ----
export function fiveLinks({ shot }) {
  const t = useT(), fv = e_(shot, 'five', 0.4), al = e_(shot, 'all', 2.6), lk = ease(prog(t, al, 1.0));
  return <AbsoluteFill>
    <KLine text="۵ شرط ورود دوباره" at={fv} y={150} size={80} color={C.gold2} t={t} />
    <div style={{ position: 'absolute', left: 160, top: 360, width: 1600, display: 'flex', gap: 30 - 30 * lk, direction: 'rtl', justifyContent: 'center' }}>
      {COND.map((c, i) => { const k = pop(t, fv + 0.4 + i * 0.25);
        return <div key={i} style={{ width: 290, height: 220, borderRadius: 26, border: `6px solid ${t > al + 0.6 ? C.green : C.gold2}`, background: 'rgba(13,17,23,0.6)', opacity: k, transform: `translateY(${(1 - k) * 30}px)`, ...center, flexDirection: 'column', gap: 12, boxShadow: t > al + 0.6 ? `0 0 ${18 + 10 * Math.sin(t * 3 + i)}px rgba(38,166,154,0.5)` : 'none' }}>
          <span style={txt(54, 900, C.gold2)}>{faNum(i + 1)}</span><span style={{ ...txt(30, 900, C.ink), whiteSpace: 'normal', textAlign: 'center' }}>{c}</span></div>; })}</div>
    <Chip text="همه با هم، نه فقط بعضی" k={pop(t, al + 0.5)} y={660} size={38} tone={C.green} color={C.green} icon={<Ic n="link" s={40} c={C.green} sw={8} />} />
  </AbsoluteFill>;
}
// ---- 12 (MAP). condition 1: the weekly scenario is still valid: the stop was hit but the daily zone held; a close below it voids it ----
export function cond1({ shot }) {
  const t = useT(), vl = e_(shot, 'valid', 0.6), sl = e_(shot, 'sl', 2.4), zn = e_(shot, 'zone', 4), bl = e_(shot, 'below', 7), vd = e_(shot, 'void', 9), bn = e_(shot, 'ban', 11);
  const P = [[320, 330], [420, 380], [520, 350], [640, 470], [720, 540], [790, 600], [860, 560], [960, 480]], d = prog(t, 0.4, Math.max(2.4, zn - 0.2));
  const alt = prog(t, bl, 1.2);
  return <AbsoluteFill>
    <NumHead n={1} label="شرط ۱: سناریوی پلن هفتگی هنوز معتبر" t={t} />
    <SVG><Sketch x={250} y={220} w={1100} h={580} k={pop(t, 0.1)} title="طلا · پانزده دقیقه" tf="M15" />
      <rect x={300} y={560} width={1000} height={130} rx={8} fill="rgba(212,175,55,0.16)" stroke={C.gold} strokeWidth={3} strokeDasharray="10 7" opacity={pop(t, 0.3)} />
      <text x={1290} y={600} textAnchor="start" direction="rtl" style={sv(26, 900, C.gold2)} opacity={pop(t, 0.3)}>ناحیه اصلی روزانه</text>
      <line x1={300} x2={1300} y1={520} y2={520} stroke={C.red} strokeWidth={3} strokeDasharray="8 6" opacity={pop(t, 0.4)} /><text x={310} y={510} style={sv(24, 900, C.red)} opacity={pop(t, 0.4)}>حد ضرر</text>
      <Path pts={P.map((q, i) => [q[0], q[1], seg(d, P.length - 1, i - 1)])} w={6} c={C.gold2} o={1 - 0.6 * alt} />
      <XMark x={720} y={520} k={pop(t, sl)} r={30} /><Check x={790} y={640} k={pop(t, zn)} r={32} />
      {alt > 0 && <g opacity={alt}><path d="M 960 480 L 1040 540 L 1100 620 L 1160 720" fill="none" stroke={C.red} strokeWidth={6} strokeDasharray="14 9" strokeDashoffset={-((t * 40) % 46)} />
        <rect x={1140} y={700} width={36} height={60} rx={4} fill={C.red} /></g>}</SVG>
    <Hypo x={1200} y={760} />
    <div style={{ position: 'absolute', left: 1400, top: 250, width: 420, display: 'flex', flexDirection: 'column', gap: 16, ...rtl }}>
      <Pill text="حد ضرر خورده ✗" k={pop(t, sl)} size={30} tone={C.red} color={C.ink} />
      <Pill text="ناحیه روزانه شکسته نشده ✓" k={pop(t, zn)} size={30} tone={C.green} color={C.green} />
      <Pill text="اگر زیر ناحیه بسته شد…" k={pop(t, bl)} size={30} tone={C.red} color={C.ink} /></div>
    {t > vd - 0.1 && <StampLabel text="سناریو باطل" tone={C.red} at={vd} x={1620} y={560} size={56} rot={-6} />}
    <Chip text="ورود دوباره ممنوع" k={pop(t, bn)} x={1440} y={680} size={34} tone={C.red} color={C.red} icon={<Stop s={36} />} />
  </AbsoluteFill>;
}
// ---- 13. condition 2: a new structure: after the stop, a new liquidity grab and a new break of structure (not just a bounce) ----
export function cond2({ shot }) {
  const t = useT(), nw = e_(shot, 'new', 0.6), lq = e_(shot, 'liq', 2.4), bo = e_(shot, 'bos', 4.4), on = e_(shot, 'only', 6.4), cf = e_(shot, 'conf', 8.6);
  const P = [[300, 360], [380, 420], [460, 400], [540, 500], [600, 470], [660, 560], [740, 450], [800, 480], [880, 380], [980, 320]], d = prog(t, 0.3, Math.max(3, bo - 0.1));
  return <AbsoluteFill>
    <NumHead n={2} label="شرط ۲: یک ساختار جدید شکل گرفته" t={t} />
    <SVG><Sketch x={250} y={220} w={820} h={580} k={pop(t, 0.1)} title="بعد از خوردن حد ضرر" tf="M5" />
      <line x1={280} x2={1040} y1={530} y2={530} stroke={C.blue} strokeWidth={3} strokeDasharray="8 6" opacity={pop(t, lq)} /><Liq x={560} y={540} w={180} rows={1} k={pop(t, lq)} eat={clamp((d - 0.5) / 0.15)} n={7} />
      <line x1={600} x2={1040} y1={450} y2={450} stroke={C.green} strokeWidth={4} opacity={pop(t, nw)} />
      {t > bo && <g opacity={pop(t, bo)}><rect x={840} y={404} width={150} height={40} rx={8} fill="rgba(13,17,23,0.9)" stroke={C.green} strokeWidth={2} /><text x={915} y={432} textAnchor="middle" style={nv(24, C.green, 800)}>BOS</text></g>}
      <Path pts={P.map((q, i) => [q[0], q[1], seg(d, P.length - 1, i - 1)])} w={6} c={C.gold2} />
      <g opacity={pop(t, on)}><rect x={1110} y={360} width={520} height={300} rx={18} fill="#131722" stroke="rgba(230,50,18,0.5)" strokeWidth={2} />
        <path d="M 1150 470 L 1230 560 L 1310 600 L 1390 540 L 1450 520 L 1520 545 L 1590 525" fill="none" stroke={C.mute} strokeWidth={5} strokeDasharray={520} strokeDashoffset={520 * (1 - prog(t, on, 1.2))} />
        <line x1={1140} x2={1610} y1={450} y2={450} stroke={C.green} strokeWidth={3} strokeDasharray="8 6" />
        <text x={1600} y={400} textAnchor="start" direction="rtl" style={sv(28, 900, C.red)}>فقط برگشته ✗</text></g>
      <XMark x={1560} y={610} k={pop(t, on + 1.2)} r={30} /></SVG>
    <Hypo x={900} y={760} />
    <div style={{ position: 'absolute', left: 1110, top: 250, width: 520, display: 'flex', gap: 14, flexDirection: 'column', ...rtl }}>
      <Pill text="نقدینگی جدید جمع شد" k={pop(t, lq)} size={28} tone={C.blue} color={C.ink} />
      <Pill text="دوباره ساختار شکست = تأیید جدید" k={pop(t, bo)} size={28} tone={C.green} color={C.green} /></div>
    <Chip text="سناریو معتبر · ساختار جدید" k={pop(t, cf)} y={700} size={38} tone={C.gold} color={C.gold2} />
  </AbsoluteFill>;
}
// ---- 14 (PAPER). condition 3: the seven-step checklist from scratch, not from the old analysis, as if it were the first trade of the day ----
export function cond3({ shot }) {
  const t = useT(), fr = e_(shot, 'fresh', 0.8), no = e_(shot, 'notold', 2.6), fs = e_(shot, 'first', 4.6), er = prog(t, fr, 1.2);
  return <AbsoluteFill style={DESK}>
    <NumHead n={3} label="شرط ۳: چک‌لیست هفت‌قدمی از اول" t={t} />
    <div style={sheet(620, 230, 680, 600, t, 0.1, -0.8)}>
      <div style={{ ...txt(34, 900, '#3A2E10'), borderBottom: '3px solid rgba(90,74,26,0.35)', paddingBottom: 8 }}>چک‌لیست ورود</div>
      {STEP7.map((s, i) => { const old = er < (i + 1) / 7, fresh = t > fs + 0.6 + i * 0.32;
        return <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, height: 66, borderBottom: '2px solid rgba(90,74,26,0.15)' }}>
          <span style={{ width: 34, height: 34, borderRadius: 7, border: '3px solid #5A4A1A', ...center, flex: 'none' }}>{(old && t < fr + 1.4) || fresh ? <Ico n="check" s={26} c={old && !fresh ? '#8A8A8A' : '#1E7A6E'} sw={13} /> : null}</span>
          <span style={txt(30, 800, '#3A2E10')}>{`${faNum(i + 1)}. ${s}`}</span></div>; })}
      {er > 0 && er < 1 && <div style={{ position: 'absolute', left: 40, top: 70 + 66 * 7 * er - 30, width: 80, height: 50, borderRadius: 10, background: '#E98AA0', boxShadow: '0 6px 12px rgba(0,0,0,0.35)' }} />}</div>
    <div style={{ position: 'absolute', left: 1340, top: 300, width: 460, display: 'flex', flexDirection: 'column', gap: 18, ...rtl }}>
      <Pill text="پاک کن · از اول" k={pop(t, fr)} size={32} tone={C.gold} color={C.gold2} />
      <Pill text="نه بر اساس تحلیل قبلی ✗" k={pop(t, no)} size={30} tone={C.red} color={C.ink} />
      <Pill text="انگار اولین معامله روز است" k={pop(t, fs)} size={30} tone={C.green} color={C.green} style={{ whiteSpace: 'normal' }} /></div>
  </AbsoluteFill>;
}
// ---- 15 (UI). condition 4: still inside the time window; after 11:00, no re-entry ----
export function cond4({ shot }) {
  const t = useT(), wn = e_(shot, 'win', 0.8), el = e_(shot, 'eleven', 2.6), no = e_(shot, 'none', 4.4), h = 9.2 + 2.3 * ease(prog(t, 0.3, Math.max(2.5, no - 0.3))), late = h > 11;
  return <AbsoluteFill>
    <NumHead n={4} label="شرط ۴: هنوز در پنجره زمانی هستی" t={t} />
    <SVG><Axis y={600} k={pop(t, 0.2)} band={prog(t, wn, 0.8)} bandLab={pop(t, wn + 0.4)} />
      <Mark h={11} y={600} lab="۱۱:۰۰" k={pop(t, el)} c={C.red} />
      <g transform={`translate(${hx(h)} 600)`}><line y1={-300} y2={0} stroke={late ? C.red : C.green} strokeWidth={5} /><circle cy={-300} r={14} fill={late ? C.red : C.green} /></g>
      <Clock x={hx(h)} y={230} r={70} h={Math.floor(h)} m={(h % 1) * 60} k={pop(t, 0.4)} warn={late} />
      {late && <XMark x={hx(h) + 110} y={400} k={pop(t, no)} r={44} />}</SVG>
    <Chip text="بعد از ساعت ۱۱: ورود دوباره نداریم" k={pop(t, no)} y={700} size={38} tone={C.red} color={C.ink} icon={<Stop s={38} />} />
  </AbsoluteFill>;
}
// ---- 16 (STAT). condition 5: at most the second attempt; if the second loses too, the day is over (the two-loss rule) ----
export function cond5({ shot }) {
  const t = useT(), sc = e_(shot, 'second', 0.6), tw = e_(shot, 'two', 2.4), ls = e_(shot, 'loss', 4.4), ov = e_(shot, 'over', 6.2), rl = e_(shot, 'rule', 8);
  const att = (x, at, lab, lost) => { const k = pop(t, at); return <div style={{ position: 'absolute', left: x, top: 280, width: 380, height: 300, ...glass(lost ? C.red : C.gold), opacity: k, transform: `translateY(${(1 - k) * 30}px)`, ...center, flexDirection: 'column', gap: 14, ...rtl }}>
    <span style={txt(40, 900, C.ink)}>{lab}</span><span style={{ fontFamily: NUM, fontWeight: 900, fontSize: 84, color: lost ? C.red : C.mute, direction: 'ltr' }}>{lost ? '−1R' : '?'}</span></div>; };
  return <AbsoluteFill>
    <NumHead n={5} label="شرط ۵: حداکثر دومین تلاش" t={t} />
    {att(280, sc - 0.4, 'تلاش ۱', true)}{att(760, tw, 'تلاش ۲', t > ls)}
    <div style={{ position: 'absolute', left: 1240, top: 300, width: 400, height: 260, ...center, flexDirection: 'column', gap: 10, opacity: pop(t, ov), ...rtl }}>
      <svg width={300} height={200}><Laptop x={150} y={110} s={1} k={1} lid={1 - ease(prog(t, ov, 0.9))} /></svg><span style={txt(40, 900, C.red)}>آن روز تمام است</span></div>
    <Big text="حداکثر ۲ تلاش" k={pop(t, tw)} y={610} size={70} color={C.gold2} />
    <Chip text="همان قانون دو ضرر" k={pop(t, rl)} y={720} size={34} tone={C.gold} color={C.gold2} />
  </AbsoluteFill>;
}
// ---- 17. the revenge trade, signs 1 and 2: entering seconds or minutes after the stop, at the same price or worse ----
export function signsA({ shot }) {
  const t = useT(), lk = e_(shot, 'look', 0.4), kn = e_(shot, 'know', 1.6), s1 = e_(shot, 's1', 3), s2 = e_(shot, 's2', 8), wr = e_(shot, 'worse', 10);
  return <AbsoluteFill>
    <Chip text="نشانه انتقام: عجله · حجم بیشتر · عصبانیت" k={pop(t, kn)} y={120} size={36} tone={C.red} color={C.ink} />
    <div style={{ position: 'absolute', left: 1080, top: 230, width: 640, height: 520, ...glass(t > s1 ? C.red : 'rgba(255,255,255,0.15)'), opacity: pop(t, s1 - 0.3), ...rtl }}>
      <div style={{ position: 'absolute', right: 26, top: 20, display: 'flex', gap: 14, alignItems: 'center' }}><Badge text="۱" size={30} /><span style={txt(34, 900, C.ink)}>ورود چند ثانیه بعد از حد ضرر</span></div>
      <Stopwatch x={320} y={300} r={130} t={t} at={s1 + 0.3} secs={8} dur={1.8} tone={C.red} label="بدون صبر برای ساختار جدید" /></div>
    <div style={{ position: 'absolute', left: 200, top: 230, width: 820, height: 520, ...glass(t > s2 ? C.red : 'rgba(255,255,255,0.15)'), opacity: pop(t, s2 - 0.3), ...rtl }}>
      <div style={{ position: 'absolute', right: 26, top: 20, display: 'flex', gap: 14, alignItems: 'center' }}><Badge text="۲" size={30} /><span style={txt(34, 900, C.ink)}>همان قیمت یا حتی بدتر</span></div>
      <svg width={820} height={520}><line x1={60} x2={760} y1={330} y2={330} stroke={C.mute} strokeWidth={3} strokeDasharray="10 8" /><text x={70} y={318} style={sv(24, 900, C.mute)}>ورود اول</text>
        <Path pts={[[80, 360], [200, 300], [320, 340], [420, 420], [520, 300], [620, 240], [720, 200]].map((q, i) => [q[0], q[1], seg(prog(t, s2, 2.4), 6, i - 1)])} w={6} c={C.gold2} />
        <g opacity={pop(t, wr)}><circle cx={620} cy={240} r={16} fill={C.red} /><text x={600} y={210} textAnchor="end" direction="rtl" style={sv(28, 900, C.red)}>ورود دوم: بدتر</text></g></svg>
      <div style={{ position: 'absolute', left: 30, bottom: 20, ...txt(28, 900, C.red), opacity: pop(t, s2 + 1.2) }}>«فقط چون قیمت دارد می‌رود»</div></div>
    <Big text="معامله انتقامی چه شکلی است؟" k={pop(t, lk) * (1 - pop(t, s1 - 0.5))} y={420} size={60} />
  </AbsoluteFill>;
}
// ---- 18. signs 3 to 5: a bigger lot to win the loss back, a closer stop or none, anger: «the market is against me» ----
export function signsB({ shot }) {
  const t = useT(), s3 = 0.3, s4 = e_(shot, 's4', 4), ns = e_(shot, 'nosl', 6), s5 = e_(shot, 's5', 8), en = e_(shot, 'enemy', 10), lot = 1 + ease(prog(t, s3 + 0.6, 1.4));
  const col = (x, at, n, title, body) => { const k = pop(t, at); return <div style={{ position: 'absolute', left: x, top: 220, width: 500, height: 520, ...glass(C.red), opacity: 0.15 + 0.85 * k, transform: `translateY(${(1 - k) * 30}px)`, ...rtl }}>
    <div style={{ position: 'absolute', right: 24, top: 20, display: 'flex', gap: 12, alignItems: 'center' }}><Badge text={faNum(n)} size={30} /><span style={txt(32, 900, C.ink)}>{title}</span></div>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 100, bottom: 20, ...center, flexDirection: 'column', gap: 18 }}>{body}</div></div>; };
  return <AbsoluteFill>
    {col(1220, s3, 3, 'حجم بیشتر', <><span style={{ fontFamily: NUM, fontWeight: 900, fontSize: 120, color: C.red, direction: 'ltr' }}>{`×${lot.toFixed(1)}`}</span><span style={{ ...txt(30, 800, C.mute), whiteSpace: 'normal', textAlign: 'center' }}>تا ضرر قبلی سریع جبران شود</span></>)}
    {col(710, s4, 4, 'حد ضرر نزدیک‌تر یا هیچ', <svg width={420} height={300}><line x1={40} x2={380} y1={110} y2={110} stroke={C.gold2} strokeWidth={4} /><text x={44} y={98} style={sv(24, 900, C.gold2)}>ورود</text>
      <line x1={40} x2={380} y1={110 + 140 - 100 * prog(t, s4 + 0.4, 1)} y2={110 + 140 - 100 * prog(t, s4 + 0.4, 1)} stroke={C.red} strokeWidth={4} strokeDasharray="10 7" opacity={1 - pop(t, ns)} />
      <g opacity={pop(t, ns)}><text x={210} y={240} textAnchor="middle" direction="rtl" style={sv(36, 900, C.red)}>بدون حد ضرر!</text></g></svg>)}
    {col(200, s5, 5, 'حس عصبانیت', <><div style={{ transform: `rotate(${4 * Math.sin(t * 9) * pop(t, s5)}deg)` }}><Ic n="angry" s={150} c={C.red} sw={6} /></div>
      <div style={{ ...glass(C.red), padding: '10px 22px 14px', ...txt(28, 900, C.ink), opacity: pop(t, en) }}>«بازار با من دشمنی دارد»</div></>)}
  </AbsoluteFill>;
}
// ---- 19. if you see even one of them in yourself: stop. This is not a re-entry, it is revenge ----
export function stopHand({ shot }) {
  const t = useT(), st = e_(shot, 'stop', 1.4), nr = e_(shot, 'notre', 3.2), rv = e_(shot, 'rev', 5), k = pop(t, st);
  return <AbsoluteFill>
    <Big text="اگر حتی یکی را در خودت دیدی…" k={pop(t, 0.2)} y={130} size={54} />
    <SVG><g transform={`translate(960 430) scale(${0.6 + 0.4 * k})`} opacity={k}>
      <polygon points="-150,-62 -62,-150 62,-150 150,-62 150,62 62,150 -62,150 -150,62" fill={C.red} stroke="#fff" strokeWidth={10} style={{ filter: `drop-shadow(0 0 ${20 + 12 * Math.sin(t * 4)}px rgba(230,50,18,0.6))` }} />
      <text y={22} textAnchor="middle" direction="rtl" style={sv(64, 900, '#fff')}>دست نگه دار</text></g></SVG>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 640, ...center, gap: 30, ...rtl }}>
      <div style={{ position: 'relative', opacity: pop(t, nr) }}><Pill text="این ورود دوباره نیست" k={1} size={38} tone="rgba(255,255,255,0.2)" color={C.mute} />
        <div style={{ position: 'absolute', left: 10, right: 10, top: '50%', height: 5, background: C.red, transform: `scaleX(${prog(t, nr + 0.4, 0.5)})`, transformOrigin: 'right' }} /></div></div>
    {t > rv - 0.1 && <StampLabel text="انتقام است" tone={C.red} at={rv} x={960} y={770} size={72} rot={-5} />}
  </AbsoluteFill>;
}
// ---- 21 (CHART). first entry 9:50 after a five-minute break of structure; stop below the London low; price takes the low: −1% ----
export function goldEntry1({ shot }) {
  const t = useT(), tm = e_(shot, 'time', 0.5), bo = e_(shot, 'bos', 2), sl = e_(shot, 'sl', 4), dn = e_(shot, 'down', 6.4), ht = e_(shot, 'hit', 8.4), ls = e_(shot, 'loss', 10);
  const up = 8 + 3 * prog(t, 0.2, Math.max(1.5, bo)) + 4.2 * prog(t, dn - 0.2, Math.max(1.6, ht - dn + 0.4));
  return <AbsoluteFill>
    <GoldChart t={t} upTo={up} levels={[london(0.3), { i0: 6, i1: 12, price: 4124.5, kind: 'bos', label: 'BOS', at: bo }, { i0: 10, i1: 33, price: 4126, kind: 'high', label: 'ورود ۱', at: sl - 0.8 }, { i0: 10, i1: 33, price: 4115.5, kind: 'sl', label: 'حد ضرر', at: sl, below: true }]} />
    <div style={{ position: 'absolute', left: 110 + gx(10) - 60, top: 246 + gy(4130), width: 120, textAlign: 'center', ...txt(26, 900, C.gold2), opacity: pop(t, tm), background: 'rgba(13,17,23,0.85)', border: `2px solid ${C.gold2}`, borderRadius: 10 }}>۹:۵۰</div>
    {t > ht && <div style={{ position: 'absolute', left: 110, top: 200, width: 1300, height: 600, borderRadius: 18, boxShadow: `inset 0 0 ${80 * (1 - prog(t, ht, 1.2))}px rgba(230,50,18,0.7)`, pointerEvents: 'none' }} />}
    <SideList title="ورود اول" rows={['شکست ساختار در ۵ دقیقه', 'حد ضرر زیر کف لندن', 'کف لندن زده شد', 'حد ضرر خورد']} n={t > ht ? 4 : t > dn ? 3 : t > sl ? 2 : 1} t={t} tick={1e9} x={1440} y={230} w={400} size={24} />
    <Big text="۱٪− ضرر" k={pop(t, ls)} y={600} size={70} color={C.red} x={1430} w={420} />
  </AbsoluteFill>;
}
// ---- 22 (MAP). wait: price took the London low but it is still inside the daily order block, so the scenario is valid: condition 1 ✓ ----
export function goldInsideOB({ shot }) {
  const t = useT(), se = e_(shot, 'see', 1), ld = e_(shot, 'london', 2.4), ins = e_(shot, 'inside', 4.6), vl = e_(shot, 'valid', 6.6), k1 = e_(shot, 'k1', 8.4);
  const z = ease(prog(t, se, 1.4));
  return <AbsoluteFill>
    <Chip text="حالا صبر می‌کنیم…" k={pop(t, 0.2)} x={260} y={130} size={34} icon={<Ic n="pause" s={34} c={C.gold2} sw={9} />} />
    <SVG><Sketch x={250} y={210} w={1100} h={590} k={pop(t, 0.1)} title="طلا · روزانه ← پنج دقیقه" tf="D1" />
      <g transform={`translate(${800 - 140 * z} ${505 - 40 * z}) scale(${1 + 0.35 * z}) translate(-800 -505)`}>
        <rect x={330} y={520} width={940} height={170} rx={8} fill="rgba(212,175,55,0.17)" stroke={C.gold} strokeWidth={3} strokeDasharray="10 7" opacity={pop(t, 0.3)} />
        <text x={1260} y={560} textAnchor="start" direction="rtl" style={sv(26, 900, C.gold2)} opacity={pop(t, 0.3)}>اردر بلاک روزانه</text>
        <line x1={330} x2={1270} y1={480} y2={480} stroke={C.blue} strokeWidth={3} strokeDasharray="8 6" opacity={pop(t, ld)} /><text x={340} y={470} style={sv(24, 900, C.blue)} opacity={pop(t, ld)}>کف لندن</text>
        <Path pts={[[360, 330], [460, 380], [560, 350], [660, 440], [740, 560], [800, 590], [860, 545]].map((q, i) => [q[0], q[1], seg(prog(t, 0.4, Math.max(2, ld)), 6, i - 1)])} w={6} c={C.gold2} />
        <Ring x={800} y={590} at={ins} t={t} c={C.green} r0={14} dr={70} />
        {t > ins && <circle cx={800} cy={590} r={14} fill={C.green} opacity={pop(t, ins)} />}</g></SVG>
    <Hypo x={1200} y={770} />
    <div style={{ position: 'absolute', left: 1400, top: 260, width: 420, display: 'flex', flexDirection: 'column', gap: 18, ...rtl }}>
      <Pill text="کف لندن را زد" k={pop(t, ld)} size={30} tone={C.blue} color={C.ink} />
      <Pill text="اما هنوز داخل اردر بلاک روزانه" k={pop(t, ins)} size={28} tone={C.green} color={C.green} style={{ whiteSpace: 'normal' }} />
      <Pill text="پس سناریو معتبر است" k={pop(t, vl)} size={30} tone={C.gold} color={C.gold2} />
      <Pill text="شرط ۱ ✓" k={pop(t, k1)} size={40} tone={C.green} color={C.green} /></div>
  </AbsoluteFill>;
}
// ---- 23 (CHART). 10:20: price comes back and breaks a new high on five minutes: condition 2 ✓ ----
export function goldBOS2({ shot }) {
  const t = useT(), bk = e_(shot, 'back', 0.6), bo = e_(shot, 'bos', 2.4), k2 = e_(shot, 'k2', 4.4), up = 15.2 + 1.8 * prog(t, bk - 0.2, Math.max(1.4, bo - bk + 0.6));
  return <AbsoluteFill>
    <GoldChart t={t} upTo={up} levels={[london(-1), { i0: 10, i1: 33, price: 4115.5, kind: 'sl', label: 'حد ضرر ۱ خورد', at: -1, below: true }, { i0: 13, i1: 20, price: 4122, kind: 'bos', label: 'BOS جدید', at: bo }]} marks={[{ i: 15, kind: 'low', label: 'کف جدید', at: 0.4 }]} />
    <div style={{ position: 'absolute', left: 110 + gx(16) - 60, top: 246 + gy(4130), width: 120, textAlign: 'center', ...txt(26, 900, C.gold2), opacity: pop(t, bk), background: 'rgba(13,17,23,0.85)', border: `2px solid ${C.gold2}`, borderRadius: 10 }}>۱۰:۲۰</div>
    <div style={{ position: 'absolute', left: 1450, top: 260, width: 380, display: 'flex', flexDirection: 'column', gap: 18, ...rtl }}>
      <Pill text="قیمت برگشت" k={pop(t, bk)} size={32} /><Pill text="سقف جدید شکست: ساختار تازه" k={pop(t, bo)} size={28} tone={C.green} color={C.green} style={{ whiteSpace: 'normal' }} />
      <Pill text="شرط ۲ ✓" k={pop(t, k2)} size={40} tone={C.green} color={C.green} /></div>
  </AbsoluteFill>;
}
// ---- 24 (UI). the checklist from scratch 7/7 (condition 3), 10:20 is inside the window (4), the second attempt (5) ----
export function goldTicks({ shot }) {
  const t = useT(), k3 = e_(shot, 'k3', 2), tm = e_(shot, 'time', 3.6), k4 = e_(shot, 'k4', 5), sc = e_(shot, 'second', 6.6), k5 = e_(shot, 'k5', 8);
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 220, top: 180, width: 560, borderRadius: 22, ...glass(C.gold), padding: '20px 30px 24px', opacity: pop(t, 0.1), ...rtl }}>
      <div style={txt(34, 900, C.gold2)}>چک‌لیست از اول</div>
      {STEP7.map((s, i) => { const on = t > 0.4 + i * 0.22; return <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 10 }}><OkBox on={on} /><span style={txt(28, 800, on ? C.ink : C.mute)}>{s}</span></div>; })}
      <div style={{ marginTop: 14, ...txt(40, 900, C.green), opacity: pop(t, 2.2) }}>۷ از ۷</div></div>
    <SVG><Clock x={1000} y={420} r={110} h={10} m={20} k={pop(t, tm)} /><text x={1000} y={590} textAnchor="middle" direction="rtl" style={sv(34, 900, C.green)} opacity={pop(t, tm + 0.3)}>۱۰:۲۰ · داخل پنجره</text>
      {[0, 1].map(i => <g key={i} opacity={pop(t, sc + i * 0.3)} transform={`translate(${920 + i * 160} 680)`}><rect x={-60} y={-34} width={120} height={68} rx={14} fill={i ? 'rgba(232,201,106,0.2)' : 'rgba(230,50,18,0.25)'} stroke={i ? C.gold2 : C.red} strokeWidth={3} /><text y={12} textAnchor="middle" direction="rtl" style={sv(26, 900, C.ink)}>{`تلاش ${faNum(i + 1)}`}</text></g>)}</SVG>
    <SideList title="۵ شرط ورود دوباره" rows={COND} n={t > k5 ? 6 : t > k4 ? 5 : t > k3 ? 4 : 3} t={t} tick={1e9} x={1380} y={210} w={440} size={28} />
  </AbsoluteFill>;
}
const OkBox = ({ on }) => <span style={{ width: 34, height: 34, borderRadius: 8, border: `3px solid ${on ? C.green : C.mute}`, ...center, flex: 'none', background: on ? 'rgba(38,166,154,0.2)' : 'transparent' }}>{on && <Ico n="check" s={26} c={C.green} sw={13} />}</span>;
// ---- 25 (CHART). the re-entry with the same 1% risk, stop below the new low; this time price moves and hits the target: 3R ----
export function goldReentry({ shot }) {
  const t = useT(), rk = e_(shot, 'risk', 0.4), nm = e_(shot, 'nomore', 1.6), sl = e_(shot, 'sl', 2.6), mv = e_(shot, 'move', 4.6), tp = e_(shot, 'tp', 7), r3 = e_(shot, 'r3', 8.4);
  const up = 17 + 14.8 * prog(t, mv - 0.2, Math.max(2, tp - mv + 0.4));
  return <AbsoluteFill>
    <GoldChart t={t} upTo={up} frame={C.green} levels={[{ i0: 17, i1: 33, price: 4121, kind: 'high', label: 'ورود ۲', at: rk }, { i0: 17, i1: 33, price: 4111.5, kind: 'sl', label: 'حد ضرر', at: sl, below: true }, { i0: 17, i1: 33, price: 4149.5, kind: 'tp', label: 'هدف ۳R', at: sl + 0.5 }]} marks={[{ i: 15, kind: 'low', label: 'کف جدید', at: -1 }]} />
    {t > tp && <div style={{ position: 'absolute', left: 110, top: 200, width: 1300, height: 600, borderRadius: 18, boxShadow: `inset 0 0 ${80 * (1 - prog(t, tp, 1.4))}px rgba(38,166,154,0.8)`, pointerEvents: 'none' }} />}
    <div style={{ position: 'absolute', left: 1450, top: 240, width: 380, display: 'flex', flexDirection: 'column', gap: 18, ...rtl }}>
      <Pill text="همان ریسک ۱٪" k={pop(t, rk)} size={32} tone={C.gold} color={C.gold2} /><Pill text="نه بیشتر" k={pop(t, nm)} size={32} tone={C.red} color={C.ink} />
      <Pill text="حد ضرر زیر کف جدید" k={pop(t, sl)} size={30} /></div>
    <Big text="+۳R" k={pop(t, r3)} y={600} size={110} color={C.green} x={1430} w={420} />
  </AbsoluteFill>;
}
// ---- 26 (STAT). the day: −1% and +3%, in total +2% ----
export function dayResult({ shot }) {
  const t = useT(), m1 = e_(shot, 'm1', 0.6), k1 = e_(shot, 'k1', 2), tot = e_(shot, 'total', 3.6), Y0 = 520;
  const bar = (x, v, at, lab, col) => { const h = 90 * Math.abs(v) * ease(prog(t, at, 0.8)); return <g opacity={pop(t, at)}><rect x={x - 90} y={v > 0 ? Y0 - h : Y0} width={180} height={h} rx={12} fill={col} />
    <text x={x} y={v > 0 ? Y0 - h - 20 : Y0 + h + 54} textAnchor="middle" style={nv(52, col, 900)}>{(v > 0 ? '+' : '−') + Math.abs(v) + '%'}</text><text x={x} y={v > 0 ? Y0 + 50 : Y0 - 22} textAnchor="middle" direction="rtl" style={sv(30, 900, C.ink)}>{lab}</text></g>; };
  return <AbsoluteFill>
    <Chip text="نتیجه روز" k={pop(t, 0.1)} y={120} size={42} />
    <SVG><line x1={400} x2={1520} y1={Y0} y2={Y0} stroke="rgba(237,230,214,0.4)" strokeWidth={3} />
      {bar(640, -1, m1, 'ورود ۱', C.red)}{bar(960, 3, k1, 'ورود ۲', C.green)}{bar(1280, 2, tot, 'مجموع', C.gold2)}
      {t > tot + 0.8 && <Spark x={1280} y={Y0 - 200 + 6 * Math.sin(t * 3)} s={1.2} k={pop(t, tot + 0.8)} />}</SVG>
  </AbsoluteFill>;
}
// ---- 27 (CHART). the revenge version: right after the stop, angry, double size; price was still going lower: the second stop, −2% ----
export function goldRevenge({ shot }) {
  const t = useT(), ht = e_(shot, 'hit', 2.4), an = e_(shot, 'anger', 3.6), db = e_(shot, 'double', 4.8), lw = e_(shot, 'lower', 6.6), h2 = e_(shot, 'hit2', 9.4), tw = e_(shot, 'two', 11);
  const up = 14 + 0.9 * prog(t, 0.3, Math.max(1, ht)) + 0.3 * prog(t, lw, Math.max(1, h2 - lw));
  const RV = [...GC.slice(0, 15), { o: 4114, c: 4108.5, h: 4114.6, l: 4107.2 }];
  return <AbsoluteFill>
    <Platform x={110} y={200} w={1300} h={600} sym="XAUUSD" tf="M5" frame={C.red} name="اگر انتقام گرفته بودی…">
      <StructChart t={t} cs={t > lw ? RV : GC} upTo={up} view={GV} w={1300} h={524} zones={[{ i0: 0, i1: 33, p0: 4106, p1: 4114, at: -1, col: C.gold, label: 'اردر بلاک روزانه', labelY: gy(4106) - 12 }]}
        levels={[{ i0: 10, i1: 33, price: 4115.5, kind: 'sl', label: 'حد ضرر ۱', at: -1, below: true }, { i0: 14, i1: 33, price: 4114, kind: 'high', label: 'خرید ×۲', at: db }, { i0: 14, i1: 33, price: 4110.5, kind: 'sl', label: 'حد ضرر ۲', at: db + 0.4, below: true }]} /></Platform>
    {t > h2 && <div style={{ position: 'absolute', left: 110, top: 200, width: 1300, height: 600, borderRadius: 18, boxShadow: `inset 0 0 ${90 * (1 - prog(t, h2, 1.2))}px rgba(230,50,18,0.8)`, pointerEvents: 'none' }} />}
    <div style={{ position: 'absolute', left: 1450, top: 230, width: 380, display: 'flex', flexDirection: 'column', gap: 16, ...rtl }}>
      <Pill text="حد ضرر خورد" k={pop(t, ht)} size={30} tone={C.red} color={C.ink} />
      <Pill text="همان لحظه، با عصبانیت" k={pop(t, an)} size={30} tone={C.red} color={C.ink} icon={<Ic n="angry" s={34} c={C.red} sw={8} />} />
      <Pill text="دو برابر حجم" k={pop(t, db)} size={30} tone={C.red} color={C.red} />
      <Pill text="قیمت هنوز پایین‌تر می‌رفت" k={pop(t, lw)} size={28} /></div>
    <Big text="۲٪− دیگر" k={pop(t, tw)} y={640} size={64} color={C.red} x={1430} w={420} />
  </AbsoluteFill>;
}
// ---- 28 (STAT). down 3%, no patience left for the right entry: the real chance (the +3R move) is missed ----
export function missedChance({ shot }) {
  const t = useT(), th = e_(shot, 'three', 0.4), pt = e_(shot, 'patience', 2.2), lo = e_(shot, 'lost', 4.4);
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 260, top: 200, width: 600, height: 460, ...glass(C.red), opacity: pop(t, th), ...center, flexDirection: 'column', gap: 16, ...rtl }}>
      <span style={txt(36, 900, C.ink)}>مسیر انتقام</span><span style={{ fontFamily: NUM, fontWeight: 900, fontSize: 130, color: C.red, direction: 'ltr' }}>−3%</span>
      <div style={{ width: 420, height: 26, borderRadius: 13, background: 'rgba(255,255,255,0.1)', overflow: 'hidden', opacity: pop(t, pt) }}><div style={{ width: `${100 - 92 * prog(t, pt, 1.4)}%`, height: '100%', background: C.gold2 }} /></div>
      <span style={{ ...txt(28, 800, C.mute), opacity: pop(t, pt) }}>حوصله صبر برای ورود درست</span></div>
    <div style={{ position: 'absolute', left: 1060, top: 200, width: 600, height: 460, ...glass(t > lo ? 'rgba(255,255,255,0.2)' : C.green), opacity: 0.25 + 0.75 * pop(t, lo), ...center, flexDirection: 'column', gap: 16, filter: `grayscale(${prog(t, lo + 0.6, 1)})`, ...rtl }}>
      <span style={txt(36, 900, C.ink)}>فرصت واقعی ساعت ۱۰:۲۰</span><span style={{ fontFamily: NUM, fontWeight: 900, fontSize: 130, color: C.green, direction: 'ltr' }}>+3R</span></div>
    {t > lo + 0.5 && <StampLabel text="از دست رفت" tone={C.red} at={lo + 0.5} x={1360} y={430} size={64} rot={-8} />}
  </AbsoluteFill>;
}
// ---- 29. the difference between the two was only twenty minutes of waiting, for the new structure ----
export function twentyMin({ shot }) {
  const t = useT(), tw = e_(shot, 'twenty', 0.8), st = e_(shot, 'struct', 3), p = ease(prog(t, tw, 2.4));
  return <AbsoluteFill>
    <SVG><g transform="translate(960 430)" opacity={pop(t, 0.2)}><circle r={200} fill="rgba(13,17,23,0.85)" stroke={C.gold2} strokeWidth={8} />
      <path d={`M 0 0 L 0 -184 A 184 184 0 0 1 ${184 * Math.sin(2 * Math.PI * p / 3)} ${-184 * Math.cos(2 * Math.PI * p / 3)} Z`} fill="rgba(232,201,106,0.3)" />
      <line x1={0} y1={0} x2={150 * Math.sin(2 * Math.PI * p / 3)} y2={-150 * Math.cos(2 * Math.PI * p / 3)} stroke={C.ink} strokeWidth={8} strokeLinecap="round" /><circle r={12} fill={C.gold2} />
      <text y={110} textAnchor="middle" style={nv(64, C.gold2, 900)}>{`${Math.round(20 * p)}′`}</text></g></SVG>
    <Big text="فقط ۲۰ دقیقه صبر" k={pop(t, tw)} y={120} size={64} color={C.gold2} />
    <Chip text="صبر برای ساختار جدید" k={pop(t, st)} y={690} size={40} tone={C.green} color={C.green} />
  </AbsoluteFill>;
}
// ---- 30. re-entry is never a must: all five conditions ticked, but you are not calm: do not enter; no trade is worth your peace of mind ----
export function calmFirst({ shot }) {
  const t = useT(), nm = e_(shot, 'notmust', 0.6), fv = e_(shot, 'five', 2.4), cl = e_(shot, 'calm', 4.6), dn = e_(shot, 'dont', 6.4), wr = e_(shot, 'worth', 8.4);
  const bpm = t > cl ? 70 + 50 * prog(t, cl, 1) : 70, beat = Math.pow(Math.max(0, Math.sin(t * Math.PI * bpm / 60)), 8);
  return <AbsoluteFill>
    <Big text="ورود دوباره اجباری نیست" k={pop(t, nm)} y={120} size={60} color={C.gold2} />
    <div style={{ position: 'absolute', left: 1080, top: 250, width: 560, borderRadius: 22, ...glass(C.green), padding: '18px 26px', opacity: pop(t, fv), ...rtl }}>
      {COND.map((c, i) => <div key={i} style={{ display: 'flex', gap: 14, alignItems: 'center', marginTop: i ? 10 : 0, opacity: pop(t, fv + 0.2 + i * 0.15) }}><OkBox on /><span style={txt(30, 800, C.ink)}>{c}</span></div>)}</div>
    <SVG><g transform={`translate(560 430) scale(${1 + 0.12 * beat * pop(t, cl)})`} opacity={pop(t, cl)}><Heart x={0} y={0} s={4.2} c={C.red} /></g>
      <path d={`M 300 640 ${Array.from({ length: 24 }, (_, i) => `L ${300 + i * 22} ${640 - (i % 6 === 3 ? 60 * pop(t, cl) : 0)}`).join(' ')}`} fill="none" stroke={C.red} strokeWidth={4} opacity={pop(t, cl)} /></SVG>
    <div style={{ position: 'absolute', left: 300, top: 690, width: 540, textAlign: 'center', ...txt(34, 900, C.red), opacity: pop(t, cl) }}>آرام نیستی؟</div>
    {t > dn - 0.1 && <StampLabel text="وارد نشو" tone={C.red} at={dn} x={1360} y={620} size={64} rot={-6} />}
    <Chip text="هیچ معامله‌ای ارزش آرامش ذهنت را ندارد" k={pop(t, wr)} y={760} size={34} tone={C.gold} color={C.gold2} />
  </AbsoluteFill>;
}
