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
const C = {"w_1582":0.2,"w_1587":2.16,"w_1588":5.36,"w_1591":7.72,"w_1592":9.48};
function draw(g, t, k) {
grade(g, k, 0.55);
head(g, k, 'الرقمين اللي انتشروا', C.w_1582);
const base = 900, Hmax = 470, bw = 300;
function col(cx, val, at, lab, labAt, color) {
if (k.t < at - 0.6) return;
const p = ease(k, at - 0.6, at + 1.0), full = Hmax * val / 137, h = full * p;
g.fillStyle = 'rgba(244,241,234,0.10)'; g.fillRect(cx - bw / 2, base - full, bw, full);
g.fillStyle = color; g.fillRect(cx - bw / 2, base - h, bw, h);
k.text(g, 'حوالي', cx, base - h - 128, { size: 32, weight: 700, color: INK, align: 'center', alpha: 0.75 });
k.text(g, Math.round(val * p) + ' مليون دولار', cx, base - h - 70, { size: 62, weight: 700, color: INK, align: 'center' });
say(g, k, lab, labAt, cx, base + 64, { size: 46, color: color, align: 'center' });
}
col(k.W - 520, 137, C.w_1587, 'للتعديلات', C.w_1588, AMB);
col(620, 50, C.w_1591, 'للأضرار المقدّرة', C.w_1592, RED);
}