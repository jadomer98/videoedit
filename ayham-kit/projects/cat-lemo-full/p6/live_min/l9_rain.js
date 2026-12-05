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
const tBut = 3.28, tWay = 4.96;
const vg = g.createRadialGradient(960, 540, 300, 960, 540, 1100); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.6)'); g.fillStyle = vg; g.fillRect(0, 0, 1920, 1080);
headW(g, k, ['زيادة', 'المطر', 'بالحرب'], [0, 0.56, 1.12], { until: tBut });
sayW(g, k, ['كانت', 'موجودة', 'فعلاً'], [1.92, 2.28, 2.76], k.W - 145, 250, { size: 60, color: AMB, until: tBut });
sayW(g, k, ['بس', 'المطر'], [tBut, 3.52], 960, 960, { size: 72, align: 'center', plate: 'rgba(10,10,12,0.8)', bar: RED });
sayW(g, k, ['طريق'], [tWay], 1010, 640, { size: 64, color: AMB, align: 'left' });
if (k.t >= tWay) { const p = k.enter(tWay, 0.7, 'out'); g.save(); g.strokeStyle = RED; g.lineWidth = 5; g.shadowColor = 'rgba(217,58,43,0.7)'; g.shadowBlur = 14; g.beginPath(); g.moveTo(960, 470); g.lineTo(960, 470 + 380 * p); g.stroke(); g.restore(); }
}