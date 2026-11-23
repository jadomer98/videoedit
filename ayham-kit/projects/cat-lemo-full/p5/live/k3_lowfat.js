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
head(g, k, 'الأطعمة قليلة الدسم', 1.0);
say(g, k, 'صارت منتشرة', 3.2, k.W - 145, 260, { size: 64, color: AMB, until: 8.72 });
say(g, k, 'خيار أفضل؟', 8.72, k.W - 145, 260, { size: 64, color: AMB });
const tL = 4.32; if (k.t < tL) return;
const e = k.enter(tL, 0.45, 'out'), X = 150, Y = 420, W = 640, Hh = 440;
g.save(); g.globalAlpha = e; g.translate(0, 30 * (1 - e));
g.fillStyle = 'rgba(10,11,14,0.82)'; g.fillRect(X, Y, W, Hh); g.fillStyle = INK; g.fillRect(X, Y, W, 6); g.fillRect(X, Y + 96, W, 3);
k.text(g, 'على الملصق', X + W - 36, Y + 54, { size: 42, weight: 800, color: INK, align: 'right' });
const fat = 0.82 - 0.6 * k.enter(6.84, 0.8, 'inOut'), sug = 0.12 + 0.76 * k.enter(10.32, 0.8, 'inOut');
[['دهون', fat, AMB, 190], ['سكر مضاف', sug, RED, 330]].forEach((r) => {
k.text(g, r[0], X + W - 36, Y + r[3] - 46, { size: 38, weight: 700, color: INK, align: 'right' });
g.fillStyle = 'rgba(244,241,234,0.12)'; g.fillRect(X + 36, Y + r[3] - 12, W - 72, 40); g.fillStyle = r[2]; g.fillRect(X + W - 36 - (W - 72) * r[1], Y + r[3] - 12, (W - 72) * r[1], 40); });
g.restore();
const tb = 1.92, b = k.enter(tb, 0.4, 'back');
if (k.t >= tb) { g.save(); g.translate(X + W - 40, Y - 70); g.scale(b, b); g.fillStyle = AMB; g.beginPath(); g.arc(0, 0, 92, 0, Math.PI * 2); g.fill();
k.text(g, 'قليل', 0, -18, { size: 40, weight: 800, color: '#14100a', align: 'center' }); k.text(g, 'الدسم', 0, 30, { size: 40, weight: 800, color: '#14100a', align: 'center' }); g.restore(); }
}