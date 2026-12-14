// Level 3, lessons 12 to 16 in one video: chapter 3 (the weekly journal review in five questions; lesson 14). One component per shot of
// tools/shots_data.py. Numbers are the narration's own example week; charts carry «مثال فرضی»; time runs left to right.
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { C, NUM, clamp, ease, prog, pop, useT, glass, faNum, StampLabel } from './kit.jsx';
import { center, txt, sv, nv, Ico, Platform, StructChart, makeCandles, TFC } from './kitL2.jsx';
import { rtl, Chip, SVG, Path, seg, Arrow, Check, XMark, Ring, Spark, Badge, NumHead, Pill, DESK, sheet, Box, Big, Hypo, Clock, Panel, Week, Person, Scale } from './scenes.jsx';
import { K, TN, GT, Ic, Glint, KLine, HandLine } from './s16kit.jsx';

const e_ = (shot, k, d) => K(shot, k, d);
const Q5 = ['عددها', 'طبق پلن', 'درستی پلن', 'اشتباه تکراری', 'یک قانون'];
const Book = ({ x, y, w = 420, h = 300, open = 0, dust = 0, t = 0, children = null }) => <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, perspective: 1400 }}>
  <div style={{ position: 'absolute', inset: 0, borderRadius: 10, background: '#F6EEDC', boxShadow: '0 18px 40px rgba(0,0,0,0.5)', padding: '26px 30px', overflow: 'hidden', ...rtl }}>{children}</div>
  <div style={{ position: 'absolute', inset: 0, borderRadius: 10, background: 'linear-gradient(160deg,#6B3E1E,#3E2410)', transformOrigin: 'right center', transform: `rotateY(${-170 * open}deg)`, boxShadow: '0 18px 40px rgba(0,0,0,0.5)', backfaceVisibility: 'hidden', ...center, flexDirection: 'column' }}>
    <span style={txt(40, 900, '#E8C96A')}>ژورنال</span>
    {dust > 0 && Array.from({ length: 26 }, (_, i) => <div key={i} style={{ position: 'absolute', left: `${(i * 37) % 100}%`, top: `${(i * 61) % 100}%`, width: 6 + (i % 4) * 3, height: 6 + (i % 4) * 3, borderRadius: '50%', background: 'rgba(200,190,170,0.5)', opacity: dust, transform: `translateY(${-6 * Math.sin(t * 0.8 + i)}px)` }} />)}
    {dust > 0 && <div style={{ position: 'absolute', inset: 0, background: `rgba(160,150,130,${0.35 * dust})`, borderRadius: 10 }} />}</div></div>;

