// Scenes of the liquidity chapter, part A: the opening, the generic templates (Kinetic, Rows, Cards, Chart, Title) and parts 1 and 2.
// Each scene reads its event times (seconds after the cut) through useEv() and draws one idea; the camera move is added by Lesson.jsx.
import React from 'react';
import { Img, staticFile } from 'remotion';
import { C, FA, NUM, tone, ent, mv, clamp, fa, useT, useEv, useShot, center, panel, Panel, Headline, Chip, Stamp, Mark, Icon, Counter } from './kit.jsx';
import { Chart as ChartBox, makeCandles, SCandle } from './chart.jsx';

// positioned text that settles in (expo.out, 0.45 s, 14 px rise)
export function Txt({ at = 0, x, y, size = 40, color = C.ink, weight = 800, anchor = 'center', children, style = {}, d = 0.45, dy = 14, out = null }) {
  const t = useT(), k = ent(t, at, d), o = out == null ? 1 : 1 - mv(t, out, 0.3);
  const tx = anchor === 'center' ? '-50%' : anchor === 'right' ? '-100%' : '0%';
  return <div style={{ position: 'absolute', left: x, top: y, transform: `translate(${tx},-50%) translateY(${(1 - k) * dy}px)`, opacity: k * o, fontFamily: FA, fontWeight: weight, fontSize: size,
    color: tone(color), direction: 'rtl', whiteSpace: 'nowrap', ...style }}>{children}</div>;
}
const ORD = ['', 'اول', 'دوم', 'سوم', 'چهارم', 'پنجم'];
const svgFull = { position: 'absolute', inset: 0 };

// ---------- S01: the hook ----------
const HOOK = { n: 26, seed: 5, vol: 0.5, way: [[0, 100.5], [5, 103.4], [8, 102.2], [13, 106.6], [16, 105.2], [21, 108.9], [23, 108.2], [25, 109.4]], set: { 25: [108.8, 109.6, 108.5, 109.3] } };
export function Hook() {
  const t = useT(), ev = useEv();
  const cs = React.useMemo(() => makeCandles(HOOK), []);
  const lo = 98, hi = 113, X = i => 260 + i * 46, Y = p => 200 + (hi - p) / (hi - lo) * 680, ceil = Y(110);
  const vis = 24 * clamp(t / 5.5);
  // the last candle is live: up through the ceiling on «یک لحظه», back under it on «برمی‌گردد»
  const a1 = ev('cross'), a2 = ev('back'), up = mv(t, a1, 1.0), dn = mv(t, a2, 1.1);
  const cur = 109.0 + 1.9 * up - 2.2 * dn, hh = 109.0 + 1.9 * up;
  const dim = 1 - 0.75 * mv(t, ev('word') - 0.1, 0.6), wk = ent(t, ev('word'), 0.7), ans = mv(t, ev('ans'), 0.9);
  return <>
    <div style={{ position: 'absolute', inset: 0, opacity: dim }}>
      <svg width={1920} height={1080} style={svgFull}>
        <defs><linearGradient id="hz" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor={C.purple} stopOpacity="0.35" /><stop offset="1" stopColor={C.purple} stopOpacity="0" /></linearGradient></defs>
        <rect x={200} y={ceil - 230 * ans} width={1500} height={230 * ans} fill="url(#hz)" />
        {cs.slice(0, 25).map((cd, i) => { if (i > vis) return null; const k = clamp(vis - i + 1), up_ = cd.c >= cd.o, col = up_ ? C.up : C.down;
          const c = cd.o + (cd.c - cd.o) * k; return <g key={i} opacity={k}><line x1={X(i)} x2={X(i)} y1={Y(cd.o + (cd.h - cd.o) * k)} y2={Y(cd.o + (cd.l - cd.o) * k)} stroke={col} strokeWidth={3} />
            <rect x={X(i) - 14} y={Y(Math.max(cd.o, c))} width={28} height={Math.max(3, Math.abs(Y(cd.o) - Y(c)))} rx={3} fill={col} /></g>; })}
        {t > 5.2 && <g><line x1={X(25)} x2={X(25)} y1={Y(hh)} y2={Y(Math.min(108.7, cur))} stroke={cur >= 108.8 ? C.up : C.down} strokeWidth={3} />
          <rect x={X(25) - 14} y={Y(Math.max(108.8, cur))} width={28} height={Math.max(3, Math.abs(Y(108.8) - Y(cur)))} rx={3} fill={cur >= 108.8 ? C.up : C.down} /></g>}
        <line x1={200} x2={200 + 1500 * mv(t, 0.3, 1.2)} y1={ceil} y2={ceil} stroke={C.gold} strokeWidth={3.5} strokeDasharray="16 10" />
        {Array.from({ length: 14 }, (_, k) => { const q = ent(t, ev('ans') + 0.08 * k, 0.5); const xx = 330 + k * 98, yy = ceil - 40 - (k % 3) * 46;
          return <g key={k} opacity={q * 0.9} transform={`translate(${xx},${yy + (1 - q) * 20})`}><rect x={-30} y={-16} width={60} height={32} rx={8} fill="rgba(16,36,59,0.9)" stroke={C.purple} strokeWidth={1.6} />
            <text x={0} y={7} textAnchor="middle" fill={C.purple} fontFamily={NUM} fontWeight={700} fontSize={16}>{k % 2 ? 'BUY' : 'SL'}</text></g>; })}
      </svg>
      <Txt at={0.6} x={1700} y={ceil - 34} anchor="right" size={30} color={C.gold}>سقفِ واضح</Txt>
      <Txt at={1.6} x={960} y={ceil - 150} size={150} color={C.gold} weight={900} out={ev('ans') - 0.3} style={{ opacity: 0.85 }}>؟</Txt>
      <div style={{ position: 'absolute', left: 230, top: 200, padding: '3px 14px 6px', borderRadius: 999, border: '1px solid rgba(239,199,108,0.5)', fontFamily: FA, fontWeight: 700, fontSize: 20, color: C.gold, opacity: ent(t, 0.4, 0.5) }}>مثال فرضی</div>
    </div>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 470, ...center, flexDirection: 'column', opacity: wk, transform: `translateY(${(1 - wk) * 30}px) scale(${0.96 + 0.04 * wk})` }}>
      <div style={{ fontFamily: FA, fontWeight: 900, fontSize: 190, color: C.gold, textShadow: '0 0 60px rgba(239,199,108,0.35)' }}>نقدینگی</div>
      <div style={{ fontFamily: NUM, fontWeight: 600, fontSize: 40, color: C.mute, letterSpacing: 8, marginTop: -10 }}>LIQUIDITY</div>
    </div>
  </>;
}

