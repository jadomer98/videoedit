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
const C = {"w_1472":1.68,"w_1473":2.16,"w_1476":4.2,"w_1477":4.6,"w_1480":5.8,"w_1483":7.52,"w_1484":7.96};
function draw(g, t, k) {
grade(g, k, 0.35);
say(g, k, 'حوادث', C.w_1472, k.W - 145, 820, { size: 130, until: C.w_1476 });
say(g, k, 'وحرائق', C.w_1473, k.W - 600, 820, { size: 130, color: RED, until: C.w_1476 });
const y = 880, xs = [k.W - 145, k.W - 760, k.W - 1290];
say(g, k, 'ضربة من ورا', C.w_1477, xs[0], y, { size: 70, until: C.w_1484 });
if (k.t >= C.w_1480 - 0.3 && k.t < C.w_1484) k.arrow(g, xs[0] - 450, y, xs[1] + 30, y, { p: ease(k, C.w_1480 - 0.3, C.w_1480), width: 6, color: AMB });
say(g, k, 'تسرّب البنزين', C.w_1480, xs[1], y, { size: 70, color: AMB, until: C.w_1484 });
if (k.t >= C.w_1483 - 0.3 && k.t < C.w_1484) k.arrow(g, xs[1] - 460, y, xs[2] + 30, y, { p: ease(k, C.w_1483 - 0.3, C.w_1483), width: 6, color: RED });
say(g, k, 'حريق', C.w_1483, xs[2], y, { size: 90, color: RED, until: C.w_1484 });
say(g, k, 'ضحايا وعائلات', C.w_1484, k.W / 2, 860, { size: 110, align: 'center' });
}