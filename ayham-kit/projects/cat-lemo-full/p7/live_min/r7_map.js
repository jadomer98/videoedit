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
const C = {};
function draw(g, t, k) {
const tD = 5.12, tL = 6.32, z = 1 + 0.05 * k.t / k.dur, P = (x, y) => [960 + (x - 960) * z, 540 + (y - 540) * z];
const city = (pt, box, at, words, times, cap) => {
if (k.t < times[0]) return; const [x, y] = P(pt[0], pt[1]), e = k.enter(times[0], 0.4, 'out');
g.save(); g.strokeStyle = RED; g.lineWidth = 5; g.beginPath(); g.arc(x, y, 16 + 30 * (1 - e), 0, Math.PI * 2 * e); g.stroke(); g.fillStyle = RED; g.beginPath(); g.arc(x, y, 6, 0, Math.PI * 2); g.fill(); g.restore();
if (k.t >= at) { const [bx, by, bw, bh] = box, p = k.enter(at, 0.3, 'out'), ex = bx + bw / 2, ey = by + bh;
g.save(); g.strokeStyle = 'rgba(244,241,234,0.85)'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (ex - x) * p, y + (ey - y) * p); g.stroke();
g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(bx, by, bw, bh * p); g.restore();
k.text(g, cap, bx, by + bh + 26, { size: 14, weight: 500, color: 'rgba(230,226,218,0.75)', align: 'left' }); }
sayW(g, k, words, times, box[0] + box[2] - 16, box[1] + box[3] - 30, { size: 44, plate: 'rgba(10,10,12,0.82)' });
};
city([1491.5, 494.9], [1240, 110, 600, 340], tD, ['واشنطن'], [tD], '2125 S Street NW, Washington, D.C. · Wikimedia Commons, CC BY-SA 3.0');
city([305, 640], [80, 110, 600, 340], tL, ['لوس', 'أنجلوس'], [5.88, tL], 'Los Angeles · aerial, stock footage (Pixabay 132055)');
const e = k.enter(0, 0.4, 'out'); g.save(); g.globalAlpha = e; k.text(g, '1977', 330, 1010, { size: 170, weight: 800, color: INK, align: 'center' }); g.restore();
sayW(g, k, ['8 تموز'], [2.68], 330, 840, { size: 40, color: AMB, align: 'center' });
sayW(g, k, ['داهم', 'الـFBI', 'مكاتب', 'الساينتولوجي'], [2.68, 3.32, 3.96, 4.4], 1840, 1000, { size: 58, plate: 'rgba(10,10,12,0.86)', bar: RED });
}