// ---------- generic: big typography ----------
export function Kinetic({ shot }) {
  const t = useT(), ev = useEv(), { lines = [], chips = [], kicker, icon } = shot;
  const top = 300 + (icon ? 40 : 0) - (chips.length ? 0 : -40);
  return <>
    {icon && <div style={{ position: 'absolute', left: 960 - 60, top: top - 190 }}><Icon name={icon} size={120} color={C.gold} at={0.15} sw={2.6} /></div>}
    {kicker && <Chip text={kicker[0]} at={ev(kicker[1])} x={960} y={top - 40} color={C.blue} size={32} />}
    {lines.map(([text, k, o = {}], j) => { const a = ev(k), words = text.split(' ');
      const off = lines.slice(0, j).reduce((s, l) => s + (l[2]?.size || 70) * 1.45, 0);
      return <div key={j} style={{ position: 'absolute', left: 0, right: 0, top: top + 40 + off, ...center, direction: 'rtl', gap: (o.size || 70) * 0.28 }}>
        {words.map((w, i) => { const q = ent(t, a + i * 0.08, 0.5); return <span key={i} style={{ fontFamily: FA, fontWeight: 900, fontSize: o.size || 70, color: tone(o.color || C.ink), opacity: q,
          transform: `translateY(${(1 - q) * 22}px)`, display: 'inline-block', filter: `blur(${(1 - q) * 6}px)` }}>{w}</span>; })}
      </div>; })}
    <div style={{ position: 'absolute', left: 0, right: 0, top: top + 70 + lines.reduce((s, l) => s + (l[2]?.size || 70) * 1.45, 0), ...center, gap: 26, direction: 'rtl' }}>
      {chips.map(([text, k, col], j) => { const q = ent(t, ev(k), 0.45); return <div key={j} style={{ opacity: q, transform: `translateY(${(1 - q) * 16}px)`, padding: '10px 30px 14px', borderRadius: 999,
        border: `2px solid ${tone(col)}`, background: 'rgba(8,21,37,0.8)', color: tone(col), fontFamily: FA, fontWeight: 800, fontSize: 38, whiteSpace: 'nowrap' }}>{text}</div>; })}
    </div>
  </>;
}

// ---------- generic: rows that come in on their phrases (ticks or numbers) ----------
export function Rows({ shot }) {
  const t = useT(), ev = useEv(), { rows, title, icon, num } = shot, n = rows.length;
  const rh = n > 4 ? 102 : 116, y0 = 540 - (n * rh) / 2 + 40, cur = rows.reduce((c, r, j) => (t >= ev(r[1]) ? j : c), -1);
  return <>
    {title && <Headline text={title[0]} at={ev(title[1])} y={124} />}
    {icon && <div style={{ position: 'absolute', left: 230, top: 470 }}><Icon name={icon} size={210} color={C.gold} at={0.2} sw={2} /></div>}
    {rows.map(([text, k, kind, sub], j) => { const a = ev(k), q = ent(t, a, 0.5), on = j === cur;
      return <div key={j} style={{ position: 'absolute', right: 300, top: y0 + j * rh, width: 1060, height: rh - 22, ...panel(on ? 'rgba(239,199,108,0.7)' : 'rgba(99,190,239,0.18)'), borderRadius: 20,
        opacity: q * (on || cur < 0 ? 1 : 0.62), transform: `translateX(${(1 - q) * -40}px)`, display: 'flex', alignItems: 'center', direction: 'rtl', padding: '0 26px', gap: 24 }}>
        {kind === 'num' ? <div style={{ width: 58, height: 58, borderRadius: 29, border: `2px solid ${C.gold}`, ...center, fontFamily: FA, fontWeight: 900, fontSize: 32, color: on ? '#0B1626' : C.gold,
          background: on ? C.gold : 'transparent', flex: 'none' }}>{fa(j + 1)}</div> : <div style={{ position: 'relative', width: 58, height: 58, flex: 'none' }}><Mark kind={kind} at={a + 0.25} x={29} y={29} size={58} /></div>}
        <div style={{ fontFamily: FA, fontWeight: 800, fontSize: n > 4 ? 40 : 44, color: C.ink, whiteSpace: 'nowrap' }}>{text}</div>
        {sub && <div style={{ marginRight: 'auto', padding: '4px 18px 8px', borderRadius: 999, border: `1.5px solid ${C.blue}88`, color: C.blue, fontFamily: FA, fontWeight: 700, fontSize: 28 }}>{sub}</div>}
      </div>; })}
  </>;
}

// ---------- generic: cards in a row ----------
export function Cards({ shot }) {
  const t = useT(), ev = useEv(), { cards, title, stagger = 0 } = shot, n = cards.length, cw = n === 2 ? 600 : 480, gap = 60;
  const x0 = 960 + ((n * cw + (n - 1) * gap) / 2);
  return <>
    {title && <Headline text={title[0]} at={ev(title[1])} />}
    {cards.map(([ic, ti, sub, k, col], j) => { const a = ev(k) + j * stagger, q = ent(t, a, 0.55), c = tone(col);
      return <div key={j} style={{ position: 'absolute', left: x0 - (j + 1) * cw - j * gap, top: 300, width: cw, height: 440, ...panel(c + '99'), opacity: q, transform: `translateY(${(1 - q) * 40}px)`,
        ...center, flexDirection: 'column', gap: 22, direction: 'rtl' }}>
        <div style={{ width: 150, height: 150, borderRadius: 75, background: c + '18', border: `2px solid ${c}66`, ...center }}><Icon name={ic} size={92} color={c} at={a + 0.15} /></div>
        <div style={{ fontFamily: FA, fontWeight: 900, fontSize: 54, color: c }}>{ti}</div>
        <div style={{ fontFamily: FA, fontWeight: 600, fontSize: 34, color: C.mute, textAlign: 'center', padding: '0 30px' }}>{sub}</div>
      </div>; })}
  </>;
}

// ---------- generic: the hypothetical chart with the notes column ----------
export function Chart({ shot }) {
  const t = useT(), ev = useEv(), notes = shot.notes || [];
  return <>
    <Headline text={shot.title} at={0.1} y={124} size={42} />
    <ChartBox spec={shot.chart} />
    {notes.map(([text, k, col], j) => { const q = ent(t, ev(k), 0.5), c = tone(col);
      return <div key={j} style={{ position: 'absolute', left: 1262, top: 250 + j * 128, width: 560, height: 100, ...panel(c + '77'), borderRadius: 18, opacity: q, transform: `translateX(${(1 - q) * 30}px)`,
        display: 'flex', alignItems: 'center', gap: 18, padding: '0 24px', direction: 'rtl' }}>
        <div style={{ width: 14, height: 14, borderRadius: 7, background: c, boxShadow: `0 0 14px ${c}`, flex: 'none' }} />
        <div style={{ fontFamily: FA, fontWeight: 800, fontSize: 34, color: C.ink, whiteSpace: 'nowrap' }}>{text}</div>
      </div>; })}
  </>;
}

// ---------- part cards ----------
export function Title({ shot }) {
  const t = useT(), n = shot.n, k1 = ent(t, 0.1, 0.6), k2 = ent(t, 0.35, 0.6), k3 = ent(t, 0.6, 0.5), ln = mv(t, 0.3, 0.9);
  return <>
    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 50%, rgba(239,199,108,0.10), rgba(0,0,0,0) 60%)', opacity: k1 }} />
    <svg width={1920} height={1080} style={svgFull}>
      <circle cx={960} cy={330} r={92} fill="none" stroke={C.gold} strokeWidth={3} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ln} transform="rotate(-90 960 330)" />
      <line x1={960 - 420 * ln} x2={960 + 420 * ln} y1={640} y2={640} stroke={C.gold} strokeOpacity={0.5} strokeWidth={2} />
    </svg>
    <div style={{ position: 'absolute', left: 960, top: 330, transform: 'translate(-50%,-50%)', fontFamily: FA, fontWeight: 900, fontSize: 110, color: C.gold, opacity: k1 }}>{fa(n)}</div>
    <Txt at={0.25} x={960} y={500} size={60} color={C.blue} weight={800}>{`قسمت ${ORD[n]}`}</Txt>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 580, textAlign: 'center', fontFamily: FA, fontWeight: 900, fontSize: 76, color: C.ink, opacity: k2, transform: `translateY(${(1 - k2) * 20}px)`, direction: 'rtl' }}>{shot.name}</div>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 700, ...center, gap: 18, opacity: k3, direction: 'rtl' }}>
      <div style={{ padding: '6px 24px 10px', borderRadius: 999, border: `2px solid ${C.gold}`, color: C.gold, fontFamily: FA, fontWeight: 800, fontSize: 32 }}>{`درس ${fa(shot.lesson)}`}</div>
      {[1, 2, 3, 4, 5].map(i => <div key={i} style={{ width: i === n ? 46 : 14, height: 14, borderRadius: 7, background: i <= n ? C.gold : 'rgba(241,245,251,0.2)' }} />)}
    </div>
  </>;
}

