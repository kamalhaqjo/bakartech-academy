// Generic scenes shared with the Smart Money lessons (the same templates): positioned text, big typography, rows, cards, the hypothetical
// chart with its notes column, a flow of nodes, the call to action and the end card with the owner's photo in a gold circle.
import React from 'react';
import { Img, staticFile } from 'remotion';
import { C, FA, NUM, tone, ent, mv, clamp, fa, useT, useEv, useShot, center, panel, Panel, Headline, Chip, Stamp, Mark, Icon, Counter } from './kit.jsx';
import { Chart as ChartBox } from './chart.jsx';
export const svgFull = { position: 'absolute', inset: 0 };


export function Txt({ at = 0, x, y, size = 40, color = C.ink, weight = 800, anchor = 'center', children, style = {}, d = 0.45, dy = 14, out = null }) {
  const t = useT(), k = ent(t, at, d), o = out == null ? 1 : 1 - mv(t, out, 0.3);
  const tx = anchor === 'center' ? '-50%' : anchor === 'right' ? '-100%' : '0%';
  return <div style={{ position: 'absolute', left: x, top: y, transform: `translate(${tx},-50%) translateY(${(1 - k) * dy}px)`, opacity: k * o, fontFamily: FA, fontWeight: weight, fontSize: size,
    color: tone(color), direction: 'rtl', whiteSpace: 'nowrap', ...style }}>{children}</div>;
}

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
        border: `2px solid ${tone(col)}`, background: 'rgba(13,17,23,0.8)', color: tone(col), fontFamily: FA, fontWeight: 800, fontSize: 38, whiteSpace: 'nowrap' }}>{text}</div>; })}
    </div>
  </>;
}

export function Rows({ shot }) {
  const t = useT(), ev = useEv(), { rows, title, icon, num } = shot, n = rows.length;
  const rh = n > 4 ? 102 : 116, y0 = 540 - (n * rh) / 2 + 40, cur = rows.reduce((c, r, j) => (t >= ev(r[1]) ? j : c), -1);
  return <>
    {title && <Headline text={title[0]} at={ev(title[1])} y={124} />}
    {icon && <div style={{ position: 'absolute', left: 230, top: 470 }}><Icon name={icon} size={210} color={C.gold} at={0.2} sw={2} /></div>}
    {rows.map(([text, k, kind, sub], j) => { const a = ev(k), q = ent(t, a, 0.5), on = j === cur;
      return <div key={j} style={{ position: 'absolute', right: 300, top: y0 + j * rh, width: 1060, height: rh - 22, ...panel(on ? 'rgba(232,201,106,0.7)' : 'rgba(237,230,214,0.18)'), borderRadius: 20,
        opacity: q * (on || cur < 0 ? 1 : 0.62), transform: `translateX(${(1 - q) * -40}px)`, display: 'flex', alignItems: 'center', direction: 'rtl', padding: '0 26px', gap: 24 }}>
        {kind === 'num' ? <div style={{ width: 58, height: 58, borderRadius: 29, border: `2px solid ${C.gold}`, ...center, fontFamily: FA, fontWeight: 900, fontSize: 32, color: on ? '#1b1203' : C.gold,
          background: on ? C.gold : 'transparent', flex: 'none' }}>{fa(j + 1)}</div> : <div style={{ position: 'relative', width: 58, height: 58, flex: 'none' }}><Mark kind={kind} at={a + 0.25} x={29} y={29} size={58} /></div>}
        <div style={{ fontFamily: FA, fontWeight: 800, fontSize: n > 4 ? 40 : 44, color: C.ink, whiteSpace: 'nowrap' }}>{text}</div>
        {sub && <div style={{ marginRight: 'auto', padding: '4px 18px 8px', borderRadius: 999, border: `1.5px solid ${C.blue}88`, color: C.blue, fontFamily: FA, fontWeight: 700, fontSize: 28 }}>{sub}</div>}
      </div>; })}
  </>;
}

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

export function Flow({ shot }) {
  const t = useT(), ev = useEv(), { nodes, title } = shot, n = nodes.length, gap = n === 4 ? 410 : 520, x0 = 960 + gap * (n - 1) / 2;
  const at = nodes.map(nd => ev(nd[3])), cur = at.reduce((c, a, j) => (t >= a ? j : c), -1), dot = cur >= 0 && cur < n - 1 ? clamp((t - at[cur]) / Math.max(0.6, at[cur + 1] - at[cur])) : 0;
  return <>
    {title && <Headline text={title[0]} at={ev(title[1])} y={124} size={44} />}
    <svg width={1920} height={1080} style={svgFull}>
      {nodes.slice(1).map((_, j) => { const xa = x0 - j * gap - 140, xb = x0 - (j + 1) * gap + 140, q = mv(t, at[j + 1] - 0.4, 0.5);
        return <g key={j}><line x1={xa} x2={xb} y1={480} y2={480} stroke="rgba(237,230,214,0.15)" strokeWidth={4} /><line x1={xa} x2={xa + (xb - xa) * q} y1={480} y2={480} stroke={C.gold} strokeWidth={4} />
          <path d={`M${xb + 10},468 l-16,12 l16,12`} fill="none" stroke={q > 0.95 ? C.gold : 'rgba(237,230,214,0.2)'} strokeWidth={4} /></g>; })}
      {cur >= 0 && cur < n - 1 && <circle cx={x0 - cur * gap - 140 - (gap - 280) * dot} cy={480} r={9} fill={C.gold} opacity={0.8} />}
    </svg>
    {nodes.map(([ic, a, b], j) => { const q = ent(t, at[j], 0.55), on = j === cur, x = x0 - j * gap;
      return <div key={j} style={{ position: 'absolute', left: x - 140, top: 330, width: 280, ...center, flexDirection: 'column', opacity: 0.25 + 0.75 * q, transform: `translateY(${(1 - q) * 24}px)` }}>
        <div style={{ width: 280, height: 300, ...panel(on ? C.gold : 'rgba(237,230,214,0.25)'), ...center, flexDirection: 'column', gap: 14, boxShadow: on ? '0 0 40px rgba(232,201,106,0.25)' : panel().boxShadow }}>
          <Icon name={ic} size={84} color={on ? C.gold : C.blue} at={at[j]} />
          <div style={{ fontFamily: FA, fontWeight: 900, fontSize: 36, color: C.ink, textAlign: 'center', padding: '0 14px', direction: 'rtl' }}>{a}</div>
          <div style={{ fontFamily: FA, fontWeight: 700, fontSize: 26, color: C.mute, textAlign: 'center', padding: '0 14px', direction: 'rtl' }}>{b}</div>
        </div></div>; })}
  </>;
}

