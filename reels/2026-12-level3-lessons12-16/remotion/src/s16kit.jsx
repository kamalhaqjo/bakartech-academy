// Level 3, lessons 12 to 16 in one video: the generic shots, filled from their fields in tools/shots_data.py, and the chapter card.
// gType: kinetic lines and pills; gList: a column of rows (summaries); gCards: cards in a row (a flow runs left to right); gSheet: a paper
// sheet on the green desk, written by hand; gLevels: price levels in R (target, entry, stop) with the price path drawn point by point.
// A key is either an event name of the shot (seconds from its cut) or a number of seconds. Every shot keeps something moving (a drawn
// line, a glint, the live price) so no stretch of more than 3 s stands still.
import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { C, FA, NUM, clamp, ease, prog, pop, useT, glass, faNum } from './kit.jsx';
import { center, txt, sv, nv, Ico } from './kitL2.jsx';
import { rtl, Chip, SVG, Path, seg, Arrow, Check, XMark, Ring, Spark, Lv, ry, Gly, Badge, NumHead, Pill, DESK, sheet, Box, Cursor, Btn, Heart } from './scenes.jsx';

export const K = (shot, k, d = 0.3) => (typeof k === 'number' ? k : k == null ? d : (shot.ev[k] ?? d));
export const TN = { gold: C.gold2, red: C.red, green: C.green, mute: C.mute, ink: C.ink };
export const GT = { gold: C.gold, red: C.red, green: C.green, mute: 'rgba(255,255,255,0.22)', ink: 'rgba(255,255,255,0.22)' };
const GL_NAMES = ['dollar', 'card', 'camera', 'home', 'wallet', 'link', 'robot', 'fire', 'globe', 'chat', 'lock', 'doc', 'trophy', 'calendar', 'power', 'news', 'moon', 'cart', 'angry', 'usdt', 'passport', 'share', 'search', 'save', 'star', 'gate', 'bank', 'bulb', 'key', 'money', 'rise'];
export const Ic = ({ n, s = 50, c = C.gold2, sw = 8 }) => n === 'heart' ? <svg width={s} height={s} viewBox="-50 -50 100 100"><path d="M 0 34 C -70 -10 -48 -66 0 -30 C 48 -66 70 -10 0 34 Z" fill="none" stroke={c} strokeWidth={sw} strokeLinejoin="round" /></svg>
  : GL_NAMES.includes(n) ? <Gly n={n} s={s} c={c} sw={sw} /> : <Ico n={n} s={s} c={c} sw={sw} />;
// a glint that sweeps across a box every few seconds (keeps long holds alive)
export const Glint = ({ t, period = 3.2, w = '100%', h = '100%', r = 20, delay = 0 }) => { const q = ((t - delay) % period) / period;
  return t > delay && <div style={{ position: 'absolute', inset: 0, width: w, height: h, borderRadius: r, overflow: 'hidden', pointerEvents: 'none' }}>
    <div style={{ position: 'absolute', top: 0, bottom: 0, width: 120, left: `${-20 + 140 * q}%`, background: 'linear-gradient(90deg, rgba(255,255,255,0), rgba(255,236,170,0.16), rgba(255,255,255,0))', transform: 'skewX(-18deg)' }} /></div>; };

// a kinetic line: each word rises out of a soft blur; a gold line also gets an underline drawn from the right
export function KLine({ text, at, y, size = 64, color = C.ink, t, under = null }) {
  const words = text.split(' '), gold = color === C.gold2, u = under ?? gold;
  return <div style={{ position: 'absolute', left: 0, right: 0, top: y, ...center }}><div style={{ position: 'relative', display: 'flex', gap: size * 0.26, ...rtl }}>
    {words.map((w, j) => { const k = prog(t, at + j * 0.08, 0.5); return <span key={j} style={{ ...txt(size, 900, color), opacity: k, transform: `translateY(${(1 - k) * 40}px)`, filter: `blur(${(1 - k) * 8}px)`, display: 'inline-block', textShadow: gold ? '0 0 40px rgba(212,175,55,0.35)' : '0 8px 30px rgba(0,0,0,0.5)' }}>{w}</span>; })}
    {u && <div style={{ position: 'absolute', right: 0, bottom: -14, height: 6, borderRadius: 3, background: `linear-gradient(270deg, ${C.gold2}, ${C.gold})`, width: `${100 * prog(t, at + 0.3, 0.8)}%`, boxShadow: `0 0 ${10 + 8 * Math.sin(t * 3)}px rgba(232,201,106,0.6)` }} />}</div></div>;
}

