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
const X = (i) => 1200 - 940 * i + 245.6 * k.t, CW = 880, Y0 = 292, Y1 = 787;
g.fillStyle = '#0a0a0b'; g.fillRect(0, 222, 1920, Y0 - 222); g.fillRect(0, Y1, 1920, 857 - Y1);
for (let i = -1; i < 4; i++) { const cx = X(i); g.fillRect(cx + CW / 2, Y0, 60, Y1 - Y0); }
const off = (245.6 * k.t) % 64;
g.fillStyle = '#d9d6cf'; for (let x = -64 + off; x < 1960; x += 64) { k.rr(g, x, 238, 30, 40, 6); g.fill(); k.rr(g, x, 801, 30, 40, 6); g.fill(); }
g.fillStyle = 'rgba(232,176,74,0.9)'; for (let i = 0; i < 3; i++) k.text(g, String(12 + i) + '  ▸', X(i) - CW / 2 + 60, 848, { size: 16, weight: 600, color: 'rgba(232,176,74,0.85)', align: 'left' });
k.text(g, 'WC-130H · 54th Weather Reconnaissance Sqn · 1977 · USAF photo (public domain)', X(0), 208, { size: 19, weight: 600, color: '#C9CED3', align: 'center' });
const tGoal = 3.48;
headW(g, k, ['مواد', 'تلقيح', 'للسحب'], [0, 0.36, 0.96], { until: tGoal });
headW(g, k, ['الهدف', 'كان', 'زيادة', 'المطر'], [tGoal, 4.04, 4.44, 5.0]);
sayW(g, k, ['منها', 'يوديد', 'الفضة'], [1.52, 2.04, 2.6], 1760, 960, { size: 76, color: AMB, plate: 'rgba(10,10,12,0.86)', bar: RED });
}