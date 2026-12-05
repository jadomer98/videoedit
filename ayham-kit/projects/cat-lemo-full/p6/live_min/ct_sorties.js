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
function draw(g, t, k) {
const X = 1830, a = k.exit(0.45), t1 = 0.76;
g.save(); g.globalAlpha = a;
g.fillStyle = RED; g.fillRect(X, 300, 7, 500 * k.enter(0, 0.4, 'out'));
const roll = (v, at) => Math.round(v * k.map(k.t, at, at + 1.3 /*end*/, 0, 1, 'out'));
const num = (v, at, y, size, col, unit) => {
if (k.t < at) return; const p = k.enter(at, 0.25, 'out');
g.save(); g.globalAlpha = a * p; g.shadowColor = 'rgba(0,0,0,0.6)'; g.shadowBlur = 18;
const r = k.text(g, k.num(roll(v, at)), X - 28, y, { size, weight: 800, color: col, align: 'right' });
k.text(g, unit, X - 28, y + size * 0.72, { size: 42, weight: 700, color: INK, align: 'right' });
g.restore();
};
num(2602, 0, 380, 120, INK, 'طلعة تلقيح');
num(47409, t1, 560, 96, AMB, 'خرطوشة');
sayW(g, k, ['على', 'مدى', 'السنين'], [1.68, 2.04, 2.48], X - 28, 712, { size: 40, weight: 600, color: INK });
if (k.t >= 1.68) { const p = k.enter(1.68, 0.4, 'out'); g.globalAlpha = a * p;
k.text(g, 'Nature 249, 402 (1974) · Senate testimony, 1974', X - 28, 766, { size: 20, weight: 500, color: '#C9CED3', align: 'right' }); }
g.restore();
}