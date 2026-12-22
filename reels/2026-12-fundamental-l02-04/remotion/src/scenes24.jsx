// Scenes of the fundamental analysis course, lessons 2 to 4 (input/BUILD.md): the flood of news, the eight groups dealt onto a desk and
// the crowned rate group, the group details (thermometer, jobs, growth, cart), the star tiers, the main rule (the surprise), the usual
// direction (the dollar-gold seesaw, the yield, the Dow, the safe haven), the weekly routine (filter, clocks, table, coloured days, the
// story of the week), the news day (three zones, the open trade, the whipsaw, the 15-minute candle, rate day, speeches), the two mistakes
// and the journal. Each scene reads its event times through useEv() and draws one idea; the camera move is added by Lesson.jsx.
import React from 'react';
import { C, FA, NUM, tone, ent, mv, clamp, fa, useT, useEv, useShot, center, panel, Panel, Headline, Chip, Stamp, Mark, Icon, NumDisc, seeded } from './kit.jsx';
import { Txt, svgFull } from './generic.jsx';

// ---- extra line glyphs (64 x 64) ----
const GL = {
  cart: 'M6 12 H14 L20 40 H50 L56 20 H17 M24 50 A4 4 0 1 0 24.01 50 Z M46 50 A4 4 0 1 0 46.01 50 Z',
  house: 'M8 30 L32 10 L56 30 M14 26 V54 H50 V26 M27 54 V38 H37 V54',
  barrel: 'M18 8 H46 C50 20 50 44 46 56 H18 C14 44 14 20 18 8 Z M15 20 H49 M15 44 H49 M32 26 C28 32 28 36 32 38 C36 36 36 32 32 26 Z',
  thermo: 'M26 40 V12 A6 6 0 0 1 38 12 V40 A12 12 0 1 1 26 40 Z M32 18 V44',
  bolt: 'M36 4 L14 36 H30 L26 60 L50 26 H34 Z',
  factory: 'M6 56 V30 L20 38 V30 L34 38 V30 L48 38 V12 H56 V56 Z M12 48 H18 M26 48 H32 M40 48 H46',
  mic: 'M32 8 A8 8 0 0 1 40 16 V32 A8 8 0 0 1 24 32 V16 A8 8 0 0 1 32 8 Z M16 30 C16 40 22 46 32 46 C42 46 48 40 48 30 M32 46 V56 M22 56 H42',
  dice: 'M10 10 H54 V54 H10 Z M22 22 A2 2 0 1 0 22.01 22 Z M42 22 A2 2 0 1 0 42.01 22 Z M32 32 A2 2 0 1 0 32.01 32 Z M22 42 A2 2 0 1 0 22.01 42 Z M42 42 A2 2 0 1 0 42.01 42 Z',
  gift: 'M8 24 H56 V34 H8 Z M12 34 V56 H52 V34 M32 24 V56 M32 24 C26 12 14 14 18 22 C20 24 28 24 32 24 C36 24 44 24 46 22 C50 14 38 12 32 24',
  coin: 'M32 8 A24 24 0 1 0 32.01 8 Z M32 16 A16 16 0 1 0 32.01 16 Z',
  podium: 'M18 34 H46 L42 58 H22 Z M14 34 H50 M32 34 V22 M26 16 A6 6 0 1 0 26.01 16 Z',
  storm: 'M14 36 C6 36 6 24 14 24 C14 14 28 10 34 18 C40 10 54 14 52 26 C60 28 58 36 50 36 Z M34 38 L26 50 H34 L30 60',
  brush: 'M40 8 L56 24 L34 46 L18 30 Z M18 30 C10 32 8 40 6 56 C22 54 30 52 34 46',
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
// five-pointed stars (SVG; emoji are not used)
function Stars({ n = 3, of = 3, size = 34, col = C.gold2, at = 0 }) {
  const t = useT();
  return <div style={{ display: 'flex', gap: size * 0.18, direction: 'ltr' }}>{Array.from({ length: of }, (_, i) => { const q = ent(t, at + i * 0.1, 0.4), on = i < n;
    return <svg key={i} width={size} height={size} viewBox="0 0 64 64" style={{ opacity: on ? q : 0.25, transform: `scale(${0.7 + 0.3 * q})` }}>
      <path d="M32 4 L40 24 L61 24 L44 37 L50 59 L32 46 L14 59 L20 37 L3 24 L24 24 Z" fill={on ? col : 'none'} stroke={col} strokeWidth={3} strokeLinejoin="round" /></svg>; })}</div>;
}
// an up / down arrow badge
function Arrow({ up = true, size = 46, col }) {
  const c = col || (up ? C.green : C.red);
  return <svg width={size} height={size} viewBox="0 0 64 64"><path d={up ? 'M32 8 L54 34 H40 V56 H24 V34 H10 Z' : 'M32 56 L54 30 H40 V8 H24 V30 H10 Z'} fill={c} /></svg>;
}
function Hypo({ x = 186, y = 216, at = 0.3 }) {
  const t = useT();
  return <div style={{ ...ab(x, y), padding: '3px 14px 6px', borderRadius: 999, background: 'rgba(232,201,106,0.1)', border: '1px solid rgba(232,201,106,0.5)', ...word(20, 700, C.gold), opacity: ent(t, at, 0.5) }}>مثال فرضی</div>;
}
function Analog({ cx, cy, r, mins, col = C.gold2, op = 1 }) {
  const h = (mins / 60) % 12, m = mins % 60;
  return <g opacity={op}>
    <circle cx={cx} cy={cy} r={r} fill="rgba(22,27,34,0.96)" stroke={col} strokeWidth={4} />
    {Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return <line key={i} x1={cx + Math.sin(a) * (r - 10)} y1={cy - Math.cos(a) * (r - 10)} x2={cx + Math.sin(a) * (r - (i % 3 ? 20 : 30))} y2={cy - Math.cos(a) * (r - (i % 3 ? 20 : 30))} stroke="rgba(237,230,214,0.5)" strokeWidth={i % 3 ? 2 : 4} />; })}
    <line x1={cx} y1={cy} x2={cx + Math.sin(h * Math.PI / 6) * r * 0.5} y2={cy - Math.cos(h * Math.PI / 6) * r * 0.5} stroke={C.ink} strokeWidth={8} strokeLinecap="round" />
    <line x1={cx} y1={cy} x2={cx + Math.sin(m * Math.PI / 30) * r * 0.78} y2={cy - Math.cos(m * Math.PI / 30) * r * 0.78} stroke={col} strokeWidth={5} strokeLinecap="round" />
    <circle cx={cx} cy={cy} r={8} fill={col} /></g>;
}
const hm = m => `${fa(Math.floor(m / 60))}:${fa(String(m % 60).padStart(2, '0'))}`;

// ---- the eight groups ----
const GROUPS = [['bank', 'نرخ بهره', 'بانک مرکزی'], ['thermo', 'تورم', 'CPI · PCE'], ['people', 'بازار کار', 'NFP'], ['chart', 'رشد اقتصادی', 'GDP · PMI'],
  ['cart', 'مصرف', 'خرده‌فروشی'], ['house', 'مسکن', 'فروش خانه'], ['barrel', 'انرژی', 'نفت خام'], ['bolt', 'سیاسی', 'غیرمنتظره']];
function GroupCard({ k, x, y, s = 1, op = 1, glow = 0, at = 0 }) {
  const [ic, name, sub] = GROUPS[k], w = 330, h = 230;
  return <div style={{ ...ab(x - w / 2, y - h / 2), width: w, height: h, ...panel(glow > 0 ? `rgba(232,201,106,${0.5 + 0.4 * glow})` : 'rgba(237,230,214,0.2)'), borderRadius: 24, opacity: op,
    transform: `scale(${s})`, ...center, flexDirection: 'column', gap: 8, boxShadow: glow > 0 ? `0 0 ${50 * glow}px rgba(232,201,106,${0.35 * glow}), 0 24px 60px rgba(0,0,0,0.5)` : '0 24px 60px rgba(0,0,0,0.5)' }}>
    <div style={{ ...ab(18, 16) }}><NumDisc n={k + 1} size={44} on={glow > 0} /></div>
    <Gi name={ic} size={84} color={C.gold2} at={at} sw={3} />
    <div style={word(40, 900)}>{name}</div>
    <div style={{ ...word(22, 600, C.mute), direction: 'ltr' }}>{sub}</div>
  </div>;
}
const DESK = Array.from({ length: 8 }, (_, k) => [1515 - (k % 4) * 370, k < 4 ? 400 : 660]);

// ---------- H01: dozens of news a week, only a few move gold ----------
export function NewsFlood() {
  const t = useT(), ev = useEv(), r = React.useMemo(() => seeded(17), []), few = mv(t, ev('few'), 0.8), wh = ent(t, ev('which'), 0.5);
  const cards = React.useMemo(() => Array.from({ length: 28 }, (_, i) => ({ x: 300 + (i % 7) * 220 + (r() - 0.5) * 40, y: 300 + Math.floor(i / 7) * 140 + (r() - 0.5) * 30, d: r() * 1.6, w: 150 + r() * 40, l: 2 + Math.floor(r() * 2) })), []);
  const hot = [9, 17, 24];
  return <>
    <Headline text="هر هفته ده‌ها خبر" at={0.1} y={124} />
    {cards.map((c, i) => { const q = ent(t, 0.2 + c.d, 0.6), h = hot.includes(i), dim = h ? 1 : 1 - 0.8 * few, g = h ? few : 0;
      return <div key={i} style={{ ...ab(c.x - c.w / 2, c.y - 50 + (1 - q) * -60), width: c.w, height: 100, ...panel(g > 0 ? `rgba(232,201,106,${0.5 + 0.5 * g})` : 'rgba(237,230,214,0.16)'), borderRadius: 14,
        opacity: q * dim, transform: `scale(${1 + 0.18 * g})`, padding: '14px 16px', boxShadow: g > 0 ? `0 0 ${40 * g}px rgba(232,201,106,0.45)` : 'none', zIndex: h ? 2 : 1 }}>
        <div style={{ width: '60%', height: 10, borderRadius: 5, background: g > 0 ? C.gold2 : 'rgba(237,230,214,0.35)', marginRight: 0, marginLeft: 'auto' }} />
        {Array.from({ length: c.l }, (_, j) => <div key={j} style={{ width: `${90 - j * 18}%`, height: 7, borderRadius: 4, background: 'rgba(237,230,214,0.15)', marginTop: 12, marginLeft: 'auto' }} />)}
      </div>; })}
    {hot.map((i, j) => { const c = cards[i], q = ent(t, ev('gold') + j * 0.15, 0.45); return <div key={j} style={{ ...ab(c.x - 30, c.y - 110), opacity: q, transform: `translateY(${(1 - q) * 12}px)`, zIndex: 3 }}>
      <Arrow up={j % 2 === 0} size={56} col={C.gold2} /></div>; })}
    <Chip text="طلا را ده‌ها دلار جابه‌جا می‌کنند" at={ev('gold') + 0.3} x={960} y={250} color={C.gold} size={32} />
    <div style={{ ...ab(0, 770), left: 0, right: 0, ...center, opacity: wh, transform: `scale(${0.9 + 0.1 * wh})` }}>
      <div style={{ ...panel('rgba(232,201,106,0.8)'), borderRadius: 999, padding: '10px 60px 16px', ...word(56, 900, C.gold2) }}>کدام‌ها؟</div></div>
  </>;
}

// ---------- H02: which day of this week is dangerous ----------
const DAYS = ['دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنج‌شنبه', 'جمعه'];
export function WeekDanger() {
  const t = useT(), ev = useEv(), rd = ent(t, ev('red'), 0.5), sweep = mv(t, ev('week'), Math.max(0.8, ev('red') - ev('week')));
  return <>
    <Headline text="کدام روز خطرناک است؟" at={0.1} y={124} />
    {DAYS.map((d, i) => { const x = 1560 - i * 300, q = ent(t, 0.2 + i * 0.1, 0.5), danger = i === 2, r = danger ? rd : 0;
      return <div key={i} style={{ ...ab(x - 130, 300), width: 260, height: 400, ...panel(r > 0 ? `rgba(230,50,18,${0.5 + 0.5 * r})` : 'rgba(237,230,214,0.2)'), borderRadius: 24, opacity: q * (danger || rd === 0 ? 1 : 1 - 0.5 * rd),
        transform: `translateY(${(1 - q) * 30 - 16 * r}px)`, ...center, flexDirection: 'column', gap: 26, background: r > 0 ? `rgba(230,50,18,${0.16 * r})` : undefined }}>
        <div style={word(40, 900, r > 0.5 ? C.red : C.ink)}>{d}</div>
        <div style={{ width: 90, height: 90, borderRadius: 45, border: `2px solid ${r > 0.5 ? C.red : 'rgba(237,230,214,0.2)'}`, ...center }}>
          {r > 0.3 ? <Mark kind="cross" at={ev('red') + 0.1} x={45} y={45} size={70} /> : <span style={word(44, 800, C.mute)}>؟</span>}</div>
      </div>; })}
    <svg width={1920} height={1080} style={svgFull}>
      <g transform={`translate(${1600 - 1260 * sweep * (rd > 0 ? 0.5 : 1) - (rd > 0 ? 0 : 0)},${760})`} opacity={ent(t, ev('week'), 0.4) * (1 - rd)}>
        <circle r={46} fill="none" stroke={C.gold2} strokeWidth={6} /><line x1={32} y1={32} x2={70} y2={70} stroke={C.gold2} strokeWidth={10} strokeLinecap="round" /></g>
    </svg>
    <Chip text="روز پرخطر" at={ev('red') + 0.3} x={960} y={780} color={C.red} size={34} solid />
  </>;
}

