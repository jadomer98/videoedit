// st_lighttable.js — Archive Light Table (Lemo style "archive-lighttable"), Canvas 2D.
// Papers lie on a cool backlit table in a dark room; light comes from below (paper glows warm at its edges, ink reads dark).
// One world, one camera (world point at the screen centre + zoom). A loupe lands on one object; inside the lens the world is
// drawn again at 2.5× and one typed line lights up while the rest dims. One signal colour (the film's red) for anchors,
// leaders and readings; reading cards sit on dark plates. No sepia, no halftone: the age is in the objects.
// NOTE (honest): the 1965–67 letters are private papers we may not reproduce, so the sheets show typed lines, never words.
'use strict';
const LT = { table: '#F3F5F7', ink: '#1d1c1a', red: '#D93A2B', plate: 'rgba(14,15,17,0.84)', cream: '#F4F1EA', grey: '#A7ADB4', SS: 2 };
STYLES.lighttable = { tr: 'cut', post: (c, T) => { vignette(c, 0.32); grain(c, T, 0.045); } };
const LTB = mkCanvas(), LTBX = LTB.getContext('2d');
// ---------- the objects (drawn once into sprites at 2× for the loupe) ----------
LT.sprites = {};
LT.paper = (kind, seed, w, h) => {
  const key = kind + seed; if (LT.sprites[key]) return LT.sprites[key];
  const S = LT.SS, k = mkCanvas(w * S, h * S), g = k.getContext('2d'), r = rng(seed); g.scale(S, S);
  g.fillStyle = kind === 'journal' ? '#f2ecdf' : '#efe4cc'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(120,95,60,${(0.02 + r() * 0.05).toFixed(3)})`; g.fillRect(r() * w, r() * h, 1 + r() * 3, 1 + r() * 2); }   // fibres, toner specks
  const edge = g.createLinearGradient(0, 0, w, 0); edge.addColorStop(0, 'rgba(255,214,150,0.35)'); edge.addColorStop(0.06, 'rgba(255,214,150,0)'); edge.addColorStop(0.94, 'rgba(255,214,150,0)'); edge.addColorStop(1, 'rgba(255,214,150,0.35)'); g.fillStyle = edge; g.fillRect(0, 0, w, h);
  const bar = (x, y, len, th = 7, a = 0.72) => { g.fillStyle = `rgba(28,26,24,${a})`; for (let q = 0; q < len; q += 9 + r() * 5) { const l = Math.min(len - q, 6 + r() * 26); g.fillRect(x + q, y, l, th); q += l; } };
  const lines = [];
  if (kind === 'letter' || kind === 'draft') {
    g.fillStyle = 'rgba(28,26,24,0.8)'; g.fillRect(w / 2 - 70, 34, 140, 9); g.fillRect(w / 2 - 95, 50, 190, 5); g.fillRect(w / 2 - 60, 61, 120, 5); g.fillRect(36, 80, w - 72, 1.5);
    bar(w - 150, 104, 110, 6); bar(36, 140, 120, 6);
    const step = kind === 'draft' ? 26 : 20;
    for (let i = 0, y = 172; y < h - 120; i++, y += step) { const L = (i % 6 === 5) ? (w - 72) * (0.3 + r() * 0.3) : (w - 72) * (0.82 + r() * 0.16); bar(36 + (i % 6 === 0 ? 24 : 0), y, L - (i % 6 === 0 ? 24 : 0), 6); lines.push([36, y, L]); }
    g.strokeStyle = 'rgba(25,30,60,0.85)'; g.lineWidth = 2; g.beginPath(); let x = 50, y = h - 84; g.moveTo(x, y); for (let i = 0; i < 18; i++) { x += 6 + r() * 6; g.lineTo(x, y + (r() - 0.5) * 22); } g.stroke(); bar(46, h - 56, 130, 6);
    [h / 3, 2 * h / 3].forEach(y => { g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(0, y, w, 1.5); g.fillStyle = 'rgba(90,70,40,0.18)'; g.fillRect(0, y + 1.5, w, 2); });
    if (kind === 'draft') {   // the archive's own graphite edits (grey, never the signal red)
      g.strokeStyle = 'rgba(70,70,74,0.85)'; g.lineWidth = 2.2;
      [2, 5, 9].forEach(i => { const [lx, ly, L] = lines[i] || lines[0]; g.beginPath(); g.moveTo(lx + L * 0.2, ly + 3); g.lineTo(lx + L * 0.62, ly + 4); g.stroke(); });
      [4, 7].forEach(i => { const [lx, ly] = lines[i] || lines[0]; g.beginPath(); g.moveTo(lx + 120, ly + 14); g.lineTo(lx + 128, ly + 4); g.lineTo(lx + 136, ly + 14); g.stroke(); g.beginPath(); g.moveTo(lx + 110, ly - 5); for (let q = 0; q < 8; q++) g.lineTo(lx + 112 + q * 9, ly - 5 + (q % 2 ? -5 : 4)); g.stroke(); });
      g.beginPath(); g.ellipse(w - 40, 260, 14, 60, 0, 0, Math.PI * 2); g.stroke(); g.beginPath(); g.moveTo(w - 22, 230); g.lineTo(w - 8, 220); g.stroke();
    }
  } else {   // the published journal page: title block, byline, two columns, a footnote at the bottom of the first column
    g.fillStyle = 'rgba(28,26,24,0.85)'; g.fillRect(40, 30, w - 80, 4); g.fillRect(w / 2 - 150, 58, 300, 13); g.fillRect(w / 2 - 120, 80, 240, 13); g.fillStyle = 'rgba(28,26,24,0.6)'; g.fillRect(w / 2 - 100, 108, 200, 6); g.fillRect(40, 128, w - 80, 1.5);
    const cw = (w - 100) / 2;
    for (let col = 0; col < 2; col++) for (let i = 0, y = 146; y < h - (col ? 40 : 90); i++, y += 15) { const L = cw * (i % 9 === 8 ? 0.4 : 0.93 + r() * 0.07); bar(40 + col * (cw + 20), y, L, 5, 0.6); if (col === 0) lines.push([40, y, L]); }
    g.fillStyle = 'rgba(28,26,24,0.5)'; g.fillRect(40, h - 78, cw * 0.5, 1); bar(40, h - 68, cw * 0.95, 4, 0.5); bar(40, h - 56, cw * 0.7, 4, 0.5);
    lines.foot = [40, h - 70, cw];
  }
  g.strokeStyle = 'rgba(80,60,35,0.35)'; g.lineWidth = 1; g.strokeRect(0.5, 0.5, w - 1, h - 1);
  return (LT.sprites[key] = { k, w, h, lines });
};
// ---------- drawing ----------
// cam: {x, y, z} = the world point at the screen centre; L = table light 0..1; objs: [{kind, seed, x, y, r, w, h, lit:[i, t0], dim, tag}]
LT.view = (c, T, cam, L, objs, o = {}) => {
  c.fillStyle = '#0a0b0c'; c.fillRect(0, 0, WID, HEI);
  withCam(c, cam.x, cam.y, cam.z, () => {
    const tw = 3000, th = 1500;
    c.fillStyle = '#121315'; c.fillRect(-tw / 2 - 400, -th / 2 - 400, tw + 800, th + 800);
    const g = c.createLinearGradient(0, -th / 2 - 34, 0, th / 2 + 34); g.addColorStop(0, '#8c9298'); g.addColorStop(0.5, '#c9ced3'); g.addColorStop(1, '#6d7278'); c.fillStyle = g; c.fillRect(-tw / 2 - 34, -th / 2 - 34, tw + 68, th + 68);   // aluminium frame
    const lum = Math.round(lerp(18, 243, L)), tg = c.createRadialGradient(0, 0, 200, 0, 0, tw * 0.62);
    tg.addColorStop(0, `rgb(${lum},${Math.round(lum * 1.005)},${Math.min(255, Math.round(lum * 1.02))})`); tg.addColorStop(1, `rgb(${Math.round(lum * 0.88)},${Math.round(lum * 0.9)},${Math.round(lum * 0.93)})`);
    c.fillStyle = tg; c.fillRect(-tw / 2, -th / 2, tw, th);
    const r = rng(3); c.fillStyle = `rgba(150,160,170,${(0.05 * L).toFixed(3)})`; for (let i = 0; i < 260; i++) c.fillRect(-tw / 2 + r() * tw, -th / 2 + r() * th, 1.5, 1.5);   // diffuser dust
    objs.forEach(ob => {
      const sp = LT.paper(ob.kind, ob.seed, ob.w, ob.h);
      c.save(); c.translate(ob.x, ob.y); c.rotate(ob.r || 0);
      c.shadowColor = `rgba(0,0,0,${(0.25 * L).toFixed(3)})`; c.shadowBlur = 18; c.drawImage(sp.k, -sp.w / 2, -sp.h / 2, sp.w, sp.h); c.shadowBlur = 0;
      const lt = ob.lit && T >= ob.lit[1] ? E.out(seg(T, ob.lit[1], ob.lit[1] + 0.45)) : 0;
      if (lt > 0) {   // the line lights up: paper brightens around it, the rest dims, an underline draws under it
        const [lx, ly, ll] = ob.lit[0] === 'foot' ? sp.lines.foot : sp.lines[ob.lit[0]], x0 = -sp.w / 2 + lx, y0 = -sp.h / 2 + ly;
        c.fillStyle = `rgba(20,18,16,${(0.32 * lt).toFixed(3)})`; c.fillRect(-sp.w / 2, -sp.h / 2, sp.w, y0 - 8 + sp.h / 2); c.fillRect(-sp.w / 2, y0 + 16, sp.w, sp.h / 2 - y0 - 16);
        c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = `rgba(255,250,230,${(0.45 * lt).toFixed(3)})`; c.fillRect(x0 - 8, y0 - 8, ll + 16, 24); c.restore();
        c.fillStyle = LT.red; c.fillRect(x0, y0 + 11, ll * E.out(seg(T, ob.lit[1] + 0.1, ob.lit[1] + 0.6)), 2.5);
      }
      const dk = (1 - L) * 0.93 + (ob.dim ? ob.dim(T) : 0);
      if (dk > 0.005) { c.fillStyle = `rgba(6,7,8,${Math.min(0.95, dk).toFixed(3)})`; c.fillRect(-sp.w / 2, -sp.h / 2, sp.w, sp.h); }
      c.restore();
      if (ob.tag && L > 0.3) {   // the catalogue tag pinned under the object (moves with the table)
        const a = Math.min(1, (L - 0.3) / 0.4) * (ob.dim ? 1 - Math.min(1, ob.dim(T) * 1.4) : 1); c.save(); c.globalAlpha = a; c.translate(ob.x, ob.y + ob.h / 2 + 34);
        c.font = font(22, FONT.ar, 500); const tw2 = c.measureText(ob.tag).width + 30; c.fillStyle = 'rgba(20,21,23,0.86)'; c.fillRect(-tw2 / 2, -18, tw2, 36);
        arText(c, 0, ob.tag, 0, 8, { size: 22, wt: 500, color: '#E6E8EA', align: 'center', mode: 'pop', dur: 0 }); c.restore();
      }
    });
    if (o.world) o.world(c);
  });
};
// world → screen for a camera
LT.w2s = (cam, wx, wy) => [960 + (wx - cam.x) * cam.z, 540 + (wy - cam.y) * cam.z];
// a point on an object (u, v in its own px from the top-left) → world
LT.op = (ob, u, v) => { const x = u - ob.w / 2, y = v - ob.h / 2, cs = Math.cos(ob.r || 0), sn = Math.sin(ob.r || 0); return [ob.x + x * cs - y * sn, ob.y + x * sn + y * cs]; };
// the loupe: lands at t0 (fast ease-out, scale 1.35 → 1, soft shadow), lifts at t1; inside = the world again at mag×
LT.loupe = (c, T, cam, L, objs, d) => {
  if (T < d.t0 || T >= d.t1 + 0.4) return;
  const pin = E.out(seg(T, d.t0, d.t0 + 0.4)), pout = E.in(seg(T, d.t1, d.t1 + 0.4)), s = lerp(1.35, 1, pin) * lerp(1, 1.35, pout), a = pin * (1 - pout);
  if (a <= 0) return;
  const [sx, sy] = d.at || LT.w2s(cam, d.wx, d.wy), R = (d.R || 250) * s, Z = cam.z * (d.mag || 2.5);
  c.save(); c.globalAlpha = a;
  c.fillStyle = 'rgba(0,0,0,0.35)'; c.filter = 'blur(26px)'; c.beginPath(); c.arc(sx + 26 * s, sy + 34 * s, R + 50, 0, Math.PI * 2); c.fill(); c.filter = 'none';
  c.save(); c.beginPath(); c.arc(sx, sy, R, 0, Math.PI * 2); c.clip();
  LTBX.setTransform(1, 0, 0, 1, 0, 0); LT.view(LTBX, T, { x: d.wx - (sx - 960) / Z, y: d.wy - (sy - 540) / Z, z: Z }, L, objs, { world: d.world });
  c.drawImage(LTB, 0, 0);
  const iv = c.createRadialGradient(sx, sy, R * 0.7, sx, sy, R); iv.addColorStop(0, 'rgba(0,0,0,0)'); iv.addColorStop(1, 'rgba(0,0,0,0.28)'); c.fillStyle = iv; c.fillRect(sx - R, sy - R, 2 * R, 2 * R);
  c.restore();
  c.strokeStyle = 'rgba(235,240,245,0.22)'; c.lineWidth = 34; c.beginPath(); c.arc(sx, sy, R + 32, 0, Math.PI * 2); c.stroke();   // clear acrylic skirt
  c.strokeStyle = '#0c0d0f'; c.lineWidth = 24; c.beginPath(); c.arc(sx, sy, R + 10, 0, Math.PI * 2); c.stroke();                  // black ring
  c.strokeStyle = 'rgba(255,255,255,0.45)'; c.lineWidth = 3; c.beginPath(); c.arc(sx, sy, R + 18, Math.PI * 1.05, Math.PI * 1.6); c.stroke();   // bevel highlight
  c.restore();
};
// a reading card: anchor dot + ring on the object point, a red leader, a dark plate with a small label and the reading
LT.read = (c, T, t0, anchor, x, y, label, reading, o = {}) => {
  if (T < t0 || (o.until != null && T >= o.until)) return;
  const p = E.out(seg(T, t0, t0 + 0.4)), out = o.until != null ? 1 - seg(T, o.until - 0.2, o.until) : 1;
  c.save(); c.globalAlpha = out;
  if (anchor) { const [ax, ay] = anchor; c.fillStyle = LT.red; c.beginPath(); c.arc(ax, ay, 7, 0, Math.PI * 2); c.fill(); c.strokeStyle = LT.red; c.lineWidth = 2.5; c.beginPath(); c.arc(ax, ay, 20 * p, 0, Math.PI * 2); c.stroke();
    const k = E.out(seg(T, t0 + 0.05, t0 + 0.45)); c.beginPath(); c.moveTo(ax, ay); c.lineTo(lerp(ax, x, k), lerp(ay, y, k)); c.lineWidth = 2; c.stroke(); }
  if (T >= t0 + 0.3) { const q = E.out(seg(T, t0 + 0.3, t0 + 0.65)), size = o.size || 56;
    c.font = font(size, FONT.ar, 700); const w = Math.max(c.measureText(reading).width, 200) + 70, h = size * 2.3 + (label ? 30 : 0);
    const X1 = o.align === 'left' ? x + w : x, X0 = X1 - w, Y0 = y - h / 2;
    c.globalAlpha = out * q; c.fillStyle = LT.plate; c.fillRect(X0, Y0, w, h); c.fillStyle = LT.red; c.fillRect(X1 - 3, Y0, 3, h);
    if (label) arText(c, 0, label, X1 - 32, Y0 + 40, { size: 24, wt: 500, color: LT.grey, align: 'right', mode: 'pop', dur: 0 });
    arText(c, T, reading, X1 - 32, Y0 + (label ? 52 : 18) + size * 1.05, { size, wt: 700, color: o.color || LT.cream, align: 'right', times: t0 + 0.3, mode: 'rise', dur: 0.3 });
  }
  c.restore();
};
// the table switching off from the edges, leaving one object glowing (screen-space spot)
LT.spot = (c, x, y, r, q) => { if (q <= 0) return; const g = c.createRadialGradient(x, y, r * 0.75, x, y, r * 1.6); g.addColorStop(0, 'rgba(4,5,6,0)'); g.addColorStop(1, `rgba(4,5,6,${(0.94 * q).toFixed(3)})`); c.fillStyle = g; c.fillRect(0, 0, WID, HEI); };
