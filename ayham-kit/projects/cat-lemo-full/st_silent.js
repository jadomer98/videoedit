// st_silent.js — 1920s Silent Film (Lemo style "silent-film"), Canvas 2D. Used by cat p7 (F1 the courthouse, 11 June 1976; F2 the
// "unindicted co-conspirator" intertitle). A 4:3 print (1440×1080) projected in a rounded gate between velvet curtains lit by the screen
// and by footlights. Inside: ink drawing with washed greys and hatching (real photo redrawn by p7/prep.py; figures drawn as dark-suited
// male silhouettes), motion SAMPLED AT 16 fps while flicker, weave, scratches, dust and grain change every output frame. Beats are told by
// action in wide shots and by INTERTITLE cards (Amiri, ornamental border). Transitions: iris in/out, straight cuts. Silver tone + sepia.
'use strict';
const SF = { x0: 240, gw: 1440, gh: 1080, sepia: 0.3 };
STYLES.silent = { tr: 'cut' };
SF.film = null;
SF.q = T => Math.floor(T * 16 + 1e-6) / 16;   // hand-cranked sampling for everything that ACTS
SF.h = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
// frame(c, T, paint, o): paint(g, Tq) draws the film (1440×1080, grey values); then the print pass and the picture house
SF.frame = (c, T, paint, o = {}) => {
  if (!SF.film) SF.film = mkCanvas(SF.gw, SF.gh);
  const g = SF.film.getContext('2d'); resetCtx(g); g.fillStyle = '#7d7d7d'; g.fillRect(0, 0, SF.gw, SF.gh);
  paint(g, SF.q(T)); resetCtx(g);
  const f = Math.floor(T * FPS + 1e-6), fl = 1 + (SF.h(f) - 0.5) * 0.09, wx = (SF.h(f + 7) - 0.5) * 3, wy = (SF.h(f + 13) - 0.5) * 4 + (SF.h(Math.floor(f / 37)) > 0.93 ? 14 : 0);
  // the picture house: dark room, curtains lit by the screen spill + footlights
  c.fillStyle = '#060404'; c.fillRect(0, 0, WID, HEI);
  [[0, 1], [WID - SF.x0 - 30, -1]].forEach(([x, s]) => {
    const w = SF.x0 + 30; for (let i = 0; i < 9; i++) { const fx = x + (i + 0.5) * w / 9, gr = c.createLinearGradient(fx - w / 18, 0, fx + w / 18, 0);
      gr.addColorStop(0, '#1d0807'); gr.addColorStop(0.5, '#4a1512'); gr.addColorStop(1, '#1d0807'); c.fillStyle = gr; c.fillRect(fx - w / 18, 0, w / 9 + 1, HEI); }
    const sp = c.createLinearGradient(s > 0 ? x + w : x, 0, s > 0 ? x : x + w, 0); sp.addColorStop(0, `rgba(255,236,200,${(0.16 * fl).toFixed(3)})`); sp.addColorStop(1, 'rgba(0,0,0,0.55)'); c.fillStyle = sp; c.fillRect(x, 0, w, HEI);
    const ft = c.createLinearGradient(0, HEI, 0, HEI - 380); ft.addColorStop(0, 'rgba(255,190,110,0.30)'); ft.addColorStop(1, 'rgba(255,190,110,0)'); c.fillStyle = ft; c.fillRect(x, HEI - 380, w, 380);
  });
  // the print, through the gate (rounded aperture, soft dark rim), with weave
  c.save(); c.translate(SF.x0 + wx, wy); roundRect(c, 6, 6, SF.gw - 12, SF.gh - 12, 38); c.clip();
  c.filter = `grayscale(1) sepia(${(o.sepia ?? SF.sepia).toFixed(2)}) brightness(${fl.toFixed(3)}) contrast(1.12)`; c.drawImage(SF.film, 0, 0); c.filter = 'none';
  // halation-ish lift of highlights, burn creeping at the edges, vignette
  const vg = c.createRadialGradient(SF.gw / 2, SF.gh / 2, SF.gh * 0.32, SF.gw / 2, SF.gh / 2, SF.gh * 0.86); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(0.8, 'rgba(30,14,4,0.45)'); vg.addColorStop(1, 'rgba(40,16,2,0.9)');
  c.fillStyle = vg; c.fillRect(0, 0, SF.gw, SF.gh);
  // scratches (white = scraped emulsion, dark = dirt), dust, a rare hair; new every output frame
  for (let i = 0; i < 3; i++) { const r = SF.h(f * 3 + i); if (r < 0.45) continue; const x = SF.h(f * 5 + i * 9) * SF.gw, y0 = SF.h(f + i) * SF.gh * 0.6, L = 200 + SF.h(f * 7 + i) * 700;
    c.strokeStyle = r > 0.8 ? 'rgba(10,8,6,0.55)' : 'rgba(255,248,235,0.5)'; c.lineWidth = 1 + SF.h(f + i * 3) * 1.5; c.beginPath(); c.moveTo(x, y0); c.lineTo(x + (SF.h(f + 2 * i) - 0.5) * 6, y0 + L); c.stroke(); }
  for (let i = 0; i < 14; i++) { const x = SF.h(f * 11 + i) * SF.gw, y = SF.h(f * 17 + i * 3) * SF.gh, r = 0.8 + SF.h(f + i * 5) * 2.6; c.fillStyle = SF.h(f + i) > 0.5 ? 'rgba(15,10,6,0.7)' : 'rgba(255,250,240,0.6)'; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); }
  if (SF.h(Math.floor(f / 9)) > 0.86) { c.strokeStyle = 'rgba(12,8,5,0.6)'; c.lineWidth = 1.4; const hx = SF.h(Math.floor(f / 9) + 3) * SF.gw; c.beginPath(); c.moveTo(hx, 1060); c.bezierCurveTo(hx + 30, 980, hx - 40, 940, hx + 10, 880); c.stroke(); }
  c.restore();
  // the gate's soft dark rim
  c.save(); c.translate(SF.x0 + wx, wy); c.strokeStyle = 'rgba(0,0,0,0.85)'; c.lineWidth = 14; c.filter = 'blur(5px)'; roundRect(c, 6, 6, SF.gw - 12, SF.gh - 12, 38); c.stroke(); c.restore();
  grain(c, T, 0.07);
};
// intertitle card: black ground, double ornamental border with corner flourishes; lines = [{words, times, size, color}]
SF.card = (g, T, lines, o = {}) => {
  g.fillStyle = '#0b0b0b'; g.fillRect(0, 0, SF.gw, SF.gh);
  g.strokeStyle = '#d9d4c8'; g.lineWidth = 3; g.strokeRect(110, 110, SF.gw - 220, SF.gh - 220); g.lineWidth = 1.5; g.strokeRect(128, 128, SF.gw - 256, SF.gh - 256);
  [[128, 128, 1, 1], [SF.gw - 128, 128, -1, 1], [128, SF.gh - 128, 1, -1], [SF.gw - 128, SF.gh - 128, -1, -1]].forEach(([x, y, sx, sy]) => {
    g.save(); g.translate(x, y); g.scale(sx, sy); g.beginPath(); g.moveTo(0, 60); g.bezierCurveTo(10, 20, 20, 10, 60, 0); g.moveTo(14, 14); g.arc(22, 22, 8, 0, Math.PI * 2); g.stroke(); g.restore(); });
  g.fillStyle = '#d9d4c8'; [[SF.gw / 2, 150], [SF.gw / 2, SF.gh - 150]].forEach(([x, y]) => { g.beginPath(); g.moveTo(x - 60, y); g.lineTo(x, y - 7); g.lineTo(x + 60, y); g.lineTo(x, y + 7); g.closePath(); g.fill(); });
  lines.forEach(l => arText(g, T, l.words.join(' '), SF.gw / 2, l.y, { size: l.size || 96, fam: l.fam || FONT.serif, wt: l.wt || 700, color: l.color || '#ECE6D8', align: 'center', times: l.times, mode: 'rise', dur: 0.12 }));
  if (o.latin) { g.save(); g.font = `italic 400 ${o.latinSize || 30}px Amiri, Georgia, serif`; g.fillStyle = '#bdb6a6'; g.textAlign = 'center'; g.direction = 'ltr'; g.fillText(o.latin, SF.gw / 2, o.latinY || 800); g.restore(); }
};
// iris: black outside a circle (cx, cy, r) in film coords
SF.iris = (g, cx, cy, r) => { g.save(); g.fillStyle = '#000'; g.beginPath(); g.rect(-10, -10, SF.gw + 20, SF.gh + 20); g.arc(cx, cy, Math.max(0, r), 0, Math.PI * 2, true); g.fill('evenodd'); g.restore(); };
// a man in a dark suit and hat, seen from the side/back at film scale s; walk phase ph (radians), facing dir (+1 right, −1 left)
SF.man = (g, x, y, s, ph, dir = 1, o = {}) => {
  g.save(); g.translate(x, y); g.scale(s * dir, s); const suit = o.suit || '#1e1e1e', sw = Math.sin(ph) * 0.42;
  const leg = (a, col) => { g.save(); g.translate(0, -92); g.rotate(a); g.fillStyle = col; g.fillRect(-7, 0, 14, 50); g.translate(0, 50); g.rotate(Math.max(0, -a) * 0.9); g.fillRect(-6, 0, 12, 44); g.fillStyle = '#0a0a0a'; g.fillRect(-6, 40, 20, 8); g.restore(); };
  leg(-sw, '#2a2a2a');
  const arm = (a, col) => { g.save(); g.translate(0, -158); g.rotate(a); g.fillStyle = col; g.fillRect(-6, 0, 12, 42); g.translate(0, 42); g.rotate(-Math.abs(a) * 0.5); g.fillRect(-5, 0, 10, 36); g.fillStyle = '#cfc8bb'; g.beginPath(); g.arc(0, 40, 6, 0, Math.PI * 2); g.fill(); g.restore(); };
  arm(sw * 0.8, '#262626');
  g.fillStyle = suit; g.beginPath(); g.moveTo(-17, -165); g.lineTo(17, -165); g.lineTo(20, -86); g.lineTo(-20, -86); g.closePath(); g.fill();   // coat
  g.fillStyle = '#cfc8bb'; g.beginPath(); g.ellipse(2, -184, 11, 13, 0, 0, Math.PI * 2); g.fill();                                       // face (pale make-up)
  g.fillStyle = '#121212'; g.fillRect(-14, -199, 28, 10); g.fillRect(-19, -191, 38, 4);                                                  // hat
  if (o.case) { g.fillStyle = '#3a2c22'; g.fillRect(6, -112, 30, 22); }
  leg(sw, suit); arm(-sw * 0.8, suit);
  g.restore();
};
