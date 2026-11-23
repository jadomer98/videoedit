// st_spy.js — 60s Spy Title look, dark version (Lemo style "spy-titles"), Canvas 2D. Used for the 7 file cards.
// Four inks on paper, scissor-cut edges cached in local space, cut gaps, small paper shadows. Hard cuts only.
'use strict';
const SP = { ink: '#161a22', inkD: '#10131a', bone: '#ece6d6', red: '#d23a22', mustard: '#e2a52a' };
STYLES.spy = { tr: 'cut', post: (c, T) => { SP.paperTex(c); grain(c, T, 0.05); vignette(c, 0.35); } };

// scissor cut: resample a closed polygon every ~9 px and push each point along its normal by low-frequency noise
SP.cut = (pts, seed = 1, amp = 1.8) => {
  const out = []; const n = pts.length;
  for (let i = 0; i < n; i++) {
    const a = pts[i], b = pts[(i + 1) % n], len = Math.hypot(b[0] - a[0], b[1] - a[1]), k = Math.max(1, Math.round(len / 9));
    const nx = -(b[1] - a[1]) / (len || 1), ny = (b[0] - a[0]) / (len || 1);
    for (let j = 0; j < k; j++) {
      const u = j / k, d = (noise1((out.length) * 0.35, seed) - 0.5) * 2 * amp + (noise1(out.length * 2.1, seed + 7) > 0.97 ? amp : 0);
      out.push([lerp(a[0], b[0], u) + nx * d, lerp(a[1], b[1], u) + ny * d]);
    }
  }
  const p = new Path2D(); out.forEach((q, i) => i ? p.lineTo(q[0], q[1]) : p.moveTo(q[0], q[1])); p.closePath(); return p;
};
SP.circlePts = (r, n = 90) => Array.from({ length: n }, (_, i) => [Math.cos(i / n * Math.PI * 2) * r, Math.sin(i / n * Math.PI * 2) * r]);
SP.rectPts = (w, h) => [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]];
// draw a cached cut piece at x,y (rot radians) with cut gap + paper shadow
SP.piece = (c, path, x, y, col, o = {}) => {
  c.save(); c.translate(x, y); if (o.rot) c.rotate(o.rot); if (o.s) c.scale(o.s, o.s);
  c.shadowColor = 'rgba(0,0,0,0.35)'; c.shadowBlur = 5; c.shadowOffsetX = 3; c.shadowOffsetY = 4;
  c.fillStyle = col; c.fill(path); c.shadowColor = 'transparent';
  if (o.gap !== false) { c.strokeStyle = o.gapCol || SP.ink; c.lineWidth = 2.4; c.stroke(path); }
  c.restore();
};
// static paper mottling + fibres, multiplied (built once)
SP.tex = (() => {
  const k = mkCanvas(), g = k.getContext('2d'), r = rng(31);
  g.fillStyle = '#fff'; g.fillRect(0, 0, WID, HEI);
  for (let i = 0; i < 900; i++) { const x = r() * WID, y = r() * HEI, rr = 20 + r() * 120; const gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, `rgba(120,110,95,${0.05 * r()})`); gr.addColorStop(1, 'rgba(120,110,95,0)'); g.fillStyle = gr; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
  g.strokeStyle = 'rgba(90,80,70,0.08)'; g.lineWidth = 0.8;
  for (let i = 0; i < 500; i++) { const x = r() * WID, y = r() * HEI, a = r() * 6.28, l = 6 + r() * 22; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a + 0.5) * l / 2, y + Math.sin(a + 0.5) * l / 2, x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
  return k;
})();
SP.paperTex = c => { c.save(); c.globalCompositeOperation = 'multiply'; c.drawImage(SP.tex, 0, 0); c.globalCompositeOperation = 'screen'; c.globalAlpha = 0.05; c.drawImage(SP.tex, 0, 0); c.restore(); };
// slide in along a direction and stop dead (short ease-out)
SP.slide = (lt, t0, d = 0.3) => E.out(seg(lt, t0, t0 + d));
// a word landing with a paper slap, on twos (12.5 fps)
SP.twos = t => Math.floor(t * 12.5) / 12.5;

