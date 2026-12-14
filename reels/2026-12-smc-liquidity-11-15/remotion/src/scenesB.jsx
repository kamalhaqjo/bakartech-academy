// Scenes of the liquidity chapter, part B: the end of part 2, parts 3 to 5 and the ending (the 6-step routine, the replay practice, the
// next chapter, the call to action and the end card with the owner's photo in a gold circle).
import React from 'react';
import { Img, staticFile } from 'remotion';
import { C, FA, NUM, tone, ent, mv, clamp, fa, useT, useEv, center, panel, Panel, Headline, Chip, Stamp, Mark, Icon, Counter, seeded } from './kit.jsx';
import { Chart as ChartBox, SCandle } from './chart.jsx';
import { Txt } from './scenesA.jsx';
import { useShot } from './kit.jsx';
const svgFull = { position: 'absolute', inset: 0 };

// ---------- S35: the 10-candle window after a sweep ----------
export function Window10() {
  const t = useT(), ev = useEv(), fill = clamp((t - ev('look')) / 3.2) * 10, ly = 420;
  return <>
    <Headline text="بعد از جاروکردن؟" at={ev('q')} y={124} size={44} />
    <Chip text="اینجا هم پیش‌بینی نمی‌کنیم" at={ev('np')} x={1500} y={240} color={C.red} size={30} />
    <Panel at={0} x={140} y={300} w={1640} h={560} />
    <svg width={1920} height={1080} style={svgFull}>
      <line x1={180} x2={1740} y1={ly} y2={ly} stroke={C.gold} strokeWidth={3.5} />
      {[0, 1, 2, 3].map(i => <SCandle key={i} x={240 + i * 80} o={640 - i * 30} c={580 - i * 34} h={560 - i * 34} l={670 - i * 30} w={44} />)}
      <SCandle x={580} o={500} c={470} h={340} l={520} w={56} />
      <rect x={640} y={330} width={1060 * mv(t, ev('w'), 0.9)} height={480} rx={16} fill={C.gold} fillOpacity={0.05} stroke={C.gold} strokeOpacity={0.6} strokeDasharray="10 8" />
      {Array.from({ length: 10 }, (_, i) => { const q = clamp(fill - i), x = 700 + i * 102, s = seeded(70 + i)(), o = 480 + i * 12 + s * 30, c = o + (s - 0.4) * 80;
        return q > 0 ? <SCandle key={i} x={x} o={o} c={c} h={Math.min(o, c) - 24} l={Math.max(o, c) + 26} w={46} k={q} /> : null; })}
    </svg>
    <Chip text="جاروکردن" at={0.4} x={580} y={300} color={C.purple} size={28} solid />
    {Array.from({ length: 10 }, (_, i) => <Txt key={i} at={ev('w') + 0.3 + i * 0.05} x={700 + i * 102} y={790} size={26} color={clamp(fill - i) > 0 ? C.gold : C.mute}>{fa(i + 1)}</Txt>)}
    <Txt at={ev('w') + 0.4} x={1170} y={370} size={32} color={C.gold}>پنجرهٔ ۱۰ کندلی · فصل قبل</Txt>
    <Chip text="یکی از ۳ نتیجه را ثبت کن" at={ev('rec')} x={960} y={900} color={C.gold} size={34} solid />
  </>;
}

// ---------- S36: the three outcomes ----------
export function Outcomes3() {
  const t = useT(), ev = useEv();
  const card = (j, k, title, draw, col) => { const q = ent(t, ev(k), 0.55), x = 1380 - j * 560, d = mv(t, ev(k) + 0.3, 1.2);
    return <div key={j} style={{ position: 'absolute', left: x - 250, top: 230, width: 500, height: 600, ...panel(col + 'AA'), opacity: q, transform: `translateY(${(1 - q) * 40}px)` }}>
      <div style={{ position: 'absolute', right: 26, top: 22, fontFamily: FA, fontWeight: 900, fontSize: 30, color: col }}>{`نتیجهٔ ${['اول', 'دوم', 'سوم'][j]}`}</div>
      <div style={{ position: 'absolute', left: 22, top: 14 }}><Mark kind="tick" at={ev(k) + 0.9} x={30} y={30} size={56} /></div>
      <svg width={500} height={380} style={{ position: 'absolute', left: 0, top: 70 }}>
        <line x1={30} x2={470} y1={110} y2={110} stroke={C.gold} strokeWidth={3} /><line x1={30} x2={470} y1={320} y2={320} stroke={C.gold} strokeWidth={2} strokeDasharray="8 8" opacity={0.6} />
        <path d={draw} fill="none" stroke={col} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - d} />
      </svg>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 480, textAlign: 'center', fontFamily: FA, fontWeight: 800, fontSize: 36, color: C.ink, direction: 'rtl', padding: '0 20px' }}>{title}</div>
    </div>; };
  return <>
    <Headline text="سه نتیجهٔ ممکن" at={0.1} y={124} size={44} />
    {card(0, 'o1', 'رفت سمت مخالف، نقدینگی آن طرف', 'M60,90 C140,60 160,200 240,250 S380,330 430,335', C.purple)}
    {card(1, 'o2', 'برگشت و سطح را شکست', 'M60,90 C140,60 180,220 250,200 S350,60 430,30', C.blue)}
    {card(2, 'o3', 'نامشخص ماند', 'M60,90 C120,150 160,130 210,170 S290,140 330,180 S400,150 430,170', C.mute)}
  </>;
}

// ---------- S37: fifty samples instead of a guess ----------
export function Tally50() {
  const t = useT(), ev = useEv(), f = clamp((t - ev('n50')) / 3.4) * 50, cols = [C.purple, C.blue, 'rgba(241,245,251,0.4)'];
  const kind = i => { const r = seeded(300 + i)(); return r < 0.54 ? 0 : r < 0.82 ? 1 : 2; };
  const cnt = [0, 0, 0]; for (let i = 0; i < 50; i++) cnt[kind(i)]++;
  const bars = mv(t, ev('know'), 1.2), most = ent(t, ev('most'), 0.5);
  return <>
    <Headline text="چرا ثبت مهم است؟" at={ev('why')} y={124} size={44} />
    <Panel at={0} x={980} y={230} w={780} h={560} />
    {Array.from({ length: 50 }, (_, i) => { const q = clamp(f - i), r = Math.floor(i / 10), c = i % 10;
      return <div key={i} style={{ position: 'absolute', left: 1700 - c * 68 - 50, top: 270 + r * 90, width: 50, height: 66, borderRadius: 10, background: q > 0 ? cols[kind(i)] : 'rgba(241,245,251,0.06)',
        opacity: 0.35 + 0.65 * q, transform: `scale(${0.8 + 0.2 * q})` }} />; })}
    <div style={{ position: 'absolute', left: 1370, top: 760, transform: 'translateX(-50%)', fontFamily: FA, fontWeight: 900, fontSize: 44, color: C.gold, direction: 'rtl', whiteSpace: 'nowrap', opacity: ent(t, ev('n50'), 0.4) }}>
      <Counter to={50} at={ev('n50')} dur={3.4} style={{ fontSize: 56 }} /> نمونه</div>
    <Chip text="حدس ✗" at={ev('guess')} x={1370} y={180} color={C.red} size={32} />
    {['جاروکردن ← سمت مخالف', 'برگشت و شکست', 'نامشخص'].map((s, j) => { const w = 520 * cnt[j] / 50 * bars * 1.6, hl = j === 0 ? most : 0;
      return <div key={j} style={{ position: 'absolute', left: 180, top: 300 + j * 150, opacity: ent(t, ev('know') + j * 0.15, 0.4), direction: 'rtl', width: 700 }}>
        <div style={{ fontFamily: FA, fontWeight: 800, fontSize: 32, color: C.ink, textAlign: 'right' }}>{s}</div>
        <div style={{ marginTop: 12, height: 44, width: w, marginLeft: 'auto', borderRadius: 10, background: cols[j], boxShadow: hl ? `0 0 ${30 * hl}px ${C.gold}` : 'none', border: hl ? `2px solid ${C.gold}` : 'none' }} />
      </div>; })}
    <Chip text="روی نماد و تایم فریم خودت، بیشتر کدام؟" at={ev('most')} x={540} y={800} color={C.gold} size={30} />
  </>;
}

