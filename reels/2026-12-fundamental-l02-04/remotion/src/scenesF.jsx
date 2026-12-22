// Scenes of the fundamental analysis course, lesson 1 (input/BUILD.md section 3): the perfect chart that one news release crashes, the
// news card, the course card, what moves the chart, the two definitions, the drivers of price, the bakery and the flour sack, the traders
// who change their minds in seconds, the dollar that ties gold and the Dow with strings, the New York session, the clocks of Mecca, Tehran
// and Kabul, the spread and the slipped stop, the defenceless trader, the shield «اول محافظت», the 12-station course map, the two mistakes,
// the driver on the snowy road, the economic calendar, the 15-minute move and the next lesson (the dollar). Each scene reads its event
// times (seconds after the cut) through useEv() and draws one idea; the camera move is added by Lesson.jsx.
import React from 'react';
import { C, FA, NUM, tone, ent, mv, clamp, fa, useT, useEv, useShot, center, panel, Panel, Headline, Chip, Stamp, Mark, Icon, seeded } from './kit.jsx';
import { makeCandles } from './chart.jsx';
import { Txt, svgFull } from './generic.jsx';
export { Txt, Kinetic, Rows, Cards, Flow, CTA, EndCard } from './generic.jsx';

// ---- shared pieces ----
const GL = {
  bank: 'M8 24 L32 10 L56 24 Z M12 28 H52 M16 30 V48 M26 30 V48 M38 30 V48 M48 30 V48 M8 52 H56',
  percent: 'M48 12 L16 52 M20 14 A6 6 0 1 0 20.01 14 Z M44 38 A6 6 0 1 0 44.01 38 Z',
  cart: 'M6 12 H14 L20 40 H50 L56 20 H17 M24 50 A4 4 0 1 0 24.01 50 Z M46 50 A4 4 0 1 0 46.01 50 Z',
  news: 'M10 12 H48 V52 H16 C12 52 10 50 10 46 Z M48 22 H56 V46 C56 50 53 52 50 52 M18 20 H40 M18 28 H40 M18 36 H32 M18 44 H32',
  phone: 'M20 6 H44 C47 6 48 7 48 10 V54 C48 57 47 58 44 58 H20 C17 58 16 57 16 54 V10 C16 7 17 6 20 6 Z M28 52 H36',
  stopwatch: 'M32 16 A20 20 0 1 0 32.01 16 Z M26 6 H38 M32 6 V16 M32 26 V36 L40 40',
  ball: 'M32 8 A20 20 0 1 0 32.01 8 Z M18 54 H46 L42 46 H22 Z',
  door: 'M18 56 V10 H46 V56 M38 32 H40',
};
function Glyph({ name, size = 64, color = C.gold, at = 0, sw = 3.4, x = null, y = null, fill = 'none' }) {
  const t = useT(), d = mv(t, at, 0.7), k = ent(t, at, 0.4);
  const st = x == null ? { display: 'block', opacity: k } : { position: 'absolute', left: x - size / 2, top: y - size / 2, opacity: k };
  return <svg width={size} height={size} viewBox="0 0 64 64" style={st}>
    <path d={GL[name]} fill={fill} stroke={tone(color)} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - d} />
  </svg>;
}
// candles in an svg (k-drawn: the candle `vis` grows out of its open)
function Candles({ cs, X, Y, vis = 1e9, w = 22, from = 0 }) {
  return <g>{cs.map((cd, i) => { if (i < from || i > vis) return null; const k = clamp(vis - i + 1), up = cd.c >= cd.o, col = up ? C.up : C.down, c = cd.o + (cd.c - cd.o) * k;
    return <g key={i} opacity={k}><line x1={X(i)} x2={X(i)} y1={Y(cd.o + (cd.h - cd.o) * k)} y2={Y(cd.o + (cd.l - cd.o) * k)} stroke={col} strokeWidth={2.6} />
      <rect x={X(i) - w / 2} y={Y(Math.max(cd.o, c))} width={w} height={Math.max(2.5, Math.abs(Y(cd.o) - Y(c)))} rx={2.5} fill={col} /></g>; })}</g>;
}
// the «مثال فرضی» badge and the disclaimer of every chart shot (bakar-director rule 5)
function Hypo({ x = 186, y = 216, at = 0.3, disc = true }) {
  const t = useT(), k = ent(t, at, 0.5);
  return <>
    <div style={{ position: 'absolute', left: x, top: y, padding: '3px 14px 6px', borderRadius: 999, background: 'rgba(232,201,106,0.1)', border: '1px solid rgba(232,201,106,0.5)', fontFamily: FA, fontWeight: 700, fontSize: 20, color: C.gold, opacity: k }}>مثال فرضی</div>
    {disc && <div style={{ position: 'absolute', left: 0, right: 0, top: 890, textAlign: 'center', fontFamily: FA, fontWeight: 500, fontSize: 19, color: 'rgba(237,230,214,0.45)', opacity: k, direction: 'rtl' }}>تصویر آموزشی فرضی؛ نمودار زنده یا پیشنهاد معامله نیست</div>}
  </>;
}
function Gear({ cx, cy, r, n = 10, rot = 0, col = C.blue, op = 0.5 }) {
  return <g transform={`translate(${cx},${cy}) rotate(${rot})`} opacity={op}>
    {Array.from({ length: n }, (_, i) => <rect key={i} x={-r * 0.13} y={-r * 1.18} width={r * 0.26} height={r * 0.3} rx={3} fill={col} transform={`rotate(${i * 360 / n})`} />)}
    <circle r={r} fill="none" stroke={col} strokeWidth={r * 0.2} /><circle r={r * 0.28} fill="none" stroke={col} strokeWidth={4} />
  </g>;
}
function Person({ x, y, s = 1, col = C.blue, op = 1 }) {
  return <g opacity={op} transform={`translate(${x},${y}) scale(${s})`}>
    <circle cx={0} cy={-86} r={17} fill={col} fillOpacity={0.9} />
    <path d="M-24 0 V-46 C-24 -60 -14 -66 0 -66 C14 -66 24 -60 24 -46 V0 Z" fill={col} fillOpacity={0.75} />
  </g>;
}
const lerp = (a, b, k) => a + (b - a) * k;

// ---------- F01-F02: the perfect chart, the crash, the news ----------
const CRASH = { n: 29, seed: 3, vol: 0.55, way: [[0, 100], [4, 103.6], [7, 102], [11, 106.1], [14, 104.5], [18, 108.7], [21, 107.2], [25, 110.5], [28, 111.6]],
  set: { 7: [102.6, 102.9, 101.7, 102.1], 14: [105.1, 105.4, 104.2, 104.6], 21: [107.8, 108.0, 106.9, 107.3] } };
const CX = i => 240 + i * 43, CY = p => 252 + (116 - p) / 22 * 560;
function CrashChart({ build, struct, entry, sl, crash, closed, dim = 1 }) {
  const t = useT(), cs = React.useMemo(() => makeCandles(CRASH), []);
  const vis = 28 * clamp((t - build) / 1.6), st = mv(t, struct, 0.9), en = ent(t, entry, 0.5), sk = mv(t, sl, 0.8);
  const fall = mv(t, crash, 1.1), cur = 111.6 + 0.4 * mv(t, crash - 0.4, 0.4) - 14.2 * fall, hi = Math.max(111.6, 111.6 + 0.4 * mv(t, crash - 0.4, 0.4));
  const hit = cur < 106.3, live = t > crash - 0.4;
  return <div style={{ position: 'absolute', inset: 0, opacity: dim }}>
    <div style={{ position: 'absolute', left: 150, top: 200, width: 1620, height: 680, ...panel(), borderRadius: 22 }} />
    <svg width={1920} height={1080} style={svgFull}>
      {[100, 104, 108, 112].map(p => <g key={p}><line x1={180} x2={1560} y1={CY(p)} y2={CY(p)} stroke="rgba(237,230,214,0.06)" />
        <text x={1590} y={CY(p) + 7} fill="rgba(237,230,214,0.4)" fontFamily={NUM} fontSize={19}>{(2600 + p * 5).toFixed(0)}</text></g>)}
      <polyline points={[[7, 101.4], [14, 103.9], [21, 106.6]].map(([i, p]) => `${CX(i)},${CY(p)}`).join(' ')} fill="none" stroke={C.blue} strokeWidth={3} strokeDasharray="10 8" pathLength={1} style={{ strokeDasharray: `${st} 1` }} />
      <Candles cs={cs} X={CX} Y={CY} vis={vis} w={24} />
      {en > 0 && <g opacity={en}><line x1={CX(22)} x2={1550} y1={CY(108.2)} y2={CY(108.2)} stroke={C.blue} strokeWidth={2.5} />
        <path d={`M${CX(22)},${CY(105.6)} l-14,22 h28 Z`} fill={C.green} /></g>}
      {sk > 0 && <line x1={CX(21)} x2={CX(21) + (1550 - CX(21)) * sk} y1={CY(106.3)} y2={CY(106.3)} stroke={C.red} strokeWidth={3} strokeDasharray="12 8" />}
      {live && <g style={{ filter: fall > 0.2 ? `drop-shadow(0 0 ${14 * fall}px ${C.red})` : 'none' }}>
        <line x1={CX(29)} x2={CX(29)} y1={CY(hi)} y2={CY(Math.min(111.4, cur))} stroke={cur < 111.6 ? C.down : C.up} strokeWidth={3} />
        <rect x={CX(29) - 12} y={CY(Math.max(111.6, cur))} width={24} height={Math.max(3, Math.abs(CY(111.6) - CY(cur)))} rx={3} fill={cur < 111.6 ? C.down : C.up} /></g>}
      {hit && <g opacity={ent(t, crash + 0.45, 0.3)}><circle cx={CX(29)} cy={CY(106.3)} r={16} fill="none" stroke={C.red} strokeWidth={4} /></g>}
    </svg>
    <Chip text="ساختار صعودی" at={struct} x={CX(14)} y={CY(101.6) + 48} color={C.blue} size={26} />
    <Chip text="ورود طبق پلن" at={entry} x={CX(22) - 20} y={CY(105.6) + 62} color={C.green} size={26} />
    <Chip text="حد ضرر" at={sl} x={1420} y={CY(106.3) + 30} color={C.red} size={24} />
    <Chip text="ده‌ها دلار در چند ثانیه" at={crash + 0.5} x={1030} y={CY(97.4)} color={C.red} size={30} />
    <Panel at={closed} x={1180} y={240} w={420} h={130} edge={C.red + 'AA'} style={{ ...center, flexDirection: 'column', gap: 4, direction: 'rtl' }}>
      <div style={{ fontFamily: FA, fontWeight: 900, fontSize: 36, color: C.red }}>معامله بسته شد</div>
      <div style={{ fontFamily: FA, fontWeight: 700, fontSize: 24, color: C.mute }}>حد ضرر خورد</div>
    </Panel>
    <div style={{ position: 'absolute', left: 186, top: 216, fontFamily: NUM, fontWeight: 600, fontSize: 20, color: C.mute, opacity: ent(t, build, 0.5) }}>XAUUSD · M5</div>
  </div>;
}
export function NewsCrash() {
  const ev = useEv();
  return <>
    <Headline text="چارت کامل بود" at={0.1} y={124} size={44} />
    <CrashChart build={0.1} struct={ev('struct')} entry={ev('entry')} sl={ev('sl')} crash={ev('crash')} closed={ev('closed')} />
    <Hypo x={186} y={250} />
  </>;
}
export function NewsCard() {
  const t = useT(), ev = useEv(), sc = mv(t, ev('none') - 0.2, 2.2), q = ent(t, ev('what'), 0.5), nk = ent(t, ev('news'), 0.6), dim = 1 - 0.7 * mv(t, ev('news') - 0.1, 0.5);
  const mx = 1450 - 900 * sc, my = 520 + 70 * Math.sin(sc * 5);
  return <>
    <CrashChart build={-9} struct={-9} entry={-9} sl={-9} crash={-9} closed={-9} dim={0.55 * dim} />
    <svg width={1920} height={1080} style={{ ...svgFull, opacity: ent(t, ev('none') - 0.2, 0.4) * dim }}>
      <circle cx={mx} cy={my} r={74} fill="rgba(237,230,214,0.08)" stroke={C.ink} strokeWidth={5} /><line x1={mx + 52} y1={my + 52} x2={mx + 112} y2={my + 112} stroke={C.ink} strokeWidth={12} strokeLinecap="round" />
    </svg>
    <Chip text="هیچ الگویی نبود" at={ev('none') + 0.5} x={960} y={160} color={C.mute} size={34} />
    <div style={{ position: 'absolute', left: 960, top: 520, transform: `translate(-50%,-50%) scale(${0.9 + 0.1 * q})`, opacity: q * (1 - mv(t, ev('news') - 0.2, 0.3)), fontFamily: FA, fontWeight: 900, fontSize: 260, color: C.gold, textShadow: '0 0 60px rgba(232,201,106,0.4)' }}>؟</div>
    <div style={{ position: 'absolute', left: 960 - 470, top: 300, width: 940, height: 440, ...panel(C.red + 'CC'), opacity: nk, transform: `scale(${1.06 - 0.06 * nk})`, overflow: 'hidden', direction: 'rtl' }}>
      <div style={{ height: 64, background: 'linear-gradient(270deg, #C9404D, #8E2A35)', display: 'flex', alignItems: 'center', padding: '0 30px', gap: 16 }}>
        <div style={{ width: 14, height: 14, borderRadius: 7, background: '#fff', opacity: 0.6 + 0.4 * Math.sin(t * 6) ** 2 }} />
        <span style={{ fontFamily: FA, fontWeight: 900, fontSize: 32, color: '#fff' }}>فوری</span>
        <span style={{ marginRight: 'auto', fontFamily: NUM, fontWeight: 600, fontSize: 26, color: '#fff' }}>USD · 16:30</span></div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 40, padding: '40px 50px' }}>
        <Glyph name="news" size={170} color={C.gold} at={ev('news') + 0.1} sw={2.6} />
        <div><div style={{ fontFamily: FA, fontWeight: 900, fontSize: 130, color: C.ink, lineHeight: 1.1 }}>خبر</div>
          <div style={{ fontFamily: FA, fontWeight: 700, fontSize: 36, color: C.mute }}>خبر مهم اقتصاد آمریکا</div>
          <div style={{ display: 'flex', gap: 8, marginTop: 18 }}>{[0, 1, 2].map(i => <div key={i} style={{ width: 40, height: 14, borderRadius: 4, background: C.red, opacity: ent(t, ev('news') + 0.4 + i * 0.12, 0.3) }} />)}</div></div>
      </div>
    </div>
  </>;
}

