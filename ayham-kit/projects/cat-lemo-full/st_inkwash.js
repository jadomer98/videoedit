// st_inkwash.js — Chinese Ink Wash (Lemo style "ink-wash"), Canvas 2D.
// Black ink on warm rice paper in five tones (焦 .96 · 浓 .82 · 重 .60 · 淡 .34 · 清 .16) multiplied onto the paper, plus ONE vermilion
// accent. Forms are loaded brushstrokes (centreline × pressure × bristles whose ink load drops and breaks on long-scale noise), wet washes
// that bleed with a darker tide-line, dry fast strokes (flying white). 60–80 % empty paper. Things are painted into existence (strokes
// appear in drawing order, each starting on its word); the camera pans the handscroll right → left. Figures/objects step on twos.
'use strict';
const IW = { paper: '#F2ECDE', ink: '20,18,16', verm: '#B02E22', tone: { jiao: 0.96, nong: 0.82, zhong: 0.6, dan: 0.34, qing: 0.16 } };
STYLES.inkwash = { tr: 'cut', post: (c, T) => { vignette(c, 0.28, '60,45,25'); grain(c, T, 0.03); } };
IW.paperCanvas = null;
IW.paperTex = () => {   // procedural rice paper, wider than the frame (the scroll pans over it): mottling, long fibres, pulp flecks
  if (IW.paperCanvas) return IW.paperCanvas;
  const w = WID * 2, h = HEI, k = mkCanvas(w, h), g = k.getContext('2d'), r = rng(808);
  g.fillStyle = IW.paper; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) { const x = r() * w, y = r() * h, R = 60 + r() * 260, gr = g.createRadialGradient(x, y, 0, x, y, R);
    gr.addColorStop(0, `rgba(${r() < 0.5 ? '120,100,70' : '255,250,238'},${(0.03 + r() * 0.04).toFixed(3)})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - R, y - R, R * 2, R * 2); }
  g.lineCap = 'round';
  for (let i = 0; i < 1400; i++) { const x = r() * w, y = r() * h, a = r() * Math.PI, L = 20 + r() * 90; g.strokeStyle = `rgba(110,92,64,${(0.05 + r() * 0.08).toFixed(3)})`; g.lineWidth = 0.6 + r() * 0.7;
    g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * L * 0.5 + (r() - 0.5) * 12, y + Math.sin(a) * L * 0.5 + (r() - 0.5) * 12, x + Math.cos(a) * L, y + Math.sin(a) * L); g.stroke(); }
  for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(90,72,48,${(0.06 + r() * 0.16).toFixed(3)})`; g.fillRect(r() * w, r() * h, 1 + r() * 1.6, 1 + r() * 1.6); }
  return (IW.paperCanvas = k);
};
IW.paperDraw = (c, panX) => { const k = IW.paperTex(), W2 = WID * 2, x = -(((panX % W2) + W2) % W2); c.drawImage(k, x, 0); c.drawImage(k, x + W2, 0); };
// a loaded brushstroke along pts [[x,y],...]; o: w (max width), tone (0..1 ink density), dry (0 wet .. 1 flying white), seed, p (0..1 painted)
IW.stroke = (c, pts, o = {}) => {
  const p = o.p ?? 1; if (p <= 0 || pts.length < 2) return;
  const seed = o.seed || 1, nb = o.bristles || 26, w = o.w || 18, tone = o.tone ?? IW.tone.nong, dry = o.dry ?? 0.2, r = rng(seed);
  const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const tot = L[L.length - 1], N = Math.max(12, Math.ceil(tot / 6)), at = (s) => { let i = 1; while (i < L.length - 1 && L[i] < s) i++; const u = (s - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]);
    return [lerp(pts[i - 1][0], pts[i][0], u), lerp(pts[i - 1][1], pts[i][1], u), Math.atan2(pts[i][1] - pts[i - 1][1], pts[i][0] - pts[i - 1][0])]; };
  const S = []; for (let j = 0; j <= N; j++) S.push(at(tot * j / N));
  const upto = Math.floor(N * p);
  c.save(); c.lineCap = 'round'; c.globalCompositeOperation = 'multiply';
  for (let b = 0; b < nb; b++) {
    const off = (b / (nb - 1) - 0.5) * 2, load0 = 0.75 + r() * 0.25 - Math.abs(off) * 0.25, side = o.loaded ? (off < 0 ? 1.15 : 0.7) : 1, bw = w / nb * 1.9 * (0.6 + r() * 0.8);
    let prev = null;
    for (let j = 0; j <= upto; j++) {
      const u = j / N, press = Math.sin(Math.PI * clamp(u * 1.15 + 0.04)) ** 0.6 * (o.taper === false ? 1 : 1), [x, y, a] = S[j];
      const load = load0 * (1 - dry * u * 0.9), brk = noise1(u * (6 + 10 * dry) + b * 3.1, seed + b) < dry * 0.75 * (0.4 + u);
      const ox = -Math.sin(a) * off * w * 0.5 * press, oy = Math.cos(a) * off * w * 0.5 * press, q = [x + ox, y + oy];
      if (prev && !brk) { c.strokeStyle = `rgba(${IW.ink},${clamp(tone * load * side).toFixed(3)})`; c.lineWidth = bw * (0.5 + press * 0.7); c.beginPath(); c.moveTo(prev[0], prev[1]); c.lineTo(q[0], q[1]); c.stroke(); }
      prev = q;
    }
  }
  c.restore();
};
// a wet wash: a soft mass (jittered blobs) that blooms out to radius by p, with edge pigment (tide-line); multiplied onto the paper
IW.wash = (c, x, y, rx, ry, o = {}) => {
  const p = o.p ?? 1; if (p <= 0) return; const tone = o.tone ?? IW.tone.dan, r = rng(o.seed || 3), n = o.n || 14, k = E.out(p);
  c.save(); c.globalCompositeOperation = 'multiply';
  for (let i = 0; i < n; i++) { const a = r() * Math.PI * 2, d = Math.sqrt(r()) * 0.7, bx = x + Math.cos(a) * rx * d * k, by = y + Math.sin(a) * ry * d * k, R = (0.35 + r() * 0.45) * Math.max(rx, ry) * k;
    const g = c.createRadialGradient(bx, by, R * 0.1, bx, by, R); g.addColorStop(0, `rgba(${IW.ink},${(tone * 0.17).toFixed(3)})`); g.addColorStop(0.8, `rgba(${IW.ink},${(tone * 0.12).toFixed(3)})`);
    g.addColorStop(0.93, `rgba(${IW.ink},${(tone * 0.24).toFixed(3)})`); g.addColorStop(1, `rgba(${IW.ink},0)`); c.fillStyle = g;
    c.save(); c.translate(bx, by); c.scale(1, ry / Math.max(rx, ry) * 1.2 + 0.2); c.beginPath(); c.arc(0, 0, R, 0, Math.PI * 2); c.restore(); c.fill(); }
  c.restore();
};
// far mountains dissolving downward into mist: a ridge line + a graded body (qing/dan)
IW.ridge = (c, x0, x1, base, amp, o = {}) => {
  const r = rng(o.seed || 9), tone = o.tone ?? IW.tone.qing, pts = []; for (let x = x0; x <= x1; x += 24) pts.push([x, base - amp * (0.4 + 0.6 * noise1(x / (o.scale || 420), o.seed || 9)) - r() * 6]);
  c.save(); c.globalCompositeOperation = 'multiply'; const g = c.createLinearGradient(0, base - amp, 0, base + (o.mist || 120));
  g.addColorStop(0, `rgba(${IW.ink},${tone})`); g.addColorStop(0.6, `rgba(${IW.ink},${(tone * 0.5).toFixed(3)})`); g.addColorStop(1, `rgba(${IW.ink},0)`); c.fillStyle = g;
  c.beginPath(); c.moveTo(x0, base + (o.mist || 120)); pts.forEach(q => c.lineTo(q[0], q[1])); c.lineTo(x1, base + (o.mist || 120)); c.closePath(); c.fill(); c.restore();
  IW.stroke(c, pts, { w: 5, tone: Math.min(0.9, tone * 2.6), dry: 0.55, seed: (o.seed || 9) + 1, bristles: 10, p: o.p ?? 1 });
};
// rain: fast dry streaks (deterministic per frame on twos), inside a band; density 0..1
IW.rain = (c, T, x0, x1, y0, y1, dens = 1, o = {}) => {
  const f = Math.floor(T * 12), r = rng(1000 + f), n = Math.round(160 * dens);
  c.save(); c.globalCompositeOperation = 'multiply'; c.lineCap = 'round';
  for (let i = 0; i < n; i++) { const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0), L = 30 + r() * 60; c.strokeStyle = `rgba(${IW.ink},${(0.08 + r() * 0.16).toFixed(3)})`; c.lineWidth = 1 + r() * 1.3;
    c.beginPath(); c.moveTo(x, y); c.lineTo(x - L * (o.slant ?? 0.25), y + L); c.stroke(); }
  c.restore();
};
// calligraphic keyword in ink (Amiri), each word on its spoken word; develops like ink soaking in
IW.word = (c, T, words, times, x, y, o = {}) => arText(c, T, words.join(' '), x, y, { size: o.size || 120, fam: FONT.serif, wt: 700, color: o.color || 'rgba(20,18,16,0.92)', align: o.align || 'right', times, mode: 'develop', dur: 0.35 });
// the ink bloom transition (noisy radial mask with a dark tide-line): draws `next` inside the bloom
IW.bloom = (c, T, t0, d, cx, cy, next) => {
  const p = E.io(seg(T, t0, t0 + d)); if (p <= 0) return; const R = p * Math.hypot(WID, HEI) * 0.62;
  c.save(); c.beginPath(); for (let i = 0; i <= 64; i++) { const a = i / 64 * Math.PI * 2, rr = R * (0.9 + 0.12 * noise1(i * 0.7, 77)); const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr; i ? c.lineTo(x, y) : c.moveTo(x, y); }
  c.closePath(); c.save(); c.clip(); next(c); c.restore(); if (p < 1) { c.strokeStyle = `rgba(${IW.ink},0.35)`; c.lineWidth = 6; c.stroke(); } c.restore();
};
