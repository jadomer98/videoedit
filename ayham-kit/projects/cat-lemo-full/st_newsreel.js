// st_newsreel.js — "1920s/50s Newsreel" (Lemo style "newsreel"), Canvas 2D, straight-reportage variant (no jokes).
// Real public-domain archive in a projected 1.37:1 gate (1480×1080, r 26, black outside). Picture layer = archive + code-drawn
// packaging (deco card, map, grid), one warm-silver grade, gate weave, flicker, 9-frame scratches, dust. Type layer (place cards,
// labels) stays sharp and steady. Transitions are the newsreel's own, each used once: iris, diagonal wipe, venetian blinds, freeze.
'use strict';
const NR = { gx: 220, gy: 0, gw: 1480, gh: 1080, r: 26, cream: '#f3eee4', cream2: '#d6cfc0', plate: 'rgba(12,11,10,0.86)' };
FONT.kufi = "'ReemKufi'";
const NRBUF = mkCanvas(), NRX = NRBUF.getContext('2d');
STYLES.newsreel = { tr: 'cut', post: (c, T) => grain(c, T, 0.075) };
NR.gate = (c) => roundRect(c, NR.gx, NR.gy, NR.gw, NR.gh, NR.r);
// one frame: paint(pc, T) draws the picture layer (gate coords); then the projection look; then type(c, T) sharp on top
NR.frame = (c, T, paint, type, o = {}) => {
  const f = Math.round(T * FPS), r = rng(f * 31 + 7);
  resetCtx(NRX); NRX.fillStyle = '#121110'; NRX.fillRect(0, 0, WID, HEI); paint(NRX, T); resetCtx(NRX);
  c.fillStyle = '#000'; c.fillRect(0, 0, WID, HEI);
  const frz = o.freeze != null && T >= o.freeze;   // a freeze stops the weave too
  const wx = frz ? 0 : (noise1(T * 3.1, 4) - 0.5) * 3.2, wy = frz ? 0 : (noise1(T * 2.7, 9) - 0.5) * 4.4;
  const jolt = o.jolt != null && T >= o.jolt ? Math.exp(-(T - o.jolt) * 9) * Math.sin((T - o.jolt) * 60) * 16 : 0;
  c.save(); NR.gate(c); c.clip();
  c.filter = 'grayscale(1) contrast(1.16) brightness(1.02)'; c.drawImage(NRBUF, wx, wy + jolt); c.filter = 'none';
  c.globalCompositeOperation = 'multiply'; c.fillStyle = '#efe7d6'; c.fillRect(0, 0, WID, HEI);
  c.globalCompositeOperation = 'screen'; c.fillStyle = '#17140f'; c.fillRect(0, 0, WID, HEI);
  c.globalCompositeOperation = 'source-over';
  const fl = (r() - 0.5) * 0.07 + 0.025 * Math.sin(T * Math.PI * 6);
  c.fillStyle = fl > 0 ? `rgba(255,250,240,${fl.toFixed(3)})` : `rgba(0,0,0,${(-fl).toFixed(3)})`; c.fillRect(0, 0, WID, HEI);
  const g = c.createRadialGradient(960, 540, HEI * 0.42, 960, 540, HEI * 0.95); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.6)'); c.fillStyle = g; c.fillRect(0, 0, WID, HEI);
  const rs = rng(Math.floor(f / 9) * 17 + 3), ns = Math.floor(rs() * 4);
  for (let i = 0; i < ns; i++) { const x = NR.gx + rs() * NR.gw; c.fillStyle = `rgba(235,230,220,${(0.08 + rs() * 0.16).toFixed(3)})`; c.fillRect(x + (r() - 0.5) * 2, 0, 1 + rs() * 1.2, HEI); }
  const nd = Math.floor(r() * 5);
  for (let i = 0; i < nd; i++) { c.fillStyle = r() < 0.5 ? 'rgba(10,9,8,0.8)' : 'rgba(240,235,225,0.7)'; c.beginPath(); c.ellipse(NR.gx + r() * NR.gw, r() * HEI, 1 + r() * 3, 1 + r() * 2.2, r() * 3, 0, Math.PI * 2); c.fill(); }
  c.restore();
  if (type) { resetCtx(c); c.save(); NR.gate(c); c.clip(); type(c, T); c.restore(); }
};
// a still in the gate (or in a cell): cover, a purposeful move; returns image (u,v) → screen
NR.photo = (pc, im, T, t0, t1, o = {}) => {
  const x = o.x ?? NR.gx, y = o.y ?? NR.gy, w = o.w ?? NR.gw, h = o.h ?? NR.gh;
  const p = (o.ease || E.sine)(seg(T, t0, t1)), z = lerp(o.z0 ?? 1.02, o.z1 ?? 1.08, p);
  const k = Math.max(w / im.width, h / im.height) * z, iw = im.width * k, ih = im.height * k;
  const fx = lerp(o.fx0 ?? 0.5, o.fx1 ?? o.fx0 ?? 0.5, p), fy = lerp(o.fy0 ?? 0.5, o.fy1 ?? o.fy0 ?? 0.5, p);
  const ox = x + w / 2 - iw * fx, oy = y + h / 2 - ih * fy;
  pc.save(); pc.beginPath(); pc.rect(x, y, w, h); pc.clip(); pc.filter = o.filter || 'grayscale(1) contrast(1.18)'; pc.drawImage(im, ox, oy, iw, ih); pc.restore();
  return (u, v) => [ox + u * iw, oy + v * ih];
};
// place card: top RIGHT of the gate (Arabic reads from the right), pulled out right→left in 0.22 s, fades 0.15 s before it leaves
NR.place = (c, T, t0, t1, line, sub, o = {}) => {
  if (T < t0 || T >= t1) return;
  const p = E.out(seg(T, t0, t0 + 0.22)), out = 1 - seg(T, t1 - 0.15, t1);
  c.save(); c.font = font(36, FONT.ar, 600); let w = c.measureText(line).width;
  if (sub) { c.font = font(25, FONT.ar, 400); w = Math.max(w, c.measureText(sub).width); }
  w += 76; const x1 = o.x1 ?? NR.gx + NR.gw - 48, x0 = x1 - w, y = o.y ?? 56, h = sub ? 112 : 74;
  c.globalAlpha = out; c.beginPath(); c.rect(x1 - w * p, y - 2, w * p + 2, h + 4); c.clip();
  c.fillStyle = NR.plate; c.fillRect(x0, y, w, h); c.strokeStyle = NR.cream; c.lineWidth = 2; c.strokeRect(x0 + 7, y + 7, w - 14, h - 14);
  arText(c, 0, line, x1 - 36, y + 50, { size: 36, wt: 600, color: NR.cream, align: 'right', mode: 'pop', dur: 0 });
  if (sub) arText(c, 0, sub, x1 - 36, y + 92, { size: 25, wt: 400, color: NR.cream2, align: 'right', mode: 'pop', dur: 0 });
  c.restore();
};
// silver Art-Deco lettering (gradient with a hard metal break at the middle, black outline)
NR.silver = (c, size) => { const g = c.createLinearGradient(0, -size * 0.95, 0, size * 0.2); g.addColorStop(0, '#ffffff'); g.addColorStop(0.5, '#d9d4ca'); g.addColorStop(0.5, '#9e978a'); g.addColorStop(1, '#efebe2'); return g; };
// the item title card: black, a double Deco frame drawn in 0.35 s with quarter-fan corners, slow push
NR.deco = (pc, T, t0, title, sub, subT) => {
  pc.fillStyle = '#0b0a09'; pc.fillRect(0, 0, WID, HEI);
  const p = E.out(seg(T, t0, t0 + 0.35)), z = lerp(1, 1.045, seg(T, t0, t0 + 3));
  withCam(pc, 960, 540, z, () => {
    const rectP = (x, y, w, h, q) => { const L = 2 * (w + h), d = L * q, pts = [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]]; pc.beginPath(); pc.moveTo(x, y); let acc = 0;
      for (let i = 1; i < 5; i++) { const [ax, ay] = pts[i - 1], [bx, by] = pts[i], sl = Math.hypot(bx - ax, by - ay); if (acc + sl >= d) { const u = (d - acc) / sl; pc.lineTo(ax + (bx - ax) * u, ay + (by - ay) * u); break; } pc.lineTo(bx, by); acc += sl; } pc.stroke(); };
    pc.strokeStyle = '#e8e2d4'; pc.lineWidth = 4; rectP(330, 190, 1260, 700, p); pc.lineWidth = 1.5; rectP(352, 212, 1216, 656, p);
    [[352, 212, 0], [1568, 212, 1], [1568, 868, 2], [352, 868, 3]].forEach(([x, y, k]) => {   // quarter fans in the corners
      const a0 = k * Math.PI / 2; pc.save(); pc.translate(x, y); pc.rotate(a0); pc.globalAlpha = p; pc.strokeStyle = '#d9d4ca'; pc.lineWidth = 1.5;
      for (let r = 26; r <= 86; r += 20) { pc.beginPath(); pc.arc(0, 0, r, 0, Math.PI / 2); pc.stroke(); }
      for (let i = 0; i <= 6; i++) { const a = i / 6 * Math.PI / 2; pc.beginPath(); pc.moveTo(Math.cos(a) * 26, Math.sin(a) * 26); pc.lineTo(Math.cos(a) * 86, Math.sin(a) * 86); pc.stroke(); }
      pc.restore(); });
    if (T >= t0 + 0.2) {
      const s = 112; pc.save(); pc.globalAlpha = E.out(seg(T, t0 + 0.2, t0 + 0.5));
      arText(pc, T, title, 960, 560, { size: s, fam: FONT.kufi, wt: 700, color: NR.silver(pc, s), stroke: '#000', sw: 12, align: 'center', times: t0 + 0.2, mode: 'pop', dur: 0.3 }); pc.restore();
    }
    if (sub && T >= subT) arText(pc, T, sub, 960, 700, { size: 44, fam: FONT.ar, wt: 500, color: '#d6cfc0', align: 'center', times: subT, mode: 'rise', dur: 0.3 });
  });
};
// the map: Natural Earth lower 48 (Albers), cream outline on dark print; pulses spread city by city (no data claimed: no numbers)
NR.map = (pc, T, t0, t1, o = {}) => {
  pc.fillStyle = '#26241f'; pc.fillRect(0, 0, WID, HEI);
  const r0 = rng(5); pc.save(); pc.globalAlpha = 0.18; pc.strokeStyle = '#8a857a'; pc.lineWidth = 1;
  for (let x = NR.gx + 40; x < NR.gx + NR.gw; x += 92) { pc.beginPath(); pc.moveTo(x, 0); pc.lineTo(x + 30, HEI); pc.stroke(); }
  for (let y = 40; y < HEI; y += 92) { pc.beginPath(); pc.moveTo(NR.gx, y); pc.lineTo(NR.gx + NR.gw, y + 14); pc.stroke(); } pc.restore();
  const W0 = 1180, x0 = 960 - W0 / 2, y0 = 560 - W0 * USA48_H / 2, z = lerp(1, 1.1, E.sine(seg(T, t0, t1)));
  withCam(pc, 960, 545, z, () => {
    pc.save(); pc.shadowColor = 'rgba(0,0,0,0.6)'; pc.shadowBlur = 24; pc.shadowOffsetY = 10;
    USA48.forEach(P => { pc.beginPath(); P.forEach(([x, y], i) => i ? pc.lineTo(x0 + x * W0, y0 + y * W0) : pc.moveTo(x0 + x * W0, y0 + y * W0)); pc.closePath(); pc.fillStyle = '#8c867a'; pc.fill(); });
    pc.restore();
    USA48.forEach(P => { pc.beginPath(); P.forEach(([x, y], i) => i ? pc.lineTo(x0 + x * W0, y0 + y * W0) : pc.moveTo(x0 + x * W0, y0 + y * W0)); pc.closePath(); pc.strokeStyle = 'rgba(236,230,218,0.85)'; pc.lineWidth = 1.5; pc.stroke(); });
    const order = USA_CITIES.map((c, i) => i);   // the spread starts in the north-east (Framingham, Massachusetts) and runs west
    order.forEach((i, n) => {
      const t = o.p0 + n * o.step; if (T < t) return; const [u, v] = USA_CITIES[i], X = x0 + u * W0, Y = y0 + v * W0, q = seg(T, t, t + 0.7);
      pc.save(); pc.fillStyle = '#141210'; pc.beginPath(); pc.arc(X, Y, 9 + 5 * E.out(seg(T, t, t + 0.25)), 0, Math.PI * 2); pc.fill();
      pc.strokeStyle = `rgba(245,240,228,${(1 - q).toFixed(3)})`; pc.lineWidth = 3; pc.beginPath(); pc.arc(X, Y, 12 + 46 * E.out(q), 0, Math.PI * 2); pc.stroke(); pc.restore();
    });
  });
};
// hand-drawn grease-pencil loop (warm white), drawn in 0.5 s
NR.pencil = (c, T, t0, x, y, rx, ry, o = {}) => {
  if (T < t0) return; const p = E.out(seg(T, t0, t0 + 0.5)), N = 64, a0 = -2.2;
  c.save(); c.strokeStyle = o.col || 'rgba(250,244,230,0.95)'; c.lineWidth = o.lw || 6; c.lineCap = 'round'; c.beginPath();
  for (let i = 0; i <= N * 1.12 * p; i++) { const a = a0 + i / N * Math.PI * 2, wob = 1 + 0.05 * Math.sin(i * 0.7) + 0.04 * (i / N), X = x + Math.cos(a) * rx * wob, Y = y + Math.sin(a) * ry * wob; i ? c.lineTo(X, Y) : c.moveTo(X, Y); }
  c.stroke(); c.restore();
};
// label box inside a split / grid cell (top centre, same box style, sharp type layer)
NR.label = (c, T, t0, str, cx, y, o = {}) => {
  if (T < t0) return; const p = E.out(seg(T, t0, t0 + 0.2));
  c.save(); c.font = font(o.size || 40, FONT.ar, 600); const w = c.measureText(str).width + 60, h = (o.size || 40) * 1.7;
  c.globalAlpha = p; c.fillStyle = NR.plate; c.fillRect(cx - w / 2, y, w, h); c.strokeStyle = NR.cream; c.lineWidth = 2; c.strokeRect(cx - w / 2 + 6, y + 6, w - 12, h - 12);
  arText(c, 0, str, cx, y + h * 0.66, { size: o.size || 40, wt: 600, color: o.color || NR.cream, align: 'center', mode: 'pop', dur: 0 }); c.restore();
};
// the newsreel's own transitions (each used once)
TRANS.iris = (c, A, Bc, p) => { c.drawImage(A, 0, 0); c.save(); c.beginPath(); c.arc(960, 540, 1150 * E.io(p), 0, Math.PI * 2); c.clip(); c.drawImage(Bc, 0, 0); c.restore(); };
TRANS.diag = (c, A, Bc, p) => {   // diagonal hard wipe with a bright 6 px edge, right → left
  const k = E.io(p), X = lerp(WID + 700, -700, k);
  c.drawImage(A, 0, 0); c.save(); c.beginPath(); c.moveTo(X, 0); c.lineTo(WID + 800, 0); c.lineTo(WID + 800, HEI); c.lineTo(X - 420, HEI); c.closePath(); c.clip(); c.drawImage(Bc, 0, 0); c.restore();
  c.save(); c.strokeStyle = 'rgba(245,240,230,0.95)'; c.lineWidth = 6; c.beginPath(); c.moveTo(X, 0); c.lineTo(X - 420, HEI); c.stroke(); c.restore();
};
TRANS.blinds = (c, A, Bc, p) => {   // venetian blinds: 12 slats turning
  c.drawImage(A, 0, 0); const n = 12, hh = HEI / n, k = E.io(p);
  c.save(); c.beginPath(); for (let i = 0; i < n; i++) { const h = hh * k; c.rect(0, i * hh + (hh - h) / 2, WID, h); } c.clip(); c.drawImage(Bc, 0, 0); c.restore();
};
