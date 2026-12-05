// R4 · 1432.16–1446.92 · WORD CUT-OUT MASK: a night corridor (20837) plays; on «سنو» the frame goes black and the footage is seen only
// THROUGH the letters «سنو وايت» («وايت» on its word), slowly pushing; on «لسجلات» the clip inside the letters cuts to flying paper (96690).
function draw(g, t, k) {
  const tS = Q('سنو', 1436.24), tW = Q('وايت', 1436.56), tO = Q('عملية', 1435.72), tSj = Q('لسجلات', 1438.44), tT = Q('والتخلص', 1441.96);
  if (k.t < tS) {
    grade(g, k, 0.2);
    headW(g, k, ['بالسبعينيات'], [0]);
    sayW(g, k, ['مسار', 'مختلف', 'تماماً'], [Q('مسار', 1434.04), Q('مختلف', 1434.64), Q('تماما', 1435.16)], 1800, 960, { size: 70, plate: 'rgba(10,10,12,0.86)', bar: RED });
    sayW(g, k, ['عملية'], [tO], 1800, 860, { size: 60, color: AMB });
    return;
  }
  const s = 1 + 0.12 * (k.t - tS) / (k.dur - tS);
  g.save(); g.fillStyle = '#050506'; g.fillRect(0, 0, k.W, k.H);
  g.globalCompositeOperation = 'destination-out'; g.translate(960, 470); g.scale(s, s);
  g.font = k.font(440, 900); const w1 = g.measureText('سنو').width, w2 = g.measureText('وايت').width, tot = w1 + w2 + 150, fs = Math.min(1, 1700 / tot), x1 = (tot / 2 - w1 / 2) * fs, x2 = (-tot / 2 + w2 / 2) * fs;
  const word = (w, x, stroke) => { g.font = k.font(440 * fs, 900); g.textAlign = 'center'; g.direction = 'rtl'; g.textBaseline = 'alphabetic'; if (stroke) g.strokeText(w, x, 150); else g.fillText(w, x, 150); };
  g.fillStyle = '#000'; word('سنو', x1); if (k.t >= tW) word('وايت', x2);
  g.globalCompositeOperation = 'source-over'; g.strokeStyle = 'rgba(232,226,214,0.55)'; g.lineWidth = 3 / s; word('سنو', x1, true); if (k.t >= tW) word('وايت', x2, true);
  g.restore();
  sayW(g, k, ['عملية'], [tO], 960, 120, { size: 56, color: AMB, align: 'center' });
  if (k.t >= tW) k.text(g, 'OPERATION SNOW WHITE · 1973–1977', 960, 860, { size: 26, weight: 600, color: 'rgba(232,226,214,0.85)', align: 'center' });
  sayW(g, k, ['الوصول', 'لسجلات', 'عن', 'المنظمة'], [Q('الوصول', 1437.8), tSj, Q('عن', 1439.56), Q('المنظمة', 1439.84)], 960, 980, { size: 64, align: 'center', until: tT });
  sayW(g, k, ['والتخلّص', 'من', 'المعلومات'], [tT, Q('من', 1442.64), Q('المعلومات', 1442.8)], 960, 980, { size: 64, align: 'center', color: [INK, INK, RED] });
}