// ---------- S38: mistake 1, a label before the close ----------
export function Mistake1() {
  const t = useT(), ev = useEv(), live = Math.sin(t * 2.2) * 0.5 + 0.5, rem = Math.max(0, 42 - Math.floor(Math.max(0, t - ev('m1'))));
  const ring = clamp((t - ev('m1')) / 12);
  return <>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 120, ...center, gap: 22, direction: 'rtl', opacity: ent(t, ev('two'), 0.5) }}>
      <Icon name="warn" size={60} color={C.gold} at={ev('two')} />
      <div style={{ fontFamily: FA, fontWeight: 900, fontSize: 50, color: C.ink }}>دو اشتباه رایج</div>
      {['۱', '۲'].map((n, i) => <div key={i} style={{ width: 54, height: 54, borderRadius: 27, ...center, border: `2px solid ${C.gold}`, color: i === 0 ? '#0B1626' : C.gold, background: i === 0 ? C.gold : 'none', fontFamily: FA, fontWeight: 900, fontSize: 30 }}>{n}</div>)}
    </div>
    <Panel at={ev('m1')} x={180} y={240} w={980} h={620} edge={C.red + '88'}>
      <svg width={980} height={620} style={{ position: 'absolute', inset: 0 }}>
        <line x1={40} x2={940} y1={230} y2={230} stroke={C.gold} strokeWidth={3.5} />
        {[0, 1, 2].map(i => <SCandle key={i} x={140 + i * 100} o={470 - i * 30} c={410 - i * 30} h={390 - i * 30} l={500 - i * 30} w={56} />)}
        <SCandle x={560} o={360} c={300 - 40 * live} h={160 - 20 * live} l={380} w={90} />
        <circle cx={800} cy={420} r={70} fill="none" stroke="rgba(241,245,251,0.12)" strokeWidth={10} />
        <circle cx={800} cy={420} r={70} fill="none" stroke={C.gold} strokeWidth={10} pathLength={1} strokeDasharray={1} strokeDashoffset={ring} transform="rotate(-90 800 420)" />
      </svg>
      <div style={{ position: 'absolute', left: 800, top: 420, transform: 'translate(-50%,-50%)', fontFamily: NUM, fontWeight: 600, fontSize: 34, color: C.ink }}>{`00:${String(rem).padStart(2, '0')}`}</div>
      <div style={{ position: 'absolute', left: 800, top: 520, transform: 'translateX(-50%)', fontFamily: FA, fontWeight: 800, fontSize: 30, color: C.red, whiteSpace: 'nowrap' }}>هنوز بسته نشده</div>
      <div style={{ position: 'absolute', left: 560, top: 92, transform: 'translateX(-50%)', padding: '4px 18px 8px', borderRadius: 12, background: C.purple, color: '#0B1626', fontFamily: FA, fontWeight: 900, fontSize: 30, opacity: ent(t, ev('m1') + 0.8, 0.4) }}>جاروکردن؟</div>
      <div style={{ position: 'absolute', left: 520, top: 74 }}><Mark kind="cross" at={ev('m1') + 1.5} x={110} y={30} size={56} /></div>
    </Panel>
    <Txt at={ev('m1') + 0.3} x={1500} y={330} size={40} color={C.red}>اشتباه اول</Txt>
    <Txt at={ev('m1') + 0.5} x={1500} y={410} size={34} color={C.ink}>هر سایه = جاروکردن؟</Txt>
    <div style={{ position: 'absolute', left: 1500, top: 600, transform: 'translate(-50%,-50%)', opacity: ent(t, ev('wait'), 0.5), ...center, flexDirection: 'column', gap: 12 }}>
      <Icon name="hourglass" size={90} color={C.gold} at={ev('wait')} />
      <div style={{ fontFamily: FA, fontWeight: 900, fontSize: 40, color: C.gold, whiteSpace: 'nowrap', direction: 'rtl' }}>تا کندل بسته نشده،</div>
      <div style={{ fontFamily: FA, fontWeight: 900, fontSize: 40, color: C.gold, whiteSpace: 'nowrap', direction: 'rtl' }}>هیچ برچسبی نزن</div>
    </div>
  </>;
}

// ---------- S39: mistake 2, a sweep is not an entry order ----------
export function NotEntry() {
  const t = useT(), ev = useEv(), x = mv(t, ev('fast') + 0.8, 0.5);
  return <>
    <Txt at={ev('m2')} x={960} y={140} size={44} color={C.red} weight={900}>اشتباه دوم: ورودِ فوری</Txt>
    <Panel at={0.1} x={980} y={230} w={780} h={560} edge={C.gold + '77'}>
      <div style={{ position: 'absolute', right: 34, top: 26, display: 'flex', alignItems: 'center', gap: 14, direction: 'rtl' }}><Icon name="book" size={54} color={C.gold} at={0.2} />
        <div style={{ fontFamily: FA, fontWeight: 900, fontSize: 40, color: C.ink }}>دفتر ثبت</div></div>
      {[['جاروکردن سقف ۱۱۰', 'rec'], ['ده کندل بعد: در حال ثبت', 'rec']].map(([s, k], j) => <div key={j} style={{ position: 'absolute', right: 34, left: 34, top: 130 + j * 96, height: 76, borderBottom: '1px solid rgba(241,245,251,0.08)',
        display: 'flex', alignItems: 'center', gap: 18, direction: 'rtl', opacity: ent(t, ev(k) + j * 0.4, 0.45) }}>
        <span style={{ fontFamily: NUM, fontWeight: 600, fontSize: 26, color: C.mute }}>{j ? '14:33' : '14:32'}</span><span style={{ fontFamily: FA, fontWeight: 800, fontSize: 34, color: C.ink }}>{s}</span>
        <span style={{ marginRight: 'auto', color: C.green, fontFamily: FA, fontWeight: 800, fontSize: 28 }}>ثبت شد ✓</span></div>)}
      <div style={{ position: 'absolute', right: 34, top: 360, fontFamily: FA, fontWeight: 800, fontSize: 32, color: C.gold, direction: 'rtl', opacity: ent(t, ev('rec') + 0.8, 0.4) }}>یک اتفاقِ ثبت‌شده</div>
    </Panel>
    <div style={{ position: 'absolute', left: 230, top: 330, width: 580, height: 150, borderRadius: 26, background: 'linear-gradient(180deg,#C2414F,#93303C)', ...center, opacity: ent(t, ev('fast'), 0.45),
      fontFamily: FA, fontWeight: 900, fontSize: 54, color: '#fff', direction: 'rtl', boxShadow: '0 18px 40px rgba(0,0,0,0.4)', filter: `grayscale(${x})` }}>ورود فوری · فروش</div>
    <svg width={1920} height={1080} style={svgFull}><line x1={210} y1={500} x2={210 + 620 * x} y2={500 - 190 * x} stroke={C.red} strokeWidth={8} strokeLinecap="round" /></svg>
    <Stamp text="دستور ورود نیست" at={ev('no')} x={520} y={640} color={C.red} size={66} rot={-4} />
    <Chip text="ورود: قانون و تأیید خودش · فصل‌های بعد" at={ev('later')} x={960} y={880} color={C.blue} size={32} />
  </>;
}

// ---------- S40: the part in three formulas ----------
export function Formula() {
  const t = useT(), ev = useEv();
  const row = (j, k, mini, lhs, rhs, col) => { const q = ent(t, ev(k), 0.5), d = mv(t, ev(k) + 0.2, 0.8);
    return <div key={j} style={{ position: 'absolute', left: 200, right: 200, top: 260 + j * 200, height: 160, ...panel(col + '77'), opacity: q, transform: `translateX(${(1 - q) * -40}px)`, display: 'flex', alignItems: 'center', direction: 'rtl', padding: '0 34px', gap: 30 }}>
      <svg width={120} height={140} style={{ flex: 'none' }}><line x1={8} x2={112} y1={54} y2={54} stroke={C.gold} strokeWidth={2.5} />{mini(d)}</svg>
      <div style={{ fontFamily: FA, fontWeight: 800, fontSize: 40, color: C.ink, whiteSpace: 'nowrap' }}>{lhs}</div>
      <div style={{ fontFamily: NUM, fontWeight: 600, fontSize: 56, color: C.gold }}>=</div>
      <div style={{ marginRight: 'auto', padding: '8px 28px 12px', borderRadius: 16, background: col, color: '#0B1626', fontFamily: FA, fontWeight: 900, fontSize: 42, whiteSpace: 'nowrap' }}>{rhs}</div>
    </div>; };
  return <>
    <Headline text="خلاصهٔ قسمت دوم" at={ev('s')} y={124} size={44} />
    {row(0, 'f1', d => <SCandle x={60} o={100} c={100 - 30 * d} h={100 - 80 * d} l={115} w={30} />, 'سایه آن طرف، بدنه این طرف', 'جاروکردن', C.purple)}
    {row(1, 'f2', d => <SCandle x={60} o={110} c={110 - 80 * d} h={110 - 95 * d} l={120} w={30} />, 'بدنه آن طرف', 'شکست', C.blue)}
    {row(2, 'f3', d => <><SCandle x={40} o={100} c={100 - 70 * Math.min(1, 2 * d)} h={20} l={110} w={26} />{d > 0.5 && <SCandle x={84} o={40} c={40 + 70 * (2 * d - 1)} h={30} l={120} w={26} />}</>, 'بدنه آن طرف، کندل بعدی برگشت', 'شکست ناموفق', C.purple)}
  </>;
}

