// st_puppet.js — Shadow Puppetry (Lemo style "shadow-puppet"), Canvas 2D, a dark serious version for the cat film.
// image = lamp light × hide transmission × cloth. The transmission canvas starts WHITE; every carved piece is drawn with
// multiply, so holes stay brightest and overlaps darken by themselves. Dyes: vermilion (the film's red), ochre (its amber),
// raw hide, ink. Front = audience seat (lacquer frame, heads below); back = the same cloth mirrored, hanging lamps, rods, hands.
// Pieces press on large and blurred and snap sharp; everything trembles in the hand; titles are hide plaques with cut letters.
'use strict';
const PUP = { ink: '#2a1206', red: '#b4301c', ochre: '#c98a2c', raw: '#dcbc86', brown: '#4a2410', lamp: '#ffcf8a' };
STYLES.puppet = { tr: 'cut' };
const SPT = mkCanvas(), SPTX = SPT.getContext('2d');   // transmission (cloth coords 1920×1080)
const SPL = mkCanvas(), SPLX = SPL.getContext('2d');   // lit cloth
// ---------- textures, made once ----------
PUP.HIDE = (() => { const k = mkCanvas(512, 512), g = k.getContext('2d'), r = rng(41); g.fillStyle = '#fff'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 260; i++) { const x = r() * 512, y = r() * 512, R = 10 + r() * 60, gr = g.createRadialGradient(x, y, 0, x, y, R); gr.addColorStop(0, `rgba(150,105,55,${(0.05 + r() * 0.09).toFixed(3)})`); gr.addColorStop(1, 'rgba(150,105,55,0)'); g.fillStyle = gr; g.fillRect(x - R, y - R, 2 * R, 2 * R); }
  g.strokeStyle = 'rgba(110,70,35,0.10)'; for (let i = 0; i < 500; i++) { const x = r() * 512, y = r() * 512, a = r() * 3; g.lineWidth = 0.6 + r(); g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * (6 + r() * 22), y + Math.sin(a) * (6 + r() * 22)); g.stroke(); }
  for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(80,45,20,${(0.1 + r() * 0.25).toFixed(2)})`; g.fillRect(r() * 512, r() * 512, 1.2, 1.2); } return k; })();
PUP.CLOTH = (() => { const k = mkCanvas(), g = k.getContext('2d'), r = rng(8); g.fillStyle = '#fff'; g.fillRect(0, 0, WID, HEI);
  const t = mkCanvas(6, 6), tg = t.getContext('2d'); tg.fillStyle = '#f1ece4'; tg.fillRect(0, 0, 6, 6); tg.fillStyle = '#ffffff'; tg.fillRect(0, 0, 3, 3); tg.fillRect(3, 3, 3, 3); tg.fillStyle = '#e6dfd3'; tg.fillRect(0, 2, 6, 1); tg.fillRect(2, 0, 1, 6);
  g.fillStyle = g.createPattern(t, 'repeat'); g.fillRect(0, 0, WID, HEI);
  for (let i = 0; i < 90; i++) { const x = r() * WID, y = r() * HEI, R = 80 + r() * 260, gr = g.createRadialGradient(x, y, 0, x, y, R); gr.addColorStop(0, `rgba(170,140,100,${(0.04 + r() * 0.06).toFixed(3)})`); gr.addColorStop(1, 'rgba(170,140,100,0)'); g.fillStyle = gr; g.fillRect(x - R, y - R, 2 * R, 2 * R); }
  for (let i = 0; i < 2500; i++) { g.fillStyle = `rgba(120,90,60,${(0.05 + r() * 0.12).toFixed(2)})`; g.fillRect(r() * WID, r() * HEI, 1 + r() * 2, 1); }
  const e = g.createRadialGradient(960, 540, 420, 960, 540, 1150); e.addColorStop(0, 'rgba(90,60,30,0)'); e.addColorStop(1, 'rgba(90,60,30,0.45)'); g.fillStyle = e; g.fillRect(0, 0, WID, HEI); return k; })();
// ---------- piece building ----------
PUP.mk = (w, h, ox, oy, build) => { const k = mkCanvas(w, h), g = k.getContext('2d'); g.translate(ox, oy); build(g); return { k, ox, oy }; };
PUP.fill = (g, path, dye) => { g.save(); g.fillStyle = dye; g.fill(path); g.clip(path); g.globalCompositeOperation = 'multiply'; g.fillStyle = g.createPattern(PUP.HIDE, 'repeat'); g.fillRect(-1200, -1200, 2400, 2400); g.restore(); };
PUP.cut = (g, fn) => { g.save(); g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; g.strokeStyle = '#000'; fn(g); g.restore(); };
PUP.edge = (g, path, lw = 2.2) => { g.save(); g.strokeStyle = 'rgba(32,12,3,0.92)'; g.lineWidth = lw; g.lineJoin = 'round'; g.stroke(path); g.restore(); };
PUP.P = (pts, close = true) => { const p = new Path2D(); pts.forEach(([x, y], i) => i ? p.lineTo(x, y) : p.moveTo(x, y)); if (close) p.closePath(); return p; };
PUP.coins = (g, pts, r) => { PUP.cut(g, (h) => pts.forEach(([x, y]) => { h.beginPath(); h.arc(x, y, r, 0, Math.PI * 2); h.fill(); }));   // coin holes: round hole, square of hide inside
  g.save(); pts.forEach(([x, y]) => { g.fillStyle = 'rgba(60,26,8,0.95)'; g.fillRect(x - r * 0.42, y - r * 0.42, r * 0.84, r * 0.84); g.strokeStyle = 'rgba(32,12,3,0.9)'; g.lineWidth = 1.4; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.stroke(); }); g.restore(); };
PUP.crescents = (g, x0, x1, y0, y1, step, r, inside) => { const pts = []; for (let y = y0, row = 0; y <= y1; y += step, row++) for (let x = x0 + (row % 2) * step / 2; x <= x1; x += step) if (!inside || inside(x, y)) pts.push([x, y]);
  PUP.cut(g, (h) => pts.forEach(([x, y]) => { h.beginPath(); h.arc(x, y, r, Math.PI * 0.05, Math.PI * 0.95); h.arc(x, y - r * 0.55, r * 0.8, Math.PI * 0.9, Math.PI * 0.1, true); h.closePath(); h.fill(); })); };
PUP.lattice = (g, x0, x1, y0, y1, s, inside) => PUP.cut(g, (h) => { for (let y = y0; y <= y1; y += s) for (let x = x0 + ((y - y0) / s % 2) * s / 2; x <= x1; x += s) { if (inside && !inside(x, y)) continue; h.beginPath(); h.moveTo(x, y - s * 0.36); h.lineTo(x + s * 0.3, y); h.lineTo(x, y + s * 0.36); h.lineTo(x - s * 0.3, y); h.closePath(); h.fill(); } });
PUP.slits = (g, pts, len, w) => PUP.cut(g, (h) => pts.forEach(([x, y, a]) => { h.save(); h.translate(x, y); h.rotate(a || 0); h.beginPath(); h.moveTo(-len / 2, 0); h.quadraticCurveTo(0, -w, len / 2, 0); h.quadraticCurveTo(0, w * 0.3, -len / 2, 0); h.fill(); h.restore(); }));
PUP.rivet = (g, x, y) => { g.save(); g.fillStyle = 'rgba(40,16,4,0.95)'; g.beginPath(); g.arc(x, y, 7, 0, Math.PI * 2); g.fill(); g.fillStyle = '#e9d3a8'; g.beginPath(); g.arc(x, y, 3, 0, Math.PI * 2); g.fill(); g.restore(); };
// a title plaque: dark hide, carved border of coin holes, letters cut out so the words glow
PUP.plaque = (str, size, o = {}) => { const ctx = SPTX; ctx.font = font(size, FONT.ar, 700); const tw = ctx.measureText(str).width, w = tw + size * 1.6, h = size * 2.1;
  return PUP.mk(Math.ceil(w + 20), Math.ceil(h + 20), w / 2 + 10, h / 2 + 10, (g) => {
    const r = 18, P = new Path2D(); P.moveTo(-w / 2 + r, -h / 2); P.lineTo(w / 2 - r, -h / 2); P.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r); P.lineTo(w / 2, h / 2 - r); P.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2); P.lineTo(-w / 2 + r, h / 2); P.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r); P.lineTo(-w / 2, -h / 2 + r); P.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2); P.closePath();
    PUP.fill(g, P, o.dye || PUP.brown);
    const pts = []; for (let x = -w / 2 + 26; x <= w / 2 - 26; x += 34) { pts.push([x, -h / 2 + 18]); pts.push([x, h / 2 - 18]); }
    PUP.coins(g, pts, 8);
    PUP.cut(g, (k) => { k.font = font(size, FONT.ar, 700); k.direction = 'rtl'; k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillText(str, 0, size * 0.08); });
    PUP.edge(g, P, 3); }); };
// a scholar puppet, profile facing right, feet at (0,0), ~520 tall; returns pieces with pivots
PUP.scholar = (dye, o = {}) => {
  const robe = PUP.mk(260, 380, 130, 360, (g) => { const P = new Path2D(); P.moveTo(-100, 0); P.quadraticCurveTo(-110, -150, -72, -300); P.quadraticCurveTo(0, -342, 70, -300); P.quadraticCurveTo(108, -150, 104, 0); P.quadraticCurveTo(0, 14, -100, 0); P.closePath();
    PUP.fill(g, P, dye); PUP.crescents(g, -70, 74, -270, -40, 30, 9, (x, y) => g.isPointInPath(P, x + 130, y + 360) && Math.abs(x) < 80 - (y + 300) * -0.05);
    PUP.edge(g, P, 2.6); const hem = PUP.P([[-100, -6], [104, -6]], false); g.save(); g.strokeStyle = 'rgba(32,12,3,0.9)'; g.lineWidth = 9; g.stroke(hem); g.restore(); });
  const collar = PUP.mk(180, 80, 90, 40, (g) => { const P = new Path2D(); P.ellipse(0, 0, 80, 26, 0, 0, Math.PI * 2); PUP.fill(g, P, PUP.ochre); PUP.lattice(g, -60, 60, -12, 12, 22, (x, y) => (x * x) / 4900 + (y * y) / 400 < 0.8); PUP.edge(g, P, 2); });
  const head = PUP.mk(200, 220, 100, 170, (g) => {   // open-cut face: a thin profile strip around a hole
    const H = PUP.P([[-40, 0], [-56, -50], [-50, -110], [-14, -142], [30, -136], [52, -104], [58, -78], [74, -62], [56, -50], [60, -38], [50, -22], [40, -8], [10, 0]]);
    PUP.fill(g, H, PUP.raw);
    PUP.cut(g, (k) => { const F = PUP.P([[0, -12], [-20, -50], [-14, -104], [18, -118], [36, -96], [42, -74], [50, -62], [40, -52], [42, -40], [30, -24], [20, -12]]); k.fill(F); });
    g.save(); g.fillStyle = 'rgba(40,16,4,0.95)'; g.beginPath(); g.ellipse(30, -84, 9, 3.2, -0.1, 0, Math.PI * 2); g.fill(); g.restore();   // eye slit stays as hide
    const Hat = PUP.P([[-64, -112], [-50, -150], [10, -166], [54, -146], [70, -120], [20, -126]]); PUP.fill(g, Hat, PUP.ink); PUP.edge(g, H, 2.2); PUP.edge(g, Hat, 2); });
  const arm = PUP.mk(240, 90, 30, 45, (g) => {   // sleeve from the shoulder pivot (0,0) to the hand at (170, 0)
    const S = PUP.P([[-18, -24], [120, -30], [150, -14], [150, 16], [110, 28], [-18, 26]]); PUP.fill(g, S, o.sleeve || PUP.ochre); PUP.slits(g, [[30, 0, 0], [62, 0, 0], [94, 0, 0]], 22, 6); PUP.edge(g, S, 2.2);
    const Hd = new Path2D(); Hd.ellipse(168, 0, 22, 17, 0, 0, Math.PI * 2); PUP.fill(g, Hd, PUP.raw); PUP.edge(g, Hd, 2); PUP.rivet(g, 0, 0); });
  return { robe, collar, head, arm };
};
// draw a piece with multiply into the transmission canvas; s may press it on (big + blurred) or lift it off
PUP.put = (tc, pc, x, y, a = 0, s = 1, o = {}) => {
  tc.save(); tc.globalCompositeOperation = 'multiply'; if (o.blur > 0.3) tc.filter = `blur(${o.blur.toFixed(1)}px)`; if (o.alpha != null) tc.globalAlpha = o.alpha;
  tc.translate(x, y); tc.rotate(a); tc.scale(s * (o.flip ? -1 : 1), s); tc.drawImage(pc.k, -pc.ox, -pc.oy); tc.restore();
};
// press-on / lift-off state: returns {s, blur, alpha} or null before it arrives
PUP.press = (T, t0, o = {}) => { if (T < t0) return null; const p = E.out(seg(T, t0, t0 + 0.5)); let s = lerp(1.45, 1, p), blur = 16 * (1 - p), alpha = clamp(p * 2.5);
  if (o.lift != null && T >= o.lift) { const q = E.in(seg(T, o.lift, o.lift + 0.9)); s *= lerp(1, 1.35, q); blur += 16 * q; alpha *= 1 - q; if (q >= 1) return null; } return { s, blur, alpha }; };
PUP.tremor = (T, seed, amp = 3) => [(noise1(T * 1.4, seed) - 0.5) * 2 * amp, (noise1(T * 1.2, seed + 7) - 0.5) * 2 * amp, (noise1(T * 1.1, seed + 13) - 0.5) * 0.03];
// a whole scholar, posed: x, ground y, facing (1 right / -1 left), arm angle; pc from PUP.scholar
PUP.figure = (tc, F, T, x, gy, o = {}) => {
  const st = PUP.press(T, o.at ?? -99, o); if (!st) return; const [dx, dy, da] = PUP.tremor(T, o.seed || 3, 2.5), f = o.face || 1, s = (o.s || 1) * st.s, q = { blur: st.blur, alpha: st.alpha, flip: f < 0 };
  const X = x + dx, Y = gy + dy, sh = [X + f * 20 * s, Y - 292 * s];
  PUP.put(tc, F.robe, X, Y, da, s, q); PUP.put(tc, F.collar, X + f * 4 * s, Y - 300 * s, da, s, q);
  PUP.put(tc, F.head, X + f * 6 * s, Y - 312 * s, da + (o.head || 0) * f, s, q);
  const aa = (o.arm ?? 0.5) + 0.06 * Math.sin(T * 2.1 + (o.seed || 3)); tc.save(); if (f < 0) { PUP.put(tc, F.arm, sh[0], sh[1], Math.PI - aa, s, { ...q, flip: false }); } else PUP.put(tc, F.arm, sh[0], sh[1], aa, s, q); tc.restore();
  return { hand: [sh[0] + f * Math.cos(aa) * 168 * s, sh[1] + Math.sin(aa) * 168 * s], neck: [X + f * 6 * s, Y - 312 * s] };
};
// rods: soft grey lines on the cloth from a control point down off the screen
PUP.rod = (tc, x, y, x2, o = {}) => { tc.save(); tc.globalCompositeOperation = 'multiply'; tc.strokeStyle = `rgba(60,40,25,${o.a ?? 0.35})`; tc.lineWidth = o.w || 4; tc.filter = 'blur(1.5px)'; tc.beginPath(); tc.moveTo(x, y); tc.lineTo(x2 ?? x + 40, HEI + 40); tc.stroke(); tc.restore(); };
// lamp field × transmission × cloth → SPL
PUP.light = (T, lamps, k = 1) => {
  resetCtx(SPLX); SPLX.fillStyle = '#140904'; SPLX.fillRect(0, 0, WID, HEI);
  SPLX.globalCompositeOperation = 'lighter';
  lamps.forEach(([x, y, a], i) => { const fl = a * k * (0.93 + 0.05 * noise1(T * 7, 30 + i) + 0.03 * Math.sin(T * 23 + i * 2));
    let g = SPLX.createRadialGradient(x, y, 0, x, y, 1100); g.addColorStop(0, `rgba(222,150,72,${(0.85 * fl).toFixed(3)})`); g.addColorStop(1, 'rgba(222,150,72,0)'); SPLX.fillStyle = g; SPLX.fillRect(0, 0, WID, HEI);
    g = SPLX.createRadialGradient(x, y, 0, x, y, 380); g.addColorStop(0, `rgba(255,226,170,${(0.75 * fl).toFixed(3)})`); g.addColorStop(1, 'rgba(255,226,170,0)'); SPLX.fillStyle = g; SPLX.fillRect(0, 0, WID, HEI); });
  SPLX.globalCompositeOperation = 'multiply'; SPLX.drawImage(SPT, 0, 0); SPLX.drawImage(PUP.CLOTH, 0, 0); SPLX.globalCompositeOperation = 'source-over';
};
PUP.begin = () => { resetCtx(SPTX); SPTX.fillStyle = '#fff'; SPTX.fillRect(0, 0, WID, HEI);
  SPTX.save(); SPTX.globalCompositeOperation = 'multiply'; SPTX.fillStyle = '#6b4a2c'; SPTX.fillRect(0, 1012, WID, 68);   // the carved ground strip
  SPTX.globalCompositeOperation = 'destination-out'; SPTX.restore(); return SPTX; };
// FRONT: audience seat. The cloth sits in the frame; cam {x, y, z} pushes on the frame centre; heads below.
PUP.front = (c, T, cam, o = {}) => {
  PUP.light(T, o.lamps || [[620, 380, 1], [1300, 360, 1], [960, 260, 0.6]]);
  c.fillStyle = '#0a0504'; c.fillRect(0, 0, WID, HEI);
  withCam(c, cam.x, cam.y, cam.z, () => {
    const R = [190, 92, 1540, 866], k = R[2] / WID;
    c.save(); c.translate(R[0], R[1]); c.scale(k, R[3] / HEI); c.drawImage(SPL, 0, 0); c.restore();
    // lacquered frame: lintel, pillars, warm spill on the inner edges
    c.save(); c.fillStyle = '#2a0d07'; c.fillRect(110, 20, 1700, 72); c.fillRect(110, 20, 80, 1000); c.fillRect(1730, 20, 80, 1000); c.fillRect(110, 958, 1700, 60);
    c.strokeStyle = '#8f6a2a'; c.lineWidth = 3; c.strokeRect(186, 88, 1548, 874); c.strokeStyle = 'rgba(143,106,42,0.5)'; c.lineWidth = 1.5; c.strokeRect(124, 32, 1672, 976);
    [[190, 92, 1540, 18, 0, 1], [190, 940, 1540, 22, 0, -1]].forEach(([x, y, w, h, , d]) => { const g = c.createLinearGradient(0, y, 0, y + h * d); g.addColorStop(0, 'rgba(255,190,110,0.28)'); g.addColorStop(1, 'rgba(255,190,110,0)'); c.fillStyle = g; c.fillRect(x, d > 0 ? y : y - h, w, h); });
    c.restore();
    if (o.heads !== false) { c.save(); c.fillStyle = '#060302'; const r = rng(12); for (let i = 0; i < 9; i++) { const x = 160 + i * 205 + r() * 50, y = 1010 + r() * 40, s = 0.9 + r() * 0.35; c.beginPath(); c.ellipse(x, y, 62 * s, 74 * s, 0, 0, Math.PI * 2); c.fill(); c.beginPath(); c.ellipse(x, y + 140 * s, 150 * s, 90 * s, 0, 0, Math.PI * 2); c.fill(); }
      if (o.reader) { const s = o.reader; c.beginPath(); c.ellipse(700, 960, 110 * s, 130 * s, 0, 0, Math.PI * 2); c.fill(); c.beginPath(); c.ellipse(700, 1190, 260 * s, 150 * s, 0, 0, Math.PI * 2); c.fill(); }
      c.restore(); }
  });
  PUP.post(c, T);
};
// BACK: the trick revealed. The cloth mirrored (x → −x), dark wood around, lamps hanging in front, then hands(c) draws rods + hands.
PUP.back = (c, T, cam, hands, o = {}) => {
  PUP.light(T, o.lamps || [[620, 380, 1], [1300, 360, 1]], 0.82);
  c.fillStyle = '#080403'; c.fillRect(0, 0, WID, HEI);
  withCam(c, cam.x, cam.y, cam.z, () => {
    c.save(); c.translate(1730, 92); c.scale(-1540 / WID, 866 / HEI); c.filter = 'saturate(0.8) brightness(0.86)'; c.drawImage(SPL, 0, 0); c.restore();
    c.save(); c.fillStyle = '#1a0c06'; c.fillRect(110, 20, 1700, 72); c.fillRect(110, 20, 80, 1000); c.fillRect(1730, 20, 80, 1000); c.fillStyle = '#120804'; c.fillRect(0, 958, WID, 200);
    c.strokeStyle = 'rgba(90,55,25,0.6)'; c.lineWidth = 2; for (let x = 120; x < 1800; x += 140) { c.beginPath(); c.moveTo(x, 966); c.lineTo(x + 20, 1080); c.stroke(); } c.restore();
    (o.hang || [[520, 700], [1400, 690]]).forEach(([x, y], i) => {   // hanging oil lamps between us and the cloth
      const fl = 0.9 + 0.1 * noise1(T * 8, 50 + i); c.save(); c.strokeStyle = '#0a0503'; c.lineWidth = 3; c.beginPath(); c.moveTo(x, 0); c.lineTo(x, y - 40); c.stroke();
      c.fillStyle = '#0d0603'; c.beginPath(); c.ellipse(x, y, 46, 18, 0, 0, Math.PI * 2); c.fill();
      c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(x, y - 30, 0, x, y - 30, 260 * fl); g.addColorStop(0, 'rgba(255,200,120,0.55)'); g.addColorStop(1, 'rgba(255,160,70,0)'); c.fillStyle = g; c.fillRect(x - 300, y - 330, 600, 600);
      c.fillStyle = 'rgba(255,230,170,0.95)'; c.beginPath(); c.moveTo(x - 9, y - 16); c.quadraticCurveTo(x, y - 70 * fl, x + 9, y - 16); c.closePath(); c.fill(); c.restore(); });
    if (hands) hands(c, T);
  });
  PUP.post(c, T);
};
// a hand gripping a rod (silhouette with a warm rim); from the bottom of the frame up to (x, y); rod continues to (rx, ry)
PUP.hand = (c, T, x, y, rx, ry, o = {}) => {   // a fist gripping the rod (silhouette, warm rim), forearm from below; sleeve optional
  const [dx, dy] = PUP.tremor(T, o.seed || 9, 3), s = o.s || 1.7; x += dx; y += dy;
  c.save(); c.strokeStyle = '#0c0604'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - (rx - x) * 0.08, y + 60 * s); c.lineTo(rx + dx * 0.5, ry + dy * 0.5); c.stroke();
  c.translate(x, y); c.scale(s, s);
  const P = new Path2D(); P.moveTo(-58, 520); P.bezierCurveTo(-60, 300, -50, 160, -40, 92); P.lineTo(-50, 40); P.quadraticCurveTo(-56, -30, -40, -44);
  [[-40, -44], [-14, -54], [12, -54], [38, -46]].forEach(([kx, ky], i) => P.quadraticCurveTo(kx + 6, ky - 16, kx + 22, ky + (i === 3 ? 8 : 2)));
  P.quadraticCurveTo(66, -18, 58, 30); P.quadraticCurveTo(58, 70, 44, 94); P.bezierCurveTo(56, 170, 64, 300, 70, 520); P.closePath();
  c.fillStyle = '#070302'; c.fill(P);
  const th = new Path2D(); th.ellipse(-46, 12, 18, 34, -0.5, 0, Math.PI * 2); c.fill(th);
  c.lineWidth = 3 / s; c.strokeStyle = 'rgba(255,170,80,0.5)'; c.save(); c.translate(-2.5, -2.5); c.stroke(P); c.stroke(th); c.restore();
  c.strokeStyle = 'rgba(255,170,80,0.22)'; c.lineWidth = 2 / s; [[-14, -50], [12, -50], [38, -42]].forEach(([kx, ky]) => { c.beginPath(); c.moveTo(kx, ky + 4); c.lineTo(kx - 2, ky + 40); c.stroke(); });
  if (o.sleeve) { const S = new Path2D(); S.moveTo(-74, 520); S.quadraticCurveTo(-76, 260, -62, 170); S.lineTo(76, 176); S.quadraticCurveTo(86, 270, 88, 520); S.closePath(); c.fillStyle = o.sleeve; c.fill(S); c.strokeStyle = 'rgba(0,0,0,0.75)'; c.lineWidth = 2.5 / s; c.stroke(S);
    c.fillStyle = 'rgba(0,0,0,0.25)'; c.fillRect(-70, 170, 150, 18);
    if (o.cube) { c.save(); c.translate(6, 260); c.rotate(0.12); c.fillStyle = 'rgba(255,240,210,0.9)'; c.fillRect(-22, -22, 44, 44); c.strokeStyle = '#2a1206'; c.lineWidth = 2.5 / s; c.strokeRect(-22, -22, 44, 44); c.beginPath(); c.moveTo(-22, -22); c.lineTo(-8, -32); c.lineTo(36, -32); c.lineTo(22, -22); c.moveTo(36, -32); c.lineTo(36, 12); c.lineTo(22, 22); c.stroke(); c.restore(); } }
  c.restore();
};
// storyteller's placard (type layer): narrow dark-lacquer board, thin gold line, small red seal, cream Arabic, short slide in
PUP.placard = (c, T, t0, str, o = {}) => {
  if (T < t0 || (o.until != null && T >= o.until)) return; const p = E.out(seg(T, t0, t0 + 0.3)), y = o.y ?? 118;
  c.save(); c.font = font(o.size || 52, FONT.ar, 700); const w = c.measureText(str).width + 150, h = (o.size || 52) * 1.75, x = 960 - w / 2;
  c.globalAlpha = p; c.translate(0, (1 - p) * -24);
  c.fillStyle = '#1b0905'; c.fillRect(x, y - h / 2, w, h); c.strokeStyle = '#b48a3c'; c.lineWidth = 2; c.strokeRect(x + 8, y - h / 2 + 8, w - 16, h - 16);
  c.fillStyle = '#b4301c'; c.fillRect(x + w - 54, y - 14, 28, 28);
  arText(c, T, str, 960 - 22, y + (o.size || 52) * 0.36, { size: o.size || 52, wt: 700, color: '#f3e6cc', align: 'center', times: o.times || t0, mode: 'rise', dur: 0.22 });
  c.restore();
};
PUP.post = (c, T) => {   // warm vignette (toward brown, never grey) + light grain
  const g = c.createRadialGradient(960, 540, HEI * 0.38, 960, 540, HEI * 1.05); g.addColorStop(0, 'rgba(40,16,4,0)'); g.addColorStop(1, 'rgba(30,10,2,0.7)'); c.fillStyle = g; c.fillRect(0, 0, WID, HEI);
  grain(c, T, 0.05);
};
TRANS.turn = (c, A, Bc, p) => {   // the camera trucks round to the back: the stage turns edge-on, then opens mirrored
  c.fillStyle = '#060302'; c.fillRect(0, 0, WID, HEI); const k = p < 0.5 ? 1 - E.in(p * 2) : E.out(p * 2 - 1), src = p < 0.5 ? A : Bc;
  c.save(); c.translate(960, 540); c.scale(Math.max(0.002, k), 1 - 0.06 * (1 - k)); c.drawImage(src, -960, -540); c.restore();
};
