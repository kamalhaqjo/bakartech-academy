// Level 3, lessons 12 to 16 in one video: chapter 4 (funded-account tests and the psychology of real money; lesson 15). One component
// per shot of tools/shots_data.py. No firm is named or drawn: a generic «شرکت تأمین سرمایه»; every number is the narration's example.
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { C, NUM, clamp, ease, prog, pop, useT, glass, faNum, StampLabel } from './kit.jsx';
import { center, txt, sv, nv, Ico } from './kitL2.jsx';
import { Building } from './kit15.jsx';
import { rtl, Chip, SVG, Path, seg, Arrow, Check, XMark, Ring, Spark, Badge, NumHead, Pill, DESK, sheet, Box, Big, Hypo, Panel, Heart, Scale, Stop, Cursor, Btn } from './scenes.jsx';
import { K, TN, GT, Ic, Glint, KLine, HandLine } from './s16kit.jsx';

const e_ = (shot, k, d) => K(shot, k, d);
const sched = (t, pts) => { if (t <= pts[0][0]) return pts[0][1]; for (let i = 1; i < pts.length; i++) if (t < pts[i][0]) { const [a, va] = pts[i - 1], [b, vb] = pts[i]; return va + (vb - va) * ease((t - a) / Math.max(0.01, b - a)); } return pts[pts.length - 1][1]; };
const Strike = ({ t, at, c = C.red }) => <div style={{ position: 'absolute', left: 6, right: 6, top: '50%', height: 5, background: c, transform: `scaleX(${prog(t, at, 0.5)})`, transformOrigin: 'right', borderRadius: 3 }} />;