// ---------- S04: five lessons, one video ----------
export function Lessons5() {
  const t = useT(), ev = useEv(), m = mv(t, ev('one'), 1.0), five = ent(t, ev('five'), 0.5);
  return <>
    <Headline text="کل فصل نقدینگی" at={ev('all')} />
    {[11, 12, 13, 14, 15].map((L, j) => { const q = ent(t, ev('l') + j * 0.14, 0.5), xs = 960 + (2 - j) * 290, x = xs + (960 - xs) * m;
      return <div key={L} style={{ position: 'absolute', left: x - 120, top: 380 + m * (j - 2) * 8, width: 240, height: 300, ...panel(C.gold + '88'), opacity: q * (1 - 0.6 * m * (j === 2 ? 0 : 1)),
        transform: `translateY(${(1 - q) * 40}px)`, ...center, flexDirection: 'column', gap: 12 }}>
        <div style={{ fontFamily: FA, fontWeight: 600, fontSize: 32, color: C.mute }}>درس</div>
        <div style={{ fontFamily: FA, fontWeight: 900, fontSize: 96, color: C.gold }}>{fa(L)}</div>
      </div>; })}
    <div style={{ position: 'absolute', left: 960 - 330, top: 350, width: 660, height: 360, ...panel(C.gold), opacity: ent(t, ev('one') + 0.6, 0.5), ...center, flexDirection: 'column', gap: 10, direction: 'rtl' }}>
      <Icon name="play" size={90} color={C.gold} at={ev('one') + 0.7} />
      <div style={{ fontFamily: FA, fontWeight: 900, fontSize: 64, color: C.ink }}>یک ویدیو</div>
      <div style={{ fontFamily: FA, fontWeight: 700, fontSize: 34, color: C.mute }}>درس ۱۱ تا ۱۵، پشت سر هم</div>
    </div>
    <Chip text="۵ قسمت" at={ev('five')} x={960} y={790} solid size={40} style={{ transform: `translate(-50%,-50%) scale(${0.9 + 0.1 * five})` }} />
  </>;
}

// ---------- S07: the definition ----------
export function Define() {
  const t = useT(), ev = useEv(), pr = mv(t, ev('lvl'), 2.4);
  return <>
    <Panel at={ev('w')} x={980} y={210} w={820} h={600} edge={C.gold + '88'}>
      <div style={{ position: 'absolute', right: 50, top: 40, fontFamily: FA, fontWeight: 900, fontSize: 110, color: C.gold }}>نقدینگی</div>
      <div style={{ position: 'absolute', right: 54, top: 200, fontFamily: NUM, fontWeight: 600, fontSize: 30, color: C.mute, letterSpacing: 4 }}>LIQUIDITY · اسم</div>
      <div style={{ position: 'absolute', right: 50, left: 40, top: 280, height: 2, background: 'rgba(241,245,251,0.12)' }} />
      <Txt at={ev('d')} x={770} y={360} anchor="right" size={44} weight={800}>جایی که احتمالِ جمع‌شدنِ</Txt>
      <Txt at={ev('d') + 0.2} x={770} y={430} anchor="right" size={44} weight={800} color={C.gold}>سفارش‌های منتظر</Txt>
      <Txt at={ev('d') + 0.4} x={770} y={500} anchor="right" size={44} weight={800}>زیاد است.</Txt>
    </Panel>
    <Panel at={ev('po')} x={150} y={250} w={720} h={300}>
      <div style={{ position: 'absolute', right: 34, top: 28, display: 'flex', gap: 14, alignItems: 'center', direction: 'rtl' }}>
        <Icon name="hourglass" size={58} color={C.blue} at={ev('po') + 0.2} />
        <div style={{ fontFamily: FA, fontWeight: 900, fontSize: 46, color: C.ink }}>سفارش منتظر</div>
      </div>
      <div style={{ position: 'absolute', right: 36, top: 120, fontFamily: FA, fontWeight: 600, fontSize: 32, color: C.mute, direction: 'rtl' }}>هنوز اجرا نشده</div>
      <div style={{ position: 'absolute', left: 34, top: 112, padding: '6px 20px 10px', borderRadius: 12, background: 'rgba(99,190,239,0.14)', color: C.blue, fontFamily: FA, fontWeight: 800, fontSize: 30 }}>در انتظار</div>
      <div style={{ position: 'absolute', right: 36, top: 196, fontFamily: FA, fontWeight: 800, fontSize: 36, color: C.gold, direction: 'rtl' }}>منتظرِ رسیدنِ قیمت به سطح</div>
    </Panel>
    <svg width={1920} height={1080} style={{ ...svgFull, opacity: ent(t, ev('lvl'), 0.5) }}>
      <line x1={150} x2={870} y1={700} y2={700} stroke={C.gold} strokeWidth={3} strokeDasharray="14 9" />
      <circle cx={190 + 640 * pr} cy={850 - 150 * pr} r={13} fill={C.blue} />
      <path d={`M190,850 Q${400},${830} ${190 + 640 * pr},${850 - 150 * pr}`} fill="none" stroke={C.blue} strokeWidth={2.5} strokeDasharray="5 7" />
    </svg>
    <Txt at={ev('lvl') + 0.3} x={870} y={668} anchor="right" size={28} color={C.gold}>سطح مشخص</Txt>
  </>;
}

// ---------- S10, S13: a stop loss is an order of the other side ----------
export function Equation({ shot }) {
  const t = useT(), ev = useEv(), buy = shot.side === 'buy', col = buy ? C.green : C.red, eq = ent(t, ev('a') + 0.7, 0.4);
  const card = (x, at, ic, txt, c, sub) => { const q = ent(t, at, 0.5); return <div style={{ position: 'absolute', left: x, top: 260, width: 560, height: 300, ...panel(c + 'AA'), opacity: q,
    transform: `translateY(${(1 - q) * 30}px)`, ...center, flexDirection: 'column', gap: 16, direction: 'rtl' }}>
    <Icon name={ic} size={86} color={c} at={at + 0.15} />
    <div style={{ fontFamily: FA, fontWeight: 900, fontSize: 52, color: C.ink }}>{txt}</div>
    <div style={{ fontFamily: NUM, fontWeight: 600, fontSize: 28, color: c }}>{sub}</div></div>; };
  const rows = buy ? ['110.3', '110.4', '110.5', '110.7'] : ['99.7', '99.6', '99.5', '99.3'];
  return <>
    {card(1180, ev('a'), shot.left[1], shot.left[0], C.red, 'STOP LOSS')}
    <div style={{ position: 'absolute', left: 960, top: 410, transform: `translate(-50%,-50%) scale(${0.8 + 0.2 * eq})`, opacity: eq, fontFamily: NUM, fontWeight: 600, fontSize: 130, color: C.gold }}>=</div>
    {card(180, ev('b'), shot.right[1], shot.right[0], col, buy ? 'BUY STOP' : 'SELL STOP')}
    <Panel at={ev('b') + 0.4} x={560} y={640} w={800} h={230}>
      {rows.map((r, j) => { const q = ent(t, ev('b') + 0.55 + j * 0.12, 0.4); return <div key={j} style={{ position: 'absolute', left: 40, right: 40, top: 26 + j * 48, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'space-between', opacity: q,
        fontFamily: NUM, fontWeight: 600, fontSize: 26, color: C.ink, borderBottom: '1px solid rgba(241,245,251,0.06)' }}>
        <span style={{ color: col }}>{buy ? 'BUY' : 'SELL'}</span><span>{r}</span><span style={{ color: C.mute, fontFamily: FA, fontSize: 24 }}>از حد ضرر</span></div>; })}
    </Panel>
    <Txt at={ev('b') + 0.3} x={960} y={190} size={40} color={C.gold}>در عمل یکی هستند</Txt>
  </>;
}

