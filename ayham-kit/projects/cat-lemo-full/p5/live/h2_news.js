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
const W = k.W, H = k.H, INKP = '#16181B', BODY = 'rgba(38,41,45,0.84)', GREY = '#6A6F76', HL = 'rgba(232,176,74,0.8)';
const rnd = (s) => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
const tPush = 0.6, tHi = 2.72, tCard = 3.12;
g.fillStyle = '#15181C'; g.fillRect(0, 0, W, H);
const rb = rnd(9); g.save(); g.filter = 'blur(9px)';
for (let i = 0; i < 16; i++) { const x = (i % 4) * 520 - 140 + rb() * 80 - t * 10, y = Math.floor(i / 4) * 330 - 90 + rb() * 60; g.save(); g.translate(x + 200, y + 140); g.rotate((rb() - 0.5) * 0.12);
g.fillStyle = 'rgba(233,234,236,0.16)'; g.fillRect(-200, -140, 400, 280); g.fillStyle = 'rgba(120,124,130,0.22)'; g.fillRect(-170, -110, 160, 110); g.fillStyle = 'rgba(200,202,206,0.18)'; for (let j = 0; j < 5; j++) g.fillRect(10, -100 + j * 26, 160, 8); g.restore(); }
g.restore();
const p = k.enter(0, 0.7, 'out'), sp = t > 0.7 ? Math.exp(-(t - 0.7) * 4.5) * Math.sin((t - 0.7) * 10) : 0, tilt = -0.2 * (1 - p) - 0.03 * sp, sq = 0.74 + 0.26 * p;
const KC = [[0, 500, 640, 0.66], [tPush, 500, 600, 0.7], [tPush + 1.3, 520, 560, 1.12], [k.dur, 520, 575, 1.17]];
let cam = KC[KC.length - 1]; for (let i = 1; i < KC.length; i++) if (k.t < KC[i][0]) { const a = KC[i - 1], b = KC[i], u = k.map(k.t, a[0], b[0], 0, 1, 'inOut'); cam = [0, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u, a[3] + (b[3] - a[3]) * u]; break; }
g.save(); g.translate(W / 2 - (1 - p) * 700, H / 2 + (1 - p) * 700); g.rotate(-tilt); g.scale(cam[3], cam[3] * sq); g.translate(-cam[1], -cam[2]);
g.shadowColor = 'rgba(0,0,0,0.7)'; g.shadowBlur = 60; g.shadowOffsetY = 30; g.fillStyle = '#FCFCFA'; g.fillRect(0, 0, 1000, 1300); g.shadowColor = 'transparent';
const rr = rnd(31); for (let i = 0; i < 160; i++) { g.fillStyle = 'rgba(80,80,80,' + (0.03 + rr() * 0.06).toFixed(3) + ')'; g.fillRect(rr() * 1000, rr() * 1300, 1.5, 1.5); }
k.text(g, 'أخبار الصحة', 500, 92, { size: 86, weight: 900, color: INKP, align: 'center' });
g.fillStyle = INKP; g.fillRect(60, 148, 880, 3); g.fillRect(60, 156, 880, 1);
k.text(g, '2016', 64, 190, { size: 28, weight: 500, color: GREY, align: 'left' }); k.text(g, 'تحقيق', 936, 190, { size: 30, weight: 700, color: '#C1272D', align: 'right' });
k.text(g, 'وثائق قديمة تكشف:', 936, 290, { size: 70, weight: 800, color: INKP, align: 'right' });
k.text(g, 'صناعة السكر موّلت مراجعة', 936, 376, { size: 70, weight: 800, color: INKP, align: 'right' });
k.text(g, 'عن أمراض القلب', 936, 462, { size: 70, weight: 800, color: INKP, align: 'right' });
const deckY = 556, deck = 'التمويل ما انذكر بالمراجعة المنشورة عام 1967';
g.font = k.font(40, 600); const dw = g.measureText(deck).width;
const q = k.enter(tHi, 0.55, 'out'); if (q > 0) { const X1 = 946, X0 = X1 - (dw + 24) * q; g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = HL; g.beginPath(); g.moveTo(X1, deckY - 30); g.lineTo(X0 + 10, deckY - 32); g.lineTo(X0, deckY + 28); g.lineTo(X1, deckY + 27); g.closePath(); g.fill(); g.restore(); }
k.text(g, deck, 936, deckY, { size: 40, weight: 600, color: '#2a2d31', align: 'right' });
g.fillStyle = 'rgba(22,24,27,0.4)'; g.fillRect(60, 610, 880, 1.5);
const lineAt = (x1, y, L) => { g.fillStyle = BODY; let s = 0; const r2 = rnd(Math.round(y * 5)); while (s < L) { const l = Math.min(L - s, 22 + r2() * 60); g.fillRect(x1 - s - l, y, l, 14); s += l + 13; } };
for (let i = 0; i < 13; i++) lineAt(935, 660 + i * 46, 870 * (i % 6 === 5 ? 0.5 : 0.9 + rr() * 0.1));
g.restore();
if (k.t >= tCard) { const c = k.enter(tCard, 0.35, 'back'); g.save(); g.translate(600, 880); g.rotate(-0.03); g.scale(c, c); g.font = k.font(54, 800); const str = 'مو بس شو قالت المراجعة', w = g.measureText(str).width + 90;
g.shadowColor = 'rgba(0,0,0,0.6)'; g.shadowBlur = 30; g.fillStyle = '#101113'; g.fillRect(-w / 2, -60, w, 120); g.shadowColor = 'transparent'; g.fillStyle = RED; g.fillRect(w / 2 - 8, -60, 8, 120);
k.text(g, str, 0, 2, { size: 54, weight: 800, color: '#F4F1EA', align: 'center' }); g.restore(); }
const vg = g.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 1.05); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.55)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
}