// ---------- H03: the course, lesson 1 behind us, lessons 2-4 now ----------
export function CourseCard() {
  const t = useT(), ev = useEv(), ring = mv(t, 0.2, 1.2), k = ent(t, 0.5, 0.6), l1 = ent(t, ev('l1'), 0.5), now = ent(t, ev('now'), 0.5);
  return <>
    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 38%, rgba(232,201,106,0.12), rgba(0,0,0,0) 58%)', opacity: ent(t, 0.1, 0.8) }} />
    <svg width={1920} height={1080} style={svgFull}>
      <circle cx={960} cy={300} r={100} fill="rgba(22,27,34,0.8)" stroke={C.gold} strokeWidth={4} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ring} transform="rotate(-90 960 300)" />
    </svg>
    <Gi name="globe" size={120} color={C.gold} at={0.35} sw={2.4} x={960} y={300} />
    <div style={{ ...ab(0, 430), left: 0, right: 0, textAlign: 'center', ...word(92, 900, C.gold2), opacity: k, transform: `translateY(${(1 - k) * 20}px)`, textShadow: '0 0 50px rgba(232,201,106,0.3)' }}>تحلیل فاندامنتال</div>
    <div style={{ ...ab(0, 620), left: 0, right: 0, ...center, gap: 14, direction: 'rtl' }}>
      {Array.from({ length: 12 }, (_, i) => { const done = i === 0 ? l1 : 0, cur = i >= 1 && i <= 3 ? now : 0, q = ent(t, 0.7 + i * 0.05, 0.3);
        return <div key={i} style={{ width: cur > 0 ? 70 + 40 * cur : 54, height: 54, borderRadius: 27, opacity: q, ...center, ...word(26, 900, done > 0.5 ? '#0D1117' : cur > 0.5 ? '#1b1203' : C.mute),
          background: done > 0.5 ? C.green : cur > 0.5 ? 'linear-gradient(180deg,#FFE48A,#D4AF37 55%,#9C7A1E)' : 'rgba(237,230,214,0.08)', border: `2px solid ${done > 0.5 ? C.green : cur > 0 ? C.gold : 'rgba(237,230,214,0.2)'}`,
          boxShadow: cur > 0.5 ? '0 0 24px rgba(232,201,106,0.4)' : 'none' }}>{done > 0.5 ? '✓' : fa(i + 1)}</div>; })}
    </div>
    <Chip text="درس ۱: چرا فاندامنتال؟" at={ev('l1') + 0.3} x={1420} y={760} color={C.green} size={30} />
    <Chip text="این ویدیو: درس ۲ تا ۴" at={ev('now') + 0.3} x={760} y={760} color={C.gold} size={32} solid />
  </>;
}

// ---------- L2 / L3 / L4: the lesson card ----------
export function LessonCard({ shot }) {
  const t = useT(), ring = mv(t, 0.15, 1.0), k = ent(t, 0.35, 0.6), k2 = ent(t, 0.7, 0.6), parts = ['انواع خبرها', 'تحلیل هفته', 'روز خبر'];
  return <>
    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 40%, rgba(232,201,106,0.14), rgba(0,0,0,0) 55%)', opacity: ent(t, 0.05, 0.6) }} />
    <svg width={1920} height={1080} style={svgFull}>
      <circle cx={960} cy={300} r={110} fill="rgba(22,27,34,0.85)" stroke={C.gold} strokeWidth={4} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ring} transform="rotate(-90 960 300)" />
      <line x1={960 - 440 * ring} x2={960 + 440 * ring} y1={640} y2={640} stroke={C.gold} strokeOpacity={0.4} strokeWidth={2} />
    </svg>
    <Gi name={shot.icon} size={120} color={C.gold2} at={0.3} sw={2.6} x={960} y={300} />
    <Chip text={shot.big} at={0.3} x={960} y={470} color={C.gold} size={40} solid />
    <div style={{ ...ab(0, 520), left: 0, right: 0, textAlign: 'center', ...word(84, 900, C.ink), opacity: k, transform: `translateY(${(1 - k) * 20}px)` }}>{shot.name}</div>
    <div style={{ ...ab(0, 690), left: 0, right: 0, ...center, gap: 18, direction: 'rtl', opacity: k2 }}>
      {parts.map((p, i) => { const on = i + 1 === shot.n, done = i + 1 < shot.n;
        return <div key={i} style={{ padding: '8px 26px 12px', borderRadius: 999, ...word(28, on ? 900 : 700, on ? '#1b1203' : done ? C.green : C.mute),
          background: on ? 'linear-gradient(180deg,#FFE48A,#D4AF37 55%,#9C7A1E)' : 'rgba(13,17,23,0.7)', border: `1.5px solid ${on ? C.gold : done ? C.green + '88' : 'rgba(237,230,214,0.2)'}` }}>{done ? `✓ ${p}` : p}</div>; })}
    </div>
  </>;
}

