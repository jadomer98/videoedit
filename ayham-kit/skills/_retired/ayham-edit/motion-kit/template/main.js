// Transparent 1920x1080 overlay: animation panels (full / split / card / tag) + word-timed captions.
// The speaker footage is composited underneath by work/composite.py using the same SCENES list.
import { W, H, SCENES, BOX, CAPX } from './timeline.js';
import { loadFirstFont } from './lib/arabic.js';
import { panelBg, C, seg, ease, hexA } from './lib/lab.js';
import { drawCaptions } from './captions.js';
import * as P1 from './scenes/scenes.js';

const DRAW = {
  // id in timeline.js : function in scenes/*.js  (one line per scene; the generator reads this object)
  example: P1.example,
};
const qs = new URLSearchParams(location.search);
const scale = Number(qs.get('scale')) || 1;
const showCaptions = qs.get('captions') !== '0';
const canvas = document.getElementById('c');
canvas.width = Math.round(W * scale / 2) * 2; canvas.height = Math.round(H * scale / 2) * 2;
const ctx = canvas.getContext('2d');
const FONT = '/assets/fonts/';
await loadFirstFont('Alexandria', [FONT + 'Alexandria/Alexandria[wght].ttf'], { weight: '100 900' });
await loadFirstFont('Reem Kufi', [FONT + 'Reem Kufi/ReemKufi[wght].ttf'], { weight: '400 700' });
await loadFirstFont('JetBrains Mono', [FONT + 'JetBrains Mono/JetBrainsMono[wght].ttf'], { weight: '100 800' });
await document.fonts.ready;

window.layoutAt = t => SCENES.find(s => t >= s.start && t < s.end)?.layout ?? 'none';
window.renderFrame = async t => {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
  let layout = 'none';
  for (const s of SCENES) {
    if (t < s.start || t >= s.end) continue;
    layout = s.layout;
    const b = BOX[s.layout];
    ctx.save();
    if (s.layout === 'card') {
      const pin = ease.back(seg(t, s.start, .35)), out = seg(t, s.end - .18, .18);
      const sc = .9 + .1 * pin, a = Math.min(1, pin * 2) * (1 - out);
      ctx.globalAlpha = a;
      ctx.translate(b.x + b.w / 2, b.y + b.h / 2); ctx.scale(sc, sc); ctx.translate(-b.w / 2, -b.h / 2);
      ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.55)'; ctx.shadowBlur = 50; ctx.shadowOffsetY = 18;
      ctx.fillStyle = C.bg; ctx.beginPath(); ctx.roundRect(0, 0, b.w, b.h, b.r); ctx.fill(); ctx.restore();
      panelBg(ctx, 0, 0, b.w, b.h, { r: b.r });
      ctx.strokeStyle = 'rgba(232,236,248,.22)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(1, 1, b.w - 2, b.h - 2, b.r); ctx.stroke();
      ctx.beginPath(); ctx.roundRect(0, 0, b.w, b.h, b.r); ctx.clip();
    } else if (s.layout === 'full' || s.layout === 'split') {
      ctx.translate(b.x, b.y);
      panelBg(ctx, 0, 0, b.w, b.h);
      if (s.layout === 'split') {           // glowing divider on the speaker side
        ctx.save(); ctx.shadowColor = C.virus; ctx.shadowBlur = 18; ctx.fillStyle = hexA(C.ink, .55);
        ctx.fillRect(b.w - 2, 0, 2, b.h); ctx.restore();
      }
      ctx.beginPath(); ctx.rect(0, 0, b.w, b.h); ctx.clip();
    }
    DRAW[s.id](ctx, t, b, s);
    ctx.restore();
  }
  if (showCaptions) drawCaptions(ctx, t, { cx: CAPX[layout] });
};
window.grab = (type = 'image/png', q = .92) => canvas.toDataURL(type, q);
window.__ready = true;
