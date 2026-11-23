#!/usr/bin/env node
// Overlay renderer (adapted from khaam-motion templates/render/render.js).
// node src/render.js --from 0 --to 10 --fps 25 --scale 1 --out cache/frames-v1 [--workers 4] [--captions 0] [--jpg]
// Writes RGBA PNG frames named by GLOBAL frame index (round(t*fps)), so parallel ranges share one folder.
// Also: node src/render.js --dump  → prints SCENES/caption groups JSON for the compositor.
import http from 'node:http';
import { createRequire } from 'node:module';
import { readFile, stat, mkdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';

const root = process.cwd(), src = path.dirname(fileURLToPath(import.meta.url)), a = process.argv.slice(2);
const opt = (k, d) => { const i = a.indexOf('--' + k); return i < 0 ? d : a[i + 1]; };

if (a.includes('--dump')) {
  const T = await import('./timeline.js'); const Cp = await import('./captions.js'); const Sx = await import('./sfx.js');
  console.log(JSON.stringify({ duration: T.DURATION, fps: T.FPS, W: T.W, H: T.H, scenes: T.SCENES, groups: Cp.GROUPS.map(g => ({ start: g.start, end: g.hold, text: g.words.map(w => w.text).join(' '), words: g.words.map(w => ({ i: w.i, t: w.text })) })), cues: Sx.CUES }));
  process.exit(0);
}
const { DURATION, FPS } = await import('./timeline.js');
const fps = Number(opt('fps', FPS)), scale = Number(opt('scale', 1));
const from = Number(opt('from', 0)), to = Math.min(Number(opt('to', DURATION)), DURATION);
const workers = Math.max(1, Number(opt('workers', 1))), jpg = a.includes('--jpg'), caps = opt('captions', '1');
const out = path.resolve(opt('out', 'cache/frames'));
await mkdir(out, { recursive: true });

let cfg = {}; const cfgPath = process.env.KHAAM_CONFIG || path.join(root, '.khaam/config.json');
if (existsSync(cfgPath)) cfg = JSON.parse(await readFile(cfgPath, 'utf8'));
const expand = v => String(v).replace(/^~(?=$|[\\/])/, os.homedir());
const toolkit = process.env.KHAAM_TOOLKIT || (cfg.toolkit_dir && expand(cfg.toolkit_dir));
const { chromium } = createRequire(path.join(toolkit || root, 'package.json'))('playwright');

const mime = { '.html': 'text/html', '.js': 'text/javascript', '.ttf': 'font/ttf', '.otf': 'font/otf', '.png': 'image/png', '.json': 'application/json' };
const srcUrl = '/' + path.relative(root, src).split(path.sep).join('/');
const server = http.createServer(async (req, res) => {
  try {
    const u = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    if (u.split('/').some(s => s.startsWith('.')) || ![srcUrl + '/', '/assets/'].some(s => u.startsWith(s))) throw Error('Forbidden');
    const f = path.resolve(root, '.' + u);
    if (!f.startsWith(root + path.sep) || (await stat(f)).isDirectory()) throw Error('Forbidden');
    res.writeHead(200, { 'Content-Type': mime[path.extname(f)] || 'application/octet-stream' }); res.end(await readFile(f));
  } catch { res.writeHead(404); res.end('Not found'); }
});
await new Promise((r, j) => { server.once('error', j); server.listen(0, '127.0.0.1', r); });
const browser = await chromium.launch({ headless: true });
const f0 = Math.round(from * fps), f1 = Math.ceil(to * fps - 1e-6);
const total = f1 - f0, per = Math.ceil(total / workers);
let done = 0; const t0 = Date.now();
try {
  await Promise.all(Array.from({ length: workers }, async (_, k) => {
    const page = await browser.newPage(); const errors = []; page.on('pageerror', e => errors.push(e.message));
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    await page.goto(`http://127.0.0.1:${server.address().port}${srcUrl}/index.html?scale=${scale}&captions=${caps}`);
    await page.waitForFunction(() => window.__ready === true, {}, { timeout: 60000 }).catch(e => { throw Error(errors.join('\n') || e.message); });
    for (let f = f0 + k * per; f < Math.min(f1, f0 + (k + 1) * per); f++) {
      await page.evaluate(t => window.renderFrame(t), f / fps);
      if (errors.length) throw Error(errors.join('\n'));
      const data = await page.evaluate(type => window.grab(type), jpg ? 'image/jpeg' : 'image/png');
      await writeFile(path.join(out, String(f).padStart(5, '0') + (jpg ? '.jpg' : '.png')), Buffer.from(data.slice(data.indexOf(',') + 1), 'base64'));
      if (++done % 250 === 0) console.log(`${done}/${total} frames · ${((Date.now() - t0) / 1000).toFixed(0)} s`);
    }
  }));
  console.log(`Rendered ${total} frames (${f0}..${f1 - 1}) at ${fps} fps, scale ${scale} → ${out}`);
} finally { await browser.close(); server.close(); }
