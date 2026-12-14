// Smart Money, the liquidity chapter (lessons 11-15) in one video, assembled from shots.json (tools/director.py): one Sequence per shot with
// 0.3 s cross-fades centred on the cuts and one slow camera move inside each shot (push-in up to 2.5%, pan, or rise; power2.inOut is too
// stiff for a move that spans the whole shot, so the move is linear and the float is a slow figure-of-eight), the navy backdrop, the chrome
// of the Smart Money course (handle pill, header, part chip, gold progress bar per part, Bakartech), word-synced subtitles and the mix.
import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from 'remotion';
import data from './shots.json';
import * as A from './scenesA.jsx';
import * as B from './scenesB.jsx';
import { FPS, ShotCtx, Backdrop, Chrome, Subtitles, fontCss, clamp } from './kit.jsx';

const COMPS = { ...A, ...B };
const X = 0.15;                                     // half of the cross-fade
function ShotFrame({ shot, lead, children }) {
  const t = useCurrentFrame() / FPS - lead, dur = shot.to - shot.from, p = clamp(t / dur), a = shot.from + t;
  const fin = lead === 0 ? 1 : clamp((t + X) / (2 * X)), fout = shot.to >= data.duration - 0.01 ? 1 : clamp((dur + X - t) / (2 * X));
  const fl = `translate(${(5 * Math.sin(2 * Math.PI * a / 9)).toFixed(2)}px, ${(4 * Math.sin(2 * Math.PI * a / 6.5 + 1.3)).toFixed(2)}px) `;
  const cam = shot.cam === 'push' ? `scale(${1 + 0.025 * p})` : shot.cam === 'pan' ? `translateX(${22 - 44 * p}px) scale(1.02)` : `translateY(${12 - 24 * p}px) scale(${1.01 + 0.012 * p})`;
  return <AbsoluteFill style={{ opacity: Math.min(fin, fout), transform: fl + cam }}>{children}</AbsoluteFill>;
}
export const Lesson = ({ audio = true }) => {
  const s = useCurrentFrame() / FPS, cur = data.shots.find(x => s >= x.from && s < x.to) || data.shots[data.shots.length - 1];
  const part = data.parts.find(p => s >= p.from && s < p.to), prog = part ? (s - part.from) / (part.to - part.from) : 0;
  return <AbsoluteFill style={{ background: '#081525' }}>
    <style>{fontCss}</style>
    <Backdrop />
    {data.shots.map((shot, k) => {
      const lead = k === 0 ? 0 : X, last = k === data.shots.length - 1, Comp = COMPS[shot.comp];
      if (!Comp) throw new Error(`no component ${shot.comp} for ${shot.id}`);
      return <Sequence key={shot.id} name={shot.id} from={Math.round((shot.from - lead) * FPS)} durationInFrames={Math.round((shot.to - shot.from + lead + (last ? 0 : X)) * FPS)}>
        <ShotCtx.Provider value={{ lead, dur: shot.to - shot.from, shot }}><ShotFrame shot={shot} lead={lead}><Comp shot={shot} /></ShotFrame></ShotCtx.Provider>
      </Sequence>;
    })}
    <Chrome part={part ? part.n : 0} partProg={prog} hide={cur.type === 'brand'} />
    <Subtitles lines={data.lines} />
    {audio && <Audio src={staticFile('mix.wav')} />}
  </AbsoluteFill>;
};
