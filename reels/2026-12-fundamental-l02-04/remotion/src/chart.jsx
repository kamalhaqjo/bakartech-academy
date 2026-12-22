// The hypothetical chart (bakar-director rule 5: realistic like an unnamed platform, the «مثال فرضی» badge and the disclaimer on every chart
// shot). A spec in price units (tools/shots_data.py): candles from waypoints (seeded noise, exact candles in `set`, live candles in `anim`
// that move through prices on events), levels (draw-in, thick / dashed, taken = shortened to the crossing candle and relabelled
// «گرفته‌شده»), purple liquidity zones, boxes, vertical markers, marks (sell / buy arrows, stop-loss tickets), tags, chips and arrows.
// Every time is an event key of the shot (or seconds); everything is a pure function of the shot time.
import React, { useMemo } from 'react';
import { C, FA, NUM, tone, ent, mv, clamp, fa, seeded, useT, useEv, panel } from './kit.jsx';

export function makeCandles(spec) {
  const { n, way, seed = 1, vol = 0.5 } = spec, r = seeded(seed * 7919 + n), set = spec.set || {};
  const at = i => { for (let k = 0; k < way.length - 1; k++) { const [a, pa] = way[k], [b, pb] = way[k + 1]; if (i >= a && i <= b) return pa + (pb - pa) * (i - a) / (b - a); } return way[way.length - 1][1]; };
  const out = []; let prev = at(0) - (at(1) - at(0)) * 0.5;
  for (let i = 0; i < n; i++) {
    if (set[i]) { const [o, h, l, c] = set[i]; out.push({ o, h, l, c }); prev = c; continue; }
    const c = at(i) + (r() - 0.5) * vol * 0.9, o = prev;
    out.push({ o, h: Math.max(o, c) + r() * vol * 0.55, l: Math.min(o, c) - r() * vol * 0.55, c }); prev = c;
  }
  return out;
}
const lerp = (a, b, k) => a + (b - a) * k;
// a live candle: from its open it travels through the keyframes [event, price, seconds]; the wick keeps the extremes it has reached
function liveCandle(cd, keys, t, ev) {
  let cur = cd.o, hi = cd.o, lo = cd.o;
  for (const [k, p, d] of keys) { const a = ev(k), q = mv(t, a, d || 0.8); if (q <= 0) break; const v = lerp(cur, p, q); hi = Math.max(hi, v); lo = Math.min(lo, v); cur = v; if (q < 1) break; }
  return { o: cd.o, c: cur, h: hi, l: lo };
}

