const INK = '#F4F1EA', RED = '#D93A2B', AMB = '#E8B04A';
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
function draw(g, t, k) {
const S = 1.08 * (1 + 0.08 * k.t / k.dur), P = (x, y) => [960 + (x - 960) * S, 540 + (y - 540) * S];
const tEsp = 0.92;
const ul = (x0, x1, y, at, col) => { if (k.t < at) return; const p = k.enter(at, 0.5, 'out'), a = P(x0, y), b = P(x0 + (x1 - x0) * p, y);
g.save(); g.lineCap = 'round'; g.strokeStyle = 'rgba(0,0,0,0.35)'; g.lineWidth = 9; g.beginPath(); g.moveTo(a[0], a[1] + 2); g.lineTo(b[0], b[1] + 2); g.stroke();
g.strokeStyle = col || RED; g.lineWidth = 6; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); g.restore(); };
ul(770, 1157, 168, 0);
if (k.t >= tEsp) { const c = P(973, 392), p = k.enter(tEsp, 0.5, 'out'); g.save(); g.strokeStyle = RED; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.ellipse(c[0], c[1], 160 * S, 34 * S, -0.03, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * p); g.stroke(); g.restore(); }
const tp = k.enter(0, 0.6, 'in');
if (tp < 1) {
const tear = []; for (let i = 0; i <= 24; i++) { const u = i / 24; tear.push([700 + 560 * u + (i % 2 ? 18 : -14) + 9 * Math.sin(i * 2.3), -20 + 1120 * u]); }
const page = () => { g.fillStyle = '#F6F4EE'; g.fillRect(-200, -200, 2320, 1480); g.fillStyle = '#16181B'; g.font = '700 120px Georgia, "Times New Roman", serif'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.direction = 'ltr';
g.fillText('Rainmaking Is Used', 960, 420); g.fillText('As Weapon by U.S.', 960, 560); g.font = '400 40px Georgia, "Times New Roman", serif';
g.fillText('Cloud-Seeding in Indochina Is Said to Be Aimed at', 960, 660); g.fillText('Hindering Troop Movements and Suppressing Antiaircraft Fire', 960, 712); };
[[-1, -620, -420, -0.25], [1, 640, 520, 0.22]].forEach(([side, dx, dy, rot]) => {
g.save(); g.translate(dx * tp, dy * tp); g.translate(960, 540); g.rotate(rot * tp); g.translate(-960, -540);
g.beginPath(); if (side < 0) { g.moveTo(-300, -300); tear.forEach(q => g.lineTo(q[0], q[1])); g.lineTo(-300, 1400); } else { g.moveTo(2300, -300); tear.forEach(q => g.lineTo(q[0], q[1])); g.lineTo(2300, 1400); }
g.closePath(); g.shadowColor = 'rgba(0,0,0,0.5)'; g.shadowBlur = 40; g.fillStyle = '#F6F4EE'; g.fill(); g.shadowColor = 'transparent'; g.clip(); page();
g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 7; g.beginPath(); tear.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.stroke(); g.restore(); });
}
headW(g, k, ['بالكونجرس'], [0], { x: 1870, y: 150 });
sayW(g, k, ['جلسات مجلس الشيوخ · تموز 1972'], [0], 1870, 236, { size: 32, color: AMB });
sayW(g, k, ['في', 'مسؤولين', 'ما', 'كانوا', 'مطّلعين', 'عليه'], [1.64, 1.84, 2.44, 2.64, 3.04, 3.68], 1800, 960, { size: 64, plate: 'rgba(10,10,12,0.86)', bar: RED });
k.text(g, 'Senate hearings on S. Res. 281, July 26–27, 1972 (U.S. Government Printing Office)', 120, 1050, { size: 15, weight: 500, color: 'rgba(220,224,228,0.7)', align: 'left' });
}