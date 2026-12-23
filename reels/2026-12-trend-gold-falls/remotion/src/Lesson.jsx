// Trend video «چرا طلا می‌ریزد؟» (input/BUILD.md, gold-falls) in the price-action course look (Level 3 template), assembled from shots.json
// (tools/director.py): one Sequence per shot with 0.3 s cross-fades centred on the cuts, one slow camera move inside each shot (push-in,
// pan or rise, Level 3 amounts) and a slow figure-of-eight float in absolute time, the gold-dust backdrop, the brand layer (KH logo with the
// badge «تحلیل بازار · طلا», Bakartech), the step bar of the four links and of the three things to watch, the tag «داده تا ۲۱ دسامبر ۲۰۲۶»
// on every shot with numbers, word-synced subtitles and the mix (narration + score + Davino SFX).
import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from 'remotion';
import data from './shots.json';
import * as A from './generic.jsx';
import * as G from './scenesG.jsx';
import { FPS, ShotCtx, Backdrop, Chrome, Subtitles, fontCss, clamp, FA } from './kit.jsx';

const COMPS = { ...A, ...G };
// the step bar: on while a run of shots carries `ring` (the four links) or `watch` (the three things to watch), fading in and out at the run's ends
function TopBar({ s }) {
  const sh = data.shots, k = sh.findIndex(x => s >= x.from && s < x.to); if (k < 0) return null;
  const kind = sh[k].ring ? 'ring' : sh[k].watch ? 'watch' : null; if (!kind) return null;
  let a = k, b = k; while (a > 0 && sh[a - 1][kind]) a--; while (b < sh.length - 1 && sh[b + 1][kind]) b++;
  const op = clamp((s - sh[a].from) / 0.5) * clamp((sh[b].to - s) / 0.5);
  return kind === 'ring' ? <G.RingBar ring={sh[k].ring} opacity={op} /> : <G.StepBarG step={sh[k].watch} labels={G.WATCH_LABELS} opacity={op} />;
}
// the data tag (BUILD.md: every number on screen carries «داده تا ۲۱ دسامبر ۲۰۲۶»), top right
function DataTag({ s }) {
  const sh = data.shots, k = sh.findIndex(x => s >= x.from && s < x.to); if (k < 0 || !sh[k].data) return null;
  const op = clamp((s - sh[k].from - 0.3) / 0.5) * clamp((sh[k].to - s) / 0.3);
  return <div style={{ position: 'absolute', right: 40, top: 44, opacity: op * 0.85, fontFamily: FA, fontWeight: 700, fontSize: 21, color: 'rgba(237,230,214,0.62)', direction: 'rtl',
    padding: '5px 14px', borderRadius: 999, border: '1px solid rgba(237,230,214,0.18)', background: 'rgba(13,17,23,0.6)' }}>داده تا ۲۱ دسامبر ۲۰۲۶</div>;
}
const X = 0.15;                                     // half of the cross-fade
function ShotFrame({ shot, lead, children }) {
  const t = useCurrentFrame() / FPS - lead, dur = shot.to - shot.from, p = clamp(t / dur), a = shot.from + t;
  const fin = lead === 0 ? 1 : clamp((t + X) / (2 * X)), fout = shot.to >= data.duration - 0.01 ? 1 : clamp((dur + X - t) / (2 * X));
  const fl = `translate(${(7 * Math.sin(2 * Math.PI * a / 9)).toFixed(2)}px, ${(5 * Math.sin(2 * Math.PI * a / 6.5 + 1.3)).toFixed(2)}px) `;
  const cam = shot.cam === 'push' ? `scale(${1 + 0.045 * p})` : shot.cam === 'pan' ? `translateX(${34 - 68 * p}px) scale(1.035)` : `translateY(${14 - 28 * p}px) scale(${1.02 + 0.025 * p})`;
  return <AbsoluteFill style={{ opacity: Math.min(fin, fout), transform: fl + cam }}>{children}</AbsoluteFill>;
}
export const Lesson = ({ audio = true }) => {
  const s = useCurrentFrame() / FPS, cur = data.shots.find(x => s >= x.from && s < x.to) || data.shots[data.shots.length - 1];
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
    <Chrome badge="تحلیل بازار · طلا" hide={cur.type === 'brand'} />
    <TopBar s={s} />
    <DataTag s={s} />
    <Subtitles lines={data.lines} />
    {audio && <Audio src={staticFile('mix.wav')} />}
  </AbsoluteFill>;
};