export function Chart({ spec, x = 110, y = 196, w = 1110, h = 690, label = true }) {
  const t = useT(), ev = useEv();
  const cs = useMemo(() => makeCandles(spec), [spec]);
  const { lo, hi, n } = spec, padL = 26, padR = 150, padT = 30, padB = 64;
  const iw = w - padL - padR, ih = h - padT - padB;
  const X = i => padL + (i + 0.5) * iw / n, Y = p => padT + (hi - p) / (hi - lo) * ih, cw = Math.max(6, iw / n * 0.58);
  // how many candles are visible: segments [upto, event, seconds]
  const show = spec.show || [[n - 1, 0, 1.6]];
  let vis = -1, part = 1;
  for (const [upto, k, d] of show) { const a = ev(k), q = clamp((t - a) / (d || 1)); if (q <= 0) break; const from = vis; vis = from + (upto - from) * q; part = 1; if (q < 1) break; }
  const shown = Math.floor(vis + 1e-6), frac = vis - shown;
  const anim = spec.anim || {};
  const grid = []; for (let p = Math.ceil(lo / 2) * 2; p <= hi; p += 2) grid.push(p);
  const kIn = ent(t, 0, 0.5);
  return <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, ...panel('rgba(237,230,214,0.2)'), borderRadius: 22, overflow: 'hidden', opacity: kIn, transform: `translateY(${(1 - kIn) * 20}px)` }}>
    <svg width={w} height={h} style={{ position: 'absolute', inset: 0 }}>
      <defs>
        <linearGradient id="zoneP" x1="0" x2="1"><stop offset="0" stopColor={C.purple} stopOpacity="0.05" /><stop offset="1" stopColor={C.purple} stopOpacity="0.28" /></linearGradient>
        <filter id="glow"><feGaussianBlur stdDeviation="4" /></filter>
      </defs>
      {grid.map(p => <line key={p} x1={padL} x2={w - padR + 10} y1={Y(p)} y2={Y(p)} stroke="rgba(237,230,214,0.05)" />)}
      {Array.from({ length: 9 }, (_, k) => <line key={'v' + k} x1={padL + k * iw / 8} x2={padL + k * iw / 8} y1={padT} y2={h - padB + 8} stroke="rgba(237,230,214,0.035)" />)}
      {grid.filter((_, k) => k % 2 === 0).map(p => <text key={'t' + p} x={w - padR + 22} y={Y(p) + 7} fill="rgba(237,230,214,0.32)" fontFamily={NUM} fontSize={19}>{p}</text>)}
      {/* boxes (a rule's five candles, the session before New York) */}
      {(spec.boxes || []).map((b, k) => { const q = ent(t, ev(b.at), 0.6); if (q <= 0) return null; const x0 = X(b.i0) - cw, x1 = X(b.i1) + cw;
        const y0 = b.p1 != null ? Y(b.p1) - 8 : padT + 6, y1 = b.p0 != null ? Y(b.p0) + 8 : h - padB; const col = tone(b.tone);
        return <g key={'b' + k} opacity={q}><rect x={x0} y={y0} width={(x1 - x0) * q} height={y1 - y0} rx={10} fill={col} fillOpacity={0.07} stroke={col} strokeOpacity={0.5} strokeDasharray="6 6" />
          <text x={(x0 + x1) / 2} y={y0 - 10} textAnchor="middle" fill={col} fontFamily={FA} fontWeight={700} fontSize={22} direction="rtl">{b.text}</text></g>; })}
      {/* liquidity zones */}
      {(spec.zones || []).map((z, k) => { const q = mv(t, ev(z.at), 0.8); if (q <= 0) return null; const x0 = X(z.i0 ?? 0), x1 = w - padR + 6;
        return <g key={'z' + k}><rect x={x0} y={Y(z.p1)} width={(x1 - x0) * q} height={Y(z.p0) - Y(z.p1)} fill="url(#zoneP)" stroke={C.purple} strokeOpacity={0.35} />
          <text x={x0 + 16} y={(Y(z.p0) + Y(z.p1)) / 2 + 8} fill={C.purple} opacity={ent(t, ev(z.at) + 0.4, 0.5)} fontFamily={FA} fontWeight={800} fontSize={24} direction="ltr">{z.label}</text></g>; })}
      {/* vertical markers */}
      {(spec.vlines || []).map((v, k) => { const q = mv(t, ev(v.at), 0.7); if (q <= 0) return null; const col = tone(v.tone);
        return <g key={'vl' + k} opacity={q}><line x1={X(v.i) - iw / n / 2} x2={X(v.i) - iw / n / 2} y1={padT} y2={padT + (h - padB - padT) * q} stroke={col} strokeWidth={2} strokeDasharray="10 8" />
          <text x={X(v.i) - iw / n / 2 - 10} y={h - padB + 34} textAnchor="end" fill={col} fontFamily={FA} fontWeight={700} fontSize={22}>{v.label}</text></g>; })}
      {/* candles */}
      {cs.map((cd0, i) => {
        if (i > shown + (frac > 0 ? 1 : 0)) return null;
        let cd = anim[i] ? liveCandle(cd0, anim[i], t, ev) : cd0;
        if (i === shown + 1 && !anim[i]) { const g = frac; cd = { o: cd0.o, c: lerp(cd0.o, cd0.c, g), h: lerp(Math.max(cd0.o, cd0.c), cd0.h, g), l: lerp(Math.min(cd0.o, cd0.c), cd0.l, g) }; }
        const up = cd.c >= cd.o, col = up ? C.up : C.down, top = Y(Math.max(cd.o, cd.c)), bot = Y(Math.min(cd.o, cd.c));
        return <g key={i}><line x1={X(i)} x2={X(i)} y1={Y(cd.h)} y2={Y(cd.l)} stroke={col} strokeWidth={2} />
          <rect x={X(i) - cw / 2} y={top} width={cw} height={Math.max(2, bot - top)} rx={2} fill={col} fillOpacity={up ? 0.92 : 0.9} /></g>;
      })}
      {/* levels */}
      {(spec.levels || []).map((L, k) => {
        const a = ev(L.at), q = mv(t, a, 0.8); if (q <= 0) return null;
        const col = tone(L.tone), x0 = X(L.i0 ?? 0) - cw / 2, xEnd = w - padR + 6;
        const tk = L.taken != null ? mv(t, ev(L.taken), 0.7) : 0, xt = L.ti != null ? X(L.ti) : xEnd, x1 = lerp(x0 + (xEnd - x0) * q, xt, tk);
        const gl = L.glow != null ? ent(t, ev(L.glow), 0.6) : 0, sw = (L.thick ? 4.5 : 2.4) + gl * 1.2;
        return <g key={'l' + k}>
          {gl > 0 && <line x1={x0} x2={x1} y1={Y(L.p)} y2={Y(L.p)} stroke={col} strokeWidth={10} opacity={0.35 * gl} filter="url(#glow)" />}
          <line x1={x0} x2={x1} y1={Y(L.p)} y2={Y(L.p)} stroke={tk > 0.5 ? 'rgba(237,230,214,0.45)' : col} strokeWidth={sw} strokeDasharray={L.dash ? '14 9' : 'none'} />
          {tk > 0 && <line x1={xt} x2={xEnd} y1={Y(L.p)} y2={Y(L.p)} stroke={col} strokeWidth={1.5} strokeDasharray="3 8" opacity={0.35 * (1 - tk)} />}
        </g>;
      })}
      {/* arrows */}
      {(spec.arrows || []).map((A, k) => { const q = mv(t, ev(A.at), 0.9); if (q <= 0) return null; const col = tone(A.tone);
        const x0 = X(A.i0), y0 = Y(A.p0), x1 = lerp(x0, X(A.i1), q), y1 = lerp(y0, Y(A.p1), q), ang = Math.atan2(y1 - y0, x1 - x0);
        return <g key={'a' + k}><line x1={x0} y1={y0} x2={x1} y2={y1} stroke={col} strokeWidth={3.5} strokeDasharray={A.dash ? '12 8' : 'none'} />
          <path d={`M${x1},${y1} l${-18 * Math.cos(ang - 0.45)},${-18 * Math.sin(ang - 0.45)} M${x1},${y1} l${-18 * Math.cos(ang + 0.45)},${-18 * Math.sin(ang + 0.45)}`} stroke={col} strokeWidth={3.5} strokeLinecap="round" opacity={q} /></g>; })}
      {/* marks: sell / buy arrows at a candle, stop-loss tickets above / below the level with a dotted tie */}
      {(spec.marks || []).map((m, k) => { const q = ent(t, ev(m.at) + (k % 3) * 0.12, 0.45); if (q <= 0) return null; const cd = cs[m.i];
        if (m.kind === 'sell' || m.kind === 'buy') { const s = m.kind === 'sell', col = s ? C.red : C.green, yy = s ? Y(cd.h) - 16 : Y(cd.l) + 16;
          return <g key={'m' + k} opacity={q} transform={`translate(${X(m.i)},${yy})`}><path d={s ? 'M-10,-22 L10,-22 L0,0 Z' : 'M-10,22 L10,22 L0,0 Z'} fill={col} />
            {m.label && <text x={0} y={s ? -32 : 52} textAnchor="middle" fill={col} fontFamily={FA} fontWeight={800} fontSize={22}>{m.label}</text>}</g>; }
        if (m.kind === 'sl') { const yy = Y(m.p), src = m.p > cd.c ? Y(cd.h) - 40 : Y(cd.l) + 40;
          return <g key={'m' + k} opacity={q}><line x1={X(m.i)} x2={X(m.i)} y1={src} y2={yy} stroke={C.gold} strokeOpacity={0.5} strokeWidth={1.5} strokeDasharray="3 5" />
            <rect x={X(m.i) - 26} y={yy - 14} width={52} height={28} rx={8} fill="#2A1C22" stroke={C.red} strokeWidth={1.6} transform={`translate(0,${(1 - q) * -10})`} />
            <text x={X(m.i)} y={yy + 7} textAnchor="middle" fill={C.red} fontFamily={NUM} fontWeight={700} fontSize={16}>SL</text>
            {m.label && <text x={X(m.i)} y={m.p > cd.c ? yy - 24 : yy + 44} textAnchor="middle" fill={C.ink} fontFamily={FA} fontWeight={700} fontSize={20}>{m.label}</text>}</g>; }
        return null; })}
    </svg>
    {/* labels (HTML for Persian shaping) */}
    {(spec.levels || []).map((L, k) => { const q = ent(t, ev(L.at) + 0.35, 0.5); if (q <= 0) return null; const tk = L.taken != null ? ent(t, ev(L.taken) + 0.3, 0.5) : 0, col = tone(L.tone);
      return <div key={'ll' + k} style={{ position: 'absolute', right: 12, top: Y(L.p) - 19, opacity: q, direction: 'rtl', whiteSpace: 'nowrap', padding: '3px 14px 6px', borderRadius: 10,
        background: tk > 0.5 ? 'rgba(40,52,70,0.95)' : 'rgba(13,17,23,0.92)', border: `1.5px solid ${tk > 0.5 ? 'rgba(237,230,214,0.3)' : col}`, fontFamily: FA, fontWeight: 800, fontSize: 21, color: tk > 0.5 ? C.mute : col }}>
        {tk > 0.5 ? 'گرفته‌شده' : L.label}</div>; })}
    {(spec.tags || []).map((g, k) => { const q = ent(t, ev(g.at), 0.45); if (q <= 0) return null; const col = tone(g.tone);
      return <div key={'g' + k} style={{ position: 'absolute', left: X(g.i), top: Y(g.p) + (g.up ? -46 : 14), transform: `translateX(-50%) translateY(${(1 - q) * (g.up ? 8 : -8)}px)`, opacity: q,
        fontFamily: FA, fontWeight: 800, fontSize: 21, color: col, whiteSpace: 'nowrap', direction: 'rtl', background: 'rgba(13,17,23,0.85)', padding: '2px 10px 5px', borderRadius: 8 }}>{g.text}</div>; })}
    {(spec.chips || []).map((g, k) => { const q = ent(t, ev(g.at), 0.45); if (q <= 0) return null; const col = tone(g.tone);
      return <div key={'c' + k} style={{ position: 'absolute', left: X(g.i), top: Y(g.p), transform: `translate(-50%,-50%) scale(${0.92 + 0.08 * q})`, opacity: q, whiteSpace: 'nowrap', direction: 'rtl',
        fontFamily: FA, fontWeight: 900, fontSize: 25, color: '#1b1203', background: col, padding: '4px 16px 8px', borderRadius: 12, boxShadow: `0 0 24px ${col}66` }}>{g.text}</div>; })}
    {label && <>
      <div style={{ position: 'absolute', left: 18, top: 14, padding: '3px 14px 6px', borderRadius: 999, background: 'rgba(232,201,106,0.12)', border: '1px solid rgba(232,201,106,0.5)', fontFamily: FA, fontWeight: 700, fontSize: 20, color: C.gold }}>مثال فرضی</div>
      <div style={{ position: 'absolute', left: (spec.vlines || []).length ? 24 : 0, right: (spec.vlines || []).length ? 'auto' : 0, bottom: 10, textAlign: 'center', fontFamily: FA, fontWeight: 500, fontSize: 18, color: 'rgba(237,230,214,0.45)', direction: 'rtl' }}>تصویر آموزشی فرضی؛ نمودار زنده یا پیشنهاد معامله نیست</div>
    </>}
  </div>;
}

// a schematic candle (no price axis) for the anatomy and label diagrams: o/h/l/c in px from a baseline, drawn in by k (0..1)
export function SCandle({ x, o, h, l, c, w = 70, k = 1, glow = false }) {
  const up = c < o, col = up ? C.up : C.down;               // y grows downwards: a close above the open is a smaller y
  const cc = lerp(o, c, k), hh = lerp(Math.min(o, cc), h, k), ll = lerp(Math.max(o, cc), l, k);
  return <g><line x1={x} x2={x} y1={hh} y2={ll} stroke={col} strokeWidth={4} />
    <rect x={x - w / 2} y={Math.min(o, cc)} width={w} height={Math.max(3, Math.abs(cc - o))} rx={5} fill={col} style={glow ? { filter: `drop-shadow(0 0 12px ${col})` } : {}} /></g>;
}