export function CTA() {
  const t = useT(), ev = useEv(), lp = mv(t, ev('like') + 0.3, 0.25) - mv(t, ev('like') + 0.55, 0.25), fp = mv(t, ev('follow') + 0.3, 0.25) - mv(t, ev('follow') + 0.55, 0.25);
  const liked = t > ev('like') + 0.45, fol = t > ev('follow') + 0.45;
  const btn = (x, k, ic, a, b, on, p, col) => <div style={{ position: 'absolute', left: x, top: 400, width: 560, height: 170, borderRadius: 85, ...center, gap: 22, direction: 'rtl', opacity: ent(t, ev(k) - 0.6, 0.5),
    background: on ? col : 'rgba(22,27,34,0.95)', border: `3px solid ${col}`, transform: `scale(${1 - 0.05 * p})`, boxShadow: on ? `0 0 40px ${col}55` : 'none' }}>
    <Icon name={ic} size={80} color={on ? '#1b1203' : col} at={ev(k) - 0.5} /><span style={{ fontFamily: FA, fontWeight: 900, fontSize: 56, color: on ? '#1b1203' : C.ink }}>{on ? b : a}</span></div>;
  return <>
    <Txt at={0.1} x={960} y={250} size={50} color={C.ink}>اگر برایت مفید بود</Txt>
    {btn(1060, 'like', 'like', 'لایک', 'لایک شد', liked, lp, C.gold)}
    {btn(300, 'follow', 'bell', 'دنبال کن', 'دنبال می‌کنی', fol, fp, C.blue)}
    <Txt at={ev('follow') + 0.4} x={960} y={700} size={38} color={C.mute}>تا درس‌های بعدی را از دست ندهی</Txt>
    <div style={{ position: 'absolute', left: 960, top: 790, transform: 'translateX(-50%)', fontFamily: NUM, fontWeight: 600, fontSize: 40, color: C.gold, opacity: ent(t, 0.6, 0.5) }}>@kamalhaqjo</div>
  </>;
}

export function EndCard() {
  const t = useT(), ev = useEv(), ring = mv(t, 0.2, 1.2), ph = ent(t, 0.4, 0.8), nm = ent(t, ev('name'), 0.6), rl = ent(t, ev('role'), 0.6), out = 1 - mv(t, useShotDur() - 0.9, 0.8);
  return <div style={{ position: 'absolute', inset: 0, opacity: out }}>
    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 42%, rgba(232,201,106,0.12), rgba(0,0,0,0) 55%)' }} />
    <svg width={1920} height={1080} style={svgFull}><circle cx={960} cy={380} r={196} fill="none" stroke={C.gold} strokeWidth={8} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ring} transform="rotate(-90 960 380)" /></svg>
    <div style={{ position: 'absolute', left: 960 - 180, top: 380 - 180, width: 360, height: 360, borderRadius: 180, overflow: 'hidden', opacity: ph, transform: `scale(${0.96 + 0.04 * ph})` }}>
      <Img src={staticFile('kamal.jpg')} style={{ width: 360, height: 360, objectFit: 'cover' }} /></div>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 620, textAlign: 'center', fontFamily: FA, fontWeight: 900, fontSize: 72, color: C.ink, opacity: nm, transform: `translateY(${(1 - nm) * 16}px)` }}>کمال حقجو</div>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 720, textAlign: 'center', fontFamily: FA, fontWeight: 700, fontSize: 38, color: C.gold, opacity: rl, direction: 'rtl' }}>مربی و تحلیل‌گر بازارهای مالی</div>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 800, ...center, gap: 30, opacity: ent(t, ev('role') + 0.5, 0.6) }}>
      <span style={{ fontFamily: NUM, fontWeight: 600, fontSize: 34, color: C.blue }}>youtube.com/@kamalhaqjo</span>
      <span style={{ width: 2, height: 36, background: 'rgba(237,230,214,0.2)' }} />
      <span style={{ fontFamily: NUM, fontWeight: 600, fontSize: 34, color: C.mute, letterSpacing: 1 }}>Bakartech</span></div>
  </div>;
}
function useShotDur() { return useShot().dur; }
