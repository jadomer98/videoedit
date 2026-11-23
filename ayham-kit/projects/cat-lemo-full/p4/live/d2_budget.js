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
const C = {"w_1329":0.0,"w_1331":0.8,"w_1334":2.36,"w_1338":3.96,"w_1340":5.32,"w_1345":8.56};
function draw(g, t, k) {
grade(g, k, 0.5);
head(g, k, 'ممكن تختصر', C.w_1329);
const segs = [['اجتماعات', C.w_1331, AMB], ['تنظيم', C.w_1334, AMB], ['اختبارات', C.w_1338, RED], ['تصحيح العيوب', C.w_1340, RED]];
const R = k.W - 160, sw = 360, gap = 16, y = 600, bh = 96;
const show = k.enter(0.15, 0.4, 'out');
segs.forEach(function (s, i) {
const lab = s[0], at = s[1], col = s[2];
const x1 = R - i * (sw + gap), p = ease(k, at, at + 0.55), w = sw * (1 - 0.55 * p);
g.save(); g.globalAlpha *= show;
g.fillStyle = 'rgba(244,241,234,0.16)'; g.fillRect(x1 - sw, y, sw, bh);            // the time it had
g.fillStyle = p > 0 ? col : 'rgba(244,241,234,0.55)'; g.fillRect(x1 - w, y, w, bh); // what is left
if (p > 0) { g.setLineDash([12, 9]); g.lineWidth = 3; g.strokeStyle = col; g.strokeRect(x1 - sw + 3, y + 3, sw - w - 9, bh - 6); g.setLineDash([]); }
k.text(g, lab, x1 - 6, y - 38, { size: 40, weight: 700, color: p > 0 && col === RED ? RED : INK, align: 'right' });
g.restore();
});
say(g, k, 'خطرة', C.w_1345, k.W / 2, 870, { size: 120, color: RED, align: 'center' });
}