const INK = '#F4F1EA', RED = '#D93A2B', AMB = '#E8B04A';
function grade(g, k, dark) {   // documentary grade over the stock clip: darker, vignette, low band
const W = k.W, H = k.H;
g.fillStyle = 'rgba(6,8,12,' + (dark == null ? 0.42 : dark) + ')'; g.fillRect(0, 0, W, H);
const vg = g.createRadialGradient(W / 2, H / 2, H * 0.25, W / 2, H / 2, H * 0.95);
vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.75)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
const lb = g.createLinearGradient(0, H * 0.45, 0, H);
lb.addColorStop(0, 'rgba(0,0,0,0)'); lb.addColorStop(1, 'rgba(0,0,0,0.72)'); g.fillStyle = lb; g.fillRect(0, H * 0.45, W, H * 0.55);
}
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
function draw(g, t, k) {
const tSw = 3.12, tZr = 3.72, tOpen = 7.6, tDim = 8.72;
g.save(); g.beginPath(); g.rect(0, 0, 960, 1080); g.clip();
const on = k.t >= tZr, flip = k.enter(tZr, 0.18, 'out');
const sky = g.createLinearGradient(0, 0, 0, 1080); sky.addColorStop(0, on ? '#3b4a5c' : '#4f86c6'); sky.addColorStop(1, on ? '#8a96a3' : '#cfe3f2'); g.fillStyle = sky; g.fillRect(0, 0, 960, 1080);
if (!on) { const sg = g.createRadialGradient(760, 220, 10, 760, 220, 160); sg.addColorStop(0, 'rgba(255,248,220,0.95)'); sg.addColorStop(1, 'rgba(255,248,220,0)'); g.fillStyle = sg; g.fillRect(560, 40, 400, 360); }
else { g.strokeStyle = 'rgba(230,236,244,0.55)'; g.lineWidth = 2; const f = Math.floor(k.t * 25);
for (let i = 0; i < 90; i++) { const x = ((i * 137 + f * 23) % 1000) - 20, y = ((i * 89 + f * 61) % 1100) - 40; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 14, y + 46); g.stroke(); } }
g.fillStyle = 'rgba(40,52,40,0.9)'; g.beginPath(); g.moveTo(0, 1080); for (let x = 0; x <= 960; x += 40) g.lineTo(x, 900 - 40 * Math.sin(x / 170) - 18 * Math.sin(x / 47)); g.lineTo(960, 1080); g.closePath(); g.fill();
if (k.t >= tSw) {   // the switch lands on «بكبسة» (drops in, hop), flips on «زر»
const L = k.enter(tSw, 0.3, 'in'), y = 600 - 700 * (1 - L), d = k.t - tSw - 0.3 /*end*/, hop = d > 0 ? Math.exp(-d * 12) * Math.sin(d * 40) * 8 : 0;
g.save(); g.translate(480, y - hop); g.shadowColor = 'rgba(0,0,0,0.45)'; g.shadowBlur = 40; g.shadowOffsetY = 20;
g.fillStyle = '#2a2d31'; k.rr(g, -170, -220, 340, 440, 28); g.fill(); g.shadowColor = 'transparent';
g.fillStyle = '#16181b'; k.rr(g, -60, -150, 120, 300, 20); g.fill();
const ang = -0.5 + flip; g.save(); g.rotate(ang); g.fillStyle = on ? RED : '#d9dde2'; k.rr(g, -26, -190, 52, 190, 26); g.fill(); g.restore();
g.fillStyle = '#d9dde2'; g.beginPath(); g.arc(0, 0, 30, 0, Math.PI * 2); g.fill();
g.restore();
}
sayW(g, k, ['إنك', 'تتحكم', 'بكل', 'الجو'], [1.68, 1.88, 2.4, 2.72], 900, 140, { size: 66, color: '#101418', weight: 800 });
sayW(g, k, ['بكبسة', 'زر'], [tSw, tZr], 900, 236, { size: 66, color: RED, weight: 800 });
if (k.t >= tDim) { g.fillStyle = 'rgba(6,8,10,' + (0.68 * k.enter(tDim, 0.35, 'out')).toFixed(3) + ')'; g.fillRect(0, 0, 960, 1080); }
g.restore();
const op = k.enter(tOpen, 0.45, 'inOut');
if (op < 1) { g.fillStyle = '#0d1013'; g.fillRect(960, 0, 960, 1080 * (1 - op)); }
else grade(g, k, 0.18);
sayW(g, k, ['وبين', 'إنك', 'تحاول', 'تزيد'], [4.12, 4.48, 4.72, 5.12], 1440, 420, { size: 70, align: 'center', until: tOpen });
sayW(g, k, ['نسبة', 'نزول', 'المطر'], [5.8, 6.36, 6.84], 1440, 540, { size: 90, align: 'center', color: AMB, until: tOpen });
sayW(g, k, ['بغيوم', 'موجودة'], [tOpen, tDim], 1840, 960, { size: 76 });
g.fillStyle = RED; g.fillRect(957, 0, 6, 1080);
sayW(g, k, ['في', 'فرق', 'بين'], [0.84, 1.12, 1.48], 960, 1000, { size: 58, align: 'center', plate: 'rgba(10,10,12,0.86)', until: tOpen });
if (k.t >= tOpen) { g.fillStyle = RED; g.fillRect(1846, 912, 6, 92 * k.enter(tOpen, 0.4, 'out')); }
}