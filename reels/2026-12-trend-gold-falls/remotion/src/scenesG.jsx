// Scenes of the trend video «چرا طلا می‌ریزد؟» (input/BUILD.md, gold-falls) in the price-action course look: the gold path from the record
// above 5500 to about 3650 (−33%), the 9 December decision card, the message and the dot plot, the decision-day drop, the chain of four
// links (energy, inflation, the rate hammer, dollar and yields), the scale «gold 0%» against «bonds ~5%», the dollar pricing, who sells and
// who buys (funds against central banks ~675 t), the three lights to watch, the two WGC scenario arrows and the three tips (the falling
// knife, smaller size on news days, leverage). Each scene reads its event times through useEv() and draws one idea; the camera move is added
// by Lesson.jsx. Charts are simplified pictures for teaching, not market data (the tag «داده تا ۲۱ دسامبر ۲۰۲۶» is added by Lesson.jsx).
import React from 'react';
import { C, FA, NUM, tone, ent, mv, clamp, fa, useT, useEv, useShot, center, panel, Panel, Headline, Chip, Stamp, Mark, Icon, NumDisc, seeded } from './kit.jsx';
import { Txt, svgFull } from './generic.jsx';
export { Kinetic, Rows, CTA, EndCard } from './generic.jsx';

// ---- extra line glyphs (64 x 64) ----
const GL = {
  barrel: 'M18 8 H46 C50 20 50 44 46 56 H18 C14 44 14 20 18 8 Z M15 20 H49 M15 44 H49 M32 26 C28 32 28 36 32 38 C36 36 36 32 32 26 Z',
  thermo: 'M26 40 V12 A6 6 0 0 1 38 12 V40 A12 12 0 1 1 26 40 Z M32 18 V44',
  gavel: 'M12 24 L28 8 L40 20 L24 36 Z M32 28 L54 50 M6 58 H34',
  cart: 'M6 12 H14 L20 40 H50 L56 20 H17 M24 50 A4 4 0 1 0 24.01 50 Z M46 50 A4 4 0 1 0 46.01 50 Z',
  house: 'M8 30 L32 10 L56 30 M14 26 V54 H50 V26 M27 54 V38 H37 V54',
  factory: 'M6 56 V30 L20 38 V30 L34 38 V30 L48 38 V12 H56 V56 Z M12 48 H18 M26 48 H32 M40 48 H46',
  truck: 'M4 18 H38 V44 H4 Z M38 26 H50 L58 36 V44 H38 M14 50 A5 5 0 1 0 14.01 50 Z M46 50 A5 5 0 1 0 46.01 50 Z',
  doc: 'M14 6 H40 L52 18 V58 H14 Z M40 6 V18 H52 M22 28 H44 M22 36 H44 M22 44 H36',
  lever: 'M8 50 H56 M32 50 L24 38 H40 Z M10 22 L54 40 M10 22 A5 5 0 1 0 10.01 22 Z',
  podium: 'M18 34 H46 L42 58 H22 Z M14 34 H50 M32 34 V22 M26 16 A6 6 0 1 0 26.01 16 Z',
  coin: 'M32 8 A24 24 0 1 0 32.01 8 Z M32 16 A16 16 0 1 0 32.01 16 Z',
  play: 'M8 14 H56 V50 H8 Z M27 24 L41 32 L27 40 Z',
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
function Arrow({ up = true, size = 46, col }) {
  const c = col || (up ? C.green : C.red);
  return <svg width={size} height={size} viewBox="0 0 64 64" style={{ flex: 'none' }}><path d={up ? 'M32 8 L54 34 H40 V56 H24 V34 H10 Z' : 'M32 56 L54 30 H40 V8 H24 V30 H10 Z'} fill={c} /></svg>;
}
// a gold bar (trapezoid ingot), id must be unique per scene
function Bar({ w = 190, id, label = 'طلا', fs = 30 }) {
  const h = w * 0.63;
  return <svg width={w} height={h} viewBox="0 0 190 120" style={{ display: 'block' }}>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE48A" /><stop offset="1" stopColor="#9C7A1E" /></linearGradient></defs>
    <path d="M30 110 L55 20 H135 L160 110 Z" fill={`url(#${id})`} stroke="#FFE48A" strokeWidth={3} />
    {label && <text x={95} y={82} textAnchor="middle" fontFamily={FA} fontWeight={900} fontSize={fs} fill="#1b1203">{label}</text>}
  </svg>;
}
// a small disclaimer line inside a chart panel
function Note({ x, y, at = 0.4, text }) {
  const t = useT();
  return <div style={{ ...ab(x, y), ...word(20, 700, 'rgba(237,230,214,0.5)'), opacity: ent(t, at, 0.5) }}>{text}</div>;
}
// a pill row of a flow (text with an optional arrow badge)
function Pill({ text, at, x, y, col = C.gold2, w = 420, up = null, size = 34 }) {
  const t = useT(), q = ent(t, at, 0.5), c = tone(col);
  return <div style={{ ...ab(x, y), width: w, height: 92, ...panel(c + 'AA'), borderRadius: 999, opacity: q, transform: `translateY(${(1 - q) * 18}px)`, ...center, gap: 14, direction: 'rtl' }}>
    {up != null && <Arrow up={up} size={40} col={up ? C.green : C.red} />}<span style={word(size, 900, c === C.gold2 ? C.ink : c)}>{text}</span></div>;
}
// a left-pointing chevron between two pills (reading order is right to left)
function Chev({ x, y, at, col = C.gold }) {
  const t = useT(), q = ent(t, at, 0.4);
  return <svg width={60} height={40} style={{ ...ab(x - 30, y - 20), opacity: q }}><path d="M44 6 L18 20 L44 34" fill="none" stroke={tone(col)} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

// ---------- H01: from the record above 5500 (January 2026) to about 3650: −33% ----------
const GP_A = [[0, 2650], [3, 3050], [6, 3350], [9, 3900], [11, 4350], [12.5, 5560], [14, 5050], [16, 4700], [18, 4350], [20, 4050], [22.3, 3760], [23, 3650]];
const gpAt = m => { for (let k = 0; k < GP_A.length - 1; k++) { const [a, pa] = GP_A[k], [b, pb] = GP_A[k + 1]; if (m <= b) { const u = (m - a) / (b - a); return [pa + (pb - pa) * (1 - Math.cos(Math.PI * u)) / 2, Math.sin(Math.PI * u)]; } } return [GP_A[GP_A.length - 1][1], 0]; };
const GP_R = seeded(5500), GP = Array.from({ length: 231 }, (_, i) => { const m = i / 10, [p, w] = gpAt(m); return [m, p + (GP_R() - 0.5) * 150 * w]; });
export function GoldPath() {
  const t = useT(), ev = useEv();
  const X = m => 250 + m * (1290 / 23), Y = p => 790 - (p - 2400) / 3900 * 560;
  const q1 = mv(t, 0.15, Math.max(1.2, ev('rec') - 0.3)), q2 = mv(t, ev('now') - 0.2, 2.2), mCur = q2 > 0 ? 12.5 + 10.5 * q2 : 12.5 * q1;
  const up = GP.filter(([m]) => m <= Math.min(12.5, mCur)), dn = GP.filter(([m]) => m >= 12.5 && m <= mCur);
  const d = pts => pts.map(([m, p], i) => `${i ? 'L' : 'M'}${X(m).toFixed(1)},${Y(p).toFixed(1)}`).join(' ');
  const pk = ent(t, ev('rec'), 0.5), six = ent(t, ev('six'), 0.6), nw = ent(t, ev('now') + 2.0, 0.5), th = ent(t, ev('third'), 0.6);
  const head = up.length ? up[up.length - 1] : GP[0], tail = dn.length ? dn[dn.length - 1] : null;
  return <>
    <div style={{ ...ab(150, 150), width: 1620, height: 720, ...panel('rgba(237,230,214,0.2)'), borderRadius: 24, opacity: ent(t, 0, 0.5) }} />
    <div style={{ ...ab(1580, 176), ...word(30, 900, C.gold2), opacity: ent(t, 0.1, 0.5), direction: 'ltr' }}>XAU/USD</div>
    <svg width={1920} height={1080} style={svgFull}>
      <defs><linearGradient id="gpA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C.gold} stopOpacity="0.28" /><stop offset="1" stopColor={C.gold} stopOpacity="0" /></linearGradient>
        <linearGradient id="gpB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C.red} stopOpacity="0.22" /><stop offset="1" stopColor={C.red} stopOpacity="0" /></linearGradient></defs>
      {[3000, 4000, 5000, 6000].map(p => <g key={p} opacity={ent(t, 0.2, 0.5)}><line x1={230} x2={1560} y1={Y(p)} y2={Y(p)} stroke="rgba(237,230,214,0.07)" strokeWidth={2} />
        <text x={1585} y={Y(p) + 9} fontFamily={FA} fontWeight={700} fontSize={26} fill="rgba(237,230,214,0.45)">{fa(p)}</text></g>)}
      {[[0, '۲۰۲۵', 'start'], [12.5, 'جنوری ۲۰۲۶', 'middle'], [23, 'دسامبر ۲۰۲۶', 'end']].map(([m, s, a], k) =>
        <text key={k} x={X(m)} y={838} textAnchor={a} fontFamily={FA} fontWeight={700} fontSize={26} fill="rgba(237,230,214,0.5)" opacity={ent(t, 0.3 + k * 0.1, 0.5)}>{s}</text>)}
      {up.length > 1 && <path d={`${d(up)} L${X(head[0])},790 L${X(0)},790 Z`} fill="url(#gpA)" />}
      {up.length > 1 && <path d={d(up)} fill="none" stroke={C.gold2} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" />}
      {dn.length > 1 && <path d={`${d(dn)} L${X(tail[0])},790 L${X(12.5)},790 Z`} fill="url(#gpB)" />}
      {dn.length > 1 && <path d={d(dn)} fill="none" stroke={C.red} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" />}
      {six > 0 && <g opacity={six * (1 - 0.5 * th)}><line x1={X(9)} x2={X(23)} y1={Y(6000)} y2={Y(6000)} stroke={C.gold2} strokeWidth={3} strokeDasharray="14 10" /></g>}
      {pk > 0 && <circle cx={X(12.5)} cy={Y(5560)} r={13} fill={C.gold2} opacity={pk} style={{ filter: 'drop-shadow(0 0 14px rgba(232,201,106,0.9))' }} />}
      {nw > 0 && <circle cx={X(23)} cy={Y(3650)} r={13} fill={C.red} opacity={nw} style={{ filter: 'drop-shadow(0 0 14px rgba(230,50,18,0.9))' }} />}
      {th > 0 && <g opacity={th}><line x1={1490} x2={1490} y1={Y(5560)} y2={Y(5560) + (Y(3650) - Y(5560)) * th} stroke={C.red} strokeWidth={4} />
        <line x1={1470} x2={1510} y1={Y(5560)} y2={Y(5560)} stroke={C.red} strokeWidth={4} /><line x1={1470} x2={1510} y1={Y(3650)} y2={Y(3650)} stroke={C.red} strokeWidth={4} opacity={th} /></g>}
    </svg>
    {mCur > 0.3 && mCur < 12.4 && <div style={{ ...ab(X(head[0]) - 9, Y(head[1]) - 9), width: 18, height: 18, borderRadius: 9, background: C.gold2, boxShadow: '0 0 18px rgba(232,201,106,0.9)' }} />}
    <Chip text="رکورد تاریخی · بالای ۵۵۰۰ دلار" at={ev('rec')} x={X(12.5)} y={Y(5560) - 52} color={C.gold} size={32} solid />
    <Chip text="۶۰۰۰ دلار؟" at={ev('six')} x={X(17.5)} y={Y(6000) - 40} color={C.mute} size={30} />
    <Chip text="امروز · حدود ۳۶۵۰ دلار" at={ev('now') + 2.0} x={X(21.2)} y={Y(3650) + 58} color={C.red} size={32} />
    <div style={{ ...ab(880, 600), opacity: th, transform: `scale(${0.9 + 0.1 * th})`, padding: '10px 34px 16px', borderRadius: 22, background: C.red, fontFamily: FA, fontWeight: 900, fontSize: 82, color: '#fff', direction: 'ltr', boxShadow: '0 16px 40px rgba(230,50,18,0.45)' }}>{'−۳۳٪'}</div>
    <Note x={190} y={170} text="مسیر ساده‌شده برای نمایش · پیشنهاد معامله نیست" />
  </>;
}

// ---------- D01: the 9 December decision ----------
export function Decision() {
  const t = useT(), ev = useEv(), dt = ent(t, ev('date'), 0.55), bk = ent(t, ev('bank'), 0.55), rt = mv(t, ev('rate'), 1.0);
  return <>
    <Headline text="خبر اصلی" at={ev('main')} y={124} />
    <div style={{ ...ab(1180, 250), width: 440, height: 500, ...panel('rgba(232,201,106,0.6)'), opacity: dt, transform: `translateY(${(1 - dt) * 30}px) rotate(${2 * (1 - dt)}deg)`, overflow: 'hidden' }}>
      <div style={{ height: 110, background: 'linear-gradient(180deg,#E63212,#a82410)', ...center, ...word(44, 900, '#fff') }}>دسامبر ۲۰۲۶</div>
      <div style={{ ...center, height: 300, fontFamily: FA, fontWeight: 900, fontSize: 230, color: C.ink }}>{fa(9)}</div>
      <div style={{ ...center, ...word(34, 800, C.mute) }}>روز تصمیم</div>
    </div>
    <div style={{ ...ab(300, 250), width: 800, height: 500, ...panel('rgba(91,141,239,0.6)'), opacity: bk, transform: `translateY(${(1 - bk) * 30}px)`, ...center, flexDirection: 'column', gap: 18 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 22, direction: 'rtl' }}><Icon name="bank" size={96} color={C.blue} at={ev('bank')} sw={2.6} /><span style={word(48, 900)}>بانک مرکزی آمریکا</span></div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, opacity: ent(t, ev('up'), 0.5), direction: 'rtl' }}><Arrow up size={58} /><span style={word(44, 900, C.green)}>{'نرخ بهره +۰٫۲۵٪'}</span></div>
      <div style={{ fontFamily: FA, fontWeight: 900, fontSize: 120, color: C.gold2, opacity: ent(t, ev('rate'), 0.5), direction: 'ltr', transform: `scale(${0.9 + 0.1 * rt})`, textShadow: '0 0 40px rgba(232,201,106,0.35)' }}>
        {`${fa('4.00')}–${fa('4.25')}٪`}</div>
      <div style={{ ...word(30, 700, C.mute), opacity: ent(t, ev('rate') + 0.6, 0.5) }}>نرخ تازه</div>
    </div>
  </>;
}

// ---------- D02: the message counts more: inflation is still high, the members' forecast points higher in 2027 ----------
export function FedMessage() {
  const t = useT(), ev = useEv(), bub = ent(t, ev('infl'), 0.55), dp = ent(t, ev('dots'), 0.55), y27 = mv(t, ev('y27'), 1.2), upk = ent(t, ev('up'), 0.5);
  const base = 440, Yl = l => base - (l - 4.0) * 360, row = (lv, cx) => { const out = []; lv.forEach(([l, n]) => { for (let i = 0; i < n; i++) out.push([cx + (i - (n - 1) / 2) * 26, Yl(l)]); }); return out; };
  const d26 = row([[4.125, 9], [4.375, 3]], 220), d27a = row([[4.125, 9], [4.375, 3]], 480), d27b = row([[4.375, 3], [4.625, 5], [4.875, 4]], 480);
  const y27c = lerp(Yl(4.2), Yl(4.75), y27);
  return <>
    <Chip text="پیام، مهم‌تر از خود تصمیم" at={ev('msg')} x={960} y={150} color={C.gold} size={36} solid />
    <div style={{ ...ab(1220, 300), opacity: ent(t, ev('msg') + 0.3, 0.5) }}><Icon name="bank" size={220} color={C.blue} at={ev('msg') + 0.3} sw={2.2} /></div>
    <div style={{ ...ab(1050, 600), width: 560, height: 150, ...panel('rgba(230,50,18,0.7)'), borderRadius: 30, opacity: bub, transform: `scale(${0.92 + 0.08 * bub})`, ...center, gap: 16, direction: 'rtl' }}>
      <Gi name="thermo" size={70} color={C.red} at={ev('infl')} /><span style={word(46, 900)}>«تورم هنوز بالاست»</span></div>
    <div style={{ ...ab(250, 230), width: 700, height: 580, ...panel('rgba(232,201,106,0.45)'), opacity: dp, transform: `translateY(${(1 - dp) * 30}px)` }}>
      <div style={{ ...ab(0, 24), width: 700, textAlign: 'center', ...word(36, 900, C.gold2) }}>پیش‌بینی اعضای بانک مرکزی</div>
      <svg width={700} height={580} style={{ position: 'absolute', inset: 0 }}>
        <line x1={60} x2={640} y1={base + 10} y2={base + 10} stroke="rgba(237,230,214,0.15)" strokeWidth={2} />
        {[4.0, 4.25, 4.5, 4.75, 5.0].map(l => <g key={l}><line x1={70} x2={640} y1={Yl(l)} y2={Yl(l)} stroke="rgba(237,230,214,0.07)" strokeWidth={2} />
          <text x={60} y={Yl(l) + 8} textAnchor="end" fontFamily={FA} fontWeight={700} fontSize={22} fill="rgba(237,230,214,0.45)">{`${fa(l.toFixed(2))}٪`}</text></g>)}
        {d26.map(([x, y], i) => <circle key={'a' + i} cx={x} cy={y} r={10} fill={C.blue} opacity={ent(t, ev('dots') + 0.2 + i * 0.03, 0.3)} />)}
        {d27b.map(([x, y], i) => <circle key={'b' + i} cx={lerp(d27a[i][0], x, y27)} cy={lerp(d27a[i][1], y, y27)} r={10} fill={y27 > 0.5 ? C.red : C.blue} opacity={ent(t, ev('dots') + 0.5 + i * 0.03, 0.3)} />)}
      </svg>
      <div style={{ ...ab(165, 470), ...word(32, 800, C.mute), direction: 'ltr' }}>{fa(2026)}</div>
      <div style={{ ...ab(425, 470), ...word(32, 900, y27 > 0 ? C.gold2 : C.mute), direction: 'ltr' }}>{fa(2027)}</div>
      <div style={{ ...ab(580, Math.max(90, y27c - 80)), display: 'flex', alignItems: 'center', gap: 8, opacity: upk, direction: 'rtl' }}><Arrow up size={50} col={C.red} /><span style={word(30, 900, C.red)}>بالاتر؟</span></div>
    </div>
    <Note x={270} y={828} at={ev('dots') + 0.5} text="شکل ساده‌شده" />
  </>;
}

// ---------- D03: the day of the decision: above 3760, a drop in minutes, lower in the weeks after ----------
const DD_N = 50, DD = (() => { const r = seeded(912), out = []; let p = 3776;
  for (let i = 0; i < DD_N; i++) {
    let o = p, c;
    if (i < 20) c = 3776 + (r() - 0.5) * 9;
    else if (i === 20) { o = 3774; c = 3712; }
    else if (i < 28) c = 3712 + (r() - 0.6) * 14 - (i - 20) * 1.2;
    else c = 3706 - (i - 28) * 2.6 + (r() - 0.5) * 16;
    if (i === DD_N - 1) c = 3650;
    out.push({ o, c, h: Math.max(o, c) + r() * (i === 20 ? 6 : 6), l: Math.min(o, c) - r() * (i === 20 ? 8 : 6) }); p = c;
  } return out; })();
export function DayDrop() {
  const t = useT(), ev = useEv(), x0 = 220, w = 1300, Y = p => 800 - (p - 3620) / 190 * 500, cw = 15, X = i => x0 + (i + 0.5) * w / DD_N + (i >= 28 ? 40 : 0);
  const n1 = 19 * mv(t, 0.1, Math.max(0.8, ev('px') + 0.6)), fq = mv(t, ev('fall'), 0.8), n2 = fq > 0 ? 20 + 7 * mv(t, ev('fall') + 0.8, 1.6) : 0, n3 = 28 + 21 * mv(t, ev('weeks'), 2.4);
  const vis = i => i <= n1 || (i === 20 && fq > 0) || (i > 20 && i <= n2) || (i >= 28 && t >= ev('weeks') && i <= n3);
  return <>
    <div style={{ ...ab(150, 200), width: 1620, height: 670, ...panel('rgba(237,230,214,0.2)'), borderRadius: 24, opacity: ent(t, 0, 0.5) }} />
    <Headline text="همان روز" at={0.1} y={124} size={42} />
    <svg width={1920} height={1080} style={svgFull}>
      {[3650, 3700, 3750, 3800].map(p => <g key={p}><line x1={200} x2={1600} y1={Y(p)} y2={Y(p)} stroke="rgba(237,230,214,0.07)" strokeWidth={2} />
        <text x={1620} y={Y(p) + 9} fontFamily={FA} fontWeight={700} fontSize={26} fill="rgba(237,230,214,0.45)">{fa(p)}</text></g>)}
      <line x1={X(19.5)} x2={X(19.5)} y1={240} y2={240 + 560 * mv(t, ev('fall') - 0.3, 0.6)} stroke={C.red} strokeWidth={3} strokeDasharray="12 9" />
      <g opacity={ent(t, ev('weeks') - 0.2, 0.4)}><path d={`M${X(27.5) + 14},250 l-10,14 l10,14 l-10,14`} fill="none" stroke="rgba(237,230,214,0.4)" strokeWidth={3} /></g>
      <line x1={200} x2={X(19.5)} y1={Y(3760)} y2={Y(3760)} stroke={C.gold2} strokeWidth={3} strokeDasharray="12 8" opacity={ent(t, ev('px'), 0.5)} />
      {DD.map((cd0, i) => { if (!vis(i)) return null; const cd = i === 20 ? { o: cd0.o, c: lerp(cd0.o, cd0.c, fq), h: cd0.h, l: lerp(cd0.o, cd0.l, fq) } : cd0;
        const upc = cd.c >= cd.o, col = upc ? C.up : C.down, top = Y(Math.max(cd.o, cd.c)), bot = Y(Math.min(cd.o, cd.c));
        return <g key={i}><line x1={X(i)} x2={X(i)} y1={Y(cd.h)} y2={Y(cd.l)} stroke={col} strokeWidth={2} /><rect x={X(i) - cw / 2} y={top} width={cw} height={Math.max(2, bot - top)} rx={2} fill={col} /></g>; })}
    </svg>
    <Chip text="بالای ۳۷۶۰ دلار" at={ev('px')} x={420} y={Y(3760) - 44} color={C.gold} size={30} />
    <Chip text="تصمیم بانک مرکزی" at={ev('fall') - 0.2} x={X(19.5)} y={262} color={C.red} size={28} solid />
    <Chip text="افت در چند دقیقه" at={ev('fall') + 0.9} x={X(24)} y={Y(3700) + 60} color={C.red} size={32} />
    <Chip text="هفته‌های بعد: پایین‌تر" at={ev('weeks') + 1.2} x={X(40)} y={Y(3760)} color={C.red} size={32} />
    <Note x={190} y={828} text="تصویر ساده‌شدهٔ حرکت · پیشنهاد معامله نیست" />
  </>;
}

// ---------- C00: the chain of four links, and gold at its end ----------
const RINGS = [['barrel', 'انرژی'], ['thermo', 'تورم'], ['gavel', 'نرخ بهره'], ['dollar', 'دلار و اوراق']];
const RX = [1580, 1250, 920, 590];
function Ring({ k, x, y = 470, at, r = 125, on = 1 }) {
  const t = useT(), q = ent(t, at, 0.55), [ic, name] = RINGS[k];
  return <div style={{ ...ab(x - r, y - r), width: 2 * r, height: 2 * r + 80, opacity: q, transform: `translateY(${(1 - q) * 26}px)` }}>
    <div style={{ width: 2 * r, height: 2 * r, borderRadius: r, border: `7px solid ${C.gold}`, background: 'rgba(22,27,34,0.92)', ...center, boxShadow: `0 0 ${36 * on}px rgba(232,201,106,${0.35 * on}), inset 0 0 30px rgba(232,201,106,0.12)` }}>
      <Gi name={ic} size={r * 0.8} color={C.gold2} at={at + 0.1} sw={3} /></div>
    <div style={{ position: 'absolute', top: 2 * r + 18, left: 0, width: 2 * r, textAlign: 'center', ...word(38, 900) }}>{name}</div>
    <div style={{ ...ab(-6, -6) }}><NumDisc n={k + 1} size={52} /></div>
  </div>;
}
export function Chain() {
  const t = useT(), ev = useEv(), g = ent(t, ev('why') + 0.9, 0.6), sink = mv(t, ev('down') - 0.1, 1.2), lk = ent(t, ev('chain') + 1.4, 0.5);
  return <>
    <Headline text="چرا نرخ بهره، طلا را پایین می‌آورد؟" at={ev('why')} y={124} size={44} />
    <svg width={1920} height={1080} style={svgFull}>
      {RX.slice(1).map((x, j) => { const q = mv(t, ev('chain') + 0.35 * (j + 1), 0.5), xa = RX[j] - 128, xb = x + 128;
        return <g key={j} opacity={q}><rect x={xb - 6} y={452} width={xa - xb + 12} height={36} rx={18} fill="none" stroke={C.gold} strokeWidth={6} /></g>; })}
      <g opacity={lk}><rect x={330} y={452} width={RX[3] - 128 - 330 + 6} height={36} rx={18} fill="none" stroke={C.gold} strokeWidth={6} /></g>
    </svg>
    {RINGS.map((_, k) => <Ring key={k} k={k} x={RX[k]} at={ev('chain') + 0.35 * k} />)}
    <div style={{ ...ab(150, 400 + 120 * sink), opacity: g, transform: `rotate(${-6 * sink}deg)` }}><Bar w={220} id="chB" /></div>
    <div style={{ ...ab(205, 560 + 120 * sink), opacity: ent(t, ev('down'), 0.5) }}><Arrow up={false} size={80} /></div>
    <Chip text="چهار حلقه" at={ev('four')} x={1085} y={780} color={C.gold} size={38} solid />
  </>;
}

// the four-link bar (Lesson.jsx shows it while a run of shots carries `ring`)
export function RingBar({ ring = 1, opacity = 1 }) {
  return <StepBarG step={ring} labels={RINGS.map(r => r[1])} opacity={opacity} />;
}
export const WATCH_LABELS = ['تورم', 'جلسهٔ جنوری', 'بازده ده‌ساله'];
export function StepBarG({ step = 1, labels, opacity = 1 }) {
  const n = labels.length, W = 760, gap = W / (n - 1);
  return <div style={{ position: 'absolute', left: 960 - W / 2 - 40, top: 22, width: W + 80, height: 90, opacity, direction: 'rtl', pointerEvents: 'none' }}>
    <div style={{ position: 'absolute', right: 40, top: 20, width: W, height: 5, borderRadius: 3, background: 'rgba(255,255,255,0.12)' }} />
    <div style={{ position: 'absolute', right: 40, top: 20, width: W * (step - 1) / (n - 1), height: 5, borderRadius: 3, background: `linear-gradient(270deg, ${C.gold2}, ${C.gold})` }} />
    {labels.map((s, i) => { const done = i + 1 < step, cur = i + 1 === step, col = done ? C.green : cur ? C.gold : 'rgba(255,255,255,0.18)';
      return <div key={i} style={{ position: 'absolute', right: 40 + i * gap - 21, top: 0, width: 42, textAlign: 'center' }}>
        <div style={{ width: 42, height: 42, borderRadius: 21, background: col, ...center, fontFamily: FA, fontWeight: 900, fontSize: 21, color: done || cur ? '#131722' : C.ink, boxShadow: cur ? `0 0 22px ${C.gold}` : 'none' }}>{done ? '✓' : fa(i + 1)}</div>
        <div style={{ position: 'absolute', top: 48, left: '50%', transform: 'translateX(-50%)', ...word(19, cur ? 900 : 700, cur ? C.gold2 : done ? C.ink : C.mute) }}>{s}</div></div>; })}
  </div>;
}

// ---------- C1: energy: oil up, and the price of almost everything with it ----------
export function Energy() {
  const t = useT(), ev = useEv(), oil = mv(t, ev('oil'), 1.4);
  const items = [['cart', 'خرید روزانه'], ['truck', 'حمل‌ونقل'], ['factory', 'تولید'], ['house', 'خانه و اجاره']];
  return <>
    <Headline text="حلقهٔ اول: انرژی" at={ev('r')} y={150} />
    <div style={{ ...ab(1180, 250), width: 480, height: 560, ...panel('rgba(232,201,106,0.55)'), opacity: ent(t, ev('oil') - 0.3, 0.5), ...center, flexDirection: 'column', gap: 10 }}>
      <Gi name="barrel" size={210} color={C.gold2} at={ev('oil') - 0.2} sw={2.4} />
      <div style={word(40, 900)}>قیمت نفت</div>
      <svg width={360} height={130}><polyline points={Array.from({ length: 18 }, (_, i) => `${i * 20},${110 - i * 5 * oil - 10 * Math.sin(i * 1.3)}`).join(' ')} fill="none" stroke={C.green} strokeWidth={5} strokeLinejoin="round" opacity={oil > 0 ? 1 : 0} />
      </svg>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, opacity: ent(t, ev('oil') + 0.8, 0.5), direction: 'rtl' }}><Arrow up size={44} /><span style={word(34, 900, C.green)}>بالا رفت</span></div>
    </div>
    <svg width={1920} height={1080} style={svgFull}><path d="M1170 530 C1080 530 1060 530 990 530" fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray="12 10" strokeDashoffset={-t * 40} opacity={ent(t, ev('all') - 0.3, 0.4)} /></svg>
    {items.map(([ic, name], j) => { const q = ent(t, ev('all') + j * 0.3, 0.5), x = 560 - (j % 2) * 420 + 400, y = 260 + Math.floor(j / 2) * 290;
      return <div key={j} style={{ ...ab(x - 380, y), width: 380, height: 250, ...panel('rgba(237,230,214,0.22)'), opacity: q, transform: `translateY(${(1 - q) * 24}px)`, ...center, flexDirection: 'column', gap: 10 }}>
        <Gi name={ic} size={90} color={C.ink} at={ev('all') + j * 0.3} sw={2.6} /><div style={word(36, 900)}>{name}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, opacity: ent(t, ev('all') + j * 0.3 + 0.4, 0.4), direction: 'rtl' }}><Arrow up size={34} col={C.red} /><span style={word(28, 800, C.red)}>گران‌تر</span></div>
      </div>; })}
  </>;
}

