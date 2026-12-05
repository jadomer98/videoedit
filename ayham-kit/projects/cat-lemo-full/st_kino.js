// st_kino.js — Constructivist Montage (Lemo style "kino-montage"), Canvas 2D. Used by cat p7 (K1–K4).
// Evidence recut: every picture is a REAL photograph converted to one two-tone print (ink #141210 → paper #EDE4D0, p7/prep.py), red #D52B1E
// is the only colour and is laid on top as printed bands / wedges / blocks. Four elements only: bands along the −18° axis, windows
// (parallelograms holding the photographs), type blocks, and one paper-fibre texture over everything. Things SLAM in along the axis
// (0.08–0.2 s, ease-out, hard stop, shake exp(−14·Δt)) — every slam starts on its CapCut word. Grounds alternate paper / ink / red per cut.
'use strict';
const KM = { red: '#D52B1E', ink: '#141210', paper: '#EDE4D0', ang: -18 * Math.PI / 180 };
STYLES.kino = { tr: 'cut', post: (c, T) => { KM.fibre(c); grain(c, T, 0.045); } };
KM.fibreCanvas = null;
KM.fibre = (c) => {   // fixed seeded paper fibre, multiplied at α .5 (the print's paper is the same on every frame)
  if (!KM.fibreCanvas) {
    const k = mkCanvas(), g = k.getContext('2d'), r = rng(1917); g.fillStyle = '#fff'; g.fillRect(0, 0, WID, HEI);
    for (let i = 0; i < 900; i++) { const x = r() * WID, y = r() * HEI, R = 40 + r() * 200, gr = g.createRadialGradient(x, y, 0, x, y, R);
      gr.addColorStop(0, `rgba(150,130,100,${(0.05 + r() * 0.07).toFixed(3)})`); gr.addColorStop(1, 'rgba(150,130,100,0)'); g.fillStyle = gr; g.fillRect(x - R, y - R, 2 * R, 2 * R); }
    g.lineCap = 'round';
    for (let i = 0; i < 2200; i++) { const x = r() * WID, y = r() * HEI, a = r() * Math.PI, L = 8 + r() * 40; g.strokeStyle = `rgba(90,75,55,${(0.08 + r() * 0.14).toFixed(3)})`; g.lineWidth = 0.5 + r() * 0.8;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * L, y + Math.sin(a) * L); g.stroke(); }
    KM.fibreCanvas = k;
  }
  c.save(); c.globalCompositeOperation = 'multiply'; c.globalAlpha = 0.5; c.drawImage(KM.fibreCanvas, 0, 0); c.restore();
};
KM.ground = (c, col) => { c.fillStyle = col; c.fillRect(0, 0, WID, HEI); };
// slam progress: 0 before `at`, eased 0→1 over d s, then a decaying shake (px) for the whole frame
KM.slam = (T, at, d = 0.14) => E.out(seg(T, at, at + d));
KM.shake = (T, hits, amp = 10) => {   // sum of decaying shakes after each hit time (frame shake of the medium)
  let dx = 0, dy = 0; hits.forEach((h, i) => { const dt = T - h - 0.12; if (dt > 0 && dt < 0.6) { const e = Math.exp(-14 * dt) * amp; dx += e * Math.sin(dt * 70 + i); dy += e * Math.cos(dt * 55 + i * 2); } });
  return [dx, dy];
};
// a band along angle ang through (x, y), length L, width w; it grows from one end (dir +1 from the left end, −1 from the right) by p
KM.band = (c, x, y, L, w, p, col, o = {}) => {
  if (p <= 0) return; const ang = o.ang ?? KM.ang, dir = o.dir || 1;
  c.save(); c.translate(x, y); c.rotate(ang); c.fillStyle = col;
  if (dir > 0) c.fillRect(-L / 2, -w / 2, L * p, w); else c.fillRect(L / 2 - L * p, -w / 2, L * p, w);
  c.restore();
};
// a wedge (triangle) growing from its apex a toward the base b1–b2 by p
KM.wedge = (c, a, b1, b2, p, col) => {
  if (p <= 0) return; c.save(); c.fillStyle = col; c.beginPath(); c.moveTo(a[0], a[1]);
  c.lineTo(lerp(a[0], b1[0], p), lerp(a[1], b1[1], p)); c.lineTo(lerp(a[0], b2[0], p), lerp(a[1], b2[1], p)); c.closePath(); c.fill(); c.restore();
};
// a window: parallelogram (centre cx,cy; w × h; skew = horizontal shear of the top edge) holding a photograph, cover-fitted,
// slow push z (1 → 1.06 over the shot), focus fx/fy (0..1 of the picture). Ink frame 6 px. o.slide: [dx, dy] offset (for slams)
KM.win = (c, im, cx, cy, w, h, o = {}) => {
  if (!im || !im.naturalWidth) return; const sk = o.skew ?? -0.32 * h, z = o.z || 1, fx = o.fx ?? 0.5, fy = o.fy ?? 0.5, [sx, sy] = o.slide || [0, 0];
  c.save(); c.translate(cx + sx, cy + sy);
  const path = () => { c.beginPath(); c.moveTo(-w / 2 - sk / 2, -h / 2); c.lineTo(w / 2 - sk / 2, -h / 2); c.lineTo(w / 2 + sk / 2, h / 2); c.lineTo(-w / 2 + sk / 2, h / 2); c.closePath(); };
  if (o.shadow !== false) { c.save(); path(); c.shadowColor = 'rgba(0,0,0,0.45)'; c.shadowBlur = 30; c.shadowOffsetY = 14; c.fillStyle = KM.ink; c.fill(); c.restore(); }
  c.save(); path(); c.clip();
  const bw = w + Math.abs(sk), s = Math.max(bw / im.naturalWidth, h / im.naturalHeight) * z, iw = im.naturalWidth * s, ih = im.naturalHeight * s;
  c.drawImage(im, -bw / 2 - (iw - bw) * fx, -h / 2 - (ih - h) * fy, iw, ih);
  if (o.flash) { c.fillStyle = `rgba(237,228,208,${o.flash.toFixed(3)})`; c.fillRect(-bw, -h, bw * 2, h * 2); }
  c.restore(); path(); c.strokeStyle = o.frame || KM.ink; c.lineWidth = o.lw || 6; c.stroke(); c.restore();
};
// a type block: solid plate along the axis, Arabic words slammed in one by one (each on ITS word time); o: size bg fg ang align
KM.block = (c, T, words, times, x, y, o = {}) => {
  if (T < times[0]) return; const size = o.size || 96, ang = o.ang ?? KM.ang, txt = words.join(' ');
  const L = arLayout(c, txt, 0, { size, wt: 900, gap: 0.3 }), pad = size * 0.38, k = KM.slam(T, times[0], 0.12), from = (o.from ?? 1) * 900 * (1 - k);
  c.save(); c.translate(x + Math.cos(ang) * from, y + Math.sin(ang) * from); c.rotate(ang);
  let shownLeft = L.right; L.items.forEach((it, i) => { if (T >= times[Math.min(i, times.length - 1)]) shownLeft = it.cx - it.width / 2; });
  const al = o.align || 'center', ox = al === 'right' ? -L.right : al === 'left' ? -L.left : 0;
  c.fillStyle = o.bg || KM.red; c.fillRect(ox + shownLeft - pad, -size * 0.95, L.right - shownLeft + pad * 2, size * 1.42);
  arText(c, T, txt, ox, size * 0.28, { size, wt: 900, gap: 0.3, color: o.fg || KM.paper, align: 'center', times, mode: 'stamp', dur: 0.1 });
  c.restore();
};
// Latin label on a small ink tab (source lines, archive captions)
KM.tab = (c, str, x, y, o = {}) => {
  const size = o.size || 18; c.save(); c.font = font(size, FONT.mono, 600); const w = c.measureText(str).width + 24;
  c.fillStyle = o.bg || KM.ink; c.fillRect(o.align === 'right' ? x - w : x, y - size - 6, w, size + 14);
  c.fillStyle = o.fg || KM.paper; c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.direction = 'ltr'; c.fillText(str, (o.align === 'right' ? x - w : x) + 12, y + 2); c.restore();
};
// a number that slams in as ONE group on its word, with its unit (Arabic) in the same block; huge digits in Inter black
KM.number = (c, T, num, unit, at, x, y, o = {}) => {
  if (T < at) return; const k = KM.slam(T, at, 0.12), size = o.size || 230, ang = o.ang ?? KM.ang, from = (o.from ?? -1) * 1100 * (1 - k);
  c.save(); c.translate(x + Math.cos(ang) * from, y + Math.sin(ang) * from); c.rotate(ang);
  c.font = font(size, FONT.inter, 600); const nw = c.measureText(num).width; c.font = font(size * 0.34, FONT.ar, 800); const uw = c.measureText(unit).width;
  const W2 = nw + uw + size * 0.25, x0 = -W2 / 2;
  if (o.bg) { c.fillStyle = o.bg; c.fillRect(x0 - size * 0.18, -size * 0.86, W2 + size * 0.36, size * 1.06); }
  c.fillStyle = o.fg || KM.red; c.font = font(size, FONT.inter, 600); c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.direction = 'ltr'; c.fillText(num, x0, 0);
  c.fillStyle = o.ufg || o.fg || KM.ink; c.font = font(size * 0.34, FONT.ar, 800); c.direction = 'rtl'; c.textAlign = 'right'; c.fillText(unit, x0 + W2, -size * 0.06);
  c.restore();
};
// a counter (graphic: only the END value is a fact) running from a (word) to its value by b, then holding
KM.count = (T, a, b, val) => Math.round(val * E.out(seg(T, a, b)));
// red wipe: a 260 px red band at 72° sweeps the frame from p 0 → 1 (used between grounds)
KM.wipe = (c, p) => { if (p <= 0 || p >= 1) return; const x = lerp(-400, WID + 400, E.io(p)); c.save(); c.translate(x, HEI / 2); c.rotate((72 - 90) * Math.PI / 180); c.fillStyle = KM.red; c.fillRect(-130, -HEI, 260, HEI * 2); c.restore(); };