// ---------- S42: external and internal structure (lesson 8) ----------
const ZZ = [[260, 700], [420, 300], [560, 560], [680, 430], [800, 620], [940, 470], [1060, 650], [1200, 500], [1330, 760], [1480, 560], [1660, 640]];
export function Structure() {
  const t = useT(), ev = useEv(), d = mv(t, 0.2, 2.2), ext = mv(t, ev('ext'), 0.8), int = mv(t, ev('int'), 0.8), both = ent(t, ev('both'), 0.6);
  const n = Math.max(2, Math.ceil(ZZ.length * d)), path = ZZ.slice(0, n).map((p, i) => `${i ? 'L' : 'M'}${p[0]},${p[1]}`).join(' ');
  return <>
    <Headline text="ساختار خارجی و داخلی" at={0.1} y={124} size={44} />
    <Chip text="درس ۸" at={ev('l8')} x={1640} y={200} color={C.blue} size={30} />
    <svg width={1920} height={1080} style={svgFull}>
      <rect x={220} y={210 - 80 * both} width={1480} height={80 * both} fill={C.purple} fillOpacity={0.15} />
      <rect x={220} y={790} width={1480} height={80 * both} fill={C.purple} fillOpacity={0.15} />
      <line x1={220} x2={220 + 1480 * ext} y1={300} y2={300} stroke={C.gold} strokeWidth={6} />
      <line x1={220} x2={220 + 1480 * ext} y1={760} y2={760} stroke={C.gold} strokeWidth={6} />
      {[[680, 430], [940, 470], [1200, 500]].map(([x, y], i) => <line key={'h' + i} x1={x} x2={x + 420 * int} y1={y} y2={y} stroke={C.blue} strokeWidth={2.5} />)}
      {[[560, 560], [800, 620], [1060, 650]].map(([x, y], i) => <line key={'l' + i} x1={x} x2={x + 420 * int} y1={y} y2={y} stroke={C.blue} strokeWidth={2.5} />)}
      <path d={path} fill="none" stroke={C.ink} strokeOpacity={0.85} strokeWidth={4} strokeLinejoin="round" />
      {[[680, 430], [940, 470], [1200, 500], [560, 560], [800, 620], [1060, 650]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={9 * int} fill={C.blue} />)}
      {[[420, 300], [1330, 760]].map(([x, y], i) => <circle key={'e' + i} cx={x} cy={y} r={14 * ext} fill={C.gold} />)}
    </svg>
    <Txt at={ev('ext') + 0.4} x={1700} y={268} anchor="right" size={32} color={C.gold}>ساختار خارجی · سقف اصلی</Txt>
    <Txt at={ev('ext') + 0.6} x={1700} y={800} anchor="right" size={32} color={C.gold}>ساختار خارجی · کف اصلی</Txt>
    <Txt at={ev('int') + 0.4} x={1300} y={395} anchor="left" size={30} color={C.blue}>ساختار داخلی</Txt>
    <Chip text="نقدینگی هم: خارجی و داخلی" at={ev('both')} x={960} y={900} color={C.purple} size={34} solid />
  </>;
}

// ---------- S44, S45: the range 100-120 ----------
const RY = p => 880 - (p - 97) / 26 * 640;               // price -> y for the range ladder
const RLV = [[120, 'سقف اصلی ۱۲۰', 'ext'], [100, 'کف اصلی ۱۰۰', 'ext'], [115, 'سقف کوچک ۱۱۵', 'hi'], [112, 'سقف کوچک ۱۱۲', 'hi'], [108, 'کف کوچک ۱۰۸', 'lo'], [105, 'کف کوچک ۱۰۵', 'lo']];
function Ladder({ x0 = 300, x1 = 1500, at, taken = {}, glow = {} }) {
  const t = useT();
  return <>
    <svg width={1920} height={1080} style={svgFull}>
      {[97, 100, 105, 108, 110, 112, 115, 120, 123].map(p => <text key={p} x={x0 - 30} y={RY(p) + 8} textAnchor="end" fill="rgba(241,245,251,0.35)" fontFamily={NUM} fontSize={20}>{p}</text>)}
      {RLV.map(([p, , kind], j) => { const q = mv(t, at[kind], 0.8), tk = taken[p] != null ? mv(t, taken[p], 0.5) : 0, th = kind === 'ext', col = th ? C.gold : C.blue, g = glow[p] != null ? ent(t, glow[p], 0.5) : 0;
        return <g key={j}>{g > 0 && <line x1={x0} x2={x1} y1={RY(p)} y2={RY(p)} stroke={col} strokeWidth={14} opacity={0.25 * g} />}
          <line x1={x0} x2={x0 + (x1 - x0) * q} y1={RY(p)} y2={RY(p)} stroke={tk > 0.5 ? 'rgba(241,245,251,0.35)' : col} strokeWidth={th ? 6 : 2.5} /></g>; })}
    </svg>
    {RLV.map(([p, lab, kind], j) => { const tk = taken[p] != null ? ent(t, taken[p], 0.4) : 0; return <Txt key={j} at={at[kind] + 0.3} x={x1 + 20} y={RY(p)} anchor="left" size={26} color={tk > 0.5 ? C.mute : kind === 'ext' ? C.gold : C.blue}>{tk > 0.5 ? 'گرفته‌شده' : lab}</Txt>; })}
  </>;
}
export function Range() {
  const t = useT(), ev = useEv(), ex = mv(t, ev('ext'), 0.8), it = mv(t, ev('int'), 0.8), box = mv(t, ev('box'), 0.8);
  const P = [[320, RY(110)], [420, RY(114.6)], [520, RY(108.4)], [640, RY(112)], [760, RY(105.3)], [880, RY(111.6)], [1000, RY(107.8)], [1120, RY(114.8)], [1240, RY(108.2)], [1360, RY(111.4)], [1480, RY(109)]];
  const n = Math.max(2, Math.ceil(P.length * mv(t, 0.2, 6))), path = P.slice(0, n).map((p, i) => `${i ? 'L' : 'M'}${p[0]},${p[1]}`).join(' ');
  return <>
    <Headline text="محدودهٔ اصلی: ۱۰۰ تا ۱۲۰" at={ev('box')} y={124} size={42} />
    <svg width={1920} height={1080} style={svgFull}>
      <rect x={300} y={RY(120)} width={1200 * box} height={RY(100) - RY(120)} fill={C.gold} fillOpacity={0.04} />
      <rect x={300} y={RY(123)} width={1200} height={(RY(120) - RY(123))} fill={C.gold} fillOpacity={0.22 * ex} />
      <rect x={300} y={RY(100)} width={1200} height={(RY(97) - RY(100))} fill={C.gold} fillOpacity={0.22 * ex} />
      {[115, 112].map(p => <rect key={p} x={300} y={RY(p + 1)} width={1200} height={RY(p) - RY(p + 1)} fill={C.blue} fillOpacity={0.16 * it} />)}
      {[108, 105].map(p => <rect key={p} x={300} y={RY(p)} width={1200} height={RY(p - 1) - RY(p)} fill={C.blue} fillOpacity={0.16 * it} />)}
      <path d={path} fill="none" stroke={C.ink} strokeOpacity={0.55} strokeWidth={3} strokeLinejoin="round" />
    </svg>
    <Ladder at={{ ext: ev('box'), hi: ev('hi'), lo: ev('lo') }} />
    <Chip text="نقدینگی خارجی: بالای ۱۲۰ و زیر ۱۰۰" at={ev('ext')} x={900} y={RY(121.6)} color={C.gold} size={28} solid />
    <Chip text="نقدینگی داخلی: ۱۱۲، ۱۱۵، ۱۰۵، ۱۰۸" at={ev('int')} x={900} y={RY(98.4)} color={C.blue} size={28} solid />
  </>;
}
export function RangePath() {
  const t = useT(), ev = useEv(), g = ev('go'), o = ev('one');
  const P = [[320, 110], [440, 108.6], [560, 107.6], [640, 112.4], [760, 111], [860, 104.6], [980, 110.6], [1080, 115.4], [1200, 117.8], [1300, 120.8]];
  const tk = { 108: o + 0.3, 112: o + 1.4, 105: o + 2.6, 115: o + 3.8 };
  const d = mv(t, g, Math.max(3, ev('ext') - g + 1.6)), n = Math.max(2, Math.ceil(P.length * d)), path = P.slice(0, n).map((p, i) => `${i ? 'L' : 'M'}${p[0]},${RY(p[1])}`).join(' ');
  const back = mv(t, ev('back'), 1.6);
  return <>
    <Headline text="رفت‌وآمد بین داخلی و خارجی" at={ev('why')} y={124} size={42} />
    <Ladder at={{ ext: 0, hi: 0.1, lo: 0.2 }} taken={tk} glow={{ 120: ev('ext') }} />
    <svg width={1920} height={1080} style={svgFull}>
      <path d={path} fill="none" stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />
      <path d={`M1300,${RY(120.8)} C1380,${RY(121.5)} 1420,${RY(116)} 1480,${RY(113)}`} fill="none" stroke={C.purple} strokeWidth={5} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - back} />
    </svg>
    <Chip text="اول داخلی‌ها، یکی یکی" at={ev('one')} x={760} y={RY(101.8)} color={C.blue} size={30} />
    <Chip text="بعد خارجی" at={ev('ext')} x={1180} y={RY(122.2)} color={C.gold} size={30} solid />
    <Chip text="یا برگشت به داخل" at={ev('back')} x={1500} y={RY(110.6)} color={C.purple} size={28} />
  </>;
}

// ---------- S46: the questions a map lets you ask ----------
export function Question() {
  const t = useT(), ev = useEv(), sw = Math.sin(t * 0.9) * 8;
  const q = (k, y, s) => { const a = ent(t, ev(k), 0.5); return <div style={{ position: 'absolute', left: 860, top: y, width: 900, height: 130, ...panel(C.blue + '88'), opacity: a, transform: `translateX(${(1 - a) * 30}px)`, display: 'flex', alignItems: 'center', gap: 22, padding: '0 34px', direction: 'rtl' }}>
    <div style={{ fontFamily: FA, fontWeight: 900, fontSize: 60, color: C.gold }}>؟</div><div style={{ fontFamily: FA, fontWeight: 800, fontSize: 40, color: C.ink, whiteSpace: 'nowrap' }}>{s}</div></div>; };
  return <>
    <Chip text="احتمال، نه قانون قطعی" at={ev('p')} x={960} y={150} color={C.red} size={32} />
    <div style={{ position: 'absolute', left: 230, top: 300, width: 480, height: 480, borderRadius: 240, ...panel(C.gold + '77'), opacity: ent(t, ev('p') + 0.7, 0.6) }}>
      <svg width={480} height={480}>
        {Array.from({ length: 24 }, (_, i) => <line key={i} x1={240} y1={30} x2={240} y2={i % 6 ? 46 : 62} stroke={C.gold} strokeOpacity={0.5} strokeWidth={2} transform={`rotate(${i * 15} 240 240)`} />)}
        <g transform={`rotate(${25 + sw} 240 240)`}><path d="M240,90 L262,240 L240,390 L218,240 Z" fill={C.gold} fillOpacity={0.85} /><path d="M240,240 L262,240 L240,390 L218,240 Z" fill={C.blue} /></g>
        <circle cx={240} cy={240} r={14} fill="#0B1626" stroke={C.gold} strokeWidth={3} />
      </svg>
    </div>
    <Txt at={ev('know') + 0.3} x={470} y={830} size={32} color={C.mute}>کدام داخلی، کدام خارجی</Txt>
    {q('q1', 330, 'قیمت الان از کجا آمده؟')}
    {q('q2', 510, 'به سمت کدام نقدینگی فعال می‌رود؟')}
  </>;
}

