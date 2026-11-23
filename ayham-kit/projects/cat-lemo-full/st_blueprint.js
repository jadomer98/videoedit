// st_blueprint.js — Blueprint look (Lemo style "blueprint"), Canvas 2D.
// White line work on a deep Prussian-blue cyanotype sheet, drawn in drafting order (centre lines → outlines → detail →
// hidden lines → dimensions → balloons → labels). Line width on screen = w · zoom^0.65. One non-blue colour: the thread red,
// only for the thing that matters (the fuel tank, the deadline). Arabic labels in Plex Sans Arabic, written on right→left.
'use strict';
const BP = { ink: '#E7F0F9', dim: 'rgba(231,240,249,0.55)', red: '#D93A2B', table: '#0B0F16' };
STYLES.blueprint = { tr: 'cut', post: (c, T) => { grain(c, T, 0.035); vignette(c, 0.55); } };

// the sheet (world coords = screen coords at zoom 1); texture cached once, drawn under the camera so it zooms with the lines
BP.SX = -260; BP.SY = -220; BP.SW = 2440; BP.SH = 1520;
BP.tex = (() => {
  const k = mkCanvas(BP.SW, BP.SH), c = k.getContext('2d'), r = rng(31);
  const g = c.createLinearGradient(0, 0, BP.SW, BP.SH); g.addColorStop(0, '#102454'); g.addColorStop(0.5, '#173670'); g.addColorStop(1, '#0f2250');
  c.fillStyle = g; c.fillRect(0, 0, BP.SW, BP.SH);
  for (let i = 0; i < 300; i++) {   // mottled coating
    const x = r() * BP.SW, y = r() * BP.SH, rad = 60 + r() * 280, dark = r() < 0.55, m = c.createRadialGradient(x, y, 0, x, y, rad);
    m.addColorStop(0, dark ? 'rgba(6,14,40,0.18)' : 'rgba(70,120,200,0.10)'); m.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = m; c.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }
  for (let i = 0; i < 46; i++) { const y = r() * BP.SH; c.fillStyle = `rgba(${r() < 0.5 ? '8,16,44' : '90,140,210'},${0.025 + r() * 0.04})`; c.fillRect(0, y, BP.SW, 1 + r() * 3); }
  for (let i = 0; i < 6000; i++) { c.fillStyle = `rgba(200,225,255,${r() * 0.07})`; c.fillRect(r() * BP.SW, r() * BP.SH, 1 + r() * 2, 1); }
  [[BP.SW * 0.53, 0, BP.SW * 0.53, BP.SH], [0, BP.SH * 0.46, BP.SW, BP.SH * 0.46]].forEach(([x1, y1, x2, y2]) => {   // fold creases
    c.strokeStyle = 'rgba(170,205,245,0.10)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
    c.strokeStyle = 'rgba(4,10,30,0.25)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x1 + 3, y1 + 3); c.lineTo(x2 + 3, y2 + 3); c.stroke();
  });
  const e = c.createRadialGradient(BP.SW / 2, BP.SH / 2, BP.SH * 0.3, BP.SW / 2, BP.SH / 2, BP.SW * 0.62);   // bleached edges
  e.addColorStop(0, 'rgba(0,0,0,0)'); e.addColorStop(1, 'rgba(110,150,210,0.16)'); c.fillStyle = e; c.fillRect(0, 0, BP.SW, BP.SH);
  return k;
})();
// camera: world point (cx,cy) at screen centre, zoom z. S(p) maps world → screen for labels drawn after the camera.
BP.view = (cx, cy, z) => ({ cx, cy, z, S: (p) => [(p[0] - cx) * z + WID / 2, (p[1] - cy) * z + HEI / 2] });
BP.sheet = (c, v, o = {}) => {
  c.fillStyle = BP.table; c.fillRect(0, 0, WID, HEI);
  withCam(c, v.cx, v.cy, v.z, () => {
    c.save(); c.shadowColor = 'rgba(0,0,0,0.7)'; c.shadowBlur = 40; c.drawImage(BP.tex, BP.SX, BP.SY); c.restore();
    BP.lw(c, v, 1.6); c.strokeStyle = BP.dim; c.strokeRect(46, 46, WID - 92, HEI - 92);    // border rule + hairline
    BP.lw(c, v, 0.8); c.strokeRect(58, 58, WID - 116, HEI - 116);
    if (o.block !== false) { BP.lw(c, v, 1.2); c.strokeRect(1380, 890, 482, 132); c.beginPath(); c.moveTo(1380, 936); c.lineTo(1862, 936); c.moveTo(1620, 936); c.lineTo(1620, 1022); c.stroke(); }
  });
};
BP.lw = (c, v, w) => { c.lineWidth = w * Math.pow(v.z, 0.65) / v.z; };
BP.style = (c, col = BP.ink) => { c.strokeStyle = col; c.lineCap = 'round'; c.lineJoin = 'round'; c.shadowColor = 'rgba(231,240,249,0.45)'; c.shadowBlur = 3; };
// draw a list of polylines staggered over [t0,t1]: items = [{pts, closed, w, dash, col}]
BP.layer = (c, v, T, t0, t1, items) => {
  const n = items.length;
  items.forEach((it, i) => {
    const a = lerp(t0, t1, i / n * 0.7), b = a + (t1 - t0) * 0.3 + (t1 - t0) * 0.7 / n;
    const p = it.p ?? E.out(seg(T, a, b)); if (p <= 0) return;
    c.save(); BP.style(c, it.col); BP.lw(c, v, it.w || 2);
    if (it.dash) c.setLineDash(it.dash.map(d => d / v.z * Math.pow(v.z, 0.65)));
    PT.path(c, PT.cut(it.pts, p, it.closed), false); c.stroke();
    c.restore();
  });
};
// the whole car as layered drawing items, already placed by X (local → world)
BP.carItems = (X, o = {}) => {
  const t = (pts) => PT.tf(pts, X);
  const centre = [{ pts: t([[195, -200], [195, 30]]), w: 0.9, dash: [26, 8, 4, 8] }, { pts: t([[778, -200], [778, 30]]), w: 0.9, dash: [26, 8, 4, 8] },
    { pts: t([[-60, 0], [1060, 0]]), w: 1.2 }];
  const outline = [{ pts: t(PT.body), closed: true, w: 3.2 }, { pts: t(PT.wheel(PT.WF)), closed: true, w: 2.6 }, { pts: t(PT.wheel(PT.WR)), closed: true, w: 2.6 }];
  const detail = [{ pts: t(PT.glassF), closed: true, w: 2 }, { pts: t(PT.glassR), closed: true, w: 2 }, ...PT.doors.map(d => ({ pts: t(d), w: 1.6 })),
    { pts: t(PT.belt), w: 1.25 }, { pts: t(PT.bumpF), closed: true, w: 2 }, { pts: t(PT.bumpR), closed: true, w: 2 },
    { pts: t(PT.hub(PT.WF)), closed: true, w: 1.25 }, { pts: t(PT.hub(PT.WR)), closed: true, w: 1.25 }];
  const hidden = [{ pts: t(PT.engine), closed: true, w: 1.25, dash: [10, 7] }, { pts: t(PT.floor), w: 1.25, dash: [10, 7] },
    { pts: t(PT.diff), closed: true, w: 1.6, dash: [10, 7] }, { pts: t(PT.neck), w: 1.6, dash: [10, 7] }, ...PT.bolts.map(b => ({ pts: t(b), w: 2 }))];
  return { centre, outline, detail, hidden };
};
// hatch a closed polygon (world coords) with 45° lines, spacing in world units
BP.hatch = (c, v, pts, sp, p = 1, col = BP.ink) => {
  if (p <= 0) return;
  const xs = pts.map(q => q[0]), ys = pts.map(q => q[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  c.save(); PT.path(c, pts, true); c.clip(); BP.style(c, col); BP.lw(c, v, 0.9);
  const n = Math.ceil((x1 - x0 + y1 - y0) / sp);
  c.beginPath(); for (let i = 0; i < n * p; i++) { const d = x0 - (y1 - y0) + i * sp; c.moveTo(d, y1); c.lineTo(d + (y1 - y0), y0); } c.stroke(); c.restore();
};
// screen-space annotations
BP.label = (c, T, str, x, y, t0, o = {}) => arText(c, T, str, x, y, { size: o.size || 40, wt: o.wt || 600, color: o.color || BP.ink, align: o.align || 'right', times: t0, mode: 'scan', dur: o.dur || 0.45, edge: '#ffffff', out: o.out, shadow: 'rgba(5,15,40,0.9)', shadowBlur: 10, plate: o.plate ? 'rgba(14,32,76,0.92)' : undefined });
BP.leader = (c, a, b, p = 1, col = BP.ink) => { if (p <= 0) return; c.save(); BP.style(c, col); c.lineWidth = 1.6; PT.stroke(c, [a, [b[0], b[1]]], p); c.fillStyle = col; c.beginPath(); c.arc(a[0], a[1], 4, 0, Math.PI * 2); c.fill(); c.restore(); };
BP.balloon = (c, T, x, y, n, t0) => {
  if (T < t0) return; const p = E.out(seg(T, t0, t0 + 0.35));
  c.save(); BP.style(c); c.lineWidth = 1.8; c.beginPath(); c.arc(x, y, 24, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * p); c.stroke();
  if (p > 0.6) mono(c, String(n), x, y + 8, { size: 24, color: BP.ink, align: 'center', fam: FONT.mono, wt: 600, track: 0 });
  c.restore();
};
// dimension between screen points a and b (horizontal), offset line at y; label centred below/above
BP.dimH = (c, T, ax, bx, y, ext0, label, t0, o = {}) => {
  if (T < t0) return; const p = E.out(seg(T, t0, t0 + 0.5));
  c.save(); BP.style(c); c.lineWidth = 1.5;
  c.beginPath(); c.moveTo(ax, ext0); c.lineTo(ax, y + 14); c.moveTo(bx, ext0); c.lineTo(bx, y + 14); c.stroke();
  const m = (ax + bx) / 2, h = Math.abs(bx - ax) / 2 * p;
  c.beginPath(); c.moveTo(m - h, y); c.lineTo(m + h, y); c.stroke();
  if (p > 0.95) { c.fillStyle = BP.ink; [[ax, 1], [bx, -1]].forEach(([x, s]) => { const d = ax < bx ? s : -s; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 16 * d, y - 6); c.lineTo(x + 16 * d, y + 6); c.closePath(); c.fill(); }); }
  c.restore();
  if (label) BP.label(c, T, label, m, y + (o.below === false ? -22 : 52), t0 + 0.2, { align: 'center', size: o.size || 40, color: o.color });
};
// a fat outline arrow (blueprint convention for a force), from screen point a towards b, drawn at progress p
BP.force = (c, a, b, p, col = BP.ink) => {
  if (p <= 0) return; const ang = Math.atan2(b[1] - a[1], b[0] - a[0]), L = Math.hypot(b[0] - a[0], b[1] - a[1]) * p, w = 22, hl = 46, hw = 48;
  c.save(); c.translate(a[0], a[1]); c.rotate(ang); BP.style(c, col); c.lineWidth = 2.4;
  c.beginPath(); c.moveTo(0, -w); c.lineTo(L - hl, -w); c.lineTo(L - hl, -hw); c.lineTo(L, 0); c.lineTo(L - hl, hw); c.lineTo(L - hl, w); c.lineTo(0, w); c.closePath(); c.stroke();
  c.restore();
};
// a hand-drawn tick (white), drawn on at p
BP.tick = (c, x, y, s, p) => { if (p <= 0) return; c.save(); BP.style(c); c.lineWidth = 4; PT.stroke(c, [[x - s, y], [x - s * 0.35, y + s * 0.6], [x + s, y - s * 0.8]], p); c.restore(); };
