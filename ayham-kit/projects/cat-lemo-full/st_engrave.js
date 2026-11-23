// st_engrave.js — Copperplate Engraving look (Lemo style "engraving"), Canvas 2D.
// An intaglio plate that cuts itself: tone made ONLY of lines (one family for half-tone, a crossing family for shadow),
// every line swelling and tapering (width × (0.2 + 0.8·sin(πu)^0.7)), one light from the upper left, a pressed plate mark
// on cream laid paper. Titles cut word by word (Amiri). Colour comes afterwards, once: a transparent red wash that blooms.
'use strict';
const EN = { paper: '#ede2c6', ink: '#1c1510', red: 'rgba(196,52,38,0.62)' };
STYLES.engrave = { tr: 'cut', post: (c, T) => { grain(c, T, 0.035); vignette(c, 0.42, '40,24,8'); } };
EN.tex = (() => {
  const k = mkCanvas(), c = k.getContext('2d'), r = rng(808);
  c.fillStyle = EN.paper; c.fillRect(0, 0, WID, HEI);
  for (let y = 0; y < HEI; y += 9) { c.fillStyle = `rgba(120,95,60,${0.035 + r() * 0.02})`; c.fillRect(0, y, WID, 1); }   // laid lines
  for (let i = 0; i < 2600; i++) { c.strokeStyle = `rgba(110,85,50,${r() * 0.12})`; c.lineWidth = 0.6; const x = r() * WID, y = r() * HEI, a = r() * 6.28, l = 4 + r() * 14; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); c.stroke(); }
  for (let i = 0; i < 70; i++) { const x = r() * WID, y = r() * HEI, rad = 2 + r() * 9; const m = c.createRadialGradient(x, y, 0, x, y, rad); m.addColorStop(0, 'rgba(140,90,40,0.22)'); m.addColorStop(1, 'rgba(140,90,40,0)'); c.fillStyle = m; c.fillRect(x - rad, y - rad, rad * 2, rad * 2); }
  // plate mark: pressed bevel + inner ruled border
  c.strokeStyle = 'rgba(90,70,40,0.35)'; c.lineWidth = 2; c.strokeRect(84, 64, WID - 168, HEI - 128);
  c.strokeStyle = 'rgba(255,250,235,0.7)'; c.lineWidth = 2; c.strokeRect(87, 67, WID - 174, HEI - 134);
  c.strokeStyle = EN.ink; c.lineWidth = 2.2; c.strokeRect(118, 96, WID - 236, HEI - 192); c.lineWidth = 0.8; c.strokeRect(126, 104, WID - 252, HEI - 208);
  return k;
})();
EN.sheet = (c) => c.drawImage(EN.tex, 0, 0);
// one burin line from (x1,y1) to (x2,y2), max width w, cut up to fraction p
EN.line = (c, x1, y1, x2, y2, w, p = 1) => {
  if (p <= 0 || w <= 0.05) return;
  const n = 10, dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, A = [], Bs = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n * p, s = Math.pow(Math.sin(Math.PI * clamp(u / Math.max(p, 0.001) * p)), 0.7), wd = w * (0.2 + 0.8 * s) / 2;
    const x = x1 + dx * u, y = y1 + dy * u; A.push([x + nx * wd, y + ny * wd]); Bs.push([x - nx * wd, y - ny * wd]);
  }
  c.beginPath(); A.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); for (let i = Bs.length - 1; i >= 0; i--) c.lineTo(Bs[i][0], Bs[i][1]); c.closePath(); c.fill();
};
// hatch the polygon pts with lines at angle ang (rad), spacing sp; width w·tone(x,y); lines appear in order up to p
EN.hatch = (c, pts, ang, sp, w, p = 1, tone = () => 1) => {
  if (p <= 0) return;
  const xs = pts.map(q => q[0]), ys = pts.map(q => q[1]), cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2;
  const R = Math.hypot(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)) / 2 + 4, ca = Math.cos(ang), sa = Math.sin(ang), n = Math.ceil(2 * R / sp);
  c.save(); PT.path(c, pts, true); c.clip(); c.fillStyle = EN.ink;
  for (let i = 0; i < n; i++) {
    const f = i / n; if (f > p) break; const q = clamp((p - f) * n);
    const off = -R + i * sp, mx = cx - sa * off, my = cy + ca * off, tn = tone(mx, my);
    if (tn <= 0.02) continue;
    EN.line(c, mx - ca * R, my - sa * R, mx + ca * R, my + sa * R, w * tn, q);
  }
  c.restore();
};
EN.outline = (c, pts, w, p = 1, closed = true) => { if (p <= 0) return; c.save(); c.strokeStyle = EN.ink; c.lineWidth = w; c.lineJoin = 'round'; c.lineCap = 'round'; PT.path(c, PT.cut(pts, p, closed), false); c.stroke(); c.restore(); };
EN.rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
EN.title = (c, T, str, x, y, t0, o = {}) => arText(c, T, str, x, y, { size: o.size || 58, fam: FONT.serif, wt: 700, color: EN.ink, align: o.align || 'center', times: t0, mode: 'scan', dur: o.dur || 0.5, edge: '#7a5a30', out: o.out });
// magnification roundel flying in from (fx,fy) to (cx,cy) on an eased arc, growing log-linearly; content fn(c, r) at (0,0)
EN.roundel = (c, T, cx, cy, r, t0, fn, o = {}) => {
  if (T < t0) return; const p = E.out(seg(T, t0, t0 + 0.55)), fx = o.fx ?? cx, fy = o.fy ?? cy;
  const s = Math.exp(lerp(Math.log(0.22), 0, p)), x = lerp(fx, cx, p), y = lerp(fy, cy, p) - Math.sin(Math.PI * p) * 60;
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = EN.paper; c.beginPath(); c.arc(0, 0, r + 26, 0, Math.PI * 2); c.fill();
  c.save(); c.beginPath(); c.arc(0, 0, r, 0, Math.PI * 2); c.clip();
  c.strokeStyle = 'rgba(28,21,16,0.28)'; c.lineWidth = 0.7; for (let k = 6; k < r; k += 6) { c.beginPath(); c.arc(0, 0, k, 0, Math.PI * 2); c.stroke(); }   // ruled-machine ground
  c.fillStyle = 'rgba(237,226,198,0.9)'; c.beginPath(); c.arc(0, 0, r * 0.78, 0, Math.PI * 2); c.fill();   // white halo round the subject
  fn(c, r); c.restore();
  c.strokeStyle = EN.ink; c.lineWidth = 3; c.beginPath(); c.arc(0, 0, r, 0, Math.PI * 2); c.stroke(); c.lineWidth = 1; c.beginPath(); c.arc(0, 0, r + 10, 0, Math.PI * 2); c.stroke();
  c.restore();
};
// hand-coloured wash: blooms from (bx,by) inside pts with a ragged wet front, multiplied under the ink
EN.wash = (c, T, t0, pts, bx, by, col = EN.red, dur = 1.2) => {
  if (T < t0) return; const p = E.out(seg(T, t0, t0 + dur)), R = 40 + 900 * p;
  c.save(); PT.path(c, pts, true); c.clip(); c.globalCompositeOperation = 'multiply'; c.fillStyle = col;
  c.beginPath(); for (let i = 0; i <= 64; i++) { const a = i / 64 * Math.PI * 2, rr = R * (0.86 + 0.14 * noise1(i * 0.7 + 3, 17)); i ? c.lineTo(bx + Math.cos(a) * rr, by + Math.sin(a) * rr) : c.moveTo(bx + Math.cos(a) * rr, by + Math.sin(a) * rr); }
  c.closePath(); c.fill(); c.restore();
};
// light from the upper left: tone rises to the right/bottom of a box
EN.shade = (x, y, w, h, base = 0.35, gain = 0.65) => (px, py) => clamp(base + gain * (0.65 * (px - x) / w + 0.35 * (py - y) / h));

