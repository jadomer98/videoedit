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
const W = k.W, H = k.H, SER = 'Georgia, "Times New Roman", serif', PR = '#17191C';
const tMil = 4.72, tW = 7.44, tL = 8.96, tS = 10.64;
const sf = (sz, wt) => (wt || 400) + ' ' + sz + 'px ' + SER;
const PX = 410, PY = 70, PW = 1100;
const body = 'Each State Party to this Convention undertakes not to engage in military or any other hostile use of environmental modification techniques having widespread, long-lasting or severe effects as the means of destruction, damage or injury to any other State Party.';
g.font = sf(34, 400); const words = body.split(' '), lines = []; let cur = [], cw = 0; const sp = g.measureText(' ').width, maxW = PW - 160;
words.forEach(w => { const ww = g.measureText(w).width; if (cur.length && cw + sp + ww > maxW) { lines.push(cur); cur = []; cw = 0; } cur.push([w, ww]); cw += (cur.length > 1 ? sp : 0) + ww; }); lines.push(cur);
const BY = 560, LH = 54, pos = {}; lines.forEach((L, i) => { let x = 80; L.forEach(([w, ww]) => { const key = w.replace(/[^a-z-]/gi, ''); if (!pos[key]) pos[key] = [x, BY + i * LH, ww]; x += ww + sp; }); });
const page = () => {
g.fillStyle = '#F5F2EA'; g.fillRect(0, 0, PW, 1300);
g.fillStyle = PR; g.font = sf(27, 700); g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.direction = 'ltr';
['CONVENTION ON THE PROHIBITION OF MILITARY OR ANY OTHER', 'HOSTILE USE OF ENVIRONMENTAL MODIFICATION TECHNIQUES'].forEach((l, i) => g.fillText(l, PW / 2, 150 + i * 40));
g.font = sf(24, 400); g.fillStyle = '#4A4D52'; g.fillText('Opened for signature at Geneva on 18 May 1977 · Entered into force 5 October 1978', PW / 2, 262);
g.fillStyle = PR; g.fillRect(PW / 2 - 120, 300, 240, 2); g.font = sf(32, 700); g.fillText('Article I', PW / 2, 420);
if (k.t >= tMil) { const hp = k.enter(tMil, 0.6, 'out'), a = pos['military'], b = pos['hostile'], u = pos['use'];
g.fillStyle = 'rgba(232,176,74,0.55)'; if (a[1] === u[1]) g.fillRect(a[0] - 4, a[1] - 32, (u[0] + u[2] - a[0] + 8) * hp, 44);
else { const lw = maxW + 80 - a[0]; g.fillRect(a[0] - 4, a[1] - 32, Math.min(lw, (lw + u[0] + u[2]) * hp), 44); if (hp * (lw + u[0] + u[2]) > lw) g.fillRect(76, u[1] - 32, (hp * (lw + u[0] + u[2]) - lw), 44); } }
g.font = sf(34, 400); g.fillStyle = PR; g.textAlign = 'left'; g.fillText('1.', 40, BY);
lines.forEach((L, i) => g.fillText(L.map(x => x[0]).join(' '), 80, BY + i * LH));
g.font = sf(18, 400); g.fillStyle = '#6A6D72'; g.textAlign = 'center'; g.fillText('United Nations · Treaty Series', PW / 2, 1240);
};
g.fillStyle = '#141619'; g.fillRect(0, 0, W, H);
const land = k.enter(0, 0.35, 'in'), lift = 1 - land, z = 0.78 + 0.04 * k.p;
g.save(); g.translate(W / 2, H / 2); g.scale(z, z); g.translate(-W / 2, -H / 2); g.translate(-160 * lift, -260 * lift); g.rotate(0.03 * lift);
g.save(); g.translate(PX, PY); g.shadowColor = 'rgba(0,0,0,0.6)'; g.shadowBlur = 40 + 60 * lift; g.shadowOffsetY = 20 + 60 * lift; g.fillStyle = '#F5F2EA'; g.fillRect(0, 0, PW, 1300); g.shadowColor = 'transparent'; page(); g.restore();
g.restore();
const toScreen = (x, y) => [W / 2 + (PX + x - W / 2) * z, H / 2 + (PY + y - H / 2) * z];
const targets = [[tW, 'widespread', ['واسعة', 'الانتشار'], [tW, 7.96]], [tL, 'long-lasting', ['طويلة', 'الأمد'], [tL, 9.48]], [tS, 'severe', ['شديدة'], [tS]]];
let cur2 = null; targets.forEach(tg => { if (k.t >= tg[0]) cur2 = tg; });
if (cur2) {
const idx = targets.indexOf(cur2), prev = idx ? targets[idx - 1] : null, wp = pos[cur2[1]], [tx, ty] = toScreen(wp[0] + wp[2] / 2, wp[1] - 10);
let lx = tx, ly = ty; if (prev) { const pp = pos[prev[1]], [px, py] = toScreen(pp[0] + pp[2] / 2, pp[1] - 10), u = k.map(k.t, cur2[0], cur2[0] + 0.35 /*end*/, 0, 1, 'inOut'); lx = px + (tx - px) * u; ly = py + (ty - py) * u; }
const R = 170, M = 2.3, a = idx ? 1 : k.enter(tW, 0.3, 'out');
g.save(); g.globalAlpha = a; g.beginPath(); g.arc(lx, ly, R, 0, Math.PI * 2); g.clip();
const wx = PX + wp[0] + wp[2] / 2, wy = PY + wp[1] - 10; g.translate(lx, ly); g.scale(M * z, M * z); g.translate(-wx, -wy); g.translate(PX, PY); page();
g.fillStyle = 'rgba(217,58,43,0.9)'; g.fillRect(wp[0], wp[1] + 8, wp[2] * k.enter(cur2[0], 0.3, 'out'), 4); g.restore();
g.save(); g.globalAlpha = a; g.strokeStyle = '#2b2b2b'; g.lineWidth = 16; g.beginPath(); g.arc(lx, ly, R + 8, 0, Math.PI * 2); g.stroke(); g.strokeStyle = '#8f8f8f'; g.lineWidth = 3; g.beginPath(); g.arc(lx, ly, R + 1, 0, Math.PI * 2); g.stroke();
g.lineCap = 'round'; g.strokeStyle = '#2b2b2b'; g.lineWidth = 30; g.beginPath(); g.moveTo(lx + (R + 12) * 0.71, ly + (R + 12) * 0.71); g.lineTo(lx + (R + 160) * 0.71, ly + (R + 160) * 0.71); g.stroke(); g.restore();
sayW(g, k, cur2[2], cur2[3], lx + 120, ly - R - 40, { size: 64, color: INK, plate: 'rgba(10,10,12,0.86)', bar: RED });
}
const tLimit = 4.08;
sayW(g, k, ['تمنع', 'استخدام', 'تقنيات', 'تعديل', 'البيئة'], [0.68, 1.24, 1.92, 2.64, 3.24], 1840, 1000, { size: 52, plate: 'rgba(10,10,12,0.88)', bar: RED, until: tLimit });
sayW(g, k, ['لأغراض', 'عسكرية', 'أو', 'عدائية'], [tLimit, tMil, 5.24, 5.48], 1840, 1000, { size: 52, plate: 'rgba(10,10,12,0.88)', bar: RED, color: [INK, AMB, INK, AMB], until: tW });
k.text(g, 'ENMOD Convention, Art. I(1) · Geneva, 18 May 1977 · UN Treaty Series', 60, 1050, { size: 15, weight: 500, color: 'rgba(220,224,228,0.7)', align: 'left' });
}