// ---- 84. trading with other people's capital is many traders' dream; most who take the test fail, not for the analysis: a simple trap ----
export function fundedDream({ shot }) {
  const t = useT(), dr = e_(shot, 'dream', 0.8), ms = e_(shot, 'most', 2.6), fl = e_(shot, 'fail', 4), na = e_(shot, 'notana', 5.4), tr = e_(shot, 'trap', 7.2);
  const ppl = Array.from({ length: 20 }, (_, i) => i), passN = 2;
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 1180, top: 190, width: 560, height: 330, ...glass(C.gold), opacity: pop(t, dr), ...center, flexDirection: 'column', gap: 10, ...rtl, transform: `translateY(${6 * Math.sin(t * 1.2)}px)` }}>
      <Ic n="bank" s={110} c={C.gold2} sw={6} /><span style={txt(40, 900, C.ink)}>سرمایه دیگران</span><span style={txt(28, 800, C.gold2)}>رؤیای خیلی از معامله‌گرها</span><Glint t={t} delay={dr + 0.6} period={3.6} r={28} /></div>
    <div style={{ position: 'absolute', left: 200, top: 190, width: 880, display: 'flex', flexWrap: 'wrap', gap: 18, direction: 'rtl', opacity: pop(t, ms) }}>
      {ppl.map(i => { const failed = i >= passN && t > fl + i * 0.05; return <div key={i} style={{ width: 70, height: 90, ...center, opacity: pop(t, ms + i * 0.04), transform: `translateY(${failed ? 8 : 0}px)` }}><Ico n="user" s={70} c={failed ? 'rgba(230,50,18,0.75)' : i < passN && t > fl ? C.green : C.ink} sw={6} /></div>; })}</div>
    <div style={{ position: 'absolute', left: 200, top: 440, width: 880, ...txt(34, 900, C.red), opacity: pop(t, fl), ...rtl }}>بیشترشان رد می‌شوند</div>
    <div style={{ position: 'absolute', left: 200, top: 560, width: 1540, display: 'flex', gap: 26, ...rtl }}>
      <div style={{ position: 'relative', opacity: pop(t, na) }}><Pill text="به خاطر تحلیل" k={1} size={34} tone="rgba(255,255,255,0.2)" color={C.mute} /><Strike t={t} at={na + 0.5} /></div>
      <Pill text="به خاطر یک دام ساده" k={pop(t, tr)} size={38} tone={C.red} color={C.ink} icon={<Ic n="warn" s={40} c={C.red} sw={8} />} /></div>
  </AbsoluteFill>;
}
// ---- 85. the firms: pass their test and they give you their capital and a share of the profit; then the psychology of real money ----
export function firmModel({ shot }) {
  const t = useT(), ps = e_(shot, 'pass', 1), cp = e_(shot, 'capital', 2.6), sh = e_(shot, 'share', 4), py = e_(shot, 'psych', 6), mn = e_(shot, 'mind', 8.4), fl = prog(t, cp, 1.4);
  return <AbsoluteFill>
    <Building x={1340} y={210} s={1.1} label="شرکت تأمین سرمایه" o={pop(t, 0.2)} />
    <div style={{ position: 'absolute', left: 300, top: 230, ...center, flexDirection: 'column', gap: 14, opacity: pop(t, 0.3), ...rtl }}><Ico n="user" s={160} c={C.ink} sw={5} /><span style={txt(34, 900, C.ink)}>تو</span></div>
    <SVG><g opacity={pop(t, ps)}><Arrow x1={560} y1={320} x2={1300} y2={320} c={C.gold2} w={6} head={20} p={prog(t, ps, 0.8)} /><text x={930} y={300} textAnchor="middle" direction="rtl" style={sv(30, 900, C.gold2)}>قبول در آزمون ✓</text></g>
      <g opacity={pop(t, cp)}><Arrow x1={1300} y1={420} x2={560} y2={420} c={C.green} w={6} head={20} p={fl} /><text x={930} y={470} textAnchor="middle" direction="rtl" style={sv(30, 900, C.green)}>سرمایه‌شان در اختیار تو</text>
        {[0, 1, 2].map(i => { const q = clamp(fl * 1.3 - i * 0.15); return q > 0 && q < 1 && <circle key={i} cx={1300 - 740 * q} cy={420} r={16} fill={C.gold2} />; })}</g></SVG>
    <div style={{ position: 'absolute', left: 560, top: 520, width: 740, ...center, opacity: pop(t, sh) }}><Pill text="بخشی از سود به تو می‌رسد" k={1} size={32} tone={C.green} color={C.green} icon={<Ic n="money" s={36} c={C.green} sw={8} />} /></div>
    <div style={{ position: 'absolute', left: 200, top: 640, width: 1520, ...glass(C.blue), padding: '16px 30px 20px', display: 'flex', alignItems: 'center', gap: 20, opacity: pop(t, py), ...rtl }}>
      <Ic n="bulb" s={54} c={C.blue} sw={7} /><span style={txt(32, 900, C.ink)}>بعد: روان‌شناسی پول واقعی</span><span style={{ ...txt(26, 800, C.mute), opacity: pop(t, mn), marginRight: 'auto' }}>با پول واقعی، ذهن جور دیگری کار می‌کند</span></div>
  </AbsoluteFill>;
}
// ---- 87 (UI, long). the rules differ per firm (read them on its own site); usually three: profit target, daily loss, total loss ----
export function propRules({ shot }) {
  const t = useT(), st = e_(shot, 'site', 0.6), th = e_(shot, 'three', 4), r = [[e_(shot, 'r1', 6), e_(shot, 'r1v', 8)], [e_(shot, 'r2', 12), e_(shot, 'r2v', 14)], [e_(shot, 'r3', 21), e_(shot, 'r3v', 23)]];
  const eq = Array.from({ length: 50 }, (_, i) => { const tt = t - (49 - i) * 0.12; return [290 + i * 9, 0 + 30 * Math.sin(tt * 0.9) + 14 * Math.sin(tt * 2.3)]; });
  const card = (i, title, val, sub, tone, ic, fillTo) => { const [a, b] = r[i], k = pop(t, a), f = ease(prog(t, b, 1.2)) * fillTo;
    return <div key={i} style={{ position: 'relative', flex: 1, height: 360, ...glass(t > a ? tone : 'rgba(255,255,255,0.12)'), opacity: 0.2 + 0.8 * k, transform: `translateY(${(1 - k) * 30}px)`, padding: '20px 24px', ...rtl }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}><Badge text={faNum(i + 1)} size={28} /><Ic n={ic} s={46} c={tone} sw={8} /><span style={txt(32, 900, C.ink)}>{title}</span></div>
      <div style={{ fontFamily: NUM, fontWeight: 900, fontSize: 76, color: tone, marginTop: 20, opacity: pop(t, b), direction: 'ltr', textAlign: 'right' }}>{val}</div>
      <div style={{ ...txt(24, 800, C.mute), opacity: pop(t, b + 0.4), whiteSpace: 'normal', marginTop: 6 }}>{sub}</div>
      <div style={{ position: 'absolute', left: 24, right: 24, bottom: 28, height: 20, borderRadius: 10, background: 'rgba(255,255,255,0.08)', overflow: 'hidden', direction: 'rtl' }}><div style={{ width: `${100 * f}%`, height: '100%', background: tone, borderRadius: 10 }} /></div>
      <Glint t={t} delay={b + 1} period={4.6} r={28} /></div>; };
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 200, top: 140, width: 1520, height: 70, borderRadius: 14, background: '#131722', border: '1.5px solid rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', gap: 16, padding: '0 20px', opacity: pop(t, st) }}>
      {[C.red, C.gold2, C.green].map((c, i) => <span key={i} style={{ width: 16, height: 16, borderRadius: 8, background: c }} />)}
      <div style={{ flex: 1, height: 40, borderRadius: 10, background: 'rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', padding: '0 18px', ...txt(24, 800, C.mute), direction: 'rtl' }}>سایت خود شرکت · قانون‌ها<span style={{ width: 3, height: 26, background: C.gold2, marginRight: 6, opacity: Math.floor(t * 2) % 2 }} /></div></div>
    <Chip text="قانون‌ها در هر شرکت فرق دارد · معمولاً ۳ قانون اصلی" k={pop(t, th)} y={235} size={30} />
    <div style={{ position: 'absolute', left: 200, top: 320, width: 1520, display: 'flex', gap: 24, direction: 'rtl' }}>
      {card(0, 'هدف سود', '8–10%', 'مثلاً هشت یا ده درصد', C.green, 'target', 1)}
      {card(1, 'حد ضرر روزانه', '5%', 'در یک روز بیشتر از این ضرر ← رد', C.red, 'calendar', 1)}
      {card(2, 'حد ضرر کل', '10%', 'از کل حساب؛ برسی ← رد', C.red, 'shield', 1)}</div>
    <SVG><g transform="translate(0 730)" opacity={0.5 * pop(t, 0.4)}><Path pts={eq.map(([x, y]) => [x + 600, y, 1])} w={3} c={C.gold2} /></g></SVG>
  </AbsoluteFill>;
}
// ---- 88 (STAT). the big trap: you rush for 10%, raise the size to 2-3% a trade, two losses and you are near the daily limit; then a
//      revenge trade out of fear... and you fail ----
export function propTrap({ shot }) {
  const t = useT(), E = k => e_(shot, k, 1e9), rs = e_(shot, 'rush', 0.6), fs = E('fast'), vl = E('vol'), rk = E('risk'), tw = E('two'), nr = E('near'), rv = E('revenge'), fl = E('fail');
  const X = i => 300 + i * 120, Y = v => 240 + (10 - v) * 26, eqv = [0, 0.6, -2.5, -5, -5.6, -8.2];
  const shown = sched(t, [[0, 0], [rk, 1], [tw, 3], [nr, 3.4], [rv, 4], [fl - 0.2, 5]]);
  const pts = eqv.map((v, i) => [X(i), Y(v), clamp(shown - i + 1)]);
  return <AbsoluteFill>
    <SVG><rect x={250} y={200} width={1000} height={540} rx={18} fill="rgba(19,23,34,0.88)" stroke="rgba(255,255,255,0.1)" strokeWidth={2} />
      <line x1={280} x2={1220} y1={Y(10)} y2={Y(10)} stroke={C.green} strokeWidth={3} strokeDasharray="8 6" opacity={pop(t, fs)} /><text x={1210} y={Y(10) + 34} textAnchor="start" direction="rtl" style={sv(26, 900, C.green)} opacity={pop(t, fs)}>هدف +۱۰٪</text>
      <line x1={280} x2={1220} y1={Y(0)} y2={Y(0)} stroke="rgba(237,230,214,0.35)" strokeWidth={2} />
      <line x1={280} x2={1220} y1={Y(-5)} y2={Y(-5)} stroke={C.red} strokeWidth={3} strokeDasharray="8 6" opacity={pop(t, 0.3)} /><text x={1210} y={Y(-5) - 10} textAnchor="start" direction="rtl" style={sv(24, 900, C.red)} opacity={pop(t, 0.3)}>حد ضرر روزانه −۵٪</text>
      {t > nr && <rect x={280} y={Y(-5) - 34} width={940} height={34} fill={`rgba(230,50,18,${0.12 + 0.08 * Math.sin(t * 6)})`} />}
      <Path pts={pts} w={6} c={C.ink} />
      {t > rk && <circle cx={pts[Math.min(5, Math.floor(shown))][0]} cy={pts[Math.min(5, Math.floor(shown))][1]} r={10 + 3 * Math.sin(t * 6)} fill={C.red} />}</SVG>
    <Hypo x={280} y={700} />
    <div style={{ position: 'absolute', left: 1300, top: 200, width: 450, display: 'flex', flexDirection: 'column', gap: 12, ...rtl }}>
      {[['ذهنت عجله می‌کند', rs], ['«باید سریع به ۱۰٪ برسم»', fs], ['حجم را بالا می‌بری', vl], ['ریسک هر معامله ۲ تا ۳٪', rk], ['دو ضرر پشت هم', tw], ['نزدیک حد ضرر روزانه', nr], ['با ترس: معامله انتقامی', rv]].map(([s, at], i) =>
        <Pill key={i} text={s} k={pop(t, at)} size={26} tone={i > 2 ? C.red : C.gold} color={C.ink} />)}</div>
    {t > fl - 0.1 && <StampLabel text="رد شدی" tone={C.red} at={fl} x={750} y={420} size={90} rot={-8} />}
  </AbsoluteFill>;
}
// ---- 90 (STAT). rule 1: lower the risk: 0.5% a trade; slower, but alive: 20 losses in a row to the total limit, at 3% only 3 or 4 ----
export function halfPercent({ shot }) {
  const t = useT(), ls = e_(shot, 'less', 0.6), hf = e_(shot, 'half', 2), lt = e_(shot, 'later', 3.6), al = e_(shot, 'alive', 4.8), tw = e_(shot, 'twenty', 6.4), th = e_(shot, 'three', 8.6), fw = e_(shot, 'few', 10);
  const n20 = Math.floor(20 * ease(prog(t, tw, 1.8))), n4 = Math.floor(4 * ease(prog(t, th, 1)));
  const row = (y, n, of, col, lab, at, end) => <div style={{ position: 'absolute', left: 200, top: y, width: 1520, opacity: pop(t, at), ...rtl }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 12 }}><span style={{ fontFamily: NUM, fontWeight: 900, fontSize: 48, color: col, direction: 'ltr' }}>{lab}</span><span style={txt(28, 800, C.ink)}>ریسک هر معامله</span>
      <span style={{ marginRight: 'auto', ...txt(30, 900, col), opacity: pop(t, end) }}>{n >= of ? (of > 10 ? `${faNum(of)} ضرر پشت هم تا حد ضرر کل` : `فقط ${faNum(3)} یا ${faNum(4)} ضرر کافی است`) : ''}</span></div>
    <div style={{ display: 'flex', gap: 8, direction: 'rtl' }}>{Array.from({ length: of }, (_, i) => <div key={i} style={{ width: of > 10 ? 64 : 360, height: 54, borderRadius: 10, background: i < n ? (of > 10 ? 'rgba(232,201,106,0.35)' : 'rgba(230,50,18,0.55)') : 'rgba(255,255,255,0.06)', border: `2px solid ${i < n ? col : 'rgba(255,255,255,0.1)'}`, ...center, fontFamily: NUM, fontSize: 20, color: C.ink }}>{i < n ? '−' : ''}</div>)}</div></div>;
  return <AbsoluteFill>
    <NumHead n={1} label="قانون ۱: ریسک را کمتر کن، نه بیشتر" t={t} />
    <div style={{ position: 'absolute', left: 1240, top: 200, display: 'flex', gap: 14, ...rtl }}><Pill text="ریسک ۰٫۵٪ در آزمون" k={pop(t, hf)} size={32} tone={C.green} color={C.green} /></div>
    <div style={{ position: 'absolute', left: 200, top: 210, display: 'flex', gap: 14, direction: 'ltr' }}>
      <Pill text="شاید دیرتر به هدف برسی" k={pop(t, lt)} size={26} /><Pill text="اما زنده می‌مانی ✓" k={pop(t, al)} size={26} tone={C.green} color={C.green} icon={<Ic n="heart" s={30} c={C.green} sw={8} />} /></div>
    {row(330, n20, 20, C.gold2, '0.5%', tw - 0.3, tw + 1.8)}
    {row(540, n4, 4, C.red, '3%', th - 0.3, fw)}
  </AbsoluteFill>;
}
// ---- 91. rule 2: your own daily limit far below the firm's: firm 5% → yours 1.5% (the 2-3 losses a day rule); never near the firm's ----
export function ownDaily({ shot }) {
  const t = useT(), fm = e_(shot, 'firm', 0.6), ow = e_(shot, 'own', 2.4), tw = e_(shot, 'two', 4.4), nv_ = e_(shot, 'never', 6.4);
  const Y = v => 250 + v * 90, cur = -0.5 - 0.9 * Math.abs(Math.sin(t * 0.7)) * pop(t, tw);
  return <AbsoluteFill>
    <NumHead n={2} label="قانون ۲: حد ضرر روزانه خودت" t={t} />
    <SVG><rect x={300} y={220} width={1000} height={560} rx={18} fill="rgba(19,23,34,0.88)" stroke="rgba(255,255,255,0.1)" strokeWidth={2} />
      <line x1={330} x2={1270} y1={Y(0)} y2={Y(0)} stroke="rgba(237,230,214,0.4)" strokeWidth={2} /><text x={1260} y={Y(0) - 10} textAnchor="start" direction="rtl" style={sv(24, 900, C.mute)}>شروع روز</text>
      <g opacity={pop(t, fm)}><line x1={330} x2={1270} y1={Y(5)} y2={Y(5)} stroke={C.red} strokeWidth={4} strokeDasharray="10 7" /><text x={1260} y={Y(5) - 12} textAnchor="start" direction="rtl" style={sv(28, 900, C.red)}>حد شرکت −۵٪</text></g>
      <g opacity={pop(t, ow)}><rect x={330} y={Y(0)} width={940} height={Y(1.5) - Y(0)} fill="rgba(38,166,154,0.12)" /><line x1={330} x2={1270} y1={Y(1.5)} y2={Y(1.5)} stroke={C.green} strokeWidth={5} /><text x={1260} y={Y(1.5) + 36} textAnchor="start" direction="rtl" style={sv(28, 900, C.green)}>حد خودت −۱٫۵٪</text></g>
      <rect x={330} y={Y(1.5)} width={940} height={Y(5) - Y(1.5)} fill={`rgba(230,50,18,${0.05 + 0.05 * pop(t, nv_) * (1 + Math.sin(t * 5))})`} />
      <circle cx={800} cy={Y(-cur)} r={14} fill={C.gold2} opacity={pop(t, tw)} /><text x={830} y={Y(-cur) + 10} style={nv(26, C.gold2, 900)} opacity={pop(t, tw)}>{`${cur.toFixed(1)}%`}</text></SVG>
    <div style={{ position: 'absolute', left: 1350, top: 260, width: 450, display: 'flex', flexDirection: 'column', gap: 16, ...rtl }}>
      <Pill text="حد شرکت ۵٪" k={pop(t, fm)} size={30} tone={C.red} color={C.ink} />
      <Pill text="حد خودت ۱٫۵٪" k={pop(t, ow)} size={30} tone={C.green} color={C.green} />
      <Pill text="یعنی همان قانون ۲ یا ۳ ضرر در روز" k={pop(t, tw)} size={26} style={{ whiteSpace: 'normal' }} />
      <Pill text="هرگز به حد شرکت نزدیک نشو" k={pop(t, nv_)} size={28} tone={C.red} color={C.ink} icon={<Stop s={34} />} style={{ whiteSpace: 'normal' }} /></div>
  </AbsoluteFill>;
}
// ---- 92 (UI). rule 3: forget the clock; most firms have no time limit or a long one; if they do, check with your back-tested numbers ----
export function forgetTime({ shot }) {
  const t = useT(), fg = e_(shot, 'forget', 0.6), nl = e_(shot, 'nolimit', 2), cl = e_(shot, 'calc', 4.4), no = e_(shot, 'no', 7.6);
  return <AbsoluteFill>
    <NumHead n={3} label="قانون ۳: زمان را فراموش کن" t={t} />
    <SVG><g transform="translate(560 430)" opacity={pop(t, 0.2) * (1 - 0.5 * pop(t, fg + 0.8))}><circle r={150} fill="rgba(13,17,23,0.85)" stroke={C.gold2} strokeWidth={8} />
      <line x1={0} y1={0} x2={0} y2={-110} stroke={C.ink} strokeWidth={8} strokeLinecap="round" transform={`rotate(${t * 140})`} /><line x1={0} y1={0} x2={70} y2={0} stroke={C.ink} strokeWidth={10} strokeLinecap="round" transform={`rotate(${t * 12})`} /></g>
      <XMark x={680} y={310} k={pop(t, fg + 0.6)} r={46} /></SVG>
    <div style={{ position: 'absolute', left: 300, top: 640, width: 520, textAlign: 'center', ...txt(30, 900, C.ink), opacity: pop(t, nl), ...rtl }}>بیشتر شرکت‌ها: بدون محدودیت زمانی یا مهلت زیاد</div>
    <Panel x={980} y={220} w={760} h={460} k={pop(t, cl)} title="اگر محدودیت دارد: حساب کن">
      <div style={{ padding: '22px 30px', display: 'flex', flexDirection: 'column', gap: 16 }}>
        {[['معامله‌ها در ماه (تست روی گذشته)', '۱۲'], ['میانگین هر معامله', '+0.4R'], ['ریسک', '0.5%'], ['معمولاً تا هدف ۸٪', '≈ ۴۰ معامله']].map(([a, b], i) => <div key={i} style={{ display: 'flex', justifyContent: 'space-between', opacity: pop(t, cl + 0.4 + i * 0.5) }}><span style={txt(26, 800, C.mute)}>{a}</span><span style={{ fontFamily: NUM, fontWeight: 800, fontSize: 30, color: C.ink }}>{b}</span></div>)}
        <div style={{ ...txt(28, 900, C.red), opacity: pop(t, no), marginTop: 10 }}>در مهلت نمی‌رسی؟ آن شرکت را انتخاب نکن ✗</div></div></Panel>
    <Hypo x={1000} y={700} k={pop(t, cl)} />
  </AbsoluteFill>;
}
// ---- 93 (MAP). rule 4: only the system that had positive expectancy on the past and on the demo; the test is not for a new method ----
export function testedOnly({ shot }) {
  const t = useT(), ps = e_(shot, 'pos', 1), nn = e_(shot, 'notnew', 4), d = prog(t, 0.3, Math.max(2, ps + 1));
  const bt = [[300, 600], [380, 580], [460, 600], [540, 540], [620, 555], [700, 500], [780, 510], [860, 450]], dm = [[860, 450], [940, 470], [1020, 410], [1100, 420], [1180, 360], [1260, 330]];
  return <AbsoluteFill>
    <NumHead n={4} label="قانون ۴: فقط سیستم تست‌شده" t={t} />
    <SVG><rect x={260} y={220} width={1080} height={500} rx={18} fill="rgba(19,23,34,0.88)" stroke="rgba(255,255,255,0.1)" strokeWidth={2} />
      <line x1={860} x2={860} y1={240} y2={700} stroke="rgba(255,255,255,0.2)" strokeWidth={2} strokeDasharray="6 6" />
      <text x={580} y={270} textAnchor="middle" direction="rtl" style={sv(28, 900, C.gold2)}>تست روی گذشته</text><text x={1100} y={270} textAnchor="middle" direction="rtl" style={sv(28, 900, C.blue)}>حساب آزمایشی</text>
      <Path pts={bt.map((q, i) => [q[0], q[1], seg(d * 2, bt.length - 1, i - 1)])} w={6} c={C.gold2} />
      <Path pts={dm.map((q, i) => [q[0], q[1], seg(d * 2 - 1, dm.length - 1, i - 1)])} w={6} c={C.blue} />
      {t > ps && <text x={1200} y={320} textAnchor="end" direction="rtl" style={sv(30, 900, C.green)} opacity={pop(t, ps)}>امید ریاضی مثبت ✓</text>}</SVG>
    <Hypo x={290} y={680} />
    <div style={{ position: 'absolute', left: 1400, top: 300, width: 400, ...glass(C.red), padding: '20px 26px 24px', opacity: pop(t, nn), ...center, flexDirection: 'column', gap: 12, ...rtl }}>
      <div style={{ position: 'relative' }}><Ic n="robot" s={90} c={C.mute} sw={6} /><div style={{ position: 'absolute', left: -10, right: -10, top: '50%', height: 6, background: C.red, transform: 'rotate(-30deg)' }} /></div>
      <span style={{ ...txt(30, 900, C.ink), whiteSpace: 'normal', textAlign: 'center' }}>آزمون، جای امتحان روش جدید نیست</span></div>
  </AbsoluteFill>;
}
// ---- 94 (PAPER). rule 5: read the terms in full before buying: news trading, weekend holding, minimum trading days ----
export function readTerms({ shot }) {
  const t = useT(), rd = e_(shot, 'read', 0.8), c = [e_(shot, 'c1', 2.4), e_(shot, 'c2', 3.8), e_(shot, 'c3', 5.2)], on = e_(shot, 'one', 6.8);
  const lines = ['معامله در زمان خبر', 'نگه داشتن معامله در آخر هفته', 'حداقل روزهای معامله'], my = 370 + 104 * clamp((t - c[0] + 0.6) / Math.max(1, c[2] - c[0] + 0.6)) * 2;
  return <AbsoluteFill style={DESK}>
    <NumHead n={5} label="قانون ۵: شرایط را کامل بخوان" t={t} />
    <div style={sheet(420, 210, 900, 580, t, 0.1, -0.7)}>
      <div style={{ ...txt(34, 900, '#3A2E10'), borderBottom: '3px solid rgba(90,74,26,0.35)', paddingBottom: 8 }}>شرایط آزمون · قبل از خرید</div>
      {[0, 1].map(i => <div key={'g' + i} style={{ height: 10, borderRadius: 5, background: 'rgba(90,74,26,0.22)', margin: '22px 0', width: `${80 - i * 12}%` }} />)}
      {lines.map((s, i) => <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 16, height: 100, borderBottom: '2px solid rgba(90,74,26,0.15)', background: t > c[i] ? `rgba(232,201,106,${0.35 * prog(t, c[i], 0.6)})` : 'transparent', padding: '0 10px' }}>
        <Box ok at={c[i] + 0.5} t={t} size={32} /><span style={txt(34, 800, '#3A2E10')}>{s}</span></div>)}</div>
    <SVG><g transform={`translate(${1180 + 30 * Math.sin(t * 1.4)} ${my})`} opacity={pop(t, rd)}><circle r={74} fill="rgba(255,255,255,0.12)" stroke={C.gold2} strokeWidth={8} /><line x1={52} y1={52} x2={120} y2={120} stroke={C.gold2} strokeWidth={16} strokeLinecap="round" /></g></SVG>
    <Chip text="خیلی‌ها فقط به خاطر یک قانون نخوانده رد می‌شوند" k={pop(t, on)} y={740} size={32} tone={C.red} color={C.ink} icon={<Ic n="warn" s={34} c={C.red} sw={8} />} />
  </AbsoluteFill>;
}
// ---- 95. on the demo everything is easy: the stop is hit and you feel nothing; with real money the same 1% loss speeds the heart ----
export function demoVsReal({ shot }) {
  const t = useT(), dm = e_(shot, 'demo', 0.6), es = e_(shot, 'easy', 1.8), nf = e_(shot, 'nofeel', 3), rl = e_(shot, 'real', 5), ht = e_(shot, 'heart', 6.6);
  const bpm = t > ht ? 70 + 60 * prog(t, ht, 1.4) : 64, beat = (ph) => Math.pow(Math.max(0, Math.sin(ph * Math.PI * bpm / 60)), 10);
  const ecg = (x0, fast) => Array.from({ length: 60 }, (_, i) => { const ph = t - (59 - i) * 0.03; const b = fast ? beat(ph) : 0.15 * Math.pow(Math.max(0, Math.sin(ph * Math.PI * 64 / 60)), 10); return [x0 + i * 8, 640 - 90 * b, 1]; });
  const side = (x, at, title, tone, body) => <div style={{ position: 'absolute', left: x, top: 200, width: 700, height: 360, ...glass(tone), opacity: pop(t, at), padding: '20px 28px', ...rtl }}><div style={txt(40, 900, C.ink)}>{title}</div>{body}</div>;
  return <AbsoluteFill>
    {side(220, dm, 'حساب آزمایشی', C.blue, <><div style={{ ...txt(30, 800, C.blue), marginTop: 10, opacity: pop(t, es) }}>همه چیز آسان است</div><div style={{ marginTop: 40, display: 'flex', alignItems: 'center', gap: 20, opacity: pop(t, nf) }}><span style={{ fontFamily: NUM, fontWeight: 900, fontSize: 64, color: C.red }}>−1%</span><span style={txt(32, 900, C.mute)}>چیزی حس نمی‌کنی</span></div></>)}
    {side(1020, rl, 'پول واقعی', C.red, <><div style={{ marginTop: 40, display: 'flex', alignItems: 'center', gap: 20 }}><span style={{ fontFamily: NUM, fontWeight: 900, fontSize: 64, color: C.red }}>−1%</span><span style={{ ...txt(32, 900, C.red), opacity: pop(t, ht) }}>قلبت تند می‌زند</span></div></>)}
    <SVG><Path pts={ecg(260, false)} w={4} c={C.blue} o={pop(t, nf)} /><Path pts={ecg(1060, true)} w={5} c={C.red} o={pop(t, rl)} />
      <g transform={`translate(1130 450) scale(${1 + 0.18 * beat(t) * pop(t, ht)})`} opacity={pop(t, ht)}><Heart x={0} y={0} s={2.6} c={C.red} /></g></SVG>
    <div style={{ position: 'absolute', left: 1060, top: 690, ...txt(30, 900, C.red), opacity: pop(t, ht), fontFamily: NUM, direction: 'ltr' }}>{`${Math.round(bpm)} bpm`}</div>
  </AbsoluteFill>;
}
// ---- 96. the brain feels the pain of a loss about twice the joy of an equal gain; so you move the stop or close the profit early ----
export function lossAversion({ shot }) {
  const t = useT(), tw = e_(shot, 'two', 0.8), ls = e_(shot, 'loss', 3), mv = e_(shot, 'move', 5), ea = e_(shot, 'early', 6.6), tilt = -16 * ease(prog(t, tw, 1.2));
  return <AbsoluteFill>
    <SVG><Scale x={700} y={330} tilt={tilt} k={pop(t, 0.2)} lw={8} rw={4} /></SVG>
    <div style={{ position: 'absolute', left: 380, top: 640, width: 260, textAlign: 'center', ...txt(34, 900, C.red), opacity: pop(t, tw) }}>درد ضرر ×۲</div>
    <div style={{ position: 'absolute', left: 820, top: 470, width: 260, textAlign: 'center', ...txt(34, 900, C.green), opacity: pop(t, tw) }}>لذت سود ×۱</div>
    <div style={{ position: 'absolute', left: 1200, top: 200, width: 560, ...glass(C.gold), padding: '18px 26px 22px', opacity: pop(t, ls), ...rtl }}>
      <div style={{ ...txt(30, 800, C.ink), whiteSpace: 'normal' }}>یک ضرر، بیشتر از یک سود هم‌اندازه اذیتت می‌کند</div></div>
    <div style={{ position: 'absolute', left: 1200, top: 420, width: 560, display: 'flex', flexDirection: 'column', gap: 16, ...rtl }}>
      <Pill text="حد ضرر را جابه‌جا می‌کنی ✗" k={pop(t, mv)} size={30} tone={C.red} color={C.ink} />
      <Pill text="سود را زود می‌بندی ✗" k={pop(t, ea)} size={30} tone={C.red} color={C.ink} /></div>
  </AbsoluteFill>;
}
// ---- 97. three ways through: way 1: start small (an account whose total loss would not shake your life), 0.5% a trade ----
export function startSmall({ shot }) {
  const t = useT(), w1 = e_(shot, 'w1', 0.4), sm = e_(shot, 'small', 1.6), lf = e_(shot, 'life', 3.6), hf = e_(shot, 'half', 5.4), s = 1 - 0.55 * ease(prog(t, sm, 1.2));
  return <AbsoluteFill>
    <Chip text="۳ راه برای عبور" k={pop(t, 0.1)} y={120} size={36} />
    <KLine text="راه ۱: کوچک شروع کن" at={w1} y={210} size={74} color={C.gold2} t={t} />
    <div style={{ position: 'absolute', left: 520, top: 380, width: 360, height: 260, ...center }}>
      <div style={{ width: 340 * s, height: 220 * s, borderRadius: 24 * s, ...glass(C.gold), ...center, flexDirection: 'column', gap: 6 * s }}><Ic n="wallet" s={110 * s} c={C.gold2} sw={6} /><span style={txt(30 * s + 6, 900, C.ink)}>اولین حساب واقعی</span></div></div>
    <div style={{ position: 'absolute', left: 1000, top: 420, width: 640, display: 'flex', flexDirection: 'column', gap: 18, ...rtl }}>
      <Pill text="از دست دادن کلش، زندگی‌ات را تکان ندهد" k={pop(t, lf)} size={28} tone={C.green} color={C.ink} style={{ whiteSpace: 'normal' }} />
      <Pill text="ریسک هر معامله: ۰٫۵٪" k={pop(t, hf)} size={32} tone={C.green} color={C.green} icon={<Ic n="shield" s={36} c={C.green} sw={8} />} /></div>
  </AbsoluteFill>;
}
// ---- 98 (UI). way 2: don't look at dollars: show profit and loss in price units on the platform; write only R in the journal ----
export function noDollars({ shot }) {
  const t = useT(), pt = e_(shot, 'points', 1.6), jl = e_(shot, 'journal', 4.4), sw = ease(prog(t, pt, 0.6)), v = 1.2 * Math.sin(t * 0.9) + 0.4 * Math.sin(t * 2.7);
  return <AbsoluteFill>
    <Chip text="راه ۲: به دلار نگاه نکن" k={pop(t, 0.2)} y={120} size={40} tone={C.gold} color={C.gold2} />
    <Panel x={300} y={220} w={760} h={420} k={pop(t, 0.2)} title="پلتفرم · معامله باز">
      <div style={{ padding: '26px 34px', display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><span style={txt(30, 800, C.mute)}>نمایش سود و ضرر</span>
          <div style={{ width: 230, height: 56, borderRadius: 28, background: 'rgba(255,255,255,0.08)', position: 'relative', display: 'flex', direction: 'ltr' }}>
            <div style={{ position: 'absolute', top: 4, left: 4 + 113 * sw, width: 109, height: 48, borderRadius: 24, background: C.gold2 }} />
            <span style={{ flex: 1, zIndex: 1, ...center, fontFamily: NUM, fontWeight: 800, fontSize: 24, color: sw < 0.5 ? '#1b1203' : C.mute }}>$</span><span style={{ flex: 1, zIndex: 1, ...center, ...txt(22, 900, sw > 0.5 ? '#1b1203' : C.mute) }}>واحد</span></div></div>
        <div style={{ fontFamily: NUM, fontWeight: 900, fontSize: 110, color: v >= 0 ? C.green : C.red, direction: 'ltr', textAlign: 'center', opacity: 1 }}>{sw < 0.5 ? `${v >= 0 ? '+' : '−'}$${Math.abs(v * 320).toFixed(0)}` : `${v >= 0 ? '+' : '−'}${Math.abs(v * 8).toFixed(1)} pt`}</div></div></Panel>
    <div style={{ position: 'absolute', left: 1140, top: 240, width: 560, height: 400, background: '#F6EEDC', borderRadius: 6, boxShadow: '0 14px 30px rgba(0,0,0,0.5)', padding: '20px 28px', opacity: pop(t, jl), transform: `rotate(1deg) translateY(${(1 - pop(t, jl)) * 30}px)`, ...rtl }}>
      <div style={{ ...txt(32, 900, '#3A2E10'), borderBottom: '3px solid rgba(90,74,26,0.35)', paddingBottom: 8 }}>ژورنال · فقط برابر ریسک</div>
      {['+2R', '−1R', '+1.5R', '−1R'].map((r, i) => <div key={i} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2px solid rgba(90,74,26,0.15)', padding: '14px 0', opacity: pop(t, jl + 0.4 + i * 0.3) }}><span style={txt(28, 800, '#5A4A1A')}>{`معامله ${faNum(i + 1)}`}</span><span style={{ fontFamily: NUM, fontWeight: 900, fontSize: 32, color: r[0] === '+' ? '#1E7A6E' : '#B3261E' }}>{r}</span></div>)}</div>
  </AbsoluteFill>;
}
// ---- 99 (MAP). way 3: keep the same routine: the weekly plan, the preparation, the checklist, the weekly review; real money changes nothing ----
export function sameRoutine({ shot }) {
  const t = useT(), r = [e_(shot, 'r1', 1.2), e_(shot, 'r2', 2.2), e_(shot, 'r3', 3.2), e_(shot, 'r4', 4.2)], nc = e_(shot, 'nochange', 5.6);
  const items = [['پلن هفتگی', 'map'], ['آماده‌سازی', 'clock'], ['چک‌لیست', 'check'], ['مرور هفتگی', 'book']];
  return <AbsoluteFill>
    <Chip text="راه ۳: همان روال را حفظ کن" k={pop(t, 0.2)} y={120} size={40} tone={C.gold} color={C.gold2} />
    <div style={{ position: 'absolute', left: 200, top: 260, width: 1520, display: 'flex', gap: 24, direction: 'ltr' }}>
      {items.map(([s, ic], i) => { const k = pop(t, r[i]), lk = pop(t, nc + i * 0.15); return <div key={i} style={{ position: 'relative', flex: 1, height: 300, ...glass(t > nc ? C.green : C.gold), opacity: k, transform: `translateY(${(1 - k) * 30}px)`, ...center, flexDirection: 'column', gap: 16 }}>
        <Ic n={ic} s={90} c={C.gold2} sw={6} /><span style={txt(36, 900, C.ink)}>{`همان ${s}`}</span>
        <div style={{ position: 'absolute', top: 14, left: 14, opacity: lk, transform: `scale(${0.6 + 0.4 * lk})` }}><Ic n="lock" s={48} c={C.green} sw={8} /></div><Glint t={t} delay={r[i] + 0.8} period={4} r={28} /></div>; })}</div>
    <SVG>{[0, 1, 2].map(i => <Arrow key={i} x1={200 + (i + 1) * 380 - 10 - 20} y1={410} x2={200 + (i + 1) * 380 + 10} y2={410} c={C.gold2} w={5} head={14} p={pop(t, r[i + 1])} />)}</SVG>
    <Big text="پول واقعی نباید چیزی را در روالت عوض کند" k={pop(t, nc)} y={640} size={46} color={C.green} />
  </AbsoluteFill>;
}
// ---- 100. a serious warning: never with money you need to live on, borrowed money, or someone else's; no account to «guaranteed profit» ----
export function seriousWarn({ shot }) {
  const t = useT(), lf = e_(shot, 'life', 1), ln = e_(shot, 'loan', 2.4), ot = e_(shot, 'other', 3.6), gu = e_(shot, 'guar', 5.6), nn = e_(shot, 'none', 8);
  const cards = [['پول لازم برای زندگی', 'home', lf], ['پول قرضی', 'card', ln], ['پول کس دیگری', 'user', ot]];
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 120, ...center, gap: 18, opacity: pop(t, 0.2), ...rtl }}><Ic n="warn" s={64} c={C.red} sw={8} /><span style={txt(50, 900, C.red)}>یک هشدار جدی</span></div>
    <div style={{ position: 'absolute', left: 200, top: 250, width: 1520, display: 'flex', gap: 24, direction: 'rtl' }}>
      {cards.map(([s, ic, at], i) => { const k = pop(t, at); return <div key={i} style={{ position: 'relative', flex: 1, height: 220, ...glass(C.red), opacity: k, transform: `translateY(${(1 - k) * 30}px)`, ...center, flexDirection: 'column', gap: 14 }}>
        <Ic n={ic} s={80} c={C.ink} sw={6} /><span style={txt(32, 900, C.ink)}>{s}</span>
        <div style={{ position: 'absolute', top: 14, left: 14, opacity: pop(t, at + 0.5) }}><Stop s={48} /></div></div>; })}</div>
    <div style={{ position: 'absolute', left: 200, top: 510, width: 1520, height: 140, ...glass(C.red), opacity: pop(t, gu), display: 'flex', alignItems: 'center', gap: 22, padding: '0 34px', ...rtl }}>
      <div style={{ position: 'relative' }}><Pill text="«سود تضمینی؛ حسابت را به من بسپار»" k={1} size={32} tone="rgba(255,255,255,0.2)" color={C.mute} /><Strike t={t} at={gu + 0.8} /></div>
      <span style={txt(34, 900, C.ink)}>حسابت را به کسی نسپار</span></div>
    {t > nn - 0.1 && <StampLabel text="سود تضمینی وجود ندارد" tone={C.red} at={nn} x={960} y={740} size={58} rot={-4} />}
  </AbsoluteFill>;
}