// ---------- S47: the marking rule of part 3 ----------
export function MarkRows() {
  const t = useT(), ev = useEv(), th = mv(t, ev('thick'), 0.9), tn = mv(t, ev('thin'), 0.9);
  const row = (j, k, n, a, b, col) => { const q = ent(t, ev(k), 0.5); return <div key={j} style={{ position: 'absolute', right: 160, top: 300 + j * 230, width: 820, height: 190, ...panel(col + '88'), opacity: q, transform: `translateX(${(1 - q) * -30}px)`, direction: 'rtl' }}>
    <div style={{ position: 'absolute', right: 30, top: 30, width: 60, height: 60, borderRadius: 30, border: `2px solid ${col}`, ...center, fontFamily: FA, fontWeight: 900, fontSize: 32, color: col }}>{n}</div>
    <div style={{ position: 'absolute', right: 116, top: 30, fontFamily: FA, fontWeight: 900, fontSize: 40, color: C.ink }}>{a}</div>
    <div style={{ position: 'absolute', right: 116, top: 100, fontFamily: FA, fontWeight: 700, fontSize: 32, color: C.mute }}>{b}</div></div>; };
  return <>
    <Headline text="قانون علامت‌گذاری قسمت سوم" at={0.1} y={124} size={42} />
    {row(0, 'r1', '۱', 'تایم فریم بالاتر', 'سقف و کف اصلی ← خط ضخیم', C.gold)}
    {row(1, 'r2', '۲', 'تایم فریم پایین‌تر', 'سقف و کف داخل محدوده ← خط نازک', C.blue)}
    <Panel at={0.2} x={160} y={300} w={780} h={420} />
    <svg width={1920} height={1080} style={svgFull}>
      <line x1={200} x2={200 + 600 * th} y1={380} y2={380} stroke={C.gold} strokeWidth={7} />
      <line x1={200} x2={200 + 600 * th} y1={650} y2={650} stroke={C.gold} strokeWidth={7} />
      {[450, 500, 560, 600].map((y, i) => <line key={i} x1={260} x2={260 + 520 * tn} y1={y} y2={y} stroke={C.blue} strokeWidth={2.5} />)}
    </svg>
    <Chip text="خارجی" at={ev('thick') + 0.5} x={860} y={380} color={C.gold} size={28} solid />
    <Chip text="داخلی" at={ev('thin') + 0.5} x={860} y={525} color={C.blue} size={28} solid />
  </>;
}

// ---------- S51: mixed timeframes make a chart full of meaningless lines ----------
export function Mess() {
  const t = useT(), ev = useEv(), clean = mv(t, ev('pair'), 0.9), R = seeded(808);
  const lines = React.useMemo(() => Array.from({ length: 26 }, () => ({ y: 250 + R() * 520, w: 300 + R() * 600, x: 200 + R() * 300, c: R() })), []);
  return <>
    <Txt at={ev('mix')} x={1440} y={150} size={42} color={C.red} weight={900}>اشتباه رایج: قاطی‌کردن تایم فریم‌ها</Txt>
    <Panel at={0} x={140} y={220} w={1100} h={650} edge={clean > 0.5 ? C.green + '88' : C.red + '88'} />
    <svg width={1920} height={1080} style={svgFull}>
      {lines.map((l, i) => { const a = i < 8 ? ev('d') : i < 18 ? ev('m1') : ev('mess') - 0.4, q = ent(t, a + (i % 8) * 0.06, 0.4) * (1 - clean);
        return <line key={i} x1={l.x} x2={l.x + l.w} y1={l.y} y2={l.y} stroke={l.c < 0.4 ? C.red : l.c < 0.7 ? C.gold : C.blue} strokeOpacity={0.55} strokeWidth={i < 8 ? 4 : 1.6} opacity={q} />; })}
      <g opacity={clean}>
        <line x1={200} x2={1180} y1={320} y2={320} stroke={C.gold} strokeWidth={6} /><line x1={200} x2={1180} y1={780} y2={780} stroke={C.gold} strokeWidth={6} />
        {[440, 520, 610, 690].map((y, i) => <line key={i} x1={300} x2={1100} y1={y} y2={y} stroke={C.blue} strokeWidth={2.5} />)}
      </g>
    </svg>
    <Chip text="روزانه" at={ev('d')} x={1400} y={300} color={C.gold} size={30} style={{ filter: `opacity(${1 - clean})` }} />
    <Chip text="۱ دقیقه‌ای" at={ev('m1')} x={1620} y={300} color={C.blue} size={30} style={{ filter: `opacity(${1 - clean})` }} />
    <div style={{ opacity: 1 - clean }}><Stamp text="پر از خط، بی‌معنا" at={ev('mess')} x={690} y={540} color={C.red} size={64} rot={-5} /></div>
    <Chip text="یک جفت تایم فریم، همیشه" at={ev('pair')} x={1510} y={470} color={C.green} size={34} />
    <Chip text="۴ ساعته ← خارجی" at={ev('ex')} x={1510} y={580} color={C.gold} size={32} solid />
    <Chip text="۱۵ دقیقه ← داخلی" at={ev('ex') + 0.6} x={1510} y={680} color={C.blue} size={32} solid />
  </>;
}

// ---------- S53: levels everyone sees ----------
export function Crowd() {
  const t = useT(), ev = useEv(), ly = 560;
  const P = React.useMemo(() => Array.from({ length: 16 }, (_, k) => ({ x: 260 + (k % 8) * 190 + (Math.floor(k / 8) ? 95 : 0), y: Math.floor(k / 8) ? 800 : 300 })), []);
  return <>
    <Headline text="سطح‌هایی که همه می‌بینند" at={0.1} y={124} size={42} />
    <svg width={1920} height={1080} style={svgFull}>
      <line x1={200} x2={1720} y1={ly} y2={ly} stroke={C.purple} strokeWidth={4} strokeDasharray="16 10" />
      {P.map((p, k) => { const q = ent(t, ev('all') + k * 0.06, 0.4); return <line key={k} x1={p.x} y1={p.y + (p.y < ly ? 40 : -40)} x2={p.x + 20} y2={ly} stroke={C.gold} strokeOpacity={0.18 * q} strokeWidth={1.5} strokeDasharray="4 6" />; })}
      {Array.from({ length: 14 }, (_, k) => { const q = ent(t, ev('orders') + k * 0.08, 0.4); return <rect key={k} x={300 + k * 96} y={ly - 46 - (k % 2) * 40 + (1 - q) * -20} width={70} height={30} rx={7} fill="rgba(16,36,59,0.95)" stroke={C.purple} strokeWidth={1.5} opacity={q} />; })}
    </svg>
    {P.map((p, k) => <Icon key={k} name={k % 3 ? 'eye' : 'user'} x={p.x} y={p.y} size={56} color={k % 4 === 0 ? C.blue : C.ink} at={ev('all') + k * 0.06} sw={3} />)}
    <Chip text="حتی بدون اسمارت مانی" at={ev('even')} x={1500} y={190} color={C.blue} size={30} />
    <Chip text="سفارش‌های زیاد دور آن‌ها" at={ev('orders')} x={600} y={ly + 60} color={C.purple} size={30} />
    <div style={{ position: 'absolute', left: 1500, top: ly + 120, transform: 'translateX(-50%)', display: 'flex', alignItems: 'center', gap: 14, direction: 'rtl', opacity: ent(t, ev('time'), 0.5) }}>
      <Icon name="clock" size={64} color={C.gold} at={ev('time')} /><span style={{ fontFamily: FA, fontWeight: 900, fontSize: 40, color: C.gold }}>بر اساس زمان</span></div>
  </>;
}

