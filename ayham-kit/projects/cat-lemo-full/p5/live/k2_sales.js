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
grade(g, k, 0.5);
const tS = 5.12, tT = 2.36, tW = 3.08, tIf = 11.48;
head(g, k, 'مشكلة صحية كبيرة', 0.44, { until: 2.04 });
head(g, k, 'تهديد واضح للمبيعات', tT, { until: tS });
if (k.t >= tT - 0.2 && k.t < tS) {
const out = k.clamp((tS - k.t) / 0.2), X0 = 330, X1 = 1590, Y0 = 900, H = 520;
const P = [[0, 0.22], [0.14, 0.3], [0.28, 0.37], [0.42, 0.46], [0.56, 0.53], [0.7, 0.6]], D = [[0.7, 0.6], [0.84, 0.36], [1, 0.08]];
const pt = (q) => [X0 + (X1 - X0) * q[0], Y0 - H * q[1]];
const line = (pts, p, col) => { if (p <= 0) return; const n = (pts.length - 1) * p, i = Math.floor(n), f = n - i; g.strokeStyle = col; g.beginPath(); const s0 = pt(pts[0]); g.moveTo(s0[0], s0[1]);
for (let j = 1; j <= i; j++) { const q = pt(pts[j]); g.lineTo(q[0], q[1]); }
if (i < pts.length - 1) { const a = pt(pts[i]), b = pt(pts[i + 1]); g.lineTo(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f); } g.stroke(); };
g.save(); g.globalAlpha = out * 0.45; g.strokeStyle = INK; g.lineWidth = 2; g.beginPath(); g.moveTo(X0, Y0); g.lineTo(X1, Y0); g.stroke();
g.globalAlpha = out; g.lineWidth = 9; g.lineJoin = 'round'; g.lineCap = 'round';
line(P, k.enter(tT - 0.2, 0.7, 'out'), INK); line(D, k.enter(tW, 0.6, 'out'), RED); g.restore();
say(g, k, 'المبيعات', tT, X0 + 230, Y0 + 60, { size: 40, color: INK, align: 'right', until: tS });
}
const items = [['بالمشروبات', 6.04], ['والحلويات', 7.12], ['وكتير منتجات كل يوم', 8.96]];
items.forEach((it, i) => say(g, k, it[0], it[1], k.W - 145, 330 + i * 130, { size: 78, color: i === 2 ? AMB : INK, until: tIf }));
head(g, k, 'إذا تغيّرت سمعته', 11.92);
say(g, k, 'بتتغيّر عادات الشراء', 13.92, k.W - 145, 900, { size: 88, color: RED });
}