// ---------- D01 / G1: eight groups dealt onto the desk; the rate group is crowned ----------
export function NewsDesk({ shot }) {
  const t = useT(), ev = useEv(), king = shot.mode === 'king';
  const deal = k => king ? ent(t, 0.05 + k * 0.04, 0.5) : mv(t, ev('eight') + k * 0.2, 0.65);
  const lift = king ? mv(t, ev('g'), 0.9) : 0, cr = king ? mv(t, ev('king'), 0.8) : 0;
  const items = king ? [['تصمیم نرخ بهره', 'a', 1480, 330], ['بیانیه', 'b', 440, 330], ['کنفرانس خبری', 'c', 1480, 560], ['سخنرانی‌ها', 'd', 440, 560]] : [];
  return <>
    {!king && <Headline text="۸ گروه خبر" at={ev('eight')} y={124} />}
    <div style={{ ...ab(160, 250), width: 1600, height: 560, borderRadius: 40, background: 'radial-gradient(ellipse at 50% 50%, rgba(232,201,106,0.06), rgba(232,201,106,0) 70%)', border: '1px solid rgba(232,201,106,0.12)', opacity: ent(t, 0.1, 0.6) * (1 - 0.6 * lift) }} />
    {DESK.map(([x, y], k) => { const q = deal(k), x0 = 960, y0 = 1250, main = king && k === 0;
      const px = main ? x + (960 - x) * lift : x0 + (x - x0) * q, py = main ? y + (440 - y) * lift : y0 + (y - y0) * q;
      return <div key={k} style={{ position: 'absolute', left: 0, top: 0, transform: `rotate(${(1 - q) * (k % 2 ? 12 : -12)}deg)`, transformOrigin: `${px}px ${py}px`, zIndex: main ? 5 : 1 }}>
        <GroupCard k={k} x={px} y={py} s={main ? 1 + 0.45 * lift : 1 - 0.1 * lift} op={king ? (main ? 1 : 1 - 0.75 * lift) : clamp(q * 3)} glow={main ? lift : 0} at={king ? 0 : ev('eight') + k * 0.2 + 0.3} /></div>; })}
    {items.map(([text, k, x, y], j) => { const q = ent(t, ev(k), 0.5); return <div key={j} style={{ ...ab(x - 210, y - 44), width: 420, height: 88, ...panel('rgba(232,201,106,0.6)'), borderRadius: 18, opacity: q,
      transform: `translateX(${(1 - q) * (x > 960 ? 40 : -40)}px)`, ...center, ...word(36, 800), zIndex: 6 }}>{text}</div>; })}
    {king && <div style={{ ...ab(960 - 75, 150 + 40 * (1 - cr)), width: 150, opacity: cr, zIndex: 7, filter: `drop-shadow(0 0 ${24 * cr}px rgba(232,201,106,0.7))` }}>
      <svg width={150} height={110} viewBox="0 0 64 48"><path d="M4 42 L8 10 L20 24 L32 4 L44 24 L56 10 L60 42 Z" fill="url(#cg)" stroke="#FFE48A" strokeWidth={1.5} strokeLinejoin="round" />
        <defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE48A" /><stop offset="1" stopColor="#9C7A1E" /></linearGradient></defs></svg></div>}
    {king && <Chip text="پادشاه خبرها" at={ev('king') + 0.4} x={960} y={760} color={C.gold} size={40} solid />}
    {!king && <Chip text="گروه را بدانی، واکنش را می‌دانی" at={ev('know')} x={960} y={850} color={C.gold} size={30} />}
  </>;
}

// ---------- G1b: every other news answers one question ----------
export function RateQuestion() {
  const t = useT(), ev = useEv(), all = mv(t, ev('all'), 1.2), qq = ent(t, ev('q'), 0.5);
  const ring = Array.from({ length: 7 }, (_, j) => { const a = Math.PI * (0.5 + j * 2 / 7); return [960 + 560 * Math.cos(a), 440 - 230 * Math.sin(a)]; });
  const opts = [['بالا', 'up', true, C.green, 1420], ['پایین', 'down', false, C.red, 960], ['ثابت', 'hold', null, C.blue, 500]];
  return <>
    <svg width={1920} height={1080} style={svgFull}>
      {ring.map(([x, y], j) => { const q = mv(t, ev('all') + j * 0.08, 0.8), dot = ((t - ev('all')) * 0.6 + j / 7) % 1;
        return <g key={j} opacity={q}><line x1={x} y1={y} x2={x + (960 - x) * q} y2={y + (440 - y) * q} stroke="rgba(232,201,106,0.3)" strokeWidth={2} strokeDasharray="6 8" />
          {all > 0.9 && <circle cx={x + (960 - x) * dot} cy={y + (440 - y) * dot} r={6} fill={C.gold2} />}</g>; })}
      <circle cx={960} cy={440} r={130} fill="rgba(22,27,34,0.95)" stroke={C.gold} strokeWidth={5} opacity={ent(t, 0.1, 0.5)} style={{ filter: 'drop-shadow(0 0 30px rgba(232,201,106,0.35))' }} />
    </svg>
    {ring.map(([x, y], j) => <div key={j} style={{ ...ab(x - 60, y - 60), width: 120, height: 120, borderRadius: 60, ...panel('rgba(237,230,214,0.25)'), ...center, opacity: ent(t, 0.15 + j * 0.06, 0.5) }}>
      <Gi name={GROUPS[j + 1][0]} size={64} color={C.ink} at={0.2 + j * 0.06} sw={3} /></div>)}
    <Gi name="bank" size={130} color={C.gold2} at={0.2} sw={2.6} x={960} y={430} />
    <div style={{ ...ab(0, 600), left: 0, right: 0, ...center, opacity: qq, transform: `translateY(${(1 - qq) * 12}px)` }}>
      <div style={{ ...panel('rgba(232,201,106,0.7)'), borderRadius: 999, padding: '8px 40px 12px', ...word(40, 900, C.gold2) }}>نرخ بهره؟</div></div>
    {opts.map(([l, k, up, col, x], j) => { const q = ent(t, ev(k), 0.45); return <div key={j} style={{ ...ab(x - 170, 700), width: 340, height: 100, borderRadius: 50, ...panel(col + 'AA'), opacity: q,
      transform: `translateY(${(1 - q) * 20}px)`, ...center, gap: 14 }}>{up === null ? <span style={word(54, 900, col)}>=</span> : <Arrow up={up} size={50} col={col} />}<span style={word(42, 900, col)}>{l}</span></div>; })}
  </>;
}

// ---------- G2-G5: a group, its illustration and its reports ----------
function ArtThermo({ cx, ev, t }) {
  const lv = 0.25 + 0.45 * mv(t, ev('a'), 1.4) + 0.2 * mv(t, ev('c'), 1.2), top = 250, bot = 690, y = bot - (bot - top) * lv;
  return <svg width={1920} height={1080} style={svgFull}>
    <defs><linearGradient id="merc" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor={C.red} /><stop offset="1" stopColor={C.gold2} /></linearGradient></defs>
    <rect x={cx - 42} y={top - 30} width={84} height={bot - top + 60} rx={42} fill="rgba(22,27,34,0.9)" stroke="rgba(237,230,214,0.4)" strokeWidth={4} />
    <rect x={cx - 22} y={y} width={44} height={bot - y + 40} fill="url(#merc)" />
    <circle cx={cx} cy={bot + 70} r={72} fill={C.red} stroke="rgba(237,230,214,0.4)" strokeWidth={4} />
    {Array.from({ length: 9 }, (_, i) => <line key={i} x1={cx + 56} x2={cx + (i % 2 ? 74 : 90)} y1={top + i * 55} y2={top + i * 55} stroke="rgba(237,230,214,0.45)" strokeWidth={3} />)}
    {[0, 1, 2].map(i => { const p = ((t * 0.35 + i / 3) % 1); return <text key={i} x={cx - 150 - i * 30} y={bot - p * 380} opacity={(1 - p) * ent(t, ev('a'), 0.5)} fill={C.gold2} fontFamily={FA} fontWeight={800} fontSize={44}>٪</text>; })}
  </svg>;
}
function ArtJobs({ cx, ev, t }) {
  const fr = ent(t, ev('fri'), 0.5);
  return <>
    {Array.from({ length: 15 }, (_, i) => { const q = ent(t, ev('a') + i * 0.07, 0.4); return <div key={i} style={{ ...ab(cx - 250 + (i % 5) * 110 - 32, 260 + Math.floor(i / 5) * 110), opacity: q, transform: `translateY(${(1 - q) * 14}px)` }}>
      <svg width={64} height={64} viewBox="0 0 64 64"><circle cx={32} cy={17} r={11} fill={i < 12 ? C.gold2 : 'rgba(237,230,214,0.3)'} /><path d="M12 58 C12 40 20 32 32 32 C44 32 52 40 52 58 Z" fill={i < 12 ? C.gold2 : 'rgba(237,230,214,0.3)'} /></svg></div>; })}
    <div style={{ ...ab(cx - 170, 620), width: 340, height: 190, ...panel('rgba(232,201,106,0.6)'), borderRadius: 20, opacity: fr, transform: `translateY(${(1 - fr) * 20}px)`, overflow: 'hidden' }}>
      <div style={{ height: 52, background: 'rgba(232,201,106,0.2)', ...center, ...word(26, 800, C.gold2) }}>اولِ ماه</div>
      <div style={{ ...center, gap: 10, marginTop: 22, direction: 'rtl' }}>{['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'].map((d, i) => <div key={i} style={{ width: 38, height: 38, borderRadius: 19, ...center, ...word(22, 800, i === 6 ? '#1b1203' : C.mute),
        background: i === 6 ? C.gold2 : 'transparent', boxShadow: i === 6 ? `0 0 ${18 * fr}px ${C.gold2}` : 'none' }}>{d}</div>)}</div>
      <div style={{ textAlign: 'center', marginTop: 12, ...word(26, 900, C.gold2) }}>جمعه</div></div>
  </>;
}
function ArtGrowth({ cx, ev, t }) {
  const hs = [120, 170, 150, 230, 290], pm = ent(t, ev('pmi'), 0.6);
  return <svg width={1920} height={1080} style={svgFull}>
    <line x1={cx - 280} x2={cx + 280} y1={560} y2={560} stroke="rgba(237,230,214,0.4)" strokeWidth={3} />
    {hs.map((h, i) => { const q = mv(t, ev('a') + i * 0.12, 0.7); return <rect key={i} x={cx - 250 + i * 104} y={560 - h * q} width={70} height={h * q} rx={8} fill={i === 4 ? C.gold2 : 'rgba(232,201,106,0.45)'} />; })}
    <polyline points={hs.map((h, i) => `${cx - 215 + i * 104},${540 - h * mv(t, ev('all'), 1)}`).join(' ')} fill="none" stroke={C.green} strokeWidth={4} opacity={ent(t, ev('all'), 0.5)} />
    <g opacity={pm} transform={`translate(${cx - 120},${610}) scale(3.6)`}><path d={GL.factory} fill="rgba(22,27,34,0.9)" stroke={C.gold2} strokeWidth={1.4} strokeLinejoin="round" /></g>
    {[0, 1, 2].map(i => { const p = ((t * 0.4 + i / 3) % 1); return <circle key={i} cx={cx + 75 + 30 * p} cy={650 - p * 90} r={10 + 16 * p} fill="rgba(237,230,214,0.25)" opacity={pm * (1 - p)} />; })}
  </svg>;
}
function ArtCart({ cx, ev, t }) {
  const pp = ent(t, ev('people'), 0.5);
  return <>
    <Gi name="cart" size={330} color={C.gold2} at={0.2} sw={2.2} x={cx} y={470} />
    {Array.from({ length: 6 }, (_, i) => { const a = ev('a') + i * 0.45, p = clamp((t - a) / 0.9); if (p <= 0) return null;
      return <div key={i} style={{ ...ab(cx - 70 + (i % 3) * 50 - 22, 180 + 260 * Math.min(1, p * p)), width: 44, height: 44, borderRadius: 22, background: 'linear-gradient(180deg,#FFE48A,#D4AF37)', ...center, ...word(24, 900, '#1b1203'), opacity: p < 1 ? 1 : 0 }}>$</div>; })}
    {[0, 1, 2].map(i => <div key={i} style={{ ...ab(cx - 200 + i * 140 - 36, 690), opacity: ent(t, ev('people') + i * 0.12, 0.45) }}><Icon name="user" size={72} color={C.ink} at={ev('people') + i * 0.12} sw={3} /></div>)}
    <div style={{ ...ab(cx - 200, 790), width: 400, textAlign: 'center', opacity: pp, ...word(28, 800, C.gold2) }}>خرج‌کردن مردم</div>
  </>;
}
const ARTS = { thermo: ArtThermo, jobs: ArtJobs, growth: ArtGrowth, cart: ArtCart };
export function Group({ shot }) {
  const t = useT(), ev = useEv(), { art, n, name, items, flip } = shot, Art = ARTS[art], ax = flip ? 1400 : 520, tx = flip ? 160 : 940, g = ent(t, ev('g'), 0.5);
  let y = 390;
  return <>
    <Art cx={ax} ev={ev} t={t} />
    <div style={{ ...ab(tx, 220), width: 820, display: 'flex', alignItems: 'center', gap: 20, direction: 'rtl', opacity: g, transform: `translateY(${(1 - g) * -14}px)` }}>
      <NumDisc n={n} size={70} /><div style={word(32, 800, C.mute)}>{`گروه ${fa(n)}`}</div><div style={word(72, 900, C.gold2)}>{name}</div></div>
    {items.map(([text, k, sk, sub], j) => { const q = ent(t, ev(k), 0.5), sq = sk ? ent(t, ev(sk), 0.5) : 0, h = sub ? 124 : 96, top = y; y += h + 22;
      return <div key={j} style={{ ...ab(tx, top), width: 820, height: h, ...panel(q > 0 && j === items.reduce((c, it, i) => (t >= ev(it[1]) ? i : c), -1) ? 'rgba(232,201,106,0.7)' : 'rgba(237,230,214,0.18)'),
        borderRadius: 20, opacity: q, transform: `translateX(${(1 - q) * (flip ? -40 : 40)}px)`, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 30px', direction: 'rtl' }}>
        <div style={word(38, 800)}>{text}</div>
        {sub && <div style={{ ...word(28, 700, C.gold2), opacity: sq, marginTop: 6 }}>{sub}</div>}
      </div>; })}
  </>;
}

// ---------- G67: housing and energy, small effect on gold ----------
function Meter({ label, n, col, at }) {
  const t = useT();
  return <div style={{ display: 'flex', alignItems: 'center', gap: 16, direction: 'rtl', opacity: ent(t, at, 0.4) }}>
    <div style={{ ...word(28, 700, C.mute), width: 150 }}>{label}</div>
    <div style={{ display: 'flex', gap: 8, direction: 'rtl' }}>{Array.from({ length: 5 }, (_, i) => <div key={i} style={{ width: 46, height: 22, borderRadius: 6, background: i < n * mv(t, at + 0.1, 0.8) + 0.001 && i < n ? col : 'rgba(237,230,214,0.1)' }} />)}</div>
  </div>;
}
export function LowImpact() {
  const t = useT(), ev = useEv();
  const card = (x, k, ic, n, name, ex, exk, meters) => { const q = ent(t, ev(k), 0.55);
    return <div key={n} style={{ ...ab(x, 230), width: 720, height: 560, ...panel('rgba(237,230,214,0.22)'), opacity: q, transform: `translateY(${(1 - q) * 30}px)`, padding: '34px 44px', direction: 'rtl' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}><Gi name={ic} size={110} color={C.gold2} at={ev(k) + 0.1} sw={2.8} />
        <div><div style={word(28, 700, C.mute)}>{`گروه ${fa(n)}`}</div><div style={word(64, 900, C.gold2)}>{name}</div></div></div>
      <div style={{ ...word(34, 700), marginTop: 26, opacity: ent(t, ev(exk), 0.5) }}>{ex}</div>
      <div style={{ marginTop: 40, display: 'flex', flexDirection: 'column', gap: 22 }}>{meters.map(([l, m, c, a], j) => <Meter key={j} label={l} n={m} col={c} at={a} />)}</div>
    </div>; };
  return <>
    {card(1020, 'g6', 'house', 6, 'مسکن', 'فروش خانهٔ نو و قدیمی', 'home', [['اثر روی طلا', 1, C.green, ev('low')]])}
    {card(180, 'g7', 'barrel', 7, 'انرژی', 'ذخایر نفت خام', 'oil', [['اثر روی نفت', 5, C.gold2, ev('oilx')], ['اثر روی طلا', 1, C.green, ev('oilx') + 0.4]])}
    <Chip text="اثر کم روی طلا" at={ev('low') + 0.4} x={1380} y={840} color={C.green} size={30} />
  </>;
}

// ---------- G8: political news, no time in the calendar ----------
export function Politics() {
  const t = useT(), ev = useEv(), dg = ent(t, ev('danger'), 0.4), fl = Math.max(0, Math.sin(t * 9)) * ent(t, ev('a'), 0.3);
  const ch = [['جنگ', 'a', 1430, 300], ['تنش بین کشورها', 'b', 490, 300], ['انتخابات', 'c', 1430, 600], ['تعرفه‌ها', 'd', 490, 600]];
  return <>
    <svg width={1920} height={1080} style={svgFull}>
      <circle cx={960} cy={450} r={170} fill="rgba(22,27,34,0.9)" stroke={C.gold} strokeWidth={4} opacity={ent(t, 0.1, 0.5)} style={{ filter: `drop-shadow(0 0 ${20 + 30 * fl}px rgba(232,201,106,0.4))` }} />
    </svg>
    <Gi name="globe" size={250} color={C.gold2} at={0.15} sw={2} x={960} y={450} />
    <div style={{ ...ab(1050, 250), opacity: fl }}><Gi name="bolt" size={110} color={C.red} at={ev('a')} sw={3} fill="rgba(230,50,18,0.4)" /></div>
    {ch.map(([text, k, x, y], j) => <Chip key={j} text={text} at={ev(k)} x={x} y={y} color={C.red} size={38} />)}
    <div style={{ ...ab(960 - 330, 700), width: 660, height: 96, ...panel('rgba(91,141,239,0.6)'), borderRadius: 20, opacity: ent(t, ev('nt'), 0.5), ...center, gap: 18, direction: 'rtl' }}>
      <Gi name="calendar" size={56} color={C.blue} at={ev('nt')} /><span style={word(34, 800)}>ساعت مشخص ندارند</span><Mark kind="cross" at={ev('nt') + 0.3} x={0} y={0} size={1} /></div>
    {dg > 0 && <Stamp text="خطرناک" at={ev('danger')} x={960} y={450} color={C.red} size={80} />}
  </>;
}

// ---------- S1: the importance stars ----------
export function StarTiers() {
  const t = useT(), ev = useEv();
  const tiers = [[3, 'پراهمیت', C.red, 's3', 60], [2, 'متوسط', C.gold2, 's2', 30], [1, 'کم‌اهمیت', C.mute, 's1', 9]];
  return <>
    <Headline text="درجهٔ اهمیت" at={ev('cal')} y={124} />
    {tiers.map(([n, l, col, k, amp], j) => { const q = ent(t, ev(k), 0.55), y = 260 + j * 190;
      const pts = Array.from({ length: 60 }, (_, i) => `${i * 7},${60 - amp * Math.sin(i * 0.35 - t * 3) * Math.exp(-((i - 30) ** 2) / 400) * q}`).join(' ');
      return <div key={j} style={{ ...ab(360, y), width: 1200, height: 160, ...panel(col + 'AA'), borderRadius: 24, opacity: q, transform: `translateX(${(1 - q) * 40}px)`, display: 'flex', alignItems: 'center', gap: 50, padding: '0 50px', direction: 'rtl' }}>
        <div style={{ width: 260 }}><Stars n={n} size={62} col={C.gold2} at={ev(k)} /></div>
        <div style={{ ...word(56, 900, col), width: 300 }}>{l}</div>
        <svg width={420} height={120} style={{ marginRight: 'auto' }}><polyline points={pts} fill="none" stroke={col} strokeWidth={4} transform="translate(0,0)" /></svg>
      </div>; })}
  </>;
}

// ---------- S2: the four three-star news ----------
export function FourCards() {
  const t = useT(), ev = useEv(), pl = ent(t, ev('plan'), 0.5);
  const cs = [['bank', 'نرخ بهره', 'تصمیم بانک مرکزی', 'a'], ['thermo', 'CPI', 'قیمت مصرف‌کننده', 'b'], ['people', 'NFP', 'گزارش اشتغال', 'c'], ['thermo', 'PCE', 'شاخص تورم', 'd']];
  return <>
    <Headline text="چهار خبر سه‌ستاره" at={0.1} y={124} />
    {cs.map(([ic, n, s, k], j) => { const q = ent(t, ev(k), 0.55), x = 1590 - j * 420;
      return <div key={j} style={{ ...ab(x - 190, 250), width: 380, height: 450, ...panel(pl > 0.5 ? 'rgba(230,50,18,0.75)' : 'rgba(232,201,106,0.6)'), opacity: q, transform: `translateY(${(1 - q) * 40}px)`,
        ...center, flexDirection: 'column', gap: 20, boxShadow: pl > 0 ? `0 0 ${36 * pl}px rgba(230,50,18,0.3), 0 24px 60px rgba(0,0,0,0.5)` : undefined }}>
        <Stars n={3} size={44} at={ev(k) + 0.1} />
        <Gi name={ic} size={110} color={C.gold2} at={ev(k) + 0.15} sw={2.8} />
        <div style={{ ...word(n.length < 5 ? 66 : 54, 900, C.gold2), direction: n.match(/[A-Z]/) ? 'ltr' : 'rtl' }}>{n}</div>
        <div style={word(30, 700, C.mute)}>{s}</div></div>; })}
    <div style={{ ...ab(960 - 330, 750), width: 660, height: 96, ...panel('rgba(230,50,18,0.8)'), borderRadius: 999, opacity: pl, transform: `scale(${0.94 + 0.06 * pl})`, ...center, gap: 18, direction: 'rtl' }}>
      <Gi name="shield" size={56} color={C.red} at={ev('plan')} /><span style={word(38, 900)}>بدون برنامه وارد نشو</span></div>
  </>;
}

// ---------- R1: the market reacts to the gap, not the number ----------
export function GapRule() {
  const t = useT(), ev = useEv(), nm = ent(t, ev('num'), 0.5), cut = mv(t, ev('num') + 1.0, 0.5), gp = mv(t, ev('gap'), 0.9), gl = ent(t, ev('gap') + 0.8, 0.5);
  return <>
    <Headline text="قانون اصلی اثر خبر" at={ev('one')} y={124} />
    <div style={{ ...ab(960 - 260, 240), width: 520, height: 200, ...panel('rgba(237,230,214,0.3)'), opacity: nm * (1 - 0.5 * gl), ...center, flexDirection: 'column', gap: 6 }}>
      <div style={word(30, 700, C.mute)}>عدد خبر</div><div style={{ fontFamily: NUM, fontWeight: 800, fontSize: 90, color: C.ink, direction: 'ltr' }}>3.2%</div>
      <svg width={520} height={200} style={{ position: 'absolute', inset: 0 }}><line x1={60} y1={160} x2={60 + 400 * cut} y2={160 - 120 * cut} stroke={C.red} strokeWidth={8} strokeLinecap="round" /></svg></div>
    <svg width={1920} height={1080} style={svgFull}>
      <line x1={420} x2={1500} y1={640} y2={640} stroke="rgba(237,230,214,0.35)" strokeWidth={4} opacity={ent(t, ev('gap'), 0.4)} />
      {Array.from({ length: 13 }, (_, i) => <line key={i} x1={420 + i * 90} x2={420 + i * 90} y1={628} y2={652} stroke="rgba(237,230,214,0.3)" strokeWidth={2} opacity={ent(t, ev('gap'), 0.4)} />)}
      <rect x={1140 - 420 * gp} y={600} width={420 * gp} height={80} fill="rgba(232,201,106,0.18)" stroke={C.gold2} strokeWidth={2} />
      <circle cx={1140} cy={640} r={16} fill={C.blue} opacity={ent(t, ev('gap'), 0.4)} /><circle cx={1140 - 420 * gp} cy={640} r={16} fill={C.gold2} opacity={ent(t, ev('gap') + 0.3, 0.4)} />
    </svg>
    <Txt at={ev('gap')} x={1140} y={720} size={32} color={C.blue}>انتظار</Txt>
    <Txt at={ev('gap') + 0.5} x={720} y={720} size={32} color={C.gold2}>واقعی</Txt>
    <Chip text="فاصله = حرکت" at={ev('gap') + 0.8} x={930} y={560} color={C.gold} size={34} solid />
  </>;
}

// ---------- R2: previous, forecast, actual ----------
export function ThreeCols() {
  const t = useT(), ev = useEv(), sr = mv(t, ev('sur'), 0.9);
  const cols = [['قبلی', 'ماه گذشته', '0.4%', 'prev', C.mute, 1440], ['پیش‌بینی', 'انتظار بازار', '0.2%', 'fc', C.blue, 960], ['واقعی', 'منتشرشده', '0.3%', 'act', C.gold2, 480]];
  return <>
    <Headline text="سه عدد در تقویم" at={ev('three')} y={124} />
    {cols.map(([l, s, v, k, col, x], j) => { const q = ent(t, ev(k), 0.55);
      return <div key={j} style={{ ...ab(x - 200, 240), width: 400, height: 400, ...panel(col + (col === C.mute ? '' : 'AA')), opacity: q, transform: `translateY(${(1 - q) * 30}px)`, ...center, flexDirection: 'column', gap: 18 }}>
        <div style={word(50, 900, col === C.mute ? C.ink : col)}>{l}</div>
        <div style={{ fontFamily: NUM, fontWeight: 800, fontSize: 96, color: C.ink, direction: 'ltr' }}>{v}</div>
        <div style={word(30, 700, C.mute)}>{s}</div></div>; })}
    <svg width={1920} height={1080} style={svgFull}>
      <path d={`M 960 660 C 960 ${660 + 110 * sr} ${480 + 0} ${660 + 110 * sr} 480 660`} fill="none" stroke={C.gold2} strokeWidth={5} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - sr} />
    </svg>
    <Chip text="غافلگیری" at={ev('sur') + 0.6} x={720} y={770} color={C.gold} size={40} solid />
  </>;
}

// ---------- R3: forecast 0.2; hot 0.3, cold 0.1, same 0.2 ----------
export function SurpriseGauge() {
  const t = useT(), ev = useEv(), X = v => 400 + v / 0.4 * 1120;
  const keys = [[ev('hot'), 0.3], [ev('cold'), 0.1], [ev('same'), 0.2]];
  let v = 0.2, vis = 0, st = null;
  keys.forEach(([a, val], j) => { const q = mv(t, a, 0.8); if (q > 0) { vis = 1; v = v + (val - v) * q; st = q > 0.5 ? j : st; } });
  const pv = keys.reduce((p, [a, val]) => (t >= a ? val : p), 0.2);
  const lab = [['داغ‌تر از انتظار', C.red], ['سردتر از انتظار', C.blue], ['بدون غافلگیری', C.mute]], col = st == null ? C.gold2 : lab[st][1];
  return <>
    <Headline text="مثال: تورم ماهانه" at={0.1} y={124} />
    <svg width={1920} height={1080} style={svgFull}>
      <defs><linearGradient id="gbar" x1="0" x2="1"><stop offset="0" stopColor={C.blue} stopOpacity="0.5" /><stop offset="0.5" stopColor="rgba(237,230,214,0.25)" /><stop offset="1" stopColor={C.red} stopOpacity="0.5" /></linearGradient></defs>
      <rect x={X(0)} y={500} width={X(0.4) - X(0)} height={24} rx={12} fill="url(#gbar)" opacity={ent(t, 0.2, 0.5)} />
      {[0, 0.1, 0.2, 0.3, 0.4].map((p, i) => <g key={i} opacity={ent(t, 0.3 + i * 0.05, 0.4)}><line x1={X(p)} x2={X(p)} y1={480} y2={545} stroke="rgba(237,230,214,0.5)" strokeWidth={3} />
        <text x={X(p)} y={600} textAnchor="middle" fill={C.mute} fontFamily={NUM} fontWeight={700} fontSize={32}>{`${p.toFixed(1)}%`}</text></g>)}
      <g opacity={ent(t, ev('fc'), 0.5)}><path d={`M${X(0.2)},470 l-18,-34 h36 z`} fill={C.gold2} /></g>
      {vis > 0 && <g><rect x={Math.min(X(0.2), X(v))} y={505} width={Math.abs(X(v) - X(0.2))} height={14} fill={col} opacity={0.8} />
        <path d={`M${X(v)},555 l-20,40 h40 z`} fill={col} /></g>}
    </svg>
    <div style={{ ...ab(X(0.2) - 160, 330), width: 320, textAlign: 'center', opacity: ent(t, ev('fc'), 0.5) }}><div style={word(30, 700, C.mute)}>پیش‌بینی</div>
      <div style={{ fontFamily: NUM, fontWeight: 800, fontSize: 56, color: C.gold2 }}>0.2%</div></div>
    {vis > 0 && <div style={{ ...ab(X(v) - 200, 640), width: 400, textAlign: 'center' }}><div style={{ fontFamily: NUM, fontWeight: 800, fontSize: 52, color: col }}>{`${pv.toFixed(1)}%`}</div>
      <div style={word(34, 900, col)}>{st == null ? '' : lab[st][0]}</div></div>}
    <Chip text="حرکت کوتاه" at={ev('short')} x={960} y={840} color={C.mute} size={30} />
  </>;
}

// ---------- D2 / D4: the dollar-gold seesaw ----------
export function ScaleDG({ shot }) {
  const t = useT(), ev = useEv(), strong = shot.mode === 'strong', nk = strong ? 'strong' : 'weak', ang = (strong ? -1 : 1) * 12 * mv(t, ev('usd'), 1.0);
  const cx = 960, cy = 700, L = 480, rad = ang * Math.PI / 180, R = [cx + L * Math.cos(rad), cy + L * Math.sin(rad)], Lf = [cx - L * Math.cos(rad), cy - L * Math.sin(rad)];
  const nc = ent(t, ev(nk), 0.5), col = strong ? C.green : C.red;
  return <>
    <div style={{ ...ab(960 - 420, 210), width: 840, height: 110, ...panel(col + 'AA'), borderRadius: 22, opacity: nc, transform: `translateY(${(1 - nc) * -20}px)`, ...center, gap: 22, direction: 'rtl' }}>
      <Gi name="news" size={64} color={col} at={ev(nk)} /><span style={word(44, 900)}>{strong ? 'خبر قوی‌تر از انتظار' : 'خبر ضعیف‌تر از انتظار'}</span></div>
    {strong && <Chip text="نرخ بهره بالا می‌ماند" at={ev('fed')} x={960} y={380} color={C.gold} size={32} />}
    <svg width={1920} height={1080} style={svgFull}>
      <path d={`M${cx},${cy} l-60,130 h120 z`} fill="rgba(22,27,34,0.95)" stroke={C.gold} strokeWidth={4} opacity={ent(t, 0.15, 0.5)} />
      <line x1={Lf[0]} y1={Lf[1]} x2={R[0]} y2={R[1]} stroke={C.gold2} strokeWidth={14} strokeLinecap="round" opacity={ent(t, 0.2, 0.5)} />
    </svg>
    <div style={{ ...ab(R[0] - 85, R[1] - 190), width: 170, height: 170, borderRadius: 85, background: 'rgba(22,27,34,0.97)', border: `5px solid ${C.blue}`, ...center, opacity: ent(t, 0.25, 0.5),
      fontFamily: NUM, fontWeight: 800, fontSize: 100, color: C.blue }}>$</div>
    <svg width={190} height={120} viewBox="0 0 190 120" style={{ ...ab(Lf[0] - 95, Lf[1] - 140), opacity: ent(t, 0.3, 0.5) }}>
      <path d="M30 110 L55 20 H135 L160 110 Z" fill="url(#gb)" stroke="#FFE48A" strokeWidth={3} /><defs><linearGradient id="gb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE48A" /><stop offset="1" stopColor="#9C7A1E" /></linearGradient></defs>
      <text x={95} y={80} textAnchor="middle" fontFamily={FA} fontWeight={900} fontSize={30} fill="#1b1203">طلا</text></svg>
    <div style={{ ...ab(R[0] - 110, R[1] - 300), width: 220, ...center, gap: 10, opacity: ent(t, ev('usd') + 0.3, 0.5) }}><Arrow up={strong} size={52} /><span style={word(42, 900, strong ? C.green : C.red)}>دلار</span></div>
    <div style={{ ...ab(Lf[0] - 110, Lf[1] - 250), width: 220, ...center, gap: 10, opacity: ent(t, ev('gold'), 0.5) }}><Arrow up={!strong} size={52} /><span style={word(42, 900, strong ? C.red : C.green)}>طلا</span></div>
  </>;
}

// ---------- D3: gold pays no yield ----------
export function GoldYield() {
  const t = useT(), ev = useEv(), rt = mv(t, ev('rate'), 1.4), ls = mv(t, ev('less'), 0.8), pct = 2 + 3 * rt;
  return <>
    <div style={{ ...ab(1020, 250), width: 640, height: 500, ...panel('rgba(91,141,239,0.6)'), opacity: ent(t, ev('rate') - 0.3, 0.5), ...center, flexDirection: 'column', gap: 18, transform: `scale(${1 + 0.04 * ls})` }}>
      <Gi name="bank" size={130} color={C.blue} at={ev('rate') - 0.2} sw={2.6} /><div style={word(42, 900)}>سپرده و اوراق</div>
      <div style={{ fontFamily: NUM, fontWeight: 800, fontSize: 96, color: C.green, direction: 'ltr' }}>{`${pct.toFixed(1)}%`}</div>
      <div style={word(30, 700, C.mute)}>سود می‌دهد</div></div>
    <div style={{ ...ab(260, 250), width: 640, height: 500, ...panel('rgba(232,201,106,0.6)'), opacity: ent(t, ev('no') - 0.2, 0.5) * (1 - 0.45 * ls), ...center, flexDirection: 'column', gap: 18, filter: `saturate(${1 - 0.6 * ls})` }}>
      <svg width={220} height={130} viewBox="0 0 190 120"><path d="M30 110 L55 20 H135 L160 110 Z" fill="url(#gy)" stroke="#FFE48A" strokeWidth={3} /><defs><linearGradient id="gy" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE48A" /><stop offset="1" stopColor="#9C7A1E" /></linearGradient></defs></svg>
      <div style={word(42, 900)}>طلا</div><div style={{ fontFamily: NUM, fontWeight: 800, fontSize: 96, color: C.mute, direction: 'ltr' }}>0%</div>
      <div style={word(30, 700, C.mute)}>سودی نمی‌دهد</div></div>
    <Chip text="جذابیت کمتر برای طلا" at={ev('less') + 0.3} x={580} y={820} color={C.red} size={32} solid />
  </>;
}

// ---------- D5: the Dow is pulled two ways ----------
export function Seesaw() {
  const t = useT(), ev = useEv(), g = ent(t, ev('good'), 0.5), b = ent(t, ev('bad'), 0.5), w = Math.sin(t * 2.4) * (b > 0 ? 1 : 0.2);
  const pts = Array.from({ length: 30 }, (_, i) => `${i * 14},${80 - 40 * Math.sin(i * 0.4 + t * 1.6) * (b > 0 ? 1 : 0.3) - i * (g > 0 && b === 0 ? 1.6 : 0)}`).join(' ');
  return <>
    <Headline text="داو جونز پیچیده‌تر است" at={ev('dow')} y={124} />
    <div style={{ ...ab(960 - 230, 300), width: 460, height: 300, ...panel('rgba(232,201,106,0.6)'), opacity: ent(t, ev('dow'), 0.5), ...center, flexDirection: 'column', gap: 12 }}>
      <div style={{ fontFamily: NUM, fontWeight: 800, fontSize: 52, color: C.gold2 }}>DOW</div>
      <svg width={420} height={160}><polyline points={pts} fill="none" stroke={C.gold2} strokeWidth={5} /></svg></div>
    {[[1290, 'good', 'اقتصاد قوی', 'سود شرکت‌ها بیشتر', C.green, true, g], [180, 'bad', 'نرخ بهرهٔ بالاتر', 'فشار روی سهام', C.red, false, b]].map(([x, k, a, s, col, up, q], j) =>
      <div key={j} style={{ ...ab(x, 300), width: 450, height: 300, ...panel(col + 'AA'), opacity: q, transform: `translateX(${(1 - q) * (j ? -40 : 40)}px) translateY(${(j ? -1 : 1) * w * 6}px)`, ...center, flexDirection: 'column', gap: 16 }}>
        <Arrow up={up} size={70} /><div style={word(42, 900, col)}>{a}</div><div style={word(30, 700, C.mute)}>{s}</div></div>)}
    <Chip text="از چه بیشتر می‌ترسد؟" at={ev('fear')} x={960} y={720} color={C.gold} size={38} solid />
  </>;
}

// ---------- D7: gold, the safe haven ----------
export function SafeHaven() {
  const t = useT(), ev = useEv(), st = ent(t, ev('news'), 0.6), gd = ent(t, ev('gold'), 0.6), dw = ent(t, ev('dow'), 0.5), fl = Math.max(0, Math.sin(t * 7 + 1)) ** 4 * st;
  return <>
    <div style={{ position: 'absolute', inset: 0, background: `rgba(230,50,18,${0.05 * fl})` }} />
    <div style={{ ...ab(1230, 210), opacity: st }}><Gi name="storm" size={260} color={C.mute} at={ev('news')} sw={2.4} /></div>
    <div style={{ ...ab(1250, 470), opacity: st }}><Chip text="جنگ و تنش" at={ev('news') + 0.3} x={130} y={60} color={C.red} size={32} /></div>
    <svg width={1920} height={1080} style={svgFull}>
      <path d="M800 260 L960 210 L1120 260 V420 C1120 520 1050 580 960 620 C870 580 800 520 800 420 Z" fill="rgba(232,201,106,0.07)" stroke={C.gold2} strokeWidth={5} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - mv(t, ev('gold'), 1)} style={{ filter: `drop-shadow(0 0 ${30 * gd}px rgba(232,201,106,0.5))` }} />
      <g opacity={gd} transform={`translate(895,${380 - 20 * gd})`}><path d="M10 80 L28 10 H102 L120 80 Z" fill="url(#gs)" stroke="#FFE48A" strokeWidth={3} />
        <defs><linearGradient id="gs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE48A" /><stop offset="1" stopColor="#9C7A1E" /></linearGradient></defs></g>
      <polyline points={Array.from({ length: 12 }, (_, i) => `${300 + i * 34},${360 + i * i * 2.2 * dw + 12 * Math.sin(i * 1.7)}`).join(' ')} fill="none" stroke={C.red} strokeWidth={5} opacity={dw} />
    </svg>
    <div style={{ ...ab(840, 650), width: 240, ...center, gap: 10, opacity: ent(t, ev('gold') + 0.4, 0.5) }}><Arrow up size={50} /><span style={word(42, 900, C.green)}>طلا</span></div>
    <div style={{ ...ab(330, 650), width: 300, ...center, gap: 10, opacity: dw }}><Arrow up={false} size={50} /><span style={word(42, 900, C.red)}>داو</span></div>
    <Chip text="پناهگاه امن" at={ev('safe')} x={960} y={790} color={C.gold} size={40} solid />
  </>;
}

// ---------- W1: the weekly routine ----------
const STEP_L = ['فیلتر', 'ساعت', 'جدول', 'رنگ روزها', 'داستان هفته'];
export function WeekRoutine() {
  const t = useT(), ev = useEv(), sw = mv(t, ev('min'), 2.0);
  const cards = [['calendar', 'یک بار در هفته', 'once', 1400], ['sun', 'یکشنبه', 'sun', 960], ['clock', '۲۰ دقیقه', 'min', 520]];
  return <>
    <Headline text="نقشهٔ خبرِ هفته" at={ev('map')} y={124} />
    {cards.map(([ic, l, k, x], j) => { const q = ent(t, ev(k), 0.55);
      return <div key={j} style={{ ...ab(x - 200, 240), width: 400, height: 320, ...panel('rgba(232,201,106,0.55)'), opacity: q, transform: `translateY(${(1 - q) * 30}px)`, ...center, flexDirection: 'column', gap: 22 }}>
        {k === 'min' ? <svg width={130} height={130} viewBox="0 0 130 130"><circle cx={65} cy={65} r={58} fill="none" stroke="rgba(237,230,214,0.2)" strokeWidth={8} />
          <circle cx={65} cy={65} r={58} fill="none" stroke={C.gold2} strokeWidth={8} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - sw / 3} transform="rotate(-90 65 65)" />
          <line x1={65} y1={65} x2={65 + 44 * Math.sin(sw * 2.1)} y2={65 - 44 * Math.cos(sw * 2.1)} stroke={C.gold2} strokeWidth={5} strokeLinecap="round" /></svg>
          : <Gi name={ic} size={130} color={C.gold2} at={ev(k) + 0.1} sw={2.6} />}
        <div style={word(48, 900)}>{l}</div>
        {k === 'sun' && <div style={word(26, 700, C.mute)}>یا قبل از بازار دوشنبه</div>}</div>; })}
    <div style={{ ...ab(960 - 600, 640), width: 1200, height: 150, direction: 'rtl' }}>
      <div style={{ ...ab(80, 34), width: 1040 * mv(t, ev('five'), 1.6), height: 6, borderRadius: 3, background: `linear-gradient(270deg, ${C.gold2}, ${C.gold})`, right: 80, left: 'auto' }} />
      {STEP_L.map((s, i) => { const q = ent(t, ev('five') + i * 0.3, 0.45); return <div key={i} style={{ ...ab(1120 - 60 - i * 260, 0), width: 120, ...center, flexDirection: 'column', gap: 10, opacity: q, transform: `translateY(${(1 - q) * 16}px)` }}>
        <NumDisc n={i + 1} size={68} /><div style={word(28, 800, C.ink)}>{s}</div></div>; })}
    </div>
  </>;
}

// ---------- W2: the calendar with two filters ----------
const CAL = [['۸:۳۰', 'USD', 3, 'شاخص قیمت مصرف‌کننده'], ['۱۰:۰۰', 'EUR', 2, 'اعتماد مصرف‌کننده اروپا'], ['۱۰:۰۰', 'USD', 2, 'شاخص مدیران خرید'],
  ['۷:۰۰', 'GBP', 3, 'نرخ بهرهٔ انگلیس'], ['۸:۳۰', 'USD', 1, 'شاخص قیمت واردات'], ['۱۹:۵۰', 'JPY', 2, 'تولید صنعتی ژاپن'], ['۸:۳۰', 'USD', 3, 'گزارش اشتغال'], ['۱۰:۳۰', 'USD', 1, 'ذخایر نفت خام']];
export function CalFilter() {
  const t = useT(), ev = useEv(), us = mv(t, ev('us'), 0.6), im = mv(t, ev('imp'), 0.6), rs = ent(t, ev('rest'), 0.5);
  return <>
    <Panel at={ev('open') - 0.2} x={300} y={200} w={1320} h={630} edge="rgba(232,201,106,0.5)" />
    <div style={{ ...ab(330, 222), width: 1260, display: 'flex', alignItems: 'center', gap: 18, direction: 'rtl', opacity: ent(t, ev('open'), 0.5) }}>
      <Gi name="calendar" size={50} color={C.gold2} at={ev('open')} /><span style={word(34, 900)}>تقویم اقتصادی</span><span style={word(22, 600, C.mute)}>(مثال فرضی · ساعت نیویورک)</span>
      <div style={{ marginRight: 'auto', display: 'flex', gap: 12 }}>
        <div style={{ padding: '6px 18px 9px', borderRadius: 999, border: `2px solid ${C.gold2}`, ...word(24, 800, C.gold2), opacity: ent(t, ev('us'), 0.4) }}>کشور: آمریکا</div>
        <div style={{ padding: '6px 18px 9px', borderRadius: 999, border: `2px solid ${C.gold2}`, ...word(24, 800, C.gold2), opacity: ent(t, ev('imp'), 0.4), display: 'flex', gap: 8, alignItems: 'center' }}>اهمیت: <Stars n={3} size={20} /> <Stars n={2} of={2} size={20} /></div></div></div>
    {CAL.map(([h, cur, imp, name], i) => { const q = ent(t, ev('open') + 0.2 + i * 0.08, 0.4), usd = cur === 'USD', keep = usd && imp >= 2;
      const op = q * (usd ? 1 - 0.82 * (imp < 2 ? im : 0) : 1 - 0.82 * us), y = 300 + i * 64, gl = keep ? rs : 0;
      return <div key={i} style={{ ...ab(330, y), width: 1260, height: 54, borderRadius: 12, opacity: op, display: 'flex', alignItems: 'center', direction: 'rtl', gap: 0,
        background: gl > 0 ? `rgba(232,201,106,${0.12 * gl})` : 'rgba(237,230,214,0.035)', border: `1.5px solid ${gl > 0 ? `rgba(232,201,106,${0.7 * gl})` : 'rgba(237,230,214,0.07)'}` }}>
        <div style={{ width: 140, textAlign: 'center', ...word(28, 700, C.ink) }}>{h}</div>
        <div style={{ width: 120, textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 26, color: usd ? C.gold2 : C.mute }}>{cur}</div>
        <div style={{ width: 170, ...center }}><Stars n={imp} size={26} col={imp === 3 ? C.red : C.gold2} at={0} /></div>
        <div style={{ ...word(30, 800), paddingRight: 20 }}>{name}</div></div>; })}
    <Chip text="بقیه را نادیده بگیر" at={ev('rest') + 0.3} x={960} y={858} color={C.gold} size={30} solid />
  </>;
}

// ---------- W3: New York 8:30 in Kabul, Mecca and Tehran ----------
export function Clocks3K() {
  const t = useT(), ev = useEv();
  const C3 = [['کابل', 18 * 60, 'c1', 1460], ['مکه', 16 * 60 + 30, 'c2', 960], ['تهران', 17 * 60, 'c3', 460]];
  return <>
    <Headline text="ساعت خبر به وقت شهر تو" at={ev('write')} y={124} />
    <svg width={1920} height={1080} style={svgFull}>
      <Analog cx={960} cy={330} r={92} mins={8 * 60 + 30} op={ent(t, ev('ny'), 0.5)} col={C.blue} />
      {C3.map(([, m, k, x], j) => { const q = mv(t, ev(k) - 0.4, 0.6); return <g key={j}><line x1={960} y1={430} x2={960 + (x - 960) * q} y2={430 + 120 * q} stroke="rgba(232,201,106,0.4)" strokeWidth={3} strokeDasharray="8 8" />
        <Analog cx={x} cy={640} r={100} mins={m} op={ent(t, ev(k), 0.5)} /></g>; })}
    </svg>
    <div style={{ ...ab(1080, 290), display: 'flex', alignItems: 'baseline', gap: 14, direction: 'rtl', opacity: ent(t, ev('ny'), 0.5) }}>
      <span style={word(40, 900)}>نیویورک</span><span style={{ fontFamily: FA, fontWeight: 900, fontSize: 46, color: C.blue }}>۸:۳۰</span><span style={word(28, 700, C.mute)}>صبح</span></div>
    <div style={{ ...ab(560, 300), opacity: ent(t, ev('w'), 0.5), display: 'flex', gap: 12, alignItems: 'center', direction: 'rtl' }}><Gi name="snow" size={50} color={C.blue} at={ev('w')} /><span style={word(36, 900, C.blue)}>زمستان</span></div>
    {C3.map(([city, m, k, x], j) => { const q = ent(t, ev(k), 0.5); return <div key={j} style={{ ...ab(x - 170, 755), width: 340, textAlign: 'center', opacity: q, transform: `translateY(${(1 - q) * 14}px)`, direction: 'rtl' }}>
      <span style={word(40, 900)}>{city}</span><span style={{ ...word(44, 900, C.gold2), marginRight: 16 }}>{hm(m)}</span></div>; })}
  </>;
}

// ---------- W4: the time table (winter; summer one hour earlier) ----------
export function TimeTable() {
  const t = useT(), ev = useEv(), sm = mv(t, ev('sum'), 1.0);
  const rows = [['۸:۳۰ صبح', 'خبرهای اصلی', [1080, 990, 1020], 0.2], ['۱۰:۰۰ صبح', 'PMI و اعتماد', [1170, 1080, 1110], ev('r2')], ['۲:۰۰ بعدازظهر', 'تصمیم نرخ بهره', [1410, 1320, 1350], ev('r3')]];
  const heads = ['نیویورک', 'کابل', 'مکه', 'تهران'], xs = [1430, 1060, 780, 500];
  return <>
    <Headline text="جدول ساعت‌ها" at={0.1} y={124} sub={null} />
    <Panel at={0.1} x={300} y={220} w={1320} h={500} edge="rgba(232,201,106,0.45)" />
    {heads.map((h, j) => <div key={j} style={{ ...ab(xs[j] - 150, 245), width: 300, textAlign: 'center', ...word(34, 900, j === 0 ? C.blue : C.gold2), opacity: ent(t, 0.2 + j * 0.06, 0.4) }}>{h}</div>)}
    {rows.map(([ny, name, ms, at], i) => { const q = ent(t, at, 0.5), y = 330 + i * 125;
      return <div key={i} style={{ opacity: q, transform: `translateY(${(1 - q) * 16}px)` }}>
        <div style={{ ...ab(330, y), width: 1260, height: 104, borderRadius: 16, background: 'rgba(237,230,214,0.04)', border: '1px solid rgba(237,230,214,0.08)' }} />
        <div style={{ ...ab(xs[0] - 160, y + 10), width: 320, textAlign: 'center' }}><div style={word(34, 900)}>{ny}</div><div style={{ ...word(22, 600, C.mute) }}>{name}</div></div>
        {ms.map((m, j) => <div key={j} style={{ ...ab(xs[j + 1] - 150, y + 24), width: 300, textAlign: 'center', ...word(46, 900, sm > 0.5 ? C.green : C.ink) }}>
          {hm(m - (sm > 0.5 ? 60 : 0))}{sm > 0.5 && <span style={{ ...word(24, 700, C.mute), textDecoration: 'line-through', marginRight: 12 }}>{hm(m)}</span>}</div>)}
      </div>; })}
    <div style={{ ...ab(960 - 360, 760), width: 720, height: 90, ...panel('rgba(38,166,154,0.7)'), borderRadius: 999, opacity: ent(t, ev('sum'), 0.5), ...center, gap: 16, direction: 'rtl' }}>
      <Gi name="sun" size={52} color={C.green} at={ev('sum')} /><span style={word(36, 900)}>تابستان: یک ساعت زودتر</span></div>
  </>;
}

// ---------- W5 / W9: the five-column week table, and the story example ----------
const WEEK = [['دوشنبه', '۱۹:۳۰', 'شاخص مدیران خرید', '۴۹٫۵', '۴۸٫۷', 2], ['سه‌شنبه', '۱۹:۳۰', 'فرصت‌های شغلی', '۷٫۲ م', '۷٫۴ م', 2],
  ['چهارشنبه', '۱۸:۰۰', 'شاخص قیمت مصرف‌کننده', '۰٫۳٪', '۰٫۲٪', 3], ['پنج‌شنبه', '۱۸:۰۰', 'مدعیات بیکاری', '۲۲۰ هزار', '۲۱۵ هزار', 2], ['جمعه', '۱۸:۰۰', 'گزارش اشتغال', '۱۸۰ هزار', '۱۵۰ هزار', 3]];
export function WeekTable({ shot }) {
  const t = useT(), ev = useEv(), story = shot.mode === 'story', cols = ['روز', 'ساعت', 'نام خبر', 'پیش‌بینی', 'قبلی'], ws = [210, 170, 440, 200, 200];
  const top = story ? 210 : 240, rh = story ? 66 : 92, hk = story ? [0.1, 0.15, 0.2, 0.25, 0.3] : ['c1', 'c2', 'c3', 'c4', 'c5'].map(k => ev(k));
  const r0 = story ? 0.3 : ev('c5') + 0.5, wd = story ? ent(t, ev('wed'), 0.5) : 0, rd = story ? ent(t, ev('red'), 0.5) : 0, x0 = 960 + 1220 / 2;
  const xAt = j => x0 - ws.slice(0, j).reduce((a, b) => a + b, 0) - 30;
  return <>
    {!story && <Headline text="جدول هفته" at={ev('make')} y={124} />}
    {story && <Hypo x={1560} y={150} at={ev('hypo')} />}
    <div style={{ ...ab(960 - 640, top), width: 1280, height: 70 + rh * 5 + 20, ...panel('rgba(232,201,106,0.45)'), opacity: ent(t, story ? 0.05 : ev('make'), 0.5) }} />
    {cols.map((c, j) => <div key={j} style={{ ...ab(xAt(j) - ws[j], top + 16), width: ws[j], textAlign: 'center', ...word(30, 900, C.gold2), opacity: ent(t, hk[j], 0.4), transform: `translateY(${(1 - ent(t, hk[j], 0.4)) * -10}px)` }}>{c}</div>)}
    {WEEK.map((r, i) => { const q = ent(t, r0 + i * (story ? 0.06 : 0.3), 0.45), y = top + 70 + i * rh, hot = story && i === 2, g = hot ? wd : 0, red = hot ? rd : 0;
      return <div key={i} style={{ ...ab(960 - 620, y), width: 1240, height: rh - 10, borderRadius: 12, opacity: q * (story && !hot ? 1 - 0.45 * wd : 1), transform: `scale(${1 + 0.03 * g})`,
        background: red > 0 ? `rgba(230,50,18,${0.25 * red})` : g > 0 ? `rgba(232,201,106,${0.12 * g})` : 'rgba(237,230,214,0.04)', border: `1.5px solid ${red > 0 ? C.red : g > 0 ? C.gold2 : 'rgba(237,230,214,0.08)'}` }}>
        {r.slice(0, 5).map((v, j) => <div key={j} style={{ ...ab(xAt(j) - ws[j] - (960 - 620), (rh - 10) / 2 - (story ? 22 : 26)), width: ws[j], textAlign: 'center', ...word(story ? 30 : 34, j === 0 || j === 2 ? 800 : 700, j === 0 && red > 0.5 ? C.red : C.ink) }}>{v}</div>)}
      </div>; })}
    {!story && <Chip text="نقشهٔ هفتهٔ تو" at={ev('map')} x={960} y={790} color={C.gold} size={34} solid />}
    {story && [['bank', 'نرخ بهره بالا رفت', 'hike', 1440, C.ink], ['eye', 'انتظار: باز هم بالا', 'again', 960, C.ink], ['target', 'داستان هفته: تورم', 'story', 480, C.gold2]].map(([ic, l, k, x, col], j) => { const q = ent(t, ev(k), 0.5);
      return <div key={j} style={{ ...ab(x - 230, 640), width: 460, height: 120, ...panel(j === 2 ? 'rgba(232,201,106,0.8)' : 'rgba(237,230,214,0.25)'), borderRadius: 20, opacity: q, transform: `translateY(${(1 - q) * 20}px)`, ...center, gap: 16, direction: 'rtl' }}>
        <Gi name={ic} size={54} color={j === 2 ? C.gold2 : C.blue} at={ev(k)} /><span style={word(34, 900, col)}>{l}</span></div>; })}
    {story && <Chip text="روز اصلی هفته" at={ev('red') + 0.3} x={960} y={830} color={C.red} size={32} solid />}
  </>;
}

// ---------- W6: paint the days red, yellow and green ----------
const DCOL = [['yel', C.gold2, 'احتیاط'], ['grn', C.green, 'راحت‌تر'], ['red', C.red, 'احتیاط کامل'], ['yel', C.gold2, 'احتیاط'], ['red', C.red, 'احتیاط کامل']];
export function DayColors() {
  const t = useT(), ev = useEv(), lk = ent(t, ev('look'), 0.5);
  const legend = [['قرمز: خبر سه‌ستاره', 'red', C.red, 1420], ['زرد: خبر دوستاره', 'yel', C.gold2, 960], ['سبز: بدون خبر مهم', 'grn', C.green, 500]];
  return <>
    <Headline text="رنگ روزها" at={ev('paint')} y={124} />
    {DAYS.map((d, i) => { const [k, col, l] = DCOL[i], x = 1560 - i * 300, q = ent(t, 0.15 + i * 0.08, 0.5), p = mv(t, ev(k) + (k === 'red' ? (i === 4 ? 0.3 : 0) : k === 'yel' ? (i === 3 ? 0.3 : 0) : 0), 0.7);
      return <div key={i} style={{ ...ab(x - 130, 230), width: 260, height: 400, ...panel(p > 0.5 ? col : 'rgba(237,230,214,0.2)'), borderRadius: 24, opacity: q, overflow: 'hidden', transform: `translateY(${-10 * lk * Math.sin(i + t * 2)}px)` }}>
        <div style={{ ...ab(0, 400 * (1 - p)), width: 260, height: 400 * p, background: `linear-gradient(180deg, ${col}55, ${col}22)` }} />
        <div style={{ ...ab(0, 60), width: 260, textAlign: 'center', ...word(40, 900, p > 0.5 ? col : C.ink) }}>{d}</div>
        <div style={{ ...ab(0, 270), width: 260, textAlign: 'center', ...word(28, 800, C.ink), opacity: ent(t, ev(k) + 0.6, 0.4) }}>{l}</div>
      </div>; })}
    {legend.map(([l, k, col, x], j) => <Chip key={j} text={l} at={ev(k) + 0.3} x={x} y={700} color={col} size={28} />)}
    <Chip text="یک نگاه، کل هفته" at={ev('look') + 0.2} x={960} y={800} color={C.gold} size={34} solid />
  </>;
}

// ---------- W7: the story of the week ----------
export function StoryCard() {
  const t = useT(), ev = useEv(), fc = ent(t, ev('focus'), 0.5), mg = mv(t, ev('focus'), 3);
  return <>
    <Headline text="داستان هفته" at={ev('st')} y={124} />
    <Chip text="مهم‌ترین قدم" at={ev('st') + 0.5} x={960} y={250} color={C.gold} size={26} solid />
    <div style={{ ...ab(960 - 90 + 60 * Math.sin(mg * 3), 300), opacity: fc }}><Gi name="target" size={180} color={C.gold2} at={ev('focus')} sw={2.4} /></div>
    {[['بانک مرکزی نرخ را بالا می‌برد؟', 'q1', 1420], ['اقتصاد وارد رکود می‌شود؟', 'q2', 500]].map(([q, k, x], j) => { const e = ent(t, ev(k), 0.5);
      return <div key={j} style={{ ...ab(x - 330, 330), width: 660, height: 120, ...panel('rgba(91,141,239,0.7)'), borderRadius: 24, opacity: e, transform: `translateY(${(1 - e) * 20}px)`, ...center, ...word(38, 900) }}>{q}</div>; })}
    {[['bank', 'آخرین تصمیم بانک مرکزی', 'read', 1360], ['mic', 'سخنرانی‌ها', 'read', 960, 0.4], ['eye', 'انتظار جلسهٔ بعد', 'exp', 560]].map(([ic, l, k, x, d = 0], j) => { const e = ent(t, ev(k) + d, 0.5);
      return <div key={j} style={{ ...ab(x - 190, 560), width: 380, height: 220, ...panel('rgba(232,201,106,0.45)'), borderRadius: 22, opacity: e, transform: `translateY(${(1 - e) * 24}px)`, ...center, flexDirection: 'column', gap: 14 }}>
        <Gi name={ic} size={80} color={C.gold2} at={ev(k) + d} sw={2.8} /><div style={word(30, 800)}>{l}</div></div>; })}
  </>;
}

// ---------- W10: hot or cold, both written in advance ----------
export function Scenarios() {
  const t = useT(), ev = useEv(), bt = ent(t, ev('both'), 0.5);
  const sc = [['اگر تورم داغ بیاید', 'hot', C.red, 1000, true], ['اگر تورم سرد بیاید', 'cold', C.blue, 240, false]];
  return <>
    <Headline text="دو سناریو، از قبل" at={0.1} y={124} />
    {sc.map(([l, k, col, x, hot], j) => { const q = ent(t, ev(k), 0.55);
      return <div key={j} style={{ ...ab(x, 230), width: 680, height: 440, ...panel(col + 'BB'), opacity: q, transform: `translateY(${(1 - q) * 30}px)`, padding: '34px 50px', direction: 'rtl' }}>
        <div style={word(48, 900, col)}>{l}</div>
        {[['دلار', hot], ['طلا', !hot]].map(([a, up], i) => <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 24, marginTop: 44, opacity: ent(t, ev(k) + 0.5 + i * 0.3, 0.4) }}>
          <Arrow up={up} size={70} /><span style={word(52, 900, up ? C.green : C.red)}>{a}</span><span style={word(34, 700, C.mute)}>{up ? 'قوی‌تر' : 'ضعیف‌تر'}</span></div>)}
        {bt > 0 && <div style={{ ...ab(40, 40), opacity: bt }}><Mark kind="tick" at={ev('both') + j * 0.2} x={30} y={30} size={60} /></div>}
      </div>; })}
    <div style={{ ...ab(960 - 360, 730), width: 720, height: 100, ...panel('rgba(232,201,106,0.7)'), borderRadius: 999, opacity: ent(t, ev('wait'), 0.5), ...center, gap: 18, direction: 'rtl' }}>
      <Gi name="hourglass" size={58} color={C.gold2} at={ev('wait')} /><span style={word(38, 900)}>منتظر تأیید چارت</span></div>
  </>;
}

