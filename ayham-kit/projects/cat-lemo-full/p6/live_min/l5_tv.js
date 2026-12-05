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
function wrapL(g, k, str, size, wt, maxW) {
g.save(); g.font = k.font(size, wt); const out = []; let cur = '';
str.split(' ').forEach(w => { const t = cur ? cur + ' ' + w : w; if (cur && g.measureText(t).width > maxW) { out.push(cur); cur = w; } else cur = t; });
if (cur) out.push(cur); const ws = out.map(l => g.measureText(l).width); g.restore(); return out.map((l, i) => [l, ws[i]]);
}
function drawL(g, k, lines, x, y, size, wt, color, lh) {
return lines.map(([l, w], i) => { const yy = y + i * (lh || size * 1.32); g.save(); g.font = k.font(size, wt); g.fillStyle = color; g.textAlign = 'left'; g.textBaseline = 'middle'; g.direction = 'ltr'; g.fillText(l, x, yy); g.restore(); return [x, yy, w]; });
}
function draw(g, t, k) {
const sx = 180, sy = 150, sw = 960, sh = 720, tType = 1.92, tAr = 2.88;
g.save(); g.beginPath(); k.rr(g, sx, sy, sw, sh, 40); g.clip();
g.fillStyle = 'rgba(0,0,0,0.22)'; for (let y = sy; y < sy + sh; y += 4) g.fillRect(sx, y, sw, 2);
const roll = (k.t * 90) % (sh + 200) - 100; const rb = g.createLinearGradient(0, sy + roll - 60, 0, sy + roll + 60); rb.addColorStop(0, 'rgba(255,255,255,0)'); rb.addColorStop(0.5, 'rgba(255,255,255,0.05)'); rb.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = rb; g.fillRect(sx, sy + roll - 60, sw, 120);
const vg = g.createRadialGradient(sx + sw / 2, sy + sh / 2, sh * 0.3, sx + sw / 2, sy + sh / 2, sh * 0.78); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.7)'); g.fillStyle = vg; g.fillRect(sx, sy, sw, sh);
const gl = g.createLinearGradient(sx, sy, sx + sw * 0.6, sy + sh * 0.5); gl.addColorStop(0, 'rgba(255,255,255,0.10)'); gl.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gl; g.fillRect(sx, sy, sw, sh);
g.restore();
g.save(); g.beginPath(); g.rect(110, 80, 1100, 920); { const r = 40; g.moveTo(sx + r, sy); g.arcTo(sx + sw, sy, sx + sw, sy + sh, r); g.arcTo(sx + sw, sy + sh, sx, sy + sh, r); g.arcTo(sx, sy + sh, sx, sy, r); g.arcTo(sx, sy, sx + sw, sy, r); g.closePath(); } const wd = g.createLinearGradient(110, 80, 1210, 1000); wd.addColorStop(0, '#3a2516'); wd.addColorStop(0.5, '#4b3020'); wd.addColorStop(1, '#2a1a0f'); g.clip('evenodd'); g.fillStyle = wd; g.fillRect(110, 80, 1100, 920);
g.strokeStyle = 'rgba(255,220,170,0.06)'; g.lineWidth = 2; for (let i = 0; i < 40; i++) { const y = 90 + i * 23 + 6 * Math.sin(i * 1.7); g.beginPath(); g.moveTo(112, y); g.bezierCurveTo(500, y + 10 * Math.sin(i), 800, y - 8, 1208, y + 4); g.stroke(); }
g.lineWidth = 16; g.strokeStyle = '#151210'; g.beginPath(); k.rr(g, sx - 8, sy - 8, sw + 16, sh + 16, 46); g.stroke();
g.fillStyle = '#1b1612'; g.fillRect(160, 900, 1000, 70); [[1040, 935], [1110, 935]].forEach(([x, y]) => { g.fillStyle = '#c9c2b4'; g.beginPath(); g.arc(x, y, 22, 0, Math.PI * 2); g.fill(); g.fillStyle = '#5a5248'; g.fillRect(x - 3, y - 20, 6, 16); });
g.restore();
const pp = k.enter(0, 0.4, 'out'); g.save(); g.translate(0, (1 - pp) * -200); g.globalAlpha = pp;
g.shadowColor = 'rgba(0,0,0,0.5)'; g.shadowBlur = 30; g.fillStyle = '#EFE8D8'; g.fillRect(1260, 120, 600, 860); g.shadowColor = 'transparent';
g.fillStyle = 'rgba(120,100,70,0.35)'; for (let y = 140; y < 980; y += 40) { g.beginPath(); g.arc(1276, y, 5, 0, Math.PI * 2); g.arc(1844, y, 5, 0, Math.PI * 2); g.fill(); }
g.restore();
sayW(g, k, ['تقارير', 'صحفية'], [0, 0.68], 1820, 190, { size: 60, color: '#16181B' });
sayW(g, k, ['عن', 'تعديل', 'الطقس', 'بالحرب'], [1.28, tType, 2.4, tAr], 1820, 270, { size: 46, color: RED });
if (k.t >= tType) {
const q = '"Only those with top security clearance knew, until now, that nature would be assisted by the U.S. Air Force."';
const lines = wrapL(g, k, q, 27, 600, 520), chars = Math.floor(k.map(k.t, tType, tType + 1.8 /*end*/, 0, q.length, 'linear')); let used = 0;
lines.forEach(([l], i) => { const n = Math.max(0, Math.min(l.length, chars - used)); used += l.length + 1; if (n > 0) drawL(g, k, [[l.slice(0, n), 0]], 1300, 350 + i * 38, 27, 600, '#16181B', 38); });
if (k.t >= tType + 1.8 /*end*/) drawL(g, k, [['— Jack Anderson, column, March 1971', 0]], 1300, 350 + lines.length * 38 + 14, 20, 500, '#5F646B', 26);
}
if (k.t >= tAr) { const p = k.enter(tAr, 0.35, 'out'); g.save(); g.globalAlpha = p;
k.text(g, 'بس أصحاب التصريح الأمني العالي كانوا بيعرفوا، لحد هلّق، إنو سلاح الجو الأمريكي عم «يساعد» الطبيعة', 1820, 800, { size: 34, weight: 700, color: '#16181B', align: 'right', maxW: 520, lineH: 1.45 });
g.restore(); }
}