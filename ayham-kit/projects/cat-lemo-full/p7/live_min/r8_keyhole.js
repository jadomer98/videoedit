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
const tF = 1.92, tT = 2.8, tO = 3.84;
g.fillStyle = '#030304'; g.fillRect(0, 0, k.W, k.H);
if (k.t >= tF) {
const s = 0.2 + 0.8 * k.enter(tF, 0.6, 'out') + 0.06 * (k.t - tF) / (k.dur - tF);
const hole = () => { g.beginPath(); g.arc(0, -120, 200, 0, Math.PI * 2); g.moveTo(-120, 20); g.lineTo(120, 20); g.lineTo(210, 430); g.lineTo(-210, 430); g.closePath(); };
g.save(); g.translate(960, 420); g.scale(s, s); g.globalCompositeOperation = 'destination-out'; hole(); g.fill(); g.restore();
g.save(); g.translate(960, 420); g.scale(s, s); g.strokeStyle = 'rgba(232,176,74,0.55)'; g.lineWidth = 4 / s; hole(); g.stroke(); g.restore();
}
sayW(g, k, ['الملف', 'الأخير'], [0.4, 0.8], 960, 560, { size: 110, align: 'center', until: tF });
sayW(g, k, ['غابة'], [tF], 1800, 980, { size: 70, plate: 'rgba(10,10,12,0.86)', bar: RED, until: tT });
sayW(g, k, ['وتمثال', 'بومة'], [tT, tO], 1800, 980, { size: 70, plate: 'rgba(10,10,12,0.86)', bar: RED });
}