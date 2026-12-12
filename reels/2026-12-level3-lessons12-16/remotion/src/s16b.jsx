// Level 3, lessons 12 to 16 in one video: chapter 2 (managing the live trade, moment by moment; lesson 13). One component per shot of
// tools/shots_data.py. Charts carry «مثال فرضی» (Platform note or Hypo); time runs left to right.
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { C, NUM, clamp, ease, prog, pop, useT, glass, faNum, StampLabel } from './kit.jsx';
import { center, txt, sv, nv, Ico, Platform, StructChart, makeCandles, TFC } from './kitL2.jsx';
import { Hourglass } from './kit14.jsx';
import { rtl, Chip, SVG, Path, seg, Arrow, Check, XMark, Ring, Spark, Lv, ry, Badge, NumHead, Pill, DESK, sheet, Btn, Cursor, Big, Hypo, Clock, Axis, Mark, hx, Bell, SideList, Panel, Stop, PosCard } from './scenes.jsx';
import { K, TN, GT, Ic, Glint, KLine } from './s16kit.jsx';

const e_ = (shot, k, d) => K(shot, k, d);
const MOM = [['۱', 'کمی ضرر', 'هیچ کاری'], ['۲', '۱R + سقف جدید', 'حد ضرر ← ورود'], ['۳', 'ناحیه مهم', 'بخشی را ببند'], ['۴', 'نشانه خروج', 'زودتر بیرون']];
const flash = (t, at, col = '230,50,18', x = 110, y = 200, w = 1300, h = 600) => t > at && <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 18, boxShadow: `inset 0 0 ${80 * (1 - prog(t, at, 1.2))}px rgba(${col},0.75)`, pointerEvents: 'none' }} />;
// a piecewise-linear schedule: [[time, value], ...] → value at t
const sched = (t, pts) => { if (t <= pts[0][0]) return pts[0][1]; for (let i = 1; i < pts.length; i++) if (t < pts[i][0]) { const [a, va] = pts[i - 1], [b, vb] = pts[i]; return va + (vb - va) * ease((t - a) / Math.max(0.01, b - a)); } return pts[pts.length - 1][1]; };

