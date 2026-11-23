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
function headW(g, k, words, times, o) {
o = o || {};
if (k.t < times[0] || (o.until != null && k.t >= o.until)) return;
const x = o.x || k.W - 145, y = o.y || 132, h = k.enter(times[0], 0.45, 'out'), out = o.until != null ? k.clamp((o.until - k.t) / 0.2) : 1;
g.save(); g.globalAlpha *= out; g.fillStyle = RED; g.fillRect(x + 27, y - 46, 6, 92 * h); g.restore();
sayW(g, k, words, times, x, y, { size: o.size || 64, color: o.color, until: o.until });
}
function wrapL(g, k, str, size, wt, maxW) {
g.save(); g.font = k.font(size, wt); const out = []; let cur = '';
str.split(' ').forEach(w => { const t = cur ? cur + ' ' + w : w; if (cur && g.measureText(t).width > maxW) { out.push(cur); cur = w; } else cur = t; });
if (cur) out.push(cur); const ws = out.map(l => g.measureText(l).width); g.restore(); return out.map((l, i) => [l, ws[i]]);
}
function drawL(g, k, lines, x, y, size, wt, color, lh) {
return lines.map(([l, w], i) => { const yy = y + i * (lh || size * 1.32); g.save(); g.font = k.font(size, wt); g.fillStyle = color; g.textAlign = 'left'; g.textBaseline = 'middle'; g.direction = 'ltr'; g.fillText(l, x, yy); g.restore(); return [x, yy, w]; });
}
const C = {};
function draw(g, t, k) {
grade(g, k, 0.5);
headW(g, k, ['الأطعمة', 'قليلة', 'الدسم'], [1.04, 1.96, 2.4]);
sayW(g, k, ['صارت', 'منتشرة'], [2.88, 3.24], k.W - 145, 260, { size: 64, color: AMB, until: 8.76 });
sayW(g, k, ['خيار', 'أفضل؟'], [8.76, 9.16], k.W - 145, 260, { size: 64, color: AMB });
const tL = 4.36; if (k.t < tL) return;
const tLow = 6.88, tSug = 10.36;
const e = k.enter(tL, 0.45, 'out'), X = 120, Y = 380, W = 760, Hh = 560;
g.save(); g.globalAlpha = e; g.translate(0, 30 * (1 - e));
g.fillStyle = 'rgba(10,11,14,0.86)'; g.fillRect(X, Y, W, Hh); g.fillStyle = INK; g.fillRect(X, Y, W, 6);
k.text(g, 'على الملصق · لكل 100 غرام', X + W - 36, Y + 54, { size: 38, weight: 800, color: INK, align: 'right' });
g.fillStyle = INK; g.fillRect(X, Y + 96, W, 3);
const rows = [['لبن كامل الدسم', 3.25, 4.66, tL], ['لبن بالفواكه قليل الدسم', 1.08, 19.0, tLow]], MAX = 20, BW = 420;
rows.forEach((r, i) => {
if (k.t < r[3]) return; const a = k.enter(r[3], 0.4, 'out'), yy = Y + 150 + i * 200;
g.save(); g.globalAlpha *= a;
k.text(g, r[0], X + W - 36, yy, { size: 36, weight: 700, color: INK, align: 'right' });
[['دهون', r[1], AMB, 56], ['سكريات', r[2], RED, 112]].forEach((b) => {
const late = b[0] === 'سكريات' && i === 1, v = late ? b[1] * k.enter(tSug, 0.6, 'out') : b[1];
if (late && k.t < tSug) { k.text(g, b[0], X + W - 36, yy + b[3], { size: 30, weight: 600, color: INK, align: 'right', alpha: 0.85 }); g.fillStyle = 'rgba(244,241,234,0.12)'; g.fillRect(X + W - 170 - BW, yy + b[3] - 16, BW, 32); return; }
k.text(g, b[0], X + W - 36, yy + b[3], { size: 30, weight: 600, color: INK, align: 'right', alpha: 0.85 });
g.fillStyle = 'rgba(244,241,234,0.12)'; g.fillRect(X + W - 170 - BW, yy + b[3] - 16, BW, 32);
g.fillStyle = b[2]; const bw = BW * Math.min(1, v / MAX); g.fillRect(X + W - 170 - bw, yy + b[3] - 16, bw, 32);
g.font = k.font(30, 700); g.fillStyle = INK; g.textAlign = 'left'; g.direction = 'ltr'; g.textBaseline = 'middle'; g.fillText(v.toFixed(2).replace(/\.?0+$/, '') + ' g', X + 36, yy + b[3]);
});
g.restore();
});
g.font = k.font(20, 500); g.fillStyle = 'rgba(244,241,234,0.6)'; g.textAlign = 'left'; g.direction = 'ltr'; g.fillText('USDA FoodData Central · SR Legacy · FDC 171284 / 171285', X + 36, Y + Hh - 28);
g.restore();
const tb = 1.96, b = k.enter(tb, 0.4, 'back');
if (k.t >= tb) { g.save(); g.translate(X + W - 40, Y - 70); g.scale(b, b); g.fillStyle = AMB; g.beginPath(); g.arc(0, 0, 92, 0, Math.PI * 2); g.fill();
k.text(g, 'قليل', 0, -18, { size: 40, weight: 800, color: '#14100a', align: 'center' }); k.text(g, 'الدسم', 0, 30, { size: 40, weight: 800, color: '#14100a', align: 'center' }); g.restore(); }
}