// ---------- S54, S55: the previous day's and the previous week's candle ----------
export function DayCandle() {
  const t = useT(), ev = useEv(), k = mv(t, ev('look'), 0.9), hi = mv(t, ev('hi'), 0.9), lo = mv(t, ev('lo'), 0.9);
  return <>
    <Headline text="سقف و کف روز قبل" at={ev('l1')} y={124} size={44} />
    <Panel at={0} x={160} y={220} w={1600} h={640} />
    <div style={{ position: 'absolute', left: 560, top: 220, width: 2, height: 640, background: 'rgba(241,245,251,0.12)' }} />
    <Txt at={0.2} x={360} y={260} size={30} color={C.mute}>دیروز · کندل روزانه</Txt>
    <Txt at={0.3} x={1160} y={260} size={30} color={C.mute}>امروز</Txt>
    <svg width={1920} height={1080} style={svgFull}>
      <SCandle x={360} o={680} c={440} h={340} l={760} w={130} k={k} />
      <line x1={360} x2={360 + 1340 * hi} y1={340} y2={340} stroke={C.purple} strokeWidth={4} strokeDasharray="14 9" />
      <line x1={360} x2={360 + 1340 * lo} y1={760} y2={760} stroke={C.purple} strokeWidth={4} strokeDasharray="14 9" />
      {Array.from({ length: 9 }, (_, i) => { const s = Math.sin(i * 1.3) * 80, o = 560 + s, c = 530 - s * 0.7; return <SCandle key={i} x={660 + i * 110} o={o} c={c} h={Math.min(o, c) - 40} l={Math.max(o, c) + 40} w={46} k={ent(t, 0.4 + i * 0.08, 0.3)} />; })}
    </svg>
    <Txt at={ev('hi') + 0.5} x={1700} y={305} anchor="right" size={32} color={C.purple}>سقف روز قبل</Txt>
    <Txt at={ev('lo') + 0.5} x={1700} y={800} anchor="right" size={32} color={C.purple}>کف روز قبل</Txt>
  </>;
}
export function WeekCandle() {
  const t = useT(), ev = useEv(), m = mv(t, ev('w'), 0.8), gone = mv(t, ev('w') + 0.55, 0.35), wk = mv(t, ev('w') + 0.6, 0.5), ln = mv(t, ev('w') + 1.0, 0.8);
  const D = [[680, 600, 380, 700], [600, 520, 470, 640], [520, 430, 340, 560], [430, 470, 400, 540], [470, 330, 300, 500]];
  return <>
    <Headline text="سقف و کف هفتهٔ قبل" at={ev('l2')} y={124} size={44} />
    <Panel at={0} x={160} y={220} w={1600} h={640} />
    <svg width={1920} height={1080} style={svgFull}>
      {/* the five days come in one by one (Monday to Friday), then slide together and fade into the weekly candle */}
      {D.map(([o, c, h, l], i) => { const x = 460 + (i - 2) * 110 * (1 - m), k = ent(t, 0.7 + i * 0.6, 0.5); return <g key={i} opacity={k * (1 - gone)} transform={`translate(0,${(1 - k) * 18})`}><SCandle x={x} o={o} c={c} h={h} l={l} w={60} /></g>; })}
      {D.map((_, i) => <text key={'d' + i} x={460 + (i - 2) * 110} y={742} textAnchor="middle" fill={C.mute} opacity={ent(t, 0.8 + i * 0.6, 0.5) * (1 - m)} fontFamily={FA} fontWeight={700} fontSize={24}>{['دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنج‌شنبه', 'جمعه'][i]}</text>)}
      <g opacity={wk} transform={`translate(460,500) scale(1,${0.6 + 0.4 * wk}) translate(-460,-500)`}><SCandle x={460} o={680} c={330} h={300} l={700} w={140} /></g>
      <line x1={460} x2={460 + 1240 * ln} y1={300} y2={300} stroke={C.purple} strokeWidth={4} strokeDasharray="14 9" />
      <line x1={460} x2={460 + 1240 * ln} y1={700} y2={700} stroke={C.purple} strokeWidth={4} strokeDasharray="14 9" />
    </svg>
    <Txt at={0.2} x={460} y={805} size={28} color={C.mute}>۵ روز ← یک کندل هفتگی</Txt>
    <Txt at={ev('w') + 1.2} x={1700} y={265} anchor="right" size={32} color={C.purple}>سقف هفتهٔ قبل</Txt>
    <Txt at={ev('w') + 1.3} x={1700} y={740} anchor="right" size={32} color={C.purple}>کف هفتهٔ قبل</Txt>
  </>;
}

// ---------- S56, S61: the New York session clock ----------
function Dial({ cx, cy, r, a0, a1, prog, hand, label, col = C.blue }) {
  const pt = (a, rr = r) => [cx + rr * Math.sin(a * Math.PI / 12), cy - rr * Math.cos(a * Math.PI / 12)];
  const e = a0 + (a1 - a0) * prog, [x0, y0] = pt(a0, r - 26), [x1, y1] = pt(e, r - 26), large = (e - a0) > 12 ? 1 : 0, [hx, hy] = pt(hand, r - 50);
  return <g>
    <circle cx={cx} cy={cy} r={r} fill="rgba(16,36,59,0.95)" stroke={C.gold} strokeOpacity={0.6} strokeWidth={3} />
    {Array.from({ length: 24 }, (_, i) => { const [a, b] = pt(i, r - 8), [c, d] = pt(i, r - (i % 6 ? 18 : 30)); return <line key={i} x1={a} y1={b} x2={c} y2={d} stroke={C.ink} strokeOpacity={0.4} strokeWidth={2} />; })}
    {prog > 0 && <path d={`M${x0},${y0} A${r - 26},${r - 26} 0 ${large} 1 ${x1},${y1}`} fill="none" stroke={col} strokeWidth={18} strokeLinecap="round" opacity={0.8} />}
    <line x1={cx} y1={cy} x2={hx} y2={hy} stroke={C.gold} strokeWidth={6} strokeLinecap="round" /><circle cx={cx} cy={cy} r={10} fill={C.gold} />
    {label && <text x={cx} y={cy + r + 50} textAnchor="middle" fill={C.ink} fontFamily={FA} fontWeight={800} fontSize={32}>{label}</text>}
  </g>;
}
export function SessionClock() {
  const t = useT(), ev = useEv(), arc = mv(t, ev('from'), 2.4), mk = mv(t, ev('mark'), 0.9), f = ent(t, ev('first'), 0.6);
  return <>
    <Headline text="سقف و کف قبل از نیویورک" at={ev('l3')} y={124} size={44} />
    <svg width={1920} height={1080} style={svgFull}><Dial cx={480} cy={520} r={260} a0={0} a1={15.5} prog={arc} hand={arc * 15.5} /></svg>
    <Txt at={ev('from')} x={480} y={210} size={28} color={C.mute}>شروع روز معاملاتی</Txt>
    <Chip text="شروع سشن نیویورک" at={ev('ny')} x={330} y={860} color={C.gold} size={30} />
    <Panel at={0.2} x={900} y={230} w={860} h={560} />
    <svg width={1920} height={1080} style={svgFull}>
      {Array.from({ length: 14 }, (_, i) => { const s = Math.sin(i * 1.1) * 70, o = 520 + s, c = 500 - s * 0.6; return <SCandle key={i} x={960 + i * 44} o={o} c={c} h={Math.min(o, c) - 30} l={Math.max(o, c) + 30} w={24} k={ent(t, ev('from') + i * 0.15, 0.3)} />; })}
      <line x1={940} x2={940 + 640 * mk} y1={380} y2={380} stroke={C.blue} strokeWidth={3.5} />
      <line x1={940} x2={940 + 640 * mk} y1={640} y2={640} stroke={C.blue} strokeWidth={3.5} />
      <line x1={1590} x2={1590} y1={260} y2={770} stroke={C.gold} strokeWidth={2.5} strokeDasharray="10 8" opacity={f} />
      <path d={`M1600,520 C1660,500 1680,420 1700,${400 - 10 * f}`} fill="none" stroke={C.gold} strokeWidth={4} opacity={f} />
    </svg>
    <Txt at={ev('mark') + 0.5} x={1260} y={350} size={28} color={C.blue}>سقف قبل از نیویورک</Txt>
    <Txt at={ev('mark') + 0.6} x={1260} y={680} size={28} color={C.blue}>کف قبل از نیویورک</Txt>
    <Chip text="فقط سشن نیویورک ← این دو سطح مهم‌اند" at={ev('me')} x={1330} y={860} color={C.blue} size={28} />
    <Txt at={ev('first') + 0.3} x={1660} y={280} size={26} color={C.gold}>اولین نقدینگی‌ها</Txt>
  </>;
}
export function Clocks() {
  const t = useT(), ev = useEv(), ws = mv(t, ev('ws'), 1.0), br = ent(t, ev('brk'), 0.5), note = clamp((t - ev('once')) / 2.6);
  const txt = 'ساعت شروع نیویورک در بروکر من: ……', shown = txt.slice(0, Math.floor(txt.length * note));
  return <>
    <Headline text="یک نکته دربارهٔ ساعت" at={0.1} y={124} size={44} />
    <svg width={1920} height={1080} style={svgFull}>
      <Dial cx={1520} cy={420} r={170} a0={0} a1={15.5} prog={1} hand={15.5} label="زمستان" />
      <g opacity={ent(t, ev('ws'), 0.5)}><Dial cx={1060} cy={420} r={170} a0={0} a1={15.5 - ws} prog={1} hand={15.5 - ws} label="تابستان" col={C.purple} /></g>
    </svg>
    <Chip text="یک ساعت فرق" at={ev('ws') + 0.8} x={1290} y={180} color={C.gold} size={30} solid />
    <div style={{ position: 'absolute', left: 900, top: 710, display: 'flex', gap: 24, opacity: br, direction: 'ltr' }}>
      {['Broker A · GMT+2', 'Broker B · GMT+3'].map((s, i) => <div key={i} style={{ padding: '8px 20px', borderRadius: 12, background: 'rgba(99,190,239,0.12)', border: '1.5px solid rgba(99,190,239,0.4)', fontFamily: NUM, fontWeight: 600, fontSize: 26, color: C.blue }}>{s}</div>)}
    </div>
    <Txt at={ev('brk') + 0.3} x={1290} y={810} size={30} color={C.mute}>ساعت بروکرها هم فرق دارد</Txt>
    <Panel at={ev('once')} x={160} y={260} w={640} h={520} edge={C.gold + '88'} style={{ background: 'linear-gradient(180deg,#1A2E48,#132439)' }}>
      {[0, 1, 2, 3, 4].map(i => <div key={i} style={{ position: 'absolute', left: 40, right: 40, top: 130 + i * 72, height: 1, background: 'rgba(241,245,251,0.1)' }} />)}
      <div style={{ position: 'absolute', right: 34, top: 30, display: 'flex', gap: 14, alignItems: 'center', direction: 'rtl' }}><Icon name="pen" size={52} color={C.gold} at={ev('once')} /><span style={{ fontFamily: FA, fontWeight: 900, fontSize: 38, color: C.ink }}>یادداشت</span></div>
      <div style={{ position: 'absolute', right: 34, left: 34, top: 140, fontFamily: FA, fontWeight: 700, fontSize: 32, color: C.gold, direction: 'rtl', lineHeight: 1.9, whiteSpace: 'normal' }}>{shown}</div>
      <div style={{ position: 'absolute', left: 40, bottom: 34 }}><Mark kind="tick" at={ev('note') + 0.5} x={30} y={30} size={60} /></div>
    </Panel>
    <Chip text="هر روز همان ساعت" at={ev('daily')} x={480} y={850} color={C.green} size={32} />
  </>;
}