// ---- silhouette icons (local units ~ 300 px tall), cached cut paths ----
SP.icons = (() => {
  const M = (pts, seed, amp) => SP.cut(pts, seed, amp);
  const poly = fn => { const pts = []; for (let i = 0; i < 120; i++) pts.push(fn(i / 120 * Math.PI * 2)); return pts; };
  // sitting cat, front: one outline (body + head + ears)
  const cat = [[-60, 150], [-95, 110], [-105, 40], [-80, -30], [-70, -60], [-95, -105], [-88, -175], [-50, -135], [0, -140], [50, -135], [88, -175], [95, -105], [70, -60], [80, -30], [105, 40], [95, 110], [60, 150], [140, 150], [175, 120], [170, 80], [150, 110], [120, 128], [100, 150]];
  const rr = (w, h, r) => { const pts = []; [[w / 2 - r, -h / 2 + r, -Math.PI / 2], [w / 2 - r, h / 2 - r, 0], [-w / 2 + r, h / 2 - r, Math.PI / 2], [-w / 2 + r, -h / 2 + r, Math.PI]].forEach(([cx, cy, a0]) => { for (let i = 0; i <= 8; i++) { const a = a0 + i / 8 * Math.PI / 2; pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } }); return pts; };
  const phone = rr(180, 330, 34);
  const car = [[-210, 40], [-210, -5], [-150, -20], [-95, -75], [60, -75], [120, -22], [200, -12], [215, 40]];
  const cubes = [[-150, 120], [-150, 0], [-50, 0], [-50, -110], [70, -110], [70, 0], [170, 0], [170, 120]];
  const cloud = poly(a => { const r = 110 + 28 * Math.sin(a * 5) * (Math.sin(a) < 0.2 ? 1 : 0.2); return [Math.cos(a) * r * 1.5, Math.sin(a) * r * 0.75 - 40]; });
  const doc = [[-120, -170], [70, -170], [120, -120], [120, 170], [-120, 170]];
  return {
    cat: { p: M(cat, 3, 2), extra: c => { c.fillStyle = SP.ink; [[-38, -85], [38, -85]].forEach(([x, y]) => { c.beginPath(); c.ellipse(x, y, 16, 7, 0, 0, 7); c.fill(); }); } },
    phone: { p: M(phone, 4, 2), extra: c => { c.fillStyle = SP.ink; c.fill(SP.cut(SP.rectPts(144, 230).map(([x, y]) => [x, y - 5]), 9, 1.2)); c.fillRect(-26, -146, 52, 7); c.beginPath(); c.arc(0, 140, 13, 0, 7); c.fill(); c.strokeStyle = SP.bone; c.lineWidth = 5; c.strokeRect(-40, -40, 70, 34); c.fillStyle = SP.bone; c.fillRect(30, -30, 7, 14); c.fillStyle = SP.red; c.fillRect(-36, -36, 14, 26); } },
    car: { p: M(car, 5, 2), extra: c => { c.fillStyle = SP.ink; [[-120, 40], [130, 40]].forEach(([x, y]) => { c.beginPath(); c.arc(x, y, 44, 0, 7); c.fill(); }); c.fillRect(-80, -62, 60, 42); c.fillRect(0, -62, 70, 42); } },
    cubes: { p: M(cubes, 6, 1.6), extra: c => { c.strokeStyle = SP.ink; c.lineWidth = 6; c.beginPath(); c.moveTo(-50, 0); c.lineTo(-50, 120); c.moveTo(70, 0); c.lineTo(70, 120); c.moveTo(-50, 0); c.lineTo(70, 0); c.stroke(); } },
    cloud: { p: M(cloud, 7, 2.2), extra: c => { c.strokeStyle = SP.bone; c.lineWidth = 10; c.lineCap = 'round'; for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(i * 55, 70); c.lineTo(i * 55 - 22, 150); c.stroke(); } } },
    doc: { p: M(doc, 8, 1.8), extra: c => { c.fillStyle = SP.ink; for (let i = 0; i < 6; i++) c.fillRect(-85, -110 + i * 38, i === 5 ? 90 : 170, 9); c.beginPath(); c.arc(40, 120, 22, 0, 7); c.fill(); c.fillRect(30, 125, 20, 40); } },
    owl: { p: (() => { const p = new Path2D(); p.addPath(DX.owlPath, new DOMMatrix().translate(0, 160).scale(0.32)); return p; })(), extra: c => { c.fillStyle = SP.ink; [[-35, -70], [35, -70]].forEach(([x, y]) => { c.beginPath(); c.arc(x, y, 18, 0, 7); c.fill(); }); c.beginPath(); c.moveTo(-9, -45); c.lineTo(9, -45); c.lineTo(0, -20); c.fill(); } },
  };
})();
SP.disc = SP.cut(SP.circlePts(330, 140), 11, 2.4);
SP.band = SP.cut(SP.rectPts(2600, 120), 12, 2.2);
SP.band2 = SP.cut(SP.rectPts(2600, 46), 13, 1.6);