// ---- 34. you are in the trade; every small move asks a new question: close? hold? move the stop? ----
export function inTrade({ shot }) {
  const t = useT(), hd = e_(shot, 'hard', 0.6), mv = e_(shot, 'move', 2.2), q = [e_(shot, 'q1', 4), e_(shot, 'q2', 5), e_(shot, 'q3', 6)];
  const v = 0.35 * Math.sin(t * 1.3) + 0.22 * Math.sin(t * 3.7) + 0.1 * Math.sin(t * 9.1);
  const pts = Array.from({ length: 60 }, (_, i) => { const tt = t - (59 - i) * 0.08; return [300 + i * 14, 470 - 120 * (0.35 * Math.sin(tt * 1.3) + 0.22 * Math.sin(tt * 3.7) + 0.1 * Math.sin(tt * 9.1)), 1]; });
  return <AbsoluteFill>
    <Big text="حالا سخت‌ترین قسمت شروع می‌شود" k={pop(t, hd)} y={120} size={50} />
    <SVG><rect x={260} y={250} width={900} height={440} rx={18} fill="#131722" stroke="rgba(255,255,255,0.12)" strokeWidth={2} opacity={pop(t, 0.1)} />
      <line x1={280} x2={1140} y1={470} y2={470} stroke={C.gold2} strokeWidth={3} strokeDasharray="10 8" opacity={pop(t, 0.2)} /><text x={1130} y={458} textAnchor="start" direction="rtl" style={sv(24, 900, C.gold2)} opacity={pop(t, 0.2)}>ورود</text>
      {t > 0.3 && <Path pts={pts} w={5} c={C.ink} />}
      <circle cx={300 + 59 * 14} cy={pts[59][1]} r={10 + 3 * Math.sin(t * 6)} fill={v >= 0 ? C.green : C.red} />
      {t > mv && <Ring x={300 + 59 * 14} y={pts[59][1]} at={mv + Math.floor((t - mv) / 1.1) * 1.1} t={t} c={C.gold2} r0={12} dr={50} d={1.0} />}</SVG>
    <Hypo x={1000} y={650} />
    <PosCard x={1240} y={250} v={v} k={pop(t, 0.3)} side="خرید · طلا" />
    <div style={{ position: 'absolute', left: 1220, top: 560, width: 620, display: 'flex', gap: 14, flexWrap: 'wrap', ...rtl }}>
      {['ببندم؟', 'نگه دارم؟', 'حد ضرر را جابه‌جا کنم؟'].map((s, i) => { const k = pop(t, q[i]); return <div key={i} style={{ ...glass(C.gold), padding: '10px 22px 14px', ...txt(32, 900, C.ink), opacity: k, transform: `scale(${0.8 + 0.2 * k}) translateY(${4 * Math.sin(t * 2.2 + i * 2)}px)` }}>{s}</div>; })}</div>
    <Chip text="هر حرکت کوچک = یک سؤال جدید" k={pop(t, mv)} y={730} size={32} />
  </AbsoluteFill>;
}
// ---- 36 (MAP). four decision moments that come up in almost every trade, on one trade path (left to right) ----
export function fourMoments({ shot }) {
  const t = useT(), fr = e_(shot, 'four', 0.5), ev = e_(shot, 'every', 3), d = prog(t, fr - 0.3, 2.6);
  const P = [[300, 470], [400, 520], [470, 545], [560, 470], [660, 380], [740, 410], [860, 330], [960, 270], [1060, 300], [1160, 240], [1260, 330], [1340, 380]];
  const at = [[470, 545], [740, 410], [960, 270], [1260, 330]];
  return <AbsoluteFill>
    <KLine text="۴ لحظه تصمیم" at={fr - 0.2} y={120} size={70} color={C.gold2} t={t} />
    <SVG><rect x={260} y={220} width={1180} height={500} rx={18} fill="rgba(19,23,34,0.85)" stroke="rgba(255,255,255,0.1)" strokeWidth={2} />
      <line x1={290} x2={1410} y1={470} y2={470} stroke={C.gold2} strokeWidth={3} strokeDasharray="10 8" /><text x={1400} y={458} textAnchor="start" direction="rtl" style={sv(24, 900, C.gold2)}>ورود</text>
      <line x1={290} x2={1410} y1={610} y2={610} stroke={C.red} strokeWidth={3} strokeDasharray="8 6" /><text x={1400} y={598} textAnchor="start" direction="rtl" style={sv(24, 900, C.red)}>حد ضرر</text>
      <line x1={290} x2={1410} y1={250} y2={250} stroke={C.green} strokeWidth={3} strokeDasharray="8 6" /><text x={1400} y={290} textAnchor="start" direction="rtl" style={sv(24, 900, C.green)}>هدف</text>
      <Path pts={P.map((q, i) => [q[0], q[1], seg(d, P.length - 1, i - 1)])} w={6} c={C.ink} />
      {at.map(([x, y], i) => { const k = pop(t, fr + 0.35 + i * 0.55); return k > 0.01 && <g key={i} opacity={k} transform={`translate(${x} ${y < 300 ? y + 62 : y - 60}) scale(${0.7 + 0.3 * k})`}><circle r={30} fill="url(#gg)" stroke="#1b1203" strokeWidth={3} /><text y={12} textAnchor="middle" style={nv(34, '#1b1203', 900)}>{faNum(i + 1)}</text></g>; })}
      <defs><linearGradient id="gg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE48A" /><stop offset=".55" stopColor={C.gold} /><stop offset="1" stopColor="#9C7A1E" /></linearGradient></defs></SVG>
    <Hypo x={290} y={680} />
    <div style={{ position: 'absolute', left: 1470, top: 230, width: 380, display: 'flex', flexDirection: 'column', gap: 14, ...rtl }}>
      {MOM.map(([n, a, b], i) => { const k = pop(t, fr + 0.35 + i * 0.55); return <div key={i} style={{ ...glass(C.gold), padding: '10px 18px 14px', opacity: k, transform: `translateX(${(1 - k) * 30}px)`, display: 'flex', gap: 14, alignItems: 'center' }}>
        <Badge text={n} size={26} /><div><div style={txt(28, 900, C.ink)}>{a}</div><div style={txt(22, 800, C.gold2)}>{b}</div></div></div>; })}</div>
    <Chip text="تقریباً در هر معامله" k={pop(t, ev)} y={745} size={34} tone={C.green} color={C.green} />
  </AbsoluteFill>;
}
// ---- 38. before the entry the mind is calm; after it, every candle moves the feelings (a meter that jumps per candle) ----
export function calmMind({ shot }) {
  const t = useT(), cl = e_(shot, 'calm', 0.6), af = e_(shot, 'after', 2.4), cd = e_(shot, 'candle', 3.8), on = t > af;
  const hit = t > cd ? Math.abs(Math.sin((t - cd) * 2.6)) * (0.6 + 0.4 * Math.sin(t * 7)) : 0, needle = on ? -60 + 120 * clamp(0.5 + 0.5 * Math.sin(t * 4.3) * (0.4 + hit)) : -60 + 8 * Math.sin(t * 1.2);
  const wave = (x0, amp, f) => Array.from({ length: 40 }, (_, i) => [x0 + i * 13, 560 - amp * Math.sin(t * f + i * 0.5) * (amp > 20 ? Math.abs(Math.sin(i * 1.3 + t)) : 1), 1]);
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 200, top: 200, width: 700, height: 520, ...glass(C.green), opacity: pop(t, cl), ...rtl }}>
      <div style={{ position: 'absolute', right: 30, top: 24, ...txt(40, 900, C.green) }}>قبل از ورود</div><div style={{ position: 'absolute', right: 30, top: 84, ...txt(30, 800, C.ink) }}>ذهنت آرام است</div></div>
    <div style={{ position: 'absolute', left: 1020, top: 200, width: 700, height: 520, ...glass(on ? C.red : 'rgba(255,255,255,0.15)'), opacity: 0.3 + 0.7 * pop(t, af), ...rtl }}>
      <div style={{ position: 'absolute', right: 30, top: 24, ...txt(40, 900, on ? C.red : C.mute) }}>بعد از ورود</div><div style={{ position: 'absolute', right: 30, top: 84, ...txt(30, 800, C.ink), opacity: pop(t, cd) }}>هر شمع روی احساست اثر می‌گذارد</div></div>
    <SVG><Path pts={wave(290, 6, 1.4)} w={5} c={C.green} o={pop(t, cl)} />
      <g transform="translate(1370 560)" opacity={pop(t, af)}><path d="M -170 0 A 170 170 0 0 1 170 0" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth={26} />
        <path d="M 60 -160 A 170 170 0 0 1 170 0" fill="none" stroke="rgba(230,50,18,0.6)" strokeWidth={26} /><path d="M -170 0 A 170 170 0 0 1 -60 -160" fill="none" stroke="rgba(38,166,154,0.6)" strokeWidth={26} />
        <line x1={0} y1={0} x2={0} y2={-150} stroke={C.ink} strokeWidth={8} strokeLinecap="round" transform={`rotate(${needle})`} /><circle r={16} fill={C.gold2} />
        <text y={60} textAnchor="middle" direction="rtl" style={sv(28, 900, C.mute)}>احساس</text></g>
      {t > cd && [0, 1, 2, 3, 4, 5].map(i => { const x = 1120 + i * 50, up = (i * 7) % 3 !== 0, h = 30 + ((i * 37) % 50); return <rect key={i} x={x} y={620 - (up ? h : 0)} width={30} height={h} rx={3} fill={up ? '#26A69A' : '#EF5350'} opacity={pop(t, cd + i * 0.3)} />; })}</SVG>
    <div style={{ position: 'absolute', left: 900, top: 420, width: 120, ...center, opacity: pop(t, af) }}><svg width={120} height={60}><Arrow x1={10} y1={30} x2={110} y2={30} c={C.gold2} w={6} head={18} p={prog(t, af, 0.6)} /></svg></div>
  </AbsoluteFill>;
}
// ---- 40 (STAT). moment 1: the stop is there for exactly this: wrong → the stop is hit; right → just noise; closing early loses ----
export function slPurpose({ shot }) {
  const t = useT(), wr = e_(shot, 'wrong', 0.6), rt = e_(shot, 'right', 2.6), ns = e_(shot, 'noise', 3.8), ea = e_(shot, 'early', 5.6), ls = e_(shot, 'lose', 8);
  const mini = (x, at, path, col, title, res) => { const d = prog(t, at, 1.8); return <div style={{ position: 'absolute', left: x, top: 220, width: 520, height: 330, ...glass(col), opacity: pop(t, at), ...rtl }}>
    <div style={{ position: 'absolute', right: 22, top: 14, ...txt(30, 900, C.ink) }}>{title}</div>
    <svg width={520} height={330} style={{ position: 'absolute', left: 0, top: 0 }}><line x1={30} x2={490} y1={150} y2={150} stroke={C.gold2} strokeWidth={3} strokeDasharray="8 6" /><line x1={30} x2={490} y1={250} y2={250} stroke={C.red} strokeWidth={3} strokeDasharray="8 6" />
      <Path pts={path.map((q, i) => [q[0], q[1], seg(d, path.length - 1, i - 1)])} w={5} c={C.ink} /></svg>
    <div style={{ position: 'absolute', left: 22, bottom: 16, ...txt(28, 900, col), opacity: pop(t, at + 1.8) }}>{res}</div></div>; };
  const trades = [0, 1, 2, 3, 4], ek = prog(t, ea + 0.4, 2.2);
  return <AbsoluteFill>
    {mini(1180, wr, [[40, 150], [140, 190], [220, 170], [320, 230], [420, 255]], C.red, 'تحلیل غلط', 'حد ضرر می‌خورد · ۱R−')}
    {mini(620, rt, [[40, 150], [140, 200], [220, 225], [300, 180], [380, 110], [480, 60]], C.green, 'تحلیل درست', 'فقط یک نوسان بود ✓')}
    <div style={{ position: 'absolute', left: 620, top: 170, ...txt(26, 900, C.green), opacity: pop(t, ns) }}>نوسان</div>
    <div style={{ position: 'absolute', left: 200, top: 220, width: 360, height: 330, ...glass(C.gold), ...center, flexDirection: 'column', gap: 10, opacity: pop(t, 0.2), ...rtl }}>
      <Ico n="shield" s={110} c={C.gold2} sw={6} /><span style={txt(32, 900, C.ink)}>حد ضرر</span><span style={{ ...txt(26, 800, C.mute), whiteSpace: 'normal', textAlign: 'center' }}>برای همین گذاشتی</span></div>
    <div style={{ position: 'absolute', left: 200, top: 600, width: 1500, height: 150, ...glass(C.red), opacity: pop(t, ea), display: 'flex', alignItems: 'center', gap: 26, padding: '0 30px', ...rtl }}>
      <span style={txt(34, 900, C.red)}>بستن زودتر از حد ضرر:</span>
      {trades.map(i => { const k = clamp(ek * 5 - i); return <div key={i} style={{ width: 150, height: 90, borderRadius: 12, background: k > 0.5 ? 'rgba(230,50,18,0.25)' : 'rgba(38,166,154,0.2)', border: `2px solid ${k > 0.5 ? C.red : C.green}`, ...center, flexDirection: 'column' }}>
        <span style={{ fontFamily: NUM, fontWeight: 900, fontSize: 30, color: k > 0.5 ? C.red : C.green, direction: 'ltr' }}>{k > 0.5 ? '−0.5R' : '+3R'}</span><span style={txt(18, 800, C.mute)}>{k > 0.5 ? 'زود بستی' : 'برمی‌گشت'}</span></div>; })}
      <span style={{ ...txt(28, 900, C.ink), opacity: pop(t, ls), whiteSpace: 'normal' }}>با ضرر می‌بندی</span></div>
  </AbsoluteFill>;
}
// ---- 41. and never, never move the stop further away (the stop tries to slide down and hits a lock) ----
export function neverWider({ shot }) {
  const t = useT(), fa = e_(shot, 'far', 1.2), tr = clamp(Math.sin(clamp((t - 0.8) / 1.4) * Math.PI)), y = 640 + 70 * tr;
  return <AbsoluteFill>
    <KLine text="هرگز حد ضرر را دورتر نبر" at={0.1} y={150} size={84} color={C.gold2} t={t} />
    <SVG><line x1={420} x2={1500} y1={440} y2={440} stroke={C.gold2} strokeWidth={4} /><text x={1490} y={428} textAnchor="start" direction="rtl" style={sv(28, 900, C.gold2)}>ورود</text>
      <line x1={420} x2={1500} y1={y} y2={y} stroke={C.red} strokeWidth={5} strokeDasharray="12 8" /><text x={1490} y={y - 12} textAnchor="start" direction="rtl" style={sv(28, 900, C.red)}>حد ضرر</text>
      <line x1={420} x2={1500} y1={650} y2={650} stroke="rgba(230,50,18,0.3)" strokeWidth={2} />
      <path d="M 960 670 L 960 760" stroke={C.red} strokeWidth={6} strokeDasharray="10 8" opacity={pop(t, fa) * (1 - tr * 0.5)} />
      <XMark x={960} y={790} k={pop(t, fa + 0.3)} r={44} />
      <g transform="translate(1120 700)" opacity={pop(t, fa + 0.1)}><rect x={-34} y={-10} width={68} height={56} rx={10} fill={C.gold2} /><path d="M -20 -10 L -20 -30 A 20 20 0 0 1 20 -30 L 20 -10" fill="none" stroke={C.gold2} strokeWidth={8} /></g></SVG>
  </AbsoluteFill>;
}
// ---- 42 (CHART). the exception: in a buy, a fifteen-minute candle closes below the key low before the stop: the reason is gone ----
const EXC = makeCandles([[0, 4126], [3, 4119.5], [5, 4131], [7, 4127], [9, 4128.5], [12, 4112], [13, 4115], [15, 4110.5]], 31, { 12: 1 });
export function exceptionM15({ shot }) {
  const t = useT(), ch = e_(shot, 'changed', 0.5), m15 = e_(shot, 'm15', 2.2), cl = e_(shot, 'close', 4.4), rs = e_(shot, 'reason', 6.4), ok = e_(shot, 'ok', 8.4), cd = e_(shot, 'candle', 10.4), fe = e_(shot, 'fear', 12.4);
  const up = 7 + 2.4 * prog(t, 0.2, Math.max(1.4, m15)) + 2.95 * prog(t, m15 + 0.2, Math.max(1.6, cl - m15));
  return <AbsoluteFill>
    <Platform x={110} y={200} w={1300} h={600} sym="XAUUSD" tf="M15" frame={TFC.M15} name="طلا · پانزده دقیقه">
      <StructChart t={t} cs={EXC} upTo={up} view={[0, 16, 4104, 4136]} w={1300} h={524} marks={[{ i: 3, kind: 'low', label: 'کف مهم', at: 0.4 }]}
        levels={[{ i0: 3, i1: 16, price: 4119.5, kind: 'low', label: '', at: 0.5 }, { i0: 6, i1: 16, price: 4128.5, kind: 'high', label: 'خرید', at: 0.3 }, { i0: 6, i1: 16, price: 4108, kind: 'sl', label: 'حد ضرر', at: 0.3, below: true }]} /></Platform>
    {t > cl && <div style={{ position: 'absolute', left: 110 + 20 + (12 + 0.5) * (1190 / 17) - 46, top: 246 + 20 + (4136 - 4122) / 32 * 484, width: 92, height: 150, borderRadius: 12, border: `4px solid ${C.red}`, opacity: pop(t, cl), boxShadow: `0 0 ${16 + 8 * Math.sin(t * 5)}px rgba(230,50,18,0.6)` }} />}
    <div style={{ position: 'absolute', left: 1450, top: 220, width: 390, display: 'flex', flexDirection: 'column', gap: 14, ...rtl }}>
      <Pill text="استثنا: ساختار واقعاً عوض شد" k={pop(t, ch)} size={26} tone={C.gold} color={C.gold2} style={{ whiteSpace: 'normal' }} />
      <Pill text="بسته شدن زیر کف مهم، قبل از حد ضرر" k={pop(t, cl)} size={26} tone={C.red} color={C.ink} style={{ whiteSpace: 'normal' }} />
      <Pill text="دلیل ورودت از بین رفت" k={pop(t, rs)} size={26} tone={C.red} color={C.ink} />
      <Pill text="بستن زودتر منطقی است ✓" k={pop(t, ok)} size={26} tone={C.green} color={C.green} />
      <Pill text="بر اساس بسته شدن شمع، نه ترس" k={pop(t, cd)} size={26} tone={C.gold} color={C.gold2} style={{ whiteSpace: 'normal' }} /></div>
    {t > fe - 0.1 && <StampLabel text="نه ترس" tone={C.red} at={fe} x={1640} y={720} size={46} rot={-6} />}
  </AbsoluteFill>;
}
// ---- 44. moment 2: but don't hurry: a stop moved too close lets a small wiggle take you out at zero; then price goes to target ----
export function tooClose({ shot }) {
  const t = useT(), cl = e_(shot, 'close', 0.6), zr = e_(shot, 'zero', 2.6), tp = e_(shot, 'tp', 4.6), wt = e_(shot, 'wait', 6.6);
  const P = [[320, 560], [440, 480], [560, 420], [660, 460], [720, 545], [800, 470], [900, 380], [1020, 320], [1140, 250], [1260, 200]];
  const d1 = prog(t, 0.4, Math.max(1.6, zr - 0.2)), d2 = prog(t, zr + 0.2, Math.max(1.4, tp - zr)), dd = d1 < 1 ? d1 * 4 / 9 : 4 / 9 + d2 * 5 / 9;
  return <AbsoluteFill>
    <NumHead n={2} label="لحظه ۲: عجله نکن" t={t} />
    <SVG><g transform="translate(0 40)"><rect x={260} y={180} width={1100} height={560} rx={18} fill="rgba(19,23,34,0.85)" stroke="rgba(255,255,255,0.1)" strokeWidth={2} />
      <line x1={290} x2={1330} y1={200} y2={200} stroke={C.green} strokeWidth={3} strokeDasharray="8 6" /><text x={1320} y={240} textAnchor="start" direction="rtl" style={sv(26, 900, C.green)}>هدف</text>
      <line x1={290} x2={1330} y1={540} y2={540} stroke={C.gold2} strokeWidth={4} /><text x={1320} y={585} textAnchor="start" direction="rtl" style={sv(26, 900, C.gold2)}>ورود = حد ضرر (خیلی زود)</text>
      <Path pts={P.map((q, i) => [q[0], q[1], seg(dd, P.length - 1, i - 1)])} w={6} c={t > zr ? 'rgba(237,230,214,0.45)' : C.ink} dash={t > zr ? '10 8' : null} />
      {t > zr && <g><XMark x={720} y={545} k={pop(t, zr)} r={34} /><text x={720} y={630} textAnchor="middle" direction="rtl" style={sv(30, 900, C.red)} opacity={pop(t, zr + 0.2)}>با صفر بیرون</text></g>}
      {t > tp && <Spark x={1260} y={200} s={1.3} k={pop(t, tp + 0.6) * (0.7 + 0.3 * Math.sin(t * 5))} />}</g></SVG>
    <Hypo x={290} y={740} />
    <div style={{ position: 'absolute', left: 1400, top: 280, width: 430, display: 'flex', flexDirection: 'column', gap: 16, ...rtl }}>
      <Pill text="حد ضرر خیلی زود و خیلی نزدیک" k={pop(t, cl)} size={26} tone={C.red} color={C.ink} style={{ whiteSpace: 'normal' }} />
      <Pill text="یک نوسان کوچک ← بیرون با صفر" k={pop(t, zr)} size={26} tone={C.red} color={C.ink} style={{ whiteSpace: 'normal' }} />
      <Pill text="بعد قیمت به هدف می‌رود…" k={pop(t, tp)} size={26} /></div>
    <Chip text="صبر کن تا ساختار به تو اجازه دهد" k={pop(t, wt)} x={1400} y={620} size={30} tone={C.green} color={C.green} />
  </AbsoluteFill>;
}
// ---- 45. moment 3: price reaches an important zone before the target and pauses there (three examples) ----
export function m3Zones({ shot }) {
  const t = useT(), zn = e_(shot, 'zone', 0.6), z = [e_(shot, 'z1', 2.4), e_(shot, 'z2', 3.8), e_(shot, 'z3', 5.2)], pa = e_(shot, 'pause', 7);
  const P = [[320, 640], [420, 590], [520, 610], [620, 520], [720, 470], [800, 420]], d = prog(t, 0.3, Math.max(2, zn)), wig = t > pa ? 10 * Math.sin(t * 5) : 0;
  const cards = [['اردر بلاک مخالف', 'layers'], ['سقف دیروز', 'flag'], ['ساعت ۱۱ · بسته شدن لندن', 'clock']];
  return <AbsoluteFill>
    <NumHead n={3} label="لحظه ۳: ناحیه مهم، قبل از هدف" t={t} />
    <SVG><rect x={260} y={200} width={700} height={520} rx={18} fill="rgba(19,23,34,0.85)" stroke="rgba(255,255,255,0.1)" strokeWidth={2} />
      <line x1={290} x2={930} y1={240} y2={240} stroke={C.green} strokeWidth={3} strokeDasharray="8 6" /><text x={920} y={232} textAnchor="start" direction="rtl" style={sv(24, 900, C.green)}>هدف</text>
      <rect x={290} y={360} width={640} height={60} fill="rgba(178,160,248,0.18)" stroke="#B2A0F8" strokeWidth={2} strokeDasharray="8 6" opacity={pop(t, zn)} /><text x={920} y={352} textAnchor="start" direction="rtl" style={sv(24, 900, '#B2A0F8')} opacity={pop(t, zn)}>ناحیه مهم</text>
      <Path pts={[...P.map((q, i) => [q[0], q[1], seg(d, P.length - 1, i - 1)]), [880, 420 + wig, t > pa - 0.6 ? 1 : 0]]} w={6} c={C.ink} />
      {t > pa && <circle cx={880} cy={420 + wig} r={11} fill={C.gold2} />}</SVG>
    <Hypo x={290} y={680} />
    <div style={{ position: 'absolute', left: 1010, top: 210, width: 820, display: 'flex', flexDirection: 'column', gap: 18, ...rtl }}>
      {cards.map(([s, ic], i) => { const k = pop(t, z[i]); return <div key={i} style={{ position: 'relative', ...glass('#B2A0F8'), padding: '16px 26px 20px', display: 'flex', alignItems: 'center', gap: 20, opacity: k, transform: `translateX(${(1 - k) * 40}px)` }}><Ic n={ic} s={56} c="#B2A0F8" sw={8} /><span style={txt(36, 900, C.ink)}>{s}</span><Glint t={t} delay={z[i] + 0.8} period={4} r={20} /></div>; })}
      <div style={{ opacity: pop(t, pa) }}><Pill text="قیمت آنجا مکث کرده…" k={1} size={32} tone={C.gold} color={C.gold2} icon={<Ic n="pause" s={34} c={C.gold2} sw={9} />} /></div></div>
  </AbsoluteFill>;
}
// ---- 46 (UI). the right decision, if it is in your plan: close part (half) of it; keep the rest with the stop at the entry ----
export function halfClose({ shot }) {
  const t = useT(), hf = e_(shot, 'half', 1.4), rs = e_(shot, 'rest', 3.6), cut = ease(prog(t, hf + 0.5, 0.8)), lot = 1 - 0.5 * cut;
  return <AbsoluteFill>
    <Chip text="اگر در پلنت نوشتی" k={pop(t, 0.2)} y={130} size={36} icon={<Ic n="doc" s={36} c={C.gold2} sw={8} />} />
    <Panel x={360} y={220} w={760} h={500} k={pop(t, 0.1)} title="معامله باز · خرید · طلا">
      <div style={{ padding: '24px 34px', display: 'flex', flexDirection: 'column', gap: 22 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={txt(30, 800, C.mute)}>حجم</span><span style={{ fontFamily: NUM, fontWeight: 800, fontSize: 44, color: C.ink, direction: 'ltr' }}>{lot.toFixed(2)} lot</span></div>
        <div style={{ height: 34, borderRadius: 17, background: 'rgba(255,255,255,0.08)', overflow: 'hidden', display: 'flex', direction: 'ltr' }}><div style={{ width: `${50 + 50 * (1 - cut)}%`, background: C.green }} /><div style={{ flex: 1, background: `rgba(232,201,106,${0.6 * cut})` }} /></div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={txt(30, 800, C.mute)}>حد ضرر</span><span style={txt(32, 900, C.green)}>{t > rs ? 'روی نقطه ورود ✓' : 'روی نقطه ورود'}</span></div>
        <div style={{ display: 'flex', justifyContent: 'space-between', opacity: pop(t, hf + 1.2) }}><span style={txt(30, 800, C.mute)}>سود قطعی</span><span style={{ fontFamily: NUM, fontWeight: 900, fontSize: 44, color: C.gold2, direction: 'ltr' }}>+{(1.0 * cut).toFixed(1)}R</span></div></div></Panel>
    <SVG><Btn x={1400} y={420} w={300} text="بستن ۵۰٪" col={C.gold} on={1} k={pop(t, hf - 0.4)} lock={pop(t, hf + 0.6)} /><Cursor x={1460 - 40 * ease(prog(t, hf - 0.3, 0.6))} y={470 - 30 * ease(prog(t, hf - 0.3, 0.6))} down={clamp(1 - Math.abs(t - hf - 0.4) * 5)} k={pop(t, hf - 0.4) * (1 - pop(t, hf + 1.4))} /></SVG>
    <div style={{ position: 'absolute', left: 1220, top: 530, width: 520, display: 'flex', flexDirection: 'column', gap: 14, ...rtl }}>
      <Pill text="نصفش را ببند" k={pop(t, hf)} size={30} tone={C.gold} color={C.gold2} />
      <Pill text="بقیه را با حد ضرر روی ورود نگه دار" k={pop(t, rs)} size={28} tone={C.green} color={C.green} style={{ whiteSpace: 'normal' }} /></div>
  </AbsoluteFill>;
}
// ---- 49 (CHART). sign 1: a break of structure against the trade on fifteen minutes: in a buy, a candle closes below the last low ----
const XB = makeCandles([[0, 4101], [4, 4122], [6, 4114], [9, 4138], [11, 4128.5], [13, 4145], [16, 4122], [18, 4127]], 44, { 16: 1 });
export function exitBOS({ shot }) {
  const t = useT(), bo = e_(shot, 'bos', 0.5), m15 = e_(shot, 'm15', 1.6), by = e_(shot, 'buy', 3), lo = e_(shot, 'low', 4.6), ov = e_(shot, 'over', 7);
  const up = 10 + 3.5 * prog(t, 0.2, Math.max(1.6, lo - 0.4)) + 3.4 * prog(t, lo - 0.2, Math.max(1.4, ov - lo + 0.4));
  return <AbsoluteFill>
    <Platform x={110} y={200} w={1300} h={600} sym="XAUUSD" tf="M15" frame={TFC.M15} name="طلا · پانزده دقیقه">
      <StructChart t={t} cs={XB} upTo={up} view={[0, 19, 4094, 4152]} w={1300} h={524} marks={[{ i: 11, kind: 'low', label: 'کف آخر', at: lo - 0.6 }]}
        levels={[{ i0: 1, i1: 19, price: 4103, kind: 'high', label: 'خرید', at: by - 0.4 }, { i0: 11, i1: 19, price: 4128.5, kind: 'choch', label: 'شکست ساختار مخالف', at: ov - 0.6, below: true }]} /></Platform>
    {flash(t, ov, '232,201,106')}
    <div style={{ position: 'absolute', left: 1450, top: 230, width: 390, display: 'flex', flexDirection: 'column', gap: 16, ...rtl }}>
      <Pill text="نشانه ۱: شکست ساختار مخالف" k={pop(t, bo)} size={26} tone={C.red} color={C.ink} style={{ whiteSpace: 'normal' }} />
      <Pill text="در تایم ۱۵ دقیقه" k={pop(t, m15)} size={28} />
      <Pill text="در خرید: بسته شدن زیر کف آخر" k={pop(t, lo)} size={26} tone={C.red} color={C.ink} style={{ whiteSpace: 'normal' }} /></div>
    <Big text="حرکت احتمالاً تمام شده" k={pop(t, ov)} y={620} size={40} color={C.gold2} x={1430} w={420} />
  </AbsoluteFill>;
}
// ---- 50 (UI). sign 2: a red news item is coming before the target: close, or close part and protect the stop ----
export function exitNews({ shot }) {
  const t = useT(), nw = e_(shot, 'news', 0.5), bf = e_(shot, 'before', 2), cl = e_(shot, 'close', 4), pt = e_(shot, 'part', 5.4), pr = e_(shot, 'protect', 7), mins = Math.max(0, 45 - Math.floor(20 * prog(t, nw, 6)));
  return <AbsoluteFill>
    <Panel x={240} y={190} w={800} h={340} k={pop(t, 0.1)} title="تقویم اقتصادی · امروز">
      {[['۰۸:۳۰', 'EUR', 'خبر کم‌اهمیت', 1], ['۱۰:۰۰', 'USD', 'خبر مهم آمریکا', 3], ['۱۴:۰۰', 'GBP', 'خبر متوسط', 2]].map(([tm, cur, s, imp], i) => { const hot = imp === 3 && t > nw;
        return <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 22, padding: '14px 28px', background: hot ? 'rgba(230,50,18,0.16)' : 'transparent', borderBottom: '1px solid rgba(255,255,255,0.06)', opacity: pop(t, 0.3 + i * 0.2) }}>
          <span style={{ fontFamily: NUM, fontSize: 28, fontWeight: 700, color: C.mute, width: 100, direction: 'ltr' }}>{tm}</span><span style={{ fontFamily: NUM, fontSize: 28, fontWeight: 800, color: C.ink, width: 70 }}>{cur}</span>
          <span style={txt(28, 800, C.ink)}>{s}</span><span style={{ marginRight: 'auto', display: 'flex', gap: 6 }}>{[0, 1, 2].map(j => <span key={j} style={{ width: 16, height: 24, borderRadius: 3, background: j < imp ? (imp === 3 ? C.red : C.gold2) : 'rgba(255,255,255,0.12)', boxShadow: hot ? `0 0 ${8 + 6 * Math.sin(t * 6)}px ${C.red}` : 'none' }} />)}</span></div>; })}</Panel>
    <div style={{ position: 'absolute', left: 1080, top: 210, width: 600, height: 300, ...glass(C.red), opacity: pop(t, bf), ...center, flexDirection: 'column', gap: 10, ...rtl }}>
      <span style={txt(32, 900, C.ink)}>خبر قرمز، قبل از رسیدن به هدف</span><span style={{ fontFamily: NUM, fontWeight: 900, fontSize: 96, color: C.red, direction: 'ltr' }}>{`00:${String(mins).padStart(2, '0')}`}</span><span style={txt(26, 800, C.mute)}>دقیقه مانده</span></div>
    <div style={{ position: 'absolute', left: 240, top: 590, width: 1440, display: 'flex', gap: 30, ...rtl }}>
      <div style={{ flex: 1, ...glass(C.gold), padding: '20px 30px', opacity: pop(t, cl), display: 'flex', alignItems: 'center', gap: 18 }}><Badge text="۱" size={28} /><span style={txt(34, 900, C.ink)}>یا ببند</span></div>
      <div style={{ flex: 1.6, ...glass(C.green), padding: '20px 30px', opacity: pop(t, pt), display: 'flex', alignItems: 'center', gap: 18 }}><Badge text="۲" size={28} /><span style={txt(32, 900, C.ink)}>یا بخشی را ببند</span>
        <span style={{ ...txt(30, 900, C.green), opacity: pop(t, pr), display: 'flex', alignItems: 'center', gap: 8 }}><Ico n="shield" s={40} c={C.green} sw={8} />+ حد ضرر را محافظت کن</span></div></div>
  </AbsoluteFill>;
}
// ---- 51 (MAP). sign 3: the end of the day: a day trade with no target by the afternoon is usually better closed; the evening is messy ----
export function exitDayEnd({ shot }) {
  const t = useT(), en = e_(shot, 'end', 0.5), nn = e_(shot, 'noon', 2), cl = e_(shot, 'close', 4), ms = e_(shot, 'messy', 5.6), h = 9.5 + 3.3 * ease(prog(t, 0.3, Math.max(2.4, cl - 0.3)));
  const P = Array.from({ length: 30 }, (_, i) => { const hh = 9.5 + i * 0.12; const y = 470 - 60 * Math.min(1, i / 10) + (i > 16 ? 26 * Math.sin(i * 2.1) * (i / 30) : 0); return [hx(hh), y, clamp((h - hh) / 0.12)]; });
  return <AbsoluteFill>
    <NumHead n={3} label="نشانه ۳: پایان روز" t={t} />
    <SVG><Axis y={640} k={pop(t, 0.1)} />
      <line x1={hx(9.5)} x2={hx(13)} y1={300} y2={300} stroke={C.green} strokeWidth={3} strokeDasharray="8 6" opacity={pop(t, 0.3)} /><text x={hx(9.6)} y={290} style={sv(24, 900, C.green)} opacity={pop(t, 0.3)}>هدف نخورده</text>
      <Path pts={P} w={5} c={C.ink} />
      {t > ms && <rect x={hx(11.5)} y={330} width={hx(13) - hx(11.5)} height={240} rx={10} fill="rgba(230,50,18,0.08)" stroke={C.red} strokeWidth={2} strokeDasharray="8 6" opacity={pop(t, ms)} />}
      <Mark h={12} y={640} lab="۱۲:۰۰" k={pop(t, nn)} c={C.gold2} top={300} /></SVG>
    <Hypo x={hx(12.6)} y={680} />
    <div style={{ position: 'absolute', left: 300, top: 740, width: 1320, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px 24px', justifyItems: 'start', ...rtl }}>
      <Pill text="معامله روزانه" k={pop(t, en)} size={30} />
      <Pill text="تا بعد از ظهر هدف نخورد" k={pop(t, nn)} size={28} />
      <Pill text="معمولاً بهتر است ببندی" k={pop(t, cl)} size={28} tone={C.gold} color={C.gold2} />
      <Pill text="بازار در عصر نامرتب است" k={pop(t, ms)} size={28} tone={C.red} color={C.ink} /></div>
  </AbsoluteFill>;
}
// ---- 52 (PAPER). the Dow example ticket: buy at 10:00, stop 100 points, target 300 points ----
export function dowTicket({ shot }) {
  const t = useT(), dw = e_(shot, 'dow', 1.4), by = e_(shot, 'buy', 2.4), sl = e_(shot, 'sl', 3.6), tp = e_(shot, 'tp', 4.8);
  const row = (lab, val, at, col) => <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid rgba(90,74,26,0.2)', padding: '18px 0', opacity: pop(t, at), transform: `translateX(${(1 - pop(t, at)) * -20}px)` }}><span style={txt(36, 800, '#5A4A1A')}>{lab}</span><span style={txt(42, 900, col)}>{val}</span></div>;
  return <AbsoluteFill style={DESK}>
    <Chip text="یک معامله · هر ۴ لحظه" k={pop(t, 0.2)} y={120} size={36} />
    <div style={sheet(560, 220, 800, 560, t, 0.1, -1)}>
      <div style={{ ...txt(44, 900, '#3A2E10'), borderBottom: '3px solid rgba(90,74,26,0.35)', paddingBottom: 10 }}>برگه معامله · مثال فرضی</div>
      {row('نماد', 'داو جونز', dw, '#3A2E10')}{row('جهت و زمان', 'خرید · ساعت ۱۰', by, '#1E7A6E')}{row('حد ضرر', '۱۰۰ واحد', sl, '#B3261E')}{row('هدف', '۳۰۰ واحد', tp, '#1E7A6E')}
      <div style={{ position: 'absolute', left: 40, bottom: 40, ...txt(40, 900, '#1E7A6E'), border: '4px solid #1E7A6E', borderRadius: 12, padding: '4px 20px 10px', transform: `rotate(-8deg) scale(${0.8 + 0.2 * pop(t, tp + 0.6)})`, opacity: pop(t, tp + 0.6) }}>۱ به ۳</div></div>
  </AbsoluteFill>;
}
// ---- 53 (CHART, long). the Dow trade through all four moments: 10:05 −50 (hold), 10:25 +100 and a new high (stop to entry),
//      11:00 +200 at yesterday's high (close half), 11:40 the last low breaks on fifteen minutes (close the rest) ----
const DW = makeCandles([[0, 44000], [1, 43950], [3, 44045], [5, 44100], [6, 44072], [8, 44150], [9, 44128], [12, 44200], [13, 44172], [14, 44192], [16, 44150], [18, 44168], [20, 44098], [22, 44084], [24, 44110]], 77, { 5: 1, 20: 1 });
const DV = [0, 24, 43860, 44340], DPW = 1300 - 110, dX = i => 20 + (i + 0.5) * DPW / 25, dY = p => 20 + (DV[3] - p) / (DV[3] - DV[2]) * 484;
const TM = ['۱۰:۰۰', '۱۰:۰۵', '۱۰:۱۰', '۱۰:۱۵', '۱۰:۲۰', '۱۰:۲۵', '۱۰:۳۰', '۱۰:۳۵', '۱۰:۴۰', '۱۰:۴۵', '۱۰:۵۰', '۱۰:۵۵', '۱۱:۰۰', '۱۱:۰۵', '۱۱:۱۰', '۱۱:۱۵', '۱۱:۲۰', '۱۱:۲۵', '۱۱:۳۰', '۱۱:۳۵', '۱۱:۴۰', '۱۱:۴۵', '۱۱:۵۰', '۱۱:۵۵', '۱۲:۰۰'];
export function dowTrade({ shot }) {
  const t = useT(), E = k => e_(shot, k, 1e9), d50 = e_(shot, 'd50', 1), k1 = E('k1'), t2 = E('t2'), k2 = E('k2'), t3 = E('t3'), k3 = E('k3'), t4 = E('t4'), k4 = E('k4'), rs = E('rest');
  const up = sched(t, [[0.2, 0.6], [d50, 2.0], [t2 - 0.6, 3.2], [t2 + 0.6, 6.0], [t3 - 0.6, 9.6], [t3 + 0.6, 13], [t4 - 0.8, 18.4], [t4 + 0.6, 21], [rs + 2, 23.2], [rs + 8, 25]]);
  const step = t > k4 ? 4 : t > k3 ? 3 : t > k2 ? 2 : t > k1 ? 1 : 0, sl = t > k2 + 0.3 ? 44000 : 43900;
  const n = Math.min(DW.length - 1, Math.floor(up)), last = DW[Math.max(0, n)], pts = Math.round((last ? last.c : 44000) - 44000);
  const half = t > k3 + 0.4, out = t > rs;
  return <AbsoluteFill>
    <Platform x={110} y={180} w={1300} h={600} sym="US30" tf="M5" frame={TFC.M15} name="داو جونز · پنج دقیقه">
      <StructChart t={t} cs={DW} upTo={up} view={DV} w={1300} h={524}
        levels={[{ i0: 0, i1: 24, price: 44000, kind: 'high', label: 'ورود ۱۰:۰۰', at: 0.2 }, { i0: 0, i1: 24, price: 44300, kind: 'tp', label: 'هدف +۳۰۰', at: 0.3 }, ...(t > k2 + 0.3 ? [] : [{ i0: 0, i1: 24, price: 43900, kind: 'sl', label: 'حد ضرر −۱۰۰', at: 0.3, below: true }]),
          { i0: 8, i1: 24, price: 44200, kind: 'high', label: 'سقف دیروز', at: t3 - 1.2 }, { i0: 16, i1: 24, price: 44150, kind: 'choch', label: 'کف آخر شکست', at: k4 - 0.4, below: true }]}
        marks={[{ i: 5, kind: 'high', label: 'سقف جدید', at: t2 + 0.6 }]} />
      {t > k2 + 0.3 && <svg width={1300} height={524} style={{ position: 'absolute', left: 0, top: 0 }}><line x1={20} x2={DPW + 20} y1={dY(44000) + 4} y2={dY(44000) + 4} stroke={C.green} strokeWidth={4} strokeDasharray="6 6" opacity={pop(t, k2 + 0.3)} />
        <g opacity={pop(t, k2 + 0.5)} transform={`translate(${dX(7)} ${dY(44000) + 40})`}><rect x={-120} y={-22} width={240} height={42} rx={10} fill="rgba(13,17,23,0.92)" stroke={C.green} strokeWidth={2} /><text y={8} textAnchor="middle" direction="rtl" style={sv(24, 900, C.green)}>حد ضرر = ورود</text></g></svg>}
      <div style={{ position: 'absolute', left: dX(Math.max(0, Math.min(24, up - 0.5))) - 50, top: 470, width: 100, textAlign: 'center', ...txt(24, 900, C.gold2), background: 'rgba(13,17,23,0.85)', borderRadius: 8, direction: 'ltr' }}>{TM[Math.max(0, Math.min(24, Math.floor(up - 0.01)))]}</div></Platform>
    {[k1, k2, k3, k4].map((a, i) => t > a && t < a + 1.4 && <div key={i} style={{ position: 'absolute', left: 110, top: 180, width: 1300, height: 600, borderRadius: 18, boxShadow: `inset 0 0 ${70 * (1 - prog(t, a, 1.2))}px rgba(232,201,106,0.7)`, pointerEvents: 'none' }} />)}
    <div style={{ position: 'absolute', left: 1440, top: 180, width: 400, display: 'flex', flexDirection: 'column', gap: 10, ...rtl }}>
      {[['۱۰:۰۵ · −۵۰', 'لحظه ۱ · ساختار نشکسته: هیچ کاری'], ['۱۰:۲۵ · +۱۰۰', 'لحظه ۲ · حد ضرر ← ورود'], ['۱۱:۰۰ · +۲۰۰', 'لحظه ۳ · نصف معامله بسته شد'], ['۱۱:۴۰ · کف آخر شکست', 'لحظه ۴ · بقیه را بستیم']].map(([a, b], i) => { const on = step > i, cur = step === i + 1, k = pop(t, [k1, k2, k3, k4][i] - 0.2);
        return <div key={i} style={{ ...glass(cur ? C.gold : on ? C.green : 'rgba(255,255,255,0.12)'), padding: '10px 16px 12px', opacity: 0.3 + 0.7 * k, transform: `scale(${cur ? 1.03 : 1})` }}>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}><Badge text={faNum(i + 1)} size={22} /><span style={txt(24, 900, cur ? C.gold2 : C.ink)}>{a}</span></div><div style={{ ...txt(21, 800, on ? C.ink : C.mute), marginTop: 6, whiteSpace: 'normal' }}>{b}</div></div>; })}
      <div style={{ ...glass(pts >= 0 ? C.green : C.red), padding: '10px 16px 14px', opacity: pop(t, 0.4), display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={txt(24, 800, C.mute)}>{out ? 'بسته شد' : half ? 'نیمه باز' : 'باز'}</span><span style={{ fontFamily: NUM, fontWeight: 900, fontSize: 40, color: pts >= 0 ? C.green : C.red, direction: 'ltr' }}>{out ? '+1.5R' : `${pts >= 0 ? '+' : '−'}${Math.abs(pts)}`}</span></div></div>
  </AbsoluteFill>;
}
// ---- 54 (STAT). the result: the main target was not hit, but about 1.5R; no stress, by the plan ----
export function dowResult({ shot }) {
  const t = useT(), nt = e_(shot, 'notp', 0.6), r = e_(shot, 'r15', 2), cm = e_(shot, 'calm', 4), pl = e_(shot, 'plan', 5.4), v = 1.5 * ease(prog(t, r, 1.4));
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 1180, top: 230, width: 520, height: 380, ...glass('rgba(255,255,255,0.18)'), opacity: pop(t, nt), ...center, flexDirection: 'column', gap: 14, ...rtl }}>
      <span style={txt(34, 900, C.mute)}>هدف اصلی</span><span style={{ fontFamily: NUM, fontWeight: 900, fontSize: 90, color: C.mute, direction: 'ltr', textDecoration: 'line-through', textDecorationColor: C.red }}>+3R</span><span style={txt(30, 800, C.mute)}>نخورد</span></div>
    <div style={{ position: 'absolute', left: 300, top: 200, width: 760, height: 440, ...glass(C.green), opacity: pop(t, r), ...center, flexDirection: 'column', gap: 8, ...rtl, boxShadow: `0 0 ${30 + 14 * Math.sin(t * 3)}px rgba(38,166,154,0.4)` }}>
      <span style={txt(36, 900, C.ink)}>سود گرفتیم</span><span style={{ fontFamily: NUM, fontWeight: 900, fontSize: 170, color: C.green, direction: 'ltr' }}>{`+${v.toFixed(1)}R`}</span>
      <span style={txt(26, 800, C.mute)}>نصف در +۲R · نصف در +۱R</span><Glint t={t} delay={r + 1} period={3.6} r={28} /></div>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 690, ...center, gap: 26, ...rtl }}>
      <Pill text="بدون استرس" k={pop(t, cm)} size={36} tone={C.green} color={C.green} icon={<Ic n="heart" s={36} c={C.green} sw={8} />} />
      <Pill text="طبق پلن" k={pop(t, pl)} size={36} tone={C.gold} color={C.gold2} icon={<Ic n="doc" s={36} c={C.gold2} sw={8} />} /></div>
  </AbsoluteFill>;
}
// ---- 55 (UI). one last point: don't watch the one-minute chart; it is noise and pulls you to emotional decisions; set price alerts ----
export function noM1({ shot }) {
  const t = useT(), m1 = e_(shot, 'm1', 0.8), ns = e_(shot, 'noise', 2.6), em = e_(shot, 'emo', 4.2), al = e_(shot, 'alert', 6), m15 = e_(shot, 'm15', 8), gone = pop(t, al - 0.2);
  const jag = Array.from({ length: 70 }, (_, i) => [300 + i * 10, 460 + 70 * Math.sin(i * 1.7 + t * 6) * Math.sin(i * 0.43 + t * 2) * (0.5 + 0.5 * pop(t, ns)), 1]);
  return <AbsoluteFill>
    <Panel x={240} y={200} w={760} h={460} k={pop(t, 0.1) * (1 - 0.65 * gone)} title="چارت ۱ دقیقه" tone={t > em ? C.red : 'rgba(255,255,255,0.14)'} />
    <SVG style={{ opacity: pop(t, 0.2) * (1 - 0.65 * gone) }}><Path pts={jag} w={3} c={C.ink} />{t > ns && <text x={960} y={640} textAnchor="start" direction="rtl" style={sv(34, 900, C.red)} opacity={pop(t, ns)}>پر از نویز</text>}</SVG>
    {t > m1 && <div style={{ position: 'absolute', left: 260, top: 280, opacity: pop(t, m1) * (1 - gone) }}><StampLabel text="نگاه نکن" tone={C.red} at={m1} x={360} y={60} size={48} rot={-8} /></div>}
    <div style={{ position: 'absolute', left: 300, top: 680, ...txt(30, 900, C.red), opacity: pop(t, em) * (1 - gone), ...rtl }}>← تصمیم‌های احساسی</div>
    <SVG><Bell x={1330} y={380} s={1.6} k={pop(t, al)} ring={t > al ? clamp((t - al) / 1.2) : 0} /></SVG>
    <div style={{ position: 'absolute', left: 1100, top: 500, width: 460, ...center, opacity: pop(t, al) }}><Pill text="هشدار قیمت بگذار" k={1} size={34} tone={C.gold} color={C.gold2} /></div>
    <SVG><Clock x={1330} y={720} r={70} h={10} m={15 * Math.floor(clamp((t - m15) / 3) * 4)} k={pop(t, m15)} /></SVG>
    <div style={{ position: 'absolute', left: 1440, top: 690, ...txt(32, 900, C.ink), opacity: pop(t, m15), ...rtl }}>هر ۱۵ دقیقه یک نگاه</div>
  </AbsoluteFill>;
}
