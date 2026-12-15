// Draws the still cards of vertical clips (cards.html) with Chromium: one PNG (or JPEG) per job; the card's data goes in the page's ?c= query.
// usage: node tools/vclip/cards.mjs <jobs.json>   jobs: [{ "out": "/abs/path.png", "card": { "type": "layout|cover|end", ... } }]
// prints one JSON line per card with what the page measured (the hook's bottom edge and its line count).
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const jobs = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const exe = process.env.CHROMIUM_PATH || ['/opt/pw-browsers/chromium-1243/chrome-linux64/chrome', '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', '/usr/bin/chromium']
  .find(p => fs.existsSync(p));
const browser = await chromium.launch({ executablePath: exe, args: ['--font-render-hinting=none', '--disable-lcd-text', '--force-color-profile=srgb', '--hide-scrollbars', '--allow-file-access-from-files', '--disable-background-networking', '--disable-component-update', '--no-pings'] });
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
const url = pathToFileURL(path.join(HERE, 'cards.html')).href;
for (const job of jobs) {
  await page.goto(url + '?c=' + encodeURIComponent(JSON.stringify(job.card)));
  const m = await page.evaluate(() => window.READY);
  fs.mkdirSync(path.dirname(job.out), { recursive: true });
  await page.locator('#card').screenshot({ path: job.out, type: job.out.endsWith('.jpg') ? 'jpeg' : 'png', ...(job.out.endsWith('.jpg') ? { quality: 92 } : {}) });
  console.log(JSON.stringify({ out: job.out, ...m }));
}
await browser.close();