// ---- gType: kicker chip, kinetic lines, a row of pills ----
export function gType({ shot }) {
  const t = useT(), lines = shot.lines || [], chips = shot.chips || [], n = lines.length, y0 = shot.kicker ? 280 : n === 1 ? 330 : 260;
  return <AbsoluteFill>
    {shot.kicker && <Chip text={shot.kicker[0]} k={pop(t, K(shot, shot.kicker[1], 0.2))} y={150} size={34} />}
    {lines.map(([tx, key, o = {}], i) => <KLine key={i} text={tx} at={K(shot, key, 0.3 + i)} y={o.y ?? y0 + i * (o.size > 60 ? 150 : 130)} size={o.size || 64} color={TN[o.color] || C.ink} t={t} />)}
    <div style={{ position: 'absolute', left: 120, right: 120, top: y0 + n * 140 + 40, ...center, gap: 22, flexWrap: 'wrap', ...rtl }}>
      {chips.map(([tx, key, tone], i) => { const at = K(shot, key, 1.5 + i) + (i && chips[i - 1][1] === key ? 0.35 * i : 0), k = pop(t, at);
        return <div key={i} style={{ position: 'relative', opacity: k, transform: `translateY(${(1 - k) * 18}px) scale(${1 + 0.06 * Math.exp(-((t - at - 0.3) ** 2) / 0.02)})` }}><Pill text={tx} k={1} tone={GT[tone]} color={TN[tone]} size={36} /></div>; })}</div>
  </AbsoluteFill>;
}

// ---- gList: title, optional kicker, rows (icon, text) that light at their keys, a side pill and a foot chip ----
export function gList({ shot }) {
  const t = useT(), rows = shot.rows || [], top = shot.kicker ? 290 : 240, rh = rows.length > 5 ? 78 : 88;
  const lastAt = Math.max(...rows.map(r => K(shot, r[1], 1))), sweep = t > lastAt + 0.8 ? Math.floor((t - lastAt - 0.8) / 0.5) % (rows.length + 3) : -1;
  return <AbsoluteFill>
    <Chip text={shot.title} k={pop(t, 0.1)} y={120} size={38} icon={<Ic n="book" s={38} c={C.gold2} sw={9} />} />
    {shot.kicker && <Chip text={shot.kicker[0]} k={pop(t, K(shot, shot.kicker[1], 0.6))} y={205} size={30} tone={C.gold} color={C.ink} />}
    <div style={{ position: 'absolute', left: 300, top, width: 1320, display: 'flex', flexDirection: 'column', gap: 12, ...rtl }}>
      {rows.map(([tx, key, ic, tone], j) => { const at = K(shot, key, 0.8 + j), k = pop(t, at), on = t > at, hot = sweep === j;
        return <div key={j} style={{ position: 'relative', height: rh, ...glass(on ? GT[tone] || C.gold : 'rgba(255,255,255,0.12)'), display: 'flex', alignItems: 'center', gap: 20, padding: '0 24px', opacity: 0.25 + 0.75 * k, transform: `translateX(${(1 - k) * 34}px) scale(${hot ? 1.015 : 1})`, boxShadow: hot ? `0 0 26px ${TN[tone] || C.gold2}66` : undefined }}>
          <div style={{ width: 54, height: 54, borderRadius: 27, background: on ? 'linear-gradient(180deg,#FFE48A,#D4AF37 55%,#9C7A1E)' : 'rgba(255,255,255,0.08)', ...center, ...txt(28, 900, '#1b1203'), flex: 'none' }}>{faNum(j + 1)}</div>
          <Ic n={ic || 'check'} s={40} c={on ? TN[tone] || C.gold2 : C.mute} sw={9} />
          <span style={txt(rows.length > 5 ? 32 : 36, 900, on ? C.ink : C.mute)}>{tx}</span></div>; })}</div>
    {shot.side && <Chip text={shot.side[0]} k={pop(t, K(shot, shot.side[1], 9))} y={top + rows.length * (rh + 12) + 14} size={30} tone={GT[shot.side[2]]} color={TN[shot.side[2]]} />}
    {shot.foot && <Chip text={shot.foot[0]} k={pop(t, K(shot, shot.foot[1], 10))} y={shot.side ? top + rows.length * (rh + 12) + 96 : top + rows.length * (rh + 12) + 20} size={34} tone={GT[shot.foot[2]]} color={TN[shot.foot[2]]} />}
  </AbsoluteFill>;
}