// ---------- S62: a separate colour for the time levels ----------
export function Colors() {
  const t = useT(), ev = useEv();
  const pane = (x, k, ok, lines, title, e0 = null, st = 0.1, dl = 0.6) => { const a0 = e0 == null ? ev(k) : e0, q = ent(t, a0, 0.55); return <div style={{ position: 'absolute', left: x, top: 250, width: 760, height: 560, ...panel((ok ? C.green : C.red) + '88'), opacity: q, transform: `translateY(${(1 - q) * 30}px)` }}>
    <svg width={760} height={560} style={{ position: 'absolute', inset: 0 }}>{lines.map(([y, c, w, d], i) => <line key={i} x1={40} x2={40 + 680 * mv(t, a0 + 0.2 + i * st, dl)} y1={y} y2={y} stroke={c} strokeWidth={w} strokeDasharray={d ? '14 9' : 'none'} />)}</svg>
    <div style={{ position: 'absolute', left: 26, top: 18 }}><Mark kind={ok ? 'tick' : 'cross'} at={ev(k) + 0.6} x={32} y={32} size={60} /></div>
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 24, textAlign: 'center', fontFamily: FA, fontWeight: 900, fontSize: 36, color: ok ? C.green : C.red, opacity: ent(t, ev(k), 0.45) }}>{title}</div></div>; };
  const G = C.gold, Bl = C.blue, Pu = C.purple;
  return <>
    <Txt at={0.3} x={960} y={150} size={40} color={C.red} weight={900}>اشتباه رایج: سطح‌های زمانی و ساختاری قاطی</Txt>
    {pane(1000, 'same', false, [[110, G, 3], [170, G, 3], [230, G, 3], [300, G, 3], [350, G, 3], [410, G, 3]], 'همه یک رنگ', 1.6, Math.max(0.3, (ev('mix') - 2.4) / 6), 0.9)}
    {pane(160, 'sep', true, [[110, G, 5], [170, Pu, 3.5, 1], [230, Bl, 2.5], [300, Pu, 3.5, 1], [350, Bl, 2.5], [410, G, 5]], 'سطح‌های زمانی، رنگ جدا')}
    <div style={{ position: 'absolute', left: 540, top: 850, transform: 'translateX(-50%)', display: 'flex', gap: 26, direction: 'rtl', fontFamily: FA, fontWeight: 800, fontSize: 26, opacity: ent(t, ev('sep') + 0.8, 0.5) }}>
      <span style={{ color: G }}>— ساختار</span><span style={{ color: Bl }}>— داخلی</span><span style={{ color: Pu }}>- - زمانی</span></div>
    <div style={{ position: 'absolute', left: 1380, top: 870, transform: 'translate(-50%,-50%)', display: 'flex', alignItems: 'center', gap: 14, direction: 'rtl', opacity: ent(t, ev('look'), 0.5) }}>
      <Icon name="eye" size={56} color={C.gold} at={ev('look')} /><span style={{ fontFamily: FA, fontWeight: 900, fontSize: 34, color: C.gold, whiteSpace: 'nowrap' }}>در یک نگاه: هر خط از کجا آمده</span></div>
  </>;
}

// ---------- S60, S68: a chain of steps ----------
export function Flow({ shot }) {
  const t = useT(), ev = useEv(), { nodes, title } = shot, n = nodes.length, gap = n === 4 ? 410 : 520, x0 = 960 + gap * (n - 1) / 2;
  const at = nodes.map(nd => ev(nd[3])), cur = at.reduce((c, a, j) => (t >= a ? j : c), -1), dot = cur >= 0 && cur < n - 1 ? clamp((t - at[cur]) / Math.max(0.6, at[cur + 1] - at[cur])) : 0;
  return <>
    {title && <Headline text={title[0]} at={ev(title[1])} y={124} size={44} />}
    <svg width={1920} height={1080} style={svgFull}>
      {nodes.slice(1).map((_, j) => { const xa = x0 - j * gap - 140, xb = x0 - (j + 1) * gap + 140, q = mv(t, at[j + 1] - 0.4, 0.5);
        return <g key={j}><line x1={xa} x2={xb} y1={480} y2={480} stroke="rgba(241,245,251,0.15)" strokeWidth={4} /><line x1={xa} x2={xa + (xb - xa) * q} y1={480} y2={480} stroke={C.gold} strokeWidth={4} />
          <path d={`M${xb + 10},468 l-16,12 l16,12`} fill="none" stroke={q > 0.95 ? C.gold : 'rgba(241,245,251,0.2)'} strokeWidth={4} /></g>; })}
      {cur >= 0 && cur < n - 1 && <circle cx={x0 - cur * gap - 140 - (gap - 280) * dot} cy={480} r={9} fill={C.gold} opacity={0.8} />}
    </svg>
    {nodes.map(([ic, a, b], j) => { const q = ent(t, at[j], 0.55), on = j === cur, x = x0 - j * gap;
      return <div key={j} style={{ position: 'absolute', left: x - 140, top: 330, width: 280, ...center, flexDirection: 'column', opacity: 0.25 + 0.75 * q, transform: `translateY(${(1 - q) * 24}px)` }}>
        <div style={{ width: 280, height: 300, ...panel(on ? C.gold : 'rgba(99,190,239,0.25)'), ...center, flexDirection: 'column', gap: 14, boxShadow: on ? '0 0 40px rgba(239,199,108,0.25)' : panel().boxShadow }}>
          <Icon name={ic} size={84} color={on ? C.gold : C.blue} at={at[j]} />
          <div style={{ fontFamily: FA, fontWeight: 900, fontSize: 36, color: C.ink, textAlign: 'center', padding: '0 14px', direction: 'rtl' }}>{a}</div>
          <div style={{ fontFamily: FA, fontWeight: 700, fontSize: 26, color: C.mute, textAlign: 'center', padding: '0 14px', direction: 'rtl' }}>{b}</div>
        </div></div>; })}
  </>;
}

// ---------- S65-S67: the six-step routine (a checklist that ticks, the chart that fills) ----------
const STEPS = [['تایم بالاتر: سقف و کف اصلی', 'خارجی'], ['تایم پایین‌تر: داخل محدوده', 'داخلی'], ['روز قبل و هفته قبل', 'رنگ جدا'],
  ['قبل از نیویورک: سقف و کف', 'قبل از شروع'], ['سقف و کف برابر', 'قانون ۱۰٪'], ['فعال یا گرفته‌شده', 'کوتاه کن']];
const RT = { lo: 96, hi: 124, n: 40, seed: 91, vol: 0.45, way: [[0, 106], [5, 114.6], [9, 108.4], [13, 111.6], [17, 105.4], [21, 112.2], [25, 108.1], [29, 112.1], [33, 110.2], [36, 111.8], [39, 110.6]],
  set: { 5: [113.6, 115, 113.3, 114.6], 9: [109.2, 109.5, 108, 108.4], 13: [110.9, 112, 110.6, 111.6], 17: [106.2, 106.5, 105, 105.4], 25: [108.9, 109.2, 108.05, 108.1], 29: [111.4, 112.05, 111.1, 112.1] } };
