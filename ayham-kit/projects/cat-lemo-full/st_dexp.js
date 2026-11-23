// st_dexp.js — Double Exposure look (Lemo style "double-exposure"), Canvas 2D.
// A dark silhouette is a window holding a B&W photograph; the fill moves slower than the outline.
// Monochrome everywhere; the only colour is warm lamp/fire light inside the window.
'use strict';
const DX = { lampC: [255, 161, 82], core: [255, 219, 158], title: 'rgb(245,230,204)' };
STYLES.dexp = { tr: 'screen', trd: 0.5, post: (c, T) => { DX.grade(c); grain(c, T, 0.07); vignette(c, 0.45); } };

DX.grade = c => {   // faint cool shadows / warm highlights split
  c.save(); c.globalCompositeOperation = 'soft-light'; c.globalAlpha = 0.18;
  const g = c.createLinearGradient(0, 0, 0, HEI); g.addColorStop(0, 'rgb(255,236,210)'); g.addColorStop(1, 'rgb(150,170,200)');
  c.fillStyle = g; c.fillRect(0, 0, WID, HEI); c.restore();
};
// first exposure: high-key dusk sky with mist bands, kept simpler and lighter than the fill
DX.sky = (c, T) => {
  const g = c.createLinearGradient(0, 0, 0, HEI); g.addColorStop(0, '#9da3a9'); g.addColorStop(0.55, '#d9dad6'); g.addColorStop(1, '#bfc2c2');
  c.fillStyle = g; c.fillRect(0, 0, WID, HEI);
  c.save();
  for (let i = 0; i < 5; i++) { const y = 560 + i * 90, x = ((T * (8 + i * 3) + i * 400) % 2600) - 600; const m = c.createRadialGradient(x, y, 10, x, y, 700); m.addColorStop(0, 'rgba(240,240,236,0.35)'); m.addColorStop(1, 'rgba(240,240,236,0)'); c.fillStyle = m; c.fillRect(0, 0, WID, HEI); }
  c.restore();
  // dark ground line of distant trees
  c.save(); c.fillStyle = 'rgba(60,64,68,0.55)'; c.beginPath(); c.moveTo(0, HEI);
  for (let x = 0; x <= WID; x += 24) c.lineTo(x, 900 - 40 * noise1(x / 90, 5) - 60 * noise1(x / 400, 9)); c.lineTo(WID, HEI); c.closePath(); c.fill(); c.restore();
};
// the owl statue: front view, symmetric, base on y=0, top of tufts at y=-1000 (local units)
DX.owlPath = (() => {
  const R = [[0, -842], [70, -858], [150, -910], [222, -1060], [246, -940], [270, -862], [292, -762], [300, -662], [320, -590], [352, -500], [368, -370], [358, -230], [328, -110], [302, -52], [244, -28], [192, -6], [140, 0], [60, 0]];
  const all = R.concat(R.slice().reverse().map(([x, y]) => [-x, y]));
  const p = new Path2D();
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  p.moveTo(...mid(all[all.length - 1], all[0]));
  for (let i = 0; i < all.length; i++) { const a = all[i], b = all[(i + 1) % all.length]; p.quadraticCurveTo(a[0], a[1], ...mid(a, b)); }
  p.closePath();
  return p;
})();
// draw a silhouette window: path in local units at (x,y) scale s; fill = photo layer drawn by fillFn (screen coords)
DX.window = (c, path, x, y, s, fillFn, o = {}) => {
  if (o.base) {   // stone plinth under the statue (solid, not a window)
    const g = c.createLinearGradient(0, y, 0, y + 150 * s); g.addColorStop(0, '#3a3c3f'); g.addColorStop(1, '#232426');
    c.save(); c.fillStyle = g; c.fillRect(x - 290 * s, y - 4 * s, 580 * s, 150 * s); c.fillStyle = 'rgba(255,255,255,0.08)'; c.fillRect(x - 290 * s, y - 4 * s, 580 * s, 3 * s); c.restore();
  }
  const M = new DOMMatrix().translate(x, y).scale(s);
  const P = new Path2D(); P.addPath(path, M);
  // outer halo
  c.save(); c.shadowColor = 'rgba(255,255,255,0.55)'; c.shadowBlur = 40 * Math.min(2, s * 2); c.fillStyle = 'rgba(30,30,32,1)'; c.fill(P); c.restore();
  // fill (second exposure)
  c.save(); c.clip(P); fillFn(c);
  // inner rim darkening
  c.lineWidth = 120 * s; c.strokeStyle = 'rgba(0,0,0,0.5)'; c.filter = `blur(${(30 * s).toFixed(1)}px)`; c.stroke(P); c.filter = 'none';
  if (o.eyes) {   // faint face: facial disc, eyes, beak (the statue's features, kept dark and quiet)
    c.strokeStyle = 'rgba(0,0,0,0.32)'; c.lineWidth = 10 * s;
    [[-110, -715], [110, -715]].forEach(([u, v]) => { c.beginPath(); c.ellipse(x + u * s, y + v * s, 105 * s, 98 * s, 0, 0, 7); c.stroke(); });
    c.fillStyle = 'rgba(0,0,0,0.42)'; [[-104, -712], [104, -712]].forEach(([u, v]) => { c.beginPath(); c.ellipse(x + u * s, y + v * s, 40 * s, 40 * s, 0, 0, 7); c.fill(); });
    c.beginPath(); c.moveTo(x - 26 * s, y - 650 * s); c.lineTo(x + 26 * s, y - 650 * s); c.lineTo(x, y - 575 * s); c.closePath(); c.fill();
  }
  c.restore();
};
// photo in B&W with lifted sky
DX.photo = (c, name, cx, cy, s, o = {}) => drawCover(c, IMG(name), cx, cy, s, `grayscale(1) contrast(${o.contrast ?? 1.15}) brightness(${o.bright ?? 0.78})`);
// warm lamp / fire glow; k = 0..1 intensity
DX.lamp = (c, x, y, r, k, T = 0, seed = 1) => {
  if (k <= 0) return; const fl = 0.85 + 0.15 * noise1(T * 9 + seed * 3, seed);
  c.save(); c.globalCompositeOperation = 'screen';
  const g = c.createRadialGradient(x, y, 0, x, y, r * fl); g.addColorStop(0, `rgba(${DX.core},${0.95 * k})`); g.addColorStop(0.15, `rgba(${DX.lampC},${0.75 * k})`); g.addColorStop(1, `rgba(${DX.lampC},0)`);
  c.fillStyle = g; c.fillRect(x - r * 1.2, y - r * 1.2, r * 2.4, r * 2.4); c.restore();
};
DX.fire = (c, x, y, w, k, T) => {   // a campfire: flickering tongues + big glow
  if (k <= 0) return;
  DX.lamp(c, x, y - w * 0.3, w * 3.2, k * 0.9, T, 7);
  c.save(); c.globalCompositeOperation = 'screen';
  for (let i = 0; i < 7; i++) {
    const u = (i - 3) / 3, h = w * (0.9 + 0.6 * noise1(T * 6 + i * 1.7, i)) * (1 - Math.abs(u) * 0.5) * k, bx = x + u * w * 0.45;
    const g = c.createLinearGradient(bx, y, bx, y - h); g.addColorStop(0, `rgba(${DX.core},0.95)`); g.addColorStop(0.5, `rgba(${DX.lampC},0.7)`); g.addColorStop(1, `rgba(${DX.lampC},0)`);
    c.fillStyle = g; c.beginPath(); c.moveTo(bx - w * 0.14, y); c.quadraticCurveTo(bx - w * 0.05 + 10 * noise1(T * 5 + i, 3), y - h * 0.6, bx + 6 * Math.sin(T * 7 + i), y - h); c.quadraticCurveTo(bx + w * 0.05, y - h * 0.5, bx + w * 0.14, y); c.fill();
  }
  c.restore();
};
DX.ar = (c, T, str, times, x, y, o = {}) => arText(c, T, str, x, y, { size: 70, fam: FONT.serif, wt: 700, color: DX.title, mode: 'develop', dur: 0.5, shadow: 'rgba(0,0,0,0.45)', shadowBlur: 14, times, ...o });
