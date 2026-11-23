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
const C = {"w_1722":1.0,"w_1724":1.8,"w_1727":3.84,"w_1728":4.44};
function draw(g, t, k) {
if (k.t < C.w_1727) grade(g, k, 0.5);
else {
const W = k.W, H = k.H, lb = g.createLinearGradient(0, H * 0.55, 0, H);
lb.addColorStop(0, 'rgba(0,0,0,0)'); lb.addColorStop(1, 'rgba(0,0,0,0.8)'); g.fillStyle = lb; g.fillRect(0, H * 0.55, W, H * 0.45);
g.fillStyle = '#0B0C0E'; g.fillRect(W / 2 - 4, 0, 8, H);
}
head(g, k, 'استدعاء', 0.1, { until: C.w_1727 });
if (k.t >= C.w_1722 - 0.5 && k.t < C.w_1727) {
const p = ease(k, C.w_1722 - 0.5, C.w_1724);
k.text(g, k.num(Math.round(1500000 * p / 1000) * 1000), k.W / 2, 560, { size: 190, weight: 700, color: INK, align: 'center' });
say(g, k, 'سيارة تقريباً', C.w_1724, k.W / 2, 720, { size: 70, color: AMB, align: 'center' });
}
say(g, k, 'بنتو', C.w_1727, k.W - 120, 950, { size: 90 });
say(g, k, 'ميركوري بوبكات', C.w_1728, k.W / 2 - 120, 950, { size: 90 });
}