// ---------- S11, S14: the pile of waiting orders above a ceiling / below a floor ----------
export function Pile({ shot }) {
  const t = useT(), ev = useEv(), buy = shot.side === 'buy', ly = buy ? 690 : 380, dir = buy ? -1 : 1;
  const zone = mv(t, ev('pile'), 0.9), nm = ent(t, ev('name'), 0.6);
  const tick = (k, kind) => { const col = kind === 'sl' ? C.red : C.blue, row = Math.floor(k / 9), cx = 360 + (k % 9) * 136 + (row % 2) * 60, cy = ly + dir * (58 + row * 60);
    const a = kind === 'sl' ? 0.2 + k * 0.06 : ev('brk') + 0.2 + (k - 9) * 0.09, q = ent(t, a, 0.5);
    return <g key={kind + k} opacity={q} transform={`translate(${cx},${cy + dir * -(1 - q) * 60})`}><rect x={-56} y={-22} width={112} height={44} rx={10} fill="rgba(16,36,59,0.95)" stroke={col} strokeWidth={1.8} />
      <text x={0} y={8} textAnchor="middle" fill={col} fontFamily={NUM} fontWeight={700} fontSize={20}>{kind === 'sl' ? 'SL' : buy ? 'BUY STOP' : 'SELL STOP'}</text></g>; };
  return <>
    <svg width={1920} height={1080} style={svgFull}>
      <rect x={250} y={buy ? ly - 300 * zone : ly} width={1420} height={300 * zone} rx={20} fill={C.purple} fillOpacity={0.12} stroke={C.purple} strokeOpacity={0.45 * zone} />
      <line x1={250} x2={1670} y1={ly} y2={ly} stroke={C.gold} strokeWidth={4} />
      {Array.from({ length: 9 }, (_, k) => tick(k, 'sl'))}
      {Array.from({ length: 18 }, (_, k) => tick(k + 9, 'brk'))}
    </svg>
    <Txt at={0.2} x={1670} y={ly + (buy ? 40 : -40)} anchor="right" size={32} color={C.gold}>{buy ? 'سقف ۱۱۰' : 'کف ۱۰۰'}</Txt>
    <div style={{ position: 'absolute', left: 300, top: buy ? 830 : 160, display: 'flex', gap: 40, direction: 'rtl', fontFamily: FA, fontWeight: 700, fontSize: 30 }}>
      <span style={{ color: C.red, opacity: ent(t, 0.3, 0.4) }}>■ حد ضررها</span><span style={{ color: C.blue, opacity: ent(t, ev('brk'), 0.4) }}>■ ورودِ منتظرِ شکست</span>
    </div>
    <div style={{ position: 'absolute', left: 1180, top: buy ? 815 : 150, direction: 'rtl', fontFamily: FA, fontWeight: 900, fontSize: 40, color: C.ink, opacity: zone }}>
      <Counter to={240} at={ev('pile')} dur={1.6} style={{ color: C.gold, fontSize: 52 }} /> سفارش منتظر</div>
    <div style={{ position: 'absolute', left: 0, right: 0, top: buy ? 250 : 740, ...center, flexDirection: 'column', opacity: nm, transform: `translateY(${(1 - nm) * 20}px)` }}>
      <div style={{ padding: '12px 44px 18px', borderRadius: 22, background: 'rgba(8,21,37,0.88)', border: `2.5px solid ${C.purple}`, fontFamily: FA, fontWeight: 900, fontSize: 68, color: C.purple, direction: 'rtl' }}>{buy ? 'نقدینگیِ سمتِ خرید' : 'نقدینگیِ سمتِ فروش'}</div>
      <div style={{ marginTop: 10, fontFamily: NUM, fontWeight: 600, fontSize: 30, color: C.mute, letterSpacing: 3 }}>{buy ? 'BUY-SIDE LIQUIDITY' : 'SELL-SIDE LIQUIDITY'}</div>
    </div>
  </>;
}

// ---------- S15: the sentence to remember ----------
export function RuleSplit() {
  const t = useT(), ev = useEv(), u = ent(t, ev('up'), 0.5), d = ent(t, ev('dn'), 0.5), path = mv(t, 0.3, 2.2);
  const pts = [[260, 560], [420, 470], [560, 600], [720, 430], [880, 640], [1040, 450], [1200, 610], [1360, 480], [1520, 590], [1660, 520]];
  const n = Math.max(2, Math.ceil(pts.length * path)), dpath = pts.slice(0, n).map((p, i) => `${i ? 'L' : 'M'}${p[0]},${p[1]}`).join(' ');
  return <>
    <Chip text="به خاطر بسپار" at={ev('mem')} x={960} y={150} color={C.blue} size={32} />
    <svg width={1920} height={1080} style={svgFull}>
      <rect x={220} y={250} width={1480} height={130 * u} fill={C.green} fillOpacity={0.1} />
      <rect x={220} y={680 + 130 * (1 - d)} width={1480} height={130 * d} fill={C.red} fillOpacity={0.1} />
      <line x1={220} x2={1700} y1={380} y2={380} stroke={C.gold} strokeWidth={4} />
      <line x1={220} x2={1700} y1={680} y2={680} stroke={C.gold} strokeWidth={4} />
      <path d={dpath} fill="none" stroke={C.blue} strokeWidth={4} strokeLinejoin="round" opacity={0.8} />
    </svg>
    <Txt at={0.2} x={1700} y={410} anchor="right" size={28} color={C.gold}>سقف</Txt>
    <Txt at={0.2} x={1700} y={650} anchor="right" size={28} color={C.gold}>کف</Txt>
    <Txt at={ev('up')} x={960} y={312} size={58} color={C.green} weight={900}>بالای سقف‌ها ← نقدینگی خرید</Txt>
    <Txt at={ev('dn')} x={960} y={748} size={58} color={C.red} weight={900}>زیر کف‌ها ← نقدینگی فروش</Txt>
  </>;
}

// ---------- S16: a big order needs the other side ----------
export function Counterparty() {
  const t = useT(), ev = useEv(), big = ent(t, ev('big'), 0.6), gather = mv(t, ev('top'), 1.4), ceil = ent(t, ev('top'), 0.6);
  const R = React.useMemo(() => Array.from({ length: 18 }, (_, k) => ({ x: 200 + (k * 137) % 760, y: 320 + ((k * 211) % 420), tx: 230 + k * 42, ty: 325 - (k % 3) * 38 })), []);
  return <>
    <Headline text="چرا این مهم است؟" at={ev('why')} y={124} />
    <div style={{ position: 'absolute', left: 1240, top: 330, width: 460, height: 360, ...panel(C.red + 'AA'), opacity: big, transform: `scale(${0.94 + 0.06 * big})`, ...center, flexDirection: 'column', gap: 14 }}>
      <Icon name="stack" size={120} color={C.red} at={ev('big') + 0.1} />
      <div style={{ fontFamily: FA, fontWeight: 900, fontSize: 56, color: C.ink }}>فروشِ بزرگ</div>
      <div style={{ fontFamily: FA, fontWeight: 700, fontSize: 30, color: C.mute }}>برای پُرشدن، خریدار می‌خواهد</div>
    </div>
    <svg width={1920} height={1080} style={svgFull}>
      <line x1={180} x2={180 + 820 * ceil} y1={360} y2={360} stroke={C.gold} strokeWidth={4} />
      {R.map((r, k) => { const q = ent(t, ev('need') + k * 0.07, 0.45); if (q <= 0) return null; const x = r.x + (r.tx - r.x) * gather, y = r.y + (r.ty - r.y) * gather;
        return <g key={k} opacity={q}><line x1={x + 40} y1={y} x2={1240} y2={510} stroke={C.green} strokeOpacity={0.18 * (1 - gather) + 0.06} strokeWidth={1.5} />
          <rect x={x - 38} y={y - 18} width={76} height={36} rx={9} fill="rgba(16,36,59,0.95)" stroke={C.green} strokeWidth={1.6} />
          <text x={x} y={y + 7} textAnchor="middle" fill={C.green} fontFamily={NUM} fontWeight={700} fontSize={17}>BUY</text></g>; })}
    </svg>
    <Txt at={ev('top') + 0.2} x={1000} y={396} anchor="right" size={28} color={C.gold}>سقف</Txt>
    <Txt at={ev('top') + 0.9} x={590} y={200} size={40} color={C.green}>بیشترین سفارش خرید: بالای سقف</Txt>
  </>;
}