// ---------- C2: inflation stays high: about 3.3% against the 2% target ----------
export function Inflation() {
  const t = useT(), ev = useEv(), fill = mv(t, ev('up') + 0.6, Math.max(1.4, ev('v') - ev('up'))), lvl = 3.3 * fill, Yp = p => 770 - p / 5 * 480, tg = ent(t, ev('target'), 0.5);
  return <>
    <Headline text="حلقهٔ دوم: تورم" at={ev('r')} y={150} />
    <Chip text="قیمت‌ها بالا ← تورم بالا می‌ماند" at={ev('up')} x={1300} y={300} color={C.gold} size={32} />
    <svg width={1920} height={1080} style={svgFull} opacity={ent(t, ev('up') + 0.3, 0.5)}>
      <rect x={520} y={250} width={90} height={540} rx={45} fill="rgba(22,27,34,0.95)" stroke={C.ink} strokeOpacity={0.5} strokeWidth={4} />
      <circle cx={565} cy={800} r={70} fill={C.red} />
      <rect x={540} y={Yp(lvl)} width={50} height={800 - Yp(lvl)} rx={25} fill={C.red} />
      {[0, 1, 2, 3, 4, 5].map(p => <g key={p}><line x1={620} x2={650} y1={Yp(p)} y2={Yp(p)} stroke="rgba(237,230,214,0.4)" strokeWidth={3} />
        <text x={665} y={Yp(p) + 10} fontFamily={FA} fontWeight={700} fontSize={28} fill="rgba(237,230,214,0.55)">{`${fa(p)}٪`}</text></g>)}
      <line x1={420} x2={720} y1={Yp(2)} y2={Yp(2)} stroke={C.green} strokeWidth={5} strokeDasharray="14 9" opacity={tg} />
    </svg>
    <div style={{ ...ab(300, Yp(2) - 30), ...word(28, 900, C.green), opacity: tg }}>هدف</div>
    <div style={{ ...ab(940, 360), width: 720, height: 400, ...panel('rgba(230,50,18,0.55)'), opacity: ent(t, ev('pce'), 0.55), padding: '30px 40px', direction: 'rtl' }}>
      <div style={word(34, 800, C.mute)}>شاخص تورمی که بانک مرکزی بیشتر نگاه می‌کند</div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 30, marginTop: 30 }}>
        <span style={{ fontFamily: FA, fontWeight: 900, fontSize: 130, color: C.red, opacity: ent(t, ev('v'), 0.4) }}>{`${fa(lvl.toFixed(1))}٪`}</span>
        <span style={{ ...word(40, 800, C.mute), opacity: tg }}>در برابر</span>
        <span style={{ fontFamily: FA, fontWeight: 900, fontSize: 110, color: C.green, opacity: tg }}>{`${fa(2)}٪`}</span></div>
      <div style={{ ...word(32, 800, C.ink), marginTop: 10, opacity: tg }}>هدف بانک: دو درصد</div>
    </div>
  </>;
}