// ---------- F03: the new course ----------
export function CourseTitle() {
  const t = useT(), ev = useEv(), ring = mv(t, 0.2, 1.2), k = ent(t, ev('course'), 0.6), k2 = ent(t, ev('course') + 0.5, 0.6);
  return <>
    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 42%, rgba(232,201,106,0.12), rgba(0,0,0,0) 58%)', opacity: ent(t, 0.1, 0.8) }} />
    <svg width={1920} height={1080} style={svgFull}>
      <circle cx={960} cy={330} r={110} fill="rgba(22,27,34,0.8)" stroke={C.gold} strokeWidth={4} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ring} transform="rotate(-90 960 330)" />
      <line x1={960 - 460 * ring} x2={960 + 460 * ring} y1={668} y2={668} stroke={C.gold} strokeOpacity={0.45} strokeWidth={2} />
    </svg>
    <Icon name="globe" size={130} color={C.gold} at={0.35} sw={2.4} x={960} y={330} />
    <Chip text="دورهٔ تازهٔ آکادمی" at={0.5} x={960} y={500} color={C.blue} size={34} />
    <div style={{ position: 'absolute', left: 0, right: 0, top: 545, textAlign: 'center', fontFamily: FA, fontWeight: 900, fontSize: 104, color: C.gold, opacity: k, transform: `translateY(${(1 - k) * 22}px)`, direction: 'rtl', textShadow: '0 0 50px rgba(232,201,106,0.3)' }}>تحلیل فاندامنتال</div>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 700, ...center, gap: 12, opacity: k2, direction: 'rtl' }}>
      <div style={{ padding: '6px 24px 10px', borderRadius: 999, border: `2px solid ${C.gold}`, color: C.gold, fontFamily: FA, fontWeight: 800, fontSize: 32, marginLeft: 14 }}>درس ۱ از ۱۲</div>
      {Array.from({ length: 12 }, (_, i) => <div key={i} style={{ width: i === 0 ? 40 : 13, height: 13, borderRadius: 7, background: i === 0 ? C.gold : 'rgba(237,230,214,0.2)', opacity: ent(t, ev('course') + 0.6 + i * 0.05, 0.3) }} />)}
    </div>
  </>;
}

// ---------- F05: what is behind the big moves ----------
const BEH = { n: 22, seed: 8, vol: 0.6, way: [[0, 100], [5, 104], [9, 101.5], [14, 107], [17, 105], [21, 109]] };
export function Behind() {
  const t = useT(), ev = useEv(), cs = React.useMemo(() => makeCandles(BEH), []), lift = mv(t, ev('lift'), 1.0), g = ent(t, ev('lift') + 0.3, 0.6), big = ent(t, ev('big'), 0.6);
  const ic = [['bank', 'بانک مرکزی', 560, 430], ['percent', 'نرخ بهره', 780, 690], ['people', 'بازار کار', 1140, 690], ['globe', 'سیاست و اقتصاد', 1360, 430]];
  return <>
    <svg width={1920} height={1080} style={{ ...svgFull, opacity: g }}>
      <Gear cx={960} cy={540} r={110} n={12} rot={t * 14} col={C.gold} op={0.55} /><Gear cx={1110} cy={420} r={62} n={9} rot={-t * 24} col={C.blue} op={0.5} /><Gear cx={820} cy={430} r={50} n={8} rot={-t * 28} col={C.blue} op={0.45} />
    </svg>
    {ic.map(([n, l, x, y], j) => { const a = ev('lift') + 0.5 + j * 0.18, q = ent(t, a, 0.5);
      return <div key={j} style={{ position: 'absolute', left: x - 110, top: y - 80, width: 220, ...center, flexDirection: 'column', gap: 8, opacity: q, transform: `translateY(${(1 - q) * 18}px)` }}>
        {n === 'people' || n === 'globe' ? <Icon name={n} size={80} color={C.blue} at={a} /> : <Glyph name={n} size={80} color={C.blue} at={a} />}
        <div style={{ fontFamily: FA, fontWeight: 800, fontSize: 28, color: C.ink, whiteSpace: 'nowrap', direction: 'rtl' }}>{l}</div></div>; })}
    <div style={{ position: 'absolute', left: 460, top: 260, width: 1000, height: 520, ...panel(), transform: `translateY(${-330 * lift}px) scale(${1 - 0.45 * lift})`, opacity: 1 - 0.72 * lift, transformOrigin: '50% 0%' }}>
      <svg width={1000} height={520}><Candles cs={cs} X={i => 70 + i * 40} Y={p => 60 + (111 - p) / 12 * 400} vis={21 * clamp(t / 1.2)} w={22} /></svg>
    </div>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 820, ...center, gap: 18, opacity: big, transform: `translateY(${(1 - big) * 16}px)`, direction: 'rtl' }}>
      <span style={{ fontFamily: FA, fontWeight: 900, fontSize: 60, color: C.gold }}>پشت حرکت‌های بزرگ چیست؟</span></div>
  </>;
}

// ---------- F07: the two definitions ----------
const DEF = { n: 16, seed: 14, vol: 0.6, way: [[0, 100], [4, 104], [7, 102], [11, 106], [15, 104.5]] };
export function Define2() {
  const t = useT(), ev = useEv(), cs = React.useMemo(() => makeCandles(DEF), []), a = ev('tech'), b = ev('fund'), mg = mv(t, a + 0.4, 3.2), push = mv(t, b + 0.6, 1.4);
  const mx = 1650 - 540 * mg, my = 520 - 90 * Math.sin(mg * 3.2);
  return <>
    <Headline text="اول، تعریف" at={0.1} y={124} size={44} />
    <Panel at={a} x={990} y={230} w={770} h={600} edge={C.blue + '88'}>
      <div style={{ position: 'absolute', right: 30, top: 22, fontFamily: FA, fontWeight: 900, fontSize: 46, color: C.blue }}>تکنیکال</div>
      <svg width={770} height={600} style={svgFull}><Candles cs={cs} X={i => 80 + i * 40} Y={p => 150 + (107.5 - p) / 9 * 330} vis={15 * clamp((t - a) / 1.0)} w={22} /></svg>
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 26, textAlign: 'center', fontFamily: FA, fontWeight: 800, fontSize: 34, color: C.ink, direction: 'rtl', opacity: ent(t, a + 0.6, 0.5) }}>خواندن رفتار قیمت</div>
    </Panel>
    <svg width={1920} height={1080} style={{ ...svgFull, opacity: ent(t, a + 0.3, 0.4) * (1 - 0.6 * mv(t, b, 0.5)) }}>
      <circle cx={mx} cy={my} r={58} fill="rgba(237,230,214,0.1)" stroke={C.ink} strokeWidth={5} /><line x1={mx + 41} y1={my + 41} x2={mx + 88} y2={my + 88} stroke={C.ink} strokeWidth={11} strokeLinecap="round" />
    </svg>
    <Panel at={b} x={160} y={230} w={770} h={600} edge={C.gold + '99'}>
      <div style={{ position: 'absolute', right: 30, top: 22, fontFamily: FA, fontWeight: 900, fontSize: 46, color: C.gold }}>فاندامنتال</div>
      <svg width={770} height={600} style={svgFull}>
        <Gear cx={250} cy={330} r={70} n={10} rot={t * 20} col={C.gold} op={0.55 * ent(t, b + 0.2, 0.5)} /><Gear cx={360} cy={250} r={40} n={8} rot={-t * 34} col={C.blue} op={0.5 * ent(t, b + 0.3, 0.5)} />
        <path d={`M430,${430 - 0 * push} C500,${420 - 60 * push} 560,${360 - 120 * push} 640,${300 - 150 * push}`} fill="none" stroke={C.green} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - push} />
        <path d={`M640,${300 - 150 * push} l-30,4 l22,24 Z`} fill={C.green} opacity={push} />
      </svg>
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 26, textAlign: 'center', fontFamily: FA, fontWeight: 800, fontSize: 34, color: C.ink, direction: 'rtl', opacity: ent(t, b + 0.6, 0.5) }}>شناختن دلیل حرکت قیمت</div>
    </Panel>
  </>;
}