// ---------- S17: the magnet ----------
export function Magnet() {
  const t = useT(), ev = useEv(), pull = mv(t, 0.6, 3.6), k = ent(t, 0.2, 0.6);
  const px = 300 + 1100 * pull, py = 820 - 360 * Math.pow(pull, 1.4);
  return <>
    <svg width={1920} height={1080} style={svgFull}>
      <rect x={260} y={300} width={1400} height={130} fill={C.purple} fillOpacity={0.12 * k} />
      <line x1={260} x2={1660} y1={430} y2={430} stroke={C.gold} strokeWidth={4} opacity={k} />
      {[0, 1, 2].map(i => { const ph = ((t * 0.6 + i / 3) % 1); return <ellipse key={i} cx={1180} cy={300} rx={120 + 260 * ph} ry={40 + 120 * ph} fill="none" stroke={C.gold} strokeOpacity={0.35 * (1 - ph)} strokeWidth={2} />; })}
      <path d={`M300,820 Q${700},${800} ${px},${py}`} fill="none" stroke={C.blue} strokeWidth={4.5} />
      <circle cx={px} cy={py} r={12} fill={C.blue} />
    </svg>
    <div style={{ position: 'absolute', left: 1180 - 90, top: 120 }}><Icon name="magnet" size={180} color={C.gold} at={0.1} sw={3} /></div>
    <Txt at={ev('mag')} x={760} y={220} size={64} color={C.gold} weight={900}>مثل آهنربا</Txt>
    <Txt at={0.4} x={1660} y={466} anchor="right" size={28} color={C.purple}>نقدینگی</Txt>
  </>;
}

// ---------- S21, S48: an active level and a taken level ----------
function MiniLevel({ x, y, w, kind, at, cutAt, takeAt, title }) {
  const t = useT(), up = mv(t, at, 1.0), cut = mv(t, cutAt, 0.7), tk = ent(t, takeAt, 0.5), lx = x + w * 0.62;
  const ly = y + 200, body = kind === 'body';
  return <>
    <div style={{ position: 'absolute', left: x, top: y, width: w, height: 470, ...panel(), borderRadius: 22 }} />
    <Txt at={0.3} x={x + w / 2} y={y + 46} size={34} color={C.blue}>{title}</Txt>
    <svg width={1920} height={1080} style={svgFull}>
      <line x1={x + 40} x2={x + w - 40 - (w - 80 - (lx - x - 40)) * cut} y1={ly} y2={ly} stroke={tk > 0.5 ? 'rgba(241,245,251,0.45)' : C.gold} strokeWidth={4} />
      <line x1={lx} x2={x + w - 40} y1={ly} y2={ly} stroke={C.gold} strokeWidth={2} strokeDasharray="3 9" opacity={0.4 * cut * (1 - tk)} />
      {[0, 1, 2].map(i => <SCandle key={i} x={x + 90 + i * 70} o={ly + 160 - i * 20} c={ly + 120 - i * 25} h={ly + 100 - i * 25} l={ly + 180 - i * 20} w={38} />)}
      <SCandle x={lx} o={ly + 80} c={body ? ly + 80 - 140 * up : ly + 80 - 50 * up} h={ly + 80 - (body ? 175 : 150) * up} l={ly + 110} w={46} k={1} />
    </svg>
    <div style={{ position: 'absolute', left: x + w - 50, top: ly - 64, transform: 'translateX(-100%)', padding: '4px 18px 8px', borderRadius: 12, direction: 'rtl', fontFamily: FA, fontWeight: 800, fontSize: 30,
      color: tk > 0.5 ? C.mute : C.gold, border: `2px solid ${tk > 0.5 ? 'rgba(241,245,251,0.3)' : C.gold}`, background: 'rgba(8,21,37,0.9)' }}>{tk > 0.5 ? 'گرفته‌شده' : 'فعال'}</div>
  </>;
}
export function ActiveTaken({ shot }) {
  const t = useT(), ev = useEv();
  if (shot.mode === 'tags') {
    const only = mv(t, ev('only'), 0.6), L = [[300, C.gold, 5, 'فعال', 'act'], [420, C.blue, 2.5, 'گرفته‌شده', 'taken'], [560, C.blue, 2.5, 'فعال', 'act'], [700, C.gold, 5, 'گرفته‌شده', 'taken']];
    return <>
      <Headline text="کنار هر خط بنویس" at={0.1} />
      <Panel at={0} x={260} y={220} w={1400} h={600} />
      <svg width={1920} height={1080} style={svgFull}>
        {L.map(([y, c, sw, lab, k], j) => { const taken = lab !== 'فعال', d = mv(t, 0.2 + j * 0.15, 0.8); return <line key={j} x1={330} x2={330 + 1000 * d * (taken ? 1 - 0.45 * mv(t, ev(k) + 0.5, 0.6) : 1)} y1={y} y2={y}
          stroke={taken && t > ev(k) + 0.5 ? 'rgba(241,245,251,0.4)' : c} strokeWidth={sw} opacity={1 - (taken ? 0.6 * only : 0)} />; })}
      </svg>
      {L.map(([y, c, sw, lab, k], j) => { const taken = lab !== 'فعال'; return <Chip key={j} text={lab} at={ev(k) + j * 0.12} x={1450} y={y} color={taken ? C.mute : c} size={30}
        style={{ opacity: undefined, filter: taken ? `opacity(${1 - 0.5 * only})` : `drop-shadow(0 0 ${12 * only}px ${c})` }} />; })}
      <Chip text="فقط خط‌های فعال مهم‌اند" at={ev('only')} x={960} y={880} solid color={C.gold} size={36} />
    </>;
  }
  return <>
    <Headline text="قانون ۲ · فعال یا گرفته‌شده" at={0.1} y={124} size={42} />
    <MiniLevel x={1000} y={240} w={760} kind="wick" at={ev('wick')} cutAt={ev('cut')} takeAt={ev('taken')} title="عبور با سایه" />
    <MiniLevel x={160} y={240} w={760} kind="body" at={ev('body')} cutAt={ev('cut')} takeAt={ev('taken')} title="عبور با بدنه" />
    <Txt at={ev('cross')} x={960} y={790} size={36} color={C.ink}>وقتی کندلی از سطح عبور کرد…</Txt>
    <Chip text="خط را کوتاه کن · بنویس: گرفته‌شده" at={ev('cut')} x={960} y={870} color={C.gold} size={34} />
  </>;
}