// ---------- C3: the rate hammer, and the next meeting on 26-27 January ----------
export function Hammer() {
  const t = useT(), ev = useEv(), S2 = [ev('hit') + 0.2, ev('hit') + 2.6], nx = ent(t, ev('next'), 0.55);
  let ang = -38, last = null; S2.forEach((s0, j) => { if (t >= s0) { ang = -38 + 38 * (mv(t, s0, 0.45) - (j < S2.length - 1 ? mv(t, s0 + 0.9, 0.6) : 0)); last = s0; } });
  const hit = t > S2[0] + 0.45, ring = last == null ? 1 : clamp((t - last - 0.45) / 0.9);
  return <>
    <Headline text="حلقهٔ سوم: نرخ بهره" at={ev('r')} y={150} />
    <svg width={1920} height={1080} style={svgFull}>
      {hit && ring < 1 && <circle cx={700} cy={640} r={60 + 260 * ring} fill="none" stroke={C.gold2} strokeWidth={6 * (1 - ring)} opacity={1 - ring} />}
      <rect x={480} y={640} width={440} height={150} rx={18} fill="rgba(22,27,34,0.96)" stroke={C.gold} strokeWidth={5} opacity={ent(t, ev('r') + 0.3, 0.5)} />
      <g transform={`rotate(${ang} 1010 520)`} opacity={ent(t, ev('r') + 0.4, 0.5)}>
        <rect x={760} y={505} width={300} height={30} rx={12} fill="#7a5a22" stroke="#FFE48A" strokeWidth={3} />
        <rect x={590} y={430} width={200} height={130} rx={22} fill="url(#hmG)" stroke="#FFE48A" strokeWidth={4} />
        <defs><linearGradient id="hmG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE48A" /><stop offset="1" stopColor="#9C7A1E" /></linearGradient></defs>
      </g>
    </svg>
    <div style={{ ...ab(480, 680), width: 440, ...center, gap: 14, direction: 'rtl', opacity: ent(t, ev('r') + 0.3, 0.5) }}><span style={word(46, 900)}>نرخ بهره</span>
      <span style={{ opacity: hit ? 1 : 0 }}><Arrow up size={52} /></span></div>
    <Chip text="برای پایین آوردن تورم" at={ev('hit')} x={700} y={300} color={C.gold} size={32} />
    <div style={{ ...ab(1180, 280), width: 460, height: 470, ...panel('rgba(91,141,239,0.6)'), opacity: nx, transform: `translateY(${(1 - nx) * 30}px)`, overflow: 'hidden' }}>
      <div style={{ height: 90, background: 'linear-gradient(180deg,#5B8DEF,#3a62b8)', ...center, ...word(38, 900, '#fff') }}>جلسهٔ بعدی</div>
      <div style={{ ...center, height: 210, fontFamily: FA, fontWeight: 900, fontSize: 130, color: C.ink, direction: 'ltr', opacity: ent(t, ev('jan'), 0.5) }}>{`${fa(26)}–${fa(27)}`}</div>
      <div style={{ ...center, ...word(44, 900, C.gold2), opacity: ent(t, ev('jan'), 0.5) }}>جنوری ۲۰۲۷</div>
    </div>
    <Chip text="بازار: باز هم افزایش؟" at={ev('jan') + 0.6} x={1410} y={800} color={C.red} size={32} />
  </>;
}

