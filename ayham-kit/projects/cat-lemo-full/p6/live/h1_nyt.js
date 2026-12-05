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
const W = k.W, H = k.H, SER = 'Georgia, "Times New Roman", serif', PR = '#16181B', GR = '#55595F';
const tInv = 1.32, tMake = 3.16, tRain = 3.88, tWeap = 4.48;
const sf = (size, wt) => (wt || 400) + ' ' + size + 'px ' + SER;
const wrap = (str, size, wt, maxW) => { g.font = sf(size, wt); const out = []; let cur = ''; str.split(' ').forEach(w => { const tt = cur ? cur + ' ' + w : w; if (cur && g.measureText(tt).width > maxW) { out.push(cur); cur = w; } else cur = tt; }); if (cur) out.push(cur); return out; };
const txt = (s, x, y, size, wt, col, al) => { g.font = sf(size, wt); g.fillStyle = col || PR; g.textAlign = al || 'left'; g.textBaseline = 'alphabetic'; g.direction = 'ltr'; g.fillText(s, x, y); };
g.fillStyle = '#121418'; g.fillRect(0, 0, W, H);
const KC = [[0, 500, 560, 0.74], [tInv, 500, 560, 0.74], [tInv + 0.9 /*end*/, 500, 330, 1.25], [tWeap, 500, 330, 1.27], [tWeap + 0.8 /*end*/, 500, 700, 1.32], [k.dur, 500, 710, 1.36]];
let cam = KC[KC.length - 1]; for (let i = 1; i < KC.length; i++) if (k.t < KC[i][0]) { const a = KC[i - 1], b = KC[i], u = k.map(k.t, a[0], b[0], 0, 1, 'inOut'); cam = [0, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u, a[3] + (b[3] - a[3]) * u]; break; }
const p = k.enter(0, 0.7, 'out'), tilt = 0.12 * (1 - p);
g.save(); g.translate(W / 2 + (1 - p) * 600, H / 2 + (1 - p) * 500); g.rotate(-tilt); g.scale(cam[3], cam[3]); g.translate(-cam[1], -cam[2]);
g.shadowColor = 'rgba(0,0,0,0.7)'; g.shadowBlur = 60; g.shadowOffsetY = 30; g.fillStyle = '#F6F4EE'; g.fillRect(0, 0, 1000, 1400); g.shadowColor = 'transparent';
let s = 9; const rnd = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; for (let i = 0; i < 220; i++) { g.fillStyle = 'rgba(80,70,60,' + (0.04 + rnd() * 0.08).toFixed(3) + ')'; g.fillRect(rnd() * 1000, rnd() * 1400, 1.5, 1.5); }
g.fillStyle = PR; g.fillRect(40, 36, 920, 2); txt('The New York Times', 500, 116, 70, 700, PR, 'center');
g.fillRect(40, 140, 920, 1.5); txt('NEW YORK, MONDAY, JULY 3, 1972', 500, 164, 17, 400, GR, 'center'); g.fillRect(40, 176, 920, 3);
txt('Rainmaking Is Used', 500, 262, 66, 700, PR, 'center'); txt('As Weapon by U.S.', 500, 338, 66, 700, PR, 'center');
g.fillRect(380, 362, 240, 1.5);
const deck = wrap('Cloud-Seeding in Indochina Is Said to Be Aimed at Hindering Troop Movements and Suppressing Antiaircraft Fire', 27, 400, 760);
deck.forEach((l, i) => txt(l, 500, 404 + i * 34, 27, 400, PR, 'center'));
let y = 404 + deck.length * 34 + 30; txt('By SEYMOUR M. HERSH', 500, y, 18, 700, PR, 'center'); txt('Special to The New York Times', 500, y + 24, 15, 400, GR, 'center');
y += 70; const col = 840, x0 = 80;
const lead = wrap('WASHINGTON, July 2—The United States has been secretly seeding clouds over North Vietnam, Laos and South Vietnam to increase and control the rainfall for military purposes.', 26, 400, col);
if (k.t >= tWeap) { const hp = k.enter(tWeap, 0.6, 'out'); g.fillStyle = 'rgba(232,176,74,0.55)'; lead.forEach((l, i) => { g.font = sf(26, 400); const w = g.measureText(l).width; const f = Math.min(1, Math.max(0, hp * lead.length - i)); g.fillRect(x0 - 4, y + i * 34 - 24, (w + 8) * f, 32); }); }
lead.forEach((l, i) => txt(l, x0, y + i * 34, 26, 400)); y += lead.length * 34 + 14;
['Government sources, both civilian and military, said during an extensive series of interviews that the Air Force cloud-seeding program has been aimed most recently at hindering movement of North Vietnamese troops and equipment and suppressing enemy antiaircraft missile fire.',
'The disclosure confirmed growing speculation in Congressional and scientific circles about the use of weather modification in Southeast Asia.'].forEach(par => {
const L = wrap(par, 24, 400, col); L.forEach((l, i) => txt(l, x0, y + i * 32, 24, 400, '#2A2D31')); y += L.length * 32 + 12; });
g.restore();
sayW(g, k, ['نيويورك', 'تايمز'], [0, 0.52], 1830, 120, { size: 64, plate: 'rgba(10,10,12,0.88)', bar: RED });
sayW(g, k, ['3 تموز 1972'], [0], 1830, 222, { size: 38, color: AMB, plate: 'rgba(10,10,12,0.88)' });
if (k.t >= tMake) { g.save(); g.shadowColor = 'rgba(0,0,0,0.35)'; g.shadowBlur = 14; g.fillStyle = '#fff'; g.fillRect(860, 958, 500, 92); g.restore();
sayW(g, k, ['صنع', 'المطر', 'كسلاح'], [tMake, tRain, tWeap], 1330, 1004, { size: 50, weight: 900, color: '#111' }); }
sayW(g, k, ['تحقيق'], [tInv], 1830, 320, { size: 52, color: INK, plate: 'rgba(10,10,12,0.88)', until: tMake });
k.text(g, 'The New York Times, July 3, 1972, p. 1 · reprinted in the Senate hearing on S. Res. 281 (1972)', 1860, 1058, { size: 15, weight: 500, color: 'rgba(220,224,228,0.7)', align: 'right' });
}