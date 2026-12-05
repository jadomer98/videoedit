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
const tC = 2.6, tM = 6.2;
const op = k.enter(tM, 0.45, 'inOut'); if (op < 1) { g.fillStyle = '#0b0d10'; g.fillRect(0, 0, 958 * (1 - op), 1080); }
g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(0, 760, 1920, 320);
g.fillStyle = RED; g.fillRect(957, 0, 6, 1080);
sayW(g, k, ['تخيّل', 'حجم', 'الفرق'], [0, 0.28, 0.56], 960, 120, { size: 66, align: 'center', plate: 'rgba(10,10,12,0.86)' });
sayW(g, k, ['فيك', 'تطعن', 'بقرار', 'قدّام', 'المحكمة'], [1.04, 1.28, 1.68, 2.2, tC], 1860, 900, { size: 54, color: [INK, INK, INK, INK, AMB] });
sayW(g, k, ['والكل', 'بيعرف'], [3.32, 3.76], 1860, 990, { size: 48, color: 'rgba(244,241,234,0.8)' });
sayW(g, k, ['تدخل', 'على', 'المكتب'], [5.72, 6.04, tM], 900, 900, { size: 54 });
sayW(g, k, ['وتسرق', 'ورقة'], [6.52, 7.12], 900, 990, { size: 54, color: RED });
}