// ---------- C4: the dollar and the yields: the 10-year near 5%, a stronger dollar ----------
export function Bonds() {
  const t = useT(), ev = useEv(), y = 4.1 + 0.9 * mv(t, ev('five'), 1.2), us = ent(t, ev('usd'), 0.55);
  return <>
    <Headline text="حلقهٔ چهارم: دلار و بازده اوراق" at={ev('r')} y={150} size={44} />
    <Chip text="نرخ بهره بالا ← بازده بالا" at={ev('up')} x={1280} y={290} color={C.gold} size={32} />
    <div style={{ ...ab(1000, 330), width: 560, height: 470, ...panel('rgba(38,166,154,0.6)'), opacity: ent(t, ev('up') + 0.8, 0.55), padding: '30px 34px', direction: 'rtl' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}><Gi name="doc" size={80} color={C.green} at={ev('up') + 0.9} sw={2.6} /><div>
        <div style={word(36, 900)}>اوراق قرضهٔ آمریکا</div><div style={word(30, 700, C.mute)}>ده‌ساله</div></div></div>
      <div style={{ ...word(30, 800, C.mute), marginTop: 34 }}>بازده سالانه</div>
      <div style={{ fontFamily: FA, fontWeight: 900, fontSize: 140, color: C.green, opacity: ent(t, ev('five') - 0.2, 0.4), direction: 'rtl' }}>{`~${fa(y.toFixed(1))}٪`}</div>
    </div>
    <div style={{ ...ab(380, 360), width: 420, ...center, flexDirection: 'column', gap: 22, opacity: us, transform: `translateY(${(1 - us) * 30 - 40 * mv(t, ev('usd') + 0.4, 1.0)}px)` }}>
      <div style={{ width: 260, height: 260, borderRadius: 130, background: 'rgba(22,27,34,0.97)', border: `7px solid ${C.blue}`, ...center, fontFamily: NUM, fontWeight: 800, fontSize: 160, color: C.blue, boxShadow: '0 0 40px rgba(91,141,239,0.35)' }}>$</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, direction: 'rtl' }}><Arrow up size={56} /><span style={word(46, 900, C.green)}>دلار قوی‌تر</span></div>
    </div>
  </>;
}