// ---- gCards: a title, cards in a row (right to left, or a flow left to right with arrows), an optional warning pill ----
export function gCards({ shot }) {
  const t = useT(), cards = shot.cards || [], n = cards.length, gap = shot.flow ? 70 : 30, w = Math.min(400, (1560 - gap * (n - 1)) / n), x0 = (1920 - (n * w + (n - 1) * gap)) / 2;
  const order = shot.flow ? cards.map((c, i) => i) : cards.map((c, i) => n - 1 - i);
  return <AbsoluteFill>
    {shot.title && <Chip text={shot.title[0]} k={pop(t, K(shot, shot.title[1], 0.15))} y={140} size={40} />}
    {cards.map(([lab, key, ic, tone, sub], i) => { const at = K(shot, key, 0.6 + i), k = pop(t, at), x = x0 + order[i] * (w + gap), on = t > at, bob = 6 * Math.sin(t * 1.6 + i);
      return <div key={i} style={{ position: 'absolute', left: x, top: 300 + bob * k, width: w, height: 320, ...glass(on ? GT[tone] || C.gold : 'rgba(255,255,255,0.12)'), opacity: 0.15 + 0.85 * k, transform: `translateY(${(1 - k) * 30}px) scale(${0.94 + 0.06 * k})`, ...center, flexDirection: 'column', gap: 16, padding: '0 18px', ...rtl }}>
        <div style={{ transform: `scale(${1 + 0.15 * Math.exp(-((t - at - 0.3) ** 2) / 0.03)})` }}><Ic n={ic} s={96} c={on ? TN[tone] || C.gold2 : C.mute} sw={7} /></div>
        <span style={{ ...txt(n > 3 ? 32 : 38, 900, on ? C.ink : C.mute), whiteSpace: 'normal', textAlign: 'center', lineHeight: 1.35 }}>{lab}</span>
        {sub && <span style={{ ...txt(24, 800, C.mute), whiteSpace: 'normal', textAlign: 'center' }}>{sub}</span>}
        <Glint t={t} delay={at + 1 + i * 0.4} period={4} r={28} /></div>; })}
    {shot.flow && <SVG>{cards.slice(1).map((c, i) => { const x = x0 + (i + 1) * (w + gap) - gap + 8; return <Arrow key={i} x1={x} y1={460} x2={x + gap - 16} y2={460} c={C.gold2} w={6} head={16} p={prog(t, K(shot, cards[i + 1][1], 1 + i) - 0.2, 0.4)} />; })}</SVG>}
    {shot.warn && <Chip text={shot.warn[0]} k={pop(t, K(shot, shot.warn[1], 5))} y={680} size={34} tone={C.red} color={C.ink} icon={<Ic n="warn" s={36} c={C.red} sw={9} />} />}
    {shot.foot && <Chip text={shot.foot[0]} k={pop(t, K(shot, shot.foot[1], 6))} y={700} size={34} tone={GT[shot.foot[2]]} color={TN[shot.foot[2]]} />}
  </AbsoluteFill>;
}