// ---- 59. a journal that is never read again... is only a diary (the dusty closed book) ----
export function dustyJournal({ shot }) {
  const t = useT(), nv_ = e_(shot, 'never', 1.2), di = e_(shot, 'diary', 3.2), sp = 1 + ease(prog(t, 0.4, 3)) * 0.12;
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, transform: `scale(${sp})`, transformOrigin: '50% 55%' }}>
      <Book x={750} y={280} open={0} dust={pop(t, nv_)} t={t} /></div>
    <SVG>{Array.from({ length: 4 }, (_, i) => { const q = ((t * 0.25 + i / 4) % 1); return <path key={i} d={`M ${720 + i * 120} ${300 - q * 160} q 30 -20 60 0`} fill="none" stroke="rgba(200,200,200,0.35)" strokeWidth={3} opacity={(1 - q) * pop(t, nv_)} />; })}</SVG>
    <Big text="هیچ‌وقت دوباره خوانده نشده…" k={pop(t, nv_)} y={130} size={52} color={C.mute} />
    <Chip text="فقط یک دفترچه خاطرات است" k={pop(t, di)} y={690} size={42} tone={C.red} color={C.ink} />
  </AbsoluteFill>;
}
// ---- 60. writing is only half the work; the other half, the more important one, is reading (a bar that splits in two) ----
export function halfWork({ shot }) {
  const t = useT(), wr = e_(shot, 'write', 0.6), hf = e_(shot, 'half', 2.2), ot = e_(shot, 'other', 3.6), rd = e_(shot, 'read', 4.8);
  const half = (x, at, lab, ic, col) => { const k = pop(t, at); return <div style={{ position: 'absolute', left: x, top: 330, width: 640, height: 280, ...glass(col), opacity: 0.15 + 0.85 * k, transform: `translateY(${(1 - k) * 30}px)`, ...center, gap: 26, ...rtl }}>
    <Ic n={ic} s={110} c={col === C.gold ? C.gold2 : col} sw={6} /><span style={txt(60, 900, C.ink)}>{lab}</span><Glint t={t} delay={at + 0.8} period={3.4} r={28} /></div>; };
  return <AbsoluteFill>
    <KLine text="ژورنال = ۲ نیمه" at={0.2} y={150} size={70} color={C.gold2} t={t} />
    {half(280, wr, 'نوشتن', 'doc', C.gold)}{half(1000, ot, 'خواندن', 'eye', C.green)}
    <div style={{ position: 'absolute', left: 280, top: 630, width: 640, textAlign: 'center', ...txt(32, 900, C.mute), opacity: pop(t, hf) }}>فقط نصف کار</div>
    <div style={{ position: 'absolute', left: 1000, top: 630, width: 640, textAlign: 'center', ...txt(32, 900, C.green), opacity: pop(t, rd) }}>نصف مهم‌تر ★</div>
  </AbsoluteFill>;
}
// ---- 62. a professional athlete watches the film of the game after every match: not to blame himself but to get better ----
export function athleteFilm({ shot }) {
  const t = useT(), fl = e_(shot, 'film', 0.6), bl = e_(shot, 'blame', 2.8), bt = e_(shot, 'better', 4.4), yu = e_(shot, 'you', 6.4), play = t > fl;
  const fr = Math.floor(t * 8) % 2;
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 300, top: 200, width: 900, height: 520, borderRadius: 20, background: '#0A0D13', border: '10px solid #2A3040', opacity: pop(t, 0.1), overflow: 'hidden' }}>
      <svg width={880} height={420}><rect width={880} height={420} fill="#1E5A3A" /><line x1={440} y1={0} x2={440} y2={420} stroke="rgba(255,255,255,0.4)" strokeWidth={4} /><circle cx={440} cy={210} r={70} fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth={4} />
        {[0, 1, 2, 3].map(i => { const ph = play ? t * 0.7 + i * 1.6 : i; return <circle key={i} cx={200 + 480 * (0.5 + 0.45 * Math.sin(ph))} cy={110 + 200 * (0.5 + 0.45 * Math.cos(ph * 1.3))} r={16} fill={i % 2 ? '#E8C96A' : '#EDE6D6'} />; })}
        <circle cx={440 + 260 * Math.sin(t * 1.1)} cy={210 + 120 * Math.sin(t * 1.7)} r={9} fill="#fff" />
        {t > bt && <path d={`M 300 300 Q 440 150 620 260`} fill="none" stroke={C.gold2} strokeWidth={5} strokeDasharray="12 8" opacity={pop(t, bt)} />}</svg>
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 80, background: '#131722', display: 'flex', alignItems: 'center', gap: 20, padding: '0 24px' }}>
        <div style={{ width: 0, height: 0, borderTop: '18px solid transparent', borderBottom: '18px solid transparent', borderLeft: `30px solid ${C.gold2}`, opacity: play ? 0.4 + 0.6 * fr : 1 }} />
        <div style={{ flex: 1, height: 10, borderRadius: 5, background: 'rgba(255,255,255,0.12)' }}><div style={{ width: `${100 * clamp((t - fl) / 9)}%`, height: '100%', borderRadius: 5, background: C.gold2 }} /></div>
        <span style={{ fontFamily: NUM, fontSize: 24, color: C.mute }}>{`0${Math.floor(clamp((t - fl) / 9) * 9)}:${String(Math.floor((t * 7) % 60)).padStart(2, '0')}`}</span></div></div>
    <div style={{ position: 'absolute', left: 1260, top: 230, width: 520, display: 'flex', flexDirection: 'column', gap: 18, ...rtl }}>
      <Pill text="بعد از هر مسابقه: فیلم بازی" k={pop(t, fl)} size={30} icon={<Ic n="camera" s={36} c={C.gold2} sw={8} />} />
      <div style={{ position: 'relative' }}><Pill text="برای سرزنش خودش" k={pop(t, bl)} size={30} tone="rgba(255,255,255,0.2)" color={C.mute} />
        <div style={{ position: 'absolute', left: 8, right: 8, top: '50%', height: 5, background: C.red, transform: `scaleX(${prog(t, bl + 0.6, 0.5)})`, transformOrigin: 'right' }} /></div>
      <Pill text="برای اینکه ببیند کجا بهتر شود ✓" k={pop(t, bt)} size={30} tone={C.green} color={C.green} /></div>
    <Big text="مرور هفتگی = فیلم دیدن تو" k={pop(t, yu)} y={600} size={46} color={C.gold2} x={1240} w={560} />
  </AbsoluteFill>;
}
// ---- 63 (UI). the best time is Saturday, before building the new week's plan: first the past week, then the new one ----
export function saturdayReview({ shot }) {
  const t = useT(), st = e_(shot, 'sat', 0.6), bf = e_(shot, 'before', 2.2), ps = e_(shot, 'past', 3.8), nw = e_(shot, 'new', 5.6);
  return <AbsoluteFill>
    <Week t={t} y={250} k={pop(t, 0.1)} hot={t > st ? [0] : []} marks={[[0, st + 0.3, '۱ ساعت مرور', 'gold'], [0, bf + 0.3, 'قبل از پلن جدید', 'green']]} />
    <div style={{ position: 'absolute', left: 180, top: 470, width: 1560, display: 'flex', gap: 40, direction: 'ltr', ...center }}>
      <div style={{ ...glass('rgba(255,255,255,0.18)'), padding: '20px 34px 26px', opacity: pop(t, ps), display: 'flex', alignItems: 'center', gap: 18, ...rtl }}><Ic n="book" s={56} c={C.mute} sw={7} /><div><div style={txt(24, 800, C.mute)}>۱ اول</div><div style={txt(36, 900, C.ink)}>مرور هفته گذشته</div></div></div>
      <svg width={160} height={60} style={{ opacity: pop(t, nw) }}><Arrow x1={10} y1={30} x2={150} y2={30} c={C.gold2} w={7} head={20} p={prog(t, nw, 0.6)} /></svg>
      <div style={{ ...glass(C.gold), padding: '20px 34px 26px', opacity: pop(t, nw), display: 'flex', alignItems: 'center', gap: 18, ...rtl }}><Ic n="map" s={56} c={C.gold2} sw={7} /><div><div style={txt(24, 800, C.gold2)}>۲ بعد</div><div style={txt(36, 900, C.ink)}>پلن هفته جدید با درس‌هایش</div></div></div></div>
    <Chip text="بهترین زمان: شنبه" k={pop(t, st)} y={140} size={40} tone={C.gold} color={C.gold2} icon={<Ic n="calendar" s={40} c={C.gold2} sw={8} />} />
  </AbsoluteFill>;
}
// ---- 64 (STAT). question 1: what do the week's numbers say? four numbers, the result in R (not dollars), the biggest loss ----
export function weekNumbers({ shot }) {
  const t = useT(), fr = e_(shot, 'four', 0.6), c = [e_(shot, 'c1', 1.6), e_(shot, 'c2', 2.8), e_(shot, 'c3', 4), e_(shot, 'c4', 6.4)], nd = e_(shot, 'notd', 5.2);
  const tiles = [['تعداد معامله‌ها', '۴', C.ink], ['سود / ضرر', '۲ / ۲', C.ink], ['نتیجه کل', '+2R', C.green], ['بزرگ‌ترین ضرر', '−1R', C.red]];
  return <AbsoluteFill>
    <NumHead n={1} label="سؤال ۱: عددهای هفته چه می‌گویند؟" t={t} />
    <Chip text="۴ عدد را حساب کن" k={pop(t, fr)} x={1300} y={140} size={30} />
    <div style={{ position: 'absolute', left: 180, top: 270, width: 1560, display: 'flex', gap: 24, direction: 'rtl' }}>
      {tiles.map(([lab, v, col], i) => { const k = pop(t, c[i]); return <div key={i} style={{ position: 'relative', flex: 1, height: 330, ...glass(i === 2 ? C.green : i === 3 ? C.red : C.gold), opacity: 0.15 + 0.85 * k, transform: `translateY(${(1 - k) * 30}px)`, ...center, flexDirection: 'column', gap: 16 }}>
        <span style={txt(30, 900, C.mute)}>{lab}</span><span style={{ fontFamily: NUM, fontWeight: 900, fontSize: 96, color: col, direction: 'ltr' }}>{k > 0.3 ? v : '…'}</span>
        {i === 2 && <span style={{ ...txt(26, 900, C.gold2), opacity: pop(t, nd) }}>بر حسب برابر ریسک</span>}<Glint t={t} delay={c[i] + 0.6} period={4.4} r={28} /></div>; })}</div>
    <div style={{ position: 'absolute', left: 880, top: 650, opacity: pop(t, nd), display: 'flex', alignItems: 'center', gap: 16, ...rtl }}>
      <div style={{ position: 'relative' }}><span style={{ fontFamily: NUM, fontWeight: 900, fontSize: 56, color: C.mute }}>$</span><div style={{ position: 'absolute', left: -6, right: -6, top: '50%', height: 6, background: C.red, transform: 'rotate(-20deg)' }} /></div>
      <span style={txt(34, 900, C.ink)}>نه دلار</span></div>
  </AbsoluteFill>;
}
// ---- 65. why R and not dollars? dollars make feelings; R shows only the quality of the trades; the example week, +2R ----
export function rNotDollar({ shot }) {
  const t = useT(), em = e_(shot, 'emo', 0.6), ql = e_(shot, 'quality', 2.6), ex = e_(shot, 'ex', 4.6), rs = e_(shot, 'res', 7);
  const bars = [1, -1, 3, -1], X0 = 1060;
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 220, top: 210, width: 640, height: 300, ...glass(C.red), opacity: pop(t, em), ...center, gap: 30, ...rtl }}>
      <span style={{ fontFamily: NUM, fontWeight: 900, fontSize: 92, color: C.red, transform: `scale(${1 + 0.06 * Math.sin(t * 7)})` }}>−$480</span><div><div style={txt(38, 900, C.ink)}>دلار</div><div style={txt(28, 800, C.red)}>احساس می‌سازد</div></div></div>
    <div style={{ position: 'absolute', left: 1060, top: 210, width: 640, height: 300, ...glass(C.green), opacity: pop(t, ql), ...center, gap: 30, ...rtl }}>
      <span style={{ fontFamily: NUM, fontWeight: 900, fontSize: 92, color: C.green }}>−1R</span><div><div style={txt(38, 900, C.ink)}>برابر ریسک</div><div style={txt(28, 800, C.green)}>فقط کیفیت معامله</div></div></div>
    <SVG><g opacity={pop(t, ex)}><line x1={300} x2={1620} y1={700} y2={700} stroke="rgba(237,230,214,0.35)" strokeWidth={3} />
      {bars.map((v, i) => { const k = ease(prog(t, ex + 0.4 + i * 0.4, 0.6)), h = 40 * Math.abs(v) * k, x = 420 + i * 220; return <g key={i}><rect x={x - 60} y={v > 0 ? 700 - h : 700} width={120} height={h} rx={8} fill={v > 0 ? C.green : C.red} /><text x={x} y={v > 0 ? 690 - h : 700 + h + 32} textAnchor="middle" style={nv(28, v > 0 ? C.green : C.red, 900)}>{(v > 0 ? '+' : '−') + Math.abs(v) + 'R'}</text></g>; })}
      <text x={1300} y={640} textAnchor="middle" direction="rtl" style={sv(30, 900, C.ink)}>۴ معامله · ۲ سود · ۲ ضرر</text>
      <text x={1300} y={720} textAnchor="middle" style={nv(72, C.green, 900)} opacity={pop(t, rs)}>+2R</text></g></SVG>
    <Hypo x={300} y={560} k={pop(t, ex)} />
  </AbsoluteFill>;
}
// ---- 66. and check the biggest loss: more than 1R? then a rule was broken somewhere ----
export function biggestLoss({ shot }) {
  const t = useT(), mr = e_(shot, 'more', 1), br = e_(shot, 'broken', 3.4), grow = 1 + 0.6 * ease(prog(t, mr, 1.2));
  return <AbsoluteFill>
    <Chip text="بزرگ‌ترین ضرر را چک کن" k={pop(t, 0.2)} y={130} size={40} icon={<Ic n="search" s={40} c={C.gold2} sw={8} />} />
    <SVG><line x1={500} x2={1420} y1={330} y2={330} stroke="rgba(237,230,214,0.4)" strokeWidth={3} />
      <line x1={500} x2={1420} y1={530} y2={530} stroke={C.gold2} strokeWidth={4} strokeDasharray="12 8" opacity={pop(t, 0.4)} /><text x={1430} y={540} style={nv(32, C.gold2, 900)} opacity={pop(t, 0.4)}>−1R</text>
      <rect x={820} y={330} width={280} height={200 * grow} rx={12} fill={grow > 1.05 ? C.red : 'rgba(230,50,18,0.6)'} opacity={pop(t, 0.3)} />
      <text x={960} y={330 + 200 * grow + 50} textAnchor="middle" style={nv(52, C.red, 900)} opacity={pop(t, mr)}>{`−${grow.toFixed(1)}R`}</text></SVG>
    <div style={{ position: 'absolute', left: 1180, top: 600, opacity: pop(t, mr), ...rtl }}><Pill text="بیشتر از ۱R؟" k={1} size={34} tone={C.red} color={C.ink} /></div>
    {t > br - 0.1 && <StampLabel text="یک قانون شکسته شده" tone={C.red} at={br} x={560} y={650} size={48} rot={-6} />}
  </AbsoluteFill>;
}
// ---- 67 (PAPER). question 2: what percent of the trades were by the plan? the most important number; four checks per trade ----
export function planPercent({ shot }) {
  const t = useT(), ms = e_(shot, 'most', 0.6), lk = e_(shot, 'look', 2.6), c = [e_(shot, 'c1', 3.6), e_(shot, 'c2', 4.6), e_(shot, 'c3', 5.6), e_(shot, 'c4', 6.6)];
  const rows = ['سناریو فعال بود؟', 'چک‌لیست ۷ از ۷؟', 'حجم درست؟', 'مدیریت طبق برگه؟'], cols = 4;
  return <AbsoluteFill style={DESK}>
    <NumHead n={2} label="سؤال ۲: چند درصد طبق پلن؟" t={t} />
    <div style={{ position: 'absolute', left: 1360, top: 230, width: 420, opacity: pop(t, ms), ...rtl }}><Pill text="مهم‌ترین عدد هفته" k={1} size={32} tone={C.gold} color={C.gold2} /><div style={{ ...txt(26, 800, C.ink), marginTop: 14 }}>مهم‌تر از سود و ضرر</div></div>
    <div style={sheet(300, 220, 1000, 560, t, 0.1, -0.6)}>
      <div style={{ display: 'flex', borderBottom: '3px solid rgba(90,74,26,0.35)', paddingBottom: 10 }}><span style={{ flex: 2.2, ...txt(30, 900, '#3A2E10') }}>هر معامله را نگاه کن</span>
        {Array.from({ length: cols }, (_, j) => <span key={j} style={{ flex: 1, textAlign: 'center', ...txt(26, 900, '#5A4A1A'), opacity: pop(t, lk + j * 0.15) }}>{`#${faNum(j + 1)}`}</span>)}</div>
      {rows.map((r, i) => <div key={i} style={{ display: 'flex', alignItems: 'center', height: 96, borderBottom: '2px solid rgba(90,74,26,0.15)' }}>
        <span style={{ flex: 2.2, ...txt(30, 800, '#3A2E10'), opacity: pop(t, c[i] - 0.2) }}>{r}</span>
        {Array.from({ length: cols }, (_, j) => <span key={j} style={{ flex: 1, ...center }}><Box ok={!(j === 2 && i === 1)} at={c[i] + j * 0.18} t={t} size={32} /></span>)}</div>)}</div>
  </AbsoluteFill>;
}
// ---- 68 (STAT). four trades, three by the plan: 75%; the goal is 100%; the big losses came from the off-plan trades ----
export function pctRing({ shot }) {
  const t = useT(), th = e_(shot, 'three', 0.6), p = e_(shot, 'p75', 2), gl = e_(shot, 'goal', 4), nt = e_(shot, 'note', 5.6), of = e_(shot, 'off', 7.4), v = 0.75 * ease(prog(t, p, 1.4)), R = 190, L = 2 * Math.PI * R;
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 1180, top: 230, width: 560, display: 'flex', gap: 18, direction: 'rtl', opacity: pop(t, th) }}>
      {[0, 1, 2, 3].map(i => { const ok = i !== 2, k = pop(t, th + i * 0.25); return <div key={i} style={{ flex: 1, height: 140, borderRadius: 16, ...glass(ok ? C.green : C.red), opacity: k, ...center, flexDirection: 'column', gap: 8 }}><span style={{ fontFamily: NUM, fontWeight: 900, fontSize: 30, color: C.ink }}>{`#${i + 1}`}</span><Ico n={ok ? 'check' : 'cross'} s={46} c={ok ? C.green : C.red} sw={12} /></div>; })}</div>
    <SVG><g transform="translate(700 470)"><circle r={R} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth={34} />
      <circle r={R} fill="none" stroke={C.green} strokeWidth={34} strokeDasharray={L} strokeDashoffset={L * (1 - v)} transform="rotate(-90)" strokeLinecap="round" />
      {t > gl && <circle r={R} fill="none" stroke={C.gold2} strokeWidth={6} strokeDasharray="14 10" opacity={pop(t, gl)} transform={`rotate(${t * 20})`} />}
      <text y={30} textAnchor="middle" style={nv(110, C.ink, 900)}>{`${Math.round(v * 100)}%`}</text><text y={100} textAnchor="middle" direction="rtl" style={sv(30, 900, C.mute)}>طبق پلن</text></g></SVG>
    <Chip text="هدف ما: ۱۰۰٪" k={pop(t, gl)} x={1240} y={420} size={40} tone={C.gold} color={C.gold2} icon={<Ic n="target" s={40} c={C.gold2} sw={8} />} />
    <div style={{ position: 'absolute', left: 1180, top: 530, width: 600, ...glass(C.red), padding: '18px 26px 22px', opacity: pop(t, nt), ...rtl }}>
      <div style={txt(28, 900, C.gold2)}>یک نکته جالب</div><div style={{ ...txt(30, 800, C.ink), whiteSpace: 'normal', marginTop: 8, opacity: pop(t, of) }}>ضررهای بزرگ، از همان معامله‌های خارج از پلن آمده‌اند</div></div>
  </AbsoluteFill>;
}
// ---- 69 (CHART). question 3: how right was the weekly plan? the plan sheet next to the chart: direction, zones, which scenario ----
const PV = makeCandles([[0, 4060], [6, 4092], [9, 4078], [12, 4084], [16, 4064], [19, 4070], [24, 4118], [27, 4106], [31, 4135]], 63, { 17: 1, 20: 1 });
export function planVsChart({ shot }) {
  const t = useT(), shs = e_(shot, 'sheet', 0.6), dr = e_(shot, 'dir', 2.6), zn = e_(shot, 'zones', 4), sc = e_(shot, 'sc', 5.6), up = 6 + 27 * prog(t, 0.3, Math.max(3, sc + 0.6));
  return <AbsoluteFill>
    <Platform x={110} y={200} w={1120} h={600} sym="XAUUSD" tf="H1" frame={TFC.H1} name="هفته گذشته">
      <StructChart t={t} cs={PV} upTo={up} view={[0, 32, 4052, 4142]} w={1120} h={524} zones={[{ i0: 14, i1: 32, p0: 4060, p1: 4070, at: zn, col: C.gold, label: 'ناحیه پلن', labelY: 470 }]}
        arrows={[{ i: 16, kind: 'bos', at: sc, dir: -1 }]} /></Platform>
    <div style={{ position: 'absolute', left: 1280, top: 210, width: 540, height: 560, background: '#F6EEDC', borderRadius: 6, boxShadow: '0 14px 30px rgba(0,0,0,0.5)', padding: '22px 30px', opacity: pop(t, shs), transform: `rotate(1deg) translateX(${(1 - pop(t, shs)) * 60}px)`, ...rtl }}>
      <div style={{ ...txt(32, 900, '#3A2E10'), borderBottom: '3px solid rgba(90,74,26,0.35)', paddingBottom: 8 }}>برگه پلن هفته گذشته</div>
      {[['جهت هفتگی: صعودی ↑', dr], ['ناحیه‌ها کار کردند؟', zn], ['کدام سناریو فعال شد؟', sc]].map(([s, at], i) => <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, height: 96, borderBottom: '2px solid rgba(90,74,26,0.15)' }}>
        <Box ok at={at + 0.6} t={t} size={32} /><span style={txt(30, 800, '#3A2E10')}>{s}</span></div>)}
      <div style={{ marginTop: 20, ...txt(28, 900, '#1E7A6E'), opacity: pop(t, sc + 1) }}>سناریوی اصلی ✓</div></div>
  </AbsoluteFill>;
}
// ---- 70. this question measures the analysis apart from the execution: sometimes the analysis was right and the execution bad ----
export function anaExec({ shot }) {
  const t = useT(), sp = e_(shot, 'sep', 0.6), a1 = e_(shot, 'a1', 2.4), a2 = e_(shot, 'a2', 4.4), wh = e_(shot, 'where', 6.2), split = ease(prog(t, sp, 1));
  const cell = (ok) => <div style={{ width: 60, height: 60, borderRadius: 30, background: ok ? C.green : C.red, ...center }}><Ico n={ok ? 'check' : 'cross'} s={40} c="#fff" sw={14} /></div>;
  const row = (at, a, e) => { const k = pop(t, at); return <div style={{ display: 'flex', gap: 120, ...center, opacity: k, transform: `translateY(${(1 - k) * 20}px)`, height: 110, ...glass('rgba(255,255,255,0.12)'), padding: '0 60px', direction: 'ltr' }}>{cell(a)}{cell(e)}</div>; };
  // the two words come in large in the middle with the shot, and on «جدا» they split apart and rise to the top, over the rows (no empty hold before the rows)
  const k0 = pop(t, 0.25);
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 170 + (1 - split) * 280, ...center, gap: 120 * split + 60, direction: 'ltr', opacity: k0, transform: `scale(${(1.5 - 0.5 * split) * (0.85 + 0.15 * k0)})` }}>
      <div style={{ ...glass(C.blue), padding: '16px 40px 22px', ...txt(44, 900, C.ink) }}>تحلیل</div><div style={{ ...glass(C.gold), padding: '16px 40px 22px', ...txt(44, 900, C.ink) }}>اجرا</div></div>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 320, ...center, flexDirection: 'column', gap: 22 }}>{row(a1, true, false)}{row(a2, false, true)}</div>
    <div style={{ position: 'absolute', left: 1380, top: 340, ...txt(30, 800, C.mute), opacity: pop(t, a1), ...rtl }}>گاهی…</div>
    <div style={{ position: 'absolute', left: 1380, top: 472, ...txt(30, 800, C.mute), opacity: pop(t, a2), ...rtl }}>گاهی برعکس</div>
    <Chip text="باید بدانی مشکل کجاست" k={pop(t, wh)} y={640} size={42} tone={C.gold} color={C.gold2} icon={<Ic n="search" s={42} c={C.gold2} sw={8} />} />
  </AbsoluteFill>;
}
// ---- 71. question 4: which mistake repeated? read the feeling notes and look for a pattern (a magnifier over the journal rows) ----
export function patternHunt({ shot }) {
  const t = useT(), nt = e_(shot, 'notes', 0.6), pt = e_(shot, 'pattern', 2.4), m = [e_(shot, 'm1', 3.6), e_(shot, 'm2', 5), e_(shot, 'm3', 6.4), e_(shot, 'm4', 7.8)], nw = e_(shot, 'news', 9), tr = e_(shot, 'tired', 10.4);
  const notes = ['زود وارد شدم', 'بعد از ضرر عجله کردم', 'بیرون از پنجره', 'روز خبری · بد', 'خسته بودم', 'بعد از ضرر عجله کردم', 'طبق پلن ✓'];
  const hit = [0, 1, 2, 3, 4, 1, -1], mx = 1240 - 60 * Math.sin(t * 1.3), my = 300 + 200 * clamp((t - pt) / Math.max(1, tr - pt)) + 20 * Math.sin(t * 2);
  return <AbsoluteFill>
    <NumHead n={4} label="سؤال ۴: کدام اشتباه تکرار شد؟" t={t} />
    <Panel x={260} y={210} w={820} h={540} k={pop(t, nt)} title="یادداشت‌های احساس · ژورنال">
      {notes.map((s, i) => { const j = hit[i], on = j >= 0 && t > (j < 4 ? m[j] : j === 4 ? tr : 1e9);
        return <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 18, padding: '10px 26px', borderBottom: '1px solid rgba(255,255,255,0.06)', background: on ? 'rgba(230,50,18,0.14)' : 'transparent' }}>
          <span style={{ fontFamily: NUM, fontSize: 22, color: C.mute, width: 70 }}>{`#${i + 1}`}</span><span style={txt(28, 800, on ? C.ink : C.mute)}>{s}</span>
          {on && <span style={{ marginRight: 'auto', width: 18, height: 18, borderRadius: 9, background: C.red }} />}</div>; })}</Panel>
    <SVG><g transform={`translate(${mx} ${my})`} opacity={pop(t, pt)}><circle r={80} fill="rgba(232,201,106,0.08)" stroke={C.gold2} strokeWidth={8} /><line x1={58} y1={58} x2={130} y2={130} stroke={C.gold2} strokeWidth={16} strokeLinecap="round" /></g></SVG>
    <div style={{ position: 'absolute', left: 1440, top: 220, width: 400, display: 'flex', flexDirection: 'column', gap: 12, ...rtl }}>
      {[['زود وارد شدی؟', m[0]], ['بعد از ضرر عجله؟', m[1]], ['بیرون از پنجره؟', m[2]], ['روزهای خاص؟', m[3]], ['روزهای خبری', nw], ['وقتی خسته بودی', tr]].map(([s, at], i) => <Pill key={i} text={s} k={pop(t, at)} size={26} tone={i > 3 ? C.red : C.gold} color={C.ink} />)}</div>
  </AbsoluteFill>;
}
// ---- 72. pick only one mistake: the one that repeated most or cost the most ----
export function pickOne({ shot }) {
  const t = useT(), ms = e_(shot, 'most', 1), cs = e_(shot, 'cost', 3), pk = ease(prog(t, cs + 0.8, 0.9));
  const items = [['بعد از ضرر عجله', 3, '−2.5R'], ['زود وارد شدن', 2, '−1R'], ['بیرون از پنجره', 1, '−1.5R'], ['روز خبری', 1, '−0.5R']];
  return <AbsoluteFill>
    <KLine text="فقط یک اشتباه را انتخاب کن" at={0.2} y={130} size={64} color={C.gold2} t={t} />
    <div style={{ position: 'absolute', left: 360, top: 280, width: 1200, display: 'flex', flexDirection: 'column', gap: 18, ...rtl }}>
      {items.map(([s, n, c], i) => { const sel = i === 0, k = pop(t, 0.5 + i * 0.2);
        return <div key={i} style={{ ...glass(sel && pk > 0.5 ? C.gold : 'rgba(255,255,255,0.14)'), padding: '16px 30px', display: 'flex', alignItems: 'center', gap: 26, opacity: k * (sel ? 1 : 1 - 0.65 * pk), transform: `scale(${sel ? 1 + 0.05 * pk : 1 - 0.04 * pk})` }}>
          <span style={txt(36, 900, C.ink)}>{s}</span>
          <span style={{ marginRight: 'auto', display: 'flex', gap: 8, opacity: pop(t, ms) }}>{Array.from({ length: n }, (_, j) => <span key={j} style={{ width: 22, height: 22, borderRadius: 11, background: C.red }} />)}</span>
          <span style={{ fontFamily: NUM, fontWeight: 900, fontSize: 36, color: C.red, width: 130, textAlign: 'left', direction: 'ltr', opacity: pop(t, cs) }}>{c}</span></div>; })}</div>
    <div style={{ position: 'absolute', left: 380, top: 690, display: 'flex', gap: 40, ...rtl }}><span style={{ ...txt(26, 800, C.mute), opacity: pop(t, ms) }}>● بیشتر تکرار شده</span><span style={{ ...txt(26, 800, C.mute), opacity: pop(t, cs) }}>R بیشترین هزینه</span></div>
  </AbsoluteFill>;
}
// ---- 74 (PAPER). don't say «I'll be more patient» (not clear); say: wait for the five-minute close, enter only on the pullback ----
export function wishVsRule({ shot }) {
  const t = useT(), vg = e_(shot, 'vague', 0.8), nc = e_(shot, 'notclear', 2.4), sy = e_(shot, 'say', 3.8), c5 = e_(shot, 'c5', 5.4), bk = e_(shot, 'back', 7.4);
  return <AbsoluteFill style={DESK}>
    <div style={sheet(1060, 240, 660, 440, t, 0.1, 1.2)}>
      <div style={txt(30, 900, '#5A4A1A')}>✗ نگو</div>
      <div style={{ marginTop: 40, position: 'relative' }}><HandLine text="هفته بعد صبورتر خواهم بود." at={vg - 0.4} t={t} size={40} />
        <div style={{ position: 'absolute', left: 0, right: 0, top: 30, height: 6, background: '#B3261E', transform: `scaleX(${prog(t, nc, 0.6)})`, transformOrigin: 'right' }} /></div>
      <div style={{ marginTop: 40, ...txt(30, 900, '#B3261E'), opacity: pop(t, nc) }}>این مشخص نیست</div></div>
    <div style={sheet(220, 240, 780, 520, t, sy - 0.3, -1)}>
      <div style={txt(30, 900, '#1E7A6E')}>✓ بگو</div>
      <div style={{ marginTop: 28 }}><HandLine text="هفته بعد:" at={sy} t={t} size={38} /></div>
      <div style={{ marginTop: 22 }}><HandLine text="تا بسته شدن شمع ۵ دقیقه صبر می‌کنم" at={c5} t={t} size={36} /></div>
      <div style={{ marginTop: 22 }}><HandLine text="و بعد از شکست، فقط در برگشت وارد می‌شوم." at={bk} t={t} size={36} /></div>
      <div style={{ position: 'absolute', left: 40, bottom: 34, ...txt(34, 900, '#1E7A6E'), border: '4px solid #1E7A6E', borderRadius: 12, padding: '2px 18px 8px', transform: `rotate(-6deg) scale(${0.8 + 0.2 * pop(t, bk + 1.6)})`, opacity: pop(t, bk + 1.6) }}>قانون مشخص</div></div>
  </AbsoluteFill>;
}
// ---- 75 (UI). write the rule on top of the new week's plan; read it every day before the preparation ----
export function ruleOnTop({ shot }) {
  const t = useT(), tp = e_(shot, 'top', 0.6), dy = e_(shot, 'daily', 2.6), rd = e_(shot, 'read', 4.2), day = Math.min(4, Math.floor(clamp((t - dy) / 3.2) * 5));
  return <AbsoluteFill>
    <Panel x={260} y={180} w={900} h={580} k={pop(t, 0.1)} title="پلن هفته جدید">
      <div style={{ margin: '20px 30px', ...glass(C.gold), padding: '16px 24px 20px', opacity: pop(t, tp), transform: `translateY(${(1 - pop(t, tp)) * -40}px)`, boxShadow: `0 0 ${16 + 10 * Math.sin(t * 3)}px rgba(232,201,106,0.45)` }}>
        <div style={txt(24, 900, C.gold2)}>قانون این هفته</div><div style={{ ...txt(30, 900, C.ink), whiteSpace: 'normal', marginTop: 6 }}>تا بسته شدن شمع ۵ دقیقه صبر · فقط در برگشت</div></div>
      {['جهت هفتگی', 'ناحیه‌های روزانه', 'دو سناریو', 'تقویم خبرها'].map((s, i) => <div key={i} style={{ margin: '0 30px', padding: '14px 0', borderBottom: '1px solid rgba(255,255,255,0.08)', ...txt(28, 800, C.mute), opacity: pop(t, 0.3 + i * 0.15) }}>{s}</div>)}</Panel>
    <div style={{ position: 'absolute', left: 1220, top: 200, width: 520, display: 'flex', flexDirection: 'column', gap: 12, ...rtl }}>
      <div style={{ ...txt(30, 900, C.ink), opacity: pop(t, dy) }}>هر روز قبل از آماده‌سازی:</div>
      {['دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنج‌شنبه', 'جمعه'].map((d, i) => { const on = t > dy && i <= day; return <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 16, ...glass(on ? C.green : 'rgba(255,255,255,0.12)'), padding: '10px 20px', opacity: pop(t, dy + 0.1 * i) }}>
        <span style={{ width: 34, height: 34, borderRadius: 8, border: `3px solid ${on ? C.green : C.mute}`, ...center }}>{on && <Ico n="check" s={26} c={C.green} sw={13} />}</span><span style={txt(28, 800, C.ink)}>{d}</span><span style={{ marginRight: 'auto', ...txt(24, 800, on ? C.green : C.mute) }}>{on ? 'خواندم' : ''}</span></div>; })}
      <div style={{ opacity: pop(t, rd) }}><Pill text="بخوان، بعد شروع کن" k={1} size={30} tone={C.gold} color={C.gold2} icon={<Ic n="eye" s={34} c={C.gold2} sw={9} />} /></div></div>
  </AbsoluteFill>;
}
// ---- 76 (STAT). why only one thing? five at once and none gets fixed; one a week = 52 improvements a year ----
export function fiftyTwo({ shot }) {
  const t = useT(), fv = e_(shot, 'five', 0.6), nn = e_(shot, 'none', 2.2), on = e_(shot, 'one', 3.8), y5 = e_(shot, 'y52', 5.4), n = Math.round(52 * ease(prog(t, y5 - 0.4, 2)));
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 1160, top: 220, width: 560, height: 420, ...glass(C.red), opacity: pop(t, fv), ...center, flexDirection: 'column', gap: 20, ...rtl }}>
      <span style={txt(36, 900, C.ink)}>۵ چیز با هم</span>
      <div style={{ display: 'flex', gap: 14 }}>{[0, 1, 2, 3, 4].map(i => <div key={i} style={{ width: 70, height: 70, borderRadius: 14, background: 'rgba(230,50,18,0.25)', border: `3px solid ${C.red}`, transform: `rotate(${12 * Math.sin(t * 5 + i * 1.7) * pop(t, nn)}deg) translateY(${10 * Math.sin(t * 4 + i) * pop(t, nn)}px)` }} />)}</div>
      <span style={{ ...txt(34, 900, C.red), opacity: pop(t, nn) }}>هیچ‌کدام درست نمی‌شود</span></div>
    <div style={{ position: 'absolute', left: 200, top: 220, width: 860, height: 420, ...glass(C.green), opacity: pop(t, on), ...center, flexDirection: 'column', gap: 12, ...rtl }}>
      <span style={txt(36, 900, C.ink)}>یک چیز در هفته</span>
      <span style={{ fontFamily: NUM, fontWeight: 900, fontSize: 170, color: C.green, direction: 'ltr' }}>{t > y5 - 0.4 ? n : 1}</span>
      <span style={{ ...txt(36, 900, C.gold2), opacity: pop(t, y5) }}>بهبود در سال</span>
      <div style={{ display: 'flex', flexWrap: 'wrap', width: 720, gap: 4, direction: 'ltr', opacity: pop(t, y5 - 0.4) }}>{Array.from({ length: 52 }, (_, i) => <span key={i} style={{ width: 10, height: 10, borderRadius: 2, background: i < n ? C.green : 'rgba(255,255,255,0.1)' }} />)}</div></div>
  </AbsoluteFill>;
}
// ---- 77 (TEARDOWN). a sample review, questions 1 and 2: five trades, 3 wins, 2 losses, +3.5R; biggest loss 1.5R (too much); 80% ----
export function sampleReview({ shot }) {
  const t = useT(), fv = e_(shot, 'five', 0.6), q1 = e_(shot, 'q1', 2), rs = e_(shot, 'res', 3.8), bg = e_(shot, 'big', 5.4), mc = e_(shot, 'much', 7), q2 = e_(shot, 'q2', 8.4), p8 = e_(shot, 'p80', 10), th = e_(shot, 'that', 11.6);
  const tr = [1.5, -1, 2, -1.5, 2.5];
  return <AbsoluteFill>
    <Chip text="نمونه: هفته‌ای با ۵ معامله" k={pop(t, fv)} y={120} size={36} />
    <div style={{ position: 'absolute', left: 200, top: 210, width: 1520, display: 'flex', gap: 18, direction: 'ltr' }}>
      {tr.map((v, i) => { const off = i === 3, k = pop(t, fv + 0.2 + i * 0.15), mark = off && t > th;
        return <div key={i} style={{ flex: 1, height: 170, ...glass(v > 0 ? C.green : C.red), opacity: k, ...center, flexDirection: 'column', gap: 6, transform: `scale(${mark ? 1.06 + 0.02 * Math.sin(t * 5) : 1})`, boxShadow: mark ? `0 0 26px ${C.red}` : undefined }}>
          <span style={txt(24, 800, C.mute)}>{`معامله ${faNum(i + 1)}`}</span><span style={{ fontFamily: NUM, fontWeight: 900, fontSize: 56, color: v > 0 ? C.green : C.red }}>{(v > 0 ? '+' : '−') + Math.abs(v) + 'R'}</span>
          <span style={{ ...txt(22, 900, off ? C.red : C.green), opacity: pop(t, q2 + 0.3 + i * 0.12) }}>{off ? 'خارج از پلن ✗' : 'طبق پلن ✓'}</span></div>; })}</div>
    <div style={{ position: 'absolute', left: 200, top: 420, width: 740, height: 340, ...glass(C.gold), opacity: pop(t, q1), padding: '18px 28px', ...rtl }}>
      <div style={txt(30, 900, C.gold2)}>سؤال ۱ · عددها</div>
      <div style={{ ...txt(30, 800, C.ink), marginTop: 14 }}>۵ معامله · ۳ سود · ۲ ضرر</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 14, opacity: pop(t, rs) }}><span style={txt(28, 800, C.mute)}>نتیجه</span><span style={{ fontFamily: NUM, fontWeight: 900, fontSize: 54, color: C.green }}>+3.5R</span></div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 8, opacity: pop(t, bg) }}><span style={txt(28, 800, C.mute)}>بزرگ‌ترین ضرر</span><span style={{ fontFamily: NUM, fontWeight: 900, fontSize: 54, color: C.red }}>−1.5R</span><span style={{ ...txt(28, 900, C.red), opacity: pop(t, mc) }}>زیاد است!</span></div></div>
    <div style={{ position: 'absolute', left: 980, top: 420, width: 740, height: 340, ...glass(C.green), opacity: pop(t, q2), padding: '18px 28px', ...rtl }}>
      <div style={txt(30, 900, C.green)}>سؤال ۲ · طبق پلن</div>
      <div style={{ ...txt(30, 800, C.ink), marginTop: 14 }}>۴ طبق پلن · ۱ نه</div>
      <div style={{ fontFamily: NUM, fontWeight: 900, fontSize: 110, color: C.green, opacity: pop(t, p8), direction: 'ltr', textAlign: 'right' }}>{`${Math.round(80 * ease(prog(t, p8, 1)))}%`}</div>
      <div style={{ ...txt(26, 900, C.red), opacity: pop(t, th) }}>آن یکی = همان ضرر ۱٫۵ برابری</div></div>
  </AbsoluteFill>;
}
// ---- 78 (PAPER). questions 3 to 5: the plan was right (the main scenario on Tuesday); Thursday after a good win, outside the window;
//      next week's rule: after a big win, no more trades that day ----
export function sampleReview2({ shot }) {
  const t = useT(), tu = e_(shot, 'tue', 1.2), q4 = e_(shot, 'q4', 2.6), th = e_(shot, 'thu', 3.6), ou = e_(shot, 'out', 5.6), q5 = e_(shot, 'q5', 7.2), rl = e_(shot, 'rule', 8.6);
  return <AbsoluteFill style={DESK}>
    <div style={sheet(260, 190, 1400, 620, t, 0.1, -0.5)}>
      <div style={{ ...txt(34, 900, '#3A2E10'), borderBottom: '3px solid rgba(90,74,26,0.35)', paddingBottom: 8 }}>مرور هفتگی · نمونه</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 18, height: 120, borderBottom: '2px solid rgba(90,74,26,0.15)' }}><span style={txt(28, 900, '#5A4A1A')}>۳ · پلن</span><HandLine text="پلن هفتگی درست بود. سناریوی اصلی سه‌شنبه فعال شد." at={0.4} t={t} size={32} /><Box ok at={tu + 0.4} t={t} size={30} /></div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 18, height: 150, borderBottom: '2px solid rgba(90,74,26,0.15)' }}><span style={txt(28, 900, '#5A4A1A')}>۴ · الگو</span><HandLine text="پنج‌شنبه، بعد از یک سود خوب، با اعتماد به نفس زیاد، بیرون از پنجره وارد شدم." at={q4} t={t} size={30} /><Box ok={false} at={ou + 0.6} t={t} size={30} /></div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 18, height: 150 }}><span style={txt(28, 900, '#5A4A1A')}>۵ · قانون</span>
        <div style={{ position: 'relative', padding: '6px 12px', background: `rgba(232,201,106,${0.45 * prog(t, rl + 1.4, 0.8)})`, borderRadius: 6 }}><HandLine text="بعد از یک سود بزرگ، آن روز معامله دیگری نمی‌کنم." at={rl} t={t} size={32} color="#1E7A6E" /></div></div></div>
    <div style={{ position: 'absolute', left: 1300, top: 130, display: 'flex', gap: 10, direction: 'ltr' }}>{['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنج‌شنبه', 'جمعه'].map((d, i) => { const hot = (i === 3 && t > tu) || (i === 5 && t > th); return <span key={i} style={{ ...txt(16, 900, hot ? '#1b1203' : C.mute), background: hot ? (i === 3 ? C.green : C.red) : 'rgba(255,255,255,0.08)', padding: '4px 8px', borderRadius: 6 }}>{d}</span>; })}</div>
  </AbsoluteFill>;
}
// ---- 79. just one hour, and now you know exactly what to work on next week ----
export function oneHour({ shot }) {
  const t = useT(), kn = e_(shot, 'know', 2), p = ease(prog(t, 0.2, 2.2)), R = 170, L = 2 * Math.PI * R;
  return <AbsoluteFill>
    <SVG><g transform="translate(700 460)"><circle r={R} fill="rgba(13,17,23,0.85)" stroke="rgba(255,255,255,0.12)" strokeWidth={26} />
      <circle r={R} fill="none" stroke={C.gold2} strokeWidth={26} strokeDasharray={L} strokeDashoffset={L * (1 - p)} transform="rotate(-90)" strokeLinecap="round" />
      <line x1={0} y1={0} x2={120 * Math.sin(2 * Math.PI * p)} y2={-120 * Math.cos(2 * Math.PI * p)} stroke={C.ink} strokeWidth={8} strokeLinecap="round" /><circle r={12} fill={C.gold2} />
      <text y={90} textAnchor="middle" direction="rtl" style={sv(40, 900, C.gold2)}>۱ ساعت</text></g></SVG>
    <div style={{ position: 'absolute', left: 1040, top: 300, width: 700, ...glass(C.green), padding: '24px 34px 30px', opacity: pop(t, kn), transform: `translateX(${(1 - pop(t, kn)) * 40}px)`, ...rtl }}>
      <div style={txt(30, 900, C.green)}>هفته بعد روی این کار می‌کنم:</div>
      <div style={{ ...txt(36, 900, C.ink), marginTop: 12, whiteSpace: 'normal' }}>بعد از یک سود بزرگ، آن روز معامله دیگری نمی‌کنم.</div><Glint t={t} delay={kn + 0.8} period={3.6} r={22} /></div>
  </AbsoluteFill>;
}
// ---- 80. the review is not a court; talk to yourself like a kind but honest coach; every week reviewed, one step ahead ----
export function notCourt({ shot }) {
  const t = useT(), ct = e_(shot, 'court', 0.6), bl = e_(shot, 'blame', 2), co = e_(shot, 'coach', 3.8), st = e_(shot, 'step', 6.4), steps = Math.min(5, Math.floor(clamp((t - st) / 2.4) * 6));
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 1140, top: 200, width: 560, height: 360, ...glass('rgba(255,255,255,0.15)'), opacity: pop(t, ct) * (1 - 0.6 * pop(t, co)), ...center, flexDirection: 'column', gap: 16, ...rtl }}>
      <svg width={180} height={140}><g transform={`translate(90 70) rotate(${-30 + 30 * Math.abs(Math.sin(t * 3)) * (1 - pop(t, co))})`}><rect x={-70} y={-22} width={110} height={44} rx={10} fill="#8B6B1E" /><rect x={30} y={-6} width={60} height={12} rx={4} fill="#6B4E14" /></g></svg>
      <span style={txt(40, 900, C.mute)}>دادگاه نیست</span><span style={{ ...txt(30, 800, C.red), opacity: pop(t, bl) }}>هدف، سرزنش خودت نیست</span>
      <div style={{ position: 'absolute', left: 30, right: 30, top: '50%', height: 6, background: C.red, transform: `rotate(-12deg) scaleX(${prog(t, ct + 0.8, 0.5)})` }} /></div>
    <div style={{ position: 'absolute', left: 220, top: 200, width: 820, height: 360, ...glass(C.green), opacity: pop(t, co), ...center, gap: 30, ...rtl }}>
      <Ico n="user" s={150} c={C.green} sw={5} /><div><div style={txt(44, 900, C.ink)}>یک مربی مهربان</div><div style={txt(40, 900, C.green)}>اما صادق</div></div></div>
    <div style={{ position: 'absolute', left: 220, top: 610, width: 1480, display: 'flex', gap: 16, alignItems: 'flex-end', direction: 'ltr', opacity: pop(t, st) }}>
      {[0, 1, 2, 3, 4, 5].map(i => <div key={i} style={{ flex: 1, height: 40 + i * 24, borderRadius: 10, background: i <= steps ? (i === 2 ? 'rgba(230,50,18,0.5)' : C.green) : 'rgba(255,255,255,0.08)', ...center, ...txt(20, 900, '#0D1117') }}>{i <= steps ? `هفته ${faNum(i + 1)}` : ''}</div>)}</div>
    <div style={{ position: 'absolute', left: 220, top: 790, ...txt(26, 800, C.mute), opacity: pop(t, st + 1), ...rtl }}>حتی هفته‌های بد: یک قدم جلوتری</div>
  </AbsoluteFill>;
}