// ---------- S1: the scale: gold pays nothing, bonds pay ~5% without risk; money moves out of gold ----------
export function GoldScale() {
  const t = useT(), ev = useEv(), ang = 11 * mv(t, ev('five'), 1.1), cx = 960, cy = 380, L = 420, rad = ang * Math.PI / 180;
  const Rr = [cx + L * Math.cos(rad), cy + L * Math.sin(rad)], Ll = [cx - L * Math.cos(rad), cy - L * Math.sin(rad)], fl = t > ev('flow');
  const coins = fl ? Array.from({ length: 6 }, (_, i) => { const u = ((t - ev('flow')) * 0.55 + i / 6) % 1; return [lerp(Ll[0] + 60, Rr[0] - 60, u), lerp(Ll[1] + 120, Rr[1] + 120, u) + Math.sin(Math.PI * u) * 50, Math.sin(Math.PI * u)]; }) : [];
  const pan = (p, col) => <path d={`M${p[0] - 150},${p[1] + 130} Q${p[0]},${p[1] + 200} ${p[0] + 150},${p[1] + 130} Z`} fill="rgba(22,27,34,0.95)" stroke={col} strokeWidth={4} />;
  return <>
    <div style={{ ...ab(1560, 150), opacity: ent(t, ev('inv'), 0.5) }}><Icon name="user" size={110} color={C.ink} at={ev('inv')} sw={2.6} /></div>
    <Chip text="سرمایه‌گذار" at={ev('inv') + 0.3} x={1615} y={300} color={C.mute} size={28} />
    <svg width={1920} height={1080} style={svgFull}>
      <path d={`M${cx},${cy} l-50,420 h100 z`} fill="rgba(22,27,34,0.9)" stroke={C.gold} strokeWidth={4} opacity={ent(t, 0.1, 0.5)} />
      <line x1={Ll[0]} y1={Ll[1]} x2={Rr[0]} y2={Rr[1]} stroke={C.gold2} strokeWidth={12} strokeLinecap="round" opacity={ent(t, 0.15, 0.5)} />
      {[[Ll, C.gold], [Rr, C.green]].map(([p, col], j) => <g key={j} opacity={ent(t, 0.2, 0.5)}><line x1={p[0]} y1={p[1]} x2={p[0] - 140} y2={p[1] + 130} stroke="rgba(237,230,214,0.35)" strokeWidth={2} />
        <line x1={p[0]} y1={p[1]} x2={p[0] + 140} y2={p[1] + 130} stroke="rgba(237,230,214,0.35)" strokeWidth={2} />{pan(p, col)}</g>)}
      {coins.map(([x, y, a], i) => <g key={i} opacity={a}><circle cx={x} cy={y} r={22} fill="#D4AF37" stroke="#FFE48A" strokeWidth={3} /><text x={x} y={y + 9} textAnchor="middle" fontFamily={NUM} fontWeight={800} fontSize={24} fill="#1b1203">$</text></g>)}
    </svg>
    <div style={{ ...ab(Ll[0] - 95, Ll[1] + 10), opacity: ent(t, 0.3, 0.5) }}><Bar w={190} id="gsB" /></div>
    <div style={{ ...ab(Ll[0] - 170, Ll[1] + 225), width: 340, textAlign: 'center', ...word(40, 900, C.mute), opacity: ent(t, ev('why') - 0.4, 0.5) }}>{'طلا: ۰٪ سود'}</div>
    <div style={{ ...ab(Rr[0] - 50, Rr[1] + 22), opacity: ent(t, ev('bond'), 0.5) }}><Gi name="doc" size={100} color={C.green} at={ev('bond')} sw={2.8} /></div>
    <div style={{ ...ab(Rr[0] - 190, Rr[1] + 225), width: 380, textAlign: 'center', ...word(40, 900, C.green), opacity: ent(t, ev('five'), 0.5) }}>{'اوراق: ~۵٪ بی‌ریسک'}</div>
    <Chip text="چرا طلا نگه دارد؟" at={ev('why')} x={960} y={200} color={C.gold} size={34} solid />
    <Chip text="پول: از طلا ← به اوراق و دلار" at={ev('flow') + 0.5} x={960} y={830} color={C.red} size={34} />
  </>;
}

// ---------- F1: gold is priced in dollars: a stronger dollar makes it dearer for everyone else ----------
export function FxPrice() {
  const t = useT(), ev = useEv(), st = ent(t, ev('strong'), 0.5), ot = ent(t, ev('other'), 0.5), ls = mv(t, ev('less'), 1.0), grow = 1 + 0.25 * mv(t, ev('other') + 0.4, 1.0);
  const cur = [['€', 1320, 330], ['¥', 1450, 600], ['₹', 470, 330], ['؋', 340, 600]];
  return <>
    <Chip text="یک دلیل دیگر" at={ev('another')} x={960} y={150} color={C.blue} size={32} />
    <div style={{ ...ab(960 - 140, 380), opacity: ent(t, ev('priced'), 0.5) }}><Bar w={280} id="fxB" fs={34} /></div>
    <div style={{ ...ab(960 - 110, 300), width: 220, height: 80, borderRadius: 16, background: 'rgba(13,17,23,0.9)', border: `2px solid ${C.gold2}`, ...center, gap: 10, opacity: ent(t, ev('priced') + 0.3, 0.5),
      transform: `scale(${grow})`, fontFamily: NUM, fontWeight: 800, fontSize: 46, color: C.gold2 }}>$ <span style={{ fontFamily: FA, fontSize: 34 }}>قیمت</span></div>
    <div style={{ ...ab(960 - 130, 600), width: 260, ...center, gap: 10, opacity: st, direction: 'rtl' }}><Arrow up size={50} /><span style={word(36, 900, C.green)}>دلار قوی‌تر</span></div>
    {cur.map(([s, x, y], j) => { const q = ent(t, ev('other') + j * 0.15, 0.5);
      return <div key={j} style={{ ...ab(x - 90, y - 90), width: 180, height: 220, ...center, flexDirection: 'column', gap: 12, opacity: q }}>
        <div style={{ width: 150, height: 150, borderRadius: 75, background: 'rgba(22,27,34,0.95)', border: `4px solid ${C.mute}`, ...center, fontFamily: NUM, fontWeight: 800, fontSize: 80, color: C.ink }}>{s}</div>
        <div style={{ ...word(28, 900, C.red), opacity: ent(t, ev('other') + 0.6 + j * 0.1, 0.4) }}>گران‌تر</div></div>; })}
    <div style={{ ...ab(960 - 290, 700), width: 580, height: 100, ...panel('rgba(230,50,18,0.6)'), borderRadius: 999, opacity: ent(t, ev('less'), 0.5), ...center, gap: 18, direction: 'rtl' }}>
      <span style={word(38, 900)}>تقاضا</span>
      <div style={{ width: 240, height: 22, borderRadius: 11, background: 'rgba(255,255,255,0.1)', overflow: 'hidden' }}><div style={{ width: `${100 - 60 * ls}%`, height: '100%', background: C.red, borderRadius: 11 }} /></div>
      <Arrow up={false} size={44} /></div>
  </>;
}

