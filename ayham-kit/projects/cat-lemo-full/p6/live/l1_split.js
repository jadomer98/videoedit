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
const TL = { Y: '#FFD400', C: '#3FD8FF', R: '#FF3B30', CH: '#F4F1E8', CARD: 'rgba(8,12,14,0.9)' };
TL.marker = function (g, pts, p, o) {
o = o || {}; if (p <= 0) return; const w = o.w || 9, col = o.color || TL.Y;
const P = pts.map((q, i) => [q[0] + Math.sin(i * 12.9898) * 2.2, q[1] + Math.cos(i * 78.233) * 2.2]);
const L = []; let tot = 0; for (let i = 1; i < P.length; i++) { const d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); L.push(d); tot += d; }
const path = () => { g.beginPath(); g.moveTo(P[0][0], P[0][1]); let acc = 0; const lim = tot * p; let end = P[0], ang = 0;
for (let i = 1; i < P.length; i++) { ang = Math.atan2(P[i][1] - P[i - 1][1], P[i][0] - P[i - 1][0]);
if (acc + L[i - 1] <= lim) { g.lineTo(P[i][0], P[i][1]); acc += L[i - 1]; end = P[i]; } else { const u = (lim - acc) / L[i - 1]; end = [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * u, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * u]; g.lineTo(end[0], end[1]); break; } }
return [end, ang]; };
g.save(); g.lineJoin = 'round'; g.lineCap = 'round'; if (o.dash) g.setLineDash(o.dash);
path(); g.strokeStyle = 'rgba(0,0,0,0.55)'; g.lineWidth = w + 6; g.stroke();
g.shadowColor = col; g.shadowBlur = 18; const [end, ang] = path(); g.strokeStyle = col; g.lineWidth = w; g.stroke(); g.shadowBlur = 0;
path(); g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = w * 0.28; g.stroke();
if (o.arrow && p > 0.9) { const s = (p - 0.9) / 0.1, hl = w * 3.4 * s; g.setLineDash([]); g.fillStyle = col; g.beginPath(); g.moveTo(end[0] + Math.cos(ang) * hl * 0.4, end[1] + Math.sin(ang) * hl * 0.4);
g.lineTo(end[0] + Math.cos(ang + 2.5) * hl, end[1] + Math.sin(ang + 2.5) * hl); g.lineTo(end[0] + Math.cos(ang - 2.5) * hl, end[1] + Math.sin(ang - 2.5) * hl); g.closePath(); g.fill(); }
g.restore();
};
TL.ring = function (g, x, y, r, p, t, col) {
col = col || TL.Y; if (p <= 0) return; const ry = r * 0.36;
g.save(); g.lineCap = 'round';
g.strokeStyle = 'rgba(0,0,0,0.5)'; g.lineWidth = 12; g.beginPath(); g.ellipse(x, y, r, ry, 0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * p); g.stroke();
g.shadowColor = col; g.shadowBlur = 16; g.strokeStyle = col; g.lineWidth = 7; g.beginPath(); g.ellipse(x, y, r, ry, 0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * p); g.stroke(); g.shadowBlur = 0;
if (p >= 1) { g.setLineDash([18, 14]); g.lineDashOffset = -t * 60; g.globalAlpha = 0.7; g.lineWidth = 3; g.beginPath(); g.ellipse(x, y, r * 1.18, ry * 1.18, 0, 0, Math.PI * 2); g.stroke(); }
g.restore();
};
TL.cross = function (g, x, y, s, p) {
if (p <= 0) return; const a = Math.min(1, p * 2), b = Math.max(0, p * 2 - 1);
TL.marker(g, [[x - s, y - s * 0.6], [x + s, y + s * 0.6]], a, { color: TL.R, w: 11 });
if (b > 0) TL.marker(g, [[x + s, y - s * 0.6], [x - s, y + s * 0.6]], b, { color: TL.R, w: 11 });
};
TL.area = function (g, poly, p, x0, x1) {
if (p <= 0) return; g.save(); g.beginPath(); g.rect(x0, 0, (x1 - x0) * p, 4000); g.clip();
g.beginPath(); poly.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.closePath();
g.fillStyle = 'rgba(255,59,48,0.36)'; g.fill(); g.setLineDash([16, 10]); g.strokeStyle = TL.R; g.lineWidth = 4; g.stroke();
g.clip(); g.setLineDash([]); g.strokeStyle = 'rgba(255,59,48,0.55)'; g.lineWidth = 3; for (let x = -1200; x < 3000; x += 34) { g.beginPath(); g.moveTo(x, 1100); g.lineTo(x + 700, 0); g.stroke(); }
g.restore();
};
TL.freeze = function (g, k, at, until) {
if (k.t < at || k.t >= until) return;
const f = 1 - Math.min(1, (k.t - at) / 0.1); if (f > 0) { g.fillStyle = 'rgba(255,255,255,' + (0.55 * f).toFixed(3) + ')'; g.fillRect(0, 0, k.W, k.H); }
const vg = g.createRadialGradient(k.W / 2, k.H / 2, k.H * 0.3, k.W / 2, k.H / 2, k.H); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,10,20,0.5)'); g.fillStyle = vg; g.fillRect(0, 0, k.W, k.H);
};
TL.spot = function (g, k, cx, cy, rx, ry, at, until) {
if (k.t < at || k.t >= until) return; const a = 0.42 * Math.min(1, (k.t - at) / 0.3);
g.save(); g.beginPath(); g.rect(0, 0, k.W, k.H); g.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); g.fillStyle = 'rgba(0,0,0,' + a.toFixed(3) + ')'; g.fill('evenodd'); g.restore();
};
TL.bug = function (g, k, name, mode, live) {
const x1 = 1880, x0 = 1452, y0 = 38;
g.fillStyle = '#080C0E'; g.fillRect(x0, y0, x1 - x0, 72); g.fillStyle = TL.Y; g.fillRect(x1 - 190, y0, 190, 72);
k.text(g, name, x1 - 95, y0 + 37, { size: 30, weight: 800, color: '#080C0E', align: 'center' });
if (live) { g.fillStyle = TL.R; g.beginPath(); g.arc(x0 + 28, y0 + 36, 8, 0, Math.PI * 2); g.fill(); }
k.text(g, mode, x1 - 214, y0 + 37, { size: 28, weight: 700, color: live ? '#FFFFFF' : TL.Y, align: 'right' });
};
TL.clock = function (g, k, src, paused) {
g.fillStyle = 'rgba(8,12,14,0.85)'; g.fillRect(40, 38, 330, 52);
const s = (paused ? '❚❚ ' : '▶ ') + ('0' + src.toFixed(2)).slice(-5) + 's  F' + Math.round(src * 25);
g.save(); g.font = k.font(26, 600); g.fillStyle = paused ? TL.Y : TL.CH; g.textAlign = 'left'; g.textBaseline = 'middle'; g.direction = 'ltr'; g.fillText(s, 58, 64); g.restore();
};
TL.card = function (g, k, x, y, words, times, col, size) {
if (k.t < times[0]) return; size = size || 52;
g.save(); g.font = k.font(size, 800); const gap = size * 0.28, tot = words.reduce((a, w) => a + g.measureText(w).width, 0) + gap * (words.length - 1); g.restore();
const a = k.enter(times[0], 0.2, 'out'), w = tot + size * 1.2, h = size * 1.7;
g.save(); g.globalAlpha = a; g.fillStyle = TL.CARD; g.fillRect(x - w, y - h / 2, w, h); g.fillStyle = col || TL.Y; g.fillRect(x - 8, y - h / 2, 8, h); g.restore();
sayW(g, k, words, times, x - size * 0.6, y, { size: size, weight: 800, color: TL.CH });
};
const C = {};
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