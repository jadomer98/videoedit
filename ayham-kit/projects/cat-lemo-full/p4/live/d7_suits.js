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
const C = {"w_1693":0.16,"w_1696":1.92,"w_1697":2.64,"w_1707":7.72,"w_1711":9.68,"w_1713":11.0};
function draw(g, t, k) {
grade(g, k, 0.45);
head(g, k, 'تراكمت الدعاوى', C.w_1693, { until: C.w_1707 });
say(g, k, 'تعويضات', C.w_1696, k.W - 145, 780, { size: 100, until: C.w_1707 });
say(g, k, 'وخسائر مادية', C.w_1697, k.W - 145, 910, { size: 80, color: AMB, until: C.w_1707 });
if (k.t >= C.w_1707) {   // stat card
const a = k.enter(C.w_1707, 0.35, 'out'), x = k.W - 760, y = 300, w = 620, h = 470;
g.save(); g.globalAlpha *= a;
g.fillStyle = 'rgba(10,12,16,0.82)'; k.rr(g, x, y, w, h, 18); g.fill();
g.fillStyle = RED; g.fillRect(x + w - 8, y + 40, 8, 120);
const p = ease(k, C.w_1711 - 0.2, C.w_1713);
k.text(g, String(Math.round(117 * p)), x + w / 2, y + 190, { size: 190, weight: 700, color: INK, align: 'center' });
k.text(g, 'دعوى من العائلات', x + w / 2, y + 330, { size: 52, weight: 700, color: INK, align: 'center' });
k.text(g, 'بحسب روايات منشورة', x + w / 2, y + 410, { size: 32, weight: 700, color: AMB, align: 'center' });
g.restore();
}
}