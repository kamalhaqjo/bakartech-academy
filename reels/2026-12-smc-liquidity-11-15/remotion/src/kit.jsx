// Smart Money course look (lessons 1-10, BUILD.md section 3 and the bakar-director skill): navy #081525 with a soft radial light, panels
// #10243B, gold #EFC76C, structure blue #63BEEF, zone purple #B2A0F8, text #F1F5FB; red only for loss / warning, green only for gain / confirm.
// Chrome that never changes between shots: the glass handle pill (logo + @kamalhaqjo) top left, the header «اسمارت مانی | فصل نقدینگی» with
// the part chip top right, «Bakartech» small bottom left, a thin gold progress bar per part along the bottom, word-synced subtitles.
// Motion language: expo.out for entries (0.4 s), power2.inOut for moves (0.8 s), no bounce, no overshoot.
// Every piece is a pure function of the shot's local time t, so any frame renders on its own.
import React, { createContext, useContext } from 'react';
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from 'remotion';

export const FPS = 30;
export const C = { bg: '#081525', panel: '#10243B', gold: '#EFC76C', blue: '#63BEEF', purple: '#B2A0F8', ink: '#F1F5FB', mute: 'rgba(241,245,251,0.62)',
  faint: 'rgba(241,245,251,0.16)', green: '#5FD3A6', red: '#F27D88', up: '#5FD3A6', down: '#F08A94', grid: 'rgba(99,190,239,0.07)' };
export const TONE = { gold: C.gold, blue: C.blue, purple: C.purple, green: C.green, red: C.red, ink: C.ink, mute: C.mute };
export const tone = k => TONE[k] || k || C.gold;
export const FA = "'Vazirmatn', sans-serif", NUM = "'Inter', 'Vazirmatn', sans-serif";
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const expo = k => (k >= 1 ? 1 : 1 - Math.pow(2, -10 * k));
const io = k => (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2);
export const ent = (t, at, d = 0.4) => expo(clamp((t - at) / d));          // entries: expo.out
export const mv = (t, at, d = 0.8) => io(clamp((t - at) / d));             // moves and exits: power2.inOut
export const fa = n => String(n).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]).replace(/\./g, '٫');
export const center = { display: 'flex', alignItems: 'center', justifyContent: 'center' };

export const ShotCtx = createContext({ lead: 0, dur: 1, shot: null });
export const useT = () => { const f = useCurrentFrame(); const { lead } = useContext(ShotCtx); return f / FPS - lead; };
export const useShot = () => useContext(ShotCtx);
// an event time: a key of the shot's events (seconds after the cut, from tools/director.py), a number, or null (= on the cut)
export const useEv = () => { const { shot, dur } = useShot(); return k => (k == null ? 0.25 : typeof k === 'number' ? k : k === 'end' ? dur : (shot.ev[k] ?? (() => { throw new Error(`${shot.id}: no event ${k}`); })())); };

