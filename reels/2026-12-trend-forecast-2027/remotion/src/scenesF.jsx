// Scenes of the trend video «طلا و بیت‌کوین در ۲۰۲۷: سه سناریو» (input/BUILD.md, forecast-2027) in the price-action course look: the two cards of
// 2026 (gold −33% from the record, bitcoin ~−50% in a year), the crossed-out crystal ball, the fork of three paths (red bear, grey base, green
// bull) with a «sign» card under each path, the golden key «بانک مرکزی آمریکا» on both locks, the chain to ~5% yields, the scale of risk-free
// 5% against gold and bitcoin, gold today (funds sell, central banks ~675 t buy), bitcoin from the record ~126k (October 2025) to ~45k, the
// institutions' targets (Standard Chartered 100k, TD Cowen ~104k, Bitfinex 60–85k) under «هدف، نه وعده», the monthly checklist of signs, the
// big numbers, structure over the year's direction, the summary and the comment question. Each scene reads its event times through useEv()
// and draws one idea; the camera move is added by Lesson.jsx. Charts are simplified pictures for teaching, not market data (the tag
// «داده تا ۲۱ دسامبر ۲۰۲۶» is added by Lesson.jsx).
import React from 'react';
import { Img, staticFile } from 'remotion';
import { C, FA, NUM, tone, ent, mv, clamp, fa, useT, useEv, center, panel, Headline, Chip, Stamp, Mark, Icon, seeded } from './kit.jsx';
import { svgFull } from './generic.jsx';
export { Kinetic, CTA, EndCard } from './generic.jsx';

