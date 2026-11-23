// st_dataphys.js — Data Physicalization (Lemo style "data-physical"), Canvas 2D 2.5D, a dim warm studio for the cat film.
// The unit is an object: one banknote bundle = one stated amount, stacked to exact scale on a walnut base; every 10th piece
// carries a brass band (the stack is its own ruler). Warm key from the left (top 1.0, left face 0.72, right face 0.46),
// long soft shadows, readings pinned to their stack with a leader, the source line in frame with the data.
'use strict';
const DP = { ex: [0.94, 0.24], ey: [-0.52, 0.34], ink: '#F4F1EA', ink2: 'rgba(244,241,234,0.62)', accent: '#E8B04A', red: '#D93A2B', plate: 'rgba(22,19,16,0.84)' };
STYLES.dataphys = { tr: 'cut', post: (c, T) => { vignette(c, 0.4); grain(c, T, 0.035); } };
// world (mm) → screen for a camera {x, y, z, Z}: the world point (x, y, z) sits at the screen centre, Z px per mm
DP.P = (cam, x, y, z) => [960 + ((x - cam.x) * DP.ex[0] + (y - cam.y) * DP.ey[0]) * cam.Z, 540 + ((x - cam.x) * DP.ex[1] + (y - cam.y) * DP.ey[1] - (z - cam.z)) * cam.Z];
DP.poly = (c, pts) => { c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); };
DP.sweep = (c) => { const g = c.createLinearGradient(0, 0, 0, HEI); g.addColorStop(0, '#2f2a25'); g.addColorStop(0.62, '#24201c'); g.addColorStop(1, '#151311'); c.fillStyle = g; c.fillRect(0, 0, WID, HEI);
  const f = c.createRadialGradient(760, 760, 60, 760, 760, 900); f.addColorStop(0, 'rgba(255,214,160,0.12)'); f.addColorStop(1, 'rgba(255,214,160,0)'); c.fillStyle = f; c.fillRect(0, 0, WID, HEI); };
