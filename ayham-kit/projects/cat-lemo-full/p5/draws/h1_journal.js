// H1 · 971.68–983.48 · /headline with the REAL review: NEJM, July 27, 1967 (citation from PubMed 5339697) and what it said, quoted from
// Kearns et al. 2016's abstract. The dolly lands on the fat sentence (highlighted line by line on «الدهون، والكوليسترول»), then the
// sugar sentence shrinks on «تقليل». Arabic cards build word by word on the spoken words.
function draw(g, t, k) {
  const W = k.W, H = k.H, INKP = '#16181B', GREY = '#5F646B', HL = 'rgba(232,176,74,0.8)';
  const rnd = (s) => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  const tFocus = Q('التركيز', 974.92), tFat = Q('الدهون', 976.6), tChol = Q('والكوليسترول', 977.12), tTo = Q('ومع', 979.84), tLess = Q('تقليل', 980.16), tWt = Q('وزن', 981.04), tEv = Q('الادلة', 981.4), tSug = Q('بالسكر', 982.84);
  g.fillStyle = '#15181C'; g.fillRect(0, 0, W, H);
  const rb = rnd(5); g.save(); g.filter = 'blur(9px)';
  for (let i = 0; i < 16; i++) { const x = (i % 4) * 520 - 120 + rb() * 80 - t * 9, y = Math.floor(i / 4) * 330 - 80 + rb() * 60; g.save(); g.translate(x + 200, y + 140); g.rotate((rb() - 0.5) * 0.12);
    g.fillStyle = 'rgba(233,234,236,0.16)'; g.fillRect(-200, -140, 400, 280); g.fillStyle = 'rgba(120,124,130,0.22)'; g.fillRect(-170, -110, 160, 110); g.fillStyle = 'rgba(200,202,206,0.18)'; for (let j = 0; j < 5; j++) g.fillRect(10, -100 + j * 26, 160, 8); g.restore(); }
  g.restore();
  const p = k.enter(0, 0.85, 'out'), sp = t > 0.85 ? Math.exp(-(t - 0.85) * 4.5) * Math.sin((t - 0.85) * 10) : 0, tilt = 0.22 * (1 - p) + 0.035 * sp, sq = 0.72 + 0.28 * p - 0.02 * sp;
  const KC = [[0, 500, 700, 0.62], [tFocus, 500, 690, 0.64], [tFat, 520, 690, 1.05], [tTo, 520, 700, 1.07], [tLess, 520, 930, 1.08], [k.dur, 520, 940, 1.12]];
  let cam = KC[KC.length - 1]; for (let i = 1; i < KC.length; i++) if (k.t < KC[i][0]) { const a = KC[i - 1], b = KC[i], u = k.map(k.t, a[0], b[0], 0, 1, 'inOut'); cam = [0, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u, a[3] + (b[3] - a[3]) * u]; break; }
  g.save(); g.translate(W / 2 + (1 - p) * 700, H / 2 + (1 - p) * 700); g.rotate(-tilt); g.scale(cam[3], cam[3] * sq); g.translate(-cam[1], -cam[2]);
  g.shadowColor = 'rgba(0,0,0,0.7)'; g.shadowBlur = 60; g.shadowOffsetY = 30; g.fillStyle = '#FCFCFA'; g.fillRect(0, 0, 1000, 1400); g.shadowColor = 'transparent';
  const rr = rnd(77); for (let i = 0; i < 160; i++) { g.fillStyle = 'rgba(80,80,80,' + (0.03 + rr() * 0.06).toFixed(3) + ')'; g.fillRect(rr() * 1000, rr() * 1400, 1.5, 1.5); }
  g.save(); g.font = k.font(46, 900); g.fillStyle = INKP; g.textAlign = 'center'; g.direction = 'ltr'; g.textBaseline = 'middle'; g.fillText('The New England Journal of Medicine', 500, 80); g.restore();
  g.fillStyle = INKP; g.fillRect(60, 124, 880, 3); g.fillRect(60, 132, 880, 1);
  drawL(g, k, [['July 27, 1967 · Vol. 277, No. 4 · pp. 186–192', 0]], 64, 168, 24, 600, GREY, 28);
  k.text(g, 'مراجعة علمية', 936, 168, { size: 30, weight: 800, color: '#C1272D', align: 'right' });
  const TL = wrapL(g, k, 'Dietary Fats, Carbohydrates and Atherosclerotic Vascular Disease', 54, 800, 880); drawL(g, k, TL, 60, 250, 54, 800, INKP, 64);
  drawL(g, k, [['Robert B. McGandy, D. Mark Hegsted and Fredrick J. Stare', 0]], 60, 250 + TL.length * 64 + 6, 28, 600, GREY, 32);
  g.fillStyle = 'rgba(22,24,27,0.4)'; g.fillRect(60, 462, 880, 1.5);
  drawL(g, k, [['What the review did, in the words of Kearns et al. (JAMA Intern Med, 2016):', 0]], 60, 510, 23, 600, GREY, 28);
  const F = wrapL(g, k, '"...a literature review published in the New England Journal of Medicine, which singled out fat and cholesterol as the dietary causes of CHD"', 40, 700, 880);
  const fb = drawL(g, k, F, 60, 580, 40, 700, INKP, 54);
  const hiAt = [tFat, tChol]; fb.forEach((bx, i) => { if (i < fb.length - 2) return; const at = hiAt[i - (fb.length - 2)], q = k.enter(at, 0.35, 'out'); if (q <= 0) return; const X0 = bx[0] - 8, X1 = X0 + (bx[2] + 16) * q;   // English reads left → right
    g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = HL; g.beginPath(); g.moveTo(X0, bx[1] - 26); g.lineTo(X1 - 10, bx[1] - 27); g.lineTo(X1, bx[1] + 25); g.lineTo(X0, bx[1] + 24); g.closePath(); g.fill(); g.restore(); });
  const sh = k.enter(tLess, 0.9, 'inOut'), S = wrapL(g, k, '"and downplayed evidence that sucrose consumption was also a risk factor."', 40, 700, 880);
  g.save(); g.translate(60, 580 + fb.length * 54 + 30); g.scale(1 - 0.45 * sh, 1 - 0.45 * sh); drawL(g, k, S, 0, 0, 40, 700, 'rgba(22,24,27,' + (1 - 0.55 * sh).toFixed(3) + ')', 54); g.restore();
  const yC = 580 + fb.length * 54 + 30 + S.length * 54 + 60;
  drawL(g, k, wrapL(g, k, 'The review concluded there was "no doubt" that the only dietary intervention required to prevent CHD was to reduce dietary cholesterol and substitute polyunsaturated fat for saturated fat in the American diet.', 27, 500, 880), 60, yC, 27, 500, GREY, 36);
  g.restore();
  const card = (words, times, until, col, x, y, rot) => { if (k.t < times[0] || (until && k.t >= until + 0.2)) return; const o = until ? k.clamp((until + 0.2 - k.t) / 0.2) : 1;
    g.save(); g.globalAlpha = o; g.translate(x, y); g.rotate(rot); g.translate(-x, -y); sayW(g, k, words, times, x + 300, y, { size: 54, weight: 800, color: '#F4F1EA', plate: '#101113', bar: col }); g.restore(); };
  card(['التركيز:', 'الدهون', 'والكوليسترول'], [tFocus, tFat, tChol], tTo, AMB, 1240, 975, 0.03);
  card(['تقليل', 'وزن', 'أدلة', 'السكر'], [tLess, tWt, tEv, tSug], null, RED, 1240, 975, -0.025);
  const vg = g.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 1.05); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.55)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
}