// ---- extra line glyphs (64 x 64) ----
const GL = {
  thermo: 'M26 40 V12 A6 6 0 0 1 38 12 V40 A12 12 0 1 1 26 40 Z M32 18 V44',
  gavel: 'M12 24 L28 8 L40 20 L24 36 Z M32 28 L54 50 M6 58 H34',
  doc: 'M14 6 H40 L52 18 V58 H14 Z M40 6 V18 H52 M22 28 H44 M22 36 H44 M22 44 H36',
  key: 'M20 20 A12 12 0 1 0 20.01 20 Z M30 28 L58 56 M48 46 L54 40 M42 40 L48 34',
  lock: 'M16 30 H48 V58 H16 Z M22 30 V20 A10 10 0 0 1 42 20 V30 M32 40 V48',
  ball: 'M32 6 A22 22 0 1 0 32.01 6 Z M14 56 H50 M20 50 L16 56 M44 50 L48 56 M22 22 A12 12 0 0 1 32 16',
  map: 'M6 14 L22 8 L42 16 L58 10 V50 L42 56 L22 48 L6 54 Z M22 8 V48 M42 16 V56',
  fund: 'M8 24 H56 V56 H8 Z M14 24 V16 H50 V24 M24 40 H40',
  flame: 'M32 6 C40 18 48 24 48 38 A16 16 0 0 1 16 38 C16 28 22 22 26 16 C28 24 32 26 34 26 C34 18 32 12 32 6 Z',
  comment: 'M8 10 H56 V44 H30 L18 56 V44 H8 Z',
};
function Gi({ name, size = 64, color = C.gold2, at = 0, sw = 3.4, x = null, y = null, fill = 'none' }) {
  if (!GL[name]) return <Icon name={name} size={size} color={color} at={at} sw={sw} x={x} y={y} fill={fill} />;
  const t = useT(), d = mv(t, at, 0.7), k = ent(t, at, 0.4);
  const st = x == null ? { display: 'block', opacity: k } : { position: 'absolute', left: x - size / 2, top: y - size / 2, opacity: k };
  return <svg width={size} height={size} viewBox="0 0 64 64" style={st}>
    <path d={GL[name]} fill={fill} stroke={tone(color)} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - d} />
  </svg>;
}
const ab = (x, y) => ({ position: 'absolute', left: x, top: y });
const word = (size, weight = 800, color = C.ink) => ({ fontFamily: FA, fontWeight: weight, fontSize: size, color, whiteSpace: 'nowrap', direction: 'rtl' });
const lerp = (a, b, k) => a + (b - a) * k;
const smooth = u => u * u * (3 - 2 * u);
const BTC = '#F2A93B';
const GREY = '#9AA4B2';
function Arrow({ up = true, size = 46, col }) {
  const c = col || (up ? C.green : C.red);
  return <svg width={size} height={size} viewBox="0 0 64 64" style={{ flex: 'none' }}><path d={up ? 'M32 8 L54 34 H40 V56 H24 V34 H10 Z' : 'M32 56 L54 30 H40 V8 H24 V30 H10 Z'} fill={c} /></svg>;
}
// a gold bar (trapezoid ingot), id must be unique per scene
function Bar({ w = 190, id, label = 'طلا', fs = 30 }) {
  const h = w * 0.63;
  return <svg width={w} height={h} viewBox="0 0 190 120" style={{ display: 'block', flex: 'none' }}>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE48A" /><stop offset="1" stopColor="#9C7A1E" /></linearGradient></defs>
    <path d="M30 110 L55 20 H135 L160 110 Z" fill={`url(#${id})`} stroke="#FFE48A" strokeWidth={3} />
    {label && <text x={95} y={82} textAnchor="middle" fontFamily={FA} fontWeight={900} fontSize={fs} fill="#1b1203">{label}</text>}
  </svg>;
}
// the bitcoin coin (drawn, no font glyph needed)
function Coin({ size = 110, id }) {
  return <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: 'block', flex: 'none' }}>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFC46B" /><stop offset="1" stopColor="#B86E10" /></linearGradient></defs>
    <circle cx={50} cy={50} r={46} fill={`url(#${id})`} stroke="#FFD58C" strokeWidth={3} />
    <path d="M40 28 H56 C66 28 66 46 56 47 C68 48 68 70 56 70 H40 Z M40 47 H56 M45 22 V28 M53 22 V28 M45 70 V76 M53 70 V76" fill="none" stroke="#2a1600" strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />
  </svg>;
}
// a small disclaimer line inside a chart panel
function Note({ x, y, at = 0.4, text }) {
  const t = useT();
  return <div style={{ ...ab(x, y), ...word(20, 700, 'rgba(237,230,214,0.5)'), opacity: ent(t, at, 0.5) }}>{text}</div>;
}
// a pill (text with an optional icon or arrow badge)
function Pill({ text, at, x, y, col = C.gold2, w = 420, h = 92, up = null, size = 34, glyph = null }) {
  const t = useT(), q = ent(t, at, 0.5), c = tone(col);
  return <div style={{ ...ab(x, y), width: w, height: h, ...panel(c + 'AA'), borderRadius: 999, opacity: q, transform: `translateY(${(1 - q) * 18}px)`, ...center, gap: 14, direction: 'rtl' }}>
    {glyph && <Gi name={glyph} size={52} color={c} at={at} />}{up != null && <Arrow up={up} size={40} col={up ? C.green : C.red} />}<span style={word(size, 900, c === C.gold2 ? C.ink : c)}>{text}</span></div>;
}
function Chev({ x, y, at, col = C.gold }) {
  const t = useT(), q = ent(t, at, 0.4);
  return <svg width={60} height={40} style={{ ...ab(x - 30, y - 20), opacity: q }}><path d="M44 6 L18 20 L44 34" fill="none" stroke={tone(col)} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
// the step bar on top (bear / base / bull, or the three rules)
export const STEP_LABELS = { sc: ['نزولی', 'پایه', 'صعودی'], rule: ['قانون ۱', 'قانون ۲', 'قانون ۳'] };
export function StepBar({ step = 1, labels, opacity = 1 }) {
  const n = labels.length, W = 560, gap = W / (n - 1);
  return <div style={{ position: 'absolute', left: 960 - W / 2 - 40, top: 22, width: W + 80, height: 90, opacity, direction: 'rtl', pointerEvents: 'none' }}>
    <div style={{ position: 'absolute', right: 40, top: 20, width: W, height: 5, borderRadius: 3, background: 'rgba(255,255,255,0.12)' }} />
    <div style={{ position: 'absolute', right: 40, top: 20, width: W * (step - 1) / (n - 1), height: 5, borderRadius: 3, background: `linear-gradient(270deg, ${C.gold2}, ${C.gold})` }} />
    {labels.map((s, i) => { const done = i + 1 < step, cur = i + 1 === step, col = done ? C.green : cur ? C.gold : 'rgba(255,255,255,0.18)';
      return <div key={i} style={{ position: 'absolute', right: 40 + i * gap - 21, top: 0, width: 42, textAlign: 'center' }}>
        <div style={{ width: 42, height: 42, borderRadius: 21, background: col, ...center, fontFamily: FA, fontWeight: 900, fontSize: 21, color: done || cur ? '#131722' : C.ink, boxShadow: cur ? `0 0 22px ${C.gold}` : 'none' }}>{done ? '✓' : fa(i + 1)}</div>
        <div style={{ position: 'absolute', top: 48, left: '50%', transform: 'translateX(-50%)', ...word(19, cur ? 900 : 700, cur ? C.gold2 : done ? C.ink : C.mute) }}>{s}</div></div>; })}
  </div>;
}
// a sparkline inside a card: pts are [u, v] with u, v in 0..1 (v up), drawn up to k
function Spark({ pts, x, y, w, h, k, col, id }) {
  const P = pts.filter(([u]) => u <= k).map(([u, v]) => [x + w - u * w, y + h - v * h]);   // read right to left (RTL): time runs leftwards
  if (P.length < 2) return null;
  const d = P.map(([a, b], i) => `${i ? 'L' : 'M'}${a.toFixed(1)},${b.toFixed(1)}`).join(' ');
  return <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={col} stopOpacity="0.28" /><stop offset="1" stopColor={col} stopOpacity="0" /></linearGradient></defs>
    <path d={`${d} L${P[P.length - 1][0]},${y + h} L${P[0][0]},${y + h} Z`} fill={`url(#${id})`} />
    <path d={d} fill="none" stroke={col} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" /></g>;
}
const sparkOf = (keys, seed, n = 60, jit = 0.03) => { const r = seeded(seed); return Array.from({ length: n + 1 }, (_, i) => { const u = i / n;
  let v = keys[keys.length - 1][1]; for (let k = 0; k < keys.length - 1; k++) { const [a, pa] = keys[k], [b, pb] = keys[k + 1]; if (u <= b) { v = pa + (pb - pa) * smooth((u - a) / (b - a)); break; } }
  return [u, clamp(v + (r() - 0.5) * jit * (i && i < n ? 1 : 0), 0, 1)]; }); };

// ---------- H01: 2026 was a hard year: gold −33% from the record, bitcoin ~−50% in a year ----------
const SP_G = sparkOf([[0, 0.35], [0.45, 0.98], [1, 0.12]], 26), SP_B = sparkOf([[0, 0.85], [0.25, 0.95], [1, 0.1]], 27, 60, 0.06);
export function YearCards() {
  const t = useT(), ev = useEv(), g = ent(t, ev('gold') - 0.3, 0.55), b = ent(t, ev('btc') - 0.3, 0.55);
  const card = (x, q, col, head, big, sub, at, pts, id) => <div style={{ ...ab(x, 320), width: 660, height: 540, ...panel(col + 'AA'), opacity: q, transform: `translateY(${(1 - q) * 30}px)`, direction: 'rtl', padding: '26px 36px' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>{head}</div>
    <div style={{ position: 'absolute', right: 36, bottom: 78, fontFamily: FA, fontWeight: 900, fontSize: 112, color: C.red, direction: 'ltr', opacity: ent(t, at + 1.4, 0.5), textShadow: '0 0 40px rgba(230,50,18,0.35)' }}>{big}</div>
    <div style={{ position: 'absolute', right: 40, bottom: 34, ...word(30, 700, C.mute), opacity: ent(t, at + 1.8, 0.5) }}>{sub}</div>
    <svg width={660} height={540} style={{ position: 'absolute', left: 0, top: 0 }}><Spark pts={pts} x={40} y={110} w={580} h={170} k={mv(t, at, 1.6)} col={col === C.gold ? C.gold2 : BTC} id={id} /></svg>
  </div>;
  return <>
    <div style={{ ...ab(0, 120), width: 1920, textAlign: 'center', fontFamily: FA, fontWeight: 900, fontSize: 96, color: C.ink, opacity: ent(t, 0.1, 0.6) }}>{fa(2026)}</div>
    <Chip text="سال سخت" at={ev('hard')} x={960} y={272} color={C.red} size={32} />
    {card(1030, g, C.gold, <><Bar w={120} id="ycg" label="" /><span style={word(52, 900, C.gold2)}>طلا</span></>, '−۳۳٪', 'از رکورد ۵۵۰۰ دلار', ev('gold'), SP_G, 'ycsg')}
    {card(230, b, BTC, <><Coin size={86} id="ycb" /><span style={word(52, 900, BTC)}>بیت‌کوین</span></>, '−۵۰٪', 'تقریباً · نسبت به یک سال پیش', ev('btc'), SP_B, 'ycsb')}
  </>;
}

// ---------- H03: no certain forecast: nobody knows the future ----------
export function NoCrystal() {
  const t = useT(), ev = useEv(), ph = ent(t, ev('hi'), 0.7), ring = mv(t, ev('hi'), 1.2), ball = ent(t, ev('hi') + 1.2, 0.8), no = ent(t, ev('no'), 0.45), glow = 0.5 + 0.5 * Math.sin(t * 2.2);
  return <>
    <svg width={1920} height={1080} style={svgFull}><circle cx={560} cy={460} r={176} fill="none" stroke={C.gold} strokeWidth={7} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ring} transform="rotate(-90 560 460)" /></svg>
    <div style={{ ...ab(560 - 160, 460 - 160), width: 320, height: 320, borderRadius: 160, overflow: 'hidden', opacity: ph }}><Img src={staticFile('kamal.jpg')} style={{ width: 320, height: 320, objectFit: 'cover' }} /></div>
    <Chip text="کمال حقجو" at={ev('hi') + 0.6} x={560} y={690} color={C.gold} size={36} solid />
    <div style={{ ...ab(1150, 230), width: 420, height: 440, opacity: ball * (1 - 0.45 * no), transform: `scale(${0.94 + 0.06 * ball})` }}>
      <div style={{ ...ab(70, 40), width: 280, height: 280, borderRadius: 140, background: `radial-gradient(circle at 38% 32%, rgba(255,255,255,0.55), rgba(143,167,201,${0.25 + 0.15 * glow}) 35%, rgba(91,141,239,0.12) 70%)`,
        border: '2px solid rgba(143,167,201,0.6)', boxShadow: `0 0 ${50 + 30 * glow}px rgba(91,141,239,0.35)` }} />
      <div style={{ ...ab(90, 330), width: 240, height: 54, borderRadius: 14, background: 'linear-gradient(180deg,#3a3f4a,#1c2028)', border: '2px solid rgba(237,230,214,0.25)' }} />
    </div>
    <svg width={1920} height={1080} style={{ ...svgFull, opacity: no }}>
      <path d="M1230 290 L1490 550 M1490 290 L1230 550" stroke={C.red} strokeWidth={16} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - mv(t, ev('no'), 0.5)} />
    </svg>
    <Chip text="پیش‌بینی قطعی؟ نه" at={ev('no') + 0.3} x={1360} y={720} color={C.red} size={38} />
    <div style={{ ...ab(0, 800), width: 1920, textAlign: 'center', ...word(48, 900, C.gold2), opacity: ent(t, ev('nobody'), 0.5) }}>هیچ‌کس آینده را نمی‌داند</div>
  </>;
}

// ---------- the fork of three paths (bull up, base sideways, bear down); time runs right to left ----------
const FORK = { bull: { col: C.green, dy: -1, label: 'صعودی' }, base: { col: GREY, dy: 0, label: 'پایه' }, bear: { col: C.red, dy: 1, label: 'نزولی' } };
function forkPts(kind, ox, oy, ex, spread) {
  const f = FORK[kind]; return Array.from({ length: 61 }, (_, i) => { const u = i / 60;
    return [lerp(ox, ex, u), oy + f.dy * spread * smooth(u) + (kind === 'base' ? Math.sin(u * Math.PI * 5) * 26 * Math.min(1, u * 3) : 0)]; });
}
const dOf = (pts, k) => pts.slice(0, Math.max(2, Math.round(k * (pts.length - 1)) + 1)).map(([a, b], i) => `${i ? 'L' : 'M'}${a.toFixed(1)},${b.toFixed(1)}`).join(' ');
function Runner({ pts, at, col, period = 3.6 }) {          // a glow dot that keeps running along a path
  const t = useT(); if (t < at) return null;
  const u = ((t - at) % period) / period, p = pts[Math.min(pts.length - 1, Math.round(u * (pts.length - 1)))], o = Math.sin(Math.PI * u);
  return <circle cx={p[0]} cy={p[1]} r={11} fill={col} opacity={0.9 * o} style={{ filter: `drop-shadow(0 0 12px ${col})` }} />;
}

// ---------- H04: three scenarios instead of one forecast, each with its sign ----------
export function ForkIntro() {
  const t = useT(), ev = useEv(), ox = 1450, oy = 500, ex = 560, sp = 200;
  const P = { bull: forkPts('bull', ox, oy, ex, sp), base: forkPts('base', ox, oy, ex, sp), bear: forkPts('bear', ox, oy, ex, sp) };
  return <>
    <Headline text="سه سناریو، نه یک پیش‌بینی" at={ev('three')} y={140} />
    <svg width={1920} height={1080} style={svgFull}>
      <line x1={1720} x2={ox} y1={oy} y2={oy} stroke={C.gold2} strokeWidth={7} strokeLinecap="round" opacity={ent(t, 0.2, 0.5)} />
      {['bear', 'base', 'bull'].map(k => { const q = mv(t, ev(k), 1.0); return q > 0 && <path key={k} d={dOf(P[k], q)} fill="none" stroke={FORK[k].col} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />; })}
      <circle cx={ox} cy={oy} r={16} fill={C.gold2} opacity={ent(t, 0.3, 0.5)} />
      <Runner pts={P.base} at={ev('you')} col={C.gold2} />
    </svg>
    <Chip text="امروز" at={0.4} x={1600} y={oy - 46} color={C.gold} size={30} />
    {['bull', 'base', 'bear'].map((k, j) => { const end = P[k][60];
      return <React.Fragment key={k}>
        <Chip text={FORK[k].label} at={ev(k) + 0.6} x={end[0] - 110} y={end[1]} color={FORK[k].col} size={38} solid={k !== 'base'} />
        <Chip text="نشانه؟" at={ev('sig') + 0.5 + j * 0.35} x={P[k][44][0]} y={P[k][44][1] + (k === 'bear' ? 56 : -62)} color={C.blue} size={26} />
      </React.Fragment>; })}
    <div style={{ ...ab(0, 800), width: 1920, textAlign: 'center', ...word(40, 800, C.ink), opacity: ent(t, ev('you') + 0.4, 0.5) }}>
      در طول سال، خودت می‌بینی بازار در کدام مسیر است</div>
  </>;
}

// ---------- K1: one shared key: the US central bank (both markets were hit by it) ----------
export function KeyLocks() {
  const t = useT(), ev = useEv(), both = ent(t, ev('both'), 0.55), hit = ent(t, ev('hit'), 0.45), key = mv(t, ev('fed') - 0.4, 1.0), lab = ent(t, ev('fed') + 0.3, 0.5);
  const lockCard = (x, col, head, id) => <div style={{ ...ab(x, 270), width: 420, height: 380, ...panel(col + 'AA'), opacity: both, transform: `translateY(${(1 - both) * 30}px)`, ...center, flexDirection: 'column', gap: 18 }}>
    {head}<Gi name="lock" size={110} color={col === C.gold ? C.gold2 : BTC} at={ev('both') + 0.2} sw={3} />
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, opacity: hit, direction: 'rtl' }}><Arrow up={false} size={44} /><span style={word(34, 900, C.red)}>ضربه خورد</span></div></div>;
  return <>
    <Headline text="یک کلید مشترک" at={ev('key')} y={130} />
    {lockCard(1260, C.gold, <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}><Bar w={90} id="klg" label="" /><span style={word(44, 900, C.gold2)}>طلا</span></div>)}
    {lockCard(240, BTC, <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}><Coin size={70} id="klb" /><span style={word(44, 900, BTC)}>بیت‌کوین</span></div>)}
    <svg width={1920} height={1080} style={{ ...svgFull, opacity: lab }}>
      <path d="M1060 460 L1255 460" stroke={C.gold2} strokeWidth={4} strokeDasharray="12 10" /><path d="M860 460 L665 460" stroke={C.gold2} strokeWidth={4} strokeDasharray="12 10" />
    </svg>
    <div style={{ ...ab(960 - 110, 460 - 110), width: 220, height: 220, opacity: key, transform: `rotate(${(1 - key) * -90}deg) scale(${0.7 + 0.3 * key})`, filter: 'drop-shadow(0 0 26px rgba(232,201,106,0.6))' }}>
      <Gi name="key" size={220} color={C.gold2} at={ev('fed') - 0.4} sw={3.4} /></div>
    <Chip text="بانک مرکزی آمریکا" at={ev('fed') + 0.3} x={960} y={640} color={C.gold} size={40} solid />
  </>;
}

