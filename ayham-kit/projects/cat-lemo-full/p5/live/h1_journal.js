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
const C = {};
function draw(g, t, k) {
const W = k.W, H = k.H, INKP = '#16181B', BODY = 'rgba(38,41,45,0.86)', GREY = '#6A6F76', HL = 'rgba(232,176,74,0.8)';
const rnd = (s) => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
const tFocus = 3.24, tHi = 4.92, tTo = 8.16, tLess = 8.48, tWt = 9.36;
g.fillStyle = '#15181C'; g.fillRect(0, 0, W, H);
const rb = rnd(5); g.save(); g.filter = 'blur(9px)';   // the wall of other articles, out of focus, drifting slower than the camera
for (let i = 0; i < 16; i++) { const x = (i % 4) * 520 - 120 + rb() * 80 - t * 9, y = Math.floor(i / 4) * 330 - 80 + rb() * 60; g.save(); g.translate(x + 200, y + 140); g.rotate((rb() - 0.5) * 0.12);
g.fillStyle = 'rgba(233,234,236,0.16)'; g.fillRect(-200, -140, 400, 280); g.fillStyle = 'rgba(120,124,130,0.22)'; g.fillRect(-170, -110, 160, 110); g.fillStyle = 'rgba(200,202,206,0.18)'; for (let j = 0; j < 5; j++) g.fillRect(10, -100 + j * 26, 160, 8); g.restore(); }
g.restore();
const p = k.enter(0, 0.85, 'out'), sp = t > 0.85 ? Math.exp(-(t - 0.85) * 4.5) * Math.sin((t - 0.85) * 10) : 0, tilt = 0.22 * (1 - p) + 0.035 * sp, sq = 0.72 + 0.28 * p - 0.02 * sp;
const KC = [[0, 500, 760, 0.6], [tFocus, 500, 740, 0.62], [tFocus + 1.2, 520, 690, 1.12], [tTo, 520, 700, 1.14], [tTo + 0.9, 520, 1020, 1.18], [k.dur, 520, 1030, 1.22]];
let cam = KC[KC.length - 1]; for (let i = 1; i < KC.length; i++) if (k.t < KC[i][0]) { const a = KC[i - 1], b = KC[i], u = k.map(k.t, a[0], b[0], 0, 1, 'inOut'); cam = [0, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u, a[3] + (b[3] - a[3]) * u]; break; }
g.save(); g.translate(W / 2 + (1 - p) * 700, H / 2 + (1 - p) * 700); g.rotate(-tilt); g.scale(cam[3], cam[3] * sq); g.translate(-cam[1], -cam[2]);
g.shadowColor = 'rgba(0,0,0,0.7)'; g.shadowBlur = 60; g.shadowOffsetY = 30; g.fillStyle = '#FCFCFA'; g.fillRect(0, 0, 1000, 1500); g.shadowColor = 'transparent';
const rr = rnd(77); for (let i = 0; i < 160; i++) { g.fillStyle = 'rgba(80,80,80,' + (0.03 + rr() * 0.06).toFixed(3) + ')'; g.fillRect(rr() * 1000, rr() * 1500, 1.5, 1.5); }
k.text(g, 'مجلة طبية', 500, 92, { size: 86, weight: 900, color: INKP, align: 'center' });
g.fillStyle = INKP; g.fillRect(60, 148, 880, 3); g.fillRect(60, 156, 880, 1);
k.text(g, '1967', 64, 190, { size: 28, weight: 500, color: GREY, align: 'left' }); k.text(g, 'مراجعة علمية', 936, 190, { size: 30, weight: 700, color: '#C1272D', align: 'right' });
k.text(g, 'الدهون والكربوهيدرات', 936, 300, { size: 78, weight: 800, color: INKP, align: 'right' }); k.text(g, 'وأمراض القلب', 936, 390, { size: 78, weight: 800, color: INKP, align: 'right' });
k.text(g, 'باحثون من جامعة هارفارد', 936, 458, { size: 32, weight: 500, color: GREY, align: 'right' }); g.fillStyle = 'rgba(22,24,27,0.4)'; g.fillRect(60, 500, 880, 1.5);
const lineAt = (x1, y, L, a) => { g.fillStyle = a; let q = 0; const r2 = rnd(Math.round(y * 7)); while (q < L) { const l = Math.min(L - q, 22 + r2() * 60); g.fillRect(x1 - q - l, y, l, 15); q += l + 13; } };
const FL = []; for (let i = 0; i < 7; i++) { const y = 560 + i * 48, L = 870 * (i === 6 ? 0.5 : 0.9 + rr() * 0.1); FL.push([y, L]); lineAt(935, y, L, BODY); }
[2, 3, 4].forEach((i, j) => { const q = k.enter(tHi + j * 0.36, 0.32, 'out'); if (q <= 0) return; const y = FL[i][0], L = FL[i][1], X1 = 945, X0 = X1 - (L + 20) * q;
g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = HL; g.beginPath(); g.moveTo(X1, y - 10); g.lineTo(X0 + 10, y - 12); g.lineTo(X0, y + 26); g.lineTo(X1, y + 25); g.closePath(); g.fill();
g.fillStyle = 'rgba(200,130,30,0.25)'; g.fillRect(X1 - 14, y - 10, 14, 35); g.restore(); });
const sh = k.enter(tLess, 0.9, 'inOut');   // the sugar paragraph loses its weight: it shrinks toward the right margin and greys out
g.save(); g.translate(935, 960); g.scale(1 - 0.5 * sh, 1 - 0.45 * sh); for (let i = 0; i < 4; i++) lineAt(0, i * 48, 870 * (i === 3 ? 0.4 : 0.92), 'rgba(38,41,45,' + (0.86 - 0.5 * sh).toFixed(3) + ')'); g.restore();
for (let i = 0; i < 6; i++) lineAt(935, 1200 + i * 48, 870 * (0.85 + rr() * 0.15), 'rgba(38,41,45,0.7)');
g.restore();
const card = (str, at, until, col, x, y, rot) => { if (k.t < at || (until && k.t >= until + 0.2)) return; const q = k.enter(at, 0.35, 'back'), o = until ? k.clamp((until + 0.2 - k.t) / 0.2) : 1;
g.save(); g.globalAlpha = o; g.translate(x, y); g.rotate(rot); g.scale(q, q); g.font = k.font(54, 800); const w = g.measureText(str).width + 90;
g.shadowColor = 'rgba(0,0,0,0.6)'; g.shadowBlur = 30; g.fillStyle = '#101113'; g.fillRect(-w / 2, -60, w, 120); g.shadowColor = 'transparent'; g.fillStyle = col; g.fillRect(w / 2 - 8, -60, 8, 120);
k.text(g, str, 0, 2, { size: 54, weight: 800, color: '#F4F1EA', align: 'center' }); g.restore(); };
card('التركيز: الدهون والكوليسترول', tHi + 1.4, tTo, AMB, 1240, 900, 0.03);
card('أدلة السكر: وزن أقل', tWt, null, RED, 1240, 880, -0.025);
const vg = g.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 1.05); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.55)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
}