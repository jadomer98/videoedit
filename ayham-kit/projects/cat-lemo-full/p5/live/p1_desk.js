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
const W = k.W, H = k.H, PAPER = '#F4F2EC', PRINT = '#151515', GREY = '#55524B', MRED = '#D4231B';
const rnd = (s) => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
const tR = 0.28, tS = [0.76, 1.24, 2.24, 2.88], tOld = 3.56;
const LAB = [['ورقة', tR], ['بتجمع', tS[0]], ['وبتناقش', tS[1]], ['نتائج', tS[2]], ['دراسات', tS[3]], ['سابقة', tOld]];
const STU = [
[440, 330, -0.08, 'دراسة · 1957', 'The Lancet · 1957', 'Diet and coronary thrombosis: hypothesis and fact', 'John Yudkin'],
[1480, 320, 0.07, 'دراسة · 1964', 'The Lancet · 1964', 'Dietary fat and dietary sugar in relation to ischaemic heart-disease and diabetes', 'John Yudkin'],
[430, 790, 0.05, 'دراسة · 1965', 'Am J Clin Nutr · 1965', 'Quantitative effects of dietary fat on serum cholesterol in man', 'Hegsted, McGandy, Myers, Stare'],
[1500, 790, -0.06, 'دراسة · 1966', 'Am J Clin Nutr · 1966', 'Some interesting relationships between dietary carbohydrates and serum cholesterol', 'Lopez, Hodges, Krehl']];
const lands = [tR].concat(tS).filter(x => k.t >= x), last = lands.length ? lands[lands.length - 1] : -9, big = last === tR ? 2.2 : 1;
const jolt = k.t > last ? Math.exp(-(k.t - last) * 12) * Math.sin((k.t - last) * 50) * 5 * big : 0;
const z = 1 + 0.07 * k.p, roll = 0.017 * k.p + 0.003 * Math.sin(t * 0.9);
g.save(); g.translate(W / 2, H / 2); g.scale(z, z); g.rotate(roll); g.translate(-W / 2, -H / 2 + jolt);
const gr = g.createRadialGradient(W / 2, H / 2, 200, W / 2, H / 2, W * 0.8); gr.addColorStop(0, '#327354'); gr.addColorStop(1, '#245A40'); g.fillStyle = gr; g.fillRect(-200, -200, W + 400, H + 400);
for (let x = -200; x < W + 200; x += 40) { g.strokeStyle = x % 200 === 0 ? 'rgba(236,232,180,0.26)' : 'rgba(236,232,180,0.12)'; g.lineWidth = x % 200 === 0 ? 2 : 1; g.beginPath(); g.moveTo(x, -200); g.lineTo(x, H + 200); g.stroke(); }
for (let y = -200; y < H + 200; y += 40) { g.strokeStyle = y % 200 === 0 ? 'rgba(236,232,180,0.26)' : 'rgba(236,232,180,0.12)'; g.lineWidth = y % 200 === 0 ? 2 : 1; g.beginPath(); g.moveTo(-200, y); g.lineTo(W + 200, y); g.stroke(); }
for (let x = 200; x < W; x += 200) k.text(g, String(x / 40), x + 4, 26, { size: 18, weight: 600, color: 'rgba(236,232,180,0.55)', align: 'left' });
const sheet = (x, y, w, h, r, at, seed, fill) => {
if (k.t < at) return null; const L = k.enter(at, 0.3, 'in'), lift = 1 - L, dt = k.t - at - 0.3 /*end*/;   // appears ON its word, lands 0.3 s later
const hop = dt > 0 ? Math.exp(-dt * 14) * Math.sin(dt * 40) * 5 : 0, rr = r + 0.22 * lift + (dt > 0 ? 0.1 * r * Math.exp(-dt * 8) * Math.cos(dt * 18) : 0), s = 1 + 0.16 * lift;
g.save(); g.translate(x - 120 * lift, y - 260 * lift - hop); g.rotate(rr); g.scale(s, s);
g.shadowColor = 'rgba(0,0,0,0.45)'; g.shadowBlur = 16 + 70 * lift; g.shadowOffsetX = 8 + 60 * lift; g.shadowOffsetY = 12 + 80 * lift; g.fillStyle = PAPER; g.fillRect(-w / 2, -h / 2, w, h); g.shadowColor = 'transparent';
g.strokeStyle = 'rgba(0,0,0,' + (0.28 * L).toFixed(3) + ')'; g.lineWidth = 1.5; g.strokeRect(-w / 2, -h / 2, w, h);
const r2 = rnd(seed); for (let i = 0; i < 70; i++) { g.fillStyle = 'rgba(60,50,40,' + (0.05 + r2() * 0.12).toFixed(3) + ')'; g.fillRect(-w / 2 + r2() * w, -h / 2 + r2() * h, 1.5, 1.5); }
g.translate(-w / 2, -h / 2); fill(w, h); g.restore(); return true; };
const study = (s) => (w, h) => {
k.text(g, s[3], w - 24, 34, { size: 24, weight: 800, color: MRED, align: 'right' }); g.fillStyle = PRINT; g.fillRect(24, 58, w - 48, 2);
drawL(g, k, [[s[4], 0]], 24, 88, 20, 700, GREY, 24);
drawL(g, k, wrapL(g, k, s[5], 27, 800, w - 48), 24, 134, 27, 800, PRINT, 34);
drawL(g, k, wrapL(g, k, s[6], 20, 500, w - 48), 24, h - 44, 20, 500, GREY, 24); };
STU.forEach((s, i) => sheet(s[0], s[1], 300, 390, s[2], tS[i], 11 + i * 7, study(s)));
sheet(960, 545, 560, 700, 0.02, tR, 99, (w, h) => {
k.text(g, 'مراجعة علمية · 1967', w - 36, 44, { size: 30, weight: 800, color: MRED, align: 'right' });
drawL(g, k, [['The New England Journal of Medicine · July 27, 1967', 0]], 36, 88, 20, 700, GREY, 24); g.fillStyle = PRINT; g.fillRect(36, 110, w - 72, 3);
const TL = wrapL(g, k, 'Dietary Fats, Carbohydrates and Atherosclerotic Vascular Disease', 34, 800, w - 72); drawL(g, k, TL, 36, 156, 34, 800, PRINT, 41);
drawL(g, k, [['Robert B. McGandy · D. Mark Hegsted · Fredrick J. Stare', 0]], 36, 156 + TL.length * 41 + 4, 19, 600, GREY, 24);
g.fillStyle = 'rgba(21,21,21,0.08)'; g.fillRect(28, 350, w - 56, 220);
drawL(g, k, wrapL(g, k, '"The review summarized findings from epidemiologic, experimental, and mechanistic studies examining the role of sucrose in CHD"', 24, 600, w - 90), 44, 384, 24, 600, PRINT, 31);
drawL(g, k, [['— Kearns et al., JAMA Intern Med 2016', 0]], 44, 548, 18, 500, GREY, 22);
});
if (k.t >= tOld) {   // red marker: each study → the review, all drawn on «سابقة»
const tgt = [[700, 360], [1220, 360], [700, 760], [1220, 760]];
STU.forEach((p, i) => { const pp = k.enter(tOld, 0.4, 'out'); k.arrow(g, p[0] + (p[0] < 960 ? 120 : -120), p[1], tgt[i][0], tgt[i][1], { p: pp, width: 7, color: MRED }); });
}
g.restore();
if (k.t >= tR) { g.save(); g.translate(0, 0); g.shadowColor = 'rgba(0,0,0,0.35)'; g.shadowBlur = 14; g.fillStyle = '#fff'; g.fillRect(270, 958, 1380, 92); g.restore();
sayW(g, k, LAB.map(x => x[0]), LAB.map(x => x[1]), 1610, 1004, { size: 48, weight: 900, color: '#111' }); }
const vg = g.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 1.05); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.45)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
}