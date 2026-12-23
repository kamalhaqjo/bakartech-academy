// The price-action course look (Level 2 and 3, template of Level 3 lesson 11), used for the fundamental analysis course from lesson 1 on
// (input/BUILD.md: «سبک دورهٔ پرایس اکشن»): background #0D1117 with a warm gold light and drifting gold dust, frosted-glass cards with a gold
// edge, gold #D4AF37 / #E8C96A for the hero, red #E63212 only for loss / warning, green #26A69A for gain / confirm, Vazirmatn + Inter.
// Chrome that never changes between shots: the gold KH logo top left with the badge «فاندامنتال · درس N», «Bakartech» small bottom left,
// word-synced subtitles in a dark glass pill (the spoken word turns gold).
// Motion: entries settle with a high-damping spring (no wobble, no overshoot), moves ease in and out (cubic), every shot has one slow camera move.
// Every piece is a pure function of the shot's local time t, so any frame renders on its own. The scene files keep their old names
// (panel, Panel, Chip, ...) so the lesson-1 scenes run unchanged on this look.
import React, { createContext, useContext } from 'react';
import { AbsoluteFill, Img, spring, staticFile, useCurrentFrame } from 'remotion';

export const FPS = 30;
export const C = { bg: '#0D1117', panel: '#161B22', gold: '#D4AF37', gold2: '#E8C96A', blue: '#5B8DEF', purple: '#8FA7C9', ink: '#EDE6D6', mute: 'rgba(237,230,214,0.6)',
  faint: 'rgba(237,230,214,0.16)', green: '#26A69A', red: '#E63212', up: '#26A69A', down: '#E63212', grid: 'rgba(232,201,106,0.05)' };
export const TONE = { gold: C.gold2, blue: C.blue, purple: C.purple, green: C.green, red: C.red, ink: C.ink, mute: C.mute };
export const tone = k => TONE[k] || k || C.gold2;
export const FA = "'Vazirmatn', sans-serif", NUM = "'Inter', 'Vazirmatn', sans-serif";
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const cubicOut = k => 1 - Math.pow(1 - k, 3);
const cubicIO = k => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
// entries: the Level 3 spring (damping 200: settles without a wobble); a slow reveal (d > 0.6 s) eases out over d
export const ent = (t, at, d = 0.4) => (d > 0.6 ? cubicOut(clamp((t - at) / d))
  : (t <= at ? 0 : spring({ frame: (t - at) * FPS, fps: FPS, config: { damping: 200, mass: 0.7, stiffness: 120 } })));
export const mv = (t, at, d = 0.8) => cubicIO(clamp((t - at) / d));             // moves and exits
export const prog = (t, t0, d = 0.6) => mv(t, t0, d);
export const pop = (t, t0) => ent(t, t0, 0.4);
export const fa = n => String(n).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]).replace(/\./g, '٫');
export const faNum = fa;
export const center = { display: 'flex', alignItems: 'center', justifyContent: 'center' };

export const ShotCtx = createContext({ lead: 0, dur: 1, shot: null });
export const useT = () => { const f = useCurrentFrame(); const { lead } = useContext(ShotCtx); return f / FPS - lead; };
export const useShot = () => useContext(ShotCtx);
// an event time: a key of the shot's events (seconds after the cut, from tools/director.py), a number, or null (= on the cut)
export const useEv = () => { const { shot, dur } = useShot(); return k => (k == null ? 0.25 : typeof k === 'number' ? k : k === 'end' ? dur : (shot.ev[k] ?? (() => { throw new Error(`${shot.id}: no event ${k}`); })())); };