// ---------- F08: the reasons that move the price ----------
export function Drivers() {
  const t = useT(), ev = useEv(), cx = 960, cy = 520;
  const N = [['percent', 'نرخ بهره', 1520, 330, 'd1'], ['cart', 'تورم', 1560, 700, 'd2'], ['people', 'بازار کار', 960, 820, 'd3'], ['bank', 'بانک مرکزی', 360, 700, 'd4'], ['globe', 'اتفاق‌های بزرگ', 400, 330, 'd5']];
  const lit = N.filter(n => t >= ev(n[4])).length;
  return <>
    <Headline text="چه چیزی قیمت را حرکت می‌دهد؟" at={0.1} y={124} size={42} />
    <svg width={1920} height={1080} style={svgFull}>
      <Gear cx={cx} cy={cy} r={150} n={14} rot={t * 10} col={C.blue} op={0.18} />
      {N.map(([, , x, y, k], j) => { const q = mv(t, ev(k) + 0.2, 0.6); return <g key={j}><line x1={x} y1={y} x2={x + (cx - x) * q} y2={y + (cy - y) * q} stroke={C.gold} strokeWidth={3} strokeDasharray="10 8" opacity={0.85} />
        {q > 0.98 && <circle cx={cx + (x - cx) * 0.36} cy={cy + (y - cy) * 0.36} r={6} fill={C.gold} />}</g>; })}
      <circle cx={cx} cy={cy} r={112} fill="rgba(22,27,34,0.96)" stroke={C.gold} strokeWidth={4} style={{ filter: `drop-shadow(0 0 ${8 + 4 * lit}px rgba(232,201,106,0.45))` }} />
      <polyline points={Array.from({ length: 12 }, (_, i) => `${cx - 66 + i * 12},${cy + 30 - i * 4 - 14 * Math.sin(i * 1.3 + t * (lit ? 1.6 : 0.4)) * (0.4 + 0.12 * lit)}`).join(' ')} fill="none" stroke={C.green} strokeWidth={4} strokeLinejoin="round" />
    </svg>
    <Txt at={0.2} x={cx} y={cy - 52} size={32} color={C.gold} weight={900}>قیمت</Txt>
    {N.map(([ic, l, x, y, k], j) => { const q = ent(t, ev(k), 0.5);
      return <div key={j} style={{ position: 'absolute', left: x - 130, top: y - 62, width: 260, height: 124, ...panel(q > 0 && t < ev(k) + 1.2 ? C.gold : 'rgba(237,230,214,0.3)'), borderRadius: 20, opacity: q, transform: `translateY(${(1 - q) * 18}px)`,
        display: 'flex', alignItems: 'center', gap: 14, padding: '0 20px', direction: 'rtl' }}>
        {ic === 'people' || ic === 'globe' ? <Icon name={ic} size={62} color={C.gold} at={ev(k)} /> : <Glyph name={ic} size={62} color={C.gold} at={ev(k)} />}
        <div style={{ fontFamily: FA, fontWeight: 800, fontSize: 32, color: C.ink, whiteSpace: 'nowrap' }}>{l}</div></div>; })}
  </>;
}

