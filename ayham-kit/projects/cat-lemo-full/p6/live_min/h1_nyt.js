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