// ---- gSheet: a sheet on the desk; lines written by hand at their keys, marked ok (tick), x (cross), hl (highlighter); a gold banner on top ----
export function HandLine({ text, at, t, size = 36, color = '#1C2541', dur = null }) {
  const d = dur ?? Math.min(1.6, 0.25 + text.length * 0.035), p = prog(t, at, d);
  return <div style={{ position: 'relative', height: size * 1.5, flex: 1 }}>
    <div style={{ position: 'absolute', inset: 0, ...txt(size, 700, color), clipPath: `inset(0 0 0 ${100 - 100 * p}%)`, ...rtl }}>{text}</div>
    {p > 0 && p < 1 && <svg style={{ position: 'absolute', right: `${100 * p}%`, top: -size * 0.7, transform: 'translateX(14px)' }} width={44} height={size * 1.8} viewBox="0 0 60 120"><path d="M8 110 L22 70 L52 6 L58 10 L30 74 Z" fill="#2B2F3A" /><path d="M8 110 L22 70 L30 74 Z" fill={C.gold} /></svg>}</div>;
}
export function gSheet({ shot }) {
  const t = useT(), lines = shot.lines || [], n = lines.length, lh = n > 5 ? 74 : 86, top = shot.banner ? 150 : 110, fillAt = shot.fill ? K(shot, shot.fill[0], 3) : 1e9, tickAt = shot.ticks ? K(shot, shot.ticks, 1e9) : 1e9;
  return <AbsoluteFill style={DESK}>
    <div style={sheet(500, 140, 920, 700, t, 0.05, -0.6)}>
      <div style={{ ...txt(40, 900, '#3A2E10'), borderBottom: '3px solid rgba(90,74,26,0.35)', paddingBottom: 10 }}>{shot.title}</div>
      {shot.banner && <div style={{ marginTop: 14, padding: '6px 18px 10px', borderRadius: 10, background: 'linear-gradient(180deg,#FFE48A,#E8C96A)', ...txt(30, 900, '#5A3A0A'), opacity: pop(t, K(shot, shot.banner[1], 9)), transform: `scale(${0.9 + 0.1 * pop(t, K(shot, shot.banner[1], 9))})`, transformOrigin: 'right center' }}>{shot.banner[0]}</div>}
      <div style={{ position: 'absolute', left: 34, right: 34, top: top + 20 }}>
        {lines.map(([tx, key, mark], i) => { const at = K(shot, key, 0.6 + i), d = Math.min(1.6, 0.25 + tx.length * 0.035), done = t > at + d, hl = mark === 'hl' ? prog(t, at + d, 0.5) : 0, fills = shot.fill ? shot.fill[1][i] : null, fAt = fillAt + i * 0.9;
          return <div key={i} style={{ height: lh, display: 'flex', alignItems: 'center', gap: 16, borderBottom: '2px solid rgba(90,74,26,0.18)', position: 'relative' }}>
            {hl > 0 && <div style={{ position: 'absolute', right: 40, top: lh * 0.2, height: lh * 0.6, width: `${86 * hl}%`, background: 'rgba(255,214,0,0.42)', borderRadius: 6 }} />}
            <span style={{ ...txt(26, 900, '#8A6A2A'), width: 34, flex: 'none' }}>{faNum(i + 1)}.</span>
            <HandLine text={tx} at={at} t={t} size={n > 5 ? 32 : 36} />
            {fills && <div style={{ position: 'absolute', left: 60, right: 380, top: lh * 0.18 }}><HandLine text={fills} at={fAt} t={t} size={26} color="#1E5A4E" /></div>}
            {mark === 'ok' && done && <Box ok at={at + d} t={t} size={30} />}
            {mark === 'x' && done && <Box ok={false} at={at + d} t={t} size={30} />}
            {shot.ticks && <Box ok at={tickAt + i * 0.35} t={t} size={30} />}</div>; })}</div></div>
    {shot.chip && <Chip text={shot.chip[0]} k={pop(t, K(shot, shot.chip[1], 0.3))} x={1460} y={170} size={32} tone={GT[shot.chip[2]]} color={TN[shot.chip[2]]} />}
  </AbsoluteFill>;
}

