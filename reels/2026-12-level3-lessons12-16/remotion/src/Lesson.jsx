// Level 3, lessons 12 to 16 in one video, assembled from shots.json (tools/director.py): one Sequence per shot (0.3 s cross-fades centred
// on the cuts, a slow, even camera move and float inside each shot), the backdrop, a progress bar per chapter (the five re-entry conditions,
// the four moments, the five review questions, the five test rules), the owner's logo with the «سطح ۳ · درس N» badge and Bakartech mark,
// word-synced subtitles and the mixed sound (narration + score + SFX library cues).
import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from 'remotion';
import data from './shots.json';
import * as SC from './scenes.jsx';
import * as KIT16 from './s16kit.jsx';
import * as A from './s16a.jsx';
import * as B from './s16b.jsx';
import * as CC from './s16c.jsx';
import * as D from './s16d.jsx';
import * as E from './s16e.jsx';
import { FPS, C, ShotCtx, Backdrop, BrandLayer, Subtitles, fontCss, clamp, prog, faNum } from './kit.jsx';
import { StepProgress } from './kit14.jsx';

const COMPS = { ...SC, ...KIT16, ...A, ...B, ...CC, ...D, ...E };
const X = 0.15;                                     // half of the cross-fade
function ShotFrame({ shot, lead, children }) {
  // the camera moves at an even speed and floats a few pixels on a slow figure-of-eight in absolute time, so both shots of a cross-fade
  // float together and no stretch is ever still
  const t = useCurrentFrame() / FPS - lead, dur = shot.to - shot.from, p = clamp(t / dur), a = shot.from + t;
  const fin = lead === 0 ? 1 : clamp((t + X) / (2 * X)), fout = shot.to >= data.duration - 0.01 ? 1 : clamp((dur + X - t) / (2 * X));
  const fl = `translate(${(7 * Math.sin(2 * Math.PI * a / 9)).toFixed(2)}px, ${(5 * Math.sin(2 * Math.PI * a / 6.5 + 1.3)).toFixed(2)}px) `;
  const cam = shot.cam === 'push' ? `scale(${1 + 0.045 * p})` : shot.cam === 'pan' ? `translateX(${34 - 68 * p}px) scale(1.035)` : `translateY(${14 - 28 * p}px) scale(${1.02 + 0.025 * p})`;
  return <AbsoluteFill style={{ opacity: Math.min(fin, fout), transform: fl + cam }}>{children}</AbsoluteFill>;
}
const BARS = [
  ['cond', ['سناریو', 'ساختار جدید', 'چک‌لیست', 'پنجره', '۲ تلاش'], C.gold],
  ['mom', ['کمی ضرر', '۱R', 'ناحیه مهم', 'خروج زودتر'], C.gold],
  ['q', ['عددها', 'طبق پلن', 'پلن', 'اشتباه', 'قانون'], C.gold],
  ['rule', ['ریسک ۰٫۵٪', 'حد روزانه', 'زمان', 'سیستم تست‌شده', 'شرایط'], C.gold],
];
// a bar shown only over the shots that carry its field (the current item, 1..n); it fades in and out at the edges of a run, and the line
// grows into a new item from the first shot of that item's run
function Bar({ s, i, field, labels, tone }) {
  const cur = data.shots[i]; if (!cur || !(cur[field] > 0)) return null;
  const prev = data.shots[i - 1], next = data.shots[i + 1], step = cur[field], n = labels.length;
  let j = i; while (j > 0 && data.shots[j - 1][field] === step) j--;
  const kin = prev && prev[field] > 0 ? 1 : prog(s, cur.from, 0.4), kout = next && next[field] > 0 ? 1 : 1 - prog(s, cur.to - 0.45, 0.4);
  const fill = step === 1 ? 0 : (step - 2 + prog(s, data.shots[j].from + 0.1, 0.8)) / (n - 1);
  return <StepProgress step={step} fill={fill} y={14} scale={0.88} opacity={Math.min(kin, kout)} band labels={labels} tone={tone} />;
}
export const Lesson = ({ audio = true }) => {
  const s = useCurrentFrame() / FPS, i = data.shots.findIndex(x => s >= x.from && s < x.to), cur = data.shots[i];
  const title = [...data.shots].reverse().find(x => x.type === 'title' && x.from <= s + 0.01);
  const badge = cur && cur.type === 'brand' ? null : title ? `سطح ۳ · درس ${faNum(title.lesson)}` : 'سطح ۳ · قسمت آخر';
  return <AbsoluteFill style={{ background: '#0D1117' }}>
    <style>{fontCss}</style>
    <Backdrop />
    {data.shots.map((shot, k) => {
      const lead = k === 0 ? 0 : X, last = k === data.shots.length - 1, Comp = COMPS[shot.comp];
      if (!Comp) throw new Error(`no component ${shot.comp} for ${shot.id}`);
      return <Sequence key={shot.id} name={shot.id} from={Math.round((shot.from - lead) * FPS)} durationInFrames={Math.round((shot.to - shot.from + lead + (last ? 0 : X)) * FPS)}>
        <ShotCtx.Provider value={{ lead, dur: shot.to - shot.from, shot }}><ShotFrame shot={shot} lead={lead}><Comp shot={shot} /></ShotFrame></ShotCtx.Provider>
      </Sequence>;
    })}
    {BARS.map(([f, labels, tone]) => <Bar key={f} s={s} i={i} field={f} labels={labels} tone={tone} />)}
    <BrandLayer hideMark={!!cur && cur.type === 'brand'} badge={badge} />
    <Subtitles lines={data.lines} />
    {audio && <Audio src={staticFile('mix.wav')} />}
  </AbsoluteFill>;
};