// ---------- S23: the 10% ruler ----------
export function Ruler() {
  const t = useT(), ev = useEv(), seg = mv(t, ev('ten'), 0.8), gp = mv(t, ev('gap'), 0.7);
  const rx = 260, rw = 900, ry = 640;
  return <>
    <Headline text="قانون ۱۰٪ · سقف‌های برابر" at={0.1} y={124} size={42} />
    <Panel at={0.1} x={1240} y={220} w={540} h={600} />
    <svg width={1920} height={1080} style={svgFull}>
      <SCandle x={1380} o={560} c={430} h={360} l={600} w={56} />
      <SCandle x={1620} o={560} c={440} h={372} l={610} w={56} />
      <line x1={1340} x2={1660} y1={360} y2={360} stroke={C.gold} strokeWidth={2} strokeDasharray="6 6" />
      <line x1={1340} x2={1660} y1={372} y2={372} stroke={C.gold} strokeWidth={2} strokeDasharray="6 6" opacity={gp} />
      <path d={`M1690,360 h${14 * gp} v12 h${-14 * gp}`} fill="none" stroke={C.gold} strokeWidth={3} />
      {/* the average candle size, as a ruler */}
      <g opacity={ent(t, ev('avg'), 0.5)}>
        {[0, 1, 2].map(i => <SCandle key={i} x={360 + i * 140} o={520} c={400 + i * 6} h={380} l={540} w={60} />)}
        <path d="M300,560 h560" stroke={C.blue} strokeWidth={2} />
      </g>
      <rect x={rx} y={ry} width={rw} height={70} rx={12} fill="rgba(16,36,59,0.95)" stroke={C.blue} strokeWidth={2} opacity={ent(t, ev('avg'), 0.5)} />
      {Array.from({ length: 11 }, (_, i) => <line key={i} x1={rx + i * rw / 10} x2={rx + i * rw / 10} y1={ry} y2={ry + (i % 5 ? 26 : 42)} stroke={C.blue} strokeWidth={2} opacity={ent(t, ev('ten') + i * 0.04, 0.3)} />)}
      <rect x={rx + rw - rw / 10} y={ry} width={rw / 10 * seg} height={70} rx={6} fill={C.gold} fillOpacity={0.85} />
    </svg>
    <Txt at={ev('gap')} x={1510} y={290} size={32} color={C.gold}>فاصلهٔ دو سقف</Txt>
    <Txt at={ev('avg')} x={710} y={330} size={34} color={C.blue}>اندازهٔ میانگین کندل‌ها</Txt>
    <Txt at={ev('ten')} x={rx + rw - rw / 20} y={ry + 120} size={36} color={C.gold} weight={900}>۱۰٪</Txt>
    <Txt at={ev('two')} x={rx + rw / 2} y={ry + 36} size={38} color={C.ink} weight={900}>۲ واحد</Txt>
    <Txt at={ev('tenth')} x={rx + rw - rw / 20} y={ry - 40} size={40} color={C.gold} weight={900}>۰٫۲</Txt>
    <Chip text="فاصله کمتر از ۱۰٪ ← برابر" at={ev('eq')} x={1510} y={760} color={C.green} size={30} />
  </>;
}

// ---------- S24: the worked numbers ----------
export function Calc() {
  const t = useT(), ev = useEv(), alt = mv(t, ev('alt'), 0.9), h2 = 372 - 12 - 50 * alt;
  const row = (y, k, a, b, col = C.ink) => { const q = ent(t, ev(k), 0.45); return <div style={{ position: 'absolute', left: 1010, width: 760, top: y, height: 76, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    direction: 'rtl', opacity: q, transform: `translateX(${(1 - q) * 30}px)`, borderBottom: '1px solid rgba(241,245,251,0.08)', padding: '0 34px' }}>
    <span style={{ fontFamily: FA, fontWeight: 700, fontSize: 36, color: C.mute }}>{a}</span><span style={{ fontFamily: FA, fontWeight: 900, fontSize: 44, color: col }}>{b}</span></div>; };
  return <>
    <Headline text="مثال عددی" at={0.1} y={124} size={42} />
    <Panel at={0} x={1000} y={210} w={780} h={650} edge={C.gold + '66'} />
    {row(240, 'h1', 'سقف اول', '۱۱۰')}
    {row(320, 'h2', 'سقف دوم', '۱۱۰٫۱')}
    {row(400, 'd', 'فاصله', '۰٫۱  <  ۰٫۲')}
    {row(480, 'ok', 'نتیجه', 'برابرند ✓', C.green)}
    {row(600, 'alt', 'اگر سقف دوم', '۱۱۰٫۵')}
    {row(680, 'alt', 'فاصله', '۰٫۵  >  ۰٫۲', C.red)}
    {row(760, 'no', 'نتیجه', 'برابر نیستند ✗', C.red)}
    <Panel at={0.2} x={150} y={210} w={780} h={650} />
    <svg width={1920} height={1080} style={svgFull}>
      <SCandle x={380} o={640} c={470} h={372} l={700} w={70} />
      <SCandle x={700} o={640} c={480} h={h2} l={710} w={70} />
      <line x1={320} x2={780} y1={372} y2={372} stroke={C.gold} strokeWidth={2.5} strokeDasharray="8 7" opacity={ent(t, ev('h1'), 0.4)} />
      <line x1={620} x2={780} y1={h2} y2={h2} stroke={alt > 0.5 ? C.red : C.gold} strokeWidth={2.5} strokeDasharray="8 7" opacity={ent(t, ev('h2'), 0.4)} />
      <path d={`M800,${h2} h16 V372 h-16`} fill="none" stroke={alt > 0.5 ? C.red : C.green} strokeWidth={3} opacity={ent(t, ev('d'), 0.4)} />
    </svg>
    <Txt at={ev('h1')} x={380} y={320} size={30} color={C.gold}>۱۱۰</Txt>
    <Txt at={ev('h2')} x={700} y={h2 - 44} size={30} color={alt > 0.5 ? C.red : C.gold}>{alt > 0.5 ? '۱۱۰٫۵' : '۱۱۰٫۱'}</Txt>
  </>;
}

// ---------- S25, S70: not an entry, a point on the map ----------
export function StampMap({ shot }) {
  const t = useT(), ev = useEv(), v2 = shot.variant === 2, k = ent(t, 0, 0.6), unf = mv(t, 0.1, 1.0);
  return <>
    <div style={{ position: 'absolute', left: 260, top: 200, width: 1400, height: 640, borderRadius: 26, overflow: 'hidden', ...panel(C.gold + '55'), opacity: k, transform: `scaleX(${0.7 + 0.3 * unf})` }}>
      <svg width={1400} height={640} style={{ position: 'absolute', inset: 0 }}>
        {Array.from({ length: 4 }, (_, i) => <line key={i} x1={i * 350} x2={i * 350} y1={0} y2={640} stroke="rgba(241,245,251,0.07)" strokeWidth={2} />)}
        {[150, 260, 390, 500].map((y, i) => <path key={i} d={`M0,${y} C300,${y - 60} 600,${y + 70} 900,${y - 20} S1300,${y + 40} 1400,${y}`} fill="none" stroke={i % 2 ? C.blue : C.gold} strokeOpacity={0.3} strokeWidth={2.5} strokeDasharray={i === 1 ? '12 8' : 'none'} />)}
        <path d="M80,560 C300,520 420,300 640,330 S980,170 1180,120" fill="none" stroke={C.blue} strokeWidth={4} strokeOpacity={0.7} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - mv(t, 0.3, 2)} />
      </svg>
      <div style={{ position: 'absolute', left: 640 - 40, top: 330 - 86 }}><Icon name="pin" size={80} color={C.gold} at={0.5} fill="rgba(239,199,108,0.15)" /></div>
      <div style={{ position: 'absolute', left: 640, top: 380, transform: 'translateX(-50%)', fontFamily: FA, fontWeight: 800, fontSize: 30, color: C.gold, opacity: ent(t, 0.7, 0.5) }}>نقدینگی</div>
    </div>
    <Stamp text="محل ورود نیست" at={ev('no')} x={1180} y={420} color={C.red} size={86} rot={-5} />
    {v2 ? <>
      <Chip text="نقشهٔ بازار ✓" at={ev('map')} x={700} y={760} color={C.green} size={40} />
      <Chip text="دستور خرید و فروش ✗" at={ev('nob')} x={1260} y={760} color={C.red} size={40} />
    </> : <Chip text="فقط یک نقطهٔ مهم روی نقشه" at={ev('map')} x={960} y={770} color={C.gold} size={40} />}
  </>;
}

