// st_satbrief.js — Satellite Briefing (Lemo style "satellite-briefing"), Canvas 2D.
// The ground is a photograph (NASA Blue Marble NG, public domain; Sentinel-2 cloudless 2016 by EOX, CC BY 4.0). Nothing on the ground is
// drawn. Hairlines are what the analyst measured: thin, white, with a dark halo, on real coordinates (lon/lat → screen through ONE camera).
// The grade moves with the story (true colour at orbit, grey for the analysis, colour back only where the story turns). Scale is the camera:
// log-space zoom, altitude readout + scale bar from the same camera. One reading per screen in amber; the claim layer in map blue.
'use strict';
const SB = { mark: '#F2F5F6', acc: '#FFBE55', claim: 'rgb(46,112,206)', red: '#D93A2B', halo: 'rgba(0,0,0,0.62)', base: '#070B0E' };
STYLES.satbrief = { tr: 'cut', post: (c, T) => { vignette(c, 0.42); grain(c, T, 0.05); } };
// plates: [file, lon0, lat0, lon1, lat1] (equirectangular, north up)
SB.PLATES = { region: ['p6/bm_region.jpg', 96, 6, 116, 26], detail: ['p6/s2_detail.jpg', 105.9, 16.4, 106.5, 17.0] };
SB.cache = {};
SB.plate = (key) => {   // {col, grey} canvases: the analyst grade (luminance, local contrast, blue-black → cool silver, a fifth of the chroma)
  if (SB.cache[key]) return SB.cache[key];
  const [f, lon0, lat0, lon1, lat1] = SB.PLATES[key], im = IMG(f);
  if (!im.complete || !im.naturalWidth) return null;
  const w = im.naturalWidth, h = im.naturalHeight, col = mkCanvas(w, h), grey = mkCanvas(w, h), cg = col.getContext('2d'), gg = grey.getContext('2d');
  const feather = key !== 'region';
  const paint = (g, filter) => { g.filter = filter; g.drawImage(im, 0, 0); g.filter = 'none';
    if (feather) { g.globalCompositeOperation = 'destination-in'; const m = 0.08;
      const gx = g.createLinearGradient(0, 0, w, 0); gx.addColorStop(0, 'rgba(0,0,0,0)'); gx.addColorStop(m, '#000'); gx.addColorStop(1 - m, '#000'); gx.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gx; g.fillRect(0, 0, w, h);
      const gy = g.createLinearGradient(0, 0, 0, h); gy.addColorStop(0, 'rgba(0,0,0,0)'); gy.addColorStop(m, '#000'); gy.addColorStop(1 - m, '#000'); gy.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gy; g.fillRect(0, 0, w, h);
      g.globalCompositeOperation = 'source-over'; } };
  paint(cg, 'saturate(1.15) contrast(1.05)');
  paint(gg, 'saturate(0.2) contrast(1.35) brightness(0.92)');
  gg.globalCompositeOperation = 'source-atop'; gg.fillStyle = 'rgba(30,48,66,0.22)'; gg.fillRect(0, 0, w, h); gg.globalCompositeOperation = 'source-over';
  return (SB.cache[key] = { col, grey, lon0, lat0, lon1, lat1 });
};
// camera {lon, lat, ppd (screen px per degree)}; keys [[t, lon, lat, ppd], ...]: lon/lat eased, distance in LOG space; holds creep 2.5 %
SB.cam = (T, keys, creepFrom, creepTo) => {
  let a = keys[0], b = keys[0], u = 0;
  for (let i = 1; i < keys.length; i++) { if (T < keys[i][0]) { a = keys[i - 1]; b = keys[i]; u = E.io(seg(T, a[0], b[0])); break; } a = b = keys[i]; }
  const creep = 1 + 0.025 * seg(T, creepFrom ?? keys[0][0], creepTo ?? keys[keys.length - 1][0] + 8);
  return { lon: lerp(a[1], b[1], u), lat: lerp(a[2], b[2], u), ppd: Math.exp(lerp(Math.log(a[3]), Math.log(b[3]), u)) * creep };
};
SB.xy = (cam, lon, lat) => [WID / 2 + (lon - cam.lon) * cam.ppd, HEI / 2 - (lat - cam.lat) * cam.ppd];
// the ground: grey k (0 = true colour, 1 = analyst grey); colourMask(c) optional = where colour returns; scan = {t0, dur, key} plate swap N→S
SB.ground = (c, cam, greyK, o = {}) => {
  c.fillStyle = SB.base; c.fillRect(0, 0, WID, HEI);
  const keys = o.plates || ['region'];
  keys.forEach(key => {
    const P = SB.plate(key); if (!P) return;
    const [x0, y0] = SB.xy(cam, P.lon0, P.lat1), [x1, y1] = SB.xy(cam, P.lon1, P.lat0);
    let a = 1; if (key !== 'region') a = o.detailA ?? clamp((cam.ppd - 500) / 700);
    if (a <= 0) return;
    c.save();
    if (o.scanKey === key && o.scanP != null) {   // a satellite pass: soft scan front north → south
      const yF = lerp(-80, HEI + 80, o.scanP); const g = c.createLinearGradient(0, yF - 120, 0, yF + 10);
      c.beginPath(); c.rect(0, 0, WID, yF); c.clip();
    }
    c.globalAlpha = a; c.imageSmoothingQuality = 'high';
    c.drawImage(P.grey, x0, y0, x1 - x0, y1 - y0);
    const ck = 1 - greyK; if (ck > 0) { c.globalAlpha = a * ck; c.drawImage(P.col, x0, y0, x1 - x0, y1 - y0); }
    c.restore();
    if (o.scanKey === key && o.scanP != null && o.scanP < 1) {   // the soft bright front of the pass
      const yF = lerp(-80, HEI + 80, o.scanP), g = c.createLinearGradient(0, yF - 90, 0, yF + 4);
      g.addColorStop(0, 'rgba(220,235,245,0)'); g.addColorStop(1, 'rgba(220,235,245,0.22)'); c.fillStyle = g; c.fillRect(0, yF - 90, WID, 94);
    }
  });
};
// colour returns where the story turns: re-draw the colour plate only inside a clip path (screen px)
SB.colourIn = (c, cam, key, pathFn, k) => {
  const P = SB.plate(key); if (!P || k <= 0) return;
  const [x0, y0] = SB.xy(cam, P.lon0, P.lat1), [x1, y1] = SB.xy(cam, P.lon1, P.lat0);
  c.save(); pathFn(c); c.clip(); c.globalAlpha = k; c.drawImage(P.col, x0, y0, x1 - x0, y1 - y0); c.restore();
};
// hairline polyline (lon/lat points) drawn on by p (0..1) along its length; o: w color dash alpha
SB.line = (c, cam, pts, p, o = {}) => {
  if (p <= 0) return; const P = pts.map(q => SB.xy(cam, q[0], q[1]));
  const L = []; let tot = 0; for (let i = 1; i < P.length; i++) { const d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); L.push(d); tot += d; }
  const path = () => { c.beginPath(); c.moveTo(P[0][0], P[0][1]); let acc = 0, lim = tot * p;
    for (let i = 1; i < P.length; i++) { if (acc + L[i - 1] <= lim) { c.lineTo(P[i][0], P[i][1]); acc += L[i - 1]; } else { const u = (lim - acc) / L[i - 1]; c.lineTo(lerp(P[i - 1][0], P[i][0], u), lerp(P[i - 1][1], P[i][1], u)); break; } } };
  c.save(); c.globalAlpha = o.alpha ?? 1; c.lineJoin = 'round'; c.lineCap = 'round'; if (o.dash) c.setLineDash(o.dash);
  path(); c.strokeStyle = SB.halo; c.lineWidth = (o.w || 2) + 3; c.stroke();
  path(); c.strokeStyle = o.color || SB.mark; c.lineWidth = o.w || 2; c.stroke(); c.restore();
  return P;
};
SB.ring = (c, x, y, r, T, t0, o = {}) => {   // a lock-on reticle: snaps in with overshoot, cardinal ticks
  if (T < t0) return; const p = E.back(seg(T, t0, t0 + 0.35)), rr = r * lerp(1.8, 1, p);
  c.save(); c.globalAlpha = clamp((T - t0) / 0.12) * (o.alpha ?? 1); c.lineWidth = 3.6; c.strokeStyle = SB.halo; c.beginPath(); c.arc(x, y, rr, 0, Math.PI * 2); c.stroke();
  c.lineWidth = 1.8; c.strokeStyle = o.color || SB.mark; c.beginPath(); c.arc(x, y, rr, 0, Math.PI * 2); c.stroke();
  for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2; c.beginPath(); c.moveTo(x + Math.cos(a) * (rr - 8), y + Math.sin(a) * (rr - 8)); c.lineTo(x + Math.cos(a) * (rr + 14), y + Math.sin(a) * (rr + 14)); c.stroke(); }
  c.fillStyle = o.color || SB.mark; c.beginPath(); c.arc(x, y, 3.2, 0, Math.PI * 2); c.fill(); c.restore();
};
// a printed label on the ground: leader line with one elbow + Arabic words (each on its own spoken word) + optional mono line
SB.tag = (c, T, x, y, dx, dy, words, times, o = {}) => {
  if (T < times[0]) return; const p = E.out(seg(T, times[0], times[0] + 0.3)), ex = x + dx * p, ey = y + dy;
  c.save(); c.lineWidth = 3.4; c.strokeStyle = SB.halo; c.beginPath(); c.moveTo(x, y); c.lineTo(x + dx * 0.25, ey); c.lineTo(ex, ey); c.stroke();
  c.lineWidth = 1.5; c.strokeStyle = o.color || SB.mark; c.beginPath(); c.moveTo(x, y); c.lineTo(x + dx * 0.25, ey); c.lineTo(ex, ey); c.stroke(); c.restore();
  const al = dx < 0 ? 'left' : 'right', tx = dx < 0 ? ex - 6 : ex + 6;
  const L = arLayout(c, words.join(' '), 0, { size: o.size || 40, wt: 600 }), xx = dx < 0 ? tx - L.total : tx;   // text sits beyond the leader end
  arText(c, T, words.join(' '), dx < 0 ? xx + L.total : xx + L.total, ey - 12, { size: o.size || 40, wt: 600, color: o.color || SB.mark, align: 'right', times, mode: 'rise', dur: 0.25, shadow: 'rgba(0,0,0,0.85)', shadowBlur: 10 });
  if (o.mono) mono(c, o.mono, dx < 0 ? xx + L.total : xx + L.total, ey + 26, { size: 18, color: '#B9C2C8', align: 'right', T, t0: o.monoT ?? times[0], dur: 0.4 });
};
// instruments in the corners (screen space): altitude (km) + a 1-2-5 scale bar from the same camera; the imagery credit
SB.instruments = (c, T, cam, credit) => {
  const kmPerPx = 111.32 / cam.ppd, alt = WID * kmPerPx * 0.866;
  mono(c, 'ALT ' + Math.round(alt).toLocaleString('en-US') + ' km', 64, 78, { size: 22, color: SB.mark, wt: 600 });
  mono(c, 'N ' + cam.lat.toFixed(2) + '°  E ' + cam.lon.toFixed(2) + '°', 64, 108, { size: 18, color: '#AEB7BD' });
  const nice = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000], target = 220 * kmPerPx; let km = nice[0]; nice.forEach(v => { if (v <= target) km = v; });
  const px = km / kmPerPx; c.save(); c.fillStyle = SB.halo; c.fillRect(62, HEI - 86, px + 4, 9); c.fillStyle = SB.mark; c.fillRect(64, HEI - 84, px, 5);
  c.fillRect(64, HEI - 94, 2, 16); c.fillRect(64 + px - 2, HEI - 94, 2, 16); c.restore();
  mono(c, km + ' km', 64 + px + 14, HEI - 76, { size: 18, color: SB.mark });
  if (credit) mono(c, credit, WID - 64, HEI - 40, { size: 14, color: 'rgba(220,228,232,0.75)', align: 'right', track: 0.5 });
};
// country borders (Natural Earth 1:50m, public domain) as faint dashed hairlines + Arabic names
SB.borders = (c, cam, alpha = 0.45) => {
  c.save(); c.globalAlpha = alpha; c.setLineDash([6, 6]); c.lineWidth = 1.2; c.strokeStyle = SB.mark;
  Object.values(INDOCHINA).forEach(rings => rings.forEach(r => { c.beginPath(); r.forEach(([lo, la], i) => { const [x, y] = SB.xy(cam, lo, la); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.stroke(); }));
  c.restore();
};
SB.place = (c, cam, T, t0, name, lon, lat, o = {}) => {   // a country / place name printed on the map (serif, spaced)
  if (T < t0) return; const [x, y] = SB.xy(cam, lon, lat);
  arText(c, T, name, x, y, { size: o.size || 34, wt: 400, color: o.color || 'rgba(242,245,246,0.82)', align: 'center', times: t0, mode: 'develop', dur: 0.4, shadow: 'rgba(0,0,0,0.9)', shadowBlur: 8 });
};
// a typed briefing line (screen space, top right): Arabic words each on their spoken word, plus a mono line under it
SB.brief = (c, T, words, times, y, o = {}) => {
  if (T < times[0]) return;
  const L = arText(c, T, words.join(' '), WID - 96, y, { size: o.size || 58, wt: 700, color: o.color || SB.mark, align: 'right', times, mode: 'scan', dur: 0.28, plate: 'rgba(7,11,14,0.78)', bar: o.bar || SB.acc });
  if (o.mono) mono(c, o.mono, WID - 96, y + 42, { size: 20, color: '#B9C2C8', align: 'right', T, t0: o.monoT ?? times[0], dur: 0.45 });
  return L;
};