// ---------- W12: holidays ----------
export function Holiday() {
  const t = useT(), ev = useEv(), vol = mv(t, ev('vol'), 1.0), wl = mv(t, ev('wild'), 1.4);
  const r = React.useMemo(() => seeded(9), []), jag = React.useMemo(() => Array.from({ length: 40 }, (_, i) => (r() - 0.5) * (i % 9 === 4 ? 140 : 26)), []);
  return <>
    <Headline text="تعطیلات را چک کن" at={ev('hol')} y={124} />
    <div style={{ ...ab(1080, 230), width: 600, height: 560, ...panel('rgba(232,201,106,0.55)'), opacity: ent(t, ev('hol'), 0.5), ...center, flexDirection: 'column', gap: 22 }}>
      <Gi name="gift" size={170} color={C.gold2} at={ev('hol') + 0.1} sw={2.4} /><div style={word(46, 900)}>تعطیلات آمریکا</div>
      <div style={{ ...word(32, 700, C.mute), opacity: ent(t, ev('x'), 0.5) }}>کریسمس · روز شکرگزاری</div></div>
    {[['clock', 'زودتر بسته یا تعطیل', 'early'], ['stack', 'حجم معاملات کم', 'vol'], ['warn', 'حرکت ناگهانی و بی‌منطق', 'wild']].map(([ic, l, k], j) => { const q = ent(t, ev(k), 0.5);
      return <div key={j} style={{ ...ab(240, 230 + j * 190), width: 780, height: 170, ...panel(j === 2 ? 'rgba(230,50,18,0.6)' : 'rgba(237,230,214,0.25)'), borderRadius: 22, opacity: q, transform: `translateX(${(1 - q) * -40}px)`, display: 'flex', alignItems: 'center', gap: 22, padding: '0 30px', direction: 'rtl' }}>
        <Gi name={ic} size={70} color={j === 2 ? C.red : C.gold2} at={ev(k)} sw={3} /><div style={word(36, 900)}>{l}</div>
        <svg width={260} height={120} style={{ marginRight: 'auto' }}>
          {j === 1 && Array.from({ length: 8 }, (_, i) => { const h = (40 + 50 * Math.abs(Math.sin(i * 1.3))) * (1 - 0.75 * vol); return <rect key={i} x={i * 32} y={110 - h} width={22} height={h} rx={4} fill={C.blue} opacity={0.8} />; })}
          {j === 2 && <polyline points={jag.slice(0, Math.max(2, Math.floor(40 * wl))).map((v, i) => `${i * 6.5},${60 + v * 0.6}`).join(' ')} fill="none" stroke={C.red} strokeWidth={3} />}
          {j === 0 && <g><circle cx={200} cy={60} r={48} fill="none" stroke={C.gold2} strokeWidth={4} /><line x1={200} y1={60} x2={200} y2={26} stroke={C.gold2} strokeWidth={4} /><line x1={200} y1={60} x2={200 + 30 * Math.sin(2 + q)} y2={60 - 30 * Math.cos(2 + q)} stroke={C.red} strokeWidth={5} /></g>}
        </svg></div>; })}
  </>;
}

