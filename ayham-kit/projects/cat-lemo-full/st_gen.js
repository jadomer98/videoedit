// st_gen.js — generic data-driven shots for p5–p9 (cheap to write per part): engraving plates, investigation memo boards,
// and a style burst for ANY shape list (one shape, seven renderers, hard right→left wipes). Uses st_engrave / st_vinv /
// st_blueprint / st_thermal helpers. Every time argument is a timeline second (CapCut word start).
'use strict';
const G = {};
// ---- ENGRAVING plate: emblem + title cut word by word (+ optional roundel and red wash) ----
// o: {emblem:'court'|'cabinet'|'factory'|'tower', title:[str, [times]], title2:[str,[times]], round:{at, kind:'book'|'report'|'part', label, lt, x}, wash:t}
G.eng = (o) => (c, T, s) => {
  EN.sheet(c); const p = seg(T, s.t0, s.t0 + 1.6);
  if (o.emblem === 'court') EN.court(c, p);
  else if (o.emblem === 'tower') EN.tower(c, 760, 300, 400, 560, p);
  else if (o.emblem === 'factory') EN.factory(c, p);
  else if (o.emblem === 'cabinet') EN.cabinet(c, 720, 300, 480, 520, (o.opens || []).map(t => seg(T, t, t + 0.6)), p);
  if (o.wash != null && o.emblem === 'factory') { const y = 760, roof = [[300, y]]; for (let i = 0; i < 6; i++) roof.push([300 + i * 220, y - 220], [300 + i * 220 + 176, y - 330], [300 + (i + 1) * 220, y - 220]); roof.push([1620, y]); EN.wash(c, T, o.wash, roof, 900, 600, 'rgba(196,52,38,0.42)', 1.0); }
  if (o.round) { const r = o.round, x = r.x ?? 1450; EN.bookText = r.text; EN.roundel(c, T, x, 480, 220, r.at, (cc) => { EN[r.kind](cc); if (r.wash != null) EN.wash(cc, T, r.wash, [[-160, -120], [160, -120], [160, 120], [-160, 120]], 0, 0); }, { fx: 960, fy: 600 });
    if (r.label) arText(c, T, r.label, x, 790, { size: 42, fam: FONT.serif, wt: 700, color: EN.ink, align: 'center', times: r.lt ?? r.at, mode: 'scan', dur: 0.45 }); }
  if (o.title) arText(c, T, o.title[0], WID / 2, 962, { size: 56, fam: FONT.serif, wt: 700, color: EN.ink, align: 'center', times: o.title[1], mode: 'scan', dur: 0.45, edge: '#7a5a30' });
  if (o.title2) arText(c, T, o.title2[0], WID / 2, o.emblem === 'cabinet' ? 200 : 150, { size: 46, fam: FONT.serif, wt: 700, color: EN.ink, align: 'center', times: o.title2[1], mode: 'scan', dur: 0.45, edge: '#7a5a30' });
};
// ---- INVESTIGATION board: a document card (title, two columns or a list of lines) + optional statement and photo ----
// o: {tag, title, cols:[a,b] | lines:[[text, t, mark]], heads:[t,t], hl:[[col,t]], big:[str,t], sub:[str,t], strike:[t0], photo:{img, tag, at, ring:[u,v,t]}, link:t, grey:t}
G.vib = (o) => (c, T, s) => {
  VI.bg(c);
  const M = o.photo ? { x: 1020, y: 170, w: 780, h: 700 } : { x: 1000, y: 150, w: 800, h: 740 };
  c.save(); c.fillStyle = VI.paper; c.fillRect(M.x, M.y, M.w, M.h); c.restore(); VI.tag(c, M.x + M.w, M.y - 12, o.tag || 'وثيقة');
  arText(c, 0, o.title, M.x + M.w - 40, M.y + 70, { size: 44, wt: 700, color: VI.pink, align: 'right', mode: 'pop', dur: 0 });
  c.save(); c.fillStyle = 'rgba(29,29,27,0.65)'; c.fillRect(M.x + 40, M.y + 96, M.w - 80, 2); c.restore();
  if (o.lines) o.lines.forEach(([str, t, mark], i) => {
    const y = M.y + 190 + i * 120;
    c.save(); c.fillStyle = 'rgba(29,29,27,0.35)'; c.fillRect(M.x + 40, y + 34, M.w - 80, 2); c.restore();
    if (T >= t) { arText(c, T, str, M.x + M.w - 50, y, { size: 54, wt: 700, color: VI.pink, align: 'right', times: t, mode: 'pop', dur: 0.1 });
      if (mark === 'hl') VI.hl(c, T, M.x + 40, y - 56, M.w - 80, 76, t + 0.15);
      if (mark === 'x') VI.strike(c, M.x + 60, M.x + M.w - 60, y - 18, E.io(seg(T, t + 0.4, t + 0.9))); }
  });
  else { const r = rng(5), cw = (M.w - 90) / 2;
    (o.cols || ['', '']).forEach((name, i) => { const cx = M.x + M.w - 40 - i * (cw + 10);
      arText(c, 0, name, cx, M.y + 150, { size: 30, wt: 700, color: VI.pink, align: 'right', mode: 'pop', dur: 0 });
      for (let k = 0; k < 9; k++) { const lw = cw * (0.55 + r() * 0.4); c.save(); c.fillStyle = 'rgba(29,29,27,0.42)'; c.fillRect(cx - lw, M.y + 190 + k * 38, lw, 9); c.restore(); }
      (o.hl || []).filter(h => h[0] === i).forEach(h => VI.hl(c, T, cx - cw, M.y + 180 + (h[2] || 0) * 38, cw, 30 + (h[3] || 2) * 38, h[1])); }); }
  VI.flash(c, T, s.t0, M.x, M.y, M.w, M.h);
  let ring = null;
  if (o.photo && T >= o.photo.at) {
    const P = { x: 120, y: 250, w: 840, h: 520 }, map = VI.photo(c, IMG(o.photo.img), P.x, P.y, P.w, P.h, T, o.photo.at, s.t1, { s: 1.05 });
    VI.tag(c, P.x + P.w, P.y - 12, o.photo.tag || 'صورة'); VI.flash(c, T, o.photo.at, P.x, P.y, P.w, P.h);
    if (o.photo.ring) { const [u, v, t] = o.photo.ring, [rx, ry] = map(u, v); VI.ring(c, T, rx, ry, 90, t); ring = [rx + 90, ry]; }
  }
  if (ring && o.link != null) { const g = o.grey != null ? E.io(seg(T, o.grey, o.grey + 0.6)) : 0; VI.link(c, [M.x + 40, M.y + 230], ring, E.out(seg(T, o.link, o.link + 0.6)), { col: g < 0.5 ? VI.red : VI.tick, dash: g < 0.5 ? [12, 8] : [5, 9] }); }
  const bx = o.photo ? 960 : 900;
  if (o.big) arText(c, T, o.big[0], bx - 60, o.photo ? 880 : 500, { size: 70, wt: 700, color: VI.text, align: 'right', times: o.big[1], mode: 'pop', dur: 0.12 });
  if (o.sub) arText(c, T, o.sub[0], bx - 60, o.photo ? 950 : 580, { size: 40, wt: 500, color: VI.text2, align: 'right', times: o.sub[1], mode: 'pop', dur: 0.12 });
};
// ---- STYLE BURST for any shape: shape = {body:[pts], dark:[[pts]...] (wheels/holes), light:[[pts]...] (glass/highlights)} in screen coords ----
G.burst = (shape, words, times) => {
  const B = shape.body, D = shape.dark || [], Lg = shape.light || [];
  const sm = mkCanvas(240, 135), sx = sm.getContext('2d', { willReadFrequently: true });
  const ys = B.map(p => p[1]), top = Math.min(...ys), bot = Math.max(...ys);
  const R = [
    (c) => { const v = BP.view(960, 540, 1); BP.sheet(c, v, { block: false }); c.save(); BP.style(c); c.lineWidth = 3.2; PT.path(c, B, true); c.stroke(); c.lineWidth = 2; D.concat(Lg).forEach(q => { PT.path(c, q, true); c.stroke(); }); c.setLineDash([26, 8, 4, 8]); c.lineWidth = 1; c.beginPath(); c.moveTo(200, bot + 30); c.lineTo(1720, bot + 30); c.stroke(); c.restore(); },
    (c) => { EN.sheet(c); EN.hatch(c, B, -0.45, 7, 2.4, 1, (x, y) => 0.25 + 0.75 * clamp((y - top) / (bot - top))); EN.hatch(c, B, 0.6, 9, 1.8, 1, (x, y) => clamp((y - (top + bot) / 2) / (bot - top))); Lg.forEach(g => EN.hatch(c, g, 0.2, 5, 1.6, 1, () => 0.4)); EN.outline(c, B, 3.4); D.forEach(w => { EN.hatch(c, w, 0.9, 4, 2.2, 1); EN.outline(c, w, 3); }); },
    (c, T) => { TH.render(c, T, (tc) => { const g = tc.createLinearGradient(0, 0, 0, HEI); g.addColorStop(0, TH.g(-10)); g.addColorStop(1, TH.g(8)); tc.fillStyle = g; tc.fillRect(0, 0, WID, HEI); PT.path(tc, B, true); const gb = tc.createLinearGradient(0, top, 0, bot); gb.addColorStop(0, TH.g(30)); gb.addColorStop(1, TH.g(14)); tc.fillStyle = gb; tc.fill(); D.forEach(q => { PT.path(tc, q, true); tc.fillStyle = TH.g(40); tc.fill(); }); Lg.forEach(q => { PT.path(tc, q, true); tc.fillStyle = TH.g(-2); tc.fill(); }); }); TH.scale(c); },
    (c) => { c.fillStyle = '#F2ECE0'; c.fillRect(0, 0, WID, HEI); const bp = new Path2D(); B.forEach((p, i) => i ? bp.lineTo(p[0], p[1]) : bp.moveTo(p[0], p[1])); bp.closePath();
      const dots = (col, dx, dy, tone, inside) => { c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = col; for (let y = 100; y < 1000; y += 13) for (let x = 100; x < 1820; x += 13) { const t = tone(x, y); if (t <= 0.03 || (inside && !c.isPointInPath(bp, x, y))) continue; c.beginPath(); c.arc(x + dx, y + dy, 6.4 * Math.sqrt(t), 0, Math.PI * 2); c.fill(); } c.restore(); };
      dots('#FFE800', 0, 0, (x, y) => 0.55 * clamp(1 - Math.hypot(x - 1450, y - 280) / 520), false); dots('#FF48B0', 7, -5, (x, y) => 0.4 + 0.45 * clamp((y - top) / (bot - top)), true); dots('#0078BF', -6, 4, (x, y) => y > bot + 10 ? 0.4 : 0, false);
      c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = '#0078BF'; D.forEach(q => { PT.path(c, q, true); c.fill(); }); c.restore(); },
    (c) => { const k = 240 / WID; sx.setTransform(1, 0, 0, 1, 0, 0); let g = sx.createLinearGradient(0, 0, 0, 135); g.addColorStop(0, '#1a1a1a'); g.addColorStop(1, '#4a4a4a'); sx.fillStyle = g; sx.fillRect(0, 0, 240, 135);
      sx.setTransform(k, 0, 0, k, 0, 0); PT.path(sx, B, true); g = sx.createLinearGradient(0, top, 0, bot); g.addColorStop(0, '#dcdcdc'); g.addColorStop(1, '#6a6a6a'); sx.fillStyle = g; sx.fill(); D.forEach(q => { PT.path(sx, q, true); sx.fillStyle = '#101010'; sx.fill(); }); Lg.forEach(q => { PT.path(sx, q, true); sx.fillStyle = '#383838'; sx.fill(); });
      const id = sx.getImageData(0, 0, 240, 135), d = id.data, BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
      for (let y = 0; y < 135; y++) for (let x = 0; x < 240; x++) { const i = (y * 240 + x) * 4, on = d[i] / 255 > (BAY[(y % 4) * 4 + x % 4] + 0.5) / 16; d[i] = on ? 244 : 11; d[i + 1] = on ? 241 : 12; d[i + 2] = on ? 234 : 14; }
      sx.putImageData(id, 0, 0); c.save(); c.imageSmoothingEnabled = false; c.drawImage(sm, 0, 0, WID, HEI); c.restore(); },
    (c) => { c.fillStyle = '#0d0b10'; c.fillRect(0, 0, WID, HEI); const r = rng(77), J = ['#7a1e1e', '#1d3b7a', '#a8721c', '#1f5e3c', '#4b2266', '#8a2a1c'];
      const cell = (x, y, w, h) => [[x + r() * 14, y + r() * 14], [x + w - r() * 14, y + r() * 14], [x + w - r() * 14, y + h - r() * 14], [x + r() * 14, y + h - r() * 14]];
      c.save(); c.globalAlpha = 0.5; for (let y = 0; y < HEI; y += 120) for (let x = 0; x < WID; x += 140) { PT.path(c, cell(x, y, 140, 120), true); c.fillStyle = J[Math.floor(r() * J.length)]; c.fill(); c.strokeStyle = '#050405'; c.lineWidth = 7; c.stroke(); } c.restore();
      c.save(); PT.path(c, B, true); c.clip(); for (let y = top - 20; y < bot + 20; y += 70) for (let x = 200; x < 1720; x += 90) { PT.path(c, cell(x, y, 90, 70), true); c.fillStyle = ['#b3261e', '#d93a2b', '#8f1d17', '#c9452f'][Math.floor(r() * 4)]; c.fill(); c.strokeStyle = '#0a0808'; c.lineWidth = 6; c.stroke(); } c.restore();
      Lg.forEach(g => { PT.path(c, g, true); c.fillStyle = '#6fa6c9'; c.fill(); }); c.strokeStyle = '#050405'; c.lineWidth = 12; PT.path(c, B, true); c.stroke(); D.forEach(w => { PT.path(c, w, true); c.fillStyle = '#141018'; c.fill(); c.stroke(); }); },
    (c) => { c.fillStyle = '#ECE6DA'; c.fillRect(0, 0, WID, HEI);
      [[0.10, 520, 70], [0.16, 600, 90], [0.24, 690, 60]].forEach(([a, y0, amp], i) => { c.fillStyle = `rgba(40,40,44,${a})`; c.beginPath(); c.moveTo(0, HEI); for (let x = 0; x <= WID; x += 20) c.lineTo(x, y0 - amp * noise1(x / 260 + i * 4, 9 + i) - 40 * noise1(x / 60, 3 + i)); c.lineTo(WID, HEI); c.fill(); });
      c.fillStyle = 'rgba(196,58,43,0.85)'; c.beginPath(); c.arc(1560, 230, 80, 0, Math.PI * 2); c.fill();
      c.fillStyle = 'rgba(30,30,32,0.35)'; PT.path(c, B, true); c.fill(); c.strokeStyle = '#151517'; c.lineCap = 'round';
      for (let i = 1; i <= B.length; i++) { const a = B[i - 1], b = B[i % B.length]; c.lineWidth = 3 + 7 * noise1(i * 0.37, 5); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); }
      D.forEach(w => { c.fillStyle = 'rgba(20,20,22,0.8)'; PT.path(c, w, true); c.fill(); }); },
  ];
  return (c, T, s) => {
    const dt = (s.t1 - s.t0) / R.length, i = Math.min(R.length - 1, Math.floor((T - s.t0) / dt)), lt = T - s.t0 - i * dt;
    if (i > 0 && lt < 0.25) { R[i - 1](c, T); const edge = WID * (1 - E.io(lt / 0.25)); c.save(); c.beginPath(); c.rect(edge, 0, WID - edge, HEI); c.clip(); R[i](c, T); c.restore(); c.save(); c.fillStyle = '#fff'; c.fillRect(edge - 2, 0, 4, HEI); c.restore(); }
    else R[i](c, T);
    resetCtx(c);
    if (words) arText(c, T, words, WID / 2, 1000, { size: 64, wt: 700, color: '#F4F1EA', align: 'center', times, mode: 'rise', dur: 0.25, plate: 'rgba(10,10,12,0.85)', bar: '#D93A2B' });
  };
};
// shapes for bursts (screen coords, centred)
G.SH = {
  cube: (() => { const c = [960, 560], s = 230, h = 130; const T = [[c[0], c[1] - s * 0.9], [c[0] + s, c[1] - s * 0.45], [c[0], c[1]], [c[0] - s, c[1] - s * 0.45]];
    const body = [T[0], T[1], [T[1][0], T[1][1] + s], [c[0], c[1] + s], [T[3][0], T[3][1] + s], T[3]]; return { body, light: [T], dark: [[T[2], T[1], [T[1][0], T[1][1] + s], [c[0], c[1] + s]]] }; })(),
};
G.SH.cloud = (() => { const lobes = [[760, 520, 150], [930, 450, 200], [1120, 480, 170], [1260, 560, 120], [640, 600, 110], [960, 600, 220]];
  const body = []; for (let i = 0; i < 160; i++) { const a = i / 160 * Math.PI * 2, dx = Math.cos(a), dy = Math.sin(a); let best = 0;
    for (const [x, y, r] of lobes) { const ox = 960 - x, oy = 560 - y, b = ox * dx + oy * dy, cc = ox * ox + oy * oy - r * r, disc = b * b - cc; if (disc >= 0) best = Math.max(best, -b + Math.sqrt(disc)); }
    body.push([960 + dx * best, Math.min(700, 560 + dy * best)]); }
  return { body, light: [], dark: [[[700, 760], [730, 820], [690, 880]], [[930, 760], [960, 830], [920, 900]], [[1160, 760], [1190, 820], [1150, 880]]] }; })();
