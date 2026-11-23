// st_keynote.js — Dark Tech Keynote look (Lemo style "dark-keynote"), Canvas 2D.
// Near-black stage, hairline 48px grid, cool neutrals, ONE accent; problem red only while the problem exists. No grain.
'use strict';
const KN = { accent: '#FF7A1A', problem: '#FF4B4B', s1: '#15171C', s2: '#1C1F26', s3: '#252932', t1: '#F2F4F7', t2: '#A7AFBB', t3: '#6B7380' };
STYLES.keynote = { tr: 'expand', trd: 0.3, post: (c) => vignette(c, 0.5) };

KN.stage = (c, o = {}) => {
  c.fillStyle = '#07080B'; c.fillRect(0, 0, WID, HEI);
  let g = c.createRadialGradient(WID / 2, -100, 50, WID / 2, -100, 1100); g.addColorStop(0, 'rgba(120,140,170,0.16)'); g.addColorStop(1, 'rgba(120,140,170,0)');
  c.fillStyle = g; c.fillRect(0, 0, WID, HEI);
  g = c.createRadialGradient(WID * 0.72, HEI * 0.62, 20, WID * 0.72, HEI * 0.62, 700); g.addColorStop(0, 'rgba(90,120,255,0.06)'); g.addColorStop(1, 'rgba(90,120,255,0)');
  c.fillStyle = g; c.fillRect(0, 0, WID, HEI);
  const ox = o.gx || 0, oy = o.gy || 0;
  c.save(); c.lineWidth = 1;
  for (let i = -2, x = (ox % 48) - 96; x < WID + 48; x += 48, i++) { c.strokeStyle = `rgba(255,255,255,${(Math.round((x - ox) / 48) % 4 === 0) ? 0.06 : 0.03})`; c.beginPath(); c.moveTo(x + 0.5, 0); c.lineTo(x + 0.5, HEI); c.stroke(); }
  for (let y = (oy % 48) - 96; y < HEI + 48; y += 48) { c.strokeStyle = `rgba(255,255,255,${(Math.round((y - oy) / 48) % 4 === 0) ? 0.06 : 0.03})`; c.beginPath(); c.moveTo(0, y + 0.5); c.lineTo(WID, y + 0.5); c.stroke(); }
  c.restore();
};
// raised panel with 1px border and inner top highlight
KN.panel = (c, x, y, w, h, o = {}) => {
  c.save();
  c.shadowColor = 'rgba(0,0,0,0.55)'; c.shadowBlur = 40; c.shadowOffsetY = 16;
  c.fillStyle = o.fill || KN.s2; roundRect(c, x, y, w, h, o.r ?? 18); c.fill();
  c.shadowColor = 'transparent';
  c.strokeStyle = 'rgba(255,255,255,0.08)'; c.lineWidth = 1; roundRect(c, x + 0.5, y + 0.5, w - 1, h - 1, o.r ?? 18); c.stroke();
  c.strokeStyle = 'rgba(255,255,255,0.10)'; c.beginPath(); c.moveTo(x + 18, y + 1.5); c.lineTo(x + w - 18, y + 1.5); c.stroke();
  if (o.title) { mono(c, o.title, x + 24, y + 36, { size: 15, color: KN.t3, track: 2 }); c.fillStyle = 'rgba(255,255,255,0.06)'; c.fillRect(x, y + 54, w, 1); }
  c.restore();
};
KN.bar = (c, x, y, w, h, k, col) => { c.save(); c.fillStyle = KN.s3; roundRect(c, x, y, w, h, h / 2); c.fill(); if (k > 0) { c.fillStyle = col; c.shadowColor = col; c.shadowBlur = 18; roundRect(c, x, y, Math.max(h, w * k), h, h / 2); c.fill(); } c.restore(); };
// spawn: drop + small overshoot over 0.25 s
KN.spawn = (T, t0, d = 0.25) => T < t0 ? null : { k: E.back(seg(T, t0, t0 + d)), a: clamp((T - t0) / 0.12) };
KN.ar = (c, T, str, times, x, y, o = {}) => arText(c, T, str, x, y, { size: 64, wt: 600, color: KN.t1, mode: 'rise', dur: 0.2, times, ...o });
// the cursor and its press ring
KN.cursor = (c, x, y, s = 1) => { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#F2F4F7'; c.strokeStyle = '#07080B'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 34); c.lineTo(9, 26); c.lineTo(16, 41); c.lineTo(22, 38); c.lineTo(15, 24); c.lineTo(27, 24); c.closePath(); c.fill(); c.stroke(); c.restore(); };
KN.press = (c, T, t0, x, y, col = KN.accent) => { if (T < t0) return; const p = seg(T, t0, t0 + 0.5); if (p >= 1) return; c.save(); c.strokeStyle = col; c.globalAlpha = 1 - p; c.lineWidth = 3; c.beginPath(); c.arc(x, y, 10 + 50 * E.out(p), 0, 7); c.stroke(); c.restore(); };

// ---- p3 helpers (2017-era phone, battery, spinner, ring, static text) ----
// 2017 iPhone shape (speaker on top, home button below). screen(sx, sy, sw, sh) draws inside the clipped screen.
KN.phone = (c, cx, cy, h, screen, o = {}) => {
  const w = h * 0.49, x = cx - w / 2, y = cy - h / 2;
  c.save();
  c.shadowColor = 'rgba(0,0,0,0.6)'; c.shadowBlur = 60; c.shadowOffsetY = 24;
  const g = c.createLinearGradient(x, y, x + w, y + h); g.addColorStop(0, '#22262E'); g.addColorStop(1, '#0E1014');
  c.fillStyle = g; roundRect(c, x, y, w, h, h * 0.085); c.fill();
  c.shadowColor = 'transparent';
  c.strokeStyle = 'rgba(255,255,255,0.16)'; c.lineWidth = 2; roundRect(c, x + 1, y + 1, w - 2, h - 2, h * 0.085); c.stroke();
  c.fillStyle = '#05060A'; roundRect(c, cx - w * 0.09, y + h * 0.05, w * 0.18, h * 0.009, h * 0.0045); c.fill();
  c.beginPath(); c.arc(cx - w * 0.17, y + h * 0.054, h * 0.007, 0, 7); c.fill();
  c.strokeStyle = 'rgba(255,255,255,0.18)'; c.lineWidth = 2; c.beginPath(); c.arc(cx, y + h * 0.94, h * 0.036, 0, 7); c.stroke();
  const sx = x + w * 0.06, sy = y + h * 0.115, sw = w * 0.88, sh = h * 0.77;
  c.fillStyle = '#000'; c.fillRect(sx, sy, sw, sh);
  if (screen && !o.off) { c.save(); c.beginPath(); c.rect(sx, sy, sw, sh); c.clip(); screen(sx, sy, sw, sh); c.restore(); }
  c.restore();
  return { sx, sy, sw, sh, x, y, w, h };
};
KN.battery = (c, x, y, w, h, k, col = KN.t1, o = {}) => {
  c.save(); c.strokeStyle = o.stroke || 'rgba(242,244,247,0.55)'; c.lineWidth = Math.max(1.5, h * 0.08);
  roundRect(c, x, y, w, h, h * 0.22); c.stroke();
  c.fillStyle = o.stroke || 'rgba(242,244,247,0.55)'; roundRect(c, x + w + h * 0.06, y + h * 0.3, h * 0.12, h * 0.4, h * 0.05); c.fill();
  const p = h * 0.14; if (k > 0) { c.fillStyle = col; if (o.glow) { c.shadowColor = col; c.shadowBlur = o.glow; } roundRect(c, x + p, y + p, Math.max(2, (w - 2 * p) * clamp(k)), h - 2 * p, h * 0.12); c.fill(); }
  c.restore();
};
KN.status = (c, sx0, sy0, sw0, k = 0.8, col) => {
  const f = Math.min(1, sw0 / 330), sx = 0, sy = 0, sw = sw0 / f;
  c.save(); c.translate(sx0, sy0); c.scale(f, f);
  mono(c, '9:41', sx + sw / 2, sy + 30, { size: 17, color: KN.t1, align: 'center', track: 0.5, wt: 600 });
  mono(c, Math.round(k * 100) + '%', sx + sw - 70, sy + 30, { size: 15, color: KN.t1, align: 'right', track: 0.5 });
  KN.battery(c, sx + sw - 62, sy + 16, 40, 18, k, col || KN.t1);
  c.restore();
};
// app icon grid; o.hi = index lit in the accent, o.alpha
KN.ICONC = ['#3A404C', '#2E3440', '#454C5A', '#343A46', '#505868', '#2A2F39'];
KN.icons = (c, sx, sy, sw, sh, o = {}) => {
  const cols = 4, rows = 5, s = sw * 0.17, gx = (sw - cols * s) / (cols + 1), gy = s * 0.62, top = sy + sh * 0.1;
  const pos = [];
  for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) {
    const i = r * cols + q, x = sx + gx + q * (s + gx), y = top + r * (s + gy);
    pos.push([x + s / 2, y + s / 2]);
    c.save(); c.globalAlpha = o.alpha ?? 1; c.fillStyle = i === o.hi ? KN.accent : KN.ICONC[(i * 7 + 3) % KN.ICONC.length];
    roundRect(c, x, y, s, s, s * 0.23); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.10)'; roundRect(c, x + s * 0.28, y + s * 0.28, s * 0.44, s * 0.44, s * 0.12); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.22)'; c.fillRect(x + s * 0.1, y + s + 8, s * 0.8, 4);
    c.restore();
  }
  return { pos, s };
};
KN.spinner = (c, x, y, r, T, a = 1) => {
  const n = 12, step = Math.floor(T * 12) % n;
  c.save(); c.translate(x, y); c.lineCap = 'round'; c.lineWidth = r * 0.22;
  for (let i = 0; i < n; i++) { const k = ((i - step + n) % n) / n; c.globalAlpha = a * (0.18 + 0.82 * (1 - k)); c.strokeStyle = KN.t1; const an = i / n * Math.PI * 2 - Math.PI / 2; c.beginPath(); c.moveTo(Math.cos(an) * r * 0.5, Math.sin(an) * r * 0.5); c.lineTo(Math.cos(an) * r, Math.sin(an) * r); c.stroke(); }
  c.restore();
};
KN.ring = (c, x, y, r, k, col = KN.accent, lw = 14) => {
  c.save(); c.lineWidth = lw; c.lineCap = 'round'; c.strokeStyle = KN.s3; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke();
  if (k > 0) { c.strokeStyle = col; c.shadowColor = col; c.shadowBlur = 16; c.beginPath(); c.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * clamp(k)); c.stroke(); }
  c.restore();
};
// static Arabic UI text (no animation)
KN.txt = (c, str, x, y, o = {}) => arText(c, 1e9, str, x, y, { size: 28, wt: 400, color: KN.t2, mode: 'pop', dur: 0, times: 0, ...o });
// neutral silhouette avatar in a circle
KN.avatar = (c, x, y, r) => {
  c.save(); c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = KN.s3; c.fill(); c.clip();
  c.fillStyle = '#4A5160'; c.beginPath(); c.arc(x, y - r * 0.18, r * 0.36, 0, 7); c.fill();
  c.beginPath(); c.ellipse(x, y + r * 0.78, r * 0.68, r * 0.52, 0, 0, 7); c.fill();
  c.restore(); c.save(); c.strokeStyle = 'rgba(255,255,255,0.14)'; c.lineWidth = 2; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); c.restore();
};
