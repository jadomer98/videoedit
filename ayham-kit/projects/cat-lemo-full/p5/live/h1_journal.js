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
const W = k.W, H = k.H, INKP = '#16181B', GREY = '#5F646B', HL = 'rgba(232,176,74,0.8)';
const rnd = (s) => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
const tFocus = 3.24, tFat = 4.92, tChol = 5.44, tTo = 8.16, tLess = 8.48, tWt = 9.36, tEv = 9.72, tSug = 11.16;
g.fillStyle = '#15181C'; g.fillRect(0, 0, W, H);
const rb = rnd(5); g.save(); g.filter = 'blur(9px)';
for (let i = 0; i < 16; i++) { const x = (i % 4) * 520 - 120 + rb() * 80 - t * 9, y = Math.floor(i / 4) * 330 - 80 + rb() * 60; g.save(); g.translate(x + 200, y + 140); g.rotate((rb() - 0.5) * 0.12);
g.fillStyle = 'rgba(233,234,236,0.16)'; g.fillRect(-200, -140, 400, 280); g.fillStyle = 'rgba(120,124,130,0.22)'; g.fillRect(-170, -110, 160, 110); g.fillStyle = 'rgba(200,202,206,0.18)'; for (let j = 0; j < 5; j++) g.fillRect(10, -100 + j * 26, 160, 8); g.restore(); }
g.restore();
const p = k.enter(0, 0.85, 'out'), sp = t > 0.85 ? Math.exp(-(t - 0.85) * 4.5) * Math.sin((t - 0.85) * 10) : 0, tilt = 0.22 * (1 - p) + 0.035 * sp, sq = 0.72 + 0.28 * p - 0.02 * sp;
const KC = [[0, 500, 700, 0.62], [tFocus, 500, 690, 0.64], [tFat, 520, 690, 1.05], [tTo, 520, 700, 1.07], [tLess, 520, 930, 1.08], [k.dur, 520, 940, 1.12]];
let cam = KC[KC.length - 1]; for (let i = 1; i < KC.length; i++) if (k.t < KC[i][0]) { const a = KC[i - 1], b = KC[i], u = k.map(k.t, a[0], b[0], 0, 1, 'inOut'); cam = [0, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u, a[3] + (b[3] - a[3]) * u]; break; }
g.save(); g.translate(W / 2 + (1 - p) * 700, H / 2 + (1 - p) * 700); g.rotate(-tilt); g.scale(cam[3], cam[3] * sq); g.translate(-cam[1], -cam[2]);
g.shadowColor = 'rgba(0,0,0,0.7)'; g.shadowBlur = 60; g.shadowOffsetY = 30; g.fillStyle = '#FCFCFA'; g.fillRect(0, 0, 1000, 1400); g.shadowColor = 'transparent';
const rr = rnd(77); for (let i = 0; i < 160; i++) { g.fillStyle = 'rgba(80,80,80,' + (0.03 + rr() * 0.06).toFixed(3) + ')'; g.fillRect(rr() * 1000, rr() * 1400, 1.5, 1.5); }
g.save(); g.font = k.font(46, 900); g.fillStyle = INKP; g.textAlign = 'center'; g.direction = 'ltr'; g.textBaseline = 'middle'; g.fillText('The New England Journal of Medicine', 500, 80); g.restore();
g.fillStyle = INKP; g.fillRect(60, 124, 880, 3); g.fillRect(60, 132, 880, 1);
drawL(g, k, [['July 27, 1967 · Vol. 277, No. 4 · pp. 186–192', 0]], 64, 168, 24, 600, GREY, 28);
k.text(g, 'مراجعة علمية', 936, 168, { size: 30, weight: 800, color: '#C1272D', align: 'right' });
const TL = wrapL(g, k, 'Dietary Fats, Carbohydrates and Atherosclerotic Vascular Disease', 54, 800, 880); drawL(g, k, TL, 60, 250, 54, 800, INKP, 64);
drawL(g, k, [['Robert B. McGandy, D. Mark Hegsted and Fredrick J. Stare', 0]], 60, 250 + TL.length * 64 + 6, 28, 600, GREY, 32);
g.fillStyle = 'rgba(22,24,27,0.4)'; g.fillRect(60, 462, 880, 1.5);
drawL(g, k, [['What the review did, in the words of Kearns et al. (JAMA Intern Med, 2016):', 0]], 60, 510, 23, 600, GREY, 28);
const F = wrapL(g, k, '"...a literature review published in the New England Journal of Medicine, which singled out fat and cholesterol as the dietary causes of CHD"', 40, 700, 880);
const fb = drawL(g, k, F, 60, 580, 40, 700, INKP, 54);
const hiAt = [tFat, tChol]; fb.forEach((bx, i) => { if (i < fb.length - 2) return; const at = hiAt[i - (fb.length - 2)], q = k.enter(at, 0.35, 'out'); if (q <= 0) return; const X0 = bx[0] - 8, X1 = X0 + (bx[2] + 16) * q;   // English reads left → right
g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = HL; g.beginPath(); g.moveTo(X0, bx[1] - 26); g.lineTo(X1 - 10, bx[1] - 27); g.lineTo(X1, bx[1] + 25); g.lineTo(X0, bx[1] + 24); g.closePath(); g.fill(); g.restore(); });
const sh = k.enter(tLess, 0.9, 'inOut'), S = wrapL(g, k, '"and downplayed evidence that sucrose consumption was also a risk factor."', 40, 700, 880);
g.save(); g.translate(60, 580 + fb.length * 54 + 30); g.scale(1 - 0.45 * sh, 1 - 0.45 * sh); drawL(g, k, S, 0, 0, 40, 700, 'rgba(22,24,27,' + (1 - 0.55 * sh).toFixed(3) + ')', 54); g.restore();
const yC = 580 + fb.length * 54 + 30 + S.length * 54 + 60;
drawL(g, k, wrapL(g, k, 'The review concluded there was "no doubt" that the only dietary intervention required to prevent CHD was to reduce dietary cholesterol and substitute polyunsaturated fat for saturated fat in the American diet.', 27, 500, 880), 60, yC, 27, 500, GREY, 36);
g.restore();
const card = (words, times, until, col, x, y, rot) => { if (k.t < times[0] || (until && k.t >= until + 0.2)) return; const o = until ? k.clamp((until + 0.2 - k.t) / 0.2) : 1;
g.save(); g.globalAlpha = o; g.translate(x, y); g.rotate(rot); g.translate(-x, -y); sayW(g, k, words, times, x + 300, y, { size: 54, weight: 800, color: '#F4F1EA', plate: '#101113', bar: col }); g.restore(); };
card(['التركيز:', 'الدهون', 'والكوليسترول'], [tFocus, tFat, tChol], tTo, AMB, 1240, 975, 0.03);
card(['تقليل', 'وزن', 'أدلة', 'السكر'], [tLess, tWt, tEv, tSug], null, RED, 1240, 975, -0.025);
const vg = g.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 1.05); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.55)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
}