// ---- gLevels: target / entry / stop lines in R, the price path point by point, badges, side pills, a close button, the stop moved ----
export function gLevels({ shot }) {
  const t = useT(), X = f => 300 + f * 940, pts = shot.path || [], T = pts.map(p => K(shot, p[2], 0.4));
  const slTo = shot.move_sl ? shot.move_sl[1] : null, slAt = shot.move_sl ? K(shot, shot.move_sl[0], 1e9) : 1e9, slR = slTo == null ? -1 : -1 + (slTo + 1) * ease(prog(t, slAt, 1.0));
  const drawn = [[X(pts[0][0]), ry(pts[0][1]), 1]];
  for (let i = 1; i < pts.length; i++) drawn.push([X(pts[i][0]), ry(pts[i][1]), clamp((t - T[i - 1]) / Math.max(0.3, T[i] - T[i - 1]))]);
  let li = 0; for (let i = 1; i < drawn.length; i++) if (drawn[i][2] > 0) li = i;
  const lp = drawn[li], lq = li ? drawn[li - 1] : lp, f = lp[2], wig = t > T[T.length - 1] ? 7 * Math.sin(t * 3.1) + 4 * Math.sin(t * 7.3) : 0;
  const hx = lq[0] + (lp[0] - lq[0]) * f, hy = lq[1] + (lp[1] - lq[1]) * f + wig;
  const shieldK = shot.shield ? pop(t, K(shot, shot.shield, 1e9)) : 0;
  return <AbsoluteFill>
    {shot.n && <NumHead n={shot.n} label={shot.label} t={t} />}
    <SVG>
      <rect x={260} y={300} width={1150} height={440} rx={18} fill="rgba(19,23,34,0.82)" stroke="rgba(255,255,255,0.1)" strokeWidth={2} opacity={pop(t, 0.1)} />
      {(shot.lv || []).map(([lab, r, tone, key], i) => { const isSL = lab === 'حد ضرر', rr = isSL && slTo != null ? slR : r;
        return <Lv key={i} r={rr} c={TN[tone]} lab={isSL && slTo != null && t > slAt + 0.6 ? 'حد ضرر = ورود' : lab} k={prog(t, K(shot, key, 0.3) + i * 0.12, 0.6)} dash={r === 0 || isSL ? null : '12 8'} w={isSL || r === 0 ? 5 : 4} />; })}
      <Path pts={drawn.slice(0, li + 1).map((p, i) => i === li ? [hx, hy, 1] : p)} w={6} c={C.ink} />
      <circle cx={hx} cy={hy} r={10 + 3 * Math.sin(t * 5)} fill={hy < ry(0) ? C.green : C.red} stroke="#0D1117" strokeWidth={3} />
      {(shot.badges || []).map(([tx, key, xf, r, tone], i) => { const k = pop(t, K(shot, key, 1e9)); return k > 0.01 && <g key={i} opacity={k} transform={`translate(${X(xf)} ${ry(r) - 46}) scale(${0.7 + 0.3 * k})`}><rect x={-tx.length * 10 - 18} y={-26} width={tx.length * 20 + 36} height={44} rx={10} fill="rgba(13,17,23,0.92)" stroke={TN[tone]} strokeWidth={2.5} /><text y={6} textAnchor="middle" direction="rtl" style={sv(26, 900, TN[tone])}>{tx}</text></g>; })}
      {shieldK > 0.01 && <g opacity={shieldK} transform={`translate(${X(0.86)} ${ry(0) - 10}) scale(${0.7 + 0.3 * shieldK})`}><circle r={52} fill="rgba(38,166,154,0.18)" stroke={C.green} strokeWidth={4} /><g transform="translate(-34 -36)"><Ico n="shield" s={68} c={C.green} sw={8} /></g></g>}
    </SVG>
    {shot.btn && (() => { const a = K(shot, shot.btn[0], 1e9), b = K(shot, shot.btn[1], 1e9), reach = ease(prog(t, a, 0.9)) * (1 - ease(prog(t, b, 0.8)));
      return <SVG><Btn x={1620} y={680} w={240} text="بستن" col={C.red} on={1} k={pop(t, a - 0.3)} lock={pop(t, b + 0.2)} /><Cursor x={1760 - 110 * reach} y={760 - 70 * reach} k={pop(t, a - 0.2)} /></SVG>; })()}
    <div style={{ position: 'absolute', left: 1440, top: 300, width: 400, display: 'flex', flexDirection: 'column', gap: 16, ...rtl }}>
      {(shot.side || []).map(([tx, key, tone], i) => <Pill key={i} text={tx} k={pop(t, K(shot, key, 2 + i))} tone={GT[tone]} color={TN[tone]} size={28} style={{ whiteSpace: 'normal' }} />)}</div>
  </AbsoluteFill>;
}

// ---- the chapter card: «فصل N از ۵», the chapter name, «سطح ۳ · درس 12..16», five segments (right to left), the big number behind ----
export function chapter16({ shot }) {
  const t = useT(), n = shot.n, k = pop(t, 0.15), k2 = pop(t, 0.45), k3 = pop(t, 0.9);
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 10, ...center, opacity: 0.07 * k, ...txt(640, 900, C.gold2), transform: `scale(${1 + 0.03 * t})` }}>{faNum(n)}</div>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 200, ...center, opacity: k, transform: `scale(${0.8 + 0.2 * k})` }}><Badge text={`فصل ${faNum(n)} از ۵`} size={46} /></div>
    <KLine text={shot.name} at={0.45} y={330} size={96} color={C.ink} t={t} under />
    <div style={{ position: 'absolute', left: 0, right: 0, top: 520, ...center, opacity: k3, ...txt(36, 800, C.mute), ...rtl }}>{`سطح ۳ · درس ${faNum(shot.lesson)}`}</div>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 620, ...center, gap: 18, direction: 'rtl' }}>
      {[1, 2, 3, 4, 5].map(i => { const kk = pop(t, 0.6 + i * 0.07), cur = i === n, done = i < n;
        return <div key={i} style={{ width: 190, height: 16, borderRadius: 8, background: cur ? C.gold2 : done ? C.green : 'rgba(255,255,255,0.12)', opacity: kk, boxShadow: cur ? `0 0 ${18 + 12 * Math.sin(t * 4)}px ${C.gold2}` : 'none' }} />; })}</div>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 660, ...center, gap: 18, direction: 'rtl' }}>
      {[1, 2, 3, 4, 5].map(i => <div key={i} style={{ width: 190, textAlign: 'center', ...txt(22, 800, i === n ? C.gold2 : C.mute), opacity: pop(t, 0.8 + i * 0.07) }}>{`فصل ${faNum(i)}`}</div>)}</div>
  </AbsoluteFill>;
}
