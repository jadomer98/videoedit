// st_microscope.js — Under the Microscope (Lemo style "microscope"), Canvas 2D.
// The specimen is a photograph (real micrographs only: Bentley ca. 1905, USDA LT-SEM, public domain). Scale is the camera: a similarity
// transform (zoom + roll) eased in log space, a 1-2-5 scale bar computed from the file's own scale, a field-of-view readout. Focus has a
// grammar: rack-in from soft, a breath at every change of sample (different samples never zoom into each other: they cut on a breath).
// Marks arrive by being made (arcs drawn on, dimension lines growing from the centre). Readings in ONE accent (amber) on frosted panels.
'use strict';
const MS = { glass: '#F4F1EC', ink: '#181B1F', panel: 'rgba(12,14,17,0.74)', acc: '#E8B04A', red: '#D93A2B', cream: '#F4F1EA' };
STYLES.microscope = { tr: 'cut', post: (c, T) => { vignette(c, 0.5); grain(c, T, 0.035); } };
const MSB = mkCanvas(), MSBX = MSB.getContext('2d');
MS.bench = (c, T) => {   // graphite under a slow pool of light
  const g = c.createLinearGradient(0, 0, 0, HEI); g.addColorStop(0, '#0B0D0F'); g.addColorStop(1, '#2A3036'); c.fillStyle = g; c.fillRect(0, 0, WID, HEI);
  const lx = WID / 2 + Math.sin(T * 0.25) * 90, pool = c.createRadialGradient(lx, HEI * 0.48, 40, lx, HEI * 0.48, HEI * 0.8);
  pool.addColorStop(0, 'rgba(255,246,230,0.16)'); pool.addColorStop(1, 'rgba(255,246,230,0)'); c.fillStyle = pool; c.fillRect(0, 0, WID, HEI);
};
// the world through the objective: cam {x, y, z, roll} (world point at screen centre); draw(g) paints the world; blur px (focus)
MS.view = (c, cam, draw, blur = 0) => {
  resetCtx(MSBX); MSBX.clearRect(0, 0, WID, HEI);
  MSBX.save(); MSBX.translate(WID / 2, HEI / 2); MSBX.rotate(cam.roll || 0); MSBX.scale(cam.z, cam.z); MSBX.translate(-cam.x, -cam.y); draw(MSBX); MSBX.restore();
  c.save(); if (blur > 0.05) c.filter = `blur(${blur.toFixed(2)}px)`; c.drawImage(MSB, 0, 0); c.restore();
};
// log-spiral camera between keys [[t, x, y, z, roll]]; holds creep 3 %
MS.cam = (T, keys) => {
  let a = keys[0], b = keys[0], u = 0;
  for (let i = 1; i < keys.length; i++) { if (T < keys[i][0]) { a = keys[i - 1]; b = keys[i]; u = E.io(seg(T, a[0], b[0])); break; } a = b = keys[i]; }
  const creep = 1 + 0.03 * seg(T, keys[0][0], keys[keys.length - 1][0] + 6);
  return { x: lerp(a[1], b[1], u), y: lerp(a[2], b[2], u), z: Math.exp(lerp(Math.log(a[3]), Math.log(b[3]), u)) * creep, roll: lerp(a[4] || 0, b[4] || 0, u) };
};
// focus: soft at t0 (rack-in), sharp after; a breath = a short blur pulse centred on a sample change
MS.rack = (T, t0, d = 0.6, amt = 14) => amt * (1 - E.out(seg(T, t0, t0 + d)));
MS.breath = (T, at, amt = 12) => { const d = T - at; return d < 0 ? amt * E.in(clamp(1 + d / 0.25)) : amt * (1 - E.out(clamp(d / 0.35))); };
// a specimen on its glass: image centred at (x, y), width w; glass slide around it (warm white), soft shadow
MS.specimen = (g, im, x, y, w, o = {}) => {
  if (!im || !im.naturalWidth) return; const h = w * im.naturalHeight / im.naturalWidth;
  if (o.slide) { const sw = w * 1.5, sh = h * 1.12; g.save(); g.shadowColor = 'rgba(0,0,0,0.55)'; g.shadowBlur = 50; g.shadowOffsetY = 24; g.fillStyle = 'rgba(244,241,236,0.93)'; g.fillRect(x - sw / 2, y - sh / 2, sw, sh); g.restore();
    g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(x - sw / 2, y - sh / 2, sw, 3); }
  g.save(); if (o.filter) g.filter = o.filter; g.drawImage(im, x - w / 2, y - h / 2, w, h); g.restore();
  return [x - w / 2, y - h / 2, w, h];
};
// frosted panel (dark translucent glass over a blurred copy of the frame)
MS.panel = (c, x, y, w, h, a = 1) => {
  c.save(); c.globalAlpha = a; c.beginPath(); roundRect(c, x, y, w, h, 10); c.clip(); c.filter = 'blur(14px)'; c.drawImage(c.canvas, 0, 0); c.filter = 'none';
  c.fillStyle = MS.panel; c.fillRect(x, y, w, h); c.restore();
  c.save(); c.globalAlpha = a * 0.5; c.strokeStyle = 'rgba(255,255,255,0.25)'; c.lineWidth = 1; roundRect(c, x + 0.5, y + 0.5, w - 1, h - 1, 10); c.stroke(); c.restore();
};
// a ring drawn on as an arc (clockwise from 12 o'clock) with cardinal ticks; screen px
MS.ring = (c, x, y, r, p, col = MS.acc) => {
  if (p <= 0) return; c.save(); c.lineCap = 'round';
  c.strokeStyle = 'rgba(0,0,0,0.55)'; c.lineWidth = 6; c.beginPath(); c.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * p); c.stroke();
  c.strokeStyle = col; c.lineWidth = 2.6; c.beginPath(); c.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * p); c.stroke();
  for (let k = 0; k < 4; k++) { if (p < (k + 1) / 4) break; const a = -Math.PI / 2 + k * Math.PI / 2; c.beginPath(); c.moveTo(x + Math.cos(a) * (r - 10), y + Math.sin(a) * (r - 10)); c.lineTo(x + Math.cos(a) * (r + 10), y + Math.sin(a) * (r + 10)); c.stroke(); }
  c.restore();
};
// a dimension line that grows from its centre, end ticks, reading above it (Latin/numbers)
MS.dim = (c, x1, y1, x2, y2, p, label, T, t0) => {
  if (p <= 0) return; const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, a = lerp(mx, x1, p), b = lerp(my, y1, p), e = lerp(mx, x2, p), f = lerp(my, y2, p);
  const ang = Math.atan2(y2 - y1, x2 - x1), nx = -Math.sin(ang) * 12, ny = Math.cos(ang) * 12;
  c.save(); c.lineCap = 'round';
  [[6, 'rgba(0,0,0,0.55)'], [2.4, MS.acc]].forEach(([w, col]) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(a, b); c.lineTo(e, f);
    if (p > 0.98) { c.moveTo(x1 + nx, y1 + ny); c.lineTo(x1 - nx, y1 - ny); c.moveTo(x2 + nx, y2 + ny); c.lineTo(x2 - nx, y2 - ny); } c.stroke(); });
  c.restore();
  if (label && p > 0.98) { const k = E.back(seg(T, t0, t0 + 0.3)); c.save(); c.translate(mx, my - 34); c.scale(k, k); mono(c, label, 0, 0, { size: 30, color: MS.acc, align: 'center', wt: 600 }); c.restore(); }
};
// instruments: field of view + 1-2-5 scale bar from µm per screen px; the magnification said once, large, when it changes
MS.instruments = (c, T, umPx, o = {}) => {
  const nice = [10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000, 20000, 50000], target = 240 * umPx; let um = nice[0]; nice.forEach(v => { if (v <= target) um = v; });
  const px = um / umPx, lab = um >= 1000 ? (um / 1000) + ' mm' : um + ' µm';
  MS.panel(c, 52, HEI - 118, Math.max(px, 120) + 150, 70);
  c.save(); c.fillStyle = MS.cream; c.fillRect(72, HEI - 82, px, 5); c.fillRect(72, HEI - 92, 2, 16); c.fillRect(72 + px - 2, HEI - 92, 2, 16); c.restore();
  mono(c, lab, 72 + px + 16, HEI - 74, { size: 20, color: MS.cream, wt: 600 });
  const fov = WID * umPx; MS.panel(c, 52, 46, 330, 64);
  mono(c, 'FOV ' + (fov >= 1000 ? (fov / 1000).toFixed(2) + ' mm' : Math.round(fov) + ' µm'), 74, 87, { size: 22, color: MS.cream, wt: 600 });
  if (o.mag && T >= o.mag[0] && T < o.mag[0] + 1.1) { const k = E.back(seg(T, o.mag[0], o.mag[0] + 0.3)), a = 1 - seg(T, o.mag[0] + 0.8, o.mag[0] + 1.1);
    c.save(); c.globalAlpha = a; c.translate(WID - 230, 150); c.scale(k, k); mono(c, o.mag[1], 0, 0, { size: 64, color: MS.cream, align: 'center', wt: 600 }); c.restore(); }
};
// a reading card: Arabic words (each on its spoken word) on a frosted panel, optional mono line (a quote) under it
MS.card = (c, T, x, y, words, times, o = {}) => {
  if (T < times[0]) return; const size = o.size || 54, L = arLayout(c, words.join(' '), x, { size, wt: 700, align: 'right' }), w = Math.max(L.total, o.minW || 0) + 64;
  const a = E.out(seg(T, times[0], times[0] + 0.25)) * (o.until != null ? 1 - seg(T, o.until, o.until + 0.2) : 1); if (a <= 0) return;
  const h = o.mono ? size * 1.5 + 46 * (o.monoLines || 1) : size * 1.6;
  MS.panel(c, x - w + 32, y - size * 1.05, w, h, a);
  c.save(); c.globalAlpha = a; c.fillStyle = o.bar || MS.acc; c.fillRect(x + 26, y - size * 1.05, 5, h); c.restore();
  arText(c, T, words.join(' '), x, y, { size, wt: 700, color: o.color || MS.cream, align: 'right', times, mode: 'rise', dur: 0.22, alpha: a });
  if (o.mono) (Array.isArray(o.mono) ? o.mono : [o.mono]).forEach((m, i) => mono(c, m, x, y + 46 + i * 34, { size: 22, color: '#C9CED3', align: 'right', T, t0: o.monoT ?? times[0], dur: 0.5, alpha: a }));
};