export function Routine({ shot }) {
  const t = useT(), ev = useEv(), steps = shot.steps, big = shot.layout === 'chart';
  const sAt = i => (steps.includes(i) ? ev('s' + i) : i < steps[0] ? -5 : 1e6), done = i => t >= sAt(i);
  const spec = React.useMemo(() => {
    const a = i => (steps.includes(i) ? 's' + i : i < steps[0] ? -5 : 1e6), lv = [];
    lv.push({ p: 120, label: 'خارجی ۱۲۰', tone: 'gold', thick: true, at: a(1), i0: 0 }, { p: 100, label: 'خارجی ۱۰۰', tone: 'gold', thick: true, at: a(1), i0: 0 });
    lv.push({ p: 115, label: 'داخلی ۱۱۵', tone: 'blue', at: a(2), i0: 5 }, { p: 108, label: 'داخلی ۱۰۸', tone: 'blue', at: a(2), i0: 9, taken: a(6), ti: 25 },
      { p: 105, label: 'داخلی ۱۰۵', tone: 'blue', at: a(2), i0: 17 });
    lv.push({ p: 118, label: 'سقف روز قبل', tone: 'purple', dash: true, at: a(3), i0: 0 }, { p: 102.5, label: 'کف روز قبل', tone: 'purple', dash: true, at: a(3), i0: 0 },
      { p: 122, label: 'سقف هفته قبل', tone: 'purple', dash: true, at: a(3), i0: 0 }, { p: 98, label: 'کف هفته قبل', tone: 'purple', dash: true, at: a(3), i0: 0 });
    lv.push({ p: 112.05, label: 'سقف‌های برابر', tone: 'gold', at: a(5), i0: 13 });
    return { ...RT, show: [[39, -9, 0.1]], levels: lv,
      boxes: [{ i0: 30, i1: 39, p0: 110, p1: 112.4, at: a(4), tone: 'blue', text: 'قبل از نیویورک' }],
      chips: [{ i: 25, p: 106.6, text: 'گرفته‌شده', at: a(6), tone: 'mute' }] };
  }, [steps.join()]);
  const list = <div style={{ position: 'absolute', ...(big ? { left: 120, right: 120, top: 120, height: 90 } : { right: 110, top: 200, width: 560 }), display: 'flex', flexDirection: big ? 'row-reverse' : 'column', gap: big ? 12 : 16, direction: 'rtl' }}>
    {STEPS.map(([a, b], j) => { const i = j + 1, on = steps.includes(i), d = done(i), q = on ? ent(t, sAt(i), 0.5) : 1;
      return <div key={j} style={{ flex: big ? 1 : 'none', height: big ? 86 : 96, ...panel(on && d ? C.gold : 'rgba(99,190,239,0.18)'), borderRadius: 16, display: 'flex', alignItems: 'center', gap: 14, padding: '0 16px',
        opacity: (d ? 1 : 0.45) * (0.4 + 0.6 * q) }}>
        <div style={{ position: 'relative', width: 50, height: 50, flex: 'none' }}>{d ? <Mark kind="tick" at={on ? sAt(i) + 0.3 : -5} x={25} y={25} size={50} /> :
          <div style={{ width: 46, height: 46, borderRadius: 23, border: '2px solid rgba(241,245,251,0.3)', ...center, fontFamily: FA, fontWeight: 900, fontSize: 26, color: C.mute }}>{fa(i)}</div>}</div>
        <div style={{ minWidth: 0 }}><div style={{ fontFamily: FA, fontWeight: 800, fontSize: big ? 22 : 29, color: C.ink, whiteSpace: 'nowrap' }}>{big ? `${fa(i)}. ${b}` : a}</div>
          {!big && <div style={{ fontFamily: FA, fontWeight: 700, fontSize: 24, color: C.gold }}>{b}</div>}</div>
      </div>; })}
  </div>;
  return <>
    {!big && <Headline text="روال روزانه · ۶ قدم" at={0.1} y={124} size={42} />}
    {list}
    <ChartBox spec={spec} x={big ? 160 : 110} y={big ? 240 : 196} w={big ? 1600 : 1130} h={big ? 640 : 690} />
  </>;
}

// ---------- S71: the replay practice ----------
export function Replay() {
  const t = useT(), ev = useEv(), day = Math.min(20, 1 + Math.floor(clamp((t - ev('d20')) / 6) * 19)), flash = Math.exp(-Math.pow((t - ev('pic') - 0.2) / 0.12, 2));
  const adv = ev('fwd');
  const spec = React.useMemo(() => ({ lo: 100, hi: 120, n: 40, seed: 77, vol: 0.5, way: [[0, 108], [6, 113], [10, 110], [14, 114.6], [18, 111], [22, 115.4], [26, 112], [30, 116.6], [34, 113.8], [39, 115]],
    set: { 14: [113.8, 115, 113.6, 114.6], 30: [115.6, 115.9 + 0.0, 115.2, 115.5] },
    levels: [{ p: 115, label: 'سقف ۱۱۵', tone: 'gold', at: 'six', i0: 14, taken: 'tag', ti: 30 }, { p: 110, label: 'کف ۱۱۰', tone: 'gold', at: 'six', i0: 10 }],
    chips: [{ i: 30, p: 117.6, text: 'جاروکردن', at: 'tag', tone: 'purple' }], show: [[27, 0, 0.1], [39, 'fwd', 4]] }), []);
  return <>
    <div style={{ position: 'absolute', left: 110, top: 120, width: 1700, height: 70, ...panel(), borderRadius: 16, display: 'flex', alignItems: 'center', gap: 18, padding: '0 22px', direction: 'rtl', opacity: ent(t, ev('rp'), 0.5) }}>
      <span style={{ fontFamily: FA, fontWeight: 900, fontSize: 32, color: C.gold }}>بازپخش چارت</span>
      <span style={{ fontFamily: FA, fontWeight: 800, fontSize: 30, color: C.ink }}>{`روز ${fa(day)} از ۲۰`}</span>
      <div style={{ marginRight: 'auto', display: 'flex', gap: 10, direction: 'ltr' }}>
        {['⏮', '▶', '⏭'].map((s, i) => <div key={i} style={{ width: 52, height: 44, borderRadius: 10, background: i === 2 && t > adv ? 'rgba(239,199,108,0.3)' : 'rgba(241,245,251,0.08)', ...center, color: C.ink, fontSize: 22 }}>{s}</div>)}
      </div>
    </div>
    <ChartBox spec={spec} x={110} y={210} w={1240} h={680} />
    <Panel at={ev('six')} x={1390} y={210} w={420} h={330}>
      <div style={{ position: 'absolute', right: 26, top: 20, fontFamily: FA, fontWeight: 900, fontSize: 32, color: C.ink }}>قبل از نیویورک</div>
      {[1, 2, 3, 4, 5, 6].map(i => <div key={i} style={{ position: 'absolute', right: 26 + ((i - 1) % 3) * 120, top: 100 + Math.floor((i - 1) / 3) * 100 }}><Mark kind="tick" at={ev('six') + 0.2 + i * 0.15} x={40} y={40} size={64} /></div>)}
    </Panel>
    <div style={{ position: 'absolute', left: 1390, top: 570, width: 420, height: 230, ...panel(), opacity: ent(t, ev('pic'), 0.4), overflow: 'hidden' }}>
      <div style={{ position: 'absolute', right: 20, top: 14, display: 'flex', gap: 10, alignItems: 'center', direction: 'rtl' }}><Icon name="camera" size={44} color={C.gold} at={ev('pic')} /><span style={{ fontFamily: FA, fontWeight: 800, fontSize: 28, color: C.ink }}>عکس از چارت</span></div>
      {[0, 1, 2].map(i => <div key={i} style={{ position: 'absolute', left: 20 + i * 130, top: 90, width: 118, height: 110, borderRadius: 10, background: 'rgba(99,190,239,0.1)', border: '1px solid rgba(99,190,239,0.4)',
        opacity: ent(t, ev('pic') + 0.3 + i * 0.4, 0.4) }} />)}
    </div>
    <div style={{ position: 'absolute', left: 110, top: 210, width: 1240, height: 680, borderRadius: 22, background: '#fff', opacity: 0.55 * flash, pointerEvents: 'none' }} />
    <Chip text="برچسب بزن · ۱۰ کندل بعد را ثبت کن" at={ev('tag') + 0.4} x={730} y={860} color={C.gold} size={30} solid />
  </>;
}

// ---------- S72: count what happened ----------
export function TallyCount() {
  const t = useT(), ev = useEv();
  const card = (j, title, col, n) => { const q = ent(t, ev('count') + j * 0.5, 0.5), m = Math.floor(clamp((t - ev('count') - j * 0.5) / 2.5) * n), x = 1380 - j * 560;
    return <div key={j} style={{ position: 'absolute', left: x - 240, top: 250, width: 480, height: 380, ...panel(col + '99'), opacity: q, transform: `translateY(${(1 - q) * 30}px)` }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 30, textAlign: 'center', fontFamily: FA, fontWeight: 900, fontSize: 44, color: col }}>{title}</div>
      <div style={{ position: 'absolute', left: 50, right: 50, top: 130, display: 'flex', flexWrap: 'wrap', gap: 12, direction: 'ltr' }}>
        {Array.from({ length: m }, (_, i) => <div key={i} style={{ width: i % 5 === 4 ? 40 : 8, height: 70, borderRadius: 4, background: col, transform: i % 5 === 4 ? 'skewX(-50deg)' : 'none', opacity: 0.9 }} />)}</div>
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 26, textAlign: 'center', fontFamily: FA, fontWeight: 900, fontSize: 44, color: C.ink }}>چند؟</div></div>; };
  const cm = clamp((t - ev('cm')) / 2.2), txt = 'جاروکردن: … · شکست: … · ناموفق: …';
  return <>
    <Headline text="در پایان، بشمار" at={ev('count')} y={124} size={44} />
    {card(0, 'جاروکردن', C.purple, 14)}{card(1, 'شکست', C.blue, 9)}{card(2, 'شکست ناموفق', C.purple, 5)}
    <Txt at={ev('q')} x={960} y={690} size={40} color={C.gold}>بعد از هر کدام، بیشتر چه اتفاقی افتاد؟</Txt>
    <div style={{ position: 'absolute', left: 460, top: 760, width: 1000, height: 110, ...panel(C.blue + '88'), borderRadius: 18, opacity: ent(t, ev('cm'), 0.5), display: 'flex', alignItems: 'center', gap: 18, padding: '0 28px', direction: 'rtl' }}>
      <Icon name="comment" size={56} color={C.blue} at={ev('cm')} />
      <div style={{ fontFamily: FA, fontWeight: 800, fontSize: 32, color: C.ink, whiteSpace: 'nowrap' }}>{txt.slice(0, Math.floor(txt.length * cm))}<span style={{ opacity: Math.sin(t * 8) > 0 ? 1 : 0, color: C.gold }}>|</span></div>
      <div style={{ marginRight: 'auto', padding: '8px 22px 12px', borderRadius: 12, background: C.blue, color: '#0B1626', fontFamily: FA, fontWeight: 900, fontSize: 28 }}>در کامنت</div>
    </div>
  </>;
}