// ---------- S27: two roads after the cross ----------
export function Fork() {
  const t = useT(), ev = useEv(), a = mv(t, 0.2, 2.4), c = mv(t, ev('cross'), 0.8), A = mv(t, ev('a'), 1.4), B = mv(t, ev('b'), 1.4);
  const ly = 470, P = [[220, 820], [420, 700], [560, 760], [760, 580], [880, 630], [1000, ly + 30]];
  const n = Math.max(2, Math.ceil(P.length * a)), base = P.slice(0, n).map((p, i) => `${i ? 'L' : 'M'}${p[0]},${p[1]}`).join(' ');
  return <>
    <svg width={1920} height={1080} style={svgFull}>
      <line x1={200} x2={1720} y1={ly} y2={ly} stroke={C.gold} strokeWidth={4} />
      <path d={base} fill="none" stroke={C.ink} strokeOpacity={0.85} strokeWidth={4.5} strokeLinejoin="round" />
      {a >= 1 && <line x1={1000} y1={ly + 30} x2={1000 + 80 * c} y2={ly + 30 - 110 * c} stroke={C.ink} strokeWidth={4.5} />}
      <path d="M1080,390 C1200,330 1260,520 1400,640 S1600,760 1700,800" fill="none" stroke={C.purple} strokeWidth={5} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - A} />
      <path d="M1080,390 C1200,330 1320,280 1450,250 S1640,215 1700,205" fill="none" stroke={C.blue} strokeWidth={5} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - B} />
      {c > 0 && <circle cx={1000 + 80 * c} cy={ly + 30 - 110 * c} r={12} fill={C.gold} />}
    </svg>
    <Txt at={0.4} x={300} y={ly - 34} anchor="left" size={30} color={C.gold}>سقف ۱۱۰</Txt>
    <Txt at={ev('two')} x={1090} y={300} size={70} color={C.gold} weight={900}>؟</Txt>
    <Chip text="فقط گرفتن نقدینگی ← برگشت" at={ev('a') + 0.6} x={1440} y={860} color={C.purple} size={34} />
    <Chip text="شکست واقعی ← ادامه" at={ev('b') + 0.6} x={1480} y={335} color={C.blue} size={34} />
    <Headline text="دو اتفاق ممکن" at={ev('two')} y={124} size={40} />
  </>;
}

// ---------- S29, S31, S58: the closing rule on one big candle ----------
export function CandleRule({ shot }) {
  const t = useT(), ev = useEv(), { mode } = shot, sweep = mode === 'sweep', ly = 450, cx = 720, has = k => shot.ev[k] != null;
  const w = sweep ? mv(t, ev('wick'), 1.0) : 0, b = mv(t, ev('body'), 1.0);
  const o = 640, hi = sweep ? 640 - 330 * w : 640 - 280 * b, close = sweep ? 640 - 200 * w + 60 * b : 640 - 250 * b;
  const c = close, tag = ent(t, ev('tag'), 0.5);
  return <>
    <Headline text={shot.title} at={0.1} y={124} size={42} />
    <Panel at={0} x={160} y={200} w={1120} h={680} />
    <svg width={1920} height={1080} style={svgFull}>
      <line x1={220} x2={1220} y1={ly} y2={ly} stroke={C.gold} strokeWidth={4} />
      {[0, 1, 2, 3].map(i => <SCandle key={i} x={300 + i * 90} o={700 - i * 18} c={640 - i * 22} h={610 - i * 22} l={730 - i * 18} w={48} />)}
      <SCandle x={cx} o={o} c={c} h={Math.min(hi, c)} l={680} w={110} />
      {sweep && w > 0.9 && <path d={`M${cx + 30},${ly - 40} l120,-60`} stroke={C.purple} strokeWidth={3} opacity={ent(t, ev('wick') + 0.9, 0.4)} />}
    </svg>
    <Txt at={0.3} x={1210} y={ly - 32} anchor="right" size={30} color={C.gold}>{shot.lvl}</Txt>
    {sweep && <Txt at={ev('wick') + 0.9} x={cx + 160} y={ly - 110} anchor="left" size={34} color={C.purple}>{shot.high ? `سایه تا ${shot.high}` : 'سایه: آن طرفِ سطح'}</Txt>}
    {sweep && <Txt at={ev('body') + 0.9} x={cx + 90} y={c + 40} anchor="left" size={34} color={C.blue}>{shot.close ? `بسته‌شدن ${shot.close}` : 'بدنه: همین طرف بسته شد'}</Txt>}
    {!sweep && <Txt at={ev('body') + 0.9} x={cx + 90} y={c + 20} anchor="left" size={34} color={C.blue}>بدنه آن طرفِ سطح بسته شد</Txt>}
    {!sweep && has('ex') && <Txt at={ev('ex')} x={cx} y={c - 60} size={36} color={C.green} weight={900}>{`بسته‌شدن ${shot.close}`}</Txt>}
    {has('l9') && <Chip text="درس ۹ · شکست ساختار" at={ev('l9')} x={1530} y={330} color={C.blue} size={32} />}
    {has('open') && <Chip text="بعد از باز شدن نیویورک" at={ev('open')} x={1530} y={330} color={C.blue} size={32} />}
    <div style={{ position: 'absolute', left: 1530, top: 520, transform: `translate(-50%,-50%) scale(${0.9 + 0.1 * tag})`, opacity: tag, padding: '12px 40px 18px', borderRadius: 22, background: sweep ? C.purple : C.blue,
      color: '#0B1626', fontFamily: FA, fontWeight: 900, fontSize: 58, boxShadow: `0 0 40px ${sweep ? C.purple : C.blue}66` }}>{sweep ? 'جاروکردن' : 'شکست'}</div>
    {has('win') && <div style={{ position: 'absolute', left: 1330, top: 640, display: 'flex', gap: 8, direction: 'ltr' }}>
      {Array.from({ length: 10 }, (_, i) => { const q = ent(t, ev('win') + i * 0.12, 0.3); return <div key={i} style={{ width: 30, height: 64, borderRadius: 6, border: `1.5px solid ${C.gold}88`, background: q > 0.5 ? 'rgba(239,199,108,0.18)' : 'transparent', opacity: 0.3 + 0.7 * q }} />; })}
    </div>}
    {has('win') && <Txt at={ev('win')} x={1530} y={760} size={30} color={C.gold}>۱۰ کندل بعد را ثبت کن</Txt>}
  </>;
}