// ---------- F09: the bakery and the flour sack ----------
export function Bakery() {
  const t = useT(), ev = useEv(), nw = ent(t, ev('news'), 0.6), x2 = ent(t, ev('x2'), 0.45), sk = ent(t, ev('sack'), 0.5), cr = ev('crowd');
  const people = Array.from({ length: 9 }, (_, i) => { const a = cr + 0.15 + i * 0.32, q = mv(t, a, 1.3), side = i % 2 ? 1 : -1, x0 = side > 0 ? 2000 : 700, x1 = 1440 - i * 64;
    return { x: lerp(x0, x1, q), q: ent(t, a, 0.3), bob: q < 1 ? Math.abs(Math.sin((t - a) * 9)) * 6 : 0, col: [C.blue, C.purple, '#7FA7C9', C.blue, '#9C8BE0'][i % 5] }; });
  return <>
    <Headline text="یک مثال ساده" at={0.1} y={124} size={44} />
    <svg width={1920} height={1080} style={svgFull}>
      <line x1={140} x2={1780} y1={850} y2={850} stroke="rgba(237,230,214,0.18)" strokeWidth={3} />
      {/* the bakery */}
      <rect x={900} y={360} width={700} height={490} rx={10} fill="#161B22" stroke="rgba(237,230,214,0.3)" strokeWidth={2} />
      {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${900 + i * 70},330 h70 v42 a35 22 0 0 1 -70 0 Z`} fill={i % 2 ? C.gold : '#1B3A5E'} opacity={0.95} />)}
      <rect x={890} y={318} width={720} height={16} rx={4} fill="#0B1A2E" />
      <rect x={950} y={440} width={330} height={220} rx={8} fill="rgba(237,230,214,0.08)" stroke="rgba(237,230,214,0.25)" strokeWidth={3} />
      {[[1010, 600], [1100, 600], [1190, 600], [1055, 545], [1145, 545]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={42} ry={22} fill="#D9A45B" stroke="#B37E3A" strokeWidth={2} />)}
      <rect x={1340} y={470} width={190} height={380} rx={6} fill="#0B1A2E" stroke="rgba(237,230,214,0.25)" strokeWidth={3} /><circle cx={1360} cy={670} r={7} fill={C.gold} />
      {/* the flour sack */}
      <path d="M330,850 C300,760 310,640 360,580 L350,540 C400,520 500,520 550,540 L540,580 C590,640 600,760 570,850 Z" fill="#E9DFC6" stroke="#BFAE86" strokeWidth={4} />
      <path d="M350,545 C400,560 500,560 550,545" fill="none" stroke="#BFAE86" strokeWidth={4} />
      <line x1={560} y1={600} x2={640} y2={640} stroke={C.ink} strokeOpacity={0.5} strokeWidth={2} />
      {people.map((p, i) => <Person key={i} x={p.x} y={850 - p.bob} s={0.95} col={p.col} op={p.q * 0.95} />)}
    </svg>
    <div style={{ position: 'absolute', left: 1000, top: 236, width: 500, textAlign: 'center', fontFamily: FA, fontWeight: 900, fontSize: 52, color: C.gold, opacity: ent(t, 0.3, 0.5) }}>نانوایی</div>
    <div style={{ position: 'absolute', left: 450, top: 730, transform: 'translate(-50%,-50%)', fontFamily: FA, fontWeight: 900, fontSize: 64, color: '#6B5A36', opacity: ent(t, 0.4, 0.5) }}>آرد</div>
    <div style={{ position: 'absolute', left: 600, top: 618, padding: '6px 18px 10px', borderRadius: 10, background: C.ink, color: '#1b1203', fontFamily: FA, fontWeight: 900, fontSize: 34, opacity: ent(t, 0.6, 0.5), direction: 'rtl' }}>
      {fa(100)} <span style={{ fontSize: 22, fontWeight: 700 }}>قیمت امروز</span></div>
    <Chip text="×۲ به‌زودی" at={ev('x2')} x={690} y={560} color={C.red} size={32} solid style={{ transform: `translate(-50%,-50%) scale(${0.9 + 0.1 * x2})` }} />
    <div style={{ position: 'absolute', left: 170, top: 230, width: 660, height: 130, ...panel(C.red + 'AA'), borderRadius: 18, opacity: nw, transform: `translateX(${(1 - nw) * -60}px)`, display: 'flex', alignItems: 'center', gap: 18, padding: '0 24px', direction: 'rtl' }}>
      <div style={{ padding: '4px 14px 8px', borderRadius: 10, background: '#C9404D', color: '#fff', fontFamily: FA, fontWeight: 900, fontSize: 26 }}>خبر</div>
      <div style={{ fontFamily: FA, fontWeight: 800, fontSize: 32, color: C.ink, whiteSpace: 'nowrap' }}>قیمت آرد دو برابر می‌شود</div></div>
    <div style={{ position: 'absolute', left: 450, top: 440, transform: 'translate(-50%,-50%)', display: 'flex', alignItems: 'center', gap: 10, opacity: sk, direction: 'rtl' }}>
      <span style={{ fontFamily: FA, fontWeight: 800, fontSize: 30, color: C.green }}>هنوز گران نشده</span></div>
    <Chip text="تقاضا بالا رفت" at={cr + 1.8} x={1250} y={410} color={C.gold} size={30} />
  </>;
}

// ---------- F11: millions of traders change their minds in seconds ----------
export function Traders() {
  const t = useT(), ev = useEv(), cols = 13, rows = 4, f = ev('flip'), sw = clamp((t - ev('sec')) / 3);
  const news = [['دلار', 'c1'], ['نرخ بهره', 'c2'], ['تورم', 'c3']];
  return <>
    <Headline text="بازارهای مالی هم همین‌طورند" at={ev('same')} y={124} size={42} />
    <div style={{ position: 'absolute', left: 0, right: 0, top: 216, ...center, gap: 22, direction: 'rtl' }}>
      {news.map(([l, k], j) => { const q = ent(t, ev(k), 0.45); return <div key={j} style={{ opacity: q, transform: `translateY(${(1 - q) * -18}px)`, display: 'flex', alignItems: 'center', gap: 10, padding: '8px 24px 12px', borderRadius: 14,
        background: 'rgba(13,17,23,0.85)', border: `2px solid ${C.red}AA` }}><span style={{ padding: '2px 10px 5px', borderRadius: 8, background: '#C9404D', color: '#fff', fontFamily: FA, fontWeight: 900, fontSize: 22 }}>خبر</span>
        <span style={{ fontFamily: FA, fontWeight: 800, fontSize: 32, color: C.ink }}>{l}</span></div>; })}
    </div>
    <svg width={1920} height={1080} style={svgFull}>
      {Array.from({ length: rows * cols }, (_, n) => { const r = Math.floor(n / cols), c = n % cols, x = 1700 - c * 118 - 100, y = 330 + r * 118, a = 0.2 + (c + r) * 0.04, q = ent(t, a, 0.4);
        const fl = mv(t, f + 0.15 + c * 0.07 + r * 0.03, 0.35), col = fl > 0.5 ? C.red : C.green, rs = seeded(n * 31 + 7), pts = Array.from({ length: 6 }, (_, i) => [x + 14 + i * 14, y + 50 - i * 5 * (1 - 2 * fl) - rs() * 8 - (fl > 0.5 ? 20 : 0)]);
        return <g key={n} opacity={q}><rect x={x} y={y} width={100} height={78} rx={10} fill="rgba(22,27,34,0.95)" stroke={fl > 0.5 ? C.red + '88' : 'rgba(237,230,214,0.3)'} strokeWidth={2} />
          <polyline points={pts.map(p => p.join(',')).join(' ')} fill="none" stroke={col} strokeWidth={3.5} strokeLinejoin="round" /></g>; })}
    </svg>
    <Chip text="میلیون‌ها معامله‌گر" at={f} x={740} y={840} color={C.blue} size={32} />
    <div style={{ position: 'absolute', left: 1230, top: 840, transform: 'translate(-50%,-50%)', display: 'flex', alignItems: 'center', gap: 14, opacity: ent(t, ev('sec'), 0.45), direction: 'rtl' }}>
      <Glyph name="stopwatch" size={64} color={C.gold} at={ev('sec')} /><span style={{ fontFamily: FA, fontWeight: 900, fontSize: 38, color: C.gold }}>{`${fa(Math.min(3, Math.floor(sw * 3) + 1))} ثانیه`}</span></div>
  </>;
}

// ---------- F14-F15: the dollar ties gold and the Dow with strings ----------
function stringPts(x0, y0, x1, y1, bow, wave, front) {
  const pts = [];
  for (let i = 0; i <= 40; i++) { const s = i / 40, mx = lerp(x0, x1, s), my = lerp(y0, y1, s) + bow * Math.sin(Math.PI * s), w = wave * Math.exp(-((s - front) ** 2) / 0.012) * Math.sin(s * 40);
    const nx = -(y1 - y0), ny = x1 - x0, L = Math.hypot(nx, ny); pts.push(`${(mx + nx / L * w).toFixed(1)},${(my + ny / L * w).toFixed(1)}`); }
  return pts.join(' ');
}
export function DollarStrings({ shot }) {
  const t = useT(), ev = useEv(), pulse = shot.mode === 'pulse', has = k => !pulse || false;
  const tieA = pulse ? -9 : ev('tie'), goldA = pulse ? -9 : ev('gold'), dowA = pulse ? -9 : ev('dow'), n30 = pulse ? -9 : ev('n30');
  const tie = mv(t, tieA, 1.0), sway = 10 * Math.sin(t * 1.3);
  const nk = pulse ? mv(t, ev('news'), 0.6) : 0, front = pulse ? clamp((t - ev('news') - 0.5) / 0.9) * 1.2 - 0.1 : -1, wave = pulse && front > -0.05 && front < 1.15 ? 16 : 0;
  const hit = pulse ? mv(t, ev('hit'), 0.7) : 0, glow = pulse ? Math.exp(-((t - ev('news') - 0.55) ** 2) / 0.08) : 0;
  const rs = seeded(77), bld = Array.from({ length: 30 }, () => 60 + rs() * 130);
  return <>
    {!pulse && <Chip text="دلیل اول" at={0.1} x={960} y={150} color={C.blue} size={32} solid />}
    {pulse && <Headline text="هر خبر اقتصاد آمریکا" at={0.1} y={124} size={42} />}
    <svg width={1920} height={1080} style={svgFull}>
      <polyline points={stringPts(890, 400, 520, 630, 60 + sway, wave, front)} fill="none" stroke={C.gold} strokeWidth={3} pathLength={1} style={{ strokeDasharray: `${tie} 1` }} opacity={0.9} />
      <polyline points={stringPts(1030, 400, 1400, 630, 60 - sway, wave, front)} fill="none" stroke={C.gold} strokeWidth={3} pathLength={1} style={{ strokeDasharray: `${tie} 1` }} opacity={0.9} />
      {/* the gold bar */}
      <g opacity={ent(t, goldA - 0.3, 0.5)} transform={`translate(520,${700 - 14 * hit * Math.sin(t * 30) * (1 - hit)})`}>
        <path d="M-150,40 L-110,-40 H110 L150,40 Z" fill="url(#gbar)" stroke="#B8902F" strokeWidth={3} />
        <defs><linearGradient id="gbar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F6DE95" /><stop offset="1" stopColor="#C99A33" /></linearGradient></defs>
        <text x={0} y={14} textAnchor="middle" fontFamily={NUM} fontWeight={700} fontSize={30} fill="#7A5A16">XAU</text>
      </g>
      {/* the Dow: 30 companies */}
      {bld.map((h, i) => { const q = ent(t, (n30 > 0 ? n30 : dowA) + i * 0.035, 0.4); return <rect key={i} x={1190 + i * 14} y={760 - h * q} width={11} height={h * q} rx={2} fill={i % 3 ? '#2B5684' : C.blue} opacity={0.9} />; })}
      {/* the dollar */}
      <circle cx={960} cy={330} r={112} fill="rgba(22,27,34,0.96)" stroke={C.gold} strokeWidth={5} style={{ filter: `drop-shadow(0 0 ${10 + 30 * glow}px rgba(232,201,106,${0.35 + 0.5 * glow}))` }} />
      <text x={960} y={368} textAnchor="middle" fontFamily={NUM} fontWeight={800} fontSize={120} fill={C.gold}>$</text>
      {pulse && [[520, 560, 1], [1400, 600, -1]].map(([x, y, d], j) => { const pts = Array.from({ length: 14 }, (_, i) => `${x - 90 + i * 14},${y - (i > 9 ? d * 60 * hit * (i - 9) / 4 : Math.sin(i * 1.7) * 6)}`).join(' ');
        return <polyline key={j} points={pts} fill="none" stroke={d > 0 ? C.green : C.red} strokeWidth={4} opacity={ent(t, ev('hit') - 0.6, 0.4)} />; })}
    </svg>
    <Txt at={goldA} x={520} y={790} size={36} color={C.gold} weight={900}>طلا</Txt>
    <Chip text="قیمت‌گذاری با دلار" at={goldA + 0.6} x={520} y={850} color={C.gold} size={26} />
    <Txt at={dowA} x={1400} y={800} size={36} color={C.blue} weight={900}>داو جونز</Txt>
    <Chip text={`${fa(30)} شرکت بزرگ آمریکایی`} at={n30 > 0 ? n30 + 0.4 : dowA + 0.6} x={1400} y={855} color={C.blue} size={26} />
    {!pulse && <Chip text="هر دو به دلار وصل‌اند" at={tieA + 0.5} x={960} y={500} color={C.gold} size={30} />}
    {pulse && <div style={{ position: 'absolute', left: 960, top: lerp(-120, 180, nk), transform: 'translate(-50%,-50%)', opacity: nk * (1 - mv(t, ev('news') + 0.9, 0.4)), padding: '8px 22px 12px', borderRadius: 14,
      background: 'rgba(13,17,23,0.9)', border: `2px solid ${C.red}`, display: 'flex', gap: 10, alignItems: 'center', direction: 'rtl' }}>
      <span style={{ padding: '2px 10px 5px', borderRadius: 8, background: '#C9404D', color: '#fff', fontFamily: FA, fontWeight: 900, fontSize: 22 }}>خبر</span>
      <span style={{ fontFamily: FA, fontWeight: 800, fontSize: 28, color: C.ink }}>اقتصاد آمریکا</span></div>}
    {pulse && <Chip text="مستقیم روی هر دو نماد" at={ev('hit') + 0.3} x={960} y={520} color={C.red} size={32} />}
  </>;
}

// ---------- F16: the news comes in the New York session ----------
export function SessionBar() {
  const t = useT(), ev = useEv(), x0 = 230, x1 = 1690, X = h => x0 + (x1 - x0) * h / 24, d = mv(t, 0.1, 1.0);
  const S = [['آسیا', 2, 11, 260, '#7FA7C9'], ['لندن', 10, 19, 360, C.purple], ['نیویورک', 15.5, 24, 460, C.gold]];
  const ny = ent(t, ev('ny'), 0.5), ours = ent(t, ev('ours'), 0.5);
  return <>
    <Headline text="خبرها در سشن نیویورک" at={0.1} y={124} size={44} />
    <svg width={1920} height={1080} style={svgFull}>
      <line x1={x0} x2={x0 + (x1 - x0) * d} y1={640} y2={640} stroke="rgba(237,230,214,0.35)" strokeWidth={3} />
      {Array.from({ length: 25 }, (_, h) => <line key={h} x1={X(h)} x2={X(h)} y1={632} y2={h % 6 ? 644 : 652} stroke="rgba(237,230,214,0.35)" strokeWidth={2} opacity={d} />)}
      {S.map(([, a, b, y, col], j) => { const q = mv(t, 0.4 + j * 0.25, 0.7), on = j === 2 ? ny : 0;
        return <rect key={j} x={X(a)} y={y} width={(X(b) - X(a)) * q} height={66} rx={14} fill={col} fillOpacity={0.14 + 0.2 * on} stroke={col} strokeWidth={2 + 2 * on} opacity={j < 2 ? 1 - 0.5 * ny : 1} />; })}
      {[16.5, 16.5, 18, 22].map((h, i) => { const q = ent(t, ev('ny') + 0.4 + i * 0.25, 0.45); return <g key={i} opacity={q} transform={`translate(${X(h) + (i === 1 ? 26 : 0)},${560 - (1 - q) * 30})`}>
        <line x1={0} y1={0} x2={0} y2={70} stroke={C.red} strokeWidth={3} /><path d="M0,0 h30 l-8,10 l8,10 h-30 Z" fill={C.red} /></g>; })}
      {ours > 0 && <path d={`M${X(15.5)},${440 - 10 * ours} v-22 H${X(24)} v22`} fill="none" stroke={C.gold} strokeWidth={4} opacity={ours} />}
    </svg>
    {S.map(([l, a, b, y, col], j) => <Txt key={j} at={0.5 + j * 0.25} x={(X(a) + X(b)) / 2} y={y + 32} size={32} color={j === 2 ? C.ink : col} weight={800}>{l}</Txt>)}
    {[0, 6, 12, 18, 24].map(h => <div key={h} style={{ position: 'absolute', left: X(h), top: 680, transform: 'translateX(-50%)', fontFamily: NUM, fontWeight: 600, fontSize: 24, color: C.mute, opacity: d }}>{`${String(h).padStart(2, '0')}:00`}</div>)}
    <Txt at={0.6} x={960} y={760} size={26} color={C.mute} weight={600}>ساعت به وقت مکه · زمستان · نمای ساده</Txt>
    <Chip text="ساعت ترید ما" at={ev('ours')} x={(X(15.5) + X(24)) / 2} y={380} color={C.gold} size={32} solid />
    <Chip text="خبرهای مهم آمریکا" at={ev('ny') + 0.6} x={X(13)} y={545} color={C.red} size={26} anchor="right" />
  </>;
}

// ---------- F17: 8:30 in New York = Mecca, Tehran, Kabul ----------
function Analog({ cx, cy, r, mins, col = C.gold, op = 1 }) {
  const h = (mins / 60) % 12, m = mins % 60;
  return <g opacity={op}>
    <circle cx={cx} cy={cy} r={r} fill="rgba(22,27,34,0.96)" stroke={col} strokeWidth={4} />
    {Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return <line key={i} x1={cx + Math.sin(a) * (r - 10)} y1={cy - Math.cos(a) * (r - 10)} x2={cx + Math.sin(a) * (r - (i % 3 ? 20 : 30))} y2={cy - Math.cos(a) * (r - (i % 3 ? 20 : 30))} stroke={C.ink} strokeOpacity={0.5} strokeWidth={3} />; })}
    <line x1={cx} y1={cy} x2={cx + Math.sin(h * Math.PI / 6) * r * 0.5} y2={cy - Math.cos(h * Math.PI / 6) * r * 0.5} stroke={C.ink} strokeWidth={8} strokeLinecap="round" />
    <line x1={cx} y1={cy} x2={cx + Math.sin(m * Math.PI / 30) * r * 0.78} y2={cy - Math.cos(m * Math.PI / 30) * r * 0.78} stroke={col} strokeWidth={5} strokeLinecap="round" />
    <circle cx={cx} cy={cy} r={9} fill={col} />
  </g>;
}
export function Clocks3() {
  const t = useT(), ev = useEv(), sum = mv(t, ev('sum'), 1.4), sOn = sum > 0.5;
  const C3 = [['مکه', 16 * 60 + 30, 'c1', 1460], ['تهران', 17 * 60, 'c2', 960], ['کابل', 18 * 60, 'c3', 460]];
  const hm = m => `${fa(Math.floor(m / 60))}:${fa(String(m % 60).padStart(2, '0'))}`;
  return <>
    <div style={{ position: 'absolute', left: 960, top: 190, transform: 'translate(-50%,-50%)', display: 'flex', alignItems: 'center', gap: 16, opacity: ent(t, ev('ny'), 0.5), direction: 'rtl' }}>
      <span style={{ fontFamily: FA, fontWeight: 900, fontSize: 44, color: C.ink }}>نیویورک</span>
      <span style={{ fontFamily: NUM, fontWeight: 700, fontSize: 52, color: C.gold }}>{sOn ? '8:30' : '8:30'}</span>
      <span style={{ fontFamily: FA, fontWeight: 700, fontSize: 32, color: C.mute }}>صبح</span></div>
    <Chip text={sOn ? 'تابستان' : 'زمستان'} at={ev('w')} x={960} y={270} color={sOn ? C.gold : C.blue} size={30} />
    <svg width={1920} height={1080} style={svgFull}>
      {C3.map(([, m, k, x], j) => <Analog key={j} cx={x} cy={520} r={150} mins={m - 60 * sum} op={ent(t, ev(k) - 0.3, 0.5)} col={sOn ? C.gold : C.blue} />)}
    </svg>
    {C3.map(([city, m, k, x], j) => { const q = ent(t, ev(k), 0.5); return <div key={j} style={{ position: 'absolute', left: x - 170, top: 700, width: 340, textAlign: 'center', opacity: q, transform: `translateY(${(1 - q) * 14}px)` }}>
      <div style={{ fontFamily: FA, fontWeight: 900, fontSize: 44, color: C.ink }}>{city}</div>
      <div style={{ fontFamily: FA, fontWeight: 900, fontSize: 48, color: sOn ? C.gold : C.blue, direction: 'ltr' }}>{hm(m - (sOn ? 60 : 0))}</div></div>; })}
    <Chip text="همه یک ساعت زودتر" at={ev('sum') + 0.5} x={960} y={880} color={C.gold} size={30} solid />
  </>;
}

// ---------- F19: the spread opens, the price jumps, the stop fills worse ----------
export function Spread() {
  const t = useT(), ev = useEv(), Y = p => 250 + (110 - p) / 14 * 600, sp = mv(t, ev('spread'), 0.9), jp = mv(t, ev('jump'), 0.9), sl = ent(t, ev('sl'), 0.5), wr = ent(t, ev('worse'), 0.5);
  const pre = Array.from({ length: 35 }, (_, i) => [230 + i * 20, 105.2 + 0.5 * Math.sin(i * 0.8) + 0.25 * Math.sin(i * 2.3)]);
  const d0 = mv(t, 0.1, 1.4), nPre = Math.floor(35 * d0);
  const midX = 930, gapA = 105.3, bidS = gapA - 0.3 - 1.8 * sp, askS = gapA + 0.3 + 1.6 * sp;
  const post = Array.from({ length: 21 }, (_, i) => [1100 + i * 20, 98.9 + 0.5 * Math.sin(i * 0.9) - 0.2 * i / 20]).slice(0, Math.floor(21 * jp));
  const line = (pts, off) => pts.map(([x, p]) => `${x},${Y(p + off)}`).join(' ');
  return <>
    <Headline text="لحظهٔ انتشار خبر" at={0.1} y={124} size={44} />
    <div style={{ position: 'absolute', left: 150, top: 200, width: 1620, height: 680, ...panel(), borderRadius: 22 }} />
    <svg width={1920} height={1080} style={svgFull}>
      <line x1={180} x2={1560} y1={Y(102.5)} y2={Y(102.5)} stroke={C.red} strokeWidth={3} strokeDasharray="12 8" opacity={ent(t, 0.4, 0.5)} />
      <polyline points={line(pre.slice(0, nPre), 0.3)} fill="none" stroke={C.gold} strokeWidth={3.5} />
      <polyline points={line(pre.slice(0, nPre), -0.3)} fill="none" stroke={C.blue} strokeWidth={3.5} />
      {sp > 0 && <><polygon points={`${midX},${Y(gapA + 0.3)} ${midX + 160 * sp},${Y(askS)} ${midX + 160 * sp},${Y(bidS)} ${midX},${Y(gapA - 0.3)}`} fill={C.red} fillOpacity={0.15} />
        <line x1={midX} y1={Y(gapA + 0.3)} x2={midX + 160 * sp} y2={Y(askS)} stroke={C.gold} strokeWidth={3.5} /><line x1={midX} y1={Y(gapA - 0.3)} x2={midX + 160 * sp} y2={Y(bidS)} stroke={C.blue} strokeWidth={3.5} /></>}
      {jp > 0 && <><line x1={midX + 160} x2={1100} y1={Y(bidS)} y2={Y(98.9)} stroke={C.ink} strokeOpacity={0.35} strokeWidth={2} strokeDasharray="4 8" />
        <polyline points={line(post, 1.2)} fill="none" stroke={C.gold} strokeWidth={3.5} /><polyline points={line(post, -0.2)} fill="none" stroke={C.blue} strokeWidth={3.5} /></>}
      {sl > 0 && <g opacity={sl}><circle cx={1100} cy={Y(98.7)} r={13} fill={C.red} /><circle cx={1100} cy={Y(98.7)} r={22} fill="none" stroke={C.red} strokeWidth={2} /></g>}
      {wr > 0 && <g opacity={wr}><line x1={1180} x2={1180} y1={Y(102.5)} y2={Y(98.7)} stroke={C.red} strokeWidth={4} /><line x1={1166} x2={1194} y1={Y(102.5)} y2={Y(102.5)} stroke={C.red} strokeWidth={4} /><line x1={1166} x2={1194} y1={Y(98.7)} y2={Y(98.7)} stroke={C.red} strokeWidth={4} /></g>}
    </svg>
    <Txt at={0.5} x={1540} y={Y(102.5) - 26} anchor="right" size={26} color={C.red}>حد ضرر تو</Txt>
    <Txt at={0.4} x={250} y={Y(106.6)} anchor="left" size={24} color={C.gold} weight={700}>قیمت خرید</Txt>
    <Txt at={0.4} x={250} y={Y(104.1)} anchor="left" size={24} color={C.blue} weight={700}>قیمت فروش</Txt>
    <Chip text="فاصلهٔ خرید و فروش بیشتر شد" at={ev('spread') + 0.4} x={1010} y={Y(109)} color={C.red} size={28} />
    <Chip text="قیمت پرید" at={ev('jump') + 0.4} x={1010} y={Y(100.6) + 10} color={C.ink} size={26} />
    <Chip text="اجرا با قیمت بدتر" at={ev('worse')} x={1410} y={Y(100.6)} color={C.red} size={30} solid />
    <Hypo x={186} y={216} />
  </>;
}

// ---------- F20: the trader who does not know when the news comes ----------
export function Defenceless() {
  const t = useT(), ev = useEv(), walk = mv(t, 0, 2.2), x = 1460 - 500 * walk, bob = walk < 1 ? Math.abs(Math.sin(t * 7)) * 8 : 0, bare = ent(t, ev('bare'), 0.5);
  return <>
    <Headline text="نمی‌داند خبر کی می‌آید" at={ev('who')} y={124} size={44} />
    <svg width={1920} height={1080} style={svgFull}>
      <ellipse cx={960} cy={735} rx={760} ry={58} fill="rgba(237,230,214,0.06)" stroke="rgba(237,230,214,0.25)" strokeWidth={2} />
      <Person x={x} y={730 - bob} s={2.4} col={C.blue} />
      <path d={`M${x - 150},500 L${x - 80},525 V585 C${x - 80},630 ${x - 110},655 ${x - 150},675 C${x - 190},655 ${x - 220},630 ${x - 220},585 V525 Z`} fill="none" stroke={C.mute} strokeWidth={3} strokeDasharray="10 8" opacity={ent(t, ev('bare') - 0.4, 0.5)} />
      {[[360, 250, 0, 700, 440], [600, 210, 0.3, 830, 380], [1480, 240, 0.6, 1090, 380], [1660, 330, 0.9, 1220, 450]].map(([sx, sy, dl, tx, ty], i) => { const a = ev('when') + dl, q = mv(t, a, 1.1);
        return <g key={i} opacity={ent(t, a, 0.3)}><line x1={sx} y1={sy} x2={lerp(sx, tx, q * 0.85)} y2={lerp(sy, ty, q * 0.85)} stroke={C.red} strokeWidth={3} strokeDasharray="8 8" />
          <rect x={lerp(sx, tx, q * 0.85) - 40} y={lerp(sy, ty, q * 0.85) - 20} width={80} height={40} rx={8} fill="#C9404D" /><text x={lerp(sx, tx, q * 0.85)} y={lerp(sy, ty, q * 0.85) + 9} textAnchor="middle" fontFamily={FA} fontWeight={900} fontSize={24} fill="#fff">خبر</text></g>; })}
    </svg>
    <Txt at={ev('bare') - 0.2} x={810} y={480} size={60} color={C.mute} weight={900}>؟</Txt>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 790, textAlign: 'center', fontFamily: FA, fontWeight: 900, fontSize: 64, color: C.red, opacity: bare, transform: `translateY(${(1 - bare) * 16}px)` }}>بی‌دفاع در میدان</div>
  </>;
}

// ---------- F21: the shield «اول برای محافظت، بعد برای فرصت» ----------
export function Shield() {
  const t = useT(), ev = useEv(), dr = mv(t, 0.15, 1.1), fl = ent(t, ev('prot'), 0.6), op = mv(t, ev('opp'), 0.8), sx = 960 + 300 * op, oq = ent(t, ev('opp') + 0.3, 0.6);
  const sh = 'M0,-190 L150,-135 V0 C150,100 80,160 0,200 C-80,160 -150,100 -150,0 V-135 Z';
  return <>
    <Headline text="یک جمله را به خاطر بسپار" at={ev('one')} y={124} size={42} />
    <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse at ${50 + 15.6 * op}% 50%, rgba(232,201,106,${0.1 + 0.08 * fl}), rgba(0,0,0,0) 45%)` }} />
    <svg width={1920} height={1080} style={svgFull}>
      <defs><linearGradient id="shg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE48A" /><stop offset="1" stopColor="#B98A2C" /></linearGradient></defs>
      <g transform={`translate(${sx},520)`}>
        <path d={sh} fill="url(#shg)" fillOpacity={0.9 * fl} stroke={C.gold} strokeWidth={8} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - dr} />
        <text x={0} y={40} textAnchor="middle" fontFamily={FA} fontWeight={900} fontSize={150} fill="#1b1203" opacity={fl}>۱</text>
      </g>
      {oq > 0 && <g opacity={oq}><line x1={sx - 190} x2={sx - 190 - 260 * oq} y1={520} y2={520} stroke={C.gold} strokeWidth={5} /><path d={`M${sx - 190 - 260 * oq - 4},520 l22,-14 v28 Z`} fill={C.gold} />
        <circle cx={560} cy={520} r={130} fill="rgba(237,230,214,0.12)" stroke={C.blue} strokeWidth={5} /></g>}
    </svg>
    {oq > 0 && <div style={{ position: 'absolute', left: 560, top: 520, transform: 'translate(-50%,-50%)', opacity: oq }}><Icon name="target" size={150} color={C.blue} at={ev('opp') + 0.3} sw={2.6} /></div>}
    <div style={{ position: 'absolute', left: sx - 200, top: 760, width: 400, textAlign: 'center', fontFamily: FA, fontWeight: 900, fontSize: 66, color: C.gold, opacity: fl }}>اول محافظت</div>
    <div style={{ position: 'absolute', left: 360, top: 760, width: 400, textAlign: 'center', fontFamily: FA, fontWeight: 900, fontSize: 66, color: C.blue, opacity: oq }}>بعد فرصت</div>
    <div style={{ position: 'absolute', left: 560, top: 330, transform: 'translate(-50%,-50%)', fontFamily: FA, fontWeight: 900, fontSize: 56, color: C.blue, opacity: oq }}>۲</div>
  </>;
}