// ---------- K2: inflation stayed high -> the bank raised the rate -> US yields near 5% ----------
export function FedFlow() {
  const t = useT(), ev = useEv(), fill = mv(t, ev('y5') + 0.3, 1.6);
  return <>
    <Headline text="کلید امسال چطور کار کرد" at={0.1} y={150} />
    <Pill text="تورم بالا ماند" glyph="thermo" at={ev('infl')} x={1290} y={360} w={440} col={C.red} />
    <Chev x={1230} y={406} at={ev('rate') - 0.2} />
    <Pill text="نرخ بهره بالا رفت" glyph="gavel" at={ev('rate')} x={740} y={360} w={430} />
    <Chev x={680} y={406} at={ev('y5') - 0.2} />
    <Pill text="بازده اوراق حدود ۵٪" glyph="doc" at={ev('y5')} x={210} y={360} w={420} col={C.blue} />
    <div style={{ ...ab(410, 580), width: 1100, height: 150, ...panel('rgba(91,141,239,0.5)'), opacity: ent(t, ev('y5') + 0.2, 0.5), padding: '24px 40px', direction: 'rtl' }}>
      <div style={word(30, 800, C.mute)}>بازده اوراق آمریکا</div>
      <div style={{ ...ab(40, 92), width: 1020, height: 16, borderRadius: 8, background: 'rgba(255,255,255,0.08)' }} />
      <div style={{ position: 'absolute', right: 40, top: 92, width: 1020 * fill, height: 16, borderRadius: 8, background: `linear-gradient(270deg, ${C.blue}, #9CC0FF)`, boxShadow: '0 0 18px rgba(91,141,239,0.6)' }} />
      <div style={{ position: 'absolute', left: 40, top: 18, fontFamily: FA, fontWeight: 900, fontSize: 48, color: '#9CC0FF', direction: 'rtl' }}>{`${fa((5 * fill).toFixed(1)).replace(/[./]/, '٫')}٪`}</div>
    </div>
  </>;
}

