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
const W = k.W, H = k.H, PAPER = '#F4F2EC', PRINT = '#151515', MRED = '#D4231B';
const rnd = (s) => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
const tS = [0.0 + 0.12, 0.28, 0.76, 0.76 + 0.22], tR = 1.24, tLab = 2.24, tArr = 2.88, tOld = 3.56;
const S = [[440, 330, -0.08], [1480, 320, 0.07], [430, 790, 0.05], [1500, 790, -0.06]];
const lands = tS.concat([tR]).filter(x => k.t >= x), last = lands.length ? lands[lands.length - 1] : -9, big = last === tR ? 2.2 : 1;
const jolt = k.t > last ? Math.exp(-(k.t - last) * 12) * Math.sin((k.t - last) * 50) * 5 * big : 0;
const z = 1 + 0.07 * k.p, roll = 0.017 * k.p + 0.003 * Math.sin(t * 0.9);
g.save(); g.translate(W / 2, H / 2); g.scale(z, z); g.rotate(roll); g.translate(-W / 2, -H / 2 + jolt);
const gr = g.createRadialGradient(W / 2, H / 2, 200, W / 2, H / 2, W * 0.8); gr.addColorStop(0, '#327354'); gr.addColorStop(1, '#245A40'); g.fillStyle = gr; g.fillRect(-200, -200, W + 400, H + 400);
for (let x = -200; x < W + 200; x += 40) { g.strokeStyle = x % 200 === 0 ? 'rgba(236,232,180,0.26)' : 'rgba(236,232,180,0.12)'; g.lineWidth = x % 200 === 0 ? 2 : 1; g.beginPath(); g.moveTo(x, -200); g.lineTo(x, H + 200); g.stroke(); }
for (let y = -200; y < H + 200; y += 40) { g.strokeStyle = y % 200 === 0 ? 'rgba(236,232,180,0.26)' : 'rgba(236,232,180,0.12)'; g.lineWidth = y % 200 === 0 ? 2 : 1; g.beginPath(); g.moveTo(-200, y); g.lineTo(W + 200, y); g.stroke(); }
for (let x = 200; x < W; x += 200) k.text(g, String(x / 40), x + 4, 26, { size: 18, weight: 600, color: 'rgba(236,232,180,0.55)', align: 'left' });
const r0 = rnd(7); g.strokeStyle = 'rgba(20,50,35,0.5)'; g.lineWidth = 1.5; for (let i = 0; i < 9; i++) { const x = r0() * W, y = r0() * H, a = r0() * 3; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 160, y + Math.sin(a) * 160); g.stroke(); }
const sheet = (x, y, w, h, r, at, seed, fill) => {
if (k.t < at - 0.42) return null; const L = k.enter(at - 0.42, 0.42, 'in'), lift = 1 - L, dt = k.t - at;
const hop = dt > 0 ? Math.exp(-dt * 14) * Math.sin(dt * 40) * 5 : 0, rr = r + 0.22 * lift + (dt > 0 ? 0.1 * r * Math.exp(-dt * 8) * Math.cos(dt * 18) : 0), s = 1 + 0.16 * lift;
g.save(); g.translate(x - 120 * lift, y - 260 * lift - hop); g.rotate(rr); g.scale(s, s);
g.shadowColor = 'rgba(0,0,0,0.45)'; g.shadowBlur = 16 + 70 * lift; g.shadowOffsetX = 8 + 60 * lift; g.shadowOffsetY = 12 + 80 * lift; g.fillStyle = PAPER; g.fillRect(-w / 2, -h / 2, w, h); g.shadowColor = 'transparent';
g.strokeStyle = 'rgba(0,0,0,' + (0.28 * L).toFixed(3) + ')'; g.lineWidth = 1.5; g.strokeRect(-w / 2, -h / 2, w, h);
const rr2 = rnd(seed); for (let i = 0; i < 70; i++) { g.fillStyle = 'rgba(60,50,40,' + (0.05 + rr2() * 0.12).toFixed(3) + ')'; g.fillRect(-w / 2 + rr2() * w, -h / 2 + rr2() * h, 1.5, 1.5); }
g.translate(-w / 2, -h / 2); fill(w, h, rr2); g.restore(); return true; };
const bars = (x, y, w, n, step, rr, a) => { for (let i = 0; i < n; i++) { const L = w * (i % 5 === 4 ? 0.45 : 0.82 + rr() * 0.18); g.fillStyle = 'rgba(21,21,21,' + a + ')'; let q = 0; while (q < L) { const l = Math.min(L - q, 14 + rr() * 40); g.fillRect(x + w - q - l, y + i * step, l, 7); q += l + 9; } } };
const study = (n) => (w, h, rr) => { k.text(g, 'دراسة', w - 28, 46, { size: 34, weight: 800, color: PRINT, align: 'right' }); g.fillStyle = PRINT; g.fillRect(28, 78, w - 56, 2);
for (let i = 0; i < 5; i++) { const bh = 30 + rr() * 90; g.fillStyle = i === n % 5 ? '#55524B' : 'rgba(21,21,21,0.75)'; g.fillRect(48 + i * 44, 220 - bh, 28, bh); } g.fillStyle = PRINT; g.fillRect(38, 222, w - 76, 2); bars(28, 252, w - 56, 5, 22, rr, 0.55); };
S.forEach((p, i) => sheet(p[0], p[1], 300, 390, p[2], tS[i], 11 + i * 7, study(i)));
const rev = sheet(960, 560, 540, 690, 0.02, tR, 99, (w, h, rr) => {
k.text(g, 'مراجعة علمية', w - 40, 70, { size: 54, weight: 800, color: PRINT, align: 'right' }); g.fillStyle = PRINT; g.fillRect(40, 112, w - 80, 3);
bars(40, 150, w - 80, 18, 27, rr, 0.6);
if (k.t >= tR + 0.2) { const tp = k.enter(tR + 0.2, 0.2, 'out'), ts = 1 + 0.35 * (1 - tp);   // masking tape slaps on the two top corners
[[30, 6, -0.6], [w - 30, 6, 0.6]].forEach((c) => { g.save(); g.translate(c[0], c[1]); g.rotate(c[2]); g.scale(ts, ts * (1 - 0.06 * (1 - tp))); g.fillStyle = 'rgba(230,217,180,0.85)'; g.fillRect(-60, -18, 120, 36); g.restore(); }); }
});
if (rev && k.t >= tLab) {   // the cut-out label, taped across the review
const p = k.enter(tLab, 0.22, 'out'), s = 1 + 0.3 * (1 - p);
g.save(); g.translate(960, 840); g.rotate(-0.04); g.scale(s, s); g.shadowColor = 'rgba(0,0,0,0.35)'; g.shadowBlur = 14; g.shadowOffsetY = 6; g.fillStyle = '#fff'; g.fillRect(-300, -50, 600, 100); g.shadowColor = 'transparent';
k.text(g, 'ورقة بتجمع دراسات', 0, 2, { size: 50, weight: 900, color: '#111', align: 'center' }); g.fillStyle = 'rgba(230,217,180,0.85)'; g.fillRect(-330, -20, 70, 40); g.fillRect(260, -20, 70, 40); g.restore();
}
if (k.t >= tArr) {   // red marker: each old study → the review
const tgt = [[730, 360], [1190, 360], [730, 760], [1190, 760]];
S.forEach((p, i) => { const pp = k.enter(tArr + i * 0.12, 0.35, 'out'); if (pp > 0) k.arrow(g, p[0] + (p[0] < 960 ? 120 : -120), p[1], tgt[i][0], tgt[i][1], { p: pp, width: 7, color: MRED }); });
}
if (k.t >= tOld) { const p = k.enter(tOld, 0.6, 'out'); g.save(); g.beginPath(); g.rect(960 + 170 - 340 * p, 60, 340 * p, 120); g.clip(); k.text(g, 'سابقة', 960, 118, { size: 80, weight: 800, color: MRED, align: 'center' }); g.restore(); }
g.restore();
const vg = g.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 1.05); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.5)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
}