// ---------- F23-F24: the course map, 12 stations ----------
const ST = ['فاندامنتال چیست؟', 'دلار و شاخص دلار', 'فدرال رزرو و نرخ بهره', 'تورم و گزارش CPI', 'بازار کار و NFP', 'جلسه‌ها و سخنرانی‌ها',
  'طلا، بهره و دلار', 'داو و سود شرکت‌ها', 'تقویم اقتصادی', 'قانون روز خبر', 'خبرهای غیرمنتظره', 'روال هفتگی'];
export function CourseMap({ shot }) {
  const t = useT(), ev = useEv(), half = shot.half, base = half === 1 ? 0 : 6;
  const pos = j => [1650 - j * 278, (half === 1 ? 500 : 540) + (half === 1 ? 46 : -46) * Math.sin(j * 1.25 + 0.4)];
  const at = j => (half === 1 && j === 0) ? 0.5 : ev(`s${base + j + 1}`);
  const cur = [0, 1, 2, 3, 4, 5].reduce((c, j) => (t >= at(j) ? j : c), -1);
  const P = [0, 1, 2, 3, 4, 5].map(pos), ext = half === 1 ? [[P[5][0] - 200, P[5][1] + 160]] : [[P[0][0] + 200, P[0][1] - 180]];
  const all = half === 1 ? [...P, ...ext] : [...ext, ...P];
  let d = `M${all[0][0]},${all[0][1]}`; for (let i = 1; i < all.length; i++) { const [x0, y0] = all[i - 1], [x1, y1] = all[i]; d += ` C${x0 - 110},${y0} ${x1 + 110},${y1} ${x1},${y1}`; }
  const road = mv(t, 0.1, 1.4), seg = cur < 0 ? 0 : cur, mk = cur >= 0 ? P[seg] : P[0];
  return <>
    <Headline text={half === 1 ? 'نقشهٔ دوره' : 'نقشهٔ دوره · ادامه'} at={half === 1 ? ev('m') : 0.1} y={124} size={44} />
    {half === 2 && <div style={{ position: 'absolute', right: 60, top: 196, display: 'flex', gap: 8, alignItems: 'center', direction: 'rtl', opacity: ent(t, 0.3, 0.5) }}>
      <span style={{ fontFamily: FA, fontWeight: 800, fontSize: 24, color: C.mute, marginLeft: 8 }}>ایستگاه ۱ تا ۶</span>
      {Array.from({ length: 6 }, (_, i) => <div key={i} style={{ width: 14, height: 14, borderRadius: 7, background: C.gold }} />)}</div>}
    <svg width={1920} height={1080} style={svgFull}>
      <path d={d} fill="none" stroke="rgba(237,230,214,0.12)" strokeWidth={26} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - road} />
      <path d={d} fill="none" stroke={C.gold} strokeOpacity={0.55} strokeWidth={3} strokeDasharray="14 12" opacity={road} />
      {P.map(([x, y], j) => { const q = ent(t, at(j), 0.5), on = j === cur, last = base + j === 11;
        return <g key={j}><circle cx={x} cy={y} r={on ? 50 : 42} fill={q > 0 ? (on ? C.gold : '#1B3556') : 'rgba(22,27,34,0.9)'} stroke={q > 0 ? C.gold : 'rgba(237,230,214,0.25)'} strokeWidth={4} />
          {last && q > 0 && <path d={`M${x},${y - 96} v-52 h40 l-10,13 l10,13 h-40`} fill={C.gold} stroke={C.gold} strokeWidth={4} opacity={q} />}
          <text x={x} y={y + 14} textAnchor="middle" fontFamily={FA} fontWeight={900} fontSize={on ? 40 : 34} fill={on ? '#1b1203' : q > 0 ? C.gold : C.mute}>{fa(base + j + 1)}</text></g>; })}
      {cur >= 0 && <circle cx={mk[0]} cy={mk[1] - 66} r={9} fill={C.gold} opacity={0.9} />}
    </svg>
    {P.map(([x, y], j) => { const q = ent(t, at(j), 0.5);
      return <div key={j} style={{ position: 'absolute', left: x - 130, top: y + 66, width: 260, textAlign: 'center', fontFamily: FA, fontWeight: 800, fontSize: 28, lineHeight: 1.35, color: j === cur ? C.ink : C.mute,
        opacity: 0.2 + 0.8 * q, transform: `translateY(${(1 - q) * 12}px)`, direction: 'rtl' }}>{ST[base + j]}</div>; })}
    {half === 1 && <Chip text="این درس" at={0.6} x={P[0][0]} y={P[0][1] - 92} color={C.gold} size={26} solid />}
  </>;
}

