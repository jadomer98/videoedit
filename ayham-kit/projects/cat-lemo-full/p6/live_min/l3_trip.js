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
const B = [[1272, 24, 624, 1032], [648, 24, 624, 1032], [24, 24, 624, 1032]];
const T = [3.0, 3.76, 4.92];
const LAB = [[['الوحل'], [T[0]]], [['وارتفاع', 'المي'], [T[1], 4.44]], [['وصعوبة', 'مرور', 'الشاحنات'], [T[2], 5.56, 6.0]]];
B.forEach(([x, y, w, h], i) => {
const lit = k.enter(T[i], 0.3, 'out');
g.fillStyle = 'rgba(8,10,12,' + (0.74 * (1 - lit)).toFixed(3) + ')'; g.fillRect(x, y, w, h);
const lb = g.createLinearGradient(0, y + h * 0.62, 0, y + h); lb.addColorStop(0, 'rgba(0,0,0,0)'); lb.addColorStop(1, 'rgba(0,0,0,' + (0.75 * lit).toFixed(3) + ')'); g.fillStyle = lb; g.fillRect(x, y + h * 0.62, w, h * 0.38);
if (lit > 0) { g.fillStyle = RED; g.fillRect(x, y, w * lit, 6); }
sayW(g, k, LAB[i][0], LAB[i][1], x + w - 36, y + h - 90, { size: i === 2 ? 50 : 62, color: i ? INK : AMB });
});
sayW(g, k, ['المطر', 'مشكلة', 'طبيعية'], [0, 1.12, 1.52], 960, 560, { size: 104, align: 'center', until: T[0] });
}