// ---------- K3: risk-free 5% against assets with no yield or high risk: money moves out ----------
export function SafeScale() {
  const t = useT(), ev = useEv(), q = ent(t, ev('safe'), 0.55), tilt = mv(t, ev('five'), 1.2) * 9, fl = t > ev('out') ? (t - ev('out')) : -1;
  const px = 960, py = 300, L = 470, a = tilt * Math.PI / 180, lx = px - L * Math.cos(a), ly = py + L * Math.sin(a), rx = px + L * Math.cos(a), ry = py - L * Math.sin(a);
  return <>
    <svg width={1920} height={1080} style={{ ...svgFull, opacity: q }}>
      <path d={`M${px} ${py} L${px - 60} 740 H${px + 60} Z`} fill="rgba(237,230,214,0.08)" stroke="rgba(237,230,214,0.35)" strokeWidth={3} />
      <line x1={lx} y1={ly} x2={rx} y2={ry} stroke={C.gold2} strokeWidth={10} strokeLinecap="round" />
      <circle cx={px} cy={py} r={16} fill={C.gold2} />
      <line x1={lx} y1={ly} x2={lx} y2={ly + 120} stroke="rgba(237,230,214,0.4)" strokeWidth={3} /><line x1={rx} y1={ry} x2={rx} y2={ry + 120} stroke="rgba(237,230,214,0.4)" strokeWidth={3} />
      {fl >= 0 && Array.from({ length: 6 }, (_, i) => { const u = ((fl * 0.55 + i / 6) % 1), x = lerp(rx, lx, u), y = lerp(ry + 150, ly + 150, u) - Math.sin(Math.PI * u) * 150;
        return <circle key={i} cx={x} cy={y} r={14} fill={C.gold2} opacity={Math.sin(Math.PI * u) * clamp(fl / 0.6)} />; })}
    </svg>
    <div style={{ ...ab(lx - 230, ly + 120), width: 460, height: 190, ...panel('rgba(91,141,239,0.7)'), opacity: q, ...center, flexDirection: 'column', gap: 6 }}>
      <span style={word(40, 900, '#9CC0FF')}>اوراق آمریکا</span><span style={word(50, 900, C.ink)}>حدود ۵٪ سود</span><span style={word(28, 700, C.mute)}>بدون ریسک</span></div>
    <div style={{ ...ab(rx - 230, ry + 120), width: 460, height: 190, ...panel('rgba(232,201,106,0.5)'), opacity: q, ...center, flexDirection: 'column', gap: 10 }}>
      <span style={word(36, 900, C.gold2)}>طلا · بدون سود</span><span style={word(36, 900, BTC)}>بیت‌کوین · پرریسک</span></div>
    <Chip text="سرمایه به سمت سود بدون ریسک می‌رود" at={ev('out') + 0.5} x={960} y={810} color={C.blue} size={36} />
  </>;
}

