// st_dither.js — 1-bit Dither (Lemo style "one-bit-dither"), Canvas 2D. Used by cat p7 (D1 copier, D2 multiplying memos).
// Two inks, no grey: every pixel is ink #16161A or paper #E9E6D6. The scene is painted in grey values at 960×540 (hard key light, solid ink
// shadows), then thresholded: the world with an 8×8 Bayer matrix anchored to the camera offset (the dots ride with the picture, they don't
// swim), printed paper (copies, a print) with Atkinson error diffusion — each medium has its own dot. Scaled ×2 nearest-neighbour.
// Accent = an INVERSION strike (ink ↔ paper for two frames) on an impact. Text sits on its own pale card, drawn bold.
'use strict';
const DT = { ink: [22, 22, 26], paper: [233, 230, 214], w: 960, h: 540 };
STYLES.dither = { tr: 'cut' };
DT.buf = null; DT.out = null;
DT.B8 = (() => { const m = [[0, 32, 8, 40, 2, 34, 10, 42], [48, 16, 56, 24, 50, 18, 58, 26], [12, 44, 4, 36, 14, 46, 6, 38], [60, 28, 52, 20, 62, 30, 54, 22],
  [3, 35, 11, 43, 1, 33, 9, 41], [51, 19, 59, 27, 49, 17, 57, 25], [15, 47, 7, 39, 13, 45, 5, 37], [63, 31, 55, 23, 61, 29, 53, 21]]; return m.map(r => r.map(v => (v + 0.5) / 64)); })();
// render(c, T, scene, o): scene(g, T) paints greys on the 960×540 buffer (g is already cleared to o.bg). o: ox oy (camera offset in buffer px,
// the Bayer grid follows it), lo hi (tone window), invert (bool), atk: [[x,y,w,h],...] regions thresholded by Atkinson diffusion
DT.render = (c, T, scene, o = {}) => {
  if (!DT.buf) { DT.buf = mkCanvas(DT.w, DT.h); DT.out = mkCanvas(DT.w, DT.h); }
  const g = DT.buf.getContext('2d'); resetCtx(g); g.fillStyle = o.bg || '#808080'; g.fillRect(0, 0, DT.w, DT.h);
  scene(g, T); resetCtx(g);
  const id = g.getImageData(0, 0, DT.w, DT.h), d = id.data, W = DT.w, H = DT.h, lo = o.lo ?? 0.12, hi = o.hi ?? 0.88;
  const ox = Math.round(o.ox || 0), oy = Math.round(o.oy || 0), lum = new Float32Array(W * H);
  for (let i = 0, p = 0; i < d.length; i += 4, p++) { let v = (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255; v = Math.pow(v, 1.1); const u = Math.min(1, Math.max(0, (v - lo) / (hi - lo))); lum[p] = u * u * (3 - 2 * u); }
  const bit = new Uint8Array(W * H);
  for (let y = 0; y < H; y++) { const row = DT.B8[((y + oy) % 8 + 8) % 8]; for (let x = 0; x < W; x++) { const p = y * W + x; bit[p] = lum[p] > row[((x + ox) % 8 + 8) % 8] ? 1 : 0; } }
  (o.atk || []).forEach(([rx, ry, rw, rh]) => {   // Atkinson: 1/8 of the error to 6 neighbours (organic dots of a photo print / copy)
    rx = Math.max(0, Math.round(rx)); ry = Math.max(0, Math.round(ry)); const x1 = Math.min(W, Math.round(rx + rw)), y1 = Math.min(H, Math.round(ry + rh));
    const e = new Float32Array(W * H);
    for (let y = ry; y < y1; y++) for (let x = rx; x < x1; x++) {
      const p = y * W + x, v = lum[p] + e[p], b = v > 0.5 ? 1 : 0, er = (v - b) / 8; bit[p] = b;
      if (x + 1 < x1) e[p + 1] += er; if (x + 2 < x1) e[p + 2] += er;
      if (y + 1 < y1) { if (x - 1 >= rx) e[p + W - 1] += er; e[p + W] += er; if (x + 1 < x1) e[p + W + 1] += er; }
      if (y + 2 < y1) e[p + 2 * W] += er;
    }
  });
  const A = o.invert ? DT.paper : DT.ink, P = o.invert ? DT.ink : DT.paper;
  for (let p = 0, i = 0; p < bit.length; p++, i += 4) { const q = bit[p] ? P : A; d[i] = q[0]; d[i + 1] = q[1]; d[i + 2] = q[2]; d[i + 3] = 255; }
  DT.out.getContext('2d').putImageData(id, 0, 0);
  c.save(); c.imageSmoothingEnabled = false; c.drawImage(DT.out, 0, 0, WID, HEI); c.restore();
};
// grey helpers for scenes (v 0..1)
DT.grey = v => { const k = Math.round(Math.max(0, Math.min(1, v)) * 255); return `rgb(${k},${k},${k})`; };
// a hard key light cone (lamp / scan light) from (x, y) toward angle a, spread s, reach R, strength v
DT.cone = (g, x, y, a, s, R, v) => { const gr = g.createRadialGradient(x, y, 0, x, y, R); gr.addColorStop(0, `rgba(255,255,255,${v})`); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.save(); g.fillStyle = gr; g.beginPath(); g.moveTo(x, y); g.arc(x, y, R, a - s, a + s); g.closePath(); g.fill(); g.restore(); };
// a card with bold Arabic words, each on its own word time (text always on its own pale card); buffer coords (half size)
DT.card = (g, T, words, times, x, y, o = {}) => {
  if (T < times[0]) return; const size = o.size || 30, L = arLayout(g, words.join(' '), x, { size, wt: 800, align: o.align || 'center' });
  const pad = size * 0.45; g.save(); g.fillStyle = o.bg || '#F2F2F2'; g.fillRect(L.left - pad, y - size * 1.05, L.total + pad * 2, size * 1.5);
  g.strokeStyle = '#000'; g.lineWidth = 2; g.strokeRect(L.left - pad, y - size * 1.05, L.total + pad * 2, size * 1.5); g.restore();
  arText(g, T, words.join(' '), x, y, { size, wt: 800, color: o.color || '#000', align: o.align || 'center', times, mode: 'rise', dur: 0.12 });
};
// Latin line on a pale strip (source, quote), buffer coords
DT.latin = (g, str, x, y, o = {}) => { const size = o.size || 13; g.save(); g.font = font(size, FONT.mono, 700); const w = g.measureText(str).width;
  const x0 = o.align === 'right' ? x - w : o.align === 'center' ? x - w / 2 : x; g.fillStyle = o.bg || '#F2F2F2'; g.fillRect(x0 - 6, y - size, w + 12, size + 7);
  g.fillStyle = '#000'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.direction = 'ltr'; g.fillText(str, x0, y + 1); g.restore(); };