// the frosted-glass card of the price-action course; `edge` tints the border (gold by default)
export const panel = (edge = 'rgba(232,201,106,0.42)') => ({
  background: 'linear-gradient(180deg, rgba(255,255,255,0.095), rgba(255,255,255,0.03))', border: `1.5px solid ${edge}`, borderRadius: 26,
  boxShadow: '0 24px 70px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.13)'
});
export const glass = (tone_ = C.gold) => panel(tone_ === C.gold ? 'rgba(232,201,106,0.55)' : tone_);
// a card that settles in (from slightly below and smaller), optionally fading out at `out`
export function Panel({ at = 0, out = null, x, y, w, h, edge, children, style = {} }) {
  const t = useT(), k = ent(t, at, 0.5), o = out == null ? 1 : 1 - mv(t, out, 0.35);
  return <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, ...panel(edge), opacity: k * o, transform: `translateY(${(1 - k) * 28}px) scale(${0.96 + 0.04 * k})`, ...style }}>{children}</div>;
}
// the key title of a shot (<= 5 words): gold text in a glass pill, top centre
export function Headline({ text, at = 0.1, color = C.gold2, y = 120, size = 46, sub = null }) {
  const t = useT(), k = ent(t, at, 0.5), col = tone(color);
  return <div style={{ position: 'absolute', top: y, left: 0, right: 0, ...center, flexDirection: 'column', opacity: k, transform: `translateY(${(1 - k) * -18}px)`, direction: 'rtl' }}>
    <div style={{ ...panel(col === C.gold2 || col === C.gold ? 'rgba(232,201,106,0.55)' : col + 'AA'), borderRadius: 22, padding: '12px 40px 16px', fontFamily: FA, fontWeight: 900, fontSize: size, color: col === C.ink ? C.gold2 : col, whiteSpace: 'nowrap' }}>{text}</div>
    {sub && <div style={{ marginTop: 14, fontFamily: FA, fontWeight: 600, fontSize: 30, color: C.mute }}>{sub}</div>}
  </div>;
}
// a pill label (glass) - the on-screen text unit (<= 5 words)
export function Chip({ text, at = 0, x, y, color = C.gold2, size = 34, solid = false, anchor = 'center', style = {} }) {
  const t = useT(), k = ent(t, at, 0.45), col = tone(color);
  const tx = anchor === 'center' ? '-50%' : anchor === 'right' ? '-100%' : '0%';
  return <div style={{ position: 'absolute', left: x, top: y, transform: `translate(${tx},-50%) translateY(${(1 - k) * 16}px)`, opacity: k, direction: 'rtl', whiteSpace: 'nowrap',
    padding: '8px 26px 12px', borderRadius: 999, fontFamily: FA, fontWeight: 800, fontSize: size, color: solid ? '#1b1203' : col,
    background: solid ? (col === C.gold2 ? 'linear-gradient(180deg,#FFE48A,#D4AF37 55%,#9C7A1E)' : col) : 'rgba(13,17,23,0.78)', border: `1.5px solid ${solid ? col : col + '99'}`,
    boxShadow: '0 10px 26px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.08)', ...style }}>{text}</div>;
}
// rubber stamp that presses down (no bounce): turned slightly, settles in 0.4 s
export function Stamp({ text, at = 0, x = 960, y = 520, color = C.green, size = 84, rot = -6 }) {
  const t = useT(), k = ent(t, at, 0.4), col = tone(color);
  return <div style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${1.6 - 0.6 * k})`, opacity: k, border: `6px double ${col}`, borderRadius: 18,
    padding: '6px 40px 14px', fontFamily: FA, fontWeight: 900, fontSize: size, color: col, direction: 'rtl', whiteSpace: 'nowrap', background: 'rgba(13,17,23,0.72)' }}>{text}</div>;
}
// tick / cross / warning badge
export function Mark({ kind = 'tick', at = 0, x, y, size = 64 }) {
  const t = useT(), k = ent(t, at, 0.4), d = mv(t, at + 0.05, 0.45), col = kind === 'tick' ? C.green : kind === 'warn' ? C.gold2 : C.red;
  return <svg style={{ position: 'absolute', left: x - size / 2, top: y - size / 2, opacity: k, transform: `scale(${0.8 + 0.2 * k})` }} width={size} height={size} viewBox="0 0 64 64">
    <circle cx={32} cy={32} r={29} fill={col + '22'} stroke={col} strokeWidth={3} />
    {kind === 'tick' && <path d="M18 33 L28 43 L46 22" fill="none" stroke={col} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={44} strokeDashoffset={44 * (1 - d)} />}
    {kind === 'cross' && <path d="M21 21 L43 43 M43 21 L21 43" fill="none" stroke={col} strokeWidth={6} strokeLinecap="round" strokeDasharray={64} strokeDashoffset={64 * (1 - d)} />}
    {kind === 'warn' && <g><path d="M32 14 L52 48 L12 48 Z" fill="none" stroke={col} strokeWidth={4} strokeLinejoin="round" /><rect x={30} y={25} width={4} height={13} rx={2} fill={col} /><circle cx={32} cy={43} r={2.6} fill={col} /></g>}
  </svg>;
}
// gold numbered disc (the Level 3 list number)
export function NumDisc({ n, on = true, size = 56 }) {
  return <div style={{ width: size, height: size, borderRadius: size / 2, flex: 'none', ...center, fontFamily: FA, fontWeight: 900, fontSize: size * 0.52,
    color: on ? '#1b1203' : C.gold2, background: on ? 'linear-gradient(180deg,#FFE48A,#D4AF37 55%,#9C7A1E)' : 'rgba(13,17,23,0.6)', border: `2px solid ${C.gold}`, boxShadow: on ? '0 4px 14px rgba(212,175,55,0.35)' : 'none' }}>{fa(n)}</div>;
}
// a number that counts up (Persian digits)
export function Counter({ to, at = 0, dur = 1.4, style = {} }) {
  const t = useT(), v = Math.round(to * mv(t, at, dur));
  return <span style={{ fontFamily: FA, fontWeight: 900, ...style }}>{fa(v)}</span>;
}

// ---- line icons (64 x 64), stroke in the tone colour ----
const ICON = {
  shield: 'M32 8 L52 15 V31 C52 44 43 52 32 57 C21 52 12 44 12 31 V15 Z',
  door: 'M18 56 V10 H42 V56 M42 32 H50 M50 26 L56 32 L50 38',
  enter: 'M10 32 H40 M32 22 L42 32 L32 42 M44 12 H54 V52 H44',
  clock: 'M32 10 A22 22 0 1 0 32.01 10 Z M32 20 V33 L41 38',
  eye: 'M6 32 C16 16 48 16 58 32 C48 48 16 48 6 32 Z M32 24 A8 8 0 1 0 32.01 24 Z',
  magnet: 'M14 10 V32 A18 18 0 0 0 50 32 V10 H40 V32 A8 8 0 0 1 24 32 V10 Z M14 18 H24 M40 18 H50',
  map: 'M8 14 L24 8 L40 14 L56 8 V50 L40 56 L24 50 L8 56 Z M24 8 V50 M40 14 V56',
  pin: 'M32 56 C32 56 14 38 14 26 A18 18 0 0 1 50 26 C50 38 32 56 32 56 Z M32 20 A6 6 0 1 0 32.01 20 Z',
  book: 'M10 12 H28 C31 12 32 14 32 17 V54 C32 51 30 50 27 50 H10 Z M54 12 H36 C33 12 32 14 32 17 V54 C32 51 34 50 37 50 H54 Z',
  camera: 'M8 20 H20 L24 14 H40 L44 20 H56 V50 H8 Z M32 26 A9 9 0 1 0 32.01 26 Z',
  play: 'M20 12 L50 32 L20 52 Z',
  ruler: 'M6 40 L40 6 L58 24 L24 58 Z M16 30 L22 36 M23 23 L29 29 M30 16 L36 22 M37 9 L43 15',
  hourglass: 'M16 8 H48 M16 56 H48 M20 8 C20 24 44 26 44 32 C44 38 20 40 20 56 M44 8 C44 24 20 26 20 32 C20 38 44 40 44 56',
  people: 'M22 26 A8 8 0 1 0 22.01 26 Z M8 52 C8 42 14 36 22 36 C30 36 36 42 36 52 M44 24 A7 7 0 1 0 44.01 24 Z M38 34 C48 32 56 38 56 50',
  comment: 'M8 12 H56 V42 H28 L16 52 V42 H8 Z M18 24 H46 M18 32 H38',
  like: 'M20 28 V54 H10 V28 Z M20 28 L30 10 C35 10 37 14 36 20 L34 26 H50 C54 26 56 30 55 34 L51 50 C50 53 48 54 45 54 H20',
  bell: 'M16 44 V28 A16 16 0 0 1 48 28 V44 L54 50 H10 Z M26 54 A6 6 0 0 0 38 54',
  calendar: 'M8 14 H56 V54 H8 Z M8 24 H56 M20 8 V18 M44 8 V18 M18 34 H26 M30 34 H38 M42 34 H50 M18 44 H26 M30 44 H38',
  layers: 'M32 8 L58 22 L32 36 L6 22 Z M6 32 L32 46 L58 32 M6 42 L32 56 L58 42',
  target: 'M32 6 A26 26 0 1 0 32.01 6 Z M32 16 A16 16 0 1 0 32.01 16 Z M32 26 A6 6 0 1 0 32.01 26 Z',
  flag: 'M14 58 V8 M14 10 H48 L40 20 L48 30 H14',
  whale: 'M6 36 C10 22 30 18 44 26 C50 20 56 18 58 14 C58 24 54 30 50 32 C50 44 38 52 24 50 C14 49 8 44 6 36 Z M22 34 A2 2 0 1 0 22.01 34 Z',
  stack: 'M10 44 H54 V54 H10 Z M14 32 H50 V42 H14 Z M18 20 H46 V30 H18 Z',
  warn: 'M32 8 L58 54 H6 Z M32 24 V38 M32 45 V47',
  check: 'M14 34 L26 46 L50 18',
  cross: 'M16 16 L48 48 M48 16 L16 48',
  user: 'M32 30 A11 11 0 1 0 32.01 30 Z M12 56 C12 44 20 38 32 38 C44 38 52 44 52 56',
  globe: 'M32 6 A26 26 0 1 0 32.01 6 Z M6 32 H58 M32 6 C22 18 22 46 32 58 M32 6 C42 18 42 46 32 58',
  sun: 'M32 20 A12 12 0 1 0 32.01 20 Z M32 4 V12 M32 52 V60 M4 32 H12 M52 32 H60 M12 12 L18 18 M46 46 L52 52 M12 52 L18 46 M46 18 L52 12',
  snow: 'M32 6 V58 M9 19 L55 45 M9 45 L55 19 M26 10 L32 16 L38 10 M26 54 L32 48 L38 54',
  pen: 'M44 8 L56 20 L24 52 L10 54 L12 40 Z M38 14 L50 26',
  box: 'M10 18 H54 V46 H10 Z',
  gap: 'M10 14 H30 M34 50 H54 M20 14 V30 M44 34 V50 M10 30 H54 M10 34 H54',
  crown: 'M8 48 L12 18 L24 32 L32 12 L40 32 L52 18 L56 48 Z M8 54 H56',
  star: 'M32 6 L39 24 L58 24 L43 36 L49 56 L32 44 L15 56 L21 36 L6 24 L25 24 Z',
  table: 'M8 12 H56 V52 H8 Z M8 24 H56 M8 36 H56 M24 12 V52 M40 12 V52',
  news: 'M10 12 H46 V52 H14 C11 52 10 50 10 48 Z M46 22 H54 V48 C54 50 52 52 50 52 H46 M18 22 H38 M18 30 H38 M18 38 H30',
  bank: 'M8 24 L32 10 L56 24 Z M12 28 V46 M24 28 V46 M40 28 V46 M52 28 V46 M8 50 H56',
  dollar: 'M32 6 V58 M44 18 C40 13 24 12 22 20 C20 30 44 28 42 40 C40 50 22 50 18 44',
  scale: 'M32 10 V54 M20 54 H44 M12 18 H52 M12 18 L6 34 H18 Z M52 18 L46 34 H58 Z',
  chart: 'M8 54 H56 M8 54 V10 M14 44 L26 30 L36 38 L52 16',
};
export function Icon({ name, size = 64, color = C.gold2, at = 0, sw = 3.4, x = null, y = null, fill = 'none' }) {
  const t = useT(), d = mv(t, at, 0.7), k = ent(t, at, 0.4);
  const st = x == null ? { display: 'block', opacity: k } : { position: 'absolute', left: x - size / 2, top: y - size / 2, opacity: k };
  return <svg width={size} height={size} viewBox="0 0 64 64" style={st}>
    <path d={ICON[name] || ICON.box} fill={fill} stroke={tone(color)} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - d} />
  </svg>;
}

// ---- layers that stay on through the whole video (the Level 3 backdrop and brand layer) ----
const rnd = s => { let a = s >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let x = Math.imul(a ^ (a >>> 15), 1 | a); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; }; };
export const seeded = rnd;
const R0 = rnd(1313), DUST = Array.from({ length: 70 }, () => ({ x: R0() * 1920, y: R0() * 1080, r: 0.8 + R0() * 2.4, v: 6 + R0() * 18, a: 0.15 + R0() * 0.45, ph: R0() * 6.28 }));
export function Backdrop() {
  const s = useCurrentFrame() / FPS;
  return <AbsoluteFill style={{ background: `radial-gradient(1100px 700px at 30% 35%, rgba(212,175,55,0.10), rgba(13,17,23,0) 70%), radial-gradient(900px 600px at 80% 80%, rgba(38,166,154,0.07), rgba(13,17,23,0) 70%), ${C.bg}` }}>
    <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0, opacity: 0.35 }}>
      {Array.from({ length: 25 }, (_, i) => <line key={'v' + i} x1={i * 80} y1={0} x2={i * 80} y2={1080} stroke="rgba(232,201,106,0.05)" />)}
      {Array.from({ length: 14 }, (_, i) => <line key={'h' + i} x1={0} y1={i * 80} x2={1920} y2={i * 80} stroke="rgba(232,201,106,0.05)" />)}
      {DUST.map((d, i) => <circle key={i} cx={(d.x + Math.sin(s * 0.3 + d.ph) * 30 + 1920) % 1920} cy={(d.y - s * d.v + 1080 * 4) % 1080} r={d.r} fill={C.gold2} opacity={d.a * (0.6 + 0.4 * Math.sin(s + d.ph))} />)}
    </svg>
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)' }} />
  </AbsoluteFill>;
}
// the brand layer: gold KH logo with the badge «فاندامنتال · درس N» (Level 3: «سطح ۳ · درس N»), Bakartech bottom left
export function Chrome({ badge, hide = false }) {
  const s = useCurrentFrame() / FPS, glint = Math.exp(-(((s % 10) - 1.2) ** 2) / 0.05);
  return <AbsoluteFill style={{ pointerEvents: 'none', opacity: hide ? 0 : 1 }}>
    <Img src={staticFile('kamal_logo.png')} style={{ position: 'absolute', left: 34, top: 18, height: 150, filter: `drop-shadow(0 6px 16px rgba(0,0,0,0.55)) brightness(${1 + 0.35 * glint})`, opacity: clamp(s / 0.8) }} />
    {badge && <div style={{ position: 'absolute', left: 190, top: 66, padding: '4px 18px 8px', borderRadius: 14, background: 'linear-gradient(180deg,#FFE48A,#D4AF37 55%,#9C7A1E)', fontFamily: FA, fontWeight: 900, fontSize: 26, color: '#1b1203', direction: 'rtl', whiteSpace: 'nowrap', boxShadow: '0 6px 16px rgba(0,0,0,0.45)', opacity: clamp((s - 0.3) / 0.8) }}>{badge}</div>}
    <div style={{ position: 'absolute', left: 40, bottom: 26, fontFamily: NUM, fontWeight: 600, fontSize: 28, color: 'rgba(237,230,214,0.6)', letterSpacing: 0.5 }}>Bakartech</div>
  </AbsoluteFill>;
}
// word-synced subtitles in a dark glass pill (the spoken word turns gold)
export function Subtitles({ lines, hide = false }) {
  const s = useCurrentFrame() / FPS;
  const l = lines.filter(x => s >= x.start - 0.05 && s <= x.end + 0.25).pop();
  if (!l || hide) return null;
  const k = clamp((s - l.start + 0.05) / 0.15) * clamp((l.end + 0.25 - s) / 0.15);
  return <div style={{ position: 'absolute', left: 0, right: 0, top: 900, ...center, opacity: k }}>
    <div style={{ background: 'rgba(13,17,23,0.8)', border: '1.5px solid rgba(255,255,255,0.14)', borderRadius: 24, padding: '10px 34px 14px', direction: 'rtl', display: 'flex', gap: 16,
      fontFamily: FA, fontWeight: 700, fontSize: 48, whiteSpace: 'nowrap', boxShadow: '0 12px 40px rgba(0,0,0,0.45)' }}>
      {l.words.map((w, i) => <span key={i} style={{ color: s >= w.s ? C.gold2 : C.ink }}>{w.t}</span>)}
    </div>
  </div>;
}
export const fontCss = `
@font-face{font-family:'Vazirmatn';font-weight:400;src:url(${staticFile('fonts/vazirmatn-arabic-400-normal.woff2')}) format('woff2');unicode-range:U+0600-06FF,U+200C-200E,U+2010-2011,U+204F,U+2E41,U+FB50-FDFF,U+FE80-FEFC}
@font-face{font-family:'Vazirmatn';font-weight:500 600;src:url(${staticFile('fonts/vazirmatn-arabic-400-normal.woff2')}) format('woff2');unicode-range:U+0600-06FF,U+200C-200E,U+FB50-FDFF,U+FE80-FEFC}
@font-face{font-family:'Vazirmatn';font-weight:700 800;src:url(${staticFile('fonts/vazirmatn-arabic-700-normal.woff2')}) format('woff2');unicode-range:U+0600-06FF,U+200C-200E,U+2010-2011,U+204F,U+2E41,U+FB50-FDFF,U+FE80-FEFC}
@font-face{font-family:'Vazirmatn';font-weight:900;src:url(${staticFile('fonts/vazirmatn-arabic-900-normal.woff2')}) format('woff2');unicode-range:U+0600-06FF,U+200C-200E,U+2010-2011,U+204F,U+2E41,U+FB50-FDFF,U+FE80-FEFC}
@font-face{font-family:'Vazirmatn';font-weight:400 600;src:url(${staticFile('fonts/vazirmatn-latin-400-normal.woff2')}) format('woff2');unicode-range:U+0000-00FF,U+2000-206F}
@font-face{font-family:'Vazirmatn';font-weight:700 800;src:url(${staticFile('fonts/vazirmatn-latin-700-normal.woff2')}) format('woff2');unicode-range:U+0000-00FF,U+2000-206F}
@font-face{font-family:'Vazirmatn';font-weight:900;src:url(${staticFile('fonts/vazirmatn-latin-900-normal.woff2')}) format('woff2');unicode-range:U+0000-00FF,U+2000-206F}
@font-face{font-family:'Inter';font-weight:400;src:url(${staticFile('fonts/inter-latin-Regular.woff2')}) format('woff2')}
@font-face{font-family:'Inter';font-weight:500;src:url(${staticFile('fonts/inter-latin-Medium.woff2')}) format('woff2')}
@font-face{font-family:'Inter';font-weight:600 900;src:url(${staticFile('fonts/inter-latin-SemiBold.woff2')}) format('woff2')}
`;