// ---------- F26: mistake 1, predicting the direction from the news ----------
const PRE = { n: 30, seed: 19, vol: 0.5, way: [[0, 100], [6, 102], [12, 104.6], [17, 107], [18, 107.3], [21, 104.2], [25, 102.4], [29, 101.6]] };
export function Predict() {
  const t = useT(), ev = useEv(), cs = React.useMemo(() => makeCandles(PRE), []), g = ev('guess'), ag = ev('against');
  const X = i => 900 + i * 27, Y = p => 280 + (109 - p) / 10.5 * 520;
  const vis = t < ag ? 17 * clamp(t / 1.4) : 17 + 12 * clamp((t - ag) / 1.6), ex = ent(t, ev('exp'), 0.6), up = mv(t, g, 0.8);
  return <>
    <Chip text="اشتباه اول" at={0.1} x={960} y={150} color={C.red} size={32} solid />
    <Panel at={0.1} x={160} y={230} w={640} h={600}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 26, textAlign: 'center', fontFamily: FA, fontWeight: 900, fontSize: 38, color: C.ink }}>پیش‌بینی دقیق جهت؟</div>
    </Panel>
    <svg width={1920} height={1080} style={svgFull}>
      <defs><radialGradient id="cb" cx="0.4" cy="0.35" r="0.7"><stop offset="0" stopColor="#8FA7C9" stopOpacity="0.55" /><stop offset="1" stopColor="#2A2F6B" stopOpacity="0.9" /></radialGradient></defs>
      <g opacity={ent(t, 0.3, 0.5)}><circle cx={480} cy={520} r={150} fill="url(#cb)" stroke={C.purple} strokeWidth={4} /><path d="M380,700 H580 L555,660 H405 Z" fill="#1B3556" stroke={C.purple} strokeWidth={3} /></g>
      <path d={`M480,${590} V${590 - 150 * up}`} stroke={C.green} strokeWidth={14} strokeLinecap="round" opacity={up} /><path d={`M440,${480} L480,${440 - 0 * up} L520,${480}`} fill="none" stroke={C.green} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" opacity={up > 0.9 ? 1 : 0} />
      <line x1={X(17.5)} x2={X(17.5)} y1={260} y2={840} stroke={C.gold} strokeWidth={2.5} strokeDasharray="10 8" opacity={ent(t, 0.8, 0.5)} />
      <rect x={X(0) - 10} y={Y(108.2)} width={X(17.5) - X(0) + 10} height={Y(99.5) - Y(108.2)} fill={C.purple} fillOpacity={0.14 * ex} stroke={C.purple} strokeOpacity={0.6 * ex} strokeWidth={2} strokeDasharray="8 6" />
      <Candles cs={cs} X={X} Y={Y} vis={vis} w={16} />
    </svg>
    <div style={{ position: 'absolute', left: 480, top: 770, transform: 'translate(-50%,-50%)', opacity: up, fontFamily: FA, fontWeight: 800, fontSize: 30, color: C.ink, direction: 'rtl', whiteSpace: 'nowrap' }}>خبر خوب ← حتماً بالا؟</div>
    <Mark kind="cross" at={ag + 0.3} x={600} y={400} size={110} />
    <Txt at={0.9} x={X(17.5)} y={240} size={26} color={C.gold}>خبر</Txt>
    <Chip text="انتظار مردم، قبل از خبر" at={ev('exp')} x={X(8)} y={Y(108.2) - 24} color={C.purple} size={26} />
    <Chip text="برخلاف انتظار" at={ag + 0.6} x={X(25)} y={Y(105.5)} color={C.red} size={26} />
    <Chip text="درس‌های بعد: دقیق‌تر" at={ev('later')} x={1330} y={870} color={C.blue} size={26} />
    <Hypo x={880} y={216} disc={false} />
  </>;
}

