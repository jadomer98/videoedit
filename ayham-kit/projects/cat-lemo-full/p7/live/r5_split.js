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
const tC = 2.6, tM = 6.2;
const op = k.enter(tM, 0.45, 'inOut'); if (op < 1) { g.fillStyle = '#0b0d10'; g.fillRect(0, 0, 958 * (1 - op), 1080); }
g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(0, 760, 1920, 320);
g.fillStyle = RED; g.fillRect(957, 0, 6, 1080);
sayW(g, k, ['تخيّل', 'حجم', 'الفرق'], [0, 0.28, 0.56], 960, 120, { size: 66, align: 'center', plate: 'rgba(10,10,12,0.86)' });
sayW(g, k, ['فيك', 'تطعن', 'بقرار', 'قدّام', 'المحكمة'], [1.04, 1.28, 1.68, 2.2, tC], 1860, 900, { size: 54, color: [INK, INK, INK, INK, AMB] });
sayW(g, k, ['والكل', 'بيعرف'], [3.32, 3.76], 1860, 990, { size: 48, color: 'rgba(244,241,234,0.8)' });
sayW(g, k, ['تدخل', 'على', 'المكتب'], [5.72, 6.04, tM], 900, 900, { size: 54 });
sayW(g, k, ['وتسرق', 'ورقة'], [6.52, 7.12], 900, 990, { size: 54, color: RED });
}