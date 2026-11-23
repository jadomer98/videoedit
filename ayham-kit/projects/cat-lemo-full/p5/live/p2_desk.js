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
const W = k.W, H = k.H, PAPER = '#F4F2EC', PRINT = '#151515', GREY = '#55524B', MRED = '#D4231B', HL = 'rgba(255,224,36,0.78)';
const rnd = (s) => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
const tWala = 1.2, tNum = 1.4, tB = 2.92, tPick = [3.12, 3.48, 3.76], tC = 4.52, tCall = 4.8, tWeak = 5.4;
const tD = 5.84, tLeave = 6.16, tAla = 6.8, tMar = 6.92;
const K = [[0, 960, 540, 1.0], [tWala, 640, 380, 1.3], [tB, 640, 380, 1.33], [tB + 0.45 /*end*/, 1330, 380, 1.3], [tC, 1330, 380, 1.33], [tC + 0.45 /*end*/, 1330, 760, 1.3], [tD, 1330, 760, 1.32], [tD + 0.5 /*end*/, 800, 600, 1.0], [k.dur, 780, 600, 1.03]];
let cam = K[K.length - 1]; for (let i = 1; i < K.length; i++) if (k.t < K[i][0]) { const a = K[i - 1], b = K[i], u = k.map(k.t, a[0], b[0], 0, 1, 'inOut'); cam = [0, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u, a[3] + (b[3] - a[3]) * u]; break; }
const roll = 0.004 * Math.sin(t * 0.8), dx = 4 * Math.sin(t * 0.6), dy = 3 * Math.sin(t * 0.47 + 1);
g.save(); g.translate(W / 2, H / 2); g.scale(cam[3], cam[3]); g.rotate(roll); g.translate(-cam[1] + dx, -cam[2] + dy);
const gr = g.createRadialGradient(960, 540, 200, 960, 540, 1500); gr.addColorStop(0, '#327354'); gr.addColorStop(1, '#245A40'); g.fillStyle = gr; g.fillRect(-600, -500, W + 1200, H + 1000);
for (let x = -600; x < W + 600; x += 40) { g.strokeStyle = x % 200 === 0 ? 'rgba(236,232,180,0.26)' : 'rgba(236,232,180,0.12)'; g.lineWidth = x % 200 === 0 ? 2 : 1; g.beginPath(); g.moveTo(x, -500); g.lineTo(x, H + 500); g.stroke(); }
for (let y = -480; y < H + 500; y += 40) { g.strokeStyle = y % 200 === 0 ? 'rgba(236,232,180,0.26)' : 'rgba(236,232,180,0.12)'; g.lineWidth = y % 200 === 0 ? 2 : 1; g.beginPath(); g.moveTo(-600, y); g.lineTo(W + 600, y); g.stroke(); }
const sheet = (x, y, w, h, r, seed, fill) => { g.save(); g.translate(x, y); g.rotate(r); g.shadowColor = 'rgba(0,0,0,0.45)'; g.shadowBlur = 18; g.shadowOffsetX = 8; g.shadowOffsetY = 12; g.fillStyle = PAPER; g.fillRect(-w / 2, -h / 2, w, h); g.shadowColor = 'transparent';
g.strokeStyle = 'rgba(0,0,0,0.28)'; g.lineWidth = 1.5; g.strokeRect(-w / 2, -h / 2, w, h); const rr = rnd(seed); for (let i = 0; i < 90; i++) { g.fillStyle = 'rgba(60,50,40,' + (0.05 + rr() * 0.12).toFixed(3) + ')'; g.fillRect(-w / 2 + rr() * w, -h / 2 + rr() * h, 1.5, 1.5); }
g.translate(-w / 2, -h / 2); fill(w, h); g.restore(); };
const doc = (w, tag, cite, title, note) => {
k.text(g, tag, w - 28, 38, { size: 26, weight: 800, color: MRED, align: 'right' });
drawL(g, k, [[cite, 0]], 28, 76, 20, 700, GREY, 24); g.fillStyle = PRINT; g.fillRect(28, 96, w - 56, 2);
const tl = wrapL(g, k, title, 26, 800, w - 56); drawL(g, k, tl, 28, 132, 26, 800, PRINT, 32);
const y0 = 132 + tl.length * 32 + 18; g.fillStyle = 'rgba(21,21,21,0.07)'; g.fillRect(20, y0 - 22, w - 40, 300);
const nl = wrapL(g, k, note, 23, 600, w - 70); const boxes = drawL(g, k, nl, 34, y0 + 4, 23, 600, PRINT, 30);
drawL(g, k, [['— Kearns et al., JAMA Intern Med 2016', 0]], 34, y0 + 4 + nl.length * 30 + 10, 17, 500, GREY, 20); return boxes; };
const ring = (cx, cy, rx, ry, p) => { if (p <= 0) return; g.save(); g.strokeStyle = MRED; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); const N = 50; for (let i = 0; i <= N * 1.1 * p; i++) { const a = -2.4 + i / N * Math.PI * 2, wv = 1 + 0.05 * Math.sin(i * 0.8); const X = cx + Math.cos(a) * rx * wv, Y = cy + Math.sin(a) * ry * wv; if (i) g.lineTo(X, Y); else g.moveTo(X, Y); } g.stroke(); g.restore(); };
const write = (word, x, y, at, size) => { if (k.t < at) return; const p = k.enter(at, 0.4, 'out'); g.save(); g.font = k.font(size, 800); const w = g.measureText(word).width + 20; g.beginPath(); g.rect(x + w / 2 - w * p, y - size, w * p, size * 2); g.clip(); k.text(g, word, x, y, { size: size, weight: 800, color: MRED, align: 'center' }); g.restore(); };
const pd = k.map(k.t, tLeave, tLeave + 0.7, 0, 1, 'inOut');
sheet(600 - 760 * pd, 800 + 40 * pd, 400, 520, 0.05 - 0.22 * pd, 41, (w) => doc(w, 'تجارب الحيوانات', 'NEJM review · 1967 · Part II', 'Animal evidence', '"It discounted … animal evidence because of species differences"'));
sheet(640, 380, 400, 520, -0.05, 13, (w) => { const b = doc(w, 'دراسة · 1966', 'Am J Clin Nutr · 1966 · Lopez, Hodges, Krehl', 'Some interesting relationships between dietary carbohydrates and serum cholesterol', 'The Iowa group "reported a positive association between sugar consumption and elevated serum cholesterol level."');
const p = k.enter(tNum, 0.5, 'out'); if (b.length) { const top = b[0][1], bot = b[b.length - 1][1]; ring(w / 2, (top + bot) / 2, w / 2 - 6, (bot - top) / 2 + 30, p); } });
sheet(1330, 380, 400, 520, 0.04, 23, (w) => { const b = doc(w, 'دراسة · 1965', 'Am J Clin Nutr · 1965 · Hegsted et al.', 'Quantitative effects of dietary fat on serum cholesterol in man', '"Only 1 RCT, conducted by Hegsted et al, concluded that reducing dietary cholesterol and substituting polyunsaturated fat for saturated fat substantially improved serum cholesterol levels."');
b.forEach((bx, i) => { const at = tPick[Math.min(i, 2)] + (i > 2 ? (i - 2) * 0.12 : 0); const p = k.enter(at, 0.28, 'out'); if (p <= 0) return; const X0 = bx[0] - 6, X1 = X0 + (bx[2] + 12) * p;
g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = HL; g.beginPath(); g.moveTo(X0, bx[1] - 15); g.lineTo(X1 - 8, bx[1] - 15); g.lineTo(X1, bx[1] + 15); g.lineTo(X0, bx[1] + 15); g.closePath(); g.fill(); g.restore(); }); });
sheet(1330, 780, 400, 520, -0.03, 31, (w) => { const b = doc(w, 'دراسة · 1964', 'The Lancet · 1964 · John Yudkin', 'Dietary fat and dietary sugar in relation to ischaemic heart-disease and diabetes', '"The review discounted these studies on the grounds that they contained questionable data or incorrect interpretation."');
const p = k.enter(tCall, 0.6, 'out'); if (p > 0) b.forEach((bx) => { g.save(); g.strokeStyle = MRED; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); for (let q = 0; q <= bx[2] * p; q += 6) { const X = bx[0] + q, Y = bx[1] + 15 + 4 * Math.sin(q / 9); if (q) g.lineTo(X, Y); else g.moveTo(X, Y); } g.stroke(); g.restore(); }); });
write('ولا', 330, 300, tWala, 58); write('رقم', 200, 300, tNum, 58);
write('تبرز', 1330, 70, tPick[2], 58);
write('ضعيف', 1030, 760, tWeak, 66);
write('على', 300, 450, tAla, 66); write('الهامش', 300, 545, tMar, 66);
if (k.t >= tMar) k.arrow(g, 300, 590, 120, 720, { p: k.enter(tMar, 0.4, 'out'), width: 7, color: MRED });
g.restore();
const vg = g.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 1.05); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.5)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
}