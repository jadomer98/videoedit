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
const tD = 5.12, tL = 6.32, z = 1 + 0.05 * k.t / k.dur, P = (x, y) => [960 + (x - 960) * z, 540 + (y - 540) * z];
const city = (pt, box, at, words, times, cap) => {
if (k.t < times[0]) return; const [x, y] = P(pt[0], pt[1]), e = k.enter(times[0], 0.4, 'out');
g.save(); g.strokeStyle = RED; g.lineWidth = 5; g.beginPath(); g.arc(x, y, 16 + 30 * (1 - e), 0, Math.PI * 2 * e); g.stroke(); g.fillStyle = RED; g.beginPath(); g.arc(x, y, 6, 0, Math.PI * 2); g.fill(); g.restore();
if (k.t >= at) { const [bx, by, bw, bh] = box, p = k.enter(at, 0.3, 'out'), ex = bx + bw / 2, ey = by + bh;
g.save(); g.strokeStyle = 'rgba(244,241,234,0.85)'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (ex - x) * p, y + (ey - y) * p); g.stroke();
g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(bx, by, bw, bh * p); g.restore();
k.text(g, cap, bx, by + bh + 26, { size: 14, weight: 500, color: 'rgba(230,226,218,0.75)', align: 'left' }); }
sayW(g, k, words, times, box[0] + box[2] - 16, box[1] + box[3] - 30, { size: 44, plate: 'rgba(10,10,12,0.82)' });
};
city([1491.5, 494.9], [1240, 110, 600, 340], tD, ['واشنطن'], [tD], '2125 S Street NW, Washington, D.C. · Wikimedia Commons, CC BY-SA 3.0');
city([305, 640], [80, 110, 600, 340], tL, ['لوس', 'أنجلوس'], [5.88, tL], 'Los Angeles · aerial, stock footage (Pixabay 132055)');
const e = k.enter(0, 0.4, 'out'); g.save(); g.globalAlpha = e; k.text(g, '1977', 330, 1010, { size: 170, weight: 800, color: INK, align: 'center' }); g.restore();
sayW(g, k, ['8 تموز'], [2.68], 330, 840, { size: 40, color: AMB, align: 'center' });
sayW(g, k, ['داهم', 'الـFBI', 'مكاتب', 'الساينتولوجي'], [2.68, 3.32, 3.96, 4.4], 1840, 1000, { size: 58, plate: 'rgba(10,10,12,0.86)', bar: RED });
}