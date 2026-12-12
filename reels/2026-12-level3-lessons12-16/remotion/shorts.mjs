// Renders the five vertical Shorts / Reels (1080x1920) of the level 3 final video (one per chapter) from the finished YouTube file (public/main.mp4, copied by
// tools/finish.sh), each clip one stretch of shots, then re-encodes them to standard TV-range BT.709 (like tools/finish.sh)
// -> ../out/L3_lessons12-16_short1..5_1080x1920.mp4.  usage: node shorts.mjs [--only 3]   (REMOTION_BROWSER=<chrome path> for a local Chromium)
import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url)), args = process.argv.slice(2), only = args.includes('--only') ? Number(args[args.indexOf('--only') + 1]) : null;
const data = JSON.parse(fs.readFileSync(path.join(HERE, 'src', 'shots.json'), 'utf8')), F = id => data.shots.find(s => s.id === id).from;
// one Short per chapter (45-60 s): the first candidate stretch [from shot, to shot) whose real length fits; the title, the chapter, the lesson badge
const CAND = [
  [[['P017', 'P021'], ['P026', 'P031']], 'معامله انتقامی؛ ۵ نشانه که باید دست نگه داری', 'فصل ۱ · ورود دوباره یا انتقام؟', 'سطح ۳ · درس ۱۲'],
  [[['P048', 'P052'], ['P049', 'P053']], 'هدف نخورده… اما وقت خروج است', 'فصل ۲ · مدیریت معامله، لحظه به لحظه', 'سطح ۳ · درس ۱۳'],
  [[['P073', 'P077'], ['P074', 'P077']], 'یک چیز در هفته = ۵۲ بهبود در سال', 'فصل ۳ · مرور هفتگی ژورنال', 'سطح ۳ · درس ۱۴'],
  [[['P095', 'P098'], ['P088', 'P091']], 'چرا ضرر با پول واقعی بیشتر درد دارد؟', 'فصل ۴ · روان‌شناسی پول واقعی', 'سطح ۳ · درس ۱۵'],
  [[['P114', 'P117'], ['P111', 'P115']], 'قانون‌هایی که هیچ روزی عوض نمی‌شوند', 'فصل ۵ · روال کامل هفتگی', 'سطح ۳ · درس ۱۶'],
];
export const CLIPS = CAND.map(([c, title, sub, badge]) => { const len = ([a, b]) => F(b) - F(a) - 0.3, ok = c.find(x => len(x) >= 45 && len(x) <= 60) || c.reduce((m, x) => Math.abs(len(x) - 52) < Math.abs(len(m) - 52) ? x : m); return [ok[0], ok[1], title, sub, badge]; });
const browserExecutable = process.env.REMOTION_BROWSER || null;
const serveUrl = await bundle({ entryPoint: path.join(HERE, 'src', 'index.jsx'), publicDir: path.join(HERE, 'public') });
fs.mkdirSync(path.join(HERE, '..', 'out'), { recursive: true });
for (const [k, [a, b, title, sub, badge]] of CLIPS.entries()) {
  if (only && only !== k + 1) continue;
  const inputProps = { from: Math.round((F(a) + 0.15) * 1000) / 1000, to: Math.round((F(b) - 0.15) * 1000) / 1000, title, sub, badge };
  const comp = await selectComposition({ serveUrl, id: 'Short', inputProps, browserExecutable }), tmp = path.join(HERE, 'out', `short${k + 1}.tmp.mp4`), out = path.join(HERE, '..', 'out', `L3_lessons12-16_short${k + 1}_1080x1920.mp4`);
  let last = -1;
  await renderMedia({ composition: comp, serveUrl, codec: 'h264', crf: 18, pixelFormat: 'yuv420p', audioCodec: 'aac', audioBitrate: '192k', concurrency: Number(args[args.indexOf('--concurrency') + 1]) || 3, browserExecutable, inputProps, outputLocation: tmp,
    onProgress: ({ progress }) => { const p = Math.floor(progress * 100); if (p >= last + 20) { last = p; console.log(`short ${k + 1} ${p}%`); } } });
  const r = spawnSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', tmp, '-vf', 'scale=in_range=pc:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-profile:v', 'high', '-level:v', '4.2', '-r', '30', '-g', '60', '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
    '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', out], { stdio: 'inherit' });
  if (r.status !== 0) throw new Error('encoding short ' + (k + 1) + ' failed');
  fs.rmSync(tmp); console.log(`short ${k + 1}: ${out} (${(inputProps.to - inputProps.from).toFixed(1)} s + end card)`);
}
