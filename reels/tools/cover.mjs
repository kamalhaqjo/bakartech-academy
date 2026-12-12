// Still-image cover renderer (e.g. YouTube 1920x1080): Chromium draws <project>/index.html and saves a PNG of the #cover element.
// usage: node tools/cover.mjs <project-dir> [--out out/cover.png] [--size 1920x1080] [--page index.html]   (--page: another page of the project)
// An optional brand photo is picked up from <project>/input/kamal.(jpg|jpeg|png|webp) and injected as window.PHOTO.
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const args = process.argv.slice(2);
const project = path.resolve(args[0]);
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const [W, H] = opt('--size', '1920x1080').split('x').map(Number);
const outFile = path.resolve(project, opt('--out', 'out/cover.png')); fs.mkdirSync(path.dirname(outFile), { recursive: true });
const photoFile = ['jpg', 'jpeg', 'png', 'webp'].map(e => path.join(project, 'input', 'kamal.' + e)).find(f => fs.existsSync(f));
const exe = process.env.CHROMIUM_PATH || ['/opt/pw-browsers/chromium-1194/chrome-linux/chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'].find(p => fs.existsSync(p));
if (!exe) throw new Error('no Chromium found; set CHROMIUM_PATH');

const browser = await chromium.launch({ executablePath: exe, args: ['--font-render-hinting=none', '--disable-lcd-text', '--force-color-profile=srgb', '--hide-scrollbars'] });
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
await page.addInitScript(({ photo }) => { window.PHOTO = photo; }, { photo: photoFile ? pathToFileURL(photoFile).href : null });
await page.goto(pathToFileURL(path.join(project, opt('--page', 'index.html'))).href);
await page.evaluate(() => window.COVER.ready);
await page.evaluate(() => Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; }))));
const checks = await page.evaluate(() => window.COVER.checks());
await page.locator('#cover').screenshot({ path: outFile, type: 'png' });
await browser.close();
const b = fs.readFileSync(outFile); const w = b.readUInt32BE(16), h = b.readUInt32BE(20);
console.log(JSON.stringify({ out: outFile, size: [w, h], photo: photoFile || null, checks }, null, 1));
if (w !== W || h !== H) { console.error(`size mismatch: ${w}x${h}`); process.exit(1); }
