// K4 · 1031.52–1042.92 · two scientists talking (cropped) → a man reading in a library: every word on its own CapCut start
function draw(g, t, k) {
  grade(g, k, 0.48);
  const tCut = Q('بدون', 1038.48), tV = Q('توجه', 1036.96);
  headW(g, k, ['محاولة', 'صناعة'], [Q('محاولة', 1033.44), Q('صناعة', 1034.04)], { until: tCut });
  sayW(g, k, ['لمصلحة', 'تجارية'], [Q('مصلحة', 1035.16), Q('تجارية', 1035.68)], k.W - 145, 250, { size: 60, color: AMB, until: tCut });
  if (k.t >= tV && k.t < tCut) {
    const p = k.enter(tV, 0.7, 'out'), out = k.clamp((tCut - k.t) / 0.2);
    g.save(); g.globalAlpha = out; g.strokeStyle = RED; g.lineWidth = 10; g.lineCap = 'round'; g.beginPath();
    const N = 40; for (let i = 0; i <= N * p; i++) { const u = i / N, x = 1500 - 1000 * u, y = 520 - 260 * Math.sin(Math.PI * u); if (i) g.lineTo(x, y); else g.moveTo(x, y); } g.stroke();
    if (p > 0.95) k.arrow(g, 560, 470, 500, 520, { p: 1, width: 10, color: RED }); g.restore();
    sayW(g, k, ['توجّه', 'النقاش', 'العلمي'], [tV, Q('النقاش', 1037.4), Q('العلمي', 1037.88)], k.W / 2, 930, { size: 88, align: 'center', until: tCut });
  }
  headW(g, k, ['بدون', 'ما', 'يكون', 'هالدور', 'واضح'], [tCut, Q('ما', 1038.76), Q('يكون', 1038.92), Q('هالدور', 1039.16), Q('واضح', 1039.92)]);
  sayW(g, k, ['للناس', 'اللي', 'عم', 'يقروا', 'النتائج'], [Q('للناس', 1040.4), Q('اللي', 1040.8), Q('عم', 1040.96), Q('يقروا', 1041.28), Q('النتائج', 1042.0)], k.W - 145, 920, { size: 76, color: AMB });
}
