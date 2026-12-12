// Level 3, lessons 12 to 16 in one video: chapter 5 (the level 3 summary and the full weekly routine; lesson 16) and the fixed ending
// (the channel CTA, the comment ask, the next-lessons hook, the brand panel). One component per shot of tools/shots_data.py.
import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { C, NUM, clamp, ease, prog, pop, useT, glass, faNum, StampLabel, BrandOutro } from './kit.jsx';
import { center, txt, sv, nv, Ico } from './kitL2.jsx';
import { rtl, Chip, SVG, Path, seg, Arrow, Check, XMark, Ring, Spark, Badge, NumHead, Pill, DESK, sheet, Box, Big, Hypo, Panel, Week, Moon, Cup, Stop, Gly, ctaEnd } from './scenes.jsx';
import { K, TN, GT, Ic, Glint, KLine, HandLine } from './s16kit.jsx';

const e_ = (shot, k, d) => K(shot, k, d);
const PARTS = ['آماده شدن پیش از بازار', 'اجرا در سشن نیویورک', 'کالبدشکافی معامله‌ها', 'حرفه‌ای شدن'];

// ---- 104 (PAPER). all of level 3 on one sheet you use every week: from learning to execution, what to do each day ----
export function oneSheet({ shot }) {
  const t = useT(), sh = e_(shot, 'sheet', 0.6), wk = e_(shot, 'weekly', 2.2), ex = e_(shot, 'exec', 4), dy = e_(shot, 'day', 6.2);
  const days = ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنج‌شنبه', 'جمعه'];
  return <AbsoluteFill style={DESK}>
    <div style={sheet(560, 170, 800, 640, t, sh - 0.3, -0.8)}>
      <div style={{ ...txt(40, 900, '#3A2E10'), borderBottom: '3px solid rgba(90,74,26,0.35)', paddingBottom: 8 }}>روال هفتگی · سطح ۳</div>
      {days.map((d, i) => <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 18, height: 72, borderBottom: '2px solid rgba(90,74,26,0.15)', opacity: pop(t, dy + i * 0.18) }}>
        <span style={{ width: 150, ...txt(28, 900, '#5A4A1A') }}>{d}</span><div style={{ height: 10, borderRadius: 5, background: 'rgba(90,74,26,0.25)', width: `${[60, 30, 70, 70, 70, 70, 70][i] * prog(t, dy + i * 0.18, 0.6)}%` }} /></div>)}</div>
    <div style={{ position: 'absolute', left: 1420, top: 250, width: 400, display: 'flex', flexDirection: 'column', gap: 18, ...rtl }}>
      <Pill text="هر هفته از آن استفاده می‌کنی" k={pop(t, wk)} size={26} style={{ whiteSpace: 'normal' }} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, opacity: pop(t, ex), direction: 'ltr' }}><Pill text="یادگیری" k={1} size={28} tone="rgba(255,255,255,0.2)" color={C.mute} /><span style={txt(36, 900, C.gold2)}>→</span><Pill text="اجرا" k={1} size={30} tone={C.green} color={C.green} /></div></div>
  </AbsoluteFill>;
}
// ---- 105-108. the road we came: four parts (left to right); the current part lights up and its items arrive one by one ----
export function pathPart({ shot }) {
  const t = useT(), p = shot.part, items = shot.items || [], keys = ['i1', 'i2', 'i3', 'i4'];
  return <AbsoluteFill>
    <Chip text="مسیری که آمدیم · سطح ۳ در ۴ بخش" k={pop(t, 0.1)} y={120} size={32} />
    <div style={{ position: 'absolute', left: 160, top: 210, width: 1600, display: 'flex', gap: 16, direction: 'ltr' }}>
      {PARTS.map((s, i) => { const cur = i + 1 === p, done = i + 1 < p;
        return <div key={i} style={{ flex: cur ? 1.5 : 1, height: 110, borderRadius: 18, ...glass(cur ? C.gold : done ? C.green : 'rgba(255,255,255,0.12)'), ...center, gap: 14, opacity: cur ? 1 : 0.55, ...rtl, boxShadow: cur ? `0 0 ${18 + 10 * Math.sin(t * 3)}px rgba(232,201,106,0.45)` : 'none' }}>
          <Badge text={faNum(i + 1)} size={24} /><span style={txt(cur ? 32 : 24, 900, cur ? C.ink : C.mute)}>{s}</span>{done && <Ico n="check" s={34} c={C.green} sw={12} />}</div>; })}</div>
    <div style={{ position: 'absolute', left: 260, top: 380, width: 1400, display: 'grid', gridTemplateColumns: items.length > 2 ? '1fr 1fr' : '1fr 1fr', gap: 22, direction: 'rtl' }}>
      {items.map((s, i) => { const at = e_(shot, keys[i], 0.8 + i * 1.6), k = pop(t, at); return <div key={i} style={{ position: 'relative', ...glass(C.gold), padding: '22px 28px 26px', display: 'flex', alignItems: 'center', gap: 18, opacity: k, transform: `translateY(${(1 - k) * 30}px)` }}>
        <span style={{ width: 54, height: 54, borderRadius: 27, flex: 'none', ...center, background: 'linear-gradient(180deg,#FFE48A,#D4AF37 55%,#9C7A1E)', ...txt(26, 900, '#1b1203') }}>{faNum(i + 1)}</span>
        <span style={{ ...txt(34, 900, C.ink), whiteSpace: 'normal' }}>{s}</span><Glint t={t} delay={at + 0.8} period={4.2} r={22} /></div>; })}</div>
  </AbsoluteFill>;
}
// ---- 106, 108. the same road as a ring: part n of 4 fills the ring; the part's name and its items as a checked list ----
export function pathStep({ shot }) {
  const t = useT(), p = shot.part, items = shot.items || [], keys = ['i1', 'i2', 'i3', 'i4'];
  const cx = 470, cy = 560, R = 170, L = 2 * Math.PI * R, f = (p - 1 + ease(prog(t, 0.3, 1.2))) / 4, kr = pop(t, 0.1);
  return <AbsoluteFill>
    <Chip text="مسیری که آمدیم · سطح ۳ در ۴ بخش" k={pop(t, 0.1)} y={120} size={32} />
    <SVG><g opacity={kr}><circle cx={cx} cy={cy} r={R} fill="rgba(13,17,23,0.7)" stroke="rgba(255,255,255,0.1)" strokeWidth={26} />
      <circle cx={cx} cy={cy} r={R} fill="none" stroke="url(#pg)" strokeWidth={26} strokeLinecap="round" strokeDasharray={`${L * f} ${L}`} transform={`rotate(-90 ${cx} ${cy})`} />
      {[0, 1, 2, 3].map(i => { const a = -Math.PI / 2 + i * Math.PI / 2, on = i < p; return <circle key={i} cx={cx + R * Math.cos(a)} cy={cy + R * Math.sin(a)} r={16} fill={on ? (i + 1 === p ? C.gold2 : C.green) : '#2A2F3A'} stroke="#0D1117" strokeWidth={5} />; })}</g>
      <defs><linearGradient id="pg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFE48A" /><stop offset="1" stopColor={C.gold} /></linearGradient></defs></SVG>
    <div style={{ position: 'absolute', left: cx - 150, top: cy - 105, width: 300, textAlign: 'center', opacity: kr, ...rtl }}>
      <div style={txt(32, 900, C.mute)}>بخش</div>
      <div style={{ fontFamily: NUM, fontWeight: 900, fontSize: 120, lineHeight: 1.05, color: C.gold2, textShadow: '0 0 40px rgba(212,175,55,0.35)' }}>{faNum(p)}</div>
      <div style={txt(28, 800, C.mute)}>از ۴</div></div>
    <div style={{ position: 'absolute', left: 780, top: 250, width: 980, ...rtl }}>
      <div style={{ ...txt(58, 900, C.gold2), opacity: pop(t, 0.3), transform: `translateX(${(1 - pop(t, 0.3)) * -30}px)` }}>{PARTS[p - 1]}</div>
      <div style={{ height: 6, borderRadius: 3, marginTop: 14, width: `${100 * prog(t, 0.6, 0.8)}%`, background: `linear-gradient(270deg, ${C.gold2}, ${C.gold})` }} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18, marginTop: 34 }}>
        {items.map((s, i) => { const at = e_(shot, keys[i], 0.8 + i * 1.6), k = pop(t, at); return <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 20, height: 92, padding: '0 28px', ...glass(t > at + 0.6 ? C.green : 'rgba(255,255,255,0.14)'), opacity: 0.2 + 0.8 * k, transform: `translateX(${(1 - k) * -40}px)` }}>
          <Badge text={faNum(i + 1)} size={26} /><span style={{ ...txt(36, 900, C.ink), flex: 1 }}>{s}</span>
          <span style={{ width: 46, height: 46, ...center, opacity: pop(t, at + 0.6) }}><Ico n="check" s={40} c={C.green} sw={12} /></span></div>; })}</div></div>
  </AbsoluteFill>;
}
// ---- 109 (UI). Saturday, an hour and a half: first the past week's review with the five questions ----
export function weekSat({ shot }) {
  const t = useT(), st = e_(shot, 'sat', 0.4), hr = e_(shot, 'hours', 1.4), q = [1, 2, 3, 4, 5].map(i => e_(shot, `q${i}`, 2 + i));
  const Q = ['عددها بر حسب برابر ریسک', 'درصد معامله‌های طبق پلن', 'درستی پلن', 'اشتباه تکراری', 'یک قانون مشخص برای هفته جدید'];
  return <AbsoluteFill>
    <Week t={t} y={130} k={pop(t, 0.1)} hot={t > st ? [0] : []} dim={t > st ? [1, 2, 3, 4, 5, 6] : []} marks={[[0, hr, '۱٫۵ ساعت', 'gold']]} />
    <div style={{ position: 'absolute', left: 260, top: 350, width: 1400, ...glass(C.gold), padding: '20px 34px 24px', opacity: pop(t, hr), ...rtl }}>
      <div style={txt(32, 900, C.gold2)}>۱ · مرور هفته گذشته با ۵ سؤال</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px 30px', marginTop: 16 }}>
        {Q.map((s, i) => <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, opacity: pop(t, q[i]) }}><Badge text={faNum(i + 1)} size={22} /><span style={txt(28, 800, C.ink)}>{s}</span></div>)}</div></div>
  </AbsoluteFill>;
}
// ---- 111. Sunday: rest; a fresh mind makes better decisions ----
export function sundayRest({ shot }) {
  const t = useT(), fr = e_(shot, 'fresh', 1.4);
  return <AbsoluteFill>
    <Week t={t} y={150} k={pop(t, 0.1)} hot={[1]} dim={[0, 2, 3, 4, 5, 6]} marks={[[1, 0.4, 'استراحت', 'green']]} />
    <SVG><Cup x={760} y={520} s={2} k={pop(t, 0.3)} t={t} />{[0, 1, 2].map(i => { const q = (t * 0.5 + i / 3) % 1; return <path key={i} d={`M ${730 + i * 30} ${430 - q * 90} q 14 -16 0 -32`} fill="none" stroke="rgba(237,230,214,0.45)" strokeWidth={4} opacity={1 - q} />; })}</SVG>
    <div style={{ position: 'absolute', left: 1000, top: 440, ...rtl, opacity: pop(t, fr) }}><div style={txt(48, 900, C.green)}>ذهن تازه</div><div style={txt(40, 900, C.ink)}>تصمیم بهتر</div></div>
  </AbsoluteFill>;
}
// ---- 112. Monday to Friday, three parts each day; before New York, ten minutes: the levels, Asia, London, the plan, the news, one journal line ----
export function weekdays3({ shot }) {
  const t = useT(), th = e_(shot, 'three', 0.6), pr = e_(shot, 'pre', 1.8), it = e_(shot, 'items', 3.4), jl = e_(shot, 'jl', 6), o = [e_(shot, 'o1', 7), e_(shot, 'o2', 7.8), e_(shot, 'o3', 8.6)];
  const parts = [['قبل از نیویورک', '۱۰ دقیقه آماده‌سازی', 'clock'], ['زمان نیویورک', 'اجرا در پنجره‌ها', 'target'], ['بعد از نیویورک', 'ژورنال', 'book']];
  return <AbsoluteFill>
    <Chip text="دوشنبه تا جمعه · هر روز ۳ بخش" k={pop(t, th)} y={120} size={36} tone={C.gold} color={C.gold2} />
    <div style={{ position: 'absolute', left: 200, top: 200, width: 1520, display: 'flex', gap: 20, direction: 'ltr' }}>
      {parts.map(([a, b, ic], i) => { const cur = i === 0 && t > pr, k = pop(t, th + 0.2 + i * 0.25); return <div key={i} style={{ flex: cur ? 1.4 : 1, height: 130, ...glass(cur ? C.gold : 'rgba(255,255,255,0.14)'), opacity: k * (cur || t < pr ? 1 : 0.5), ...center, gap: 16, ...rtl }}>
        <Ic n={ic} s={52} c={cur ? C.gold2 : C.mute} sw={8} /><div><div style={txt(30, 900, C.ink)}>{a}</div><div style={txt(22, 800, C.mute)}>{b}</div></div></div>; })}</div>
    <div style={{ position: 'absolute', left: 200, top: 370, width: 900, ...glass(C.gold), padding: '18px 28px 22px', opacity: pop(t, pr), ...rtl }}>
      <div style={txt(28, 900, C.gold2)}>۱۰ دقیقه قبل از نیویورک</div>
      {['سقف و کف دیروز', 'آسیا · لندن', 'مقایسه با پلن', 'خبرهای امروز'].map((s, i) => <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 12, opacity: pop(t, it + i * 0.45) }}><Box ok at={it + i * 0.45 + 0.4} t={t} size={28} /><span style={txt(28, 800, C.ink)}>{s}</span></div>)}</div>
    <div style={{ position: 'absolute', left: 1150, top: 370, width: 570, height: 330, background: '#F6EEDC', borderRadius: 6, boxShadow: '0 14px 30px rgba(0,0,0,0.5)', padding: '18px 26px', opacity: pop(t, jl), transform: 'rotate(1deg)', ...rtl }}>
      <div style={txt(28, 900, '#3A2E10')}>یک خط ژورنال:</div>
      {['آماده‌باش', 'فقط نگاه', 'بدون معامله'].map((s, i) => <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 18, opacity: pop(t, o[i]) }}><span style={{ width: 30, height: 30, borderRadius: 15, border: '3px solid #5A4A1A', ...center }}>{i === Math.floor((t * 0.5) % 3) && t > o[2] && <span style={{ width: 16, height: 16, borderRadius: 8, background: '#1E7A6E' }} />}</span><span style={txt(32, 800, '#3A2E10')}>{s}</span></div>)}</div>
  </AbsoluteFill>;
}
// ---- 113 (MAP). during New York: only in the windows; Dow, the first fifteen minutes only watch; wait for the break and the pullback;
//      the 7/7 checklist; size by the formula; manage by the sheet written before the entry ----
export function nyRoutine({ shot }) {
  const t = useT(), st = [e_(shot, 'win', 0.6), e_(shot, 'dow', 2), e_(shot, 'bos', 3.6), e_(shot, 'ck', 5.2), e_(shot, 'vol', 6.6), e_(shot, 'mg', 8)];
  const S = [['فقط در پنجره‌ها', 'clock'], ['داو: ۱۵ دقیقه اول فقط نگاه', 'eye'], ['منتظر شکست ساختار و برگشت', 'pause'], ['چک‌لیست ۷ از ۷', 'check'], ['حجم با فرمول', 'shield'], ['مدیریت طبق برگه', 'doc']];
  const cur = st.filter(a => t > a).length;
  return <AbsoluteFill>
    <Chip text="۲ · در زمان نیویورک" k={pop(t, 0.2)} y={120} size={38} tone={C.gold} color={C.gold2} />
    <SVG><g transform="translate(0 60)"><path d="M 260 600 C 500 600 520 330 760 330 S 1100 600 1300 470 S 1560 300 1660 300" fill="none" stroke="rgba(232,201,106,0.3)" strokeWidth={10} strokeLinecap="round" />
      <path d="M 260 600 C 500 600 520 330 760 330 S 1100 600 1300 470 S 1560 300 1660 300" fill="none" stroke={C.gold2} strokeWidth={10} strokeLinecap="round" strokeDasharray={1800} strokeDashoffset={1800 * (1 - clamp(cur / 6 + 0.1 * Math.sin(t * 2) * (cur > 0 ? 0.05 : 0)))} /></g></SVG>
    {S.map(([s, ic], i) => { const P = [[260, 600], [560, 470], [760, 330], [1060, 500], [1300, 470], [1620, 300]][i], k = pop(t, st[i]);
      return <div key={i} style={{ position: 'absolute', left: P[0] - 130, top: P[1] + 60 - (i % 2 ? -40 : 190), width: 260, opacity: 0.25 + 0.75 * k, transform: `translateY(${(1 - k) * 20}px)`, ...center, flexDirection: 'column', gap: 10, ...rtl }}>
        <div style={{ width: 76, height: 76, borderRadius: 38, ...glass(t > st[i] ? C.gold : 'rgba(255,255,255,0.15)'), ...center }}><Ic n={ic} s={44} c={C.gold2} sw={8} /></div>
        <span style={{ ...txt(26, 900, C.ink), textAlign: 'center', whiteSpace: 'normal' }}>{s}</span></div>; })}
  </AbsoluteFill>;
}
// ---- 115. the standing rules that never change on any day: five locks ----
export function rulesAlways({ shot }) {
  const t = useT(), r = [1, 2, 3, 4, 5].map(i => e_(shot, `r${i}`, i * 1.6)), ow = e_(shot, 'own', 9.6);
  const R = [['ریسک ثابت', '۱٪ یا کمتر'], ['۲ ضرر در روز', 'پایان روز'], ['حد ضرر', 'هرگز دورتر نمی‌رود'], ['خبر قرمز', 'نیم ساعت قبل و بعد: بدون ورود'], ['کپی نکن', 'خودت می‌بینی، خودت تصمیم می‌گیری']];
  return <AbsoluteFill>
    <KLine text="قانون‌های همیشگی" at={0.1} y={120} size={66} color={C.gold2} t={t} />
    <div style={{ position: 'absolute', left: 160, top: 260, width: 1600, display: 'flex', gap: 18, direction: 'rtl' }}>
      {R.map(([a, b], i) => { const k = pop(t, r[i]), lk = pop(t, r[i] + 0.5); return <div key={i} style={{ position: 'relative', flex: 1, height: 400, ...glass(C.gold), opacity: 0.15 + 0.85 * k, transform: `translateY(${(1 - k) * 30}px)`, ...center, flexDirection: 'column', gap: 18, padding: '0 14px' }}>
        <div style={{ transform: `translateY(${-14 * (1 - lk)}px)` }}><svg width={90} height={100} viewBox="0 0 90 100"><rect x={8} y={44} width={74} height={52} rx={10} fill={C.gold2} /><path d={`M 22 44 L 22 ${30 - 12 * (1 - lk)} A 23 23 0 0 1 68 ${30 - 12 * (1 - lk)} L 68 ${44 - 14 * (1 - lk)}`} fill="none" stroke={C.gold2} strokeWidth={9} /><circle cx={45} cy={68} r={7} fill="#1b1203" /></svg></div>
        <span style={{ ...txt(34, 900, C.ink), textAlign: 'center' }}>{a}</span><span style={{ ...txt(24, 800, C.mute), textAlign: 'center', whiteSpace: 'normal' }}>{b}</span><Glint t={t} delay={r[i] + 1} period={4.4} r={28} /></div>; })}</div>
    <Chip text="هیچ روزی عوض نمی‌شوند" k={pop(t, ow)} y={700} size={34} tone={C.green} color={C.green} />
  </AbsoluteFill>;
}
// ---- 116 (MAP). the most important question: where are you on the five-stage road map (level 2's last lesson)? ----
export function roadmap5({ shot }) {
  const t = useT(), wh = e_(shot, 'where', 0.6), l2 = e_(shot, 'l2', 2.4), s = [1, 2, 3, 4, 5].map(i => e_(shot, `s${i}`, 3 + i));
  const ST = [['تست روی گذشته', 'search'], ['حساب آزمایشی زنده', 'eye'], ['حساب واقعی کوچک', 'wallet'], ['بزرگ کردن آرام', 'rise'], ['یادگیری همیشگی', 'book']], X = i => 300 + i * 330, Y = i => 560 - i * 70;
  const pin = Math.floor(clamp((t - s[4] - 0.8) / 2.5) * 5) % 5;
  return <AbsoluteFill>
    <Big text="الان در کدام مرحله هستی؟" k={pop(t, wh)} y={120} size={56} color={C.gold2} />
    <Chip text="نقشه راه ۵ مرحله‌ای · درس آخر سطح ۲" k={pop(t, l2)} y={220} size={28} />
    <SVG><path d={`M ${X(0)} ${Y(0)} ${[1, 2, 3, 4].map(i => `L ${X(i)} ${Y(i)}`).join(' ')}`} fill="none" stroke="rgba(232,201,106,0.3)" strokeWidth={10} strokeLinecap="round" />
      <path d={`M ${X(0)} ${Y(0)} ${[1, 2, 3, 4].map(i => `L ${X(i)} ${Y(i)}`).join(' ')}`} fill="none" stroke={C.gold2} strokeWidth={10} strokeLinecap="round" strokeDasharray={1400} strokeDashoffset={1400 * (1 - prog(t, s[0], Math.max(1, s[4] - s[0] + 0.6)))} />
      {ST.map((_, i) => { const k = pop(t, s[i]); return <circle key={i} cx={X(i)} cy={Y(i)} r={22 * k} fill={C.gold2} stroke="#1b1203" strokeWidth={4} />; })}
      {t > s[4] + 0.8 && <g transform={`translate(${X(pin)} ${Y(pin) - 60 + 6 * Math.sin(t * 4)})`}><path d="M 0 30 C -30 0 -26 -30 0 -30 C 26 -30 30 0 0 30 Z" fill={C.red} /><circle cy={-8} r={9} fill="#fff" /></g>}</SVG>
    {ST.map(([a, ic], i) => { const k = pop(t, s[i]); return <div key={i} style={{ position: 'absolute', left: X(i) - 140, top: Y(i) + 40, width: 280, opacity: k, ...center, flexDirection: 'column', gap: 8, ...rtl }}>
      <Ic n={ic} s={50} c={C.gold2} sw={8} /><span style={{ ...txt(28, 900, C.ink), textAlign: 'center' }}>{`${faNum(i + 1)}. ${a}`}</span></div>; })}
  </AbsoluteFill>;
}
// ---- 117 (STAT). the routine is the same at every stage; only the money changes; 30 trades; over 90% by the plan and positive
//      expectancy → the next stage; if not, stay ----
export function gate90({ shot }) {
  const t = useT(), sm = e_(shot, 'same', 0.6), mn = e_(shot, 'money', 2), t3 = e_(shot, 't30', 3.6), p9 = e_(shot, 'p90', 6), nx = e_(shot, 'next', 8), sy = e_(shot, 'stay', 9.6);
  const n = Math.floor(30 * ease(prog(t, t3, 2.2))), pct = Math.round(92 * ease(prog(t, p9, 1.4)));
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 120, ...center, gap: 22, ...rtl }}>
      <Pill text="روال در هر ۵ مرحله یکسان" k={pop(t, sm)} size={32} /><Pill text="فقط پول عوض می‌شود" k={pop(t, mn)} size={32} tone={C.gold} color={C.gold2} icon={<Ic n="money" s={34} c={C.gold2} sw={8} />} /></div>
    <div style={{ position: 'absolute', left: 200, top: 250, width: 820, ...glass(C.gold), padding: '20px 28px', opacity: pop(t, t3), ...rtl }}>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={txt(32, 900, C.ink)}>۳۰ معامله با همین روال</span><span style={{ fontFamily: NUM, fontWeight: 900, fontSize: 40, color: C.gold2 }}>{`${n}/30`}</span></div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: 8, marginTop: 18, direction: 'ltr' }}>{Array.from({ length: 30 }, (_, i) => <span key={i} style={{ height: 40, borderRadius: 8, background: i < n ? ((i * 13) % 11 === 3 ? 'rgba(230,50,18,0.6)' : C.green) : 'rgba(255,255,255,0.08)' }} />)}</div></div>
    <SVG><g transform="translate(1340 440)" opacity={pop(t, p9)}><circle r={150} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth={28} />
      <circle r={150} fill="none" stroke={pct >= 90 ? C.green : C.gold2} strokeWidth={28} strokeDasharray={942} strokeDashoffset={942 * (1 - pct / 100)} transform="rotate(-90)" strokeLinecap="round" />
      <circle r={150} fill="none" stroke={C.ink} strokeWidth={4} strokeDasharray="4 938" strokeDashoffset={-942 * 0.9 + 942 * 0.25} />
      <text y={22} textAnchor="middle" style={nv(76, C.ink, 900)}>{`${pct}%`}</text><text y={74} textAnchor="middle" direction="rtl" style={sv(24, 900, C.mute)}>طبق پلن · مرز ۹۰٪</text></g></SVG>
    <div style={{ position: 'absolute', left: 200, top: 600, width: 1520, display: 'flex', gap: 24, ...rtl }}>
      <div style={{ flex: 1, ...glass(C.green), padding: '18px 26px', opacity: pop(t, nx), display: 'flex', alignItems: 'center', gap: 14 }}><Ico n="check" s={44} c={C.green} sw={12} /><span style={txt(30, 900, C.ink)}>بالای ۹۰٪ + امید ریاضی مثبت ← مرحله بعد</span></div>
      <div style={{ flex: 1, ...glass(C.gold), padding: '18px 26px', opacity: pop(t, sy), display: 'flex', alignItems: 'center', gap: 14 }}><Ico n="pause" s={44} c={C.gold2} sw={9} /><span style={txt(30, 900, C.ink)}>اگر نه، همان‌جا بمان · عجله‌ای نیست</span></div></div>
  </AbsoluteFill>;
}
// ---- 118. an honest word: the routine is not exciting; most days you only watch and write; the long-term trader does the simple things ----
export function simpleDays({ shot }) {
  const t = useT(), ne = e_(shot, 'notexc', 0.8), lk = e_(shot, 'look', 2.6), lg = e_(shot, 'long', 4.8), sp = e_(shot, 'simple', 7), days = Math.floor(clamp((t - lk) / 6) * 20);
  return <AbsoluteFill>
    <Big text="این روال، هیجان‌انگیز نیست" k={pop(t, ne)} y={120} size={56} />
    <div style={{ position: 'absolute', left: 260, top: 250, width: 1400, display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: 12, direction: 'ltr', opacity: pop(t, lk) }}>
      {Array.from({ length: 20 }, (_, i) => { const on = i < days, trade = [3, 9, 15].includes(i); return <div key={i} style={{ height: 120, borderRadius: 14, ...glass(on ? (trade ? C.gold : 'rgba(255,255,255,0.2)') : 'rgba(255,255,255,0.06)'), ...center, flexDirection: 'column', gap: 6, opacity: on ? 1 : 0.4 }}>
        <Ic n={trade ? 'target' : 'eye'} s={40} c={trade ? C.gold2 : C.mute} sw={8} /><span style={txt(18, 800, C.mute)}>{trade ? 'معامله' : 'نگاه + نوشتن'}</span></div>; })}</div>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 560, ...center, gap: 24, ...rtl }}>
      <Pill text="معامله‌گر بلندمدت = همین آدم" k={pop(t, lg)} size={32} tone={C.gold} color={C.gold2} />
      <Pill text="کارهای ساده، هر روز، بدون استثنا" k={pop(t, sp)} size={32} tone={C.green} color={C.green} /></div>
  </AbsoluteFill>;
}
// ---- 121 (RECAP). the level 3 summary: execution; the week; the standing rules; by the numbers ----
export function summaryL3({ shot }) {
  const t = useT(), ex = e_(shot, 'exec', 0.6), sa = e_(shot, 'sat', 2), su = e_(shot, 'sun', 3.2), wk = e_(shot, 'work', 4.2), rl = e_(shot, 'rules', 7), r = [1, 2, 3, 4, 5].map(i => e_(shot, `r${i}`, 7 + i));
  const W = [['شنبه', 'مرور + پلن', sa, 'gold'], ['یکشنبه', 'استراحت', su, 'green'], ['دوشنبه تا جمعه', 'آماده‌سازی · اجرا در پنجره‌ها · ژورنال', wk, 'gold']];
  const RR = ['ریسک ثابت', 'قانون ۲ ضرر', 'حد ضرر ثابت', 'دوری از خبر قرمز', 'تصمیم خودت'];
  return <AbsoluteFill>
    <KLine text="سطح ۳ یعنی اجرا" at={ex} y={120} size={70} color={C.gold2} t={t} />
    <div style={{ position: 'absolute', left: 200, top: 250, width: 1520, display: 'flex', gap: 20, direction: 'ltr' }}>
      {W.map(([a, b, at, tone], i) => { const k = pop(t, at); return <div key={i} style={{ position: 'relative', flex: i === 2 ? 2 : 1, height: 170, ...glass(GT[tone]), opacity: k, transform: `translateY(${(1 - k) * 30}px)`, ...center, flexDirection: 'column', gap: 10, ...rtl }}>
        <span style={txt(34, 900, TN[tone])}>{a}</span><span style={{ ...txt(26, 800, C.ink), textAlign: 'center', whiteSpace: 'normal', padding: '0 14px' }}>{b}</span><Glint t={t} delay={at + 0.6} period={4} r={28} /></div>; })}</div>
    <div style={{ position: 'absolute', left: 200, top: 470, width: 1520, ...glass(C.green), padding: '18px 26px 22px', opacity: pop(t, rl), ...rtl }}>
      <div style={txt(30, 900, C.green)}>قانون‌های همیشگی</div>
      <div style={{ display: 'flex', gap: 16, marginTop: 14 }}>{RR.map((s, i) => <div key={i} style={{ flex: 1, ...glass(C.gold), padding: '12px 10px 16px', ...center, gap: 8, opacity: pop(t, r[i]), transform: `scale(${0.85 + 0.15 * pop(t, r[i])})` }}><Ico n="check" s={30} c={C.green} sw={12} /><span style={txt(24, 900, C.ink)}>{s}</span></div>)}</div></div>
  </AbsoluteFill>;
}
// ---- 122. and on the road map, go forward only by the numbers ----
export function byNumbers({ shot }) {
  const t = useT(), nm = e_(shot, 'num', 1);
  return <AbsoluteFill>
    <KLine text="فقط با عدد جلو برو" at={nm - 0.4} y={330} size={100} color={C.gold2} t={t} />
    <div style={{ position: 'absolute', left: 0, right: 0, top: 520, ...center, gap: 30, direction: 'ltr', opacity: pop(t, nm + 0.3) }}>
      {['90%', '30', '+R'].map((s, i) => <span key={i} style={{ fontFamily: NUM, fontWeight: 900, fontSize: 64, color: C.ink, opacity: pop(t, nm + 0.3 + i * 0.25), transform: `translateY(${6 * Math.sin(t * 3 + i)}px)` }}>{s}</span>)}</div>
  </AbsoluteFill>;
}
// ---- 123-126. the fixed ending: the channel CTA (like · subscribe · bell · Instagram @kamalhaqjo), the comment ask, the next-lesson hook,
//      the brand panel ----
export const ctaEnd16 = ctaEnd;
export function comment16({ shot }) {
  const t = useT(), wh = e_(shot, 'which', 0.6), q = e_(shot, 'q', 2.4), nx = e_(shot, 'next', 4.4);
  return <AbsoluteFill>
    <Panel x={300} y={170} w={1000} h={470} k={pop(t, 0.2)} title="کامنت‌ها">
      <div style={{ padding: '26px 30px', display: 'flex', flexDirection: 'column', gap: 22 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, opacity: pop(t, wh) }}><Ico n="user" s={64} c={C.gold2} sw={6} /><div style={{ ...glass(C.gold), padding: '12px 24px 16px', ...txt(36, 900, C.ink) }}>کدام فصل برایت مهم‌تر بود؟</div></div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, opacity: pop(t, q) }}><Ico n="user" s={64} c={C.gold2} sw={6} /><div style={{ ...glass(C.gold), padding: '12px 24px 16px', ...txt(36, 900, C.ink) }}>چه سؤالی داری؟</div></div>
        <div style={{ height: 70, borderRadius: 14, background: 'rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', padding: '0 20px', ...txt(30, 800, C.mute), opacity: pop(t, wh + 0.5) }}>{'نوشتن کامنت…'.slice(0, Math.max(1, Math.floor(12 * prog(t, wh + 0.5, 1.2))))}</div></div></Panel>
    <div style={{ position: 'absolute', left: 1360, top: 220, width: 380, height: 380, ...glass(C.green), opacity: pop(t, nx), ...center, flexDirection: 'column', gap: 18, ...rtl }}>
      <Gly n="bulb" s={130} c={C.green} sw={6} /><span style={{ ...txt(32, 900, C.ink), textAlign: 'center', whiteSpace: 'normal', padding: '0 20px' }}>سؤال خوب تو، شاید موضوع درس بعدی باشد</span></div>
  </AbsoluteFill>;
}
export function nextHook16({ shot }) {
  const t = useT(), ev = e_(shot, 'every', 1), nw = e_(shot, 'new', 2.6), wt = e_(shot, 'wait', 4), d = prog(t, 0.3, 4);
  const P = [[260, 600], [420, 560], [560, 590], [720, 480], [880, 500], [1040, 400], [1200, 420], [1380, 300], [1560, 320], [1680, 240]];
  return <AbsoluteFill>
    <KLine text="این پایان راه نیست" at={0.2} y={130} size={74} color={C.gold2} t={t} />
    <SVG><Path pts={P.map((q, i) => [q[0], q[1], seg(d, P.length - 1, i - 1)])} w={8} c={C.gold2} />
      {P.slice(1).map((q, i) => { const k = pop(t, ev + i * 0.3); return k > 0.01 && <g key={i} opacity={k} transform={`translate(${q[0]} ${q[1]}) scale(${0.6 + 0.4 * k})`}><circle r={16} fill="#0D1117" stroke={C.gold2} strokeWidth={4} /><text y={-28} textAnchor="middle" direction="rtl" style={sv(20, 900, C.mute)}>{`روز ${faNum(i + 1)}`}</text></g>; })}</SVG>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 660, ...center, gap: 24, ...rtl }}>
      <Pill text="هر روز در بازار = یک درس جدید" k={pop(t, nw)} size={34} tone={C.gold} color={C.gold2} />
      <Pill text="منتظر درس‌های بعدی باش" k={pop(t, wt)} size={34} tone={C.green} color={C.green} icon={<Ic n="calendar" s={36} c={C.green} sw={8} />} /></div>
  </AbsoluteFill>;
}
export function outro16() { return <BrandOutro course="سطح ۳ · درس ۱۲ تا ۱۶: قسمت آخر" badge="سطح ۳" />; }
