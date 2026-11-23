const INK = '#F4F1EA', RED = '#D93A2B', AMB = '#E8B04A';
function grade(g, k, dark) {   // documentary grade over the stock clip: darker, vignette, low band
const W = k.W, H = k.H;
g.fillStyle = 'rgba(6,8,12,' + (dark == null ? 0.42 : dark) + ')'; g.fillRect(0, 0, W, H);
const vg = g.createRadialGradient(W / 2, H / 2, H * 0.25, W / 2, H / 2, H * 0.95);
vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.75)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
const lb = g.createLinearGradient(0, H * 0.45, 0, H);
lb.addColorStop(0, 'rgba(0,0,0,0)'); lb.addColorStop(1, 'rgba(0,0,0,0.72)'); g.fillStyle = lb; g.fillRect(0, H * 0.45, W, H * 0.55);
}
function say(g, k, txt, at, x, y, o) {
o = o || {};
if (k.t < at || (o.until != null && k.t >= o.until)) return 0;
const size = o.size || 64, wt = o.weight || 700, r = k.enter(at, o.d || 0.3, 'out');
const out = o.until != null ? k.clamp((o.until - k.t) / 0.2) : 1;
g.save(); g.font = k.font(size, wt);
const w = g.measureText(txt).width + 40, al = o.align || 'right';
const R = al === 'right' ? x + 20 : al === 'center' ? x + w / 2 : x + w;
g.beginPath(); g.rect(R - w * r - 20, y - size * 1.1, w * r + 20, size * 2.2); g.clip();
g.globalAlpha *= out; g.shadowColor = 'rgba(0,0,0,0.6)'; g.shadowBlur = 16;
k.text(g, txt, x, y, { size: size, weight: wt, color: o.color || INK, align: al });
g.restore(); return r * out;
}
function head(g, k, txt, at, o) {
o = o || {};
if (k.t < at - 0.1 || (o.until != null && k.t >= o.until)) return;
const x = o.x || k.W - 145, y = o.y || 132, h = k.enter(at - 0.1, 0.45, 'out');
const out = o.until != null ? k.clamp((o.until - k.t) / 0.2) : 1;
g.save(); g.globalAlpha *= out; g.fillStyle = RED; g.fillRect(x + 27, y - 46, 6, 92 * h); g.restore();
say(g, k, txt, at, x, y, { size: o.size || 64, color: o.color, until: o.until });
}
function ease(k, a, b) { return k.map(k.t, a, b, 0, 1, 'out'); }
const C = {};
function draw(g, t, k) {
grade(g, k, 0.48);
const tCut = 6.96, tV = 5.44;
head(g, k, 'محاولة صناعة', 1.92, { until: tCut });
say(g, k, 'لمصلحة تجارية', 3.64, k.W - 145, 250, { size: 60, color: AMB, until: tCut });
if (k.t >= tV && k.t < tCut) {
const p = k.enter(tV, 0.7, 'out'), out = k.clamp((tCut - k.t) / 0.2);
g.save(); g.globalAlpha = out; g.strokeStyle = RED; g.lineWidth = 10; g.lineCap = 'round'; g.beginPath();
const N = 40; for (let i = 0; i <= N * p; i++) { const u = i / N, x = 1500 - 1000 * u, y = 520 - 260 * Math.sin(Math.PI * u); if (i) g.lineTo(x, y); else g.moveTo(x, y); } g.stroke();
if (p > 0.95) k.arrow(g, 560, 470, 500, 520, { p: 1, width: 10, color: RED }); g.restore();
say(g, k, 'توجّه النقاش العلمي', tV + 0.1, k.W / 2, 930, { size: 88, align: 'center', until: tCut });
}
head(g, k, 'بدون ما يكون دورها واضح', tCut + 0.1);
say(g, k, 'للناس اللي عم يقروا النتائج', 8.88, k.W - 145, 920, { size: 76, color: AMB });
}