// ---------- W13: news without a time ----------
export function NoTime() {
  const t = useT(), ev = useEv();
  return <>
    <Headline text="خبرهای بدون ساعت" at={0.1} y={124} />
    {[['mic', 'سخنرانی‌های سیاسی', 'a', 1440], ['people', 'دیدار رهبران', 'b', 960], ['bolt', 'تنش‌های منطقه‌ای', 'c', 480]].map(([ic, l, k, x], j) => { const q = ent(t, ev(k), 0.5);
      return <div key={j} style={{ ...ab(x - 210, 240), width: 420, height: 330, ...panel('rgba(230,50,18,0.55)'), opacity: q, transform: `translateY(${(1 - q) * 30}px)`, ...center, flexDirection: 'column', gap: 18 }}>
        <Gi name={ic} size={110} color={C.ink} at={ev(k)} sw={2.8} /><div style={word(36, 900)}>{l}</div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center', opacity: ent(t, ev('nt') + j * 0.15, 0.4) }}><Gi name="clock" size={40} color={C.red} at={ev('nt')} /><span style={word(32, 900, C.red)}>؟</span></div></div>; })}
    <div style={{ ...ab(960 - 380, 640), width: 760, height: 96, ...panel('rgba(237,230,214,0.3)'), borderRadius: 20, opacity: ent(t, ev('nt'), 0.5), ...center, ...word(36, 800) }}>در جدول ساعت دقیق ندارند</div>
    <div style={{ ...ab(960 - 360, 760), width: 720, height: 96, ...panel('rgba(232,201,106,0.75)'), borderRadius: 999, opacity: ent(t, ev('know'), 0.5), ...center, gap: 16, direction: 'rtl' }}>
      <Gi name="eye" size={56} color={C.gold2} at={ev('know')} /><span style={word(38, 900)}>اما در جریانشان باش</span></div>
  </>;
}

// ---------- Z0 / Z1: the news day in three zones ----------
const ZONES = [['قبل از خبر', 'shield', C.blue, 1180, 1680], ['لحظهٔ خبر', 'eye', C.red, 830, 1110], ['بعد از خبر', 'check', C.green, 240, 760]];
export function NewsDay({ shot }) {
  const t = useT(), ev = useEv(), before = shot.mode === 'before', base = before ? 0.05 : 0.2;
  return <>
    <Headline text={before ? 'منطقهٔ اول: قبل از خبر' : 'روز خبر: سه منطقه'} at={before ? ev('z') : 0.1} y={124} />
    {!before && <Chip text="سه منطقهٔ زمانی" at={ev('three')} x={960} y={720} color={C.gold} size={36} solid />}
    <svg width={1920} height={1080} style={svgFull}>
      <line x1={240} x2={1680} y1={560} y2={560} stroke="rgba(237,230,214,0.3)" strokeWidth={4} opacity={ent(t, base, 0.4)} />
      <line x1={970} x2={970} y1={230} y2={600} stroke={C.red} strokeWidth={4} strokeDasharray="10 8" opacity={ent(t, base + 0.5, 0.4)} />
    </svg>
    {ZONES.map(([l, ic, col, x0, x1], j) => { const q = ent(t, base + (before ? 0 : 0.4 + j * 0.9), 0.55), on = !before || j === 0;
      return <div key={j} style={{ ...ab(x0, 250), width: x1 - x0, height: 270, ...panel(col + 'AA'), opacity: q * (on ? 1 : 0.3), transform: `translateY(${(1 - q) * 30}px)`, ...center, flexDirection: 'column', gap: 16,
        background: `linear-gradient(180deg, ${col}22, rgba(255,255,255,0.03))` }}>
        <Gi name={ic} size={x1 - x0 < 400 ? 80 : 100} color={col} at={base + 0.5 + j * 0.9} sw={3} /><div style={word(x1 - x0 < 400 ? 34 : 42, 900)}>{l}</div></div>; })}
    {before && <>
      <svg width={1920} height={1080} style={svgFull}><g opacity={ent(t, ev('m15'), 0.5)}><line x1={1180} x2={1180} y1={540} y2={600} stroke={C.blue} strokeWidth={5} />
        <line x1={1180} x2={1180 - 210 * mv(t, ev('m15'), 0.8)} y1={590} y2={590} stroke={C.blue} strokeWidth={5} /></g></svg>
      <Chip text="۱۵ دقیقه قبل" at={ev('m15') + 0.2} x={1080} y={640} color={C.blue} size={30} />
      <div style={{ ...ab(960 - 300, 720), width: 600, height: 100, borderRadius: 50, ...panel('rgba(230,50,18,0.8)'), opacity: ent(t, ev('no'), 0.5), ...center, gap: 18, direction: 'rtl' }}>
        <span style={word(40, 900)}>معاملهٔ تازه</span><div style={{ position: 'relative', width: 64, height: 64 }}><Mark kind="cross" at={ev('no') + 0.3} x={32} y={32} size={64} /></div></div>
    </>}
  </>;
}

// ---------- Z1b: an open trade before the news ----------
export function Options() {
  const t = useT(), ev = useEv();
  return <>
    <Headline text="معاملهٔ باز؟ یکی از سه کار" at={ev('three')} y={124} />
    {[['check', 'سود را بگیر', 'a', 1440], ['shield', 'حد ضرر به سربه‌سر', 'b', 960], ['stack', 'حجم را کم کن', 'c', 480]].map(([ic, l, k, x], j) => { const q = ent(t, ev(k), 0.55);
      return <div key={j} style={{ ...ab(x - 215, 240), width: 430, height: 400, ...panel('rgba(91,141,239,0.6)'), opacity: q, transform: `translateY(${(1 - q) * 30}px)`, ...center, flexDirection: 'column', gap: 24 }}>
        <NumDisc n={j + 1} size={60} /><Gi name={ic} size={110} color={C.blue} at={ev(k) + 0.1} sw={2.8} /><div style={word(38, 900)}>{l}</div></div>; })}
    {ent(t, ev('never'), 0.4) > 0 && <Stamp text="هرگز بدون محافظت" at={ev('never')} x={960} y={760} color={C.red} size={56} rot={-3} />}
  </>;
}

// ---------- Z2b: the first move and the snap back ----------
export function Whipsaw() {
  const t = useT(), ev = useEv(), r = React.useMemo(() => seeded(4), []);
  const path = React.useMemo(() => { let p = 0; return Array.from({ length: 90 }, (_, i) => { if (i < 40) p = 8 * Math.sin(i * 0.7) + (r() - 0.5) * 6; else if (i < 50) p = -(i - 40) * 26 + (r() - 0.5) * 8; else if (i < 62) p = -260 + (i - 50) * 36 + (r() - 0.5) * 10; else p = 170 + (i - 62) * 2 + (r() - 0.5) * 14; return p; }); }, []);
  const n = Math.floor(clamp(t / 0.9) * 40 + clamp((t - ev('one')) / 1.2) * 10 + clamp((t - ev('back')) / 1.4) * 40);
  return <>
    <div style={{ ...ab(200, 210), width: 1520, height: 600, ...panel('rgba(237,230,214,0.2)'), borderRadius: 22, opacity: ent(t, 0.05, 0.5) }} />
    <Hypo x={226} y={230} />
    <svg width={1920} height={1080} style={svgFull}>
      <line x1={260 + 40 * 15} x2={260 + 40 * 15} y1={240} y2={790} stroke={C.red} strokeWidth={3} strokeDasharray="10 8" opacity={ent(t, ev('one'), 0.4)} />
      <polyline points={path.slice(0, Math.max(2, n)).map((p, i) => `${260 + i * 15},${520 + p}`).join(' ')} fill="none" stroke={C.gold2} strokeWidth={5} strokeLinejoin="round" />
    </svg>
    <Chip text="خبر" at={ev('one')} x={860} y={250} color={C.red} size={26} solid />
    <div style={{ ...ab(1300, 300), width: 380, ...center, flexDirection: 'column', gap: 10, opacity: ent(t, ev('eye'), 0.5) }}><Gi name="eye" size={110} color={C.green} at={ev('eye')} sw={3} /><div style={word(38, 900, C.green)}>لحظهٔ تماشا</div></div>
    <div style={{ ...ab(1300, 560), width: 380, ...center, gap: 14, opacity: ent(t, ev('not'), 0.5), direction: 'rtl' }}><div style={{ position: 'relative', width: 60, height: 60 }}><Mark kind="cross" at={ev('not') + 0.2} x={30} y={30} size={60} /></div><div style={word(36, 900, C.red)}>نه لحظهٔ ورود</div></div>
  </>;
}

// ---------- Z3: wait for the 15-minute news candle to close ----------
export function Wait15() {
  const t = useT(), ev = useEv(), a = ev('wait'), b = Math.max(ev('close'), a + 2), p = clamp((t - a) / (b - a)), cl = ent(t, ev('close'), 0.5);
  const o = 600, h = 360, l = 720, c = 430 + 60 * Math.sin(t * 5) * (1 - p) * 0.4, top = Math.min(o, c), col = c < o ? C.up : C.down;
  return <>
    <Headline text="منطقهٔ سوم: بعد از خبر" at={ev('z')} y={124} />
    <svg width={1920} height={1080} style={svgFull}>
      <circle cx={960} cy={540} r={290} fill="none" stroke="rgba(237,230,214,0.12)" strokeWidth={14} />
      <circle cx={960} cy={540} r={290} fill="none" stroke={cl > 0.5 ? C.green : C.gold2} strokeWidth={14} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} transform="rotate(-90 960 540)" strokeLinecap="round" />
      <line x1={960} x2={960} y1={h + (1 - p) * 120} y2={l - (1 - p) * 60} stroke={col} strokeWidth={6} opacity={ent(t, a, 0.4)} />
      <rect x={910} y={top} width={100} height={Math.max(6, Math.abs(c - o))} rx={6} fill={col} opacity={ent(t, a, 0.4)} />
    </svg>
    <div style={{ ...ab(1300, 470), ...word(64, 900, cl > 0.5 ? C.green : C.gold2), direction: 'ltr', opacity: ent(t, a, 0.4), fontFamily: NUM }}>{`${String(Math.max(0, Math.ceil(15 * (1 - p)))).padStart(2, '0')}:00`}</div>
    <Chip text="کندل ۱۵ دقیقه‌ای خبر" at={a + 0.3} x={520} y={460} color={C.gold} size={30} />
    <Chip text="بسته شد" at={ev('close')} x={520} y={560} color={C.green} size={34} solid />
    <div style={{ ...ab(960 - 380, 800), width: 760, height: 86, ...panel('rgba(232,201,106,0.7)'), borderRadius: 999, opacity: ent(t, ev('smc'), 0.5), ...center, gap: 16, direction: 'rtl' }}>
      <Gi name="book" size={50} color={C.gold2} at={ev('smc')} /><span style={word(34, 900)}>همان قانون‌های اسمارت مانی</span></div>
  </>;
}

// ---------- RD: rate day, statement then press conference ----------
export function RateDay() {
  const t = useT(), ev = useEv(), fp = mv(t, ev('flip'), 2.2), st = mv(t, ev('st'), 1.8);
  const pts = []; for (let i = 0; i <= 60; i++) { const x = 300 + i * 22; let y = 640; if (i > 10 && i <= 30) y = 640 - (i - 10) * 6 * st; if (i > 30) y = 520 + (i - 30) * 9 * fp; pts.push([x, y + 6 * Math.sin(i * 1.7)]); }
  const shown = pts.filter((p, i) => i <= 10 + 20 * st + 30 * fp);
  return <>
    <Headline text="روز تصمیم نرخ بهره" at={ev('two')} y={124} />
    {[['bank', 'اعلام تصمیم و بیانیه', 'st', 520], ['mic', 'کنفرانس خبری رئیس', 'pc', 1260]].map(([ic, l, k, x], j) => { const q = ent(t, ev(k), 0.5);
      return <div key={j} style={{ ...ab(x - 230, 220), width: 460, height: 150, ...panel('rgba(232,201,106,0.6)'), borderRadius: 22, opacity: q, transform: `translateY(${(1 - q) * -20}px)`, ...center, gap: 18, direction: 'rtl' }}>
        <Gi name={ic} size={70} color={C.gold2} at={ev(k)} sw={3} /><span style={word(34, 900)}>{l}</span></div>; })}
    <svg width={1920} height={1080} style={svgFull}>
      <line x1={760} x2={760 + 260 * mv(t, ev('half'), 0.8)} y1={295} y2={295} stroke={C.gold2} strokeWidth={4} strokeDasharray="8 8" />
      {[[520, 'st'], [1260, 'pc']].map(([x, k], j) => <line key={j} x1={x} x2={x} y1={380} y2={800} stroke="rgba(232,201,106,0.35)" strokeWidth={3} strokeDasharray="8 8" opacity={ent(t, ev(k), 0.4)} />)}
      <polyline points={shown.map(p => p.join(',')).join(' ')} fill="none" stroke={C.ink} strokeWidth={5} strokeLinejoin="round" opacity={ent(t, ev('st'), 0.4)} />
    </svg>
    <Chip text="۳۰ دقیقه" at={ev('half')} x={890} y={340} color={C.gold} size={28} />
    <Chip text="کاملاً برگشت" at={ev('flip') + 1.2} x={1500} y={600} color={C.red} size={30} solid />
    <div style={{ ...ab(960 - 380, 800), width: 760, height: 86, ...panel('rgba(232,201,106,0.75)'), borderRadius: 999, opacity: ent(t, ev('wait'), 0.5), ...center, gap: 16, direction: 'rtl' }}>
      <Gi name="hourglass" size={50} color={C.gold2} at={ev('wait')} /><span style={word(34, 900)}>تا پایان کنفرانس صبر کن</span></div>
    <Hypo x={226} y={420} />
  </>;
}

// ---------- SP: speeches ----------
export function Speech() {
  const t = useT(), ev = useEv(), lo = mv(t, ev('low'), 1.0), wv = ent(t, ev('when'), 0.5);
  return <>
    <Headline text="سخنرانی‌ها" at={0.1} y={124} />
    <div style={{ ...ab(1420 - 150, 300), width: 300, height: 300, borderRadius: 150, ...panel('rgba(232,201,106,0.5)'), ...center }}><Gi name="mic" size={200} color={C.gold2} at={0.15} sw={2.4} /></div>
    <Chip text="ساعت شروع: معلوم" at={ev('start')} x={1420} y={700} color={C.green} size={30} />
    <svg width={1920} height={1080} style={svgFull}>
      {Array.from({ length: 50 }, (_, i) => { const h = (20 + 60 * Math.abs(Math.sin(i * 0.9 + t * 4) * Math.sin(i * 0.23))) * wv; return <rect key={i} x={260 + i * 16} y={400 - h / 2} width={9} height={h} rx={4} fill={C.blue} opacity={0.75} />; })}
    </svg>
    <div style={{ ...ab(260, 260), width: 800, textAlign: 'center', ...word(34, 900, C.ink), opacity: wv }}>جملهٔ مهم کی گفته می‌شود؟</div>
    <div style={{ ...ab(560 + 120 * Math.sin(t * 1.3), 450), ...word(80, 900, C.gold2), opacity: wv }}>؟</div>
    <div style={{ ...ab(300, 620), width: 720, height: 150, ...panel('rgba(232,201,106,0.6)'), borderRadius: 22, opacity: ent(t, ev('low'), 0.5), display: 'flex', alignItems: 'center', gap: 24, padding: '0 36px', direction: 'rtl' }}>
      <span style={word(38, 900)}>حجم معامله</span>
      <div style={{ flex: 1, height: 20, borderRadius: 10, background: 'rgba(237,230,214,0.12)', position: 'relative' }}><div style={{ position: 'absolute', right: 0, top: 0, height: 20, borderRadius: 10, width: `${100 - 70 * lo}%`, background: C.gold2 }} /></div>
      <span style={word(32, 900, C.green)}>کم</span></div>
  </>;
}

// ---------- M1: guessing the number is betting ----------
export function Bet() {
  const t = useT(), ev = useEv(), g = ent(t, ev('guess'), 0.5), rot = mv(t, ev('guess'), 1.2) * 360, ev2 = ent(t, ev('even'), 0.5);
  return <>
    <Headline text="اشتباه اول" at={ev('m1')} y={124} color={C.red} />
    <div style={{ ...ab(1150, 250), width: 520, height: 360, ...panel('rgba(237,230,214,0.25)'), opacity: g, ...center, flexDirection: 'column', gap: 16 }}>
      <div style={word(34, 800, C.mute)}>حدس من</div><div style={{ fontFamily: NUM, fontWeight: 800, fontSize: 110, color: C.ink }}>0.3%?</div>
      <div style={word(30, 700, C.mute)}>ورود قبل از خبر</div></div>
    <div style={{ ...ab(560, 300), transform: `rotate(${rot}deg)`, opacity: g }}><Gi name="dice" size={200} color={C.gold2} at={ev('guess')} sw={2.4} /></div>
    {ent(t, ev('bet'), 0.4) > 0 && <Stamp text="شرط‌بندی" at={ev('bet')} x={660} y={420} color={C.red} size={84} />}
    <div style={{ ...ab(260, 690), width: 1400, height: 110, ...panel('rgba(230,50,18,0.6)'), borderRadius: 24, opacity: ev2, ...center, gap: 26, direction: 'rtl' }}>
      <div style={{ position: 'relative', width: 56, height: 56 }}><Mark kind="tick" at={ev('even') + 0.2} x={28} y={28} size={56} /></div><span style={word(36, 900)}>حدس درست</span>
      <span style={word(40, 900, C.gold2)}>←</span><span style={word(36, 900, C.red)}>بازار برخلاف انتظار</span>
      <div style={{ position: 'relative', width: 56, height: 56 }}><Mark kind="cross" at={ev('even') + 0.6} x={28} y={28} size={56} /></div></div>
  </>;
}

// ---------- J1: one line in the journal after each news day ----------
export function Journal() {
  const t = useT(), ev = useEv(), op = ent(t, ev('line') - 0.3, 0.6), bk = mv(t, ev('book'), 1.2);
  const cells = [['نام خبر', 'CPI', 'a'], ['پیش‌بینی', '0.3%', 'b'], ['واقعی', '0.4%', 'c'], ['طلا ۱۵ دقیقه', '−12$', 'd'], ['طلا ۱ ساعت', '−18$', 'd']];
  return <>
    <Headline text="ژورنال روز خبر" at={0.1} y={124} />
    {[3, 2, 1].map(k => <div key={k} style={{ ...ab(300 + k * 10 * bk, 230 - k * 10 * bk), width: 1320, height: 520, borderRadius: 26, background: 'rgba(237,230,214,0.05)', border: '1px solid rgba(232,201,106,0.25)', opacity: bk }} />)}
    <div style={{ ...ab(300, 230), width: 1320, height: 520, ...panel('rgba(232,201,106,0.55)'), opacity: op, transform: `scale(${0.96 + 0.04 * op})` }}>
      {Array.from({ length: 6 }, (_, i) => <div key={i} style={{ ...ab(40, 140 + i * 64), width: 1240, height: 1, background: 'rgba(91,141,239,0.2)' }} />)}
      <div style={{ ...ab(0, 40), width: 1320, display: 'flex', direction: 'rtl', justifyContent: 'space-around' }}>
        {cells.map(([h, v, k], j) => { const q = ent(t, ev(k) + (j === 4 ? 0.5 : 0), 0.5); return <div key={j} style={{ textAlign: 'center', opacity: q, transform: `translateY(${(1 - q) * 10}px)` }}>
          <div style={word(28, 800, C.mute)}>{h}</div><div style={{ fontFamily: NUM, fontWeight: 800, fontSize: 54, color: v.startsWith('−') ? C.red : C.gold2, marginTop: 30, direction: 'ltr' }}>{v}</div></div>; })}</div>
      <div style={{ ...ab(60, 340), ...word(30, 700, C.mute), opacity: ent(t, ev('line'), 0.5) }}>۱۸ دسامبر · مثال فرضی</div>
    </div>
    <Gi name="pen" size={90} color={C.gold2} at={ev('line')} x={1500 - 1100 * mv(t, ev('a'), Math.max(1, ev('d') - ev('a') + 0.8))} y={470} sw={3} />
    <Chip text="کتابچهٔ واکنش‌های بازار" at={ev('book') + 0.6} x={960} y={820} color={C.gold} size={34} solid />
  </>;
}

// ---------- the step / zone bar of the weekly routine and the news day (Level 3 StepProgress) ----------
export function StepBar({ step = 1, labels, opacity = 1, tone: tn = C.gold }) {
  const n = labels.length, W = 900, gap = W / (n - 1);
  return <div style={{ position: 'absolute', left: 960 - W / 2 - 40, top: 22, width: W + 80, height: 90, opacity, direction: 'rtl', pointerEvents: 'none' }}>
    <div style={{ position: 'absolute', right: 40, top: 20, width: W, height: 5, borderRadius: 3, background: 'rgba(255,255,255,0.12)' }} />
    <div style={{ position: 'absolute', right: 40, top: 20, width: W * (step - 1) / (n - 1), height: 5, borderRadius: 3, background: `linear-gradient(270deg, ${C.gold2}, ${C.gold})` }} />
    {labels.map((s, i) => { const done = i + 1 < step, cur = i + 1 === step, col = done ? C.green : cur ? tn : 'rgba(255,255,255,0.18)';
      return <div key={i} style={{ position: 'absolute', right: 40 + i * gap - 21, top: 0, width: 42, textAlign: 'center' }}>
        <div style={{ width: 42, height: 42, borderRadius: 21, background: col, ...center, fontFamily: FA, fontWeight: 900, fontSize: 21, color: done || cur ? '#131722' : C.ink, boxShadow: cur ? `0 0 22px ${tn}` : 'none' }}>{done ? '✓' : fa(i + 1)}</div>
        <div style={{ position: 'absolute', top: 48, left: '50%', transform: 'translateX(-50%)', ...word(19, cur ? 900 : 700, cur ? C.gold2 : done ? C.ink : C.mute) }}>{s}</div></div>; })}
  </div>;
}
export const STEP_LABELS = STEP_L, ZONE_LABELS = ['قبل از خبر', 'لحظهٔ خبر', 'بعد از خبر'];