export const panel = (edge = 'rgba(99,190,239,0.22)') => ({
  background: 'linear-gradient(180deg, rgba(23,50,82,0.94), rgba(16,36,59,0.94))', border: `1.5px solid ${edge}`, borderRadius: 26,
  boxShadow: '0 26px 60px rgba(0,0,0,0.42), inset 0 1px 0 rgba(255,255,255,0.07)'
});
// a panel that settles in (rises 24 px and sharpens), optionally fading out at `out`
export function Panel({ at = 0, out = null, x, y, w, h, edge, children, style = {} }) {
  const t = useT(), k = ent(t, at, 0.5), o = out == null ? 1 : 1 - mv(t, out, 0.35);
  return <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, ...panel(edge), opacity: k * o, transform: `translateY(${(1 - k) * 24}px)`, ...style }}>{children}</div>;
}
// the short key title of a shot (<= 5 words), top centre under the chrome
export function Headline({ text, at = 0.1, color = C.ink, y = 132, size = 46, sub = null }) {
  const t = useT(), k = ent(t, at, 0.5);
  return <div style={{ position: 'absolute', top: y, left: 0, right: 0, ...center, flexDirection: 'column', opacity: k, transform: `translateY(${(1 - k) * -14}px)`, direction: 'rtl' }}>
    <div style={{ fontFamily: FA, fontWeight: 900, fontSize: size, color, whiteSpace: 'nowrap' }}>{text}</div>
    <div style={{ marginTop: 10, height: 4, width: 120 * ent(t, at + 0.25, 0.6), borderRadius: 2, background: `linear-gradient(270deg, ${C.gold}, rgba(239,199,108,0.2))` }} />
    {sub && <div style={{ marginTop: 10, fontFamily: FA, fontWeight: 500, fontSize: 30, color: C.mute }}>{sub}</div>}
  </div>;
}
// a pill label (glass) - the on-screen text unit (<= 5 words)
export function Chip({ text, at = 0, x, y, color = C.gold, size = 34, solid = false, anchor = 'center', style = {} }) {
  const t = useT(), k = ent(t, at, 0.45), col = tone(color);
  const tx = anchor === 'center' ? '-50%' : anchor === 'right' ? '-100%' : '0%';
  return <div style={{ position: 'absolute', left: x, top: y, transform: `translate(${tx},-50%) translateY(${(1 - k) * 16}px)`, opacity: k, direction: 'rtl', whiteSpace: 'nowrap',
    padding: '8px 26px 12px', borderRadius: 999, fontFamily: FA, fontWeight: 800, fontSize: size, color: solid ? '#0B1626' : col,
    background: solid ? col : 'rgba(8,21,37,0.82)', border: `2px solid ${solid ? col : col + '88'}`, boxShadow: '0 10px 26px rgba(0,0,0,0.35)', ...style }}>{text}</div>;
}
// rubber stamp that presses down (no bounce): turned slightly, settles in 0.4 s
export function Stamp({ text, at = 0, x = 960, y = 520, color = C.green, size = 84, rot = -6 }) {
  const t = useT(), k = ent(t, at, 0.4), col = tone(color);
  return <div style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${1.6 - 0.6 * k})`, opacity: k, border: `6px double ${col}`, borderRadius: 18,
    padding: '6px 40px 14px', fontFamily: FA, fontWeight: 900, fontSize: size, color: col, direction: 'rtl', whiteSpace: 'nowrap', background: 'rgba(8,21,37,0.7)' }}>{text}</div>;
}
// tick / cross badge
export function Mark({ kind = 'tick', at = 0, x, y, size = 64 }) {
  const t = useT(), k = ent(t, at, 0.4), d = mv(t, at + 0.05, 0.45), col = kind === 'tick' ? C.green : kind === 'warn' ? C.gold : C.red;
  return <svg style={{ position: 'absolute', left: x - size / 2, top: y - size / 2, opacity: k, transform: `scale(${0.8 + 0.2 * k})` }} width={size} height={size} viewBox="0 0 64 64">
    <circle cx={32} cy={32} r={29} fill={col + '22'} stroke={col} strokeWidth={3} />
    {kind === 'tick' && <path d="M18 33 L28 43 L46 22" fill="none" stroke={col} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={44} strokeDashoffset={44 * (1 - d)} />}
    {kind === 'cross' && <path d="M21 21 L43 43 M43 21 L21 43" fill="none" stroke={col} strokeWidth={6} strokeLinecap="round" strokeDasharray={64} strokeDashoffset={64 * (1 - d)} />}
    {kind === 'warn' && <g><path d="M32 14 L52 48 L12 48 Z" fill="none" stroke={col} strokeWidth={4} strokeLinejoin="round" /><rect x={30} y={25} width={4} height={13} rx={2} fill={col} /><circle cx={32} cy={43} r={2.6} fill={col} /></g>}
  </svg>;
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
};
export function Icon({ name, size = 64, color = C.gold, at = 0, sw = 3.4, x = null, y = null, fill = 'none' }) {
  const t = useT(), d = mv(t, at, 0.7), k = ent(t, at, 0.4);
  const st = x == null ? { display: 'block', opacity: k } : { position: 'absolute', left: x - size / 2, top: y - size / 2, opacity: k };
  return <svg width={size} height={size} viewBox="0 0 64 64" style={st}>
    <path d={ICON[name] || ICON.box} fill={fill} stroke={tone(color)} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - d} />
  </svg>;
}

// ---- layers that stay on through the whole video ----
const rnd = s => { let a = s >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let x = Math.imul(a ^ (a >>> 15), 1 | a); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; }; };
export const seeded = rnd;
const R0 = rnd(1111), MOTES = Array.from({ length: 46 }, () => ({ x: R0() * 1920, y: R0() * 1080, r: 0.7 + R0() * 1.8, v: 4 + R0() * 10, a: 0.10 + R0() * 0.25, ph: R0() * 6.28 }));
export function Backdrop() {
  const s = useCurrentFrame() / FPS, lx = 46 + 6 * Math.sin(s / 23), ly = 38 + 5 * Math.cos(s / 29);
  return <AbsoluteFill style={{ background: `radial-gradient(1300px 900px at ${lx}% ${ly}%, #10294A 0%, #0B1C33 38%, #081525 66%, #050D19 100%)` }}>
    <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
      {Array.from({ length: 33 }, (_, i) => <line key={'v' + i} x1={i * 60} y1={0} x2={i * 60} y2={1080} stroke={C.grid} />)}
      {Array.from({ length: 19 }, (_, i) => <line key={'h' + i} x1={0} y1={i * 60} x2={1920} y2={i * 60} stroke={C.grid} />)}
      {MOTES.map((d, i) => <circle key={i} cx={(d.x + Math.sin(s * 0.25 + d.ph) * 24 + 1920) % 1920} cy={(d.y - s * d.v + 1080 * 6) % 1080} r={d.r} fill={C.blue} opacity={d.a * (0.6 + 0.4 * Math.sin(s * 0.8 + d.ph))} />)}
    </svg>
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 58%, rgba(0,0,0,0.42) 100%)' }} />
  </AbsoluteFill>;
}
export function Chrome({ part, partProg, hide = false }) {
  const s = useCurrentFrame() / FPS, k = clamp(s / 0.8), glint = Math.exp(-(((s % 12) - 1.5) ** 2) / 0.06);
  return <AbsoluteFill style={{ pointerEvents: 'none', opacity: hide ? 0 : 1 }}>
    {/* handle pill: glass with the gold logo */}
    <div style={{ position: 'absolute', left: 38, top: 30, height: 64, display: 'flex', alignItems: 'center', gap: 12, padding: '0 26px 0 8px', borderRadius: 999, opacity: k,
      background: 'linear-gradient(180deg, rgba(255,255,255,0.10), rgba(255,255,255,0.03))', border: '1.5px solid rgba(239,199,108,0.45)', boxShadow: '0 10px 26px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.12)' }}>
      <Img src={staticFile('kamal_logo.png')} style={{ height: 54, filter: `brightness(${1 + 0.3 * glint})` }} />
      <span style={{ fontFamily: NUM, fontWeight: 600, fontSize: 28, color: C.ink, letterSpacing: 0.3 }}>@kamalhaqjo</span>
    </div>
    {/* header + part chip */}
    <div style={{ position: 'absolute', right: 38, top: 34, display: 'flex', flexDirection: 'row-reverse', alignItems: 'center', gap: 14, direction: 'rtl', opacity: k }}>
      <div style={{ padding: '6px 26px 10px', borderRadius: 999, border: `2px solid ${C.gold}`, background: 'rgba(8,21,37,0.6)', fontFamily: FA, fontWeight: 800, fontSize: 29, color: C.gold, whiteSpace: 'nowrap' }}>اسمارت مانی | فصل نقدینگی</div>
      {part > 0 && <div style={{ padding: '6px 20px 10px', borderRadius: 999, background: 'rgba(99,190,239,0.12)', border: '1.5px solid rgba(99,190,239,0.4)', fontFamily: FA, fontWeight: 700, fontSize: 26, color: C.blue, whiteSpace: 'nowrap' }}>{`قسمت ${fa(part)} از ۵`}</div>}
    </div>
    <div style={{ position: 'absolute', left: 40, bottom: 18, fontFamily: NUM, fontWeight: 600, fontSize: 24, color: 'rgba(241,245,251,0.5)', letterSpacing: 0.5, opacity: k }}>Bakartech</div>
    {/* thin gold progress bar (per part) */}
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 5, background: 'rgba(255,255,255,0.05)' }}>
      <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: `${100 * clamp(partProg)}%`, background: `linear-gradient(270deg, ${C.gold}, #F6D98F)`, boxShadow: '0 0 10px rgba(239,199,108,0.6)' }} />
    </div>
  </AbsoluteFill>;
}
// word-synced subtitles in a rounded navy card (the spoken word turns gold)
export function Subtitles({ lines, hide = false }) {
  const s = useCurrentFrame() / FPS;
  const l = lines.find(x => s >= x.start - 0.05 && s <= x.end + 0.25);
  if (!l || hide) return null;
  const k = clamp((s - l.start + 0.05) / 0.15) * clamp((l.end + 0.25 - s) / 0.15);
  return <div style={{ position: 'absolute', left: 0, right: 0, top: 934, ...center, opacity: k }}>
    <div style={{ background: 'rgba(8,21,37,0.86)', border: '1.5px solid rgba(99,190,239,0.25)', borderRadius: 18, padding: '8px 30px 12px', direction: 'rtl', display: 'flex', gap: 14,
      fontFamily: FA, fontWeight: 700, fontSize: 44, whiteSpace: 'nowrap', boxShadow: '0 12px 34px rgba(0,0,0,0.4)' }}>
      {l.words.map((w, i) => <span key={i} style={{ color: s >= w.s ? C.gold : C.ink }}>{w.t}</span>)}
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