// ---------- F27: mistake 2, «من فقط چارت می‌خوانم» ----------
const IGN = { n: 18, seed: 23, vol: 0.6, way: [[0, 100], [5, 104], [9, 102], [13, 106], [17, 105]] };
export function Ignore() {
  const t = useT(), ev = useEv(), cs = React.useMemo(() => makeCandles(IGN), []), o = ev('only'), away = mv(t, o + 0.3, 1.0), qq = ent(t, o, 0.6);
  return <>
    <Chip text="اشتباه دوم" at={0.1} x={960} y={150} color={C.red} size={32} solid />
    <Panel at={0.15} x={980} y={240} w={720} h={480} edge={C.blue + '99'}>
      <svg width={720} height={480} style={svgFull}><Candles cs={cs} X={i => 70 + i * 34} Y={p => 90 + (107.5 - p) / 9 * 320} vis={17 * clamp(t / 1.2)} w={20} /></svg>
      <div style={{ position: 'absolute', right: 24, top: 16, fontFamily: FA, fontWeight: 900, fontSize: 32, color: C.blue }}>چارت</div>
    </Panel>
    <div style={{ position: 'absolute', left: 230, top: 280, width: 560, height: 420, ...panel(), opacity: ent(t, 0.3, 0.5) * (1 - 0.6 * away), transform: `translateX(${-80 * away}px) rotate(${-6 * away}deg)`, filter: `grayscale(${away})`, direction: 'rtl' }}>
      <div style={{ position: 'absolute', right: 24, top: 18, display: 'flex', gap: 12, alignItems: 'center' }}><Icon name="calendar" size={54} color={C.gold} at={0.4} /><span style={{ fontFamily: FA, fontWeight: 900, fontSize: 32, color: C.ink }}>تقویم اقتصادی</span></div>
      {[0, 1, 2, 3].map(i => <div key={i} style={{ position: 'absolute', right: 30, left: 30, top: 110 + i * 70, height: 50, borderRadius: 10, background: 'rgba(237,230,214,0.06)', display: 'flex', alignItems: 'center', gap: 10, padding: '0 16px' }}>
        <div style={{ width: 60, height: 12, borderRadius: 6, background: i % 2 ? C.red : C.gold, opacity: 0.7 }} /><div style={{ width: 240, height: 10, borderRadius: 5, background: 'rgba(237,230,214,0.2)' }} /></div>)}
    </div>
    <Mark kind="cross" at={o + 0.9} x={510} y={490} size={120} />
    <div style={{ position: 'absolute', left: 960, top: 820, transform: `translate(-50%,-50%) translateY(${(1 - qq) * 16}px)`, opacity: qq, padding: '14px 40px 20px', borderRadius: 24, background: 'rgba(13,17,23,0.9)', border: `2px solid ${C.red}99`,
      fontFamily: FA, fontWeight: 900, fontSize: 48, color: C.ink, whiteSpace: 'nowrap', direction: 'rtl' }}>«من فقط چارت می‌خوانم»</div>
  </>;
}

// ---------- F28: the driver on the snowy road (the «wow» moment) ----------
const FLK = (() => { const r = seeded(404); return Array.from({ length: 150 }, () => ({ x: r() * 1920, y: r() * 1080, s: 1.5 + r() * 3.5, v: 40 + r() * 90, ph: r() * 6.28, d: r() })); })();
export function SnowRoad() {
  const t = useT(), ev = useEv(), sn = mv(t, ev('snow') - 0.2, 1.4), fc = ev('fc'), dens = 0.35 + 0.65 * sn, car = ent(t, ev('driver'), 0.7), fcq = ent(t, 0.3, 0.5), off = mv(t, fc + 0.2, 0.6);
  const hz = 430, vx = 960, roadL = 260, roadR = 1660, sway = 6 * Math.sin(t * 1.7) + 26 * sn * Math.sin(t * 2.6);
  return <>
    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #050D19 0%, #0B1C33 40%, #0E2238 100%)' }} />
    <svg width={1920} height={1080} style={svgFull}>
      <path d={`M0,${hz} L220,${hz - 90} L420,${hz - 30} L640,${hz - 120} L880,${hz - 20} L1120,${hz - 110} L1380,${hz - 40} L1640,${hz - 130} L1920,${hz - 30} V${hz} Z`} fill="#13294A" />
      <path d={`M0,${hz} L220,${hz - 90} L260,${hz - 78} L300,${hz - 70}`} fill="none" stroke="#E8EEF6" strokeOpacity={0.5 * sn} strokeWidth={6} />
      <rect x={0} y={hz} width={1920} height={1080 - hz} fill={`rgba(220,232,245,${0.05 + 0.2 * sn})`} />
      <polygon points={`${vx - 24},${hz} ${vx + 24},${hz} ${roadR},1080 ${roadL},1080`} fill="#1A2638" />
      <polygon points={`${vx - 24},${hz} ${vx + 24},${hz} ${roadR},1080 ${roadL},1080`} fill={`rgba(235,242,250,${0.5 * sn})`} />
      {Array.from({ length: 8 }, (_, i) => { const z = ((i + (t * 0.9) % 1) / 8), y0 = hz + (1080 - hz) * z * z, y1 = hz + (1080 - hz) * Math.min(1, (z + 0.05) ** 2), w0 = 2 + 10 * z * z;
        return <polygon key={i} points={`${vx - w0},${y0} ${vx + w0},${y0} ${vx + w0 * 1.3},${y1} ${vx - w0 * 1.3},${y1}`} fill={C.gold} opacity={0.75 * (1 - 0.6 * sn)} />; })}
      <g transform={`translate(${960 + sway},${880 - 30 * (1 - car)}) rotate(${sway * 0.08})`} opacity={car}>
        <rect x={-190} y={-150} width={380} height={150} rx={30} fill="#22406A" stroke="#3B6597" strokeWidth={3} />
        <rect x={-150} y={-230} width={300} height={95} rx={24} fill="#1A3255" stroke="#3B6597" strokeWidth={3} /><rect x={-128} y={-215} width={256} height={64} rx={14} fill="#1b1203" />
        <rect x={-176} y={-110} width={70} height={30} rx={8} fill={C.red} style={{ filter: `drop-shadow(0 0 16px ${C.red})` }} /><rect x={106} y={-110} width={70} height={30} rx={8} fill={C.red} style={{ filter: `drop-shadow(0 0 16px ${C.red})` }} />
        <rect x={-60} y={-62} width={120} height={30} rx={6} fill="#1b1203" />
        <rect x={-180} y={-8} width={70} height={40} rx={10} fill="#1b1203" /><rect x={110} y={-8} width={70} height={40} rx={10} fill="#1b1203" />
      </g>
      {FLK.map((f, i) => { if (f.d > dens) return null; const y = (f.y + t * f.v) % 1080, x = (f.x + 30 * Math.sin(t * 0.8 + f.ph) + 1920) % 1920; return <circle key={i} cx={x} cy={y} r={f.s} fill="#EEF4FB" opacity={0.75} />; })}
      {sn > 0.3 && <g opacity={ent(t, ev('snow') + 0.4, 0.5)} transform="translate(1560,560)"><line x1={0} y1={0} x2={0} y2={170} stroke="#8EA3BC" strokeWidth={8} /><path d="M0,-80 L70,40 H-70 Z" fill={C.gold} stroke="#1b1203" strokeWidth={5} strokeLinejoin="round" />
        <text x={0} y={28} textAnchor="middle" fontFamily={NUM} fontWeight={900} fontSize={70} fill="#1b1203">!</text></g>}
    </svg>
    <div style={{ position: 'absolute', left: 150, top: 230, width: 330, height: 420, borderRadius: 40, ...panel(), opacity: fcq * (1 - 0.55 * off), filter: `grayscale(${off})`, transform: `rotate(${-4 * off}deg)`, ...center, flexDirection: 'column', gap: 10, direction: 'rtl' }}>
      <div style={{ fontFamily: FA, fontWeight: 800, fontSize: 30, color: C.mute }}>پیش‌بینی هوا</div>
      <Icon name="snow" size={130} color={C.blue} at={0.4} sw={3} />
      <div style={{ fontFamily: FA, fontWeight: 900, fontSize: 40, color: C.ink }}>برف سنگین</div>
      <div style={{ fontFamily: NUM, fontWeight: 600, fontSize: 30, color: C.mute, direction: 'ltr', unicodeBidi: 'isolate' }}>−8°</div>
    </div>
    <Mark kind="cross" at={fc + 0.3} x={460} y={260} size={90} />
    <div style={{ position: 'absolute', left: 0, right: 0, top: 150, ...center, gap: 18, direction: 'rtl', opacity: ent(t, ev('cal'), 0.5) }}>
      <span style={{ padding: '8px 26px 12px', borderRadius: 999, background: 'rgba(13,17,23,0.85)', border: `2px solid ${C.gold}`, fontFamily: FA, fontWeight: 800, fontSize: 32, color: C.gold, whiteSpace: 'nowrap' }}>چارت‌خوان بدون تقویم</span>
      <span style={{ fontFamily: FA, fontWeight: 900, fontSize: 40, color: C.ink, opacity: ent(t, ev('driver'), 0.5) }}>=</span>
      <span style={{ padding: '8px 26px 12px', borderRadius: 999, background: 'rgba(13,17,23,0.85)', border: `2px solid ${C.blue}`, fontFamily: FA, fontWeight: 800, fontSize: 32, color: C.blue, whiteSpace: 'nowrap', opacity: ent(t, ev('driver'), 0.5) }}>راننده بدون پیش‌بینی هوا</span>
    </div>
    <Chip text="جادهٔ برفی" at={ev('snow') + 0.3} x={1560} y={820} color={C.ink} size={30} />
  </>;
}