// ---------- B1: funds sold, central banks bought ~675 t, people bought bars and coins ----------
export function TwoGroups() {
  const t = useT(), ev = useEv(), fd = ent(t, ev('funds'), 0.55), cb = ent(t, ev('cb'), 0.55), tn = Math.round(675 * mv(t, ev('t675'), 1.4)), pp = ent(t, ev('people'), 0.5);
  const leave = fd > 0 ? Array.from({ length: 5 }, (_, i) => { const u = ((t - ev('funds')) * 0.5 + i / 5) % 1; return [1330 + 120 * Math.sin(i * 2.1), 330 + 200 * u, 1 - u]; }) : [];
  const stack = Math.floor(6 * mv(t, ev('t675'), 1.4));
  return <>
    <div style={{ ...ab(1000, 190), width: 660, height: 470, ...panel('rgba(230,50,18,0.65)'), opacity: fd, transform: `translateY(${(1 - fd) * 30}px)`, padding: '28px 36px', direction: 'rtl', overflow: 'hidden' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}><Arrow up={false} size={60} /><span style={word(46, 900, C.red)}>صندوق‌های بزرگ</span></div>
      <div style={{ ...word(36, 800, C.mute), marginTop: 10 }}>فروختند</div>
    </div>
    {leave.map(([x, y, a], i) => <div key={i} style={{ ...ab(x - 60, y + 80), opacity: a * fd }}><Bar w={120} id={`tgL${i}`} label="" /></div>)}
    <div style={{ ...ab(260, 190), width: 660, height: 470, ...panel('rgba(38,166,154,0.65)'), opacity: cb, transform: `translateY(${(1 - cb) * 30}px)`, padding: '28px 36px', direction: 'rtl' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}><Icon name="bank" size={60} color={C.green} at={ev('cb')} /><span style={word(46, 900, C.green)}>بانک‌های مرکزی</span></div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, marginTop: 14, opacity: ent(t, ev('t675'), 0.4) }}>
        <span style={{ fontFamily: FA, fontWeight: 900, fontSize: 110, color: C.gold2 }}>{`~${fa(tn)}`}</span><span style={word(44, 900)}>تن خریدند</span></div>
      <div style={{ ...word(26, 700, C.mute), opacity: ent(t, ev('t675') + 0.6, 0.4) }}>تا پایان فصل سوم ۲۰۲۶</div>
    </div>
    {Array.from({ length: stack }, (_, i) => <div key={i} style={{ ...ab(330 + (i % 3) * 130 + (Math.floor(i / 3) % 2) * 60, 570 - Math.floor(i / 3) * 50) }}><Bar w={120} id={`tgS${i}`} label="" /></div>)}
    <Chip text="مردم هم: شمش و سکهٔ بیشتر" at={ev('people')} x={590} y={720} color={C.gold} size={30} />
    <Chip text="پول کوتاه‌مدت فروخت" at={ev('short')} x={1330} y={800} color={C.red} size={34} solid />
    <Chip text="خریداران بلندمدت هنوز می‌خرند" at={ev('long')} x={590} y={800} color={C.green} size={34} solid />
    <div style={{ opacity: pp }} />
  </>;
}

// ---------- W0: three lights to watch from now on ----------
const LAMPS = [['thermo', 'تورم', 'گزارش‌های ماهانه'], ['calendar', 'جلسهٔ ۲۶–۲۷ جنوری', 'بانک مرکزی آمریکا'], ['chart', 'بازده ده‌ساله', 'و شاخص دلار']];
export function WatchLights() {
  const t = useT(), ev = useEv();
  return <>
    <Headline text="از این به بعد، به چه نگاه کنیم؟" at={ev('most')} y={150} />
    {LAMPS.map(([ic, a, b], j) => { const on = ent(t, Math.min(ev('three'), ev('most') + 1.6) + j * 0.5, 0.5), x = 1440 - j * 480;
      return <div key={j} style={{ ...ab(x - 190, 300), width: 380, ...center, flexDirection: 'column', gap: 18, opacity: 0.35 + 0.65 * on }}>
        <div style={{ width: 240, height: 240, borderRadius: 120, background: `radial-gradient(circle at 50% 40%, rgba(232,201,106,${0.35 * on}), rgba(22,27,34,0.96) 70%)`, border: `6px solid ${on > 0.5 ? C.gold : 'rgba(237,230,214,0.25)'}`,
          boxShadow: `0 0 ${70 * on}px rgba(232,201,106,${0.45 * on})`, ...center }}><Gi name={ic} size={120} color={on > 0.5 ? C.gold2 : C.mute} at={Math.min(ev('three'), ev('most') + 1.6) + j * 0.5} sw={2.6} /></div>
        <div style={word(40, 900)}>{a}</div><div style={word(28, 700, C.mute)}>{b}</div>
        <div style={{ position: 'absolute', top: -14, right: 60 }}><NumDisc n={j + 1} size={56} on={on > 0.5} /></div>
      </div>; })}
  </>;
}

// ---------- W1: the monthly inflation reports: hotter → rate hike more likely → pressure on gold; cooler → the opposite ----------
export function InflWatch() {
  const t = useT(), ev = useEv();
  return <>
    <div style={{ ...ab(960 - 330, 160), width: 660, height: 100, ...panel('rgba(232,201,106,0.6)'), borderRadius: 999, opacity: ent(t, ev('l'), 0.5), ...center, gap: 16, direction: 'rtl' }}>
      <Gi name="thermo" size={60} color={C.gold2} at={ev('l')} /><span style={word(42, 900)}>گزارش ماهانهٔ تورم</span></div>
    <Pill text="داغ‌تر از انتظار" at={ev('hot')} x={1260} y={360} col={C.red} w={440} />
    <Chev x={1215} y={406} at={ev('rate') - 0.2} col={C.red} />
    <Pill text="احتمال افزایش نرخ" at={ev('rate')} x={730} y={360} col={C.gold} w={440} up />
    <Chev x={685} y={406} at={ev('press') - 0.2} col={C.red} />
    <Pill text="فشار روی طلا" at={ev('press')} x={200} y={360} col={C.red} w={440} up={false} />
    <Pill text="سردتر از انتظار" at={ev('cold')} x={1260} y={580} col={C.blue} w={440} />
    <Chev x={1215} y={626} at={ev('cold') + 0.5} col={C.blue} />
    <Pill text="برعکس" at={ev('cold') + 0.6} x={730} y={580} col={C.blue} w={440} />
    <Chev x={685} y={626} at={ev('cold') + 1.0} col={C.green} />
    <Pill text="طلا نفس می‌کشد" at={ev('cold') + 1.1} x={200} y={580} col={C.green} w={440} up />
  </>;
}

// ---------- W2: the 26-27 January meeting: hike and hawkish → pressure goes on; softer → gold can breathe ----------
export function MeetWatch() {
  const t = useT(), ev = useEv(), jn = ent(t, ev('jan'), 0.55), l1 = mv(t, ev('hike') - 0.3, 0.6), l2 = mv(t, ev('soft') - 0.3, 0.6);
  return <>
    <div style={{ ...ab(1240, 230), width: 440, height: 480, ...panel('rgba(91,141,239,0.6)'), opacity: jn, transform: `translateY(${(1 - jn) * 30}px)`, overflow: 'hidden' }}>
      <div style={{ height: 96, background: 'linear-gradient(180deg,#5B8DEF,#3a62b8)', ...center, ...word(36, 900, '#fff') }}>جلسهٔ بانک مرکزی</div>
      <div style={{ ...center, height: 220, fontFamily: FA, fontWeight: 900, fontSize: 130, color: C.ink, direction: 'ltr' }}>{`${fa(26)}–${fa(27)}`}</div>
      <div style={{ ...center, ...word(44, 900, C.gold2) }}>جنوری ۲۰۲۷</div>
    </div>
    <svg width={1920} height={1080} style={svgFull}>
      <path d="M1230 470 C1100 470 1100 330 970 330" fill="none" stroke={C.red} strokeWidth={5} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - l1} />
      <path d="M1230 470 C1100 470 1100 650 970 650" fill="none" stroke={C.green} strokeWidth={5} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - l2} />
    </svg>
    {[['hike', 'press', 'افزایش + حرف از افزایش‌های بیشتر', 'فشار روی طلا ادامه دارد', C.red, 230, false], ['soft', 'breathe', 'لحن نرم‌تر', 'طلا می‌تواند نفس بکشد', C.green, 550, true]].map(([a, b, s1, s2, col, y, up], j) => {
      const q = ent(t, ev(a), 0.55);
      return <div key={j} style={{ ...ab(240, y), width: 720, height: 210, ...panel(col + 'AA'), opacity: q, transform: `translateX(${(1 - q) * 30}px)`, padding: '26px 36px', direction: 'rtl' }}>
        <div style={word(40, 900, col)}>{s1}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 22, opacity: ent(t, ev(b), 0.5) }}><Arrow up={up} size={52} /><span style={word(40, 900)}>{s2}</span></div>
      </div>; })}
  </>;
}

// ---------- W3: the 10-year yield and the dollar index: above 5% is bad for gold; back below gives it a chance ----------
export function YieldWatch() {
  const t = useT(), ev = useEv(), v = 4.6 + 0.75 * mv(t, ev('five'), 1.2) - 0.95 * mv(t, ev('back'), 1.2), cx = 960, cy = 720, r = 360;
  const A = p => Math.PI * (1 - (p - 3) / 3), P = (p, rr = r) => [cx + rr * Math.cos(A(p)), cy - rr * Math.sin(A(p))];
  const arc = (p0, p1, rr) => { const [x0, y0] = P(p0, rr), [x1, y1] = P(p1, rr); return `M${x0},${y0} A${rr},${rr} 0 0 1 ${x1},${y1}`; };
  const [nx, ny] = P(v, r - 60), hot = v > 5;
  return <>
    <div style={{ ...ab(960 - 420, 150), width: 840, height: 96, ...panel('rgba(232,201,106,0.6)'), borderRadius: 999, opacity: ent(t, ev('l'), 0.5), ...center, gap: 16, direction: 'rtl' }}>
      <Icon name="chart" size={56} color={C.gold2} at={ev('l')} /><span style={word(40, 900)}>بازده اوراق ده‌ساله</span><span style={{ ...word(34, 800, C.blue), opacity: ent(t, ev('l') + 1.2, 0.5) }}>و شاخص دلار</span></div>
    <svg width={1920} height={1080} style={svgFull} opacity={ent(t, ev('l') + 0.2, 0.5)}>
      <path d={arc(3, 5, r)} fill="none" stroke="rgba(237,230,214,0.18)" strokeWidth={34} />
      <path d={arc(5, 6, r)} fill="none" stroke={C.red} strokeOpacity={0.75} strokeWidth={34} />
      {[3, 4, 5, 6].map(p => { const [x, y] = P(p, r + 50); return <text key={p} x={x} y={y + 10} textAnchor="middle" fontFamily={FA} fontWeight={800} fontSize={32} fill={p === 5 ? C.red : 'rgba(237,230,214,0.6)'}>{`${fa(p)}٪`}</text>; })}
      <line x1={cx} y1={cy} x2={nx} y2={ny} stroke={hot ? C.red : C.gold2} strokeWidth={10} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={26} fill={hot ? C.red : C.gold2} />
    </svg>
    <div style={{ ...ab(cx - 120, cy + 36), width: 240, textAlign: 'center', fontFamily: FA, fontWeight: 900, fontSize: 64, color: hot ? C.red : C.ink, opacity: ent(t, ev('l') + 0.3, 0.5) }}>{`${fa(v.toFixed(1))}٪`}</div>
    <Chip text="برای طلا خبر خوبی نیست" at={ev('bad')} x={1500} y={440} color={C.red} size={32} solid />
    <Chip text="طلا فرصت برگشت پیدا می‌کند" at={ev('chance')} x={430} y={440} color={C.green} size={32} solid />
  </>;
}