// the walnut base: top face with grain + inlaid labels (drawn in the base plane), front edges darker
DP.base = (c, cam, x0, x1, y0, y1, th, inlay) => {
  const P = (x, y, z) => DP.P(cam, x, y, z), top = [P(x0, y0, 0), P(x1, y0, 0), P(x1, y1, 0), P(x0, y1, 0)];
  DP.poly(c, [P(x0, y1, 0), P(x1, y1, 0), P(x1, y1, -th), P(x0, y1, -th)]); c.fillStyle = '#24150c'; c.fill();
  DP.poly(c, [P(x1, y0, 0), P(x1, y1, 0), P(x1, y1, -th), P(x1, y0, -th)]); c.fillStyle = '#180e08'; c.fill();
  DP.poly(c, top); const g = c.createLinearGradient(top[0][0], top[0][1], top[2][0], top[2][1]); g.addColorStop(0, '#5a3a24'); g.addColorStop(1, '#3a2416'); c.fillStyle = g; c.fill();
  c.save(); DP.poly(c, top); c.clip(); const r = rng(21); c.lineWidth = 1.2;
  for (let i = 0; i < 70; i++) { const yy = y0 + (y1 - y0) * r(); c.strokeStyle = `rgba(${r() < 0.5 ? '20,10,4' : '120,80,48'},${(0.12 + r() * 0.2).toFixed(2)})`; c.beginPath();
    for (let x = x0; x <= x1; x += 40) { const [sx, sy] = P(x, yy + 6 * Math.sin(x / 120 + i), 0); x === x0 ? c.moveTo(sx, sy) : c.lineTo(sx, sy); } c.stroke(); }
  if (inlay) { const o = P(0, 0, 0); c.setTransform(DP.ex[0] * cam.Z, DP.ex[1] * cam.Z, DP.ey[0] * cam.Z, DP.ey[1] * cam.Z, o[0], o[1]); inlay(c); c.setTransform(1, 0, 0, 1, 0, 0); }
  c.restore();
};
// one banknote bundle (156 × 66 × 11 mm) at (x, y, z); ruler = brass band
DP.bundle = (c, cam, x, y, z, o = {}) => {
  const W = 156, D = 66, H = 11, P = (a, b, h) => DP.P(cam, a, b, h);
  const top = [P(x, y, z + H), P(x + W, y, z + H), P(x + W, y + D, z + H), P(x, y + D, z + H)];
  const left = [P(x, y + D, z + H), P(x + W, y + D, z + H), P(x + W, y + D, z), P(x, y + D, z)];
  const right = [P(x + W, y, z + H), P(x + W, y + D, z + H), P(x + W, y + D, z), P(x + W, y, z)];
  const v = o.v ?? 1;
  DP.poly(c, left); c.fillStyle = `rgb(${Math.round(150 * v)},${Math.round(160 * v)},${Math.round(140 * v)})`; c.fill();
  DP.poly(c, right); c.fillStyle = `rgb(${Math.round(96 * v)},${Math.round(104 * v)},${Math.round(90 * v)})`; c.fill();
  if (cam.Z > 0.9) { c.save(); c.strokeStyle = 'rgba(40,46,36,0.35)'; c.lineWidth = Math.max(0.6, cam.Z * 0.35); for (let k = 2; k < H; k += 2.2) { const a = P(x, y + D, z + k), b = P(x + W, y + D, z + k); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); } c.restore(); }
  DP.poly(c, top); c.fillStyle = `rgb(${Math.round(196 * v)},${Math.round(204 * v)},${Math.round(182 * v)})`; c.fill();
  if (cam.Z > 0.6) {   // the note's printed frame + portrait oval on the top face
    const q = (u, w) => P(x + u, y + w, z + H); c.save(); c.strokeStyle = `rgba(52,74,58,${0.55 * v})`; c.lineWidth = Math.max(0.6, cam.Z * 0.6);
    DP.poly(c, [q(8, 6), q(W - 8, 6), q(W - 8, D - 6), q(8, D - 6)]); c.stroke();
    const e = q(W * 0.5, D * 0.5); c.beginPath(); c.ellipse(e[0], e[1], 15 * cam.Z, 9 * cam.Z, 0.25, 0, Math.PI * 2); c.stroke(); c.restore();
  }
  const bx = W * 0.44, bw = 22, band = (a, b, h, w) => [P(x + bx, a, h), P(x + bx + bw, a, h), P(x + bx + bw, b, w), P(x + bx, b, w)];
  const bc = o.ruler ? [201, 163, 90] : [233, 223, 198];
  DP.poly(c, [P(x + bx, y, z + H + 0.3), P(x + bx + bw, y, z + H + 0.3), P(x + bx + bw, y + D, z + H + 0.3), P(x + bx, y + D, z + H + 0.3)]); c.fillStyle = `rgb(${bc.map(u => Math.round(u * v)).join(',')})`; c.fill();
  DP.poly(c, [P(x + bx, y + D, z + H), P(x + bx + bw, y + D, z + H), P(x + bx + bw, y + D, z), P(x + bx, y + D, z)]); c.fillStyle = `rgb(${bc.map(u => Math.round(u * 0.72 * v)).join(',')})`; c.fill();
  c.save(); c.strokeStyle = 'rgba(20,18,14,0.5)'; c.lineWidth = 0.8; DP.poly(c, top); c.stroke(); c.restore();
};
// a stack of n landed bundles; land(i) = 0..1 drop progress of piece i (1 = landed); returns the top z
DP.stack = (c, cam, x, y, n, land, o = {}) => {
  let top = 0;
  for (let i = 0; i < n; i++) { const p = land(i); if (p <= 0) break; const dz = (1 - E.out(p)) * 70, dx = (1 - E.out(p)) * 14; DP.bundle(c, cam, x + dx, y, i * 11 + dz, { ruler: (i + 1) % 10 === 0, v: 0.86 + 0.14 * noise1(i * 0.9, 4) }); if (p >= 1) top = (i + 1) * 11; }
  return top;
};
DP.shadow = (c, cam, x, y, h) => { if (h <= 0) return; const P = (a, b) => DP.P(cam, a, b, 0), L = h * 1.5;
  c.save(); c.filter = `blur(${Math.max(2, 10 * cam.Z).toFixed(1)}px)`; c.fillStyle = 'rgba(8,5,3,0.42)';
  DP.poly(c, [P(x + 156, y), P(x + 156 + L, y - L * 0.35), P(x + 156 + L, y + 66 - L * 0.35), P(x + 156, y + 66), P(x, y + 66)]); c.fill(); c.restore(); };
// a reading: a dot on the object, a 1.4 px leader, the category line, then the value on a translucent plate
DP.read = (c, T, t0, ax, ay, x, y, cat, val, o = {}) => {
  if (T < t0) return; const p = E.out(seg(T, t0, t0 + 0.4));
  c.save(); c.globalAlpha = p; c.fillStyle = DP.ink; c.beginPath(); c.arc(ax, ay, 5, 0, Math.PI * 2); c.fill();
  c.strokeStyle = DP.ink2; c.lineWidth = 1.4; c.beginPath(); c.moveTo(ax, ay); c.lineTo(x, y); c.stroke();
  const size = o.size || 96; c.font = font(size, FONT.inter, 300); const vw = c.measureText(val).width; c.font = font(32, FONT.ar, 500); const cw = c.measureText(cat).width;
  const w = Math.max(vw, cw) + 64, h = size + 92, X0 = o.left ? x : x - w, Y0 = y - h;
  c.fillStyle = DP.plate; c.fillRect(X0, Y0, w, h); c.fillStyle = o.col || DP.accent; c.fillRect(o.left ? X0 : X0 + w - 4, Y0, 4, h);
  arText(c, 0, cat, X0 + w - 32, Y0 + 50, { size: 32, wt: 500, color: DP.ink2, align: 'right', mode: 'pop', dur: 0 });
  c.font = font(size, FONT.inter, 300); c.fillStyle = DP.ink; c.textAlign = 'right'; c.direction = 'ltr'; c.fillText(val, X0 + w - 32, Y0 + 56 + size * 0.92);
  c.restore();
};
DP.source = (c, T, t0, str) => { if (T < t0) return; c.save(); c.globalAlpha = 0.62 * E.out(seg(T, t0, t0 + 0.5)); c.font = font(22, FONT.ar, 400); c.fillStyle = DP.ink; c.direction = 'rtl'; c.textAlign = 'right'; c.fillText(str, WID - 70, HEI - 46); c.restore(); };
