// R7 · 1614.96–1622.36 · MAP WITH TWO INSETS: the lower 48 (Natural Earth) pushes 1 → 1.05 in the live file; insets open (live file) on
// «بوشنطن» (2125 S Street NW, the Washington building raided, Commons CC BY-SA 3.0) and «انجلوس» (Los Angeles aerial, 132055). Here: the
// rings on the two cities, leaders to the insets, frames, words. «1977» on «وبالف».
function draw(g, t, k) {
  const tD = Q('بوشنطن', 1620.08), tL = Q('انجلوس', 1621.28), z = 1 + 0.05 * k.t / k.dur, P = (x, y) => [960 + (x - 960) * z, 540 + (y - 540) * z];
  const city = (pt, box, at, words, times, cap) => {
    if (k.t < times[0]) return; const [x, y] = P(pt[0], pt[1]), e = k.enter(times[0], 0.4, 'out');
    g.save(); g.strokeStyle = RED; g.lineWidth = 5; g.beginPath(); g.arc(x, y, 16 + 30 * (1 - e), 0, Math.PI * 2 * e); g.stroke(); g.fillStyle = RED; g.beginPath(); g.arc(x, y, 6, 0, Math.PI * 2); g.fill(); g.restore();
    if (k.t >= at) { const [bx, by, bw, bh] = box, p = k.enter(at, 0.3, 'out'), ex = bx + bw / 2, ey = by + bh;
      g.save(); g.strokeStyle = 'rgba(244,241,234,0.85)'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (ex - x) * p, y + (ey - y) * p); g.stroke();
      g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(bx, by, bw, bh * p); g.restore();
      k.text(g, cap, bx, by + bh + 26, { size: 14, weight: 500, color: 'rgba(230,226,218,0.75)', align: 'left' }); }
    sayW(g, k, words, times, box[0] + box[2] - 16, box[1] + box[3] - 30, { size: 44, plate: 'rgba(10,10,12,0.82)' });
  };
  city([1491.5, 494.9], [1240, 110, 600, 340], tD, ['واشنطن'], [tD], '2125 S Street NW, Washington, D.C. · Wikimedia Commons, CC BY-SA 3.0');
  city([305, 640], [80, 110, 600, 340], tL, ['لوس', 'أنجلوس'], [Q('ولوس', 1620.84), tL], 'Los Angeles · aerial, stock footage (Pixabay 132055)');
  const e = k.enter(0, 0.4, 'out'); g.save(); g.globalAlpha = e; k.text(g, '1977', 330, 1010, { size: 170, weight: 800, color: INK, align: 'center' }); g.restore();
  sayW(g, k, ['8 تموز'], [Q('داه', 1617.64)], 330, 840, { size: 40, color: AMB, align: 'center' });
  sayW(g, k, ['داهم', 'الـFBI', 'مكاتب', 'الساينتولوجي'], [Q('داه', 1617.64), Q('اف', 1618.28), Q('مكاتب', 1618.92), Q('السانتولوجي', 1619.36)], 1840, 1000, { size: 58, plate: 'rgba(10,10,12,0.86)', bar: RED });
}
