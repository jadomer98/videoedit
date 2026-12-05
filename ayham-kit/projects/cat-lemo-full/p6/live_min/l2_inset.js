const INK = '#F4F1EA', RED = '#D93A2B', AMB = '#E8B04A';
function sayW(g, k, words, times, x, y, o) {
o = o || {};
if (k.t < times[0] || (o.until != null && k.t >= o.until)) return;
const size = o.size || 64, wt = o.weight || 700, al = o.align || 'right', out = o.until != null ? k.clamp((o.until - k.t) / 0.2) : 1;
g.save(); g.font = k.font(size, wt);
const gap = size * 0.28, ws = words.map(w => g.measureText(w).width), tot = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1);
let R = al === 'right' ? x : al === 'center' ? x + tot / 2 : x + tot;
if (o.plate) { const first = times[0]; g.globalAlpha = out * k.enter(first, 0.15, 'out'); g.fillStyle = o.plate; g.fillRect(R - tot - size * 0.45, y - size * 0.85, tot + size * 0.9, size * 1.7); if (o.bar) { g.fillStyle = o.bar; g.fillRect(R + size * 0.45 - 5, y - size * 0.85, 5, size * 1.7); } }
g.shadowColor = o.plate ? 'transparent' : 'rgba(0,0,0,0.6)'; g.shadowBlur = o.plate ? 0 : 16;
words.forEach((w, i) => {
const t0 = times[Math.min(i, times.length - 1)], cx = R - ws[i] / 2; R -= ws[i] + gap;
if (k.t < t0) return; const p = k.enter(t0, 0.22, 'out');
g.globalAlpha = out * p; k.text(g, w, cx, y + (1 - p) * 14, { size: size, weight: wt, color: Array.isArray(o.color) ? o.color[i] : (o.color || INK), align: 'center' });
});
g.restore();
}
function headW(g, k, words, times, o) {
o = o || {};
if (k.t < times[0] || (o.until != null && k.t >= o.until)) return;
const x = o.x || k.W - 145, y = o.y || 132, h = k.enter(times[0], 0.45, 'out'), out = o.until != null ? k.clamp((o.until - k.t) / 0.2) : 1;
g.save(); g.globalAlpha *= out; g.fillStyle = RED; g.fillRect(x + 27, y - 46, 6, 92 * h); g.restore();
sayW(g, k, words, times, x, y, { size: o.size || 64, color: o.color, until: o.until });
}
function draw(g, t, k) {
const P = (lo, la) => [(lo - 103.2) * 282.35, (17.4 - la) * 282.35];
const trail = [[105.69, 18.67], [105.78, 17.67], [105.98, 17.25], [106.23, 16.68], [106.45, 16.2], [106.6, 15.6], [106.83, 14.81], [107.0, 14.0]].map(q => P(q[0], q[1]));
const tCut = 0.64, tAlt = 4.12, tTom = 4.96;
const hair = (pts, col, w, dash, p) => { const N = pts.length - 1, lim = N * (p == null ? 1 : p);
[[w + 3, 'rgba(0,0,0,0.62)'], [w, col]].forEach(([lw, c]) => { g.save(); g.lineJoin = 'round'; g.lineCap = 'round'; if (dash) g.setLineDash(dash); g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
for (let i = 1; i <= N; i++) { if (i <= lim) g.lineTo(pts[i][0], pts[i][1]); else { const u = lim - (i - 1); if (u > 0) g.lineTo(pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * u, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * u); break; } } g.stroke(); g.restore(); }); };
hair(trail, '#F2F5F6', 2.4, [10, 7]);
g.save(); g.strokeStyle = 'rgba(0,0,0,0.6)'; g.lineWidth = 5; g.strokeRect(1060, 300, 720, 405); g.strokeStyle = '#F2F5F6'; g.lineWidth = 2; g.strokeRect(1060, 300, 720, 405);
g.beginPath(); g.moveTo(trail[4][0] + 8, trail[4][1]); g.lineTo(1000, trail[4][1]); g.lineTo(1060, 340); g.stroke(); g.restore();
g.fillStyle = '#F2F5F6'; g.beginPath(); g.arc(trail[4][0], trail[4][1], 5, 0, Math.PI * 2); g.fill();
if (k.t >= tCut) {   // the road breaks: a red gap + cross on the segment south of Tchepone
const a = trail[3], b = trail[4], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], p = k.enter(tCut, 0.3, 'out');
g.save(); g.strokeStyle = RED; g.lineWidth = 9; g.lineCap = 'round'; g.shadowColor = 'rgba(0,0,0,0.6)'; g.shadowBlur = 8;
g.beginPath(); g.moveTo(m[0] - 30 * p, m[1] - 30 * p); g.lineTo(m[0] + 30 * p, m[1] + 30 * p); g.moveTo(m[0] + 30 * p, m[1] - 30 * p); g.lineTo(m[0] - 30 * p, m[1] + 30 * p); g.stroke(); g.restore();
}
if (k.t >= tAlt) {   // the bypass: a new dashed track around the cut, drawn on
const by = [trail[3], [trail[3][0] - 70, trail[3][1] + 40], [trail[3][0] - 90, trail[3][1] + 110], [trail[4][0] - 40, trail[4][1] + 20], trail[4]];
hair(by, AMB, 3, [12, 8], k.enter(tAlt, 0.6, 'out'));
}
headW(g, k, ['الطريق', 'اللي', 'بتتعطل'], [0, 0.44, tCut], { x: 1775, y: 160 });
sayW(g, k, ['فيه', 'الحركة', 'اليوم'], [1.4, 1.64, 2.2], 1775, 250, { size: 52, color: INK });
sayW(g, k, ['بديل', 'بكرة'], [tAlt, tTom], 640, 380, { size: 64, color: AMB });
g.fillStyle = 'rgba(0,0,0,0.6)'; g.fillRect(62, 994, 258, 9); g.fillStyle = '#F2F5F6'; g.fillRect(64, 996, 254, 5); g.fillRect(64, 986, 2, 16); g.fillRect(316, 986, 2, 16);
k.text(g, '100 km', 340, 998, { size: 20, weight: 600, color: '#F2F5F6', align: 'left' });
k.text(g, 'NASA Blue Marble (PD) · inset: stock aerial footage', 1856, 1040, { size: 15, weight: 500, color: 'rgba(220,228,232,0.75)', align: 'right' });
}