// ---------- SC: the World Gold Council's two scenarios ----------
export function TwoArrows() {
  const t = useT(), ev = useEv(), bd = mv(t, ev('bear'), 1.0), bu = mv(t, ev('bull'), 1.0), ox = 380, oy = 520;
  return <>
    <Headline text="دو سناریوی شورای جهانی طلا" at={ev('wgc')} y={140} size={44} />
    <svg width={1920} height={1080} style={svgFull}>
      <defs><marker id="taR" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill={C.red} /></marker>
        <marker id="taG" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill={C.green} /></marker></defs>
      <line x1={ox - 200} x2={ox} y1={oy} y2={oy} stroke={C.gold2} strokeWidth={6} opacity={ent(t, ev('wgc') + 0.3, 0.5)} />
      {bd > 0 && <path d={`M${ox},${oy} Q${ox + 300},${oy} ${ox + 680 * bd},${oy + 230 * bd}`} fill="none" stroke={C.red} strokeWidth={8} markerEnd="url(#taR)" />}
      {bu > 0 && <path d={`M${ox},${oy} Q${ox + 300},${oy} ${ox + 680 * bu},${oy - 230 * bu}`} fill="none" stroke={C.green} strokeWidth={8} markerEnd="url(#taG)" />}
      <circle cx={ox} cy={oy} r={16} fill={C.gold2} opacity={ent(t, ev('wgc') + 0.3, 0.5)} />
    </svg>
    <Chip text="طلا امروز" at={ev('wgc') + 0.4} x={ox - 90} y={oy - 50} color={C.gold} size={30} />
    {[['bear', 'm15', 'نرخ و دلار قوی بمانند', 'افت ۱۰ تا ۱۵٪', C.red, 640], ['bull', 'p20', 'اقتصاد ضعیف، بازده پایین', 'رشد ۱۰ تا ۲۰٪', C.green, 230]].map(([a, b, s1, s2, col, y], j) => {
      const q = ent(t, ev(a) + 0.5, 0.55);
      return <div key={j} style={{ ...ab(1140, y), width: 600, height: 200, ...panel(col + 'AA'), opacity: q, transform: `translateX(${(1 - q) * -30}px)`, padding: '22px 34px', direction: 'rtl' }}>
        <div style={word(34, 800, C.mute)}>{`اگر ${s1}`}</div>
        <div style={{ fontFamily: FA, fontWeight: 900, fontSize: 76, color: col, opacity: ent(t, ev(b), 0.5), direction: 'rtl' }}>{s2}</div>
      </div>; })}
    <Chip text="سناریو، نه وعده" at={ev('p20') + 1.6} x={640} y={800} color={C.gold} size={32} />
  </>;
}

// ---------- T1: tip 1: don't catch a falling knife ----------
export function Knife() {
  const t = useT(), ev = useEv(), intro = ent(t, ev('tips'), 0.5) * (1 - mv(t, ev('n1') - 0.3, 0.4)), n1 = ent(t, ev('n1'), 0.5);
  const fall = ((t - ev('n1')) * 0.55) % 1, ky = t > ev('n1') ? 160 + 520 * fall : -300, kop = t > ev('n1') ? Math.sin(Math.PI * fall) : 0;
  const R = seeded(77), cs = Array.from({ length: 14 }, (_, i) => { const o = 300 + i * 30 + (R() - 0.5) * 20, c = o + 26 + (R() - 0.3) * 18; return [o, c]; });
  const bub = ent(t, ev('cheap'), 0.5), nt = ent(t, ev('not'), 0.5), sr = ent(t, ev('struct'), 0.5);
  return <>
    <div style={{ ...ab(0, 420), width: 1920, textAlign: 'center', ...word(84, 900, C.gold2), opacity: intro, transform: `translateY(${(1 - intro) * 20}px)` }}>چند نکته برای تریدرها</div>
    <div style={{ ...ab(960 - 440, 140), width: 880, height: 96, ...panel('rgba(232,201,106,0.6)'), borderRadius: 999, opacity: n1, ...center, gap: 18, direction: 'rtl' }}>
      <NumDisc n={1} size={58} /><span style={word(40, 900)}>با چاقوی در حال سقوط بازی نکن</span></div>
    <svg width={1920} height={1080} style={svgFull} opacity={n1}>
      {cs.map(([o, c], i) => <g key={i} opacity={ent(t, ev('n1') + 0.2 + i * 0.06, 0.3)}><line x1={240 + i * 46} x2={240 + i * 46} y1={o - 10} y2={c + 12} stroke={C.red} strokeWidth={2} />
        <rect x={240 + i * 46 - 13} y={o} width={26} height={c - o} rx={3} fill={C.red} /></g>)}
      <g transform={`translate(1500 ${ky}) rotate(180)`} opacity={kop}>
        <path d="M0 -40 L18 -10 L18 120 L-18 120 L-18 -10 Z" fill="#cfd6df" stroke="#fff" strokeWidth={2} />
        <rect x={-24} y={120} width={48} height={14} rx={4} fill="#7a5a22" /><rect x={-14} y={134} width={28} height={90} rx={10} fill="#3a2a12" stroke="#7a5a22" strokeWidth={3} />
      </g>
    </svg>
    <Chip text="ساختار نزولی" at={ev('struct')} x={560} y={300} color={C.red} size={30} />
    <div style={{ ...ab(820, 300), width: 560, height: 150, ...panel('rgba(237,230,214,0.4)'), borderRadius: 34, opacity: bub, transform: `scale(${0.92 + 0.08 * bub})`, ...center, ...word(40, 900), filter: nt > 0.5 ? 'saturate(0.4)' : 'none' }}>«طلا ارزان شده، پس بخرم»</div>
    {nt > 0 && <div style={{ ...ab(1300, 285) }}><Mark kind="cross" at={ev('not')} x={40} y={40} size={84} /></div>}
    <Chip text="این تحلیل نیست" at={ev('not') + 0.2} x={1100} y={490} color={C.red} size={32} solid />
    {[['ok', 'خرید فقط با تأیید ساختار'], ['sl', 'و حد ضرر مشخص']].map(([k, s], j) => { const q = ent(t, ev(k), 0.5);
      return <div key={j} style={{ ...ab(840, 580 + j * 120), width: 640, height: 96, ...panel('rgba(38,166,154,0.6)'), borderRadius: 20, opacity: q, transform: `translateX(${(1 - q) * -30}px)`, display: 'flex', alignItems: 'center', gap: 18, padding: '0 26px', direction: 'rtl' }}>
        <div style={{ position: 'relative', width: 58, height: 58, flex: 'none' }}><Mark kind="tick" at={ev(k) + 0.2} x={29} y={29} size={58} /></div><span style={word(38, 900)}>{s}</span></div>; })}
    <div style={{ opacity: sr }} />
  </>;
}

