// R1 · 1367.76–1374.52 · TORN-PAPER REVEAL: the real 1812 Grimm page (vol. 1, p. 238, tale 53 «Sneewittchen», Commons, public domain) lies
// on a dark desk and pushes in (in the live file: page height 980 × (1 + 0.10 t / tA), centred); on «ابعد» it tears apart and under it
// lie real archive shelves (164603). The red underline rides the push. Every start on its CapCut word.
function draw(g, t, k) {
  const tA = Q('ابعد', 1372.16), tAt = Q('اطفال', 1369.68);
  if (k.t < tA) {
    const S = 1 + 0.10 * k.t / tA, h = 980 * S, w = h * 960 / 1440, x0 = 960 - w / 2, y0 = 540 - h / 2;
    if (k.t >= tAt) { const p = k.enter(tAt, 0.5, 'out'), y = y0 + 0.287 * h; g.save(); g.lineCap = 'round'; g.strokeStyle = 'rgba(0,0,0,0.35)'; g.lineWidth = 9; g.beginPath(); g.moveTo(x0 + 0.485 * w, y + 2); g.lineTo(x0 + (0.485 + 0.42 * p) * w, y + 2); g.stroke();
      g.strokeStyle = RED; g.lineWidth = 6; g.beginPath(); g.moveTo(x0 + 0.485 * w, y); g.lineTo(x0 + (0.485 + 0.42 * p) * w, y); g.stroke(); g.restore(); }
    sayW(g, k, ['بقصة', 'أطفال'], [Q('بقصة', 1369.12), tAt], 1840, 150, { size: 72, plate: 'rgba(10,10,12,0.86)', bar: RED });
    sayW(g, k, ['«سنو وايت» · الأخوين غريم · 1812'], [tAt], 1840, 240, { size: 34, color: AMB });
    k.text(g, 'Kinder- und Hausmärchen, vol. 1 (1812), p. 238, No. 53 «Sneewittchen» · Wikimedia Commons (public domain)', 80, 1050, { size: 16, weight: 500, color: 'rgba(230,226,218,0.75)', align: 'left' });
  } else {
    grade(g, k, 0.08);
    sayW(g, k, ['أبعد', 'شي', 'عن', 'قصة', 'أطفال'], [tA, Q('شيء', 1372.76), Q('عن', 1373.08), Q('قصة', 1373.4), Q('اطفال', 1373.92)], 1800, 960, { size: 70, plate: 'rgba(10,10,12,0.86)', bar: RED });
  }
}
