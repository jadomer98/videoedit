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
const tPush = 0.6, tHi = 2.72;
const CW = [['ما', 1.16], ['عاد', 1.4], ['بس', 1.72], ['عن', 2.04], ['شو', 2.28], ['قالت', tHi], ['المراجعة', 3.12]];
g.fillStyle = '#15181C'; g.fillRect(0, 0, W, H);
const rb = rnd(9); g.save(); g.filter = 'blur(9px)';
for (let i = 0; i < 16; i++) { const x = (i % 4) * 520 - 140 + rb() * 80 - t * 10, y = Math.floor(i / 4) * 330 - 90 + rb() * 60; g.save(); g.translate(x + 200, y + 140); g.rotate((rb() - 0.5) * 0.12);
g.fillStyle = 'rgba(233,234,236,0.16)'; g.fillRect(-200, -140, 400, 280); g.fillStyle = 'rgba(120,124,130,0.22)'; g.fillRect(-170, -110, 160, 110); g.fillStyle = 'rgba(200,202,206,0.18)'; for (let j = 0; j < 5; j++) g.fillRect(10, -100 + j * 26, 160, 8); g.restore(); }
g.restore();
const p = k.enter(0, 0.6, 'out'), sp = t > 0.6 ? Math.exp(-(t - 0.6) * 4.5) * Math.sin((t - 0.6) * 10) : 0, tilt = -0.2 * (1 - p) - 0.03 * sp, sq = 0.74 + 0.26 * p;
const KC = [[0, 500, 620, 0.64], [tPush, 500, 600, 0.68], [tHi, 520, 700, 1.0], [k.dur, 520, 712, 1.04]];
let cam = KC[KC.length - 1]; for (let i = 1; i < KC.length; i++) if (k.t < KC[i][0]) { const a = KC[i - 1], b = KC[i], u = k.map(k.t, a[0], b[0], 0, 1, 'inOut'); cam = [0, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u, a[3] + (b[3] - a[3]) * u]; break; }
g.save(); g.translate(W / 2 - (1 - p) * 700, H / 2 + (1 - p) * 700); g.rotate(-tilt); g.scale(cam[3], cam[3] * sq); g.translate(-cam[1], -cam[2]);
g.shadowColor = 'rgba(0,0,0,0.7)'; g.shadowBlur = 60; g.shadowOffsetY = 30; g.fillStyle = '#FCFCFA'; g.fillRect(0, 0, 1000, 1240); g.shadowColor = 'transparent';
const rr = rnd(31); for (let i = 0; i < 160; i++) { g.fillStyle = 'rgba(80,80,80,' + (0.03 + rr() * 0.06).toFixed(3) + ')'; g.fillRect(rr() * 1000, rr() * 1240, 1.5, 1.5); }
g.save(); g.font = k.font(52, 900); g.fillStyle = INKP; g.textAlign = 'left'; g.direction = 'ltr'; g.textBaseline = 'middle'; g.fillText('JAMA Internal Medicine', 60, 80); g.restore();
g.fillStyle = '#C1272D'; g.fillRect(60, 118, 880, 5);
drawL(g, k, [['Published online September 12, 2016 · 176(11):1680–1685', 0]], 60, 156, 23, 600, GREY, 28);
k.text(g, 'كيرنز وزملاؤها · 2016', 940, 156, { size: 28, weight: 800, color: '#C1272D', align: 'right' });
const T1 = wrapL(g, k, 'Sugar Industry and Coronary Heart Disease Research: A Historical Analysis of Internal Industry Documents', 50, 800, 880);
drawL(g, k, T1, 60, 236, 50, 800, INKP, 60);
const yA = 236 + T1.length * 60 + 10; drawL(g, k, [['Cristin E. Kearns, Laura A. Schmidt, Stanton A. Glantz', 0]], 60, yA, 27, 600, GREY, 32);
g.fillStyle = 'rgba(22,24,27,0.4)'; g.fillRect(60, yA + 36, 880, 1.5);
const A1 = wrapL(g, k, 'The SRF set the review\'s objective, contributed articles for inclusion, and received drafts.', 34, 500, 880);
const yB = yA + 92; drawL(g, k, A1, 60, yB, 34, 500, INKP, 46);
const A2 = wrapL(g, k, 'The SRF\'s funding and role was not disclosed.', 34, 800, 880), yC = yB + A1.length * 46 + 12;
A2.forEach(([l, w], i) => { const q = k.enter(tHi, 0.55, 'out'); if (q <= 0) return; const y = yC + i * 46, X0 = 52, X1 = X0 + (w + 16) * q;
g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = HL; g.beginPath(); g.moveTo(X0, y - 24); g.lineTo(X1 - 10, y - 25); g.lineTo(X1, y + 23); g.lineTo(X0, y + 22); g.closePath(); g.fill(); g.restore(); });
drawL(g, k, A2, 60, yC, 34, 800, INKP, 46);
drawL(g, k, [['— Abstract', 0]], 60, yC + A2.length * 46 + 20, 22, 500, GREY, 26);
g.restore();
g.save(); g.translate(600, 900); g.rotate(-0.03); g.translate(-600, -900);
sayW(g, k, CW.map(x => x[0]), CW.map(x => x[1]), 1020, 900, { size: 52, weight: 800, color: '#F4F1EA', plate: '#101113', bar: RED });
g.restore();
const vg = g.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 1.05); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.55)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
}