// ---------- F29: the practice, the economic calendar ----------
const CAL = [['08:30', 'USD', 3, 'تورم (CPI)', '16:30'], ['04:00', 'EUR', 2, 'تولید صنعتی آلمان', ''], ['08:30', 'USD', 3, 'مدعیان بیکاری', '16:30'],
  ['14:00', 'USD', 3, 'تصمیم نرخ بهره', '22:00'], ['02:00', 'GBP', 2, 'خرده‌فروشی بریتانیا', ''], ['08:30', 'USD', 3, 'اشتغال (NFP)', '16:30']];
export function Calendar() {
  const t = useT(), ev = useEv(), fd = ent(t, ev('find'), 0.5), tm = ent(t, ev('time'), 0.5), ct = clamp((t - ev('city')) / 1.6);
  const cols = [['ساعت نیویورک', 1610], ['ارز', 1400], ['اهمیت', 1250], ['رویداد', 1040], ['وقت شهر من', 520]];
  return <>
    <Headline text="تمرین این درس" at={0.1} y={124} size={44} />
    <Panel at={ev('open')} x={230} y={200} w={1460} h={650} edge={C.gold + '77'}>
      <div style={{ position: 'absolute', right: 30, top: 20, display: 'flex', gap: 14, alignItems: 'center', direction: 'rtl' }}><Icon name="calendar" size={50} color={C.gold} at={ev('open')} />
        <span style={{ fontFamily: FA, fontWeight: 900, fontSize: 34, color: C.ink }}>تقویم اقتصادی · این هفته</span><span style={{ fontFamily: FA, fontWeight: 600, fontSize: 22, color: C.mute }}>(مثال فرضی)</span></div>
    </Panel>
    {cols.map(([l, x], j) => <div key={j} style={{ position: 'absolute', left: x - 230, top: 290, transform: 'translateX(-50%)', fontFamily: FA, fontWeight: 800, fontSize: 24, color: j === 0 && tm > 0 ? C.gold : j === 4 ? C.gold : C.mute,
      opacity: (j === 4 ? ent(t, ev('city'), 0.5) : ent(t, ev('open') + 0.3, 0.5)), direction: 'rtl', whiteSpace: 'nowrap' }}>{l}</div>)}
    {CAL.map(([h, cur, imp, name, city], i) => { const q = ent(t, ev('open') + 0.4 + i * 0.1, 0.45), usd = cur === 'USD' && imp === 3, y = 335 + i * 82;
      return <div key={i} style={{ position: 'absolute', left: 260, top: y, width: 1400, height: 68, borderRadius: 14, opacity: q * (usd ? 1 : 1 - 0.65 * fd), background: usd && fd > 0 ? `rgba(232,201,106,${0.1 * fd})` : 'rgba(237,230,214,0.04)',
        border: `1.5px solid ${usd && fd > 0 ? `rgba(232,201,106,${0.7 * fd})` : 'rgba(237,230,214,0.08)'}` }}>
        <div style={{ position: 'absolute', left: 1610 - 260 - 230, top: 34, transform: 'translate(-50%,-50%)', fontFamily: NUM, fontWeight: 600, fontSize: 28, color: C.ink }}>{h}</div>
        <div style={{ position: 'absolute', left: 1400 - 260 - 230, top: 34, transform: 'translate(-50%,-50%)', fontFamily: NUM, fontWeight: 700, fontSize: 26, color: usd ? C.gold : C.mute }}>{cur}</div>
        <div style={{ position: 'absolute', left: 1250 - 260 - 230, top: 34, transform: 'translate(-50%,-50%)', display: 'flex', gap: 5 }}>{[0, 1, 2].map(k => <div key={k} style={{ width: 12, height: 26, borderRadius: 3, background: k < imp ? (imp === 3 ? C.red : C.gold) : 'rgba(237,230,214,0.15)' }} />)}</div>
        <div style={{ position: 'absolute', left: 1040 - 260 - 230, top: 34, transform: 'translate(-50%,-50%)', fontFamily: FA, fontWeight: 800, fontSize: 28, color: C.ink, whiteSpace: 'nowrap', direction: 'rtl' }}>{name}</div>
        {usd && <div style={{ position: 'absolute', left: 520 - 260 - 230, top: 34, transform: 'translate(-50%,-50%)', fontFamily: NUM, fontWeight: 700, fontSize: 28, color: C.gold, opacity: clamp(ct * 4 - i * 0.5) }}>{`${city} (مکه)`}</div>}
      </div>; })}
    <Chip text="فقط خبرهای مهم دلار" at={ev('find') + 0.5} x={960} y={872} color={C.gold} size={28} />
  </>;
}

// ---------- F30: how far gold moved in the 15 minutes after the news ----------
const MV = { n: 40, seed: 41, vol: 0.35, way: [[0, 101], [19, 101.4], [20, 101.2], [23, 104.5], [27, 103.6], [32, 106.4], [36, 105.8], [39, 106.1]], set: { 20: [101.3, 103.6, 100.6, 103.2] } };
export function Move15() {
  const t = useT(), ev = useEv(), cs = React.useMemo(() => makeCandles(MV), []), X = i => 230 + i * 32, Y = p => 260 + (108 - p) / 9 * 560;
  const nw = ev('news'), vis = t < nw + 0.2 ? 19 * clamp(t / 1.0) : 19 + 20 * clamp((t - nw - 0.2) / 2.2), w15 = mv(t, ev('m15'), 0.8), rl = mv(t, ev('how'), 0.8);
  return <>
    <Headline text="۱۵ دقیقه بعد از خبر" at={0.1} y={124} size={44} />
    <div style={{ position: 'absolute', left: 150, top: 200, width: 1620, height: 680, ...panel(), borderRadius: 22 }} />
    <svg width={1920} height={1080} style={svgFull}>
      <rect x={X(19.5)} y={240} width={(X(35) - X(19.5)) * w15} height={600} fill={C.blue} fillOpacity={0.1} stroke={C.blue} strokeOpacity={0.5} strokeWidth={2} strokeDasharray="8 6" />
      <line x1={X(19.5)} x2={X(19.5)} y1={235} y2={850} stroke={C.red} strokeWidth={3} opacity={ent(t, nw, 0.4)} />
      <Candles cs={cs} X={X} Y={Y} vis={vis} w={18} />
      {rl > 0 && <g><line x1={X(37.5)} x2={X(37.5)} y1={Y(101.2)} y2={Y(101.2) + (Y(106.4) - Y(101.2)) * rl} stroke={C.gold} strokeWidth={4} />
        <line x1={X(37.5) - 14} x2={X(37.5) + 14} y1={Y(101.2)} y2={Y(101.2)} stroke={C.gold} strokeWidth={4} /><line x1={X(37.5) - 14} x2={X(37.5) + 14} y1={Y(106.4)} y2={Y(106.4)} stroke={C.gold} strokeWidth={4} opacity={rl} /></g>}
    </svg>
    <Chip text="انتشار خبر" at={nw} x={X(19.5)} y={232} color={C.red} size={26} solid />
    <Chip text="۱۵ دقیقه" at={ev('m15') + 0.3} x={(X(19.5) + X(35)) / 2} y={820} color={C.blue} size={28} />
    <Chip text="چقدر حرکت کرد؟" at={ev('how') + 0.4} x={X(37.5) - 30} y={Y(103.8)} color={C.gold} size={28} anchor="right" />
    <div style={{ position: 'absolute', left: 230, top: 700, display: 'flex', gap: 14, alignItems: 'center', direction: 'rtl', opacity: ent(t, ev('cm'), 0.5), padding: '10px 24px 14px', borderRadius: 16, background: 'rgba(13,17,23,0.9)', border: `2px solid ${C.gold}88` }}>
      <Icon name="comment" size={50} color={C.gold} at={ev('cm')} /><span style={{ fontFamily: FA, fontWeight: 800, fontSize: 32, color: C.ink, whiteSpace: 'nowrap' }}>نتیجه را در کامنت بنویس</span></div>
    <Hypo x={186} y={216} />
  </>;
}

// ---------- F32: the next lesson, the US dollar and the dollar index ----------
export function NextDollar() {
  const t = useT(), ev = useEv(), lab = useShot().shot.label || 'درس بعد · درس ۲', sp = ent(t, 0.1, 0.9), u = ent(t, ev('usd'), 0.7), dx = mv(t, ev('dxy'), 1.2);
  return <>
    <Chip text={lab} at={ev('next')} x={960} y={150} color={C.blue} size={32} solid />
    <svg width={1920} height={1080} style={svgFull}>
      <defs><linearGradient id="spot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E8C96A" stopOpacity="0.32" /><stop offset="1" stopColor="#E8C96A" stopOpacity="0" /></linearGradient></defs>
      <polygon points="900,190 1020,190 1260,820 660,820" fill="url(#spot)" opacity={sp} />
      <ellipse cx={960} cy={800} rx={300} ry={44} fill="rgba(22,27,34,0.95)" stroke={C.gold} strokeOpacity={0.5} strokeWidth={3} opacity={sp} />
      <g opacity={u} transform={`translate(960,${560 + 40 * (1 - u)})`}><circle r={150} fill="rgba(22,27,34,0.97)" stroke={C.gold} strokeWidth={6} style={{ filter: 'drop-shadow(0 0 30px rgba(232,201,106,0.45))' }} />
        <text y={58} textAnchor="middle" fontFamily={NUM} fontWeight={800} fontSize={170} fill={C.gold}>$</text></g>
      <polyline points={Array.from({ length: 16 }, (_, i) => `${1300 + i * 26},${560 - 60 * Math.sin(i * 0.5) * dx - i * 3 * dx}`).join(' ')} fill="none" stroke={C.blue} strokeWidth={4} opacity={dx} />
    </svg>
    <Txt at={ev('usd') + 0.2} x={960} y={880} size={56} color={C.ink} weight={900}>دلار آمریکا</Txt>
    <Chip text="شاخص دلار · DXY" at={ev('dxy')} x={1500} y={460} color={C.blue} size={30} />
  </>;
}
