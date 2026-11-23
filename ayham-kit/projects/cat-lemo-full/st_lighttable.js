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
LT.paper = (ob) => {   // ob.doc = REAL content only (see the part's FACTS.md); lines = boxes of the body lines, for lighting/loupe
  const key = 'doc' + ob.seed; if (LT.sprites[key]) return LT.sprites[key];
  const w = ob.w, h = ob.h, d = ob.doc || {}, kind = ob.kind, S = LT.SS, k = mkCanvas(w * S, h * S), g = k.getContext('2d'), r = rng(ob.seed); g.scale(S, S);
  g.fillStyle = kind === 'journal' ? '#f2ecdf' : kind === 'card' ? '#f3ead2' : '#efe4cc'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(120,95,60,${(0.02 + r() * 0.05).toFixed(3)})`; g.fillRect(r() * w, r() * h, 1 + r() * 3, 1 + r() * 2); }
  const edge = g.createLinearGradient(0, 0, w, 0); edge.addColorStop(0, 'rgba(255,214,150,0.35)'); edge.addColorStop(0.06, 'rgba(255,214,150,0)'); edge.addColorStop(0.94, 'rgba(255,214,150,0)'); edge.addColorStop(1, 'rgba(255,214,150,0.35)'); g.fillStyle = edge; g.fillRect(0, 0, w, h);
  const INKT = 'rgba(24,22,20,0.93)', GRY = 'rgba(70,66,60,0.85)';
  const txt = (str, x, y, size, wt, col, align) => { g.font = font(size, FONT.mono, wt || 400); g.fillStyle = col || INKT; g.textAlign = align || 'left'; g.direction = 'ltr'; g.textBaseline = 'alphabetic'; g.fillText(str, x, y); };
  const wrap = (str, size, wt, maxW) => { g.font = font(size, FONT.mono, wt || 400); const out = []; let cur = ''; str.split(' ').forEach(wd => { const t = cur ? cur + ' ' + wd : wd; if (cur && g.measureText(t).width > maxW) { out.push(cur); cur = wd; } else cur = t; }); if (cur) out.push(cur); return out; };
  const lines = []; let y = 46;
  if (kind === 'letter') {
    (d.head || []).forEach((l, i) => { txt(l, w / 2, y, i ? 9 : 12, i ? 400 : 600, INKT, 'center'); y += i ? 13 : 17; });
    g.fillStyle = INKT; g.fillRect(30, y - 4, w - 60, 1.2); y += 22;
    txt(d.date || '', w - 32, y, 11, 400, INKT, 'right'); y += 26;
    (d.to || []).forEach(l => { txt(l, 32, y, 11); y += 15; }); y += 16;
    wrap(d.body || '', 11.5, 400, w - 64).forEach(l => { txt(l, 32, y, 11.5); g.font = font(11.5, FONT.mono, 400); lines.push([32, y - 9, g.measureText(l).width]); y += 18; });
    y += 18; (d.sig || []).forEach(l => { txt(l, 32, y, 11); y += 15; });
    [h / 3, 2 * h / 3].forEach(yy => { g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(0, yy, w, 1.5); g.fillStyle = 'rgba(90,70,40,0.18)'; g.fillRect(0, yy + 1.5, w, 2); });
  } else if (kind === 'card') {   // an archive index card: printed rule, typed list
    g.fillStyle = 'rgba(150,40,40,0.55)'; g.fillRect(0, 54, w, 1.5); g.fillStyle = 'rgba(70,110,150,0.22)'; for (let yy = 76; yy < h - 20; yy += 18) g.fillRect(0, yy, w, 1);
    (d.head || []).forEach((l, i) => { txt(l, 22, 26 + i * 15, 10.5, 600); });
    y = 92; (d.list || []).forEach(l => { txt(l, 30, y, 11); y += 18; }); y += 12;
    wrap(d.body || '', 11, 400, w - 52).forEach(l => { txt(l, 22, y, 11); g.font = font(11, FONT.mono, 400); lines.push([22, y - 9, g.measureText(l).width]); y += 18; });
  } else {   // the journal citation page
    txt('THE NEW ENGLAND JOURNAL OF MEDICINE', w / 2, 44, 13, 600, INKT, 'center'); g.fillStyle = INKT; g.fillRect(28, 54, w - 56, 2); g.fillRect(28, 59, w - 56, 0.8);
    txt(d.date || '', w / 2, 78, 9.5, 400, GRY, 'center'); y = 112;
    wrap(d.title || '', 15, 600, w - 70).forEach(l => { txt(l, w / 2, y, 15, 600, INKT, 'center'); y += 20; }); y += 8;
    wrap(d.authors || '', 10.5, 400, w - 70).forEach(l => { txt(l, w / 2, y, 10.5, 400, GRY, 'center'); y += 14; }); y += 14;
    g.fillStyle = 'rgba(28,26,24,0.35)'; g.fillRect(28, y - 8, w - 56, 0.8); y += 14;
    wrap(d.body || '', 10.5, 400, w - 64).forEach(l => { txt(l, 32, y, 10.5, 400, INKT); y += 15; });
    g.fillStyle = 'rgba(28,26,24,0.45)'; g.fillRect(28, h - 132, (w - 56) * 0.4, 0.8); let yf = h - 112; const fl = [];
    wrap(d.foot || '', 10.5, 400, w - 64).forEach(l => { txt(l, 32, yf, 10.5); g.font = font(10.5, FONT.mono, 400); fl.push([32, yf - 9, g.measureText(l).width]); yf += 15; });
    lines.foot = fl;
  }
  if (d.src) wrap(d.src, 8.5, 400, w - 48).forEach((l, i, A) => txt(l, 24, h - 14 - (A.length - 1 - i) * 11, 8.5, 400, GRY));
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
      const sp = LT.paper(ob);
      c.save(); c.translate(ob.x, ob.y); c.rotate(ob.r || 0);
      c.shadowColor = `rgba(0,0,0,${(0.25 * L).toFixed(3)})`; c.shadowBlur = 18; c.drawImage(sp.k, -sp.w / 2, -sp.h / 2, sp.w, sp.h); c.shadowBlur = 0;
      const lt = ob.lit && T >= ob.lit[1] ? E.out(seg(T, ob.lit[1], ob.lit[1] + 0.45)) : 0;
      if (lt > 0) {   // the lit lines (ob.lit = [first index | 'foot', t0, count]): paper brightens around them, the rest dims, underlines draw
        const L0 = ob.lit[0] === 'foot' ? sp.lines.foot : sp.lines.slice(ob.lit[0], ob.lit[0] + (ob.lit[2] || 1)), top = -sp.h / 2 + L0[0][1] - 6, bot = -sp.h / 2 + L0[L0.length - 1][1] + 16;
        c.fillStyle = `rgba(20,18,16,${(0.3 * lt).toFixed(3)})`; c.fillRect(-sp.w / 2, -sp.h / 2, sp.w, top + sp.h / 2); c.fillRect(-sp.w / 2, bot, sp.w, sp.h / 2 - bot);
        L0.forEach(([lx, ly, ll], i) => { const x0 = -sp.w / 2 + lx, y0 = -sp.h / 2 + ly;
          c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = `rgba(255,250,230,${(0.4 * lt).toFixed(3)})`; c.fillRect(x0 - 4, y0 - 4, ll + 8, 17); c.restore();
          c.fillStyle = LT.red; c.fillRect(x0, y0 + 12, ll * E.out(seg(T, ob.lit[1] + i * 0.12, ob.lit[1] + i * 0.12 + 0.4)), 2); });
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
  if (T >= t0) { const q = E.out(seg(T, t0, t0 + 0.3)), size = o.size || 56;
    c.font = font(size, FONT.ar, 700); const w = Math.max(c.measureText(reading).width, 200) + 70, h = size * 2.3 + (label ? 30 : 0);
    const X1 = o.align === 'left' ? x + w : x, X0 = X1 - w, Y0 = y - h / 2;
    c.globalAlpha = out * q; c.fillStyle = LT.plate; c.fillRect(X0, Y0, w, h); c.fillStyle = LT.red; c.fillRect(X1 - 3, Y0, 3, h);
    if (label) arText(c, 0, label, X1 - 32, Y0 + 40, { size: 24, wt: 500, color: LT.grey, align: 'right', mode: 'pop', dur: 0 });
    arText(c, T, reading, X1 - 32, Y0 + (label ? 52 : 18) + size * 1.05, { size, wt: 700, color: o.color || LT.cream, align: 'right', times: o.times || t0, mode: 'rise', dur: 0.22 });
  }
  c.restore();
};
// the table switching off from the edges, leaving one object glowing (screen-space spot)
LT.spot = (c, x, y, r, q) => { if (q <= 0) return; const g = c.createRadialGradient(x, y, r * 0.75, x, y, r * 1.6); g.addColorStop(0, 'rgba(4,5,6,0)'); g.addColorStop(1, `rgba(4,5,6,${(0.94 * q).toFixed(3)})`); c.fillStyle = g; c.fillRect(0, 0, WID, HEI); };