// ---------- S32: the failed break ----------
export function FailedBreak() {
  const t = useT(), ev = useEv(), a = mv(t, ev('c1'), 1.0), b = mv(t, ev('c2'), 1.0), ly = 470;
  return <>
    <Headline text="حالت سوم: شکستِ ناموفق" at={ev('third')} y={124} size={42} />
    <Panel at={0} x={160} y={210} w={1000} h={650} />
    <svg width={1920} height={1080} style={svgFull}>
      <line x1={220} x2={1100} y1={ly} y2={ly} stroke={C.gold} strokeWidth={4} />
      {[0, 1, 2].map(i => <SCandle key={i} x={300 + i * 90} o={680 - i * 20} c={610 - i * 25} h={580 - i * 25} l={710 - i * 20} w={50} />)}
      {a > 0 && <SCandle x={640} o={560} c={560 - 170 * a} h={560 - 200 * a} l={580} w={100} />}
      {b > 0 && <SCandle x={820} o={400} c={400 + 200 * b} h={370} l={400 + 220 * b} w={100} />}
    </svg>
    <Txt at={ev('c1') + 0.9} x={640} y={330} size={30} color={C.green}>بسته‌شدن آن طرف</Txt>
    <Txt at={ev('c2') + 0.9} x={830} y={660} size={30} color={C.red}>کندل بعدی برگشت</Txt>
    <div style={{ position: 'absolute', left: 1500, top: 380, transform: 'translate(-50%,-50%)', opacity: ent(t, ev('sep'), 0.5), padding: '12px 36px 18px', borderRadius: 22, background: C.purple, color: '#0B1626',
      fontFamily: FA, fontWeight: 900, fontSize: 54, whiteSpace: 'nowrap' }}>شکست ناموفق</div>
    <Txt at={ev('sep') + 0.3} x={1500} y={470} size={32} color={C.mute}>جدا ثبت کن</Txt>
    <Chip text="شکست کامل ✗" at={ev('n1')} x={1500} y={600} color={C.red} size={34} />
    <Chip text="جاروکردن ساده ✗" at={ev('n1') + 0.5} x={1500} y={690} color={C.red} size={34} />
  </>;
}

// ---------- S33: the three labels ----------
export function Labels3() {
  const t = useT(), ev = useEv();
  const card = (j, k, title, sub, col, draw) => { const q = ent(t, ev(k), 0.55), x = 1380 - j * 560;
    return <div key={j} style={{ position: 'absolute', left: x - 250, top: 230, width: 500, height: 620, ...panel(col + 'AA'), opacity: q, transform: `translateY(${(1 - q) * 40}px)` }}>
      <svg width={500} height={380} style={{ position: 'absolute', left: 0, top: 40 }}><line x1={40} x2={460} y1={150} y2={150} stroke={C.gold} strokeWidth={3} />{draw(mv(t, ev(k) + 0.3, 0.9))}</svg>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 430, textAlign: 'center', fontFamily: FA, fontWeight: 900, fontSize: 50, color: col }}>{title}</div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 510, textAlign: 'center', fontFamily: FA, fontWeight: 700, fontSize: 30, color: C.mute, direction: 'rtl' }}>{sub}</div>
    </div>; };
  return <>
    <Headline text="سه برچسب" at={ev('three')} y={124} size={44} />
    {card(0, 'l1', 'جاروکردن', 'فقط سایه آن طرف رفت', C.purple, k => <><SCandle x={250} o={280} c={280 - 80 * k} h={280 - 210 * k} l={300} w={80} />
      <text x={330} y={200 + 0} fill={C.blue} fontFamily={NUM} fontWeight={700} fontSize={22} opacity={k}>109.8</text></>)}
    {card(1, 'l2', 'شکست', 'بدنه آن طرف بسته شد', C.blue, k => <><SCandle x={250} o={280} c={280 - 170 * k} h={280 - 200 * k} l={300} w={80} />
      <text x={330} y={115} fill={C.green} fontFamily={NUM} fontWeight={700} fontSize={22} opacity={k}>110.4</text></>)}
    {card(2, 'l3', 'شکست ناموفق', 'بدنه آن طرف، بعد برگشت', C.purple, k => <><SCandle x={190} o={260} c={260 - 160 * Math.min(1, k * 2)} h={70} l={280} w={70} />
      {k > 0.5 && <SCandle x={320} o={110} c={110 + 160 * (k - 0.5) * 2} h={90} l={290} w={70} />}</>)}
  </>;
}

// ---------- S34: one timeframe for the level and the candle ----------
export function TfMatch() {
  const t = useT(), ev = useEv();
  const pane = (x, k, tf, ok, many) => { const q = ent(t, ev(k) - (ok ? 1.2 : 0), 0.55), n = many ? 26 : 6, cw = many ? 14 : 60;
    return <div style={{ position: 'absolute', left: x, top: 260, width: 760, height: 560, ...panel((ok ? C.green : C.red) + '88'), opacity: q, transform: `translateY(${(1 - q) * 30}px)` }}>
      <div style={{ position: 'absolute', right: 24, top: 20, display: 'flex', gap: 10, direction: 'ltr' }}>
        {['1H', tf].map((s, i) => <div key={i} style={{ padding: '4px 14px', borderRadius: 8, background: i ? (ok ? 'rgba(95,211,166,0.15)' : 'rgba(242,125,136,0.15)') : 'rgba(239,199,108,0.15)', color: i ? (ok ? C.green : C.red) : C.gold, fontFamily: NUM, fontWeight: 700, fontSize: 24 }}>{(i ? 'Candle ' : 'Level ') + s}</div>)}
      </div>
      <svg width={760} height={560} style={{ position: 'absolute', inset: 0 }}>
        <line x1={40} x2={720} y1={220} y2={220} stroke={C.gold} strokeWidth={3} />
        {Array.from({ length: n }, (_, i) => { const x0 = 70 + i * (620 / n), s = Math.sin(i * 0.9) * (many ? 18 : 50), o = 380 + s, c = 360 - s * 0.6 - (many ? 0 : 20);
          return <SCandle key={i} x={x0} o={o} c={c} h={Math.min(o, c) - (many ? 12 : 40)} l={Math.max(o, c) + (many ? 12 : 40)} w={cw} k={ent(t, ev(k) + i * 0.02, 0.3)} />; })}
      </svg>
      <div style={{ position: 'absolute', left: 30, top: 14 }}><Mark kind={ok ? 'tick' : 'cross'} at={ev(k) + 0.4} x={34} y={34} size={64} /></div>
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 30, textAlign: 'center', fontFamily: FA, fontWeight: 800, fontSize: 34, color: ok ? C.green : C.red, direction: 'rtl' }}>{ok ? 'سطح ۱ ساعته، کندل ۱ ساعته' : 'سطح ۱ ساعته، کندل ۵ دقیقه‌ای'}</div>
    </div>; };
  return <>
    <Headline text="سطح و کندل از یک تایم فریم" at={0.25} y={124} size={42} />
    {(() => { const a = mv(t, 1.0, Math.max(1.6, ev('same') - 1.2)), o = 1 - mv(t, ev('h1') - 1.4, 0.3);
      const tag = (s, col, dx) => <div style={{ position: 'absolute', left: 960 + dx * (40 + (1 - a) * 260), top: 228, transform: `translate(${dx > 0 ? '0%' : '-100%'},-50%)`, padding: '6px 18px', borderRadius: 10, background: col + '22', border: `2px solid ${col}88`, color: col, fontFamily: NUM, fontWeight: 700, fontSize: 30, opacity: Math.min(1, a * 2) * o, whiteSpace: 'nowrap' }}>{s}</div>;
      return <>{tag('Level 1H', C.gold, -1)}{tag('Candle 1H', C.green, 1)}
        <div style={{ position: 'absolute', left: 960, top: 228, transform: 'translate(-50%,-50%)', fontFamily: NUM, fontWeight: 900, fontSize: 40, color: C.ink, opacity: mv(t, ev('same'), 0.4) * o, padding: '0 10px' }}>=</div></>; })()}
    {pane(1000, 'h1', '1H', true, false)}
    {pane(160, 'm5', '5m', false, true)}
  </>;
}