// ---------- T2: tip 2: smaller size on inflation and rate-decision days ----------
export function LotSize() {
  const t = useT(), ev = useEv(), cut = mv(t, ev('cut'), 1.2), lot = 1 - 0.7 * cut, fs = mv(t, ev('fast'), 1.6);
  const pts = Array.from({ length: 60 }, (_, i) => { const x = i * 11, sp = i > 30 && i < 38 ? (i - 30) * 22 : i >= 38 ? 150 - (i - 38) * 3 : 0; return `${x},${170 - sp - 8 * Math.sin(i * 1.7)}`; }).slice(0, Math.max(2, Math.round(60 * fs))).join(' ');
  return <>
    <div style={{ ...ab(960 - 420, 140), width: 840, height: 96, ...panel('rgba(232,201,106,0.6)'), borderRadius: 999, opacity: ent(t, ev('n2'), 0.5), ...center, gap: 18, direction: 'rtl' }}>
      <NumDisc n={2} size={58} /><span style={word(40, 900)}>در روز خبر، حجم را کم کن</span></div>
    {[['روز خبر تورم', 'thermo'], ['روز جلسهٔ بانک مرکزی', 'calendar']].map(([s, ic], j) => { const q = ent(t, ev('days') + j * 0.4, 0.5);
      return <div key={j} style={{ ...ab(1180, 300 + j * 130), width: 500, height: 100, ...panel('rgba(230,50,18,0.6)'), borderRadius: 20, opacity: q, display: 'flex', alignItems: 'center', gap: 16, padding: '0 24px', direction: 'rtl' }}>
        <Gi name={ic} size={54} color={C.red} at={ev('days') + j * 0.4} /><span style={word(34, 900)}>{s}</span></div>; })}
    <div style={{ ...ab(240, 300), width: 840, height: 230, ...panel('rgba(232,201,106,0.5)'), opacity: ent(t, ev('cut') - 0.3, 0.5), padding: '24px 34px', direction: 'rtl' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}><span style={word(36, 900)}>حجم معامله</span>
        <span style={{ fontFamily: FA, fontWeight: 900, fontSize: 60, color: cut > 0.5 ? C.green : C.ink }}>{`${fa(lot.toFixed(2))} لات`}</span></div>
      <div style={{ marginTop: 26, height: 34, borderRadius: 17, background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}><div style={{ width: `${100 * lot}%`, height: '100%', borderRadius: 17, background: `linear-gradient(270deg, ${C.gold2}, ${C.gold})`, marginRight: 0 }} /></div>
      <div style={{ ...word(24, 700, C.mute), marginTop: 12 }}>عدد مثال است</div>
    </div>
    <div style={{ ...ab(240, 580), width: 840, height: 260, ...panel('rgba(237,230,214,0.2)'), opacity: ent(t, ev('fast'), 0.5) }}>
      <svg width={840} height={260} style={{ position: 'absolute', left: 90, top: 40 }}><polyline points={pts} fill="none" stroke={C.gold2} strokeWidth={4} strokeLinejoin="round" /></svg></div>
    <Chip text="ده‌ها دلار در چند ثانیه" at={ev('ten')} x={1430} y={640} color={C.red} size={34} solid />
  </>;
}

// ---------- T3: tip 3: for a holder of physical gold these moves are normal, for a leveraged trader they can empty the account ----------
export function Holder() {
  const t = useT(), ev = useEv(), dim = 1 - 0.6 * mv(t, ev('risk') - 0.1, 0.5), ph = ent(t, ev('phys'), 0.55) * dim, hs = mv(t, ev('hist'), 1.6), lv = ent(t, ev('lev'), 0.55) * dim, em = mv(t, ev('empty'), 1.4);
  const H = Array.from({ length: 40 }, (_, i) => { const x = i * 12, dd = (i > 8 && i < 16 ? -Math.sin((i - 8) / 8 * Math.PI) * 50 : 0) + (i > 24 && i < 34 ? -Math.sin((i - 24) / 10 * Math.PI) * 60 : 0); return `${x},${150 - i * 2.6 - dd}`; });
  return <>
    <div style={{ ...ab(960 - 400, 140), width: 800, height: 96, ...panel('rgba(232,201,106,0.6)'), borderRadius: 999, opacity: ent(t, ev('n3'), 0.5), ...center, gap: 18, direction: 'rtl' }}>
      <NumDisc n={3} size={58} /><span style={word(40, 900)}>طلای فیزیکی ≠ ترید با اهرم</span></div>
    <div style={{ ...ab(1000, 290), width: 660, height: 520, ...panel('rgba(38,166,154,0.6)'), opacity: ph, transform: `translateY(${(1 - ph) * 30}px)`, padding: '26px 34px', direction: 'rtl' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}><Bar w={110} id="hoB" label="" /><span style={word(42, 900, C.green)}>طلای فیزیکی</span></div>
      <div style={{ ...word(32, 800), marginTop: 14 }}>این حرکت‌ها طبیعی است</div>
      <svg width={500} height={200} style={{ marginTop: 18, opacity: ent(t, ev('hist'), 0.5) }}><polyline points={H.slice(0, Math.max(2, Math.round(40 * hs))).join(' ')} fill="none" stroke={C.gold2} strokeWidth={4} strokeLinejoin="round" /></svg>
      <div style={{ ...word(26, 700, C.mute), opacity: ent(t, ev('hist') + 1.2, 0.5) }}>افت‌های بزرگ در طول تاریخ</div>
    </div>
    <div style={{ ...ab(260, 290), width: 660, height: 520, ...panel('rgba(230,50,18,0.6)'), opacity: lv, transform: `translateY(${(1 - lv) * 30}px)`, padding: '26px 34px', direction: 'rtl' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}><Gi name="lever" size={80} color={C.red} at={ev('lev')} sw={3} /><span style={word(42, 900, C.red)}>تریدر با اهرم</span></div>
      <div style={{ ...word(32, 800), marginTop: 30 }}>موجودی حساب</div>
      <div style={{ marginTop: 18, height: 60, borderRadius: 14, background: 'rgba(255,255,255,0.08)', overflow: 'hidden', border: '1.5px solid rgba(255,255,255,0.15)' }}>
        <div style={{ width: `${100 - 92 * em}%`, height: '100%', background: em > 0.6 ? C.red : C.green, borderRadius: 12 }} /></div>
      <div style={{ ...word(44, 900, C.red), marginTop: 30, opacity: ent(t, ev('empty') + 1.0, 0.5) }}>حساب خالی می‌شود</div>
    </div>
    <Stamp text="مدیریت ریسک، اول" at={ev('risk')} x={960} y={560} color={C.gold2} size={74} />
  </>;
}

// ---------- NX: the fundamental analysis course on this channel ----------
export function CoursePromo() {
  const t = useT(), ev = useEv(), sp = ent(t, 0.1, 0.9), c = ent(t, ev('course'), 0.6);
  return <>
    <Chip text="خبرها را خودت بخوان" at={ev('learn')} x={960} y={150} color={C.blue} size={34} />
    <svg width={1920} height={1080} style={svgFull}>
      <defs><linearGradient id="cpS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E8C96A" stopOpacity="0.3" /><stop offset="1" stopColor="#E8C96A" stopOpacity="0" /></linearGradient></defs>
      <polygon points="900,200 1020,200 1300,820 620,820" fill="url(#cpS)" opacity={sp} />
    </svg>
    <div style={{ ...ab(960 - 420, 290), width: 840, height: 440, ...panel('rgba(232,201,106,0.7)'), opacity: c, transform: `translateY(${(1 - c) * 30}px) scale(${0.96 + 0.04 * c})`, ...center, flexDirection: 'column', gap: 20 }}>
      <Gi name="play" size={130} color={C.gold2} at={ev('course')} sw={3} />
      <div style={word(62, 900, C.gold2)}>دورهٔ تحلیل فاندامنتال</div>
      <div style={{ ...word(34, 800, C.mute), opacity: ent(t, ev('ch'), 0.5) }}>همین کانال · پلی‌لیست</div>
    </div>
  </>;
}

// ---------- SUM: the summary in three sentences; the first one builds up link by link ----------
export function Summary() {
  const t = useT(), ev = useEv(), rows = [['r1', 1], ['r2', 2], ['r3', 3]], cur = rows.reduce((c, [k], j) => (t >= ev(k) ? j : c), -1);
  const box = (j, k, children) => { const q = ent(t, ev(k), 0.5), on = j === cur;
    return <div key={j} style={{ ...ab(300, 300 + j * 170), width: 1320, height: 140, ...panel(on ? 'rgba(232,201,106,0.7)' : 'rgba(237,230,214,0.18)'), borderRadius: 22,
      opacity: q * (on || cur < 0 ? 1 : 0.62), transform: `translateX(${(1 - q) * -40}px)`, display: 'flex', alignItems: 'center', direction: 'rtl', padding: '0 30px', gap: 26 }}>
      <div style={{ width: 62, height: 62, borderRadius: 31, border: `2px solid ${C.gold}`, ...center, fontFamily: FA, fontWeight: 900, fontSize: 34, color: on ? '#1b1203' : C.gold, background: on ? C.gold : 'transparent', flex: 'none' }}>{fa(j + 1)}</div>
      {children}</div>; };
  const piece = (k, text, col, arrow) => { const q = ent(t, ev(k), 0.45);
    return <span key={k} style={{ display: 'inline-flex', alignItems: 'center', gap: 18, opacity: q, transform: `translateY(${(1 - q) * 12}px)` }}>
      {arrow && <span style={word(40, 900, C.gold)}>←</span>}<span style={word(42, 900, col)}>{text}</span></span>; };
  return <>
    <Headline text="خلاصه در سه جمله" at={ev('t')} y={150} />
    {box(0, 'r1', <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>{piece('p1', 'تورم بالا', C.red)}{piece('p2', 'نرخ بهره بالا', C.gold2, true)}{piece('p3', 'دلار و اوراق قوی', C.blue, true)}
      <span style={{ ...word(42, 900, C.red), opacity: ent(t, ev('p3') + 1.2, 0.5), display: 'inline-flex', alignItems: 'center', gap: 10 }}>← <Arrow up={false} size={40} /> طلا</span></div>)}
    {box(1, 'r2', <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}><Icon name="bank" size={60} color={C.green} at={ev('r2')} /><span style={word(44, 900)}>بانک‌های مرکزی هنوز می‌خرند</span></div>)}
    {box(2, 'r3', <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}><Icon name="eye" size={58} color={C.gold2} at={ev('r3')} /><span style={word(42, 900, C.mute)}>دنبال کن:</span>
      {piece('w1', 'تورم', C.ink)}{piece('w2', '· جلسهٔ جنوری', C.ink)}{piece('w3', '· بازده اوراق', C.ink)}</div>)}
  </>;
}
