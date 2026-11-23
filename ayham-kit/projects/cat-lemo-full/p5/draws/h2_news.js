// H2 · 1061.68–1066.96 · /headline with the REAL 2016 article: JAMA Internal Medicine, Kearns, Schmidt, Glantz (PubMed 27617709).
// The abstract's sentence "The SRF's funding and role was not disclosed." is highlighted on «قالت»; the card builds word by word.
function draw(g, t, k) {
  const W = k.W, H = k.H, INKP = '#16181B', GREY = '#5F646B', HL = 'rgba(232,176,74,0.8)';
  const rnd = (s) => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  const tPush = Q('النقاش', 1062.28), tHi = Q('قالت', 1064.4);
  const CW = [['ما', Q('ما', 1062.84)], ['عاد', Q('عاد', 1063.08)], ['بس', Q('بس', 1063.4)], ['عن', Q('عن', 1063.72)], ['شو', Q('شو', 1063.96)], ['قالت', tHi], ['المراجعة', Q('المراجعة', 1064.8)]];
  g.fillStyle = '#15181C'; g.fillRect(0, 0, W, H);
  const rb = rnd(9); g.save(); g.filter = 'blur(9px)';
  for (let i = 0; i < 16; i++) { const x = (i % 4) * 520 - 140 + rb() * 80 - t * 10, y = Math.floor(i / 4) * 330 - 90 + rb() * 60; g.save(); g.translate(x + 200, y + 140); g.rotate((rb() - 0.5) * 0.12);
    g.fillStyle = 'rgba(233,234,236,0.16)'; g.fillRect(-200, -140, 400, 280); g.fillStyle = 'rgba(120,124,130,0.22)'; g.fillRect(-170, -110, 160, 110); g.fillStyle = 'rgba(200,202,206,0.18)'; for (let j = 0; j < 5; j++) g.fillRect(10, -100 + j * 26, 160, 8); g.restore(); }
  g.restore();
  const p = k.enter(0, 0.6, 'out'), sp = t > 0.6 ? Math.exp(-(t - 0.6) * 4.5) * Math.sin((t - 0.6) * 10) : 0, tilt = -0.2 * (1 - p) - 0.03 * sp, sq = 0.74 + 0.26 * p;
  const KC = [[0, 500, 620, 0.64], [tPush, 500, 600, 0.68], [tHi, 520, 700, 1.0], [k.dur, 520, 712, 1.04]];
  let cam = KC[KC.length - 1]; for (let i = 1; i < KC.length; i++) if (k.t < KC[i][0]) { const a = KC[i - 1], b = KC[i], u = k.map(k.t, a[0], b[0], 0, 1, 'inOut'); cam = [0, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u, a[3] + (b[3] - a[3]) * u]; break; }
  g.save(); g.translate(W / 2 - (1 - p) * 700, H / 2 + (1 - p) * 700); g.rotate(-tilt); g.scale(cam[3], cam[3] * sq); g.translate(-cam[1], -cam[2]);
  g.shadowColor = 'rgba(0,0,0,0.7)'; g.shadowBlur = 60; g.shadowOffsetY = 30; g.fillStyle = '#FCFCFA'; g.fillRect(0, 0, 1000, 1240); g.shadowColor = 'transparent';
  const rr = rnd(31); for (let i = 0; i < 160; i++) { g.fillStyle = 'rgba(80,80,80,' + (0.03 + rr() * 0.06).toFixed(3) + ')'; g.fillRect(rr() * 1000, rr() * 1240, 1.5, 1.5); }
  g.save(); g.font = k.font(52, 900); g.fillStyle = INKP; g.textAlign = 'left'; g.direction = 'ltr'; g.textBaseline = 'middle'; g.fillText('JAMA Internal Medicine', 60, 80); g.restore();
  g.fillStyle = '#C1272D'; g.fillRect(60, 118, 880, 5);
  drawL(g, k, [['Published online September 12, 2016 · 176(11):1680–1685', 0]], 60, 156, 23, 600, GREY, 28);
  k.text(g, 'كيرنز وزملاؤها · 2016', 940, 156, { size: 28, weight: 800, color: '#C1272D', align: 'right' });
  const T1 = wrapL(g, k, 'Sugar Industry and Coronary Heart Disease Research: A Historical Analysis of Internal Industry Documents', 50, 800, 880);
  drawL(g, k, T1, 60, 236, 50, 800, INKP, 60);
  const yA = 236 + T1.length * 60 + 10; drawL(g, k, [['Cristin E. Kearns, Laura A. Schmidt, Stanton A. Glantz', 0]], 60, yA, 27, 600, GREY, 32);
  g.fillStyle = 'rgba(22,24,27,0.4)'; g.fillRect(60, yA + 36, 880, 1.5);
  const A1 = wrapL(g, k, 'The SRF set the review\'s objective, contributed articles for inclusion, and received drafts.', 34, 500, 880);
  const yB = yA + 92; drawL(g, k, A1, 60, yB, 34, 500, INKP, 46);
  const A2 = wrapL(g, k, 'The SRF\'s funding and role was not disclosed.', 34, 800, 880), yC = yB + A1.length * 46 + 12;
  A2.forEach(([l, w], i) => { const q = k.enter(tHi, 0.55, 'out'); if (q <= 0) return; const y = yC + i * 46, X0 = 52, X1 = X0 + (w + 16) * q;
    g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = HL; g.beginPath(); g.moveTo(X0, y - 24); g.lineTo(X1 - 10, y - 25); g.lineTo(X1, y + 23); g.lineTo(X0, y + 22); g.closePath(); g.fill(); g.restore(); });
  drawL(g, k, A2, 60, yC, 34, 800, INKP, 46);
  drawL(g, k, [['— Abstract', 0]], 60, yC + A2.length * 46 + 20, 22, 500, GREY, 26);
  g.restore();
  g.save(); g.translate(600, 900); g.rotate(-0.03); g.translate(-600, -900);
  sayW(g, k, CW.map(x => x[0]), CW.map(x => x[1]), 1020, 900, { size: 52, weight: 800, color: '#F4F1EA', plate: '#101113', bar: RED });
  g.restore();
  const vg = g.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 1.05); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.55)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
}
