// st_radar.js — Radar Sweep Documentary look (Lemo style "dark-documentary"), Canvas 2D with a tiny 3D wireframe projector.
// Black = not yet seen. A scan plane lights what it passes; echoes stay and fade. One warm accent per frame.
'use strict';
const RD = { echo: [179, 219, 255], warm: '#F2C48D', warmC: [242, 196, 141], red: '#FF8C78', t1: '#EEF2F6', t2: '#C4CED8', t3: '#96A2B0' };
STYLES.radar = { tr: 'scan', trd: 0.45, post: (c) => vignette(c, 0.55) };

// camera: {yaw, pitch, dist, f, tx, ty, tz, cx, cy}
RD.proj = (p, cam) => {
  let x = p[0] - (cam.tx || 0), y = p[1] - (cam.ty || 0), z = p[2] - (cam.tz || 0);
  const cy = Math.cos(cam.yaw || 0), sy = Math.sin(cam.yaw || 0);
  [x, z] = [x * cy - z * sy, x * sy + z * cy];
  const cp = Math.cos(cam.pitch || 0), sp = Math.sin(cam.pitch || 0);
  [y, z] = [y * cp - z * sp, y * sp + z * cp];
  z += cam.dist || 10;
  const f = (cam.f || 1100) / Math.max(0.1, z);
  return [(cam.cx ?? WID / 2) + x * f, (cam.cy ?? HEI / 2) - y * f, z];
};
// scan intensity at signed distance d behind the front (d<0 unseen)
RD.I = (d, sc) => {
  if (d < 0) return 0;
  const w = sc.w ?? 0.06, L1 = sc.L1 ?? 0.5, L2 = sc.L2 ?? 6, floor = sc.floor ?? 0.32;
  return Math.min(1.4, 1.2 * Math.exp(-(d * d) / (w * w)) + 0.6 * Math.exp(-d / L1) + (1 - floor) * 0.35 * Math.exp(-d / L2) + floor);
};
// draw 3D polylines lit by scan {S, D:[dx,dy,dz], ...}; col = rgb array; o.warm marks the target
RD.wire = (c, lines, cam, sc, o = {}) => {
  const col = o.col || RD.echo, lw = o.lw || 1.6, step = o.step || 0.08;
  c.save(); c.lineCap = 'round'; c.lineWidth = lw;
  for (const L of lines) {
    for (let i = 0; i < L.length - 1; i++) {
      const a = L[i], b = L[i + 1], len = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), n = Math.max(1, Math.ceil(len / step));
      for (let k = 0; k < n; k++) {
        const u0 = k / n, u1 = (k + 1) / n;
        const p0 = [lerp(a[0], b[0], u0), lerp(a[1], b[1], u0), lerp(a[2], b[2], u0)], p1 = [lerp(a[0], b[0], u1), lerp(a[1], b[1], u1), lerp(a[2], b[2], u1)];
        const m = [(p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2, (p0[2] + p1[2]) / 2];
        const d = sc.S - (m[0] * sc.D[0] + m[1] * sc.D[1] + m[2] * sc.D[2]);
        const I = RD.I(d, sc) * (o.gain ?? 1); if (I <= 0.01) continue;
        const front = Math.exp(-(d * d) / 0.004);
        const q0 = RD.proj(p0, cam), q1 = RD.proj(p1, cam);
        const r = lerp(col[0], 255, front), g = lerp(col[1], 255, front), bl = lerp(col[2], 255, front);
        c.strokeStyle = `rgba(${r | 0},${g | 0},${bl | 0},${Math.min(1, I).toFixed(3)})`;
        c.beginPath(); c.moveTo(q0[0], q0[1]); c.lineTo(q1[0], q1[1]); c.stroke();
      }
    }
  }
  c.restore();
};
// ---- geometry builders (world units ~ metres, y up) ----
RD.G = {
  rect: (x, y, z, w, h, ry = 0) => {   // vertical page at centre x,y,z rotated around y
    const cs = Math.cos(ry), sn = Math.sin(ry), P = (u, v) => [x + u * cs, y + v, z + u * sn];
    return [[P(-w / 2, -h / 2), P(w / 2, -h / 2), P(w / 2, h / 2), P(-w / 2, h / 2), P(-w / 2, -h / 2)]];
  },
  page: (x, y, z, w, h, ry = 0, seed = 1) => {   // a typed document page: border, text lines, a stamp box
    const r = rng(seed), cs = Math.cos(ry), sn = Math.sin(ry), P = (u, v) => [x + u * cs, y + v, z + u * sn];
    const L = RD.G.rect(x, y, z, w, h, ry);
    for (let i = 0; i < 11; i++) { const v = h / 2 - h * 0.12 - i * h * 0.068, ww = w * (0.55 + r() * 0.3); L.push([P(w * 0.38 - ww, v), P(w * 0.38, v)]); }
    const sx = -w * 0.18, sy = -h * 0.32; L.push([P(sx - w * 0.16, sy - h * 0.05), P(sx + w * 0.16, sy - h * 0.05), P(sx + w * 0.16, sy + h * 0.05), P(sx - w * 0.16, sy + h * 0.05), P(sx - w * 0.16, sy - h * 0.05)]);
    return L;
  },
  box: (x, y, z, w, h, d) => {
    const v = (a, b, cc) => [x + a * w / 2, y + b * h, z + cc * d / 2];
    return [[v(-1, 0, -1), v(1, 0, -1), v(1, 0, 1), v(-1, 0, 1), v(-1, 0, -1)], [v(-1, 1, -1), v(1, 1, -1), v(1, 1, 1), v(-1, 1, 1), v(-1, 1, -1)],
      [v(-1, 0, -1), v(-1, 1, -1)], [v(1, 0, -1), v(1, 1, -1)], [v(1, 0, 1), v(1, 1, 1)], [v(-1, 0, 1), v(-1, 1, 1)]];
  },
  tower: (x, z, w, h, floors) => { const L = RD.G.box(x, 0, z, w, h, w); for (let i = 1; i < floors; i++) { const y = h * i / floors; L.push([[x - w / 2, y, z - w / 2], [x + w / 2, y, z - w / 2], [x + w / 2, y, z + w / 2]]); } return L; },
  ring: (x, y, z, r, n = 72, plane = 'xz') => { const L = []; for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2; L.push(plane === 'xz' ? [x + Math.cos(a) * r, y, z + Math.sin(a) * r] : [x + Math.cos(a) * r, y + Math.sin(a) * r, z]); } return [L]; },
  dish: (x, y, z, r) => {   // a listening dish tilted up, with feed arm
    const L = [], tilt = 0.9;
    for (let k = 1; k <= 5; k++) { const rr = r * k / 5, dep = r * 0.35 * (k / 5) ** 2, ring = []; for (let i = 0; i <= 60; i++) { const a = i / 60 * Math.PI * 2, u = Math.cos(a) * rr, v = Math.sin(a) * rr, w = dep; ring.push([x + u, y + v * Math.cos(tilt) + w * Math.sin(tilt), z + v * Math.sin(tilt) - w * Math.cos(tilt)]); } L.push(ring); }
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, rib = []; for (let k = 0; k <= 5; k++) { const rr = r * k / 5, dep = r * 0.35 * (k / 5) ** 2, u = Math.cos(a) * rr, v = Math.sin(a) * rr; rib.push([x + u, y + v * Math.cos(tilt) + dep * Math.sin(tilt), z + v * Math.sin(tilt) - dep * Math.cos(tilt)]); } L.push(rib); }
    const fx = [x, y + r * 0.55 * Math.sin(tilt) - 0, z - r * 0.55 * Math.cos(tilt)];
    L.push([[x, y, z], fx]); L.push([[x, y, z], [x, y - r * 1.1, z], [x - r * 0.5, y - r * 1.6, z], [x + r * 0.5, y - r * 1.6, z], [x, y - r * 1.1, z]]);
    return L;
  },
  cubes: (x, z, s, n = 3) => { let L = []; const pos = [[0, 0, 0], [s * 1.15, 0, s * 0.3], [s * 0.5, s, s * 0.1], [-s * 1.1, 0, s * 0.5]]; for (let i = 0; i < n; i++) L = L.concat(RD.G.box(x + pos[i][0], pos[i][1], z + pos[i][2], s, s, s)); return L; },
  terrain: (x0, x1, z0, z1, seed = 3, levels = 9) => {   // contour lines of a hilly jungle, marched on a grid
    const h = (x, z) => 0.9 * Math.sin(x * 0.55 + seed) * Math.cos(z * 0.43) + 0.6 * Math.sin(x * 1.3 + z * 0.9 + seed * 2) + 0.35 * Math.cos(x * 2.1 - z * 1.7);
    const L = [], N = 70, dx = (x1 - x0) / N, dz = (z1 - z0) / N;
    for (let lv = 0; lv < levels; lv++) {
      const iso = -1.4 + lv * 2.8 / levels;
      for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
        const xa = x0 + i * dx, za = z0 + j * dz, c4 = [[xa, za], [xa + dx, za], [xa + dx, za + dz], [xa, za + dz]], v = c4.map(([a, b]) => h(a, b) - iso), pts = [];
        for (let e = 0; e < 4; e++) { const a = v[e], b = v[(e + 1) % 4]; if ((a < 0) !== (b < 0)) { const u = a / (a - b), p = c4[e], q = c4[(e + 1) % 4]; pts.push([lerp(p[0], q[0], u), (iso + 1.4) * 0.35, lerp(p[1], q[1], u)]); } }
        if (pts.length >= 2) L.push([pts[0], pts[1]]);
      }
    }
    return L;
  },
  cloud: (x, y, z, s) => { const L = []; [[0, 0, 1], [-0.9, -0.15, 0.75], [0.95, -0.1, 0.8], [-0.4, 0.45, 0.7], [0.45, 0.4, 0.75]].forEach(([u, v, r]) => { L.push(...RD.G.ring(x + u * s, y + v * s, z, r * s, 48, 'xy')); L.push(...RD.G.ring(x + u * s, y + v * s, z, r * s, 48, 'xz')); }); return L; },
  plane: (x, y, z, s) => [[[x - 2 * s, y, z], [x + 2 * s, y, z]], [[x + 0.3 * s, y, z - 2.2 * s], [x - 0.2 * s, y, z], [x + 0.3 * s, y, z + 2.2 * s]], [[x - 1.8 * s, y, z - 0.7 * s], [x - 1.6 * s, y, z], [x - 1.8 * s, y, z + 0.7 * s]], [[x - 1.6 * s, y, z], [x - 1.85 * s, y + 0.6 * s, z]]],
};
// flat 2D echo helpers
RD.rings = (c, x, y, r0, n, gap, a = 0.35, warm) => { c.save(); for (let i = 0; i < n; i++) { c.strokeStyle = warm && i === 0 ? RD.warm : `rgba(179,219,255,${a * (1 - i / n * 0.7)})`; c.lineWidth = 1.2; c.beginPath(); c.arc(x, y, r0 + i * gap, 0, 7); c.stroke(); } c.restore(); };
RD.grid = (c, a = 0.06) => { c.save(); c.strokeStyle = `rgba(179,219,255,${a})`; c.lineWidth = 1; for (let x = 0; x <= WID; x += 120) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, HEI); c.stroke(); } for (let y = 0; y <= HEI; y += 120) { c.beginPath(); c.moveTo(0, y); c.lineTo(WID, y); c.stroke(); } c.restore(); };
// radial ping from (x,y) starting at t0
RD.ping = (c, T, t0, x, y, maxR = 1200, dur = 1.4, col = RD.echo) => {
  if (T < t0) return; const p = seg(T, t0, t0 + dur); if (p >= 1) return;
  for (let k = 0; k < 3; k++) { const q = p - k * 0.08; if (q <= 0) continue; c.save(); c.strokeStyle = `rgba(${col[0]},${col[1]},${col[2]},${(1 - q) * (k ? 0.35 : 0.9)})`; c.lineWidth = k ? 1 : 2.2; c.beginPath(); c.arc(x, y, E.out(q) * maxR, 0, 7); c.stroke(); c.restore(); }
};
// an instrument trace written left -> right by the scan, from t0 over dur
RD.trace = (c, T, t0, dur, x0, y0, w, fn, o = {}) => {
  if (T < t0) return 0; const k = E.io(seg(T, t0, t0 + dur)), n = 240;
  c.save(); c.strokeStyle = o.col || 'rgba(179,219,255,0.95)'; c.lineWidth = o.lw || 2; c.beginPath();
  for (let i = 0; i <= n * k; i++) { const u = i / n, X = x0 + u * w, Y = y0 - fn(u); i ? c.lineTo(X, Y) : c.moveTo(X, Y); }
  c.stroke();
  const ux = x0 + w * k; c.fillStyle = '#fff'; c.beginPath(); c.arc(ux, y0 - fn(k), 3.5, 0, 7); c.fill();
  c.restore(); return k;
};
// thin readout label with leader line (mono, written by scan)
RD.read = (c, T, t0, str, x, y, o = {}) => mono(c, str, x, y, { size: 17, color: RD.t3, track: 2, T, t0, ...o });
// Arabic reading in the radar voice: thin, written by the scan bar
RD.ar = (c, T, str, times, x, y, o = {}) => arText(c, T, str, x, y, { size: 58, wt: 200, color: RD.t1, mode: 'scan', dur: 0.3, align: 'right', times, ...o });
RD.dot = (c, x, y, r = 5, col = RD.warm) => { c.save(); c.fillStyle = col; c.shadowColor = col; c.shadowBlur = 16; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.restore(); };
RD.leader = (c, T, t0, x1, y1, x2, y2, col = 'rgba(196,206,216,0.8)') => { if (T < t0) return; const k = E.out(seg(T, t0, t0 + 0.25)); c.save(); c.strokeStyle = col; c.lineWidth = 1; c.beginPath(); c.moveTo(x1, y1); c.lineTo(lerp(x1, x2, k), lerp(y1, y2, k)); c.stroke(); c.restore(); };
// stars that never flicker (seeded, >= 1.5 px)
RD.stars = (c, seed = 9, n = 260, a = 0.5) => { const r = rng(seed); c.save(); for (let i = 0; i < n; i++) { const x = r() * WID, y = r() * HEI * 0.6, s = 1.5 + r() * 1.2; c.fillStyle = `rgba(220,232,255,${(0.25 + r() * 0.75) * a})`; c.fillRect(x, y, s, s); } c.restore(); };