// ---------- G0: gold today: ~3650; the funds sold, the central banks still buy (~675 t) ----------
export function GoldNow() {
  const t = useT(), ev = useEv(), now = ent(t, ev('now'), 0.55), f = ent(t, ev('funds'), 0.55), cb = ent(t, ev('cb'), 0.55), st = clamp((t - ev('t675') + 1.0) / 2.2);
  return <>
    <div style={{ ...ab(0, 128), width: 1920, ...center, gap: 20, opacity: ent(t, ev('sec'), 0.5) }}><Bar w={96} id="gns" label="" /><span style={word(52, 900, C.gold2)}>بخش اول: طلا</span></div>
    <div style={{ ...ab(1060, 250), width: 600, height: 300, ...panel('rgba(232,201,106,0.6)'), opacity: now, transform: `translateY(${(1 - now) * 24}px)`, direction: 'rtl', padding: '26px 36px' }}>
      <div style={word(32, 800, C.mute)}>وضعیت فعلی</div>
      <div style={{ fontFamily: FA, fontWeight: 900, fontSize: 66, color: C.gold2, opacity: ent(t, ev('px'), 0.5), direction: 'rtl', whiteSpace: 'nowrap', marginTop: 22 }}>{'حدود ۳۶۵۰ دلار'}</div>
      <div style={{ ...word(26, 700, C.mute), direction: 'ltr', textAlign: 'right' }}>XAU/USD</div>
    </div>
    <div style={{ ...ab(1060, 590), width: 600, height: 230, ...panel('rgba(230,50,18,0.7)'), opacity: f, transform: `translateY(${(1 - f) * 24}px)`, direction: 'rtl', padding: '24px 36px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}><Arrow up={false} size={48} /><span style={word(40, 900, C.red)}>صندوق‌های بزرگ</span></div>
      <div style={{ ...word(34, 800, C.ink), marginTop: 18 }}>فروختند</div>
      {[0, 1, 2].map(i => { const u = clamp((t - ev('funds') - 0.6 - i * 0.5) / 1.6); return <div key={i} style={{ ...ab(80 + i * 90 - u * 60, 120 + u * 60), opacity: 1 - u }}><Bar w={80} id={`gnf${i}`} label="" /></div>; })}
    </div>
    <div style={{ ...ab(260, 250), width: 760, height: 570, ...panel('rgba(38,166,154,0.75)'), opacity: cb, transform: `translateY(${(1 - cb) * 24}px)`, direction: 'rtl', padding: '26px 36px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}><Icon name="bank" size={64} color={C.green} at={ev('cb')} sw={2.6} /><span style={word(42, 900, C.green)}>بانک‌های مرکزی کشورها</span></div>
      <div style={{ ...word(34, 800, C.ink), marginTop: 14 }}>هنوز می‌خرند</div>
      <div style={{ ...ab(40, 230), fontFamily: FA, fontWeight: 900, fontSize: 100, color: C.ink, opacity: ent(t, ev('t675'), 0.5), direction: 'rtl' }}>{'حدود ۶۷۵ تن'}</div>
      <div style={{ ...ab(40, 360), ...word(28, 700, C.mute), opacity: ent(t, ev('t675') + 0.5, 0.5) }}>تا پایان فصل سوم ۲۰۲۶</div>
      {Array.from({ length: 6 }, (_, i) => { const q = clamp((st * 6 - i)), r = Math.floor(i / 3), c = i % 3;
        return <div key={i} style={{ position: 'absolute', right: 40 + c * 120 + r * 60, top: 470 - r * 62 - (1 - q) * 40, opacity: q }}><Bar w={110} id={`gnc${i}`} label="" /></div>; })}
    </div>
  </>;
}

// ---------- G1–G3, B2–B3: one scenario of one market on the fork, with its conditions, value and sign ----------
export function Scenario({ shot }) {
  const t = useT(), ev = useEv(), { market, path, conds = [], value, src, sign, inst, shield } = shot, f = FORK[path];
  const ox = 1120, oy = 480, ex = 300, sp = 200, P = { bull: forkPts('bull', ox, oy, ex, sp), base: forkPts('base', ox, oy, ex, sp), bear: forkPts('bear', ox, oy, ex, sp) };
  const s0 = ev('s'), draw = mv(t, s0 + 0.3, 1.4), end = P[path][60], vq = value ? ent(t, ev(value[1]), 0.5) : 0, gold = market === 'gold';
  const card = sign || inst, cq = card ? ent(t, ev(card[1]), 0.55) : 0;
  return <>
    <div style={{ ...ab(0, 140), width: 1920, ...center, gap: 18, opacity: ent(t, s0, 0.5) }}>
      {gold ? <Bar w={80} id={`scm${shot.id}`} label="" /> : <Coin size={62} id={`scm${shot.id}`} />}
      <span style={word(50, 900, gold ? C.gold2 : BTC)}>{gold ? 'طلا' : 'بیت‌کوین'}</span><span style={word(50, 900, C.mute)}>·</span>
      <span style={word(50, 900, f.col === GREY ? C.ink : f.col)}>{`سناریوی ${f.label}`}</span></div>
    <svg width={1920} height={1080} style={svgFull}>
      <line x1={ox + 120} x2={ox} y1={oy} y2={oy} stroke={C.gold2} strokeWidth={6} strokeLinecap="round" opacity={ent(t, s0, 0.5)} />
      {['bull', 'base', 'bear'].filter(k => k !== path).map(k => <path key={k} d={dOf(P[k], 1)} fill="none" stroke={FORK[k].col} strokeWidth={4} strokeLinecap="round" opacity={0.18 * ent(t, s0, 0.5)} />)}
      {path === 'base' && vq > 0 && <rect x={ex - 30} y={oy - 70} width={(ox - ex) * 0.62} height={140} rx={18} fill="rgba(154,164,178,0.1)" stroke={GREY} strokeWidth={2} strokeDasharray="10 8" opacity={vq} />}
      {draw > 0 && <path d={dOf(P[path], draw)} fill="none" stroke={f.col} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" style={{ filter: `drop-shadow(0 0 10px ${f.col}88)` }} />}
      <circle cx={ox} cy={oy} r={15} fill={C.gold2} opacity={ent(t, s0, 0.5)} />
      <Runner pts={P[path]} at={s0 + 1.8} col={f.col} period={3.2} />
    </svg>
    <Chip text={gold ? 'امروز · حدود ۳۶۵۰' : 'امروز · حدود ۴۵ هزار'} at={s0 + 0.2} x={ox + 30} y={oy + (path === 'bear' ? -52 : 52)} color={C.gold} size={28} />
    {value && <div style={{ ...ab(70, path === 'bull' ? end[1] + 40 : path === 'bear' ? end[1] + 14 : oy - 170), transform: `scale(${0.92 + 0.08 * vq})`, transformOrigin: 'left center', opacity: vq, textAlign: 'left' }}>
      <div style={{ fontFamily: FA, fontWeight: 900, fontSize: path === 'base' ? 46 : 64, color: f.col === GREY ? C.ink : f.col, direction: 'rtl', whiteSpace: 'nowrap', textShadow: '0 4px 20px rgba(0,0,0,0.6)' }}>{value[0]}</div>
      {src && <div style={{ ...word(24, 700, C.mute), opacity: ent(t, ev(value[1]) + 0.4, 0.5) }}>{`به گفتهٔ ${src}`}</div>}</div>}
    {shield && <div style={{ ...ab(150, 690), opacity: ent(t, ev(shield), 0.5), ...center, flexDirection: 'column', gap: 6 }}>
      <Icon name="shield" size={96} color={C.gold2} at={ev(shield)} sw={2.6} /><span style={word(28, 900, C.gold2)}>پناهگاه امن</span></div>}
    {conds.length > 0 && <div style={{ ...ab(1310, 250), ...word(34, 900, C.mute), opacity: ent(t, ev(conds[0][1]) - 0.2, 0.5), width: 470, textAlign: 'right' }}>{path === 'base' && !gold ? 'مسیر:' : 'اگر…'}</div>}
    {conds.map(([text, k], j) => { const q = ent(t, ev(k), 0.5); return <div key={j} style={{ ...ab(1260, 310 + j * 112), width: 540, height: 92, ...panel(f.col + 'AA'), borderRadius: 22, opacity: q,
      transform: `translateX(${(1 - q) * -30}px)`, display: 'flex', alignItems: 'center', gap: 16, padding: '0 22px', direction: 'rtl' }}>
      <div style={{ width: 44, height: 44, borderRadius: 22, border: `2px solid ${f.col}`, ...center, ...word(24, 900, f.col), flex: 'none' }}>{fa(j + 1)}</div>
      <span style={word(text.length > 24 ? 27 : 31, 800, C.ink)}>{text}</span></div>; })}
    {card && <div style={{ ...ab(330, 720), width: 1260, height: 110, ...panel(sign ? 'rgba(91,141,239,0.7)' : 'rgba(232,201,106,0.6)'), borderRadius: 24, opacity: cq, transform: `translateY(${(1 - cq) * 20}px)`,
      display: 'flex', alignItems: 'center', gap: 20, padding: '0 34px', direction: 'rtl' }}>
      <Icon name={sign ? 'eye' : 'bank'} size={58} color={sign ? C.blue : C.gold2} at={ev(card[1])} />
      <span style={word(32, 900, sign ? '#9CC0FF' : C.gold2)}>{sign ? 'نشانه:' : card[0]}</span>
      <span style={word(32, 800, C.ink)}>{sign ? card[0] : value ? `${value[0]} · قبل از برگشت بزرگ` : ''}</span>
      {inst && <span style={{ marginRight: 'auto', ...word(26, 800, C.gold2), opacity: ent(t, ev(card[1]) + 1.2, 0.5) }}>هدف، نه وعده</span>}</div>}
  </>;
}

// ---------- B0: bitcoin from the record above 126k (October 2025) to about 45k ----------
const BP_A = [[0, 95], [1, 100], [3, 80], [5, 106], [6.5, 118], [7.5, 113], [9.2, 126.5], [10.4, 92], [11.5, 88], [13, 80], [15, 71], [17, 67], [19, 73], [20.6, 62], [21.6, 58], [22.2, 41.5], [22.5, 51], [23, 45]];
const bpAt = m => { for (let k = 0; k < BP_A.length - 1; k++) { const [a, pa] = BP_A[k], [b, pb] = BP_A[k + 1]; if (m <= b) { const u = (m - a) / (b - a); return [pa + (pb - pa) * (1 - Math.cos(Math.PI * u)) / 2, Math.sin(Math.PI * u)]; } } return [BP_A[BP_A.length - 1][1], 0]; };
const BP_R = seeded(126), BP = Array.from({ length: 231 }, (_, i) => { const m = i / 10, [p, w] = bpAt(m); return [m, p + (BP_R() - 0.5) * 5 * w]; });
export function BtcPath() {
  const t = useT(), ev = useEv();
  const X = m => 250 + m * (1290 / 23), Y = p => 800 - (p - 30) / 110 * 540;
  const k = mv(t, 0.4, Math.max(1.5, ev('px') - 0.6)), mCur = 23 * k, pts = BP.filter(([m]) => m <= mCur);
  const d = pts.map(([m, p], i) => `${i ? 'L' : 'M'}${X(m).toFixed(1)},${Y(p).toFixed(1)}`).join(' ');
  const rec = ent(t, ev('rec'), 0.5), nw = ent(t, ev('px'), 0.5), sx = ent(t, ev('sixty'), 0.6), mo = ent(t, ev('month'), 0.5);
  return <>
    <div style={{ ...ab(0, 118), width: 1920, ...center, gap: 18, opacity: ent(t, ev('sec'), 0.5) }}><Coin size={64} id="bps" /><span style={word(50, 900, BTC)}>بخش دوم: بیت‌کوین</span></div>
    <div style={{ ...ab(150, 200), width: 1620, height: 680, ...panel('rgba(237,230,214,0.2)'), borderRadius: 24, opacity: ent(t, ev('now') - 0.6, 0.5) }} />
    <div style={{ ...ab(1580, 226), ...word(30, 900, BTC), opacity: ent(t, ev('now') - 0.4, 0.5), direction: 'ltr' }}>BTC/USD</div>
    <svg width={1920} height={1080} style={svgFull}>
      <defs><linearGradient id="bpA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={BTC} stopOpacity="0.22" /><stop offset="1" stopColor={BTC} stopOpacity="0" /></linearGradient></defs>
      {[40, 60, 80, 100, 120].map(p => <g key={p} opacity={ent(t, ev('now') - 0.3, 0.5)}><line x1={230} x2={1560} y1={Y(p)} y2={Y(p)} stroke="rgba(237,230,214,0.07)" strokeWidth={2} />
        <text x={1585} y={Y(p) + 9} fontFamily={FA} fontWeight={700} fontSize={24} fill="rgba(237,230,214,0.45)">{`${fa(p)} هزار`}</text></g>)}
      {[[0, '۲۰۲۵', 'start'], [9.2, 'اکتبر ۲۰۲۵', 'middle'], [23, 'دسامبر ۲۰۲۶', 'end']].map(([m, s, a], j) =>
        <text key={j} x={X(m)} y={846} textAnchor={a} fontFamily={FA} fontWeight={700} fontSize={26} fill="rgba(237,230,214,0.5)" opacity={ent(t, ev('now') - 0.2 + j * 0.1, 0.5)}>{s}</text>)}
      {pts.length > 1 && <path d={`${d} L${X(pts[pts.length - 1][0])},800 L${X(0)},800 Z`} fill="url(#bpA)" />}
      {pts.length > 1 && <path d={d} fill="none" stroke={BTC} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" />}
      {mo > 0 && <rect x={X(21.9)} y={Y(66)} width={X(23) - X(21.9) + 18} height={Y(38) - Y(66)} rx={14} fill="rgba(230,50,18,0.12)" stroke={C.red} strokeWidth={3} strokeDasharray="10 8" opacity={mo} />}
      {rec > 0 && <circle cx={X(9.2)} cy={Y(126.5)} r={13} fill={C.gold2} opacity={rec} style={{ filter: 'drop-shadow(0 0 14px rgba(232,201,106,0.9))' }} />}
      {nw > 0 && <circle cx={X(23)} cy={Y(45)} r={13} fill={C.red} opacity={nw} style={{ filter: 'drop-shadow(0 0 14px rgba(230,50,18,0.9))' }} />}
      {sx > 0 && <line x1={X(9.2)} y1={Y(126.5)} x2={lerp(X(9.2), X(23), sx)} y2={lerp(Y(126.5), Y(45), sx)} stroke={C.red} strokeWidth={4} strokeDasharray="14 10" opacity={sx} />}
    </svg>
    <Chip text="امروز · حدود ۴۵ هزار دلار" at={ev('px')} x={X(20.6)} y={Y(45) + 64} color={C.red} size={30} />
    <Chip text="رکورد · بالای ۱۲۶ هزار دلار" at={ev('rec')} x={X(9.2)} y={Y(126.5) - 46} color={C.gold} size={30} solid />
    <div style={{ ...ab(1000, 318), opacity: sx, transform: `scale(${0.9 + 0.1 * sx})`, padding: '10px 34px 16px', borderRadius: 22, background: C.red, fontFamily: FA, fontWeight: 900, fontSize: 72, color: '#fff', direction: 'rtl', boxShadow: '0 16px 40px rgba(230,50,18,0.45)', whiteSpace: 'nowrap' }}>{'افت بیش از ۶۰٪'}</div>
    <Chip text="یک ماه اخیر: افت بیش از ۲۰٪" at={ev('month') + 0.4} x={1330} y={500} color={C.red} size={30} />
    <Note x={190} y={220} at={ev('now')} text="مسیر ساده‌شده برای نمایش · پیشنهاد معامله نیست" />
  </>;
}

// ---------- B1: why: the same key (high rates), money leaving the bitcoin funds, less hype ----------
export function BtcWhy() {
  const t = useT(), ev = useEv(), ef = t - ev('etf') - 0.6, hy = 1 - 0.75 * mv(t, ev('hype') + 0.4, 2.2);
  const card = (x, k, children, col) => { const q = ent(t, ev(k), 0.55); return <div style={{ ...ab(x, 270), width: 500, height: 520, ...panel(col + 'AA'), opacity: q, transform: `translateY(${(1 - q) * 30}px)`, direction: 'rtl', padding: '30px 34px' }}>{children}</div>; };
  return <>
    <Headline text="چرا بیت‌کوین ریخت؟" at={ev('why')} y={150} />
    {card(1290, 'key', <>
      <div style={{ ...center, height: 230 }}><Gi name="key" size={170} color={C.gold2} at={ev('key')} sw={3} /></div>
      <div style={word(42, 900, C.gold2)}>نرخ بهرهٔ بالا</div><div style={{ ...word(30, 700, C.mute), marginTop: 12 }}>همان کلید مشترک</div></>, C.gold)}
    {card(710, 'etf', <>
      <div style={{ position: 'relative', height: 230 }}><div style={{ ...ab(140, 50) }}><Gi name="fund" size={150} color={C.blue} at={ev('etf')} sw={3} /></div>
        {ef > 0 && Array.from({ length: 5 }, (_, i) => { const u = ((ef * 0.5 + i / 5) % 1); return <div key={i} style={{ ...ab(200 - u * 190, 110 + Math.sin(u * Math.PI) * -70 + u * 60), opacity: Math.sin(Math.PI * u) * clamp(ef / 0.6) }}><Coin size={44} id={`bwc${i}`} /></div>; })}</div>
      <div style={word(36, 900, '#9CC0FF')}>خروج پول از صندوق‌ها</div><div style={{ ...word(28, 700, C.mute), marginTop: 12 }}>صندوق‌های بیت‌کوین در بورس آمریکا</div></>, C.blue)}
    {card(130, 'hype', <>
      <div style={{ position: 'relative', height: 230, ...center }}><div style={{ opacity: hy, transform: `scale(${0.6 + 0.4 * hy})` }}><Gi name="flame" size={150} color={BTC} at={ev('hype')} sw={3} /></div></div>
      <div style={word(42, 900, BTC)}>هیجان کمتر</div><div style={{ ...word(28, 700, C.mute), marginTop: 12 }}>هیجانی که پارسال بازار را بالا برد</div></>, BTC)}
  </>;
}

// ---------- B4: the bull case: the institutions' targets, the conditions, and the targets cut this year ----------
export function Targets() {
  const t = useT(), ev = useEv(), wn = ent(t, ev('warn'), 0.5), cut = mv(t, ev('cut'), 0.8);
  const inst = (x, k, name, num) => { const q = ent(t, ev(k), 0.55);
    return <div style={{ ...ab(x, 230), width: 600, height: 250, ...panel('rgba(38,166,154,0.75)'), opacity: q * (1 - 0.35 * wn), transform: `translateY(${(1 - q) * 24}px)`, direction: 'rtl', padding: '22px 34px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}><Icon name="bank" size={52} color={C.green} at={ev(k)} sw={2.6} /><span style={word(36, 900, C.ink)}>{name}</span></div>
      <div style={{ ...word(26, 700, C.mute), marginTop: 10 }}>هدف پایان ۲۰۲۷</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 6 }}><span style={{ fontFamily: FA, fontWeight: 900, fontSize: 60, color: C.green, direction: 'rtl', whiteSpace: 'nowrap' }}>{num}</span>
        {cut > 0 && <div style={{ opacity: cut, transform: `translateY(${cut * 10}px)` }}><Arrow up={false} size={52} /></div>}</div></div>; };
  return <>
    <div style={{ ...ab(0, 140), width: 1920, ...center, gap: 18, opacity: ent(t, ev('s'), 0.5) }}><Coin size={62} id="tgm" /><span style={word(50, 900, BTC)}>بیت‌کوین</span>
      <span style={word(50, 900, C.mute)}>·</span><span style={word(50, 900, C.green)}>سناریوی صعودی</span></div>
    {inst(1020, 'sc', 'بانک استاندارد چارترد', '۱۰۰ هزار دلار')}
    {inst(300, 'td', 'مؤسسهٔ تی‌دی کاوِن', 'حدود ۱۰۴ هزار دلار')}
    <Chip text="هدف، نه وعده" at={ev('td') + 2.0} x={960} y={518} color={C.gold} size={32} solid />
    <div style={{ ...ab(1500, 580), ...word(34, 900, C.mute), opacity: ent(t, ev('cond'), 0.5), width: 300, textAlign: 'right' }}>شرط:</div>
    {[['c1', 'پایان افزایش نرخ'], ['c2', 'برگشت پول به صندوق‌ها'], ['c3', 'آرام شدن ریسک‌ها']].map(([k, s], j) =>
      <Pill key={k} text={s} at={ev(k)} x={1240 - j * 500} y={630} w={470} h={84} col={C.green} size={30} />)}
    <div style={{ ...ab(360, 760), width: 1200, height: 96, ...panel('rgba(230,50,18,0.75)'), borderRadius: 24, opacity: wn, transform: `translateY(${(1 - wn) * 18}px)`, ...center, gap: 18, direction: 'rtl' }}>
      <Mark kind="warn" at={ev('warn')} x={0} y={0} size={0} />
      <Arrow up={false} size={46} /><span style={word(34, 900, C.ink)}>همین مؤسسه‌ها امسال هدف‌هایشان را</span><span style={{ ...word(34, 900, C.red), opacity: ent(t, ev('cut'), 0.5) }}>چند بار پایین آوردند</span></div>
  </>;
}

// ---------- R1: rule 1: a scenario is a map, not a forecast; check the signs once a month ----------
export function MonthCheck() {
  const t = useT(), ev = useEv(), mp = ent(t, ev('map'), 0.55), cal = ent(t, ev('month'), 0.55);
  return <>
    <Headline text="قانون ۱: سناریو، پیش‌بینی نیست" at={ev('r')} y={160} />
    <div style={{ ...ab(1100, 250), width: 560, height: 580, ...panel('rgba(232,201,106,0.6)'), opacity: mp, transform: `translateY(${(1 - mp) * 24}px)`, ...center, flexDirection: 'column', gap: 20, direction: 'rtl' }}>
      <Gi name="map" size={210} color={C.gold2} at={ev('map')} sw={2.6} />
      <span style={word(54, 900, C.gold2)}>سناریو = نقشه</span>
      <span style={{ ...word(30, 800, C.ink), opacity: ent(t, ev('know'), 0.5) }}>از قبل می‌دانی</span>
      <span style={{ ...word(30, 800, C.ink), opacity: ent(t, ev('know') + 0.6, 0.5) }}>اگر نشانه دیدی، چه کار کنی</span></div>
    <div style={{ ...ab(260, 250), width: 780, height: 580, ...panel('rgba(91,141,239,0.6)'), opacity: cal, transform: `translateY(${(1 - cal) * 24}px)`, direction: 'rtl', padding: '28px 36px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}><Icon name="calendar" size={60} color={C.blue} at={ev('month')} sw={2.6} /><span style={word(42, 900, '#9CC0FF')}>هر ماه یک بار چک کن</span></div>
      {[['c1', 'گزارش تورم'], ['c2', 'تصمیم بانک مرکزی'], ['c3', 'بازده اوراق'], ['c4', 'بیت‌کوین: پول صندوق‌ها']].map(([k, s], j) => { const q = ent(t, ev(k), 0.45);
        return <div key={k} style={{ ...ab(36, 130 + j * 108), width: 708, height: 88, borderRadius: 18, border: '1.5px solid rgba(237,230,214,0.16)', background: 'rgba(13,17,23,0.4)', opacity: 0.35 + 0.65 * q,
          display: 'flex', alignItems: 'center', gap: 20, padding: '0 22px' }}>
          <div style={{ position: 'relative', width: 56, height: 56, flex: 'none' }}><Mark kind="tick" at={ev(k)} x={28} y={28} size={56} /></div><span style={word(36, 800, C.ink)}>{s}</span></div>; })}
    </div>
  </>;
}

// ---------- R2: rule 2: don't fall for big forecast numbers ----------
const BIGN = [['۱۰۰ هزار', 700, 330, 0.2], ['۱۵۰ هزار', 1280, 300, 0.5], ['۶۰۰۰ دلار', 420, 560, 0.8], ['۱۰۴ هزار', 1080, 560, 1.1], ['۸۵ هزار', 1520, 580, 1.4], ['۲۰۰ هزار', 820, 720, 1.7]];
export function BigNumbers() {
  const t = useT(), ev = useEv(), no = ent(t, ev('none'), 0.5), on = ent(t, ev('only'), 0.6);
  return <>
    <Headline text="قانون ۲: به عددهای بزرگ دل نبند" at={ev('r')} y={160} />
    {BIGN.map(([s, x, y, d], j) => { const q = ent(t, ev('r') + 0.8 + d, 0.6), fx = Math.sin(t * 0.6 + j) * 14, fy = Math.cos(t * 0.5 + j * 1.7) * 10;
      return <div key={j} style={{ ...ab(x + fx, y + 50 + fy), transform: 'translate(-50%,-50%)', opacity: q * (1 - 0.88 * on), fontFamily: FA, fontWeight: 900, fontSize: 86, color: C.gold2, direction: 'rtl', whiteSpace: 'nowrap',
        textShadow: '0 0 30px rgba(232,201,106,0.25)' }}>{s}
        {no > 0 && <div style={{ position: 'absolute', left: -10, right: -10, top: '52%', height: 7, borderRadius: 4, background: C.red, transform: `scaleX(${clamp((t - ev('none') - j * 0.15) / 0.4)})`, transformOrigin: 'right' }} />}</div>; })}
    <Chip text="هیچ مؤسسه‌ای امسال کاملاً درست نگفت" at={ev('none') + 0.4} x={960} y={302} color={C.red} size={34} />
    <div style={{ ...ab(360, 440), width: 1200, height: 230, ...panel('rgba(232,201,106,0.7)'), background: 'rgba(16,20,28,0.94)', opacity: on, transform: `scale(${0.95 + 0.05 * on})`, ...center, flexDirection: 'column', gap: 14, direction: 'rtl' }}>
      <span style={word(46, 900, C.gold2)}>عدد هدف = یک سناریو</span>
      <span style={word(34, 800, C.ink)}>فقط نشان می‌دهد آن مؤسسه به کدام مسیر فکر می‌کند</span></div>
  </>;
}

// ---------- R3: rule 3: today's structure, not the year's direction; structure, stop loss, 1% risk ----------
function candles(seed, trend, spike, spikeUp) {
  const r = seeded(seed), out = []; let p = 50;
  for (let i = 0; i < 26; i++) { const big = i === spike, mv_ = big ? (spikeUp ? 1 : -1) * 15 : trend * 1.6 + (r() - 0.5) * 6, o = p, c = p + mv_;
    out.push({ o, c, h: Math.max(o, c) + r() * 3, l: Math.min(o, c) - r() * 3, big }); p = c; }
  return out;
}
const CU = candles(31, 1, 17, false), CD = candles(32, -1, 15, true);
function MiniChart({ x, y, w, h, data, at, hi, title, col }) {
  const t = useT(), q = ent(t, at, 0.55), lo = Math.min(...data.map(d => d.l)), hi_ = Math.max(...data.map(d => d.h)), Y = v => y + 92 + (h - 124) * (1 - (v - lo) / (hi_ - lo)), step = (w - 80) / data.length;
  const n = Math.round(data.length * mv(t, at, 1.6)), glow = ent(t, hi, 0.5);
  return <>
    <div style={{ ...ab(x, y), width: w, height: h, ...panel(col + 'AA'), opacity: q, transform: `translateY(${(1 - q) * 24}px)` }} />
    <div style={{ ...ab(x + w - 40, y + 22), transform: 'translateX(-100%)', ...word(34, 900, col), opacity: q }}>{title}</div>
    <svg width={1920} height={1080} style={{ ...svgFull, opacity: q }}>
      {data.slice(0, n).map((d, i) => { const cx = x + 40 + i * step + step / 2, up = d.c >= d.o, c = up ? C.green : C.red;
        return <g key={i} opacity={d.big ? 1 : 0.85}><line x1={cx} x2={cx} y1={Y(d.h)} y2={Y(d.l)} stroke={c} strokeWidth={2} />
          <rect x={cx - step * 0.32} y={Y(Math.max(d.o, d.c))} width={step * 0.64} height={Math.max(3, Math.abs(Y(d.o) - Y(d.c)))} fill={c} rx={1.5} />
          {d.big && glow > 0 && <rect x={cx - step * 0.8} y={Y(Math.max(d.h, d.o, d.c)) - 12} width={step * 1.6} height={Math.abs(Y(d.l) - Y(d.h)) + 24} rx={10} fill="none" stroke={C.gold2} strokeWidth={4} opacity={glow} />}</g>; })}
    </svg>
  </>;
}
export function Structure() {
  const t = useT(), ev = useEv();
  return <>
    <Headline text="قانون ۳: ساختار امروز، نه جهت سال" at={ev('r')} y={160} />
    <Chip text="جهت سال مهم نیست" at={ev('dir')} x={960} y={292} color={C.mute} size={30} />
    <MiniChart x={1000} y={332} w={660} h={360} data={CU} at={ev('up') - 0.6} hi={ev('up') + 1.4} title="سال صعودی" col={C.green} />
    <Chip text="روز نزولی بزرگ" at={ev('up') + 1.6} x={1330} y={724} color={C.red} size={28} />
    <MiniChart x={260} y={332} w={660} h={360} data={CD} at={ev('down') - 0.6} hi={ev('down') + 1.2} title="سال نزولی" col={C.red} />
    <Chip text="برگشت تند" at={ev('down') + 1.4} x={590} y={724} color={C.green} size={28} />
    {[['rule', 'فقط با ساختار', C.gold2, 1240], ['sl', 'حد ضرر', C.red, 760], ['risk', 'ریسک ۱٪', C.green, 280]].map(([k, s, col, x]) =>
      <Pill key={k} text={s} at={ev(k)} x={x} y={770} w={400} h={80} col={col} size={34} />)}
  </>;
}

// ---------- SUM: the key, gold, bitcoin; none of it is a buy or sell signal ----------
export function SummaryF() {
  const t = useT(), ev = useEv(), rows = ['r1', 'r2', 'r3'], cur = rows.reduce((c, k, j) => (t >= ev(k) ? j : c), -1);
  const box = (j, k, children) => { const q = ent(t, ev(k), 0.5), on = j === cur;
    return <div key={j} style={{ ...ab(280, 250 + j * 160), width: 1360, height: 136, ...panel(on ? 'rgba(232,201,106,0.7)' : 'rgba(237,230,214,0.18)'), borderRadius: 22,
      opacity: q * (on || cur < 0 ? 1 : 0.62), transform: `translateX(${(1 - q) * -40}px)`, display: 'flex', alignItems: 'center', direction: 'rtl', padding: '0 30px', gap: 22 }}>
      <div style={{ width: 60, height: 60, borderRadius: 30, border: `2px solid ${C.gold}`, ...center, fontFamily: FA, fontWeight: 900, fontSize: 32, color: on ? '#1b1203' : C.gold, background: on ? C.gold : 'transparent', flex: 'none' }}>{fa(j + 1)}</div>
      {children}</div>; };
  const piece = (k, text, col, size = 38) => <span style={{ ...word(size, 900, col), opacity: ent(t, ev(k), 0.45) }}>{text}</span>;
  return <>
    <Headline text="خلاصه" at={ev('t')} y={150} />
    {box(0, 'r1', <><Icon name="bank" size={58} color={C.gold2} at={ev('r1')} /><span style={word(40, 900, C.ink)}>کلید هر دو بازار:</span>{piece('r1', 'بانک مرکزی آمریکا', C.gold2, 40)}</>)}
    {box(1, 'r2', <><Bar w={80} id="smg" label="" />{piece('r2', 'طلا:', C.gold2)}{piece('r2', 'نزولی اگر نرخ و دلار قوی', C.red, 34)}{piece('bull', '· صعودی اگر اقتصاد ضعیف', C.green, 34)}</>)}
    {box(2, 'r3', <><Coin size={56} id="smb" />{piece('r3', 'بیت‌کوین:', BTC)}{piece('r3', 'همان کلید', C.ink, 36)}{piece('fund', '+ پول صندوق‌ها', '#9CC0FF', 36)}</>)}
    <Stamp text="پیشنهاد خرید یا فروش نیست" at={ev('no')} x={960} y={790} color={C.red} size={46} rot={-3} />
  </>;
}

// ---------- Q: the comment question: which scenario for gold in 2027? ----------
export function CommentQ() {
  const t = useT(), ev = useEv(), q = ent(t, ev('c'), 0.55), wh = t - ev('which'), hl = wh > 0.6 ? Math.floor((wh - 0.6) / 0.9) % 3 : -1;
  return <>
    <div style={{ ...ab(960 - 80, 170), opacity: q }}><Gi name="comment" size={160} color={C.gold2} at={ev('c')} sw={3} /></div>
    <div style={{ ...ab(0, 360), width: 1920, textAlign: 'center', ...word(40, 800, C.mute), opacity: q }}>در کامنت بنویس</div>
    <div style={{ ...ab(0, 420), width: 1920, textAlign: 'center', ...word(74, 900, C.ink), opacity: ent(t, ev('c') + 0.8, 0.55) }}>۲۰۲۷ برای طلا کدام سناریو؟</div>
    {[['صعودی', C.green], ['پایه', GREY], ['نزولی', C.red]].map(([s, col], j) => { const o = ent(t, ev('which') + j * 0.2, 0.45), on = j === hl;
      return <div key={j} style={{ ...ab(1200 - j * 400, 600), width: 320, height: 120, borderRadius: 60, ...center, opacity: o, border: `3px solid ${col}`,
        background: on ? col : 'rgba(22,27,34,0.92)', boxShadow: on ? `0 0 40px ${col}66` : 'none', transform: `scale(${on ? 1.05 : 1})`, ...word(48, 900, on ? '#131722' : col) }}>{s}</div>; })}
  </>;
}