// ---------- S73: demo and replay, not real money ----------
export function Compare2() {
  const t = useT(), ev = useEv(), x = mv(t, ev('goal') + 0.5, 0.5);
  const card = (left, k, ic, a, ok) => { const q = ent(t, ev(k), 0.55), col = ok ? C.green : C.red; return <div style={{ position: 'absolute', left, top: 230, width: 680, height: 380, ...panel(col + 'AA'), opacity: q, transform: `translateY(${(1 - q) * 30}px)`, ...center, flexDirection: 'column', gap: 18 }}>
    <Icon name={ic} size={100} color={col} at={ev(k) + 0.1} /><div style={{ fontFamily: FA, fontWeight: 900, fontSize: 50, color: C.ink, direction: 'rtl' }}>{a}</div>
    <div style={{ position: 'absolute', left: 24, top: 20 }}><Mark kind={ok ? 'tick' : 'cross'} at={ev(k) + 0.5} x={34} y={34} size={64} /></div></div>; };
  return <>
    {card(1060, 'demo', 'play', 'حساب آزمایشی + بازپخش', true)}
    {card(180, 'real', 'stack', 'پول واقعی', false)}
    <div style={{ position: 'absolute', left: 0, right: 0, top: 690, ...center, gap: 40, direction: 'rtl' }}>
      <div style={{ position: 'relative', fontFamily: FA, fontWeight: 800, fontSize: 40, color: C.mute, opacity: ent(t, ev('goal'), 0.5) }}>هدف امروز: سود
        <div style={{ position: 'absolute', left: 0, right: 0, top: '55%', height: 5, background: C.red, transform: `scaleX(${x})`, transformOrigin: 'right' }} /></div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, opacity: ent(t, ev('see'), 0.5) }}><Icon name="eye" size={64} color={C.gold} at={ev('see')} />
        <span style={{ fontFamily: FA, fontWeight: 900, fontSize: 52, color: C.gold }}>هدف: دیدنِ دقیقِ بازار</span></div>
    </div>
  </>;
}

// ---------- S74: the next chapter ----------
export function NextChapter() {
  const t = useT(), ev = useEv(), ob = ent(t, ev('ob'), 0.6), fvg = ent(t, ev('fvg'), 0.6), lk = mv(t, ev('link'), 1.2);
  return <>
    <Chip text="فصل بعد" at={0.1} x={960} y={140} color={C.blue} size={34} solid />
    <Panel at={0} x={160} y={220} w={1600} h={640} />
    <svg width={1920} height={1080} style={svgFull}>
      {Array.from({ length: 22 }, (_, i) => { const s = Math.sin(i * 0.7) * 50 - i * 9, o = 650 + s, c = o - 40 - (i % 3) * 14; return <SCandle key={i} x={240 + i * 62} o={o} c={i % 4 === 3 ? o + 30 : c} h={Math.min(o, c) - 22} l={Math.max(o, c) + 22} w={30} k={ent(t, 0.2 + i * 0.05, 0.3)} />; })}
      <rect x={420} y={590} width={900 * ob} height={70} rx={8} fill={C.blue} fillOpacity={0.2} stroke={C.blue} strokeWidth={2} />
      <rect x={900} y={430} width={700 * fvg} height={60} rx={8} fill={C.purple} fillOpacity={0.22} stroke={C.purple} strokeWidth={2} strokeDasharray="8 6" />
      <line x1={200} x2={1720} y1={300} y2={300} stroke={C.gold} strokeWidth={3} strokeDasharray="14 9" opacity={lk} />
      <line x1={200} x2={1720} y1={800} y2={800} stroke={C.gold} strokeWidth={3} strokeDasharray="14 9" opacity={lk} />
      <path d={`M860,590 C860,${590 - 200 * lk} 700,${420 - 80 * lk} 640,${590 - 290 * lk}`} fill="none" stroke={C.gold} strokeWidth={3} opacity={lk} strokeDasharray="6 8" />
      <path d={`M1250,490 C1300,${520 + 150 * lk} 1400,${640 + 100 * lk} 1450,${490 + 310 * lk}`} fill="none" stroke={C.gold} strokeWidth={3} opacity={lk} strokeDasharray="6 8" />
    </svg>
    <Txt at={ev('ob') + 0.3} x={430} y={700} anchor="left" size={34} color={C.blue}>اُردِر بلاک</Txt>
    <Txt at={ev('fvg') + 0.3} x={1600} y={405} anchor="right" size={34} color={C.purple}>شکاف قیمتی</Txt>
    <Txt at={ev('link') + 0.6} x={1700} y={270} anchor="right" size={30} color={C.gold}>نقدینگی‌هایی که امروز علامت زدی</Txt>
  </>;
}

// ---------- S75: like and follow ----------
export function CTA() {
  const t = useT(), ev = useEv(), lp = mv(t, ev('like') + 0.3, 0.25) - mv(t, ev('like') + 0.55, 0.25), fp = mv(t, ev('follow') + 0.3, 0.25) - mv(t, ev('follow') + 0.55, 0.25);
  const liked = t > ev('like') + 0.45, fol = t > ev('follow') + 0.45;
  const btn = (x, k, ic, a, b, on, p, col) => <div style={{ position: 'absolute', left: x, top: 400, width: 560, height: 170, borderRadius: 85, ...center, gap: 22, direction: 'rtl', opacity: ent(t, ev(k) - 0.6, 0.5),
    background: on ? col : 'rgba(16,36,59,0.95)', border: `3px solid ${col}`, transform: `scale(${1 - 0.05 * p})`, boxShadow: on ? `0 0 40px ${col}55` : 'none' }}>
    <Icon name={ic} size={80} color={on ? '#0B1626' : col} at={ev(k) - 0.5} /><span style={{ fontFamily: FA, fontWeight: 900, fontSize: 56, color: on ? '#0B1626' : C.ink }}>{on ? b : a}</span></div>;
  return <>
    <Txt at={0.1} x={960} y={250} size={50} color={C.ink}>اگر برایت مفید بود</Txt>
    {btn(1060, 'like', 'like', 'لایک', 'لایک شد', liked, lp, C.gold)}
    {btn(300, 'follow', 'bell', 'دنبال کن', 'دنبال می‌کنی', fol, fp, C.blue)}
    <Txt at={ev('follow') + 0.4} x={960} y={700} size={38} color={C.mute}>تا فصل‌های بعدی را از دست ندهی</Txt>
    <div style={{ position: 'absolute', left: 960, top: 790, transform: 'translateX(-50%)', fontFamily: NUM, fontWeight: 600, fontSize: 40, color: C.gold, opacity: ent(t, 0.6, 0.5) }}>@kamalhaqjo</div>
  </>;
}

// ---------- S76: the end card, the owner's photo in a gold circle ----------
export function EndCard() {
  const t = useT(), ev = useEv(), ring = mv(t, 0.2, 1.2), ph = ent(t, 0.4, 0.8), nm = ent(t, ev('name'), 0.6), rl = ent(t, ev('role'), 0.6), out = 1 - mv(t, useShotDur() - 0.9, 0.8);
  return <div style={{ position: 'absolute', inset: 0, opacity: out }}>
    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 42%, rgba(239,199,108,0.12), rgba(0,0,0,0) 55%)' }} />
    <svg width={1920} height={1080} style={svgFull}><circle cx={960} cy={380} r={196} fill="none" stroke={C.gold} strokeWidth={8} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ring} transform="rotate(-90 960 380)" /></svg>
    <div style={{ position: 'absolute', left: 960 - 180, top: 380 - 180, width: 360, height: 360, borderRadius: 180, overflow: 'hidden', opacity: ph, transform: `scale(${0.96 + 0.04 * ph})` }}>
      <Img src={staticFile('kamal.jpg')} style={{ width: 360, height: 360, objectFit: 'cover' }} /></div>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 620, textAlign: 'center', fontFamily: FA, fontWeight: 900, fontSize: 72, color: C.ink, opacity: nm, transform: `translateY(${(1 - nm) * 16}px)` }}>کمال حقجو</div>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 720, textAlign: 'center', fontFamily: FA, fontWeight: 700, fontSize: 38, color: C.gold, opacity: rl, direction: 'rtl' }}>مربی و تحلیل‌گر بازارهای مالی</div>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 800, ...center, gap: 30, opacity: ent(t, ev('role') + 0.5, 0.6) }}>
      <span style={{ fontFamily: NUM, fontWeight: 600, fontSize: 34, color: C.blue }}>youtube.com/@kamalhaqjo</span>
      <span style={{ width: 2, height: 36, background: 'rgba(241,245,251,0.2)' }} />
      <span style={{ fontFamily: NUM, fontWeight: 600, fontSize: 34, color: C.mute, letterSpacing: 1 }}>Bakartech</span></div>
  </div>;
}
function useShotDur() { return useShot().dur; }