// ---- engraved subjects (all progressive by p in cutting order: outline → hatching → crossing) ----
EN.tower = (c, x, y, w, h, p) => {   // a corporate office tower, glass-and-stone grid
  EN.outline(c, EN.rect(x, y, w, h), 3.2, seg(p, 0, 0.3));
  EN.hatch(c, EN.rect(x, y, w, h), Math.PI / 2, 9, 2.2, seg(p, 0.2, 0.6), EN.shade(x, y, w, h, 0.25, 0.7));
  const side = [[x + w, y], [x + w + 90, y - 40], [x + w + 90, y + h - 40], [x + w, y + h]];   // the shaded side face
  EN.hatch(c, side, Math.PI / 2, 6, 2.6, seg(p, 0.25, 0.65)); EN.hatch(c, side, 0.5, 8, 2, seg(p, 0.5, 0.9)); EN.outline(c, side, 2.6, seg(p, 0.1, 0.35));
  EN.outline(c, [[x, y], [x + 90, y - 40], [x + w + 90, y - 40], [x + w, y]], 2.4, seg(p, 0.1, 0.35), false);
  const cols = 6, rows = 10, cw = w / cols, rh = h / rows;
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    const q = seg(p, 0.35 + (i + j) / (cols + rows) * 0.4, 0.6 + (i + j) / (cols + rows) * 0.4); if (q <= 0) continue;
    EN.hatch(c, EN.rect(x + i * cw + 9, y + j * rh + 9, cw - 18, rh - 16), Math.PI / 2, 6, 2.4, q, (px) => 0.55 + 0.45 * (px - x) / w);
  }
  for (let i = 0; i < 26; i++) { const yy = y - 30 - i * 13; if (yy < 130) break; EN.line(c, 160, yy, WID - 160, yy, 1.1 * (1 - i / 26), seg(p, 0.5, 1)); }   // engraved sky
  EN.line(c, 140, y + h, WID - 140, y + h, 3, seg(p, 0, 0.3));
};
EN.book = (c, r) => {   // the rulebook (standards) in a roundel
  const P = [[-150, -60], [110, -110], [160, 60], [-100, 110]];
  EN.hatch(c, P, -0.5, 6, 2, 1, (x, y) => 0.4 + 0.5 * (x + 150) / 310); EN.outline(c, P, 3);
  EN.hatch(c, [[-150, -60], [-100, 110], [-100, 136], [-150, -34]], 0.3, 4, 2.2, 1); EN.outline(c, [[-150, -60], [-100, 110], [-100, 136], [-150, -34]], 2.4);
  c.fillStyle = EN.paper; c.save(); c.translate(10, 0); c.rotate(-0.19); c.fillRect(-70, -26, 140, 46); c.restore();
  arText(c, 0, EN.bookText || 'المعايير', 6, 14, { size: 40, fam: FONT.serif, wt: 700, color: EN.ink, align: 'center', mode: 'pop', dur: 0 });
};
EN.cabinet = (c, x, y, w, h, opens, p) => {   // filing cabinet; drawer i slides out (towards the viewer, down-left) by opens[i] 0..1
  EN.outline(c, EN.rect(x, y, w, h), 3.4, seg(p, 0, 0.3));
  EN.hatch(c, [[x + w, y], [x + w + 70, y - 50], [x + w + 70, y + h - 50], [x + w, y + h]], Math.PI / 2, 7, 2.4, seg(p, 0.2, 0.6));
  EN.outline(c, [[x, y], [x + 70, y - 50], [x + w + 70, y - 50], [x + w, y]], 2.4, seg(p, 0.1, 0.35), false);
  EN.outline(c, [[x + w, y], [x + w + 70, y - 50], [x + w + 70, y + h - 50], [x + w, y + h]], 2.4, seg(p, 0.1, 0.35));
  const dh = h / opens.length;
  opens.forEach((o, i) => {   // drawer i slides straight out to the LEFT by d; its folders stand in the gap it leaves, rising when it is fully open
    const dy = y + i * dh, d = 230 * E.out(clamp(o));
    if (d > 2) {
      const gx = x - d + 14, gw = d - 14;
      EN.hatch(c, EN.rect(gx, dy + 14, gw + 14, dh - 28), 0, 4, 1.6, 1, () => 0.85);                        // drawer inside, in shadow
      const n = Math.max(1, Math.floor(gw / 34)), rise = E.out(seg(o, 0.55, 1));
      for (let f = 0; f < n; f++) {
        const fx = gx + 8 + f * 34, fy = dy + 6 - rise * (f % 2 ? 22 : 44), fh = dh - 30;
        c.fillStyle = EN.paper; c.fillRect(fx, fy, 26, fh);
        EN.hatch(c, EN.rect(fx, fy, 26, fh), 1.1, 5, 1.4, 1, () => 0.35 + 0.08 * (f % 4)); EN.outline(c, EN.rect(fx, fy, 26, fh), 1.8);
      }
    }
    const fx0 = x + 14 - d;                                                                                   // the drawer front, occluding what is behind it
    if (d > 2) { c.fillStyle = EN.paper; c.fillRect(fx0, dy + 12, w - 28, dh - 24); EN.hatch(c, EN.rect(fx0, dy + 12, w - 28, dh - 24), 0, 9, 1.2, 1, EN.shade(fx0, dy, w, dh, 0.2, 0.4)); }
    EN.outline(c, EN.rect(fx0, dy + 12, w - 28, dh - 24), 2.6, seg(p, 0.25, 0.55));
    EN.outline(c, EN.rect(fx0 + w / 2 - 64, dy + dh / 2 - 10, 100, 20), 2.6, seg(p, 0.4, 0.7));
  });
};
EN.court = (c, p) => {   // a courtroom: four columns, entablature, the judge's bench with panels, scales above
  for (let i = 0; i < 4; i++) {
    const x = 330 + i * 400, cw = 120, y = 260, h = 520;
    EN.outline(c, EN.rect(x, y, cw, h), 2.6, seg(p, 0.05 * i, 0.3 + 0.05 * i));
    EN.hatch(c, EN.rect(x, y, cw, h), Math.PI / 2, 8, 2.6, seg(p, 0.2, 0.7), (px) => 0.15 + 0.85 * Math.pow(Math.abs((px - x) / cw - 0.32) / 0.68, 1.4));
  }
  EN.outline(c, EN.rect(260, 200, 1400, 60), 3, seg(p, 0, 0.3)); EN.hatch(c, EN.rect(260, 200, 1400, 60), 0, 6, 1.8, seg(p, 0.3, 0.6));
  const b = EN.rect(560, 600, 800, 230); if (p > 0.3) { c.fillStyle = EN.paper; c.fillRect(560, 600, 800, 230); } EN.hatch(c, b, 0, 5, 2.2, seg(p, 0.4, 0.9), EN.shade(560, 600, 800, 230, 0.5, 0.5)); EN.outline(c, b, 3.4, seg(p, 0.3, 0.6));
  for (let i = 0; i < 3; i++) EN.outline(c, EN.rect(600 + i * 255, 640, 210, 150), 2, seg(p, 0.5, 0.8));
  EN.outline(c, [[960, 330], [960, 470]], 3, seg(p, 0.6, 0.8), false); EN.outline(c, [[860, 360], [1060, 360]], 3, seg(p, 0.65, 0.85), false);
  [[860, 360], [1060, 360]].forEach(([x, y]) => { EN.outline(c, [[x, y], [x - 40, y + 70], [x + 40, y + 70]], 2, seg(p, 0.7, 0.95)); EN.outline(c, PT.arc(x, y + 70, 42, 0, Math.PI, 12), 2.4, seg(p, 0.75, 1), false); });
};
EN.report = (c, r) => {   // a crash-test report sheet with the car's side outline and an impact arrow from behind
  EN.hatch(c, EN.rect(-150, -170, 300, 340), 0.15, 9, 0.8, 1, () => 0.35); EN.outline(c, EN.rect(-150, -170, 300, 340), 3);
  for (let i = 0; i < 4; i++) EN.line(c, -120, -130 + i * 22, 60 - i * 20, -130 + i * 22, 2.2);
  const X = PT.place(-125, 60, 0.22); EN.outline(c, PT.tf(PT.body, X), 2.4); [PT.WF, PT.WR].forEach(w => EN.outline(c, PT.tf(PT.wheel(w), X), 2));
  c.fillStyle = EN.ink; EN.line(c, 150, 30, 108, 30, 7); c.beginPath(); c.moveTo(100, 30); c.lineTo(118, 18); c.lineTo(118, 42); c.closePath(); c.fill();
};
EN.part = (c, r) => {   // a small safety part: a shield plate with two bolt holes
  const P = [[-150, -70], [130, -110], [160, 60], [-120, 100]];
  EN.hatch(c, P, -0.4, 5, 2.2, 1, (x, y) => 0.3 + 0.6 * (x + 150) / 310); EN.hatch(c, P, 0.9, 7, 1.6, 1, (x, y) => clamp((x - 20) / 140)); EN.outline(c, P, 3.4);
  [[-80, -10], [80, -30]].forEach(([x, y]) => { c.fillStyle = EN.paper; c.beginPath(); c.arc(x, y, 18, 0, Math.PI * 2); c.fill(); EN.outline(c, PT.arc(x, y, 18, 0, Math.PI * 2, 18), 2.6); });
};
EN.factory = (c, p) => {   // sawtooth-roof factory, two chimneys with stippled smoke, cars rolling out
  const y = 760, x0 = 300, n = 6, tw = 220;
  const roof = [[x0, y]]; for (let i = 0; i < n; i++) roof.push([x0 + i * tw, y - 220], [x0 + i * tw + tw * 0.8, y - 330], [x0 + (i + 1) * tw, y - 220]); roof.push([x0 + n * tw, y]);
  EN.hatch(c, roof, 0.3, 8, 2.2, seg(p, 0.2, 0.7), EN.shade(x0, y - 330, n * tw, 330, 0.3, 0.6)); EN.outline(c, roof, 3.2, seg(p, 0, 0.35));
  [[x0 + 260, 120], [x0 + 760, 140]].forEach(([cx, ch], i) => {
    const P = EN.rect(cx, y - 330 - ch - 120, 60, ch + 120); EN.hatch(c, P, Math.PI / 2, 6, 2.4, seg(p, 0.3, 0.7)); EN.outline(c, P, 2.6, seg(p, 0.2, 0.4));
    const r = rng(40 + i); c.fillStyle = EN.ink; for (let k = 0; k < 260 * seg(p, 0.5, 1); k++) { const u = r(), a = r() * 6.28, rr = 20 + u * 120; c.globalAlpha = 0.5 * (1 - u); c.beginPath(); c.arc(cx + 30 + Math.cos(a) * rr * 0.8 + u * 160, y - 470 - ch - u * 260 + Math.sin(a) * rr * 0.5, 1.6, 0, 6.28); c.fill(); }
    c.globalAlpha = 1;
  });
  EN.line(c, 140, y, WID - 140, y, 3, seg(p, 0, 0.3));
  for (let i = 0; i < 4; i++) { const X = PT.place(x0 + n * tw + 40 + i * 0 - 900 + i * 230, y + 120, 0.2); EN.outline(c, PT.tf(PT.body, X), 2.2, seg(p, 0.6 + i * 0.08, 0.9 + i * 0.03)); }
};
