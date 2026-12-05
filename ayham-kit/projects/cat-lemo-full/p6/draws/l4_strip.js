// L4 · 1204.12–1210.96 · FILM STRIP: three frames scroll left → right (cell i centre x = 1200 − 940 i + 245.6 t, y 292–787, the same
// numbers as p6/cutcomp.py): a real USAF photo of a WC-130H of the 54th Weather Reconnaissance Squadron (1977, public domain; the squadron
// that flew Popeye), then two stock planes-in-cloud clips. Film base + sprocket holes move with the strip. «يوديد الفضة» on «يديد».
function draw(g, t, k) {
  const X = (i) => 1200 - 940 * i + 245.6 * k.t, CW = 880, Y0 = 292, Y1 = 787;
  g.fillStyle = '#0a0a0b'; g.fillRect(0, 222, 1920, Y0 - 222); g.fillRect(0, Y1, 1920, 857 - Y1);
  for (let i = -1; i < 4; i++) { const cx = X(i); g.fillRect(cx + CW / 2, Y0, 60, Y1 - Y0); }
  const off = (245.6 * k.t) % 64;
  g.fillStyle = '#d9d6cf'; for (let x = -64 + off; x < 1960; x += 64) { k.rr(g, x, 238, 30, 40, 6); g.fill(); k.rr(g, x, 801, 30, 40, 6); g.fill(); }
  g.fillStyle = 'rgba(232,176,74,0.9)'; for (let i = 0; i < 3; i++) k.text(g, String(12 + i) + '  ▸', X(i) - CW / 2 + 60, 848, { size: 16, weight: 600, color: 'rgba(232,176,74,0.85)', align: 'left' });
  k.text(g, 'WC-130H · 54th Weather Reconnaissance Sqn · 1977 · USAF photo (public domain)', X(0), 208, { size: 19, weight: 600, color: '#C9CED3', align: 'center' });
  const tGoal = Q('الهدف', 1207.6);
  headW(g, k, ['مواد', 'تلقيح', 'للسحب'], [0, Q('تلقيح', 1204.48), Q('للسحب', 1205.08)], { until: tGoal });
  headW(g, k, ['الهدف', 'كان', 'زيادة', 'المطر'], [tGoal, Q('كان', 1208.16), Q('زيادة', 1208.56), Q('المطر', 1209.12)]);
  sayW(g, k, ['منها', 'يوديد', 'الفضة'], [Q('منها', 1205.64), Q('يديد', 1206.16), Q('الفضة', 1206.72)], 1760, 960, { size: 76, color: AMB, plate: 'rgba(10,10,12,0.86)', bar: RED });
}