// one file card (3 s): n = 1..7, title, icon name. lt = seconds since the card starts
SP.card = (c, lt, n, title, icon) => {
  const ORD = ['الأول', 'التاني', 'التالت', 'الرابع', 'الخامس', 'السادس', 'السابع'];
  c.fillStyle = SP.ink; c.fillRect(0, 0, WID, HEI);
  const ang = -Math.PI / 6;
  // mustard band slides in along its own diagonal and stops dead
  const kb = SP.slide(lt, 0.0, 0.32);
  SP.piece(c, SP.band, lerp(-1500, 0, kb) * Math.cos(ang) + 760, 820 + lerp(-1500, 0, kb) * Math.sin(ang), SP.mustard, { rot: ang });
  const kb2 = SP.slide(lt, 0.1, 0.32);
  SP.piece(c, SP.band2, lerp(1600, 0, kb2) * Math.cos(ang) + 1000, 930 + lerp(1600, 0, kb2) * Math.sin(ang), SP.bone, { rot: ang });
  // red disc from the right
  const kd = SP.slide(lt, 0.18, 0.3);
  SP.piece(c, SP.disc, lerp(2400, 1390, kd), 470, SP.red);
  // icon slaps onto the disc (on twos)
  const lt2 = SP.twos(lt);
  if (lt2 >= 0.5) {
    const s = lt2 < 0.58 ? 1.12 : 1, ic = SP.icons[icon];
    c.save(); c.translate(1390, 470); c.scale(s, s); c.rotate(0.01 * n);
    c.shadowColor = 'rgba(0,0,0,0.4)'; c.shadowBlur = 6; c.shadowOffsetX = 4; c.shadowOffsetY = 5;
    c.fillStyle = SP.ink; c.lineWidth = 14; c.strokeStyle = SP.ink; c.stroke(ic.p);   // black keyline backing
    c.shadowColor = 'transparent'; c.fillStyle = SP.bone; c.fill(ic.p); ic.extra(c);
    c.restore();
  }
  // giant file number, League Gothic, re-cut jitter
  if (lt2 >= 0.32) {
    const s = lt2 < 0.4 ? 1.1 : 1, num = String(n).padStart(2, '0');
    c.save(); c.translate(1390 + 250, 470 + 330); c.rotate(-0.015); c.scale(s, s);
    c.font = `400 230px 'LeagueGothic'`; c.textAlign = 'right'; c.direction = 'ltr';
    c.lineWidth = 10; c.strokeStyle = SP.ink; c.strokeText(num, 0, 0); c.fillStyle = SP.bone; c.fillText(num, 0, 0);
    c.restore();
  }
  // «الملف …» then the title, word by word with a paper slap
  arText(c, lt2, 'الملف ' + ORD[n - 1], 1000, 360, { size: 64, fam: "'ReemKufi'", wt: 500, color: SP.mustard, align: 'right', mode: 'stamp', dur: 0.16, times: [0.62, 0.74] });
  const words = title.split(' ');
  let size = 112; c.font = font(size, "'ReemKufi'", 700); const tw = c.measureText(title).width * 1.05; if (tw > 900) size = Math.floor(size * 900 / tw);
  const times = words.map((_, i) => 0.92 + i * Math.min(0.16, 0.9 / words.length));
  // two lines when long
  if (words.length > 3 && size < 90) {
    const h = Math.ceil(words.length / 2), l1 = words.slice(0, h).join(' '), l2 = words.slice(h).join(' ');
    let s2 = 100; c.font = font(s2, "'ReemKufi'", 700); const w2 = Math.max(c.measureText(l1).width, c.measureText(l2).width) * 1.05; if (w2 > 900) s2 = Math.floor(s2 * 900 / w2);
    arText(c, lt2, l1, 1000, 520, { size: s2, fam: "'ReemKufi'", wt: 700, color: SP.bone, align: 'right', mode: 'stamp', dur: 0.16, times: times.slice(0, h), stroke: SP.ink, sw: 8 });
    arText(c, lt2, l2, 1000, 520 + s2 * 1.35, { size: s2, fam: "'ReemKufi'", wt: 700, color: SP.bone, align: 'right', mode: 'stamp', dur: 0.16, times: times.slice(h), stroke: SP.ink, sw: 8 });
  } else {
    arText(c, lt2, title, 1000, 540, { size, fam: "'ReemKufi'", wt: 700, color: SP.bone, align: 'right', mode: 'stamp', dur: 0.16, times, stroke: SP.ink, sw: 8 });
  }
  // a thin red rule under the heading, cut on the slap
  if (lt2 >= 0.74) { c.save(); c.fillStyle = SP.red; c.fillRect(1000 - 260 * SP.slide(lt, 0.74, 0.2), 392, 260 * SP.slide(lt, 0.74, 0.2), 8); c.restore(); }
};
